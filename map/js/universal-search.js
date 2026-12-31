import { normalizeVi } from "./merged-admin.js";

/* ============================================================================
   7 NHÓM CHÍNH · 29 HẠNG MỤC TÌM KIẾM CHUẨN GOOGLE MAPS (v18.5)
   - Bật/tắt độc lập, chạy song song, tự liệt kê số lượng theo khung bản đồ
   - Tự tách bộ lọc nhanh: "đang mở cửa", "gần đây", "đánh giá cao"
   ============================================================================ */

export const GM_CATEGORY_GROUPS = [
  { id: "dining", icon: "🍽️", label: "1. Ăn uống & Giải khát", short: "Ăn uống" },
  { id: "shopping", icon: "🛍️", label: "2. Mua sắm", short: "Mua sắm" },
  { id: "services", icon: "🧰", label: "3. Dịch vụ & Đời sống", short: "Dịch vụ" },
  { id: "transport", icon: "🚗", label: "4. Giao thông & Di chuyển", short: "Giao thông" },
  { id: "health", icon: "🏥", label: "5. Y tế & Sức khỏe", short: "Y tế" },
  { id: "civic", icon: "🏦", label: "6. Tài chính & Hành chính", short: "Hành chính" },
  { id: "culture", icon: "🎭", label: "7. Giải trí, Văn hóa & Tâm linh", short: "Giải trí" }
];

