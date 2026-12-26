/* ---------- التدوين السريع والأرشفة الذكية ---------- */
const QN_NB='الأفكار السريعة';const FU_NB='أفكار للمتابعة';
const isQuick=i=>i&&i.source_app==='quick';
let QSUG=(()=>{try{return JSON.parse(localStorage.getItem('qsug')||'{}')}catch(e){return {}}})();
const qsSave=()=>{try{localStorage.setItem('qsug',JSON.stringify(QSUG))}catch(e){}};
const shelfList=()=>SHELVES.map(d=>({n:d.n,nb:[...new Set([...d.nb,...S.items.filter(i=>i.field===d.n).map(i=>i.notebook).filter(Boolean)])].filter(n=>n!==QN_NB)}));
/* ---------- دستور التصنيف: تعريف كل مكتبة ورف وحدوده (قابل للتعديل من الإعدادات) ---------- */
const CLS_DEF={
'الشريعة الإسلامية':{_:'العلوم الشرعية: القرآن والسنة والفقه والعقيدة وأقوال السلف.',
 'التفسير والتدبر':['آية أو آيات مع تفسيرها أو تدبرها أو وقفات عندها.','الآية المستشهد بها في شأن أسري ← الأسرة › الإشراقات الأسرية في القرآن والسنة. الدعاء القرآني ← الأدعية والأذكار.'],
 'الحديث النبوي':['نص حديث نبوي أو شرحه أو قصة من السنة.','قول صحابي أو تابعي ← آثار الصحابة والسلف. الحديث في شأن أسري ← الأسرة › الإشراقات الأسرية في القرآن والسنة.'],
 'آثار الصحابة والسلف':['أقوال الصحابة والتابعين وأئمة العلماء المتقدمين ومواقفهم، منسوبة إليهم.','قول معاصر أو حكمة بلا قائل سلفي ← الآداب والرقائق › الحِكم والأمثال. موعظة قلبية بلا نسبة ← الزهد والرقائق. القول في شأن أسري ← الأسرة › الإشراقات الأسرية في القرآن والسنة › آثار وأقوال السلف في الأسرة.'],
 'الفقه وأصوله':['الأحكام الفقهية والقواعد الفقهية والأصولية والمقاصد.','حكم الأحوال الشخصية في القانون والقضاء الإماراتي ← القانون › الأحوال الشخصية. فتوى لسائل محدد ← الفتاوى.'],
 'الفتاوى':['سؤال وجوابه من مفتٍ أو عالم.',''],
 'العقيدة والتوحيد':['الإيمان والتوحيد والغيبيات والقدر والعين والسحر والمس.',''],
 'الأديان والتيارات الفكرية':['الأديان الأخرى والفرق والتيارات المعاصرة (الإلحاد، النسوية، الليبرالية، قانون الجذب) من منظور شرعي.','النقاش الفلسفي المجرد ← الفلسفة والفكر.'],
 'الأدعية والأذكار':['الأدعية والأذكار وفضلها وآدابها.',''],
 'المصطلحات والمفاهيم':['تعريف مصطلح شرعي أو الفرق بين مصطلحين شرعيين.','']},
'الآداب والرقائق والحكمة':{_:'الأخلاق والسلوك ومواعظ القلب والحكمة والأدب.',
 'الحِكم والأمثال':['قول مأثور قصير منسوب إلى قائل معروف، أو مثل متداول، أو حكمة مشهورة متناقلة.','خاطرة كتبها يحيى بنفسه ← مكتبتي الخاصة أو صندوق الأفكار. كلام طويل يشرح خُلقاً ← الآداب والفضائل. قول سلفي موثق ← الشريعة › آثار الصحابة والسلف. لا تُوضع جملة هنا لمجرد أنها موجزة.'],
 'الآداب والفضائل':['الأخلاق والفضائل والسلوك ومعاملة الناس (القناعة، الحلم، الكرم، الصدق).','العلاقة مع الله ومواعظ القلب ← الزهد والرقائق.'],
 'مكارم الأخلاق':['مثل «الآداب والفضائل»؛ يُفضَّل الوضع في «الآداب والفضائل».',''],
 'الزهد والرقائق':['مواعظ القلب والعلاقة مع الله والدنيا والآخرة والموت.',''],
 'الشعر والأدب':['أبيات شعرية وقصائد (فصحى ونبطية) ونصوص أدبية.',''],
 'المصطلحات والمفاهيم':['تعريف خُلق أو فضيلة أو الفرق بين خُلقين.','']},
'الأسرة':{_:'الحياة الزوجية والأسرية والتربية والتوجيه الأسري من منظور إرشادي تطبيقي.',
 'الإرشاد الزواجي والعلاقات':['العلاقة بين الزوجين: التواصل، والخلافات وحلها، والمودة، والحقوق في سياق إرشادي.','ما يُنقل عن جوتمان ← مبادئ جوتمان. الحكم القانوني ← القانون › الأحوال الشخصية.'],
 'مبادئ جوتمان':['كل ما يُنقل عن جون وجولي جوتمان ونظريتهما وأبحاثهما.',''],
 'تربية الأبناء':['تربية الأطفال والمراهقين والعلاقة الوالدية وأساليبها.','نظريات النمو النفسي ← علم النفس › علم نفس النمو.'],
 'قضايا الأسرة والمجتمع':['قضايا الرجل والمرأة والفروق بينهما، والأسرة الممتدة، والظواهر الأسرية العامة.','أرقام ونتائج دراسات ← علم الاجتماع › دراسات وإحصائيات.'],
 'الإشراقات الأسرية في القرآن والسنة':['آية قرآنية أو حديث نبوي أو أثر وقول عن الصحابة والسلف في سياق أسري (الزواج، والزوجين، والأبناء، والوالدين، والبيت) مع تأمل أسري فيه. مجلداته: إشراقات قرآنية، وإشراقات نبوية، وآثار وأقوال السلف في الأسرة.','الحديث النبوي أو قول السلف في غير شأن الأسرة ← الشريعة الإسلامية › الحديث النبوي، أو آثار الصحابة والسلف.'],
 'التوجيه الأسري':['عمل لجان التوجيه الأسري في المحاكم: إجراءاته، وحالاته، وإشكالاته العملية، ومهارات الموجه.','النص القانوني المجرد ← القانون.'],
 'الأسرة':['رف عام قديم؛ لا يُصنَّف إليه، واختر رفاً محدداً.',''],
 'المصطلحات والمفاهيم':['تعريف مفهوم أسري أو تربوي أو الفرق بين مفهومين.','']},
'القانون':{_:'القانون والقضاء، بأولوية للقانون الإماراتي.',
 'المدخل لدراسة القانون':['القاعدة القانونية وخصائصها ومصادرها وتفسيرها وتاريخ القانون.',''],
 'المرافعات المدنية':['الدعوى والاختصاص والخصومة والطعون والإجراءات القضائية.',''],
 'التنفيذ':['السند التنفيذي وإشكالات التنفيذ وإجراءاته.',''],
 'الأحوال الشخصية':['الزواج والطلاق والعدة والحضانة والنفقة في القانون والقضاء.',''],
 'الإثبات':['وسائل الإثبات وقواعده وحجيته.',''],
 'القانون المدني':['العقود والالتزامات والمسؤولية المدنية.',''],
 'القانون العام والجنائي':['القانون الإداري والدستوري والجنائي.',''],
 'الوساطة والصلح':['الوساطة الأسرية والصلح القضائي والحلول البديلة للنزاعات.',''],
 'الصياغة والمهارات القانونية':['الكتابة القانونية والمذكرات وقراءة القضايا ومهارات المحامي والقاضي.',''],
 'أحكام قضائية مختارة':['نص حكم قضائي أو مبدأ قضائي مع رقمه وجهته.',''],
 'فوائد قانونية عامة':['ثقافة قانونية لا تنتمي إلى فرع محدد.','إن ناسب فرع محدد فضعه فيه.'],
 'المصطلحات والمفاهيم':['تعريف مصطلح قانوني أو الفرق بين مصطلحين قانونيين.','']},
'علم النفس':{_:'علم النفس نظرياً وتطبيقياً.',
 'علم النفس العام':['النظريات والمفاهيم الأساسية: الشخصية، والذات، والدوافع، والانفعالات، والسلوك، والتعلم، وأوراق العمل العامة.',''],
 'الإرشاد والعلاج النفسي':['مدارس العلاج النفسي وتقنياته وأدوات الجلسات والتمارين العلاجية.','العلاج الواقعي ونظرية الاختيار ← رفها الخاص.'],
 'العلاج الواقعي ونظرية الاختيار':['ويليام جلاسر، والحاجات الخمس، ونظرية الاختيار، والعلاج الواقعي.',''],
 'الصحة النفسية':['الاضطرابات النفسية (القلق، الاكتئاب) والوقاية منها والرفاه النفسي.',''],
 'علم نفس النمو':['مراحل النمو عبر العمر وخصائص كل مرحلة.',''],
 'المصطلحات والمفاهيم':['تعريف مصطلح نفسي أو الفرق بين مصطلحين نفسيين.','']},
'علم الاجتماع':{_:'المجتمع ونظرياته وظواهره وإحصاءاته.',
 'علم الاجتماع العام':['النظريات والمدارس والمفاهيم الاجتماعية.',''],
 'الظواهر الاجتماعية':['تحليل ظاهرة اجتماعية محددة.',''],
 'دراسات وإحصائيات':['أرقام ونتائج دراسات وإحصاءات (الطلاق، الزواج، العزوف…).',''],
 'المصطلحات والمفاهيم':['تعريف مصطلح اجتماعي أو الفرق بين مصطلحين.','']},
'التنمية البشرية':{_:'تطوير الذات والمهارات العملية والقيادة والتدريب.',
 'تطوير الذات':['العادات والأهداف والتحفيز وإدارة الذات والوقت.',''],
 'مهارات الحياة':['مهارات عملية: التواصل، والإقناع، والقراءة، والاحتواء، والتفاوض.',''],
 'تمارين وتطبيقات':['تمرين أو أداة تطبيقية قابلة للتنفيذ (جدول، تقنية، خطوات).','التمرين العلاجي النفسي ← علم النفس › الإرشاد والعلاج النفسي.'],
 'القيادة والتخطيط':['التخطيط والإدارة والقيادة وأدواتها (سوات، الأهداف).',''],
 'التدريب والكوتشنج':['تصميم البرامج التدريبية والكوتشنج وأسئلته وأدواته.',''],
 'المصطلحات والمفاهيم':['تعريف مصطلح في التنمية والتدريب أو الفرق بين مصطلحين.','']},
'الفلسفة والفكر':{_:'الفلسفة ونظرية المعرفة والتفكير والقضايا الفكرية.',
 'الفلسفة':['الفلاسفة والمذاهب والأسئلة الفلسفية.',''],
 'الفكر والإصلاح':['القضايا الفكرية المعاصرة والإصلاح والمفكرون.',''],
 'الإعصار الفكري':['تاريخ الأفكار الكبرى والتحولات الفكرية (النهضة، الثورات العلمية).',''],
 'المعرفة والتفكير':['نظرية المعرفة والتفكير الناقد ومهارات التعلم والتحصيل.','مناهج البحث العلمي ← البحث العلمي ومناهجه.'],
 'المصطلحات والمفاهيم':['تعريف مصطلح فلسفي أو فكري أو الفرق بين مصطلحين.','']},
'اللغة والبلاغة':{_:'العربية: المفردات والنحو والبلاغة.',
 'المعاجم والفروق اللغوية':['معاني المفردات والفروق بين الألفاظ؛ وهو رف المصطلحات اللغوية.',''],
 'النحو والصرف':['قواعد النحو والصرف والإملاء.',''],
 'البلاغة':['البلاغة والعروض.','']},
'التاريخ والسير والأعلام':{_:'التاريخ وتراجم الأعلام.',
 'تراجم الأعلام والشخصيات':['ترجمة شخصية: سيرتها وأعمالها.',''],
 'السيرة النبوية':['أحداث السيرة النبوية ودروسها.',''],
 'المصطلحات والمفاهيم':['تعريف مصطلح تاريخي.','']},
'الاقتصاد وإدارة الأعمال':{_:'الاقتصاد والمال والإدارة وريادة الأعمال.',
 'الإدارة':['الإدارة والتنظيم والاتصال المؤسسي.',''],'الاقتصاد والمال':['الاقتصاد والمال والعمل.',''],'ريادة الأعمال':['المشاريع وريادة الأعمال.',''],'المصطلحات والمفاهيم':['تعريف مصطلح اقتصادي أو إداري.','']},
'البحث العلمي ومناهجه':{_:'مناهج البحث العلمي وأدواته وكتابة الرسائل.',
 'أسس البحث العلمي':['المنهج العلمي وأهداف العلم والفجوات البحثية والمشكلة والفرضيات.',''],
 'مناهج البحث الشرعي والقانوني':['مناهج البحث في الشريعة والقانون وقراءة المتون والنصوص.',''],
 'مناهج البحث النفسي والاجتماعي':['المناهج الكمية والكيفية في العلوم الإنسانية.',''],
 'الإحصاء وتحليل البيانات':['الإحصاء وأدواته وتحليل البيانات.',''],
 'كتابة الرسائل والأبحاث':['بناء الرسالة وفصولها والصياغة الأكاديمية.',''],
 'التوثيق والإحالات':['التوثيق والحواشي وأساليب الإحالة.',''],
 'التحكيم والنشر':['التحكيم والنشر في المجلات والمناقشة.',''],
 'المهارات والأدوات البحثية':['دورات البحث، وأدوات البحث والذكاء الاصطناعي فيه، وعادات الباحث.',''],
 'المصطلحات والمفاهيم':['تعريف مصطلح منهجي.','']},
'المعارف العامة':{_:'معارف متنوعة لا تخص تخصصاً بعينه.',
 'ثقافة عامة':['معلومات متنوعة لا تنتمي إلى تخصص من تخصصات المكتبة.','إن ناسبت مكتبة متخصصة فضعها فيها.'],
 'الذكاء الاصطناعي':['أدوات الذكاء الاصطناعي وأوامره (البرومبتات) وأخباره.',''],
 'مقالات مفيدة':['مقالة كاملة منقولة في موضوع عام.','مقالة في تخصص معين ← مكتبة ذلك التخصص.'],
 'المصطلحات والمفاهيم':['مصطلح عام لا يخص تخصصاً.','']},
'صناعة العطور':{_:'العطور ومشروع موشكا.',
 'موشكا للعطور':['منتجات موشكا وأسماؤها وتسويقها وطرق استعمالها.',''],'المواد والتركيبات':['مكونات العطور وتركيباتها وطرق صناعتها.',''],'مدونة موشكا':['مقالات مدونة موشكا.',''],'المصطلحات والمفاهيم':['تعريف مصطلح عطري.','']},
'صندوق الأفكار':{_:'ما كتبه يحيى بنفسه من أفكار وطلبات وأسئلة لم تكتمل بعد.',
 'الأفكار السريعة':['محطة مؤقتة للملاحظات قبل أرشفتها؛ لا يُصنَّف إليها.',''],
 'أفكار جديدة':['أفكار يحيى وخواطره وتأملاته الشخصية الخام.','الخاطرة المكتملة المنشورة ← مكتبتي الخاصة › كتاباتي ومقالاتي.'],
 'أفكار للمتابعة':['أفكار ومهام تحتاج متابعة أو تنفيذاً، ومنها تطوير التطبيق (مجلد «تطوير التطبيق»).',''],
 'تساؤلات':['أسئلة وإشكالات علمية يريد بحثها.',''],
 'خزنة الأفكار الإبداعية':['أفكار مشاريع وورش وبرامج ومنتجات وتطبيقات.','فكرة كتاب أو بحث ← مداد التأليف.'],
 'للفرز':['ما لم يتضح مكانه بعد.','']},
'مكتبتي الخاصة':{_:'إنتاج يحيى المكتمل: كتاباته وملخصاته ومشاركاته.',
 'كتاباتي ومقالاتي':['مقالات يحيى وخواطره المكتملة ومنشوراته.',''],'مجتمعاتي ومبادراتي':['مشاركاته في المجتمعات والمبادرات.',''],'الملخصات':['ملخصات يحيى لكتب ودورات وبرامج.',''],
 'الهوية والرؤية والمنهج':['هويته الشخصية ورؤيته ومنهجه.',''],'منشوراتي في إنستغرام':['منشوراته في إنستغرام.',''],'أرشيف المنشورات':['ما نُشر من دفعات الأسبوع، يُحفظ تلقائياً؛ لا يُصنَّف إليه.',''],'روابط وبرامج':['روابط وبرامج وتطبيقات.',''],
 'مؤلفاتي وأبحاثي':['مؤلفاته وأبحاثه المنجزة.','مشروع كتاب قيد التأليف ← مداد التأليف.'],'تغريداتي':['تغريداته.',''],'برنامج البيت السعيد':['مواد برنامج البيت السعيد الإذاعي.',''],
 'مقالاتي في سبستيك':['مقالاته في سبستيك.',''],'الكتب والرغبات المعرفية':['كتب ودورات يرغب فيها.','']},
'مداد التأليف':{_:'مشروعات كتب يحيى وبحوثه قيد التأليف؛ لا تُصنَّف إليها إلا مادة تخص مشروعاً بعينه، والمجلد الفرعي هو اسم المشروع.'},
'قائمة الكتب':{_:'بطاقات الكتب الورقية عند يحيى بحسب الناشر؛ لا تُصنَّف إليها الفوائد.'}};
/* ---------- محرك التصنيف: الدستور + النظائر + ميزان الثقة + سجل النقل ---------- */
const nbList=f=>[...new Set([...((SHELVES.find(d=>d.n===f)||{}).nb||[]),...S.items.filter(i=>i.field===f).map(i=>i.notebook).filter(Boolean)])];
const clsScope=(f,nb)=>{const o=((PREFS.cls||{})[f]||{})[nb];return o||((CLS_DEF[f]||{})[nb])||null};
const clsLibDesc=f=>((PREFS.cls||{})[f]||{})._||(CLS_DEF[f]||{})._||'';
function clsConst(){return SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>{const L=nbList(d.n).filter(n=>!(d.n==='صندوق الأفكار'&&n===QN_NB));
 return `## ${d.n}${clsLibDesc(d.n)?' — '+clsLibDesc(d.n):''}\n`+L.map(n=>{const s=clsScope(d.n,n);return `- ${n}${s&&s[0]?': '+s[0]:''}${s&&s[1]?' | لا يدخل فيه: '+s[1]:''}`}).join('\n')}).join('\n')}
