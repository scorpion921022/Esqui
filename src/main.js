// Esquí con inclinación del cuerpo — arranque, pantallas y bucle principal.
import { Game, MAX_LIVES, TRACKS } from './game.js';
import { PoseTracker, cameraSupport } from './pose.js';
import { MotionController, assignBodies } from './motion.js';
import { ManualInput } from './input.js';
import { Sfx } from './audio.js';
import { Music } from './music.js';
import { POWER, powerIconURL } from './models.js';
import { localBest, saveLocalBest, fetchTop, submitScore, localRaceBest, saveLocalRaceBest, fetchRaceTop, submitRace, fmtTime } from './records.js';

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
let quality = localStorage.getItem('esqui.quality2') || 'low';   // ligeros por defecto: que vaya fluido en cualquier equipo
const game = new Game(canvas, { quality });
const tracker = new PoseTracker();
const motions = [new MotionController(), new MotionController()];
const manual = new ManualInput(canvas);
const sfx = new Sfx();
const music = new Music();

let mode = 'manual';           // 'camera' | 'manual'
let nPlayers = 1;
let gameMode = 'survival';     // 'survival' | 'race'
let trackDef = null;
let modeNext = null;           // tras elegir modo: 'camera' | 'keys'
let raceBanner = false;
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
const SCREENS = ['menu', 'modeScreen', 'calib', 'pause', 'over', 'help', 'topScreen'];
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
  localStorage.setItem('esqui.quality2', quality);
  game.setQuality(quality);
  updateToggles();
};
$('name1').oninput = () => localStorage.setItem('esqui.name', $('name1').value.trim());
$('name2').oninput = () => localStorage.setItem('esqui.name2', $('name2').value.trim());
$('btnHelp').onclick = () => show('help');
$('btnHelpBack').onclick = () => show('menu');
$('btnTop').onclick = () => { show('topScreen'); showTopTab('survival'); };
$('btnTopBack').onclick = () => show('menu');
$('powerHelp').innerHTML = Object.entries(POWER).map(([k, p]) =>
  `<div class="ph"><img src="${powerIconURL(k)}" alt=""><div><b>${p.name}</b> <small>${p.time} s</small><br>${POWER_TEXT[k]}</div></div>`).join('');

$('btnKeys1').onclick = () => { gameMode = 'survival'; trackDef = null; startManual(1); };
$('btnCam1').onclick = () => { gameMode = 'survival'; trackDef = null; startCamera(1); };
$('btnKeys2').onclick = () => chooseMode('keys');
$('btnCam2').onclick = () => chooseMode('camera');

// ---- 2 jugadores: elegir carrera (y pista) o supervivencia
function chooseMode(next) {
  audioOn();
  modeNext = next;
  $('trackList').innerHTML = TRACKS.map(t => {
    const b = localRaceBest(t.id);
    return `<button class="track-btn" data-track="${t.id}" style="--tc:${t.color}"><b>${t.name}</b><span>${t.len} m</span>
      <small data-rec="${t.id}">${b ? `Tu récord: ${fmtTime(b.time)}` : 'Sin récord todavía'}</small></button>`;
  }).join('');
  $('trackList').querySelectorAll('.track-btn').forEach(btn => (btn.onclick = () => {
    gameMode = 'race'; trackDef = TRACKS.find(t => t.id === btn.dataset.track); go2();
  }));
  show('modeScreen');
  // récord del servidor de cada pista
  TRACKS.forEach(async t => {
    const top = await fetchRaceTop(t.id);
    const el = document.querySelector(`[data-rec="${t.id}"]`);
    if (el && top && top[0]) el.textContent = `Récord: ${fmtTime(top[0].time)} · ${top[0].name}`;
  });
}
function go2() { if (modeNext === 'camera') startCamera(2); else startManual(2); }
$('btnSurvival').onclick = () => { gameMode = 'survival'; trackDef = null; go2(); };
$('btnModeBack').onclick = () => show('menu');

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
  $('calibTitle').textContent = duo ? (gameMode === 'race' ? `Carrera · Pista ${trackDef.name}` : 'Calibración · 2 jugadores') : 'Calibración';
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
  game.startRun(nPlayers, { mode: gameMode, track: trackDef });
  raceBanner = false;
  leaderId = -1;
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
  $('countdown').classList.remove('go');
  restartAnim($('countdown'));
  sfx.beep(false);
}

