// دالة Vercel: ربط التطبيق بالمصادر الأصيلة (القرآن، الدرر السنية، تراث/الشاملة).
// المتصفح لا يتصل بها مباشرة؛ الخادم يجلب ويرتب النتائج، ولا يقبل إلا طلبات صاحب الحساب.
const owner = require('./_auth');

const strip = h => String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const untash = t => String(t || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
const plain = t => untash(t).replace(/ٱ/g, 'ا').replace(/[^\u0621-\u064A0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const plain2 = t => plain(t).replace(/[أإآ]/g, 'ا');
const sname = n => untash(String(n || '').replace(/^سُورَةُ\s*/, '')).trim();

async function getJSON(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'moeen-almarifa/1.0', accept: 'application/json' } });
  if (!r.ok) throw new Error('source ' + r.status);
  return r.json();
}

async function quran(q, ref) {
  const U = 'https://api.alquran.cloud/v1';
  if (ref) {
    const m = String(ref).match(/^(\d{1,3})\s*[:：/]\s*(\d{1,3})(?:\s*-\s*(\d{1,3}))?$/);
    if (!m) return [];
    const s = +m[1], a1 = +m[2], a2 = Math.min(+(m[3] || m[2]), a1 + 20);
    const out = [];
    for (let a = a1; a <= a2; a++) {
      const j = await getJSON(`${U}/ayah/${s}:${a}/quran-uthmani`);
      const d = j.data; out.push({ text: d.text, surah: sname(d.surah.name), sn: d.surah.number, ayah: d.numberInSurah });
    }
    return out;
  }
  const find = async k => { if (!k) return []; const j = await getJSON(`${U}/search/${encodeURIComponent(k)}/all/quran-simple-clean`).catch(() => null); return (j && j.data && j.data.matches) || []; };
  const w = plain(q).split(' ');
  let ms = await find(w.slice(0, 12).join(' '));
  if (!ms.length) ms = await find(plain2(q).split(' ').slice(0, 12).join(' '));
  if (!ms.length && w.length > 4) ms = await find(w.slice(0, 5).join(' '));
  ms = ms.slice(0, 6);
  const res = await Promise.all(ms.map(m => getJSON(`${U}/ayah/${m.number}/quran-uthmani`).then(x => x.data).catch(() => null)));
  return res.filter(Boolean).map(d => ({ text: d.text, surah: sname(d.surah.name), sn: d.surah.number, ayah: d.numberInSurah }));
}

