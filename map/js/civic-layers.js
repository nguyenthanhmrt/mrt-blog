export const CIVIC_GROUPS = [
  {
    id: "police",
    name: "Công an & PCCC",
    short: "Công an",
    icon: "🚔",
    color: "#2563eb",
    osmFilter: '["amenity"~"^(police|fire_station)$"]'
  },
  {
    id: "ubnd",
    name: "UBND & Hành chính công",
    short: "UBND",
    icon: "🏛️",
    color: "#dc2626",
    osmFilter: '["amenity"="townhall"]'
  },
  {
    id: "justice",
    name: "Tòa án, VKS & Sở ngành",
    short: "Tòa án/Sở",
    icon: "⚖️",
    color: "#7c3aed",
    osmFilter: '["amenity"="courthouse"]'
  },
  {
    id: "health",
    name: "Bệnh viện & Y tế",
    short: "Y tế",
    icon: "🏥",
    color: "#ec4899",
    osmFilter: '["amenity"~"^(hospital|clinic)$"]'
  },
  {
    id: "edu",
    name: "Trường học trọng điểm",
    short: "Trường học",
    icon: "🎓",
    color: "#d97706",
    osmFilter: '["amenity"~"^(school|college|university)$"]'
  },
  {
    id: "utility",
    name: "Thuế, Điện lực, Bưu điện",
    short: "Thuế/Tiện ích",
    icon: "⚡",
    color: "#059669",
    osmFilter: '["amenity"~"^(post_office|bank)$"]'
  }
];

export function getCivicGroup(id) {
  return CIVIC_GROUPS.find((g) => g.id === id) || CIVIC_GROUPS[0];
}

/* Danh sách trụ sở cơ quan hành chính & công cộng Tỉnh Cà Mau SAU SÁP NHẬP 01/07/2025
 * Nguồn chính thống: Cổng TTĐT Tỉnh Cà Mau (camau.gov.vn), Công an tỉnh Cà Mau, NQ 1655/NQ-UBTVQH15.
 * Bỏ cấp huyện; toàn tỉnh gồm 09 phường (An Xuyên, Tân Thành, Lý Văn Lâm, Hòa Thành, Bạc Liêu, Vĩnh Trạch, Hiệp Thành, Giá Rai, Láng Tròn) & 55 xã.
 */
