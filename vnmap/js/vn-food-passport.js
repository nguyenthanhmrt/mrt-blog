/* ============================================================================
   GÓI 3 — ẨM THỰC 34 TỈNH/THÀNH (68 ĐẶC SẢN), HỘ CHIẾU XUYÊN VIỆT 34 TỈNH,
   TRÌNH TỰ TẠO TOUR XUYÊN VIỆT & MÃ QR THUẦN JS (ZERO DEPENDENCY)
   ============================================================================ */

import { VN_PROVINCES_34, normalizeVi } from "./vn-provinces.js";
import { haversineM } from "./vn-services.js";

export const VN_FOOD_CATS = [
  { id: "all", icon: "🍽️", label: "Tất cả (68)" },
  { id: "noodle", icon: "🍜", label: "Phở & Bún" },
  { id: "seafood", icon: "🦀", label: "Hải sản" },
  { id: "grill", icon: "🔥", label: "Nướng & Thịt" },
  { id: "rice", icon: "🍛", label: "Cơm & Bánh" },
  { id: "sweet", icon: "☕", label: "Quà & Chè" }
];

/* 68 Đặc sản nổi tiếng phủ trọn 34/34 Tỉnh/Thành mới 2026 (2 món đặc trưng/tỉnh) */
export const VN_FOOD_34 = [
  // MIỀN BẮC (15 tỉnh × 2 = 30 món)
  { id: "f_hn_1", prov: "ha-noi", reg: "bac", cat: "noodle", icon: "🍜", dish: "Phở Bò Gia Truyền Hà Nội", place: "Phố cổ Hoàn Kiếm, Hà Nội", lat: 21.0334, lng: 105.8495, price: "50k – 75k", desc: "Nước dùng ninh xương bò trong vắt thơm quế hồi, bánh phở mềm mượt ăn kèm quẩy giòn." },
  { id: "f_hn_2", prov: "ha-noi", reg: "bac", cat: "grill", icon: "🔥", dish: "Bún Chả & Chả Cá Lã Vọng", place: "Phố Hàng Mành – Chả Cá, Hà Nội", lat: 21.0352, lng: 105.8476, price: "55k – 150k", desc: "Thịt nướng than hoa thơm lừng chấm nước mắm đu đủ chua ngọt chuẩn vị Thủ đô." },
  { id: "f_hp_1", prov: "hai-phong", reg: "bac", cat: "noodle", icon: "🦀", dish: "Bánh Đa Cua Hải Phòng", place: "Phường Hồng Bàng, TP. Hải Phòng", lat: 20.8588, lng: 106.6815, price: "40k – 65k", desc: "Sợi bánh đa đỏ dai mềm ngập gạch cua đồng, chả lá lốt, tôm nõn và rau muống chần." },
  { id: "f_hp_2", prov: "hai-phong", reg: "bac", cat: "sweet", icon: "🍮", dish: "Bánh Đậu Xanh Hải Dương & Bánh Mì Cay", place: "Hải Dương – Hải Phòng", lat: 20.9373, lng: 106.3145, price: "25k – 80k", desc: "Bánh đậu xanh tan mịn thơm dịu trà mạn cùng bánh mì que chấm chí chương cay xè." },
  { id: "f_qn_1", prov: "quang-ninh", reg: "bac", cat: "seafood", icon: "🦑", dish: "Chả Mực Giã Tay Hạ Long", place: "Chợ Hạ Long I, Quảng Ninh", lat: 20.9518, lng: 107.0792, price: "420k – 550k/kg", desc: "Mực nang tươi vịnh Hạ Long giã tay giữ độ giòn sần sật, chiên vàng ruộm ăn với xôi trắng." },
  { id: "f_qn_2", prov: "quang-ninh", reg: "bac", cat: "seafood", icon: "🦪", dish: "Sá Sùng Quan Lạn & Ngán Nướng", place: "Vân Đồn – Hạ Long, Quảng Ninh", lat: 21.0695, lng: 107.4492, price: "180k – 350k", desc: "Hải sản quý vùng biển đảo Vân Đồn – vị ngọt umami tự nhiên lừng danh đất Mỏ." },
  { id: "f_bn_1", prov: "bac-ninh", reg: "bac", cat: "rice", icon: "🥟", dish: "Bánh Phu Thê Đình Bảng & Bánh Khúc", place: "Từ Sơn, Tỉnh Bắc Ninh", lat: 21.1128, lng: 105.9592, price: "30k – 60k", desc: "Bánh su sê dẻo trong nhân đậu xanh dừa nạo gói lá dong — đặc sản Kinh Bắc." },
  { id: "f_bn_2", prov: "bac-ninh", reg: "bac", cat: "sweet", icon: "🍒", dish: "Vải Thiều Lục Ngạn & Mì Chũ", place: "Bắc Giang – Lục Ngạn (Bắc Ninh mới)", lat: 21.3755, lng: 106.5642, price: "40k – 90k", desc: "Vải thiều chín mọng vỏ mỏng hạt nhỏ và sợi mì gạo Chũ dai thơm nổi tiếng cả nước." },
  { id: "f_hy_1", prov: "hung-yen", reg: "bac", cat: "sweet", icon: "🍈", dish: "Nhãn Lồng Phố Hiến & Tương Bần", place: "Phố Hiến, Tỉnh Hưng Yên", lat: 20.6464, lng: 106.0511, price: "45k – 95k", desc: "Nhãn lồng cùi dày giòn ngọt tiến vua và tương bần sánh vàng đậm đà hương quê." },
  { id: "f_hy_2", prov: "hung-yen", reg: "bac", cat: "noodle", icon: "🐟", dish: "Canh Cá Quỳnh Côi & Bánh Cáy Làng Nguyễn", place: "Thái Bình (Hưng Yên mới)", lat: 20.4463, lng: 106.3366, price: "35k – 65k", desc: "Bát canh cá rô đồng chiên giòn đậm vị gừng cùng bánh cáy gấc giòn bùi uống trà xanh." },
  { id: "f_nb_1", prov: "ninh-binh", reg: "bac", cat: "grill", icon: "🍖", dish: "Cơm Cháy Dê Núi Hoa Lư", place: "Hoa Lư – Tràng An, Ninh Bình", lat: 20.2506, lng: 105.9745, price: "180k – 320k", desc: "Dê thả núi đá vôi thịt săn chắc tái chanh, nướng tảng ăn kèm cơm cháy giòn rụm." },
  { id: "f_nb_2", prov: "ninh-binh", reg: "bac", cat: "noodle", icon: "🍜", dish: "Phở Bò Nam Định & Bánh Cuốn Phủ Lý", place: "Nam Định – Phủ Lý (Ninh Bình mới)", lat: 20.4388, lng: 106.1621, price: "40k – 55k", desc: "Cái nôi phở bò nước dùng ngọt đậm mắm ngon và bánh cuốn chả nướng Phủ Lý trứ danh." },
  { id: "f_pt_1", prov: "phu-tho", reg: "bac", cat: "grill", icon: "🥩", dish: "Thịt Chua Thanh Sơn & Cá Lăng Sông Đà", place: "Việt Trì, Tỉnh Phú Thọ", lat: 21.3227, lng: 105.4019, price: "120k – 280k", desc: "Thịt lợn mán ủ thính ngô lên men cuốn lá sung cùng cá lăng nướng riềng mẻ đất Tổ." },
  { id: "f_pt_2", prov: "phu-tho", reg: "bac", cat: "rice", icon: "🎍", dish: "Cơm Lam Hòa Bình & Su Su Tam Đảo", place: "Hòa Bình – Tam Đảo (Phú Thọ mới)", lat: 20.8172, lng: 105.3376, price: "50k – 160k", desc: "Gạo nếp nương nướng ống tre thơm dẻo chấm muối vừng và ngọn su su xào tỏi xanh mướt." },
  { id: "f_tn_1", prov: "thai-nguyen", reg: "bac", cat: "sweet", icon: "🍵", dish: "Trà Đinh Tân Cương & Bánh Chưng Bờ Đậu", place: "Tân Cương, Tỉnh Thái Nguyên", lat: 21.5672, lng: 105.7585, price: "150k – 450k", desc: "Đệ nhất danh trà tiền chát hậu ngọt nước xanh vàng óng ả vùng đồi chè Tân Cương." },
  { id: "f_tn_2", prov: "thai-nguyen", reg: "bac", cat: "grill", icon: "🐟", dish: "Cá Nướng Hồ Ba Bể & Tôm Chua", place: "Ba Bể (Thái Nguyên mới)", lat: 22.4162, lng: 105.6168, price: "120k – 220k", desc: "Cá mương suối kẹp que tre nướng than hồng giòn tan giữa lòng hồ trên núi Ba Bể." },
  { id: "f_tq_1", prov: "tuyen-quang", reg: "bac", cat: "noodle", icon: "🍲", dish: "Thắng Cố Đồng Văn & Cháo Ấu Tẩu", place: "Đồng Văn – Hà Giang (Tuyên Quang mới)", lat: 23.2775, lng: 105.3632, price: "50k – 180k", desc: "Cháo củ ấu tẩu béo bùi ăn đêm vùng cao nguyên đá và bánh tam giác mạch nướng." },
  { id: "f_tq_2", prov: "tuyen-quang", reg: "bac", cat: "rice", icon: "🥟", dish: "Bánh Gai Chiêm Hóa & Vịt Bầu Lâm Bình", place: "Tuyên Quang", lat: 21.8233, lng: 105.2142, price: "40k – 180k", desc: "Bánh gai đen bóng dẻo mịn nhân đỗ dừa và thịt vịt bầu suối ngọt chắc đậm hương núi." },
  { id: "f_lc_1", prov: "lao-cai", reg: "bac", cat: "grill", icon: "🍲", dish: "Lẩu Cá Hồi & Thắng Cố Sa Pa", place: "Thị xã Sa Pa, Tỉnh Lào Cai", lat: 22.3364, lng: 103.8438, price: "250k – 450k", desc: "Cá hồi, cá tầm nuôi nước lạnh Hoàng Liên Sơn ăn lẩu chua cay giữa sương mù Sa Pa." },
  { id: "f_lc_2", prov: "lao-cai", reg: "bac", cat: "rice", icon: "🌾", dish: "Cốm Tú Lệ & Xôi Ngũ Sắc Mù Cang Chải", place: "Yên Bái – Mù Cang Chải (Lào Cai mới)", lat: 21.7512, lng: 104.2815, price: "80k – 160k", desc: "Hạt nếp Tan Tú Lệ xanh ngọc dẻo thơm ngạt ngào mùa lúa chín ruộng bậc thang." },
  { id: "f_cb_1", prov: "cao-bang", reg: "bac", cat: "noodle", icon: "🍜", dish: "Phở Chua & Vịt Quay 7 Vị Cao Bằng", place: "Phường Thục Phán, Cao Bằng", lat: 22.6657, lng: 106.2579, price: "45k – 180k", desc: "Phở trộn sốt chua ngọt, khoai tầu chiên giòn, ba chỉ quay và vịt quay lá mắc mật." },
  { id: "f_cb_2", prov: "cao-bang", reg: "bac", cat: "rice", icon: "🌰", dish: "Hạt Dẻ Trùng Khánh & Bánh Cuốn Canh Xương", place: "Trùng Khánh, Cao Bằng", lat: 22.8336, lng: 106.5262, price: "35k – 120k", desc: "Bánh cuốn trứng tráng mỏng chan nước xương hầm nóng hổi và hạt dẻ bùi thơm." },
  { id: "f_ls_1", prov: "lang-son", reg: "bac", cat: "grill", icon: "🦆", dish: "Vịt Quay Lạng Sơn & Khâu Nhục", place: "TP. Lạng Sơn, Tỉnh Lạng Sơn", lat: 21.8537, lng: 106.7615, price: "150k – 280k", desc: "Vịt quay da giòn màu cánh gián nhồi lá mắc mật chấm nước sốt đậm đà xứ Lạng." },
  { id: "f_ls_2", prov: "lang-son", reg: "bac", cat: "noodle", icon: "🍜", dish: "Phở Chua Lạng Sơn & Bánh Cuốn Trứng", place: "Đồng Đăng – Lạng Sơn", lat: 21.8495, lng: 106.7592, price: "40k – 55k", desc: "Hòa quyện vị béo bùi của lạc rang, xá xíu, dưa góp và nước sốt sánh đặc." },
  { id: "f_lch_1", prov: "lai-chau", reg: "bac", cat: "grill", icon: "🐟", dish: "Pa Pỉnh Tộp (Cá Suối Nướng Gập)", place: "Tân Phong, Tỉnh Lai Châu", lat: 22.3964, lng: 103.4582, price: "160k – 260k", desc: "Cá suối tẩm mắc khén, hạt dổi, rau thơm gập đôi nướng than thơm lừng núi rừng Tây Bắc." },
  { id: "f_lch_2", prov: "lai-chau", reg: "bac", cat: "grill", icon: "🍖", dish: "Lợn Cắp Nách & Xôi Tím Lai Châu", place: "Sìn Hồ, Tỉnh Lai Châu", lat: 22.3622, lng: 103.2495, price: "150k – 280k", desc: "Thịt lợn bản da giòn ngọt thịt ăn kèm xôi nếp nương tím nhuộm từ lá khẩu cắm." },
  { id: "f_db_1", prov: "dien-bien", reg: "bac", cat: "grill", icon: "🥩", dish: "Thịt Trâu Gác Bếp & Gà Nướng Mắc Khén", place: "Điện Biên Phủ, Tỉnh Điện Biên", lat: 21.3860, lng: 103.0230, price: "220k – 650k", desc: "Thịt trâu bản hun khói bếp củi tẩm ớt rừng mắc khén chấm chẳm chéo chuẩn vị Thái." },
  { id: "f_db_2", prov: "dien-bien", reg: "bac", cat: "rice", icon: "🌾", dish: "Xôi Nếp Nương Điện Biên & Cá Bống Vùi Tro", place: "Mường Thanh, Điện Biên", lat: 21.3895, lng: 103.0155, price: "60k – 140k", desc: "Gạo nếp cánh đồng Mường Thanh hạt mẩy dẻo thơm ăn mãi không ngán." },
  { id: "f_sl_1", prov: "son-la", reg: "bac", cat: "grill", icon: "🥩", dish: "Bê Chao Mộc Châu & Cá Hồi Suối", place: "Cao nguyên Mộc Châu, Sơn La", lat: 20.8465, lng: 104.6425, price: "160k – 280k", desc: "Thịt bê sữa chao dầu nóng ngoài giòn trong mềm ngọt chấm tương gừng nóng hổi." },
  { id: "f_sl_2", prov: "son-la", reg: "bac", cat: "sweet", icon: "🥛", dish: "Sữa Tươi & Nậm Pịa Tây Bắc", place: "Mộc Châu – Sơn La", lat: 21.3256, lng: 103.9188, price: "25k – 120k", desc: "Sữa bò tươi cao nguyên, bánh sữa thơm ngậy cùng mận hậu giòn ngọt đầu mùa." },

  // MIỀN TRUNG & TÂY NGUYÊN (11 tỉnh × 2 = 22 món)
  { id: "f_th_1", prov: "thanh-hoa", reg: "trung", cat: "grill", icon: "🥓", dish: "Nem Chua Thanh Hóa & Chả Tôm", place: "Phường Hạc Thành, Thanh Hóa", lat: 19.8067, lng: 105.7852, price: "35k – 60k", desc: "Nem chua hồng au giòn bì thơm tỏi ớt lá đinh lăng chấm tương ớt cay nồng." },
  { id: "f_th_2", prov: "thanh-hoa", reg: "trung", cat: "seafood", icon: "🦐", dish: "Hải Sản Biển Sầm Sơn & Bánh Cuốn", place: "Biển Sầm Sơn, Thanh Hóa", lat: 19.7422, lng: 105.9045, price: "160k – 350k", desc: "Ghẹ, bề bề, mực trứng tươi rói vừa đánh bắt tại bãi biển Sầm Sơn." },
  { id: "f_na_1", prov: "nghe-an", reg: "trung", cat: "noodle", icon: "🍜", dish: "Cháo Lươn & Súp Lươn Xứ Nghệ", place: "Phường Trường Vinh, Nghệ An", lat: 18.6734, lng: 105.6922, price: "40k – 60k", desc: "Lươn đồng xào nghệ hành tăm cay thơm nồng ăn với bánh mướt mềm hoặc bánh mì." },
  { id: "f_na_2", prov: "nghe-an", reg: "trung", cat: "seafood", icon: "🦑", dish: "Mực Nháy Nướng Biển Cửa Lò", place: "Biển Cửa Lò, Nghệ An", lat: 18.8045, lng: 105.7212, price: "180k – 320k", desc: "Mực tươi vừa vớt từ thúng câu đèn hấp gừng hoặc nướng mọi giòn ngọt khó quên." },
  { id: "f_ht_1", prov: "ha-tinh", reg: "trung", cat: "sweet", icon: "🍬", dish: "Kẹo Cu Đơ Hà Tĩnh & Chè Xanh", place: "Phường Thành Sen, Hà Tĩnh", lat: 18.3428, lng: 105.9057, price: "45k – 80k", desc: "Mật mía gừng cay nấu lạc rang giòn kẹp giữa hai lớp bánh tráng vừng uống nước chè xanh." },
  { id: "f_ht_2", prov: "ha-tinh", reg: "trung", cat: "seafood", icon: "🦀", dish: "Mực Nhảy Vũng Áng & Gỏi Cá Đục", place: "Vũng Áng – Thiên Cầm, Hà Tĩnh", lat: 18.1172, lng: 106.3822, price: "180k – 340k", desc: "Đặc sản biển miền Trung với mực tươi rói trong veo và gỏi cá đục cuốn lá sung." },
  { id: "f_qt_1", prov: "quang-tri", reg: "trung", cat: "noodle", icon: "🍜", dish: "Cháo Canh Cá Lóc & Bánh Khoái", place: "Đồng Hới – Đông Hà (Quảng Trị mới)", lat: 17.4689, lng: 106.6223, price: "35k – 55k", desc: "Sợi bột lọc dẻo ngọt nước cá lóc đồng ăn kèm ram giòn và rau cải xanh thái mịn." },
  { id: "f_qt_2", prov: "quang-tri", reg: "trung", cat: "grill", icon: "🍗", dish: "Gà Nướng Chấm Muối Cheo Phong Nha", place: "Phong Nha (Quảng Trị mới)", lat: 17.5906, lng: 106.2835, price: "180k – 300k", desc: "Gà thả đồi nướng giòn ăn cùng xôi gấc và chén muối cheo lá chanh cay thơm nức." },
  { id: "f_hue_1", prov: "hue", reg: "trung", cat: "noodle", icon: "🍜", dish: "Bún Bò Huế Chuẩn Vị Cố Đô", place: "Phường Thuận Hóa, TP. Huế", lat: 16.4637, lng: 107.5909, price: "40k – 65k", desc: "Nước dùng thơm sả ruốc Huế đậm đà, chả cua béo ngọt, giò heo mềm và ớt sa tế cay nồng." },
  { id: "f_hue_2", prov: "hue", reg: "trung", cat: "rice", icon: "🥟", dish: "Cơm Hến & Bánh Bèo Nậm Lọc Huế", place: "Cồn Hến – Đại Nội, TP. Huế", lat: 16.4728, lng: 107.6025, price: "20k – 45k", desc: "Cơm hến cay xè tóp mỡ đậu phộng cùng bộ bánh Huế thanh tao và chè bột lọc heo quay." },
  { id: "f_dn_1", prov: "da-nang", reg: "trung", cat: "noodle", icon: "🍜", dish: "Mì Quảng Tôm Thịt & Cao Lầu Hội An", place: "Hải Châu – Phố cổ Hội An (Đà Nẵng mới)", lat: 15.8801, lng: 108.3380, price: "40k – 65k", desc: "Sợi mì vàng nghệ chan ít nước nhân đậm đà, bánh tráng nướng giòn và cao lầu phố Hội." },
  { id: "f_dn_2", prov: "da-nang", reg: "trung", cat: "grill", icon: "🥓", dish: "Bánh Tráng Cuốn Thịt Heo Hai Đầu Da", place: "Phường Hải Châu, TP. Đà Nẵng", lat: 16.0678, lng: 108.2208, price: "85k – 140k", desc: "Thịt heo luộc hai đầu da béo dẻo cuốn rau sống Trà Quế chấm mắm nêm dứa thơm lừng." },
  { id: "f_qng_1", prov: "quang-ngai", reg: "trung", cat: "noodle", icon: "🍜", dish: "Don Quảng Ngãi & Tỏi Cô Đơn Lý Sơn", place: "Quảng Ngãi – Đặc khu Lý Sơn", lat: 15.1214, lng: 108.8044, price: "25k – 120k", desc: "Bát don sông Trà ngọt thanh bẻ bánh tráng gạo nướng cùng gỏi tỏi non đảo Lý Sơn." },
  { id: "f_qng_2", prov: "quang-ngai", reg: "trung", cat: "grill", icon: "🍗", dish: "Gà Nướng Cơm Lam Măng Đen & Gỏi Lá", place: "Măng Đen – Kon Tum (Quảng Ngãi mới)", lat: 14.5935, lng: 108.2932, price: "160k – 280k", desc: "Gỏi hơn 40 loại lá rừng Tây Nguyên chấm hèm rượu và gà nướng tiêu rừng Măng Đen." },
  { id: "f_gl_1", prov: "gia-lai", reg: "trung", cat: "noodle", icon: "🍜", dish: "Phở Khô Hai Tô Pleiku", place: "Phường Pleiku, Tỉnh Gia Lai", lat: 13.9833, lng: 108.0000, price: "45k – 65k", desc: "Một tô sợi phở trộn tương đen thịt bằm hành phi, một tô nước dùng xương bò nóng hổi." },
  { id: "f_gl_2", prov: "gia-lai", reg: "trung", cat: "rice", icon: "🥞", dish: "Bánh Xèo Tôm Nhảy & Bún Chả Cá Quy Nhơn", place: "Quy Nhơn (Gia Lai mới)", lat: 13.7829, lng: 109.2196, price: "35k – 70k", desc: "Tôm đất tươi ngọt đỏ au đổ bánh xèo giòn rụm và bún chả cá biển Quy Nhơn thơm lừng." },
  { id: "f_dl_1", prov: "dak-lak", reg: "trung", cat: "noodle", icon: "🍜", dish: "Bún Đỏ & Cà Phê Phin Buôn Ma Thuột", place: "Buôn Ma Thuột, Tỉnh Đắk Lắk", lat: 12.6667, lng: 108.0500, price: "30k – 55k", desc: "Sợi bún to nhuộm màu điều đỏ rực riêu cua trứng cút cùng ly cà phê Robusta nguyên bản." },
  { id: "f_dl_2", prov: "dak-lak", reg: "trung", cat: "seafood", icon: "🐟", dish: "Mắt Cá Ngừ Đại Dương & Sò Huyết Ô Loan", place: "Tuy Hòa (Đắk Lắk mới)", lat: 13.0955, lng: 109.3209, price: "60k – 180k", desc: "Mắt cá ngừ hầm thuốc bắc nóng hổi béo ngậy và sò huyết đầm Ô Loan nướng mỡ hành." },
  { id: "f_kh_1", prov: "khanh-hoa", reg: "trung", cat: "grill", icon: "🥓", dish: "Nem Nướng Ninh Hòa & Bún Sứa Nha Trang", place: "Phường Nha Trang, Khánh Hòa", lat: 12.2388, lng: 109.1967, price: "45k – 85k", desc: "Nem nướng than thơm cuốn bánh tráng giòn chấm sốt tương gạo nếp sánh mịn." },
  { id: "f_kh_2", prov: "khanh-hoa", reg: "trung", cat: "rice", icon: "🥞", dish: "Bánh Căn Phan Rang & Thịt Cừu Nướng", place: "Phan Rang (Khánh Hòa mới)", lat: 11.5752, lng: 108.9890, price: "40k – 180k", desc: "Bánh căn đổ khuôn đất hải sản chấm mắm nêm xoài băm và nho tươi nắng gió Ninh Thuận." },
  { id: "f_ld_1", prov: "lam-dong", reg: "trung", cat: "grill", icon: "🍲", dish: "Lẩu Gà Lá É & Bánh Tráng Nướng Đà Lạt", place: "Đà Lạt, Tỉnh Lâm Đồng", lat: 11.9404, lng: 108.4583, price: "40k – 280k", desc: "Nồi lẩu gà măng tươi thơm nồng lá é the mát giữa tiết trời se lạnh xứ ngàn hoa." },
  { id: "f_ld_2", prov: "lam-dong", reg: "trung", cat: "seafood", icon: "🦞", dish: "Cua Huỳnh Đế Phú Quý & Lẩu Thả Phan Thiết", place: "Phan Thiết – Đặc khu Phú Quý (Lâm Đồng mới)", lat: 10.9289, lng: 108.1021, price: "180k – 650k", desc: "Lẩu thả cá mai xếp cánh hoa độc đáo Mũi Né và cua huỳnh đế tươi ngon đảo Phú Quý." },

  // MIỀN NAM (8 tỉnh × 2 = 16 món)
  { id: "f_dni_1", prov: "dong-nai", reg: "nam", cat: "rice", icon: "🍗", dish: "Gà Hấp Bưởi Tân Triều & Xôi Chiên Phồng", place: "Biên Hòa, Tỉnh Đồng Nai", lat: 10.9574, lng: 106.8427, price: "150k – 280k", desc: "Gỏi bưởi Tân Triều ngọt thanh trộn tôm thịt và xôi chiên phồng giòn rụm vàng ươm." },
  { id: "f_dni_2", prov: "dong-nai", reg: "nam", cat: "sweet", icon: "🥜", dish: "Hạt Điều Rang Muối Bình Phước & Đọt Mây", place: "Đồng Xoài (Đồng Nai mới)", lat: 11.5352, lng: 106.8992, price: "120k – 240k", desc: "Thủ phủ hạt điều rang củi giòn béo bậc nhất Việt Nam và lá nhíp xào thịt rừng." },
  { id: "f_hcm_1", prov: "tp-hcm", reg: "nam", cat: "rice", icon: "🍛", dish: "Cơm Tấm Sườn Bì Chả Sài Gòn", place: "Phường Sài Gòn, TP. Hồ Chí Minh", lat: 10.7725, lng: 106.6980, price: "45k – 85k", desc: "Sườn cốt lết nướng mật ong cháy cạnh, bì thính, chả trứng và nước mắm kẹo đồ chua." },
  { id: "f_hcm_2", prov: "tp-hcm", reg: "nam", cat: "rice", icon: "🥞", dish: "Bánh Khọt Vũng Tàu & Gỏi Gà Măng Cụt Lái Thiêu", place: "Vũng Tàu – Bình Dương (TP.HCM mới)", lat: 10.3460, lng: 107.0843, price: "55k – 220k", desc: "Bánh khọt tôm tươi giòn tan rắc bột tôm phố biển và gỏi gà măng cụt xanh trứ danh." },
  { id: "f_tnin_1", prov: "tay-ninh", reg: "nam", cat: "rice", icon: "🌯", dish: "Bánh Tráng Phơi Sương & Bò Tơ Tây Ninh", place: "Trảng Bàng – Tân Ninh, Tây Ninh", lat: 11.3352, lng: 106.1099, price: "90k – 220k", desc: "Bánh tráng dẻo phơi sương cuốn thịt luộc hơn 20 loại rau rừng và muối tôm Tây Ninh." },
  { id: "f_tnin_2", prov: "tay-ninh", reg: "nam", cat: "noodle", icon: "🍲", dish: "Lẩu Mắm & Gạo Nàng Thơm Chợ Đào Long An", place: "Long An (Tây Ninh mới)", lat: 10.5359, lng: 106.4136, price: "120k – 240k", desc: "Lạp xưởng tươi Cần Đước thơm tiêu rượu mai quế lộ và canh chua cá chốt đậm vị quê." },
  { id: "f_dt_1", prov: "dong-thap", reg: "nam", cat: "noodle", icon: "🍜", dish: "Hủ Tiếu Mỹ Tho & Hủ Tiếu Sa Đéc", place: "Mỹ Tho – Sa Đéc (Đồng Tháp mới)", lat: 10.3600, lng: 106.3600, price: "40k – 65k", desc: "Hai thương hiệu hủ tiếu lừng danh Miền Tây với sợi dai trong, nước lèo xương tôm khô ngọt thanh." },
  { id: "f_dt_2", prov: "dong-thap", reg: "nam", cat: "grill", icon: "🪷", dish: "Cá Lóc Nướng Lá Sen & Nem Lai Vung", place: "Cao Lãnh – Tháp Mười, Đồng Tháp", lat: 10.4592, lng: 105.6325, price: "140k – 240k", desc: "Cá lóc đồng nướng trui cuốn lá sen non Đồng Tháp Mười và nem chua Lai Vung đỏ hồng." },
  { id: "f_vl_1", prov: "vinh-long", reg: "nam", cat: "grill", icon: "🐟", dish: "Cá Tai Tượng Chiên Xù & Cơm Dừa Bến Tre", place: "Vĩnh Long – Bến Tre (Vĩnh Long mới)", lat: 10.2433, lng: 106.3755, price: "140k – 260k", desc: "Cá tai tượng vảy giòn rụm cuốn bánh tráng chấm mắm me và kẹo dừa sáp thơm béo." },
  { id: "f_vl_2", prov: "vinh-long", reg: "nam", cat: "noodle", icon: "🍜", dish: "Bún Nước Lèo & Dừa Sáp Cầu Kè Trà Vinh", place: "Trà Vinh (Vĩnh Long mới)", lat: 9.9347, lng: 106.3452, price: "40k – 150k", desc: "Bún nước lèo mắm bò hóc đậm bản sắc Khmer cùng dừa sáp dẻo quánh béo ngậy." },
  { id: "f_ag_1", prov: "an-giang", reg: "nam", cat: "noodle", icon: "🍜", dish: "Bún Cá Châu Đốc & Bò Bảy Món Núi Sam", place: "Châu Đốc – Long Xuyên, An Giang", lat: 10.7011, lng: 105.1119, price: "40k – 180k", desc: "Nước dùng thơm ngải bún nghệ vàng, cá lóc chắc ngọt ăn với bông điên điển mùa nước nổi." },
  { id: "f_ag_2", prov: "an-giang", reg: "nam", cat: "seafood", icon: "🐟", dish: "Bún Quậy & Gỏi Cá Trích Phú Quốc", place: "Đặc khu Phú Quốc (An Giang mới)", lat: 10.2195, lng: 103.9592, price: "55k – 160k", desc: "Chả tôm mực tươi quết tại tô chấm muối tiêu chanh tắc tự pha và gỏi cá trích cuốn dừa." },
  { id: "f_ct_1", prov: "can-tho", reg: "nam", cat: "noodle", icon: "🍲", dish: "Lẩu Mắm Cần Thơ & Hủ Tiếu Chợ Nổi Cái Răng", place: "Ninh Kiều – Cái Răng, TP. Cần Thơ", lat: 10.0046, lng: 105.7462, price: "40k – 280k", desc: "Thưởng thức tô hủ tiếu bồng bềnh trên ghe sáng sớm và nồi lẩu mắm hơn 20 loại rau đồng." },
  { id: "f_ct_2", prov: "can-tho", reg: "nam", cat: "sweet", icon: "🥮", dish: "Bánh Pía Sóc Trăng & Cá Thát Lát Hậu Giang", place: "Sóc Trăng – Vị Thanh (Cần Thơ mới)", lat: 9.6025, lng: 105.9739, price: "60k – 160k", desc: "Bánh pía sầu riêng trứng muối ngàn lớp thơm nức cùng chả cá thát lát dai ngọt." },
  { id: "f_cm_1", prov: "ca-mau", reg: "nam", cat: "seafood", icon: "🦀", dish: "Cua Biển Năm Căn & Cá Thòi Lòi Đất Mũi", place: "Năm Căn – Đất Mũi, Tỉnh Cà Mau", lat: 8.7605, lng: 105.0042, price: "250k – 650k", desc: "Cua biển gạch son chắc ngọt bậc nhất Việt Nam và cá thòi lòi nướng muối ớt Cực Nam." },
  { id: "f_cm_2", prov: "ca-mau", reg: "nam", cat: "noodle", icon: "🍜", dish: "Bánh Tằm Cay Cà Mau & Bánh Xèo Bạc Liêu", place: "Tân Thành – Bạc Liêu (Cà Mau mới)", lat: 9.1794, lng: 105.1468, price: "35k – 65k", desc: "Bánh tằm chan cà ri cay đậm đà cùng bánh xèo Giồng Nhãn giòn rụm cuốn rau rừng." }
];

