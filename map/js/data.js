export const CAMAU_OVERVIEW = {
  center: [9.1775, 105.1545],
  zoom: 14
};

export const BASEMAPS = [
  {
    id: "hybrid",
    name: "Vệ tinh + Đường",
    desc: "Google sắc nét kèm tên đường Việt",
    url: "https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
    subdomains: ["mt0", "mt1", "mt2", "mt3"],
    maxZoom: 20,
    attribution: "Satellite · Google"
  },
  {
    id: "satellite",
    name: "Vệ tinh thuần",
    desc: "Toàn cảnh không chữ, chuẩn flycam",
    url: "https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
    subdomains: ["mt0", "mt1", "mt2", "mt3"],
    maxZoom: 20,
    attribution: "Imagery · Google"
  },
  {
    id: "esri",
    name: "Esri World HD",
    desc: "Nguồn ảnh vệ tinh đối chiếu thứ 2",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    maxZoom: 19,
    attribution: "Imagery · Esri"
  },
  {
    id: "terrain",
    name: "Địa hình & Kênh",
    desc: "Mạng lưới sông rạch đặc trưng Cà Mau",
    url: "https://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}&hl=vi",
    subdomains: ["mt0", "mt1", "mt2", "mt3"],
    maxZoom: 18,
    attribution: "Terrain · Google"
  },
  {
    id: "wayback_2014",
    name: "🕰️ Vệ tinh 2014 (Wayback)",
    desc: "Ảnh lịch sử 02/2014 — đối chiếu lấn biển & công trình",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/10/{z}/{y}/{x}",
    maxZoom: 18,
    attribution: "Wayback 2014 · Esri",
    isHistorical: true
  },
  {
    id: "wayback_2018",
    name: "🕰️ Vệ tinh 2018 (Wayback)",
    desc: "Ảnh lịch sử 11/2018 — trước cao tốc & điện gió mới",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/239/{z}/{y}/{x}",
    maxZoom: 18,
    attribution: "Wayback 2018 · Esri",
    isHistorical: true
  },
  {
    id: "wayback_2021",
    name: "🕰️ Vệ tinh 2021 (Wayback)",
    desc: "Ảnh lịch sử 12/2021 — giai đoạn khởi công nhiều dự án",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/26120/{z}/{y}/{x}",
    maxZoom: 18,
    attribution: "Wayback 2021 · Esri",
    isHistorical: true
  },
  {
    id: "wayback_2024",
    name: "🕰️ Vệ tinh 2024 (Wayback)",
    desc: "Ảnh lịch sử 12/2024 — trước sáp nhập 2025",
    url: "https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/16453/{z}/{y}/{x}",
    maxZoom: 18,
    attribution: "Wayback 2024 · Esri",
    isHistorical: true
  }
];

export const WAYBACK_HOTSPOTS = [
  { id: "wb_dat_mui", label: "🧭 Đất Mũi lấn biển", lat: 8.6079, lng: 104.7193, zoom: 15, compareId: "wayback_2014" },
  { id: "wb_cao_toc", label: "🛣️ Cao tốc Cà Mau", lat: 9.2185, lng: 105.1415, zoom: 14, compareId: "wayback_2018" },
  { id: "wb_ganh_hao", label: "🌉 Cầu Gành Hào", lat: 9.0352, lng: 105.4242, zoom: 15, compareId: "wayback_2018" },
  { id: "wb_dien_gio", label: "🌬️ Điện gió Bạc Liêu", lat: 9.22314, lng: 105.80328, zoom: 14, compareId: "wayback_2014" }
];

export const SPECTRUM_FILTERS = [
  { id: "normal", label: "Tự nhiên", className: "" },
  { id: "vivid", label: "Siêu nét HD", className: "filter-vivid" },
  { id: "night", label: "Quét đêm", className: "filter-night" },
  { id: "ndvi", label: "Phủ xanh (NDVI)", className: "filter-ndvi" }
];

export const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "urban", label: "Đô thị" },
  { id: "river", label: "Sông rạch" },
  { id: "infra", label: "Hạ tầng" },
  { id: "culture", label: "Văn hóa" },
  { id: "eco", label: "Sinh thái" },
  { id: "pins", label: "Ghim" }
];

