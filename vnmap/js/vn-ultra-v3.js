/* ============================================================================
   GÓI v3.0 ULTRA — VIỆT NAM SATELLITE PRO 2026
   1. Lớp Hạ tầng Chiến lược 2026–2030: 22 Sân bay, 12 Cảng biển, 7 Cao tốc, Đường sắt Tốc độ cao 350km/h
   2. Dẫn đường Turn-by-Turn OSRM tiếng Việt + Ước tính chi phí Xăng / Điện EV / Phí cao tốc
   3. So sánh 2 Tỉnh/Thành mới 2026 (A vs B)
   4. Tìm kiếm Xã/Phường/Đặc khu toàn quốc qua commune-index.json (Lazy-Load)
   5. Tạo Bưu Thiếp Du Lịch HD (1080×1350 PNG + QR) & Tải Offline 44 MP3 vào Cache PWA
   ============================================================================ */

import { VN_PROVINCES_34, normalizeVi } from "./vn-provinces.js";
import { getProvinceMeta } from "./vn-province-meta.js";
import { haversineM } from "./vn-services.js";
import { VN_FOOD_34, generateQrMatrix } from "./vn-food-passport.js";

/* ---------- GÓI 1: HẠ TẦNG CHIẾN LƯỢC VIỆT NAM 2026–2030 ---------- */
export const VN_AIRPORTS = [
  { code: "HAN", name: "Sân bay Quốc tế Nội Bài", prov: "TP. Hà Nội", lat: 21.2212, lng: 105.8072, tier: "mega" },
  { code: "GBN", name: "Sân bay Quốc tế Gia Bình (Mới)", prov: "Bắc Ninh", lat: 21.0645, lng: 106.2155, tier: "mega" },
  { code: "HPH", name: "Sân bay Quốc tế Cát Bi", prov: "TP. Hải Phòng", lat: 20.8194, lng: 106.7249, tier: "intl" },
  { code: "VDO", name: "Sân bay Quốc tế Vân Đồn", prov: "Quảng Ninh", lat: 21.1178, lng: 107.4142, tier: "intl" },
  { code: "DIN", name: "Sân bay Điện Biên Phủ", prov: "Điện Biên", lat: 21.3975, lng: 103.0078, tier: "dom" },
  { code: "THD", name: "Sân bay Thọ Xuân", prov: "Thanh Hóa", lat: 19.9017, lng: 105.4678, tier: "dom" },
  { code: "VII", name: "Sân bay Quốc tế Vinh", prov: "Nghệ An", lat: 18.7376, lng: 105.6708, tier: "intl" },
  { code: "VDH", name: "Sân bay Đồng Hới", prov: "Quảng Trị", lat: 17.5150, lng: 106.5906, tier: "dom" },
  { code: "HUI", name: "Sân bay Quốc tế Phú Bài", prov: "TP. Huế", lat: 16.4015, lng: 107.7026, tier: "intl" },
  { code: "DAD", name: "Sân bay Quốc tế Đà Nẵng", prov: "TP. Đà Nẵng", lat: 16.0439, lng: 108.1994, tier: "mega" },
  { code: "VCL", name: "Sân bay Chu Lai", prov: "TP. Đà Nẵng", lat: 15.4061, lng: 108.7056, tier: "intl" },
  { code: "PXU", name: "Sân bay Pleiku", prov: "Gia Lai", lat: 14.0045, lng: 108.0172, tier: "dom" },
  { code: "UIH", name: "Sân bay Phù Cát (Quy Nhơn)", prov: "Gia Lai", lat: 13.9550, lng: 109.0422, tier: "intl" },
  { code: "TBB", name: "Sân bay Tuy Hòa", prov: "Đắk Lắk", lat: 13.0496, lng: 109.3337, tier: "dom" },
  { code: "BMV", name: "Sân bay Buôn Ma Thuột", prov: "Đắk Lắk", lat: 12.6683, lng: 108.1203, tier: "dom" },
  { code: "CXR", name: "Sân bay Quốc tế Cam Ranh", prov: "Khánh Hòa", lat: 11.9982, lng: 109.2194, tier: "mega" },
  { code: "DLI", name: "Sân bay Liên Khương (Đà Lạt)", prov: "Lâm Đồng", lat: 11.7505, lng: 108.3736, tier: "intl" },
  { code: "LTH", name: "Sân bay Quốc tế Long Thành (Siêu dự án)", prov: "Đồng Nai", lat: 10.7785, lng: 107.0752, tier: "mega" },
  { code: "SGN", name: "Sân bay Quốc tế Tân Sơn Nhất", prov: "TP. Hồ Chí Minh", lat: 10.8188, lng: 106.6520, tier: "mega" },
  { code: "VCS", name: "Sân bay Côn Đảo", prov: "TP. Hồ Chí Minh", lat: 8.7318, lng: 106.6289, tier: "dom" },
  { code: "VCA", name: "Sân bay Quốc tế Cần Thơ", prov: "TP. Cần Thơ", lat: 10.0851, lng: 105.7119, tier: "intl" },
  { code: "PQC", name: "Sân bay Quốc tế Phú Quốc", prov: "An Giang", lat: 10.1698, lng: 103.9931, tier: "mega" },
  { code: "CAH", name: "Sân bay Cà Mau (Nâng cấp 4C)", prov: "Tỉnh Cà Mau", lat: 9.1758, lng: 105.1795, tier: "dom" }
];