export const VN_FOOD_PHOTOS = {
  "f_hn_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Ph%E1%BB%9F_b%C3%B2%2C_C%E1%BA%A7u_Gi%E1%BA%A5y%2C_H%C3%A0_N%E1%BB%99i.jpg/960px-Ph%E1%BB%9F_b%C3%B2%2C_C%E1%BA%A7u_Gi%E1%BA%A5y%2C_H%C3%A0_N%E1%BB%99i.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hn_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/B%C3%BAn_ch%E1%BA%A3_Th%E1%BB%A5y_Khu%C3%AA.jpg/960px-B%C3%BAn_ch%E1%BA%A3_Th%E1%BB%A5y_Khu%C3%AA.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hp_1": "https://upload.wikimedia.org/wikipedia/commons/8/81/BANH_DA_CUA_1.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_hp_2": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Banh-Dau-Xanh.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_qn_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Ch%E1%BA%A3_m%E1%BB%B1c.jpg/960px-Ch%E1%BA%A3_m%E1%BB%B1c.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_qn_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Sipuncula.jpg/960px-Sipuncula.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_bn_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Phu_The_Cake.jpg/960px-Phu_The_Cake.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_bn_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Litchi_chinensis_fruits.JPG/960px-Litchi_chinensis_fruits.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hy_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Longan_tree_at_Pine_Island_Nursery.jpg/960px-Longan_tree_at_Pine_Island_Nursery.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hy_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/B%C3%A1nh_c%C3%A1y.JPG/960px-B%C3%A1nh_c%C3%A1y.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_nb_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/C%C6%A1m_ch%C3%A1y_kho_qu%E1%BA%B9t_t%E1%BA%A1i_B%C3%ADch_La_Th%C3%B4n-%C4%90%C3%B4ng_H%C3%A0_%281%29.jpg/960px-C%C6%A1m_ch%C3%A1y_kho_qu%E1%BA%B9t_t%E1%BA%A1i_B%C3%ADch_La_Th%C3%B4n-%C4%90%C3%B4ng_H%C3%A0_%281%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_nb_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Banh_cuon.jpg/960px-Banh_cuon.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_pt_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Mystu_plani_080519_9414_ckoep.jpg/960px-Mystu_plani_080519_9414_ckoep.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_pt_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Paung_din.JPG/960px-Paung_din.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_tn_1": "https://upload.wikimedia.org/wikipedia/commons/3/36/Green_tea_3_appearances.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_tn_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Khu_%E1%BA%A9m_th%E1%BB%B1c_B%E1%BA%BFn_Ngh%C3%A9_ng13th8n2023_%28c%C3%A1_n%C6%B0%E1%BB%9Bng_T%C3%A2y_B%E1%BA%AFc_Pa_t%E1%BB%89nh_t%E1%BB%99p%29_%287%29.jpg/960px-Khu_%E1%BA%A9m_th%E1%BB%B1c_B%E1%BA%BFn_Ngh%C3%A9_ng13th8n2023_%28c%C3%A1_n%C6%B0%E1%BB%9Bng_T%C3%A2y_B%E1%BA%AFc_Pa_t%E1%BB%89nh_t%E1%BB%99p%29_%287%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_tq_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Th%E1%BA%AFng_c%E1%BB%91.jpg/960px-Th%E1%BA%AFng_c%E1%BB%91.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_tq_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Banh_gai_Tu_Tru_-_a_Vietnamese_traditional_dumpling_%282%29.JPG/960px-Banh_gai_Tu_Tru_-_a_Vietnamese_traditional_dumpling_%282%29.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_lc_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Salmon_leaping_at_Willamette_Falls.jpg/960px-Salmon_leaping_at_Willamette_Falls.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_lc_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/C%E1%BB%91m_M%E1%BB%85_Tr%C3%AC_-_NKS.jpg/960px-C%E1%BB%91m_M%E1%BB%85_Tr%C3%AC_-_NKS.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_cb_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/And_%2824559569447%29.jpg/960px-And_%2824559569447%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_cb_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Ch%C3%A2taignier_120807_1.jpg/960px-Ch%C3%A2taignier_120807_1.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ls_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Knyuk.jpg/960px-Knyuk.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ls_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Banh_cuon.jpg/960px-Banh_cuon.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_lch_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Khu_%E1%BA%A9m_th%E1%BB%B1c_B%E1%BA%BFn_Ngh%C3%A9_ng13th8n2023_%28c%C3%A1_n%C6%B0%E1%BB%9Bng_T%C3%A2y_B%E1%BA%AFc_Pa_t%E1%BB%89nh_t%E1%BB%99p%29_%287%29.jpg/960px-Khu_%E1%BA%A9m_th%E1%BB%B1c_B%E1%BA%BFn_Ngh%C3%A9_ng13th8n2023_%28c%C3%A1_n%C6%B0%E1%BB%9Bng_T%C3%A2y_B%E1%BA%AFc_Pa_t%E1%BB%89nh_t%E1%BB%99p%29_%287%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_lch_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/X%C3%B4i_%C4%91%E1%BB%97_xanh.jpg/960px-X%C3%B4i_%C4%91%E1%BB%97_xanh.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_db_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/L%E1%BB%85_h%E1%BB%99i_%E1%BA%A9m_th%E1%BB%B1c_C%E1%BB%ADa_Vi%E1%BB%87t_th4n2023_%C4%91%E1%BA%B7c_s%E1%BA%A3n_T%C3%A2y_B%E1%BA%AFc%2C_th%E1%BB%8Bt_tr%C3%A2u_g%C3%A1c_b%E1%BA%BFp_m%E1%BA%AFc_kh%C3%A9n_%284%29.jpg/960px-L%E1%BB%85_h%E1%BB%99i_%E1%BA%A9m_th%E1%BB%B1c_C%E1%BB%ADa_Vi%E1%BB%87t_th4n2023_%C4%91%E1%BA%B7c_s%E1%BA%A3n_T%C3%A2y_B%E1%BA%AFc%2C_th%E1%BB%8Bt_tr%C3%A2u_g%C3%A1c_b%E1%BA%BFp_m%E1%BA%AFc_kh%C3%A9n_%284%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_db_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/X%C3%B4i_%C4%91%E1%BB%97_xanh.jpg/960px-X%C3%B4i_%C4%91%E1%BB%97_xanh.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_sl_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Salmon_leaping_at_Willamette_Falls.jpg/960px-Salmon_leaping_at_Willamette_Falls.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_sl_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Plums.jpg/960px-Plums.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_th_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Fermented_pork_wrapped_in_leaves.jpg/960px-Fermented_pork_wrapped_in_leaves.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_th_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Portunus_pelagicus_male.jpg/960px-Portunus_pelagicus_male.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_na_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Vietnamese_chao.JPG/960px-Vietnamese_chao.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_na_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Loligo_vulgaris.jpg/960px-Loligo_vulgaris.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ht_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/KeoCudo.JPG/960px-KeoCudo.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ht_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Loligo_vulgaris.jpg/960px-Loligo_vulgaris.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_qt_1": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Banh-Canh-Noodle-Soup.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_qt_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Chicken_BBQ.jpg/960px-Chicken_BBQ.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hue_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Bun-Bo-Hue-from-Huong-Giang-2011.jpg/960px-Bun-Bo-Hue-from-Huong-Giang-2011.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hue_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/H%E1%BA%BFn_tr%E1%BB%99n.jpg/960px-H%E1%BA%BFn_tr%E1%BB%99n.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dn_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Mi_Quang_1A_Danang.jpg/960px-Mi_Quang_1A_Danang.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dn_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Summer_roll.jpg/960px-Summer_roll.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_qng_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Ly_Son3.jpg/960px-Ly_Son3.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_qng_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Paung_din.JPG/960px-Paung_din.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_gl_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Ph%E1%BB%9F_b%C3%B2%2C_C%E1%BA%A7u_Gi%E1%BA%A5y%2C_H%C3%A0_N%E1%BB%99i.jpg/960px-Ph%E1%BB%9F_b%C3%B2%2C_C%E1%BA%A7u_Gi%E1%BA%A5y%2C_H%C3%A0_N%E1%BB%99i.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_gl_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/B%C3%A1nh_x%C3%A8o_with_n%C6%B0%E1%BB%9Bc_m%E1%BA%AFm.jpg/960px-B%C3%A1nh_x%C3%A8o_with_n%C6%B0%E1%BB%9Bc_m%E1%BA%AFm.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dl_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Vietnamese_coffee_%E3%83%99%E3%83%88%E3%83%8A%E3%83%A0%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC_DSCF1830.jpg/960px-Vietnamese_coffee_%E3%83%99%E3%83%88%E3%83%8A%E3%83%A0%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC_DSCF1830.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dl_2": "https://upload.wikimedia.org/wikipedia/commons/2/21/Tuna_assortment.png?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_kh_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Nem_n%C6%B0%E1%BB%9Bng_by_Baoothersks.jpg/960px-Nem_n%C6%B0%E1%BB%9Bng_by_Baoothersks.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_kh_2": "https://upload.wikimedia.org/wikipedia/commons/a/a3/B%C3%A1nh_c%C4%83n_1.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_ld_1": "https://upload.wikimedia.org/wikipedia/commons/3/36/B%C3%A1nh_tr%C3%A1ng_1.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_ld_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Ranina_ranina.jpg/960px-Ranina_ranina.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dni_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Pomelo_fruit.jpg/960px-Pomelo_fruit.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dni_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Cashew_apples.jpg/960px-Cashew_apples.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hcm_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg/960px-C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_hcm_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/B%C3%A1nh_kh%E1%BB%8Dt.jpg/960px-B%C3%A1nh_kh%E1%BB%8Dt.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_tnin_1": "https://upload.wikimedia.org/wikipedia/commons/3/36/B%C3%A1nh_tr%C3%A1ng_1.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_tnin_2": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Chinesesausageunpackaged.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_dt_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/H%E1%BB%A7_t%C3%ADu_Nam_Vang_%28h%E1%BB%A7_t%C3%ADu_t%C3%B4m%29%2C_qu%C3%A1n_C%E1%BA%A7u_Tr%E1%BA%AFng%2C_K%C3%AAnh_n%C6%B0%E1%BB%9Bc_%C4%91en_%281%29.jpg/960px-H%E1%BB%A7_t%C3%ADu_Nam_Vang_%28h%E1%BB%A7_t%C3%ADu_t%C3%B4m%29%2C_qu%C3%A1n_C%E1%BA%A7u_Tr%E1%BA%AFng%2C_K%C3%AAnh_n%C6%B0%E1%BB%9Bc_%C4%91en_%281%29.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_dt_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/C%C3%A1_l%C3%B3c_n%C6%B0%E1%BB%9Bng_trui.JPG/960px-C%C3%A1_l%C3%B3c_n%C6%B0%E1%BB%9Bng_trui.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_vl_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Osphronemus_Gourami_%28better%29.png/960px-Osphronemus_Gourami_%28better%29.png?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_vl_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/B%C3%BAn_n%C6%B0%E1%BB%9Bc_l%C3%A8o.jpg/960px-B%C3%BAn_n%C6%B0%E1%BB%9Bc_l%C3%A8o.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ag_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg/960px-B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ag_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/2023-07-28_Cuisine_of_Hanoi_%E4%B8%80%E8%88%AC%E5%AE%B6%E5%BA%AD%E3%83%99%E3%83%88%E3%83%8A%E3%83%A0%E6%96%99%E7%90%86DSCF0706.jpg/960px-2023-07-28_Cuisine_of_Hanoi_%E4%B8%80%E8%88%AC%E5%AE%B6%E5%BA%AD%E3%83%99%E3%83%88%E3%83%8A%E3%83%A0%E6%96%99%E7%90%86DSCF0706.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ct_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Day177lilybday.JPG/960px-Day177lilybday.JPG?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_ct_2": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Bakpia_pathok.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "f_cm_1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Blue_crab_on_market_in_Piraeus_-_Callinectes_sapidus_Rathbun_20020819-317.jpg/960px-Blue_crab_on_market_in_Piraeus_-_Callinectes_sapidus_Rathbun_20020819-317.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "f_cm_2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/B%C3%A1nh_x%C3%A8o_with_n%C6%B0%E1%BB%9Bc_m%E1%BA%AFm.jpg/960px-B%C3%A1nh_x%C3%A8o_with_n%C6%B0%E1%BB%9Bc_m%E1%BA%AFm.jpg?utm_source=vi.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
};

