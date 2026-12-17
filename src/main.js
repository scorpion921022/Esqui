// Esquí con inclinación del cuerpo — arranque, pantallas y bucle principal.
import { Game, MAX_LIVES } from './game.js';
import { PoseTracker, cameraSupport } from './pose.js';
import { MotionController, assignBodies } from './motion.js';
import { ManualInput } from './input.js';
import { Sfx } from './audio.js';
import { Music } from './music.js';
import { POWER, powerIconURL } from './models.js';
import { localBest, saveLocalBest, fetchTop, submitScore } from './records.js';

const $ = id => document.getElementById(id);
const SKEL = ['#2ef2c8', '#c39bff'];           // colores de los esqueletos (J1 turquesa, J2 morado)
const POWER_TEXT = {
  magnet: 'Atrae las monedas cercanas.',
  rocket: 'Vuelas por encima de todo y recoges monedas en el aire.',
  shield: 'Aguanta un choque sin perder vida.',
  x2: 'Todos los puntos valen el doble.',
  jump: 'Saltas mucho más alto.',
};

const canvas = $('scene');
const coarse = matchMedia('(pointer: coarse)').matches;
let quality = localStorage.getItem('esqui.quality') || (coarse ? 'low' : 'high');
const game = new Game(canvas, { quality });
const tracker = new PoseTracker();
const motions = [new MotionController(), new MotionController()];
const manual = new ManualInput(canvas);
const sfx = new Sfx();
const music = new Music();

let mode = 'manual';           // 'camera' | 'manual'
let nPlayers = 1;
let screen = 'menu';
const lastX = [null, null];    // últimas posiciones de cada persona en la imagen
const lastJumps = [0, 0];      // saltos ya usados en el juego
const calibJumps = [0, 0];     // saltos ya contados en la calibración
let lostSince = 0, seenSince = 0, autoPaused = false;
const tests = { left: false, right: false, tuck: false, jump: false };
const duoReady = [false, false];
let readyAt = 0;
let lastLevel = 0;
let hud = [];

const sens = Number(localStorage.getItem('esqui.sens') || 1.3);
motions.forEach(m => (m.sensitivity = sens));
$('sens').value = sens;
$('name1').value = localStorage.getItem('esqui.name') || '';
$('name2').value = localStorage.getItem('esqui.name2') || '';
$('best').textContent = localBest();
const nameOf = i => ($(`name${i + 1}`).value.trim() || `Esquiador ${i + 1}`);

// ------------------------------------------------------------ audio
function audioOn() {
  sfx.unlock();
  if (sfx.ctx) { music.attach(sfx.ctx, sfx.noise); music.start(); }
}
addEventListener('pointerdown', audioOn, { once: true });
addEventListener('keydown', audioOn, { once: true });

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
  $('pip').classList.toggle('duo', nPlayers > 1);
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

function updateToggles() {
  $('btnMute').textContent = sfx.muted ? '🔇 Efectos' : '🔊 Efectos';
  $('btnMusic').textContent = music.muted ? '🎵 Música: no' : '🎵 Música: sí';
  $('btnQuality').textContent = quality === 'high' ? '✨ Gráficos: altos' : '⚡ Gráficos: ligeros';
}
updateToggles();
$('btnMute').onclick = () => { audioOn(); sfx.setMuted(!sfx.muted); updateToggles(); };
$('btnMusic').onclick = () => { audioOn(); music.setMuted(!music.muted); updateToggles(); };
$('btnQuality').onclick = () => {
  quality = quality === 'high' ? 'low' : 'high';
  localStorage.setItem('esqui.quality', quality);
  game.setQuality(quality);
  updateToggles();
};
$('name1').oninput = () => localStorage.setItem('esqui.name', $('name1').value.trim());
$('name2').oninput = () => localStorage.setItem('esqui.name2', $('name2').value.trim());
$('btnHelp').onclick = () => show('help');
$('btnHelpBack').onclick = () => show('menu');
$('btnTop').onclick = async () => { show('topScreen'); renderTop($('topList2'), await fetchTop()); };
$('btnTopBack').onclick = () => show('menu');
$('powerHelp').innerHTML = Object.entries(POWER).map(([k, p]) =>
  `<div class="ph"><img src="${powerIconURL(k)}" alt=""><div><b>${p.name}</b> <small>${p.time} s</small><br>${POWER_TEXT[k]}</div></div>`).join('');

