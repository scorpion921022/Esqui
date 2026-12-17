// Control sin cámara: teclado y pantalla táctil.
// Esquemas: 'all' (1 jugador: flechas o WASD + táctil), 'wasd' (jugador 1), 'arrows' (jugador 2).
const KEYS = {
  wasd: { KeyA: 'left', KeyD: 'right', KeyS: 'tuck', KeyW: 'jump', Space: 'jump' },
  arrows: { ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'tuck', ArrowUp: 'jump', Enter: 'jump', ShiftRight: 'jump' },
};

export class ManualInput {
  constructor(el) {
    this.down = { wasd: new Set(), arrows: new Set() };
    this.jumpQ = { wasd: false, arrows: false };
    this.steer = { wasd: 0, arrows: 0, all: 0 };
    this.touchSteer = 0; this.touchTuck = 0; this.touchJump = false;
    addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT') return;
      for (const s of ['wasd', 'arrows']) {
        const k = KEYS[s][e.code];
        if (!k) continue;
        e.preventDefault();
        if (k === 'jump' && !e.repeat) this.jumpQ[s] = true;
        this.down[s].add(k);
      }
    });
    addEventListener('keyup', e => { for (const s of ['wasd', 'arrows']) { const k = KEYS[s][e.code]; if (k) this.down[s].delete(k); } });
    addEventListener('blur', () => { this.down.wasd.clear(); this.down.arrows.clear(); });

    // Táctil (1 jugador): arrastrar a los lados para girar, deslizar hacia arriba para saltar,
    // un segundo dedo para agacharse.
    const touches = new Map();
    el.addEventListener('touchstart', e => {
      for (const t of e.changedTouches) touches.set(t.identifier, { y0: t.clientY, t0: performance.now(), x: t.clientX });
      this.touchTuck = touches.size >= 2 ? 1 : 0;
      this.updateTouch(touches);
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      for (const t of e.changedTouches) { const s = touches.get(t.identifier); if (s) s.x = t.clientX; }
      this.updateTouch(touches);
    }, { passive: true });
    const end = e => {
      for (const t of e.changedTouches) {
        const s = touches.get(t.identifier);
        if (s && s.y0 - t.clientY > 40 && performance.now() - s.t0 < 450) this.touchJump = true;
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
    this.touchSteer = first ? Math.max(-1, Math.min(1, (first.x - innerWidth / 2) / (innerWidth * 0.3))) : 0;
  }

  // Llamar una vez por cuadro y esquema
  read(dt, scheme = 'all') {
    const sets = scheme === 'all' ? [this.down.wasd, this.down.arrows] : [this.down[scheme]];
    const has = k => sets.some(s => s.has(k));
    const target = (has('right') ? 1 : 0) - (has('left') ? 1 : 0);
    this.steer[scheme] += (target - this.steer[scheme]) * Math.min(1, dt * 7);
    let steer = this.steer[scheme], tuck = has('tuck') ? 1 : 0, jump;
    if (scheme === 'all') {
      jump = this.jumpQ.wasd || this.jumpQ.arrows || this.touchJump;
      this.jumpQ.wasd = this.jumpQ.arrows = this.touchJump = false;
      if (Math.abs(this.touchSteer) > 0.05) steer = this.touchSteer;
      tuck = Math.max(tuck, this.touchTuck);
    } else {
      jump = this.jumpQ[scheme];
      this.jumpQ[scheme] = false;
    }
    return { steer, tuck, jump };
  }
}