const nbPool=()=>S.items.filter(i=>!isVault(i)&&!isQuick(i)&&i.notebook&&i.field!==AUTH_LIB&&!(i.field==='صندوق الأفكار'&&['للفرز','الأفكار السريعة','أفكار للفرز'].includes(i.notebook)));
async function clsNeighbors(i,n){const P=nbPool().filter(x=>x.id!==i.id);let L=[];
 try{if(await embProbe()){await embLoad();let v=vecOf(i.id);if(!v){const e=b2i((await embCall([embText(i)],'document'))[0]);let q=0;for(let k=0;k<e.length;k++)q+=e[k]*e[k];v={v:e,n:Math.sqrt(q)||1}}
  L=P.map(x=>{const o=vecOf(x.id);if(!o)return null;let d=0;for(let k=0;k<v.v.length;k++)d+=v.v[k]*o.v[k];return {x,s:d/(v.n*o.n)}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,n).map(y=>y.x)}}catch(e){console.warn('nb',e)}
 if(!L.length)L=kwRank(itxt(i).slice(0,500),P).slice(0,n);
 return L.map(x=>({t:String(x.title||autoTitle(x.text)).slice(0,90),f:x.field,nb:x.notebook,tp:String(x.topic||'').split('>')[0].trim()}))}
const clsOk=(f,n)=>f&&f!==VAULT_LIB&&SHELVES.some(d=>d.n===f)&&(!n||nbList(f).includes(n));
async function clsDecide(i){const r=clsRule(i.text);if(r)return Object.assign({conf:'high',alts:[]},r);if(!S.aiOn)return null;
 const nb=await clsNeighbors(i,8);
 const j=parseJSON(await ai('classify2',{cons:clsConst(),text:(i.title&&!String(i.text).trim().startsWith(String(i.title).slice(0,15))?i.title+'\n':'')+String(i.text).slice(0,3000),nb,ex:clsEx(),topics:topics().slice(0,80)}));
 if(!j||!j.field)return null;let conf=['high','mid','low'].includes(j.conf)?j.conf:'mid';
 if(!clsOk(j.field,j.notebook))conf='low';
 const alts=(j.alts||[]).filter(a=>a&&clsOk(a.field,a.notebook)&&!(a.field===j.field&&(a.notebook||'')===(j.notebook||''))).slice(0,2).map(a=>({field:a.field,notebook:a.notebook||'',topic:a.topic||'',why:a.why||''}));
 const cnt={};nb.forEach(x=>{const k=x.f+'|'+x.nb;cnt[k]=(cnt[k]||0)+1});const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
 if(conf==='high'&&top&&top[1]>=5&&!cnt[j.field+'|'+(j.notebook||'')]){conf='mid';const [f,n]=top[0].split('|');if(!alts.some(a=>a.field===f&&a.notebook===n))alts.unshift({field:f,notebook:n,topic:'',why:'هنا وُضعت أغلب الفوائد المشابهة لها'})}
 return {field:j.field,notebook:j.notebook||'',topic:j.topic||'',conf,why:j.why||'',alts:alts.slice(0,2),src:'ai',type:j.type||''}}
const confTag=s=>!s?'':s.src==='manual'?'✋':s.conf==='high'||s.src==='rule'?'':'<span class="cfw">⚠️ يحتاج قرارك</span>';
function logMove(i,from,to,why){PREFS.mvLog=(PREFS.mvLog||[]).concat([{id:i.id,t:String(i.title||autoTitle(i.text)).slice(0,80),from,to,why:why||'',at:Date.now()}]).slice(-400)}
const locStr=o=>o?`${o.f||o.field||''}${(o.nb||o.notebook)?' › '+(o.nb||o.notebook):''}${(o.tp||o.topic)?' › '+(o.tp||o.topic):''}`:'';
function moveItem(i,to,why){const from={f:i.field,nb:i.notebook||'',tp:i.topic||''};if(/يدوي|باختيارك|إرجاع|اعتماد/.test(why||''))pendClr(i,'cls');i.field=to.field;i.notebook=to.notebook||'';if(to.topic!=null)i.topic=to.topic||'';logMove(i,from,{f:i.field,nb:i.notebook,tp:i.topic},why)}
const altChips=(s,act,id)=>{const L=[s].concat(s.alts||[]).filter(x=>x&&x.field);return `<div class="cchips">${L.map((a,k)=>`<button class="cchip ${k?'':'on'}" data-act="${act}" data-id="${id}" data-f="${esc(a.field)}" data-n="${esc(a.notebook||'')}" data-t="${esc(a.topic||'')}"><b>${libE(a.field)} ${esc(a.field)}${a.notebook?' › '+esc(a.notebook):''}${a.topic?' › '+esc(a.topic):''}</b>${(k?a.why:s.why)?`<small>${esc(k?a.why:s.why)}</small>`:''}</button>`).join('')}</div>`};

/* سجل النقل */
function sheetMoves(q){const L=(PREFS.mvLog||[]).slice().reverse().filter(m=>!q||nrm(m.t+' '+locStr(m.from)+' '+locStr(m.to)).includes(nrm(q))).slice(0,120);
 openSheet(`<div class="hd"><h2>🧭 سجل النقل</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">كل فائدة نُقلت: من أين، وإلى أين، ومتى، ولماذا. «إرجاع» يعيدها إلى مكانها السابق.</p>
 <div class="row" style="gap:8px;margin-bottom:8px"><input class="f" id="mv_q" placeholder="أين ذهبت فائدتي؟ ابحث بالعنوان أو الرف" value="${esc(q||'')}" style="flex:1"><button class="btn s" data-act="mv_find">بحث</button></div>
 ${L.length?`<div class="card" style="padding:4px 14px">${L.map(m=>{const i=S.items.find(x=>x.id===m.id);const here=i&&i.field===(m.to.f)&&(i.notebook||'')===(m.to.nb||'');
  return `<div class="srow"><div class="stx" ${i?`data-act="open" data-id="${i.id}"`:''}><b>${esc(m.t)}</b><small>${esc(locStr(m.from)||'—')} ← ${esc(locStr(m.to))}<br>${new Date(m.at).toLocaleString('ar',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}${m.why?' · '+esc(m.why):''}${i&&!here?' · نُقلت بعدها':''}${i?'':' · حُذفت'}</small></div>${i&&here&&m.from&&m.from.f?`<button class="btn g" style="flex:none;padding:6px 10px;font-size:13px" data-act="mv_undo" data-at="${m.at}" data-id="${m.id}">إرجاع</button>`:''}</div>`}).join('')}</div>`:'<div class="muted">لا شيء في السجل بعد.</div>'}`)}

/* محرر الدستور */
function sheetCons(f){if(!f){openSheet(`<div class="hd"><h2>📜 دستور التصنيف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 10px;line-height:1.9">لكل مكتبة وصف، ولكل رف: ما يدخل فيه، وما لا يدخل فيه وأين يذهب. يقرؤه الذكاء في كل قرار تصنيف، وأي تعديل منك يسري فوراً.</p>
 <div class="setlist">${SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>{const L=nbList(d.n);const n=L.filter(x=>{const s=clsScope(d.n,x);return s&&s[0]}).length;return `<button class="setrow" data-act="cons_lib" data-f="${esc(d.n)}"><span class="sei">${libE(d.n)}</span><span class="set"><b>${esc(d.n)}</b><small>${n} من ${L.length} رفاً معرّفة${(PREFS.cls||{})[d.n]?' · فيه تعديلاتك':''}</small></span><span class="sech">${ic('chev')}</span></button>`}).join('')}</div>`);return}
 const L=nbList(f);openSheet(`<div class="hd"><h2>${libE(f)} ${esc(f)}</h2><button class="ib" data-act="cons_lib" data-f="">${ic('chev')}</button></div>
 <label class="l" style="margin-top:0">وصف المكتبة</label><textarea class="f" id="cs__" rows="2">${esc(clsLibDesc(f))}</textarea>
 ${L.map((n,k)=>{const s=clsScope(f,n)||['',''];return `<div class="card" style="margin-top:10px"><b>${shelfIc(f,n)} ${esc(n)}</b><label class="l">يدخل فيه</label><textarea class="f" id="cs_${k}a" rows="2">${esc(s[0]||'')}</textarea><label class="l">لا يدخل فيه (وأين يذهب)</label><textarea class="f" id="cs_${k}b" rows="2">${esc(s[1]||'')}</textarea></div>`}).join('')}
 <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn w" data-act="cons_save" data-f="${esc(f)}">${ic('check')} حفظ</button>${(PREFS.cls||{})[f]?`<button class="btn g" data-act="cons_reset" data-f="${esc(f)}">استعادة الصياغة الأصلية</button>`:''}</div>`)}

/* مراجعة الاتساق بالمعنى */
const AUD={L:null,busy:false};
async function audRun(){if(AUD.busy)return;AUD.busy=true;sheetAud();try{if(!(await embProbe()))throw new Error('البحث بالمعنى غير مفعّل');await embLoad();const miss=embMissing();if(miss.length)await embBuild((a,b)=>{const el=$('#aud_st');if(el)el.textContent='يجهّز بصمات المعنى '+a+' / '+b});
 const skipF=new Set([VAULT_LIB,'صندوق الأفكار','مكتبتي الخاصة',AUTH_LIB,'قائمة الكتب']);const P=nbPool().filter(i=>!skipF.has(i.field)&&i.notebook!=='المصطلحات والمفاهيم'&&vecOf(i.id));
 const C={};P.forEach(i=>{const k=i.field+'|'+i.notebook;const o=vecOf(i.id);const c=C[k]=C[k]||{s:new Float32Array(o.v.length),n:0};for(let j=0;j<o.v.length;j++)c.s[j]+=o.v[j]/o.n;c.n++});
 const keys=Object.keys(C).filter(k=>C[k].n>=4);keys.forEach(k=>{const c=C[k];let q=0;for(let j=0;j<c.s.length;j++)q+=c.s[j]*c.s[j];c.q=Math.sqrt(q)||1});
 const ok=new Set(PREFS.audOk||[]);const out=[];
 P.forEach(i=>{if(ok.has(i.id))return;const own=i.field+'|'+i.notebook;if(!C[own]||C[own].n<4)return;const o=vecOf(i.id);const sim=k=>{const c=C[k];let d=0;for(let j=0;j<o.v.length;j++)d+=o.v[j]*c.s[j];return d/(o.n*c.q)};
  const so=sim(own);let bk='',bs=-1;keys.forEach(k=>{if(k===own)return;const s=sim(k);if(s>bs){bs=s;bk=k}});if(bk&&bs-so>0.05)out.push({i,own,bk,m:bs-so})});
 AUD.L=out.sort((a,b)=>b.m-a.m).slice(0,80)}catch(e){toast('تعذّرت المراجعة: '+e.message);AUD.L=null}AUD.busy=false;sheetAud()}
function sheetAud(){const L=(AUD.L||[]).filter(x=>S.items.includes(x.i)&&x.i.field+'|'+x.i.notebook===x.own);
 openSheet(`<div class="hd"><h2>🔍 مراجعة الاتساق</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px;line-height:1.9">تقارن معنى كل فائدة بمعنى رفها وبمعنى الرفوف الأخرى، وتعرض التي تبدو أقرب إلى رف آخر. لا يُنقل شيء إلا بقرارك، وكل قرار يتعلم منه التصنيف. (تُستثنى المصطلحات وصندوق الأفكار ومكتبتي الخاصة ومداد التأليف.)</p>
 ${AUD.busy?`<div class="labp"><span id="aud_st">يحلل المكتبة…</span><i class="ind"></i></div>`:AUD.L===null?`<button class="btn ai w" style="width:100%" data-act="aud_run">${ic('spark')} ابدأ المراجعة (بلا كلفة ذكاء)</button>`:
 L.length?`<div class="muted" style="font-size:13px;margin-bottom:6px">${L.length} فائدة مشكوك في مكانها، الأوضح أولاً</div>${L.slice(0,40).map(x=>{const [f,n]=x.bk.split('|');return `<div class="card" style="padding:10px 14px"><div class="stx" style="display:flex;flex-direction:column;gap:2px" data-act="open" data-id="${x.i.id}"><b>${esc(x.i.title||autoTitle(x.i.text))}</b><small>${esc(String(x.i.text).slice(0,120))}</small></div>
  <div class="cchips"><button class="cchip on" data-act="aud_keep" data-id="${x.i.id}"><b>إبقاؤها في ${esc(x.i.notebook)}</b><small>${esc(x.i.field)}</small></button><button class="cchip" data-act="aud_move" data-id="${x.i.id}" data-f="${esc(f)}" data-n="${esc(n)}"><b>نقلها إلى ${esc(n)}</b><small>${esc(f)}</small></button><button class="cchip" data-act="aud_other" data-id="${x.i.id}"><b>مكان آخر…</b></button></div></div>`}).join('')}`:'<div class="card">لا فوائد مشكوك في مكانها الآن ✓</div>'}`)}
const DEV_RE=/(كلود|claude|التطبيق|البرنامج|الاستي?ديو|الإعدادات|الاعدادات|الواجهة|الشريط السفلي|الصفحة الرئيسية|زر |خاصية|الأرشفة|الارشفة|التصنيف التلقائي|معين المعرفة|المكتبة الرقمية|الرفوف|إشعار|اشعار)/i;
const SELF_RE=/(^|\s)(أريد|اريد|أرغب|ارغب|نريد|أتمنى|اتمنى|أقترح|اقترح|مقترح|لمناقشة|أتناقش|اتناقش|نتناقش|نناقش|ناقش|فكرة|فكره|تحسين|تطوير|إضافة|اضافة|يكون هناك|لابد من|لا بد من|ينبغي أن|يجب أن|ملاحظة لي|تذكير|مهمة)(\s|$)/;
const QUOTE_RE=/(قال تعالى|قال الله|ﷺ|صلى الله عليه وسلم|رضي الله عنه|رحمه الله|رواه|المادة\s*\(?\d|^\s*[«"“]|^\s*\{)/;
const CLS_RULES=[
 ['✍️','ما تكتبه أنت بصيغة المتكلم: فكرة، أو طلب، أو مهمة، أو سؤال للنقاش','صندوق الأفكار'],
 ['🛠️','أفكار تطوير التطبيق أو ما تريد مناقشته مع Claude','صندوق الأفكار › أفكار للمتابعة › تطوير التطبيق'],
 ['📜','النص المنقول (آية، حديث، قول منسوب، مادة قانونية، اقتباس من كتاب)','المكتبة بحسب موضوعه، لا بحسب أسلوبه'],
 ['🪶','«الحِكم والأمثال» للأقوال المأثورة المنسوبة والأمثال المتداولة فقط','لا تُوضع فيها عبارة لمجرد أنها موجزة'],
 ['📖','التعريفات والفروق بين المصطلحات','رف «المصطلحات والمفاهيم» في مكتبة تخصصها'],
 ['✒️','مشروعات الكتب والبحوث','مداد التأليف، في رف مجالها'],
 ['❓','ما لم يتضح مكانه','صندوق الأفكار › للفرز'],
 ['✋','تصنيفك اليدوي','يُحترم دائماً، ولا يغيّره الذكاء، ويتعلم منه في المرات القادمة']];
function clsRule(text){const t=String(text||'');if(QUOTE_RE.test(t))return null;
 if(DEV_RE.test(t)&&SELF_RE.test(t))return {field:'صندوق الأفكار',notebook:'أفكار للمتابعة',topic:'تطوير التطبيق',src:'rule',why:'فكرة لتطوير التطبيق أو للنقاش مع Claude'};
 if(SELF_RE.test(t)&&/(^|\s)(أريد|اريد|أرغب|نريد|أتمنى|اتمنى|أقترح|اقترح|لمناقشة|أتناقش|اتناقش|نناقش)(\s|$)/.test(t))return {field:'صندوق الأفكار',notebook:'أفكار جديدة',topic:'',src:'rule',why:'كتبتها بصيغة المتكلم: فكرة أو طلب، لا فائدة منقولة'};
 return null}
const clsEx=()=>(PREFS.clsEx||[]).slice(-25);
async function clsLearn(text,dest,from,force){if(!dest||!dest.field)return;if(!force&&from&&from.field===dest.field&&(from.notebook||'')===(dest.notebook||''))return;
 PREFS.clsEx=(PREFS.clsEx||[]).filter(x=>x.t!==String(text).slice(0,220)).concat([{t:String(text).slice(0,220),f:dest.field,nb:dest.notebook||'',tp:dest.topic||''}]).slice(-40);await prefsSave()}
function qnSuggestLocal(i){const r=clsRule(i.text);if(r)return r;const s=suggest(i.text,i.id);
 const T=toks(i.text);let hits=0;const set=KWT[s.field];if(set)T.forEach(w=>{if(set.has(w))hits++});
 return s.field&&s.field!=='صندوق الأفكار'&&hits>=2?{field:s.field,notebook:s.notebook||'',topic:s.topic||'',src:'local',why:'تقدير سريع بالكلمات، بانتظار رأي الذكاء'}:null}
const CLS_INF=new Map();
function qnClassify(id){if(CLS_INF.has(id))return CLS_INF.get(id);const p=qnClassify2(id).finally(()=>CLS_INF.delete(id));CLS_INF.set(id,p);return p}
async function qnClassify2(id){const i=S.items.find(x=>x.id===id);if(!i)return;
 if(QSUG[id]&&QSUG[id].src==='manual')return;
 if(!QSUG[id]){const l=qnSuggestLocal(i);if(l){QSUG[id]=l;qsSave()}}
 if(!S.aiOn||(QSUG[id]&&QSUG[id].src==='rule'))return;
 try{const d=await clsDecide(i);if(QSUG[id]&&QSUG[id].src==='manual')return;if(d){QSUG[id]=d;qsSave();if(S.tab==='home')qnRefresh()}}catch(e){console.warn('cls',e)}}
const qnDest=id=>{const s=QSUG[id];return `<a class="qdst" data-act="qn_cls" data-id="${id}" title="عدّل التصنيف">${s?`${libE(s.field)} ${esc(s.field)}${s.notebook?' › '+esc(s.notebook):''}${s.topic?' › '+esc(s.topic):''} ${confTag(s)}`:'<span style="opacity:.7">جارٍ تحديد القسم…</span>'} <span class="qed">✎</span></a>`};
function sheetCls(id,arch){const i=S.items.find(x=>x.id===id);if(!i)return;const s=QSUG[id]||qnSuggestLocal(i)||{field:'صندوق الأفكار',notebook:'للفرز',topic:''};const unsure=s.src==='ai'&&s.conf!=='high';
 openSheet(`<div class="hd"><h2>${unsure?'⚠️ أين أضعها؟':'تصنيف الملاحظة'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card" style="font-size:15px;line-height:1.9;white-space:pre-wrap;max-height:150px;overflow:auto">${esc(String(i.text).slice(0,600))}</div>
 ${AUD_RE.test(i.text)&&(i.media||[]).some(m=>m.k==='aud')?`<button class="btn w" style="margin:0 0 10px" data-act="qn_tx" data-id="${i.id}" data-cls="1">📝 فرّغ التسجيل إلى نص أولاً</button><p class="spnote" style="margin:-4px 0 10px">بعد التفريغ يُقترح العنوان والمكان من مضمون الكلام.</p>`:''}
 ${unsure?`<p class="muted" style="margin:0 0 6px">الذكاء غير متأكد. اختر أحد الاقتراحات أو حدّد مكاناً آخر، وسيتعلم من اختيارك.</p>${altChips(s,'cls_pick',id)}`:s.why?`<div class="spnote" style="margin:0 0 10px">${s.src==='ai'?'🤖 سبب الاختيار (ثقة عالية)':s.src==='rule'?'📏 قاعدة ثابتة':s.src==='manual'?'✋ تصنيفك':'🔤 تقدير بالكلمات'}: ${esc(s.why)}</div>`:''}
 <div class="card"><label class="l" style="margin-top:0">المكتبة</label><select id="k_field" class="f">${SHELVES.filter(d=>!(d.n===VAULT_LIB&&!VAULT.open)).map(d=>`<option ${d.n===s.field?'selected':''}>${esc(d.n)}</option>`).join('')}</select>
 <label class="l">الرف</label><select id="k_nb" class="f">${nbOpts(s.field,s.notebook||'')}</select>
 <label class="l">المجلد الفرعي (اختياري)</label><input id="k_tp" class="f" value="${esc(s.topic||'')}" placeholder="مثل: تطوير التطبيق"></div>
 <div class="row" style="flex-wrap:wrap">${arch?`<button class="btn w" data-act="cls_save" data-id="${id}" data-a="1">${ic('check')} اعتماد ثم التحرير والأرشفة</button>`:`<button class="btn w" data-act="cls_save" data-id="${id}">${ic('check')} اعتماد التصنيف</button>`}<button class="btn g" data-act="cls_move" data-id="${id}">نقل الآن دون تحرير</button></div>
 <a class="lnk" style="display:block;margin-top:12px" data-act="cls_rules">كيف يعمل التصنيف؟</a>`);
 const f=$('#k_field');f.onchange=()=>{$('#k_nb').innerHTML=nbOpts(f.value,'')};
 $('#k_nb').onchange=e=>{if(e.target.value==='__new'){const n=prompt('اسم الرف الجديد');if(n&&n.trim()){const o=document.createElement('option');o.textContent=n.trim();e.target.insertBefore(o,e.target.lastElementChild);e.target.value=n.trim()}else e.target.value=''}}}
function tpList(f,nb){const c={};S.items.forEach(x=>{if(x.field===f&&(x.notebook||'')===(nb||'')&&x.topic)c[x.topic]=(c[x.topic]||0)+1});(PREFS.subs&&PREFS.subs[f+'|'+nb]||[]).forEach(n=>{c[n]=c[n]||0});return Object.keys(c).sort((a,b)=>c[b]-c[a])}
function sheetMove(id){const i=S.items.find(x=>x.id===id);if(!i)return;const tl=tpList(i.field,i.notebook);
 openSheet(`<div class="hd"><h2>${ic('fold')} نقل الفائدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card" style="font-size:15px;line-height:1.8;max-height:110px;overflow:auto"><b>${esc(i.title||'')}</b>${i.title?'<br>':''}${esc(cpBody(i).replace(i.title||'','').trim().slice(0,260))}</div>
 <div class="spnote" style="margin:0 0 10px">مكانها الآن: ${libE(i.field)} ${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${i.topic?' › '+esc(i.topic):''}</div>
 ${i.notebook?`<label class="l" style="margin-top:0">إلى مجلد آخر في رف «${esc(i.notebook)}»</label><div class="cchips" style="flex-direction:row;flex-wrap:wrap">${tl.filter(t=>t!==i.topic).map(t=>`<button class="chip" data-act="mv_tp" data-id="${id}" data-t="${esc(t)}">📁 ${esc(t)}</button>`).join('')}${i.topic?`<button class="chip" data-act="mv_tp" data-id="${id}" data-t="">بلا مجلد</button>`:''}</div>`:''}
 <label class="l">أو إلى مكان آخر</label><div id="mv_sg"><button class="btn ai w" data-act="mv_ai" data-id="${id}" style="width:100%">✨ اقترح لي المكان المناسب</button></div>
 <div class="card"><label class="l" style="margin-top:0">المكتبة</label><select id="k_field" class="f">${SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>`<option ${d.n===i.field?'selected':''}>${esc(d.n)}</option>`).join('')}</select><label class="l">الرف</label><select id="k_nb" class="f">${nbOpts(i.field,i.notebook||'')}</select><label class="l">المجلد (اختياري)</label><input id="k_tp" class="f" list="k_tpl" value="${esc(i.topic||'')}" placeholder="اختر مجلداً أو اكتب اسماً جديداً"><datalist id="k_tpl">${tl.map(t=>`<option value="${esc(t)}">`).join('')}</datalist></div>
 <button class="btn w" data-act="pk_ok" data-id="${id}" data-k="mv">${ic('check')} نقل إلى هنا</button>
 <p class="spnote" style="margin-top:8px">كل نقل تقوم به يُحفظ مثالاً يتعلم منه التصنيف المحكم، ويُسجَّل في «سجل النقل» فتستطيع التراجع عنه.</p>`);
 const f=$('#k_field'),nb=$('#k_nb'),dl=()=>{$('#k_tpl').innerHTML=tpList(f.value,nb.value).map(t=>`<option value="${esc(t)}">`).join('')};f.onchange=()=>{nb.innerHTML=nbOpts(f.value,'');$('#k_tp').value='';dl()};nb.onchange=()=>{$('#k_tp').value='';dl()}}
function sheetPick(id,k){const i=S.items.find(x=>x.id===id);if(!i)return;const f0=i.sg?i.sg.f:i.field,n0=i.sg?i.sg.nb:i.notebook;
 openSheet(`<div class="hd"><h2>اختر المكان</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card" style="font-size:15px;line-height:1.8;max-height:120px;overflow:auto">${esc(String(i.text).slice(0,400))}</div>
 <div class="card"><label class="l" style="margin-top:0">المكتبة</label><select id="k_field" class="f">${SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>`<option ${d.n===f0?'selected':''}>${esc(d.n)}</option>`).join('')}</select><label class="l">الرف</label><select id="k_nb" class="f">${nbOpts(f0,n0||'')}</select><label class="l">المجلد الفرعي (اختياري)</label><input id="k_tp" class="f" value=""></div>
 <button class="btn w" data-act="pk_ok" data-id="${id}" data-k="${k}">${ic('check')} نقل إلى هنا</button>`);
 const f=$('#k_field');f.onchange=()=>{$('#k_nb').innerHTML=nbOpts(f.value,'')}}
function clsRead(){const nb=$('#k_nb').value;return {field:$('#k_field').value,notebook:nb==='__new'?'':nb,topic:$('#k_tp').value.trim()}}
function sheetClsRules(){const st=[
 ['1','📏','القواعد الثابتة أولاً','ما تكتبه بصيغة المتكلم يذهب إلى صندوق الأفكار، وأفكار تطوير التطبيق إلى «أفكار للمتابعة ← تطوير التطبيق». تُطبَّق دون ذكاء ودون كلفة.'],
 ['2','📜','دستور التصنيف','لكل رف تعريف: ما يدخل فيه، وما لا يدخل وأين يذهب. يقرؤه الذكاء كاملاً في كل قرار، ويحكم بالموضوع لا بالأسلوب.'],
 ['3','🧲','النظائر','يجلب أقرب 8 فوائد في المعنى من مكتبتك ويرى أين وُضعت، فيتّسق القرار مع ما سبق.'],
 ['4','✋','تصحيحاتك','آخر 25 قراراً صحّحته أنت تُعرض عليه أمثلةً يتبع منطقها.'],
 ['5','⚖️','ميزان الثقة','ثقة عالية: يُعتمد. ثقة متوسطة أو منخفضة: يعرض عليك اقتراحين أو ثلاثة بأسبابها وتختار. وإن خالف قراره أغلب النظائر خُفّضت ثقته تلقائياً.'],
 ['6','🧭','سجل النقل','كل نقل يُسجَّل بمصدره ووجهته وسببه، ويمكن إرجاعه.'],
 ['7','🔍','مراجعة الاتساق','فحص دوري بالمعنى يكشف الفوائد التي تبدو أقرب إلى رف آخر، ويعرضها عليك.']];
 openSheet(`<div class="hd"><h2>كيف يعمل التصنيف؟</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="setlist">${st.map(r=>`<div class="setrow wrap" style="cursor:default"><span class="sei">${r[1]}</span><span class="set"><b>${r[0]}. ${r[2]}</b><small>${r[3]}</small></span></div>`).join('')}</div>
 <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn s" data-act="cons_lib" data-f="">📜 الدستور</button><button class="btn g" data-act="mv_open">🧭 سجل النقل</button><button class="btn g" data-act="aud_open">🔍 مراجعة الاتساق</button></div>
 <div class="muted" style="font-size:13px;margin-top:10px">أمثلة التصحيح المحفوظة: ${(PREFS.clsEx||[]).length}${(PREFS.clsEx||[]).length?` · <a class="lnk" data-act="cls_forget">مسحها</a>`:''}</div>`)}
function qnList(){const q=S.items.filter(isQuick).slice().reverse();if(!q.length)return '';
 return `<div class="sec"><span>ملاحظات بانتظار الأرشفة (${q.length})</span></div>${q.slice(0,6).map(i=>`<div class="card qni">${AUD_RE.test(i.text)?'':`<div class="qnx" data-act="open" data-id="${i.id}">${esc(String(i.text).slice(0,180))}${String(i.text).length>180?'…':''}</div>`}${(i.media||[]).filter(m=>m.k==='aud').map(m=>`<div class="maud">🎙️ <audio controls preload="metadata" data-sp="${esc(m.p)}"></audio>${m.d?`<span>${fmtDur(m.d)}</span>`:''}</div>${txBtn(m.p)}`).join('')}
 <div class="qnf"><span class="qnd">← ${qnDest(i.id)}</span><span class="qna"><button class="qib" data-act="qn_cp" data-id="${i.id}" aria-label="نسخ" title="نسخ">${ic('copy')}</button><button class="qib d" data-act="qn_del" data-id="${i.id}" aria-label="حذف" title="حذف">${ic('trash')}</button><button class="btn s" data-act="qn_arch" data-id="${i.id}">${ic('spark')} أرشفة ونقل</button></span></div></div>`).join('')}${q.length>6?`<div class="spnote" style="text-align:center">و${q.length-6} أخرى في صندوق الأفكار › ${QN_NB}</div>`:''}`}
function qnBox(){return `<div class="card qn qcl"><button class="qclb" data-act="qc_open"><span>⚡</span><span>اكتب ما يجول في ذهنك: فكرة، مهمة، موعد، قسط…</span></button>
 <div class="qcls"><button class="qclx" data-act="qc_open_mic" aria-label="تكلّم">${ic('mic')}</button><button class="qclx" data-act="qc_open_cam" aria-label="صورة">📷</button></div></div>
 ${qcShareBar()}<div id="qnlist">${qnList()}</div>`}
function qnRefresh(){const el=$('#qnlist');if(el){el.innerHTML=qnList();hydrate(el)}}
function qnWire(){hydrate($('#qnlist'));const t=$('#qn_t');if(!t)return;t.oninput=()=>{S.qdraft=t.value;t.style.height='auto';t.style.height=Math.min(260,t.scrollHeight)+'px'};
 t.onkeydown=e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();A.qn_save()}};t.onfocus=()=>{S.qfocus=1};t.onblur=()=>{if(t.isConnected)S.qfocus=0};if(t.value)t.oninput();if(S.qfocus){t.focus();const n=t.value.length;t.setSelectionRange(n,n)}}
function qnSave(){const t=$('#qn_t');const text=(t?t.value:S.qdraft||'').trim();if(!text){toast('اكتب الملاحظة أولاً');return}
  const it=fix({text,field:'صندوق الأفكار',notebook:QN_NB,degree:'فكرة | خاطرة',source_app:'quick',nat:natGuess(text,{degree:'فكرة | خاطرة'})});if(it.nat==='task')it.task={st:'todo',due:0,time:false};S.items.push(it);S.qdraft='';save();render();toast('دُوّنت ✓');qnClassify(it.id)}
/* تسجيل ملاحظة صوتية (الصوت نفسه، لا تحويله إلى نص) */
let REC=null;const REC_MAX=10*60;
const fmtDur=x=>{x=Math.max(0,Math.round(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
function qnRecUI(){const b=$('.qmic'),h=$('.qhint');if(b)b.classList.toggle('on',!!REC);if(h)h.textContent=REC?'● '+fmtDur((Date.now()-REC.t0)/1000)+' — اضغط للإيقاف والحفظ':'';if(REC&&(Date.now()-REC.t0)/1000>=REC_MAX)REC.mr.stop()}
async function qnRec(){if(REC){try{REC.mr.stop()}catch(e){}return}
 if(!cloud||!user||!sb){toast('حفظ الملاحظات الصوتية يحتاج تسجيل الدخول');return}
 if(!navigator.mediaDevices||!window.MediaRecorder){toast('التسجيل الصوتي غير مدعوم في هذا المتصفح');return}
 let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast('اسمح للتطبيق باستخدام الميكروفون من إعدادات المتصفح');return}
 const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';
 let mr;try{mr=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:64000}:undefined)}catch(e){mr=new MediaRecorder(st)}
 const chunks=[],t0=Date.now();
 mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
 mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());if(REC)clearInterval(REC.tm);REC=null;qnRecUI();const dur=(Date.now()-t0)/1000;
  if(dur<1||!chunks.length){toast('التسجيل قصير جداً');return}const type=(mr.mimeType||mt||'audio/webm').split(';')[0];const cb=REC_TO;REC_TO=null;if(cb){await cb(new Blob(chunks,{type}),type,dur);return}await qnSaveAudio(new Blob(chunks,{type}),type,dur)};
 mr.start(1000);REC={mr,t0,tm:setInterval(qnRecUI,500)};qnRecUI();try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}}
