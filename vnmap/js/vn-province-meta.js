/* ============================================================================
   HỒ SƠ CHUYÊN SÂU 34 TỈNH/THÀNH VIỆT NAM (NQ 202/2025/QH15) & LAZY-LOAD XÃ/PHƯỜNG
   - Đủ 34 tỉnh/thành mới: Biển số xe cũ ↔ mới, mã vùng ĐT, số ĐVHC cấp xã,
     hạ tầng trọng điểm (sân bay, cảng biển, cao tốc), đặc khu biển đảo.
   - Nhãn chủ quyền biển đảo Việt Nam: Đặc khu Hoàng Sa (TP. Đà Nẵng) & Đặc khu Trường Sa (Khánh Hòa).
   - Kiến trúc Lazy-Load Xã/Phường: ưu tiên tải file tĩnh data/provinces/<slug>.json (~80-290 KB),
     nếu chưa có file tĩnh sẽ tự truy vấn Overpass trực tuyến (admin_level=6 sau sáp nhập 2025),
     đồng thời tự dọn RAM khi chuyển sang tỉnh khác.
   ============================================================================ */

import { VN_PROVINCES_34, normalizeVi } from "./vn-provinces.js";

export const VN_SOVEREIGNTY_ISLANDS = [
  {
    id: "sov_hoang_sa",
    icon: "🇻🇳",
    name: "Quần đảo Hoàng Sa (Việt Nam)",
    shortName: "Hoàng Sa",
    provinceId: "da-nang",
    adminUnit: "Đặc khu Hoàng Sa · TP. Đà Nẵng",
    lat: 16.53,
    lng: 111.92,
    zoom: 8,
    desc: "Quần đảo Hoàng Sa thuộc chủ quyền không thể tranh cãi của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam, trực thuộc TP. Đà Nẵng."
  },
  {
    id: "sov_truong_sa",
    icon: "🇻🇳",
    name: "Quần đảo Trường Sa (Việt Nam)",
    shortName: "Trường Sa",
    provinceId: "khanh-hoa",
    adminUnit: "Đặc khu Trường Sa · Tỉnh Khánh Hòa",
    lat: 9.75,
    lng: 114.22,
    zoom: 8,
    desc: "Quần đảo Trường Sa thuộc chủ quyền thiêng liêng của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam, trực thuộc Tỉnh Khánh Hòa."
  }
];

