import { normalizeVi } from "./merged-admin.js";

const PREFS_KEY = "camau_sat_layout_prefs_v12";

export const LAYOUT_THEMES = [
  { id: "auto", label: "🔄 Theo máy", desc: "Tự đổi Sáng/Tối theo hệ thống điện thoại" },
  { id: "dark", label: "🌙 Kính Tối", desc: "Chuẩn vệ tinh sắc nét" },
  { id: "light", label: "☀️ Sáng Hiện Đại", desc: "Thanh sáng dịu rõ ngoài nắng" },
  { id: "oled", label: "🖤 OLED Siêu Gọn", desc: "Đen tuyệt đối, tiết kiệm pin" }
];

export const LAYOUT_DENSITIES = [
  { id: "auto", label: "✨ Tự động theo máy", desc: "Mobile siêu gọn + Bottom-Sheet, Desktop mở rộng" },
  { id: "compact", label: "📱 Siêu gọn", desc: "Thu mảnh thanh công cụ, dành >82% cho bản đồ" },
  { id: "comfortable", label: "⚖️ Cân bằng", desc: "Kích thước tiêu chuẩn rõ ràng" },
  { id: "spacious", label: "🖐️ Nút lớn", desc: "Nút to dễ bấm khi di chuyển / đi ngoài trời" }
];

export function detectDeviceProfile() {
  if (typeof window === "undefined") {
    return { kind: "desktop", isMobile: false, isXs: false, isTablet: false, isLandscapeCompact: false, width: 1280, height: 800, label: "🖥️ Desktop" };
  }
  const w = Math.round(window.innerWidth || 1280);
  const h = Math.round(window.innerHeight || 800);
  const coarse = Boolean(window.matchMedia?.("(pointer: coarse)").matches);
  const isLandscapeCompact = h <= 520 && w > h;
  const isMobile = w <= 767 || (coarse && Math.min(w, h) <= 500);
  const isXs = w <= 390;
  const isTablet = !isMobile && w <= 1023;
  const kind = isMobile ? (isXs ? "phone-xs" : "phone") : isTablet ? "tablet" : "desktop";
  let label = `🖥️ Desktop (${w}×${h})`;
  if (isMobile) {
    label = isLandscapeCompact
      ? `📱 Điện thoại ngang (${w}×${h}) · Siêu gọn`
      : isXs
        ? `📱 Điện thoại nhỏ (${w}×${h}) · Bottom-Sheet`
        : `📱 Điện thoại (${w}×${h}) · Bottom-Sheet`;
  } else if (isTablet) {
    label = `📟 Máy tính bảng (${w}×${h}) · 2 cột thoáng`;
  }
  return { kind, isMobile, isXs, isTablet, isLandscapeCompact, width: w, height: h, label };
}

export const LAYOUT_PRESETS = [
  {
    id: "mobile",
    label: "📱 Mobile Siêu Gọn",
    desc: "Ưu tiên nút hay dùng + ngăn Tiện ích, rộng bản đồ",
    visibleTools: ["btnMobileHub", "btnMekongRegion", "btnQuickGps", "btnTourStudio", "btnFoodPanel", "btnLegacyPanel", "btnMarinePanel", "btnNav", "btnSosPanel", "btnThemeToggle", "btnCustomize"],
    showBottomDock: true,
    showTelemetry: false,
    largeControls: false,
    density: "compact"
  },
  {
    id: "smart",
    label: "✨ Đầy đủ Thông minh",
    desc: "Hiển thị đủ 21 công cụ, Ẩm thực, Biển & 64 Xã/Phường",
    visibleTools: ["btnMobileHub", "btnMekongRegion", "btnQuickGps", "btnTourStudio", "btnFoodPanel", "btnLegacyPanel", "btnMarinePanel", "btnSosPanel", "btnPassportPanel", "btnQrShare", "btnThemeToggle", "btnFlightSim", "btnNav", "btnPoi", "btnCivic", "btnWardBounds", "btnCrm", "btnRadar", "btnSwipe", "btnCorridors", "btnPinCenter", "btnShare", "btnTrafficStats", "btnWelcomeInfo", "btnCustomize"],
    showBottomDock: true,
    showTelemetry: true,
    largeControls: false,
    density: "auto"
  },
  {
    id: "driving",
    label: "🚗 Lái xe / Đi đường",
    desc: "Nút to dễ bấm, ưu tiên Chỉ đường & Khẩn cấp SOS",
    visibleTools: ["btnMobileHub", "btnQuickGps", "btnNav", "btnSosPanel", "btnThemeToggle", "btnPoi", "btnRadar", "btnCustomize"],
    showBottomDock: false,
    showTelemetry: false,
    largeControls: true,
    density: "spacious"
  },
  {
    id: "sales",
    label: "💼 Thị trường CRM",
    desc: "Ưu tiên Khách hàng, Cũ→Mới 2025 & 64 Xã/Phường",
    visibleTools: ["btnMobileHub", "btnMekongRegion", "btnQuickGps", "btnLegacyPanel", "btnCrm", "btnWardBounds", "btnCivic", "btnNav", "btnPoi", "btnPinCenter", "btnSwipe", "btnTrafficStats", "btnCustomize"],
    showBottomDock: true,
    showTelemetry: true,
    largeControls: false,
    density: "comfortable"
  }
];