export const POI_LAYERS = [
  /* --- NHÓM 1: ĂN UỐNG & GIẢI KHÁT --- */
  {
    id: "food",
    groupId: "dining",
    group: "1. Ăn uống & Giải khát",
    icon: "🍜",
    label: "Nhà hàng, Quán ăn & Ăn vặt",
    short: "Nhà hàng/Ăn",
    gmQuery: "nhà hàng quán ăn",
    color: "#f97316",
    overpassClauses: ['nwr["amenity"~"^(restaurant|fast_food|food_court|ice_cream)$"]'],
    keywords: [
      "nha hang", "quan an", "an uong", "com", "com tam", "com chay", "chay", "pho", "bun", "hu tieu",
      "hai san", "lau", "nuong", "buffet", "mon au", "mon a", "ga ran", "pizza",
      "an vat", "quan an vat", "an sang", "giao do an", "mang di", "take away", "kem"
    ]
  },
  {
    id: "cafe",
    groupId: "dining",
    group: "1. Ăn uống & Giải khát",
    icon: "☕",
    label: "Quán cà phê & Trà sữa",
    short: "Cafe/Trà sữa",
    gmQuery: "quán cafe trà sữa",
    color: "#d97706",
    overpassClauses: ['nwr["amenity"="cafe"]', 'nwr["cuisine"~"coffee|bubble_tea|tea",i]'],
    keywords: ["cafe", "ca phe", "caphe", "coffee", "tra sua", "trasua", "nuoc giai khat", "sinh to", "tra chanh", "quan nuoc", "highlands", "phuc long"]
  },
  {
    id: "bar",
    groupId: "dining",
    group: "1. Ăn uống & Giải khát",
    icon: "🍻",
    label: "Quán bar, Pub & Bia club",
    short: "Bar/Pub",
    gmQuery: "quán bar pub",
    color: "#a855f7",
    overpassClauses: ['nwr["amenity"~"^(bar|pub|biergarten|nightclub)$"]'],
    keywords: ["bar", "quan bar", "pub", "bia club", "beer club", "lounge", "cocktail", "nhau", "quan nhau", "bia hoi", "craft beer"]
  },
  {
    id: "bakery",
    groupId: "dining",
    group: "1. Ăn uống & Giải khát",
    icon: "🥖",
    label: "Tiệm bánh & Đặc sản",
    short: "Tiệm bánh",
    gmQuery: "tiệm bánh mì bánh ngọt",
    color: "#ea580c",
    overpassClauses: ['nwr["shop"~"^(bakery|pastry|confectionery|seafood|butcher|greengrocer|deli|dairy|tea|coffee|spices|farm)$"]'],
    keywords: ["tiem banh", "banh mi", "banh ngot", "banh kem", "lo banh", "pastry", "dac san", "kho ca", "tom kho", "cua ca mau", "trai cay", "hai san tuoi"]
  },

  /* --- NHÓM 2: MUA SẮM --- */
  {
    id: "grocery",
    groupId: "shopping",
    group: "2. Mua sắm",
    icon: "🛒",
    label: "Siêu thị mini, Tạp hóa & Tiện lợi",
    short: "Tạp hóa/Mini",
    gmQuery: "tạp hóa cửa hàng tiện lợi",
    color: "#16a34a",
    overpassClauses: [
      'nwr["shop"~"^(convenience|general|variety_store|kiosk|beverages|alcohol|tobacco|wholesale|mini_mart)$"]',
      'nwr["name"~"tạp\\\\s*hóa|tap\\\\s*hoa|bách\\\\s*hóa|bach\\\\s*hoa|winmart|tiện\\\\s*lợi|mini\\\\s*mart|minimart|đại\\\\s*lý\\\\s*tạp",i]'
    ],
    keywords: ["tap hoa", "taphoa", "tiem tap hoa", "cua hang tien loi", "bach hoa", "bach hoa xanh", "mini mart", "minimart", "winmart", "gs25", "circle k", "sieu thi mini"]
  },
  {
    id: "market",
    groupId: "shopping",
    group: "2. Mua sắm",
    icon: "🏬",
    label: "Siêu thị, TTTM & Chợ",
    short: "Chợ/Siêu thị",
    gmQuery: "siêu thị trung tâm thương mại chợ",
    color: "#15803d",
    overpassClauses: ['nwr["amenity"="marketplace"]', 'nwr["shop"~"^(supermarket|department_store|mall)$"]'],
    keywords: ["cho", "sieu thi", "trung tam thuong mai", "tttm", "coopmart", "sense city", "vincom", "go!", "big c", "lotte mart", "mua sam"]
  },
  {
    id: "fashion",
    groupId: "shopping",
    group: "2. Mua sắm",
    icon: "👗",
    label: "Thời trang & Phụ kiện",
    short: "Thời trang",
    gmQuery: "shop thời trang quần áo giày dép",
    color: "#db2777",
    overpassClauses: ['nwr["shop"~"^(clothes|shoes|bag|fashion|jewelry|watches|optician|boutique|leather|tailor|baby_goods)$"]'],
    keywords: ["thoi trang", "quan ao", "shop quan ao", "giay dep", "tui xach", "phu kien", "trang suc", "tiem vang", "dong ho", "mat kinh", "tiem may", "me va be"]
  },
  {
    id: "electronics",
    groupId: "shopping",
    group: "2. Mua sắm",
    icon: "📱",
    label: "Điện tử, Điện thoại & Gia dụng",
    short: "Điện tử/Máy",
    gmQuery: "cửa hàng điện thoại điện máy gia dụng",
    color: "#2563eb",
    overpassClauses: ['nwr["shop"~"^(electronics|mobile_phone|computer|telecommunication|appliance|hifi|houseware|electrical|camera)$"]'],
    keywords: ["dien tu", "gia dung", "do dien", "cua hang dien tu", "cua hang dien may", "cua hang do dien", "dien thoai", "may tinh", "laptop", "the gioi di dong", "fpt shop", "cellphones", "dien may", "dien may xanh", "loa", "camera"]
  },
  {
    id: "books_cosmetics",
    groupId: "shopping",
    group: "2. Mua sắm",
    icon: "📚",
    label: "Nhà sách, Mỹ phẩm & Quà tặng",
    short: "Sách/Mỹ phẩm",
    gmQuery: "nhà sách mỹ phẩm văn phòng phẩm",
    color: "#e11d48",
    overpassClauses: ['nwr["shop"~"^(books|stationery|cosmetics|perfumery|gift|toys|florist|sports|music|art)$"]'],
    keywords: ["nha sach", "sach", "van phong pham", "my pham", "nuoc hoa", "qua tang", "do choi", "shop hoa", "hoa tuoi", "fahasa"]
  },
  {
    id: "hardware",
    groupId: "shopping",
    group: "2. Mua sắm",
    icon: "🧱",
    label: "Vật tư, Xây dựng & Nội thất",
    short: "VLXD/Vật tư",
    gmQuery: "cửa hàng vật tư xây dựng nội thất",
    color: "#b45309",
    overpassClauses: ['nwr["shop"~"^(hardware|doityourself|paint|tiles|trade|furniture|interior_decoration|agrarian|garden_centre|gas|lighting|bathroom_furnishing)$"]'],
    keywords: ["vat tu", "vat lieu", "vlxd", "xay dung", "sat thep", "son", "gach men", "noi that", "dien nuoc", "vat tu nong nghiep", "thuc an tom", "thuy san", "cay canh", "dai ly gas"]
  },

  /* --- NHÓM 3: DỊCH VỤ & TIỆN ÍCH ĐỜI SỐNG --- */
  {
    id: "beauty",
    groupId: "services",
    group: "3. Dịch vụ & Đời sống",
    icon: "💇",
    label: "Làm đẹp (Cắt tóc, Salon, Spa, Nail)",
    short: "Tóc/Spa/Nail",
    gmQuery: "tiệm cắt tóc salon spa nail",
    color: "#c026d3",
    overpassClauses: ['nwr["shop"~"^(hairdresser|beauty|massage|tattoo)$"]', 'nwr["amenity"="spa"]'],
    keywords: ["lam dep", "cat toc", "tiem toc", "barber", "salon", "spa", "nail", "lam mong", "massage", "tham my", "goi dau"]
  },
  {
    id: "repair",
    groupId: "services",
    group: "3. Dịch vụ & Đời sống",
    icon: "🔧",
    label: "Sửa chữa & Bảo trì (Xe, Điện lạnh, ĐT)",
    short: "Sửa chữa",
    gmQuery: "sửa xe sửa điện lạnh sửa điện thoại",
    color: "#64748b",
    overpassClauses: [
      'nwr["shop"~"^(car_repair|motorcycle_repair|motorcycle|car|tyres|car_parts|bicycle|electronics_repair|mobile_phone_repair|locksmith)$"]',
      'nwr["craft"~"^(electronics_repair|hvac|plumber|electrician|locksmith|shoemaker|watchmaker|key_cutter)$"]'
    ],
    keywords: [
      "sua chua", "bao tri", "sua xe", "sua xe may", "sua o to", "va xe", "gara", "garage", "thay nhot", "lop xe", "vo xe", "head honda", "yamaha",
      "dien lanh", "sua dien lanh", "sua may lanh", "sua tu lanh", "sua dien thoai", "sua may tinh", "sua laptop", "tho khoa", "sua dien nuoc"
    ]
  },
  {
    id: "laundry",
    groupId: "services",
    group: "3. Dịch vụ & Đời sống",
    icon: "🧺",
    label: "Giặt ủi & Giặt sấy",
    short: "Giặt ủi",
    gmQuery: "tiệm giặt ủi giặt sấy",
    color: "#0ea5e9",
    overpassClauses: [
      'nwr["shop"~"^(laundry|dry_cleaning)$"]',
      'nwr["amenity"="laundry"]',
      'nwr["name"~"giặt\\\\s*(ủi|sấy|là|hấp)|giat\\\\s*(ui|say|la)|laundry",i]'
    ],
    keywords: ["giat ui", "giat say", "giat la", "giat hap", "tiem giat", "laundry"]
  },
  {
    id: "hotel",
    groupId: "services",
    group: "3. Dịch vụ & Đời sống",
    icon: "🏨",
    label: "Khách sạn, Resort, Nhà nghỉ & Homestay",
    short: "Khách sạn/NN",
    gmQuery: "khách sạn nhà nghỉ homestay",
    color: "#9333ea",
    overpassClauses: [
      'nwr["tourism"~"^(hotel|motel|guest_house|hostel|resort|camp_site|chalet)$"]',
      'nwr["name"~"nhà\\\\s*nghỉ|nhà\\\\s*nghĩ|nha\\\\s*nghi|khách\\\\s*sạn|khach\\\\s*san|nhà\\\\s*khách|nhà\\\\s*trọ|homestay|motel|resort",i]'
    ],
    keywords: ["khach san", "nha nghi", "nha tro", "nha khach", "phong nghi", "qua dem", "homestay", "resort", "hotel", "motel", "luu tru"]
  },
  {
    id: "post",
    groupId: "services",
    group: "3. Dịch vụ & Đời sống",
    icon: "📦",
    label: "In ấn, Chuyển phát nhanh & Bưu điện",
    short: "Bưu điện/In ấn",
    gmQuery: "bưu điện chuyển phát nhanh in ấn photocopy",
    color: "#ca8a04",
    overpassClauses: ['nwr["amenity"="post_office"]', 'nwr["office"="logistics"]', 'nwr["shop"~"^(copyshop|photo)$"]', 'nwr["craft"="printer"]'],
    keywords: ["buu dien", "buu cuc", "viettel post", "ghtk", "ghn", "j&t", "vnpost", "giao hang", "chuyen phat", "chuyen phat nhanh", "in an", "photocopy", "tiem photo", "dich vu doanh nghiep"]
  },
  {
    id: "office",
    groupId: "services",
    group: "3. Dịch vụ & Đời sống",
    icon: "🏢",
    label: "Công ty, Văn phòng & Công chứng",
    short: "Công ty/VP",
    gmQuery: "văn phòng công chứng công ty",
    color: "#4f46e5",
    overpassClauses: ['nwr["office"~"^(company|estate_agent|lawyer|notary|insurance|telecommunication|travel_agent|association|financial|coworking)$"]'],
    keywords: ["cong ty", "van phong", "cong chung", "luat su", "bat dong san", "bao hiem", "viettel", "vnpt", "mobifone", "doanh nghiep"]
  },

  /* --- NHÓM 4: GIAO THÔNG & DI CHUYỂN --- */
  {
    id: "fuel",
    groupId: "transport",
    group: "4. Giao thông & Di chuyển",
    icon: "⛽",
    label: "Trạm xăng & Trạm sạc xe điện",
    short: "Xăng/Sạc EV",
    gmQuery: "trạm xăng trạm sạc xe điện",
    color: "#ef4444",
    overpassClauses: [
      'nwr["amenity"~"^(fuel|charging_station)$"]',
      'nwr["name"~"trạm\\\\s*sạc|tram\\\\s*sac|vinfast|xăng\\\\s*dầu|petrolimex",i]'
    ],
    keywords: ["cay xang", "tram xang", "xang dau", "do xang", "petrolimex", "tram sac", "tram sac xe dien", "sac xe dien", "sac oto dien", "vinfast", "ev"]
  },
  {
    id: "parking",
    groupId: "transport",
    group: "4. Giao thông & Di chuyển",
    icon: "🅿️",
    label: "Bãi đậu xe (Ô tô & Xe máy)",
    short: "Bãi đậu xe",
    gmQuery: "bãi đậu xe ô tô xe máy",
    color: "#0369a1",
    overpassClauses: ['nwr["amenity"~"^(parking|motorcycle_parking|bicycle_parking|parking_entrance)$"]'],
    keywords: ["bai dau xe", "bai do xe", "bai giu xe", "gui xe", "dau xe o to", "parking", "nha xe"]
  },
  {
    id: "transport",
    groupId: "transport",
    group: "4. Giao thông & Di chuyển",
    icon: "🚌",
    label: "Xe buýt, Bến xe, Ga tàu & Sân bay",
    short: "Bến xe/Ga/Bay",
    gmQuery: "bến xe trạm xe buýt ga tàu sân bay",
    color: "#0284c7",
    overpassClauses: [
      'nwr["amenity"~"^(bus_station|ferry_terminal|taxi)$"]',
      'nwr["public_transport"~"^(station|platform)$"]',
      'nwr["highway"="bus_stop"]',
      'nwr["railway"~"^(station|halt)$"]',
      'nwr["aeroway"="aerodrome"]'
    ],
    keywords: ["tram xe buyt", "xe buyt", "bus", "ben xe", "nha xe", "phuong trang", "thanh buoi", "ga tau", "nha ga", "ben tau", "tau cao toc", "ben do", "pha", "san bay", "taxi"]
  },
  {
    id: "car_service",
    groupId: "transport",
    group: "4. Giao thông & Di chuyển",
    icon: "🚘",
    label: "Thuê xe & Rửa xe",
    short: "Thuê/Rửa xe",
    gmQuery: "rửa xe thuê xe tự lái thuê xe máy",
    color: "#0891b2",
    overpassClauses: [
      'nwr["amenity"~"^(car_wash|car_rental|bicycle_rental|boat_rental)$"]',
      'nwr["name"~"rửa\\\\s*xe|rua\\\\s*xe|thuê\\\\s*xe|thue\\\\s*xe|cho\\\\s*thuê\\\\s*xe",i]'
    ],
    keywords: ["thue xe", "thue xe may", "thue o to", "thue xe tu lai", "cho thue xe", "rua xe", "rua xe o to", "rua xe may", "cham soc xe", "detailing"]
  },

  /* --- NHÓM 5: Y TẾ & SỨC KHỎE --- */
  {
    id: "health",
    groupId: "health",
    group: "5. Y tế & Sức khỏe",
    icon: "🏥",
    label: "Bệnh viện & Phòng khám (Đa khoa, Nha khoa)",
    short: "BV/Phòng khám",
    gmQuery: "bệnh viện phòng khám nha khoa",
    color: "#ec4899",
    overpassClauses: ['nwr["amenity"~"^(hospital|clinic|doctors|dentist|veterinary)$"]', 'nwr["healthcare"~"^(hospital|clinic|doctor|dentist|centre)$"]'],
    keywords: ["benh vien", "phong kham", "da khoa", "chuyen khoa", "nha khoa", "rang ham mat", "bac si", "tram y te", "cap cuu", "y te", "thu y", "kham benh"]
  },
  {
    id: "pharmacy",
    groupId: "health",
    group: "5. Y tế & Sức khỏe",
    icon: "💊",
    label: "Nhà thuốc & Hiệu thuốc",
    short: "Nhà thuốc",
    gmQuery: "nhà thuốc hiệu thuốc",
    color: "#10b981",
    overpassClauses: ['nwr["amenity"="pharmacy"]', 'nwr["shop"~"^(chemist|medical_supply)$"]'],
    keywords: ["nha thuoc", "hieu thuoc", "tiem thuoc", "thuoc tay", "long chau", "pharmacity", "an khang", "duoc", "thiet bi y te"]
  },
  {
    id: "fitness",
    groupId: "health",
    group: "5. Y tế & Sức khỏe",
    icon: "🏋️",
    label: "Phòng Gym, Yoga & Sân thể thao",
    short: "Gym/Thể thao",
    gmQuery: "phòng gym yoga sân thể thao",
    color: "#14b8a6",
    overpassClauses: ['nwr["leisure"~"^(fitness_centre|sports_centre|pitch|stadium|swimming_pool|track)$"]', 'nwr["sport"]'],
    keywords: ["gym", "phong gym", "tap gym", "yoga", "pilates", "san the thao", "the thao", "san bong", "bong da", "cau long", "pickleball", "tennis", "ho boi", "be boi", "san van dong"]
  },

  /* --- NHÓM 6: TÀI CHÍNH & HÀNH CHÍNH --- */
  {
    id: "bank",
    groupId: "civic",
    group: "6. Tài chính & Hành chính",
    icon: "🏧",
    label: "Ngân hàng & Cây ATM",
    short: "Ngân hàng/ATM",
    gmQuery: "ngân hàng cây ATM",
    color: "#059669",
    overpassClauses: ['nwr["amenity"~"^(bank|atm|bureau_de_change)$"]'],
    keywords: ["atm", "cay atm", "ngan hang", "bank", "rut tien", "chuyen tien", "vietcombank", "bidv", "agribank", "vietinbank", "mb", "acb", "sacombank", "techcombank", "vpbank", "tpbank"]
  },
  {
    id: "gov",
    groupId: "civic",
    group: "6. Tài chính & Hành chính",
    icon: "🏛️",
    label: "Cơ quan nhà nước (UBND, Công an, Thuế)",
    short: "UBND/Công an",
    gmQuery: "UBND công an chi cục thuế cơ quan nhà nước",
    color: "#dc2626",
    overpassClauses: ['nwr["amenity"~"^(townhall|police|courthouse|fire_station|public_building)$"]', 'nwr["office"~"^(government|tax|administrative)$"]'],
    keywords: ["co quan nha nuoc", "ubnd", "uy ban nhan dan", "cong an", "canh sat", "pccc", "thue", "chi cuc thue", "toa an", "vien kiem sat", "kho bac", "hanh chinh cong", "buu cuc hanh chinh", "so ban nganh"]
  },
  {
    id: "education",
    groupId: "civic",
    group: "6. Tài chính & Hành chính",
    icon: "🎓",
    label: "Trường học & Trung tâm đào tạo",
    short: "Trường học",
    gmQuery: "trường học trung tâm đào tạo",
    color: "#f59e0b",
    overpassClauses: ['nwr["amenity"~"^(school|kindergarten|college|university|language_school|driving_school|library|music_school)$"]'],
    keywords: ["truong hoc", "trung tam dao tao", "mam non", "tieu hoc", "thcs", "thpt", "cap 1", "cap 2", "cap 3", "cao dang", "dai hoc", "anh ngu", "ngoai ngu", "lai xe", "thu vien"]
  },

  /* --- NHÓM 7: GIẢI TRÍ, VĂN HÓA & TÂM LINH --- */
  {
    id: "tourism",
    groupId: "culture",
    group: "7. Giải trí, Văn hóa & Tâm linh",
    icon: "📸",
    label: "Điểm tham quan, Di tích & Bảo tàng",
    short: "Tham quan",
    gmQuery: "điểm tham quan di tích lịch sử bảo tàng",
    color: "#0ea5e9",
    overpassClauses: ['nwr["tourism"~"^(attraction|museum|viewpoint|artwork|gallery|zoo|information)$"]', 'nwr["historic"]'],
    keywords: ["diem tham quan", "tham quan", "du lich", "di tich", "di tich lich su", "bao tang", "tuong dai", "check in", "khu du lich", "sinh thai", "vuon chim", "dien gio"]
  },
  {
    id: "entertainment",
    groupId: "culture",
    group: "7. Giải trí, Văn hóa & Tâm linh",
    icon: "🎬",
    label: "Rạp chiếu phim, Karaoke & Khu vui chơi",
    short: "Phim/Karaoke",
    gmQuery: "rạp chiếu phim karaoke khu vui chơi",
    color: "#8b5cf6",
    overpassClauses: [
      'nwr["amenity"~"^(cinema|karaoke_box|theatre|arts_centre|community_centre|casino)$"]',
      'nwr["leisure"~"^(amusement_arcade|bowling_alley|water_park|escape_game)$"]',
      'nwr["tourism"="theme_park"]'
    ],
    keywords: ["rap chieu phim", "xem phim", "cinema", "cgv", "lotte cinema", "karaoke", "khu vui choi", "vui choi", "giai tri", "bida", "billiards", "bowling", "cong vien nuoc", "nha van hoa"]
  },
  {
    id: "park_beach",
    groupId: "culture",
    group: "7. Giải trí, Văn hóa & Tâm linh",
    icon: "🌳",
    label: "Công viên & Bãi biển",
    short: "Công viên/Biển",
    gmQuery: "công viên bãi biển",
    color: "#22c55e",
    overpassClauses: ['nwr["leisure"~"^(park|garden|playground|nature_reserve)$"]', 'nwr["natural"="beach"]'],
    keywords: ["cong vien", "bai bien", "bien", "quang truong", "vuon hoa", "san choi", "khu bao ton"]
  },
  {
    id: "worship",
    groupId: "culture",
    group: "7. Giải trí, Văn hóa & Tâm linh",
    icon: "🛕",
    label: "Cơ sở tôn giáo (Chùa, Nhà thờ, Miếu)",
    short: "Chùa/Nhà thờ",
    gmQuery: "chùa nhà thờ miếu đình",
    color: "#eab308",
    overpassClauses: ['nwr["amenity"="place_of_worship"]'],
    keywords: ["chua", "nha tho", "dinh", "mieu", "thanh that", "cao dai", "phat giao", "cong giao", "tin lanh", "ton giao", "tam linh", "co so ton giao"]
  },
  {
    id: "other",
    groupId: "culture",
    group: "7. Giải trí, Văn hóa & Tâm linh",
    icon: "📌",
    label: "Địa điểm & Cửa hàng khác",
    short: "Khác",
    gmQuery: "địa điểm nổi bật",
    color: "#94a3b8",
    overpassClauses: ['nwr["shop"]["name"]', 'nwr["craft"]["name"]'],
    keywords: ["khac", "dia diem", "cua hang khac", "tiem", "xuong"]
  }
];

