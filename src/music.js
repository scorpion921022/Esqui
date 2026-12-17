// Música generada en el navegador con Web Audio (sin archivos). Un secuenciador de 16 pasos por
// compás que suma capas según la intensidad (0 = menú/calma … 5 = a tope):
//   0: acordes suaves      1: + bombo y bajo       2: + caja y charles
//   3: + arpegio           4: + melodía            5: + todo abierto y más rápido (potenciador)
// Los cambios de intensidad entran al empezar el compás siguiente, para que suene musical.

const A = 440;
const midi = n => A * Math.pow(2, (n - 69) / 12);
// La menor: Am – F – C – G (raíces MIDI y notas del acorde)
const PROG = [
  { root: 45, notes: [57, 60, 64] },   // Am
  { root: 41, notes: [57, 60, 65] },   // F
  { root: 48, notes: [55, 60, 64] },   // C
  { root: 43, notes: [55, 59, 62] },   // G
];
const PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76];

export class Music {
  constructor() {
    this.ctx = null;
    this.vol = Number(localStorage.getItem('esqui.volMusic') ?? (localStorage.getItem('esqui.music') === '0' ? 0 : 1));
    if (!Number.isFinite(this.vol)) this.vol = 1;
    this.muted = this.vol <= 0;
    this.level = 0;        // intensidad sonando
    this.target = 0;       // intensidad pedida
    this.boost = 0;        // +1 mientras hay un potenciador fuerte
    this.duck = 1;
    this.step = 0;
    this.bar = 0;
    this.timer = null;
    this.motif = this.makeMotif();
  }

  attach(ctx, noise) {
    if (this.ctx) return;
    this.ctx = ctx; this.noise = noise;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16; this.comp.ratio.value = 4;
    this.out = ctx.createGain();
    this.out.gain.value = 0.55 * this.vol;
    this.comp.connect(this.out).connect(ctx.destination);
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass'; this.filter.frequency.value = 1400; this.filter.Q.value = 0.5;
    this.filter.connect(this.comp);
    // eco sencillo para el arpegio y la melodía
    this.delay = ctx.createDelay(1); this.delay.delayTime.value = 0.27;
    const fb = ctx.createGain(); fb.gain.value = 0.28;
    const wet = ctx.createGain(); wet.gain.value = 0.25;
    this.delay.connect(fb).connect(this.delay); this.delay.connect(wet).connect(this.filter);
  }

  setVolume(v) {
    this.vol = v; this.muted = v <= 0;
    localStorage.setItem('esqui.volMusic', String(v));
    if (this.out) this.out.gain.setTargetAtTime(0.55 * v, this.ctx.currentTime, 0.1);
  }
  setMuted(m) { this.setVolume(m ? 0 : 1); }

  get bpm() { return 104 + Math.min(this.level, 5) * 6; }

  start() {
    if (!this.ctx || this.timer) return;
    this.next = this.ctx.currentTime + 0.08;
    this.timer = setInterval(() => this.schedule(), 25);
  }
  stop() { clearInterval(this.timer); this.timer = null; }

  setIntensity(level, boost = 0) { this.target = Math.max(0, Math.min(4, level)); this.boost = boost ? 1 : 0; }
  setDuck(v) { this.duck = v; }

  makeMotif() {
    // motivo de 16 pasos sobre la pentatónica; se repite con pequeñas variaciones
    const m = [];
    let i = 3;
    for (let s = 0; s < 16; s++) {
      if (s % 2 === 1 && Math.random() < 0.5) { m.push(null); continue; }
      if (Math.random() < 0.25) { m.push(null); continue; }
      i = Math.max(0, Math.min(PENTA.length - 1, i + Math.floor(Math.random() * 5) - 2));
      m.push(PENTA[i]);
    }
    return m;
  }

  schedule() {
    const ctx = this.ctx;
    while (this.next < ctx.currentTime + 0.12) {
      if (this.step % 16 === 0) {
        const want = Math.min(5, this.target + this.boost);
        this.level = want;
        if (this.bar % 8 === 0 && this.bar > 0) this.motif = this.makeMotif();
        const open = [900, 1500, 2600, 4200, 7000, 12000][this.level];
        this.filter.frequency.setTargetAtTime(open * (this.duck < 1 ? 0.35 : 1), this.next, 0.3);
      }
      this.play(this.step % 16, this.next);
      this.next += 60 / this.bpm / 4;
      this.step++;
      if (this.step % 16 === 0) this.bar++;
    }
  }

  play(s, t) {
    const L = this.level, chord = PROG[this.bar % 4], v = this.duck;
    if (s === 0) this.pad(chord.notes, t, 60 / this.bpm * 4, v);
    if (L >= 1) {
      if (s === 0 || s === 8 || (L >= 2 && (s === 4 || s === 12))) this.kick(t, v);
      if (s % 2 === 0) this.bass(midi(chord.root + (s % 8 === 6 ? 12 : 0)), t, v);
    }
    if (L >= 2) {
      if (s === 4 || s === 12) this.snare(t, v);
      if (s % 2 === 0 || L >= 3) this.hat(t, s % 4 === 2 ? 0.07 : 0.035, v);
    }
    if (L >= 3) {
      const n = chord.notes[s % 3] + 12 + (s % 8 >= 6 ? 12 : 0);
      this.pluck(midi(n), t, 0.05 * v, 'square');
    }
    if (L >= 4) {
      const n = this.motif[s];
      if (n) this.pluck(midi(n + 12), t, 0.09 * v, 'sawtooth', 0.22);
    }
    if (L >= 5 && s % 4 === 0) this.pluck(midi(chord.notes[0] + 24), t, 0.04 * v, 'triangle', 0.4);
  }

  // ---- instrumentos
  env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  pad(notes, t, dur, v) {
    const ctx = this.ctx;
    for (const n of notes) {
      for (const det of [-7, 7]) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = midi(n - 12); o.detune.value = det;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.022 * v, t + 0.4);
        g.gain.setValueAtTime(0.022 * v, t + dur - 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.2);
        o.connect(g).connect(this.filter); o.start(t); o.stop(t + dur + 0.25);
      }
    }
  }

  kick(t, v) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    this.env(g, t, 0.003, 0.55 * v, 0.22);
    o.connect(g).connect(this.comp); o.start(t); o.stop(t + 0.3);
  }

  bass(f, t, v) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = f;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(220, t + 0.15);
    this.env(g, t, 0.005, 0.16 * v, 0.17);
    o.connect(lp).connect(g).connect(this.comp); o.start(t); o.stop(t + 0.25);
  }

  noiseHit(t, type, freq, peak, dur, dest) {
    const ctx = this.ctx, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = this.noise; f.type = type; f.frequency.value = freq;
    this.env(g, t, 0.002, peak, dur);
    src.connect(f).connect(g).connect(dest); src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
  }
  snare(t, v) {
    this.noiseHit(t, 'bandpass', 1800, 0.22 * v, 0.16, this.comp);
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.value = 190; this.env(g, t, 0.002, 0.1 * v, 0.08);
    o.connect(g).connect(this.comp); o.start(t); o.stop(t + 0.12);
  }
  hat(t, peak, v) { this.noiseHit(t, 'highpass', 7500, peak * v, 0.04, this.comp); }

  pluck(f, t, peak, type, len = 0.14) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    this.env(g, t, 0.004, peak, len);
    o.connect(g); g.connect(this.filter); g.connect(this.delay);
    o.start(t); o.stop(t + len + 0.05);
  }
}
