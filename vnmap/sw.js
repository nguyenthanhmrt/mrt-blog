const CACHE_NAME = "vn-sat-v540";
const APP_SHELL = [
  "./",
  "./index.html",
  "./stats.html",
  "./css/style.css?v=540",
  "./js/vn-provinces.js?v=500",
  "./js/vn-province-meta.js?v=500",
  "./js/vn-tours.js?v=500",
  "./js/vn-services.js?v=530",
  "./js/vn-food-passport.js?v=501",
  "./js/vn-pro-tools.js?v=500",
  "./js/vn-ultra-v3.js?v=500",
  "./js/vn-flagship-v4.js?v=500",
  "./js/vn-atlas-v5.js?v=500",
  "./js/vn-land-gps.js?v=520",
  "./js/vn-responsive.js?v=540",
  "./js/vn-analytics.js?v=500",
  "./js/app.js?v=540",
  "./icons/icon.svg",
  "./manifest.webmanifest"
];

self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(APP_SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET") return;
  const url = new URL(ev.request.url);
  if (url.origin !== self.location.origin) return;
  ev.respondWith(
    fetch(ev.request)
      .then((res) => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(ev.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(ev.request))
  );
});