/* Tương thích ngược ID lớp cũ đã lưu trong localStorage */
const LEGACY_LAYER_ALIAS = {
  shopping: "fashion",
  leisure: "entertainment"
};

export function normalizePoiLayerIds(ids) {
  if (!Array.isArray(ids)) return [];
  const valid = new Set(POI_LAYERS.map((l) => l.id));
  const out = [];
  for (const raw of ids) {
    const mapped = LEGACY_LAYER_ALIAS[raw] || raw;
    if (valid.has(mapped) && !out.includes(mapped)) out.push(mapped);
  }
  return out;
}

export function getPoiLayer(id) {
  const mapped = LEGACY_LAYER_ALIAS[id] || id;
  return POI_LAYERS.find((l) => l.id === mapped) || POI_LAYERS[POI_LAYERS.length - 1];
}

/* Mở rộng các từ viết tắt phổ biến tiếng Việt (nn, ks, cf, ubnd, bv, ca, ql, p., x.) */
const VI_ABBR_RULES = [
  [/\bnn\b/g, "nha nghi"],
  [/\bks\b/g, "khach san"],
  [/\b(cf|cfe|caphe)\b/g, "cafe"],
  [/\bubnd\b/g, "uy ban nhan dan"],
  [/\bbv\b/g, "benh vien"],
  [/\bca\b/g, "cong an"],
  [/\btttm\b/g, "trung tam thuong mai"],
  [/\bvlxd\b/g, "vat lieu xay dung"],
  [/\bql(\d+)/g, "quoc lo $1"],
  [/\bdt(\d+)/g, "duong tinh $1"],
  [/\bp\.\s*/g, "phuong "],
  [/\bx\.\s*/g, "xa "],
  [/\btt\.\s*/g, "thi tran "],
  [/\bcm\b/g, "ca mau"],
  [/\bbl\b/g, "bac lieu"]
];

