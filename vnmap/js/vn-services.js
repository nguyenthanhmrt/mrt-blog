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

export const POI_CATS = [
  { id: "cafe", icon: "☕", label: "Cafe", color: "#d97706", q: 'nwr["amenity"="cafe"]' },
  { id: "food", icon: "🍜", label: "Quán ăn", color: "#f97316", q: 'nwr["amenity"~"^(restaurant|fast_food)$"]' },
  { id: "grocery", icon: "🛒", label: "Tạp hóa", color: "#16a34a", q: 'nwr["shop"~"^(convenience|supermarket|general)$"]' },
  { id: "fuel", icon: "⛽", label: "Cây xăng", color: "#ef4444", q: 'nwr["amenity"~"^(fuel|charging_station)$"]' },
  { id: "bank", icon: "🏧", label: "ATM / NH", color: "#10b981", q: 'nwr["amenity"~"^(bank|atm)$"]' },
  { id: "health", icon: "🏥", label: "Y tế", color: "#ec4899", q: 'nwr["amenity"~"^(hospital|clinic|pharmacy)$"]' },
  { id: "hotel", icon: "🏨", label: "Khách sạn", color: "#8b5cf6", q: 'nwr["tourism"~"^(hotel|guest_house|resort)$"]' },
  { id: "police", icon: "🚔", label: "Công an", color: "#dc2626", q: 'nwr["amenity"="police"]' },
  { id: "ubnd", icon: "🏛️", label: "UBND", color: "#2563eb", q: 'nwr["amenity"="townhall"]' },
  { id: "tourism", icon: "📸", label: "Du lịch", color: "#0ea5e9", q: 'nwr["tourism"~"^(attraction|museum|viewpoint)$"]' },
  { id: "market", icon: "🏬", label: "Chợ / TTTM", color: "#15803d", q: 'nwr["amenity"="marketplace"]' },
  { id: "worship", icon: "🛕", label: "Chùa / Nhà thờ", color: "#eab308", q: 'nwr["amenity"="place_of_worship"]' }
];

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

export async function fetchOverpassPoi(catId, center, radiusM = 3500) {
  const cat = POI_CATS.find((c) => c.id === catId);
  if (!cat) return [];
  const query = `[out:json][timeout:9];(${cat.q}(around:${radiusM},${center.lat},${center.lng}););out center 40;`;
  for (const ep of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 8500);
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
      return (json.elements || [])
        .map((el) => {
          const lat = el.lat ?? el.center?.lat;
          const lng = el.lon ?? el.center?.lon;
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
          const name = el.tags?.["name:vi"] || el.tags?.name || cat.label;
          const dist = haversineM(center.lat, center.lng, lat, lng);
          return {
            id: `poi_${cat.id}_${el.id}`,
            icon: cat.icon,
            color: cat.color,
            name,
            tag: `${cat.label.toUpperCase()} · ${formatDist(dist).toUpperCase()}`,
            lat,
            lng,
            dist,
            zoom: 17,
            desc: [el.tags?.["addr:street"], el.tags?.["addr:city"], `Cách tâm ${formatDist(dist)}`].filter(Boolean).join(" · ")
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.dist - b.dist);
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