export function getFoodPhoto(foodItem, fallbackPhoto = "") {
  const key = typeof foodItem === "string" ? foodItem : foodItem?.id;
  return VN_FOOD_PHOTOS[key] || fallbackPhoto || "";
}

export function getFoodsForProvince(provId) {
  return VN_FOOD_34.filter((f) => f.prov === provId);
}

export function buildProvinceDayItinerary(prov, landmarks = [], foods = []) {
  const lm1 = landmarks[0];
  const lm2 = landmarks[1] || lm1;
  const f1 = foods[0];
  const f2 = foods[1] || f1;
  return [
    { time: "🌅 07:30 · Sáng", title: f1 ? `Ăn sáng đặc sản: ${f1.dish}` : `Cà phê sáng trung tâm ${prov.adminCenter}`, detail: f1 ? `${f1.place} (${f1.price}) — ${f1.desc}` : `Khởi đầu ngày mới tại ${prov.adminCenter}.` },
    { time: "📸 09:00 · Tham quan", title: lm1 ? `Check-in ${lm1.name}` : `Khám phá ${prov.name}`, detail: lm1 ? lm1.desc : prov.highlight },
    { time: "🍽️ 12:00 · Trưa", title: f2 ? `Thưởng thức: ${f2.dish}` : `Bữa trưa ẩm thực bản địa`, detail: f2 ? `${f2.place} (${f2.price}) — ${f2.desc}` : `Trải nghiệm ẩm thực đặc trưng ${prov.shortName}.` },
    { time: "🌇 15:30 · Chiều", title: lm2 && lm2.id !== lm1?.id ? `Ngắm hoàng hôn tại ${lm2.shortName}` : `Dạo phố & Xem Phố 360° quanh ${prov.adminCenter}`, detail: `Khám phá hạ tầng, check-in đóng dấu Hộ chiếu 34 Tỉnh & mua đặc sản ${prov.shortName} làm quà.` }
  ];
}

