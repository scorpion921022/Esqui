// Modelos low-poly hechos con geometría de Three.js (sin archivos externos).
// Los objetos del escenario son UNA geometría con colores por vértice: pocas llamadas de dibujo.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const flatMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

export function part(geo, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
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
export const merge = parts => { const g = mergeGeometries(parts); g.computeBoundingSphere(); return g; };

const PINE = 0x1f5d3a, PINE2 = 0x2a7448, SNOW = 0xf4f8ff, BARK = 0x6b4426, ROCK = 0x7b8494;

export const geos = {};

// Abeto con capas de nieve
geos.tree = merge([
  part(new THREE.CylinderGeometry(0.16, 0.22, 0.9, 6), BARK, { y: 0.45 }),
  part(new THREE.ConeGeometry(1.25, 1.7, 7), PINE, { y: 1.5 }),
  part(new THREE.ConeGeometry(1.27, 0.3, 7), SNOW, { y: 0.78 }),
  part(new THREE.ConeGeometry(0.95, 1.4, 7), PINE2, { y: 2.35, ry: 0.4 }),
  part(new THREE.ConeGeometry(0.97, 0.26, 7), SNOW, { y: 1.75, ry: 0.4 }),
  part(new THREE.ConeGeometry(0.62, 1.1, 7), PINE, { y: 3.1 }),
  part(new THREE.ConeGeometry(0.3, 0.5, 7), SNOW, { y: 3.5 }),
]);

// Pino redondeado (variante para el bosque)
geos.fir = merge([
  part(new THREE.CylinderGeometry(0.14, 0.2, 1.2, 5), BARK, { y: 0.6 }),
  part(new THREE.IcosahedronGeometry(1.05, 0), 0x245c45, { y: 1.7, sy: 1.25 }),
  part(new THREE.IcosahedronGeometry(0.75, 0), 0x2f6e52, { y: 2.75, sy: 1.2, ry: 0.6 }),
  part(new THREE.IcosahedronGeometry(0.55, 0), SNOW, { y: 3.25, sy: 0.6 }),
  part(new THREE.IcosahedronGeometry(0.7, 0), SNOW, { y: 2.2, sy: 0.35, sx: 1.2, sz: 1.2 }),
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
  part(new THREE.BoxGeometry(0.1, 0.5, 0.1), BARK, { x: 1.2, y: 0.85, rz: 0.4 }),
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
  part(new THREE.BoxGeometry(0.06, 0.06, 0.04), 0x111111, { y: 1.65, z: 0.5 }),
  part(new THREE.BoxGeometry(0.06, 0.06, 0.04), 0x111111, { y: 1.45, z: 0.52 }),
  part(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 10), 0x1b1b22, { y: 2.56 }),
  part(new THREE.CylinderGeometry(0.21, 0.23, 0.38, 10), 0x1b1b22, { y: 2.78 }),
  part(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 10), 0xd23b3b, { y: 2.64 }),
  part(new THREE.CylinderGeometry(0.03, 0.02, 0.9, 4), BARK, { x: 0.75, y: 1.7, rz: -1.0 }),
  part(new THREE.CylinderGeometry(0.03, 0.02, 0.9, 4), BARK, { x: -0.75, y: 1.7, rz: 1.0 }),
]);

// Rampa: sube hacia -z (hacia donde va el esquiador). Largo L, ancho W, alto H.
export const RAMP = { L: 5, W: 4.2, H: 1.15 };
{
  const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(RAMP.L, 0), new THREE.Vector2(RAMP.L, RAMP.H)]);
  const ramp = new THREE.ExtrudeGeometry(shape, { depth: RAMP.W, bevelEnabled: false });
  ramp.rotateY(Math.PI / 2);
  ramp.translate(-RAMP.W / 2, 0, RAMP.L / 2);
  const ang = Math.atan2(RAMP.H, RAMP.L);
  const stripe = x => part(new THREE.BoxGeometry(0.3, 0.03, Math.hypot(RAMP.L, RAMP.H)), 0xff6a2b, { x, y: RAMP.H / 2 + 0.02, rx: ang });
  geos.ramp = merge([part(ramp, 0xbfe3ff), stripe(-RAMP.W / 2 + 0.25), stripe(RAMP.W / 2 - 0.25), stripe(0)]);
}

