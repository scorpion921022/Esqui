// Sonidos sintetizados con Web Audio (sin archivos): viento, canteo, monedas, saltos y golpes.
export class Sfx {
  constructor() {
    this.ctx = null;
    this.vol = Number(localStorage.getItem('esqui.volSfx') ?? (localStorage.getItem('esqui.mute') === '1' ? 0 : 1));
    if (!Number.isFinite(this.vol)) this.vol = 1;
    this.muted = this.vol <= 0;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain();
      this.master.gain.value = 0.7 * this.vol;
      this.master.connect(ctx.destination);
      const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
      const loop = (type, freq, q) => {
        const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
        const g = ctx.createGain(); g.gain.value = 0;
        src.connect(f).connect(g).connect(this.master); src.start();
        return { f, g };
      };
      this.wind = loop('bandpass', 500, 0.6);
      this.carve = loop('highpass', 2500, 0.7);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setVolume(v) {
    this.vol = v; this.muted = v <= 0;
    localStorage.setItem('esqui.volSfx', String(v));
    if (this.master) this.master.gain.value = 0.7 * v;
  }
  setMuted(m) { this.setVolume(m ? 0 : 1); }

  // Ruido continuo según la velocidad y el giro
  ambient(speed, steer, grounded, on) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const s = on ? Math.min(1, speed / 35) : 0;
    this.wind.g.gain.setTargetAtTime(0.05 + s * 0.22, t, 0.2);
    this.wind.f.frequency.setTargetAtTime(350 + s * 900, t, 0.2);
    this.carve.g.gain.setTargetAtTime(on && grounded ? Math.abs(steer) * s * 0.25 : 0, t, 0.08);
  }

  tone(freq, dur, type = 'sine', vol = 0.3, slide = 0, delay = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }

  burst(dur, freq, vol = 0.4, type = 'lowpass') {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource(); src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(this.master); src.start(t, Math.random()); src.stop(t + dur);
  }

  coin() { this.tone(988, 0.08, 'square', 0.08); this.tone(1319, 0.18, 'square', 0.08, 0, 0.07); }
  gate(combo) { const b = 523 * Math.pow(1.06, Math.min(combo, 10)); [0, 4, 7].forEach((s, i) => this.tone(b * Math.pow(2, s / 12), 0.25, 'triangle', 0.15, 0, i * 0.06)); }
  miss() { this.tone(300, 0.25, 'sawtooth', 0.08, -120); }
  jump() { this.burst(0.25, 1800, 0.15, 'bandpass'); this.tone(320, 0.2, 'sine', 0.08, 300); }
  land() { this.burst(0.18, 900, 0.25); }
  ramp() { this.tone(440, 0.35, 'triangle', 0.12, 500); }
  crash() { this.burst(0.6, 400, 0.6); this.tone(120, 0.4, 'sine', 0.4, -70); }
  power() { [0, 4, 7, 12].forEach((s, i) => this.tone(660 * Math.pow(2, s / 12), 0.18, 'square', 0.07, 0, i * 0.05)); }
  shieldBreak() { this.burst(0.4, 3000, 0.3, 'highpass'); this.tone(900, 0.3, 'triangle', 0.15, -600); }
  rocket() { this.burst(1.2, 600, 0.35, 'lowpass'); this.tone(200, 1.0, 'sawtooth', 0.06, 400); }
  powerEnd() { this.tone(600, 0.25, 'triangle', 0.1, -300); }
  levelUp() { [0, 7, 12].forEach((s, i) => this.tone(523 * Math.pow(2, s / 12), 0.2, 'triangle', 0.08, 0, i * 0.08)); }
  fanfare() { [0, 4, 7, 12, 7, 12].forEach((s, i) => this.tone(523 * Math.pow(2, s / 12), i === 5 ? 0.6 : 0.16, 'square', 0.09, 0, i * 0.11)); }
  boost() { this.burst(0.7, 1400, 0.35, 'bandpass'); this.tone(300, 0.6, 'sawtooth', 0.07, 900); }
  whoosh() { this.burst(0.22, 2200, 0.18, 'bandpass'); }
  trick() { [0, 4, 7, 11, 14].forEach((s, i) => this.tone(659 * Math.pow(2, s / 12), 0.14, 'triangle', 0.1, 0, i * 0.05)); }
  overtake() { this.tone(523, 0.12, 'square', 0.08); this.tone(784, 0.25, 'square', 0.08, 0, 0.1); }
  go() { this.tone(880, 0.5, 'square', 0.12); this.tone(1320, 0.5, 'triangle', 0.1); this.burst(0.5, 1800, 0.25, 'bandpass'); }
  beep(hi) { this.tone(hi ? 880 : 440, hi ? 0.4 : 0.15, 'sine', 0.2); }
}
