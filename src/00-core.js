'use strict';
const BIO_IS_AND=/Android/i.test(navigator.userAgent||''),BIO_IS_IOS=/iPhone|iPad|iPod/i.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const BIO_N=BIO_IS_AND?'بصمة اليد':BIO_IS_IOS?'بصمة الوجه':'البصمة';
const KEY='mustawda_alfawaid_v3', OLD=['mustawda_alfawaid_v1','jami_alfawaid_v1'];
const CFG=window.APP_CONFIG||{};
const SHELVES=[
 {n:'الشريعة الإسلامية',c:'#22C55E',nb:['المصطلحات والمفاهيم','الفقه وأصوله','الحديث النبوي','آثار الصحابة والسلف','التفسير والتدبر','الفتاوى','العقيدة والتوحيد','الأديان والتيارات الفكرية','الأدعية والأذكار']},
 {n:'الآداب والرقائق والحكمة',c:'#00AA99',nb:['المصطلحات والمفاهيم','الزهد والرقائق','الآداب والفضائل','الحِكم والأمثال','الشعر والأدب']},
 {n:'القانون',c:'#3B82F6',nb:['المصطلحات والمفاهيم','المدخل لدراسة القانون','المرافعات المدنية','التنفيذ','الأحوال الشخصية','الإثبات','القانون المدني','القانون العام والجنائي','الوساطة والصلح','الصياغة والمهارات القانونية','أحكام قضائية مختارة','فوائد قانونية عامة']},
 {n:'علم النفس',c:'#A855F7',nb:['المصطلحات والمفاهيم','علم النفس العام','الصحة النفسية','الإرشاد والعلاج النفسي','العلاج الواقعي ونظرية الاختيار','علم نفس النمو']},
 {n:'الأسرة',c:'#F43F5E',nb:['المصطلحات والمفاهيم','التوجيه الأسري','الإرشاد الزواجي والعلاقات','مبادئ جوتمان','تربية الأبناء','قضايا الأسرة والمجتمع','الإشراقات الأسرية في القرآن والسنة']},
 {n:'علم الاجتماع',c:'#33DDFF',nb:['المصطلحات والمفاهيم','علم الاجتماع العام','الظواهر الاجتماعية','دراسات وإحصائيات']},
 {n:'الفلسفة والفكر',c:'#EECCFF',nb:['المصطلحات والمفاهيم','الفلسفة','الفكر والإصلاح','الإعصار الفكري','المعرفة والتفكير']},
 {n:'اللغة والبلاغة',c:'#FACC15',nb:['المصطلحات والمفاهيم','النحو والصرف','البلاغة','المعاجم والفروق اللغوية']},
 {n:'التاريخ والسير والأعلام',c:'#996600',nb:['المصطلحات والمفاهيم','السيرة النبوية','الصحابة والتابعون','التاريخ الإسلامي','التاريخ العام والحضارات','تراجم الأعلام والشخصيات']},
 {n:'التنمية البشرية',c:'#FF9922',nb:['المصطلحات والمفاهيم','تطوير الذات','مهارات الحياة','القيادة والتخطيط','التدريب والكوتشنج','تمارين وتطبيقات']},
 {n:'الاقتصاد وإدارة الأعمال',c:'#AAEE00',nb:['المصطلحات والمفاهيم','الإدارة','ريادة الأعمال','الاقتصاد والمال']},
 {n:'مكتبتي الخاصة',c:'#DDDDAA',nb:['الملخصات','كتاباتي ومقالاتي','مؤلفاتي وأبحاثي','تغريداتي','منشوراتي في إنستغرام','أرشيف المنشورات','مقالاتي في سبستيك','الهوية والرؤية والمنهج','برنامج البيت السعيد','مجتمعاتي ومبادراتي','الكتب والرغبات المعرفية','روابط وبرامج']},
 {n:'صندوق الأفكار',c:'#94A3B8',nb:['الأفكار السريعة','أفكار للمتابعة','للفرز','أفكار جديدة','خزنة الأفكار الإبداعية','تساؤلات','المهام']}];
const DOMAINS=SHELVES;
/* ألوان المكتبات (طلب يحيى 29 ديسمبر 2026): لا لون مكرر ولا متقارب. اختيرت العشرون معاً بأكبر تباعد بصري (CIEDE2000)،
   وأقرب لونين بينهما 16.8 بعد أن كانا 7.1. واللون الذي يختاره يحيى بنفسه (libStyle) يُقدَّم عليها */
const LIB_PAL={'صناعة العطور':'#FF66CC','المكتبة الشخصية':'#FFBBAA','قائمة الكتب':'#DD5511','المعارف العامة':'#227788','مداد التأليف':'#996688','البحث العلمي ومناهجه':'#999922','أكاديمية التعلّم الذاتي':'#557744'};
/* ألوان مقترحة لمكتبة جديدة: أبعدها عن الألوان المستعملة الآن (مسافة OKLab) */
function okl(h){const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);const l=Math.cbrt(.4122*r+.5363*g+.0815*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),z=Math.cbrt(.0883*r+.2817*g+.63*b);return [.2105*l+.7936*m-.0041*z,1.978*l-2.4286*m+.4506*z,.026*l+.7828*m-.8087*z]}
function libFree(n){const D=(a,b)=>((a[0]-b[0])*.8)**2+(a[1]-b[1])**2+(a[2]-b[2])**2,U=SHELVES.map(d=>okl(d.c)),C=[],o=[],x=v=>Math.round(v).toString(16).padStart(2,'0').toUpperCase();
 [[85,58],[55,42],[85,80]].forEach(([S1,L1])=>{for(let h=0;h<360;h+=12){const a=S1/100*Math.min(L1/100,1-L1/100),f=k=>{const q=(k+h/30)%12;return 255*(L1/100-a*Math.max(-1,Math.min(q-3,9-q,1)))};C.push('#'+x(f(0))+x(f(8))+x(f(4)))}});
 while(o.length<n){let b=null,m=-1;C.forEach(c=>{const k=okl(c),v=Math.min(...U.map(u=>D(k,u)));if(v>m){m=v;b=c}});o.push(b);U.push(okl(b))}return o}
