/* ============================================================================
   THỐNG KÊ LƯỢT TRUY CẬP & IP THEO 34 TỈNH/THÀNH MỚI — VIỆT NAM SATELLITE PRO 2026
   - Namespace Abacus riêng biệt: nguyenthanhazt-vietnam-map (độc lập với Cà Mau)
   - Nhận diện IP khách truy cập về đúng 34 Tỉnh/Thành sau sáp nhập 2025–2026
     (tự gộp toàn bộ 63 tỉnh cũ & các thành phố lớn về 34 tỉnh mới)
   - Tải số liệu 34 tỉnh trên stats.html theo đợt nhỏ (chống quá tải giới hạn Abacus)
   - Read-only trên localhost/preview và trang stats.html
   ============================================================================ */

import { VN_PROVINCES_34, normalizeVi } from "./vn-provinces.js";

export const VN_COUNTER_NS = "nguyenthanhazt-vietnam-map";
export const SITE_COUNTER_NS = "nguyenthanhazt-tech";
export const ABACUS_BASE = "https://abacus.jasoncameron.dev";
export const CF_ANALYTICS_ENDPOINT = "https://mrt-analytics.nguyenthanhblu.workers.dev";

const SESSION_VISIT_KEY = "vn_sat_visit_v2";
const SESSION_GEO_HIT_KEY = "vn_sat_geo_hit_v2";
const SESSION_GEO_CACHE_KEY = "vn_sat_geo_cache_v2";
const LOCAL_UNIQUE_KEY = "vn_sat_uv_v2";

export const VN_FEATURE_DEFS = [
  { id: "3d", key: "feat-3d", icon: "🧊", label: "Bản đồ 3D & Bay 3D" },
  { id: "wayback", key: "feat-wayback", icon: "🕰️", label: "So sánh Vệ tinh 2014–2026" },
  { id: "tour", key: "feat-tour", icon: "🧳", label: "Tour 3 Miền & Tự Tạo Tour" },
  { id: "streetview", key: "feat-sv", icon: "🚶", label: "Xem Phố 360° Theo Năm" },
  { id: "passport", key: "feat-passport", icon: "🛂", label: "Hộ Chiếu 34 Tỉnh" },
  { id: "food", key: "feat-food", icon: "🍜", label: "Đặc Sản 34 Tỉnh" },
  { id: "gis", key: "feat-gis", icon: "📐", label: "Đo GIS & Hải Văn" },
  { id: "crm", key: "feat-crm", icon: "📌", label: "Sổ Điểm CRM Toàn Quốc" }
];

/* Khớp city/region từ IP (gồm cả tên tiếng Anh, không dấu, tên tỉnh cũ trước 2025) về 34 tỉnh mới */
const EXTRA_CITY_ALIAS = {
  "tp-hcm": ["saigon", "sai gon", "thu duc", "vung tau", "thu dau mot", "di an", "bien cat", "con dao"],
  "ha-noi": ["hanoi", "ha tay", "son tay", "dong anh"],
  "da-nang": ["danang", "hoi an", "tam ky"],
  "hai-phong": ["haiphong", "hai duong", "cat ba"],
  "can-tho": ["cantho", "ninh kieu", "vi thanh", "soc trang", "hau giang"],
  "ca-mau": ["camau", "bac lieu", "nam can", "gia rai", "song doc"],
  "an-giang": ["angiang", "long xuyen", "chau doc", "rach gia", "phu quoc", "ha tien", "kien giang"],
  "khanh-hoa": ["nha trang", "cam ranh", "phan rang", "thap cham", "ninh thuan"],
  "lam-dong": ["da lat", "dalat", "bao loc", "phan thiet", "mui ne", "gia nghia", "binh thuan", "dak nong"],
  "dong-nai": ["bien hoa", "long thanh", "dong xoai", "binh phuoc"],
  "quang-ninh": ["ha long", "halong", "mong cai", "cam pha", "uong bi", "van don"],
  "hue": ["thua thien", "phu bai"],
  "gia-lai": ["pleiku", "quy nhon", "qui nhon", "binh dinh"],
  "dak-lak": ["buon ma thuot", "tuy hoa", "phu yen"],
  "nghe-an": ["vinh", "cua lo"],
  "thanh-hoa": ["sam son", "nghi son"],
  "ninh-binh": ["nam dinh", "phu ly", "ha nam", "hoa lu"],
  "phu-tho": ["viet tri", "vinh yen", "hoa binh", "vinh phuc"],
  "lao-cai": ["sa pa", "sapa", "yen bai"],
  "tuyen-quang": ["ha giang", "dong van"],
  "dong-thap": ["my tho", "cao lanh", "sa dec", "tien giang"],
  "vinh-long": ["ben tre", "tra vinh"],
  "tay-ninh": ["long an", "tan an", "trang bang"],
  "quang-tri": ["dong hoi", "dong ha", "quang binh"],
  "quang-ngai": ["kon tum", "ly son", "mang den"]
};