export function queryVnFood({ region = "all", cat = "all", query = "", origin = null } = {}) {
  const q = normalizeVi(query);
  return VN_FOOD_34.filter((f) => {
    if (region !== "all" && f.reg !== region) return false;
    if (cat !== "all" && f.cat !== cat) return false;
    if (!q) return true;
    const p = VN_PROVINCES_34.find((x) => x.id === f.prov);
    const hay = normalizeVi(`${f.dish} ${f.place} ${f.desc} ${p?.name || ""} ${(p?.oldProvinces || []).join(" ")}`);
    return hay.includes(q);
  })
    .map((f) => ({
      ...f,
      distM: origin ? haversineM(origin.lat, origin.lng, f.lat, f.lng) : null
    }))
    .sort((a, b) => (a.distM ?? 0) - (b.distM ?? 0));
}

/* ============================================================================
   HỘ CHIẾU XUYÊN VIỆT 34 TỈNH/THÀNH (VIETNAM PASSPORT)
   ============================================================================ */
const PASSPORT_KEY = "vn_sat_passport_v2";

export function loadVnPassport() {
  try {
    const raw = JSON.parse(localStorage.getItem(PASSPORT_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        holderName: String(raw.holderName || "Lữ Khách Việt Nam").slice(0, 36),
        stamps: raw.stamps && typeof raw.stamps === "object" ? raw.stamps : {}
      };
    }
  } catch {}
  return { holderName: "Lữ Khách Việt Nam", stamps: {} };
}