export const VN_SEAPORTS = [
  { name: "Cảng nước sâu Lạch Huyện", prov: "TP. Hải Phòng", lat: 20.8085, lng: 106.9065, note: "Cảng cửa ngõ quốc tế lớn nhất miền Bắc" },
  { name: "Cảng Cái Lân & Tàu khách Hạ Long", prov: "Quảng Ninh", lat: 20.9672, lng: 107.0585, note: "Đón siêu du thuyền quốc tế & hàng hải" },
  { name: "Cảng nước sâu Nghi Sơn", prov: "Thanh Hóa", lat: 19.3185, lng: 105.8152, note: "Trung tâm lọc hóa dầu & logistics Bắc Trung Bộ" },
  { name: "Cảng Vũng Áng – Sơn Dương", prov: "Hà Tĩnh", lat: 18.1215, lng: 106.3982, note: "Đón tàu trọng tải lớn 300.000 DWT" },
  { name: "Cảng Chân Mây", prov: "TP. Huế", lat: 16.3325, lng: 108.0055, note: "Cửa ngõ hành lang kinh tế Đông – Tây" },
  { name: "Cảng nước sâu Liên Chiểu", prov: "TP. Đà Nẵng", lat: 16.1292, lng: 108.1335, note: "Siêu cảng trung chuyển gắn Khu Thương mại Tự do" },
  { name: "Cảng Dung Quất", prov: "Quảng Ngãi", lat: 15.4055, lng: 108.7955, note: "Cảng công nghiệp nặng & năng lượng miền Trung" },
  { name: "Cảng Quy Nhơn", prov: "Gia Lai", lat: 13.7745, lng: 109.2452, note: "Cửa ngõ ra biển của vùng Tây Nguyên" },
  { name: "Cảng Trung chuyển Vân Phong", prov: "Khánh Hòa", lat: 12.6485, lng: 109.3285, note: "Vịnh kín gió nước sâu tự nhiên bậc nhất" },
  { name: "Cảng Quốc tế Cái Mép – Thị Vải", prov: "TP. Hồ Chí Minh", lat: 10.5255, lng: 107.0155, note: "Top 10 cảng container hiệu quả nhất thế giới" },
  { name: "Siêu cảng nước sâu Trần Đề (Quy hoạch)", prov: "TP. Cần Thơ", lat: 9.4855, lng: 106.2155, note: "Cửa ngõ xuất khẩu nông sản trực tiếp ĐBSCL" },
  { name: "Cảng Tổng hợp Hòn Khoai (Chiến lược)", prov: "Tỉnh Cà Mau", lat: 8.4365, lng: 104.8355, note: "Cảng nước sâu cực Nam kết nối hàng hải quốc tế" }
];