async function hadith(q) {
  const j = await getJSON('https://dorar.net/dorar_api.json?skey=' + encodeURIComponent(q));
  const html = (j && j.ahadith && j.ahadith.result) || '';
  const parts = html.split(/<div class=["']hadith["'][^>]*>/i).slice(1);
  return parts.map(p => {
    const i = p.search(/<div class=["']?hadith-info/i);
    const text = strip(i > 0 ? p.slice(0, i) : p).replace(/^\d+\s*-\s*/, '');
    const info = strip((i > 0 ? p.slice(i) : '').split(/-{3,}/)[0]).replace(/\s+/g, ' ');
    const g = re => { const m = info.match(re); return m ? m[1].trim() : ''; };
    return {
      text,
      rawi: g(/الراوي\s*:\s*(.*?)\s*(?=المحدث\s*:|$)/),
      muhaddith: g(/المحدث\s*:\s*(.*?)\s*(?=المصدر\s*:|$)/),
      source: g(/المصدر\s*:\s*(.*?)\s*(?=الصفحة أو الرقم\s*:|$)/),
      page: g(/الصفحة أو الرقم\s*:\s*(.*?)\s*(?=خلاصة حكم المحدث\s*:|$)/),
      grade: g(/خلاصة حكم المحدث\s*:\s*(.*)$/).replace(/^\[|\]$/g, '')
    };
  }).filter(h => h.text).slice(0, 12);
}

async function turath(q) {
  const j = await getJSON('https://api.turath.io/search?q=' + encodeURIComponent(q));
  return (j.data || []).slice(0, 12).map(r => {
    let m = {}; try { m = typeof r.meta === 'string' ? JSON.parse(r.meta) : (r.meta || {}); } catch (e) {}
    const head = Array.isArray(m.headings) ? m.headings.filter(Boolean).slice(-1)[0] : '';
    return { book: m.book_name || '', author: m.author_name || '', vol: m.vol || '', page: m.page || '', head: head || '',
      snip: strip(r.snip), text: strip(r.text).slice(0, 1800), book_id: r.book_id, page_id: m.page_id || '' };
  });
}


/* ---------- خزانة العناصر: مصادر مفتوحة مرخّصة ---------- */
const IC_STYLES = {
  soft3d: 'withicons-soft3d', clay: 'withicons-clay', glass: 'withicons-glass', sticker: 'withicons-sticker,streamline-stickies-color',
  pastel: 'withicons-pastel', color: 'fluent-color,streamline-plump-color,streamline-kameleon-color,streamline-flex-color,fmicon-color,iconito,streamline-color',
  hand: 'streamline-freehand-color', emoji: 'fluent-emoji-flat,openmoji,xero-emoji,streamline-emojis,emojione,fxemoji',
  sci: 'healthicons,openmoji,fluent-emoji-flat,withicons-soft3d'
};
async function iconify(q, st) {
  const pf = IC_STYLES[st] || IC_STYLES.soft3d;
  const j = await getJSON(`https://api.iconify.design/search?query=${encodeURIComponent(q)}&limit=96&prefixes=${encodeURIComponent(pf)}`);
  const col = j.collections || {};
  return (j.icons || []).slice(0, 96).map(n => { const [p] = n.split(':'); const c = col[p] || {}; return { k: 'icon', ref: 'ic:' + n, title: n.split(':')[1].replace(/-/g, ' '), lic: (c.license && (c.license.spdx || c.license.title)) || '', author: (c.author && c.author.name) || c.name || p, src: 'https://icon-sets.iconify.design/' + p + '/' + n.split(':')[1] + '/' }; });
}
/* الرموز الرائجة: مجموعة مختارة من أكثر الموضوعات طلباً، تُعرض قبل البحث */
const IC_FEAT = ['book','brain','heart','family','home','lightbulb','star','target','calendar','chat','trophy','mosque','scale','graduation cap','leaf','rocket','shield','handshake','clock','pen','globe','child','money','gift'];
async function iconFeat(st) {
  const R = await Promise.all(IC_FEAT.map(t => iconify(t, st).catch(() => [])));
  const seen = new Set(), out = [];
  R.forEach(L => L.slice(0, 4).forEach(x => { if (!seen.has(x.ref)) { seen.add(x.ref); out.push(x); } }));
  return out.slice(0, 96);
}
async function openverse(q) {
  const j = await getJSON(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=30&mature=false`);
  return (j.results || []).map(r => ({ k: 'img', thumb: r.thumbnail || r.url, url: r.url, title: r.title || '', lic: ('CC ' + String(r.license || '').toUpperCase() + ' ' + (r.license_version || '')).replace('CC PDM', 'ملك عام').replace('CC CC0', 'CC0').trim(), author: r.creator || '', src: r.foreign_landing_url || r.url }));
}
async function commons(q) {
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30&prop=imageinfo&iiprop=url%7Cextmetadata%7Cmime&iiurlwidth=480&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap|drawing');
  const j = await getJSON(u);
  const pages = Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  return pages.map(p => { const ii = (p.imageinfo || [])[0] || {}; const m = ii.extmetadata || {}; const v = k => strip((m[k] && m[k].value) || '');
    return { k: 'img', thumb: ii.thumburl || ii.url, url: ii.thumburl || ii.url, title: String(p.title || '').replace(/^File:/, '').replace(/\.[a-z]+$/i, ''), lic: v('LicenseShortName'), author: v('Artist').slice(0, 120), src: ii.descriptionurl || '' }; })
    .filter(x => x.thumb);
}
const BAD_HOST = /^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[)/i;
async function imgFetch(url) {
  let u; try { u = new URL(url); } catch (e) { throw new Error('bad url'); }
  if (u.protocol !== 'https:' || BAD_HOST.test(u.hostname)) throw new Error('bad url');
  const r = await fetch(u.href, { headers: { 'user-agent': 'moeen-almarifa/1.0 (personal knowledge app)' }, redirect: 'follow' });
  if (!r.ok) throw new Error('image ' + r.status);
  const ct = String(r.headers.get('content-type') || '');
  if (!/^image\//.test(ct)) throw new Error('not image');
  const b = Buffer.from(await r.arrayBuffer());
  if (b.length > 4 * 1024 * 1024) throw new Error('too big');
  return [{ type: ct.split(';')[0], data: b.toString('base64') }];
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    const t = String(req.query.t || ''), q = String(req.query.q || '').slice(0, t === 'img' ? 1500 : 300), ref = req.query.ref;
    if (!q && !ref) return res.status(400).json({ error: 'empty' });
    let items = [];
    if (t === 'quran') items = await quran(q, ref);
    else if (t === 'hadith') items = await hadith(q);
    else if (t === 'turath') items = await turath(q);
    else if (t === 'ic') items = await iconify(q, String(req.query.st || ''));
    else if (t === 'icf') items = await iconFeat(String(req.query.st || ''));
    else if (t === 'ov') items = await openverse(q);
    else if (t === 'wc') items = await commons(q);
    else if (t === 'img') items = await imgFetch(q);
    else return res.status(400).json({ error: 'type' });
    return res.status(200).json({ items });
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e) });
  }
};
