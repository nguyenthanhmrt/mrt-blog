/* ============================================================================
   Việt Nam Satellite Pro 2026 — v5.0 National Atlas Module
   Trọn bộ 6 Gói Nâng Cấp Lõi Bản Đồ Việt Nam:
   1. 🗺️ Bản đồ Màu Chuyên Đề (Choropleth Atlas 34 Tỉnh) + Chú giải động
   2. 🏛️ 14 Đảo & Đặc Khu Biển Đảo + 4 Cực Tổ Quốc + Nhãn Thông Minh Theo Mức Zoom
   3. 🌊 Hệ thống Sông lớn · ⛰️ 15 Đỉnh núi & Đèo · 🛤️ Quốc lộ & Đường sắt Thống Nhất · ⛩️ 18 Di sản & VQG
   4. 🔄 Bản đồ Đối chiếu Trực quan 63 Tỉnh (Trước 2025) ↔ 34 Tỉnh (2026) + Mũi tên sáp nhập
   5. 🎨 Tinh chỉnh Độ đậm Ranh giới & Độ mờ Nền vệ tinh
   6. 🖼️ Map Snapshot Studio — Xuất Ảnh Bản Đồ Việt Nam HD (1200×1600 + Chú giải + La bàn + Tỷ lệ + QR)
   ============================================================================ */

import { VN_PROVINCES_34 } from "./vn-provinces.js";
import { renderQrSvg } from "./vn-food-passport.js";

/* ============================================================================
   GÓI 1 — BẢN ĐỒ MÀU CHUYÊN ĐỀ (CHOROPLETH ATLAS 34 TỈNH)
   ============================================================================ */
export const VN_ECON_REGIONS_6 = {
  "ha-noi": "sh", "hai-phong": "sh", "quang-ninh": "sh", "bac-ninh": "sh", "hung-yen": "sh", "ninh-binh": "sh",
  "phu-tho": "td", "thai-nguyen": "td", "tuyen-quang": "td", "lao-cai": "td", "cao-bang": "td", "lang-son": "td", "lai-chau": "td", "dien-bien": "td", "son-la": "td",
  "thanh-hoa": "btb", "nghe-an": "btb", "ha-tinh": "btb", "quang-tri": "btb", "hue": "btb",
  "da-nang": "ntb", "quang-ngai": "ntb", "gia-lai": "ntb", "dak-lak": "ntb", "khanh-hoa": "ntb", "lam-dong": "ntb",
  "dong-nai": "dnb", "tp-hcm": "dnb", "tay-ninh": "dnb",
  "dong-thap": "dbscl", "vinh-long": "dbscl", "an-giang": "dbscl", "can-tho": "dbscl", "ca-mau": "dbscl"
};

export const ECON6_META = {
  sh: { label: "ĐB Sông Hồng (6)", color: "#ef4444" },
  td: { label: "Trung du & MN Bắc Bộ (9)", color: "#10b981" },
  btb: { label: "Bắc Trung Bộ (5)", color: "#38bdf8" },
  ntb: { label: "Nam Trung Bộ & Tây Nguyên (6)", color: "#f59e0b" },
  dnb: { label: "Đông Nam Bộ (3)", color: "#a855f7" },
  dbscl: { label: "ĐB Sông Cửu Long (5)", color: "#14b8a6" }
};

export const ATLAS_THEMES = [
  { id: "default", icon: "🇻🇳", label: "34 Tỉnh 2026" },
  { id: "merged", icon: "🔄", label: "Sáp nhập (23/11)" },
  { id: "density", icon: "👥", label: "Mật độ dân số" },
  { id: "area", icon: "📐", label: "Diện tích km²" },
  { id: "econ6", icon: "🧭", label: "6 Vùng kinh tế" },
  { id: "passport", icon: "🛂", label: "Đã đi qua" }
];