export const VN_EXPRESSWAYS = [
  {
    id: "ct_bac_nam",
    name: "Cao tốc Bắc – Nam phía Đông (CT.01 · Lạng Sơn → Đất Mũi)",
    color: "#f59e0b",
    coords: [
      [21.97, 106.71], [21.85, 106.76], [21.28, 106.20], [21.01, 105.88], [20.25, 105.97],
      [19.80, 105.78], [18.68, 105.68], [18.34, 105.90], [17.47, 106.62], [16.82, 107.09],
      [16.46, 107.59], [16.05, 108.20], [15.56, 108.48], [15.12, 108.80], [13.78, 109.20],
      [13.09, 109.28], [12.24, 109.12], [11.58, 108.95], [10.93, 108.10], [10.82, 107.25],
      [10.78, 106.72], [10.53, 106.41], [10.36, 106.35], [10.27, 105.91], [10.03, 105.77],
      [9.78, 105.47], [9.18, 105.15], [8.76, 105.00], [8.61, 104.72]
    ]
  },
  {
    id: "ct_noibai_laocai",
    name: "Cao tốc Nội Bài – Lào Cai (CT.05)",
    color: "#fbbf24",
    coords: [[21.22, 105.80], [21.32, 105.40], [21.72, 104.90], [22.48, 103.97]]
  },
  {
    id: "ct_hn_hp_mc",
    name: "Cao tốc Hà Nội – Hải Phòng – Hạ Long – Móng Cái (CT.04/06)",
    color: "#fbbf24",
    coords: [[21.00, 105.90], [20.85, 106.68], [20.95, 107.08], [21.12, 107.42], [21.52, 107.97]]
  },
  {
    id: "ct_tq_hg",
    name: "Cao tốc Tuyên Quang – Hà Giang",
    color: "#fbbf24",
    coords: [[21.32, 105.40], [21.82, 105.21], [22.82, 104.98]]
  },
  {
    id: "ct_dl_lt",
    name: "Cao tốc Dầu Giây – Đà Lạt & Biên Hòa – Vũng Tàu",
    color: "#fbbf24",
    coords: [[10.35, 107.09], [10.78, 107.07], [10.94, 107.14], [11.54, 107.80], [11.94, 108.45]]
  },
  {
    id: "ct_cd_ct_st",
    name: "Cao tốc Châu Đốc – Cần Thơ – Sóc Trăng (Trục ngang ĐBSCL)",
    color: "#fbbf24",
    coords: [[10.70, 105.11], [10.38, 105.43], [10.03, 105.75], [9.60, 105.97], [9.49, 106.21]]
  }
];

export const VN_HSR_STATIONS = [
  { name: "Ga Ngọc Hồi (Hà Nội)", lat: 20.927, lng: 105.847 },
  { name: "Ga Phủ Lý", lat: 20.541, lng: 105.913 },
  { name: "Ga Nam Định", lat: 20.433, lng: 106.162 },
  { name: "Ga Ninh Bình", lat: 20.250, lng: 105.975 },
  { name: "Ga Thanh Hóa", lat: 19.806, lng: 105.776 },
  { name: "Ga Vinh", lat: 18.678, lng: 105.672 },
  { name: "Ga Hà Tĩnh", lat: 18.342, lng: 105.905 },
  { name: "Ga Đồng Hới", lat: 17.468, lng: 106.605 },
  { name: "Ga Đông Hà", lat: 16.816, lng: 107.095 },
  { name: "Ga Huế", lat: 16.456, lng: 107.575 },
  { name: "Ga Đà Nẵng", lat: 16.068, lng: 108.155 },
  { name: "Ga Tam Kỳ", lat: 15.568, lng: 108.472 },
  { name: "Ga Quảng Ngãi", lat: 15.120, lng: 108.792 },
  { name: "Ga Diêu Trì (Quy Nhơn)", lat: 13.808, lng: 109.145 },
  { name: "Ga Tuy Hòa", lat: 13.095, lng: 109.302 },
  { name: "Ga Diên Khánh (Nha Trang)", lat: 12.256, lng: 109.095 },
  { name: "Ga Tháp Chàm", lat: 11.588, lng: 108.952 },
  { name: "Ga Phan Thiết", lat: 10.945, lng: 108.055 },
  { name: "Ga Long Thành", lat: 10.778, lng: 107.075 },
  { name: "Ga Thủ Thiêm (TP.HCM)", lat: 10.790, lng: 106.745 }
];