export function saveVnPassport(data) {
  try { localStorage.setItem(PASSPORT_KEY, JSON.stringify(data)); } catch {}
}

export function toggleProvinceStamp(provId, via = "manual", forceOn = false) {
  const data = loadVnPassport();
  if (data.stamps[provId] && !forceOn) {
    delete data.stamps[provId];
    saveVnPassport(data);
    return { stamped: false, data };
  }
  if (!data.stamps[provId]) {
    data.stamps[provId] = { at: Date.now(), via };
    saveVnPassport(data);
  }
  return { stamped: true, data };
}

export function getVnPassportStats(data = loadVnPassport()) {
  const stampedIds = Object.keys(data.stamps || {}).filter((id) => VN_PROVINCES_34.some((p) => p.id === id));
  const count = stampedIds.length;
  const pct = Math.round((count / 34) * 100);
  const byReg = { bac: 0, trung: 0, nam: 0 };
  stampedIds.forEach((id) => {
    const p = VN_PROVINCES_34.find((x) => x.id === id);
    if (p && byReg[p.region] !== undefined) byReg[p.region]++;
  });
  let rank = { badge: "🧭 KHỞI HÀNH XUYÊN VIỆT", color: "#38bdf8" };
  if (count >= 34) rank = { badge: "👑 ĐẠI SỨ XUYÊN VIỆT 34/34", color: "#facc15" };
  else if (count >= 20) rank = { badge: "🏆 PHƯỢT THỦ HUYỀN THOẠI", color: "#fbbf24" };
  else if (count >= 10) rank = { badge: "🌟 NHÀ THÁM HIỂM 3 MIỀN", color: "#34d399" };
  else if (count >= 3) rank = { badge: "🎒 TÍN ĐỒ DU LỊCH VIỆT", color: "#38bdf8" };
  return { count, total: 34, pct, byReg, rank, stampedIds, data };
}

