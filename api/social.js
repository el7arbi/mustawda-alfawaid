// النشر المباشر على إنستغرام وإكس. المفاتيح السرية في متغيرات Vercel فقط، والرموز تُحفظ مشفّرة.
// متغيرات Vercel: IG_APP_ID, IG_APP_SECRET, X_CLIENT_ID, X_CLIENT_SECRET (و ALLOWED_EMAIL الموجود)
const crypto = require('crypto');
const owner = require('./_auth');
const { SU, SK } = owner;
const SITE = process.env.SITE_URL || 'https://mustawda-alfawaid.vercel.app';
const REDIRECT = SITE + '/api/cb';
// إنستغرام عبر «تسجيل الدخول الموحد» من Meta (تطبيق Moeen Almarifa). المعرف ومعرف التكوين ليسا سرّين؛ المفتاح السري في Vercel فقط.
const IG = { id: process.env.IG_APP_ID || '1695452365637265', config: process.env.IG_CONFIG_ID || '30095822520103765', secret: process.env.IG_APP_SECRET || '' };
const X = { id: process.env.X_CLIENT_ID || '', secret: process.env.X_CLIENT_SECRET || '' };
const IGG = 'https://graph.facebook.com/v27.0';

const key = s => crypto.createHash('sha256').update('moeen-social:' + s).digest();
function enc(txt, secret) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(secret), iv);
  const b = Buffer.concat([c.update(String(txt), 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), b].map(x => x.toString('base64')).join('.');
}
function dec(s, secret) {
  if (!s) return '';
  const [iv, tag, b] = s.split('.').map(x => Buffer.from(x, 'base64'));
  const d = crypto.createDecipheriv('aes-256-gcm', key(secret), iv); d.setAuthTag(tag);
  return Buffer.concat([d.update(b), d.final()]).toString('utf8');
}
const sec = p => (p === 'ig' ? IG.secret : X.secret);

// قاعدة البيانات بجلسة المستخدم نفسه (قواعد RLS تحصر كل صف بصاحبه)
async function db(auth, path, opt = {}) {
  const r = await fetch(SU + '/rest/v1/' + path, { ...opt, headers: { apikey: SK, Authorization: auth, 'content-type': 'application/json', ...(opt.headers || {}) } });
  const t = await r.text(); if (!r.ok) throw new Error('db: ' + t.slice(0, 200));
  return t ? JSON.parse(t) : null;
}
const getAcc = async (auth, p) => ((await db(auth, `social_accounts?platform=eq.${p}&select=*`)) || [])[0] || null;
const putAcc = (auth, row) => db(auth, 'social_accounts?on_conflict=user_id,platform', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ ...row, updated_at: new Date().toISOString() }) });
const logPost = (auth, row) => db(auth, 'social_posts', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(row) }).catch(() => {});