/* ---------- GÓI 2: OSRM TURN-BY-TURN TIẾNG VIỆT & TÍNH CHI PHÍ XĂNG / ĐIỆN EV ---------- */
function translateManeuverVi(step) {
  const m = step.maneuver || {};
  const street = step.name ? ` vào ${step.name}` : "";
  const modMap = {
    "left": "Rẽ trái",
    "right": "Rẽ phải",
    "slight left": "Chếch trái",
    "slight right": "Chếch phải",
    "sharp left": "Rẽ gắt trái",
    "sharp right": "Rẽ gắt phải",
    "uturn": "Quay đầu",
    "straight": "Đi thẳng"
  };
  if (m.type === "depart") return `Xuất phát${street || " theo tuyến đường"}`;
  if (m.type === "arrive") return "🎉 Bạn đã đến điểm đích!";
  if (m.type === "roundabout" || m.type === "rotary") {
    return `Vào vòng xuyến, rẽ lối ra thứ ${m.exit || 1}${street}`;
  }
  if (m.type === "merge") return `Nhập làn${street}`;
  if (m.type === "on ramp" || m.type === "off ramp") return `${modMap[m.modifier] || "Rẽ"} ra/vào đường dẫn${street}`;
  return `${modMap[m.modifier] || "Tiếp tục đi"}${street}`;
}

export async function fetchOsrmDetailedRoute(from, to, mode = "car") {
  const profile = mode === "foot" ? "foot" : "driving";
  const url = `https://router.project-osrm.org/route/v1/${profile}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson&steps=true`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("OSRM failed");
  const json = await res.json();
  const rt = json.routes?.[0];
  if (!rt) throw new Error("No route");
  const speedScale = mode === "moto" ? 1.15 : 1.0;
  const steps = [];
  for (const leg of rt.legs || []) {
    for (const st of leg.steps || []) {
      const loc = st.maneuver?.location;
      steps.push({
        instruction: translateManeuverVi(st),
        distanceM: st.distance || 0,
        durationSec: (st.duration || 0) * speedScale,
        lat: loc ? loc[1] : null,
        lng: loc ? loc[0] : null
      });
    }
  }
  return {
    coordsLatLng: rt.geometry.coordinates.map(([ln, la]) => [la, ln]),
    distanceM: rt.distance,
    durationSec: rt.duration * speedScale,
    steps
  };
}

export function estimateTripCost(distanceM, mode = "car") {
  const km = Math.max(0.1, distanceM / 1000);
  if (mode === "foot") return { fuelVnd: 0, tollVnd: 0, totalVnd: 0, summary: "🚶 Đi bộ — 0đ (tiêu hao ~" + Math.round(km * 55) + " kcal)" };
  if (mode === "moto") {
    const liters = (km * 2.2) / 100;
    const fuelVnd = Math.round(liters * 22000);
    return { fuelVnd, tollVnd: 0, totalVnd: fuelVnd, summary: `🛵 Xe máy: ~${liters.toFixed(1)}L xăng (~${fuelVnd.toLocaleString("vi-VN")}đ)` };
  }
  if (mode === "ev") {
    const kwh = (km * 15.5) / 100;
    const fuelVnd = Math.round(kwh * 3858);
    const tollVnd = km > 55 ? Math.round((km * 0.65) * 1600) : 0;
    return {
      fuelVnd, tollVnd, totalVnd: fuelVnd + tollVnd,
      summary: `⚡ Ô tô điện EV: ~${kwh.toFixed(1)} kWh (~${fuelVnd.toLocaleString("vi-VN")}đ)${tollVnd ? ` + phí cao tốc ~${tollVnd.toLocaleString("vi-VN")}đ` : ""}`
    };
  }
  // Ô tô xăng
  const liters = (km * 7.5) / 100;
  const fuelVnd = Math.round(liters * 22000);
  const tollVnd = km > 55 ? Math.round((km * 0.65) * 1600) : 0;
  return {
    fuelVnd, tollVnd, totalVnd: fuelVnd + tollVnd,
    summary: `🚗 Ô tô xăng: ~${liters.toFixed(1)}L (~${fuelVnd.toLocaleString("vi-VN")}đ)${tollVnd ? ` + phí cao tốc ~${tollVnd.toLocaleString("vi-VN")}đ` : ""}`
  };
}