export function expandViQueryNorm(rawQuery) {
  let norm = normalizeVi(rawQuery);
  for (const [re, rep] of VI_ABBR_RULES) norm = norm.replace(re, rep);
  return norm.replace(/\s+/g, " ").trim();
}

/* Tạo regex khớp cả tiếng Việt có dấu lẫn không dấu khi truy vấn Overpass OSM */
const VI_CHAR_MAP = {
  a: "[aàáảãạăằắẳẵặâầấẩẫậ]",
  e: "[eèéẻẽẹêềếểễệ]",
  i: "[iìíỉĩị]",
  o: "[oòóỏõọôồốổỗộơờớởỡợ]",
  u: "[uùúủũụưừứửữự]",
  y: "[yỳýỷỹỵ]",
  d: "[dđ]"
};

export function buildViDiacriticRegex(rawQuery) {
  const norm = expandViQueryNorm(rawQuery).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!norm) return "";
  const tokens = norm.split(" ").filter((t) => t.length >= 2).slice(0, 4);
  if (!tokens.length) return "";
  return tokens
    .map((tok) =>
      tok
        .split("")
        .map((ch) => VI_CHAR_MAP[ch] || ch)
        .join("")
    )
    .join(".*");
}

/* Tách bộ lọc nhanh chuẩn Google Maps: "gần đây", "đang mở cửa", "đánh giá cao" */
export function parseNearbyQuery(rawQuery) {
  const orig = String(rawQuery || "").trim();
  const norm = expandViQueryNorm(orig);

  const nearbyRe = /\b(gan day|gan nhat|gan toi|xung quanh|quanh day|lan can|near me|nearby)\b/g;
  const openNowRe = /\b(dang mo cua|dang mo|mo cua|mo 24\/7|mo 24h|24\/7|open now)\b/g;
  const topRatedRe = /\b(danh gia cao|uy tin|ngon nhat|tot nhat|noi tieng|chat luong|4 sao|5 sao|top rated|best)\b/g;

  const isNearby = nearbyRe.test(norm);
  const isOpenNow = openNowRe.test(norm);
  const isTopRated = topRatedRe.test(norm);

  const cleanNorm = norm
    .replace(nearbyRe, " ")
    .replace(openNowRe, " ")
    .replace(topRatedRe, " ")
    .replace(/\s+/g, " ")
    .trim();

  const stripOrigRe = /(gần\s*đây|gần\s*nhất|gần\s*tôi|xung\s*quanh|quanh\s*đây|lân\s*cận|gan\s*day|gan\s*nhat|gan\s*toi|xung\s*quanh|quanh\s*day|lan\s*can|near\s*me|nearby|đang\s*mở\s*cửa|đang\s*mở|mở\s*cửa|mở\s*24\/7|mở\s*24h|dang\s*mo\s*cua|dang\s*mo|mo\s*cua|open\s*now|đánh\s*giá\s*cao|uy\s*tín|ngon\s*nhất|tốt\s*nhất|danh\s*gia\s*cao|top\s*rated)/gi;
  const cleanOrig = (isNearby || isOpenNow || isTopRated)
    ? orig.replace(stripOrigRe, " ").replace(/\s+/g, " ").trim()
    : orig;

  const modifiers = [];
  if (isNearby) modifiers.push("gần đây");
  if (isOpenNow) modifiers.push("đang mở cửa");
  if (isTopRated) modifiers.push("đánh giá cao");

  return {
    isNearby,
    isOpenNow,
    isTopRated,
    modifiers,
    cleanQuery: cleanOrig || cleanNorm,
    cleanNorm
  };
}

