export const NAV_MODES = [
  { id: "moto", icon: "🛵", label: "Xe máy", osrmProfile: "driving", timeFactor: 1.08, fixedSpeedMps: null },
  { id: "car", icon: "🚗", label: "Ô tô", osrmProfile: "driving", timeFactor: 1.24, fixedSpeedMps: null },
  { id: "walk", icon: "🚶", label: "Đi bộ", osrmProfile: "foot", timeFactor: 1.0, fixedSpeedMps: 1.38 }
];

export function formatNavDist(m) {
  if (!Number.isFinite(m) || m < 0) return "0 m";
  if (m >= 1000) return `${(m / 1000).toFixed(m >= 10000 ? 0 : 1)} km`;
  return `${Math.max(10, Math.round(m / 10) * 10)} m`;
}

export function formatNavDuration(sec) {
  const mins = Math.max(1, Math.round(sec / 60));
  if (mins < 60) return `${mins} phút`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} giờ ${m} phút` : `${h} giờ`;
}

export function computeEtaString(sec) {
  const eta = new Date(Date.now() + sec * 1000);
  return `${String(eta.getHours()).padStart(2, "0")}:${String(eta.getMinutes()).padStart(2, "0")}`;
}

export function translateManeuverVi(step) {
  const m = step.maneuver || {};
  const type = m.type || "continue";
  const mod = m.modifier || "straight";
  const road = (step.name || "").trim();
  const intoRoad = road ? ` vào ${road}` : "";
  const onRoad = road ? ` theo ${road}` : "";
  const loc = Array.isArray(m.location) ? [m.location[1], m.location[0]] : null;

  let icon = "↑";
  let text = `Đi thẳng${onRoad}`;
  let navCue = "nav_straight";

  if (type === "depart") {
    icon = "🚩";
    text = road ? `Xuất phát trên ${road}` : "Xuất phát theo tuyến đường";
    navCue = "nav_depart";
  } else if (type === "arrive") {
    icon = "🏁";
    if (mod === "left") {
      text = "Đến nơi ở bên trái";
      navCue = "nav_arrive_left";
    } else if (mod === "right") {
      text = "Đến nơi ở bên phải";
      navCue = "nav_arrive_right";
    } else {
      text = "Đã đến điểm đến";
      navCue = "nav_arrive";
    }
  } else if (type === "roundabout" || type === "rotary") {
    icon = "↻";
    const exitStr = m.exit ? `ra lối thứ ${m.exit}` : "đi qua vòng xoay";
    text = `Vào vòng xoay, ${exitStr}${intoRoad}`;
    navCue = "nav_roundabout";
  } else if (mod === "uturn") {
    icon = "↺";
    text = `Quay đầu lại${onRoad}`;
    navCue = "nav_uturn";
  } else if (mod === "left") {
    icon = "↰";
    text = `Rẽ trái${intoRoad}`;
    navCue = "nav_left";
  } else if (mod === "slight left") {
    icon = "↖";
    text = `Chếch trái${intoRoad}`;
    navCue = "nav_slight_left";
  } else if (mod === "sharp left") {
    icon = "↲";
    text = `Quẹo gắt trái${intoRoad}`;
    navCue = "nav_sharp_left";
  } else if (mod === "right") {
    icon = "↱";
    text = `Rẽ phải${intoRoad}`;
    navCue = "nav_right";
  } else if (mod === "slight right") {
    icon = "↗";
    text = `Chếch phải${intoRoad}`;
    navCue = "nav_slight_right";
  } else if (mod === "sharp right") {
    icon = "↳";
    text = `Quẹo gắt phải${intoRoad}`;
    navCue = "nav_sharp_right";
  } else if (type === "new name") {
    icon = "↑";
    text = road ? `Tiếp tục đi thẳng vào ${road}` : "Tiếp tục đi thẳng";
    navCue = "nav_straight";
  } else {
    icon = "↑";
    text = `Đi thẳng${onRoad}`;
    navCue = "nav_straight";
  }

  return {
    icon,
    text,
    navCue,
    road,
    distance: step.distance || 0,
    duration: step.duration || 0,
    latlng: loc
  };
}

function summarizeMainRoad(steps) {
  const byRoad = new Map();
  steps.forEach((s) => {
    if (!s.road) return;
    byRoad.set(s.road, (byRoad.get(s.road) || 0) + s.distance);
  });
  let best = "";
  let maxD = 0;
  byRoad.forEach((d, r) => {
    if (d > maxD) { maxD = d; best = r; }
  });
  return best ? `qua ${best}` : "tuyến ngắn nhất";
}

export async function fetchTurnByTurnRoutes(origin, destination, modeId = "moto") {
  const mode = NAV_MODES.find((m) => m.id === modeId) || NAV_MODES[0];
  const coordStr = `${origin.lng.toFixed(6)},${origin.lat.toFixed(6)};${destination.lng.toFixed(6)},${destination.lat.toFixed(6)}`;

  // Hỗ trợ đúng profile Đi bộ (foot) thật & máy chủ OSRM dự phòng khi server chính bận
  const endpoints = mode.id === "walk"
    ? [
        `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`,
        `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`
      ]
    : [
        `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`,
        `https://routing.openstreetmap.de/routed-car/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`
      ];

  let data = null;
  for (const url of endpoints) {
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 9000);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(tid);
      if (res.ok) {
        const j = await res.json();
        if (j && j.routes && j.routes.length) {
          data = j;
          break;
        }
      }
    } catch {}
  }
  if (!data) throw new Error("No routes");

  return data.routes.slice(0, 3).map((r, idx) => {
    const leg = r.legs && r.legs[0];
    const rawSteps = (leg && leg.steps) || [];
    const steps = rawSteps.map(translateManeuverVi);
    const distM = r.distance || 0;
    const durSec = mode.fixedSpeedMps ? distM / mode.fixedSpeedMps : (r.duration || 60) * mode.timeFactor;

    return {
      index: idx,
      coordsLatLng: r.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distanceMeters: distM,
      durationSec: durSec,
      summary: summarizeMainRoad(steps),
      steps
    };
  });
}

/* ============================================================================
   HỆ THỐNG GIỌNG NỮ MIỀN TÂY CHUẨN TÍCH HỢP & KHÓA CỨNG (v16.5)
   - Tích hợp 66 file MP3 giọng Nữ Miền Tây thật (Mỹ Duyên · VieNeu-TTS v3 48kHz)
   - Phát qua 1 phần tử HTML5 <audio> duy nhất đã unlock => chạy đồng nhất 100%
     trên mọi thiết bị & trình duyệt (iOS Safari, Android Chrome, Windows, macOS,
     Zalo/Facebook WebView, hỗ trợ cache offline PWA)
   - Khóa cứng 100% giọng Nữ Miền Tây, không bao giờ rơi về giọng nam/Bắc robot
   ============================================================================ */

export const MEKONG_VOICE_LOCKED_ID = "mekong-locked";
export const GUIDE_AUDIO_VER = "165";
const GUIDE_AUDIO_BASE = "./audio/guide";
const VOICE_PREF_KEY = "camau_tour_guide_voice_v165";
const VOICE_RATE_KEY = "camau_tour_guide_rate_v165";
const SILENT_WAV_URI = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

