// Idiomas: español (el de la página) e inglés.
//  - Textos de la página: elementos con data-i18n="clave" (el español se toma del propio HTML).
//  - Textos del código: t('clave', { variables }).
let lang = localStorage.getItem('esqui.lang') || ((navigator.language || 'es').startsWith('es') ? 'es' : 'en');
export const getLang = () => lang;

const STR = {
  // general
  back: ['Volver', 'Back'], yes: ['Sí', 'Yes'], no: ['No', 'No'],
  player: ['Esquiador {n}', 'Skier {n}'],
  // menú
  'ticker': [
    ['🏁 Carreras a la meta', '👻 Fantasma de tu récord', '🌌 Aurora boreal', '🌪️ Ventiscas', '⚡ Turbos', '🌙 Noche con linterna', '🎽 Trajes nuevos', '👥 Dos jugadores, una cámara', '🌫️ Niebla espesa', '🔄 Giros de 360°'],
    ['🏁 Races to the finish', '👻 Race your own ghost', '🌌 Northern lights', '🌪️ Blizzards', '⚡ Boost pads', '🌙 Night with a headlamp', '🎽 New outfits', '👥 Two players, one camera', '🌫️ Thick fog', '🔄 360° spins'],
  ],
  camInsecure: ['La cámara solo funciona con <b>https://</b> (o en <b>localhost</b>). En la red local abre la dirección <b>https://…:8443</b> que muestra el servidor e instala su certificado (<a href="esqui-ca.crt">esqui-ca.crt</a>). En Render ya va con HTTPS.',
    'The camera only works over <b>https://</b> (or on <b>localhost</b>). On a local network open the <b>https://…:8443</b> address shown by the server and install its certificate (<a href="esqui-ca.crt">esqui-ca.crt</a>). Render already uses HTTPS.'],
  camUnsupported: ['Este navegador no permite usar la cámara. Prueba con Chrome, Edge, Firefox o Safari actualizados.', 'This browser cannot use the camera. Try an up-to-date Chrome, Edge, Firefox or Safari.'],
  fullOn: ['⛶ Pantalla completa', '⛶ Full screen'], fullOff: ['⛶ Salir de pantalla completa', '⛶ Exit full screen'],
  // modos
  'mode.title1': ['1 jugador: ¿a qué jugamos?', '1 player: what shall we play?'],
  'mode.title2': ['2 jugadores: ¿a qué jugamos?', '2 players: what shall we play?'],
  'mode.raceLead1': ['Contra el reloj y contra tu <b>fantasma</b>: tu mejor bajada esquía a tu lado. Sin vidas: caerse solo hace perder tiempo. Solo escudos y turbos.', 'Against the clock and your own <b>ghost</b>: your best run skis next to you. No lives: falling only costs time. Only shields and boosts.'],
  'mode.raceLead2': ['Sin vidas: caerse solo hace perder tiempo. Gana quien llega primero. Sin cohetes ni ventajas: solo <b>escudos</b> y <b>turbos</b>, siempre de dos en dos para que sea parejo.', 'No lives: falling only costs time. First to the finish wins. No rockets or advantages: only <b>shields</b> and <b>boosts</b>, always in pairs so it is fair.'],
  'mode.survLead1': ['Pista sin fin, 3 vidas y todos los potenciadores. ¿Hasta dónde llegas?', 'Endless slope, 3 lives and every power-up. How far can you go?'],
  'mode.survLead2': ['Pista sin fin y 3 vidas cada uno. Gana quien haga más puntos.', 'Endless slope and 3 lives each. Most points wins.'],
  'mode.firstTime': ['¿Primera vez? Haz la <b>práctica</b> (1 minuto).', 'First time? Try the <b>practice</b> (1 minute).'],
  'mode.practiceBtn': ['🎓 Práctica', '🎓 Practice'],
  yourRecord: ['Tu récord: {t}', 'Your best: {t}'], noRecord: ['Sin récord todavía', 'No record yet'],
  serverRecord: ['Récord: {t} · {n}', 'Record: {t} · {n}'], ghostOn: ['👻 con fantasma', '👻 with ghost'],
  // calibración
  'calib.title': ['Calibración', 'Calibration'], 'calib.title2': ['Calibración · 2 jugadores', 'Calibration · 2 players'],
  'calib.titleRace': ['Carrera · Pista {t}', 'Race · {t} run'], 'calib.titlePractice': ['Práctica', 'Practice'],
  'calib.steps1': ['<li>Apoya el dispositivo a la altura del pecho y aléjate unos <b>2 metros</b>.</li><li>Que se vean tus <b>hombros y caderas</b> (mejor también las rodillas), con buena luz.</li><li>Quédate <b>quieto y derecho</b> un momento.</li>',
    '<li>Place the device at chest height and step back about <b>2 metres</b>.</li><li>Make sure your <b>shoulders and hips</b> (ideally knees too) are visible, with good light.</li><li>Stand <b>still and upright</b> for a moment.</li>'],
  'calib.steps2': ['<li>Apoya el dispositivo a la altura del pecho. Poneos los dos a unos <b>3 metros</b>, separados.</li><li><b>Jugador 1 a la izquierda</b> de la pantalla, <b>jugador 2 a la derecha</b>.</li><li>Quedaos <b>quietos</b>; luego <b>inclinaos a cada lado</b> y <b>saltad</b> para empezar.</li>',
    '<li>Place the device at chest height. Both stand about <b>3 metres</b> away, apart.</li><li><b>Player 1 on the left</b> of the screen, <b>player 2 on the right</b>.</li><li>Stand <b>still</b>; then <b>lean to each side</b> and <b>jump</b> to start.</li>'],
  'calib.seated': ['<li><b>Modo sentado</b>: inclina el torso para girar y <b>levanta los dos brazos</b> para saltar.</li>', '<li><b>Seated mode</b>: lean your upper body to steer and <b>raise both arms</b> to jump.</li>'],
  'calib.jump': ['Salta', 'Jump'], 'calib.arms': ['Levanta los brazos', 'Raise both arms'],
  searching: ['Buscando…', 'Looking…'], notSeen: ['No te veo', "Can't see you"], tooClose: ['Aléjate un poco (no veo las caderas)', 'Step back (hips not visible)'],
  still: ['Quieto…', 'Hold still…'], ready: ['Listo ✓', 'Ready ✓'], readyDuo: ['¡Listo! ✓', 'Ready! ✓'], jumpToStart: ['Inclínate y salta para empezar', 'Lean, then jump to start'], armsToStart: ['Inclínate y levanta los brazos', 'Lean, then raise your arms'],
  'cm.noOneDuo': ['No os veo. Poneos los dos delante de la cámara, a unos 3 metros.', "Can't see you. Both stand in front of the camera, about 3 metres away."],
  'cm.noOne': ['No te veo. Colócate delante de la cámara, a unos 2 metros.', "Can't see you. Stand in front of the camera, about 2 metres away."],
  'cm.onlyOne': ['Solo veo a una persona. Separaos un poco y que se vea a los dos enteros.', 'I only see one person. Move apart so both of you are fully visible.'],
  'cm.stillDuo': ['Quedaos quietos y derechos…', 'Stand still and upright…'],
  'cm.still': ['Quédate quieto y derecho…', 'Stand still and upright…'],
  'cm.hips': ['Aléjate un poco más: no veo tus caderas. Quédate quieto…', "Step back a little: I can't see your hips. Hold still…"],
  'cm.duoReady': ['¡Listos! Inclinaos a cada lado y saltad los dos para empezar (o pulsad «¡A esquiar!»)', 'Ready! Lean to each side, then both jump to start (or press "Let\'s ski!")'],
  'cm.go': ['¡Vamos!', "Let's go!"],
  'cm.ready': ['¡Listo! Prueba los movimientos o pulsa «¡A esquiar!»', 'Ready! Try the moves or press "Let\'s ski!"'],
  'cm.perfect': ['¡Perfecto! Empezamos…', 'Perfect! Starting…'],
  'cm.dark': ['💡 Hay poca luz: enciende una luz o ponte de cara a una ventana.', '💡 It is too dark: turn on a light or face a window.'],
  'cm.loadingCam': ['Pidiendo permiso para usar la cámara…', 'Asking for camera permission…'],
  'cm.loadingDet': ['Cargando el detector de movimiento (solo tarda la primera vez)…', 'Loading the motion detector (only slow the first time)…'],
  'cm.noPerm': ['No hay permiso para usar la cámara. Actívalo en el navegador y vuelve a intentarlo.', 'No camera permission. Allow it in the browser and try again.'],
  'cm.noCam': ['No encuentro ninguna cámara en este dispositivo.', 'No camera found on this device.'],
  'cm.fail': ['No pude iniciar la cámara o el detector: {e}', 'Could not start the camera or detector: {e}'],
  camInfo: ['Detector: {d}. Todo se procesa en este dispositivo; el vídeo no sale de aquí.', 'Detector: {d}. Everything runs on this device; the video never leaves it.'],
  'hint.dark': ['💡 Poca luz', '💡 Too dark'], 'hint.hips': ['↔ Aléjate: no veo tus caderas', "↔ Step back: hips not visible"],
  // partida
  go: ['¡YA!', 'GO!'], pause: ['Pausa', 'Paused'], lostOne: ['No te veo', "Can't see you"], lostTwo: ['No os veo', "Can't see you"],
  lostMsg: ['Vuelve delante de la cámara y seguimos solos.', 'Step back in front of the camera and we will resume.'],
  left: ['faltan {m} m', '{m} m to go'], finished: ['¡Meta!', 'Finish!'],
  lives0: ['¡Se acabó!', 'Game over!'], out: ['¡Fuera!', 'Out!'], ouch: ['¡Ay!', 'Ouch!'],
  gate: ['Puerta +{p}', 'Gate +{p}'], gateMiss: ['Puerta fallada', 'Missed gate'], bigJump: ['¡Gran salto!', 'Big jump!'],
  saved: ['¡Salvado! +10', 'Cleared! +10'], shieldSaved: ['¡El escudo te salvó!', 'Shield saved you!'],
  boost: ['¡Turbo!', 'Boost!'], trick: ['¡Giro 360! +75', '360 spin! +75'], near: ['¡Por poco! +15', 'Close call! +15'],
  combo: ['Racha ×{c}', 'Streak ×{c}'], overtake: ['¡{n} adelanta!', '{n} takes the lead!'],
  levelUp: ['¡Sube el ritmo!', 'Picking up the pace!'], lastStretch: ['¡Último tramo!', 'Final stretch!'],
  gust: ['🌪️ ¡Ráfaga de viento!', '🌪️ Wind gust!'],
  'wx.ventisca': ['El viento te empuja', 'The wind pushes you'], 'wx.noche': ['Llevas linterna en el casco', 'Headlamp on'],
  'wx.aurora': ['Llevas linterna en el casco', 'Headlamp on'], 'wx.niebla': ['Poca visibilidad', 'Low visibility'], 'wx.nevada': ['Nieva con fuerza', 'Heavy snow'],
  // práctica
  'pr.left': ['Inclínate a la IZQUIERDA para coger las monedas', 'Lean LEFT to grab the coins'],
  'pr.right': ['Ahora a la DERECHA', 'Now lean RIGHT'],
  'pr.tuck': ['AGÁCHATE (dobla las rodillas) para ir más rápido', 'TUCK (bend your knees) to go faster'],
  'pr.jump': ['¡SALTA los troncos!', 'JUMP over the logs!'],
  'pr.jumpSeated': ['¡LEVANTA LOS BRAZOS para saltar los troncos!', 'RAISE YOUR ARMS to jump the logs!'],
  'pr.dodge': ['Esquiva los árboles', 'Dodge the trees'],
  'pr.boost': ['Pisa el TURBO azul', 'Ride over the blue BOOST'],
  'pr.gate': ['Pasa entre las banderas', 'Go between the flags'],
  'pr.finish': ['¡A la meta!', 'To the finish!'],
  practiceDone: ['🎓 ¡Ya sabes esquiar!', '🎓 You know how to ski!'],
  practiceMsg: ['Lo hiciste en {t}. Ahora prueba una carrera o la supervivencia.', 'Done in {t}. Now try a race or survival.'],
  // final
  over: ['¡Fin de la bajada!', 'Run over!'], tie: ['¡Empate!', "It's a tie!"], wins: ['¡Gana {n}!', '{n} wins!'],
  nobody: ['Nadie llegó a la meta', 'Nobody reached the finish'], trackTime: ['Pista {t}: {s}', '{t} run: {s}'],
  newBest: ['¡Nuevo récord personal!', 'New personal best!'], newTrackBest: ['¡Nuevo récord en la pista {t}!', 'New record on the {t} run!'],
  ghostBeat: ['👻 ¡Le ganaste a tu fantasma!', '👻 You beat your ghost!'],
  ghostLost: ['👻 Tu fantasma fue {d} s más rápido', '👻 Your ghost was {d} s faster'],
  place: ['{p}º puesto', '{p}{o} place'], didntFinish: ['No llegó', 'Did not finish'], ofM: ['{d} de {l} m', '{d} of {l} m'],
  coinsKmh: ['{c} monedas · {k} km/h máx.', '{c} coins · {k} km/h max'], yourBestTime: ['¡Tu mejor tiempo!', 'Your best time!'],
  points: ['puntos', 'points'], meters: ['metros', 'metres'], coins: ['monedas', 'coins'], gates: ['puertas', 'gates'], kmh: ['km/h máx.', 'km/h max'],
  earned: ['+{c} 🪙 para el vestuario (tienes {w})', '+{c} 🪙 for the locker (you have {w})'],
  topSurv: ['Mejores marcas', 'High scores'], topRace: ['Mejores tiempos · Pista {t}', 'Best times · {t} run'],
  loading: ['Cargando…', 'Loading…'], noServer: ['La tabla compartida no está disponible (¿abriste el archivo sin servidor?).', 'The shared table is not available (did you open the file without the server?).'],
  noTimes: ['Todavía no hay tiempos en esta pista.', 'No times on this run yet.'], noScores: ['Todavía no hay marcas. ¡Sé el primero!', 'No scores yet. Be the first!'],
  survivalTab: ['❤️ Supervivencia', '❤️ Survival'],
  // vestuario
  owned: ['Tuyo', 'Owned'], wearing: ['Puesto', 'Wearing'], wear: ['Ponérselo', 'Wear'], buy: ['Comprar · {p} 🪙', 'Buy · {p} 🪙'], need: ['Faltan {p} 🪙', '{p} 🪙 short'],
  forPlayer: ['Para J{n}', 'For P{n}'],
  // potenciadores
  'pw.magnet': ['Atrae las monedas cercanas.', 'Pulls in nearby coins.'],
  'pw.rocket': ['Vuelas por encima de todo y recoges monedas en el aire.', 'Fly over everything and grab coins in the air.'],
  'pw.shield': ['Aguanta un choque sin perder vida.', 'Survive one crash without losing a life.'],
  'pw.x2': ['Todos los puntos valen el doble.', 'All points count double.'],
  'pw.jump': ['Saltas mucho más alto.', 'Jump much higher.'],
  'pwn.magnet': ['Imán', 'Magnet'], 'pwn.rocket': ['Cohete', 'Rocket'], 'pwn.shield': ['Escudo', 'Shield'], 'pwn.x2': ['Puntos ×2', 'Points ×2'], 'pwn.jump': ['Supersalto', 'Super jump'],
  'track.verde': ['Verde', 'Green'], 'track.azul': ['Azul', 'Blue'], 'track.roja': ['Roja', 'Red'], 'track.negra': ['Negra', 'Black'],
};