/* ---------- GÓI 3: SO SÁNH 2 TỈNH/THÀNH MỚI 2026 (A VS B) ---------- */
export function compareTwoProvinces(idA, idB) {
  const a = VN_PROVINCES_34.find((p) => p.id === idA);
  const b = VN_PROVINCES_34.find((p) => p.id === idB);
  if (!a || !b) return null;
  const ma = getProvinceMeta(a.id), mb = getProvinceMeta(b.id);
  const distKm = Math.round(haversineM(a.lat, a.lng, b.lat, b.lng) / 1000);
  const fa = VN_FOOD_34.filter((f) => f.prov === a.id).map((f) => f.dish);
  const fb = VN_FOOD_34.filter((f) => f.prov === b.id).map((f) => f.dish);
  return {
    a: { ...a, meta: ma, density: Math.round(a.population / Math.max(1, a.areaKm2)), foods: fa },
    b: { ...b, meta: mb, density: Math.round(b.population / Math.max(1, b.areaKm2)), foods: fb },
    distKm,
    areaRatio: (a.areaKm2 / Math.max(1, b.areaKm2)).toFixed(2),
    popRatio: (a.population / Math.max(1, b.population)).toFixed(2)
  };
}

/* ---------- GÓI 5: TÌM KIẾM XÃ/PHƯỜNG/ĐẶC KHU TOÀN QUỐC (LAZY-LOAD INDEX) ---------- */
let communeIndexCache = null;
let communeIndexPromise = null;

export async function loadNationwideCommuneIndex() {
  if (communeIndexCache) return communeIndexCache;
  if (!communeIndexPromise) {
    communeIndexPromise = fetch("./data/commune-index.json?v=500", { cache: "force-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((arr) => {
        communeIndexCache = Array.isArray(arr)
          ? arr.map(([name, provId, lat, lng]) => ({ name, norm: normalizeVi(name), provId, lat, lng }))
          : [];
        return communeIndexCache;
      })
      .catch(() => { communeIndexCache = []; return []; });
  }
  return communeIndexPromise;
}

export async function searchCommunesNationwide(query, limit = 10) {
  const q = normalizeVi(query);
  if (q.length < 2) return [];
  const idx = await loadNationwideCommuneIndex();
  const hits = [];
  for (const item of idx) {
    if (item.norm.includes(q)) {
      const prov = VN_PROVINCES_34.find((p) => p.id === item.provId);
      hits.push({
        icon: "🏛️",
        name: item.name,
        provinceId: item.provId,
        provinceName: prov?.name || item.provId,
        lat: item.lat,
        lng: item.lng,
        zoom: 14,
        isCommune: true,
        sub: `ĐVHC cấp xã 2026 · ${prov?.name || item.provId}`
      });
      if (hits.length >= limit) break;
    }
  }
  return hits;
}