/* ============================================================================
   MÃ QR THUẦN JS (ZERO DEPENDENCY — VERSION 1..10, ECC L)
   ============================================================================ */
const QR_EXP = new Uint8Array(512);
const QR_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_EXP[i] = x;
    QR_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) QR_EXP[i] = QR_EXP[i - 255];
})();

const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : QR_EXP[QR_LOG[a] + QR_LOG[b]]);

function rsRemainder(data, ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const f = QR_EXP[i];
    for (let j = 0; j < poly.length; j++) { next[j] ^= poly[j]; next[j + 1] ^= gfMul(poly[j], f); }
    poly = next;
  }
  const res = new Array(ecLen).fill(0);
  for (const b of data) {
    const factor = b ^ res.shift();
    res.push(0);
    if (factor !== 0) for (let i = 0; i < ecLen; i++) res[i] ^= gfMul(poly[i + 1], factor);
  }
  return res;
}

const QR_VER_L = [
  null,
  [19, 7, 1, 19, 0, 0, []],
  [34, 10, 1, 34, 0, 0, [6, 18]],
  [55, 15, 1, 55, 0, 0, [6, 22]],
  [80, 20, 1, 80, 0, 0, [6, 26]],
  [108, 26, 1, 108, 0, 0, [6, 30]],
  [136, 18, 2, 68, 0, 0, [6, 34]],
  [156, 20, 2, 78, 0, 0, [6, 22, 38]],
  [194, 24, 2, 97, 0, 0, [6, 24, 42]],
  [232, 30, 2, 116, 0, 0, [6, 26, 46]],
  [274, 18, 2, 68, 2, 69, [6, 28, 50]]
];

