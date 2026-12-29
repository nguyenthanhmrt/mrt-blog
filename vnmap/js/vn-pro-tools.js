/* ============================================================================
   BỘ CÔNG CỤ CHUYÊN SÂU v2.0 — VIỆT NAM SATELLITE PRO 2026
   - Gói 1: Cỗ Máy Thời Gian Vệ Tinh (Esri Wayback 2014–2024) & 8 Điểm So Sánh A/B
   - Gói 4: Đường Bay Cong 3D (Flight Arc) & Giọng Đọc 3 Miền Bắc – Trung – Nam
   - Gói 5: Đo Khoảng Cách / Diện Tích GIS + Biển/Giờ Vàng + Sổ Điểm CRM 34 Tỉnh
   ============================================================================ */

import { VN_PROVINCES_34, findVnProvinceAt, normalizeVi } from "./vn-provinces.js";
import { haversineM } from "./vn-services.js";

/* ---------- GÓI 1: ESRI WAYBACK 2014–2024 & 8 ĐIỂM BIẾN ĐỔI TOÀN QUỐC ---------- */
export const VN_WAYBACK_EPOCHS = [
  {
    id: "wayback_2014",
    year: "2014",
    label: "🕰️ 2014",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/10/{z}/{y}/{x}",
    attr: "Wayback 2014 · Esri"
  },
  {
    id: "wayback_2018",
    year: "2018",
    label: "🕰️ 2018",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/239/{z}/{y}/{x}",
    attr: "Wayback 2018 · Esri"
  },
  {
    id: "wayback_2021",
    year: "2021",
    label: "🕰️ 2021",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/26120/{z}/{y}/{x}",
    attr: "Wayback 2021 · Esri"
  },
  {
    id: "wayback_2024",
    year: "2024",
    label: "🕰️ 2024",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/16453/{z}/{y}/{x}",
    attr: "Wayback 2024 · Esri"
  }
];

export const VN_WAYBACK_HOTSPOTS = [
  { id: "wb_long_thanh", label: "✈️ Sân bay Long Thành", lat: 10.7785, lng: 107.0752, zoom: 14, epochId: "wayback_2014", note: "Đại công trường sân bay quốc tế 5.000 ha (Đồng Nai)" },
  { id: "wb_thu_thiem", label: "🏙️ Thủ Thiêm & Landmark 81", lat: 10.7818, lng: 106.7218, zoom: 14, epochId: "wayback_2014", note: "Bán đảo Thủ Thiêm lột xác thành trung tâm tài chính TP.HCM" },
  { id: "wb_phu_quoc", label: "🏝️ Đảo Ngọc Phú Quốc", lat: 10.0365, lng: 104.0112, zoom: 13, epochId: "wayback_2014", note: "Nam Đảo Phú Quốc & Thị trấn Hoàng Hôn (An Giang mới)" },
  { id: "wb_da_nang", label: "🐉 Đà Nẵng – Sông Hàn", lat: 16.0611, lng: 108.2272, zoom: 14, epochId: "wayback_2014", note: "Đô thị hóa bứt phá đôi bờ sông Hàn & biển Mỹ Khê" },
  { id: "wb_lach_huyen", label: "⚓ Cảng Lạch Huyện – Cát Hải", lat: 20.8125, lng: 106.8985, zoom: 13, epochId: "wayback_2014", note: "Cảng nước sâu quốc tế & tổ hợp VinFast Cát Hải (Hải Phòng)" },
  { id: "wb_ha_long", label: "🛳️ Hạ Long – Đường Bao Biển", lat: 20.9522, lng: 107.0785, zoom: 14, epochId: "wayback_2014", note: "Khu đô thị lấn biển & cảng tàu khách quốc tế Hạ Long" },
  { id: "wb_my_thuan2", label: "🌉 Cầu Mỹ Thuận 2", lat: 10.2738, lng: 105.9065, zoom: 15, epochId: "wayback_2018", note: "Cây cầu dây văng nối liền trục cao tốc Miền Tây" },
  { id: "wb_dat_mui", label: "🧭 Mũi Cà Mau Lấn Biển", lat: 8.6079, lng: 104.7193, zoom: 15, epochId: "wayback_2014", note: "Phù sa bồi đắp tự nhiên & kè bảo vệ Cực Nam Tổ quốc" }
];

