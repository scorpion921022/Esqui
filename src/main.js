// Esquí con inclinación del cuerpo — arranque, pantallas y bucle principal.
import { Game, MAX_LIVES, TRACKS } from './game.js';
import { PoseTracker, cameraSupport } from './pose.js';
import { MotionController, assignBodies } from './motion.js';
import { ManualInput } from './input.js';
import { Sfx } from './audio.js';
import { Music } from './music.js';
import { POWER, powerIconURL, SKIN } from './models.js';
import { WEATHERS, randomWeather } from './weather.js';
import { FrontSnow } from './frontsnow.js';
import { t, applyLang, setLang, getLang } from './i18n.js';
import {
  localBest, saveLocalBest, fetchTop, submitScore, localRaceBest, saveLocalRaceBest, fetchRaceTop, submitRace, fmtTime,
  loadGhost, saveGhost, wallet, ownedSkins, addOwned, chosenSkins, saveChosen,
} from './records.js';

const $ = id => document.getElementById(id);
const SKEL = ['#2ef2c8', '#c39bff'];           // colores de los esqueletos (J1 turquesa, J2 morado)
const trackName = T => t('track.' + T.id);

// ------------------------------------------------------------ ajustes
const S = {
  quality: localStorage.getItem('esqui.quality2') || 'low',
  detector: localStorage.getItem('esqui.detector') || 'lite',
  seated: localStorage.getItem('esqui.seated') === '1',
  difficulty: localStorage.getItem('esqui.difficulty') || 'normal',
  sens: Number(localStorage.getItem('esqui.sens') || 1.3),
};
const DIFF = { easy: [0.82, 1.3], normal: [1, 1], hard: [1.12, 0.85] };

const canvas = $('scene');
const game = new Game(canvas, { quality: S.quality });
const tracker = new PoseTracker();
const motions = [new MotionController(), new MotionController()];
const manual = new ManualInput(canvas);
const sfx = new Sfx();
const music = new Music();
const front = new FrontSnow($('frontSnow'));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

let mode = 'manual';           // 'camera' | 'manual'
let nPlayers = 1;
let gameMode = 'survival';     // 'survival' | 'race' | 'practice'
let trackDef = null;
let modeNext = null;           // tras elegir modo: 'camera' | 'keys'
let raceBanner = false;
let screen = 'splash';
const lastX = [null, null];    // últimas posiciones de cada persona en la imagen
const lastJumps = [0, 0];      // saltos ya usados en el juego
const calibJumps = [0, 0];     // saltos ya contados en la calibración
let lostSince = 0, seenSince = 0, autoPaused = false;
const tests = { left: false, right: false, tuck: false, jump: false };
const duoReady = [false, false];
let readyAt = 0;
let lastLevel = 0;
let hud = [];
let skins = chosenSkins();

function applySettings() {
  motions.forEach(m => { m.sensitivity = S.sens; m.seated = S.seated; });
  tracker.setModel(S.detector);
  [game.speedK, game.spaceK] = DIFF[S.difficulty] || DIFF.normal;
}
applySettings();
$('sens').value = $('sens2').value = S.sens;
$('name1').value = localStorage.getItem('esqui.name') || '';
$('name2').value = localStorage.getItem('esqui.name2') || '';
const nameOf = i => ($(`name${i + 1}`).value.trim() || t('player', { n: i + 1 }));

// ------------------------------------------------------------ audio
function audioOn() {
  sfx.unlock();
  if (sfx.ctx) { music.attach(sfx.ctx, sfx.noise); music.start(); }
}
addEventListener('pointerdown', audioOn, { once: true });
addEventListener('keydown', audioOn, { once: true });

// ------------------------------------------------------------ pantallas
const SCREENS = ['splash', 'menu', 'modeScreen', 'calib', 'pause', 'over', 'help', 'topScreen', 'settings', 'locker'];
const MENU_LIKE = new Set(['splash', 'menu', 'modeScreen', 'help', 'topScreen', 'settings', 'locker']);
function show(name) {
  screen = name;
  for (const s of SCREENS) $(s).hidden = s !== name;
  $('hud').hidden = !['play', 'pause', 'countdown'].includes(name);
  document.body.dataset.screen = name;
  if (name !== 'countdown') $('wxBadge').hidden = true;
  wakeLock(['play', 'countdown', 'calib', 'pause'].includes(name));
}

function placeVideo(where) {
  const box = where === 'calib' ? document.querySelector('#calib .cam') : document.querySelector('#pip .cam');
  if (tracker.video.parentElement !== box) box.appendChild(tracker.video);
  $('pip').hidden = !(where === 'pip' && mode === 'camera' && localStorage.getItem('esqui.pip') !== '0');
  $('pip').classList.toggle('duo', nPlayers > 1);
  if (tracker.video.paused && tracker.stream) tracker.video.play().catch(() => {});
}

// ------------------------------------------------------------ textos que dependen del idioma
const support = cameraSupport();
function refreshTexts() {
  applyLang();
  if (support !== 'ok') {
    const w = $('camWarn');
    w.hidden = false;
    w.innerHTML = support === 'insecure' ? t('camInsecure') : t('camUnsupported');
  }
  const items = t('ticker');
  $('ticker').innerHTML = [...items, ...items].map(s => `<span>${s}</span>`).join('');
  $('powerHelp').innerHTML = Object.entries(POWER).map(([k, p]) =>
    `<div class="ph"><img src="${powerIconURL(k)}" alt=""><div><b>${t('pwn.' + k)}</b> <small>${p.time} s</small><br>${t('pw.' + k)}</div></div>`).join('');
  $('name1').placeholder = t('player', { n: 1 }); $('name2').placeholder = t('player', { n: 2 });
  $('best').textContent = localBest();
  $('wallet').textContent = $('wallet2').textContent = wallet.coins;
  $('testJump').textContent = S.seated ? t('calib.arms') : t('calib.jump');
  updateFullBtn();
  updateWxChip();
  document.querySelectorAll('.seg').forEach(seg => {
    const v = { lang: getLang(), quality: S.quality, detector: S.detector, seated: S.seated ? '1' : '0', difficulty: S.difficulty }[seg.dataset.set];
    seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  });
}

