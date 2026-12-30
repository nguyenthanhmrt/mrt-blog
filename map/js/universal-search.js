import { normalizeVi } from "./merged-admin.js";

/* ĐẦY ĐỦ 21 HẠNG MỤC ĐỜI SỐNG — Bật/tắt độc lập, chạy song song & tự liệt kê số lượng theo khung bản đồ */
export const POI_LAYERS = [
  /* --- NHÓM 1: ĂN UỐNG & MUA SẮM --- */
  {
    id: "cafe",
    group: "Ăn uống & Mua sắm",
    icon: "☕",
    label: "Cafe & Trà sữa",
    short: "Cafe",
    color: "#d97706",
    overpassClauses: ['nwr["amenity"="cafe"]', 'nwr["cuisine"~"coffee|bubble_tea|tea",i]'],
    keywords: ["cafe", "ca phe", "caphe", "coffee", "tra sua", "trasua", "nuoc giai khat", "sinh to", "tra chanh", "quan nuoc"]
  },
  {
    id: "food",
    group: "Ăn uống & Mua sắm",
    icon: "🍜",
    label: "Quán ăn & Nhà hàng",
    short: "Quán ăn",
    color: "#f97316",
    overpassClauses: ['nwr["amenity"~"^(restaurant|fast_food|food_court|pub|bar|biergarten|ice_cream)$"]'],
    keywords: ["quan an", "nha hang", "an uong", "com", "pho", "bun", "hu tieu", "banh mi", "hai san", "lau", "nuong", "nhau", "quan nhau", "ga ran", "pizza", "an vat", "an sang", "kem"]
  },
  {
    id: "grocery",
    group: "Ăn uống & Mua sắm",
    icon: "🛒",
    label: "Tạp hóa & Tiện lợi",
    short: "Tạp hóa",
    color: "#16a34a",
    overpassClauses: [
      'nwr["shop"~"^(convenience|general|variety_store|kiosk|beverages|alcohol|tobacco|wholesale|mini_mart)$"]',
      'nwr["name"~"tạp\\\\s*hóa|tap\\\\s*hoa|bách\\\\s*hóa|bach\\\\s*hoa|winmart|tiện\\\\s*lợi|mini\\\\s*mart|minimart|đại\\\\s*lý\\\\s*tạp",i]'
    ],
    keywords: ["tap hoa", "taphoa", "tiem tap hoa", "cua hang tien loi", "bach hoa", "bach hoa xanh", "winmart", "gs25", "circle k", "cua hang"]
  },
  {
    id: "market",
    group: "Ăn uống & Mua sắm",
    icon: "🏬",
    label: "Chợ, Siêu thị & TTTM",
    short: "Chợ/Siêu thị",
    color: "#15803d",
    overpassClauses: ['nwr["amenity"="marketplace"]', 'nwr["shop"~"^(supermarket|department_store|mall)$"]'],
    keywords: ["cho", "sieu thi", "trung tam thuong mai", "tttm", "coopmart", "sense city", "vincom", "go!", "big c", "mua sam"]
  },
  {
    id: "bakery",
    group: "Ăn uống & Mua sắm",
    icon: "🥖",
    label: "Tiệm bánh, Hải sản & Đặc sản",
    short: "Bánh/Đặc sản",
    color: "#ea580c",
    overpassClauses: ['nwr["shop"~"^(bakery|pastry|confectionery|seafood|butcher|greengrocer|deli|dairy|tea|coffee|spices|farm)$"]'],
    keywords: ["banh kem", "tiem banh", "lo banh", "dac san", "kho ca", "tom kho", "cua ca mau", "trai cay", "thit ca", "hai san tuoi"]
  },
  {
    id: "shopping",
    group: "Ăn uống & Mua sắm",
    icon: "🛍️",
    label: "Thời trang, Điện thoại & Điện máy",
    short: "Shop/Đ.Máy",
    color: "#db2777",
    overpassClauses: ['nwr["shop"~"^(clothes|shoes|bag|fashion|electronics|mobile_phone|computer|telecommunication|jewelry|watches|optician|books|stationery|gift|toys|baby_goods|sports|photo|copyshop)$"]'],
    keywords: ["quan ao", "thoi trang", "giay dep", "dien thoai", "the gioi di dong", "fpt", "dien may", "dien may xanh", "tiem vang", "trang suc", "mat kinh", "nha sach", "van phong pham", "in an", "may tinh"]
  },

  /* --- NHÓM 2: DỊCH VỤ, XE CỘ & ĐỜI SỐNG --- */
  {
    id: "fuel",
    group: "Dịch vụ & Đời sống",
    icon: "⛽",
    label: "Cây xăng & Trạm sạc",
    short: "Cây xăng",
    color: "#ef4444",
    overpassClauses: ['nwr["amenity"~"^(fuel|charging_station)$"]'],
    keywords: ["cay xang", "tram xang", "xang dau", "do xang", "petrolimex", "tram sac", "vinfast"]
  },
  {
    id: "repair",
    group: "Dịch vụ & Đời sống",
    icon: "🔧",
    label: "Sửa xe, Rửa xe & Gara",
    short: "Sửa/Rửa xe",
    color: "#64748b",
    overpassClauses: ['nwr["shop"~"^(car_repair|motorcycle_repair|motorcycle|car|tyres|car_parts|bicycle)$"]', 'nwr["amenity"="car_wash"]'],
    keywords: ["sua xe", "rua xe", "va xe", "gara", "garage", "thay nhot", "xe may", "o to", "lop xe", "vo xe", "head honda", "yamaha"]
  },
  {
    id: "bank",
    group: "Dịch vụ & Đời sống",
    icon: "🏧",
    label: "Ngân hàng & ATM",
    short: "ATM/NH",
    color: "#10b981",
    overpassClauses: ['nwr["amenity"~"^(bank|atm|bureau_de_change)$"]'],
    keywords: ["atm", "ngan hang", "bank", "rut tien", "vietcombank", "bidv", "agribank", "vietinbank", "mb", "acb", "sacombank", "techcombank", "vpbank"]
  },
  {
    id: "health",
    group: "Dịch vụ & Đời sống",
    icon: "💊",
    label: "Nhà thuốc, Phòng khám & Thú y",
    short: "Thuốc/Y tế",
    color: "#ec4899",
    overpassClauses: ['nwr["amenity"~"^(pharmacy|clinic|doctors|dentist|hospital|veterinary)$"]', 'nwr["shop"~"^(chemist|medical_supply|pet)$"]'],
    keywords: ["nha thuoc", "tiem thuoc", "thuoc tay", "long chau", "pharmacity", "an khang", "phong kham", "nha khoa", "benh vien", "thu y", "y te"]
  },
  {
    id: "beauty",
    group: "Dịch vụ & Đời sống",
    icon: "💇",
    label: "Tóc, Spa & Làm đẹp",
    short: "Tóc/Spa",
    color: "#c026d3",
    overpassClauses: ['nwr["shop"~"^(hairdresser|beauty|cosmetics|massage|tattoo|laundry|dry_cleaning|tailor)$"]'],
    keywords: ["spa", "cat toc", "tiem toc", "salon", "lam dep", "nail", "my pham", "giat ui", "giat say", "tiem may", "massage"]
  },
  {
    id: "hardware",
    group: "Dịch vụ & Đời sống",
    icon: "🧱",
    label: "VLXD, Nội thất & Vật tư Nông nghiệp",
    short: "VLXD/Nông",
    color: "#b45309",
    overpassClauses: ['nwr["shop"~"^(hardware|doityourself|paint|tiles|trade|furniture|interior_decoration|agrarian|garden_centre|florist|houseware|electrical|gas)$"]'],
    keywords: ["vat lieu", "vlxd", "xay dung", "sat thep", "son", "gach men", "noi that", "dien nuoc", "vat tu nong nghiep", "thuc an tom", "thuy san", "cay canh", "shop hoa", "dai ly gas"]
  },

  /* --- NHÓM 3: LƯU TRÚ, GIAO THÔNG & VĂN PHÒNG --- */
  {
    id: "hotel",
    group: "Lưu trú & Giao thông",
    icon: "🏨",
    label: "Nhà nghỉ, Khách sạn & Homestay",
    short: "Nhà nghỉ/KS",
    color: "#9333ea",
    overpassClauses: [
      'nwr["tourism"~"^(hotel|motel|guest_house|hostel|resort|camp_site|chalet)$"]',
      'nwr["name"~"nhà\\\\s*nghỉ|nhà\\\\s*nghĩ|nha\\\\s*nghi|khách\\\\s*sạn|khach\\\\s*san|nhà\\\\s*khách|nhà\\\\s*trọ|homestay|motel|resort",i]'
    ],
    keywords: ["nha nghi", "nha tro", "nha khach", "phong nghi", "qua dem", "khach san", "homestay", "resort", "hotel", "motel", "luu tru"]
  },
  {
    id: "transport",
    group: "Lưu trú & Giao thông",
    icon: "🚌",
    label: "Bến xe, Bến tàu, Đò & Bãi xe",
    short: "Bến xe/Tàu",
    color: "#0284c7",
    overpassClauses: ['nwr["amenity"~"^(bus_station|ferry_terminal|parking|taxi)$"]', 'nwr["public_transport"="station"]', 'nwr["aeroway"="aerodrome"]'],
    keywords: ["ben xe", "nha xe", "phuong trang", "thanh buoi", "ben tau", "tau cao toc", "ben do", "pha", "bai giu xe", "bai do xe", "san bay", "taxi"]
  },
  {
    id: "post",
    group: "Lưu trú & Giao thông",
    icon: "📦",
    label: "Bưu điện & Giao hàng",
    short: "Bưu cục",
    color: "#ca8a04",
    overpassClauses: ['nwr["amenity"="post_office"]', 'nwr["office"="logistics"]'],
    keywords: ["buu dien", "buu cuc", "viettel post", "ghtk", "ghn", "j&t", "vnpost", "giao hang", "chuyen phat"]
  },
  {
    id: "office",
    group: "Lưu trú & Giao thông",
    icon: "🏢",
    label: "Công ty, Văn phòng & Công chứng",
    short: "Công ty/VP",
    color: "#4f46e5",
    overpassClauses: ['nwr["office"~"^(company|government|estate_agent|lawyer|notary|insurance|telecommunication|travel_agent|educational_institution|association|financial)$"]'],
    keywords: ["cong ty", "van phong", "cong chung", "luat su", "bat dong san", "bao hiem", "viettel", "vnpt", "mobifone", "du lich", "doanh nghiep"]
  },

  /* --- NHÓM 4: VĂN HÓA, TÔN GIÁO, GIÁO DỤC & GIẢI TRÍ --- */
  {
    id: "worship",
    group: "Văn hóa & Giáo dục",
    icon: "🛕",
    label: "Chùa, Nhà thờ, Đình & Miếu",
    short: "Tôn giáo",
    color: "#eab308",
    overpassClauses: ['nwr["amenity"="place_of_worship"]'],
    keywords: ["chua", "nha tho", "dinh", "mieu", "thanh that", "cao dai", "phat giao", "cong giao", "tin lanh", "ton giao", "tam linh"]
  },
  {
    id: "tourism",
    group: "Văn hóa & Giáo dục",
    icon: "📸",
    label: "Du lịch, Di tích & Check-in",
    short: "Du lịch",
    color: "#0ea5e9",
    overpassClauses: ['nwr["tourism"~"^(attraction|museum|viewpoint|artwork|theme_park|zoo|gallery|information)$"]', 'nwr["historic"]'],
    keywords: ["du lich", "di tich", "bao tang", "tuong dai", "check in", "tham quan", "khu du lich", "sinh thai", "vuon chim", "dien gio"]
  },
  {
    id: "education",
    group: "Văn hóa & Giáo dục",
    icon: "🎓",
    label: "Trường học & Trung tâm đào tạo",
    short: "Trường học",
    color: "#f59e0b",
    overpassClauses: ['nwr["amenity"~"^(school|kindergarten|college|university|language_school|driving_school|library)$"]'],
    keywords: ["truong hoc", "mam non", "tieu hoc", "thcs", "thpt", "cap 1", "cap 2", "cap 3", "cao dang", "dai hoc", "anh ngu", "lai xe", "thu vien"]
  },
  {
    id: "leisure",
    group: "Văn hóa & Giáo dục",
    icon: "⚽",
    label: "Công viên, Thể thao & Giải trí",
    short: "Giải trí",
    color: "#06b6d4",
    overpassClauses: ['nwr["leisure"~"^(park|pitch|sports_centre|fitness_centre|playground|swimming_pool|stadium|garden|water_park)$"]', 'nwr["amenity"~"^(cinema|nightclub|karaoke_box|theatre|community_centre)$"]'],
    keywords: ["cong vien", "san bong", "bong da", "cau long", "pickleball", "gym", "ho boi", "karaoke", "rap chieu phim", "giai tri", "the thao", "nha van hoa"]
  },
  {
    id: "other",
    group: "Văn hóa & Giáo dục",
    icon: "📌",
    label: "Địa điểm & Cửa hàng khác",
    short: "Khác",
    color: "#94a3b8",
    overpassClauses: ['nwr["shop"]["name"]', 'nwr["craft"]["name"]'],
    keywords: ["khac", "dia diem", "cua hang khac", "tiem", "xuong"]
  }
];