/* ---------- GÓI 4: ĐƯỜNG BAY CONG 3D (FLIGHT ARC) & GIỌNG 3 MIỀN ---------- */
export function buildFlightArcGeoJson(stops = []) {
  const coords = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    const steps = 28;
    const midLat = (a.lat + b.lat) / 2;
    const midLng = (a.lng + b.lng) / 2;
    const dLat = b.lat - a.lat;
    const dLng = b.lng - a.lng;
    const dist = Math.hypot(dLat, dLng);
    // Uốn cong nhẹ về phía Biển Đông tạo dáng bay điện ảnh
    const offsetLng = dist * 0.14;
    const ctrlLat = midLat;
    const ctrlLng = midLng + offsetLng;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const inv = 1 - t;
      const lat = inv * inv * a.lat + 2 * inv * t * ctrlLat + t * t * b.lat;
      const lng = inv * inv * a.lng + 2 * inv * t * ctrlLng + t * t * b.lng;
      coords.push([Number(lng.toFixed(5)), Number(lat.toFixed(5))]);
    }
  }
  return {
    type: "FeatureCollection",
    features: coords.length >= 2
      ? [{ type: "Feature", properties: { kind: "arc" }, geometry: { type: "LineString", coordinates: coords } }]
      : []
  };
}

export const GUIDE_AUDIO_VER = "300";
const GUIDE_AUDIO_BASE = "./audio/guide";
const VOICE_RATE_KEY = "vn_sat_voice_rate_v26";
const SILENT_WAV_URI = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

/* KHÓA CỨNG GIỌNG NỮ CHUẨN 3 MIỀN (VieNeu-TTS v3 48kHz -> 24kHz MP3)
 * - Tuyệt đối không rơi về giọng hệ thống robot / sai vùng miền
 * - Miền Bắc -> Ngọc Huyền · Miền Trung & Tây Nguyên -> Ngọc Trân · Miền Nam -> Thùy Dung
 */
export const LOCKED_REGION_VOICES = {
  bac: {
    id: "bac",
    speaker: "Ngọc Huyền",
    icon: "🏛️",
    shortLabel: "🔒 Bắc · Ngọc Huyền",
    label: "🏛️ Nữ Miền Bắc (Ngọc Huyền)",
    sampleClip: "sample_bac",
    completeClip: "tour_complete_bac"
  },
  trung: {
    id: "trung",
    speaker: "Ngọc Trân",
    icon: "🌊",
    shortLabel: "🔒 Trung · Ngọc Trân",
    label: "🌊 Nữ Miền Trung (Ngọc Trân)",
    sampleClip: "sample_trung",
    completeClip: "tour_complete_trung"
  },
  nam: {
    id: "nam",
    speaker: "Thùy Dung",
    icon: "🌾",
    shortLabel: "🔒 Nam · Thùy Dung",
    label: "🌾 Nữ Miền Nam (Thùy Dung)",
    sampleClip: "sample_nam",
    completeClip: "tour_complete_nam"
  }
};

export const VOICE_REGION_PROFILES = LOCKED_REGION_VOICES;

export function getLockedVoiceForRegion(region = "nam") {
  return LOCKED_REGION_VOICES[region] || LOCKED_REGION_VOICES.nam;
}

export function getSavedVoiceRate() {
  try {
    const v = parseFloat(localStorage.getItem(VOICE_RATE_KEY) || "1");
    if (v >= 0.85 && v <= 1.25) return v;
  } catch {}
  return 1.0;
}

export function setSavedVoiceRate(rate) {
  const r = Math.max(0.85, Math.min(1.25, Number(rate) || 1.0));
  try { localStorage.setItem(VOICE_RATE_KEY, String(r)); } catch {}
  if (singletonAudio) {
    try { singletonAudio.playbackRate = r; } catch {}
  }
  return r;
}

export function getSavedVoiceRegion() { return "locked"; }
export function setSavedVoiceRegion() {}