/* ---------- GÓI 6A: TẠO BƯU THIẾP DU LỊCH HD (1080×1350 PNG + QR) ---------- */
export async function renderTravelPostcardPng({ title = "Việt Nam 2026", subtitle = "", coords = "", holderName = "Lữ Khách Việt Nam", photoUrl = "", shareUrl = "https://nguyenthanhazt.tech/vnmap/" }) {
  const W = 1080, H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#071022");
  bg.addColorStop(0.55, "#0d2647");
  bg.addColorStop(1, "#061426");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Khung bưu thiếp sang trọng
  ctx.strokeStyle = "rgba(250, 204, 21, 0.65)";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(36, 36, W - 72, H - 72, 34); ctx.stroke();

  // Thử nạp ảnh địa danh (CORS anonymous) — nếu ảnh không hỗ trợ CORS vẫn vẽ nền họa tiết đẹp không lỗi
  let drewImg = false;
  if (photoUrl) {
    try {
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.crossOrigin = "anonymous";
        const t = setTimeout(() => reject(new Error("timeout")), 5000);
        im.onload = () => { clearTimeout(t); resolve(im); };
        im.onerror = () => { clearTimeout(t); reject(new Error("img err")); };
        im.src = photoUrl;
      });
      ctx.save();
      ctx.beginPath(); ctx.roundRect(68, 86, W - 136, 650, 28); ctx.clip();
      const scale = Math.max((W - 136) / img.width, 650 / img.height);
      const dw = img.width * scale, dh = img.height * scale;
      ctx.drawImage(img, 68 + (W - 136 - dw) / 2, 86 + (650 - dh) / 2, dw, dh);
      const fade = ctx.createLinearGradient(0, 520, 0, 740);
      fade.addColorStop(0, "rgba(7,16,34,0)");
      fade.addColorStop(1, "rgba(7,16,34,0.92)");
      ctx.fillStyle = fade;
      ctx.fillRect(68, 520, W - 136, 220);
      ctx.restore();
      drewImg = true;
    } catch {}
  }
  if (!drewImg) {
    const cardGrad = ctx.createLinearGradient(68, 86, W - 68, 736);
    cardGrad.addColorStop(0, "#0c4a6e");
    cardGrad.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = cardGrad;
    ctx.beginPath(); ctx.roundRect(68, 86, W - 136, 650, 28); ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047";
    ctx.font = "800 92px sans-serif";
    ctx.fillText("🇻🇳", W / 2, 420);
  }

  // Con dấu bưu thiếp góc phải trên ảnh
  ctx.save();
  ctx.translate(W - 165, 165);
  ctx.rotate(-0.14);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#fde047";
  ctx.font = "800 18px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("CHECK-IN", 0, -6);
  ctx.font = "700 16px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("VN 2026", 0, 20);
  ctx.restore();

  // Nội dung chữ
  ctx.textAlign = "left";
  ctx.fillStyle = "#facc15";
  ctx.font = "800 24px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("📮 BƯU THIẾP DU LỊCH VIỆT NAM 2026", 76, 800);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px 'Be Vietnam Pro', sans-serif";
  const cleanTitle = String(title).replace(/^[^\p{L}\p{N}]+/u, "").slice(0, 34);
  ctx.fillText(cleanTitle, 76, 866);

  ctx.fillStyle = "#bae6fd";
  ctx.font = "600 24px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(String(subtitle || "34 Tỉnh/Thành Việt Nam Mới").slice(0, 56), 76, 916);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 22px monospace";
  ctx.fillText(`📍 ${coords || "Việt Nam"} · 📅 ${new Date().toLocaleDateString("vi-VN")}`, 76, 968);

  ctx.fillStyle = "#34d399";
  ctx.font = "700 26px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`✍️ Người check-in: ${holderName}`, 76, 1026);

  // Vẽ QR góc dưới phải
  const mat = generateQrMatrix(shareUrl);
  const qSize = 164, pad = 12, qx = W - qSize - 76, qy = H - qSize - 76;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.roundRect(qx - pad, qy - pad, qSize + pad * 2, qSize + pad * 2, 16); ctx.fill();
  const cell = qSize / mat.length;
  ctx.fillStyle = "#0f172a";
  for (let r = 0; r < mat.length; r++) {
    for (let c = 0; c < mat.length; c++) {
      if (mat[r][c] === 1) ctx.fillRect(qx + c * cell, qy + r * cell, Math.ceil(cell), Math.ceil(cell));
    }
  }

  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 24px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Việt Nam Satellite Pro 2026 v3.0", 76, H - 140);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 20px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Quét mã QR để bay thẳng tới vị trí này", 76, H - 104);

  return canvas.toDataURL("image/png");
}

/* ---------- GÓI 6B: TẢI GÓI OFFLINE 1 CHẠM (44 MP3 + DỮ LIỆU VÀO CACHE PWA) ---------- */
export const OFFLINE_CACHE_NAME = "vn-sat-v501";

export async function getOfflinePackStatus() {
  if (typeof caches === "undefined") return { supported: false, cached: 0 };
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const keys = await cache.keys();
    const mp3s = keys.filter((r) => r.url.includes("/audio/guide/") && r.url.includes(".mp3")).length;
    return { supported: true, cached: mp3s, totalEntries: keys.length };
  } catch {
    return { supported: false, cached: 0 };
  }
}

export async function downloadOfflinePack(onProgress) {
  if (typeof caches === "undefined") throw new Error("Trình duyệt không hỗ trợ Cache Offline");
  const cache = await caches.open(OFFLINE_CACHE_NAME);
  const manRes = await fetch("./audio/guide/manifest.json?v=500");
  const man = manRes.ok ? await manRes.json() : { clips: {} };
  const urls = [
    "./data/commune-index.json?v=500",
    "./audio/guide/manifest.json?v=500",
    ...Object.keys(man.clips || {}).map((cid) => `./audio/guide/${encodeURIComponent(cid)}.mp3?v=500`)
  ];
  let done = 0;
  for (const u of urls) {
    try {
      const r = await fetch(u);
      if (r.ok) await cache.put(u, r.clone());
    } catch {}
    done++;
    onProgress?.(done, urls.length);
  }
  return { done, total: urls.length };
}
