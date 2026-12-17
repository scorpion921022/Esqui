// Pruebas del reparto de personas entre jugadores (2 jugadores con la misma cámara).
import test from 'node:test';
import assert from 'node:assert/strict';
import { assignBodies } from '../src/motion.js';

const body = (x, w = 0.12) => {
  const lm = Array.from({ length: 33 }, () => ({ x, y: 0.5, visibility: 0.9 }));
  lm[11] = { x: x + w / 2, y: 0.4, visibility: 0.99 };
  lm[12] = { x: x - w / 2, y: 0.4, visibility: 0.99 };
  lm.tag = x;
  return lm;
};

test('dos personas: la de la izquierda de la pantalla (x mayor en la imagen) es el jugador 1', () => {
  const last = [null, null];
  const out = assignBodies([body(0.3), body(0.7)], 2, last);
  assert.equal(out[0].tag, 0.7);
  assert.equal(out[1].tag, 0.3);
});

test('si solo se ve a una persona, se asigna al jugador más cercano a su última posición', () => {
  const last = [null, null];
  assignBodies([body(0.3), body(0.7)], 2, last);
  let out = assignBodies([body(0.32)], 2, last);
  assert.equal(out[0], null);
  assert.equal(out[1].tag, 0.32);
  out = assignBodies([body(0.66)], 2, last);
  assert.equal(out[0].tag, 0.66);
  assert.equal(out[1], null);
});

test('con más de dos personas se eligen las dos más cercanas a la cámara', () => {
  const last = [null, null];
  const out = assignBodies([body(0.5, 0.04), body(0.25, 0.14), body(0.8, 0.13)], 2, last);
  assert.equal(out[0].tag, 0.8);
  assert.equal(out[1].tag, 0.25);
});

test('un jugador: se queda con la persona más cercana', () => {
  const out = assignBodies([body(0.2, 0.05), body(0.6, 0.15)], 1, [null, null]);
  assert.equal(out[0].tag, 0.6);
});

test('sin personas no se asigna a nadie', () => {
  assert.deepEqual(assignBodies([], 2, [null, null]), [null, null]);
});

test('al acercarse o cruzarse un momento, cada uno sigue siendo el mismo jugador', () => {
  const last = [null, null];
  assignBodies([body(0.3), body(0.7)], 2, last);         // J1 en x=0.7, J2 en x=0.3
  assignBodies([body(0.45), body(0.55)], 2, last);
  const out = assignBodies([body(0.52), body(0.49)], 2, last);  // se cruzan un poco
  assert.equal(out[0].tag, 0.52);
  assert.equal(out[1].tag, 0.49);
});
