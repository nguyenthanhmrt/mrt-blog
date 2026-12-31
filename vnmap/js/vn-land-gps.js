/* ============================================================================
   VIỆT NAM SATELLITE PRO 2026 (v5.1) — MODULE ĐO ĐẤT CHUYÊN NGHIỆP & GPS PRO
   - Tính diện tích địa cầu (Spherical Excess), chu vi, chiều dài từng cạnh (m/km)
   - Quy đổi đầy đủ đơn vị đo đất Việt Nam:
     + m², ha, km²
     + Công tầm lớn Miền Tây (1.296 m²)
     + Công tầm nhỏ Nam Bộ (1.000 m²)
     + Sào Bắc Bộ (360 m²)
     + Sào Trung Bộ (500 m²)
   - Ước tính giá trị thửa đất theo đơn giá (triệu/m², triệu/công, triệu/sào, tỷ/ha)
   - Lưu danh sách thửa đất (localStorage), xuất GeoJSON & KML (Google Earth), chép báo cáo Zalo
   - Định vị Xã/Phường PiP trong dữ liệu đã tải & IP Geolocation fallback an toàn
   ============================================================================ */

export const LAND_PARCELS_KEY = "vn_sat_land_parcels_v51";

const EARTH_RADIUS_M = 6371008.8;
const WGS84_A = 6378137;

export const VN_LAND_UNITS = {
  CONG_LON_M2: 1296,  // Công tầm lớn Miền Tây (36m × 36m)
  CONG_NHO_M2: 1000,  // Công tầm nhỏ Nam Bộ (10 công = 1 ha)
  SAO_BAC_M2: 360,    // Sào Bắc Bộ (10 sào = 1 mẫu Bắc Bộ = 3.600 m²)
  SAO_TRUNG_M2: 500   // Sào Trung Bộ (10 sào = 1 mẫu Trung Bộ = 5.000 m²)
};

export function haversineDistanceM(lat1, lng1, lat2, lng2) {
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
}

export function computePolygonAreaM2Pro(pts = []) {
  if (!Array.isArray(pts) || pts.length < 3) return 0;
  const rad = (d) => (d * Math.PI) / 180;
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    area += (rad(p2[1]) - rad(p1[1])) * (2 + Math.sin(rad(p1[0])) + Math.sin(rad(p2[0])));
  }
  return Math.abs((area * WGS84_A * WGS84_A) / 2);
}

export function formatEdgeLength(m) {
  if (!Number.isFinite(m) || m <= 0) return "0 m";
  if (m >= 1000) return `${(m / 1000).toFixed(m >= 10000 ? 1 : 2)} km`;
  if (m >= 100) return `${Math.round(m).toLocaleString("vi-VN")} m`;
  return `${m.toFixed(1)} m`;
}

export function formatVnDecimal(val, digits = 2) {
  if (!Number.isFinite(val)) return "0";
  return val.toLocaleString("vi-VN", { minimumFractionDigits: 0, maximumFractionDigits: digits });
}

export function computeLandMetrics(pts = [], mode = "area") {
  const clean = (pts || []).filter((p) => Array.isArray(p) && p.length >= 2 && Number.isFinite(p[0]) && Number.isFinite(p[1]));
  const isArea = mode === "area";
  const segments = [];
  let totalLengthM = 0;

  if (clean.length >= 2) {
    const segCount = isArea && clean.length >= 3 ? clean.length : clean.length - 1;
    for (let i = 0; i < segCount; i++) {
      const a = clean[i];
      const b = clean[(i + 1) % clean.length];
      const lengthM = haversineDistanceM(a[0], a[1], b[0], b[1]);
      totalLengthM += lengthM;
      segments.push({
        index: i,
        from: a,
        to: b,
        mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        lengthM,
        label: formatEdgeLength(lengthM)
      });
    }
  }

  const areaM2 = isArea && clean.length >= 3 ? computePolygonAreaM2Pro(clean) : 0;
  const areaHa = areaM2 / 10000;
  const areaKm2 = areaM2 / 1e6;
  const congLon = areaM2 / VN_LAND_UNITS.CONG_LON_M2;
  const congNho = areaM2 / VN_LAND_UNITS.CONG_NHO_M2;
  const saoBac = areaM2 / VN_LAND_UNITS.SAO_BAC_M2;
  const saoTrung = areaM2 / VN_LAND_UNITS.SAO_TRUNG_M2;

  let centroid = null;
  if (clean.length > 0) {
    const latSum = clean.reduce((s, p) => s + p[0], 0);
    const lngSum = clean.reduce((s, p) => s + p[1], 0);
    centroid = [latSum / clean.length, lngSum / clean.length];
  }

  return {
    mode: isArea ? "area" : "dist",
    pointCount: clean.length,
    segments,
    totalLengthM,
    perimeterLabel: formatEdgeLength(totalLengthM),
    areaM2,
    areaHa,
    areaKm2,
    congLon,
    congNho,
    saoBac,
    saoTrung,
    centroid
  };
}

