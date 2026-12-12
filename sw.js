/* Service worker Engineering Desk GIS
   Hanya menyimpan "cangkang" aplikasi (halaman ini, ikon, manifest).
   Data proyek selalu diambil langsung dari Google (tidak disimpan offline). */
const CACHE = 'engdesk-gis-v1';
const INTI = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
              'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-48.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Halaman cangkang: ambil dari internet dulu (versi terbaru), kalau offline pakai salinan. */
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok) { const salin = r.clone(); caches.open(CACHE).then(c => c.put(req, salin)); }
      return r;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./')))
  );
});
