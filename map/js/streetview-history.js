/* ============================================================================
   XEM PHỐ 360° THEO NĂM — CỖ MÁY THỜI GIAN STREET VIEW (v15.4)
   - Truy vấn trực tiếp dữ liệu mốc thời gian & panoid các năm từ Google Street View
     (SingleImageSearch RPC hỗ trợ CORS trực tiếp, miễn phí không cần API key)
   - Hỗ trợ chọn chính xác từng năm/tháng (VD: 2017, 2019, 2020, 2024, 2025…)
   - So sánh nhanh 1 chạm Năm cũ nhất ↔ Năm mới nhất
   ============================================================================ */

const SINGLE_IMAGE_SEARCH_URL =
  "https://maps.googleapis.com/$rpc/google.internal.maps.mapsjs.v1.MapsJsInternalService/SingleImageSearch";

const timelineCache = new Map();

function cacheKeyFor(lat, lng) {
  return `${(Math.round(lat * 4000) / 4000).toFixed(4)},${(Math.round(lng * 4000) / 4000).toFixed(4)}`;
}

export function formatCaptureLabel(year, month) {
  if (!year) return "Mới nhất";
  if (month && month >= 1 && month <= 12) {
    return `${String(month).padStart(2, "0")}/${year}`;
  }
  return String(year);
}

/**
 * Phân tích JSON phản hồi từ Google MapsJsInternalService/SingleImageSearch
 * Trả về danh sách các mốc chụp theo thời gian (mới nhất -> cũ nhất).
 */
export function parseSingleImageSearchResponse(data) {
  const root = data?.[1];
  if (!Array.isArray(root)) return { address: "", entries: [] };

  const addrParts = (root?.[3]?.[2] || [])
    .map((x) => (Array.isArray(x) ? x[0] : ""))
    .filter(Boolean);
  const address = addrParts.join(", ");

  const curId = root?.[1]?.[1];
  const curDate = root?.[6]?.[7];
  const curPos = root?.[5]?.[0]?.[1]?.[0];
  const curHeading = Number(root?.[5]?.[0]?.[1]?.[2]?.[0]);

  const panos = root?.[5]?.[0]?.[3]?.[0] || [];
  const rawTimeline = root?.[5]?.[0]?.[8] || [];

  const entries = [];
  const seen = new Set();

  if (curId && curPos && Number.isFinite(curPos[2]) && Number.isFinite(curPos[3])) {
    const year = Number(curDate?.[0]) || 0;
    const month = Number(curDate?.[1]) || 0;
    seen.add(curId);
    entries.push({
      panoid: curId,
      year,
      month,
      sortKey: year * 100 + month,
      label: formatCaptureLabel(year, month),
      lat: Number(curPos[2]),
      lng: Number(curPos[3]),
      heading: Number.isFinite(curHeading) ? Math.round(curHeading) : 0,
      isCurrent: true
    });
  }

  for (const item of rawTimeline) {
    const idx = item?.[0];
    const dt = item?.[1];
    const p = Number.isInteger(idx) ? panos[idx] : null;
    const pid = p?.[0]?.[1];
    const pPos = p?.[2]?.[0];
    const pHead = Number(p?.[2]?.[2]?.[0]);
    if (!pid || seen.has(pid)) continue;
    const lat = Number(pPos?.[2] ?? curPos?.[2]);
    const lng = Number(pPos?.[3] ?? curPos?.[3]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    const year = Number(dt?.[0]) || 0;
    const month = Number(dt?.[1]) || 0;
    seen.add(pid);
    entries.push({
      panoid: pid,
      year,
      month,
      sortKey: year * 100 + month,
      label: formatCaptureLabel(year, month),
      lat,
      lng,
      heading: Number.isFinite(pHead) ? Math.round(pHead) : (Number.isFinite(curHeading) ? Math.round(curHeading) : 0),
      isCurrent: false
    });
  }

  entries.sort((a, b) => b.sortKey - a.sortKey);
  if (entries.length) {
    entries.forEach((e, i) => { e.isNewest = i === 0; });
  }
  return { address, entries };
}

async function querySingleImageSearch(lat, lng, radiusM) {
  const payload = [
    ["apiv3"],
    [[null, null, Number(lat), Number(lng)], radiusM],
    [
      [null, null, null, null, null, null, null, null, null, null, [null, null]],
      null, null, null, null, null, null, null,
      [1],
      null,
      [[[2, true, 2]]]
    ],
    [[1, 2, 3, 4, 6, 8, 12]]
  ];
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 5500) : null;
  try {
    const res = await fetch(SINGLE_IMAGE_SEARCH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json+protobuf" },
      body: JSON.stringify(payload),
      signal: ctrl?.signal
    });
    if (!res.ok) return null;
    const data = await res.json();
    return parseSingleImageSearchResponse(data);
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Tra cứu các mốc năm Xem Phố 360° gần tọa độ (lat, lng).
 * Tự mở rộng bán kính 120m -> 350m cho tuyến đường ngoại ô / huyện xã Cà Mau.
 */
export async function fetchStreetViewTimeline(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return { address: "", entries: [] };
  const key = cacheKeyFor(lat, lng);
  if (timelineCache.has(key)) return timelineCache.get(key);

  let result = await querySingleImageSearch(lat, lng, 120);
  if (!result || !result.entries.length) {
    result = await querySingleImageSearch(lat, lng, 350);
  }
  const finalRes = result || { address: "", entries: [] };
  if (timelineCache.size > 80) {
    const firstKey = timelineCache.keys().next().value;
    timelineCache.delete(firstKey);
  }
  timelineCache.set(key, finalRes);
  return finalRes;
}

/**
 * Tìm mốc chụp gần nhất với năm mong muốn (ưu tiên khớp đúng năm, nếu không chọn năm gần nhất).
 */
export function pickEntryForYear(entries, targetYear) {
  if (!Array.isArray(entries) || !entries.length) return null;
  const y = Number(targetYear);
  if (!Number.isFinite(y) || y <= 0) return entries[0];
  const exact = entries.find((e) => e.year === y);
  if (exact) return exact;
  let best = entries[0];
  let bestDiff = Infinity;
  for (const e of entries) {
    if (!e.year) continue;
    const d = Math.abs(e.year - y);
    if (d < bestDiff) { bestDiff = d; best = e; }
  }
  return best;
}

/**
 * Tạo link nhúng iframe Google Street View 360° theo đúng panoid (hoặc theo tọa độ nếu chưa có panoid).
 */
export function buildStreetViewEmbedByPano({ panoid = "", lat, lng, heading = 0 }) {
  const lt = Number(lat).toFixed(6);
  const ln = Number(lng).toFixed(6);
  const hd = Number.isFinite(Number(heading)) ? Math.round(Number(heading)) : 0;
  if (panoid) {
    return `https://www.google.com/maps/embed?origin=mfe&pb=!6m8!1m7!1s${encodeURIComponent(panoid)}!2m2!1d${lt}!2d${ln}!3f${hd}!4f0!5f0.78&hl=vi`;
  }
  return `https://www.google.com/maps/embed?origin=mfe&pb=!6m6!1m5!2m2!1d${lt}!2d${ln}!4f0!5f1&hl=vi`;
}

export function buildStreetViewExternalUrl({ panoid = "", lat, lng, heading = 0 }) {
  const lt = Number(lat).toFixed(6);
  const ln = Number(lng).toFixed(6);
  const base = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lt},${ln}`;
  return panoid ? `${base}&pano=${encodeURIComponent(panoid)}&heading=${Math.round(Number(heading) || 0)}` : base;
}
