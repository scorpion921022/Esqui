// Modelos low-poly hechos con geometría básica de Three.js (sin archivos externos).
// Cada objeto del escenario es UNA geometría con colores por vértice: pocas llamadas de dibujo,
// bueno para teléfonos modestos.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const flatMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

function part(geo, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  geo.deleteAttribute('uv');
  geo.scale(sx, sy, sz);
  if (rx) geo.rotateX(rx);
  if (ry) geo.rotateY(ry);
  if (rz) geo.rotateZ(rz);
  geo.translate(x, y, z);
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}
const merge = parts => { const g = mergeGeometries(parts); g.computeBoundingSphere(); return g; };

const PINE = 0x1f5d3a, PINE2 = 0x2a7448, SNOW = 0xf4f8ff, BARK = 0x6b4426, ROCK = 0x7b8494;

export const geos = {};

geos.tree = merge([
  part(new THREE.CylinderGeometry(0.16, 0.22, 0.9, 6), BARK, { y: 0.45 }),
  part(new THREE.ConeGeometry(1.25, 1.7, 7), PINE, { y: 1.5 }),
  part(new THREE.ConeGeometry(1.25, 0.35, 7), SNOW, { y: 0.95 + 0.05, sx: 1.02, sz: 1.02 }),
  part(new THREE.ConeGeometry(0.95, 1.4, 7), PINE2, { y: 2.35, ry: 0.4 }),
  part(new THREE.ConeGeometry(0.62, 1.1, 7), PINE, { y: 3.1 }),
  part(new THREE.ConeGeometry(0.3, 0.5, 7), SNOW, { y: 3.5 }),
]);

geos.rock = merge([
  part(new THREE.DodecahedronGeometry(0.85, 0), ROCK, { y: 0.32, sx: 1.25, sy: 0.7, sz: 1.0, ry: 0.5 }),
  part(new THREE.DodecahedronGeometry(0.62, 0), SNOW, { y: 0.62, sx: 1.15, sy: 0.35, sz: 0.9, ry: 0.9 }),
  part(new THREE.DodecahedronGeometry(0.45, 0), 0x6a7282, { x: 0.8, y: 0.15, sy: 0.6, rz: 0.3 }),
]);

geos.log = merge([
  part(new THREE.CylinderGeometry(0.36, 0.36, 5, 8), BARK, { y: 0.36, rz: Math.PI / 2 }),
  part(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 8), 0xc89a62, { x: 2.51, y: 0.36, rz: Math.PI / 2 }),
  part(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 8), 0xc89a62, { x: -2.51, y: 0.36, rz: Math.PI / 2 }),
  part(new THREE.BoxGeometry(4.6, 0.12, 0.42), SNOW, { y: 0.72 }),
]);

geos.snowman = merge([
  part(new THREE.IcosahedronGeometry(0.72, 1), SNOW, { y: 0.62 }),
  part(new THREE.IcosahedronGeometry(0.52, 1), SNOW, { y: 1.55 }),
  part(new THREE.IcosahedronGeometry(0.38, 1), SNOW, { y: 2.25 }),
  part(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 10), 0xd23b3b, { y: 1.93 }),
  part(new THREE.BoxGeometry(0.16, 0.5, 0.06), 0xd23b3b, { x: 0.2, y: 1.7, z: 0.42, rz: 0.2 }),
  part(new THREE.ConeGeometry(0.07, 0.4, 6), 0xff8a1f, { y: 2.25, z: 0.5, rx: Math.PI / 2 }),
  part(new THREE.BoxGeometry(0.07, 0.07, 0.04), 0x111111, { x: -0.13, y: 2.36, z: 0.34 }),
  part(new THREE.BoxGeometry(0.07, 0.07, 0.04), 0x111111, { x: 0.13, y: 2.36, z: 0.34 }),
  part(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 10), 0x1b1b22, { y: 2.56 }),
  part(new THREE.CylinderGeometry(0.21, 0.23, 0.38, 10), 0x1b1b22, { y: 2.78 }),
  part(new THREE.CylinderGeometry(0.03, 0.02, 0.9, 4), BARK, { x: 0.75, y: 1.7, rz: -1.0 }),
  part(new THREE.CylinderGeometry(0.03, 0.02, 0.9, 4), BARK, { x: -0.75, y: 1.7, rz: 1.0 }),
]);

// Rampa: sube hacia -z (hacia donde va el esquiador). Largo RAMP.L, ancho RAMP.W, alto RAMP.H.
export const RAMP = { L: 5, W: 4.2, H: 1.15 };
{
  const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(RAMP.L, 0), new THREE.Vector2(RAMP.L, RAMP.H)]);
  const ramp = new THREE.ExtrudeGeometry(shape, { depth: RAMP.W, bevelEnabled: false });
  ramp.rotateY(Math.PI / 2);
  ramp.translate(-RAMP.W / 2, 0, RAMP.L / 2);
  const ang = Math.atan2(RAMP.H, RAMP.L);
  const stripe = (x) => part(new THREE.BoxGeometry(0.3, 0.03, Math.hypot(RAMP.L, RAMP.H)), 0xff6a2b, { x, y: RAMP.H / 2 + 0.02, rx: ang });
  geos.ramp = merge([part(ramp, 0xbfe3ff), stripe(-RAMP.W / 2 + 0.25), stripe(RAMP.W / 2 - 0.25), stripe(0)]);
}

