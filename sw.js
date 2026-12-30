// HENACO 4.2.0 - henaco823@gmail.com
const CACHE = 'henaco-v4.2.0';
const ASSETS = ['./', './index.html', './manifest.webmanifest?v=420', './icon.svg?v=420', './icon-192.png?v=420', './icon-512.png?v=420', './apple-touch-icon.png?v=420', './remote.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  // Only handle same-origin http(s) requests — never cache requests to the
  // user's alarm server or any other cross-origin endpoint.
  let url;
  try { url = new URL(request.url); } catch (_) { return; }
  if (url.origin !== self.location.origin || !/^https?:$/.test(url.protocol)) return;
  e.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