const AUD_RE=/^ملاحظة صوتية — /;
async function qnSaveAudio(blob,type,dur){const ext=/mp4|aac|m4a/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm';const path=`${user.id}/${uid()}.${ext}`;
 const h=$('.qhint');if(h)h.textContent='جارٍ حفظ التسجيل…';
 const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:false,cacheControl:'31536000'});if(h)h.textContent='';
 if(error){toast('تعذّر حفظ التسجيل: '+(error.message||''));return}
 const typed=(($('#qn_t')||{}).value||S.qdraft||'').trim();const when=new Date().toLocaleString('ar',{weekday:'long',hour:'numeric',minute:'2-digit'});
 const it=fix({text:typed||('ملاحظة صوتية — '+when),title:typed?autoTitle(typed):'ملاحظة صوتية ('+fmtDur(dur)+')',icon:'🎙️',field:'صندوق الأفكار',notebook:QN_NB,degree:'فكرة | خاطرة',source_app:'quick',media:[{k:'aud',p:path,n:'ملاحظة صوتية',s:blob.size,d:Math.round(dur)}]});
 S.items.push(it);S.qdraft='';save();render();toast('حُفظت الملاحظة الصوتية ✓');if(typed)qnClassify(it.id)}
/* الأرشفة والنقل: تحرير لغوي + تنسيق + نقل إلى القسم */
let archUndo=null,archProp=null;
async function qnArchive(id,el){const i=S.items.find(x=>x.id===id);if(!i)return;
 if(AUD_RE.test(i.text)){const sg=QSUG[id];sheetArch(id,{text:i.text,title:i.title,icon:'🎙️',field:sg?sg.field:'صندوق الأفكار',notebook:sg?sg.notebook:'أفكار جديدة',topic:'',why:'ملاحظة صوتية بلا نص مكتوب؛ اختر المكتبة والرف المناسبين لها، ويمكنك تعديل العنوان ليدل على مضمونها.'});return}
 if(!S.aiOn){const s=QSUG[id]||qnSuggestLocal(i);sheetArch(id,{text:i.text,title:i.title,icon:i.icon,field:s?s.field:'صندوق الأفكار',notebook:s?s.notebook:'',topic:s?s.topic:'',why:'الذكاء الاصطناعي غير متاح الآن؛ نُقلت دون تحرير لغوي.'});return}
 if(!QSUG[id]||QSUG[id].src==='local'){if(el){el.disabled=true;el.textContent='يحدد المكان…'}await qnClassify(id);if(el){el.disabled=false}}
 {const q=QSUG[id];if(q&&q.src==='ai'&&q.conf!=='high'){if(el)el.innerHTML=ic('spark')+' أرشفة ونقل';sheetCls(id,true);return}}
 const old=el?el.innerHTML:'';if(el){el.disabled=true;el.textContent='جارٍ التحرير…'}
 try{const j=parseJSON(await ai('archive',{text:i.text,topics:topics(),shelves:shelfList(),ex:clsEx()}));if(!j||!j.text)throw new Error('رد غير صالح');
  if(!SHELVES.some(d=>d.n===j.field))j.field=(QSUG[id]&&QSUG[id].field)||'صندوق الأفكار';
  const m=QSUG[id];if(m&&m.src!=='local'&&m.field){j.field=m.field;j.notebook=m.notebook;j.topic=m.topic||j.topic;j.why=m.src==='manual'?'تصنيفك اليدوي':m.src==='rule'?'قاعدة: '+m.why:(m.why||j.why)}j.from={field:j.field,notebook:j.notebook};sheetArch(id,j)}
 catch(e){toast('تعذّرت الأرشفة: '+e.message)}finally{if(el&&document.body.contains(el)){el.disabled=false;el.innerHTML=old}}}
