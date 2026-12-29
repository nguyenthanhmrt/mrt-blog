import { normalizeVi } from "./merged-admin.js";

const PREFS_KEY = "camau_sat_layout_prefs_v12";

export const LAYOUT_THEMES = [
  { id: "auto", label: "🔄 Theo máy", desc: "Tự đổi Sáng/Tối theo hệ thống điện thoại" },
  { id: "dark", label: "🌙 Kính Tối", desc: "Chuẩn vệ tinh sắc nét" },
  { id: "light", label: "☀️ Sáng Hiện Đại", desc: "Thanh sáng dịu rõ ngoài nắng" },
  { id: "oled", label: "🖤 OLED Siêu Gọn", desc: "Đen tuyệt đối, tiết kiệm pin" }
];

export const LAYOUT_PRESETS = [
  {
    id: "smart",
    label: "✨ Thông minh",
    desc: "Cân bằng tìm kiếm, 21 hạng mục & chỉ đường",
    visibleTools: ["btnQuickGps", "btnTourStudio", "btnThemeToggle", "btnFlightSim", "btnNav", "btnPoi", "btnCivic", "btnWardBounds", "btnCrm", "btnRadar", "btnSwipe", "btnCorridors", "btnPinCenter", "btnShare", "btnTrafficStats", "btnCustomize"],
    showBottomDock: true,
    showTelemetry: true,
    largeControls: false
  },
  {
    id: "driving",
    label: "🚗 Lái xe / Đi đường",
    desc: "Nút to dễ bấm, gọn mắt khi di chuyển",
    visibleTools: ["btnQuickGps", "btnThemeToggle", "btnNav", "btnPoi", "btnCivic", "btnRadar", "btnCustomize"],
    showBottomDock: false,
    showTelemetry: false,
    largeControls: true
  },
  {
    id: "sales",
    label: "💼 Thị trường CRM",
    desc: "Ưu tiên Khách hàng, 64 Xã/Phường & Hạng mục",
    visibleTools: ["btnQuickGps", "btnTourStudio", "btnThemeToggle", "btnCrm", "btnPoi", "btnWardBounds", "btnNav", "btnCivic", "btnPinCenter", "btnSwipe", "btnTrafficStats", "btnCustomize"],
    showBottomDock: true,
    showTelemetry: true,
    largeControls: false
  }
];

export const QUICK_TOOL_DEFS = [
  { id: "btnQuickGps", label: "📍 Vị trí tôi" },
  { id: "btnTourStudio", label: "🧳 Tours Du lịch" },
  { id: "btnThemeToggle", label: "🌓 Sáng / Tối" },
  { id: "btnFlightSim", label: "🚁 Bay 3D" },
  { id: "btnNav", label: "🧭 Chỉ đường" },
  { id: "btnPoi", label: "🏪 21 Hạng mục" },
  { id: "btnCivic", label: "🏛 Cơ quan" },
  { id: "btnWardBounds", label: "🗺 64 Xã/Phường" },
  { id: "btnCrm", label: "👥 Khách CRM" },
  { id: "btnRadar", label: "🌦 Radar mưa" },
  { id: "btnSwipe", label: "◧ So sánh rèm" },
  { id: "btnCorridors", label: "🛣 Tuyến chính" },
  { id: "btnPinCenter", label: "📌 Ghim & GeoJSON" },
  { id: "btnShare", label: "🔗 Chia sẻ" },
  { id: "btnTrafficStats", label: "📊 Thống kê truy cập" }
];

export const DEFAULT_LAYOUT_PREFS = {
  theme: "dark",
  preset: "smart",
  autoNearbyOnStart: true,
  showBottomDock: true,
  showTelemetry: true,
  largeControls: false,
  visibleTools: [...LAYOUT_PRESETS[0].visibleTools]
};

