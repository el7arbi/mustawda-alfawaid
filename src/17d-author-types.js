/* 2.72: الحزمتان 1 و2 من مراجعة ركن التأليف (اعتمدها يحيى 26 ديسمبر 2026).
   1) بيت واحد للتأليف: أدوات المشروع كلها في صفحة المشروع، وعدّاد كتابة واحد يجمع جلسات الكوتش وجلسات الرسالة في صفحة الدكتوراه.
   2) أنواع الكتابة السبعة المعتمدة (مستند «أنواع الكتابة في كوتش التأليف»): لكل مشروع نوع أساسي ونوع مساعد،
      وتنبيهات أسلوب تُفحص على الجهاز دون إرسال النص، ونصائح موثّقة لكل نوع، ودرس قصير لكل نوع،
      ومراجعة الذكاء تُرسل معايير النوع مع النص عند الطلب فقط. */
const AW_T=[
 {id:'acad',n:'العلمية المحكّمة',e:'🎓',sty:'علمي: الوضوح أولاً، وألفاظ صريحة، وجزم بقدر الدليل، وإحالة لكل دعوى.',
  crit:'الوضوح أولاً، وألفاظ صريحة لا تحتمل أكثر من معنى، والتنحي عن المجاز ومحسنات البديع إلا ما جاء عفواً، والتزام أعراف التخصص، والجزم بقدر الدليل، وإحالة لكل دعوى، ومقدمة بثلاث حركات (تحديد الميدان، ثم إبراز الفجوة، ثم شغلها بالبحث)، وفاعل الجملة هو الشخصية وفعلها هو الحدث بلا مصادر متراكمة، وجمل قصيرة، ولا تكرار للمعنى في موضعين.',
  r:['long40','excl','rq','hype','abs','saj','nom','cite'],
  tips:[['ابدأ المقدمة بثلاث حركات','حدّد الميدان، ثم أبرز الفجوة في ما كُتب، ثم بيّن كيف يسدّها بحثك.','Swales (1990), Genre Analysis'],
   ['اجعل الشخصية فاعلاً والحدث فعلاً','«قررت المحكمة» أوضح من «صدر قرار من قِبل المحكمة». حوّل المصادر المتراكمة إلى أفعال.','Williams & Bizup, Style: Lessons in Clarity and Grace'],
   ['الوضوح قبل الجمال','جمال الأسلوب غير لازم في الرسالة العلمية بشرط الوضوح، والجملة بأقل الألفاظ.','أحمد شلبي، كيف تكتب بحثاً أو رسالة، ص114–116'],
   ['الأسلوب العلمي أهدأ الأساليب','يخاطب العقل، ويختار الألفاظ الصريحة، ويتنحّى عن المجاز إلا التشبيه الذي يقرّب الحقيقة.','أحمد الهاشمي، جواهر البلاغة، ص44'],
   ['اقرأ فصلك بصوت مرتفع','بعد إتمام كل فصل اقرأه بصوت مرتفع لتطمئن إلى انسجام العبارات.','أحمد شلبي، كيف تكتب بحثاً أو رسالة، ص117']],
  ex:'اكتب مقدمة مبحث في ثلاث فقرات: فقرة للميدان، وفقرة للفجوة، وفقرة لما يضيفه بحثك.'},
 {id:'tasl',n:'التعليمية التأصيلية',e:'📜',sty:'علمي مبسّط: غرض معلن من أقسام التأليف، وحجم محدد، وإيضاح بلا ركاكة وإيجاز بلا استغلاق.',
  crit:'غرض محدد من أقسام التأليف (اختراع، أو إتمام، أو شرح، أو اختصار، أو جمع، أو ترتيب، أو إصلاح)، وحجم معلن (مختصر أو متوسط أو مبسوط)، وإيضاح لا يصل إلى الركاكة وإيجاز لا يصل إلى الاستغلاق، وتقديم ما يعم نفعه، وكل فصل يخدم الغرض المعلن، وتهذيب وترداد نظر قبل الإخراج.',
  r:['long40','nom','hype','abs','cite'],
  tips:[['حدّد غرضك من أقسام التأليف','اختراع ما لم يُسبق إليه، أو إتمام ناقص، أو شرح مغلق، أو اختصار طويل، أو جمع متفرق، أو ترتيب مختلط، أو إصلاح خطأ.','حاجي خليفة، كشف الظنون، ج1 ص116'],
   ['اختر الحجم قبل الكتابة','المختصر للاستحضار، والمبسوط للمطالعة، والمتوسط نفعه عام.','حاجي خليفة، كشف الظنون، ج1 ص116'],
   ['لا تُخرج عملك قبل تهذيبه','احذر إخراج التصنيف قبل تهذيبه وترداد النظر فيه وتكريره.','النووي، المجموع، ج1 ص30'],
   ['بين الركاكة والاستغلاق','أوضح إيضاحاً لا ينتهي إلى الركاكة، وأوجز إيجازاً لا يفضي إلى الاستغلاق.','النووي، المجموع، ج1 ص30'],
   ['قدّم ما يعم نفعه','الأولى أن يعتني المؤلف بما يعم نفعه وتكثر الحاجة إليه، ويعطي كل مصنَّف ما يليق به.','ابن جماعة، تذكرة السامع والمتكلم، ص30']],
  ex:'اكتب في سطرين غرض عملك من أقسام التأليف وحجمه، ثم راجع فهرسك: هل يخدم كل فصل هذا الغرض؟'},
 {id:'waz',n:'الوعظية',e:'🕌',sty:'خطابي: كلام مستحسن، وأمثال وتنويع، بلا تكلف ولا إطالة.',
  crit:'الإخلاص وصدق الحال، والكلام المستحسن لا الأمر المجرد المكرر، والتكرار المقصود وضرب الأمثال والتنويع بين الخبر والاستفهام والتعجب، بلا تكلف ولا كثرة مجاز متعمد، واجتناب السجع في الدعاء، وعدم الإطالة، ومراعاة أقدار المستمعين واللفظ الوسط، وتخريج الحديث والأثر.',
  r:['lenwaz','duasaj','hadith','bare','majaz'],
  tips:[['لا تُطل فتُمل','لا ينبغي للواعظ أن يطيل المجلس، ونُقل عن أحمد: لا أحب للقاص أن يمل الناس.','ابن الجوزي، القصاص والمذكرين، ص369'],
   ['الكلام المستحسن له وقع','تكرار «اتقوا الله» وحده لا يقع موقع من يأتي بالكلام المستحسن واللفظ الرائع.','ابن الجوزي، القصاص والمذكرين، ص361'],
   ['اجتنب السجع في الدعاء','الدعاء تبعثه حرقة الطلب، فإذا صدقت شُغلت عن التصنّع.','ابن الجوزي، القصاص والمذكرين، ص362'],
   ['التكلّف يفسد الخطابة','يظن الناشئون أنه كلما كثر المجاز زاد الحسن، وهذا خطأ؛ لا يذهب بجمال الأسلوب الخطابي أكثر من التكلف.','أحمد الهاشمي، جواهر البلاغة، ص45'],
   ['لكل طبقة كلام','زن أقدار المعاني بأقدار المستمعين والحالات، وخير اللفظ ما لا يلطف عن العامة ولا يجفو عن الخاصة.','الجاحظ، البيان والتبيين، ج1 ص129–131']],
  ex:'اكتب موعظة من 300 كلمة: آية، ثم مثل من الحياة، ثم سؤال للقارئ، ثم دعاء قصير بلا سجع متكلف.'},
 {id:'tarb',n:'التربوية الإرشادية',e:'🏡',sty:'علمي مبسّط مع قصة: مثال من الحياة، واحترام، وشرح لكل مصطلح.',
  crit:'معلومة علمية بأسلوب مبسّط تسندها قصة أو مثال، وشخصية قريبة من القارئ، والكتابة عن الناس باحترام دون تعميم على فئة ولا لوم ولا وصم، وشرح كل مصطلح نفسي، ومصدر لكل دعوى علمية، والانتباه إلى ما يعرفه الكاتب ويجهله القارئ، وصوت إنساني.',
  r:['gen','blame','terms','noex','abs'],
  tips:[['القصة تخفّف المقاومة','القصة تثير مقاومة أقل من الخطاب المباشر، فابدأ بحالة قبل النصيحة.','Ratcliff et al. (2020), Human Communication Research'],
   ['اجعل الشخصية قريبة من قارئك','تشابه الشخصية مع القارئ في عمله أو مكانه يزيد تماهيه معها.','Chen et al. (2023), Communication Research'],
   ['احذر لعنة المعرفة','ما تعرفه أنت بحكم التخصص قد يجهله القارئ؛ عرّف المصطلح بمثال قبل التعريف.','Pinker (2014), The Sense of Style'],
   ['اكتب عن الناس باحترام','تجنب لغة تعزّز التحيز أو تحقّر فئة، وراجع نصك لذلك كما تراجعه للإملاء.','APA Style, Bias-free language'],
   ['القصة تحرّك الاتجاه والسلوك','ترتبط القصة بتغيّر المعتقدات والاتجاهات والنوايا والسلوك.','Braddock & Dillard (2016), Communication Monographs']],
  ex:'خذ نصيحة أسرية كتبتها وأعد كتابتها لتبدأ بمشهد قصير لأسرة، ثم الفكرة، ثم خطوة واحدة يجرّبها القارئ الليلة.'},
 {id:'skill',n:'المهارية التطبيقية',e:'🛠️',sty:'تعليمي إجرائي: خطوات مسماة، ومثال محلول، وتمرين بعده.',
  crit:'أمثلة محلولة خطوة بخطوة للمبتدئ، وعدة أمثلة لكل نوع من المسائل، وخطوات مسماة لكل خطوة فعل واحد، وتمرين بعد كل مثال، والشكل مدمج بشرحه، وتحديد مستوى المتدرب، والمبني للمعلوم، والصيغة المثبتة، واللغة المحددة الملموسة، وحذف الكلمات الزائدة.',
  r:['steplong','vague','neg','skillex','long30'],
  tips:[['المثال المحلول قبل التمرين','المبتدئ يتعلم من مثال محلول خطوة بخطوة أكثر مما يتعلم من حل المسائل دون توجيه.','Sweller et al. (2022), Worked Examples'],
   ['ضع التمرين بجوار المثال','قدّم عدة أمثلة لكل نوع، وقسّمها إلى خطوات مسماة، وضع بجوارها تمريناً مماثلاً.','Atkinson et al. (2000), Review of Educational Research'],
   ['ادمج الشكل بشرحه','الشكل المنفصل عن شرحه يشتّت الانتباه ويرفع العبء على الذهن.','Ward & Sweller (1990), Cognition and Instruction'],
   ['لغة محددة ملموسة','استعمل المبني للمعلوم والصيغة المثبتة واللغة المحددة، واحذف كل كلمة لا حاجة إليها.','Strunk (1918), The Elements of Style'],
   ['المتمكّن يحتاج غير المبتدئ','فائدة الأمثلة المحلولة تضعف مع المتمكن، فقد ينفعه حل المسائل أكثر.','Widyastuti et al. (2021)']],
  ex:'اكتب مهارة من حقيبتك في خمس خطوات، لكل خطوة فعل واحد، ثم مثالاً محلولاً، ثم تمريناً مماثلاً.'},
 {id:'story',n:'القصصية والروائية',e:'📖',sty:'أدبي: مشهد لا تلخيص، وشخصية قريبة، وعبرة لا يُصرَّح بها.',
  crit:'الخيال والتصوير وإلباس المعنوي ثوب المحسوس، ومشهد لا تلخيص، وشخصية قريبة من القارئ، وانغماس القارئ بانتباهه وخياله ومشاعره، ولا وعظ مباشر يقطع السرد، والبنية قبل الحوار: من الشخصية، وماذا تريد، وما يعترضها.',
  r:['moral','nodialog'],
  tips:[['اجعل القارئ يدخل عالم القصة','كلما انغمس القارئ بانتباهه وخياله ومشاعره زاد تبنّيه لما تحمله القصة.','Green (2021), Transportation into Narrative Worlds'],
   ['أثر القصة يبقى','للقصة الواحدة أثر إقناعي أقوى من غير القصة، يبقى إلى القياس المؤجل.','Oschatz et al. (2020), Journal of Communication'],
   ['البنية قبل الحوار','القصة شكل لا وصفة؛ ابدأ بالشخصية وما تريد وما يعترضها، واترك صقل الحوار للمسودة الأخيرة.','McKee (1997), Story'],
   ['ألبس المعنى ثوب المحسوس','جمال الأسلوب الأدبي في الخيال والتصوير وإلباس المعنوي ثوب المحسوس.','أحمد الهاشمي، جواهر البلاغة، ص44'],
   ['المواهب تتفاوت بين الفنون','قد يجيد الكاتب فناً ويعجز عن آخر، فتدرّب على القصة بوصفها فناً مستقلاً.','ابن الأثير، المثل السائر، ج1 ص38–39']],
  ex:'حوّل فكرة من فوائدك إلى مشهد من 150 كلمة فيه شخصية تريد شيئاً وعائق، دون أن تصرّح بالعبرة.'},
 {id:'essay',n:'المقالة',e:'📰',sty:'ذاتية بأسلوب أدبي، أو موضوعية بأسلوب علمي واضح دقيق.',
  crit:'المقالة الذاتية: شخصية الكاتب جلية بأسلوب أدبي، وتعبير صادق، بلا إسراف في الوعظ والإرشاد. المقالة الموضوعية: أسلوب علمي واضح دقيق قاصد، وتسمية الأشياء بأسمائها، ومقدمات وعرض ونتائج، ولا تطغى العاطفة على الموضوع. وفي الحالين: الوضوح والبساطة والإيجاز والتخلص من الحشو، ولكل موضوع فقرة تبدأ بجملة موضوعها.',
  r:['long40'],rs:{s:['moral'],o:['excl','hype','abs']},
  tips:[['اختر نوع مقالتك','الذاتية تبرز شخصية الكاتب بأسلوب أدبي، والموضوعية تجلّي موضوعها بأسلوب علمي واضح.','محمد يوسف نجم، فن المقالة، ص77–78'],
   ['لا تحوّل المقالة الذاتية موعظة','الإسراف في الوعظ والإرشاد يضعف المقالة الذاتية.','محمد يوسف نجم، فن المقالة، ص79–80'],
   ['الوضوح والبساطة والإيجاز','أصول الكتابة الجيدة: الوضوح والبساطة والإيجاز والصوت الخاص، والتخلص من الحشو.','Zinsser (1976), On Writing Well'],
   ['وجّه نظر القارئ إلى الشيء','الأسلوب الكلاسيكي يُري القارئ شيئاً في العالم كأنه حوار معه.','Pinker (2014), The Sense of Style'],
   ['لكل موضوع فقرة','اجعل الفقرة وحدة الكتابة، وابدأها بجملة موضوعها.','Strunk (1918), The Elements of Style']],
  ex:'اكتب مقالة من 400 كلمة عن موقف أسري شهدته: اختر أولاً أهي ذاتية أم موضوعية، والتزم أسلوبها.'}];
