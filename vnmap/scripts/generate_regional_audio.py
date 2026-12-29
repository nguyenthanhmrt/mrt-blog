#!/usr/bin/env python3
"""
Bộ sinh trọn gói 44 clip MP3 thuyết minh KHÓA CỨNG 3 MIỀN cho Việt Nam Satellite Pro 2026 (v2.6)
- Miền Bắc (15 địa danh + 2 system): Khóa cứng Nữ Miền Bắc (Ngọc Huyền · VieNeu-TTS v3)
- Miền Trung & Tây Nguyên (14 địa danh + 2 system): Khóa cứng Nữ Miền Trung (Ngọc Trân · VieNeu-TTS v3)
- Miền Nam (9 địa danh + 2 system): Khóa cứng Nữ Miền Nam (Thùy Dung / Mỹ Duyên · VieNeu-TTS v3)

Cách chạy trên PC (hoặc Termux có HF_TOKEN):
  1) Dùng Cloud Hugging Face VieNeu-TTS-v3-Turbo (nhanh ~2 phút):
     HF_TOKEN=hf_xxxxxxxx python3 scripts/generate_regional_audio.py
  2) Dùng VieNeu-TTS cài cục bộ trên PC (OpenAI-compatible server tại localhost:8000):
     VIENEU_LOCAL_URL=http://127.0.0.1:8000 python3 scripts/generate_regional_audio.py

Script tự bỏ qua các clip MP3 đã tạo, chuẩn hóa âm lượng -16 LUFS 32kbps và cập nhật audio/guide/manifest.json.
"""

import json, os, subprocess, tempfile, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "audio", "guide")
os.makedirs(OUT_DIR, exist_ok=True)

HF_SPACE = "https://pnnbao-ump-vieneu-tts-v3-turbo.hf.space"
HF_TOKEN = os.environ.get("HF_TOKEN", "").strip()
LOCAL_URL = os.environ.get("VIENEU_LOCAL_URL", "").strip().rstrip("/")

VOICE_BY_REGION = {
    "bac": "Ngọc Huyền",
    "trung": "Ngọc Trân",
    "nam": "Thùy Dung",
}

def load_landmarks():
    js_path = os.path.join(ROOT, "js", "vn-tours.js").replace("\\", "/")
    raw = subprocess.check_output([
        "node", "-e", f'import("file://{js_path}").then(m => console.log(JSON.stringify(m.VN_LANDMARKS)))'
    ]).decode("utf-8")
    return json.loads(raw)

def headers_json():
    h = {"Content-Type": "application/json"}
    if HF_TOKEN:
        h["Authorization"] = f"Bearer {HF_TOKEN}"
    return h

def synth_via_hf(voice_name, text, wav_path):
    payload = {"data": [text, voice_name, None, 0.78, 50, 0.95, 1.2, 380, 260]}
    req = urllib.request.Request(f"{HF_SPACE}/gradio_api/call/synthesize", data=json.dumps(payload).encode("utf-8"), headers=headers_json())
    ev = json.loads(urllib.request.urlopen(req, timeout=25).read().decode("utf-8"))
    req2 = urllib.request.Request(f"{HF_SPACE}/gradio_api/call/synthesize/{ev['event_id']}", headers={"Authorization": f"Bearer {HF_TOKEN}"} if HF_TOKEN else {})
    audio_url = None
    with urllib.request.urlopen(req2, timeout=90) as r:
        for raw_line in r:
            line = raw_line.decode("utf-8", errors="ignore").strip()
            if line.startswith("data: "):
                try:
                    arr = json.loads(line[6:])
                    if isinstance(arr, list) and arr and isinstance(arr[0], dict) and arr[0].get("url"):
                        audio_url = arr[0]["url"]
                except Exception:
                    pass
    if not audio_url:
        raise RuntimeError("ZeroGPU quota hoặc không nhận được URL audio (hãy truyền HF_TOKEN=...)")
    urllib.request.urlretrieve(audio_url, wav_path)

def synth_via_local(voice_name, text, wav_path):
    payload = {"model": "vieneu-tts", "input": text, "voice": voice_name, "response_format": "wav"}
    req = urllib.request.Request(f"{LOCAL_URL}/v1/audio/speech", data=json.dumps(payload).encode("utf-8"), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r, open(wav_path, "wb") as f:
        f.write(r.read())

def encode_mp3(wav_path, mp3_path):
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", wav_path,
        "-ar", "24000", "-ac", "1", "-b:a", "32k",
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", mp3_path
    ], check=True)