export function formatAreaPrimary(areaM2) {
  if (!Number.isFinite(areaM2) || areaM2 <= 0) return "0 m²";
  if (areaM2 >= 1e6) return `${formatVnDecimal(areaM2 / 1e6, 2)} km² (${formatVnDecimal(areaM2 / 1e4, 1)} ha)`;
  if (areaM2 >= 1e4) return `${Math.round(areaM2).toLocaleString("vi-VN")} m² (${formatVnDecimal(areaM2 / 1e4, 2)} ha)`;
  return `${formatVnDecimal(areaM2, areaM2 < 100 ? 1 : 0)} m²`;
}

export function formatCompactAreaBadge(metrics) {
  if (!metrics || metrics.areaM2 <= 0) return "";
  if (metrics.areaM2 >= 1e6) return `${formatVnDecimal(metrics.areaKm2, 2)} km²`;
  if (metrics.areaM2 >= 1e4) return `${formatVnDecimal(metrics.areaHa, 2)} ha · ${formatVnDecimal(metrics.congLon, 1)} công`;
  if (metrics.areaM2 >= 1000) return `${Math.round(metrics.areaM2).toLocaleString("vi-VN")} m² · ${formatVnDecimal(metrics.congLon, 2)} công`;
  return `${formatVnDecimal(metrics.areaM2, 1)} m²`;
}

export function estimateLandValueVnd(areaM2, unitPriceInput, unitType = "m2") {
  const price = Number(unitPriceInput);
  if (!Number.isFinite(areaM2) || areaM2 <= 0 || !Number.isFinite(price) || price <= 0) {
    return { totalVnd: 0, formatted: "—" };
  }
  let units = 0;
  let multiplierVnd = 1e6; // Mặc định nhập đơn vị triệu đồng
  switch (unitType) {
    case "cong_lon":
      units = areaM2 / VN_LAND_UNITS.CONG_LON_M2;
      break;
    case "cong_nho":
      units = areaM2 / VN_LAND_UNITS.CONG_NHO_M2;
      break;
    case "sao_bac":
      units = areaM2 / VN_LAND_UNITS.SAO_BAC_M2;
      break;
    case "sao_trung":
      units = areaM2 / VN_LAND_UNITS.SAO_TRUNG_M2;
      break;
    case "ha":
      units = areaM2 / 10000;
      multiplierVnd = 1e9; // Nhập tỷ đồng / ha
      break;
    default:
      units = areaM2;
      break;
  }
  const totalVnd = units * price * multiplierVnd;
  return { totalVnd, formatted: formatVndShort(totalVnd) };
}

export function formatVndShort(vnd) {
  if (!Number.isFinite(vnd) || vnd <= 0) return "0 đ";
  if (vnd >= 1e9) return `${formatVnDecimal(vnd / 1e9, 2)} tỷ đ`;
  if (vnd >= 1e6) return `${formatVnDecimal(vnd / 1e6, 1)} triệu đ`;
  return `${Math.round(vnd).toLocaleString("vi-VN")} đ`;
}

