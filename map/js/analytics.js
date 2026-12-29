/* Hệ thống Thống kê Lượt Truy Cập Thời Gian Thực & Theo Tỉnh/Thành — Cà Mau Satellite Pro v15.2
 * - Bộ đếm thời gian thực Abacus Counter (không cookie, không lưu địa chỉ IP, chống spam F5 theo phiên)
 * - Nhận diện Tỉnh / Thành phố theo IP (chuẩn hóa theo 34 tỉnh/thành sau sáp nhập 2025, VD: Bạc Liêu -> Cà Mau)
 * - Đồng bộ ngầm về Cloudflare Worker D1 (mrt-analytics.nguyenthanhblu.workers.dev) khi chạy trên nguyenthanhazt.tech
 * - Chế độ chỉ đọc (read-only) trên localhost/preview & trang stats.html để không làm sai lệch số liệu thật
 */

export const MAP_COUNTER_NS = "nguyenthanhazt-camau-map";
export const SITE_COUNTER_NS = "nguyenthanhazt-tech";
export const ABACUS_BASE = "https://abacus.jasoncameron.dev";
export const CF_ANALYTICS_ENDPOINT = "https://mrt-analytics.nguyenthanhblu.workers.dev";
export const CF_REPORT_URL = "https://mrt-analytics.tiktoknguyenthanh952.workers.dev/report";

const SESSION_VISIT_KEY = "camau_map_visit_v143";
const SESSION_GEO_HIT_KEY = "camau_map_geo_hit_v152";
const SESSION_GEO_CACHE_KEY = "camau_map_geo_cache_v152";
const LOCAL_UNIQUE_KEY = "camau_map_uv_v1";
const KEY_CACHE_TTL_MS = 25000;

const keyCache = new Map();

export const FEATURE_DEFS = [
  { id: "3d", key: "feat-3d", icon: "🧊", label: "Bản đồ 3D Lai" },
  { id: "streetview", key: "feat-streetview", icon: "🚶", label: "Xem Phố 360°" },
  { id: "flight", key: "feat-flight", icon: "🚁", label: "Bay giả lập 3D" },
  { id: "nav", key: "feat-nav", icon: "🧭", label: "Chỉ đường & Dẫn đường" },
  { id: "gmap", key: "feat-gmap", icon: "🗺️", label: "Google Maps Địa điểm" },
  { id: "tour", key: "feat-tour", icon: "🧳", label: "Tours Du lịch" }
];

