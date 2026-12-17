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

// ---- fantasma: la mejor bajada de cada pista en este dispositivo
export function loadGhost(track) {
  try { return JSON.parse(localStorage.getItem('esqui.ghost.' + track)) || null; } catch { return null; }
}
export function saveGhost(track, g) {
  try { localStorage.setItem('esqui.ghost.' + track, JSON.stringify(g)); } catch { /* sin espacio: no pasa nada */ }
}

// ---- monedero y vestuario
export const wallet = {
  get coins() { return Number(localStorage.getItem('esqui.wallet') || 0); },
  add(n) { localStorage.setItem('esqui.wallet', String(this.coins + Math.max(0, n | 0))); },
  spend(n) { if (this.coins < n) return false; localStorage.setItem('esqui.wallet', String(this.coins - n)); return true; },
};
export function ownedSkins() {
  try { return new Set(JSON.parse(localStorage.getItem('esqui.owned')) || ['turquesa', 'morado']); } catch { return new Set(['turquesa', 'morado']); }
}
export function addOwned(id) { const s = ownedSkins(); s.add(id); localStorage.setItem('esqui.owned', JSON.stringify([...s])); }
export function chosenSkins() {
  try { const a = JSON.parse(localStorage.getItem('esqui.skins')); if (Array.isArray(a) && a.length === 2) return a; } catch { /* nada */ }
  return [0, 1];
}
export function saveChosen(a) { localStorage.setItem('esqui.skins', JSON.stringify(a)); }
