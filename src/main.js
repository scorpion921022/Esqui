// Esquí con inclinación del cuerpo — arranque, pantallas y bucle principal.
import { Game } from './game.js';
import { PoseTracker, cameraSupport } from './pose.js';
import { MotionController } from './motion.js';
import { ManualInput } from './input.js';
import { Sfx } from './audio.js';
import { localBest, saveLocalBest, fetchTop, submitScore } from './records.js';

const $ = id => document.getElementById(id);
const canvas = $('scene');
const game = new Game(canvas);
const tracker = new PoseTracker();
const motion = new MotionController();
const manual = new ManualInput(canvas);
const sfx = new Sfx();

let mode = 'manual';           // 'camera' | 'manual'
let screen = 'menu';
let lastJumps = 0;
let lostSince = 0, seenSince = 0;
let autoPaused = false;
const tests = { left: false, right: false, tuck: false, jump: false };
let testsDoneAt = 0;

motion.sensitivity = Number(localStorage.getItem('esqui.sens') || 1.3);
$('sens').value = motion.sensitivity;
$('name').value = localStorage.getItem('esqui.name') || '';
$('best').textContent = localBest();

// ------------------------------------------------------------ pantallas
const SCREENS = ['menu', 'calib', 'pause', 'over', 'help', 'topScreen'];
function show(name) {
  screen = name;
  for (const s of SCREENS) $(s).hidden = s !== name;
  $('hud').hidden = !['play', 'pause', 'countdown'].includes(name);
  document.body.dataset.screen = name;
}
show('menu');

function placeVideo(where) {
  const box = where === 'calib' ? document.querySelector('#calib .cam') : document.querySelector('#pip .cam');
  if (tracker.video.parentElement !== box) box.appendChild(tracker.video);
  $('pip').hidden = !(where === 'pip' && mode === 'camera' && localStorage.getItem('esqui.pip') !== '0');
  if (tracker.video.paused && tracker.stream) tracker.video.play().catch(() => {});
}

// ------------------------------------------------------------ menú
const support = cameraSupport();
if (support !== 'ok') {
  const w = $('camWarn');
  w.hidden = false;
  w.innerHTML = support === 'insecure'
    ? 'La cámara solo funciona con <b>https://</b> (o en <b>localhost</b>). En la red local abre la dirección <b>https://…:8443</b> que muestra el servidor e instala su certificado (<a href="esqui-ca.crt">esqui-ca.crt</a>). En Render ya va con HTTPS.'
    : 'Este navegador no permite usar la cámara. Prueba con Chrome, Edge, Firefox o Safari actualizados.';
}

function updateMute() { $('btnMute').textContent = sfx.muted ? '🔇 Sonido' : '🔊 Sonido'; }
updateMute();
$('btnMute').onclick = () => { sfx.unlock(); sfx.setMuted(!sfx.muted); updateMute(); };
$('name').oninput = () => localStorage.setItem('esqui.name', $('name').value.trim());
$('btnHelp').onclick = () => show('help');
$('btnHelpBack').onclick = () => show('menu');
$('btnTop').onclick = async () => { show('topScreen'); renderTop($('topList2'), await fetchTop()); };
$('btnTopBack').onclick = () => show('menu');

$('btnKeys').onclick = () => {
  sfx.unlock();
  mode = 'manual';
  tracker.stop();
  startRun();
};

$('btnCam').onclick = async () => {
  sfx.unlock();
  if (support !== 'ok') { $('camWarn').classList.add('shake'); setTimeout(() => $('camWarn').classList.remove('shake'), 500); return; }
  mode = 'camera';
  show('calib');
  placeVideo('calib');
  beginCalibration();
  try {
    await tracker.start(msg => { if (msg) $('calibMsg').textContent = msg; });
    $('camInfo').textContent = `Detector: ${tracker.delegate}. Todo se procesa en este dispositivo; el vídeo no sale de aquí.`;
  } catch (e) {
    console.error(e);
    $('calibMsg').textContent = e.name === 'NotAllowedError' ? 'No hay permiso para usar la cámara. Actívalo en el navegador y vuelve a intentarlo.'
      : e.name === 'NotFoundError' ? 'No encuentro ninguna cámara en este dispositivo.'
      : 'No pude iniciar la cámara o el detector: ' + (e.message || e);
  }
};

// ------------------------------------------------------------ calibración
function beginCalibration() {
  motion.startCalibration();
  lastJumps = 0;
  Object.keys(tests).forEach(k => (tests[k] = false));
  testsDoneAt = 0;
  document.querySelectorAll('#tests li').forEach(li => li.classList.remove('done'));
  $('tests').hidden = true;
  $('btnGo').disabled = true;
  $('calibBar').style.width = '0%';
}
$('btnRecal').onclick = beginCalibration;
$('btnBack').onclick = () => { tracker.stop(); show('menu'); };
$('btnGo').onclick = () => startRun();
$('sens').oninput = () => { motion.sensitivity = Number($('sens').value); localStorage.setItem('esqui.sens', $('sens').value); };

