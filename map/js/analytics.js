/* Hệ thống Thống kê Lượt Truy Cập Thời Gian Thực — Cà Mau Satellite Pro v14.3
 * - Bộ đếm thời gian thực Abacus Counter (không cookie, tôn trọng quyền riêng tư, chống spam F5 theo phiên)
 * - Đồng bộ ngầm về Cloudflare Worker D1 (mrt-analytics.nguyenthanhblu.workers.dev) khi chạy trên nguyenthanhazt.tech
 * - Chế độ chỉ đọc (read-only) trên localhost/preview & trang stats.html để không làm sai lệch số liệu thật
 */

export const MAP_COUNTER_NS = "nguyenthanhazt-camau-map";
export const SITE_COUNTER_NS = "nguyenthanhazt-tech";
export const ABACUS_BASE = "https://abacus.jasoncameron.dev";
export const CF_ANALYTICS_ENDPOINT = "https://mrt-analytics.nguyenthanhblu.workers.dev";
export const CF_REPORT_URL = "https://mrt-analytics.tiktoknguyenthanh952.workers.dev/report";

const SESSION_VISIT_KEY = "camau_map_visit_v143";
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

function pingCloudflareAnalytics() {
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
    const body = JSON.stringify({
      p: location.pathname || "/map/",
      l: document.documentElement.lang || "vi",
      r: ref,
      v: vid,
      w: window.screen?.width || 0
    });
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

  if (alreadyCounted) {
    const [total, todayVal] = await Promise.all([
      abacusGet(MAP_COUNTER_NS, "total-visits"),
      abacusGet(MAP_COUNTER_NS, today.key)
    ]);
    return { total, today: todayVal, counted: false, isPreview: false };
  }

  // Ghi nhận lượt mới: Tổng + Hôm nay + Thiết bị + Người dùng duy nhất (nếu lần đầu)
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

  // Đồng bộ ngầm về bộ đếm toàn website & Cloudflare Worker (nếu trên nguyenthanhazt.tech)
  pingSiteWideCounters(today.key);
  pingCloudflareAnalytics();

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
 * Tải báo cáo thống kê đầy đủ (read-only, có cache ngắn hạn tránh vượt rate-limit)
 */
export async function fetchTrafficReport(daysCount = 7, force = false) {
  if (force) keyCache.clear();
  const days = buildLastDaysKeys(daysCount);
  const [total, unique, mobile, desktop, dayVals, featVals] = await Promise.all([
    abacusGet(MAP_COUNTER_NS, "total-visits", force),
    abacusGet(MAP_COUNTER_NS, "unique-visitors", force),
    abacusGet(MAP_COUNTER_NS, "dev-mobile", force),
    abacusGet(MAP_COUNTER_NS, "dev-desktop", force),
    Promise.all(days.map((d) => abacusGet(MAP_COUNTER_NS, d.key, force))),
    Promise.all(FEATURE_DEFS.map((f) => abacusGet(MAP_COUNTER_NS, f.key, force)))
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
    isPreview: !isProductionHost(),
    updatedAt: new Date()
  };
}