const GUIDE_CLIP_IDS = new Set([
  // Hệ thống & chuyển trạm Tour
  "sample",
  "intro_start",
  "tr_1",
  "tr_2",
  "tr_3",
  "tr_last",
  "tour_complete",
  "place_custom",
  // 14 hiệu lệnh dẫn đường giọng Nữ Miền Tây
  "nav_depart",
  "nav_straight",
  "nav_left",
  "nav_slight_left",
  "nav_sharp_left",
  "nav_right",
  "nav_slight_right",
  "nav_sharp_right",
  "nav_uturn",
  "nav_roundabout",
  "nav_reroute",
  "nav_arrive",
  "nav_arrive_left",
  "nav_arrive_right",
  // 44 địa danh Du lịch & Công trình lớn toàn tỉnh Cà Mau mới
  "hl_quang_truong_cm",
  "hl_nam_can_eco",
  "hl_cau_nam_can",
  "hl_vqg_muicamau",
  "hl_dat_mui",
  "hl_khai_long",
  "hl_vuon_chim_cm",
  "hl_u_minh_ha",
  "hl_song_trem",
  "hl_hon_da_bac",
  "hl_dam_thi_tuong",
  "hl_nha_tho_tac_say",
  "hl_cong_tu_bl",
  "hl_quang_truong_bl",
  "hl_khu_luu_niem_cvl",
  "hl_me_nam_hai",
  "hl_chua_xiem_can",
  "hl_dien_gio_bl",
  "hl_chua_ba_cm",
  "hl_monivongsa",
  "hl_thap_vinh_hung",
  "hl_chua_ghositaram",
  "hl_cho_cm",
  "hl_chua_phat_to",
  "hl_hon_khoai",
  "hl_san_bay_cm",
  "hl_bvdk_cm_moi",
  "hl_bvdk_cm_hienhuu",
  "hl_cau_ganh_hao_cm",
  "hl_cao_toc_cm",
  "hl_khi_dien_dam",
  "hl_song_doc",
  "hl_khanh_hoi",
  "hl_kcn_hoa_trung",
  "hl_san_chim_dam_doi",
  "hl_cau_ganh_hao_bien",
  "hl_dien_gio_dong_hai",
  "hl_dh_bac_lieu",
  "hl_bvdk_bl",
  "hl_nha_mat",
  "hl_vuon_chim_bl",
  "hl_den_bac_chau_thoi",
  "hl_dien_gio_hoa_binh",
  "hl_kcn_tra_kha"
]);

const PLACE_CLIP_ALIASES = {
  "quang-truong": "hl_quang_truong_cm",
  "hung-vuong": "hl_quang_truong_cm",
  "dat-mui": "hl_dat_mui",
  "vuon-chim": "hl_vuon_chim_cm",
  "u-minh-ha": "hl_u_minh_ha",
  "hon-da-bac": "hl_hon_da_bac",
  "dam-thi-tuong": "hl_dam_thi_tuong",
  "chua-ba": "hl_chua_ba_cm",
  "chua-monivongsa": "hl_monivongsa",
  "monivongsa": "hl_monivongsa",
  "cho-ca-mau": "hl_cho_cm",
  "cho-camau": "hl_cho_cm",
  "chua-phat-to": "hl_chua_phat_to",
  "ganh-hao": "hl_cau_ganh_hao_cm",
  "airport": "hl_san_bay_cm",
  "hospital": "hl_bvdk_cm_hienhuu",
  "khi-dien-dam": "hl_khi_dien_dam",
  "bac-lieu-sq": "hl_quang_truong_bl",
  "cong-tu-bl": "hl_cong_tu_bl",
  "dien-gio-bl": "hl_dien_gio_bl"
};

const NAME_KEYWORD_CLIPS = [
  [/mũi cà mau|đất mũi|gps\s*0001/i, "hl_dat_mui"],
  [/vqg mũi cà mau|vườn quốc gia mũi/i, "hl_vqg_muicamau"],
  [/khai long/i, "hl_khai_long"],
  [/hòn khoai/i, "hl_hon_khoai"],
  [/rừng đước.*năm căn|lâm ngư trường 184/i, "hl_nam_can_eco"],
  [/cầu năm căn/i, "hl_cau_nam_can"],
  [/phan ngọc hiển/i, "hl_quang_truong_cm"],
  [/sân bay cà mau|cảng hàng không cà mau/i, "hl_san_bay_cm"],
  [/1\.?200\s*giường/i, "hl_bvdk_cm_moi"],
  [/bệnh viện đa khoa.*cà mau|hải thượng lãn ông/i, "hl_bvdk_cm_hienhuu"],
  [/chợ cà mau/i, "hl_cho_cm"],
  [/vườn chim bạc liêu/i, "hl_vuon_chim_bl"],
  [/vườn chim|lâm viên 19/i, "hl_vuon_chim_cm"],
  [/monivongsa/i, "hl_monivongsa"],
  [/thiên hậu|chùa bà/i, "hl_chua_ba_cm"],
  [/phật tổ|quan âm cổ tự/i, "hl_chua_phat_to"],
  [/cao tốc.*cà mau/i, "hl_cao_toc_cm"],
  [/khí.*điện.*đạm/i, "hl_khi_dien_dam"],
  [/u minh hạ/i, "hl_u_minh_ha"],
  [/sông trẹm/i, "hl_song_trem"],
  [/hòn đá bạc/i, "hl_hon_da_bac"],
  [/sông đốc/i, "hl_song_doc"],
  [/thị tường/i, "hl_dam_thi_tuong"],
  [/khánh hội/i, "hl_khanh_hoi"],
  [/hòa trung/i, "hl_kcn_hoa_trung"],
  [/sân chim.*đầm dơi|sân chim ngọc hiển/i, "hl_san_chim_dam_doi"],
  [/cầu gành hào.*đông hải|cửa biển.*gành hào/i, "hl_cau_ganh_hao_bien"],
  [/cầu.*gành hào|ngã ba.*gành hào/i, "hl_cau_ganh_hao_cm"],
  [/điện gió đông hải/i, "hl_dien_gio_dong_hai"],
  [/điện gió hòa bình/i, "hl_dien_gio_hoa_binh"],
  [/điện gió bạc liêu|cánh đồng điện gió/i, "hl_dien_gio_bl"],
  [/công tử bạc liêu/i, "hl_cong_tu_bl"],
  [/hùng vương.*bạc liêu|3 nón lá|ba nón lá|đờn kìm/i, "hl_quang_truong_bl"],
  [/cao văn lầu|đờn ca tài tử/i, "hl_khu_luu_niem_cvl"],
  [/đại học bạc liêu/i, "hl_dh_bac_lieu"],
  [/bệnh viện đa khoa bạc liêu/i, "hl_bvdk_bl"],
  [/mẹ nam hải|quán âm phật đài/i, "hl_me_nam_hai"],
  [/nhà mát/i, "hl_nha_mat"],
  [/xiêm cán/i, "hl_chua_xiem_can"],
  [/ghositaram|chùa cù lao/i, "hl_chua_ghositaram"],
  [/châu thới/i, "hl_den_bac_chau_thoi"],
  [/tháp cổ vĩnh hưng|vĩnh hưng/i, "hl_thap_vinh_hung"],
  [/tắc sậy|trương bửu diệp/i, "hl_nha_tho_tac_say"],
  [/trà kha/i, "hl_kcn_tra_kha"]
];

let lastSpokenText = "";
let lastSpokenAt = 0;
let cachedVoices = [];
let speechSessionId = 0;
let speechChainTimer = null;
let singletonAudio = null;
let audioUnlocked = false;
const preloadedClips = new Set();

function getClipUrl(clipId) {
  return `${GUIDE_AUDIO_BASE}/${encodeURIComponent(clipId)}.mp3?v=${GUIDE_AUDIO_VER}`;
}

export function getGuideClipUrl(clipId) {
  return getClipUrl(clipId);
}

export function getAllGuideClipIds() {
  return [...GUIDE_CLIP_IDS];
}

function getOrCreateGuideAudio() {
  if (typeof window === "undefined" || typeof Audio === "undefined") return null;
  if (!singletonAudio) {
    singletonAudio = new Audio();
    singletonAudio.preload = "auto";
    singletonAudio.setAttribute("playsinline", "true");
    singletonAudio.setAttribute("webkit-playsinline", "true");
    try {
      singletonAudio.preservesPitch = true;
      singletonAudio.mozPreservesPitch = true;
      singletonAudio.webkitPreservesPitch = true;
    } catch {}
  }
  return singletonAudio;
}

/**
 * Mở khóa HTML5 Audio 1 lần duy nhất trong user gesture (giải quyết Autoplay Policy
 * trên iOS Safari, Android Chrome, Samsung Internet, Zalo/Facebook WebView).
 */
