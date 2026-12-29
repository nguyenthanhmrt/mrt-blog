/* ============================================================================
   CÀ MAU SATELLITE PRO v17.0 — ẨM THỰC ĐẶC SẢN · BIỂN & GIỜ VÀNG · KHẨN CẤP SOS
   - 26 Đặc sản Cà Mau (gồm cả vùng Bạc Liêu mới sáp nhập) gắn đúng tọa độ thực tế
   - Thời tiết biển & sóng gió thực tế (Open-Meteo Marine API miễn phí, không API key)
   - Đồng hồ Giờ Vàng Bình minh Biển Đông (Khai Long) & Hoàng hôn Biển Tây (Đất Mũi)
   - Thủy triều bán nhật triều ước tính 24h vùng bán đảo Cà Mau
   - Tìm nhanh Tiện ích đi đường (Cây xăng, Trạm sạc EV, Bệnh viện, Công an, Sửa xe, ATM) & SOS 1 chạm
   ============================================================================ */

import { CAMAU_CIVIC_PLACES } from "./civic-layers.js";
import { findMergedUnitAt, normalizeVi } from "./merged-admin.js";

export const FOOD_CATEGORIES = [
  { id: "all", icon: "🍽️", label: "Tất cả" },
  { id: "seafood", icon: "🦀", label: "Hải sản" },
  { id: "noodle", icon: "🍜", label: "Món nước & Bánh" },
  { id: "forest", icon: "🍯", label: "Đặc sản rừng & Quà" },
  { id: "cafe", icon: "☕", label: "Ăn vặt & Bờ kè" }
];

