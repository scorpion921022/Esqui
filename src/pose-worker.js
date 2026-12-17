// Detector de cuerpos en un hilo aparte (Web Worker): así el juego no se frena mientras MediaPipe
// analiza cada imagen de la cámara. Recibe imágenes (ImageBitmap) y devuelve los puntos del cuerpo.
import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision';

let landmarker = null;

async function init({ base, numPoses, model = 'lite' }) {
  const fileset = await FilesetResolver.forVisionTasks(base + 'vendor/mediapipe');
  const options = delegate => ({
    baseOptions: { modelAssetPath: base + `models/pose_landmarker_${model}.task`, delegate },
    runningMode: 'VIDEO',
    numPoses,
    minPoseDetectionConfidence: 0.5,
    minPosePresenceConfidence: 0.5,
    minTrackingConfidence: 0.5,
  });
  let delegate = 'GPU';
  try { landmarker = await PoseLandmarker.createFromOptions(fileset, options('GPU')); }
  catch (e) { delegate = 'CPU'; landmarker = await PoseLandmarker.createFromOptions(fileset, options('CPU')); }
  return delegate;
}

self.onmessage = async ({ data: m }) => {
  if (m.type === 'init') {
    try { self.postMessage({ type: 'ready', delegate: await init(m) }); }
    catch (e) { self.postMessage({ type: 'error', message: String(e?.message || e) }); }
  } else if (m.type === 'people') {
    if (landmarker) await landmarker.setOptions({ numPoses: m.n });
  } else if (m.type === 'frame') {
    const t0 = performance.now();
    let people = [];
    try {
      const res = landmarker.detectForVideo(m.bitmap, m.ts);
      // solo x, y, z y visibilidad: menos datos que copiar de vuelta
      people = (res.landmarks || []).map(lm => lm.map(p => ({ x: p.x, y: p.y, z: p.z, visibility: p.visibility })));
    } catch (e) { /* imagen perdida: se pide la siguiente */ }
    m.bitmap.close();
    self.postMessage({ type: 'result', people, ms: performance.now() - t0 });
  }
};
