import { normalizeVi } from "./merged-admin.js";

/* ============================================================================
   BẢN ĐỒ MIỀN TÂY (ĐỒNG BẰNG SÔNG CỬU LONG) SAU SÁP NHẬP 01/07/2025 (v17.0)
   - Trọng tâm chính: Tỉnh Cà Mau (64 xã/phường chi tiết + 57 cơ quan + 6 Tour gốc)
   - Mở rộng trọn bộ 6 Tỉnh/Thành Miền Tây theo NQ 202/2025/QH15:
     Cà Mau, TP. Cần Thơ, An Giang, Đồng Tháp, Vĩnh Long, Tây Ninh (gồm Long An cũ)
   ============================================================================ */

export const MEKONG_OVERVIEW = {
  center: [9.68, 105.45],
  zoom: 8
};

export const MEKONG_BOUNDS = {
  minLat: 8.20,
  maxLat: 11.82,
  minLng: 103.00,
  maxLng: 107.05
};

export const MEKONG_PROVINCES_6 = [{"id":"ca-mau","name":"Tỉnh Cà Mau","shortName":"Cà Mau","badge":"TRỌNG TÂM · 64 XÃ/PHƯỜNG","icon":"🧭","isPrimary":true,"color":"#38bdf8","areaKm2":7942.39,"population":2606672,"totalUnits":64,"unitBreakdown":"09 phường, 55 xã (đủ ranh giới 64 xã/phường chi tiết)","oldProvinces":["Cà Mau","Bạc Liêu"],"mergedSummary":"Hợp nhất Tỉnh Cà Mau & Tỉnh Bạc Liêu cũ (NQ 202/2025/QH15)","adminCenter":"Phường Tân Thành, Tỉnh Cà Mau","lat":9.1775,"lng":105.1545,"zoom":11,"desc":"Cực Nam Tổ quốc — trung tâm trọng điểm của bản đồ với đủ 64 xã/phường đậm màu, 57 cơ quan công quyền, 6 Tour Cà Mau, Đất Mũi GPS 0001, Rừng U Minh Hạ, Nhà Công tử & Điện gió.","bbox":[8.1811,103.4821,9.6369,106.0553],"rings":[[[8.9946,103.4821],[8.2089,104.7674],[8.1831,104.8324],[8.1811,104.9024],[8.3457,106.0553],[9.0537,105.8997],[9.2726,105.8192],[9.2765,105.8259],[9.3393,105.8121],[9.3598,105.8588],[9.3837,105.8571],[9.4047,105.8418],[9.3921,105.8332],[9.3939,105.8208],[9.3705,105.8173],[9.3746,105.7985],[9.3906,105.778],[9.403,105.7859],[9.4138,105.7612],[9.3903,105.7236],[9.3965,105.7051],[9.3778,105.7053],[9.3785,105.6852],[9.3908,105.6731],[9.3859,105.6539],[9.3962,105.6367],[9.4067,105.6407],[9.4186,105.6289],[9.4064,105.6155],[9.4236,105.5876],[9.4114,105.5805],[9.4506,105.5453],[9.5675,105.555],[9.5973,105.5351],[9.5822,105.4891],[9.597,105.4708],[9.5869,105.4502],[9.5969,105.4464],[9.5926,105.4177],[9.6019,105.4155],[9.5857,105.3795],[9.5968,105.373],[9.5877,105.3701],[9.5928,105.3453],[9.6124,105.342],[9.5993,105.329],[9.6076,105.3087],[9.6369,105.2925],[9.6001,105.2863],[9.5723,105.3127],[9.5559,105.308],[9.5587,105.3239],[9.5278,105.3299],[9.5249,105.3201],[9.5024,105.3157],[9.5053,105.2993],[9.4676,105.2914],[9.4335,105.295],[9.3832,105.3192],[9.3991,105.2623],[9.5585,105.003],[9.539,104.9926],[9.5559,104.9631],[9.5327,104.9458],[9.5614,104.9165],[9.4941,104.8813],[9.5314,104.8387],[9.4749,104.6318],[8.9946,103.4821]]]},{"id":"can-tho","name":"TP. Cần Thơ","shortName":"Cần Thơ","badge":"TÂY ĐÔ · 103 XÃ/PHƯỜNG","icon":"🛶","isPrimary":false,"color":"#f59e0b","areaKm2":6360.83,"population":4199824,"totalUnits":103,"unitBreakdown":"31 phường, 72 xã","oldProvinces":["TP. Cần Thơ","Hậu Giang","Sóc Trăng"],"mergedSummary":"Hợp nhất TP. Cần Thơ, Tỉnh Hậu Giang & Tỉnh Sóc Trăng cũ","adminCenter":"Trung tâm TP. Cần Thơ (Ninh Kiều)","lat":10.0342,"lng":105.7876,"zoom":10,"desc":"Thành phố trực thuộc Trung ương — trung tâm kinh tế, giáo dục, logistics Miền Tây với Chợ nổi Cái Răng, Bến Ninh Kiều, Cầu Cần Thơ, Chùa Dơi, Chùa Som Rong & Lung Ngọc Hoàng.","bbox":[8.7025,105.2257,10.3252,106.4538],"rings":[[[10.201,105.2257],[10.1386,105.2982],[10.1414,105.317],[10.0729,105.3648],[9.913,105.5394],[9.8591,105.5209],[9.8162,105.4308],[9.7927,105.4373],[9.7699,105.405],[9.7486,105.4113],[9.701,105.3286],[9.6761,105.3393],[9.6726,105.3726],[9.6593,105.37],[9.6518,105.4068],[9.6219,105.3994],[9.6258,105.3903],[9.6108,105.374],[9.5866,105.3778],[9.6019,105.4155],[9.5926,105.4177],[9.5969,105.4464],[9.5869,105.4502],[9.597,105.4708],[9.5822,105.4891],[9.5909,105.4934],[9.5841,105.512],[9.5967,105.5362],[9.5675,105.555],[9.4506,105.5453],[9.4114,105.5805],[9.4236,105.5876],[9.4064,105.6155],[9.4186,105.6289],[9.4067,105.6407],[9.3962,105.6367],[9.3859,105.6539],[9.3908,105.6731],[9.3785,105.6852],[9.3778,105.7053],[9.3965,105.7051],[9.3903,105.7236],[9.4138,105.7612],[9.403,105.7859],[9.3906,105.778],[9.3746,105.7985],[9.3705,105.8173],[9.3939,105.8208],[9.3921,105.8332],[9.4047,105.8418],[9.3837,105.8571],[9.3598,105.8588],[9.3393,105.8121],[9.2765,105.8259],[9.2726,105.8192],[9.0537,105.8997],[8.7025,105.9769],[9.0801,106.4538],[9.5387,106.3377],[9.5796,106.3066],[9.62,106.2447],[9.7514,106.1112],[9.7786,106.0689],[9.8997,105.9635],[9.9698,105.8574],[10.0675,105.7851],[10.1504,105.6587],[10.1863,105.6247],[10.2423,105.5969],[10.3252,105.4961],[10.3107,105.477],[10.3031,105.4265],[10.2699,105.4414],[10.2344,105.3362],[10.277,105.3012],[10.2389,105.2671],[10.2459,105.2609],[10.2386,105.2531],[10.201,105.2257]]]},{"id":"an-giang","name":"Tỉnh An Giang","shortName":"An Giang","badge":"LỚN NHẤT MIỀN TÂY · 102 ĐVHC","icon":"🏝️","isPrimary":false,"color":"#10b981","areaKm2":9888.91,"population":4952238,"totalUnits":102,"unitBreakdown":"14 phường, 85 xã & 03 đặc khu (Phú Quốc, Kiên Hải, Thổ Châu)","oldProvinces":["An Giang","Kiên Giang"],"mergedSummary":"Hợp nhất Tỉnh An Giang & Tỉnh Kiên Giang cũ","adminCenter":"Rạch Giá, Tỉnh An Giang","lat":10.0125,"lng":105.0809,"zoom":9,"desc":"Tỉnh có diện tích lớn nhất Đồng bằng sông Cửu Long, hội tụ cả núi non Thất Sơn (Miếu Bà Chúa Xứ Núi Sam, Rừng Tràm Trà Sư) lẫn biển đảo kỳ vĩ (Đặc khu Phú Quốc, Hà Tiên, Rạch Giá).","bbox":[8.9946,103.0522,10.961,105.5741],"rings":[[[9.4111,103.0522],[9.1055,103.3095],[8.9946,103.4821],[9.4749,104.6318],[9.5314,104.8387],[9.4941,104.8813],[9.5614,104.9165],[9.5327,104.9458],[9.5559,104.9631],[9.539,104.9926],[9.5585,105.003],[9.3991,105.2623],[9.3832,105.3192],[9.4335,105.295],[9.4676,105.2914],[9.5053,105.2993],[9.5024,105.3157],[9.5249,105.3201],[9.5278,105.3299],[9.5587,105.3239],[9.5559,105.308],[9.5723,105.3127],[9.5998,105.2864],[9.6261,105.2869],[9.6374,105.2945],[9.6079,105.3081],[9.5993,105.329],[9.6124,105.342],[9.5928,105.3453],[9.5884,105.3712],[9.6161,105.3767],[9.6219,105.3994],[9.6518,105.4068],[9.6593,105.37],[9.6726,105.3726],[9.6761,105.3393],[9.701,105.3286],[9.7486,105.4113],[9.7699,105.405],[9.7927,105.4373],[9.8162,105.4308],[9.8591,105.5209],[9.913,105.5394],[10.0729,105.3648],[10.1414,105.317],[10.1386,105.2982],[10.201,105.2257],[10.2386,105.2531],[10.2459,105.2609],[10.2389,105.2671],[10.2771,105.3013],[10.2344,105.3362],[10.2699,105.4414],[10.3031,105.4265],[10.3107,105.477],[10.3252,105.4961],[10.3461,105.4915],[10.3761,105.5288],[10.4003,105.5239],[10.4168,105.5525],[10.4343,105.5548],[10.4295,105.5741],[10.4794,105.5704],[10.521,105.5503],[10.5436,105.5211],[10.5424,105.4883],[10.5338,105.4855],[10.5534,105.4462],[10.5504,105.4157],[10.5758,105.3685],[10.6494,105.3399],[10.7169,105.3486],[10.7231,105.2785],[10.7592,105.3036],[10.7688,105.2645],[10.8023,105.2596],[10.8081,105.2292],[10.872,105.1874],[10.9116,105.1872],[10.9199,105.1],[10.961,105.1173],[10.9568,105.0825],[10.9354,105.0788],[10.9301,105.0531],[10.902,105.0455],[10.8923,105.0285],[10.7805,105.0642],[10.7561,105.0924],[10.7217,105.0983],[10.6367,104.9538],[10.55,104.8998],[10.5217,104.8685],[10.5189,104.7533],[10.5377,104.6952],[10.54,104.6468],[10.5296,104.6446],[10.533,104.5976],[10.5048,104.5838],[10.493,104.5598],[10.4576,104.5526],[10.4403,104.5183],[10.4045,104.498],[10.4315,104.4783],[10.4232,104.4392],[10.1548,104.071],[10.2446,104.1087],[10.3755,104.1059],[10.4222,104.0765],[10.4431,104.0412],[10.4703,104.0222],[10.4796,103.9923],[10.4615,103.9556],[10.39,103.9158],[10.4046,103.8545],[10.399,103.8196],[10.3594,103.8055],[10.2976,103.831],[10.2776,103.8489],[10.2628,103.9004],[10.2284,103.9245],[10.0745,103.9609],[9.4111,103.0522]]]},{"id":"dong-thap","name":"Tỉnh Đồng Tháp","shortName":"Đồng Tháp","badge":"SÔNG TIỀN · 102 XÃ/PHƯỜNG","icon":"🌸","isPrimary":false,"color":"#ec4899","areaKm2":5938.64,"population":4370046,"totalUnits":102,"unitBreakdown":"20 phường, 82 xã","oldProvinces":["Đồng Tháp","Tiền Giang"],"mergedSummary":"Hợp nhất Tỉnh Đồng Tháp & Tỉnh Tiền Giang cũ","adminCenter":"Mỹ Tho, Tỉnh Đồng Tháp","lat":10.36,"lng":106.36,"zoom":10,"desc":"Vùng đất sen hồng và miệt vườn trù phú dọc sông Tiền với Làng hoa Sa Đéc, Vườn Quốc gia Tràm Chim, Gò Tháp, Chùa Vĩnh Tràng, Cù lao Thới Sơn & Cầu Rạch Miễu.","bbox":[10.1348,105.1856,10.9726,106.9934],"rings":[[[10.8829,105.1856],[10.8081,105.2292],[10.8023,105.2596],[10.771,105.2616],[10.7592,105.3036],[10.7231,105.2785],[10.7227,105.3393],[10.7121,105.352],[10.6494,105.3399],[10.5758,105.3685],[10.5504,105.4157],[10.5534,105.4462],[10.5338,105.4855],[10.5471,105.5133],[10.521,105.5503],[10.4785,105.5707],[10.4295,105.5741],[10.4295,105.5485],[10.4168,105.5525],[10.4,105.5237],[10.3635,105.521],[10.3544,105.4999],[10.3342,105.488],[10.2423,105.5969],[10.1863,105.6247],[10.1348,105.6819],[10.205,105.7279],[10.1781,105.7649],[10.189,105.7749],[10.1495,105.8184],[10.1501,105.8491],[10.1601,105.8516],[10.1544,105.8705],[10.1892,105.8761],[10.1924,105.9132],[10.2109,105.9195],[10.2449,105.902],[10.2443,105.8902],[10.2643,105.8776],[10.2836,105.9245],[10.3305,105.9824],[10.2759,106.0871],[10.2851,106.1472],[10.3169,106.2177],[10.3308,106.2875],[10.3194,106.306],[10.3403,106.3715],[10.3065,106.4483],[10.3072,106.4766],[10.2654,106.5401],[10.2374,106.678],[10.1947,106.7419],[10.1399,106.9934],[10.4576,106.7584],[10.4978,106.7452],[10.4757,106.709],[10.4401,106.6823],[10.4421,106.6633],[10.4754,106.6588],[10.4837,106.6455],[10.4535,106.6292],[10.4352,106.585],[10.4184,106.5888],[10.4131,106.5587],[10.4248,106.558],[10.4295,106.5454],[10.4202,106.5376],[10.4335,106.529],[10.4283,106.5101],[10.3968,106.4803],[10.3948,106.4561],[10.3987,106.4481],[10.4048,106.4597],[10.4124,106.453],[10.4098,106.4278],[10.4302,106.4147],[10.451,106.4541],[10.4666,106.4418],[10.4932,106.4037],[10.4772,106.3929],[10.4802,106.3797],[10.518,106.3695],[10.529,106.3476],[10.5448,106.3481],[10.587,106.2861],[10.5757,106.1014],[10.5229,106.1026],[10.5387,105.9098],[10.6383,105.8346],[10.6588,105.7806],[10.8307,105.5959],[10.832,105.6124],[10.892,105.5827],[10.9227,105.5154],[10.9522,105.5007],[10.9522,105.4837],[10.9647,105.4736],[10.9548,105.4516],[10.9726,105.4258],[10.9314,105.408],[10.8598,105.3381],[10.8965,105.2651],[10.8918,105.2397],[10.9111,105.1992],[10.9116,105.1872],[10.8829,105.1856]]]},{"id":"vinh-long","name":"Tỉnh Vĩnh Long","shortName":"Vĩnh Long","badge":"XỨ DỪA & CÙ LAO · 124 XÃ/PHƯỜNG","icon":"🥥","isPrimary":false,"color":"#a855f7","areaKm2":6296.2,"population":4257581,"totalUnits":124,"unitBreakdown":"19 phường, 105 xã","oldProvinces":["Vĩnh Long","Bến Tre","Trà Vinh"],"mergedSummary":"Hợp nhất Tỉnh Vĩnh Long, Tỉnh Bến Tre & Tỉnh Trà Vinh cũ","adminCenter":"Vĩnh Long, Tỉnh Vĩnh Long","lat":10.2537,"lng":105.9722,"zoom":10,"desc":"Vùng cù lao cây trái trĩu cành giữa hai nhánh sông Tiền – sông Hậu, kết nối Cầu Mỹ Thuận 2, Xứ Dừa Cồn Phụng, Ao Bà Om, Chùa Âng và Biển Ba Động.","bbox":[9.0801,105.6819,10.3403,106.9934],"rings":[[[10.1348,105.6819],[10.0675,105.7851],[9.9698,105.8574],[9.8997,105.9635],[9.7786,106.0689],[9.5596,106.3246],[9.516,106.347],[9.0801,106.4538],[9.4273,106.8723],[10.1399,106.9934],[10.1947,106.7419],[10.2374,106.678],[10.2654,106.5401],[10.3072,106.4766],[10.3065,106.4483],[10.3403,106.3715],[10.3194,106.306],[10.3308,106.2875],[10.3169,106.2177],[10.2851,106.1472],[10.2759,106.0871],[10.3305,105.9824],[10.2836,105.9245],[10.2643,105.8776],[10.2443,105.8902],[10.2449,105.902],[10.2109,105.9195],[10.1924,105.9132],[10.1892,105.8761],[10.1544,105.8705],[10.1601,105.8516],[10.1501,105.8491],[10.1495,105.8184],[10.189,105.7749],[10.1781,105.7649],[10.205,105.7279],[10.1348,105.6819]]]},{"id":"tay-ninh","name":"Tỉnh Tây Ninh","shortName":"Tây Ninh (Long An)","badge":"CỬA NGÕ MIỀN TÂY · 96 XÃ/PHƯỜNG","icon":"⛰️","isPrimary":false,"color":"#f97316","areaKm2":8536.44,"population":3254170,"totalUnits":96,"unitBreakdown":"14 phường, 82 xã","oldProvinces":["Tây Ninh","Long An"],"mergedSummary":"Hợp nhất Tỉnh Tây Ninh & Tỉnh Long An cũ","adminCenter":"Tây Ninh & Tân An","lat":10.5359,"lng":106.4137,"zoom":9,"desc":"Cửa ngõ nối TP.HCM về Đồng bằng sông Cửu Long, gồm toàn bộ vùng Đồng Tháp Mười (Làng nổi Tân Lập – Long An cũ) vươn lên Núi Bà Đen & Tòa Thánh Tây Ninh.","bbox":[10.3948,105.5004,11.7829,106.7456],"rings":[[[10.9518,105.5004],[10.9227,105.5154],[10.892,105.5827],[10.832,105.6124],[10.8307,105.5959],[10.6588,105.7806],[10.6383,105.8346],[10.5387,105.9098],[10.5229,106.1026],[10.5757,106.1014],[10.587,106.2861],[10.5448,106.3481],[10.529,106.3476],[10.518,106.3695],[10.4802,106.3797],[10.4772,106.3929],[10.4932,106.4037],[10.4666,106.4418],[10.451,106.4541],[10.4302,106.4147],[10.4098,106.4278],[10.4124,106.453],[10.4048,106.4597],[10.3987,106.4481],[10.3948,106.4561],[10.3968,106.4803],[10.4283,106.5101],[10.4335,106.529],[10.4202,106.5376],[10.4295,106.5454],[10.4248,106.558],[10.4131,106.5587],[10.4184,106.5888],[10.4352,106.585],[10.4535,106.6292],[10.4837,106.6455],[10.4754,106.6588],[10.4421,106.6633],[10.4401,106.6823],[10.4757,106.709],[10.4978,106.7452],[10.5764,106.7456],[10.5864,106.7368],[10.58,106.7287],[10.596,106.7204],[10.6117,106.7237],[10.61,106.7328],[10.6452,106.7229],[10.6567,106.6857],[10.6253,106.6349],[10.6587,106.6054],[10.6486,106.5579],[10.6574,106.549],[10.6856,106.5504],[10.6882,106.5339],[10.7173,106.5303],[10.7298,106.4872],[10.7565,106.4636],[10.7889,106.5046],[10.9024,106.5319],[10.9735,106.4119],[10.9696,106.3732],[10.9916,106.3567],[11.0089,106.4129],[11.0916,106.426],[11.1307,106.4485],[11.1488,106.4298],[11.1736,106.4317],[11.1856,106.388],[11.2284,106.3835],[11.2447,106.3712],[11.2381,106.3615],[11.2485,106.3513],[11.2608,106.3643],[11.2629,106.3504],[11.2881,106.3552],[11.2827,106.3438],[11.2942,106.3448],[11.2953,106.3355],[11.3242,106.3452],[11.3447,106.3274],[11.3977,106.3603],[11.4462,106.3687],[11.4857,106.4201],[11.5347,106.4278],[11.5469,106.4415],[11.5468,106.4801],[11.5704,106.4903],[11.6035,106.4866],[11.6234,106.4636],[11.6709,106.4512],[11.6774,106.4148],[11.6923,106.3974],[11.6966,106.3694],[11.6808,106.3386],[11.6792,106.3023],[11.7256,106.2562],[11.7279,106.2157],[11.7502,106.1864],[11.7357,106.1543],[11.7435,106.1113],[11.7829,106.0607],[11.769,106.0168],[11.7259,106.0154],[11.6391,105.9531],[11.6771,105.8834],[11.6629,105.8536],[11.6007,105.8084],[11.5682,105.8182],[11.5664,105.8619],[11.5458,105.8807],[11.4832,105.8846],[11.4611,105.8744],[11.4468,105.9034],[11.4282,105.9009],[11.4045,105.8718],[11.3897,105.8798],[11.3741,105.8722],[11.3673,105.8837],[11.282,105.8684],[11.2842,105.9091],[11.2404,105.911],[11.2067,105.9407],[11.1909,106.0143],[11.1431,106.0222],[11.0983,106.0758],[11.1005,106.0889],[11.0722,106.103],[11.1022,106.1541],[11.0503,106.1879],[10.976,106.2057],[10.9795,106.1465],[10.9416,106.153],[10.9147,106.14],[10.838,106.1883],[10.79,106.1901],[10.8117,106.1645],[10.8118,106.0709],[10.9167,105.9442],[10.8838,105.9565],[10.8641,105.9305],[10.8385,105.9356],[10.8627,105.8498],[10.8992,105.8634],[11.0321,105.7778],[11.0232,105.7228],[10.9866,105.6648],[10.9522,105.5375],[10.9518,105.5004]]]}];