/* 10 nhóm Tỉnh/Thành chuẩn hóa sau sáp nhập 2025 (tối ưu nằm gọn dưới giới hạn 30 req/10s của Abacus) */
export const PROVINCE_BUCKETS = [
  {
    id: "ca-mau",
    key: "prov-ca-mau",
    icon: "📍",
    label: "Cà Mau",
    note: "Gồm Cà Mau & Bạc Liêu cũ",
    matchers: ["ca mau", "camau", "bac lieu", "baclieu", "nam can", "gia rai", "song doc", "dam doi", "cai nuoc", "u minh", "phuoc long"]
  },
  {
    id: "can-tho",
    key: "prov-can-tho",
    icon: "🌊",
    label: "TP. Cần Thơ",
    note: "Cần Thơ, Sóc Trăng & Hậu Giang",
    matchers: ["can tho", "cantho", "soc trang", "soctrang", "hau giang", "haugiang", "vi thanh", "nga bay", "ninh kieu"]
  },
  {
    id: "an-giang",
    key: "prov-an-giang",
    icon: "⛰️",
    label: "An Giang",
    note: "An Giang & Kiên Giang",
    matchers: ["an giang", "angiang", "kien giang", "kiengiang", "rach gia", "long xuyen", "chau doc", "phu quoc", "ha tien"]
  },
  {
    id: "vinh-long",
    key: "prov-vinh-long",
    icon: "🌴",
    label: "Vĩnh Long",
    note: "Vĩnh Long, Bến Tre & Trà Vinh",
    matchers: ["vinh long", "vinhlong", "ben tre", "bentre", "tra vinh", "travinh"]
  },
  {
    id: "dong-thap",
    key: "prov-dong-thap",
    icon: "🪷",
    label: "Đồng Tháp",
    note: "Đồng Tháp & Tiền Giang",
    matchers: ["dong thap", "dongthap", "tien giang", "tiengiang", "my tho", "cao lanh", "sa dec"]
  },
  {
    id: "tp-hcm",
    key: "prov-tp-hcm",
    icon: "🏙️",
    label: "TP. Hồ Chí Minh",
    note: "TP.HCM, Bình Dương & BR-VT",
    matchers: ["ho chi minh", "hochiminh", "hcm", "saigon", "sai gon", "binh duong", "binhduong", "ba ria", "vung tau", "vungtau", "thu duc", "thu dau mot", "di an"]
  },
  {
    id: "dong-nam-bo",
    key: "prov-dong-nam-bo",
    icon: "🏭",
    label: "Đông Nam Bộ",
    note: "Đồng Nai, Tây Ninh & Long An",
    matchers: ["dong nai", "dongnai", "bien hoa", "binh phuoc", "binhphuoc", "tay ninh", "tayninh", "long an", "longan", "tan an"]
  },
  {
    id: "ha-noi",
    key: "prov-ha-noi",
    icon: "🏛️",
    label: "TP. Hà Nội",
    note: "Thủ đô Hà Nội",
    matchers: ["ha noi", "hanoi"]
  },
  {
    id: "other-vn",
    key: "prov-other-vn",
    icon: "🇻🇳",
    label: "Miền Trung & Bắc khác",
    note: "Đà Nẵng, Huế, Hải Phòng, Nghệ An…",
    matchers: []
  },
  {
    id: "intl",
    key: "prov-intl",
    icon: "🌍",
    label: "Nước ngoài / VPN",
    note: "IP ngoài Việt Nam",
    matchers: []
  }
];