export const VN_PROVINCE_META = {
  "ha-noi": {
    osmName: "Thành phố Hà Nội",
    plates: ["29", "30", "31", "32", "33", "40"],
    phone: "024",
    communes: 126,
    dialect: "bac",
    infra: "Sân bay Nội Bài · Vành đai 4 · Metro Cát Linh & Nhổn",
    specialZones: ["Phường Hoàn Kiếm", "Phường Ba Đình", "Phường Tây Hồ", "Xã Sóc Sơn", "Xã Đông Anh"]
  },
  "hai-phong": {
    osmName: "Thành phố Hải Phòng",
    plates: ["15", "16", "34"],
    phone: "0225 / 0220",
    communes: 114,
    dialect: "bac",
    infra: "Cảng nước sâu Lạch Huyện · Sân bay Cát Bi · Cao tốc Hà Nội – Hải Phòng",
    specialZones: ["Đặc khu Cát Hải", "Đặc khu Bạch Long Vĩ", "Phường Hồng Bàng", "Phường Hải Dương"]
  },
  "quang-ninh": {
    osmName: "Tỉnh Quảng Ninh",
    plates: ["14"],
    phone: "0203",
    communes: 54,
    dialect: "bac",
    infra: "Sân bay Vân Đồn · Cảng tàu khách Hạ Long · Cao tốc Hạ Long – Móng Cái",
    specialZones: ["Đặc khu Vân Đồn", "Đặc khu Cô Tô", "Phường Hạ Long", "Phường Móng Cái"]
  },
  "bac-ninh": {
    osmName: "Tỉnh Bắc Ninh",
    plates: ["99", "98"],
    phone: "0222 / 0204",
    communes: 99,
    dialect: "bac",
    infra: "Thủ phủ công nghiệp công nghệ cao · Sân bay Gia Bình · Cao tốc Bắc Giang – Lạng Sơn",
    specialZones: ["Phường Kinh Bắc", "Phường Bắc Giang", "Phường Từ Sơn", "Phường Quế Võ"]
  },
  "hung-yen": {
    osmName: "Tỉnh Hưng Yên",
    plates: ["89", "17"],
    phone: "0221 / 0227",
    communes: 104,
    dialect: "bac",
    infra: "Cao tốc Ninh Bình – Hải Phòng · Vành đai 4 Vùng Thủ đô · Khu kinh tế biển Thái Bình",
    specialZones: ["Phường Phố Hiến", "Phường Thái Bình", "Xã Văn Giang", "Xã Tiền Hải"]
  },
  "ninh-binh": {
    osmName: "Tỉnh Ninh Bình",
    plates: ["35", "90", "18"],
    phone: "0229 / 0226 / 0228",
    communes: 129,
    dialect: "bac",
    infra: "Cao tốc Bắc – Nam · Quần thể Di sản Tràng An · Vùng kinh tế biển Nam Định",
    specialZones: ["Phường Hoa Lư", "Phường Nam Định", "Phường Phủ Lý", "Xã Hải Hậu"]
  },
  "phu-tho": {
    osmName: "Tỉnh Phú Thọ",
    plates: ["19", "88", "28"],
    phone: "0210 / 0211 / 0218",
    communes: 148,
    dialect: "bac",
    infra: "Cao tốc Nội Bài – Lào Cai · Thủy điện Hòa Bình · Khu di tích Đền Hùng",
    specialZones: ["Phường Việt Trì", "Phường Vĩnh Yên", "Phường Hòa Bình", "Xã Tam Đảo"]
  },
  "thai-nguyen": {
    osmName: "Tỉnh Thái Nguyên",
    plates: ["20", "97"],
    phone: "0208 / 0209",
    communes: 92,
    dialect: "bac",
    infra: "Cao tốc Hà Nội – Thái Nguyên – Chợ Mới · Hồ Ba Bể · Tổ hợp Samsung",
    specialZones: ["Phường Phan Đình Phùng", "Phường Bắc Kạn", "Xã Tân Cương", "Xã Ba Bể"]
  },
  "tuyen-quang": {
    osmName: "Tỉnh Tuyên Quang",
    plates: ["22", "23"],
    phone: "0207 / 0219",
    communes: 124,
    dialect: "bac",
    infra: "Cao tốc Tuyên Quang – Hà Giang · Công viên Địa chất Đồng Văn · Cột cờ Lũng Cú",
    specialZones: ["Phường Minh Xuân", "Phường Hà Giang", "Xã Lũng Cú", "Xã Đồng Văn"]
  },
  "lao-cai": {
    osmName: "Tỉnh Lào Cai",
    plates: ["24", "21"],
    phone: "0214 / 0216",
    communes: 99,
    dialect: "bac",
    infra: "Sân bay Sa Pa · Cửa khẩu Quốc tế Lào Cai · Cao tốc Nội Bài – Lào Cai",
    specialZones: ["Phường Yên Bái", "Phường Sa Pa", "Phường Lào Cai", "Xã Mù Cang Chải"]
  },
  "cao-bang": {
    osmName: "Tỉnh Cao Bằng",
    plates: ["11"],
    phone: "0206",
    communes: 56,
    dialect: "bac",
    infra: "Cao tốc Đồng Đăng – Trà Lĩnh · Công viên Địa chất Non nước Cao Bằng",
    specialZones: ["Phường Thục Phán", "Xã Đàm Thủy (Bản Giốc)", "Xã Trường Hà (Pác Bó)"]
  },
  "lang-son": {
    osmName: "Tỉnh Lạng Sơn",
    plates: ["12"],
    phone: "0205",
    communes: 65,
    dialect: "bac",
    infra: "Cửa khẩu Quốc tế Hữu Nghị · Cao tốc Hữu Nghị – Chi Lăng · Ga Đồng Đăng",
    specialZones: ["Phường Lương Văn Tri", "Xã Đồng Đăng", "Xã Mẫu Sơn"]
  },
  "lai-chau": {
    osmName: "Tỉnh Lai Châu",
    plates: ["25"],
    phone: "0213",
    communes: 38,
    dialect: "bac",
    infra: "Hầm đường bộ Hoàng Liên · Đèo Ô Quy Hồ · Cửa khẩu Ma Lù Thàng",
    specialZones: ["Phường Tân Phong", "Xã Sìn Hồ", "Xã Bình Lư"]
  },
  "dien-bien": {
    osmName: "Tỉnh Điện Biên",
    plates: ["27"],
    phone: "0215",
    communes: 45,
    dialect: "bac",
    infra: "Sân bay Điện Biên · Cửa khẩu Tây Trang · Ngã ba biên giới A Pa Chải",
    specialZones: ["Phường Điện Biên Phủ", "Xã Mường Phăng", "Xã Sín Thầu (A Pa Chải)"]
  },
  "son-la": {
    osmName: "Tỉnh Sơn La",
    plates: ["26"],
    phone: "0212",
    communes: 75,
    dialect: "bac",
    infra: "Cao tốc Hòa Bình – Mộc Châu · Thủy điện Sơn La · Sân bay Nà Sản",
    specialZones: ["Phường Tô Hiệu", "Phường Mộc Châu", "Xã Tà Xùa"]
  },
  "thanh-hoa": {
    osmName: "Tỉnh Thanh Hóa",
    plates: ["36"],
    phone: "0237",
    communes: 166,
    dialect: "trung",
    infra: "Sân bay Thọ Xuân · Cảng nước sâu Nghi Sơn · Cao tốc Bắc – Nam",
    specialZones: ["Phường Hạc Thành", "Phường Sầm Sơn", "Phường Nghi Sơn", "Xã Pù Luông"]
  },
  "nghe-an": {
    osmName: "Tỉnh Nghệ An",
    plates: ["37"],
    phone: "0238",
    communes: 130,
    dialect: "trung",
    infra: "Sân bay Quốc tế Vinh · Cảng Cửa Lò · Cao tốc Diễn Châu – Bãi Vọt",
    specialZones: ["Phường Trường Vinh", "Phường Cửa Lò", "Xã Kim Liên", "Xã Con Cuông"]
  },
  "ha-tinh": {
    osmName: "Tỉnh Hà Tĩnh",
    plates: ["38"],
    phone: "0239",
    communes: 69,
    dialect: "trung",
    infra: "Cảng nước sâu Vũng Áng – Sơn Dương · Cao tốc Bãi Vọt – Hàm Nghi",
    specialZones: ["Phường Thành Sen", "Phường Sông Trí (Vũng Áng)", "Xã Thiên Cầm"]
  },
  "quang-tri": {
    osmName: "Tỉnh Quảng Trị",
    plates: ["74", "73"],
    phone: "0233 / 0232",
    communes: 78,
    dialect: "trung",
    infra: "Sân bay Đồng Hới & Sân bay Quảng Trị · Cảng Mỹ Thủy · Cửa khẩu Lao Bảo",
    specialZones: ["Đặc khu Cồn Cỏ", "Phường Đồng Hới", "Phường Đông Hà", "Xã Phong Nha"]
  },
  "hue": {
    osmName: "Thành phố Huế",
    plates: ["75"],
    phone: "0234",
    communes: 40,
    dialect: "trung",
    infra: "Sân bay Quốc tế Phú Bài · Cảng Chân Mây · Cao tốc Cam Lộ – La Sơn – Túy Loan",
    specialZones: ["Phường Phú Xuân", "Phường Thuận Hóa", "Phường Hương Thủy", "Xã Lăng Cô"]
  },
  "da-nang": {
    osmName: "Thành phố Đà Nẵng",
    plates: ["43", "92"],
    phone: "0236 / 0235",
    communes: 94,
    dialect: "trung",
    infra: "Sân bay Quốc tế Đà Nẵng & Chu Lai · Cảng Liên Chiểu · Khu Thương mại Tự do",
    specialZones: ["Đặc khu Hoàng Sa", "Phường Hải Châu", "Phường Hội An", "Phường Tam Kỳ"]
  },
  "quang-ngai": {
    osmName: "Tỉnh Quảng Ngãi",
    plates: ["76", "82"],
    phone: "0255 / 0260",
    communes: 96,
    dialect: "trung",
    infra: "Khu Kinh tế Dung Quất · Cửa khẩu Quốc tế Bờ Y · Cao tốc Quảng Ngãi – Hoài Nhơn",
    specialZones: ["Đặc khu Lý Sơn", "Phường Cẩm Thành", "Phường Kon Tum", "Xã Măng Đen"]
  },
  "gia-lai": {
    osmName: "Tỉnh Gia Lai",
    plates: ["81", "77"],
    phone: "0269 / 0256",
    communes: 135,
    dialect: "trung",
    infra: "Sân bay Phù Cát & Pleiku · Cảng Quy Nhơn · Cao tốc Quy Nhơn – Pleiku",
    specialZones: ["Phường Quy Nhơn", "Phường Pleiku", "Phường An Nhơn", "Xã Nhơn Lý"]
  },
  "dak-lak": {
    osmName: "Tỉnh Đắk Lắk",
    plates: ["47", "78"],
    phone: "0262 / 0257",
    communes: 102,
    dialect: "trung",
    infra: "Sân bay Buôn Ma Thuột & Tuy Hòa · Cảng Vũng Rô · Cao tốc Khánh Hòa – BMT",
    specialZones: ["Phường Buôn Ma Thuột", "Phường Tuy Hòa", "Xã Buôn Đôn", "Xã Tuy An (Ghềnh Đá Đĩa)"]
  },
  "khanh-hoa": {
    osmName: "Tỉnh Khánh Hòa",
    plates: ["79", "85"],
    phone: "0258 / 0259",
    communes: 65,
    dialect: "trung",
    infra: "Sân bay Quốc tế Cam Ranh · Cảng Vân Phong · Cao tốc Nha Trang – Cam Lâm",
    specialZones: ["Đặc khu Trường Sa", "Phường Nha Trang", "Phường Phan Rang", "Phường Cam Ranh"]
  },
  "lam-dong": {
    osmName: "Tỉnh Lâm Đồng",
    plates: ["49", "86", "48"],
    phone: "0263 / 0252 / 0261",
    communes: 124,
    dialect: "trung",
    infra: "Tỉnh diện tích lớn nhất VN · Sân bay Liên Khương & Phan Thiết · Cao tốc Dầu Giây – Liên Khương",
    specialZones: ["Đặc khu Phú Quý", "Phường Xuân Hương – Đà Lạt", "Phường Phan Thiết", "Phường Gia Nghĩa"]
  },
  "dong-nai": {
    osmName: "Tỉnh Đồng Nai",
    plates: ["60", "39", "93"],
    phone: "0251 / 0271",
    communes: 95,
    dialect: "nam",
    infra: "Sân bay Quốc tế Long Thành · Cao tốc Biên Hòa – Vũng Tàu · Gia Nghĩa – Chơn Thành",
    specialZones: ["Phường Trấn Biên", "Phường Đồng Xoài", "Xã Long Thành", "Xã Cát Tiên"]
  },
  "tp-hcm": {
    osmName: "Thành phố Hồ Chí Minh",
    plates: ["41", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "61", "72"],
    phone: "028 / 0274 / 0254",
    communes: 168,
    dialect: "nam",
    infra: "Siêu đô thị 14 triệu dân · Cảng Cái Mép – Thị Vải · Metro số 1 · Vành đai 3",
    specialZones: ["Đặc khu Côn Đảo", "Phường Sài Gòn", "Phường Thủ Dầu Một", "Phường Vũng Tàu"]
  },
  "tay-ninh": {
    osmName: "Tỉnh Tây Ninh",
    plates: ["70", "62"],
    phone: "0276 / 0272",
    communes: 96,
    dialect: "nam",
    infra: "Cao tốc TP.HCM – Mộc Bài · Cửa khẩu Quốc tế Mộc Bài · Cảng Quốc tế Long An",
    specialZones: ["Phường Long An", "Phường Tân Ninh", "Xã Núi Bà Đen", "Xã Cần Giuộc"]
  },
  "dong-thap": {
    osmName: "Tỉnh Đồng Tháp",
    plates: ["66", "63"],
    phone: "0277 / 0273",
    communes: 102,
    dialect: "nam",
    infra: "Cao tốc Trung Lương – Mỹ Thuận · Cầu Rạch Miễu 2 · Cao tốc Cao Lãnh – An Hữu",
    specialZones: ["Phường Mỹ Tho", "Phường Cao Lãnh", "Phường Sa Đéc", "Xã Tràm Chim"]
  },
  "vinh-long": {
    osmName: "Tỉnh Vĩnh Long",
    plates: ["64", "71", "84"],
    phone: "0270 / 0275 / 0294",
    communes: 124,
    dialect: "nam",
    infra: "Cầu Mỹ Thuận 2 · Cầu Đại Ngãi · Luồng tàu biển Sông Hậu – Định An",
    specialZones: ["Phường Long Châu", "Phường Bến Tre", "Phường Trà Vinh", "Xã Duyên Hải"]
  },
  "an-giang": {
    osmName: "Tỉnh An Giang",
    plates: ["67", "68"],
    phone: "0296 / 0297",
    communes: 102,
    dialect: "nam",
    infra: "Sân bay Quốc tế Phú Quốc · Cao tốc Châu Đốc – Cần Thơ – Sóc Trăng · Cửa khẩu Hà Tiên",
    specialZones: ["Đặc khu Phú Quốc", "Đặc khu Kiên Hải", "Đặc khu Thổ Châu", "Phường Rạch Giá", "Phường Long Xuyên"]
  },
  "can-tho": {
    osmName: "Thành phố Cần Thơ",
    plates: ["65", "95", "83"],
    phone: "0292 / 0293 / 0299",
    communes: 103,
    dialect: "nam",
    infra: "Sân bay Quốc tế Cần Thơ · Cảng nước sâu Trần Đề · Cao tốc Cần Thơ – Cà Mau",
    specialZones: ["Phường Ninh Kiều", "Phường Vị Thanh", "Phường Sóc Trăng", "Xã Trần Đề"]
  },
  "ca-mau": {
    osmName: "Tỉnh Cà Mau",
    plates: ["69", "94"],
    phone: "0290 / 0291",
    communes: 64,
    dialect: "nam",
    infra: "Cao tốc Cần Thơ – Cà Mau – Đất Mũi · Cảng tổng hợp Hòn Khoai · Sân bay Cà Mau",
    specialZones: ["Phường Tân Thành", "Phường An Xuyên", "Phường Bạc Liêu", "Xã Đất Mũi", "Xã Năm Căn"]
  }
};