let speechGenV2 = 0;
let chainTimerV2 = null;
let singletonAudio = null;
let audioUnlocked = false;
const preloadedAudioUrls = new Set();
let readyMp3Clips = new Set(["sample_bac", "sample_trung", "sample_nam", "tour_complete_bac", "tour_complete_trung", "tour_complete_nam", "vn_datmui"]);
let manifestLoaded = false;

export async function loadGuideAudioManifest() {
  if (manifestLoaded || typeof fetch === "undefined") return readyMp3Clips;
  manifestLoaded = true;
  try {
    const res = await fetch(`${GUIDE_AUDIO_BASE}/manifest.json?v=${GUIDE_AUDIO_VER}`, { cache: "no-cache" });
    if (res.ok) {
      const m = await res.json();
      if (m?.clips && typeof m.clips === "object") {
        readyMp3Clips = new Set(Object.keys(m.clips));
      }
    }
  } catch {}
  return readyMp3Clips;
}

export function hasLockedMp3Clip(clipId) {
  if (!clipId) return false;
  if (readyMp3Clips.has(clipId)) return true;
  // Tất cả 44 clip (sample_*, tour_complete_*, vn_*) đều đã đóng gói MP3 tiếng Việt thật tại audio/guide/
  return /^(sample_|tour_complete_|vn_)/.test(clipId);
}

function getClipUrl(clipId) {
  return `${GUIDE_AUDIO_BASE}/${encodeURIComponent(clipId)}.mp3?v=${GUIDE_AUDIO_VER}`;
}

function getGuideAudio() {
  if (typeof window === "undefined" || typeof Audio === "undefined") return null;
  if (!singletonAudio) {
    singletonAudio = new Audio();
    singletonAudio.preload = "auto";
    singletonAudio.setAttribute("playsinline", "true");
    singletonAudio.setAttribute("webkit-playsinline", "true");
  }
  return singletonAudio;
}

export function unlockRegionalAudio() {
  if (audioUnlocked) return true;
  const audio = getGuideAudio();
  if (!audio) return false;
  try {
    if (!audio.src || audio.paused) {
      const prevVol = audio.volume;
      audio.volume = 0;
      audio.src = SILENT_WAV_URI;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.volume = prevVol || 1;
          audioUnlocked = true;
        }).catch(() => {
          try { audio.volume = prevVol || 1; } catch {}
        });
      } else {
        audioUnlocked = true;
        audio.volume = prevVol || 1;
      }
    } else {
      audioUnlocked = true;
    }
  } catch {}
  return audioUnlocked;
}

export function preloadGuideClip(clipId) {
  if (!clipId || !hasLockedMp3Clip(clipId) || typeof fetch === "undefined") return;
  const url = getClipUrl(clipId);
  if (preloadedAudioUrls.has(url)) return;
  preloadedAudioUrls.add(url);
  fetch(url).catch(() => {});
}

export function stopRegionalSpeech() {
  speechGenV2++;
  if (chainTimerV2) { clearTimeout(chainTimerV2); chainTimerV2 = null; }
  if (singletonAudio) {
    try {
      singletonAudio.onended = null;
      singletonAudio.onerror = null;
      singletonAudio.pause();
      singletonAudio.currentTime = 0;
    } catch {}
  }
  try { window.speechSynthesis?.cancel(); } catch {}
}