function stripDiacritics(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function mapGeoToProvinceBucket(geo) {
  if (!geo || typeof geo !== "object") return null;
  const cc = String(geo.country_code || geo.countryCode || "").toUpperCase();
  const hay = stripDiacritics(`${geo.region || ""} ${geo.city || ""}`);

  if (cc && cc !== "VN") {
    const intl = PROVINCE_BUCKETS.find((b) => b.id === "intl");
    const rawName = [geo.city, geo.region, geo.country || cc].filter(Boolean).join(", ");
    return { bucket: intl, rawLabel: rawName || cc, countryCode: cc };
  }

  for (const b of PROVINCE_BUCKETS) {
    if (!b.matchers.length) continue;
    if (b.matchers.some((m) => hay.includes(m))) {
      const rawPlace = [geo.city, geo.region].filter(Boolean).join(" · ") || b.label;
      return { bucket: b, rawLabel: rawPlace, countryCode: cc || "VN" };
    }
  }

  if (cc === "VN" || hay.includes("vietnam") || hay.includes("viet nam")) {
    const otherVn = PROVINCE_BUCKETS.find((b) => b.id === "other-vn");
    const rawPlace = [geo.region, geo.city].filter(Boolean).join(" · ") || "Việt Nam";
    return { bucket: otherVn, rawLabel: rawPlace, countryCode: "VN" };
  }
  return null;
}

export async function detectVisitorProvince() {
  if (typeof window === "undefined") return null;
  try {
    const cached = sessionStorage.getItem(SESSION_GEO_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.bucketId) {
        const bucket = PROVINCE_BUCKETS.find((b) => b.id === parsed.bucketId);
        if (bucket) return { bucket, rawLabel: parsed.rawLabel || bucket.label, countryCode: parsed.countryCode || "VN" };
      }
    }
  } catch {}

  const fetchWithTimeout = async (url, ms = 4200) => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    try {
      const res = await fetch(url, { signal: ctrl?.signal, cache: "no-store" });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  let mapped = null;
  // Nguồn 1: ipwho.is (miễn phí, HTTPS, trả rõ Tỉnh/Thành phố VN)
  const d1 = await fetchWithTimeout("https://ipwho.is/?fields=success,country,country_code,region,city");
  if (d1 && d1.success !== false) {
    mapped = mapGeoToProvinceBucket(d1);
  }
  // Nguồn dự phòng 2: geojs.io
  if (!mapped) {
    const d2 = await fetchWithTimeout("https://get.geojs.io/v1/ip/geo.json");
    if (d2 && d2.country_code) {
      mapped = mapGeoToProvinceBucket(d2);
    }
  }

  if (mapped) {
    try {
      sessionStorage.setItem(
        SESSION_GEO_CACHE_KEY,
        JSON.stringify({ bucketId: mapped.bucket.id, rawLabel: mapped.rawLabel, countryCode: mapped.countryCode })
      );
    } catch {}
  }
  return mapped;
}

export function isProductionHost() {
  if (typeof window === "undefined") return false;
  if (window.__TAURI_INTERNALS__) return false;
  const host = (window.location.hostname || "").toLowerCase();
  if (!host || host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) return false;
  return /(^|\.)nguyenthanhazt\.tech$/.test(host) || host === "nguyenthanhmrt.github.io";
}

export function isCustomDomainHost() {
  if (typeof window === "undefined") return false;
  const host = (window.location.hostname || "").toLowerCase();
  return /(^|\.)nguyenthanhazt\.tech$/.test(host);
}

export function isMobileDevice() {
  if (typeof window === "undefined") return false;
  const ua = (navigator.userAgent || "").toLowerCase();
  return /android|iphone|ipad|ipod|mobile/.test(ua) || (window.innerWidth > 0 && window.innerWidth <= 820);
}

export function getDayKey(offsetDays = 0, nowMs = Date.now()) {
  const d = new Date(nowMs - offsetDays * 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return {
    key: `day-${y}-${m}-${day}`,
    iso: `${y}-${m}-${day}`,
    label: `${day}/${m}`,
    isToday: offsetDays === 0
  };
}

export function buildLastDaysKeys(count = 7, nowMs = Date.now()) {
  const n = Math.max(1, Math.min(30, Number(count) || 7));
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    out.push(getDayKey(i, nowMs));
  }
  return out;
}

export function formatCompactCount(val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return "0";
  if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 10000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return n.toLocaleString("vi-VN");
}

function setCachedKey(ns, key, value) {
  keyCache.set(`${ns}:${key}`, { value, ts: Date.now() });
}

function getCachedKey(ns, key) {
  const hit = keyCache.get(`${ns}:${key}`);
  if (hit && Date.now() - hit.ts < KEY_CACHE_TTL_MS) return hit.value;
  return null;
}

export async function abacusGet(ns, key, force = false) {
  if (!force) {
    const cached = getCachedKey(ns, key);
    if (cached !== null) return cached;
  }
  try {
    const res = await fetch(`${ABACUS_BASE}/get/${encodeURIComponent(ns)}/${encodeURIComponent(key)}`, {
      method: "GET",
      cache: "no-store"
    });
    if (!res.ok) return 0;
    const data = await res.json();
    const val = typeof data?.value === "number" ? data.value : 0;
    setCachedKey(ns, key, val);
    return val;
  } catch {
    return 0;
  }
}

export async function abacusHit(ns, key) {
  try {
    const res = await fetch(`${ABACUS_BASE}/hit/${encodeURIComponent(ns)}/${encodeURIComponent(key)}`, {
      method: "GET",
      keepalive: true,
      cache: "no-store"
    });
    if (!res.ok) return null;
    const data = await res.json();
    const val = typeof data?.value === "number" ? data.value : null;
    if (val !== null) setCachedKey(ns, key, val);
    return val;
  } catch {
    return null;
  }
}

function pingCloudflareAnalytics(regionId = "") {
  try {
    if (!isCustomDomainHost()) return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl) return;
    let vid = localStorage.getItem("nt_vid");
    if (!vid) {
      const a = new Uint8Array(8);
      crypto.getRandomValues(a);
      vid = Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem("nt_vid", vid);
    }
    let ref = "";
    try {
      ref = document.referrer ? new URL(document.referrer).hostname : "";
      if (ref === location.hostname) ref = "";
    } catch {}
    const payload = {
      p: location.pathname || "/map/",
      l: document.documentElement.lang || "vi",
      r: ref,
      v: vid,
      w: window.screen?.width || 0
    };
    if (regionId) payload.reg = regionId;
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      navigator.sendBeacon(`${CF_ANALYTICS_ENDPOINT}/hit`, body);
    } else {
      fetch(`${CF_ANALYTICS_ENDPOINT}/hit`, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
    }
  } catch {}
}