export const POI_CATEGORIES = [
  {
    id: "food",
    icon: "☕",
    label: "Ăn uống & Cafe",
    color: "#f97316",
    filter: '["amenity"~"^(cafe|restaurant|fast_food)$"]'
  },
  {
    id: "fuel",
    icon: "⛽",
    label: "Cây xăng",
    color: "#ef4444",
    filter: '["amenity"="fuel"]'
  },
  {
    id: "bank",
    icon: "🏧",
    label: "ATM / Ngân hàng",
    color: "#22c55e",
    filter: '["amenity"~"^(atm|bank)$"]'
  },
  {
    id: "health",
    icon: "💊",
    label: "Y tế / Nhà thuốc",
    color: "#ec4899",
    filter: '["amenity"~"^(pharmacy|hospital|clinic)$"]'
  },
  {
    id: "hotel",
    icon: "🏨",
    label: "Khách sạn",
    color: "#a855f7",
    filter: '["tourism"~"^(hotel|guest_house|motel)$"]'
  },
  {
    id: "school",
    icon: "🎓",
    label: "Trường học",
    color: "#eab308",
    filter: '["amenity"~"^(school|college|university)$"]'
  }
];

/* Địa danh nổi bật Tỉnh Cà Mau mới (cập nhật sau sáp nhập 01/07/2025: NQ 202/2025/QH15 & NQ 1655/NQ-UBTVQH15) */
export const LANDMARKS = [
  {
    id: "overview",
    category: "urban",
    icon: "🛰️",
    shortName: "Trung tâm CM",
    name: "Trung tâm Đô thị Cà Mau (4 Phường mới)",
    tag: "TRUNG TÂM HÀNH CHÍNH TỈNH",
    lat: 9.1775,
    lng: 105.1545,
    zoom: 14,
    closeZoom: 16,
    desc: "Trung tâm chính trị – hành chính Tỉnh Cà Mau sau sáp nhập 01/07/2025 (hợp nhất Cà Mau & Bạc Liêu, 7.942,39 km², 64 xã/phường), gồm 4 phường lõi: An Xuyên, Tân Thành, Lý Văn Lâm và Hòa Thành."
  },
  {
    id: "ganh-hao",
    category: "river",
    icon: "🌉",
    shortName: "Sông Gành Hào",
    name: "Cầu & Ngã ba Sông Gành Hào",
    tag: "HUYẾT MẠCH SÔNG NƯỚC",
    lat: 9.1748,
    lng: 105.1489,
    zoom: 16,
    closeZoom: 18,
    desc: "Dòng sông biểu tượng chảy qua giữa Phường An Xuyên, Phường Tân Thành và Phường Lý Văn Lâm, kết nối giao thương đường thủy thẳng ra cửa biển Đông."
  },
  {
    id: "cho-camau",
    category: "urban",
    icon: "🏪",
    shortName: "Chợ Cà Mau",
    name: "Khu Chợ Cà Mau & Bờ Kè (P. Tân Thành)",
    tag: "THƯƠNG MẠI TRUNG TÂM",
    lat: 9.1781,
    lng: 105.1496,
    zoom: 17,
    closeZoom: 19,
    desc: "Khu chợ trung tâm sầm uất tại Phường Tân Thành (khu vực Phường 7 cũ) sát ngã ba sông Gành Hào, nổi bật với cấu trúc phố thị ven sông và các bến tàu miền Tây."
  },
  {
    id: "airport",
    category: "infra",
    icon: "✈️",
    shortName: "Sân bay Cà Mau",
    name: "Cảng Hàng không Cà Mau (CAH)",
    tag: "HẠ TẦNG HÀNG KHÔNG",
    lat: 9.1757,
    lng: 105.1794,
    zoom: 16,
    closeZoom: 18,
    desc: "Tọa lạc tại 93 Lý Thường Kiệt, Khóm 5, Phường Tân Thành với đường băng hướng Đông–Tây cực dễ nhận diện từ vệ tinh. Thử đo chiều dài đường băng bằng công cụ Đo!"
  },
  {
    id: "hung-vuong",
    category: "urban",
    icon: "🏛️",
    shortName: "CV Hùng Vương",
    name: "Quảng trường & Công viên Hùng Vương",
    tag: "TRUNG TÂM P. TÂN THÀNH",
    lat: 9.1788,
    lng: 105.1578,
    zoom: 16,
    closeZoom: 18,
    desc: "Trục quảng trường và không gian hành chính – đô thị hiện đại trải dọc đại lộ Trần Hưng Đạo – Hùng Vương, Phường Tân Thành, nơi diễn ra các sự kiện lớn của tỉnh."
  },
  {
    id: "vuon-chim",
    category: "eco",
    icon: "🌿",
    shortName: "Vườn Chim 19/5",
    name: "Công viên Văn hóa & Vườn Chim Cà Mau",
    tag: "LÁ PHỔI XANH · P. AN XUYÊN",
    lat: 9.1869,
    lng: 105.1462,
    zoom: 16,
    closeZoom: 18,
    desc: "Mảng rừng sinh thái tự nhiên hiếm có nằm ngay trung tâm Phường An Xuyên (khu vực Phường 1 cũ), nơi trú ngụ của hàng nghìn cá thể cò, vạc, diệc."
  },
  {
    id: "monivongsa",
    category: "culture",
    icon: "🛕",
    shortName: "Chùa Monivongsa",
    name: "Chùa Monivongsa Bopharam",
    tag: "KIẾN TRÚC KHMER · P. AN XUYÊN",
    lat: 9.1830,
    lng: 105.1484,
    zoom: 17,
    closeZoom: 19,
    desc: "Ngôi chùa Khmer nổi tiếng tại Phường An Xuyên (Phường 1 cũ) với kiến trúc mái tháp vàng rực rỡ nổi bật giữa khu dân cư nội ô."
  },
  {
    id: "chua-ba",
    category: "culture",
    icon: "🏮",
    shortName: "Chùa Bà Thiên Hậu",
    name: "Chùa Bà Thiên Hậu (P. An Xuyên)",
    tag: "DI TÍCH VĂN HÓA",
    lat: 9.17769,
    lng: 105.14578,
    zoom: 18,
    closeZoom: 19,
    desc: "Ngôi chùa cổ kính hơn 130 năm tuổi tại 68 Lê Lợi, Phường An Xuyên (Phường 2 cũ), mang đậm dấu ấn văn hóa cộng đồng người Hoa tại Cà Mau."
  },
  {
    id: "hospital",
    category: "infra",
    icon: "🏥",
    shortName: "BV Đa khoa CM",
    name: "Bệnh viện Đa khoa Tỉnh Cà Mau",
    tag: "Y TẾ TUYẾN TỈNH",
    lat: 9.1711,
    lng: 105.1608,
    zoom: 16,
    closeZoom: 18,
    desc: "Tổ hợp bệnh viện đa khoa tuyến tỉnh tại đường Hải Thượng Lãn Ông (khu vực Phường Hòa Thành / P.6 cũ) với hệ thống tòa nhà quy mô lớn dễ quan sát từ vệ tinh."
  },
  {
    id: "khi-dien-dam",
    category: "infra",
    icon: "⚡",
    shortName: "Khí – Điện – Đạm",
    name: "Cụm Khí – Điện – Đạm Cà Mau",
    tag: "CÔNG NGHIỆP TRỌNG ĐIỂM",
    lat: 9.2475,
    lng: 105.0558,
    zoom: 15,
    closeZoom: 17,
    desc: "Tổ hợp năng lượng và phân đạm quy mô quốc gia tại xã Khánh An (phía Tây Bắc trung tâm Cà Mau), có kiến trúc nhà máy cực kỳ ấn tượng nhìn từ quỹ đạo."
  },
  {
    id: "u-minh-ha",
    category: "eco",
    icon: "🌲",
    shortName: "Rừng U Minh Hạ",
    name: "Vườn Quốc gia U Minh Hạ",
    tag: "SINH QUYỂN RỪNG TRÀM",
    lat: 9.24843,
    lng: 104.94706,
    zoom: 13,
    closeZoom: 14,
    desc: "Bạt ngàn rừng tràm trên đất than bùn cùng hệ thống kênh dẫn thẳng tắp — bật quang phổ 'Phủ xanh (NDVI)' để quan sát độ che phủ thảm thực vật."
  },
  {
    id: "dat-mui",
    category: "river",
    icon: "🧭",
    shortName: "Xã Đất Mũi",
    name: "Đất Mũi – Cực Nam Tổ Quốc",
    tag: "XÃ RỘNG NHẤT TỈNH (>271 KM²)",
    lat: 8.60793,
    lng: 104.71934,
    zoom: 13,
    closeZoom: 16,
    desc: "Cột cờ & Mốc tọa độ GPS 0001 tại Xã Đất Mũi (đơn vị hành chính rộng nhất Tỉnh Cà Mau mới sau sáp nhập) — mũi đất phù sa lấn biển cực Nam Tổ quốc."
  },
  {
    id: "bac-lieu-sq",
    category: "urban",
    icon: "🎸",
    shortName: "P. Bạc Liêu",
    name: "Quảng trường Hùng Vương & Đờn Kìm (P. Bạc Liêu)",
    tag: "ĐÔ THỊ PHÍA ĐÔNG TỈNH CÀ MAU",
    lat: 9.2940,
    lng: 105.7249,
    zoom: 16,
    closeZoom: 18,
    desc: "Trung tâm Phường Bạc Liêu — phường đông dân nhất Tỉnh Cà Mau mới sau sáp nhập 01/07/2025, nổi bật với Nhà hát Cao Văn Lầu hình ba chiếc nón lá và biểu tượng Đờn Kìm."
  },
  {
    id: "cong-tu-bl",
    category: "culture",
    icon: "🏛️",
    shortName: "Nhà Công tử BL",
    name: "Nhà Công tử Bạc Liêu (P. Bạc Liêu)",
    tag: "DI SẢN KIẾN TRÚC · TỈNH CÀ MAU",
    lat: 9.2841,
    lng: 105.7234,
    zoom: 17,
    closeZoom: 19,
    desc: "Di tích kiến trúc Pháp cổ hơn 100 năm tuổi trên đường Điện Biên Phủ, Phường Bạc Liêu, Tỉnh Cà Mau."
  },
  {
    id: "dien-gio-bl",
    category: "eco",
    icon: "🌬️",
    shortName: "Điện gió Hiệp Thành",
    name: "Cánh đồng Điện gió Bạc Liêu (P. Hiệp Thành)",
    tag: "NĂNG LƯỢNG SẠCH VEN BIỂN",
    lat: 9.22314,
    lng: 105.80328,
    zoom: 14,
    closeZoom: 17,
    desc: "Nhà máy điện gió ven biển đầu tiên của Việt Nam tại vùng biển Phường Hiệp Thành, Tỉnh Cà Mau với hàng chục trụ tuabin khổng lồ vươn ra thềm lục địa nhìn rõ từ vệ tinh."
  }
];