/* ---------- رموز المكتبات والرفوف ---------- */
const LIB_E={'الشريعة الإسلامية':'🕌','القانون':'⚖️','علم النفس':'🧠','الأسرة':'🏡','علم الاجتماع':'🌍','الفلسفة والفكر':'🦉','الآداب والرقائق والحكمة':'🌿','اللغة والبلاغة':'🖋️','التاريخ والسير والأعلام':'📜','التنمية البشرية':'🌱','الاقتصاد وإدارة الأعمال':'📈','مكتبتي الخاصة':'🗂️','صندوق الأفكار':'💡'};
const SHELF_E={'الفقه وأصوله':'📗','الحديث النبوي':'📿','آثار الصحابة والسلف':'🕯️','التفسير والتدبر':'📖','الفتاوى':'🗣️','العقيدة والتوحيد':'✨','الأديان والتيارات الفكرية':'🧭','الأدعية والأذكار':'🤲','الزهد والرقائق':'🌙','الآداب والفضائل':'🌿','الحِكم والأمثال':'💎','الشعر والأدب':'🎼','السيرة النبوية':'🕋','الصحابة والتابعون':'🕯️','التاريخ الإسلامي':'🏺','التاريخ العام والحضارات':'🏛️','تراجم الأعلام والشخصيات':'👤','النحو والصرف':'🔤','البلاغة':'🖋️','المعاجم والفروق اللغوية':'📚',
'المدخل لدراسة القانون':'📘','المرافعات المدنية':'🏛️','التنفيذ':'🔨','الأحوال الشخصية':'💍','الإثبات':'🔍','القانون المدني':'📜','القانون العام والجنائي':'🛡️','الوساطة والصلح':'🤝','الصياغة والمهارات القانونية':'✍️','أحكام قضائية مختارة':'🧑‍⚖️','فوائد قانونية عامة':'📌',
'علم النفس العام':'🧠','الصحة النفسية':'💚','الإرشاد والعلاج النفسي':'🛋️','العلاج الواقعي ونظرية الاختيار':'🎯','علم نفس النمو':'🌿',
'التوجيه الأسري':'🧭','الإرشاد الزواجي والعلاقات':'💞','مبادئ جوتمان':'🔗','تربية الأبناء':'👨‍👧','قضايا الأسرة والمجتمع':'🏘️','الإشراقات الأسرية في القرآن والسنة':'🌅',
'علم الاجتماع العام':'🌍','الظواهر الاجتماعية':'👥','دراسات وإحصائيات':'📊','الفلسفة':'🦉','الفكر والإصلاح':'🕊️','الإعصار الفكري':'🌪️','المعرفة والتفكير':'🧠',
'النحو واللغة':'🔤','الأدب':'📚','الشعر':'🎼','الحِكم':'💎','الأمثال الشعبية':'🗨️','تطوير الذات':'🚀','مهارات الحياة':'🧰','القيادة والتخطيط':'🗺️','التدريب والكوتشنج':'🎓','تمارين وتطبيقات':'🏋️',
'الإدارة':'🗃️','ريادة الأعمال':'💼','الاقتصاد والمال':'💰','الملخصات':'📝','كتاباتي ومقالاتي':'✒️','مؤلفاتي وأبحاثي':'📕','تغريداتي':'🐦','منشوراتي في إنستغرام':'📸','أرشيف المنشورات':'📣','مقالاتي في سبستيك':'📰','الهوية والرؤية والمنهج':'🧬','برنامج البيت السعيد':'📻','مجتمعاتي ومبادراتي':'🤲','موشكا والعطور':'🌸','الدراسة الجامعية':'🎓','الذكاء الاصطناعي':'🤖','الكتب والرغبات المعرفية':'📚','روابط وبرامج':'🔗','ثقافة عامة':'🌐','شخصيات وأعلام':'👤','مقالات مفيدة':'📄','المصطلحات والمفاهيم':'🏷️',
'الأفكار السريعة':'⚡','أفكار للمتابعة':'🔔','للفرز':'🧺','أفكار جديدة':'💡','خزنة الأفكار الإبداعية':'🔐','تساؤلات':'❓','المهام':'✅'};
const KW_E=[[/العلاقة الزوجية|العلاقات|حب|مودة|عاطف/,'💞'],[/زوجي|زوجة|الزوجين|الزواج|طلاق|الطلاق|خطبة|مهر|المطلقة|نفقة|حضانة/,'💍'],[/قرآن|آية|تفسير|سورة/,'📖'],[/الحديث النبوي|حديث نبوي|ﷺ|رسول الله|قال النبي/,'📿'],[/فقه|فقهي|حلال|حرام|فتوى/,'🕌'],[/دعاء|ذكر|أذكار/,'🤲'],[/محكمة|قاض|قضاء|حكم قضائي|نقض|تمييز|استئناف/,'🏛️'],[/عقد|عقود|التزام|فسخ/,'📜'],[/تنفيذ|حجز/,'🔨'],[/إثبات|بينة|قرينة|شهادة|إقرار/,'🔍'],[/جريمة|جنائ|عقوبة|سجن|حبس/,'🛡️'],[/قانون|قانوني|تشريع|مادة|نص/,'⚖️'],
[/أسرة|أسري|الأسر/,'🏡'],[/طفل|أطفال|الأبناء|تربية|مراهق/,'👨‍👧'],[/قلق|اكتئاب|صدمة|نفسي|مشاعر|انفعال/,'🧠'],[/علاج|إرشاد|جلسة|معالج/,'🛋️'],[/قيادة|إدارة|تخطيط|هدف|أهداف/,'🧭'],[/مال|اقتصاد|استثمار|تجارة|شركة/,'💰'],[/لغة|نحو|إعراب|بلاغة|كلمة/,'🔤'],[/قصيدة|الشعر|شاعر/,'🎼'],[/حكمة|حكم /,'💎'],[/بحث|منهج|دراسة|علمي/,'🔬'],[/كتاب|قراءة|مكتبة/,'📚'],[/فكرة|خاطرة|إبداع/,'💡'],[/سؤال|تساؤل|لماذا|كيف/,'❓'],[/مجتمع|اجتماع|ظاهرة/,'🌍'],[/ذكاء اصطناعي|AI|تقنية/,'🤖']];
const libE=n=>LIB_E[n]||'📁';
const shImg=(f,nb)=>((PREFS&&PREFS.shelfImg)||{})[f+'|'+nb]||'';
const shelfIc=(f,nb)=>{const p=shImg(f,nb);return p?`<img class="shimg" data-sp="${esc(p)}" alt="">`:shelfE(nb)};
const shelfE=n=>{if(!n)return '';if(SHELF_E[n])return SHELF_E[n];for(const [re,e] of KW_E)if(re.test(n))return e;return '📂'};
function suggestIcon(i){const t=(i.title||'')+' '+String(i.text||'').slice(0,400);for(const [re,e] of KW_E)if(re.test(t))return e;return shelfE(i.notebook)||libE(i.field)}
function autoTitle(text){let t=String(text||'').replace(/https?:\/\/\S+/g,'').trim();if(!t)return '';
 let first=t.split('\n').map(x=>x.trim()).find(Boolean)||'';first=first.replace(/^[\s\-–—•*#⚖️📄🔷❓()\[\]«»"“”]+/u,'').replace(/[\s:：.،,؛]+$/,'').trim();
 if(first.length&&first.length<=70&&t.split('\n').filter(x=>x.trim()).length>1)return first;
 const sent=first.split(/[.؟?!:؛]/)[0].trim();const w=sent.split(/\s+/);return w.length>9?w.slice(0,9).join(' ')+'…':sent}
const ICON_SETS=[['القانون والقضاء','⚖️🏛️🧑‍⚖️📜📘🔨🔍🛡️🤝✍️📌🗂️🔏📑🧾'],['الشريعة والقرآن','🕌📖📿🤲🌙🕋✨🕯️📗🌅☪️'],['الأسرة والعلاقات','🏡💍💞👨‍👩‍👧👨‍👧👶🧒🤱💔🫂🏘️🧭'],['النفس والمشاعر','🧠💚🛋️🎯🌿😌😟😢😡🫶🧘❤️‍🩹'],['الفكر والتعلم','🦉🔬📚🎓🧩🗝️💎🌍🕊️🌪️🧬🔤🎼'],['الكتابة والنشر','✒️📝📰📸🐦📻🎙️🎬📣🖋️📄🏷️'],['العمل والتطوير','🚀🧰🗺️💼📈💰📊🏋️⏱️🗃️🤖🔗'],['مؤشرات','💡❓⭐❗✅⚠️🔥📌🔖🟢🟡🔴']];

// دفاتر Evernote ← [المكتبة، الرف، الدفتر الفرعي]
const EN_MAP={'فوائد شرعية وفقهية':['الشريعة الإسلامية','الفقه وأصوله'],'آحاديث نبوية':['الشريعة الإسلامية','الحديث النبوي'],'آثار الصحابة وأقوال السلف':['الشريعة الإسلامية','آثار الصحابة والسلف'],'تأملات ووقفات مع كلام الله':['الشريعة الإسلامية','التفسير والتدبر'],'أشراقات أسرية في كلام رب البرية':['الأسرة','الإشراقات الأسرية في القرآن والسنة'],'فتاوى شرعية':['الشريعة الإسلامية','الفتاوى'],'فوائد في العقيدة والأديان والتيارات الفكرية':['الشريعة الإسلامية','','*'],'آداب وفضائل ورقائق':['الآداب والرقائق والحكمة','','*'],'أدعية وأوراد':['الشريعة الإسلامية','الأدعية والأذكار'],
 'فوائد قانونية':['القانون','','*'],
 'فوائد في علم النفس':['علم النفس','علم النفس العام'],'فوائد في الصحة النفسية والجنسية':['علم النفس','الصحة النفسية'],'العلاج الواقعي ونظرية الاختيار':['علم النفس','العلاج الواقعي ونظرية الاختيار'],'التوجيه الأسري':['الأسرة','التوجيه الأسري'],'فوائد في العلاقات والإرشاد الزواجي':['الأسرة','الإرشاد الزواجي والعلاقات'],'مبادئ جوتمان Gottman للخلافات الأسرية':['الأسرة','مبادئ جوتمان'],'فوائد في تربية الأبناء':['الأسرة','تربية الأبناء'],
 'فوائد في علم الاجتماع':['علم الاجتماع','علم الاجتماع العام'],'قصص وقضايا المجتمع والأسرة':['الأسرة','قضايا الأسرة والمجتمع'],'دراسات واحصائيات':['علم الاجتماع','دراسات وإحصائيات'],
 'فوائد في الفكر والفلسفة والأدب':['الفلسفة والفكر','','*'],'الإعصار الفكري':['الفلسفة والفكر','الإعصار الفكري'],'المعرفة والبحث العلمي':['الفلسفة والفكر','المعرفة والتفكير'],
 'فوائد لغوية ونحوية':['اللغة والبلاغة','','*'],'أبيات شعرية':['الآداب والرقائق والحكمة','الشعر والأدب'],'حِكم':['الآداب والرقائق والحكمة','الحِكم والأمثال'],'امثال شعبية':['الآداب والرقائق والحكمة','الحِكم والأمثال'],
 'تطوير الذات':['التنمية البشرية','تطوير الذات'],'فوائد مهارات الحياة والتنمية البشرية':['التنمية البشرية','مهارات الحياة'],'القيادة والتخطيط':['التنمية البشرية','القيادة والتخطيط'],'التدريب والكوتشنج':['التنمية البشرية','التدريب والكوتشنج'],'تمارين وتطبيقات':['التنمية البشرية','تمارين وتطبيقات'],
 'فوائد إدارية وريادة الأعمال':['الاقتصاد وإدارة الأعمال','','*'],
 'تلخيصاتي للكتب والدروس':['مكتبتي الخاصة','الملخصات'],'كتاباتي ومقالاتي':['مكتبتي الخاصة','كتاباتي ومقالاتي'],'مؤلفاتي وأبحاثي العلمية':['مكتبتي الخاصة','مؤلفاتي وأبحاثي'],'تغريدات تويتر - X':['مكتبتي الخاصة','تغريداتي'],'منشورات إنستغرام - Instagram':['مكتبتي الخاصة','منشوراتي في إنستغرام'],'مقالاتي في منصة سبستيك Substack':['مكتبتي الخاصة','مقالاتي في سبستيك'],'خزنة الافكار الابداعية':['صندوق الأفكار','خزنة الأفكار الإبداعية'],'تساؤلات؟؟':['صندوق الأفكار','تساؤلات'],'ملف الهوية الشخصية | الرؤية والمنهج':['مكتبتي الخاصة','الهوية والرؤية والمنهج'],'برنامج البيت السعيد':['مكتبتي الخاصة','برنامج البيت السعيد'],
 'مجتمع مودة ورحمة للثقافة الاجتماعية':['مكتبتي الخاصة','مجتمعاتي ومبادراتي','مودة ورحمة'],'مجتمع الحوار النفسي والإنساني':['مكتبتي الخاصة','مجتمعاتي ومبادراتي','مجتمع الحوار النفسي والإنساني'],'أكاديمية نماء للعلوم الإنسانية':['مكتبتي الخاصة','مجتمعاتي ومبادراتي','أكاديمية نماء'],'خدمة تواصل وتكاتف':['مكتبتي الخاصة','مجتمعاتي ومبادراتي','تواصل وتكاتف'],
 'صناعة العطور والدخون':['مكتبتي الخاصة','موشكا والعطور','صناعة العطور والدخون'],'موشكا للعطور':['مكتبتي الخاصة','موشكا والعطور','موشكا للعطور'],'مدونة موشكا للثقافة العطرية':['مكتبتي الخاصة','موشكا والعطور','مدونة موشكا'],
 'الدراسة الجامعية':['مكتبتي الخاصة','الدراسة الجامعية'],'الذكاء الاصطناعي Ai':['المعارف العامة','الذكاء الاصطناعي'],'قائمة الكتب':['مكتبتي الخاصة','الكتب والرغبات المعرفية','قائمة الكتب'],'قائمة رغبات معرفية':['مكتبتي الخاصة','الكتب والرغبات المعرفية','رغبات معرفية'],'روابط وبرامج مميزة':['مكتبتي الخاصة','روابط وبرامج'],
 'ثقافة عامة':['المعارف العامة','ثقافة عامة'],'شخصيات وأعلام':['التاريخ والسير والأعلام','تراجم الأعلام والشخصيات'],'مقالات مفيدة':['المعارف العامة','مقالات مفيدة'],'المصطلحات والمفاهيم':['المعارف العامة','المصطلحات والمفاهيم'],
 "el7arbi's notebook":['صندوق الأفكار',''],'Scanner Pro':['صندوق الأفكار','']};
// '*' = يوزّعه المشرف على رفوف المكتبة حسب المحتوى
const NB2LIB=(()=>{const m={};SHELVES.forEach(d=>d.nb.forEach(n=>m[n]=d.n));return m})();
/* ---------- مكتبات ورفوف يضيفها المستخدم ---------- */
setTimeout(()=>{try{document.documentElement.classList.toggle('jst',!!PREFS.just)}catch(e){}},0);
/* عنوان التطبيق مشكولاً وعنوانه الفرعي (طلب يحيى 29 ديسمبر 2026)، في القفل والدخول و«عن التطبيق» */
const APP_TT='مَعينُ المعرفةِ',APP_SB='عِلمٌ يُقيَّد، وأثرٌ يبقى';
/* العنوان ومعه عبارته ممدودة بطول العنوان تماماً (طلب يحيى 29 ديسمبر 2026): خط رفيع ومسافات ومدّات */
const appHd=(a,b)=>`<div class="apw"><div class="${a}">${APP_TT}</div><div class="${b} apsb" role="text" aria-label="${APP_SB}">عِلــــــــمٌ يُقيَّــــــــد، وأثــــــــرٌ يبقــــــــى</div></div>`;
let PREFS=(()=>{try{return JSON.parse(localStorage.getItem('prefs')||'null')||{libs:[],shelves:{},subs:{}}}catch(e){return {libs:[],shelves:{},subs:{}}}})();
const AUTH_LIB='مداد التأليف';const VAULT_LIB='المكتبة الشخصية',VAULT_OLD='الخزانة الخاصة',VAULT_SH=['ملفي الذاتي','اليوميات والامتنان','البيت','المالية والتركة','الصحة','خاص','المشتريات'];const VAULT={open:false,items:[],t:null};
const isVault=i=>!!i&&(i.field===VAULT_OLD||((i.field===VAULT_LIB||i.field==='صندوق الأفكار')&&VAULT_SH.includes(i.notebook)));
async function pinHash(pin,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+'|'+pin+'|moeen-vault'));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function vaultArm(){clearTimeout(VAULT.t);VAULT.t=setTimeout(()=>vaultLock(true),5*60000)}
function vaultOpen(){VAULT.open=true;const ids=new Set(S.items.map(i=>i.id));VAULT.items.forEach(i=>{if(!ids.has(i.id))S.items.push(i)});vaultArm();const st=mapSt();if(!st.L.includes(VAULT_LIB)){st.L.push(VAULT_LIB);mapSave(st)}render();toast('فُتحت الرفوف الخاصة 🔓')}
function vaultLock(auto){if(!VAULT.open)return;VAULT.open=false;try{FIN.tx=[];FIN.ob=[];FIN.loaded=false;FIN.pv=null;FIN.rev=[];/* 3.23: محادثة المستشار تبقى في الذاكرة خلف القفل حتى لا يضيع رد لم يصل بعد، وتُمسح عند الخروج من الحساب وإغلاق التطبيق */FIN.pulled=0;FIN.inboxN=0}catch(e){}clearTimeout(VAULT.t);VAULT.items=S.items.filter(isVault).concat(VAULT.items.filter(v=>!S.items.some(i=>i.id===v.id)));S.items=S.items.filter(i=>!isVault(i));
 const sh=document.getElementById('sheet');if(sh&&sh.classList.contains('on'))closeSheet();render();if(auto)toast('أُقفلت الرفوف الخاصة تلقائياً 🔒')}
document.addEventListener('visibilitychange',()=>{if(document.hidden)vaultLock(false)});
['click','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{if(VAULT.open)vaultArm()},{passive:true}));
document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),textarea,[contenteditable=true]'))document.documentElement.classList.add('kbon')});document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches||!a.matches('input,textarea,[contenteditable=true]'))document.documentElement.classList.remove('kbon')},120));
function sheetVault(){const has=!!(PREFS.vault&&PREFS.vault.h);
 openSheet(`<div class="hd"><h2>🔒 الرفوف الخاصة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="spnote" style="margin-bottom:10px">${has?'أدخل رمزك السري لفتح الرفوف الخاصة في «المكتبة الشخصية». تُقفل تلقائياً بعد 5 دقائق من عدم الاستعمال أو عند الخروج من التطبيق.':'أنشئ رمزاً سرياً للرفوف الخاصة في «المكتبة الشخصية» (4 أرقام فأكثر). احفظه جيداً؛ ستحتاجه في كل مرة تفتحها.'}</div>
 <input id="v_pin" class="f" type="password" inputmode="numeric" autocomplete="off" placeholder="الرمز السري" style="text-align:center;font-size:22px;letter-spacing:6px" dir="ltr">
 ${has?'':'<input id="v_pin2" class="f" type="password" inputmode="numeric" autocomplete="off" placeholder="أعد كتابة الرمز" style="text-align:center;font-size:22px;letter-spacing:6px;margin-top:8px" dir="ltr">'}
 ${has&&waHas()?`<button class="btn w vfid" style="width:100%;margin-top:10px" data-act="vault_wa">🙂 افتح ب${BIO_N}</button>`:''}<button class="btn s w" style="width:100%;margin-top:12px" data-act="vault_go">${has?'افتح الرفوف الخاصة':'احفظ الرمز وافتح'}</button><div id="v_msg" class="spnote" style="color:#f87171;margin-top:8px"></div>${has&&waHas()?`<a class="lnk" style="display:block;text-align:center;margin-top:6px;font-size:13px" data-act="vault_wa_off">إلغاء ${BIO_N} على هذا الجهاز</a>`:''}</div>`);
 const x=$('#v_pin');if(has&&x)x.addEventListener('input',()=>vaultAuto(x.value));if(has&&waHas())vaultWA();else setTimeout(()=>{const y=$('#v_pin');if(y)y.focus()},250)}
async function vaultAuto(v){v=String(v||'').trim();if(!/^\d{4,}$/.test(v)||!(PREFS.vault&&PREFS.vault.h))return;const n=PREFS.vault.n;if(n&&v.length!==n){if(v.length>n){const m=$('#v_msg');if(m)m.textContent='الرمز غير صحيح'}return}
 if(await pinHash(v,PREFS.vault.s)===PREFS.vault.h){if(($('#v_pin')||{}).value!==undefined&&$('#v_pin').value.trim()!==v)return;if(!PREFS.vault.n){PREFS.vault.n=v.length;prefsSave()}VAULT.tries=0;closeSheet();vaultOpen();waOffer()}else if(n&&v.length===n){const m=$('#v_msg');if(m)m.textContent='الرمز غير صحيح';VAULT.tries=(VAULT.tries||0)+1;setTimeout(()=>{const i=$('#v_pin');if(i&&i.value.trim()===v)i.value=''},350)}}
/* بصمة الوجه: مفتاح مرور على هذا الجهاز وحده (WebAuthn) */
const waHas=()=>{try{return !!localStorage.getItem('vaultWA')&&!!window.PublicKeyCredential}catch(e){return false}};
const waB64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),u64b=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function vaultWA(){try{const id=localStorage.getItem('vaultWA');if(!id)return;const c=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:u64b(id),transports:['internal']}],userVerification:'required',timeout:60000,rpId:location.hostname}});if(c&&waB64(c.rawId)===id){VAULT.tries=0;closeSheet();vaultOpen()}}catch(e){const x=$('#v_pin');if(x)x.focus()}}
async function waOffer(){try{if(waHas()||localStorage.getItem('vaultWAno')||!window.PublicKeyCredential||!(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()))return;
 setTimeout(()=>{if(document.documentElement.classList.contains('shon'))return;openSheet(`<div class="hd"><h2>🙂 الدخول ب${BIO_N}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><div class="spnote" style="margin-bottom:12px">افتح الرفوف الخاصة والإدارة المالية ب${BIO_N} بدل كتابة الرمز، على هذا الجهاز وحده. يبقى رمزك السري كما هو للأجهزة الأخرى.</div><button class="btn s w" style="width:100%" data-act="vault_wa_on">فعّل ${BIO_N}</button><button class="btn g w" style="width:100%;margin-top:8px" data-act="vault_wa_no">ليس الآن</button></div>`)},500)}catch(e){}}