export function getAtlasStyleForProvince(prov, themeId = "default", passportStamps = {}) {
  if (themeId === "merged") {
    return prov.unchanged
      ? { fill: "#10b981", stroke: "#6ee7b7", fillOpacity: 0.34, tag: "Giữ nguyên (11)" }
      : { fill: "#f59e0b", stroke: "#fde047", fillOpacity: 0.36, tag: `Hợp nhất (${prov.oldProvinces.length} tỉnh cũ)` };
  }
  if (themeId === "density") {
    const den = prov.population / Math.max(1, prov.areaKm2);
    if (den >= 1500) return { fill: "#dc2626", stroke: "#fca5a5", fillOpacity: 0.48, tag: `${Math.round(den)} người/km²` };
    if (den >= 700) return { fill: "#f97316", stroke: "#fdba74", fillOpacity: 0.42, tag: `${Math.round(den)} người/km²` };
    if (den >= 350) return { fill: "#eab308", stroke: "#fde047", fillOpacity: 0.36, tag: `${Math.round(den)} người/km²` };
    if (den >= 150) return { fill: "#22c55e", stroke: "#86efac", fillOpacity: 0.32, tag: `${Math.round(den)} người/km²` };
    return { fill: "#0ea5e9", stroke: "#7dd3fc", fillOpacity: 0.30, tag: `${Math.round(den)} người/km²` };
  }
  if (themeId === "area") {
    const a = prov.areaKm2;
    if (a >= 16000) return { fill: "#065f46", stroke: "#6ee7b7", fillOpacity: 0.50, tag: `${a.toLocaleString("vi-VN")} km²` };
    if (a >= 12000) return { fill: "#059669", stroke: "#a7f3d0", fillOpacity: 0.42, tag: `${a.toLocaleString("vi-VN")} km²` };
    if (a >= 8000) return { fill: "#0d9488", stroke: "#99f6e4", fillOpacity: 0.36, tag: `${a.toLocaleString("vi-VN")} km²` };
    if (a >= 5000) return { fill: "#0284c7", stroke: "#7dd3fc", fillOpacity: 0.32, tag: `${a.toLocaleString("vi-VN")} km²` };
    return { fill: "#38bdf8", stroke: "#bae6fd", fillOpacity: 0.28, tag: `${a.toLocaleString("vi-VN")} km²` };
  }
  if (themeId === "econ6") {
    const key = VN_ECON_REGIONS_6[prov.id] || "sh";
    const meta = ECON6_META[key];
    return { fill: meta.color, stroke: meta.color, fillOpacity: 0.34, tag: meta.label };
  }
  if (themeId === "passport") {
    const stamped = Boolean(passportStamps && passportStamps[prov.id]);
    return stamped
      ? { fill: "#10b981", stroke: "#34d399", fillOpacity: 0.48, tag: "Đã check-in" }
      : { fill: "#334155", stroke: "#64748b", fillOpacity: 0.14, tag: "Chưa đi" };
  }
  return { fill: prov.color, stroke: prov.color, fillOpacity: 0.16, tag: prov.isCity ? "TP trực thuộc TW" : "Tỉnh" };
}

export function getAtlasLegendItems(themeId = "default") {
  if (themeId === "merged") {
    return {
      title: "🔄 Phân loại Sáp nhập (NQ 202/2025/QH15)",
      items: [
        { color: "#f59e0b", label: "23 Tỉnh/TP hợp nhất mới" },
        { color: "#10b981", label: "11 Tỉnh/TP giữ nguyên" }
      ]
    };
  }
  if (themeId === "density") {
    return {
      title: "👥 Mật độ dân số (người / km²)",
      items: [
        { color: "#dc2626", label: "≥ 1.500 (Hà Nội, TP.HCM)" },
        { color: "#f97316", label: "700 – 1.499 (Hải Phòng, Hưng Yên…)" },
        { color: "#eab308", label: "350 – 699 (Cần Thơ, Đồng Tháp…)" },
        { color: "#22c55e", label: "150 – 349 (Trung bình)" },
        { color: "#0ea5e9", label: "< 150 (Miền núi & Cao nguyên)" }
      ]
    };
  }
  if (themeId === "area") {
    return {
      title: "📐 Diện tích tự nhiên (km²)",
      items: [
        { color: "#065f46", label: "≥ 16.000 km² (Lâm Đồng, Gia Lai, Đắk Lắk, Nghệ An)" },
        { color: "#059669", label: "12.000 – 15.999 km²" },
        { color: "#0d9488", label: "8.000 – 11.999 km²" },
        { color: "#0284c7", label: "5.000 – 7.999 km²" },
        { color: "#38bdf8", label: "< 5.000 km²" }
      ]
    };
  }
  if (themeId === "econ6") {
    return {
      title: "🧭 6 Vùng Kinh tế – Địa lý Việt Nam",
      items: Object.values(ECON6_META).map((m) => ({ color: m.color, label: m.label }))
    };
  }
  if (themeId === "passport") {
    return {
      title: "🛂 Hộ chiếu Xuyên Việt 34 Tỉnh",
      items: [
        { color: "#10b981", label: "Tỉnh đã check-in / đóng dấu" },
        { color: "#475569", label: "Tỉnh chưa ghé thăm" }
      ]
    };
  }
  return {
    title: "🇻🇳 Bản đồ Hành chính 34 Tỉnh/Thành (2026)",
    items: [
      { color: "#ef4444", label: "06 TP trực thuộc TW (Hà Nội ★, TP.HCM, Hải Phòng, Huế, Đà Nẵng, Cần Thơ)" },
      { color: "#38bdf8", label: "28 Tỉnh sau sáp nhập (3.320 Xã/Phường/Đặc khu)" }
    ]
  };
}

/* ============================================================================
   GÓI 2 — 14 ĐẢO / ĐẶC KHU BIỂN ĐẢO & 4 CỰC TỔ QUỐC (SMART ZOOM LABELS)
   ============================================================================ */