// Puerta de slalom: dos banderas separadas 2*hw
export function gateGeo(hw, color) {
  const flag = x => [
    part(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), 0xffffff, { x, y: 1.1 }),
    part(new THREE.BoxGeometry(0.9, 0.62, 0.04), color, { x: x + Math.sign(-x) * 0.45, y: 1.85 }),
  ];
  return merge([...flag(-hw), ...flag(hw)]);
}

export const coinGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.12, 18).rotateX(Math.PI / 2);
export const coinMat = new THREE.MeshLambertMaterial({ color: 0xffc928, emissive: 0x6a4200 });
export const coinEdge = new THREE.TorusGeometry(0.5, 0.06, 6, 18);

// Poste naranja del borde de la pista
geos.pole = merge([
  part(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 5), 0xff6a2b, { y: 0.7 }),
  part(new THREE.CylinderGeometry(0.075, 0.075, 0.25, 5), 0x222222, { y: 1.2 }),
]);

// ------------------------------------------------------------------ esquiador
// Personaje propio: casco amarillo, chaqueta turquesa, pantalón azul marino, esquís rojos.
export function makeSkier() {
  const M = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
  const jacket = M(0x18b3a6), pants = M(0x1d2b5a), skin = M(0xf1c09a), helmet = M(0xffd21f), dark = M(0x15181f), ski = M(0xe23a3a), glove = M(0x222a3a), pole = M(0xb8c2cc);
  const root = new THREE.Group();          // en los pies; se mueve, inclina y gira
  const body = new THREE.Group();          // todo salvo los esquís (para dar volteretas)
  root.add(body);

  const skis = new THREE.Group();
  for (const s of [-1, 1]) {
    const k = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.05, 1.9), ski);
    k.position.set(s * 0.17, 0.03, -0.1);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.05, 0.25), ski);
    tip.position.set(0, 0.06, -0.98); tip.rotation.x = 0.45;
    k.add(tip);
    skis.add(k);
  }
  root.add(skis);

  const legs = [];
  const L = 0.46;
  for (const s of [-1, 1]) {
    const ankle = new THREE.Group(); ankle.position.set(s * 0.17, 0.12, 0);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.2, 0.3), dark); boot.position.y = -0.02;
    ankle.add(boot);
    const shin = new THREE.Mesh(new THREE.BoxGeometry(0.15, L, 0.16), pants); shin.position.y = L / 2;
    ankle.add(shin);
    const knee = new THREE.Group(); knee.position.y = L; ankle.add(knee);
    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.17, L, 0.19), pants); thigh.position.y = L / 2;
    knee.add(thigh);
    body.add(ankle);
    legs.push({ ankle, knee });
  }
  const hip = new THREE.Group(); body.add(hip);
  const torso = new THREE.Group(); hip.add(torso);
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.55, 0.28), jacket); chest.position.y = 0.3; torso.add(chest);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.08, 0.29), M(0xffffff)); stripe.position.y = 0.36; torso.add(stripe);
  const neck = new THREE.Group(); neck.position.y = 0.6; torso.add(neck);
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 1), skin); head.position.y = 0.14; neck.add(head);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.175, 10, 6, 0, Math.PI * 2, 0, Math.PI / 1.9), helmet); helm.position.y = 0.17; neck.add(helm);
  const goggles = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.06), M(0xff7a1a)); goggles.position.set(0, 0.17, -0.14); neck.add(goggles);
  const lens = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.02), M(0x2a3550)); lens.position.set(0, 0.17, -0.175); neck.add(lens);

  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 0.29, 0.52, 0); torso.add(sh);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.13), jacket); upper.position.y = -0.17; sh.add(upper);
    const el = new THREE.Group(); el.position.y = -0.34; sh.add(el);
    const fore = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.3, 0.12), jacket); fore.position.y = -0.15; el.add(fore);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.12), glove); hand.position.y = -0.33; el.add(hand);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.15, 5), pole);
    p.position.set(0, -0.62, 0.42); p.rotation.x = -0.85; el.add(p);
    arms.push({ sh, el, s });
  }

  // Sombra simple bajo el esquiador
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.75, 16), new THREE.MeshBasicMaterial({ color: 0x5577aa, transparent: true, opacity: 0.28, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(0.8, 1.6, 1);

  let t = 0;
  function pose({ steer = 0, tuck = 0, air = 0, dt = 0.016 }) {
    t += dt;
    const bend = 0.32 + tuck * 0.75 + air * 0.25;   // flexión de rodillas
    for (const { ankle, knee } of legs) { ankle.rotation.x = -bend; knee.rotation.x = 2 * bend; }
    hip.position.set(0, 0.12 + 2 * L * Math.cos(bend), 0);
    const lean = 0.25 + tuck * 0.75;
    hip.rotation.x = -lean;                          // torso hacia delante
    neck.rotation.x = lean * 0.75;                   // la cabeza mira al frente
    for (const { sh, el, s } of arms) {
      // brazos hacia delante; agachado, las manos delante de las rodillas
      sh.rotation.x = 0.35 + tuck * 0.45 + Math.sin(t * 3 + s) * 0.04 * (1 - tuck);
      sh.rotation.z = s * (0.3 - tuck * 0.12) + s * 0.5 * air;
      el.rotation.x = 0.5 + tuck * 0.3;
    }
    // separar un poco los esquís al girar, como cantear
    skis.children[0].position.x = -0.17 - Math.abs(steer) * 0.05;
    skis.children[1].position.x = 0.17 + Math.abs(steer) * 0.05;
  }
  pose({});
  return { root, body, shadow, pose };
}
