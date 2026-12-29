/* ============================================================================
   TOUR DU LỊCH PRO STUDIO (v15.0) — TỈNH CÀ MAU MỚI (CÀ MAU + BẠC LIÊU)
   - 6 Tour gợi ý chuẩn thực tế phủ trọn bán đảo Cà Mau (Cực Nam, U Minh, Phía Đông, Tâm linh, City Tour, Xuyên tỉnh)
   - Trình thiết kế Tour tùy chỉnh (thêm điểm từ 44+ địa danh hoặc chấm trực tiếp bản đồ, đổi thứ tự, thời lượng dừng, ghi chú)
   - Tối ưu lộ trình (Nearest-Neighbor + 2-Opt), tính lịch trình giờ đến/giờ rời chi tiết theo phương tiện & ước tính chi phí
   - Chia sẻ link Tour (?tour=...) & Lưu trữ cục bộ không giới hạn
   ============================================================================ */

import { AREA_HIGHLIGHTS_DB } from "./area-highlights.js?v=180";
import { LANDMARKS } from "./data.js?v=174";
import { MEKONG_HIGHLIGHTS } from "./mekong-region.js?v=180";
import { findMergedUnitAt, normalizeVi } from "./merged-admin.js";

export const SAVED_TOURS_KEY = "camau_sat_custom_tours_v15";

export const TOUR_VEHICLES = {
  moto: {
    id: "moto",
    label: "🛵 Xe máy",
    short: "Xe máy",
    avgKmh: 42,
    roadFactor: 1.24,
    costPerKmVnd: 750
  },
  car: {
    id: "car",
    label: "🚗 Ô tô",
    short: "Ô tô 4–7 chỗ",
    avgKmh: 52,
    roadFactor: 1.24,
    costPerKmVnd: 2300
  },
  bus: {
    id: "bus",
    label: "🚌 Xe đoàn",
    short: "Xe du lịch",
    avgKmh: 45,
    roadFactor: 1.26,
    costPerKmVnd: 4500
  }
};

export const DWELL_SPEED_OPTIONS = [
  { sec: 4, label: "Nhanh (4s)" },
  { sec: 6, label: "Vừa (6s)" },
  { sec: 10, label: "Chậm (10s)" }
];

const PLACE_INDEX = new Map();
for (const item of AREA_HIGHLIGHTS_DB) {
  PLACE_INDEX.set(item.id, item);
}
for (const lm of LANDMARKS) {
  if (!PLACE_INDEX.has(lm.id)) {
    PLACE_INDEX.set(lm.id, {
      id: lm.id,
      kind: lm.category === "infra" ? "project" : "tourism",
      icon: lm.icon || "📍",
      shortName: lm.shortName || lm.name,
      name: lm.name,
      tag: lm.tag || "ĐỊA DANH CÀ MAU",
      ward: findMergedUnitAt(lm.lat, lm.lng)?.name || "Tỉnh Cà Mau",
      lat: lm.lat,
      lng: lm.lng,
      zoom: lm.zoom || 16,
      desc: lm.desc || ""
    });
  }
}
for (const mk of MEKONG_HIGHLIGHTS) {
  if (!PLACE_INDEX.has(mk.id)) PLACE_INDEX.set(mk.id, mk);
}

export function getTourCatalog() {
  const seen = new Set();
  const out = [];
  for (const item of AREA_HIGHLIGHTS_DB) {
    seen.add(item.id);
    out.push({
      id: item.id,
      kind: item.kind,
      icon: item.icon || "📍",
      shortName: item.shortName || item.name,
      name: item.name,
      ward: item.ward || "",
      lat: item.lat,
      lng: item.lng,
      zoom: item.zoom || 16,
      desc: item.desc || ""
    });
  }
  for (const lm of LANDMARKS) {
    if (lm.id === "overview" || seen.has(lm.id)) continue;
    const duplicateNear = out.some((x) => haversineMeters(x.lat, x.lng, lm.lat, lm.lng) < 280);
    if (duplicateNear) continue;
    out.push({
      id: lm.id,
      kind: lm.category === "infra" ? "project" : "tourism",
      icon: lm.icon || "📍",
      shortName: lm.shortName || lm.name,
      name: lm.name,
      ward: findMergedUnitAt(lm.lat, lm.lng)?.name || "Tỉnh Cà Mau",
      lat: lm.lat,
      lng: lm.lng,
      zoom: lm.zoom || 16,
      desc: lm.desc || ""
    });
  }
  for (const mk of MEKONG_HIGHLIGHTS) {
    if (seen.has(mk.id)) continue;
    seen.add(mk.id);
    out.push({
      id: mk.id,
      kind: mk.kind,
      icon: mk.icon || "📍",
      shortName: mk.shortName || mk.name,
      name: mk.name,
      ward: mk.ward || "Miền Tây",
      lat: mk.lat,
      lng: mk.lng,
      zoom: mk.zoom || 15,
      desc: mk.desc || ""
    });
  }
  return out;
}