export function getProvinceMeta(provId) {
  return VN_PROVINCE_META[provId] || null;
}

/**
 * Tra cứu ngược theo biển số xe (VD: "92" -> TP. Đà Nẵng, "61" -> TP. HCM, "94" -> Cà Mau)
 */
export function searchByLicensePlate(rawQuery) {
  const q = String(rawQuery || "").trim().replace(/[^0-9]/g, "");
  if (!q || q.length < 2) return [];
  const hits = [];
  for (const p of VN_PROVINCES_34) {
    const meta = VN_PROVINCE_META[p.id];
    if (!meta) continue;
    if (meta.plates.some((pl) => pl === q || pl.startsWith(q))) {
      hits.push({ province: p, meta, matchedPlate: q });
    }
  }
  return hits;
}

/* ============================================================================
   LAZY-LOAD RANH GIỚI XÃ/PHƯỜNG/ĐẶC KHU THEO TỈNH (CHỐNG LAG RAM)
   1. Kiểm tra cache RAM (giữ tối đa 3 tỉnh gần nhất để tiết kiệm bộ nhớ)
   2. Ưu tiên tải file tĩnh data/provinces/<slug>.json (siêu nhanh ~0.1s)
   3. Nếu tỉnh chưa có file tĩnh -> tự gọi Overpass admin_level=6 trực tuyến
   ============================================================================ */
