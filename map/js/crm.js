export const CRM_LABELS = [
  { id: "today", name: "Cần ghé hôm nay", short: "Hôm nay", icon: "🔴", color: "#ef4444" },
  { id: "vip", name: "Khách VIP", short: "VIP", icon: "🟣", color: "#a855f7" },
  { id: "active", name: "Đang chăm sóc", short: "Chăm sóc", icon: "🔵", color: "#38bdf8" },
  { id: "potential", name: "Tiềm năng", short: "Tiềm năng", icon: "🟡", color: "#eab308" },
  { id: "new", name: "Khách mới", short: "Mới", icon: "🟢", color: "#22c55e" }
];

export function getCrmLabel(id) {
  return CRM_LABELS.find((l) => l.id === id) || CRM_LABELS[4];
}

export function normalizePhoneForZalo(phone) {
  const digits = String(phone || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("84") && digits.length >= 10) return `0${digits.slice(2)}`;
  return digits;
}

export function todayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysIso(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function isDueOrOverdue(customer) {
  if (!customer) return false;
  if (customer.labelId === "today") return true;
  if (!customer.nextVisit) return false;
  return customer.nextVisit <= todayIsoDate();
}

export function isOverdueDate(nextVisit) {
  if (!nextVisit) return false;
  return nextVisit < todayIsoDate();
}

export function formatMoneyVnd(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return "0 đ";
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")} tr`;
  return `${Math.round(num).toLocaleString("vi-VN")} đ`;
}

export function computeCrmStats(customers) {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  let dueCount = 0;
  let weekCheckins = 0;
  let totalRevenue = 0;
  const byLabel = {};
  CRM_LABELS.forEach((l) => { byLabel[l.id] = 0; });

  customers.forEach((c) => {
    if (isDueOrOverdue(c)) dueCount++;
    byLabel[c.labelId] = (byLabel[c.labelId] || 0) + 1;
    (c.checkins || []).forEach((ck) => {
      if (new Date(ck.time).getTime() >= weekAgo) weekCheckins++;
      if (Number.isFinite(Number(ck.amount))) totalRevenue += Number(ck.amount);
    });
  });

  return { total: customers.length, dueCount, weekCheckins, totalRevenue, byLabel };
}

export async function reverseGeocodeCaMau(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat.toFixed(6)}&lon=${lng.toFixed(6)}&zoom=18&addressdetails=1`;
    const res = await fetch(url, { headers: { "Accept-Language": "vi" } });
    if (!res.ok) return "";
    const data = await res.json();
    const a = data.address || {};
    const parts = [
      a.house_number && a.road ? `${a.house_number} ${a.road}` : a.road,
      a.suburb || a.quarter || a.neighbourhood || a.village,
      a.city_district || a.town || a.city || a.county
    ].filter(Boolean);
    if (parts.length) return parts.join(", ");
    return (data.display_name || "").split(",").slice(0, 3).join(",").trim();
  } catch {
    return "";
  }
}

export async function fetchOsrmRoadRoute(origin, orderedCustomers) {
  const waypoints = [origin, ...orderedCustomers.slice(0, 20)];
  if (waypoints.length < 2) return null;
  const coordStr = waypoints.map((p) => `${p.lng.toFixed(6)},${p.lat.toFixed(6)}`).join(";");
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const route = data.routes && data.routes[0];
    if (!route || !route.geometry || !Array.isArray(route.geometry.coordinates)) throw new Error();
    return {
      isRoad: true,
      coordsLatLng: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distanceMeters: route.distance,
      durationMinutes: Math.max(1, Math.round(route.duration / 60))
    };
  } catch {
    return null;
  }
}

export function computeBearingDegrees(from, to) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);
  const dLng = toRad(to.lng - from.lng);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function parseGoogleMapsInput(raw) {
  const txt = String(raw || "").trim();
  if (!txt) return { ok: false, error: "Chưa nhập link hoặc tọa độ" };

  if (/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(txt)) {
    return {
      ok: false,
      isShortLink: true,
      error: "Link rút gọn maps.app.goo.gl bị trình duyệt chặn đọc trực tiếp. Hãy mở link trên Google Maps, nhấn giữ ghim để sao chép tọa độ (VD: 9.1775, 105.1545) rồi dán vào đây."
    };
  }

  const m3d = txt.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (m3d) return validateLatLng(parseFloat(m3d[1]), parseFloat(m3d[2]));

  const mAt = txt.match(/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
  if (mAt) return validateLatLng(parseFloat(mAt[1]), parseFloat(mAt[2]));

  const mParam = txt.match(/[?&](?:q|query|ll|destination|center)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i);
  if (mParam) return validateLatLng(parseFloat(mParam[1]), parseFloat(mParam[2]));

  const mRaw = txt.match(/(-?\d{1,2}\.\d+)\s*[,;\s]\s*(-?\d{1,3}\.\d+)/);
  if (mRaw) return validateLatLng(parseFloat(mRaw[1]), parseFloat(mRaw[2]));

  return { ok: false, error: "Không tìm thấy tọa độ hợp lệ (hỗ trợ link Google Maps đầy đủ hoặc dạng 9.1775, 105.1545)" };
}

function validateLatLng(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return { ok: false, error: "Tọa độ nằm ngoài phạm vi hợp lệ" };
  }
  return { ok: true, lat, lng };
}

function guessLabelId(raw) {
  const s = String(raw || "").toLowerCase();
  if (s.includes("hôm nay") || s.includes("hom nay") || s.includes("today") || s.includes("gấp") || s.includes("ghé")) return "today";
  if (s.includes("vip")) return "vip";
  if (s.includes("chăm sóc") || s.includes("cham soc") || s.includes("active") || s.includes("đang")) return "active";
  if (s.includes("tiềm năng") || s.includes("tiem nang") || s.includes("potential")) return "potential";
  return "new";
}

function makeCustomerObject(fields, idx = 0) {
  return {
    id: fields.id || `cust_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
    name: String(fields.name || `Khách hàng #${idx + 1}`).trim().slice(0, 64),
    phone: String(fields.phone || "").trim().slice(0, 24),
    labelId: CRM_LABELS.some((l) => l.id === fields.labelId) ? fields.labelId : guessLabelId(fields.labelText || fields.labelId),
    address: String(fields.address || "").trim().slice(0, 120),
    note: String(fields.note || "").trim().slice(0, 280),
    nextVisit: String(fields.nextVisit || "").trim().slice(0, 20),
    checkins: Array.isArray(fields.checkins) ? fields.checkins : [],
    lat: Number(fields.lat),
    lng: Number(fields.lng),
    createdAt: fields.createdAt || new Date().toISOString()
  };
}