export const MEKONG_HIGHLIGHTS = [
  // ---------- TP. CẦN THƠ (Cần Thơ + Hậu Giang + Sóc Trăng) ----------
  {
    id: "mk_cho_noi_cai_rang",
    provinceId: "can-tho",
    kind: "tourism",
    icon: "🛶",
    shortName: "Chợ nổi Cái Răng",
    name: "Chợ nổi Cái Răng — Di sản Văn hóa Phi vật thể Quốc gia",
    tag: "DU LỊCH MIỀN TÂY · TP. CẦN THƠ",
    ward: "TP. Cần Thơ (Cái Răng)",
    lat: 10.0046,
    lng: 105.7445,
    zoom: 16,
    desc: "Khu chợ nổi trên sông Cần Thơ nổi tiếng nhất Miền Tây, nhộn nhịp ghe bầu treo cây bẹo bán trái cây, hủ tiếu lắc và cà phê sáng từ 5h sáng."
  },
  {
    id: "mk_ben_ninh_kieu",
    provinceId: "can-tho",
    kind: "tourism",
    icon: "🌃",
    shortName: "Bến Ninh Kiều",
    name: "Bến Ninh Kiều & Cầu Đi Bộ Cần Thơ",
    tag: "BIỂU TƯỢNG TÂY ĐÔ · TP. CẦN THƠ",
    ward: "TP. Cần Thơ (Ninh Kiều)",
    lat: 10.0329,
    lng: 105.7885,
    zoom: 17,
    desc: "Công viên bờ sông Hậu sầm uất bậc nhất Tây Đô với Cầu Đi Bộ hình chữ S rực rỡ ánh đèn, du thuyền nghe Đờn ca tài tử và chợ đêm."
  },
  {
    id: "mk_cau_can_tho",
    provinceId: "can-tho",
    kind: "project",
    icon: "🌉",
    shortName: "Cầu Cần Thơ",
    name: "Cầu Dây Văng Cần Thơ (Vượt Sông Hậu)",
    tag: "CÔNG TRÌNH TRỌNG ĐIỂM · TP. CẦN THƠ",
    ward: "TP. Cần Thơ – Vĩnh Long",
    lat: 10.0338,
    lng: 105.8126,
    zoom: 15,
    desc: "Cây cầu dây văng nhịp chính dài nhất Đông Nam Á bắc ngang sông Hậu trên trục Quốc lộ 1A kết nối trung tâm Tây Đô đi khắp Miền Tây."
  },
  {
    id: "mk_truc_lam_phuong_nam",
    provinceId: "can-tho",
    kind: "tourism",
    icon: "🛕",
    shortName: "Thiền viện Trúc Lâm PN",
    name: "Thiền viện Trúc Lâm Phương Nam",
    tag: "TÂM LINH · TP. CẦN THƠ",
    ward: "TP. Cần Thơ (Phong Điền)",
    lat: 10.0018,
    lng: 105.6996,
    zoom: 16,
    desc: "Ngôi thiền viện lớn bậc nhất Đồng bằng sông Cửu Long mang kiến trúc gỗ lim thời Lý – Trần bề thế, khuôn viên thanh tịnh rộng gần 4 hecta."
  },
  {
    id: "mk_chua_doi",
    provinceId: "can-tho",
    kind: "tourism",
    icon: "🦇",
    shortName: "Chùa Dơi (Sóc Trăng)",
    name: "Chùa Dơi (Chùa Mahatup cổ kính)",
    tag: "DI TÍCH QUỐC GIA · TP. CẦN THƠ (SÓC TRĂNG CŨ)",
    ward: "TP. Cần Thơ (Sóc Trăng cũ)",
    lat: 9.5784,
    lng: 105.9739,
    zoom: 17,
    desc: "Ngôi chùa Khmer hơn 400 năm tuổi với kiến trúc hoa văn tinh xảo và khu vườn cổ thụ là nơi trú ngụ của hàng ngàn con dơi quạ khổng lồ."
  },
  {
    id: "mk_chua_som_rong",
    provinceId: "can-tho",
    kind: "tourism",
    icon: "☸️",
    shortName: "Chùa Som Rong",
    name: "Chùa Som Rong & Tượng Phật Nằm Khổng Lồ",
    tag: "CHECK-IN TÂM LINH · TP. CẦN THƠ (SÓC TRĂNG CŨ)",
    ward: "TP. Cần Thơ (Sóc Trăng cũ)",
    lat: 9.6056,
    lng: 105.9927,
    zoom: 17,
    desc: "Điểm check-in nổi tiếng với Bảo tháp trắng uy nghiêm và tượng Phật Thích Ca nhập Niết bàn dài 63 mét đẹp ngỡ ngàng."
  },
  {
    id: "mk_lung_ngoc_hoang",
    provinceId: "can-tho",
    kind: "tourism",
    icon: "🌿",
    shortName: "Lung Ngọc Hoàng",
    name: "Khu Bảo tồn Thiên nhiên Lung Ngọc Hoàng",
    tag: "LÁ PHỔI XANH · TP. CẦN THƠ (HẬU GIANG CŨ)",
    ward: "TP. Cần Thơ (Hậu Giang cũ)",
    lat: 9.7318,
    lng: 105.6915,
    zoom: 14,
    desc: "Khu đất ngập nước nguyên sinh rộng hơn 2.800 ha được ví như lá phổi xanh của vùng Tây sông Hậu với rừng tràm, bèo tấm và hàng trăm loài chim quý."
  },

  // ---------- TỈNH AN GIANG (An Giang + Kiên Giang) ----------
  {
    id: "mk_phu_quoc",
    provinceId: "an-giang",
    kind: "tourism",
    icon: "🏝️",
    shortName: "Đảo Ngọc Phú Quốc",
    name: "Đặc khu Phú Quốc — Bãi Sao, Cầu Hôn & Biển Đảo",
    tag: "ĐẶC KHU DU LỊCH QUỐC TẾ · TỈNH AN GIANG",
    ward: "Đặc khu Phú Quốc, Tỉnh An Giang",
    lat: 10.2270,
    lng: 103.9632,
    zoom: 12,
    desc: "Đảo Ngọc lớn nhất Việt Nam (nay là Đặc khu Phú Quốc thuộc Tỉnh An Giang mới) với Bãi Sao cát trắng, cáp treo Hòn Thơm và hoàng hôn biển Tây tuyệt mỹ."
  },
  {
    id: "mk_mieu_ba_chua_xu",
    provinceId: "an-giang",
    kind: "tourism",
    icon: "🏮",
    shortName: "Miếu Bà Chúa Xứ",
    name: "Miếu Bà Chúa Xứ Núi Sam (Châu Đốc)",
    tag: "DI SẢN UNESCO · TỈNH AN GIANG",
    ward: "Tỉnh An Giang (Châu Đốc)",
    lat: 10.6788,
    lng: 105.0846,
    zoom: 17,
    desc: "Trung tâm hành hương linh thiêng bậc nhất Nam Bộ dưới chân Núi Sam, Lễ hội Vía Bà Chúa Xứ được UNESCO ghi danh Di sản văn hóa phi vật thể nhân loại."
  },
  {
    id: "mk_tra_su",
    provinceId: "an-giang",
    kind: "tourism",
    icon: "🚣",
    shortName: "Rừng Tràm Trà Sư",
    name: "Khu Du lịch Sinh thái Rừng Tràm Trà Sư",
    tag: "SINH THÁI · TỈNH AN GIANG",
    ward: "Tỉnh An Giang (Tịnh Biên)",
    lat: 10.5746,
    lng: 105.0394,
    zoom: 15,
    desc: "Trải nghiệm tắc ráng và xuồng chèo xuyên thảm bèo cám xanh mướt dưới tán rừng tràm cổ thụ cùng cầu tre vạn bước xuyên rừng nổi tiếng."
  },
  {
    id: "mk_nui_sam",
    provinceId: "an-giang",
    kind: "tourism",
    icon: "⛰️",
    shortName: "Núi Sam – Thất Sơn",
    name: "Khu Du lịch Quốc gia Núi Sam & Cáp treo",
    tag: "DANH THẮNG · TỈNH AN GIANG",
    ward: "Tỉnh An Giang (Châu Đốc)",
    lat: 10.6754,
    lng: 105.0758,
    zoom: 15,
    desc: "Ngọn núi linh thiêng cao 284m nổi bật giữa đồng lúa Tứ giác Long Xuyên, phóng tầm mắt ngắm biên giới Tây Nam và kênh Vĩnh Tế lịch sử."
  },
  {
    id: "mk_rach_gia",
    provinceId: "an-giang",
    kind: "project",
    icon: "🚢",
    shortName: "Rạch Giá – Đô thị biển",
    name: "Trung tâm Hành chính Rạch Giá & Cảng tàu Phú Quốc",
    tag: "TRUNG TÂM HÀNH CHÍNH · TỈNH AN GIANG",
    ward: "Rạch Giá, Tỉnh An Giang",
    lat: 10.0125,
    lng: 105.0809,
    zoom: 14,
    desc: "Trung tâm hành chính – đô thị lấn biển hiện đại bên vịnh Rạch Giá, cửa ngõ cảng tàu cao tốc đi Phú Quốc, Nam Du và Hòn Sơn."
  },
  {
    id: "mk_ha_tien",
    provinceId: "an-giang",
    kind: "tourism",
    icon: "🌅",
    shortName: "Hà Tiên – Thạch Động",
    name: "Hà Tiên Thập Cảnh, Mũi Nai & Thạch Động",
    tag: "BIỂN ĐẢO BIÊN GIỚI · TỈNH AN GIANG",
    ward: "Hà Tiên, Tỉnh An Giang",
    lat: 10.3831,
    lng: 104.4875,
    zoom: 14,
    desc: "Vùng đất thơ mộng nổi tiếng với Hà Tiên Thập Cảnh, Thạch Động gắn chuyện Thạch Sanh, bãi biển Mũi Nai và đầm Đông Hồ."
  },

  // ---------- TỈNH ĐỒNG THÁP (Đồng Tháp + Tiền Giang) ----------
  {
    id: "mk_sa_dec",
    provinceId: "dong-thap",
    kind: "tourism",
    icon: "🌸",
    shortName: "Làng Hoa Sa Đéc",
    name: "Làng Hoa Kiểng Sa Đéc & Nhà cổ Huỳnh Thủy Lê",
    tag: "THỦ PHỦ HOA MIỀN TÂY · TỈNH ĐỒNG THÁP",
    ward: "Sa Đéc, Tỉnh Đồng Tháp",
    lat: 10.3089,
    lng: 105.7365,
    zoom: 15,
    desc: "Làng hoa hơn 100 năm tuổi với hàng ngàn loài hoa trồng trên giàn tre ngập nước độc đáo cùng di sản Nhà cổ Huỳnh Thủy Lê bên sông Sa Đéc."
  },
  {
    id: "mk_tram_chim",
    provinceId: "dong-thap",
    kind: "tourism",
    icon: "🦩",
    shortName: "VQG Tràm Chim",
    name: "Vườn Quốc gia Tràm Chim (Khu Ramsar Thế giới)",
    tag: "SINH QUYỂN · TỈNH ĐỒNG THÁP",
    ward: "Tam Nông, Tỉnh Đồng Tháp",
    lat: 10.7136,
    lng: 105.5150,
    zoom: 13,
    desc: "Hồn cốt Đồng Tháp Mười nguyên sơ với đồng sen hồng, rừng tràm mùa nước nổi và môi trường sống của Sếu đầu đỏ quý hiếm."
  },
  {
    id: "mk_go_thap",
    provinceId: "dong-thap",
    kind: "tourism",
    icon: "🏛️",
    shortName: "Di tích Gò Tháp",
    name: "Khu Di tích Quốc gia Đặc biệt Gò Tháp",
    tag: "DI TÍCH ÓC EO · TỈNH ĐỒNG THÁP",
    ward: "Tháp Mười, Tỉnh Đồng Tháp",
    lat: 10.5876,
    lng: 105.7725,
    zoom: 15,
    desc: "Quần thể di tích khảo cổ văn hóa Óc Eo và đền thờ Thiên Hộ Võ Duy Dương – Đốc Binh Kiều uy nghiêm giữa vùng sen Tháp Mười."
  },
  {
    id: "mk_chua_vinh_trang",
    provinceId: "dong-thap",
    kind: "tourism",
    icon: "☸️",
    shortName: "Chùa Vĩnh Tràng",
    name: "Chùa Vĩnh Tràng (Mỹ Tho — Kiến trúc Á Âu)",
    tag: "DI TÍCH QUỐC GIA · TỈNH ĐỒNG THÁP (TIỀN GIANG CŨ)",
    ward: "Mỹ Tho, Tỉnh Đồng Tháp",
    lat: 10.3627,
    lng: 106.3746,
    zoom: 17,
    desc: "Ngôi cổ tự danh tiếng bậc nhất vùng sông Tiền xây dựng thế kỷ 19, kết hợp tinh hoa kiến trúc Pháp – La Mã – Thái Lan – Khmer và Việt cổ."
  },
  {
    id: "mk_cau_rach_mieu",
    provinceId: "dong-thap",
    kind: "tourism",
    icon: "🚤",
    shortName: "Cù lao Thới Sơn – Rạch Miễu",
    name: "Cù lao Thới Sơn (Cồn Lân) & Cầu Rạch Miễu",
    tag: "MIỆT VƯỜN SÔNG TIỀN · TỈNH ĐỒNG THÁP",
    ward: "Mỹ Tho, Tỉnh Đồng Tháp",
    lat: 10.3430,
    lng: 106.3548,
    zoom: 15,
    desc: "Đi thuyền máy lướt sông Tiền qua Cù lao Thới Sơn, chèo xuồng ba lá trong rạch dừa nước, thưởng thức trà mật ong và nghe Đờn ca tài tử."
  },

  // ---------- TỈNH VĨNH LONG (Vĩnh Long + Bến Tre + Trà Vinh) ----------
  {
    id: "mk_cau_my_thuan",
    provinceId: "vinh-long",
    kind: "project",
    icon: "🌉",
    shortName: "Cầu Mỹ Thuận 1 & 2",
    name: "Cụm Cầu Dây Văng Mỹ Thuận 1 & Cao tốc Mỹ Thuận 2",
    tag: "HẠ TẦNG HUYẾT MẠCH · TỈNH VĨNH LONG",
    ward: "Vĩnh Long – Đồng Tháp",
    lat: 10.2708,
    lng: 105.9016,
    zoom: 15,
    desc: "Cửa ngõ giao thông biểu tượng bắc qua sông Tiền, nối liền tuyến cao tốc TP.HCM – Trung Lương – Mỹ Thuận – Cần Thơ – Cà Mau."
  },
  {
    id: "mk_con_phung",
    provinceId: "vinh-long",
    kind: "tourism",
    icon: "🥥",
    shortName: "Xứ Dừa – Cồn Phụng",
    name: "Khu Du lịch Cồn Phụng & Xứ Dừa Bến Tre",
    tag: "MIỆT VƯỜN XỨ DỪA · TỈNH VĨNH LONG (BẾN TRE CŨ)",
    ward: "Tỉnh Vĩnh Long (Bến Tre cũ)",
    lat: 10.3338,
    lng: 106.3422,
    zoom: 15,
    desc: "Thiên đường sinh thái xứ dừa giữa sông Tiền nổi tiếng với nghề làm kẹo dừa thủ công, câu cá sấu, xe ngựa đường làng và kiến trúc Đạo Dừa."
  },
  {
    id: "mk_ao_ba_om",
    provinceId: "vinh-long",
    kind: "tourism",
    icon: "🌳",
    shortName: "Ao Bà Om (Trà Vinh)",
    name: "Danh thắng Quốc gia Ao Bà Om (Ao Vuông)",
    tag: "DI TÍCH QUỐC GIA · TỈNH VĨNH LONG (TRÀ VINH CŨ)",
    ward: "Tỉnh Vĩnh Long (Trà Vinh cũ)",
    lat: 9.9197,
    lng: 106.3036,
    zoom: 16,
    desc: "Hồ nước hình chữ nhật cổ kính bao quanh bởi hàng trăm cây dầu, cây sao cổ thụ hàng trăm năm tuổi uốn lượn rễ kỳ thú."
  },
  {
    id: "mk_chua_ang",
    provinceId: "vinh-long",
    kind: "tourism",
    icon: "🛕",
    shortName: "Chùa Âng (Trà Vinh)",
    name: "Chùa Âng — Ngôi Chùa Khmer Cổ Nhất Trà Vinh",
    tag: "DI TÍCH VĂN HÓA · TỈNH VĨNH LONG (TRÀ VINH CŨ)",
    ward: "Tỉnh Vĩnh Long (Trà Vinh cũ)",
    lat: 9.9178,
    lng: 106.3052,
    zoom: 17,
    desc: "Nằm sát bên Ao Bà Om và Bảo tàng Văn hóa Khmer, Chùa Âng rực rỡ nghệ thuật điêu khắc Angkor cổ điển hàng nghìn năm lịch sử."
  },
  {
    id: "mk_bien_ba_dong",
    provinceId: "vinh-long",
    kind: "tourism",
    icon: "🏖️",
    shortName: "Biển Ba Động",
    name: "Khu Du lịch Biển Ba Động & Điện gió Duyên Hải",
    tag: "DU LỊCH BIỂN · TỈNH VĨNH LONG (TRÀ VINH CŨ)",
    ward: "Duyên Hải, Tỉnh Vĩnh Long",
    lat: 9.6352,
    lng: 106.5648,
    zoom: 14,
    desc: "Bãi biển cát thoai thoải nổi tiếng vùng duyên hải Miền Tây với hàng dương xanh mát, cánh đồng điện gió ngoài khơi và hải sản tươi ngon."
  },

  // ---------- TỈNH TÂY NINH (Tây Ninh + Long An cũ) ----------
  {
    id: "mk_tan_lap",
    provinceId: "tay-ninh",
    kind: "tourism",
    icon: "🌿",
    shortName: "Làng nổi Tân Lập",
    name: "Làng Nổi Tân Lập — Con đường xuyên rừng tràm 5km",
    tag: "SINH THÁI ĐỒNG THÁP MƯỜI · TỈNH TÂY NINH (LONG AN CŨ)",
    ward: "Tỉnh Tây Ninh (Mộc Hóa, Long An cũ)",
    lat: 10.7429,
    lng: 105.9445,
    zoom: 15,
    desc: "Khu du lịch sinh thái nổi tiếng với con đường bê tông uốn lượn dài 5km xuyên rừng tràm ngập nước, tháp quan sát 38m và đầm sen bát ngát."
  },
  {
    id: "mk_nui_ba_den",
    provinceId: "tay-ninh",
    kind: "tourism",
    icon: "⛰️",
    shortName: "Núi Bà Đen",
    name: "Khu Du lịch Quốc gia Núi Bà Đen (Nóc nhà Nam Bộ)",
    tag: "DANH THẮNG QUỐC GIA · TỈNH TÂY NINH",
    ward: "Tỉnh Tây Ninh",
    lat: 11.3746,
    lng: 106.1745,
    zoom: 14,
    desc: "Ngọn núi cao nhất Nam Bộ (986m) với hệ thống cáp treo hiện đại, tượng Phật Bà Tây Bổ Đà Sơn bằng đồng cao kỷ lục châu Á và biển mây tuyệt đẹp."
  },
  {
    id: "mk_toa_thanh_tn",
    provinceId: "tay-ninh",
    kind: "tourism",
    icon: "🏛️",
    shortName: "Tòa Thánh Tây Ninh",
    name: "Tòa Thánh Cao Đài Tây Ninh",
    tag: "KIẾN TRÚC TÔN GIÁO · TỈNH TÂY NINH",
    ward: "Tỉnh Tây Ninh",
    lat: 11.3145,
    lng: 106.1355,
    zoom: 16,
    desc: "Công trình kiến trúc tôn giáo đồ sộ, độc đáo bậc nhất Việt Nam với sắc màu rực rỡ, hàng cột rồng uy nghiêm và khuôn viên nội ô rộng lớn."
  }
];

