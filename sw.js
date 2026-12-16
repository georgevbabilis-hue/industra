/* industra. — service worker */
const CACHE = 'industra-v1';
const PRECACHE = ['./index.html','./services.html','./request.html','./map.html','./usability.html','./design-system.html','./404.html','./css/style.css','./js/app.js','./js/services.js','./js/request.js','./js/map.js','./js/usability.js','./vendor/leaflet/leaflet.js','./vendor/leaflet/leaflet.css','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-512-maskable.png','./assets/apple-touch-icon.png','./manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.hostname.endsWith('tile.openstreetmap.org')) return; // never intercept map tiles
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => e.request.mode === 'navigate' ? caches.match('./404.html') : Response.error()))
  );
});