export const VN_ISLANDS_SPECIAL = [
  { id: "is_phuquoc", name: "Đặc khu Phú Quốc", prov: "An Giang", lat: 10.227, lng: 103.957, icon: "🏝️", desc: "Đảo lớn nhất Việt Nam (589 km²), trung tâm du lịch biển đảo quốc tế thuộc tỉnh An Giang mới." },
  { id: "is_condao", name: "Đặc khu Côn Đảo", prov: "TP. Hồ Chí Minh", lat: 8.683, lng: 106.606, icon: "🐢", desc: "Quần đảo tiền tiêu lịch sử & vườn quốc gia biển thuộc TP. Hồ Chí Minh mới." },
  { id: "is_catba", name: "Đặc khu Cát Hải – Cát Bà", prov: "TP. Hải Phòng", lat: 20.727, lng: 107.048, icon: "⛵", desc: "Khu dự trữ sinh quyển thế giới & Vịnh Lan Hạ thuộc TP. Hải Phòng." },
  { id: "is_lyson", name: "Đặc khu Lý Sơn", prov: "Quảng Ngãi", lat: 15.381, lng: 109.118, icon: "🌋", desc: "Đảo núi lửa cổ & quê hương Hải đội Hoàng Sa thuộc tỉnh Quảng Ngãi." },
  { id: "is_coto", name: "Đặc khu Cô Tô", prov: "Quảng Ninh", lat: 20.971, lng: 107.768, icon: "⚓", desc: "Quần đảo tiền tiêu vùng Đông Bắc Tổ quốc thuộc tỉnh Quảng Ninh." },
  { id: "is_vandon", name: "Đặc khu Vân Đồn", prov: "Quảng Ninh", lat: 21.069, lng: 107.436, icon: "🌊", desc: "Khu kinh tế biển & vịnh Bái Tử Long thuộc tỉnh Quảng Ninh." },
  { id: "is_blv", name: "Đặc khu Bạch Long Vĩ", prov: "TP. Hải Phòng", lat: 20.133, lng: 107.728, icon: "🚩", desc: "Đảo xa bờ nhất Vịnh Bắc Bộ, vị trí chiến lược quốc phòng & ngư trường." },
  { id: "is_conco", name: "Đặc khu Cồn Cỏ", prov: "Quảng Trị", lat: 17.159, lng: 107.339, icon: "🌴", desc: "Đảo tiền tiêu giữa biển miền Trung thuộc tỉnh Quảng Trị mới." },
  { id: "is_phuquy", name: "Đặc khu Phú Quý", prov: "Lâm Đồng", lat: 10.525, lng: 108.944, icon: "🐚", desc: "Đảo ngọc giữa Nam Trung Bộ, thuộc tỉnh Lâm Đồng mới sau sáp nhập." },
  { id: "is_culaocham", name: "Đảo Cù Lao Chàm", prov: "TP. Đà Nẵng", lat: 15.955, lng: 108.513, icon: "🤿", desc: "Khu dự trữ sinh quyển thế giới ngoài khơi Hội An – TP. Đà Nẵng." },
  { id: "is_kiengiang_thochu", name: "Đặc khu Thổ Châu", prov: "An Giang", lat: 9.286, lng: 103.465, icon: "⚓", desc: "Quần đảo cực Tây Nam trên biển của Tổ quốc thuộc tỉnh An Giang mới." },
  { id: "is_namdu", name: "Quần đảo Nam Du", prov: "An Giang", lat: 9.678, lng: 104.351, icon: "🏝️", desc: "21 hòn đảo xanh trong vùng biển Tây Nam thuộc tỉnh An Giang mới." },
  { id: "is_honkhoai", name: "Cụm đảo Hòn Khoai", prov: "Cà Mau", lat: 8.434, lng: 104.832, icon: "⚓", desc: "Hải đăng cổ & cảng tổng hợp lưỡng dụng Hòn Khoai cực Nam Tổ quốc." },
  { id: "is_kiengiang_kienhai", name: "Đặc khu Kiên Hải", prov: "An Giang", lat: 9.805, lng: 104.636, icon: "⛵", desc: "Quần đảo Hòn Tre – Hòn Sơn – An Sơn thuộc tỉnh An Giang mới." }
];

export const VN_FOUR_EXTREMES = [
  { id: "ext_n", label: "★ Cực Bắc · Lũng Cú", lat: 23.363, lng: 105.317, prov: "Tuyên Quang" },
  { id: "ext_w", label: "★ Cực Tây · A Pa Chải", lat: 22.400, lng: 102.144, prov: "Điện Biên" },
  { id: "ext_e", label: "★ Cực Đông · Mũi Đôi", lat: 12.648, lng: 109.462, prov: "Khánh Hòa" },
  { id: "ext_s", label: "★ Cực Nam · Mũi Cà Mau", lat: 8.598, lng: 104.725, prov: "Cà Mau" }
];

/* ============================================================================
   GÓI 3 — ĐỊA LÝ TỰ NHIÊN, GIAO THÔNG HUYẾT MẠCH & DI SẢN UNESCO / VQG
   ============================================================================ */