export const TOUR_PRESETS = [
  {
    id: "preset_dat_mui",
    icon: "🧭",
    name: "Cực Nam Tổ Quốc — Đất Mũi & Rừng Đước",
    badge: "BÁN CHẠY · 1 NGÀY",
    durationLabel: "1 ngày (~9 giờ)",
    budgetRange: "650k – 1.1tr / khách",
    bestTime: "06:30 – 17:30",
    vehicle: "car",
    startTime: "07:00",
    desc: "Hành trình biểu tượng chạm Mốc tọa độ GPS 0001, Cột cờ Hà Nội, xuyên rừng đước Năm Căn và ngắm biển Khai Long.",
    keywords: ["dat mui", "cuc nam", "nam can", "khai long", "rung duoc"],
    stops: [
      { refId: "hl_quang_truong_cm", stayMin: 25, note: "Tập trung & chụp ảnh biểu tượng con tôm Cà Mau" },
      { refId: "hl_nam_can_eco", stayMin: 75, note: "Đi vỏ lãi xuyên rừng đước & ăn trưa cua biển Năm Căn" },
      { refId: "hl_cau_nam_can", stayMin: 15, note: "Ngắm toàn cảnh sông Cửa Lớn trên đường Hồ Chí Minh" },
      { refId: "hl_vqg_muicamau", stayMin: 60, note: "Trải nghiệm rừng ngập mặn Ramsar & bãi bồi lấn biển" },
      { refId: "hl_dat_mui", stayMin: 90, note: "Check-in Mốc GPS 0001, Cột cờ Hà Nội & Mũi tàu Cực Nam" },
      { refId: "hl_khai_long", stayMin: 50, note: "Ngắm biển Đông hướng cụm đảo Hòn Khoai lúc chiều" }
    ]
  },
  {
    id: "preset_u_minh",
    icon: "🌲",
    name: "Sinh Thái Rừng U Minh Hạ & Biển Tây",
    badge: "SINH THÁI · 1 NGÀY",
    durationLabel: "1 ngày (~8.5 giờ)",
    budgetRange: "550k – 950k / khách",
    bestTime: "07:00 – 17:30",
    vehicle: "car",
    startTime: "07:30",
    desc: "Khám phá rừng tràm nguyên sinh U Minh Hạ, ăn ong lấy mật, check-in Hòn Đá Bạc và ngắm hoàng hôn Đầm Thị Tường.",
    keywords: ["u minh", "rung tram", "hon da bac", "bien tay", "dam thi tuong", "sinh thai"],
    stops: [
      { refId: "hl_vuon_chim_cm", stayMin: 40, note: "Tham quan vườn chim giữa lòng đô thị & Khu Tưởng niệm Bác Hồ" },
      { refId: "hl_u_minh_ha", stayMin: 90, note: "Lên đài quan sát 24m, chèo xuồng rừng tràm & cá lóc nướng trui" },
      { refId: "hl_song_trem", stayMin: 60, note: "Trải nghiệm mật ong rừng U Minh & vườn thú bán hoang dã" },
      { refId: "hl_hon_da_bac", stayMin: 75, note: "Dạo cầu ra đảo đá hoa cương 180 triệu năm & Lăng Ông Nam Hải" },
      { refId: "hl_dam_thi_tuong", stayMin: 60, note: "Ngắm hoàng hôn trên biển hồ đồng bằng & thưởng thức sò huyết" }
    ]
  },
  {
    id: "preset_dong_bac_lieu",
    icon: "🎸",
    name: "Di Sản Phía Đông — Công Tử & Điện Gió",
    badge: "CHECK-IN · 1 NGÀY",
    durationLabel: "1 ngày (~8 giờ)",
    budgetRange: "500k – 900k / khách",
    bestTime: "07:30 – 17:30",
    vehicle: "car",
    startTime: "07:30",
    desc: "Tuyến du lịch văn hóa – check-in nổi bật nhất phía Đông Tỉnh Cà Mau mới: Nhà Công tử, Nhà hát 3 Nón Lá, Mẹ Nam Hải & Điện gió.",
    keywords: ["bac lieu", "dien gio", "cong tu", "non la", "me nam hai", "phia dong"],
    stops: [
      { refId: "hl_nha_tho_tac_say", stayMin: 45, note: "Viếng Trung tâm hành hương Cha Trương Bửu Diệp" },
      { refId: "hl_cong_tu_bl", stayMin: 55, note: "Tham quan dinh thự kiến trúc Pháp hơn 100 năm tuổi" },
      { refId: "hl_quang_truong_bl", stayMin: 40, note: "Chụp ảnh cây Đờn Kìm & Nhà hát Cao Văn Lầu 3 Nón Lá" },
      { refId: "hl_khu_luu_niem_cvl", stayMin: 45, note: "Tìm hiểu nghệ thuật Đờn ca Tài tử di sản UNESCO" },
      { refId: "hl_me_nam_hai", stayMin: 50, note: "Chiêm bái Quán Âm Phật Đài ven biển Nhà Mát" },
      { refId: "hl_chua_xiem_can", stayMin: 45, note: "Chiêm ngưỡng kiến trúc Khmer rực rỡ & vườn nhãn cổ" },
      { refId: "hl_dien_gio_bl", stayMin: 60, note: "Check-in cầu dẫn ra 62 trụ tuabin điện gió giữa biển" }
    ]
  },
  {
    id: "preset_tam_linh",
    icon: "🛕",
    name: "Hành Hương Tâm Linh & Kiến Trúc Cổ",
    badge: "TÂM LINH · 1 NGÀY",
    durationLabel: "1 ngày (~9 giờ)",
    budgetRange: "450k – 800k / khách",
    bestTime: "06:30 – 17:00",
    vehicle: "bus",
    startTime: "06:30",
    desc: "Chuỗi điểm hành hương linh thiêng và di tích kiến trúc cổ Khmer – Óc Eo – Hoa tiêu biểu toàn tỉnh.",
    keywords: ["tam linh", "hanh huong", "chua", "tac say", "xiem can", "vinh hung"],
    stops: [
      { refId: "hl_chua_ba_cm", stayMin: 35, note: "Dâng hương Chùa Bà Thiên Hậu hơn 130 năm tuổi" },
      { refId: "hl_monivongsa", stayMin: 35, note: "Tham quan chùa Phật giáo Nam tông Khmer trung tâm" },
      { refId: "hl_nha_tho_tac_say", stayMin: 50, note: "Hành hương Nhà thờ Tắc Sậy trên tuyến QL1A" },
      { refId: "hl_thap_vinh_hung", stayMin: 45, note: "Khám phá Di tích Quốc gia Đặc biệt văn hóa Óc Eo" },
      { refId: "hl_chua_ghositaram", stayMin: 45, note: "Ngắm chánh điện chùa Khmer Ghositaram hoa văn tinh xảo" },
      { refId: "hl_me_nam_hai", stayMin: 50, note: "Chiêm bái Mẹ Nam Hải hướng biển Đông" },
      { refId: "hl_chua_xiem_can", stayMin: 45, note: "Viếng Chùa Xiêm Cán xây dựng từ năm 1887" }
    ]
  },
  {
    id: "preset_city_food",
    icon: "🍜",
    name: "City Tour Trung Tâm Cà Mau & Ẩm Thực",
    badge: "NỬA NGÀY · NHẸ NHÀNG",
    durationLabel: "Nửa ngày (~4 giờ)",
    budgetRange: "250k – 450k / khách",
    bestTime: "08:00 hoặc 15:00",
    vehicle: "moto",
    startTime: "08:00",
    desc: "Vòng quanh 4 phường lõi trung tâm (An Xuyên, Tân Thành, Lý Văn Lâm, Hòa Thành) — di tích cổ, vườn chim và ẩm thực bờ kè.",
    keywords: ["city", "trung tam", "thanh pho", "am thuc", "nua ngay", "cho ca mau"],
    stops: [
      { refId: "hl_quang_truong_cm", stayMin: 30, note: "Check-in quảng trường & cà phê sáng trục Trần Hưng Đạo" },
      { refId: "hl_cho_cm", stayMin: 45, note: "Dạo Chợ Cà Mau, mua tôm khô, mắm ba khía & bánh tằm cay" },
      { refId: "hl_chua_ba_cm", stayMin: 30, note: "Viếng Chùa Bà Thiên Hậu cổ kính (68 Lê Lợi)" },
      { refId: "hl_monivongsa", stayMin: 30, note: "Chụp ảnh kiến trúc tháp vàng Khmer" },
      { refId: "hl_vuon_chim_cm", stayMin: 55, note: "Dạo mát Lâm Viên 19/5 & ngắm chim chiều về tổ" },
      { refId: "hl_chua_phat_to", stayMin: 30, note: "Ghé Quan Âm Cổ Tự (1842) kết thúc vòng trung tâm" }
    ]
  },
  {
    id: "preset_xuyen_tinh",
    icon: "🗺️",
    name: "Đại Hành Trình Xuyên Tỉnh Cà Mau Mới",
    badge: "ĐẶC BIỆT · 2N1Đ / 3N2Đ",
    durationLabel: "2–3 ngày (~315 km)",
    budgetRange: "1.8tr – 3.2tr / khách",
    bestTime: "Quanh năm (đẹp nhất Tháng 12 – Tháng 5)",
    vehicle: "car",
    startTime: "07:00",
    desc: "Kết nối trọn vẹn từ Điện gió & Di sản Bạc Liêu phía Đông qua Trung tâm Cà Mau, Rừng U Minh Hạ đến tận Cực Nam Đất Mũi.",
    keywords: ["xuyen tinh", "2 ngay", "3 ngay", "toan tinh", "dai hanh trinh"],
    stops: [
      { refId: "hl_dien_gio_bl", stayMin: 50, note: "Ngày 1: Khởi hành tại cánh đồng Điện gió phía Đông" },
      { refId: "hl_me_nam_hai", stayMin: 45, note: "Viếng Quán Âm Phật Đài" },
      { refId: "hl_cong_tu_bl", stayMin: 50, note: "Tham quan Nhà Công tử & Quảng trường 3 Nón Lá" },
      { refId: "hl_nha_tho_tac_say", stayMin: 45, note: "Dừng chân Nhà thờ Tắc Sậy trên trục QL1A" },
      { refId: "hl_quang_truong_cm", stayMin: 60, note: "Nghỉ đêm & khám phá ẩm thực trung tâm Cà Mau" },
      { refId: "hl_u_minh_ha", stayMin: 80, note: "Ngày 2: Khám phá rừng tràm U Minh Hạ" },
      { refId: "hl_hon_da_bac", stayMin: 60, note: "Check-in Hòn Đá Bạc biển Tây" },
      { refId: "hl_nam_can_eco", stayMin: 70, note: "Ngày 3: Rừng đước & đặc sản cua biển Năm Căn" },
      { refId: "hl_dat_mui", stayMin: 90, note: "Chạm đích thiêng liêng Mũi Cà Mau – GPS 0001" }
    ]
  },
  {
    id: "preset_mk_tay_do",
    icon: "🛶",
    name: "Tây Đô & Sông Hậu — Cần Thơ · Sóc Trăng · Cà Mau",
    badge: "MIỀN TÂY · 2 NGÀY",
    durationLabel: "2 ngày (~195 km)",
    budgetRange: "1.2tr – 2.1tr / khách",
    bestTime: "05:30 – 17:30",
    vehicle: "car",
    startTime: "06:00",
    desc: "Trục liên tỉnh Miền Tây từ Chợ nổi Cái Răng, Bến Ninh Kiều, Chùa Som Rong & Chùa Dơi về tận trung tâm Cà Mau.",
    keywords: ["can tho", "cai rang", "ninh kieu", "soc trang", "tay do", "mien tay", "som rong"],
    stops: [
      { refId: "mk_cho_noi_cai_rang", stayMin: 75, note: "Đi ghe ăn hủ tiếu sáng & uống cà phê trên Chợ nổi Cái Răng" },
      { refId: "mk_ben_ninh_kieu", stayMin: 45, note: "Dạo Bến Ninh Kiều, Cầu Đi Bộ & ngắm Cầu Cần Thơ" },
      { refId: "mk_truc_lam_phuong_nam", stayMin: 45, note: "Chiêm bái Thiền viện Trúc Lâm Phương Nam thanh tịnh" },
      { refId: "mk_chua_som_rong", stayMin: 45, note: "Check-in Bảo tháp trắng & Tượng Phật nằm 63m" },
      { refId: "mk_chua_doi", stayMin: 40, note: "Tham quan Chùa Dơi cổ kính hơn 400 năm tuổi" },
      { refId: "hl_quang_truong_cm", stayMin: 60, note: "Về tới trung tâm Tỉnh Cà Mau thưởng thức ẩm thực Đất Mũi" }
    ]
  },
  {
    id: "preset_mk_phu_quoc_ag",
    icon: "🏝️",
    name: "Biển Đảo Phú Quốc & Thất Sơn An Giang",
    badge: "MIỀN TÂY · 3N2Đ",
    durationLabel: "3 ngày (~260 km + tàu)",
    budgetRange: "2.4tr – 4.2tr / khách",
    bestTime: "Tháng 11 – Tháng 4",
    vehicle: "car",
    startTime: "07:00",
    desc: "Khám phá Tỉnh An Giang mới lớn nhất Miền Tây: Miếu Bà Chúa Xứ Núi Sam, Rừng Tràm Trà Sư, Hà Tiên, Rạch Giá và Đảo Ngọc Phú Quốc.",
    keywords: ["an giang", "phu quoc", "chau doc", "nui sam", "tra su", "kien giang", "rach gia", "ha tien"],
    stops: [
      { refId: "mk_mieu_ba_chua_xu", stayMin: 60, note: "Dâng hương Miếu Bà Chúa Xứ Núi Sam — Di sản UNESCO" },
      { refId: "mk_tra_su", stayMin: 80, note: "Chèo xuồng xuyên thảm bèo xanh & cầu tre Rừng Tràm Trà Sư" },
      { refId: "mk_ha_tien", stayMin: 60, note: "Ngắm biển Mũi Nai & danh thắng Thạch Động Hà Tiên" },
      { refId: "mk_rach_gia", stayMin: 45, note: "Dạo khu đô thị lấn biển Rạch Giá & cảng tàu cao tốc" },
      { refId: "mk_phu_quoc", stayMin: 120, note: "Tắm biển Bãi Sao & ngắm hoàng hôn Đặc khu Phú Quốc" }
    ]
  },
  {
    id: "preset_mk_song_tien",
    icon: "🌸",
    name: "Miệt Vườn Sông Tiền & Xứ Dừa — Đồng Tháp · Vĩnh Long",
    badge: "MIỀN TÂY · 2 NGÀY",
    durationLabel: "2 ngày (~210 km)",
    budgetRange: "1.1tr – 1.9tr / khách",
    bestTime: "Quanh năm (đẹp nhất dịp Xuân)",
    vehicle: "car",
    startTime: "07:30",
    desc: "Vòng cung miệt vườn trù phú nhất Miền Tây qua Chùa Vĩnh Tràng, Cồn Phụng Xứ Dừa, Cầu Mỹ Thuận 2, Làng hoa Sa Đéc & Ao Bà Om.",
    keywords: ["dong thap", "vinh long", "ben tre", "tra vinh", "sa dec", "con phung", "my tho", "ao ba om", "song tien"],
    stops: [
      { refId: "mk_chua_vinh_trang", stayMin: 45, note: "Chiêm ngưỡng kiến trúc Á – Âu tinh xảo Chùa Vĩnh Tràng" },
      { refId: "mk_cau_rach_mieu", stayMin: 60, note: "Lướt thuyền Cù lao Thới Sơn & nghe Đờn ca tài tử" },
      { refId: "mk_con_phung", stayMin: 70, note: "Trải nghiệm Xứ Dừa Cồn Phụng & lò kẹo dừa thủ công" },
      { refId: "mk_ao_ba_om", stayMin: 50, note: "Check-in Ao Bà Om cổ thụ & Chùa Âng Trà Vinh" },
      { refId: "mk_cau_my_thuan", stayMin: 25, note: "Ngắm cặp cầu dây văng Mỹ Thuận 1 & 2 bắc qua sông Tiền" },
      { refId: "mk_sa_dec", stayMin: 75, note: "Dạo Làng Hoa Sa Đéc rực rỡ & Nhà cổ Huỳnh Thủy Lê" }
    ]
  }
];

