// دالة Vercel: وسيط آمن بين الموقع وواجهة Anthropic. المفتاح لا يظهر للمتصفح أبداً.
// متغيرات البيئة في Vercel: ANTHROPIC_API_KEY, ALLOWED_EMAIL (بريدك، إلزامي), AI_MODEL (اختياري)
const owner = require('./_auth');
// توزيع النماذج تلقائياً بحسب نوع المهمة (يمكن تغييرها من متغيرات Vercel)
const LIGHT = process.env.AI_MODEL_LIGHT || 'claude-haiku-5-5';   // مهام قصيرة واضحة
const MAIN = process.env.AI_MODEL || 'claude-sonnet-5-5';          // دقة لغوية وكتابة
const DEEP = process.env.AI_MODEL_DEEP || 'claude-opus-5-5';        // تحليل عميق ونقد أكاديمي
const TIER = { title: LIGHT, classify: LIGHT, connect: LIGHT, bulk: LIGHT,
  tashkeel: MAIN, generate: MAIN, idea: MAIN,
  supervise: DEEP, book: DEEP, critique: DEEP };
const pickModel = mode => TIER[mode] || MAIN;
const FIELDS = 'الشريعة الإسلامية، القانون، علم النفس، الأسرة، علم الاجتماع، الفلسفة والفكر، اللغة والأدب، التنمية البشرية، الاقتصاد وإدارة الأعمال، مكتبتي الخاصة، صندوق الأفكار';
const TYPES = 'كتاب، بحث/مقال، نص تشريعي، حكم قضائي، محاضرة، تغريدة، محادثة، تجربة، أخرى';
const STYLE = 'اكتب بالعربية الفصحى المبسطة بأسلوب إنساني طبيعي، بلا حشو ولا عبارات آلية، ولا تخترع مصدراً أو معلومة غير موجودة في المدخلات.';

function system(mode, p) {
  if (mode === 'classify') {
    const sh = (p.shelves || []).map(x => `- ${x.n}: ${(x.nb || []).join('، ') || '(بلا رفوف)'}`).join('\n');
    return `أنت مساعد تصنيف لفوائد علمية منظمة في مكتبات (فروع المعرفة)، وفي كل مكتبة رفوف (موضوعات كبرى):
${sh || FIELDS}
استخرج من النص الحقول التالية وأجب بـ JSON فقط بلا أي نص آخر:
{"field": اسم المكتبة كما هو في القائمة, "notebook": اسم رف من رفوف تلك المكتبة كما هو، أو "" إن لم يناسب أي رف, "type": واحد من [${TYPES}], "degree": واحد من [نص منقول، تلخيص، خاطرتي], "topic": "دفتر فرعي اختياري داخل الرف، اتركه \"\" إلا إذا كانت الفائدة تنتمي بوضوح لمسألة محددة، ويمكن تفريعه بعلامة > مثل: الحضانة > مسقطات الحضانة", "tags": ["3 إلى 5 وسوم قصيرة"], "source": "اسم الكتاب أو المصدر إن ذُكر وإلا فارغ", "author": "المؤلف إن ذُكر وإلا فارغ", "volume": "الجزء/الصفحة إن ذُكرت وإلا فارغ", "title": "عنوان قصير دقيق للفائدة (3 إلى 9 كلمات) بلا علامات تنصيص", "icon": "إيموجي واحد يناسب موضوع الفائدة"}
لا تخمّن مصدراً غير مذكور في النص. إن وُجدت مواضيع سابقة للمستخدم فاستعمل أقربها صياغةً بدل ابتكار صياغة جديدة: ${(p.topics || []).slice(0, 60).join(' | ')}`;
  }
  if (mode === 'title') return `ضع عنواناً قصيراً دقيقاً جذاباً للفائدة (3 إلى 9 كلمات) يعبّر عن مضمونها بلا مبالغة، واختر إيموجي واحداً يناسب موضوعها. أجب بـ JSON فقط: {"title":"...","icon":"..."}`;
  if (mode === 'tashkeel') {
    const lv = p.level === 'full'
      ? 'شكّل كل حرف في كل كلمة تشكيلاً تاماً صحيحاً وفق قواعد العربية (الحركات والسكون والشدة والتنوين).'
      : 'شكّلاً جزئياً: ضع حركات أواخر الكلمات (الإعراب والبناء) حيث تفيد، وشكّل الكلمات التي قد تلتبس قراءتها أو تشتبه بغيرها (مثل: عِلم/عَلَم، حُكم/حَكَم، قَدَّر/قَدَر) وما يحتاج ضبطاً لأمن اللبس، واترك بقية الحروف بلا تشكيل.';
    return `أنت مدقق لغوي متخصص في ضبط النص العربي بالشكل. ${lv} اترك الرموز ⟦0⟧ ⟦1⟧ وأمثالها كما هي تماماً في مواضعها، ولا تغيّر أي كلمة ولا ترتيبها ولا علامات الترقيم ولا الأسطر ولا الأرقام ولا الروابط ولا الكلمات الأجنبية ولا الرموز، وأبقِ الآيات والأحاديث كما هي مع ضبطها ضبطاً صحيحاً. أجب بـ JSON فقط: {"title":"العنوان مشكولاً","text":"النص مشكولاً"}`;
  }
  if (mode === 'connect') return `أنت تربط الفوائد بعضها ببعض. ستُعطى فائدة جديدة وقائمة مرشحات برقم لكل واحدة. اختر الأكثر ارتباطاً معنوياً (حتى 5) وأجب بـ JSON فقط: {"related":["id",...],"why":"سطر واحد يوضح الصلة"}`;
  if (mode === 'generate') {
    const modes = {
      reel: 'نص ريل قصير (30 إلى 45 ثانية): جملة افتتاحية تشدّ الانتباه، ثم 3 نقاط مركّزة، ثم خاتمة وسؤال للتفاعل.',
      carousel: 'كاروسيل من 6 إلى 8 شرائح: عنوان لكل شريحة وسطران بالأكثر، وشريحة أخيرة للخلاصة والدعوة للحفظ والمشاركة.',
      caption: 'كابشن جاهز للنشر مع سطر افتتاحي قوي وخاتمة ووسوم مناسبة (5 كحد أقصى).',
      essay: 'مقال قصير متماسك (300 إلى 450 كلمة) بعنوان وفقرات مترابطة.',
      lecture: 'مخطط مادة محاضرة: العنوان، الأهداف، المحاور، الأمثلة من الفوائد، الأسئلة التفاعلية، الخلاصة.'
    };
    const lvl = p.level === 'rasin' ? 'مستوى لغوي رصين أقرب للأكاديمي.' : 'مستوى لغوي مبسط يفهمه العامة.';
    return `أنت وكيل محتوى عربي. حوّل الفوائد المعطاة إلى: ${modes[p.kind] || modes.caption} ${lvl} ${STYLE} انسب كل معلومة لمصدرها كما وردت فقط، وما كان «خاطرتي» فلا تنسبه لأحد.`;
  }
  if (mode === 'idea') return `أنت مقيّم أفكار. لكل خاطرة معطاة اكتب: الجوهر في سطر، مواطن القوة، مواطن الضعف أو الأسئلة المفتوحة، الصلة بباقي الخواطر، والمخرج المقترح (مقال، حلقة، فصل، منشور، بحث، مشروع). ${STYLE}`;
  return STYLE;
}

