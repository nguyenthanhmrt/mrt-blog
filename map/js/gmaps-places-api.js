/* ============================================================================
   GOOGLE PLACES API (NEW) — BYOK CLIENT & AUTO GOOGLE MAPS LIVE PREFS (v17.9)
   - Lưu API Key riêng tư 100% trên trình duyệt người dùng (localStorage)
   - Gọi trực tiếp places.googleapis.com/v1/places:searchText (CORS chuẩn)
   - Trả về 100% Nhà nghỉ, Khách sạn, Tạp hóa, Quán ăn thật từ Google Maps
     (tọa độ chuẩn từng mét, số sao, SĐT, giờ mở cửa, link Google Maps)
   ============================================================================ */

const GMAPS_KEY_STORAGE = "camau_gmaps_api_key_v1";
const AUTO_GMAP_LIVE_STORAGE = "camau_auto_gmap_live_v1";

export function getSavedGoogleApiKey() {
  try {
    return (localStorage.getItem(GMAPS_KEY_STORAGE) || "").trim();
  } catch {
    return "";
  }
}

export function hasGoogleApiKey() {
  return getSavedGoogleApiKey().length >= 20;
}

export function saveGoogleApiKey(key) {
  const clean = String(key || "").trim();
  try {
    if (clean) localStorage.setItem(GMAPS_KEY_STORAGE, clean);
    else localStorage.removeItem(GMAPS_KEY_STORAGE);
  } catch {}
  return clean;
}

export function clearGoogleApiKey() {
  return saveGoogleApiKey("");
}

export function getAutoGmapLivePref() {
  try {
    const v = localStorage.getItem(AUTO_GMAP_LIVE_STORAGE);
    return v === null ? true : v === "1";
  } catch {
    return true;
  }
}

export function setAutoGmapLivePref(enabled) {
  try {
    localStorage.setItem(AUTO_GMAP_LIVE_STORAGE, enabled ? "1" : "0");
  } catch {}
  return Boolean(enabled);
}

function haversineM(aLat, aLng, bLat, bLng) {
  const R = 6371000;
  const r = (d) => (d * Math.PI) / 180;
  const x = Math.sin(r(bLat - aLat) / 2) ** 2 + Math.cos(r(aLat)) * Math.cos(r(bLat)) * Math.sin(r(bLng - aLng) / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function formatDistShort(m) {
  return m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`;
}

export async function searchGooglePlacesApi(
  rawQuery,
  center = { lat: 9.1775, lng: 105.1545 },
  { radiusMeters = 6000, maxResults = 20, apiKeyOverride = null, icon = "📍", layerId = null, openNow = false, minRating = null, preferRating = false } = {}
) {
  const key = (apiKeyOverride ?? getSavedGoogleApiKey()).trim();
  if (!key) return { ok: false, items: [], error: "Chưa có Google Maps API Key" };

  const textQuery = String(rawQuery || "").trim();
  if (!textQuery) return { ok: true, items: [] };

  const reqBody = {
    textQuery,
    languageCode: "vi",
    regionCode: "VN",
    maxResultCount: Math.max(1, Math.min(20, maxResults)),
    rankPreference: preferRating ? "RELEVANCE" : "DISTANCE",
    locationBias: {
      circle: {
        center: { latitude: Number(center.lat), longitude: Number(center.lng) },
        radius: Math.max(500, Math.min(50000, Number(radiusMeters) || 6000))
      }
    }
  };
  if (openNow) reqBody.openNow = true;
  if (Number.isFinite(minRating) && minRating > 0) reqBody.minRating = minRating;

  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": [
          "places.id",
          "places.displayName",
          "places.formattedAddress",
          "places.location",
          "places.rating",
          "places.userRatingCount",
          "places.nationalPhoneNumber",
          "places.regularOpeningHours.openNow",
          "places.googleMapsUri",
          "places.primaryTypeDisplayName"
        ].join(",")
      },
      body: JSON.stringify(reqBody),
      signal: ctrl.signal
    });
    clearTimeout(tid);

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || `HTTP ${res.status}`;
      return { ok: false, items: [], error: msg };
    }

    const places = Array.isArray(data?.places) ? data.places : [];
    const items = places
      .map((p) => {
        const lat = p.location?.latitude;
        const lng = p.location?.longitude;
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
        const dist = haversineM(center.lat, center.lng, lat, lng);
        const name = p.displayName?.text || textQuery;
        const addr = p.formattedAddress || "";
        const phone = p.nationalPhoneNumber || "";
        const rating = Number.isFinite(p.rating) ? p.rating : null;
        const ratingCount = Number.isFinite(p.userRatingCount) ? p.userRatingCount : 0;
        const openNow = p.regularOpeningHours?.openNow;
        const typeLbl = p.primaryTypeDisplayName?.text || "";
        const parts = [];
        if (rating !== null) parts.push(`⭐ ${rating.toFixed(1)}${ratingCount ? ` (${ratingCount})` : ""}`);
        if (openNow === true) parts.push("🟢 Đang mở");
        else if (openNow === false) parts.push("🔴 Đã đóng");
        if (phone) parts.push(`📞 ${phone}`);
        if (addr) parts.push(addr);

        return {
          id: `gp_${p.id || `${lat.toFixed(5)}_${lng.toFixed(5)}`}`,
          source: "google_places",
          layerId,
          icon,
          name,
          shortName: name,
          address: addr,
          phone,
          rating,
          ratingCount,
          openNow,
          googleMapsUri: p.googleMapsUri || "",
          tag: `GOOGLE MAPS · ${typeLbl ? `${typeLbl.toUpperCase()} · ` : ""}CÁCH ${formatDistShort(dist).toUpperCase()}`,
          lat,
          lng,
          zoom: 18,
          closeZoom: 19,
          dist,
          desc: parts.join(" · ") || `Dữ liệu Google Maps · Cách ${formatDistShort(dist)}`
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.dist - b.dist);

    return { ok: true, items };
  } catch (err) {
    clearTimeout(tid);
    return { ok: false, items: [], error: err?.name === "AbortError" ? "Quá thời gian phản hồi Google API" : (err?.message || "Lỗi kết nối") };
  }
}

export async function testGooglePlacesApiKey(key, center = { lat: 9.1775, lng: 105.1545 }) {
  const r = await searchGooglePlacesApi("nhà nghỉ", center, { radiusMeters: 5000, maxResults: 3, apiKeyOverride: key, icon: "🛏️" });
  if (!r.ok) return { ok: false, error: r.error };
  return {
    ok: true,
    count: r.items.length,
    sampleName: r.items[0]?.name || "Kết nối thành công"
  };
}