export function generateQrMatrix(text) {
  const raw = String(text || "");
  const bytes = new TextEncoder().encode(raw);
  let ver = 1;
  for (; ver <= 10; ver++) {
    if (4 + (ver <= 9 ? 8 : 16) + bytes.length * 8 <= QR_VER_L[ver][0] * 8) break;
  }
  if (ver > 10) return generateQrMatrix(raw.slice(0, 240));
  const [totalData, ecLen, b1, d1, b2, d2, align] = QR_VER_L[ver];
  const bits = [];
  const push = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); };
  push(0b0100, 4);
  push(bytes.length, ver <= 9 ? 8 : 16);
  for (const b of bytes) push(b, 8);
  const cap = totalData * 8;
  for (let i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  let pad = true;
  while (bits.length < cap) { push(pad ? 0xec : 0x11, 8); pad = !pad; }
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; cw.push(b); }
  const dBlocks = [], eBlocks = [];
  let off = 0;
  for (let i = 0; i < b1; i++) { const blk = cw.slice(off, off + d1); off += d1; dBlocks.push(blk); eBlocks.push(rsRemainder(blk, ecLen)); }
  for (let i = 0; i < b2; i++) { const blk = cw.slice(off, off + d2); off += d2; dBlocks.push(blk); eBlocks.push(rsRemainder(blk, ecLen)); }
  const inter = [];
  for (let i = 0; i < Math.max(d1, d2); i++) for (const blk of dBlocks) if (i < blk.length) inter.push(blk[i]);
  for (let i = 0; i < ecLen; i++) for (const blk of eBlocks) inter.push(blk[i]);

  const size = ver * 4 + 17;
  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const fn = Array.from({ length: size }, () => new Uint8Array(size));
  const set = (r, c, d, isF = true) => { if (r >= 0 && c >= 0 && r < size && c < size) { mat[r][c] = d ? 1 : 0; if (isF) fn[r][c] = 1; } };
  const finder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
      const inO = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      set(r0 + dr, c0 + dc, inO && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)));
    }
  };
  finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const r of align) for (const c of align) {
    if (fn[r][c]) continue;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
  }
  for (let i = 0; i <= 8; i++) if (i !== 6) { set(8, i, false); set(i, 8, false); }
  for (let i = size - 8; i < size; i++) { set(8, i, false); set(i, 8, false); }
  set(size - 8, 8, true);
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    const vb = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((vb >> i) & 1) === 1;
      set(size - 11 + (i % 3), Math.floor(i / 3), bit);
      set(Math.floor(i / 3), size - 11 + (i % 3), bit);
    }
  }
  const allBits = [];
  for (const b of inter) for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
  let bi = 0, up = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = up ? size - 1 - step : step;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!fn[r][c]) {
          const rawB = bi < allBits.length ? allBits[bi++] : 0;
          mat[r][c] = ((r + c) % 2 === 0) ? (rawB ^ 1) : rawB;
        }
      }
    }
    up = !up;
  }
  let rem = 0b01000;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const fb = ((0b01000 << 10) | rem) ^ 0x5412;
  for (let i = 0; i <= 5; i++) set(i, 8, ((fb >> i) & 1) === 1);
  set(7, 8, ((fb >> 6) & 1) === 1); set(8, 8, ((fb >> 7) & 1) === 1); set(8, 7, ((fb >> 8) & 1) === 1);
  for (let i = 9; i < 15; i++) set(8, 14 - i, ((fb >> i) & 1) === 1);
  for (let i = 0; i < 8; i++) set(8, size - 1 - i, ((fb >> i) & 1) === 1);
  for (let i = 8; i < 15; i++) set(size - 15 + i, 8, ((fb >> i) & 1) === 1);
  return mat;
}

