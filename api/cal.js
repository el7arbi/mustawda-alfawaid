// دالة Vercel: تقرأ مواعيد اليوم والأيام السبعة القادمة من ربط Google المباشر و iCloud (CalDAV)، ومن روابط iCal إن وُجدت.
// القراءة الاحتياطية: CAL_ICS_GOOGLE و CAL_ICS_ICLOUD (أو CAL_ICS_URL بعدة روابط). الإضافة: GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET لتقويم Google،
// و ICLOUD_USER/ICLOUD_APP_PASSWORD (كلمة مرور خاصة بالتطبيقات) و ICLOUD_CALENDAR (اختياري) لتقويم iCloud. لا يصل أي منها إلى المتصفح.
const owner = require('./_auth');
const crypto = require('crypto');
const { SU, SK } = owner;
const DEF_TZ = 'Asia/Dubai';

function unfold(t) { return t.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, ''); }
function tzOffsetMin(tz, utcMs) {
  try {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p = Object.fromEntries(f.formatToParts(new Date(utcMs)).map(x => [x.type, x.value]));
    return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - utcMs) / 60000;
  } catch (e) { return 240; }
}
function localToUtc(y, mo, d, h, mi, s, tz) {
  const guess = Date.UTC(y, mo, d, h, mi, s);
  let off = tzOffsetMin(tz, guess);
  off = tzOffsetMin(tz, guess - off * 60000);
  return guess - off * 60000;
}
// يحلل قيمة تاريخ iCal إلى {allDay, y,mo,d,h,mi,s, tz, utc}
function parseDT(params, v) {
  const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(v.trim());
  if (!m) return null;
  const y = +m[1], mo = +m[2] - 1, d = +m[3];
  if (!m[4] || /VALUE=DATE(?!-)/.test(params)) return { allDay: true, y, mo, d, h: 0, mi: 0, s: 0, tz: null };
  const h = +m[4], mi = +m[5], s = +m[6];
  if (m[7]) return { allDay: false, utc: Date.UTC(y, mo, d, h, mi, s), y, mo, d, h, mi, s, tz: 'UTC' };
  const tzm = /TZID=([^;:]+)/.exec(params);
  const tz = tzm ? tzm[1].replace(/^"|"$/g, '') : DEF_TZ;
  return { allDay: false, y, mo, d, h, mi, s, tz, utc: localToUtc(y, mo, d, h, mi, s, tz) };
}
function events(ics) {
  const out = [];
  for (const block of unfold(ics).split('BEGIN:VEVENT').slice(1)) {
    const body = block.split('END:VEVENT')[0];
    const ev = { exdates: [] };
    for (const line of body.split('\n')) {
      const i = line.indexOf(':'); if (i < 0) continue;
      const head = line.slice(0, i), val = line.slice(i + 1);
      const [name, ...ps] = head.split(';'); const params = ps.join(';');
      if (name === 'SUMMARY') ev.title = val.replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\n/gi, ' ').replace(/\\\\/g, '\\').trim();
      else if (name === 'DTSTART') ev.start = parseDT(params, val);
      else if (name === 'DTEND') ev.end = parseDT(params, val);
      else if (name === 'RRULE') ev.rrule = Object.fromEntries(val.split(';').map(x => x.split('=')));
      else if (name === 'EXDATE') val.split(',').forEach(x => ev.exdates.push(x.slice(0, 8)));
      else if (name === 'UID') ev.uid = val;
      else if (name === 'RECURRENCE-ID') ev.recid = val.slice(0, 8);
      else if (name === 'STATUS') ev.status = val;
    }
    if (ev.start && ev.status !== 'CANCELLED') out.push(ev);
  }
  return out;
}
const ymd = (y, mo, d) => `${y}${String(mo + 1).padStart(2, '0')}${String(d).padStart(2, '0')}`;
const DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
function occurrences(ev, fromMs, toMs) {
  const st = ev.start, res = [];
  const dur = ev.end ? ((ev.end.utc ?? Date.UTC(ev.end.y, ev.end.mo, ev.end.d)) - (st.utc ?? Date.UTC(st.y, st.mo, st.d))) : 0;
  const mk = (y, mo, d) => {
    const at = st.allDay ? Date.UTC(y, mo, d) - tzOffsetMin(DEF_TZ, Date.UTC(y, mo, d)) * 60000 : localToUtc(y, mo, d, st.h, st.mi, st.s, st.tz === 'UTC' ? 'UTC' : st.tz);
    return { title: ev.title || '(بلا عنوان)', allDay: st.allDay, start: at, end: at + dur, date: ymd(y, mo, d) };
  };
  if (!ev.rrule) { const o = mk(st.y, st.mo, st.d); if (o.start + Math.max(dur, 1) > fromMs && o.start < toMs) res.push(o); return res; }
  const r = ev.rrule, freq = r.FREQ, iv = +(r.INTERVAL || 1), count = r.COUNT ? +r.COUNT : Infinity;
  const until = r.UNTIL ? (parseDT(r.UNTIL.endsWith('Z') ? '' : 'VALUE=DATE', r.UNTIL) || {}) : null;
  const untilMs = until ? (until.utc ?? Date.UTC(until.y, until.mo, until.d, 23, 59, 59)) : Infinity;
  const byday = r.BYDAY ? r.BYDAY.split(',').map(x => x.replace(/^[+-]?\d+/, '')) : null;
  const s0 = Date.UTC(st.y, st.mo, st.d), dow0 = new Date(s0).getUTCDay();
  const wk0 = s0 - ((dow0 + 6) % 7) * 864e5; // بداية أسبوع البداية (الإثنين)
  let n = 0;
  const skipTo = count === Infinity ? Math.max(0, Math.floor((fromMs - 2 * 864e5 - s0) / 864e5)) : 0;
  for (let t = s0 + skipTo * 864e5; t < toMs + 864e5; t += 864e5) {
    const dt = new Date(t), y = dt.getUTCFullYear(), mo = dt.getUTCMonth(), d = dt.getUTCDate(), dow = dt.getUTCDay();
    const days = Math.round((t - s0) / 864e5);
    let ok = false;
    if (freq === 'DAILY') ok = days % iv === 0;
    else if (freq === 'WEEKLY') ok = (byday ? byday.includes(DAYS[dow]) : dow === dow0) && Math.floor((t - wk0) / (7 * 864e5)) % iv === 0;
    else if (freq === 'MONTHLY') ok = d === st.d && ((y - st.y) * 12 + mo - st.mo) % iv === 0;
    else if (freq === 'YEARLY') ok = d === st.d && mo === st.mo && (y - st.y) % iv === 0;
    if (!ok) continue;
    const o = mk(y, mo, d);
    if (o.start > untilMs) break;
    if (++n > count) break;
    if (ev.exdates.includes(o.date) || (ev.skip && ev.skip.has(o.date))) continue;
    if (o.start + Math.max(dur, 1) > fromMs && o.start < toMs) res.push(o);
  }
  return res;
}