export function getPoiLayer(id) {
  return POI_LAYERS.find((l) => l.id === id) || POI_LAYERS[POI_LAYERS.length - 1];
}

/* Tách cụm từ "gần đây / gần nhất / quanh đây / lân cận" khỏi truy vấn tìm kiếm */
export function parseNearbyQuery(rawQuery) {
  const orig = String(rawQuery || "").trim();
  const norm = normalizeVi(orig);
  const nearbyRe = /\b(gan day|gan nhat|gan toi|xung quanh|quanh day|lan can|near me|nearby)\b/g;
  const isNearby = nearbyRe.test(norm);
  const cleanNorm = norm.replace(nearbyRe, " ").replace(/\s+/g, " ").trim();
  // Nếu bỏ cụm "gần đây" mà vẫn còn từ khóa, loại bỏ cụm tương đương khỏi bản gốc (giữ dấu đẹp cho API)
  const cleanOrig = isNearby
    ? orig
        .replace(/(gần\s*đây|gần\s*nhất|gần\s*tôi|xung\s*quanh|quanh\s*đây|lân\s*cận|gan\s*day|gan\s*nhat|gan\s*toi|xung\s*quanh|quanh\s*day|lan\s*can|near\s*me|nearby)/gi, " ")
        .replace(/\s+/g, " ")
        .trim()
    : orig;
  return { isNearby, cleanQuery: cleanOrig || cleanNorm, cleanNorm };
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
  const cu = (tags.cuisine || "").toLowerCase();
  const normName = normalizeVi(tags["name:vi"] || tags.name || tags.brand || "");

  const candidates = [];
  if (am === "cafe" || /coffee|bubble_tea|tea/.test(cu)) candidates.push("cafe");
  if (/^(restaurant|fast_food|food_court|pub|bar|biergarten|ice_cream)$/.test(am)) candidates.push("food");
  if (
    /^(convenience|general|variety_store|kiosk|beverages|alcohol|tobacco|wholesale|mini_mart)$/.test(sh) ||
    /\b(tap hoa|bach hoa|winmart|minimart|mini mart|cua hang tien loi|dai ly tap hoa)\b/.test(normName)
  ) candidates.push("grocery");
  if (am === "marketplace" || /^(supermarket|department_store|mall)$/.test(sh)) candidates.push("market");
  if (/^(bakery|pastry|confectionery|seafood|butcher|greengrocer|deli|dairy|tea|coffee|spices|farm)$/.test(sh)) candidates.push("bakery");
  if (/^(clothes|shoes|bag|fashion|electronics|mobile_phone|computer|telecommunication|jewelry|watches|optician|books|stationery|gift|toys|baby_goods|sports|photo|copyshop)$/.test(sh)) candidates.push("shopping");
  if (/^(fuel|charging_station)$/.test(am)) candidates.push("fuel");
  if (/^(car_repair|motorcycle_repair|motorcycle|car|tyres|car_parts|bicycle)$/.test(sh) || am === "car_wash") candidates.push("repair");
  if (/^(bank|atm|bureau_de_change)$/.test(am)) candidates.push("bank");
  if (/^(pharmacy|clinic|doctors|dentist|hospital|veterinary)$/.test(am) || /^(chemist|medical_supply|pet)$/.test(sh)) candidates.push("health");
  if (/^(hairdresser|beauty|cosmetics|massage|tattoo|laundry|dry_cleaning|tailor)$/.test(sh)) candidates.push("beauty");
  if (/^(hardware|doityourself|paint|tiles|trade|furniture|interior_decoration|agrarian|garden_centre|florist|houseware|electrical|gas)$/.test(sh)) candidates.push("hardware");
  if (
    /^(hotel|motel|guest_house|hostel|resort|camp_site|chalet)$/.test(to) ||
    /\b(nha nghi|nha khach|nha tro|khach san|homestay|motel|resort|hotel)\b/.test(normName)
  ) candidates.push("hotel");
  if (/^(bus_station|ferry_terminal|parking|taxi)$/.test(am) || pt === "station" || ae === "aerodrome") candidates.push("transport");
  if (am === "post_office" || of === "logistics") candidates.push("post");
  if (of && of !== "logistics") candidates.push("office");
  if (am === "place_of_worship") candidates.push("worship");
  if (/^(attraction|museum|viewpoint|artwork|theme_park|zoo|gallery|information)$/.test(to) || hi) candidates.push("tourism");
  if (/^(school|kindergarten|college|university|language_school|driving_school|library)$/.test(am)) candidates.push("education");
  if (/^(park|pitch|sports_centre|fitness_centre|playground|swimming_pool|stadium|garden|water_park)$/.test(le) || /^(cinema|nightclub|karaoke_box|theatre|community_centre)$/.test(am)) candidates.push("leisure");

  if (!candidates.length) {
    if (sh || tags.craft || am || to || le) candidates.push("other");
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
    // Bỏ qua các điểm "other" không có tên để tránh nhiễu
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
    const dist = haversineM(center.lat, center.lng, lat, lng);
    const descParts = [];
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

/* TỰ ĐỘNG QUÉT & TỰ LIỆT KÊ TẤT CẢ CÁC HẠNG MỤC ĐANG CÓ TRONG KHUNG BẢN ĐỒ */
export async function discoverAllCategoriesInBounds(bounds, center, forceRefresh = false) {
  const bboxStr = clampBbox(bounds, center, 0.08);
  const cacheKey = `${center.lat.toFixed(2)}_${center.lng.toFixed(2)}_${bboxStr.slice(0, 12)}`;
  if (!forceRefresh && discoveryCache.has(cacheKey)) {
    return discoveryCache.get(cacheKey);
  }

  const query = `[out:json][timeout:16];(
    nwr["amenity"]["name"](${bboxStr});
    nwr["amenity"~"^(cafe|restaurant|fast_food|fuel|bank|atm|pharmacy|hospital|clinic|marketplace|bus_station|ferry_terminal|post_office|place_of_worship|school|car_wash)$"](${bboxStr});
    nwr["shop"](${bboxStr});
    nwr["name"~"tạp\\\\s*hóa|bách\\\\s*hóa|winmart|tiện\\\\s*lợi|nhà\\\\s*nghỉ|nhà\\\\s*nghĩ|khách\\\\s*sạn|nhà\\\\s*khách|homestay",i](${bboxStr});
    nwr["tourism"]["name"](${bboxStr});
    nwr["leisure"]["name"](${bboxStr});
    nwr["office"]["name"](${bboxStr});
    nwr["historic"]["name"](${bboxStr});
    nwr["craft"]["name"](${bboxStr});
  );out center 420;`;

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

/* Quét gộp các lớp POI đã chọn (nếu chọn >5 lớp hoặc có sẵn discoveryCache thì dùng chung siêu nhanh) */
export async function fetchMultiPoiLayers(center, layerIds, radiusMeters = 2500, forceRefresh = false, bounds = null) {
  const ids = [...new Set(layerIds)].filter((id) => POI_LAYERS.some((l) => l.id === id));
  if (!ids.length) return [];

  const gridKey = `${center.lat.toFixed(2)}_${center.lng.toFixed(2)}_${radiusMeters}_${ids.slice().sort().join(",")}`;
  if (!forceRefresh && multiPoiCache.has(gridKey)) {
    return multiPoiCache.get(gridKey);
  }

  // Nếu người dùng bật nhiều lớp (>=5) -> dùng 1 lệnh discovery tổng quát theo bbox nhanh và đầy đủ hơn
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

/* Tìm kiếm linh hoạt đa nguồn: Photon (ưu tiên gần tâm) + Nominatim + Overpass tên quán/ngành hàng */
export async function searchUniversalOnline(rawQuery, center) {
  const { isNearby, cleanQuery } = parseNearbyQuery(rawQuery);
  const q = cleanQuery || String(rawQuery || "").trim();
  if (!q && !isNearby) return { results: [], intentLayer: null, isNearby: false };

  const intentLayer = q ? detectPoiLayerIntent(q) : null;
  const inCaMauBounds = (lat, lng) => lat >= 8.45 && lat <= 9.70 && lng >= 104.55 && lng <= 105.98;

  // Nếu người dùng chỉ gõ "gần đây" / "quanh đây" (không nêu tên cụ thể) -> quét tất cả địa điểm quanh vị trí
  if (!q && isNearby) {
    const disc = await discoverAllCategoriesInBounds(null, center, false);
    const items = disc ? disc.items.slice(0, 24) : [];
    return { results: items, intentLayer: null, isNearby: true };
  }

  const photonPromise = (async () => {
    try {
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&lat=${center.lat.toFixed(4)}&lon=${center.lng.toFixed(4)}&limit=12`;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 5500);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(tid);
      if (!res.ok) return [];
      const data = await res.json();
      return (data.features || [])
        .map((f, idx) => {
          const [lng, lat] = f.geometry?.coordinates || [];
          if (!Number.isFinite(lat) || !Number.isFinite(lng) || !inCaMauBounds(lat, lng)) return null;
          const p = f.properties || {};
          const name = p.name || p.street || q;
          const sub = [p.housenumber, p.street, p.district, p.city].filter(Boolean).join(", ");
          const dist = haversineM(center.lat, center.lng, lat, lng);
          return {
            id: `ph_${idx}_${lat.toFixed(4)}_${lng.toFixed(4)}`,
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
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=8&countrycodes=vn&viewbox=104.60,9.68,105.95,8.48&bounded=1&q=${encodeURIComponent(q)}`;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch(url, { headers: { "Accept-Language": "vi" }, signal: ctrl.signal });
      clearTimeout(tid);
      if (!res.ok) return [];
      const arr = await res.json();
      return arr.map((item, idx) => {
        const lat = parseFloat(item.lat);
        const lng = parseFloat(item.lon);
        const dist = haversineM(center.lat, center.lng, lat, lng);
        return {
          id: `nom_${idx}_${item.place_id}`,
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
      });
    } catch {
      return [];
    }
  })();

  // Nếu có intent ngành hàng -> quét Overpass đúng ngành hàng; nếu tìm tên quán cụ thể >=3 ký tự -> quét Overpass name~query quanh 4km
  const safeRegex = q.replace(/[\\^$.*+?()[\]{}|"]/g, "").slice(0, 28);
  const overpassPromise = intentLayer
    ? fetchMultiPoiLayers(center, [intentLayer.id], 3500).then((r) => (Array.isArray(r) ? r.slice(0, 16) : []))
    : safeRegex.length >= 3
      ? runOverpass(`[out:json][timeout:8];nwr["name"~"${safeRegex}",i](around:4500,${center.lat.toFixed(5)},${center.lng.toFixed(5)});out center 18;`, 7000)
          .then((els) => (els ? normalizeOverpassItems(els, center, null).items.slice(0, 12) : []))
      : Promise.resolve([]);

  const [photonHits, nomHits, ovpHits] = await Promise.all([photonPromise, nomPromise, overpassPromise]);
  const merged = [...ovpHits, ...photonHits, ...nomHits];

  const out = [];
  const seen = [];
  for (const item of merged) {
    const nKey = normalizeVi(item.name);
    const dup = seen.some(
      (s) => (s.nKey === nKey && haversineM(s.lat, s.lng, item.lat, item.lng) < 120) || haversineM(s.lat, s.lng, item.lat, item.lng) < 35
    );
    if (!dup) {
      seen.push({ nKey, lat: item.lat, lng: item.lng });
      out.push(item);
    }
  }
  out.sort((a, b) => (a.dist ?? 999999) - (b.dist ?? 999999));

  return { results: out.slice(0, 22), intentLayer, isNearby };
}

/* Mã hóa UTF-8 sang Base64 URL-safe cho Google Maps Embed (miễn phí 100%, không cần API Key) */
function encodeUtf8Base64Url(str) {
  const bytes = new TextEncoder().encode(String(str || ""));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/* Tạo URL nhúng trực tiếp danh sách tìm kiếm Google Maps (Tạp hóa, Cafe, Quán ăn...) tại đúng tọa độ */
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