export const VN_MAJOR_RIVERS = [
  {
    id: "riv_hong", name: "Sông Hồng (Nhị Hà · 510 km tại VN)", color: "#38bdf8",
    coords: [[22.50, 103.97], [22.25, 104.22], [21.72, 104.86], [21.31, 105.40], [21.04, 105.86], [20.66, 106.05], [20.28, 106.56]]
  },
  {
    id: "riv_da", name: "Sông Đà (Hòa Bình – Sơn La – Lai Châu)", color: "#0ea5e9",
    coords: [[22.40, 102.82], [22.05, 103.16], [21.49, 103.99], [20.82, 105.34], [21.25, 105.36]]
  },
  {
    id: "riv_ma", name: "Sông Mã (Thanh Hóa)", color: "#38bdf8",
    coords: [[20.52, 104.60], [20.28, 105.12], [19.83, 105.79], [19.78, 105.93]]
  },
  {
    id: "riv_huong", name: "Sông Hương (TP. Huế)", color: "#22d3ee",
    coords: [[16.32, 107.48], [16.45, 107.56], [16.47, 107.59], [16.56, 107.64]]
  },
  {
    id: "riv_dongnai", name: "Sông Đồng Nai – Sài Gòn", color: "#38bdf8",
    coords: [[11.95, 108.35], [11.42, 107.42], [10.95, 106.82], [10.77, 106.71], [10.42, 106.95]]
  },
  {
    id: "riv_tien", name: "Sông Tiền (Nhánh chính Cửu Long)", color: "#06b6d4",
    coords: [[10.92, 105.18], [10.69, 105.36], [10.46, 105.63], [10.27, 105.96], [10.35, 106.37], [10.18, 106.77]]
  },
  {
    id: "riv_hau", name: "Sông Hậu (Nhánh Nam Cửu Long · 9 cửa biển)", color: "#06b6d4",
    coords: [[10.72, 105.12], [10.39, 105.43], [10.04, 105.79], [9.82, 106.03], [9.52, 106.23]]
  }
];

export const VN_PEAKS_PASSES = [
  { id: "pk_fansipan", type: "peak", icon: "🏔️", name: "Đỉnh Fansipan (3.143m — Nóc nhà Đông Dương)", prov: "Lào Cai", lat: 22.3033, lng: 103.7751 },
  { id: "pk_putaleng", type: "peak", icon: "🏔️", name: "Đỉnh Pu Ta Leng (3.049m)", prov: "Lai Châu", lat: 22.4239, lng: 103.5978 },
  { id: "pk_bachmoc", type: "peak", icon: "🏔️", name: "Đỉnh Kỳ Quan San / Bạch Mộc Lương Tử (3.046m)", prov: "Lào Cai – Lai Châu", lat: 22.5072, lng: 103.5881 },
  { id: "pk_ngoclinh", type: "peak", icon: "🏔️", name: "Đỉnh Ngọc Linh (2.598m — Nóc nhà Tây Nguyên)", prov: "Quảng Ngãi – Đà Nẵng", lat: 15.0667, lng: 107.9833 },
  { id: "pk_langbiang", type: "peak", icon: "🏔️", name: "Đỉnh Langbiang (2.167m)", prov: "Lâm Đồng", lat: 12.0461, lng: 108.4383 },
  { id: "pk_baden", type: "peak", icon: "🏔️", name: "Núi Bà Đen (986m — Nóc nhà Nam Bộ)", prov: "Tây Ninh", lat: 11.3736, lng: 106.1742 },
  { id: "ps_oquyho", type: "pass", icon: "🛣️", name: "Đèo Ô Quy Hồ (Tứ đại đỉnh đèo · 2.000m)", prov: "Lào Cai – Lai Châu", lat: 22.3469, lng: 103.7703 },
  { id: "ps_mapileng", type: "pass", icon: "🛣️", name: "Đèo Mã Pí Lèng (Tứ đại đỉnh đèo · Sông Nho Quế)", prov: "Tuyên Quang", lat: 23.2458, lng: 105.4103 },
  { id: "ps_khaupha", type: "pass", icon: "🛣️", name: "Đèo Khau Phạ (Tứ đại đỉnh đèo · Mù Cang Chải)", prov: "Lào Cai", lat: 21.7511, lng: 104.2478 },
  { id: "ps_phadin", type: "pass", icon: "🛣️", name: "Đèo Pha Đin (Tứ đại đỉnh đèo · 32 km)", prov: "Sơn La – Điện Biên", lat: 21.5681, lng: 103.5208 },
  { id: "ps_ngang", type: "pass", icon: "🛣️", name: "Đèo Ngang (Hoành Sơn)", prov: "Hà Tĩnh – Quảng Trị", lat: 17.9261, lng: 106.4286 },
  { id: "ps_haivan", type: "pass", icon: "🛣️", name: "Đèo Hải Vân (Thiên hạ đệ nhất hùng quan)", prov: "Huế – Đà Nẵng", lat: 16.1886, lng: 108.1306 },
  { id: "ps_loxo", type: "pass", icon: "🛣️", name: "Đèo Lò Xo (Đường Hồ Chí Minh)", prov: "Đà Nẵng – Quảng Ngãi", lat: 15.2072, lng: 107.7422 },
  { id: "ps_deoca", type: "pass", icon: "🛣️", name: "Đèo Cả (Đại Lãnh)", prov: "Đắk Lắk – Khánh Hòa", lat: 12.8742, lng: 109.4025 },
  { id: "ps_baoloc", type: "pass", icon: "🛣️", name: "Đèo Bảo Lộc (Cửa ngõ cao nguyên Lâm Viên)", prov: "Lâm Đồng", lat: 11.4547, lng: 107.7164 }
];

