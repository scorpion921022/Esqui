// Generador de certificados X.509 en JavaScript puro (sin openssl ni dependencias).
// Crea una autoridad propia (CA) y un certificado de servidor firmado por ella con las IP
// de la red local. Instalando la CA una vez en cada dispositivo, el navegador confía en
// https://IP-LOCAL:8443 y permite usar la cámara.
import crypto from 'node:crypto';

// ---------------------------------------------------------------- DER mínimo
function len(n) {
  if (n < 0x80) return Buffer.from([n]);
  const b = [];
  while (n > 0) { b.unshift(n & 0xff); n >>= 8; }
  return Buffer.from([0x80 | b.length, ...b]);
}
const tlv = (tag, ...parts) => { const body = Buffer.concat(parts); return Buffer.concat([Buffer.from([tag]), len(body.length), body]); };
const seq = (...p) => tlv(0x30, ...p);
const set = (...p) => tlv(0x31, ...p);
const ctx = (n, ...p) => tlv(0xa0 + n, ...p);        // [n] EXPLICIT
function int(buf) {
  if (typeof buf === 'number') buf = Buffer.from([buf]);
  let i = 0; while (i < buf.length - 1 && buf[i] === 0) i++;
  buf = buf.subarray(i);
  if (buf[0] & 0x80) buf = Buffer.concat([Buffer.from([0]), buf]);
  return tlv(0x02, buf);
}
function oid(s) {
  const a = s.split('.').map(Number);
  const out = [a[0] * 40 + a[1]];
  for (const v of a.slice(2)) {
    const b = [v & 0x7f]; let x = v >> 7;
    while (x > 0) { b.unshift((x & 0x7f) | 0x80); x >>= 7; }
    out.push(...b);
  }
  return tlv(0x06, Buffer.from(out));
}
const utf8 = s => tlv(0x0c, Buffer.from(s, 'utf8'));
const octet = b => tlv(0x04, b);
const bits = b => tlv(0x03, Buffer.concat([Buffer.from([0]), b]));
const bool = v => tlv(0x01, Buffer.from([v ? 0xff : 0]));
function time(d) {
  const p = n => String(n).padStart(2, '0');
  const s = `${p(d.getUTCFullYear() % 100)}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}Z`;
  return tlv(0x17, Buffer.from(s));            // UTCTime (válido hasta 2049)
}
const name = cn => seq(set(seq(oid('2.5.4.10'), utf8('Esqui (red local)'))), set(seq(oid('2.5.4.3'), utf8(cn))));
const ext = (id, critical, value) => critical ? seq(oid(id), bool(true), octet(value)) : seq(oid(id), octet(value));
const ECDSA_SHA256 = seq(oid('1.2.840.10045.4.3.2'));

function ipBytes(ip) {
  if (ip.includes(':')) {
    const [h, t = ''] = ip.split('::');
    const hp = h ? h.split(':') : [], tp = t ? t.split(':') : [];
    const all = [...hp, ...Array(8 - hp.length - tp.length).fill('0'), ...tp];
    return Buffer.from(all.flatMap(x => { const v = parseInt(x, 16); return [v >> 8, v & 0xff]; }));
  }
  return Buffer.from(ip.split('.').map(Number));
}

function buildCert({ subject, issuer, spki, signKey, days, exts }) {
  const now = Date.now();
  const tbs = seq(
    ctx(0, int(2)),                                  // v3
    int(crypto.randomBytes(16)),
    ECDSA_SHA256,
    name(issuer),
    seq(time(new Date(now - 864e5)), time(new Date(now + days * 864e5))),
    name(subject),
    spki,
    ctx(3, seq(...exts)),
  );
  const sig = crypto.sign('sha256', tbs, signKey);   // DER ECDSA
  return seq(tbs, ECDSA_SHA256, bits(sig));
}
const keyId = spki => crypto.createHash('sha1').update(spki).digest();
const pem = (der, label) => `-----BEGIN ${label}-----\n${der.toString('base64').match(/.{1,64}/g).join('\n')}\n-----END ${label}-----\n`;

export function createCA() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  const der = buildCert({
    subject: 'Esqui CA local', issuer: 'Esqui CA local', spki, signKey: privateKey, days: 3650,
    exts: [
      ext('2.5.29.19', true, seq(bool(true))),                       // basicConstraints CA
      ext('2.5.29.15', true, bits(Buffer.from([0x06]))),             // keyCertSign, cRLSign
      ext('2.5.29.14', false, octet(keyId(spki))),
    ],
  });
  return { cert: pem(der, 'CERTIFICATE'), der, key: privateKey.export({ type: 'pkcs8', format: 'pem' }), spki };
}

export function createServerCert(ca, hosts) {
  const caKey = crypto.createPrivateKey(ca.key);
  const caSpki = crypto.createPublicKey(caKey).export({ type: 'spki', format: 'der' });
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  const san = hosts.map(h => /^[\d.]+$|:/.test(h) ? tlv(0x87, ipBytes(h)) : tlv(0x82, Buffer.from(h)));
  const der = buildCert({
    subject: hosts[0], issuer: 'Esqui CA local', spki, signKey: caKey, days: 397,  // iOS/Chrome: <= 398 días
    exts: [
      ext('2.5.29.19', true, seq()),                                 // no es CA
      ext('2.5.29.15', true, bits(Buffer.from([0x80]))),             // digitalSignature
      ext('2.5.29.37', false, seq(oid('1.3.6.1.5.5.7.3.1'))),        // serverAuth
      ext('2.5.29.17', false, seq(...san)),                          // nombres alternativos
      ext('2.5.29.14', false, octet(keyId(spki))),
      ext('2.5.29.35', false, seq(tlv(0x80, keyId(caSpki)))),        // authorityKeyIdentifier
    ],
  });
  return { cert: pem(der, 'CERTIFICATE'), key: privateKey.export({ type: 'pkcs8', format: 'pem' }) };
}