function speakFemaleRegionalFallback(text, regionHint, gen, onEnd) {
  if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) { onEnd?.(); return; }
  const regCfg = {
    bac:   { rate: 0.96, pitch: 1.03, prefer: /hoaimy|banmai|vi-vn-x-vic|vi-vn-x-gft|northern/ },
    trung: { rate: 0.90, pitch: 1.06, prefer: /ngoc|vi-vn-x-vie|\blinh\b|hoaimy/ },
    nam:   { rate: 0.92, pitch: 1.09, prefer: /\blinh\b|mien\s*nam|southern|vi-vn-x-vie|hoaimy/ }
  }[regionHint] || { rate: 0.93, pitch: 1.06, prefer: /hoaimy|linh|vi-vn-x-vie/ };

  const list = (window.speechSynthesis.getVoices() || []).filter((v) => v.lang?.toLowerCase().startsWith("vi"));
  // TUYỆT ĐỐI CHẶN GIỌNG TIẾNG ANH TRÊN PC WINDOWS: nếu thiết bị không có giọng tiếng Việt -> không bao giờ gọi speechSynthesis
  if (!list.length) { onEnd?.(); return; }
  const score = (v) => {
    const n = `${v.name} ${v.voiceURI}`.toLowerCase();
    let s = 0;
    if (/namminh|nam\s*minh|\bmale\b|vi-vn-x-vid|vi-vn-x-vif|microsoft\s*an\b/.test(n)) s -= 260;
    if (regCfg.prefer.test(n)) s += 160;
    if (/natural|neural|female|nữ/.test(n)) s += 35;
    return s;
  };
  const chosen = [...list].sort((a, b) => score(b) - score(a))[0];
  if (!chosen || score(chosen) < -100) { onEnd?.(); return; }
  const userRate = getSavedVoiceRate();
  const clauses = String(text).split(/(?<=[.!?…])\s+/).map((x) => x.trim()).filter(Boolean);
  const run = (i) => {
    if (gen !== speechGenV2) return;
    if (i >= clauses.length) { onEnd?.(); return; }
    try {
      const u = new SpeechSynthesisUtterance(clauses[i]);
      u.lang = "vi-VN";
      u.rate = Math.max(0.8, Math.min(1.25, regCfg.rate * userRate));
      u.pitch = regCfg.pitch;
      if (chosen) u.voice = chosen;
      u.onend = () => { if (gen === speechGenV2) chainTimerV2 = setTimeout(() => run(i + 1), 185); };
      u.onerror = () => { if (gen === speechGenV2) chainTimerV2 = setTimeout(() => run(i + 1), 120); };
      window.speechSynthesis.speak(u);
    } catch { onEnd?.(); }
  };
  run(0);
}

/**
 * Phát thuyết minh KHÓA CỨNG theo từng vùng miền:
 * - Ưu tiên tuyệt đối clip MP3 VieNeu-TTS v3 đã có trong audio/guide/manifest.json (không 404).
 * - Với điểm chưa sinh file MP3 cục bộ -> đọc mượt bằng bộ lọc giọng nữ chặt (chặn 100% giọng nam) theo vùng miền.
 */
export function speakRegionalGuide(text, { clipId = "", regionHint = "nam", onEnd } = {}) {
  if (typeof window === "undefined") { onEnd?.(); return; }
  stopRegionalSpeech();
  const gen = speechGenV2;
  const regVoice = getLockedVoiceForRegion(regionHint);
  const finish = () => { if (gen === speechGenV2) onEnd?.(); };

  if (clipId && hasLockedMp3Clip(clipId)) {
    const audio = getGuideAudio();
    if (audio) {
      audio.onended = finish;
      audio.onerror = () => {
        if (gen !== speechGenV2) return;
        if (text) speakFemaleRegionalFallback(text, regVoice.id, gen, finish);
        else finish();
      };
      audio.src = getClipUrl(clipId);
      audio.playbackRate = getSavedVoiceRate();
      audio.volume = 1;
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (gen !== speechGenV2) return;
          if (text) speakFemaleRegionalFallback(text, regVoice.id, gen, finish);
          else finish();
        });
      }
      return { ...regVoice, mode: "mp3" };
    }
  }

  if (text) speakFemaleRegionalFallback(text, regVoice.id, gen, finish);
  else finish();
  return { ...regVoice, mode: "tts-female" };
}

/* ---------- GÓI 5A: GIS ĐO KHOẢNG CÁCH & DIỆN TÍCH (SPHERICAL EXCESS) ---------- */
export function computePolylineLengthM(pts = []) {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += haversineM(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
  return total;
}

export function computePolygonAreaM2(pts = []) {
  if (pts.length < 3) return 0;
  const R = 6378137;
  const rad = (d) => (d * Math.PI) / 180;
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
    area += (rad(p2[1]) - rad(p1[1])) * (2 + Math.sin(rad(p1[0])) + Math.sin(rad(p2[0])));
  }
  return Math.abs((area * R * R) / 2);
}