function updateCalibration(now) {
  const t = now / 1000;
  const seen = t - motion.seenAt < 0.5;
  let msg;
  if (!tracker.running) return;
  if (!motion.calibrated) {
    if (!tracker.landmarks) msg = 'No te veo. Colócate delante de la cámara, a unos 2 metros.';
    else if (!seen) msg = 'Que se vean bien tus dos hombros.';
    else if (!motion.hipsVisible) msg = 'Aléjate un poco más: no veo tus caderas. Quédate quieto…';
    else msg = 'Quédate quieto y derecho…';
    $('calibBar').style.width = `${Math.round(motion.progress * 100)}%`;
  } else {
    $('calibBar').style.width = '100%';
    $('tests').hidden = false;
    $('btnGo').disabled = false;
    msg = seen ? '¡Listo! Prueba los movimientos o pulsa «¡A esquiar!»' : 'No te veo: vuelve al encuadre.';
    const mark = k => { if (!tests[k]) { tests[k] = true; document.querySelector(`#tests li[data-t="${k}"]`).classList.add('done'); sfx.coin(); } };
    if (motion.steer < -0.6) mark('left');
    if (motion.steer > 0.6) mark('right');
    if (motion.tuck > 0.6) mark('tuck');
    if (motion.jumps > lastJumps) { lastJumps = motion.jumps; mark('jump'); }
    $('calibDot').style.left = `${50 + motion.steer * 46}%`;
    $('calibDot').classList.toggle('tuck', motion.tuck > 0.5);
    if (Object.values(tests).every(Boolean)) {
      if (!testsDoneAt) testsDoneAt = now;
      msg = '¡Perfecto! Empezamos…';
      if (now - testsDoneAt > 1200) startRun();
    }
  }
  $('calibMsg').textContent = msg;
}

// ------------------------------------------------------------ partida
let countT = 0, countN = 0;
function startRun() {
  game.startRun();
  lastJumps = motion.jumps;
  autoPaused = false;
  updateHud(true);
  beginCountdown();
}

function beginCountdown() {
  show('countdown');
  $('hud').hidden = false;
  placeVideo('pip');
  if (game.state !== 'countdown') game.state = 'countdown';
  countN = 3; countT = performance.now();
  $('countdown').hidden = false;
  $('countdown').textContent = '3';
  sfx.beep(false);
}

function tickCountdown(now) {
  if (screen !== 'countdown') return;
  if (now - countT > 700) {
    countT = now; countN--;
    if (countN > 0) { $('countdown').textContent = String(countN); sfx.beep(false); restartAnim($('countdown')); }
    else if (countN === 0) { $('countdown').textContent = '¡YA!'; sfx.beep(true); restartAnim($('countdown')); game.go(); }
    else { $('countdown').hidden = true; show('play'); }
  }
}
function restartAnim(el) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }

function pause(reason) {
  if (game.state !== 'play') return;
  game.state = 'paused';
  autoPaused = reason === 'lost';
  $('pauseTitle').textContent = autoPaused ? 'No te veo' : 'Pausa';
  $('pauseMsg').textContent = autoPaused ? 'Vuelve delante de la cámara y seguimos solos.' : '';
  $('btnRecal2').hidden = mode !== 'camera';
  show('pause');
  placeVideo('pip');
}
function resume() { lastJumps = motion.jumps; beginCountdown(); }
$('btnPause').onclick = () => pause('user');
$('btnResume').onclick = resume;
$('btnQuit').onclick = () => { game.state = 'idle'; game.resetRun(); game.prefill(); tracker.stop(); show('menu'); };
$('btnRecal2').onclick = () => { game.state = 'idle'; show('calib'); placeVideo('calib'); beginCalibration(); };
$('btnAgain').onclick = () => { if (mode === 'camera' && !tracker.running) { $('btnCam').click(); return; } startRun(); };
$('btnMenu').onclick = () => { game.state = 'idle'; game.resetRun(); game.prefill(); tracker.stop(); show('menu'); $('best').textContent = localBest(); };
$('pip').onclick = () => { localStorage.setItem('esqui.pip', '0'); $('pip').hidden = true; };
addEventListener('keydown', e => {
  if (e.code === 'KeyP' || e.code === 'Escape') { if (screen === 'play') pause('user'); else if (screen === 'pause') resume(); }
  if (e.code === 'KeyC' && mode === 'camera') { const on = $('pip').hidden; localStorage.setItem('esqui.pip', on ? '1' : '0'); $('pip').hidden = !on; }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) pause('user'); });

