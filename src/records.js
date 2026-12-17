// Récords: el mejor de este dispositivo (localStorage) y la tabla compartida del servidor.
export function localBest() { return Number(localStorage.getItem('esqui.best') || 0); }
export function saveLocalBest(score) {
  const prev = localBest();
  if (score > prev) { localStorage.setItem('esqui.best', String(score)); return true; }
  return false;
}

export async function fetchTop() {
  try {
    const r = await fetch('api/scores', { cache: 'no-store' });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}

export async function submitScore(entry) {
  try {
    const r = await fetch('api/scores', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}

// ---- modo carrera: mejores tiempos por pista
export function localRaceBest(track) {
  try { return JSON.parse(localStorage.getItem('esqui.race.' + track)) || null; } catch { return null; }
}
export function saveLocalRaceBest(track, time, name) {
  const prev = localRaceBest(track);
  if (!prev || time < prev.time) { localStorage.setItem('esqui.race.' + track, JSON.stringify({ time, name })); return true; }
  return false;
}
export async function fetchRaceTop(track) {
  try {
    const r = await fetch('api/race?track=' + encodeURIComponent(track), { cache: 'no-store' });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
export async function submitRace(entry) {
  try {
    const r = await fetch('api/race', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
export function fmtTime(t) {
  if (t == null) return '—';
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
}