async function waRegister(){try{const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'معين المعرفة',id:location.hostname},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'vault',displayName:'الرفوف الخاصة والإدارة المالية'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}});
 if(c){localStorage.setItem('vaultWA',waB64(c.rawId));closeSheet();toast('✓ فُعّلت '+BIO_N+' على هذا الجهاز')}}catch(e){toast('لم تُفعَّل '+BIO_N+''+(e&&e.name==='NotAllowedError'?'':': '+(e.message||e)))}}
async function vaultGo(){const p=$('#v_pin').value.trim(),m=$('#v_msg');if(!/^\d{4,}$/.test(p)){m.textContent='الرمز أرقام فقط، 4 فأكثر';return}
 if(!(PREFS.vault&&PREFS.vault.h)){if(p!==$('#v_pin2').value.trim()){m.textContent='الرمزان غير متطابقين';return}const salt=crypto.getRandomValues(new Uint32Array(4)).join('-');PREFS.vault={s:salt,h:await pinHash(p,salt)};await prefsSave();closeSheet();vaultOpen();return}
 VAULT.tries=(VAULT.tries||0)+1;if(VAULT.tries>5&&Date.now()-(VAULT.last||0)<60000){m.textContent='محاولات كثيرة؛ انتظر دقيقة';return}VAULT.last=Date.now();
 if(await pinHash(p,PREFS.vault.s)===PREFS.vault.h){VAULT.tries=0;if(!PREFS.vault.n){PREFS.vault.n=p.length;prefsSave()}closeSheet();vaultOpen();waOffer()}else{m.textContent='الرمز غير صحيح';$('#v_pin').value=''}}
function applyPrefs(){(PREFS.libs||[]).forEach(L=>{if(!SHELVES.some(d=>d.n===L.n))SHELVES.splice(SHELVES.length-1,0,{n:L.n,c:LIB_PAL[L.n]||L.c||'#94A3B8',nb:[],custom:true});LIB_E[L.n]=L.e||'📁'});
 Object.entries(PREFS.shelves||{}).forEach(([lib,arr])=>{const d=SHELVES.find(x=>x.n===lib);if(d)(arr||[]).forEach(n=>{if(!d.nb.includes(n))d.nb.push(n);NB2LIB[n]=NB2LIB[n]||lib})});{const d=SHELVES.find(x=>x.n===VAULT_LIB);if(d)VAULT_SH.forEach(n=>{if(!d.nb.includes(n))d.nb.push(n)})}}
const LIB_ORDER_DEF=['الشريعة الإسلامية','الآداب والرقائق والحكمة','البحث العلمي ومناهجه','الفلسفة والفكر','علم النفس','الأسرة','علم الاجتماع','القانون','اللغة والبلاغة','التاريخ والسير والأعلام','التنمية البشرية','الاقتصاد وإدارة الأعمال','المعارف العامة','صناعة العطور','مداد التأليف','قائمة الكتب','مكتبتي الخاصة','المكتبة الشخصية','صندوق الأفكار'];
/* ترتيب المكتبات: ترتيبك المحفوظ أولاً، ثم المقترح، وما لم يُذكر يأتي قبل صندوق الأفكار */
function libOrderApply(){const O=(PREFS.libOrder&&PREFS.libOrder.length?PREFS.libOrder:LIB_ORDER_DEF);const pos=n=>{const k=O.indexOf(n);return k<0?(n==='صندوق الأفكار'?1e4:5e3):k};
 const idx=new Map(SHELVES.map((d,k)=>[d.n,k]));SHELVES.sort((a,b)=>pos(a.n)-pos(b.n)||idx.get(a.n)-idx.get(b.n))}
function applyEdits(){(PREFS.libDel||[]).forEach(n=>{const k=SHELVES.findIndex(d=>d.n===n);if(k>=0)SHELVES.splice(k,1)});
 Object.entries(PREFS.libStyle||{}).forEach(([n,st])=>{const d=SHELVES.find(x=>x.n===n);if(st&&st.e)LIB_E[n]=st.e;if(d&&st&&st.c)d.c=st.c});
 Object.entries(PREFS.nbDel||{}).forEach(([lib,arr])=>{const d=SHELVES.find(x=>x.n===lib);if(d)d.nb=d.nb.filter(n=>!(arr||[]).includes(n))});
 Object.assign(SHELF_E,PREFS.nbE||{});SHELVES.forEach(d=>d.nb.forEach(n=>{NB2LIB[n]=NB2LIB[n]||d.n}))}
applyPrefs();applyEdits();libOrderApply();
/* المزامنة بالدمج لا بالاستبدال (v2.48 بعد المراجعة المستقلة):
   - كل حفظ يضع علامة «تعديل لم يُرفع» تُزال عند نجاح الرفع.
   - عند السحب: إن كان في الجهاز تعديل لم يُرفع دُمجت السحابة معه ثم رُفع الناتج، وإلا أُخذت نسخة السحابة.
   - عند الرفع: إن تغيّرت السحابة من جهاز آخر منذ آخر مزامنة جُلبت ودُمجت قبل الرفع.
   - الدمج: الكائنات تُدمج مفتاحاً مفتاحاً (فسجل الأيام والعادات يجتمع من الجهازين)، وعند التعارض تغلب نسخة هذا الجهاز، والقوائم تؤخذ من هذا الجهاز كما هي. */
const prIsObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function prefsMerge(base,over){if(!prIsObj(base)||!prIsObj(over))return over===undefined?base:over;const o=Object.assign({},base);Object.keys(over).forEach(k=>{o[k]=prIsObj(base[k])&&prIsObj(over[k])?prefsMerge(base[k],over[k]):over[k]});
 if(Array.isArray(base.libs)&&Array.isArray(over.libs)){const gone=new Set([].concat(base.libGone||[],over.libGone||[]));o.libs=over.libs.concat(base.libs.filter(L=>L&&!over.libs.some(x=>x.n===L.n))).filter(L=>L&&!gone.has(L.n));if(gone.size)o.libGone=[...gone]}return o}
/* 3.40: الدمج الثلاثي. PR_SNAP آخر نسخة اتفق عليها هذا الجهاز والسحابة، فيُعرف ما تغيّر هنا وما تغيّر هناك:
   ما لم يتغيّر هنا يُؤخذ من السحابة، وما تغيّر هنا يبقى ولو لم يُحفظ بعد، والقوائم تُجمع عنصراً عنصراً. وقبله كان التغيير غير المحفوظ يُمحى عند العودة إلى التطبيق،
   وكانت قائمة قديمة في جهاز تُكتب فوق ما أُضيف في جهاز آخر. المكتبات وt3 وwk لها قواعدها في prefsMerge. */
const prClone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
function prEq(a,b){if(a===b)return true;const z=x=>x==null||x!==x;if(z(a)||z(b)||typeof a!=='object'||typeof b!=='object')return z(a)&&z(b);if(Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a))return a.length===b.length&&a.every((x,i)=>prEq(x,b[i]));const k=Object.keys(a).filter(x=>a[x]!==undefined),m=Object.keys(b).filter(x=>b[x]!==undefined);return k.length===m.length&&k.every(x=>b[x]!==undefined&&prEq(a[x],b[x]))}
/* سجل يوم فارغ ينشئه العرض وحده، فلا يُعد تغييراً يستحق الحفظ */
const prNorm=P=>{const g=P&&P.grow,L=g&&g.log;if(!L||typeof L!=='object')return P;const o={};Object.keys(L).forEach(k=>{const x=L[k];if(!(prIsObj(x)&&Object.keys(x).every(f=>(f==='h'||f==='s')&&(!x[f]||!Object.keys(x[f]).length))))o[k]=x});return {...P,grow:{...g,log:o}}};
const prSame=(a,b)=>prEq(prNorm(a),prNorm(b));
function prMergeArr(b,r,l){const all=b.concat(r,l);let key=null;if(all.every(x=>x===null||typeof x!=='object'))key=x=>typeof x+':'+x;else if(all.every(prIsObj)){const f=['id','k','n','v'].find(f=>all.every(x=>(typeof x[f]==='string'||typeof x[f]==='number')&&x[f]!==''));if(f)key=x=>String(x[f])}
 if(!key||[b,r,l].some(L=>new Set(L.map(key)).size!==L.length))return l;const B=new Map(b.map(x=>[key(x),x])),R=new Map(r.map(x=>[key(x),x])),L=new Map(l.map(x=>[key(x),x])),out=[];
 l.forEach(x=>{const k=key(x);if(R.has(k))out.push(prMerge3(B.get(k),R.get(k),x));else if(!B.has(k)||!prEq(B.get(k),x))out.push(x)});
 let top=0;r.forEach((x,i)=>{const k=key(x);if(L.has(k)||(B.has(k)&&prEq(B.get(k),x)))return;if(i===top&&!B.has(k)){out.splice(top,0,x);top++}else out.push(x)});return out}
function prMerge3(b,r,l){if(prEq(l,b))return r;if(prEq(r,b)||prEq(r,l))return l;if(l===undefined)return r;if(r===undefined)return l;
 if(prIsObj(r)&&prIsObj(l)){const B=prIsObj(b)?b:{},o={};new Set(Object.keys(r).concat(Object.keys(l))).forEach(k=>{const v=prMerge3(B[k],r[k],l[k]);if(v!==undefined)o[k]=v});return o}
 if(Array.isArray(r)&&Array.isArray(l))return prMergeArr(Array.isArray(b)?b:[],r,l);return l}
function prMix(remote){const D={libs:[],shelves:{},subs:{}};if(!PR_SNAP)return Object.assign(D,prefsMerge(remote,PREFS));const m=Object.assign(D,prMerge3(PR_SNAP,remote,PREFS)),L=prefsMerge({libs:remote.libs,libGone:remote.libGone},{libs:PREFS.libs,libGone:PREFS.libGone});if(Array.isArray(L.libs))m.libs=L.libs;if(L.libGone)m.libGone=L.libGone;
 const g=remote.grow,h=PREFS.grow;if(prIsObj(g)&&prIsObj(h)&&prIsObj(m.grow)){const x=prefsMerge({grow:{t3:g.t3||{},wk:g.wk||{}}},{grow:{t3:h.t3||{},wk:h.wk||{}}}).grow;if(g.t3||h.t3)m.grow.t3=x.t3;if(g.wk||h.wk)m.grow.wk=x.wk}return m}
const prPend=v=>{try{if(v===undefined)return localStorage.getItem('prefsPend')==='1';v?localStorage.setItem('prefsPend','1'):localStorage.removeItem('prefsPend')}catch(e){return false}};
let PR_SNAP=prPend()?null:prClone(PREFS);
const prAt=v=>{try{if(v===undefined)return localStorage.getItem('prefsAt')||'';localStorage.setItem('prefsAt',v)}catch(e){return ''}};
function prefsApplyAll(){try{localStorage.setItem('prefs',JSON.stringify(PREFS))}catch(e){}applyPrefs();applyEdits();libOrderApply()}
async function prefsLoad(){if(!cloud||!user)return;const a0=prAt();try{const {data,error}=await sb.from('user_prefs').select('data,updated_at').maybeSingle();if(error)throw error;
 if(prBusy||prAt()!==a0){prefsApplyAll();return} /* حُفظ شيء أثناء الجلب: ما وصل أقدم مما في الجهاز، والحفظ نفسه يدمج */
 if(data&&data.data){const pn=prPend(),ch=pn||(PR_SNAP&&!prSame(PR_SNAP,PREFS));PREFS=ch?prMix(data.data):Object.assign({libs:[],shelves:{},subs:{}},data.data);PR_SNAP=prClone(data.data);prAt(data.updated_at||'');prefsApplyAll();if(pn||(ch&&!prSame(PREFS,data.data)))prefsSave()}
 else if(prPend())prefsSave()}catch(e){console.warn('prefs',e)}}