export function loadLayoutPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_LAYOUT_PREFS, visibleTools: [...DEFAULT_LAYOUT_PREFS.visibleTools] };
    const parsed = JSON.parse(raw);
    let visibleTools = Array.isArray(parsed.visibleTools) && parsed.visibleTools.length
      ? [...parsed.visibleTools]
      : [...DEFAULT_LAYOUT_PREFS.visibleTools];
    if (!parsed.v133GpsReady && !visibleTools.includes("btnQuickGps")) {
      visibleTools.unshift("btnQuickGps");
    }
    if (!parsed.v140FlightReady && !visibleTools.includes("btnFlightSim")) {
      visibleTools.splice(Math.min(1, visibleTools.length), 0, "btnFlightSim");
    }
    if (!parsed.v143StatsReady && !visibleTools.includes("btnTrafficStats")) {
      const custIdx = visibleTools.indexOf("btnCustomize");
      if (custIdx >= 0) visibleTools.splice(custIdx, 0, "btnTrafficStats");
      else visibleTools.push("btnTrafficStats");
    }
    if (!parsed.v150TourReady && !visibleTools.includes("btnTourStudio")) {
      visibleTools.splice(Math.min(1, visibleTools.length), 0, "btnTourStudio");
    }
    if (!parsed.v153ThemeReady && !visibleTools.includes("btnThemeToggle")) {
      visibleTools.splice(Math.min(2, visibleTools.length), 0, "btnThemeToggle");
    }
    return {
      ...DEFAULT_LAYOUT_PREFS,
      ...parsed,
      v133GpsReady: true,
      v140FlightReady: true,
      v143StatsReady: true,
      v150TourReady: true,
      v153ThemeReady: true,
      visibleTools
    };
  } catch {
    return { ...DEFAULT_LAYOUT_PREFS, visibleTools: [...DEFAULT_LAYOUT_PREFS.visibleTools] };
  }
}

export function saveLayoutPrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {}
}

/* Phân tích câu lệnh giọng nói tiếng Việt tự nhiên */
export function parseVoiceCommandVi(transcript) {
  const raw = String(transcript || "").trim();
  const norm = normalizeVi(raw);
  if (!norm) return { action: "empty", query: "" };

  // 1. Lệnh Chỉ đường trực tiếp: "chỉ đường đến ...", "đi tới ...", "dẫn đường đi ..."
  const navMatch = raw.match(/^(?:chỉ\s*đường|dẫn\s*đường|đường\s*đi|đi|tới|đến)\s*(?:đến|tới|đi|về|qua)?\s+(.+)$/i);
  if (navMatch && navMatch[1] && navMatch[1].trim().length >= 2) {
    return { action: "navigate", query: navMatch[1].trim(), raw };
  }

  // 2. Lệnh bật/tắt nhanh chế độ 3D, Radar, 64 xã phường, Cơ quan (hỗ trợ từ đệm tự nhiên: "bật bản đồ 3D", "bật lớp Công an"...)
  // Lệnh chỉnh chiều cao bay trực tiếp bằng m / km (vd: "độ cao 500 mét", "bay cao 1.5 km", "hạ xuống 150m")
  const altMatch = norm.match(/(?:do cao|chieu cao|bay cao|bay o|ha xuong|len cao|nang len|bay)\s*(\d+(?:[.,]\d+)?)\s*(km|ki lo met|kilomet|cay so|m|met)\b/);
  if (altMatch) {
    const val = parseFloat(altMatch[1].replace(",", "."));
    if (Number.isFinite(val) && val > 0) {
      const isKm = /^(km|ki lo met|kilomet|cay so)$/.test(altMatch[2]);
      const altMeters = Math.max(80, Math.min(15000, Math.round(isKm ? val * 1000 : val)));
      return { action: "flightAlt", altMeters, unit: isKm ? "km" : "m", raw };
    }
  }
  if (/^(bat|mo|xem)?\s*(?:che do\s+)?(bay gia lap|bay 3d|bay do cao|flycam|bay tu tren xuong)\b/.test(norm)) return { action: "flight", value: true, raw };
  if (/^(tat|dong|dung|thoat)\s+(bay|bay 3d|bay gia lap|flycam)\b/.test(norm)) return { action: "flight", value: false, raw };
  if (/^(bat|mo|xem)\s+(?:(?:ban do|che do|lop|goc nhin)\s+)?3d\b/.test(norm)) return { action: "toggle3d", value: true, raw };
  if (/^(tat|dong|an|thoat)\s+(?:(?:ban do|che do|lop|goc nhin)\s+)?3d\b/.test(norm)) return { action: "toggle3d", value: false, raw };
  const svYearMatch = norm.match(/^(?:bat|mo|xem)?\s*(?:che do\s+)?(?:xem pho|duong pho|street view|streetview)\s*(?:nam\s*)?(20\d{2})\b/);
  if (svYearMatch) return { action: "streetview", value: true, year: Number(svYearMatch[1]), raw };
  if (/^(bat|mo|xem)?\s*(?:che do\s+)?(xem pho|duong pho|street view|streetview)\b/.test(norm)) return { action: "streetview", value: true, raw };
  if (/^(tat|dong|an|thoat)\s+(xem pho|duong pho|street view|streetview)\b/.test(norm)) return { action: "streetview", value: false, raw };
  if (/^(bat|mo|xem)\s+(?:(?:lop|ban do)\s+)?(radar|mua|radar mua)/.test(norm)) return { action: "radar", value: true, raw };
  if (/^(tat|dong|an)\s+(?:(?:lop|ban do)\s+)?(radar|mua)/.test(norm)) return { action: "radar", value: false, raw };
  if (/^(bat|mo|xem)\s+(?:(?:lop|ban do)\s+)?(64|ranh gioi|xa phuong|phuong xa)/.test(norm)) return { action: "wards", value: true, raw };
  if (/^(tat|dong|an)\s+(?:(?:lop|ban do)\s+)?(64|ranh gioi|xa phuong|phuong xa)/.test(norm)) return { action: "wards", value: false, raw };
  if (/^(bat|mo|xem)\s+(?:(?:lop|ban do)\s+)?(cong an|ubnd|co quan|benh vien)/.test(norm)) {
    const group = norm.includes("cong an") ? "police" : norm.includes("ubnd") ? "ubnd" : norm.includes("benh vien") ? "health" : "all";
    return { action: "civic", group, raw };
  }
  if (/^(vi tri cua toi|vi tri hien tai|dinh vi|toi o dau|gps)$/.test(norm)) return { action: "gps", raw };
  if (/^(?:mo|xem|bat)?\s*(thong ke truy cap|luot truy cap|thong ke luot xem|luot xem)\b/.test(norm)) return { action: "stats", raw };
  if (/^(?:mo|xem|tao|thiet lap|lap|chay|bat)?\s*(?:ke hoach\s+|lich trinh\s+)?(?:tour|tours|tua)\b/.test(norm)) return { action: "tour", query: norm, raw };
  if (/(giao dien|che do|nen|man hinh)\s+(sang|ban ngay)\b/.test(norm)) return { action: "theme", value: "light", raw };
  if (/(giao dien|che do|nen|man hinh)\s+(toi|ban dem)\b/.test(norm)) return { action: "theme", value: "dark", raw };
  if (/(giao dien|che do)\s+oled\b/.test(norm)) return { action: "theme", value: "oled", raw };
  if (/(giao dien|che do)\s+(theo may|tu dong)\b/.test(norm)) return { action: "theme", value: "auto", raw };

  // 3. Mặc định: Tìm kiếm thông minh (có hỗ trợ tự bật lớp hạng mục & xếp Gần -> Xa)
  return { action: "search", query: raw, raw };
}

