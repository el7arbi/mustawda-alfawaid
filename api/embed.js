// دالة Vercel: تضمين النصوص للبحث بالمعنى عبر Voyage AI. المفتاح في Vercel باسم VOYAGE_API_KEY.
const owner = require('./_auth');
const MODEL = process.env.VOYAGE_MODEL || 'voyage-4';
module.exports = async (req, res) => {
  const key = process.env.VOYAGE_API_KEY;
  if (req.method === 'GET') return res.status(200).json({ configured: !!key, model: MODEL });
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!key) return res.status(503).json({ error: 'VOYAGE_API_KEY not set' });
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const texts = (body.texts || []).slice(0, 96).map(t => String(t || ' ').slice(0, 6000) || ' ');
    if (!texts.length) return res.status(400).json({ error: 'no texts' });
    const r = await fetch('https://api.voyageai.com/v1/embeddings', {
      method: 'POST', headers: { Authorization: 'Bearer ' + key, 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, input: texts, input_type: body.type === 'query' ? 'query' : 'document', output_dimension: 512, output_dtype: 'int8' })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: j.detail || j.error || 'voyage error' });
    const v = (j.data || []).sort((a, b) => a.index - b.index).map(d => Buffer.from(Int8Array.from(d.embedding).buffer).toString('base64'));
    return res.status(200).json({ v, model: MODEL, tokens: (j.usage && j.usage.total_tokens) || 0 });
  } catch (e) { return res.status(500).json({ error: String(e.message || e) }); }
};