/* ---------- مصادر القراءة ---------- */
function icsSources() {
  const out = [];
  const add = (u, src) => { u = String(u || '').trim().replace(/^webcal:/i, 'https:'); if (u) out.push({ url: u, src: src || (/google\.com/.test(u) ? 'g' : /icloud\.com/.test(u) ? 'i' : 'o') }); };
  add(process.env.CAL_ICS_GOOGLE, 'g'); add(process.env.CAL_ICS_ICLOUD, 'i');
  String(process.env.CAL_ICS_URL || '').split(/[\s,]+/).forEach(u => add(u));
  const seen = new Set(); return out.filter(x => !seen.has(x.url) && seen.add(x.url));
}
function win() {
  const off = tzOffsetMin(DEF_TZ, Date.now());
  const nowLocal = new Date(Date.now() + off * 60000);
  const from = Date.UTC(nowLocal.getUTCFullYear(), nowLocal.getUTCMonth(), nowLocal.getUTCDate()) - off * 60000;
  return { from, to: from + 8 * 864e5 };
}
function fromIcs(text, from, to, src) {
  const evs = events(text); let list = [];
  const over = {}; evs.filter(e => e.recid && e.uid).forEach(e => (over[e.uid] = over[e.uid] || new Set()).add(e.recid));
  evs.forEach(e => { if (e.rrule && over[e.uid]) e.skip = over[e.uid]; });
  for (const e of evs) list = list.concat(occurrences(e, from, to).map(o => ({ ...o, src })));
  return list;
}
// القراءة: من الربط المباشر (Google API و iCloud CalDAV) أولاً، ثم أي روابط ICS مضبوطة
async function readAll(auth, rng) {
  const srcs = icsSources();
  const { from, to } = rng || win();
  const jobs = [];
  let gAcc = null; try { if (auth && G.id && G.secret) gAcc = await getAcc(auth); } catch (e) {}
  if (gAcc && !srcs.some(s => s.src === 'g')) jobs.push({ src: 'g', run: () => gEvents(auth, from, to) });
  if (IC.user && IC.pass && !srcs.some(s => s.src === 'i')) jobs.push({ src: 'i', run: () => icEvents(from, to) });
  srcs.forEach(s => jobs.push({ src: s.src, run: async () => {
    const r = await fetch(s.url, { headers: { 'User-Agent': 'mustawda-alfawaid' } });
    if (!r.ok) throw new Error(String(r.status));
    return fromIcs(await r.text(), from, to, s.src);
  } }));
  if (!jobs.length) return { configured: false, events: [] };
  let list = []; const errors = [];
  await Promise.all(jobs.map(async j => { try { list = list.concat(await j.run()); } catch (e) { errors.push(j.src + ' ' + (e.message || e)); } }));
  const seen = new Set();
  list = list.filter(o => rng || o.end > Date.now() || o.allDay).filter(o => { const k = o.title + '|' + o.start; return !seen.has(k) && seen.add(k); }).sort((a, b) => a.start - b.start).slice(0, rng ? 400 : 50);
  return { configured: true, tz: DEF_TZ, events: list, sources: [...new Set(jobs.map(x => x.src))], error: errors.length && errors.length === jobs.length ? 'calendar fetch ' + errors.join('، ') : null, partial: errors.length ? errors : undefined };
}

