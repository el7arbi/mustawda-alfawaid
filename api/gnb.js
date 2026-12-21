// دالة Vercel: إرسال المحاضرات وملخصاتها إلى Gemini Notebook (NotebookLM سابقاً) عبر واجهته الرسمية.
// الربط بإذن OAuth من حساب Google الشخصي (نطاق notebook)، ويُخزَّن رمز التجديد مشفّراً في social_accounts (platform = gnb).
// المتغيرات في Vercel: GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET (نفسها المستعملة لتقويم Google)، و GOOGLE_PROJECT_ID (اختياري: مشروع Google Cloud الذي فُعّلت فيه الواجهة).
const owner = require('./_auth');
const crypto = require('crypto');
const { SU, SK } = owner;
const G = { id: process.env.GOOGLE_CLIENT_ID || '', secret: process.env.GOOGLE_CLIENT_SECRET || '', project: process.env.GOOGLE_PROJECT_ID || '' };
const SITE = process.env.SITE_URL || 'https://mustawda-alfawaid.vercel.app';
const REDIRECT = SITE + '/api/cb';
const API = 'https://notebook.googleapis.com/v1';
const SCOPE = 'https://www.googleapis.com/auth/notebook';
const key = s => crypto.createHash('sha256').update('moeen-social:' + s).digest();
const enc = (t, s) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(s), iv); const b = Buffer.concat([c.update(String(t), 'utf8'), c.final()]); return [iv, c.getAuthTag(), b].map(x => x.toString('base64')).join('.'); };
const dec = (t, s) => { if (!t) return ''; const [iv, tag, b] = t.split('.').map(x => Buffer.from(x, 'base64')); const d = crypto.createDecipheriv('aes-256-gcm', key(s), iv); d.setAuthTag(tag); return Buffer.concat([d.update(b), d.final()]).toString('utf8'); };
async function db(auth, path, opt = {}) {
  const r = await fetch(SU + '/rest/v1/' + path, { ...opt, headers: { apikey: SK, Authorization: auth, 'content-type': 'application/json', ...(opt.headers || {}) } });
  const t = await r.text(); if (!r.ok) throw new Error('db: ' + t.slice(0, 200)); return t ? JSON.parse(t) : null;
}
const getAcc = async auth => ((await db(auth, 'social_accounts?platform=eq.gnb&select=*')) || [])[0] || null;
const putAcc = (auth, row) => db(auth, 'social_accounts?on_conflict=user_id,platform', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ platform: 'gnb', ...row, updated_at: new Date().toISOString() }) });
async function jfetch(url, opt) {
  const r = await fetch(url, opt); const t = await r.text(); let j; try { j = JSON.parse(t) } catch (e) { j = { raw: t } }
  if (!r.ok) { const m = (j.error && (j.error.message || j.error_description || j.error)) || j.error_description || t; const e = new Error(String(typeof m === 'string' ? m : JSON.stringify(m)).slice(0, 300)); e.status = r.status; throw e }
  return j;
}
const form = o => new URLSearchParams(o).toString();
async function exchange(auth, code) {
  const t = await jfetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ code, client_id: G.id, client_secret: G.secret, redirect_uri: REDIRECT, grant_type: 'authorization_code' }) });
  if (!t.refresh_token) throw Object.assign(new Error('لم يمنح Google رمز تجديد؛ ألغِ وصول التطبيق من حساب Google ثم أعد الربط'), { status: 409 });
  if (!String(t.scope || '').includes('/auth/notebook')) throw Object.assign(new Error('لم تُمنح صلاحية الدفاتر؛ تأكد من إضافة نطاق notebook في شاشة الموافقة ثم أعد الربط'), { status: 409 });
  let who = 'Google';
  try { const u = await jfetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { Authorization: 'Bearer ' + t.access_token } }); who = u.email || who } catch (e) { }
  await putAcc(auth, { account_id: who, username: who, token_enc: enc(t.access_token, G.secret), refresh_enc: enc(t.refresh_token, G.secret), expires_at: new Date(Date.now() + (t.expires_in || 3600) * 1000).toISOString(), issued_at: new Date().toISOString() });
  return { username: who };
}
async function token(auth) {
  const a = await getAcc(auth); if (!a) throw Object.assign(new Error('NotebookLM غير مربوط'), { status: 409, code: 'NOT_LINKED' });
  if (new Date(a.expires_at) - Date.now() > 120e3) return dec(a.token_enc, G.secret);
  const t = await jfetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ client_id: G.id, client_secret: G.secret, refresh_token: dec(a.refresh_enc, G.secret), grant_type: 'refresh_token' }) });
  await putAcc(auth, { account_id: a.account_id, username: a.username, token_enc: enc(t.access_token, G.secret), refresh_enc: a.refresh_enc, expires_at: new Date(Date.now() + (t.expires_in || 3600) * 1000).toISOString(), issued_at: a.issued_at });
  return t.access_token;
}
const hdr = tok => ({ Authorization: 'Bearer ' + tok, 'content-type': 'application/json', ...(G.project ? { 'x-goog-user-project': G.project } : {}) });
const nbUrl = name => 'https://notebooklm.google.com/notebook/' + String(name || '').split('/').pop();

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
    const auth = req.headers.authorization;
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (b.op === 'status') {
      let acc = null; try { const a = await getAcc(auth); acc = a ? a.username : null } catch (e) { }
      return res.json({ ready: !!(G.id && G.secret), client_id: G.id, redirect: REDIRECT, scope: SCOPE, acc });
    }
    if (b.op === 'exchange') { if (!G.secret) throw Object.assign(new Error('GOOGLE_CLIENT_SECRET غير مضبوط في Vercel'), { status: 503 }); return res.json(await exchange(auth, b.code)); }
    if (b.op === 'off') { await db(auth, 'social_accounts?platform=eq.gnb', { method: 'DELETE' }); return res.json({ ok: true }); }
    if (b.op === 'test') {
      const tok = await token(auth);
      const r = await jfetch(API + '/notebooks?pageSize=20', { headers: hdr(tok) });
      return res.json({ ok: true, count: (r.notebooks || []).length });
    }
    if (b.op === 'push') {
      const tok = await token(auth);
      const srcs = (Array.isArray(b.sources) ? b.sources : []).filter(s => s && String(s.md || '').trim()).slice(0, 10);
      if (!srcs.length) return res.status(400).json({ error: 'لا محتوى للإرسال' });
      let name = String(b.notebook || '');
      if (!/^notebooks\/[\w-]+$/.test(name)) {
        const nb = await jfetch(API + '/notebooks', { method: 'POST', headers: hdr(tok), body: JSON.stringify({ display_name: String(b.title || 'محاضرة').slice(0, 200) }) });
        name = nb.name;
        if (!name) throw new Error('لم يُعِد Gemini Notebook اسم الدفتر');
      }
      const out = [];
      for (const s of srcs) {
        const md = String(s.md).slice(0, 950000);
        const r = await jfetch(API + '/' + name + '/sources', { method: 'POST', headers: hdr(tok), body: JSON.stringify({ display_name: String(s.name || 'مصدر').slice(0, 480), mime_type: 'text/markdown', text_content: { content: md } }) });
        out.push({ name: r.name || '', state: r.state || '' });
      }
      return res.json({ notebook: name, url: nbUrl(name), sources: out });
    }
    return res.status(400).json({ error: 'op' });
  } catch (e) {
    return res.status(e.status && e.status < 600 ? e.status : 500).json({ error: String(e.message || e), code: e.code || '' });
  }
};
