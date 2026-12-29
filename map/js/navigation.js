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

  if (type === "depart") {
    icon = "🚩";
    text = road ? `Xuất phát trên ${road}` : "Xuất phát theo tuyến đường";
  } else if (type === "arrive") {
    icon = "🏁";
    if (mod === "left") text = "Đến nơi ở bên trái";
    else if (mod === "right") text = "Đến nơi ở bên phải";
    else text = "Đã đến điểm đến";
  } else if (type === "roundabout" || type === "rotary") {
    icon = "↻";
    const exitStr = m.exit ? `ra lối thứ ${m.exit}` : "đi qua vòng xoay";
    text = `Vào vòng xoay, ${exitStr}${intoRoad}`;
  } else if (mod === "uturn") {
    icon = "↺";
    text = `Quay đầu lại${onRoad}`;
  } else if (mod === "left") {
    icon = "↰";
    text = `Rẽ trái${intoRoad}`;
  } else if (mod === "slight left") {
    icon = "↖";
    text = `Chếch trái${intoRoad}`;
  } else if (mod === "sharp left") {
    icon = "↲";
    text = `Quẹo gắt trái${intoRoad}`;
  } else if (mod === "right") {
    icon = "↱";
    text = `Rẽ phải${intoRoad}`;
  } else if (mod === "slight right") {
    icon = "↗";
    text = `Chếch phải${intoRoad}`;
  } else if (mod === "sharp right") {
    icon = "↳";
    text = `Quẹo gắt phải${intoRoad}`;
  } else if (type === "new name") {
    icon = "↑";
    text = road ? `Tiếp tục đi thẳng vào ${road}` : "Tiếp tục đi thẳng";
  } else {
    icon = "↑";
    text = `Đi thẳng${onRoad}`;
  }

  return {
    icon,
    text,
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

let lastSpokenText = "";
let lastSpokenAt = 0;
let cachedVoices = [];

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

/**
 * Ưu tiên chọn giọng Tiếng Việt Miền Nam (Linh iOS/macOS, HoaiMy, Google vi-vn-x-gft/vid/vic…)
 */
export function pickSouthernVietnameseVoice(voices = refreshVoicesList()) {
  const viVoices = (voices || []).filter((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
  if (!viVoices.length) return null;

  const scoreVoice = (v) => {
    const name = `${v.name || ""} ${v.voiceURI || ""}`.toLowerCase();
    let score = 0;
    // Ưu tiên cao nhất: giọng Miền Nam chuẩn (Apple Linh, giọng Nam Bộ / Sài Gòn)
    if (/\blinh\b|mien\s*nam|nam\s*bo|southern|sai\s*gon|saigon/.test(name)) score += 140;
    if (/hoaimy|hoai\s*my|banmai|ngoc\s*lan|lan\s*nhi|my\s*an/.test(name)) score += 85;
    // Google TTS Android: các biến thể nữ/ấm gần chất giọng Miền Nam
    if (/vi-vn-x-gft|vi-vn-x-vid|vi-vn-x-vie/.test(name)) score += 70;
    if (/vi-vn-x-vic|vi-vn-x-vif/.test(name)) score += 55;
    if (/natural|neural|enhanced|premium/.test(name)) score += 25;
    if (/female|nu\b|nữ/.test(name)) score += 15;
    if (/google/.test(name)) score += 10;
    if (v.localService) score += 5;
    return score;
  };

  return [...viVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

export function getVietnameseVoices() {
  return refreshVoicesList().filter((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
}

/**
 * Chuẩn hóa câu thuyết minh theo phong cách thân thiện, gần gũi Miền Nam (Miền Tây / Cà Mau)
 */
export function buildSouthernTourNarration(stop, idx, total, tourName = "") {
  const name = stop?.shortName || stop?.name || "điểm tham quan";
  const wardPart = stop?.ward ? `, nằm ở ${stop.ward}` : "";
  const rawNote = String(stop?.note || "")
    .replace(/(^|[\s,.;!?])nhé(?=$|[\s,.;!?])/gi, "$1nha")
    .replace(/(^|[\s,.;!?])vào(?=$|[\s,.;!?])/gi, "$1vô")
    .replace(/(^|[\s,.;!?])đến(?=$|[\s,.;!?])/gi, "$1tới")
    .trim();
  const notePart = rawNote ? ` ${rawNote}.` : "";

  if (idx === 0) {
    return `Xin chào bà con và các bạn đến với hành trình ${tourName || "du lịch Cà Mau"} nghen! Điểm dừng đầu tiên của tụi mình là ${name}${wardPart}.${notePart}`;
  }
  if (idx === total - 1 && total > 1) {
    return `Mình tới điểm cuối cùng của chuyến đi rồi nè: ${name}${wardPart}.${notePart}`;
  }
  return `Tiếp theo mình ghé qua điểm số ${idx + 1}, ${name}${wardPart} nha.${notePart}`;
}

export function speakVi(text, enabled = true, minGapMs = 2600, options = {}) {
  if (!enabled || !text || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const now = Date.now();
  if (minGapMs > 0 && text === lastSpokenText && now - lastSpokenAt < minGapMs) return;
  lastSpokenText = text;
  lastSpokenAt = now;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "vi-VN";
    const southern = options.southern !== false;
    // Ngữ điệu Miền Nam ấm áp, thong thả, dễ nghe hơn khi thuyết minh du lịch
    utter.rate = Number.isFinite(options.rate) ? options.rate : (southern ? 0.96 : 1.04);
    utter.pitch = Number.isFinite(options.pitch) ? options.pitch : (southern ? 1.06 : 1.0);
    const voices = refreshVoicesList();
    let chosen = null;
    if (options.voiceName) {
      chosen = voices.find((v) => v.name === options.voiceName);
    }
    if (!chosen) {
      chosen = southern
        ? pickSouthernVietnameseVoice(voices)
        : voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
    }
    if (chosen) utter.voice = chosen;
    window.speechSynthesis.speak(utter);
  } catch {}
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
