// دالة Vercel: تقرأ تقويمك من رابطه السري (iCal) وتعيد مواعيد اليوم والأيام السبعة القادمة.
// متغيرات البيئة: CAL_ICS_URL (الرابط السري للتقويم)، ALLOWED_EMAIL (بريدك). الرابط لا يصل إلى المتصفح أبداً.
const owner = require('./_auth');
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

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    const url = (process.env.CAL_ICS_URL || '').trim().replace(/^webcal:/i, 'https:');
    if (!url) return res.status(200).json({ configured: false, events: [] });
    const r = await fetch(url, { headers: { 'User-Agent': 'mustawda-alfawaid' } });
    if (!r.ok) return res.status(502).json({ configured: true, error: 'calendar fetch ' + r.status });
    const evs = events(await r.text());
    // تجاهل النسخة الأصلية من موعد متكرر إذا عُدّلت إحدى مرّاته
    const over = {}; evs.filter(e => e.recid && e.uid).forEach(e => (over[e.uid] = over[e.uid] || new Set()).add(e.recid));
    evs.forEach(e => { if (e.rrule && over[e.uid]) e.skip = over[e.uid]; });
    const off = tzOffsetMin(DEF_TZ, Date.now());
    const nowLocal = new Date(Date.now() + off * 60000);
    const from = Date.UTC(nowLocal.getUTCFullYear(), nowLocal.getUTCMonth(), nowLocal.getUTCDate()) - off * 60000;
    const to = from + 8 * 864e5;
    let list = [];
    for (const e of evs) list = list.concat(occurrences(e, from, to));
    // المواعيد طوال اليوم تُحسب بتاريخها المحلي
    list = list.filter(o => o.end > Date.now() || o.allDay)
      .sort((a, b) => a.start - b.start).slice(0, 40);
    return res.status(200).json({ configured: true, tz: DEF_TZ, events: list });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