let prBusy=false,prAgain=false;
async function prefsSave(){prPend(1);try{localStorage.setItem('prefs',JSON.stringify(PREFS))}catch(e){}if(!cloud||!user)return;if(prBusy){prAgain=true;return}prBusy=true;
 try{const q=await sb.from('user_prefs').select('updated_at').maybeSingle();if(q.error)throw q.error;const remote=q.data&&q.data.updated_at||'';
  if(remote&&Date.parse(remote)!==Date.parse(prAt()||0)){const f=await sb.from('user_prefs').select('data,updated_at').maybeSingle();if(f.error)throw f.error;if(f.data&&f.data.data){PREFS=prMix(f.data.data);PR_SNAP=prClone(f.data.data);try{localStorage.setItem('prefs',JSON.stringify(PREFS))}catch(e){}}}
  const at=new Date().toISOString(),sent=prClone(PREFS);const {error}=await sb.from('user_prefs').upsert({user_id:user.id,data:sent,updated_at:at});if(error)throw error;PR_SNAP=sent;prAt(at);if(!prAgain)prPend(0)}
 catch(e){toast('حُفظ على هذا الجهاز، ويُرفع عند عودة الاتصال: '+(e.message||e))}
 finally{prBusy=false;if(prAgain){prAgain=false;prefsSave()}}}
function sheetNewLib(){openSheet(`<div class="hd"><h2>مكتبة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">اسم المكتبة</label><input id="nl_n" class="f" placeholder="مثل: التربية الإعلامية">
 <label class="l">رمزها</label><input id="nl_e" class="f" value="📁" style="width:90px;text-align:center;font-size:22px">
 <label class="l">لونها</label><div class="row" style="gap:10px;flex-wrap:wrap">${libFree(8).map((c,k)=>`<label style="cursor:pointer"><input type="radio" name="nl_c" value="${c}" ${k?'':'checked'} style="display:none"><i class="nlc" style="display:inline-block;width:34px;height:34px;border-radius:50%;background:${c}"></i></label>`).join('')}</div>
 <label class="l">رفوفها (اختياري، رف في كل سطر)</label><textarea id="nl_s" class="f" style="min-height:90px;font-family:inherit;font-size:16px"></textarea>
 <button class="btn s w" style="width:100%;margin-top:14px" data-act="nl_save">إنشاء المكتبة</button></div>`);
 document.querySelectorAll('input[name=nl_c]').forEach(r=>{const up=()=>document.querySelectorAll('.nlc').forEach(i=>i.style.outline=i.previousElementSibling.checked?'3px solid #fff':'none');r.onchange=up;up()})}
async function saveNewLib(){const n=$('#nl_n').value.trim();if(!n){toast('اكتب اسم المكتبة');return}if(SHELVES.some(d=>d.n===n)){toast('توجد مكتبة بهذا الاسم');return}
 const e=$('#nl_e').value.trim()||'📁',c=(document.querySelector('input[name=nl_c]:checked')||{}).value||libFree(1)[0];
 const sh=[...new Set($('#nl_s').value.split('\n').map(x=>x.trim()).filter(Boolean))];
 PREFS.libs=(PREFS.libs||[]).concat([{n,e,c}]);if(PREFS.libGone)PREFS.libGone=PREFS.libGone.filter(x=>x!==n);if(sh.length){PREFS.shelves=PREFS.shelves||{};PREFS.shelves[n]=sh}
 applyPrefs();await prefsSave();closeSheet();const st=mapSt();if(!st.L.includes(n)){st.L.push(n);try{localStorage.setItem('mapst2',JSON.stringify(st))}catch(e){}}render();toast('أُنشئت مكتبة «'+n+'» ✓')}
/* عند الحذف: يبقى المجلد ولو فرغ، وتبقى صورة واجهة الرف (v1.94) */
function delUsed(id){const i=S.items.find(x=>x.id===id);if(i&&i.topic&&i.field){const f=i.field,nb=i.notebook||'',t=String(i.topic).trim();
  const others=S.items.some(x=>x.id!==id&&x.field===f&&(x.notebook||'')===nb&&(x.topic===t||String(x.topic||'').startsWith(t+' >')));
  if(!others){PREFS.subs=PREFS.subs||{};const L=PREFS.subs[f+'|'+nb]=PREFS.subs[f+'|'+nb]||[];if(!L.includes(t)){L.push(t);prefsSave()}}}
 return new Set(Object.values((PREFS&&PREFS.shelfImg)||{}).filter(Boolean))}
async function newSub(f,nb){const n=(prompt('اسم المجلد الفرعي داخل رف «'+nb+'»')||'').trim();if(!n)return;const k=f+'|'+nb;PREFS.subs=PREFS.subs||{};const L=PREFS.subs[k]=PREFS.subs[k]||[];
 if(L.includes(n)||S.items.some(i=>i.field===f&&i.notebook===nb&&(i.topic||'').split('>')[0].trim()===n)){toast('يوجد مجلد بهذا الاسم');return}
 L.push(n);await prefsSave();const st=mapSt();if(!st.o.includes(k))st.o.push(k);if(!st.L.includes(f))st.L.push(f);mapSave(st);render();toast('أُضيف مجلد «'+n+'» ✓')}
async function newShelf(f){const n=(prompt('اسم الرف الجديد في «'+f+'»')||'').trim();if(!n)return;const d=SHELVES.find(x=>x.n===f);if(d&&d.nb.includes(n)){toast('يوجد رف بهذا الاسم');return}
 PREFS.shelves=PREFS.shelves||{};PREFS.shelves[f]=(PREFS.shelves[f]||[]).concat([n]);applyPrefs();await prefsSave();render();toast('أُضيف رف «'+n+'» ✓')}
const OLDF={'الوارد':['صندوق الأفكار',''],'شريعة':['الشريعة الإسلامية','الفقه وأصوله'],'قانون':['القانون','فوائد قانونية عامة'],'نفس':['علم النفس','علم النفس العام'],'أسرة':['الأسرة','التوجيه الأسري'],'تربية':['الأسرة','تربية الأبناء'],'فكر ومعرفة':['الفلسفة والفكر','الفكر والإصلاح'],'عام':['صندوق الأفكار',''],
 'الشريعة والقرآن':['الشريعة الإسلامية',''],'الأسرة والعلاقات':['الأسرة',''],'الفكر واللغة والأدب':['الفلسفة والفكر',''],'المجتمع والثقافة':['علم الاجتماع',''],'التطوير والقيادة':['التنمية البشرية',''],'الدراسة والتعلم':['مكتبتي الخاصة',''],'مجتمعاتي ومبادراتي':['مكتبتي الخاصة','مجتمعاتي ومبادراتي'],'العطور وموشكا':['مكتبتي الخاصة','موشكا والعطور'],'كتاباتي وإنتاجي':['مكتبتي الخاصة','']};