$('btnKeys1').onclick = () => startManual(1);
$('btnKeys2').onclick = () => startManual(2);
$('btnCam1').onclick = () => startCamera(1);
$('btnCam2').onclick = () => startCamera(2);

function startManual(n) {
  audioOn();
  mode = 'manual';
  nPlayers = n;
  tracker.stop();
  startRun();
}

async function startCamera(n) {
  audioOn();
  if (support !== 'ok') { $('camWarn').classList.add('shake'); setTimeout(() => $('camWarn').classList.remove('shake'), 500); return; }
  mode = 'camera';
  nPlayers = n;
  lastX[0] = lastX[1] = null;
  show('calib');
  placeVideo('calib');
  beginCalibration();
  try {
    await tracker.setPeople(n);
    if (!tracker.running) await tracker.start(msg => { if (msg) $('calibMsg').textContent = msg; });
    $('camInfo').textContent = `Detector: ${tracker.delegate}. Todo se procesa en este dispositivo; el vídeo no sale de aquí.`;
  } catch (e) {
    console.error(e);
    $('calibMsg').textContent = e.name === 'NotAllowedError' ? 'No hay permiso para usar la cámara. Actívalo en el navegador y vuelve a intentarlo.'
      : e.name === 'NotFoundError' ? 'No encuentro ninguna cámara en este dispositivo.'
      : 'No pude iniciar la cámara o el detector: ' + (e.message || e);
  }
}

// ------------------------------------------------------------ calibración
function beginCalibration() {
  motions.forEach(m => m.startCalibration());
  calibJumps[0] = calibJumps[1] = 0;
  duoReady[0] = duoReady[1] = false;
  readyAt = 0;
  Object.keys(tests).forEach(k => (tests[k] = false));
  document.querySelectorAll('#tests li').forEach(li => li.classList.remove('done'));
  $('tests').hidden = true;
  $('btnGo').disabled = true;
  const duo = nPlayers > 1;
  $('calibTitle').textContent = duo ? 'Calibración · 2 jugadores' : 'Calibración';
  document.querySelector('.split-guide').hidden = !duo;
  $('calibSteps').innerHTML = duo
    ? '<li>Apoya el dispositivo a la altura del pecho. Poneos los dos a unos <b>3 metros</b>, separados.</li><li><b>Jugador 1 a la izquierda</b> de la pantalla, <b>jugador 2 a la derecha</b>. Que se vean hombros y caderas.</li><li>Quedaos <b>quietos y derechos</b> un momento.</li>'
    : '<li>Apoya el dispositivo a la altura del pecho y aléjate unos <b>2 metros</b>.</li><li>Que se vean tus <b>hombros y caderas</b>, con buena luz.</li><li>Quédate <b>quieto y derecho</b> un momento.</li>';
  $('calibPlayers').innerHTML = Array.from({ length: nPlayers }, (_, i) => `
    <div class="cp p${i + 1}">
      <div class="cp-head"><b>${duo ? `J${i + 1} · ` : ''}${escapeHtml(nameOf(i))}</b><span class="cp-status">Buscando…</span></div>
      <div class="progress"><div class="bar"></div></div>
      <div class="lean mini"><div class="lean-track"><i class="mid"></i><div class="dot"></div></div></div>
    </div>`).join('');
}
$('btnRecal').onclick = beginCalibration;
$('btnBack').onclick = () => toMenu();
$('btnGo').onclick = () => startRun();
$('sens').oninput = () => { motions.forEach(m => (m.sensitivity = Number($('sens').value))); localStorage.setItem('esqui.sens', $('sens').value); };