/* Bộ máy Nhận diện Giọng nói Tiếng Việt (Web Speech API) */
export function isVoiceSupported() {
  return typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export class VoiceSearchController {
  constructor() {
    this.recognition = null;
    this.listening = false;
  }

  stop() {
    this.listening = false;
    try { this.recognition?.stop(); } catch {}
    this.recognition = null;
  }

  start({ onStart, onInterim, onResult, onError, onEnd }) {
    if (!isVoiceSupported()) {
      if (onError) onError("unsupported");
      return false;
    }
    this.stop();
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    rec.lang = "vi-VN";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.continuous = false;

    let finalText = "";
    this.recognition = rec;
    this.listening = true;

    rec.onstart = () => { if (onStart) onStart(); };
    rec.onresult = (ev) => {
      let interim = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const txt = ev.results[i][0]?.transcript || "";
        if (ev.results[i].isFinal) finalText += txt;
        else interim += txt;
      }
      const live = (finalText || interim).trim();
      if (live && onInterim) onInterim(live);
    };
    rec.onerror = (ev) => {
      this.listening = false;
      if (onError) onError(ev.error || "error");
    };
    rec.onend = () => {
      this.listening = false;
      this.recognition = null;
      if (finalText.trim() && onResult) onResult(finalText.trim());
      if (onEnd) onEnd();
    };

    try {
      rec.start();
      return true;
    } catch {
      this.listening = false;
      if (onError) onError("start-failed");
      return false;
    }
  }
}
