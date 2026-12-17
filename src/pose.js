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
    this.people = [];
    this.numPoses = 1;
    this.model = 'lite';          // 'lite' (rápido) o 'full' (preciso)
    this.loadedModel = null;
    this.dark = false;
    this._lightT = 0;
    this.lastVideoTime = -1;
    this.lastRun = 0;
    this.interval = 1000 / 24;   // detecciones por segundo: se ajusta según lo rápido que vaya
    this.detectMs = 0;
    this.delegate = '';
    this.fps = 0;
    this._count = 0; this._countT = 0;
  }

  get aspect() { return (this.video.videoWidth || 640) / (this.video.videoHeight || 480); }

  // 1 o 2 personas delante de la cámara
  async setPeople(n) {
    this.numPoses = n;
    if (this.worker) this.worker.postMessage({ type: 'people', n });
    else if (this.landmarker) await this.landmarker.setOptions({ numPoses: n });
  }

  async start(onStatus = () => {}) {
    onStatus('Pidiendo permiso para usar la cámara…');
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30, max: 30 } },
    });
    this.video.srcObject = this.stream;
    await this.video.play();

    if (this.loadedModel && this.loadedModel !== this.model) this.unload();
    if (!this.landmarker && !this.worker) {
      this.loadedModel = this.model;
      onStatus('Cargando el detector de movimiento (solo tarda la primera vez)…');
      const base = new URL('.', location.href).href;
      // Primero en un hilo aparte (el juego no se frena); si el navegador no puede, en el principal.
      try { await this.startWorker(base); }
      catch (e) { console.warn('Detector en hilo aparte no disponible, uso el principal:', e); this.pending?.terminate(); this.worker = null; await this.startMain(base); }
    }
    onStatus('');
  }

  startWorker(base) {
    return new Promise((resolve, reject) => {
      if (typeof Worker === 'undefined' || typeof createImageBitmap === 'undefined') return reject(new Error('sin Worker'));
      const w = this.pending = new Worker(base + 'dist/pose-worker.js');   // this.worker solo cuando ya está listo
      const timer = setTimeout(() => reject(new Error('el detector no respondió')), 45000);
      w.onerror = e => { clearTimeout(timer); reject(new Error(e.message || 'error en el hilo del detector')); };
      w.onmessage = ({ data: m }) => {
        if (m.type === 'ready') { clearTimeout(timer); this.worker = w; this.delegate = m.delegate + ' · hilo aparte'; w.onmessage = ev => this.onResult(ev.data); resolve(); }
        else if (m.type === 'error') { clearTimeout(timer); reject(new Error(m.message)); }
      };
      w.postMessage({ type: 'init', base, numPoses: this.numPoses, model: this.model });
    });
  }

  async startMain(base) {
    const fileset = await FilesetResolver.forVisionTasks(base + 'vendor/mediapipe');
    const options = delegate => ({
      baseOptions: { modelAssetPath: base + `models/pose_landmarker_${this.model}.task`, delegate },
      runningMode: 'VIDEO',
      numPoses: this.numPoses,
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

  onResult(m) {
    if (m.type !== 'result') return;
    this.busy = false;
    this.detectMs = this.detectMs ? this.detectMs * 0.9 + m.ms * 0.1 : m.ms;
    this.people = m.people;
    this.landmarks = this.people[0] || null;
    this.fresh = true;
    this.count();
  }

  count() {
    const now = performance.now();
    this._count++;
    if (now - this._countT > 1000) { this.fps = this._count * 1000 / (now - this._countT); this._count = 0; this._countT = now; }
  }

  // Cambiar de modelo: se descarta el detector cargado y se carga el nuevo al volver a empezar
  setModel(m) { this.model = m; }
  unload() {
    this.worker?.terminate(); this.worker = null;
    this.landmarker?.close?.(); this.landmarker = null;
    this.loadedModel = null; this.busy = false; this.fresh = false;
  }

  // Luz: brillo medio de la imagen (0–255), mirado una vez por segundo en una copia diminuta
  checkLight(now) {
    if (now - this._lightT < 1000 || this.video.readyState < 2) return;
    this._lightT = now;
    const c = this._lc ||= Object.assign(document.createElement('canvas'), { width: 16, height: 12 });
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(this.video, 0, 0, 16, 12);
    const d = x.getImageData(0, 0, 16, 12).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    this.light = sum / (d.length / 4);
    this.dark = this.light < 45;
  }

  stop() {
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null;
    this.landmarks = null;
    this.people = [];
    this.busy = false;
    this.fresh = false;
  }

  get running() { return !!(this.stream && (this.landmarker || this.worker)); }

  // Llamar en cada cuadro del juego; devuelve true si hubo una detección nueva.
  tick(now) {
    if (!this.running || this.video.readyState < 2) return false;
    this.checkLight(now);
    if (this.worker) {
      // el hilo aparte analiza una imagen cada vez; en cuanto termina, se le manda la siguiente (~30/s)
      if (!this.busy && now - this.lastRun >= 1000 / 30 && this.video.currentTime !== this.lastVideoTime) {
        this.busy = true;
        this.lastVideoTime = this.video.currentTime;
        this.lastRun = now;
        const vw = this.video.videoWidth || 640, vh = this.video.videoHeight || 480, k = Math.min(1, 480 / vw);
        createImageBitmap(this.video, { resizeWidth: Math.round(vw * k), resizeHeight: Math.round(vh * k), resizeQuality: 'low' })
          .then(bitmap => this.worker.postMessage({ type: 'frame', bitmap, ts: performance.now() }, [bitmap]))
          .catch(() => { this.busy = false; });
      }
      if (this.fresh) { this.fresh = false; return true; }
      return false;
    }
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
    this.people = res.landmarks || [];
    this.landmarks = this.people[0] || null;
    this.count();
    return true;
  }

  // Dibuja los esqueletos sobre un canvas del tamaño del vídeo mostrado (el CSS lo pone en espejo).
  // bodies: [{ lm, color, label }]
  draw(canvas, bodies) {
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    ctx.clearRect(0, 0, w, h);
    const vw = this.video.videoWidth || 640, vh = this.video.videoHeight || 480;
    const s = Math.max(w / vw, h / vh), ox = (w - vw * s) / 2, oy = (h - vh * s) / 2;
    const P = p => [ox + p.x * vw * s, oy + p.y * vh * s];
    const lw = Math.max(2, w / 160);
    for (const { lm, color, label } of bodies) {
      if (!lm) continue;
      ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.lineCap = 'round';
      for (const [a, b] of CONNECTIONS) {
        if ((lm[a].visibility ?? 1) < 0.5 || (lm[b].visibility ?? 1) < 0.5) continue;
        const [x1, y1] = P(lm[a]), [x2, y2] = P(lm[b]);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      ctx.fillStyle = '#fff';
      for (const i of [0, 11, 12, 23, 24]) {
        if ((lm[i].visibility ?? 1) < 0.5) continue;
        const [x, y] = P(lm[i]);
        ctx.beginPath(); ctx.arc(x, y, lw * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      if (label) {
        // la etiqueta se dibuja en espejo para que se lea bien (el canvas está volteado por CSS)
        const [x, y] = P(lm[0]);
        ctx.save(); ctx.translate(x, y - h * 0.09); ctx.scale(-1, 1);
        ctx.font = `900 ${Math.round(h / 14)}px system-ui, sans-serif`; ctx.textAlign = 'center';
        ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.strokeText(label, 0, 0);
        ctx.fillStyle = color; ctx.fillText(label, 0, 0);
        ctx.restore();
      }
    }
  }
}
