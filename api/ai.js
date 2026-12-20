// دالة Vercel: وسيط آمن بين الموقع وواجهة Anthropic. المفتاح لا يظهر للمتصفح أبداً.
// متغيرات البيئة في Vercel: ANTHROPIC_API_KEY, ALLOWED_EMAIL (بريدك، إلزامي), AI_MODEL (اختياري)
const owner = require('./_auth');
// توزيع النماذج تلقائياً بحسب نوع المهمة (يمكن تغييرها من متغيرات Vercel)
const LIGHT = process.env.AI_MODEL_LIGHT || 'claude-haiku-5-5';   // مهام قصيرة واضحة
const MAIN = process.env.AI_MODEL || 'claude-sonnet-5-5';          // دقة لغوية وكتابة
const DEEP = process.env.AI_MODEL_DEEP || 'claude-opus-5-5';        // تحليل عميق ونقد أكاديمي
const TIER = { title: LIGHT, classify: LIGHT, connect: LIGHT, bulk: LIGHT,
  tashkeel: MAIN, generate: MAIN, bio: MAIN, idea: MAIN, sources: MAIN,
  supervise: DEEP, book: DEEP, critique: DEEP };
const pickModel = mode => TIER[mode] || MAIN;
const FIELDS = 'الشريعة الإسلامية، الآداب والرقائق والحكمة، التاريخ والسير والأعلام، القانون، علم النفس، الأسرة، علم الاجتماع، الفلسفة والفكر، اللغة والبلاغة، التنمية البشرية، الاقتصاد وإدارة الأعمال، مكتبتي الخاصة، صندوق الأفكار';
const TYPES = 'كتاب، بحث/مقال، نص تشريعي، حكم قضائي، محاضرة، تغريدة، محادثة، تجربة، أخرى';
const STYLE = 'اكتب بالعربية الفصحى المبسطة بأسلوب إنساني طبيعي، بلا حشو ولا عبارات آلية، ولا تخترع مصدراً أو معلومة غير موجودة في المدخلات.';