export const CAMAU_FOOD_SPOTS = [
  {
    id: "food_cua_nam_can",
    icon: "🦀",
    cat: "seafood",
    dish: "Cua biển Năm Căn gạch son",
    name: "Đặc sản Cua biển Năm Căn (Thương hiệu Cà Mau)",
    ward: "Xã Năm Căn",
    lat: 8.7605,
    lng: 105.0042,
    price: "320k – 650k / kg",
    hours: "07:00 – 21:00",
    clipId: "hl_nam_can_eco",
    desc: "Cua biển thịt chắc ngọt lịm, gạch son đầy mai — ngon nhất khi hấp bia, rang me hoặc nấu lẩu cua bầu."
  },
  {
    id: "food_banh_tam_cay",
    icon: "🍜",
    cat: "noodle",
    dish: "Bánh tằm cay Cà Mau",
    name: "Phố Bánh Tằm Cay & Cà Ri Gà (Đường Lý Bôn)",
    ward: "Phường An Xuyên",
    lat: 9.1794,
    lng: 105.1468,
    price: "35k – 55k / tô",
    hours: "06:00 – 21:00",
    clipId: "hl_cho_cm",
    desc: "Sợi bánh tằm dẻo chan nước cà ri cay thơm nồng, ăn kèm gà ta xé hoặc xíu mại và rau giá giòn tan."
  },
  {
    id: "food_ca_loc_uminh",
    icon: "🐟",
    cat: "forest",
    dish: "Cá lóc nướng trui & Lẩu mắm U Minh",
    name: "Ẩm thực Rừng Tràm U Minh Hạ",
    ward: "Xã U Minh",
    lat: 9.2718,
    lng: 104.9536,
    price: "180k – 350k / phần",
    hours: "08:00 – 18:00",
    clipId: "hl_u_minh_ha",
    desc: "Cá lóc đồng nướng rơm thơm phức chấm muối ớt chanh, ăn kèm lẩu mắm bông súng, đọt choại rừng tràm."
  },
  {
    id: "food_mat_ong_uminh",
    icon: "🍯",
    cat: "forest",
    dish: "Mật ong rừng tràm & Gỏi ong non",
    name: "Làng nghề gác kèo ong Sông Trẹm – U Minh",
    ward: "Xã Nguyễn Phích",
    lat: 9.3482,
    lng: 105.0041,
    price: "450k – 700k / lít",
    hours: "07:30 – 17:30",
    clipId: "hl_song_trem",
    desc: "Mật ong hoa tràm vàng óng sánh đặc hương thơm tự nhiên, đặc biệt món gỏi nhộng ong non trộn bắp chuối."
  },
  {
    id: "food_so_huyet_dtt",
    icon: "🦪",
    cat: "seafood",
    dish: "Sò huyết nướng mọi Đầm Thị Tường",
    name: "Nhà chòi Hải sản Đầm Thị Tường",
    ward: "Xã Phú Mỹ",
    lat: 8.9964,
    lng: 104.9372,
    price: "160k – 280k / kg",
    hours: "08:00 – 19:30",
    clipId: "hl_dam_thi_tuong",
    desc: "Sò huyết tươi bắt tại đầm phá tự nhiên, thịt mập ngọt thanh, ăn giữa nhà chòi lộng gió ngắm hoàng hôn."
  },
  {
    id: "food_ca_thoi_loi",
    icon: "🔥",
    cat: "seafood",
    dish: "Cá thòi lòi nướng muối ớt Đất Mũi",
    name: "Khu Ẩm thực Cộng đồng Mũi Cà Mau",
    ward: "Xã Đất Mũi",
    lat: 8.6091,
    lng: 104.7215,
    price: "150k – 260k / đĩa",
    hours: "07:30 – 19:00",
    clipId: "hl_dat_mui",
    desc: "Đặc sản có một không hai vùng bãi bồi Đất Mũi: thịt cá thòi lòi dai ngọt, nướng muối ớt chấm muối tiêu chanh."
  },
  {
    id: "food_vop_nuong_datmui",
    icon: "🐚",
    cat: "seafood",
    dish: "Vọp nướng mỡ hành & Ốc len xào dừa",
    name: "Quán Hải sản Bãi Bồi Mũi Cà Mau",
    ward: "Xã Đất Mũi",
    lat: 8.6105,
    lng: 104.7248,
    price: "120k – 220k / đĩa",
    hours: "08:00 – 19:30",
    clipId: "hl_dat_mui",
    desc: "Vọp rừng đước to béo nướng mỡ hành đậu phộng và ốc len béo ngậy nước cốt dừa đúng chuẩn Miền Tây."
  },
  {
    id: "food_ba_khia_rachgoc",
    icon: "🦀",
    cat: "forest",
    dish: "Mắm ba khía Rạch Gốc trộn tỏi ớt",
    name: "Chợ Đặc sản Cà Mau & Quầy Ba Khía Rạch Gốc",
    ward: "Phường Tân Thành",
    lat: 9.1783,
    lng: 105.1502,
    price: "140k – 220k / hũ",
    hours: "06:00 – 19:00",
    clipId: "hl_cho_cm",
    desc: "Ba khía muối trứ danh Rạch Gốc trộn đường thốt nốt, chanh, tỏi ớt cay thơm, ăn cơm nóng cực kỳ hao cơm."
  },
  {
    id: "food_tom_kho_rachgoc",
    icon: "🦐",
    cat: "forest",
    dish: "Tôm khô Rạch Gốc & Bánh phồng tôm",
    name: "Khu Đặc sản Khô Chợ Cà Mau (Bờ Kè)",
    ward: "Phường Tân Thành",
    lat: 9.1776,
    lng: 105.1488,
    price: "800k – 1.4tr / kg",
    hours: "06:30 – 20:00",
    clipId: "hl_cho_cm",
    desc: "Tôm đất thiên nhiên luộc phơi nắng tự nhiên đỏ au, ngọt tự nhiên, kèm bánh phồng tôm giòn rụm mua làm quà."
  },
  {
    id: "food_banh_xeo_giongnhan",
    icon: "🥞",
    cat: "noodle",
    dish: "Bánh xèo Giồng Nhãn Bạc Liêu",
    name: "Làng Bánh Xèo Giồng Nhãn (Đường ra Xiêm Cán)",
    ward: "Phường Hiệp Thành",
    lat: 9.2406,
    lng: 105.7815,
    price: "45k – 75k / cái",
    hours: "09:00 – 20:30",
    clipId: "hl_chua_xiem_can",
    desc: "Bánh xèo vỏ mỏng giòn rụm nhân tép đất, thịt bằm, củ sắn, cuốn với hơn 15 loại rau rừng tươi mát."
  },
  {
    id: "food_bun_bo_cay_bl",
    icon: "🌶️",
    cat: "noodle",
    dish: "Bún bò cay Bạc Liêu",
    name: "Khu Bún Bò Cay Trung tâm Bạc Liêu",
    ward: "Phường Bạc Liêu",
    lat: 9.2862,
    lng: 105.7218,
    price: "45k – 65k / tô",
    hours: "06:00 – 21:30",
    clipId: "hl_cong_tu_bl",
    desc: "Nước dùng đỏ rực thơm lừng sả ớt, thịt nạm bò mềm tan, chấm muối ớt chanh ăn kèm bánh mì cực đã."
  },
  {
    id: "food_banh_cu_cai_bl",
    icon: "🥟",
    cat: "noodle",
    dish: "Bánh củ cải & Bánh tằm Ngan Dừa",
    name: "Chợ Bạc Liêu – Khu Ẩm thực Dân gian",
    ward: "Phường Bạc Liêu",
    lat: 9.2838,
    lng: 105.7248,
    price: "25k – 45k / phần",
    hours: "06:30 – 18:00",
    clipId: "hl_quang_truong_bl",
    desc: "Bánh củ cải mềm thơm nhân tôm thịt kèm nước mắm chua ngọt và bánh tằm bì nước cốt dừa béo ngậy."
  },
  {
    id: "food_bun_nuoc_leo",
    icon: "🍲",
    cat: "noodle",
    dish: "Bún nước lèo cá lóc & heo quay",
    name: "Phố Ẩm thực Bún Nước Lèo Bạc Liêu",
    ward: "Phường Bạc Liêu",
    lat: 9.2914,
    lng: 105.7262,
    price: "40k – 60k / tô",
    hours: "06:00 – 20:00",
    clipId: "hl_quang_truong_bl",
    desc: "Đậm đà hương mắm bò hóc, sả, ngải bún giao hòa văn hóa Việt – Khmer – Hoa, ăn kèm bắp chuối bào và giá hẹ."
  },
  {
    id: "food_hu_tieu_muc",
    icon: "🦑",
    cat: "noodle",
    dish: "Hủ tiếu mực tươi & Chả trứng mực",
    name: "Khu Ẩm thực Trần Hưng Đạo – Trung tâm Cà Mau",
    ward: "Phường Tân Thành",
    lat: 9.1772,
    lng: 105.1564,
    price: "50k – 75k / tô",
    hours: "06:30 – 22:00",
    clipId: "hl_quang_truong_cm",
    desc: "Mực ống biển Tây giòn ngọt tươi rói, nước lèo trong thanh từ xương hầm và tôm khô Cà Mau."
  },
  {
    id: "food_chao_ca_keo",
    icon: "🥣",
    cat: "noodle",
    dish: "Cháo cá kèo rau đắng & Cá kèo nướng",
    name: "Ẩm thực Bờ Kè Sông Gành Hào",
    ward: "Phường Tân Thành",
    lat: 9.1758,
    lng: 105.1508,
    price: "80k – 160k / nồi",
    hours: "15:00 – 22:30",
    clipId: "hl_cau_ganh_hao_cm",
    desc: "Cháo nóng hổi ngọt thanh thịt cá kèo tươi sống, ăn với rau đắng đất giòn mát và tiêu xay thơm nức."
  },
  {
    id: "food_kho_ca_boi",
    icon: "🐠",
    cat: "forest",
    dish: "Khô cá sặc rằn (cá bổi) Trần Văn Thời",
    name: "Làng Khô Cá Bổi Sông Đốc – Trần Văn Thời",
    ward: "Xã Sông Đốc",
    lat: 9.0432,
    lng: 104.8324,
    price: "280k – 420k / kg",
    hours: "07:00 – 19:00",
    clipId: "hl_song_doc",
    desc: "Khô cá bổi béo thơm vừa ăn, nướng than hoặc chiên giòn trộn gỏi xoài xanh là món nhậu số 1 xứ Cà Mau."
  },
  {
    id: "food_haisan_songdoc",
    icon: "🦞",
    cat: "seafood",
    dish: "Hải sản tươi sống Cửa biển Sông Đốc",
    name: "Chợ Hải sản Cảng cá Sông Đốc",
    ward: "Xã Sông Đốc",
    lat: 9.0405,
    lng: 104.8265,
    price: "150k – 450k / kg",
    hours: "05:30 – 19:00",
    clipId: "hl_song_doc",
    desc: "Tôm tít, ghẹ xanh, mực lá, cá bớp vừa cập bến ghe lưới sáng sớm, tươi sống giá gốc ngư dân."
  },
  {
    id: "food_haisan_nhamat",
    icon: "🍤",
    cat: "seafood",
    dish: "Hải sản ven biển Nhà Mát & Nghêu hấp sả",
    name: "Khu Ẩm thực Biển Nhà Mát",
    ward: "Phường Hiệp Thành",
    lat: 9.2132,
    lng: 105.7458,
    price: "150k – 320k / người",
    hours: "09:00 – 21:30",
    clipId: "hl_nha_mat",
    desc: "Nghêu, sò lụa, tôm sú nướng muối ớt thưởng thức ngay bờ kè biển gió mát rượi sau khi viếng Mẹ Nam Hải."
  },
  {
    id: "food_haisan_hondabac",
    icon: "🐟",
    cat: "seafood",
    dish: "Hàu đá nướng & Lẩu cá ngát Hòn Đá Bạc",
    name: "Quán Hải sản Bờ biển Hòn Đá Bạc",
    ward: "Xã Đá Bạc",
    lat: 9.1802,
    lng: 104.8058,
    price: "160k – 300k / người",
    hours: "08:00 – 19:00",
    clipId: "hl_hon_da_bac",
    desc: "Hàu đá thiên nhiên ngọt béo, lẩu cá ngát nấu măng chua cay nồng ngắm sóng biển Tây rì rào."
  },
  {
    id: "food_ngheu_khailong",
    icon: "🐚",
    cat: "seafood",
    dish: "Nghêu Khai Long & Hàu nướng phô mai",
    name: "Ẩm thực Biển Đông Khai Long",
    ward: "Xã Đất Mũi",
    lat: 8.6148,
    lng: 104.8882,
    price: "130k – 260k / món",
    hours: "08:00 – 18:30",
    clipId: "hl_khai_long",
    desc: "Hải sản đánh bắt trực tiếp từ bãi biển Khai Long, thịt dày ngọt tự nhiên trong không gian rừng phi lao mát mẻ."
  },
  {
    id: "food_com_chay_khoquet",
    icon: "🥘",
    cat: "cafe",
    dish: "Cơm cháy kho quẹt & Cá rô kho tộ",
    name: "Quán Ăn Đồng Quê Trung tâm Cà Mau",
    ward: "Phường An Xuyên",
    lat: 9.1846,
    lng: 105.1492,
    price: "90k – 180k / phần",
    hours: "10:00 – 21:30",
    clipId: "hl_vuon_chim_cm",
    desc: "Mâm cơm gia đình Miền Tây mộc mạc với cơm cháy giòn rụm chấm kho quẹt tóp mỡ, rau luộc vườn tươi xanh."
  },
  {
    id: "food_chuoi_nuong_boke",
    icon: "🍌",
    cat: "cafe",
    dish: "Chuối nếp nướng nước cốt dừa & Chè Miền Tây",
    name: "Phố Ăn Vặt Quảng trường Phan Ngọc Hiển",
    ward: "Phường Tân Thành",
    lat: 9.1795,
    lng: 105.1586,
    price: "20k – 35k / phần",
    hours: "15:30 – 22:00",
    clipId: "hl_quang_truong_cm",
    desc: "Chuối xiêm bọc nếp nướng lá chuối thơm lừng, chan nước cốt dừa béo ngậy rắc đậu phộng rang cực cuốn."
  },
  {
    id: "food_cafe_quangtruong",
    icon: "☕",
    cat: "cafe",
    dish: "Cà phê sữa đá & Trà mãng cầu Cà Mau",
    name: "Phố Cà Phê Sáng Hùng Vương – Trần Hưng Đạo",
    ward: "Phường Tân Thành",
    lat: 9.1781,
    lng: 105.1548,
    price: "25k – 48k / ly",
    hours: "06:00 – 22:30",
    clipId: "hl_quang_truong_cm",
    desc: "Không gian cà phê sáng mát mẻ nhịp sống Miền Tây, thử ngay trà mãng cầu xiêm chua ngọt thanh mát."
  },
  {
    id: "food_nhan_co_bl",
    icon: "🍈",
    cat: "forest",
    dish: "Nhãn da bò cổ & Bánh pía quà Miền Tây",
    name: "Vườn Nhãn Cổ hơn 100 năm tuổi (Hiệp Thành)",
    ward: "Phường Hiệp Thành",
    lat: 9.2392,
    lng: 105.7885,
    price: "40k – 70k / kg",
    hours: "07:30 – 17:30",
    clipId: "hl_chua_xiem_can",
    desc: "Nhãn da bò và nhãn xuồng cơm vàng trồng trên giồng cát cổ, cơm dày hạt nhỏ thơm ngọt đặc trưng vùng biển."
  },
  {
    id: "food_ganh_hao_seafood",
    icon: "🦐",
    cat: "seafood",
    dish: "Tôm tích & Cua biển Cửa biển Gành Hào",
    name: "Cảng cá & Quán Hải sản Cầu Gành Hào",
    ward: "Xã Gành Hào",
    lat: 9.0365,
    lng: 105.4258,
    price: "180k – 420k / kg",
    hours: "07:00 – 20:30",
    clipId: "hl_cau_ganh_hao_bien",
    desc: "Điểm dừng chân lý tưởng bên cửa biển Gành Hào, thưởng thức hải sản tươi đánh bắt trong ngày."
  },
  {
    id: "food_dien_gio_cafe",
    icon: "🧋",
    cat: "cafe",
    dish: "Nước dừa tươi & Cà phê ngắm Tuabin Điện gió",
    name: "Điểm dừng chân Ven biển Điện gió Bạc Liêu",
    ward: "Phường Hiệp Thành",
    lat: 9.2382,
    lng: 105.8164,
    price: "25k – 45k / ly",
    hours: "07:00 – 18:30",
    clipId: "hl_dien_gio_bl",
    desc: "Uống dừa tươi mát lạnh đón gió biển lộng và ngắm hàng chục trụ tuabin trắng muốt xoay giữa trời xanh."
  }
];