function tickCountdown(now) {
  if (screen !== 'countdown') return;
  if (now - countT > 700) {
    countT = now; countN--;
    if (countN > 0) { $('countdown').textContent = String(countN); sfx.beep(false); restartAnim($('countdown')); }
    else if (countN === 0) {
      $('countdown').textContent = '¡YA!'; $('countdown').classList.add('go'); sfx.go(); restartAnim($('countdown'));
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
  game.idle();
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
    const race = gameMode === 'race';
    if (race) root.classList.add('race');
    root.querySelector('.racebox').hidden = !race;
    root.querySelector('.racebar').hidden = !race;
    root.querySelector('.rdot.d2').hidden = nPlayers < 2;
    const tag = root.querySelector('.tag');
    tag.textContent = nPlayers > 1 ? `J${i + 1} · ${nameOf(i)}` : '';
    tag.hidden = nPlayers === 1;
    box.appendChild(root);
    const q = s => root.querySelector(s);
    return {
      root, k: Object.fromEntries([...root.querySelectorAll('[data-k]')].map(e => [e.dataset.k, e])),
      powers: q('.powers'), combo: q('.combo'), toast: q('.toast'), out: q('.outmsg'), dot: q('.dot'), tuck: q('.tuck'),
      speed: q('.speedlines'), flash: q('.flash'), cache: {}, pw: {}, toastTimer: 0,
      rtime: q('.rtime'), rplace: q('.rplace'), rleft: q('.rleft'), dots: [q('.rdot.d1'), q('.rdot.d2')],
      fin: q('.finishmsg'), fplace: q('.fplace'), ftime: q('.ftime'), fwait: q('.finishmsg small'),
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
        el.firstBar ||= el.querySelector('i');
        el.firstBar.style.transform = `scaleX(${(left / POWER[type].time).toFixed(3)})`;
        if (left < 2 && !el.ending) { el.ending = true; el.classList.add('ending'); }
      }
    }
    const kmh = p.speed * 3.6;
    const sl = p.power.rocket > 0 || p.boost > 0 ? 1 : Math.max(0, Math.min(1, (kmh - 85) / 40));
    if (Math.abs((h.cache.sl ?? -1) - sl) > 0.02) { h.cache.sl = sl; h.speed.style.opacity = sl; h.speed.classList.toggle('on', sl > 0.02); }
    const oh = p.alive || nPlayers === 1;
    if (h.out.hidden !== oh) h.out.hidden = oh;
    if (gameMode === 'race') {
      const L = game.trackDef.len;
      const tm = fmtTime(p.finished ? p.finishTime : game.raceTime);
      if (h.cache.rt !== tm) { h.cache.rt = tm; h.rtime.textContent = tm; }
      const place = nPlayers > 1 ? `${racePlace(p)}º` : '';
      if (h.cache.rp !== place) { h.cache.rp = place; h.rplace.textContent = place; }
      const left = p.finished ? '¡Meta!' : `faltan ${Math.max(0, Math.ceil(L - p.dist))} m`;
      if (h.cache.rl !== left) { h.cache.rl = left; h.rleft.textContent = left; }
      game.players.forEach((o, j) => { const v = Math.min(100, (o.dist / L) * 100).toFixed(1); if (h.cache['d' + j] !== v) { h.cache['d' + j] = v; h.dots[j].style.left = v + '%'; } });
      const fh = !p.finished, fw = nPlayers < 2 || game.players.every(o => o.finished);
      if (h.fin.hidden !== fh) h.fin.hidden = fh;
      if (h.fwait.hidden !== fw) h.fwait.hidden = fw;
    } else if (!h.fin.hidden) h.fin.hidden = true;
    const dl = (50 + (ctls[i]?.steer || 0) * 46).toFixed(1);
    if (h.cache.dl !== dl) { h.cache.dl = dl; h.dot.style.left = dl + '%'; }
    const tk = (ctls[i]?.tuck || 0) > 0.5;
    if (h.cache.tk !== tk) { h.cache.tk = tk; h.tuck.classList.toggle('on', tk); }
  });
}