export function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function resolveStopFromRef(ref) {
  const base = PLACE_INDEX.get(ref.refId);
  if (base) {
    return {
      id: `${base.id}_${Math.random().toString(36).slice(2, 6)}`,
      refId: base.id,
      name: base.name,
      shortName: base.shortName || base.name,
      icon: base.icon || "📍",
      ward: base.ward || findMergedUnitAt(base.lat, base.lng)?.name || "Tỉnh Cà Mau",
      lat: base.lat,
      lng: base.lng,
      zoom: base.zoom || 16,
      desc: base.desc || "",
      stayMin: Number(ref.stayMin) || 45,
      note: ref.note || ""
    };
  }
  return null;
}

export function resolvePresetTour(presetId) {
  const preset = TOUR_PRESETS.find((p) => p.id === presetId) || TOUR_PRESETS[0];
  const stops = preset.stops.map(resolveStopFromRef).filter(Boolean);
  return {
    id: preset.id,
    isPreset: true,
    icon: preset.icon,
    name: preset.name,
    badge: preset.badge,
    desc: preset.desc,
    budgetRange: preset.budgetRange,
    vehicle: preset.vehicle || "car",
    startTime: preset.startTime || "07:30",
    dwellSec: 6,
    voiceEnabled: true,
    stops
  };
}

