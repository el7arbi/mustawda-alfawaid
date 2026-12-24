// دالة Vercel: مصادر «برامجي التعليمية» (v2.49).
// - rss: جلب حلقات بودكاست من رابط خلاصته (العنوان، ورابط الصوت، والمدة، والتاريخ).
// - yt: عناوين مقاطع يوتيوب عبر oEmbed (بلا مفتاح).
// - ytpl: حلقات قائمة تشغيل يوتيوب، إن أضاف صاحب الحساب المفتاح المجاني YT_API_KEY في Vercel.
// الحماية: صاحب الحساب وحده، وروابط http/https عامة فقط، وحدّ للحجم والوقت.
const owner = require('./_auth');

const MAX_FEED = 6 * 1024 * 1024;

function safeUrl(u) {
  let x; try { x = new URL(String(u || '')); } catch (e) { return null; }
  if (!/^https?:$/.test(x.protocol)) return null;
  const h = x.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || /^\[/.test(h)) return null;
  if (/^(\d+\.){3}\d+$/.test(h)) {
    const [a, b] = h.split('.').map(Number);
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224) return null;
  }
  return x.toString();
}

async function fetchCapped(url, max, ms) {
  const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), ms || 15000);
  try {
    const r = await fetch(url, { signal: ac.signal, redirect: 'follow', headers: { 'user-agent': 'MoeenAlMarifa/2.49 (+podcast reader)' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const fin = safeUrl(r.url || url); if (!fin) throw new Error('bad redirect');
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > max) throw new Error('too big');
    return buf.toString('utf8');
  } finally { clearTimeout(tm); }
}

const dec = s => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/\s+/g, ' ').trim();
const tag = (x, t) => { const m = x.match(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'i')); return m ? dec(m[1]) : ''; };
const dur = s => { s = String(s || '').trim(); if (!s) return 0; if (/^\d+$/.test(s)) return +s; const p = s.split(':').map(Number); return p.reduce((a, b) => a * 60 + (b || 0), 0); };

function parseFeed(xml) {
  const ch = (xml.match(/<channel[\s\S]*?(<item[\s>]|<\/channel>)/i) || [''])[0];
  const title = tag(ch, 'title');
  const items = [];
  const re = /<item[\s>][\s\S]*?<\/item>/gi; let m;
  while ((m = re.exec(xml)) && items.length < 400) {
    const x = m[0];
    const enc = (x.match(/<enclosure[^>]*url=["']([^"']+)["'][^>]*>/i) || [])[1] || '';
    items.push({ t: tag(x, 'title').slice(0, 200), au: enc.replace(/&amp;/g, '&'), d: dur(tag(x, 'itunes:duration')), g: tag(x, 'guid').slice(0, 200) || enc, pd: tag(x, 'pubDate').slice(0, 40) });
  }
  items.reverse(); // الأقدم أولاً: الحلقة 1 هي أول حلقة
  return { title: title.slice(0, 200), items };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (b.op === 'rss') {
      const u = safeUrl(b.url); if (!u) return res.status(400).json({ error: 'رابط غير صالح' });
      const xml = await fetchCapped(u, MAX_FEED, 15000);
      if (!/<rss|<feed|<channel/i.test(xml)) return res.status(400).json({ error: 'ليس رابط خلاصة بودكاست (RSS)' });
      return res.status(200).json(parseFeed(xml));
    }
    if (b.op === 'yt') {
      const ids = (Array.isArray(b.ids) ? b.ids : []).filter(x => /^[\w-]{11}$/.test(x)).slice(0, 40);
      const out = [];
      for (const id of ids) {
        try { const t = await fetchCapped('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id), 200000, 8000); const j = JSON.parse(t); out.push({ id, t: String(j.title || '').slice(0, 200), a: String(j.author_name || '').slice(0, 100) }); }
        catch (e) { out.push({ id, t: '' }); }
      }
      return res.status(200).json({ items: out });
    }
    if (b.op === 'ytpl') {
      const key = process.env.YT_API_KEY; if (!key) return res.status(400).json({ error: 'NO_KEY' });
      const list = String(b.list || ''); if (!/^[\w-]{10,64}$/.test(list)) return res.status(400).json({ error: 'list' });
      const items = []; let tok = '';
      for (let p = 0; p < 8; p++) {
        const t = await fetchCapped('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=' + list + '&key=' + key + (tok ? '&pageToken=' + tok : ''), 2000000, 10000);
        const j = JSON.parse(t);
        (j.items || []).forEach(x => { const s = x.snippet || {}; const id = s.resourceId && s.resourceId.videoId; if (id) items.push({ id, t: String(s.title || '').slice(0, 200) }); });
        tok = j.nextPageToken || ''; if (!tok) break;
      }
      return res.status(200).json({ items });
    }
    return res.status(400).json({ error: 'op' });
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e).slice(0, 300) });
  }
};
module.exports.safeUrl = safeUrl;
module.exports.parseFeed = parseFeed;
module.exports.fetchCapped = fetchCapped;