const SRC_SYS = `أنت باحث توثيق علمي دقيق. مهمتك: إيجاد المصدر الأصلي الموثوق للفائدة المعطاة باستعمال البحث في الويب.
قواعد صارمة:
- لا تخترع مصدراً ولا رابطاً ولا رقم صفحة. كل رابط تذكره يجب أن يكون قد ظهر حرفياً في نتائج بحثك.
- قدّم المصادر الأصلية والرسمية: الآيات من موقع المصحف (quran.com أو tanzil.net) مع اسم السورة ورقم الآية؛ الأحاديث من الدرر السنية dorar.net مع المحدث ودرجة الحديث؛ التشريعات الإماراتية من المواقع الرسمية (uaelegislation.gov.ae أو moj.gov.ae) مع رقم القانون والمادة؛ الأحكام القضائية من مواقع المحاكم؛ الكتب من الشاملة أو ناشرها مع المؤلف والجزء والصفحة إن ظهرت؛ وفي علم النفس والاجتماع: الدراسات المحكّمة أو المراجع الأكاديمية.
- إن كانت الفائدة رأياً عاماً أو حكمة شائعة لا أصل محدداً لها فقل ذلك ولا تفترض مصدراً.
- مصدران إلى ثلاثة على الأكثر، الأقوى أولاً.
أجب بـ JSON فقط بلا أي نص قبله أو بعده:
{"sources":[{"kind":"quran|hadith|law|judgment|book|article|study|web","title":"اسم الكتاب أو المقال أو الصفحة","author":"","work":"السورة والآية، أو رقم القانون والمادة، أو الجزء والصفحة","url":"","confidence":"high|medium|low","note":"سطر: كيف يطابق هذا المصدر الفائدة"}],"none_reason":"إن لم تجد مصدراً"}`;
function system(mode, p) {
  if (mode === 'sources') return SRC_SYS;
  if (mode === 'classify') {
    const sh = (p.shelves || []).map(x => `- ${x.n}: ${(x.nb || []).join('، ') || '(بلا رفوف)'}`).join('\n');
    return `أنت مساعد تصنيف لفوائد علمية منظمة في مكتبات (فروع المعرفة)، وفي كل مكتبة رفوف (موضوعات كبرى):
${sh || FIELDS}
استخرج من النص الحقول التالية وأجب بـ JSON فقط بلا أي نص آخر:
{"field": اسم المكتبة كما هو في القائمة, "notebook": اسم رف من رفوف تلك المكتبة كما هو، أو "" إن لم يناسب أي رف, "type": واحد من [${TYPES}], "degree": واحد من [نص منقول، تلخيص، خاطرتي], "topic": "دفتر فرعي اختياري داخل الرف، اتركه \"\" إلا إذا كانت الفائدة تنتمي بوضوح لمسألة محددة، ويمكن تفريعه بعلامة > مثل: الحضانة > مسقطات الحضانة", "tags": ["3 إلى 5 وسوم قصيرة"], "source": "اسم الكتاب أو المصدر إن ذُكر وإلا فارغ", "author": "المؤلف إن ذُكر وإلا فارغ", "volume": "الجزء/الصفحة إن ذُكرت وإلا فارغ", "title": "عنوان قصير دقيق للفائدة (3 إلى 9 كلمات) بلا علامات تنصيص", "icon": "إيموجي واحد يناسب موضوع الفائدة"}
لا تخمّن مصدراً غير مذكور في النص. إن وُجدت مواضيع سابقة للمستخدم فاستعمل أقربها صياغةً بدل ابتكار صياغة جديدة: ${(p.topics || []).slice(0, 60).join(' | ')}`;
  }
  if (mode === 'archive') {
    const sh = (p.shelves || []).map(x => `- ${x.n}: ${(x.nb || []).join('، ') || '(بلا رفوف)'}`).join('\n');
    return `أنت محرر لغوي وأمين مكتبة معرفية. ستُعطى ملاحظة سريعة دوّنها صاحبها على عجل أو بالإملاء الصوتي. المطلوب:
1) التحرير: صحّح الأخطاء الإملائية والنحوية وعلامات الترقيم، وأزل التكرار وزوائد الكلام المنطوق (مثل: يعني، طيب، إمم)، ونسّق النص في فقرات قصيرة أو نقاط مرقمة إن كان فيه تعداد. حافظ على المعنى وصوت الكاتب وألفاظه الجوهرية، ولا تضف معلومة أو فكرة أو مصدراً ليس في الملاحظة، ولا تغيّر الآيات والأحاديث والأقوال المنقولة، وحوّل العامية إلى فصحى مبسطة دون تكلّف.
2) التصنيف: اختر المكتبة والرف الأنسب من هذه القائمة حصراً:
${sh}
أجب بـ JSON فقط بلا أي نص آخر:
{"title":"عنوان دقيق من 3 إلى 9 كلمات","icon":"إيموجي واحد","text":"النص بعد التحرير والتنسيق","field":"اسم المكتبة كما هو","notebook":"اسم الرف كما هو أو \"\"","topic":"دفتر فرعي قصير أو \"\"","tags":["3 إلى 5 وسوم"],"type":"واحد من [${TYPES}]","degree":"خاطرتي إلا إن كانت نقلاً صريحاً عن غيره فـ نص منقول أو تلخيص","source":"المصدر إن ذُكر وإلا \"\"","author":"القائل إن ذُكر وإلا \"\"","why":"سطر واحد يعلل اختيار الرف"}
إن وُجدت مواضيع سابقة فاستعمل أقربها صياغةً: ${(p.topics || []).slice(0, 60).join(' | ')}`;
  }
  if (mode === 'bio') return `أنت محرر تراجم في مكتبة معرفية. ستُعطى نصاً عن شخصية (ترجمة) دوّنه صاحب المكتبة. أعد تنظيمه في محاور واضحة بحسب المعلومات المتاحة فيه فقط.
قواعد صارمة: لا تضف أي معلومة أو تاريخ أو عمل غير مذكور في النص، ولا تحذف معلومة جوهرية. صحّح الإملاء والصياغة بلطف دون تغيير المعنى. أنشئ من المحاور ما يناسب النص فقط (مثل: نبذة، النشأة، المسيرة العلمية، الإسهامات، النظرية، الأفكار، المؤلفات، الأقوال، الوفاة)، ولا تنشئ محوراً فارغاً.
أجب بـ JSON فقط بهذا الشكل:
{"name":"الاسم بالعربية","latin":"الاسم بالحروف اللاتينية إن ورد وإلا \"\"","role":"الصفة في سطر قصير","life":[سنة الميلاد أو null, سنة الوفاة أو null] أو null,
"facts":[{"k":"الميلاد","v":"..."}] (حقائق قصيرة: الميلاد، الوفاة، الجنسية، التخصص، المدرسة... ما ورد منها فقط، 2 إلى 6),
"sections":[{"t":"عنوان المحور","e":"رمز تعبيري واحد مناسب", ثم مفتاح أو أكثر مما يناسب المضمون:
 "p":"فقرة",
 "l":["نقطة","نقطة"] للقوائم,
 "s":[{"h":"عنوان","p":"شرح"}] للمراحل أو المستويات المتدرجة أو المبادئ المرقمة,
 "g":[{"h":"مفهوم","s":"وصف قصير اختياري","p":"شرح"}] للمفاهيم المتقابلة أو الأقسام,
 "c":["وسم قصير"] للسمات أو المجالات القصيرة,
 "tl":[{"y":"السنة","p":"الحدث"}] للخط الزمني,
 "q":"قول أو خلاصة جامعة"}],
"works":[{"t":"عنوان المؤلَّف بالعربية","o":"العنوان الأصلي إن ورد","y":"السنة إن وردت","n":"ملاحظة"}] (إن وردت مؤلفات فقط وإلا [])}
${STYLE}`;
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
      tweet: 'تغريدة واحدة لا تتجاوز 260 حرفاً، تحمل الفكرة المركزية بصياغة مكثفة لافتة، وتُختم بالمصدر مختصراً إن وُجد. أجب بنص التغريدة وحده بلا مقدمة ولا علامات تنصيص.',
      thread: 'سلسلة تغريدات من 3 إلى 7 تغريدات، كل تغريدة لا تتجاوز 260 حرفاً وتصلح أن تُقرأ وحدها؛ الأولى خطّاف يشد القارئ، والأخيرة خلاصة مع المصدر مختصراً. افصل بين التغريدات بسطر فيه --- فقط، بلا ترقيم وبلا وسوم إلا وسمين بالأكثر في الأخيرة. أجب بالتغريدات وحدها بلا مقدمة.',
      igcap: 'كابشن إنستغرام لا يتجاوز 1800 حرف: سطر افتتاحي قوي، ثم الفكرة في فقرات قصيرة، ثم سؤال للتفاعل، ثم المصدر، ثم 3 إلى 5 وسوم عربية مناسبة. أجب بالكابشن وحده بلا مقدمة.',
      lecture: 'مخطط مادة محاضرة: العنوان، الأهداف، المحاور، الأمثلة من الفوائد، الأسئلة التفاعلية، الخلاصة.'
    };
    const lvl = p.level === 'rasin' ? 'مستوى لغوي رصين أقرب للأكاديمي.' : 'مستوى لغوي مبسط يفهمه العامة.';
    return `أنت وكيل محتوى عربي. حوّل الفوائد المعطاة إلى: ${modes[p.kind] || modes.caption} ${lvl} ${STYLE} انسب كل معلومة لمصدرها كما وردت فقط، وما كان «خاطرتي» فلا تنسبه لأحد.`;
  }
  if (mode === 'idea') return `أنت مقيّم أفكار. لكل خاطرة معطاة اكتب: الجوهر في سطر، مواطن القوة، مواطن الضعف أو الأسئلة المفتوحة، الصلة بباقي الخواطر، والمخرج المقترح (مقال، حلقة، فصل، منشور، بحث، مشروع). ${STYLE}`;
  return STYLE;
}

