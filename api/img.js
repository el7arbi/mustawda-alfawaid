// دالة Vercel: توليد الصور بـ Nano Banana (نماذج Gemini للصور) عبر Gemini API.
// متغير البيئة في Vercel: GEMINI_API_KEY (من Google AI Studio، على مشروع سحابي فيه رصيد اشتراك Google AI Pro).
const owner = require('./_auth');
const MODELS = { fast: 'gemini-3.1-flash-image', pro: 'gemini-3-pro-image', lite: 'gemini-3.1-flash-lite-image' };
const RATIOS = ['1:1', '4:5', '3:4', '9:16', '16:9', '3:2', '2:3'];

async function gen(model, prompt, ratio) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: ratio } } })
  });
  const t = await r.text(); let j = null; try { j = JSON.parse(t) } catch (e) { }
  if (!r.ok) { const e = new Error('Gemini ' + r.status + ': ' + ((j && j.error && j.error.message) || t.slice(0, 300))); e.status = r.status; throw e; }
  const parts = (((j || {}).candidates || [])[0] || {}).content?.parts || [];
  const img = parts.find(p => p.inlineData || p.inline_data);
  if (!img) { const why = ((j || {}).candidates || [])[0]?.finishReason || (j && j.promptFeedback && j.promptFeedback.blockReason) || 'لا صورة في الرد'; throw new Error('لم تُولَّد صورة: ' + why); }
  const d = img.inlineData || img.inline_data;
  return { mime: d.mimeType || d.mime_type || 'image/png', data: d.data };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (b.op === 'ping') return res.json({ ready: !!process.env.GEMINI_API_KEY });
    if (!process.env.GEMINI_API_KEY) return res.status(400).json({ error: 'NO_KEY' });
    if (b.op === 'test') {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODELS.fast}`, { headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY } });
      const t = await r.text(); let j = null; try { j = JSON.parse(t) } catch (e) { }
      if (!r.ok) return res.status(502).json({ error: 'Gemini ' + r.status + ': ' + ((j && j.error && j.error.message) || t.slice(0, 200)) });
      return res.json({ ok: true, model: (j && (j.displayName || j.name)) || MODELS.fast });
    }
    if (b.op !== 'gen') return res.status(400).json({ error: 'op' });
    const prompt = String(b.prompt || '').trim().slice(0, 3000);
    if (prompt.length < 3) return res.status(400).json({ error: 'اكتب وصف الصورة' });
    const ratio = RATIOS.includes(b.ratio) ? b.ratio : '1:1';
    const model = MODELS[b.model] || MODELS.fast;
    let out;
    try { out = await gen(model, prompt, ratio); }
    catch (e) { if ((e.status === 404 || e.status === 400) && model !== MODELS.fast) out = await gen(MODELS.fast, prompt, ratio); else throw e; }
    return res.json(out);
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e).slice(0, 400) });
  }
};