// HTML en inglés de los elementos con data-i18n
const EN_HTML = {
  'hud.points': 'points', 'hud.meters': 'metres', 'hud.coins': 'coins', 'hud.tuck': 'TUCK', 'hud.out': 'OUT', 'hud.wait': 'waiting for the other player…',
  'splash.badge': '📷 Play with your whole body', 'splash.sub': 'lean · tuck · jump', 'splash.tap': 'Tap to start',
  'menu.chip': '📷 Play with your whole body · no controller', 'menu.sub': 'lean your body',
  'menu.lead': '<b>Lean</b> to steer, <b>tuck</b> to fly down the slope and <b>jump</b> logs and rocks. Hit the <b>boosts</b>, spin in the air and challenge a friend… or your own <b>ghost</b>.',
  'menu.p1': 'Player 1', 'menu.p2': 'Player 2',
  'menu.cam1': '📷 1 player<small>with the camera</small>', 'menu.cam2': '👥 2 players<small>same camera</small>',
  'menu.keys1': '⌨️ 1 player<small>keyboard or touch</small>', 'menu.keys2': '⌨️ 2 players<small>WASD and arrows</small>',
  'menu.practice': '🎓<span>Practice</span>', 'menu.locker': '🎽<span>Locker</span>', 'menu.top': '🏆<span>Records</span>', 'menu.help': '❓<span>How to play</span>',
  'menu.settings': '⚙️ Settings', 'menu.full': '⛶ Full screen', 'menu.install': '📲 Install', 'menu.best': 'Your best on this device:',
  'mode.raceTitle': '🏁 Race to the finish', 'mode.survTitle': '❤️ Survival', 'mode.survBtn': 'Play survival', back: 'Back',
  'calib.try': 'Try the moves (lean as far as you can to each side):', 'calib.left': 'Lean left', 'calib.right': 'Lean right', 'calib.tuck': 'Tuck',
  'set.sens': 'Sensitivity', 'calib.go': "Let's ski!", 'calib.recal': 'Recalibrate', 'pause.resume': 'Resume', 'pause.quit': 'Quit',
  'over.again': 'Again', 'over.menu': 'Menu', 'top.title': 'Records',
  'set.title': 'Settings', 'set.lang': 'Language', 'set.music': 'Music', 'set.sfx': 'Sound effects', 'set.quality': 'Graphics', 'set.low': 'Light', 'set.high': 'High',
  'set.detector': 'Detector', 'set.fast': 'Fast', 'set.precise': 'Precise', 'set.seated': 'Seated mode', 'set.diff': 'Difficulty', 'set.easy': 'Easy', 'set.normal': 'Normal', 'set.hard': 'Hard',
  no: 'No', yes: 'Yes',
  'set.notes': '<li><b>Precise</b>: more accurate but heavier detector (9 MB download the first time). For powerful devices.</li><li><b>Seated mode</b>: steer by leaning your upper body and jump by raising both arms.</li><li><b>Difficulty</b>: changes speed and obstacles in survival (races are the same for everyone).</li>',
  'locker.title': 'Locker', 'locker.lead': 'Collect coins in any game and trade them for new outfits.',
  'help.a': '<h2>How to play</h2><table class="moves"><tr><th>With your body</th><th>Keyboard</th><th>Touch</th><th>Effect</th></tr><tr><td>Lean to a side (or step)</td><td>A D · ← →</td><td>Drag sideways</td><td>Steer</td></tr><tr><td>Tuck (bend your knees)</td><td>S · ↓</td><td>Two fingers</td><td>More speed</td></tr><tr><td>Jump (or raise your arms in seated mode)</td><td>W / Space · ↑ / Enter</td><td>Swipe up</td><td>Jump logs and rocks</td></tr></table><h3>Power-ups (survival)</h3>',
  'help.b': '<h3>Modes</h3><ul class="tips"><li><b>Race to the finish</b> (1 or 2 players): 4 runs (Green 800 m, Blue 1500 m, Red 2500 m and Black 4000 m). No lives: falling only costs time. Only shields and boosts, always in pairs. Your best run appears as a transparent <b>ghost</b> for you to beat.</li><li><b>Survival</b>: endless slope and 3 lives; most points wins.</li><li><b>Practice</b>: a short run that teaches every move.</li><li><b>Weather</b>: every game rolls random weather: sun, sunrise, sunset, clouds, snowfall, thick fog, blizzard (the wind pushes you) or a starry night or northern lights (you wear a headlamp).</li><li><b>Two players with the camera</b>: about 3 metres away and apart. Whoever appears on the <b>left</b> of the screen is player 1; on the <b>right</b>, player 2. With the keyboard: <b>W A S D</b> and <b>arrows</b>.</li></ul><h3>Tips</h3><ul class="tips"><li>Ride over the <b>blue arrow</b> pads: they are <b>boosts</b>.</li><li>Off a <b>ramp</b> you spin 360° in the air: land it for +75. Skimming past an obstacle gives +15.</li><li>Dodge <b>trees</b> and <b>snowmen</b>; <b>rocks</b> and <b>logs</b> can be jumped. Go between the <b>flags</b> to build a streak.</li><li>Spend your coins on outfits in the <b>Locker</b>.</li><li>P or Esc: pause. C: show or hide the camera. The video never leaves your device.</li></ul>',
};

const ORDINAL = n => (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');

export function t(key, vars = {}) {
  const e = STR[key];
  let s = e ? e[lang === 'en' ? 1 : 0] : key;
  if (typeof s !== 'string') return s;
  if (vars.p != null && lang === 'en') vars = { ...vars, o: ORDINAL(vars.p) };
  else if (vars.p != null) vars = { ...vars, o: '' };
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
}

const original = new WeakMap();
export function applyLang(root = document) {
  document.documentElement.lang = lang;
  root.querySelectorAll('[data-i18n]').forEach(el => {
    if (!original.has(el)) original.set(el, el.innerHTML);
    const key = el.dataset.i18n;
    el.innerHTML = lang === 'en' && EN_HTML[key] != null ? EN_HTML[key] : original.get(el);
  });
}
export function setLang(l) { lang = l; localStorage.setItem('esqui.lang', l); applyLang(); }