function haversineM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function queryFoodSpots({ cat = "all", query = "", originLat = 9.1775, originLng = 105.1545 } = {}) {
  const q = normalizeVi(query || "");
  return CAMAU_FOOD_SPOTS
    .filter((f) => {
      if (cat && cat !== "all" && f.cat !== cat) return false;
      if (!q) return true;
      const hay = normalizeVi(`${f.dish} ${f.name} ${f.ward} ${f.desc}`);
      return hay.includes(q);
    })
    .map((f) => ({ ...f, distM: haversineM(originLat, originLng, f.lat, f.lng) }))
    .sort((a, b) => a.distM - b.distM);
}

/* ============================================================================
   MỤC 5 — BIỂN, SÓNG GIÓ, THỦY TRIỀU & GIỜ VÀNG BÌNH MINH / HOÀNG HÔN CÀ MAU
   ============================================================================ */

export const CAMAU_MARINE_POINTS = [
  { id: "m_dat_mui", icon: "🧭", name: "Mũi Cà Mau (Cực Nam)", coast: "Biển Đông & Tây", lat: 8.6079, lng: 104.7193, tip: "Ngắm cả bình minh & hoàng hôn trên biển" },
  { id: "m_khai_long", icon: "🌅", name: "Biển Khai Long", coast: "Biển Đông", lat: 8.6138, lng: 104.8895, tip: "Điểm đón bình minh Biển Đông đẹp nhất Cà Mau" },
  { id: "m_hon_khoai", icon: "⚓", name: "Đảo Hòn Khoai", coast: "Ngoài khơi Cực Nam", lat: 8.4336, lng: 104.8352, tip: "Tuyến tàu ra đảo — theo dõi sóng & gió trước khi đi" },
  { id: "m_hon_da_bac", icon: "🌇", name: "Hòn Đá Bạc", coast: "Biển Tây", lat: 9.1794, lng: 104.8035, tip: "Hoàng hôn Biển Tây rực rỡ trên ghềnh đá hoa cương" },
  { id: "m_song_doc", icon: "🚢", name: "Cửa biển Sông Đốc", coast: "Biển Tây", lat: 9.0412, lng: 104.8282, tip: "Cửa biển nghề cá lớn nhất vùng Tây Nam Bộ" },
  { id: "m_nha_mat", icon: "🌬️", name: "Biển Nhà Mát · Điện gió", coast: "Biển Đông", lat: 9.2176, lng: 105.7478, tip: "Gió biển mạnh, check-in cầu dẫn Điện gió & Mẹ Nam Hải" }
];