// ------------------------------------------------------------ portada
function enterMenu() {
  if (screen !== 'splash') return;
  audioOn();
  document.body.classList.add('started');
  sfx.whoosh();
  show('menu');
}
$('btnStart').onclick = enterMenu;
addEventListener('keydown', e => { if (screen === 'splash' && !e.repeat) enterMenu(); });
$('splash').addEventListener('pointerdown', e => { if (e.target === $('splash') || e.target.closest('.splash-inner')) enterMenu(); });

// el panel del menú se inclina un poco siguiendo al ratón (efecto 3D)
let tiltRaf = 0;
addEventListener('pointermove', e => {
  if (screen !== 'menu' || e.pointerType !== 'mouse' || tiltRaf) return;
  tiltRaf = requestAnimationFrame(() => {
    tiltRaf = 0;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    $('menuPanel').style.transform = `perspective(900px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
  });
});

// ------------------------------------------------------------ menú
$('name1').oninput = () => localStorage.setItem('esqui.name', $('name1').value.trim());
$('name2').oninput = () => localStorage.setItem('esqui.name2', $('name2').value.trim());
$('btnHelp').onclick = () => show('help');
$('btnHelpBack').onclick = () => show('menu');
$('btnTop').onclick = () => { show('topScreen'); showTopTab('survival'); };
$('btnTopBack').onclick = () => show('menu');
$('btnSettings').onclick = () => show('settings');
$('btnSettingsBack').onclick = () => show('menu');
$('btnLocker').onclick = () => { lockerFor = 0; renderLocker(); show('locker'); };
$('btnLockerBack').onclick = () => show('menu');

$('btnKeys1').onclick = () => chooseMode('keys', 1);
$('btnCam1').onclick = () => chooseMode('camera', 1);
$('btnKeys2').onclick = () => chooseMode('keys', 2);
$('btnCam2').onclick = () => chooseMode('camera', 2);
$('btnPractice').onclick = () => startPractice();

function startPractice() {
  gameMode = 'practice'; trackDef = null;
  if (support === 'ok') startCamera(1); else startManual(1);
}

// ---- elegir carrera (y pista) o supervivencia
function chooseMode(next, n) {
  audioOn();
  modeNext = next;
  nPlayers = n;
  $('modeTitle').textContent = t(n === 1 ? 'mode.title1' : 'mode.title2');
  $('raceLead').innerHTML = t(n === 1 ? 'mode.raceLead1' : 'mode.raceLead2') +
    (next === 'camera' && !localStorage.getItem('esqui.practiced') ? ` <span class="first-time">${t('mode.firstTime')} <button class="btn small inline" id="btnTryPractice">${t('mode.practiceBtn')}</button></span>` : '');
  $('survLead').textContent = t(n === 1 ? 'mode.survLead1' : 'mode.survLead2');
  const tp = $('btnTryPractice');
  if (tp) tp.onclick = () => startPractice();
  $('trackList').innerHTML = TRACKS.map(T => {
    const b = localRaceBest(T.id), g = loadGhost(T.id);
    return `<button class="track-btn" data-track="${T.id}" style="--tc:${T.color}"><b>${trackName(T)}</b><span>${T.len} m${g && n === 1 ? ' · ' + t('ghostOn') : ''}</span>
      <small data-rec="${T.id}">${b ? t('yourRecord', { t: fmtTime(b.time) }) : t('noRecord')}</small></button>`;
  }).join('');
  $('trackList').querySelectorAll('.track-btn').forEach(btn => (btn.onclick = () => {
    gameMode = 'race'; trackDef = TRACKS.find(T => T.id === btn.dataset.track); go2();
  }));
  show('modeScreen');
  TRACKS.forEach(async T => {
    const top = await fetchRaceTop(T.id);
    const el = document.querySelector(`[data-rec="${T.id}"]`);
    if (el && top && top[0]) el.textContent = t('serverRecord', { t: fmtTime(top[0].time), n: top[0].name });
  });
}
function go2() { if (modeNext === 'camera') startCamera(nPlayers); else startManual(nPlayers); }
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
  if (support !== 'ok') { show('menu'); $('camWarn').classList.add('shake'); setTimeout(() => $('camWarn').classList.remove('shake'), 500); return; }
  mode = 'camera';
  nPlayers = n;
  lastX[0] = lastX[1] = null;
  show('calib');
  placeVideo('calib');
  beginCalibration();
  try {
    await tracker.setPeople(n);
    if (!tracker.running || tracker.loadedModel !== tracker.model) {
      await tracker.start(msg => { if (msg) $('calibMsg').textContent = msg.startsWith('Pidiendo') ? t('cm.loadingCam') : t('cm.loadingDet'); });
      await tracker.setPeople(n);
    }
    $('camInfo').textContent = t('camInfo', { d: tracker.delegate + (tracker.model === 'full' ? ' · preciso' : '') });
  } catch (e) {
    console.error(e);
    $('calibMsg').textContent = e.name === 'NotAllowedError' ? t('cm.noPerm') : e.name === 'NotFoundError' ? t('cm.noCam') : t('cm.fail', { e: e.message || e });
  }
}

// ------------------------------------------------------------ calibración
function beginCalibration() {
  motions.forEach(m => m.startCalibration());
  applySettings();
  calibJumps[0] = calibJumps[1] = 0;
  duoReady[0] = duoReady[1] = false;
  readyAt = 0;
  Object.keys(tests).forEach(k => (tests[k] = false));
  document.querySelectorAll('#tests li').forEach(li => li.classList.remove('done'));
  $('tests').hidden = true;
  $('btnGo').disabled = true;
  const duo = nPlayers > 1;
  $('calibTitle').textContent = gameMode === 'practice' ? t('calib.titlePractice') : gameMode === 'race' ? t('calib.titleRace', { t: trackName(trackDef) }) : duo ? t('calib.title2') : t('calib.title');
  document.querySelector('.split-guide').hidden = !duo;
  $('calibSteps').innerHTML = (duo ? t('calib.steps2') : t('calib.steps1')) + (S.seated ? t('calib.seated') : '');
  $('calibPlayers').innerHTML = Array.from({ length: nPlayers }, (_, i) => `
    <div class="cp p${i + 1}">
      <div class="cp-head"><b>${duo ? `J${i + 1} · ` : ''}${escapeHtml(nameOf(i))}</b><span class="cp-status">${t('searching')}</span></div>
      <div class="progress"><div class="bar"></div></div>
      <div class="lean mini"><div class="lean-track"><i class="mid"></i><div class="dot"></div></div></div>
    </div>`).join('');
}
$('btnRecal').onclick = beginCalibration;
$('btnBack').onclick = () => toMenu();
$('btnGo').onclick = () => startRun();
const setSens = v => { S.sens = Number(v); localStorage.setItem('esqui.sens', String(v)); $('sens').value = $('sens2').value = v; motions.forEach(m => (m.sensitivity = S.sens)); };
$('sens').oninput = () => setSens($('sens').value);
$('sens2').oninput = () => setSens($('sens2').value);

function updateCalibration(now) {
  if (!tracker.running) return;
  const t0 = now / 1000, duo = nPlayers > 1;
  const cards = document.querySelectorAll('#calibPlayers .cp');
  let allCal = true;
  const jumped = [false, false];
  for (let i = 0; i < nPlayers; i++) {
    const m = motions[i], card = cards[i];
    const seen = t0 - m.seenAt < 0.5;
    let status;
    if (!m.calibrated) {
      allCal = false;
      status = !seen ? t('notSeen') : !m.hipsVisible && !S.seated ? t('tooClose') : t('still');
      card.querySelector('.bar').style.width = `${Math.round(m.progress * 100)}%`;
    } else {
      card.querySelector('.bar').style.width = '100%';
      if (m.jumps > calibJumps[i]) { calibJumps[i] = m.jumps; jumped[i] = true; if (duo && !duoReady[i]) { duoReady[i] = true; sfx.coin(); } }
      status = !seen ? t('notSeen') : duo ? (duoReady[i] ? t('readyDuo') : S.seated ? t('armsToStart') : t('jumpToStart')) : t('ready');
    }
    card.querySelector('.cp-status').textContent = status;
    card.classList.toggle('ok', m.calibrated && seen);
    const dot = card.querySelector('.dot');
    dot.style.left = `${50 + m.steer * 46}%`;
    dot.classList.toggle('tuck', m.tuck > 0.5);
  }

  let msg;
  if (!allCal) {
    if (!tracker.people.length) msg = duo ? t('cm.noOneDuo') : t('cm.noOne');
    else if (duo && tracker.people.length < 2) msg = t('cm.onlyOne');
    else msg = duo ? t('cm.stillDuo') : (motions[0].hipsVisible || S.seated ? t('cm.still') : t('cm.hips'));
  } else if (duo) {
    $('btnGo').disabled = false;
    msg = t('cm.duoReady');
    if (duoReady[0] && duoReady[1]) { readyAt ||= now; msg = t('cm.go'); if (now - readyAt > 800) startRun(); }
  } else {
    $('btnGo').disabled = false;
    $('tests').hidden = false;
    const m = motions[0];
    msg = t('cm.ready');
    const mark = k => { if (!tests[k]) { tests[k] = true; document.querySelector(`#tests li[data-t="${k}"]`).classList.add('done'); sfx.coin(); } };
    if (m.steer < -0.6) mark('left');
    if (m.steer > 0.6) mark('right');
    if (m.tuck > 0.6) mark('tuck');
    if (jumped[0]) mark('jump');
    if (Object.values(tests).every(Boolean)) { readyAt ||= now; msg = t('cm.perfect'); if (now - readyAt > 1200) startRun(); }
  }
  if (tracker.dark) msg = t('cm.dark') + ' ' + msg;
  $('calibMsg').textContent = msg;
}

// ------------------------------------------------------------ partida
let countT = 0, countN = 0;
function startRun() {
  [game.speedK, game.spaceK] = DIFF[S.difficulty] || DIFF.normal;
  game.setSkins(skins.slice(0, 2));
  game.startRun(nPlayers, { mode: gameMode, track: trackDef });
  game.setGhost(gameMode === 'race' ? loadGhost(trackDef.id) : null);
  const wx = gameMode === 'practice' ? 'sol' : randomWeather();
  game.setWeather(wx, 0);
  raceBanner = false;
  leaderId = -1;
  for (let i = 0; i < 2; i++) { lastJumps[i] = motions[i].jumps; motions[i].applyRange(); }
  autoPaused = false;
  lastLevel = 1;
  buildHud();
  beginCountdown(true);
}

function beginCountdown(fresh = false) {
  show('countdown');
  placeVideo('pip');
  if (game.state !== 'countdown') game.state = 'countdown';
  countN = 3; countT = performance.now();
  $('countdown').hidden = false;
  $('countdown').textContent = '3';
  $('countdown').classList.remove('go');
  restartAnim($('countdown'));
  sfx.beep(false);
  if (fresh) {
    // el clima de esta bajada
    const W = WEATHERS[game.weather], extra = ['ventisca', 'noche', 'aurora', 'niebla', 'nevada'].includes(game.weather) ? t('wx.' + game.weather) : '';
    $('wxBadge').innerHTML = `<span>${W.icon}</span><b>${getLang() === 'en' ? W.en : W.es}</b>${extra ? `<small>${extra}</small>` : ''}`;
    $('wxBadge').hidden = false;
    restartAnim($('wxBadge'));
  }
}

function tickCountdown(now) {
  if (screen !== 'countdown') return;
  if (now - countT > 700) {
    countT = now; countN--;
    if (countN > 0) { $('countdown').textContent = String(countN); sfx.beep(false); restartAnim($('countdown')); }
    else if (countN === 0) {
      $('countdown').textContent = t('go'); $('countdown').classList.add('go'); sfx.go(); restartAnim($('countdown'));
      if (game.state === 'countdown') game.go(); else game.state = 'play';
    } else { $('countdown').hidden = true; show('play'); }
  }
}
function restartAnim(el) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }

function pause(reason) {
  if (game.state !== 'play') return;
  game.state = 'paused';
  autoPaused = reason === 'lost';
  $('pauseTitle').textContent = autoPaused ? (nPlayers > 1 ? t('lostTwo') : t('lostOne')) : t('pause');
  $('pauseMsg').textContent = autoPaused ? t('lostMsg') : '';
  $('btnRecal2').hidden = mode !== 'camera';
  show('pause');
  placeVideo('pip');
}
function resume() { for (let i = 0; i < 2; i++) lastJumps[i] = motions[i].jumps; beginCountdown(); }
function toMenu() {
  tracker.stop();
  game.setSkins([skins[0], skins[1]]);
  game.idle();
  $('practiceCard').hidden = true;
  show('menu');
  refreshTexts();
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
document.addEventListener('visibilitychange', () => { if (document.hidden) pause('user'); else if (wantLock) wakeLock(true); });

// ------------------------------------------------------------ marcador
function buildHud() {
  const box = $('views');
  box.innerHTML = '';
  const race = gameMode !== 'survival';
  hud = game.players.map((p, i) => {
    const root = $('viewTpl').content.firstElementChild.cloneNode(true);
    applyLang(root);
    root.classList.add(`p${i + 1}`);
    if (nPlayers > 1) root.classList.add('duo');
    if (race) root.classList.add('race');
    root.querySelector('.racebox').hidden = !race;
    root.querySelector('.racebar').hidden = !race;
    root.querySelector('.rdot.d2').hidden = nPlayers < 2;
    root.querySelector('.rdot.ghost').hidden = !game.ghostData;
    const tag = root.querySelector('.tag');
    tag.textContent = nPlayers > 1 ? `J${i + 1} · ${nameOf(i)}` : '';
    tag.hidden = nPlayers === 1;
    box.appendChild(root);
    const q = s => root.querySelector(s);
    return {
      root, k: Object.fromEntries([...root.querySelectorAll('[data-k]')].map(e => [e.dataset.k, e])),
      powers: q('.powers'), combo: q('.combo'), toast: q('.toast'), out: q('.outmsg'), dot: q('.dot'), tuck: q('.tuck'),
      speed: q('.speedlines'), flash: q('.flash'), hint: q('.camhint'), cache: {}, pw: {}, toastTimer: 0,
      rtime: q('.rtime'), rplace: q('.rplace'), rleft: q('.rleft'), dots: [q('.rdot.d1'), q('.rdot.d2')], gdot: q('.rdot.ghost'),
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

function updateHud(ctls, now) {
  const race = gameMode !== 'survival';
  game.players.forEach((p, i) => {
    const h = hud[i];
    if (!h) return;
    const set = (k, v) => { if (h.cache[k] !== v) { h.cache[k] = v; h.k[k].textContent = v; } };
    set('score', game.score(p));
    set('dist', Math.floor(p.dist));
    set('coins', p.coins);
    set('speed', Math.round(p.speed * 3.6));
    set('lives', '❤'.repeat(Math.max(0, p.lives)) + '♡'.repeat(Math.max(0, MAX_LIVES - p.lives)));
    const combo = p.combo > 1 ? t('combo', { c: p.combo }) : '';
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
    if (race) {
      const L = game.trackDef.len;
      const tm = fmtTime(p.finished ? p.finishTime : game.raceTime);
      if (h.cache.rt !== tm) { h.cache.rt = tm; h.rtime.textContent = tm; }
      const place = nPlayers > 1 ? `${racePlace(p)}º` : '';
      if (h.cache.rp !== place) { h.cache.rp = place; h.rplace.textContent = place; }
      const left = p.finished ? t('finished') : t('left', { m: Math.max(0, Math.ceil(L - p.dist)) });
      if (h.cache.rl !== left) { h.cache.rl = left; h.rleft.textContent = left; }
      game.players.forEach((o, j) => { const v = Math.min(100, (o.dist / L) * 100).toFixed(1); if (h.cache['d' + j] !== v) { h.cache['d' + j] = v; h.dots[j].style.left = v + '%'; } });
      if (game.ghost && game.ghostData) {
        const gv = Math.min(100, (-game.ghost.root.position.z / L) * 100).toFixed(1);
        if (h.cache.gd !== gv) { h.cache.gd = gv; h.gdot.style.left = gv + '%'; }
      }
      const fh = !p.finished || gameMode === 'practice', fw = nPlayers < 2 || game.players.every(o => o.finished);
      if (h.fin.hidden !== fh) h.fin.hidden = fh;
      if (h.fwait.hidden !== fw) h.fwait.hidden = fw;
    } else if (!h.fin.hidden) h.fin.hidden = true;
    const dl = (50 + (ctls[i]?.steer || 0) * 46).toFixed(1);
    if (h.cache.dl !== dl) { h.cache.dl = dl; h.dot.style.left = dl + '%'; }
    const tk = (ctls[i]?.tuck || 0) > 0.5;
    if (h.cache.tk !== tk) { h.cache.tk = tk; h.tuck.classList.toggle('on', tk); }
    // avisos de la cámara (poca luz, caderas fuera)
    let hint = '';
    if (mode === 'camera') {
      if (tracker.dark) hint = t('hint.dark');
      else if (!S.seated && motions[i].calibrated && !motions[i].hipsVisible && now / 1000 - motions[i].seenAt < 0.5) hint = t('hint.hips');
    }
    if (h.cache.hint !== hint) { h.cache.hint = hint; h.hint.textContent = hint; h.hint.hidden = !hint; }
  });
}

// Puesto en carrera: los que ya llegaron por orden de llegada; el resto, por distancia
function racePlace(p) {
  const order = [...game.players].sort((a, b) => (a.finished && b.finished ? a.place - b.place : a.finished ? -1 : b.finished ? 1 : b.dist - a.dist));
  return order.indexOf(p) + 1;
}

// Adelantamientos: aviso cuando cambia quién va primero (con margen, para no repetirlo sin parar)
let leaderId = -1, leaderT = 0;
function checkOvertake(now) {
  const [a, b] = game.players;
  if (!a.alive || !b.alive || a.finished || b.finished) return;
  const gap = a.dist - b.dist;
  const lead = gap > 1.5 ? 0 : gap < -1.5 ? 1 : leaderId;
  if (lead !== leaderId) {
    if (leaderId >= 0 && now - leaderT > 2500) { banner(t('overtake', { n: nameOf(lead) })); sfx.overtake(); }
    leaderId = lead; leaderT = now;
  }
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

// ------------------------------------------------------------ práctica guiada
const PR_ICON = { left: '⬅️', right: '➡️', tuck: '⬇️', jump: '⬆️', dodge: '🌲', boost: '⚡', gate: '🚩', finish: '🏁' };
let prTimer = 0;
game.on('practice', ({ key }) => {
  const c = $('practiceCard');
  c.querySelector('.pc-icon').textContent = PR_ICON[key] || '⛷️';
  c.querySelector('.pc-text').textContent = t(key === 'jump' && S.seated ? 'pr.jumpSeated' : 'pr.' + key);
  c.hidden = false; restartAnim(c);
  sfx.levelUp();
  clearTimeout(prTimer);
  prTimer = setTimeout(() => (c.hidden = true), 5500);
});

// ------------------------------------------------------------ eventos del juego → sonido y avisos
game.on('coin', () => sfx.coin());
game.on('gate', ({ pid, pts, combo }) => { sfx.gate(combo); toast(pid, t('gate', { p: pts }), 'good'); });
game.on('gateMiss', ({ pid }) => { sfx.miss(); toast(pid, t('gateMiss'), 'bad'); });
game.on('jump', () => sfx.jump());
game.on('land', () => sfx.land());
game.on('ramp', ({ pid }) => { sfx.ramp(); toast(pid, t('bigJump'), 'good'); });
game.on('clear', ({ pid }) => toast(pid, t('saved'), 'good'));
game.on('power', ({ pid, type }) => { if (type === 'rocket') sfx.rocket(); else sfx.power(); toast(pid, `¡${t('pwn.' + type)}!`, 'power'); });
game.on('powerEnd', () => sfx.powerEnd());
game.on('boost', ({ pid }) => { sfx.boost(); toast(pid, t('boost'), 'power'); flash(pid, 'boost'); });
game.on('trick', ({ pid }) => { sfx.trick(); toast(pid, t('trick'), 'good'); });
game.on('nearMiss', ({ pid }) => { sfx.whoosh(); toast(pid, t('near'), 'good'); });
game.on('finish', ({ pid, time, place }) => {
  sfx.fanfare();
  const h = hud[pid];
  if (h) { h.fplace.textContent = nPlayers > 1 ? `${place}º` : t('finished'); h.ftime.textContent = fmtTime(time); flash(pid, 'gold'); }
});
game.on('shieldBreak', ({ pid }) => { sfx.shieldBreak(); toast(pid, t('shieldSaved'), 'good'); });
game.on('crash', ({ pid, lives }) => {
  sfx.crash(); music.setDuck(0.4); setTimeout(() => music.setDuck(1), 700);
  toast(pid, game.trackDef || lives > 0 ? t('ouch') : (nPlayers > 1 ? t('out') : t('lives0')), 'bad');
  if (navigator.vibrate) navigator.vibrate(150);
});
game.on('over', results => {
  // las monedas de todos van al monedero del vestuario
  const coins = results.reduce((a, r) => a + r.coins, 0);
  wallet.add(coins);
  $('earned').hidden = !coins;
  $('earned').textContent = t('earned', { c: coins, w: wallet.coins });
  if (gameMode === 'practice') practiceOver(results);
  else if (gameMode === 'race') raceOver(results);
  else survivalOver(results);
});

function practiceOver(results) {
  localStorage.setItem('esqui.practiced', '1');
  $('practiceCard').hidden = true;
  $('overTitle').textContent = t('practiceDone');
  $('newBest').hidden = true;
  $('results').className = 'results';
  $('results').innerHTML = `<p class="lead">${t('practiceMsg', { t: fmtTime(results[0].time) })}</p>`;
  $('topTitle').hidden = true; $('topList').innerHTML = '';
  show('over');
  music.setIntensity(0);
}

async function raceOver(results) {
  const T = game.trackDef;
  const duo = results.length > 1;
  const done = results.filter(r => r.finished).sort((a, b) => a.time - b.time);
  const win = done[0];
  $('overTitle').textContent = duo ? (win ? t('wins', { n: nameOf(win.pid) }) : t('nobody')) : t('trackTime', { t: trackName(T), s: fmtTime(win?.time) });
  // fantasma: si alguien mejoró el récord de la pista, su bajada pasa a ser el nuevo fantasma
  const ghost = game.ghostData;
  let anyRecord = false;
  const recs = results.map(r => {
    const rec = r.finished && saveLocalRaceBest(T.id, r.time, nameOf(r.pid));
    if (rec) anyRecord = true;
    return rec;
  });
  if (win && (!ghost || win.time < ghost.time)) saveGhost(T.id, game.ghostRecord(game.players[win.pid]));
  let ghostLine = '';
  if (ghost && win && !duo) ghostLine = win.time < ghost.time ? t('ghostBeat') : t('ghostLost', { d: (win.time - ghost.time).toFixed(2) });
  $('newBest').hidden = !anyRecord && !ghostLine;
  $('newBest').textContent = [anyRecord ? t('newTrackBest', { t: trackName(T) }) : '', ghostLine].filter(Boolean).join(' · ');
  $('results').className = 'results' + (duo ? ' duo' : '');
  $('results').innerHTML = results.map((r, i) => {
    const diff = win && r.finished && r !== win ? ` (+${(r.time - win.time).toFixed(2)} s)` : '';
    return `<div class="res p${i + 1} ${duo && win === r ? 'win' : ''}">
      ${duo ? `<div class="res-name">${win === r ? '👑 ' : ''}J${i + 1} · ${escapeHtml(nameOf(i))}</div>` : ''}
      <div class="rt">${r.finished ? fmtTime(r.time) : t('didntFinish')}</div>
      <div class="rp">${r.finished ? t('place', { p: r.place }) + diff : t('ofM', { d: r.distance, l: T.len })} · ${t('coinsKmh', { c: r.coins, k: r.maxKmh })}</div>
      ${recs[i] ? `<span class="rec">${t('yourBestTime')}</span>` : ''}
    </div>`;
  }).join('');
  $('topTitle').hidden = false;
  $('topTitle').textContent = t('topRace', { t: trackName(T) });
  show('over');
  music.setIntensity(0);
  $('topList').innerHTML = `<li class="muted">${t('loading')}</li>`;
  let res = null;
  for (const r of done) res = await submitRace({ track: T.id, name: nameOf(r.pid), time: r.time, camera: mode === 'camera' }) || res;
  renderRaceTop($('topList'), res ? res.top : await fetchRaceTop(T.id));
}

function renderRaceTop(ol, list) {
  if (!list) { ol.innerHTML = `<li class="muted">${t('noServer')}</li>`; return; }
  if (!list.length) { ol.innerHTML = `<li class="muted">${t('noTimes')}</li>`; return; }
  ol.innerHTML = '';
  const names = new Set(Array.from({ length: nPlayers }, (_, i) => nameOf(i)));
  list.slice(0, 10).forEach(e => {
    const li = document.createElement('li');
    if (screen === 'over' && names.has(e.name)) li.className = 'me';
    const n = document.createElement('span'); n.textContent = `${e.camera ? '📷 ' : ''}${e.name} `;
    const d = document.createElement('small'); d.textContent = e.date || ''; n.appendChild(d);
    const tb = document.createElement('b'); tb.textContent = fmtTime(e.time);
    li.append(n, tb);
    ol.appendChild(li);
  });
}

// Pantalla de récords con pestañas: supervivencia y cada pista
function showTopTab(id) {
  $('topTabs').innerHTML = [['survival', t('survivalTab')], ...TRACKS.map(T => [T.id, `🏁 ${trackName(T)}`])]
    .map(([k, n]) => `<button data-tab="${k}" class="${k === id ? 'on' : ''}">${n}</button>`).join('');
  $('topTabs').querySelectorAll('button').forEach(b => (b.onclick = () => showTopTab(b.dataset.tab)));
  $('topList2').innerHTML = `<li class="muted">${t('loading')}</li>`;
  if (id === 'survival') fetchTop().then(l => renderTop($('topList2'), l));
  else fetchRaceTop(id).then(l => renderRaceTop($('topList2'), l));
}

async function survivalOver(results) {
  $('topTitle').hidden = false;
  $('topTitle').textContent = t('topSurv');
  $('newBest').textContent = t('newBest');
  const best = Math.max(...results.map(r => r.score));
  const isBest = saveLocalBest(best);
  $('newBest').hidden = !isBest;
  $('best').textContent = localBest();
  const duo = results.length > 1;
  const winner = duo ? (results[0].score === results[1].score ? -1 : results[0].score > results[1].score ? 0 : 1) : 0;
  $('overTitle').textContent = !duo ? t('over') : winner < 0 ? t('tie') : t('wins', { n: nameOf(winner) });
  $('results').className = 'results' + (duo ? ' duo' : '');
  $('results').innerHTML = results.map((r, i) => `
    <div class="res p${i + 1} ${duo && winner === i ? 'win' : ''}">
      ${duo ? `<div class="res-name">${winner === i ? '👑 ' : ''}J${i + 1} · ${escapeHtml(nameOf(i))}</div>` : ''}
      <div class="final">
        <div><b>${r.score}</b><small>${t('points')}</small></div><div><b>${r.distance}</b><small>${t('meters')}</small></div>
        <div><b>${r.coins}</b><small>${t('coins')}</small></div><div><b>${r.gates}</b><small>${t('gates')}</small></div>
        <div><b>${r.maxKmh}</b><small>${t('kmh')}</small></div>
      </div>
    </div>`).join('');
  show('over');
  music.setIntensity(0);
  $('topList').innerHTML = `<li class="muted">${t('loading')}</li>`;
  let res = null;
  for (const r of results) res = await submitScore({ name: nameOf(r.pid), score: r.score, distance: r.distance, coins: r.coins, camera: mode === 'camera' }) || res;
  renderTop($('topList'), res ? res.top : await fetchTop());
}

function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function renderTop(ol, list) {
  if (!list) { ol.innerHTML = `<li class="muted">${t('noServer')}</li>`; return; }
  if (!list.length) { ol.innerHTML = `<li class="muted">${t('noScores')}</li>`; return; }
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

// ------------------------------------------------------------ ajustes
document.querySelectorAll('.seg').forEach(seg => seg.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const v = b.dataset.v, k = seg.dataset.set;
  if (k === 'lang') setLang(v);
  else if (k === 'quality') { S.quality = v; localStorage.setItem('esqui.quality2', v); game.setQuality(v); }
  else if (k === 'detector') { S.detector = v; localStorage.setItem('esqui.detector', v); }
  else if (k === 'seated') { S.seated = v === '1'; localStorage.setItem('esqui.seated', v); }
  else if (k === 'difficulty') { S.difficulty = v; localStorage.setItem('esqui.difficulty', v); }
  applySettings();
  refreshTexts();
  sfx.coin();
}));
$('volMusic').value = music.vol; $('volSfx').value = sfx.vol;
$('volMusic').oninput = () => { audioOn(); music.setVolume(Number($('volMusic').value)); };
$('volSfx').oninput = () => { audioOn(); sfx.setVolume(Number($('volSfx').value)); };
$('volSfx').onchange = () => sfx.coin();

// ------------------------------------------------------------ vestuario
let lockerFor = 0;
function skinSwatch(s) { const c = v => '#' + v.toString(16).padStart(6, '0'); return `background: linear-gradient(135deg, ${c(s.helmet)} 0 22%, ${c(s.jacket)} 22% 55%, ${c(s.jacket2)} 55% 66%, ${c(s.pants)} 66% 88%, ${c(s.ski)} 88%)`; }
function renderLocker() {
  const owned = ownedSkins();
  $('wallet2').textContent = $('wallet').textContent = wallet.coins;
  $('lockerTabs').innerHTML = [0, 1].map(i => `<button data-p="${i}" class="${i === lockerFor ? 'on' : ''}">${t('forPlayer', { n: i + 1 })}</button>`).join('');
  $('lockerTabs').querySelectorAll('button').forEach(b => (b.onclick = () => { lockerFor = Number(b.dataset.p); renderLocker(); }));
  $('skinGrid').innerHTML = SKIN.map((s, i) => {
    const has = owned.has(s.id), on = skins[lockerFor] === i;
    const label = on ? t('wearing') : has ? t('wear') : wallet.coins >= s.price ? t('buy', { p: s.price }) : t('need', { p: s.price - wallet.coins });
    return `<button class="skin ${on ? 'on' : ''} ${has ? 'has' : 'locked'}" data-i="${i}" ${!has && wallet.coins < s.price ? 'disabled' : ''}>
      <span class="sw" style="${skinSwatch(s)}"></span><b>${getLang() === 'en' ? s.en : s.es}</b><small>${label}</small></button>`;
  }).join('');
  $('skinGrid').querySelectorAll('.skin').forEach(b => (b.onclick = () => {
    const i = Number(b.dataset.i), s = SKIN[i];
    if (!ownedSkins().has(s.id)) { if (!wallet.spend(s.price)) return; addOwned(s.id); sfx.fanfare(); } else sfx.coin();
    skins[lockerFor] = i;
    saveChosen(skins);
    game.setSkins([skins[0], skins[1]]);
    renderLocker();
  }));
}

// ------------------------------------------------------------ pantalla completa, pantalla encendida, instalar
function updateFullBtn() { $('btnFull').textContent = document.fullscreenElement ? t('fullOff') : t('fullOn'); $('btnFull').hidden = !document.documentElement.requestFullscreen; }
$('btnFull').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
};
document.addEventListener('fullscreenchange', updateFullBtn);

let lock = null, wantLock = false;
async function wakeLock(on) {
  wantLock = on;
  try {
    if (on && !lock && navigator.wakeLock && !document.hidden) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => (lock = null)); }
    else if (!on && lock) { await lock.release(); lock = null; }
  } catch { lock = null; }
}

let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('btnInstall').hidden = false; });
$('btnInstall').onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice.catch(() => {}); installEvt = null; $('btnInstall').hidden = true; };
if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

