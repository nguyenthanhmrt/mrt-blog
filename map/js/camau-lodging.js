/* ============================================================================
   KHO DỮ LIỆU NHÀ NGHỈ · KHÁCH SẠN · HOMESTAY TỈNH CÀ MAU MỚI (2025–2026)
   - Dữ liệu tọa độ thực tế từ OpenStreetMap + chuẩn hóa địa danh 64 Xã/Phường mới
   - Lọc theo loại (Nhà nghỉ · Khách sạn · Homestay), tìm tiếng Việt không dấu
   - Tự động xếp Gần → Xa theo GPS hoặc tâm bản đồ
   ============================================================================ */

import { normalizeVi } from "./merged-admin.js";

export const LODGING_CATEGORIES = [
  { id: "all", icon: "🛏️", label: "Tất cả" },
  { id: "motel", icon: "🛏️", label: "Nhà nghỉ / Nhà khách" },
  { id: "hotel", icon: "🏨", label: "Khách sạn" },
  { id: "homestay", icon: "🏡", label: "Homestay / Sinh thái" },
  { id: "near", icon: "📍", label: "Gần đây (<10km)" }
];

export const CAMAU_LODGING_SPOTS = [
  /* --- NHÀ NGHỈ · NHÀ KHÁCH · NHÀ TRỌ --- */
  {
    id: "lg_hoangcung",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ Hoàng Cung",
    ward: "P. Lý Văn Lâm (TP. Cà Mau)",
    addr: "Khu vực Lý Văn Lâm, Cà Mau",
    lat: 9.144481,
    lng: 105.134439,
    price: "200k – 350k / đêm",
    phone: "",
    desc: "Nhà nghỉ sạch sẽ, yên tĩnh, thuận tiện di chuyển trục cửa ngõ phía Nam trung tâm Cà Mau."
  },
  {
    id: "lg_nhakhach276",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà Khách 276 Cà Mau",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "Khu vực trung tâm TP. Cà Mau",
    lat: 9.185254,
    lng: 105.138971,
    price: "250k – 450k / đêm",
    phone: "",
    desc: "Nhà khách rộng rãi, có chỗ đậu ô tô, gần khu hành chính tỉnh và Quảng trường Phan Ngọc Hiển."
  },
  {
    id: "lg_maive",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ Mai Về",
    ward: "Xã Tân Lộc / Thới Bình",
    addr: "Tuyến QL63 – khu vực Tân Lộc, Cà Mau",
    lat: 9.163666,
    lng: 105.281155,
    price: "180k – 300k / đêm",
    phone: "",
    desc: "Nhà nghỉ bình dân ven tuyến phía Đông TP. Cà Mau, tiện nghỉ chân đi công tác & du lịch."
  },
  {
    id: "lg_minhkhoi",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ – Nhà trọ Minh Khôi",
    ward: "P. Hòa Thành – Định Bình",
    addr: "Khu vực Hòa Thành, Cà Mau",
    lat: 9.126876,
    lng: 105.285596,
    price: "150k – 280k / đêm",
    phone: "",
    desc: "Phòng nghỉ gọn gàng, giá bình dân, dễ đậu xe máy & ô tô."
  },
  {
    id: "lg_yenlinh",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ – Nhà trọ Yến Linh",
    ward: "P. Hòa Thành – Định Bình",
    addr: "Khu vực Hòa Thành, Cà Mau",
    lat: 9.127861,
    lng: 105.28537,
    price: "150k – 280k / đêm",
    phone: "",
    desc: "Lưu trú giá mềm, gần trục lộ về hướng Đầm Dơi – Giá Rai."
  },
  {
    id: "lg_nhanghi255",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ 255",
    ward: "P. Bạc Liêu (Khu vực phía Đông)",
    addr: "Trung tâm khu vực Bạc Liêu, Tỉnh Cà Mau",
    lat: 9.294994,
    lng: 105.7219,
    price: "200k – 350k / đêm",
    phone: "",
    desc: "Nhà nghỉ gần trung tâm quảng trường Hùng Vương & chợ Bạc Liêu, tiện đi Điện gió và Mẹ Nam Hải."
  },
  {
    id: "lg_congdoan_bl",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà khách Công Đoàn",
    ward: "P. Bạc Liêu (Khu vực phía Đông)",
    addr: "Trung tâm P. Bạc Liêu, Tỉnh Cà Mau",
    lat: 9.294001,
    lng: 105.723118,
    price: "250k – 450k / đêm",
    phone: "",
    desc: "Nhà khách công đoàn rộng rãi, có sân đậu xe lớn, giá ổn định cho khách đoàn & công tác."
  },
  {
    id: "lg_ubnd_bl",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà khách UBND (Khu vực Bạc Liêu)",
    ward: "P. Bạc Liêu (Khu vực phía Đông)",
    addr: "Trung tâm hành chính khu vực Bạc Liêu",
    lat: 9.292181,
    lng: 105.724144,
    price: "300k – 550k / đêm",
    phone: "",
    desc: "Vị trí trung tâm, an ninh tốt, thuận tiện tham quan Nhà Công tử Bạc Liêu & Nhà hát Cao Văn Lầu."
  },
  {
    id: "lg_camha_nc",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ – Khách sạn Cẩm Hà (Năm Căn)",
    ward: "Xã Năm Căn (Cửa ngõ Đất Mũi)",
    addr: "Trung tâm Năm Căn, QL1A, Cà Mau",
    lat: 8.760794,
    lng: 104.99331,
    price: "220k – 420k / đêm",
    phone: "",
    desc: "Điểm dừng nghỉ lý tưởng tại Năm Căn trước khi đi tàu/ô tô ra Mũi Cà Mau – Cực Nam Tổ quốc."
  },
  {
    id: "lg_hondabac",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ – Khách sạn Hòn Đá Bạc",
    ward: "Xã Khánh Bình Tây (Biển Tây)",
    addr: "Khu du lịch Hòn Đá Bạc, Cà Mau",
    lat: 9.179095,
    lng: 104.800522,
    price: "250k – 500k / đêm",
    phone: "",
    desc: "Lưu trú sát biển Tây, đi bộ ra cầu nối đảo Hòn Đá Bạc ngắm hoàng hôn cực đẹp."
  },
  {
    id: "lg_nhakhach_umt",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà khách Vườn Quốc Gia U Minh",
    ward: "Khu vực Rừng U Minh",
    addr: "Trục rừng tràm U Minh – Giáp ranh Bắc Cà Mau",
    lat: 9.645887,
    lng: 105.104214,
    price: "250k – 450k / đêm",
    phone: "",
    desc: "Không gian xanh mát giữa rừng tràm, yên tĩnh, phù hợp đoàn tham quan sinh thái."
  },
  {
    id: "lg_nhamat",
    cat: "motel",
    icon: "🛏️",
    name: "Nhà nghỉ – Lưu trú Khu du lịch Nhà Mát",
    ward: "P. Hiệp Thành (Khu Nhà Mát)",
    addr: "Khu du lịch Nhà Mát – Quán Âm Phật Đài",
    lat: 9.20417,
    lng: 105.744361,
    price: "250k – 500k / đêm",
    phone: "",
    desc: "Gần Quán Âm Phật Đài (Mẹ Nam Hải), bãi biển nhân tạo Nhà Mát & cánh đồng Điện gió."
  },

  /* --- KHÁCH SẠN TIÊU CHUẨN & CAO CẤP --- */
  {
    id: "lg_muongthanh",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Mường Thanh Luxury Cà Mau (5★)",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "Lô C3A, Khu Trung tâm Hành chính – Chính trị Cà Mau, Đường số 1",
    lat: 9.189385,
    lng: 105.14122,
    price: "1.100k – 2.500k / đêm",
    phone: "0290 222 8888",
    desc: "Khách sạn 5 sao quy mô lớn nhất Cà Mau, có hồ bơi, nhà hàng tiệc cưới, spa & view toàn cảnh thành phố."
  },
  {
    id: "lg_phucuong",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Phú Cường Cà Mau (4★)",
    ward: "P. An Xuyên (Trung tâm Cà Mau)",
    addr: "81 Phan Ngọc Hiển, Trung tâm Cà Mau",
    lat: 9.182696,
    lng: 105.147531,
    price: "750k – 1.500k / đêm",
    phone: "0290 368 6868",
    desc: "Khách sạn 4 sao ngay trung tâm đô thị, sát sông Cà Mau, gần chợ & các quán đặc sản nổi tiếng."
  },
  {
    id: "lg_quocte",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Quốc Tế Cà Mau",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "179 Phan Ngọc Hiển, Cà Mau",
    lat: 9.174377,
    lng: 105.157693,
    price: "400k – 750k / đêm",
    phone: "",
    desc: "Nằm trên trục chính Phan Ngọc Hiển, thuận tiện ăn uống, mua sắm và di chuyển đi các xã."
  },
  {
    id: "lg_anhnguyet",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Ánh Nguyệt",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "207 Phan Ngọc Hiển, Cà Mau",
    lat: 9.174447,
    lng: 105.158223,
    price: "550k – 1.100k / đêm",
    phone: "",
    desc: "Khách sạn nổi tiếng lâu năm tại Cà Mau, có hồ bơi & nhà hàng rộng rãi ngay mặt tiền Phan Ngọc Hiển."
  },
  {
    id: "lg_songngoc",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Song Ngọc",
    ward: "P. An Xuyên (Trung tâm Cà Mau)",
    addr: "Trung tâm Cà Mau (gần cầu Cà Mau)",
    lat: 9.174168,
    lng: 105.149641,
    price: "350k – 650k / đêm",
    phone: "",
    desc: "Khách sạn sạch đẹp, tiện nghi đầy đủ, gần chợ đêm & khu ẩm thực trung tâm."
  },
  {
    id: "lg_camau_hotel",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Cà Mau",
    ward: "P. An Xuyên (Trung tâm Cà Mau)",
    addr: "Khu vực trung tâm P. An Xuyên, Cà Mau",
    lat: 9.18144,
    lng: 105.148413,
    price: "350k – 650k / đêm",
    phone: "",
    desc: "Vị trí trung tâm đắc địa, gần Bến tàu cao tốc đi Năm Căn – Đất Mũi."
  },
  {
    id: "lg_donganh",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Đông Anh (Dong Anh Hotel)",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "Trần Hưng Đạo – Trung tâm Cà Mau",
    lat: 9.178776,
    lng: 105.155694,
    price: "400k – 800k / đêm",
    phone: "",
    desc: "Phòng hiện đại, vị trí trung tâm, cách Quảng trường Phan Ngọc Hiển chỉ vài phút đi xe."
  },
  {
    id: "lg_thaison",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Thái Sơn",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "Trục Phan Ngọc Hiển, Cà Mau",
    lat: 9.174652,
    lng: 105.162711,
    price: "320k – 600k / đêm",
    phone: "",
    desc: "Phòng nghỉ rộng rãi, gần các quán ăn đặc sản & trung tâm thương mại."
  },
  {
    id: "lg_longty",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Long Tỵ (Long Ty Hotel)",
    ward: "P. Tân Thành (Trung tâm Cà Mau)",
    addr: "Khu đô thị trung tâm Cà Mau",
    lat: 9.183368,
    lng: 105.160942,
    price: "350k – 650k / đêm",
    phone: "",
    desc: "Khách sạn khang trang, thuận tiện di chuyển ra sân bay Cà Mau & bến xe."
  },
  {
    id: "lg_thanhnanh1",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Thành Nanh 1",
    ward: "P. Tân Thành (Gần Sân bay Cà Mau)",
    addr: "Khu vực gần Sân bay Cà Mau, QL1A",
    lat: 9.17377,
    lng: 105.195694,
    price: "280k – 500k / đêm",
    phone: "",
    desc: "Rất gần Sân bay Cà Mau và trục QL1A hướng đi Giá Rai – Bạc Liêu."
  },
  {
    id: "lg_thienloc",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Thiên Lộc",
    ward: "P. Tân Thành (Cửa ngõ Đông Bắc)",
    addr: "Khu vực cửa ngõ Đông Bắc TP. Cà Mau",
    lat: 9.198804,
    lng: 105.189521,
    price: "300k – 550k / đêm",
    phone: "0290 6268 168",
    desc: "Có chỗ đậu xe rộng, không gian thoáng mát, hỗ trợ đặt phòng qua điện thoại 24/7."
  },
  {
    id: "lg_bachvan",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Bạch Vân (Cái Nước)",
    ward: "Xã Cái Nước",
    addr: "Trung tâm Cái Nước, QL1A, Cà Mau",
    lat: 8.998162,
    lng: 105.19883,
    price: "250k – 450k / đêm",
    phone: "",
    desc: "Khách sạn trung tâm Cái Nước, gần bệnh viện & chợ, tiện nghỉ chân trên QL1A đi Đất Mũi."
  },
  {
    id: "lg_kientoan",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Kiện Toàn (Kien Toan Hotel)",
    ward: "Xã Cái Nước",
    addr: "Khóm 6, Đường tỉnh 988, Cái Nước, Cà Mau",
    lat: 9.012665,
    lng: 105.188488,
    price: "250k – 480k / đêm",
    phone: "0949 405 479",
    desc: "Khách sạn sạch sẽ trên ĐT988, thuận tiện đi Đầm Thị Tường và tuyến QL1A."
  },
  {
    id: "lg_congtubl",
    cat: "hotel",
    icon: "🏨",
    name: "Nhà hàng – Khách sạn Công Tử Bạc Liêu",
    ward: "P. Bạc Liêu (Khu vực phía Đông)",
    addr: "13 Điện Biên Phủ, P. Bạc Liêu, Tỉnh Cà Mau",
    lat: 9.284127,
    lng: 105.723349,
    price: "550k – 1.200k / đêm",
    phone: "",
    desc: "Khách sạn mang dấu ấn kiến trúc di sản ngay khu tham quan Nhà Công tử Bạc Liêu."
  },
  {
    id: "lg_baclieu_hotel",
    cat: "hotel",
    icon: "🏨",
    name: "Khách sạn Bạc Liêu",
    ward: "P. Bạc Liêu (Khu vực phía Đông)",
    addr: "Trung tâm P. Bạc Liêu, Tỉnh Cà Mau",
    lat: 9.284768,
    lng: 105.723742,
    price: "400k – 800k / đêm",
    phone: "",
    desc: "Khách sạn trung tâm khu vực phía Đông tỉnh, dễ dàng đi Chùa Xiêm Cán & Điện gió."
  },

  /* --- HOMESTAY & LƯU TRÚ SINH THÁI CỰC NAM --- */
  {
    id: "lg_datmui_nhuan",
    cat: "homestay",
    icon: "🏡",
    name: "Homestay Đất Mũi Nguyễn Văn Nhuần",
    ward: "Xã Đất Mũi (Cực Nam Tổ quốc)",
    addr: "45 Đất Mũi, Xã Đất Mũi, Tỉnh Cà Mau",
    lat: 8.618116,
    lng: 104.73591,
    price: "250k – 550k / đêm",
    phone: "0919 186 419",
    desc: "Homestay nhà sàn giữa rừng đước Đất Mũi, trải nghiệm bắt ba khía, soi cua đêm & ăn hải sản tươi."
  },
  {
    id: "lg_homestay_muicamau",
    cat: "homestay",
    icon: "🏡",
    name: "Khu Homestay Cộng đồng Mũi Cà Mau",
    ward: "Xã Đất Mũi (VQG Mũi Cà Mau)",
    addr: "Ấp Mũi, Xã Đất Mũi, Tỉnh Cà Mau",
    lat: 8.6042,
    lng: 104.7318,
    price: "300k – 650k / đêm",
    phone: "",
    desc: "Trải nghiệm ngủ qua đêm nơi Cực Nam, sáng sớm đón bình minh biển Đông và chiều ngắm hoàng hôn biển Tây."
  },
  {
    id: "lg_eco_namcan",
    cat: "homestay",
    icon: "🏡",
    name: "Lưu trú Sinh thái Rừng Đước Năm Căn",
    ward: "Xã Đất Mới – Năm Căn",
    addr: "Khu du lịch sinh thái Lâm Ngư Trường 184, Năm Căn",
    lat: 8.7985,
    lng: 105.0392,
    price: "350k – 750k / đêm",
    phone: "",
    desc: "Bungalow giữa rừng ngập mặn nguyên sinh, chèo xuồng xuyên rừng đước & thưởng thức cua Năm Căn."
  },
  {
    id: "lg_eco_songtrem",
    cat: "homestay",
    icon: "🏡",
    name: "Homestay Sinh thái Sông Trẹm – U Minh Hạ",
    ward: "Xã Khánh Lâm – U Minh Hạ",
    addr: "Khu du lịch sinh thái Sông Trẹm, U Minh Hạ",
    lat: 9.2952,
    lng: 104.9384,
    price: "300k – 650k / đêm",
    phone: "",
    desc: "Nghỉ dưỡng giữa rừng tràm U Minh Hạ, ăn ong lấy mật, câu cá đồng & lẩu mắm cá lóc."
  },
  {
    id: "lg_homestay_songdoc",
    cat: "homestay",
    icon: "🏡",
    name: "Nhà nghỉ & Homestay Cửa biển Sông Đốc",
    ward: "Xã Sông Đốc (Biển Tây)",
    addr: "Trung tâm cảng biển Sông Đốc, Cà Mau",
    lat: 9.0418,
    lng: 104.8256,
    price: "220k – 450k / đêm",
    phone: "",
    desc: "Gần cảng cá Sông Đốc sầm uất nhất Tây Nam Bộ, thưởng thức mực khô & hải sản tàu vừa cập bến."
  }
];

function haversineM(aLat, aLng, bLat, bLng) {
  const R = 6371000;
  const r = (d) => (d * Math.PI) / 180;
  const x = Math.sin(r(bLat - aLat) / 2) ** 2 + Math.cos(r(aLat)) * Math.cos(r(bLat)) * Math.sin(r(bLng - aLng) / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

export function queryCaMauLodging({ cat = "all", query = "", originLat = 9.1775, originLng = 105.1545 } = {}) {
  const q = normalizeVi(query);
  return CAMAU_LODGING_SPOTS
    .map((item) => ({
      ...item,
      distM: haversineM(originLat, originLng, item.lat, item.lng)
    }))
    .filter((item) => {
      if (cat === "near" && item.distM > 10000) return false;
      if (cat !== "all" && cat !== "near" && item.cat !== cat) return false;
      if (!q) return true;
      return normalizeVi(`${item.name} ${item.ward} ${item.addr} ${item.desc} ${item.phone}`).includes(q);
    })
    .sort((a, b) => a.distM - b.distM);
}