/* ---------- تخزين رموز Google مشفّرة (بجلسة المستخدم وقواعد RLS) ---------- */
const G = { id: process.env.GOOGLE_CLIENT_ID || '', secret: process.env.GOOGLE_CLIENT_SECRET || '' };
const SITE = process.env.SITE_URL || 'https://mustawda-alfawaid.vercel.app';
const REDIRECT = SITE + '/api/cb';
const key = s => crypto.createHash('sha256').update('moeen-social:' + s).digest();
const enc = (t, s) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(s), iv); const b = Buffer.concat([c.update(String(t), 'utf8'), c.final()]); return [iv, c.getAuthTag(), b].map(x => x.toString('base64')).join('.'); };
const dec = (t, s) => { if (!t) return ''; const [iv, tag, b] = t.split('.').map(x => Buffer.from(x, 'base64')); const d = crypto.createDecipheriv('aes-256-gcm', key(s), iv); d.setAuthTag(tag); return Buffer.concat([d.update(b), d.final()]).toString('utf8'); };
async function db(auth, path, opt = {}) {
  const r = await fetch(SU + '/rest/v1/' + path, { ...opt, headers: { apikey: SK, Authorization: auth, 'content-type': 'application/json', ...(opt.headers || {}) } });
  const t = await r.text(); if (!r.ok) throw new Error('db: ' + t.slice(0, 200)); return t ? JSON.parse(t) : null;
}
const getAcc = async auth => ((await db(auth, 'social_accounts?platform=eq.gcal&select=*')) || [])[0] || null;
const putAcc = (auth, row) => db(auth, 'social_accounts?on_conflict=user_id,platform', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ platform: 'gcal', ...row, updated_at: new Date().toISOString() }) });
async function jfetch(url, opt) {
  const r = await fetch(url, opt); const t = await r.text(); let j; try { j = JSON.parse(t) } catch (e) { j = { raw: t } }
  if (!r.ok) { const m = (j.error && (j.error.message || j.error_description || j.error)) || j.error_description || t; const e = new Error(String(typeof m === 'string' ? m : JSON.stringify(m)).slice(0, 300)); e.status = r.status; throw e }
  return j;
}
const form = o => new URLSearchParams(o).toString();
async function gExchange(auth, code) {
  const t = await jfetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ code, client_id: G.id, client_secret: G.secret, redirect_uri: REDIRECT, grant_type: 'authorization_code' }) });
  if (!t.refresh_token) throw Object.assign(new Error('لم يمنح Google رمز تجديد؛ ألغِ وصول التطبيق من حساب Google ثم أعد الربط'), { status: 409 });
  const cal = await jfetch('https://www.googleapis.com/calendar/v3/calendars/primary', { headers: { Authorization: 'Bearer ' + t.access_token } });
  await putAcc(auth, { account_id: cal.id, username: cal.id, token_enc: enc(t.access_token, G.secret), refresh_enc: enc(t.refresh_token, G.secret), expires_at: new Date(Date.now() + (t.expires_in || 3600) * 1000).toISOString(), issued_at: new Date().toISOString() });
  return { username: cal.id };
}
async function gToken(auth) {
  const a = await getAcc(auth); if (!a) throw Object.assign(new Error('تقويم Google غير مربوط'), { status: 409 });
  if (new Date(a.expires_at) - Date.now() > 120e3) return dec(a.token_enc, G.secret);
  const t = await jfetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: form({ client_id: G.id, client_secret: G.secret, refresh_token: dec(a.refresh_enc, G.secret), grant_type: 'refresh_token' }) });
  await putAcc(auth, { account_id: a.account_id, username: a.username, token_enc: enc(t.access_token, G.secret), refresh_enc: a.refresh_enc, expires_at: new Date(Date.now() + (t.expires_in || 3600) * 1000).toISOString(), issued_at: a.issued_at });
  return t.access_token;
}
const isoDate = ms => { const d = new Date(ms + tzOffsetMin(DEF_TZ, ms) * 60000); return d.toISOString().slice(0, 10); };
async function gAdd(auth, e) {
  const tok = await gToken(auth);
  const body = { summary: e.title, description: [e.notes, e.url].filter(Boolean).join('\n\n') || undefined,
    start: e.allDay ? { date: isoDate(e.start) } : { dateTime: new Date(e.start).toISOString(), timeZone: DEF_TZ },
    end: e.allDay ? { date: isoDate(e.start + 864e5) } : { dateTime: new Date(e.start + e.dur * 60000).toISOString(), timeZone: DEF_TZ },
    reminders: Array.isArray(e.alarms) ? { useDefault: false, overrides: e.alarms.slice(0, 5).map(m => ({ method: 'popup', minutes: +m })) } : e.alarm === '' || e.alarm == null ? { useDefault: false, overrides: [] } : { useDefault: false, overrides: [{ method: 'popup', minutes: +e.alarm }] } };
  if (e.location) body.location = String(e.location).slice(0, 300);
  if (e.rrule) body.recurrence = ['RRULE:FREQ=' + String(e.rrule).replace(/[^A-Z0-9=;,]/g, '')];
  const r = await jfetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return { link: r.htmlLink, id: r.id };
}

