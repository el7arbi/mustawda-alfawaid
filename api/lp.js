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
  const img = (ch.match(/<itunes:image[^>]*href=["']([^"']+)["']/i) || [])[1] || ((ch.match(/<image[\s>][\s\S]*?<url>([\s\S]*?)<\/url>/i) || [])[1] || '');
  const cov = /^https?:\/\//.test(img.trim()) ? img.trim().replace(/&amp;/g, '&').slice(0, 500) : '';
  return { title: title.slice(0, 200), items, cov };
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
    if (b.op === 'page') {
      // v2.50: صفحة دورة عامة من أي منصة: نص الصفحة الظاهر للزوار وبياناتها المنظمة، ليستخرج الذكاء منها الدروس
      const u = safeUrl(b.url); if (!u) return res.status(400).json({ error: 'رابط غير صالح' });
      const html = await fetchCapped(u, 3000000, 15000);
      const meta = n => ((html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + n + '["\'][^>]*content=["\']([^"\']+)["\']', 'i')) || html.match(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\']' + n + '["\']', 'i')) || [])[1] || '');
      const dec = t => String(t || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (m, c) => String.fromCharCode(+c));
      const ld = []; html.replace(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi, (m, j) => { if (ld.join('').length < 20000) ld.push(j.trim().slice(0, 20000)); return m; });
      const txt = dec(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ').replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/section|\/a)\b[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t\u00a0]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
      const title = dec(meta('og:title') || (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim().slice(0, 200);
      const img = dec(meta('og:image')).trim(); const cov = /^https?:\/\//.test(img) ? img.slice(0, 500) : '';
      return res.status(200).json({ title, cov, text: (ld.length ? 'بيانات منظمة:\n' + ld.join('\n').slice(0, 20000) + '\n\nنص الصفحة:\n' : '') + txt.slice(0, 45000), n: txt.length });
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
    if (b.op === 'ytd') { /* مدة مقطع بالثواني، لتقسيم الطويل عند التلخيص */
      const key = String(process.env.YT_API_KEY || '').replace(/\s+/g, ''), id = String(b.id || ''); if (!key || !/^[\w-]{11}$/.test(id)) return res.status(200).json({ d: 0 });
      try { const r = await fetch('https://www.googleapis.com/youtube/v3/videos?part=contentDetails,snippet&id=' + id + '&key=' + encodeURIComponent(key)); const j = await r.json();
        const sn = ((j.items || [])[0] || {}).snippet || {}, m = String(((((j.items || [])[0] || {}).contentDetails) || {}).duration || '').match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
        return res.status(200).json({ d: m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0, ch: String(sn.channelTitle || '').slice(0, 120), ds: String(sn.description || '').slice(0, 1500) }); } catch (e) { return res.status(200).json({ d: 0 }); }
    }
    if (b.op === 'ytpl') {
      const key = String(process.env.YT_API_KEY || '').replace(/\s+/g, ''); if (!key) return res.status(400).json({ error: 'NO_KEY' });
      const list = String(b.list || ''); if (!/^[\w-]{10,64}$/.test(list)) return res.status(400).json({ error: 'list' });
      const items = []; let tok = '', cov = '', ch = '', title = '';
      try { const ac0 = new AbortController(); const tm0 = setTimeout(() => ac0.abort(), 8000); const r0 = await fetch('https://www.googleapis.com/youtube/v3/playlists?part=snippet&id=' + encodeURIComponent(list) + '&key=' + encodeURIComponent(key), { signal: ac0.signal }); clearTimeout(tm0); const j0 = await r0.json().catch(() => ({})); const s0 = ((j0.items || [])[0] || {}).snippet || {}; title = String(s0.title || '').slice(0, 200); ch = String(s0.channelTitle || '').slice(0, 120); } catch (e) { }
      for (let p = 0; p < 8; p++) {
        const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 10000); let j;
        try {
          const r = await fetch('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=' + encodeURIComponent(list) + '&key=' + encodeURIComponent(key) + (tok ? '&pageToken=' + encodeURIComponent(tok) : ''), { signal: ac.signal });
          j = await r.json().catch(() => ({}));
          if (!r.ok) {
            // سبب يوتيوب نفسه، بلا قيمة المفتاح
            const er = (j.error && j.error.errors && j.error.errors[0]) || {}, why = er.reason || (j.error && j.error.status) || '';
            const ar = { keyInvalid: 'مفتاح يوتيوب غير صحيح: أعد لصقه في Vercel كاملاً بلا مسافات', badRequest: 'مفتاح يوتيوب غير صحيح أو ناقص', playlistNotFound: 'القائمة غير موجودة أو خاصة', forbidden: 'لا إذن بقراءة هذه القائمة (قد تكون خاصة)', quotaExceeded: 'نفدت حصة يوتيوب اليومية، جرّب غداً', accessNotConfigured: 'خدمة YouTube Data API غير مفعّلة في المشروع', ipRefererBlocked: 'قيود المفتاح تمنع الخادم', API_KEY_INVALID: 'مفتاح يوتيوب غير صحيح' };
            return res.status(400).json({ error: ar[why] || ('يوتيوب: ' + (why || ('HTTP ' + r.status)) + (j.error && j.error.message ? ' — ' + String(j.error.message).replace(key, '…').slice(0, 160) : '')) });
          }
        } finally { clearTimeout(tm); }
        (j.items || []).forEach(x => { const s = x.snippet || {}, c = x.contentDetails || {}; const id = s.resourceId && s.resourceId.videoId; if (id) items.push({ id, t: String(s.title || '').slice(0, 200), pd: String(c.videoPublishedAt || s.publishedAt || '').slice(0, 40) }); if (!ch && s.videoOwnerChannelTitle) ch = String(s.videoOwnerChannelTitle).slice(0, 120); if (!cov && id) { const th = s.thumbnails || {}; const o = th.maxres || th.standard || th.high || th.medium || th.default; if (o && o.url) cov = String(o.url).slice(0, 500) } });
        tok = j.nextPageToken || ''; if (!tok) break;
      }
      return res.status(200).json({ items, cov, title, ch });
    }
    return res.status(400).json({ error: 'op' });
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e).slice(0, 300) });
  }
};
module.exports.safeUrl = safeUrl;
module.exports.parseFeed = parseFeed;
module.exports.fetchCapped = fetchCapped;