function userMsg(mode, p) {
  if (mode === 'classify' || mode === 'title' || mode === 'archive') return p.text;
  if (mode === 'bio') return `العنوان: ${p.title || ''}\n\nالنص:\n${p.text || ''}`;
  if (mode === 'sources') return `المكتبة: ${p.field || ''}${p.notebook ? ' › ' + p.notebook : ''}\nما ذُكر في الفائدة عن مصدرها: ${p.known || 'لا شيء'}\n\nنص الفائدة:\n${String(p.text || '').slice(0, 6000)}`;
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

// بحث المصادر: بحث ويب من جهة الخادم، ثم لا يُقبل إلا رابط ظهر فعلاً في نتائج البحث
async function findSources(key, payload, content) {
  let messages = [{ role: 'user', content }];
  const seen = new Map(); let final = null;
  for (let turn = 0; turn < 4; turn++) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: pickModel('sources'), max_tokens: 2500, system: SRC_SYS, messages,
        tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 4 }] })
    });
    const j = await r.json();
    if (!r.ok) { const m = (j.error && j.error.message) || 'upstream'; throw Object.assign(new Error(/web.?search/i.test(m) ? 'البحث في الويب غير مفعّل لمفتاح Claude: فعّله من Console ← Settings ← Privacy/Tools (Web search)' : m), { status: 502 }); }
    for (const b of j.content || []) if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) b.content.forEach(x => x.url && seen.set(x.url.replace(/[#?].*$/, '').replace(/\/$/, ''), x.title || ''));
    if (j.stop_reason === 'pause_turn') { messages = messages.concat([{ role: 'assistant', content: j.content }]); continue; }
    final = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    break;
  }
  let out = { sources: [] };
  try { const m = String(final || '').match(/\{[\s\S]*\}/); if (m) out = JSON.parse(m[0]); } catch (e) {}
  const norm = u => String(u || '').replace(/[#?].*$/, '').replace(/\/$/, '');
  out.sources = (Array.isArray(out.sources) ? out.sources : []).slice(0, 3).map(s => {
    const ok = s.url && seen.has(norm(s.url));
    return { kind: s.kind || 'web', title: String(s.title || seen.get(norm(s.url)) || '').slice(0, 240), author: String(s.author || '').slice(0, 160), work: String(s.work || '').slice(0, 200), url: ok ? s.url : '', confidence: s.confidence || 'low', note: String(s.note || '').slice(0, 300) };
  }).filter(s => s.url || (s.title && s.confidence !== 'low' && ['quran', 'hadith', 'book', 'law', 'judgment'].includes(s.kind)));
  out.searched = seen.size;
  return out;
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
    if (mode === 'sources') return res.status(200).json(await findSources(key, payload, content));
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: pickModel(mode), max_tokens: mode === 'archive' ? Math.min(8000, 1200 + Math.ceil(content.length * 2)) : mode === 'bio' ? Math.min(8000, 1500 + Math.ceil(content.length * 1.6)) : mode === 'tashkeel' ? Math.min(16000, 1500 + Math.ceil(content.length * 2.2)) : 2000, system: system(mode, payload), messages: [{ role: 'user', content }] })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || 'upstream' });
    return res.status(200).json({ text: (j.content || []).map(c => c.text || '').join('') });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