async function gEvents(auth, from, to) {
  const tok = await gToken(auth);
  const q = new URLSearchParams({ timeMin: new Date(from).toISOString(), timeMax: new Date(to).toISOString(), singleEvents: 'true', orderBy: 'startTime', maxResults: '250' });
  const r = await jfetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?' + q, { headers: { Authorization: 'Bearer ' + tok } });
  return (r.items || []).filter(e => e.status !== 'cancelled').map(e => {
    const allDay = !!(e.start && e.start.date);
    const st = allDay ? Date.parse(e.start.date + 'T00:00:00Z') - tzOffsetMin(DEF_TZ, Date.parse(e.start.date + 'T00:00:00Z')) * 60000 : Date.parse(e.start.dateTime);
    const en = allDay ? Date.parse(e.end.date + 'T00:00:00Z') - tzOffsetMin(DEF_TZ, Date.parse(e.end.date + 'T00:00:00Z')) * 60000 : Date.parse(e.end.dateTime);
    return { title: e.summary || '(بلا عنوان)', allDay, start: st, end: en, date: isoDate(st).replace(/-/g, ''), src: 'g', link: e.htmlLink };
  });
}

/* ---------- iCloud عبر CalDAV ---------- */
const IC = { user: process.env.ICLOUD_USER || '', pass: process.env.ICLOUD_APP_PASSWORD || '', cal: process.env.ICLOUD_CALENDAR || '' };
const icAuth = () => 'Basic ' + Buffer.from(IC.user + ':' + IC.pass).toString('base64');
async function dav(url, method, body, depth) {
  const r = await fetch(url, { method, headers: { Authorization: icAuth(), 'Content-Type': 'application/xml; charset=utf-8', Depth: String(depth ?? 0) }, body });
  const t = await r.text();
  if (r.status === 401) throw Object.assign(new Error('رفض iCloud الدخول؛ تحقق من البريد وكلمة مرور التطبيق'), { status: 409 });
  if (!r.ok && r.status !== 207) throw new Error('iCloud ' + r.status);
  return t;
}
const pick = (xml, tag) => { const m = new RegExp('<[^>]*' + tag + '[^>]*>\\s*<[^>]*href[^>]*>([^<]+)<', 'i').exec(xml); return m && m[1].trim(); };
async function icCalendars() {
  const base = 'https://caldav.icloud.com';
  const p1 = await dav(base + '/', 'PROPFIND', '<?xml version="1.0"?><d:propfind xmlns:d="DAV:"><d:prop><d:current-user-principal/></d:prop></d:propfind>');
  const principal = pick(p1, 'current-user-principal'); if (!principal) throw new Error('تعذّر اكتشاف حساب iCloud');
  const p2 = await dav(new URL(principal, base).href, 'PROPFIND', '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><c:calendar-home-set/></d:prop></d:propfind>');
  const home = pick(p2, 'calendar-home-set'); if (!home) throw new Error('تعذّر اكتشاف تقويمات iCloud');
  const homeUrl = new URL(home, base).href;
  const p3 = await dav(homeUrl, 'PROPFIND', '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><d:displayname/><d:resourcetype/><c:supported-calendar-component-set/></d:prop></d:propfind>', 1);
  const cals = [];
  for (const resp of p3.split(/<[^>]*:?response[ >]/i).slice(1)) {
    const href = (/<[^>]*href[^>]*>([^<]+)</i.exec(resp) || [])[1];
    const name = ((/<[^>]*displayname[^>]*>([^<]*)</i.exec(resp) || [])[1] || '').trim();
    if (!href || !/calendar\s*\/?>|:calendar\/>|<calendar/i.test(resp) || !/VEVENT/.test(resp)) continue;
    cals.push({ href: new URL(href, homeUrl).href, name });
  }
  if (!cals.length) throw new Error('لا يوجد تقويم أحداث في iCloud');
  return cals;
}
async function icCalendar() {
  const cals = await icCalendars(); const want = IC.cal.trim();
  return (want && cals.find(c => c.name === want)) || cals.find(c => /^(home|calendar|التقويم|المنزل)$/i.test(c.name)) || cals[0];
}
async function icEvents(from, to) {
  const cals = await icCalendars(); let list = [];
  const tr = `<c:time-range start="${icsDT(from)}" end="${icsDT(to)}"/>`;
  const body = '<?xml version="1.0"?><c:calendar-query xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><c:calendar-data/></d:prop><c:filter><c:comp-filter name="VCALENDAR"><c:comp-filter name="VEVENT">' + tr + '</c:comp-filter></c:comp-filter></c:filter></c:calendar-query>';
  await Promise.all(cals.map(async c => {
    try {
      const xml = await dav(c.href, 'REPORT', body, 1);
      const datas = [...xml.matchAll(/<[^>]*calendar-data[^>]*>([\s\S]*?)<\/[^>]*calendar-data>/gi)].map(m => m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#13;/g, '').replace(/&quot;/g, '"'));
      for (const d of datas) list = list.concat(fromIcs(d, from, to, 'i'));
    } catch (e) { if (e.status === 409) throw e; }
  }));
  return list;
}
const icsEsc = t => String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const icsDT = ms => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
async function icAdd(e) {
  const cal = await icCalendar(); const uid = crypto.randomUUID() + '@mustawda-alfawaid';
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Moeen//Ar', 'BEGIN:VEVENT', 'UID:' + uid, 'DTSTAMP:' + icsDT(Date.now())];
  if (e.allDay) { const d = isoDate(e.start).replace(/-/g, ''), d2 = isoDate(e.start + 864e5).replace(/-/g, ''); L.push('DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + d2) }
  else L.push('DTSTART:' + icsDT(e.start), 'DTEND:' + icsDT(e.start + e.dur * 60000));
  L.push('SUMMARY:' + icsEsc(e.title)); if (e.notes || e.url) L.push('DESCRIPTION:' + icsEsc([e.notes, e.url].filter(Boolean).join('\n\n'))); if (e.url) L.push('URL:' + e.url);
  if (e.location) L.push('LOCATION:' + icsEsc(String(e.location).slice(0, 300)));
  if (e.rrule) L.push('RRULE:FREQ=' + String(e.rrule).replace(/[^A-Z0-9=;,]/g, ''));
  (Array.isArray(e.alarms) ? e.alarms.slice(0, 5) : (e.alarm !== '' && e.alarm != null ? [e.alarm] : [])).forEach(m => L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'TRIGGER:-PT' + (+m) + 'M', 'END:VALARM'));
  L.push('END:VEVENT', 'END:VCALENDAR');
  const url = cal.href.replace(/\/?$/, '/') + encodeURIComponent(uid.split('@')[0]) + '.ics';
  const r = await fetch(url, { method: 'PUT', headers: { Authorization: icAuth(), 'Content-Type': 'text/calendar; charset=utf-8', 'If-None-Match': '*' }, body: L.join('\r\n') });
  if (!r.ok) throw new Error('iCloud رفض الحدث (' + r.status + ')');
  return { calendar: cal.name };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    if (req.method === 'GET') {
      const q = req.query || {}; let rng = null;
      const f = +q.from, t = +q.to;
      if (f && t && t > f) rng = { from: f, to: Math.min(t, f + 62 * 864e5) };
      const r = await readAll(req.headers.authorization, rng); return res.status(r.error ? 502 : 200).json(r); }
    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
    const auth = req.headers.authorization;
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (b.op === 'status') {
      let g = null; try { const a = await getAcc(auth); g = a ? a.username : null } catch (e) {}
      const src = icsSources().map(x => x.src);
      return res.json({ redirect: REDIRECT, read: { google: src.includes('g') || !!g, icloud: src.includes('i') || !!(IC.user && IC.pass), other: src.includes('o') }, google: { ready: !!(G.id && G.secret), client_id: G.id, acc: g }, icloud: { ready: !!(IC.user && IC.pass), user: IC.user ? IC.user.replace(/^(.).*(@.*)$/, '$1•••$2') : '' } });
    }
    if (b.op === 'gcal_exchange') { if (!G.secret) throw Object.assign(new Error('GOOGLE_CLIENT_SECRET غير مضبوط في Vercel'), { status: 503 }); return res.json(await gExchange(auth, b.code)); }
    if (b.op === 'gcal_off') { await db(auth, 'social_accounts?platform=eq.gcal', { method: 'DELETE' }); return res.json({ ok: true }); }
    if (b.op === 'add') {
      const e = b.event || {}; if (!e.title || !e.start) return res.status(400).json({ error: 'عنوان الحدث وموعده مطلوبان' });
      e.start = +e.start; e.dur = Math.max(5, +e.dur || 30);
      if (b.target === 'google') return res.json({ ok: true, ...(await gAdd(auth, e)) });
      if (b.target === 'icloud') { if (!IC.user || !IC.pass) throw Object.assign(new Error('أضف ICLOUD_USER و ICLOUD_APP_PASSWORD في Vercel'), { status: 503 }); return res.json({ ok: true, ...(await icAdd(e)) }); }
      return res.status(400).json({ error: 'target' });
    }
    return res.status(400).json({ error: 'op' });
  } catch (e) {
    return res.status(e.status && e.status < 600 ? e.status : 500).json({ error: String(e.message || e) });
  }
};
