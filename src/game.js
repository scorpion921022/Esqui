// Escena 3D y reglas del juego, para 1 o 2 jugadores en la misma pista (pantalla dividida).
// Coordenadas: cada cosa tiene "s" = metros recorridos pista abajo (z = -s). En cada vista se
// desplaza el grupo de la pista para que el jugador de esa vista quede en z = 0.
import * as THREE from 'three';
import { geos, flatMat, gateGeo, part, merge, coinMerged, coinInstMat, makeFinish, makeSkier, makePowerUp, makeShieldBubble, RAMP, POWER, BOOST, boostGeo, boostMat, boostTex } from './models.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
import { WEATHERS, toState, mixState } from './weather.js';
import { makeSnow, SNOW_MAX } from './snow.js';

const isRunning = st => st === 'play' || st === 'idle';
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

const AHEAD = 190;         // metros por delante del primero en los que ya hay cosas
const BEHIND = 18;         // se quitan las cosas que quedan atrás del último
const TRACK = 12.5;        // medio ancho de la pista
const SLOPE = -0.14;       // inclinación visual de la ladera (rad)
const LANES = [-10.5, -7, -3.5, 0, 3.5, 7, 10.5];
const GRAVITY = 22;
const JUMP_V = 7.8;
const ROCKET_Y = 5.5;
const PERIOD = 100;        // el bosque de los lados se repite cada 100 m
export const MAX_LIVES = 3;

// Pistas del modo carrera: siempre iguales (semilla fija), de más fácil a más difícil
export const TRACKS = [
  { id: 'verde', name: 'Verde', color: '#2fbf71', len: 800, seed: 1101, diff: 0.15 },
  { id: 'azul', name: 'Azul', color: '#2b6ef2', len: 1500, seed: 2202, diff: 0.4 },
  { id: 'roja', name: 'Roja', color: '#e23a3a', len: 2500, seed: 3303, diff: 0.65 },
  { id: 'negra', name: 'Negra', color: '#1b1b22', len: 4000, seed: 4404, diff: 0.95 },
];
function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const UP = new THREE.Vector3(0, 1, 0), ONE = new THREE.Vector3(1, 1, 1);

// Práctica guiada: una pista corta y siempre igual que enseña cada movimiento
export const PRACTICE = { id: 'practice', name: 'Práctica', len: 780, practice: true };
const PRACTICE_STEPS = [
  { at: 25, key: 'left', spawn: g => { for (let k = 0; k < 8; k++) g.spawn('coin', -7, 75 + k * 3.2); } },
  { at: 120, key: 'right', spawn: g => { for (let k = 0; k < 8; k++) g.spawn('coin', 7, 170 + k * 3.2); } },
  { at: 215, key: 'tuck', spawn: g => { for (let k = 0; k < 14; k++) g.spawn('coin', 0, 250 + k * 3.2); } },
  { at: 320, key: 'jump', spawn: g => { for (const x of [-10, -5, 0, 5, 10]) g.spawn('log', x, 372); for (const x of [-5, 0, 5]) g.spawn('coin', x, 372.5, { y: 2.2 }); } },
  { at: 410, key: 'dodge', spawn: g => { for (const x of [-9, 0, 9]) g.spawn('tree', x, 462); for (const x of [-4.5, 4.5]) g.spawn('tree', x, 492); } },
  { at: 520, key: 'boost', spawn: g => { g.spawn('boost', 0, 568); for (let k = 0; k < 5; k++) g.spawn('coin', 0, 575 + k * 3.4); } },
  { at: 610, key: 'gate', spawn: g => { g.spawn('gateR', 0, 652, { hw: 3.2 }); g.spawn('gateB', 3, 682, { hw: 3.2 }); } },
  { at: 700, key: 'finish', spawn: () => {} },
];

// Obstáculos: r = radio de choque; low = se puede saltar (con altura h)
const OBST = {
  tree: { r: 0.95, low: false },
  snowman: { r: 0.8, low: false },
  rock: { r: 1.05, low: true, h: 0.85 },
  log: { hw: 2.5, hd: 0.38, low: true, h: 0.75 },
};
const POWER_TYPES = [['magnet', 0.25], ['shield', 0.22], ['x2', 0.2], ['jump', 0.2], ['rocket', 0.13]];

// Altura de los bancos de nieve a los lados de la pista
export const bank = x => { const a = Math.abs(x); if (a < 13.6) return 0; const t = Math.min(1, (a - 13.6) / 10); return t * t * (3 - 2 * t) * 3.4; };

export class Game {
  constructor(canvas, { quality = 'high' } = {}) {
    this.canvas = canvas;
    this.quality = quality;
    const mobile = matchMedia('(pointer: coarse)').matches;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance', stencil: false });
    this.mobile = mobile;
    this.setRatioLimits();
    this.ratio = this.startRatio;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = false;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xdde9f7, 65, 225);
    this.scene.background = new THREE.Color(0xdde9f7);

    this.addLights();
    this.addSky();
    this.addMountains();

    // Todo lo de la ladera va dentro de un grupo inclinado: lo lejano queda más abajo.
    this.world = new THREE.Group();
    this.world.rotation.x = SLOPE;
    this.scene.add(this.world);
    this.track = new THREE.Group();        // obstáculos, monedas, esquiadores, partículas (en coordenadas s)
    this.forest = new THREE.Group();       // bosque y postes, que se repiten
    this.world.add(this.track, this.forest);

    this.addGround();
    this.addBorders();
    this.addParticles();

    // Todas las monedas en una sola llamada de dibujo
    this.coinInst = new THREE.InstancedMesh(coinMerged, coinInstMat, 400);
    this.coinInst.count = 0;
    this.coinInst.frustumCulled = false;
    this.track.add(this.coinInst);
    this.finish = makeFinish(TRACK * 2 + 2.6);
    this.finish.visible = false;
    this.track.add(this.finish);
    this.world.updateMatrixWorld(true);   // la ladera no se mueve: su matriz se calcula una vez