export function unlockGuideAudio() {
  if (audioUnlocked) return true;
  const audio = getOrCreateGuideAudio();
  if (!audio) return false;
  try {
    // Chỉ unlock khi audio chưa đang phát clip thật
    if (!audio.src || audio.paused) {
      const prevVol = audio.volume;
      audio.volume = 0;
      audio.src = SILENT_WAV_URI;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          try {
            audio.pause();
            audio.currentTime = 0;
            audio.volume = prevVol || 1;
            audioUnlocked = true;
          } catch {}
        }).catch(() => {
          try { audio.volume = prevVol || 1; } catch {}
        });
      } else {
        audio.volume = prevVol || 1;
        audioUnlocked = true;
      }
    } else {
      audioUnlocked = true;
    }
    return true;
  } catch {
    return false;
  }
}

if (typeof window !== "undefined") {
  const autoUnlock = () => {
    unlockGuideAudio();
    if (audioUnlocked) {
      window.removeEventListener("pointerdown", autoUnlock, true);
      window.removeEventListener("touchstart", autoUnlock, true);
      window.removeEventListener("keydown", autoUnlock, true);
    }
  };
  window.addEventListener("pointerdown", autoUnlock, { capture: true, passive: true });
  window.addEventListener("touchstart", autoUnlock, { capture: true, passive: true });
  window.addEventListener("keydown", autoUnlock, { capture: true, passive: true });
}

export function preloadGuideClip(clipId) {
  if (!clipId || !GUIDE_CLIP_IDS.has(clipId) || preloadedClips.has(clipId)) return;
  if (typeof fetch === "undefined") return;
  preloadedClips.add(clipId);
  fetch(getClipUrl(clipId), { cache: "force-cache" }).catch(() => {
    preloadedClips.delete(clipId);
  });
}

export function resolvePlaceClipId(placeOrId) {
  if (!placeOrId) return null;
  if (typeof placeOrId === "string") {
    if (GUIDE_CLIP_IDS.has(placeOrId)) return placeOrId;
    if (PLACE_CLIP_ALIASES[placeOrId]) return PLACE_CLIP_ALIASES[placeOrId];
    const cleanId = placeOrId.replace(/_[a-z0-9]{4}$/i, "");
    if (GUIDE_CLIP_IDS.has(cleanId)) return cleanId;
    if (PLACE_CLIP_ALIASES[cleanId]) return PLACE_CLIP_ALIASES[cleanId];
    return null;
  }

  const candidates = [placeOrId.refId, placeOrId.id].filter(Boolean);
  for (const raw of candidates) {
    const hit = resolvePlaceClipId(String(raw));
    if (hit) return hit;
  }

  const label = `${placeOrId.shortName || ""} ${placeOrId.name || ""}`;
  for (const [re, clipId] of NAME_KEYWORD_CLIPS) {
    if (re.test(label)) return clipId;
  }
  return null;
}

export function preloadTourStopAudio(stop, idx = 1, total = 1) {
  if (!stop) return;
  const clip = resolvePlaceClipId(stop) || "place_custom";
  preloadGuideClip(clip);
  if (idx === 0) preloadGuideClip("intro_start");
  else if (idx === total - 1 && total > 1) preloadGuideClip("tr_last");
  else preloadGuideClip(["tr_1", "tr_2", "tr_3"][idx % 3]);
}

export function resolveNavCueClipId(text = "", maneuver = null) {
  if (maneuver?.navCue && GUIDE_CLIP_IDS.has(maneuver.navCue)) return maneuver.navCue;
  const t = String(text || "").toLowerCase();
  if (/tính lại lộ trình/.test(t)) return "nav_reroute";
  if (/bên trái/.test(t) && /đến|tới/.test(t)) return "nav_arrive_left";
  if (/bên phải/.test(t) && /đến|tới/.test(t)) return "nav_arrive_right";
  if (/đã đến|tới điểm đến|đến nơi/.test(t)) return "nav_arrive";
  if (/quay đầu/.test(t)) return "nav_uturn";
  if (/vòng xoay/.test(t)) return "nav_roundabout";
  if (/quẹo gắt trái/.test(t)) return "nav_sharp_left";
  if (/chếch trái/.test(t)) return "nav_slight_left";
  if (/rẽ trái/.test(t)) return "nav_left";
  if (/quẹo gắt phải/.test(t)) return "nav_sharp_right";
  if (/chếch phải/.test(t)) return "nav_slight_right";
  if (/rẽ phải/.test(t)) return "nav_right";
  if (/xuất phát/.test(t)) return "nav_depart";
  if (/đi thẳng/.test(t)) return "nav_straight";
  return null;
}

export function getTourVoiceRate() {
  try {
    const v = parseFloat(localStorage.getItem(VOICE_RATE_KEY) || "1.0");
    if (Number.isFinite(v) && v >= 0.85 && v <= 1.25) return v;
  } catch {}
  return 1.0;
}

export function setTourVoiceRate(rate = 1.0) {
  const clamped = Math.max(0.85, Math.min(1.25, Number(rate) || 1.0));
  try {
    localStorage.setItem(VOICE_RATE_KEY, String(clamped));
  } catch {}
  if (singletonAudio) {
    try { singletonAudio.playbackRate = clamped; } catch {}
  }
  return clamped;
}

export function getGuideVoiceSummary() {
  return "🔒 Nữ Miền Tây Chuẩn (Mỹ Duyên · Tích hợp mọi thiết bị)";
}

function refreshVoicesList() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const v = window.speechSynthesis.getVoices() || [];
  if (v.length) cachedVoices = v;
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoicesList();
  try {
    window.speechSynthesis.addEventListener?.("voiceschanged", refreshVoicesList);
  } catch {}
}

export function getPreferredTourVoiceName() {
  try {
    return localStorage.getItem(VOICE_PREF_KEY) || MEKONG_VOICE_LOCKED_ID;
  } catch {
    return MEKONG_VOICE_LOCKED_ID;
  }
}

export function setPreferredTourVoiceName(voiceName = MEKONG_VOICE_LOCKED_ID) {
  // Luôn giữ khóa cứng vào bộ giọng Nữ Miền Tây chuẩn tích hợp (tránh rơi về giọng hệ thống sai vùng miền)
  const val = voiceName || MEKONG_VOICE_LOCKED_ID;
  try {
    localStorage.setItem(VOICE_PREF_KEY, val);
  } catch {}
}

export function isMaleVietnameseVoice(voice) {
  const name = `${voice?.name || ""} ${voice?.voiceURI || ""}`.toLowerCase();
  return /namminh|nam\s*minh|\bmale\b|vi-vn-x-vid|vi-vn-x-vif|microsoft\s*an\b|\bminh\b|giong\s*nam|giọng\s*nam/.test(name);
}