// Puerta de slalom: dos banderas separadas 2*hw
export function gateGeo(hw, color) {
  const flag = x => [
    part(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), 0xffffff, { x, y: 1.1 }),
    part(new THREE.BoxGeometry(0.9, 0.62, 0.04), color, { x: x + Math.sign(-x) * 0.45, y: 1.85 }),
    part(new THREE.BoxGeometry(0.9, 0.1, 0.045), 0xffffff, { x: x + Math.sign(-x) * 0.45, y: 1.85 }),
  ];
  return merge([...flag(-hw), ...flag(hw)]);
}

// Moneda en una sola geometría (se dibujan todas juntas con InstancedMesh)
export const coinMerged = merge([
  part(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 20), 0xffc928, { rx: Math.PI / 2 }),
  part(new THREE.TorusGeometry(0.5, 0.06, 6, 20), 0xf0a800),
  part(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 5), 0xfff0a8, { rx: Math.PI / 2 }),
]);
export const coinInstMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x6a4200, flatShading: true });

// Arco de meta con bandera a cuadros
export function makeFinish(width) {
  const g = new THREE.Group();
  const c = document.createElement('canvas'); c.width = 512; c.height = 64;
  const x = c.getContext('2d');
  for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#fff'; x.fillRect(i * 16, j * 16, 16, 16); }
  x.fillStyle = 'rgba(255,106,43,0.95)'; x.fillRect(176, 6, 160, 52);
  x.fillStyle = '#fff'; x.font = '900 40px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('META', 256, 34);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(new THREE.BoxGeometry(width, 1.4, 0.15), [0, 0, 0, 0, 1, 1].map(k => k ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshLambertMaterial({ color: 0xff6a2b })));
  banner.position.y = 7.4;   // por encima de la cámara: no tapa la vista al pasar
  const poleM = new THREE.MeshLambertMaterial({ color: 0xff6a2b });
  for (const sx of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 8.2, 10), poleM);
    pole.position.set(sx * width / 2, 4.1, 0);
    g.add(pole);
  }
  const ct = document.createElement('canvas'); ct.width = 256; ct.height = 16;
  const y = ct.getContext('2d');
  for (let i = 0; i < 32; i++) for (let j = 0; j < 2; j++) { y.fillStyle = (i + j) % 2 ? '#111' : '#fff'; y.fillRect(i * 8, j * 8, 8, 8); }
  const lt = new THREE.CanvasTexture(ct); lt.colorSpace = THREE.SRGBColorSpace;
  const line = new THREE.Mesh(new THREE.PlaneGeometry(width, 1.2), new THREE.MeshBasicMaterial({ map: lt, polygonOffset: true, polygonOffsetFactor: -2 }));
  line.rotation.x = -Math.PI / 2; line.position.y = 0.02;
  g.add(banner, line);
  return g;
}

// Turbo: placa con flechas luminosas sobre la nieve (las flechas avanzan moviendo la textura)
export const BOOST = { W: 3.2, L: 6 };
export const boostTex = (() => {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, '#0b4fd6'); g.addColorStop(0.5, '#1fa8ff'); g.addColorStop(1, '#0b4fd6');
  x.fillStyle = g; x.fillRect(0, 0, 64, 128);
  x.fillStyle = '#ffd23a'; x.fillRect(0, 0, 5, 128); x.fillRect(59, 0, 5, 128);
  x.strokeStyle = '#fff'; x.lineWidth = 11; x.lineJoin = x.lineCap = 'round';
  for (const y0 of [18, 82]) { x.beginPath(); x.moveTo(12, y0 + 34); x.lineTo(32, y0 + 8); x.lineTo(52, y0 + 34); x.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 2); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
})();
export const boostGeo = new THREE.PlaneGeometry(BOOST.W, BOOST.L).rotateX(-Math.PI / 2).translate(0, 0.04, 0);
export const boostMat = new THREE.MeshBasicMaterial({ map: boostTex, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });

// Poste naranja del borde de la pista
geos.pole = merge([
  part(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 5), 0xff6a2b, { y: 0.7 }),
  part(new THREE.CylinderGeometry(0.075, 0.075, 0.25, 5), 0x222222, { y: 1.2 }),
]);