const shelf=n=>SHELVES.find(d=>d.n===n)||SHELVES.find(d=>d.n==='صندوق الأفكار')||SHELVES[SHELVES.length-1];
const TYPES=['كتاب','بحث/مقال','آية','حديث','نص تشريعي','حكم قضائي','محاضرة','تغريدة','محادثة','تجربة','أخرى'];
const DEGREES=['نص منقول','تلخيص','تأليفي','فكرة | خاطرة','مولّدة بالذكاء'];const GEN_DEG='مولّدة بالذكاء';
/* ---------- طبيعة ما يُكتب (v1.88): فائدة · فكرة · خاطرة · مهمة ---------- */
const NAT={fw:['📚','فائدة','معلومة أو نص من مصدر'],idea:['💡','فكرة','قابلة للتطوير والإنتاج'],kh:['💭','خاطرة','تأمل أو شعور شخصي'],task:['✅','مهمة','عمل عليك إنجازه']};
const TSK_ST={todo:['○','لم تبدأ'],doing:['◐','جارية'],done:['✓','أُنجزت']};const TASK_NB='المهام';
const MINE_DEG=['فكرة | خاطرة','خاطرتي','خاطرة وفكرة'];
function natGuess(t,s){t=String(t||'').trim();if(!t)return '';const f=t.slice(0,200),W='(?=[\\s،,.:!؟?]|$)';
 if(new RegExp('^[\\s\\-•☐✅*]*(?:مهمة|مهمّة|تذكير|ذكّرني|ذكرني|يجب أن|يجب علي|عليّ أن|علي أن|لازم|لا تنس|لا أنسى|أرسل|راسل|اتصل ب|كلّم|كلم|راجع|اشترِ|اشتري|احجز|سجّل|سجل|ادفع|جهّز|جهز|أكمل|أنجز|سلّم|سلم|قدّم|حضّر|اطبع|todo)'+W).test(f))return 'task';
 if(s&&(s.degree==='نص منقول'||s.degree==='تلخيص'||s.source)||/^["«“]/.test(t)||/\n\s*[—–]\s*\S/.test(t))return 'fw';
 if(/(?:أشعر|شعرت|أحسست|أحس |تأملت|تأمّلت|خطر ببالي|خاطرة|في داخلي|يا رب|يارب|قلبي|روحي|حنين|اشتقت)/.test(f))return 'kh';
 if(/(?:فكرة|مشروع|اقتراح|أقترح|ماذا لو|لماذا لا|لم لا|يمكن أن|يمكنني|سلسلة|كتاب عن|بحث عن|بحث في|مقال عن|مقالة|محاضرة|دورة|تطبيق|منشور|برنامج|إشكالية|[؟?])/.test(f))return 'idea';
 return s&&MINE_DEG.includes(s.degree)?'idea':'fw'}
const natOf=i=>i.nat&&NAT[i.nat]?i.nat:(i.task&&i.task.st)?'task':(i.lab&&i.lab.no)||i.idea?'idea':MINE_DEG.includes(i.degree)?(natGuess(i.text,{degree:'فكرة | خاطرة'})==='kh'?'kh':'idea'):'fw';
const tskOpen=i=>natOf(i)==='task'&&i.task&&i.task.st!=='done';
const tskLate=i=>tskOpen(i)&&i.task.due&&i.task.due<(i.task.time?Date.now():new Date().setHours(0,0,0,0));
function tskWhen(i){const t=i.task||{};if(!t.due)return 'بلا موعد';const t0=new Date();t0.setHours(0,0,0,0);const dd=Math.round((new Date(t.due).setHours(0,0,0,0)-t0)/864e5);
 const d=dd===0?'اليوم':dd===1?'غداً':dd===-1?'أمس':dd<0?'متأخرة '+(-dd)+' أيام':dd<7?nf({weekday:'long'}).format(new Date(t.due)):nf({day:'numeric',month:'long'}).format(new Date(t.due));
 return d+(t.time?' · '+nf({hour:'numeric',minute:'2-digit'}).format(new Date(t.due)):'')}
const natBd=i=>{const n=natOf(i);if(n==='fw')return `<span class="bd">${esc(i.degree)}</span>`;if(n==='task'){const t=i.task||{},st=TSK_ST[t.st]||TSK_ST.todo;return `<span class="bd nat tsk ${tskLate(i)?'late':''} ${t.st==='done'?'dn':''}">✅ ${st[1]}${t.st!=='done'?' · '+tskWhen(i):''}</span>`}return `<span class="bd nat">${NAT[n][0]} ${NAT[n][1]}</span>`};
const dcol=n=>shelf(n).c;
const IC={wallet:'<path d="M4 7a2 2 0 0 1 2-2h11a1 1 0 0 1 1 1v2"/><path d="M4 7v10a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6a2 2 0 0 1-2-2z"/><path d="M16 13.5h2"/>',fold:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 11v5M9.5 13.5 12 11l2.5 2.5"/>',down:'<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
 home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',
 lib:'<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 map:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="9" r="2.5"/><circle cx="9" cy="18" r="2.5"/><path d="M8 7.5l8 1M7.5 8.5l1 7M16.5 11l-6 5.5"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
 share:'<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7h14v-7"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 doc:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
 play:'<path d="M8 5.5v13l11-6.5z"/>',
 vid:'<rect x="3" y="5" width="14" height="14" rx="3"/><path d="m17 10 4-2.5v9L17 14"/>',
 yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 md:'<path d="M4 17V7l4 5 4-5v10M17 7v10M14.5 14.5 17 17l2.5-2.5"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 cloud:'<path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"/>',
 sun:'<circle cx="12" cy="12" r="4.6"/><rect x="19.20" y="10.00" width="2" height="4" rx="1" transform="rotate(90 20.20 12.00)"/><rect x="16.80" y="15.80" width="2" height="4" rx="1" transform="rotate(135 17.80 17.80)"/><rect x="11.00" y="18.20" width="2" height="4" rx="1" transform="rotate(180 12.00 20.20)"/><rect x="5.20" y="15.80" width="2" height="4" rx="1" transform="rotate(225 6.20 17.80)"/><rect x="2.80" y="10.00" width="2" height="4" rx="1" transform="rotate(270 3.80 12.00)"/><rect x="5.20" y="4.20" width="2" height="4" rx="1" transform="rotate(315 6.20 6.20)"/><rect x="11.00" y="1.80" width="2" height="4" rx="1" transform="rotate(360 12.00 3.80)"/><rect x="16.80" y="4.20" width="2" height="4" rx="1" transform="rotate(405 17.80 6.20)"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 chev:'<path d="m15 6-6 6 6 6"/>',
 inbox:'<path d="M3.5 13.5 6 5.5h12l2.5 8V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z"/><path d="M3.5 13.5H8l1.5 2.5h5l1.5-2.5h4.5"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.3"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24">${IC[n]}</svg>`;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const norm=s=>String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
const STOP=new Set('من في على الى عن ان او ثم لا ما هو هي هذا هذه ذلك التي الذي كان قد كل بين مع عند اذا لم لن حتي به بها له لها هم هن كما انه انها او ايضا فقط اي'.split(' '));
const toks=s=>[...new Set(norm(s).replace(/[^\u0621-\u064Aa-z0-9\s]/g,' ').split(/\s+/).map(w=>w.replace(/^(وال|بال|لل|ال|و)(?=.{3,})/,'')).filter(w=>w.length>2&&!STOP.has(w)))];
const jac=(a,b)=>{if(!a.length||!b.length)return 0;const B=new Set(b);let n=0;a.forEach(x=>B.has(x)&&n++);return n/(a.length+b.length-n)};
/* ---------- state ---------- */
let S={deck:(()=>{try{return localStorage.getItem('deck')||''}catch(e){return ''}})(),nbF:'',cal:(()=>{try{return JSON.parse(localStorage.getItem('calCache')||'null')}catch(e){return null}})(),calBusy:false,items:[],tab:'home',q:'',fieldF:'',topicF:'',selMode:false,sel:new Set(),theme:localStorage.getItem('theme')||'',out:'',aiOn:false};
function loadLocal(){let d=[];try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 if(!d){for(const k of OLD){try{const o=JSON.parse(localStorage.getItem(k)||'null');if(o&&o.length){d=o;break}}catch(e){}}}
 S.items=(d||[]).map(fix);VAULT.items=S.items.filter(isVault);S.items=S.items.filter(i=>!isVault(i));if(VAULT.items.length){try{localStorage.setItem(KEY,JSON.stringify(S.items))}catch(e){}}}
/* 3.22 (30 ديسمبر 2026): جهاز فُتح بقائمة مكتبات فارغة حفظها فوق القائمة، فانتقلت بطاقات المكتبات المضافة والرفوف الخاصة إلى صندوق الأفكار.
   فصارت البطاقة تعيد مكتبتها إن غابت ولا تُنقل منها، والرف الخاص لا يكون إلا في المكتبة الشخصية، ودمج القائمة يجمع المكتبات (prefsMerge) */
const LIB_E0={'المعارف العامة':'🧭','المكتبة الشخصية':'🗂️','صناعة العطور':'🧴','قائمة الكتب':'📚','مداد التأليف':'✒️','البحث العلمي ومناهجه':'🔬','أكاديمية التعلّم الذاتي':'🎓'};
function libHeal(n){if(!n||n===VAULT_OLD||(PREFS.libGone||[]).includes(n))return;PREFS.libs=PREFS.libs||[];if(!PREFS.libs.some(L=>L.n===n))PREFS.libs.push({n,e:LIB_E0[n]||LIB_E[n]||'📁',c:LIB_PAL[n]||'#94A3B8'});applyPrefs();try{libOrderApply()}catch(e){}}
const fix=i=>{if(i&&i.field==='الأسرة'&&i.notebook==='إشراقات أسرية في القرآن')i.notebook='الإشراقات الأسرية في القرآن والسنة';if(i&&(i.degree==='خاطرتي'||i.degree==='خاطرة وفكرة'))i.degree='فكرة | خاطرة';if(i&&i.field==='صندوق الأفكار'&&i.notebook==='ملاحظات سريعة')i.notebook='الأفكار السريعة';const o=Object.assign({id:uid(),text:'',type:'أخرى',field:'صندوق الأفكار',notebook:'',title:'',source_app:'',source_ref:null,media:[],icon:'',degree:'فكرة | خاطرة',source:'',author:'',volume:'',topic:'',tags:'',subj:'',form:'',links:[],sources:[],src_state:'',bio:null,ref:null,fu:null,idea:false,fav:false,created:Date.now(),next:0,step:0,srs:'new',ease:2.5,ivl:0,reps:0,lapses:0,fst:null,lst:null},i);if(o.field==='صندوق الأفكار'&&VAULT_SH.includes(o.notebook))o.field=VAULT_LIB;if(!SHELVES.some(d=>d.n===o.field)&&!OLDF[o.field])libHeal(o.field);if(!SHELVES.some(d=>d.n===o.field)){if(o.notebook&&EN_MAP[o.notebook]){const [f,nb,sub]=EN_MAP[o.notebook];o.field=f;o.notebook=nb;if(sub&&sub!=='*'&&!o.topic)o.topic=sub}else if(o.notebook&&NB2LIB[o.notebook])o.field=NB2LIB[o.notebook];else if(OLDF[o.field]){const [f,nb]=OLDF[o.field];o.field=f;if(!o.notebook||!shelf(f).nb.includes(o.notebook))o.notebook=nb||o.notebook}else o.field='صندوق الأفكار'}o.notebook=o.notebook||'';if(!o.title&&o.text)o.title=autoTitle(o.text);if(!o.icon)o.icon=suggestIcon(o);return o};

/* ---------- تخزين محلي في IndexedDB ---------- */
const IDBK={db:null,open(){if(this.db)return Promise.resolve(this.db);return new Promise((res,rej)=>{try{const r=indexedDB.open('moeen',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})},
 async get(k){const db=await this.open();return new Promise((res,rej)=>{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})},
 async set(k,v){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}};
let _pt=null,IDB_OK=false;
function persistLocal(arr){const a=(arr||S.items).filter(i=>!isVault(i));clearTimeout(_pt);_pt=setTimeout(async()=>{try{await IDBK.set(KEY,JSON.parse(JSON.stringify(a)));IDB_OK=true;try{localStorage.removeItem(KEY)}catch(e){}}catch(e){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(x){}}},350)}
async function loadIDB(){try{const d=await IDBK.get(KEY);if(Array.isArray(d)&&d.length){IDB_OK=true;const all=d.map(fix);VAULT.items=VAULT.items.concat(all.filter(isVault));S.items=all.filter(i=>!isVault(i))}else if(S.items.length)persistLocal()}catch(e){}}
loadLocal();
/* مثبَّت على شاشة الآيفون أو الآيباد: انظر #sbb في head.html */if(navigator.standalone===true)document.documentElement.classList.add('iosa');document.documentElement.dataset.skin=localStorage.getItem('skin')||'cosmos';if(localStorage.getItem('edDark')==='1')document.documentElement.dataset.edn='1';
document.documentElement.dataset.pal=localStorage.getItem('pal')||'indigo';
document.documentElement.dataset.theme=S.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'');
/* ---------- time-of-day looks for cosmos: day / dusk / night ---------- */
const TOD_N={auto:'تلقائي حسب الوقت',day:'نهاري',dusk:'قبل الغروب',night:'ليلي'},TOD_I={auto:'🕰️',day:'☀️',dusk:'🌇',night:'🌙'};
function sunTimes(d){
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
 const lat=tz==='Asia/Dubai'?24.45:25,lon=tz==='Asia/Dubai'?54.38:-d.getTimezoneOffset()/4,rad=Math.PI/180;
 const n=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1);
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
 const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const ha=Math.acos(Math.min(1,Math.max(-1,Math.cos(90.833*rad)/(Math.cos(lat*rad)*Math.cos(dec))-Math.tan(lat*rad)*Math.tan(dec))))/rad;
 const noon=720-4*lon-eq,base=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
 return {rise:new Date(base+(noon-4*ha)*6e4),set:new Date(base+(noon+4*ha)*6e4)}}
function todAuto(now=new Date()){const t=sunTimes(now),m=6e4;
 if(now<t.rise-20*m||now>t.set+30*m)return 'night';if(now>=t.set-150*m)return 'dusk';return 'day'}
function todPref(){return localStorage.getItem('tod')||'auto'}
function curTod(){const p=todPref();return p==='auto'?todAuto():p}
function applyTod(){const t=curTod(),h=document.documentElement;if(h.dataset.tod!==t)h.dataset.tod=t;
 const m=document.querySelector('meta[name=theme-color]');if(m&&h.dataset.skin==='cosmos')m.content={day:'#EEF4FF',dusk:'#26243D',night:'#0B0A24'}[t]}
applyTod();setInterval(applyTod,5*6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)applyTod()});
/* ---------- cloud (Supabase) ---------- */
const cloud=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase);
const sb=cloud?supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storage:window.localStorage}}):null;
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const rememberUser=u=>{try{if(u)localStorage.setItem('lastUser',JSON.stringify({id:u.id,email:u.email}));}catch(e){}};
const cachedUser=()=>{try{return JSON.parse(localStorage.getItem('lastUser')||'null')}catch(e){return null}};
let user=null,synced={},busy=false,cstat=cloud?'off':'local';
/* ---------- بانتظار اعتمادك (v1.82) ---------- */
const pendHas=i=>!!(i&&i.pend&&Object.keys(i.pend).length);
const PEND_L={cls:'تصنيف تلقائي',sci:'تفريغ وتصميم علمي',ttl:'عنوان مقترح'};
function pendAdd(i,k,o){i.pend=Object.assign({},i.pend||{},{[k]:Object.assign({t:Date.now()},o||{})})}
function pendClr(i,k){if(!i.pend)return;if(k)delete i.pend[k];else i.pend={};if(!Object.keys(i.pend).length)i.pend=null}
const inSort=i=>i.field==='صندوق الأفكار'&&i.notebook===SORT_SH;
const inboxIt=i=>!isVault(i)&&(pendHas(i)||inSort(i));
function pendBar(i){if(!pendHas(i))return '';const p=i.pend,R=[];
 if(p.cls)R.push(`<div class="pr"><span>📂 وضعها التطبيق في <b>${esc(locStr({f:i.field,nb:i.notebook,tp:i.topic}))}</b> بثقة متوسطة</span><span><button class="ok" data-act="pnd_ok" data-id="${i.id}" data-k="cls">✓ اعتمد</button><button data-act="mv_item" data-id="${i.id}">نقل</button><button data-act="pnd_undo" data-id="${i.id}" data-k="cls">↩ أرجعها</button></span></div>`);
 if(p.sci)R.push(`<div class="pr"><span>🧪 فُرّغت الصورة نصاً وصُممت لها بطاقة علمية</span><span><button class="ok" data-act="pnd_ok" data-id="${i.id}" data-k="sci">✓ اعتمد</button><button data-act="pnd_undo" data-id="${i.id}" data-k="sci">↩ تراجع</button></span></div>`);
 if(p.ttl)R.push(`<div class="pr"><span>🏷️ عنوان مقترح${p.ttl.ot?` بدل «${esc(String(p.ttl.ot).slice(0,50))}»`:''}</span><span><button class="ok" data-act="pnd_ok" data-id="${i.id}" data-k="ttl">✓ اعتمد</button><button data-act="pnd_undo" data-id="${i.id}" data-k="ttl">↩ تراجع</button></span></div>`);
 return `<div class="pndb">${R.join('')}${R.length>1?`<div class="pr" style="justify-content:flex-end"><button class="ok" data-act="pnd_ok" data-id="${i.id}" data-k="">✓ اعتمد الكل</button></div>`:''}</div>`}