const AW_SIZE=['مختصر','متوسط','مبسوط'];
const awT=id=>AW_T.find(t=>t.id===id)||null;
function awOf(k){const st=auSt(k);return {t:awT(st.wt),t2:awT(st.wt2),st}}
function awGuess(pr){const s=(pr.p+' '+pr.sh);if(/رسالة|بحث|دكتوراه|ماجستير|محكم/.test(s))return 'acad';if(/حقيبة|دليل|مهارات|تدريب|كتيب/.test(s))return 'skill';if(/قصة|قصص|رواية|حكايات/.test(s))return 'story';if(/مقال|مقالات|خواطر/.test(s))return 'essay';if(/موعظة|مواعظ|خطب|خطبة|رقائق/.test(s))return 'waz';if(/الأربعين|شرح|مختصر|متن|تأصيل/.test(s))return 'tasl';if(/أسر|زوج|تربية|أبناء|إرشاد/.test(s))return 'tarb';return ''}
/* الفحص المحلي للأسلوب: لا يغادر النص الجهاز */
const awNorm=s=>String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'');
const awSents=x=>x.split(/[.!؟?\n؛]+/).map(s=>s.trim()).filter(s=>auWords(s)>2);
function awSnip(x,i,len){const a=Math.max(0,i-25),b=Math.min(x.length,i+(len||0)+35);return (a?'…':'')+x.slice(a,b).replace(/\s+/g,' ').trim()+(b<x.length?'…':'')}
function awFind(x,re,max){const out=[];let m;const r=new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g');while((m=r.exec(x))&&out.length<(max||50)){out.push({i:m.index,l:m[0].length});if(!m[0].length)r.lastIndex++}return out}
const AW_R={
 long40:{t:'جمل طويلة',tip:'قسّم الجملة التي تزيد على 40 كلمة إلى جملتين.',f:x=>awSents(x).filter(s=>auWords(s)>40).map(s=>s.slice(0,90)+'…')},
 long30:{t:'جمل طويلة في التعليمات',tip:'اجعل جملة التعليمات دون 30 كلمة.',f:x=>awSents(x).filter(s=>auWords(s)>30).map(s=>s.slice(0,90)+'…')},
 excl:{t:'علامات تعجب',tip:'الأسلوب العلمي يخاطب العقل، فاستغنِ عن التعجب.',f:x=>awFind(x,/!/g).map(h=>awSnip(x,h.i,1))},
 rq:{t:'أسئلة بلاغية',tip:'حوّل السؤال البلاغي إلى عبارة خبرية واضحة، إلا سؤال البحث نفسه.',f:x=>{const H=awFind(x,/؟/g);return H.length>=2?H.map(h=>awSnip(x,h.i,1)):[]}},
 hype:{t:'ألفاظ مبالغة وانفعال',tip:'اترك الحكم للدليل، واستعمل وصفاً محدداً بدل المبالغة.',f:x=>awFind(awNorm(x),/(أعظم|رائع|رائعة|مذهل|مذهلة|عجيب|عجيبة|خطير جدا|في غاية الأهمية|لا يخفى على أحد)/g).map(h=>awSnip(awNorm(x),h.i,h.l))},
 abs:{t:'جزم بلا دليل',tip:'اجزم بقدر الدليل: «تدل النتائج على» بدل «مما لا شك فيه».',f:x=>{const y=awNorm(x);return awFind(y,/(لا شك|مما لا شك فيه|بلا ريب|قطعا|دائما|ابدا|أبدا|على الإطلاق|بلا استثناء)/g).map(h=>awSnip(y,h.i,h.l))}},
 saj:{t:'سجع متتابع',tip:'السجع في الأسلوب العلمي يجيء عفواً لا متتابعاً.',f:x=>{const S=awSents(awNorm(x)).map(s=>s.split(/\s+/).pop().replace(/[^\u0621-\u064A]/g,''));const out=[];for(let i=2;i<S.length;i++){const e=S[i].slice(-2);if(e.length===2&&S[i-1].slice(-2)===e&&S[i-2].slice(-2)===e)out.push(S[i-2]+' … '+S[i-1]+' … '+S[i])}return out}},
 nom:{t:'مصادر متراكمة',tip:'حوّل المصدر إلى فعل: «تحقّقنا» بدل «القيام بعملية التحقق».',f:x=>{const y=awNorm(x);return awFind(y,/(القيام ب\S+|إجراء عملية|بعملية|القيام بعملية|تنفيذ عملية|عملية ال\S+ ل)/g).map(h=>awSnip(y,h.i,h.l))}},
 cite:{t:'فقرة بلا إحالة',tip:'كل دعوى علمية تحتاج إحالة إلى مصدرها.',f:x=>x.split(/\n+/).filter(p=>auWords(p)>80&&!/\[\d+\]|⁽|\(\s*\d{4}|انظر|ص\s*\d|ج\s*\d|المرجع|رواه|أخرجه|المادة\s*\(?\d|مرجع سابق/.test(p)).map(p=>p.slice(0,90)+'…')},
 lenwaz:{t:'طول الموعظة',tip:'لا تُطل فتُمل؛ قسّم الموعظة الطويلة إلى مجلسين.',f:x=>{const n=auWords(x);return n>700?['نحو '+n+' كلمة']:[]}},
 duasaj:{t:'سجع في الدعاء',tip:'الدعاء تبعثه حرقة الطلب، فاجتنب السجع المتكلف فيه.',f:x=>{const y=awNorm(x),out=[];y.split(/\n+/).forEach(l=>{if(!/اللهم/.test(l))return;const E=l.split(/[،,.]+/).map(c=>c.trim().split(/\s+/).pop()||'').map(w=>w.replace(/[^\u0621-\u064A]/g,'').slice(-2)).filter(e=>e.length===2);for(let i=2;i<E.length;i++)if(E[i]===E[i-1]&&E[i]===E[i-2]){out.push(l.slice(0,90)+'…');break}});return out}},
 hadith:{t:'حديث بلا تخريج',tip:'اذكر من رواه ودرجته إن كانت عندك، أو علّمه «يحتاج تخريجاً».',f:x=>{const y=awNorm(x);return awFind(y,/(قال رسول الله|قال النبي|ﷺ|صلى الله عليه وسلم)/g).filter(h=>!/(رواه|أخرجه|متفق عليه|صححه|حسنه|في صحيح|في سنن|يحتاج تخريجا)/.test(y.slice(h.i,h.i+320))).map(h=>awSnip(y,h.i,h.l))}},
 bare:{t:'أمر مجرد مكرر',tip:'أتبع الأمر بتعليل أو مثل، فالكلام المستحسن أوقع في النفوس.',f:x=>{const H=awFind(awNorm(x),/(اتقوا الله|احذروا|عليكم ب|إياكم و)/g);return H.length>=3?['تكرر '+H.length+' مرات']:[]}},
 majaz:{t:'تراكم التشبيهات',tip:'كثرة المجاز المتعمد تكلّف يفسد الأسلوب الخطابي.',f:x=>x.split(/\n+/).filter(p=>(awNorm(p).match(/(كأن|كأنه|كأنها|مثل ال|كال)/g)||[]).length>=4).map(p=>p.slice(0,90)+'…')},
 gen:{t:'تعميم على فئة',tip:'استعمل «بعض» أو «كثير من» بدل التعميم، فالتعميم يحمل تحيزاً.',f:x=>{const y=awNorm(x);return awFind(y,/(كل|جميع)\s+(الأزواج|الزوجات|الرجال|النساء|الأمهات|الآباء|الأبناء|المراهقين|الشباب|البنات)/g).map(h=>awSnip(y,h.i,h.l))}},
 blame:{t:'لغة لوم أو وصم',tip:'صف السلوك لا الشخص: «يتأخر في الرد» بدل «مهمل».',f:x=>{const y=awNorm(x);return awFind(y,/(^|\s)(فاشل|فاشلة|أناني|انانية|أنانية|مهمل|مهملة|عديم|عديمة|تافه|تافهة)(?=\s|$|[،.])/g).map(h=>awSnip(y,h.i,h.l))}},
 terms:{t:'مصطلح بلا شرح',tip:'عرّف المصطلح بمثال من الحياة قبل التعريف العلمي.',f:x=>{const y=awNorm(x);return awFind(y,/(النرجسية|الاحتراق النفسي|التعلق القلق|التعلق التجنبي|الإسقاط|التشوهات المعرفية|الاعتمادية|الصدمة النفسية|الذكاء العاطفي|التفكير الكارثي)/g).filter(h=>!/(أي |يعني|وهو |وهي |بمعنى|:)/.test(y.slice(h.i+h.l,h.i+h.l+80))).map(h=>awSnip(y,h.i,h.l))}},
 noex:{t:'نصيحة بلا مثال',tip:'أسند الفكرة بقصة أو مثال من الحياة.',f:x=>auWords(x)>150&&!/(مثلا|مثلاً|مثال|كأن |على سبيل|حدثتني|جاءتني|حالة)/.test(awNorm(x))?['النص كله']:[]},
 steplong:{t:'خطوة طويلة',tip:'لكل خطوة فعل واحد؛ قسّم الخطوة الطويلة.',f:x=>x.split(/\n+/).filter(l=>/^\s*(\d+\s*[\.\-)]|[-•])/.test(l)&&auWords(l)>25).map(l=>l.trim().slice(0,90)+'…')},
 vague:{t:'عبارات عامة',tip:'حدّد: كم؟ متى؟ كيف بالضبط؟',f:x=>{const y=awNorm(x);return awFind(y,/(بشكل مناسب|بطريقة صحيحة|حسب الحاجة|بشكل جيد|بالشكل المطلوب|قدر الإمكان|بشكل كاف)/g).map(h=>awSnip(y,h.i,h.l))}},
 neg:{t:'تعليمات منفية',tip:'اكتب التعليمة بصيغة مثبتة: ما الذي يفعله المتدرب؟',f:x=>{const L=x.split(/\n+/).filter(l=>/^\s*(\d+\s*[\.\-)]\s*|[-•]\s*)?لا ت/.test(l));return L.length>=2?L.map(l=>l.trim().slice(0,90)):[]}},
 skillex:{t:'خطوات بلا مثال أو تمرين',tip:'ضع مثالاً محلولاً بعد الخطوات، ثم تمريناً مماثلاً.',f:x=>{const n=x.split(/\n+/).filter(l=>/^\s*(\d+\s*[\.\-)]|[-•])/.test(l)).length,y=awNorm(x),o=[];if(n>=3&&!/(مثال|مثلا)/.test(y))o.push('لا مثال محلولاً');if(n>=3&&!/(تمرين|طبق|جرب)/.test(y))o.push('لا تمرين');return o}},
 moral:{t:'وعظ مباشر',tip:'دع العبرة تظهر من المشهد، ولا تصرّح بها في آخره.',f:x=>{const y=awNorm(x);return awFind(y,/(والعبرة|والدرس المستفاد|وهكذا نتعلم|فعلينا أن|يجب علينا|ومن هنا نتعلم|الحكمة من هذه القصة)/g).map(h=>awSnip(y,h.i,h.l))}},
 nodialog:{t:'سرد بلا مشهد',tip:'حوّل التلخيص إلى مشهد: مكان، وشخص يتكلم، وفعل.',f:x=>auWords(x)>300&&!/(«|"|—|قال|قالت|سأل|سألت)/.test(x)?['النص كله تلخيص']:[]}};
function awScan(text,k){const {t,st}=awOf(k);if(!t)return null;const x=String(text||'');if(auWords(x)<20)return {t,A:[]};
 const R=[...t.r,...(t.rs?(t.rs[st.wk==='o'?'o':'s']||[]):[])];const A=[];R.forEach(id=>{const r=AW_R[id];if(!r)return;let L=[];try{L=r.f(x)||[]}catch(e){}if(L.length)A.push({id,t:r.t,tip:r.tip,n:L.length,ex:L.slice(0,2)})});return {t,A}}
function awResHTML(R){if(!R)return '<small class="muted">حدّد نوع الكتابة لهذا المشروع لتظهر تنبيهات الأسلوب.</small>';
 if(!R.A.length)return `<div class="awsk ok"><b>✓ لا تنبيهات على أسلوب «${esc(R.t.n)}»</b><small>الفحص آلي على الجهاز؛ والمراجعة الأعمق بالذكاء عند الطلب.</small></div>`;
 return R.A.map(a=>`<div class="awsk"><b>⚠️ ${esc(a.t)} <small>(${a.n})</small></b>${a.ex.map(e=>`<q>${esc(e)}</q>`).join('')}<small>${esc(a.tip)}</small></div>`).join('')}
/* بطاقة النوع في صفحة المشروع */
function awCard(pr){const {t,t2,st}=awOf(pr.k);if(!t){const g=awT(awGuess(pr));return `<div class="card awt"><div class="grct"><b>✒️ نوع الكتابة</b></div><small class="muted">لم يُحدَّد بعد${g?'. المقترح لهذا المشروع: '+esc(g.e+' '+g.n):''}. بالنوع يعرف الكوتش أسلوب مشروعك فينبّهك حين تبتعد عنه.</small><button class="btn w" style="margin-top:8px" data-act="awt_set">حدّد النوع</button></div>`}
 const sub=t.id==='essay'?(st.wk==='o'?' · موضوعية':' · ذاتية'):'',ex=[st.wp,st.ws].filter(Boolean).join(' · ');
 return `<div class="card awt"><div class="grct"><b>✒️ نوع الكتابة</b><button class="grlnk" data-act="awt_set">تعديل</button></div>
 <div class="awtc"><span>${t.e}</span><div><b>${esc(t.n+sub)}${t2?` <small>+ ${esc(t2.n)}</small>`:''}</b><small>${esc(t.sty)}</small>${ex?`<small>${esc(ex)}</small>`:''}</div></div>
 <div class="awtl"><button class="btn g sm" data-act="au_do" data-k="style">🔎 فحص الأسلوب</button><button class="btn g sm" data-act="awt_lesson" data-v="${t.id}">📘 درس «${esc(t.n)}»</button></div></div>`}
function sheetAwSet(){const pr=auCur();if(!pr)return;const st=auSt(pr.k);S.awPick=S.awPick&&S.awPick.k===pr.k?S.awPick:{k:pr.k,p:st.wt||awGuess(pr)||'',s:st.wt2||'',wk:st.wk||'s',wp:st.wp||'',ws:st.ws||''};const P=S.awPick;
 openSheet(`<div class="hd"><h2>✒️ نوع الكتابة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">«${esc(pr.p)}». النوع الأساسي يحدد التنبيهات والنصائح، والمساعد اختياري، كحقيبة تدريبية فيها قصص.</small>
 <label class="l">النوع الأساسي</label><div class="lpchips">${AW_T.map(t=>`<button type="button" class="chip ${P.p===t.id?'on':''}" data-act="awt_pick" data-r="p" data-v="${t.id}">${t.e} ${esc(t.n)}</button>`).join('')}</div>
 ${P.p?`<small class="muted">${esc((awT(P.p)||{}).sty||'')}</small>`:''}
 ${P.p==='essay'?`<label class="l">نوع المقالة</label><div class="lpchips"><button type="button" class="chip ${P.wk!=='o'?'on':''}" data-act="awt_pick" data-r="wk" data-v="s">ذاتية</button><button type="button" class="chip ${P.wk==='o'?'on':''}" data-act="awt_pick" data-r="wk" data-v="o">موضوعية</button></div>`:''}
 ${P.p==='tasl'||P.p==='acad'?`<label class="l">مقصد التأليف</label><select class="f" id="awt_wp"><option value="">لم أحدد بعد</option>${AU_PURP.map(x=>`<option ${P.wp===x?'selected':''}>${x}</option>`).join('')}</select>`:''}
 ${P.p==='tasl'?`<label class="l">حجم العمل</label><div class="lpchips">${AW_SIZE.map(x=>`<button type="button" class="chip ${P.ws===x?'on':''}" data-act="awt_pick" data-r="ws" data-v="${x}">${x}</button>`).join('')}</div><small class="muted">المختصر للاستحضار، والمتوسط نفعه عام، والمبسوط للمطالعة (حاجي خليفة).</small>`:''}
 <label class="l">النوع المساعد (اختياري)</label><div class="lpchips"><button type="button" class="chip ${!P.s?'on':''}" data-act="awt_pick" data-r="s" data-v="">بلا</button>${AW_T.filter(t=>t.id!==P.p).map(t=>`<button type="button" class="chip ${P.s===t.id?'on':''}" data-act="awt_pick" data-r="s" data-v="${t.id}">${t.e} ${esc(t.n)}</button>`).join('')}</div>
 <button class="btn w" style="margin-top:12px" data-act="awt_save" ${P.p?'':'disabled'}>✓ احفظ</button>`)}
function sheetAwScan(pr){if(!pr)return;const {t}=awOf(pr.k);if(!t){auGo(pr);sheetAwSet();return}auGo(pr);
 const D=auItems(pr).filter(i=>/المسودات/.test(i.topic||'')).sort((a,b)=>(+b.created||0)-(+a.created||0));
 openSheet(`<div class="hd"><h2>🔎 فحص الأسلوب</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">على معايير «${esc(t.n)}». الفحص على جهازك، ولا يُرسل النص إلى أي خدمة.</small>
 <label class="l">النص</label><select class="f" id="awt_dr">${D.map(i=>`<option value="${i.id}">${esc((i.title||autoTitle(i.text)).slice(0,90))}</option>`).join('')}<option value="_paste">✍️ نص ألصقه هنا</option></select>
 <textarea id="awt_px" class="f" rows="7" placeholder="الصق النص الذي تريد فحصه" style="display:${D.length?'none':'block'};margin-top:8px"></textarea>
 <button class="btn w" style="margin-top:10px" data-act="awt_go">افحص</button><div id="awt_res" class="awsl"></div>
 <button class="btn ai g w" style="margin-top:10px" data-act="au_do" data-k="review">${ic('spark')} مراجعة أعمق بالذكاء على معايير النوع</button>`)}
function sheetAwLesson(id){const t=awT(id);if(!t)return;
 openSheet(`<div class="hd"><h2>${t.e} درس «${esc(t.n)}»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="gsp">${esc(t.sty)}</p>
 <div class="card"><b>السمات</b>${t.crit.split(/[،.]\s*و?/).map(s=>s.trim()).filter(s=>s.length>3).map(s=>`<p>• ${esc(s)}</p>`).join('')}</div>
 <div class="card"><b>ما ينبّه عليه الكوتش</b>${[...t.r,...(t.rs?[...t.rs.s,...t.rs.o]:[])].map(r=>AW_R[r]).filter(Boolean).map(r=>`<p>• ${esc(r.t)}: <small class="muted">${esc(r.tip)}</small></p>`).join('')}</div>
 <div class="card"><b>نصائح موثّقة</b>${t.tips.map(x=>`<p><b>${esc(x[0])}.</b> ${esc(x[1])}<br><small class="muted">${esc(x[2])}</small></p>`).join('')}</div>
 <div class="austep"><b>تمرين</b><p>${esc(t.ex)}</p><button class="btn w augo" data-act="auc_sess" data-seed="${esc(t.ex)}">✍️ ابدأ جلسة بهذا التمرين</button></div>`)}
function sheetAwLessons(){openSheet(`<div class="hd"><h2>📘 دروس أنواع الكتابة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">سبعة أنواع اعتمدتها من كتب الصنعة العربية والغربية والأبحاث المحكّمة. لكل نوع سماته وتنبيهاته ونصائحه وتمرينه.</small>
 <div class="card aulst">${AW_T.map(t=>`<button type="button" class="aulr" data-act="awt_lesson" data-v="${t.id}"><span>${t.e}</span><b>${esc(t.n)}</b><small>${esc(t.sty.split(':')[0])}</small></button>`).join('')}</div>`)}
/* 1) البيت الواحد: أدوات المشروع في صفحة المشروع، والكوتش يدلّ إليها */
{const _cp=auCurPr;auCurPr=function(){if(AU.k){const p=auProjects().find(x=>x.k===AU.k);if(p)return p}return _cp.apply(this,arguments)}}
auToolsHTML=function(pr){const n=auTLNext(pr),td=ymd(Date.now()),T=pr?awOf(pr.k).t:null;
 return `${n?`<button type="button" class="autln ${n.d<td?'late':''}" data-act="au_open" data-k="${esc(pr.k)}"><small>🗓 المحطة القادمة · حتى ${esc(auDt(n.d))}${n.d<td?' · متأخرة':''}</small><b>${esc(n.t)}</b>${n.words?`<small><bdi dir="ltr">${n.words.toLocaleString('en-US')}</bdi> كلمة</small>`:''}</button>`:''}
 ${pr?`<button type="button" class="btn g w" style="margin-top:6px" data-act="au_open" data-k="${esc(pr.k)}">📂 افتح «${esc(pr.p)}»: الخطة والمراجعة والفحص وكل أدواته${T?` · ${T.e} ${esc(T.n)}`:''}</button>`:''}
 <button type="button" class="lnk" style="margin-top:6px" data-act="awt_lessons">📘 دروس أنواع الكتابة السبعة</button>`};
{const _v=vAuth;vAuth=function(){let h=_v.apply(this,arguments);if(!AU.k)return h;const pr=auCur();if(!pr)return h;
 const i=h.indexOf('class="austeps"');if(i>=0){const j=h.indexOf('</div></div>',i);if(j>=0)h=h.slice(0,j+12)+awCard(pr)+h.slice(j+12)}
 const busy=AU.busy?'disabled':'',b=(k,e,t,s)=>`<button class="labt" data-act="au_do" data-k="${k}" ${busy}><span>${e}</span><b>${t}</b><small>${s}</small></button>`;
 h=h.replace('<div class="labg au">','<div class="labg au">'+b('style','🔎','فحص الأسلوب','على معايير نوع مشروعك، على جهازك'));
 const g=h.indexOf('<div class="labg au">');if(g>=0){const c=h.indexOf('</div>',g+21);if(c>0)h=h.slice(0,c)+b('tl','🗓','خطة الإنجاز','محطات بمواعيد على سرعتك الفعلية')+b('stk','🆘','أنا عالق','تشخيص قصير وخطوة لعشر دقائق')+h.slice(c)}
 return h}}
{const _d=auDo;auDo=function(k){const pr=auCur();if(k==='style')return sheetAwScan(pr);if(k==='tl'){S.auTLnew=0;return sheetAuTL(pr)}if(k==='stk')return sheetAuStk();return _d.apply(this,arguments)}}
/* العدّاد الواحد: جلسات الكوتش وجلسات الرسالة في صفحة الدكتوراه */
const awPhdSess=()=>(PREFS.study&&PREFS.study.sess||[]).filter(s=>s.k==='write');
{const _ls=auLogSum;auLogSum=function(from,to){const r=_ls.apply(this,arguments);try{awPhdSess().forEach(s=>{if(s.s>=from&&s.s<to){r.m+=+s.m||0;r.n+=1}})}catch(e){}r.m=Math.round(r.m);return r}}
{const _st=auStreak;auStreak=function(){const W=auW(),D=new Set(awPhdSess().map(s=>ymd(s.s)));let c=0;for(let i=0;i<60;i++){const d=ymd(Date.now()-i*DAY),x=W.log[d];if((x&&(x.w||x.m))||D.has(d))c++;else if(i>0)break}return c}}
{const _se=auSessEnd;auSessEnd=async function(){if(!AUS)return _se.apply(this,arguments);const W=auW(),d=ymd(Date.now()),k=(($('#aus_p')||{}).value)||AUS.k,t0=AUS.t0,b=W.log[d]?{...W.log[d]}:{w:0,m:0,n:0};
 await _se.apply(this,arguments);const a=W.log[d];if(a&&a.n>b.n){W.sl=W.sl||[];W.sl.push({s:t0,m:a.m-b.m,w:a.w-b.w,k});if(W.sl.length>800)W.sl=W.sl.slice(-800);prefsSave()}}}
{const _pm=phdWeekMin;phdWeekMin=function(k,ref){let m=_pm.apply(this,arguments);if(k==='write'){try{const W=auW(),w0=sod()-((new Date().getDay()+1)%7)*DAY,P=auProjects().filter(p=>/الدكتوراه/.test(p.p)).map(p=>p.k);(W.sl||[]).forEach(s=>{if(s.s>=w0&&P.includes(s.k))m+=+s.m||0})}catch(e){}}return Math.round(m)}}
{const _c=auCoachCard;auCoachCard=function(){let h=_c.apply(this,arguments);try{const w0=auWk0(),wk=auLogSum(w0,w0+7*DAY);
 h=h.replace(/ كلمة هذا الأسبوع"/,` كلمة · ${wk.m} دقيقة هذا الأسبوع"`).replace('<div class="auwk">','<div class="auwk auwk4">').replace('<div><small>جلسات</small>',`<div><small>دقائق</small><b>${wk.m}</b></div><div><small>جلسات</small>`)
  .replace('<button class="btn w augo" data-act="auc_sess">','<small class="muted awun">عدّاد واحد يجمع جلسات الكوتش وجلسات الرسالة في صفحة الدكتوراه.</small><button class="btn w augo" data-act="auc_sess">')}catch(e){}return h}}
/* النصيحة اليومية بحسب نوع المشروع الحالي، وسياق الكوتش */
{const _dl=auDaily;auDaily=function(){const D=_dl.apply(this,arguments);try{const pr=auCurPr(),t=pr&&awOf(pr.k).t,n=auDOY();if(t&&n%3!==0)D.tip=t.tips[n%t.tips.length]}catch(e){}return D}}
{const _cx=auCtx;auCtx=function(){const c=_cx.apply(this,arguments);try{const P=auProjects();(c.projects||[]).forEach(x=>{const p=P.find(y=>y.p===x.p);const t=p&&awOf(p.k).t;if(t)x.wtype=t.n})}catch(e){}return c}}
/* مراجعة الذكاء ومسودته تُرسلان معايير النوع */
{const _ai=ai;ai=function(mode,p){try{if(mode==='auth'&&p&&!p.wtype&&p.name){const pr=auProjects().find(x=>x.p===p.name&&(!p.shelf||x.sh===p.shelf))||auProjects().find(x=>x.p===p.name);const o=pr&&awOf(pr.k);if(o&&o.t){p=Object.assign({},p,{wtype:o.t.n+(o.t.id==='essay'?(o.st.wk==='o'?' (موضوعية)':' (ذاتية)'):''),wcrit:o.t.crit,wtype2:o.t2?o.t2.n:''})}}}catch(e){}return _ai.call(this,mode,p,...[].slice.call(arguments,2))}}
/* تنبيهات الأسلوب أثناء جلسة الكتابة */
function awSessScan(){const x=$('#aus_x'),box=$('#aus_sty');if(!x||!box)return;const k=(($('#aus_p')||{}).value)||(AUS&&AUS.k);if(!k){box.innerHTML='';return}const R=awScan(x.value,k);
 if(!R){box.innerHTML='<small class="muted">حدّد نوع الكتابة للمشروع لتظهر تنبيهات الأسلوب أثناء الكتابة.</small>';return}
 if(auWords(x.value)<20){box.innerHTML=`<small class="muted">${R.t.e} تنبيهات «${esc(R.t.n)}» تظهر بعد أول عشرين كلمة.</small>`;return}
 box.innerHTML=R.A.length?`<details class="awsd"><summary>⚠️ ${R.A.length} ${R.A.length===1?'تنبيه':R.A.length===2?'تنبيهان':'تنبيهات'} على أسلوب «${esc(R.t.n)}»</summary>${awResHTML(R)}</details>`:`<small class="muted">✓ أسلوبك على معايير «${esc(R.t.n)}» حتى الآن.</small>`}
{const _so=auSessOpen;auSessOpen=function(){const r=_so.apply(this,arguments);try{const x=$('#aus_x');if(x&&!$('#aus_sty')){x.insertAdjacentHTML('afterend','<div id="aus_sty" class="awsl"></div>');let tm=0;x.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(awSessScan,700)});const p=$('#aus_p');if(p)p.addEventListener('change',awSessScan);awSessScan()}}catch(e){}return r}}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='awt_dr'){const x=$('#awt_px');if(x)x.style.display=e.target.value==='_paste'?'block':'none'}});
Object.assign(A,{
 awt_set:()=>{S.awPick=null;sheetAwSet()},
 awt_pick:d=>{const P=S.awPick;if(!P)return;const wp=$('#awt_wp');if(wp)P.wp=wp.value;if(d.r==='p'){P.p=d.v;if(P.s===d.v)P.s=''}else P[d.r]=d.v;sheetAwSet()},
 awt_save:async()=>{const pr=auCur(),P=S.awPick;if(!pr||!P||!P.p)return;const st=auSt(pr.k),wp=$('#awt_wp');st.wt=P.p;st.wt2=P.s||'';st.wk=P.p==='essay'?P.wk:'';st.wp=wp?wp.value:(P.p==='tasl'||P.p==='acad'?P.wp:'');st.ws=P.p==='tasl'?P.ws:'';
  S.awPick=null;await prefsSave();closeSheet();render();toast('✓ نوع الكتابة: '+awT(st.wt).n)},
 awt_go:()=>{const pr=auCur();if(!pr)return;const v=($('#awt_dr')||{}).value,it=v&&v!=='_paste'?S.items.find(i=>i.id===v):null,x=it?it.text:(($('#awt_px')||{}).value||'');const box=$('#awt_res');if(!box)return;
  if(auWords(x)<20){box.innerHTML='<small class="muted">النص قصير، أضف عشرين كلمة على الأقل.</small>';return}box.innerHTML=awResHTML(awScan(x,pr.k))},
 awt_lesson:d=>sheetAwLesson(d.v),
 awt_lessons:()=>sheetAwLessons()});