export function buildGoogleMapsQueryWithFilters(baseQuery, { isOpenNow = false, isTopRated = false, isNearby = false } = {}) {
  const base = String(baseQuery || "tạp hóa").trim() || "tạp hóa";
  const normBase = normalizeVi(base);
  const parts = [base];
  if (isOpenNow && !normBase.includes("mo cua")) parts.push("đang mở cửa");
  if (isTopRated && !normBase.includes("danh gia cao")) parts.push("đánh giá cao");
  if (isNearby && !normBase.includes("gan day") && !isOpenNow && !isTopRated) parts.push("gần đây");
  return parts.join(" ");
}

/* Kiểm tra nhanh opening_hours OSM (24/7 hoặc khung giờ HH:MM-HH:MM đơn giản) */
export function estimateOsmOpenNow(openingHours) {
  const raw = String(openingHours || "").trim();
  if (!raw) return null;
  if (/24\/7|00:00-24:00|0:00-24:00/i.test(raw)) return true;
  const m = raw.match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);
  if (!m) return null;
  const now = new Date();
  const curMin = now.getHours() * 60 + now.getMinutes();
  const startMin = parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  let endMin = parseInt(m[3], 10) * 60 + parseInt(m[4], 10);
  if (endMin <= startMin) return curMin >= startMin || curMin <= endMin;
  return curMin >= startMin && curMin <= endMin;
}

/* Chấm điểm độ khớp chính xác giữa địa điểm và từ khóa (ưu tiên khớp tên + đa token + bộ lọc + gần tâm) */
export function scoreSearchCandidate(
  item,
  rawQuery,
  { intentId = null, preferDistance = false, isOpenNow = false, isTopRated = false } = {}
) {
  const normQ = expandViQueryNorm(rawQuery);
  const nameN = expandViQueryNorm(item.name || "");
  const shortN = expandViQueryNorm(item.shortName || "");
  const addrN = expandViQueryNorm(`${item.address || ""} ${item.ward || ""}`);
  const descN = expandViQueryNorm(`${item.tag || ""} ${item.desc || ""} ${item.phone || ""}`);

  let score = 0;
  if (intentId && item.layerId === intentId) score += 45;
  if (item.exactCoordHit) score += 260;

  if (normQ) {
    const tokens = normQ.split(" ").filter(Boolean);
    if (nameN === normQ || shortN === normQ) score += 160;
    else if (nameN.startsWith(normQ) || shortN.startsWith(normQ)) score += 120;
    else if (nameN.includes(normQ) || shortN.includes(normQ)) score += 92;
    else {
      const nameHits = tokens.filter((t) => nameN.includes(t) || shortN.includes(t)).length;
      if (nameHits === tokens.length && tokens.length > 0) score += 78;
      else if (nameHits > 0) score += Math.round((nameHits / tokens.length) * 48);
    }

    const fullHay = `${nameN} ${shortN} ${addrN} ${descN}`;
    const fullHits = tokens.filter((t) => fullHay.includes(t)).length;
    if (fullHits === tokens.length && tokens.length > 0) score += 34;
    else if (fullHits > 0) score += Math.round((fullHits / tokens.length) * 18);

    if (addrN.includes(normQ)) score += 28;
  }

  // Điểm thưởng bộ lọc "Đang mở cửa" & "Đánh giá cao"
  if (isOpenNow) {
    if (item.openNow === true) score += 85;
    else if (item.openNow === false) score -= 90;
  }
  if (isTopRated && Number.isFinite(item.rating)) {
    score += Math.round(item.rating * 24 + Math.min(30, Math.log10((item.ratingCount || 1) + 1) * 14));
  }

  // Điểm thưởng độ gần (tối đa +26 cho tìm tên riêng, hoặc thống trị nếu preferDistance = true)
  const distKm = Number.isFinite(item.dist) ? item.dist / 1000 : 80;
  const proxBonus = preferDistance
    ? Math.max(0, 180 - distKm * 6)
    : Math.max(0, 26 - Math.min(26, distKm * 0.45));

  return score + proxBonus;
}

/* Nhận diện ý định tìm kiếm ngành hàng tự nhiên theo độ khớp dài nhất (Longest Match) */
export function detectPoiLayerIntent(rawQuery) {
  const { cleanNorm } = parseNearbyQuery(rawQuery);
  const q = cleanNorm || normalizeVi(rawQuery);
  if (!q || q.length < 2) return null;
  let bestLayer = null;
  let bestScore = 0;
  for (const layer of POI_LAYERS) {
    if (layer.id === "other") continue;
    const lbl = normalizeVi(layer.label);
    const sh = normalizeVi(layer.short);
    if (sh === q) return layer;
    if (lbl.includes(q) && q.length > bestScore) { bestScore = q.length; bestLayer = layer; }
    for (const kw of layer.keywords) {
      if (q.includes(kw) && kw.length > bestScore) {
        bestScore = kw.length;
        bestLayer = layer;
      } else if (q.length >= 4 && kw.includes(q) && q.length - 1 > bestScore) {
        bestScore = q.length - 1;
        bestLayer = layer;
      }
    }
  }
  return bestLayer;
}