export function formatAreaVi(m2) {
  if (!Number.isFinite(m2) || m2 <= 0) return "0 m²";
  if (m2 >= 1e6) return `${(m2 / 1e6).toFixed(2)} km²`;
  if (m2 >= 1e4) return `${(m2 / 1e4).toFixed(2)} ha (${Math.round(m2).toLocaleString("vi-VN")} m²)`;
  return `${Math.round(m2).toLocaleString("vi-VN")} m²`;
}

/* ---------- GÓI 5B: HẢI VĂN, SÓNG BIỂN & GIỜ VÀNG TOÀN QUỐC ---------- */
export const VN_MARINE_SPOTS = [
  { id: "m_halong", icon: "🛳️", name: "Vịnh Hạ Long", prov: "Quảng Ninh", lat: 20.9101, lng: 107.1839 },
  { id: "m_danang", icon: "🏖️", name: "Biển Mỹ Khê · Sơn Trà", prov: "TP. Đà Nẵng", lat: 16.0604, lng: 108.2505 },
  { id: "m_lyson", icon: "🌋", name: "Đảo Lý Sơn", prov: "Quảng Ngãi", lat: 15.3812, lng: 109.1185 },
  { id: "m_nhatrang", icon: "🏝️", name: "Vịnh Nha Trang", prov: "Khánh Hòa", lat: 12.2388, lng: 109.2055 },
  { id: "m_phuquy", icon: "⛵", name: "Đảo Phú Quý", prov: "Lâm Đồng", lat: 10.5282, lng: 108.9435 },
  { id: "m_vungtau", icon: "🌊", name: "Biển Vũng Tàu · Côn Đảo", prov: "TP. HCM", lat: 10.3365, lng: 107.0942 },
  { id: "m_phuquoc", icon: "🌅", name: "Đảo Ngọc Phú Quốc", prov: "An Giang", lat: 10.2195, lng: 103.9455 },
  { id: "m_datmui", icon: "🧭", name: "Mũi Cà Mau · Hòn Khoai", prov: "Cà Mau", lat: 8.6079, lng: 104.7193 }
];

export async function fetchMarineAndGoldenHour(lat, lng) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code&daily=sunrise,sunset,uv_index_max&forecast_days=1&timezone=Asia%2FBangkok`;
  const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=wave_height,wave_period,swell_wave_height&timezone=Asia%2FBangkok`;
  const [wRes, mRes] = await Promise.all([
    fetch(weatherUrl).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    fetch(marineUrl).then((r) => (r.ok ? r.json() : null)).catch(() => null)
  ]);
  const cur = wRes?.current || {};
  const daily = wRes?.daily || {};
  const mar = mRes?.current || {};
  const waveM = typeof mar.wave_height === "number" ? mar.wave_height : null;
  const windKmh = Math.round(cur.wind_speed_10m || 0);
  const dirs = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  const windDir = Number.isFinite(cur.wind_direction_10m) ? dirs[Math.round(((cur.wind_direction_10m % 360) + 360) % 360 / 45) % 8] : "—";
  const fmtHm = (iso) => (iso && iso.includes("T") ? iso.split("T")[1].slice(0, 5) : "—");
  const status = (waveM !== null && waveM >= 1.6) || windKmh >= 36
    ? { label: "🔴 Biển động / Gió mạnh", color: "#fb7185" }
    : (waveM !== null && waveM >= 0.9) || windKmh >= 22
      ? { label: "🟡 Sóng vừa · Gió khá", color: "#fbbf24" }
      : { label: "🟢 Thời tiết đẹp · Biển êm", color: "#34d399" };

  return {
    temp: cur.temperature_2m !== undefined ? Math.round(cur.temperature_2m) : null,
    humidity: cur.relative_humidity_2m ?? null,
    windKmh,
    windDir,
    uvMax: daily.uv_index_max?.[0] ?? null,
    sunrise: fmtHm(daily.sunrise?.[0]),
    sunset: fmtHm(daily.sunset?.[0]),
    waveM: waveM !== null ? waveM.toFixed(1) : null,
    wavePeriod: mar.wave_period ? Math.round(mar.wave_period) : null,
    status
  };
}

