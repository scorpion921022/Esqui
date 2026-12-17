// Clima y hora del día. Cada partida sale uno al azar; en el menú van cambiando poco a poco.
// Todo son números y colores que se mezclan suavemente de un clima a otro.
import * as THREE from 'three';

const base = {
  top: 0x3f7fd6, horizon: 0xd9e9fb, bottom: 0xeef5ff,
  sun: [22, 55, -30], sunCol: 0xfff1dc, sunI: 2.1, sunDisk: 1, sunGlow: 1,
  hemiSky: 0xe6f1ff, hemiGround: 0x8ea6c8, hemiI: 1.25, fillI: 0.55,
  fog: 0xdde9f7, near: 65, far: 225, haze: 0,
  snow: 0.18, snowSize: 1, fall: 1.4, wind: 0.4, gust: 0,
  stars: 0, aurora: 0, moon: 0, night: 0,
  clouds: 0.92, cloudCol: 0xffffff, exposure: 1.08, lamp: 0,
};

export const WEATHERS = {
  sol: { ...base, icon: '☀️', es: 'Día soleado', en: 'Sunny day' },
  amanecer: {
    ...base, icon: '🌄', es: 'Amanecer rosa', en: 'Pink sunrise',
    top: 0x5a6fc4, horizon: 0xffc2c9, bottom: 0xfff0ea, sun: [80, 14, -160], sunCol: 0xffc9a8, sunI: 1.7,
    hemiSky: 0xffe0e6, hemiGround: 0x9a8ab8, hemiI: 1.1, fog: 0xf6dbe0, near: 60, far: 230, exposure: 1.1, cloudCol: 0xffe2ea,
  },
  atardecer: {
    ...base, icon: '🌅', es: 'Atardecer', en: 'Sunset',
    top: 0x34407f, horizon: 0xffa35c, bottom: 0xffd9b8, sun: [-90, 10, -150], sunCol: 0xffa060, sunI: 1.9, sunGlow: 1.6,
    hemiSky: 0xffc9a0, hemiGround: 0x6a5a92, hemiI: 0.95, fillI: 0.4, fog: 0xf0b892, near: 60, far: 230, exposure: 1.05, cloudCol: 0xffb48a,
  },
  nublado: {
    ...base, icon: '☁️', es: 'Nublado', en: 'Cloudy',
    top: 0x8e9db3, horizon: 0xd3d9e2, bottom: 0xe6eaf0, sunI: 0.9, sunDisk: 0, sunGlow: 0.2,
    hemiSky: 0xe2e8f0, hemiGround: 0x9aa6b8, hemiI: 1.45, fog: 0xd6dce5, near: 50, far: 200, haze: 0.25,
    snow: 0.3, clouds: 1, cloudCol: 0xc8cfd9, exposure: 1.02,
  },
  nevada: {
    ...base, icon: '🌨️', es: 'Nevada', en: 'Snowfall',
    top: 0x9aa8bc, horizon: 0xd6dde7, bottom: 0xe8edf3, sunI: 0.6, sunDisk: 0, sunGlow: 0.1,
    hemiSky: 0xe8eef6, hemiGround: 0xa0acbe, hemiI: 1.55, fog: 0xd9e0ea, near: 28, far: 150, haze: 0.55,
    snow: 1, snowSize: 1.6, fall: 2.2, wind: 0.8, clouds: 1, cloudCol: 0xbfc8d4, exposure: 1.02,
  },
  niebla: {
    ...base, icon: '🌫️', es: 'Niebla espesa', en: 'Thick fog',
    top: 0xc9d1dc, horizon: 0xe4e8ee, bottom: 0xeef1f5, sunI: 0.5, sunDisk: 0, sunGlow: 0.3,
    hemiSky: 0xf0f3f7, hemiGround: 0xb0b8c6, hemiI: 1.6, fog: 0xe3e7ed, near: 6, far: 62, haze: 0.95,
    snow: 0.15, clouds: 0, exposure: 1.0,
  },
  ventisca: {
    ...base, icon: '🌪️', es: 'Ventisca', en: 'Blizzard',
    top: 0x7d8aa0, horizon: 0xc3ccd8, bottom: 0xd8dee7, sunI: 0.4, sunDisk: 0, sunGlow: 0,
    hemiSky: 0xdfe6ef, hemiGround: 0x8e9aae, hemiI: 1.5, fog: 0xc9d1dc, near: 14, far: 95, haze: 0.8,
    snow: 1, snowSize: 1.25, fall: 3.2, wind: 9, gust: 1, clouds: 1, cloudCol: 0x9aa4b4, exposure: 1.0,
  },
  noche: {
    ...base, icon: '🌙', es: 'Noche estrellada', en: 'Starry night',
    top: 0x060b1f, horizon: 0x1d2a52, bottom: 0x24305a, sun: [-40, 60, -120], sunCol: 0x9fb8ff, sunI: 0.75, sunDisk: 0, sunGlow: 0,
    hemiSky: 0x6f86c8, hemiGround: 0x1a2340, hemiI: 0.75, fillI: 0.2, fog: 0x18224a, near: 40, far: 190,
    snow: 0.25, stars: 1, moon: 1, night: 1, clouds: 0.5, cloudCol: 0x2a3560, exposure: 1.15, lamp: 1,
  },
  aurora: {
    ...base, icon: '🌌', es: 'Aurora boreal', en: 'Northern lights',
    top: 0x04101f, horizon: 0x123a4a, bottom: 0x1a3a50, sun: [-40, 60, -120], sunCol: 0x9fe8d0, sunI: 0.8, sunDisk: 0, sunGlow: 0,
    hemiSky: 0x7fc6c4, hemiGround: 0x1a2a44, hemiI: 0.7, fillI: 0.2, fog: 0x123044, near: 45, far: 200,
    snow: 0.12, stars: 1, aurora: 1, moon: 0.6, night: 1, clouds: 0.2, cloudCol: 0x1d3a50, exposure: 1.15, lamp: 1,
  },
};
export const WEATHER_IDS = Object.keys(WEATHERS);