function pointInRing(lat, lng, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const yi = ring[i][0], xi = ring[i][1];
    const yj = ring[j][0], xj = ring[j][1];
    const intersect = (yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function findMekongProvinceAt(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  for (const p of MEKONG_PROVINCES_6) {
    if (p.bbox) {
      const [minLat, minLng, maxLat, maxLng] = p.bbox;
      if (lat < minLat - 0.05 || lat > maxLat + 0.05 || lng < minLng - 0.05 || lng > maxLng + 0.05) continue;
    }
    for (const ring of p.rings || []) {
      if (pointInRing(lat, lng, ring)) return p;
    }
  }
  // Fallback gần nhất nếu bấm ngay vùng biển/đảo nhỏ ven bờ Miền Tây
  if (lat >= MEKONG_BOUNDS.minLat && lat <= MEKONG_BOUNDS.maxLat && lng >= MEKONG_BOUNDS.minLng && lng <= MEKONG_BOUNDS.maxLng) {
    let best = null, bestD = Infinity;
    for (const p of MEKONG_PROVINCES_6) {
      const d = (p.lat - lat) ** 2 + (p.lng - lng) ** 2;
      if (d < bestD) { bestD = d; best = p; }
    }
    return best;
  }
  return null;
}

export function getMekongProvinceById(id) {
  const norm = normalizeVi(id || "").replace(/\s+/g, "-");
  return MEKONG_PROVINCES_6.find(
    (p) =>
      p.id === norm ||
      normalizeVi(p.name) === normalizeVi(id) ||
      p.oldProvinces.some((old) => normalizeVi(old) === normalizeVi(id))
  ) || null;
}

export function buildMekongProvincesGeoJson() {
  return {
    type: "FeatureCollection",
    features: MEKONG_PROVINCES_6.flatMap((p) =>
      (p.rings || []).map((ring) => ({
        type: "Feature",
        properties: {
          id: p.id,
          name: p.name,
          color: p.color,
          isPrimary: p.isPrimary ? 1 : 0,
          mergedSummary: p.mergedSummary
        },
        geometry: {
          type: "Polygon",
          coordinates: [ring.map(([la, ln]) => [ln, la])]
        }
      }))
    )
  };
}

export function searchMekongEntities(rawQuery) {
  const q = normalizeVi(rawQuery);
  if (!q || q.length < 2) return [];
  const results = [];

  for (const p of MEKONG_PROVINCES_6) {
    const hay = normalizeVi([p.name, p.shortName, p.mergedSummary, ...p.oldProvinces, p.adminCenter].join(" "));
    if (hay.includes(q)) {
      results.push({
        id: `prov_${p.id}`,
        provinceId: p.id,
        isProvince: true,
        icon: p.icon,
        name: p.name,
        shortName: p.shortName,
        tag: `TỈNH/THÀNH MIỀN TÂY · ${p.totalUnits} ĐVHC`,
        lat: p.lat,
        lng: p.lng,
        zoom: p.zoom,
        desc: `${p.mergedSummary} · ${p.areaKm2.toLocaleString("vi-VN")} km² · ${p.population.toLocaleString("vi-VN")} dân · TTHC: ${p.adminCenter}.`,
        mergeInfo: {
          mergedFrom: p.oldProvinces.map((x) => `Tỉnh/TP ${x} cũ`),
          hamlets: [`${p.totalUnits} ĐVHC cấp xã: ${p.unitBreakdown}`, `Trung tâm hành chính: ${p.adminCenter}`],
          note: p.desc
        }
      });
    }
  }

  for (const hl of MEKONG_HIGHLIGHTS) {
    const hay = normalizeVi([hl.name, hl.shortName, hl.ward, hl.tag, hl.desc].join(" "));
    if (hay.includes(q)) {
      results.push({ ...hl });
    }
  }
  return results;
}