const subUnitCache = new Map();
const MAX_CACHED_PROVS = 3;

function rememberSubCache(provId, payload) {
  if (subUnitCache.has(provId)) subUnitCache.delete(provId);
  subUnitCache.set(provId, payload);
  while (subUnitCache.size > MAX_CACHED_PROVS) {
    const oldest = subUnitCache.keys().next().value;
    subUnitCache.delete(oldest);
  }
}

function simplifyPts(pts, tol = 0.0025) {
  if (pts.length <= 6) return pts.map((p) => [Number(p[0].toFixed(4)), Number(p[1].toFixed(4))]);
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const dx = pts[i][0] - out[out.length - 1][0];
    const dy = pts[i][1] - out[out.length - 1][1];
    if (dx * dx + dy * dy >= tol * tol) out.push(pts[i]);
  }
  out.push(pts[pts.length - 1]);
  return out.map((p) => [Number(p[0].toFixed(4)), Number(p[1].toFixed(4))]);
}

function stitchOverpassWays(members = []) {
  const segs = [];
  for (const m of members) {
    if (m.type === "way" && (m.role === "outer" || !m.role) && Array.isArray(m.geometry) && m.geometry.length >= 2) {
      segs.push(m.geometry.map((pt) => [pt.lat, pt.lon]));
    }
  }
  const used = new Uint8Array(segs.length);
  const rings = [];
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    let ring = segs[i].slice();
    let changed = true;
    while (changed) {
      changed = false;
      for (let j = 0; j < segs.length; j++) {
        if (used[j]) continue;
        const s = segs[j];
        const eq = (a, b) => Math.abs(a[0] - b[0]) < 1e-4 && Math.abs(a[1] - b[1]) < 1e-4;
        if (eq(ring[ring.length - 1], s[0])) { ring = ring.concat(s.slice(1)); used[j] = 1; changed = true; }
        else if (eq(ring[ring.length - 1], s[s.length - 1])) { ring = ring.concat(s.slice(0, -1).reverse()); used[j] = 1; changed = true; }
        else if (eq(ring[0], s[s.length - 1])) { ring = s.slice(0, -1).concat(ring); used[j] = 1; changed = true; }
        else if (eq(ring[0], s[0])) { ring = s.slice(1).reverse().concat(ring); used[j] = 1; changed = true; }
      }
    }
    if (ring.length >= 4) rings.push(simplifyPts(ring));
  }
  rings.sort((a, b) => b.length - a.length);
  return rings.slice(0, 2);
}