function sheetArch(id,j){const i=S.items.find(x=>x.id===id);archProp=j;
 openSheet(`<div class="hd"><h2>أرشفة ونقل</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l">العنوان</label><div class="trow"><span class="emo" style="font-size:24px">${icoH(j.icon||i.icon||'')}</span><input id="a_title" class="f" value="${esc(j.title||i.title||'')}"></div>
 <label class="l" style="margin-top:10px">النص بعد التحرير</label><textarea id="a_text" class="f serif" style="min-height:220px;font-size:19px;line-height:1.9">${esc(j.text)}</textarea>${S.aiOn?spOrgBtn('#a_text'):''}
 ${mView((i.media||[]).filter(m=>m.k==='aud'))}<details class="c" style="margin-top:8px"><summary style="cursor:pointer;color:var(--muted);font-size:14px">النص الأصلي كما دوّنته</summary><div style="white-space:pre-wrap;color:var(--muted);font-size:15px;line-height:1.9;margin-top:6px">${esc(i.text)}</div></details></div>
 <div class="card"><label class="l">ينتقل إلى</label><select id="a_field" class="f">${SHELVES.map(d=>`<option ${d.n===j.field?'selected':''}>${esc(d.n)}</option>`).join('')}</select>
 <select id="a_nb" class="f" style="margin-top:8px">${nbOpts(j.field,j.notebook||'')}</select>
 <input id="a_topic" class="f" style="margin-top:8px" placeholder="الدفتر الفرعي (اختياري)" value="${esc(j.topic||'')}">
 ${j.why?`<div class="spnote">${esc(j.why)}</div>`:''}</div>
 <div class="row"><button class="btn w" data-act="qn_apply" data-id="${id}">${ic('check')} اعتماد ونقل</button><button class="btn g" data-act="close">إلغاء</button></div>`);
 hydrate($('#sheet'));
 const f=$('#a_field');f.onchange=()=>{$('#a_nb').innerHTML=nbOpts(f.value,'')};
 $('#a_nb').onchange=e=>{if(e.target.value==='__new'){const n=prompt('اسم الرف الجديد');if(n&&n.trim()){const o=document.createElement('option');o.textContent=n.trim();e.target.insertBefore(o,e.target.lastElementChild);e.target.value=n.trim()}else e.target.value=''}}}