async function jfetch(url, opt) {
  const r = await fetch(url, opt); const t = await r.text(); let j; try { j = JSON.parse(t) } catch (e) { j = { raw: t } }
  if (!r.ok) { const m = (j.error && (j.error.message || j.error_description || j.error)) || j.error_message || j.detail || j.title || (j.errors && j.errors[0] && j.errors[0].message) || t; const e = new Error(typeof m === 'string' ? m.slice(0, 300) : JSON.stringify(m).slice(0, 300)); e.status = r.status; throw e }
  return j;
}
const form = o => new URLSearchParams(o).toString();
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Instagram (Unified Login: Facebook Login for Business) ---------- */
async function igExchange(auth, code) {
  const t = await jfetch(`${IGG}/oauth/access_token?` + form({ client_id: IG.id, client_secret: IG.secret, redirect_uri: REDIRECT, code }));
  const tok = t.access_token;
  const list = (await jfetch(`${IGG}/me/assigned_instagram_accounts?` + form({ fields: 'id,username', access_token: tok }))).data || [];
  if (!list.length) throw Object.assign(new Error('لم يُشارَك أي حساب إنستغرام احترافي أثناء الربط'), { status: 400 });
  const a = list[0];
  // رمز مستخدم نظام دمج الأعمال لا تنتهي صلاحيته
  await putAcc(auth, { platform: 'ig', account_id: String(a.id), username: a.username || '', token_enc: enc(tok, IG.secret), expires_at: t.expires_in ? new Date(Date.now() + t.expires_in * 1000).toISOString() : '2099-12-31T00:00:00Z', issued_at: new Date().toISOString() });
  return { username: a.username };
}
async function igToken(auth) {
  const a = await getAcc(auth, 'ig'); if (!a) throw Object.assign(new Error('إنستغرام غير مربوط'), { status: 409 });
  if (new Date(a.expires_at) < Date.now()) throw Object.assign(new Error('انتهت صلاحية ربط إنستغرام؛ أعد الربط من الإعدادات'), { status: 409 });
  return { tok: dec(a.token_enc, IG.secret), id: a.account_id };
}
async function igPublish(auth, { image_url, images, caption, alt, item_id, story }) {
  const { tok, id } = await igToken(auth);
  const urls = (images && images.length ? images : [image_url]).filter(Boolean).slice(0, 10);
  if (!urls.length) throw Object.assign(new Error('لا توجد صورة'), { status: 400 });
  const cap = String(caption || '').slice(0, 2200);
  const wait = async cid => { for (let k = 0; k < 15; k++) { const s = await jfetch(`${IGG}/${cid}?` + form({ fields: 'status_code', access_token: tok })); if (s.status_code === 'FINISHED') return; if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error('رفض إنستغرام الصورة (' + s.status_code + ')'); await sleep(1500) } };
  let creation;
  if (story) {
    const c = await jfetch(`${IGG}/${id}/media`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ image_url: urls[0], media_type: 'STORIES', access_token: tok }) });
    creation = c.id; await wait(creation);
  } else if (urls.length === 1) {
    const c = await jfetch(`${IGG}/${id}/media`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ image_url: urls[0], caption: cap, ...(alt ? { alt_text: String(alt).slice(0, 1000) } : {}), access_token: tok }) });
    creation = c.id; await wait(creation);
  } else {
    const kids = [];
    for (const u of urls) { const c = await jfetch(`${IGG}/${id}/media`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ image_url: u, is_carousel_item: 'true', access_token: tok }) }); kids.push(c.id) }
    for (const k of kids) await wait(k);
    const c = await jfetch(`${IGG}/${id}/media`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ media_type: 'CAROUSEL', children: kids.join(','), caption: cap, access_token: tok }) });
    creation = c.id; await wait(creation);
  }
  const p = await jfetch(`${IGG}/${id}/media_publish`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ creation_id: creation, access_token: tok }) });
  let url = ''; try { url = (await jfetch(`${IGG}/${p.id}?` + form({ fields: 'permalink', access_token: tok }))).permalink || '' } catch (e) {}
  await logPost(auth, { item_id: item_id || null, platform: 'ig', post_id: p.id, url });
  return { id: p.id, url };
}