export function classifyOsmElementToLayer(tags, requestedIds = null) {
  const am = tags.amenity || "";
  const sh = tags.shop || "";
  const to = tags.tourism || "";
  const le = tags.leisure || "";
  const of = tags.office || "";
  const hi = tags.historic || "";
  const ae = tags.aeroway || "";
  const pt = tags.public_transport || "";
  const hw = tags.highway || "";
  const rw = tags.railway || "";
  const hc = tags.healthcare || "";
  const cr = tags.craft || "";
  const na = tags.natural || "";
  const cu = (tags.cuisine || "").toLowerCase();
  const normName = normalizeVi(tags["name:vi"] || tags.name || tags.brand || "");

  const candidates = [];
  // Nhóm 1: Ăn uống & Giải khát
  if (am === "cafe" || /coffee|bubble_tea|tea/.test(cu)) candidates.push("cafe");
  if (/^(bar|pub|biergarten|nightclub)$/.test(am)) candidates.push("bar");
  if (/^(restaurant|fast_food|food_court|ice_cream)$/.test(am)) candidates.push("food");
  if (/^(bakery|pastry|confectionery|seafood|butcher|greengrocer|deli|dairy|tea|coffee|spices|farm)$/.test(sh)) candidates.push("bakery");

  // Nhóm 2: Mua sắm
  if (
    /^(convenience|general|variety_store|kiosk|beverages|alcohol|tobacco|wholesale|mini_mart)$/.test(sh) ||
    /\b(tap hoa|bach hoa|winmart|minimart|mini mart|cua hang tien loi|dai ly tap hoa)\b/.test(normName)
  ) candidates.push("grocery");
  if (am === "marketplace" || /^(supermarket|department_store|mall)$/.test(sh)) candidates.push("market");
  if (/^(clothes|shoes|bag|fashion|jewelry|watches|optician|boutique|leather|tailor|baby_goods)$/.test(sh)) candidates.push("fashion");
  if (/^(electronics|mobile_phone|computer|telecommunication|appliance|hifi|houseware|electrical|camera)$/.test(sh)) candidates.push("electronics");
  if (/^(books|stationery|cosmetics|perfumery|gift|toys|florist|sports|music|art)$/.test(sh)) candidates.push("books_cosmetics");
  if (/^(hardware|doityourself|paint|tiles|trade|furniture|interior_decoration|agrarian|garden_centre|gas|lighting|bathroom_furnishing)$/.test(sh)) candidates.push("hardware");

  // Nhóm 3: Dịch vụ & Đời sống
  if (/^(hairdresser|beauty|massage|tattoo)$/.test(sh) || am === "spa") candidates.push("beauty");
  if (
    /^(laundry|dry_cleaning)$/.test(sh) ||
    am === "laundry" ||
    /\b(giat ui|giat say|giat la|giat hap|laundry)\b/.test(normName)
  ) candidates.push("laundry");
  if (
    /^(car_repair|motorcycle_repair|motorcycle|car|tyres|car_parts|bicycle|electronics_repair|mobile_phone_repair|locksmith)$/.test(sh) ||
    /^(electronics_repair|hvac|plumber|electrician|locksmith|shoemaker|watchmaker|key_cutter)$/.test(cr)
  ) candidates.push("repair");
  if (
    /^(hotel|motel|guest_house|hostel|resort|camp_site|chalet)$/.test(to) ||
    /\b(nha nghi|nha khach|nha tro|khach san|homestay|motel|resort|hotel)\b/.test(normName)
  ) candidates.push("hotel");
  if (am === "post_office" || of === "logistics" || /^(copyshop|photo)$/.test(sh) || cr === "printer") candidates.push("post");
  if (of && !/^(logistics|government|tax|administrative)$/.test(of)) candidates.push("office");

  // Nhóm 4: Giao thông & Di chuyển
  if (/^(fuel|charging_station)$/.test(am) || /\b(tram sac|vinfast|petrolimex)\b/.test(normName)) candidates.push("fuel");
  if (/^(parking|motorcycle_parking|bicycle_parking|parking_entrance)$/.test(am)) candidates.push("parking");
  if (
    /^(car_wash|car_rental|bicycle_rental|boat_rental)$/.test(am) ||
    /\b(rua xe|thue xe)\b/.test(normName)
  ) candidates.push("car_service");
  if (/^(bus_station|ferry_terminal|taxi)$/.test(am) || /^(station|platform)$/.test(pt) || hw === "bus_stop" || /^(station|halt)$/.test(rw) || ae === "aerodrome") {
    candidates.push("transport");
  }

  // Nhóm 5: Y tế & Sức khỏe
  if (am === "pharmacy" || /^(chemist|medical_supply)$/.test(sh)) candidates.push("pharmacy");
  if (/^(hospital|clinic|doctors|dentist|veterinary)$/.test(am) || /^(hospital|clinic|doctor|dentist|centre)$/.test(hc)) candidates.push("health");
  if (/^(fitness_centre|sports_centre|pitch|stadium|swimming_pool|track)$/.test(le) || Boolean(tags.sport)) candidates.push("fitness");

  // Nhóm 6: Tài chính & Hành chính
  if (/^(bank|atm|bureau_de_change)$/.test(am)) candidates.push("bank");
  if (/^(townhall|police|courthouse|fire_station|public_building)$/.test(am) || /^(government|tax|administrative)$/.test(of)) candidates.push("gov");
  if (/^(school|kindergarten|college|university|language_school|driving_school|library|music_school)$/.test(am)) candidates.push("education");

  // Nhóm 7: Giải trí, Văn hóa & Tâm linh
  if (am === "place_of_worship") candidates.push("worship");
  if (/^(attraction|museum|viewpoint|artwork|gallery|zoo|information)$/.test(to) || hi) candidates.push("tourism");
  if (/^(cinema|karaoke_box|theatre|arts_centre|community_centre|casino)$/.test(am) || /^(amusement_arcade|bowling_alley|water_park|escape_game)$/.test(le) || to === "theme_park") {
    candidates.push("entertainment");
  }
  if (/^(park|garden|playground|nature_reserve)$/.test(le) || na === "beach") candidates.push("park_beach");

  if (!candidates.length) {
    if (sh || cr || am || to || le) candidates.push("other");
    else return null;
  }

  if (requestedIds && requestedIds.length) {
    const preferred = candidates.find((id) => requestedIds.includes(id));
    if (preferred) return preferred;
  }
  return candidates[0];
}

function haversineM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistShort(m) {
  return m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`;
}

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter"
];

async function runOverpass(query, timeoutMs = 14000) {
  for (const url of OVERPASS_ENDPOINTS) {
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), timeoutMs);
      const res = await fetch(url, {
        method: "POST",
        body: `data=${encodeURIComponent(query)}`,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: ctrl.signal
      });
      clearTimeout(tid);
      if (res.ok) {
        const json = await res.json();
        return json.elements || [];
      }
    } catch {}
  }
  return null;
}

function normalizeOverpassItems(elements, center, requestedIds = null) {
  const seen = new Set();
  const items = [];
  const countsByLayer = {};

  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const lat = el.lat ?? el.center?.lat;
    const lng = el.lon ?? el.center?.lon;
    if (typeof lat !== "number" || typeof lng !== "number") continue;

    const tags = el.tags || {};
    const layerId = classifyOsmElementToLayer(tags, requestedIds);
    if (!layerId) continue;
    if (requestedIds && !requestedIds.includes(layerId)) continue;
    const rawName = (tags.name || tags["name:vi"] || tags.brand || tags.operator || "").trim();
    if (layerId === "other" && !rawName) continue;

    const cfg = getPoiLayer(layerId);
    const name = rawName || `${cfg.short} #${i + 1}`;
    const dedupKey = `${layerId}|${normalizeVi(name)}|${lat.toFixed(4)}|${lng.toFixed(4)}`;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);

    const addr = [tags["addr:housenumber"], tags["addr:street"], tags["addr:suburb"]].filter(Boolean).join(" ");
    const phone = tags.phone || tags["contact:phone"] || "";
    const hours = tags.opening_hours || "";
    const openNow = estimateOsmOpenNow(hours);
    const dist = haversineM(center.lat, center.lng, lat, lng);
    const descParts = [];
    if (openNow === true) descParts.push("🟢 Đang mở");
    else if (openNow === false) descParts.push("🔴 Đã đóng");
    if (addr) descParts.push(`Địa chỉ: ${addr}`);
    if (hours) descParts.push(`Giờ mở cửa: ${hours}`);
    descParts.push(`Cách tâm ${formatDistShort(dist)}`);

    countsByLayer[layerId] = (countsByLayer[layerId] || 0) + 1;
    items.push({
      id: `poi_${el.id}`,
      layerId,
      icon: cfg.icon,
      color: cfg.color,
      name,
      phone,
      address: addr,
      openingHours: hours,
      openNow,
      tag: `${cfg.label.toUpperCase()} · CÁCH ${formatDistShort(dist).toUpperCase()}`,
      lat,
      lng,
      zoom: 18,
      closeZoom: 19,
      dist,
      desc: descParts.join(" · ")
    });
  }

  items.sort((a, b) => a.dist - b.dist);
  return { items, countsByLayer };
}