/* ---------- LƯU TRỮ & XUẤT THỬA ĐẤT (LOCALSTORAGE · GEOJSON · KML · BÁO CÁO) ---------- */
export function loadSavedParcels() {
  try {
    const raw = JSON.parse(localStorage.getItem(LAND_PARCELS_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function writeSavedParcels(list) {
  try {
    localStorage.setItem(LAND_PARCELS_KEY, JSON.stringify(list.slice(0, 60)));
  } catch {}
}

export function saveLandParcel({ name, mode = "area", pts = [], provinceName = "", communeName = "", note = "" }) {
  const m = computeLandMetrics(pts, mode);
  const cleanPts = pts.map((p) => [Number(p[0].toFixed(6)), Number(p[1].toFixed(6))]);
  const parcel = {
    id: `land_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: String(name || (mode === "area" ? "Thửa đất mới" : "Tuyến đo mới")).trim(),
    mode: m.mode,
    pts: cleanPts,
    areaM2: Math.round(m.areaM2 * 10) / 10,
    totalLengthM: Math.round(m.totalLengthM * 10) / 10,
    provinceName: provinceName || "Việt Nam",
    communeName: communeName || "",
    note: String(note || "").trim(),
    createdAt: Date.now()
  };
  const list = loadSavedParcels();
  list.unshift(parcel);
  writeSavedParcels(list);
  return { parcel, list };
}

export function deleteLandParcel(id) {
  const list = loadSavedParcels().filter((p) => p.id !== id);
  writeSavedParcels(list);
  return list;
}

export function exportParcelGeoJson({ name = "Thua-dat-VN", mode = "area", pts = [], provinceName = "", communeName = "" }) {
  const m = computeLandMetrics(pts, mode);
  const coords = pts.map((p) => [Number(p[1].toFixed(6)), Number(p[0].toFixed(6))]);
  const features = [];
  if (m.mode === "area" && coords.length >= 3) {
    const ring = [...coords, coords[0]];
    features.push({
      type: "Feature",
      properties: {
        name,
        mode: "area",
        province: provinceName,
        commune: communeName,
        area_m2: Math.round(m.areaM2 * 10) / 10,
        area_ha: Number(m.areaHa.toFixed(4)),
        cong_lon_1296m2: Number(m.congLon.toFixed(3)),
        cong_nho_1000m2: Number(m.congNho.toFixed(3)),
        sao_bac_360m2: Number(m.saoBac.toFixed(3)),
        sao_trung_500m2: Number(m.saoTrung.toFixed(3)),
        perimeter_m: Math.round(m.totalLengthM * 10) / 10,
        edges_m: m.segments.map((s) => Math.round(s.lengthM * 10) / 10)
      },
      geometry: { type: "Polygon", coordinates: [ring] }
    });
  } else if (coords.length >= 2) {
    features.push({
      type: "Feature",
      properties: {
        name,
        mode: "dist",
        province: provinceName,
        commune: communeName,
        length_m: Math.round(m.totalLengthM * 10) / 10
      },
      geometry: { type: "LineString", coordinates: coords }
    });
  }
  coords.forEach((c, idx) => {
    features.push({
      type: "Feature",
      properties: { vertex: idx + 1, name: `Đỉnh ${idx + 1}` },
      geometry: { type: "Point", coordinates: c }
    });
  });
  return JSON.stringify({ type: "FeatureCollection", features }, null, 2);
}

function escapeXml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
}

export function exportParcelKml({ name = "Thua-dat-VN", mode = "area", pts = [], provinceName = "", communeName = "" }) {
  const m = computeLandMetrics(pts, mode);
  const coordLines = pts.map((p) => `${p[1].toFixed(6)},${p[0].toFixed(6)},0`);
  const isPoly = m.mode === "area" && pts.length >= 3;
  if (isPoly) coordLines.push(coordLines[0]);
  const desc = isPoly
    ? `Diện tích: ${formatAreaPrimary(m.areaM2)} | Công lớn (1.296m²): ${formatVnDecimal(m.congLon, 2)} | Công nhỏ (1.000m²): ${formatVnDecimal(m.congNho, 2)} | Sào Bắc: ${formatVnDecimal(m.saoBac, 2)} | Chu vi: ${m.perimeterLabel}`
    : `Tổng chiều dài: ${m.perimeterLabel} (${pts.length} điểm)`;
  const loc = [communeName, provinceName].filter(Boolean).join(", ");
  const geom = isPoly
    ? `<Polygon><outerBoundaryIs><LinearRing><coordinates>${coordLines.join(" ")}</coordinates></LinearRing></outerBoundaryIs></Polygon>`
    : `<LineString><coordinates>${coordLines.join(" ")}</coordinates></LineString>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escapeXml(name)}</name>
    <Style id="vnLandStyle">
      <LineStyle><color>ff99d334</color><width>3</width></LineStyle>
      <PolyStyle><color>5581b910</color></PolyStyle>
    </Style>
    <Placemark>
      <name>${escapeXml(name)}</name>
      <description>${escapeXml(loc ? `${loc} — ${desc}` : desc)}</description>
      <styleUrl>#vnLandStyle</styleUrl>
      ${geom}
    </Placemark>
  </Document>
</kml>`;
}

export function buildParcelReportText(metrics, { name = "", provinceName = "", communeName = "", priceText = "" } = {}) {
  const title = name || (metrics.mode === "area" ? "KẾT QUẢ ĐO ĐẤT" : "KẾT QUẢ ĐO KHOẢNG CÁCH");
  const loc = [communeName, provinceName].filter(Boolean).join(", ") || "Việt Nam";
  const lines = [`📐 ${title}`, `📍 Khu vực: ${loc}`];
  if (metrics.mode === "area" && metrics.areaM2 > 0) {
    lines.push(`▫️ Diện tích: ${formatAreaPrimary(metrics.areaM2)}`);
    lines.push(`▫️ Chu vi: ${metrics.perimeterLabel} (${metrics.pointCount} góc ranh)`);
    lines.push(`▫️ Quy đổi VN:`);
    lines.push(`   • Công tầm lớn (1.296m²): ${formatVnDecimal(metrics.congLon, 2)} công`);
    lines.push(`   • Công tầm nhỏ (1.000m²): ${formatVnDecimal(metrics.congNho, 2)} công`);
    lines.push(`   • Sào Bắc Bộ (360m²): ${formatVnDecimal(metrics.saoBac, 2)} sào`);
    lines.push(`   • Sào Trung Bộ (500m²): ${formatVnDecimal(metrics.saoTrung, 2)} sào`);
    if (metrics.segments.length) {
      lines.push(`▫️ Chiều dài các cạnh: ${metrics.segments.map((s, i) => `Cạnh ${i + 1}: ${s.label}`).join(" · ")}`);
    }
    if (priceText && priceText !== "—") {
      lines.push(`💰 Ước tính giá trị: ${priceText}`);
    }
  } else {
    lines.push(`▫️ Tổng chiều dài: ${metrics.perimeterLabel} (${metrics.pointCount} điểm)`);
    if (metrics.segments.length > 1) {
      lines.push(`▫️ Từng đoạn: ${metrics.segments.map((s, i) => `Đ${i + 1}: ${s.label}`).join(" · ")}`);
    }
  }
  if (metrics.centroid) {
    const [lat, lng] = metrics.centroid;
    lines.push(`🗺️ Tọa độ tâm: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
    lines.push(`🔗 Google Maps: https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`);
  }
  lines.push("— Việt Nam Satellite Pro 2026");
  return lines.join("\n");
}

/* ---------- ĐỊNH DANH XÃ/PHƯỜNG TẠI ĐIỂM GPS (RAY-CASTING PIP) ---------- */
function pointInRingLatLng(lat, lng, ring) {
  if (!Array.isArray(ring) || ring.length < 3) return false;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const yi = ring[i][0], xi = ring[i][1];
    const yj = ring[j][0], xj = ring[j][1];
    const intersect = (yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / ((yj - yi) || 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function findCommuneInLoadedData(lat, lng, loadedData) {
  const units = loadedData?.units;
  if (!Array.isArray(units) || !units.length) return null;
  for (const u of units) {
    const rings = u.r || [];
    for (const ring of rings) {
      if (pointInRingLatLng(lat, lng, ring)) return u;
    }
  }
  // Fallback: nếu ở sát ranh giới (sai số GPS vài mét), chọn xã gần tâm nhất trong 6 km
  let best = null;
  let bestD = 6000;
  for (const u of units) {
    if (!Array.isArray(u.c) || u.c.length < 2) continue;
    const d = haversineDistanceM(lat, lng, u.c[0], u.c[1]);
    if (d < bestD) { bestD = d; best = u; }
  }
  return best;
}

/* ---------- IP GEOLOCATION FALLBACK (KHI MÁY TÍNH / TRÌNH DUYỆT KHÔNG CÓ GPS) ---------- */
export async function fetchIpApproxLocation() {
  const tryFetch = async (url, parseFn) => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
    try {
      const res = await fetch(url, { signal: ctrl?.signal });
      if (!res.ok) return null;
      const d = await res.json();
      return parseFn(d);
    } catch {
      return null;
    } finally {
      if (tid) clearTimeout(tid);
    }
  };

  const primary = await tryFetch("https://get.geojs.io/v1/ip/geo.json", (d) => {
    const lat = parseFloat(d?.latitude);
    const lng = parseFloat(d?.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return { lat, lng, city: d.city || "", region: d.region || "", accuracy: 5000, source: "ip" };
  });
  if (primary) return primary;

  return tryFetch("https://ipwho.is/", (d) => {
    if (d?.success === false) return null;
    const lat = parseFloat(d?.latitude);
    const lng = parseFloat(d?.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return { lat, lng, city: d.city || "", region: d.region || "", accuracy: 5000, source: "ip" };
  });
}