function updateCalibration(now) {
  if (!tracker.running) return;
  const t = now / 1000, duo = nPlayers > 1;
  const cards = document.querySelectorAll('#calibPlayers .cp');
  let allCal = true;
  const jumped = [false, false];
  for (let i = 0; i < nPlayers; i++) {
    const m = motions[i], card = cards[i];
    const seen = t - m.seenAt < 0.5;
    let status;
    if (!m.calibrated) {
      allCal = false;
      status = !seen ? 'No te veo' : !m.hipsVisible ? 'Aléjate un poco (no veo las caderas)' : 'Quieto…';
      card.querySelector('.bar').style.width = `${Math.round(m.progress * 100)}%`;
    } else {
      card.querySelector('.bar').style.width = '100%';
      if (m.jumps > calibJumps[i]) { calibJumps[i] = m.jumps; jumped[i] = true; if (duo && !duoReady[i]) { duoReady[i] = true; sfx.coin(); } }
      status = !seen ? 'No te veo' : duo ? (duoReady[i] ? '¡Listo! ✓' : 'Salta para empezar') : 'Listo ✓';
    }
    card.querySelector('.cp-status').textContent = status;
    card.classList.toggle('ok', m.calibrated && seen);
    const dot = card.querySelector('.dot');
    dot.style.left = `${50 + m.steer * 46}%`;
    dot.classList.toggle('tuck', m.tuck > 0.5);
  }

  let msg;
  if (!allCal) {
    if (!tracker.people.length) msg = duo ? 'No os veo. Poneos los dos delante de la cámara, a unos 3 metros.' : 'No te veo. Colócate delante de la cámara, a unos 2 metros.';
    else if (duo && tracker.people.length < 2) msg = 'Solo veo a una persona. Separaos un poco y que se vea a los dos enteros.';
    else msg = duo ? 'Quedaos quietos y derechos…' : (motions[0].hipsVisible ? 'Quédate quieto y derecho…' : 'Aléjate un poco más: no veo tus caderas. Quédate quieto…');
  } else if (duo) {
    $('btnGo').disabled = false;
    msg = '¡Listos! Saltad los dos para empezar (o pulsad «¡A esquiar!»)';
    if (duoReady[0] && duoReady[1]) { readyAt ||= now; msg = '¡Vamos!'; if (now - readyAt > 800) startRun(); }
  } else {
    $('btnGo').disabled = false;
    $('tests').hidden = false;
    const m = motions[0];
    msg = '¡Listo! Prueba los movimientos o pulsa «¡A esquiar!»';
    const mark = k => { if (!tests[k]) { tests[k] = true; document.querySelector(`#tests li[data-t="${k}"]`).classList.add('done'); sfx.coin(); } };
    if (m.steer < -0.6) mark('left');
    if (m.steer > 0.6) mark('right');
    if (m.tuck > 0.6) mark('tuck');
    if (jumped[0]) mark('jump');
    if (Object.values(tests).every(Boolean)) { readyAt ||= now; msg = '¡Perfecto! Empezamos…'; if (now - readyAt > 1200) startRun(); }
  }
  $('calibMsg').textContent = msg;
}

// ------------------------------------------------------------ partida
let countT = 0, countN = 0;
function startRun() {
  game.startRun(nPlayers);
  for (let i = 0; i < 2; i++) lastJumps[i] = motions[i].jumps;
  autoPaused = false;
  lastLevel = 1;
  buildHud();
  beginCountdown();
}

function beginCountdown() {
  show('countdown');
  placeVideo('pip');
  if (game.state !== 'countdown') game.state = 'countdown';
  countN = 3; countT = performance.now();
  $('countdown').hidden = false;
  $('countdown').textContent = '3';
  restartAnim($('countdown'));
  sfx.beep(false);
}

function tickCountdown(now) {
  if (screen !== 'countdown') return;
  if (now - countT > 700) {
    countT = now; countN--;
    if (countN > 0) { $('countdown').textContent = String(countN); sfx.beep(false); restartAnim($('countdown')); }
    else if (countN === 0) {
      $('countdown').textContent = '¡YA!'; sfx.beep(true); restartAnim($('countdown'));
      if (game.state === 'countdown') game.go(); else game.state = 'play';
    } else { $('countdown').hidden = true; show('play'); }
  }
}
function restartAnim(el) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }

function pause(reason) {
  if (game.state !== 'play') return;
  game.state = 'paused';
  autoPaused = reason === 'lost';
  $('pauseTitle').textContent = autoPaused ? (nPlayers > 1 ? 'No os veo' : 'No te veo') : 'Pausa';
  $('pauseMsg').textContent = autoPaused ? 'Volved delante de la cámara y seguimos solos.' : '';
  $('btnRecal2').hidden = mode !== 'camera';
  show('pause');
  placeVideo('pip');
}
function resume() { for (let i = 0; i < 2; i++) lastJumps[i] = motions[i].jumps; beginCountdown(); }
function toMenu() {
  tracker.stop();
  game.setupPlayers(1); game.resetRun(); game.prefill(); game.state = 'idle';
  show('menu');
  $('best').textContent = localBest();
}
$('btnPause').onclick = () => pause('user');
$('btnResume').onclick = resume;
$('btnQuit').onclick = toMenu;
$('btnRecal2').onclick = () => { game.state = 'idle'; show('calib'); placeVideo('calib'); beginCalibration(); };
$('btnAgain').onclick = () => { if (mode === 'camera' && !tracker.running) startCamera(nPlayers); else startRun(); };
$('btnMenu').onclick = toMenu;
$('pip').onclick = () => { localStorage.setItem('esqui.pip', '0'); $('pip').hidden = true; };
addEventListener('keydown', e => {
  if (e.code === 'KeyP' || e.code === 'Escape') { if (screen === 'play') pause('user'); else if (screen === 'pause') resume(); }
  if (e.code === 'KeyC' && mode === 'camera') { const on = $('pip').hidden; localStorage.setItem('esqui.pip', on ? '1' : '0'); $('pip').hidden = !on; }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) pause('user'); });

// ------------------------------------------------------------ marcador
function buildHud() {
  const box = $('views');
  box.innerHTML = '';
  hud = game.players.map((p, i) => {
    const root = $('viewTpl').content.firstElementChild.cloneNode(true);
    root.classList.add(`p${i + 1}`);
    if (nPlayers > 1) root.classList.add('duo');
    const tag = root.querySelector('.tag');
    tag.textContent = nPlayers > 1 ? `J${i + 1} · ${nameOf(i)}` : '';
    tag.hidden = nPlayers === 1;
    box.appendChild(root);
    const q = s => root.querySelector(s);
    return {
      root, k: Object.fromEntries([...root.querySelectorAll('[data-k]')].map(e => [e.dataset.k, e])),
      powers: q('.powers'), combo: q('.combo'), toast: q('.toast'), out: q('.outmsg'), dot: q('.dot'), tuck: q('.tuck'),
      speed: q('.speedlines'), cache: {}, pw: {}, toastTimer: 0,
    };
  });
  positionHud();
}

function positionHud() {
  game.views.forEach((v, i) => {
    const h = hud[i];
    if (!h) return;
    Object.assign(h.root.style, { left: v.x + 'px', top: v.y + 'px', width: v.w + 'px', height: v.h + 'px' });
  });
}

function updateHud(ctls) {
  game.players.forEach((p, i) => {
    const h = hud[i];
    if (!h) return;
    const set = (k, v) => { if (h.cache[k] !== v) { h.cache[k] = v; h.k[k].textContent = v; } };
    set('score', game.score(p));
    set('dist', Math.floor(p.dist));
    set('coins', p.coins);
    set('speed', Math.round(p.speed * 3.6));
    set('lives', '❤'.repeat(Math.max(0, p.lives)) + '♡'.repeat(Math.max(0, MAX_LIVES - p.lives)));
    const combo = p.combo > 1 ? `Racha ×${p.combo}` : '';
    if (h.cache.combo !== combo) { h.cache.combo = combo; h.combo.textContent = combo; }
    // potenciadores activos con su barra de tiempo
    for (const type in p.power) {
      const left = p.power[type];
      let el = h.pw[type];
      if (left > 0 && !el) {
        el = h.pw[type] = document.createElement('div');
        el.className = 'pw';
        el.style.setProperty('--c', POWER[type].color);
        el.innerHTML = `<img src="${powerIconURL(type)}" alt=""><span><i></i></span>`;
        h.powers.appendChild(el);
      }
      if (el) {
        if (left <= 0) { el.remove(); delete h.pw[type]; continue; }
        el.querySelector('i').style.width = `${(left / POWER[type].time) * 100}%`;
        el.classList.toggle('ending', left < 2);
      }
    }
    const kmh = p.speed * 3.6;
    const sl = p.power.rocket > 0 ? 1 : Math.max(0, Math.min(1, (kmh - 85) / 40));
    if (Math.abs((h.cache.sl ?? -1) - sl) > 0.02) { h.cache.sl = sl; h.speed.style.opacity = sl; }
    h.out.hidden = p.alive || nPlayers === 1;
    h.dot.style.left = `${50 + (ctls[i]?.steer || 0) * 46}%`;
    h.tuck.classList.toggle('on', (ctls[i]?.tuck || 0) > 0.5);
  });
}

