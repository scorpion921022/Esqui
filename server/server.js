#!/usr/bin/env node
// Servidor de Esquí: entrega los archivos del juego (una vez; luego quedan en caché) y guarda
// los récords. No procesa vídeo: la cámara y la detección del cuerpo corren en cada dispositivo.
// Sin dependencias externas.
//
//  - En Render (o con la variable PORT): un solo servidor HTTP en PORT; Render pone el HTTPS.
//  - En red local: HTTP en 8080 (vale para localhost) y HTTPS en 8443 con un certificado propio
//    generado al arrancar (la cámara exige HTTPS fuera de localhost).
import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { createCA, createServerCert } from './cert.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ON_RENDER = !!process.env.RENDER;
const HTTP_PORT = Number(process.argv[2] || process.env.PORT || 8080);
const HTTPS_PORT = Number(process.env.HTTPS_PORT || 8443);
const DATA_DIR = path.join(ROOT, 'data');
const CERT_DIR = path.join(ROOT, 'certs');
const SCORES_FILE = path.join(DATA_DIR, 'scores.json');
const RACE_FILE = path.join(DATA_DIR, 'race.json');
const RACE_TRACKS = ['verde', 'azul', 'roja', 'negra'];   // las mismas pistas que src/game.js

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.wasm': 'application/wasm', '.task': 'application/octet-stream',
  '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};
const ALLOWED = ['index.html', 'style.css', 'favicon.svg', 'sw.js', 'manifest.webmanifest', 'icons', 'dist', 'vendor', 'models'];
const COMPRESS = new Set(['.html', '.js', '.css', '.svg', '.json', '.wasm']);

// --------------------------------------------------------------- archivos (con gzip en memoria)
const cache = new Map(); // ruta -> { mtime, raw, gz }
function loadFile(file) {
  const st = fs.statSync(file);
  const c = cache.get(file);
  if (c && c.mtime === st.mtimeMs) return c;
  const raw = fs.readFileSync(file);
  const entry = { mtime: st.mtimeMs, raw, gz: COMPRESS.has(path.extname(file)) ? zlib.gzipSync(raw, { level: 6 }) : null, etag: `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"` };
  cache.set(file, entry);
  return entry;
}

function serveStatic(req, res, url) {
  if (url === '/') url = '/index.html';
  const rel = path.normalize(url).replace(/^([/\\])+/, '');
  if (!ALLOWED.some(a => rel === a || rel.startsWith(a + '/') || rel.startsWith(a + path.sep))) return send(res, 404, 'No encontrado');
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT + path.sep)) return send(res, 403, 'Prohibido');
  let f;
  try { f = loadFile(file); } catch { return send(res, 404, 'No encontrado'); }
  const big = rel.startsWith('vendor') || rel.startsWith('models');
  const headers = {
    'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
    // La librería y el modelo (~16 MB) se guardan en caché una semana; el juego se revalida.
    'Cache-Control': big ? 'public, max-age=604800' : 'no-cache',
    'ETag': f.etag,
    'X-Content-Type-Options': 'nosniff',
    'Vary': 'Accept-Encoding',
  };
  if (req.headers['if-none-match'] === f.etag) { res.writeHead(304, headers); return res.end(); }
  const gz = f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (gz) headers['Content-Encoding'] = 'gzip';
  const body = gz ? f.gz : f.raw;
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

function send(res, code, text, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(text);
}

// --------------------------------------------------------------- récords
let scores = [];
try { scores = JSON.parse(fs.readFileSync(SCORES_FILE, 'utf8')); if (!Array.isArray(scores)) scores = []; } catch { scores = []; }
let saveTimer = null;
function saveScores() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(SCORES_FILE, JSON.stringify(scores)); }
    catch (e) { console.warn('No pude guardar los récords:', e.message); }
  }, 500);
}
const posts = new Map(); // ip -> [ms de los últimos envíos]
function allowPost(req) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
  const now = Date.now();
  const recent = (posts.get(ip) || []).filter(t => now - t < 10000);
  if (recent.length >= 4) return false;
  recent.push(now);
  posts.set(ip, recent);
  if (posts.size > 5000) posts.clear();
  return true;
}
function readBody(req, cb) {
  let body = '';
  req.on('data', c => { body += c; if (body.length > 1024) req.destroy(); });
  req.on('end', () => { let d; try { d = JSON.parse(body); } catch { d = null; } cb(d); });
}
const cleanName = n => String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16) || 'Anónimo';