export const VN_NATIONAL_ROADS = [
  {
    id: "ql1a", name: "Quốc lộ 1A (Hữu Nghị → Năm Căn · 2.360 km)", color: "#f97316", dash: null,
    coords: [[21.97, 106.71], [21.27, 106.20], [21.03, 105.85], [20.25, 105.97], [19.81, 105.78], [18.67, 105.68], [17.47, 106.62], [16.46, 107.59], [16.05, 108.20], [15.12, 108.80], [13.78, 109.22], [12.24, 109.19], [10.93, 108.10], [10.95, 106.84], [10.77, 106.70], [10.36, 106.36], [10.04, 105.79], [9.29, 105.72], [9.18, 105.15], [8.76, 104.99]]
  },
  {
    id: "hcm_road", name: "Đường Hồ Chí Minh & QL14 (Trường Sơn – Tây Nguyên)", color: "#eab308", dash: "8 5",
    coords: [[22.97, 106.05], [21.65, 105.22], [20.90, 105.58], [19.85, 105.33], [18.52, 105.35], [17.55, 106.28], [16.16, 107.25], [15.20, 107.74], [14.35, 108.00], [13.98, 108.00], [12.68, 108.04], [11.98, 107.68], [11.53, 106.89], [11.00, 106.66], [10.45, 105.63], [9.18, 105.15]]
  },
  {
    id: "rail_vn", name: "Đường sắt Thống Nhất (Hà Nội ↔ Sài Gòn · 1.726 km)", color: "#a855f7", dash: "4 6",
    coords: [[21.024, 105.841], [20.43, 106.17], [19.80, 105.77], [18.67, 105.66], [17.46, 106.59], [16.45, 107.57], [16.07, 108.21], [15.12, 108.78], [13.84, 109.10], [12.24, 109.18], [11.57, 108.98], [10.94, 108.03], [10.94, 106.82], [10.782, 106.677]]
  }
];

