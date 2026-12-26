/* Crônicas de Juno — Service Worker (offline cache + fast repeat loads) */
const CACHE_NAME = 'juno-v21';

const CORE_URLS = [
  './',
  './index.html',
  './editor.html',
  './manifest.webmanifest',
  './dist/game.css?v=1.2.11',
  './dist/game.js?v=1.2.11',
  './dist/editor.css?v=1.2.11',
  './dist/editor.js?v=1.2.11',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_URLS).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isAssetUrl(url) {
  return /\.(png|jpe?g|webp|gif|svg|woff2?|mp3|ogg|wav)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache local dev server save APIs.
  if (url.pathname.startsWith('/api/')) return;

  // Heavy binary assets: cache-first, populate lazily.
  if (isAssetUrl(url)) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => undefined);
            }
            return res;
          })
      )
    );
    return;
  }

  // HTML / JS / JSON: network-first so updates arrive immediately when online.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => undefined);
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