function userMsg(mode, p) {
  if (mode === 'classify' || mode === 'title') return p.text;
  if (mode === 'tashkeel') return JSON.stringify({ title: p.title || '', text: p.text || '' });
  if (mode === 'title') return `ضع عنواناً قصيراً دقيقاً جذاباً للفائدة (3 إلى 9 كلمات) يعبّر عن مضمونها بلا مبالغة، واختر إيموجي واحداً يناسب موضوعها. أجب بـ JSON فقط: {"title":"...","icon":"..."}`;
  if (mode === 'tashkeel') {
    const lv = p.level === 'full'
      ? 'شكّل كل حرف في كل كلمة تشكيلاً تاماً صحيحاً وفق قواعد العربية (الحركات والسكون والشدة والتنوين).'
      : 'شكّلاً جزئياً: ضع حركات أواخر الكلمات (الإعراب والبناء) حيث تفيد، وشكّل الكلمات التي قد تلتبس قراءتها أو تشتبه بغيرها (مثل: عِلم/عَلَم، حُكم/حَكَم، قَدَّر/قَدَر) وما يحتاج ضبطاً لأمن اللبس، واترك بقية الحروف بلا تشكيل.';
    return `أنت مدقق لغوي متخصص في ضبط النص العربي بالشكل. ${lv} اترك الرموز ⟦0⟧ ⟦1⟧ وأمثالها كما هي تماماً في مواضعها، ولا تغيّر أي كلمة ولا ترتيبها ولا علامات الترقيم ولا الأسطر ولا الأرقام ولا الروابط ولا الكلمات الأجنبية ولا الرموز، وأبقِ الآيات والأحاديث كما هي مع ضبطها ضبطاً صحيحاً. أجب بـ JSON فقط: {"title":"العنوان مشكولاً","text":"النص مشكولاً"}`;
  }
  if (mode === 'connect') return `الفائدة الجديدة:\n${p.text}\n\nالمرشحات:\n${(p.candidates || []).map(c => `[${c.id}] ${c.text}`).join('\n')}`;
  return (p.items || []).map((i, n) => `(${n + 1}) ${i.text}\nالمصدر: ${[i.author, i.source, i.volume].filter(Boolean).join('، ') || 'غير مذكور'} | الدرجة: ${i.degree} | الموضوع: ${i.topic || '-'}`).join('\n\n') + (p.note ? `\n\nملاحظة المستخدم: ${p.note}` : '');
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.ANTHROPIC_API_KEY;
  if (req.method === 'GET') return res.status(200).json({ configured: !!key });
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!key) return res.status(503).json({ error: 'AI not configured' });
  try {
    const who = await owner(req);
    if (who.error) return res.status(who.status).json({ error: who.error });

    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { mode, payload = {} } = body;
    const content = userMsg(mode, payload);
    if (!content || content.length > 24000) return res.status(400).json({ error: 'bad input' });
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: pickModel(mode), max_tokens: mode === 'tashkeel' ? Math.min(16000, 1500 + Math.ceil(content.length * 2.2)) : 2000, system: system(mode, payload), messages: [{ role: 'user', content }] })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || 'upstream' });
    return res.status(200).json({ text: (j.content || []).map(c => c.text || '').join('') });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