export const CAMAU_CORRIDORS = [
  {
    name: "Sông Gành Hào",
    color: "#38bdf8",
    weight: 4,
    dashArray: null,
    coords: [
      [9.1778, 105.1476],
      [9.1748, 105.1489],
      [9.1672, 105.1542],
      [9.1565, 105.1640],
      [9.1460, 105.1770],
      [9.1365, 105.1930]
    ]
  },
  {
    name: "Tuyến Quản Lộ – Phụng Hiệp",
    color: "#22d3ee",
    weight: 3.5,
    dashArray: "6 5",
    coords: [
      [9.1782, 105.1490],
      [9.1885, 105.1610],
      [9.2050, 105.1795],
      [9.2270, 105.2035]
    ]
  },
  {
    name: "Quốc lộ 1A (Cà Mau ↔ Giá Rai ↔ Bạc Liêu)",
    color: "#fb923c",
    weight: 3.5,
    dashArray: null,
    coords: [
      [9.2935, 105.7240],
      [9.2830, 105.5400],
      [9.2420, 105.4500],
      [9.2060, 105.2180],
      [9.1860, 105.1820],
      [9.1785, 105.1600],
      [9.1705, 105.1465],
      [9.1420, 105.1345],
      [9.1100, 105.1180]
    ]
  },
  {
    name: "Quốc lộ 63 (Đi U Minh)",
    color: "#facc15",
    weight: 3,
    dashArray: null,
    coords: [
      [9.1790, 105.1495],
      [9.1930, 105.1355],
      [9.2140, 105.1170],
      [9.2360, 105.0980]
    ]
  },
  {
    name: "Vành đai Hành lang ven biển",
    color: "#a78bfa",
    weight: 3,
    dashArray: "8 6",
    coords: [
      [9.1985, 105.1120],
      [9.2010, 105.1460],
      [9.1960, 105.1760],
      [9.1820, 105.1965]
    ]
  }
];