export function mapGeoToVn34(geo) {
  if (!geo || typeof geo !== "object") return null;
  const cc = String(geo.country_code || geo.countryCode || "").toUpperCase();
  const hay = normalizeVi(`${geo.region || ""} ${geo.city || ""}`);

  if (cc && cc !== "VN") {
    return {
      id: "intl",
      key: "prov-intl",
      icon: "🌍",
      label: "Nước ngoài / VPN",
      rawLabel: [geo.city, geo.region, geo.country || cc].filter(Boolean).join(", ") || cc,
      countryCode: cc
    };
  }

  for (const p of VN_PROVINCES_34) {
    const aliases = [
      p.name,
      p.shortName,
      p.adminCenter,
      ...(p.oldProvinces || []),
      ...(EXTRA_CITY_ALIAS[p.id] || [])
    ].map((x) => normalizeVi(x)).filter((x) => x.length >= 3);

    if (aliases.some((a) => hay.includes(a))) {
      return {
        id: p.id,
        key: `prov-${p.id}`,
        icon: p.icon,
        label: p.name,
        rawLabel: [geo.city, geo.region].filter(Boolean).join(" · ") || p.name,
        countryCode: "VN"
      };
    }
  }

  if (cc === "VN" || hay.includes("vietnam") || hay.includes("viet nam")) {
    return {
      id: "vn-other",
      key: "prov-vn-other",
      icon: "🇻🇳",
      label: "Việt Nam (IP khác)",
      rawLabel: [geo.region, geo.city].filter(Boolean).join(" · ") || "Việt Nam",
      countryCode: "VN"
    };
  }
  return null;
}

export async function detectVnVisitorProvince() {
  if (typeof window === "undefined") return null;
  try {
    const cached = JSON.parse(sessionStorage.getItem(SESSION_GEO_CACHE_KEY) || "null");
    if (cached?.key) return cached;
  } catch {}

  const fetchJson = async (url, ms = 4200) => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    try {
      const r = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      return r.ok ? await r.json() : null;
    } catch { return null; } finally { clearTimeout(t); }
  };

  let mapped = null;
  const d1 = await fetchJson("https://ipwho.is/?fields=success,country,country_code,region,city");
  if (d1 && d1.success !== false) mapped = mapGeoToVn34(d1);
  if (!mapped) {
    const d2 = await fetchJson("https://get.geojs.io/v1/ip/geo.json");
    if (d2?.country_code) mapped = mapGeoToVn34(d2);
  }
  if (mapped) {
    try { sessionStorage.setItem(SESSION_GEO_CACHE_KEY, JSON.stringify(mapped)); } catch {}
  }
  return mapped;
}

export function isVnProdHost() {
  if (typeof window === "undefined") return false;
  const h = (window.location.hostname || "").toLowerCase();
  return /(^|\.)nguyenthanhazt\.tech$/.test(h) || h === "nguyenthanhmrt.github.io";
}

export function getDayKey(offsetDays = 0, nowMs = Date.now()) {
  const d = new Date(nowMs - offsetDays * 86400000);
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return { key: `day-${y}-${m}-${day}`, label: `${day}/${m}`, isToday: offsetDays === 0 };
}

export async function abacusGet(ns, key) {
  try {
    const r = await fetch(`${ABACUS_BASE}/get/${encodeURIComponent(ns)}/${encodeURIComponent(key)}`, { cache: "no-store" });
    if (!r.ok) return 0;
    const d = await r.json();
    return typeof d?.value === "number" ? d.value : 0;
  } catch { return 0; }
}

export async function abacusHit(ns, key) {
  try {
    const r = await fetch(`${ABACUS_BASE}/hit/${encodeURIComponent(ns)}/${encodeURIComponent(key)}`, { keepalive: true, cache: "no-store" });
    if (!r.ok) return null;
    const d = await r.json();
    return typeof d?.value === "number" ? d.value : null;
  } catch { return null; }
}

