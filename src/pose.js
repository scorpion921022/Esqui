// Cámara + MediaPipe Pose Landmarker, todo dentro del navegador. La librería (WebAssembly) y el
// modelo "lite" se sirven desde este mismo servidor: no hace falta internet ni sale vídeo del equipo.
import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision';

const CONNECTIONS = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];

export function cameraSupport() {
  if (!window.isSecureContext) return 'insecure';
  if (!navigator.mediaDevices?.getUserMedia) return 'unsupported';
  return 'ok';
}

export class PoseTracker {
  constructor() {
    this.video = document.createElement('video');
    this.video.playsInline = true;
    this.video.muted = true;
    this.video.setAttribute('playsinline', '');
    this.landmarker = null;
    this.stream = null;
    this.landmarks = null;
    this.lastVideoTime = -1;
    this.lastRun = 0;
    this.interval = 1000 / 24;   // detecciones por segundo: se ajusta según lo rápido que vaya
    this.detectMs = 0;
    this.delegate = '';
    this.fps = 0;
    this._count = 0; this._countT = 0;
  }

  get aspect() { return (this.video.videoWidth || 640) / (this.video.videoHeight || 480); }

  async start(onStatus = () => {}) {
    onStatus('Pidiendo permiso para usar la cámara…');
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30, max: 30 } },
    });
    this.video.srcObject = this.stream;
    await this.video.play();

    if (!this.landmarker) {
      onStatus('Cargando el detector de movimiento (solo tarda la primera vez)…');
      const base = new URL('.', location.href).href;
      const fileset = await FilesetResolver.forVisionTasks(base + 'vendor/mediapipe');
      const options = delegate => ({
        baseOptions: { modelAssetPath: base + 'models/pose_landmarker_lite.task', delegate },
        runningMode: 'VIDEO',
        numPoses: 1,
        minPoseDetectionConfidence: 0.5,
        minPosePresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });
      try {
        this.landmarker = await PoseLandmarker.createFromOptions(fileset, options('GPU'));
        this.delegate = 'GPU';
      } catch (e) {
        console.warn('GPU no disponible para el detector, uso CPU:', e);
        this.landmarker = await PoseLandmarker.createFromOptions(fileset, options('CPU'));
        this.delegate = 'CPU';
      }
    }
    onStatus('');
  }

  stop() {
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null;
    this.landmarks = null;
  }

  get running() { return !!(this.stream && this.landmarker); }

  // Llamar en cada cuadro del juego; devuelve true si hubo una detección nueva.
  tick(now) {
    if (!this.running || this.video.readyState < 2) return false;
    if (now - this.lastRun < this.interval) return false;
    if (this.video.currentTime === this.lastVideoTime) return false;
    this.lastVideoTime = this.video.currentTime;
    this.lastRun = now;
    const t0 = performance.now();
    let res;
    try { res = this.landmarker.detectForVideo(this.video, now); } catch (e) { console.warn(e); return false; }
    const ms = performance.now() - t0;
    this.detectMs = this.detectMs ? this.detectMs * 0.9 + ms * 0.1 : ms;
    // Si el dispositivo va justo, detectar menos veces por segundo para que el juego siga a 60.
    this.interval = this.detectMs > 30 ? 1000 / 12 : this.detectMs > 18 ? 1000 / 18 : 1000 / 24;
    this.landmarks = res.landmarks?.[0] || null;
    this._count++;
    if (now - this._countT > 1000) { this.fps = this._count * 1000 / (now - this._countT); this._count = 0; this._countT = now; }
    return true;
  }

  // Dibuja el esqueleto sobre un canvas del tamaño del vídeo mostrado (el CSS lo pone en espejo).
  draw(canvas, color = '#2ef2c8') {
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    ctx.clearRect(0, 0, w, h);
    const lm = this.landmarks;
    if (!lm) return;
    // object-fit: cover → recorte del vídeo
    const vw = this.video.videoWidth || 640, vh = this.video.videoHeight || 480;
    const s = Math.max(w / vw, h / vh), ox = (w - vw * s) / 2, oy = (h - vh * s) / 2;
    const P = p => [ox + p.x * vw * s, oy + p.y * vh * s];
    ctx.lineWidth = Math.max(2, w / 160);
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    for (const [a, b] of CONNECTIONS) {
      if ((lm[a].visibility ?? 1) < 0.5 || (lm[b].visibility ?? 1) < 0.5) continue;
      const [x1, y1] = P(lm[a]), [x2, y2] = P(lm[b]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.fillStyle = '#fff';
    for (const i of [0, 11, 12, 23, 24]) {
      if ((lm[i].visibility ?? 1) < 0.5) continue;
      const [x, y] = P(lm[i]);
      ctx.beginPath(); ctx.arc(x, y, ctx.lineWidth * 1.4, 0, Math.PI * 2); ctx.fill();
    }
  }
}