// Adelantamientos: aviso cuando cambia quién va primero (con margen, para no repetirlo sin parar)
let leaderId = -1, leaderT = 0;
function checkOvertake(now) {
  const [a, b] = game.players;
  if (!a.alive || !b.alive || a.finished || b.finished) return;
  const gap = a.dist - b.dist;
  const lead = gap > 1.5 ? 0 : gap < -1.5 ? 1 : leaderId;
  if (lead !== leaderId) {
    if (leaderId >= 0 && now - leaderT > 2500) { banner(`¡${nameOf(lead)} adelanta!`); sfx.overtake(); }
    leaderId = lead; leaderT = now;
  }
}

// Puesto en carrera: los que ya llegaron por orden de llegada; el resto, por distancia
function racePlace(p) {
  const order = [...game.players].sort((a, b) => (a.finished && b.finished ? a.place - b.place : a.finished ? -1 : b.finished ? 1 : b.dist - a.dist));
  return order.indexOf(p) + 1;
}

function toast(pid, text, cls = '') {
  const h = hud[pid];
  if (!h) return;
  h.toast.textContent = text; h.toast.className = 'toast show ' + cls;
  clearTimeout(h.toastTimer);
  h.toastTimer = setTimeout(() => (h.toast.className = 'toast'), 900);
}
// destello de color en la vista de un jugador (turbo, meta…)
function flash(pid, cls) {
  const h = hud[pid];
  if (!h) return;
  h.flash.className = 'flash'; void h.flash.offsetWidth; h.flash.className = 'flash ' + cls;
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
game.on('boost', ({ pid }) => { sfx.boost(); toast(pid, '¡Turbo!', 'power'); flash(pid, 'boost'); });
game.on('trick', ({ pid }) => { sfx.trick(); toast(pid, '¡Giro 360! +75', 'good'); });
game.on('nearMiss', ({ pid }) => { sfx.whoosh(); toast(pid, '¡Por poco! +15', 'good'); });
game.on('finish', ({ pid, time, place }) => {
  sfx.fanfare();
  const h = hud[pid];
  if (h) { h.fplace.textContent = nPlayers > 1 ? `${place}º` : '¡Meta!'; h.ftime.textContent = fmtTime(time); flash(pid, 'gold'); }
});
game.on('shieldBreak', ({ pid }) => { sfx.shieldBreak(); toast(pid, '¡El escudo te salvó!', 'good'); });
game.on('crash', ({ pid, lives }) => {
  sfx.crash(); music.setDuck(0.4); setTimeout(() => music.setDuck(1), 700);
  toast(pid, lives > 0 ? '¡Ay!' : (nPlayers > 1 ? '¡Fuera!' : '¡Se acabó!'), 'bad');
  if (navigator.vibrate) navigator.vibrate(150);
});
game.on('over', results => (gameMode === 'race' ? raceOver(results) : survivalOver(results)));

async function raceOver(results) {
  const T = game.trackDef;
  const duo = results.length > 1;
  const done = results.filter(r => r.finished).sort((a, b) => a.time - b.time);
  const win = done[0];
  $('overTitle').textContent = duo ? (win ? `¡Gana ${nameOf(win.pid)}!` : 'Nadie llegó a la meta') : `Pista ${T.name}: ${fmtTime(win?.time)}`;
  let anyRecord = false;
  const recs = results.map(r => {
    const rec = r.finished && saveLocalRaceBest(T.id, r.time, nameOf(r.pid));
    if (rec) anyRecord = true;
    return rec;
  });
  $('newBest').hidden = !anyRecord;
  $('newBest').textContent = `¡Nuevo récord en la pista ${T.name}!`;
  $('results').className = 'results' + (duo ? ' duo' : '');
  $('results').innerHTML = results.map((r, i) => {
    const diff = win && r.finished && r !== win ? ` (+${(r.time - win.time).toFixed(2)} s)` : '';
    return `<div class="res p${i + 1} ${duo && win === r ? 'win' : ''}">
      ${duo ? `<div class="res-name">${win === r ? '👑 ' : ''}J${i + 1} · ${escapeHtml(nameOf(i))}</div>` : ''}
      <div class="rt">${r.finished ? fmtTime(r.time) : 'No llegó'}</div>
      <div class="rp">${r.finished ? `${r.place}º puesto${diff}` : `${r.distance} de ${T.len} m`} · ${r.coins} monedas · ${r.maxKmh} km/h máx.</div>
      ${recs[i] ? '<span class="rec">¡Tu mejor tiempo!</span>' : ''}
    </div>`;
  }).join('');
  $('topTitle').textContent = `Mejores tiempos · Pista ${T.name}`;
  show('over');
  music.setIntensity(0);
  $('topList').innerHTML = '<li class="muted">Cargando…</li>';
  let res = null;
  for (const r of done) res = await submitRace({ track: T.id, name: nameOf(r.pid), time: r.time, camera: mode === 'camera' }) || res;
  renderRaceTop($('topList'), res ? res.top : await fetchRaceTop(T.id));
}

function renderRaceTop(ol, list) {
  if (!list) { ol.innerHTML = '<li class="muted">La tabla compartida no está disponible (¿abriste el archivo sin servidor?).</li>'; return; }
  if (!list.length) { ol.innerHTML = '<li class="muted">Todavía no hay tiempos en esta pista.</li>'; return; }
  ol.innerHTML = '';
  const names = new Set(Array.from({ length: nPlayers }, (_, i) => nameOf(i)));
  list.slice(0, 10).forEach(e => {
    const li = document.createElement('li');
    if (screen === 'over' && names.has(e.name)) li.className = 'me';
    const n = document.createElement('span'); n.textContent = `${e.camera ? '📷 ' : ''}${e.name} `;
    const d = document.createElement('small'); d.textContent = e.date || ''; n.appendChild(d);
    const t = document.createElement('b'); t.textContent = fmtTime(e.time);
    li.append(n, t);
    ol.appendChild(li);
  });
}

// Pantalla de récords con pestañas: supervivencia y cada pista
function showTopTab(id) {
  $('topTabs').innerHTML = [['survival', '❤️ Supervivencia'], ...TRACKS.map(t => [t.id, `🏁 ${t.name}`])]
    .map(([k, n]) => `<button data-tab="${k}" class="${k === id ? 'on' : ''}">${n}</button>`).join('');
  $('topTabs').querySelectorAll('button').forEach(b => (b.onclick = () => showTopTab(b.dataset.tab)));
  $('topList2').innerHTML = '<li class="muted">Cargando…</li>';
  if (id === 'survival') fetchTop().then(l => renderTop($('topList2'), l));
  else fetchRaceTop(id).then(l => renderRaceTop($('topList2'), l));
}

async function survivalOver(results) {
  $('topTitle').textContent = 'Mejores marcas';
  $('newBest').textContent = '¡Nuevo récord personal!';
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
  for (const r of results) res = await submitScore({ name: nameOf(r.pid), score: r.score, distance: r.distance, coins: r.coins, camera: mode === 'camera' }) || res;
  renderTop($('topList'), res ? res.top : await fetchTop());
}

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
  game.adapt(dt);

  // música: más capas y más rápida cuanto más lejos; el cohete la lleva a tope
  let level = 0;
  if (game.state === 'play' || screen === 'countdown') {
    const d = game.lead;
    if (gameMode === 'race') {
      const f = d / game.trackDef.len;       // en carrera, según lo que falta: el último tramo, a tope
      level = f < 0.2 ? 1 : f < 0.5 ? 2 : f < 0.8 ? 3 : 4;
      if (f >= 0.8 && f < 1 && !raceBanner && game.state === 'play') { raceBanner = true; banner('¡Último tramo!'); }
    } else level = d < 150 ? 1 : d < 500 ? 2 : d < 1000 ? 3 : 4;
  }
  if (game.state === 'play' && level > lastLevel && level >= 2) { if (gameMode !== 'race' || level < 4) banner('¡Sube el ritmo!'); sfx.levelUp(); }
  if (game.state === 'play') lastLevel = level;
  music.setIntensity(level, game.state === 'play' && game.players.some(p => p.power.rocket > 0));
  if (screen === 'pause') music.setDuck(0.5); else if (screen === 'play') music.setDuck(1);

  const lead = game.players.reduce((a, p) => (p.speed > a.speed ? p : a), game.players[0]);
  sfx.ambient(lead.speed, ctls[game.players.indexOf(lead)]?.steer || 0, lead.grounded, game.state === 'play');
  if (screen === 'play' || screen === 'countdown' || screen === 'pause') updateHud(ctls);
  if (screen === 'play' && nPlayers > 1) checkOvertake(now);
}
requestAnimationFrame(frame);

// para depurar desde la consola
window.esqui = { game, tracker, motions, music };