export async function trackVnVisit() {
  const path = (typeof window !== "undefined" ? window.location.pathname || "" : "").toLowerCase();
  const today = getDayKey(0);
  if (path.includes("stats.html") || !isVnProdHost()) {
    const [total, todayVal] = await Promise.all([abacusGet(VN_COUNTER_NS, "total-visits"), abacusGet(VN_COUNTER_NS, today.key)]);
    return { total, today: todayVal, counted: false, isPreview: !isVnProdHost() };
  }

  let already = false;
  try {
    already = sessionStorage.getItem(SESSION_VISIT_KEY) === "1";
    if (!already) sessionStorage.setItem(SESSION_VISIT_KEY, "1");
  } catch {}

  const geoPromise = (async () => {
    let geoHit = false;
    try { geoHit = sessionStorage.getItem(SESSION_GEO_HIT_KEY) === "1"; } catch {}
    const g = await detectVnVisitorProvince();
    if (g && !geoHit) {
      try { sessionStorage.setItem(SESSION_GEO_HIT_KEY, "1"); } catch {}
      abacusHit(VN_COUNTER_NS, g.key).catch(() => {});
    }
    return g;
  })();

  if (already) {
    const [total, todayVal] = await Promise.all([abacusGet(VN_COUNTER_NS, "total-visits"), abacusGet(VN_COUNTER_NS, today.key)]);
    return { total, today: todayVal, counted: false, isPreview: false };
  }

  const isMob = /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent || "") || window.innerWidth <= 820;
  const tasks = [
    abacusHit(VN_COUNTER_NS, "total-visits"),
    abacusHit(VN_COUNTER_NS, today.key),
    abacusHit(VN_COUNTER_NS, isMob ? "dev-mobile" : "dev-desktop")
  ];
  try {
    if (!localStorage.getItem(LOCAL_UNIQUE_KEY)) {
      localStorage.setItem(LOCAL_UNIQUE_KEY, "1");
      tasks.push(abacusHit(VN_COUNTER_NS, "unique-visitors"));
    }
  } catch {}

  // Site-wide counter & Cloudflare D1 khi chạy trên nguyenthanhazt.tech
  if (/(^|\.)nguyenthanhazt\.tech$/i.test(window.location.hostname || "")) {
    abacusHit(SITE_COUNTER_NS, "page-vnmap").catch(() => {});
    geoPromise.then((g) => {
      try {
        const body = JSON.stringify({ p: location.pathname || "/vnmap/", l: "vi", w: window.screen?.width || 0, reg: g?.id || "" });
        if (navigator.sendBeacon) navigator.sendBeacon(`${CF_ANALYTICS_ENDPOINT}/hit`, body);
      } catch {}
    });
  }

  const [totalHit, todayHit] = await Promise.all(tasks);
  return { total: totalHit ?? 0, today: todayHit ?? 0, counted: true, isPreview: false };
}

export function trackVnFeature(featureId) {
  if (!isVnProdHost()) return;
  const def = VN_FEATURE_DEFS.find((f) => f.id === featureId);
  if (!def) return;
  const flag = `vn_sat_feat_${def.id}`;
  try {
    if (sessionStorage.getItem(flag)) return;
    sessionStorage.setItem(flag, "1");
  } catch {}
  abacusHit(VN_COUNTER_NS, def.key).catch(() => {});
}

async function fetchInBatches(items, batchSize, delayMs, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const vals = await Promise.all(chunk.map(fn));
    out.push(...vals);
    if (i + batchSize < items.length) await new Promise((r) => setTimeout(r, delayMs));
  }
  return out;
}

export async function fetchVnTrafficReport(daysCount = 7) {
  const days = [];
  for (let i = daysCount - 1; i >= 0; i--) days.push(getDayKey(i));

  const [total, unique, mobile, desktop, dayVals, featVals, myGeo] = await Promise.all([
    abacusGet(VN_COUNTER_NS, "total-visits"),
    abacusGet(VN_COUNTER_NS, "unique-visitors"),
    abacusGet(VN_COUNTER_NS, "dev-mobile"),
    abacusGet(VN_COUNTER_NS, "dev-desktop"),
    Promise.all(days.map((d) => abacusGet(VN_COUNTER_NS, d.key))),
    Promise.all(VN_FEATURE_DEFS.map((f) => abacusGet(VN_COUNTER_NS, f.key))),
    detectVnVisitorProvince().catch(() => null)
  ]);

  // Tải 34 tỉnh + Nước ngoài + VN khác theo lô 10 req để không chạm giới hạn tốc độ Abacus
  const provDefs = [
    ...VN_PROVINCES_34.map((p) => ({ id: p.id, key: `prov-${p.id}`, icon: p.icon, label: p.name, region: p.region })),
    { id: "vn-other", key: "prov-vn-other", icon: "🇻🇳", label: "Việt Nam (IP khác)", region: "all" },
    { id: "intl", key: "prov-intl", icon: "🌍", label: "Nước ngoài / VPN", region: "intl" }
  ];
  const provVals = await fetchInBatches(provDefs, 10, 260, (p) => abacusGet(VN_COUNTER_NS, p.key));
  const provSum = provVals.reduce((a, b) => a + b, 0);
  const provinces = provDefs.map((p, idx) => ({
    ...p,
    value: provVals[idx] || 0,
    pct: provSum > 0 ? Math.round(((provVals[idx] || 0) / provSum) * 100) : 0
  })).sort((a, b) => b.value - a.value);

  const series = days.map((d, i) => ({ ...d, value: dayVals[i] || 0 }));
  const today = series[series.length - 1]?.value || 0;
  const yesterday = series.length >= 2 ? series[series.length - 2]?.value || 0 : 0;
  const devTotal = mobile + desktop;
  const mobilePct = devTotal > 0 ? Math.round((mobile / devTotal) * 100) : 0;

  return {
    total,
    unique,
    today,
    yesterday,
    mobile,
    desktop,
    mobilePct,
    desktopPct: 100 - mobilePct,
    periodTotal: series.reduce((a, b) => a + b.value, 0),
    days: series,
    features: VN_FEATURE_DEFS.map((f, i) => ({ ...f, value: featVals[i] || 0 })).sort((a, b) => b.value - a.value),
    provinces,
    provinceTotal: provSum,
    myGeo,
    isPreview: !isVnProdHost(),
    updatedAt: new Date()
  };
}