/* Giới hạn bbox tối đa ~9km x 9km quanh tâm để truy vấn Overpass siêu nhanh */
function clampBbox(bounds, center, maxSpanDeg = 0.085) {
  let s = bounds ? bounds.getSouth() : center.lat - 0.025;
  let w = bounds ? bounds.getWest() : center.lng - 0.025;
  let n = bounds ? bounds.getNorth() : center.lat + 0.025;
  let e = bounds ? bounds.getEast() : center.lng + 0.025;
  if (n - s > maxSpanDeg) { s = center.lat - maxSpanDeg / 2; n = center.lat + maxSpanDeg / 2; }
  if (e - w > maxSpanDeg) { w = center.lng - maxSpanDeg / 2; e = center.lng + maxSpanDeg / 2; }
  return `${s.toFixed(4)},${w.toFixed(4)},${n.toFixed(4)},${e.toFixed(4)}`;
}

const discoveryCache = new Map();

/* TỰ ĐỘNG QUÉT & TỰ LIỆT KÊ TẤT CẢ 7 NHÓM / 29 HẠNG MỤC ĐANG CÓ TRONG KHUNG BẢN ĐỒ */
export async function discoverAllCategoriesInBounds(bounds, center, forceRefresh = false) {
  const bboxStr = clampBbox(bounds, center, 0.08);
  const cacheKey = `${center.lat.toFixed(2)}_${center.lng.toFixed(2)}_${bboxStr.slice(0, 12)}`;
  if (!forceRefresh && discoveryCache.has(cacheKey)) {
    return discoveryCache.get(cacheKey);
  }

  const query = `[out:json][timeout:16];(
    nwr["amenity"]["name"](${bboxStr});
    nwr["amenity"~"^(cafe|restaurant|fast_food|bar|pub|fuel|charging_station|parking|bank|atm|pharmacy|hospital|clinic|dentist|marketplace|bus_station|ferry_terminal|post_office|place_of_worship|school|car_wash|car_rental|townhall|police|cinema|karaoke_box|laundry)$"](${bboxStr});
    nwr["shop"](${bboxStr});
    nwr["name"~"tạp\\\\s*hóa|bách\\\\s*hóa|winmart|tiện\\\\s*lợi|nhà\\\\s*nghỉ|nhà\\\\s*nghĩ|khách\\\\s*sạn|nhà\\\\s*khách|homestay|giặt\\\\s*ủi|trạm\\\\s*sạc|rửa\\\\s*xe",i](${bboxStr});
    nwr["tourism"]["name"](${bboxStr});
    nwr["leisure"]["name"](${bboxStr});
    nwr["office"]["name"](${bboxStr});
    nwr["historic"]["name"](${bboxStr});
    nwr["craft"]["name"](${bboxStr});
    nwr["natural"="beach"](${bboxStr});
  );out center 450;`;

  const elements = await runOverpass(query, 16000);
  if (!elements) return null;

  const result = normalizeOverpassItems(elements, center, null);
  discoveryCache.set(cacheKey, result);
  if (discoveryCache.size > 16) {
    const oldest = discoveryCache.keys().next().value;
    discoveryCache.delete(oldest);
  }
  return result;
}

const multiPoiCache = new Map();

/* Quét gộp các lớp POI đã chọn */
export async function fetchMultiPoiLayers(center, layerIds, radiusMeters = 2500, forceRefresh = false, bounds = null) {
  const ids = normalizePoiLayerIds(layerIds);
  if (!ids.length) return [];

  const gridKey = `${center.lat.toFixed(2)}_${center.lng.toFixed(2)}_${radiusMeters}_${ids.slice().sort().join(",")}`;
  if (!forceRefresh && multiPoiCache.has(gridKey)) {
    return multiPoiCache.get(gridKey);
  }

  if (ids.length >= 5) {
    const disc = await discoverAllCategoriesInBounds(bounds, center, forceRefresh);
    if (!disc) return null;
    const filtered = disc.items.filter((it) => ids.includes(it.layerId));
    multiPoiCache.set(gridKey, filtered);
    return filtered;
  }

  const clauses = [];
  ids.forEach((id) => {
    const cfg = getPoiLayer(id);
    cfg.overpassClauses.forEach((c) => {
      clauses.push(`${c}(around:${radiusMeters},${center.lat.toFixed(5)},${center.lng.toFixed(5)});`);
    });
  });

  const limit = Math.min(240, Math.max(60, ids.length * 45));
  const query = `[out:json][timeout:14];(${clauses.join("")});out center ${limit};`;
  const elements = await runOverpass(query, 14000);
  if (!elements) return null;

  const { items } = normalizeOverpassItems(elements, center, ids);
  multiPoiCache.set(gridKey, items);
  if (multiPoiCache.size > 24) {
    const firstKey = multiPoiCache.keys().next().value;
    multiPoiCache.delete(firstKey);
  }
  return items;
}