const WK_D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function wkCfg(){if(!PREFS.wk){PREFS.wk={d:6,last:Date.now()};setTimeout(()=>prefsSave(),0)}return PREFS.wk}
function wkDue(){const w=wkCfg(),t=new Date();t.setHours(0,0,0,0);t.setDate(t.getDate()-((t.getDay()-w.d+7)%7));return (w.last||0)<t.getTime()}
function inboxCounts(){const L=S.items.filter(i=>!isVault(i));const st=studyCounts();return {p:L.filter(pendHas).length,s:L.filter(inSort).length,f:L.filter(fuDue).length,w:wkDue(),lec:st.lec,first:st.first,due:st.due,att:st.att}}
/* ---------- صفحة الوارد المقسّمة (v1.86) ---------- */
const IBX_CAT={st:['🎓','الدراسة'],lib:['📚','المكتبة والتعلّم'],me:['👤','الشخصي']};
function ibxRows(){const R=[],now=Date.now(),L=S.items.filter(i=>!isVault(i));
 if(PREFS.study){const att=attPending();if(att.length)R.push({cat:'st',pri:1,ic:'🗓',lab:'سجّل حضورك',v:att.length,act:'inbox_pg',k:'st'});
  const tk=allTasks().filter(x=>tkOpen(x.t));const od=tk.filter(x=>tkDue(x.t)<now).length,soon=tk.filter(x=>{const d=tkDue(x.t);return d>=now&&d<now+3*DAY}).length;
  if(od)R.push({cat:'st',pri:1,ic:'⏰',lab:'مواعيد دراسية فات موعدها',v:od,act:'inbox_pg',k:'st'});if(soon)R.push({cat:'st',pri:3,ic:'📚',lab:'مستحقات دراسية خلال 3 أيام',v:soon,act:'inbox_pg',k:'st'});
  const lec=sessionsOn(sod()).filter(x=>sod()+hm(x.s.e||x.s.s)*6e4>now);if(lec.length)R.push({cat:'st',pri:2,ic:'🎓',lab:'محاضرات اليوم · أولها '+fmtT(lec[0].s.s),v:lec.length,act:'inbox_pg',k:'st'})}
 if(wkDue())R.push({cat:'lib',pri:2,ic:'🗓',lab:'حان موعد مراجعتك الأسبوعية',v:null,act:'inbox',k:'a',btn:`<button data-act="wk_done">أنهيتها ✓</button>`});
 const P=L.filter(pendHas).length,Sr=L.filter(inSort).length;if(P)R.push({cat:'lib',pri:4,ic:'⏳',lab:'بانتظار اعتمادك',v:P,act:'inbox',k:'p'});if(Sr)R.push({cat:'lib',pri:5,ic:'🧺',lab:'بطاقات للفرز',v:Sr,act:'inbox',k:'s'});
 const LE=L.filter(i=>i.lab&&i.lab.st==='eval').length;if(LE)R.push({cat:'lib',pri:4,ic:'🧪',lab:'أفكار تنتظر قرارك',v:LE,act:'ibx_lab',k:''});
 const F=L.filter(fuDue).length;if(F)R.push({cat:'me',pri:3,ic:'🔔',lab:'متابعات مستحقة',v:F,act:'inbox_fu',k:''});try{R.push(...pwInbox())}catch(e){}try{if(stMonthly())R.push({cat:'lib',pri:3,ic:'📊',lab:'المراجعة الشهرية للمنشورات',v:null,act:'st_open',k:'',btn:`<button data-act="st_rev_done">أنهيتها ✓</button>`})}catch(e){}
 const TL=L.filter(tskLate).length,TT=L.filter(i=>tskOpen(i)&&!tskLate(i)&&i.task.due&&dayKey(i.task.due)===dayKey(now)).length;if(TL)R.push({cat:'me',pri:1,ic:'⏰',lab:'مهام فات موعدها',v:TL,act:'inbox_pg',k:'me'});if(TT)R.push({cat:'me',pri:2,ic:'✅',lab:'مهام اليوم',v:TT,act:'inbox_pg',k:'me'});
 return R.sort((a,b)=>a.pri-b.pri)}
function inboxHTML(){if(!S.items.length)return '';const R=ibxRows(),n=R.reduce((s,r)=>s+(r.v||1),0);
 return `<div class="ibx ${R.length?'on':''}"><div class="ibh" data-act="inbox_pg" data-k=""><i class="ibd"></i>الوارد${n?`<b class="ibn">${n}</b><small>يحتاج اطلاعك</small>`:''}<span class="ibmore">الوارد كله ›</span></div>
 ${R.slice(0,3).map(r=>`<div class="ibr" data-act="${r.act}" data-k="${r.k}"><span>${r.ic===IBX_CAT[r.cat][0]?'':`<i class="ibt">${IBX_CAT[r.cat][0]}</i>`}${r.ic} ${esc(r.lab)}</span><span class="ibv">${r.btn||''}${r.v!=null?`<b>${r.v}</b>`:''}</span></div>`).join('')}
 ${R.length?'':'<div class="none">لا شيء ينتظرك الآن ✓</div>'}</div>`}
function vInbox(){const k=S.ibx||'';const R=ibxRows();const cnt=c=>R.filter(r=>r.cat===c).reduce((s,r)=>s+(r.v||1),0);
 const sec=(c,body)=>(!k||k===c)&&body?`<div class="sec"><span>${IBX_CAT[c][0]} ${IBX_CAT[c][1]}</span></div>${body}`:'';
 // الدراسة
 let st='';if(PREFS.study){const now=Date.now();const lec=sessionsOn(sod());const tk=allTasks().filter(x=>tkOpen(x.t)&&tkDue(x.t)<now+14*DAY).sort((a,b)=>tkDue(a.t)-tkDue(b.t));tk.forEach(x=>{x.showC=true;if(!x.c&&x.p)x.c={name:x.p.uni}});
  st=(lec.length?`<div class="card"><b>🎓 محاضرات اليوم</b>${lec.map(x=>{const past=sod()+hm(x.s.e||x.s.s)*6e4<now;return `<div class="tkr"><div class="tkm" data-act="crs_open_ln" data-id="${x.c.id}"><b>${fmtT(x.s.s)}${x.s.e?' – '+fmtT(x.s.e):''} · ${esc(x.c.name)}</b><small>${esc(x.s.room||'')}</small></div>${past||(x.c.att||{})[x.key]?attBtns(x):''}</div>`}).join('')}</div>`:'')+stAtt()+(tk.length?`<div class="card"><b>📌 الواجبات والاختبارات والمواعيد (14 يوماً)</b>${tk.map(tkRow).join('')}</div>`:'')}
 // المكتبة
 const L=S.items.filter(i=>!isVault(i)),P=L.filter(pendHas),Sr=L.filter(inSort).length,rv=srsQueue('').total;
 const lib=(wkDue()?`<div class="card ibc"><div><b>🗓 المراجعة الأسبوعية</b><small>اعتمد ما ينتظرك وافرز ما بقي، ثم أنهِ المراجعة</small></div><button class="btn s" data-act="wk_done">أنهيتها ✓</button></div>`:'')
  +(P.length?`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>⏳ بانتظار اعتمادك (${P.length})</b><button class="btn g" data-act="inbox" data-k="p">افتح الرف</button></div>${P.slice(0,6).map(i=>`<div class="tkr"><div class="tkm" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${Object.keys(i.pend).map(x=>PEND_L[x]).join('، ')}</small></div><div class="tks"><button class="on" data-act="pnd_ok" data-id="${i.id}" data-k="">✓ اعتمد</button><button data-act="open" data-id="${i.id}">افتح</button></div></div>`).join('')}${P.length>6?`<div class="spnote">و${P.length-6} غيرها في الرف</div>`:''}</div>`:'')
  +(()=>{const E=L.filter(i=>i.lab&&i.lab.st==='eval');return E.length?`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>🧪 أفكار تنتظر قرارك (${E.length})</b><button class="btn g" data-act="ibx_lab">المختبر</button></div>${E.slice(0,5).map(i=>`<div class="tkr"><div class="tkm" data-act="lab_open" data-id="${i.id}"><b>#${i.lab.no} ${esc(i.lab.ttl||i.title||'')}</b><small>${labAvg(i.lab)}/5 · ${esc(i.lab.out||'')}</small></div><div class="tks"><button data-act="lab_open" data-id="${i.id}">قرّر</button></div></div>`).join('')}</div>`:''})()
  +(Sr?`<div class="card ibc"><div><b>🧺 بطاقات للفرز (${Sr})</b><small>بلا تصنيف بعد</small></div><span class="tks"><button data-act="srt_open">✨ فرز</button><button data-act="inbox" data-k="s">افتح</button></span></div>`:'')
  +(rv?`<div class="card ibc"><div><b>🔁 مراجعة البطاقات</b><small>${rv} بطاقة مستحقة اليوم</small></div><button class="btn s" data-act="tab" data-t="review">ابدأ</button></div>`:'');
 // الشخصي
 const F=L.filter(fuOpen).filter(i=>i.fu.due<Date.now()+3*DAY).sort((a,b)=>a.fu.due-b.fu.due);const ev=((S.cal&&S.cal.events)||[]).filter(e=>!isAppEv(e)&&dayKey(e.start)===dayKey(new Date()));
 const T=L.filter(tskOpen).filter(i=>!i.task.due||i.task.due<Date.now()+14*DAY).sort((a,b)=>(a.task.due||9e15)-(b.task.due||9e15));
 const me=`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>✅ مهامي${T.length?' ('+T.length+')':''}</b><button class="btn g" data-act="tsk_new">＋ مهمة</button></div>${T.length?T.slice(0,10).map(i=>`<div class="tkr ${tskLate(i)?'late':''}"><div class="tkm" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${(TSK_ST[i.task.st]||TSK_ST.todo)[1]} · ${tskWhen(i)}</small></div><div class="tks">${i.task.st==='todo'?`<button data-act="tsk_st" data-from="list" data-id="${i.id}" data-k="doing">◐ بدأت</button>`:''}<button class="on" data-act="tsk_st" data-from="list" data-id="${i.id}" data-k="done">✓ أنجزت</button></div></div>`).join(''):'<div class="none">لا مهام مفتوحة ✓</div>'}</div>`+(F.length?`<div class="card"><b>🔔 متابعات الأفكار</b>${F.map(i=>`<div class="tkr ${fuDue(i)?'late':''}"><div class="tkm" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${fuLabel(i)}${i.fu.next?' · '+esc(i.fu.next):''}</small></div><div class="tks"><button data-act="fu_done" data-id="${i.id}">✓ تمت</button><button data-act="fu_snz" data-id="${i.id}">+٧ أيام</button></div></div>`).join('')}</div>`:'')
  +(ev.length?`<div class="card"><b>📅 مواعيد اليوم</b>${ev.slice(0,8).map(e=>`<div class="tkr"><div class="tkm"><b>${e.allDay?'طوال اليوم':nf({hour:'numeric',minute:'2-digit'}).format(new Date(e.start))} · ${esc(e.title)}</b></div></div>`).join('')}</div>`:'');
 const body=sec('st',st)+sec('lib',lib)+sec('me',me);
 return `<button class="lbk" data-act="nav_back"><span class="lbi">${ic('chev')}</span>${NAV.length&&NAV[NAV.length-1].tab!=='home'?'رجوع':'رجوع إلى الرئيسية'}</button><div class="scroll nbs"><span class="chip ${!k?'on':''}" data-act="ibx_tab" data-k="">الكل ${R.reduce((s,r)=>s+(r.v||1),0)}</span>${Object.entries(IBX_CAT).map(([c,[e,n]])=>`<span class="chip ${k===c?'on':''}" data-act="ibx_tab" data-k="${c}">${e} ${n} ${cnt(c)}</span>`).join('')}</div>
 ${body||'<div class="empty">لا شيء ينتظرك هنا الآن ✓</div>'}`}
function inboxBan(){if(!S.inbox)return '';const L=S.items.filter(i=>!isVault(i));const P=L.filter(pendHas).length,Sr=L.filter(inSort).length,w=wkCfg();
 return `<div class="shban ibxban"><span class="shemo">📥</span><div class="sht"><b>بانتظار متابعتك</b><small>ما صنّفه التطبيق بثقة متوسطة أو أنتجه ويحتاج اعتمادك، وما بقي بلا تصنيف</small></div></div>
 <div class="scroll nbs"><span class="chip ${S.inbox==='a'?'on':''}" data-act="inbox" data-k="a">الكل ${P+Sr}</span><span class="chip ${S.inbox==='p'?'on':''}" data-act="inbox" data-k="p">⏳ للاعتماد ${P}</span><span class="chip ${S.inbox==='s'?'on':''}" data-act="inbox" data-k="s">🧺 للفرز ${Sr}</span></div>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin:0 0 10px">${P&&S.inbox!=='s'?`<button class="btn s" data-act="pnd_all">✓ اعتمد كل ما للاعتماد</button>`:''}${Sr&&S.inbox!=='p'?`<button class="btn ai" data-act="srt_open">✨ فرز</button>`:''}<button class="btn g" data-act="wk_day">🗓 يوم المراجعة: ${WK_D[w.d]}</button>${wkDue()?`<button class="btn s" data-act="wk_done">أنهيت مراجعة الأسبوع ✓</button>`:''}</div>`}
function pendUndo(i,k){const p=(i.pend||{})[k];if(!p)return;
 if(k==='cls'&&p.from)moveItem(i,{field:p.from.f,notebook:p.from.nb,topic:p.from.tp},'إرجاع');
 if(k==='sci'){if(p.ot!=null)i.text=p.ot;if(p.oti!=null)i.title=p.oti;i.media=(i.media||[]).filter(m=>m.n!=='بطاقة علمية')}
 if(k==='ttl')i.title=p.ot||'';pendClr(i,k)}
function pendOk(i,k){const ks=k?[k]:Object.keys(i.pend||{});if(ks.includes('cls')){try{clsLearn(i.text,{field:i.field,notebook:i.notebook,topic:i.topic},null,true)}catch(e){}}ks.forEach(x=>pendClr(i,x))}
function goInbox(k){if(S.tab!=='lib')libFrom();S.tab='lib';S.inbox=k||'a';S.fieldF='';S.nbF='';S.topicF='';S.q='';S.sciShow=null;S.selMode=false;closeSheet();window.scrollTo(0,0);render()}
const row=i=>({id:i.id,user_id:user.id,media:i.media||[],icon:i.icon||'',title:i.title||'',source_app:i.source_app||'',source_ref:i.source_ref||null,text:i.text,type:i.type,field:i.field,notebook:i.notebook||'',degree:i.degree,source:i.source,author:i.author,volume:i.volume,topic:i.topic,tags:i.tags,subj:i.subj||'',form:i.form||'',links:i.links||[],sources:i.sources||[],src_state:i.src_state||'',bio:i.bio||null,ref:refHas(i.ref)?i.ref:null,fu:i.fu||null,stage:i.stage||'',qa:i.qa&&i.qa.length?i.qa:null,mem:i.mem||null,idea:!!i.idea,fav:!!i.fav,created:i.created,next:i.next,step:i.step,fs_s:i.fs_s==null?null:i.fs_s,fs_d:i.fs_d==null?null:i.fs_d,pr:i.pr||null,pend:pendHas(i)?i.pend:null,lab:i.lab&&i.lab.no?i.lab:null,nat:i.nat||null,task:i.task&&i.task.st?i.task:null,srs:i.srs||'new',ease:i.ease||2.5,ivl:i.ivl||0,reps:i.reps||0,lapses:i.lapses||0,fst:i.fst||null,lst:i.lst||null,bk:(i.bn&&i.bn.length)||i.pro?{bn:i.bn||[],pro:i.pro||null}:null,lp:i.lp&&i.lp.k?i.lp:null});
const unrow=r=>fix({id:r.id,media:r.media||[],icon:r.icon||'',title:r.title||'',source_app:r.source_app||'',source_ref:r.source_ref||null,text:r.text,type:r.type,field:r.field,notebook:r.notebook||'',degree:r.degree,source:r.source,author:r.author,volume:r.volume,topic:r.topic,tags:r.tags,subj:r.subj||'',form:r.form||'',links:r.links||[],sources:Array.isArray(r.sources)?r.sources:[],src_state:r.src_state||'',bio:r.bio&&typeof r.bio==='object'?r.bio:null,ref:r.ref&&typeof r.ref==='object'?r.ref:null,fu:r.fu&&typeof r.fu==='object'?r.fu:null,stage:r.stage||'',qa:Array.isArray(r.qa)?r.qa:[],mem:r.mem&&typeof r.mem==='object'?r.mem:null,idea:r.idea,fav:r.fav,created:Number(r.created),next:Number(r.next),step:r.step,fs_s:r.fs_s==null?null:Number(r.fs_s),fs_d:r.fs_d==null?null:Number(r.fs_d),pr:r.pr||null,pend:r.pend&&typeof r.pend==='object'?r.pend:null,lab:r.lab&&typeof r.lab==='object'?r.lab:null,nat:r.nat||'',task:r.task&&typeof r.task==='object'?r.task:null,srs:r.srs||'new',ease:Number(r.ease)||2.5,ivl:Number(r.ivl)||0,reps:r.reps||0,lapses:r.lapses||0,fst:r.fst?Number(r.fst):null,lst:r.lst?Number(r.lst):null,bn:r.bk&&Array.isArray(r.bk.bn)?r.bk.bn:[],pro:r.bk&&r.bk.pro||null,lp:r.lp&&typeof r.lp==='object'?r.lp:null});
const sig=i=>JSON.stringify(unrow(row(i)));
let saveT=null,driveT=null;
function save(){S.items.forEach(i=>{if(!String(i.notebook||'').trim()&&!isVault(i)&&i.field!==VAULT_LIB){i.field='صندوق الأفكار';i.notebook=SORT_SH}});persistLocal();
 if(cloud&&user)sync();
 clearTimeout(driveT);driveT=setTimeout(()=>driveAuto(),12000);clearTimeout(srcTm);srcTm=setTimeout(()=>srcSweep(),1500)}
var srcTm=null;
async function sync(){
 if(busy){setTimeout(sync,700);return}busy=true;
 try{
  const up=S.items.filter(i=>sig(i)!==synced[i.id]).map(row);
  for(let k=0;k<up.length;k+=300){const part=up.slice(k,k+300);const {error}=await sb.from('fawaid').upsert(part);if(error)throw error;part.forEach(r=>synced[r.id]=JSON.stringify(unrow(r)))}
  const ids=new Set(S.items.map(i=>i.id).concat(VAULT.items.map(i=>i.id)));const gone=Object.keys(synced).filter(id=>!ids.has(id));
  if(gone.length){const {error}=await sb.from('fawaid').delete().in('id',gone);if(error)throw error;try{await sb.from('fawaid_tomb').upsert(gone.map(id=>({id,user_id:user.id,reason:'app'})))}catch(e){}gone.forEach(id=>delete synced[id])}
  cstat='ok';
 }catch(e){cstat='err';console.error(e)}
 busy=false;chrome();
}
async function pull(){
 let data=[],error=null;for(let from=0;;from+=1000){const r=await sb.from('fawaid').select('*').order('created').order('id').range(from,from+999);if(r.error){error=r.error;break}data=data.concat(r.data||[]);if(!r.data||r.data.length<1000)break}
 PULLED=true;if(error){cstat='err';console.error(error);return}
 await prefsLoad();const remote=data.map(unrow);synced={};remote.forEach(r=>synced[r.id]=sig(r));
 let tomb=new Set();try{for(let from=0;;from+=1000){const t=await sb.from('fawaid_tomb').select('id').range(from,from+999);if(t.error||!t.data)break;t.data.forEach(x=>tomb.add(x.id));if(t.data.length<1000)break}}catch(e){}
 const rids=new Set(remote.map(r=>r.id));const lo=S.items.filter(i=>!rids.has(i.id)&&!tomb.has(i.id));
 const all=remote.concat(lo);VAULT.items=all.filter(isVault);S.items=VAULT.open?all:all.filter(i=>!isVault(i));persistLocal(all);
 cstat='ok';LAST_PULL=Date.now();if(lo.length)sync();setTimeout(()=>srcSweep(),1200);try{srsMigrate()}catch(e){}setTimeout(()=>{try{pwAuto()}catch(e){}},4000);setTimeout(()=>{try{lcResume()}catch(e){}},5000);setTimeout(()=>{try{pushBoot()}catch(e){}},2500);setTimeout(()=>{try{uniLogoTrimOld()}catch(e){}},3500);
}
let LAST_PULL=0,REFR=false;
async function refreshNow(force){if(REFR||!cloud||!user||!navigator.onLine)return;if(!force&&Date.now()-LAST_PULL<45000)return;REFR=true;
 try{let w=0;while(busy&&w<40){await new Promise(r=>setTimeout(r,250));w++}if(S.items.some(i=>sig(i)!==synced[i.id]))await sync();await pull();
  const ae=document.activeElement,typing=ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName),sheet=$('#sheet')&&$('#sheet').classList.contains('on');
  /* نص مكتوب في الصفحة لم يُحفظ بعد: لا يُعاد الرسم فوقه (3.40) */
  const draft=[...document.querySelectorAll('#app textarea,#app input:not([type]),#app input[type=text]')].some(e=>e.value!==e.defaultValue&&e.value.trim());
  if(!typing&&!sheet&&!draft){const y=window.scrollY;render();requestAnimationFrame(()=>window.scrollTo(0,y))}else S.pendR=true}catch(e){}REFR=false}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshNow()});window.addEventListener('pageshow',e=>{if(e.persisted)refreshNow()});