// ------------------------------------------------------------------ potenciadores
export const POWER = {
  magnet: { name: 'Imán', color: '#ff4d5e', time: 10 },
  rocket: { name: 'Cohete', color: '#ff8a1f', time: 6 },
  shield: { name: 'Escudo', color: '#3aa0ff', time: 20 },
  x2: { name: 'Puntos ×2', color: '#ffc928', time: 15 },
  jump: { name: 'Supersalto', color: '#4cdc6a', time: 12 },
};

// Dibuja el ícono de un potenciador en un canvas (se usa en 3D y en el marcador)
export function drawPowerIcon(type, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d');
  const s = size / 128;
  x.scale(s, s);
  x.lineCap = 'round'; x.lineJoin = 'round';
  const col = POWER[type].color;
  x.fillStyle = '#ffffff'; x.beginPath(); x.arc(64, 64, 58, 0, Math.PI * 2); x.fill();
  x.lineWidth = 7; x.strokeStyle = col; x.stroke();
  if (type === 'magnet') {
    x.lineWidth = 22; x.strokeStyle = col;
    x.beginPath(); x.arc(64, 60, 24, Math.PI, 0, true); x.stroke();
    x.beginPath(); x.moveTo(40, 60); x.lineTo(40, 40); x.moveTo(88, 60); x.lineTo(88, 40); x.stroke();
    x.strokeStyle = '#9aa6b6'; x.lineCap = 'butt';
    x.beginPath(); x.moveTo(40, 42); x.lineTo(40, 28); x.moveTo(88, 42); x.lineTo(88, 28); x.stroke();
  } else if (type === 'rocket') {
    x.save(); x.translate(64, 64); x.rotate(-Math.PI / 4);
    x.fillStyle = '#ffcf3a'; x.beginPath(); x.moveTo(-10, 30); x.lineTo(0, 52); x.lineTo(10, 30); x.fill();
    x.fillStyle = col; x.beginPath(); x.moveTo(0, -44); x.quadraticCurveTo(20, -20, 14, 30); x.lineTo(-14, 30); x.quadraticCurveTo(-20, -20, 0, -44); x.fill();
    x.fillStyle = '#d23b3b'; x.beginPath(); x.moveTo(-14, 10); x.lineTo(-28, 34); x.lineTo(-14, 30); x.fill(); x.beginPath(); x.moveTo(14, 10); x.lineTo(28, 34); x.lineTo(14, 30); x.fill();
    x.fillStyle = '#bfe8ff'; x.beginPath(); x.arc(0, -10, 8, 0, Math.PI * 2); x.fill();
    x.restore();
  } else if (type === 'shield') {
    x.fillStyle = col; x.beginPath(); x.moveTo(64, 22); x.lineTo(98, 34); x.quadraticCurveTo(98, 80, 64, 104); x.quadraticCurveTo(30, 80, 30, 34); x.closePath(); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(64, 36); x.lineTo(86, 44); x.quadraticCurveTo(86, 76, 64, 92); x.closePath(); x.fill();
  } else if (type === 'x2') {
    x.fillStyle = '#c98a00'; x.font = '900 58px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('×2', 64, 68);
  } else if (type === 'jump') {
    x.strokeStyle = col; x.lineWidth = 12;
    for (let i = 0; i < 3; i++) { const y = 86 - i * 22; x.beginPath(); x.moveTo(40, y); x.lineTo(64, y - 18); x.lineTo(88, y); x.stroke(); }
  }
  return c;
}

const iconCache = {};
export function powerIconURL(type) { return (iconCache[type] ||= drawPowerIcon(type, 64).toDataURL()); }

// Burbuja flotante con el ícono dentro
const bubbleGeo = new THREE.IcosahedronGeometry(0.85, 2);
const ringGeo = new THREE.TorusGeometry(0.95, 0.05, 6, 32);
export function makePowerUp(type) {
  const g = new THREE.Group();
  const color = new THREE.Color(POWER[type].color);
  const bubble = new THREE.Mesh(bubbleGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color }));
  const tex = new THREE.CanvasTexture(drawPowerIcon(type));
  tex.colorSpace = THREE.SRGBColorSpace;
  const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
  icon.scale.setScalar(1.2);
  g.add(bubble, ring, icon);
  g.userData = { ring, bubble };
  return g;
}