function qnApply(id){const i=S.items.find(x=>x.id===id);if(!i)return;const j=archProp||{};
 archUndo={id,prev:JSON.parse(JSON.stringify(i))};
 const nb=$('#a_nb').value==='__new'?'':$('#a_nb').value;
 Object.assign(i,{text:$('#a_text').value.trim()||i.text,title:$('#a_title').value.trim()||i.title,icon:j.icon||i.icon,field:$('#a_field').value,notebook:nb,topic:$('#a_topic').value.trim(),
  tags:Array.isArray(j.tags)?j.tags.join('، '):(j.tags||i.tags),type:j.type||i.type,degree:j.degree||i.degree,source:j.source||i.source,author:j.author||i.author,source_app:''});
 if(j.from&&!(QSUG[id]&&QSUG[id].src==='manual'))clsLearn(archUndo.prev.text,{field:i.field,notebook:i.notebook,topic:i.topic},j.from);
 logMove(i,{f:archUndo.prev.field,nb:archUndo.prev.notebook||'',tp:archUndo.prev.topic||''},{f:i.field,nb:i.notebook,tp:i.topic},'أرشفة ملاحظة سريعة');prefsSave();
 delete QSUG[id];qsSave();save();closeSheet();render();
 toast(`نُقلت إلى ${i.field}${i.notebook?' › '+i.notebook:''} ✓ — للتراجع اضغط هنا`);const te=$('#toast');te.style.pointerEvents='auto';te.onclick=()=>{qnUndo();te.onclick=null};clearTimeout(toast.t);toast.t=setTimeout(()=>{te.classList.remove('on');te.style.pointerEvents='';te.onclick=null},5000)}