export const QUICK_TOOL_DEFS = [
  { id: "btnMobileHub", label: "✨ Tiện ích nhanh" },
  { id: "btnMekongRegion", label: "🌾 Miền Tây (6 tỉnh)" },
  { id: "btnQuickGps", label: "📍 Vị trí tôi" },
  { id: "btnTourStudio", label: "🧳 Tours Du lịch" },
  { id: "btnFoodPanel", label: "🍽️ Ẩm thực Cà Mau" },
  { id: "btnLegacyPanel", label: "🔄 Tra cứu Cũ → Mới" },
  { id: "btnMarinePanel", label: "🌊 Biển & Giờ vàng" },
  { id: "btnSosPanel", label: "🆘 Khẩn cấp SOS" },
  { id: "btnPassportPanel", label: "🛂 Hộ chiếu Cực Nam" },
  { id: "btnQrShare", label: "📲 Mã QR" },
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
  { id: "btnTrafficStats", label: "📊 Thống kê truy cập" },
  { id: "btnWelcomeInfo", label: "ℹ️ Giới thiệu" }
];

export const DEFAULT_LAYOUT_PREFS = {
  theme: "dark",
  preset: "smart",
  density: "auto",
  autoNearbyOnStart: true,
  showBottomDock: true,
  showTelemetry: true,
  largeControls: false,
  visibleTools: [...LAYOUT_PRESETS[1].visibleTools]
};

export function loadLayoutPrefs() {
  const dev = detectDeviceProfile();
  const baseDefaults = dev.isMobile
    ? {
        ...DEFAULT_LAYOUT_PREFS,
        preset: "mobile",
        density: "auto",
        showTelemetry: false,
        visibleTools: [...LAYOUT_PRESETS[0].visibleTools]
      }
    : {
        ...DEFAULT_LAYOUT_PREFS,
        visibleTools: [...DEFAULT_LAYOUT_PREFS.visibleTools]
      };
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return baseDefaults;
    const parsed = JSON.parse(raw);
    let visibleTools = Array.isArray(parsed.visibleTools) && parsed.visibleTools.length
      ? [...parsed.visibleTools]
      : [...baseDefaults.visibleTools];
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
    if (!parsed.v172AdaptiveReady) {
      const newIds = dev.isMobile
        ? ["btnMobileHub", "btnFoodPanel", "btnLegacyPanel", "btnMarinePanel", "btnSosPanel"]
        : ["btnMobileHub", "btnFoodPanel", "btnLegacyPanel", "btnMarinePanel", "btnSosPanel", "btnPassportPanel", "btnQrShare", "btnWelcomeInfo"];
      newIds.forEach((id, i) => {
        if (!visibleTools.includes(id)) visibleTools.splice(Math.min(i, visibleTools.length), 0, id);
      });
    }
    if (!parsed.v180MekongReady && !visibleTools.includes("btnMekongRegion")) {
      const hubIdx = visibleTools.indexOf("btnMobileHub");
      visibleTools.splice(hubIdx >= 0 ? hubIdx + 1 : 0, 0, "btnMekongRegion");
    }
    return {
      ...baseDefaults,
      ...parsed,
      density: parsed.density || "auto",
      v133GpsReady: true,
      v140FlightReady: true,
      v143StatsReady: true,
      v150TourReady: true,
      v153ThemeReady: true,
      v172AdaptiveReady: true,
      v180MekongReady: true,
      visibleTools
    };
  } catch {
    return baseDefaults;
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
  if (/^(?:mo|xem|toan canh|ban do)?\s*(mien tay|dong bang song cuu long|dbscl|6 tinh)\b/.test(norm)) return { action: "mekong", provinceId: "overview", raw };
  if (/^(?:mo|xem|ve|bay ve)\s*(ca mau|can tho|an giang|dong thap|vinh long|tay ninh|phu quoc|soc trang|hau giang|kien giang|ben tre|tra vinh|tien giang|long an|bac lieu)\b/.test(norm)) {
    return { action: "mekong", query: norm, raw };
  }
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
