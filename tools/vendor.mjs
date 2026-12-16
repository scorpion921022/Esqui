// Copia los archivos WebAssembly de MediaPipe a vendor/ para servirlos desde la red local
// (los ejemplos oficiales los cargan de un CDN; aquí no hace falta internet).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'node_modules/@mediapipe/tasks-vision/wasm');
const DST = path.join(ROOT, 'vendor/mediapipe');
const FILES = ['vision_wasm_internal.js', 'vision_wasm_internal.wasm', 'vision_wasm_nosimd_internal.js', 'vision_wasm_nosimd_internal.wasm'];

if (!fs.existsSync(SRC)) {
  console.warn('[vendor] No está node_modules/@mediapipe/tasks-vision: uso los archivos ya incluidos en vendor/.');
  process.exit(0);
}
fs.mkdirSync(DST, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(SRC, f), path.join(DST, f));
console.log('[vendor] MediaPipe copiado a vendor/mediapipe');
if (!fs.existsSync(path.join(ROOT, 'models/pose_landmarker_lite.task'))) {
  console.warn('[vendor] Falta models/pose_landmarker_lite.task. Descárgalo una vez de:\n  https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task');
}
