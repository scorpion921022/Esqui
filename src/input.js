// Control sin cámara: teclado y pantalla táctil (para probar o jugar sin webcam).
export class ManualInput {
  constructor(el) {
    this.keys = new Set();
    this.jumpQueued = false;
    this.touchSteer = 0; this.touchTuck = 0;
    this.steer = 0;
    const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'tuck', KeyS: 'tuck', Space: 'jump', ArrowUp: 'jump', KeyW: 'jump' };
    addEventListener('keydown', e => {
      const k = map[e.code];
      if (!k) return;
      if (e.target.tagName === 'INPUT') return;
      e.preventDefault();
      if (k === 'jump' && !e.repeat) this.jumpQueued = true;
      this.keys.add(k);
    });
    addEventListener('keyup', e => { const k = map[e.code]; if (k) this.keys.delete(k); });
    addEventListener('blur', () => this.keys.clear());

    // Táctil: arrastrar a izquierda/derecha para girar, deslizar hacia arriba para saltar,
    // un segundo dedo para agacharse.
    const touches = new Map();
    el.addEventListener('touchstart', e => {
      for (const t of e.changedTouches) touches.set(t.identifier, { x0: t.clientX, y0: t.clientY, t0: performance.now(), x: t.clientX, y: t.clientY });
      this.touchTuck = touches.size >= 2 ? 1 : 0;
      this.updateTouch(touches);
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      for (const t of e.changedTouches) { const s = touches.get(t.identifier); if (s) { s.x = t.clientX; s.y = t.clientY; } }
      this.updateTouch(touches);
    }, { passive: true });
    const end = e => {
      for (const t of e.changedTouches) {
        const s = touches.get(t.identifier);
        if (s && s.y0 - t.clientY > 40 && performance.now() - s.t0 < 450) this.jumpQueued = true;
        touches.delete(t.identifier);
      }
      this.touchTuck = touches.size >= 2 ? 1 : 0;
      this.updateTouch(touches);
    };
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
  }

  updateTouch(touches) {
    const first = touches.values().next().value;
    if (!first) { this.touchSteer = 0; return; }
    const w = innerWidth;
    // posición del dedo respecto al centro de la pantalla
    this.touchSteer = Math.max(-1, Math.min(1, (first.x - w / 2) / (w * 0.3)));
  }

  read(dt) {
    const target = (this.keys.has('right') ? 1 : 0) - (this.keys.has('left') ? 1 : 0);
    this.steer += (target - this.steer) * Math.min(1, dt * 7);
    const steer = Math.abs(this.touchSteer) > 0.05 ? this.touchSteer : this.steer;
    const jump = this.jumpQueued; this.jumpQueued = false;
    return { steer, tuck: Math.max(this.keys.has('tuck') ? 1 : 0, this.touchTuck), jump };
  }
}
