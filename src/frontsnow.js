// Copos grandes y desenfocados delante de la portada y el menú: dan profundidad a la nieve 3D.
// Canvas 2D ligero (unos 90 copos), con paralaje al mover el ratón y viento según el clima.
export class FrontSnow {
  constructor(canvas) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.flakes = [];
    this.px = 0; this.py = 0; this.tx = 0; this.ty = 0;
    this.wind = 0; this.amount = 1; this.on = true;
    this.sprite = this.makeSprite();
    addEventListener('resize', () => this.resize());
    addEventListener('pointermove', e => { this.tx = e.clientX / innerWidth - 0.5; this.ty = e.clientY / innerHeight - 0.5; });
    this.resize();
    for (let i = 0; i < 90; i++) this.flakes.push(this.spawn(true));
  }
  makeSprite() {
    const s = document.createElement('canvas'); s.width = s.height = 64;
    const g = s.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return s;
  }
  resize() {
    const r = Math.min(devicePixelRatio || 1, 1.5);
    this.w = innerWidth; this.h = innerHeight;
    this.c.width = Math.round(this.w * r); this.c.height = Math.round(this.h * r);
    this.ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  spawn(anywhere) {
    const z = Math.random();                 // 0 = lejos (pequeño, nítido), 1 = cerca (grande, desenfocado)
    return { x: Math.random() * this.w, y: anywhere ? Math.random() * this.h : -40, z, r: 2 + z * z * 22, vy: 25 + z * 70, ph: Math.random() * 6.28, sw: 0.4 + Math.random() };
  }
  update(dt, t) {
    if (!this.on) return;
    this.px += (this.tx - this.px) * Math.min(1, dt * 3); this.py += (this.ty - this.py) * Math.min(1, dt * 3);
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);
    const n = Math.round(this.flakes.length * this.amount);
    for (let i = 0; i < n; i++) {
      const f = this.flakes[i];
      f.y += f.vy * dt;
      f.x += (Math.sin(t * f.sw + f.ph) * 18 + this.wind * (40 + f.z * 160)) * dt;
      if (f.y > h + 40 || f.x < -60 || f.x > w + 60) { Object.assign(f, this.spawn(false)); if (this.wind > 0.3) { f.x = -30; f.y = Math.random() * h; } else if (this.wind < -0.3) { f.x = w + 30; f.y = Math.random() * h; } }
      const x = f.x - this.px * f.z * 80, y = f.y - this.py * f.z * 50;
      ctx.globalAlpha = 0.35 + 0.5 * (1 - f.z * 0.6);
      ctx.drawImage(this.sprite, x - f.r, y - f.r, f.r * 2, f.r * 2);
    }
    ctx.globalAlpha = 1;
  }
  clear() { this.ctx.clearRect(0, 0, this.w, this.h); }
}
