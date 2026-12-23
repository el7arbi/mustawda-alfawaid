// @ts-nocheck
// Web Push (RFC 8291 aes128gcm + RFC 8292 VAPID) with WebCrypto only — runs in Deno and Node 20+
const enc = new TextEncoder();
export const b64u = (buf) => {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = ''; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
export const unb64u = (s) => {
  s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
  const bin = atob(s), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out;
};
const cat = (...a) => { const n = a.reduce((s, x) => s + x.length, 0), o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
const hmac = async (key, data) => new Uint8Array(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), data));

// VAPID keys: pub = base64url raw 65-byte point, priv = base64url 32-byte d
export async function vapidKey(pub, priv) {
  const P = unb64u(pub);
  if (P.length !== 65 || P[0] !== 4) throw new Error('bad public key');
  const jwk = { kty: 'EC', crv: 'P-256', d: priv, x: b64u(P.slice(1, 33)), y: b64u(P.slice(33, 65)), ext: true };
  const sk = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const vk = await crypto.subtle.importKey('raw', P, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  return { pub, sk, vk };
}
// true when the private key really belongs to the public key
export async function vapidMatch(K) {
  const m = enc.encode('check');
  const s = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, K.sk, m);
  return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, K.vk, s, m);
}
async function vapidAuth(K, endpoint, sub) {
  const aud = new URL(endpoint).origin;
  const h = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const c = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, K.sk, enc.encode(h + '.' + c));
  return `vapid t=${h}.${c}.${b64u(sig)}, k=${K.pub}`;
}
export async function encrypt(p256dh, authSecret, plain) {
  const ua = unb64u(p256dh), auth = unb64u(authSecret);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(auth, ecdh);
  const ikm = await hmac(prkKey, cat(enc.encode('WebPush: info\0'), ua, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, cat(enc.encode('Content-Encoding: aes128gcm\0'), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, cat(enc.encode('Content-Encoding: nonce\0'), new Uint8Array([1])))).slice(0, 12);
  const k = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, k, cat(plain, new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 0x10, 0]); // 4096
  return cat(salt, rs, new Uint8Array([65]), asPub, ct);
}
// send one message; returns HTTP status
export async function sendPush(K, sub, payload, opt = {}) {
  const body = await encrypt(sub.p256dh, sub.auth, enc.encode(JSON.stringify(payload)));
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream',
      TTL: String(opt.ttl ?? 36 * 3600), Urgency: opt.urgency || 'normal',
      ...(opt.topic ? { Topic: opt.topic } : {}),
      Authorization: await vapidAuth(K, sub.endpoint, opt.sub || 'https://mustawda-alfawaid.vercel.app'),
    },
    body,
  });
  return r.status;
}