export const CAMAU_URBAN_RING = [
  [9.2025, 105.1280],
  [9.2050, 105.1640],
  [9.1940, 105.1945],
  [9.1665, 105.1935],
  [9.1520, 105.1620],
  [9.1565, 105.1300],
  [9.1790, 105.1190]
];

export function describeWeatherCode(code) {
  if (code === 0) return "Trời quang";
  if (code <= 3) return "Có mây";
  if (code <= 48) return "Sương mù nhẹ";
  if (code <= 67) return "Có mưa";
  if (code <= 82) return "Mưa rào";
  if (code >= 95) return "Dông nhiệt đới";
  return "Ổn định";
}

export function weatherEmoji(code) {
  if (code === 0) return "☀️";
  if (code <= 2) return "⛅";
  if (code <= 3) return "☁️";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 82) return "🌦️";
  if (code >= 95) return "⛈️";
  return "🌤️";
}

export function windDirectionText(deg) {
  const dirs = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  return dirs[Math.round(((deg % 360) / 45)) % 8];
}

export function uvLevelText(uv) {
  if (uv < 3) return "Thấp";
  if (uv < 6) return "Trung bình";
  if (uv < 8) return "Cao";
  if (uv < 11) return "Rất cao";
  return "Cực cao";
}

export function formatDMS(lat, lng) {
  const toPart = (val, pos, neg) => {
    const dir = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const d = Math.floor(abs);
    const mFloat = (abs - d) * 60;
    const m = Math.floor(mFloat);
    const s = ((mFloat - m) * 60).toFixed(1);
    return `${d}°${String(m).padStart(2, "0")}'${s}"${dir}`;
  };
  return `${toPart(lat, "N", "S")} ${toPart(lng, "E", "W")}`;
}