async function login(signup){
 const email=$('#a_email').value.trim(),password=$('#a_pass').value;
 if(!email||password.length<6){toast('أدخل بريداً صحيحاً وكلمة مرور من 6 أحرف فأكثر');return}
 const r=signup?await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin}}):await sb.auth.signInWithPassword({email,password});
 if(r.error){const m=r.error.message||'';const ar=/already registered|already exists/i.test(m)?'هذا البريد مسجّل من قبل. اضغط «دخول» بكلمة المرور نفسها، وإن لم يُؤكَّد بعد فاضغط «أعد إرسال رسالة التأكيد».':/not confirmed/i.test(m)?'لم يُؤكَّد بريدك بعد. افتح رسالة التأكيد في بريدك (وانظر في Spam)، أو اضغط «أعد إرسال رسالة التأكيد».':/invalid login|invalid credentials/i.test(m)?'البريد أو كلمة المرور غير صحيحة.':/rate limit|too many|security purposes/i.test(m)?'طلبات كثيرة في وقت قصير. انتظر دقيقة ثم حاول.':/password/i.test(m)?'كلمة المرور ضعيفة: اجعلها 6 أحرف فأكثر.':m;authMsg(ar,true);return}
 if(signup&&r.data.user&&Array.isArray(r.data.user.identities)&&!r.data.user.identities.length){authMsg('هذا البريد له حساب من قبل. اضغط «دخول» بكلمة المرور نفسها.',true);return}
 if(!r.data.session){authMsg('أُنشئ حسابك ✓ وأرسلنا رسالة تأكيد إلى '+email+'. افتحها واضغط الرابط (وانظر في Spam إن لم تجدها)، ثم ارجع هنا واضغط «دخول».');return}
 user=r.data.session.user;rememberUser(user);await pull();await probeAI();render();socFinish()
}
function authMsg(t,err){const el=$('#a_msg');if(el){el.textContent=t;el.style.display='block';el.style.borderColor=err?'#f87171':'#34d399'}else toast(t)}
async function resendConf(){const email=$('#a_email').value.trim();if(!email){authMsg('اكتب بريدك أولاً',true);return}const r=await sb.auth.resend({type:'signup',email,options:{emailRedirectTo:location.origin}});authMsg(r.error?(/rate|security/i.test(r.error.message)?'انتظر دقيقة ثم أعد المحاولة.':r.error.message):'أُعيد إرسال رسالة التأكيد إلى '+email+'.',!!r.error)}
async function logout(){/* تسجيل الخروج يمسح بيانات النمو والإعدادات من الجهاز بعد رفع ما لم يُرفع، ويبقيها إن تعذّر الرفع حتى لا تضيع (v2.48) */try{if(prPend())await prefsSave()}catch(e){}await sb.auth.signOut();try{vaultLock(false);FIN.chat=[];ASTS.draft.fin=''}catch(e){}if(!prPend()){try{['prefs','prefsAt'].forEach(k=>localStorage.removeItem(k))}catch(e){}PREFS={libs:[],shelves:{},subs:{}};PR_SNAP=prClone(PREFS)}user=null;try{localStorage.removeItem('lastUser')}catch(e){};S.cal=null;try{localStorage.removeItem('calCache')}catch(e){};S.items=[];closeSheet();render()}
/* ---------- AI (via /api/ai) ---------- */
async function probeAI(){try{const r=await fetch('/api/ai');const j=await r.json();S.aiOn=!!(j&&j.configured&&cloud&&user)}catch(e){S.aiOn=false}}
/* إذا خرج التطبيق إلى الخلفية أثناء طلب الذكاء قطع iOS الاتصال («Load failed»)؛ نعيد المحاولة تلقائياً عند العودة */
let AI_HID=0,NT_CTX=null;document.addEventListener('visibilitychange',()=>{if(document.hidden)AI_HID=Date.now()});
const aiVisible=()=>document.hidden?new Promise(r=>{const f=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',f);r()}};document.addEventListener('visibilitychange',f)}):Promise.resolve();
async function ai(mode,payload,_try){
 const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;const t0=Date.now();let r;
 try{r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode,payload})})}
 catch(e){NT_CTX={t:Date.now(),d:'طلب الذكاء «'+mode+'» · لم يصل الرد من الخادم ('+(e.message||e)+')'+((_try||0)?' · بعد إعادة المحاولة':'')};const bg=document.hidden||AI_HID>=t0;if((_try||0)<2&&(bg||!navigator.onLine||(_try||0)<1)){if(bg)toast('انقطع الاتصال لأن التطبيق خرج إلى الخلفية، سأكمل حين تعود');await aiVisible();await new Promise(z=>setTimeout(z,600));return ai(mode,payload,(_try||0)+1)}
  throw new Error(navigator.onLine?'انقطع الاتصال بالخادم، حاول مرة أخرى وأبقِ التطبيق مفتوحاً حتى ينتهي':'لا يوجد اتصال بالإنترنت')}
 const j=await r.json().catch(()=>({error:'رد غير مفهوم من الخادم ('+r.status+')'}));if(!r.ok){NT_CTX={t:Date.now(),d:'طلب الذكاء «'+mode+'» · ردّ الخادم برمز '+r.status+' · '+(j.error||'')};throw new Error(j.error||'خطأ')}return j.text;
}
/* قراءة JSON من رد الذكاء بتسامح: يزيل أسوار الشيفرة، وإن انقطع الرد في منتصفه أغلق الأقواس والنصوص المفتوحة */
function jsonFix(t){let out='',st=[],q=false,esc=false;for(const ch of t){out+=ch;if(q){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch==='"')q=false;continue}if(ch==='"')q=true;else if(ch==='{'||ch==='[')st.push(ch==='{'?'}':']');else if(ch==='}'||ch===']')st.pop()}
 if(q)out+='"';out=out.replace(/[,:\s]+$/,'').replace(/,\s*"[^"]*"$/,'');while(st.length)out+=st.pop();return out.replace(/,(\s*[}\]])/g,'$1')}