// Estado mezclable: colores como THREE.Color y números
const COLOR_KEYS = ['top', 'horizon', 'bottom', 'sunCol', 'hemiSky', 'hemiGround', 'fog', 'cloudCol'];
const NUM_KEYS = ['sunI', 'sunDisk', 'sunGlow', 'hemiI', 'fillI', 'near', 'far', 'haze', 'snow', 'snowSize', 'fall', 'wind', 'gust', 'stars', 'aurora', 'moon', 'night', 'clouds', 'exposure', 'lamp'];

export function toState(w) {
  const s = {};
  for (const k of COLOR_KEYS) s[k] = new THREE.Color(w[k]);
  for (const k of NUM_KEYS) s[k] = w[k];
  s.sun = new THREE.Vector3(...w.sun).normalize();
  return s;
}

// Acerca el estado "cur" al destino "to" (k: 0..1)
export function mixState(cur, to, k) {
  for (const key of COLOR_KEYS) cur[key].lerp(to[key], k);
  for (const key of NUM_KEYS) cur[key] += (to[key] - cur[key]) * k;
  cur.sun.lerp(to.sun, k).normalize();
}

// Sorteo para cada partida: más a menudo días despejados, pero salen todos
const WEIGHTS = { sol: 2, amanecer: 1.2, atardecer: 1.4, nublado: 1, nevada: 1.3, niebla: 0.9, ventisca: 0.9, noche: 1.2, aurora: 1 };
export function randomWeather(except) {
  const ids = WEATHER_IDS.filter(id => id !== except);
  let r = Math.random() * ids.reduce((a, id) => a + WEIGHTS[id], 0);
  for (const id of ids) { r -= WEIGHTS[id]; if (r <= 0) return id; }
  return ids[0];
}