// Escudo visible alrededor del esquiador
export function makeShieldBubble() {
  const g = new THREE.Group();
  const geo = new THREE.IcosahedronGeometry(1.2, 1);
  const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x2f8cff, transparent: true, opacity: 0.12, depthWrite: false }));
  const wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x3aa0ff, wireframe: true, transparent: true, opacity: 0.75 }));
  g.add(fill, wire);
  g.position.y = 1.0;
  g.material = wire.material;          // para que el juego ajuste la opacidad al parpadear
  return g;
}

// ------------------------------------------------------------------ esquiador
// Personaje propio, con dos combinaciones de colores (jugador 1 y jugador 2).
// Trajes: los dos primeros son gratis; el resto se compran con las monedas que se van juntando
export const SKIN = [
  { id: 'turquesa', es: 'Turquesa', en: 'Teal', price: 0, jacket: 0x18b3a6, jacket2: 0x0e8a80, pants: 0x1d2b5a, helmet: 0xffd21f, ski: 0xe23a3a, scarf: 0xff6a2b, pack: 0xff6a2b, visor: 0xff7a1a },
  { id: 'morado', es: 'Morado', en: 'Purple', price: 0, jacket: 0x8a4dff, jacket2: 0x6a32d6, pants: 0x2a2a35, helmet: 0xff5aa5, ski: 0x2bb6ff, scarf: 0x4cdc6a, pack: 0x2bb6ff, visor: 0x3ad3ff },
  { id: 'fuego', es: 'Fuego', en: 'Fire', price: 150, jacket: 0xe8321e, jacket2: 0x1b1b1f, pants: 0x1b1b1f, helmet: 0x1b1b1f, ski: 0xffb020, scarf: 0xffb020, pack: 0x1b1b1f, visor: 0xff5a1a },
  { id: 'retro', es: 'Retro 80', en: 'Retro 80s', price: 300, jacket: 0xff7a00, jacket2: 0x00b3c7, pants: 0x6a3d9a, helmet: 0xffffff, ski: 0xff2d8a, scarf: 0x00b3c7, pack: 0xffd400, visor: 0xff2d8a },
  { id: 'bosque', es: 'Bosque', en: 'Forest', price: 300, jacket: 0x3f6b2a, jacket2: 0x2a4a1c, pants: 0x5a4632, helmet: 0x6b7f3a, ski: 0x8a5a2b, scarf: 0xd9a441, pack: 0x5a4632, visor: 0xd9a441 },
  { id: 'hielo', es: 'Hielo', en: 'Ice', price: 450, jacket: 0xeaf6ff, jacket2: 0x7fd8ff, pants: 0xb8dcf5, helmet: 0x7fd8ff, ski: 0xffffff, scarf: 0x7fd8ff, pack: 0x9ad0f0, visor: 0x40c8ff },
  { id: 'panda', es: 'Panda', en: 'Panda', price: 500, jacket: 0xf4f4f4, jacket2: 0x161616, pants: 0x161616, helmet: 0x161616, ski: 0xf4f4f4, scarf: 0x161616, pack: 0x161616, visor: 0x9a9a9a },
  { id: 'neon', es: 'Neón', en: 'Neon', price: 650, jacket: 0x121218, jacket2: 0x39ff14, pants: 0x121218, helmet: 0x39ff14, ski: 0xff2bd6, scarf: 0xff2bd6, pack: 0x39ff14, visor: 0x39ff14 },
  { id: 'rosa', es: 'Algodón de azúcar', en: 'Cotton candy', price: 800, jacket: 0xff9ad5, jacket2: 0x9ad8ff, pants: 0xfff1a8, helmet: 0x9ad8ff, ski: 0xff9ad5, scarf: 0xfff1a8, pack: 0x9ad8ff, visor: 0xff5ab8 },
  { id: 'oro', es: 'Campeón de oro', en: 'Gold champion', price: 1200, jacket: 0xffc928, jacket2: 0xffffff, pants: 0xffffff, helmet: 0xffc928, ski: 0x1b1b1f, scarf: 0xffffff, pack: 0xd9a400, visor: 0x1b1b1f },
];