def main():
    landmarks = load_landmarks()
    jobs = [
        ("sample_bac", "bac", "Xin kính chào quý khách! Em là Ngọc Huyền, hướng dẫn viên giọng Miền Bắc, hân hạnh đồng hành cùng quý khách khám phá Thủ đô Hà Nội và non nước Bắc Bộ!"),
        ("sample_trung", "trung", "Dạ xin chào quý khách! Em là Ngọc Trân, hướng dẫn viên giọng Miền Trung, mời quý khách cùng ghé thăm Cố đô Huế, Đà Nẵng và dải đất Miền Trung thương nhớ!"),
        ("sample_nam", "nam", "Chào anh chị mình nè! Em là Thùy Dung, hướng dẫn viên giọng Miền Nam, mời cả nhà cùng xuôi về Sài Gòn, Miền Tây sông nước và Đất Mũi Cà Mau nha!"),
        ("tour_complete_bac", "bac", "Chúc mừng quý khách đã hoàn thành hành trình khám phá Miền Bắc tươi đẹp! Quý khách có muốn tiếp tục sang tour mới không ạ?"),
        ("tour_complete_trung", "trung", "Chúc mừng quý khách đã hoàn thành chuyến tham quan Miền Trung và Tây Nguyên! Mời quý khách chọn hành trình tiếp theo nhé!"),
        ("tour_complete_nam", "nam", "Chúc mừng anh chị mình đã đi trọn hành trình Phương Nam và Miền Tây sông nước! Mình cùng chọn tour tiếp theo hoặc xem Hộ chiếu 34 Tỉnh nha!"),
    ]
    for lm in landmarks:
        reg = lm.get("region", "nam")
        if reg not in VOICE_BY_REGION:
            reg = "nam"
        jobs.append((lm["id"], reg, (lm.get("story") or lm.get("desc") or lm["name"]).strip()))

    manifest_path = os.path.join(OUT_DIR, "manifest.json")
    manifest = json.load(open(manifest_path, encoding="utf-8")) if os.path.exists(manifest_path) else {"clips": {}}
    clips = manifest.get("clips", {})

    for idx, (cid, reg, text) in enumerate(jobs, 1):
        mp3_path = os.path.join(OUT_DIR, f"{cid}.mp3")
        voice_name = VOICE_BY_REGION[reg]
        if os.path.exists(mp3_path) and os.path.getsize(mp3_path) > 14000:
            clips[cid] = {"region": reg, "voice": clips.get(cid, {}).get("voice", voice_name), "bytes": os.path.getsize(mp3_path)}
            print(f"[{idx}/{len(jobs)}] SKIP {cid} ({reg})")
            continue
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
            wav_path = tf.name
        try:
            if LOCAL_URL:
                synth_via_local(voice_name, text, wav_path)
            else:
                synth_via_hf(voice_name, text, wav_path)
            encode_mp3(wav_path, mp3_path)
            clips[cid] = {"region": reg, "voice": voice_name, "bytes": os.path.getsize(mp3_path)}
            print(f"[{idx}/{len(jobs)}] OK   {cid} ({reg} · {voice_name}): {os.path.getsize(mp3_path)/1024:.1f} KB")
        except Exception as ex:
            print(f"[{idx}/{len(jobs)}] FAIL {cid}: {ex}")
            time.sleep(2)
        finally:
            if os.path.exists(wav_path):
                os.remove(wav_path)

    out_manifest = {
        "version": "2.6",
        "engine": "VieNeu-TTS v3 48kHz -> 24kHz 32kbps MP3",
        "locked": True,
        "voices": {
            "bac": {"name": "Ngọc Huyền", "label": "Nữ Miền Bắc (Khóa cứng)"},
            "trung": {"name": "Ngọc Trân", "label": "Nữ Miền Trung (Khóa cứng)"},
            "nam": {"name": "Thùy Dung / Mỹ Duyên", "label": "Nữ Miền Nam (Khóa cứng)"}
        },
        "count": len(clips),
        "clips": clips
    }
    json.dump(out_manifest, open(manifest_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"DONE: {len(clips)}/{len(jobs)} MP3 clips ready in audio/guide/")

if __name__ == "__main__":
    main()