export function parseKmlCustomers(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, "application/xml");
  const placemarks = Array.from(doc.getElementsByTagName("Placemark"));
  const out = [];
  placemarks.forEach((pm, idx) => {
    const coordNode = pm.getElementsByTagName("coordinates")[0];
    if (!coordNode || !coordNode.textContent) return;
    const firstTuple = coordNode.textContent.trim().split(/\s+/)[0];
    const parts = firstTuple.split(",").map(Number);
    if (parts.length < 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) return;
    const [lng, lat] = parts;
    const name = pm.getElementsByTagName("name")[0]?.textContent?.trim() || `Khách KML #${idx + 1}`;
    const descRaw = pm.getElementsByTagName("description")[0]?.textContent || "";
    const descClean = descRaw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const phoneMatch = descClean.match(/(?:\+84|0)\d{8,10}/);
    out.push(makeCustomerObject({ name, phone: phoneMatch ? phoneMatch[0] : "", note: descClean, labelText: descClean, lat, lng }, idx));
  });
  return out;
}

export function parseGeoJsonOrTakeout(jsonText) {
  const parsed = JSON.parse(jsonText);
  const out = [];
  if (parsed && parsed.type === "FeatureCollection" && Array.isArray(parsed.features)) {
    parsed.features.forEach((f, idx) => {
      if (!f || !f.geometry) return;
      let lat, lng;
      if (f.geometry.type === "Point" && Array.isArray(f.geometry.coordinates)) [lng, lat] = f.geometry.coordinates;
      else if (f.geometry.type === "Polygon" && f.geometry.coordinates?.[0]?.[0]) [lng, lat] = f.geometry.coordinates[0][0];
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      const p = f.properties || {};
      const name = p.Title || p.name || p.Name || p.Location?.["Business Name"] || `Khách #${idx + 1}`;
      out.push(
        makeCustomerObject(
          {
            name,
            phone: p.phone || p.sdt || "",
            address: p.Location?.Address || p.address || "",
            note: p.Comment || p.note || p.description || "",
            labelId: p.labelId,
            labelText: p.label || p.category || p.Comment || "",
            nextVisit: p.nextVisit || "",
            checkins: p.checkins,
            lat,
            lng
          },
          idx
        )
      );
    });
    return out;
  }

  if (Array.isArray(parsed)) {
    parsed.forEach((item, idx) => {
      if (!item) return;
      let lat = Number(item.lat ?? item.latitude);
      let lng = Number(item.lng ?? item.lon ?? item.longitude);
      if ((!Number.isFinite(lat) || !Number.isFinite(lng)) && item.url) {
        const res = parseGoogleMapsInput(item.url);
        if (res.ok) { lat = res.lat; lng = res.lng; }
      }
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      out.push(
        makeCustomerObject(
          {
            id: item.id,
            name: item.name || item.title || item.Title,
            phone: item.phone || item.sdt,
            address: item.address || "",
            note: item.note || item.Comment || "",
            labelId: item.labelId,
            labelText: item.label || "",
            nextVisit: item.nextVisit || "",
            checkins: item.checkins,
            lat,
            lng
          },
          idx
        )
      );
    });
  }
  return out;
}