export function pickSouthernVietnameseVoice(voices = refreshVoicesList()) {
  const viVoices = (voices || []).filter(
    (v) => v.lang && v.lang.toLowerCase().startsWith("vi") && !isMaleVietnameseVoice(v)
  );
  if (!viVoices.length) return null;

  const scoreVoice = (v) => {
    const name = `${v.name || ""} ${v.voiceURI || ""}`.toLowerCase();
    let score = 0;
    if (/\blinh\b|mien\s*nam|mien\s*tay|nam\s*bo|southern|sai\s*gon|saigon/.test(name)) score += 180;
    if (/hoaimy|hoai\s*my|banmai|ngoc\s*lan|lan\s*nhi|my\s*an|ngoc|mai|thao|trinh|huong/.test(name)) score += 135;
    if (/vi-vn-x-vie/.test(name)) score += 115;
    if (/vi-vn-x-vic/.test(name)) score += 108;
    if (/vi-vn-x-gft/.test(name)) score += 95;
    if (/female|\bnu\b|nữ/.test(name)) score += 45;
    if (/natural|neural|enhanced|premium/.test(name)) score += 25;
    if (/google/.test(name)) score += 10;
    if (v.localService) score += 5;
    return score;
  };

  return [...viVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

export function getVietnameseVoices() {
  return refreshVoicesList().filter(
    (v) => v.lang && v.lang.toLowerCase().startsWith("vi") && !isMaleVietnameseVoice(v)
  );
}

export function describeVietnameseVoice(v) {
  const raw = `${v?.name || ""} ${v?.voiceURI || ""}`.toLowerCase();
  if (/\blinh\b/.test(raw)) return `🌸 ${v.name} (Nữ Miền Nam)`;
  if (/hoaimy|hoai\s*my/.test(raw)) return `🌸 Hoài My (Nữ)`;
  return `🌸 ${v?.name || "Giọng Việt nữ"}`;
}

/**
 * Kho lời thuyết minh Hướng dẫn viên Du lịch Nữ Miền Tây (44/44 địa danh toàn Tỉnh Cà Mau mới)
 * Khớp đồng bộ 100% với gói âm thanh giọng Nữ Miền Tây tích hợp tại audio/guide/*.mp3
 */
export const TOUR_GUIDE_STORIES = {
  hl_quang_truong_cm:
    "Đây là Quảng trường Phan Ngọc Hiển ngay trung tâm Cà Mau, nổi bật với biểu tượng con tôm Cà Mau khổng lồ vươn mình ra biển lớn. Cả nhà nhớ chụp một tấm hình mở màn hành trình thật tươi tắn ở đây nha!",
  "quang-truong":
    "Đây là Quảng trường Phan Ngọc Hiển ngay trung tâm Cà Mau, nổi bật với biểu tượng con tôm Cà Mau khổng lồ vươn mình ra biển lớn. Cả nhà nhớ chụp một tấm hình mở màn hành trình thật tươi tắn ở đây nha!",
  hl_nam_can_eco:
    "Về tới rừng đước Năm Căn là mình được ngồi vỏ lãi lướt xuyên tán rừng xanh mướt, hít thở gió sông Cửa Lớn mát rượi. Nhắc tới Năm Căn là hông thể bỏ qua món cua biển chắc thịt, gạch son ngọt lịm trứ danh xứ mình nha cả nhà!",
  hl_cau_nam_can:
    "Cầu Năm Căn bắc ngang dòng sông Cửa Lớn rộng mênh mông trên tuyến đường Hồ Chí Minh lịch sử. Đứng trên cầu nhìn xuống mặt nước lấp lánh và những rặng đước bạt ngàn hai bên bờ đẹp nao lòng luôn quý khách ơi!",
  hl_vqg_muicamau:
    "Vườn Quốc gia Mũi Cà Mau là khu dự trữ sinh quyển và vùng đất ngập nước nổi tiếng thế giới. Nơi đây phù sa mỗi năm vẫn bồi đắp lấn ra biển hàng chục mét, nuôi dưỡng hệ sinh thái rừng ngập mặn trù phú lắm luôn!",
  hl_dat_mui:
    "Đây chính là Đất Mũi Cà Mau thiêng liêng — nơi đất biết nở, rừng biết đi và biển sinh sôi. Cả nhà mình nhớ chụp hình tại Mốc tọa độ quốc gia GPS 0001, Cột cờ Hà Nội uy nghi và tiểu cảnh con tàu hướng thẳng ra biển Đông nha!",
  "dat-mui":
    "Đây chính là Đất Mũi Cà Mau thiêng liêng — nơi đất biết nở, rừng biết đi và biển sinh sôi. Cả nhà mình nhớ chụp hình tại Mốc tọa độ quốc gia GPS 0001, Cột cờ Hà Nội uy nghi và tiểu cảnh con tàu hướng thẳng ra biển Đông nha!",
  hl_khai_long:
    "Biển Khai Long mang vẻ đẹp hoang sơ yên bình với bờ cát thoai thoải và những rặng phi lao rì rào trong gió. Những buổi chiều trời trong, đứng từ đây mình còn ngắm được cụm đảo Hòn Khoai ẩn hiện ngoài khơi xa nữa nè!",
  hl_vuon_chim_cm:
    "Giữa lòng phố thị nhộn nhịp lại có hẳn một Vườn Chim nguyên sinh xanh mát ngay trong Lâm Viên 19/5. Chiều chiều hàng ngàn cánh cò, diệc, vạc bay rợp trời về tổ tạo nên khung cảnh thanh bình hiếm nơi nào có được!",
  "vuon-chim":
    "Giữa lòng phố thị nhộn nhịp lại có hẳn một Vườn Chim nguyên sinh xanh mát ngay trong Lâm Viên 19/5. Chiều chiều hàng ngàn cánh cò, diệc, vạc bay rợp trời về tổ tạo nên khung cảnh thanh bình hiếm nơi nào có được!",
  hl_u_minh_ha:
    "Chào mừng cả nhà đến với rừng tràm U Minh Hạ huyền thoại gắn liền với câu chuyện Bác Ba Phi dí dỏm! Mình có thể leo đài quan sát cao 24 mét ngắm biển rừng bạt ngàn, rồi ngồi xuồng ba lá len lỏi kênh rạch và thưởng thức cá lóc nướng trui chấm muối ớt nha!",
  "u-minh-ha":
    "Chào mừng cả nhà đến với rừng tràm U Minh Hạ huyền thoại gắn liền với câu chuyện Bác Ba Phi dí dỏm! Mình có thể leo đài quan sát cao 24 mét ngắm biển rừng bạt ngàn, rồi ngồi xuồng ba lá len lỏi kênh rạch và thưởng thức cá lóc nướng trui chấm muối ớt nha!",
  hl_song_trem:
    "Khu du lịch sinh thái Sông Trẹm giữ trọn nét mộc mạc miệt vườn Miền Tây với vườn thú bán hoang dã và nghề gác kèo ong truyền thống. Không gian yên ả, cây trái sum suê, rất hợp cho gia đình mình nghỉ trưa thư giãn nè!",
  hl_hon_da_bac:
    "Hòn Đá Bạc là cụm đảo đá hoa cương kỳ thú có tuổi đời khoảng 180 triệu năm nằm sát bờ biển Tây. Đi bộ qua cây cầu nối ra đảo, cả nhà vừa ngắm sóng vỗ trắng xóa vừa ghé thăm Lăng Ông Nam Hải linh thiêng của ngư dân miền biển nha!",
  "hon-da-bac":
    "Hòn Đá Bạc là cụm đảo đá hoa cương kỳ thú có tuổi đời khoảng 180 triệu năm nằm sát bờ biển Tây. Đi bộ qua cây cầu nối ra đảo, cả nhà vừa ngắm sóng vỗ trắng xóa vừa ghé thăm Lăng Ông Nam Hải linh thiêng của ngư dân miền biển nha!",
  hl_dam_thi_tuong:
    "Đầm Thị Tường được mệnh danh là biển hồ giữa lòng đồng bằng sông Cửu Long với mặt nước mênh mông phẳng lặng. Chiều tà ngồi nhà chòi giữa đầm ngắm nắng vàng buông xuống và ăn sò huyết nướng mọi thì còn gì tuyệt bằng nữa nè!",
  "dam-thi-tuong":
    "Đầm Thị Tường được mệnh danh là biển hồ giữa lòng đồng bằng sông Cửu Long với mặt nước mênh mông phẳng lặng. Chiều tà ngồi nhà chòi giữa đầm ngắm nắng vàng buông xuống và ăn sò huyết nướng mọi thì còn gì tuyệt bằng nữa nè!",
  hl_nha_tho_tac_say:
    "Nhà thờ Tắc Sậy nằm ngay tuyến Quốc lộ 1A là điểm hành hương nổi tiếng khắp miền Nam gắn với Cha Trương Bửu Diệp. Công trình có kiến trúc rộng lớn, khang trang và bầu không khí vô cùng trang nghiêm, ấm áp!",
  hl_cong_tu_bl:
    "Đây là Nhà Công tử Bạc Liêu nổi danh một thời, được xây dựng theo kiến trúc Pháp sang trọng hơn 100 năm trước. Bước vô bên trong, quý khách sẽ được nghe kể bao giai thoại thú vị về cuộc sống hào hoa của xứ Nam Kỳ lục tỉnh xưa nha!",
  hl_quang_truong_bl:
    "Quảng trường Hùng Vương nổi bật với biểu tượng cây Đờn Kìm cách điệu vươn cao và Nhà hát Cao Văn Lầu mang dáng ba chiếc Nón Lá duyên dáng. Đây là góc chụp hình không thể thiếu khi ghé phía Đông tỉnh Cà Mau mới đó cả nhà!",
  hl_khu_luu_niem_cvl:
    "Khu lưu niệm Nghệ thuật Đờn ca Tài tử Nam Bộ và Nhạc sĩ Cao Văn Lầu là nơi tôn vinh tác giả bản Dạ Cổ Hoài Lang bất hủ. Đến đây mình sẽ cảm nhận sâu sắc tâm hồn hào sảng mà chan chứa nghĩa tình của người Miền Tây mình!",
  hl_me_nam_hai:
    "Quán Âm Phật Đài Mẹ Nam Hải tọa lạc bên bờ biển Nhà Mát lộng gió, tượng Đức Mẹ cao uy nghiêm hướng mặt ra biển Đông che chở cho bà con ngư dân. Cả nhà vào dâng hương cầu bình an cho gia đình nha!",
  hl_chua_xiem_can:
    "Chùa Xiêm Cán được xây dựng từ năm 1887 là một trong những ngôi chùa Khmer lộng lẫy và cổ kính bậc nhất đồng bằng. Những mái vòm chạm khắc tinh xảo rực rỡ sắc vàng hòa cùng vườn nhãn cổ rợp bóng đẹp như tranh vẽ luôn!",
  hl_dien_gio_bl:
    "Cánh đồng Điện gió ven biển với hàng chục trụ tuabin trắng muốt khổng lồ vươn mình giữa trời xanh biển biếc. Đi trên cây cầu dẫn vươn dài ra biển đón gió mát rượi, giơ máy lên góc nào cũng có hình siêu đẹp nha cả nhà!",
  hl_chua_ba_cm:
    "Chùa Bà Thiên Hậu tọa lạc tại đường Lê Lợi mang đậm dấu ấn kiến trúc cổ kính hơn 130 năm của cộng đồng người Hoa tại Cà Mau. Nơi đây lưu giữ nhiều bức hoành phi, liễn đối chạm trổ vô cùng tinh tế!",
  "chua-ba":
    "Chùa Bà Thiên Hậu tọa lạc tại đường Lê Lợi mang đậm dấu ấn kiến trúc cổ kính hơn 130 năm của cộng đồng người Hoa tại Cà Mau. Nơi đây lưu giữ nhiều bức hoành phi, liễn đối chạm trổ vô cùng tinh tế!",
  hl_monivongsa:
    "Chùa Monivongsa rực rỡ sắc vàng với những ngôi tháp uy nghi mang đậm nghệ thuật Phật giáo Nam tông Khmer. Không gian khuôn viên rộng thoáng, thanh tịnh, rất đẹp để cả nhà tham quan và tìm hiểu văn hóa bản địa!",
  "chua-monivongsa":
    "Chùa Monivongsa rực rỡ sắc vàng với những ngôi tháp uy nghi mang đậm nghệ thuật Phật giáo Nam tông Khmer. Không gian khuôn viên rộng thoáng, thanh tịnh, rất đẹp để cả nhà tham quan và tìm hiểu văn hóa bản địa!",
  hl_thap_vinh_hung:
    "Tháp cổ Vĩnh Hưng là Di tích Quốc gia Đặc biệt hiếm hoi còn lưu giữ nguyên vẹn dấu tích nền văn hóa Óc Eo rực rỡ từ hơn 1.000 năm trước. Mỗi viên gạch cổ nơi đây đều kể lại câu chuyện lịch sử đầy tự hào của vùng đất phương Nam!",
  hl_chua_ghositaram:
    "Chùa Cù Lao Ghositaram gây choáng ngợp ngay từ ánh nhìn đầu tiên với chánh điện đồ sộ, sắc đỏ vàng rực rỡ và từng đường nét hoa văn đắp nổi cầu kỳ. Đây xứng đáng là tuyệt tác kiến trúc chùa Khmer của vùng đồng bằng sông Cửu Long!",
  hl_cho_cm:
    "Ghé Chợ Cà Mau là chạm ngay nhịp sống rộn ràng, mộc mạc nhất của bà con xứ mình! Quanh chợ có đủ thứ đặc sản trứ danh như bánh tằm cay nóng hổi, tôm khô Rạch Gốc, mắm ba khía và khô cá bổi thơm lừng để cả nhà mua về làm quà nha!",
  "cho-ca-mau":
    "Ghé Chợ Cà Mau là chạm ngay nhịp sống rộn ràng, mộc mạc nhất của bà con xứ mình! Quanh chợ có đủ thứ đặc sản trứ danh như bánh tằm cay nóng hổi, tôm khô Rạch Gốc, mắm ba khía và khô cá bổi thơm lừng để cả nhà mua về làm quà nha!",
  hl_chua_phat_to:
    "Quan Âm Cổ Tự hay còn gọi là Chùa Phật Tổ được lập từ năm 1842, là ngôi chùa lâu đời gắn bó sâu sắc với bao thế hệ người dân Cà Mau. Không gian trầm mặc, rợp bóng cây xanh giúp lòng người nhẹ nhàng, thanh thản lắm luôn!",
  "chua-phat-to":
    "Quan Âm Cổ Tự hay còn gọi là Chùa Phật Tổ được lập từ năm 1842, là ngôi chùa lâu đời gắn bó sâu sắc với bao thế hệ người dân Cà Mau. Không gian trầm mặc, rợp bóng cây xanh giúp lòng người nhẹ nhàng, thanh thản lắm luôn!",
  // 20 địa danh du lịch & công trình lớn bổ sung (44/44 phủ kín)
  hl_hon_khoai:
    "Cụm đảo Hòn Khoai là hòn đảo tiền tiêu cực Nam tuyệt đẹp với ngọn hải đăng cổ hơn 100 năm tuổi và định hướng xây dựng cảng biển nước sâu chiến lược của vùng Đất Mũi nha cả nhà!",
  hl_san_bay_cm:
    "Đây là Cảng Hàng không Cà Mau trên đường Lý Thường Kiệt, phường Tân Thành, cửa ngõ hàng không quan trọng đang được đầu tư nâng cấp mở rộng kết nối Cà Mau với cả nước nha!",
  hl_bvdk_cm_moi:
    "Dự án Bệnh viện Đa khoa tỉnh Cà Mau quy mô 1.200 giường hiện đại tại phường Hòa Thành, là công trình y tế trọng điểm phục vụ chăm sóc sức khỏe cho bà con toàn vùng bán đảo Cà Mau nè!",
  hl_bvdk_cm_hienhuu:
    "Bệnh viện Đa khoa tỉnh Cà Mau tọa lạc trên trục đường Hải Thượng Lãn Ông, phường Hòa Thành, là cơ sở y tế tuyến tỉnh quen thuộc và tin cậy của người dân địa phương nha!",
  hl_cau_ganh_hao_cm:
    "Cầu Gành Hào và ngã ba sông trung tâm là nút giao đường thủy, đường bộ sầm uất kết nối các phường trung tâm An Xuyên, Tân Thành và Lý Văn Lâm đó cả nhà!",
  hl_cao_toc_cm:
    "Điểm cuối Cao tốc Bắc – Nam tuyến Cần Thơ đi Cà Mau tại xã Hồ Thị Kỷ, tuyến đường huyết mạch giúp rút ngắn đáng kể thời gian di chuyển từ TP.HCM về tới Đất Mũi nha!",
  hl_khi_dien_dam:
    "Cụm công nghiệp Khí – Điện – Đạm Cà Mau tại xã Khánh An là tổ hợp năng lượng và phân bón quy mô quốc gia, đóng góp nguồn lực phát triển kinh tế mạnh mẽ cho cả khu vực Đồng bằng sông Cửu Long nè!",
  hl_song_doc:
    "Cảng cá và đô thị biển Sông Đốc là trung tâm nghề cá sầm uất bậc nhất vùng biển Tây Nam Bộ, nổi tiếng với hàng ngàn tàu cá vươn khơi và lễ hội Nghinh Ông truyền thống đặc sắc nha cả nhà!",
  hl_khanh_hoi:
    "Cảng cá Khánh Hội và tuyến đê biển Tây thuộc xã Khánh Lâm là khu neo đậu tránh trú bão an toàn và điểm giao thương hải sản tươi ngon của ngư dân ven biển nè!",
  hl_kcn_hoa_trung:
    "Khu Công nghiệp Hòa Trung nằm dọc Quốc lộ 1A và sông Gành Hào tập trung nhiều nhà máy chế biến thủy sản xuất khẩu quy mô lớn của tỉnh Cà Mau nha!",
  hl_san_chim_dam_doi:
    "Khu bảo tồn Sân Chim Đầm Dơi tại xã Tân Duyệt là vùng sinh thái rừng ngập mặn lâu đời, nơi quy tụ hàng chục ngàn cá thể chim trời về làm tổ cực kỳ thanh bình luôn đó cả nhà!",
  hl_cau_ganh_hao_bien:
    "Cầu Gành Hào vượt cửa biển kết nối trực tiếp vùng ven biển Đông giữa Đầm Dơi và Đông Hải, mở ra tuyến giao thương và du lịch ven biển thông thoáng vô cùng thuận tiện nha!",
  hl_dien_gio_dong_hai:
    "Cụm Nhà máy Điện gió Đông Hải trải dài dọc bờ biển gió lộng với hàng chục trụ tuabin trắng muốt giữa biển khơi, là công trình năng lượng xanh và điểm ngắm biển cực kỳ ấn tượng nè!",
  hl_dh_bac_lieu:
    "Trường Đại học Bạc Liêu trên đường Võ Thị Sáu là trung tâm đào tạo đại học đa ngành trọng điểm của khu vực phía Đông tỉnh Cà Mau mới đó quý khách!",
  hl_bvdk_bl:
    "Bệnh viện Đa khoa Bạc Liêu là bệnh viện tuyến tỉnh hạng I khang trang, đảm nhận nhiệm vụ chăm sóc sức khỏe cho bà con khu vực phía Đông tỉnh nha!",
  hl_nha_mat:
    "Khu du lịch Nhà Mát ven biển nổi bật với công viên nước biển nhân tạo sôi động, cầu ngắm biển lộng gió và nhiều quán hải sản tươi ngon đúng vị Miền Tây nè!",
  hl_vuon_chim_bl:
    "Khu bảo tồn thiên nhiên Vườn Chim Bạc Liêu rộng hơn 380 ha rừng ngập mặn xanh mát, là mái nhà chung của hơn 100 loài chim quý hiếm rất đáng ghé tham quan nha cả nhà!",
  hl_den_bac_chau_thoi:
    "Đền thờ Chủ tịch Hồ Chí Minh tại xã Châu Thới là Di tích lịch sử quốc gia thiêng liêng, được nhân dân địa phương lập nên từ năm 1972 với tấm lòng kính yêu Bác vô bờ bến!",
  hl_dien_gio_hoa_binh:
    "Tổ hợp Điện gió Hòa Bình có cây cầu dẫn uốn lượn xuyên rừng phòng hộ ven biển tuyệt đẹp, rất lý tưởng để cả nhà dạo mát ngắm hoàng hôn và chụp những bức ảnh lưu niệm thật lung linh nha!",
  hl_kcn_tra_kha:
    "Khu Công nghiệp Trà Kha nằm ngay trục Quốc lộ 1A thuộc phường Vĩnh Trạch, là trung tâm chế biến nông thủy sản và hậu cần trọng điểm phía Đông tỉnh nha!",
  // --- MIỀN TÂY MỞ RỘNG (5 TỈNH/THÀNH) ---
  mk_cho_noi_cai_rang:
    "Về tới Tây Đô Cần Thơ là nhất định phải dậy sớm ghé Chợ nổi Cái Răng nghen cả nhà! Sáng tinh mơ ngồi ghe bồng bềnh trên sông, thưởng thức tô hủ tiếu lắc nóng hổi và ly cà phê sữa đá bên những chiếc ghe bầu treo cây bẹo đầy trái cây chín mọng — đúng hồn cốt Miền Tây luôn nè!",
  mk_ben_ninh_kieu:
    "Bến Ninh Kiều là niềm tự hào của người dân Cần Thơ nằm ngay ngã ba sông Hậu hiền hòa. Chiều tối dạo bước qua Cầu Đi Bộ rực rỡ ánh đèn và ngắm du thuyền xuôi dòng nghe Đờn ca tài tử thì lãng mạn hết chỗ chê luôn quý khách ơi!",
  mk_cau_can_tho:
    "Cầu Cần Thơ là cây cầu dây văng hùng vĩ bắc ngang dòng sông Hậu rộng lớn, nối liền mạch giao thông huyết mạch đi khắp Đồng bằng sông Cửu Long mình đó cả nhà!",
  mk_truc_lam_phuong_nam:
    "Thiền viện Trúc Lâm Phương Nam mang dáng dấp gỗ lim cổ kính uy nghi giữa đất vườn Phong Điền xanh mát. Bước vô khuôn viên thanh tịnh, nghe tiếng chuông ngân nhẹ là thấy lòng bình yên lắm luôn!",
  mk_chua_doi:
    "Chùa Dơi cổ kính hơn 400 năm tuổi với mái ngói chạm khắc rồng phượng tinh xảo theo nghệ thuật Khmer. Đặc biệt khu vườn cây cổ thụ phía sau chùa là ngôi nhà bình yên của hàng ngàn chú dơi quạ quý hiếm đó cả nhà!",
  mk_chua_som_rong:
    "Chùa Som Rong gây ấn tượng mạnh với Bảo tháp màu xám trắng thanh thoát như trời Âu và tượng Phật Thích Ca nhập Niết bàn dài 63 mét vô cùng uy nghiêm. Chiều hoàng hôn đứng chụp hình ở đây đẹp mê ly luôn nghen!",
  mk_lung_ngoc_hoang:
    "Khu bảo tồn thiên nhiên Lung Ngọc Hoàng rộng mênh mông với những con kênh phủ kín bèo tấm xanh rì và cánh rừng tràm nguyên sinh mát rượi, xứng danh lá phổi xanh của vùng Tây sông Hậu!",
  mk_phu_quoc:
    "Chào mừng cả nhà đến với Đảo Ngọc Phú Quốc — nay là Đặc khu Phú Quốc thuộc Tỉnh An Giang mới nè! Bãi Sao cát trắng mịn như kem, nước biển xanh ngọc bích và hoàng hôn trên vịnh Thái Lan ở đây đẹp nổi tiếng khắp thế giới luôn đó quý khách ơi!",
  mk_mieu_ba_chua_xu:
    "Miếu Bà Chúa Xứ Núi Sam là địa chỉ tâm linh thiêng liêng bậc nhất phương Nam, nơi Lễ hội Vía Bà vừa được UNESCO công nhận là Di sản văn hóa phi vật thể nhân loại. Cả nhà mình vô dâng hương cầu bình an, tài lộc cho gia đình nghen!",
  mk_tra_su:
    "Rừng Tràm Trà Sư đẹp như một bức tranh thủy mặc xanh ngắt luôn đó cả nhà ơi! Ngồi xuồng ba lá nhẹ nhàng rẽ thảm bèo cám giữa hàng tràm cao vút, nghe chim hót líu lo và bước trên cây cầu tre vạn bước thì mát rượi quên cả nắng hè!",
  mk_nui_sam:
    "Đỉnh Núi Sam cao gần ba trăm mét nổi bật giữa đồng bằng Thất Sơn hùng vĩ. Đứng từ trên cao nhìn xuống những cánh đồng lúa thẳng cánh cò bay và dòng kênh Vĩnh Tế lịch sử thấy quê hương mình đẹp nao lòng luôn!",
  mk_rach_gia:
    "Rạch Giá nay là trung tâm hành chính sôi động của Tỉnh An Giang mới với khu đô thị lấn biển hiện đại và cảng tàu cao tốc tấp nập đưa du khách ra Phú Quốc, Nam Du và Hòn Sơn!",
  mk_ha_tien:
    "Hà Tiên mộng mơ nức tiếng từ xưa với mười cảnh đẹp Hà Tiên Thập Cảnh, hang đá Thạch Động kỳ ảo và bãi biển Mũi Nai hiền hòa nơi cực Tây biên giới Tổ quốc!",
  mk_sa_dec:
    "Ghé Làng Hoa Sa Đéc xứ sen hồng là lạc vô biển hoa rực rỡ bốn mùa luôn nè cả nhà! Độc đáo nhất là bà con trồng hoa trên giàn tre bắc qua mặt nước, rồi mình nhớ ghé Nhà cổ Huỳnh Thủy Lê và thưởng thức tô hủ tiếu Sa Đéc chính gốc nha!",
  mk_tram_chim:
    "Vườn Quốc gia Tràm Chim lưu giữ trọn vẹn vẻ đẹp hoang sơ của Đồng Tháp Mười với những đồng sen hồng bát ngát và là mái nhà của loài Sếu đầu đỏ quý hiếm!",
  mk_go_thap:
    "Khu di tích Quốc gia Đặc biệt Gò Tháp mang đậm dấu ấn văn hóa Óc Eo ngàn năm cùng đền thờ hai vị anh hùng Võ Duy Dương và Đốc Binh Kiều giữa hương sen thoang thoảng!",
  mk_chua_vinh_trang:
    "Chùa Vĩnh Tràng ở Mỹ Tho đẹp lộng lẫy với kiến trúc giao thoa tinh tế giữa Á và Âu, nổi bật với những pho tượng Phật khổng lồ uy nghiêm giữa khu vườn bonsai xanh mát!",
  mk_cau_rach_mieu:
    "Từ chân Cầu Rạch Miễu, cả nhà lên thuyền máy băng qua dòng sông Tiền mênh mông tới Cù lao Thới Sơn, ngồi xuồng ba lá trong con rạch dừa nước, ăn trái cây miệt vườn và nghe Đờn ca tài tử ngọt lịm luôn nghen!",
  mk_cau_my_thuan:
    "Cặp cầu dây văng Mỹ Thuận 1 và Mỹ Thuận 2 sừng sững bên nhau bắc qua sông Tiền là biểu tượng phát triển mới nối thông tuyến cao tốc từ TP.HCM về thẳng Cần Thơ và Cà Mau quê mình đó cả nhà!",
  mk_con_phung:
    "Về Xứ Dừa Cồn Phụng là thấy rợp bóng dừa xanh mát rượi hai bên bờ sông! Cả nhà nhớ xem bà con nấu kẹo dừa nóng hổi thơm lừng, uống nước dừa xiêm ngọt thanh và dạo xe ngựa quanh đường làng nha!",
  mk_ao_ba_om:
    "Ao Bà Om cổ kính phẳng lặng như tấm gương khổng lồ soi bóng hàng trăm cây dầu, cây sao cổ thụ có bộ rễ uốn lượn kỳ ảo — một biểu tượng thơ mộng không thể bỏ lỡ của vùng đất Trà Vinh xưa, nay thuộc Tỉnh Vĩnh Long mới nè!",
  mk_chua_ang:
    "Nằm ngay cạnh Ao Bà Om, Chùa Âng là ngôi chùa Khmer cổ kính bậc nhất với mái ngói nhiều tầng rực rỡ và nghệ thuật điêu khắc tinh xảo mang đậm bản sắc văn hóa phương Nam!",
  mk_bien_ba_dong:
    "Biển Ba Động lộng gió với hàng phi lao rì rào và những cánh quạt điện gió vươn cao ngoài khơi xa, mang vẻ đẹp mộc mạc bình yên rất riêng của vùng duyên hải Miền Tây!",
  mk_tan_lap:
    "Làng nổi Tân Lập giữa vùng Đồng Tháp Mười nổi tiếng với con đường xuyên rừng tràm dài 5 cây số xanh mướt, đứng trên tháp quan sát nhìn ra biển rừng bát ngát cực kỳ thư thái luôn đó quý khách!",
  mk_nui_ba_den:
    "Núi Bà Đen cao 986 mét được mệnh danh là nóc nhà Nam Bộ! Lên cáp treo chạm biển mây bồng bềnh và chiêm bái tượng Phật Bà Tây Bổ Đà Sơn uy nghi giữa trời xanh thật sự là trải nghiệm đáng nhớ lắm luôn!",
  mk_toa_thanh_tn:
    "Tòa Thánh Tây Ninh nổi tiếng với kiến trúc tôn giáo đồ sộ, sắc màu tươi sáng và hàng cột rồng chạm trổ tinh tế, là điểm tham quan văn hóa đặc sắc bậc nhất khu vực cửa ngõ Miền Tây!"
};

function softenToMekongWording(text = "") {
  return String(text || "")
    .replace(/(^|[\s,.;!?])nhé(?=$|[\s,.;!?])/gi, "$1nha")
    .replace(/(^|[\s,.;!?])vào(?=$|[\s,.;!?])/gi, "$1vô")
    .replace(/(^|[\s,.;!?])đến(?=$|[\s,.;!?])/gi, "$1tới")
    .trim();
}

const MEKONG_MID_TRANSITIONS = [
  (idx, name, ward) => `Dạ tiếp theo trong hành trình, em mời quý cô chú anh chị cùng ghé điểm số ${idx + 1}, ${name}${ward} nha.`,
  (idx, name, ward) => `Cả nhà mình ơi, trước mắt tụi mình bây giờ chính là điểm số ${idx + 1}, ${name}${ward} nè.`,
  (idx, name, ward) => `Dạ bây giờ em mời đoàn mình dừng chân tham quan và chụp hình lưu niệm tại ${name}${ward} nha.`
];

export function getTourGuideStoryForStop(stop) {
  if (!stop) return "";
  const clipKey = resolvePlaceClipId(stop);
  if (clipKey && TOUR_GUIDE_STORIES[clipKey]) return TOUR_GUIDE_STORIES[clipKey];
  const key = stop.refId || stop.id || "";
  if (key && TOUR_GUIDE_STORIES[key]) return TOUR_GUIDE_STORIES[key];
  const rawNote = softenToMekongWording(stop.note || stop.desc || "");
  return rawNote ? `${rawNote}.` : "";
}

export function buildSouthernTourNarration(stop, idx, total, tourName = "") {
  const name = stop?.shortName || stop?.name || "điểm tham quan";
  const wardPart = stop?.ward ? `, thuộc ${stop.ward}` : "";
  const story = getTourGuideStoryForStop(stop);
  const storyPart = story ? ` ${story}` : "";

  if (idx === 0) {
    return `Dạ em xin kính chào quý cô chú, anh chị và cả nhà mình đã đến với hành trình ${tourName || "du lịch Cà Mau"} nha! Điểm dừng đầu tiên em mời cả nhà ghé thăm là ${name}${wardPart}.${storyPart}`;
  }
  if (idx === total - 1 && total > 1) {
    return `Dạ mình đã tới điểm dừng chân cuối cùng của chuyến đi hôm nay rồi nè quý cô chú anh chị ơi: ${name}${wardPart}.${storyPart}`;
  }
  const tpl = MEKONG_MID_TRANSITIONS[idx % MEKONG_MID_TRANSITIONS.length];
  return `${tpl(idx, name, wardPart)}${storyPart}`;
}

export function buildSinglePlaceGuideScript(place) {
  const name = place?.shortName || place?.name || "địa danh Cà Mau";
  const wardPart = place?.ward ? `, thuộc ${place.ward}` : "";
  const story = getTourGuideStoryForStop(place);
  const body = story || (place?.desc ? `${softenToMekongWording(place.desc)}.` : "Đây là một điểm dừng chân rất đáng ghé trải nghiệm tại vùng đất sông nước Cà Mau.");
  return `Dạ em chào quý khách nha! Trước mắt mình là ${name}${wardPart}. ${body}`;
}

export function buildTourCompleteGuideScript(tourName, stopCount) {
  return `Dạ vậy là đoàn mình vừa tham quan trọn vẹn ${stopCount} điểm tuyệt đẹp trong hành trình ${tourName || "du lịch Cà Mau"} rồi đó cả nhà ơi! Em cảm ơn quý cô chú, anh chị đã đồng hành cùng em nha. Mình có muốn cùng em khám phá thêm một chuyến du lịch khác ở Cà Mau nữa hông nè?`;
}

export function stopTourSpeech() {
  speechSessionId += 1;
  if (speechChainTimer) {
    clearTimeout(speechChainTimer);
    speechChainTimer = null;
  }
  if (singletonAudio) {
    try {
      singletonAudio.onended = null;
      singletonAudio.onerror = null;
      singletonAudio.pause();
      singletonAudio.currentTime = 0;
    } catch {}
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

function splitIntoGuideClauses(text) {
  return String(text || "")
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Dự phòng chỉ khi mất mạng hoàn toàn & file MP3 chưa được cache offline.
 * Tuyệt đối CHẶN giọng nam; nếu thiết bị không có giọng nữ tiếng Việt thì
 * giữ im lặng + hiện phụ đề sạch đẹp (không bao giờ phát giọng nam/lạ).
 */
function speakFemaleWebSpeechFallback(text, mySession, options = {}) {
  if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) {
    options.onEnd?.();
    return false;
  }
  const chosen = pickSouthernVietnameseVoice(refreshVoicesList());
  if (!chosen) {
    options.onEnd?.();
    return false;
  }
  const clauses = splitIntoGuideClauses(text);
  if (!clauses.length) {
    options.onEnd?.();
    return false;
  }

  let finished = false;
  const done = () => {
    if (finished || mySession !== speechSessionId) return;
    finished = true;
    options.onEnd?.();
  };

  const baseRate = Math.max(0.84, Math.min(1.12, getTourVoiceRate() * 0.94));
  const speakAt = (i) => {
    if (mySession !== speechSessionId) return;
    if (i >= clauses.length) {
      done();
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(clauses[i]);
      utter.lang = "vi-VN";
      utter.voice = chosen;
      utter.rate = baseRate;
      utter.pitch = 1.06;
      utter.onend = () => {
        if (mySession !== speechSessionId) return;
        speechChainTimer = setTimeout(() => speakAt(i + 1), 190);
      };
      utter.onerror = () => {
        if (mySession !== speechSessionId) return;
        done();
      };
      window.speechSynthesis.speak(utter);
    } catch {
      done();
    }
  };

  speakAt(0);
  return true;
}

/**
 * Phát tuần tự danh sách clip MP3 giọng Nữ Miền Tây chuẩn qua 1 <audio> duy nhất.
 */
function playMekongClipQueue(clipIds, mySession, fallbackText, options = {}) {
  const validClips = (clipIds || []).filter((id) => id && GUIDE_CLIP_IDS.has(id));
  const audio = getOrCreateGuideAudio();
  if (!audio || !validClips.length) {
    return speakFemaleWebSpeechFallback(fallbackText, mySession, options);
  }

  let finished = false;
  const done = () => {
    if (finished || mySession !== speechSessionId) return;
    finished = true;
    options.onEnd?.();
  };

  // Preload clip tiếp theo trong chuỗi ngay lập tức
  if (validClips.length > 1) preloadGuideClip(validClips[1]);
  options.onStart?.({ voice: { name: getGuideVoiceSummary() }, clips: validClips });

  const playIdx = (i) => {
    if (mySession !== speechSessionId) return;
    if (i >= validClips.length) {
      done();
      return;
    }
    if (i + 1 < validClips.length) preloadGuideClip(validClips[i + 1]);

    const clipId = validClips[i];
    const url = getClipUrl(clipId);

    const onEnd = () => {
      if (mySession !== speechSessionId) return;
      audio.onended = null;
      audio.onerror = null;
      if (i + 1 < validClips.length) {
        speechChainTimer = setTimeout(() => playIdx(i + 1), 170);
      } else {
        done();
      }
    };

    const onErr = () => {
      if (mySession !== speechSessionId) return;
      audio.onended = null;
      audio.onerror = null;
      // Nếu lỗi tải mạng ở clip đầu -> thử fallback nữ offline an toàn
      if (i === 0 && fallbackText) {
        speakFemaleWebSpeechFallback(fallbackText, mySession, options);
      } else {
        done();
      }
    };

    try {
      audio.onended = onEnd;
      audio.onerror = onErr;
      audio.volume = 1;
      audio.src = url;
      const rate = Number.isFinite(options.rate) ? options.rate : getTourVoiceRate();
      audio.playbackRate = Math.max(0.85, Math.min(1.25, rate));
      try {
        audio.preservesPitch = true;
        audio.mozPreservesPitch = true;
        audio.webkitPreservesPitch = true;
      } catch {}

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            audioUnlocked = true;
          })
          .catch((err) => {
            if (mySession !== speechSessionId) return;
            audio.onended = null;
            audio.onerror = null;
            if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
              if (err.name === "NotAllowedError") options.onBlocked?.();
              done();
            } else {
              onErr();
            }
          });
      }
    } catch {
      onErr();
    }
  };

  playIdx(0);
  return true;
}

