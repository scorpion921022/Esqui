// Generado por tools/sw.mjs: no editar a mano.
const CACHE = 'esqui-5c34b87a88';
const CORE = ["./","index.html","style.css","favicon.svg","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","dist/game.js","dist/pose-worker.js","vendor/mediapipe/vision_wasm_internal.js","vendor/mediapipe/vision_wasm_internal.wasm","models/pose_landmarker_lite.task"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('esqui-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Primero la copia guardada; si no está, la red (y se guarda para la próxima vez).
// Los récords (/api/) siempre van a la red.
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const key = req.mode === 'navigate' ? 'index.html' : req;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(key, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') c.put(req, res.clone());
    return res;
  }).catch(() => caches.match('index.html')));
});