function splitCsvLines(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ",") { row.push(cell.trim()); cell = ""; }
      else if (ch === "\n") { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
      else if (ch !== "\r") cell += ch;
    }
  }
  if (cell.length || row.length) { row.push(cell.trim()); rows.push(row); }
  return rows.filter((r) => r.some((c) => c !== ""));
}

export function parseCsvCustomers(csvText) {
  const clean = csvText.replace(/^\uFEFF/, "");
  const rows = splitCsvLines(clean);
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.toLowerCase().trim());
  const findCol = (patterns) => headers.findIndex((h) => patterns.some((p) => h.includes(p)));

  const idxName = findCol(["tên", "ten", "khách", "khach", "title", "name"]);
  const idxPhone = findCol(["sđt", "sdt", "điện thoại", "dien thoai", "phone", "tel"]);
  const idxLabel = findCol(["nhãn", "nhan", "trạng thái", "trang thai", "nhóm", "nhom", "label", "status", "tag"]);
  const idxAddr = findCol(["địa chỉ", "dia chi", "address"]);
  const idxNote = findCol(["ghi chú", "ghi chu", "note", "comment", "mô tả", "mo ta"]);
  const idxVisit = findCol(["hẹn", "hen", "ngày", "ngay", "visit", "date"]);
  const idxLat = findCol(["lat", "vĩ độ", "vi do"]);
  const idxLng = findCol(["lng", "lon", "kinh độ", "kinh do"]);
  const idxLink = findCol(["link", "url", "map", "tọa độ", "toa do", "coord"]);

  const out = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    let lat = idxLat >= 0 ? parseFloat(r[idxLat]) : NaN;
    let lng = idxLng >= 0 ? parseFloat(r[idxLng]) : NaN;

    if ((!Number.isFinite(lat) || !Number.isFinite(lng)) && idxLink >= 0 && r[idxLink]) {
      const parsed = parseGoogleMapsInput(r[idxLink]);
      if (parsed.ok) { lat = parsed.lat; lng = parsed.lng; }
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      for (const cell of r) {
        const parsed = parseGoogleMapsInput(cell);
        if (parsed.ok) { lat = parsed.lat; lng = parsed.lng; break; }
      }
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        const joined = parseGoogleMapsInput(r.join(","));
        if (joined.ok) { lat = joined.lat; lng = joined.lng; }
      }
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    out.push(
      makeCustomerObject(
        {
          name: idxName >= 0 ? r[idxName] : `Khách CSV #${i}`,
          phone: idxPhone >= 0 ? r[idxPhone] : "",
          labelText: idxLabel >= 0 ? r[idxLabel] : "",
          address: idxAddr >= 0 ? r[idxAddr] : "",
          note: idxNote >= 0 ? r[idxNote] : "",
          nextVisit: idxVisit >= 0 ? r[idxVisit] : "",
          lat,
          lng
        },
        i
      )
    );
  }
  return out;
}

