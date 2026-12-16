/* YDS60 service worker: önce ağ (her zaman en yeni sürüm), internet yoksa kayıtlı kopya.
   Böylece GitHub'a gönderilen her güncelleme uygulamaya bir sonraki açılışta otomatik gelir. */
const CACHE = 'yds60-__BUILD__';
const ASSETS = [
  './', 'index.html', 'offline.html', 'manifest.webmanifest', 'css/style.css',
  'js/capacitor.js', 'js/core.js', 'js/cloud.js', 'js/views1.js', 'js/views2.js',
  'data/plan.js', 'data/grammar1.js', 'data/grammar2.js', 'data/grammar3.js',
  'data/words1.js', 'data/words2.js', 'data/words3.js', 'data/words4.js',
  'data/words5.js', 'data/words6.js', 'data/words7.js', 'data/words8.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('yds60-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; });
    const cached = () => cache.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? cache.match('index.html') : null));
    try {
      // yavaş bağlantıda 4 sn sonra kayıtlı kopyaya geç (varsa)
      return await Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(new Error('yavaş')), 4000))]);
    } catch (err) {
      const hit = await cached();
      if (hit) return hit;
      return net.catch(() => Response.error());
    }
  })());
});
