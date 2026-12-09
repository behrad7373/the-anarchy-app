const CACHE_NAME = 'the-anarchy-app-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/css/medieval-theme.css',
  './assets/icons/icons.js',
  './assets/data/game-data.js',
  './assets/img/app-icon.jpg',
  './assets/img/castle-mount.jpg',
  './assets/img/parchment-bg.jpg',
  './assets/img/wood-bg.jpg',
  './assets/img/banner-fortification.jpg',
  './assets/img/banner-production.jpg',
  './assets/img/banner-governance.jpg',
  './assets/img/banner-warcraft.jpg',
  './assets/img/banner-worship.jpg',
  './assets/img/banner-entertainment.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