const parseJSON=t=>{t=String(t||'').replace(/```(?:json)?/gi,'');const a=t.indexOf('{');if(a<0)return null;const b=t.lastIndexOf('}');
 if(b>a){try{return JSON.parse(t.slice(a,b+1))}catch(e){}}try{return JSON.parse(jsonFix(t.slice(a)))}catch(e){NT_CTX={t:Date.now(),d:'قراءة رد الذكاء · الرد ناقص أو غير صالح ('+t.length+' حرفاً) · '+(e.message||e)};throw new Error('جاء رد الذكاء ناقصاً، أعد المحاولة')}};
/* ---------- local smart suggestions ---------- */
const KW={
 'الشريعة الإسلامية':'فقه حديث ايه اية تفسير الله رسول نبي فتوي شرع قرءان قران صلاه زكاه اصول مقاصد سنه فقيه صحابي سلف دعاء ذكر',
 'القانون':'ماده قانون محكمه دعوي تنفيذ قضايي تشريع نقض استيناف قاضي مرافعات اجراءات طعن دستور حضانه نفقه',
 'علم النفس':'نفس نفسي سلوك مشاعر قلق اضطراب علاج وجدان معرفي ذات شخصيه صدمه اكتياب انفعال ارشاد نمو',
 'علم الاجتماع':'مجتمع اجتماع اجتماعي ظاهره احصاء دراسه طبقه ثقافه',
 'الأسرة':'زواج زوج زوجه طلاق اسره اسري حضانه خلاف صلح ابناء اولاد تربيه طفل مراهق والدين بيت',
 'الفلسفة والفكر':'فكر فلسفه فيلسوف حضاره نهضه اصلاح منهج رؤيه وعي معرفه ابستمولوجيا',
 'اللغة والبلاغة':'لغه نحو صرف بلاغه اعراب معجم فروق كلمه لفظ',
 'الآداب والرقائق والحكمة':'زهد رقائق قلب اداب اخلاق قيم فضيله حكمه مثل شعر بيت قصيده موعظه توبه',
 'التاريخ والسير والأعلام':'تاريخ سيره غزوه صحابي تابعي ترجمه سير اعلام امام دوله خلافه حضاره',
 'التنمية البشرية':'تطوير مهاره عاده تحفيز نجاح هدف انتاجيه قياده تخطيط تدريب كوتشنج',
 'الاقتصاد وإدارة الأعمال':'اقتصاد مال اداره شركه مشروع ريادي تسويق مبيعات استثمار ميزانيه'};
const KWT=Object.fromEntries(Object.entries(KW).map(([k,v])=>[k,new Set(v.split(' '))]));
function mostCommon(arr){const m={};arr.filter(Boolean).forEach(x=>m[x]=(m[x]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function suggest(text,exclude){
 const t=toks(text),res={field:'',notebook:'',type:'',degree:'',topic:'',tags:[],source:'',volume:'',related:[]};
 if(!text.trim())return res;
 let best='',bs=0;for(const [f,set] of Object.entries(KWT)){let s=0;t.forEach(w=>{if(set.has(w))s++});if(s>bs){bs=s;best=f}}
 res.field=best;
 const raw=text;
 if(/تغريد|@\w|x\.com|twitter/i.test(raw))res.type='تغريدة';
 else if(/مادة\s*\(?\d+|قانون\s+اتحادي|نص\s+المادة/.test(raw))res.type='نص تشريعي';
 else if(/الطعن\s+رقم|محكمة\s+(النقض|التمييز|الاستئناف)/.test(raw))res.type='حكم قضائي';
 else if(/محاضر/.test(raw))res.type='محاضرة';
 else if(/ص\s*\d+|الجزء|ط\d|كتاب|\(\s*\d+\s*\/\s*\d+\s*\)/.test(raw))res.type='كتاب';
 else if(/قال لي|محادث|سألني/.test(raw))res.type='محادثة';
 const q=raw.match(/(?:^|\n)\s*[—–-]{1,2}\s*(.+)$/m);
 if(q){const line=q[1].trim();const pg=line.match(/(?:ص|ج|الجزء|الصفحة)\s*[\d\u0660-\u0669\/\-]+.*$/);if(pg)res.volume=pg[0].trim();res.source=line.replace(pg?pg[0]:'','').replace(/[،,\s]+$/,'').trim();if(!res.type)res.type='كتاب'}
 res.degree=q||/^["«“]/.test(raw.trim())?'نص منقول':(/لخص|خلاصة|ملخص/.test(raw)?'تلخيص':'فكرة | خاطرة');
 const sims=S.items.filter(i=>!exclude||i.id!==exclude).map(i=>({i,s:jac(t,toks(i.text+' '+i.topic+' '+i.tags))})).filter(x=>x.s>0.1).sort((a,b)=>b.s-a.s);
 res.related=sims.slice(0,4).map(x=>x.i);
 const near=sims.slice(0,5).map(x=>x.i);
 if(!res.field&&near.length)res.field=mostCommon(near.map(i=>i.field))[0]||'';
 res.notebook=res.field?(mostCommon(near.filter(i=>i.field===res.field).map(i=>i.notebook))[0]||''):'';
 res.topic=(mostCommon(near.map(i=>i.topic))[0])||(res.field?mostCommon(S.items.filter(i=>i.field===res.field).map(i=>i.topic))[0]||'':'');
 const freq={};t.forEach(w=>freq[w]=(freq[w]||0)+1);
 res.tags=t.filter(w=>w.length>3).sort((a,b)=>b.length-a.length).slice(0,3);
 return res;
}
/* ---------- helpers ---------- */
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
const topics=()=>{const t=mostCommon(S.items.map(i=>i.topic).filter(Boolean));Object.values(PREFS.subs||{}).forEach(a=>(a||[]).forEach(n=>{if(!t.includes(n))t.push(n)}));return t};
const srcLine=i=>[i.author,i.source,i.volume].filter(Boolean).join('، ');
/* ---------- حقول التوثيق بحسب نوع الفائدة ---------- */
const edTxt=e=>{e=String(e).replace(/^(ط|الطبعة)\s*/,'').trim();return /^[0-9٠-٩]/.test(e)?'ط'+e:'الطبعة '+e};
const REF_F={
 'كتاب':[['author','المؤلف'],['title','عنوان الكتاب'],['editor','المحقق / المترجم'],['edition','الطبعة'],['publisher','الناشر'],['place','مكان النشر'],['year','سنة النشر'],['vol','الجزء'],['page','الصفحة']],
 'بحث/مقال':[['author','الباحث / الكاتب'],['title','عنوان البحث أو المقال'],['journal','المجلة / الموقع'],['vol','المجلد'],['issue','العدد'],['year','السنة'],['pages','الصفحات'],['url','الرابط']],
 'آية':[['sura','السورة'],['aya','رقم الآية']],
 'حديث':[['src','المصدر (الكتاب)'],['no','رقم الحديث'],['editor','المحقق (لغير الصحيحين)'],['grade','درجة الحديث (لغير الصحيحين)'],['narr','الراوي']],
 'نص تشريعي':[['country','الدولة'],['law','اسم القانون أو المرسوم'],['no','رقمه'],['year','سنته'],['art','رقم المادة']],
 'حكم قضائي':[['court','المحكمة'],['no','رقم الطعن / الدعوى'],['year','السنة القضائية'],['date','تاريخ الجلسة'],['bench','الدائرة']],
 'محاضرة':[['author','المحاضر'],['title','عنوان المحاضرة'],['event','الجهة / المناسبة'],['date','التاريخ'],['url','الرابط']],
 'تغريدة':[['author','صاحب الحساب'],['handle','المعرّف'],['date','التاريخ'],['url','الرابط']],
 _:[['author','القائل / المؤلف'],['title','المصدر'],['vol','الجزء والصفحة']]};
const refKeys=t=>REF_F[t]||REF_F._;
const hadSrc=x=>{x=String(x||'').trim();if(/^(مسلم|الإمام مسلم)$/.test(x))return 'صحيح مسلم';if(/^(البخاري|الإمام البخاري)$/.test(x))return 'صحيح البخاري';return x};
const isSahih=x=>/صحيح\s*(مسلم|البخاري)|^(مسلم|البخاري)$|متفق عليه/.test(String(x||'').trim());
function hadCite(g){const src=hadSrc(g('src')),no=g('no')?`رقم (${g('no')})`:'';if(isSahih(g('src')))return [src,no].filter(Boolean).join('، ')+'.';
 const gr=g('grade');return [src,g('editor')?'تحقيق: '+g('editor'):'',no,g('narr')?'من حديث '+g('narr').replace(/^عن\s*/,''):'',gr?(/^(و?(صحّ?حه|حسّ?نه|ضعّ?فه|قال)|إسناده)/.test(gr)?gr:'درجته: '+gr):''].filter(Boolean).join('، ')+'.'}
const refHas=r=>!!r&&Object.values(r).some(v=>String(v||'').trim());
function refLegacy(t,r){const g=k=>String((r||{})[k]||'').trim(),J=(...a)=>a.filter(Boolean).join('، ');
 switch(REF_F[t]?t:'_'){
  case 'كتاب':return{author:g('author'),source:J(g('title'),g('editor')?'تحقيق: '+g('editor'):'',g('edition')?edTxt(g('edition')):'',g('publisher'),g('place'),g('year')),volume:J(g('vol')?'ج'+g('vol').replace(/^ج\s*/,''):'',g('page')?'ص '+g('page').replace(/^ص\s*/,''):'')};
  case 'بحث/مقال':return{author:g('author'),source:J(g('title'),g('journal')),volume:J(g('vol')?'مج '+g('vol'):'',g('issue')?'ع '+g('issue'):'',g('year'),g('pages')?'ص '+g('pages'):'',g('url'))};
  case 'آية':return{author:'',source:g('sura')?'سورة '+g('sura').replace(/^سورة\s*/,''):'',volume:g('aya')?'الآية '+g('aya'):''};
  case 'حديث':{const sh=isSahih(g('src'));return{author:'',source:J(hadSrc(g('src')),!sh&&g('editor')?'تحقيق: '+g('editor'):''),volume:J(g('no')?`رقم (${g('no')})`:'',sh?'':g('grade'))}}
  case 'نص تشريعي':return{author:g('country'),source:g('law')+(g('no')?` رقم (${g('no')})`:'')+(g('year')?` لسنة ${g('year')}`:''),volume:g('art')?`المادة (${g('art')})`:''};
  case 'حكم قضائي':return{author:'',source:J(g('court'),g('bench')),volume:J(g('no')?`الطعن رقم (${g('no')})`+(g('year')?` لسنة ${g('year')}`:''):(g('year')?'لسنة '+g('year'):''),g('date')?'جلسة '+g('date'):'')};
  case 'محاضرة':return{author:g('author'),source:J(g('title'),g('event')),volume:J(g('date'),g('url'))};
  case 'تغريدة':return{author:g('author'),source:g('handle'),volume:J(g('date'),g('url'))};
  default:return{author:g('author'),source:g('title'),volume:g('vol')}}}
function refFieldsHTML(t,r){r=r||{};return `<div class="two refg">${refKeys(t).map(([k,n])=>`<div${['title','law','court','journal','url'].includes(k)?' class="wide"':''}><label class="l">${n}</label><input class="f rf" data-k="${k}" value="${esc(r[k]||'')}"${k==='url'?' dir="ltr"':''}></div>`).join('')}</div>`}
function readRef(){const o={};document.querySelectorAll('#c_ref .rf').forEach(el=>{const v=el.value.trim();if(v)o[el.dataset.k]=v});return o}
function refSync(){const r=readRef();if(!refHas(r))return;const L=refLegacy($('#c_type').value,r);[['c_author','author'],['c_source','source'],['c_volume','volume']].forEach(([id,k])=>{const el=$('#'+id);if(el){el.value=L[k];dirty.add(id)}});const pv=$('#c_refpv');if(pv)pv.textContent=srcLine(L)?'— '+srcLine(L):''}
let capRef=null;

let _lk='';function listLim(l){const k=[S.fieldF,S.nbF,S.topicF,S.q,S.tab].join('|');if(k!==_lk){_lk=k;S.lim=60}S.lim=S.lim||60;return S.lim}
function hl(t,term){t=esc(t);if(!term)return t;const w=esc(term.trim().split(/\s+/)[0]);if(!w)return t;try{return t.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),m=>`<span class="hl">${m}</span>`)}catch(e){return t}}
function matches(i){
 if(S.sciShow&&!S.sciShow.includes(i.id))return false;
 if(S.inbox){if(!inboxIt(i))return false;if(S.inbox==='p'&&!pendHas(i))return false;if(S.inbox==='s'&&!inSort(i))return false}
 if(S.favV&&!i.fav)return false;
 if(S.fieldF&&i.field!==S.fieldF)return false;
 if(S.nbF&&i.notebook!==S.nbF)return false;
 if(S.stF&&stageOf(i)!==S.stF)return false;
 if(S.ageF&&!ageHit(i,S.ageF))return false;
 if(S.subjF&&!subjOf(i).includes(S.subjF))return false;
 if(S.formF&&i.form!==S.formF)return false;
 if(S.topicF&&!(i.topic===S.topicF||i.topic.startsWith(S.topicF+' >')||i.topic.startsWith(S.topicF+'>')))return false;
 if(S.q){const n=norm([i.title,i.text,i.source,i.author,i.topic,i.tags,i.subj,i.form,i.field,i.notebook,i.type].join(' '));return norm(S.q).split(/\s+/).every(w=>n.includes(w))}
 return true}

/* الوضع الليلي في «تحرير صحفي» (v2.42) */
const edDark=()=>document.documentElement.dataset.edn==='1';
function edDarkSet(on){const h=document.documentElement;if(on)h.dataset.edn='1';else delete h.dataset.edn;try{localStorage.setItem('edDark',on?'1':'0')}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m&&h.dataset.skin==='ed')m.content=on?'#121212':'#FFFFFF';const b=document.querySelector('#top [data-act=theme]');if(b){b.innerHTML=ic(on?'sun':'moon');b.setAttribute('aria-label',on?'الوضع النهاري':'الوضع الليلي')}}