// ------------------------------------------------------------ eventos del juego → sonido y avisos
let toastTimer = 0;
function toast(text, cls = '') {
  const el = $('toast');
  el.textContent = text; el.className = 'toast show ' + cls;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = 'toast'), 900);
}
game.on('coin', () => sfx.coin());
game.on('gate', ({ pts, combo }) => { sfx.gate(combo); toast(`Puerta +${pts}`, 'good'); });
game.on('gateMiss', () => { sfx.miss(); toast('Puerta fallada', 'bad'); });
game.on('jump', () => sfx.jump());
game.on('land', () => sfx.land());
game.on('ramp', () => { sfx.ramp(); toast('¡Gran salto! +25', 'good'); });
game.on('clear', () => toast('¡Salvado! +10', 'good'));
game.on('crash', ({ lives }) => { sfx.crash(); toast(lives > 0 ? '¡Ay!' : '¡Se acabó!', 'bad'); if (navigator.vibrate) navigator.vibrate(150); });
game.on('over', async stats => {
  const isBest = saveLocalBest(stats.score);
  $('fScore').textContent = stats.score; $('fDist').textContent = stats.distance; $('fCoins').textContent = stats.coins;
  $('fGates').textContent = stats.gates; $('fSpeed').textContent = stats.maxKmh;
  $('newBest').hidden = !isBest;
  $('best').textContent = localBest();
  show('over');
  $('topList').innerHTML = '<li class="muted">Cargando…</li>';
  const name = $('name').value.trim() || 'Esquiador';
  const res = await submitScore({ name, ...stats, camera: mode === 'camera' });
  renderTop($('topList'), res ? res.top : await fetchTop(), res?.rank);
});

function renderTop(ol, list, rank) {
  if (!list) { ol.innerHTML = '<li class="muted">La tabla compartida no está disponible (¿abriste el archivo sin servidor?).</li>'; return; }
  if (!list.length) { ol.innerHTML = '<li class="muted">Todavía no hay marcas. ¡Sé el primero!</li>'; return; }
  ol.innerHTML = '';
  list.slice(0, 10).forEach((e, i) => {
    const li = document.createElement('li');
    if (rank === i + 1) li.className = 'me';
    const n = document.createElement('span'); n.textContent = `${e.camera ? '📷 ' : ''}${e.name}`;
    const s = document.createElement('b'); s.textContent = e.score;
    li.append(n, s);
    ol.appendChild(li);
  });
}

// ------------------------------------------------------------ HUD
const hud = { score: -1, dist: -1, coins: -1, speed: -1, lives: -1, combo: -1 };
function updateHud(force) {
  const set = (k, v, id) => { if (force || hud[k] !== v) { hud[k] = v; $(id).textContent = v; } };
  set('score', game.score, 'hScore');
  set('dist', Math.floor(game.distance), 'hDist');
  set('coins', game.coins, 'hCoins');
  set('speed', Math.round(game.player.speed * 3.6), 'hSpeed');
  if (force || hud.lives !== game.lives) { hud.lives = game.lives; $('hLives').textContent = '❤'.repeat(Math.max(0, game.lives)) + '♡'.repeat(Math.max(0, 3 - game.lives)); }
  if (force || hud.combo !== game.combo) { hud.combo = game.combo; $('combo').textContent = game.combo > 1 ? `Racha ×${game.combo}` : ''; }
}

// ------------------------------------------------------------ bucle
function resize() { game.resize(innerWidth, innerHeight); }
addEventListener('resize', resize);
resize();

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  // detección del cuerpo (~12–24 veces por segundo, según el dispositivo)
  if (mode === 'camera' && tracker.running && tracker.tick(now)) {
    motion.update(tracker.landmarks, tracker.aspect, now / 1000);
    const c = screen === 'calib' ? $('calibCanvas') : $('pip').querySelector('canvas');
    if (!c.closest('[hidden]')) tracker.draw(c, motion.calibrated ? '#2ef2c8' : '#ffd21f');
  }

  if (screen === 'calib') updateCalibration(now);
  tickCountdown(now);

  // controles: cámara + teclado/táctil (el teclado siempre funciona)
  const m = manual.read(dt);
  let ctl = m;
  if (mode === 'camera' && motion.calibrated) {
    const jump = motion.jumps > lastJumps;
    lastJumps = motion.jumps;
    ctl = {
      steer: Math.abs(m.steer) > 0.05 ? m.steer : motion.steer,
      tuck: Math.max(m.tuck, motion.tuck),
      jump: jump || m.jump,
    };
    // pausa automática si el jugador sale del encuadre, y vuelta automática
    const t = now / 1000;
    const seen = t - motion.seenAt < 0.4;
    if (seen) { lostSince = 0; seenSince ||= now; } else { seenSince = 0; lostSince ||= now; }
    if (screen === 'play' && lostSince && now - lostSince > 1500) pause('lost');
    if (screen === 'pause' && autoPaused && seenSince && now - seenSince > 700) resume();
  }

  game.update(dt, ctl);
  game.render();
  sfx.ambient(game.player.speed, ctl.steer, game.player.grounded, game.state === 'play');

  if (screen === 'play' || screen === 'countdown' || screen === 'pause') {
    updateHud();
    $('leanDot').style.left = `${50 + (ctl.steer || 0) * 46}%`;
    $('tuckLbl').classList.toggle('on', ctl.tuck > 0.5);
  }
}
requestAnimationFrame(frame);

// para depurar desde la consola
window.esqui = { game, tracker, motion };