const marineCache = new Map();

export function windDegToCompassVi(deg) {
  if (!Number.isFinite(deg)) return "—";
  const dirs = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}

export function classifySeaState(waveM, windKmh) {
  const w = Number(waveM) || 0;
  const v = Number(windKmh) || 0;
  if (w >= 1.5 || v >= 35) return { level: "rough", badge: "🔴 Biển động — Hạn chế ra khơi", color: "#ef4444" };
  if (w >= 0.8 || v >= 22) return { level: "moderate", badge: "🟡 Sóng vừa — Lưu ý khi đi vỏ lãi", color: "#f59e0b" };
  return { level: "calm", badge: "🟢 Biển êm — Lý tưởng tham quan & chụp ảnh", color: "#22c55e" };
}

/**
 * Ước tính đường cong thủy triều bán nhật triều 24h cho vùng Cà Mau (dựa theo pha Mặt Trăng thực tế)
 * Chu kỳ synodic 29.53059 ngày, bán nhật triều 12.42 giờ.
 */
export function computeEstimatedTideCurve(date = new Date(), isWestCoast = false) {
  const knownNewMoon = Date.UTC(2025, 0, 29, 12, 36, 0);
  const synodicMs = 29.53058867 * 86400000;
  const lunarAgeDays = (((date.getTime() - knownNewMoon) % synodicMs) + synodicMs) % synodicMs / 86400000;
  // Biên độ triều: Biển Đông Cà Mau lớn (~1.8–3.2m), Biển Tây nhỏ hơn (~0.6–1.1m)
  const springFactor = 0.5 + 0.5 * Math.cos((2 * Math.PI * lunarAgeDays) / 14.765);
  const amp = isWestCoast ? 0.35 + 0.28 * springFactor : 0.95 + 0.65 * springFactor;
  const baseLevel = isWestCoast ? 0.75 : 1.75;
  const phaseShiftH = (lunarAgeDays * 0.81 + (isWestCoast ? 4.2 : 1.4)) % 12.42;

  const hours = [];
  let maxH = -Infinity, minH = Infinity, highHour = 0, lowHour = 0;
  for (let h = 0; h < 24; h++) {
    const rad = (2 * Math.PI * (h - phaseShiftH)) / 12.42;
    const level = Math.max(0.15, baseLevel + amp * Math.cos(rad) + (isWestCoast ? 0.12 * Math.sin(rad / 2) : 0));
    const rounded = Math.round(level * 100) / 100;
    hours.push({ hour: h, level: rounded });
    if (rounded > maxH) { maxH = rounded; highHour = h; }
    if (rounded < minH) { minH = rounded; lowHour = h; }
  }
  const curH = date.getHours();
  const nowLevel = hours[curH]?.level ?? baseLevel;
  const nextLevel = hours[(curH + 1) % 24]?.level ?? baseLevel;
  return {
    hours,
    nowLevel,
    rising: nextLevel >= nowLevel,
    highHour,
    maxLevel: maxH,
    lowHour,
    minLevel: minH,
    lunarDay: Math.floor(lunarAgeDays) + 1
  };
}