/* Tìm kiếm linh hoạt đa nguồn: ArcGIS + Photon + Nominatim + Overpass tên quán/ngành hàng */
export async function searchUniversalOnline(rawQuery, center) {
  const { isNearby, isOpenNow, isTopRated, cleanQuery } = parseNearbyQuery(rawQuery);
  const q = cleanQuery || String(rawQuery || "").trim();
  if (!q && !isNearby) return { results: [], intentLayer: null, isNearby: false, isOpenNow, isTopRated };

  const intentLayer = q ? detectPoiLayerIntent(q) : null;
  const inCaMauBounds = (lat, lng) => lat >= 8.45 && lat <= 9.70 && lng >= 104.55 && lng <= 105.98;

  if (!q && isNearby) {
    const disc = await discoverAllCategoriesInBounds(null, center, false);
    const items = disc ? disc.items.slice(0, 24) : [];
    return { results: items, intentLayer: null, isNearby: true, isOpenNow, isTopRated };
  }

  const hasProvinceHint = /\b(ca mau|bac lieu)\b/.test(expandViQueryNorm(q));
  const qWithCaMau = hasProvinceHint ? q : `${q}, Cà Mau`;

  const arcgisPromise = (async () => {
    try {
      const url = `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?f=json&singleLine=${encodeURIComponent(qWithCaMau)}&countryCode=VNM&searchExtent=104.55,8.45,105.98,9.70&location=${center.lng.toFixed(4)},${center.lat.toFixed(4)}&maxLocations=10`;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 5500);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(tid);
      if (!res.ok) return [];
      const data = await res.json();
      return (data.candidates || [])
        .map((c, idx) => {
          const lat = c.location?.y;
          const lng = c.location?.x;
          if (!Number.isFinite(lat) || !Number.isFinite(lng) || !inCaMauBounds(lat, lng)) return null;
          if ((c.score ?? 100) < 62) return null;
          const dist = haversineM(center.lat, center.lng, lat, lng);
          const addr = String(c.address || "").trim();
          const name = addr.split(",")[0].trim() || q;
          return {
            id: `arc_${idx}_${lat.toFixed(4)}_${lng.toFixed(4)}`,
            layerId: intentLayer?.id || null,
            icon: intentLayer ? intentLayer.icon : "🎯",
            name,
            address: addr,
            tag: `CHÍNH XÁC · CÁCH ${formatDistShort(dist).toUpperCase()}`,
            lat,
            lng,
            zoom: 18,
            closeZoom: 19,
            dist,
            desc: `${addr} · Cách tâm ${formatDistShort(dist)}`
          };
        })
        .filter(Boolean);
    } catch {
      return [];
    }
  })();

  const photonPromise = (async () => {
    try {
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(qWithCaMau)}&lat=${center.lat.toFixed(4)}&lon=${center.lng.toFixed(4)}&limit=12`;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 5200);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(tid);
      if (!res.ok) return [];
      const data = await res.json();
      return (data.features || [])
        .map((f, idx) => {
          const [lng, lat] = f.geometry?.coordinates || [];
          if (!Number.isFinite(lat) || !Number.isFinite(lng) || !inCaMauBounds(lat, lng)) return null;
          const p = f.properties || {};
          const name = p.name || [p.housenumber, p.street].filter(Boolean).join(" ") || q;
          const sub = [p.housenumber, p.street, p.locality, p.district, p.city].filter(Boolean).join(", ");
          const dist = haversineM(center.lat, center.lng, lat, lng);
          return {
            id: `ph_${idx}_${lat.toFixed(4)}_${lng.toFixed(4)}`,
            layerId: intentLayer?.id || null,
            icon: intentLayer ? intentLayer.icon : "📍",
            name,
            address: sub,
            tag: `TÌM THẤY · CÁCH ${formatDistShort(dist).toUpperCase()}`,
            lat,
            lng,
            zoom: 18,
            closeZoom: 19,
            dist,
            desc: sub ? `${sub} · Cách tâm ${formatDistShort(dist)}` : `Tỉnh Cà Mau · Cách tâm ${formatDistShort(dist)}`
          };
        })
        .filter(Boolean);
    } catch {
      return [];
    }
  })();

  const nomPromise = (async () => {
    try {
      const queries = hasProvinceHint ? [q] : [qWithCaMau, q];
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 6500);
      const calls = queries.map((nq) =>
        fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=10&countrycodes=vn&viewbox=104.55,9.70,105.98,8.45&bounded=1&q=${encodeURIComponent(nq)}`,
          { headers: { "Accept-Language": "vi" }, signal: ctrl.signal }
        ).then((r) => (r.ok ? r.json() : []))
      );
      const batches = await Promise.allSettled(calls);
      clearTimeout(tid);
      const arr = batches.flatMap((b) => (b.status === "fulfilled" && Array.isArray(b.value) ? b.value : []));
      return arr
        .map((item, idx) => {
          const lat = parseFloat(item.lat);
          const lng = parseFloat(item.lon);
          if (!Number.isFinite(lat) || !Number.isFinite(lng) || !inCaMauBounds(lat, lng)) return null;
          const dist = haversineM(center.lat, center.lng, lat, lng);
          return {
            id: `nom_${idx}_${item.place_id}`,
            layerId: intentLayer?.id || null,
            icon: intentLayer ? intentLayer.icon : "🔎",
            name: item.display_name.split(",")[0],
            address: item.display_name,
            tag: `BẢN ĐỒ · CÁCH ${formatDistShort(dist).toUpperCase()}`,
            lat,
            lng,
            zoom: 17,
            closeZoom: 19,
            dist,
            desc: `${item.display_name} · Cách tâm ${formatDistShort(dist)}`
          };
        })
        .filter(Boolean);
    } catch {
      return [];
    }
  })();

  const viRegex = buildViDiacriticRegex(q);
  const overpassPromise = intentLayer && expandViQueryNorm(q).split(" ").length <= 3
    ? fetchMultiPoiLayers(center, [intentLayer.id], 4500).then((r) => (Array.isArray(r) ? r.slice(0, 20) : []))
    : viRegex && viRegex.length >= 3
      ? runOverpass(`[out:json][timeout:10];(nwr["name"~"${viRegex}",i](around:12000,${center.lat.toFixed(5)},${center.lng.toFixed(5)});nwr["addr:street"~"${viRegex}",i](around:8000,${center.lat.toFixed(5)},${center.lng.toFixed(5)}););out center 24;`, 8500)
          .then((els) => (els ? normalizeOverpassItems(els, center, null).items.slice(0, 18) : []))
      : Promise.resolve([]);

  const [arcHits, photonHits, nomHits, ovpHits] = await Promise.all([arcgisPromise, photonPromise, nomPromise, overpassPromise]);
  const merged = [...arcHits, ...ovpHits, ...photonHits, ...nomHits];

  const out = [];
  const seen = [];
  for (const item of merged) {
    const nKey = normalizeVi(item.name);
    const dup = seen.some(
      (s) => (s.nKey === nKey && haversineM(s.lat, s.lng, item.lat, item.lng) < 110) || haversineM(s.lat, s.lng, item.lat, item.lng) < 30
    );
    if (!dup) {
      seen.push({ nKey, lat: item.lat, lng: item.lng });
      out.push(item);
    }
  }
  const preferDistance = isNearby || (Boolean(intentLayer) && expandViQueryNorm(q).split(" ").length <= 3);
  out.sort(
    (a, b) =>
      scoreSearchCandidate(b, q, { intentId: intentLayer?.id, preferDistance, isOpenNow, isTopRated }) -
      scoreSearchCandidate(a, q, { intentId: intentLayer?.id, preferDistance, isOpenNow, isTopRated })
  );

  return { results: out.slice(0, 24), intentLayer, isNearby, isOpenNow, isTopRated };
}

/* Mã hóa UTF-8 sang Base64 URL-safe cho Google Maps Embed (miễn phí 100%, không cần API Key) */
function encodeUtf8Base64Url(str) {
  const bytes = new TextEncoder().encode(String(str || ""));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/* Tạo URL nhúng trực tiếp danh sách tìm kiếm Google Maps (hỗ trợ cả bộ lọc "đang mở cửa" / "đánh giá cao") */
export function buildGoogleMapsSearchEmbedUrl(query, lat, lng, zoom = 16) {
  const cleanQ = String(query || "tạp hóa").trim() || "tạp hóa";
  const b64 = encodeUtf8Base64Url(cleanQ);
  const spanM = zoom >= 17 ? 1600 : zoom === 16 ? 3200 : 6500;
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m12!1m8!1m3!1d${spanM}!2d${Number(lng).toFixed(6)}!3d${Number(lat).toFixed(6)}!3m2!1i1024!2i768!4f13.1!2m1!1z${b64}!6i${zoom}!3m1!1svi!5m1!1svi`;
}

export function buildGoogleMapsSearchExternalUrl(query, lat, lng, zoom = 16) {
  const cleanQ = String(query || "tạp hóa").trim() || "tạp hóa";
  return `https://www.google.com/maps/search/${encodeURIComponent(cleanQ)}/@${Number(lat).toFixed(6)},${Number(lng).toFixed(6)},${zoom}z`;
}
