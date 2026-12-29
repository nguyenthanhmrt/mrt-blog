const CACHE_NAME = "vn-sat-v300";
const APP_SHELL = [
  "./",
  "./index.html",
  "./stats.html",
  "./css/style.css?v=300",
  "./js/vn-provinces.js?v=300",
  "./js/vn-province-meta.js?v=300",
  "./js/vn-tours.js?v=300",
  "./js/vn-services.js?v=300",
  "./js/vn-food-passport.js?v=300",
  "./js/vn-pro-tools.js?v=300",
  "./js/vn-ultra-v3.js?v=300",
  "./js/vn-analytics.js?v=300",
  "./js/app.js?v=300",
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