export function formatGoldenHourCountdown(sunriseIso, sunsetIso) {
  const now = Date.now();
  const parse = (iso) => (iso ? new Date(iso).getTime() : NaN);
  const sr = parse(sunriseIso);
  const ss = parse(sunsetIso);
  const fmtHM = (iso) => (iso && iso.includes("T") ? iso.split("T")[1].slice(0, 5) : "--:--");
  const fmtDiff = (ms) => {
    if (!Number.isFinite(ms) || ms <= 0) return "đã qua hôm nay";
    const mins = Math.round(ms / 60000);
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `còn ${h} giờ ${m} phút` : `còn ${m} phút`;
  };
  let nextLabel = "🌅 Đón Bình minh Biển Đông ngày mai";
  if (Number.isFinite(sr) && now < sr) nextLabel = `🌅 Sắp tới Bình minh Biển Đông (${fmtDiff(sr - now)})`;
  else if (Number.isFinite(ss) && now < ss) nextLabel = `🌇 Sắp tới Hoàng hôn Biển Tây (${fmtDiff(ss - now)})`;
  return {
    sunriseText: fmtHM(sunriseIso),
    sunsetText: fmtHM(sunsetIso),
    sunriseDiff: fmtDiff(sr - now),
    sunsetDiff: fmtDiff(ss - now),
    nextLabel
  };
}

