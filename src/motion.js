// Convierte los puntos del cuerpo (MediaPipe Pose) en controles del esquiador:
//   steer: -1 (izquierda) .. 1 (derecha)  ← inclinación del torso, de los hombros y paso lateral
//   tuck:   0 .. 1                         ← agacharse (los hombros bajan): más velocidad
//   jumps:  contador                       ← subida brusca de los hombros por encima de lo normal
// Todo se mide en "anchos de hombros", así da igual lo lejos que esté el jugador de la cámara.
// Las coordenadas son las de la imagen SIN espejo; "izquierda/derecha" son las del jugador.

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const vis = p => (p.visibility ?? 1);

// Filtro "One Euro": suaviza mucho cuando la señal está quieta (sin temblor) y poco cuando cambia
// rápido (sin retraso). minCutoff en Hz; beta: cuánto se abre con la velocidad.
export class OneEuro {
  constructor(minCutoff = 1, beta = 0.5, dCutoff = 1.2) { Object.assign(this, { minCutoff, beta, dCutoff }); this.x = null; this.dx = 0; this.t = 0; }
  static a(cutoff, dt) { const tau = 1 / (2 * Math.PI * cutoff); return 1 / (1 + tau / dt); }
  filter(x, t) {
    if (this.x == null) { this.x = x; this.t = t; return x; }
    const dt = clamp(t - this.t, 1e-3, 0.5);
    this.t = t;
    const d = (x - this.x) / dt;
    this.dx += (d - this.dx) * OneEuro.a(this.dCutoff, dt);
    this.x += (x - this.x) * OneEuro.a(this.minCutoff + this.beta * Math.abs(this.dx), dt);
    return this.x;
  }
  reset() { this.x = null; this.dx = 0; }
}

// Ángulo en la rodilla (grados): 180 = pierna estirada
function kneeAngle(h, k, a, X) {
  const v1x = X(h) - X(k), v1y = h.y - k.y, v2x = X(a) - X(k), v2y = a.y - k.y;
  const c = (v1x * v2x + v1y * v2y) / (Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y) || 1);
  return Math.acos(clamp(c, -1, 1)) * 180 / Math.PI;
}

// Índices de MediaPipe Pose: 0 nariz, 11/12 hombros, 15/16 muñecas, 23/24 caderas, 25/26 rodillas,
// 27/28 tobillos (izq./der. del jugador)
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
  // rodillas (si se ven piernas enteras)
  let knee = null;
  const ok = i => lm[i] && vis(lm[i]) > 0.6 && lm[i].y < 1.0;
  if (hips && ok(25) && ok(26) && ok(27) && ok(28)) knee = (kneeAngle(lh, lm[25], lm[27], X) + kneeAngle(rh, lm[26], lm[28], X)) / 2;
  // brazos arriba: las dos muñecas por encima de la cabeza
  const nose = lm[0];
  const armsUp = !!(nose && lm[15] && lm[16] && vis(lm[15]) > 0.5 && vis(lm[16]) > 0.5 && lm[15].y < nose.y - 0.15 * sw && lm[16].y < nose.y - 0.15 * sw);
  return { sx, sy, sw, tilt, hips, knee, armsUp };
}

export class MotionController {
  constructor() {
    this.sensitivity = 1.3;
    this.seated = false;
    this.reset();
  }

  reset() {
    this.calib = null;
    this.samples = [];
    this.progress = 0;
    this.steer = 0;
    this.steerVel = 0;
    this.tuck = 0;
    this.jumps = 0;
    this.sw = 0;
    this.last = null;
    this.lastT = 0;
    this.cool = 0;
    this.seenAt = -1e9;
    this.hipsVisible = false;
    this.armsWereUp = false;
    this.noise = 0.4;                      // ruido típico de la velocidad vertical (para el umbral del salto)
    this.range = { l: 1, r: 1 };           // cuánto se inclina esta persona (se mide en la calibración)
    this.peak = { l: 0, r: 0 };
    this.rangeSet = false;
    this.fSteer = new OneEuro(1.0, 1.2);
    this.fTuck = new OneEuro(1.2, 0.8);
    this.debug = { lean: 0, tilt: 0, shift: 0, drop: 0, vy: 0, raw: 0 };
  }

  startCalibration() {
    const s = this.sensitivity, seated = this.seated;
    this.reset();
    this.sensitivity = s; this.seated = seated;
  }

  get calibrated() { return !!this.calib; }

  // Rango de cada persona: se toma lo máximo que se inclinó a cada lado durante la calibración.
  // Así quien se inclina poco gira igual de fácil que quien se inclina mucho.
  applyRange() {
    for (const k of ['l', 'r']) this.range[k] = this.peak[k] > 0.25 ? clamp(this.peak[k] * 0.75, 0.3, 1.6) : 1;
    this.rangeSet = true;
  }

  // Giro para el cuadro de juego actual: entre dos detecciones se sigue la tendencia (máx. 60 ms)
  sample(t) {
    const ahead = clamp(t - this.lastT, 0, 0.06);
    return clamp(this.steer + this.steerVel * ahead, -1, 1);
  }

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