export function renderQrSvg(text, qz = 3) {
  const mat = generateQrMatrix(text);
  const n = mat.length, full = n + qz * 2;
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (mat[r][c] === 1) d += `M${c + qz},${r + qz}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges"><rect width="${full}" height="${full}" fill="#fff"/><path d="${d}" fill="#0f172a"/></svg>`;
}

export function exportVnPassportPng(shareUrl = "https://nguyenthanhazt.tech/vnmap/") {
  const st = getVnPassportStats();
  const W = 1080, H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#081020");
  grad.addColorStop(0.5, "#0e2240");
  grad.addColorStop(1, "#071324");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(250, 204, 21, 0.55)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(34, 34, W - 68, H - 68, 34);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#facc15";
  ctx.font = "700 26px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("🇻🇳 HỘ CHIẾU XUYÊN VIỆT 2026", W / 2, 108);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 46px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`${st.count}/34 TỈNH/THÀNH (${st.pct}%)`, W / 2, 170);

  ctx.fillStyle = st.rank.color;
  ctx.font = "700 25px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(st.rank.badge, W / 2, 218);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 22px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`${st.data.holderName} · ${new Date().toLocaleDateString("vi-VN")}`, W / 2, 260);

  // 3 thanh tiến độ Bắc - Trung - Nam
  const regs = [
    { label: `🏔️ Miền Bắc (${st.byReg.bac}/15)`, val: st.byReg.bac / 15, col: "#38bdf8" },
    { label: `🌊 Trung & TN (${st.byReg.trung}/11)`, val: st.byReg.trung / 11, col: "#f59e0b" },
    { label: `🌾 Miền Nam (${st.byReg.nam}/8)`, val: st.byReg.nam / 8, col: "#34d399" }
  ];
  regs.forEach((r, idx) => {
    const x = 76 + idx * 318, y = 296, w = 294;
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.beginPath(); ctx.roundRect(x, y, w, 68, 16); ctx.fill();
    ctx.textAlign = "left";
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 18px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(r.label, x + 14, y + 29);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath(); ctx.roundRect(x + 14, y + 43, w - 28, 12, 6); ctx.fill();
    ctx.fillStyle = r.col;
    ctx.beginPath(); ctx.roundRect(x + 14, y + 43, Math.max(8, (w - 28) * r.val), 12, 6); ctx.fill();
  });

  // Lưới 34 ô tỉnh/thành (3 cột × 12 hàng)
  const cols = 3, cellW = 300, cellH = 54, gapX = 18, gapY = 10, startX = 72, startY = 390;
  VN_PROVINCES_34.forEach((p, idx) => {
    const col = idx % cols, row = Math.floor(idx / cols);
    const x = startX + col * (cellW + gapX);
    const y = startY + row * (cellH + gapY);
    const ok = Boolean(st.data.stamps[p.id]);
    ctx.fillStyle = ok ? "rgba(16, 185, 129, 0.22)" : "rgba(148, 163, 184, 0.08)";
    ctx.strokeStyle = ok ? "#34d399" : "rgba(148, 163, 184, 0.2)";
    ctx.lineWidth = ok ? 2 : 1;
    ctx.beginPath(); ctx.roundRect(x, y, cellW, cellH, 12); ctx.fill(); ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = ok ? "#f8fafc" : "#64748b";
    ctx.font = `${ok ? "700" : "500"} 17px 'Be Vietnam Pro', sans-serif`;
    ctx.fillText(`${ok ? "✅" : "○"} ${p.shortName}`, x + 12, y + 33);
  });

  // Vẽ QR góc dưới phải
  const mat = generateQrMatrix(shareUrl);
  const qSize = 132, pad = 10, qx = W - qSize - 76, qy = H - qSize - 68;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.roundRect(qx - pad, qy - pad, qSize + pad * 2, qSize + pad * 2, 14); ctx.fill();
  const cell = qSize / mat.length;
  ctx.fillStyle = "#0f172a";
  for (let r = 0; r < mat.length; r++) {
    for (let c = 0; c < mat.length; c++) {
      if (mat[r][c] === 1) ctx.fillRect(qx + c * cell, qy + r * cell, Math.ceil(cell), Math.ceil(cell));
    }
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 22px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Việt Nam Satellite Pro 2026 v2.0", 76, H - 122);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 19px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Quét mã QR để mở bản đồ 34 Tỉnh/Thành mới", 76, H - 88);

  return canvas.toDataURL("image/png");
}

/* ============================================================================
   TRÌNH TỰ TẠO TOUR XUYÊN VIỆT (CUSTOM TOUR BUILDER)
   ============================================================================ */
const CTOUR_KEY = "vn_sat_custom_tour_v2";

export function loadCustomTourStops() {
  try {
    const arr = JSON.parse(localStorage.getItem(CTOUR_KEY) || "[]");
    if (Array.isArray(arr)) return arr;
  } catch {}
  return [];
}

export function saveCustomTourStops(stops) {
  try { localStorage.setItem(CTOUR_KEY, JSON.stringify(stops.slice(0, 16))); } catch {}
}

export function encodeCustomTourParam(stops) {
  return stops.map((s) => s.id).filter(Boolean).slice(0, 14).join(",");
}
