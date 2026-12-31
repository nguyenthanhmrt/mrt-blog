/* ============================================================================
   VIỆT NAM SATELLITE PRO 2026 (v5.2) — ĐO ĐẤT ĐỊA CHÍNH CAO CẤP & GPS PRO
   - 3 chế độ: Đo diện tích đất (Polygon), Đo khoảng cách (Polyline), Đo bán kính (Circle)
   - Quy đổi đủ 3 miền VN: m², ha, km², Công tầm lớn (1.296m²), Công tầm nhỏ (1.000m²),
     Sào Bắc Bộ (360m²), Mẫu Bắc Bộ (3.600m²), Sào Trung Bộ (500m²), Mẫu Trung Bộ (5.000m²)
   - Góc phương vị cạnh (Azimuth), kiểm tra ranh tự cắt (Self-Intersection)
   - Nhập tọa độ góc ranh từ Sổ đỏ (VN-2000 X/Y hoặc WGS-84 Lat/Lng)
   - Định giá đất theo m² / Công / Sào / Mẫu / ha / Mét ngang mặt tiền
   - Xuất Phiếu Trích Đo Địa Chính HD (PNG 1200×1600), GeoJSON, KML & Báo cáo Zalo
   - Dữ liệu Hướng dẫn Menu khi truy cập + Tour chỉ dẫn trực quan từng nút
   ============================================================================ */

export const LAND_PARCELS_KEY = "vn_sat_land_parcels_v51";

const EARTH_RADIUS_M = 6371008.8;
const WGS84_A = 6378137;

export const VN_LAND_UNITS = {
  CONG_LON_M2: 1296,   // Công tầm lớn Miền Tây (36m × 36m)
  CONG_NHO_M2: 1000,   // Công tầm nhỏ Nam Bộ (10 công = 1 ha)
  SAO_BAC_M2: 360,     // Sào Bắc Bộ (10 sào = 1 mẫu Bắc Bộ = 3.600 m²)
  MAU_BAC_M2: 3600,    // Mẫu Bắc Bộ
  SAO_TRUNG_M2: 500,   // Sào Trung Bộ (10 sào = 1 mẫu Trung Bộ = 5.000 m²)
  MAU_TRUNG_M2: 5000   // Mẫu Trung Bộ
};

export function haversineDistanceM(lat1, lng1, lat2, lng2) {
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
}