    // ---- giro (sin sensibilidad ni rango todavía)
    const tiltTerm = (f.tilt - c.tilt) / 0.30;               // ~17° de hombros
    const shiftTerm = this.seated ? 0 : -(f.sx - c.sx) / (sw * 1.1);   // un paso a un lado
    let raw;
    if (f.hips && c.lean != null) {
      const leanTerm = (f.hips.lean - c.lean) / 0.22;        // ~13° de torso
      raw = this.seated ? 0.6 * leanTerm + 0.55 * tiltTerm : 0.45 * leanTerm + 0.3 * tiltTerm + 0.35 * shiftTerm;
      this.debug.lean = leanTerm;
    } else {
      raw = this.seated ? 1.0 * tiltTerm : 0.6 * tiltTerm + 0.5 * shiftTerm;
      this.debug.lean = 0;
    }
    raw = this.fSteer.filter(raw, t);
    this.debug.raw = raw;
    if (raw < 0) this.peak.l = Math.max(this.peak.l, -raw); else this.peak.r = Math.max(this.peak.r, raw);
    // si en el juego se inclina mucho más que en la calibración, el rango crece (nunca se vuelve hipersensible)
    if (this.rangeSet) { const k = raw < 0 ? 'l' : 'r'; this.range[k] = Math.max(this.range[k], Math.abs(raw) * 0.6); }
    let st = raw / (raw < 0 ? this.range.l : this.range.r) * this.sensitivity;
    const dead = 0.08;
    st = Math.sign(st) * Math.max(0, Math.abs(st) - dead) / (1 - dead);
    st = clamp(st, -1, 1);
    this.steerVel = clamp((st - this.steer) / dt, -12, 12) * 0.5;
    this.steer = st;
    this.debug.tilt = tiltTerm; this.debug.shift = shiftTerm;

    // El centro se reajusta muy despacio si el jugador se desplaza sin querer (solo cerca del centro)
    if (Math.abs(st) < 0.12) {
      const k = Math.min(1, dt / 8);
      c.sx += (f.sx - c.sx) * k; c.tilt += (f.tilt - c.tilt) * k;
      if (f.hips && c.lean != null) c.lean += (f.hips.lean - c.lean) * k;
    }

    // ---- agacharse: bajan las caderas (rodillas dobladas) y los hombros
    const drop = (f.sy - c.sy) / sw;                         // > 0: hombros más bajos
    let tuckRaw;
    const shoulderTerm = clamp((drop - 0.3) / 0.6, 0, 1);
    if (this.seated) tuckRaw = clamp((drop - 0.25) / 0.5, 0, 1);
    else if (f.hips && c.hy != null) {
      const hipDrop = (f.hips.hy - c.hy) / sw;
      const hipTerm = clamp((hipDrop - 0.12) / 0.3, 0, 1);
      const kneeTerm = f.knee != null && c.knee != null ? clamp((c.knee - f.knee - 15) / 35, 0, 1) : 0;
      tuckRaw = Math.max(clamp(0.75 * hipTerm + 0.45 * shoulderTerm, 0, 1), kneeTerm);
      this.debug.hipDrop = hipDrop;
    } else tuckRaw = shoulderTerm;
    this.tuck = clamp(this.fTuck.filter(tuckRaw, t), 0, 1);
    this.debug.drop = drop;

    // ---- salto
    let vy = 0, hvy = 0;
    if (this.last) {
      vy = -(f.sy - this.last.sy) / dt / sw;                 // anchos de hombro por segundo, hacia arriba
      if (f.hips && this.last.hips) hvy = -(f.hips.hy - this.last.hips.hy) / dt / sw;
    }
    if (this.seated) {
      // sentado: se "salta" levantando los dos brazos por encima de la cabeza
      if (f.armsUp && !this.armsWereUp && t >= this.cool) { this.jumps++; this.cool = t + 0.6; }
      this.armsWereUp = f.armsUp;
    } else {
      const height = -drop;
      const thr = Math.max(1.6, this.noise * 3.5);           // el umbral se adapta a lo que "tiembla" cada persona
      const hipsUp = !(f.hips && c.hy != null) || (hvy > thr * 0.6 && (c.hy - f.hips.hy) / sw > 0.08);
      if (vy > thr && height > 0.22 && hipsUp && t >= this.cool) {
        this.jumps++;
        this.cool = t + 0.6;
      } else if (Math.abs(drop) < 0.3) this.noise += (Math.abs(vy) - this.noise) * Math.min(1, dt / 1.5);
    }
    this.debug.vy = vy;

    // La altura normal se adapta despacio (si el jugador se acerca o se aleja un poco)
    if (Math.abs(drop) < 0.2 && Math.abs(vy) < 0.6) {
      const k = Math.min(1, dt / 5);
      c.sy += (f.sy - c.sy) * k;
      if (f.hips && c.hy != null) c.hy += (f.hips.hy - c.hy) * k;
    }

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
      const withKnee = s.filter(x => x.knee != null);
      const hipsOk = withHips.length > s.length / 2;
      this.calib = {
        sx: avg('sx'), sy: avg('sy'), sw: avg('sw'), tilt: avg('tilt'),
        lean: hipsOk ? withHips.reduce((a, x) => a + x.hips.lean, 0) / withHips.length : null,
        hy: hipsOk ? withHips.reduce((a, x) => a + x.hips.hy, 0) / withHips.length : null,
        knee: withKnee.length > s.length / 2 ? withKnee.reduce((a, x) => a + x.knee, 0) / withKnee.length : null,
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
    let [p, q] = items.sort((a, b) => b.w - a.w).slice(0, 2).sort((a, b) => b.x - a.x);
    // Si ya sabemos dónde estaba cada uno, se mantiene la identidad aunque se acerquen o se crucen un
    // momento (se elige el reparto que menos los mueve). Si no, el de la izquierda de la pantalla es J1.
    if (last[0] != null && last[1] != null) {
      const keep = Math.abs(p.x - last[0]) + Math.abs(q.x - last[1]);
      const swap = Math.abs(q.x - last[0]) + Math.abs(p.x - last[1]);
      if (swap < keep) [p, q] = [q, p];
    }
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