function toast(pid, text, cls = '') {
  const h = hud[pid];
  if (!h) return;
  h.toast.textContent = text; h.toast.className = 'toast show ' + cls;
  clearTimeout(h.toastTimer);
  h.toastTimer = setTimeout(() => (h.toast.className = 'toast'), 900);
}
let bannerTimer = 0;
function banner(text) {
  const b = $('banner');
  b.textContent = text; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.remove('show'), 1800);
}

// ------------------------------------------------------------ eventos del juego → sonido y avisos
game.on('coin', () => sfx.coin());
game.on('gate', ({ pid, pts, combo }) => { sfx.gate(combo); toast(pid, `Puerta +${pts}`, 'good'); });
game.on('gateMiss', ({ pid }) => { sfx.miss(); toast(pid, 'Puerta fallada', 'bad'); });
game.on('jump', () => sfx.jump());
game.on('land', () => sfx.land());
game.on('ramp', ({ pid }) => { sfx.ramp(); toast(pid, '¡Gran salto!', 'good'); });
game.on('clear', ({ pid }) => toast(pid, '¡Salvado! +10', 'good'));
game.on('power', ({ pid, type }) => { if (type === 'rocket') sfx.rocket(); else sfx.power(); toast(pid, `¡${POWER[type].name}!`, 'power'); });
game.on('powerEnd', () => sfx.powerEnd());
game.on('shieldBreak', ({ pid }) => { sfx.shieldBreak(); toast(pid, '¡El escudo te salvó!', 'good'); });
game.on('crash', ({ pid, lives }) => {
  sfx.crash(); music.setDuck(0.4); setTimeout(() => music.setDuck(1), 700);
  toast(pid, lives > 0 ? '¡Ay!' : (nPlayers > 1 ? '¡Fuera!' : '¡Se acabó!'), 'bad');
  if (navigator.vibrate) navigator.vibrate(150);
});
game.on('over', async results => {
  const best = Math.max(...results.map(r => r.score));
  const isBest = saveLocalBest(best);
  $('newBest').hidden = !isBest;
  $('best').textContent = localBest();
  const duo = results.length > 1;
  const winner = duo ? (results[0].score === results[1].score ? -1 : results[0].score > results[1].score ? 0 : 1) : 0;
  $('overTitle').textContent = !duo ? '¡Fin de la bajada!' : winner < 0 ? '¡Empate!' : `¡Gana ${nameOf(winner)}!`;
  $('results').className = 'results' + (duo ? ' duo' : '');
  $('results').innerHTML = results.map((r, i) => `
    <div class="res p${i + 1} ${duo && winner === i ? 'win' : ''}">
      ${duo ? `<div class="res-name">${winner === i ? '👑 ' : ''}J${i + 1} · ${escapeHtml(nameOf(i))}</div>` : ''}
      <div class="final">
        <div><b>${r.score}</b><small>puntos</small></div><div><b>${r.distance}</b><small>metros</small></div>
        <div><b>${r.coins}</b><small>monedas</small></div><div><b>${r.gates}</b><small>puertas</small></div>
        <div><b>${r.maxKmh}</b><small>km/h máx.</small></div>
      </div>
    </div>`).join('');
  show('over');
  music.setIntensity(0);
  $('topList').innerHTML = '<li class="muted">Cargando…</li>';
  let res = null;
  for (const r of results) res = await submitScore({ name: nameOf(r.pid), ...r, camera: mode === 'camera' }) || res;
  renderTop($('topList'), res ? res.top : await fetchTop());
});

