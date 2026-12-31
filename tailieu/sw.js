// Service Worker scoped strictly to /tailieu/
const CACHE_NAME = 'mrt-tailieu-static-v1';
const APP_SHELL = [
  '/tailieu/',
  '/tailieu/index.html',
  '/tailieu/manifest.webmanifest',
  '/tailieu/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => undefined),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('mrt-tailieu-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k)),
      ),
    ),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Strictly ignore cross-origin APIs, Google Drive, and anything outside /tailieu/
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith('/tailieu/')) return;
  if (url.pathname.includes('/api/')) return;

  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp.ok && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => undefined);
        }
        return resp;
      })
      .catch(() =>
        caches.match(req).then((hit) => {
          if (hit) return hit;
          if (req.mode === 'navigate') {
            return caches.match('/tailieu/index.html');
          }
          return typeof Response.error === 'function'
            ? Response.error()
            : new Response('', { status: 503, statusText: 'Offline' });
        }),
      ),
  );
});