export function createEmptyCustomTour(name = "Tour Du lịch Cà Mau của tôi") {
  return {
    id: `custom_${Date.now().toString(36)}`,
    isPreset: false,
    icon: "🧳",
    name,
    badge: "TỰ THIẾT KẾ",
    desc: "Lịch trình tùy chỉnh theo nhu cầu của bạn.",
    budgetRange: "",
    vehicle: "car",
    startTime: "07:30",
    dwellSec: 6,
    voiceEnabled: true,
    stops: []
  };
}

export function stopFromPlace(place, stayMin = 45, note = "") {
  const unit = findMergedUnitAt(place.lat, place.lng);
  return {
    id: `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    refId: place.id || "",
    name: place.name || place.shortName || "Điểm dừng mới",
    shortName: place.shortName || place.name || "Điểm dừng",
    icon: place.icon || "📍",
    ward: place.ward || unit?.name || "Tỉnh Cà Mau",
    lat: Number(place.lat),
    lng: Number(place.lng),
    zoom: Number(place.zoom) || 16,
    desc: place.desc || "",
    stayMin: Math.max(10, Math.min(480, Number(stayMin) || 45)),
    note: String(note || "").trim()
  };
}

/**
 * Tối ưu thứ tự các điểm dừng trong Tour (Nearest-Neighbor + 2-opt) để giảm quãng đường di chuyển.
 * Mặc định giữ nguyên điểm xuất phát đầu tiên (hoặc sắp theo điểm gần vị trí GPS nhất nếu truyền origin).
 */
export function optimizeTourStopsOrder(stops, origin = null) {
  if (!Array.isArray(stops) || stops.length <= 2) return [...(stops || [])];
  const pool = [...stops];
  const ordered = [];

  if (origin && Number.isFinite(origin.lat) && Number.isFinite(origin.lng)) {
    let bestIdx = 0;
    let bestD = Infinity;
    for (let i = 0; i < pool.length; i++) {
      const d = haversineMeters(origin.lat, origin.lng, pool[i].lat, pool[i].lng);
      if (d < bestD) { bestD = d; bestIdx = i; }
    }
    ordered.push(pool.splice(bestIdx, 1)[0]);
  } else {
    ordered.push(pool.shift());
  }

  while (pool.length) {
    const last = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestD = Infinity;
    for (let i = 0; i < pool.length; i++) {
      const d = haversineMeters(last.lat, last.lng, pool[i].lat, pool[i].lng);
      if (d < bestD) { bestD = d; bestIdx = i; }
    }
    ordered.push(pool.splice(bestIdx, 1)[0]);
  }

  // 2-opt cải tiến nhẹ (giữ nguyên điểm xuất phát index 0)
  let improved = true;
  let guard = 0;
  while (improved && guard < 30) {
    improved = false;
    guard++;
    for (let i = 1; i < ordered.length - 1; i++) {
      for (let k = i + 1; k < ordered.length; k++) {
        const a = ordered[i - 1];
        const b = ordered[i];
        const c = ordered[k];
        const d = ordered[k + 1] || null;
        const before = haversineMeters(a.lat, a.lng, b.lat, b.lng) + (d ? haversineMeters(c.lat, c.lng, d.lat, d.lng) : 0);
        const after = haversineMeters(a.lat, a.lng, c.lat, c.lng) + (d ? haversineMeters(b.lat, b.lng, d.lat, d.lng) : 0);
        if (after + 150 < before) {
          const rev = ordered.slice(i, k + 1).reverse();
          ordered.splice(i, k - i + 1, ...rev);
          improved = true;
        }
      }
    }
  }
  return ordered;
}

function parseStartTimeMinutes(str) {
  const m = String(str || "07:30").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return 7 * 60 + 30;
  return Math.max(0, Math.min(23 * 60 + 59, parseInt(m[1], 10) * 60 + parseInt(m[2], 10)));
}

export function formatClockMinutes(totalMin) {
  const dayOffset = Math.floor(totalMin / 1440);
  const mod = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(mod / 60)).padStart(2, "0");
  const mm = String(mod % 60).padStart(2, "0");
  return dayOffset > 0 ? `${hh}:${mm} (+${dayOffset}N)` : `${hh}:${mm}`;
}

export function formatDurationVietnamese(totalMinutes) {
  const m = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h <= 0) return `${rem} phút`;
  if (rem === 0) return `${h} giờ`;
  return `${h}g ${rem}p`;
}

/**
 * Tính lịch trình chi tiết từng điểm (giờ đến, giờ rời, km từng chặng, thời gian chạy, chi phí xăng/xe ước tính).
 */
export function computeTourSchedule(tour, roadDistanceM = null, roadDurationSec = null) {
  const stops = Array.isArray(tour?.stops) ? tour.stops : [];
  const veh = TOUR_VEHICLES[tour?.vehicle] || TOUR_VEHICLES.car;
  const startMin = parseStartTimeMinutes(tour?.startTime);

  if (!stops.length) {
    return {
      stopCount: 0,
      totalDistKm: 0,
      totalDriveMin: 0,
      totalStayMin: 0,
      totalDurationMin: 0,
      totalDurationText: "0 phút",
      estTransportCostVnd: 0,
      finishClock: formatClockMinutes(startMin),
      isRoadAccurate: false,
      timeline: []
    };
  }

  const rawLegsM = [];
  for (let i = 1; i < stops.length; i++) {
    rawLegsM.push(haversineMeters(stops[i - 1].lat, stops[i - 1].lng, stops[i].lat, stops[i].lng));
  }
  const rawSumM = rawLegsM.reduce((a, b) => a + b, 0);
  const hasRoad = Number.isFinite(roadDistanceM) && roadDistanceM > 0 && rawSumM > 0;
  const totalDistM = hasRoad ? roadDistanceM : rawSumM * veh.roadFactor;
  const totalDriveMin =
    hasRoad && Number.isFinite(roadDurationSec) && roadDurationSec > 0
      ? Math.max(1, Math.round((roadDurationSec / 60) * (veh.id === "moto" ? 1.12 : veh.id === "bus" ? 1.18 : 1)))
      : Math.round(((totalDistM / 1000) / veh.avgKmh) * 60);

  let cursorMin = startMin;
  let totalStayMin = 0;
  const timeline = stops.map((st, idx) => {
    let legDistKm = 0;
    let legDriveMin = 0;
    if (idx > 0) {
      const share = rawSumM > 0 ? rawLegsM[idx - 1] / rawSumM : 1 / Math.max(1, stops.length - 1);
      legDistKm = Number(((totalDistM * share) / 1000).toFixed(1));
      legDriveMin = Math.max(2, Math.round(totalDriveMin * share));
      cursorMin += legDriveMin;
    }
    const arriveClock = formatClockMinutes(cursorMin);
    const stayMin = Math.max(10, Number(st.stayMin) || 45);
    totalStayMin += stayMin;
    cursorMin += stayMin;
    const departClock = formatClockMinutes(cursorMin);
    return {
      index: idx,
      stop: st,
      legDistKm,
      legDriveMin,
      arriveClock,
      departClock,
      stayMin
    };
  });

  const totalDistKm = Number((totalDistM / 1000).toFixed(1));
  const totalDurationMin = totalDriveMin + totalStayMin;
  const estTransportCostVnd = Math.round((totalDistKm * veh.costPerKmVnd) / 10000) * 10000;

  return {
    stopCount: stops.length,
    totalDistKm,
    totalDriveMin,
    totalStayMin,
    totalDurationMin,
    totalDurationText: formatDurationVietnamese(totalDurationMin),
    estTransportCostVnd,
    finishClock: formatClockMinutes(cursorMin),
    isRoadAccurate: hasRoad,
    timeline
  };
}

export function loadSavedTours() {
  try {
    const raw = localStorage.getItem(SAVED_TOURS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((t) => t && Array.isArray(t.stops)) : [];
  } catch {
    return [];
  }
}

export function saveTourToStorage(tour) {
  const list = loadSavedTours();
  const clean = {
    id: tour.id && !String(tour.id).startsWith("preset_") ? tour.id : `custom_${Date.now().toString(36)}`,
    isPreset: false,
    icon: tour.icon || "🧳",
    name: String(tour.name || "Tour Cà Mau của tôi").trim().slice(0, 72),
    badge: "ĐÃ LƯU",
    desc: String(tour.desc || "").trim().slice(0, 200),
    vehicle: TOUR_VEHICLES[tour.vehicle] ? tour.vehicle : "car",
    startTime: tour.startTime || "07:30",
    dwellSec: Number(tour.dwellSec) || 6,
    voiceEnabled: tour.voiceEnabled !== false,
    updatedAt: new Date().toISOString(),
    stops: (tour.stops || []).map((s) => ({
      id: s.id || `st_${Math.random().toString(36).slice(2, 6)}`,
      refId: s.refId || "",
      name: String(s.name || "Điểm dừng").slice(0, 90),
      shortName: String(s.shortName || s.name || "Điểm dừng").slice(0, 44),
      icon: s.icon || "📍",
      ward: s.ward || "",
      lat: Number(Number(s.lat).toFixed(5)),
      lng: Number(Number(s.lng).toFixed(5)),
      zoom: Number(s.zoom) || 16,
      desc: String(s.desc || "").slice(0, 220),
      stayMin: Math.max(10, Math.min(480, Number(s.stayMin) || 45)),
      note: String(s.note || "").slice(0, 140)
    }))
  };
  const idx = list.findIndex((x) => x.id === clean.id);
  if (idx >= 0) list[idx] = clean;
  else list.unshift(clean);
  try {
    localStorage.setItem(SAVED_TOURS_KEY, JSON.stringify(list.slice(0, 25)));
  } catch {}
  return clean;
}

export function deleteSavedTour(id) {
  const next = loadSavedTours().filter((t) => t.id !== id);
  try {
    localStorage.setItem(SAVED_TOURS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64) {
  const norm = String(b64 || "").replace(/-/g, "+").replace(/_/g, "/");
  const pad = norm.length % 4 ? "=".repeat(4 - (norm.length % 4)) : "";
  const bin = atob(norm + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeTourSharePayload(tour) {
  const compact = {
    n: String(tour.name || "Tour Cà Mau").slice(0, 60),
    v: TOUR_VEHICLES[tour.vehicle] ? tour.vehicle : "car",
    t: tour.startTime || "07:30",
    s: (tour.stops || []).slice(0, 12).map((st) =>
      st.refId && PLACE_INDEX.has(st.refId)
        ? [st.refId, st.stayMin || 45, (st.note || "").slice(0, 60)]
        : [Number(st.lat.toFixed(5)), Number(st.lng.toFixed(5)), (st.shortName || st.name || "Điểm").slice(0, 38), st.stayMin || 45, (st.note || "").slice(0, 60)]
    )
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeTourSharePayload(encoded) {
  try {
    const obj = JSON.parse(fromBase64Url(encoded));
    if (!obj || !Array.isArray(obj.s) || !obj.s.length) return null;
    const stops = [];
    for (const entry of obj.s) {
      if (!Array.isArray(entry)) continue;
      if (typeof entry[0] === "string") {
        const resolved = resolveStopFromRef({ refId: entry[0], stayMin: entry[1], note: entry[2] || "" });
        if (resolved) stops.push(resolved);
      } else if (Number.isFinite(entry[0]) && Number.isFinite(entry[1])) {
        const unit = findMergedUnitAt(entry[0], entry[1]);
        stops.push({
          id: `sh_${stops.length}_${Math.random().toString(36).slice(2, 5)}`,
          refId: "",
          name: String(entry[2] || "Điểm dừng chia sẻ"),
          shortName: String(entry[2] || "Điểm dừng"),
          icon: "📍",
          ward: unit?.name || "Tỉnh Cà Mau",
          lat: Number(entry[0]),
          lng: Number(entry[1]),
          zoom: 16,
          desc: unit ? `Điểm dừng trong tour tại ${unit.name}.` : "Điểm dừng tùy chỉnh từ link Tour chia sẻ.",
          stayMin: Number(entry[3]) || 45,
          note: String(entry[4] || "")
        });
      }
    }
    if (!stops.length) return null;
    return {
      id: `shared_${Date.now().toString(36)}`,
      isPreset: false,
      icon: "🔗",
      name: String(obj.n || "Tour Du lịch được chia sẻ"),
      badge: "LINK CHIA SẺ",
      desc: "Lịch trình Tour mở từ liên kết chia sẻ.",
      vehicle: TOUR_VEHICLES[obj.v] ? obj.v : "car",
      startTime: obj.t || "07:30",
      dwellSec: 6,
      voiceEnabled: true,
      stops
    };
  } catch {
    return null;
  }
}

export function matchPresetByVoice(normText) {
  const norm = normalizeVi(normText || "");
  if (!norm) return null;
  for (const preset of TOUR_PRESETS) {
    if (preset.keywords.some((kw) => norm.includes(kw))) {
      return preset;
    }
  }
  return null;
}