function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function renderTop(ol, list) {
  if (!list) { ol.innerHTML = '<li class="muted">La tabla compartida no está disponible (¿abriste el archivo sin servidor?).</li>'; return; }
  if (!list.length) { ol.innerHTML = '<li class="muted">Todavía no hay marcas. ¡Sé el primero!</li>'; return; }
  ol.innerHTML = '';
  const names = new Set(Array.from({ length: nPlayers }, (_, i) => nameOf(i)));
  list.slice(0, 10).forEach(e => {
    const li = document.createElement('li');
    if (screen === 'over' && names.has(e.name)) li.className = 'me';
    const n = document.createElement('span'); n.textContent = `${e.camera ? '📷 ' : ''}${e.name}`;
    const s = document.createElement('b'); s.textContent = e.score;
    li.append(n, s);
    ol.appendChild(li);
  });
}

// ------------------------------------------------------------ bucle
function resize() { game.resize(innerWidth, innerHeight); positionHud(); }
addEventListener('resize', resize);
resize();

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;

  // detección de los cuerpos (~12–24 veces por segundo, según el dispositivo)
  if (mode === 'camera' && tracker.running && tracker.tick(now)) {
    const bodies = assignBodies(tracker.people, nPlayers, lastX);
    bodies.forEach((lm, i) => { if (lm) motions[i].update(lm, tracker.aspect, t); });
    const c = screen === 'calib' ? $('calibCanvas') : $('pip').querySelector('canvas');
    if (!c.closest('[hidden]')) tracker.draw(c, bodies.map((lm, i) => ({ lm, color: motions[i].calibrated ? SKEL[i] : '#ffd21f', label: nPlayers > 1 ? `J${i + 1}` : '' })));
  }

  if (screen === 'calib') updateCalibration(now);
  tickCountdown(now);

  // controles de cada jugador: cámara + teclado (el teclado siempre funciona)
  const ctls = [];
  for (let i = 0; i < nPlayers; i++) {
    const m = manual.read(dt, nPlayers === 1 ? 'all' : i === 0 ? 'wasd' : 'arrows');
    let c = m;
    const mo = motions[i];
    if (mode === 'camera' && mo.calibrated && screen !== 'calib') {
      const jump = mo.jumps > lastJumps[i];
      lastJumps[i] = mo.jumps;
      c = { steer: Math.abs(m.steer) > 0.05 ? m.steer : mo.steer, tuck: Math.max(m.tuck, mo.tuck), jump: jump || m.jump };
    }
    ctls.push(c);
  }

  // pausa automática si alguien sale del encuadre, y vuelta automática
  if (mode === 'camera' && (screen === 'play' || screen === 'pause')) {
    const allSeen = game.players.every(p => !p.alive || t - motions[p.id].seenAt < 0.4);
    if (allSeen) { lostSince = 0; seenSince ||= now; } else { seenSince = 0; lostSince ||= now; }
    if (screen === 'play' && lostSince && now - lostSince > 1500) pause('lost');
    if (screen === 'pause' && autoPaused && seenSince && now - seenSince > 700) resume();
  }

  game.update(dt, ctls);
  game.render();

  // música: más capas y más rápida cuanto más lejos; el cohete la lleva a tope
  let level = 0;
  if (game.state === 'play' || screen === 'countdown') {
    const d = game.lead;
    level = d < 150 ? 1 : d < 500 ? 2 : d < 1000 ? 3 : 4;
  }
  if (game.state === 'play' && level > lastLevel && level >= 2) { banner('¡Sube el ritmo!'); sfx.levelUp(); }
  if (game.state === 'play') lastLevel = level;
  music.setIntensity(level, game.state === 'play' && game.players.some(p => p.power.rocket > 0));
  if (screen === 'pause') music.setDuck(0.5); else if (screen === 'play') music.setDuck(1);

  const lead = game.players.reduce((a, p) => (p.speed > a.speed ? p : a), game.players[0]);
  sfx.ambient(lead.speed, ctls[game.players.indexOf(lead)]?.steer || 0, lead.grounded, game.state === 'play');
  if (screen === 'play' || screen === 'countdown' || screen === 'pause') updateHud(ctls);
}
requestAnimationFrame(frame);

// para depurar desde la consola
window.esqui = { game, tracker, motions, music };