// ------------------------------------------------------------ clima del menú: cambia solo cada pocos segundos
let wxMenuAt = 0;
function updateWxChip() {
  const W = WEATHERS[game.weather];
  $('wxChip').innerHTML = `<span>${W.icon}</span> ${getLang() === 'en' ? W.en : W.es}`;
  restartAnim($('wxChip'));
}
function menuWeather(now) {
  if (!MENU_LIKE.has(screen) || game.state !== 'idle') return;
  if (!wxMenuAt) wxMenuAt = now + 9000;
  if (now > wxMenuAt) {
    wxMenuAt = now + 13000;
    game.setWeather(randomWeather(game.weather), 4);
    updateWxChip();
  }
}

// ------------------------------------------------------------ bucle
function resize() { game.resize(innerWidth, innerHeight); positionHud(); }
addEventListener('resize', resize);
resize();
game.setSkins([skins[0], skins[1]]);
game.idle();
refreshTexts();
show('splash');

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t0 = now / 1000;

  // detección de los cuerpos (en un hilo aparte, ~30 veces por segundo)
  if (mode === 'camera' && tracker.running && tracker.tick(now)) {
    const bodies = assignBodies(tracker.people, nPlayers, lastX);
    bodies.forEach((lm, i) => { if (lm) motions[i].update(lm, tracker.aspect, t0); });
    const c = screen === 'calib' ? $('calibCanvas') : $('pip').querySelector('canvas');
    if (!c.closest('[hidden]')) tracker.draw(c, bodies.map((lm, i) => ({ lm, color: motions[i].calibrated ? SKEL[i] : '#ffd21f', label: nPlayers > 1 ? `J${i + 1}` : '' })));
  }

  if (screen === 'calib') updateCalibration(now);
  tickCountdown(now);
  menuWeather(now);
  // copos en primer plano solo en la portada y los menús
  const showFront = MENU_LIKE.has(screen) && !reduceMotion.matches;
  if (showFront) { front.on = true; front.wind = (game.wx?.wind || 0) / 6; front.amount = Math.min(1, Math.max(0.45, game.wx?.snow ?? 0.5)); front.update(dt, t0); }
  else if (front.on) { front.on = false; front.clear(); }

  // controles de cada jugador: cámara + teclado (el teclado siempre funciona)
  const ctls = [];
  for (let i = 0; i < nPlayers; i++) {
    const m = manual.read(dt, nPlayers === 1 ? 'all' : i === 0 ? 'wasd' : 'arrows');
    let c = m;
    const mo = motions[i];
    if (mode === 'camera' && mo.calibrated && screen !== 'calib') {
      const jump = mo.jumps > lastJumps[i];
      lastJumps[i] = mo.jumps;
      c = { steer: Math.abs(m.steer) > 0.05 ? m.steer : mo.sample(t0), tuck: Math.max(m.tuck, mo.tuck), jump: jump || m.jump };
    }
    ctls.push(c);
  }

  // pausa automática si alguien sale del encuadre, y vuelta automática
  if (mode === 'camera' && (screen === 'play' || screen === 'pause')) {
    const allSeen = game.players.every(p => !p.alive || p.finished || t0 - motions[p.id].seenAt < 0.4);
    if (allSeen) { lostSince = 0; seenSince ||= now; } else { seenSince = 0; lostSince ||= now; }
    if (screen === 'play' && lostSince && now - lostSince > 1500) pause('lost');
    if (screen === 'pause' && autoPaused && seenSince && now - seenSince > 700) resume();
  }

  game.update(dt, ctls);
  game.render();
  game.adapt(dt);

  // música: más capas y más rápida cuanto más lejos; el cohete la lleva a tope
  let level = MENU_LIKE.has(screen) ? 1 : 0;
  if (game.state === 'play' || screen === 'countdown') {
    const d = game.lead;
    if (game.trackDef) {
      const f = d / game.trackDef.len;       // con meta, según lo que falta: el último tramo, a tope
      level = f < 0.2 ? 1 : f < 0.5 ? 2 : f < 0.8 ? 3 : 4;
      if (gameMode === 'race' && f >= 0.8 && f < 1 && !raceBanner && game.state === 'play') { raceBanner = true; banner(t('lastStretch')); }
    } else level = d < 150 ? 1 : d < 500 ? 2 : d < 1000 ? 3 : 4;
  }
  if (game.state === 'play' && level > lastLevel && level >= 2 && gameMode !== 'practice') { if (gameMode !== 'race' || level < 4) banner(t('levelUp')); sfx.levelUp(); }
  if (game.state === 'play') lastLevel = level;
  music.setIntensity(level, game.state === 'play' && game.players.some(p => p.power.rocket > 0));
  if (screen === 'pause') music.setDuck(0.5); else if (screen === 'play') music.setDuck(1);

  const lead = game.players.reduce((a, p) => (p.speed > a.speed ? p : a), game.players[0]);
  sfx.ambient(lead.speed, ctls[game.players.indexOf(lead)]?.steer || 0, lead.grounded, game.state === 'play');
  if (screen === 'play' || screen === 'countdown' || screen === 'pause') updateHud(ctls, now);
  if (screen === 'play' && nPlayers > 1) checkOvertake(now);
}
requestAnimationFrame(frame);

// para depurar desde la consola
window.esqui = { game, tracker, motions, music };