    this.weather = 'sol';
    this.wx = toState(WEATHERS.sol);
    this.wxTo = toState(WEATHERS.sol);
    this.wxRate = 1;
    this.skins = [0, 1];
    this.speedK = 1;           // dificultad (solo supervivencia)
    this.spaceK = 1;
    this.ghostData = null;
    this.rng = Math.random;
    this.mode = 'survival';
    this.trackDef = null;
    this.pools = {};
    this.entities = [];
    this.listeners = {};
    this.players = [];
    this.views = [];
    this.time = 0;
    this.state = 'idle';
    this.setupPlayers(1);
    this.resetRun();
    this.prefill();
    this.applyWeather();
  }

  on(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
  emit(ev, data) { for (const fn of this.listeners[ev] || []) fn(data); }

  setQuality(q) {
    this.quality = q;
    this.slow = false;
    this.snow.visible = true;
    this.setRatioLimits();
    this.ratio = this.startRatio;
    if (this.w) { this.renderer.setPixelRatio(this.ratio); this.renderer.setSize(this.w, this.h, false); }
    this.applyShadows();
  }

  // Resolución: en "ligeros" nunca más de 1 píxel por píxel CSS (lo que más cuesta a la tarjeta gráfica)
  setRatioLimits() {
    const dpr = devicePixelRatio || 1;
    this.maxRatio = this.quality === 'high' ? Math.min(dpr, this.mobile ? 1.25 : 1.5) : Math.min(dpr, 1);
    this.startRatio = Math.min(this.maxRatio, this.quality === 'high' ? 1.25 : 1);
  }

  // Sombras reales solo con 1 jugador y gráficos altos (con 2 habría que calcularlas dos veces por cuadro)
  applyShadows() {
    const on = this.quality === 'high' && this.players.length === 1 && !this.slow;
    if (this.renderer.shadowMap.enabled !== on) {
      this.renderer.shadowMap.enabled = on;
      this.scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => (m.needsUpdate = true)); });
    }
    for (const p of this.players) p.skier.shadow.visible = !on;
  }

  // Resolución adaptable: si el equipo no llega a ~45 fps se baja; si va sobrado se sube.
  adapt(dt) {
    this.ft = this.ft ? this.ft * 0.9 + dt * 1000 * 0.1 : 16;
    this.adaptT = (this.adaptT || 0) + dt;
    if (this.adaptT < 0.8) return;
    this.adaptT = 0;
    let r = this.ratio;
    if (this.ft > 20 && r > 0.55) r = Math.max(0.55, r - (this.ft > 30 ? 0.2 : 0.1));
    else if (this.ft < 14.5 && r < this.maxRatio) r = Math.min(this.maxRatio, r + 0.1);
    // si aun así va lento, quitar sombras y dejar menos copos
    if (!this.slow && r <= 0.55 && this.ft > 24) { this.slow = true; this.applyShadows(); this.applyWeather(); }
    if (r !== this.ratio) { this.ratio = r; this.renderer.setPixelRatio(r); this.renderer.setSize(this.w, this.h, false); }
  }

  resize(w, h) {
    this.w = w; this.h = h;
    this.renderer.setSize(w, h, false);
    this.layout();
  }

  // Rectángulos de cada vista (en píxeles CSS, origen arriba a la izquierda)
  layout() {
    const w = this.w || 1, h = this.h || 1, n = this.players.length;
    if (n === 1) this.views = [{ x: 0, y: 0, w, h }];
    else if (w >= h) this.views = [{ x: 0, y: 0, w: w / 2, h }, { x: w / 2, y: 0, w: w / 2, h }];
    else this.views = [{ x: 0, y: 0, w, h: h / 2 }, { x: 0, y: h / 2, w, h: h / 2 }];
    this.players.forEach((p, i) => {
      const v = this.views[i], a = v.w / v.h;
      p.camera.aspect = a;
      p.baseFov = a < 0.8 ? 80 : a < 1.2 ? 70 : 60;
      p.camera.updateProjectionMatrix();
    });
    return this.views;
  }

  // ------------------------------------------------------------ escenario
  addLights() {
    this.hemi = new THREE.HemisphereLight(0xe6f1ff, 0x8ea6c8, 1.25);
    this.scene.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xfff1dc, 2.1);
    sun.position.set(22, 55, -30);
    sun.target.position.set(0, 0, -6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 140 });
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.02;
    this.scene.add(sun, sun.target);
    const fill = this.fill = new THREE.DirectionalLight(0xcfe0ff, 0.55);
    fill.position.set(-10, 20, 30);
    this.scene.add(fill);
    this.sunDir = sun.position.clone().sub(sun.target.position).normalize();
  }

  addSky() {
    // Cielo pintado por la tarjeta gráfica: degradado, sol, luna, estrellas y aurora boreal
    const C = c => ({ value: new THREE.Color(c) }), F = v => ({ value: v });
    const mat = this.skyMat = new THREE.ShaderMaterial({
      uniforms: {
        top: C(0x3f7fd6), horizon: C(0xd9e9fb), bottom: C(0xeef5ff), sunCol: C(0xfff1dc), fogCol: C(0xdde9f7),
        sunDir: { value: new THREE.Vector3() }, sunDisk: F(1), sunGlow: F(1), stars: F(0), aurora: F(0), moon: F(0), haze: F(0), time: F(0),
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 top, horizon, bottom, sunCol, fogCol, sunDir; uniform float sunDisk, sunGlow, stars, aurora, moon, haze, time; varying vec3 vDir;
        float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 col = mix(horizon, top, smoothstep(0.0, 0.55, h));
          col = mix(col, bottom, smoothstep(0.0, -0.25, h));
          float s = max(dot(d, sunDir), 0.0);
          col += sunCol * (pow(s, 900.0) * 3.0 * sunDisk + (pow(s, 40.0) * 0.35 + pow(s, 6.0) * 0.12) * sunGlow);
          // estrellas (titilan)
          if (stars > 0.0 && h > 0.02) {
            vec3 q = floor(d * 380.0);
            float r = hash(q);
            if (r > 0.9965) col += vec3(0.85, 0.9, 1.0) * stars * smoothstep(0.02, 0.25, h) * (0.55 + 0.45 * sin(time * (2.0 + r * 6.0) + r * 60.0)) * (r - 0.9965) * 290.0;
          }
          // luna
          vec3 md = normalize(vec3(0.45, 0.42, -0.79));
          float m = dot(d, md);
          col += vec3(0.95, 0.97, 1.0) * moon * (smoothstep(0.99935, 0.99955, m) * 1.6 + pow(max(m, 0.0), 60.0) * 0.25);
          // aurora: cortinas verdes y moradas que ondulan
          if (aurora > 0.0 && h > 0.03) {
            float band = sin(d.x * 5.0 + time * 0.25 + sin(d.z * 3.0 + time * 0.17) * 1.8);
            float band2 = sin(d.x * 9.0 - time * 0.18 + d.z * 2.0);
            float curtain = smoothstep(0.35, 1.0, band) + 0.6 * smoothstep(0.6, 1.0, band2);
            float hgt = smoothstep(0.05, 0.22, h) * smoothstep(0.75, 0.3, h);
            float rays = 0.65 + 0.35 * sin(d.x * 140.0 + time * 1.3);
            vec3 ac = mix(vec3(0.15, 1.0, 0.55), vec3(0.65, 0.3, 1.0), smoothstep(0.15, 0.6, h));
            col += ac * curtain * hgt * rays * aurora * 0.85;
          }
          col = mix(col, fogCol, haze * smoothstep(0.65, -0.05, h));
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    mat.uniforms.sunDir.value.copy(this.sunDir);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(450, 24, 12), mat);
    sky.renderOrder = -1;
    this.scene.add(sky);

    // nubes bajas y lentas (cada nube es una sola pieza)
    this.clouds = new THREE.Group();
    const cm = this.cloudMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false, transparent: true, opacity: 0.92, depthWrite: false });
    for (let i = 0; i < 9; i++) {
      const parts = [];
      for (let k = 0; k < 5; k++) parts.push(part(new THREE.IcosahedronGeometry(rand(7, 13), 0), 0xffffff, { x: k * 9 - 18 + rand(-3, 3), y: rand(-2, 3), z: rand(-4, 4), sy: 0.55 }));
      const c = new THREE.Mesh(merge(parts), cm);
      c.position.set(rand(-320, 320), rand(70, 120), rand(-420, -300));
      this.clouds.add(c);
    }
    this.scene.add(this.clouds);
  }

  addMountains() {
    // Dos cordilleras en una sola pieza (1 llamada de dibujo)
    const parts = [];
    const layer = (n, dist, col, hMin, hMax) => {
      for (let i = 0; i < n; i++) {
        const h = rand(hMin, hMax), r = rand(55, 105), ry = rand(0, 3);
        const x = (i - n / 2) * (900 / n) + rand(-25, 25), z = dist - rand(0, 60), y = h / 2 - 75;
        parts.push(part(new THREE.ConeGeometry(r, h, 7), col, { x, y, z, ry }));
        parts.push(part(new THREE.ConeGeometry(r * 0.38, h * 0.38, 7), 0xffffff, { x, y: y + h * 0.31, z, ry: ry + 0.2 }));
      }
    };
    layer(12, -520, 0xc3d3ea, 120, 200);
    layer(15, -440, 0x9fb5d4, 80, 150);
    this.mountMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false });
    this.scene.add(new THREE.Mesh(merge(parts), this.mountMat));
  }

  addGround() {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 512, 0);
    g.addColorStop(0, '#eef4fc'); g.addColorStop(0.5, '#f7faff'); g.addColorStop(1, '#eef4fc');
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 5000; i++) {
      const r = Math.random();
      x.fillStyle = r < 0.45 ? 'rgba(170,195,230,0.22)' : r < 0.9 ? 'rgba(255,255,255,0.9)' : 'rgba(200,225,255,0.9)';
      const s = r > 0.97 ? 3 : 2;
      x.fillRect(Math.random() * 512, Math.random() * 512, s, s);
    }
    x.strokeStyle = 'rgba(150,180,220,0.28)'; x.lineWidth = 3;
    for (let i = 0; i < 7; i++) { const px = rand(20, 492); x.beginPath(); x.moveTo(px, 0); x.bezierCurveTo(px + rand(-12, 12), 170, px + rand(-12, 12), 340, px, 512); x.stroke(); }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(9, 44);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    this.groundTex = tex;
    const geo = new THREE.PlaneGeometry(90, 440, 90, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, bank(pos.getX(i)));
    geo.computeVertexNormals();
    const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.z = -180;
    ground.receiveShadow = true;
    this.world.add(ground);
  }

  addBorders() {
    // Bosque y postes naranjas: un patrón de 100 m repetido 5 veces (InstancedMesh: 3 llamadas de dibujo)
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    const COPIES = [-1, 0, 1, 2, 3];
    const make = (geo, perPeriod) => {
      const base = [];
      for (let i = 0; i < perPeriod; i++) {
        const side = i % 2 ? 1 : -1;
        const x = side * (TRACK + 3 + Math.pow(Math.random(), 1.5) * 30);
        base.push({ x, z: -Math.random() * PERIOD, s: rand(0.8, 1.8), r: rand(0, 6), t: rand(0.85, 1.1) });
      }
      const mesh = new THREE.InstancedMesh(geo, flatMat, base.length * COPIES.length);
      let k = 0;
      for (const c of COPIES) for (const d of base) {
        q.setFromAxisAngle(up, d.r); s.setScalar(d.s); p.set(d.x, bank(d.x) - 0.1, d.z - c * PERIOD);
        mesh.setMatrixAt(k, m.compose(p, q, s));
        mesh.setColorAt(k, col.setRGB(d.t, d.t * rand(0.97, 1.03), d.t));
        k++;
      }
      mesh.frustumCulled = false;
      return mesh;
    };
    this.forest.add(make(geos.tree, 34), make(geos.fir, 26));
    const perSide = 16, poles = new THREE.InstancedMesh(geos.pole, flatMat, perSide * 2 * COPIES.length);
    let k = 0;
    q.identity(); s.setScalar(1);
    for (const c of COPIES) for (let i = 0; i < perSide; i++) for (const side of [-1, 1]) {
      p.set(side * (TRACK + 1.2), 0, -i * (PERIOD / perSide) - c * PERIOD);
      poles.setMatrixAt(k++, m.compose(p, q, s));
    }
    poles.frustumCulled = false;
    this.forest.add(poles);
  }

  addParticles() {
    // Nieve levantada (y destellos dorados), en coordenadas de la pista
    const N = 500;
    this.spray = { n: N, i: 0, p: new Float32Array(N * 3), v: new Float32Array(N * 3), c: new Float32Array(N * 3), life: new Float32Array(N) };
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.spray.p, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.spray.c, 3));
    this.sprayPts = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.24, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false }));
    this.sprayPts.frustumCulled = false;
    this.track.add(this.sprayPts);
    for (let i = 0; i < N; i++) this.spray.p[i * 3 + 1] = -99;

    // Nieve que cae: en la tarjeta gráfica, infinita
    this.snow = makeSnow();
    this.world.add(this.snow);
  }

  emitSpray(x, y, s, n, { spread = 1, up = 3, vs = 0, color = 0xffffff } = {}) {
    const sp = this.spray, c = new THREE.Color(color);
    for (let k = 0; k < n; k++) {
      const i = sp.i; sp.i = (sp.i + 1) % sp.n;
      sp.p[i * 3] = x + rand(-0.3, 0.3); sp.p[i * 3 + 1] = y + rand(0, 0.2); sp.p[i * 3 + 2] = -s + rand(-0.4, 0.4);
      sp.v[i * 3] = rand(-spread, spread) * 3; sp.v[i * 3 + 1] = rand(up * 0.4, up); sp.v[i * 3 + 2] = -vs + rand(1, 5);
      sp.c[i * 3] = c.r; sp.c[i * 3 + 1] = c.g; sp.c[i * 3 + 2] = c.b;
      sp.life[i] = rand(0.4, 0.9);
    }
    this.sprayPts.geometry.attributes.color.needsUpdate = true;
  }

  updateParticles(dt, flow) {
    const s = this.spray;
    for (let i = 0; i < s.n; i++) {
      if (s.life[i] <= 0) continue;
      s.life[i] -= dt;
      s.v[i * 3 + 1] -= 9 * dt;
      s.p[i * 3] += s.v[i * 3] * dt;
      s.p[i * 3 + 1] += s.v[i * 3 + 1] * dt;
      s.p[i * 3 + 2] += s.v[i * 3 + 2] * dt;
      if (s.life[i] <= 0 || s.p[i * 3 + 1] < -1) { s.life[i] = 0; s.p[i * 3 + 1] = -99; }
    }
    this.sprayPts.geometry.attributes.position.needsUpdate = true;
    const su = this.snow.material.uniforms;
    su.uTime.value += dt;
    su.uWind.value = (su.uWind.value + this.wx.wind * (this.wx.gust > 0.2 ? 0.4 + 1.6 * this.gustNow : 1) * dt) % 8000;
    for (const c of this.clouds.children) { c.position.x += dt * 1.5; if (c.position.x > 360) c.position.x = -360; }
  }

  // ------------------------------------------------------------ clima
  // seconds: 0 = de golpe; si no, transición suave
  setWeather(id, seconds = 0) {
    this.weather = id;
    this.wxTo = toState(WEATHERS[id]);
    if (!seconds) { this.wx = toState(WEATHERS[id]); this.wxRate = 1e9; }
    else this.wxRate = 1 / seconds;
    this.applyWeather();
  }

  applyWeather() {
    const w = this.wx, u = this.skyMat.uniforms;
    u.top.value.copy(w.top); u.horizon.value.copy(w.horizon); u.bottom.value.copy(w.bottom);
    u.sunCol.value.copy(w.sunCol); u.fogCol.value.copy(w.fog); u.sunDir.value.copy(w.sun);
    u.sunDisk.value = w.sunDisk; u.sunGlow.value = w.sunGlow; u.stars.value = w.stars; u.aurora.value = w.aurora;
    u.moon.value = w.moon; u.haze.value = w.haze; u.time.value = this.time;
    this.scene.fog.color.copy(w.fog); this.scene.fog.near = w.near; this.scene.fog.far = w.far;
    this.scene.background.copy(w.fog);
    this.hemi.color.copy(w.hemiSky); this.hemi.groundColor.copy(w.hemiGround); this.hemi.intensity = w.hemiI;
    this.sun.color.copy(w.sunCol); this.sun.intensity = w.sunI;
    this.sun.position.copy(w.sun).multiplyScalar(70).add(this.sun.target.position);
    this.fill.intensity = w.fillI;
    this.cloudMat.color.copy(w.cloudCol); this.cloudMat.opacity = 0.92 * w.clouds;
    this.clouds.visible = w.clouds > 0.02;
    this.mountMat.color.setScalar(1 - w.haze * 0.92); this.mountMat.emissive.copy(w.fog).multiplyScalar(w.haze * 0.92);
    this.cloudMat.emissive.copy(w.fog).multiplyScalar(w.haze * 0.8);
    this.renderer.toneMappingExposure = w.exposure;
    const su = this.snow.material.uniforms;
    this.snow.geometry.setDrawRange(0, Math.round(SNOW_MAX * Math.min(1, (this.state === 'idle' ? Math.max(0.55, w.snow) : w.snow) * (this.slow ? 0.4 : 1))));
    su.uSize.value = w.snowSize; su.uFall.value = w.fall; su.uFar.value = Math.min(100, w.far * 0.8);
    su.uColor.value.setRGB(1, 1, 1).lerp(this._nightSnow ||= new THREE.Color(0xb8c8ff), w.night * 0.6);
    for (const p of this.players) p.lamp.intensity = w.lamp * 140;
  }

  // ------------------------------------------------------------ jugadores
  setupPlayers(n) {
    for (const p of this.players) {
      this.track.remove(p.skier.root, p.skier.shadow, p.trail.mesh, p.shieldMesh);
      this.world.remove(p.camera);
    }
    this.players = [];
    for (let i = 0; i < n; i++) {
      const skier = makeSkier(this.skins[i] ?? i);
      // linterna en el casco (de noche ilumina la pista por delante)
      const lamp = new THREE.SpotLight(0xffe6c0, 0, 48, 0.55, 0.55, 1.1);
      lamp.position.set(0, 1.7, -0.2);
      lamp.target.position.set(0, 0, -16);
      skier.root.add(lamp, lamp.target);
      const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 900);
      const trail = new Trail();
      const shieldMesh = makeShieldBubble();
      shieldMesh.visible = false;
      skier.root.add(shieldMesh);
      skier.shadow.visible = this.quality !== 'high';
      this.track.add(skier.root, skier.shadow, trail.mesh);
      this.world.add(camera);
      this.players.push({ id: i, skier, camera, trail, shieldMesh, lamp });
    }
    this.applyShadows();
    this.layout();
    if (this.skyMat) this.applyWeather();
  }

  resetRun() {
    const n = this.players.length;
    this.players.forEach((p, i) => Object.assign(p, {
      x: n === 1 ? 0 : (i === 0 ? -3.5 : 3.5), vx: 0, y: 0, vy: 0, grounded: true, speed: 0, dist: 0, prevDist: 0,
      crashT: 0, invuln: 0, jumpBuf: 0, air: 0, tumble: 0, lives: MAX_LIVES, alive: true, coins: 0, points: 0,
      combo: 1, gates: 0, maxSpeed: 0, camX: 0, steerVis: 0, tuckVis: 0, shake: 0,
      power: { magnet: 0, rocket: 0, shield: 0, x2: 0, jump: 0 },
      finished: false, finishTime: null, place: 0, boost: 0, spin: 0, trick: false, nearMiss: 0, rec: [], spinRate: Math.PI * 2 / 0.85,
    }));
    this.raceTime = 0;
    this.finishedCount = 0;
    this.firstFinishT = null;
    this.gateFlip = false;
    this.finish.visible = false;
    this.players.forEach(p => p.trail.reset());
    this.overT = 0;
    this.overSent = false;
    this.scriptI = 0;
    this.promptI = 0;
    this.ghostI = 0;
    this.nextPowerAt = 170;
    this.introT = 0;
  }

  get lead() { let d = 0; for (const p of this.players) d = Math.max(d, p.dist); return d; }
  get tail() { let d = Infinity; for (const p of this.players) if (p.alive) d = Math.min(d, p.dist); return d === Infinity ? this.lead : d; }
  score(p) { return Math.floor(p.points); }

  // opts: { mode: 'survival' | 'race', track: una de TRACKS }
  startRun(n = this.players.length, opts = {}) {
    this.mode = opts.mode || 'survival';
    this.trackDef = this.mode === 'race' ? opts.track || TRACKS[0] : this.mode === 'practice' ? PRACTICE : null;
    this.rng = this.trackDef?.seed ? mulberry32(this.trackDef.seed) : Math.random;
    if (this.mode !== 'race') this.ghostData = null;
    if (n !== this.players.length) this.setupPlayers(n);
    this.state = 'countdown';            // antes de generar la pista (la primera fila depende del estado)
    this.resetRun();
    this.prefill();
  }

  // Vuelta al menú: un esquiador bajando solo
  idle() {
    this.mode = 'survival'; this.trackDef = null; this.rng = Math.random;
    this.setupPlayers(1); this.resetRun(); this.prefill();
    this.state = 'idle';
  }

  go() { this.state = 'play'; for (const p of this.players) p.speed = 10; }

  // Trajes de cada jugador (índices de SKIN): se rehacen los esquiadores
  setSkins(arr) {
    if (arr.every((v, i) => this.skins[i] === v)) return;
    this.skins = [...arr];
    const st = this.state;
    this.setupPlayers(this.players.length);
    this.resetRun(); this.prefill();
    this.state = st;
  }

  // ------------------------------------------------------------ entidades
  obtain(type) {
    const pool = (this.pools[type] ||= []);
    let mesh = pool.pop();
    if (!mesh) {
      if (type === 'gateR' || type === 'gateB') {
        mesh = new THREE.Mesh(gateGeo(3.2, type === 'gateR' ? 0xe23a3a : 0x2b6ef2), flatMat);
      } else if (type.startsWith('pw_')) {
        mesh = makePowerUp(type.slice(3));
      } else if (type === 'boost') {
        mesh = new THREE.Mesh(boostGeo, boostMat);
        mesh.renderOrder = 2;
      } else mesh = new THREE.Mesh(geos[type], flatMat);
      mesh.traverse(o => { if (o.isMesh && !type.startsWith('pw_') && type !== 'boost') o.castShadow = OBST[type] !== undefined || type === 'ramp' || type.startsWith('gate'); });
      this.track.add(mesh);
    }
    mesh.visible = true;
    mesh.rotation.set(0, 0, 0);
    mesh.scale.setScalar(1);
    return mesh;
  }

  spawn(type, x, s, extra = {}) {
    if (type === 'coin') {
      const e = { type, x, s, y: extra.y ?? 1.0, mesh: null };
      this.entities.push(e);
      return e;
    }
    const mesh = this.obtain(type);
    const e = { type, x, s, y: 0, mesh, passed: [false, false], onRamp: [false, false], ...extra };
    if (type === 'coin') e.y = extra.y ?? 1.0;
    if (type.startsWith('pw_')) e.y = 1.3;
    if (type === 'tree') mesh.rotation.y = this.rr(0, 6);
    if (type === 'tree' || type === 'snowman') mesh.scale.setScalar(this.rr(0.95, 1.15));
    if (type === 'rock') mesh.rotation.y = this.rr(-0.4, 0.4);
    mesh.position.set(x, e.y, -s);
    this.entities.push(e);
    return e;
  }

  // Aleatorio con semilla: en el modo carrera cada pista es siempre igual
  rr(a, b) { return a + this.rng() * (b - a); }
  pk(a) { return a[Math.floor(this.rng() * a.length)]; }
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  despawn(e) { if (!e.mesh) return; e.mesh.visible = false; this.pools[e.type].push(e.mesh); }
  clearEntities() { for (const e of this.entities) this.despawn(e); this.entities = []; }

  // Coloca una "fila" de cosas en s y devuelve los metros que ocupa
  spawnRow(s) {
    const T = this.trackDef;
    const d = T ? clamp(T.diff * (0.55 + 0.45 * s / T.len), 0, 1) : clamp(s / 2600, 0, 1);
    const early = s < 140 && this.state !== 'idle';
    if (s >= this.nextPowerAt && this.state !== 'idle' && T) {
      // carrera: solo escudos, siempre dos (uno a cada lado) para que los dos puedan coger uno
      this.nextPowerAt = s + this.rr(230, 340);
      const x = this.pk([3.5, 5.25, 7]);
      for (const sx of [-1, 1]) {
        for (let k = 1; k <= 3; k++) this.spawn('coin', sx * x, s - k * 3);
        this.spawn('pw_shield', sx * x, s);
      }
      return 24;
    }
    if (s >= this.nextPowerAt && this.state !== 'idle') {
      this.nextPowerAt = s + this.rr(260, 420);
      let r = this.rng(), type = 'magnet';
      for (const [t, w] of POWER_TYPES) { r -= w; if (r <= 0) { type = t; break; } }
      const x = this.pk(LANES.slice(1, -1));
      for (let k = 1; k <= 3; k++) this.spawn('coin', x, s - k * 3);
      this.spawn('pw_' + type, x, s);
      return 24;
    }
    const r = this.rng();
    const weights = [
      ['trees', 0.30], ['rocks', 0.15], ['log', s > 150 ? 0.10 : 0.02], ['coins', 0.20],
      ['gate', 0.12], ['ramp', s > 250 ? 0.07 : 0.0], ['mix', 0.06 + d * 0.12], ['boost', s > 100 ? 0.09 : 0],
    ];
    const total = weights.reduce((a, w) => a + w[1], 0);
    let acc = 0, kind = 'coins';
    for (const [k, w] of weights) { acc += w / total; if (r <= acc) { kind = k; break; } }
    if (early && (kind === 'mix' || kind === 'log')) kind = 'trees';

    const freeWindow = () => { const w = Math.floor(this.rr(0, LANES.length - 1)); return [w, w + 1]; };
    const blockLanes = (n, types) => {
      const free = freeWindow();
      const lanes = this.shuffle(LANES.map((_, i) => i).filter(i => !free.includes(i))).slice(0, n);
      for (const i of lanes) this.spawn(this.pk(types), LANES[i] + this.rr(-0.8, 0.8), s + this.rr(-3, 3));
      return free;
    };

    switch (kind) {
      case 'trees': {
        const n = early ? 1 : 1 + Math.floor(this.rng() * (1.6 + d * 2.6));
        const free = blockLanes(Math.min(n, 4), ['tree', 'tree', 'snowman']);
        if (this.rng() < 0.5) for (let k = 0; k < 3; k++) this.spawn('coin', LANES[free[0]] + 1.75, s + k * 3);
        return lerp(30, 17, d) + this.rr(0, 8);
      }
      case 'rocks':
        blockLanes(1 + Math.floor(this.rng() * (1 + d * 2)), ['rock']);
        return lerp(26, 15, d) + this.rr(0, 6);
      case 'log': {
        const x = this.pk([-7, -3.5, 0, 3.5, 7]);
        this.spawn('log', x, s);
        this.spawn('coin', x, s + 0.5, { y: 2.2 });
        if (d > 0.3 && this.rng() < 0.6) this.spawn('tree', x + (x > 0 ? -6 : 6), s + this.rr(-2, 2));
        return lerp(28, 17, d) + this.rr(0, 6);
      }
      case 'coins': {
        const n = 6 + Math.floor(this.rng() * 4);
        const x0 = this.rr(-8, 8), amp = this.rr(0, 4), ph = this.rr(0, 6);
        for (let k = 0; k < n; k++) this.spawn('coin', clamp(x0 + Math.sin(ph + k * 0.55) * amp, -11, 11), s + k * 3.2);
        if (d > 0.2 && this.rng() < 0.5) this.spawn('rock', clamp(x0 + this.rr(5, 8) * (x0 > 0 ? -1 : 1), -11, 11), s + n * 1.6);
        return n * 3.2 + lerp(20, 12, d);
      }
      case 'gate': {
        const x = this.rr(-7.5, 7.5);
        this.gateFlip = !this.gateFlip;
        this.spawn(this.gateFlip ? 'gateR' : 'gateB', x, s, { hw: 3.2 });
        this.spawn('coin', x, s - 2.5);
        if (d > 0.15) this.spawn(this.pk(['tree', 'rock']), clamp(x + (x > 0 ? -1 : 1) * this.rr(6.5, 9), -11.5, 11.5), s + this.rr(-2, 2));
        return lerp(30, 20, d) + this.rr(0, 6);
      }
      case 'ramp': {
        const x = this.rr(-6, 6);
        this.spawn('ramp', x, s);
        for (let k = 0; k < 7; k++) {
          const ds = RAMP.L / 2 + 3 + k * 3.3, tt = ds / 22;
          this.spawn('coin', x, s + ds, { y: 1.2 + RAMP.H + 12 * tt - 0.5 * GRAVITY * tt * tt + 1 });
        }
        return 44 + lerp(14, 6, d);
      }
      case 'boost': {
        // turbo: en carrera, dos placas iguales (una por lado) para que sea justo
        if (T) {
          const x = this.pk([3.5, 5.25, 7]);
          this.spawn('boost', -x, s); this.spawn('boost', x, s);
          for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) this.spawn('coin', sx * x, s + 5 + k * 3.4);
        } else {
          const x = this.rr(-8, 8);
          this.spawn('boost', x, s);
          for (let k = 0; k < 5; k++) this.spawn('coin', x, s + 5 + k * 3.4);
          if (d > 0.25) this.spawn(this.pk(['tree', 'rock']), clamp(x + (x > 0 ? -1 : 1) * this.rr(4, 6), -11.5, 11.5), s + 22);
        }
        return 40 + lerp(10, 4, d);
      }
      default: { // obstáculos bajos y altos juntos
        const free = blockLanes(2 + Math.floor(d * 2), ['tree', 'rock', 'snowman', 'rock']);
        this.spawn('coin', LANES[free[1]], s + 1, { y: 1 });
        return lerp(30, 18, d) + this.rr(0, 6);
      }
    }
  }

  prefill() {
    this.clearEntities();
    this.spawnCursor = this.lead + 45;
    this.fillAhead();
  }

  fillAhead() {
    if (this.trackDef?.practice) {
      while (this.scriptI < PRACTICE_STEPS.length && PRACTICE_STEPS[this.scriptI].at < this.lead + AHEAD) PRACTICE_STEPS[this.scriptI++].spawn(this);
      if (this.trackDef.len < this.lead + AHEAD && !this.finish.visible) { this.finish.position.set(0, 0, -this.trackDef.len); this.finish.visible = true; }
      return;
    }
    while (this.spawnCursor < this.lead + AHEAD) {
      if (this.trackDef && this.spawnCursor >= this.trackDef.len - 30) {
        // fin de la pista: arco de meta y nada más
        this.finish.position.set(0, 0, -this.trackDef.len);
        this.finish.visible = true;
        this.spawnCursor = Infinity;
        break;
      }
      this.spawnCursor += this.spawnRow(this.spawnCursor) * (this.trackDef ? 1 : this.spaceK);
    }
  }

  // ------------------------------------------------------------ reglas
  crash(p, e) {
    if (p.power.shield > 0) {
      p.power.shield = 0;
      p.invuln = 1.2;
      this.emitSpray(p.x, 1, p.dist, 30, { spread: 1.5, up: 4, vs: p.speed * 0.5, color: 0x7cc4ff });
      this.emit('shieldBreak', { pid: p.id });
      return;
    }
    if (!this.trackDef) p.lives--;
    p.crashT = 1.3;
    p.tumble = 0;
    p.combo = 1;
    p.shake = 0.5;
    for (const k in p.power) p.power[k] = 0;
    this.emitSpray(p.x, 0.3, p.dist, 40, { spread: 1.6, up: 5, vs: p.speed * 0.4 });
    this.emit('crash', { pid: p.id, lives: p.lives });
    if (!this.trackDef && p.lives <= 0) { p.alive = false; this.emit('out', { pid: p.id }); }
  }

  gain(p, pts) { p.points += pts * (p.power.x2 > 0 ? 2 : 1); }

  givePower(p, type) {
    p.power[type] = POWER[type].time;
    this.emit('power', { pid: p.id, type });
    if (type === 'rocket') {
      p.grounded = false; p.vy = 0; p.jumpBuf = 0;
      // fila de monedas en el aire, por donde va a volar
      const len = (p.speed * 1.5 + 8) * POWER.rocket.time;
      let x = p.x;
      for (let ds = 25; ds < len; ds += 4.5) {
        x = clamp(x + rand(-1.2, 1.2), -10, 10);
        this.spawn('coin', x, p.dist + ds, { y: ROCKET_Y + 1 });
      }
    }
  }

  // ctls: [{ steer, tuck, jump }] — uno por jugador. dt en segundos.
  update(dt, ctls = []) {
    this.time += dt;
    mixState(this.wx, this.wxTo, Math.min(1, dt * this.wxRate * 2.5));
    this.applyWeather();
    const st = this.state;
    const running = st === 'play' || st === 'idle' || st === 'over';
    const n = this.players.length;
    const lead = this.lead;
    const race = !!this.trackDef;             // carrera o práctica: con meta y sin vidas
    if (st === 'play' && race) this.raceTime += dt;
    // práctica: avisos de cada paso
    if (this.trackDef?.practice && (st === 'play' || st === 'countdown')) {
      while (this.promptI < PRACTICE_STEPS.length && lead >= PRACTICE_STEPS[this.promptI].at) this.emit('practice', { key: PRACTICE_STEPS[this.promptI++].key });
    }
    // ventisca: ráfagas que empujan a los dos esquiadores por igual
    this.gustNow = this.wx.gust > 0.2 ? Math.sin(this.time * 0.9) * Math.sin(this.time * 0.31 + 1.3) * this.wx.gust : 0;
    if (st === 'countdown') this.introT += dt; else if (st === 'play') this.introT = 9;
    boostTex.offset.y = (boostTex.offset.y - dt * 2.2) % 1;

    for (const p of this.players) {
      let ctl = st === 'idle' ? this.autopilot(p) : (ctls[p.id] || {});
      let steer = clamp(ctl.steer || 0, -1, 1), tuck = clamp(ctl.tuck || 0, 0, 1);
      if (ctl.jump) p.jumpBuf = 0.22;
      p.jumpBuf = Math.max(0, p.jumpBuf - dt);
      if ((st !== 'play' && st !== 'idle') || !p.alive) { steer = 0; tuck = 0; p.jumpBuf = 0; }
      const rocket = p.power.rocket > 0;

      if (p.crashT > 0) {
        p.crashT -= dt;
        steer = 0; tuck = 0;
        p.speed = Math.max(0, p.speed - 28 * dt);
        p.tumble += dt * 9;
        if (p.crashT <= 0) { p.tumble = 0; if (p.alive) { p.speed = Math.max(p.speed, 9); p.invuln = 2; } else p.crashT = 0.0001; }
      }
      p.invuln = Math.max(0, p.invuln - dt);
      p.boost = Math.max(0, p.boost - dt);

      // potenciadores: tiempo restante
      if (st === 'play') {
        for (const k in p.power) {
          if (p.power[k] > 0) {
            p.power[k] = Math.max(0, p.power[k] - dt);
            if (p.power[k] === 0) { this.emit('powerEnd', { pid: p.id, type: k }); if (k === 'rocket') p.invuln = 1.5; }
          }
        }
      }

      if (running && p.alive) {
        // velocidad: aumenta con la distancia; agacharse acelera; girar fuerte frena
        const base = (17 + Math.min(18, p.dist / 110)) * (race ? 1 : this.speedK) * (this.trackDef?.practice ? 0.85 : 1);
        let target = st === 'over' || p.crashT > 0 ? 0 : base * (1 + 0.45 * tuck) - Math.abs(steer) * 4;
        if (rocket) target = base * 1.5 + 8;
        if (p.boost > 0) target = Math.max(target, base * 1.45 + 6);
        if (n > 1 && lead - p.dist > 25 && !race) target *= 1.1;   // el que va detrás recupera un poco
        if (p.finished) target = Math.min(target, 8);               // pasada la meta, frena
        const rate = target > p.speed ? 4 + tuck * 3 + (rocket ? 10 : 0) + (p.boost > 0 ? 14 : 0) : 7;
        p.speed += clamp(target - p.speed, -rate * dt, rate * dt);
      } else if (!p.alive) p.speed = Math.max(0, p.speed - 20 * dt);
      p.maxSpeed = Math.max(p.maxSpeed, p.speed);

      // lateral
      const tv = steer * (7 + p.speed * 0.33);
      p.vx += (tv - p.vx) * Math.min(1, dt * (p.grounded || rocket ? 8 : 2.5));
      p.x += p.vx * dt;
      if (this.gustNow && st === 'play' && p.grounded) p.x += this.gustNow * 2.4 * dt;
      if (Math.abs(p.x) > TRACK) {
        p.x = Math.sign(p.x) * TRACK; p.vx *= -0.3; p.speed *= 1 - dt * 1.2;
        if (Math.random() < 0.5) this.emitSpray(p.x, 0.1, p.dist, 2, { vs: p.speed * 0.5 });
      }
      // los dos esquiadores no se atraviesan: se empujan un poco
      if (n > 1) {
        const o = this.players[1 - p.id];
        if (Math.abs(o.dist - p.dist) < 1.2 && Math.abs(o.x - p.x) < 0.8 && Math.abs(o.y - p.y) < 1) {
          const push = (0.8 - Math.abs(o.x - p.x)) * Math.sign(p.x - o.x || (p.id ? 1 : -1));
          p.x += push * 0.5; p.vx += push * 4;
        }
      }

      p.prevDist = p.dist;
      const ds = running ? p.speed * dt : 0;
      p.dist += ds;
      if (st === 'play' && p.alive) this.gain(p, ds);
      if (race && st === 'play' && !p.finished && p.dist >= this.trackDef.len) {
        const extra = (p.dist - this.trackDef.len) / Math.max(1, p.speed);
        p.finished = true;
        p.finishTime = Math.max(0, this.raceTime - extra);
        p.place = ++this.finishedCount;
        if (this.firstFinishT == null) this.firstFinishT = this.raceTime;
        this.emit('finish', { pid: p.id, time: p.finishTime, place: p.place });
        for (const c of [0xff6a2b, 0xffc928, 0x2fbf71, 0x2b6ef2, 0xff5aa5, 0xffffff]) this.emitSpray(p.x, 2, p.dist + 9, 12, { spread: 2.4, up: 6, vs: p.speed * 0.6, color: c });
      }

      // grabación para el fantasma (10 veces por segundo)
      if (race && st === 'play' && !p.finished && this.raceTime >= p.rec.length * 0.1)
        p.rec.push(+p.x.toFixed(2), +p.y.toFixed(2), +p.dist.toFixed(2), +p.steerVis.toFixed(2), +p.tuckVis.toFixed(2), +p.spin.toFixed(2));

      // salto
      if (p.grounded && p.jumpBuf > 0 && p.crashT <= 0 && running && !rocket) {
        p.vy = JUMP_V * (p.power.jump > 0 ? 1.45 : 1); p.grounded = false; p.jumpBuf = 0;
        this.emit('jump', { pid: p.id });
      }

      this.interact(p, dt, st);

      // vertical
      if (rocket) {
        p.y += (ROCKET_Y - p.y) * Math.min(1, dt * 3);
        p.vy = 0; p.grounded = false;
        if (Math.random() < 0.6) this.emitSpray(p.x, p.y + 0.5, p.dist - 0.6, 1, { spread: 0.3, up: 0.5, vs: p.speed * 0.2, color: 0xffb030 });
      } else if (p.grounded) {
        p.y = p.rampH;
      } else {
        const g = p.power.jump > 0 ? GRAVITY * 0.8 : GRAVITY;
        p.vy -= g * dt;
        p.y += p.vy * dt;
        if (p.y <= p.rampH) {
          p.y = p.rampH; p.vy = 0; p.grounded = true;
          this.emitSpray(p.x, 0.1, p.dist, 18, { spread: 1.2, vs: p.speed * 0.6 });
          this.emit('land', { pid: p.id });
          if (p.trick) {
            p.trick = false;
            if (p.spin > Math.PI * 1.7 && st === 'play') { this.gain(p, 75); this.emit('trick', { pid: p.id }); this.emitSpray(p.x, 0.4, p.dist, 26, { spread: 1.4, up: 4, vs: p.speed * 0.6, color: 0x9be8ff }); }
            p.spin = 0;
          }
        }
      }
      p.air = p.grounded ? Math.max(0, p.air - dt * 5) : Math.min(1, p.air + dt * 4);
      // giro de 360° al salir de una rampa
      if (p.trick && !p.grounded) p.spin = Math.min(Math.PI * 2, p.spin + dt * p.spinRate);

      // nieve al cantear y huellas
      if (p.grounded && p.speed > 5 && Math.random() < Math.abs(steer) * 1.2 + tuck * 0.3)
        this.emitSpray(p.x - Math.sign(steer) * 0.3, 0.05, p.dist - 0.6, 2, { spread: 0.6, up: 2.5, vs: p.speed * 0.6 });
      p.trail.add(p.x, p.dist, p.grounded && p.y < 0.05 && p.crashT <= 0);

      p.steerVis = lerp(p.steerVis, steer, Math.min(1, dt * 10));
      p.tuckVis = lerp(p.tuckVis, tuck, Math.min(1, dt * 10));
      this.updateSkier(p, dt);
      this.updateCamera(p, dt);
    }

    // recoger lo que quedó atrás de todos y generar por delante del primero
    const tail = this.tail;
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i];
      if (e.s < tail - BEHIND) { this.despawn(e); this.entities.splice(i, 1); continue; }
      if (e.type.startsWith('pw_')) {
        e.mesh.position.y = e.y + Math.sin(this.time * 3 + e.s) * 0.2;
        e.mesh.userData.ring.rotation.y += dt * 2;
        e.mesh.userData.ring.rotation.x = Math.sin(this.time * 2) * 0.5;
      }
    }
    if (running) this.fillAhead();
    this.updateCoins();
    this.updateGhost();

    let flow = 0;
    for (const p of this.players) flow = Math.max(flow, (p.dist - p.prevDist));
    this.updateParticles(dt, flow);

    if (st === 'play') {
      const done = race
        ? this.players.every(p => p.finished) || (this.firstFinishT != null && this.raceTime - this.firstFinishT > 30)
        : this.players.every(p => !p.alive);
      if (done) { this.state = 'over'; this.overT = 0; }
    }
    if (this.state === 'over') {
      this.overT += dt;
      if (this.overT > 1.4 && !this.overSent) { this.overSent = true; this.emit('over', this.players.map(p => this.stats(p))); }
    }
  }

  interact(p, dt, st) {
    const playing = st === 'play' && p.alive;
    const rocket = p.power.rocket > 0;
    p.rampH = 0;
    for (const e of this.entities) {
      const rel = e.s - p.dist;                         // metros por delante del jugador
      if (rel > 30 || rel < -8) continue;
      if (e.type === 'coin') {
        if (e.taken) continue;
        if (p.power.magnet > 0 && playing && rel < 20 && rel > -1 && Math.abs(e.x - p.x) < 8) {
          const k = Math.min(1, dt * 7);
          e.x += (p.x - e.x) * k; e.y += (p.y + 1 - e.y) * k; e.s += (p.dist - e.s) * k * 0.8;
        }
        const r2 = e.s - p.dist;
        if (playing && Math.abs(r2) < 1.0 && Math.abs(e.x - p.x) < 1.05 && Math.abs(e.y - (p.y + 1.0)) < 1.3) {
          e.taken = true;
          p.coins++;
          this.gain(p, 10);
          this.emitSpray(e.x, e.y, e.s, 6, { spread: 0.5, up: 2, vs: p.speed * 0.8, color: 0xffd23a });
          this.emit('coin', { pid: p.id, coins: p.coins });
        }
      } else if (e.type.startsWith('pw_')) {
        if (!e.taken && playing && Math.abs(rel) < 1.3 && Math.abs(e.x - p.x) < 1.4 && p.y < 3.5) {
          e.taken = true; e.mesh.visible = false;
          this.emitSpray(e.x, 1.3, e.s, 24, { spread: 1, up: 3, vs: p.speed * 0.7, color: new THREE.Color(POWER[e.type.slice(3)].color).getHex() });
          this.givePower(p, e.type.slice(3));
        }
      } else if (e.type === 'gateR' || e.type === 'gateB') {
        if (!e.passed[p.id] && e.s > p.prevDist && e.s <= p.dist && playing) {
          e.passed[p.id] = true;
          if (Math.abs(p.x - e.x) < e.hw && !rocket) {
            const pts = 50 * p.combo;
            this.gain(p, pts); p.gates++;
            this.emit('gate', { pid: p.id, pts: pts * (p.power.x2 > 0 ? 2 : 1), combo: p.combo });
            p.combo = Math.min(10, p.combo + 1);
          } else if (!rocket) { p.combo = 1; this.emit('gateMiss', { pid: p.id }); }
        }
      } else if (e.type === 'boost') {
        if (!e.used?.[p.id] && Math.abs(rel) < BOOST.L / 2 && Math.abs(e.x - p.x) < BOOST.W / 2 + 0.2 && p.y < 0.6 && isRunning(st) && p.alive) {
          (e.used ||= [])[p.id] = true;
          p.boost = 1.8;
          p.speed += 6;
          p.shake = Math.max(p.shake, 0.15);
          this.emitSpray(p.x, 0.2, p.dist, 20, { spread: 0.8, up: 2, vs: p.speed * 0.9, color: 0x7ff0ff });
          if (st === 'play') this.emit('boost', { pid: p.id });
        }
      } else if (e.type === 'ramp') {
        const onX = Math.abs(p.x - e.x) < RAMP.W / 2;
        if (onX && rel <= RAMP.L / 2 && rel >= -RAMP.L / 2 && !rocket) {
          p.rampH = Math.max(p.rampH, RAMP.H * (RAMP.L / 2 - rel) / RAMP.L);
          e.onRamp[p.id] = true;
        } else if (e.onRamp[p.id] && rel < -RAMP.L / 2) {
          e.onRamp[p.id] = false;
          if (!rocket && (p.grounded || p.y > 0.3)) {
            p.vy = 12 + p.speed * 0.05; p.grounded = false; p.y = Math.max(p.y, RAMP.H);
            p.trick = true; p.spin = 0; p.spinRate = Math.PI * 2 / 0.85;
            if (playing) { this.gain(p, 25); this.emit('ramp', { pid: p.id }); }
          }
        } else if (!onX) e.onRamp[p.id] = false;
      } else if (OBST[e.type] && playing && p.crashT <= 0 && !rocket && !e.hitBy?.[p.id]) {
        const o = OBST[e.type];
        const hit = o.hw ? Math.abs(rel) < o.hd + 0.35 && Math.abs(e.x - p.x) < o.hw + 0.3
          : Math.abs(rel) < o.r * 0.8 + 0.3 && Math.abs(e.x - p.x) < o.r * e.mesh.scale.x + 0.3;
        if (hit) {
          if (o.low && p.y > o.h * 0.75) {
            if (!e.cleared?.[p.id]) { (e.cleared ||= [])[p.id] = true; this.gain(p, 10); this.emit('clear', { pid: p.id }); }
          } else if (p.invuln <= 0) { (e.hitBy ||= [])[p.id] = true; this.crash(p, e); }
        } else if (e.s > p.prevDist && e.s <= p.dist && !(e.near ||= [])[p.id] && p.y < 0.5 && p.invuln <= 0) {
          // pasar rozando un obstáculo
          const gap = o.hw ? Math.abs(e.x - p.x) - o.hw : Math.abs(e.x - p.x) - o.r * e.mesh.scale.x;
          if (gap < 0.75) { e.near[p.id] = true; this.gain(p, 15); this.emit('nearMiss', { pid: p.id }); }
        }
      }
    }
  }

  // Fantasma: repite la mejor bajada guardada de esta pista
  setGhost(data) { this.ghostData = data && data.d && data.d.length >= 12 ? data : null; }
  updateGhost() {
    const G = this.ghostData;
    if (!G || this.mode !== 'race') { if (this.ghost) this.ghost.root.visible = false; return; }
    if (!this.ghost) {
      this.ghost = makeSkier(0);
      const gm = new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.38, depthWrite: false });
      this.ghost.root.traverse(o => { if (o.isMesh || o.isPoints) { o.material = gm; o.castShadow = false; } });
      this.track.add(this.ghost.root);
    }
    const d = G.d, n = d.length / 6;
    const tt = this.state === 'play' || this.state === 'over' ? this.raceTime : 0;
    const f = Math.min(n - 1.001, tt / 0.1), i = Math.floor(f), k = f - i, j = Math.min(n - 1, i + 1);
    const at = o => d[i * 6 + o] + (d[j * 6 + o] - d[i * 6 + o]) * k;
    const g = this.ghost;
    g.root.visible = true;
    g.root.position.set(at(0), at(1), -at(2));
    g.root.rotation.z = -at(3) * 0.42;
    g.body.rotation.y = at(5);
    g.pose({ steer: at(3), tuck: at(4), air: at(1) > 0.3 ? 1 : 0, speed: 25, rocket: false, dt: 1 / 60 });
  }
  ghostRecord(p) { return { time: p.finishTime, d: p.rec }; }

  stats(p) {
    return {
      pid: p.id, score: this.score(p), distance: Math.floor(p.dist), coins: p.coins, gates: p.gates, maxKmh: Math.round(p.maxSpeed * 3.6),
      mode: this.mode, track: this.trackDef?.id, finished: p.finished, time: p.finishTime, place: p.place,
    };
  }

  updateCoins() {
    const m = this._m ||= new THREE.Matrix4(), q = this._q ||= new THREE.Quaternion(), v = this._v ||= new THREE.Vector3();
    let k = 0;
    for (const e of this.entities) {
      if (e.type !== 'coin' || e.taken) continue;
      if (k >= 400) break;
      q.setFromAxisAngle(UP, this.time * 4 + e.s * 0.3);
      v.set(e.x, e.y, -e.s);
      this.coinInst.setMatrixAt(k++, m.compose(v, q, ONE));
    }
    this.coinInst.count = k;
    this.coinInst.instanceMatrix.needsUpdate = true;
  }

  autopilot(p) {
    // En el menú el esquiador baja solo esquivando lo que encuentra
    let steer = Math.sin(this.time * 0.6) * 0.5 - p.x / 20;
    for (const e of this.entities) {
      if (!OBST[e.type] && e.type !== 'ramp') continue;
      const rel = e.s - p.dist;
      if (rel > 28 || rel < -1) continue;
      const w = (OBST[e.type]?.hw || 1.2) + 1.5;
      if (Math.abs(e.x - p.x) < w) steer = e.x > p.x ? -1 : 1;
    }
    if (p.speed < 14) p.speed = 14;
    // de vez en cuando, un salto con giro (para lucirse en el menú)
    let jump = false;
    if (this.time > (p.idleJumpAt || 3) && p.grounded) {
      p.idleJumpAt = this.time + 3.5 + Math.random() * 3;
      jump = true; p.trick = true; p.spin = 0; p.spinRate = Math.PI * 2 / 0.62;
    }
    return { steer: clamp(steer, -1, 1), tuck: 0.2, jump };
  }

  updateSkier(p, dt) {
    const s = p.skier;
    s.root.position.set(p.x, p.y, -p.dist);
    s.root.rotation.z = -p.steerVis * 0.42;
    s.root.rotation.y = -p.steerVis * 0.3 - p.vx * 0.01;
    s.body.rotation.x = p.crashT > 0 ? -p.tumble : 0;
    s.body.rotation.y = p.spin;
    s.body.position.y = p.crashT > 0 ? Math.abs(Math.sin(p.tumble)) * 0.6 : 0;
    if (!p.alive && p.crashT <= 0.001) { s.body.rotation.x = -Math.PI / 2; s.body.position.y = 0.2; }
    s.root.visible = !(p.invuln > 0 && Math.floor(p.invuln * 10) % 2 === 0);
    s.pose({ steer: p.steerVis, tuck: p.tuckVis, air: p.air, speed: p.speed, rocket: p.power.rocket > 0, dt });
    p.shieldMesh.visible = p.power.shield > 0;
    if (p.shieldMesh.visible) { p.shieldMesh.rotation.y += dt; p.shieldMesh.material.opacity = 0.6 + Math.sin(this.time * 6) * 0.15 - (p.power.shield < 3 && Math.sin(this.time * 20) > 0 ? 0.45 : 0); }
    s.shadow.position.set(p.x, 0.02, -p.dist + 0.1);
    const sh = 1 / (1 + p.y * 0.5);
    s.shadow.scale.set(0.8 * sh, 1.6 * sh, 1);
  }

  updateCamera(p, dt) {
    const cam = p.camera;
    const V = this._cv ||= new THREE.Vector3(), T = this._ct ||= new THREE.Vector3(), W = this._cw ||= new THREE.Vector3();
    // Menú: la cámara gira despacio alrededor del esquiador (plano de película)
    if (this.state === 'idle') {
      const a = this.time * 0.22 + 0.6;
      const r = 6.2 + Math.sin(this.time * 0.17) * 1.2;
      cam.position.set(p.x + Math.sin(a) * r, 1.7 + Math.sin(this.time * 0.29) * 0.7 + p.y, Math.cos(a) * r);
      cam.lookAt(this.world.localToWorld(T.set(p.x, 1.0 + p.y, 0)));
      const wide = p.camera.aspect > 1.15;
      if (wide !== !!cam.view?.enabled) {
        // en pantallas anchas el esquiador se ve a la derecha, al lado del menú
        if (wide) cam.setViewOffset(1000, 1000 / cam.aspect, -230, 0, 1000, 1000 / cam.aspect); else cam.clearViewOffset();
      }
      if (cam.fov !== 50) { cam.fov = 50; cam.updateProjectionMatrix(); }
      return;
    }
    if (cam.view?.enabled) cam.clearViewOffset();
    p.camX = lerp(p.camX, p.x * 0.75, Math.min(1, dt * 4));
    const sp = clamp(p.speed / 35, 0, 1.5);
    const yLift = p.power.rocket > 0 ? p.y * 0.7 : p.y * 0.35;
    V.set(p.camX, 4.3 + yLift + sp * 0.4, 8.6 + sp * 1.4 - (p.boost > 0 ? 0.8 : 0));
    T.set(p.camX * 0.6 + p.x * 0.4, 1.1 + p.y * 0.5, -8);
    // Al empezar: la cámara baja desde delante del esquiador hasta su espalda
    const k = clamp(this.introT / 2.1, 0, 1);
    if (k < 1) {
      const e = k * k * (3 - 2 * k);
      // grúa: empieza alta y detrás, mostrando la pista que viene, y baja hasta la espalda
      const side = this.players.length > 1 ? (p.id === 0 ? -1 : 1) : 1;
      W.set(p.x + side * 3, 17, 24);
      V.lerpVectors(W, V, e);
      W.set(p.x, 0, -26);
      T.lerpVectors(W, T, e);
    }
    cam.position.copy(V);
    cam.lookAt(this.world.localToWorld(T));
    cam.rotateZ(-p.steerVis * 0.05);
    const fov = (p.baseFov || 60) + sp * 10 + (p.power.rocket > 0 ? 6 : 0) + (p.boost > 0 ? 12 : 0);
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov = lerp(cam.fov, fov, Math.min(1, dt * (p.boost > 0 ? 6 : 3))); cam.updateProjectionMatrix(); }
    if (p.shake > 0) { p.shake = Math.max(0, p.shake - dt); cam.position.x += rand(-1, 1) * p.shake * 0.4; cam.position.y += rand(-1, 1) * p.shake * 0.4; }
  }

  render() {
    const r = this.renderer, H = this.h || 1, n = this.players.length;
    r.setScissorTest(n > 1);
    this.players.forEach((p, i) => {
      const v = this.views[i];
      if (!v) return;
      this.track.position.z = p.dist;
      this.forest.position.z = ((p.dist % PERIOD) + PERIOD) % PERIOD;
      this.groundTex.offset.y = (p.dist / 10) % 1;
      const su = this.snow.material.uniforms;
      su.uFlow.value = p.dist % 110;
      su.uScale.value = v.h * this.ratio * 0.9;
      const y = H - v.y - v.h;                          // WebGL: origen abajo
      r.setViewport(v.x, y, v.w, v.h);
      r.setScissor(v.x, y, v.w, v.h);
      r.render(this.scene, p.camera);
    });
  }
}

// Huellas de los esquís en la nieve: tiras finas detrás del esquiador
class Trail {
  constructor(N = 140) {
    this.N = N;
    this.pts = [];
    this.pos = new Float32Array((N - 1) * 2 * 6 * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xa9bfdc, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }
  reset() { this.pts = []; this.pos.fill(0); this.mesh.geometry.attributes.position.needsUpdate = true; }
  add(x, s, on) {
    const last = this.pts[this.pts.length - 1];
    if (last && s - last.s < 0.7 && last.on === on) return;
    this.pts.push({ x, s, on });
    if (this.pts.length > this.N) this.pts.shift();
    const P = this.pos;
    P.fill(0);
    let k = 0;
    const w = 0.055;
    for (let i = 1; i < this.pts.length; i++) {
      const a = this.pts[i - 1], b = this.pts[i];
      if (!a.on || !b.on) { k += 36; continue; }
      for (const off of [-0.17, 0.17]) {
        const ax = a.x + off, bx = b.x + off, y = 0.015;
        const quad = [ax - w, y, -a.s, ax + w, y, -a.s, bx + w, y, -b.s, ax - w, y, -a.s, bx + w, y, -b.s, bx - w, y, -b.s];
        P.set(quad, k); k += 18;
      }
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}
