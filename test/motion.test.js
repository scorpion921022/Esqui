// Pruebas del detector de movimientos con posturas sintéticas (sin cámara).
import test from 'node:test';
import assert from 'node:assert/strict';
import { MotionController } from '../src/motion.js';

const ASPECT = 4 / 3;
// Persona de frente a la cámara. lean: rad (+ = a su derecha), shift: en x de imagen,
// drop: cuánto bajan los hombros (en alto de imagen). Imagen sin espejo: su derecha queda a la izquierda.
function pose({ lean = 0, tilt = 0, shift = 0, drop = 0, hips = true } = {}) {
  const lm = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0.2 }));
  const hx = 0.5 + shift, hy = 0.75 + drop * 0.3;
  const torso = 0.28;
  // hombros: desplazados hacia la derecha del jugador (x menor) al inclinarse a la derecha
  const sx = hx - Math.sin(lean) * torso / ASPECT, sy = hy - Math.cos(lean) * torso + drop * 0.7;
  const half = 0.11 / ASPECT; // medio ancho de hombros
  lm[11] = { x: sx + half * Math.cos(tilt), y: sy - 0.11 * Math.sin(tilt), visibility: 0.99 }; // hombro izq. (derecha de la imagen)
  lm[12] = { x: sx - half * Math.cos(tilt), y: sy + 0.11 * Math.sin(tilt), visibility: 0.99 };
  lm[23] = { x: hx + half * 0.7, y: hy, visibility: hips ? 0.99 : 0.1 };
  lm[24] = { x: hx - half * 0.7, y: hy, visibility: hips ? 0.99 : 0.1 };
  return lm;
}

function calibrated() {
  const m = new MotionController();
  let t = 0;
  for (let i = 0; i < 40 && !m.calibrated; i++) { t += 0.05; m.update(pose(), ASPECT, t); }
  assert.ok(m.calibrated, 'debe calibrar con la persona quieta');
  return { m, t };
}

function hold(m, t, p, secs = 0.6) {
  for (let s = 0; s < secs; s += 0.05) { t += 0.05; m.update(pose(p), ASPECT, t); }
  return t;
}

test('calibra solo si la persona está quieta', () => {
  const m = new MotionController();
  let t = 0;
  for (let i = 0; i < 40; i++) { t += 0.05; m.update(pose({ shift: (i % 2) * 0.1 }), ASPECT, t); }
  assert.equal(m.calibrated, false);
  calibrated();
});

test('de pie y quieto: sin giro, sin agacharse, sin salto', () => {
  const { m, t } = calibrated();
  hold(m, t, {}, 2);
  assert.ok(Math.abs(m.steer) < 0.05, `steer=${m.steer}`);
  assert.ok(m.tuck < 0.05);
  assert.equal(m.jumps, 0);
});

test('inclinarse a la derecha gira a la derecha, y a la izquierda a la izquierda', () => {
  let { m, t } = calibrated();
  t = hold(m, t, { lean: 0.26, tilt: 0.12 });
  assert.ok(m.steer > 0.8, `derecha steer=${m.steer}`);
  t = hold(m, t, { lean: -0.26, tilt: -0.12 });
  assert.ok(m.steer < -0.8, `izquierda steer=${m.steer}`);
  t = hold(m, t, { lean: 0.07 });
  assert.ok(Math.abs(m.steer) < 0.35, `inclinación leve steer=${m.steer}`);
});

test('sin caderas visibles se gira con los hombros y el desplazamiento', () => {
  let { m, t } = (() => {
    const m = new MotionController(); let t = 0;
    for (let i = 0; i < 40 && !m.calibrated; i++) { t += 0.05; m.update(pose({ hips: false }), ASPECT, t); }
    return { m, t };
  })();
  assert.ok(m.calibrated);
  t = hold(m, t, { hips: false, tilt: 0.3, shift: -0.08 });
  assert.ok(m.steer > 0.7, `steer=${m.steer}`);
});

test('agacharse activa la posición de velocidad', () => {
  let { m, t } = calibrated();
  t = hold(m, t, { drop: 0.25 });
  assert.ok(m.tuck > 0.7, `tuck=${m.tuck}`);
  assert.equal(m.jumps, 0, 'agacharse no es saltar');
  t = hold(m, t, {}, 1);
  assert.ok(m.tuck < 0.1);
  assert.equal(m.jumps, 0, 'levantarse de agachado no es saltar');
});

test('un salto se detecta una sola vez', () => {
  let { m, t } = calibrated();
  t = hold(m, t, {}, 0.6); // tras calibrar hay medio segundo sin saltos
  const seq = [0, -0.04, -0.1, -0.15, -0.15, -0.1, -0.04, 0, 0, 0];
  for (const d of seq) { t += 0.05; m.update(pose({ drop: d }), ASPECT, t); }
  assert.equal(m.jumps, 1);
  t = hold(m, t, {}, 1);
  for (const d of seq) { t += 0.05; m.update(pose({ drop: d }), ASPECT, t); }
  assert.equal(m.jumps, 2);
});
