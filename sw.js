// Oyun internetsiz də açılsın: öz fayllarımız əvvəl şəbəkədən, OCR mühərriki isə yaddaşdan.
const AD = 'dominoelvin-17';
const FAYLLAR = ['./', 'index.html', 'style.css', 'icon.svg', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'manifest.webmanifest', 'manifest-ios.webmanifest', 'js/marka.js', 'js/sozler.js', 'js/ifadeler.js', 'js/cesaret.js', 'js/kok.js', 'js/sekil.js', 'js/ses.js', 'js/elyazi.js', 'js/qr.js', 'js/baglanti.js', 'js/smaylik.js', 'js/ters.js', 'js/zarafat.js', 'js/gemi.js', 'js/ilan.js', 'js/masa.js', 'js/domino.js', 'js/nerd.js', 'js/bura.js', 'js/durak.js', 'js/poker.js', 'js/oyunlar.js', 'js/profil.js', 'js/unvan.js', 'js/reytinq.js', 'js/danisiq.js', 'js/sohbet.js', 'js/otaq.js', 'js/app.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(AD).then((c) => c.addAll(FAYLLAR.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const kohne = (await caches.keys()).filter((x) => x !== AD && x.startsWith(AD.split('-')[0] + '-')); // eyni saytda başqa proqramın yaddaşına toxunmur
  await Promise.all(kohne.map((x) => caches.delete(x))); await self.clients.claim();
  // Köhnə versiya açıq qalıbsa, səhifə özü yenilənsin
  if (kohne.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const saxla = (r) => { if (r.ok) { const k = r.clone(); caches.open(AD).then((c) => c.put(e.request, k)); } return r; };
  if (u.origin === location.origin) e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(saxla).catch(() => caches.match(e.request, { ignoreSearch: true })));
  else if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(saxla)));
});