function buildClipPlaylistForGuide(options = {}) {
  const phase = options.tourPhase || "";
  if (Array.isArray(options.clips) && options.clips.length) {
    return options.clips;
  }
  if (phase === "sample") return ["sample"];
  if (phase === "complete") return ["tour_complete"];

  const placeClip = resolvePlaceClipId(options.place || options.placeId);
  const stopClip = placeClip || "place_custom";

  if (phase === "start") return ["intro_start", stopClip];
  if (phase === "end") return ["tr_last", stopClip];
  if (phase === "mid") {
    const idx = Number.isFinite(options.stopIndex) ? options.stopIndex : 1;
    const tr = ["tr_1", "tr_2", "tr_3"][Math.abs(idx) % 3];
    return [tr, stopClip];
  }
  if (phase === "single" || options.place || options.placeId) {
    return [stopClip];
  }
  return ["sample"];
}

/**
 * Thuyết minh Hướng dẫn viên Du lịch Nữ Miền Tây Chuẩn (Khóa cứng tích hợp mọi thiết bị & trình duyệt)
 */
export function speakTourGuide(text, options = {}) {
  if (!text && !options.clips && !options.tourPhase && !options.place) {
    options.onEnd?.();
    return false;
  }
  stopTourSpeech();
  const mySession = speechSessionId;
  const playlist = buildClipPlaylistForGuide(options);
  return playMekongClipQueue(playlist, mySession, text, options);
}

