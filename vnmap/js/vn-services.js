import { normalizeVi } from "./vn-provinces.js";

/* ============================================================================
   DỊCH VỤ TOÀN QUỐC — VIỆT NAM SATELLITE PRO 2026
   - Tìm kiếm toàn quốc (Photon + Nominatim + Overpass 12 hạng mục Gần → Xa)
   - Xem Phố 360° Theo Năm (Google MapsJsInternalService/SingleImageSearch)
   - Chỉ đường OSRM toàn quốc (Xe máy / Ô tô / Đi bộ)
   - Thuyết minh HDV Nữ Tiếng Việt ngắt nhịp tự nhiên
   - Thời tiết Open-Meteo trực tiếp theo vị trí đang xem
   ============================================================================ */

export const BASEMAPS = [
  { id: "hybrid", name: "🛰️ Vệ tinh + Đường", url: "https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi", subdomains: ["mt0", "mt1", "mt2", "mt3"], maxZoom: 20, attr: "Satellite · Google" },
  { id: "satellite", name: "🌍 Vệ tinh thuần", url: "https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", subdomains: ["mt0", "mt1", "mt2", "mt3"], maxZoom: 20, attr: "Imagery · Google" },
  { id: "esri", name: "📡 Esri World HD", url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", maxZoom: 19, attr: "Imagery · Esri" },
  { id: "terrain", name: "🏔️ Địa hình Google", url: "https://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}&hl=vi", subdomains: ["mt0", "mt1", "mt2", "mt3"], maxZoom: 18, attr: "Terrain · Google" },
  { id: "topo", name: "⛰️ Đồng mức Topo", url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", subdomains: ["a", "b", "c"], maxZoom: 17, attr: "OpenTopoMap" },
  { id: "carto_dark", name: "🌃 Atlat Đêm Neon", url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png", subdomains: ["a", "b", "c", "d"], maxZoom: 19, attr: "CARTO Dark" },
  { id: "carto_light", name: "📄 Atlat Hành Chính", url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png", subdomains: ["a", "b", "c", "d"], maxZoom: 19, attr: "CARTO Voyager" }
];

export const VN_POI_GROUPS = [
  { id: "dining", icon: "🍽️", label: "1. Ăn uống & Giải khát" },
  { id: "shopping", icon: "🛍️", label: "2. Mua sắm" },
  { id: "services", icon: "🧰", label: "3. Dịch vụ & Tiện ích đời sống" },
  { id: "transport", icon: "🚗", label: "4. Giao thông & Di chuyển" },
  { id: "health", icon: "🏥", label: "5. Y tế & Sức khỏe" },
  { id: "civic", icon: "🏦", label: "6. Tài chính & Hành chính" },
  { id: "culture", icon: "🎭", label: "7. Giải trí, Văn hóa & Tâm linh" }
];

export const POI_CATS = [
  /* 1. Ăn uống & Giải khát */
  { id: "food", groupId: "dining", icon: "🍜", label: "Nhà hàng & Quán ăn", gmQuery: "nhà hàng quán ăn", color: "#f97316", clauses: ['nwr["amenity"~"^(restaurant|fast_food|food_court|ice_cream)$"]'], keywords: ["nha hang", "quan an", "hai san", "lau", "nuong", "chay", "com", "pho", "bun", "an vat", "giao do an", "mang di"] },
  { id: "cafe", groupId: "dining", icon: "☕", label: "Cafe & Trà sữa", gmQuery: "quán cafe trà sữa", color: "#d97706", clauses: ['nwr["amenity"="cafe"]', 'nwr["cuisine"~"coffee|bubble_tea|tea",i]'], keywords: ["cafe", "ca phe", "coffee", "tra sua", "sinh to"] },
  { id: "bar", groupId: "dining", icon: "🍻", label: "Quán Bar & Pub", gmQuery: "quán bar pub", color: "#a855f7", clauses: ['nwr["amenity"~"^(bar|pub|biergarten|nightclub)$"]'], keywords: ["bar", "pub", "bia club", "lounge", "cocktail", "nhau"] },
  { id: "bakery", groupId: "dining", icon: "🥖", label: "Tiệm bánh", gmQuery: "tiệm bánh mì bánh ngọt", color: "#ea580c", clauses: ['nwr["shop"~"^(bakery|pastry|confectionery)$"]'], keywords: ["tiem banh", "banh mi", "banh ngot", "banh kem"] },

  /* 2. Mua sắm */
  { id: "grocery", groupId: "shopping", icon: "🛒", label: "Siêu thị & Tiện lợi", gmQuery: "siêu thị mini cửa hàng tiện lợi tạp hóa", color: "#16a34a", clauses: ['nwr["shop"~"^(convenience|general|variety_store|mini_mart)$"]', 'nwr["name"~"tạp\\\\s*hóa|bách\\\\s*hóa|winmart|gs25|circle\\\\s*k|mini\\\\s*mart",i]'], keywords: ["tap hoa", "cua hang tien loi", "bach hoa", "mini mart", "winmart", "sieu thi mini"] },
  { id: "market", groupId: "shopping", icon: "🏬", label: "TTTM & Chợ", gmQuery: "trung tâm thương mại chợ siêu thị", color: "#15803d", clauses: ['nwr["amenity"="marketplace"]', 'nwr["shop"~"^(supermarket|department_store|mall)$"]'], keywords: ["cho", "sieu thi", "trung tam thuong mai", "tttm", "vincom", "aeon", "coopmart", "lotte mart"] },
  { id: "fashion", groupId: "shopping", icon: "👗", label: "Thời trang & Phụ kiện", gmQuery: "shop thời trang quần áo giày dép trang sức", color: "#db2777", clauses: ['nwr["shop"~"^(clothes|shoes|bag|fashion|jewelry|watches|optician)$"]'], keywords: ["thoi trang", "quan ao", "giay dep", "phu kien", "trang suc", "tiem vang", "mat kinh"] },
  { id: "electronics", groupId: "shopping", icon: "📱", label: "Điện tử & Gia dụng", gmQuery: "cửa hàng điện thoại máy tính điện máy gia dụng", color: "#2563eb", clauses: ['nwr["shop"~"^(electronics|mobile_phone|computer|appliance|houseware|electrical)$"]'], keywords: ["dien thoai", "may tinh", "laptop", "dien tu", "gia dung", "dien may", "do dien"] },
  { id: "books_hardware", groupId: "shopping", icon: "📚", label: "Nhà sách, Mỹ phẩm & VLXD", gmQuery: "nhà sách mỹ phẩm vật tư xây dựng", color: "#b45309", clauses: ['nwr["shop"~"^(books|stationery|cosmetics|hardware|doityourself|paint|furniture|florist)$"]'], keywords: ["nha sach", "my pham", "vat tu", "xay dung", "vlxd", "noi that", "van phong pham"] },

  /* 3. Dịch vụ & Tiện ích đời sống */
  { id: "beauty", groupId: "services", icon: "💇", label: "Làm đẹp (Tóc, Spa, Nail)", gmQuery: "tiệm cắt tóc salon spa nail", color: "#c026d3", clauses: ['nwr["shop"~"^(hairdresser|beauty|massage)$"]', 'nwr["amenity"="spa"]'], keywords: ["cat toc", "salon", "spa", "nail", "lam dep", "massage", "barber"] },
  { id: "repair", groupId: "services", icon: "🔧", label: "Sửa chữa & Bảo trì", gmQuery: "sửa xe máy ô tô điện lạnh điện thoại", color: "#64748b", clauses: ['nwr["shop"~"^(car_repair|motorcycle_repair|tyres|electronics_repair|mobile_phone_repair|locksmith)$"]', 'nwr["craft"~"^(electronics_repair|hvac|plumber|electrician|locksmith)$"]'], keywords: ["sua xe", "gara", "o to", "xe may", "dien lanh", "sua dien thoai", "sua may tinh", "bao tri", "tho khoa"] },
  { id: "laundry", groupId: "services", icon: "🧺", label: "Giặt ủi", gmQuery: "tiệm giặt ủi giặt sấy", color: "#0ea5e9", clauses: ['nwr["shop"~"^(laundry|dry_cleaning)$"]', 'nwr["amenity"="laundry"]'], keywords: ["giat ui", "giat say", "giat la", "laundry"] },
  { id: "hotel", groupId: "services", icon: "🏨", label: "Khách sạn & Lưu trú", gmQuery: "khách sạn resort nhà nghỉ homestay", color: "#8b5cf6", clauses: ['nwr["tourism"~"^(hotel|motel|guest_house|hostel|resort)$"]'], keywords: ["khach san", "resort", "nha nghi", "homestay", "luu tru", "hotel"] },
  { id: "business", groupId: "services", icon: "📦", label: "In ấn, Chuyển phát & Bưu điện", gmQuery: "bưu điện chuyển phát nhanh in ấn photocopy", color: "#ca8a04", clauses: ['nwr["amenity"="post_office"]', 'nwr["office"="logistics"]', 'nwr["shop"~"^(copyshop|photo)$"]', 'nwr["craft"="printer"]'], keywords: ["buu dien", "chuyen phat nhanh", "in an", "photocopy", "giao hang", "viettel post", "dich vu doanh nghiep"] },

  /* 4. Giao thông & Di chuyển */
  { id: "fuel", groupId: "transport", icon: "⛽", label: "Trạm xăng & Sạc xe điện", gmQuery: "trạm xăng trạm sạc xe điện", color: "#ef4444", clauses: ['nwr["amenity"~"^(fuel|charging_station)$"]'], keywords: ["tram xang", "cay xang", "do xang", "tram sac", "sac xe dien", "vinfast", "ev"] },
  { id: "parking", groupId: "transport", icon: "🅿️", label: "Bãi đậu xe", gmQuery: "bãi đậu xe ô tô xe máy", color: "#0369a1", clauses: ['nwr["amenity"~"^(parking|motorcycle_parking|bicycle_parking)$"]'], keywords: ["bai dau xe", "bai do xe", "bai giu xe", "gui xe", "parking"] },
  { id: "transit", groupId: "transport", icon: "🚌", label: "Xe buýt, Bến xe, Ga & Sân bay", gmQuery: "bến xe trạm xe buýt ga tàu sân bay", color: "#0284c7", clauses: ['nwr["amenity"~"^(bus_station|ferry_terminal)$"]', 'nwr["highway"="bus_stop"]', 'nwr["railway"~"^(station|halt)$"]', 'nwr["aeroway"="aerodrome"]'], keywords: ["tram xe buyt", "ben xe", "ga tau", "san bay", "ben tau", "bus"] },
  { id: "car_service", groupId: "transport", icon: "🚘", label: "Thuê xe & Rửa xe", gmQuery: "thuê xe tự lái thuê xe máy rửa xe", color: "#0891b2", clauses: ['nwr["amenity"~"^(car_wash|car_rental|bicycle_rental)$"]'], keywords: ["thue xe", "thue xe may", "thue o to", "rua xe"] },

  /* 5. Y tế & Sức khỏe */
  { id: "health", groupId: "health", icon: "🏥", label: "Bệnh viện & Phòng khám", gmQuery: "bệnh viện phòng khám nha khoa", color: "#ec4899", clauses: ['nwr["amenity"~"^(hospital|clinic|doctors|dentist)$"]'], keywords: ["benh vien", "phong kham", "da khoa", "chuyen khoa", "nha khoa", "y te", "cap cuu"] },
  { id: "pharmacy", groupId: "health", icon: "💊", label: "Nhà thuốc", gmQuery: "nhà thuốc hiệu thuốc", color: "#10b981", clauses: ['nwr["amenity"="pharmacy"]', 'nwr["shop"="chemist"]'], keywords: ["nha thuoc", "hieu thuoc", "thuoc tay", "long chau", "pharmacity"] },
  { id: "fitness", groupId: "health", icon: "🏋️", label: "Gym, Yoga & Sân thể thao", gmQuery: "phòng gym yoga sân thể thao", color: "#14b8a6", clauses: ['nwr["leisure"~"^(fitness_centre|sports_centre|pitch|stadium|swimming_pool)$"]'], keywords: ["gym", "phong gym", "yoga", "san the thao", "bong da", "cau long", "pickleball", "ho boi"] },

  /* 6. Tài chính & Hành chính */
  { id: "bank", groupId: "civic", icon: "🏧", label: "Ngân hàng & ATM", gmQuery: "ngân hàng cây ATM", color: "#059669", clauses: ['nwr["amenity"~"^(bank|atm)$"]'], keywords: ["ngan hang", "atm", "cay atm", "rut tien", "bank"] },
  { id: "police", groupId: "civic", icon: "🚔", label: "Công an & PCCC", gmQuery: "công an PCCC", color: "#dc2626", clauses: ['nwr["amenity"~"^(police|fire_station)$"]'], keywords: ["cong an", "canh sat", "pccc"] },
  { id: "ubnd", groupId: "civic", icon: "🏛️", label: "UBND, Thuế & Hành chính", gmQuery: "UBND chi cục thuế cơ quan nhà nước", color: "#2563eb", clauses: ['nwr["amenity"~"^(townhall|courthouse|public_building)$"]', 'nwr["office"~"^(government|tax)$"]'], keywords: ["ubnd", "uy ban", "co quan nha nuoc", "thue", "hanh chinh cong", "buu cuc hanh chinh"] },
  { id: "education", groupId: "civic", icon: "🎓", label: "Trường học & Đào tạo", gmQuery: "trường học trung tâm đào tạo", color: "#f59e0b", clauses: ['nwr["amenity"~"^(school|kindergarten|college|university|language_school|driving_school|library)$"]'], keywords: ["truong hoc", "trung tam dao tao", "dai hoc", "cao dang", "anh ngu", "lai xe"] },

  /* 7. Giải trí, Văn hóa & Tâm linh */
  { id: "tourism", groupId: "culture", icon: "📸", label: "Tham quan, Di tích & Bảo tàng", gmQuery: "điểm tham quan di tích lịch sử bảo tàng", color: "#0ea5e9", clauses: ['nwr["tourism"~"^(attraction|museum|viewpoint|gallery)$"]', 'nwr["historic"]'], keywords: ["diem tham quan", "du lich", "di tich", "bao tang", "check in"] },
  { id: "entertainment", groupId: "culture", icon: "🎬", label: "Rạp phim, Karaoke & Vui chơi", gmQuery: "rạp chiếu phim karaoke khu vui chơi", color: "#7c3aed", clauses: ['nwr["amenity"~"^(cinema|karaoke_box|theatre)$"]', 'nwr["leisure"~"^(amusement_arcade|bowling_alley|water_park)$"]', 'nwr["tourism"="theme_park"]'], keywords: ["rap chieu phim", "cinema", "karaoke", "khu vui choi", "bida", "bowling", "giai tri"] },
  { id: "park_beach", groupId: "culture", icon: "🌳", label: "Công viên & Bãi biển", gmQuery: "công viên bãi biển", color: "#22c55e", clauses: ['nwr["leisure"~"^(park|garden|playground|nature_reserve)$"]', 'nwr["natural"="beach"]'], keywords: ["cong vien", "bai bien", "bien", "quang truong"] },
  { id: "worship", groupId: "culture", icon: "🛕", label: "Chùa, Nhà thờ & Miếu", gmQuery: "chùa nhà thờ miếu", color: "#eab308", clauses: ['nwr["amenity"="place_of_worship"]'], keywords: ["chua", "nha tho", "mieu", "dinh", "ton giao", "tam linh"] }
];

export function parseVnSearchModifiers(rawQuery) {
  const orig = String(rawQuery || "").trim();
  const norm = normalizeVi(orig);
  const nearbyRe = /\b(gan day|gan nhat|gan toi|quanh day|xung quanh|lan can|near me|nearby)\b/g;
  const openNowRe = /\b(dang mo cua|dang mo|mo cua|24\/7|24h|open now)\b/g;
  const topRatedRe = /\b(danh gia cao|uy tin|ngon nhat|tot nhat|noi tieng|4 sao|5 sao|top rated)\b/g;

  const isNearby = nearbyRe.test(norm);
  const isOpenNow = openNowRe.test(norm);
  const isTopRated = topRatedRe.test(norm);

  const cleanNorm = norm.replace(nearbyRe, " ").replace(openNowRe, " ").replace(topRatedRe, " ").replace(/\s+/g, " ").trim();
  const stripOrigRe = /(gần\s*đây|gần\s*nhất|gần\s*tôi|quanh\s*đây|xung\s*quanh|lân\s*cận|gan\s*day|gan\s*nhat|đang\s*mở\s*cửa|đang\s*mở|mở\s*cửa|dang\s*mo\s*cua|open\s*now|đánh\s*giá\s*cao|uy\s*tín|ngon\s*nhất|tốt\s*nhất|danh\s*gia\s*cao|top\s*rated)/gi;
  const cleanQuery = (isNearby || isOpenNow || isTopRated)
    ? orig.replace(stripOrigRe, " ").replace(/\s+/g, " ").trim()
    : orig;
  return { isNearby, isOpenNow, isTopRated, cleanQuery: cleanQuery || cleanNorm, cleanNorm };
}

export function detectVnPoiIntent(rawQuery) {
  const { cleanNorm } = parseVnSearchModifiers(rawQuery);
  const q = cleanNorm || normalizeVi(rawQuery);
  if (!q || q.length < 2) return null;
  let best = null, bestLen = 0;
  for (const cat of POI_CATS) {
    const lbl = normalizeVi(cat.label);
    if (lbl === q) return cat;
    if (lbl.includes(q) && q.length > bestLen) { bestLen = q.length; best = cat; }
    for (const kw of cat.keywords || []) {
      if (q.includes(kw) && kw.length > bestLen) { bestLen = kw.length; best = cat; }
    }
  }
  return best;
}

export function buildVnGoogleMapsUrl(query, lat, lng, { isOpenNow = false, isTopRated = false, isNearby = false } = {}) {
  const base = String(query || "").trim() || "địa điểm nổi bật";
  const norm = normalizeVi(base);
  const parts = [base];
  if (isOpenNow && !norm.includes("mo cua")) parts.push("đang mở cửa");
  if (isTopRated && !norm.includes("danh gia cao")) parts.push("đánh giá cao");
  if (isNearby && !norm.includes("gan day") && !isOpenNow && !isTopRated) parts.push("gần đây");
  return `https://www.google.com/maps/search/${encodeURIComponent(parts.join(" "))}/@${Number(lat).toFixed(6)},${Number(lng).toFixed(6)},15z`;
}

function estimateVnOpenNow(openingHours) {
  const raw = String(openingHours || "").trim();
  if (!raw) return null;
  if (/24\/7|00:00-24:00|0:00-24:00/i.test(raw)) return true;
  const m = raw.match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);
  if (!m) return null;
  const now = new Date();
  const cur = now.getHours() * 60 + now.getMinutes();
  const s = parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  const e = parseInt(m[3], 10) * 60 + parseInt(m[4], 10);
  return e <= s ? (cur >= s || cur <= e) : (cur >= s && cur <= e);
}

export function haversineM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const r = (d) => (d * Math.PI) / 180;
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDist(m) {
  if (!Number.isFinite(m)) return "";
  return m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`;
}

export async function fetchOverpassPoi(catId, center, radiusM = 4500, { openNowOnly = false } = {}) {
  const cat = POI_CATS.find((c) => c.id === catId);
  if (!cat) return [];
  const clauses = (cat.clauses || [cat.q]).map((cl) => `${cl}(around:${radiusM},${center.lat},${center.lng});`).join("");
  const query = `[out:json][timeout:10];(${clauses});out center 50;`;
  for (const ep of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 9000);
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
      const items = (json.elements || [])
        .map((el) => {
          const lat = el.lat ?? el.center?.lat;
          const lng = el.lon ?? el.center?.lon;
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
          const name = el.tags?.["name:vi"] || el.tags?.name || el.tags?.brand || cat.label;
          const dist = haversineM(center.lat, center.lng, lat, lng);
          const hours = el.tags?.opening_hours || "";
          const openNow = estimateVnOpenNow(hours);
          const phone = el.tags?.phone || el.tags?.["contact:phone"] || "";
          return {
            id: `poi_${cat.id}_${el.id}`,
            icon: cat.icon,
            color: cat.color,
            name,
            openNow,
            phone,
            tag: `${cat.label.toUpperCase()} · ${formatDist(dist).toUpperCase()}`,
            lat,
            lng,
            dist,
            zoom: 17,
            desc: [
              openNow === true ? "🟢 Đang mở" : openNow === false ? "🔴 Đã đóng" : "",
              hours ? `🕒 ${hours}` : "",
              phone ? `📞 ${phone}` : "",
              el.tags?.["addr:street"],
              el.tags?.["addr:city"],
              `Cách tâm ${formatDist(dist)}`
            ].filter(Boolean).join(" · ")
          };
        })
        .filter(Boolean);
      items.sort((a, b) => {
        if (openNowOnly) {
          const ao = a.openNow === true ? 2 : a.openNow === false ? 0 : 1;
          const bo = b.openNow === true ? 2 : b.openNow === false ? 0 : 1;
          if (ao !== bo) return bo - ao;
        }
        return a.dist - b.dist;
      });
      return items;
    } catch {
      clearTimeout(tid);
    }
  }
  return [];
}

export async function searchVietnamOnline(query, center) {
  const q = String(query || "").trim();
  if (!q) return [];
  const inVn = (lat, lng) => lat >= 8.1 && lat <= 23.6 && lng >= 102.0 && lng <= 110.2;
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=8&countrycodes=vn&q=${encodeURIComponent(q)}`;
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 6500);
    const res = await fetch(url, { headers: { "Accept-Language": "vi" }, signal: ctrl.signal });
    clearTimeout(tid);
    if (!res.ok) return [];
    const arr = await res.json();
    return arr
      .map((it, idx) => {
        const lat = parseFloat(it.lat), lng = parseFloat(it.lon);
        if (!inVn(lat, lng)) return null;
        const dist = haversineM(center.lat, center.lng, lat, lng);
        return {
          id: `nom_${idx}_${it.place_id}`,
          icon: "📍",
          name: it.display_name.split(",")[0],
          tag: `TOÀN QUỐC · ${formatDist(dist).toUpperCase()}`,
          lat,
          lng,
          dist,
          zoom: 15,
          desc: it.display_name
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

/* ---------- XEM PHỐ 360° GOOGLE MAPS THEO NĂM (TIME MACHINE) ---------- */
const SV_ENDPOINT = "https://maps.googleapis.com/$rpc/google.internal.maps.mapsjs.v1.MapsJsInternalService/SingleImageSearch";
const svCache = new Map();

export function buildStreetViewEmbed({ panoid = "", lat, lng, heading = 0 }) {
  if (panoid) {
    const pb = `!6m8!1m7!1s${encodeURIComponent(panoid)}!2m2!1d${lat.toFixed(6)}!2d${lng.toFixed(6)}!3f${Math.round(heading)}!4f0!5f0.75`;
    return `https://www.google.com/maps/embed?pb=${pb}&hl=vi`;
  }
  return `https://maps.google.com/maps?layer=c&cbll=${lat.toFixed(6)},${lng.toFixed(6)}&cbp=11,${Math.round(heading)},0,0,0&hl=vi&output=svembed`;
}

export async function fetchStreetViewTimeline(lat, lng) {
  const key = `${lat.toFixed(4)}_${lng.toFixed(4)}`;
  if (svCache.has(key)) return svCache.get(key);
  const body = JSON.stringify([["apiv3"], [[null, null, lat, lng], 120], [null, ["vi", "VN"], null, null, null, null, null, null, [2], null, [[["official"]]]], [[1, 2, 3, 4, 8, 6]]]);
  try {
    const res = await fetch(SV_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json+protobuf" },
      body
    });
    if (!res.ok) return [];
    const data = await res.json();
    const root = data?.[1];
    if (!root) return [];
    const mainPano = root?.[1]?.[1];
    const mainDate = root?.[6]?.[7];
    const items = [];
    const seen = new Set();
    const pushItem = (pano, dateArr) => {
      if (!pano || typeof pano !== "string" || seen.has(pano)) return;
      seen.add(pano);
      const y = Array.isArray(dateArr) ? Number(dateArr[0]) : 0;
      const m = Array.isArray(dateArr) ? Number(dateArr[1]) : 0;
      items.push({ panoid: pano, year: y, month: m, label: y ? `${m ? String(m).padStart(2, "0") + "/" : ""}${y}` : "Mới nhất", sortVal: y * 100 + m });
    };
    pushItem(mainPano, mainDate);
    const histNodes = root?.[5]?.[0]?.[3]?.[0] || [];
    const histDates = root?.[5]?.[0]?.[8] || [];
    for (const hd of histDates) {
      if (Array.isArray(hd) && typeof hd[0] === "number" && Array.isArray(hd[1])) {
        const node = histNodes[hd[0]];
        const pid = node?.[0]?.[1];
        pushItem(pid, hd[1]);
      }
    }
    items.sort((a, b) => b.sortVal - a.sortVal);
    svCache.set(key, items);
    return items;
  } catch {
    return [];
  }
}

/* ---------- CHỈ ĐƯỜNG OSRM TOÀN QUỐC ---------- */
export async function fetchOsrmRoute(from, to, mode = "car") {
  const profile = mode === "foot" ? "foot" : "driving";
  const url = `https://router.project-osrm.org/route/v1/${profile}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson&steps=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("OSRM failed");
  const json = await res.json();
  const rt = json.routes?.[0];
  if (!rt) throw new Error("No route");
  const speedScale = mode === "moto" ? 1.15 : 1.0;
  return {
    coordsLatLng: rt.geometry.coordinates.map(([ln, la]) => [la, ln]),
    distanceM: rt.distance,
    durationSec: rt.duration * speedScale
  };
}

export function formatDurationVi(sec) {
  const mins = Math.max(1, Math.round(sec / 60));
  if (mins < 60) return `${mins} phút`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}g ${m}p` : `${h} giờ`;
}

/* ---------- THỜI TIẾT OPEN-METEO ---------- */
export async function fetchWeatherAt(lat, lng) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=temperature_2m,weather_code,wind_speed_10m&timezone=Asia%2FBangkok`);
    if (!res.ok) return null;
    const d = await res.json();
    const cur = d.current;
    const code = cur?.weather_code ?? 0;
    const emoji = code === 0 ? "☀️" : code <= 3 ? "⛅" : code >= 95 ? "⛈️" : code >= 51 ? "🌧️" : "🌤️";
    return { temp: Math.round(cur.temperature_2m), wind: Math.round(cur.wind_speed_10m), emoji };
  } catch {
    return null;
  }
}

/* ---------- THUYẾT MINH HDV NỮ TIẾNG VIỆT ---------- */
let speechGen = 0;
let chainTimer = null;

function pickFemaleViVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const list = (window.speechSynthesis.getVoices() || []).filter((v) => v.lang?.toLowerCase().startsWith("vi"));
  if (!list.length) return null;
  const score = (v) => {
    const n = `${v.name} ${v.voiceURI}`.toLowerCase();
    let s = 0;
    if (/namminh|nam\s*minh|\bmale\b|vi-vn-x-vid|vi-vn-x-vif|microsoft\s*an\b/.test(n)) s -= 200;
    if (/\blinh\b|mien\s*nam|southern/.test(n)) s += 160;
    if (/hoaimy|hoai\s*my|banmai|ngoc/.test(n)) s += 130;
    if (/vi-vn-x-vie|vi-vn-x-vic|vi-vn-x-gft/.test(n)) s += 100;
    if (/natural|neural|female|nữ/.test(n)) s += 30;
    return s;
  };
  return [...list].sort((a, b) => score(b) - score(a))[0];
}

export function stopGuideSpeech() {
  speechGen++;
  if (chainTimer) { clearTimeout(chainTimer); chainTimer = null; }
  try { window.speechSynthesis?.cancel(); } catch {}
}

export function speakGuide(text, onEnd) {
  if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) { onEnd?.(); return; }
  stopGuideSpeech();
  const gen = speechGen;
  const clauses = String(text).split(/(?<=[.!?…])\s+/).map((x) => x.trim()).filter(Boolean);
  const voice = pickFemaleViVoice();
  const run = (i) => {
    if (gen !== speechGen) return;
    if (i >= clauses.length) { onEnd?.(); return; }
    try {
      const u = new SpeechSynthesisUtterance(clauses[i]);
      u.lang = "vi-VN";
      u.rate = 0.94;
      u.pitch = 1.07;
      if (voice) u.voice = voice;
      u.onend = () => { if (gen === speechGen) chainTimer = setTimeout(() => run(i + 1), 190); };
      u.onerror = () => { if (gen === speechGen) chainTimer = setTimeout(() => run(i + 1), 120); };
      window.speechSynthesis.speak(u);
    } catch { onEnd?.(); }
  };
  run(0);
}

export function parseVoiceVi(raw) {
  const norm = normalizeVi(raw);
  if (!norm) return { action: "empty" };
  if (/^(toan canh|ban do)?\s*viet nam$/.test(norm)) return { action: "overview" };
  if (/^(bat|mo)\s+.*3d/.test(norm)) return { action: "3d", value: true };
  if (/^(tat|thoat)\s+.*3d/.test(norm)) return { action: "3d", value: false };
  if (/^(xem pho|street view)/.test(norm)) return { action: "sv" };
  if (/^(vi tri|dinh vi|gps)/.test(norm)) return { action: "gps" };
  return { action: "search", query: raw };
}
