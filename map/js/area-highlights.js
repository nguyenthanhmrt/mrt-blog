import { findMergedUnitAt, normalizeVi } from "./merged-admin.js";
import { MEKONG_HIGHLIGHTS, findMekongProvinceAt } from "./mekong-region.js";

/* ============================================================================
   KHO DỮ LIỆU DU LỊCH & CÔNG TRÌNH LỚN TỈNH CÀ MAU MỚI (SAU SÁP NHẬP 01/07/2025)
   Bao phủ cả khu vực Cà Mau & Bạc Liêu cũ:
   - kind: "tourism" (Du lịch, Sinh thái, Văn hóa, Di tích, Tâm linh)
   - kind: "project" (Công trình lớn, Hạ tầng trọng điểm, Khu công nghiệp, Cảng, Y tế/ĐH)
   ============================================================================ */
export const AREA_HIGHLIGHTS_DB = [
  // ---------- KHU VỰC CỰC NAM & ĐẤT MŨI – NĂM CĂN ----------
  {
    id: "hl_dat_mui",
    kind: "tourism",
    icon: "🧭",
    shortName: "Mũi Cà Mau – GPS 0001",
    name: "Khu Du lịch Quốc gia Mũi Cà Mau & Cột cờ Hà Nội",
    tag: "DU LỊCH QUỐC GIA · XÃ ĐẤT MŨI",
    ward: "Xã Đất Mũi",
    lat: 8.60793,
    lng: 104.71934,
    zoom: 16,
    desc: "Cực Nam thiêng liêng của Tổ quốc với Cột cờ Hà Nội tại Mũi Cà Mau, Mốc tọa độ GPS 0001, biểu tượng con tàu hướng ra biển và cầu xuyên rừng ngập mặn."
  },
  {
    id: "hl_vqg_muicamau",
    kind: "tourism",
    icon: "🌿",
    shortName: "VQG Mũi Cà Mau",
    name: "Vườn Quốc gia Mũi Cà Mau (Khu Ramsar Thế giới)",
    tag: "SINH QUYỂN THẾ GIỚI · XÃ ĐẤT MŨI",
    ward: "Xã Đất Mũi",
    lat: 8.6412,
    lng: 104.7815,
    zoom: 13,
    desc: "Hệ sinh thái rừng ngập mặn lớn nhất Việt Nam, Khu Dự trữ Sinh quyển Thế giới và Khu Ramsar quốc tế với bãi bồi lấn biển hằng năm."
  },
  {
    id: "hl_khai_long",
    kind: "tourism",
    icon: "🏖️",
    shortName: "Biển Khai Long",
    name: "Khu Du lịch Khai Long (Bãi biển Đông)",
    tag: "DU LỊCH BIỂN · XÃ ĐẤT MŨI",
    ward: "Xã Đất Mũi",
    lat: 8.56541,
    lng: 104.82705,
    zoom: 15,
    desc: "Khu du lịch biển Khai Long nổi bật với bãi cát ven biển Đông, tượng Phật Bà Quan Âm hướng biển và tầm nhìn thẳng ra cụm đảo Hòn Khoai."
  },
  {
    id: "hl_hon_khoai",
    kind: "project",
    icon: "⚓",
    shortName: "Cảng & Đảo Hòn Khoai",
    name: "Cụm Đảo Hòn Khoai & Dự án Cảng Tổng hợp Nước sâu",
    tag: "CÔNG TRÌNH TRỌNG ĐIỂM QUỐC GIA",
    ward: "Xã Đất Mũi",
    lat: 8.4336,
    lng: 104.8352,
    zoom: 14,
    desc: "Cụm đảo tiền tiêu cực Nam có ngọn hải đăng cổ hơn 100 năm và định hướng xây dựng Cảng biển tổng hợp nước sâu Hòn Khoai kết nối cao tốc Đất Mũi."
  },
  {
    id: "hl_nam_can_eco",
    kind: "tourism",
    icon: "🛶",
    shortName: "Rừng Đước Năm Căn",
    name: "Khu Du lịch Sinh thái Rừng Đước Lâm ngư trường 184",
    tag: "DU LỊCH SINH THÁI · XÃ NĂM CĂN",
    ward: "Xã Năm Căn",
    lat: 8.7618,
    lng: 105.0086,
    zoom: 15,
    desc: "Trải nghiệm đi vỏ lãi xuyên rừng đước nguyên sinh, tham quan vuông tôm sinh thái và thưởng thức cua biển Năm Căn trứ danh."
  },
  {
    id: "hl_cau_nam_can",
    kind: "project",
    icon: "🌉",
    shortName: "Cầu Năm Căn & KKT",
    name: "Cầu Năm Căn & Khu Kinh tế Năm Căn (Đường Hồ Chí Minh)",
    tag: "HẠ TẦNG GIAO THÔNG · XÃ NĂM CĂN",
    ward: "Xã Năm Căn",
    lat: 8.73535,
    lng: 104.96845,
    zoom: 15,
    desc: "Cây cầu huyết mạch bắc qua sông Cửa Lớn trên tuyến đường Hồ Chí Minh nối thông xe cơ giới từ TP. Cà Mau đến tận Đất Mũi và Khu kinh tế Năm Căn."
  },

  // ---------- KHU VỰC TRUNG TÂM CÀ MAU (4 PHƯỜNG MỚI: AN XUYÊN, TÂN THÀNH, LÝ VĂN LÂM, HÒA THÀNH) ----------
  {
    id: "hl_quang_truong_cm",
    kind: "project",
    icon: "🏛️",
    shortName: "Quảng trường Phan Ngọc Hiển",
    name: "Quảng trường Phan Ngọc Hiển & Biểu tượng Con Tôm Cà Mau",
    tag: "CÔNG TRÌNH TRUNG TÂM · P. AN XUYÊN",
    ward: "Phường An Xuyên",
    lat: 9.18744,
    lng: 105.14050,
    zoom: 16,
    desc: "Quảng trường lớn nhất trung tâm Cà Mau trải dọc trục Trần Hưng Đạo – Hùng Vương với biểu tượng con tôm Cà Mau và Trung tâm Hội nghị tỉnh."
  },
  {
    id: "hl_san_bay_cm",
    kind: "project",
    icon: "✈️",
    shortName: "Sân bay Cà Mau (CAH)",
    name: "Cảng Hàng không Cà Mau (Dự án Nâng cấp 4C)",
    tag: "HẠ TẦNG HÀNG KHÔNG · P. TÂN THÀNH",
    ward: "Phường Tân Thành",
    lat: 9.1757,
    lng: 105.1794,
    zoom: 16,
    desc: "Cảng hàng không trọng điểm của tỉnh tại 93 Lý Thường Kiệt, Phường Tân Thành, đang triển khai dự án mở rộng đường băng đón tàu bay A320/A321."
  },
  {
    id: "hl_bvdk_cm_moi",
    kind: "project",
    icon: "🏥",
    shortName: "BV Đa khoa Cà Mau 1.200 giường",
    name: "Dự án Bệnh viện Đa khoa Tỉnh Cà Mau Quy mô 1.200 Giường",
    tag: "CÔNG TRÌNH Y TẾ LỚN · P. HÒA THÀNH",
    ward: "Phường Hòa Thành",
    lat: 9.1649,
    lng: 105.1752,
    zoom: 16,
    desc: "Công trình y tế trọng điểm quy mô 1.200 giường bệnh hiện đại tại Phường Hòa Thành (khu vực Phường 6 cũ), phục vụ toàn vùng bán đảo Cà Mau."
  },
  {
    id: "hl_bvdk_cm_hienhuu",
    kind: "project",
    icon: "🩺",
    shortName: "BV Đa khoa Cà Mau",
    name: "Bệnh viện Đa khoa Tỉnh Cà Mau (Đường Hải Thượng Lãn Ông)",
    tag: "Y TẾ TUYẾN TỈNH · P. HÒA THÀNH",
    ward: "Phường Hòa Thành",
    lat: 9.1711,
    lng: 105.1608,
    zoom: 16,
    desc: "Tổ hợp bệnh viện tuyến tỉnh lớn tại trung tâm Cà Mau trên trục Hải Thượng Lãn Ông."
  },
  {
    id: "hl_cau_ganh_hao_cm",
    kind: "project",
    icon: "🌉",
    shortName: "Cầu & Ngã ba Gành Hào",
    name: "Cầu Gành Hào & Ngã ba Sông Trung tâm Cà Mau",
    tag: "HẠ TẦNG SÔNG NƯỚC · P. TÂN THÀNH",
    ward: "Phường Tân Thành",
    lat: 9.1748,
    lng: 105.1489,
    zoom: 16,
    desc: "Nút giao đường thủy – đường bộ trung tâm kết nối các phường An Xuyên, Tân Thành và Lý Văn Lâm."
  },
  {
    id: "hl_cho_cm",
    kind: "tourism",
    icon: "🏪",
    shortName: "Chợ Cà Mau & Bờ Kè",
    name: "Khu Chợ Cà Mau & Bờ Kè Sông Gành Hào",
    tag: "ẨM THỰC & THƯƠNG MẠI · P. TÂN THÀNH",
    ward: "Phường Tân Thành",
    lat: 9.1781,
    lng: 105.1496,
    zoom: 17,
    desc: "Điểm tham quan, mua sắm đặc sản khô cá, tôm khô, mắm ba khía và dạo mát bờ kè sầm uất bậc nhất trung tâm Cà Mau."
  },
  {
    id: "hl_vuon_chim_cm",
    kind: "tourism",
    icon: "🦢",
    shortName: "Vườn Chim 19/5",
    name: "Công viên Văn hóa & Vườn Chim Cà Mau (Lâm Viên 19/5)",
    tag: "DU LỊCH SINH THÁI · P. AN XUYÊN",
    ward: "Phường An Xuyên",
    lat: 9.1869,
    lng: 105.1462,
    zoom: 16,
    desc: "Vườn chim tự nhiên độc đáo nằm ngay giữa lòng đô thị Phường An Xuyên với Khu Tưởng niệm Chủ tịch Hồ Chí Minh và hàng nghìn cá thể chim trời."
  },
  {
    id: "hl_monivongsa",
    kind: "tourism",
    icon: "🛕",
    shortName: "Chùa Monivongsa",
    name: "Chùa Monivongsa Bopharam (Kiến trúc Khmer)",
    tag: "VĂN HÓA TÂM LINH · P. AN XUYÊN",
    ward: "Phường An Xuyên",
    lat: 9.1830,
    lng: 105.1484,
    zoom: 17,
    desc: "Ngôi chùa Phật giáo Nam tông Khmer nổi tiếng tại Phường An Xuyên với mái tháp vàng tinh xảo."
  },
  {
    id: "hl_chua_ba_cm",
    kind: "tourism",
    icon: "🏮",
    shortName: "Chùa Bà Thiên Hậu",
    name: "Chùa Bà Thiên Hậu Cà Mau (68 Lê Lợi)",
    tag: "DI TÍCH LỊCH SỬ · P. AN XUYÊN",
    ward: "Phường An Xuyên",
    lat: 9.17769,
    lng: 105.14578,
    zoom: 18,
    desc: "Ngôi chùa cổ hơn 130 năm tuổi tại 68 Lê Lợi, Phường An Xuyên, trung tâm sinh hoạt văn hóa lễ hội truyền thống."
  },
  {
    id: "hl_chua_phat_to",
    kind: "tourism",
    icon: "☸️",
    shortName: "Chùa Phật Tổ",
    name: "Chùa Phật Tổ (Quan Âm Cổ Tự Cà Mau)",
    tag: "DI TÍCH CẤP TỈNH · P. TÂN THÀNH",
    ward: "Phường Tân Thành",
    lat: 9.1818,
    lng: 105.1582,
    zoom: 17,
    desc: "Ngôi cổ tự lâu đời nhất tại trung tâm Cà Mau (xây dựng từ năm 1842), nằm trên đường Nguyễn Công Trứ, Phường Tân Thành."
  },
  {
    id: "hl_cao_toc_cm",
    kind: "project",
    icon: "🛣️",
    shortName: "Cao tốc Cần Thơ – Cà Mau",
    name: "Điểm cuối Cao tốc Bắc – Nam (Cần Thơ – Cà Mau)",
    tag: "SIÊU DỰ ÁN GIAO THÔNG",
    ward: "Xã Hồ Thị Kỷ",
    lat: 9.2185,
    lng: 105.1415,
    zoom: 14,
    desc: "Tuyến cao tốc huyết mạch nối Cần Thơ – Hậu Giang – Cà Mau (giao tuyến Hành lang ven biển phía Nam), rút ngắn thời gian đi TP.HCM."
  },

  // ---------- KHU VỰC U MINH – KHÁNH AN – TRẦN VĂN THỜI – SÔNG ĐỐC – HÒN ĐÁ BẠC ----------
  {
    id: "hl_khi_dien_dam",
    kind: "project",
    icon: "⚡",
    shortName: "Cụm Khí – Điện – Đạm",
    name: "Cụm Khí – Điện – Đạm Cà Mau & KCN Khánh An",
    tag: "CÔNG NGHIỆP TRỌNG ĐIỂM · XÃ KHÁNH AN",
    ward: "Xã Khánh An",
    lat: 9.2475,
    lng: 105.0558,
    zoom: 15,
    desc: "Tổ hợp Nhà máy Điện Cà Mau 1&2, Nhà máy Đạm Cà Mau và Nhà máy Xử lý Khí GPP quy mô quốc gia tại Xã Khánh An."
  },
  {
    id: "hl_u_minh_ha",
    kind: "tourism",
    icon: "🌲",
    shortName: "VQG U Minh Hạ",
    name: "Vườn Quốc gia U Minh Hạ & Đài Quan sát Rừng Tràm",
    tag: "DU LỊCH SINH THÁI · XÃ ĐÁ BẠC / U MINH",
    ward: "Xã U Minh",
    lat: 9.24843,
    lng: 104.94706,
    zoom: 13,
    desc: "Rừng tràm nguyên sinh trên đất than bùn độc đáo với đài quan sát cao 24m, trải nghiệm ăn ong lấy mật rừng U Minh và ẩm thực cá lóc nướng trui."
  },
  {
    id: "hl_song_trem",
    kind: "tourism",
    icon: "🐝",
    shortName: "KDL Sông Trẹm",
    name: "Khu Du lịch Sinh thái Sông Trẹm (Rừng U Minh)",
    tag: "DU LỊCH SINH THÁI · XÃ NGUYỄN PHÍCH",
    ward: "Xã Nguyễn Phích",
    lat: 9.3495,
    lng: 105.0028,
    zoom: 14,
    desc: "Điểm du lịch sinh thái rừng tràm, vườn thú bán hoang dã và chèo xuồng trải nghiệm miền sông nước U Minh."
  },
  {
    id: "hl_hon_da_bac",
    kind: "tourism",
    icon: "🏝️",
    shortName: "Hòn Đá Bạc",
    name: "Khu Du lịch & Di tích Quốc gia Hòn Đá Bạc",
    tag: "DANH THẮNG BIỂN TÂY · XÃ ĐÁ BẠC",
    ward: "Xã Đá Bạc",
    lat: 9.17821,
    lng: 104.80196,
    zoom: 15,
    desc: "Cụm 3 đảo đá hoa cương cổ 180 triệu năm nối liền đất liền bằng cầu bê tông, nổi tiếng với Lăng Ông Nam Hải và Di tích Chuyên án CM12."
  },
  {
    id: "hl_song_doc",
    kind: "project",
    icon: "🚢",
    shortName: "Cảng cá Sông Đốc",
    name: "Cảng cá & Đô thị Biển Sông Đốc (Cửa biển Tây)",
    tag: "KINH TẾ BIỂN TRỌNG ĐIỂM · XÃ SÔNG ĐỐC",
    ward: "Xã Sông Đốc",
    lat: 9.0412,
    lng: 104.8282,
    zoom: 15,
    desc: "Trung tâm nghề cá lớn nhất vùng biển Tây Nam Bộ với hàng nghìn tàu cá công suất lớn, lễ hội Nghinh Ông Sông Đốc và cầu Sông Đốc mới."
  },
  {
    id: "hl_dam_thi_tuong",
    kind: "tourism",
    icon: "🌅",
    shortName: "Đầm Thị Tường",
    name: "Đầm Thị Tường – Biển Hồ giữa Đồng bằng",
    tag: "DANH THẮNG TỰ NHIÊN · XÃ PHÚ MỸ",
    ward: "Xã Phú Mỹ",
    lat: 9.00233,
    lng: 104.93112,
    zoom: 13,
    desc: "Đầm phá tự nhiên lớn nhất Đồng bằng sông Cửu Long (diện tích ~700 ha), nổi tiếng với hoàng hôn tuyệt đẹp và nhà chòi nuôi sò huyết, cá bống mú."
  },
  {
    id: "hl_khanh_hoi",
    kind: "project",
    icon: "🌊",
    shortName: "Cửa biển Khánh Hội",
    name: "Cảng cá Khánh Hội & Tuyến Đê biển Tây",
    tag: "HẠ TẦNG VEN BIỂN · XÃ KHÁNH LÂM",
    ward: "Xã Khánh Lâm",
    lat: 9.3135,
    lng: 104.8415,
    zoom: 14,
    desc: "Khu neo đậu tránh trú bão kết hợp cảng cá và hệ thống kè chống sạt lở bờ biển Tây trọng điểm."
  },

  // ---------- KHU VỰC ĐẦM DƠI – CÁI NƯỚC – HÒA TRUNG – GÀNH HÀO ----------
  {
    id: "hl_kcn_hoa_trung",
    kind: "project",
    icon: "🏭",
    shortName: "KCN Hòa Trung",
    name: "Khu Công nghiệp Hòa Trung & Trục QL1A",
    tag: "CÔNG NGHIỆP CHẾ BIẾN · XÃ LƯƠNG THẾ TRÂN",
    ward: "Xã Lương Thế Trân",
    lat: 9.1045,
    lng: 105.1268,
    zoom: 15,
    desc: "Cụm nhà máy chế biến thủy sản xuất khẩu quy mô lớn nằm dọc QL1A và sông Gành Hào."
  },
  {
    id: "hl_san_chim_dam_doi",
    kind: "tourism",
    icon: "🦜",
    shortName: "Sân Chim Ngọc Hiển",
    name: "Khu Bảo tồn Sân Chim Đầm Dơi",
    tag: "DU LỊCH SINH THÁI · XÃ TÂN DUYỆT",
    ward: "Xã Tân Duyệt",
    lat: 8.9692,
    lng: 105.2385,
    zoom: 14,
    desc: "Khu bảo tồn sinh thái rừng ngập mặn và sân chim tự nhiên lâu đời tại vùng Đầm Dơi."
  },
  {
    id: "hl_cau_ganh_hao_bien",
    kind: "project",
    icon: "🌉",
    shortName: "Cầu Gành Hào (Cửa biển)",
    name: "Cầu Gành Hào nối Đầm Dơi – Đông Hải & Cảng cá Gành Hào",
    tag: "CÔNG TRÌNH KẾT NỐI LIÊN VÙNG · XÃ GÀNH HÀO",
    ward: "Xã Gành Hào",
    lat: 9.0352,
    lng: 105.4242,
    zoom: 15,
    desc: "Cây cầu vượt sông Gành Hào có tổng vốn đầu tư hơn 650 tỷ đồng kết nối trực tiếp vùng ven biển Đông giữa hai khu vực Cà Mau – Bạc Liêu."
  },
  {
    id: "hl_dien_gio_dong_hai",
    kind: "project",
    icon: "🌬️",
    shortName: "Điện gió Đông Hải",
    name: "Cụm Nhà máy Điện gió Đông Hải 1 & 2",
    tag: "NĂNG LƯỢNG TÁI TẠO · XÃ ĐÔNG HẢI",
    ward: "Xã Đông Hải",
    lat: 9.0518,
    lng: 105.4685,
    zoom: 13,
    desc: "Tổ hợp điện gió ngoài khơi công suất hàng trăm MW dọc bờ biển Đông Hải, điểm ngắm cảnh tuabin biển cực đẹp."
  },

  // ---------- KHU VỰC PHÍA ĐÔNG (P. BẠC LIÊU, HIỆP THÀNH, VĨNH TRẠCH, GIÁ RAI, HÒA BÌNH, VĨNH LỢI, PHƯỚC LONG) ----------
  {
    id: "hl_quang_truong_bl",
    kind: "tourism",
    icon: "🎸",
    shortName: "Quảng trường Hùng Vương (BL)",
    name: "Quảng trường Hùng Vương & Nhà hát Cao Văn Lầu (3 Nón Lá)",
    tag: "BIỂU TƯỢNG VĂN HÓA · P. BẠC LIÊU",
    ward: "Phường Bạc Liêu",
    lat: 9.2940,
    lng: 105.7249,
    zoom: 16,
    desc: "Quảng trường lớn nhất khu vực phía Đông Tỉnh Cà Mau với biểu tượng cây Đờn Kìm cách điệu và Nhà hát Cao Văn Lầu kiến trúc 3 chiếc nón lá kỷ lục Việt Nam."
  },
  {
    id: "hl_cong_tu_bl",
    kind: "tourism",
    icon: "🏛️",
    shortName: "Nhà Công tử Bạc Liêu",
    name: "Khu Di tích Nhà Công tử Bạc Liêu",
    tag: "DI SẢN KIẾN TRÚC · P. BẠC LIÊU",
    ward: "Phường Bạc Liêu",
    lat: 9.2841,
    lng: 105.7234,
    zoom: 17,
    desc: "Ngôi biệt thự kiến trúc Pháp hơn 100 năm tuổi tại số 13 Điện Biên Phủ, Phường Bạc Liêu, điểm check-in du lịch nổi tiếng bậc nhất miền Tây."
  },
  {
    id: "hl_dh_bac_lieu",
    kind: "project",
    icon: "🎓",
    shortName: "Đại học Bạc Liêu",
    name: "Trường Đại học Bạc Liêu (Cơ sở chính)",
    tag: "GIÁO DỤC ĐẠI HỌC · P. BẠC LIÊU",
    ward: "Phường Bạc Liêu",
    lat: 9.2804,
    lng: 105.7195,
    zoom: 16,
    desc: "Cơ sở đào tạo đại học đa ngành trọng điểm tại khu vực phía Đông Tỉnh Cà Mau trên đường Võ Thị Sáu."
  },
  {
    id: "hl_bvdk_bl",
    kind: "project",
    icon: "🏥",
    shortName: "BV Đa khoa Bạc Liêu",
    name: "Bệnh viện Đa khoa Bạc Liêu (Khu vực phía Đông)",
    tag: "Y TẾ TUYẾN TỈNH · P. BẠC LIÊU",
    ward: "Phường Bạc Liêu",
    lat: 9.2832,
    lng: 105.7168,
    zoom: 16,
    desc: "Bệnh viện đa khoa hạng I quy mô lớn phục vụ chăm sóc sức khỏe toàn khu vực phía Đông tỉnh."
  },
  {
    id: "hl_khu_luu_niem_cvl",
    kind: "tourism",
    icon: "🎶",
    shortName: "Khu Lưu niệm Cao Văn Lầu",
    name: "Khu Lưu niệm Nghệ thuật Đờn ca Tài tử & Nhạc sĩ Cao Văn Lầu",
    tag: "DI SẢN UNESCO · P. BẠC LIÊU",
    ward: "Phường Bạc Liêu",
    lat: 9.2775,
    lng: 105.7169,
    zoom: 17,
    desc: "Không gian tôn vinh cố nhạc sĩ Cao Văn Lầu (tác giả Dạ cổ hoài lang) và Di sản Văn hóa Phi vật thể đại diện của nhân loại – Đờn ca Tài tử Nam Bộ."
  },
  {
    id: "hl_dien_gio_bl",
    kind: "project",
    icon: "🌬️",
    shortName: "Điện gió Bạc Liêu",
    name: "Cánh đồng Điện gió Bạc Liêu (P. Hiệp Thành)",
    tag: "CÔNG TRÌNH NĂNG LƯỢNG & DU LỊCH · P. HIỆP THÀNH",
    ward: "Phường Hiệp Thành",
    lat: 9.22314,
    lng: 105.80328,
    zoom: 14,
    desc: "Nhà máy điện gió ven biển đầu tiên của Việt Nam với 62 trụ tuabin vươn ra biển Đông, vừa là công trình năng lượng sạch vừa là điểm du lịch nổi tiếng."
  },
  {
    id: "hl_me_nam_hai",
    kind: "tourism",
    icon: "🙏",
    shortName: "Quán Âm Phật Đài",
    name: "Quán Âm Phật Đài – Mẹ Nam Hải",
    tag: "DU LỊCH TÂM LINH · P. HIỆP THÀNH",
    ward: "Phường Hiệp Thành",
    lat: 9.20541,
    lng: 105.73705,
    zoom: 16,
    desc: "Trung tâm hành hương tâm linh nổi tiếng ven biển Nhà Mát với tượng Bồ Tát Quán Thế Âm cao 11m uy nghiêm hướng ra biển Đông."
  },
  {
    id: "hl_nha_mat",
    kind: "tourism",
    icon: "🎢",
    shortName: "KDL Nhà Mát",
    name: "Khu Du lịch Nhà Mát & Biển Nhân tạo",
    tag: "GIẢI TRÍ BIỂN · P. HIỆP THÀNH",
    ward: "Phường Hiệp Thành",
    lat: 9.20417,
    lng: 105.74436,
    zoom: 16,
    desc: "Khu vui chơi giải trí ven biển Nhà Mát với công viên nước biển nhân tạo, khu ẩm thực hải sản và cầu ngắm biển."
  },
  {
    id: "hl_vuon_chim_bl",
    kind: "tourism",
    icon: "🌿",
    shortName: "Vườn Chim Bạc Liêu",
    name: "Khu Bảo tồn Thiên nhiên Vườn Chim Bạc Liêu",
    tag: "BẢO TỒN SINH THÁI · P. HIỆP THÀNH",
    ward: "Phường Hiệp Thành",
    lat: 9.24125,
    lng: 105.71609,
    zoom: 15,
    desc: "Khu rừng ngập mặn tự nhiên rộng hơn 380 ha là nơi sinh sống của hơn 100 loài chim, nhiều loài quý hiếm trong Sách đỏ."
  },
  {
    id: "hl_chua_xiem_can",
    kind: "tourism",
    icon: "🛕",
    shortName: "Chùa Xiêm Cán",
    name: "Chùa Xiêm Cán (Kiến trúc Khmer lớn nhất vùng)",
    tag: "DI TÍCH KIẾN TRÚC · P. HIỆP THÀNH",
    ward: "Phường Hiệp Thành",
    lat: 9.2414,
    lng: 105.7924,
    zoom: 16,
    desc: "Ngôi chùa Khmer cổ kính rực rỡ bậc nhất Đồng bằng sông Cửu Long (xây năm 1887) nổi tiếng với chánh điện điêu khắc tinh xảo và vườn nhãn cổ trăm năm."
  },
  {
    id: "hl_chua_ghositaram",
    kind: "tourism",
    icon: "🏯",
    shortName: "Chùa Ghositaram",
    name: "Chùa Ghositaram (Chùa Cù Lao)",
    tag: "KIẾN TRÚC KHMER ĐẸP · XÃ HƯNG HỘI",
    ward: "Xã Hưng Hội",
    lat: 9.3422,
    lng: 105.7648,
    zoom: 16,
    desc: "Ngôi chùa Khmer có chánh điện hoành tráng và hoa văn sắc nét nổi tiếng tại Xã Hưng Hội."
  },
  {
    id: "hl_den_bac_chau_thoi",
    kind: "tourism",
    icon: "⭐",
    shortName: "Đền thờ Bác Hồ Châu Thới",
    name: "Di tích Quốc gia Đền thờ Chủ tịch Hồ Chí Minh",
    tag: "DI TÍCH LỊCH SỬ · XÃ CHÂU THỚI",
    ward: "Xã Châu Thới",
    lat: 9.3548,
    lng: 105.6892,
    zoom: 16,
    desc: "Di tích lịch sử văn hóa cấp quốc gia tại Xã Châu Thới, nơi nhân dân lập đền thờ Bác Hồ ngay trong thời kỳ kháng chiến năm 1972."
  },
  {
    id: "hl_thap_vinh_hung",
    kind: "tourism",
    icon: "🏺",
    shortName: "Tháp cổ Vĩnh Hưng",
    name: "Di tích Khảo cổ Quốc gia Đặc biệt Tháp cổ Vĩnh Hưng",
    tag: "DI TÍCH QUỐC GIA ĐẶC BIỆT · XÃ VĨNH HƯNG",
    ward: "Xã Vĩnh Hưng",
    lat: 9.39202,
    lng: 105.57817,
    zoom: 16,
    desc: "Kiến trúc tháp gạch nguyên vẹn duy nhất của nền văn hóa Óc Eo còn lại tại miền Tây Nam Bộ (niên đại thế kỷ IV–XIII)."
  },
  {
    id: "hl_nha_tho_tac_say",
    kind: "tourism",
    icon: "⛪",
    shortName: "Nhà thờ Tắc Sậy",
    name: "Trung tâm Hành hương Nhà thờ Tắc Sậy (Cha Trương Bửu Diệp)",
    tag: "DU LỊCH TÂM LINH · XÃ PHONG THẠNH",
    ward: "Xã Phong Thạnh",
    lat: 9.22180,
    lng: 105.39743,
    zoom: 16,
    desc: "Điểm hành hương nổi tiếng nằm trên QL1A gần Phường Giá Rai với kiến trúc 3 tầng độc đáo đón hàng triệu lượt khách mỗi năm."
  },
  {
    id: "hl_dien_gio_hoa_binh",
    kind: "project",
    icon: "⚡",
    shortName: "Điện gió Hòa Bình 1 & 5",
    name: "Tổ hợp Nhà máy Điện gió Hòa Bình 1, 2 & 5 (Đường đi bộ trên biển)",
    tag: "CÔNG TRÌNH NĂNG LƯỢNG & CHECK-IN · XÃ HÒA BÌNH",
    ward: "Xã Hòa Bình",
    lat: 9.1735,
    lng: 105.6625,
    zoom: 14,
    desc: "Tổ hợp điện gió lớn kết hợp du lịch sinh thái cầu dẫn xuyên rừng phòng hộ ven biển Hòa Bình – Vĩnh Hậu."
  },
  {
    id: "hl_kcn_tra_kha",
    kind: "project",
    icon: "🏭",
    shortName: "KCN Trà Kha",
    name: "Khu Công nghiệp Trà Kha (Trục QL1A)",
    tag: "KHU CÔNG NGHIỆP · P. VĨNH TRẠCH",
    ward: "Phường Vĩnh Trạch",
    lat: 9.3075,
    lng: 105.7524,
    zoom: 15,
    desc: "Khu công nghiệp tập trung chế biến thủy sản, nông sản và logistics trọng điểm của khu vực phía Đông tỉnh."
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

/**
 * Lấy danh sách Du lịch & Công trình lớn gần một tọa độ / khu vực ngay lập tức (Offline <1ms),
 * luôn sắp xếp Gần -> Xa.
 */
export function getAreaHighlightsOffline(lat, lng, options = {}) {
  const maxRadiusM = options.maxRadiusM || 32000;
  const minCount = options.minCount || 10;
  const maxCount = options.maxCount || 18;
  const unit = options.unit || findMergedUnitAt(lat, lng);
  const unitNorm = unit ? normalizeVi(unit.name) : "";

  const allDb = [...AREA_HIGHLIGHTS_DB, ...MEKONG_HIGHLIGHTS];
  const scored = allDb.map((item) => {
    const distM = haversineM(lat, lng, item.lat, item.lng);
    const sameUnit = Boolean(unitNorm && item.ward && normalizeVi(item.ward).includes(unitNorm.replace(/^(phuong|xa)\s+/, "")));
    return {
      ...item,
      distM,
      sameUnit,
      source: "curated"
    };
  }).sort((a, b) => a.distM - b.distM);

  const withinRadius = scored.filter((x) => x.sameUnit || x.distM <= maxRadiusM);
  if (withinRadius.length >= minCount) return withinRadius.slice(0, maxCount);
  return scored.slice(0, Math.min(maxCount, Math.max(minCount, withinRadius.length)));
}

const osmAreaCache = new Map();

function classifyOsmHighlight(tags) {
  if (!tags) return null;
  const tourism = tags.tourism || "";
  const historic = tags.historic || "";
  const leisure = tags.leisure || "";
  const amenity = tags.amenity || "";
  const power = tags.power || "";
  const aeroway = tags.aeroway || "";
  const manMade = tags.man_made || "";
  const place = tags.place || "";

  if (["attraction", "museum", "viewpoint", "theme_park", "zoo", "artwork", "gallery"].includes(tourism) || historic) {
    return { kind: "tourism", icon: historic ? "🏛️" : tourism === "viewpoint" ? "🌅" : "🏞️", tag: historic ? "DI TÍCH · OSM" : "ĐIỂM DU LỊCH · OSM" };
  }
  if (["nature_reserve", "park", "water_park"].includes(leisure)) {
    return { kind: "tourism", icon: "🌿", tag: "CÔNG VIÊN / SINH THÁI · OSM" };
  }
  if (aeroway === "aerodrome" || power === "plant" || power === "generator" || ["bridge", "lighthouse", "pier", "tower"].includes(manMade)) {
    return { kind: "project", icon: aeroway ? "✈️" : power ? "⚡" : manMade === "bridge" ? "🌉" : "🏗️", tag: "CÔNG TRÌNH HẠ TẦNG · OSM" };
  }
  if (["hospital", "university", "theatre", "arts_centre", "conference_centre", "townhall"].includes(amenity) || leisure === "stadium") {
    return { kind: "project", icon: amenity === "hospital" ? "🏥" : amenity === "university" ? "🎓" : leisure === "stadium" ? "🏟️" : "🏗️", tag: "CÔNG TRÌNH CÔNG CỘNG · OSM" };
  }
  if (place === "island") {
    return { kind: "tourism", icon: "🏝️", tag: "ĐẢO / DANH THẮNG · OSM" };
  }
  return null;
}

/**
 * Quét bổ sung tự động các điểm Du lịch & Công trình lớn từ OpenStreetMap quanh khu vực vừa bấm.
 * Không làm chặn UI; có cache theo lưới ~2.2km.
 */
export async function fetchAreaHighlightsOnline(lat, lng, radiusM = 12000) {
  const cacheKey = `${Math.round(lat * 45)}_${Math.round(lng * 45)}_${radiusM}`;
  if (osmAreaCache.has(cacheKey)) return osmAreaCache.get(cacheKey);

  const query = `[out:json][timeout:8];(
    nwr["tourism"~"^(attraction|museum|viewpoint|theme_park|zoo|gallery)$"]["name"](around:${radiusM},${lat},${lng});
    nwr["historic"]["name"](around:${radiusM},${lat},${lng});
    nwr["leisure"~"^(nature_reserve|park|stadium|water_park)$"]["name"](around:${radiusM},${lat},${lng});
    nwr["aeroway"="aerodrome"]["name"](around:${radiusM},${lat},${lng});
    nwr["power"="plant"]["name"](around:${radiusM},${lat},${lng});
    nwr["amenity"~"^(hospital|university|theatre|arts_centre)$"]["name"](around:${radiusM},${lat},${lng});
  );out center 35;`;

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
      const json = await res.json();
      const out = [];
      for (const el of json.elements || []) {
        const name = el.tags?.["name:vi"] || el.tags?.name;
        if (!name || name.length < 3) continue;
        const pLat = el.lat ?? el.center?.lat;
        const pLng = el.lon ?? el.center?.lon;
        if (!Number.isFinite(pLat) || !Number.isFinite(pLng)) continue;
        const cls = classifyOsmHighlight(el.tags);
        if (!cls) continue;
        const u = findMergedUnitAt(pLat, pLng);
        const mkProv = u ? null : findMekongProvinceAt(pLat, pLng);
        const areaLbl = u ? u.name : mkProv ? mkProv.name : "Miền Tây";
        out.push({
          id: `osm_hl_${el.type}_${el.id}`,
          kind: cls.kind,
          icon: cls.icon,
          shortName: name.length > 26 ? `${name.slice(0, 25)}…` : name,
          name,
          tag: `${cls.tag} · ${areaLbl.toUpperCase()}`,
          ward: areaLbl,
          lat: pLat,
          lng: pLng,
          zoom: 16,
          distM: haversineM(lat, lng, pLat, pLng),
          source: "osm",
          desc: el.tags?.description || el.tags?.["addr:full"] || `Địa điểm/công trình nổi bật tại ${areaLbl} (nguồn OpenStreetMap).`
        });
      }
      osmAreaCache.set(cacheKey, out);
      if (osmAreaCache.size > 24) osmAreaCache.delete(osmAreaCache.keys().next().value);
      return out;
    } catch {
      clearTimeout(tid);
    }
  }
  return [];
}

/**
 * Gộp kết quả Offline + Online OSM, khử trùng theo tọa độ (<240m) hoặc tên chuẩn hóa, giữ thứ tự Gần -> Xa.
 */
export function mergeAreaHighlights(offlineList, onlineList, lat, lng, limit = 24) {
  const merged = [...offlineList];
  for (const item of onlineList || []) {
    const norm = normalizeVi(item.name);
    const dup = merged.some((m) => {
      if (normalizeVi(m.name) === norm) return true;
      if (norm.length >= 6 && (normalizeVi(m.name).includes(norm) || norm.includes(normalizeVi(m.name)))) return true;
      return haversineM(m.lat, m.lng, item.lat, item.lng) < 240;
    });
    if (!dup) {
      merged.push({
        ...item,
        distM: haversineM(lat, lng, item.lat, item.lng)
      });
    }
  }
  return merged.sort((a, b) => a.distM - b.distM).slice(0, limit);
}