export const VN_HERITAGE_PARKS = [
  { id: "hr_halong", kind: "unesco", icon: "🏛️", name: "Vịnh Hạ Long – Cát Bà (Di sản Thiên nhiên UNESCO)", prov: "Quảng Ninh – Hải Phòng", lat: 20.9101, lng: 107.1839 },
  { id: "hr_thanglong", kind: "unesco", icon: "🏛️", name: "Hoàng Thành Thăng Long (Di sản Văn hóa UNESCO)", prov: "TP. Hà Nội", lat: 21.0352, lng: 105.8403 },
  { id: "hr_trangan", kind: "unesco", icon: "🏛️", name: "Quần thể Danh thắng Tràng An (Di sản Hỗn hợp UNESCO)", prov: "Ninh Bình", lat: 20.2506, lng: 105.9374 },
  { id: "hr_nhaho", kind: "unesco", icon: "🏛️", name: "Thành Nhà Hồ (Di sản Văn hóa UNESCO)", prov: "Thanh Hóa", lat: 20.0778, lng: 105.6047 },
  { id: "hr_phongnha", kind: "unesco", icon: "🏛️", name: "VQG Phong Nha – Kẻ Bàng (Di sản Thiên nhiên UNESCO)", prov: "Quảng Trị", lat: 17.5522, lng: 106.2833 },
  { id: "hr_hue", kind: "unesco", icon: "🏛️", name: "Quần thể Di tích Cố đô Huế (Di sản UNESCO)", prov: "TP. Huế", lat: 16.4698, lng: 107.5784 },
  { id: "hr_hoian", kind: "unesco", icon: "🏛️", name: "Đô thị cổ Hội An (Di sản Văn hóa UNESCO)", prov: "TP. Đà Nẵng", lat: 15.8801, lng: 108.3380 },
  { id: "hr_myson", kind: "unesco", icon: "🏛️", name: "Khu Đền Tháp Mỹ Sơn (Di sản Văn hóa UNESCO)", prov: "TP. Đà Nẵng", lat: 15.7647, lng: 108.1242 },
  { id: "np_babe", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Ba Bể", prov: "Thái Nguyên", lat: 22.4167, lng: 105.6167 },
  { id: "np_hoanglien", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Hoàng Liên", prov: "Lào Cai", lat: 22.3189, lng: 103.8022 },
  { id: "np_cucphuong", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Cúc Phương (VQG đầu tiên VN)", prov: "Ninh Bình", lat: 20.3175, lng: 105.6083 },
  { id: "np_pumat", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Pù Mát", prov: "Nghệ An", lat: 18.9500, lng: 104.7667 },
  { id: "np_bachma", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Bạch Mã", prov: "TP. Huế", lat: 16.2000, lng: 107.8500 },
  { id: "np_yokdon", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Yok Đôn (Rừng khộp lớn nhất VN)", prov: "Đắk Lắk", lat: 12.8667, lng: 107.7000 },
  { id: "np_bidoup", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Bidoup – Núi Bà", prov: "Lâm Đồng", lat: 12.1833, lng: 108.6667 },
  { id: "np_cattien", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Nam Cát Tiên", prov: "Đồng Nai", lat: 11.4250, lng: 107.4283 },
  { id: "np_tramchim", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Tràm Chim (Khu Ramsar)", prov: "Đồng Tháp", lat: 10.7167, lng: 105.5167 },
  { id: "np_muicamau", kind: "park", icon: "🌲", name: "Vườn Quốc Gia Mũi Cà Mau & U Minh Hạ", prov: "Cà Mau", lat: 8.6130, lng: 104.7450 }
];

/* ============================================================================
   GÓI 4 — ĐỐI CHIẾU TRỰC QUAN 63 TỈNH CŨ (TRƯỚC 2025) ↔ 34 TỈNH MỚI (2026)
   Gồm 29 tỉnh cũ đã hợp nhất (kèm tọa độ tỉnh lỵ cũ & mũi tên về tỉnh mới)
   ============================================================================ */
export const VN_MERGED_OLD_PROVINCES = [
  { oldName: "Hải Dương", lat: 20.9373, lng: 106.3146, newId: "hai-phong" },
  { oldName: "Bắc Giang", lat: 21.2731, lng: 106.1946, newId: "bac-ninh" },
  { oldName: "Thái Bình", lat: 20.4463, lng: 106.3366, newId: "hung-yen" },
  { oldName: "Hà Nam", lat: 20.5411, lng: 105.9139, newId: "ninh-binh" },
  { oldName: "Nam Định", lat: 20.4388, lng: 106.1621, newId: "ninh-binh" },
  { oldName: "Vĩnh Phúc", lat: 21.3089, lng: 105.6049, newId: "phu-tho" },
  { oldName: "Hòa Bình", lat: 20.8133, lng: 105.3383, newId: "phu-tho" },
  { oldName: "Bắc Kạn", lat: 22.1470, lng: 105.8348, newId: "thai-nguyen" },
  { oldName: "Hà Giang", lat: 22.8233, lng: 104.9836, newId: "tuyen-quang" },
  { oldName: "Yên Bái", lat: 21.7229, lng: 104.9113, newId: "lao-cai" },
  { oldName: "Quảng Bình", lat: 17.4689, lng: 106.6223, newId: "quang-tri" },
  { oldName: "Quảng Nam", lat: 15.5736, lng: 108.4740, newId: "da-nang" },
  { oldName: "Kon Tum", lat: 14.3497, lng: 108.0005, newId: "quang-ngai" },
  { oldName: "Bình Định", lat: 13.7829, lng: 109.2197, newId: "gia-lai" },
  { oldName: "Phú Yên", lat: 13.0955, lng: 109.3209, newId: "dak-lak" },
  { oldName: "Ninh Thuận", lat: 11.5643, lng: 108.9886, newId: "khanh-hoa" },
  { oldName: "Bình Thuận", lat: 10.9289, lng: 108.1021, newId: "lam-dong" },
  { oldName: "Đắk Nông", lat: 12.0042, lng: 107.6907, newId: "lam-dong" },
  { oldName: "Bình Phước", lat: 11.5350, lng: 106.8832, newId: "dong-nai" },
  { oldName: "Bình Dương", lat: 10.9804, lng: 106.6519, newId: "tp-hcm" },
  { oldName: "Bà Rịa – Vũng Tàu", lat: 10.4114, lng: 107.1362, newId: "tp-hcm" },
  { oldName: "Long An", lat: 10.5359, lng: 106.4137, newId: "tay-ninh" },
  { oldName: "Tiền Giang", lat: 10.3600, lng: 106.3600, newId: "dong-thap" },
  { oldName: "Bến Tre", lat: 10.2434, lng: 106.3756, newId: "vinh-long" },
  { oldName: "Trà Vinh", lat: 9.9347, lng: 106.3453, newId: "vinh-long" },
  { oldName: "Kiên Giang", lat: 10.0125, lng: 105.0809, newId: "an-giang" },
  { oldName: "Hậu Giang", lat: 9.7845, lng: 105.4701, newId: "can-tho" },
  { oldName: "Sóc Trăng", lat: 9.6025, lng: 105.9739, newId: "can-tho" },
  { oldName: "Bạc Liêu", lat: 9.2941, lng: 105.7216, newId: "ca-mau" }
];

/* ============================================================================
   GÓI 6 — MAP SNAPSHOT STUDIO (XUẤT ẢNH BẢN ĐỒ VIỆT NAM HD 1200×1600 + QR)
   Vẽ hoàn toàn bằng Vector Canvas 2D — sắc nét, 0 lỗi CORS, kèm Chú giải, La bàn, Thước tỷ lệ
   ============================================================================ */
export function renderVietnamAtlasSnapshotPng({
  title = "BẢN ĐỒ VIỆT NAM 34 TỈNH/THÀNH MỚI 2026",
  themeId = "default",
  passportStamps = {},
  showRivers = false,
  showRoads = false,
  showCompare63 = false,
  darkStyle = true,
  shareUrl = "https://nguyenthanhazt.tech/vnmap/"
} = {}) {
  const W = 1200;
  const H = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Nền biển & đại dương
  const bg = ctx.createLinearGradient(0, 0, W, H);
  if (darkStyle) {
    bg.addColorStop(0, "#051024");
    bg.addColorStop(0.5, "#0a1d3a");
    bg.addColorStop(1, "#06142b");
  } else {
    bg.addColorStop(0, "#e0f2fe");
    bg.addColorStop(0.5, "#dbeafe");
    bg.addColorStop(1, "#e2e8f0");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Hệ chiếu Mercator đơn giản cho khung Việt Nam + Hoàng Sa + Trường Sa (Lat 7.6..23.7, Lng 101.8..115.2)
  const minLng = 101.7;
  const maxLng = 115.0;
  const minLat = 7.7;
  const maxLat = 23.8;
  const padL = 56;
  const padR = 56;
  const padT = 152;
  const padB = 260;
  const mapW = W - padL - padR;
  const mapH = H - padT - padB;
  const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const yMin = mercY(minLat);
  const yMax = mercY(maxLat);
  const proj = (lat, lng) => {
    const x = padL + ((lng - minLng) / (maxLng - minLng)) * mapW;
    const y = padT + (1 - (mercY(lat) - yMin) / (yMax - yMin)) * mapH;
    return [x, y];
  };

  // Lưới kinh vĩ tuyến nhẹ
  ctx.strokeStyle = darkStyle ? "rgba(148,163,184,0.12)" : "rgba(15,23,42,0.08)";
  ctx.lineWidth = 1;
  for (let lat = 8; lat <= 24; lat += 2) {
    const [, y] = proj(lat, minLng);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
    ctx.fillStyle = darkStyle ? "rgba(148,163,184,0.55)" : "rgba(51,65,85,0.6)";
    ctx.font = "600 13px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(`${lat}°N`, 16, y + 4);
  }
  for (let lng = 102; lng <= 114; lng += 2) {
    const [x] = proj(minLat, lng);
    ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, H - padB); ctx.stroke();
    ctx.fillText(`${lng}°E`, x - 16, padT - 10);
  }

  // Vẽ 34 đa giác tỉnh/thành
  VN_PROVINCES_34.forEach((p) => {
    const st = getAtlasStyleForProvince(p, themeId, passportStamps);
    ctx.fillStyle = st.fill;
    ctx.globalAlpha = darkStyle ? Math.max(0.45, st.fillOpacity + 0.16) : Math.max(0.55, st.fillOpacity + 0.25);
    (p.rings || []).forEach((ring) => {
      if (ring.length < 3) return;
      ctx.beginPath();
      ring.forEach(([la, ln], i) => {
        const [x, y] = proj(la, ln);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.strokeStyle = darkStyle ? "#e2e8f0" : "#1e293b";
    ctx.lineWidth = p.isCity ? 2.2 : 1.3;
    (p.rings || []).forEach((ring) => {
      if (ring.length < 3) return;
      ctx.beginPath();
      ring.forEach(([la, ln], i) => {
        const [x, y] = proj(la, ln);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    });
  });

  // Lớp Sông lớn (nếu bật)
  if (showRivers) {
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.6;
    VN_MAJOR_RIVERS.forEach((rv) => {
      ctx.beginPath();
      rv.coords.forEach(([la, ln], i) => {
        const [x, y] = proj(la, ln);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });
  }

  // Lớp Quốc lộ & Đường sắt (nếu bật)
  if (showRoads) {
    VN_NATIONAL_ROADS.forEach((rd) => {
      ctx.save();
      ctx.strokeStyle = rd.color;
      ctx.lineWidth = 2.4;
      if (rd.dash) ctx.setLineDash([8, 6]);
      ctx.beginPath();
      rd.coords.forEach(([la, ln], i) => {
        const [x, y] = proj(la, ln);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    });
  }

  // Mũi tên hợp nhất 63 -> 34 (nếu bật)
  if (showCompare63) {
    VN_MERGED_OLD_PROVINCES.forEach((oldP) => {
      const target = VN_PROVINCES_34.find((p) => p.id === oldP.newId);
      if (!target) return;
      const [x1, y1] = proj(oldP.lat, oldP.lng);
      const [x2, y2] = proj(target.lat, target.lng);
      ctx.save();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(x1, y1, 3.5, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Nhãn 6 TP trực thuộc TW + 1 số tỉnh tiêu biểu
  VN_PROVINCES_34.forEach((p) => {
    const [x, y] = proj(p.lat, p.lng);
    if (p.isCity || p.id === "ca-mau" || p.id === "lam-dong" || p.id === "quang-ninh" || p.id === "lao-cai") {
      ctx.fillStyle = p.id === "ha-noi" ? "#fde047" : p.isCity ? "#ef4444" : "#38bdf8";
      ctx.beginPath(); ctx.arc(x, y, p.id === "ha-noi" ? 6.5 : 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.font = p.isCity ? "800 17px 'Be Vietnam Pro', sans-serif" : "700 14px 'Be Vietnam Pro', sans-serif";
      ctx.fillStyle = darkStyle ? "#f8fafc" : "#0f172a";
      ctx.fillText(p.id === "ha-noi" ? "★ HÀ NỘI" : p.shortName, x + 9, y + 5);
    }
  });

  // Chủ quyền Biển Đông, Hoàng Sa & Trường Sa
  const [bdX, bdY] = proj(14.5, 111.5);
  ctx.fillStyle = darkStyle ? "rgba(186,230,253,0.42)" : "rgba(3,105,161,0.45)";
  ctx.font = "italic 800 28px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("BIỂN ĐÔNG", bdX - 70, bdY);

  const drawSov = (lat, lng, label) => {
    const [x, y] = proj(lat, lng);
    ctx.fillStyle = "rgba(185,28,28,0.9)";
    ctx.fillRect(x - 108, y - 16, 216, 30);
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x - 108, y - 16, 216, 30);
    ctx.fillStyle = "#fef9c3";
    ctx.font = "800 13px 'Be Vietnam Pro', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, x, y + 4);
    ctx.textAlign = "left";
  };
  drawSov(16.55, 112.15, "★ QUẦN ĐẢO HOÀNG SA (ĐÀ NẴNG)");
  drawSov(10.05, 113.15, "★ QUẦN ĐẢO TRƯỜNG SA (KHÁNH HÒA)");

  // Khung viền & Tiêu đề trên cùng
  ctx.strokeStyle = darkStyle ? "rgba(56,189,248,0.5)" : "rgba(2,132,199,0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, W - 40, H - 40);

  ctx.fillStyle = darkStyle ? "#38bdf8" : "#0369a1";
  ctx.font = "800 20px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("🇻🇳 VIỆT NAM SATELLITE PRO 2026 · NATIONAL ATLAS v5.0", 54, 68);
  ctx.fillStyle = darkStyle ? "#f8fafc" : "#0f172a";
  ctx.font = "800 36px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(title.slice(0, 44), 54, 116);

  // La bàn Bắc (N) góc trên phải
  const cx = W - 92;
  const cy = 92;
  ctx.strokeStyle = darkStyle ? "#fde047" : "#0369a1";
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#ef4444";
  ctx.beginPath(); ctx.moveTo(cx, cy - 28); ctx.lineTo(cx - 8, cy); ctx.lineTo(cx + 8, cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = darkStyle ? "#94a3b8" : "#475569";
  ctx.beginPath(); ctx.moveTo(cx, cy + 28); ctx.lineTo(cx - 8, cy); ctx.lineTo(cx + 8, cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = darkStyle ? "#fde047" : "#0f172a";
  ctx.font = "800 15px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("N", cx, cy - 39);
  ctx.textAlign = "left";

  // Khung Chú Giải Màu + Thước tỷ lệ + QR ở đáy ảnh
  const leg = getAtlasLegendItems(themeId);
  const footY = H - 242;
  ctx.fillStyle = darkStyle ? "rgba(7,13,23,0.86)" : "rgba(255,255,255,0.92)";
  ctx.fillRect(54, footY, W - 300, 198);
  ctx.strokeStyle = darkStyle ? "rgba(148,163,184,0.35)" : "rgba(15,23,42,0.18)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(54, footY, W - 300, 198);

  ctx.fillStyle = darkStyle ? "#fde047" : "#b45309";
  ctx.font = "800 20px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(leg.title, 74, footY + 34);

  leg.items.slice(0, 6).forEach((it, idx) => {
    const col = idx < 3 ? 0 : 1;
    const row = idx % 3;
    const ix = 74 + col * 410;
    const iy = footY + 56 + row * 34;
    ctx.fillStyle = it.color;
    ctx.fillRect(ix, iy, 22, 18);
    ctx.fillStyle = darkStyle ? "#e2e8f0" : "#1e293b";
    ctx.font = "600 15px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(it.label.slice(0, 38), ix + 30, iy + 14);
  });

  // Thước tỷ lệ (200 km) & nguồn
  const [sx1] = proj(14, 108);
  const [sx2] = proj(14, 109.85); // ~200 km ở vĩ độ 14°N
  const barW = Math.max(90, Math.round(sx2 - sx1));
  ctx.fillStyle = darkStyle ? "#38bdf8" : "#0284c7";
  ctx.fillRect(74, footY + 168, barW / 2, 7);
  ctx.fillStyle = darkStyle ? "#f8fafc" : "#0f172a";
  ctx.fillRect(74 + barW / 2, footY + 168, barW / 2, 7);
  ctx.font = "700 14px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("0           100         200 km  ·  Nguồn: NQ 202/2025/QH15 · nguyenthanhazt.tech/vnmap", 74 + barW + 16, footY + 176);

  // QR Code
  const qrSvg = renderQrSvg(shareUrl, 184);
  const img = new Image();
  return new Promise((resolve) => {
    img.onload = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(W - 232, footY, 198, 198);
      ctx.drawImage(img, W - 225, footY + 7, 184, 184);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => resolve(canvas.toDataURL("image/png"));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg)}`;
  });
}
