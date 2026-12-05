// otomatik üretildi
const CACHE = 'katman-mxae75j3';
const FILES = ["./","./assets/caveat-latin-600-normal-zlTlWIYU.woff2","./assets/caveat-latin-ext-600-normal-DDJRD6ps.woff2","./assets/index-D0hE-klV.js","./assets/index-D5dYPg0a.css","./assets/inter-latin-400-normal-C38fXH4l.woff2","./assets/inter-latin-500-normal-Cerq10X2.woff2","./assets/inter-latin-600-normal-LgqL8muc.woff2","./assets/inter-latin-700-normal-Yt3aPRUw.woff2","./assets/inter-latin-ext-400-normal-C1nco2VV.woff2","./assets/inter-latin-ext-500-normal-CV4jyFjo.woff2","./assets/inter-latin-ext-600-normal-D2bJ5OIk.woff2","./assets/inter-latin-ext-700-normal-Ca8adRJv.woff2","./assets/playfair-display-latin-400-italic-LeeEXsx5.woff2","./assets/playfair-display-latin-700-normal-CuDiGg7c.woff2","./assets/playfair-display-latin-ext-400-italic-zVOgzDMq.woff2","./assets/playfair-display-latin-ext-700-normal-C58ejOkc.woff2","./assets/space-grotesk-latin-500-normal-lFbtlQH6.woff2","./assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2","./assets/space-grotesk-latin-ext-500-normal-DUe3BAxM.woff2","./assets/space-grotesk-latin-ext-700-normal-BQnZhY3m.woff2","./assets/web-C1RUf5qR.js","./assets/web-CQKuH1Zi.js","./fikirler/ayna-tam-boy.jpg","./fikirler/cati-gun-batimi.jpg","./fikirler/doga-yol.jpg","./fikirler/grup-yuruyus.jpg","./fikirler/kahve-eller.jpg","./fikirler/pencere-portre.jpg","./fikirler/sokak-golge.jpg","./fikirler/urun-golge.jpg","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('./index.html', { ignoreVary: true }))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(r).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); }
    return res;
  })));
});