export async function loadProvinceCommunes(prov) {
  if (!prov?.id) return null;
  if (subUnitCache.has(prov.id)) return subUnitCache.get(prov.id);

  // 1) Thử tải file tĩnh siêu nhẹ data/provinces/<id>.json
  try {
    const res = await fetch(`./data/provinces/${encodeURIComponent(prov.id)}.json`, { cache: "force-cache" });
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.units) && data.units.length) {
        const payload = { ...data, source: "static" };
        rememberSubCache(prov.id, payload);
        return payload;
      }
    }
  } catch {}

  // 2) Fallback: truy vấn Overpass trực tuyến (admin_level=6 sau sáp nhập 2025)
  const meta = VN_PROVINCE_META[prov.id];
  const osmName = meta?.osmName || prov.name.replace(/^TP\.\s*/, "Thành phố ");
  const query = `[out:json][timeout:22];area["name"="${osmName}"]["admin_level"="4"]->.a;(relation(area.a)["boundary"="administrative"]["admin_level"="6"];);out geom;`;
  for (const ep of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: `data=${encodeURIComponent(query)}`,
        signal: ctrl.signal
      });
      clearTimeout(tid);
      if (!res.ok) continue;
      const json = await res.json();
      const units = [];
      for (const el of json.elements || []) {
        const name = el.tags?.name || el.tags?.["name:vi"];
        if (!name) continue;
        const rings = stitchOverpassWays(el.members || []);
        if (!rings.length) continue;
        const r0 = rings[0];
        const clat = Number((r0.reduce((s, p) => s + p[0], 0) / r0.length).toFixed(5));
        const clng = Number((r0.reduce((s, p) => s + p[1], 0) / r0.length).toFixed(5));
        units.push({ n: name, c: [clat, clng], r: rings });
      }
      if (units.length) {
        units.sort((a, b) => a.n.localeCompare(b.n, "vi"));
        const payload = { id: prov.id, name: osmName, count: units.length, units, source: "overpass" };
        rememberSubCache(prov.id, payload);
        return payload;
      }
    } catch {
      clearTimeout(tid);
    }
  }
  return null;
}

export function searchSubUnitsInLoaded(loadedData, query) {
  if (!loadedData?.units?.length) return [];
  const q = normalizeVi(query);
  if (!q) return loadedData.units;
  return loadedData.units.filter((u) => normalizeVi(u.n).includes(q));
}
