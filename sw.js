// Offline copy of the whole demo. Every file is stored on first visit; afterwards each screen opens from the phone
// at once and is refreshed in the background when there is a connection. Bump VERSION when files are added.
const VERSION = 'frayorder-v1';
const FILES = [
  './', 'hub.html', 'index.html', 'waiter.html', 'kitchen.html', 'manager.html',
  'shared.js', 'lang.js', 'presenter.js', 'pwa.js', 'glass.css', 'staff.css', 'manifest.webmanifest',
  'fonts/fonts.css', 'fonts/inter-latin.woff2', 'fonts/sora-latin.woff2',
  'img/plate.svg', 'img/icon-192.png', 'img/icon-512.png', 'img/apple-touch-icon.png',
  'img/cake.jpg', 'img/chai.jpg', 'img/chicken-waffle.jpg', 'img/coffee.jpg', 'img/crepe.jpg', 'img/espresso.jpg',
  'img/fruit.jpg', 'img/icecream.jpg', 'img/iced-latte.jpg', 'img/juice.jpg', 'img/milkshake.jpg', 'img/pancakes.jpg',
  'img/waffle-chocolate.jpg', 'img/waffle-fruit.jpg', 'img/waffle.jpg', 'img/water.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/')) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => { if (res.ok) cache.put(url.origin + url.pathname, res.clone()); return res; });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  }));
});