export function normalizeGoogleSheetCsvUrl(rawUrl) {
  const u = String(rawUrl || "").trim();
  if (!u) return "";
  if (u.includes("output=csv") || u.includes("format=csv")) return u;
  const match = u.match(/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match) {
    const gidMatch = u.match(/gid=(\d+)/);
    const gid = gidMatch ? `&gid=${gidMatch[1]}` : "";
    return `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=csv${gid}`;
  }
  return u;
}

export function buildCustomersCsv(customers) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["Tên khách hàng", "SĐT", "Nhãn", "Địa chỉ", "Ngày hẹn", "Số lần ghé", "Ghi chú", "Lat", "Lng", "Link Google Maps"];
  const lines = [header.map(esc).join(",")];
  customers.forEach((c) => {
    const lbl = getCrmLabel(c.labelId).name;
    const gmap = `https://www.google.com/maps?q=${c.lat.toFixed(6)},${c.lng.toFixed(6)}`;
    lines.push([c.name, c.phone, lbl, c.address, c.nextVisit, (c.checkins || []).length, c.note, c.lat.toFixed(6), c.lng.toFixed(6), gmap].map(esc).join(","));
  });
  return "\uFEFF" + lines.join("\r\n");
}

export function buildSampleCsvTemplate() {
  const today = todayIsoDate();
  const sample = [
    { name: "Đại lý Minh Phát (Mẫu)", phone: "0912345678", labelId: "today", address: "Đường Trần Hưng Đạo, Phường Tân Thành, Tỉnh Cà Mau", nextVisit: today, note: "Cần giao hàng mẫu chiều nay", lat: 9.1786, lng: 105.1582, checkins: [] },
    { name: "Cửa hàng Hải Sản Cô Ba (Mẫu)", phone: "0987654321", labelId: "vip", address: "Khu Chợ Cà Mau, Phường Tân Thành, Tỉnh Cà Mau", nextVisit: addDaysIso(5), note: "Khách VIP đặt định kỳ", lat: 9.1779, lng: 105.1494, checkins: [] },
    { name: "Quán Cafe Sân Vườn An Xuyên (Mẫu)", phone: "0909112233", labelId: "potential", address: "Đường Ngô Quyền, Phường An Xuyên, Tỉnh Cà Mau", nextVisit: addDaysIso(7), note: "Đã gửi báo giá", lat: 9.1851, lng: 105.1478, checkins: [] }
  ];
  return buildCustomersCsv(sample);
}

export function buildCustomersKml(customers) {
  const escXml = (s) =>
    String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const placemarks = customers
    .map((c) => {
      const lbl = getCrmLabel(c.labelId);
      const desc = [
        `Nhãn: ${lbl.name}`,
        c.phone ? `SĐT: ${c.phone}` : "",
        c.address ? `Địa chỉ: ${c.address}` : "",
        c.nextVisit ? `Hẹn ghé: ${c.nextVisit}` : "",
        c.note ? `Ghi chú: ${c.note}` : ""
      ].filter(Boolean).join("\n");
      return `    <Placemark>\n      <name>${escXml(c.name)}</name>\n      <description>${escXml(desc)}</description>\n      <Point><coordinates>${c.lng.toFixed(6)},${c.lat.toFixed(6)},0</coordinates></Point>\n    </Placemark>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n    <name>Khách hàng Cà Mau Satellite Pro</name>\n${placemarks}\n  </Document>\n</kml>`;
}

export function sortNearestRoute(origin, customers) {
  if (!customers.length) return [];
  const remaining = [...customers];
  const ordered = [];
  let cur = { lat: origin.lat, lng: origin.lng };
  const distSq = (a, b) => {
    const dLat = a.lat - b.lat;
    const dLng = (a.lng - b.lng) * Math.cos((a.lat * Math.PI) / 180);
    return dLat * dLat + dLng * dLng;
  };
  while (remaining.length) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d = distSq(cur, remaining[i]);
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    }
    const next = remaining.splice(bestIdx, 1)[0];
    ordered.push(next);
    cur = next;
  }
  return ordered;
}

export function buildMultiStopGoogleMapsUrl(origin, orderedCustomers) {
  const stops = orderedCustomers.slice(0, 9);
  const parts = [`${origin.lat.toFixed(6)},${origin.lng.toFixed(6)}`];
  stops.forEach((c) => parts.push(`${c.lat.toFixed(6)},${c.lng.toFixed(6)}`));
  return `https://www.google.com/maps/dir/${parts.join("/")}`;
}