export const CAMAU_CIVIC_PLACES = [
  /* ----- CÔNG AN TỈNH & CÔNG AN 09 PHƯỜNG MỚI (SAU 01/07/2025) ----- */
  {
    id: "civ_catinh",
    groupId: "police",
    name: "Công an Tỉnh Cà Mau (Trụ sở chính)",
    address: "47 Bùi Thị Trường, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831217",
    hotline: "113",
    lat: 9.18115,
    lng: 105.15365,
    desc: "Trụ sở chính Công an Tỉnh Cà Mau sau sáp nhập 01/07/2025 — quản lý an ninh trật tự, xuất nhập cảnh và hành chính cấp tỉnh."
  },
  {
    id: "civ_catinh_cs2",
    groupId: "police",
    name: "Công an Tỉnh Cà Mau (Cơ sở Bạc Liêu)",
    address: "Khu hành chính Phường Bạc Liêu, Tỉnh Cà Mau",
    phone: "113",
    hotline: "113",
    lat: 9.29521,
    lng: 105.72948,
    desc: "Điểm tiếp nhận thủ tục hành chính (CSGT, QLHC, XNC…) của Công an Tỉnh Cà Mau tại khu vực phía Đông (Bạc Liêu cũ)."
  },
  {
    id: "civ_pccc",
    groupId: "police",
    name: "Phòng Cảnh sát PCCC & CNCH Tỉnh Cà Mau",
    address: "Trần Hưng Đạo, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "114",
    hotline: "114",
    lat: 9.1839,
    lng: 105.1632,
    desc: "Lực lượng Phòng cháy chữa cháy và Cứu nạn cứu hộ Tỉnh Cà Mau — Đường dây nóng khẩn cấp 114."
  },
  {
    id: "civ_csgt",
    groupId: "police",
    name: "Phòng Cảnh sát Giao thông (PC08)",
    address: "Quốc lộ 1A, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831115",
    hotline: "113",
    lat: 9.1904,
    lng: 105.1798,
    desc: "Trụ sở Phòng CSGT Công an tỉnh — đăng ký xe, xử lý vi phạm và bảo đảm trật tự giao thông toàn tỉnh."
  },
  {
    id: "civ_bv_ca",
    groupId: "police",
    name: "Bệnh viện Công an Tỉnh Cà Mau",
    address: "Bùi Thị Trường, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831217",
    lat: 9.18153,
    lng: 105.15315,
    desc: "Cơ sở y tế trực thuộc Công an Tỉnh Cà Mau tại Phường Tân Thành."
  },
  {
    id: "civ_ca_anxuyen",
    groupId: "police",
    name: "Công an Phường An Xuyên",
    address: "Số 09, Đường số 2, Phường An Xuyên, Tỉnh Cà Mau (CA P.2 cũ)",
    phone: "02903831107",
    hotline: "113",
    lat: 9.17992,
    lng: 105.1474,
    desc: "Trụ sở Công an Phường An Xuyên sau sáp nhập (phụ trách địa bàn P.1, P.2, P.9, P.Tân Xuyên & xã An Xuyên cũ). Trực ban 24/7."
  },
  {
    id: "civ_ca_tanthanh",
    groupId: "police",
    name: "Công an Phường Tân Thành",
    address: "Số 17, KĐT Happy Home, Khóm 2, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903696588",
    hotline: "113",
    lat: 9.1928,
    lng: 105.1762,
    desc: "Trụ sở Công an Phường Tân Thành sau sáp nhập (phụ trách P.5, Tân Thành & phần P.6, P.7, Định Bình, Tắc Vân cũ)."
  },
  {
    id: "civ_ca_lyvanlam",
    groupId: "police",
    name: "Công an Phường Lý Văn Lâm",
    address: "Đường Nguyễn Tất Thành, Phường Lý Văn Lâm, Tỉnh Cà Mau (CA P.8 cũ)",
    phone: "02903831050",
    hotline: "113",
    lat: 9.1665,
    lng: 105.1449,
    desc: "Trụ sở Công an Phường Lý Văn Lâm sau sáp nhập (phụ trách P.8, xã Lý Văn Lâm & phần xã Lợi An cũ)."
  },
  {
    id: "civ_ca_hoathanh",
    groupId: "police",
    name: "Công an Phường Hòa Thành",
    address: "Khóm Cái Nai, Phường Hòa Thành, Tỉnh Cà Mau (CA xã Hòa Tân cũ)",
    phone: "02903675113",
    hotline: "113",
    lat: 9.1274,
    lng: 105.2043,
    desc: "Trụ sở Công an Phường Hòa Thành sau sáp nhập (phụ trách xã Hòa Tân, Hòa Thành & phần P.6, P.7, Định Bình, Tắc Vân cũ)."
  },
  {
    id: "civ_ca_baclieu",
    groupId: "police",
    name: "Công an Phường Bạc Liêu",
    address: "Số 01 Hòa Bình, Phường Bạc Liêu, Tỉnh Cà Mau",
    phone: "02913932118",
    hotline: "113",
    lat: 9.2882,
    lng: 105.7244,
    desc: "Trụ sở Công an Phường Bạc Liêu (CA P.1 TP. Bạc Liêu cũ) trực thuộc Công an Tỉnh Cà Mau."
  },
  {
    id: "civ_ca_vinhtrach",
    groupId: "police",
    name: "Công an Phường Vĩnh Trạch",
    address: "Khóm Công Điền, Phường Vĩnh Trạch, Tỉnh Cà Mau",
    phone: "02913821094",
    hotline: "113",
    lat: 9.2981,
    lng: 105.7815,
    desc: "Trụ sở Công an Phường Vĩnh Trạch (CA xã Vĩnh Trạch cũ), Tỉnh Cà Mau."
  },
  {
    id: "civ_ca_hiepthanh",
    groupId: "police",
    name: "Công an Phường Hiệp Thành",
    address: "Khóm Giồng Nhãn, Phường Hiệp Thành, Tỉnh Cà Mau",
    phone: "02913836021",
    hotline: "113",
    lat: 9.2432,
    lng: 105.7664,
    desc: "Trụ sở Công an Phường Hiệp Thành, phụ trách địa bàn ven biển phía Đông Tỉnh Cà Mau."
  },
  {
    id: "civ_ca_giarai",
    groupId: "police",
    name: "Công an Phường Giá Rai",
    address: "Số 007 Quốc lộ 1A, Khóm 1, Phường Giá Rai, Tỉnh Cà Mau",
    phone: "02913850201",
    hotline: "113",
    lat: 9.2377,
    lng: 105.4562,
    desc: "Trụ sở Công an Phường Giá Rai trên trục Quốc lộ 1A, Tỉnh Cà Mau."
  },
  {
    id: "civ_ca_langtron",
    groupId: "police",
    name: "Công an Phường Láng Tròn",
    address: "Khóm 2, Phường Láng Tròn, Tỉnh Cà Mau",
    phone: "02913852731",
    hotline: "113",
    lat: 9.2968,
    lng: 105.4726,
    desc: "Trụ sở Công an Phường Láng Tròn, Tỉnh Cà Mau."
  },

  /* ----- UBND TỈNH, TTPVHCC & UBND 09 PHƯỜNG MỚI (SAU 01/07/2025) ----- */
  {
    id: "civ_ubnd_tinh",
    groupId: "ubnd",
    name: "UBND Tỉnh Cà Mau",
    address: "Số 02 Hùng Vương, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831352",
    lat: 9.17608,
    lng: 105.15187,
    desc: "Trụ sở UBND & Văn phòng UBND Tỉnh Cà Mau (hợp nhất Cà Mau & Bạc Liêu từ 01/07/2025). Cổng TTĐT: camau.gov.vn."
  },
  {
    id: "civ_tthcc_1",
    groupId: "ubnd",
    name: "Trung tâm PVHCC Tỉnh Cà Mau (Điểm 1)",
    address: "Tầng 1–2 Tòa nhà Viettel, 298 Trần Hưng Đạo, P. Tân Thành",
    phone: "02903818181",
    lat: 9.1819,
    lng: 105.1612,
    desc: "Trụ sở chính Bộ phận Một cửa cấp tỉnh tiếp nhận và trả kết quả TTHC tại trung tâm Cà Mau."
  },
  {
    id: "civ_tthcc_2",
    groupId: "ubnd",
    name: "Trung tâm PVHCC Tỉnh Cà Mau (Điểm 2 – Bạc Liêu)",
    address: "Đường Nguyễn Văn Linh, Khóm 10, Phường Bạc Liêu, Tỉnh Cà Mau",
    phone: "02913822222",
    lat: 9.31149,
    lng: 105.72851,
    desc: "Điểm tiếp nhận số 2 của Trung tâm Phục vụ Hành chính công Tỉnh Cà Mau phục vụ người dân khu vực Bạc Liêu cũ."
  },
  {
    id: "civ_ubnd_anxuyen",
    groupId: "ubnd",
    name: "UBND & TTPVHCC Phường An Xuyên",
    address: "Số 07, Đường số 2, Khóm 4, Phường An Xuyên, Tỉnh Cà Mau",
    phone: "02903832281",
    lat: 9.17957,
    lng: 105.14765,
    desc: "Trụ sở HĐND, UBND & Trung tâm Phục vụ Hành chính công Phường An Xuyên (gộp P.1, P.2, P.9, Tân Xuyên & xã An Xuyên cũ). Web: anxuyen.camau.gov.vn."
  },
  {
    id: "civ_ubnd_tanthanh",
    groupId: "ubnd",
    name: "UBND & TTPVHCC Phường Tân Thành",
    address: "Đường số 17, KĐT Happy Home, Khóm 2, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903696587",
    lat: 9.1932,
    lng: 105.1768,
    desc: "Trụ sở UBND & Trung tâm PVHCC Phường Tân Thành (gộp P.5, Tân Thành & phần P.6, P.7, Định Bình, Tắc Vân cũ). Web: tanthanh.camau.gov.vn."
  },
  {
    id: "civ_ubnd_lyvanlam",
    groupId: "ubnd",
    name: "UBND & TTPVHCC Phường Lý Văn Lâm",
    address: "Số 01 Nguyễn Tất Thành, Khóm 1, Phường Lý Văn Lâm, Tỉnh Cà Mau",
    phone: "02903818123",
    lat: 9.1660,
    lng: 105.1446,
    desc: "Trụ sở UBND & Trung tâm PVHCC Phường Lý Văn Lâm (khu vực P.8 cũ, gộp P.8, xã Lý Văn Lâm & phần Lợi An)."
  },
  {
    id: "civ_ubnd_hoathanh",
    groupId: "ubnd",
    name: "UBND & TTPVHCC Phường Hòa Thành",
    address: "Khóm Cái Nai, Phường Hòa Thành, Tỉnh Cà Mau (xã Hòa Tân cũ)",
    phone: "02903675009",
    lat: 9.1279,
    lng: 105.2048,
    desc: "Trụ sở UBND & Trung tâm PVHCC Phường Hòa Thành (gộp Hòa Tân, Hòa Thành & phần P.6, P.7, Định Bình, Tắc Vân cũ). Web: hoathanh.camau.gov.vn."
  },
  {
    id: "civ_ubnd_baclieu",
    groupId: "ubnd",
    name: "UBND Phường Bạc Liêu",
    address: "Số 12 Trần Phú, Phường Bạc Liêu, Tỉnh Cà Mau",
    lat: 9.28625,
    lng: 105.72375,
    desc: "Trụ sở UBND Phường Bạc Liêu (đơn vị cấp phường đông dân nhất Tỉnh Cà Mau mới sau sáp nhập)."
  },
  {
    id: "civ_ubnd_vinhtrach",
    groupId: "ubnd",
    name: "UBND Phường Vĩnh Trạch",
    address: "Số 355 QL91B, Khóm Công Điền, Phường Vĩnh Trạch, Tỉnh Cà Mau",
    lat: 9.2974,
    lng: 105.7808,
    desc: "Trụ sở UBND Phường Vĩnh Trạch, Tỉnh Cà Mau. Web: vinhtrach.camau.gov.vn."
  },
  {
    id: "civ_ubnd_hiepthanh",
    groupId: "ubnd",
    name: "UBND Phường Hiệp Thành",
    address: "Đường Giồng Nhãn – Gò Cát, Khóm Giồng Nhãn, P. Hiệp Thành",
    lat: 9.2426,
    lng: 105.7658,
    desc: "Trụ sở UBND Phường Hiệp Thành, vùng ven biển phía Đông Tỉnh Cà Mau."
  },
  {
    id: "civ_ubnd_giarai",
    groupId: "ubnd",
    name: "UBND Phường Giá Rai",
    address: "Khóm 1, Phường Giá Rai, Tỉnh Cà Mau",
    lat: 9.2385,
    lng: 105.4555,
    desc: "Trụ sở UBND Phường Giá Rai (khu vực trung tâm TX. Giá Rai cũ), Tỉnh Cà Mau."
  },
  {
    id: "civ_ubnd_langtron",
    groupId: "ubnd",
    name: "UBND Phường Láng Tròn",
    address: "Khóm 2, Phường Láng Tròn, Tỉnh Cà Mau",
    lat: 9.2962,
    lng: 105.4718,
    desc: "Trụ sở UBND Phường Láng Tròn, Tỉnh Cà Mau."
  },
  {
    id: "civ_ubnd_datmui",
    groupId: "ubnd",
    name: "UBND Xã Đất Mũi",
    address: "Trung tâm Xã Đất Mũi, Tỉnh Cà Mau",
    lat: 8.60075,
    lng: 104.75787,
    desc: "Trụ sở UBND Xã Đất Mũi (đơn vị cấp xã có diện tích lớn nhất Tỉnh Cà Mau mới)."
  },
  {
    id: "civ_ubnd_damdoi",
    groupId: "ubnd",
    name: "UBND Xã Đầm Dơi",
    address: "Khu trung tâm Xã Đầm Dơi (TT. Đầm Dơi cũ), Tỉnh Cà Mau",
    lat: 8.99228,
    lng: 105.19757,
    desc: "Trụ sở UBND Xã Đầm Dơi sau sáp nhập TT. Đầm Dơi, Tân Duyệt, Tân Dân & phần Tạ An Khương."
  },
  {
    id: "civ_ubnd_namcan",
    groupId: "ubnd",
    name: "UBND Xã Năm Căn",
    address: "Trung tâm Xã Năm Căn (TT. Năm Căn cũ), Tỉnh Cà Mau",
    lat: 8.75984,
    lng: 104.99413,
    desc: "Trụ sở UBND Xã Năm Căn (gộp xã Hàng Vịnh & phần TT. Năm Căn, Hàm Rồng cũ)."
  },
  {
    id: "civ_ubnd_songdoc",
    groupId: "ubnd",
    name: "UBND Xã Sông Đốc",
    address: "Trung tâm Xã Sông Đốc (TT. Sông Đốc cũ), Tỉnh Cà Mau",
    lat: 9.03802,
    lng: 104.82227,
    desc: "Trụ sở UBND Xã Sông Đốc (gồm TT. Sông Đốc, cụm đảo Hòn Chuối & phần xã Phong Điền cũ)."
  },
  {
    id: "civ_ubnd_cainuoc",
    groupId: "ubnd",
    name: "UBND Xã Cái Nước",
    address: "Trung tâm Xã Cái Nước (TT. Cái Nước cũ), Tỉnh Cà Mau",
    lat: 8.93946,
    lng: 105.01611,
    desc: "Trụ sở UBND Xã Cái Nước, trung tâm khu vực giữa QL1A đi Năm Căn."
  },
  {
    id: "civ_ubnd_thoibinh",
    groupId: "ubnd",
    name: "UBND Xã Thới Bình",
    address: "Trung tâm Xã Thới Bình, Tỉnh Cà Mau",
    lat: 9.34807,
    lng: 105.11184,
    desc: "Trụ sở UBND Xã Thới Bình (gộp TT. Thới Bình & xã Thới Bình cũ)."
  },
  {
    id: "civ_ubnd_tvt",
    groupId: "ubnd",
    name: "UBND Xã Trần Văn Thời",
    address: "Trung tâm Xã Trần Văn Thời, Tỉnh Cà Mau",
    lat: 9.0858,
    lng: 104.94944,
    desc: "Trụ sở UBND Xã Trần Văn Thời sau sắp xếp 2025."
  },
  {
    id: "civ_ubnd_uminh",
    groupId: "ubnd",
    name: "UBND Xã U Minh",
    address: "Trung tâm Xã U Minh, Tỉnh Cà Mau",
    lat: 9.44455,
    lng: 104.88956,
    desc: "Trụ sở UBND Xã U Minh (gộp Khánh Tiến, Khánh Hòa & phần Khánh Thuận, Khánh Lâm cũ)."
  },
  {
    id: "civ_ubnd_phuoclong",
    groupId: "ubnd",
    name: "UBND Xã Phước Long",
    address: "Trung tâm Xã Phước Long, Tỉnh Cà Mau",
    lat: 9.4365,
    lng: 105.46382,
    desc: "Trụ sở UBND Xã Phước Long (gộp TT. Phước Long & xã Vĩnh Phú Đông cũ)."
  },
  {
    id: "civ_ubnd_hongdan",
    groupId: "ubnd",
    name: "UBND Xã Hồng Dân",
    address: "Trung tâm Xã Hồng Dân (TT. Ngan Dừa cũ), Tỉnh Cà Mau",
    lat: 9.5378,
    lng: 105.44569,
    desc: "Trụ sở UBND Xã Hồng Dân (gộp TT. Ngan Dừa, xã Lộc Ninh & Ninh Hòa cũ)."
  },
  {
    id: "civ_ubnd_ganhhao",
    groupId: "ubnd",
    name: "UBND Xã Gành Hào",
    address: "Trung tâm Xã Gành Hào (TT. Gành Hào cũ), Tỉnh Cà Mau",
    lat: 9.08301,
    lng: 105.43721,
    desc: "Trụ sở UBND Xã Gành Hào cửa biển Đông (gộp TT. Gành Hào & xã Long Điền Tây cũ)."
  },
  {
    id: "civ_ubnd_hoabinh",
    groupId: "ubnd",
    name: "UBND Xã Hòa Bình",
    address: "Trung tâm Xã Hòa Bình (TT. Hòa Bình cũ), Tỉnh Cà Mau",
    lat: 9.2707,
    lng: 105.62775,
    desc: "Trụ sở UBND Xã Hòa Bình trên trục QL1A nối Bạc Liêu – Giá Rai."
  },

  /* ----- TÒA ÁN, VIỆN KIỂM SÁT, KHO BẠC & SỞ NGÀNH (SAU SÁP NHẬP 2025) ----- */
  {
    id: "civ_toaan",
    groupId: "justice",
    name: "Tòa án Nhân dân Tỉnh Cà Mau",
    address: "301 Tôn Đức Thắng, Khóm 8, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831482",
    lat: 9.18397,
    lng: 105.15911,
    desc: "Trụ sở TAND Tỉnh Cà Mau hợp nhất (quản lý hệ thống 09 Tòa án nhân dân khu vực trên địa bàn tỉnh mới)."
  },
  {
    id: "civ_vks",
    groupId: "justice",
    name: "Viện Kiểm sát Nhân dân Tỉnh Cà Mau",
    address: "114 Phan Ngọc Hiển, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831325",
    lat: 9.17554,
    lng: 105.15659,
    desc: "Trụ sở VKSND Tỉnh Cà Mau sau sáp nhập."
  },
  {
    id: "civ_khobac",
    groupId: "justice",
    name: "Kho bạc Nhà nước (PGD Cà Mau)",
    address: "122–124 Phan Ngọc Hiển, Phường Tân Thành, Tỉnh Cà Mau",
    lat: 9.1762,
    lng: 105.1561,
    desc: "Trụ sở giao dịch Kho bạc Nhà nước khu vực tại Phường Tân Thành, Tỉnh Cà Mau."
  },
  {
    id: "civ_so_nnmt",
    groupId: "justice",
    name: "Sở Nông nghiệp & Môi trường (CS1)",
    address: "77 Ngô Quyền, Phường An Xuyên, Tỉnh Cà Mau",
    lat: 9.17832,
    lng: 105.14797,
    desc: "Cơ sở 1 Sở Nông nghiệp và Môi trường Tỉnh Cà Mau (sắp xếp tại trụ sở UBND TP. Cà Mau cũ; CS2 tại 08 Nguyễn Tất Thành, P. Bạc Liêu)."
  },
  {
    id: "civ_so_tc",
    groupId: "justice",
    name: "Sở Tài chính Tỉnh Cà Mau (CS1)",
    address: "120 Phan Ngọc Hiển, Phường Tân Thành, Tỉnh Cà Mau",
    lat: 9.1759,
    lng: 105.1563,
    desc: "Cơ sở 1 Sở Tài chính Tỉnh Cà Mau sau hợp nhất (CS2 đặt tại số 05 Nguyễn Tất Thành, Phường Bạc Liêu)."
  },
  {
    id: "civ_so_xd",
    groupId: "justice",
    name: "Sở Xây dựng Tỉnh Cà Mau",
    address: "265–269 Trần Hưng Đạo, Phường Tân Thành, Tỉnh Cà Mau",
    lat: 9.1806,
    lng: 105.1592,
    desc: "Trụ sở chính Sở Xây dựng Tỉnh Cà Mau sau hợp nhất Sở Xây dựng & Sở GTVT."
  },
  {
    id: "civ_so_vhttdl",
    groupId: "justice",
    name: "Sở Văn hóa, Thể thao & Du lịch (CS1)",
    address: "01 Huyền Trân Công Chúa, Phường Tân Thành, Tỉnh Cà Mau",
    lat: 9.18616,
    lng: 105.1681,
    desc: "Cơ sở 1 Sở VHTTDL Tỉnh Cà Mau (CS2 tại 09 Nguyễn Tất Thành, Phường Bạc Liêu)."
  },

  /* ----- BỆNH VIỆN & Y TẾ TUYẾN TỈNH ----- */
  {
    id: "civ_bvdk",
    groupId: "health",
    name: "Bệnh viện Đa khoa Tỉnh Cà Mau",
    address: "16 Hải Thượng Lãn Ông, P. Hòa Thành (P.6 cũ), Tỉnh Cà Mau",
    phone: "02903831015",
    hotline: "115",
    lat: 9.17113,
    lng: 105.16078,
    desc: "Bệnh viện Đa khoa tuyến tỉnh trọng điểm — Cấp cứu 24/7."
  },
  {
    id: "civ_bvsannhi",
    groupId: "health",
    name: "Bệnh viện Sản – Nhi Cà Mau",
    address: "85 Lý Thường Kiệt, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903567567",
    lat: 9.17444,
    lng: 105.1551,
    desc: "Bệnh viện chuyên khoa Sản và Nhi tuyến tỉnh Cà Mau."
  },
  {
    id: "civ_bvhoanmy",
    groupId: "health",
    name: "Bệnh viện Đa khoa Hoàn Mỹ Minh Hải",
    address: "09 Lạc Long Quân, Khóm 2, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903575859",
    lat: 9.1745,
    lng: 105.1512,
    desc: "Bệnh viện đa khoa tư nhân quy mô lớn tại Phường Tân Thành."
  },
  {
    id: "civ_bvmedic",
    groupId: "health",
    name: "Bệnh viện Đa khoa MEDIC Cà Mau",
    address: "320 Trần Hưng Đạo, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903826060",
    lat: 9.18889,
    lng: 105.17175,
    desc: "Bệnh viện Đa khoa MEDIC Cà Mau gần KĐT Happy Home, Phường Tân Thành."
  },
  {
    id: "civ_bvkhuvuc",
    groupId: "health",
    name: "Bệnh viện Đa khoa Khu vực Cà Mau",
    address: "Đường Lý Thái Tôn, Phường An Xuyên, Tỉnh Cà Mau",
    lat: 9.1805,
    lng: 105.14559,
    desc: "Cơ sở khám chữa bệnh tại Phường An Xuyên, Tỉnh Cà Mau."
  },
  {
    id: "civ_bvdk_bl",
    groupId: "health",
    name: "Bệnh viện Đa khoa Bạc Liêu",
    address: "06 Nguyễn Huệ, Phường Bạc Liêu, Tỉnh Cà Mau",
    phone: "02913822974",
    hotline: "115",
    lat: 9.28346,
    lng: 105.7196,
    desc: "Bệnh viện đa khoa quy mô lớn phục vụ khu vực phía Đông (Phường Bạc Liêu) của Tỉnh Cà Mau mới."
  },

  /* ----- TRƯỜNG HỌC TRỌNG ĐIỂM ----- */
  {
    id: "civ_pnh",
    groupId: "edu",
    name: "THPT Chuyên Phan Ngọc Hiển",
    address: "Đường Nguyễn Cư Trinh, Phường An Xuyên, Tỉnh Cà Mau",
    lat: 9.19627,
    lng: 105.13299,
    desc: "Trường Trung học phổ thông chuyên trọng điểm của Tỉnh Cà Mau."
  },
  {
    id: "civ_cdcm",
    groupId: "edu",
    name: "Trường Cao đẳng Cà Mau",
    address: "126 Đường 3 Tháng 2, Phường Tân Thành, Tỉnh Cà Mau",
    lat: 9.18128,
    lng: 105.16439,
    desc: "Cơ sở đào tạo cao đẳng trọng điểm tại Phường Tân Thành, Tỉnh Cà Mau."
  },
  {
    id: "civ_thhv",
    groupId: "edu",
    name: "Trường Tiểu học Hùng Vương",
    address: "Đường Hùng Vương, Phường Tân Thành, Tỉnh Cà Mau",
    lat: 9.18141,
    lng: 105.15449,
    desc: "Trường tiểu học trung tâm tại Phường Tân Thành."
  },

  /* ----- THUẾ TỈNH, ĐIỆN LỰC, BƯU ĐIỆN ----- */
  {
    id: "civ_thue",
    groupId: "utility",
    name: "Thuế Tỉnh Cà Mau (Trụ sở chính)",
    address: "292 Trần Hưng Đạo, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831490",
    lat: 9.1814,
    lng: 105.1604,
    desc: "Trụ sở Thuế Tỉnh Cà Mau theo mô hình mới 2025 (quản lý 08 Thuế cơ sở toàn tỉnh) — kê khai, mã số thuế & hóa đơn điện tử."
  },
  {
    id: "civ_buudien",
    groupId: "utility",
    name: "Bưu điện Tỉnh Cà Mau",
    address: "03 Lưu Tấn Tài, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "02903831400",
    lat: 9.1766,
    lng: 105.1511,
    desc: "Bưu điện trung tâm Tỉnh Cà Mau — chuyển phát, bưu chính công ích và dịch vụ hành chính."
  },
  {
    id: "civ_dienluc",
    groupId: "utility",
    name: "Công ty Điện lực Cà Mau",
    address: "Trần Hưng Đạo, Phường Tân Thành, Tỉnh Cà Mau",
    phone: "19001006",
    lat: 9.1825,
    lng: 105.1605,
    desc: "Tổng đài CSKH Điện lực miền Nam 19001006 — giao dịch cấp điện và báo sự cố."
  }
];

