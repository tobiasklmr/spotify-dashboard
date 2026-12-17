// Kleiner Service Worker: macht das Dashboard installierbar und hält die Seite
// für den Start ohne Netz bereit. Spotify-Daten werden nie zwischengespeichert.
const CACHE = 'dashboard-v4';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'glass.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Immer zuerst die neueste Version holen, bei fehlendem Netz die gespeicherte zeigen.
    e.respondWith(
      fetch(req)
        .then(r => {
          // Nur funktionierende Seiten speichern, keine Fehlerseiten
          if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./', copy)); }
          return r;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
