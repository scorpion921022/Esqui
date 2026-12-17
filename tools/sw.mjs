// Genera sw.js (service worker) con una versión que cambia cuando cambian los archivos del juego.
// Así el juego se puede instalar como app y abrir sin red; al publicar una versión nueva se actualiza solo.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// lo que se guarda al instalar (lo imprescindible para jugar sin red)
const CORE = ['./', 'index.html', 'style.css', 'favicon.svg', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'dist/game.js', 'dist/pose-worker.js', 'vendor/mediapipe/vision_wasm_internal.js', 'vendor/mediapipe/vision_wasm_internal.wasm', 'models/pose_landmarker_lite.task'];

const h = crypto.createHash('sha1');
for (const f of ['index.html', 'style.css', 'dist/game.js', 'dist/pose-worker.js', 'manifest.webmanifest']) {
  const p = path.join(ROOT, f);
  if (fs.existsSync(p)) h.update(fs.readFileSync(p));
}
const version = h.digest('hex').slice(0, 10);

const sw = `// Generado por tools/sw.mjs: no editar a mano.
const CACHE = 'esqui-${version}';
const CORE = ${JSON.stringify(CORE)};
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
`;
fs.writeFileSync(path.join(ROOT, 'sw.js'), sw);
console.log('[sw] sw.js versión', version);