export async function fetchMarineSpotCondition(spot) {
  if (!spot) return null;
  const key = spot.id;
  const cached = marineCache.get(key);
  if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached.data;

  const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${spot.lat}&longitude=${spot.lng}&current=wave_height,wave_direction,wave_period&timezone=Asia%2FBangkok`;
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lng}&current=temperature_2m,wind_speed_10m,wind_direction_10m,weather_code&daily=sunrise,sunset&forecast_days=1&timezone=Asia%2FBangkok`;

  const [mRes, wRes] = await Promise.all([
    fetch(marineUrl).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    fetch(weatherUrl).then((r) => (r.ok ? r.json() : null)).catch(() => null)
  ]);

  const waveHeight = mRes?.current?.wave_height ?? null;
  const wavePeriod = mRes?.current?.wave_period ?? null;
  const waveDir = mRes?.current?.wave_direction ?? null;
  const tempC = wRes?.current?.temperature_2m ?? null;
  const windKmh = wRes?.current?.wind_speed_10m ?? null;
  const windDir = wRes?.current?.wind_direction_10m ?? null;
  const sunrise = wRes?.daily?.sunrise?.[0] || null;
  const sunset = wRes?.daily?.sunset?.[0] || null;
  const isWest = spot.coast.includes("Tây") && !spot.coast.includes("Đông");

  const data = {
    spot,
    waveHeight,
    wavePeriod,
    waveDirText: windDegToCompassVi(waveDir),
    tempC,
    windKmh,
    windDirText: windDegToCompassVi(windDir),
    seaState: classifySeaState(waveHeight, windKmh),
    golden: formatGoldenHourCountdown(sunrise, sunset),
    tide: computeEstimatedTideCurve(new Date(), isWest)
  };
  marineCache.set(key, { at: Date.now(), data });
  return data;
}