function pingSiteWideCounters(todayKey) {
  if (!isCustomDomainHost()) return;
  const hitOnceSite = (k) => {
    const flag = `mrt_hit_${k}`;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch {}
    fetch(`${ABACUS_BASE}/hit/${SITE_COUNTER_NS}/${encodeURIComponent(k)}`, {
      method: "GET",
      keepalive: true
    }).catch(() => {});
  };
  hitOnceSite("total-views");
  hitOnceSite("page-map");
  hitOnceSite(todayKey);
}

async function trackProvinceOnce() {
  if (!isProductionHost()) return null;
  const path = (typeof window !== "undefined" ? window.location.pathname || "" : "").toLowerCase();
  if (path.includes("stats.html")) return null;

  let already = false;
  try { already = sessionStorage.getItem(SESSION_GEO_HIT_KEY) === "1"; } catch {}
  const geo = await detectVisitorProvince();
  if (!geo || already) return geo;
  try { sessionStorage.setItem(SESSION_GEO_HIT_KEY, "1"); } catch {}
  abacusHit(MAP_COUNTER_NS, geo.bucket.key).catch(() => {});
  return geo;
}

/**
 * Ghi nhận 1 lượt truy cập khi mở bản đồ (chống trùng trong cùng phiên).
 * Trên localhost/preview hoặc trang stats.html: chỉ đọc số liệu thật, không tăng bộ đếm.
 */
export async function trackVisit() {
  const path = (typeof window !== "undefined" ? window.location.pathname || "" : "").toLowerCase();
  const today = getDayKey(0);

  if (path.includes("stats.html") || !isProductionHost()) {
    const [total, todayVal] = await Promise.all([
      abacusGet(MAP_COUNTER_NS, "total-visits"),
      abacusGet(MAP_COUNTER_NS, today.key)
    ]);
    return { total, today: todayVal, counted: false, isPreview: !isProductionHost() };
  }

  let alreadyCounted = false;
  try {
    alreadyCounted = sessionStorage.getItem(SESSION_VISIT_KEY) === "1";
    if (!alreadyCounted) sessionStorage.setItem(SESSION_VISIT_KEY, "1");
  } catch {}

  // Luôn đảm bảo tỉnh/thành được ghi nhận 1 lần/phiên (kể cả khi người dùng nâng cấp từ v14.3 lên v15.2 trong cùng phiên)
  const geoPromise = trackProvinceOnce().catch(() => null);

  if (alreadyCounted) {
    const [total, todayVal] = await Promise.all([
      abacusGet(MAP_COUNTER_NS, "total-visits"),
      abacusGet(MAP_COUNTER_NS, today.key)
    ]);
    return { total, today: todayVal, counted: false, isPreview: false };
  }

  const devKey = isMobileDevice() ? "dev-mobile" : "dev-desktop";
  let isNewUnique = false;
  try {
    if (!localStorage.getItem(LOCAL_UNIQUE_KEY)) {
      localStorage.setItem(LOCAL_UNIQUE_KEY, "1");
      isNewUnique = true;
    }
  } catch {}

  const tasks = [
    abacusHit(MAP_COUNTER_NS, "total-visits"),
    abacusHit(MAP_COUNTER_NS, today.key),
    abacusHit(MAP_COUNTER_NS, devKey)
  ];
  if (isNewUnique) tasks.push(abacusHit(MAP_COUNTER_NS, "unique-visitors"));

  pingSiteWideCounters(today.key);
  geoPromise.then((g) => pingCloudflareAnalytics(g?.bucket?.id || ""));

  const [totalHit, todayHit] = await Promise.all(tasks);
  return {
    total: totalHit ?? 0,
    today: todayHit ?? 0,
    counted: true,
    isPreview: false
  };
}