// Mejores tiempos del modo carrera, por pista
let race = {};
try { race = JSON.parse(fs.readFileSync(RACE_FILE, 'utf8')) || {}; } catch { race = {}; }
let raceTimer = null;
function saveRace() {
  clearTimeout(raceTimer);
  raceTimer = setTimeout(() => {
    try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(RACE_FILE, JSON.stringify(race)); }
    catch (e) { console.warn('No pude guardar los tiempos:', e.message); }
  }, 500);
}
function handleRace(req, res, query) {
  if (req.method === 'GET') {
    const t = query.get('track');
    if (!RACE_TRACKS.includes(t)) return send(res, 400, 'Pista desconocida');
    return send(res, 200, JSON.stringify((race[t] || []).slice(0, 10)), 'application/json');
  }
  if (req.method !== 'POST') return send(res, 405, 'Método no permitido');
  if (!allowPost(req)) return send(res, 429, 'Espera un momento');
  readBody(req, d => {
    if (!d || !RACE_TRACKS.includes(d.track)) return send(res, 400, 'Datos inválidos');
    const time = Math.round(Number(d.time) * 100) / 100;
    if (!Number.isFinite(time) || time < 10 || time > 3600) return send(res, 400, 'Tiempo inválido');
    const entry = { name: cleanName(d.name), time, camera: !!d.camera, date: new Date().toISOString().slice(0, 10) };
    const list = (race[d.track] ||= []);
    list.push(entry);
    list.sort((a, b) => a.time - b.time);
    race[d.track] = list.slice(0, 100);
    saveRace();
    send(res, 200, JSON.stringify({ rank: race[d.track].indexOf(entry) + 1, top: race[d.track].slice(0, 10) }), 'application/json');
  });
}
function handleScores(req, res) {
  if (req.method === 'GET') return send(res, 200, JSON.stringify(scores.slice(0, 20)), 'application/json');
  if (req.method !== 'POST') return send(res, 405, 'Método no permitido');
  if (!allowPost(req)) return send(res, 429, 'Espera un momento');
  let body = '';
  req.on('data', c => { body += c; if (body.length > 1024) req.destroy(); });
  req.on('end', () => {
    let d;
    try { d = JSON.parse(body); } catch { return send(res, 400, 'JSON inválido'); }
    const name = String(d.name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16) || 'Anónimo';
    const score = Math.floor(Number(d.score)), distance = Math.floor(Number(d.distance)), coins = Math.floor(Number(d.coins));
    if (![score, distance, coins].every(n => Number.isFinite(n) && n >= 0 && n < 1e8)) return send(res, 400, 'Datos inválidos');
    const entry = { name, score, distance, coins, camera: !!d.camera, date: new Date().toISOString().slice(0, 10) };
    scores.push(entry);
    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(0, 100);
    saveScores();
    send(res, 200, JSON.stringify({ rank: scores.indexOf(entry) + 1, top: scores.slice(0, 20) }), 'application/json');
  });
}

// --------------------------------------------------------------- enrutado
function handler(req, res) {
  let url;
  const query = new URLSearchParams((req.url || '').split('?')[1] || '');
  try { url = decodeURIComponent((req.url || '/').split('?')[0]); } catch { return send(res, 400, 'Petición inválida'); }
  if (url === '/healthz') return send(res, 200, 'ok');
  if (url === '/api/scores') return handleScores(req, res);
  if (url === '/api/race') return handleRace(req, res, query);
  if (url === '/esqui-ca.crt') {
    if (!caDer) return send(res, 404, 'Este servidor no usa certificado propio');
    res.writeHead(200, { 'Content-Type': 'application/x-x509-ca-cert', 'Content-Disposition': 'attachment; filename="esqui-ca.crt"' });
    return res.end(caDer);
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Método no permitido');
  serveStatic(req, res, url);
}

// --------------------------------------------------------------- certificados (red local)
function localIPs() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) for (const n of list || []) if (!n.internal && n.family === 'IPv4') out.push(n.address);
  return out;
}
let caDer = null;
function loadCerts() {
  fs.mkdirSync(CERT_DIR, { recursive: true });
  const caFile = path.join(CERT_DIR, 'ca.json');
  let ca;
  try { ca = JSON.parse(fs.readFileSync(caFile, 'utf8')); }
  catch { const c = createCA(); ca = { cert: c.cert, key: c.key }; fs.writeFileSync(caFile, JSON.stringify(ca), { mode: 0o600 }); console.log('Creada una autoridad de certificados nueva (certs/ca.json).'); }
  caDer = Buffer.from(ca.cert.replace(/-----[^-]+-----|\s/g, ''), 'base64');
  const hosts = ['localhost', '127.0.0.1', ...localIPs(), os.hostname() + '.local'];
  const srvFile = path.join(CERT_DIR, 'server.json');
  let srv;
  try { srv = JSON.parse(fs.readFileSync(srvFile, 'utf8')); } catch { srv = null; }
  const fresh = srv && srv.hosts.join() === hosts.join() && Date.now() - srv.created < 300 * 864e5;
  if (!fresh) { srv = { ...createServerCert(ca, hosts), hosts, created: Date.now() }; fs.writeFileSync(srvFile, JSON.stringify(srv), { mode: 0o600 }); }
  return srv;
}

// --------------------------------------------------------------- arranque
http.createServer(handler).listen(HTTP_PORT, () => {
  if (ON_RENDER) { console.log(`Esquí escuchando en el puerto ${HTTP_PORT} (Render pone el HTTPS).`); return; }
  console.log(`\nEsquí listo.\n  En este equipo:   http://localhost:${HTTP_PORT}`);
});

if (!ON_RENDER && process.env.NO_HTTPS !== '1') {
  try {
    const srv = loadCerts();
    https.createServer({ cert: srv.cert, key: srv.key }, handler).listen(HTTPS_PORT, () => {
      console.log('  En la red local (con cámara):');
      for (const ip of localIPs()) console.log(`    https://${ip}:${HTTPS_PORT}`);
      console.log(`  Certificado para instalar en cada dispositivo (una sola vez): http://IP:${HTTP_PORT}/esqui-ca.crt\n`);
    });
  } catch (e) { console.warn('No pude iniciar HTTPS:', e.message); }
}
