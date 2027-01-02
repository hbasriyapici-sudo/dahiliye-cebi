// Dahiliye Cebi service worker — içerik güncellendiğinde VERSION'ı artırın.
const VERSION = 'dc-v6';
const SHELL = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  './js/temel.js', './js/hesap.js', './js/hesap-ek.js', './js/protokol.js', './js/protokol-ek.js', './js/konu-kardiyo-gogus.js', './js/konu-gastro.js', './js/konu-nefro.js', './js/konu-endo.js', './js/konu-hema-onko.js', './js/konu-enf-romato.js', './js/konu-diger.js', './js/konu-ek.js', './js/algoritma.js', './js/vaka.js', './js/bilgi.js', './js/app.js'];
const FONTS = 'dc-fonts';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('dc-') && k !== VERSION && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: önbellekten ver, arka planda tazele
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;
  // gastro/, lezzet/ ve istanbul/ ayrı uygulamalardır, kendi önbelleklerini yönetirler
  if (['./gastro/', './lezzet/', './istanbul/'].some(d => url.pathname.startsWith(new URL(d, self.location).pathname))) return;
  // Sayfa ve betikler: önce ağ (güncel sürüm), 3 sn içinde gelmezse veya çevrimdışıysa önbellek.
  // Böylece index.html ile js dosyaları farklı sürümlerden karışmaz.
  if (req.mode === 'navigate' || url.pathname.endsWith('.js')) {
    const key = req.mode === 'navigate' ? './index.html' : req;
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const net = fetch(req).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
      const hit = await c.match(key);
      if (!hit) return net;
      const late = new Promise(res => setTimeout(() => res(hit), 3000));
      return Promise.race([net.then(r => r.ok ? r : hit), late]).catch(() => hit);
    })());
    return;
  }
  // Diğer dosyalar: önce önbellek
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; })));
});