/**
 * Ghi nhận lượt sử dụng tính năng nổi bật (tối đa 1 lần / tính năng / phiên)
 */
export function trackFeatureUse(featureId) {
  if (!isProductionHost()) return;
  const def = FEATURE_DEFS.find((f) => f.id === featureId);
  if (!def) return;
  const flag = `camau_map_feat_${def.id}`;
  try {
    if (sessionStorage.getItem(flag)) return;
    sessionStorage.setItem(flag, "1");
  } catch {}
  abacusHit(MAP_COUNTER_NS, def.key).catch(() => {});
}

/**
 * Tải báo cáo thống kê đầy đủ (read-only, gồm 7/14 ngày, 6 tính năng & 10 nhóm Tỉnh/Thành theo IP)
 */
export async function fetchTrafficReport(daysCount = 7, force = false) {
  if (force) keyCache.clear();
  const days = buildLastDaysKeys(daysCount);
  const [total, unique, mobile, desktop, dayVals, featVals, provVals, myGeo] = await Promise.all([
    abacusGet(MAP_COUNTER_NS, "total-visits", force),
    abacusGet(MAP_COUNTER_NS, "unique-visitors", force),
    abacusGet(MAP_COUNTER_NS, "dev-mobile", force),
    abacusGet(MAP_COUNTER_NS, "dev-desktop", force),
    Promise.all(days.map((d) => abacusGet(MAP_COUNTER_NS, d.key, force))),
    Promise.all(FEATURE_DEFS.map((f) => abacusGet(MAP_COUNTER_NS, f.key, force))),
    Promise.all(PROVINCE_BUCKETS.map((p) => abacusGet(MAP_COUNTER_NS, p.key, force))),
    detectVisitorProvince().catch(() => null)
  ]);

  const series = days.map((d, idx) => ({ ...d, value: dayVals[idx] || 0 }));
  const today = series[series.length - 1]?.value || 0;
  const yesterday = series.length >= 2 ? series[series.length - 2]?.value || 0 : 0;
  const deltaPct = yesterday > 0 ? Math.round(((today - yesterday) / yesterday) * 100) : (today > 0 ? 100 : 0);

  const devTotal = mobile + desktop;
  const mobilePct = devTotal > 0 ? Math.round((mobile / devTotal) * 100) : 0;
  const desktopPct = devTotal > 0 ? 100 - mobilePct : 0;

  const features = FEATURE_DEFS.map((f, idx) => ({
    ...f,
    value: featVals[idx] || 0
  })).sort((a, b) => b.value - a.value);

  const provSum = provVals.reduce((a, b) => a + b, 0);
  const provinces = PROVINCE_BUCKETS.map((p, idx) => {
    const val = provVals[idx] || 0;
    return {
      ...p,
      value: val,
      pct: provSum > 0 ? Math.round((val / provSum) * 100) : 0
    };
  }).sort((a, b) => b.value - a.value);

  const periodTotal = series.reduce((acc, item) => acc + item.value, 0);

  return {
    total,
    unique,
    today,
    yesterday,
    deltaPct,
    mobile,
    desktop,
    mobilePct,
    desktopPct,
    periodTotal,
    days: series,
    features,
    provinces,
    provinceTotal: provSum,
    myRegion: myGeo ? { id: myGeo.bucket.id, label: myGeo.bucket.label, rawLabel: myGeo.rawLabel } : null,
    isPreview: !isProductionHost(),
    updatedAt: new Date()
  };
}