export function computeBearingDeg(lat1, lng1, lat2, lng2) {
  const rad = (d) => (d * Math.PI) / 180;
  const phi1 = rad(lat1);
  const phi2 = rad(lat2);
  const dLam = rad(lng2 - lng1);
  const y = Math.sin(dLam) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLam);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export function formatBearingVi(deg) {
  if (!Number.isFinite(deg)) return "—";
  const dirs = ["B", "ĐB", "Đ", "ĐN", "N", "TN", "T", "TB"];
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return `${Math.round(deg)}° ${dirs[idx]}`;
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

function segmentsIntersect(a, b, c, d) {
  const orient = (p, q, r) => (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
  const o1 = orient(a, b, c);
  const o2 = orient(a, b, d);
  const o3 = orient(c, d, a);
  const o4 = orient(c, d, b);
  return (o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0);
}

export function hasSelfIntersection(pts = []) {
  if (!Array.isArray(pts) || pts.length < 4) return false;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue; // adjacent closing edge
      const c = pts[j];
      const d = pts[(j + 1) % n];
      if (segmentsIntersect(a, b, c, d)) return true;
    }
  }
  return false;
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
  const normalizedMode = mode === "dist" ? "dist" : mode === "radius" ? "radius" : "area";
  const segments = [];
  let totalLengthM = 0;
  let areaM2 = 0;
  let radiusM = 0;
  let selfIntersecting = false;

  if (normalizedMode === "radius") {
    if (clean.length >= 2) {
      const a = clean[0];
      const b = clean[1];
      radiusM = haversineDistanceM(a[0], a[1], b[0], b[1]);
      const bearingDeg = computeBearingDeg(a[0], a[1], b[0], b[1]);
      segments.push({
        index: 0,
        from: a,
        to: b,
        mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        lengthM: radiusM,
        label: `R = ${formatEdgeLength(radiusM)}`,
        bearingDeg,
        bearingLabel: formatBearingVi(bearingDeg)
      });
      totalLengthM = 2 * Math.PI * radiusM; // Chu vi hình tròn
      areaM2 = Math.PI * radiusM * radiusM;
    }
  } else if (clean.length >= 2) {
    const isArea = normalizedMode === "area";
    const segCount = isArea && clean.length >= 3 ? clean.length : clean.length - 1;
    for (let i = 0; i < segCount; i++) {
      const a = clean[i];
      const b = clean[(i + 1) % clean.length];
      const lengthM = haversineDistanceM(a[0], a[1], b[0], b[1]);
      const bearingDeg = computeBearingDeg(a[0], a[1], b[0], b[1]);
      totalLengthM += lengthM;
      segments.push({
        index: i,
        from: a,
        to: b,
        mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        lengthM,
        label: formatEdgeLength(lengthM),
        bearingDeg,
        bearingLabel: formatBearingVi(bearingDeg)
      });
    }
    if (isArea && clean.length >= 3) {
      areaM2 = computePolygonAreaM2Pro(clean);
      selfIntersecting = hasSelfIntersection(clean);
    }
  }

  const areaHa = areaM2 / 10000;
  const areaKm2 = areaM2 / 1e6;
  const congLon = areaM2 / VN_LAND_UNITS.CONG_LON_M2;
  const congNho = areaM2 / VN_LAND_UNITS.CONG_NHO_M2;
  const saoBac = areaM2 / VN_LAND_UNITS.SAO_BAC_M2;
  const mauBac = areaM2 / VN_LAND_UNITS.MAU_BAC_M2;
  const saoTrung = areaM2 / VN_LAND_UNITS.SAO_TRUNG_M2;
  const mauTrung = areaM2 / VN_LAND_UNITS.MAU_TRUNG_M2;
  const frontageM = segments[0]?.lengthM || 0;

  let centroid = null;
  if (normalizedMode === "radius" && clean.length > 0) {
    centroid = [clean[0][0], clean[0][1]];
  } else if (clean.length > 0) {
    const latSum = clean.reduce((s, p) => s + p[0], 0);
    const lngSum = clean.reduce((s, p) => s + p[1], 0);
    centroid = [latSum / clean.length, lngSum / clean.length];
  }

  return {
    mode: normalizedMode,
    pointCount: clean.length,
    segments,
    totalLengthM,
    perimeterLabel: formatEdgeLength(totalLengthM),
    radiusM,
    radiusLabel: formatEdgeLength(radiusM),
    diameterLabel: formatEdgeLength(radiusM * 2),
    frontageM,
    areaM2,
    areaHa,
    areaKm2,
    congLon,
    congNho,
    saoBac,
    mauBac,
    saoTrung,
    mauTrung,
    selfIntersecting,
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
  if (metrics.mode === "radius") {
    return `R ${metrics.radiusLabel} · ${metrics.areaM2 >= 1e4 ? `${formatVnDecimal(metrics.areaHa, 2)} ha` : `${Math.round(metrics.areaM2).toLocaleString("vi-VN")} m²`}`;
  }
  if (metrics.areaM2 >= 1e6) return `${formatVnDecimal(metrics.areaKm2, 2)} km²`;
  if (metrics.areaM2 >= 1e4) return `${formatVnDecimal(metrics.areaHa, 2)} ha · ${formatVnDecimal(metrics.congLon, 1)} công`;
  if (metrics.areaM2 >= 1000) return `${Math.round(metrics.areaM2).toLocaleString("vi-VN")} m² · ${formatVnDecimal(metrics.congLon, 2)} công`;
  return `${formatVnDecimal(metrics.areaM2, 1)} m²`;
}

export function estimateLandValueVnd(areaM2, unitPriceInput, unitType = "m2", frontageM = 0) {
  const price = Number(unitPriceInput);
  if (!Number.isFinite(price) || price <= 0) return { totalVnd: 0, formatted: "—" };
  if (unitType === "m_ngang") {
    if (!Number.isFinite(frontageM) || frontageM <= 0) return { totalVnd: 0, formatted: "—" };
    const totalVnd = frontageM * price * 1e6;
    return { totalVnd, formatted: formatVndShort(totalVnd) };
  }
  if (!Number.isFinite(areaM2) || areaM2 <= 0) return { totalVnd: 0, formatted: "—" };
  let units = 0;
  let multiplierVnd = 1e6;
  switch (unitType) {
    case "cong_lon": units = areaM2 / VN_LAND_UNITS.CONG_LON_M2; break;
    case "cong_nho": units = areaM2 / VN_LAND_UNITS.CONG_NHO_M2; break;
    case "sao_bac": units = areaM2 / VN_LAND_UNITS.SAO_BAC_M2; break;
    case "mau_bac": units = areaM2 / VN_LAND_UNITS.MAU_BAC_M2; break;
    case "sao_trung": units = areaM2 / VN_LAND_UNITS.SAO_TRUNG_M2; break;
    case "mau_trung": units = areaM2 / VN_LAND_UNITS.MAU_TRUNG_M2; break;
    case "ha":
      units = areaM2 / 10000;
      multiplierVnd = 1e9;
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

/* ---------- NHẬP TỌA ĐỘ GÓC RANH TỪ SỔ ĐỎ (VN-2000 X/Y & WGS-84 LAT/LNG) ---------- */
export function parseRedBookCoords(rawText, {
  coordSystem = "auto",
  centralMeridian = 105.75,
  zoneWidth = 3,
  vn2000ToWgs84Fn = null
} = {}) {
  const lines = String(rawText || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const pts = [];
  let detectedSystem = coordSystem === "auto" ? "unknown" : coordSystem;
  let skippedLines = 0;

  for (const line of lines) {
    // Bỏ tiền tố số thứ tự góc như "1.", "M1:", "Đỉnh 1:"
    const cleaned = line.replace(/^(?:đỉnh|mốc|góc|m|p)?\s*\d+\s*[:.)\-]\s*/i, "");
    const nums = [...cleaned.matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => parseFloat(m[0]));
    if (nums.length < 2) { skippedLines++; continue; }

    // Nếu người dùng dán cả cột STT (vd: "1 1014250.5 516320.2") thì lấy 2 số tọa độ cuối
    let a = nums[0];
    let b = nums[1];
    if (nums.length >= 3 && Math.abs(nums[0]) < 100 && Math.abs(nums[1]) > 7 && Math.abs(nums[2]) > 100) {
      a = nums[1];
      b = nums[2];
    }

    const isVn2000Pair = Math.abs(a) > 100000 && Math.abs(b) > 100000;
    const isWgsPair = (a >= 5 && a <= 26 && b >= 98 && b <= 118) || (b >= 5 && b <= 26 && a >= 98 && a <= 118);

    const modeToUse = coordSystem === "auto"
      ? (isVn2000Pair ? "vn2000" : isWgsPair ? "wgs84" : "unknown")
      : coordSystem;

    if (modeToUse === "vn2000" && vn2000ToWgs84Fn) {
      // Trong VN-2000 tại Việt Nam: X (Northing) nằm khoảng 850.000 – 2.650.000; Y (Easting) nằm khoảng 250.000 – 750.000
      let northX = a;
      let eastY = b;
      if (a < 800000 && b >= 800000) {
        northX = b;
        eastY = a;
      }
      const res = vn2000ToWgs84Fn(northX, eastY, centralMeridian, zoneWidth);
      if (res && Number.isFinite(res.lat) && Number.isFinite(res.lng) && res.lat >= 5 && res.lat <= 26) {
        pts.push([res.lat, res.lng]);
        detectedSystem = "vn2000";
      } else {
        skippedLines++;
      }
    } else if (modeToUse === "wgs84") {
      let lat = a;
      let lng = b;
      if (a > 50 && b < 50) { lat = b; lng = a; }
      if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
        pts.push([Number(lat.toFixed(6)), Number(lng.toFixed(6))]);
        detectedSystem = "wgs84";
      } else {
        skippedLines++;
      }
    } else {
      skippedLines++;
    }
  }

  // Nếu điểm cuối trùng khít điểm đầu (kiểu khép vòng sổ đỏ), bỏ bớt điểm trùng cuối
  if (pts.length >= 4) {
    const first = pts[0];
    const last = pts[pts.length - 1];
    if (haversineDistanceM(first[0], first[1], last[0], last[1]) < 0.25) {
      pts.pop();
    }
  }

  return { pts, detectedSystem, count: pts.length, skippedLines };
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
    name: String(name || (m.mode === "area" ? "Thửa đất mới" : m.mode === "radius" ? "Vùng bán kính mới" : "Tuyến đo mới")).trim(),
    mode: m.mode,
    pts: cleanPts,
    areaM2: Math.round(m.areaM2 * 10) / 10,
    totalLengthM: Math.round(m.totalLengthM * 10) / 10,
    radiusM: Math.round(m.radiusM * 10) / 10,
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
        mau_bac_3600m2: Number(m.mauBac.toFixed(3)),
        sao_trung_500m2: Number(m.saoTrung.toFixed(3)),
        mau_trung_5000m2: Number(m.mauTrung.toFixed(3)),
        perimeter_m: Math.round(m.totalLengthM * 10) / 10,
        edges_m: m.segments.map((s) => Math.round(s.lengthM * 10) / 10)
      },
      geometry: { type: "Polygon", coordinates: [ring] }
    });
  } else if (m.mode === "radius" && coords.length >= 2) {
    // Tạo đa giác 48 cạnh xấp xỉ hình tròn để mọi phần mềm GIS/Google Earth mở chuẩn
    const [cLat, cLng] = pts[0];
    const ring = [];
    const cosLat = Math.cos((cLat * Math.PI) / 180) || 1;
    for (let i = 0; i <= 48; i++) {
      const ang = (i / 48) * Math.PI * 2;
      const dLat = (m.radiusM * Math.cos(ang)) / 111320;
      const dLng = (m.radiusM * Math.sin(ang)) / (111320 * cosLat);
      ring.push([Number((cLng + dLng).toFixed(6)), Number((cLat + dLat).toFixed(6))]);
    }
    features.push({
      type: "Feature",
      properties: {
        name,
        mode: "radius",
        province: provinceName,
        commune: communeName,
        radius_m: Math.round(m.radiusM * 10) / 10,
        area_m2: Math.round(m.areaM2 * 10) / 10,
        circumference_m: Math.round(m.totalLengthM * 10) / 10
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
      properties: { vertex: idx + 1, name: m.mode === "radius" ? (idx === 0 ? "Tâm" : "Biên") : `Đỉnh ${idx + 1}` },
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
  let coordLines = pts.map((p) => `${p[1].toFixed(6)},${p[0].toFixed(6)},0`);
  const isPoly = (m.mode === "area" && pts.length >= 3) || (m.mode === "radius" && pts.length >= 2);
  if (m.mode === "radius" && pts.length >= 2) {
    const [cLat, cLng] = pts[0];
    const cosLat = Math.cos((cLat * Math.PI) / 180) || 1;
    coordLines = [];
    for (let i = 0; i <= 48; i++) {
      const ang = (i / 48) * Math.PI * 2;
      const dLat = (m.radiusM * Math.cos(ang)) / 111320;
      const dLng = (m.radiusM * Math.sin(ang)) / (111320 * cosLat);
      coordLines.push(`${(cLng + dLng).toFixed(6)},${(cLat + dLat).toFixed(6)},0`);
    }
  } else if (isPoly) {
    coordLines.push(coordLines[0]);
  }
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
  const title = name || (metrics.mode === "area" ? "PHIẾU ĐO ĐẤT ĐỊA CHÍNH" : metrics.mode === "radius" ? "KẾT QUẢ ĐO BÁN KÍNH" : "KẾT QUẢ ĐO KHOẢNG CÁCH");
  const loc = [communeName, provinceName].filter(Boolean).join(", ") || "Việt Nam";
  const lines = [`📐 ${title}`, `📍 Khu vực: ${loc}`];
  if ((metrics.mode === "area" || metrics.mode === "radius") && metrics.areaM2 > 0) {
    if (metrics.mode === "radius") {
      lines.push(`⭕ Bán kính R: ${metrics.radiusLabel} (Đường kính: ${metrics.diameterLabel})`);
    }
    lines.push(`▫️ Diện tích: ${formatAreaPrimary(metrics.areaM2)}`);
    lines.push(`▫️ Chu vi: ${metrics.perimeterLabel}${metrics.mode === "area" ? ` (${metrics.pointCount} góc ranh)` : ""}`);
    lines.push(`▫️ Quy đổi đơn vị VN:`);
    lines.push(`   • Công tầm lớn (1.296m²): ${formatVnDecimal(metrics.congLon, 2)} công`);
    lines.push(`   • Công tầm nhỏ (1.000m²): ${formatVnDecimal(metrics.congNho, 2)} công`);
    lines.push(`   • Sào Bắc (360m²): ${formatVnDecimal(metrics.saoBac, 2)} sào (${formatVnDecimal(metrics.mauBac, 2)} mẫu)`);
    lines.push(`   • Sào Trung (500m²): ${formatVnDecimal(metrics.saoTrung, 2)} sào (${formatVnDecimal(metrics.mauTrung, 2)} mẫu)`);
    if (metrics.mode === "area" && metrics.segments.length) {
      lines.push(`▫️ Các cạnh & hướng: ${metrics.segments.map((s, i) => `C${i + 1}: ${s.label} (${s.bearingLabel})`).join(" · ")}`);
    }
    if (priceText && priceText !== "—") {
      lines.push(`💰 Ước tính giá trị: ${priceText}`);
    }
  } else {
    lines.push(`▫️ Tổng chiều dài: ${metrics.perimeterLabel} (${metrics.pointCount} điểm)`);
    if (metrics.segments.length > 1) {
      lines.push(`▫️ Từng đoạn: ${metrics.segments.map((s, i) => `Đ${i + 1}: ${s.label} (${s.bearingLabel})`).join(" · ")}`);
    }
  }
  if (metrics.centroid) {
    const [lat, lng] = metrics.centroid;
    lines.push(`🗺️ Tọa độ tâm: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
    lines.push(`🔗 Google Maps: https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`);
  }
  lines.push("— Việt Nam Satellite Pro 2026 v5.2");
  return lines.join("\n");
}

/* ---------- XUẤT PHIẾU TRÍCH ĐO ĐỊA CHÍNH HD (PNG 1200×1600) ---------- */
export function renderLandSurveySheetPng({
  name = "PHIẾU TRÍCH ĐO THỬA ĐẤT",
  pts = [],
  metrics = null,
  provinceName = "Việt Nam",
  communeName = "",
  centralMeridian = 105.75,
  priceText = "",
  wgs84ToVn2000Fn = null
} = {}) {
  const m = metrics || computeLandMetrics(pts, "area");
  const W = 1200;
  const H = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Nền bản vẽ kỹ thuật sáng sắc nét
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, W, H);

  // Khung viền địa chính 2 lớp
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(38, 38, W - 76, H - 76);

  // Header xanh hải quân
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(40, 40, W - 80, 138);
  ctx.fillStyle = "#fde047";
  ctx.font = "800 22px 'Be Vietnam Pro', system-ui, sans-serif";
  ctx.fillText("🇻🇳 VIỆT NAM SATELLITE PRO 2026 · TRÍCH ĐO ĐỊA CHÍNH SỐ", 72, 86);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 34px 'Be Vietnam Pro', system-ui, sans-serif";
  ctx.fillText(String(name || "TRÍCH ĐO THỬA ĐẤT").toUpperCase().slice(0, 40), 72, 132);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 18px 'Be Vietnam Pro', system-ui, sans-serif";
  const loc = [communeName, provinceName].filter(Boolean).join(" · ") || "Việt Nam";
  const nowStr = new Date().toLocaleString("vi-VN");
  ctx.fillText(`📍 ${loc}   |   Hệ VN-2000 KTT ${centralMeridian}°   |   ${nowStr}`, 72, 162);

  // Vùng bản vẽ hình học thửa đất (có lưới ô vuông kỹ thuật)
  const bx = 64, by = 200, bw = W - 128, bh = 580;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  for (let x = bx; x <= bx + bw; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.stroke();
  }
  for (let y = by; y <= by + bh; y += 40) {
    ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
  }
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, bw, bh);

  // La bàn Bắc ở góc trên phải khung bản vẽ
  const cxN = bx + bw - 54, cyN = by + 58;
  ctx.save();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.moveTo(cxN, cyN - 26); ctx.lineTo(cxN - 11, cyN + 8); ctx.lineTo(cxN, cyN); ctx.lineTo(cxN + 11, cyN + 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#dc2626";
  ctx.font = "800 18px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("B (N)", cxN, cyN - 32);
  ctx.restore();

  // Vẽ hình học thửa đất tỷ lệ đồng nhất theo mét
  if (pts.length >= 2) {
    const refLat = m.centroid ? m.centroid[0] : pts[0][0];
    const cosLat = Math.cos((refLat * Math.PI) / 180) || 1;
    let xyPts = pts.map((p) => [p[1] * 111320 * cosLat, p[0] * 111320]);

    if (m.mode === "radius" && m.radiusM > 0) {
      const cx = bx + bw / 2;
      const cy = by + bh / 2;
      const rPx = Math.min(bw, bh) * 0.36;
      ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
      ctx.strokeStyle = "#059669";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, rPx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#0284c7";
      ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rPx, cy); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 22px 'Be Vietnam Pro', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`R = ${m.radiusLabel}`, cx + rPx / 2, cy - 12);
      ctx.fillStyle = "#047857";
      ctx.font = "800 28px 'Be Vietnam Pro', sans-serif";
      ctx.fillText(formatAreaPrimary(m.areaM2), cx, cy + 44);
    } else {
      const xs = xyPts.map((p) => p[0]);
      const ys = xyPts.map((p) => p[1]);
      const minX = Math.min(...xs), maxX = Math.max(...xs);
      const minY = Math.min(...ys), maxY = Math.max(...ys);
      const spanX = Math.max(1, maxX - minX);
      const spanY = Math.max(1, maxY - minY);
      const pad = 74;
      const scale = Math.min((bw - pad * 2) / spanX, (bh - pad * 2) / spanY);
      const offX = bx + (bw - spanX * scale) / 2;
      const offY = by + (bh - spanY * scale) / 2;

      const screenPts = xyPts.map(([x, y]) => [offX + (x - minX) * scale, offY + (maxY - y) * scale]);

      // Fill & Stroke
      ctx.beginPath();
      screenPts.forEach(([sx, sy], i) => (i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy)));
      if (m.mode === "area" && screenPts.length >= 3) {
        ctx.closePath();
        ctx.fillStyle = "rgba(16, 185, 129, 0.18)";
        ctx.fill();
      }
      ctx.strokeStyle = m.mode === "area" ? "#059669" : "#0284c7";
      ctx.lineWidth = 4;
      ctx.stroke();

      // Nhãn từng cạnh
      m.segments.forEach((seg, idx) => {
        const p1 = screenPts[idx];
        const p2 = screenPts[(idx + 1) % screenPts.length];
        if (!p1 || !p2) return;
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const lbl = seg.label;
        ctx.font = "800 17px 'Be Vietnam Pro', sans-serif";
        const tw = ctx.measureText(lbl).width + 18;
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(mx - tw / 2, my - 13, tw, 26, 12) : ctx.fillRect(mx - tw / 2, my - 13, tw, 26);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.textAlign = "center";
        ctx.fillText(lbl, mx, my + 6);
      });

      // Đỉnh đánh số
      screenPts.forEach(([sx, sy], idx) => {
        ctx.fillStyle = m.mode === "area" ? "#059669" : "#0284c7";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(sx, sy, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 15px 'Be Vietnam Pro', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(idx + 1), sx, sy + 5);
      });

      // Nhãn diện tích chính giữa
      if (m.mode === "area" && m.areaM2 > 0) {
        const cx = screenPts.reduce((s, p) => s + p[0], 0) / screenPts.length;
        const cy = screenPts.reduce((s, p) => s + p[1], 0) / screenPts.length;
        const txt = formatAreaPrimary(m.areaM2);
        ctx.font = "800 22px 'Be Vietnam Pro', sans-serif";
        const tw = ctx.measureText(txt).width + 28;
        ctx.fillStyle = "rgba(4, 120, 87, 0.92)";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - tw / 2, cy - 18, tw, 36, 18) : ctx.fillRect(cx - tw / 2, cy - 18, tw, 36);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(txt, cx, cy + 7);
      }
    }
  }

  // Bảng thông số diện tích & quy đổi VN (3 miền)
  ctx.textAlign = "left";
  const sy = 804;
  ctx.fillStyle = "#ecfdf5";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.fillRect(64, sy, W - 128, 170);
  ctx.strokeRect(64, sy, W - 128, 170);

  ctx.fillStyle = "#065f46";
  ctx.font = "800 22px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(
    m.mode === "dist"
      ? `📏 TỔNG CHIỀU DÀI: ${m.perimeterLabel} (${m.pointCount} điểm)`
      : `⬟ DIỆN TÍCH: ${formatAreaPrimary(m.areaM2)}   |   CHU VI: ${m.perimeterLabel}`,
    88, sy + 42
  );

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 20px 'Be Vietnam Pro', sans-serif";
  if (m.areaM2 > 0) {
    ctx.fillText(`• Công tầm lớn Miền Tây (1.296m²): ${formatVnDecimal(m.congLon, 2)} công`, 88, sy + 84);
    ctx.fillText(`• Công tầm nhỏ Nam Bộ (1.000m²): ${formatVnDecimal(m.congNho, 2)} công`, 610, sy + 84);
    ctx.fillText(`• Sào Bắc Bộ (360m²): ${formatVnDecimal(m.saoBac, 2)} sào (${formatVnDecimal(m.mauBac, 2)} mẫu)`, 88, sy + 120);
    ctx.fillText(`• Sào Trung Bộ (500m²): ${formatVnDecimal(m.saoTrung, 2)} sào (${formatVnDecimal(m.mauTrung, 2)} mẫu)`, 610, sy + 120);
    if (priceText && priceText !== "—") {
      ctx.fillStyle = "#b45309";
      ctx.font = "800 20px 'Be Vietnam Pro', sans-serif";
      ctx.fillText(`💰 Ước tính giá trị thửa đất: ${priceText}`, 88, sy + 154);
    }
  } else {
    ctx.fillText(`• Tọa độ tâm: ${m.centroid ? `${m.centroid[0].toFixed(6)}, ${m.centroid[1].toFixed(6)}` : "—"}`, 88, sy + 92);
  }

  // Bảng tọa độ các góc ranh (WGS-84 & VN-2000)
  const ty = 1002;
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(64, ty, W - 128, 42);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 17px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("GÓC", 80, ty + 27);
  ctx.fillText("WGS-84 (VĨ ĐỘ, KINH ĐỘ)", 156, ty + 27);
  ctx.fillText(`VN-2000 X (BẮC) · KTT ${centralMeridian}°`, 470, ty + 27);
  ctx.fillText("VN-2000 Y (ĐÔNG)", 775, ty + 27);
  ctx.fillText("CẠNH TIẾP", 990, ty + 27);

  const maxRows = Math.min(11, pts.length);
  for (let i = 0; i < maxRows; i++) {
    const ry = ty + 42 + i * 38;
    ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#f1f5f9";
    ctx.fillRect(64, ry, W - 128, 38);
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.strokeRect(64, ry, W - 128, 38);

    const [lat, lng] = pts[i];
    const vn = wgs84ToVn2000Fn ? wgs84ToVn2000Fn(lat, lng, centralMeridian, 3) : null;
    const seg = m.segments[i];
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 16px ui-monospace, Consolas, monospace";
    ctx.fillText(`#${i + 1}`, 84, ry + 25);
    ctx.fillText(`${lat.toFixed(6)}, ${lng.toFixed(6)}`, 156, ry + 25);
    ctx.fillText(vn ? vn.x.toFixed(2) : "—", 470, ry + 25);
    ctx.fillText(vn ? vn.y.toFixed(2) : "—", 775, ry + 25);
    ctx.fillStyle = "#047857";
    ctx.fillText(seg ? seg.label : "—", 990, ry + 25);
  }
  if (pts.length > maxRows) {
    ctx.fillStyle = "#475569";
    ctx.font = "600 15px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(`… và ${pts.length - maxRows} góc ranh khác (xuất GeoJSON/KML để xem đủ 100% đỉnh)`, 76, ty + 42 + maxRows * 38 + 24);
  }

  // Footer
  ctx.fillStyle = "#475569";
  ctx.font = "600 16px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Lưu ý: Kết quả đo theo ảnh vệ tinh & địa cầu WGS-84/VN-2000 mang tính tham khảo trực quan.", 64, H - 56);
  ctx.textAlign = "right";
  ctx.fillStyle = "#0284c7";
  ctx.font = "800 16px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("nguyenthanhazt.tech/vnmap", W - 64, H - 56);

  return canvas.toDataURL("image/png");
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
  let best = null;
  let bestD = 6000;
  for (const u of units) {
    if (!Array.isArray(u.c) || u.c.length < 2) continue;
    const d = haversineDistanceM(lat, lng, u.c[0], u.c[1]);
    if (d < bestD) { bestD = d; best = u; }
  }
  return best;
}

/* ---------- IP GEOLOCATION FALLBACK ---------- */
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

/* ---------- HƯỚNG DẪN CÁC MENU KHI TRUY CẬP & SPOTLIGHT TOUR TƯƠNG TÁC ---------- */
export const MENU_GUIDE_ITEMS = [
  {
    id: "guide_search",
    icon: "🔍",
    title: "Tìm kiếm · Giọng nói · 3D · Phố 360°",
    where: "Thanh trên cùng",
    desc: "Tìm 34 tỉnh mới, 63 tỉnh cũ, biển số xe (VD: 94, 61), 3.320 xã/phường, bật 3D địa hình DEM & Xem phố 360°.",
    action: "search"
  },
  {
    id: "guide_gps",
    icon: "📍",
    title: "Vị trí tôi (GPS) & Bám trực tiếp",
    where: "Thanh nhanh & nút 🎯 bên phải",
    desc: "Định vị chính xác nơi bạn đứng, tự nhận diện Xã/Phường + Tỉnh mới 2026 và cho phép bật Bám GPS khi di chuyển.",
    action: "gps"
  },
  {
    id: "guide_land",
    icon: "📐",
    title: "Đo đất Địa chính Pro (v5.2)",
    where: "Thanh nhanh & nút 📐 bên phải",
    desc: "Đo diện tích (Công lớn/nhỏ, Sào Bắc/Trung, Mẫu, ha), đo bán kính, đi bộ GPS, nhập Sổ đỏ VN-2000 & xuất Phiếu HD.",
    action: "land"
  },
  {
    id: "guide_prov",
    icon: "🇻🇳",
    title: "34 Tỉnh · Tour · 68 Đặc sản · Wayback",
    where: "Hàng nút công cụ nhanh",
    desc: "Tra cứu sáp nhập 63→34 tỉnh, soi ảnh vệ tinh quá khứ 2014–2026, 12 Tour 3 miền có thuyết minh nữ & Hộ chiếu xuyên Việt.",
    action: "provinces"
  },
  {
    id: "guide_hub",
    icon: "⚡",
    title: "Trung tâm Tiện ích (20+ công cụ)",
    where: "Nút ⚡ Tiện ích góc trên trái",
    desc: "Atlat màu chuyên đề, Lập lịch trình, Nhật ký ảnh, AQI/Gió Live, Kính lúp X-Ray, Đổi VN-2000, So sánh 2 tỉnh, Sáng/Tối.",
    action: "hub"
  },
  {
    id: "guide_nav",
    icon: "🧭",
    title: "Chỉ đường OSRM & Thanh địa danh đáy",
    where: "Thanh nhanh & cạnh dưới màn hình",
    desc: "Dẫn đường ô tô/xe máy/EV toàn quốc, tìm trạm xăng/sạc EV dọc tuyến và lướt nhanh 38 địa danh nổi tiếng 3 miền.",
    action: "nav"
  }
];

export const SPOTLIGHT_TOUR_STEPS = [
  {
    target: ".omni-bar",
    badge: "BƯỚC 1 / 6 · THANH ĐIỀU KHIỂN CHÍNH",
    title: "🔍 Tìm kiếm, Giọng nói, Xem Phố 360° & 3D",
    desc: "Chạm ô tìm kiếm để tra 34 tỉnh mới, tỉnh cũ, biển số xe hoặc xã/phường. Bên phải có nút 🎙️ Giọng nói, 🚶 Phố 360°, 3D Núi DEM và 🗺️ Chọn nền bản đồ."
  },
  {
    target: "#btnQuickGps",
    badge: "BƯỚC 2 / 6 · ĐỊNH VỊ HIỆN TẠI",
    title: "📍 Vị trí hiện tại (GPS Pro)",
    desc: "Bấm 1 chạm để tìm vị trí bạn đang đứng, xem ngay tên Xã/Phường + Tỉnh mới 2026 và bật chế độ 📡 Bám GPS khi đi đường."
  },
  {
    target: "#btnQuickMeasure",
    badge: "BƯỚC 3 / 6 · ĐO ĐẤT ĐỊA CHÍNH PRO",
    title: "📐 Đo đất · Sổ đỏ VN-2000 · Xuất Phiếu HD",
    desc: "Đo diện tích (m², Công 1.296m²/1.000m², Sào Bắc/Trung, Mẫu, ha), đo bán kính, chấm góc bằng tâm +, đi bộ GPS tự ghi ranh, nhập tọa độ Sổ đỏ VN-2000 & xuất Phiếu Trích Đo HD."
  },
  {
    target: "#btnHubOpen",
    badge: "BƯỚC 4 / 6 · KHO 20+ TIỆN ÍCH",
    title: "⚡ Trung Tâm Tiện Ích Toàn Quốc",
    desc: "Mở toàn bộ công cụ nâng cao: Atlat 34 tỉnh, So sánh 2 tỉnh, AQI & Gió Live, Kính lúp X-Ray, Lập lịch trình, CRM, Đổi tọa độ VN-2000 & chuyển giao diện Sáng/Tối."
  },
  {
    target: ".side-controls",
    badge: "BƯỚC 5 / 6 · PHÍM TẮT NHANH BÊN PHẢI",
    title: "🎯 GPS · 📐 Đo đất · Phóng to/Thu nhỏ",
    desc: "Cụm nút luôn nổi bên mép phải giúp bạn định vị, mở đo đất, phóng to/thu nhỏ, bật/tắt ranh giới 34 tỉnh và về toàn cảnh Việt Nam cực nhanh bằng một ngón tay."
  },
  {
    target: "#bottomDock",
    badge: "BƯỚC 6 / 6 · TỌA ĐỘ & ĐỊA DANH 3 MIỀN",
    title: "🇻🇳 Tọa độ Live & 38 Địa danh nổi tiếng",
    desc: "Hiển thị tọa độ tâm bản đồ & tỉnh đang xem theo thời gian thực. Trượt thanh dưới để bay ngay tới các địa danh Bắc – Trung – Nam. Bạn có thể bấm ❓ Hướng dẫn bất cứ lúc nào để xem lại!"
  }
];
