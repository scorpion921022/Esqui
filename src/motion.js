// Convierte los puntos del cuerpo (MediaPipe Pose) en controles del esquiador:
//   steer: -1 (izquierda) .. 1 (derecha)  ← inclinación del torso, de los hombros y paso lateral
//   tuck:   0 .. 1                         ← agacharse (los hombros bajan): más velocidad
//   jumps:  contador                       ← subida brusca de los hombros por encima de lo normal
// Todo se mide en "anchos de hombros", así da igual lo lejos que esté el jugador de la cámara.
// Las coordenadas son las de la imagen SIN espejo; "izquierda/derecha" son las del jugador.

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const vis = p => (p.visibility ?? 1);

// Índices de MediaPipe Pose: 11/12 hombro izq./der., 23/24 cadera izq./der. (del jugador)
export function extract(lm, aspect = 4 / 3) {
  if (!lm) return null;
  const ls = lm[11], rs = lm[12];
  if (!ls || !rs || vis(ls) < 0.5 || vis(rs) < 0.5) return null;
  const X = p => p.x * aspect;                     // misma escala en x e y (unidades de alto)
  const sx = (X(ls) + X(rs)) / 2, sy = (ls.y + rs.y) / 2;
  const sw = Math.hypot(X(ls) - X(rs), ls.y - rs.y);
  if (sw < 0.03) return null;
  // > 0 cuando baja el hombro derecho del jugador (se inclina a su derecha)
  const tilt = Math.atan2(rs.y - ls.y, X(ls) - X(rs));
  let hips = null;
  const lh = lm[23], rh = lm[24];
  if (lh && rh && vis(lh) > 0.5 && vis(rh) > 0.5 && lh.y < 1.02 && rh.y < 1.02) {
    const hx = (X(lh) + X(rh)) / 2, hy = (lh.y + rh.y) / 2;
    // ángulo del torso: > 0 si los hombros quedan a la derecha (del jugador) de las caderas
    if (hy - sy > sw * 0.5) hips = { hx, hy, lean: Math.atan2(-(sx - hx), hy - sy) };
  }
  return { sx, sy, sw, tilt, hips };
}

export class MotionController {
  constructor() {
    this.sensitivity = 1.3;
    this.reset();
  }

  reset() {
    this.calib = null;
    this.samples = [];
    this.progress = 0;
    this.steer = 0;
    this.tuck = 0;
    this.jumps = 0;
    this.sw = 0;
    this.last = null;
    this.lastT = 0;
    this.cool = 0;
    this.seenAt = -1e9;
    this.hipsVisible = false;
    this.debug = { lean: 0, tilt: 0, shift: 0, drop: 0, vy: 0 };
  }

  startCalibration() {
    const s = this.sensitivity;
    this.reset();
    this.sensitivity = s;
  }

  get calibrated() { return !!this.calib; }

  // lm: landmarks de un cuadro (o null); aspect: ancho/alto del vídeo; t: segundos
  update(lm, aspect, t) {
    const f = extract(lm, aspect);
    if (!f) return false;
    this.seenAt = t;
    this.hipsVisible = !!f.hips;
    if (!this.calib) { this._calibrate(f, t); return true; }

    const c = this.calib;
    const dt = this.lastT ? clamp(t - this.lastT, 0.005, 0.5) : 0.05;
    this.lastT = t;
    this.sw = this.sw ? this.sw + (f.sw - this.sw) * 0.25 : f.sw;
    const sw = this.sw;

    // ---- giro
    const tiltTerm = (f.tilt - c.tilt) / 0.30;               // ~17° de hombros
    const shiftTerm = -(f.sx - c.sx) / (sw * 1.1);           // un paso a un lado
    let raw;
    if (f.hips && c.lean != null) {
      const leanTerm = (f.hips.lean - c.lean) / 0.22;        // ~13° de torso
      raw = 0.45 * leanTerm + 0.3 * tiltTerm + 0.35 * shiftTerm;
      this.debug.lean = leanTerm;
    } else {
      raw = 0.6 * tiltTerm + 0.5 * shiftTerm;
      this.debug.lean = 0;
    }
    raw *= this.sensitivity;
    const dead = 0.08;
    raw = Math.sign(raw) * Math.max(0, Math.abs(raw) - dead) / (1 - dead);
    raw = clamp(raw, -1, 1);
    this.steer += (raw - this.steer) * Math.min(1, dt / 0.09);
    this.debug.tilt = tiltTerm; this.debug.shift = shiftTerm;

    // ---- agacharse
    const drop = (f.sy - c.sy) / sw;                         // > 0: hombros más bajos
    const tuckRaw = clamp((drop - 0.3) / 0.6, 0, 1);
    this.tuck += (tuckRaw - this.tuck) * Math.min(1, dt / 0.12);
    this.debug.drop = drop;

    // ---- salto: subida rápida por encima de la altura normal
    let vy = 0;
    if (this.last) vy = -(f.sy - this.last.sy) / dt / sw;   // anchos de hombro por segundo, hacia arriba
    const height = -drop;
    if (vy > 1.8 && height > 0.25 && t >= this.cool) {
      this.jumps++;
      this.cool = t + 0.6;
    }
    this.debug.vy = vy;

    // La altura normal se adapta despacio (si el jugador se acerca o se aleja un poco)
    if (Math.abs(drop) < 0.2 && Math.abs(vy) < 0.6) c.sy += (f.sy - c.sy) * Math.min(1, dt / 5);

    this.last = f;
    return true;
  }

