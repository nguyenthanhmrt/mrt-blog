const CACHE_NAME = "camau-sat-v186";
const TILE_CACHE_NAME = "camau-sat-tiles-v6";
const AUDIO_CACHE_NAME = "camau-sat-audio-v165";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./stats.html",
  "./css/style.css",
  "./js/data.js",
  "./js/merged-admin.js",
  "./js/universal-search.js",
  "./js/voice-layout.js",
  "./js/area-highlights.js",
  "./js/unit-details.js",
  "./js/tours.js",
  "./js/tour-gallery.js",
  "./js/streetview-history.js",
  "./js/analytics.js",
  "./js/globe3d.js",
  "./js/crm.js",
  "./js/heatmap.js",
  "./js/storage-pro.js",
  "./js/gis-pro.js",
  "./js/civic-layers.js",
  "./js/navigation.js",
  "./js/camau-food-marine.js",
  "./js/camau-lodging.js",
  "./js/gmaps-places-api.js",
  "./js/pro-v17-suite.js",
  "./js/responsive-pro.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== TILE_CACHE_NAME && k !== AUDIO_CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Phục vụ tile đã đệm offline cho vùng sóng yếu
  if (url.hostname.includes("google.com") || url.hostname.includes("arcgisonline.com")) {
    event.respondWith(
      fetch(req).catch(() => caches.open(TILE_CACHE_NAME).then((c) => c.match(req.url)))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Cache-First cho gói âm thanh Giọng Nữ Miền Tây tích hợp (audio/guide/*.mp3)
  // Giúp phát tức thì 0ms và chạy offline 100% sau lần nghe đầu tiên
  if (url.pathname.includes("/audio/guide/") && url.pathname.endsWith(".mp3")) {
    event.respondWith(
      caches.open(AUDIO_CACHE_NAME).then((cache) =>
        cache.match(req).then((hit) => {
          if (hit) return hit;
          return fetch(req).then((res) => {
            if (res && res.status === 200) {
              cache.put(req, res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
