// دالة Vercel: تفريغ المحاضرات صوتياً عبر ElevenLabs Scribe.
// المتصفح يرفع التسجيل إلى مخزن Supabase الخاص بصاحب الحساب، ثم يرسل روابط موقّعة مؤقتة.
// الخادم يجمع الأجزاء ويرسلها إلى ElevenLabs، ويعيد النص مقسماً إلى فقرات. المفتاح لا يغادر الخادم.
// متغير البيئة المطلوب في Vercel: ELEVENLABS_API_KEY
const owner = require('./_auth');

const MAX_BYTES = 310 * 1024 * 1024; // حد التطبيق 300 ميغابايت

function paras(words) {
  const out = [];
  let cur = null, lastEnd = 0;
  for (const w of words || []) {
    if (w.type === 'audio_event') continue;
    const sp = w.speaker_id || '';
    const gap = (w.start || 0) - lastEnd;
    if (w.type === 'word') {
      const brk = !cur || sp !== cur.s || gap > 2.2 || (cur.x.length > 650 && /[.!?؟]$/.test(cur.x.trim()));
      if (brk) { cur = { t: Math.round(w.start || 0), s: sp, x: '' }; out.push(cur); }
      lastEnd = w.end || lastEnd;
    }
    if (cur) cur.x += w.text || '';
  }
  return out.map(p => ({ t: p.t, s: p.s, x: p.x.replace(/\s+/g, ' ').trim() })).filter(p => p.x);
}

async function scribe(buf, name, mime, model) {
  const fd = new FormData();
  fd.append('model_id', model);
  fd.append('language_code', 'ar');
  fd.append('diarize', 'true');
  fd.append('tag_audio_events', 'false');
  fd.append('timestamps_granularity', 'word');
  fd.append('file', new Blob([buf], { type: mime || 'application/octet-stream' }), name || 'lecture.m4a');
  const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
    method: 'POST', headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY }, body: fd
  });
  const t = await r.text();
  let j = null; try { j = JSON.parse(t); } catch (e) { }
  if (!r.ok) {
    const msg = (j && (j.detail && (j.detail.message || j.detail.status || JSON.stringify(j.detail)) || j.error)) || t.slice(0, 300);
    const e = new Error('ElevenLabs ' + r.status + ': ' + msg); e.status = r.status; throw e;
  }
  return j || {};
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (body.op === 'ping') return res.status(200).json({ ready: !!process.env.ELEVENLABS_API_KEY });
    if (body.op === 'test') {
      if (!process.env.ELEVENLABS_API_KEY) return res.status(400).json({ error: 'NO_KEY' });
      // فحص مجاني: طلب تفريغ بلا ملف. رفضه لنقص الملف (400/422) يعني أن المفتاح صالح ويملك صلاحية التفريغ؛ و401/403 يعني مفتاحاً غير صالح أو بلا صلاحية Speech to Text
      const fd = new FormData(); fd.append('model_id', 'scribe_v2');
      const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY }, body: fd });
      const t = await r.text();
      if (r.status === 401 || r.status === 403) return res.status(502).json({ error: 'ElevenLabs ' + r.status + ': ' + t.slice(0, 220) });
      if (r.status >= 500) return res.status(502).json({ error: 'ElevenLabs ' + r.status + ': الخدمة لا تستجيب الآن' });
      return res.status(200).json({ ok: true, stt: r.status });
    }
    if (body.op === 'stt_feed') {
      // تفريغ حلقة بودكاست من خلاصتها (v2.49): يُعاد جلب الخلاصة نفسها، ولا يُقبل إلا رابط صوت مذكور فيها
      if (!process.env.ELEVENLABS_API_KEY) return res.status(400).json({ error: 'NO_KEY' });
      const LP = require('./lp');
      const fu = LP.safeUrl(body.feed); if (!fu) return res.status(400).json({ error: 'رابط الخلاصة غير صالح' });
      const F = LP.parseFeed(await LP.fetchCapped(fu, 6 * 1024 * 1024, 15000));
      const it = F.items.find(x => x.g === String(body.g || '')) || F.items[+body.i];
      const au = it && LP.safeUrl(it.au); if (!au) return res.status(404).json({ error: 'لم أجد ملف صوت لهذه الحلقة في الخلاصة' });
      const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 120000);
      let buf;
      try { const r = await fetch(au, { signal: ac.signal, redirect: 'follow' }); if (!r.ok) return res.status(400).json({ error: 'تعذّر جلب صوت الحلقة (' + r.status + ')' });
        const n = +(r.headers.get('content-length') || 0); if (n > MAX_BYTES) return res.status(413).json({ error: 'الحلقة أكبر من الحد المسموح' });
        buf = Buffer.from(await r.arrayBuffer()); } finally { clearTimeout(tm); }
      if (buf.length > MAX_BYTES) return res.status(413).json({ error: 'الحلقة أكبر من الحد المسموح' });
      let j; try { j = await scribe(buf, 'episode.mp3', 'audio/mpeg', 'scribe_v3'); } catch (e) { if (e.status === 400 || e.status === 422) j = await scribe(buf, 'episode.mp3', 'audio/mpeg', 'scribe_v2'); else throw e; }
      const segs = paras(j.words); const words = (j.words || []).filter(w => w.type === 'word');
      return res.status(200).json({ text: String(j.text || '').trim(), segs, dur: words.length ? Math.round(words[words.length - 1].end || 0) : 0 });
    }
    if (body.op !== 'stt') return res.status(400).json({ error: 'op' });
    if (!process.env.ELEVENLABS_API_KEY) return res.status(400).json({ error: 'NO_KEY' });
    const urls = Array.isArray(body.urls) ? body.urls.slice(0, 60) : [];
    if (!urls.length) return res.status(400).json({ error: 'no urls' });
    // لا نجلب إلا من مخزن هذا المشروع وفي مجلد صاحب الحساب نفسه
    const pre = owner.SU + '/storage/v1/object/sign/media/' + who.user.id + '/';
    if (urls.some(u => typeof u !== 'string' || !u.startsWith(pre))) return res.status(400).json({ error: 'bad url' });
    const bufs = []; let size = 0;
    for (const u of urls) {
      const r = await fetch(u);
      if (!r.ok) return res.status(400).json({ error: 'تعذّر جلب جزء من التسجيل (' + r.status + ')' });
      const b = Buffer.from(await r.arrayBuffer());
      size += b.length; if (size > MAX_BYTES) return res.status(413).json({ error: 'التسجيل أكبر من الحد المسموح' });
      bufs.push(b);
    }
    const buf = Buffer.concat(bufs);
    const name = String(body.name || 'lecture.m4a').slice(0, 120), mime = String(body.mime || 'audio/mp4').slice(0, 60);
    let j;
    try { j = await scribe(buf, name, mime, 'scribe_v3'); }
    catch (e) { if (e.status === 400 || e.status === 422) j = await scribe(buf, name, mime, 'scribe_v2'); else throw e; }
    const segs = paras(j.words);
    const words = (j.words || []).filter(w => w.type === 'word');
    const dur = words.length ? Math.round(words[words.length - 1].end || 0) : 0;
    const spk = [...new Set(segs.map(s => s.s).filter(Boolean))];
    return res.status(200).json({ text: String(j.text || '').trim(), segs, lang: j.language_code || '', dur, spk: spk.length });
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e).slice(0, 400) });
  }
};