function qnUndo(){const te=$('#toast');te.style.pointerEvents='';if(!archUndo)return;const i=S.items.find(x=>x.id===archUndo.id);if(i){Object.assign(i,archUndo.prev);save();render();toast('أُعيدت الملاحظة كما كانت')}archUndo=null}

/* تفريغ الملاحظات الصوتية عند الطلب (v2.33) — عبر خدمة التفريغ نفسها في المحاضرات (ElevenLabs) */
const QTX={};
function txItemOf(p){return S.items.find(i=>(i.media||[]).some(m=>m.k==='aud'&&m.p===p))}
function txBtn(p){const i=txItemOf(p);if(!i)return '';const st=QTX[i.id];if(st==='run')return `<div class="txb run">⏳ يفرّغ التسجيل…</div>`;
 const m=(i.media||[]).find(x=>x.k==='aud'&&x.p===p);if((m&&m.tx)||/🎙 التفريغ:/.test(i.text))return '';return `<button class="txb" data-act="qn_tx" data-id="${i.id}">📝 فرّغ النص</button>`}
async function qnTx(id){const i=S.items.find(x=>x.id===id);if(!i||QTX[id]==='run')return false;const a=(i.media||[]).find(m=>m.k==='aud');if(!a){toast('لا تسجيل صوتياً في هذه الفائدة');return false}
 if(!cloud||!user){toast('التفريغ يحتاج تسجيل الدخول');return false}
 QTX[id]='run';txPaint();
 try{const {data:su,error:se}=await sb.storage.from('media').createSignedUrls([a.p],3600);if(se)throw new Error(se.message);
  const {data}=await sb.auth.getSession();const ext=(a.p.split('.').pop()||'m4a').toLowerCase(),mime=ext==='m4a'||ext==='mp4'?'audio/mp4':ext==='ogg'?'audio/ogg':ext==='mp3'?'audio/mpeg':'audio/webm';
  const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:[su[0].signedUrl],name:'note.'+ext,mime})});
  const j=await r.json().catch(()=>({error:'رد غير مفهوم ('+r.status+')'}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح خدمة التفريغ غير مضبوط':j.error||'تعذّر التفريغ');
  const txt=(j.segs&&j.segs.length?j.segs.map(p=>p.x).join('\n\n'):(j.text||'')).trim();
  if(!txt){QTX[id]='';txPaint();toast('لم يُسمع كلام واضح في التسجيل');return false}
  if(AUD_RE.test(i.text))i.text=txt;else i.text=String(i.text).trim()+'\n\n🎙 التفريغ:\n'+txt;
  if(/^ملاحظة صوتية \(/.test(i.title||'')){let t=autoTitle(txt);if(!t||t.length<12){const w=txt.replace(/\s+/g,' ').replace(/^[^:：]{0,12}[:：]\s*/,'').split(' ');t=w.slice(0,8).join(' ')+(w.length>8?'…':'')}i.title=t}a.tx=1;i.updated=Date.now();
  QTX[id]='';if(typeof QSUG!=='undefined'&&QSUG[id]&&QSUG[id].src!=='manual'){delete QSUG[id];try{qsSave()}catch(e){}}
  save();render();txPaint();toast('✓ فُرّغ التسجيل');if(i.notebook===QN_NB){try{qnClassify(id)}catch(e){}}return true}
 catch(e){QTX[id]='';txPaint();toast('تعذّر التفريغ: '+(e.message||e));return false}}
function txPaint(){try{if(S.tab==='home'&&typeof qnRefresh==='function')qnRefresh()}catch(e){}document.querySelectorAll('#sheet .txb').forEach(b=>{const p=b.previousElementSibling&&b.previousElementSibling.querySelector('audio');if(p){b.outerHTML=txBtn(p.dataset.sp)||''}})}