/**
 * Dẫn đường giọng Nữ Miền Tây chuẩn tích hợp (khóa cứng trên mọi thiết bị)
 */
export function speakVi(text, enabled = true, minGapMs = 2600, options = {}) {
  if (!enabled || !text) return;
  const now = Date.now();
  if (minGapMs > 0 && text === lastSpokenText && now - lastSpokenAt < minGapMs) return;
  lastSpokenText = text;
  lastSpokenAt = now;

  const navClip = resolveNavCueClipId(text, options.maneuver);
  stopTourSpeech();
  const mySession = speechSessionId;
  if (navClip) {
    playMekongClipQueue([navClip], mySession, text, options);
  } else {
    speakFemaleWebSpeechFallback(text, mySession, options);
  }
}

let wakeLockSentinel = null;

export async function requestNavWakeLock() {
  try {
    if (typeof navigator !== "undefined" && navigator.wakeLock && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => { wakeLockSentinel = null; });
    }
  } catch {}
}

export async function releaseNavWakeLock() {
  try {
    if (wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch {}
}

export function computeHeadingDeg(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const y = Math.sin(toRad(lng2 - lng1)) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lng2 - lng1));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export function minDistanceToRouteMeters(lat, lng, coordsLatLng) {
  if (!coordsLatLng || !coordsLatLng.length) return Infinity;
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  let best = Infinity;
  const step = Math.max(1, Math.floor(coordsLatLng.length / 180));
  for (let i = 0; i < coordsLatLng.length; i += step) {
    const [la, ln] = coordsLatLng[i];
    const dLat = toRad(la - lat);
    const dLng = toRad(ln - lng);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(la)) * Math.sin(dLng / 2) ** 2;
    const d = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (d < best) best = d;
  }
  return best;
}
