const CACHE_NAME = 'squab-portal-v19';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/styles.css?v=16',
  '/assets/squab-bridgwater-background.webp',
  '/app.js?v=18',
  '/walkthrough.js?v=1',
  '/manifest.webmanifest?v=3',
  '/icons/portal-icon.svg',
  '/icons/portal-icon-192.png',
  '/icons/portal-icon-512.png',
  '/icons/portal-icon-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('/index.html')))
  );
});