/* ---------- X (OAuth 2.0 + PKCE) ---------- */
const xBasic = () => 'Basic ' + Buffer.from(X.id + ':' + X.secret).toString('base64');
async function xSave(auth, t, me, prev) {
  await putAcc(auth, { platform: 'x', account_id: me ? me.id : prev.account_id, username: me ? me.username : prev.username, token_enc: enc(t.access_token, X.secret), refresh_enc: t.refresh_token ? enc(t.refresh_token, X.secret) : (prev && prev.refresh_enc) || null, expires_at: new Date(Date.now() + (t.expires_in || 7200) * 1000).toISOString(), issued_at: new Date().toISOString() });
}
async function xExchange(auth, code, verifier) {
  const t = await jfetch('https://api.x.com/2/oauth2/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', Authorization: xBasic() }, body: form({ code, grant_type: 'authorization_code', redirect_uri: REDIRECT, code_verifier: verifier }) });
  const me = (await jfetch('https://api.x.com/2/users/me', { headers: { Authorization: 'Bearer ' + t.access_token } })).data;
  await xSave(auth, t, me);
  return { username: me.username };
}
async function xToken(auth) {
  const a = await getAcc(auth, 'x'); if (!a) throw Object.assign(new Error('إكس غير مربوط'), { status: 409 });
  if (new Date(a.expires_at) - Date.now() > 120e3) return dec(a.token_enc, X.secret);
  const rt = dec(a.refresh_enc, X.secret); if (!rt) throw Object.assign(new Error('انتهت جلسة إكس؛ أعد الربط'), { status: 409 });
  const t = await jfetch('https://api.x.com/2/oauth2/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', Authorization: xBasic() }, body: form({ refresh_token: rt, grant_type: 'refresh_token' }) });
  await xSave(auth, t, null, a); return t.access_token;
}
async function xMedia(tok, url) {
  const ir = await fetch(url); if (!ir.ok) throw new Error('تعذّر تحميل صورة البطاقة');
  const buf = Buffer.from(await ir.arrayBuffer());
  const H = { Authorization: 'Bearer ' + tok };
  const ini = await jfetch('https://api.x.com/2/media/upload/initialize', { method: 'POST', headers: { ...H, 'content-type': 'application/json' }, body: JSON.stringify({ media_type: 'image/jpeg', total_bytes: buf.length, media_category: 'tweet_image' }) });
  const id = (ini.data && ini.data.id) || ini.id;
  const fd = new FormData(); fd.append('segment_index', '0'); fd.append('media', new Blob([buf], { type: 'image/jpeg' }), 'card.jpg');
  const ap = await fetch(`https://api.x.com/2/media/upload/${id}/append`, { method: 'POST', headers: H, body: fd });
  if (!ap.ok) { const e = new Error('رفع الصورة إلى إكس: ' + (await ap.text()).slice(0, 200)); e.status = ap.status; throw e }
  await jfetch(`https://api.x.com/2/media/upload/${id}/finalize`, { method: 'POST', headers: H });
  return String(id);
}
async function xPost(auth, { tweets, item_id, image_url, images }) {
  const list = (tweets || []).map(s => String(s).trim()).filter(Boolean).slice(0, 15);
  if (!list.length) throw Object.assign(new Error('النص فارغ'), { status: 400 });
  const tok = await xToken(auth); const a = await getAcc(auth, 'x');
  const per = list.map((_, n) => [].concat((images && images[n]) || []).filter(Boolean).slice(0, 4));
  if (image_url && !per[0].length) per[0] = [image_url];
  const out = []; let prev = null;
  for (let n = 0; n < list.length; n++) {
    const text = list[n], mids = [];
    for (const u of per[n]) mids.push(await xMedia(tok, u));
    const body = { text };
    if (prev) body.reply = { in_reply_to_tweet_id: prev };
    if (mids.length) body.media = { media_ids: mids };
    const r = await jfetch('https://api.x.com/2/tweets', { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) });
    prev = r.data.id; out.push(prev);
  }
  const url = `https://x.com/${a.username || 'i'}/status/${out[0]}`;
  await logPost(auth, { item_id: item_id || null, platform: 'x', post_id: out[0], url });
  return { ids: out, url };
}