/* ============================================================================
   MỤC 6 — TIỆN ÍCH ĐI ĐƯỜNG & KHẨN CẤP SOS 1 CHẠM
   ============================================================================ */

export const ROADSIDE_TYPES = [
  { id: "health", icon: "🏥", label: "Bệnh viện / Y tế", osm: 'nwr["amenity"~"^(hospital|clinic|pharmacy)$"]' },
  { id: "police", icon: "🚓", label: "Công an / UBND", osm: 'nwr["amenity"="police"]' },
  { id: "fuel", icon: "⛽", label: "Cây xăng", osm: 'nwr["amenity"="fuel"]' },
  { id: "ev", icon: "⚡", label: "Trạm sạc xe điện", osm: 'nwr["amenity"="charging_station"]' },
  { id: "repair", icon: "🔧", label: "Sửa xe / Cứu hộ", osm: 'nwr["shop"~"^(car_repair|motorcycle_repair|tyres)$"]' },
  { id: "atm", icon: "🏧", label: "ATM / Ngân hàng", osm: 'nwr["amenity"~"^(atm|bank)$"]' }
];

const roadsideCache = new Map();

export function buildSosShareText(lat, lng) {
  const unit = findMergedUnitAt(lat, lng);
  const wardStr = unit ? `${unit.name}, Tỉnh Cà Mau` : "Tỉnh Cà Mau";
  const gmap = `https://maps.google.com/?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
  return `🆘 VỊ TRÍ KHẨN CẤP CỦA TÔI\n📍 Khu vực: ${wardStr}\n🧭 Tọa độ: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Bản đồ: ${gmap}`;
}

export async function fetchRoadsideServices(typeId, lat, lng, radiusM = 12000) {
  const cfg = ROADSIDE_TYPES.find((t) => t.id === typeId) || ROADSIDE_TYPES[0];
  const out = [];

  // 1. Dữ liệu Offline siêu nhanh (<1ms) từ 57 cơ quan Công an / UBND / Bệnh viện
  if (typeId === "police" || typeId === "health") {
    for (const p of CAMAU_CIVIC_PLACES) {
      const isPolice = p.group === "police" || p.group === "ubnd" || /công an|ubnd/i.test(p.name);
      const isHealth = /bệnh viện|y tế/i.test(`${p.name} ${p.address || ""}`);
      if ((typeId === "police" && isPolice) || (typeId === "health" && isHealth)) {
        out.push({
          id: `civic_${p.id}`,
          icon: typeId === "police" ? "🚓" : "🏥",
          name: p.name,
          address: p.address || p.ward || "Tỉnh Cà Mau",
          phone: p.phone || "",
          lat: p.lat,
          lng: p.lng,
          distM: haversineM(lat, lng, p.lat, p.lng),
          source: "offline"
        });
      }
    }
  }

  // 2. Bổ sung dữ liệu thực tế từ OpenStreetMap Overpass quanh bán kính
  const cacheKey = `${typeId}_${Math.round(lat * 40)}_${Math.round(lng * 40)}`;
  let osmItems = roadsideCache.get(cacheKey);
  if (!osmItems) {
    osmItems = [];
    const query = `[out:json][timeout:8];(${cfg.osm}(around:${radiusM},${lat},${lng}););out center 25;`;
    const endpoints = [
      "https://overpass-api.de/api/interpreter",
      "https://overpass.kumi.systems/api/interpreter"
    ];
    for (const ep of endpoints) {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 7500);
      try {
        const res = await fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: `data=${encodeURIComponent(query)}`,
          signal: ctrl.signal
        });
        clearTimeout(tid);
        if (!res.ok) continue;
        const j = await res.json();
        for (const el of j.elements || []) {
          const pLat = el.lat ?? el.center?.lat;
          const pLng = el.lon ?? el.center?.lon;
          if (!Number.isFinite(pLat) || !Number.isFinite(pLng)) continue;
          const name = el.tags?.["name:vi"] || el.tags?.name || el.tags?.brand || cfg.label;
          const u = findMergedUnitAt(pLat, pLng);
          osmItems.push({
            id: `osm_rs_${el.type}_${el.id}`,
            icon: cfg.icon,
            name,
            address: el.tags?.["addr:street"] || (u ? u.name : "Tỉnh Cà Mau"),
            phone: el.tags?.phone || el.tags?.["contact:phone"] || "",
            lat: pLat,
            lng: pLng,
            distM: haversineM(lat, lng, pLat, pLng),
            source: "osm"
          });
        }
        roadsideCache.set(cacheKey, osmItems);
        break;
      } catch {
        clearTimeout(tid);
      }
    }
  }

  for (const item of osmItems) {
    const dup = out.some((x) => haversineM(x.lat, x.lng, item.lat, item.lng) < 120);
    if (!dup) out.push({ ...item, distM: haversineM(lat, lng, item.lat, item.lng) });
  }

  return out.sort((a, b) => a.distM - b.distM).slice(0, 18);
}