/* Quét bổ sung các cơ quan (Công an, UBND, Y tế, Trường học...) từ OpenStreetMap quanh vùng đang xem */
export async function fetchOsmCivicExtras(center, activeGroupIds, radiusMeters = 4500) {
  const groups = CIVIC_GROUPS.filter((g) => activeGroupIds.includes(g.id));
  if (!groups.length) return [];

  const clauses = groups
    .map((g) => `nwr${g.osmFilter}(around:${radiusMeters},${center.lat.toFixed(5)},${center.lng.toFixed(5)});`)
    .join("");
  const query = `[out:json][timeout:12];(${clauses});out center 60;`;

  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter"
  ];

  let elements = null;
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        method: "POST",
        body: `data=${encodeURIComponent(query)}`,
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      });
      if (res.ok) {
        elements = (await res.json()).elements || [];
        break;
      }
    } catch {}
  }
  if (!elements) return null;

  return elements
    .map((el) => {
      const lat = el.lat ?? el.center?.lat;
      const lng = el.lon ?? el.center?.lon;
      if (typeof lat !== "number" || typeof lng !== "number") return null;
      const t = el.tags || {};
      const name = t.name || t["name:vi"];
      if (!name) return null;
      const am = t.amenity || "";
      let groupId = "ubnd";
      if (am === "police" || am === "fire_station") groupId = "police";
      else if (am === "townhall") groupId = "ubnd";
      else if (am === "courthouse") groupId = "justice";
      else if (am === "hospital" || am === "clinic") groupId = "health";
      else if (["school", "college", "university"].includes(am)) groupId = "edu";
      else if (am === "post_office" || am === "bank") groupId = "utility";

      const addr = [t["addr:housenumber"], t["addr:street"], t["addr:suburb"]].filter(Boolean).join(" ");
      return {
        id: `civ_osm_${el.id}`,
        groupId,
        name,
        address: addr || "Dữ liệu OpenStreetMap 2025",
        phone: t.phone || t["contact:phone"] || "",
        lat,
        lng,
        desc: addr ? `Địa chỉ: ${addr} (Quét bổ sung từ OpenStreetMap).` : "Cơ quan / công trình công cộng quét trực tiếp từ OpenStreetMap.",
        isOsmExtra: true
      };
    })
    .filter(Boolean);
}
