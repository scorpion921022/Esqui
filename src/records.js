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