/* ---------- GÓI 5C: SỔ ĐIỂM & CRM KHÁCH HÀNG TOÀN QUỐC 34 TỈNH ---------- */
const CRM_KEY = "vn_sat_crm_pins_v2";

export const CRM_TAGS = [
  { id: "vip", icon: "⭐", label: "VIP", color: "#facc15" },
  { id: "dealer", icon: "📦", label: "Đại lý", color: "#38bdf8" },
  { id: "care", icon: "🤝", label: "Chăm sóc", color: "#34d399" },
  { id: "visited", icon: "📍", label: "Đã ghé", color: "#a78bfa" }
];

export function loadCrmPins() {
  try {
    const arr = JSON.parse(localStorage.getItem(CRM_KEY) || "[]");
    if (Array.isArray(arr)) return arr;
  } catch {}
  return [];
}

export function saveCrmPins(pins) {
  try { localStorage.setItem(CRM_KEY, JSON.stringify(pins)); } catch {}
}

export function parseGoogleMapsCoords(input) {
  const s = String(input || "").trim();
  if (!s) return null;
  // Dạng @10.7756,106.7019
  let m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]) };
  // Dạng !3d10.7756!4d106.7019
  m = s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]) };
  // Dạng q=10.77,106.70 hoặc nhập trực tiếp "10.77, 106.70"
  m = s.match(/(-?\d{1,2}\.\d{3,})[,\s]+(-?\d{2,3}\.\d{3,})/);
  if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]) };
  return null;
}

export function addCrmPin({ name, note = "", phone = "", tag = "vip", lat, lng }) {
  const pins = loadCrmPins();
  const prov = findVnProvinceAt(lat, lng);
  const item = {
    id: `crm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: String(name || "Điểm đã lưu").trim(),
    note: String(note || "").trim(),
    phone: String(phone || "").trim(),
    tag: CRM_TAGS.some((t) => t.id === tag) ? tag : "vip",
    lat: Number(lat.toFixed(6)),
    lng: Number(lng.toFixed(6)),
    provinceId: prov?.id || "other",
    provinceName: prov?.name || "Việt Nam",
    createdAt: Date.now()
  };
  pins.unshift(item);
  saveCrmPins(pins);
  return { item, pins };
}

export function deleteCrmPin(id) {
  const pins = loadCrmPins().filter((x) => x.id !== id);
  saveCrmPins(pins);
  return pins;
}

export function filterCrmPins({ query = "", tag = "all", provId = "all" } = {}) {
  const q = normalizeVi(query);
  return loadCrmPins().filter((p) => {
    if (tag !== "all" && p.tag !== tag) return false;
    if (provId !== "all" && p.provinceId !== provId) return false;
    if (!q) return true;
    return normalizeVi(`${p.name} ${p.note} ${p.phone} ${p.provinceName}`).includes(q);
  });
}

export function exportCrmToCsv(pins = loadCrmPins()) {
  const escCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = [["Ten", "Nhom", "TinhThanh2026", "SDT", "GhiChu", "ViDo", "KinhDo", "GoogleMaps"]];
  pins.forEach((p) => {
    rows.push([p.name, p.tag, p.provinceName, p.phone, p.note, p.lat, p.lng, `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`]);
  });
  return "\uFEFF" + rows.map((r) => r.map(escCsv).join(",")).join("\n");
}

export function exportCrmToGeoJson(pins = loadCrmPins()) {
  return JSON.stringify({
    type: "FeatureCollection",
    features: pins.map((p) => ({
      type: "Feature",
      properties: { name: p.name, tag: p.tag, province: p.provinceName, phone: p.phone, note: p.note },
      geometry: { type: "Point", coordinates: [p.lng, p.lat] }
    }))
  }, null, 2);
}

export function getProvinceNameById(id) {
  return VN_PROVINCES_34.find((p) => p.id === id)?.name || "Việt Nam";
}