export function makeSkier(skinIndex = 0) {
  const S = SKIN[skinIndex] || SKIN[0];
  // Cada articulación es UNA pieza con colores por vértice: ~20 llamadas de dibujo por esquiador en vez de ~45
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const visorMat = new THREE.MeshPhongMaterial({ color: S.visor, shininess: 90, specular: 0xffffff });
  const piece = (parts, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(merge(parts), mat); m.position.set(x, y, z); m.castShadow = true; return m; };
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const DARK = 0x15181f, WHITE = 0xffffff, SKINC = 0xf1c09a;
  const root = new THREE.Group();          // en los pies: se mueve, inclina y gira
  const body = new THREE.Group();          // todo salvo los esquís (para las volteretas)
  root.add(body);

  // Esquís con punta levantada y fijaciones
  const skis = new THREE.Group();
  for (const s of [-1, 1]) {
    skis.add(piece([
      part(B(0.13, 0.04, 1.75), S.ski),
      part(B(0.13, 0.04, 0.3), S.ski, { rx: 0.5, y: 0.06, z: -0.98 }),
      part(B(0.15, 0.06, 0.34), DARK, { y: 0.04, z: 0.02 }),
      part(B(0.135, 0.045, 0.5), WHITE, { y: 0.002, z: 0.55 }),
    ], s * 0.17, 0.03, -0.05));
  }
  root.add(skis);

  const legs = [];
  const L = 0.46;
  for (const s of [-1, 1]) {
    const ankle = piece([
      part(B(0.19, 0.24, 0.32), DARK, { z: 0.01 }),
      part(B(0.2, 0.05, 0.34), S.ski, { y: 0.1, z: 0.01 }),
      part(new THREE.CapsuleGeometry(0.085, L - 0.1, 3, 8), S.pants, { y: L / 2 }),
    ], s * 0.17, 0.12, 0);
    const knee = piece([part(new THREE.CapsuleGeometry(0.1, L - 0.1, 3, 8), S.pants, { y: L / 2 })], 0, L, 0);
    ankle.add(knee);
    body.add(ankle);
    legs.push({ ankle, knee });
  }
  const hip = piece([part(new THREE.CapsuleGeometry(0.17, 0.12, 3, 10), S.pants, { rz: Math.PI / 2, y: 0.02 })]);
  body.add(hip);
  const torso = piece([
    part(new THREE.CapsuleGeometry(0.21, 0.3, 4, 12), S.jacket, { sx: 1.1, sz: 0.78, y: 0.3 }),
    part(B(0.045, 0.42, 0.04), S.jacket2, { y: 0.3, z: -0.17 }),                          // cremallera
    part(new THREE.CylinderGeometry(0.235, 0.235, 0.07, 12), WHITE, { sx: 1.05, sz: 0.8, y: 0.4 }),
    part(B(0.34, 0.38, 0.16), S.pack, { y: 0.32, z: 0.2 }),                                 // mochila
    part(B(0.3, 0.1, 0.05), S.jacket2, { y: 0.42, z: 0.29 }),
  ]);
  hip.add(torso);
  const neck = piece([
    part(new THREE.CylinderGeometry(0.13, 0.15, 0.1, 10), S.scarf),                      // bufanda
    part(new THREE.IcosahedronGeometry(0.15, 2), SKINC, { y: 0.15 }),
    part(new THREE.SphereGeometry(0.18, 14, 8, 0, Math.PI * 2, 0, Math.PI / 1.85), S.helmet, { y: 0.17, z: 0.01 }),
    part(B(0.05, 0.03, 0.3), WHITE, { y: 0.35, z: 0.02 }),                                 // franja del casco
    part(new THREE.TorusGeometry(0.17, 0.02, 4, 16, Math.PI), DARK, { y: 0.16 }),
  ], 0, 0.6, 0);
  torso.add(neck);
  const gog = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.16, 3, 8).rotateZ(Math.PI / 2), visorMat);
  gog.position.set(0, 0.17, -0.15);
  neck.add(gog);
  const tail = piece([part(B(0.1, 0.03, 0.22), S.scarf, { z: 0.11 })], 0.06, 0, 0.13);
  neck.add(tail);
  const tail2g = piece([part(B(0.09, 0.03, 0.2), S.scarf, { z: 0.1 })], 0, 0, 0.22);
  tail.add(tail2g);

  const arms = [];
  for (const s of [-1, 1]) {
    const sh = piece([part(new THREE.CapsuleGeometry(0.075, 0.2, 3, 8), S.jacket, { y: -0.16 })], s * 0.29, 0.5, 0);
    torso.add(sh);
    const el = piece([
      part(new THREE.CapsuleGeometry(0.068, 0.18, 3, 8), S.jacket, { y: -0.13 }),
      part(B(0.075, 0.04, 0.08), WHITE, { y: -0.24 }),
      part(new THREE.IcosahedronGeometry(0.07, 1), 0x222a3a, { y: -0.32 }),
    ], 0, -0.33, 0);
    sh.add(el);
    const pg = piece([
      part(new THREE.CylinderGeometry(0.016, 0.016, 1.2, 5), 0xc8d0d8, { y: -0.55 }),
      part(new THREE.CylinderGeometry(0.07, 0.07, 0.015, 10), DARK, { y: -1.05 }),
    ], 0, -0.32, 0);
    pg.rotation.x = -0.85;
    el.add(pg);
    arms.push({ sh, el, s });
  }

  // Sombra suave de respaldo (cuando las sombras reales están apagadas)
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.75, 16), new THREE.MeshBasicMaterial({ color: 0x5577aa, transparent: true, opacity: 0.25, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(0.8, 1.6, 1);

  // Llama del cohete
  const flame = new THREE.Group();
  const fl1 = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.7, 8), new THREE.MeshBasicMaterial({ color: 0xffb030, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  fl1.rotation.x = Math.PI / 2; fl1.position.z = 0.35;
  const fl2 = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  fl2.rotation.x = Math.PI / 2; fl2.position.z = 0.25;
  flame.add(fl1, fl2);
  flame.position.set(0, 0.32, 0.32);
  flame.visible = false;
  torso.add(flame);

  let t = 0;
  function pose({ steer = 0, tuck = 0, air = 0, speed = 0, rocket = false, dt = 0.016 }) {
    t += dt;
    const bend = 0.32 + tuck * 0.75 + air * 0.25;   // flexión de rodillas
    const bob = Math.sin(t * 9) * 0.015 * (1 - air);
    for (const { ankle, knee } of legs) { ankle.rotation.x = -bend; knee.rotation.x = 2 * bend; }
    hip.position.set(0, 0.12 + 2 * L * Math.cos(bend) + bob, 0);
    const lean = 0.25 + tuck * 0.75 + (rocket ? 0.3 : 0);
    hip.rotation.x = -lean;
    neck.rotation.x = lean * 0.75;
    for (const { sh, el, s } of arms) {
      // brazos hacia delante; agachado, las manos delante de las rodillas; en el aire, abiertos
      sh.rotation.x = 0.35 + tuck * 0.45 + Math.sin(t * 3 + s) * 0.04 * (1 - tuck) - air * 0.3;
      sh.rotation.z = s * (0.3 - tuck * 0.12) + s * 0.6 * air;
      el.rotation.x = 0.5 + tuck * 0.3;
    }
    skis.children[0].position.x = -0.17 - Math.abs(steer) * 0.05;
    skis.children[1].position.x = 0.17 + Math.abs(steer) * 0.05;
    skis.rotation.x = air * -0.15;
    // la bufanda ondea con la velocidad
    const flap = Math.min(1, speed / 30);
    tail.rotation.x = -0.25 - flap * 0.9 + Math.sin(t * 14) * 0.15 * flap;
    tail.rotation.y = Math.sin(t * 9) * 0.25 * flap;
    tail2g.rotation.x = Math.sin(t * 16 + 1) * 0.4 * flap;
    flame.visible = rocket;
    if (rocket) { const k = 0.8 + Math.random() * 0.5; flame.scale.set(k, k, 0.8 + Math.random() * 0.8); }
  }
  pose({});
  return { root, body, shadow, pose };
}