/* ---------- الإحصاءات: تُقرأ عند الطلب فقط ---------- */
async function igStats(auth) {
  const { tok, id } = await igToken(auth);
  const acc = await jfetch(`${IGG}/${id}?` + form({ fields: 'followers_count,media_count,username', access_token: tok }));
  const list = ((await jfetch(`${IGG}/${id}/media?` + form({ fields: 'id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count', limit: '30', access_token: tok }))).data) || [];
  let insErr = '';
  const media = await Promise.all(list.map(async m => {
    const o = { id: m.id, ts: m.timestamp, link: m.permalink, type: m.media_product_type === 'REELS' ? 'reel' : m.media_type === 'CAROUSEL_ALBUM' ? 'car' : 'img', cap: String(m.caption || '').slice(0, 140), like: m.like_count || 0, com: m.comments_count || 0 };
    for (const metric of ['reach,saved,shares,views,total_interactions', 'reach,saved,shares,total_interactions', 'reach,saved']) {
      try {
        const r = await jfetch(`${IGG}/${m.id}/insights?` + form({ metric, access_token: tok }));
        (r.data || []).forEach(x => { o[x.name] = (x.values && x.values[0] && x.values[0].value) || (x.total_value && x.total_value.value) || 0 });
        break;
      } catch (e) { insErr = String(e.message || e).slice(0, 200) }
    }
    return o;
  }));
  return { acc: { followers: acc.followers_count || 0, media: acc.media_count || 0, username: acc.username || '' }, media, insErr: media.some(m => m.reach != null) ? '' : insErr };
}
async function xStats(auth, ids) {
  const tok = await xToken(auth);
  const me = (await jfetch('https://api.x.com/2/users/me?user.fields=public_metrics', { headers: { Authorization: 'Bearer ' + tok } })).data || {};
  const L = [].concat(ids || []).map(String).filter(x => /^\d+$/.test(x)).slice(0, 50);
  let tweets = [];
  if (L.length) tweets = ((await jfetch('https://api.x.com/2/tweets?' + form({ ids: L.join(','), 'tweet.fields': 'public_metrics,created_at' }), { headers: { Authorization: 'Bearer ' + tok } })).data || []).map(t => ({ id: t.id, ts: t.created_at, ...(t.public_metrics || {}) }));
  return { acc: { followers: (me.public_metrics && me.public_metrics.followers_count) || 0, username: me.username || '' }, tweets };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  try {
    const who = await owner(req); if (who.error) return res.status(who.status).json({ error: who.error });
    const auth = req.headers.authorization;
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const op = b.op;
    if (op === 'config') {
      const rows = (await db(auth, 'social_accounts?select=platform,username,expires_at')) || [];
      const st = p => { const r = rows.find(x => x.platform === p); return r ? { username: r.username, expires_at: r.expires_at } : null };
      return res.json({ redirect: REDIRECT, ig: { ready: !!(IG.id && IG.secret), app_id: IG.id, config_id: IG.config, acc: st('ig') }, x: { ready: !!(X.id && X.secret), client_id: X.id, acc: st('x') } });
    }
    if (op === 'ig_exchange') { if (!IG.secret) throw Object.assign(new Error('IG_APP_SECRET غير مضبوط في Vercel'), { status: 503 }); return res.json(await igExchange(auth, b.code)) }
    if (op === 'ig_publish') return res.json(await igPublish(auth, b));
    if (op === 'x_exchange') { if (!X.secret) throw Object.assign(new Error('X_CLIENT_SECRET غير مضبوط في Vercel'), { status: 503 }); return res.json(await xExchange(auth, b.code, b.verifier)) }
    if (op === 'x_post') return res.json(await xPost(auth, b));
    if (op === 'stats') {
      const out = {};
      if (b.ig !== false) { try { out.ig = await igStats(auth) } catch (e) { out.ig = { err: String(e.message || e).slice(0, 300) } } }
      if (b.x) { try { out.x = await xStats(auth, b.xids) } catch (e) { out.x = { err: String(e.message || e).slice(0, 300) } } }
      return res.json(out);
    }
    if (op === 'disconnect') { await db(auth, `social_accounts?platform=eq.${b.platform === 'x' ? 'x' : 'ig'}`, { method: 'DELETE' }); return res.json({ ok: true }) }
    return res.status(400).json({ error: 'op' });
  } catch (e) {
    const m = String(e.message || e);
    const hint = /credits|payment|CreditsDepleted|402/i.test(m) || e.status === 402 ? ' — رصيد X API نفد أو لم يُشحن' : '';
    return res.status(e.status && e.status < 600 ? (e.status === 401 ? 409 : e.status) : 500).json({ error: m + hint });
  }
};
