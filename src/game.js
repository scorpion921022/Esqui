// Escena 3D y reglas del juego. El esquiador se queda en z = 0 y el mundo se desplaza hacia él.
import * as THREE from 'three';
import { geos, flatMat, gateGeo, coinGeo, coinMat, coinEdge, makeSkier, RAMP } from './models.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

const SPAWN_Z = -190;      // donde aparecen las cosas
const DESPAWN_Z = 16;
const TRACK = 12.5;        // medio ancho de la pista
const SLOPE = -0.14;       // inclinación visual de la ladera (rad)
const LANES = [-10.5, -7, -3.5, 0, 3.5, 7, 10.5];
const GRAVITY = 22;
const JUMP_V = 7.8;

// Obstáculos: r = radio de choque; low = se puede saltar (con altura h)
const OBST = {
  tree: { r: 0.95, low: false },
  snowman: { r: 0.8, low: false },
  rock: { r: 1.05, low: true, h: 0.85 },
  log: { hw: 2.5, hd: 0.38, low: true, h: 0.75 },
};

export class Game {
  constructor(canvas) {
    const mobile = matchMedia('(pointer: coarse)').matches;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.75));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.background = skyTexture();
    this.scene.fog = new THREE.Fog(0xdfeefc, 70, 210);
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.1, 600);

    this.scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x8aa2c4, 1.35));
    const sun = new THREE.DirectionalLight(0xfff3df, 1.6);
    sun.position.set(-30, 60, 25);
    this.scene.add(sun);

    this.addMountains();

    // Todo lo de la ladera va dentro de un grupo inclinado: lo lejano queda más abajo (cuesta abajo).
    this.world = new THREE.Group();
    this.world.rotation.x = SLOPE;
    this.scene.add(this.world);
    this.world.add(this.camera);

    this.addGround();
    this.addBorders();
    this.addParticles();

    this.skier = makeSkier();
    this.world.add(this.skier.root, this.skier.shadow);

    this.pools = {};
    this.entities = [];
    this.listeners = {};
    this.state = 'idle';
    this.resetRun();
    this.prefill();
    this.camX = 0;
    this.time = 0;
  }

  on(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
  emit(ev, data) { for (const fn of this.listeners[ev] || []) fn(data); }

  resize(w, h) {
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // En vertical (teléfono) abrir el campo de visión para ver la pista entera
    this.baseFov = w / h < 0.8 ? 78 : w / h < 1.2 ? 68 : 60;
    this.camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------ escenario
  addMountains() {
    const g = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color: 0xb7c9e2, flatShading: true, fog: false });
    const snow = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true, fog: false });
    for (let i = 0; i < 14; i++) {
      const h = rand(70, 150), r = rand(60, 110);
      const x = (i - 6.5) * 70 + rand(-20, 20), z = -460 - rand(0, 80);
      const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mat);
      m.position.set(x, h / 2 - 70, z); m.rotation.y = rand(0, 3);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.35, h * 0.35, 6), snow);
      cap.position.y = h * 0.33; m.add(cap);
      g.add(m);
    }
    this.scene.add(g);
  }

  addGround() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#f2f7fd'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
      x.fillStyle = Math.random() < 0.5 ? 'rgba(180,205,235,0.25)' : 'rgba(255,255,255,0.8)';
      x.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    x.strokeStyle = 'rgba(160,190,225,0.35)'; x.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const px = rand(10, 246); x.beginPath(); x.moveTo(px, 0); x.lineTo(px + rand(-6, 6), 256); x.stroke(); }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(9, 44);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.groundTex = tex;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 440), new THREE.MeshLambertMaterial({ map: tex }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.z = -180;
    this.world.add(ground);
  }

  addBorders() {
    // Bosque a los lados y postes naranjas que marcan la pista (InstancedMesh: 2 llamadas de dibujo)
    const N = 170;
    this.forest = new THREE.InstancedMesh(geos.tree, flatMat, N);
    this.forestData = [];
    for (let i = 0; i < N; i++) {
      const side = i % 2 ? 1 : -1;
      this.forestData.push({ x: side * (TRACK + 2.5 + Math.pow(Math.random(), 1.6) * 30), z: rand(-300, 20), s: rand(0.8, 1.7), r: rand(0, 6) });
    }
    const P = 2 * 50;
    this.poles = new THREE.InstancedMesh(geos.pole, flatMat, P);
    this.poleData = [];
    for (let i = 0; i < P; i++) this.poleData.push({ x: (i % 2 ? 1 : -1) * (TRACK + 1.2), z: -Math.floor(i / 2) * 6.4 + 12 });
    this.world.add(this.forest, this.poles);
    this.moveBorders(0);
  }

  moveBorders(dz) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    this.forestData.forEach((d, i) => {
      d.z += dz;
      if (d.z > 22) { d.z -= 320; d.x = Math.sign(d.x) * (TRACK + 2.5 + Math.pow(Math.random(), 1.6) * 30); }
      q.setFromAxisAngle(up, d.r); s.setScalar(d.s); p.set(d.x, 0, d.z);
      this.forest.setMatrixAt(i, m.compose(p, q, s));
    });
    this.forest.instanceMatrix.needsUpdate = true;
    q.identity(); s.setScalar(1);
    this.poleData.forEach((d, i) => {
      d.z += dz;
      if (d.z > 14) d.z -= 50 * 6.4;
      p.set(d.x, 0, d.z);
      this.poles.setMatrixAt(i, m.compose(p, q, s));
    });
    this.poles.instanceMatrix.needsUpdate = true;
  }

  addParticles() {
    // Nieve levantada por los esquís
    const N = 360;
    this.spray = { n: N, i: 0, p: new Float32Array(N * 3), v: new Float32Array(N * 3), life: new Float32Array(N) };
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.spray.p, 3));
    this.sprayPts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: 0.9, depthWrite: false }));
    this.sprayPts.frustumCulled = false;
    this.world.add(this.sprayPts);
    for (let i = 0; i < N; i++) this.spray.p[i * 3 + 1] = -99;

    // Copos que caen
    const F = 500;
    this.flakes = new Float32Array(F * 3);
    for (let i = 0; i < F; i++) { this.flakes[i * 3] = rand(-40, 40); this.flakes[i * 3 + 1] = rand(0, 22); this.flakes[i * 3 + 2] = rand(-90, 15); }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.BufferAttribute(this.flakes, 3));
    this.flakePts = new THREE.Points(fg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.85, depthWrite: false }));
    this.flakePts.frustumCulled = false;
    this.world.add(this.flakePts);
  }

  emitSpray(x, y, z, n, spread = 1, up = 3) {
    const s = this.spray;
    for (let k = 0; k < n; k++) {
      const i = s.i; s.i = (s.i + 1) % s.n;
      s.p[i * 3] = x + rand(-0.3, 0.3); s.p[i * 3 + 1] = y + rand(0, 0.2); s.p[i * 3 + 2] = z + rand(-0.4, 0.4);
      s.v[i * 3] = rand(-spread, spread) * 3; s.v[i * 3 + 1] = rand(up * 0.4, up); s.v[i * 3 + 2] = rand(1, 5);
      s.life[i] = rand(0.4, 0.9);
    }
  }

  updateParticles(dt, dz) {
    const s = this.spray;
    for (let i = 0; i < s.n; i++) {
      if (s.life[i] <= 0) continue;
      s.life[i] -= dt;
      s.v[i * 3 + 1] -= 9 * dt;
      s.p[i * 3] += s.v[i * 3] * dt;
      s.p[i * 3 + 1] += s.v[i * 3 + 1] * dt;
      s.p[i * 3 + 2] += s.v[i * 3 + 2] * dt + dz;
      if (s.life[i] <= 0 || s.p[i * 3 + 1] < 0) { s.life[i] = 0; s.p[i * 3 + 1] = -99; }
    }
    this.sprayPts.geometry.attributes.position.needsUpdate = true;
    const f = this.flakes;
    for (let i = 0; i < f.length; i += 3) {
      f[i + 1] -= 1.6 * dt;
      f[i] += Math.sin(this.time + i) * 0.3 * dt;
      f[i + 2] += dz * 0.9;
      if (f[i + 1] < 0 || f[i + 2] > 15) { f[i] = rand(-40, 40); f[i + 1] = rand(8, 22); f[i + 2] = rand(-90, -10); }
    }
    this.flakePts.geometry.attributes.position.needsUpdate = true;
  }

  // ------------------------------------------------------------ entidades
  obtain(type) {
    const pool = (this.pools[type] ||= []);
    let mesh = pool.pop();
    if (!mesh) {
      if (type === 'coin') {
        mesh = new THREE.Mesh(coinGeo, coinMat);
        mesh.add(new THREE.Mesh(coinEdge, coinMat));
      } else if (type === 'gateR' || type === 'gateB') {
        mesh = new THREE.Mesh(gateGeo(3.2, type === 'gateR' ? 0xe23a3a : 0x2b6ef2), flatMat);
      } else mesh = new THREE.Mesh(geos[type], flatMat);
      this.world.add(mesh);
    }
    mesh.visible = true;
    mesh.rotation.set(0, 0, 0);
    mesh.scale.setScalar(1);
    return mesh;
  }

  spawn(type, x, z, extra = {}) {
    const mesh = this.obtain(type);
    const e = { type, x, z, y: 0, mesh, ...extra };
    if (type === 'coin') { e.y = extra.y ?? 1.0; }
    if (type === 'tree') mesh.rotation.y = rand(0, 6);
    if (type === 'tree' || type === 'snowman') mesh.scale.setScalar(rand(0.95, 1.15));
    if (type === 'rock') mesh.rotation.y = rand(-0.4, 0.4);
    mesh.position.set(x, e.y, z);
    this.entities.push(e);
    return e;
  }

  despawn(e) {
    e.mesh.visible = false;
    this.pools[e.type].push(e.mesh);
  }

  clearEntities() {
    for (const e of this.entities) this.despawn(e);
    this.entities = [];
  }

  // Coloca una "fila" de cosas en z y devuelve los metros que ocupa
  spawnRow(z) {
    const d = clamp(this.distance / 2500, 0, 1);
    const early = this.distance < 120 && this.state === 'play';
    const r = Math.random();
    const weights = [
      ['trees', 0.30], ['rocks', 0.15], ['log', this.distance > 150 ? 0.10 : 0.02], ['coins', 0.20],
      ['gate', 0.12], ['ramp', this.distance > 250 ? 0.07 : 0.0], ['mix', 0.06 + d * 0.12],
    ];
    let total = weights.reduce((a, w) => a + w[1], 0), acc = 0, kind = 'coins';
    for (const [k, w] of weights) { acc += w / total; if (r <= acc) { kind = k; break; } }
    if (early && (kind === 'mix' || kind === 'log')) kind = 'trees';

    const freeWindow = () => { const w = Math.floor(rand(0, LANES.length - 1)); return [w, w + 1]; };
    const blockLanes = (n, types) => {
      const free = freeWindow();
      const lanes = LANES.map((_, i) => i).filter(i => !free.includes(i)).sort(() => Math.random() - 0.5).slice(0, n);
      for (const i of lanes) this.spawn(pick(types), LANES[i] + rand(-0.8, 0.8), z + rand(-3, 3));
      return free;
    };

    switch (kind) {
      case 'trees': {
        const n = early ? 1 : 1 + Math.floor(Math.random() * (1.6 + d * 2.6));
        const free = blockLanes(Math.min(n, 4), ['tree', 'tree', 'snowman']);
        if (Math.random() < 0.5) for (let k = 0; k < 3; k++) this.spawn('coin', LANES[free[0]] + 1.75, z - k * 3);
        return lerp(30, 17, d) + rand(0, 8);
      }
      case 'rocks': {
        blockLanes(1 + Math.floor(Math.random() * (1 + d * 2)), ['rock']);
        return lerp(26, 15, d) + rand(0, 6);
      }
      case 'log': {
        const x = pick([-7, -3.5, 0, 3.5, 7]);
        this.spawn('log', x, z);
        this.spawn('coin', x, z - 0.5, { y: 2.2 });
        if (d > 0.3 && Math.random() < 0.6) this.spawn('tree', x + (x > 0 ? -6 : 6), z + rand(-2, 2));
        return lerp(28, 17, d) + rand(0, 6);
      }
      case 'coins': {
        const n = 6 + Math.floor(Math.random() * 4);
        const x0 = rand(-8, 8), amp = rand(0, 4), ph = rand(0, 6);
        for (let k = 0; k < n; k++) this.spawn('coin', clamp(x0 + Math.sin(ph + k * 0.55) * amp, -11, 11), z - k * 3.2);
        if (d > 0.2 && Math.random() < 0.5) this.spawn('rock', clamp(x0 + rand(5, 8) * (x0 > 0 ? -1 : 1), -11, 11), z - n * 1.6);
        return n * 3.2 + lerp(20, 12, d);
      }
      case 'gate': {
        const x = rand(-7.5, 7.5);
        const g = this.spawn(this.gateFlip ? 'gateR' : 'gateB', x, z, { hw: 3.2 });
        this.gateFlip = !this.gateFlip;
        g.passed = false;
        this.spawn('coin', x, z + 2.5);
        if (d > 0.15) this.spawn(pick(['tree', 'rock']), clamp(x + (x > 0 ? -1 : 1) * rand(6.5, 9), -11.5, 11.5), z + rand(-2, 2));
        return lerp(30, 20, d) + rand(0, 6);
      }
      case 'ramp': {
        const x = rand(-6, 6);
        this.spawn('ramp', x, z, { onRamp: false });
        for (let k = 0; k < 7; k++) {
          const dzk = RAMP.L / 2 + 3 + k * 3.3, tt = dzk / 22;
          this.spawn('coin', x, z - dzk, { y: 1.2 + RAMP.H + 12 * tt - 0.5 * GRAVITY * tt * tt + 1 });
        }
        return 44 + lerp(14, 6, d);
      }
      default: { // mix: obstáculos bajos y altos juntos
        const free = blockLanes(2 + Math.floor(d * 2), ['tree', 'rock', 'snowman', 'rock']);
        this.spawn('coin', LANES[free[1]], z - 1, { y: 1 });
        return lerp(30, 18, d) + rand(0, 6);
      }
    }
  }

  prefill() {
    this.clearEntities();
    this.spawnCursor = this.distance + 45;   // metros recorridos en los que aparece la próxima fila
    this.fillAhead();
  }

  fillAhead() {
    while (this.spawnCursor - this.distance < -SPAWN_Z) {
      const z = -(this.spawnCursor - this.distance);
      this.spawnCursor += this.spawnRow(z);
    }
  }

  // ------------------------------------------------------------ partida
  resetRun() {
    this.player = { x: 0, vx: 0, y: 0, vy: 0, grounded: true, speed: 0, crashT: 0, invuln: 0, jumpBuf: 0, air: 0, tumble: 0 };
    this.distance = 0;
    this.coins = 0;
    this.bonus = 0;
    this.lives = 3;
    this.combo = 1;
    this.gates = 0;
    this.maxSpeed = 0;
    this.overT = 0;
  }

  get score() { return Math.floor(this.distance) + this.coins * 10 + this.bonus; }

  startRun() {
    this.resetRun();
    this.prefill();
    this.state = 'countdown';
  }

  go() { this.state = 'play'; this.player.speed = 10; }

  crash() {
    const p = this.player;
    this.lives--;
    p.crashT = 1.3;
    p.tumble = 0;
    this.combo = 1;
    this.shake = 0.5;
    this.emitSpray(p.x, 0.3, 0, 40, 1.6, 5);
    this.emit('crash', { lives: this.lives });
    if (this.lives <= 0) { this.state = 'over'; this.overT = 0; }
  }

  // ctl: { steer, tuck, jump }  — dt en segundos
  update(dt, ctl) {
    this.time += dt;
    const p = this.player;
    const st = this.state;
    const moving = st === 'play' || st === 'idle' || st === 'over';
    if (st === 'idle') ctl = this.autopilot();

    let steer = clamp(ctl.steer || 0, -1, 1), tuck = clamp(ctl.tuck || 0, 0, 1);
    if (ctl.jump) p.jumpBuf = 0.22;
    p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    if (st !== 'play' && st !== 'idle') { steer = 0; tuck = 0; p.jumpBuf = 0; }

    if (p.crashT > 0) {
      p.crashT -= dt;
      steer = 0; tuck = 0;
      p.speed = Math.max(0, p.speed - 28 * dt);
      p.tumble += dt * 9;
      if (p.crashT <= 0) { p.tumble = 0; if (this.lives > 0) { p.speed = Math.max(p.speed, 9); p.invuln = 2; } }
    }
    p.invuln = Math.max(0, p.invuln - dt);

    if (moving) {
      // velocidad: aumenta con la distancia; agacharse acelera; girar fuerte frena
      const base = 17 + Math.min(18, this.distance / 110);
      const target = (st === 'over' || p.crashT > 0) ? 0 : base * (1 + 0.45 * tuck) - Math.abs(steer) * 4;
      const rate = target > p.speed ? 4 + tuck * 3 : 7;
      p.speed += clamp(target - p.speed, -rate * dt, rate * dt);
    }
    this.maxSpeed = Math.max(this.maxSpeed, p.speed);

    // lateral
    const tv = steer * (7 + p.speed * 0.33);
    p.vx += (tv - p.vx) * Math.min(1, dt * (p.grounded ? 8 : 2.5));
    p.x += p.vx * dt;
    if (Math.abs(p.x) > TRACK) {
      p.x = Math.sign(p.x) * TRACK; p.vx *= -0.3; p.speed *= 1 - dt * 1.2;
      if (Math.random() < 0.5) this.emitSpray(p.x, 0.1, 0, 2, 1, 2);
    }

    const dz = moving ? p.speed * dt : 0;
    this.distance += dz;

    // salto
    if (p.grounded && p.jumpBuf > 0 && p.crashT <= 0 && moving) {
      p.vy = JUMP_V; p.grounded = false; p.jumpBuf = 0;
      this.emit('jump');
    }

    // entidades
    let rampH = 0;
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i];
      const prevZ = e.z;
      e.z += dz;
      e.mesh.position.z = e.z;
      if (e.type === 'coin') {
        e.mesh.rotation.y += dt * 4;
        if (!e.taken && Math.abs(e.z) < 1.0 && Math.abs(e.x - p.x) < 1.05 && Math.abs(e.y - (p.y + 1.0)) < 1.3) {
          e.taken = true; e.mesh.visible = false;
          this.coins++;
          this.emit('coin', { coins: this.coins });
        }
      } else if (e.type === 'gateR' || e.type === 'gateB') {
        if (!e.passed && prevZ < 0 && e.z >= 0 && st === 'play') {
          e.passed = true;
          if (Math.abs(p.x - e.x) < e.hw) {
            const pts = 50 * this.combo;
            this.bonus += pts; this.gates++;
            this.emit('gate', { pts, combo: this.combo });
            this.combo = Math.min(10, this.combo + 1);
          } else { this.combo = 1; this.emit('gateMiss'); }
        }
      } else if (e.type === 'ramp') {
        const local = -e.z;                                 // posición del jugador en la rampa
        const onX = Math.abs(p.x - e.x) < RAMP.W / 2;
        if (onX && local <= RAMP.L / 2 && local >= -RAMP.L / 2) {
          rampH = Math.max(rampH, RAMP.H * (RAMP.L / 2 - local) / RAMP.L);
          e.onRamp = true;
        } else if (e.onRamp && local < -RAMP.L / 2) {
          e.onRamp = false;
          if (p.grounded || p.y > 0.3) { p.vy = 12 + p.speed * 0.05; p.grounded = false; p.y = Math.max(p.y, RAMP.H); this.bonus += 25; this.emit('ramp'); }
        } else if (!onX) e.onRamp = false;
      } else if (OBST[e.type] && !e.hit && p.crashT <= 0 && (st === 'play')) {
        const o = OBST[e.type];
        const hit = o.hw ? Math.abs(e.z) < o.hd + 0.35 && Math.abs(e.x - p.x) < o.hw + 0.3
          : Math.abs(e.z) < o.r * 0.8 + 0.3 && Math.abs(e.x - p.x) < o.r * (e.mesh.scale.x) + 0.3;
        if (hit) {
          if (o.low && p.y > o.h * 0.75) { if (!e.cleared) { e.cleared = true; this.bonus += 10; this.emit('clear'); } }
          else if (p.invuln <= 0) { e.hit = true; this.crash(); }
        }
      }
      if (e.z > DESPAWN_Z) { this.despawn(e); this.entities.splice(i, 1); }
    }

    // vertical
    if (p.grounded) {
      if (rampH > 0) p.y = rampH;
      else p.y = 0;
    } else {
      p.vy -= GRAVITY * dt;
      p.y += p.vy * dt;
      if (p.y <= rampH) {
        p.y = rampH; p.vy = 0; p.grounded = true;
        this.emitSpray(p.x, 0.1, 0, 18, 1.2, 3);
        this.emit('land');
      }
    }
    p.air = p.grounded ? Math.max(0, p.air - dt * 5) : Math.min(1, p.air + dt * 4);

    if (moving) { this.fillAhead(); this.moveBorders(dz); this.groundTex.offset.y += dz / 10; }

    // nieve al cantear
    if (p.grounded && p.speed > 5 && Math.random() < Math.abs(steer) * 1.2 + tuck * 0.3)
      this.emitSpray(p.x - Math.sign(steer) * 0.3, 0.05, 0.6, 2, 0.6, 2.5);
    this.updateParticles(dt, dz);

    if (st === 'over') { this.overT += dt; if (this.overT > 1.4 && !this.overSent) { this.overSent = true; this.emit('over', this.stats()); } }
    else this.overSent = false;

    this.steerVis = lerp(this.steerVis || 0, steer, Math.min(1, dt * 10));
    this.tuckVis = lerp(this.tuckVis || 0, tuck, Math.min(1, dt * 10));
    this.updateSkier(dt);
    this.updateCamera(dt);
  }

  stats() {
    return { score: this.score, distance: Math.floor(this.distance), coins: this.coins, gates: this.gates, maxKmh: Math.round(this.maxSpeed * 3.6) };
  }

  autopilot() {
    // En el menú el esquiador baja solo esquivando lo que encuentra
    const p = this.player;
    let steer = Math.sin(this.time * 0.6) * 0.5 - p.x / 20;
    for (const e of this.entities) {
      if (!OBST[e.type] && e.type !== 'ramp') continue;
      if (e.z < -28 || e.z > 1) continue;
      const w = (OBST[e.type]?.hw || 1.2) + 1.5;
      if (Math.abs(e.x - p.x) < w) steer = e.x > p.x ? -1 : 1;
    }
    if (p.speed < 14) p.speed = 14;
    return { steer: clamp(steer, -1, 1), tuck: 0.2, jump: false };
  }

  updateSkier(dt) {
    const p = this.player, s = this.skier;
    s.root.position.set(p.x, p.y, 0);
    s.root.rotation.z = -this.steerVis * 0.42;
    s.root.rotation.y = -this.steerVis * 0.3 - p.vx * 0.01;
    s.body.rotation.x = p.crashT > 0 ? -p.tumble : 0;
    s.body.position.y = p.crashT > 0 ? Math.abs(Math.sin(p.tumble)) * 0.6 : 0;
    s.root.visible = !(p.invuln > 0 && Math.floor(p.invuln * 10) % 2 === 0);
    s.pose({ steer: this.steerVis, tuck: this.tuckVis, air: p.air, dt });
    s.shadow.position.set(p.x, 0.02, 0.1);
    const sh = 1 / (1 + p.y * 0.5);
    s.shadow.scale.set(0.8 * sh, 1.6 * sh, 1);
  }

  updateCamera(dt) {
    const p = this.player;
    this.camX = lerp(this.camX, p.x * 0.75, Math.min(1, dt * 4));
    const sp = clamp(p.speed / 35, 0, 1.3);
    const cam = this.camera;
    cam.position.set(this.camX, 4.3 + p.y * 0.35 + sp * 0.4, 8.6 + sp * 1.4);
    const target = this.world.localToWorld(new THREE.Vector3(this.camX * 0.6 + p.x * 0.4, 1.1 + p.y * 0.4, -8));
    cam.lookAt(target);
    cam.rotateZ(-this.steerVis * 0.05);
    const fov = (this.baseFov || 60) + sp * 10;
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov = lerp(cam.fov, fov, Math.min(1, dt * 3)); cam.updateProjectionMatrix(); }
    if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt); cam.position.x += rand(-1, 1) * this.shake * 0.4; cam.position.y += rand(-1, 1) * this.shake * 0.4; }
  }

  render() { this.renderer.render(this.scene, this.camera); }
}

function skyTexture() {
  const c = document.createElement('canvas'); c.width = 2; c.height = 256;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#4f8fe0'); g.addColorStop(0.55, '#a9cdf5'); g.addColorStop(1, '#eef6ff');
  x.fillStyle = g; x.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
