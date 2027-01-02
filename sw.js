// Uusin versio haetaan aina ensin netistä. Tallennettu kopio on vain sitä varten, että halli aukeaa myös ilman nettiä.
const CACHE = 'pelihalli-5';
const FILES = ['./', 'pelihalli.css', 'pelihalli.js', 'kickbox-sprites.js', 'pierupeli/art.js', 'pierupeli/bossart.js', 'manifest.webmanifest', 'icon-192.png', 'qr.svg',
  'pierupeli.jpg', 'kickboxing.jpg', 'pierushakki.jpg', 'juhlapeli.jpg', 'urheilupelit.jpg', 'escapeschool.jpg', 'imaginationbuild.jpg',
  'fonts/permanent-marker-latin-400-normal.woff2', 'fonts/patrick-hand-latin-400-normal.woff2', 'fonts/press-start-2p-latin-400-normal.woff2', 'fonts/lilita-one-latin-400-normal.woff2', 'fonts/jersey-15-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pelihalli-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope) || e.request.headers.has('range')) return; // videot haetaan paloina, ne jäävät selaimelle
  // Jos sivu on muuttanut, selaimen pitää saada ohjaus sellaisenaan. Valmiiksi seurattu ohjaus näyttäisi vain virhesivun.
  e.respondWith(fetch(e.request.url, {cache: 'no-cache', redirect: e.request.mode === 'navigate' ? 'manual' : 'follow'}).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(url.pathname, copy))); }
    return r;
  }).catch(async () => (await caches.match(url.pathname, {ignoreSearch: true})) || Response.error()));
});
