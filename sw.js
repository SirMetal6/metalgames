// Prima la rete, così gli aggiornamenti arrivano subito; se manca o è lenta, la copia salvata.
const CACHE = 'metalgames-v1';
const FILES = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest',
  'js/app.js', 'js/ui.js', 'js/art.js', 'js/store.js', 'js/logic.js',
  'js/games/sheep.js', 'js/games/rank.js', 'js/games/songs.js',
  'js/data/sheep.js', 'js/data/rank.js', 'js/data/songs.js',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('metalgames-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const network = fetch(e.request).then(async res => {
    if (res.ok) { const copy = res.clone(); (await caches.open(CACHE)).put(e.request, copy); }
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  const slow = new Promise(resolve => setTimeout(resolve, 2500));
  e.respondWith((async () => {
    const first = await Promise.race([network.catch(() => null), slow]);
    return first || (await caches.match(e.request, { ignoreSearch: true })) || network;
  })());
});