  _calibrate(f, t) {
    const s = this.samples;
    if (s.length) {
      const n = Math.min(s.length, 8);
      let mx = 0, my = 0;
      for (let i = s.length - n; i < s.length; i++) { mx += s[i].sx; my += s[i].sy; }
      mx /= n; my /= n;
      if (Math.hypot(f.sx - mx, f.sy - my) > 0.3 * f.sw || Math.abs(f.sw - s[s.length - 1].sw) > 0.2 * f.sw) s.length = 0;
    }
    s.push({ ...f, t });
    this.progress = s.length > 1 ? clamp((t - s[0].t) / 1.5, 0, 1) : 0;
    if (this.progress >= 1 && s.length >= 8) {
      const avg = k => s.reduce((a, x) => a + x[k], 0) / s.length;
      const withHips = s.filter(x => x.hips);
      this.calib = {
        sx: avg('sx'), sy: avg('sy'), sw: avg('sw'), tilt: avg('tilt'),
        lean: withHips.length > s.length / 2 ? withHips.reduce((a, x) => a + x.hips.lean, 0) / withHips.length : null,
      };
      this.sw = this.calib.sw;
      this.lastT = t;
      this.last = f;
      this.cool = t + 0.5;
    }
  }
}

// ------------------------------------------------------------ varias personas
// Centro de los hombros (x de la imagen sin espejo) y ancho de hombros.
function bodyInfo(lm) {
  const a = lm?.[11], b = lm?.[12];
  if (!a || !b) return null;
  return { x: (a.x + b.x) / 2, w: Math.abs(a.x - b.x) };
}

// Reparte las personas detectadas entre los jugadores.
//  - 1 jugador: la persona más cercana a la cámara (hombros más anchos).
//  - 2 jugadores: el que se ve a la IZQUIERDA de la pantalla (que va en espejo) es el jugador 1,
//    o sea, el de x mayor en la imagen. Si solo se ve a uno, se le asigna al jugador cuya última
//    posición conocida esté más cerca.
// last: [x1, x2] con las últimas posiciones (se actualiza).
export function assignBodies(people, n, last) {
  const out = new Array(n).fill(null);
  const items = (people || []).map(lm => ({ lm, ...bodyInfo(lm) })).filter(i => i.x != null);
  if (!items.length) return out;
  if (n === 1) {
    items.sort((a, b) => b.w - a.w);
    out[0] = items[0].lm; last[0] = items[0].x;
    return out;
  }
  if (items.length >= 2) {
    const [p, q] = items.sort((a, b) => b.w - a.w).slice(0, 2).sort((a, b) => b.x - a.x);
    out[0] = p.lm; out[1] = q.lm; last[0] = p.x; last[1] = q.x;
    return out;
  }
  const it = items[0];
  let k;
  if (last[0] != null && last[1] != null) k = Math.abs(it.x - last[0]) <= Math.abs(it.x - last[1]) ? 0 : 1;
  else if (last[0] != null) k = Math.abs(it.x - last[0]) < 0.2 ? 0 : 1;
  else k = it.x > 0.5 ? 0 : 1;
  out[k] = it.lm; last[k] = it.x;
  return out;
}
