'use strict';
const KEY='mustawda_alfawaid_v3', OLD=['mustawda_alfawaid_v1','jami_alfawaid_v1'];
const CFG=window.APP_CONFIG||{};
const SHELVES=[
 {n:'الشريعة الإسلامية',c:'#34D399',nb:['المصطلحات والمفاهيم','الفقه وأصوله','الحديث النبوي','آثار الصحابة والسلف','التفسير والتدبر','الفتاوى','العقيدة والتوحيد','الأديان والتيارات الفكرية','الأدعية والأذكار']},
 {n:'الآداب والرقائق والحكمة',c:'#2DD4BF',nb:['المصطلحات والمفاهيم','الزهد والرقائق','الآداب والفضائل','الحِكم والأمثال','الشعر والأدب']},
 {n:'القانون',c:'#60A5FA',nb:['المصطلحات والمفاهيم','المدخل لدراسة القانون','المرافعات المدنية','التنفيذ','الأحوال الشخصية','الإثبات','القانون المدني','القانون العام والجنائي','الوساطة والصلح','الصياغة والمهارات القانونية','أحكام قضائية مختارة','فوائد قانونية عامة']},
 {n:'علم النفس',c:'#A78BFA',nb:['المصطلحات والمفاهيم','علم النفس العام','الصحة النفسية','الإرشاد والعلاج النفسي','العلاج الواقعي ونظرية الاختيار','علم نفس النمو']},
 {n:'الأسرة',c:'#FB7185',nb:['المصطلحات والمفاهيم','التوجيه الأسري','الإرشاد الزواجي والعلاقات','مبادئ جوتمان','تربية الأبناء','قضايا الأسرة والمجتمع','إشراقات أسرية في القرآن']},
 {n:'علم الاجتماع',c:'#22D3EE',nb:['المصطلحات والمفاهيم','علم الاجتماع العام','الظواهر الاجتماعية','دراسات وإحصائيات']},
 {n:'الفلسفة والفكر',c:'#818CF8',nb:['المصطلحات والمفاهيم','الفلسفة','الفكر والإصلاح','الإعصار الفكري','المعرفة والتفكير']},
 {n:'اللغة والبلاغة',c:'#FBBF24',nb:['المصطلحات والمفاهيم','النحو والصرف','البلاغة','المعاجم والفروق اللغوية']},
 {n:'التاريخ والسير والأعلام',c:'#D6A770',nb:['المصطلحات والمفاهيم','السيرة النبوية','الصحابة والتابعون','التاريخ الإسلامي','التاريخ العام والحضارات','تراجم الأعلام والشخصيات']},
 {n:'التنمية البشرية',c:'#FB923C',nb:['المصطلحات والمفاهيم','تطوير الذات','مهارات الحياة','القيادة والتخطيط','التدريب والكوتشنج','تمارين وتطبيقات']},
 {n:'الاقتصاد وإدارة الأعمال',c:'#A3E635',nb:['المصطلحات والمفاهيم','الإدارة','ريادة الأعمال','الاقتصاد والمال']},
 {n:'مكتبتي الخاصة',c:'#FDE68A',nb:['الملخصات','كتاباتي ومقالاتي','مؤلفاتي وأبحاثي','تغريداتي','منشوراتي في إنستغرام','أرشيف المنشورات','مقالاتي في سبستيك','الهوية والرؤية والمنهج','برنامج البيت السعيد','مجتمعاتي ومبادراتي','الكتب والرغبات المعرفية','روابط وبرامج']},
 {n:'صندوق الأفكار',c:'#94A3B8',nb:['الأفكار السريعة','أفكار للمتابعة','للفرز','أفكار جديدة','خزنة الأفكار الإبداعية','تساؤلات','المهام']}];
const DOMAINS=SHELVES;
/* ---------- رموز المكتبات والرفوف ---------- */
const LIB_E={'الشريعة الإسلامية':'🕌','القانون':'⚖️','علم النفس':'🧠','الأسرة':'🏡','علم الاجتماع':'🌍','الفلسفة والفكر':'🦉','الآداب والرقائق والحكمة':'🌿','اللغة والبلاغة':'🖋️','التاريخ والسير والأعلام':'📜','التنمية البشرية':'🌱','الاقتصاد وإدارة الأعمال':'📈','مكتبتي الخاصة':'🗂️','صندوق الأفكار':'💡'};
const SHELF_E={'الفقه وأصوله':'📗','الحديث النبوي':'📿','آثار الصحابة والسلف':'🕯️','التفسير والتدبر':'📖','الفتاوى':'🗣️','العقيدة والتوحيد':'✨','الأديان والتيارات الفكرية':'🧭','الأدعية والأذكار':'🤲','الزهد والرقائق':'🌙','الآداب والفضائل':'🌿','الحِكم والأمثال':'💎','الشعر والأدب':'🎼','السيرة النبوية':'🕋','الصحابة والتابعون':'🕯️','التاريخ الإسلامي':'🏺','التاريخ العام والحضارات':'🏛️','تراجم الأعلام والشخصيات':'👤','النحو والصرف':'🔤','البلاغة':'🖋️','المعاجم والفروق اللغوية':'📚',
'المدخل لدراسة القانون':'📘','المرافعات المدنية':'🏛️','التنفيذ':'🔨','الأحوال الشخصية':'💍','الإثبات':'🔍','القانون المدني':'📜','القانون العام والجنائي':'🛡️','الوساطة والصلح':'🤝','الصياغة والمهارات القانونية':'✍️','أحكام قضائية مختارة':'🧑‍⚖️','فوائد قانونية عامة':'📌',
'علم النفس العام':'🧠','الصحة النفسية':'💚','الإرشاد والعلاج النفسي':'🛋️','العلاج الواقعي ونظرية الاختيار':'🎯','علم نفس النمو':'🌿',
'التوجيه الأسري':'🧭','الإرشاد الزواجي والعلاقات':'💞','مبادئ جوتمان':'🔗','تربية الأبناء':'👨‍👧','قضايا الأسرة والمجتمع':'🏘️','إشراقات أسرية في القرآن':'🌅',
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
const EN_MAP={'فوائد شرعية وفقهية':['الشريعة الإسلامية','الفقه وأصوله'],'آحاديث نبوية':['الشريعة الإسلامية','الحديث النبوي'],'آثار الصحابة وأقوال السلف':['الشريعة الإسلامية','آثار الصحابة والسلف'],'تأملات ووقفات مع كلام الله':['الشريعة الإسلامية','التفسير والتدبر'],'أشراقات أسرية في كلام رب البرية':['الأسرة','إشراقات أسرية في القرآن'],'فتاوى شرعية':['الشريعة الإسلامية','الفتاوى'],'فوائد في العقيدة والأديان والتيارات الفكرية':['الشريعة الإسلامية','','*'],'آداب وفضائل ورقائق':['الآداب والرقائق والحكمة','','*'],'أدعية وأوراد':['الشريعة الإسلامية','الأدعية والأذكار'],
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
let PREFS=(()=>{try{return JSON.parse(localStorage.getItem('prefs')||'null')||{libs:[],shelves:{},subs:{}}}catch(e){return {libs:[],shelves:{},subs:{}}}})();
const AUTH_LIB='مداد التأليف';const VAULT_LIB='المكتبة الشخصية',VAULT_OLD='الخزانة الخاصة',VAULT_SH=['ملفي الذاتي','اليوميات والامتنان','البيت','المالية والتركة','الصحة','خاص','المشتريات'];const VAULT={open:false,items:[],t:null};
const isVault=i=>!!i&&(i.field===VAULT_OLD||(i.field===VAULT_LIB&&VAULT_SH.includes(i.notebook)));
async function pinHash(pin,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+'|'+pin+'|moeen-vault'));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function vaultArm(){clearTimeout(VAULT.t);VAULT.t=setTimeout(()=>vaultLock(true),5*60000)}
function vaultOpen(){VAULT.open=true;const ids=new Set(S.items.map(i=>i.id));VAULT.items.forEach(i=>{if(!ids.has(i.id))S.items.push(i)});vaultArm();const st=mapSt();if(!st.L.includes(VAULT_LIB)){st.L.push(VAULT_LIB);mapSave(st)}render();toast('فُتحت الرفوف الخاصة 🔓')}
function vaultLock(auto){if(!VAULT.open)return;VAULT.open=false;try{FIN.tx=[];FIN.ob=[];FIN.loaded=false;FIN.pv=null;FIN.rev=[];FIN.chat=[];FIN.pulled=0;FIN.inboxN=0}catch(e){}clearTimeout(VAULT.t);VAULT.items=S.items.filter(isVault).concat(VAULT.items.filter(v=>!S.items.some(i=>i.id===v.id)));S.items=S.items.filter(i=>!isVault(i));
 const sh=document.getElementById('sheet');if(sh&&sh.classList.contains('on'))closeSheet();render();if(auto)toast('أُقفلت الرفوف الخاصة تلقائياً 🔒')}
document.addEventListener('visibilitychange',()=>{if(document.hidden)vaultLock(false)});
['click','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{if(VAULT.open)vaultArm()},{passive:true}));
document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),textarea,[contenteditable=true]'))document.documentElement.classList.add('kbon')});document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches||!a.matches('input,textarea,[contenteditable=true]'))document.documentElement.classList.remove('kbon')},120));
function sheetVault(){const has=!!(PREFS.vault&&PREFS.vault.h);
 openSheet(`<div class="hd"><h2>🔒 الرفوف الخاصة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="spnote" style="margin-bottom:10px">${has?'أدخل رمزك السري لفتح الرفوف الخاصة في «المكتبة الشخصية». تُقفل تلقائياً بعد 5 دقائق من عدم الاستعمال أو عند الخروج من التطبيق.':'أنشئ رمزاً سرياً للرفوف الخاصة في «المكتبة الشخصية» (4 أرقام فأكثر). احفظه جيداً؛ ستحتاجه في كل مرة تفتحها.'}</div>
 <input id="v_pin" class="f" type="password" inputmode="numeric" autocomplete="off" placeholder="الرمز السري" style="text-align:center;font-size:22px;letter-spacing:6px" dir="ltr">
 ${has?'':'<input id="v_pin2" class="f" type="password" inputmode="numeric" autocomplete="off" placeholder="أعد كتابة الرمز" style="text-align:center;font-size:22px;letter-spacing:6px;margin-top:8px" dir="ltr">'}
 <button class="btn s w" style="width:100%;margin-top:12px" data-act="vault_go">${has?'افتح الرفوف الخاصة':'احفظ الرمز وافتح'}</button><div id="v_msg" class="spnote" style="color:#f87171;margin-top:8px"></div></div>`);setTimeout(()=>{const x=$('#v_pin');if(x)x.focus()},250)}
async function vaultGo(){const p=$('#v_pin').value.trim(),m=$('#v_msg');if(!/^\d{4,}$/.test(p)){m.textContent='الرمز أرقام فقط، 4 فأكثر';return}
 if(!(PREFS.vault&&PREFS.vault.h)){if(p!==$('#v_pin2').value.trim()){m.textContent='الرمزان غير متطابقين';return}const salt=crypto.getRandomValues(new Uint32Array(4)).join('-');PREFS.vault={s:salt,h:await pinHash(p,salt)};await prefsSave();closeSheet();vaultOpen();return}
 VAULT.tries=(VAULT.tries||0)+1;if(VAULT.tries>5&&Date.now()-(VAULT.last||0)<60000){m.textContent='محاولات كثيرة؛ انتظر دقيقة';return}VAULT.last=Date.now();
 if(await pinHash(p,PREFS.vault.s)===PREFS.vault.h){VAULT.tries=0;closeSheet();vaultOpen()}else{m.textContent='الرمز غير صحيح';$('#v_pin').value=''}}
function applyPrefs(){(PREFS.libs||[]).forEach(L=>{if(!SHELVES.some(d=>d.n===L.n))SHELVES.splice(SHELVES.length-1,0,{n:L.n,c:L.c||'#94A3B8',nb:[],custom:true});LIB_E[L.n]=L.e||'📁'});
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
async function prefsLoad(){if(!cloud||!user)return;try{const {data,error}=await sb.from('user_prefs').select('data').maybeSingle();if(error)throw error;if(data&&data.data){PREFS=Object.assign({libs:[],shelves:{},subs:{}},data.data);try{localStorage.setItem('prefs',JSON.stringify(PREFS))}catch(e){}applyPrefs();applyEdits();libOrderApply()}}catch(e){console.warn('prefs',e)}}
async function prefsSave(){try{localStorage.setItem('prefs',JSON.stringify(PREFS))}catch(e){}if(!cloud||!user)return;const {error}=await sb.from('user_prefs').upsert({user_id:user.id,data:PREFS,updated_at:new Date().toISOString()});if(error)toast('حُفظ على هذا الجهاز فقط: '+error.message)}
const LIB_COLS=['#F472B6','#F59E0B','#10B981','#38BDF8','#8B5CF6','#EF4444','#14B8A6','#E879F9'];
function sheetNewLib(){openSheet(`<div class="hd"><h2>مكتبة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">اسم المكتبة</label><input id="nl_n" class="f" placeholder="مثل: التربية الإعلامية">
 <label class="l">رمزها</label><input id="nl_e" class="f" value="📁" style="width:90px;text-align:center;font-size:22px">
 <label class="l">لونها</label><div class="row" style="gap:10px;flex-wrap:wrap">${LIB_COLS.map((c,k)=>`<label style="cursor:pointer"><input type="radio" name="nl_c" value="${c}" ${k?'':'checked'} style="display:none"><i class="nlc" style="display:inline-block;width:34px;height:34px;border-radius:50%;background:${c}"></i></label>`).join('')}</div>
 <label class="l">رفوفها (اختياري، رف في كل سطر)</label><textarea id="nl_s" class="f" style="min-height:90px;font-family:inherit;font-size:16px"></textarea>
 <button class="btn s w" style="width:100%;margin-top:14px" data-act="nl_save">إنشاء المكتبة</button></div>`);
 document.querySelectorAll('input[name=nl_c]').forEach(r=>{const up=()=>document.querySelectorAll('.nlc').forEach(i=>i.style.outline=i.previousElementSibling.checked?'3px solid #fff':'none');r.onchange=up;up()})}
async function saveNewLib(){const n=$('#nl_n').value.trim();if(!n){toast('اكتب اسم المكتبة');return}if(SHELVES.some(d=>d.n===n)){toast('توجد مكتبة بهذا الاسم');return}
 const e=$('#nl_e').value.trim()||'📁',c=(document.querySelector('input[name=nl_c]:checked')||{}).value||LIB_COLS[0];
 const sh=[...new Set($('#nl_s').value.split('\n').map(x=>x.trim()).filter(Boolean))];
 PREFS.libs=(PREFS.libs||[]).concat([{n,e,c}]);if(sh.length){PREFS.shelves=PREFS.shelves||{};PREFS.shelves[n]=sh}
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
const fix=i=>{if(i&&(i.degree==='خاطرتي'||i.degree==='خاطرة وفكرة'))i.degree='فكرة | خاطرة';if(i&&i.field==='صندوق الأفكار'&&i.notebook==='ملاحظات سريعة')i.notebook='الأفكار السريعة';const o=Object.assign({id:uid(),text:'',type:'أخرى',field:'صندوق الأفكار',notebook:'',title:'',source_app:'',source_ref:null,media:[],icon:'',degree:'فكرة | خاطرة',source:'',author:'',volume:'',topic:'',tags:'',subj:'',form:'',links:[],sources:[],src_state:'',bio:null,ref:null,fu:null,idea:false,fav:false,created:Date.now(),next:0,step:0,srs:'new',ease:2.5,ivl:0,reps:0,lapses:0,fst:null,lst:null},i);if(!SHELVES.some(d=>d.n===o.field)){if(o.notebook&&EN_MAP[o.notebook]){const [f,nb,sub]=EN_MAP[o.notebook];o.field=f;o.notebook=nb;if(sub&&sub!=='*'&&!o.topic)o.topic=sub}else if(o.notebook&&NB2LIB[o.notebook])o.field=NB2LIB[o.notebook];else if(OLDF[o.field]){const [f,nb]=OLDF[o.field];o.field=f;if(!o.notebook||!shelf(f).nb.includes(o.notebook))o.notebook=nb||o.notebook}else o.field='صندوق الأفكار'}o.notebook=o.notebook||'';if(!o.title&&o.text)o.title=autoTitle(o.text);if(!o.icon)o.icon=suggestIcon(o);return o};

/* ---------- تخزين محلي في IndexedDB ---------- */
const IDBK={db:null,open(){if(this.db)return Promise.resolve(this.db);return new Promise((res,rej)=>{try{const r=indexedDB.open('moeen',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})},
 async get(k){const db=await this.open();return new Promise((res,rej)=>{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})},
 async set(k,v){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}};
let _pt=null,IDB_OK=false;
function persistLocal(arr){const a=(arr||S.items).filter(i=>!isVault(i));clearTimeout(_pt);_pt=setTimeout(async()=>{try{await IDBK.set(KEY,JSON.parse(JSON.stringify(a)));IDB_OK=true;try{localStorage.removeItem(KEY)}catch(e){}}catch(e){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(x){}}},350)}
async function loadIDB(){try{const d=await IDBK.get(KEY);if(Array.isArray(d)&&d.length){IDB_OK=true;const all=d.map(fix);VAULT.items=VAULT.items.concat(all.filter(isVault));S.items=all.filter(i=>!isVault(i))}else if(S.items.length)persistLocal()}catch(e){}}
loadLocal();
document.documentElement.dataset.skin=localStorage.getItem('skin')||'cosmos';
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
const row=i=>({id:i.id,user_id:user.id,media:i.media||[],icon:i.icon||'',title:i.title||'',source_app:i.source_app||'',source_ref:i.source_ref||null,text:i.text,type:i.type,field:i.field,notebook:i.notebook||'',degree:i.degree,source:i.source,author:i.author,volume:i.volume,topic:i.topic,tags:i.tags,subj:i.subj||'',form:i.form||'',links:i.links||[],sources:i.sources||[],src_state:i.src_state||'',bio:i.bio||null,ref:refHas(i.ref)?i.ref:null,fu:i.fu||null,stage:i.stage||'',qa:i.qa&&i.qa.length?i.qa:null,mem:i.mem||null,idea:!!i.idea,fav:!!i.fav,created:i.created,next:i.next,step:i.step,fs_s:i.fs_s==null?null:i.fs_s,fs_d:i.fs_d==null?null:i.fs_d,pr:i.pr||null,pend:pendHas(i)?i.pend:null,lab:i.lab&&i.lab.no?i.lab:null,nat:i.nat||null,task:i.task&&i.task.st?i.task:null,srs:i.srs||'new',ease:i.ease||2.5,ivl:i.ivl||0,reps:i.reps||0,lapses:i.lapses||0,fst:i.fst||null,lst:i.lst||null});
const unrow=r=>fix({id:r.id,media:r.media||[],icon:r.icon||'',title:r.title||'',source_app:r.source_app||'',source_ref:r.source_ref||null,text:r.text,type:r.type,field:r.field,notebook:r.notebook||'',degree:r.degree,source:r.source,author:r.author,volume:r.volume,topic:r.topic,tags:r.tags,subj:r.subj||'',form:r.form||'',links:r.links||[],sources:Array.isArray(r.sources)?r.sources:[],src_state:r.src_state||'',bio:r.bio&&typeof r.bio==='object'?r.bio:null,ref:r.ref&&typeof r.ref==='object'?r.ref:null,fu:r.fu&&typeof r.fu==='object'?r.fu:null,stage:r.stage||'',qa:Array.isArray(r.qa)?r.qa:[],mem:r.mem&&typeof r.mem==='object'?r.mem:null,idea:r.idea,fav:r.fav,created:Number(r.created),next:Number(r.next),step:r.step,fs_s:r.fs_s==null?null:Number(r.fs_s),fs_d:r.fs_d==null?null:Number(r.fs_d),pr:r.pr||null,pend:r.pend&&typeof r.pend==='object'?r.pend:null,lab:r.lab&&typeof r.lab==='object'?r.lab:null,nat:r.nat||'',task:r.task&&typeof r.task==='object'?r.task:null,srs:r.srs||'new',ease:Number(r.ease)||2.5,ivl:Number(r.ivl)||0,reps:r.reps||0,lapses:r.lapses||0,fst:r.fst?Number(r.fst):null,lst:r.lst?Number(r.lst):null});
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
 cstat='ok';LAST_PULL=Date.now();if(lo.length)sync();setTimeout(()=>srcSweep(),1200);try{srsMigrate()}catch(e){}setTimeout(()=>{try{pwAuto()}catch(e){}},4000);setTimeout(()=>{try{lcResume()}catch(e){}},5000);
}
let LAST_PULL=0,REFR=false;
async function refreshNow(force){if(REFR||!cloud||!user||!navigator.onLine)return;if(!force&&Date.now()-LAST_PULL<45000)return;REFR=true;
 try{let w=0;while(busy&&w<40){await new Promise(r=>setTimeout(r,250));w++}if(S.items.some(i=>sig(i)!==synced[i.id]))await sync();await pull();
  const ae=document.activeElement,typing=ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName),sheet=$('#sheet')&&$('#sheet').classList.contains('on');
  if(!typing&&!sheet){const y=window.scrollY;render();requestAnimationFrame(()=>window.scrollTo(0,y))}else S.pendR=true}catch(e){}REFR=false}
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
async function logout(){await sb.auth.signOut();user=null;try{localStorage.removeItem('lastUser')}catch(e){};S.cal=null;try{localStorage.removeItem('calCache')}catch(e){};S.items=[];closeSheet();render()}
/* ---------- AI (via /api/ai) ---------- */
async function probeAI(){try{const r=await fetch('/api/ai');const j=await r.json();S.aiOn=!!(j&&j.configured&&cloud&&user)}catch(e){S.aiOn=false}}
async function ai(mode,payload){
 const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode,payload})});
 const j=await r.json();if(!r.ok)throw new Error(j.error||'خطأ');return j.text;
}
const parseJSON=t=>{const m=String(t).match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):null};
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
  case 'كتاب':return{author:g('author'),source:J(g('title'),g('editor')?'تحقيق: '+g('editor'):'',g('edition')?'ط'+g('edition').replace(/^ط\s*/,''):'',g('publisher'),g('place'),g('year')),volume:J(g('vol')?'ج'+g('vol').replace(/^ج\s*/,''):'',g('page')?'ص '+g('page').replace(/^ص\s*/,''):'')};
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
 if(S.subjF&&!subjOf(i).includes(S.subjF))return false;
 if(S.formF&&i.form!==S.formF)return false;
 if(S.topicF&&!(i.topic===S.topicF||i.topic.startsWith(S.topicF+' >')||i.topic.startsWith(S.topicF+'>')))return false;
 if(S.q){const n=norm([i.text,i.source,i.author,i.topic,i.tags,i.subj,i.form,i.field,i.notebook,i.type].join(' '));return norm(S.q).split(/\s+/).every(w=>n.includes(w))}
 return true}
/* ---------- views ---------- */
function itemCard(i,term){
 const sel=S.sel.has(i.id);
 if(isBio(i))return bioCard(i,term,sel);
 return `<div class="swp" data-id="${i.id}">${S.selMode?'':`<div class="swa"><button type="button" data-act="mv_item" data-id="${i.id}"${isVault(i)?' hidden':''}><b>📂</b><small>نقل</small></button><button type="button" data-act="it_favs" data-id="${i.id}"><b>${i.fav?'★':'☆'}</b><small>${i.fav?'إزالة':'مفضلة'}</small></button><button type="button" class="d" data-act="it_del" data-id="${i.id}"><b>🗑</b><small>حذف</small></button></div>`}<div class="card it ${sel?'sel':''}" data-act="open" data-id="${i.id}" style="--lc:${dcol(i.field)}">
 ${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}
 ${mStrip(i.media)}${i.title?`<div class="ttl"><span class="emo">${icoH(i.icon)}</span><span>${hl(i.title,term)}</span></div>`:''}<div class="tx">${hl(mdPlain(bodyNoTitle(i).replace(YTRE,'')).trim()||(i.title?'':'فيديو يوتيوب'),term)}</div>
 <div class="m">${shLvl()&&i.notebook===S.nbF&&i.field===S.fieldF?'':`<span class="bd"><i style="background:${dcol(i.field)}"></i>${i.notebook?shelfE(i.notebook):libE(i.field)} ${esc(i.notebook||i.field)}</span>`}
 ${natBd(i)}${fuChip(i)}${(i.sources||[]).length?srcChip(i):`<span class="bd srcq" data-act="srcs" data-id="${i.id}" title="أضف مصدراً" aria-label="لا مصدر، أضف مصدراً">📚؟</span>`}
 ${i.topic?`<span class="bd">${esc(i.topic)}</span>`:''}${subjOf(i).slice(0,2).map(t=>`<span class="bd sbj" data-act="subj_go" data-t="${esc(t)}">#${esc(t)}</span>`).join('')}${i.form?`<span class="bd frm">${(FORMS[i.form]||['🧩'])[0]} ${esc(i.form)}</span>`:''}
 ${i.links&&i.links.length?`<span class="bd">${ic('link').replace('class="i"','class="i" style="width:13px;height:13px"')} ${i.links.length}</span>`:''}
 ${i.fav?'<span style="color:var(--accent)">★</span>':''}${pendHas(i)?`<span class="bd pnb">⏳ بانتظار اعتمادك</span>`:''}${i.lab&&i.lab.no?`<span class="bd">🧪 #${i.lab.no} ${(LAB_ST[i.lab.st]||LAB_ST.new)[1]}</span>`:''}${S.selMode?'':`<span class="qna ita"><button class="qib more" data-act="it_more" data-id="${i.id}" aria-label="خيارات البطاقة" title="خيارات">⋯</button></span>`}</div>${pendBar(i)}</div></div>`}

const BR_OUT='M70 160C40 140 40 90 75 70C95 40 140 28 180 32C225 28 275 42 300 75C322 100 325 140 305 162C296 172 281 176 268 172C240 182 200 186 165 182C130 190 95 185 70 160Z';
const BR_EXT='<path d="M262 172C250 195 275 212 300 200C318 190 312 168 295 166"/><path d="M246 178C249 198 247 220 241 240M228 180C232 200 230 222 224 240"/>';
const BR_GYRI='<path d="M110 140C150 130 190 128 235 120"/><path d="M190 36C182 70 196 95 182 128"/><path d="M85 85C100 75 115 95 130 80"/><path d="M78 118C95 106 110 126 128 112"/><path d="M118 58C134 50 150 70 166 58"/><path d="M150 100C160 92 170 108 168 118"/><path d="M210 55C225 48 240 65 255 55"/><path d="M212 88C230 80 246 100 266 90"/><path d="M272 66C286 78 292 98 303 108"/><path d="M128 162C150 154 170 172 190 160"/><path d="M200 152C220 146 236 162 256 150"/><path d="M276 132C290 124 300 142 312 136"/><path d="M272 186C284 182 296 192 306 186"/><path d="M95 75C105 62 120 70 128 60"/><path d="M140 45C150 52 160 40 172 46"/><path d="M225 40C235 50 248 38 262 48"/><path d="M280 55C288 66 300 62 306 76"/><path d="M68 135C80 128 90 140 102 132"/><path d="M92 165C104 158 114 172 126 165"/><path d="M230 172C240 165 252 175 262 168"/><path d="M150 78C160 70 172 84 184 76"/><path d="M240 105C252 98 262 112 276 104"/><path d="M286 152C296 148 304 158 314 152"/><path d="M205 125C215 118 226 132 236 126"/><path d="M118 96C124 104 136 100 140 110"/><path d="M60 100C70 96 72 108 82 104"/>';
const BR_R={'الفلسفة والفكر':[140,62,26],'التنمية البشرية':[92,106,26],'الشريعة الإسلامية':[206,58,28],'القانون':[266,88,26],'علم النفس':[182,104,26],
 'الأسرة':[128,146,24],'اللغة والبلاغة':[200,162,20],'الآداب والرقائق والحكمة':[250,50,14],'التاريخ والسير والأعلام':[86,150,16],'علم الاجتماع':[246,134,20],'الاقتصاد وإدارة الأعمال':[294,120,16],'مكتبتي الخاصة':[284,182,12],'صندوق الأفكار':[238,218,7]};
let BR_CTX=null;function brIn(x,y,sc){if(!BR_CTX){BR_CTX=document.createElement('canvas').getContext('2d');BR_CTX.P=new Path2D(BR_OUT)}const c=BR_CTX;c.setTransform(1,0,0,1,0,0);if(sc){c.translate(188,110);c.scale(sc,sc);c.translate(-188,-110)}return c.isPointInPath(c.P,x,y)}
let BR_PE=null;function brPath(){if(!BR_PE){const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('style','position:absolute;width:0;height:0;overflow:hidden');BR_PE=document.createElementNS('http://www.w3.org/2000/svg','path');BR_PE.setAttribute('d',BR_OUT);sv.appendChild(BR_PE);document.body.appendChild(sv)}return BR_PE}
function brFolds(rnd,f1,rings,amp,wl){const pe=brPath(),T=pe.getTotalLength(),out=[];
 rings.forEach((sc,ri)=>{const N=Math.round(150*sc)+30,ph=rnd()*6.28;let seg=[];const flush=()=>{if(seg.length>5){let d=`M${f1(seg[0][0])} ${f1(seg[0][1])}`;for(let i=1;i<seg.length-1;i++)d+=`Q${f1(seg[i][0])} ${f1(seg[i][1])} ${f1((seg[i][0]+seg[i+1][0])/2)} ${f1((seg[i][1]+seg[i+1][1])/2)}`;out.push(d)}seg=[]};
  let gap=0;for(let i=0;i<=N;i++){const L=i/N*T,p=pe.getPointAtLength(L),q=pe.getPointAtLength((L+1)%T);
   let x=188+(p.x-188)*sc,y=108+(p.y-108)*sc;const tx=(q.x-p.x)*sc,ty=(q.y-p.y)*sc,tl=Math.hypot(tx,ty)||1,nx=-ty/tl,ny=tx/tl;
   const u=L*sc*6.283/wl+ph;const a=amp*(.55+.6*Math.abs(Math.sin(i*.045+ph*1.7+ri)))*(Math.sin(u)+.45*Math.sin(u*2.3+ri)+.25*Math.sin(u*.5+ph));x+=nx*a;y+=ny*a;
   if(gap>0){gap--;continue}
   if(rnd()<.045){flush();gap=1+Math.floor(rnd()*3);continue}
   if(!brIn(x,y,.985)){flush();continue}seg.push([x,y])}flush()});return out}
function brRnd(seed){let sd=seed;return()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648}}
function brGyri(rnd,count,step,turn,nmin,nmax,f1){const out=[],tips=[];for(let c=0;c<count;c++){let x,y,t=0;do{x=55+rnd()*265;y=35+rnd()*150;t++}while(!brIn(x,y,.96)&&t<40);if(t>=40)continue;
 let a=rnd()*6.283;const P=[[x,y]];const n=nmin+Math.floor(rnd()*(nmax-nmin));for(let i=0;i<n;i++){a+=(rnd()-.5)*turn;const nx=x+Math.cos(a)*step,ny=y+Math.sin(a)*step*.88;if(!brIn(nx,ny,.95))break;x=nx;y=ny;P.push([x,y])}
 if(P.length<3)continue;let d=`M${f1(P[0][0])} ${f1(P[0][1])}`;for(let i=1;i<P.length-1;i++)d+=`Q${f1(P[i][0])} ${f1(P[i][1])} ${f1((P[i][0]+P[i+1][0])/2)} ${f1((P[i][1]+P[i+1][1])/2)}`;
 d+=`L${f1(P[P.length-1][0])} ${f1(P[P.length-1][1])}`;out.push(d);tips.push(P[P.length-1])}return {paths:out,tips}}
function brPoly(rnd,n,s0,s1,inside,f1){const O=[];for(let k=0;k<n*6&&O.length<n;k++){const x=-20+rnd()*400,y=-10+rnd()*280;const inB=brIn(x,y,1.0);if((inside?true:!brIn(x,y,s0))&&brIn(x,y,s1)&&(inside||!inB))O.push([x,y])}
 let L='',E=new Set();O.forEach((a,ia)=>{O.map((b,ib)=>[ib,(a[0]-b[0])**2+(a[1]-b[1])**2]).filter(x=>x[0]!==ia).sort((p,q)=>p[1]-q[1]).slice(0,3).forEach(([ib,d2])=>{if(d2>4200)return;const k=Math.min(ia,ib)+'-'+Math.max(ia,ib);if(E.has(k))return;E.add(k);const b=O[ib];L+=`<line class="pl" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`})});
 return L+O.map(([x,y])=>`<circle class="pd" cx="${f1(x)}" cy="${f1(y)}" r="${(.9+rnd()*1.4).toFixed(1)}" style="animation-delay:-${(rnd()*5).toFixed(2)}s"/>`).join('')}
// صورة جانبية تشريحية للدماغ: الفص الجبهي يساراً، الفص الصدغي أسفل، المخيخ وجذع الدماغ خلفاً
const BP_POLY=[[62,150],[52,126],[50,102],[57,80],[72,60],[94,43],[122,31],[154,24],[190,21],[222,25],[252,33],[278,47],[298,65],[312,87],[318,111],[316,135],[307,153],[312,170],[307,188],[292,199],[272,201],[257,194],[250,201],[247,222],[241,244],[232,246],[229,224],[226,203],[214,192],[190,194],[164,190],[140,183],[120,180],[105,174],[97,163],[88,157],[74,157]];
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function delaunay(P){const n=P.length,pts=P.concat([[-1e4,-1e4],[1e4,-1e4],[0,1e4]]);
 const cc=(a,b,c)=>{const [ax,ay]=pts[a],[bx,by]=pts[b],[cx,cy]=pts[c],d=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by));const A=ax*ax+ay*ay,B=bx*bx+by*by,C=cx*cx+cy*cy;const ux=(A*(by-cy)+B*(cy-ay)+C*(ay-by))/d,uy=(A*(cx-bx)+B*(ax-cx)+C*(bx-ax))/d;return [a,b,c,ux,uy,(ax-ux)**2+(ay-uy)**2]};
 let T=[cc(n,n+1,n+2)];
 for(let i=0;i<n;i++){const [px,py]=pts[i],bad=[],keep=[];T.forEach(t=>((px-t[3])**2+(py-t[4])**2<t[5]?bad:keep).push(t));
  const ec={};bad.forEach(t=>[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(([u,v])=>{const k=u<v?u+','+v:v+','+u;ec[k]=(ec[k]||0)+1}));
  T=keep;Object.entries(ec).forEach(([k,c])=>{if(c===1){const [u,v]=k.split(',').map(Number);T.push(cc(u,v,i))}})}
 return T.filter(t=>t[0]<n&&t[1]<n&&t[2]<n).map(t=>[t[0],t[1],t[2]])}
function vCons(){
 if(document.documentElement.dataset.skin!=='cosmos'||!S.items.length)return '';
 const st=localStorage.getItem('brain')||'poly';
 const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295};
 const f1=v=>v.toFixed(1);
 const big=i=>i.fav||i.idea||(i.links||[]).length>=2;
 const pool=S.items.slice().sort((x,y)=>(big(y)-big(x))||(y.created-x.created)).slice(0,180);
 const pos={},cnt={};
 pool.forEach(i=>{const [x0,y0,rm]=BR_R[i.field]||BR_R['صندوق الأفكار'];const k=cnt[i.field]=(cnt[i.field]||0)+1;
  const r=Math.min(rm,5.2*Math.sqrt(k))*(.85+hash(i.id)*.3),a=k*2.39996+hash(i.field)*6.28;pos[i.id]=[x0+Math.cos(a)*r,y0+Math.sin(a)*r*.85]});
 let syn='',done=new Set();pool.forEach(i=>(i.links||[]).forEach(l=>{const k=[i.id,l].sort().join();if(pos[l]&&!done.has(k)){done.add(k);
  syn+=`<line class="syn" x1="${f1(pos[i.id][0])}" y1="${f1(pos[i.id][1])}" x2="${f1(pos[l][0])}" y2="${f1(pos[l][1])}" style="animation-delay:-${(hash(k)*3).toFixed(2)}s"/>`}}));
 const used=SHELVES.filter(d=>S.items.some(i=>i.field===d.n));
 const grads=SHELVES.map((d,k)=>`<radialGradient id="rg${k}"><stop offset="0" stop-color="${d.c}" stop-opacity=".30"/><stop offset="1" stop-color="${d.c}" stop-opacity="0"/></radialGradient>`).join('');
 const glow=used.map(d=>{const [x,y,rm]=BR_R[d.n]||BR_R['صندوق الأفكار'];return `<circle cx="${x}" cy="${y}" r="${rm+14}" fill="url(#rg${SHELVES.indexOf(d)})"/>`}).join('');
 const stars=pool.map(i=>{const [x,y]=pos[i.id],b=big(i),c=dcol(i.field),r=b?2.6:1.6,d=(2.4+hash(i.id+'d')*3).toFixed(2),l=(-hash(i.id+'l')*5).toFixed(2);
  return `<g class="p${b?' big':''}" data-act="open" data-id="${i.id}" style="--d:${d}s;--l:${l}s"><circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="transparent"/>${b?`<circle class="halo" cx="${f1(x)}" cy="${f1(y)}" r="${r*2.6}" fill="${c}"/>`:''}<circle class="st" cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${b?'#fff':c}" ${b?`stroke="${c}" stroke-width="1.2"`:''}/></g>`}).join('');
 const OUT=`<path d="${BR_OUT}"/>${BR_EXT}`;
 let art='',vb='20 18 320 236';
 if(st==='net'){
  // شبكة عصبية: عقد زخرفية داخل الدماغ + نجوم الفوائد، كل عقدة تتصل بأقرب ثلاث
  const N=[];for(let gx=48;gx<322;gx+=15)for(let gy=34;gy<188;gy+=13){const x=gx+(hash('x'+gx+gy)-.5)*11,y=gy+(hash('y'+gx+gy)-.5)*10;if(brIn(x,y))N.push({x,y,c:null})}
  pool.forEach(i=>N.push({x:pos[i.id][0],y:pos[i.id][1],c:dcol(i.field)}));
  const E=new Set();let lines='';
  N.forEach((a,ia)=>{const nn=N.map((b,ib)=>[ib,(a.x-b.x)**2+(a.y-b.y)**2]).filter(x=>x[0]!==ia).sort((p,q)=>p[1]-q[1]).slice(0,3);
   nn.forEach(([ib,d2])=>{if(d2>900)return;const k=ia<ib?ia+'-'+ib:ib+'-'+ia;if(E.has(k))return;E.add(k);const b=N[ib],col=a.c||b.c;
    const fire=hash(k)<.08;lines+=`<line class="${fire?'fire':'mesh'}${col?' hot':''}" x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}"${col?` stroke="${col}"`:''}${fire?` style="animation-delay:-${(hash(k+'f')*4).toFixed(2)}s"`:''}/>`})});
  const dots=N.filter(n=>!n.c).map(n=>`<circle class="nd" cx="${f1(n.x)}" cy="${f1(n.y)}" r="${(.7+hash(n.x+''+n.y)*.6).toFixed(2)}"/>`).join('');
  art=`${glow}<g class="outline soft">${OUT}</g><g class="net">${lines}${dots}</g>`;
 }else if(st==='threads'){
  vb='-6 -6 372 272';
  // خيوط عصبية تخرج من كل مكتبة إلى خارج الدماغ، وطبقات خطوط كفافية، وغبار ملوّن حوله
  let th='';used.forEach(d=>{const [x0,y0]=BR_R[d.n]||BR_R['صندوق الأفكار'];const n=S.items.filter(i=>i.field===d.n).length,m=Math.min(7,2+Math.ceil(n/3));
   const base=Math.atan2(y0-112,x0-188)+(Math.abs(x0-188)+Math.abs(y0-112)<30?hash(d.n)*6.28:0);
   for(let k=0;k<m;k++){const a=base+(k-(m-1)/2)*.32+(hash(d.n+k)-.5)*.2;let t=10;while(t<200&&brIn(x0+Math.cos(a)*t,y0+Math.sin(a)*t))t+=4;const L=t+16+hash(d.n+'L'+k)*46;
    const ex=x0+Math.cos(a)*L,ey=y0+Math.sin(a)*L,px=-Math.sin(a),py=Math.cos(a),w=(hash(d.n+'w'+k)-.5)*26;
    th+=`<path class="thr" d="M${f1(x0)} ${f1(y0)}C${f1(x0+Math.cos(a)*L*.35+px*w)} ${f1(y0+Math.sin(a)*L*.35+py*w)} ${f1(x0+Math.cos(a)*L*.7-px*w)} ${f1(y0+Math.sin(a)*L*.7-py*w)} ${f1(ex)} ${f1(ey)}" stroke="${d.c}" style="animation-delay:-${(hash(d.n+'t'+k)*3).toFixed(2)}s"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="1.9" fill="${d.c}" class="tip"/>`}});
  const layers=[1,.955,.91,.865,.82].map((sc,k)=>`<g class="ctr" transform="translate(188 110) scale(${sc}) translate(-188 -110)" style="opacity:${(.6-k*.1).toFixed(2)}"><path d="${BR_OUT}"/></g>`).join('');
  let dust='';const cols=used.map(d=>d.c);for(let k=0;k<160&&cols.length;k++){const x=-4+hash('dx'+k)*366,y=-4+hash('dy'+k)*262;if(brIn(x,y,1.0)||!brIn(x,y,1.28))continue;
   dust+=`<rect class="dust" x="${f1(x)}" y="${f1(y)}" width="2.2" height="2.2" fill="${cols[k%cols.length]}" transform="rotate(${(hash('r'+k)*90).toFixed(0)} ${f1(x+1)} ${f1(y+1)})" style="animation-delay:-${(hash('a'+k)*4).toFixed(2)}s"/>`}
  art=`${dust}${th}${glow}${layers}<g class="ctr ext">${BR_EXT}</g><g class="gyri">${BR_GYRI}</g>`;
 }else if(st==='poly'){
  vb='30 8 300 250';const rnd=brRnd(271828),P=BP_POLY,V=[];
  // عقد الحافة: تقسيم أضلاع المضلّع
  for(let i=0;i<P.length;i++){const [x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length],L=Math.hypot(x1-x0,y1-y0),m=Math.max(1,Math.round(L/13));for(let k=0;k<m;k++)V.push([x0+(x1-x0)*k/m,y0+(y1-y0)*k/m])}
  // عقد على الشقّ الجانبي وحدّ المخيخ لتظهر الفصوص
  [[104,156],[122,150],[142,145],[162,141],[182,137],[202,133],[222,129],[240,126],[258,186],[270,178],[284,170],[298,163]].forEach(q=>V.push(q));
  for(let gx=56;gx<320;gx+=15)for(let gy=26;gy<246;gy+=13){const x=gx+(rnd()-.5)*9,y=gy+(rnd()-.5)*8;if(inPoly(x,y,P)&&V.every(v=>(v[0]-x)**2+(v[1]-y)**2>60))V.push([x,y])}
  const nb=V.length;pool.forEach(i=>{const [x,y]=pos[i.id];if(inPoly(x,y,P))V.push([x,y])});
  const T=delaunay(V).filter(t=>{const cx=(V[t[0]][0]+V[t[1]][0]+V[t[2]][0])/3,cy=(V[t[0]][1]+V[t[1]][1]+V[t[2]][1])/3;return inPoly(cx,cy,P)&&[[0,1],[1,2],[2,0]].every(([a,b])=>Math.hypot(V[t[a]][0]-V[t[b]][0],V[t[a]][1]-V[t[b]][1])<34)});
  const E=new Set();let ln='';T.forEach(t=>[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(([a,b])=>{const k=a<b?a+'-'+b:b+'-'+a;if(E.has(k))return;E.add(k);const fire=hash(k)<.05;
   ln+=`<line class="${fire?'fire':'pe'}" x1="${f1(V[a][0])}" y1="${f1(V[a][1])}" x2="${f1(V[b][0])}" y2="${f1(V[b][1])}"${fire?` style="animation-delay:-${(hash(k+'f')*4).toFixed(2)}s"`:''}/>`}));
  const nd=V.slice(0,nb).map((v,k)=>`<circle cx="${f1(v[0])}" cy="${f1(v[1])}" r="${(k%7===0?1.9:1.25).toFixed(2)}" class="${k%4===0?'tw':''}" style="animation-delay:-${(hash('v'+k)*5).toFixed(2)}s"/>`).join('');
  art=`<g class="pglow" filter="url(#bglow)">${ln}</g><g class="pmesh">${ln}</g><g class="pnodes">${nd}</g>${glow}`;
 }else if(st.startsWith('plexus')){
  vb='-24 -14 408 288';const rnd=brRnd(st==='plexus2'?9001:31337),shape=st==='plexus2';
  const N=[];let tries=0;const want=shape?380:430;while(N.length<want&&tries<9000){tries++;const x=-22+rnd()*404,y=-12+rnd()*284;const inB=brIn(x,y,1.0);
   if(shape&&!inB&&rnd()>(brIn(x,y,1.2)?.10:.025))continue;N.push({x,y,r:rnd()<.1?1.7+rnd()*1.3:.5+rnd()*.75,c:null})}
  if(shape){const pe=brPath(),T=pe.getTotalLength();for(let L=0;L<T;L+=6.5){const q=pe.getPointAtLength(L);N.push({x:q.x+(rnd()-.5)*2,y:q.y+(rnd()-.5)*2,r:rnd()<.15?1.6+rnd():.7+rnd()*.6,c:null})}}
  pool.forEach(i=>N.push({x:pos[i.id][0],y:pos[i.id][1],r:0,c:dcol(i.field),ben:1}));
  const E=new Set();let lines='';const dmax=shape?30:50;
  N.forEach((a,ia)=>{N.map((b,ib)=>[ib,Math.hypot(a.x-b.x,a.y-b.y)]).filter(x=>x[0]!==ia).sort((p,q)=>p[1]-q[1]).slice(0,a.r>1.6||a.ben?8:(shape?5:6)).forEach(([ib,d])=>{if(d>dmax)return;const k=ia<ib?ia+'-'+ib:ib+'-'+ia;if(E.has(k))return;E.add(k);const b=N[ib];
   const op=(.1+.6*(1-d/dmax)).toFixed(2),fire=hash(k)<.05,hot=a.ben||b.ben;
   lines+=`<line class="${fire?'fire':'px'}" x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}" style="opacity:${hot?Math.min(.9,+op+.2):op}${fire?`;animation-delay:-${(hash(k+'f')*4).toFixed(2)}s`:''}"/>`})});
  const deco=N.filter(n=>!n.ben);
  const halo=deco.filter(n=>n.r>1.6).map(n=>`<circle cx="${f1(n.x)}" cy="${f1(n.y)}" r="${(n.r*2.8).toFixed(1)}"/>`).join('');
  const dots=deco.map((n,k)=>`<circle cx="${f1(n.x)}" cy="${f1(n.y)}" r="${n.r.toFixed(2)}" class="${k%5===0?'tw':''}" style="animation-delay:-${(hash('n'+k)*5).toFixed(2)}s"/>`).join('');
  let dust='';for(let k=0;k<220;k++)dust+=`<circle cx="${f1(-24+rnd()*408)}" cy="${f1(-14+rnd()*288)}" r="${(.25+rnd()*.35).toFixed(2)}"/>`;
  art=`<g class="dust">${dust}</g><g class="pxl">${lines}</g><g class="halo2" filter="url(#bglow)">${halo}</g><g class="pxd">${dots}</g>${shape?glow:''}`;
 }else if(st.startsWith('glass')){
  vb='-24 -14 408 288';const rnd=brRnd(st==='glass2'?777:st==='glass3'?4242:2025);
  const rings=st==='glass2'?[.9,.75,.6,.45,.3]:[.92,.8,.68,.56,.44,.32,.2];const gp=brFolds(rnd,f1,rings,st==='glass2'?8.5:6.5,st==='glass2'?34:26).map(d=>`<path d="${d}"/>`).join('');
  const poly=st==='glass3'?brPoly(rnd,120,1.0,1.6,true,f1):brPoly(rnd,st==='glass2'?40:80,1.03,1.65,false,f1);
  const cereb=[0,1,2,3,4,5].map(k=>`<path d="M${268+k*2} ${176+k*4.2}C${280+k} ${172+k*4.2} 296 ${174+k*4} ${306-k*1.5} ${172+k*4.6}"/>`).join('');
  const big=`<path d="M110 140C150 130 190 128 235 120"/><path d="M190 36C182 70 196 95 182 128"/>`;
  art=`<g class="polyg${st==='glass3'?' thru':''}">${st==='glass3'?'':poly}</g>
  <path d="${BR_OUT}" class="gfill"/><g class="gedge" filter="url(#bglow)"><path d="${BR_OUT}"/>${BR_EXT}</g>
  <g class="gw" filter="url(#bglow)">${gp}${big}${cereb}</g><g class="gm">${gp}${big}${cereb}</g><g class="gh">${gp}</g>
  <g class="gline"><path d="${BR_OUT}"/>${BR_EXT}</g>${st==='glass3'?`<g class="polyg thru">${poly}</g>`:''}${st==='glass2'?glow:''}`;
 }else if(st==='neon'){
  vb='-24 -14 408 288';
  let sd=1234567;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
  const edge=a=>{let t=0;while(t<220&&brIn(188+Math.cos(a)*t,110+Math.sin(a)*t*.75))t+=3;return [188+Math.cos(a)*t,110+Math.sin(a)*t*.75]};
  // دوائر كهربائية في الخلفية
  let circ='';for(let k=0;k<16;k++){const a=k/16*6.283+rnd()*.25;const [x0,y0]=edge(a);const hz=Math.abs(Math.cos(a))>.55;
   const L1=18+rnd()*30,x1=hz?x0+Math.sign(Math.cos(a))*L1:x0,y1=hz?y0:y0+Math.sign(Math.sin(a))*L1;
   const x2=hz?x1:x1+Math.sign(Math.cos(a)||1)*(14+rnd()*40),y2=hz?y1+Math.sign(Math.sin(a)||1)*(14+rnd()*36):y1;
   const x3=hz?x2+Math.sign(Math.cos(a))*(16+rnd()*40):x2,y3=hz?y2:y2+Math.sign(Math.sin(a))*(14+rnd()*30);
   circ+=`<path class="cir" d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}L${f1(x3)} ${f1(y3)}"/><circle class="cirn" cx="${f1(x3)}" cy="${f1(y3)}" r="2.6" style="animation-delay:-${(rnd()*4).toFixed(2)}s"/>`}
  // شبكة مضلّعة حول الدماغ
  const O=[];for(let k=0;k<260&&O.length<70;k++){const x=-20+rnd()*400,y=-10+rnd()*280;if(!brIn(x,y,1.03)&&brIn(x,y,1.55))O.push([x,y])}
  let poly='',PE=new Set();O.forEach((a,ia)=>{O.map((b,ib)=>[ib,(a[0]-b[0])**2+(a[1]-b[1])**2]).filter(x=>x[0]!==ia).sort((p,q)=>p[1]-q[1]).slice(0,3).forEach(([ib,d2])=>{if(d2>3600)return;const k=Math.min(ia,ib)+'-'+Math.max(ia,ib);if(PE.has(k))return;PE.add(k);const b=O[ib];poly+=`<line class="pl" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`})});
  poly+=O.map(([x,y],k)=>`<circle class="pd" cx="${f1(x)}" cy="${f1(y)}" r="${(1+rnd()*1.3).toFixed(1)}" style="animation-delay:-${(rnd()*5).toFixed(2)}s"/>`).join('');
  // تلافيف مرسومة توليدياً داخل الدماغ
  let gy='',tips='';for(let c=0;c<120;c++){let x,y,t=0;do{x=55+rnd()*265;y=35+rnd()*150;t++}while(!brIn(x,y,.96)&&t<40);if(t>=40)continue;
   let a=rnd()*6.283;const P=[[x,y]];const n=6+Math.floor(rnd()*8);for(let i=0;i<n;i++){a+=(rnd()-.5)*1.35;const nx=x+Math.cos(a)*7,ny=y+Math.sin(a)*6.2;if(!brIn(nx,ny,.95))break;x=nx;y=ny;P.push([x,y])}
   if(P.length<3)continue;let d=`M${f1(P[0][0])} ${f1(P[0][1])}`;for(let i=1;i<P.length-1;i++){d+=`Q${f1(P[i][0])} ${f1(P[i][1])} ${f1((P[i][0]+P[i+1][0])/2)} ${f1((P[i][1]+P[i+1][1])/2)}`}
   d+=`L${f1(P[P.length-1][0])} ${f1(P[P.length-1][1])}`;gy+=`<path d="${d}"/>`;if(rnd()<.45)tips+=`<circle cx="${f1(P[P.length-1][0])}" cy="${f1(P[P.length-1][1])}" r=".9"/>`}
  const cereb=[0,1,2,3,4,5].map(k=>`<path d="M${268+k*2} ${176+k*4.2}C${280+k} ${172+k*4.2} ${296} ${174+k*4} ${306-k*1.5} ${172+k*4.6}"/>`).join('');
  const stem=[0,1,2,3,4,5,6,7].map(k=>`<path d="M${229-k*.6} ${188+k*6.5}L${246-k*.7} ${188+k*6.5}"/>`).join('');
  art=`<g class="cirg">${circ}</g><g class="polyg">${poly}</g>
  <path d="${BR_OUT}" class="nfill"/><g class="nglow" filter="url(#bglow)"><path d="${BR_OUT}"/>${BR_EXT}</g>
  <g class="nline"><path d="${BR_OUT}"/>${BR_EXT}</g><g class="ngy">${gy}<path d="M110 140C150 130 190 128 235 120"/><path d="M190 36C182 70 196 95 182 128"/>${cereb}${stem}</g><g class="ntip">${tips}</g>${glow}`;
 }else{
  art=`${glow}<g class="outline glowl" filter="url(#bglow)">${OUT}</g><g class="outline">${OUT}</g><g class="gyri">${BR_GYRI}</g>`;
 }
 const legend=used.map(d=>`<span class="lg" data-act="domain" data-f="${esc(d.n)}"><i style="background:${d.c};box-shadow:0 0 8px ${d.c}"></i>${esc(d.n)} <b>${S.items.filter(i=>i.field===d.n).length}</b></span>`).join('');
 return `<div class="sec"><span>دماغ معرفتك</span><span style="font-size:12px;color:var(--muted)">${S.items.length} نجمة · ${done.size} وصلة</span></div>
 <div class="card brain b-${st}"><svg viewBox="${vb}" role="img" aria-label="خريطة الفوائد على شكل دماغ"><defs>${grads}<filter id="bglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter><radialGradient id="gfg" cx="48%" cy="42%" r="62%"><stop offset="0" stop-color="#3B82F6" stop-opacity=".42"/><stop offset=".6" stop-color="#1D4ED8" stop-opacity=".22"/><stop offset="1" stop-color="#0B1B5C" stop-opacity=".08"/></radialGradient><radialGradient id="nfg" cx="45%" cy="45%" r="65%"><stop offset="0" stop-color="#2563EB" stop-opacity=".55"/><stop offset=".7" stop-color="#1E3A8A" stop-opacity=".35"/><stop offset="1" stop-color="#0B1B5C" stop-opacity=".2"/></radialGradient></defs>
 ${st==='poly'?`<g class="turn">${art}${syn}${stars}</g>`:art+syn+stars}</svg>
 <div class="legend">${legend}</div></div>`}

/* ---------- بطاقة اليوم: التاريخ والمواعيد ---------- */
const nf=(o,l='ar-AE-u-nu-latn')=>new Intl.DateTimeFormat(l,o);
function fawaidN(n){return n===1?'فائدة واحدة':n===2?'فائدتان':n>=3&&n<=10?n+' فوائد':n+' فائدة'}
function dayKey(ms){return nf({year:'numeric',month:'2-digit',day:'2-digit'},'en-CA').format(new Date(ms))}
const clkT=()=>{const d=new Date();return String(d.getHours()%12||12).padStart(2,'0')+'<i class="cln">:</i>'+String(d.getMinutes()).padStart(2,'0')};
const clkS=()=>{const h=new Date().getHours();return h<5?'ليلاً':h<12?'صباحاً':h<15?'ظهراً':h<18?'عصراً':'مساءً'};
setInterval(()=>{const a=document.getElementById('clk');if(!a)return;const t=clkT();if(a.dataset.t!==t){a.innerHTML=t;a.dataset.t=t}const b=document.getElementById('clks');if(b){const x=clkS();if(b.textContent!==x)b.textContent=x}const c=document.getElementById('clkb');if(c)c.style.transform='scaleX('+(new Date().getSeconds()/59)+')'},1000);
/* ---------- مكان التوقيت ---------- */
const TZ_AR={"Asia/Dubai":["🇦🇪","الإمارات"],"Asia/Muscat":["🇴🇲","عُمان"],"Asia/Riyadh":["🇸🇦","السعودية"],"Asia/Qatar":["🇶🇦","قطر"],"Asia/Bahrain":["🇧🇭","البحرين"],"Asia/Kuwait":["🇰🇼","الكويت"],"Asia/Baghdad":["🇮🇶","العراق"],"Asia/Amman":["🇯🇴","الأردن"],"Asia/Damascus":["🇸🇾","سوريا"],"Asia/Beirut":["🇱🇧","لبنان"],"Asia/Gaza":["🇵🇸","فلسطين"],"Asia/Hebron":["🇵🇸","فلسطين"],"Asia/Aden":["🇾🇪","اليمن"],"Africa/Cairo":["🇪🇬","مصر"],"Africa/Khartoum":["🇸🇩","السودان"],"Africa/Tripoli":["🇱🇾","ليبيا"],"Africa/Tunis":["🇹🇳","تونس"],"Africa/Algiers":["🇩🇿","الجزائر"],"Africa/Casablanca":["🇲🇦","المغرب"],"Africa/Nouakchott":["🇲🇷","موريتانيا"],"Africa/Mogadishu":["🇸🇴","الصومال"],"Africa/Djibouti":["🇩🇯","جيبوتي"],"Europe/Istanbul":["🇹🇷","تركيا"],"Asia/Tehran":["🇮🇷","إيران"],"Asia/Karachi":["🇵🇰","باكستان"],"Asia/Kolkata":["🇮🇳","الهند"],"Asia/Calcutta":["🇮🇳","الهند"],"Asia/Dhaka":["🇧🇩","بنغلاديش"],"Asia/Kabul":["🇦🇫","أفغانستان"],"Asia/Tashkent":["🇺🇿","أوزبكستان"],"Asia/Almaty":["🇰🇿","كازاخستان"],"Asia/Baku":["🇦🇿","أذربيجان"],"Asia/Tbilisi":["🇬🇪","جورجيا"],"Asia/Yerevan":["🇦🇲","أرمينيا"],"Indian/Maldives":["🇲🇻","المالديف"],"Asia/Colombo":["🇱🇰","سريلانكا"],"Asia/Kathmandu":["🇳🇵","نيبال"],"Asia/Kuala_Lumpur":["🇲🇾","ماليزيا"],"Asia/Singapore":["🇸🇬","سنغافورة"],"Asia/Jakarta":["🇮🇩","إندونيسيا"],"Asia/Makassar":["🇮🇩","إندونيسيا"],"Asia/Bangkok":["🇹🇭","تايلاند"],"Asia/Manila":["🇵🇭","الفلبين"],"Asia/Shanghai":["🇨🇳","الصين"],"Asia/Hong_Kong":["🇭🇰","هونغ كونغ"],"Asia/Tokyo":["🇯🇵","اليابان"],"Asia/Seoul":["🇰🇷","كوريا"],"Asia/Ho_Chi_Minh":["🇻🇳","فيتنام"],"Europe/London":["🇬🇧","بريطانيا"],"Europe/Dublin":["🇮🇪","أيرلندا"],"Europe/Paris":["🇫🇷","فرنسا"],"Europe/Berlin":["🇩🇪","ألمانيا"],"Europe/Madrid":["🇪🇸","إسبانيا"],"Europe/Rome":["🇮🇹","إيطاليا"],"Europe/Amsterdam":["🇳🇱","هولندا"],"Europe/Brussels":["🇧🇪","بلجيكا"],"Europe/Zurich":["🇨🇭","سويسرا"],"Europe/Vienna":["🇦🇹","النمسا"],"Europe/Stockholm":["🇸🇪","السويد"],"Europe/Oslo":["🇳🇴","النرويج"],"Europe/Copenhagen":["🇩🇰","الدنمارك"],"Europe/Lisbon":["🇵🇹","البرتغال"],"Europe/Athens":["🇬🇷","اليونان"],"Europe/Prague":["🇨🇿","التشيك"],"Europe/Warsaw":["🇵🇱","بولندا"],"Europe/Budapest":["🇭🇺","المجر"],"Europe/Sarajevo":["🇧🇦","البوسنة"],"Europe/Moscow":["🇷🇺","موسكو"],"America/New_York":["🇺🇸","نيويورك"],"America/Chicago":["🇺🇸","شيكاغو"],"America/Denver":["🇺🇸","دنفر"],"America/Los_Angeles":["🇺🇸","لوس أنجلوس"],"America/Phoenix":["🇺🇸","فينيكس"],"America/Toronto":["🇨🇦","تورنتو"],"America/Vancouver":["🇨🇦","فانكوفر"],"America/Mexico_City":["🇲🇽","المكسيك"],"America/Sao_Paulo":["🇧🇷","البرازيل"],"America/Argentina/Buenos_Aires":["🇦🇷","الأرجنتين"],"Australia/Sydney":["🇦🇺","سيدني"],"Australia/Melbourne":["🇦🇺","ملبورن"],"Australia/Perth":["🇦🇺","بيرث"],"Pacific/Auckland":["🇳🇿","نيوزيلندا"],"Africa/Johannesburg":["🇿🇦","جنوب أفريقيا"],"Africa/Nairobi":["🇰🇪","كينيا"],"Africa/Addis_Ababa":["🇪🇹","إثيوبيا"],"Africa/Lagos":["🇳🇬","نيجيريا"],"Africa/Dakar":["🇸🇳","السنغال"],"Asia/Jerusalem":["🇵🇸","فلسطين"],"Asia/Tel_Aviv":["🇵🇸","فلسطين"]};
const devTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Dubai'}catch(e){return 'Asia/Dubai'}};
const homeTz=()=>{try{return localStorage.getItem('homeTz')||'Asia/Dubai'}catch(e){return 'Asia/Dubai'}};
function tzOff(tz){try{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName');return (p&&p.value||'GMT').replace('GMT','')||'0'}catch(e){return ''}}
const TZ_CITY={"Asia/Dubai": "أبوظبي", "Asia/Muscat": "مسقط", "Asia/Riyadh": "الرياض", "Asia/Qatar": "الدوحة", "Asia/Bahrain": "المنامة", "Asia/Kuwait": "الكويت", "Asia/Baghdad": "بغداد", "Asia/Amman": "عمّان", "Asia/Damascus": "دمشق", "Asia/Beirut": "بيروت", "Asia/Gaza": "غزة", "Asia/Hebron": "الخليل", "Asia/Aden": "صنعاء", "Africa/Cairo": "القاهرة", "Africa/Khartoum": "الخرطوم", "Africa/Tripoli": "طرابلس", "Africa/Tunis": "تونس", "Africa/Algiers": "الجزائر", "Africa/Casablanca": "الرباط", "Africa/Nouakchott": "نواكشوط", "Africa/Mogadishu": "مقديشو", "Africa/Djibouti": "جيبوتي", "Europe/Istanbul": "إسطنبول", "Asia/Tehran": "طهران", "Asia/Karachi": "إسلام آباد", "Asia/Kolkata": "نيودلهي", "Asia/Calcutta": "نيودلهي", "Asia/Dhaka": "دكا", "Asia/Kabul": "كابل", "Asia/Tashkent": "طشقند", "Asia/Almaty": "أستانا", "Asia/Baku": "باكو", "Asia/Tbilisi": "تبليسي", "Asia/Yerevan": "يريفان", "Indian/Maldives": "ماليه", "Asia/Colombo": "كولومبو", "Asia/Kathmandu": "كاتماندو", "Asia/Kuala_Lumpur": "كوالالمبور", "Asia/Singapore": "سنغافورة", "Asia/Jakarta": "جاكرتا", "Asia/Makassar": "ماكاسار", "Asia/Bangkok": "بانكوك", "Asia/Manila": "مانيلا", "Asia/Shanghai": "بكين", "Asia/Hong_Kong": "هونغ كونغ", "Asia/Tokyo": "طوكيو", "Asia/Seoul": "سيول", "Asia/Ho_Chi_Minh": "هانوي", "Europe/London": "لندن", "Europe/Dublin": "دبلن", "Europe/Paris": "باريس", "Europe/Berlin": "برلين", "Europe/Madrid": "مدريد", "Europe/Rome": "روما", "Europe/Amsterdam": "أمستردام", "Europe/Brussels": "بروكسل", "Europe/Zurich": "برن", "Europe/Vienna": "فيينا", "Europe/Stockholm": "ستوكهولم", "Europe/Oslo": "أوسلو", "Europe/Copenhagen": "كوبنهاغن", "Europe/Lisbon": "لشبونة", "Europe/Athens": "أثينا", "Europe/Prague": "براغ", "Europe/Warsaw": "وارسو", "Europe/Budapest": "بودابست", "Europe/Sarajevo": "سراييفو", "America/Mexico_City": "مكسيكو سيتي", "America/Sao_Paulo": "برازيليا", "America/Argentina/Buenos_Aires": "بوينس آيرس", "Pacific/Auckland": "ويلينغتون", "Africa/Johannesburg": "بريتوريا", "Africa/Nairobi": "نيروبي", "Africa/Addis_Ababa": "أديس أبابا", "Africa/Lagos": "أبوجا", "Africa/Dakar": "داكار", "Asia/Jerusalem": "القدس", "Asia/Tel_Aviv": "القدس"};
function tzInfo(tz){tz=tz||devTz();const t=TZ_AR[tz];let name=TZ_CITY[tz]||(t&&t[1]);
 if(!name){try{name=new Intl.DateTimeFormat('ar',{timeZone:tz,timeZoneName:'longGeneric'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName').value.replace(/^توقيت\s*/,'')}catch(e){name=tz.split('/').pop().replace(/_/g,' ')}}
 return {tz,flag:t?t[0]:'🌐',name,off:tzOff(tz)}}
const tzKey=tz=>{const t=TZ_AR[tz];return t?t[1]:tz};
function isAway(){return tzKey(devTz())!==tzKey(homeTz())}
function minsDiff(a,b){const f=tz=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',hour:'2-digit',minute:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return (+p.day)*1440+(+p.hour)*60+(+p.minute)};let d=f(a)-f(b);if(d>720)d-=43200;if(d<-720)d+=43200;return d}
function homeClock(){const h=homeTz(),d=minsDiff(h,devTz()),z=tzInfo(h);const t=new Intl.DateTimeFormat('en-US',{timeZone:h,hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date()).replace(/\s?[AP]M/,'');
 const hh=Math.floor(Math.abs(d)/60),mm=Math.abs(d)%60,ds=d===0?'التوقيت نفسه':(d>0?'تسبقك بـ ':'تتأخر عنك ')+(hh?hh+' س':'')+(mm?' '+mm+' د':'');
 return `<div class="zhome" id="clkh"><span class="zhi">🏠</span><span class="zhn">${z.flag} ${esc(z.name)}</span><b>${t}</b><small>${ds}</small></div>`}
function tzPill(){const z=tzInfo();return `<div class="zpill ${isAway()?'away':''}" id="clkz" data-tz="${esc(z.tz)}"><span class="zflag">${z.flag}</span><span class="zname">${esc(z.name)}</span>${isAway()?'<span class="zair" aria-label="مسافر">✈️</span>':''}<span class="zsep"></span><span id="clks">${clkS()}</span></div>`}
setInterval(()=>{const z=document.getElementById('clkz');if(!z)return;if(z.dataset.tz!==devTz()){if(S.tab==='home')render();return}const h=document.getElementById('clkh');if(h&&new Date().getSeconds()===0)h.outerHTML=homeClock()},1000);
const isAppEv=e=>/معين المعرفة/.test(e.title||'')||/^(🎓|📝|✏️|📘|📂|🎤|🏁|👨‍🏫|📮|🔁|💳|🗂|📄) /u.test(e.title||'');
function heroHTML(d){
 const now=new Date();
 const wd=nf({weekday:'long'}).format(now),gd=nf({day:'numeric',month:'long',year:'numeric'}).format(now);
 let hj='';try{hj=nf({day:'numeric',month:'long',year:'numeric'},'ar-SA-u-ca-islamic-umalqura-nu-latn').format(now)}catch(e){}
 const c=S.cal,ev=((c&&c.events)||[]).filter(e=>!isAppEv(e)),today=dayKey(now);
 const tm=e=>e.allDay?'طوال اليوم':nf({hour:'numeric',minute:'2-digit'}).format(new Date(e.start));
 const tod=ev.filter(e=>dayKey(e.start)===today),up=ev.filter(e=>dayKey(e.start)>today).slice(0,2);
 let cal='';
 if(!cloud||!user)cal=`<div class="none">سجّل الدخول لتظهر مواعيدك هنا</div>`;
 else if(!c)cal=`<div class="none">جارٍ قراءة تقويمك…</div>`;
 else if(c.configured===false)cal=`<div class="none">اربط تقويمك لتظهر مواعيدك هنا</div>`;
 else if(c.error)cal=`<div class="none">تعذّرت قراءة التقويم الآن</div>`;
 else{
  cal=`<div class="hlb">📅 من تقويمك · اليوم <a data-act="tab" data-t="cal" style="float:left;font-size:13px;font-weight:600;color:var(--primary);cursor:pointer">التقويم ‹</a></div>`+(tod.length?tod.slice(0,3).map(e=>`<div class="ev"><b>${tm(e)}</b><span>${esc(e.title)}</span></div>`).join('')+(tod.length>3?`<div class="none">و${tod.length-3} غيرها</div>`:''):`<div class="none">لا مواعيد اليوم</div>`);
  if(up.length)cal+=`<div class="hlb up">القادم</div>`+up.map(e=>`<div class="ev"><b>${nf({weekday:'long'}).format(new Date(e.start))}</b><span>${esc(e.title)}</span></div>`).join('');
 }
 return `<div class="hero"><div class="hd"><div><div class="wd">${wd}</div><div class="gd">${gd}</div>${hj?`<div class="hj">${hj}</div>`:''}</div><div class="hclk"><div class="cglass"><div id="clk" class="ct" data-t='${clkT()}'>${clkT()}</div><div class="cbar"><i id="clkb" style="transform:scaleX(${new Date().getSeconds()/59})"></i></div>${tzPill()}</div>${isAway()?homeClock():''}<div class="cbtn"><button data-act="alarm_new" aria-label="منبّه">⏰<span>منبّه</span></button><button data-act="timer_new" aria-label="مؤقّت">⏱️<span>مؤقّت</span></button></div></div></div>${tmrChip()}
 <div class="hev">${cal}</div>
 ${inboxHTML()}
 <img class="hwm" src="quill.png" alt="" aria-hidden="true"></div>`}
function revCard(d){const n=d.length;return `<div class="card hrvc" data-act="tab" data-t="review"><span class="rvi">🧠</span><div class="rvt"><b>مراجعة اليوم</b><small>${n?fawaidN(n)+' تنتظر التثبيت':'لا شيء مستحق اليوم'}</small></div><span class="rvg">${n?'ابدأ':'فوائدي'} ${ic('chev')}</span></div>`}
async function loadCal(force){
 if(!cloud||!user||S.calBusy)return;
 if(!force&&S.cal&&Date.now()-(S.cal.t||0)<10*60000)return;
 S.calBusy=true;
 try{const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
  const r=await fetch('/api/cal',{headers:{Authorization:'Bearer '+t}});const j=await r.json();
  S.cal={t:Date.now(),configured:j.configured!==false&&!(r.status===403),events:j.events||[],partial:j.partial||null,error:r.ok?null:(j.error||'err')};
  if(r.status===403)S.cal.configured=false;
  try{localStorage.setItem('calCache',JSON.stringify(S.cal))}catch(e){}
 }catch(e){S.cal={t:Date.now(),error:'net',events:[]}}
 S.calBusy=false;if(S.tab==='home')render();
}

/* ---------- متابعة الأفكار ---------- */
const fuOpen=i=>!!(i&&i.fu&&i.fu.st==='open'&&i.fu.due);
const dayEnd=(t=Date.now())=>{const d=new Date(t);d.setHours(23,59,59,999);return d.getTime()};
const fuDue=i=>fuOpen(i)&&i.fu.due<=dayEnd();
function fuLabel(i){if(!fuOpen(i))return '';const d=new Date(i.fu.due),t0=new Date();t0.setHours(0,0,0,0);const dd=Math.round((new Date(d).setHours(0,0,0,0)-t0)/864e5);
 return dd<0?`متأخرة ${-dd===1?'يوماً':-dd===2?'يومين':-dd+' أيام'}`:dd===0?'اليوم':dd===1?'غداً':d.toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'})}
const fuChip=i=>fuOpen(i)?`<span class="bd fu ${i.fu.due<Date.now()&&!fuDue(i)?'':''}${i.fu.due<new Date().setHours(0,0,0,0)?' late':''}">🔔 ${fuLabel(i)}</span>`:'';
let fuPick=null;
function sheetFU(id){const i=S.items.find(x=>x.id===id);if(!i)return;const f=i.fu||{};fuPick=f.st==='open'&&f.due?f.due:null;
 const opt=(n,l)=>`<span class="chip" data-act="fu_q" data-n="${n}">${l}</span>`;
 const ds=fuPick?new Date(fuPick):null,iso=ds?new Date(ds.getTime()-ds.getTimezoneOffset()*6e4).toISOString().slice(0,10):'';
 openSheet(`<div class="hd"><h2>🔔 متابعة الفكرة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card" style="padding:12px 14px"><b>${esc(i.title||autoTitle(i.text))}</b></div>
 ${fuOpen(i)?`<div class="fubox">الموعد الحالي: <b>${fuLabel(i)}</b>${f.next?`<br>الخطوة التالية: ${esc(f.next)}`:''}</div>`:''}
 <label class="l">الخطوة التالية (اختياري)</label><input id="fu_next" class="f" value="${esc(f.next||'')}" placeholder="مثال: أبحث عن مصادر للفكرة، أعرضها على…">
 <label class="l">متى أتابعها؟</label><div class="seg" style="flex-wrap:wrap">${opt(1,'غداً')}${opt(3,'بعد ٣ أيام')}${opt(7,'بعد أسبوع')}${opt(14,'بعد أسبوعين')}${opt(30,'بعد شهر')}</div>
 <input id="fu_date" class="f" type="date" value="${iso}" style="margin-top:8px">
 ${i.field==='صندوق الأفكار'&&i.notebook!==FU_NB?`<label class="chk" style="margin-top:10px"><input type="checkbox" id="fu_move" checked> انقلها إلى رف «${FU_NB}»</label>`:''}
 <label class="chk" style="margin-top:6px"><input type="checkbox" id="fu_cal"> أضف تذكيراً في التقويم أيضاً</label>
 <button class="btn s w" style="margin-top:14px" data-act="fu_save" data-id="${id}">حفظ المتابعة</button>
 ${fuOpen(i)?`<div class="two" style="margin-top:10px"><button class="btn s" data-act="fu_done" data-id="${id}">✓ تمت المتابعة</button><button class="btn g" data-act="fu_stop" data-id="${id}">إيقاف المتابعة</button></div>`:''}
 ${(f.log||[]).length?`<div class="sec"><span>سجل المتابعة</span></div>${f.log.slice(-6).reverse().map(l=>`<div class="kv"><span>${new Date(l.t).toLocaleDateString('ar',{day:'numeric',month:'short'})}</span><span>${esc(l.a)}</span></div>`).join('')}`:''}`);
 const dt=$('#fu_date');if(dt)dt.onchange=()=>{fuPick=dt.value?new Date(dt.value+'T09:00').getTime():null;document.querySelectorAll('[data-act=fu_q]').forEach(c=>c.classList.remove('on'))}}
function fuLog(i,a){i.fu=i.fu||{};i.fu.log=(i.fu.log||[]).concat([{t:Date.now(),a}]).slice(-30)}
function vFollow(){const L=S.items.filter(fuOpen).sort((a,b)=>a.fu.due-b.fu.due);if(!L.length)return '';const d=L.filter(fuDue);
 const row=i=>`<div class="furow ${i.fu.due<new Date().setHours(0,0,0,0)?'late':''}"><div class="fut" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>🔔 ${fuLabel(i)}${i.fu.next?' · '+esc(i.fu.next):''}</small></div><button class="ib" data-act="fu_done" data-id="${i.id}" title="تمت">${ic('check')}</button><button class="ib" data-act="fu_snz" data-id="${i.id}" title="أجّل أسبوعاً">+٧</button></div>`;
 return `<div class="card fucard"><div class="row" style="justify-content:space-between;align-items:center"><span class="hlb2">🔔 أفكار للمتابعة</span><a data-act="nbgo" data-f="صندوق الأفكار" data-n="${FU_NB}">عرض الكل (${L.length})</a></div>
 ${d.length?d.slice(0,5).map(row).join(''):`<div class="muted" style="font-size:14px;margin-top:6px">لا متابعات مستحقة اليوم. أقربها: ${esc(L[0].title||autoTitle(L[0].text))} — ${fuLabel(L[0])}</div>`}</div>`}
/* ---------- ترتيب الرئيسية: ضغطة مطولة ← ترتيب وإخفاء وتحجيم (v1.97) ---------- */
const HB=[['hero','📅 التاريخ والتقويم والوارد'],['post','📣 منشور اليوم'],['rev','🧠 مراجعة اليوم'],['qn','📝 الملاحظة السريعة'],['fu','🔔 أفكار للمتابعة'],['cap','✍️ اكتب فائدة جديدة'],['stats','📊 الأرقام'],['cons','✨ دماغ معرفتك'],['libs','📚 المكتبات'],['recent','🕘 آخر ما أُضيف']];
let HED=false,HBDRAG=null,HBLP=null,HBSWALLOW=0;
const hbLbl=k=>(HB.find(b=>b[0]===k)||[,k])[1];
function hbOrder(){const o=(PREFS.homeOrder||[]).filter(k=>HB.some(b=>b[0]===k));HB.forEach((b,ix)=>{if(!o.includes(b[0]))o.splice(Math.min(ix,o.length),0,b[0])});return o}
const hbHid=k=>(PREFS.homeHide||[]).includes(k),hbSm=k=>(PREFS.homeSm||[]).includes(k);
function hbTog(key,k){const a=(PREFS[key]||[]).slice(),i=a.indexOf(k);if(i<0)a.push(k);else a.splice(i,1);PREFS[key]=a;prefsSave()}
function hbBody(k,d,sm){const wk=()=>S.items.filter(i=>i.created>Date.now()-7*864e5).length;
 switch(k){
 case 'hero':return heroHTML(d);
 case 'post':return pwTodayCard();
 case 'rev':return revCard(d);
 case 'qn':return qnBox();
 case 'fu':return vFollow();
 case 'cap':return `<div class="card capture" data-act="new">${`<span class="ic">${ic('plus')}</span>`}<span>اكتب فائدة جديدة…</span></div>`;
 case 'stats':return `<div class="grid3"><div class="stat"><b>${S.items.length}</b><span>فائدة</span></div><div class="stat"><b>${new Set(S.items.filter(i=>i.notebook).map(i=>i.field+'|'+i.notebook)).size}</b><span>رف</span></div><div class="stat"><b>${wk()}</b><span>هذا الأسبوع</span></div></div>`;
 case 'cons':return vCons();
 case 'libs':{const dm=DOMAINS.map(x=>({...x,n2:S.items.filter(i=>i.field===x.n).length})).filter(x=>x.n2>0);return dm.length?`<div class="sec"><span>المكتبات</span></div><div class="dom">${dm.map(x=>`<div data-act="domain" data-f="${esc(x.n)}"><i style="background:${x.c}"></i><div><b>${esc(x.n)}</b><span>${x.n2} فائدة</span></div></div>`).join('')}</div>`:''}
 case 'recent':return `${vwBar('آخر ما أُضيف','item','home',VW_ITEM,'card','<a data-act="tab" data-t="lib">عرض الكل</a>')}${S.items.length?itemsView(S.items.slice(-(sm?1:(vwGet('item','home','card')==='card'?3:6))).reverse(),'home','card'):'<div class="empty">ابدأ بإضافة أول فائدة لك ✦</div>'}`;
 }return ''}
function hbBlocks(d){return `${HED?`<div class="hedbar"><div><b>ترتيب الرئيسية</b><small>اسحب ≡ للتحريك · ⤡ للتصغير · ⊖ للإخفاء</small></div><button class="btn g" data-act="hb_reset">الافتراضي</button><button class="btn s" data-act="hb_done">تم</button></div>`:''}
 <div id="hblocks" class="${HED?'hed':''}">${hbOrder().map(k=>{const hid=hbHid(k),sm=hbSm(k);if(hid&&!HED)return '';const h=hbBody(k,d,sm);if(!h&&!HED)return '';
  return `<div class="hb ${sm?'hbsm':''} ${hid?'off':''}" data-hb="${k}">${HED?`<div class="hbtools"><span class="hbh" aria-label="اسحب للتحريك">≡</span><b>${hbLbl(k)}</b><button data-act="hb_sz" data-k="${k}">${sm?'⤢ كاملة':'⤡ مصغّرة'}</button><button data-act="hb_hide" data-k="${k}">${hid?'＋ أظهِر':'⊖ أخفِ'}</button></div>`:''}<div class="hbc">${h||`<div class="card hbph">لا يظهر الآن (يظهر حين يكون له محتوى)</div>`}</div></div>`}).join('')}</div>`}
function hbEnter(){if(HED)return;HED=true;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}render();const b=$('.hedbar');if(b)b.scrollIntoView({block:'start',behavior:'smooth'})}
document.addEventListener('pointerdown',e=>{if(HED||S.tab!=='home')return;const b=e.target.closest('#hblocks .hb');if(!b||e.target.closest('input,textarea,select,[contenteditable]'))return;
 const x0=e.clientX,y0=e.clientY;clearTimeout(HBLP&&HBLP.t);HBLP={x0,y0,t:setTimeout(()=>{HBLP=null;HBSWALLOW=Date.now();hbEnter()},550)}});
document.addEventListener('pointermove',e=>{if(HBLP&&Math.hypot(e.clientX-HBLP.x0,e.clientY-HBLP.y0)>9){clearTimeout(HBLP.t);HBLP=null}});
['pointerup','pointercancel','scroll'].forEach(ev=>document.addEventListener(ev,()=>{if(HBLP){clearTimeout(HBLP.t);HBLP=null}},true));
document.addEventListener('click',e=>{if(Date.now()-HBSWALLOW<700){e.preventDefault();e.stopPropagation();HBSWALLOW=0}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#hblocks .hb'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.hbh');if(!h||!HED)return;const r=h.closest('.hb');e.preventDefault();HBDRAG={r,list:r.parentNode,id:e.pointerId,moved:false};r.classList.add('drg');try{h.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener('pointermove',e=>{if(!HBDRAG||e.pointerId!==HBDRAG.id)return;e.preventDefault();const y=e.clientY,{r,list}=HBDRAG;
 const sibs=[...list.children].filter(x=>x!==r&&x.classList.contains('hb'));let before=null;for(const x of sibs){const b=x.getBoundingClientRect();if(y<b.top+b.height/2){before=x;break}}
 if(before!==r.nextElementSibling&&!(before===null&&r===list.lastElementChild)){list.insertBefore(r,before);HBDRAG.moved=true}
 if(y<70)window.scrollBy(0,-14);else if(y>innerHeight-90)window.scrollBy(0,14)},{passive:false});
const hbDrop=()=>{if(!HBDRAG)return;const {r,list,moved}=HBDRAG;HBDRAG=null;r.classList.remove('drg');if(moved){r.classList.add('lofl');setTimeout(()=>r.classList.remove('lofl'),700);PREFS.homeOrder=[...list.querySelectorAll('.hb')].map(x=>x.dataset.hb);prefsSave()}};
document.addEventListener('pointerup',hbDrop);document.addEventListener('pointercancel',hbDrop);
function hbActs(){Object.assign(A,{hb_done:()=>{HED=false;render();toast('حُفظ ترتيب الرئيسية ✓')},hb_sz:d=>{hbTog('homeSm',d.k);render()},hb_hide:d=>{hbTog('homeHide',d.k);render()},
 hb_reset:()=>{if(!confirm('إعادة الرئيسية إلى ترتيبها الافتراضي وإظهار كل الأقسام بحجمها الكامل؟'))return;PREFS.homeOrder=[];PREFS.homeHide=[];PREFS.homeSm=[];prefsSave();render()}});}
function vHome(){
 setTimeout(()=>{loadCal();loadUsage();qnWire();S.items.filter(isQuick).forEach(i=>{const q=QSUG[i.id];if(!q)qnClassify(i.id);else if(q.src!=='manual'&&q.src!=='rule'){const r=clsRule(i.text);if(r){QSUG[i.id]=r;qsSave();qnRefresh()}}})},0);
 const d=due();
 const h=new Date().getHours(),g=h<12?'صباح الخير':h<18?'نهارك سعيد':'مساء الخير';
 return `<div style="padding:8px 0 4px"><div style="color:var(--muted);font-size:14px">${g}</div><div style="font-size:24px;font-weight:700;letter-spacing:-.3px">الدكتور يحيى الحربي</div></div>
 <div class="searchbar" style="margin-top:8px">${ic('search')}<input id="hq" placeholder="ابحث في كل الفوائد…" type="search" enterkeyhint="search"></div>
 ${usageWarn()}
 ${hbBlocks(d)}`}
function tpfRow(){if(!S.fieldF||!S.nbF||!S.topicF||(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF)))return '';
 const c={};S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook===S.nbF&&i.topic){const k=i.topic.split(/\s*>\s*/)[0];c[k]=(c[k]||0)+1}});
 const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]);if(!ks.length)return '';
 return `<div class="scroll nbs"><span class="chip ${!S.topicF?'on':''}" data-act="tpf" data-p="">📂 كل المجلدات</span>${ks.map(k=>`<span class="chip ${S.topicF===k?'on':''}" data-act="tpf" data-p="${esc(k)}">📁 ${esc(k)} <small style="opacity:.7">${c[k]}</small></span>`).join('')}</div>`}
function libFrom(){if(S.tab!=='lib')S.from={t:S.tab,y:window.scrollY}}
function libBack(){
 const F=S.from,T={home:'الرئيسية',map:'المكتبات',studio:'الاستوديو',learn:'التعلّم',review:'المراجعة',cal:'التقويم'};
 let t='';if(S.inbox)t=F&&T[F.t]?'رجوع إلى '+T[F.t]:'كل الفوائد';else if(S.sciShow)t='كل الفوائد';else if(S.nbF&&S.topicF)t='رجوع إلى '+S.nbF;else if(F&&T[F.t])t='رجوع إلى '+T[F.t];else if(S.nbF)t='رجوع إلى '+S.fieldF;else if(S.fieldF||S.topicF)t='كل الفوائد';
 return t?`<button class="lbk" data-act="lib_back"><span class="lbi">${ic('chev')}</span>${esc(t)}</button>`:'';
}
/* ---------- طرق العرض والإضافة من داخل المكان (v1.92) ---------- */
const VW_ITEM={card:['▤','بطاقات'],list:['☰','قائمة'],grid:['▦','شبكة']},VW_BOX={grid:['▦','شبكة'],list:['☰','قائمة']};
const vwCtx=()=>[S.fieldF||'*',S.nbF||'*',S.topicF||'*'].join('|');
function vwGet(kind,ctx,def){let M={};try{M=JSON.parse(localStorage.getItem('vw_'+kind)||'{}')}catch(e){}if(ctx)return M[ctx]||def||(kind==='item'?'card':kind==='nav'?'list':'grid');return M[vwCtx()]||M._last||(kind==='item'?'card':'grid')}
function vwSet(kind,v,ctx){let M={};try{M=JSON.parse(localStorage.getItem('vw_'+kind)||'{}')}catch(e){}if(ctx){M[ctx]=v;try{localStorage.setItem('vw_'+kind,JSON.stringify(M))}catch(e){}return}M[vwCtx()]=v;M._last=v;try{localStorage.setItem('vw_'+kind,JSON.stringify(M))}catch(e){}}
const vwSeg=(kind,cur,D,ctx)=>`<span class="vwseg" role="group" aria-label="طريقة العرض">${Object.entries(D).map(([k,v])=>`<button class="${cur===k?'on':''}" data-act="vw_set" data-k="${kind}" data-v="${k}"${ctx?` data-c="${esc(ctx)}"`:''} title="${v[1]}" aria-label="${v[1]}">${v[0]}</button>`).join('')}</span>`;

/* أنماط العرض العامة لكل قائمة في التطبيق (v1.93) */
const VW_NAV={list:['☰','قائمة'],grid:['▦','مربعات']};
function vwBar(label,kind,ctx,D,def,ex){const v=vwGet(kind,ctx,def);return `<div class="sec vwbar"><span>${label}</span><span class="vwbr">${ex||''}${vwSeg(kind,v,D,ctx)}</span></div>`}
function itemsView(L,ctx,def,term){const v=vwGet('item',ctx,def),Rn=v==='list'?itemRow:v==='grid'?itemTile:itemCard;return `<div class="lv-${v}">${L.map(i=>Rn(i,term)).join('')}</div>`}
const navCls=ctx=>'setlist sl-'+vwGet('nav',ctx,'list');
function hereCtx(){if(S.inbox||S.sciShow||S.q)return null;let f=S.fieldF,nb=S.nbF,tp=S.topicF;if(!f&&tp){const it=S.items.find(i=>i.topic===tp||String(i.topic).startsWith(tp+' >'));if(it){f=it.field;nb=it.notebook}}if(!f)return null;if(f===VAULT_LIB&&VAULT_SH.includes(nb)&&!VAULT.open)return null;return {field:f,notebook:nb||'',topic:tp||''}}
function hereBtn(){const c=hereCtx();if(!c)return '';const nm=c.topic?c.topic.split('>').pop().trim():c.notebook||c.field;return `<button class="btn w herebtn" data-act="new_here">${ic('plus')} إضافة في «${esc(nm)}»</button>`}
function itemRow(i,term){const sel=S.sel.has(i.id),b=mdPlain(bodyNoTitle(i).replace(YTRE,'')).replace(/\s+/g,' ').trim();
 return `<div class="irow ${sel?'sel':''}" data-act="open" data-id="${i.id}">${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}<span class="irico">${icoH(i.icon)||libE(i.field)}</span><span class="irt"><b>${hl(i.title||autoTitle(i.text),term)}</b><small>${hl(b.slice(0,110),term)}${b.length>110?'…':''}</small></span><span class="irm">${natOf(i)==='fw'?'':NAT[natOf(i)][0]}${i.fav?'<i class="fv">★</i>':''}</span></div>`}
function itemTile(i,term){const sel=S.sel.has(i.id),img=(i.media||[]).find(m=>m.k==='img'&&m.p);
 return `<div class="itile ${sel?'sel':''}" data-act="open" data-id="${i.id}" style="--lc:${dcol(i.field)}">${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}${img?`<img class="itimg" data-sp="${esc(img.p)}" alt="">`:`<span class="itico">${icoH(i.icon)||libE(i.field)}</span>`}<b>${hl(i.title||autoTitle(i.text),term)}</b><small>${esc(i.topic?i.topic.split('>').pop().trim():i.notebook||i.field)}</small></div>`}
function boxesHTML(){if(S.inbox||S.sciShow||S.q)return '';if(LED&&ledOn()&&LED.k!=='lib')return ledHTML();const v=vwGet('box');let L=[],ttl='';
 if(S.fieldF&&!S.nbF){ttl='الرفوف';const c={};((SHELVES.find(d=>d.n===S.fieldF)||{nb:[]}).nb||[]).forEach(n=>{c[n]=0});S.items.filter(i=>i.field===S.fieldF).forEach(i=>{const n=i.notebook||'';c[n]=(c[n]||0)+1});
  L=ordE(Object.entries(c).filter(([n])=>!(S.fieldF===VAULT_LIB&&!VAULT.open&&VAULT_SH.includes(n))),(PREFS.nbOrder||{})[S.fieldF]).map(([n,k])=>({st:bxSt(i=>i.field===S.fieldF&&(i.notebook||'')===n),act:'nb',arg:`data-f="${esc(n)}"`,e:n?shelfIc(S.fieldF,n):'🗂️',t:n||'بلا رف',c:k,sub:(()=>{const s2=new Set(S.items.filter(i=>i.field===S.fieldF&&i.notebook===n&&i.topic).map(i=>i.topic.split(/\s*>\s*/)[0]));return s2.size?s2.size+' مجلد':''})()}))}
 else if(S.fieldF&&S.nbF&&!S.topicF){ttl='المجلدات';const c={};((PREFS.subs||{})[S.fieldF+'|'+S.nbF]||[]).forEach(n=>{const k=String(n).split('>')[0].trim();if(k)c[k]=0});S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook===S.nbF&&i.topic){const k=i.topic.split(/\s*>\s*/)[0];c[k]=(c[k]||0)+1}});
  L=ordE(Object.entries(c),(PREFS.tpOrder||{})[S.fieldF+'|'+S.nbF]).map(([n,k])=>({st:bxSt(i=>i.field===S.fieldF&&i.notebook===S.nbF&&(i.topic||'').split(/\s*>\s*/)[0]===n),act:'tpf',arg:`data-p="${esc(n)}"`,e:'📁',t:n,c:k,sub:''}))}
 if(!L.length)return '';
 return `<div class="boxhd"><b>${ttl} <small>${L.length}</small></b><span class="vwbr">${S.fieldF===VAULT_LIB?'':`<a class="lnk" data-act="led_open">✎ تعديل</a>`}${vwSeg('box',v,VW_BOX)}</span></div><div class="boxes ${v}">${L.map(x=>`<button class="box" data-act="${x.act}" ${x.arg}${S.fieldF?` style="--lc:${dcol(S.fieldF)}"`:''}><span class="bxe">${x.e}</span><span class="bxt"><b>${esc(x.t)}</b>${x.sub?`<small>${x.sub}</small>`:''}${x.st&&x.st.last?`<small class="bxl">آخر إضافة ${relT(x.st.last)}</small>`:''}</span><span class="cnt">${x.c}</span>${x.st&&x.c?`<i class="bxp" style="--p:${x.st.pct}%" title="${x.st.pct}% موثّقة أو جاهزة"></i>`:''}</button>`).join('')}</div>`}
function bxSt(f){let n=0,v=0,last=0;S.items.forEach(i=>{if(!f(i))return;n++;const g=stageOf(i);if(g==='verified'||g==='ready')v++;const t=Number(i.created)||0;if(t>last)last=t});return {n,last,pct:n?Math.round(v*100/n):0}}
function relT(t){const d=Math.floor((Date.now()-t)/864e5);if(d<1)return 'اليوم';if(d<2)return 'أمس';if(d<3)return 'قبل يومين';if(d<11)return 'قبل '+d+' أيام';if(d<14)return 'قبل '+d+' يوماً';if(d<60){const w=Math.round(d/7);return w===2?'قبل أسبوعين':'قبل '+w+' أسابيع'}const m=Math.round(d/30);if(m<12)return m===2?'قبل شهرين':m<=10?'قبل '+m+' أشهر':'قبل '+m+' شهراً';const y=Math.round(d/365);return y===1?'قبل سنة':y===2?'قبل سنتين':'قبل '+y+' سنوات'}
function vLib(){
 {const fk=S.fieldF+'|'+S.nbF;if(S._fk!==fk){S._fk=fk;S.formF=''}if(S.fieldF||S.nbF)S.subjF=''}
 const l=S.items.filter(matches).slice().reverse();if(S.inbox)l.sort((a,b)=>pendHas(b)-pendHas(a));if(S.nbF===FU_NB)l.sort((a,b)=>(fuOpen(a)?a.fu.due:9e15)-(fuOpen(b)?b.fu.due:9e15));
 const used=DOMAINS.filter(d=>S.items.some(i=>i.field===d.n));
 if(shLvl())return shView(l);
 return `${libBack()}<div class="searchbar">${ic('search')}<input id="q" placeholder="ابحث في الفوائد والمصادر والرفوف…" value="${esc(S.q)}" type="search"></div>
 <div class="row" style="gap:8px;margin:0 0 10px"><button class="btn ai" style="flex:1" data-act="ask_open">💬 اسأل مكتبتك</button><button class="btn g" data-act="glos_open">📖 معجمي</button></div>
 <div class="scroll"><span class="chip ${!S.fieldF?'on':''}" data-act="field" data-f="">الكل</span>${used.map(d=>`<span class="chip ${S.fieldF===d.n?'on':''}" data-act="field" data-f="${esc(d.n)}">${libE(d.n)} ${esc(d.n)}</span>`).join('')}</div>
 ${S.fieldF&&S.nbF?(()=>{const nbs=mostCommon(S.items.filter(i=>i.field===S.fieldF).map(i=>i.notebook));return nbs.length?`<div class="scroll nbs"><span class="chip ${!S.nbF?'on':''}" data-act="nb" data-f="">كل الرفوف</span>${nbs.map(n=>`<span class="chip ${S.nbF===n?'on':''}" data-act="nb" data-f="${esc(n)}">${shelfIc(S.fieldF,n)} ${esc(n)}</span>`).join('')}</div>`:''})():''}
 ${S.fieldF&&S.nbF&&!(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF))?(()=>{const p=shImg(S.fieldF,S.nbF);const em=p?`<img class="shbig" data-sp="${esc(p)}" alt="">`:`<span class="shemo">${shelfE(S.nbF)}</span>`;const hasI=p||S.items.some(i=>i.field===S.fieldF&&i.notebook===S.nbF&&(i.media||[]).some(m=>m.k==='img'&&m.p));return `<div class="shban">${hasI?`<button type="button" class="shemb" data-act="shimg_pick" aria-label="${p?'تغيير':'اختيار'} صورة الرف" title="${p?'تغيير':'اختيار'} صورة الرف">${em}<span class="shcam">🖼</span></button>`:em}<div class="sht"><b>${esc(S.nbF)}</b><small>${esc(S.fieldF)}</small></div>${S.nbF===SORT_SH?`<button class="btn ai" data-act="srt_open">✨ فرز</button>`:''}</div>`})():''}
 ${inboxBan()}
 ${S.sciShow?`<div class="row" style="margin-bottom:8px"><span class="chip on" data-act="sci_clr">🧪 نتائج التفريغ (${S.sciShow.length}) ${ic('x').replace('class="i"','class="i" style="width:14px;height:14px"')}</span></div>`:''}
 ${subjBan()}${tpfRow()}${formRow()}
 ${stageFilterRow()}
 ${S.topicF&&!S.nbF?`<div class="row" style="margin-bottom:8px"><span class="chip on" data-act="topicclr">${esc(S.topicF)} ${ic('x').replace('class="i"','class="i" style="width:14px;height:14px"')}</span></div>`:''}
 ${hereBtn()}${boxesHTML()}
 ${srtBar(l)}
 <div class="row" style="justify-content:space-between;align-items:center;margin:2px 0 8px;gap:8px"><span style="font-size:13px;color:var(--muted)">${l.length} نتيجة</span><span style="flex:1"></span>${l.length?vwSeg('item',vwGet('item'),VW_ITEM):''}<a style="color:var(--primary);cursor:pointer;font-size:14px" data-act="selmode">${S.selMode?'إلغاء التحديد':'تحديد'}</a></div>
 ${S.selMode?`<div class="selbar"><span>${S.sel.size} محددة</span><span style="margin-right:auto"></span><a data-act="selall" style="cursor:pointer">تحديد الكل</a>${S.sel.size?`<a data-act="cp_many" style="cursor:pointer">نسخ</a>`:''}<a data-act="tab" data-t="studio" style="cursor:pointer;font-weight:700">إلى الاستوديو ‹</a></div>`:''}
 ${(()=>{const v=vwGet('item'),R=v==='list'?itemRow:v==='grid'?itemTile:itemCard;return srtList(l,v,R)})()}${l.length>S.lim?`<button class="btn g w more" data-act="more" style="margin-top:10px">عرض المزيد (${l.length-S.lim} متبقية)</button>`:''}`}
/* ---------- شاشة الرف المنظمة (v2.03) ---------- */
const shLvl=()=>S.tab==='lib'&&!S.inbox&&!S.sciShow&&!(S.topicF&&!S.nbF)&&!(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF)&&!VAULT.open);
function shQ(){return `<span class="shq"><button type="button" class="shqb" data-act="sh_find" aria-label="بحث">${ic('search')}</button><button type="button" class="shqb" data-act="flt_open" aria-label="تصفية">⚲</button></span>`}
(()=>{let raf=0;const upd=()=>{raf=0;const t=$('#top');if(t)document.documentElement.style.setProperty('--toph',t.offsetHeight+'px');const h=document.querySelector('.shhd');if(h)h.classList.toggle('mini',window.scrollY>140)};addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);setInterval(()=>{if(!raf)raf=requestAnimationFrame(upd)},1200)})();
function favBar(){const L=S.items.filter(i=>i.fav),k=new Set(L.map(i=>i.field)).size;return `<button type="button" class="favbar" data-act="fav_open"><span class="fvi">★</span><span class="fvt"><b>المفضلة</b><small>${L.length?L.length+' فائدة في '+k+(k===1?' مكتبة':' مكتبات'):'انقر ☆ في أي بطاقة لتجتمع هنا'}</small></span><span class="fvc">${L.length}</span>${ic('chev')}</button>`}
function favHead(){const L=S.items.filter(i=>i.fav),c={};L.forEach(i=>{c[i.field]=(c[i.field]||0)+1});const fs=DOMAINS.map(d=>d.n).filter(n=>c[n]).concat(Object.keys(c).filter(n=>!DOMAINS.some(d=>d.n===n)));
 return `<div class="shhd"><button type="button" class="shbk" data-act="lib_back" aria-label="رجوع">${ic('chev')}</button><span class="shemo" style="color:#f5b301">★</span><div class="shsw" style="cursor:default"><b>المفضلة${S.fieldF?' · '+esc(S.fieldF):''}</b><small>${L.length} فائدة · موزعة على ${fs.length} ${fs.length===1?'مكتبة':'مكتبات'}</small></div>${shQ()}</div>
 <div class="scroll favch"><button type="button" class="chip ${!S.fieldF?'on':''}" data-act="fav_f" data-f="">الكل <small>${L.length}</small></button>${fs.map(f=>`<button type="button" class="chip ${S.fieldF===f?'on':''}" data-act="fav_f" data-f="${esc(f)}">${libE(f)} ${esc(f)} <small>${c[f]}</small></button>`).join('')}</div>`}
function favList(l){if(S.fieldF)return null;const g={};l.forEach(i=>{(g[i.field]=g[i.field]||[]).push(i)});const fs=DOMAINS.map(d=>d.n).filter(n=>g[n]).concat(Object.keys(g).filter(n=>!DOMAINS.some(d=>d.n===n)));const v=vwGet('item'),R=v==='list'?itemRow:v==='grid'?itemTile:itemCard;
 return fs.map(f=>`<div class="favg"><button type="button" class="favgh" data-act="fav_f" data-f="${esc(f)}" style="--lc:${dcol(f)}"><span>${libE(f)} ${esc(f)}</span><small>${g[f].length}</small></button><div class="lv-${v}">${g[f].map(i=>R(i)).join('')}</div></div>`).join('')}
function shHead(){if(S.favV)return favHead();if(!S.nbF){const n=S.fieldF?S.items.filter(i=>i.field===S.fieldF).length:S.items.length,bt=libBack();
 return `<div class="shhd">${bt?`<button type="button" class="shbk" data-act="lib_back" aria-label="رجوع">${ic('chev')}</button>`:''}<span class="shemo">${S.fieldF?libE(S.fieldF):'📚'}</span><button type="button" class="shsw" data-act="sh_switch" aria-label="تنقل بين المكتبات"><b>${esc(S.fieldF||'كل الفوائد')}</b><small>${n} بطاقة</small></button>${shQ()}<button type="button" class="shswb" data-act="sh_switch">المكتبات ▾</button></div>`}
 const p=shImg(S.fieldF,S.nbF);const em=p?`<img class="shbig" data-sp="${esc(p)}" alt="">`:`<span class="shemo">${shelfE(S.nbF)}</span>`;const hasI=p||S.items.some(i=>i.field===S.fieldF&&i.notebook===S.nbF&&(i.media||[]).some(m=>m.k==='img'&&m.p));
 return `<div class="shhd"><button type="button" class="shbk" data-act="lib_back" aria-label="رجوع إلى ${esc(S.topicF?S.nbF:S.fieldF)}">${ic('chev')}</button>${hasI?`<button type="button" class="shemb" data-act="shimg_pick" aria-label="صورة الرف">${em}<span class="shcam">🖼</span></button>`:em}<button type="button" class="shsw" data-act="sh_switch" aria-label="تنقل بين الرفوف والمكتبات"><b>${esc(S.nbF)}</b><small>${libE(S.fieldF)} ${esc(S.fieldF)}</small></button>${shQ()}<button type="button" class="shswb" data-act="sh_switch">الرفوف ▾</button>${S.nbF===SORT_SH?`<button class="btn ai" data-act="srt_open">✨ فرز</button>`:''}</div>`}
function shView(l){const m=srtGet(),nf=(S.formF?1:0)+(S.stF?1:0),tm=m==='topic';
 return `${shHead()}
 <div class="sqrow"><div class="searchbar">${ic('search')}<input id="q" placeholder="${S.nbF?'ابحث في هذا الرف…':S.fieldF?'ابحث في هذه المكتبة…':'ابحث في كل الفوائد…'}" value="${esc(S.q)}" type="search"></div><button type="button" class="tb ask" data-act="ask_open" aria-label="اسأل مكتبتك"><span>💬</span><small>اسأل</small></button><button type="button" class="tb glos" data-act="glos_open" aria-label="معجمي"><span>📖</span><small>معجمي</small></button></div>
 ${subjBan()}${tpfRow()}${S.nbF||S.favV?'':boxesHTML()}
 <div class="shtb">${S.nbF?`<button type="button" class="tbp" data-act="srt_menu" aria-label="الترتيب">${SRT[m]?SRT[m][0]+' '+SRT[m][1]:'⇅ ترتيب'} ▾</button>`:''}<button type="button" class="tbp ${nf?'on':''}" data-act="flt_open" aria-label="تصفية">⚲ تصفية${nf?' ('+nf+')':''}</button>${l.length?vwSeg('item',vwGet('item'),VW_ITEM):''}<button type="button" class="tbp ${S.selMode?'on':''}" data-act="selmode">${S.selMode?'✕ إلغاء':'☑ تحديد'}</button><span class="cnt">${l.length} بطاقة</span></div>
 ${S.formF||S.stF?`<div class="tipl">${S.formF?`<button class="tbp on" data-act="form_f" data-f="">${(FORMS[S.formF]||['🧩'])[0]} ${esc(S.formF)} ✕</button>`:''}${S.stF?`<button class="tbp on" data-act="stf" data-s="">${(STAGES.find(x=>x[0]===S.stF)||['','',''])[2]} ${esc((STAGES.find(x=>x[0]===S.stF)||['',S.stF])[1])} ✕</button>`:''}</div>`:''}
 ${S.nbF&&tm&&!S.q&&l.length?shTip(l):''}
 ${S.nbF?boxesHTML():''}
 ${S.selMode?`<div class="selbar"><span>${S.sel.size} محددة</span><span style="margin-right:auto"></span><a data-act="selall" style="cursor:pointer">تحديد الكل</a>${S.sel.size?`<a data-act="cp_many" style="cursor:pointer">نسخ</a>`:''}<a data-act="tab" data-t="studio" style="cursor:pointer;font-weight:700">إلى الاستوديو ‹</a></div>`:''}
 ${!l.length?shEmpty():S.favV&&!S.fieldF&&!S.q?(l.length?favList(l):'<div class="empty" style="text-align:center;padding:30px 10px;color:var(--muted)">لا مفضلة بعد. انقر ☆ في أي بطاقة، أو اسحبها واختر «مفضلة».</div>'):(()=>{const v=vwGet('item'),R=v==='list'?itemRow:v==='grid'?itemTile:itemCard;return srtList(l,v,R)})()}${!S.favV&&l.length>S.lim?`<button class="btn g w more" data-act="more" style="margin-top:10px">عرض المزيد (${l.length-S.lim} متبقية)</button>`:''}`}
function shEmpty(){if(cloud&&user&&!PULLED&&!S.items.length)return `<div class="skl" aria-label="يجري التحميل">${'<div class="sk"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i></div>'.repeat(4)}</div>`;
 if(S.q)return `<div class="emp"><div class="emi">🔍</div><b>لا نتائج لـ«${esc(S.q)}»</b><p>جرّب كلمة أخرى${S.fieldF||S.nbF||S.favV?'، أو ابحث في كل فوائدك':''}.</p>${S.fieldF||S.nbF||S.favV?`<button class="btn" data-act="emp_all">ابحث في كل الفوائد</button>`:''}</div>`;
 if(S.stF||S.formF)return `<div class="emp"><div class="emi">⚲</div><b>لا بطاقات بهذه التصفية</b><p>غيّر التصفية أو ألغِها لترى كل بطاقات المكان.</p><button class="btn" data-act="emp_clr">إلغاء التصفية</button></div>`;
 if(S.favV)return `<div class="emp"><div class="emi">⭐</div><b>لا مفضلة بعد</b><p>انقر ☆ في قائمة أي بطاقة، أو اسحبها واختر «مفضلة»، فتجتمع هنا.</p></div>`;
 return `<div class="emp"><div class="emi">${S.nbF?shelfE(S.nbF):S.fieldF?libE(S.fieldF):'📚'}</div><b>${S.nbF?'هذا الرف ينتظر أول فائدة':S.fieldF?'هذه المكتبة ينتظرها أول فائدة':'مكتبتك تنتظر أول فائدة'}</b><p>كل فائدة تقيّدها اليوم رصيد تعود إليه غداً.</p><button class="btn ai" data-act="new">＋ أضف أول فائدة${S.nbF?' هنا':''}</button></div>`}
function shTip(l){if(!l.some(i=>subjOf(i).length))return srtTopicBox(l);const n=l.filter(i=>!subjOf(i).length).length;
 return `<div class="tipl"><button type="button" class="tbp" data-act="vm_open">🏷️ الموضوعات</button>${n?`<span>${n} بلا موضوع</span>${S.aiOn?`<button type="button" class="tbp ai" data-act="subj_ai" ${SRTBUSY?'disabled':''}>${SRTBUSY?'يقترح…':'✨ اقترح'}</button>`:''}`:''}</div>`}
function sheetLibSwitch(){const used=DOMAINS.filter(d=>S.items.some(i=>i.field===d.n)),c={};S.items.forEach(i=>{c[i.field]=(c[i.field]||0)+1});
 openSheet(`<div class="hd"><h2>📚 المكتبات</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="swl"><button type="button" class="swr ${!S.fieldF?'on':''}" data-act="sw_lib" data-f=""><span class="swi">📚</span><span class="swn">كل الفوائد</span><small>${S.items.length}</small></button>${used.map(d=>`<button type="button" class="swr ${S.fieldF===d.n?'on':''}" data-act="sw_lib" data-f="${esc(d.n)}"><span class="swi">${libE(d.n)}</span><span class="swn">${esc(d.n)}</span><small>${c[d.n]||0}</small></button>`).join('')}</div>`)}
function sheetShSwitch(){if(!S.nbF)return sheetLibSwitch();const nbs=(()=>{const c={};S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook)c[i.notebook]=(c[i.notebook]||0)+1});const no=(PREFS.nbOrder||{})[S.fieldF]||((SHELVES.find(d=>d.n===S.fieldF)||{}).nb)||[];return Object.keys(c).sort((a,b)=>(no.indexOf(a)+1||99)-(no.indexOf(b)+1||99)).map(n=>[n,c[n]])})();
 const used=DOMAINS.filter(d=>S.items.some(i=>i.field===d.n));
 openSheet(`<div class="hd"><h2>${libE(S.fieldF)} ${esc(S.fieldF)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="sec"><span>الرفوف</span></div><div class="swl">${nbs.map(([n,c])=>`<button type="button" class="swr ${n===S.nbF?'on':''}" data-act="sw_nb" data-f="${esc(n)}"><span class="swi">${shelfIc(S.fieldF,n)}</span><span class="swn">${esc(n)}</span><small>${c}</small></button>`).join('')}</div>
 <button type="button" class="btn g w" style="margin:10px 0" data-act="sw_nb" data-f="">كل رفوف «${esc(S.fieldF)}»</button>
 <div class="sec"><span>مكتبة أخرى</span></div><div class="chips">${used.map(d=>`<button type="button" class="chip ${S.fieldF===d.n?'on':''}" data-act="sw_lib" data-f="${esc(d.n)}">${libE(d.n)} ${esc(d.n)}</button>`).join('')}</div>`)}
function sheetSrtMenu(){const m=srtGet();openSheet(`<div class="hd"><h2>⇅ ترتيب البطاقات</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="swl">${Object.entries(SRT).map(([k,v])=>`<button type="button" class="swr ${m===k?'on':''}" data-act="srt_pick" data-k="${k}"><span class="swi">${v[0]}</span><span class="swn">${v[1]}</span>${m===k?'<small>✓</small>':''}</button>`).join('')}</div>`)}
function sheetFlt(){const L=S.items.filter(i=>(!S.fieldF||i.field===S.fieldF)&&(!S.nbF||i.notebook===S.nbF)&&!(isVault(i)&&!VAULT.open)),fc={},sc={};L.forEach(i=>{if(i.form)fc[i.form]=(fc[i.form]||0)+1;const g=stageOf(i);sc[g]=(sc[g]||0)+1});
 openSheet(`<div class="hd"><h2>⚲ تصفية «${esc(S.nbF||S.fieldF||'كل الفوائد')}»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="sec"><span>الشكل</span></div><div class="chips"><button type="button" class="chip ${!S.formF?'on':''}" data-act="flt_set" data-k="form" data-v="">الكل</button>${Object.keys(FORMS).filter(k=>fc[k]).map(k=>`<button type="button" class="chip ${S.formF===k?'on':''}" data-act="flt_set" data-k="form" data-v="${esc(k)}">${FORMS[k][0]} ${esc(k)} <small>${fc[k]}</small></button>`).join('')||'<span class="muted" style="font-size:13px">لا أشكال محددة في هذا الرف</span>'}</div>
 <div class="sec"><span>مرحلة الفائدة</span></div><div class="chips"><button type="button" class="chip ${!S.stF?'on':''}" data-act="flt_set" data-k="st" data-v="">الكل</button>${STAGES.map(([k,n,e])=>`<button type="button" class="chip ${S.stF===k?'on':''}" data-act="flt_set" data-k="st" data-v="${k}">${e} ${n} <small>${sc[k]||0}</small></button>`).join('')}</div>
 <button type="button" class="btn w" style="margin-top:14px" data-act="close">عرض ${S.items.filter(matches).length} بطاقة</button>`)}
/* سحب البطاقة لكشف أوامرها، والضغطة المطولة لمعاينتها (v2.05) */
let SWSWALLOW=0;
document.addEventListener('click',e=>{if(Date.now()-SWSWALLOW<450){e.preventDefault();e.stopPropagation();SWSWALLOW=0;return}const o=document.querySelector('.swp.open');if(o&&!e.target.closest('.swp.open .swa')){swClose(o);if(e.target.closest('.swp')===o){e.preventDefault();e.stopPropagation()}}},true);
function swClose(w){if(!w)return;const c=w.querySelector('.card.it');if(c){c.style.transition='transform .22s ease';c.style.transform=''}w.classList.remove('open','sl','sr')}
(()=>{let w=null,c=null,x0=0,y0=0,dx=0,ax='',lp=null,t0=0;
 const cancelLp=()=>{if(lp){clearTimeout(lp);lp=null}};
 document.addEventListener('touchstart',e=>{const card=e.target.closest&&e.target.closest('.swp>.card.it');if(!card||S.selMode||e.target.closest('button,a,.qib,input,textarea,[data-act=subj_go],[data-act=srcs]'))return;
  const o=document.querySelector('.swp.open');if(o&&o!==card.parentNode)swClose(o);
  w=card.parentNode;c=card;const t=e.touches[0];x0=t.clientX;y0=t.clientY;dx=0;ax='';t0=Date.now();c.style.transition='none';
  cancelLp();lp=setTimeout(()=>{lp=null;if(ax)return;SWSWALLOW=Date.now();try{navigator.vibrate&&navigator.vibrate(10)}catch(x){}sheetPeek(w.dataset.id);w=null;c=null},520)},{passive:true});
 document.addEventListener('touchmove',e=>{if(!c)return;const t=e.touches[0],mx=t.clientX-x0,my=t.clientY-y0;
  if(!ax){if(Math.abs(mx)<8&&Math.abs(my)<8)return;cancelLp();ax=Math.abs(mx)>Math.abs(my)*1.2?'x':'y';if(ax==='y'){c=null;w=null;return}}
  e.preventDefault();const base=w.classList.contains('open')?(w.classList.contains('sl')?-190:190):0;dx=Math.max(-220,Math.min(220,base+mx));c.style.transform=`translateX(${dx}px)`;w.classList.toggle('sl',dx<0);w.classList.toggle('sr',dx>0)},{passive:false});
 const end=()=>{cancelLp();if(!c||ax!=='x'){c=null;w=null;return}SWSWALLOW=Date.now();c.style.transition='transform .22s ease';
  if(Math.abs(dx)>64){c.style.transform=`translateX(${dx<0?-190:190}px)`;w.classList.add('open');try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}}else swClose(w);c=null;w=null};
 document.addEventListener('touchend',end);document.addEventListener('touchcancel',end)})();
function sheetPeek(id){const i=S.items.find(x=>x.id===id);if(!i)return;
 openSheet(`<div class="hd"><h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${icoH(i.icon)} ${esc(ttlOf(i)||'معاينة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="peek"><div class="pkx">${esc(mdPlain(bodyNoTitle(i)).trim()).replace(/\n/g,'<br>')}</div><div class="pkm">${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${subjOf(i).length?' · #'+subjOf(i).map(esc).join(' #'):''}</div></div>
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn w" style="flex:2" data-act="pk_open" data-id="${id}">فتح البطاقة</button><button class="btn g" style="flex:1" data-act="it_more" data-id="${id}">⋯ خيارات</button></div>`)}
function sheetItMore(id){const i=S.items.find(x=>x.id===id);if(!i)return;const r=(a,e,t,c)=>`<button type="button" class="swr${c?' dng':''}" data-act="${a}" data-id="${id}"><span class="swi">${e}</span><span class="swn">${t}</span></button>`;
 openSheet(`<div class="hd"><h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttlOf(i)||'البطاقة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="swl">${r('edit','✏️','تعديل')}${isVault(i)?'':r('mv_item','📂','نقل إلى رف آخر')}${r('i_copy','⧉','نسخ')}${r('it_favm',i.fav?'★':'☆',i.fav?'إزالة من المفضلة':'إضافة إلى المفضلة')}${r('it_delm','🗑','حذف','d')}</div>`)}
function shActs(){Object.assign(A,{emp_all:()=>{const q=S.q;S.fieldF='';S.nbF='';S.topicF='';S.favV=false;S.q=q;render()},emp_clr:()=>{S.stF='';S.formF='';render()},sh_find:()=>{scrollTo({top:0,behavior:'smooth'});setTimeout(()=>{const q=$('#q');if(q)q.focus()},350)},fav_open:()=>{S.tab='lib';S.favV=true;S.fieldF='';S.nbF='';S.topicF='';S.q='';S.inbox=null;S.sciShow=null;S.stF='';S.formF='';S.subjF='';render();scrollTo(0,0)},fav_f:d=>{S.fieldF=d.f;render();scrollTo(0,0)},pk_open:d=>{closeSheet();setTimeout(()=>sheetItem(d.id),60)},it_favs:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.fav=!i.fav;i.updated=Date.now();save();render();toast(i.fav?'أُضيفت إلى المفضلة ★':'أُزيلت من المفضلة')},it_delm:d=>{closeSheet();setTimeout(()=>A.it_del(d),60)},it_more:d=>sheetItMore(d.id),it_favm:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.fav=!i.fav;i.updated=Date.now();save();closeSheet();render()},sh_switch:()=>sheetShSwitch(),sw_nb:d=>{closeSheet();S.favV=false;S.nbF=d.f;S.topicF='';S.q='';S.lim=40;render();scrollTo(0,0)},sw_lib:d=>{closeSheet();S.favV=false;S.fieldF=d.f;S.nbF='';S.topicF='';S.q='';S.lim=40;render();scrollTo(0,0)},
 srt_menu:()=>sheetSrtMenu(),srt_pick:d=>{PREFS.srt=Object.assign({},PREFS.srt||{},{[srtKey()]:d.k});prefsSave();closeSheet();render()},
 flt_open:()=>sheetFlt(),flt_set:d=>{if(d.k==='form')S.formF=d.v;else S.stF=d.v;render();sheetFlt()}})}
/* فهرس الحروف الجانبي على طريقة جهات الاتصال: انقر أو اسحب بإصبعك */
(()=>{let nav=null,last='';const bub=()=>{let b=document.getElementById('idxb');if(!b){b=document.createElement('div');b.id='idxb';b.setAttribute('aria-hidden','true');document.body.appendChild(b)}return b};
 const at=(x,y)=>{const r=nav.getBoundingClientRect();const el=document.elementFromPoint(r.left+r.width/2,Math.min(Math.max(y,r.top+2),r.bottom-2));return el&&el.closest?el.closest('.srtx a[data-h]'):null};
 const go=a=>{if(!a||a.dataset.h===last)return;last=a.dataset.h;nav.querySelectorAll('a.on').forEach(x=>x.classList.remove('on'));a.classList.add('on');const t=document.getElementById((nav.dataset.p||'srt-')+a.dataset.h);if(t)t.scrollIntoView({block:'start'});const b=bub();b.textContent=a.dataset.h;b.classList.add('on');try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}};
 const end=()=>{if(!nav)return;nav.classList.remove('act');nav=null;last='';setTimeout(()=>{if(!nav)bub().classList.remove('on')},350)};
 document.addEventListener('pointerdown',e=>{const n=e.target.closest&&e.target.closest('.srtx');if(!n)return;nav=n;n.classList.add('act');try{n.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();go(at(e.clientX,e.clientY))},{passive:false});
 document.addEventListener('pointermove',e=>{if(nav){e.preventDefault();go(at(e.clientX,e.clientY))}},{passive:false});
 ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,end));})();
function sheetShelfImg(){const f=S.fieldF,nb=S.nbF;if(!f||!nb)return;const cur=shImg(f,nb);
 const ps=[...new Set(S.items.filter(i=>i.field===f&&i.notebook===nb).flatMap(i=>(i.media||[]).filter(m=>m.k==='img'&&m.p).map(m=>m.p)))].slice(0,90);
 openSheet(`<div class="hd"><h2>🖼 صورة رف «${esc(nb)}»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${ps.length?`<p class="muted" style="margin:0 0 10px">اختر صورة من صور هذا الرف لتظهر شعاراً له.</p><div class="shgrid">${ps.map(p=>`<img class="${p===cur?'on':''}" data-sp="${esc(p)}" data-act="shimg_set" data-p="${esc(p)}" alt="">`).join('')}</div>`:'<p class="muted">لا صور في هذا الرف بعد.</p>'}
 ${cur?'<button class="btn w" data-act="shimg_set" data-p="" style="margin-top:12px">إزالة صورة الرف</button>':''}`);hydrate($('#sheet'))}
/* ---------- استيراد نسخة aNote (.anb / .zip) ---------- */
const ANB={file:null,ents:null,folders:{},notes:[],plan:null,run:false};
const ANB_MAP={'الإعصار الفكري':['صندوق الأفكار','للفرز'],'مشاريع فطامي':['صندوق الأفكار','للفرز'],
 'الملف الشخصي':['المكتبة الشخصية','ملفي الذاتي'],'يوميات':['المكتبة الشخصية','اليوميات والامتنان','يوميات'],'قائمة الامتنان اليومية':['المكتبة الشخصية','اليوميات والامتنان','الامتنان'],
 'بيتي الأول (أم فاطمة)':['المكتبة الشخصية','البيت','بيت أم فاطمة'],'بيتي الثاني (ام عبدالله)':['المكتبة الشخصية','البيت','بيت أم عبدالله'],'ملفي المالي':['المكتبة الشخصية','المالية والتركة','ملفي المالي'],'ملف تركة الوالد':['المكتبة الشخصية','المالية والتركة','تركة الوالد'],
 'خاص':['المكتبة الشخصية','خاص'],'قائمة المشتريات':['المكتبة الشخصية','المشتريات'],'الدراسة الجامعية':['المكتبة الشخصية','الدراسة الجامعية'],'سفر وسياحة':['المكتبة الشخصية','السفر والسياحة'],'الصحة والوزن':['المكتبة الشخصية','الصحة'],'معلومات طبية':['المكتبة الشخصية','الصحة'],'تسليف الكتب':['المكتبة الشخصية','إعارة الكتب'],
 'موشكا للعطور':['صناعة العطور','موشكا للعطور'],'مدونة موشكا للثقافة العطرية':['صناعة العطور','مدونة موشكا'],'صناعة العطور والدخون':['صناعة العطور','المواد والتركيبات'],
 'فوائد في الصحة الجنسية':['الأسرة','الإرشاد الزواجي والعلاقات','الصحة الجنسية'],'فوائد في الإرشاد والعلاج النفسي':['علم النفس','الإرشاد والعلاج النفسي']};
const ANB_MINE=['كتاباتي ومقالاتي','مؤلفاتي وأبحاثي العلمية','تغريدات تويتر - X','منشورات إنستغرام - Instagram','مقالاتي في منصة سبستيك Substack','ملف الهوية الشخصية | الرؤية والمنهج','برنامج البيت السعيد','مدونة موشكا للثقافة العطرية','مجتمع مودة ورحمة للثقافة الاجتماعية','مجتمع الحوار النفسي والإنساني','أكاديمية نماء للعلوم الإنسانية','خدمة تواصل وتكاتف'];
const ANB_IDEA=['خزنة الافكار الابداعية','تساؤلات؟؟','الإعصار الفكري','مشاريع فطامي','الملف الشخصي','يوميات','قائمة الامتنان اليومية','بيتي الأول (أم فاطمة)','بيتي الثاني (ام عبدالله)','ملفي المالي','ملف تركة الوالد','خاص','قائمة المشتريات','الدراسة الجامعية','سفر وسياحة','الصحة والوزن','تسليف الكتب'];
const BOOKS_LIB='قائمة الكتب';
function anbTarget(folder,title){
 if(folder===BOOKS_LIB){let t=String(title||'').trim();if(!t||/^untitled/i.test(t))return [BOOKS_LIB,'غير مصنّف',''];
  const pub=/(دار|مكتبة|مؤسسة|المؤسسة|منشورات|مطبوعات|المركز|مركز|المكتب|شركة|المنظمة|منظمة|نادي|أوقاف|عطاءات|آفاق|تكوين|سطور|عصير الكتب|هنداوي|جرير|الشبكة|المجلس|منشأة|دَوّن|دون|مؤلفات|مراجع|كتب|قائمة)/;
  if(!pub.test(t))return [BOOKS_LIB,'كتب متفرقة',''];
  t=t.replace(/^قائمة\s+(بأهم\s+)?/,'').replace(/^(مطبوعات|كتب)\s+/,'').replace(/^قائمة\s+/,'').replace(/\s+/g,' ').trim();return [BOOKS_LIB,t||'غير مصنّف','']}
 const m=ANB_MAP[folder]||EN_MAP[folder];if(!m)return ['صندوق الأفكار','للفرز',''];
 return [m[0],m[1]||'',m[2]&&m[2]!=='*'?m[2]:'']}
const anbDegree=f=>ANB_MINE.includes(f)?'تأليفي':f==='تلخيصاتي للكتب والدروس'?'تلخيص':ANB_IDEA.includes(f)?'فكرة | خاطرة':'نص منقول';
/* zip */
const u16=(b,o)=>b[o]|b[o+1]<<8,u32=(b,o)=>(b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]<<24)>>>0;
async function zipList(file){const tl=Math.min(file.size,65557);const b=new Uint8Array(await file.slice(file.size-tl).arrayBuffer());let e=-1;
 for(let i=b.length-22;i>=0;i--)if(u32(b,i)===0x06054b50){e=i;break}if(e<0)throw new Error('ليس ملف zip صالحاً');
 const n=u16(b,e+10),cs=u32(b,e+12),co=u32(b,e+16);const c=new Uint8Array(await file.slice(co,co+cs).arrayBuffer());const td=new TextDecoder();const out=[];let p=0;
 for(let k=0;k<n&&u32(c,p)===0x02014b50;k++){const nl=u16(c,p+28),xl=u16(c,p+30),cl=u16(c,p+32);out.push({m:u16(c,p+10),cs:u32(c,p+20),us:u32(c,p+24),lho:u32(c,p+42),name:td.decode(c.subarray(p+46,p+46+nl))});p+=46+nl+xl+cl}return out}
async function zipRead(file,e){const h=new Uint8Array(await file.slice(e.lho,e.lho+30).arrayBuffer());const st=e.lho+30+u16(h,26)+u16(h,28);const blob=file.slice(st,st+e.cs);
 if(e.m===0)return await blob.arrayBuffer();if(e.m!==8)throw new Error('ضغط غير مدعوم');return await new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()}
/* binary plist + NSKeyedArchiver */
function bplist(buf){const u=new Uint8Array(buf),dv=new DataView(buf),L=u.length;const os=u[L-26],rs=u[L-25];const rd=(o,s)=>{let v=0;for(let i=0;i<s;i++)v=v*256+u[o+i];return v};
 const no=rd(L-24+4,4),top=rd(L-16+4,4),oto=rd(L-8+4,4);const off=i=>rd(oto+i*os,os);const td8=new TextDecoder('utf-8'),td16=new TextDecoder('utf-16be');const memo=new Map();
 const P=i=>{if(memo.has(i))return memo.get(i);let o=off(i);const mk=u[o],t=mk>>4;let inf=mk&15;let v;
  const len=()=>{if(inf!==15)return [inf,o+1];const im=u[o+1]&15,s=1<<im;return [rd(o+2,s),o+2+s]};
  if(t===0)v=mk===9?true:mk===8?false:null;
  else if(t===1){const s=1<<inf;v=s===8?Number(dv.getBigInt64(o+1)):rd(o+1,s)}
  else if(t===2)v=inf===2?dv.getFloat32(o+1):dv.getFloat64(o+1);
  else if(t===3)v=dv.getFloat64(o+1);
  else if(t===4){const [n,s]=len();v=u.subarray(s,s+n)}
  else if(t===5){const [n,s]=len();v=td8.decode(u.subarray(s,s+n))}
  else if(t===6){const [n,s]=len();v=td16.decode(u.subarray(s,s+2*n))}
  else if(t===8)v={UID:rd(o+1,inf+1)};
  else if(t===10){const [n,s]=len();v=[];memo.set(i,v);for(let k=0;k<n;k++)v.push(P(rd(s+k*rs,rs)))}
  else if(t===13){const [n,s]=len();v={};memo.set(i,v);for(let k=0;k<n;k++)v[P(rd(s+k*rs,rs))]=P(rd(s+(n+k)*rs,rs))}
  memo.set(i,v);return v};return P(top)}
function nska(buf){const p=bplist(buf),O=p.$objects;const R=(v,d)=>{if(v&&typeof v==='object'&&'UID'in v)v=O[v.UID];if(v==='$null')return null;
  if(v&&typeof v==='object'&&!(v instanceof Uint8Array)&&!Array.isArray(v)&&d<4){if('NS.objects'in v)return v['NS.objects'].map(x=>R(x,d+1));if('NS.string'in v)return v['NS.string'];const o={};for(const k in v)if(k!=='$class')o[k]=R(v[k],d+1);return o}return v};
 const root=O[p.$top.root.UID];const o={};for(const k in root)if(k!=='$class')o[k]=R(root[k],0);return o}
const anbClean=t=>String(t||'').replace(/<\/?@[a-zA-Z_]+[^>]*?\/?>/g,'').replace(/\r/g,'').replace(/\n{3,}/g,'\n\n').trim();
const anbSk=t=>String(t||'').normalize('NFKC').replace(/ـ/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A0-9a-zA-Z\u0660-\u0669]/g,'');
function anbIndex(){const W=10,idx=new Map(),len=new Map(),ex=new Map(),byT=new Map();const all=S.items.concat(VAULT.open?[]:VAULT.items);
 all.forEach(i=>{const s=anbSk(i.text);if(s.length<4){if(i.title)byT.set(anbSk(i.title),i.id);return}ex.set(s,i.id);len.set(i.id,s.length);for(let k=0;k+W<=s.length;k+=W){const g=s.slice(k,k+W);if(!idx.has(g))idx.set(g,[]);const a=idx.get(g);if(a.length<6)a.push(i.id)}});
 return {W,idx,len,ex,byT}}
function anbDup(I,text,title){const s=anbSk(text);if(s.length<4){const t=anbSk(title);return t&&I.byT.has(t)?I.byT.get(t):null}if(I.ex.has(s))return I.ex.get(s);
 const c=new Map();for(let j=0;j+I.W<=s.length;j++){const a=I.idx.get(s.slice(j,j+I.W));if(a)a.forEach(id=>c.set(id,(c.get(id)||0)+1))}
 let best=null,bs=0;c.forEach((n,id)=>{const ne=Math.max(1,Math.floor(I.len.get(id)/I.W));if(n>=Math.max(2,0.3*ne)&&n*I.W>=0.25*s.length&&n/ne>bs){bs=n/ne;best=id}});return best}
async function anbScan(file){ANB.file=file;ANB.notes=[];ANB.folders={};const st=$('#anb_st');const say=t=>{if(st)st.textContent=t};
 say('جارٍ قراءة فهرس الملف…');const ents=await zipList(file);ANB.ents=ents;
 for(const e of ents.filter(e=>/\.anfolder$/i.test(e.name))){try{const d=nska(await zipRead(file,e));if(d.FOLDER_16)ANB.folders[d.FOLDER_16]=d.FOLDER_13||''}catch(x){}}
 const ns=ents.filter(e=>/\.anote$/i.test(e.name));let k=0;
 for(const e of ns){k++;if(k%40===0){say(`قراءة الملاحظات… ${k} / ${ns.length}`);await new Promise(r=>setTimeout(r,0))}
  try{const d=nska(await zipRead(file,e));const media=Object.keys(d).filter(x=>/^NOTE_4[5-9]_/.test(x)&&d[x] instanceof Uint8Array);
   const rich=String(d.NOTE_33||'');const order=[...rich.matchAll(/filename='([^']+)'/g)].map(m=>m[1]);media.sort((a,b)=>{const ia=order.findIndex(f=>a.endsWith(f)),ib=order.findIndex(f=>b.endsWith(f));return (ia<0?99:ia)-(ib<0?99:ib)});
   let title=String(d.NOTE_36||'').trim();if(/^untitled(\s*\(\d+\))?$/i.test(title))title='';let text=anbClean(rich||d.NOTE_32);const fl=text.split('\n')[0];if(title&&anbSk(fl)===anbSk(title))text=text.split('\n').slice(1).join('\n').trim();
   ANB.notes.push({e,uuid:d.NOTE_39||('x'+e.lho),folder:ANB.folders[d.NOTE_42]||'بلا دفتر',title,text,created:d.NOTE_8?Math.round(d.NOTE_8*1000):Date.now(),media:media.map(x=>({key:x,size:d[x].length}))})}catch(x){console.warn(x)}}
 say('مطابقة مع فوائدك الحالية…');await new Promise(r=>setTimeout(r,0));const I=anbIndex();const seen=new Set();const ids=new Set(S.items.map(i=>i.id).concat(VAULT.items.map(i=>i.id)));
 ANB.notes.forEach(n=>{n.id='an-'+String(n.uuid).toLowerCase();const s=anbSk(n.text)||('T'+anbSk(n.title));if(ids.has(n.id)){n.dup=n.id;return}if(s.length>3&&seen.has(s)){n.inner=true;return}seen.add(s);n.dup=anbDup(I,n.text,n.title)});
 const F={};ANB.notes.forEach(n=>{const f=F[n.folder]=F[n.folder]||{n:0,nw:0,dup:0,img:0,fill:0};f.n++;if(n.inner)return;if(n.dup){f.dup++;const x=S.items.find(i=>i.id===n.dup)||VAULT.items.find(i=>i.id===n.dup);if(x&&!(x.media||[]).length&&n.media.length)f.fill++}else{f.nw++;f.img+=n.media.length}});
 ANB.plan=F;anbSheet()}
function anbSheet(){const F=ANB.plan;if(!F){openSheet(`<div class="hd"><h2>📥 استيراد نسخة aNote</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="line-height:1.9">اختر ملف النسخة الاحتياطية من تطبيق aNote (ملف zip). يُقرأ الملف على جهازك، ثم ترى قبل الاستيراد أين سيذهب كل دفتر، وكم فيه من جديد ومكرر.</p>
 <input type="file" id="anb_f" accept=".zip,.anb,application/zip" class="f" style="margin-top:10px"><div id="anb_st" class="muted" style="margin-top:10px"></div>`);
 $('#anb_f').onchange=e=>{const f=e.target.files[0];if(f)anbScan(f).catch(x=>{const s=$('#anb_st');if(s)s.textContent='تعذّر: '+x.message})};return}
 const rows=Object.entries(F).sort((a,b)=>b[1].nw-a[1].nw);const vlocked=f=>false;
 openSheet(`<div class="hd"><h2>📥 خطة الاستيراد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">${ANB.notes.length} ملاحظة في ${rows.length} دفتراً. المحدد يُستورد، والمكرر يُتجاوز${rows.some(r=>r[1].fill)?'، وتُكمَل صور الفوائد الموجودة التي نُقلت بلا صور':''}.</p>
 <div class="anbt">${rows.map(([f,v])=>{const t=anbTarget(f,'');const dest=f===BOOKS_LIB?'قائمة الكتب › رف لكل دار':`${t[0]}${t[1]?' › '+t[1]:''}`;const on=(v.nw>0||v.fill>0)&&!vlocked(f);
  return `<label class="anbr"><input type="checkbox" class="anbc" data-f="${esc(f)}" ${on?'checked':''} ${vlocked(f)?'disabled':''}><span class="anbn"><b>${esc(f)}</b><small>← ${esc(dest)}${vlocked(f)?' · 🔒 افتح الرفوف الخاصة':''}</small></span><span class="anbk"><b>${v.nw}</b> جديد${v.dup?` · ${v.dup} موجود`:''}${v.img?` · 🖼 ${v.img}`:''}${v.fill?` · يُكمل ${v.fill}`:''}</span></label>`}).join('')}</div>
 <button class="btn s w" style="margin-top:14px" data-act="anb_go">استورد المحدد</button><div id="anb_st" class="muted" style="margin-top:10px"></div>`)}
async function anbGo(){if(ANB.run)return;if(!sb||!user){toast('يلزم تسجيل الدخول');return}ANB.run=true;const sel=new Set([...document.querySelectorAll('.anbc:checked')].map(x=>x.dataset.f));const st=$('#anb_st');const say=t=>{if(st)st.textContent=t};
 const todo=ANB.notes.filter(n=>sel.has(n.folder)&&!n.inner&&(!n.dup||(n.media.length&&(()=>{const x=S.items.find(i=>i.id===n.dup)||VAULT.items.find(i=>i.id===n.dup);return x&&!(x.media||[]).length})())));
 const newLibs={},newSh={};let done=0,imgs=0,fail=0;const vaultRows=[];
 todo.forEach(n=>{if(n.dup)return;const [f,nb]=anbTarget(n.folder,n.title);if(!SHELVES.some(d=>d.n===f))newLibs[f]=1;if(nb){const d=SHELVES.find(x=>x.n===f);if(!d||!d.nb.includes(nb)){newSh[f]=newSh[f]||new Set();newSh[f].add(nb)}}});
 PREFS.libs=PREFS.libs||[];Object.keys(newLibs).forEach(n=>{if(!PREFS.libs.some(l=>l.n===n))PREFS.libs.push({n,e:n===BOOKS_LIB?'📚':'🗂️',c:n===BOOKS_LIB?'#B45309':'#94A3B8'})});
 PREFS.shelves=PREFS.shelves||{};Object.entries(newSh).forEach(([f,s])=>{PREFS.shelves[f]=[...new Set((PREFS.shelves[f]||[]).concat([...s]))]});applyPrefs();
 for(const n of todo){done++;if(done%5===0)say(`يستورد… ${done} / ${todo.length}${imgs?' · صور '+imgs:''}${fail?' · تعذّر '+fail:''}`);
  let media=[];if(n.media.length){try{const d=nska(await zipRead(ANB.file,n.e));let c=0;for(const m of n.media){c++;const raw=d[m.key];if(!raw)continue;const isA=/voice|\.m4a$|\.aac$/i.test(m.key);const ext=(m.key.split('.').pop()||'jpg').toLowerCase();
     let blob=new Blob([raw],{type:isA?(ext==='aac'?'audio/aac':'audio/mp4'):(ext==='png'?'image/png':'image/jpeg')}),type=blob.type,e2=ext;if(!isA&&ext!=='gif'){const cb=await compressImg(blob);if(cb!==blob){blob=cb;type='image/jpeg';e2='jpg'}}
     if(blob.size>50*1024*1024)continue;const path=`${user.id}/${n.id}-${c}.${e2}`;const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:true,cacheControl:'31536000'});
     if(error){fail++;continue}imgs++;media.push(isA?{k:'aud',p:path,s:blob.size,n:''}:{k:'img',n:'',p:path,s:blob.size})}}catch(x){fail++}}
  if(n.dup){const x=S.items.find(i=>i.id===n.dup)||VAULT.items.find(i=>i.id===n.dup);if(x&&media.length){x.media=media;if(isVault(x)&&!S.items.includes(x))vaultRows.push(x)}continue}
  let [f,nb,tp]=anbTarget(n.folder,n.title);
  if(f===BOOKS_LIB&&media.length){PREFS.shelfImg=PREFS.shelfImg||{};const k=f+'|'+nb;if(!PREFS.shelfImg[k])PREFS.shelfImg[k]=media[0].p}
  const it=fix({id:n.id,text:n.text||n.title||'صورة',title:n.title,field:f,notebook:nb,topic:tp,degree:anbDegree(n.folder),type:'أخرى',source_app:'anote',source_ref:n.uuid,created:n.created,next:Date.now(),media});
  if(isVault(it))vaultRows.push(it);else S.items.push(it)}
  await prefsSave();say('يحفظ في السحابة…');
 for(let k=0;k<vaultRows.length;k+=200){const {error}=await sb.from('fawaid').upsert(vaultRows.slice(k,k+200).map(row));if(error)fail++}vaultRows.forEach(r=>{if(!VAULT.items.includes(r))VAULT.items.push(r)});
 save();await sync();ANB.run=false;
 const nn=todo.filter(n=>!n.dup).length,fl=todo.filter(n=>n.dup).length;say('');closeSheet();render();
 toast(`اكتمل الاستيراد: ${nn} فائدة جديدة${fl?` · أُكملت صور ${fl}`:''}${imgs?` · ${imgs} ملف وسائط`:''}${fail?` · تعذّر ${fail}`:''}`);ANB.plan=null}
/* فرز «للفرز» بالذكاء */
const SORT_SH='للفرز';let SORTQ=[];
async function sortAI(){const L=S.items.filter(i=>SORTABLE(i)&&!i.sg&&!i.sgskip);if(!L.length){sheetSort();return}S.srtRun=1;S.srtStop=0;const st=$('#srt_st');if(st)st.innerHTML='يقترح التوزيع… 0 / '+L.length+` <button class="btn s" data-act="srt_stop">إيقاف</button>`;
 const sh=SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>({n:d.n,nb:d.nb}));let k=0;
 await Promise.all([0,1,2,3,4].map(async w=>{for(let j=w;j<L.length;j+=5){if(S.srtStop)break;const i=L[j];try{const r=await clsDecide(i);if(r&&r.field)i.sg={f:r.field,nb:r.notebook||'',t:r.topic||'',ty:r.type||'',conf:r.conf||'mid',why:r.why||'',alts:r.alts||[]}}catch(e){}k++;if(k%25===0)save();const t=$('#srt_n');if(t)t.textContent=`${k} / ${L.length}`;else if(st)st.innerHTML=`يقترح التوزيع… <span id="srt_n">${k} / ${L.length}</span> <button class="btn s" data-act="srt_stop">إيقاف</button>`}}));
 S.srtRun=0;save();sheetSort();toast(S.srtStop?'أُوقف الفرز — يكمل من حيث توقف':'اكتملت الاقتراحات ✓')}
function sheetSort(){const L=S.items.filter(SORTABLE);const sg=L.filter(i=>i.sg);const hi=sg.filter(i=>i.sg.conf==='high'||!i.sg.conf);
 const row=i=>{const g=i.sg;const sure=g.conf==='high'||!g.conf;return `<div class="card" style="padding:10px 14px"><div class="stx" style="display:flex;flex-direction:column;gap:2px" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(String(i.text).slice(0,110))}</small></div>
  ${sure?`<div class="row" style="justify-content:space-between;align-items:center;margin-top:6px"><small style="color:var(--muted)">← ${esc(g.f)}${g.nb?' › '+esc(g.nb):''}${g.t?' › '+esc(g.t):''}</small><span><button class="ib" data-act="srt_ok" data-id="${i.id}" title="قبول">${ic('check')}</button><button class="ib" data-act="srt_no" data-id="${i.id}" title="تخطٍّ">${ic('x')}</button></span></div>`
  :`<div class="cfw" style="margin-top:6px">⚠️ غير متأكد — اختر:</div>${altChips({field:g.f,notebook:g.nb,topic:g.t,why:g.why,alts:g.alts},'srt_pick',i.id)}<div class="row" style="gap:8px;margin-top:4px"><button class="btn g" style="padding:6px 10px;font-size:13px" data-act="srt_other" data-id="${i.id}">مكان آخر…</button><button class="btn g" style="padding:6px 10px;font-size:13px" data-act="srt_no" data-id="${i.id}">تخطٍّ</button></div>`}</div>`};
 openSheet(`<div class="hd"><h2>✨ فرز «${SORT_SH}» وما بلا رف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">الباقي للفرز: ${L.length}. يقرر الذكاء بالدستور والنظائر؛ ما تيقّنه يعرضه للقبول، وما تردد فيه يعرض عليك اقتراحاته لتختار. كل اختيار منك يتعلم منه.</p>
 ${hi.length?`<button class="btn s w" style="margin-bottom:10px;width:100%" data-act="srt_all">قبول كل ما ثقته عالية (${hi.length})</button>`:''}
 ${sg.length?`<div class="srt">${sg.slice().sort((a,b)=>(a.sg.conf==='high')-(b.sg.conf==='high')).slice(0,60).map(row).join('')}</div>`:''}
 ${S.aiOn&&!S.srtRun&&L.some(i=>!i.sg&&!i.sgskip)?`<button class="btn ai w" style="margin-top:10px;width:100%" data-act="srt_ai">${ic('spark')} اقترح التوزيع للكل (${L.filter(i=>!i.sg&&!i.sgskip).length})</button>`:''}<div id="srt_st" class="muted" style="margin-top:8px"></div>`)}
function srtApply(i,to,learn){if(!i||!i.sg)return;const g=i.sg;const d=to||{field:g.f,notebook:g.nb||'',topic:g.t||''};if(clsOk(d.field)){moveItem(i,{field:d.field,notebook:d.notebook,topic:d.topic||i.topic||''},'فرز بالذكاء'+(learn?' باختيارك':''));if(!to&&g.ty&&TYPES.includes(g.ty))i.type=g.ty;if(learn)clsLearn(i.text,d,null,true)}delete i.sg}
/* ---------- كشف المكررات ---------- */
let DUPS=[];
function findDups(){const items=S.items.filter(i=>!isVault(i));const W=10,idx=new Map(),sk=new Map(),ex=new Map();const grp=[];const used=new Set();
 items.forEach(i=>{const s=anbSk(i.text);sk.set(i.id,s);if(s.length<25)return;if(ex.has(s)){grp.push({a:ex.get(s),b:i.id,t:'exact'});return}ex.set(s,i.id);for(let k=0;k+W<=s.length;k+=W){const g=s.slice(k,k+W);if(!idx.has(g))idx.set(g,[]);const a=idx.get(g);if(a.length<8)a.push(i.id)}});
 grp.forEach(g=>{used.add(g.a);used.add(g.b)});
 items.forEach(i=>{if(used.has(i.id))return;const s=sk.get(i.id);if(s.length<60)return;const c=new Map();for(let j=0;j+W<=s.length;j++){const a=idx.get(s.slice(j,j+W));if(a)a.forEach(id=>{if(id!==i.id)c.set(id,(c.get(id)||0)+1)})}
  let best=null,bs=0;c.forEach((n,id)=>{if(used.has(id))return;const L=sk.get(id).length,ne=Math.max(1,Math.floor(L/W));const r=n/ne;if(r>=0.6&&n*W>=0.5*Math.min(s.length,L)&&r>bs){bs=r;best=id}});
  if(best){grp.push({a:best,b:i.id,t:'near',r:Math.round(Math.min(1,bs)*100)});used.add(best);used.add(i.id)}});
 const byId=new Map(items.map(i=>[i.id,i]));
 return grp.map(g=>{let x=byId.get(g.a),y=byId.get(g.b);const score=i=>(i.source_app==='anote'?0:2)+(i.notebook?1:0)+((i.sources||[]).length?1:0)+(i.title?0.5:0);if(score(y)>score(x))[x,y]=[y,x];return {keep:x,drop:y,t:g.t,r:g.r,on:g.t==='exact'}})}
function sheetDups(run){if(run)DUPS=findDups();const ex=DUPS.filter(d=>d.t==='exact').length,nr=DUPS.length-ex;
 const lab=i=>`${esc(i.title||autoTitle(i.text))}<small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${i.source_app==='anote'?' · aNote':''}</small>`;
 openSheet(`<div class="hd"><h2>🧹 كشف المكررات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px;line-height:1.8">${DUPS.length?`وُجد ${ex} مكرراً مطابقاً و${nr} متقارباً. تبقى النسخة المصنّفة، ويُنقل إليها تاريخ الكتابة الأقدم والصور إن نقصتها، ثم تُحذف الأخرى. المتقاربة غير محددة افتراضياً: راجعها قبل تحديدها.`:'لا مكررات. ✓'}</p>
 <div class="dupl">${DUPS.slice(0,150).map((d,k)=>`<label class="dupr"><input type="checkbox" class="dupc" data-k="${k}" ${d.on?'checked':''}><div><div class="dk">✓ يبقى: ${lab(d.keep)}</div><div class="dd">✕ يُحذف: ${lab(d.drop)}</div><span class="dt">${d.t==='exact'?'مطابق':'متقارب '+d.r+'٪'}</span></div></label>`).join('')}</div>
 ${DUPS.length>150?`<p class="muted" style="font-size:13px">تُعرض أول 150؛ بعد الدمج شغّل الكشف مرة أخرى.</p>`:''}
 ${DUPS.length?`<button class="btn s w" style="margin-top:12px" data-act="dup_go">دمج المحدد وحذف المكرر</button>`:''}`)}
function dupGo(){const ks=[...document.querySelectorAll('.dupc:checked')].map(x=>+x.dataset.k);if(!ks.length){toast('لم تحدد شيئاً');return}
 if(!confirm(`سيُحذف ${ks.length} مكرراً بعد نقل تاريخه وصوره إلى النسخة الباقية. متابعة؟`))return;
 const del=new Set();ks.forEach(k=>{const d=DUPS[k];if(!d||del.has(d.keep.id))return;const a=d.keep,b=d.drop;
  if(b.created&&(!a.created||b.created<a.created)&&b.source_app==='anote')a.created=b.created;
  if(!(a.media||[]).length&&(b.media||[]).length)a.media=b.media;
  if(!a.title&&b.title)a.title=b.title;if(!(a.sources||[]).length&&(b.sources||[]).length)a.sources=b.sources;if(!a.fav&&b.fav)a.fav=true;
  a.links=[...new Set((a.links||[]).concat(b.links||[]))].filter(x=>x!==b.id);del.add(b.id)});
 S.items=S.items.filter(i=>!del.has(i.id));S.items.forEach(i=>{if(i.links&&i.links.some(x=>del.has(x)))i.links=i.links.filter(x=>!del.has(x))});
 save();closeSheet();render();toast(`حُذف ${del.size} مكرراً ✓`)}
const SORTABLE=i=>!isVault(i)&&((i.field==='صندوق الأفكار'&&i.notebook===SORT_SH)||(!i.notebook&&i.field!=='صندوق الأفكار'&&!isQuick(i)));
/* ---------- وضع التعديل: ترتيب بالسحب، وحذف، وتعديل — للمكتبات والرفوف والمجلدات (v1.94) ---------- */
const SYS_LIB=()=>[VAULT_LIB,'صندوق الأفكار',AUTH_LIB,BOOKS_LIB,'مكتبتي الخاصة'];
const SYS_NB=()=>[...VAULT_SH,SORT_SH,TASK_NB,'الأفكار السريعة',PW_ARC];
const ED={k:'lib',f:'',nb:''};
function ordE(E,O){if(O&&O.length){const p=n=>{const k=O.indexOf(n);return k<0?1e4:k};return E.slice().sort((a,b)=>p(a[0])-p(b[0])||b[1]-a[1])}return E.slice().sort((a,b)=>b[1]-a[1])}
function tpSort(E,key){const O=(PREFS.tpOrder||{})[key];if(!O||!O.length)return E;const p=n=>{const k=O.indexOf(n);return k<0?1e4:k};return E.slice().sort((a,b)=>p(a[0])-p(b[0]))}
function nbNames(f){const d=SHELVES.find(x=>x.n===f);const st=new Set(d?d.nb:[]);S.items.forEach(i=>{if(i.field===f&&i.notebook)st.add(i.notebook)});return [...st].filter(n=>!VAULT_SH.includes(n)||f!==VAULT_LIB)}
function tpNames(f,nb){const st=new Set();S.items.forEach(i=>{if(i.field===f&&(i.notebook||'')===nb&&i.topic){const k=i.topic.split('>')[0].trim();if(k)st.add(k)}});((PREFS.subs||{})[f+'|'+nb]||[]).forEach(n=>{const k=String(n).split('>')[0].trim();if(k)st.add(k)});return [...st]}
const tpHas=(i,t)=>{const x=String(i.topic||'').trim();return x===t||x.startsWith(t+' >')||x.startsWith(t+'>')};
function edCount(k,f,nb,n){return S.items.filter(i=>k==='lib'?i.field===n:k==='nb'?i.field===f&&i.notebook===n:i.field===f&&(i.notebook||'')===nb&&tpHas(i,n)).length}
function edList(){const {k,f,nb}=ED;if(k==='lib')return SHELVES.map(d=>d.n);
 if(k==='nb')return ordE(nbNames(f).map(n=>[n,edCount('nb',f,'',n)]),(PREFS.nbOrder||{})[f]).map(x=>x[0]);
 return ordE(tpNames(f,nb).map(n=>[n,edCount('tp',f,nb,n)]),(PREFS.tpOrder||{})[f+'|'+nb]).map(x=>x[0])}
const edProt=(k,f,n)=>k==='lib'?SYS_LIB().includes(n):k==='nb'?SYS_NB().includes(n)||f===VAULT_LIB:false;
const edIc=(k,f,n)=>k==='lib'?libE(n):k==='nb'?shelfIc(f,n):'📁';
function sheetEd(k,f,nb){if(k)Object.assign(ED,{k,f:f||'',nb:nb||''});const L=edList(),t={lib:'المكتبات',nb:'رفوف «'+ED.f+'»',tp:'مجلدات «'+ED.nb+'»'}[ED.k];
 openSheet(`<div class="hd"><h2>✎ تعديل ${esc(t)}</h2><button class="btn s" style="padding:8px 16px" data-act="ed_done">تم</button></div>
 <div class="spnote" style="margin:-4px 0 10px">اسحب من ≡ لتغيير الترتيب، واضغط ⊖ للحذف، و«تعديل» للاسم والرمز${ED.k==='lib'?' واللون':''}.</div>
 <div class="edl">${L.map(n=>{const c=edCount(ED.k,ED.f,ED.nb,n),pr=edProt(ED.k,ED.f,n);return `<div class="edr" data-n="${esc(n)}"><button class="edx" data-act="ed_del" data-n="${esc(n)}" ${pr?'disabled title="قسم أساسي لا يُحذف"':''} aria-label="حذف">−</button><span class="ede">${edIc(ED.k,ED.f,n)}</span><span class="edt"><b>${esc(n)}</b><small>${c?fawaidN(c):'فارغ'}</small></span><button class="edb" data-act="ed_item" data-n="${esc(n)}">تعديل</button><span class="dh" aria-label="اسحب لتغيير الترتيب">≡</span></div>`}).join('')||'<div class="empty">لا شيء هنا بعد.</div>'}</div>
 ${ED.k==='lib'?`<button class="btn g w" style="margin-top:12px" data-act="lo_def">↺ الترتيب المقترح</button>`:''}`);hydrate($('#sheet'))}
function edSaveOrder(L){const {k,f,nb}=ED;if(k==='lib'){PREFS.libOrder=L;libOrderApply()}else if(k==='nb'){PREFS.nbOrder=PREFS.nbOrder||{};PREFS.nbOrder[f]=L}else{PREFS.tpOrder=PREFS.tpOrder||{};PREFS.tpOrder[f+'|'+nb]=L}prefsSave();render()}
/* السحب من الخطوط الثلاثة */
let EDRAG=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.dh');if(!h)return;const r=h.closest('.edr');if(!r)return;e.preventDefault();EDRAG={r,list:r.parentNode,id:e.pointerId,moved:false};r.classList.add('drg');try{h.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener('pointermove',e=>{if(!EDRAG||e.pointerId!==EDRAG.id)return;e.preventDefault();const y=e.clientY,{r,list}=EDRAG;
 const sibs=[...list.children].filter(x=>x!==r&&x.classList.contains('edr'));let before=null;for(const x of sibs){const b=x.getBoundingClientRect();if(y<b.top+b.height/2){before=x;break}}
 if(before!==r.nextElementSibling&&!(before===null&&r===list.lastElementChild)){list.insertBefore(r,before);EDRAG.moved=true}
 const sh=$('#sheet');if(sh){const b=sh.getBoundingClientRect();if(y<b.top+70)sh.scrollTop-=12;else if(y>b.bottom-70)sh.scrollTop+=12}},{passive:false});
const edDrop=e=>{if(!EDRAG)return;const {r,list,moved}=EDRAG;EDRAG=null;r.classList.remove('drg');if(moved){r.classList.add('lofl');setTimeout(()=>r.classList.remove('lofl'),700);edSaveOrder([...list.querySelectorAll('.edr')].map(x=>x.dataset.n))}};
document.addEventListener('pointerup',edDrop);document.addEventListener('pointercancel',edDrop);
function sheetEdItem(n){const {k,f}=ED,pr=edProt(k,f,n),custom=k!=='lib'||(PREFS.libs||[]).some(L=>L.n===n);const canName=!pr&&custom;
 const curE=k==='lib'?libE(n):k==='nb'?shelfE(n):'',curC=k==='lib'?(SHELVES.find(d=>d.n===n)||{}).c:'';
 openSheet(`<div class="hd"><h2>تعديل «${esc(n)}»</h2><button class="ib" data-act="ed_back">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">الاسم</label><input id="ed_n" class="f" value="${esc(n)}" ${canName?'':'disabled'}>${canName?'':`<div class="spnote">${pr?'قسم أساسي يعتمد عليه التطبيق، فيبقى اسمه.':'مكتبة أساسية في التطبيق، فيبقى اسمها؛ ويمكنك تغيير رمزها ولونها.'}</div>`}
 ${k!=='tp'?`<label class="l">الرمز</label><input id="ed_e" class="f" value="${esc(curE)}" style="width:90px;text-align:center;font-size:22px">`:''}
 ${k==='lib'?`<label class="l">اللون</label><div class="row" style="gap:10px;flex-wrap:wrap">${[...new Set([curC].concat(LIB_COLS,['#34D399','#60A5FA','#A78BFA','#FB7185','#FBBF24','#94A3B8']))].filter(Boolean).map(c=>`<label style="cursor:pointer"><input type="radio" name="ed_c" value="${c}" ${c===curC?'checked':''} style="display:none"><i class="nlc" style="display:inline-block;width:34px;height:34px;border-radius:50%;background:${c}"></i></label>`).join('')}</div>`:''}
 <button class="btn s w" style="width:100%;margin-top:14px" data-act="ed_save" data-n="${esc(n)}">حفظ</button></div>`);
 document.querySelectorAll('input[name=ed_c]').forEach(r=>{const up=()=>document.querySelectorAll('.nlc').forEach(i=>i.style.outline=i.previousElementSibling.checked?'3px solid #fff':'none');r.onchange=up;up()})}
function renKeys(obj,fn){if(!obj)return obj;const o={};Object.entries(obj).forEach(([k,v])=>{o[fn(k)]=v});return o}
function edRename(n,to){const {k,f,nb}=ED;if(!to||to===n)return true;
 if(k==='lib'){if(SHELVES.some(d=>d.n===to)){toast('توجد مكتبة بهذا الاسم');return false}
  S.items.forEach(i=>{if(i.field===n)i.field=to});const d=SHELVES.find(x=>x.n===n);if(d)d.n=to;(PREFS.libs||[]).forEach(L=>{if(L.n===n)L.n=to});LIB_E[to]=LIB_E[n];
  if(PREFS.shelves&&PREFS.shelves[n]){PREFS.shelves[to]=PREFS.shelves[n];delete PREFS.shelves[n]}
  const fk=x=>x.startsWith(n+'|')?to+x.slice(n.length):x;PREFS.subs=renKeys(PREFS.subs,fk);PREFS.shelfImg=renKeys(PREFS.shelfImg,fk);PREFS.tpOrder=renKeys(PREFS.tpOrder,fk);PREFS.nbOrder=renKeys(PREFS.nbOrder,x=>x===n?to:x);PREFS.nbDel=renKeys(PREFS.nbDel,x=>x===n?to:x);
  if(PREFS.libOrder)PREFS.libOrder=PREFS.libOrder.map(x=>x===n?to:x);if(PREFS.libStyle&&PREFS.libStyle[n]){PREFS.libStyle[to]=PREFS.libStyle[n];delete PREFS.libStyle[n]}libOrderApply()}
 else if(k==='nb'){if(nbNames(f).includes(to)){toast('يوجد رف بهذا الاسم في المكتبة');return false}
  S.items.forEach(i=>{if(i.field===f&&i.notebook===n)i.notebook=to});const d=SHELVES.find(x=>x.n===f);const builtin=d&&!((PREFS.shelves||{})[f]||[]).includes(n)&&d.nb.includes(n);
  if(d)d.nb=d.nb.map(x=>x===n?to:x);PREFS.shelves=PREFS.shelves||{};PREFS.shelves[f]=((PREFS.shelves[f]||[]).filter(x=>x!==n)).concat([to]);
  if(builtin){PREFS.nbDel=PREFS.nbDel||{};PREFS.nbDel[f]=[...new Set((PREFS.nbDel[f]||[]).concat([n]))]}
  const ok=f+'|'+n,nk=f+'|'+to,mv=o=>{if(o&&o[ok]!==undefined){o[nk]=o[ok];delete o[ok]}};PREFS.subs=PREFS.subs||{};mv(PREFS.subs);mv(PREFS.shelfImg);mv(PREFS.tpOrder);
  if(PREFS.nbOrder&&PREFS.nbOrder[f])PREFS.nbOrder[f]=PREFS.nbOrder[f].map(x=>x===n?to:x);if(PREFS.nbE&&PREFS.nbE[n]){PREFS.nbE[to]=PREFS.nbE[n]}NB2LIB[to]=f}
 else{if(tpNames(f,nb).includes(to)){toast('يوجد مجلد بهذا الاسم في الرف');return false}
  S.items.forEach(i=>{if(i.field===f&&(i.notebook||'')===nb&&tpHas(i,n)){const rest=String(i.topic).trim().slice(n.length);i.topic=to+rest}});
  const key=f+'|'+nb;if(PREFS.subs&&PREFS.subs[key])PREFS.subs[key]=PREFS.subs[key].map(x=>{const t=String(x).trim();return t===n||t.startsWith(n+' >')||t.startsWith(n+'>')?to+t.slice(n.length):x});
  if(PREFS.tpOrder&&PREFS.tpOrder[key])PREFS.tpOrder[key]=PREFS.tpOrder[key].map(x=>x===n?to:x);if(S.topicF&&(S.topicF===n||S.topicF.startsWith(n+' >')))S.topicF=to+S.topicF.slice(n.length)}
 return true}
function sheetEdDel(n){const {k,f,nb}=ED,c=edCount(k,f,nb,n);const libs=SHELVES.map(d=>d.n).filter(x=>x!==VAULT_LIB&&!(k==='lib'&&x===n));
 const tl=k==='tp'?f:(libs.includes('صندوق الأفكار')?'صندوق الأفكار':libs[0]);
 const what={lib:'المكتبة',nb:'الرف',tp:'المجلد'}[k];
 openSheet(`<div class="hd"><h2>حذف ${what} «${esc(n)}»</h2><button class="ib" data-act="ed_back">${ic('x')}</button></div><div class="card">
 ${c?`<div style="line-height:1.9">في ${what} <b>${fawaidN(c)}</b>. لن تُحذف، بل تُنقل إلى:</div>
 ${k==='tp'?`<select id="ed_tt" class="f" style="margin-top:8px"><option value="">بلا مجلد (تبقى في رف «${esc(nb)}»)</option>${tpNames(f,nb).filter(x=>x!==n).map(x=>`<option>${esc(x)}</option>`).join('')}</select>`
 :`<label class="l">المكتبة</label><select id="ed_tl" class="f">${libs.map(x=>`<option ${x===tl?'selected':''}>${esc(x)}</option>`).join('')}</select><label class="l">الرف</label><select id="ed_tn" class="f"></select>`}`
 :`<div style="line-height:1.9">${what} فارغ، وسيُحذف مباشرة.</div>`}
 <div class="row" style="margin-top:14px;gap:8px"><button class="btn" style="flex:1;background:#DC2626;color:#fff" data-act="ed_delgo" data-n="${esc(n)}">${c?'انقل واحذف':'احذف'}</button><button class="btn g" style="flex:1" data-act="ed_back">إلغاء</button></div></div>`);
 const ls=$('#ed_tl'),ns=$('#ed_tn');if(ls&&ns){const fill=()=>{const L=nbNames(ls.value).filter(x=>!(ls.value===f&&k==='nb'&&x===n)&&!(ls.value===VAULT_LIB));const def=ls.value==='صندوق الأفكار'?SORT_SH:L[0];ns.innerHTML=(L.length?L:[SORT_SH]).map(x=>`<option ${x===def?'selected':''}>${esc(x)}</option>`).join('')};ls.onchange=fill;fill()}}
function edDelete(n){const {k,f,nb}=ED;const tl=($('#ed_tl')||{}).value,tn=($('#ed_tn')||{}).value,tt=$('#ed_tt')?$('#ed_tt').value:null;let moved=0;
 if(k==='lib'){S.items.forEach(i=>{if(i.field===n){i.field=tl||'صندوق الأفكار';i.notebook=tn||SORT_SH;moved++}});
  if((PREFS.libs||[]).some(L=>L.n===n))PREFS.libs=PREFS.libs.filter(L=>L.n!==n);else{PREFS.libDel=[...new Set((PREFS.libDel||[]).concat([n]))]}
  const k2=SHELVES.findIndex(d=>d.n===n);if(k2>=0)SHELVES.splice(k2,1);if(PREFS.libOrder)PREFS.libOrder=PREFS.libOrder.filter(x=>x!==n);
  const dropK=o=>{if(o)Object.keys(o).forEach(x=>{if(x.startsWith(n+'|'))delete o[x]})};dropK(PREFS.subs);dropK(PREFS.shelfImg);dropK(PREFS.tpOrder);if(PREFS.shelves)delete PREFS.shelves[n];if(PREFS.nbOrder)delete PREFS.nbOrder[n];if(S.fieldF===n){S.fieldF='';S.nbF='';S.topicF=''}}
 else if(k==='nb'){S.items.forEach(i=>{if(i.field===f&&i.notebook===n){i.field=tl||'صندوق الأفكار';i.notebook=tn||SORT_SH;moved++}});
  const d=SHELVES.find(x=>x.n===f);const builtin=d&&d.nb.includes(n)&&!((PREFS.shelves||{})[f]||[]).includes(n);if(d)d.nb=d.nb.filter(x=>x!==n);
  if(PREFS.shelves&&PREFS.shelves[f])PREFS.shelves[f]=PREFS.shelves[f].filter(x=>x!==n);if(builtin){PREFS.nbDel=PREFS.nbDel||{};PREFS.nbDel[f]=[...new Set((PREFS.nbDel[f]||[]).concat([n]))]}
  const key=f+'|'+n,tk=(tl||'')+'|'+(tn||'');if(PREFS.subs&&PREFS.subs[key]){PREFS.subs[tk]=[...new Set((PREFS.subs[tk]||[]).concat(PREFS.subs[key]))];delete PREFS.subs[key]}if(PREFS.shelfImg)delete PREFS.shelfImg[key];if(PREFS.tpOrder)delete PREFS.tpOrder[key];
  if(PREFS.nbOrder&&PREFS.nbOrder[f])PREFS.nbOrder[f]=PREFS.nbOrder[f].filter(x=>x!==n);if(S.fieldF===f&&S.nbF===n){S.nbF='';S.topicF=''}}
 else{S.items.forEach(i=>{if(i.field===f&&(i.notebook||'')===nb&&tpHas(i,n)){const rest=String(i.topic).trim().slice(n.length).replace(/^\s*>\s*/,'');i.topic=tt?(tt+(rest?' > '+rest:'')):'';moved++}});
  const key=f+'|'+nb;if(PREFS.subs&&PREFS.subs[key])PREFS.subs[key]=PREFS.subs[key].filter(x=>{const t=String(x).trim();return !(t===n||t.startsWith(n+' >')||t.startsWith(n+'>'))});
  if(PREFS.tpOrder&&PREFS.tpOrder[key])PREFS.tpOrder[key]=PREFS.tpOrder[key].filter(x=>x!==n);if(S.topicF&&(S.topicF===n||S.topicF.startsWith(n+' >')))S.topicF=''}
 save();prefsSave();return moved}
function vMap(){
 const root={};SHELVES.forEach(d=>{root[d.n]={c:0,nb:{}};d.nb.forEach(n=>root[d.n].nb[n]={c:0,k:{}})});
 S.items.forEach(i=>{const f=i.field||'صندوق الأفكار',nb=i.notebook||'بلا رف';root[f]=root[f]||{c:0,nb:{}};root[f].c++;
  const N=root[f].nb[nb]=root[f].nb[nb]||{c:0,k:{}};N.c++;
  const p=(i.topic||'').split('>').map(s=>s.trim()).filter(Boolean);let n=N.k,path=[];
  p.forEach(k=>{path.push(k);n[k]=n[k]||{c:0,k:{},path:path.join(' > ')};n[k].c++;n=n[k].k})});
 Object.entries(PREFS.subs||{}).forEach(([key,arr])=>{const [f,nb]=key.split('|');if(!root[f])return;const N=root[f].nb[nb]=root[f].nb[nb]||{c:0,k:{}};(arr||[]).forEach(n=>{let o=N.k,path=[];String(n).split('>').map(x=>x.trim()).filter(Boolean).forEach(seg=>{path.push(seg);o[seg]=o[seg]||{c:0,k:{},path:path.join(' > ')};o=o[seg].k})})});
 const st=mapSt();
 const ul=(o,top)=>'<ul>'+(top?tpSort(Object.entries(o),top):Object.entries(o)).map(([k,v])=>`<li><div class="n" data-act="topic" data-p="${esc(v.path)}"><span>📒 ${esc(k)}</span><span class="cnt">${v.c}</span></div>${Object.keys(v.k).length?ul(v.k):''}</li>`).join('')+'</ul>';
 const order=SHELVES.map(d=>d.n).concat(Object.keys(root).filter(n=>!SHELVES.some(d=>d.n===n)));
 const totS=order.reduce((a,f)=>a+Object.keys(root[f].nb).length,0);
 const html=order.map(f=>{const v=root[f];const op=st.L.includes(f);const nbs=(()=>{const E=Object.entries(v.nb),O=(PREFS.nbOrder||{})[f];if(O&&O.length){const p=n=>{const k=O.indexOf(n);return k<0?1e4:k};return E.sort((a,b)=>p(a[0])-p(b[0])||b[1].c-a[1].c)}return E.sort((a,b)=>(b[1].c-a[1].c))})();const ns=nbs.length;
  const lockRow=f===VAULT_LIB?(VAULT.open?`<li><div class="n allnb" data-act="vault_lock"><span>🔓 الرفوف الخاصة مفتوحة · اضغط للإقفال</span></div></li>`:`<li><div class="n allnb" data-act="vault_open"><span>🔒 الرفوف الخاصة (${VAULT_SH.length}) · اضغط للفتح بالرمز</span>${VAULT.items.length?`<span class="cnt">${VAULT.items.length}</span>`:''}</div></li>`):'';
  const shelves=lockRow+nbs.filter(([nb])=>!(f===VAULT_LIB&&!VAULT.open&&VAULT_SH.includes(nb))).map(([nb,N])=>{const k=f+'|'+nb;const sub=Object.keys(N.k).length;const o2=st.o.includes(k);
   return `<li class="${N.c?'':'z'}"><div class="n nbk"><span class="nbl" data-act="${sub?'mtog':'nbgo'}" data-k="${esc(k)}" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}">${nb==='بلا رف'?'🗂️':shelfIc(f,nb)} ${esc(nb)}</span>${sub?`<span class="mini">${sub===1?'دفتر واحد':sub===2?'دفتران':sub<=10?sub+' دفاتر':sub+' دفتراً'}</span>`:''}<span class="cnt">${N.c}</span>${nb==='بلا رف'?'':`<button class="tg" data-act="newsub" data-f="${esc(f)}" data-n="${esc(nb)}" aria-label="مجلد فرعي جديد" title="مجلد فرعي جديد" style="font-size:18px;font-weight:700">＋</button>`}${sub?`<button class="tg ${o2?'op':''}" data-act="mtog" data-k="${esc(k)}" aria-label="${o2?'طيّ':'فتح'}">${ic('chev')}</button>`:`<button class="tg go" data-act="nbgo" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}" aria-label="عرض">${ic('chev')}</button>`}</div>
   ${sub&&o2?`<div class="subwrap"><div class="n allnb" data-act="nbgo" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}"><span>📚 كل فوائد هذا الرف</span><span class="cnt">${N.c}</span></div>${ul(N.k,k)}</div>`:''}</li>`}).join('');
  return `<li class="card lib ${op?'open':''} ${v.c?'':'z'}"><div class="n lh" data-act="ltog" data-f="${esc(f)}"><i class="bar" style="background:${dcol(f)}"></i><span class="emo big">${libE(f)}</span><span class="lt"><b>${esc(f)}</b><small>${ns===1?'رف واحد':ns===2?'رفّان':ns<=10?ns+' رفوف':ns+' رفاً'} · ${v.c?fawaidN(v.c):'لا فوائد بعد'}</small></span><span class="cnt">${v.c}</span><span class="tg ${op?'op':''}">${ic('chev')}</span></div>
  ${op?`<ul class="shl">${v.c?`<li><div class="n allnb" data-act="domain" data-f="${esc(f)}"><span>📚 كل فوائد المكتبة</span><span class="cnt">${v.c}</span></div></li>`:''}${shelves}<li><div class="n allnb" data-act="newshelf" data-f="${esc(f)}"><span>＋ رف جديد</span></div></li></ul>`:''}</li>`}).join('');
 if(LED&&LED.k==='lib')return ledHTML();
 const mv=vwGet('box','map','tree'),hdr=`<div class="sec vwbar"><span>مكتباتك · ${order.length} مكتبة · ${totS} رفاً · ${fawaidN(S.items.length)}</span>${vwSeg('box',mv,{tree:['🌳','شجرة'],list:['☰','قائمة'],grid:['▦','مربعات']},'map')}</div>`;
 if(mv!=='tree'){const B=order.map(f=>{const v=root[f],ns=Object.keys(v.nb).length;return `<button class="box" data-act="domain" data-f="${esc(f)}" style="--lc:${dcol(f)}"><span class="bxe">${libE(f)}</span><span class="bxt"><b>${esc(f)}</b><small>${ns===1?'رف واحد':ns===2?'رفّان':ns<=10?ns+' رفوف':ns+' رفاً'} · ${v.c?fawaidN(v.c):'لا فوائد بعد'}</small>${(()=>{const t=bxSt(i=>i.field===f);return (t.last?`<small class="bxl">آخر إضافة ${relT(t.last)}</small>`:'')+(v.c?`<i class="bxp" style="--p:${t.pct}%" title="${t.pct}% موثّقة أو جاهزة"></i>`:'')})()}</span></button>`}).join('');
  return hdr+favBar()+`<div class="mapctl"><a data-act="newlib" style="font-weight:700">＋ مكتبة جديدة</a><a data-act="led_open" style="font-weight:700">✎ تعديل المكتبات</a></div><div class="spnote" style="margin:-4px 0 8px">أو اضغط ضغطة مطولة على أي مكتبة</div><div class="boxes ${mv} libboxes">${B}</div>`}
 return `${hdr}${favBar()}
 <div class="mapctl"><a data-act="newlib" style="font-weight:700">＋ مكتبة جديدة</a>${VAULT.open?'<a data-act="vault_lock" style="font-weight:700">🔒 أقفل الرفوف الخاصة</a>':''}<a data-act="led_open" style="font-weight:700">✎ تعديل المكتبات</a><a data-act="mall" data-v="1">فتح الكل</a><a data-act="mall" data-v="2">المكتبات فقط</a><a data-act="mall" data-v="0">طيّ الكل</a></div><ul class="tr">${html}</ul>`}
const ST_SECS=[
 ['sel','🎯','التحديد',()=>S.sel.size?`المحدد الآن: ${S.sel.size}`:'من المكتبة أو الأفكار أو المفضلة أو موضوع'],
 ['gen','✨','التوليد بالذكاء',()=>'كابشن، كاروسيل، نص ريل، مقال، مخطط محاضرة'],
 ['pub','📤','النشر',()=>'إنستغرام وإكس وقناة واتساب، وسجل ما نُشر'],
 ['exp','📄','التصدير',()=>'بطاقة صورة، Word، PDF، Markdown، JSON'],
 ['ref','📚','التوثيق والمراجع',()=>'النصوص مع مراجعها، أو قائمة المراجع وحدها'],
 ['pack','📦','حزم Claude',()=>'حزمة الأفكار وحزمة المحتوى لمشاريعك']];
function vStudio(){
 const sel=[...S.sel].map(id=>S.items.find(i=>i.id===id)).filter(Boolean);
 if(LAB_KEYS.includes(S.stSec))return vLab();
 if(S.stSec==='cont')return vCont();
 if(PL_SEC[S.stSec]){setTimeout(plImgs,50);return vPlat(PL_SEC[S.stSec])}
 const ideas=S.items.filter(i=>i.idea);const sec=ST_SECS.find(x=>x[0]===S.stSec);
 const bar=`<div class="card stbar"><b>المحدد: ${sel.length} ${sel.length===1?'فائدة':'فوائد'}</b><a data-act="st_sec" data-p="sel">${sel.length?'تغيير':'حدّد'}</a></div>`;
 if(!sec)return `${contHubCard()}${vwBar('معمل الأدوات','nav','st',VW_NAV,'list')}<div class="${navCls('st')}">${LAB_SECS.map(x=>`<button class="setrow" data-act="st_sec" data-p="${x[0]}"><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>
 <div class="sec"><span>الإخراج والمشاركة</span></div>${bar}
 <div class="${navCls('st')}">${ST_SECS.filter(x=>!['gen','pub'].includes(x[0])).map(x=>`<button class="setrow" data-act="st_sec" data-p="${x[0]}"><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`;
 const need=sel.length?'':`<div class="card muted" style="font-size:14px">حدّد فوائد أولاً من قسم «التحديد».</div>`;
 const head=`<div class="sthd"><button class="ib" data-act="st_sec" data-p="${['gen','pub'].includes(S.stSec)?'cont':''}">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>${S.stSec==='sel'?'':bar}`;
 let body='';
 if(S.stSec==='sel')body=`<div class="card"><div class="row" style="justify-content:space-between"><b>المحدد: ${sel.length} فائدة</b><a style="color:var(--primary);cursor:pointer" data-act="tolib">اختر من المكتبة</a></div>
 <label class="l">أو حدّد كل فوائد موضوع</label><select class="f" id="selTopic"><option value="">— اختر موضوعاً —</option>${topics().map(t=>`<option>${esc(t)}</option>`).join('')}</select>
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><span class="chip" data-act="selideas">كل خواطر المختبر (${ideas.length})</span><span class="chip" data-act="selfav">المفضلة</span><span class="chip" data-act="selclr">مسح التحديد</span></div></div>
 ${sel.length?`${vwBar('الفوائد المحددة','item','sel',Object.assign({rows:['≡','صفوف']},VW_ITEM),'rows')}${vwGet('item','sel','rows')!=='rows'?itemsView(sel.slice(0,40),'sel','rows'):sel.slice(0,40).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}</small></div><button class="ib" data-act="pick" data-id="${i.id}" title="إزالة">${ic('x')}</button></div>`).join('')}${sel.length>40?`<div class="muted" style="text-align:center;font-size:13px;margin-top:6px">و${sel.length-40} أخرى</div>`:''}`:''}`;
 else if(S.stSec==='gen')body=`<div class="card">${S.aiOn?`<div class="two"><div><label class="l" style="margin-top:0">النوع</label><select class="f" id="gKind"><option value="reel">نص ريل</option><option value="carousel">كاروسيل</option><option value="caption">كابشن</option><option value="essay">مقال قصير</option><option value="lecture">مخطط محاضرة</option></select></div></div>${genSel('g')}
 <label class="l">ملاحظة (اختياري)</label><input class="f" id="gNote" placeholder="مثال: وجّهه للأزواج الجدد">
 <div class="row" style="margin-top:12px"><button class="btn ai" data-act="g_run">${ic('spark')} ولّد</button><button class="btn g" data-act="g_idea">${ic('bulb')} قيّم كخواطر</button></div>`
 :`<div style="color:var(--muted);font-size:14px">يعمل التوليد بالذكاء بعد تسجيل الدخول وتفعيل مفتاح الذكاء في الإعدادات.</div>`}
 ${S.out?`<div class="out" id="out" style="margin-top:14px">${esc(S.out)}</div><div class="row" style="margin-top:10px"><button class="btn s" data-act="copyout">${ic('copy')} نسخ النتيجة</button></div>`:''}</div>`;
 else if(S.stSec==='pub'){body=pwStudioCard()+(cloud&&user?(sel.length?`<div class="card" style="padding:6px 14px">${sel.slice(0,30).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}</small></div><button class="btn s" style="flex:none;padding:7px 12px;font-size:13px" data-act="i_pub" data-id="${i.id}">${ic('share')} نشر</button></div>`).join('')}</div>`:need):`<div class="card muted">النشر يتطلب تسجيل الدخول.</div>`)+`<div class="sec"><span>سجل ما نُشر</span></div><div id="publog" class="card" style="padding:6px 14px"><div class="muted" style="font-size:14px;padding:8px 0">جارٍ التحميل…</div></div>`;
  setTimeout(pubLog,0)}
 else if(S.stSec==='exp')body=`${need}<div class="tool">
  <button data-act="x_card">${ic('img')}بطاقة صورة</button><button data-act="x_word">${ic('doc')}Word</button><button data-act="x_pdf">${ic('doc')}PDF</button>
  <button data-act="x_md">${ic('md')}Markdown</button><button data-act="x_copy">${ic('copy')}نسخ</button><button data-act="x_json">${ic('cloud')}JSON</button></div>`;
 else if(S.stSec==='ref')body=sel.length?`<div class="card"><div style="font-size:14px;line-height:1.9;color:var(--muted)">انسخ النصوص المحددة مع مراجعها، أو قائمة مراجعها وحدها مرتبة هجائياً بلا تكرار، بأسلوب: حاشية عربية، أو APA، أو Chicago، أو OSCOLA.</div><button class="btn s w" style="margin-top:12px" data-act="cp_many">${ic('copy')} نسخ التوثيق للمحدد (${sel.length})</button></div>`:need;
 else if(S.stSec==='pack')body=`<div class="tool" style="grid-template-columns:1fr 1fr"><button data-act="pack_idea">${ic('bulb')}حزمة مختبر الأفكار</button><button data-act="pack_content">${ic('spark')}حزمة المحتوى العربي</button></div>
 <div style="font-size:13px;color:var(--muted);margin-top:6px">تنسخ نصاً منسقاً جاهزاً تلصقه في مشروعك داخل Claude فتعمل عليه مهاراتك مباشرة.</div>`;
 return head+body}
async function pubLog(){const el=$('#publog');if(!el)return;if(!sb||!user){el.innerHTML='<div class="muted" style="font-size:14px;padding:8px 0">يتطلب تسجيل الدخول.</div>';return}
 try{const {data,error}=await sb.from('social_posts').select('item_id,platform,url,created_at').order('created_at',{ascending:false}).limit(20);if(error)throw error;const e2=$('#publog');if(!e2)return;
  e2.innerHTML=(data||[]).length?data.map(p=>{const i=S.items.find(x=>x.id===p.item_id);return `<div class="kv"><span>${p.platform==='x'?'إكس':p.platform==='wa'?'واتساب':'إنستغرام'} · ${new Date(p.created_at).toLocaleDateString('ar',{day:'numeric',month:'short'})} · ${esc(i?(i.title||autoTitle(i.text)):'فائدة')}</span><span>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">عرض ↗</a>`:''}</span></div>`}).join(''):'<div class="muted" style="font-size:14px;padding:8px 0">لم يُنشر شيء بعد.</div>'}catch(e){const e2=$('#publog');if(e2)e2.innerHTML='<div class="muted" style="font-size:14px;padding:8px 0">تعذّر تحميل السجل.</div>'}}

function chrome(){
 const dotc=!cloud?'off':cstat==='ok'?'':cstat==='err'?'err':'off';
 const titles={fin:'ماليّتي',home:'معين المعرفة',lib:'فوائدي',map:'المكتبات',studio:'الاستوديو',review:'المراجعة',cal:'التقويم',learn:'التعلّم',inbox:'الوارد'};
 const top=$('#top'),sig=S.tab+(S.favV?'*':'')+'|'+(document.documentElement.dataset.skin||'');
 if(top.dataset.sig===sig&&top.querySelector('.wrap')){const d=top.querySelector('.dot');if(d)d.className='dot '+dotc}
 else{top.dataset.sig=sig;top.innerHTML=`<div class="wrap"><button class="ib" data-act="menu" aria-label="القائمة">${ic('menu')}</button><h1 class="brand ${S.tab==='home'?'bh':''}">${S.tab==='home'?QLOGO:''}${(S.tab==='lib'&&S.favV?'المفضلة':titles[S.tab])||''}</h1>${document.documentElement.dataset.skin==='cosmos'?'':`<button class="ib" data-act="theme" aria-label="المظهر">${ic('moon')}</button>`}${S.tab==='home'?'':`<button class="ib hb" data-act="go_home" aria-label="الرئيسية" title="الرئيسية">${ic('home')}</button>`}<button class="ib" data-act="qsearch" aria-label="بحث">${ic('search')}</button><button class="ib" data-act="settings" aria-label="الإعدادات">${ic('gear')}<span class="dot ${dotc}"></span></button></div>`}
 const t=(k,i,n)=>`<button class="tab ${S.tab===k?'on':''}" data-act="tab" data-t="${k}">${ic(i)}<span>${n}</span></button>`;
 const TB=tabsSel().map(k=>t(k,PAGES[k][0],PAGES[k][1]));$('#tabs').innerHTML=TB[0]+TB[1]+`<button class="fab" data-act="new" aria-label="فائدة جديدة">${ic('plus')}</button>`+TB[2]+TB[3];
}
function authView(){return `<div style="padding:30px 0 10px;text-align:center"><img class="alogo" src="logo-full.png" alt="يحيى الحربي"><div style="font-size:24px;font-weight:700;margin-top:6px">معين المعرفة</div><div style="color:var(--muted)">ومداد العقل</div></div>
 <div class="card"><label class="l" style="margin-top:0">البريد الإلكتروني</label><input id="a_email" class="f" type="email" dir="ltr" autocomplete="email" value="${esc((cachedUser()||{}).email||'')}">
 <label class="l">كلمة المرور</label><input id="a_pass" class="f" type="password" dir="ltr" autocomplete="current-password">
 <div class="row" style="margin-top:14px"><button class="btn" style="flex:1" data-act="login">دخول</button><button class="btn g" style="flex:1" data-act="signup">حساب جديد</button></div><div id="a_msg" style="display:none;margin-top:14px;padding:12px 14px;border:1px solid;border-radius:14px;font-size:14px;line-height:1.7"></div><div style="text-align:center;margin-top:12px"><a href="#" data-act="resend" style="color:var(--muted);font-size:13px">أعد إرسال رسالة التأكيد</a></div></div>
 <div style="text-align:center;font-size:13px;color:var(--muted)">فوائدك تُحفظ في حسابك الخاص ولا يراها أحد غيرك.</div>`}
let PGKEY=null,PULLED=false;
function render(){if(S.tab!=='home')HED=false;if(S.tab!=='lib')S.favV=false;if(LED&&!ledOn())LED=null;
 if(cloud&&!user){$('#top').innerHTML='';$('#tabs').innerHTML='';$('#app').innerHTML=authView();return}
 chrome();if(document.body.dataset.tab!==S.tab){const ap=$('#app');if(ap){ap.classList.remove('pgin');void ap.offsetWidth;ap.classList.add('pgin')}}document.body.dataset.tab=S.tab;
 const v=({fin:vFin,home:vHome,lib:vLib,map:vMap,studio:vStudio,review:vReview,cal:vCal,learn:vLearn,inbox:vInbox}[S.tab]||vHome)();
 const keep=document.activeElement&&document.activeElement.id==='q';
 $('#app').innerHTML=v;hydrate($('#app'));{const k=[S.tab,S.fieldF,S.nbF,S.topicF,S.favV?1:0,S.inbox||'',S.lnSec||'',S.stSec||''].join('|');if(k!==PGKEY){const ap=$('#app');if(PGKEY!==null){ap.classList.remove('pgin');void ap.offsetWidth;ap.classList.add('pgin')}PGKEY=k}}
 if(keep){const q=$('#q');q.focus();q.setSelectionRange(q.value.length,q.value.length)}
}
/* ---------- sheet ---------- */
let SHLOCK=null;function bgLock(){if(SHLOCK!==null)return;SHLOCK=window.scrollY||0;const b=document.body.style;b.position='fixed';b.top=(-SHLOCK)+'px';b.left='0';b.right='0';b.width='100%'}
function bgUnlock(){if(SHLOCK===null)return;const y=SHLOCK;SHLOCK=null;const b=document.body.style;b.position='';b.top='';b.left='';b.right='';b.width='';window.scrollTo(0,y)}
function openSheet(html){document.documentElement.classList.add('shon');bgLock();$('#sheet').innerHTML='<div class="grab"></div>'+html;{const x=$('#sheet .hd [data-act=close]');if(x&&!x.previousElementSibling?.classList?.contains('hb')){const b=document.createElement('button');b.className='ib hb';b.dataset.act='go_home';b.setAttribute('aria-label','الرئيسية');b.title='الرئيسية';b.innerHTML=ic('home');x.parentNode.insertBefore(b,x);const w=document.createElement('span');w.className='hdb';x.parentNode.insertBefore(w,b);w.appendChild(b);w.appendChild(x)}}$('#ov').classList.add('on');requestAnimationFrame(()=>$('#sheet').classList.add('on'))}
function closeSheet(){document.documentElement.classList.remove('shon');bgUnlock();if(S.pendR){S.pendR=false;setTimeout(()=>{if(!$('#sheet').classList.contains('on'))render()},350)}if(capNew.length&&sb){sb.storage.from('media').remove(capNew);capMedia=capMedia.filter(m=>!capNew.includes(m.p));capNew=[]}$('#sheet').classList.remove('on');$('#ov').classList.remove('on')}
$('#ov').onclick=closeSheet;
/* ---------- المحرّر المنسّق (v1.88): تنسيق تلقائي + شريط أدوات، ويُحفظ نصاً نظيفاً ---------- */
const MD_C={red:'#DC2626',blue:'#2563EB',green:'#16A34A',orange:'#EA580C',purple:'#7C3AED',gold:'#B8860B'};
const MD_HL={y:'#FEF08A',g:'#BBF7D0',p:'#FBCFE8',b:'#BFDBFE'};
const MD_AB=['أ','ب','ج','د','هـ','و','ز','ح','ط','ي','ك','ل','م','ن','س','ع','ف','ص','ق','ر','ش','ت','ث','خ','ذ','ض','ظ','غ'];
const MD_BUL={'-':'disc','*':'disc','•':'disc','◦':'circle','▪':'square','–':'dash','✓':'check','➤':'arrow'},MD_BULM={disc:'-',circle:'◦',square:'▪',dash:'–',check:'✓',arrow:'➤'};
const MD_LI=/^(\s*)(?:([-•*◦▪–✓➤])\s+(?:\[( |x|X)\]\s+)?|(\d+|[٠-٩]+|[أبجدهوزحطيكلمنسعفصقرشتثخذضظغ]ـ?)([.)])\s+)(.*)$/;
const toArD=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const mdPlain=s=>String(s||'').replace(/\[([^\]\n]+)\]\((https?:[^\s)]+)\)/g,'$1').replace(/\{(?:red|blue|green|orange|purple|gold):([^{}\n]+?)\}/g,'$1').replace(/==(?:\{\w\})?([^=\n]+?)==/g,'$1').replace(/\*\*([^*\n]+?)\*\*/g,'$1').replace(/__([^_\n]+?)__/g,'$1').replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g,'$1$2').replace(/^(\s*)[-*•]\s+\[[xX]\]\s+/gm,'$1☑ ').replace(/^(\s*)[-*•]\s+\[ \]\s+/gm,'$1☐ ').replace(/^(\s*)[-*]\s+/gm,'$1• ').replace(/^#{1,3}\s+/gm,'').replace(/^>\s?/gm,'').replace(/^\s*(---|\*\*\*|___)\s*$/gm,'—————');
function mdInl(s,edit){let h=esc(s);
 h=h.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,(m,t,u)=>`<a href="${u}" target="_blank" rel="noopener" class="lnk">${t}</a>`);
 if(!edit)h=h.replace(/(^|[\s(])(https?:\/\/[^\s<]+)/g,(m,p,u)=>`${p}<a href="${u}" target="_blank" rel="noopener" class="lnk">${u.length>48?u.slice(0,46)+'…':u}</a>`);
 return h.replace(/\*\*([^*\n]+?)\*\*/g,'<b>$1</b>').replace(/__([^_\n]+?)__/g,'<u>$1</u>').replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g,'$1<i>$2</i>')
  .replace(/==(?:\{(\w)\})?([^=\n]+?)==/g,(m,c,t)=>`<mark data-h="${MD_HL[c]?c:'y'}" style="background:${MD_HL[c]||MD_HL.y}">${t}</mark>`)
  .replace(/\{(red|blue|green|orange|purple|gold):([^{}\n]+?)\}/g,(m,c,t)=>`<span data-c="${c}" style="color:${MD_C[c]}">${t}</span>`)}
function mdBlocks(md){const out=[];String(md||'').replace(/\r/g,'').split('\n').forEach((ln,n)=>{let m;
 if(/^\s*(---|\*\*\*|___)\s*$/.test(ln))out.push({t:'hr',n});else if(m=ln.match(/^(#{1,3})\s+(.*)$/))out.push({t:'h',l:m[1].length,x:m[2],n});
 else if(m=ln.match(/^>\s?(.*)$/))out.push({t:'q',x:m[1],n});
 else if((m=ln.match(MD_LI))&&!(m[4]&&/^[^\d٠-٩]/.test(m[4])&&m[5]!==')'))out.push({t:'li',d:Math.floor(m[1].replace(/\t/g,'  ').length/2),k:m[4]!=null?'ol:'+(/^\d/.test(m[4])?'dec':/^[٠-٩]/.test(m[4])?'ai':'ab'):m[3]!=null?'chk':'ul:'+(MD_BUL[m[2]]||'disc'),c:/x/i.test(m[3]||''),x:m[6],n});
 else out.push({t:'p',x:ln,n})});return out}
function mdList(run,edit,id){let h='';const st=[],tag=k=>k.startsWith('ol')?'ol':'ul';
 run.forEach(it=>{let d=st.length?Math.min(it.d,st[st.length-1].d+1):0;
  while(st.length&&(st[st.length-1].d>d||(st[st.length-1].d===d&&st[st.length-1].k!==it.k))){h+='</li></'+tag(st.pop().k)+'>'}
  if(st.length&&st[st.length-1].d===d)h+='</li>';else{h+=it.k.startsWith('ol')?`<ol data-t="${it.k.slice(3)}">`:it.k==='chk'?'<ul class="chk">':`<ul${it.k!=='ul:disc'?` data-b="${it.k.slice(3)}"`:''}>`;st.push({k:it.k,d})}
  h+=`<li${it.k==='chk'?` data-c="${it.c?1:0}"${!edit&&id?` data-act="md_chk" data-id="${id}" data-ln="${it.n}"`:''}`:''}>${mdInl(it.x||'',edit)||(edit?'<br>':'')}`});
 while(st.length)h+='</li></'+tag(st.pop().k)+'>';return h}
function md2html(md,edit,id){const B=mdBlocks(md);let h='',i=0;
 while(i<B.length){const b=B[i];
  if(b.t==='li'){const run=[];while(i<B.length&&B[i].t==='li')run.push(B[i++]);h+=mdList(run,edit,id);continue}
  if(b.t==='q'){const run=[];while(i<B.length&&B[i].t==='q')run.push(B[i++].x);h+='<blockquote>'+run.map(x=>`<div>${mdInl(x,edit)||'<br>'}</div>`).join('')+'</blockquote>';continue}
  h+=b.t==='hr'?'<hr>':b.t==='h'?`<h${b.l+1}>${mdInl(b.x,edit)||'<br>'}</h${b.l+1}>`:`<div>${mdInl(b.x,edit)||'<br>'}</div>`;i++}
 return h}
const mdView=(md,id)=>`<div class="md">${md2html(md,false,id)}</div>`;
function mdInlOf(n){let s='';n.childNodes.forEach(c=>{if(c.nodeType===3){s+=c.data.replace(/\u00a0/g,' ').replace(/\u200b/g,'');return}if(c.nodeType!==1)return;const t=c.tagName;if(t==='BR'){s+='\n';return}const inn=mdInlOf(c);
  if(!inn.trim()||/^(UL|OL|DIV|P|H\d|BLOCKQUOTE|LI)$/.test(t)){s+=inn;return}
  const w=(a,b)=>{const m=inn.match(/^(\s*)([\s\S]*?)(\s*)$/);s+=m[1]+a+m[2]+(b==null?a:b)+m[3]};
  if(t==='B'||t==='STRONG'||(c.style&&+c.style.fontWeight>=600))w('**');else if(t==='I'||t==='EM')w('*');else if(t==='U')w('__');
  else if(t==='MARK'){const k=c.dataset.h&&c.dataset.h!=='y'&&MD_HL[c.dataset.h]?'{'+c.dataset.h+'}':'';w('=='+k,'==')}
  else if(t==='A'&&/^https?:/.test(c.getAttribute('href')||'')){const u=c.getAttribute('href');s+=inn.trim()===u?inn:'['+inn.trim()+']('+u+')'}
  else if(c.dataset&&MD_C[c.dataset.c])w('{'+c.dataset.c+':','}');else s+=inn});return s}
function html2md(root){const out=[];
 const list=(el,d)=>{let n=0;[...el.children].forEach(li=>{if(li.tagName==='UL'||li.tagName==='OL'){list(li,d+1);return}if(li.tagName!=='LI')return;n++;
   const tmp=document.createElement('div'),subs=[];li.childNodes.forEach(c=>{if(c.nodeType===1&&(c.tagName==='UL'||c.tagName==='OL'))subs.push(c);else tmp.appendChild(c.cloneNode(true))});
   const chk=el.classList.contains('chk');out.push('  '.repeat(d)+(el.tagName==='OL'?(el.dataset.t==='dec'?n+'. ':el.dataset.t==='ab'?MD_AB[(n-1)%28]+') ':toArD(n)+'. '):!chk&&el.dataset.b&&MD_BULM[el.dataset.b]?MD_BULM[el.dataset.b]+' ':chk?'- ['+(li.dataset.c==='1'?'x':' ')+'] ':'- ')+mdInlOf(tmp).replace(/\n+$/,'').replace(/\n/g,' '));subs.forEach(s=>list(s,d+1))})};
 const blocks=(box,pre)=>{let buf=null;const flush=()=>{if(buf){mdInlOf(buf).replace(/\n$/,'').split('\n').forEach(x=>out.push(pre+x));buf=null}};
  box.childNodes.forEach(c=>{const t=c.nodeType===1?c.tagName:'';
   if(t==='UL'||t==='OL'){flush();const k=out.length;list(c,0);if(pre)for(let j=k;j<out.length;j++)out[j]=pre+out[j]}
   else if(t==='HR'){flush();out.push(pre+'---')}
   else if(/^H[1-6]$/.test(t)){flush();out.push(pre+'#'.repeat(Math.min(3,Math.max(1,+t[1]-1)))+' '+mdInlOf(c).replace(/\n/g,' ').trim())}
   else if(t==='BLOCKQUOTE'){flush();blocks(c,pre+'> ')}
   else if(t==='DIV'||t==='P'){flush();if(c.querySelector('ul,ol,hr,h1,h2,h3,h4,blockquote,div,p'))blocks(c,pre);else mdInlOf(c).replace(/\n$/,'').split('\n').forEach(x=>out.push(pre+x))}
   else{if(!buf)buf=document.createElement('div');buf.appendChild(c.cloneNode(true))}});flush()};
 blocks(root,'');return out.join('\n').replace(/\s+$/,'')}
let edBusy=false,edRng=null,edTbAt=0;
const EDI=p=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ED_TB=[['undo',EDI('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),'تراجع'],['redo',EDI('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),'إعادة'],'|',
 ['ol',EDI('<path d="M10 6h11M10 12h11M10 18h11"/><path d="M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>')+'<i class="edc">▾</i>','الترقيم: أرقام أو حروف'],['ul',EDI('<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1.3" fill="currentColor"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><circle cx="4" cy="18" r="1.3" fill="currentColor"/>')+'<i class="edc">▾</i>','التنقيط وأنواعه'],['chk',EDI('<rect x="3" y="4" width="6" height="6" rx="1.5"/><path d="m4.5 16.5 1.5 1.5 3-3.5M13 7h8M13 17h8"/>'),'قائمة مهام'],'|',
 ['b',EDI('<path d="M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z"/>'),'عريض'],['i',EDI('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),'مائل'],['u',EDI('<path d="M7 4v6a5 5 0 0 0 10 0V4M5 21h14"/>'),'تسطير'],'|',
 ['h',EDI('<path d="M5 4v16M15 4v16M5 12h10"/><path d="M19 10v10"/>'),'عنوان'],['q','<span class="edQ">«»</span>','اقتباس'],['hr',EDI('<path d="M3 12h18"/><path d="M8 7h8M8 17h8" opacity=".35"/>'),'فاصل'],['jst',EDI('<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>'),'ضبط الطرفين (مساواة آخر الفقرة)'],['in',EDI('<path d="M21 6H9M21 12H13M21 18H9"/><path d="m3 9 4 3-4 3"/>'),'إزاحة للداخل'],['out',EDI('<path d="M21 6H9M21 12H13M21 18H9"/><path d="M7 9l-4 3 4 3"/>'),'إزاحة للخارج'],'|',
 ['hl',EDI('<path d="m9 11-6 6v3h3l6-6"/><path d="m22 5-6.5 6.5-4-4L18 1z"/>')+'<i class="edc">▾</i>','قلم التمييز'],['fc','<span class="edA">A<i id="c_fcbar"></i></span><i class="edc">▾</i>','لون الخط'],['ln',EDI('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'),'رابط'],'|',['clr',EDI('<path d="M4 7V4h16v3M9 20h6M12 4v16"/><path d="m3 3 18 18" stroke="#ef4444"/>'),'مسح التنسيق']];
const edTbHTML=()=>`<div class="edhd"><button type="button" class="edtg ${PREFS.edTb?'on':''}" id="c_edtg" aria-pressed="${!!PREFS.edTb}" title="أدوات التنسيق"><b>Aa</b> أدوات التنسيق</button></div><div class="edtb" id="c_edtb" ${PREFS.edTb?'':'hidden'}><div class="edrow">${ED_TB.map(b=>b==='|'?'<i class="edsep"></i>':`<button type="button" data-ed="${b[0]}" title="${b[2]}" aria-label="${b[2]}">${b[1]}</button>`).join('')}</div><div class="edpal" id="c_edpal" hidden></div></div>`;
function edSel(ed){const s=getSelection();if(s.rangeCount&&ed.contains(s.getRangeAt(0).commonAncestorContainer))return s.getRangeAt(0);return null}
function edRestore(ed){ed.focus();if(edRng){const s=getSelection();s.removeAllRanges();s.addRange(edRng)}}
function edUp(n,tag,ed){while(n&&n!==ed){if(n.nodeType===1&&(Array.isArray(tag)?tag.includes(n.tagName):n.tagName===tag))return n;n=n.parentNode}return null}
function edWrap(ed,mk){const r=edSel(ed)||edRng;if(!r||r.collapsed){toast('حدّد الكلمات أولاً');return false}const el=mk();el.appendChild(r.extractContents());r.insertNode(el);const s=getSelection();const nr=document.createRange();nr.selectNodeContents(el);s.removeAllRanges();s.addRange(nr);edRng=nr;return true}
function edMount(){const ta=$('#c_text'),ed=$('#c_ed'),tb=$('#c_edtb');if(!ta||!ed)return;
 const D=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value');
 Object.defineProperty(ta,'value',{configurable:true,get(){return D.get.call(ta)},set(v){D.set.call(ta,v);if(!edBusy){ed.innerHTML=md2html(v,true);edEmpty()}}});
 const edEmpty=()=>{ed.classList.toggle('empty',!ed.textContent.trim()&&!ed.querySelector('li,hr'));ed.dataset.ph=ta.placeholder};
 const sync=()=>{edBusy=true;D.set.call(ta,html2md(ed));edBusy=false;edEmpty();ta.dispatchEvent(new Event('input'))};
 ed.innerHTML=md2html(D.get.call(ta),true);edEmpty();
 try{document.execCommand('defaultParagraphSeparator',false,'div');document.execCommand('styleWithCSS',false,false)}catch(e){}
 const act=()=>{const r=edSel(ed);if(!r)return;edRng=r.cloneRange();const n=r.startContainer;
  ['b','i','u'].forEach(k=>{const b=tb.querySelector(`[data-ed=${k}]`);try{b.classList.toggle('on',document.queryCommandState({b:'bold',i:'italic',u:'underline'}[k]))}catch(e){}});
  const ul=edUp(n,'UL',ed),ol=edUp(n,'OL',ed);tb.querySelector('[data-ed=ol]').classList.toggle('on',!!ol&&(!ul||ol.contains(ul)===false));tb.querySelector('[data-ed=jst]').classList.toggle('on',!!PREFS.just);tb.querySelector('[data-ed=ul]').classList.toggle('on',!!ul&&!ul.classList.contains('chk'));tb.querySelector('[data-ed=chk]').classList.toggle('on',!!ul&&ul.classList.contains('chk'));
  tb.querySelector('[data-ed=h]').classList.toggle('on',!!edUp(n,['H2','H3','H4'],ed));tb.querySelector('[data-ed=q]').classList.toggle('on',!!edUp(n,'BLOCKQUOTE',ed))};
 if(window.__edAct)document.removeEventListener('selectionchange',window.__edAct);window.__edAct=()=>{if(ed.isConnected)act()};document.addEventListener('selectionchange',window.__edAct);
 const tg=$('#c_edtg');if(tg)tg.onclick=()=>{PREFS.edTb=!PREFS.edTb;tb.hidden=!PREFS.edTb;tg.classList.toggle('on',!!PREFS.edTb);tg.setAttribute('aria-pressed',!!PREFS.edTb);const pl=$('#c_edpal');if(pl&&!PREFS.edTb)pl.hidden=true;try{prefsSave()}catch(e){}if(PREFS.edTb)ed.focus()};
 ed.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){const n=getSelection().anchorNode,bq=n&&edUp(n,'BLOCKQUOTE',ed);if(bq){let line=n;while(line&&line.parentNode!==bq)line=line.parentNode;const el=line&&line.nodeType===1&&/^(DIV|P)$/.test(line.tagName)?line:bq;if(!el.textContent.trim()){e.preventDefault();const dv=document.createElement('div');dv.innerHTML='<br>';if(el!==bq&&bq.childNodes.length>1){el.remove();bq.after(dv)}else bq.replaceWith(dv);const r=document.createRange();r.setStart(dv,0);r.collapse(true);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);sync();return}}}if(e.key==='Tab'){e.preventDefault();if(edUp(getSelection().anchorNode,'LI',ed)){document.execCommand(e.shiftKey?'outdent':'indent');sync()}}});
 ed.addEventListener('input',e=>{if(e.inputType==='insertText'&&e.data===' ')edAuto(ed);sync()});
 ed.addEventListener('paste',e=>{const t=(e.clipboardData||window.clipboardData).getData('text/plain');if(t==null)return;e.preventDefault();document.execCommand('insertText',false,t)});
 ed.addEventListener('click',e=>{const li=e.target.closest&&e.target.closest('ul.chk>li');if(li&&e.clientX>li.getBoundingClientRect().right-30){li.dataset.c=li.dataset.c==='1'?'0':'1';sync()}});
 ['mousedown','pointerdown','touchstart'].forEach(ev=>tb.addEventListener(ev,e=>{edTbAt=Date.now();if(ev!=='touchstart'&&e.target.closest('button'))e.preventDefault()},{passive:false}));
 tb.addEventListener('click',e=>{const b=e.target.closest('[data-ed],[data-pal]');if(!b)return;edTbAt=Date.now();edRestore(ed);const pal=$('#c_edpal');
  if(b.dataset.pal){const [k,v]=b.dataset.pal.split(':');pal.hidden=true;if(k==='ol'||k==='ul'){edListSet(ed,k,v);sync();act();return}if(k==='hl')edWrap(ed,()=>{const m=document.createElement('mark');m.dataset.h=v;m.style.background=MD_HL[v];return m});else{edWrap(ed,()=>{const s=document.createElement('span');s.dataset.c=v;s.style.color=MD_C[v];return s});const fb=$('#c_fcbar');if(fb)fb.style.background=MD_C[v]}sync();return}
  const c=b.dataset.ed,X=(cmd,v)=>document.execCommand(cmd,false,v),r=edSel(ed),n=r&&r.startContainer;
  if(c==='ol'||c==='ul'){if(!pal.hidden&&pal.dataset.k===c){pal.hidden=true;return}pal.dataset.k=c;pal.innerHTML=(c==='ol'?[['ai','١. ٢. ٣.','أرقام عربية'],['dec','1. 2. 3.','أرقام'],['ab','أ) ب) ج)','حروف أبجدية']]:[['disc','•','نقطة'],['circle','◦','دائرة'],['square','▪','مربع'],['dash','–','شَرطة'],['check','✓','علامة صح'],['arrow','➤','سهم']]).map(o=>`<button type="button" class="edopt" data-pal="${c}:${o[0]}" title="${o[2]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('');pal.hidden=false;return}
  if(c==='jst'){PREFS.just=!PREFS.just;document.documentElement.classList.toggle('jst',!!PREFS.just);try{prefsSave()}catch(e){}act();toast(PREFS.just?'ضبط الطرفين في كل النصوص ✓':'أُلغي ضبط الطرفين');return}
  if(c==='hl'||c==='fc'){if(!pal.hidden&&pal.dataset.k===c){pal.hidden=true;return}pal.dataset.k=c;pal.innerHTML=c==='hl'?Object.entries(MD_HL).map(([k,v])=>`<button type="button" data-pal="hl:${k}" style="background:${v}" aria-label="تمييز"></button>`).join(''):Object.entries(MD_C).map(([k,v])=>`<button type="button" data-pal="fc:${k}" style="background:${v}" aria-label="لون"></button>`).join('');pal.hidden=false;return}
  pal.hidden=true;
  if(c==='undo'||c==='redo')X(c);else if(c==='b')X('bold');else if(c==='i')X('italic');else if(c==='u')X('underline');
  else if(c==='chk'){let ul=n&&edUp(n,'UL',ed);if(ul&&ul.classList.contains('chk')){X('insertUnorderedList')}else{if(!ul){X('insertUnorderedList');const r2=edSel(ed);ul=r2&&edUp(r2.startContainer,'UL',ed)}if(ul){ul.classList.add('chk');ul.querySelectorAll(':scope>li').forEach(l=>{if(!l.dataset.c)l.dataset.c='0'})}}}
  else if(c==='h'){const h=n&&edUp(n,['H2','H3','H4'],ed);X('formatBlock',!h?'<h2>':h.tagName==='H2'?'<h3>':'<div>')}
  else if(c==='q'){X('formatBlock',n&&edUp(n,'BLOCKQUOTE',ed)?'<div>':'<blockquote>')}
  else if(c==='hr')X('insertHorizontalRule');
  else if(c==='in'||c==='out'){if(!(n&&edUp(n,'LI',ed))){toast('الإزاحة تعمل داخل القوائم');return}X(c==='in'?'indent':'outdent')}
  else if(c==='ln'){const u=(prompt('الرابط (يبدأ بـ https://)')||'').trim();if(!/^https?:\/\//.test(u))return;edRestore(ed);if(edSel(ed)&&!edSel(ed).collapsed)X('createLink',u);else X('insertHTML',`<a href="${esc(u)}">${esc(u)}</a>&nbsp;`)}
  else if(c==='clr'){X('removeFormat');const r2=edSel(ed);if(r2){ed.querySelectorAll('mark,span[data-c],a').forEach(el=>{if(r2.intersectsNode(el))el.replaceWith(...el.childNodes)});const h=edUp(r2.startContainer,['H2','H3','H4'],ed);if(h)X('formatBlock','<div>')}}
  sync();act()})}
function edListSet(ed,k,v){const X=(c,x)=>document.execCommand(c,false,x);let r=edSel(ed)||edRng;if(!r){toast('ضع المؤشر في السطر أولاً');return}const n=r.startContainer;
 if(k==='ol'){let ol=edUp(n,'OL',ed);if(ol&&(ol.dataset.t||'ai')===v){X('insertOrderedList');return}if(!ol){const ul=edUp(n,'UL',ed);X('insertOrderedList');const r2=edSel(ed);ol=r2&&edUp(r2.startContainer,'OL',ed);void ul}if(ol)ol.dataset.t=v;return}
 let ul=edUp(n,'UL',ed);if(ul&&!ul.classList.contains('chk')&&(ul.dataset.b||'disc')===v){X('insertUnorderedList');return}
 if(!ul){X('insertUnorderedList');const r2=edSel(ed);ul=r2&&edUp(r2.startContainer,'UL',ed)}if(ul){ul.classList.remove('chk');ul.querySelectorAll(':scope>li').forEach(l=>delete l.dataset.c);if(v==='disc')delete ul.dataset.b;else ul.dataset.b=v}}
function edAuto(ed){const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0),n=r.startContainer;if(n.nodeType!==3||edUp(n,['LI','H2','H3','H4','BLOCKQUOTE'],ed))return;
 const pre=n.data.slice(0,r.startOffset).replace(/\u00a0/g,' ');let blk=n;while(blk.parentNode&&blk.parentNode!==ed&&!(blk.nodeType===1&&/^(DIV|P)$/.test(blk.tagName)))blk=blk.parentNode;if(blk.textContent.replace(/\u00a0/g,' ').indexOf(pre)!==0)return;
 let k=null,v='';if(/^[-•*] $/.test(pre)){k='ul';v='disc'}else if(/^[◦▪–✓➤] $/.test(pre)){k='ul';v=MD_BUL[pre[0]]}else if(/^1[.)\-] $/.test(pre)){k='ol';v='dec'}else if(/^١[.)\-] $/.test(pre)){k='ol';v='ai'}else if(/^أ[.)\-] $/.test(pre)){k='ol';v='ab'}else if(/^\[ ?\] $/.test(pre))k='chk';else if(/^#{1,3} $/.test(pre))k='h'+(pre.length-1);else if(/^> $/.test(pre))k='q';if(!k)return;
 const rest=n.data.slice(r.startOffset),nr=document.createRange();if(rest){n.data=rest;nr.setStart(n,0)}else{const br=document.createElement('br');n.replaceWith(br);nr.setStartBefore(br)}nr.collapse(true);s.removeAllRanges();s.addRange(nr);
 const X=(c,v)=>document.execCommand(c,false,v);
 if(k==='ul'||k==='chk'){X('insertUnorderedList');if(k==='ul'&&v!=='disc'){const r2=s.rangeCount&&s.getRangeAt(0);const ul=r2&&edUp(r2.startContainer,'UL',ed);if(ul)ul.dataset.b=v}if(k==='chk'){const r2=s.rangeCount&&s.getRangeAt(0);const ul=r2&&edUp(r2.startContainer,'UL',ed);if(ul){ul.classList.add('chk');ul.querySelectorAll(':scope>li').forEach(l=>{if(!l.dataset.c)l.dataset.c='0'})}}}
 else if(k==='ol'){X('insertOrderedList');const r2=s.rangeCount&&s.getRangeAt(0);const ol=r2&&edUp(r2.startContainer,'OL',ed);if(ol)ol.dataset.t=v}else if(k==='q')X('formatBlock','<blockquote>');else X('formatBlock','<h'+(+k[1]+1)+'>')}
let editId=null,capLinks=new Set(),capIdea=false,capNat='',capNatManual=false,capTask=null;
function sheetCapture(id,pre){
dirty=new Set();editId=id||null;const e=id?S.items.find(i=>i.id===id):fix(Object.assign({},pre||{}));capIcon=e.icon||'';capIconManual=!!id;capMedia=JSON.parse(JSON.stringify(e.media||[]));capNew=[];capGone=[];capLinks=new Set(e.links||[]);capIdea=!!e.idea;capRef=refHas(e.ref)?Object.assign({},e.ref):{};capNatManual=!!(id||(pre&&pre.nat));if(!id&&pre&&pre.field){dirty.add('c_field');if(pre.notebook)dirty.add('c_notebook')}capNat=id||(pre&&pre.nat)?natOf(e):'';capTask=e.task?Object.assign({},e.task):{st:'todo',due:0,time:false};
 const opts=a=>a.map(x=>`<option>${esc(x)}</option>`).join('');
 openSheet(`<div class="hd"><h2>${id?'تعديل الفائدة':'فائدة جديدة'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${id||pre?'':`<button type="button" class="btn s w" style="width:100%;margin-bottom:10px" data-act="cam_open">📷 التقاط من كتاب (صورة صفحة)</button>`}
 <div class="trow"><button type="button" class="emobtn" id="c_iconbtn" data-act="c_icons" aria-label="اختر رمزاً">${icoH(e.icon)||'✨'}</button><input id="c_title" class="f" placeholder="العنوان (يُقترح تلقائياً إن تركته فارغاً)" value="${esc(e.title||'')}"><button type="button" class="ib" data-act="c_title" aria-label="اقترح عنواناً">${ic('spark')}</button></div>
 <div id="c_iconpick" class="iconpick" hidden></div>
 <div class="edwrap">${edTbHTML()}<div id="c_ed" class="f ed serif" contenteditable="true" dir="rtl" role="textbox" aria-multiline="true"></div></div><textarea id="c_text" class="f" hidden placeholder="اكتب الفائدة هنا…&#10;(سطر أخير يبدأ بـ — يُلتقط كمصدر، مثل: — الموافقات، ص 12)">${esc(e.text)}</textarea>
 <div class="natbar" id="c_natbar">${natBtns()}</div>
 ${S.aiOn&&!id?`<button type="button" class="btn ai w" style="width:100%;margin-top:8px" data-act="hc_open">✨ اكتب لي بطاقة على نمط هذا المجلد</button><div id="c_genp" class="hcp" hidden></div>`:''}
 <div id="c_task" class="tskbox" hidden>${tskFields(capTask)}</div>
 <div class="tash" id="c_tashw"><span>التشكيل</span><button type="button" data-act="c_tash" data-l="none">بلا تشكيل</button><button type="button" data-act="c_tash" data-l="partial">جزئي</button><button type="button" data-act="c_tash" data-l="full">كامل</button><button type="button" data-act="c_undo" id="c_undo" hidden title="تراجع">↶</button></div>
 <div class="srcbar" id="c_srcw"><span>المصادر</span><button type="button" data-act="src" data-t="quran">📖 آية</button><button type="button" data-act="src" data-t="hadith">📜 حديث</button><button type="button" data-act="src" data-t="turath">📚 التراث</button><button type="button" data-act="src" data-t="law">⚖️ قانون</button></div>
 <div id="srcpanel" class="srcpanel" hidden></div>
 <div id="c_sug" class="scroll" style="margin-top:8px"></div>
 ${S.aiOn?`<button class="btn ai w" data-act="c_ai" style="margin-top:4px">${ic('spark')} صنّف بالذكاء</button>`:''}
 <div class="two"><div><label class="l">المكتبة</label><select id="c_field" class="f">${SHELVES.map(d=>`<option ${e.field===d.n?'selected':''}>${esc(d.n)}</option>`).join('')}</select></div>
 <div><label class="l">الرف</label><select id="c_notebook" class="f">${nbOpts(e.field,e.notebook)}</select></div></div>
 <div class="two" id="c_dtw"><div id="c_degw"><label class="l">الدرجة</label><select id="c_degree" class="f">${DEGREES.map(d=>`<option ${e.degree===d?'selected':''} ${d==='فكرة | خاطرة'&&!MINE_DEG.includes(e.degree)?'hidden':''}>${d}</option>`).join('')}</select></div>
 <div><label class="l">النوع</label><select id="c_type" class="f">${TYPES.map(t=>`<option ${e.type===t?'selected':''}>${t}</option>`).join('')}</select></div></div>
 <label class="l">الدفتر الفرعي (اختياري، ويمكن تفريعه بعلامة «>» مثل: الحضانة > مسقطات الحضانة)</label><input id="c_topic" class="f" list="tl" value="${esc(e.topic)}"><datalist id="tl">${topics().map(t=>`<option value="${esc(t)}">`).join('')}</datalist>
 <details class="c" id="c_refw" ${e.source||e.author||e.volume||refHas(e.ref)?'open':''}><summary>التوثيق <span class="refty">· بحسب النوع</span></summary>
  <div id="c_ref">${refFieldsHTML(e.type,e.ref)}</div>
  <div id="c_refpv" class="refpv">${srcLine(e)?'— '+esc(srcLine(e)):''}</div>
  ${S.aiOn?`<button type="button" class="btn ai w" data-act="c_refai" style="margin-top:8px">${ic('spark')} فكّ التوثيق إلى الخانات</button>`:''}
  <details class="c refold"><summary>نص التوثيق (يُولَّد من الخانات، ويمكن تعديله)</summary>
  <label class="l" style="margin-top:0">المؤلف / القائل</label><input id="c_author" class="f" value="${esc(e.author)}">
  <label class="l">المصدر</label><input id="c_source" class="f" value="${esc(e.source)}">
  <label class="l">الجزء والصفحة / التفاصيل</label><input id="c_volume" class="f" value="${esc(e.volume)}"></details></details>
 <div style="margin:10px 0 4px"><label class="l">الموضوعات <small style="color:var(--muted)">(انقر لتختار، أو اكتب موضوعاً جديداً)</small></label><input type="hidden" id="c_subj" value="${esc(subjOf(e).join('؛'))}"><div id="c_subjc" class="subjc">${subjChipsHTML(e.field,e.notebook,subjOf(e))}</div><div class="row" id="c_subjnw" style="gap:6px;margin-top:6px${PREFS.subjOpen===false?';display:none':''}"><input id="c_subjn" class="f" placeholder="اكتب موضوعاً جديداً ثم ＋" style="flex:1"><button type="button" class="btn s" data-act="subj_add" aria-label="أضف موضوعاً">＋</button></div></div>
 <div class="two"><div></div>
 <div><label class="l">الشكل</label><select id="c_form" class="f"><option value="">—</option>${Object.entries(FORMS).map(([k,v])=>`<option value="${esc(k)}" ${e.form===k?'selected':''}>${v[0]} ${esc(k)}</option>`).join('')}</select></div></div>
 <label class="l">وسوم أخرى (تفصل بينها فاصلة)</label><input id="c_tags" class="f" value="${esc(e.tags)}">
 <label class="l">الصور والفيديو</label><div class="mtools"><button type="button" data-act="m_img">${ic('img')}صورة</button><button type="button" data-act="m_vid">${ic('vid')}فيديو</button><button type="button" data-act="m_yt">${ic('yt')}يوتيوب</button></div>
 <input type="file" id="m_imgf" accept="image/*" multiple hidden><input type="file" id="m_vidf" accept="video/*" hidden>
 <div id="c_media" class="mgrid"></div>
 <div id="c_rel"></div>
 <div class="row" style="margin-top:18px"><button class="btn" style="flex:1" data-act="c_save">حفظ</button>${S.aiOn&&!(e.lab&&e.lab.no)?`<button class="btn ai" id="c_savelab" style="flex:1.3" data-act="c_save_lab" hidden>🧪 احفظ واختبرها</button>`:''}${id?`<button class="btn d" data-act="c_del" data-id="${id}">${ic('trash')}</button>`:''}</div>`);
 $('#sheet').onchange=ev=>{const t=ev.target;if(!t.id||!t.id.startsWith('c_'))return;dirty.add(t.id);
  if(t.id==='c_field'){if(t.value===VAULT_LIB&&!VAULT.open){}$('#c_notebook').innerHTML=nbOpts(t.value,'');dirty.delete('c_notebook')}
  if(t.id==='c_type'){const cur=Object.assign(capRef||{},readRef());$('#c_ref').innerHTML=refFieldsHTML(t.value,cur);refSync()}
  if(t.id==='c_notebook'&&t.value==='__new'){const nm=(prompt('اسم الرف الجديد')||'').trim();if(nm){setNb(nm)}else t.value=''}if(t.id==='c_field'||t.id==='c_notebook')subjChipsRe()};$('#c_ref').oninput=ev=>{if(ev.target.classList.contains('rf')){capRef=Object.assign(capRef||{},{[ev.target.dataset.k]:ev.target.value.trim()});refSync()}};['c_author','c_source','c_volume'].forEach(id=>{const el=$('#'+id);el.addEventListener('input',()=>{const pv=$('#c_refpv');if(pv)pv.textContent=srcLine({author:$('#c_author').value,source:$('#c_source').value,volume:$('#c_volume').value})?'— '+srcLine({author:$('#c_author').value,source:$('#c_source').value,volume:$('#c_volume').value}):''})});const ta=$('#c_text');ta.oninput=debounce(()=>capSuggest(),350);edMount();capSuggest();natApply();renderCapMedia();$('#m_imgf').onchange=ev=>{upMedia([...ev.target.files],'img');ev.target.value=''};$('#m_vidf').onchange=ev=>{upMedia([...ev.target.files],'vid');ev.target.value=''};if(!id)setTimeout(()=>ta.focus(),300)
}
function natBtns(){return Object.entries(NAT).map(([k,v])=>`<button type="button" data-act="c_nat" data-k="${k}" class="${capNat===k?'on':''}" title="${v[2]}">${v[0]} ${v[1]}</button>`).join('')+(capNat&&!capNatManual?'<small>مقترح</small>':'')}
function tskFields(t){t=t||{};const d=t.due?new Date(t.due):null,pad=n=>String(n).padStart(2,'0');
 return `<div class="two"><div><label class="l" style="margin-top:0">الموعد (اختياري)</label><input type="date" id="c_tdate" class="f" value="${d?d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()):''}"></div><div><label class="l" style="margin-top:0">الساعة</label><input type="time" id="c_ttime" class="f" value="${d&&t.time?pad(d.getHours())+':'+pad(d.getMinutes()):''}"></div></div>
 <label class="l">الحالة</label><div class="natbar c_tst" style="margin-top:0">${Object.entries(TSK_ST).map(([k,v])=>`<button type="button" data-act="c_tst" data-k="${k}" class="${(t.st||'todo')===k?'on':''}">${v[0]} ${v[1]}</button>`).join('')}</div>
 <label class="rel" style="align-items:center"><input type="checkbox" id="c_tcal" ${t.cal?'checked disabled':''} style="margin:0"><span>📅 ${t.cal?'في تقويمك':'أضفها إلى تقويمي بتنبيه'}</span></label>`}
function natApply(){const n=capNat||'fw',bar=$('#c_natbar');if(bar)bar.innerHTML=natBtns();
 const hide=(id,h)=>{const el=$('#'+id);if(el)el.hidden=h};hide('c_task',n!=='task');hide('c_degw',n!=='fw');hide('c_dtw',n==='task');hide('c_refw',n==='task');hide('c_srcw',n==='task');hide('c_tashw',n==='task');hide('c_savelab',n!=='idea');
 const h=$('#sheet .hd h2');if(h&&!editId)h.textContent=n==='fw'?'فائدة جديدة':NAT[n][1]+' جديدة';
 if(!editId&&n==='task'&&!dirty.has('c_field')){$('#c_field').value='صندوق الأفكار';$('#c_notebook').innerHTML=nbOpts('صندوق الأفكار','');if(!dirty.has('c_notebook'))setNb(TASK_NB)}
 const ta=$('#c_text');if(ta&&!editId)ta.placeholder=n==='task'?'ما المهمة؟ مثل: أرسل مذكرة الرد إلى المحامي':n==='idea'?'اكتب فكرتك…':n==='kh'?'اكتب خاطرتك…':'اكتب الفائدة هنا…\n(سطر أخير يبدأ بـ — يُلتقط كمصدر، مثل: — الموافقات، ص 12)';const ed=$('#c_ed');if(ed&&ta)ed.dataset.ph=ta.placeholder}
function readTask(){const t=Object.assign({},capTask||{});const dv=($('#c_tdate')||{}).value,tv=($('#c_ttime')||{}).value;
 if(dv){const [y,m,d]=dv.split('-').map(Number);const dt=new Date(y,m-1,d,9,0,0,0);if(tv){const [hh,mm]=tv.split(':').map(Number);dt.setHours(hh,mm)}t.due=dt.getTime();t.time=!!tv}else{t.due=0;t.time=false}
 t.st=t.st||'todo';if(t.st==='done'&&!t.doneAt)t.doneAt=Date.now();if(t.st!=='done')delete t.doneAt;return t}
async function tskCal(i){const to=await calTo();if(!to)throw new Error('اربط تقويم Google من الإعدادات أولاً');const t=i.task;if(!t||!t.due)throw new Error('حدّد موعداً للمهمة أولاً');
 const r=await calApi('add',{target:to,event:{title:'✅ '+(i.title||autoTitle(i.text))+' — معين المعرفة',start:t.due,allDay:!t.time,dur:30,alarms:t.time?[60,10]:[600],notes:bodyNoTitle(i).slice(0,600)+'\n\nمن «معين المعرفة»'}});t.cal=r.id||true;save();return r}
function nbOpts(sh,cur){
 const list=[...new Set([...(shelf(sh).nb||[]),...S.items.filter(i=>i.field===sh).map(i=>i.notebook).filter(Boolean)])].filter(n=>!(sh===VAULT_LIB&&!VAULT.open&&VAULT_SH.includes(n)));
 if(cur&&!list.includes(cur))list.push(cur);
 return `<option value="">— بلا رف —</option>`+list.map(n=>`<option ${n===cur?'selected':''}>${esc(n)}</option>`).join('')+`<option value="__new">＋ رف جديد…</option>`}
function setNb(nm){const el=$('#c_notebook');if(!el)return;if(![...el.options].some(o=>o.value===nm)){const o=document.createElement('option');o.textContent=nm;o.value=nm;el.insertBefore(o,el.lastElementChild)}el.value=nm}
function debounce(f,ms){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>f(...a),ms)}}
let curSug=null,dirty=new Set();
function capSuggest(){
 const text=$('#c_text')?$('#c_text').value:'';const s=curSug=suggest(text,editId);
 if(!editId){[['field','c_field'],['type','c_type'],['degree','c_degree'],['source','c_source'],['volume','c_volume']].forEach(([k,id])=>{if(s[k]&&!dirty.has(id)&&$('#'+id)){const el=$('#'+id);if(el.tagName!=='SELECT'||[...el.options].some(o=>o.text===s[k])){const ch=el.value!==s[k];el.value=s[k];if(id==='c_field'&&ch&&!dirty.has('c_notebook'))$('#c_notebook').innerHTML=nbOpts(s[k],'')}}});
  if(s.notebook&&!dirty.has('c_notebook')&&$('#c_field').value===s.field)setNb(s.notebook)}
if(!capNatManual){const g=text.trim().length>3?natGuess(text,{degree:s.degree==='فكرة | خاطرة'?'':s.degree,source:s.source}):'';if(g!==capNat){capNat=g;natApply()}}
 const chips=[];
 if(s.field)chips.push(`<span class="chip sug" data-act="c_apply" data-k="field" data-v="${esc(s.field)}">${esc(s.field)}</span>`);
 if(s.notebook)chips.push(`<span class="chip sug" data-act="c_apply" data-k="notebook" data-v="${esc(s.notebook)}">الرف: ${esc(s.notebook)}</span>`);
 if(s.type)chips.push(`<span class="chip sug" data-act="c_apply" data-k="type" data-v="${esc(s.type)}">نوع: ${esc(s.type)}</span>`);
 if(s.degree&&text.trim().length>10&&(capNat||'fw')==='fw'&&s.degree!=='فكرة | خاطرة')chips.push(`<span class="chip sug" data-act="c_apply" data-k="degree" data-v="${esc(s.degree)}">${esc(s.degree)}</span>`);
 if(s.topic)chips.push(`<span class="chip sug" data-act="c_apply" data-k="topic" data-v="${esc(s.topic)}">دفتر فرعي: ${esc(s.topic)}</span>`);
 if(s.source)chips.push(`<span class="chip sug" data-act="c_apply" data-k="source" data-v="${esc(s.source)}">مصدر: ${esc(s.source)}</span>`);
 s.tags.forEach(t=>chips.push(`<span class="chip sug" data-act="c_apply" data-k="tag" data-v="${esc(t)}">#${esc(t)}</span>`));
 $('#c_sug').innerHTML=chips.join('');
 const rel=s.related;$('#c_rel').innerHTML=rel.length?`<label class="l">فوائد قريبة — اربطها بهذه الفائدة</label>`+rel.map(i=>`<label class="rel"><input type="checkbox" data-act="c_link" data-id="${i.id}" ${capLinks.has(i.id)?'checked':''}><span>${esc(i.text.slice(0,130))}${i.text.length>130?'…':''}</span></label>`).join(''):'';
}
function applySug(k,v){
 const set=(id,val)=>{const el=$('#'+id);if(el){el.value=val;dirty.add(id)}};
 if(k==='tag'){const t=$('#c_tags');const a=t.value.split(/[,،]/).map(s=>s.trim()).filter(Boolean);if(!a.includes(v))a.push(v);t.value=a.join('، ');return}
 if(k==='notebook'){setNb(v);dirty.add('c_notebook');return}
 if(k==='field'){set('c_field',v);$('#c_notebook').innerHTML=nbOpts(v,'');return}
 const map={type:'c_type',degree:'c_degree',topic:'c_topic',source:'c_source'};set(map[k],v)}
function saveCapture(lab){
 let text=$('#c_text').value.trim();const nat=capNat||'fw';if(!text){toast(nat==='task'?'اكتب المهمة أولاً':'اكتب النص أولاً');return}
 if($('#c_source').value.trim()||$('#c_volume').value.trim()){const t2=text.replace(/\n\s*[—–-]{1,2}\s*[^\n]+$/,'').trim();if(t2)text=t2}
 const nbv=$('#c_notebook').value;const ttlTyped=!!$('#c_title').value.trim();const ttl=$('#c_title').value.trim()||autoTitle(text);const d={title:ttl,text,field:$('#c_field').value,notebook:nbv==='__new'?'':nbv,degree:$('#c_degree').value,topic:$('#c_topic').value.trim(),type:$('#c_type').value,author:$('#c_author').value.trim(),source:$('#c_source').value.trim(),volume:$('#c_volume').value.trim(),tags:$('#c_tags').value.trim(),subj:subjNorm($('#c_subj')?$('#c_subj').value:''),form:($('#c_form')||{}).value||'',ref:(()=>{const r=readRef();return refHas(r)?r:null})(),src_state:'',idea:nat==='idea',nat,links:[...capLinks],media:withYT(capMedia,text)};if(nat!=='fw')d.degree='فكرة | خاطرة';else if(MINE_DEG.includes(d.degree))d.degree='تأليفي';if(nat==='task'){d.task=readTask();d.type='أخرى'}const wantCal=nat==='task'&&$('#c_tcal')&&$('#c_tcal').checked&&!$('#c_tcal').disabled;d.icon=capIconManual&&capIcon?capIcon:suggestIcon(d);
 if(capUp>0){toast('انتظر حتى يكتمل الرفع');return}
 capNew=[];if(capGone.length&&sb){sb.storage.from('media').remove(capGone);capGone=[]}
 vocabAdd(d.field,d.notebook,subjOf(d));let savedId=editId;if(editId)Object.assign(S.items.find(i=>i.id===editId),d);else{const nw=fix(d);S.items.push(nw);savedId=nw.id}
 if(!ttlTyped&&S.aiOn&&savedId)setTimeout(()=>ttlOne(savedId),400);
 // روابط ثنائية الاتجاه
 const me=editId||S.items[S.items.length-1].id;
 d.links.forEach(id=>{const o=S.items.find(i=>i.id===id);if(o&&!o.links.includes(me))o.links.push(me)});
 save();closeSheet();const nm=nat==='fw'?'الفائدة':NAT[nat][1];toast(editId?'حُدّثت '+nm:'حُفظت '+nm+' ✓');if(S.tab==='home'||S.tab==='lib'||S.tab==='inbox')render();else{S.tab='lib';render()}
 const sv=S.items.find(x=>x.id===savedId);
 if(wantCal&&sv)tskCal(sv).then(()=>toast('أُضيفت إلى تقويمك ✓')).catch(e=>toast('تعذّر التقويم: '+e.message));
 if(lab&&sv){toast('🧪 تُقيَّم الفكرة بمعاييرك…');labRun(savedId)}
}
function itPubRow(i){if(isVault(i))return '';const L=pwOfItem(i.id),cur=pwCur(),arcs=S.items.filter(x=>x.source_app==='pubw'&&(x.links||[]).includes(i.id)),src=i.source_app==='pubw'&&S.items.find(x=>(i.links||[]).includes(x.id));
 const chips=[...L.filter(x=>x.w===cur&&x.s.st!=='done').map(x=>`<button class="pubchip" data-act="${x.s.tx?'pw_slot':'pw_open'}" data-d="${x.s.d}">📣 في منشورات الأسبوع · ${PW_DAYS[x.s.d]} · ${(PW_ST[x.s.st]||PW_ST.draft)[1]}</button>`),
  ...arcs.map(a=>`<button class="pubchip" data-act="open" data-id="${a.id}">🗂 نُشر منها · ${esc(a.title.split('· ').pop())}</button>`),
  ...(src?[`<button class="pubchip" data-act="open" data-id="${src.id}">📚 الفائدة الأصل: ${esc((src.title||autoTitle(src.text)).slice(0,40))}</button>`]:[])];
 return chips.length?`<div class="pubrow">${chips.join('')}</div>`:''}
function itNatRow(i){const n=natOf(i);
 let h=`<div class="natbar it">${Object.entries(NAT).map(([k,v])=>`<button type="button" data-act="i_nat" data-id="${i.id}" data-k="${k}" class="${n===k?'on':''}" title="${v[2]}">${v[0]} ${v[1]}</button>`).join('')}</div>`;
 if(n==='kh'&&!isVault(i))h+=`<button class="btn g w" style="margin:-2px 0 10px" data-act="i_nat" data-id="${i.id}" data-k="idea">💡 رقِّها إلى فكرة${S.aiOn?' واختبرها':''}</button>`;
 if(n==='task'){const t=i.task||{st:'todo'};h+=`<div class="card tskbox"><div class="row" style="justify-content:space-between;align-items:center"><b>✅ ${(TSK_ST[t.st]||TSK_ST.todo)[1]}</b><small class="${tskLate(i)?'late':''}">${t.st==='done'&&t.doneAt?'أُنجزت '+nf({day:'numeric',month:'long'}).format(new Date(t.doneAt)):tskWhen(i)}</small></div>
 <div class="natbar" style="margin:8px 0 0">${Object.entries(TSK_ST).map(([k,v])=>`<button data-act="tsk_st" data-id="${i.id}" data-k="${k}" class="${(t.st||'todo')===k?'on':''}">${v[0]} ${v[1]}</button>`).join('')}${t.due&&!t.cal?`<button data-act="tsk_cal" data-id="${i.id}">📅 إلى التقويم</button>`:t.cal?'<button disabled>📅 في تقويمك</button>':''}</div></div>`}
 return h}
function sheetItem(id){
 const i=S.items.find(x=>x.id===id);if(!i)return;
 const rel=(i.links||[]).map(l=>S.items.find(x=>x.id===l)).filter(Boolean);
 openSheet(`<div class="hd"><h2>${libE(i.field)} ${esc(i.field)}${i.notebook?' › '+shelfE(i.notebook)+' '+esc(i.notebook):''} <span style="color:var(--muted);font-weight:400;font-size:14px">· ${esc(i.type)}</span></h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="itop"><button data-act="i_edit" data-id="${id}">${ic('edit')}تعديل</button><button data-act="i_copy" data-id="${id}">${ic('copy')}نسخ</button><button data-act="i_fav" data-id="${id}" class="${i.fav?'on':''}">${ic('star')}${i.fav?'مفضّلة':'مفضلة'}</button><button data-act="i_card" data-id="${id}">${ic('img')}بطاقة</button>${isVault(i)?'':`<button data-act="mv_item" data-id="${id}">${ic('fold')}نقل</button>`}</div>
 ${itNatRow(i)}
 ${itPubRow(i)}
 ${isBio(i)?bioView(i):`<div class="card">${i.title?`<div class="vttl"><span class="emo">${icoH(i.icon)}</span><span>${esc(i.title)}</span></div>`:''}<div class="serif" style="font-size:24px;line-height:2.05">${mdView(bodyNoTitle(i).replace(YTRE,'').trim(),i.id)}</div></div>${mView(i.media)}`}
 ${(()=>{const kv=[['التوثيق',srcLine(i)],['الدرجة',natOf(i)==='fw'?i.degree:''],['الموضوع',i.topic],['الوسوم',i.tags]].filter(x=>x[1]);return kv.length?`<div class="card" style="padding:6px 16px">${kv.map(x=>`<div class="kv"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}</div>`:''})()}
 ${natOf(i)==='task'?'':stageRow(i)}
 ${natOf(i)==='task'?'':srcSection(i)}
 ${rel.length?`<div class="sec"><span>فوائد مرتبطة</span></div>${rel.map(r=>`<div class="rel" data-act="open" data-id="${r.id}"><span>${esc(r.text.slice(0,140))}${r.text.length>140?'…':''}</span></div>`).join('')}`:''}
 ${isQuick(i)?`<button class="btn w" style="margin-top:12px" data-act="qn_arch" data-id="${id}">${ic('spark')} أرشفة ونقل${QSUG[id]?' ← '+esc(QSUG[id].field):''}</button>`:''}
 ${fuOpen(i)?`<div class="fubox" style="margin-top:12px" data-act="i_fu" data-id="${id}">🔔 متابعة: <b>${fuLabel(i)}</b>${i.fu.next?' · '+esc(i.fu.next):''}</div>`:''}
 ${natOf(i)==='task'?'':`<div class="two" style="margin-top:12px"><button class="btn ${i.field==='صندوق الأفكار'?'s':'g'}" data-act="i_fu" data-id="${id}">🔔 ${fuOpen(i)?'إدارة المتابعة':'تابع هذه الفكرة'}</button><button class="btn g" data-act="i_remind" data-id="${id}">⏰ ذكّرني</button></div>`}
 ${!isVault(i)&&S.aiOn&&(natOf(i)==='idea'||(i.lab&&i.lab.no))?`<button class="btn ${i.lab&&i.lab.no?'g':'ai'} w" style="margin-top:12px" data-act="${i.lab&&i.lab.ev?'lab_open':'lab_go'}" data-id="${id}">🧪 ${i.lab&&i.lab.no?'الفكرة #'+i.lab.no+' في المختبر · '+(LAB_ST[i.lab.st]||LAB_ST.new)[1]:'إلى المختبر'}</button>`:''}
 ${cloud&&user&&!isVault(i)?`<button class="btn g w" style="margin-top:12px" data-act="as_item" data-id="${id}">➕ إضافة رمز</button>`:''}
 ${S.aiOn&&!isVault(i)&&natOf(i)!=='task'?`<button class="btn g w" style="margin-top:12px" data-act="i_pw" data-id="${id}">✍️ إلى منشورات الأسبوع</button>`:''}
 ${cloud&&user&&natOf(i)!=='task'?`<button class="btn s w" style="margin-top:12px" data-act="i_pub" data-id="${id}">${ic('share')} نشر على المنصات</button>`:''}${GX_ON&&cloud&&user&&!isVault(i)&&natOf(i)!=='task'?`<button class="btn g w" style="margin-top:12px" data-act="i_gen" data-id="${id}">🎨 صورة بالذكاء (Nano Banana)</button>`:''}
 ${S.aiOn&&isBio(i)?`<button class="btn ai w" style="margin-top:12px" data-act="bio_ai" data-id="${id}">${ic('spark')} ${i.bio?'أعد تنظيم الترجمة بالذكاء':'نظّم الترجمة في محاور بالذكاء'}</button>`:''}
 ${S.aiOn?`<button class="btn ai w" style="margin-top:12px" data-act="i_connect" data-id="${id}">${ic('link')} اقترح روابط بالذكاء</button>`:''}
 ${cmdBox(i)}`);hydrate($('#sheet'))
}

/* ---------- طيّ المكتبات والرفوف ---------- */
function mapSt(){try{const o=JSON.parse(localStorage.getItem('mapst2')||'null');if(o&&o.o&&o.L)return o}catch(e){}return {o:[],L:[]}}
function mapSave(o){try{localStorage.setItem('mapst2',JSON.stringify(o))}catch(e){}}
/* ---------- العنوان والتشكيل ---------- */
let capIcon='',capIconManual=false,tashUndo=null;
const stripTash=t=>String(t||'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'');
const nrm=t=>stripTash(t).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]/gu,'');
function bodyNoTitle(i){const t=String(i.text||'');if(!i.title)return t;const lines=t.split('\n');const k=lines.findIndex(x=>x.trim());if(k>=0&&nrm(lines[k])&&(nrm(lines[k])===nrm(i.title)||nrm(lines[k]).startsWith(nrm(i.title).replace(/…$/,''))&&nrm(lines[k]).length-nrm(i.title).length<4)){return lines.slice(k+1).join('\n').trim()||t}return t}

/* ---------- المصادر الأصيلة ---------- */
const LAWS=[
 {n:'قانون الأحوال الشخصية',d:'مرسوم بقانون اتحادي رقم (41) لسنة 2024',id:2770},
 {n:'قانون الأحوال الشخصية المدني',d:'مرسوم بقانون اتحادي رقم (41) لسنة 2022',id:1586},
 {n:'اللائحة التنفيذية للأحوال الشخصية المدني',d:'قرار مجلس الوزراء رقم (122) لسنة 2023',id:2301},
 {n:'قانون الأحوال الشخصية (السابق)',d:'قانون اتحادي رقم (28) لسنة 2005',id:1033},
 {n:'قانون الإجراءات المدنية',d:'مرسوم بقانون اتحادي رقم (42) لسنة 2022',id:1602},
 {n:'قانون الإثبات في المعاملات المدنية والتجارية',d:'مرسوم بقانون اتحادي رقم (35) لسنة 2022',id:1612},
 {n:'قانون المعاملات المدنية',d:'مرسوم بقانون اتحادي رقم (25) لسنة 2025',id:4011},
 {n:'قانون المعاملات التجارية',d:'مرسوم بقانون اتحادي رقم (50) لسنة 2022',id:1610},
 {n:'قانون الإجراءات الجزائية',d:'مرسوم بقانون اتحادي رقم (38) لسنة 2022',id:1609},
 {n:'قانون السلطة القضائية الاتحادية',d:'مرسوم بقانون اتحادي رقم (32) لسنة 2022',id:1570},
 {n:'تنظيم مهنتي المحاماة والاستشارات القانونية',d:'مرسوم بقانون اتحادي رقم (34) لسنة 2022',id:1566},
 {n:'الحماية من العنف الأسري',d:'مرسوم بقانون اتحادي',id:2580}];
const lawUrl=id=>`https://uaelegislation.gov.ae/ar/legislations/${id}`;
let srcT='',srcSel=null,srcItems=[];
async function srcFetch(t,params){const {data}=await sb.auth.getSession();const tk=data.session&&data.session.access_token;
 const r=await fetch('/api/src?t='+t+'&'+new URLSearchParams(params),{headers:{Authorization:'Bearer '+tk}});const j=await r.json();if(!r.ok)throw new Error(j.error||'خطأ');return j.items||[]}
function srcOpen(t){const ta=$('#c_text'),ed=$('#c_ed');const er=ed&&(edSel(ed)||edRng);srcSel=er?{r:er.cloneRange()}:{a:ta.value.length,b:ta.value.length};const sel=er&&!er.collapsed;
 const q=sel?er.toString().replace(/[﴿﴾«»"]/g,'').trim():'';srcT=t;srcItems=[];const el=$('#srcpanel');el.hidden=false;
 const H={quran:['📖 القرآن الكريم','اكتب كلمات من الآية، أو رقمها مثل 2:255'],hadith:['📜 الموسوعة الحديثية (الدرر السنية)','اكتب طرفاً من متن الحديث'],turath:['📚 كتب التراث (الشاملة عبر «تراث»)','اكتب عبارة أو مسألة'],law:['⚖️ التشريعات الإماراتية','اختر القانون واكتب رقم المادة']}[t];
 if(t==='law'){el.innerHTML=`<div class="sph"><b>${H[0]}</b><button type="button" class="ib" data-act="src_x">${ic('x')}</button></div>
  <select id="lawsel" class="f">${LAWS.map((l,i)=>`<option value="${i}">${esc(l.n)} — ${esc(l.d)}</option>`).join('')}</select>
  <div class="trow" style="margin-top:8px"><input id="lawart" class="f" inputmode="numeric" placeholder="رقم المادة (اختياري)"><button type="button" class="btn" data-act="law_ins">إدراج المرجع</button></div>
  <div class="spnote">يُكتب المرجع مع رابطه في البوابة الرسمية للتشريعات. نص المادة نفسه تنسخه من البوابة، لأنها لا تتيح جلبه آلياً. <a href="#" data-act="law_open">افتح القانون في البوابة ↗</a></div>`;return}
 el.innerHTML=`<div class="sph"><b>${H[0]}</b><button type="button" class="ib" data-act="src_x">${ic('x')}</button></div>
 <div class="trow"><input id="srcq" class="f" placeholder="${H[1]}" value="${esc(q)}"><button type="button" class="btn" data-act="src_go">بحث</button></div>
 ${t==='quran'?`<button type="button" class="spauto" data-act="q_auto">ضبط كل الآيات المكتوبة بين ﴿ ﴾ تلقائياً</button>`:''}
 <div id="srcres" class="srcres"></div>`;
 const inp=$('#srcq');inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();A.src_go()}};if(q)A.src_go();else setTimeout(()=>inp.focus(),100)}
function srcInsert(str,fill){const ta=$('#c_text'),ed=$('#c_ed');
 if(ed&&srcSel&&srcSel.r){const r=srcSel.r;ed.focus();const sl=getSelection();sl.removeAllRanges();sl.addRange(r);const prev=r.startContainer.nodeType===3?r.startContainer.data.slice(0,r.startOffset):'';document.execCommand('insertText',false,(prev&&!/\s$/.test(prev)?' ':'')+str);srcSel={r:getSelection().getRangeAt(0).cloneRange()}}
 else{const a=ta.value.length;const before=ta.value;const pre=before&&!/\s$/.test(before)?' ':'';ta.value=before+pre+str;srcSel=null}
 if(fill){Object.entries(fill).forEach(([id,v])=>{const el=$('#'+id);if(el&&v&&!el.value.trim()){el.value=v;dirty.add(id)}});const d=$('#sheet details.c');if(d&&(fill.c_source||fill.c_author))d.open=true}
 toast('أُدرج من المصدر ✓')}
const qRef=it=>`﴿${it.text.replace(/^\uFEFF/,'').trim()}﴾ [${it.surah}: ${it.ayah}]`;
const hRef=h=>`«${h.text}»\n[الراوي: ${h.rawi||'—'} | المحدث: ${h.muhaddith||'—'} | المصدر: ${h.source||'—'}${h.page?'، '+h.page:''} | الحكم: ${h.grade||'—'}]`;
const gradeCls=g=>/صحيح|حسن|ثابت|جيد/.test(g)&&!/ضعيف|منكر|موضوع|باطل|لا يصح|لا أصل|خطأ/.test(g)?"ok":/ضعيف|منكر|موضوع|باطل|لا يصح|لا أصل|كذب|خطأ|شاذ/.test(g)?'bad':'mid';
function srcRender(){const el=$('#srcres');if(!el)return;if(!srcItems.length){el.innerHTML='<div class="spnote">لا نتائج. جرّب كلمات أخرى أو أقل.</div>';return}
 el.innerHTML=srcItems.map((it,i)=>srcT==='quran'?`<div class="sr" data-act="src_pick" data-i="${i}"><div class="sq">${esc(it.text)}</div><div class="sm">${esc(it.surah)} · الآية ${it.ayah}</div></div>`
  :srcT==='hadith'?`<div class="sr" data-act="src_pick" data-i="${i}"><div class="sh">${esc(it.text)}</div><div class="sm"><span class="gr ${gradeCls(it.grade)}">${esc(it.grade||'بلا حكم')}</span> ${esc(it.muhaddith)} · ${esc(it.source)}${it.page?' · '+esc(it.page):''}${it.rawi?' · الراوي: '+esc(it.rawi):''}</div></div>`
  :`<div class="sr" data-act="src_pick" data-i="${i}"><div class="sm"><b>${esc(it.book)}</b> — ${esc(it.author)}${it.vol?' · ج'+esc(it.vol):''}${it.page?' ص'+esc(it.page):''}</div><div class="sh">${esc(it.snip||it.text.slice(0,300))}</div></div>`).join('')}
const simW=(a,b)=>{const A=new Set(nrm2(a).split(' ')),B=new Set(nrm2(b).split(' '));let n=0;A.forEach(x=>B.has(x)&&n++);return n/Math.max(1,Math.min(A.size,B.size))};
const nrm2=t=>stripTash(t).replace(/[ٱأإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A\s]/g,' ').replace(/\s+/g,' ').trim();
/* ---------- media ---------- */
let capMedia=[],capNew=[],capGone=[],capUp=0;
const SURL={};
const ytId=u=>{const m=String(u||'').match(/(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return m?m[1]:null};
const YTRE=/https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?[^\s]*v=|shorts\/|embed\/|live\/)|youtu\.be\/)[A-Za-z0-9_-]{11}[^\s]*/g;
function withYT(ms,text){const out=[...ms];(String(text).match(YTRE)||[]).forEach(u=>{const y=ytId(u);if(y&&!out.some(m=>m.y===y))out.push({k:'yt',y})});return out}
function linkify(t){return esc(t).replace(/https?:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener" class="lnk">${u.length>48?u.slice(0,46)+'…':u}</a>`)}
async function signed(paths){paths=paths.filter(Boolean);const need=[...new Set(paths.filter(p=>!SURL[p]||SURL[p].exp<Date.now()))];
 if(need.length&&sb){try{const {data}=await sb.storage.from('media').createSignedUrls(need,3600);(data||[]).forEach(d=>{if(d&&d.signedUrl)SURL[d.path]={u:d.signedUrl,exp:Date.now()+3300e3}})}catch(e){}}}
async function hydrate(root){if(!root||!sb)return;const els=[...root.querySelectorAll('[data-sp]')];if(!els.length)return;await signed(els.map(e=>e.dataset.sp));
 els.forEach(e=>{const s=SURL[e.dataset.sp];if(s){e.src=s.u;e.dataset.p=e.dataset.sp;e.removeAttribute('data-sp')}})}
function mThumb(m,i,edit){const rm=edit?`<button type="button" class="mrm" data-act="m_rm" data-i="${i}" aria-label="حذف">${ic('x')}</button>`:'';
 if(m.k==='yt')return `<div class="mth yt-t"><img src="https://i.ytimg.com/vi/${m.y}/mqdefault.jpg" alt="" loading="lazy"><span class="pl">${ic('play')}</span>${rm}</div>`;
 if(m.k==='aud')return `<div class="mth a-t"><span style="font-size:26px">🎙️</span>${rm}</div>`;
 if(m.k==='vid')return `<div class="mth v-t"><video data-sp="${esc(m.p)}" muted playsinline preload="metadata"></video><span class="pl">${ic('play')}</span>${rm}</div>`;
 return `<div class="mth"><img data-sp="${esc(m.p)}" alt="" loading="lazy">${rm}</div>`}
function mStrip(ms){if(!ms||!ms.length)return'';const a=ms.slice(0,3);return `<div class="mstrip">${a.map((m,i)=>mThumb(m,i,false)).join('')}${ms.length>3?`<div class="mth more">+${ms.length-3}</div>`:''}</div>`}
function mView(ms){if(!ms||!ms.length)return'';return `<div class="mview">${ms.map(m=>m.k==='yt'?`<div class="ytbox" data-act="m_ytplay" data-y="${m.y}"><img src="https://i.ytimg.com/vi/${m.y}/hqdefault.jpg" alt="" loading="lazy"><span class="ytbtn">${ic('play')}</span><span class="ytlbl">YouTube</span></div>`:m.k==='vid'?`<video class="mvid" controls playsinline preload="metadata" data-sp="${esc(m.p)}"></video>`:m.k==='aud'?`<div class="maud">🎙️ <audio controls preload="metadata" data-sp="${esc(m.p)}"></audio>${m.d?`<span>${fmtDur(m.d)}</span>`:''}</div>`:`<img class="mimg" data-sp="${esc(m.p)}" data-act="m_zoom" alt="">`).join('')}</div>`}
/* ---------- تراجم الأعلام: بطاقة الشخصية ---------- */
const BIO_NB='تراجم الأعلام والشخصيات';
const isBio=i=>!!i&&(i.notebook===BIO_NB||!!(i.bio&&i.bio.name));
function autoBio(i){
 const title=String(i.title||'').trim(),lat=(title.match(/[A-Za-z][A-Za-z.\-' ]{2,}/)||[''])[0].trim();
 const name=title.replace(lat,'').replace(/[\s\-–—(]+$/,'').replace(/^[\s\-–—]+/,'').trim()||title;
 let body=bodyNoTitle(i).replace(YTRE,'').trim();const lines=body.split('\n').map(x=>x.replace(/^[-•]\s*/,'').trim());
 let role='';if(lines[0]&&lines[0].length<70&&!/[.،:]$/.test(lines[0])&&lines[0]!==title){role=lines.shift()}
 const secs=[];let cur={t:'نبذة',e:'✨',p:[],l:[]};
 const flush=()=>{if(cur.p.length||cur.l.length)secs.push({t:cur.t,e:cur.e,p:cur.p.join('\n'),l:cur.l.length?cur.l:undefined})};
 lines.forEach(x=>{if(!x||/^[⸻—_-]{1,}$/.test(x))return;
  if(x.length<60&&/[:：]$/.test(x)){flush();cur={t:x.replace(/[:：]$/,'').replace(/^(أولاً|ثانياً|ثالثاً|رابعاً|خامساً|سادساً)\s*[:：]?\s*/,''),e:'📌',p:[],l:[]};return}
  if(/^(\d+[.\-)]|[١-٩][.\-)])\s*/.test(x)){cur.l.push(x.replace(/^(\d+|[١-٩])[.\-)]\s*/,''));return}
  cur.p.push(x)});flush();
 const ys=[...body.matchAll(/\b(1[0-9]\d\d|20[0-2]\d)\b/g)].map(m=>+m[1]);
 return {name,latin:lat,role,life:null,facts:[],sections:secs.map(x=>{if(!x.p)delete x.p;return x}),works:[],auto:true,_y:ys}}
const bioOf=i=>i.bio&&i.bio.name?i.bio:autoBio(i);
function bioYears(b){const l=b.life;if(!l||(!l[0]&&!l[1]))return '';const a=l[0]||'؟',z=l[1]||'';return z?`${a} — ${z}${l[0]?` · ${z-l[0]} عامًا`:''}`:`مواليد ${a}`}
function bioCard(i,term,sel){const b=bioOf(i),p0=(i.media||[]).find(m=>m.k==='img'),y=bioYears(b);
 return `<div class="card it bio-it ${sel?'sel':''}" style="--bc:${dcol(i.field)}" data-act="open" data-id="${i.id}">
 ${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}
 <div class="bio-av">${p0?`<img data-sp="${esc(p0.p)}" alt="" loading="lazy">`:`<span>${esc((b.name||'؟').trim().charAt(0))}</span>`}</div>
 <div class="bio-itx"><div class="ttl" style="margin:0">${hl(b.name||i.title,term)}</div>${b.latin?`<div class="bio-lt">${esc(b.latin)}</div>`:''}${b.role?`<div class="tx" style="-webkit-line-clamp:2;margin-top:2px">${esc(b.role)}</div>`:''}
 <div class="m">${y?`<span class="bd">⏳ ${esc(y)}</span>`:''}${i.topic?`<span class="bd">${esc(i.topic)}</span>`:''}${i.fav?'<span style="color:var(--accent)">★</span>':''}</div></div></div>`}
function bioSec(x,k){let h=`<section class="bio-sec" id="bs${k}"><h3><span class="be">${esc(x.e||'📌')}</span><span>${esc(x.t||'')}</span></h3>`;
 if(x.p)h+=String(x.p).split('\n').filter(Boolean).map(t=>`<p>${linkify(t)}</p>`).join('');
 if(Array.isArray(x.l)&&x.l.length)h+=`<ul class="bio-l">${x.l.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
 if(Array.isArray(x.s)&&x.s.length)h+=`<ol class="bio-s">${x.s.map((t,n)=>`<li style="--n:${Math.min(n,8)}"><span class="bn">${n+1}</span><div><b>${esc(t.h||'')}</b>${t.p?`<p>${esc(t.p)}</p>`:''}</div></li>`).join('')}</ol>`;
 if(Array.isArray(x.g)&&x.g.length)h+=`<div class="bio-g${x.g.length===2||x.g.length===4?' two':''}">${x.g.map(t=>`<div class="bgc"><b>${esc(t.h||'')}</b>${t.s?`<small>${esc(t.s)}</small>`:''}${t.p?`<p>${esc(t.p)}</p>`:''}</div>`).join('')}</div>`;
 if(Array.isArray(x.c)&&x.c.length)h+=`<div class="bio-c">${x.c.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
 if(Array.isArray(x.tl)&&x.tl.length)h+=`<ul class="bio-tl">${x.tl.map(t=>`<li><b>${esc(t.y||'')}</b>${esc(t.p||'')}</li>`).join('')}</ul>`;
 if(x.q)h+=`<blockquote class="bio-q">${esc(x.q)}</blockquote>`;
 return h+'</section>'}
function bioView(i){const b=bioOf(i),ms=(i.media||[]).filter(m=>m.k==='img'),p0=ms[0],y=bioYears(b);
 const secs=(b.sections||[]).filter(x=>x&&(x.p||x.q||(x.l||x.s||x.g||x.c||x.tl||[]).length));
 const works=(b.works||[]).filter(w=>w&&w.t);const facts=(b.facts||[]).filter(f=>f&&f.k&&f.v);
 const nav=[...secs.map((x,k)=>[k,x.t]),...(works.length?[['w','المؤلفات']]:[]),...(ms.length>1?[['m','الصور']]:[])];
 return `<div class="bio" style="--bc:${dcol(i.field)}">
 <div class="bio-hero">${p0?`<img class="bio-bg" data-sp="${esc(p0.p)}" alt="">`:''}
  <div class="bio-ph">${p0?`<img data-sp="${esc(p0.p)}" data-act="m_zoom" alt="${esc(b.name)}">`:`<span>${esc((b.name||'؟').trim().charAt(0))}</span>`}</div>
  <h2 class="bio-nm serif">${esc(b.name||i.title)}</h2>${b.latin?`<div class="bio-lt">${esc(b.latin)}</div>`:''}${b.role?`<div class="bio-rl">${esc(b.role)}</div>`:''}${y?`<div class="bio-yr">⏳ ${esc(y)}</div>`:''}
 </div>
 ${facts.length?`<div class="bio-facts">${facts.map(f=>`<div class="bf"><span>${esc(f.k)}</span><b>${esc(f.v)}</b></div>`).join('')}</div>`:''}
 ${nav.length>2?`<div class="bio-nav">${nav.map(([k,t])=>`<button type="button" data-act="bio_go" data-k="${k}">${esc(t)}</button>`).join('')}</div>`:''}
 ${secs.map(bioSec).join('')}
 ${works.length?`<section class="bio-sec" id="bsw"><h3><span class="be">📚</span><span>المؤلفات</span></h3><div class="bio-w">${works.map(w=>`<div class="bw">${w.y?`<span class="yy">${esc(w.y)}</span>`:'<span class="yy">📖</span>'}<div><b>${esc(w.t)}</b>${w.o?`<i>${esc(w.o)}</i>`:''}${w.n?`<small>${esc(w.n)}</small>`:''}</div></div>`).join('')}</div></section>`:''}
 ${ms.length>1?`<section class="bio-sec" id="bsm"><h3><span class="be">🖼️</span><span>الصور</span></h3><div class="bio-gal">${ms.slice(1).map(m=>`<img data-sp="${esc(m.p)}" data-act="m_zoom" alt="" loading="lazy">`).join('')}</div></section>`:''}
 ${mView((i.media||[]).filter(m=>m.k!=='img'))}
 <details class="bio-src"><summary>النص الأصلي كما دوّنته${b.auto?' · العرض الحالي مُنظّم آليًا':''}</summary><div>${linkify(i.text)}</div></details>
 </div>`}
function renderCapMedia(){const el=$('#c_media');if(!el)return;el.innerHTML=capMedia.map((m,i)=>mThumb(m,i,true)).join('')+(capUp?`<div class="mth up"><span class="spin"></span></div>`.repeat(capUp):'');hydrate(el)}
async function compressImg(f){try{const b=await createImageBitmap(f);const k=Math.min(1,1800/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));return o&&o.size<f.size?o:(f.type==='image/heic'?o||f:f)}catch(e){return f}}
async function upMedia(files,kind){if(!files.length)return;if(!sb||!user){toast('رفع الصور والفيديو يحتاج تسجيل الدخول');return}
 for(const f of files){let blob=f,type=f.type||'',ext=(f.name.split('.').pop()||'').toLowerCase();
  if(kind==='img'&&type!=='image/gif'){blob=await compressImg(f);if(blob!==f){type='image/jpeg';ext='jpg'}}
  if(blob.size>50*1024*1024){toast('الملف أكبر من 50 ميجابايت؛ ارفعه على يوتيوب وأضف رابطه');continue}
  if(!ext||ext.length>5)ext=kind==='img'?'jpg':'mp4';
  const path=`${user.id}/${uid()}.${ext}`;capUp++;renderCapMedia();
  const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type||undefined,upsert:false,cacheControl:'31536000'});
  capUp--;if(error){toast('تعذّر الرفع: '+(error.message||''));renderCapMedia();continue}
  capNew.push(path);capMedia.push({k:kind,p:path,n:(f.name||'').slice(0,80),s:blob.size});renderCapMedia()}
 toast('أُضيفت الوسائط ✓')}
function lightbox(u){let lb=$('#lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.onclick=()=>lb.classList.remove('on');document.body.appendChild(lb)}lb.innerHTML=`<img src="${u}" alt="">`;lb.classList.add('on')}

/* ---------- Face ID lock ---------- */
const LOCK={on:()=>{try{return !!localStorage.getItem('lockId')}catch(e){return false}},id:()=>localStorage.getItem('lockId')};
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return Uint8Array.from(atob(t),c=>c.charCodeAt(0))};
let locked=false,hiddenAt=0;
async function lockEnable(){
 if(!window.PublicKeyCredential||!navigator.credentials){toast('هذا المتصفح لا يدعم بصمة الوجه');return false}
 try{if(!(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())){toast('بصمة الوجه غير متاحة على هذا الجهاز');return false}
  const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'معين المعرفة',id:location.hostname},
   user:{id:new TextEncoder().encode(((user&&user.id)||'local').slice(0,60)),name:(user&&user.email)||'yahya',displayName:'يحيى الحربي'},
   pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
   authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,attestation:'none'}});
  localStorage.setItem('lockId',b64u(c.rawId));toast('فُعّلت بصمة الوجه ✓');return true}
 catch(e){toast(e&&e.name==='NotAllowedError'?'أُلغي التفعيل':'تعذّر التفعيل: '+(e&&e.message||''));return false}}
function lockShow(msg){let el=$('#lock');if(!el){el=document.createElement('div');el.id='lock';document.body.appendChild(el)}
 el.innerHTML=`<div class="lkin"><img src="logo-full.png" alt="يحيى الحربي" class="lklogo"><div class="lkt">معين المعرفة</div><div class="lks">ومداد العقل</div>
 <button class="lkbtn" data-act="lk_go"><svg viewBox="0 0 24 24" class="i" style="width:30px;height:30px"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1.5M15 9v1.5M12 9v4h-1M9.5 16c1.5 1 3.5 1 5 0"/></svg><span>افتح ببصمة الوجه</span></button>
 <div id="lk_msg" class="lkm">${msg||''}</div><a href="#" class="lkpw" data-act="lk_pw">الدخول بكلمة المرور بدلاً من ذلك</a></div>`;el.classList.add('on');locked=true}
function unlock(){locked=false;const el=$('#lock');if(el)el.classList.remove('on')}
async function lockVerify(){if(!LOCK.on()){unlock();return}
 try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rpId:location.hostname,allowCredentials:[{type:'public-key',id:ub64(LOCK.id()),transports:['internal','hybrid']}],userVerification:'required',timeout:60000}});unlock()}
 catch(e){const m=$('#lk_msg');if(m)m.textContent=e&&e.name==='NotAllowedError'?'اضغط الزر لفتح التطبيق ببصمة الوجه':'تعذّر التحقق، حاول مرة أخرى'}}
function lockBoot(){if(LOCK.on()&&cloud&&(user||cachedUser())){lockShow();setTimeout(lockVerify,250)}}
document.addEventListener('visibilitychange',()=>{if(!LOCK.on())return;
 if(document.hidden){hiddenAt=Date.now();lockShow()}
 else if(locked){if(Date.now()-hiddenAt<180000)unlock();else lockVerify()}});
/* ---------- export ---------- */
const picked=()=>{const a=[...S.sel].map(id=>S.items.find(i=>i.id===id)).filter(Boolean);return a};
function need(){const a=picked();if(!a.length){toast('حدّد فوائد أولاً من المكتبة أو من الموضوع');return null}return a}
function citation(i){const s=srcLine(i);return s?`— ${s}`:(i.degree==='فكرة | خاطرة'||i.degree==='خاطرة وفكرة'||i.degree==='خاطرتي'?'— خاطرتي':i.degree==='تأليفي'?'— يحيى الحربي':i.degree===GEN_DEG?'— مولّدة بالذكاء الاصطناعي (بحاجة إلى مراجعة)':'')}
function grouped(a){const m={};a.forEach(i=>{const k=i.field+(i.notebook?' › '+i.notebook:'')+(i.topic?' ‹ '+i.topic:'');(m[k]=m[k]||[]).push(i)});return m}
function toMD(a,title){let o=`# ${title||'معين المعرفة ومداد العقل'}\n\n`;Object.entries(grouped(a)).forEach(([k,v])=>{o+=`## ${k}\n\n`;v.forEach(i=>{o+=`${i.text}\n\n${citation(i)}${i.tags?`  \nالوسوم: ${i.tags}`:''}${i.degree?`  \nالدرجة: ${i.degree}`:''}\n\n---\n\n`})});return o}
function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function exportWord(a){
 let b='';Object.entries(grouped(a)).forEach(([k,v])=>{b+=`<h2>${esc(k)}</h2>`;v.forEach(i=>b+=`<p style="font-size:16pt">${esc(i.text).replace(/\n/g,'<br>')}</p><p style="color:#555;font-size:11pt">${esc(citation(i))}</p><hr>`)});
 const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><style>body{direction:rtl;font-family:'Traditional Arabic','Amiri',serif;font-size:16pt}h1,h2{font-family:'Traditional Arabic',serif;color:#312E81}</style></head><body dir="rtl"><h1>معين المعرفة ومداد العقل</h1>${b}</body></html>`;
 download('مستودع-الفوائد.doc',new Blob(['\ufeff',h],{type:'application/msword'}));toast('نُزّل ملف Word')}
function exportPDF(a){
 let b='<h1>معين المعرفة ومداد العقل — يحيى الحربي</h1>';Object.entries(grouped(a)).forEach(([k,v])=>{b+=`<h2>${esc(k)}</h2>`;v.forEach(i=>b+=`<div class="pi"><div>${esc(i.text).replace(/\n/g,'<br>')}</div><small>${esc(citation(i))}</small></div>`)});
 $('#printArea').innerHTML=b;setTimeout(()=>window.print(),150)}
/* ---------- بطاقة النشر: الهوية المعتمدة «الفحمي الزجاجي» بلون لكل تخصص ---------- */
const CARD_PALS={
 'شرعي':{b1:'#4A5A1C',a:'#C9B458',al:'#ECE3A8'},
 'قانوني':{b1:'#3A3A40',a:'#C47A40',al:'#F0C39C',orb:'#6E6E78'},
 'إنساني':{b1:'#4A2A5C',a:'#C79BE8',al:'#E8D2F7'},
 'مهاري':{b1:'#5A3E0A',a:'#F2B84B',al:'#F9DC9C'},
 'فكري':{b1:'#283244',a:'#8FB3E0',al:'#C9DCF4'},'أسري':{b1:'#5C2230',a:'#F08A9B',al:'#F9CDD5'}};
const CARD_GROUP={'الشريعة الإسلامية':'شرعي','الآداب والرقائق والحكمة':'شرعي','القانون':'قانوني','علم النفس':'إنساني','علم الاجتماع':'إنساني','الأسرة':'أسري','التنمية البشرية':'مهاري','الاقتصاد وإدارة الأعمال':'مهاري'};
const cardPal=f=>CARD_PALS[CARD_GROUP[f]||'فكري'],cardGrp=f=>CARD_GROUP[f]||'فكري';let PHIL_ICON='متاهة';
const CARD_NOISE=/^\s*[-–]?\s*(الراوي|الصفحة أو الرقم|خلاصة حكم|التخريج|المصدر|المحدث)\s*[:：]/;
function cardParts(i){
 const raw=mdPlain(bodyNoTitle(i)).replace(YTRE,'').replace(/https?:\/\/\S+/g,'').trim();
 let lines=raw.split('\n').map(s=>s.trim());
 lines=lines.filter(s=>!CARD_NOISE.test(s)&&!/^[\[(“"]?\s*(صحيح\s*)?(مسلم|البخاري|متفق عليه|صحيح البخاري|صحيح مسلم|الصحيحة)[^\n]{0,25}[\])”"]?\.?\s*$/.test(s)&&!/^[.\-–]$/.test(s));
 let body=lines.join('\n').replace(/\n{3,}/g,'\n\n').replace(/[“”]/g,'"').trim();
 const tg=String(i.tags||''),gm=tg.match(/(صحيح|حسن لغيره|حسن|ضعيف|منكر|موضوع)/);
 const grade=gm?gm[1]:'';
 const kicker=[i.notebook||i.field,i.topic?i.topic.split('>').pop().trim():''].filter(Boolean).join('  ·  ');
 const ttl=i.title&&!nrm(body).startsWith(nrm(i.title).slice(0,12))?i.title:'';
 const isMe=a=>/^يحي[ىي]?\s+(عبد\s?الله\s+)?الحربي$/.test(String(a||'').trim());
 const au=isMe(i.author)?'يحيى الحربي':String(i.author||'').trim(),src=String(i.source||'').trim(),vol=String(i.volume||'').trim();
 let cite='';if(src){cite=src+(vol?(/^\d+$/.test(vol)?' · '+vol:'، '+vol):'');if(au&&au!==src)cite+=' - '+au}else if(au)cite=au;
 return {body,grade,kicker,ttl,cite}}
const CW=1080,CH=1350;
function cvs(h){const c=document.createElement('canvas');c.width=CW;c.height=h||CH;return [c,c.getContext('2d')]}
function wrapT(x,t,font,maxW){x.font=font;const out=[];t.split('\n').forEach(p=>{if(!p.trim()){out.push('');return}let cur='';p.split(/\s+/).forEach(w=>{const tr=cur?cur+' '+w:w;if(x.measureText(tr).width>maxW&&cur){out.push(cur);cur=w}else cur=tr});out.push(cur)});return out}
function fitT(x,t,fam,w,maxW,maxH,start,min,lhK){let fs=start,ls=wrapT(x,t,`${w} ${fs}px ${fam}`,maxW);const H=()=>ls.reduce((a,l)=>a+(l?fs*lhK:fs*lhK*.5),0);while(H()>maxH&&fs>min){fs-=2;ls=wrapT(x,t,`${w} ${fs}px ${fam}`,maxW)}return {fs,ls,h:H()}}
async function loadF(){await quillReady();if(!(NAMEAR.complete&&NAMEAR.naturalWidth))await new Promise(r=>{NAMEAR.onload=r;NAMEAR.onerror=r;setTimeout(r,4000)});try{await Promise.all(['700 60px Amiri','400 40px Amiri','500 30px "IBM Plex Sans Arabic"','600 30px "IBM Plex Sans Arabic"','700 30px "IBM Plex Sans Arabic"'].map(f=>document.fonts.load(f)))}catch(e){}}
function pill(x,cx,cy,txt,font,fg,bg,bd,align){x.font=font;const w=x.measureText(txt).width+44,h=50;const left=align==='right'?cx-w:align==='left'?cx:cx-w/2;x.fillStyle=bg;x.beginPath();x.roundRect(left,cy-h/2,w,h,25);x.fill();if(bd){x.strokeStyle=bd;x.lineWidth=1.5;x.stroke()}x.fillStyle=fg;const ta=x.textAlign;x.textAlign='center';x.fillText(txt,left+w/2,cy+10);x.textAlign=ta;return w}

const QLOGO='<span class="qlogo" aria-hidden="true"><img class="qimg" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABVCAYAAACo5tGVAAAZo0lEQVR42u2deZRcV33nP79731KvqnpVqyVZu2zZssEiyNjGdkzAbCFMwtghBIYkJyfsMGHIYYYlTCaBwyQwkxngkOQwDAlLOMNAZiDGY7ZhCYsPHvBujG1ZliVrc6sldXd1re+9e3/zx3vVKjUySyxbLbnfOX1KS6u66n7q+7vf33KfYPlavpav5Wv5Wr7OzkuWl2BpXS/4pi4w+do1osvgzgxgsoiJfzSAy+CWDjBTfvWZaAnOA7oYnlleutMHrIRmgRCIVlWoAglQee92Npd/d1JGy+BOn8oMEAARUFlXZXSqS3VzndHP/jL/uR6ytgR30qgYLC/jaQuLARBWLMlQSH1/G3vtetb9q818SJXDb7mVuxeFzmVwpxmYLdc9Houoz6TEXUft7U/hhZeu4N+GwsTn9/P8gWioy+CWBrBwRUytnVOdSaleNMI5rz+fN66t8i8EONLjxk/uZu9kBXO4WxiTZXBPXA7WB9Y3F0FiiZKApJOTHO2RAENvuZBf3zHOHySWSQ8OxX3xAH8bGlzuyQB3Mke5DO4UJcoDoAZtvQHC4Yg4NiTTXYKOowrUf3cLz3rmJK8cj7hYgFzJLQQHO9xw/T52jUfkx1J6A+nAsuJOESBOAkoAmwQEoRBWLPF8TthIiYCkGjD88s08Z/sY166I2S6FnLwBRLCZZ/4TD/LfE0uv42gD+aNBWwb3s0MdA3B+AlQSYCNDYIXQCkEzx3ZybAeiRkYMJFev4rxnTnLNhhrX1EM2mGLTUgU1ivGCtyA/muOTdxxj/1hEd6ZQWw74Ryt7BcuwTig1DUJaCHkVSxBZbGIJnWI92PkUSkhh33QA0eqEkUsmOH/rCDvWVLlsJOSCQAgF8IqqoAaMAfHgjWLmcnb+l3v4zHBIp+toAelPg/akBXcSWH0TYSuWsBoSGiHwStBIka7Ddh1Bo1ivPqRgVcLQeSOcs6nOlskqF4xFnF8P2RQbxssQSD8kCogFUQUV8MfdovvSfv4y9czGlmbH0S1Nif9p7yF4klYs+rAsYOsRcWyJ2hm2kxN03XEFAcGWYSY2D7N+VZX1oxEbawFrayFrK5bJyDAmBSNMCUr7sBQsiAiioB7EgHhFpVTej+f4uy/u45bRiPZsShvIfpbanjTgBoCdACsyxI0U20wJmwWkeF2dsW3jbF1b46LRmAtrAVvigNWBMGQWx1QpIGmhKFTBCGKO743qQK1iRJDM09vX4u71NS6oGIaOptzyvrv46FBIczalAfT6KcDPek/Bk8BoDAILRmISp0TNFAtUgPjKtVxw7ghXjVe4rGrZGlomFjsSD04VlSLSIUXYE5ECVt/IqCJeFsoeAtDztPfM88OvHuA7L9vMr4WGoY7j0Md28h8CwxwwD3R/liE568ENKKxfEwyGY5J2RjjXK5S1fZJNT1nB88crPDcJuMgKoSlV5LV8HHQrih1shA3mCDpgPxVwnk7qmW2k7Ns7zz03Pswtcym9P93B69ZUuSRXWl/azzvunWXPWERzJqX184bIsxLcSUpMYR9Yo0cIVJ67iSs2DPPSesBzjaFi+o0vxTtl1ikzzjObe+Zyz3zqaDolzRxdrzgBawRjBGuKn6G5J3NK2sxozvVoHO4wt7fJXOrwgLlqNZtfspHX1AM25p7e9w/zzhuLfa01kzJfukj3tWvE/7zvNThL97GgFhI7JeoDe9G5vHB1jdfElqeVe5Pr5NzTzflRo8e9j7R4cM8chx5p0R5Qqx1wnHKSx8WtsRPC8zMn2fysNbxwbY1nGSHMldYt07zr07v4xkSF1pHuwr6W/zz72lkF7mQqG0tIZjpYIH7+Fp67usbbQ8v5BrJWzjcbXb79cIPbbp9i72CXGTBWCKoh1U6O5v4EMAv7WDUgDAy2GhCFhkAESSzxUEhlVZWV59TYsrrK9pGQbYEQAnQdB75ziD+7YS83j8d0jnSZ+0X3Nc6W0YXF0OoRcTMtmpPPXMdTNozy7thwlVPumuvyP+8/wnd3zTBdLpYD3HBcgOnliEKkSiXzVJKAocvX8PTVVbYNR6yNLWORpW6FJBASU0COjWBLJxkYIbRg+/lbubj+QJMbP34/H53pcage0mhmHAM6AyFSf9H3Hpwl5Slbj4maPcxEjeoV63l7EnBd7rl53xy/8f19/LhUlYsDXBLgU0fWzsgbvWIdYks1dQgQv+Q8XrphmJcnlvWmdIhSPho5MSUYzN/60z2ixffOpPz4QItbKwbOH2H4vlkOtPMFYP8spZ2R4B6l4GsB0+zBc87lV4Yi3ujh4R9P85s/muIQoJFF4wDtZKS9nLSXF2orn8dWwyL5Ho4ZvXYr7xmr8AJTQFBVfKa0BAgNie2bk4EX4hVEUK80ezlTsz0euH+GO7++nx+/+iJetHWUV2wd5RW3HOaVn9nFoVUJTHUevdd21oA7SYmKiRq2nYEqsnkFI2uH+XWBDXvn+JM7D3IQkGpIqIpziqYOHxhEwGa+nzdDZLHtDPOMNWz+pUk+WAm42HlyNRiKPE2Odnj4jmn+ac8ce5MAv7pGdTgiiizGQOaVtJEyc7DFzL55mkDwx5fwnqeu4BkrK+zQIjlv3zPDLiDvuJ8vyT5jwZ1sdG20SthO8UdaxRufqBOOJWw51ubWW/fzRSAcikm8Ir0ccl/mX2VdEHCxxcdFuMxzD5edw4anruQvQ8vFZQ4XqKJOiqrHRJWnXrOB8460ufPuI3zr9sPcW7rBXhn20oF90/zmuVw1FLF9OIJWxm0zPb4SGrp3HWV6NMLPpo/eID2jzclJnKKtx4SZw/TyIsRcupHtIvj7p7hvrgNAWI+pt1OM1+N1xiSkMpYwkgQkuSdv9Jid6TDXX/BKANWQaChiaChi9bphrlhV5UVDEReXe5oK+DJvwwi0M3YfanLzg3Pc+XCDvUe7HAN6tRC/YyXnXDTOFevqvNoK9TumeePndvEdoAm0SlPS++eakiUJbmAPW6gpRgGREcJuVtj1HRt5QRxwRe65af8xvnN4njSyJJ2sKGGJkFy0iktXVLmyGvDU0LI2EIasIRLFAU3n2T+f8v27p7jhkSZTZdVCy8JyDFQvW8NlF6zgurGYS/rGRCC3x10kIqjzzHhlRqATWyabPW78yI/4wDMmWb19gsuv380XWhmt3NOaz44bk18k2V7S4BYn0NYQWkucZggQXLiWZ9UrvA7l4WNNPvzgYfYBNrQkmSMMLbXta7lutMJ1keWCQQdYOkPtL3j/z70yvX+Oj920j/9bqsBXgqJl080JgOqla7jsgnFePJ5wsQVT/ltfPqcxA25zrsc/fOh2/iQw9AZmRvLyg5EOdLX9Y1HbkgB3EpVFUUCS5kUyvW6CrSvq/Htr2NRL+Yt79nMjQBxQyRyhV5LzV3H1qmHeHBnOHVhILVWxAKv8vbMgCPRBdDPuOtTkSw8e47apFscG9v+YYrK4Olll9SWr+eUtI1xVCRg2xeqpAaxgjrT5+4/ezfsrAU2vtJOAfDxGH2osVPx938k+VminHdyiYnBoDLEVkswRVGOG103yh3HAq1T50r7DvGOuzVwYYL0ncJ6KEUaetp4/GqrwWwIuc9zbTbmrlbKrmzKthRGpD1fYMlrh0nrExVaIBlTThyql/W/mOQ+nnv1ZzkyudAMhCQzDkWEkCVhRD1kXWioWTBlC/eE2n/rEPXywFjKfeRqpozNgVvoOVk8FsNMObtEYdmgNiVcqqsTnrOTqoSrvNsL6Xsrbdh/kc0AWBUjuMAq1SsiqC8/h/ZWQyw0w3+Wbd+7j02UZqV0+ZuWPC4HKRI21F03yLyeqPG9AiV4UbwyU1Q8GFboo3C48emVmrsd3d87w+ZsPcltsafYcjdJ8ZKcqJC4pcAOHHQIgDiy13BEbQ239Sv5NFPFq4OBci9cdPsbdUYjLHV3vwRpqqoxevIG/iUOu7BsGKdoph9KMBxpdbt57lJsyRxPwIgTnr+Tpsx1mp+ZprB9l87aV/NZQxHYrhCerjiwKrwg4rxzuZtx3pM1Ndx7me4daTAGtSkCnm9MaSA/8qVbYaQe36IRKJbAM5454KGHLiiHebQMuU+X2w7O8qdnhYBSSpRktwMchcS8j2bya68aqfNAIeV8lC6ooF9t59uye5r1xgN00zh/FAduaXa7/3kN8fPM45852OFoNidcOs20oYkMcMBkahvu2H+g6z1zqmGpl7JvpsGf3LLubKXOlqtq1kBTotDK6/brjY7X5SzIBH4AWARVrGM0dyVidK4Yq/EeEyTznh4/M8MZextEwoFdCywG1hhDw1jDhiw5mgOApSk5S1iJUi+/dtGkFb9hzlL+2hm1eoVbhRc87n21xwAWNDp/57kP87YEG9w+0YsxJjjb1nWEP6Fy6hok9cxyZ7dIogeWn0i0uOXCLoCXWMOo89fEaL65F/CkQOcdD03P8u17GbGDpZfnCqJoDJM3pGSE8PMv1wQq2xwG/AowUcwSFy0MxRvBe8SrUD86xb8tKfoinmXseGa3wCq9Qjbg8Dvi7wGBzR95zZAProf2GthX8plHGtk3w9LEKl8x1+eTOY9xRj+jMdBde2xMG7AkFtzg8WmHUeYbHqvx2JeBtXhHjcY0u7+9mzASWPC+medMBKy25Kz75jTaHGm3eWU/YOFbnynrM1UnEFUBUwlME2+jybSD9fw/x1syhQPScrTw9dxycmufLvRxTNAeI6jG18YSJ0QqrhyLW1CJWJwGTkWWyEnC+KPNTLV731Qf5ZiWg281PH7QnZI8bcI8hkBhh3CvDIzEvS0LeIQYvgjjlh1MN3mkMx7xnuiwRdQeanP3niYyQGEM9dyTACDA6Xuei9RP8YWRZZwTjHQ/euY9/nTsaIngjRJkrQjQQjSaMbxzjl4YrbEsCNkSGicAybIrq/wmO0nnuvOMR3rTzKA+NxPTmer/4jMiZqLi+2mIDw16p10N+LTK8XRXFowjGFbBiIyQqxKqkA3vM4HMF5TSVD4tXr1lO+1iTnZOjPBhYNjjH1J5p3uM8PUCcxzoIVg2xZfUIVw/HXFEJ2TxY+ZBySAjBq8dhCFGYT/nst3bzF92c2aGIfK5H56edojkrwA3uawaGPNQqhh2x8C5V8B6MYDBoIFxVCflKN+MeYESEwAi5yPG+VdkeMd4jKKErKv9uqMr46jF+N454TubYe+Ao7z3W5FD5MuJzJ/nl8RovroQ83UJ4AqRSy/3JrnKPNKnjwCPzfPgH+/kS0KgEdObTBaPkH2tbZsmGykFoAnVgzMCGIcvHjWGtCE4EK6bMnwof10g9/7ud8vVuzr6B+p4OhEuxhnCoyjnVhIuSmCvDgGdbIXE539k3zV+1usyJwKZJnj1WLWuXZb1SBCcgpih5SVk1kX4OB8zOd7n+7kf45GyHqUpAOy+MTT+xdqczRD6u4BZVRWoCYwqjdfiANVxtypltMagIUsJTMcWCInQQ9ilMIcX4mhFCa6kaw5ixTFjDSjHEUryDmU6Xj+47zFcBWTvBjvEavxcGC62Zn0ioT/g99HLH7lbKt/cc44bpJvuBZhLS62Q0yw9Q9kQk1qc7VB5Xm1JXoZp4XinC1erxTpjBMBd4tmBweExRR0J9ATAxcL4xnF8CLkD3v/rnlBxzmeOG6Vn+R6fH/IoRNk8M86YoKMpgXlFVOl5oAy08baCD0lZl3jmmOhkPzHbYOT3Pw/3EuhKQ5p52J1uohCwJlT2uijshRCrDKowGjqfFyidFCESwmeEDGdxbt/y5ESbMcTBaqrD/iDGISDk5VX6fCntzxzcabW5sdjiYxNQmx3lZFPJ8gZk84/Y0Z08v5WgvY76X0UlzeqrHT8iUCuqVsDpG6FZC0jSnkxemJhtIRXQpQXu8FNevPsQUe1vNOv7YU4Q1MfywC18Gspbj9RXDtQFcboT1xhDjkVJ9Rem9mANvi3DAOe5Jc77f6HC7K/ecOKQyXOOiNOWBw8f4QqdHu3xfJ7tTjwIuiTBrRtg8WmMHyr5Ds3z+aItG7ugO9NGWJLDHRXGl2oo+ljKGMBL0+H3reasIXgy9LOD3c8MDArkWxiMAKpGwPjBstIZJIyQITqHtlKOZZyrNOdavBQ70tnTRkakAsNYQRyFJFDIchwzHAeNRwFhkmYgCNoaWCw200oy/2nWYTzSLieJ0oBPulyqwU664EwyJJ0FIJGcdGa9RKXYxD5/IDTtFaarQLE++RB5MqsymjvspkuT+Kc/BEfC+ekLAVELG4pA1YcDqIOCcwLDSGEatZdQaho2lZgzVkyXUac7/OjTDf5pusH9gMDV7ogrESzFU9staVYSqdHi9KsPeoKLszkL+XpSOStG3Kj1Gu0wZKmULxgCBL+ZDLGADw2gl4NzIckEQcIE1bDCWlVaonGBcyl/3j82ool4WdJlnOd+ea/HfDh7ldqBVCcm62WMfTj1jwZ0wL+JJMCR02aaOFyMoHvEhH0KYQ2kNzMwPvgYLWF8snQmEVRXLVaHlKmu40ArjYgYGKz14g4pHjaB9V1o+Br44ZC0C7Uz5XrPN56aO8QOgFQb0vKfbzRZMyGlPqE+n4vqV/yqQ+A5vMEXbBQK+7WNuQulpYc19P6xKebc4LRRXi2FHZHiJFa4ywqj0j3yCF190qgcMjCCINxjxZRJfPHPmcnZmOd9qtPnGfJs9QMsaeiJ0svyE/tmSNiGPG7jBvU0dVbHEvskzNOfqMifLJOJvyr2kXzTupwtVFSpANfZcHSgvN4bLxGPVgBYKkvKEocFgfHmQ2gycOlRPB2E6d+zKPbd3M25ttNnV/5mBJVPoOLcwzvCE98+WouKO99mEBKi5Nq8VLVVhuEFidqGkCDkQolQQYhXqNmdH4Hm1hStKCPTTAW9QPC0jNBFaonQwNPHMKkx5OOiV/ZnnYC/jER2YLBYhDQxOoZu7hTNobikm0084uJOpLZvlKp/zDFMsettU+dTA4b0ATwVDRTyTtsfrjXIdQuANirIH4T5VHnTCQe+Z9kV7J180n9jjJ0fAM2vwRnBeSZ2nl7kFUO5MsflPlOIG1VYBaq7FawG8R0zMFyTiUNm6sSgJhop0eaZkvA3YpIJXy8MId6pwUIrbTCSB5zwRNiB0pPjKpJgi9saQKxzoeW7OHDNaAM2cJ3fHDyo+bqNxZzS4QSepOVUJqPSO6LO9k6eIoFgadojPcdzWJwhVbfA7ON6AEHjBlfvVsCjPM0IyaO8XSmGFm5wFHkC41Xu+7+C21PGI1xNu6NIf6/anavD0bFTccbUZKih11+JVqqoYERPwjyZiRh2RWECpuqO8Q5QXI3gEh8HiwcOoKT4GDs8xNRwU4SGvPKDCLlV2Z7BPlQ7+eGhcZDT0bAZ1SsCdsLfl1CSg0p3Sa3yu28SIqupsOCpfVE8gFq8Zq/IZ3o1yaXlfkH43oE3AHgz3O8t9WB5Uyx41xemXAUA5kJmi0uIEMi9kXhcSZ8+T7ApOkdqG8qb/A1RUvUpQkf9jIlqA9T3WZkd5LxQtGgzTGvEDibmVhHsVumX1pD14DEn0BEOSIzh/XF0OXbi9+5PyCh7L8I/PqJmQSueg+1XN2YqoipX5cFy+DoSuy8retL4XZKOxHDEx/2QT7kbBZ6yQHi9ECAw0xTCFYbcE3OUjplVOON2iA48Lp0mfTKHxVCiuCJGeWAwVzXUsb+iriolGERPxdRvT8j1W9Kb0z1TZiGiuRmZcj4t8h2vFnNBfm/aGH4mlYaCjfuH2SNkiZ/ikBvWYwA2qTZ3WTCjV1kPuZep0PSIqqq14pfma5iSdA/6dqmwSIcNI6HPdKiKI5agx/MCE3GRibjE1dpf7WVc5wXj4synvOm3gTjAknooYSfKmPydv6u8VVX01tm6+bCvSaD3k3uxzLpDi3n4hqk0byE2mql8Lh+QHJmS2VFUKpOpweHIRMgRXeM1laKdKcQuGRJ3WTSjVzn73WnU6IkYUw0x1g/3H9l53revq5SKCWj0SxHJ9OCY3BDXZVxqQrjpyitnFHkImlhx7Qi6my9BOAbgTDEmqNRNJ3D3knuZa/jcw4tSrrayyH+lOua35vH8pIqlJ+Id4lflUUJNHgI46MpQehq5YshKUWzYdjxO4RaN2MVLcgr17KH+rKla8YhJzczBs7mvuzD4hodwfjcufV1bb24GOz8jE0hJ7vMu8yCkug3qcFLdwYMOnWjeRxPP39n7bZ/pUEZRA5mqbgw8378/eJ6F8q35e8HYTyaxPNZNAWiZcKDDng2WpZViP47DQ4Kidz3RIrAynR93W5q70swJVjJjqxuDN6RF/pSqVkYujdwJtn2pqImmfLb2vM0pxPxEiHTUJSdq703fhtK5GiMfM+3xXc7zOjGyP/6tPtStWOiaS7qKwuKywJzBULoRI1/F1m5hw9rbO77ieXikCQU0+Ut8afX7+3t6lw9vj9/mepmKlU+5l+VI40fKkC5WDIdJ1/JBNTNLc2bu0cyD/tAhRMGT+evSS5KPZrCMctdPqtCdWBrvMT8rC72lV3GCfzXV8bCKx6ZF8rLM/+yBKEIwG7x69pPJZ39M0HLUNoCtWsoFTNct72WkMlQJYMWLFipm7o/sxVR2KJ8NXjzyt8l3X0cwmMl+Wqpb3siUEzgBiYtHDX5v/IKph7bzKr9bOjfa7tne2aloDcyTLe9kSAqeAHv5K4y0K2eTzh14oVpxre7VV01109Gh5L1sK5mTAmPTHye3AHMdZNeJ2tiqu3wszA3XE5SLwGZAOyEn+J5JlYGdQyYtlt7h8LV/L1/K1fJ2B1/8H59M9LJyogsIAAAAASUVORK5CYII=" alt="" decoding="sync" loading="eager" width="54" height="42"></span>';
const QUILL=new Image();QUILL.src='/quill.png';const NAMEAR=new Image();NAMEAR.src='/name-ar.png';
async function quillReady(){if(QUILL.complete&&QUILL.naturalWidth)return;await new Promise(r=>{QUILL.onload=r;QUILL.onerror=r})}
function tintQuill(col,h,col2){const w=Math.round(h*QUILL.naturalWidth/QUILL.naturalHeight),c=document.createElement('canvas');c.width=w;c.height=h;const t=c.getContext('2d');t.drawImage(QUILL,0,0,w,h);t.globalCompositeOperation='source-in';const g=t.createLinearGradient(0,h,w,0);g.addColorStop(0,col);g.addColorStop(1,col2||'#FFFFFF');t.fillStyle=g;t.fillRect(0,0,w,h);return c}
/* شارة المشروع: ريشة «يحيى» + «معين المعرفة» */
function brand(x,cx,cy,col,txtCol,size,align,col2){const q=tintQuill(col,size,col2),fs=Math.round(size*.6);x.font=`700 ${fs}px Amiri`;const tw=x.measureText('معين المعرفة').width,gap=Math.round(size*.18),W=q.width+gap+tw;
 const right=align==='right'?cx:align==='left'?cx+W:cx+W/2;x.drawImage(q,right-q.width,cy-size/2,q.width,size);
 const ta=x.textAlign,dir=x.direction;x.direction='rtl';x.textAlign='right';x.fillStyle=txtCol;x.fillText('معين المعرفة',right-q.width-gap,cy+fs*.38);x.textAlign=ta;x.direction=dir;return W}

function islamicBg(x,W,H,col,al){const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');q.strokeStyle=col;q.lineWidth=2;q.lineJoin='round';const S=150,r=58;
 for(let gy=-S;gy<H+S;gy+=S)for(let gx=-S;gx<W+S;gx+=S){[[gx,gy],[gx+S/2,gy+S/2]].forEach(([cx,cy],t)=>{q.save();q.translate(cx,cy);const rr=t?r*.62:r;q.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,d=k%2?rr*.72:rr;q.lineTo(d*Math.cos(a),d*Math.sin(a))}q.closePath();q.stroke();if(!t){q.beginPath();for(let k=0;k<2;k++){q.save();q.rotate(k*Math.PI/4);q.rect(-rr*.48,-rr*.48,rr*.96,rr*.96);q.restore()}q.stroke();q.beginPath();q.arc(0,0,rr*.22,0,7);q.stroke()}q.restore()});
  q.beginPath();q.moveTo(gx+r,gy);q.lineTo(gx+S-r,gy);q.moveTo(gx,gy+r);q.lineTo(gx,gy+S-r);q.stroke()}
 q.globalCompositeOperation='destination-in';const g=q.createRadialGradient(W,H,0,W,H,W*.95);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.45,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,W,H);
 x.save();x.globalAlpha=al;x.drawImage(o,0,0);x.restore()}
function cardIcon(x,k,cx,cy,s,col,lw){if(k==='فكري')k=PHIL_ICON;x.save();x.translate(cx,cy);x.scale(s/100,s/100);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw*100/s;x.lineCap='round';x.lineJoin='round';const B=()=>x.beginPath(),S=()=>x.stroke();
 if(k==='متاهة'){for(let r=10;r<=46;r+=12){B();x.arc(0,0,r,(r/12)*0.9,(r/12)*0.9+Math.PI*1.7);S()}B();x.arc(0,0,3.5,0,7);x.fill()}
 else if(k==='بومة'){B();x.moveTo(-32,-50);x.lineTo(-20,-37);x.quadraticCurveTo(0,-43,20,-37);x.lineTo(32,-50);x.lineTo(33,-18);x.bezierCurveTo(40,12,28,36,0,42);x.bezierCurveTo(-28,36,-40,12,-33,-18);x.closePath();S();[-1,1].forEach(d=>{B();x.arc(d*13,-18,11,0,7);S();B();x.arc(d*13,-18,4.2,0,7);x.fill();B();x.moveTo(d*30,-6);x.bezierCurveTo(d*36,10,d*30,26,d*16,34);S()});B();x.moveTo(-4,-9);x.lineTo(4,-9);x.lineTo(0,-1);x.closePath();x.fill();[[0,10],[-10,18],[10,18],[0,26],[-10,34],[10,34]].forEach(([a,b])=>{B();x.moveTo(a-4.5,b-2.5);x.lineTo(a,b+2);x.lineTo(a+4.5,b-2.5);S()});B();x.moveTo(-40,48);x.lineTo(40,48);S();[-8,8].forEach(d=>{B();x.moveTo(d-4,42);x.lineTo(d-4,48);x.moveTo(d+4,42);x.lineTo(d+4,48);S()})}
 else if(k==='كتاب'){B();x.moveTo(0,-2);x.quadraticCurveTo(-24,-14,-46,-6);x.lineTo(-46,36);x.quadraticCurveTo(-24,28,0,40);x.quadraticCurveTo(24,28,46,36);x.lineTo(46,-6);x.quadraticCurveTo(24,-14,0,-2);x.lineTo(0,40);S();[[-38,6],[-38,16],[-38,26]].forEach(([a,b])=>{B();x.moveTo(a,b);x.quadraticCurveTo(-22,b-6,-8,b+2);x.moveTo(-a,b);x.quadraticCurveTo(22,b-6,8,b+2);S()});[-70,-45,-20,0,20,45,70].forEach(d=>{const r=d*Math.PI/180;B();x.moveTo(Math.sin(r)*22,-16-Math.cos(r)*8);x.lineTo(Math.sin(r)*36,-16-Math.cos(r)*30);S()})}
 else if(k==='بوصلة'){B();x.arc(0,0,44,0,7);S();B();x.arc(0,0,36,0,7);S();for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%4?4:8;B();x.moveTo(36*Math.cos(a),36*Math.sin(a));x.lineTo((36-l)*Math.cos(a),(36-l)*Math.sin(a));S()}B();x.moveTo(0,-30);x.lineTo(8,0);x.lineTo(0,30);x.lineTo(-8,0);x.closePath();S();B();x.moveTo(0,-30);x.lineTo(8,0);x.lineTo(-8,0);x.closePath();x.fill();B();x.moveTo(-30,0);x.lineTo(0,6);x.lineTo(30,0);x.lineTo(0,-6);x.closePath();S();B();x.arc(0,0,3.5,0,7);x.fill()}
 else if(k==='فانوس'){B();x.moveTo(0,-52);x.lineTo(0,-46);S();B();x.arc(0,-49,5,0,7);S();B();x.moveTo(-12,-42);x.lineTo(12,-42);x.lineTo(20,-30);x.lineTo(-20,-30);x.closePath();S();B();x.moveTo(-20,-30);x.lineTo(-26,-20);x.lineTo(-22,26);x.lineTo(22,26);x.lineTo(26,-20);x.lineTo(20,-30);S();B();x.moveTo(-26,-20);x.lineTo(26,-20);x.moveTo(-8,-20);x.lineTo(-7,26);x.moveTo(8,-20);x.lineTo(7,26);S();B();x.moveTo(-22,26);x.lineTo(-14,38);x.lineTo(14,38);x.lineTo(22,26);S();B();x.moveTo(0,-8);x.bezierCurveTo(9,2,6,14,0,16);x.bezierCurveTo(-6,14,-9,2,0,-8);x.fill();B();x.moveTo(-6,38);x.lineTo(0,48);x.lineTo(6,38);S()}
 else if(k==='ميزان2'){B();x.arc(0,-50,5,0,7);S();B();x.moveTo(0,-45);x.lineTo(0,40);S();B();x.moveTo(-46,-34);x.quadraticCurveTo(0,-44,46,-34);S();[-1,1].forEach(d=>{const ex=d*46;B();x.arc(ex,-34,3,0,7);x.fill();B();x.moveTo(ex,-34);x.lineTo(ex-16,6);x.moveTo(ex,-34);x.lineTo(ex,6);x.moveTo(ex,-34);x.lineTo(ex+16,6);S();B();x.moveTo(ex-20,6);x.lineTo(ex+20,6);x.arc(ex,6,20,0,Math.PI);x.closePath();S()});B();x.moveTo(-6,30);x.lineTo(6,30);x.lineTo(10,40);x.lineTo(-10,40);x.closePath();S();B();x.roundRect(-22,40,44,6,2);S();B();x.roundRect(-30,46,60,6,2);S()}
 else if(k==='مطرقة'){x.save();x.translate(8,4);x.rotate(Math.PI/4.2);B();x.roundRect(-30,-44,60,26,6);S();B();x.moveTo(-30,-38);x.lineTo(-38,-38);x.lineTo(-38,-24);x.lineTo(-30,-24);x.moveTo(30,-38);x.lineTo(38,-38);x.lineTo(38,-24);x.lineTo(30,-24);S();B();x.roundRect(-4,-18,8,62,3);S();x.restore();B();x.roundRect(-6,34,56,12,4);S();B();x.moveTo(-14,48);x.lineTo(58,48);S()}
 else if(k==='شرعي'){B();for(let i=0;i<2;i++){x.save();x.rotate(i*Math.PI/4);x.rect(-31,-31,62,62);x.restore()}S();B();x.arc(0,0,19,0,7);S();B();x.arc(0,0,9,0,7);S();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;B();x.arc(46*Math.cos(a),46*Math.sin(a),2.6,0,7);x.fill()}}
 else if(k==='قانوني'){B();x.moveTo(0,-44);x.lineTo(0,38);x.moveTo(-22,42);x.lineTo(22,42);x.moveTo(-40,-30);x.lineTo(40,-30);S();B();x.arc(0,-44,5,0,7);S();[-1,1].forEach(d=>{B();x.moveTo(d*40,-30);x.lineTo(d*40-14,4);x.moveTo(d*40,-30);x.lineTo(d*40+14,4);S();B();x.moveTo(d*40-18,4);x.quadraticCurveTo(d*40,24,d*40+18,4);x.closePath();S()})}
 else if(k==='إنساني'){B();x.moveTo(-14,44);x.lineTo(-14,26);x.bezierCurveTo(-40,16,-44,-14,-34,-30);x.bezierCurveTo(-22,-50,14,-52,30,-34);x.bezierCurveTo(40,-22,38,-10,36,-2);x.lineTo(44,12);x.lineTo(36,14);x.lineTo(36,26);x.bezierCurveTo(36,32,30,34,22,32);x.lineTo(18,32);x.lineTo(18,44);S();const N=[[-14,-22],[8,-30],[18,-10],[-4,-4],[-20,0]];B();[[0,1],[1,2],[2,3],[3,0],[3,4],[4,0]].forEach(([a,b])=>{x.moveTo(N[a][0],N[a][1]);x.lineTo(N[b][0],N[b][1])});S();N.forEach(([a,b])=>{B();x.arc(a,b,4.2,0,7);x.fill()})}
 else if(k==='أسري'){const P=(px,py,r)=>{B();x.arc(px,py-r*1.5,r*.62,0,7);S();B();x.arc(px,py+r*.9,r*1.15,Math.PI*1.08,Math.PI*1.92);S()};P(-27,0,16);P(27,0,16);P(0,14,11);B();x.moveTo(0,-30);x.bezierCurveTo(-6,-38,-16,-33,-11,-24);x.lineTo(0,-14);x.lineTo(11,-24);x.bezierCurveTo(16,-33,6,-38,0,-30);x.fill()}
 else if(k==='مهاري'){B();x.arc(0,-12,26,Math.PI*.78,Math.PI*2.22);x.lineTo(10,20);x.lineTo(-10,20);x.closePath();S();B();x.moveTo(-10,27);x.lineTo(10,27);x.moveTo(-7,34);x.lineTo(7,34);S();B();x.moveTo(-7,-8);x.lineTo(0,-18);x.lineTo(7,-8);x.moveTo(0,-18);x.lineTo(0,14);S();[[-1,-1],[1,-1],[-1.35,.1],[1.35,.1],[0,-1.4]].forEach(([a,b])=>{B();x.moveTo(a*30,-12+b*30);x.lineTo(a*40,-12+b*40);S()})}
 else{B();x.moveTo(-34,-36);x.lineTo(34,-36);x.moveTo(-28,-28);x.lineTo(28,-28);x.moveTo(-22,-28);x.lineTo(-22,32);x.moveTo(22,-28);x.lineTo(22,32);x.moveTo(-8,-22);x.lineTo(-8,26);x.moveTo(8,-22);x.lineTo(8,26);x.moveTo(-30,32);x.lineTo(30,32);x.moveTo(-38,42);x.lineTo(38,42);S();B();x.moveTo(-36,-36);x.lineTo(0,-50);x.lineTo(36,-36);S()}
 x.restore()}
function socIco(x,k,cx,cy,col){x.save();x.translate(cx,cy);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2.4;x.lineCap='round';x.beginPath();
 if(k==='ig'){x.roundRect(-13,-13,26,26,8);x.stroke();x.beginPath();x.arc(0,0,6,0,7);x.stroke();x.beginPath();x.arc(7.5,-7.5,1.8,0,7);x.fill()}
 else if(k==='tt'){x.moveTo(3,-13);x.lineTo(3,6);x.stroke();x.beginPath();x.arc(-3,6,6,0,7);x.stroke();x.beginPath();x.moveTo(3,-13);x.quadraticCurveTo(5,-5,13,-4);x.stroke()}
 else{x.roundRect(-16,-11,32,22,7);x.stroke();x.beginPath();x.moveTo(-4,-5.5);x.lineTo(-4,5.5);x.lineTo(6,0);x.closePath();x.fill()}x.restore()}
const SIG_FONTS={a:{ar:'700 44px Amiri',en:'600 17px Cinzel',ls:'5px',dy:-2},b:{ar:'700 44px "Aref Ruqaa"',en:'600 21px "Cormorant Garamond"',ls:'4px',dy:-2},c:{ar:'600 40px "El Messiri"',en:'500 15px Montserrat',ls:'6px',dy:0},d:{ar:'500 36px Alexandria',en:'500 15px Montserrat',ls:'6px',dy:0}};let SIG_F='logo',SIG_EN=false;
function sigFooter(x,W,H,PAL){const F=SIG_FONTS[SIG_F]||SIG_FONTS.a,cy=H-172,FH=108,q=tintQuill(PAL.a,FH,PAL.al);
 const FA=SIG_EN?F.ar:F.ar.replace(/(\d+)px/,(m,n)=>Math.round(n*1.3)+'px');x.direction='rtl';x.textAlign='right';x.font=FA;const aw=x.measureText('يحيى الحربي').width;x.direction='ltr';x.font=F.en;x.letterSpacing=F.ls;const ew=SIG_EN?x.measureText('YAHYA ALHARBI').width:0;x.letterSpacing='0px';
 const LG=SIG_F==='logo'&&NAMEAR.naturalWidth,NH=56,nw=LG?Math.round(NAMEAR.naturalWidth*NH/NAMEAR.naturalHeight):0;const tw=LG?nw:Math.max(aw,ew),gap=24,tot=q.width+gap*2+2+tw,R=W/2+tot/2;
 x.save();x.shadowColor=PAL.a+'55';x.shadowBlur=9;x.drawImage(q,R-q.width,cy-FH/2,q.width,FH);x.restore();x.fillStyle=PAL.a+'88';x.fillRect(R-q.width-gap-2,cy-36,2,72);
 const tx=R-q.width-gap*2-2,cx2=tx-tw/2;if(LG){const o=document.createElement('canvas');o.width=nw;o.height=NH;const t=o.getContext('2d');t.drawImage(NAMEAR,0,0,nw,NH);t.globalCompositeOperation='source-in';t.fillStyle='#FFFFFF';t.fillRect(0,0,nw,NH);x.drawImage(o,tx-nw,cy-NH/2-8);x.save();x.direction='rtl';x.textAlign='right';x.font='600 25px "IBM Plex Sans Arabic"';const my=cy+50,WD=['حكمة','بناء','أثر'],ws=WD.map(w=>x.measureText(w).width),gp=(nw-ws[0]-ws[1]-ws[2])/2*.6,tot=ws[0]+ws[1]+ws[2]+gp*2;let px=tx-(nw-tot)/2;WD.forEach((w,k)=>{x.fillStyle=PAL.al;x.fillText(w,px,my);px-=ws[k];if(k<2){x.fillStyle=PAL.a;x.beginPath();x.arc(px-gp/2,my-8,3,0,7);x.fill();px-=gp}});x.restore()}else{x.textAlign='center';x.direction='rtl';x.fillStyle='#FFFFFF';x.font=FA;x.fillText('يحيى الحربي',cx2,cy+(SIG_EN?F.dy:18));
 if(SIG_EN){x.direction='ltr';x.fillStyle=PAL.al;x.font=F.en;x.letterSpacing=F.ls;x.fillText('YAHYA ALHARBI',cx2+parseFloat(F.ls)/2,cy+36);x.letterSpacing='0px';x.direction='rtl'}}
 // شريط الحسابات
 const sy=H-72;x.fillStyle='rgba(0,0,0,.38)';x.fillRect(0,sy,W,72);const sg=x.createLinearGradient(0,0,W,0);sg.addColorStop(0,'rgba(0,0,0,0)');sg.addColorStop(.5,PAL.a);sg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(0,sy,W,1.5);
 x.font='600 24px "IBM Plex Sans Arabic"';x.direction='ltr';x.textAlign='left';const h1='@yahya_alharbi84',h2='@yahya_alharbi',w1=x.measureText(h1).width,w2=x.measureText(h2).width,isz=34,sp=14,sep=46;
 const total=isz*2+8+sp+w1+sep+isz+sp+w2;let px=W/2-total/2;const my=sy+36;
 socIco(x,'ig',px+isz/2,my,PAL.al);px+=isz+8;socIco(x,'tt',px+isz/2,my,PAL.al);px+=isz+sp;x.fillStyle='rgba(255,255,255,.92)';x.fillText(h1,px,my+9);px+=w1;
 x.fillStyle=PAL.a;x.beginPath();x.arc(px+sep/2,my,3,0,7);x.fill();px+=sep;socIco(x,'yt',px+isz/2,my,PAL.al);px+=isz+sp;x.fillStyle='rgba(255,255,255,.92)';x.fillText(h2,px,my+9);
 x.direction='rtl';x.textAlign='center'}
async function drawCard(i,o={}){await loadF();const PAL=cardPal(i.field);const P=cardParts(i),ST=!!o.story,[c,x]=cvs(ST?1920:CH),W=CW,H=ST?1920:CH,T=ST?210:0,B=ST?240:0;
 x.fillStyle='#141619';x.fillRect(0,0,W,H);
 const orb=(cx,cy,r,col)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)};
 orb(W*.92,H*.08,620,(PAL.orb||PAL.a)+'8c');orb(W*.05,H*.95,700,PAL.b1+'cc');orb(W*.5,H*.5,500,'rgba(255,255,255,.04)');
 // شبكة نقاط خفيفة
 x.fillStyle='rgba(255,255,255,.05)';for(let a=60;a<W;a+=40)for(let b=60;b<H;b+=40){x.beginPath();x.arc(a,b,1.2,0,7);x.fill()}
 // بطاقة زجاجية
  // علامة مائية للتخصص
 const GK=cardGrp(i.field);if(GK==='شرعي')islamicBg(x,W,H,PAL.al,.30);x.save();x.globalAlpha=GK==='شرعي'?0:.22;x.translate(W*.80,H*.70);x.rotate(-.18);cardIcon(x,GK==='قانوني'?'ميزان2':GK,0,0,560,PAL.al,6);x.restore();
 const bx=70,by=T+176,bw=W-140,bh=H-T-B-176-268,hc=!!(P.cite||P.grade);x.fillStyle='rgba(255,255,255,.07)';x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1.5;x.beginPath();x.roundRect(bx,by,bw,bh,44);x.fill();x.stroke();
 let g=x.createLinearGradient(bx,by,bx,by+140);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw,140,44);x.fill();
 x.direction='rtl';x.textAlign='center';
 // الترويسة فوق البطاقة
 // شارة التخصص على حافة البطاقة
 {const mg=x.createLinearGradient(W/2,by-50,W/2,by+50);mg.addColorStop(0,PAL.b1);mg.addColorStop(1,'#141619');x.fillStyle=mg;x.beginPath();x.arc(W/2,by,50,0,7);x.fill();x.strokeStyle=PAL.a;x.lineWidth=2.5;x.stroke();cardIcon(x,GK,W/2,by,66,PAL.al,3.6)}
 {x.font='700 50px Amiri';x.fillStyle='#FFFFFF';x.fillText('معين المعرفة',W/2,T+88);const tw=x.measureText('معين المعرفة').width;x.fillStyle=PAL.a;[-1,1].forEach(d=>{x.fillRect(W/2+d*(tw/2+22)-(d<0?60:0),T+73,60,1.5);x.beginPath();x.arc(W/2+d*(tw/2+16),T+74,3,0,7);x.fill()})}
 x.fillStyle=PAL.al;x.font='600 26px "IBM Plex Sans Arabic"';x.fillText(P.kicker,W/2,by+92);
 let top=by+130;if(P.ttl){pill(x,W/2,top+10,P.ttl,'600 28px "IBM Plex Sans Arabic"',PAL.al,PAL.a+'2e',PAL.al+'99','center');top+=70}
 let NH=0,nL=null,nfs=25;const NF=n=>`500 ${n}px "IBM Plex Sans Arabic"`,nt=String(o.note||'').trim(),ntt=String(o.noteTitle||'').trim();
 if(nt){const calc=()=>{nL=wrapT(x,nt,NF(nfs),bw-150);NH=34+(ntt?46:0)+nL.reduce((a,l)=>a+(l?nfs*1.6:nfs*.6),0)};calc();while(NH>360&&nfs>20){nfs--;calc()}while(NH>360&&nL.length>1){nL.pop();NH=34+(ntt?46:0)+nL.reduce((a,l)=>a+(l?nfs*1.6:nfs*.6),0)}}
 const CBH=hc?150:0,bot=by+bh-48-(NH?NH+16:0),f=fitT(x,P.body,'"IBM Plex Sans Arabic"','700',bw-130,bot-top-CBH,ST?70:62,30,1.75);let y=top+(bot-top-f.h-CBH)/2+f.fs;
 x.fillStyle='#FFFFFF';x.font=`700 ${f.fs}px "IBM Plex Sans Arabic"`;f.ls.forEach(l=>{if(l)x.fillText(l,W/2,y);y+=l?f.fs*1.75:f.fs*.85});
 // التوثيق داخل البطاقة في مستطيل زجاجي
 if(hc){const fy=Math.min(bot-26,y-f.fs*1.75+f.fs*.35+112),cf='500 27px "IBM Plex Sans Arabic"',gf='600 24px "IBM Plex Sans Arabic"';x.font=cf;let cw=P.cite?x.measureText(P.cite).width:0;const maxC=bw-200;if(cw>maxC){let t=P.cite;while(x.measureText(t+'…').width>maxC&&t.length>4)t=t.slice(0,-1);P.cite=t+'…';cw=x.measureText(P.cite).width}
  x.font=gf;const gw=P.grade?x.measureText(P.grade).width+36:0,inner=gw+(P.grade&&P.cite?18:0)+cw,BW=inner+56,BH=66,L=W/2-BW/2;
  x.fillStyle=PAL.a;[-1,1].forEach(d=>{const ex=W/2+d*(inner/2+18);x.beginPath();x.arc(ex,fy,3,0,7);x.fill();x.fillRect(d<0?ex-44:ex+8,fy-.75,36,1.5)});
  let rx=W/2+inner/2;if(P.grade){x.fillStyle=PAL.al;x.beginPath();x.roundRect(rx-gw,fy-19,gw,38,19);x.fill();x.fillStyle='#141619';x.font=gf;x.textAlign='center';x.fillText(P.grade,rx-gw/2,fy+8);rx-=gw+18}
  if(P.cite){x.textAlign='right';x.direction='rtl';x.fillStyle='rgba(255,255,255,.92)';x.font=cf;x.fillText(P.cite,rx,fy+9)}x.textAlign='center'}
 // ملاحظة الإيضاح داخل البطاقة
 if(nL){let ny=by+bh-40-NH;const lw=bw-240;x.fillStyle=PAL.a;x.globalAlpha=.7;x.fillRect(W/2-lw/2,ny,lw,1.2);x.globalAlpha=1;x.beginPath();x.arc(W/2,ny+.6,4,0,7);x.fill();ny+=34;
  if(ntt){x.fillStyle=PAL.al;x.font='600 26px "IBM Plex Sans Arabic"';x.fillText(ntt,W/2,ny+20);ny+=46}
  x.fillStyle='rgba(255,255,255,.86)';x.font=NF(nfs);nL.forEach(l=>{if(l){x.fillText(l,W/2,ny+nfs);ny+=nfs*1.6}else ny+=nfs*.6})}
 // الشعار وشريط الحسابات
 sigFooter(x,W,H-B,PAL);
 return new Promise(r=>c.toBlob(r,o.jpeg?'image/jpeg':'image/png',.93))}
async function shareCard(i){
 const b=await drawCard(i);const f=new File([b],'فائدة.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 download('فائدة.png',b);toast('نُزّلت البطاقة')}
function packIdea(a){return `# حزمة لمختبر الأفكار — ${new Date().toLocaleDateString('ar')}
(مرسَلة من معين المعرفة. المطلوب: قيّم كل خاطرة، واربطها بسجل الخواطر، واقترح مخرجاً لكل منها.)

${a.map((i,n)=>`## خاطرة ${n+1}\n${i.text}\n- المجال: ${i.field} | الموضوع: ${i.topic||'-'} | الدرجة: ${i.degree}\n${srcLine(i)?'- المصدر: '+srcLine(i)+'\n':''}`).join('\n')}`}
function packContent(a){return `# حزمة لوكيل المحتوى العربي
المطلوب: حوّل الفوائد التالية إلى محتوى (اختر النمط المناسب: ريل / كاروسيل / كابشن / ستوري)، بلغتي المعتمدة، مع نسبة كل فائدة لمصدرها وعدم نسبة «خاطرتي» لأحد.

${a.map((i,n)=>`${n+1}. ${i.text}\n   [${i.field} · ${i.topic||'-'} · ${i.degree}${srcLine(i)?' · '+srcLine(i):''}]`).join('\n\n')}`}

/* ---------- نسخ التوثيق بالأساليب العلمية ---------- */
const CSTYLES=[['ar','حاشية عربية'],['apa','APA'],['chi','Chicago'],['osc','OSCOLA']];
let cpStyle=localStorage.getItem('cpstyle')||'ar';
const CNEED={ar:{'كتاب':['author','title'],'بحث/مقال':['author','title','journal'],'نص تشريعي':['law','art'],'حكم قضائي':['court','no'],'حديث':['src','no'],'آية':['sura','aya']},
 apa:{'كتاب':['author','title','year','publisher'],'بحث/مقال':['author','title','journal','year'],'نص تشريعي':['law','year'],'حكم قضائي':['court','no','year'],'حديث':['src','no'],'آية':['sura','aya']},
 chi:{'كتاب':['author','title','publisher','year'],'بحث/مقال':['author','title','journal','year'],'نص تشريعي':['law','year'],'حكم قضائي':['court','no','year'],'حديث':['src','no'],'آية':['sura','aya']},
 osc:{'كتاب':['author','title','publisher','year'],'بحث/مقال':['author','title','journal','year'],'نص تشريعي':['law','no','year'],'حكم قضائي':['court','no','year'],'حديث':['src','no'],'آية':['sura','aya']}};
const invName=n=>{n=String(n||'').trim();if(!n||n.includes('،')||n.includes(','))return n;const w=n.split(/\s+/);if(w.length<2||/^(ابن|أبو|ابو|أبي)$/.test(w[0]))return n;return w[w.length-1]+'، '+w.slice(0,-1).join(' ')};
function cite(i,st,bib){if(bib&&refHas(i.ref)&&['كتاب','بحث/مقال','محاضرة'].includes(i.type)){const r2=Object.assign({},i.ref,{author:invName(i.ref.author)});if(i.type==='كتاب'){r2.page='';r2.vol=''}i=Object.assign({},i,{ref:r2})}const r=i.ref||{},t=i.type,g=k=>String(r[k]||'').trim(),J=(...a)=>a.filter(Boolean).join('، '),P=(x,a,b)=>x?a+x+(b||''):'';
 if(!refHas(i.ref))return{txt:srcLine(i),miss:[],old:true};
 const need=t==='حديث'?(isSahih(g('src'))?['src','no']:['src','no','editor','grade']):((CNEED[st]||{})[t]||[]);const miss=need.filter(k=>!g(k)).map(k=>(refKeys(t).find(x=>x[0]===k)||[k,k])[1].replace(/\s*\(.*\)$/,''));
 const ed=g('edition')?'ط'+g('edition').replace(/^ط\s*/,''):'';let txt='';
 switch(t){
  case 'كتاب':
   if(st==='ar')txt=J(g('author'),g('title'),P(g('editor'),'تحقيق: '))+(g('publisher')||g('year')||ed?` (${[g('place')&&g('publisher')?g('place')+': '+g('publisher'):g('publisher')||g('place'),ed,g('year')].filter(Boolean).join('، ')})`:'')+(g('vol')||g('page')?'، '+J(P(g('vol'),'ج'),P(g('page'),'ص')):'')+'.';
   else if(st==='apa')txt=`${invName(g('author'))}. (${g('year')||'د.ت'}). ${g('title')}${g('editor')?` (تحقيق ${g('editor')})`:''}${ed?` (${ed})`:''}. ${g('publisher')}.`;
   else if(st==='chi'&&bib)txt=`${invName(g('author'))}. ${g('title')}.${g('editor')?' تحقيق '+g('editor')+'.':''}${ed?' '+ed+'.':''} ${[g('publisher'),g('year')].filter(Boolean).join('، ')}.`;
   else if(st==='chi')txt=J(g('author'),g('title'),P(g('editor'),'تحقيق '))+` (${[g('publisher'),g('year')].filter(Boolean).join('، ')})`+(g('vol')||g('page')?'، '+(g('vol')?g('vol')+': ':'')+g('page'):'')+'.';
   else txt=`${g('author')}، ${g('title')} (${[g('editor')?g('editor')+' محقق':'',ed,[g('publisher'),g('year')].filter(Boolean).join(' ')].filter(Boolean).join('، ')})`+(g('vol')?' ج'+g('vol')+'،':'')+(g('page')?' '+g('page'):'');break;
  case 'بحث/مقال':
   if(st==='apa')txt=`${invName(g('author'))}. (${g('year')||'د.ت'}). ${g('title')}. ${g('journal')}${g('vol')?'، '+g('vol'):''}${g('issue')?`(${g('issue')})`:''}${g('pages')?'، '+g('pages'):''}.${g('url')?' '+g('url'):''}`;
   else if(st==='chi'&&bib)txt=`${g('author')}. «${g('title')}». ${g('journal')}${g('vol')?' '+g('vol'):''}${g('issue')?'، ع '+g('issue'):''}${g('year')?` (${g('year')})`:''}${g('pages')?': '+g('pages'):''}.`;
   else if(st==='chi')txt=`${g('author')}، «${g('title')}»، ${g('journal')}${g('vol')?' '+g('vol'):''}${g('issue')?'، ع '+g('issue'):''}${g('year')?` (${g('year')})`:''}${g('pages')?': '+g('pages'):''}.`;
   else if(st==='osc')txt=`${g('author')}، «${g('title')}» (${g('year')}) ${g('vol')} ${g('journal')}${g('pages')?' '+g('pages'):''}`;
   else txt=J(g('author'),`«${g('title')}»`,g('journal'),P(g('vol'),'مج'),P(g('issue'),'ع'),g('year'),P(g('pages'),'ص'))+'.';break;
  case 'آية':txt=st==='apa'?`القرآن الكريم، ${g('sura').replace(/^سورة\s*/,'')}: ${g('aya')}.`:st==='ar'?`[${g('sura').replace(/^سورة\s*/,'')}: ${g('aya')}]`:`القرآن الكريم، سورة ${g('sura').replace(/^سورة\s*/,'')}، الآية ${g('aya')}.`;break;
  case 'حديث':txt=bib?(isSahih(g('src'))?hadSrc(g('src'))+'.':J(g('src'),g('editor')?'تحقيق: '+g('editor'):'')+'.'):hadCite(g);break;
  case 'نص تشريعي':{const L=g('law')+(g('no')?` رقم (${g('no')})`:'')+(g('year')?` لسنة ${g('year')}`:'');
   if(st==='osc')txt=`${g('law')}${g('no')?' رقم '+g('no'):''}${g('year')?' لسنة '+g('year'):''}${g('art')?'، م '+g('art'):''}${g('country')?` (${g('country')})`:''}`;
   else if(st==='apa')txt=`${L}${g('country')?'، '+g('country'):''} (${g('year')||'د.ت'})${g('art')?'، المادة '+g('art'):''}.`;
   else txt=`${g('art')?`المادة (${g('art')}) من `:''}${L}${g('country')?'، '+g('country'):''}.`;break}
  case 'حكم قضائي':{const n=g('no')?`الطعن رقم (${g('no')})`+(g('year')?` لسنة ${g('year')}`:''):'';
   if(st==='osc')txt=`${g('court')}، الطعن رقم ${g('no')} لسنة ${g('year')}${g('date')?` (جلسة ${g('date')})`:''}`;
   else if(st==='apa')txt=`${g('court')}، ${n} (${g('date')||g('year')}).`;
   else txt=J(g('court'),g('bench'),n,P(g('date'),'جلسة '))+'.';break}
  case 'محاضرة':txt=st==='apa'?`${g('author')}. (${g('date')||'د.ت'}). ${g('title')} [محاضرة]. ${g('event')}.${g('url')?' '+g('url'):''}`:J(g('author'),`«${g('title')}»`,P(g('event'),'محاضرة، '),g('date'),g('url'))+'.';break;
  case 'تغريدة':txt=st==='apa'?`${g('author')} [${g('handle')}]. (${g('date')||'د.ت'}). [تغريدة]. إكس.${g('url')?' '+g('url'):''}`:J(`${g('author')}${g('handle')?` (${g('handle')})`:''}`,'تغريدة على إكس',g('date'),g('url'))+'.';break;
  default:txt=srcLine(i)}
 txt=txt.replace(/\s+([،.)])/g,'$1').replace(/،\s*،/g,'،').replace(/\(\s*\)/g,'').replace(/\s{2,}/g,' ').replace(/^[،.\s]+/,'').trim();return{txt,miss,old:false}}

function sheetCopyMany(){const L=S.items.filter(i=>S.sel.has(i.id));if(!L.length){toast('حدّد فوائد أولاً');return}
 const C=L.map(i=>cite(i,cpStyle)),withRef=C.filter(c=>c.txt).length,miss=C.filter(c=>c.txt&&c.miss.length).length,old=C.filter(c=>c.old&&c.txt).length;
 const bibl=[...new Set(L.map(i=>cite(i,cpStyle,true).txt).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));const sn=CSTYLES.find(x=>x[0]===cpStyle)[1];
 openSheet(`<div class="hd"><h2>${ic('copy')} نسخ ${L.length} فوائد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">أسلوب التوثيق</label><div class="seg cpst">${CSTYLES.map(([k,n])=>`<span class="chip ${k===cpStyle?'on':''}" data-act="cp_style" data-id="__many" data-s="${k}">${n}</span>`).join('')}</div>
 <div class="cppv"><div class="cpl">قائمة المراجع (${bibl.length})</div><div class="cpt">${bibl.slice(0,3).map(esc).join('<br>')}${bibl.length>3?`<br><span class="muted">… (+${bibl.length-3})</span>`:''}${bibl.length?'':'<span class="muted">لا توثيق في الفوائد المحددة</span>'}</div>
 ${L.length-withRef?`<div class="cpmiss">بلا توثيق: ${L.length-withRef}، وتُنسخ نصوصها فقط.</div>`:''}${miss?`<div class="cpmiss">⚠️ مراجع تنقصها خانات لأسلوب ${sn}: ${miss}</div>`:''}${old?`<div class="cpmiss">مراجع نصية قديمة تُنسخ كما هي: ${old}</div>`:''}</div>
 <div class="cpopts">
  <button class="cpo" data-act="cp_do" data-id="__many" data-m="text"><b>النصوص فقط</b><small>النصوص (${L.length}) يفصل بينها سطر فارغ</small></button>
  <button class="cpo" data-act="cp_do" data-id="__many" data-m="both" ${withRef?'':'disabled'}><b>النصوص مع مراجعها</b><small>كل نص وتحته مرجعه بأسلوب ${sn}</small></button>
  <button class="cpo" data-act="cp_do" data-id="__many" data-m="ref" ${bibl.length?'':'disabled'}><b>قائمة المراجع فقط</b><small>المراجع (${bibl.length}) مرتبة هجائياً بلا تكرار</small></button></div>`)}
const cpBody=i=>{const b=mdPlain(bodyNoTitle(i)).replace(YTRE,'').trim(),t=String(i.title||'').replace(/…$/,'').trim();return t&&!b.startsWith(t)?t+'\n\n'+b:b};
function sheetCopy(id){const i=S.items.find(x=>x.id===id);if(!i)return;const c=cite(i,cpStyle);const body=cpBody(i);
 openSheet(`<div class="hd"><h2>${ic('copy')} نسخ</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">أسلوب التوثيق</label><div class="seg cpst">${CSTYLES.map(([k,n])=>`<span class="chip ${k===cpStyle?'on':''}" data-act="cp_style" data-id="${id}" data-s="${k}">${n}</span>`).join('')}</div>
 <div class="cppv"><div class="cpl">المرجع</div><div class="cpt">${c.txt?esc(c.txt):'<span class="muted">لا توثيق لهذه الفائدة بعد</span>'}</div>
 ${c.miss.length?`<div class="cpmiss">⚠️ ينقصه لأسلوب ${CSTYLES.find(x=>x[0]===cpStyle)[1]}: ${c.miss.map(esc).join('، ')}</div>`:''}${c.old&&c.txt?`<div class="cpmiss">التوثيق نصّي قديم، ويُنسخ كما هو. استعمل «فكّ التوثيق» في التعديل لضبطه بالأسلوب.</div>`:''}</div>
 <div class="cpopts">
  <button class="cpo" data-act="cp_do" data-id="${id}" data-m="text"><b>النص فقط</b><small>${esc(body.slice(0,70))}${body.length>70?'…':''}</small></button>
  <button class="cpo" data-act="cp_do" data-id="${id}" data-m="both" ${c.txt?'':'disabled'}><b>النص مع المرجع</b><small>النص، وتحته المرجع بأسلوب ${CSTYLES.find(x=>x[0]===cpStyle)[1]}</small></button>
  <button class="cpo" data-act="cp_do" data-id="${id}" data-m="ref" ${c.txt?'':'disabled'}><b>المرجع فقط</b><small>للصقه في حاشية البحث</small></button></div>`)}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('نُسخ ✓')}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('نُسخ ✓')}catch(_){toast('تعذّر النسخ')}ta.remove()}}
/* ---------- Google Drive backup ---------- */
const DRV={tok:null,exp:0,client:null};
function driveLoad(){return new Promise(r=>{if(window.google&&google.accounts)return r();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=r;document.head.appendChild(s)})}
async function driveConnect(){
 if(!CFG.GOOGLE_CLIENT_ID){toast('لم يُضبط معرّف Google في config.js');return}
 await driveLoad();
 DRV.client=google.accounts.oauth2.initTokenClient({client_id:CFG.GOOGLE_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.file',callback:async r=>{if(r.error){toast('تعذّر الربط بدرايف');return}DRV.tok=r.access_token;DRV.exp=Date.now()+(r.expires_in-60)*1000;localStorage.setItem('drive_ok','1');await driveBackup(true)}});
 DRV.client.requestAccessToken({prompt:localStorage.getItem('drive_ok')?'':'consent'})}
const dh=()=>({Authorization:'Bearer '+DRV.tok});
async function dFind(q){const r=await fetch('https://www.googleapis.com/drive/v3/files?fields=files(id,name)&q='+encodeURIComponent(q),{headers:dh()});const j=await r.json();return j.files||[]}
async function dFolder(){
 let id=localStorage.getItem('drive_folder');
 if(id){const r=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?fields=id,trashed',{headers:dh()});if(r.ok){const j=await r.json();if(!j.trashed)return id}}
 const f=await dFind("name='معين المعرفة' and mimeType='application/vnd.google-apps.folder' and trashed=false");
 if(f.length)id=f[0].id;else{const r=await fetch('https://www.googleapis.com/drive/v3/files',{method:'POST',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({name:'معين المعرفة',mimeType:'application/vnd.google-apps.folder'})});id=(await r.json()).id}
 localStorage.setItem('drive_folder',id);return id}
async function dPut(folder,name,mime,content){
 const ex=await dFind(`name='${name}' and '${folder}' in parents and trashed=false`);
 if(ex.length){const r=await fetch('https://www.googleapis.com/upload/drive/v3/files/'+ex[0].id+'?uploadType=media',{method:'PATCH',headers:{...dh(),'content-type':mime+'; charset=UTF-8'},body:content});if(!r.ok)throw new Error('patch '+r.status);return}
 const b='mustawda'+Date.now();const meta=JSON.stringify({name,parents:[folder]});
 const body=`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: ${mime}; charset=UTF-8\r\n\r\n${content}\r\n--${b}--`;
 const r=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{...dh(),'content-type':'multipart/related; boundary='+b},body});if(!r.ok)throw new Error('post '+r.status)}
async function driveBackup(manual){
 try{const f=await dFolder();
  await dPut(f,'فوائد.json','application/json',JSON.stringify(S.items,null,1));
  await dPut(f,'فوائد.md','text/markdown',toMD(S.items.slice(),'معين المعرفة ومداد العقل — يحيى الحربي'));
  localStorage.setItem('drive_last',String(Date.now()));if(manual)toast('حُفظت نسخة في درايف ✓');
 }catch(e){console.error(e);if(manual)toast('تعذّر الحفظ في درايف')}
 if($('#sheet').classList.contains('on')&&$('#drvst'))$('#drvst').textContent=driveStatus()}
function driveAuto(){if(DRV.tok&&Date.now()<DRV.exp)driveBackup(false)}
const driveStatus=()=>{const l=+localStorage.getItem('drive_last');return l?'آخر نسخة: '+new Date(l).toLocaleString('ar'):'لم تُحفظ نسخة بعد'}
/* ---------- استهلاك الخطة المجانية ---------- */
const LIM={db:500*1024*1024,media:1024*1024*1024};
let USAGE=(()=>{try{return JSON.parse(localStorage.getItem('usage')||'null')}catch(e){return null}})();
async function loadUsage(force){
 if(!cloud||!user)return;
 if(!force&&USAGE&&Date.now()-USAGE.t<6*3600e3)return;
 try{const {data,error}=await sb.rpc('usage_stats');if(error)return;
  USAGE={...data,t:Date.now()};localStorage.setItem('usage',JSON.stringify(USAGE));if(S.tab==='home')render()}catch(e){}
}
const fmtMB=b=>b>=1024**3?(b/1024**3).toFixed(2)+' غيغابايت':(b/1024**2).toFixed(b<10*1024**2?1:0)+' ميغابايت';
const usePct=()=>USAGE?{db:USAGE.db_bytes/LIM.db*100,media:USAGE.media_bytes/LIM.media*100}:null;
function usageWarn(){
 const p=usePct();if(!p)return '';
 const w=[];if(p.db>=80)w.push('قاعدة البيانات '+Math.round(p.db)+'%');if(p.media>=80)w.push('مخزن الوسائط '+Math.round(p.media)+'%');
 if(!w.length)return '';
 const full=p.db>=95||p.media>=95;
 return `<div class="card uwarn${full?' full':''}" data-act="settings"><b>${full?'⚠️ اقتربت من نهاية الخطة المجانية':'تنبيه: اقتربت من حد الخطة المجانية'}</b><div>${w.join(' · ')} — ${full?'حان وقت الترقية إلى الخطة المدفوعة (من 25 دولاراً شهرياً) أو تخفيف الوسائط.':'يُستحسن التفكير في الترقية أو الاعتماد على روابط يوتيوب للمقاطع.'}</div></div>`;
}
function usageCard(){
 if(!cloud)return '';
 if(!USAGE)return `<div class="card"><b>استهلاك الخطة المجانية</b><div style="color:var(--muted);font-size:14px;margin-top:4px">لم يُقَس بعد.</div><div class="row" style="margin-top:10px"><button class="btn" data-act="u_refresh">قياس الآن</button></div></div>`;
 const p=usePct(),bar=(n,v,used,lim)=>`<div class="ubar"><div class="ul"><span>${n}</span><span>${fmtMB(used)} من ${fmtMB(lim)}</span></div><div class="ut"><i style="width:${Math.min(100,Math.max(1,v))}%" class="${v>=95?'r':v>=80?'y':''}"></i></div></div>`;
 return `<div class="card"><b>استهلاك الخطة المجانية</b>${bar('قاعدة البيانات',p.db,USAGE.db_bytes,LIM.db)}${bar('الصور والفيديو',p.media,USAGE.media_bytes,LIM.media)}
 <div style="color:var(--muted);font-size:13px;margin-top:8px;line-height:1.8">${USAGE.notes} فائدة · ${USAGE.media_count} ملف وسائط · آخر قياس: ${new Date(USAGE.t).toLocaleString('ar')}<br>يظهر تنبيه في الرئيسية عند بلوغ 80% من أي حد.</div>
 <div class="row" style="margin-top:10px"><button class="btn" data-act="u_refresh">تحديث القياس</button></div></div>`;
}
/* ---------- النشر المباشر (إنستغرام وإكس) وقناة واتساب ---------- */
let GIPUB=null;let SOC=null,pubBlob=null,pubUrl='',storyBlob=null,storyUrl='',PUBUNDO=null;
async function socApi(op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch('/api/social',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op,...(body||{})})});
 let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||('خطأ '+r.status));return j}
async function socLoad(force){if(!cloud||!user)return null;if(SOC&&!force)return SOC;try{SOC=await socApi('config')}catch(e){SOC={err:e.message}}return SOC}
const rnd=n=>b64u(crypto.getRandomValues(new Uint8Array(n)));
async function socConnect(p){const c=await socLoad(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}
 if(p==='ig'){if(!c.ig.ready){toast('أضف IG_APP_SECRET (المفتاح السري لتطبيق Meta) في Vercel أولاً');return}
  const st='ig.'+rnd(12);localStorage.setItem('sc_state',st);
  location.href='https://www.facebook.com/dialog/oauth?'+new URLSearchParams({client_id:c.ig.app_id,config_id:c.ig.config_id,redirect_uri:c.redirect,response_type:'code',override_default_response_type:'true',state:st});return}
 if(!c.x.ready){toast('أضف X_CLIENT_ID و X_CLIENT_SECRET في Vercel أولاً');return}
 const ver=rnd(32),ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver))),st='x.'+ver;localStorage.setItem('sc_state',st);
 location.href='https://x.com/i/oauth2/authorize?'+new URLSearchParams({response_type:'code',client_id:c.x.client_id,redirect_uri:c.redirect,scope:'tweet.read tweet.write users.read media.write offline.access',state:st,code_challenge:ch,code_challenge_method:'S256'})}
function socHash(){const h=location.hash.slice(1);if(!/^(sc|sc_err)=/.test(h))return;const q=new URLSearchParams(h);history.replaceState(null,'',location.pathname+location.search);
 if(q.get('sc_err')){setTimeout(()=>toast('أُلغي الربط: '+q.get('sc_err')),800);return}
 try{localStorage.setItem('sc_pending',JSON.stringify({state:q.get('sc'),code:q.get('code'),t:Date.now()}))}catch(e){}}
socHash();
(()=>{const m=location.hash.match(/^#i=([^&]+)/);if(!m)return;history.replaceState(null,'',location.pathname+location.search);const id=decodeURIComponent(m[1]);const t=setInterval(()=>{if(S.items.some(x=>x.id===id)){clearInterval(t);sheetItem(id)}},500);setTimeout(()=>clearInterval(t),20000)})();
async function socFinish(){let p=null;try{p=JSON.parse(localStorage.getItem('sc_pending')||'null')}catch(e){}if(!p||!user||!cloud)return;localStorage.removeItem('sc_pending');
 if(Date.now()-p.t>600e3){toast('انتهت مهلة الربط، أعده من الإعدادات');return}
 const st=String(p.state||''),plat=st.split('.')[0],saved=localStorage.getItem('sc_state');localStorage.removeItem('sc_state');
 if(saved&&saved!==st){toast('رمز الربط لا يطابق؛ أعد المحاولة');return}
 try{if(plat==='n'){const r=await gApi('/api/gnb','exchange',{code:p.code});GNB=null;toast('رُبط NotebookLM ('+(r.username||'')+') ✓');return}if(plat==='g'){const r=await calApi('gcal_exchange',{code:p.code});CALST=null;toast('رُبط تقويم Google ('+(r.username||'')+') ✓');return}const r=plat==='x'?await socApi('x_exchange',{code:p.code,verifier:st.slice(2)}):await socApi('ig_exchange',{code:p.code});SOC=null;toast('رُبط '+(plat==='x'?'إكس':'إنستغرام')+' بحساب @'+(r.username||'')+' ✓')}
 catch(e){toast('تعذّر إكمال الربط: '+e.message)}}
function socCard(){if(!cloud||!user)return '';const c=SOC;
 const row=(p,n)=>{if(!c)return `<div class="kv"><span>${n}</span><span>…</span></div>`;if(c.err)return `<div class="kv"><span>${n}</span><span>تعذّر الفحص</span></div>`;const s=c[p];
  if(!s.ready)return `<div class="kv"><span>${n}</span><span style="color:var(--muted)">بانتظار مفاتيح التطبيق في Vercel</span></div>`;
  if(s.acc)return `<div class="kv"><span>${n}</span><span><bdi dir="ltr">@${esc(s.acc.username||'')}</bdi> · <a href="#" data-act="soc_off" data-p="${p}">فصل</a></span></div>`;
  return `<div class="kv"><span>${n}</span><span><button class="btn s" data-act="soc_on" data-p="${p}">ربط</button></span></div>`};
 return `<div class="card"><b>النشر المباشر</b><div style="color:var(--muted);font-size:13px;margin:4px 0 6px;line-height:1.8">تنشر من صفحة الفائدة إلى حسابك مباشرة. قناة واتساب تبقى بالمشاركة، لأن واتساب لا تتيح نشراً آلياً رسمياً في القنوات. أجرِ الربط من متصفح سفاري أو الحاسوب إن لم يكتمل من التطبيق المثبّت.</div>${row('ig',brandIc('ig','sm')+' إنستغرام')}${row('x',brandIc('x','sm')+' إكس')}</div>`}
const xLen=t=>[...String(t).replace(/https?:\/\/\S+/g,'x'.repeat(23))].length;
const xSplit=t=>String(t).split(/\n\s*---\s*\n/).map(s=>s.trim()).filter(Boolean);
function xAuto(t){const parts=[];let cur='';String(t).replace(/\n{2,}/g,'\n').split(/(?<=[.!؟?:؛\n])\s*/).forEach(s=>{s=s.trim();if(!s)return;const tr=cur?cur+' '+s:s;if(xLen(tr)<=270){cur=tr;return}
 if(cur)parts.push(cur);while(xLen(s)>270){const a=[...s];let k=268;const sp=a.slice(0,268).lastIndexOf(' ');if(sp>150)k=sp;parts.push(a.slice(0,k).join('').trim()+'…');s=a.slice(k).join('').trim()}cur=s});if(cur)parts.push(cur);return parts}
function cardText(i){const b=bodyNoTitle(i).replace(YTRE,'').trim();let t=b;if([...b].length>300){t=b.slice(0,270);t=t.slice(0,Math.max(t.lastIndexOf(' '),200))+'…'}return (i.title?i.title+'\n\n':'')+t}
function igCaption(i){const P=cardParts(i),tg=t=>'#'+String(t).trim().replace(/\s+/g,'_');
 const cite=[P.cite,P.grade?'('+P.grade+')':''].filter(Boolean).join(' ');
 const tags=['معين_المعرفة',i.notebook||i.field,i.topic?i.topic.split('>').pop():'','يحيى_الحربي'].filter(Boolean).map(tg);
 return [(i.title&&!P.body.startsWith(i.title)?i.title:''),P.body,cite?'📚 '+cite:'',[...new Set(tags)].join(' ')].filter(Boolean).join('\n\n').slice(0,2200)}
function pubText(i){const b=bodyNoTitle(i).replace(YTRE,'').trim(),cit=citation(i);return (i.title?i.title+'\n\n':'')+b+(cit?'\n\n'+cit:'')}
function sheetPub(id){const i=S.items.find(x=>x.id===id);if(!i)return;if(isVault(i)){toast('محتوى الرفوف الخاصة لا يُنشر');return}const c=SOC||{};
 const st=p=>{const s=c[p];return !s||c.err?'':s.acc?`<span class="pst ok"><bdi dir="ltr">@${esc(s.acc.username||'')}</bdi></span>`:`<span class="pst">غير مربوط · <a href="#" data-act="settings">اربطه</a></span>`};
 const on=p=>c[p]&&c[p].acc;const full=pubText(i),imgs=(i.media||[]).filter(m=>m.k==='img'&&m.p&&/\.jpe?g$/i.test(m.p));
 const xs=xAuto(full);
 openSheet(`<div class="hd"><h2>النشر على المنصات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div id="pubprev"></div>
 <div class="card pub"><div class="ph"><b>ملاحظاتك قبل النشر</b><span class="pst">اختياري</span></div>${S.aiOn?genSel('p'):''}
  <textarea id="p_note" class="f" style="min-height:90px;font-family:inherit;font-size:16px" placeholder="اكتب ما تريد إضافته أو تعديله، مثل: عرّف كلمة «الرفق» وأضف جملة عن أثره في البيت، أو: اختصر الكابشن واحذف الوسوم"></textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${S.aiOn?`<button class="btn s" data-act="p_note" data-id="${id}">${ic('spark')} نفّذ ملاحظاتي</button><button class="btn g" data-act="p_undo" data-id="${id}" id="p_undo" style="display:none">تراجع</button>`:'<span class="spnote">فعّل الذكاء الاصطناعي من الإعدادات لتنفيذ الملاحظات.</span>'}</div>
  <div id="p_sum" class="spnote"></div></div>
 <div class="card pub"><div class="ph"><b>${brandIc('x','sm')} إكس</b>${st('x')}</div>
  <textarea id="p_x" class="f" style="min-height:150px;font-family:inherit;font-size:16px">${esc(xs.join('\n---\n'))}</textarea><div id="xcnt" class="spnote"></div><label class="spnote" style="display:flex;gap:8px;align-items:center;margin-top:6px"><input type="checkbox" id="p_ximg" checked> أرفق صورة البطاقة بالتغريدة الأولى</label>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${S.aiOn?`<button class="btn g" data-act="p_ai" data-k="tweet" data-id="${id}">${ic('spark')} تغريدة</button><button class="btn g" data-act="p_ai" data-k="thread" data-id="${id}">${ic('spark')} سلسلة</button>`:''}<button class="btn s" data-act="p_x" data-id="${id}" ${on('x')?'':'disabled'}>انشر على إكس</button></div></div>
 <div class="card pub"><div class="ph"><b>${brandIc('ig','sm')} إنستغرام</b>${st('ig')}</div>
  <div class="seg" style="display:flex;gap:8px;margin-bottom:8px"><button class="btn s" style="flex:1" data-act="p_fmt" data-f="post" data-id="${id}" id="p_fpost">بوست (4:5)</button><button class="btn g" style="flex:1" data-act="p_fmt" data-f="story" data-id="${id}" id="p_fstory">ستوري (9:16)</button></div>
  <div id="p_imgw" class="pimg"><div class="spnote">جارٍ تجهيز البطاقة…</div></div>${GX_ON?`
  <button class="btn g w" style="width:100%;margin:6px 0" data-act="p_gen" data-id="${id}">🎨 بدّلها بصورة مولّدة (Nano Banana)</button>`:''}
  <div id="p_notew"><div class="spnote" style="margin-bottom:4px">ملاحظة داخل البطاقة (تظهر في صورة إنستغرام وإكس)</div>
   <input id="p_cnt" class="f" style="font-family:inherit;font-size:16px;margin-bottom:6px" placeholder="عنوان الملاحظة، مثل: معاني الكلمات"><textarea id="p_cnb" class="f" style="min-height:80px;font-family:inherit;font-size:16px" placeholder="نص قصير يظهر أسفل البطاقة"></textarea>
   <div class="row" style="margin-top:6px"><button class="btn g" data-act="p_slidere" data-id="${id}">حدّث البطاقة</button></div></div>
  ${imgs.length?`<label class="pchk"><input type="checkbox" id="p_withimg"> أضف صور الفائدة (${imgs.length}) بعد البطاقة كشرائح</label>`:''}
  <div id="p_storynote" class="spnote" style="display:none">الستوري يُنشر صورةً فقط بلا كابشن، ويختفي بعد 24 ساعة. الملاحظة داخل البطاقة تظهر فيه.</div>
  <textarea id="p_ig" class="f" style="min-height:140px;font-family:inherit;font-size:16px">${esc(igCaption(i))}</textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${S.aiOn?`<button class="btn g" data-act="p_ai" data-k="igcap" data-id="${id}">${ic('spark')} صياغة الكابشن</button>`:''}<button class="btn s" data-act="p_ig" data-id="${id}" ${on('ig')?'':'disabled'}>انشر على إنستغرام</button></div></div>
 <div class="card pub"><div class="ph"><b>${brandIc('wa','sm')} قناة «مودة ورحمة» على واتساب</b></div>
  <textarea id="p_wa" class="f" style="min-height:120px;font-family:inherit;font-size:16px">${esc(full)}</textarea>
  <label class="pchk"><input type="checkbox" id="p_waimg" checked> أرفق صورة البطاقة</label>
  <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn s" data-act="p_wa">${ic('share')} مشاركة إلى واتساب</button><button class="btn g" data-act="p_wacopy">${ic('copy')} نسخ النص</button><a class="btn g" href="${WA_CH}" target="_blank" rel="noopener">افتح القناة ↗</a></div>
  <div class="spnote">اضغط «مشاركة»، ثم اختر واتساب، ثم قناة «مودة ورحمة الثقافية»، ثم أرسل. وإن لم يظهر النص مع الصورة فقد نسخه التطبيق: الصقه في خانة التعليق.</div></div>`);
 const ta=$('#p_x'),cnt=()=>{const t=xSplit(ta.value);const bad=t.filter(s=>xLen(s)>280).length;$('#xcnt').innerHTML=`${t.length>1?t.length+' تغريدات (افصل بينها بسطر ---)':'تغريدة واحدة'} · ${t.map(s=>xLen(s)).join(' / ')} حرفاً${bad?` · <b style="color:#ef4444">${bad} تتجاوز 280</b>`:''}`};ta.oninput=cnt;cnt();
 pubBlob=null;if(pubUrl){URL.revokeObjectURL(pubUrl);pubUrl=''}PUBUNDO=null;storyBlob=null;if(storyUrl){URL.revokeObjectURL(storyUrl);storyUrl=''}IGFMT='post';
 const gp=GIPUB;GIPUB=null;(gp?Promise.resolve(gp):drawCard(i,{jpeg:true,text:cardText(i)})).then(b=>{pubBlob=b;pubUrl=URL.createObjectURL(b);const w=$('#p_imgw');if(w)w.innerHTML=`<img src="${pubUrl}" alt="">`+(gp?'<div class="spnote">صورة مولّدة بـ Nano Banana · «حدّث البطاقة» يعيد بطاقة التطبيق</div>':'')});
 if(sb)sb.from('social_posts').select('platform,url,created_at').eq('item_id',id).order('created_at',{ascending:false}).limit(6).then(({data})=>{const el=$('#pubprev');if(el&&data&&data.length)el.innerHTML=`<div class="card" style="padding:8px 16px">${data.map(p=>`<div class="kv"><span>نُشرت على ${p.platform==='x'?'إكس':'إنستغرام'} · ${new Date(p.created_at).toLocaleDateString('ar')}</span><span>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">عرض ↗</a>`:''}</span></div>`).join('')}</div>`});
 if(!SOC)socLoad().then(()=>{const h=$('#sheet .hd h2');if(h&&h.textContent==='النشر على المنصات'&&SOC&&!SOC.err)sheetPub(id)})}
const FOCI=['نفسي','شرعي','فكري','أسري','اجتماعي','مهاري','قانوني'];
const genPref=()=>{let g;try{g=JSON.parse(localStorage.getItem('genPref')||'null')}catch(e){}g=g||{};if(!['general','deep'].includes(g.depth))g.depth='general';if(!['short','detail','wide'].includes(g.len))g.len='detail';if(!Array.isArray(g.focus))g.focus=[];return g};
const gpSave=g=>{try{localStorage.setItem('genPref',JSON.stringify(g))}catch(e){}};
function genSel(px){const g=genPref(),opt=(k,v,t)=>`<option value="${v}" ${g[k]===v?'selected':''}>${t}</option>`;
 return `<div class="two"><div><label class="l" style="margin-top:0">الطرح</label><select class="f" id="${px}_len" data-gp="len">${opt('len','short','مختصر')}${opt('len','detail','مفصّل')}${opt('len','wide','موسّع')}</select></div><div><label class="l" style="margin-top:0">العمق</label><select class="f" id="${px}_depth" data-gp="depth">${opt('depth','general','عام')}${opt('depth','deep','عميق · نموذج أقوى')}</select></div></div>
 <label class="l">زاوية المنشور <small style="opacity:.7">(اختر واحدة أو أكثر، أو اتركها للتلقائي)</small></label><div class="row" id="${px}_focus" style="flex-wrap:wrap;gap:6px">${FOCI.map(f=>`<span class="chip ${g.focus.includes(f)?'on':''}" data-act="gp_focus" data-v="${f}">${f}</span>`).join('')}</div>`}
function autoFocus(i){const g=i?cardGrp(i.field):'';if(g==='إنساني')return /اجتماع/.test(i.field)?'اجتماعي':'نفسي';return FOCI.includes(g)?g:''}
function genOpts(px,i){const g=genPref();const box=$('#'+px+'_focus');let focus=box?[...box.querySelectorAll('.chip.on')].map(c=>c.dataset.v):g.focus;if(!focus.length){const a=autoFocus(i);focus=a?[a]:[]}
 const d=$('#'+px+'_depth'),l=$('#'+px+'_len');return {depth:d?d.value:g.depth,len:l?l.value:g.len,focus}}
document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.gp;if(!k)return;const g=genPref();g[k]=e.target.value;gpSave(g)});
async function pubAI(d,el){const i=S.items.find(x=>x.id===d.id);const old=el.innerHTML;el.disabled=true;el.textContent='جارٍ الصياغة…';
 try{const t=String(await ai('generate',{kind:d.k,...genOpts('p',i),items:[{text:i.text,source:i.source,author:i.author,volume:i.volume,degree:i.degree,topic:i.topic}]})).trim();
  if(d.k==='igcap')$('#p_ig').value=t.slice(0,2200);else{const ta=$('#p_x');ta.value=d.k==='thread'?xSplit(t.replace(/\n-{3,}\n/g,'\n---\n')).join('\n---\n'):t;ta.oninput()}}
 catch(e){toast('تعذّرت الصياغة: '+e.message)}el.disabled=false;el.innerHTML=old}
let IGFMT='post';
async function drawSlide(i){const t=$('#p_cnt').value.trim(),b=$('#p_cnb').value.trim(),O={jpeg:true,text:cardText(i),noteTitle:t,note:b};
 pubBlob=await drawCard(i,O);if(pubUrl)URL.revokeObjectURL(pubUrl);pubUrl=URL.createObjectURL(pubBlob);
 if(IGFMT==='story'){storyBlob=await drawCard(i,{...O,story:true});if(storyUrl)URL.revokeObjectURL(storyUrl);storyUrl=URL.createObjectURL(storyBlob)}
 const w=$('#p_imgw');if(w)w.innerHTML=`<img src="${IGFMT==='story'?storyUrl:pubUrl}" alt=""${IGFMT==='story'?' style="max-width:62%;margin:0 auto 8px"':''}>`}
async function pubFmt(d){const i=S.items.find(x=>x.id===d.id);IGFMT=d.f;
 $('#p_fpost').className='btn '+(IGFMT==='post'?'s':'g');$('#p_fstory').className='btn '+(IGFMT==='story'?'s':'g');
 const st=IGFMT==='story';$('#p_storynote').style.display=st?'':'none';$('#p_ig').style.display=st?'none':'';const wi=$('#p_withimg');if(wi)wi.closest('label').style.display=st?'none':'';
 const btn=document.querySelector('[data-act="p_ig"]');if(btn)btn.textContent=st?'انشر ستوري على إنستغرام':'انشر على إنستغرام';
 const w=$('#p_imgw');if(w)w.innerHTML='<div class="spnote">جارٍ تجهيز البطاقة…</div>';await drawSlide(i)}
async function pubNote(d,el){const i=S.items.find(x=>x.id===d.id);const note=$('#p_note').value.trim();if(!note){toast('اكتب ملاحظتك أولاً');return}
 const old=el.innerHTML;el.disabled=true;el.textContent='جارٍ التنفيذ…';const P=cardParts(i);
 PUBUNDO={wa:$('#p_wa').value,ig:$('#p_ig').value,x:$('#p_x').value,st:$('#p_cnt').value,sb:$('#p_cnb').value};
 try{const j=parseJSON(await ai('pubnote',{...genOpts('p',i),text:pubText(i),cite:P.cite,grade:P.grade,caption:$('#p_ig').value,x:$('#p_x').value,note}));if(!j)throw new Error('رد غير مفهوم');
  if(j.caption){$('#p_ig').value=String(j.caption).slice(0,2200);$('#p_wa').value=$('#p_ig').value.split('\n').filter(l=>!/^\s*#/.test(l)).join('\n').replace(/\n{3,}/g,'\n\n').trim()}
  if(j.x){$('#p_x').value=xSplit(String(j.x).replace(/\n-{3,}\n/g,'\n---\n')).join('\n---\n');$('#p_x').oninput()}
  $('#p_cnt').value=j.note_title||'';$('#p_cnb').value=j.card_note||'';await drawSlide(i);
  $('#p_sum').textContent=(j.summary?'✓ '+j.summary+' — ':'')+'راجع النصوص والصور أدناه، وعدّل ما شئت، ثم انشر.';$('#p_undo').style.display=''}
 catch(e){toast('تعذّر التنفيذ: '+e.message);PUBUNDO=null}el.disabled=false;el.innerHTML=old}
async function pubUndo(d){if(!PUBUNDO)return;const i=S.items.find(x=>x.id===d.id);$('#p_ig').value=PUBUNDO.ig;$('#p_wa').value=PUBUNDO.wa;$('#p_x').value=PUBUNDO.x;$('#p_x').oninput();$('#p_cnt').value=PUBUNDO.st;$('#p_cnb').value=PUBUNDO.sb;await drawSlide(i);PUBUNDO=null;$('#p_undo').style.display='none';$('#p_sum').textContent='أُعيدت النصوص كما كانت.'}
async function upPub(blob){const tmp=`${user.id}/pub/${uid()}.jpg`;const up=await sb.storage.from('media').upload(tmp,blob,{contentType:'image/jpeg',upsert:false});if(up.error)throw new Error(up.error.message);return tmp}
async function pubX(d,el){const tw=xSplit($('#p_x').value);if(!tw.length){toast('النص فارغ');return}if(tw.some(s=>xLen(s)>280)){toast('في السلسلة تغريدة تتجاوز 280 حرفاً');return}
 const acc=SOC&&SOC.x&&SOC.x.acc;if(!confirm(`سيُنشر الآن علناً على حساب @${acc?acc.username:''} في إكس: ${tw.length>1?'سلسلة من '+tw.length+' تغريدات':'تغريدة واحدة'}. متابعة؟`))return;
 el.disabled=true;el.textContent='جارٍ النشر…';
 try{let image_url=null;if($('#p_ximg')&&$('#p_ximg').checked&&pubBlob){const tmp=`${user.id}/pub/${uid()}.jpg`;const up=await sb.storage.from('media').upload(tmp,pubBlob,{contentType:'image/jpeg',upsert:false});if(up.error)throw new Error(up.error.message);const {data:su,error:se}=await sb.storage.from('media').createSignedUrl(tmp,3600);if(se)throw new Error(se.message);image_url=su.signedUrl}
  const images=tw.map(()=>[]);if(image_url)images[0].push(image_url);
  const r=await socApi('x_post',{tweets:tw,item_id:d.id,images});toast('نُشرت على إكس ✓');sheetPub(d.id);if(r.url)setTimeout(()=>{if(confirm('فتح المنشور في إكس؟'))window.open(r.url,'_blank')},300)}
 catch(e){toast('تعذّر النشر: '+e.message);el.disabled=false;el.textContent='انشر على إكس'}}
async function pubIG(d,el){if(IGFMT==='story')return pubStory(d,el);if(!pubBlob){toast('البطاقة لم تجهز بعد');return}const i=S.items.find(x=>x.id===d.id);const cap=$('#p_ig').value.trim();
 const acc=SOC&&SOC.ig&&SOC.ig.acc;const withImg=$('#p_withimg')&&$('#p_withimg').checked;
 const multi=withImg;if(!confirm(`سيُنشر الآن علناً على حساب @${acc?acc.username:''} في إنستغرام${multi?' (منشور بعدة شرائح)':''}. متابعة؟`))return;
 el.disabled=true;el.textContent='جارٍ الرفع والنشر…';const tmp=`${user.id}/pub/${uid()}.jpg`;let tmp2=null;
 try{const up=await sb.storage.from('media').upload(tmp,pubBlob,{contentType:'image/jpeg',upsert:false});if(up.error)throw new Error(up.error.message);
  const paths=[tmp].concat(withImg?(i.media||[]).filter(m=>m.k==='img'&&m.p&&/\.jpe?g$/i.test(m.p)).map(m=>m.p).slice(0,9):[]);
  const {data,error}=await sb.storage.from('media').createSignedUrls(paths,3600);if(error)throw new Error(error.message);
  const r=await socApi('ig_publish',{images:data.map(x=>x.signedUrl),caption:cap,alt:(i.title||'')+' — '+cardText(i).slice(0,300),item_id:d.id});
  toast('نُشرت على إنستغرام ✓');sheetPub(d.id);if(r.url)setTimeout(()=>{if(confirm('فتح المنشور في إنستغرام؟'))window.open(r.url,'_blank')},300)}
 catch(e){toast('تعذّر النشر: '+e.message);el.disabled=false;el.textContent='انشر على إنستغرام'}
 finally{sb.storage.from('media').remove([tmp].concat(tmp2?[tmp2]:[]))}}
const WA_CH='https://whatsapp.com/channel/0029VbBZ72h9Gv7U3dl7ep04';
async function pubStory(d,el){if(!storyBlob){toast('الستوري لم يجهز بعد');return}const acc=SOC&&SOC.ig&&SOC.ig.acc;
 if(!confirm(`سيُنشر الآن ستوري علناً على حساب @${acc?acc.username:''} في إنستغرام، ويبقى 24 ساعة. متابعة؟`))return;
 el.disabled=true;el.textContent='جارٍ الرفع والنشر…';let tmp=null;
 try{tmp=await upPub(storyBlob);const {data,error}=await sb.storage.from('media').createSignedUrl(tmp,3600);if(error)throw new Error(error.message);
  const r=await socApi('ig_publish',{story:true,images:[data.signedUrl],item_id:d.id});toast('نُشر الستوري على إنستغرام ✓');IGFMT='post';sheetPub(d.id);if(r.url)setTimeout(()=>{if(confirm('فتح الستوري في إنستغرام؟'))window.open(r.url,'_blank')},300)}
 catch(e){toast('تعذّر النشر: '+e.message);el.disabled=false;el.textContent='انشر ستوري على إنستغرام'}
 finally{if(tmp)sb.storage.from('media').remove([tmp])}}
async function pubWA(){const t=$('#p_wa').value;const img=$('#p_waimg')&&$('#p_waimg').checked&&pubBlob;
 if(img){const f=new File([pubBlob],'معين-المعرفة.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{});
  try{await navigator.share({files:[f],text:t});toast('إن لم يظهر النص مع الصورة فهو منسوخ: الصقه في التعليق');return}catch(e){if(e.name==='AbortError')return}}}
 if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(t)}catch(e){}location.href='https://wa.me/?text='+encodeURIComponent(t)}
/* ---------- التدوين السريع والأرشفة الذكية ---------- */
const QN_NB='الأفكار السريعة';const FU_NB='أفكار للمتابعة';
const isQuick=i=>i&&i.source_app==='quick';
let QSUG=(()=>{try{return JSON.parse(localStorage.getItem('qsug')||'{}')}catch(e){return {}}})();
const qsSave=()=>{try{localStorage.setItem('qsug',JSON.stringify(QSUG))}catch(e){}};
const shelfList=()=>SHELVES.map(d=>({n:d.n,nb:[...new Set([...d.nb,...S.items.filter(i=>i.field===d.n).map(i=>i.notebook).filter(Boolean)])].filter(n=>n!==QN_NB)}));
/* ---------- دستور التصنيف: تعريف كل مكتبة ورف وحدوده (قابل للتعديل من الإعدادات) ---------- */
const CLS_DEF={
'الشريعة الإسلامية':{_:'العلوم الشرعية: القرآن والسنة والفقه والعقيدة وأقوال السلف.',
 'التفسير والتدبر':['آية أو آيات مع تفسيرها أو تدبرها أو وقفات عندها.','الآية المستشهد بها في شأن أسري ← الأسرة › إشراقات أسرية في القرآن. الدعاء القرآني ← الأدعية والأذكار.'],
 'الحديث النبوي':['نص حديث نبوي أو شرحه أو قصة من السنة.','قول صحابي أو تابعي ← آثار الصحابة والسلف.'],
 'آثار الصحابة والسلف':['أقوال الصحابة والتابعين وأئمة العلماء المتقدمين ومواقفهم، منسوبة إليهم.','قول معاصر أو حكمة بلا قائل سلفي ← الآداب والرقائق › الحِكم والأمثال. موعظة قلبية بلا نسبة ← الزهد والرقائق.'],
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
 'إشراقات أسرية في القرآن':['آية قرآنية في سياق أسري مع تأمل أسري فيها.',''],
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
 return `<div class="sec"><span>ملاحظات بانتظار الأرشفة (${q.length})</span></div>${q.slice(0,6).map(i=>`<div class="card qni">${AUD_RE.test(i.text)?'':`<div class="qnx" data-act="open" data-id="${i.id}">${esc(String(i.text).slice(0,180))}${String(i.text).length>180?'…':''}</div>`}${(i.media||[]).filter(m=>m.k==='aud').map(m=>`<div class="maud">🎙️ <audio controls preload="metadata" data-sp="${esc(m.p)}"></audio>${m.d?`<span>${fmtDur(m.d)}</span>`:''}</div>`).join('')}
 <div class="qnf"><span class="qnd">← ${qnDest(i.id)}</span><span class="qna"><button class="qib" data-act="qn_cp" data-id="${i.id}" aria-label="نسخ" title="نسخ">${ic('copy')}</button><button class="qib d" data-act="qn_del" data-id="${i.id}" aria-label="حذف" title="حذف">${ic('trash')}</button><button class="btn s" data-act="qn_arch" data-id="${i.id}">${ic('spark')} أرشفة ونقل</button></span></div></div>`).join('')}${q.length>6?`<div class="spnote" style="text-align:center">و${q.length-6} أخرى في صندوق الأفكار › ${QN_NB}</div>`:''}`}
function qnBox(){return `<div class="card qn"><textarea id="qn_t" class="qnt" rows="2" placeholder="دوّن فكرة أو ملاحظة سريعة…">${esc(S.qdraft||'')}</textarea>
 <div class="qnb"><button class="qmic ${REC?'on':''}" data-act="qn_mic" aria-label="تسجيل ملاحظة صوتية">${ic('mic')}</button><span class="qhint">${REC?'● '+fmtDur((Date.now()-REC.t0)/1000)+' — اضغط للإيقاف والحفظ':'سجّل ملاحظة صوتية أو اكتب'}</span><button class="btn s" data-act="qn_save">حفظ</button></div></div>
 <div id="qnlist">${qnList()}</div>`}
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
  if(dur<1||!chunks.length){toast('التسجيل قصير جداً');return}const type=(mr.mimeType||mt||'audio/webm').split(';')[0];await qnSaveAudio(new Blob(chunks,{type}),type,dur)};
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
 <label class="l" style="margin-top:10px">النص بعد التحرير</label><textarea id="a_text" class="f serif" style="min-height:220px;font-size:19px;line-height:1.9">${esc(j.text)}</textarea>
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
/* ---------- المراجعة المتباعدة: FSRS (افتراضياً) أو SM-2 ---------- */
const DAY=864e5,MIN=6e4;
const SRSD={algo:'fsrs',ret:0.9,newDay:20,revDay:200,learn:[1,10],relearn:[10],grad:1,easy:4,ease:2.5,easyBonus:1.3,hard:1.2,minEase:1.3,maxIvl:36500};
const srsCfg=()=>{let loc={};try{loc=JSON.parse(localStorage.getItem('srscfg')||'{}')}catch(e){}return Object.assign({},SRSD,PREFS.srs||loc)};
function srsDays(){let a=[];try{a=JSON.parse(localStorage.getItem('srsdays')||'[]')}catch(e){}return [...new Set(a.concat(PREFS.srsDays||[]))].sort((x,y)=>x-y).slice(-400)}
function srsMigrate(){let ch=false;try{const loc=JSON.parse(localStorage.getItem('srscfg')||'null');if(loc&&!PREFS.srs){PREFS.srs=loc;ch=true}}catch(e){}const d=srsDays();if(d.length!==(PREFS.srsDays||[]).length){PREFS.srsDays=d;ch=true}if(ch&&cloud&&user)prefsSave()}
const sod=(t=Date.now())=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const eod=()=>sod()+DAY-1;
const inDeck=(i,deck)=>{if(!deck)return true;const [f,nb]=deck.split('|');return i.field===f&&(!nb||i.notebook===nb)};
const studyable=i=>!isQuick(i)&&i.srs!=='susp';
function srsQueue(deck){const c=srsCfg(),now=Date.now(),E=eod(),T=sod();
 const pool=S.items.filter(i=>studyable(i)&&inDeck(i,deck));
 const learn=pool.filter(i=>(i.srs==='learn'||i.srs==='relearn')&&i.next<=now+20*MIN).sort((a,b)=>a.next-b.next);
 const revAll=pool.filter(i=>i.srs==='review'&&i.next<=E).sort((a,b)=>a.next-b.next);
 const revDone=S.items.filter(i=>i.lst>=T&&i.srs==='review'&&i.fst<T).length;
 const rev=revAll.slice(0,Math.max(0,c.revDay-revDone));
 const newToday=S.items.filter(i=>i.fst>=T).length;
 const nw=pool.filter(i=>i.srs==='new').sort((a,b)=>a.created-b.created).slice(0,Math.max(0,c.newDay-newToday));
 return {learn,rev,nw,total:learn.length+rev.length+nw.length,newLeft:pool.filter(i=>i.srs==='new').length}}
function due(){return [...Array(srsQueue('').total)]}
function nextCard(q){const now=Date.now();const l=q.learn.filter(i=>i.next<=now);if(l.length)return l[0];
 // تناوب بين الجديد والمراجعة كما في أنكي
 if(q.rev.length&&(!q.nw.length||(S.revCount||0)%4!==3))return q.rev[0];if(q.nw.length)return q.nw[0];if(q.rev.length)return q.rev[0];return q.learn[0]||null}
const fuzz=d=>d<3?d:Math.round(d*(0.95+Math.random()*0.1));
/* FSRS-5: نموذج الذاكرة بثلاثة مكونات (الاستقرار، والصعوبة، واحتمال التذكر) */
const FW=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const F_DEC=-0.5,F_FAC=19/81;
const fClampD=d=>Math.min(10,Math.max(1,d));
const fR=(t,S)=>Math.pow(1+F_FAC*t/S,F_DEC);
const fIvl=(S,r)=>Math.max(1,S/F_FAC*(Math.pow(r,1/F_DEC)-1));
const fS0=g=>Math.max(0.1,FW[g-1]);
const fD0=g=>fClampD(FW[4]-Math.exp(FW[5]*(g-1))+1);
const fDn=(D,g)=>{const d1=D+(-FW[6]*(g-3))*(10-D)/9;return fClampD(FW[7]*fD0(4)+(1-FW[7])*d1)};
const fSucc=(D,S,R,g)=>S*(1+Math.exp(FW[8])*(11-D)*Math.pow(S,-FW[9])*(Math.exp(FW[10]*(1-R))-1)*(g===2?FW[15]:1)*(g===4?FW[16]:1));
const fFail=(D,S,R)=>Math.min(S,FW[11]*Math.pow(D,-FW[12])*(Math.pow(S+1,FW[13])-1)*Math.exp(FW[14]*(1-R)));
const fShort=(S,g)=>S*Math.exp(FW[17]*(g-3+FW[18]));
function fsInit(i){if(i.fs_s>0&&i.fs_d>0)return {S:i.fs_s,D:i.fs_d};if((i.srs==='review'||i.srs==='relearn')&&i.ivl>0){return {S:Math.max(0.5,i.ivl),D:fClampD(5+(2.5-(i.ease||2.5))*4)}}return null}
function fsrsNext(i,g){const c=srsCfg(),now=Date.now(),r=Math.min(0.97,Math.max(0.7,+c.ret||0.9));
 const o={srs:i.srs||'new',step:i.step||0,ease:i.ease||c.ease,ivl:i.ivl||0,lapses:i.lapses||0,reps:(i.reps||0)+1};
 let st=fsInit(i);const days=i.lst?Math.max(0,(now-i.lst)/DAY):0;
 if(!st){st={S:fS0(g),D:fD0(g)}}
 else if(days<1&&o.srs!=='review'){st={S:fShort(st.S,g),D:fDn(st.D,g)}}
 else{const R=fR(Math.max(days,0.01),st.S);st=g===1?{S:fFail(st.D,st.S,R),D:fDn(st.D,g)}:{S:fSucc(st.D,st.S,R,g),D:fDn(st.D,g)}}
 st.S=Math.min(36500,Math.max(0.1,st.S));o.fs_s=Math.round(st.S*100)/100;o.fs_d=Math.round(st.D*100)/100;o.ease=Math.round((2.5-(st.D-5)/4)*100)/100;
 const learning=o.srs==='new'||o.srs==='learn',steps=learning?c.learn:c.relearn;const toReview=()=>{let iv=Math.min(c.maxIvl,Math.round(fIvl(st.S,r)));if(g===4)iv=Math.max(iv,2);o.srs='review';o.step=0;o.ivl=fuzz(iv);o.next=sod()+o.ivl*DAY+4*3600e3};
 if(o.srs==='review'){if(g===1){o.lapses++;o.srs='relearn';o.step=0;o.ivl=Math.max(1,Math.round(fIvl(st.S,r)));o.next=now+c.relearn[0]*MIN;return o}
  let iv=Math.round(fIvl(st.S,r));const cur=i.ivl||1;if(g===2)iv=Math.max(Math.min(iv,Math.round(cur*1.2)+1),cur>1?cur:1);if(g===3)iv=Math.max(iv,cur+1);if(g===4)iv=Math.max(iv,cur+2);
  o.ivl=Math.min(c.maxIvl,fuzz(iv));o.next=sod()+o.ivl*DAY+4*3600e3;return o}
 if(o.srs==='new'){o.srs='learn';o.step=0}
 if(g===1){o.step=0;o.next=now+steps[0]*MIN}
 else if(g===2){const a=steps[o.step]||steps[0],b=steps[o.step+1];o.next=now+Math.round((b?(a+b)/2:a*1.5))*MIN}
 else if(g===3){o.step++;if(o.step>=steps.length)toReview();else o.next=now+steps[o.step]*MIN}
 else toReview();
 return o}
// يحسب الحالة التالية للبطاقة بحسب التقدير: 1 إعادة، 2 صعب، 3 جيد، 4 سهل
function srsNext(i,g){if(srsCfg().algo!=='sm2')return fsrsNext(i,g);const c=srsCfg(),now=Date.now();const o={srs:i.srs||'new',step:i.step||0,ease:i.ease||c.ease,ivl:i.ivl||0,lapses:i.lapses||0,reps:(i.reps||0)+1};
 const learning=o.srs==='new'||o.srs==='learn',steps=learning?c.learn:c.relearn;
 if(learning||o.srs==='relearn'){
  if(o.srs==='new'){o.srs='learn';o.step=0}
  if(g===1){o.step=0;o.next=now+steps[0]*MIN}
  else if(g===2){const a=steps[o.step]||steps[0],b=steps[o.step+1];o.next=now+Math.round((b?(a+b)/2:a*1.5))*MIN}
  else if(g===3){o.step++;if(o.step>=steps.length){if(o.srs==='relearn'){o.srs='review';o.ivl=Math.max(1,o.ivl)}else{o.srs='review';o.ivl=c.grad}o.step=0;o.next=sod()+o.ivl*DAY+4*3600e3}else o.next=now+steps[o.step]*MIN}
  else{const iv=o.srs==='relearn'?Math.max(o.ivl+1,1):c.easy;o.srs='review';o.ivl=iv;o.step=0;o.next=sod()+iv*DAY+4*3600e3}
  return o}
 // بطاقة في المراجعة
 const late=Math.max(0,(now-i.next)/DAY);
 if(g===1){o.lapses++;o.ease=Math.max(c.minEase,o.ease-0.2);o.ivl=1;o.srs='relearn';o.step=0;o.next=now+c.relearn[0]*MIN;return o}
 let iv;if(g===2){o.ease=Math.max(c.minEase,o.ease-0.15);iv=Math.max(o.ivl+1,o.ivl*c.hard)}
 else if(g===3){iv=Math.max(o.ivl+1,(o.ivl+late/2)*o.ease)}
 else{o.ease+=0.15;iv=Math.max(o.ivl+2,(o.ivl+late)*o.ease*c.easyBonus)}
 o.ivl=Math.min(c.maxIvl,fuzz(Math.round(iv)));o.next=sod()+o.ivl*DAY+4*3600e3;return o}
function fmtIvl(ms){const m=ms/MIN;if(m<60)return m<1.5?'دقيقة':Math.round(m)+' د';const h=m/60;if(h<20)return Math.round(h)+' ساعة';const d=Math.round(ms/DAY);if(d<=1)return 'يوم';if(d===2)return 'يومان';if(d<=10)return d+' أيام';if(d<31)return d+' يوماً';const mo=Math.round(d/30.4*10)/10;if(mo<12)return mo+' شهر';return Math.round(d/36.5)/10+' سنة'}
const ivlLabel=(i,g)=>{const o=srsNext(i,g);return fmtIvl(o.next-Date.now())};
let srsUndo=null;
function srsGrade(id,g){const i=S.items.find(x=>x.id===id);if(!i)return;srsUndo={id,prev:{fs_s:i.fs_s,fs_d:i.fs_d,srs:i.srs,step:i.step,ease:i.ease,ivl:i.ivl,lapses:i.lapses,reps:i.reps,next:i.next,fst:i.fst,lst:i.lst}};
 const wasState=i.srs;const o=srsNext(i,g);Object.assign(i,o);const now=Date.now();if(!i.fst)i.fst=now;i.lst=now;if(wasState==='review')S.revCount=(S.revCount||0)+1;
 S.rv={show:false,typed:''};save();render();
 if(sb&&user)sb.from('srs_log').insert({item_id:id,grade:g,state:wasState,ivl:o.ivl,at:now}).then(()=>{})}
function srsUndoLast(){if(!srsUndo)return;const i=S.items.find(x=>x.id===srsUndo.id);if(i){Object.assign(i,srsUndo.prev);save();S.rv={show:false,typed:''};S.rvForce=i.id;render();toast('تراجعت عن آخر تقدير')}srsUndo=null}
function srsStats(){const T=sod();const st={nw:0,learn:0,young:0,mature:0,susp:0};S.items.filter(i=>!isQuick(i)).forEach(i=>{if(i.srs==='susp')st.susp++;else if(i.srs==='new')st.nw++;else if(i.srs!=='review')st.learn++;else if(i.ivl>=21)st.mature++;else st.young++});
 st.today=S.items.filter(i=>i.lst>=T).length;
 let streak=0;try{const days=srsDays();const set=new Set(days);let d=sod();if(!set.has(d))d-=DAY;while(set.has(d)){streak++;d-=DAY}}catch(e){}st.streak=streak;return st}
function markStudyDay(){try{const a=srsDays(),t=sod();if(a.includes(t))return;a.push(t);const L=a.slice(-400);localStorage.setItem('srsdays',JSON.stringify(L));PREFS.srsDays=L;prefsSave()}catch(e){}}
function deckRows(){const rows=[{k:'',n:'كل المكتبات',e:'🧠'}];SHELVES.forEach(d=>{if(S.items.some(i=>i.field===d.n&&studyable(i)))rows.push({k:d.n,n:d.n,e:libE(d.n)})});
 return rows.map(r=>{const q=srsQueue(r.k);return `<div class="deck ${S.deck===r.k?'on':''}" data-act="rv_deck" data-k="${esc(r.k)}"><span class="dn">${r.e} ${esc(r.n)}</span><span class="dc"><b class="cn">${q.nw.length}</b><b class="cl">${q.learn.length}</b><b class="cr">${q.rev.length}</b></span></div>`}).join('')}
/* ---------- مثير البطاقة: سؤال أو حجب عبارة ---------- */
const rvBody=i=>bodyNoTitle(i).replace(YTRE,'').trim();
const PR_INF=new Set();
function prOk(i){const p=i.pr;if(!p)return false;if(p.k==='c')return !!p.h&&rvBody(i).includes(p.h);return p.k==='q'&&!!p.q}
function prLocal(i){const b=rvBody(i);const W=[...b.matchAll(/\S+/g)];if(W.length>=4&&W.length<=70){const st=Math.floor(W.length*0.6),a=W[st].index,e=W[W.length-1].index+W[W.length-1][0].length;return {k:'c',h:b.slice(a,e),m:'local',at:Date.now()}}
 return {k:'q',q:'ما خلاصة هذه الفائدة'+(i.topic?' في «'+i.topic.split('>').pop().trim()+'»':i.notebook?' من رف «'+i.notebook+'»':'')+'؟',m:'local',at:Date.now()}}
function prFind(b,h){if(!h)return '';if(b.includes(h))return h;const strip=x=>x.replace(/[\u064B-\u0652\u0670\u0640]/g,'');const sb2=strip(b),sh=strip(h).trim();const k=sb2.indexOf(sh);if(k<0)return '';
 let n=-1,a=-1,e=-1;for(let j=0;j<b.length;j++){if(!/[\u064B-\u0652\u0670\u0640]/.test(b[j]))n++;if(n===k&&a<0)a=j;if(n===k+sh.length-1){e=j+1;break}}return a>=0&&e>a?b.slice(a,e):''}
async function prGen(list,avoid){list=list.filter(i=>i&&!isVault(i)&&!PR_INF.has(i.id));if(!list.length)return 0;list.forEach(i=>PR_INF.add(i.id));let n=0;
 try{const j=parseJSON(await ai('rvp',{items:list.map((i,k)=>({c:k+1,ty:i.type,nb:i.notebook||i.field,h:i.title||'',t:rvBody(i),av:avoid&&avoid[i.id]||''}))}));
  (j&&j.r||[]).forEach(x=>{const i=list[+x.c-1];if(!i)return;let p=null;if(x.k==='c'){const h=prFind(rvBody(i),String(x.h||'').trim());if(h)p={k:'c',h,m:'ai',at:Date.now()}}if(!p&&x.q)p={k:'q',q:String(x.q).trim().slice(0,300),m:'ai',at:Date.now()};if(p){i.pr=p;n++}})}
 catch(e){}finally{list.forEach(i=>PR_INF.delete(i.id))}
 list.forEach(i=>{if(!prOk(i)&&!(avoid&&avoid[i.id]))i.pr=prLocal(i)});save();return n}
let PR_BUSY=false;
async function rvPrefetch(q){if(PR_BUSY)return;const L=[].concat(q.learn,q.rev,q.nw).filter(i=>!prOk(i)&&!isVault(i)).slice(0,10);if(!L.length)return;
 if(!S.aiOn){L.forEach(i=>i.pr=prLocal(i));save();if(S.tab==='review'&&S.rvOn&&!S.rv.show)render();return}
 PR_BUSY=true;try{await prGen(L)}finally{PR_BUSY=false}if(S.tab==='review'&&S.rvOn&&!S.rv.show)render()}
function prMask(i){const b=rvBody(i),p=i.pr;const k=b.indexOf(p.h);return esc(b.slice(0,k))+'<span class="rvgap" style="width:'+Math.min(14,Math.max(3,Math.round([...p.h].length*0.55)))+'em"></span>'+esc(b.slice(k+p.h.length))}
function prMark(i){const b=rvBody(i),p=i.pr;if(!p||p.k!=='c'||!b.includes(p.h))return linkify(b);const k=b.indexOf(p.h);return linkify(b.slice(0,k))+'<mark class="rvhit">'+esc(p.h)+'</mark>'+linkify(b.slice(k+p.h.length))}
function sheetPrEdit(id){const i=S.items.find(x=>x.id===id);if(!i)return;const p=prOk(i)?i.pr:{k:'q',q:''};
 openSheet(`<div class="hd"><h2>تعديل البطاقة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">نوع الاختبار</label><select id="pr_k" class="f"><option value="q" ${p.k==='q'?'selected':''}>سؤال</option><option value="c" ${p.k==='c'?'selected':''}>حجب عبارة من النص</option></select>
 <div id="pr_qw"><label class="l">السؤال</label><textarea id="pr_q" class="f" rows="3">${esc(p.k==='q'?p.q:'')}</textarea></div>
 <div id="pr_cw"><label class="l">العبارة التي تُحجب (انسخها من النص كما هي)</label><input id="pr_h" class="f" value="${esc(p.k==='c'?p.h:'')}"><div class="spnote" style="margin:6px 0 0">النص: ${esc(rvBody(i).slice(0,400))}</div></div></div>
 <button class="btn w" data-act="pr_save" data-id="${id}">${ic('check')} حفظ</button>`);
 const k=$('#pr_k'),sw=()=>{$('#pr_qw').style.display=k.value==='q'?'':'none';$('#pr_cw').style.display=k.value==='c'?'':'none'};k.onchange=sw;sw()}
function vReview(){S.rv=S.rv||{show:false,typed:''};
 if(!S.rvOn){const st=srsStats(),q=srsQueue(S.deck||'');const c=srsCfg();
  return `<div class="sec"><span>المراجعة المتباعدة</span><a data-act="rv_cfg">الإعدادات</a></div>
  <div class="card srsst"><div><b>${st.today}</b><span>بطاقة اليوم</span></div><div><b>${st.streak}</b><span>أيام متتالية</span></div><div><b>${st.mature}</b><span>راسخة</span></div><div><b>${st.nw}</b><span>لم تُدرس</span></div></div>
  <div class="card" style="padding:6px 14px"><div class="deck hd2"><span>المجموعة</span><span class="dc"><b class="cn">جديد</b><b class="cl">تعلّم</b><b class="cr">مراجعة</b></span></div>${deckRows()}</div>
  ${q.total?`<button class="btn w" style="width:100%;margin-top:6px" data-act="rv_start">${ic('play')} ابدأ الدراسة (${q.total})</button>`:`<div class="empty" style="padding:18px 0">${ic('check').replace('class="i"','class="i" style="width:40px;height:40px;color:var(--ok)"')}<div style="margin-top:6px;font-weight:600;color:var(--ink)">أنجزت مراجعة اليوم في هذه المجموعة</div>${q.newLeft?`بقي ${q.newLeft} بطاقة جديدة؛ تُعرض ${c.newDay} منها كل يوم.`:''}</div>`}
  <div class="spnote">كل فائدة بطاقة: يُعرض عليك سؤال عنها، أو نصها وقد حُجبت عبارته الجوهرية، فتستحضر الجواب، ثم تكشف الجواب وتقيّم تذكّرك، فيحدد البرنامج موعد ظهورها التالي بخوارزمية ${c.algo==='sm2'?'أنكي (SM-2)':'FSRS التي تقدّر احتمال تذكرك لكل بطاقة وتعيدها قبل أن تنساها بقليل، عند نسبة تذكر '+Math.round((+c.ret||0.9)*100)+'%'}: ما تتقنه يتباعد، وما تنساه يعود قريباً.</div>`}
 const q=srsQueue(S.deck||'');let i=S.rvForce?S.items.find(x=>x.id===S.rvForce):nextCard(q);S.rvForce=null;
 if(!i){S.rvOn=false;markStudyDay();return `<div class="empty">${ic('check').replace('class="i"','class="i" style="width:44px;height:44px;color:var(--ok)"')}<div style="margin-top:8px;font-size:18px;font-weight:600;color:var(--ink)">أحسنت، أنهيت جلسة اليوم</div><a data-act="rv_home" style="color:var(--primary);cursor:pointer">العودة إلى المجموعات</a></div>`}
 if(q.learn.length&&!q.rev.length&&!q.nw.length&&i.next>Date.now()&&!S.rv.show){const w=Math.ceil((i.next-Date.now())/MIN);return `<div class="empty">بقيت بطاقات في مرحلة التعلّم، أقربها بعد ${w} دقيقة.<div class="row" style="justify-content:center;margin-top:12px"><button class="btn s" data-act="rv_now" data-id="${i.id}">اعرضها الآن</button><button class="btn g" data-act="rv_home">لاحقاً</button></div></div>`}
 const isNew=i.srs==='new';const body=bodyNoTitle(i).replace(YTRE,'').trim();const show=S.rv.show;
 return `<div class="rvtop"><span class="dc"><b class="cn ${isNew?'u':''}">${q.nw.length}</b><b class="cl ${i.srs==='learn'||i.srs==='relearn'?'u':''}">${q.learn.length}</b><b class="cr ${i.srs==='review'?'u':''}">${q.rev.length}</b></span><span class="rvx"><a data-act="rv_undo" ${srsUndo?'':'style="opacity:.35;pointer-events:none"'}>تراجع</a> · <a data-act="rv_home">إنهاء</a></span></div>
 <div class="card rvc"><div class="rvbc">${libE(i.field)} ${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${i.topic?' › '+esc(i.topic.split('>').pop().trim()):''}</div>
 ${(()=>{const ok=prOk(i),p=i.pr;if(!ok&&!show)setTimeout(()=>rvPrefetch(q),0);else setTimeout(()=>rvPrefetch(q),400);
  if(show)return `${ok&&p.k==='q'?`<div class="rvpq">${esc(p.q)}</div>`:''}<div class="rvq"><span class="emo">${icoH(i.icon)}</span>${esc(i.title||autoTitle(i.text))}</div>${S.rv.typed?`<div class="rvmine"><b>ما تذكّرتَه:</b> ${esc(S.rv.typed)}</div>`:''}<div class="rvhr"></div><div class="serif rva">${ok?prMark(i):linkify(body)}</div>${srcLine(i)?`<div class="rvsrc">— ${esc(srcLine(i))}</div>`:''}`;
  if(!ok)return `<div class="rvwait">يجهّز سؤال البطاقة…</div>`;
  return (p.k==='c'?`<div class="rvhint">ما العبارة المحجوبة؟</div><div class="serif rva">${prMask(i)}</div>`:`<div class="rvhint">أجب من ذاكرتك:</div><div class="rvq">${esc(p.q)}</div>`)+`<textarea id="rv_typed" class="f" rows="2" placeholder="اكتب ما تتذكره (اختياري)" style="margin-top:12px">${esc(S.rv.typed)}</textarea>`})()}</div>
 ${show?`<div class="rvb">${[[1,'إعادة','again'],[2,'صعب','hard'],[3,'جيد','good'],[4,'سهل','easy']].map(([g,n,c])=>`<button class="${c}" data-act="rv_g" data-id="${i.id}" data-g="${g}"><small>${ivlLabel(i,g)}</small>${n}</button>`).join('')}</div>`
 :`<button class="btn w" style="width:100%" data-act="rv_show">إظهار الجواب</button>`}
 <div class="rvfoot">${prOk(i)?`<a data-act="pr_new" data-id="${i.id}">${i.pr.k==='c'?'عبارة أخرى':'سؤال آخر'}</a> · <a data-act="pr_edit" data-id="${i.id}">تعديل البطاقة</a> · `:''}<a data-act="open" data-id="${i.id}">فتح الفائدة</a> · <a data-act="rv_susp" data-id="${i.id}">استبعاد من المراجعة</a></div>`}
function sheetSrsCfg(){const c=srsCfg();openSheet(`<div class="hd"><h2>إعدادات المراجعة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">الخوارزمية</label><select id="s_algo" class="f"><option value="fsrs" ${c.algo!=='sm2'?'selected':''}>FSRS — تتعلم نمط ذاكرتك (الأحدث)</option><option value="sm2" ${c.algo==='sm2'?'selected':''}>SM-2 — أنكي الكلاسيكية</option></select>
 <label class="l">نسبة التذكر المطلوبة (لـFSRS)</label><select id="s_ret" class="f">${[0.8,0.85,0.9,0.93,0.95].map(v=>`<option value="${v}" ${Math.abs((+c.ret||0.9)-v)<0.001?'selected':''}>${Math.round(v*100)}%${v===0.9?' (موصى بها)':v>0.9?' — مراجعات أكثر':' — مراجعات أقل'}</option>`).join('')}</select>
 <label class="l">بطاقات جديدة في اليوم</label><input id="s_new" class="f" type="number" min="0" max="500" value="${c.newDay}">
 <label class="l">حد المراجعات في اليوم</label><input id="s_rev" class="f" type="number" min="10" max="2000" value="${c.revDay}">
 <label class="l">خطوات التعلّم بالدقائق</label><input id="s_learn" class="f" value="${c.learn.join(' ')}">
 <label class="l">الفاصل عند التخرّج (أيام، لـSM-2)</label><input id="s_grad" class="f" type="number" min="1" value="${c.grad}">
 <label class="l">الفاصل عند «سهل» (أيام، لـSM-2)</label><input id="s_easy" class="f" type="number" min="1" value="${c.easy}">
 <div class="spnote">القيم الافتراضية هي قيم أنكي نفسها. البطاقات المستبعدة: ${S.items.filter(i=>i.srs==='susp').length}${S.items.some(i=>i.srs==='susp')?` · <a href="#" data-act="rv_unsusp">أعدها كلها</a>`:''}</div>
 <div class="row" style="margin-top:12px"><button class="btn w" data-act="rv_cfgsave">حفظ</button><button class="btn g" data-act="rv_reset">إعادة الافتراضي</button></div></div>`)}
document.addEventListener('keydown',e=>{if(S.tab!=='review'||!S.rvOn||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
 if(!S.rv.show&&(e.key===' '||e.key==='Enter')){e.preventDefault();A.rv_show()}else if(S.rv.show&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`[data-act=rv_g][data-g="${e.key}"]`);b&&b.click()}});
/* ---------- التقويم: الإضافة والتذكيرات ---------- */
const icsEsc=t=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
const icsDT=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
const icsDate=d=>`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
function buildICS(e){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Moeen//Ar','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:${uid()}@mustawda-alfawaid`,`DTSTAMP:${icsDT(new Date())}`];
 if(e.allDay){L.push(`DTSTART;VALUE=DATE:${icsDate(e.start)}`,`DTEND;VALUE=DATE:${icsDate(new Date(e.start.getTime()+DAY))}`)}else{L.push(`DTSTART:${icsDT(e.start)}`,`DTEND:${icsDT(new Date(e.start.getTime()+e.dur*MIN))}`)}
 L.push(`SUMMARY:${icsEsc(e.title)}`);if(e.notes)L.push(`DESCRIPTION:${icsEsc(e.notes)}`);if(e.url)L.push(`URL:${e.url}`);if(e.rrule)L.push(`RRULE:FREQ=${e.rrule}`);
 if(e.alarm!==''&&e.alarm!=null){L.push('BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${icsEsc(e.title)}`,`TRIGGER:-PT${+e.alarm}M`,'END:VALARM')}
 L.push('END:VEVENT','END:VCALENDAR');return L.join('\r\n')}
function sheetEvent(pre){pre=pre||{};const d=new Date(Date.now()+3600e3);d.setMinutes(0,0,0);if(pre.date)d.setTime(pre.date);
 const loc=x=>new Date(x.getTime()-x.getTimezoneOffset()*MIN).toISOString().slice(0,16);
 openSheet(`<div class="hd"><h2>${pre.title?'تذكير بالفائدة':'حدث أو تذكير جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l">العنوان</label><input id="e_t" class="f" value="${esc(pre.title||'')}" placeholder="مثال: جلسة توجيه أسري">
 <label class="l">الموعد</label><input id="e_d" class="f" type="datetime-local" value="${loc(d)}">
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="e_all"> طوال اليوم</label>
 <div class="two"><div><label class="l">المدة</label><select id="e_dur" class="f"><option value="15">15 دقيقة</option><option value="30" ${pre.title?'selected':''}>30 دقيقة</option><option value="60" ${pre.title?'':'selected'}>ساعة</option><option value="90">ساعة ونصف</option><option value="120">ساعتان</option></select></div>
 <div><label class="l">التنبيه</label><select id="e_al" class="f"><option value="">بلا تنبيه</option><option value="0" ${pre.title?'selected':''}>عند الموعد</option><option value="10">قبل 10 دقائق</option><option value="30" ${pre.title?'':'selected'}>قبل 30 دقيقة</option><option value="60">قبل ساعة</option><option value="1440">قبل يوم</option></select></div></div>
 <label class="l">التكرار</label><select id="e_rr" class="f"><option value="">مرة واحدة</option><option value="DAILY">يومياً</option><option value="WEEKLY">أسبوعياً</option><option value="MONTHLY">شهرياً</option></select>
 <label class="l">ملاحظات</label><textarea id="e_n" class="f" style="min-height:80px;font-family:inherit">${esc(pre.notes||'')}</textarea></div>
 <div class="card"><label class="l" style="margin-top:0">يُضاف إلى</label><select id="e_to" class="f">${calTargets().map(([k,n])=>`<option value="${k}" ${(localStorage.getItem('calTarget')||'')===k?'selected':''}>${n}</option>`).join('')}</select>
 <div class="spnote">${calTargets().length>1?'تقويما Google و iCloud يُضاف إليهما مباشرة دون تأكيد.':'اربط Google أو iCloud من الإعدادات لتُضاف المواعيد مباشرة؛ وإلى ذلك الحين يفتح الجهاز نافذة «إضافة إلى التقويم» فتؤكد.'}</div></div>
 <button class="btn w" style="width:100%" data-act="ev_add">${ic('check')} أضِف إلى التقويم</button>`);
 if(!CALST&&cloud&&user)calStatus().then(()=>{const el=$('#e_to');if(el)el.innerHTML=calTargets().map(([k,n])=>`<option value="${k}" ${(localStorage.getItem('calTarget')||'')===k?'selected':''}>${n}</option>`).join('')});
 if(pre.url)$('#e_t').dataset.url=pre.url}
async function evAdd(){const t=$('#e_t').value.trim();if(!t){toast('اكتب عنوان الحدث');return}const v=$('#e_d').value;if(!v){toast('حدد الموعد');return}
 const start=new Date(v);const ev={title:t,start,allDay:$('#e_all').checked,dur:+$('#e_dur').value,alarm:$('#e_al').value,rrule:$('#e_rr').value,notes:$('#e_n').value.trim(),url:$('#e_t').dataset.url||''};
 const to=($('#e_to')||{}).value||'file';try{localStorage.setItem('calTarget',to)}catch(e){}
 if(to==='google'||to==='icloud'){const b=$('[data-act=ev_add]');b.disabled=true;b.textContent='جارٍ الإضافة…';
  try{const r=await calApi('add',{target:to,event:{...ev,start:start.getTime()}});closeSheet();toast(to==='google'?'أُضيف إلى تقويم Google ✓':'أُضيف إلى تقويم iCloud'+(r.calendar?' ('+r.calendar+')':'')+' ✓');setTimeout(()=>{loadCal(true);S.cm={};if(S.tab==='cal')loadMonth(true)},1500)}
  catch(e){toast('تعذّرت الإضافة: '+e.message);b.disabled=false;b.textContent='أضِف إلى التقويم'}return}
 const ics=buildICS(ev);const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});
 if(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document){location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)}else download((t.slice(0,40)||'حدث')+'.ics',blob);
 closeSheet();toast('افتح الملف لإضافته إلى تقويمك')}
let CALST=null;
async function calApi(op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch('/api/cal',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op,...(body||{})})});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||('خطأ '+r.status));return j}
async function calStatus(force){if(!cloud||!user)return null;if(CALST&&!force)return CALST;try{CALST=await calApi('status')}catch(e){CALST={err:e.message}}return CALST}
async function gcalConnect(){const c=await calStatus(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}if(!c.google.ready){toast('أضف GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET في Vercel أولاً');return}
 const st='g.'+rnd(12);localStorage.setItem('sc_state',st);
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:c.google.client_id,redirect_uri:c.redirect,response_type:'code',scope:'https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.readonly',access_type:'offline',prompt:'consent',include_granted_scopes:'true',state:st})}
function calTargets(){const c=CALST||{};const t=[];if(c.google&&c.google.acc)t.push(['google','تقويم Google']);if(c.icloud&&c.icloud.ready)t.push(['icloud','تقويم iCloud']);t.push(['file','نافذة الإضافة في الجهاز']);return t}
function calCard(){const c=S.cal;const rd=c&&c.configured&&!c.error;const st=CALST;
 const ok='<span style="color:#10b981">مربوط ✓</span>',no='<span style="color:var(--muted)">غير مربوط</span>';
 const rows=!cloud||!user?'<div class="spnote">يتطلب تسجيل الدخول.</div>':!st?'<div class="kv"><span>جارٍ الفحص…</span><span></span></div>':st.err?`<div class="kv"><span>تعذّر الفحص</span><span>${esc(st.err)}</span></div>`:
 `<div class="kv"><span>عرض مواعيد Google</span><span>${st.read.google?ok:no}</span></div>
 <div class="kv"><span>عرض مواعيد iCloud</span><span>${st.read.icloud?ok:no}</span></div>
 <div class="kv"><span>الإضافة المباشرة إلى Google</span><span>${st.google.acc?`<bdi dir="ltr">${esc(st.google.acc)}</bdi> · <a href="#" data-act="gcal_off">فصل</a>`:st.google.ready?`<button class="btn s" data-act="gcal_on">ربط</button>`:'<span style="color:var(--muted)">بانتظار مفاتيح Google في Vercel</span>'}</span></div>
 <div class="kv"><span>الإضافة المباشرة إلى iCloud</span><span>${st.icloud.ready?ok+(st.icloud.user?` <bdi dir="ltr" style="color:var(--muted);font-size:12px">${esc(st.icloud.user)}</bdi>`:''):'<span style="color:var(--muted)">بانتظار كلمة مرور التطبيق في Vercel</span>'}</span></div>`;
 return `<div class="card"><b>التقويم والتذكيرات</b>${rows}
 ${c&&c.partial?`<div class="spnote" style="color:#f59e0b">تعذّر جلب أحد التقويمين: ${esc(c.partial.join('، '))}</div>`:''}
 <div class="spnote">التذكير يُحفظ حدثاً بتنبيه في التقويم الذي تختاره، فيصلك على الآيفون والحاسوب. تذكيرات تطبيق «التذكيرات» في آبل لا تتيح آبل كتابتها من خارج أجهزتها.</div>
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn s" data-act="ev_new">${ic('plus')} حدث أو تذكير</button>${rd?`<button class="btn g" data-act="cal_refresh">تحديث المواعيد</button>`:''}</div></div>`}
/* ---------- settings ---------- */
var SETSEC='';
const SET_SECS=[
 ['acct','🔐','الحساب والأمان',()=>cloud?(user?user.email:'غير مسجّل'):'وضع محلي على هذا الجهاز'],
 ['look','🎨','المظهر',()=>(({classic:'كلاسيكي',ink:'كُنّاشة',ed:'تحرير',cosmos:'كوكبة'})[document.documentElement.dataset.skin||'cosmos']||'')+' · '+TOD_I[todPref()]+' '+TOD_N[todPref()]],
 ['svc','🔗','الربط بالخدمات',()=>'التقويم والنشر وتفريغ المحاضرات'],
 ['subj','🏷️','الموضوعات',()=>{const n=Object.values(PREFS.vocab||{}).reduce((a,v)=>a+v.length,0);return n?n+' موضوعاً في '+Object.keys(PREFS.vocab||{}).length+' رفاً · تعديل وإضافة وحذف':'قوائم الموضوعات لكل رف'}],
 ['learn','📚','المحتوى والتعلّم',()=>'المصادر والمراجعة والإضافة بالجملة'],
 ['data','💾','البيانات والنسخ الاحتياطي',()=>'نسخ درايف والتصدير والاسترجاع'],
 ['use','📊','الاستهلاك',()=>'الخطة المجانية ورصيد الذكاء'],
 ['about','ℹ️','عن التطبيق',()=>'الإصدار '+APP_VER+' · الفكرة وسجل التحديثات']];
const APP_VER='2.11';
const CHLOG=[
['2.11','22 ديسمبر 2026','ماليّتي: بطاقة الخصم مع الحساب',['خانة «آخر 4 من البطاقة» في كل حساب، فتُربط رسائل الخصم التي تذكر البطاقة لا الحساب بالحساب الصحيح تلقائياً، ويظهر رقمها المختصر في بطاقة الحساب','بنك رويا وتابي (Tabby) أُضيفا إلى قائمة البنوك','حد البطاقة الائتمانية: يظهر مع المستحق، وينبّهك التطبيق عند 80% وعند تجاوز الحد','سداد البطاقة: «✓ دُفع» على التزام سداد البطاقة ينقص مستحقها تلقائياً، ويظهر الحد الأدنى للدفع بجانب الموعد']],
['2.10','22 ديسمبر 2026','ماليّتي: المصروف المجهول والكشوف والتقرير الائتماني',['«❓ مصروف لا تعرف بنده؟» في رئيسية ماليّتي: تكتب المبلغ ولمن دفعته، فيقترح الذكاء البند، ويسألك: مرة واحدة أم يتكرر؟ وكل كم؟ والمتكرر يُضاف إلى التزاماتك تلقائياً', 'الخصم المجهول: كل خصم يصل من رسائل البنك أو البريد أو الكشف ولا يتضح لمن هو، يسألك عنه التطبيق: أعرفه أو لا أعرفه. وغير المعروف يبقى تنبيهاً أحمر بخطوات مراجعة البنك، ثم «راجعت البنك» مع تذكير بالمتابعة بعد أسبوع، أو «أُعيد المبلغ» فيُسجَّل الاسترداد', 'الكشوف الدورية: لكل حساب تذكير بإرسال كشفه، كل شهر للحساب النشط وكل ثلاثة أشهر لغيره، وعند الاستيراد تختار الحساب فتُربط حركاته به', '«🤖 حلّل الكشف وأعدّ تقريراً»: تقرير مكتوب بالخلاصة وأين ذهب المال والمتكرر والرسوم والحركات المريبة والتوصيات، يُحفظ في «📑 التقارير» ويُطبع PDF', '«🏛 تقريري الائتماني»: ترفع تقرير الاتحاد للمعلومات الائتمانية فيعرض درجتك ونطاقها، والرصيد القائم والأقساط والمتأخرات والشيكات المرتجعة، واستعمال البطاقات، ونسبة الأقساط من دخلك، ونصائح لتحسين السجل، ويضيف التسهيلات إلى ديونك بنقرة، ويذكّرك بتحديثه كل ستة أشهر. ولا يحفظ اسمك ولا هويتك ولا أرقام الحسابات', 'بندان جديدان: «صيانة وإصلاحات» و«عمالة منزلية»، وقالب «راتب العاملة»','«🏷 البنود»: أضف بنوداً خاصة بك برمزها وكلماتها، وأخفِ لكل جهة ما لا تستعمله فتقصر شبكتها، دون أن يضيع شيء من الحسابات القديمة','«👨‍👩‍👧 الأفراد»: لكل بيت أفراده وعاملاته (الاسم والصفة فقط)، يظهرون أزراراً اختيارية عند التسجيل، ويتعرّف التطبيق على أسمائهم في الكتابة. لكل فرد مصروف الشهر والسنة، ولكل عاملة أو سائق راتب شهري بتذكير وسجلّ بالأشهر المدفوعة','📚 كل تقرير تحليل، وملخص التقرير الائتماني، وحساب الزكاة، وملخص شهري يُكتب تلقائياً أول كل شهر: تُحفظ نسخته في «المكتبة الشخصية ← المالية والتركة ← التقارير المالية»، ويبقى الأصل في ماليّتي','«⚖️ مقارنة البيوت»: مصروف كل بيت بنداً ببند في الشهر نفسه، بأعمدة ملونة، مع الميزانية والتغيّر عن الشهر السابق، وتختار الجهات المقارنة بالنقر']],
['2.09','22 ديسمبر 2026','ماليّتي: مديرك المالي الشخصي',['صفحة «💰 ماليّتي» في القائمة (قسم «شؤوني»)، مقفلة برمز الرفوف الخاصة، ولا تُحمَّل بياناتها إلا بعد الفتح، وتُمسح من الذاكرة عند الإقفال', 'أربعة أقسام بدل صفحة طويلة: الرئيسية، والحركات، والحسابات، والأدوات، مع جرس 🔔 بعدد التنبيهات','«لوحة اليوم» التفاعلية أعلى ماليّتي، تُسحب بين بطاقاتها: نصيحة مالية يومية متجددة من واقع أرقامك (بالذكاء، ومن قواعد ثابتة إن لم يكن مفعّلاً)، والتذكيرات المهمة كالشيكات والدفعات مع «✓ دُفع»، وصندوق الوارد، والمتاح للصرف حتى آخر الشهر وفي اليوم','الحاسبات: انقر «المصروف» لتحليله حسب البند والجهة والحساب وأين تصرف أكثر مع توقع نهاية الشهر، و«الدخل» لمصادره ونسبة ادخارك، و«المتبقي» لميزان ستة أشهر، و«الديون» لخطة السداد','الشيكات: نوع التزام جديد «🧾 شيك» بتنبيه قبل صرفه للتأكد من كفاية الرصيد', 'التسجيل بنقرتين: شبكة رموز للبنود، تنقر البند فتظهر خانة المبلغ ولوحة الأرقام وحدها، والجهة والحساب واليوم بنقرة. ويبقى «✍️ اكتب جملة» لمن يريده، ويقترح الذكاء البند إن لم يتضح', 'تكرار بنقرة: أكثر ما تكرره (مثل «قهوة 18») يظهر أزراراً سريعة تحت الشبكة', 'الجهات: مصاريفك الشخصية، والزوجة الأولى (أم فاطمة)، والزوجة الثانية (أم عبدالله)، ويفهم التطبيق «بيت أم فاطمة» و«البيت الأول» وأمثالهما', 'الحسابات البنكية: تختار البنك من شبكة بشعاراتها (بنوك الإمارات الرئيسة) أو صورة من عندك، ثم النوع ولمن، وآخر 4 أرقام فقط، ورصيد تقديري يتحرك مع الحركات، وصافي ما تملك', '«المتاح للصرف حتى آخر الشهر» وما يعادله في اليوم: الدخل ناقص المصروف ناقص ما يستحق قبل نهاية الشهر', 'التنبيهات: المتأخر والقريب من الالتزامات والمصروفات الأساسية، وتجاوز الميزانية، ونقص رصيد حساب قبل استحقاق ما يُدفع منه', 'التذكيرات: إضافة الالتزامات إلى تقويم Google أو iCloud دفعة واحدة مع تنبيه قبل الموعد ويوم الموعد، أو تلقائياً لكل التزام جديد، وإشعار يومي عند فتح التطبيق', 'الالتزام الجديد بقوالب جاهزة (إيجار، كهرباء وماء، قسط، رسوم المدرسة، مقاضي البيت، مصروف الأولاد…) واختيارات بالنقر بدل القوائم، ونوع جديد «مصروف أساسي»', 'الالتقاط الآلي: تصوير الإيصال، واستيراد كشف الحساب (PDF أو Excel أو صورة)، ورسائل البنك على الآيفون عبر «الاختصارات»، وبريد الخصم من كل حساباتك عبر Gmail مجمِّع. كلها تصل إلى «📥 الوارد» للمراجعة، ويُستبعد المكرر، وتُربط بالحساب من آخر 4 أرقام', 'يتعلّم التطبيق من تصحيحك: إذا غيّرت بند حركة، صنّف مثيلاتها القادمة بالبند نفسه', '«ما قد تغفل عنه»: المدفوعات المتكررة غير المسجّلة وكلفتها السنوية، والمصروفات الصغيرة المتكررة، والرسوم والغرامات', 'الديون: خطة سداد بطريقتين (الأصغر أولاً، والأعلى فائدة أولاً) مع أثر المبلغ الإضافي على المدة والفوائد', 'الأهداف وصندوق الطوارئ (3 إلى 6 أشهر من متوسط مصروفك)، وحاسبة الزكاة بنصاب الذهب وسعر اليوم', 'المستشار المالي بالذكاء يجيب من أرقامك وحدها، و«قراءة ذكية لشهرك» بنقرة، وتقارير Excel وطباعة PDF']],
['2.08','22 ديسمبر 2026','لمسات أخيرة على التجربة',['انتقال ناعم عند الدخول إلى رف أو مكتبة أو صفحة، واستجابة لمسية خفيفة للأزرار والبطاقات والمربعات (وتتوقف الحركات إذا فعّلت «تقليل الحركة» في جهازك)','شاشات فارغة واضحة بدل الفراغ: رف بلا فوائد يدعوك لأول إضافة، وبحث بلا نتائج يقترح البحث في كل الفوائد، وتصفية بلا نتائج تعرض إلغاءها','هياكل رمادية متحركة مكان البطاقات أثناء التحميل الأول، ومكان الصور حتى تظهر','مراجعة التباين: النص الثانوي في مظهر «كُنّاشة» صار أوضح على خلفيته']],
['2.07','22 ديسمبر 2026','رفوف أغنى ورأس ثابت',['مربعات المكتبات والرفوف والمجلدات صار فيها تاريخ آخر إضافة، وشريط رفيع يبيّن نسبة البطاقات الموثّقة أو الجاهزة للنشر فيها','رأس الرف والمكتبة والمفضلة يبقى ظاهراً أعلى الشاشة عند التمرير ويصغر، وتظهر فيه أيقونتا البحث والتصفية لتصل إليهما دون الرجوع إلى أعلى']],
['2.06','22 ديسمبر 2026','المفضلة',['«⭐ المفضلة» في القائمة الرئيسية فوق المكتبات، وفي أعلى صفحة المكتبات: تجتمع فيها كل فائدة نجّمتها، موزعة بحسب المكتبة، مع شريط لاختيار مكتبة بعينها']],
['2.05','22 ديسمبر 2026','بطاقات بلمسة احترافية',['اسحب البطاقة يميناً أو يساراً فتظهر خلفها أوامر سريعة: نقل، ومفضلة، وحذف؛ وتُغلق بنقرة','اضغط على البطاقة ضغطة مطولة فتظهر معاينة كاملة لنصها دون فتح صفحتها، ومنها تفتحها أو تصل إلى خياراتها','شكل أهدأ للبطاقة: شريط رفيع على جانبها بلون مكتبتها، ونص لا يتجاوز ثلاثة أسطر، وشارات أصغر بلون موحد']],
['2.04','22 ديسمبر 2026','الترتيب الجديد في كل مكان',['ترتيب الشاشة الجديد صار عاماً: في كل رف، وفي صفحة كل مكتبة، وفي «كل الفوائد»؛ ورأس كل منها ينقلك بين الرفوف أو المكتبات','المصادر في صفحة الفائدة مطوية في الأصل، وأمامها عددها، وتفتح بنقرة','فهرس الحروف الجانبي في المعجم والعرض القاموسي أكبر وتفاعلي: تنقر الحرف أو تسحب إصبعك على الحروف فيظهر الحرف كبيراً وسط الشاشة وتنتقل إليه فوراً، على طريقة جهات الاتصال','أيقونات طرق العرض الثلاث أكبر داخل إطارها']],
['2.03','22 ديسمبر 2026','شاشة رف أهدأ',['زر «صورة الرف» صار أيقونة صغيرة 🖼 في زاوية رمز الرف، وتنقر الرمز لاختيار الصورة','لا تظهر الأيقونة إلا في الرفوف التي في بطاقاتها صور','شاشة الرف مرتبة في أربعة أسطر: رأس الرف (رجوع، والرمز، واسم الرف تنقره لتنتقل بين الرفوف والمكتبات)، ثم البحث مع زرَّي «اسأل» و«معجمي»، ثم شريط واحد للترتيب والتصفية والعرض والتحديد، ثم سطر الموضوعات عند الحاجة','البطاقة أهدأ: أزرار النقل والنسخ والحذف صارت في زر واحد «⋯» يفتح قائمة خياراتها (ومعها التعديل والمفضلة)، ولا يتكرر اسم الرف داخل الرف نفسه، و«بلا مصدر» صار علامة صغيرة 📚؟ تنقرها لإضافة المصدر','زر «اسأل» أبرز، و«معجمي» أصغر بجانبه','الأشكال والمراحل داخل «⚲ تصفية» وتُعدّ فيها بطاقات الرف وحده، والزر ＋ السفلي يضيف في الرف مباشرة','إصلاح: الشريط السفلي كان ينتقل من مكانه على الآيفون عند التمرير مع نافذة مفتوحة أو عند ظهور لوحة المفاتيح؛ صارت الصفحة خلف النافذة ثابتة، ويختفي الشريط أثناء الكتابة']],
['2.02','22 ديسمبر 2026','قائمة موضوعات ثابتة لكل رف',['لكل رف قائمة موضوعات معتمدة تظهر في شاشة البطاقة خيارات تنقرها، ومعها خانة لموضوع جديد يُضاف إلى القائمة','تُخفى القائمة أو تُظهر بزر «كل الموضوعات / إخفاء القائمة»، فإذا أخفيتها بقيت الموضوعات المختارة وحدها ظاهرة','«اقترح مواضيعها» يختار من قائمة الرف وحدها','شاشة «🏷️ الموضوعات» في الإعدادات، ورابط «🏷️ إدارة موضوعات الرف» في العرض الموضوعي لكل رف: لكل مكتبة ورف قائمة تعدّل فيها وتضيف وتحذف، وإذا كان الموضوع في بطاقات سألتك: أغيّرها كلها إلى الاسم الجديد، أم أنقلها إلى موضوع آخر، أم أحذف الموضوع منها دون بديل','إعادة تسمية موضوع من العرض الموضوعي تحدّث القائمة أيضاً']],
['2.01','22 ديسمبر 2026','تعديل المكتبات بالضغطة المطولة',['اضغط ضغطة مطولة على أي مكتبة أو رف أو مجلد فتهتز القائمة في مكانها: اسحب ≡ للترتيب، و«تعديل» للاسم والرمز واللون، و⊖ للحذف مع نقل البطاقات، ثم «تم»']],
['2.00','22 ديسمبر 2026','الموضوعات بدل المجلدات',['لكل بطاقة «موضوعات» (واحد أو أكثر) و«شكل» (مخطط، ورقة عمل، قصة، تمرين، صورة، جدول، اقتباس) بدل المجلد، وتُعدّل من شاشة البطاقة','العرض الموضوعي يجمع البطاقات بموضوعاتها، والبطاقة ذات الموضوعين تظهر في الاثنين، و«اقترح مواضيعها» يكمل الناقص بالذكاء','الضغط على #موضوع في أي بطاقة يعرض كل بطاقاته من كل المكتبات','شريط الأشكال في الرف لعرض المخططات أو القصص وحدها']],
['1.99','22 ديسمبر 2026','طرق العرض والفرز',['زر «⇅» أعلى كل رف ومجلد: زمني، أو قاموس بالحروف مع شريط قفز، أو موضوعي يصنّفه الذكاء مرة واحدة، أو بحسب المصدر، أو بحسب الدرجة. العرض لا ينقل البطاقات، ويُحفظ اختيارك لكل رف','رفوف المصطلحات تبدأ بعرض القاموس، وآثار الصحابة والملخصات بعرض المصدر','«📖 معجمي» في المكتبات: كل المصطلحات من كل المكتبات في قاموس واحد مع البحث والتصفية بالمكتبة']],
['1.98','22 ديسمبر 2026','بطاقة على نمط المجلد',['في «فائدة جديدة» زر «✨ اكتب لي بطاقة على نمط هذا المجلد»: تكتب الموضوع فقط (مثل اسم عالم)، فيقرأ الذكاء بطاقات المجلد ويكتب بطاقة على هيئتها','قالب لكل مجلد: يستخرجه الذكاء من بطاقاته فتعدّله وتعتمده، ويرثه ما تحته إن لم يكن له قالب','نوع البطاقة عند الحاجة: فائدة، ترجمة عَلَم، تعريف مصطلح، ملخص كتاب، فكرة','تحقق من الوقائع ببحث الويب مع المصادر، وما لم يُتحقق منه يُكتب في «للتحقق»، والبطاقة توسم بدرجة «مولّدة بالذكاء» حتى تراجعها']],
['1.97','22 ديسمبر 2026','ترتيب الرئيسية',['اضغط ضغطة مطولة على أي قسم في الرئيسية فتهتز الأقسام: اسحب ≡ لتقديمه أو تأخيره، و«⤡ مصغّرة» لعرضه مختصراً، و«⊖ أخفِ» لإخفائه، ثم «تم»','يُحفظ الترتيب في حسابك فيظهر نفسه على كل أجهزتك، و«الافتراضي» يعيد الرئيسية كما كانت']],
['1.96','21 ديسمبر 2026','المحاضرات',['حالة خدمة التفريغ في «الربط بالخدمات» مع زر «فحص» يجرّب المفتاح','قسم «🎧 المحاضرات» في التعلّم: سجّل المحاضرة من التطبيق (تُحفظ أجزاءً كل 10 دقائق)، أو ارفع ملفاً صوتياً أو فيديو حتى 300 ميغابايت (ومنه جوجل درايف عبر «الملفات»)، أو الصق تفريغاً جاهزاً','التفريغ بخدمة ElevenLabs Scribe الأدق في العربية، مع تمييز المتحدثين','يُستخرج منها: ملخص منظّم، وفوائد، وبطاقات مراجعة، وأسئلة اختيار تدخل المراجعة المتباعدة، ومسودة منشور، والتفريغ الكامل منقّحاً','يقترح التطبيق المكتبة والرف من موضوعها، وتراجع كل شيء وتختار ما يُحفظ قبل الحفظ، وتوضع المحاضرة في مجلد باسمها','يُحذف التسجيل الصوتي بعد التفريغ إلا إن اخترت الاحتفاظ به، وتُستأنف المعالجة تلقائياً إن أُغلق التطبيق','ثلاثة أنواع تختار منها: «ملخص الأفكار والفوائد» للمضمون، و«ملخص شامل» لبناء المحاضرة وأسلوب المحاضر وأدلته وحقائقه، و«تفريغ كامل فقط» ثم تطلب منه ما تريد','بعد الحفظ: أضف نوع ملخص آخر، أو اكتب طلباً حراً على التفريغ فيُنفَّذ ويُحفظ في مجلد المحاضرة','📌 «لحظة مهمة» أثناء التسجيل: تعلّم الموضع فيصير فائدة مستقلة ويُبرز في الملخص','🔎 تخريج الآيات والأحاديث التي استشهد بها المحاضر من المصحف والدرر السنية مع درجة الحديث، ويُضاف التخريج إلى الملخص','🔗 مقارنة فوائد المحاضرة بمكتبتك: الجديد كلياً، وما يوافق أو يكمّل أو يخالف ما عندك، والمكرر لا يُختار تلقائياً، وتُربط البطاقات ببعضها','🏷 تسمية المتحدثين: «المتحدث 1» يصير اسم المحاضر و«المتحدث 2» سائلاً، في التفريغ كله']],
['1.95','21 ديسمبر 2026','حجم الرموز',['الرموز في نافذة «🎨 الرموز» تظهر بحجمها الكامل داخل مربعاتها بدل الحجم الصغير، والمربعات أكبر قليلاً، ومعاينة الرمز المختار أكبر','إصلاح تداخل الرموز على الآيفون: كل رمز داخل مربعه بحجم ثابت']],
['1.94','21 ديسمبر 2026','جودة نصوص المنشورات',['ضوابط لغوية أدق في كتابة منشورات الأسبوع: لكل جملة معنى واضح، بلا ترجمة حرفية ولا عبارات متكلفة منقولة ولا تكرار ولا وسوم خارج الموضوع، وأرقام بصيغة واحدة','مراجعة ثانية تلقائية: مدقّق لغوي يقرأ كل منشور جملةً جملة ويصحح الركيك ويحوّل ضمير الغائب إلى صوتك قبل أن تراه، وتظهر قائمة «ما أصلحه المدقّق» في صفحة المنشور','زر «🧐 راجع لغة المسودات» لمراجعة المسودات الحالية دون تغيير الفوائد المختارة','صفحة «المكتبات» نفسها صار لها أنماط عرض: شجرة (كما كانت)، أو قائمة، أو مربعات للمكتبات','حذف آخر بطاقة في مجلد يُبقي المجلد فارغاً ولا يزيله، وحذف بطاقة صورتها واجهة الرف لا يحذف الصورة','الرفوف والمجلدات الفارغة تظهر في مربعات المكتبة والرف بعدد 0 كما تظهر في الشجرة','ترتيب جديد للمكتبات يبدأ بالشريعة ثم الآداب والرقائق ثم البحث العلمي ثم الفلسفة ثم علم النفس، وصندوق الأفكار آخراً','«✎ تعديل» للمكتبات والرفوف والمجلدات: رتّبها بالسحب من ≡، واحذفها بـ ⊖ مع نقل ما فيها من بطاقات إلى مكان تختاره، وعدّل اسمها ورمزها ولون المكتبة؛ والأقسام الأساسية في التطبيق محمية من الحذف']],
['1.93','21 ديسمبر 2026','طيّ الأقسام وأنماط العرض في كل القوائم',['أنماط العرض (قائمة، بطاقات، شبكة، مربعات) في كل صفحة فيها قائمة: الرئيسية «آخر ما أُضيف»، والاستوديو، والمحتوى والنشر، والتعلّم، ومختبر الأفكار، وركن التأليف ومشاريعه، والفوائد المحددة؛ ويتذكّر التطبيق اختيارك لكل صفحة','أقسام «ركن التأليف» تُطوى وتُفتح بالضغط على عنوانها، مع عدد ما فيها، وزرَّي «فتح الكل» و«طيّ الكل»، ويتذكّر التطبيق اختيارك لكل قسم','ملفات المشروع داخل كل مشروع تُطوى كذلك']],
['1.92','21 ديسمبر 2026','العرض والإضافة من داخل المكان',['زر «＋ إضافة في …» داخل كل مكتبة ورف ومجلد، فتُحفظ البطاقة في مكانها مباشرة، وزر «+» السفلي يفعل ذلك أيضاً حين تكون داخل مكان','طرق عرض البطاقات: بطاقات، أو قائمة مختصرة، أو شبكة، ويتذكر التطبيق اختيارك لكل مكتبة ورف ومجلد','داخل المكتبة تظهر رفوفها، وداخل الرف تظهر مجلداته، شبكةً أو قائمة بحسب اختيارك، مع عدد البطاقات في كل منها','«الحسابات المربوطة» في المحتوى والنشر تفتح صفحة الربط مباشرة','صفحات مستقلة في «المحتوى والنشر» لمنشورات إنستغرام وفيسبوك وإكس وقناة «مودة ورحمة» (وتُضاف المنصات القادمة بالطريقة نفسها): ترى كل منشور كما سيظهر (البطاقة والكابشن، التغريدات بعدّاد الأحرف، رسالة القناة) وتعتمده أو تعدّله أو تنشره من مكانه، مع تصفية «بانتظار اعتمادك»','أيقونات المنصات الرسمية بدل الرموز العامة','«🎨 الرموز» تُفتح على مختارات رائجة في النمط المختار دون بحث، ومعها «🕘 الأكثر استعمالاً عندي» وحزم التخصصات، ويبقى البحث متاحاً']],
['1.91','21 ديسمبر 2026','المحتوى والنشر',['فرع مستقل «📣 المحتوى والنشر» في أعلى الاستوديو، يجمع: منشور اليوم، ومنشورات الأسبوع، والتوليد بالذكاء، والنشر المباشر وسجله، والأفكار التي قررت نشرها، وحصاد الأسبوع للقناة، وسياسة النشر، والحسابات المربوطة','صفحة «📊 الإحصاءات»: أعداد المتابعين وتغيّرها، ومؤشرات سياسة النشر (الإرسال لكل 1000 وصول، والحفظ، والردود)، وحسب الصيغة والمحور، وتجربة الأوقات، والأفضل والأضعف، مع جلب تلقائي من إنستغرام وإكس، وخانات سريعة لأرقام فيسبوك والقناة','تذكير بالمراجعة الشهرية في الوارد أول سبت من كل شهر، وزر يقرأ الأرقام ويقترح ما نغيّره','القائمة الجانبية بأقسام تُطوى وتُفتح، ويتذكر التطبيق ما فتحته، ويبقى القسم الذي أنت فيه مفتوحاً. وقسم جديد «المحتوى والنشر» فيها','منشورات الأسبوع أمتن: تكمل تلقائياً ما تعثّر تجهيزه حين تعود إلى التطبيق، وتعيد المحاولة عند انقطاع الشبكة، وتُكتب بصوتك مباشرة','العمل على المنشورات في قسم النشر، وما تنشره يُحفظ تلقائياً بطاقةً في «مكتبتي الخاصة › أرشيف المنشورات» بنصوص منصاته كلها، مرتبطاً بفائدته الأصل','في كل فائدة شارة تدلك: «في منشورات الأسبوع · اليوم والحالة»، أو «نُشر منها»، وفي بطاقة الأرشيف شارة إلى الفائدة الأصل']],
['1.90','21 ديسمبر 2026','مكان المنشورات',['بطاقة «📣 منشور اليوم» في الرئيسية: اعتمده أو راجعه أو انشره منها مباشرة','منشورات الأسبوع أول ما تراه في «الاستوديو»، بأيامها السبعة وحالة كل منشور']],
['1.89','21 ديسمبر 2026','منشورات الأسبوع',['دفعة أسبوعية بحسب «سياسة النشر ومنهجيته»: 7 منشورات من فوائدك بنسب المحاور (الأسرة 45%، النفس والمهارات 30%، القيم والحكم 20%، القانون الأسري 5%)، وجدولها: كاروسيل وريلز وبطاقة الجمعة','تُجهَّز تلقائياً حين تفتح التطبيق من يوم السبت، ولكل منشور نسخة لإنستغرام (وشرائح الكاروسيل أو نص الريلز) وفيسبوك وإكس وقناة واتساب','تعتمد كل منشور أو تراجعه أو تكتب ملاحظاتك فيُعاد صياغته، أو تستبدل فائدته، أو تتخطاه، أو «اعتمد الكل»','الأفكار التي قررت في المختبر أن تكون «منشوراً» تتقدّم في الاختيار، ولا تتكرر فائدة نُشرت من قبل','منشور اليوم يظهر في الوارد، و«📣 انشر» يفتح نافذة النشر بنصوص الدفعة، ثم «✓ نشرتُه»','حصاد الأسبوع لقناة «مودة ورحمة» يُبنى يوم الجمعة مما نشرته، وزر «✍️ إلى منشورات الأسبوع» في كل بطاقة','المحرر: أزرار أكبر بأيقونات بلون التطبيق، والترقيم في زر واحد (أرقام عربية، أرقام، حروف أبجدية)، والتنقيط في زر واحد (نقطة، دائرة، مربع، شرطة، صح، سهم)، وزر «ضبط الطرفين»، والشريط يختفي حين تنزل عن مربع الكتابة ويعود حين ترجع إليه']],
['1.88','21 ديسمبر 2026','مختبر الأفكار',['«🧪 إلى المختبر» في كل بطاقة: يصوغ الفكرة ويصنّفها، ويكشف المكرر والمتصل بها من سجل الأفكار ومن مكتبتك كلها، ويفرّق بين التشابه الظاهري والارتباط الفعلي','التقييم بمعاييرك الأربعة (القيمة، الجدة، الفائدة المضافة، الجودة) منفردة وداخل وحدتها، مع القوة والضعف وما ينقصها، وزوايا إبداعية لتطويرها، والمخرج المناسب لحجمها','قرارك: أعمل عليها الآن، احتفظ، ضمّها إلى وحدة، ادمجها، رافد لفكرة، حوّلها إلى منشور، حوّلها إلى مشروع ببطاقة إحالة تُنسخ لـClaude، أو ارفضها واحذفها ويبقى رقمها محجوزاً','المختبر هو السجل المركزي للأفكار بأرقامها التسلسلية، ونُقلت إليه فكرتا السجل السابق (1 و2)','«الوارد» يعرض الأفكار التي تنتظر قرارك','المربع الملوّن: قسم «📅 من تقويمك» يعرض مواعيدك أنت فقط، أما المواعيد التي أنشأها التطبيق (المراجعة الأسبوعية، المحاضرات، الاختبارات) فمكانها «الوارد»، وتبقى في تقويم Google بتنبيهاتها','طبيعة لكل ما تكتبه: 📚 فائدة · 💡 فكرة · 💭 خاطرة · ✅ مهمة. يقترحها التطبيق وأنت تكتب، وتغيّرها بضغطة، ولكل طبيعة مسار','زر «🧪 احفظ واختبرها» في نافذة الكتابة: يحفظ الفكرة ويرسلها إلى المختبر مباشرة','الخاطرة تُحفظ كما هي بلا تقييم، ويمكن ترقيتها إلى فكرة بزر واحد','المهام: موعد وحالة (لم تبدأ · جارية · أُنجزت) ورف «المهام»، وتظهر في الوارد › الشخصي مع زر «＋ مهمة»، ويمكن إضافتها إلى التقويم بتنبيه','محرّر منسّق: يتحول «-» أو «١.» أو «[]» أو «#» أو «>» إلى قائمة أو عنوان أو اقتباس وأنت تكتب، وزر «Aa أدوات التنسيق» يُظهر شريط الأدوات ويخفيه، ويتذكر اختيارك: تراجع وإعادة، ترقيم وتنقيط وقائمة مهام، عريض ومائل وتسطير، عنوان واقتباس وفاصل وإزاحة، تمييز بالقلم ولون الخط ورابط، ومسح التنسيق. ويُحفظ النص نظيفاً للبحث والذكاء والتصدير','أزرار التعديل والنسخ والمفضلة والبطاقة والنقل صارت أعلى نافذة البطاقة، ومعها صف الطبيعة']],
['1.87','21 ديسمبر 2026','تنقّل أهدأ',['زر 🏠 للرئيسية في الشريط العلوي لكل الصفحات، وفي رأس كل نافذة منبثقة','زر الرجوع في صفحة الوارد يعيدك إلى الصفحة التي جئت منها','انتقال ناعم بين الصفحات (يُلغى تلقائياً إن فعّلت تقليل الحركة في جهازك)','المربع الملوّن في الرئيسية: عدد ما يحتاج اطلاعك في الأعلى، وأهم 3 أمور فقط','أعلى القائمة: رمزا «📥 الوارد» بعدّاد ما ينتظرك و«📅 التقويم»، بدل قسم «التنظيم» في آخرها']],
['1.86','21 ديسمبر 2026','صفحة الوارد',['«📥 الوارد» صفحة مستقلة في القائمة بجانب التقويم، بتبويبات: الكل، 🎓 الدراسة، 📚 المكتبة والتعلّم، 👤 الشخصي؛ وكل أمر تنفّذه في مكانه (حضرت، أُنجز، اعتمد، تمت، أجّل)','المربع الملوّن في الرئيسية صار ملخصاً: أهم 4 أمور مرتبة بالاستعجال، بوسم يدل على نوعها، ورابط «الوارد كله ›»','«المقررات» في القائمة صارت «دراستي»']],
['1.85','21 ديسمبر 2026','دراستي: نظام جامعي متكامل',['«المقررات» صارت «دراستي»: الجامعة › الدرجة › التخصص › الفصول › المساقات؛ وأُدرج فيها جامعة العين (بكالوريوس علم النفس التطبيقي، حرم أبوظبي) ومقرراتك السابقة، ودكتوراه جامعة القاهرة','ارفع الخطة الدراسية أو جدول الفصل (صورة أو PDF) فيستخرج المساقات وأيام المحاضرات وساعاتها والاختبارات، وتراجعها قبل الاستيراد','في كل مساق: المحاضرات الأسبوعية، والواجبات والكويزات والمنتصف والنهائي بحالاتها (أُنجز، قيد العمل، فاتني)','متابعة الحضور اليومية: حضرت، غبت، عذر، أو لليوم كله بضغطة؛ عدّاد غياب يحذّرك قبل الحد، وتعويض تلقائي لما فاتك','الدكتوراه: محطات الرسالة ولقاءات المشرف ومواعيد التسليم والرسوم والإجراءات، وللبكالوريوس الرسوم والتسجيل والإجراءات','التقويم: الاختبارات والواجبات بتنبيه قبلها بيوم وبساعتين، والمحاضرات تتكرر أسبوعياً حتى نهاية الفصل بتنبيه قبلها بـ30 دقيقة ومعها موقع حرم أبوظبي لتذكير وقت المغادرة','«الوارد» يعرض محاضرات اليوم، والمستحقات القريبة، وتسجيل الحضور']],
['1.84','21 ديسمبر 2026','الرموز',['«🎨 الرموز»: مستودع لأيقونات ورسوم مفتوحة الترخيص تبحث فيه بالعربية: أيقونات مميزة بأنماط (ثلاثي الأبعاد، صلصال، زجاجي، ملصقات، باستيل، ملوّن، مرسوم باليد)، وإيموجي غير إيموجي الهاتف، ورموز علمية وطبية، ورسوم ويكيميديا وServier، وصور مفتوحة','حِزم جاهزة لتخصصاتك بضغطة: الشريعة، القانون، علم النفس، الأسرة، الاجتماع، الفكر، التنمية، الإدارة','«➕ إضافة رمز» في كل بطاقة يجعل الرمز المختار رمزها بدل الإيموجي، ومن الرموز أيضاً عند كتابة فائدة جديدة','كل رمز يُحفظ ومعه ترخيصه وصاحبه ورابطه؛ وترفع رموزك الخاصة، وتحفظ روابط Pinterest كمراجع إلهام','في «أسند المهمة للتطبيق» تقول: أضف لها رمز دماغ، فيختاره بنفسه']],
['1.83','21 ديسمبر 2026','أسند المهمة للتطبيق',['أسفل كل بطاقة تفتحها مستطيل «أسند المهمة للتطبيق»: اكتب المطلوب بكلماتك (فرّغ الصورة، اربطها بمصدر، انقلها إلى مكتبة كذا، غيّر العنوان، تابعها بعد أسبوع…) فيفهمه وينفّذه خطوة خطوة أمامك','تبقى الأزرار اليدوية كما هي، فلك أن تعمل بنفسك أو تُسند العمل','الحذف لا يتم إلا بعد تأكيدك، وما لا يستطيعه التطبيق يخبرك به بدل أن يخمّن','النقل بأمرك يعلّم التصنيف المحكم، ويُسقط «بانتظار اعتمادك» عن تصنيفها']],
['1.82','21 ديسمبر 2026','الوارد: ما ينتظر قرارك في مكان واحد',['في المربع الملوّن بالرئيسية، تحت التاريخ والمواعيد، صار «الوارد»: ما ينتظر اعتمادك، وبطاقات للفرز، والمتابعات المستحقة، وتذكير المراجعة الأسبوعية، بإشارة نابضة هادئة حين يكون فيه شيء','رف «بانتظار متابعتك» يجمع ما بقي بلا تصنيف، وما صنّفه التطبيق بثقة متوسطة وهو باقٍ في رفه المقترح حتى تعتمده','كل ما ينتجه الذكاء (التصنيف المتردد، تفريغ الصور وتصميمها، العناوين المقترحة) يحمل شريط «⏳ بانتظار اعتمادك» فيه: اعتمد، أو نقل، أو تراجع','اعتمادك للتصنيف ونقلك اليدوي يتعلّم منهما التصنيف المحكم','«مراجعة اليوم» صارت بطاقة مستقلة تحت المربع لتتسع المساحة للوارد','المراجعة الأسبوعية: تختار يومها، ويظهر التذكير من صباحه حتى تضغط «أنهيتها»؛ ورابط mustawda-alfawaid.vercel.app/#inbox يفتح الرف مباشرة']],
['1.81','21 ديسمبر 2026','تفريغ الصور وتصميمها علمياً',['زر «🧪 تفريغ الصور وتصميمها علمياً» في الإعدادات ← المحتوى والتعلّم: يقرأ الصور التي لا نص معها، ويفرّغ ما فيها نصاً مرتباً بعنوان يلخصه.','ثم يصمم لكل صورة بطاقة علمية بهوية مستقلة عن المنشورات: خلفية فاتحة، وعناصر مرقمة، وخطوات، وجداول ومقارنات، وحلقات وأهرامات بحسب طبيعة المحتوى.','تصير البطاقة العلمية الصورة الأولى، ويبقى الأصل محفوظاً بعدها.','تجربة أولى على 10 بطاقات قبل تشغيلها على الكل، وتظهر النتائج مجمّعة بعد الانتهاء.','أي بطاقة تُحفظ بلا رف تذهب إلى «للفرز» تلقائياً.']],
['1.80','21 ديسمبر 2026','عمودان على الشاشات العريضة',['على الشاشات العريضة (الفولد مفتوحاً، والآيباد أفقياً) تتسع قائمة الفوائد وتظهر البطاقات في عمودين متجاورين.','الجوال والشاشة الخارجية للفولد يبقيان بعمود واحد كما هما.']],
['1.79','21 ديسمبر 2026','التطبيق نفسه على كل أجهزتك',['يجلب التطبيق آخر البيانات تلقائياً كلما عدت إليه من الخلفية، فما أضفته في الآيباد أو سامسونج يظهر في الآيفون دون إغلاقه.','قبل الجلب يرفع ما لم يُحفظ بعد من تعديلاتك، فلا يضيع شيء.','لا يُعاد رسم الشاشة وأنت تكتب أو وصفحة مفتوحة؛ ينتظر حتى تغلقها.','إعدادات المراجعة (الخوارزمية ونسبة التذكر وحدود اليوم) وعدّاد الأيام المتتالية صارت محفوظة في حسابك، واحدة في كل الأجهزة.']],
['1.78','21 ديسمبر 2026','الشعار يظهر فوراً',['شعار الريشة في الرئيسية صار صورة واحدة مضمّنة في التطبيق، فيظهر مع أول فتح دون تأخير.']],
['1.77','21 ديسمبر 2026','مراجعة تختبرك فعلاً',['صارت واجهة البطاقة لا تعرض العنوان ولا النص كاملاً، بل مثيراً يُلزمك بالاسترجاع.','الحديث والآية والشعر والحكمة والمثل: يظهر النص وقد حُجبت عبارته الجوهرية، فتستحضرها.','الفوائد الشارحة والمفاهيم: يظهر سؤال جوابه خلاصة الفائدة.','عند كشف الجواب تظهر الفائدة كاملة، والعبارة المحجوبة مظلّلة.','تحت البطاقة: «سؤال آخر» أو «عبارة أخرى»، و«تعديل البطاقة» لتكتب السؤال أو تختار العبارة بنفسك.','تُصنع الأسئلة حين تصل البطاقة إلى المراجعة أول مرة، دفعات صغيرة بالنموذج الخفيف، ثم تُحفظ فلا تتكرر كلفتها.']],
['1.76','21 ديسمبر 2026','زر النقل على كل بطاقة',['أيقونة «نقل» بجانب النسخ والحذف على كل بطاقة في القائمة.','تفتح صفحة النقل: مجلدات الرف نفسه للنقل بضغطة، أو اختيار مكتبة ورف ومجلد آخر، مع زر «اقترح لي المكان المناسب».','كل نقل يُحفظ مثالاً يتعلم منه التصنيف المحكم، ويُسجَّل في سجل النقل مع إمكان التراجع.']],
['1.75','21 ديسمبر 2026','زر الرجوع، ومجلدات الرفوف، وحذف من البطاقة',['زر «رجوع» أعلى قائمة الفوائد: يعيدك إلى المكان الذي جئت منه (المكتبات أو الرئيسية)، أو من المجلد إلى الرف، ومن الرف إلى المكتبة.','داخل الرف صار سطر بالمجلدات وعدد الفوائد في كل مجلد، تضغط أحدها فتظهر فوائده وحدها.','قُسّمت 1,440 فائدة على مجلدات بحسب الموضوع في 12 رفاً كبيراً، منها الشعر والأدب بحسب أغراض الأبيات، والحكم والأمثال، وتطوير الذات.','أيقونتا النسخ والحذف ظاهرتان على كل بطاقة في القائمة، دون الحاجة إلى فتحها.']],
['1.74','21 ديسمبر 2026','المراجعة بخوارزمية FSRS',['صارت المراجعة المتباعدة تعمل بخوارزمية FSRS: تقدّر لكل بطاقة استقرارها وصعوبتها واحتمال تذكرك لها، وتعيدها قبل أن تنساها بقليل.','تختار نسبة التذكر المطلوبة من إعدادات المراجعة (90% موصى بها)، ويمكن الرجوع إلى SM-2.','البطاقات القديمة تنتقل تلقائياً عند أول مراجعة لها دون أن تفقد تاريخها.']],
['1.73','21 ديسمبر 2026','بطاقة لكل كتاب',['زر في الإعدادات ← المحتوى والتعلّم يقرأ صور «قائمة الكتب» بالذكاء، ويُنشئ لكل كتاب بطاقة مستقلة: الغلاف، والعنوان، والمؤلف، والناشر، والموضوع، وملخص إن كان الكتاب معروفاً. بطاقات الناشرين الأصلية تبقى كما هي.','حذف فائدة لا يحذف صورة تستعملها فائدة أخرى.']],
['1.72','21 ديسمبر 2026','التصنيف المحكم',['دستور التصنيف: تعريف لكل مكتبة ورف، فيه ما يدخل وما لا يدخل وأين يذهب، ويُعدَّل من الإعدادات ← البيانات.','القرار يمر بخطوات ثابتة: القاعدة، ثم الدستور، ثم النظائر (أين وُضعت أقرب الفوائد)، ثم تصحيحاتك، بنموذج أدق.','ميزان ثقة: ما تيقّنه يُعتمد، وما تردد فيه يعرض عليك اقتراحاته بأسبابها لتختار، ويتعلم من اختيارك.','سجل النقل: كل نقل بمصدره ووجهته وسببه، مع الإرجاع والبحث «أين ذهبت فائدتي؟».','مراجعة الاتساق: تكشف بالمعنى الفوائد التي تبدو في غير رفها، بلا كلفة ذكاء.']],
['1.71','21 ديسمبر 2026','تصنيف أوضح وقابل للتعديل',['اضغط وجهة أي ملاحظة سريعة (← المكتبة › الرف ✎) لترى سبب التصنيف وتعدّله يدوياً: اعتماد التصنيف، أو النقل فوراً دون تحرير.','قاعدة ثابتة: أفكار تطوير التطبيق والنقاش مع Claude تذهب إلى صندوق الأفكار › أفكار للمتابعة › تطوير التطبيق، وما تكتبه بصيغة المتكلم لا يُعدّ حكمة.','الذكاء يتعلم من تصحيحاتك، ويمكنك مسح ما تعلّمه.','صفحة «معايير التصنيف» تشرح القواعد بالترتيب.','العنوان صار يلخّص فكرة الفائدة بدل أول سطر منها، ويبقى أول سطر في نص البطاقة. الفوائد الجديدة تُعنوَن تلقائياً، والقديمة بزر «عناوين تلخّص الفكرة» في الإعدادات ← المحتوى والتعلّم.']],
['1.70','21 ديسمبر 2026','معمل الأدوات وركن التأليف',['الاستوديو صار «معمل الأدوات» و«الإخراج والمشاركة».','ركن التأليف: لكل مشروع مراحله، وتقييم الفكرة، والخطة والفهرس، وجمع المادة من مكتبتك بالمعنى، وتقرير الفجوات، ومسودة فصل بحواشٍ من توثيق فوائدك، ومراجعة المشرف، وتصدير Word، وحزمة لمهارات Claude. كل خطوة تُحفظ في مجلد المشروع.','أدوات PDF داخل الجهاز: دمج، استخراج، حذف، تدوير، صور إلى PDF والعكس، علامة مائية، ترقيم، ضغط، واستخراج النص.','الصوتيات والفيديو داخل الجهاز: قصّ، تحويل الصيغة، استخراج الصوت، ضغط، كتم، GIF، دمج، تغيير السرعة.','ملفاتي: مدير ملفات على جوجل درايف بمجلدات ورفع وتنزيل وتثبيت وبحث، ونتائج الأدوات تُحفظ فيه بلمسة.','مكتبة «البحث العلمي ومناهجه»، ورف «المعرفة ومناهج البحث» صار «المعرفة والتفكير».']],
['1.69','21 ديسمبر 2026','مكتبة «مداد التأليف»',['مكتبة جديدة لمشاريع الكتب والبحوث، فيها سبعة رفوف بحسب المجالات: شرعي، قانوني، نفسي، اجتماعي، أسري، تطوير ذات، فكري. ولكل مشروع مجلد فرعي يضم أفكاره.','في «ملاحظات بانتظار الأرشفة» بالرئيسية: زرّا نسخ وحذف على كل بطاقة مباشرة.','إصلاح: المكتبات والرفوف المضافة من جهاز آخر تُقرأ قبل تحميل الفوائد، فلا تنتقل فوائدها مؤقتاً إلى صندوق الأفكار.']],
['1.68','21 ديسمبر 2026','صفحة التعلّم والقائمة الجانبية',['☰ قائمة جانبية لكل صفحات التطبيق وخدماته، وشريط سفلي من أربع صفحات تختارها والزر «+» في المنتصف.','🎓 صفحة التعلّم: البطاقات، والاختبار الذاتي بنظام جامعة العين، ومختبر الحالات، والمحفوظات، والمقررات، وخريطة الإتقان، و«تعلّم كيف تتعلّم».']],
['1.67','21 ديسمبر 2026','تفعيل البحث بالمعنى',['يُبنى فهرس البحث بالمعنى تلقائياً في الخلفية عند فتح التطبيق، ويتمهل ويعيد المحاولة إن بلغ حد السرعة.']],
['1.66','21 ديسمبر 2026','المرحلة الثانية: الالتقاط الذكي والسؤال',['📷 التقاط من كتاب: صوّر الصفحة فيُفرَّغ نصها كاملاً، أو المظلَّل منها فقط، أو جزء تحدده بإصبعك، مع الصفحة واختيار الكتاب من كتبك الأخيرة.','📲 الإضافة من زر المشاركة في أي تطبيق عبر اختصار iOS، فتصل الفائدة إلى «للفرز» ولو كان التطبيق مغلقاً.','مسار الفائدة: خام ← محررة ← موثّقة ← جاهزة للنشر، مع تصفية بحسب المرحلة.','💬 اسأل مكتبتك: جواب من فوائدك وحدها مع الإحالة إلى كل فائدة، وبحث بالمعنى متى أُضيف مفتاح Voyage.']],
['1.65','21 ديسمبر 2026','النسبة السريعة للمصادر',['زر «⚡ نسبة سريعة» ينسب الفوائد بلا مصدر من معرفة الذكاء الخفيف دون بحث في الويب، 15 فائدة في الطلب، بكلفة قرابة 3 سنتات لكل 10 فوائد.','ما لا يعرفه يتركه لبحثك اليدوي عند الحاجة، وما ينسبه يبقى «مقترحاً» حتى تعتمده، مع زر لاعتماد عالي الثقة دفعة واحدة.']],
['1.64','21 ديسمبر 2026','المصادر عبر Perplexity',['تقسيم الفوائد التي بلا مصدر إلى دفعات من 100 تُنسخ أو تُنزَّل ومعها التعليمات، واستيراد جدول النتائج مصادرَ مقترحة، واعتماد ما ثقته عالية دفعة واحدة.']],
['1.63','21 ديسمبر 2026','البحث الجماعي عن المصادر',['يبحث عن ثلاث فوائد في الوقت نفسه بدل واحدة، مع زر إيقاف وإكمال.','لا يرسل الرفوف المقفلة ولا المكتبة الشخصية ولا صندوق الأفكار ولا قائمة الكتب إلى البحث.']],
['1.62','21 ديسمبر 2026','إصلاح الشعار',['دوران الشعار في الشريط العلوي صار ثنائي الأبعاد، فلا يختفي على الآيفون.']],
['1.61','21 ديسمبر 2026','فرز أسرع',['زر الفرز الذكي يقترح التوزيع لكل الملاحظات دفعة واحدة، أسرع بنحو الضعف، مع زر إيقاف وإكمال.']],
['1.60','21 ديسمبر 2026','تنظيف المكررات',['حُذف 497 مكرراً من السحابة بعد دمج تاريخها وصورها في النسخة الباقية، ويحذفها التطبيق من الجهاز تلقائياً.','الفوائد المحذوفة لا تعود من نسخة قديمة على جهاز آخر.']],
['1.59','21 ديسمبر 2026','المرحلة الأولى: الأساس والتنظيم',['تخزين الفوائد على الجهاز في قاعدة بيانات المتصفح بدل الذاكرة المحدودة، فيبقى الحفظ سليماً مهما كثرت.','قوائم الفوائد تُعرض تدريجياً (60 ثم «عرض المزيد») فتبقى سريعة.','«كشف المكررات» في الإعدادات ← البيانات: يدمج المتطابق والمتقارب بعد مراجعتك.','«✨ فرز» يشمل الفوائد التي بلا رف في كل المكتبات.','الاستوديو مقسّم إلى ستة أقسام: التحديد، التوليد، النشر، التصدير، التوثيق، حزم Claude.','مكتبة «المعارف العامة»: المصطلحات والذكاء الاصطناعي والثقافة العامة والمقالات المفيدة.','قاعدة تصنيف: الأفكار والطلبات الشخصية مكانها صندوق الأفكار.']],
['1.58','21 ديسمبر 2026','استيراد الدفاتر الخاصة دون فتح القفل',['استيراد aNote يطابق ملاحظات الرفوف الخاصة ويضيف الناقص إليها دون الحاجة إلى فتحها بالرمز، وتبقى مقفلة.']],
['1.57','21 ديسمبر 2026','إصلاحات بعد الاستيراد',['تحميل كل الفوائد من السحابة مهما كثر عددها (كان التحميل يتوقف عند 1000).','استيراد aNote: تُنشأ المكتبات والرفوف الجديدة قبل الفوائد، فلا تذهب فوائد «قائمة الكتب» إلى صندوق الأفكار.','إزالة وسم «كتاباتي» المكرر من بطاقة المصدر.']],
['1.56','21 ديسمبر 2026','استيراد aNote وفرز الأفكار',['استيراد نسخة aNote الاحتياطية من الإعدادات ← البيانات: يُقرأ الملف على الجهاز، وتُعرض خطة لكل دفتر (المكتبة والرف، والجديد والمكرر)، وتُرفع الصور والتسجيلات، وتُكمَل صور الفوائد التي نُقلت سابقاً بلا صور.','مكتبة «قائمة الكتب»: رف لكل دار نشر، وشعار الدار صورةً للرف.','رف «للفرز» في صندوق الأفكار مع زر «✨ فرز»: يقترح الذكاء مكان كل فكرة دفعة من 20، فتقبل أو تتخطى.','النسخ يشمل عنوان الفائدة مع نصها.','إصلاح تحرّك شريط التبويب السفلي عند فتح النوافذ على الجوال.']],
['1.55','21 ديسمبر 2026','صندوق الأفكار والمتابعة',['رف «الأفكار السريعة» هو صندوق التقاط الأفكار (كان اسمه: ملاحظات سريعة).','رف جديد «أفكار للمتابعة»: لكل فكرة موعد متابعة وخطوة تالية، مع «تمت» و«أجّل أسبوعاً» وسجل للمتابعة، وتذكير اختياري في التقويم.','بطاقة «أفكار للمتابعة» في الصفحة الرئيسية تعرض المستحق اليوم والمتأخر.','الدرجة «خاطرة وفكرة» صار اسمها «فكرة | خاطرة».']],
['1.54','21 ديسمبر 2026','صورة لكل رف',['يمكن تعيين صورة (شعار) لأي رف من صور فوائده، فتظهر بجانب اسمه في المكتبات وفي رأس الرف.']],
['1.53','21 ديسمبر 2026','لون هادئ للتصميم العصري',['استُبدل الأخضر الفاقع في تصميم «تحرير» بالرمادي الحجري الهادئ، وصار الظل تحت زر الإضافة أسود.']],
['1.52','21 ديسمبر 2026','توثيق الأحاديث',['أحاديث الصحيحين: اسم الكتاب ورقم الحديث فقط، مثل: صحيح مسلم، رقم (2593).','بقية كتب الحديث: الكتاب، والمحقق، ورقم الحديث، ودرجته.','خانة جديدة للمحقق في نوع «حديث».']],
['1.51','21 ديسمبر 2026','عنوان مواعيد اليوم',['عنوانا «مواعيد اليوم» و«القادم» في الصفحة الرئيسية صارا بخط عريض واضح.']],
['1.50','21 ديسمبر 2026','نسخ التوثيق جاهزاً للبحث العلمي',['زر «نسخ» يفتح ثلاثة خيارات: النص فقط، النص مع المرجع، المرجع فقط.','أربعة أساليب: حاشية عربية، APA، Chicago، OSCOLA، مع معاينة قبل النسخ وتنبيه بالخانات الناقصة.','عند تحديد عدة فوائد: نسخ النصوص، أو النصوص مع مراجعها، أو قائمة مراجع مرتبة هجائياً بلا تكرار.']],
['1.49','21 ديسمبر 2026','حقول التوثيق بحسب نوع الفائدة',['تتغير خانات التوثيق بحسب النوع: كتاب، بحث أو مقال، آية، حديث، نص تشريعي، حكم قضائي، محاضرة، تغريدة.','نوعان جديدان: آية وحديث.','يُولَّد نص التوثيق تلقائياً من الخانات، ويظهر معاينة له، ويبقى قابلاً للتعديل.','زر «فكّ التوثيق إلى الخانات» يقرأ التوثيق القديم بالذكاء الاصطناعي ويوزعه على الخانات لتراجعه قبل الحفظ.']],
['1.48','21 ديسمبر 2026','قفل رف الصحة',['أصبح رف «الصحة» في «المكتبة الشخصية» من الرفوف المقفلة بالرمز السري، فلا يظهر في البحث ولا في الرفوف حتى تفتح الخزانة.']],
 ['1.47','21 ديسمبر 2026','درجات الفائدة',['أربع درجات: نص منقول، تلخيص، تأليفي، خاطرة وفكرة. وما كان «تأليفي» أو «خاطرة وفكرة» يُنسب إليك تلقائياً ولا يُبحث له عن مصدر خارجي.']],
 ['1.46','21 ديسمبر 2026','الرفوف الخاصة في المكتبة الشخصية',['الخزانة صارت رفوفاً مقفلة داخل «المكتبة الشخصية»: ملفي الذاتي، اليوميات والامتنان، البيت، المالية والتركة، خاص، المشتريات. وبقية رفوف المكتبة مفتوحة.']],
 ['1.45','21 ديسمبر 2026','الخزانة الخاصة',['مكتبة «الخزانة الخاصة» مقفلة برمز سري تنشئه بنفسك أول مرة، ولا تظهر فوائدها في البحث ولا القوائم ولا الإحصاءات وهي مقفلة.','تُقفل تلقائياً بعد 5 دقائق من عدم الاستعمال وعند الخروج من التطبيق، ولا تُحفظ نصوصها على الجهاز، ولا يُنشر منها شيء ولا تُرسل للبحث الآلي عن المصادر.']],
 ['1.44','20 ديسمبر 2026','شعار ذهبي في «كُنّاشة»',['ريشة الشعار في مظهر «كُنّاشة» بالذهبي الداكن المائل إلى البنّي.']],
 ['1.43','20 ديسمبر 2026','لون الشعار في المظاهر الفاتحة',['الريشة في الشريط العلوي تأخذ لوناً يناسب المظهر: أسود في «تحرير»، وكحلي في «كُنّاشة»، وأزرق داكن في نهار «كوكبة».']],
 ['1.42','20 ديسمبر 2026','ظهور الشعار فوراً',['تظهر الريشة كاملة فور فتح التطبيق دون تأخير، ثم تبدأ حركتها بعد ثوانٍ، وتعود إلى السكون.']],
 ['1.41','20 ديسمبر 2026','حركة الشعار',['ريشة الشعار بجانب «معين المعرفة» مفككة إلى أجزائها: اسم «يحيى» كتلة ثابتة، والجناح والذيل والريشات والنقاط تتحرك كلٌّ بإيقاعه.','دورة كل 20 ثانية: لفّة حول محورها، ثم تفكّك يسير والتئام، ثم سكون بحركة خفيفة. وتبقى ساكنة إن كان الجهاز على «تقليل الحركة».']],
 ['1.40','20 ديسمبر 2026','مجلدات فرعية',['زر «＋» بجانب كل رف في صفحة «المكتبات» يضيف مجلداً فرعياً داخله، ويظهر المجلد في اقتراحات الموضوع عند كتابة فائدة.']],
 ['1.39','20 ديسمبر 2026','توافق المظاهر الثلاثة',['علامة الريشة المائية تظهر في «كوكبة» و«تحرير» و«كُنّاشة» بلون يناسب كل مظهر، نهاراً وليلاً.','العنوان العلوي لا ينكسر إلى سطرين بعد إضافة زر البحث.','إزالة الختم الذي كان يغطي الساعة في مظهر «كُنّاشة».']],
 ['1.38','20 ديسمبر 2026','معايير الصياغة',['«الطرح»: مختصر أو مفصّل أو موسّع.','«العمق»: عام أو عميق؛ العميق بالنموذج الأقوى، والعام المختصر بالنموذج الأخف توفيراً.','«زاوية المنشور»: اختر مجالاً واحداً أو أكثر فتجمع الصياغة بينها في نسيج واحد، أو اتركها فيأخذ التطبيق زاوية مكتبة الفائدة.']],
 ['1.37','20 ديسمبر 2026','مكتبات ورفوف جديدة · عمق الصياغة وزاويتها',['من صفحة «المكتبات»: «＋ مكتبة جديدة» باسمها ورمزها ولونها ورفوفها، و«＋ رف جديد» داخل أي مكتبة، وتُحفظ في حسابك.','في النشر والاستوديو: «عمق الصياغة» بسيط أو متوسط أو عميق، ولكل مستوى نموذجه (الأخف للبسيط توفيراً، والأقوى للعميق).','«زاوية المنشور»: نفسي، شرعي، فكري، أسري، اجتماعي، مهاري، قانوني، أو تلقائي بحسب مكتبة الفائدة، فتأتي الصياغة على توجه المنشور وهدفه.']],
 ['1.36','20 ديسمبر 2026','الريشة علامة مائية',['ريشة الشعار علامة مائية ثابتة في وسط خلفية التطبيق تبقى في مكانها أثناء التمرير.']],
 ['1.35','20 ديسمبر 2026','بوست أو ستوري',['في قسم إنستغرام تختار «بوست» أو «ستوري»، فيتغير حجم البطاقة تلقائياً (4:5 للبوست و9:16 للستوري) ومكان النشر معه.','الستوري يُنشر صورة بلا كابشن، مع إبقاء الشعار والعنوان بعيداً عن حواف الشاشة التي تغطيها أزرار إنستغرام.']],
 ['1.34','20 ديسمبر 2026','رمز السفر',['تظهر ✈️ بجانب اسم المدينة حين تكون مسافراً خارج بلدك.']],
 ['1.33','20 ديسمبر 2026','اسم المدينة في الساعة',['تعرض الساعة اسم العاصمة أو المدينة الرئيسية مع علم الدولة بدل اسم الدولة، مثل: 🇦🇪 أبوظبي.']],
 ['1.32','20 ديسمبر 2026','إصلاح الرئيسية',['إزالة الفراغ الكبير في مربع التاريخ والمواعيد: كانت ريشة الخلفية تأخذ مكاناً بدل أن تكون خلف المحتوى.']],
 ['1.31','20 ديسمبر 2026','البحث السريع',['أيقونة بحث في الشريط العلوي تظهر في كل الصفحات وتفتح البحث مباشرة.','شريط بحث في أعلى الرئيسية يبحث في كل الفوائد.']],
 ['1.30','20 ديسمبر 2026','قناة «مودة ورحمة» على واتساب',['زر المشاركة يرسل صورة البطاقة مع النص معاً، ويُنسخ النص احتياطاً.','زر «افتح القناة» للوصول المباشر إلى القناة.','تنفيذ ملاحظاتك قبل النشر يحدّث نص واتساب أيضاً.']],
 ['1.29','20 ديسمبر 2026','ملاحظاتك قبل النشر',['خانة اختيارية في صفحة النشر تكتب فيها ما تريد إضافته أو تعديله، فينفّذه التطبيق على كابشن إنستغرام ونص إكس ويعرضه عليك قبل النشر.','عند طلب تعريف أو وقفة: ملاحظة قصيرة داخل البطاقة نفسها أسفل النص، والشرح المفصل في كابشن إنستغرام، مع إمكانية تعديلهما.','زر «تراجع» يعيد النصوص كما كانت.','إصلاح ملف العمل دون اتصال.']],
 ['1.27','20 ديسمبر 2026','دمج رفّين',['دمج رفّي «الأخلاق والآداب» و«القيم والفضائل» في رف واحد: «الآداب والفضائل».']],
 ['1.26','20 ديسمبر 2026','إكس بالصورة',['النشر على إكس مع إرفاق صورة البطاقة بالتغريدة الأولى (اختياري).','صلاحية رفع الوسائط ضمن ربط حساب إكس.']],
 ['1.25','20 ديسمبر 2026','الشعار الفلسفي',['شعار يحيى الفلسفي «حكمة · بناء · أثر» تحت اسمه في أسفل المنشورات، وفي صفحة «عن التطبيق».']],
 ['1.24','20 ديسمبر 2026','لمسات التوثيق',['التوثيق بين خطين منقوطين بلون التخصص بدل المستطيل، ووسم درجة الحديث كما هو.','مسافة أريح بين النص والتوثيق.']],
 ['1.23','20 ديسمبر 2026','توثيق المنشورات',['التوثيق في مستطيل زجاجي بلون التخصص، قريب من النص.','الكتاب يُكتب «عنوان الكتاب - المؤلف»، والمقولة باسم قائلها، ومقولات يحيى باسمه.']],
 ['1.22','20 ديسمبر 2026','الهوية النهائية لمنشورات إنستغرام',['ستة تخصصات بألوان وأيقونات خاصة: شرعي (زيتوني مذهّب مع زخرفة إسلامية)، قانوني (فحمي ونحاسي)، نفسي واجتماعي (بنفسجي ليلكي)، أسري وتربوي (وردي مرجاني)، مهاري (كهرماني)، فكري وفلسفي (رمادي أزرق).','شارة التخصص أعلى البطاقة، وعلامة مائية في الزاوية السفلية اليمنى.','المصدر ودرجة الحديث داخل مربع النص.','شعار يحيى (الريشة والاسم بخط الشعار الأصلي) أسفل الصفحة، وشريط الحسابات في الأسفل.']],
 ['1.21','20 ديسمبر 2026','هوية منشورات إنستغرام',['تصميم جديد ثابت لبطاقات النشر «الفحمي الزجاجي» مع شعار «معين المعرفة» وريشة يحيى، ولون خاص لكل تخصص: شرعي، قانوني، نفسي واجتماعي وأسري، مهاري، فكري.','تنظيف البطاقة تلقائيًا من أسطر الراوي والتخريج، وإظهار درجة الحديث في شارة.','نقل دفتر «آحاديث نبوية» (47 حديثًا).']],
 ['1.20','20 ديسمبر 2026','بطاقة الأعلام والشخصيات',['عرض جديد لرف «تراجم الأعلام والشخصيات»: صورة الشخصية، ثم الترجمة مقسمة في محاور وحقائق وخط زمني ومؤلفات.','زر «نظّم الترجمة في محاور بالذكاء» لأي ترجمة جديدة، مع بقاء النص الأصلي كما دوّنته.','نقل دفتري «شخصيات وأعلام» و«تأملات ووقفات مع كلام الله» مع صور التراجم.']],
 ['1.19','20 ديسمبر 2026','ربط إنستغرام الجديد',['الربط بإنستغرام عبر «تسجيل الدخول الموحد» من Meta، بحساب نشر دائم لا تنتهي صلاحيته.','نقل دفتر «آثار الصحابة وأقوال السلف» (150 فائدة).']],
 ['1.18','20 ديسمبر 2026','قسم «عن التطبيق»',['صفحة تعريف بالتطبيق وبصاحبه، وسجل لكل حزمة تحديثات.','نقل دفتري «أدعية وأوراد» و«أمثال شعبية» من إيفرنوت.']],
 ['1.17','20 ديسمبر 2026','مكتبتان جديدتان',['مكتبة «الآداب والرقائق والحكمة»: الزهد، والأخلاق، والقيم، والحِكم والأمثال، والشعر.','مكتبة «التاريخ والسير والأعلام»: السيرة، والصحابة، والتاريخ، وتراجم الأعلام.','رفوف الشريعة بأسمائها الجديدة: العقيدة والتوحيد، والأديان والتيارات الفكرية، والأدعية والأذكار.','ألوان أهدأ لنمط «قبل الغروب».']],
 ['1.16','20 ديسمبر 2026','أنماط الوقت',['ثلاثة أنماط لتصميم «كوكبة»: نهاري، وقبل الغروب، وليلي.','خيار «تلقائي» يتبدّل بحسب الشروق والغروب في مدينتك.']],
 ['1.15','20 ديسمبر 2026','إعدادات منظّمة',['صفحة الإعدادات أقسامٌ كإعدادات الآيفون: الحساب، والمظهر، والربط، والتعلّم، والبيانات، والاستهلاك.']],
 ['1.14','20 ديسمبر 2026','المصادر والساعة',['لكل فائدة مصدرها: يُستخرج من نصها، أو يُقترح بالبحث الذكي بعلامة «مقترح»، أو تضيفه بنفسك.','الساعة تعرض موقعك الحالي وساعة الوطن عند السفر.','توهّج متحرك للشعار.']],
 ['1.13','20 ديسمبر 2026','التقويم',['تبويب للتقويم بعرض شهري وجدول مواعيد.','ربط تقويم Google وقراءة تقويم iCloud، والإضافة إليهما مباشرة.','منبّه ومؤقّت، وصفحة سياسة الخصوصية.']],
 ['1.12','20 ديسمبر 2026','الالتقاط السريع والمراجعة',['التقاط سريع بالإملاء أو بتسجيل صوتي، ثم أرشفة ذكية في الرف المناسب.','مراجعة متباعدة على طريقة Anki.','الأحداث والتذكيرات من داخل الفائدة.']],
 ['1.11','20 ديسمبر 2026','النشر على المنصات',['تهيئة النشر المباشر إلى إنستغرام وإكس، مع تقسيم التغريدات الطويلة إلى سلسلة.','مشاركة الفائدة في قناة واتساب.']],
 ['1.10','20 ديسمبر 2026','البيانات والاستهلاك',['مقياس للاستهلاك وتنبيه قبل حدود الخطة المجانية.','الاسترجاع من ملف نسخة احتياطية.']],
 ['1.9','20 ديسمبر 2026','المساعد الذكي والمصادر الأصيلة',['مساعد ذكي يوزّع المهام على النماذج بحسب حجمها.','الربط بالقرآن الكريم، والدرر السنية، والمكتبة الشاملة، وفهرس التشريعات الإماراتية.','حماية نصوص الآيات والأحاديث من التشكيل الآلي.']],
 ['1.8','20 ديسمبر 2026','التنظيم والرموز',['صفحة المكتبات بمكتبات ورفوف تُفتح وتُطوى، وعدد الفوائد في كل منها.','عنوان تلقائي، ورموز للمكتبات والرفوف، وخيارات التشكيل: بلا، وجزئي، وكامل.']],
 ['1.7','20 ديسمبر 2026','الأمان والهوية',['دخول دائم مرة واحدة لكل جهاز، وقفل ببصمة الوجه.','أيقونة «الكوكبة» وشعار يحيى الحربي.','الصور والفيديو ومقاطع يوتيوب داخل الفائدة.']],
 ['1.6','20 ديسمبر 2026','النقل من إيفرنوت',['رفوف القانون الجديدة، وحفظ عنوان الملاحظة ومصدر استيرادها، ومزامنة على دفعات.','رسائل الحساب بالعربية.']],
 ['1.0','19 ديسمبر 2026','الإصدار الأول',['التصميم الجديد، والمكتبات والرفوف، وقاعدة البيانات السحابية والمزامنة بين الأجهزة.']]];
function aboutBody(){const n=(S.items||[]).length;
 const rel=(r,open)=>`<details class="chl" ${open?'open':''}><summary><span class="chv">${r[0]}</span><span class="cht"><b>${esc(r[2])}</b><small>${esc(r[1])}</small></span><span class="sech">${ic('chev')}</span></summary><ul>${r[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
 return `<div class="card abt"><img class="alogo" src="logo-full.png" alt="شعار يحيى الحربي"><div class="abn">معين المعرفة</div><div class="abs">ومداد العقل</div><div class="abv">الإصدار ${APP_VER}${n?' · في مكتبتك '+fawaidN(n):''}</div></div>
 <div class="card"><b>فكرة التطبيق</b><div class="abp">«معين المعرفة» خزانةٌ شخصية لتقييد الفوائد: ما يُقرأ في كتاب، أو يُسمع في محاضرة، أو يُلتقط من تغريدة أو حكم قضائي أو خاطرة. يجمعها في مكتبات ورفوف واضحة، ويربط كل فائدة بمصدرها، ويعيدها إليك في مراجعة متباعدة حتى تثبت، ثم يعينك على نشرها حين تنضج.</div>
 <div class="abp">قام على قاعدة بسيطة: العلم صيدٌ والكتابة قيده. والغاية أن تبقى المعرفة حيّة يُرجع إليها ويُبنى عليها، لا أوراقًا متفرقة في الدفاتر.</div></div>
 <div class="card"><b>عن صاحب التطبيق</b><div class="abp"><b>يحيى عبدالله الحربي</b>، باحث ومستشار أسري من أبوظبي. يجمع في تكوينه بين الشريعة الإسلامية والقانون وعلم النفس، ويعمل في التوجيه الأسري والوساطة والصلح في منازعات الأسرة.</div>
 <div class="abp">من أعماله:</div><ul class="abl"><li>كتاب «التوجيه الأسري كآلية لحل المنازعات الأسرية» (دار النهضة العلمية، 2023).</li><li>برنامج «البيت السعيد» الإذاعي في الإرشاد الأسري.</li><li>قناة «مودة ورحمة الثقافية» على واتساب.</li><li>مشاريع معرفية في علم النفس والإرشاد الأسري قيد الإعداد.</li></ul>
 <div class="abm">حكمة <i>◆</i> بناء <i>◆</i> أثر</div><div class="abq">«المعرفة ليست ترفًا... بل وسيلة لفهم الحياة والإنسان»</div><div class="abh" dir="ltr">@yahya_alharbi84</div></div>
 <div class="card"><b>سجل التحديثات</b><div class="chls">${CHLOG.map((r,i)=>rel(r,i===0)).join('')}</div></div>
 <div class="card"><div class="abp" style="margin:0">بياناتك محفوظة في حسابك وحدك، ونسختها اليومية في درايف الخاص بك. <a href="privacy.html" target="_blank" rel="noopener">سياسة الخصوصية</a></div></div>`}
function todCard(){const p=todPref(),t=sunTimes(new Date()),hm=d=>d.toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'});
 return `<div class="card"><b>وقت التصميم</b><div class="chips" style="margin:10px 0 6px">${['auto','day','dusk','night'].map(k=>`<span class="chip ${p===k?'on':''}" data-act="tod" data-p="${k}">${TOD_I[k]} ${TOD_N[k]}</span>`).join('')}</div>
 <div class="spnote">${p==='auto'?`يتبدّل وحده: نهاري بعد الشروق (${hm(t.rise)})، ثم «قبل الغروب» من العصر حتى بعد المغرب بقليل، ثم ليلي. الآن: ${TOD_I[curTod()]} ${TOD_N[curTod()]} · الغروب اليوم ${hm(t.set)}`:'ثابت على ما اخترته حتى تغيّره.'}${(document.documentElement.dataset.skin||'cosmos')!=='cosmos'?'<br>يعمل هذا الخيار مع تصميم «كوكبة».':''}</div></div>`}
function setSecBody(k){
 if(k==='subj')return vmBody();
 if(k==='acct')return `
 <div class="card"><b>الحساب والمزامنة</b><div style="color:var(--muted);font-size:14px;margin-top:4px">${cloud?(user?esc(user.email)+' — '+(cstat==='ok'?'متزامن مع الخادم':cstat==='err'?'تعذّرت المزامنة':'...'):'غير مسجّل'):'وضع محلي: الفوائد على هذا الجهاز فقط'}</div>${cloud&&user?`<div class="row" style="margin-top:10px"><button class="btn g" data-act="logout">تسجيل الخروج</button></div>`:''}</div>
 <div class="card"><b>القفل ببصمة الوجه</b><div style="color:var(--muted);font-size:14px;margin-top:4px;line-height:1.8">${LOCK.on()?'مفعّل: يُفتح التطبيق ببصمة الوجه عند فتحه أو العودة إليه بعد ثلاث دقائق.':'يبقى دخولك محفوظاً، ويُفتح التطبيق ببصمة وجهك بدل كلمة المرور.'}</div><div class="row" style="margin-top:10px"><button class="btn ${LOCK.on()?'g':''}" data-act="lk_toggle">${LOCK.on()?'إيقاف القفل':'تفعيل بصمة الوجه'}</button></div></div>
`;
 if(k==='look')return `${todCard()}
 <div class="card"><b>التصميم</b><div class="chips" style="margin:10px 0 14px">${[['classic','كلاسيكي'],['ink','كُنّاشة'],['ed','تحرير'],['cosmos','كوكبة']].map(p=>`<span class="chip ${(document.documentElement.dataset.skin||'cosmos')===p[0]?'on':''}" data-act="skin" data-p="${p[0]}">${p[1]}</span>`).join('')}</div><b>الهوية اللونية (للتصميم الكلاسيكي)</b><div class="chips" style="margin-top:10px">${[['indigo','نيلي'],['emerald','زمردي'],['burgundy','عنّابي'],['slate','أردوازي']].map(p=>`<span class="chip ${(document.documentElement.dataset.pal||'indigo')===p[0]?'on':''}" data-act="pal" data-p="${p[0]}">${p[1]}</span>`).join('')}</div></div>
 <div class="card"><b>شكل الدماغ</b><div class="chips" style="margin:10px 0 4px">${[['poly','الدماغ المضلّع'],['plexus','الشبكة الكونية'],['plexus2','دماغ من الشبكة'],['glass','الزجاجي'],['glass2','الزجاجي الملوّن'],['glass3','الزجاجي الشبكي'],['neon','النيون الأزرق'],['net','الشبكة العصبية'],['threads','خيوط الأعصاب'],['glow','المضيء']].map(p=>`<span class="chip ${(localStorage.getItem('brain')||'poly')===p[0]?'on':''}" data-act="brainst" data-p="${p[0]}">${p[1]}</span>`).join('')}</div></div>
`;
 if(k==='svc')return `${calCard()}${socCard()}${gCard()}${shareCard()}`;
 if(k==='learn')return `${srcCard()}
 <div class="card"><b>المراجعة المتباعدة</b><div style="color:var(--muted);font-size:14px;margin-top:4px;line-height:1.8">عدد البطاقات الجديدة والمراجعات في اليوم، وخطوات التعلّم والفواصل.</div><div class="row" style="margin-top:10px"><button class="btn g" data-act="rv_cfg">إعدادات المراجعة</button></div></div>
 <div class="card"><b>إضافة بالجملة</b><div style="color:var(--muted);font-size:13px">الصق عدة فوائد، كل فائدة في سطر.</div><textarea id="bulk" class="f" style="min-height:90px;font-size:16px;font-family:inherit"></textarea><button class="btn s" style="margin-top:8px" data-act="bulk">إضافة</button></div>
`;
 if(k==='data')return `
 <div class="card"><b>🧹 تنظيم المكتبة</b><div style="color:var(--muted);font-size:14px;line-height:1.8;margin:4px 0 10px">اكشف المكررات وادمجها، ووزّع أفكار «للفرز» والفوائد التي بلا رف.</div><div class="row" style="flex-wrap:wrap"><button class="btn s" data-act="dup_open">كشف المكررات</button><button class="btn g" data-act="srt_open">فرز ما بلا رف (${S.items.filter(SORTABLE).length})</button></div></div>
 <div class="card"><b>⚖️ التصنيف المحكم</b><div style="color:var(--muted);font-size:14px;line-height:1.8;margin:4px 0 10px">دستور يعرّف كل رف وحدوده، وسجل لكل نقل مع الإرجاع، ومراجعة اتساق تكشف الفوائد التي في غير مكانها.</div><div class="row" style="flex-wrap:wrap"><button class="btn s" data-act="cons_lib" data-f="">📜 الدستور</button><button class="btn g" data-act="mv_open">🧭 سجل النقل</button><button class="btn g" data-act="aud_open">🔍 مراجعة الاتساق</button><button class="btn g" data-act="cls_rules">كيف يعمل؟</button></div></div>
 <div class="card"><b>📥 استيراد نسخة aNote</b><div style="color:var(--muted);font-size:14px;line-height:1.8;margin:4px 0 10px">استورد دفاترك من ملف النسخة الاحتياطية لتطبيق aNote، بنصوصها وصورها وتسجيلاتها، مع تجاوز ما سبق نقله.</div><button class="btn s" data-act="anb_open">اختر ملف النسخة</button></div>
 <div class="card"><b>النسخ الاحتياطي والاسترجاع</b><div id="drvst" style="color:var(--muted);font-size:14px;margin:4px 0 6px">${CFG.GOOGLE_CLIENT_ID?driveStatus():'يتطلب ضبط معرّف Google في config.js'}</div><div style="color:var(--muted);font-size:14px;line-height:1.8">تُحفظ نسخة يومية تلقائياً في درايف: مشاريعي في كلود ← مختبر التطبيقات ← معين المعرفة ← 05 نسخ البيانات. للاسترجاع نزّل ملف JSON من اليوم المطلوب ثم اختره هنا.</div><div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn s" data-act="drive" ${CFG.GOOGLE_CLIENT_ID?'':'disabled'}>${ic('cloud')} احفظ نسخة الآن</button><button class="btn g" data-act="x_json_all">تصدير الكل</button><button class="btn g" data-act="imp">استرجاع من نسخة</button></div><input type="file" id="impf" accept=".json" style="display:none"></div>
`;
 if(k==='about')return aboutBody();
 if(k==='use')return `${usageCard()||'<div class="card"><div style="color:var(--muted);font-size:14px">يظهر الاستهلاك بعد تسجيل الدخول.</div></div>'}`;
 return ''}
function setRefresh(sec){const h=document.querySelector('#sheet .hd');if(h&&h.dataset.set===sec&&$('#sheet').classList.contains('on'))sheetSettings(sec)}
function sheetSettings(sec){
 if(typeof sec==='string')SETSEC=sec;
 const cur=SET_SECS.find(x=>x[0]===SETSEC);
 if(!cur){SETSEC='';
  openSheet(`<div class="hd" data-set="root"><h2>الإعدادات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="setlist">${SET_SECS.map(x=>`<button class="setrow" data-act="set_sec" data-p="${x[0]}"><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`)}
 else openSheet(`<div class="hd" data-set="${cur[0]}"><button class="ib setbk" data-act="set_back" aria-label="رجوع">${ic('chev')}</button><h2>${cur[1]} ${cur[2]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
${setSecBody(cur[0])}`);
 const again=()=>{const h=$('#sheet .hd');if(h&&h.dataset.set&&$('#sheet').classList.contains('on'))sheetSettings()};
 if(!CALST&&cloud&&user)calStatus().then(again);
 if(!SOC&&cloud&&user)socLoad().then(again);
 const f=$('#impf');if(f)f.onchange=()=>{const file=f.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);const arr=Array.isArray(d)?d:(d&&Array.isArray(d.rows)?d.rows:null);if(!arr)throw 0;
 const ids=new Set(S.items.map(i=>i.id));const nw=arr.filter(i=>i&&i.id&&i.text!=null&&!ids.has(i.id));
 const when=d.exported_at?' (نسخة '+d.exported_at+')':'';
 if(!nw.length){toast('كل فوائد هذه النسخة موجودة أصلاً'+when);f.value='';return}
 if(!confirm('في الملف '+arr.length+' فائدة'+when+'، منها '+nw.length+' غير موجودة الآن.\nستُضاف هذه دون حذف أو تعديل أي فائدة حالية. متابعة؟')){f.value='';return}
 nw.forEach(i=>S.items.push(unrow(i)));save();render();toast('استُرجعت '+nw.length+' فائدة ✓');f.value=''}catch(e){toast('ملف غير صالح')}};r.readAsText(file)}}
/* ---------- actions ---------- */
const A={
 qsearch:()=>goSearch(),sci_clr:()=>{S.sciShow=null;render()},lib_back:()=>{if(S.favV){if(S.fieldF){S.fieldF='';render();scrollTo(0,0)}else{S.favV=false;S.tab='map';render();scrollTo(0,0)}return}const F=S.from;if(S.inbox){S.inbox=null;if(F){S.from=null;S.tab=F.t;render();requestAnimationFrame(()=>window.scrollTo(0,F.y||0))}else render();return}if(S.sciShow){S.sciShow=null;render();return}if(S.nbF&&S.topicF){S.topicF='';window.scrollTo(0,0);render();return}if(F){S.from=null;S.fieldF='';S.nbF='';S.topicF='';S.tab=F.t;render();requestAnimationFrame(()=>window.scrollTo(0,F.y||0));return}if(S.nbF&&S.topicF)S.topicF='';else if(S.nbF)S.nbF='';else{S.fieldF='';S.topicF=''}window.scrollTo(0,0);render()},tab:d=>{if(d.t==='inbox'&&S.tab!=='inbox'&&typeof navPush==='function'&&(NAV.length===0||NAV[NAV.length-1].tab!==S.tab))navPush();S.from=null;S.sciShow=null;S.inbox=null;S.tab=d.t;if(d.t!=='lib'){S.selMode=S.tab==='studio'?S.selMode:false}closeSheet();window.scrollTo(0,0);render()},
 new:()=>{const c=S.tab==='lib'&&hereCtx();sheetCapture(null,c||undefined)},new_here:()=>sheetCapture(null,hereCtx()),vw_set:d=>{vwSet(d.k,d.v,d.c);if(d.c&&d.c.startsWith('lab'))sheetLabList();else render()},
 close:closeSheet,
 theme:()=>{const t=document.documentElement.dataset.theme==='dark'?'':'dark';document.documentElement.dataset.theme=t;S.theme=t||'light';localStorage.setItem('theme',S.theme)},
 st_sec:d=>{S.stSec=d.p||'';render();window.scrollTo(0,0)},
 settings:()=>sheetSettings(''),set_sec:d=>sheetSettings(d.p),set_back:()=>sheetSettings(''),
 brainst:d=>{localStorage.setItem('brain',d.p);sheetSettings();render()},
 skin:d=>{document.documentElement.dataset.skin=d.p;localStorage.setItem('skin',d.p);applyTod();sheetSettings();render()},
 tod:d=>{localStorage.setItem('tod',d.p);applyTod();sheetSettings();render()},
 pal:d=>{document.documentElement.dataset.pal=d.p;localStorage.setItem('pal',d.p);sheetSettings();render()},
 open:d=>{if(S.selMode&&$('#sheet').classList.contains('on')===false){A.pick(d);return}sheetItem(d.id)},
 pick:(d,el,e)=>{e&&e.stopPropagation();S.sel.has(d.id)?S.sel.delete(d.id):S.sel.add(d.id);render()},
 selmode:()=>{S.selMode=!S.selMode;if(!S.selMode)S.sel.clear();render()},
 selall:()=>{S.items.filter(matches).forEach(i=>S.sel.add(i.id));render()},
 selclr:()=>{S.sel.clear();render()},
 selideas:()=>{S.sel=new Set(S.items.filter(i=>i.idea).map(i=>i.id));render()},
 selfav:()=>{S.sel=new Set(S.items.filter(i=>i.fav).map(i=>i.id));render()},
 tolib:()=>{S.tab='lib';S.selMode=true;render()},
 field:d=>{S.fieldF=d.f;S.nbF='';S.topicF='';render()},
 nb:d=>{S.nbF=d.f;S.topicF='';render()},tpf:d=>{S.topicF=d.p;render()},
 i_fu:d=>sheetFU(d.id),
 md_chk:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const body=bodyNoTitle(i).replace(YTRE,'').trim(),bl=body.split('\n'),ln=+d.ln,isC=x=>/^\s*[-*•]\s+\[( |x|X)\]\s+/.test(x);const k=bl.slice(0,ln).filter(isC).length;const all=String(i.text).split('\n'),off=all.filter(isC).length-bl.filter(isC).length;let c=-1;for(let j=0;j<all.length;j++){if(isC(all[j])&&++c===off+k){all[j]=all[j].replace(/\[( |x|X)\]/,m=>/x/i.test(m)?'[ ]':'[x]');break}}i.text=all.join('\n');save();sheetItem(i.id)},
 i_nat:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const was=natOf(i);i.nat=d.k;i.idea=d.k==='idea';if(d.k!=='fw'&&!MINE_DEG.includes(i.degree))i.degree='فكرة | خاطرة';if(d.k==='fw'&&MINE_DEG.includes(i.degree))i.degree='تأليفي';
  if(d.k==='task'&&!(i.task&&i.task.st))i.task={st:'todo',due:0,time:false};save();toast(NAT[d.k][0]+' صارت '+NAT[d.k][1]);
  if(was==='kh'&&d.k==='idea'&&S.aiOn&&!(i.lab&&i.lab.no)&&!isVault(i)){labRun(i.id);return}sheetItem(i.id);render()},
 tsk_st:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.task=Object.assign(i.task||{},{st:d.k});if(d.k==='done')i.task.doneAt=Date.now();else delete i.task.doneAt;save();toast(d.k==='done'?'أُنجزت ✓':'حُدّثت المهمة');if(d.from!=='list')sheetItem(i.id);render()},
 tsk_cal:async(d,el)=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;el.disabled=true;try{await tskCal(i);toast('أُضيفت إلى تقويمك ✓');sheetItem(i.id)}catch(e){toast(e.message);el.disabled=false}},
 tsk_new:()=>sheetCapture(null,{nat:'task',field:'صندوق الأفكار',notebook:TASK_NB}),
 dup_open:()=>{openSheet('<div class="hd"><h2>🧹 كشف المكررات</h2></div><p class="muted">جارٍ الفحص…</p>');setTimeout(()=>sheetDups(true),30)},dup_go:()=>dupGo(),more:()=>{S.lim=(S.lim||60)+120;render()},
 anb_open:()=>{ANB.plan=null;anbSheet()},anb_go:()=>anbGo().catch(e=>{ANB.run=false;toast('تعذّر: '+e.message)}),
 srt_open:()=>sheetSort(),srt_ai:(d,el)=>{el.disabled=true;sortAI()},srt_stop:(d,el)=>{S.srtStop=1;el.disabled=true;el.textContent='يتوقف…'},
 srt_ok:d=>{const i=S.items.find(x=>x.id===d.id);srtApply(i);save();sheetSort();render()},
 srt_no:d=>{const i=S.items.find(x=>x.id===d.id);if(i){delete i.sg;i.sgskip=1}save();sheetSort()},
 srt_all:()=>{const L=S.items.filter(i=>i.sg&&SORTABLE(i)&&(i.sg.conf==='high'||!i.sg.conf));L.forEach(i=>srtApply(i));save();prefsSave();sheetSort();render();toast('نُقلت '+L.length+' فائدة ✓')},
 srt_pick:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;srtApply(i,{field:d.f,notebook:d.n,topic:d.t},true);save();sheetSort();render()},
 srt_other:d=>sheetPick(d.id,'srt'),

 fu_q:(d,el)=>{const t=new Date();t.setDate(t.getDate()+(+d.n));t.setHours(9,0,0,0);fuPick=t.getTime();document.querySelectorAll('[data-act=fu_q]').forEach(c=>c.classList.toggle('on',c===el));const dt=$('#fu_date');if(dt)dt.value=new Date(t.getTime()-t.getTimezoneOffset()*6e4).toISOString().slice(0,10)},
 fu_save:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;if(!fuPick){toast('اختر موعد المتابعة');return}const next=$('#fu_next').value.trim(),mv=$('#fu_move')&&$('#fu_move').checked,cal=$('#fu_cal')&&$('#fu_cal').checked;
  const had=fuOpen(i);i.fu=Object.assign(i.fu||{},{st:'open',due:fuPick,next});fuLog(i,(had?'تعديل الموعد: ':'بدء المتابعة: ')+new Date(fuPick).toLocaleDateString('ar',{day:'numeric',month:'long'}));if(mv){i.field='صندوق الأفكار';i.notebook=FU_NB}
  save();closeSheet();toast('حُفظت المتابعة 🔔');render();if(cal){const t=new Date(fuPick);t.setHours(9,0,0,0);sheetEvent({title:'متابعة: '+(i.title||autoTitle(i.text)),notes:(next?'الخطوة التالية: '+next+'\n\n':'')+bodyNoTitle(i).slice(0,500),url:location.origin+'/#i='+i.id,date:t.getTime()})}},
 fu_done:(d,el,e)=>{e&&e.stopPropagation();const i=S.items.find(x=>x.id===d.id);if(!i||!i.fu)return;i.fu.st='done';fuLog(i,'تمت المتابعة');save();closeSheet();render();toast('أحسنت ✓ أُغلقت المتابعة')},
 fu_stop:d=>{const i=S.items.find(x=>x.id===d.id);if(!i||!i.fu)return;i.fu.st='off';fuLog(i,'أُوقفت المتابعة');save();closeSheet();render();toast('أُوقفت المتابعة')},
 fu_snz:(d,el,e)=>{e&&e.stopPropagation();const i=S.items.find(x=>x.id===d.id);if(!fuOpen(i))return;const t=new Date(Math.max(i.fu.due,Date.now()));t.setDate(t.getDate()+7);t.setHours(9,0,0,0);i.fu.due=t.getTime();fuLog(i,'أُجّلت أسبوعاً');save();render();toast('أُجّلت إلى '+fuLabel(i))},
 shimg_pick:()=>sheetShelfImg(),
 shimg_set:async d=>{PREFS.shelfImg=PREFS.shelfImg||{};const k=S.fieldF+'|'+S.nbF;if(d.p)PREFS.shelfImg[k]=d.p;else delete PREFS.shelfImg[k];closeSheet();render();await prefsSave();toast(d.p?'تم تعيين صورة الرف ✓':'أُزيلت صورة الرف')},
 nbgo:(d,el,e)=>{e.stopPropagation();libFrom();S.tab='lib';window.scrollTo(0,0);S.fieldF=d.f;S.nbF=d.n;S.topicF='';render()},
 vault_open:()=>sheetVault(),vault_go:()=>vaultGo(),vault_lock:()=>vaultLock(false),newlib:()=>sheetNewLib(),gp_focus:(d,el)=>{el.classList.toggle('on');const g=genPref();const box=el.parentElement;g.focus=[...box.querySelectorAll('.chip.on')].map(c=>c.dataset.v);gpSave(g)},nl_save:()=>saveNewLib(),newshelf:d=>newShelf(d.f),newsub:(d,el,e)=>{if(e)e.stopPropagation();newSub(d.f,d.n)},domain:d=>{S.tab='lib';S.fieldF=d.f;S.nbF='';S.topicF='';render()},
 topic:(d,el,e)=>{e.stopPropagation();libFrom();S.tab='lib';window.scrollTo(0,0);S.topicF=d.p;S.fieldF='';S.nbF='';render()},
 topicclr:()=>{S.topicF='';render()},
 rv_deck:d=>{S.deck=d.k;try{localStorage.setItem('deck',d.k)}catch(e){}render()},rv_start:()=>{S.rvOn=true;S.rv={show:false,typed:''};window.scrollTo(0,0);render();rvPrefetch(srsQueue(S.deck||''))},rv_home:()=>{if(S.rvOn)markStudyDay();S.rvOn=false;render()},
 pr_new:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;if(!S.aiOn){toast('الذكاء الاصطناعي متوقف في الإعدادات');return}const av={};av[i.id]=i.pr&&(i.pr.k==='c'?'العبارة: '+i.pr.h:'السؤال: '+i.pr.q);toast('يجهّز بديلاً…');const old=i.pr;const n=await prGen([i],av);if(!n){i.pr=old;toast('تعذّر الآن، جرّب بعد قليل')}S.rv.show=false;render()},
 pr_edit:d=>sheetPrEdit(d.id),pr_save:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const k=$('#pr_k').value;if(k==='q'){const q=$('#pr_q').value.trim();if(q.length<4){toast('اكتب السؤال');return}i.pr={k:'q',q,m:'me',at:Date.now()}}else{const h=prFind(rvBody(i),$('#pr_h').value.trim());if(!h){toast('العبارة غير موجودة في النص كما كُتبت');return}i.pr={k:'c',h,m:'me',at:Date.now()}}save();closeSheet();S.rv.show=false;render();toast('حُفظت البطاقة ✓')},
 rv_show:()=>{const t=$('#rv_typed');S.rv={show:true,typed:t?t.value.trim():''};render()},rv_g:d=>{srsGrade(d.id,+d.g);markStudyDay()},rv_undo:()=>srsUndoLast(),rv_now:d=>{S.rvForce=d.id;render()},
 rv_susp:d=>{const i=S.items.find(x=>x.id===d.id);if(!confirm('استبعاد هذه الفائدة من المراجعة؟ تبقى في مكتبتك، ويمكن إعادتها من إعدادات المراجعة.'))return;i.srs='susp';save();S.rv={show:false,typed:''};render();toast('استُبعدت من المراجعة')},
 rv_cfg:()=>sheetSrsCfg(),rv_cfgsave:()=>{const c={algo:$('#s_algo').value,ret:+$('#s_ret').value||0.9,newDay:Math.max(0,+$('#s_new').value||0),revDay:Math.max(10,+$('#s_rev').value||200),learn:$('#s_learn').value.split(/[\s,،]+/).map(Number).filter(x=>x>0),grad:Math.max(1,+$('#s_grad').value||1),easy:Math.max(1,+$('#s_easy').value||4)};if(!c.learn.length)c.learn=[1,10];localStorage.setItem('srscfg',JSON.stringify(c));PREFS.srs=c;prefsSave();closeSheet();render();toast('حُفظت الإعدادات في كل أجهزتك')},
 rv_reset:()=>{localStorage.removeItem('srscfg');delete PREFS.srs;prefsSave();closeSheet();render();toast('أُعيدت قيم أنكي الافتراضية')},rv_unsusp:()=>{S.items.forEach(i=>{if(i.srs==='susp')i.srs=i.reps?'review':'new'});save();closeSheet();render();toast('أُعيدت البطاقات المستبعدة')},
 login:()=>login(false),signup:()=>login(true),resend:(d,el,e)=>{e&&e.preventDefault&&e.preventDefault();resendConf()},logout,
 c_save:()=>saveCapture(false),c_save_lab:()=>saveCapture(true),
 c_nat:d=>{capNat=d.k;capNatManual=true;natApply()},
 c_tst:(d,el)=>{capTask=Object.assign(capTask||{},{st:d.k});el.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===el))},
 c_refai:async(d,el)=>{const t=$('#c_type').value,keys=refKeys(t);const leg=[$('#c_author').value,$('#c_source').value,$('#c_volume').value].map(x=>x.trim()).filter(Boolean).join(' | ');const tail=$('#c_text').value.trim().split('\n').slice(-4).join('\n');if(!leg&&!tail){toast('لا يوجد توثيق لفكّه');return}const lbl=el.innerHTML;el.disabled=true;el.textContent='جارٍ قراءة التوثيق…';try{const j=parseJSON(await ai('refparse',{type:t,keys:keys.map(([k,n])=>({k,n})),legacy:leg,tail}));if(!j||!j.fields)throw new Error('لم أفهم الرد');let n=0;document.querySelectorAll('#c_ref .rf').forEach(inp=>{const v=String(j.fields[inp.dataset.k]||'').trim();if(v){inp.value=v;n++}});if(j.type&&j.type!==t&&TYPES.includes(j.type)&&n===0){toast('يبدو أن النوع الأنسب: '+j.type)}capRef=Object.assign(capRef||{},readRef());refSync();toast(n?`مُلئت ${n} خانات — راجعها ثم احفظ`:'لم أجد ما يملأ الخانات')}catch(e){toast('تعذّر: '+e.message)}el.disabled=false;el.innerHTML=lbl},
 c_apply:d=>applySug(d.k,d.v),
 c_link:(d,el)=>{el.checked?capLinks.add(d.id):capLinks.delete(d.id)},
 c_idea:(d,el,e)=>{if(e.target.id!=='c_idea'){const c=$('#c_idea');c.checked=!c.checked}},
 qn_cls:d=>sheetCls(d.id),cls_rules:()=>sheetClsRules(),
 cls_pick:(d,el)=>{const f=$('#k_field');if(!f)return;f.value=d.f;$('#k_nb').innerHTML=nbOpts(d.f,d.n);$('#k_tp').value=d.t||'';document.querySelectorAll('.cchip').forEach(b=>b.classList.toggle('on',b===el))},
 mv_open:()=>sheetMoves(''),mv_find:()=>sheetMoves(($('#mv_q')||{}).value||''),
 mv_undo:async d=>{const m=(PREFS.mvLog||[]).find(x=>String(x.at)===d.at&&x.id===d.id);const i=S.items.find(x=>x.id===d.id);if(!m||!i)return;moveItem(i,{field:m.from.f,notebook:m.from.nb,topic:m.from.tp},'إرجاع');save();await prefsSave();sheetMoves(($('#mv_q')||{}).value||'');render();toast('أُرجعت إلى '+locStr(m.from))},
 cons_lib:d=>sheetCons(d.f||''),
 cons_save:async d=>{const f=d.f;const L=nbList(f);const o={};const ds=$('#cs__').value.trim();if(ds!==(CLS_DEF[f]||{})._)o._=ds;L.forEach((n,k)=>{const a=$('#cs_'+k+'a').value.trim(),b=$('#cs_'+k+'b').value.trim();const df=(CLS_DEF[f]||{})[n]||['',''];if(a!==(df[0]||'')||b!==(df[1]||''))o[n]=[a,b]});
  PREFS.cls=PREFS.cls||{};if(Object.keys(o).length)PREFS.cls[f]=o;else delete PREFS.cls[f];await prefsSave();toast('حُفظ الدستور ✓');sheetCons('')},
 cons_reset:async d=>{if(!confirm('استعادة الصياغة الأصلية لهذه المكتبة وحذف تعديلاتك عليها؟'))return;delete (PREFS.cls||{})[d.f];await prefsSave();sheetCons(d.f)},
 aud_open:()=>sheetAud(),aud_run:()=>audRun(),
 aud_keep:async d=>{PREFS.audOk=(PREFS.audOk||[]).concat([d.id]).slice(-3000);const i=S.items.find(x=>x.id===d.id);if(i)clsLearn(i.text,{field:i.field,notebook:i.notebook,topic:i.topic},null,true);else await prefsSave();sheetAud()},
 aud_move:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;moveItem(i,{field:d.f,notebook:d.n},'مراجعة الاتساق');save();await clsLearn(i.text,{field:d.f,notebook:d.n},null,true);sheetAud();render()},
 aud_other:d=>sheetPick(d.id,'aud'),
 pk_ok:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const v=clsRead();if(!String(v.notebook||'').trim()&&v.field!==VAULT_LIB){toast('اختر الرف أيضاً');return}if(d.k==='srt'){i.sg=i.sg||{};srtApply(i,v,true);save();sheetSort();render();return}if(d.k==='mv'&&v.field===i.field&&(v.notebook||'')===(i.notebook||'')&&(v.topic||'')===(i.topic||'')){toast('هي في هذا المكان أصلاً');return}moveItem(i,v,d.k==='aud'?'مراجعة الاتساق':'نقل يدوي');save();await clsLearn(i.text,v,null,true);if(d.k==='aud')sheetAud();else closeSheet();render();if(d.k==='mv')toast('نُقلت إلى '+(v.notebook||v.field)+(v.topic?' › '+v.topic:'')+' ✓')},
 mv_item:d=>sheetMove(d.id),mv_tp:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const v={field:i.field,notebook:i.notebook||'',topic:d.t};moveItem(i,v,'نقل يدوي');save();await clsLearn(i.text,v,null,true);closeSheet();render();toast(d.t?'نُقلت إلى مجلد '+d.t+' ✓':'أُخرجت من المجلد ✓')},
 mv_ai:async d=>{const i=S.items.find(x=>x.id===d.id);const box=$('#mv_sg');if(!i||!box||isVault(i))return;if(!S.aiOn){toast('الذكاء الاصطناعي متوقف في الإعدادات');return}box.innerHTML='<div class="spnote">يقرأ الفائدة ويقارنها بدستور التصنيف…</div>';let s=null;try{s=await clsDecide(i)}catch(e){}if(!$('#mv_sg'))return;if(!s){box.innerHTML='<div class="spnote">تعذّر الاقتراح الآن، اختر المكان بنفسك.</div>';return}box.innerHTML=altChips(s,'cls_pick',d.id)+'<div class="spnote" style="margin:4px 0 0">اضغط اقتراحاً فيملأ الحقول بالأسفل، ثم «نقل إلى هنا».</div>'},

 cls_save:async d=>{const i=S.items.find(x=>x.id===d.id);const v=clsRead();const prev=QSUG[d.id];QSUG[d.id]=Object.assign(v,{src:'manual',why:'اخترته بنفسك'});qsSave();closeSheet();qnRefresh();if(i)await clsLearn(i.text,v,prev,prev&&prev.src==='ai'&&prev.conf!=='high');toast('اعتُمد التصنيف ✓ وسيتعلم منه');if(d.a)setTimeout(()=>qnArchive(d.id,null),200)},
 cls_move:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const v=clsRead();const prev=QSUG[d.id];archUndo={id:i.id,prev:JSON.parse(JSON.stringify(i))};moveItem(i,v,'نقل يدوي لملاحظة سريعة');i.source_app='';delete QSUG[d.id];qsSave();save();closeSheet();render();await clsLearn(i.text,v,prev);toast('نُقلت إلى '+v.field+(v.notebook?' › '+v.notebook:'')+' ✓')},
 cls_forget:async()=>{if(!confirm('نسيان كل أمثلة التصحيح التي تعلّم منها التصنيف؟'))return;PREFS.clsEx=[];await prefsSave();closeSheet();toast('نُسيت')},
 qn_cp:d=>{const i=S.items.find(x=>x.id===d.id);if(i)copyText(i.text)},qn_del:d=>{const i=S.items.find(x=>x.id===d.id);if(!i||!confirm('حذف هذه الملاحظة نهائياً؟'))return;const used=delUsed(d.id);S.items.forEach(x=>{if(x.id!==d.id)(x.media||[]).forEach(m=>m.p&&used.add(m.p))});const dm=[...new Set((i.media||[]).filter(m=>m.p).map(m=>m.p))].filter(p=>!used.has(p));if(dm.length&&sb)sb.storage.from('media').remove(dm);S.items=S.items.filter(x=>x.id!==d.id);S.items.forEach(x=>x.links=(x.links||[]).filter(l=>l!==d.id));S.sel.delete(d.id);delete QSUG[d.id];qsSave();save();render();toast('حُذفت ✓')},
 it_del:d=>{const i=S.items.find(x=>x.id===d.id);if(!i||!confirm('حذف هذه الفائدة نهائياً؟\n«'+String(i.title||cpBody(i)).slice(0,60)+'»'))return;const used=delUsed(d.id);S.items.forEach(x=>{if(x.id!==d.id)(x.media||[]).forEach(m=>m.p&&used.add(m.p))});const dm=[...new Set((i.media||[]).filter(m=>m.p).map(m=>m.p))].filter(p=>!used.has(p));if(dm.length&&sb)sb.storage.from('media').remove(dm);S.items=S.items.filter(x=>x.id!==d.id);S.items.forEach(x=>x.links=(x.links||[]).filter(l=>l!==d.id));S.sel.delete(d.id);save();render();toast('حُذفت ✓')},
 it_del_now:id=>{const d={id};const i=S.items.find(x=>x.id===id);if(!i)return;const used=delUsed(d.id);S.items.forEach(x=>{if(x.id!==d.id)(x.media||[]).forEach(m=>m.p&&used.add(m.p))});const dm=[...new Set((i.media||[]).filter(m=>m.p).map(m=>m.p))].filter(p=>!used.has(p));if(dm.length&&sb)sb.storage.from('media').remove(dm);S.items=S.items.filter(x=>x.id!==d.id);S.items.forEach(x=>x.links=(x.links||[]).filter(l=>l!==d.id));S.sel.delete(d.id);save();closeSheet();render()},
 c_del:d=>{if(confirm('حذف هذه الفائدة نهائياً؟')){const dm=((S.items.find(i=>i.id===d.id)||{}).media||[]).filter(m=>m.p).map(m=>m.p).concat(capMedia.filter(m=>m.p).map(m=>m.p));capNew=[];{const used=delUsed(d.id);S.items.forEach(x=>{if(x.id!==d.id)(x.media||[]).forEach(m=>m.p&&used.add(m.p))});const dm2=[...new Set(dm)].filter(p=>!used.has(p));if(dm2.length&&sb)sb.storage.from('media').remove(dm2)}S.items=S.items.filter(i=>i.id!==d.id);S.items.forEach(i=>i.links=(i.links||[]).filter(l=>l!==d.id));S.sel.delete(d.id);save();closeSheet();render()}},
 c_ai:async(d,el)=>{const t=$('#c_text').value.trim();if(!t){toast('اكتب الفائدة أولاً');return}el.disabled=true;el.textContent='جارٍ التصنيف…';
  try{const j=parseJSON(await ai('classify',{ex:clsEx(),text:t,topics:topics(),shelves:SHELVES.map(d=>({n:d.n,nb:[...new Set([...d.nb,...S.items.filter(i=>i.field===d.n).map(i=>i.notebook).filter(Boolean)])]}))}));if(j){const m={field:'c_field',type:'c_type',degree:'c_degree',topic:'c_topic',source:'c_source',author:'c_author',volume:'c_volume'};Object.entries(m).forEach(([k,id])=>{if(j[k]&&$('#'+id)){const el2=$('#'+id);if(el2.tagName==='SELECT'){if([...el2.options].some(o=>o.text===j[k]))el2.value=j[k]}else el2.value=j[k]}});if(j.field){$('#c_notebook').innerHTML=nbOpts($('#c_field').value,'');dirty.add('c_field')}if(j.notebook){setNb(j.notebook);dirty.add('c_notebook')}if(j.tags&&j.tags.length)$('#c_tags').value=j.tags.join('، ');if(j.title&&!$('#c_title').value.trim())$('#c_title').value=j.title;if(j.nat&&NAT[j.nat]&&!capNatManual){capNat=j.nat;natApply()}if(j.icon&&!capIconManual){capIcon=j.icon;$('#c_iconbtn').innerHTML=icoH(capIcon)}toast('صُنّفت ✓')}}catch(e){toast('تعذّر الذكاء، استخدم الاقتراحات المحلية')}
  el.disabled=false;el.innerHTML=ic('spark')+' صنّف بالذكاء'},
 i_fav:d=>{const i=S.items.find(x=>x.id===d.id);i.fav=!i.fav;save();sheetItem(d.id);render()},
 i_copy:d=>sheetCopy(d.id),
 cp_style:d=>{cpStyle=d.s;localStorage.setItem('cpstyle',d.s);d.id==='__many'?sheetCopyMany():sheetCopy(d.id)},
 cp_many:()=>sheetCopyMany(),
 cp_do:d=>{if(d.id==='__many'){const L=S.items.filter(i=>S.sel.has(i.id)),B=cpBody;let t;if(d.m==='text')t=L.map(B).join('\n\n');else if(d.m==='ref')t=[...new Set(L.map(i=>cite(i,cpStyle,true).txt).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar')).join('\n');else t=L.map(i=>{const c=cite(i,cpStyle).txt;return B(i)+(c?'\n'+(cpStyle==='ar'?'— ':'')+c:'')}).join('\n\n');copyText(t);closeSheet();return}const i=S.items.find(x=>x.id===d.id);if(!i)return;const c=cite(i,cpStyle),b=cpBody(i);copyText(d.m==='text'?b:d.m==='ref'?c.txt:b+'\n\n'+(cpStyle==='ar'?'— ':'')+c.txt);closeSheet()},
 i_card:d=>shareCard(S.items.find(x=>x.id===d.id)),
 i_pub:d=>sheetPub(d.id),ev_new:()=>sheetEvent(),gcal_on:()=>gcalConnect(),gcal_off:async()=>{if(!confirm('فصل تقويم Google عن التطبيق؟'))return;try{await calApi('gcal_off');await calStatus(true);sheetSettings();toast('فُصل تقويم Google')}catch(e){toast('تعذّر: '+e.message)}},ev_add:()=>evAdd(),cal_refresh:async()=>{await loadCal(true);sheetSettings();toast('حُدّثت المواعيد')},i_remind:d=>{const i=S.items.find(x=>x.id===d.id);const t=new Date();t.setDate(t.getDate()+1);t.setHours(20,0,0,0);sheetEvent({title:'مراجعة: '+(i.title||autoTitle(i.text)),notes:bodyNoTitle(i).slice(0,600),url:location.origin+'/#i='+i.id,date:t.getTime()})},qn_save:()=>qnSave(),qn_mic:()=>qnRec(),qn_arch:(d,el)=>qnArchive(d.id,el),qn_apply:d=>qnApply(d.id),p_ai:(d,el)=>pubAI(d,el),p_x:(d,el)=>pubX(d,el),p_note:(d,el)=>pubNote(d,el),p_fmt:d=>pubFmt(d),p_undo:d=>pubUndo(d),p_slidere:async d=>{const i=S.items.find(x=>x.id===d.id);await drawSlide(i)},p_ig:(d,el)=>pubIG(d,el),p_wa:()=>pubWA(),p_wacopy:async()=>{try{await navigator.clipboard.writeText($('#p_wa').value);toast('نُسخ النص ✓')}catch(e){toast('تعذّر النسخ')}},
 soc_on:d=>socConnect(d.p),soc_off:async d=>{if(!confirm('فصل الحساب عن التطبيق؟ يمكنك ربطه لاحقاً.'))return;try{await socApi('disconnect',{platform:d.p});await socLoad(true);toast('فُصل الحساب');sheetSettings()}catch(e){toast('تعذّر: '+e.message)}},
 i_edit:d=>sheetCapture(d.id),
 src:d=>{if(!cloud||!user){toast('المصادر تحتاج تسجيل الدخول');return}srcOpen(d.t)},
 src_x:()=>{$('#srcpanel').hidden=true},
 src_go:async()=>{const q=$('#srcq').value.trim();if(!q)return;const el=$('#srcres');el.innerHTML='<div class="spnote"><span class="spin"></span> جارٍ البحث في المصدر…</div>';
  try{const ref=srcT==='quran'&&/^\d{1,3}\s*[:：/]\s*\d{1,3}(\s*-\s*\d{1,3})?$/.test(q);srcItems=await srcFetch(srcT,ref?{ref:q}:{q});srcRender()}catch(e){el.innerHTML='<div class="spnote">تعذّر الوصول إلى المصدر الآن، حاول بعد قليل.</div>'}},
 src_pick:d=>{const it=srcItems[+d.i];if(!it)return;
  if(srcT==='quran'){const all=srcItems.length>1&&srcItems.every((x,k)=>k===0||x.sn===srcItems[0].sn&&x.ayah===srcItems[k-1].ayah+1)&&/[-–]/.test($('#srcq').value);srcInsert(all?`﴿${srcItems.map(x=>x.text.trim()+' ('+x.ayah+')').join(' ')}﴾ [${it.surah}: ${srcItems[0].ayah}-${srcItems[srcItems.length-1].ayah}]`:qRef(it))}
  else if(srcT==='hadith')srcInsert(hRef(it))
  else srcInsert(`«${it.text}»`,{c_source:it.book,c_author:it.author,c_volume:[it.vol?'ج'+it.vol:'',it.page?'ص'+it.page:''].filter(Boolean).join('، ')});
  $('#srcpanel').hidden=true},
 q_auto:async(d,el)=>{const ta=$('#c_text');const segs=[...ta.value.matchAll(/﴿([^﴾]+)﴾/g)];if(!segs.length){toast('لا توجد آيات بين ﴿ ﴾ في النص');return}
  el.disabled=true;el.textContent='جارٍ ضبط الآيات…';let txt=ta.value,n=0;tashUndo={t:ta.value,h:$('#c_title').value};
  for(const m of segs){try{const items=await srcFetch('quran',{q:m[1]});let best=null,bs=0;items.forEach(x=>{const sc=simW(m[1],x.text);if(sc>bs){bs=sc;best=x}});
   if(best&&bs>=.6){const after=txt.slice(txt.indexOf(m[0])+m[0].length);const hasRef=/^\s*\[[^\]]+\]/.test(after);txt=txt.replace(m[0],hasRef?`﴿${best.text.trim()}﴾`:qRef(best));n++}}catch(e){}}
  ta.value=txt;$('#c_undo').hidden=false;el.disabled=false;el.textContent='ضبط كل الآيات المكتوبة بين ﴿ ﴾ تلقائياً';toast(n?`ضُبطت ${n} من ${segs.length} آيات بالنص العثماني ✓`:'لم أجد مطابقة موثوقة؛ استعمل البحث')},
 law_ins:()=>{const l=LAWS[+$('#lawsel').value];const a=$('#lawart').value.trim();srcInsert(`[${a?'المادة ('+a+') من ':''}${l.d} ب${l.n.startsWith('قانون')?'إصدار ':'شأن '}${l.n} — ${lawUrl(l.id)}]`,{c_source:l.d+' — '+l.n,c_volume:a?'المادة '+a:''});const t=$('#c_type');if(t&&[...t.options].some(o=>o.text==='نص تشريعي')){t.value='نص تشريعي';dirty.add('c_type')}$('#srcpanel').hidden=true},
 law_open:()=>{const l=LAWS[+$('#lawsel').value];window.open(lawUrl(l.id),'_blank','noopener')},
 mtog:d=>{const st=mapSt();st.o=st.o.includes(d.k)?st.o.filter(x=>x!==d.k):[...st.o,d.k];mapSave(st);render()},
 ltog:d=>{const st=mapSt();st.L=st.L.includes(d.f)?st.L.filter(x=>x!==d.f):[...st.L,d.f];mapSave(st);render()},
 ed_open:d=>{const k=d.k||'lib';if(k==='lib')sheetEd('lib');else if(k==='nb')sheetEd('nb',S.fieldF);else sheetEd('tp',S.fieldF,S.nbF)},ed_done:()=>{closeSheet();render()},ed_back:()=>edReturn(),
 ed_item:d=>sheetEdItem(d.n),ed_del:d=>sheetEdDel(d.n),
 ed_save:d=>{const n=d.n,{k,f}=ED;const nm=($('#ed_n')||{}).value;const to=String(nm||n).trim();const e=$('#ed_e')?$('#ed_e').value.trim():'';const c=(document.querySelector('input[name=ed_c]:checked')||{}).value;
  if(!edRename(n,to))return;const nn=to||n;
  if(k==='lib'){PREFS.libStyle=PREFS.libStyle||{};const st=PREFS.libStyle[nn]=Object.assign({},PREFS.libStyle[nn]);if(e){st.e=e;LIB_E[nn]=e}if(c){st.c=c;const dd=SHELVES.find(x=>x.n===nn);if(dd)dd.c=c}(PREFS.libs||[]).forEach(L=>{if(L.n===nn){if(e)L.e=e;if(c)L.c=c}})}
  else if(k==='nb'&&e&&e!==shelfE(nn)){PREFS.nbE=PREFS.nbE||{};PREFS.nbE[nn]=e;SHELF_E[nn]=e}
  save();prefsSave();toast('حُفظ ✓');edReturn()},
 ed_delgo:d=>{const m=edDelete(d.n);toast(m?'نُقلت '+fawaidN(m)+' وحُذف ✓':'حُذف ✓');edReturn()},
 lo_def:()=>{PREFS.libOrder=null;libOrderApply();prefsSave();sheetEd('lib');render();toast('عاد الترتيب المقترح ✓')},mall:d=>{const st={o:[],L:[]};if(d.v!=='0')st.L=[...new Set(SHELVES.map(x=>x.n).concat(S.items.map(i=>i.field)))];if(d.v==='1')st.o=[...new Set(S.items.filter(i=>i.topic&&i.topic.trim()).map(i=>(i.field||'صندوق الأفكار')+'|'+(i.notebook||'بلا رف')))];mapSave(st);render()},
 c_icons:()=>{const el=$('#c_iconpick');if(!el.hidden){el.hidden=true;return}el.innerHTML=`<div class="row" style="gap:8px;margin-bottom:6px"><div class="ipauto" style="flex:1" data-act="c_icon" data-e="">✨ تلقائي حسب الموضوع</div>${cloud&&user?`<div class="ipauto" style="flex:1" data-act="c_icons_lib">🎨 الرموز</div>`:''}</div>`+ICON_SETS.map(([n,str])=>`<div class="iph">${n}</div><div class="ipg">${[...new Intl.Segmenter('ar',{granularity:'grapheme'}).segment(str)].map(x=>`<button type="button" data-act="c_icon" data-e="${x.segment}">${x.segment}</button>`).join('')}</div>`).join('');el.hidden=false},
 c_icon:d=>{capIconManual=!!d.e;capIcon=d.e||suggestIcon({title:$('#c_title').value,text:$('#c_text').value,field:$('#c_field').value,notebook:$('#c_notebook').value});$('#c_iconbtn').innerHTML=icoH(capIcon);$('#c_iconpick').hidden=true},
 c_title:async(d,el)=>{const t=$('#c_text').value.trim();if(!t){toast('اكتب الفائدة أولاً');return}
  if(S.aiOn){el.disabled=true;try{const j=parseJSON(await ai('title',{text:t}));if(j&&j.title){$('#c_title').value=j.title;if(j.icon&&!capIconManual){capIcon=j.icon;$('#c_iconbtn').innerHTML=icoH(capIcon)}}}catch(e){$('#c_title').value=autoTitle(t)}el.disabled=false}
  else $('#c_title').value=autoTitle(t);
  if(!capIconManual){capIcon=suggestIcon({title:$('#c_title').value,text:t,field:$('#c_field').value,notebook:$('#c_notebook').value});$('#c_iconbtn').innerHTML=icoH(capIcon)}},
 c_tash:async(d,el)=>{const ta=$('#c_text'),tt=$('#c_title');if(!ta.value.trim())return;tashUndo={t:ta.value,h:tt.value};
  if(d.l==='none'){ta.value=stripTash(ta.value);tt.value=stripTash(tt.value);$('#c_undo').hidden=false;toast('أُزيل التشكيل');return}
  if(!S.aiOn){toast('التشكيل الجزئي والكامل يعمل بعد تفعيل المساعد الذكي (مفتاح Anthropic)');return}
  el.disabled=true;const old=el.textContent;el.textContent='جارٍ التشكيل…';
  try{const P=[];const prot=ta.value.replace(/﴿[^﴾]*﴾|«[^»]*»\n\[الراوي:[^\]]*\]/g,m=>{P.push(m);return '⟦'+(P.length-1)+'⟧'});const out=await ai('tashkeel',{text:prot,title:tt.value,level:d.l});const j=parseJSON(out);if(j&&j.text){j.text=j.text.replace(/⟦(\d+)⟧/g,(m,k)=>P[+k]||m);ta.value=j.text;if(j.title)tt.value=j.title;$('#c_undo').hidden=false;toast(d.l==='full'?'شُكّل النص كاملاً ✓':'شُكّلت أواخر الكلمات والمواضع الملتبسة ✓')}else toast('تعذّر التشكيل')}catch(e){toast('تعذّر التشكيل الآن')}
  el.disabled=false;el.textContent=old},
 c_undo:()=>{if(!tashUndo)return;$('#c_text').value=tashUndo.t;$('#c_title').value=tashUndo.h;tashUndo=null;$('#c_undo').hidden=true;toast('رجع النص كما كان')},
 u_refresh:async()=>{await loadUsage(true);sheetSettings();toast('تم تحديث القياس')},
 lk_toggle:async()=>{if(LOCK.on()){localStorage.removeItem('lockId');toast('أُوقف القفل')}else{await lockEnable()}sheetSettings()},
 lk_go:()=>lockVerify(),
 lk_pw:()=>{unlock();logout()},
 m_img:()=>$('#m_imgf').click(),
 m_vid:()=>$('#m_vidf').click(),
 m_yt:()=>{const u=prompt('الصق رابط فيديو يوتيوب');if(!u)return;const y=ytId(u);if(!y){toast('هذا ليس رابط يوتيوب صحيحاً');return}if(capMedia.some(m=>m.y===y)){toast('الفيديو مضاف مسبقاً');return}capMedia.push({k:'yt',y});renderCapMedia()},
 m_rm:d=>{const m=capMedia[+d.i];if(!m)return;if(m.p){if(capNew.includes(m.p)){capNew=capNew.filter(x=>x!==m.p);sb&&sb.storage.from('media').remove([m.p])}else capGone.push(m.p)}capMedia.splice(+d.i,1);renderCapMedia()},
 m_ytplay:(d,t)=>{t.removeAttribute('data-act');t.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${d.y}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="فيديو يوتيوب" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`},
 m_zoom:d=>{const s=SURL[d.p];if(s)lightbox(s.u)},
 bio_go:d=>{const el=document.getElementById('bs'+d.k);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},
 bio_ai:async(d,el)=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const lbl=el.innerHTML;el.disabled=true;el.textContent='جارٍ تنظيم الترجمة…';
  try{const j=parseJSON(await ai('bio',{title:i.title,text:i.text}));if(!j||!j.name||!Array.isArray(j.sections))throw new Error('رد غير مفهوم');i.bio=j;save();sheetItem(i.id);toast('نُظّمت الترجمة ✓')}
  catch(e){toast('تعذّر التنظيم: '+(e.message||''));el.disabled=false;el.innerHTML=lbl}},
 i_connect:async(d,el)=>{const i=S.items.find(x=>x.id===d.id);el.disabled=true;el.textContent='جارٍ البحث…';
  try{const cand=S.items.filter(x=>x.id!==i.id&&(isVault(i)||!isVault(x))).map(x=>({x,s:jac(toks(i.text+' '+i.topic),toks(x.text+' '+x.topic))})).sort((a,b)=>b.s-a.s).slice(0,40).map(o=>({id:o.x.id,text:o.x.text.slice(0,220)}));
   const j=parseJSON(await ai('connect',{text:i.text,candidates:cand}));if(j&&j.related){j.related.forEach(id=>{const o=S.items.find(x=>x.id===id);if(o){if(!i.links.includes(id))i.links.push(id);if(!o.links.includes(i.id))o.links.push(i.id)}});save();toast('رُبطت '+j.related.length+' فوائد'+(j.why?' — '+j.why:''));sheetItem(i.id);render()}}catch(e){toast('تعذّر الاقتراح')}},
 x_card:()=>{const a=need();if(a)shareCard(a[0])},
 x_word:()=>{const a=need();if(a)exportWord(a)},
 x_pdf:()=>{const a=need();if(a)exportPDF(a)},
 x_md:()=>{const a=need();if(a)download('مستودع-الفوائد.md',new Blob([toMD(a)],{type:'text/markdown'}))},
 x_copy:()=>{const a=need();if(a)copyText(a.map(i=>i.text+'\n'+citation(i)).join('\n\n'))},
 x_json:()=>{const a=need();if(a)download('فوائد-محددة.json',new Blob([JSON.stringify(a,null,1)],{type:'application/json'}))},
 x_json_all:()=>download('mustawda-alfawaid-backup.json',new Blob([JSON.stringify(S.items,null,1)],{type:'application/json'})),
 pack_idea:()=>{const a=need();if(a)copyText(packIdea(a))},
 pack_content:()=>{const a=need();if(a)copyText(packContent(a))},
 g_run:async(d,el)=>{const a=need();if(!a)return;el.disabled=true;el.textContent='جارٍ التوليد…';
  try{S.out=await ai('generate',{kind:$('#gKind').value,...genOpts('g',a[0]),note:$('#gNote').value,items:a.slice(0,25).map(i=>({text:i.text,source:i.source,author:i.author,volume:i.volume,degree:i.degree,topic:i.topic}))});render()}catch(e){toast('تعذّر التوليد: '+e.message);el.disabled=false}},
 g_idea:async(d,el)=>{const a=need();if(!a)return;el.disabled=true;el.textContent='جارٍ التقييم…';
  try{S.out=await ai('idea',{items:a.slice(0,25).map(i=>({text:i.text,degree:i.degree,topic:i.topic}))});render()}catch(e){toast('تعذّر التقييم: '+e.message);el.disabled=false}},
 copyout:()=>copyText(S.out),
 drive:()=>driveConnect(),
 imp:()=>$('#impf').click(),
 bulk:()=>{const l=$('#bulk').value.split('\n').map(s=>s.trim()).filter(Boolean);l.forEach(t=>{const s=suggest(t);S.items.push(fix({text:t,field:s.field||'صندوق الأفكار',notebook:s.notebook||'',type:s.type||'أخرى'}))});save();closeSheet();S.tab='lib';render();toast('أُضيفت '+l.length+' فائدة')}
};
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');if(!t)return;
 if(e.target.matches('input[type=checkbox]')&&t.dataset.act!=='c_link')return;
 const f=A[t.dataset.act];if(!f)return;
 if(t.dataset.act==='c_link'&&e.target!==t&&!e.target.matches('input'))return;
 f(t.dataset,t,e)});
document.addEventListener('change',e=>{
 if(e.target.id==='selTopic'){const v=e.target.value;if(v){S.sel=new Set(S.items.filter(i=>i.topic===v||i.topic.startsWith(v+' >')).map(i=>i.id));render();toast(S.sel.size+' فائدة محددة')}}
 const c=e.target.closest('[data-act=c_link]');if(c)A.c_link(c.dataset,c)});
function goSearch(v){if(v!=null)S.q=v;S.fieldF='';S.nbF='';S.topicF='';S.selMode=false;S.tab='lib';closeSheet();window.scrollTo(0,0);render();const q=$('#q');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}
document.addEventListener('input',e=>{if(e.target.id==='hq'){goSearch(e.target.value);return}if(e.target.id==='q'){S.q=e.target.value;clearTimeout(A._q);A._q=setTimeout(render,180)}});
/* ---------- boot ---------- */
/* ---------- صفحة التقويم ---------- */
const WDN=['اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت','أحد'];
const SRCN={g:['Google','#4285F4'],i:['iCloud','#FF453A'],o:['تقويم','#94A3B8']};
function cvState(){if(!S.cv){const n=new Date();S.cv={y:n.getFullYear(),m:n.getMonth(),sel:dayKey(n.getTime())}}return S.cv}
function cvRange(y,m){const f=new Date(y,m,1);const st=new Date(y,m,1-((f.getDay()+6)%7));const en=new Date(st);en.setDate(st.getDate()+42);return {st,en}}
async function loadMonth(force){
 const c=cvState(),k=c.y+'-'+c.m;S.cm=S.cm||{};
 if(!cloud||!user)return;
 const cur=S.cm[k];if(cur&&!force&&(cur.busy||Date.now()-cur.t<5*60000))return;
 S.cm[k]=Object.assign(cur||{events:[]},{busy:true});
 const {st,en}=cvRange(c.y,c.m);
 try{const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
  const r=await fetch('/api/cal?from='+st.getTime()+'&to='+en.getTime(),{headers:{Authorization:'Bearer '+t}});const j=await r.json();
  S.cm[k]={t:Date.now(),events:j.events||[],configured:j.configured!==false&&r.status!==403,error:r.ok?null:(j.error||'err'),partial:j.partial||null};
 }catch(e){S.cm[k]={t:Date.now(),events:(cur&&cur.events)||[],error:'net'}}
 if(S.tab==='cal')render();
}
function evTime(e){if(e.allDay)return 'طوال اليوم';const f=x=>nf({hour:'numeric',minute:'2-digit'}).format(new Date(x));return f(e.start)+(e.end>e.start?' – '+f(e.end):'')}
function vCal(){
 const c=cvState(),k=c.y+'-'+c.m,M=(S.cm||{})[k];setTimeout(()=>loadMonth(),0);
 const {st}=cvRange(c.y,c.m),today=dayKey(Date.now()),evs=(M&&M.events)||[];
 const by={};evs.forEach(e=>{let d=new Date(e.start);const end=e.allDay?e.end-1:e.start;for(let n=0;n<40;n++){const kk=dayKey(d.getTime());(by[kk]=by[kk]||[]).push(e);d.setDate(d.getDate()+1);if(d.getTime()>end)break}});
 let hjf=null;try{hjf=nf({day:'numeric'},'ar-SA-u-ca-islamic-umalqura-nu-latn')}catch(e){}
 let cells='';for(let n=0;n<42;n++){const d=new Date(st);d.setDate(st.getDate()+n);const kk=dayKey(d.getTime()),L=by[kk]||[];
  const src=[...new Set(L.map(e=>e.src||'o'))].slice(0,3);
  cells+=`<button class="cd ${d.getMonth()!==c.m?'out':''} ${kk===today?'td':''} ${kk===c.sel?'sl':''}" data-act="cv_day" data-k="${kk}"><b>${d.getDate()}</b>${hjf?`<small>${hjf.format(d)}</small>`:''}<i>${src.map(s=>`<u style="background:${SRCN[s][1]}"></u>`).join('')}</i></button>`}
 const sd=new Date(c.sel+'T00:00:00'),list=(by[c.sel]||[]).slice().sort((a,b)=>(b.allDay-a.allDay)||a.start-b.start);
 let hjs='';try{hjs=nf({day:'numeric',month:'long',year:'numeric'},'ar-SA-u-ca-islamic-umalqura-nu-latn').format(sd)}catch(e){}
 const mt=nf({month:'long',year:'numeric'}).format(new Date(c.y,c.m,1));
 let state='';
 if(!cloud||!user)state='<div class="none">سجّل الدخول لتظهر مواعيدك</div>';
 else if(!M)state='<div class="none">جارٍ قراءة تقويمك…</div>';
 else if(M.configured===false)state='<div class="none">اربط تقويمك من الإعدادات لتظهر مواعيدك هنا</div>';
 else if(M.error)state='<div class="none">تعذّرت قراءة التقويم الآن · <a data-act="cv_reload">إعادة المحاولة</a></div>';
 const dueN=c.sel===today?due().length:0;
 return `<div class="cvh"><button class="ib" data-act="cv_prev" aria-label="الشهر السابق">${ic('chev').replace('class="i"','class="i" style="transform:scaleX(-1)"')}</button><div class="cvt"><b>${mt}</b>${c.y===new Date().getFullYear()&&c.m===new Date().getMonth()?'':'<a data-act="cv_today">اليوم</a>'}</div><button class="ib" data-act="cv_next" aria-label="الشهر التالي">${ic('chev')}</button></div>
 <div class="card cvg"><div class="cww">${WDN.map(w=>`<span>${w}</span>`).join('')}</div><div class="cgrid">${cells}</div>
 <div class="cleg">${Object.entries(SRCN).filter(([s])=>evs.some(e=>(e.src||'o')===s)).map(([s,[n,col]])=>`<span><u style="background:${col}"></u>${n}</span>`).join('')}${M&&M.busy?'<span class="ld">تحديث…</span>':''}</div></div>
 <div class="cday"><div><b>${nf({weekday:'long',day:'numeric',month:'long'}).format(sd)}</b><small>${hjs}</small></div><button class="btn s" data-act="ev_day">${ic('plus')} حدث</button></div>
 ${state}
 ${dueN?`<div class="card cev rvl" data-act="tab" data-t="review"><span class="tm">🧠</span><div><b>مراجعة اليوم: ${fawaidN(dueN)}</b><small>جلسة المراجعة المتباعدة</small></div>${ic('chev')}</div>`:''}
 ${list.length?list.map(e=>`<div class="card cev" ${e.link?`data-act="cv_open" data-u="${esc(e.link)}"`:''}><i style="background:${SRCN[e.src||'o'][1]}"></i><div><b>${esc(e.title)}</b><small>${evTime(e)} · ${SRCN[e.src||'o'][0]}</small></div></div>`).join(''):(M&&!M.error&&M.configured!==false?'<div class="empty" style="padding:18px">لا مواعيد في هذا اليوم</div>':'')}
 <div class="tool cvtools"><button data-act="ev_day">${ic('plus')}حدث أو تذكير</button><button data-act="alarm_new">⏰<span>منبّه</span></button><button data-act="timer_new">⏱️<span>مؤقّت</span></button></div>`}

/* ---------- المنبّه والمؤقّت ---------- */
var TMR=(()=>{try{return JSON.parse(localStorage.getItem('timer')||'null')}catch(e){return null}})();
var ACX=null;
function fmtLeft(ms){ms=Math.max(0,ms);const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
function tmrChip(){return TMR?`<div class="tchip" data-act="timer_new"><span>⏱️ ${esc(TMR.label||'مؤقّت')}</span><b id="tmrl">${fmtLeft(TMR.end-Date.now())}</b></div>`:''}
function beep(){try{ACX=ACX||new (window.AudioContext||window.webkitAudioContext)();const t0=ACX.currentTime;for(let n=0;n<6;n++){const o=ACX.createOscillator(),g=ACX.createGain();o.type='sine';o.frequency.value=n%2?880:660;g.gain.setValueAtTime(0,t0+n*.35);g.gain.linearRampToValueAtTime(.35,t0+n*.35+.03);g.gain.linearRampToValueAtTime(0,t0+n*.35+.3);o.connect(g).connect(ACX.destination);o.start(t0+n*.35);o.stop(t0+n*.35+.32)}}catch(e){}}
function tmrDone(){const l=TMR&&TMR.label||'المؤقّت';TMR=null;try{localStorage.removeItem('timer')}catch(e){}
 beep();try{navigator.vibrate&&navigator.vibrate([300,150,300,150,600])}catch(e){}
 try{if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.showNotification('⏱️ انتهى الوقت',{body:l,icon:'icon-192.png',tag:'timer'}))}catch(e){}
 openSheet(`<div class="hd"><h2>⏱️ انتهى الوقت</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card" style="text-align:center;font-size:20px;padding:26px">${esc(l)}</div><button class="btn w" style="width:100%" data-act="close">حسناً</button>`);if(S.tab==='home'||S.tab==='cal')render()}
function sheetTimer(){
 if(TMR){openSheet(`<div class="hd"><h2>المؤقّت يعمل</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card" style="text-align:center"><div class="tbig" id="tmrl2">${fmtLeft(TMR.end-Date.now())}</div><div style="color:var(--muted)">${esc(TMR.label||'')}</div></div><div class="row"><button class="btn g" style="flex:1" data-act="tm_add" data-m="1">+ دقيقة</button><button class="btn g" style="flex:1" data-act="tm_add" data-m="5">+ 5 دقائق</button><button class="btn" style="flex:1;background:var(--danger)" data-act="tm_stop">إيقاف</button></div>`);return}
 const linked=CALST&&CALST.google&&CALST.google.acc;
 openSheet(`<div class="hd"><h2>⏱️ مؤقّت</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="tpre">${[5,10,15,25,30,45,60,90].map(m=>`<button class="chip" data-act="tm_pre" data-m="${m}">${m<60?m+' د':m/60===1?'ساعة':'ساعة ونصف'}</button>`).join('')}</div>
 <div class="two"><div><label class="l">دقائق</label><input id="tm_m" class="f" type="number" inputmode="numeric" min="1" max="600" value="25"></div><div><label class="l">الوصف</label><input id="tm_l" class="f" placeholder="مثال: قراءة"></div></div>
 ${linked?`<label class="pchk" style="margin-top:10px"><input type="checkbox" id="tm_cal"> نبّهني عبر تقويم Google ولو أغلقت التطبيق</label>`:''}
 <div class="spnote">يرنّ المؤقّت والتطبيق مفتوح. على الآيفون يوقف النظام التطبيقات المغلقة، فاختر التنبيه عبر التقويم إن كنت ستغلقه.</div></div>
 <button class="btn w" style="width:100%" data-act="tm_start">ابدأ</button>`)}
async function tmStart(){const m=Math.max(1,Math.min(600,+$('#tm_m').value||0));const label=$('#tm_l').value.trim()||'مؤقّت '+m+' دقيقة';
 try{ACX=ACX||new (window.AudioContext||window.webkitAudioContext)();ACX.resume&&ACX.resume()}catch(e){}
 try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission()}catch(e){}
 TMR={end:Date.now()+m*MIN,label};try{localStorage.setItem('timer',JSON.stringify(TMR))}catch(e){}
 const viaCal=$('#tm_cal')&&$('#tm_cal').checked;closeSheet();render();toast('بدأ المؤقّت: '+m+' دقيقة');
 if(viaCal){try{await calApi('add',{target:'google',event:{title:'⏱️ '+label,start:TMR.end,dur:5,alarm:'0'}})}catch(e){toast('تعذّر تنبيه التقويم: '+e.message)}}}
function sheetAlarm(){const d=new Date(Date.now()+3600e3);d.setMinutes(0,0,0);
 openSheet(`<div class="hd"><h2>⏰ منبّه</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">الوقت</label><input id="al_t" class="f" type="time" value="${String(d.getHours()).padStart(2,'0')}:00" style="font-size:28px;text-align:center">
 <label class="l">الوصف</label><input id="al_l" class="f" placeholder="مثال: صلاة الفجر، موعد الجلسة">
 <label class="l">التكرار</label><select id="al_r" class="f"><option value="">مرة واحدة</option><option value="DAILY">يومياً</option><option value="WEEKLY">أسبوعياً</option></select>
 <label class="l">يرنّ عبر</label><select id="al_to" class="f">${calTargets().map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select>
 <div class="spnote">يُحفظ المنبّه حدثاً بتنبيه في تقويمك، فيرنّ على الآيفون ولو كان التطبيق مغلقاً. إن كان الوقت قد مضى اليوم فيُضبط للغد.</div></div>
 <button class="btn w" style="width:100%" data-act="al_add">${ic('check')} اضبط المنبّه</button>`);
 if(!CALST&&cloud&&user)calStatus().then(()=>{const el=$('#al_to');if(el)el.innerHTML=calTargets().map(([k,n])=>`<option value="${k}">${n}</option>`).join('')})}
async function alAdd(){const v=$('#al_t').value;if(!v){toast('حدد الوقت');return}const [h,mi]=v.split(':').map(Number);const d=new Date();d.setHours(h,mi,0,0);if(d.getTime()<=Date.now())d.setDate(d.getDate()+1);
 const label=$('#al_l').value.trim()||'منبّه',to=$('#al_to').value,ev={title:'⏰ '+label,start:d,allDay:false,dur:5,alarm:'0',rrule:$('#al_r').value,notes:'',url:''};
 if(to==='google'||to==='icloud'){const b=$('[data-act=al_add]');b.disabled=true;b.textContent='جارٍ الضبط…';
  try{await calApi('add',{target:to,event:{...ev,start:d.getTime()}});closeSheet();toast('ضُبط المنبّه '+nf({weekday:'long',hour:'numeric',minute:'2-digit'}).format(d)+' ✓');setTimeout(()=>{loadCal(true);if(S.cm)S.cm={};if(S.tab==='cal')loadMonth(true)},1500)}
  catch(e){toast('تعذّر: '+e.message);b.disabled=false;b.textContent='اضبط المنبّه'}return}
 const ics=buildICS(ev);location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);closeSheet()}
setInterval(()=>{if(!TMR)return;const left=TMR.end-Date.now();if(left<=0){tmrDone();return}const t=fmtLeft(left);['tmrl','tmrl2'].forEach(id=>{const e=document.getElementById(id);if(e&&e.textContent!==t)e.textContent=t})},500);

Object.assign(A,{
 cv_prev:()=>{const c=cvState();c.m--;if(c.m<0){c.m=11;c.y--}render()},
 cv_next:()=>{const c=cvState();c.m++;if(c.m>11){c.m=0;c.y++}render()},
 cv_today:()=>{S.cv=null;render()},
 cv_reload:()=>loadMonth(true),
 cv_day:d=>{const c=cvState();c.sel=d.k;const dt=new Date(d.k+'T00:00:00');if(dt.getMonth()!==c.m){c.m=dt.getMonth();c.y=dt.getFullYear()}render()},
 cv_open:d=>{if(d.u)window.open(d.u,'_blank')},
 ev_day:()=>{const c=cvState(),t=c.sel===dayKey(Date.now())?null:new Date(c.sel+'T09:00:00').getTime();sheetEvent(t?{date:t}:{})},
 alarm_new:()=>sheetAlarm(),al_add:()=>alAdd(),
 timer_new:()=>sheetTimer(),tm_start:()=>tmStart(),
 tm_pre:d=>{$('#tm_m').value=d.m;document.querySelectorAll('.tpre .chip').forEach(x=>x.classList.toggle('on',x.dataset.m===d.m))},
 tm_stop:()=>{TMR=null;try{localStorage.removeItem('timer')}catch(e){}closeSheet();render();toast('أُوقف المؤقّت')},
 tm_add:d=>{if(!TMR)return;TMR.end+= +d.m*MIN;try{localStorage.setItem('timer',JSON.stringify(TMR))}catch(e){}}
});
if(TMR&&TMR.end<=Date.now()){const l=TMR.label;TMR=null;try{localStorage.removeItem('timer')}catch(e){}setTimeout(()=>toast('انتهى المؤقّت أثناء غيابك: '+l),1500)}

/* ---------- المصادر: لكل فائدة مصدرها ---------- */
const SURAH='الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس'.split(' ').map(x=>x.replace('_',' '));
const SURAH_N=(()=>{const m={};SURAH.forEach((n,k)=>{m[norm(n)]=k+1;m[norm(n.replace(/^ال/,''))]=m[norm(n.replace(/^ال/,''))]||k+1});return m})();
const ME_NB=['كتاباتي ومقالاتي','مؤلفاتي وأبحاثي','تغريداتي','منشوراتي في إنستغرام','مقالاتي في سبستيك','الهوية والرؤية والمنهج'];
const isMine=i=>['خاطرتي','خاطرة وفكرة','فكرة | خاطرة','تأليفي'].includes(i.degree)||ME_NB.includes(i.notebook)||i.topic==='مخططات وأوراق عمل';
const arDig=s=>String(s).replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-1632);
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
const SRC_KIND={quran:'آية',hadith:'حديث',law:'تشريع',judgment:'حكم قضائي',book:'كتاب',article:'مقال',study:'دراسة',web:'موقع',video:'فيديو',me:'كتاباتي'};
function localSrc(i){
 const out=[],add=s=>{if(out.some(x=>(s.url&&x.url===s.url)||(x.title===s.title&&(x.work||'')===(s.work||''))))return;out.push(Object.assign({id:uid(),at:Date.now(),author:'',work:'',url:''},s))};
 if(isMine(i))add({kind:'me',title:i.topic==='مخططات وأوراق عمل'?'من ملفات يحيى الحربي — مخططات وأوراق عمل':'من كتابات يحيى الحربي',author:'يحيى الحربي',work:i.created?nf({year:'numeric',month:'long'}).format(new Date(i.created)):'',origin:'me',status:'verified'});
 if(i.source||i.author)add({kind:i.type==='نص تشريعي'?'law':i.type==='حكم قضائي'?'judgment':i.type==='بحث/مقال'?'article':'book',title:i.source||i.author,author:i.source?i.author||'':'',work:i.volume||'',origin:'note',status:'verified'});
 const t=String(i.text||'');
 (t.match(/https?:\/\/[^\s)»"'<>\]]+/g)||[]).slice(0,4).forEach(u=>add({kind:/youtu\.?be/.test(u)?'video':'web',title:hostOf(u),url:u,origin:'note',status:'verified'}));
 const qre=/[\[(﴾]\s*(?:سورة\s+)?([\u0621-\u064A]+(?:\s[\u0621-\u064A]+)?)\s*[:،\-–]\s*(?:الآية\s*|آية\s*)?([\d\u0660-\u0669]+)(?:\s*[-–]\s*([\d\u0660-\u0669]+))?\s*[\])]/g;let m,qn=0;
 while((m=qre.exec(t))&&qn<3){const sn=SURAH_N[norm(m[1])];if(!sn)continue;const a=arDig(m[2]),b=m[3]?arDig(m[3]):'';qn++;
  add({kind:'quran',title:'القرآن الكريم — سورة '+SURAH[sn-1],work:'الآية '+a+(b?'–'+b:''),url:`https://quran.com/${sn}/${a}${b?'-'+b:''}`,origin:'note',status:'verified'})}
 const hr=/(رواه|أخرجه)\s+([^\n.،؛()\[\]]{3,50})/g;let hn=0;while((m=hr.exec(t))&&hn<2){hn++;add({kind:'hadith',title:m[1]+' '+m[2].trim(),origin:'note',status:'verified'})}
 const lr=/(?:^|\n)\s*(?:المصدر|المرجع|المراجع)\s*[:：]\s*([^\n]{3,200})/g;while((m=lr.exec(t)))add({kind:/https?:/.test(m[1])?'web':'book',title:m[1].trim(),origin:'note',status:'verified'});
 return out}
function srcState(i){const s=i.sources||[];return s.length?(s.some(x=>x.origin==='ai')?'searched':'local'):'none'}
function srcRefresh(i){const keep=(i.sources||[]).filter(s=>s.origin==='ai'||s.origin==='user');const loc=localSrc(i).filter(s=>!keep.some(k=>(s.url&&k.url===s.url)||k.title===s.title));i.sources=loc.concat(keep);const st=srcState(i);i.src_state=i.src_state==='notfound'&&st==='none'?'notfound':st}
let srcQ=[],srcBusy=false;
const SRC_SINCE=(()=>{try{let v=+localStorage.getItem('srcSince');if(!v){v=Date.now();localStorage.setItem('srcSince',v)}return v}catch(e){return Date.now()}})();
function srcAutoOn(){try{return localStorage.getItem('srcAuto')!=='0'}catch(e){return true}}
function srcSweep(){let ch=false;
 S.items.forEach(i=>{if(!i.src_state&&!isVault(i)){srcRefresh(i);ch=true}});
 if(S.aiOn&&srcAutoOn())S.items.filter(i=>!isVault(i)&&i.src_state==='none'&&!isMine(i)&&i.created>=SRC_SINCE&&!srcQ.includes(i.id)&&!(i.media||[]).some(m=>m.k==='img'&&!String(i.text||'').trim())).forEach(i=>srcQ.push(i.id));
 if(ch){persistLocal();if(cloud&&user)sync()}
 srcRun()}
async function srcRun(){if(srcBusy||!srcQ.length)return;srcBusy=true;
 const W=S.batch?3:1;let rd=0;
 await Promise.all(Array.from({length:W},async()=>{while(srcQ.length){const id=srcQ.shift();const i=S.items.find(x=>x.id===id);if(!i||isVault(i))continue;
  try{await srcAI(i,true)}catch(e){console.warn('src',e);if(/غير مفعّل|401|403|credit|balance/i.test(e.message)){toast('بحث المصادر: '+e.message);srcQ=[];break}}
  if(S.batch&&++rd%5===0)setRefresh('learn');
  await new Promise(r=>setTimeout(r,800))}}));
 srcBusy=false;S.batch=null;S.srcBatch=null;if(S.tab!=='review')render()}
async function srcAI(i,quiet){
 const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const known=(i.sources||[]).filter(s=>s.origin!=='me').map(s=>[s.title,s.author,s.work,s.url].filter(Boolean).join('، ')).join(' | ');
 const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode:'sources',payload:{text:(i.title?i.title+'\n':'')+bodyNoTitle(i),field:i.field,notebook:i.notebook,known}})});
 const j=await r.json();if(!r.ok)throw new Error(j.error||('خطأ '+r.status));
 const got=(j.sources||[]).filter(s=>!(i.sources||[]).some(x=>(s.url&&x.url===s.url)||(x.title===s.title&&x.work===s.work)));
 i.sources=(i.sources||[]).concat(got.map(s=>({id:uid(),at:Date.now(),kind:s.kind,title:s.title,author:s.author||'',work:s.work||'',url:s.url||'',note:s.note||'',conf:s.confidence||'low',origin:'ai',status:'suggested'})));
 i.src_state=got.length?'searched':(i.sources.length?srcState(i):'notfound');if(!got.length&&j.none_reason)i.src_note=j.none_reason;
 save();if(S.batch)S.batch.done++;
 if(!quiet){toast(got.length?'وُجد '+got.length+' مصدر مقترح ✓':'لم يُعثر على مصدر محدد');}
 return got.length}
function srcBadge(s){return s.origin==='me'?'<span class="sb me">من كتاباتي</span>':s.status==='suggested'?'<span class="sb sg">مقترح · يحتاج تحقق</span>':s.origin==='note'?'<span class="sb nt">من نص الفائدة</span>':'<span class="sb ok">موثّق ✓</span>'}
function srcRow(i,s,manage){return `<div class="srow"><div class="sk">${s.kind==='me'?'✍️':s.kind==='quran'?'📖':s.kind==='hadith'?'📿':s.kind==='law'?'⚖️':s.kind==='judgment'?'🏛️':s.kind==='video'?'🎬':s.url?'🔗':'📚'}</div><div class="sbody">
 <b>${esc(s.title||hostOf(s.url))}</b>${s.author||s.work?`<small>${esc([s.author,s.work].filter(Boolean).join(' · '))}</small>`:''}
 ${s.note?`<small class="sn">${esc(s.note)}</small>`:''}
 <div class="sm">${srcBadge(s)}${s.origin==='me'||s.kind==='me'?'':`<span class="sb kd">${SRC_KIND[s.kind]||'مصدر'}</span>`}${s.url?`<a class="sb lk" href="${esc(s.url)}" target="_blank" rel="noopener">فتح الرابط ↗</a>`:''}</div>
 ${manage&&s.origin!=='me'?`<div class="sa">${s.status==='suggested'?`<a data-act="src_ok" data-id="${i.id}" data-s="${s.id}">✓ اعتماد</a>`:''}<a data-act="src_del" data-id="${i.id}" data-s="${s.id}">حذف</a></div>`:''}</div></div>`}
function srcChip(i){const s=i.sources||[];if(!s.length)return `<span class="bd srcb no" data-act="srcs" data-id="${i.id}">📚 بلا مصدر</span>`;
 const sug=s.some(x=>x.status==='suggested');return `<span class="bd srcb ${sug?'sg':''}" data-act="srcs" data-id="${i.id}">📚 ${s.length===1?'مصدر':s.length+' مصادر'}${sug?' · مقترح':''}</span>`}
function srcSection(i){const s=i.sources||[];if(!s.length)return `<div class="sec"><span>📚 المصادر</span><a data-act="srcs" data-id="${i.id}">أضف مصدراً</a></div><div class="card srcc"><div class="none">${i.src_state==='notfound'?'لم يُعثر على مصدر محدد'+(i.src_note?': '+esc(i.src_note):''):'لا مصدر مسجّل لهذه الفائدة بعد'}</div></div>`;
 const sug=s.filter(x=>x.status==='suggested').length;
 return `<details class="srcd"><summary><span class="srcdt">📚 المصادر <span class="srcn">${s.length}</span>${sug?`<span class="srcsg">${sug} مقترح</span>`:''}</span><span class="srcch" aria-hidden="true">▾</span></summary>
 <div class="card srcc">${s.map(x=>srcRow(i,x,false)).join('')}</div><a class="srcmg" data-act="srcs" data-id="${i.id}">إدارة المصادر ‹</a></details>`}
function sheetSrc(id){const i=S.items.find(x=>x.id===id);if(!i)return;const s=i.sources||[];
 openSheet(`<div class="hd"><h2>📚 مصادر الفائدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card" style="padding:12px 16px"><b>${esc(i.title||autoTitle(i.text))}</b></div>
 <div class="card srcc">${s.length?s.map(x=>srcRow(i,x,true)).join(''):`<div class="none">${i.src_state==='notfound'?'بحثنا ولم نجد مصدراً محدداً'+(i.src_note?': '+esc(i.src_note):''):'لا مصدر بعد'}</div>`}</div>
 ${S.aiOn&&!isMine(i)?`<button class="btn ai w" style="width:100%" data-act="src_ai" data-id="${id}">${ic('search')} ابحث عن مصدر بالذكاء</button><div class="spnote" style="text-align:center">يبحث في الويب ويقترح المصدر الأصلي برابطه. المقترح يظهر بالأصفر حتى تعتمده.</div>`:''}
 <details class="card" style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">＋ أضف مصدراً يدوياً</summary>
 <label class="l">النوع</label><select id="s_kind" class="f">${Object.entries(SRC_KIND).filter(([k])=>k!=='me').map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select>
 <label class="l">العنوان أو اسم الكتاب</label><input id="s_title" class="f">
 <div class="two"><div><label class="l">المؤلف</label><input id="s_author" class="f"></div><div><label class="l">الجزء والصفحة / الآية / المادة</label><input id="s_work" class="f"></div></div>
 <label class="l">الرابط (اختياري)</label><input id="s_url" class="f" dir="ltr" type="url" placeholder="https://">
 <button class="btn w" style="width:100%;margin-top:12px" data-act="src_add" data-id="${id}">${ic('check')} أضف المصدر</button></details>`)}
const SRC_NEED=i=>!isMine(i)&&!isVault(i)&&i.field!==VAULT_LIB&&i.field!=='صندوق الأفكار'&&i.field!==BOOKS_LIB&&i.field!==AUTH_LIB;
function srcCard(){const all=S.items.filter(SRC_NEED),none=all.filter(i=>!(i.sources||[]).length),sug=S.items.filter(i=>(i.sources||[]).some(s=>s.status==='suggested')).length;
 return `<div class="card"><b>📚 المصادر</b>
 <div class="kv"><span>فوائد لها مصدر</span><span>${all.length-none.length} من ${all.length}</span></div>
 <div class="kv"><span>مصادر مقترحة تنتظر اعتمادك</span><span>${sug}</span></div>
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="src_auto_cb" ${srcAutoOn()?'checked':''}> ابحث تلقائياً عن مصدر لكل فائدة جديدة بلا مصدر</label>
 ${S.aiOn&&none.length?`<button class="btn g w" style="width:100%;margin-top:10px" data-act="${srcBusy?'src_stop':'src_batch'}">${S.batch&&srcBusy?'جارٍ البحث… '+S.batch.done+'/'+S.batch.n+' · اضغط للإيقاف':'ابحث عن مصادر للفوائد التي بلا مصدر ('+none.filter(i=>i.src_state!=='notfound').length+')'}</button><div class="spnote">يُخصم من رصيد مفتاح Claude في Console. الكلفة التقريبية سنتان إلى خمسة سنتات للفائدة.</div>`:''}
 ${(()=>{const kc=knCands().length,kh=S.items.reduce((n,i)=>n+(i.sources||[]).filter(s=>s.via==='kn'&&s.conf==='high'&&s.status==='suggested').length,0);return S.aiOn&&(kc||knBusy)?`<button id="kn_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${knBusy?'kn_stop':'kn_run'}">${knBusy?'نسبة سريعة… '+knDone+'/'+knN+' (نُسب '+knAdd+') · اضغط للإيقاف':'⚡ نسبة سريعة من معرفة الذكاء ('+kc+') — قرابة '+Math.max(1,Math.ceil(kc*0.002))+' دولار'}</button>`+(kh?`<button class="btn s w" style="width:100%;margin-top:8px" data-act="kn_okhi">اعتماد ما نسبه بثقة عالية (${kh})</button>`:''):kh?`<button class="btn s w" style="width:100%;margin-top:10px" data-act="kn_okhi">اعتماد ما نسبه بثقة عالية (${kh})</button>`:''})()}
 ${ttlBtn()}
 ${bkBtn()}${sciBtn()}${asBtn()}
 ${none.length||PREFS.extB?`<button class="btn s w" style="width:100%;margin-top:10px" data-act="ext_open">🌐 البحث عبر Perplexity (بلا كلفة على المفتاح)</button>`:''}</div>`}
Object.assign(A,{
 srcs:d=>sheetSrc(d.id),
 src_ai:async(d,el)=>{const i=S.items.find(x=>x.id===d.id);el.disabled=true;el.textContent='جارٍ البحث في الويب…';try{await srcAI(i);sheetSrc(d.id)}catch(e){toast('تعذّر: '+e.message);el.disabled=false;el.textContent='ابحث عن مصدر بالذكاء'}},
 src_ok:d=>{const i=S.items.find(x=>x.id===d.id);const s=(i.sources||[]).find(x=>x.id===d.s);if(s){s.status='verified';s.vat=Date.now()}save();sheetSrc(d.id)},
 src_del:d=>{const i=S.items.find(x=>x.id===d.id);if(!confirm('حذف هذا المصدر من الفائدة؟'))return;i.sources=(i.sources||[]).filter(x=>x.id!==d.s);i.src_state=srcState(i);save();sheetSrc(d.id)},
 src_add:d=>{const i=S.items.find(x=>x.id===d.id);const title=$('#s_title').value.trim(),url=$('#s_url').value.trim();if(!title&&!url){toast('اكتب العنوان أو الرابط');return}
  if(url&&!/^https?:\/\//.test(url)){toast('الرابط يبدأ بـ https://');return}
  i.sources=(i.sources||[]).concat([{id:uid(),at:Date.now(),kind:$('#s_kind').value,title:title||hostOf(url),author:$('#s_author').value.trim(),work:$('#s_work').value.trim(),url,origin:'user',status:'verified'}]);i.src_state=srcState(i);save();sheetSrc(d.id);toast('أُضيف المصدر ✓')},
 src_stop:()=>{srcQ=[];toast('سيتوقف بعد الفوائد الجارية — يكمل من حيث توقف إذا ضغطت مرة أخرى')},
 src_batch:()=>{if(srcBusy){toast('البحث جارٍ…');return}const L=S.items.filter(i=>SRC_NEED(i)&&!(i.sources||[]).length&&i.src_state!=='notfound');
  if(!L.length){toast('كل الفوائد لها مصادر');return}
  if(!confirm('سيبحث عن مصادر '+L.length+' فائدة واحدة تلو الأخرى، بكلفة تقريبية '+Math.ceil(L.length*0.035)+' دولار من رصيد مفتاح Claude. متابعة؟'))return;
  S.batch={n:L.length,done:0};srcQ=L.map(i=>i.id);srcRun();toast('بدأ البحث في الخلفية')}
});

// ===== النسبة السريعة من معرفة الذكاء (Haiku بلا بحث) =====
let knBusy=false,knStop=false,knDone=0,knN=0,knAdd=0;
const knCands=()=>S.items.filter(i=>SRC_NEED(i)&&!(i.sources||[]).length&&!['notfound','kn_none'].includes(i.src_state));
async function knRun(){if(knBusy)return;const L=knCands();if(!L.length){toast('لا فوائد تنتظر النسبة السريعة');return}
 if(!confirm('سينسب الذكاء الخفيف (بلا بحث في الويب) '+L.length+' فائدة من معرفته، دفعات من 15. الكلفة التقريبية '+Math.max(1,Math.ceil(L.length*0.002))+' دولار من رصيد مفتاح Claude. ما لا يعرفه يتركه. متابعة؟'))return;
 knBusy=true;knStop=false;knDone=0;knAdd=0;knN=L.length;const B=[];for(let k=0;k<L.length;k+=15)B.push(L.slice(k,k+15));setRefresh('learn');
 const {data}=await sb.auth.getSession();const tk=data.session&&data.session.access_token;let bi=0,fatal='';
 await Promise.all([0,1,2].map(async()=>{while(bi<B.length&&!knStop&&!fatal){const G=B[bi++];
  try{const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+tk},body:JSON.stringify({mode:'attrib',payload:{items:G.map((i,k)=>({c:String(k+1),t:(i.title&&!bodyNoTitle(i).startsWith(String(i.title).slice(0,20))?i.title+' — ':'')+bodyNoTitle(i).replace(/\s+/g,' ').slice(0,600)}))}})});
   const j=await r.json();if(!r.ok){if(/credit|balance|401|403|not configured/i.test(j.error||''))fatal=j.error;throw new Error(j.error)}
   const o=parseJSON(j.text)||{};const got=new Map((o.r||[]).map(x=>[String(x.c),x]));
   G.forEach((i,k)=>{const x=got.get(String(k+1));if(x&&(x.a||x.w)&&/high|medium/.test(x.conf||'')){
     const kind={quran:'quran',hadith:'hadith'}[x.k]||'book';
     i.sources=(i.sources||[]).concat([{id:uid(),at:Date.now(),kind,title:x.w||x.a,author:x.a||'',work:x.w||'',url:'',note:'من معرفة الذكاء دون بحث — يحتاج تحقق',conf:x.conf,origin:'ai',via:'kn',status:'suggested'}]);i.src_state='searched';knAdd++}
    else i.src_state='kn_none'});
  }catch(e){console.warn('kn',e)}
  knDone+=G.length;save();const kb=$('#kn_btn');if(kb)kb.textContent='نسبة سريعة… '+knDone+'/'+knN+' (نُسب '+knAdd+') · اضغط للإيقاف'}}));
 knBusy=false;setRefresh('learn');toast(fatal?'توقف: '+fatal:knStop?'أُوقفت النسبة السريعة — تكمل من حيث توقفت':'اكتملت: نُسبت '+knAdd+' من '+knN+' فائدة ✓')}
/* ---------- بطاقات الكتب من الصور ---------- */
const bkAlbums=()=>S.items.filter(i=>i.field===BOOKS_LIB&&!String(i.id).startsWith('bk-')&&(i.media||[]).some(m=>m.k==='img'&&m.p));
const bkTodo=()=>{const done=new Set(PREFS.bkDone||[]);const out=[];bkAlbums().forEach(i=>(i.media||[]).forEach(m=>{if(m.k==='img'&&m.p&&!done.has(m.p))out.push({i,m})}));return out};
let bkBusy=false,bkStop=false,bkDone=0,bkN=0,bkAdd=0;
async function bkImg(path){const {data,error}=await sb.storage.from('media').createSignedUrl(path,900);if(error)throw error;const b=await (await fetch(data.signedUrl)).blob();
 return new Promise((ok,no)=>{const u=URL.createObjectURL(b);const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('صورة تالفة'))};im.src=u})}
const bkKey=t=>nrm(String(t||'').replace(/^(كتاب|موسوعة)\s+/,'')).slice(0,60);
async function bkRun(){if(bkBusy)return;const L=bkTodo();if(!L.length){toast('كل صور الكتب معالجة');return}
 if(!confirm('سيقرأ الذكاء '+L.length+' صورة من «'+BOOKS_LIB+'» ويُنشئ بطاقة مستقلة لكل كتاب يظهر عنوانه: الغلاف والعنوان والمؤلف والناشر وملخص إن كان معروفاً. تبقى بطاقات الناشرين الأصلية كما هي. الكلفة التقريبية '+Math.max(1,Math.round(L.length*0.012))+' دولار. متابعة؟'))return;
 bkBusy=true;bkStop=false;bkDone=0;bkAdd=0;bkN=L.length;setRefresh('learn');let qi=0,fatal='';const uidp=user&&user.id;
 const have=new Set(S.items.filter(i=>i.field===BOOKS_LIB&&String(i.id).startsWith('bk-')).map(i=>i.notebook+'|'+bkKey(i.title)));
 await Promise.all([0,1,2].map(async()=>{while(qi<L.length&&!bkStop&&!fatal){const {i,m}=L[qi++];
  try{const img=await bkImg(m.p);const o=parseJSON(await ai('bookcov',{img,pub:i.notebook}))||{};
   for(const b of (o.books||[])){const t=String(b.title||'').trim();if(t.length<3)continue;const k=i.notebook+'|'+bkKey(t);if(have.has(k))continue;have.add(k);
    const id='bk-'+uid();let p2=m.p;try{const np=uidp+'/'+id+'.jpg';const {error}=await sb.storage.from('media').copy(m.p,np);if(!error)p2=np}catch(e){}
    const ref={title:t};if(b.author)ref.author=b.author;if(b.editor)ref.editor=b.editor;if(b.publisher||i.notebook)ref.publisher=b.publisher||i.notebook;if(b.vols)ref.vol=String(b.vols);
    const text=[b.author?'المؤلف: '+b.author:'',b.editor?'التحقيق أو الترجمة: '+b.editor:'','الناشر: '+(b.publisher||i.notebook),b.vols?'الأجزاء: '+b.vols:'',b.subject?'الموضوع: '+b.subject:'',b.summary?'\n'+b.summary:'',b.conf==='low'?'\n⚠️ العنوان لم يُقرأ كاملاً من الصورة؛ راجعه.':''].filter(Boolean).join('\n');
    S.items.push(fix({id,title:t,text,field:BOOKS_LIB,notebook:i.notebook,type:'كتاب',degree:'تلخيص',ref,icon:'📕',bk:{from:i.id,conf:b.conf||'mid'},media:[{k:'img',p:p2,n:'',s:m.s||0}]}));bkAdd++}
   PREFS.bkDone=(PREFS.bkDone||[]).concat([m.p])}
  catch(e){if(/credit|balance|401|403|not configured/i.test(e.message||''))fatal=e.message;console.warn('bk',e)}
  bkDone++;if(bkDone%10===0){save();prefsSave()}const b=$('#bk_btn');if(b)b.textContent='بطاقات الكتب… '+bkDone+'/'+bkN+' (أُنشئ '+bkAdd+') · اضغط للإيقاف'}}));
 save();await prefsSave();bkBusy=false;setRefresh('learn');toast(fatal?'توقف: '+fatal:bkStop?'أُوقف — يكمل من حيث توقف':'اكتمل: أُنشئت '+bkAdd+' بطاقة كتاب ✓')}
const bkBtn=()=>{if(!S.aiOn||!cloud||!user)return '';const n=bkTodo().length;if(!n&&!bkBusy)return '';return `<button id="bk_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${bkBusy?'bk_stop':'bk_run'}">${bkBusy?'بطاقات الكتب… '+bkDone+'/'+bkN+' (أُنشئ '+bkAdd+') · اضغط للإيقاف':'📚 بطاقة لكل كتاب من صور «'+BOOKS_LIB+'» ('+n+' صورة)'}</button>`};
Object.assign(A,{bk_run:()=>bkRun(),bk_stop:()=>{bkStop=true;toast('يتوقف بعد الصور الجارية')}});
/* ---------- البطاقة العلمية: تفريغ الصور وتصميمها بهوية علمية مستقلة ---------- */
const SCI_W=1080,SCI_M=64;
const SF=(w,s)=>`${w} ${s}px "IBM Plex Sans Arabic","Noto Naskh Arabic",sans-serif`;
function sciPal(f){const p=cardPal(f);return {d:p.b1,a:p.a,l:p.al}}
function sciRR(x,X,Y,w,h,r){r=Math.min(r,h/2,w/2);x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function sciLines(x,t,font,w){return String(t||'').trim()?wrapT(x,String(t).trim(),font,w):[]}
function sciTxt(x,L,X,Y,lh,font,col,draw,al){if(draw&&L.length){x.font=font;x.fillStyle=col;x.textAlign=al||'right';L.forEach((l,k)=>x.fillText(l,X,Y+k*lh))}return L.length*lh}
function sciNum(x,n,cx,cy,r,P,draw){if(!draw)return;x.fillStyle=P.d;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#fff';x.font=SF(700,Math.round(r*1.05));x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),cx,cy+1);x.textBaseline='top'}
const SCI_BODY={
 list(x,d,P,draw,y){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M;(d.items||[]).forEach((it,k)=>{const hl=sciLines(x,it.h,SF(700,34),W-120),tl=sciLines(x,it.t,SF(500,29),W-120);const h=Math.max(104,52+hl.length*48+tl.length*44);
   if(draw){x.fillStyle='#fff';sciRR(x,SCI_M,y,W,h,22);x.fill();x.strokeStyle='#E4E6EC';x.lineWidth=2;x.stroke();x.fillStyle=P.a;sciRR(x,R-10,y,10,h,5);x.fill()}
   sciNum(x,k+1,R-56,y+52,26,P,draw);let yy=y+26;yy+=sciTxt(x,hl,R-100,yy,48,SF(700,34),'#14161B',draw);sciTxt(x,tl,R-100,yy,44,SF(500,29),'#4A5060',draw);y+=h+18});return y},
 definition(x,d,P,draw,y){return SCI_BODY.list(x,d,P,draw,y)},
 steps(x,d,P,draw,y){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M,cx=R-34,its=d.items||[];its.forEach((it,k)=>{const hl=sciLines(x,it.h,SF(700,34),W-110),tl=sciLines(x,it.t,SF(500,29),W-110);const h=Math.max(96,hl.length*48+tl.length*44+30);
   if(draw&&k<its.length-1){x.strokeStyle=P.a;x.lineWidth=5;x.setLineDash([2,12]);x.lineCap='round';x.beginPath();x.moveTo(cx,y+70);x.lineTo(cx,y+h+14);x.stroke();x.setLineDash([])}
   sciNum(x,k+1,cx,y+34,32,P,draw);let yy=y+8;yy+=sciTxt(x,hl,R-90,yy,48,SF(700,34),'#14161B',draw);sciTxt(x,tl,R-90,yy,44,SF(500,29),'#4A5060',draw);y+=h+20});return y},
 table(x,d,P,draw,y){let cols=(d.cols||[]).slice(0,3),rows=(d.rows||[]).filter(r=>Array.isArray(r)).slice(0,10);if(!cols.length||!rows.length)return SCI_BODY.list(x,d,P,draw,y);
   const n=cols.length,G=12,W=SCI_W-2*SCI_M,cw=(W-G*(n-1))/n,colX=j=>SCI_W-SCI_M-j*(cw+G);
   const hh=Math.max(...cols.map(c=>sciLines(x,c,SF(700,31),cw-36).length))*44+30;
   cols.forEach((c,j)=>{if(draw){x.fillStyle=j?P.a:P.d;sciRR(x,colX(j)-cw,y,cw,hh,18);x.fill()}sciTxt(x,sciLines(x,c,SF(700,31),cw-36),colX(j)-cw/2,y+15,44,SF(700,31),j?'#14161B':'#fff',draw,'center')});y+=hh+G;
   rows.forEach((r,ri)=>{const L=cols.map((_,j)=>sciLines(x,r[j]||'',SF(j?500:600,28),cw-36));const h=Math.max(...L.map(l=>l.length))*42+30;
    cols.forEach((_,j)=>{if(draw){x.fillStyle=ri%2?'#F3F4F7':'#fff';sciRR(x,colX(j)-cw,y,cw,h,14);x.fill();x.strokeStyle='#E4E6EC';x.lineWidth=2;x.stroke()}sciTxt(x,L[j],colX(j)-18,y+15,42,SF(j?500:600,28),j?'#3A3F4C':'#14161B',draw)});y+=h+G});return y},
 compare(x,d,P,draw,y){return SCI_BODY.table(x,d,P,draw,y)},
 cycle(x,d,P,draw,y){const its=(d.items||[]).slice(0,7),n=its.length;if(n<3)return SCI_BODY.list(x,d,P,draw,y);const cx=SCI_W/2,cy=y+330,R=250,r=92;
   if(draw){x.strokeStyle=P.a;x.lineWidth=6;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
    for(let k=0;k<n;k++){const a=-Math.PI/2+(k+.5)*2*Math.PI/n,ax=cx+R*Math.cos(a),ay=cy+R*Math.sin(a);x.save();x.translate(ax,ay);x.rotate(a+Math.PI/2);x.fillStyle=P.a;x.beginPath();x.moveTo(12,0);x.lineTo(-10,-11);x.lineTo(-10,11);x.closePath();x.fill();x.restore()}
    x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,R-r-24,0,7);x.fill()}
   its.forEach((it,k)=>{const a=-Math.PI/2+k*2*Math.PI/n,nx=cx+R*Math.cos(a),ny=cy+R*Math.sin(a);if(draw){x.fillStyle=P.d;x.beginPath();x.arc(nx,ny,r,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.stroke()}
    const L=sciLines(x,it.h,SF(700,26),r*1.6).slice(0,3);sciTxt(x,L,nx,ny-L.length*17,34,SF(700,26),'#fff',draw,'center')});
   const cl=sciLines(x,d.center||d.title,SF(700,30),(R-r-40)*1.6).slice(0,4);sciTxt(x,cl,cx,cy-cl.length*21,42,SF(700,30),P.d,draw,'center');
   y=cy+R+r+40;return SCI_BODY.legend(x,its,P,draw,y)},
 pyramid(x,d,P,draw,y){const its=(d.items||[]).slice(0,7),n=its.length;if(n<2)return SCI_BODY.list(x,d,P,draw,y);const W=SCI_W-2*SCI_M,lh=96,cx=SCI_W/2;
   its.forEach((it,k)=>{const wt=240+(W-240)*k/n,wb=240+(W-240)*(k+1)/n,yy=y+k*(lh+8);if(draw){x.fillStyle=k%2?P.a:P.d;x.beginPath();x.moveTo(cx-wt/2,yy);x.lineTo(cx+wt/2,yy);x.lineTo(cx+wb/2,yy+lh);x.lineTo(cx-wb/2,yy+lh);x.closePath();x.fill()}
    const L=sciLines(x,it.h,SF(700,30),wt-40).slice(0,2);sciTxt(x,L,cx,yy+lh/2-L.length*20,40,SF(700,30),k%2?'#14161B':'#fff',draw,'center')});
   y+=n*(lh+8)+30;return SCI_BODY.legend(x,its,P,draw,y)},
 legend(x,its,P,draw,y){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M;its.forEach((it,k)=>{if(!it.t)return;const L=sciLines(x,(it.h?it.h+': ':'')+it.t,SF(500,28),W-70);sciNum(x,k+1,R-20,y+20,18,P,draw);sciTxt(x,L,R-54,y,42,SF(500,28),'#3A3F4C',draw);y+=L.length*42+16});return y}
};
function sciLay(x,d,P,draw){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M;x.direction='rtl';x.textBaseline='top';let y=60;
 x.font=SF(600,26);const bd=String(d._badge||'').slice(0,60),bw=x.measureText(bd).width+44;if(draw&&bd){x.fillStyle=P.d;sciRR(x,R-bw,y,bw,50,25);x.fill();x.fillStyle='#fff';x.textAlign='right';x.fillText(bd,R-22,y+10)}y+=bd?78:0;
 y+=sciTxt(x,sciLines(x,d.title,SF(700,56),W),R,y,74,SF(700,56),'#14161B',draw);
 if(d.sub)y+=8+sciTxt(x,sciLines(x,d.sub,SF(500,30),W),R,y+8,44,SF(500,30),'#5B6170',draw);
 y+=22;if(draw){x.fillStyle=P.a;sciRR(x,R-140,y,140,8,4);x.fill();x.fillStyle=P.d;sciRR(x,R-176,y,26,8,4);x.fill()}y+=44;
 y=(SCI_BODY[d.layout]||SCI_BODY.list)(x,d,P,draw,y);
 if(d.note){const L=sciLines(x,d.note,SF(600,30),W-80),h=L.length*44+44;y+=8;if(draw){x.fillStyle=P.l+'55';sciRR(x,SCI_M,y,W,h,22);x.fill();x.fillStyle=P.d;sciRR(x,R-8,y,8,h,4);x.fill()}sciTxt(x,L,R-36,y+22,44,SF(600,30),'#14161B',draw);y+=h+12}
 y+=30;if(draw){x.strokeStyle='#DADDE4';x.lineWidth=2;x.beginPath();x.moveTo(SCI_M,y);x.lineTo(R,y);x.stroke();x.textAlign='right';x.font=SF(700,28);x.fillStyle=P.d;x.fillText('يحيى الحربي',R,y+22);x.font=SF(500,22);x.fillStyle='#8A90A0';x.fillText('بطاقة علمية',R,y+58);
  if(d.source){x.textAlign='left';x.font=SF(500,22);x.fillStyle='#8A90A0';const sl=sciLines(x,'المصدر: '+d.source,SF(500,22),W*0.55).slice(0,2);sl.forEach((l,k)=>x.fillText(l,SCI_M,y+24+k*30))}}
 return y+100}
async function drawSci(i,d){await loadF();try{await document.fonts.load(SF(700,40))}catch(e){}const P=sciPal(i.field);d=Object.assign({},d);if(!d._badge)d._badge=[i.notebook||i.field,(i.topic||'').split('>').pop().trim()].filter(Boolean).join(' · ');
 const m=document.createElement('canvas').getContext('2d');const H=Math.min(3600,Math.max(700,Math.ceil(sciLay(m,d,P,false))));const c=document.createElement('canvas');c.width=SCI_W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#FAFAF7';x.fillRect(0,0,SCI_W,H);x.fillStyle='rgba(20,22,27,.045)';for(let a=32;a<SCI_W;a+=32)for(let b=32;b<H;b+=32){x.beginPath();x.arc(a,b,1.3,0,7);x.fill()}
 x.fillStyle=P.d;x.fillRect(0,0,SCI_W,14);x.fillStyle=P.a;x.fillRect(0,14,SCI_W,4);
 sciLay(x,d,P,true);return new Promise(r=>c.toBlob(r,'image/jpeg',.92))}
const SCI_SKIP=new Set([VAULT_LIB,BOOKS_LIB,'مكتبتي الخاصة','صناعة العطور']);
const sciCand=()=>{const done=new Set(PREFS.sciDone||[]);return S.items.filter(i=>!done.has(i.id)&&!String(i.id).startsWith('bk-')&&!isVault(i)&&!SCI_SKIP.has(i.field)&&(i.media||[]).some(m=>m.k==='img'&&m.p)&&String(i.text||'').replace(/\s/g,'').length<=12)};
let sciBusy=false,sciStop=false,sciN=0,sciK=0,sciOK=0;
function sheetSci(){const L=sciCand(),T=L.filter(i=>!/مخططات/.test(i.topic||''));
 openSheet(`<div class="hd"><h2>🧪 تفريغ الصور وتصميمها علمياً</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 12px;line-height:1.8">يقرأ الذكاء كل صورة، ويفرّغ ما فيها نصاً مرتباً في متن البطاقة بعنوان يلخصها، ثم يصمم لها بطاقة علمية بهويتك العلمية (مستقلة عن هوية المنشورات) تصير الصورة الأولى، ويبقى الأصل محفوظاً بعدها. الصور التي لا معلومات فيها تُترك كما هي.</p>
 <button class="btn ai w" style="width:100%;margin-bottom:8px" data-act="sci_run" data-k="t10">تجربة على ${Math.min(10,T.length)} بطاقات من غير «مخططات وأوراق عمل»</button>
 <button class="btn s w" style="width:100%;margin-bottom:8px" data-act="sci_run" data-k="all">كل بطاقات المعرفة (${L.length} بطاقة، نحو ${Math.max(1,Math.round(L.length*0.025))} دولار)</button>
 <div class="spnote">تُستثنى: المكتبة الشخصية، وقائمة الكتب، ومكتبتي الخاصة، وصناعة العطور.</div>`)}
async function sciDo(i,auto){const m=(i.media||[]).find(z=>z.k==='img'&&z.p&&z.n!=='بطاقة علمية')||(i.media||[]).find(z=>z.k==='img'&&z.p);if(!m)return false;
 const img=await bkImg(m.p);const o=parseJSON(await ai('imgsci',{img,f:i.field,nb:i.notebook}))||{};
 if(o.kind!=='info'||!String(o.text||'').trim())return false;
 const old=String(i.title||'').trim(),ot=i.text;i.text=String(o.text).trim();if(!old||old==='صورة'||old.length<4)i.title=String(o.title||'').trim().slice(0,120)||old;
 const d=o.design||{};if((d.items&&d.items.length)||(d.rows&&d.rows.length)){const blob=await drawSci(i,d);const np=user.id+'/'+i.id+'-sci-'+Date.now()+'.jpg';const {error}=await sb.storage.from('media').upload(np,blob,{contentType:'image/jpeg',upsert:true});
  if(!error)i.media=[{k:'img',p:np,n:'بطاقة علمية',s:blob.size}].concat((i.media||[]).filter(z=>z.n!=='بطاقة علمية'))}
 if(auto){if(inSort(i)){try{const s2=await clsDecide(i);if(s2&&(s2.conf==='high'||s2.conf==='mid')&&clsOk(s2.field)){const from={f:i.field,nb:i.notebook||'',tp:i.topic||''};moveItem(i,{field:s2.field,notebook:s2.notebook,topic:s2.topic||''},'تفريغ صورة');if(s2.conf!=='high')pendAdd(i,'cls',{from,conf:s2.conf,why:s2.why||''})}}catch(e){}}
  pendAdd(i,'sci',{ot,oti:old})}
 PREFS.sciDone=[...new Set((PREFS.sciDone||[]).concat([i.id]))];return true}
/* ---------- أوامر البطاقة: اكتب المطلوب وينفّذه التطبيق (v1.83) ---------- */
const cmdOk=i=>S.aiOn&&cloud&&user&&i&&!isVault(i);
const cmdBox=i=>cmdOk(i)?`<div class="cmdbox"><div class="cmdh">✍️ أسند المهمة للتطبيق <small>أو نفّذها بنفسك من الأزرار أعلاه</small></div><textarea id="cmd_t" rows="3" placeholder="مثال: فرّغ محتوى الصورة، واربطها بمصدر أصيل، وانقلها إلى مكتبة الاقتصاد وإدارة الأعمال"></textarea><button class="btn ai w" style="width:100%;margin-top:8px" data-act="cmd_go" data-id="${i.id}">${ic('spark')} نفّذ</button><div id="cmd_log" class="cmdlog"></div></div>`:'';
let cmdBusy=false;
const CMD_L={icon:'رمز البطاقة',transcribe:'تفريغ الصورة وتصميمها علمياً',source:'البحث عن مصدر أصيل',move:'النقل',classify:'التصنيف التلقائي',title:'العنوان',type:'النوع',degree:'الدرجة',topic:'المجلد الفرعي',tags:'الوسوم',fav:'المفضلة',fu:'المتابعة',approve:'الاعتماد',delete:'حذف البطاقة'};
function cmdFixLoc(f,nb){const d=SHELVES.find(x=>x.n===f)||SHELVES.find(x=>nrm(x.n).includes(nrm(f||''))&&nrm(f||''));if(!d||d.n===VAULT_LIB)return null;let n=d.nb.find(x=>x===nb)||d.nb.find(x=>nb&&(nrm(x).includes(nrm(nb))||nrm(nb).includes(nrm(x))));return {field:d.n,notebook:n||''}}
async function cmdRun(id){if(cmdBusy)return;const i=S.items.find(x=>x.id===id);const ta=$('#cmd_t');const cmd=(ta&&ta.value||'').trim();if(!i||!cmd){toast('اكتب المطلوب أولاً');return}
 const log=$('#cmd_log'),btn=document.querySelector('[data-act=cmd_go]');const L=[];const show=()=>{const el=$('#cmd_log');if(el)el.innerHTML=L.map(x=>`<div class="${x.s}">${x.s==='run'?'⏳':x.s==='ok'?'✓':x.s==='no'?'✗':'•'} ${esc(x.t)}</div>`).join('')};
 cmdBusy=true;if(btn){btn.disabled=true;btn.textContent='يفهم المطلوب…'}
 try{const pk=Object.keys(i.pend||{}).map(k=>PEND_L[k]).join('، ');
  const j=parseJSON(await ai('cmd',{cmd,item:{title:i.title,text:bodyNoTitle(i).slice(0,1500),field:i.field,notebook:i.notebook,topic:i.topic,type:i.type,degree:i.degree,img:(i.media||[]).some(m=>m.k==='img'&&m.p),pend:pk},libs:SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>({n:d.n,nb:d.nb})),types:TYPES,degrees:DEGREES}))||{};
  const steps=(j.steps||[]).filter(x=>x&&CMD_L[x.a]);
  if(!steps.length){L.push({s:'info',t:j.ask||j.skip||'لم أفهم المطلوب؛ اكتبه بصيغة أوضح'});show();return}
  if(j.say)L.push({s:'info',t:j.say});steps.forEach(x=>L.push({s:'wait',t:CMD_L[x.a]+(x.a==='move'?' ← '+x.field+(x.notebook?' › '+x.notebook:''):'')}));if(j.skip)L.push({s:'no',t:'لن يُنفَّذ: '+j.skip});show();
  let del=false;
  for(let k=0;k<steps.length;k++){const x=steps[k],ln=L.find(z=>z.s==='wait');if(ln){ln.s='run'};show();
   try{let ok=true,note='';
    if(x.a==='transcribe'){ok=await sciDo(i,false);if(!ok)note='لم أجد في الصورة معلومات تُفرَّغ'}
    else if(x.a==='source'){await srcAI(i,true);const n=(i.sources||[]).filter(s=>s.origin==='ai'&&s.status==='suggested').length;note=n?'اقتُرح '+n+' مصدر، راجعه في «المصادر»':'لم يُعثر على مصدر محدد';ok=!!n}
    else if(x.a==='classify'){const s2=await clsDecide(i);if(s2&&clsOk(s2.field)){moveItem(i,{field:s2.field,notebook:s2.notebook,topic:s2.topic||''},'أمر يدوي');note=locStr(s2)}else{ok=false;note='لم يتضح مكانها'}}
    else if(x.a==='move'){let to=cmdFixLoc(x.field,x.notebook);if(to&&!to.notebook){const s2=await clsDecide(i);if(s2&&s2.field===to.field)to.notebook=s2.notebook;else to.notebook=shelf(to.field).nb[0]||''}
     if(!to||!to.notebook){ok=false;note='لم أجد هذا المكان في مكتبتك'}else{moveItem(i,{field:to.field,notebook:to.notebook,topic:x.topic!=null?x.topic:''},'أمر يدوي');try{await clsLearn(i.text,{field:to.field,notebook:to.notebook,topic:i.topic},null,true)}catch(e){}note=locStr(to)}}
    else if(x.a==='title'){if(x.v){i.title=String(x.v).slice(0,140);note=i.title}else ok=false}
    else if(x.a==='type'){if(TYPES.includes(x.v))i.type=x.v;else ok=false}
    else if(x.a==='degree'){if(DEGREES.includes(x.v))i.degree=x.v;else ok=false}
    else if(x.a==='topic')i.topic=String(x.v||'').trim();
    else if(x.a==='tags')i.tags=String(x.v||'').trim();
    else if(x.a==='fav')i.fav=x.v!==false;
    else if(x.a==='fu'){const dd=Math.max(1,Math.min(365,Number(x.days)||7));const due=dayEnd(Date.now()+dd*864e5);i.fu=Object.assign(i.fu||{},{st:'open',due,next:String(x.note||'')});try{fuLog(i,'بدء المتابعة بأمر')}catch(e){}note='بعد '+dd+' يوماً'}
    else if(x.a==='icon'){ok=await asAutoIcon(i,String(x.q||i.title||''));if(!ok)note='لم أجد رمزاً مناسباً'}
    else if(x.a==='approve'){pendOk(i,'')}
    else if(x.a==='delete'){del=true;note='يحتاج تأكيدك'}
    if(ln){ln.s=ok?'ok':'no';if(note)ln.t+=' — '+note}}
   catch(e){if(ln){ln.s='no';ln.t+=' — تعذّر: '+(e.message||e)}}
   save();show()}
  if(['move','classify'].some(a=>steps.some(x=>x.a===a)))pendClr(i,'cls');
  save();render();
  if(del){if(confirm('طلبتَ حذف هذه البطاقة نهائياً بعد تنفيذ ما سبق:\n«'+String(i.title||autoTitle(i.text)).slice(0,60)+'»\nهل أحذفها؟')){A.it_del_now(i.id);toast('نُفّذ المطلوب وحُذفت البطاقة');return}else{const ln=L.find(z=>z.t.startsWith(CMD_L.delete));if(ln){ln.s='no';ln.t=CMD_L.delete+' — ألغيتَه'}}}
  const keep=L.slice();sheetItem(id);setTimeout(()=>{const el=$('#cmd_log');if(el){L.length=0;keep.forEach(z=>L.push(z));show();el.scrollIntoView({block:'nearest'})}},60);toast('نُفّذ المطلوب ✓')}
 catch(e){L.push({s:'no',t:'تعذّر: '+(e.message||e)});show()}
 finally{cmdBusy=false;const b=document.querySelector('[data-act=cmd_go]');if(b){b.disabled=false;b.innerHTML=ic('spark')+' نفّذ'}}}
/* ---------- مستودع الرموز (v1.84) — يظهر في الواجهة باسم «الرموز» ---------- */
let ASSETS=null,ASL=false;
async function assetsLoad(force){if(!cloud||!user){ASSETS=ASSETS||[];return ASSETS}if(ASSETS&&!force)return ASSETS;try{const {data,error}=await sb.from('assets').select('*').order('created',{ascending:false}).limit(3000);if(error)throw error;ASSETS=data||[]}catch(e){console.warn('assets',e);ASSETS=ASSETS||[]}return ASSETS}
const icURL=r=>'https://api.iconify.design/'+String(r).replace(/^ic:/,'').replace(':','/')+'.svg';
function icoH(v,cls){v=String(v||'');if(!v)return '';const c=cls||'ico';
 if(v.startsWith('ic:'))return `<img class="${c}" src="${icURL(v)}" alt="" loading="lazy">`;
 if(v.startsWith('as:')){if(ASSETS===null&&!ASL){ASL=true;assetsLoad().then(()=>render())}const a=(ASSETS||[]).find(x=>x.id===v.slice(3));if(!a)return '🖼️';return a.ref.startsWith('ic:')?`<img class="${c}" src="${icURL(a.ref)}" alt="" loading="lazy">`:`<img class="${c}" data-sp="${esc(a.ref)}" alt="">`}
 return esc(v)}
const AS_SRC=[['ic','✨ أيقونات مميزة'],['emoji','😊 إيموجي مختلف'],['sci','🧬 علمي وطبي'],['wc','🩺 رسوم علمية (ويكيميديا وServier)'],['ov','🖼️ صور مفتوحة'],['mine','💾 محفوظاتي'],['pin','📌 روابط إلهام']];
const AS_ST=[['soft3d','ثلاثي الأبعاد'],['clay','صلصال'],['glass','زجاجي'],['sticker','ملصقات'],['pastel','باستيل'],['color','ملوّن عصري'],['hand','مرسوم باليد']];
const AS_COLL=['عام','الشريعة','القانون','علم النفس','الأسرة','الاجتماع','الفكر','التنمية','الإدارة'];
const AS_PACK={'الشريعة':['🕌',['mosque','book','prayer beads','crescent','lantern','kaaba']],'القانون':['⚖️',['scale','gavel','courthouse','contract','handshake','shield','signature']],'علم النفس':['🧠',['brain','mind','emotion','meditation','thinking','puzzle']],'الأسرة':['🏡',['family','home','baby','ring','couple','hug']],'الاجتماع':['🌍',['people','community','globe','network','conversation','group']],'الفكر':['🦉',['lightbulb','owl','telescope','compass','book open','idea']],'التنمية':['🚀',['rocket','target','trophy','growth','mountain','stairs']],'الإدارة':['💼',['briefcase','chart','money','calendar','presentation','team']]};
const AS_DICT={'دماغ':'brain','مخ':'brain','عقل':'mind','ميزان':'scale','عدالة':'justice','عدل':'justice','قاضي':'gavel','مطرقة':'gavel','محكمة':'courthouse','قانون':'law','عقد':'contract','اتفاق':'handshake','مصافحة':'handshake','حماية':'shield','توقيع':'signature','أسرة':'family','اسرة':'family','عائلة':'family','طفل':'child','اطفال':'children','أطفال':'children','رضيع':'baby','زواج':'wedding ring','خاتم':'ring','قلب':'heart','حب':'love','بيت':'home','منزل':'home','مسجد':'mosque','قرآن':'quran','مصحف':'quran','كتاب':'book','كتب':'books','صلاة':'prayer','دعاء':'pray','مسبحة':'prayer beads','هلال':'crescent','فانوس':'lantern','فكرة':'lightbulb','أفكار':'idea','تفكير':'thinking','بومة':'owl','هدف':'target','نمو':'growth','نجاح':'trophy','صاروخ':'rocket','مال':'money','اقتصاد':'economy','عمل':'briefcase','حقيبة':'briefcase','مشاعر':'emotion','حزن':'sad','سعادة':'happy','فرح':'happy','غضب':'angry','قلق':'anxiety','خوف':'fear','نوم':'sleep','تأمل':'meditation','مجتمع':'community','ناس':'people','حوار':'conversation','تواصل':'communication','تعليم':'education','دراسة':'study','بحث':'research','علم':'science','عصبون':'neuron','خلية':'cell','جينات':'dna','ذاكرة':'memory','تعلم':'learning','وقت':'clock','ساعة':'clock','تقويم':'calendar','شجرة':'tree','بذرة':'seed','مفتاح':'key','قفل':'lock','نجمة':'star','شمس':'sun','قمر':'moon','سلام':'peace','حمامة':'dove','يد':'hand','عين':'eye','أذن':'ear','صحة':'health','طبيب':'doctor','دواء':'medicine'};
const AS={src:'ic',st:'soft3d',q:'',res:[],sel:null,mode:'browse',target:'',coll:'',busy:false,view:'feat'};
const AS_ICSRC=['ic','emoji','sci'];
const asStKey=()=>AS.src==='ic'?AS.st:AS.src;
function asUsed(){const C={};S.items.forEach(i=>{const v=String(i.icon||'');if(v.startsWith('ic:')||v.startsWith('as:'))C[v]=(C[v]||0)+1});(ASSETS||[]).forEach(a=>{if(a.kind==='link')return;const v=a.ref.startsWith('ic:')?a.ref:'as:'+a.id;C[v]=(C[v]||0)+.5});
 return Object.entries(C).sort((a,b)=>b[1]-a[1]).slice(0,96).map(([v])=>{if(v.startsWith('ic:'))return {k:'icon',ref:v,title:v.split(':').pop().replace(/-/g,' '),_u:1};const a=(ASSETS||[]).find(x=>x.id===v.slice(3));return a?Object.assign({},a,{_as:1}):null}).filter(Boolean)}
async function asFeat(){AS.view='feat';AS.q='';AS.coll='';AS.sel=null;const key='as_feat_'+asStKey();let c=null;try{c=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
 if(c&&Date.now()-c.t<7*864e5&&c.L&&c.L.length){AS.res=c.L;AS.busy=false;asPaint();return}
 AS.busy=true;asPaint();try{const L=AS_ICSRC.includes(AS.src)?await srcFetch('icf',{q:'featured',st:asStKey()}):await asFetch('family');AS.res=L;try{localStorage.setItem(key,JSON.stringify({t:Date.now(),L}))}catch(e){}}catch(e){AS.res=[];toast('تعذّر جلب الرموز الرائجة: '+(e.message||e))}AS.busy=false;asPaint()}
async function asUsedView(){AS.view='used';AS.q='';AS.coll='';AS.sel=null;await assetsLoad();AS.res=asUsed();AS.busy=false;asPaint()}
const asEl=()=>AS.mode==='cap'?$('#c_iconpick'):$('#asbox');
async function asKw(q){q=q.trim();if(!/[\u0600-\u06FF]/.test(q))return q;const w=q.replace(/^(ال)/,'');if(AS_DICT[q])return AS_DICT[q];if(AS_DICT[w])return AS_DICT[w];
 if(S.aiOn){try{const j=parseJSON(await ai('kw',{q}));if(j&&j.en)return String(j.en)}catch(e){}}return q}
function asGrid(){const L=AS.res;if(AS.busy)return '<div class="spnote">يبحث…</div>';if(!L.length)return `<div class="spnote">${AS.src==='mine'?'لا رموز محفوظة بعد. ابحث في المصادر واحفظ ما يعجبك، أو ارفع رموزك.':AS.view==='used'?'لم تستعمل رموزاً من المكتبة بعد. اختر من «رائجة» أو ابحث.':AS.q?'لا نتائج؛ جرّب كلمة أخرى أو نمطاً آخر.':'اكتب ما تبحث عنه، أو اختر حزمة تخصصك.'}</div>`;
 return `<div class="asg ${L[0].k==='img'||L[0].kind==='img'?'big':''}">${L.map((x,k)=>{const r=x.ref||'';const im=(x.k||x.kind)==='icon'||r.startsWith('ic:')?`<img src="${icURL(r)}" alt="" loading="lazy">`:(x.kind==='img'?`<img data-sp="${esc(r)}" alt="">`:`<img src="${esc(x.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer">`);return `<button type="button" class="asi ${AS.sel===k?'on':''}" data-act="as_sel" data-i="${k}">${im}</button>`}).join('')}</div>`}
function asPrev(){const x=AS.res[AS.sel];if(!x)return '';const mine=AS.src==='mine';const isIc=(x.ref||'').startsWith('ic:');
 const pic=isIc?`<img src="${icURL(x.ref)}" alt="">`:(mine||x._as?`<img data-sp="${esc(x.ref)}" alt="">`:`<img src="${esc(x.thumb)}" alt="" referrerpolicy="no-referrer">`);
 const use=AS.mode!=='browse'?`<button class="btn s" data-act="as_use">✓ اجعله رمز البطاقة</button>`:'';
 return `<div class="aspv"><div class="aspi">${pic}</div><div class="aspt"><b>${esc(x.title||'رمز')}</b><small>${esc([x.lic,x.author].filter(Boolean).join(' · ')||'—')}</small>${x.src?`<a href="${esc(x.src)}" target="_blank" rel="noopener">المصدر ↗</a>`:''}</div></div>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">${use}${mine?`<button class="btn g" data-act="as_del">🗑 احذف من الرموز</button>`:`<select id="as_coll" class="f" style="width:auto;padding:8px">${AS_COLL.map(c=>`<option ${c===(AS.coll||'عام')?'selected':''}>${c}</option>`).join('')}</select><button class="btn ${use?'g':'s'}" data-act="as_save">💾 احفظ في الرموز</button>`}</div>`}
function asPaint(){const el=asEl();if(!el)return;const s=AS.src;
 const head=AS.mode==='cap'?`<div class="row" style="justify-content:space-between;margin-bottom:6px"><b>🎨 الرموز</b><button type="button" class="btn g" style="padding:5px 10px" data-act="c_icons_emo">الإيموجي ↩</button></div>`:'';
 el.innerHTML=`${head}<div class="asx"><div class="scroll nbs">${AS_SRC.map(([k,n])=>`<span class="chip ${s===k?'on':''}" data-act="as_src" data-s="${k}">${n}</span>`).join('')}</div>
 ${s==='ic'?`<div class="scroll nbs">${AS_ST.map(([k,n])=>`<span class="chip ${AS.st===k?'on':''}" data-act="as_st" data-s="${k}">${n}</span>`).join('')}</div>`:''}
 ${s==='pin'?asPinUI():s==='mine'?`<div class="scroll nbs"><span class="chip ${!AS.coll?'on':''}" data-act="as_coll" data-c="">الكل</span>${AS_COLL.map(c=>`<span class="chip ${AS.coll===c?'on':''}" data-act="as_coll" data-c="${c}">${c}</span>`).join('')}</div><label class="btn g" style="display:inline-block;margin:4px 0 8px;cursor:pointer">⬆ ارفع رمزاً من جهازك<input id="as_up" type="file" accept="image/*" hidden></label>`
 :`<div class="row asq"><input id="as_q" class="f" placeholder="ابحث بالعربية: دماغ، ميزان العدالة، أسرة…" value="${esc(AS.q)}" enterkeyhint="search"><button type="button" class="btn s" data-act="as_go">بحث</button></div>
 <div class="scroll nbs"><span class="chip ${AS.view==='feat'&&!AS.q&&!AS.coll?'on':''}" data-act="as_feat">⭐ ${AS_ICSRC.includes(s)?'رائجة':'مقترحة'}</span><span class="chip ${AS.view==='used'?'on':''}" data-act="as_used">🕘 الأكثر استعمالاً عندي</span>${Object.entries(AS_PACK).map(([n,[e]])=>`<span class="chip ${AS.coll===n&&AS.view==='pack'?'on':''}" data-act="as_pack" data-p="${n}">${e} ${n}</span>`).join('')}</div>
 ${AS.view==='feat'&&!AS.q&&!AS.coll?`<div class="spnote" style="margin:2px 0 6px">${AS_ICSRC.includes(s)?'مختارات من أكثر الرموز طلباً في هذا النمط، أو ابحث عمّا تريد.':'صور مقترحة، أو ابحث عمّا تريد.'}</div>`:AS.view==='used'?'<div class="spnote" style="margin:2px 0 6px">رموز استعملتها في بطاقاتك أو حفظتها، الأكثر استعمالاً أولاً.</div>':''}`}
 ${s==='pin'?'':`<div id="as_res">${asGrid()}</div><div id="as_pv">${asPrev()}</div>`}</div>`;
 hydrate(el);if(s!=='mine'&&s!=='pin'&&!AS.busy&&!AS.res.length&&!AS.q&&!AS.coll&&AS.view==='feat'&&!AS._ft){AS._ft=1;setTimeout(()=>{AS._ft=0;asFeat()},0)}const q=$('#as_q');if(q)q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();asSearch(q.value)}};const up=$('#as_up');if(up)up.onchange=()=>asUpload(up.files[0])}
function asPinUI(){const L=(ASSETS||[]).filter(a=>a.kind==='link');return `<div class="spnote" style="margin:4px 0 8px">احفظ روابط Pinterest أو أي صفحة تلهمك كمراجع؛ الصورة تبقى عند صاحبها وتفتحها متى شئت.</div>
 <input id="as_lu" class="f" placeholder="الرابط https://…" dir="ltr"><input id="as_lt" class="f" style="margin-top:6px" placeholder="وصف قصير (اختياري)"><button type="button" class="btn s w" style="width:100%;margin-top:6px" data-act="as_link">📌 احفظ الرابط</button>
 <div style="margin-top:10px">${L.map(a=>`<div class="furow"><div class="fut"><a href="${esc(a.ref)}" target="_blank" rel="noopener"><b>${esc(a.title||a.ref)}</b></a><small dir="ltr">${esc(a.ref.replace(/^https?:\/\//,'').slice(0,60))}</small></div><button class="ib" data-act="as_ldel" data-id="${a.id}">${ic('x')}</button></div>`).join('')||'<div class="spnote">لا روابط بعد.</div>'}</div>`}
async function asSearch(q,pack){AS.q=q||'';AS.sel=null;AS.view=pack?'pack':AS.q?'q':AS.view;if(AS.src==='mine'){asMine();return}if(!AS.q&&!pack)return;AS.busy=true;asPaint();
 try{let L=[];if(pack){const kws=AS_PACK[pack][1];AS.coll=pack;const t=AS.src==='ov'||AS.src==='wc'?[kws[0]]:kws.slice(0,AS.src==='ic'?6:4);
   const R=await Promise.all(t.map(k=>asFetch(k).catch(()=>[])));const seen=new Set();R.forEach(r=>r.slice(0,AS.src==='ic'?10:12).forEach(x=>{const key=x.ref||x.url;if(!seen.has(key)){seen.add(key);L.push(x)}}))}
  else L=await asFetch(await asKw(AS.q));AS.res=L}
 catch(e){AS.res=[];toast('تعذّر البحث: '+(e.message||e))}AS.busy=false;asPaint()}
function asFetch(en){const s=AS.src;if(s==='ov')return srcFetch('ov',{q:en});if(s==='wc')return srcFetch('wc',{q:en+(AS.coll==='علم النفس'||/brain|neuron|cell|anatomy/.test(en)?'':'')});return srcFetch('ic',{q:en,st:s==='ic'?AS.st:s})}
async function asMine(){await assetsLoad();AS.res=(ASSETS||[]).filter(a=>a.kind!=='link'&&(!AS.coll||a.coll===AS.coll));AS.busy=false;asPaint()}
async function asStore(x,coll){const id=uid();let row={id,user_id:user.id,kind:'icon',ref:x.ref,title:String(x.title||'').slice(0,160),coll:coll||'عام',tags:'',lic:String(x.lic||'').slice(0,120),author:String(x.author||'').slice(0,160),src:String(x.src||'').slice(0,600),created:Date.now()};
 if(!String(x.ref||'').startsWith('ic:')){const [b]=await srcFetch('img',{q:x.url||x.thumb});if(!b)throw new Error('تعذّر جلب الصورة');const bin=Uint8Array.from(atob(b.data),c=>c.charCodeAt(0));const ext=(b.type.split('/')[1]||'png').replace('svg+xml','svg').replace('jpeg','jpg');const p=user.id+'/assets/'+id+'.'+ext;
  const {error}=await sb.storage.from('media').upload(p,new Blob([bin],{type:b.type}),{contentType:b.type,upsert:true});if(error)throw error;row.kind='img';row.ref=p}
 if(String(x.ref||'').startsWith('ic:')){const dup=(ASSETS||[]).find(a=>a.ref===x.ref);if(dup)return dup}
 const {error}=await sb.from('assets').insert(row);if(error)throw error;await assetsLoad();ASSETS=[row].concat((ASSETS||[]).filter(a=>a.id!==id));return row}
async function asUpload(f){if(!f)return;if(f.size>4*1024*1024){toast('الملف أكبر من 4 ميغابايت');return}const id=uid();const ext=(f.name.split('.').pop()||'png').toLowerCase();const p=user.id+'/assets/'+id+'.'+ext;toast('يرفع…');
 try{const {error}=await sb.storage.from('media').upload(p,f,{contentType:f.type||'image/png',upsert:true});if(error)throw error;const row={id,user_id:user.id,kind:'img',ref:p,title:f.name.replace(/\.[^.]+$/,''),coll:AS.coll||'عام',tags:'',lic:'من عملي',author:'يحيى الحربي',src:'',created:Date.now()};const r=await sb.from('assets').insert(row);if(r.error)throw r.error;ASSETS=[row].concat(ASSETS||[]);toast('أُضيف إلى الرموز ✓');asMine()}catch(e){toast('تعذّر الرفع: '+(e.message||e))}}
function asApply(ref){if(AS.mode==='item'){const i=S.items.find(x=>x.id===AS.target);if(!i)return;i.icon=ref;save();closeSheet();render();sheetItem(i.id);toast('صار رمز البطاقة ✓')}
 else if(AS.mode==='cap'){capIcon=ref;capIconManual=true;const b=$('#c_iconbtn');if(b)b.innerHTML=icoH(ref);const el=$('#c_iconpick');if(el)el.hidden=true}}
function sheetAssets(mode,target){AS.mode=mode||'browse';AS.target=target||'';AS.sel=null;if(AS.src==='mine'||AS.src==='pin')assetsLoad().then(()=>{if(AS.src==='mine')asMine();else asPaint()});
 openSheet(`<div class="hd"><h2>🎨 الرموز</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin:-4px 0 8px">أيقونات ورسوم مفتوحة الترخيص، يُحفظ مع كل رمز ترخيصه وصاحبه.</div><div id="asbox"></div>`);asPaint();assetsLoad()}
const asBtn=()=>cloud&&user?`<button class="btn g w" style="width:100%;margin-top:10px" data-act="as_open">🎨 الرموز</button>`:'';
async function asAutoIcon(i,q){const L=await srcFetch('ic',{q:await asKw(q),st:'soft3d'}).catch(()=>[]);let x=L[0];if(!x){const L2=await srcFetch('ic',{q:await asKw(q),st:'color'}).catch(()=>[]);x=L2[0]}if(!x)return false;i.icon=x.ref;try{await asStore(x,'عام')}catch(e){}return true}
Object.assign(A,{as_open:()=>sheetAssets('browse'),as_item:d=>sheetAssets('item',d.id),
 as_src:d=>{AS.src=d.s;AS.sel=null;AS.res=[];if(d.s==='mine'){AS.coll='';asMine();return}if(d.s==='pin'){assetsLoad().then(asPaint);return}if(AS.q)asSearch(AS.q);else if(AS.coll&&AS.view==='pack')asSearch('',AS.coll);else if(AS.view==='used')asUsedView();else asFeat()},
 as_st:d=>{AS.st=d.s;if(AS.q)asSearch(AS.q);else if(AS.coll&&AS_PACK[AS.coll]&&AS.view==='pack')asSearch('',AS.coll);else if(AS.view==='used')asUsedView();else asFeat()},as_feat:()=>{const q=$('#as_q');if(q)q.value='';asFeat()},as_used:()=>{const q=$('#as_q');if(q)q.value='';asUsedView()},
 as_go:()=>{const q=$('#as_q');AS.coll='';asSearch(q?q.value:'')},as_pack:d=>{if(AS.src==='mine'||AS.src==='pin')AS.src='ic';asSearch('',d.p)},
 as_coll:d=>{AS.coll=d.c;asMine()},
 as_sel:d=>{AS.sel=+d.i;const g=$('#as_res');if(g){g.querySelectorAll('.asi').forEach((b,k)=>b.classList.toggle('on',k===AS.sel))}const p=$('#as_pv');if(p){p.innerHTML=asPrev();hydrate(p);p.scrollIntoView({block:'nearest',behavior:'smooth'})}},
 as_save:async(d,el)=>{const x=AS.res[AS.sel];if(!x)return;el.disabled=true;el.textContent='يحفظ…';try{const c=($('#as_coll')||{}).value||'عام';await asStore(x,c);toast('حُفظ في الرموز › '+c+' ✓');el.textContent='✓ حُفظ'}catch(e){toast('تعذّر الحفظ: '+(e.message||e));el.disabled=false;el.textContent='💾 احفظ في الرموز'}},
 as_use:async(d,el)=>{const x=AS.res[AS.sel];if(!x)return;el.disabled=true;el.textContent='…';try{if(AS.src==='mine'||x._as){asApply(x.ref.startsWith('ic:')?x.ref:'as:'+x.id);return}if(x.ref&&x.ref.startsWith('ic:')){asStore(x,($('#as_coll')||{}).value||'عام').catch(()=>{});asApply(x.ref);return}const r=await asStore(x,($('#as_coll')||{}).value||'عام');asApply('as:'+r.id)}catch(e){toast('تعذّر: '+(e.message||e));el.disabled=false;el.textContent='✓ اجعله رمز البطاقة'}},
 as_del:async()=>{const x=AS.res[AS.sel];if(!x||!confirm('حذف هذا الرمز من الرموز؟'))return;const {error}=await sb.from('assets').delete().eq('id',x.id);if(error){toast('تعذّر: '+error.message);return}if(x.kind==='img')sb.storage.from('media').remove([x.ref]);ASSETS=(ASSETS||[]).filter(a=>a.id!==x.id);AS.sel=null;asMine()},
 as_link:async()=>{const u=($('#as_lu').value||'').trim();if(!/^https?:\/\//.test(u)){toast('اكتب رابطاً صحيحاً');return}const row={id:uid(),user_id:user.id,kind:'link',ref:u.slice(0,1000),title:($('#as_lt').value||'').trim().slice(0,160),coll:'إلهام',tags:'',lic:'',author:'',src:u.slice(0,600),created:Date.now()};const {error}=await sb.from('assets').insert(row);if(error){toast('تعذّر: '+error.message);return}ASSETS=[row].concat(ASSETS||[]);toast('حُفظ الرابط 📌');asPaint()},
 as_ldel:async d=>{if(!confirm('حذف هذا الرابط؟'))return;await sb.from('assets').delete().eq('id',d.id);ASSETS=(ASSETS||[]).filter(a=>a.id!==d.id);asPaint()},
 c_icons_lib:()=>{AS.mode='cap';AS.sel=null;const el=$('#c_iconpick');el.hidden=false;if(AS.src==='mine')asMine();else asPaint()},
 c_icons_emo:()=>{const el=$('#c_iconpick');el.hidden=true;A.c_icons()}});

/* ---------- مختبر الأفكار (v1.88) — السجل المركزي للأفكار ---------- */
const LAB_ST={new:['🆕','جديدة'],eval:['🧪','تنتظر قرارك'],now:['⚡','قيد العمل'],kept:['📥','محفوظة'],unit:['🔗','ضمن وحدة'],merged:['🧩','مدموجة'],feed:['🌱','رافد لفكرة'],post:['✍️','للنشر'],proj:['🚀','مشروع'],prod:['✅','مُنتَجة']};
const LAB_C=[['v','القيمة'],['n','الجدة'],['b','الفائدة المضافة'],['q','الجودة']];
const labItems=()=>S.items.filter(i=>i.lab&&i.lab.no);
function labNext(){const m=Math.max(0,PREFS.labNo||0,...labItems().map(i=>+i.lab.no||0),...(PREFS.labDrops||[]).map(d=>+d.no||0));return m+1}
const labAvg=l=>{const s=l&&l.sc;if(!s)return 0;const v=LAB_C.map(([k])=>+s[k]||0);return Math.round(v.reduce((a,b)=>a+b,0)/4*10)/10};
async function labNb(i,n){const P=nbPool().filter(x=>x.id!==i.id);let L=[];
 try{if(await embProbe()){await embLoad();let v=vecOf(i.id);if(!v){const e=b2i((await embCall([embText(i)],'document'))[0]);let q=0;for(let k=0;k<e.length;k++)q+=e[k]*e[k];v={v:e,n:Math.sqrt(q)||1}}
  L=P.map(x=>{const o=vecOf(x.id);if(!o)return null;let d=0;for(let k=0;k<v.v.length;k++)d+=v.v[k]*o.v[k];return {x,s:d/(v.n*o.n)}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,n).map(y=>y.x)}}catch(e){}
 if(!L.length)L=kwRank(itxt(i).slice(0,500),P).slice(0,n);return L}
async function labRun(id){const i=S.items.find(x=>x.id===id);if(!i||isVault(i))return;if(!S.aiOn){toast('فعّل الذكاء من الإعدادات');return}
 const fresh=!i.lab||!i.lab.no;if(fresh){i.lab={no:labNext(),st:'new',at:Date.now()};PREFS.labNo=i.lab.no;prefsSave()}
 const b=document.querySelector('[data-act=lab_go]');if(b){b.disabled=true;b.textContent='🧪 يقيّم الفكرة بمعاييرك…'}
 try{const nb=(await labNb(i,12)).filter(x=>!(x.lab&&x.lab.no));const log=labItems().filter(x=>x.id!==i.id);
  const j=parseJSON(await ai('lab',{title:i.title,text:bodyNoTitle(i),log:log.map(x=>({no:x.lab.no,ttl:x.lab.ttl||x.title,unit:(x.lab.unit||'')})),units:PREFS.labUnits||[],nb:nb.map(x=>({t:x.title||autoTitle(x.text),s:bodyNoTitle(x).replace(/\s+/g,' ').slice(0,200)}))}));
  if(!j||!j.ttl)throw new Error('رد غير مفهوم');
  const links=(j.links||[]).map(l=>{const r=String(l.ref||'').trim();let it=null;if(/^L\d+/i.test(r)){const no=+r.slice(1);it=log.find(x=>+x.lab.no===no)}else if(/^N\d+/i.test(r)){it=nb[+r.slice(1)-1]}return it?{id:it.id,why:String(l.why||'').slice(0,240),real:!!l.real,dup:!!l.dup}:null}).filter(Boolean);
  Object.assign(i.lab,{ttl:String(j.ttl).slice(0,140),fm:String(j.fm||'').slice(0,900),dom:j.dom||'',typ:j.typ||'',keep:j.keep!==false,keepWhy:j.keepWhy||'',links,unitS:j.unit&&j.unit.name?{name:String(j.unit.name).slice(0,80),why:j.unit.why||''}:null,sc:j.sc||null,scU:j.scU||null,str:(j.str||[]).filter(Boolean).slice(0,5),weak:j.weak||'',miss:j.miss||'',crea:(j.crea||[]).filter(Boolean).slice(0,4),out:j.out||'',outWhy:j.outWhy||'',proj:!!j.proj,ref:j.proj?j.ref:null,q:j.q||'',st:'eval',ev:Date.now()});
  if(!i.title)i.title=i.lab.ttl;save();sheetLab(id)}
 catch(e){toast('تعذّر التقييم: '+(e.message||e));if(b){b.disabled=false;b.textContent='🧪 إلى المختبر'}}}
const labBar=(v)=>`<span class="labbar"><i style="width:${(+v||0)*20}%"></i></span><b>${+v||0}</b>`;
function sheetLab(id){const i=S.items.find(x=>x.id===id);if(!i||!i.lab)return;const l=i.lab,st=LAB_ST[l.st]||LAB_ST.new;
 const lk=(l.links||[]).map(x=>{const t=S.items.find(y=>y.id===x.id);if(!t)return '';return `<div class="tkr"><div class="tkm" data-act="open" data-id="${t.id}"><b>${t.lab&&t.lab.no?'🧪 #'+t.lab.no+' ':''}${esc(t.lab&&t.lab.ttl||t.title||autoTitle(t.text))}</b><small>${x.dup?'مكررة · ':''}${x.real?'ارتباط فعلي':'تشابه ظاهري'} — ${esc(x.why)}</small></div></div>`}).join('');
 const sc=l.sc?`<table class="labsc"><tr><th></th><th>منفردة</th>${l.scU?'<th>داخل الوحدة</th>':''}</tr>${LAB_C.map(([k,n])=>`<tr><td>${n}</td><td>${labBar(l.sc[k])}</td>${l.scU?`<td>${labBar(l.scU[k])}</td>`:''}</tr>`).join('')}<tr><td><b>المتوسط</b></td><td><b>${labAvg(l)}</b> / 5</td>${l.scU?`<td><b>${labAvg({sc:l.scU})}</b> / 5</td>`:''}</tr></table>`:'';
 const D=(a,e,n,extra)=>`<button class="btn ${a==='lab_drop'?'g':'s'}" data-act="${a}" data-id="${id}"${extra||''}>${e} ${n}</button>`;
 openSheet(`<div class="hd"><h2>🧪 الفكرة #${l.no}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:17px">${esc(l.ttl||i.title||'')}</b><span class="chip on" style="flex:none">${st[0]} ${st[1]}</span></div>
 ${l.fm?`<p style="line-height:1.9;margin:8px 0 6px">${esc(l.fm)}</p>`:''}<div class="spnote">${[l.dom,l.typ,l.unit?'وحدة: '+l.unit:''].filter(Boolean).map(esc).join(' · ')}</div>
 ${l.ev?`<div class="spnote" style="margin-top:6px">${l.keep?'✓ تستحق الحفظ':'✗ لا تستحق الحفظ'}${l.keepWhy?' — '+esc(l.keepWhy):''}</div>`:''}</div>
 ${l.ev?`<div class="card"><b>📏 التقييم بمعاييرك</b>${sc}
 ${(l.str||[]).length?`<div class="labk">💪 القوة</div><ul class="labul">${l.str.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${l.weak?`<div class="labk">⚠️ الضعف</div><p>${esc(l.weak)}</p>`:''}${l.miss?`<div class="labk">🧩 ما ينقصها</div><p>${esc(l.miss)}</p>`:''}</div>
 ${(l.crea||[]).length?`<div class="card"><b>💡 زوايا لتطويرها</b><ul class="labul">${l.crea.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 <div class="card"><b>🔗 المكرر والمتصل</b>${lk||'<div class="spnote">لم يُعثر على فكرة مكررة أو متصلة.</div>'}${l.unitS&&!l.unit?`<div class="cfw" style="margin-top:6px">يقترح ضمّها إلى وحدة «${esc(l.unitS.name)}»${l.unitS.why?' — '+esc(l.unitS.why):''}</div>`:''}</div>
 <div class="card"><b>🎯 المخرج المقترح: ${esc(l.out||'—')}</b>${l.outWhy?`<div class="spnote">${esc(l.outWhy)}</div>`:''}${l.proj?`<div class="cfw" style="margin-top:6px">🚀 يقترح المختبر فتح مشروع مستقل لها</div>`:''}${l.q?`<div class="spnote" style="margin-top:6px">❓ ${esc(l.q)}</div>`:''}</div>`:''}
 <div class="card"><b>قرارك</b><div class="labd">${D('lab_set','⚡','أعمل عليها الآن',' data-s="now"')}${D('lab_set','📥','احتفظ بها',' data-s="kept"')}${D('lab_unit','🔗','ضمّها إلى وحدة')}${(l.links||[]).length?D('lab_merge','🧩','ادمجها في فكرة')+D('lab_feed','🌱','رافد لفكرة'):''}${D('lab_set','✍️','حوّلها إلى منشور',' data-s="post"')}${D('lab_proj','🚀','حوّلها إلى مشروع')}${l.st==='now'||l.st==='post'||l.st==='proj'?D('lab_set','✅','أُنتجت',' data-s="prod"'):''}${D('lab_drop','🗑','ارفضها واحذفها')}</div>
 <button class="btn ai w" style="width:100%;margin-top:10px" data-act="lab_go" data-id="${id}">🔁 ${l.ev?'أعد التقييم':'قيّمها الآن'}</button>${l.dec?`<div class="spnote" style="margin-top:6px">آخر قرار: ${esc(l.dec)}</div>`:''}${l.next?`<div class="spnote">الخطوة التالية: ${esc(l.next)}</div>`:''}</div>`)}
function labRefText(i){const l=i.lab,r=l.ref||{};return `# بطاقة إحالة — الفكرة رقم ${l.no}: ${l.ttl||i.title}\n\n**الملخص:** ${r.sum||l.fm||''}\n**التحليل المختصر:** ${r.ana||''}\n**التصنيف:** ${[l.dom,l.typ].filter(Boolean).join(' · ')}\n**الهدف:** ${r.goal||''}\n**المخرج المقترح:** ${l.out||''}\n**التقييم:** ${LAB_C.map(([k,n])=>n+' '+((l.sc||{})[k]||'—')).join('، ')}\n**المراجع والاتجاهات البحثية:** ${r.refs||''}\n**المخاطر والأسئلة المفتوحة:** ${r.risks||l.miss||''}\n**توجيهات التطوير:** ${r.dev||(l.crea||[]).join('؛ ')}\n\n**النص الأصلي:**\n${bodyNoTitle(i)}`}
function sheetLabList(f){const L=labItems().slice().sort((a,b)=>(+b.lab.no)-(+a.lab.no)),k=f||S.labF||'';S.labF=k;const V=k?L.filter(i=>i.lab.st===k):L;const cnt=s=>L.filter(i=>i.lab.st===s).length;
 const U=PREFS.labUnits||[];
 openSheet(`<div class="hd"><h2>🧪 مختبر الأفكار</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin:-4px 0 8px">السجل المركزي لأفكارك: ${L.length} فكرة${(PREFS.labDrops||[]).length?' · '+(PREFS.labDrops||[]).length+' مرفوضة':''}. أرسل أي فكرة إليه من زر «🧪 إلى المختبر» في بطاقتها.</div>
 <div class="scroll nbs"><span class="chip ${!k?'on':''}" data-act="lab_list" data-s="">الكل ${L.length}</span>${Object.entries(LAB_ST).filter(([s])=>cnt(s)).map(([s,[e,n]])=>`<span class="chip ${k===s?'on':''}" data-act="lab_list" data-s="${s}">${e} ${n} ${cnt(s)}</span>`).join('')}</div>
 ${vwBar('الأفكار','nav','lab',VW_NAV,'list')}<div class="${navCls('lab')}">${V.map(i=>`<div class="setrow" data-act="lab_open" data-id="${i.id}" style="cursor:pointer"><span class="sei">${(LAB_ST[i.lab.st]||LAB_ST.new)[0]}</span><span class="set"><b>#${i.lab.no} ${esc(i.lab.ttl||i.title||autoTitle(i.text))}</b><small>${(LAB_ST[i.lab.st]||LAB_ST.new)[1]}${i.lab.sc?' · '+labAvg(i.lab)+'/5':''}${i.lab.out?' · '+esc(i.lab.out):''}${i.lab.unit?' · '+esc(i.lab.unit):''}</small></span><span class="sech">${ic('chev')}</span></div>`).join('')||'<div class="empty">لا أفكار هنا بعد.</div>'}</div>
 ${U.length?`<div class="sec"><span>🔗 الوحدات الموضوعية</span></div>${U.map(u=>{const m=L.filter(i=>i.lab.unit===u.name);return `<div class="kv"><span>${esc(u.name)}</span><span>${m.map(i=>'#'+i.lab.no).join('، ')||'—'}</span></div>`}).join('')}`:''}`)}
function labDecide(i,st,dec){i.lab.st=st;i.lab.dec=dec+' ('+new Date().toLocaleDateString('ar')+')';save()}
Object.assign(A,{lab_go:d=>labRun(d.id),lab_open:d=>sheetLab(d.id),lab_open_list:()=>sheetLabList(),lab_list:d=>sheetLabList(d.s),
 lab_set:d=>{const i=S.items.find(x=>x.id===d.id);const n=(LAB_ST[d.s]||[])[1]||d.s;labDecide(i,d.s,n);if(d.s==='post')i.lab.pubq=true;toast('القرار: '+n+' ✓');sheetLab(d.id);render()},
 lab_unit:d=>{const i=S.items.find(x=>x.id===d.id);const U=PREFS.labUnits=PREFS.labUnits||[];const sug=(i.lab.unitS&&i.lab.unitS.name)||'';const n=(prompt('اسم الوحدة الموضوعية'+(U.length?' (الموجودة: '+U.map(u=>u.name).join('، ')+')':''),sug)||'').trim();if(!n)return;
  if(!U.some(u=>u.name===n))U.push({no:U.length+1,name:n,at:Date.now()});i.lab.unit=n;labDecide(i,'unit','ضُمّت إلى وحدة «'+n+'»');prefsSave();toast('ضُمّت إلى «'+n+'» ✓');sheetLab(d.id)},
 lab_merge:d=>{const i=S.items.find(x=>x.id===d.id);const L=(i.lab.links||[]).map(x=>S.items.find(y=>y.id===x.id)).filter(Boolean);const pick=prompt('ادمجها في أي فكرة؟ اكتب رقمها في القائمة:\n'+L.map((t,k)=>(k+1)+') '+(t.lab&&t.lab.no?'#'+t.lab.no+' ':'')+(t.lab&&t.lab.ttl||t.title||autoTitle(t.text))).join('\n'));const t=L[+pick-1];if(!t)return;
  if(!confirm('سيُضاف نص الفكرة #'+i.lab.no+' إلى «'+(t.title||autoTitle(t.text))+'»، وتبقى هذه محفوظة بحالة «مدموجة». متابعة؟'))return;t.text=String(t.text||'')+'\n\n— مدموج من الفكرة #'+i.lab.no+': '+bodyNoTitle(i);i.lab.into=t.id;labDecide(i,'merged','دُمجت في «'+(t.title||autoTitle(t.text)).slice(0,50)+'»');toast('دُمجت ✓');sheetLab(d.id)},
 lab_feed:d=>{const i=S.items.find(x=>x.id===d.id);const L=(i.lab.links||[]).map(x=>S.items.find(y=>y.id===x.id)).filter(Boolean);const pick=prompt('رافدٌ لأي فكرة؟ اكتب رقمها:\n'+L.map((t,k)=>(k+1)+') '+(t.title||autoTitle(t.text))).join('\n'));const t=L[+pick-1];if(!t)return;
  i.links=[...new Set((i.links||[]).concat([t.id]))];t.links=[...new Set((t.links||[]).concat([i.id]))];i.lab.feeds=t.id;labDecide(i,'feed','رافد لـ«'+(t.title||autoTitle(t.text)).slice(0,50)+'»');toast('رُبطت رافداً ✓');sheetLab(d.id)},
 lab_proj:d=>{const i=S.items.find(x=>x.id===d.id);labDecide(i,'proj','حُوّلت إلى مشروع');copyText(labRefText(i));toast('نُسخت بطاقة الإحالة؛ الصقها في مشروع جديد في Claude');sheetLab(d.id)},
 lab_drop:d=>{const i=S.items.find(x=>x.id===d.id);if(!confirm('رفض الفكرة #'+i.lab.no+' وحذفها نهائياً؟\nيبقى رقمها محجوزاً في السجل ولا يُعاد استعماله.'))return;PREFS.labDrops=(PREFS.labDrops||[]).concat([{no:i.lab.no,ttl:(i.lab.ttl||i.title||'').slice(0,80),at:Date.now()}]);prefsSave();closeSheet();A.it_del_now(i.id);toast('رُفضت وحُذفت')}});

async function sciRun(k){if(sciBusy)return;let L=sciCand();if(k==='t10')L=L.filter(i=>!/مخططات/.test(i.topic||'')).slice(0,10);if(!L.length){toast('لا صور تحتاج تفريغاً');return}
 closeSheet();sciBusy=true;sciStop=false;sciN=L.length;sciK=0;sciOK=0;setRefresh('learn');let qi=0,fatal='';const ids=[];
 await Promise.all([0,1].map(async()=>{while(qi<L.length&&!sciStop&&!fatal){const i=L[qi++];const m=(i.media||[]).find(z=>z.k==='img'&&z.p);
  try{if(await sciDo(i,true)){sciOK++;ids.push(i.id)}else PREFS.sciDone=[...new Set((PREFS.sciDone||[]).concat([i.id]))]}
  catch(e){if(/credit|balance|401|403|not configured/i.test(e.message||''))fatal=e.message;console.warn('sci',e)}
  sciK++;if(sciK%5===0){save();prefsSave()}const b=$('#sci_btn');if(b)b.textContent='تفريغ الصور… '+sciK+'/'+sciN+' · اضغط للإيقاف'}}));
 save();await prefsSave();sciBusy=false;setRefresh('learn');toast(fatal?'توقف: '+fatal:sciStop?'أُوقف — يكمل من حيث توقف':'اكتمل: فُرّغت '+sciOK+' صورة وصُممت ✓');
 if(ids.length&&!fatal){S.tab='lib';S.fieldF='';S.nbF='';S.topicF='';S.q='';S.sciShow=ids;render()}}
const sciBtn=()=>{if(!S.aiOn||!cloud||!user)return '';const n=sciCand().length;if(!n&&!sciBusy)return '';return `<button id="sci_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${sciBusy?'sci_stop':'sci_open'}">${sciBusy?'تفريغ الصور… '+sciK+'/'+sciN+' · اضغط للإيقاف':'🧪 تفريغ الصور وتصميمها علمياً ('+n+' صورة)'}</button>`};
Object.assign(A,{sci_open:()=>sheetSci(),sci_run:d=>sciRun(d.k),sci_stop:()=>{sciStop=true;toast('يتوقف بعد الصور الجارية')}});
/* ---------- عناوين ملخِّصة بالذكاء ---------- */
const firstLine=t=>(String(t||'').split('\n').map(x=>x.trim()).find(Boolean)||'');
const ttlNeed=i=>{if(isVault(i)||isBio(i))return false;const t=String(i.text||'').replace(YTRE,'').trim();if(t.length<40)return false;const h=nrm(i.title||'').replace(/…$/,'');if(!h)return true;
 const f=nrm(firstLine(t));return f===h||(h.length>=8&&f.startsWith(h))||nrm(autoTitle(t))===h};
let ttlBusy=false,ttlStop=false,ttlDone=0,ttlN=0,ttlAdd=0;
async function ttlOne(id){const i=S.items.find(x=>x.id===id);if(!i||!S.aiOn)return;try{const j=parseJSON(await ai('title',{text:i.text}));if(j&&j.title&&ttlNeed(i)){i.title=String(j.title).replace(/^["«“]|["»”]$/g,'').trim();save();if(S.tab!=='home')render()}}catch(e){}}
async function ttlRun(){if(ttlBusy)return;const L=S.items.filter(ttlNeed);if(!L.length){toast('كل العناوين ملخِّصة');return}
 if(!confirm('سيكتب الذكاء الخفيف عنواناً يلخّص فكرة '+L.length+' فائدة بدل أول سطر منها، دفعات من 20. يبقى أول سطر في نص الفائدة كما هو. الكلفة التقريبية '+Math.max(1,Math.ceil(L.length*0.0008))+' دولار. متابعة؟'))return;
 ttlBusy=true;ttlStop=false;ttlDone=0;ttlAdd=0;ttlN=L.length;const B=[];for(let k=0;k<L.length;k+=20)B.push(L.slice(k,k+20));setRefresh('learn');let bi=0,fatal='';
 await Promise.all([0,1,2].map(async()=>{while(bi<B.length&&!ttlStop&&!fatal){const G=B[bi++];
  try{const o=parseJSON(await ai('titles',{items:G.map((i,k)=>({c:String(k+1),h:i.title||'',t:String(i.text).replace(YTRE,'').replace(/\s+/g,' ').slice(0,1200)}))}))||{};
   const got=new Map((o.r||[]).map(x=>[String(x.c),String(x.t||'').replace(/^["«“]|["»”]$/g,'').trim()]));
   G.forEach((i,k)=>{const t=got.get(String(k+1));if(t&&t.length>=4&&nrm(t)!==nrm(i.title||'')){pendAdd(i,'ttl',{ot:i.title||''});i.title=t;ttlAdd++}})}
  catch(e){if(/credit|balance|401|403|not configured/i.test(e.message||''))fatal=e.message;console.warn('ttl',e)}
  ttlDone+=G.length;save();const b=$('#ttl_btn');if(b)b.textContent='عناوين ملخِّصة… '+ttlDone+'/'+ttlN+' · اضغط للإيقاف'}}));
 ttlBusy=false;setRefresh('learn');toast(fatal?'توقف: '+fatal:ttlStop?'أُوقف — يكمل من حيث توقف':'اكتمل: تغيّر عنوان '+ttlAdd+' فائدة ✓')}
const ttlBtn=()=>{if(!S.aiOn)return '';const n=S.items.filter(ttlNeed).length;if(!n&&!ttlBusy)return '';return `<button id="ttl_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${ttlBusy?'ttl_stop':'ttl_run'}">${ttlBusy?'عناوين ملخِّصة… '+ttlDone+'/'+ttlN+' · اضغط للإيقاف':'🏷️ عناوين تلخّص الفكرة بدل أول سطر ('+n+')'}</button>`};
const NAV=[];const navSnap=()=>({tab:S.tab,lnSec:S.lnSec,crs:S.crs,stSec:S.stSec,fieldF:S.fieldF,nbF:S.nbF,topicF:S.topicF,inbox:S.inbox,ibx:S.ibx,y:window.scrollY});
function navPush(){const n=navSnap();const l=NAV[NAV.length-1];if(!l||l.tab!==n.tab||l.crs!==n.crs||l.lnSec!==n.lnSec)NAV.push(n);if(NAV.length>20)NAV.shift()}
Object.assign(A,{go_home:()=>{closeSheet();NAV.length=0;S.from=null;S.inbox=null;S.sciShow=null;S.crs=null;S.fieldF='';S.nbF='';S.topicF='';S.q='';S.tab='home';render();window.scrollTo({top:0,behavior:'smooth'})},
 nav_back:()=>{const p=NAV.pop();if(!p){A.go_home();return}Object.assign(S,{tab:p.tab,lnSec:p.lnSec,crs:p.crs,stSec:p.stSec,fieldF:p.fieldF,nbF:p.nbF,topicF:p.topicF,inbox:p.inbox,ibx:p.ibx});render();requestAnimationFrame(()=>window.scrollTo(0,p.y||0))}});
Object.assign(A,{ibx_lab:()=>sheetLabList('eval'),cmd_go:d=>cmdRun(d.id),inbox_pg:d=>{S.ibx=d.k||'';A.tab({t:'inbox'})},ibx_tab:d=>{S.ibx=d.k;render()},crs_open_ln:d=>{navPush();S.lnSec='crs';S.crs=d.id;A.tab({t:'learn'});S.crs=d.id;render()},
 inbox:d=>goInbox(d.k),
 inbox_fu:()=>{libFrom();S.tab='lib';S.inbox=null;S.fieldF='صندوق الأفكار';S.nbF=FU_NB;S.topicF='';S.q='';window.scrollTo(0,0);render()},
 pnd_ok:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;pendOk(i,d.k);save();render();toast('اعتُمد ✓')},
 pnd_undo:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;pendUndo(i,d.k);save();render();toast('تراجعتُ عنه ↩')},
 pnd_all:()=>{const L=S.items.filter(i=>!isVault(i)&&pendHas(i)&&(!S.fieldF||i.field===S.fieldF));if(!L.length)return;if(!confirm('اعتماد '+L.length+' بطاقة كما هي؟'))return;L.forEach(i=>pendOk(i,''));save();render();toast('اعتُمدت '+L.length+' بطاقة ✓')},
 wk_done:()=>{wkCfg().last=Date.now();prefsSave();render();toast('أحسنت، سُجّلت مراجعة هذا الأسبوع ✓')},
 wk_day:()=>{const w=wkCfg();openSheet(`<div class="hd"><h2>🗓 يوم المراجعة الأسبوعية</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><div class="spnote" style="margin-bottom:10px">يظهر التذكير في «الوارد» من صباح هذا اليوم، ويبقى حتى تضغط «أنهيتها».</div><div class="row" style="gap:8px;flex-wrap:wrap">${WK_D.map((n,k)=>`<span class="chip ${w.d===k?'on':''}" data-act="wk_set" data-d="${k}">${n}</span>`).join('')}</div></div>`)},
 wk_set:d=>{wkCfg().d=Number(d.d);prefsSave();closeSheet();render();toast('يوم المراجعة: '+WK_D[Number(d.d)])}});
(()=>{if(location.hash!=='#week')return;history.replaceState(null,'',location.pathname+location.search);let n=0;const t=setInterval(()=>{n++;if(S.items.length||n>30){clearInterval(t);sheetWeek()}},300)})();
(()=>{if(location.hash!=='#inbox')return;history.replaceState(null,'',location.pathname+location.search);let n=0;const t=setInterval(()=>{n++;if(S.items.length||n>30){clearInterval(t);goInbox('a')}},300)})();
Object.assign(A,{ttl_run:()=>ttlRun(),ttl_stop:()=>{ttlStop=true;toast('يتوقف بعد الدفعات الجارية')}});
Object.assign(A,{kn_run:()=>knRun(),kn_stop:()=>{knStop=true;toast('يتوقف بعد الدفعات الجارية')},
 kn_okhi:()=>{let n=0;S.items.forEach(i=>(i.sources||[]).forEach(s=>{if(s.via==='kn'&&s.conf==='high'&&s.status==='suggested'){s.status='verified';s.vat=Date.now();n++}}));save();setRefresh('learn');toast('اعتُمد '+n+' مصدراً ✓')}});
// ===== البحث الخارجي عن المصادر (Perplexity / Gemini) =====
const EXT_N=100,EXT_CH=350;
const EXT_PROMPT=`أنت باحث توثيق دقيق. أمامك مجموعة فوائد، لكل فائدة رمز بين قوسين مثل [B01-001] ثم نصها (وقد يكون مقتطعاً من أوله).
المطلوب: ابحث لكل فائدة عن مصدرها الأصلي: القائل أو المؤلف، والكتاب أو المقال الذي وردت فيه، ورابط يثبت ذلك.
القواعد:
1. لا تخمّن ولا تخترع كتاباً أو رابطاً أو رقم صفحة. إن لم تجد مصدراً موثوقاً فاكتب «لم يُعثر» في عمود القائل واترك بقية الأعمدة فارغة.
2. الآية: اكتب اسم السورة ورقم الآية في عمود الكتاب. الحديث: اكتب كتاب الحديث ورقمه ودرجته إن وُجدت.
3. الشعر: اكتب الشاعر، والديوان أو القصيدة إن عُرفت.
4. انسخ الرمز كما هو حرفياً دون تغيير.
5. أخرج جدولاً واحداً فيه سطر لكل رمز، بهذه الأعمدة فقط وبهذا الترتيب:
| الرمز | القائل أو المؤلف | الكتاب أو المقال | الرابط | الثقة |
والثقة إحدى ثلاث: عالية، متوسطة، ضعيفة.
6. لا تكتب شيئاً قبل الجدول ولا بعده. إن طال الجواب فتوقّف عند آخر سطر كامل، وسأكتب لك «أكمل» فتكمل من الرمز التالي.`;
const extCands=()=>S.items.filter(i=>SRC_NEED(i)&&!(i.sources||[]).length&&i.src_state!=='notfound');
const extCode=(b,k)=>'B'+String(b+1).padStart(2,'0')+'-'+String(k+1).padStart(3,'0');
function extBuild(){const L=extCands(),B=[];for(let k=0;k<L.length;k+=EXT_N)B.push(L.slice(k,k+EXT_N).map(i=>i.id));PREFS.extB={at:Date.now(),b:B,done:[]};prefsSave();return PREFS.extB}
function extText(b){const ids=PREFS.extB.b[b];let t=EXT_PROMPT+`\n\n=== الفوائد: الدفعة ${b+1} من ${PREFS.extB.b.length} (${ids.length} فائدة) ===\n`;
 ids.forEach((id,k)=>{const i=S.items.find(x=>x.id===id);if(!i)return;const body=bodyNoTitle(i).replace(/\s+/g,' ').trim().slice(0,EXT_CH);
  const tt=String(i.title||'').replace(/\s+/g,' ').trim();t+=`\n[${extCode(b,k)}] ${tt&&!body.startsWith(tt.slice(0,20))?'العنوان: '+String(i.title).replace(/\s+/g,' ').slice(0,120)+' — ':''}${body}\n`});return t}
function sheetExt(msg){const E=PREFS.extB,n=extCands().length;
 openSheet(`<div class="hd"><h2>🌐 المصادر عبر Perplexity</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${msg?`<div style="margin-bottom:12px">${msg}</div>`:''}<p class="muted" style="margin:0 0 10px;line-height:1.9">١. انسخ دفعة أو نزّلها ملفاً.<br>٢. الصقها في Perplexity (فيها التعليمات جاهزة) أو أرفق الملف واكتب: نفّذ التعليمات في الملف.<br>٣. انسخ الجدول الذي يرجع والصقه في الأسفل، ثم «استيراد». تُضاف المصادر بعلامة «مقترح» حتى تعتمدها.</p>
 ${E&&E.b.length?`<div class="srt">${E.b.map((ids,b)=>`<div class="srow"><div class="stx"><b>الدفعة ${b+1} من ${E.b.length}</b><small>${ids.length} فائدة${(E.done||[]).includes(b)?' · ✓ استوردت نتائجها':''}</small></div><button class="btn s" data-act="ext_cp" data-b="${b}">نسخ</button><button class="btn s" data-act="ext_dl" data-b="${b}">ملف</button></div>`).join('')}</div>`:''}
 <button class="btn g w" style="width:100%;margin-top:10px" data-act="ext_new">${E?'إعادة تقسيم الدفعات':'تقسيم الفوائد إلى دفعات'} (${n} فائدة بلا مصدر)</button>
 <label class="l" style="margin-top:16px;display:block">جدول النتائج من Perplexity</label>
 <textarea id="ext_in" class="f" rows="6" dir="rtl" style="width:100%" placeholder="| الرمز | القائل أو المؤلف | الكتاب أو المقال | الرابط | الثقة |"></textarea>
 <div class="row" style="margin-top:8px;gap:8px"><button class="btn s" data-act="ext_imp">استيراد النتائج</button><label class="btn s">رفع ملف النتائج<input type="file" id="ext_file" accept=".txt,.csv,.tsv,.md,text/*" hidden></label></div>
 <div id="ext_res"></div>`)}
function extImport(txt){const E=PREFS.extB;if(!E)return null;
 const NF=/لم\s*ي[ُ]?عثر|غير معروف|لا يوجد|غير موجود|not found|unknown|^n\/?a$/i,CODE=/B\s*0*(\d{1,2})\s*[-–—_]\s*0*(\d{1,3})/i;
 const clean=s=>String(s||'').replace(/\*\*|`/g,'').replace(/^[-—–\s]+$/,'').replace(/\[(\d+)\]/g,'').trim();
 let add=0,nf=0,miss=0,hi=0;const seen=new Set(),bs=new Set();
 String(txt||'').split(/\r?\n/).forEach(line=>{const m=line.match(CODE);if(!m||/^\s*\|?\s*[-:|\s]+$/.test(line))return;
  const b=+m[1]-1,k=+m[2]-1,id=E.b[b]&&E.b[b][k];if(!id){miss++;return}
  const key=b+'-'+k;if(seen.has(key))return;seen.add(key);bs.add(b);const i=S.items.find(x=>x.id===id);if(!i){miss++;return}
  let c=(line.includes('|')?line.split('|'):line.split('\t')).map(x=>x.trim());const ci=c.findIndex(x=>CODE.test(x));c=c.slice(ci+1);
  const au=clean(c[0]),wk=clean(c[1]),url=((c[2]||'')+' '+(c[1]||'')).match(/https?:\/\/[^\s)\]|>]+/),cf=c[3]||'';
  const a2=NF.test(au)?'':au,w2=NF.test(wk)?'':wk,u=url?url[0]:'';
  if(!a2&&!w2&&!u){if(!(i.sources||[]).length){i.src_state='notfound';i.src_note='لم يجده البحث الخارجي'}nf++;return}
  const conf=/عال|high/i.test(cf)?'high':/متوسط|medium/i.test(cf)?'medium':'low';
  if((i.sources||[]).some(s=>s.via==='ext'&&s.work===w2&&s.author===a2&&s.url===u))return;
  if(conf==='high')hi++;
  i.sources=(i.sources||[]).concat([{id:uid(),at:Date.now(),kind:w2?'book':'web',title:w2.replace(/https?:\/\/\S+/,'').trim()||a2||hostOf(u),author:a2,work:w2.replace(/https?:\/\/\S+/,'').trim(),url:u,note:'بحث خارجي',conf,origin:'ai',via:'ext',status:'suggested'}]);
  i.src_state='searched';add++});
 let lost=0;bs.forEach(b=>{E.b[b].forEach((id,k)=>{if(!seen.has(b+'-'+k))lost++})});
 E.done=[...new Set([...(E.done||[]),...bs])];prefsSave();save();
 return {add,nf,miss,hi,lost,rows:seen.size,bs:[...bs].map(b=>b+1)}}
function extShow(r){if(!r){toast('قسّم الفوائد إلى دفعات أولاً');return}
 const hiN=S.items.reduce((n,i)=>n+(i.sources||[]).filter(s=>s.via==='ext'&&s.conf==='high'&&s.status==='suggested').length,0);
 sheetExt(`<div class="card" style="padding:12px 16px;line-height:1.9"><b>نتيجة الاستيراد${r.bs.length?' — الدفعة '+r.bs.join('، '):''}</b><br>
 أُضيف مصدر مقترح لـ <b>${r.add}</b> فائدة (عالية الثقة: ${r.hi})<br>لم يُعثر على مصدر: ${r.nf}${r.lost?`<br>لم ترد في الجدول: ${r.lost} — اكتب لـ Perplexity «أكمل» أو أعد إرسال الدفعة`:''}${r.miss?`<br>رموز لم تُطابق: ${r.miss}`:''}</div>
 ${hiN?`<button class="btn s w" style="width:100%;margin-top:8px" data-act="ext_okhi">اعتماد كل المصادر عالية الثقة (${hiN})</button>`:''}`)}
Object.assign(A,{
 ext_open:()=>sheetExt(),
 ext_new:()=>{if(PREFS.extB&&!confirm('إعادة التقسيم تلغي ترقيم الدفعات الحالية، فلا تُستورد بعدها نتائج الدفعات القديمة. متابعة؟'))return;const E=extBuild();toast('قُسّمت إلى '+E.b.length+' دفعة');sheetExt()},
 ext_cp:d=>copyText(extText(+d.b)),
 ext_dl:async d=>{const b=+d.b,name=`مصادر - الدفعة ${b+1}.txt`,blob=new Blob([extText(b)],{type:'text/plain'});
  try{const f=new File([blob],name,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}download(name,blob)},
 ext_imp:()=>{const t=$('#ext_in').value;if(!t.trim()){toast('الصق الجدول أولاً');return}extShow(extImport(t))},
 ext_okhi:()=>{let n=0;S.items.forEach(i=>(i.sources||[]).forEach(s=>{if(s.via==='ext'&&s.conf==='high'&&s.status==='suggested'){s.status='verified';s.vat=Date.now();n++}}));save();toast('اعتُمد '+n+' مصدراً ✓');sheetExt()}
});
document.addEventListener('change',async e=>{if(e.target.id==='ext_file'&&e.target.files[0]){const t=await e.target.files[0].text();extShow(extImport(t))}});
// ===================== المرحلة الثانية (1.66) =====================
// ---------- 1) الالتقاط من كتاب بالكاميرا ----------
let CAM={how:'full'};
const CAM_HOW=[['full','تفريغ كامل','ينقل نص الصفحة كله، ومعه الحواشي إن وُجدت.'],['marked','المظلَّل تلقائياً','يستخرج ما ظللته أو وضعت تحته خطاً فقط.'],['crop','تحديد بإصبعي','ارسم بإصبعك مستطيلاً حول الفقرة التي تريدها.']];
function sheetCam(){const h=CAM.how||'full';CAM={how:h};
 openSheet(`<div class="hd"><h2>📷 التقاط من كتاب</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="scroll" style="margin-bottom:6px">${CAM_HOW.map(([k,n])=>`<span class="chip ${h===k?'on':''}" data-act="cam_how" data-k="${k}">${n}</span>`).join('')}</div>
 <p class="muted" style="margin:0 0 10px">${CAM_HOW.find(x=>x[0]===h)[2]}</p>
 <div class="two"><label class="btn s" style="text-align:center">📷 تصوير الصفحة<input type="file" id="cam_shot" accept="image/*" capture="environment" hidden></label><label class="btn s" style="text-align:center">🖼 من الصور<input type="file" id="cam_pick" accept="image/*" hidden></label></div>
 <div id="cam_stage" style="margin-top:12px"></div>`)}
function camDraw(){const c=$('#cam_cv');if(!c||!CAM.bmp)return;const x=c.getContext('2d');x.drawImage(CAM.bmp,0,0,c.width,c.height);
 if(CAM.how==='crop'&&CAM.r){const r=CAM.r;x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,c.width,c.height);x.drawImage(CAM.bmp,r.x/CAM.k,r.y/CAM.k,r.w/CAM.k,r.h/CAM.k,r.x,r.y,r.w,r.h);x.strokeStyle='#38BDF8';x.lineWidth=3;x.strokeRect(r.x,r.y,r.w,r.h)}}
async function camLoad(f){if(!f)return;try{const b=await createImageBitmap(f);CAM.bmp=b;CAM.r=null;
 const st=$('#cam_stage');const W=Math.min(st.clientWidth||340,1000);CAM.k=W/b.width;
 st.innerHTML=`<canvas id="cam_cv" width="${W}" height="${Math.round(b.height*CAM.k)}" style="width:100%;border-radius:14px;touch-action:${CAM.how==='crop'?'none':'auto'}"></canvas>
 ${CAM.how==='crop'?'<p class="muted" style="margin:6px 0">اسحب إصبعك على الفقرة لرسم المستطيل، ويمكنك إعادة الرسم.</p>':''}
 <button class="btn ai w" style="width:100%;margin-top:10px" data-act="cam_go">${ic('spark')} استخرج النص</button>`;camDraw();
 if(CAM.how==='crop'){const c=$('#cam_cv');let s=null;const pt=e=>{const R=c.getBoundingClientRect();return {x:(e.clientX-R.left)*c.width/R.width,y:(e.clientY-R.top)*c.height/R.height}};
  c.addEventListener('pointerdown',e=>{s=pt(e);c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!s)return;const p=pt(e);CAM.r={x:Math.min(s.x,p.x),y:Math.min(s.y,p.y),w:Math.abs(p.x-s.x),h:Math.abs(p.y-s.y)};camDraw()});
  c.addEventListener('pointerup',()=>{s=null;if(CAM.r&&(CAM.r.w<12||CAM.r.h<12))CAM.r=null;camDraw()})}
 }catch(e){toast('تعذّرت قراءة الصورة')}}
function camShot(){const b=CAM.bmp;let sx=0,sy=0,sw=b.width,sh=b.height;
 if(CAM.how==='crop'&&CAM.r){sx=CAM.r.x/CAM.k;sy=CAM.r.y/CAM.k;sw=CAM.r.w/CAM.k;sh=CAM.r.h/CAM.k}
 const k=Math.min(CAM.how==='crop'?2.5:1,1800/Math.max(sw,sh));const c=document.createElement('canvas');c.width=Math.round(sw*k);c.height=Math.round(sh*k);
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,sx,sy,sw,sh,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)}
async function camGo(el){if(!CAM.bmp)return;if(CAM.how==='crop'&&!CAM.r){toast('ارسم المستطيل حول الفقرة أولاً');return}
 el.disabled=true;el.textContent='يقرأ الصفحة…';
 try{const o=parseJSON(await ai('ocr',{img:camShot(),how:CAM.how,mt:'image/jpeg'}))||{};
  if(CAM.how==='marked'&&(!o.text||o.marked===false)){el.disabled=false;el.innerHTML=ic('spark')+' استخرج النص';toast('لم أجد تظليلاً — جرّب «تفريغ كامل» أو «تحديد بإصبعي»');return}
  if(!String(o.text||'').trim()){throw new Error('لم يُقرأ نص')}
  camResult(o)}catch(e){el.disabled=false;el.innerHTML=ic('spark')+' استخرج النص';toast('تعذّر التفريغ: '+e.message)}}
function recentBooks(){const seen=new Set(),out=[];S.items.slice().sort((a,b)=>b.created-a.created).forEach(i=>{const r=i.ref||{};const t=(r.title||'').trim();if(i.type==='كتاب'&&t&&!seen.has(t)&&out.length<10){seen.add(t);out.push({t,a:r.author||'',i})}});return out}
function camResult(o){CAM.res=o;CAM.book=null;const B=recentBooks();
 openSheet(`<div class="hd"><h2>📷 النص المستخرج</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 6px">راجع النص وصحّح ما يلزم، ثم اختر الكتاب.${/\[؟\]/.test(o.text)?' الكلمات غير المقروءة معلّمة بـ [؟].':''}</p>
 <textarea id="cam_text" class="f" rows="9" style="width:100%">${esc(o.text)}</textarea>
 <div class="two"><div><label class="l">الصفحة</label><input id="cam_page" class="f" value="${esc(o.page||'')}" inputmode="numeric"></div><div><label class="l">الجزء</label><input id="cam_vol" class="f" value=""></div></div>
 <label class="l">الكتاب</label>${o.header?`<p class="muted" style="margin:0 0 6px">ظهر في رأس الصفحة: «${esc(o.header)}»</p>`:''}
 <div class="scroll" id="cam_books">${B.map((b,k)=>`<span class="chip" data-act="cam_book" data-k="${k}">📘 ${esc(b.t.slice(0,40))}</span>`).join('')}<span class="chip" data-act="cam_book" data-k="-1">✍️ كتاب آخر</span></div>
 <div id="cam_other" ${B.length?'hidden':''}><div class="two"><div><label class="l">عنوان الكتاب</label><input id="cam_bt" class="f" value="${esc(B.length?'':o.header||'')}"></div><div><label class="l">المؤلف</label><input id="cam_ba" class="f"></div></div></div>
 <button class="btn s w" style="width:100%;margin-top:12px" data-act="cam_use">افتح كفائدة جديدة ‹</button>`);CAM.B=B}
function camUse(){const t=$('#cam_text').value.trim();if(!t){toast('النص فارغ');return}
 const page=$('#cam_page').value.trim(),vol=$('#cam_vol').value.trim();let ref={},field,nb;
 if(CAM.book){const r=CAM.book.i.ref||{};['author','title','editor','edition','publisher','place','year'].forEach(k=>{if(r[k])ref[k]=r[k]});field=CAM.book.i.field;nb=CAM.book.i.notebook}
 else{const bt=($('#cam_bt')||{}).value||'',ba=($('#cam_ba')||{}).value||'';if(bt.trim())ref.title=bt.trim();if(ba.trim())ref.author=ba.trim()}
 if(page)ref.page=page;if(vol)ref.vol=vol;
 const pre={text:t,type:'كتاب',degree:'نص منقول',ref,stage:'raw'};if(field){pre.field=field;pre.notebook=nb||''}
 sheetCapture(null,pre);setTimeout(()=>{try{if(refHas(ref))refSync()}catch(e){}},60)}
Object.assign(A,{cam_open:()=>sheetCam(),cam_how:d=>{CAM.how=d.k;sheetCam()},cam_go:(d,el)=>camGo(el),cam_use:()=>camUse(),
 cam_book:d=>{const k=+d.k;document.querySelectorAll('#cam_books .chip').forEach(c=>c.classList.toggle('on',c.dataset.k===d.k));CAM.book=k>=0?CAM.B[k]:null;$('#cam_other').hidden=k>=0}});
document.addEventListener('change',e=>{if(e.target.id==='cam_shot'||e.target.id==='cam_pick')camLoad(e.target.files[0])});

// ---------- 2) مسار الفائدة ----------
const STAGES=[['raw','خام','⚪'],['edited','محررة','✏️'],['verified','موثّقة','📚'],['ready','جاهزة للنشر','🚀']];
const stageOf=i=>i.stage||((i.sources||[]).some(s=>s.status==='verified'&&s.origin!=='me')?'verified':'raw');
const stageName=k=>(STAGES.find(s=>s[0]===k)||STAGES[0]);
function stageRow(i){const cur=stageOf(i);return `<div class="card" style="padding:10px 14px"><div style="font-size:13px;color:var(--muted);margin-bottom:6px">مرحلة الفائدة${i.stage?'':' · مقترحة تلقائياً'}</div><div class="scroll" style="margin:0">${STAGES.map(([k,n,e])=>`<span class="chip ${cur===k?'on':''}" data-act="stg" data-id="${i.id}" data-s="${k}">${e} ${n}</span>`).join('')}</div></div>`}
Object.assign(A,{stg:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.stage=d.s;save();sheetItem(d.id)},stf:d=>{S.stF=d.s||'';render()}});
function stageFilterRow(){const c={};S.items.forEach(i=>{const s=stageOf(i);c[s]=(c[s]||0)+1});
 return `<div class="scroll nbs"><span class="chip ${!S.stF?'on':''}" data-act="stf" data-s="">كل المراحل</span>${STAGES.map(([k,n,e])=>`<span class="chip ${S.stF===k?'on':''}" data-act="stf" data-s="${k}">${e} ${n} (${c[k]||0})</span>`).join('')}</div>`}

// ---------- 3) الإضافة من زر المشاركة (اختصار iOS) ----------
let SH_ON=null;
async function shareProbe(){if(SH_ON!==null||!cloud||!user)return;try{const {data}=await sb.rpc('inbox_token_on');SH_ON=!!data;setRefresh('svc')}catch(e){SH_ON=false}}
function shareCard(){shareProbe();return `<div class="card"><b>📲 الإضافة من زر المشاركة</b>
 <div style="color:var(--muted);font-size:14px;line-height:1.8;margin:4px 0 10px">من أي تطبيق: مشاركة ← «إلى معين المعرفة»، فتصل الفائدة إلى «صندوق الأفكار ← للفرز» ولو كان التطبيق مغلقاً.</div>
 <div class="kv"><span>رمز المشاركة</span><span>${SH_ON?'مُفعّل ✓':SH_ON===false?'غير مُنشأ':'…'}</span></div>
 <button class="btn ${SH_ON?'g':'s'} w" style="width:100%;margin-top:8px" data-act="sh_new">${SH_ON?'إنشاء رمز جديد (يُبطل القديم)':'إنشاء رمز المشاركة وخطوات الاختصار'}</button>
 ${SH_ON?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="sh_help">خطوات إنشاء الاختصار</button>`:''}</div>`}
function shareHelp(tok){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/inbox_add';
 openSheet(`<div class="hd"><h2>📲 اختصار «إلى معين المعرفة»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${tok?`<div class="card" style="padding:12px 16px"><b>رمزك السري</b><div class="muted" style="margin:4px 0 8px">يظهر الآن مرة واحدة فقط. انسخه وضعه في الاختصار، ولا ترسله لأحد ولا في أي محادثة.</div><code style="direction:ltr;display:block;word-break:break-all;font-size:13px">${esc(tok)}</code><button class="btn s w" style="width:100%;margin-top:8px" data-act="sh_cp" data-v="${esc(tok)}">نسخ الرمز</button></div>`:''}
 <div class="card" style="padding:12px 16px;line-height:2">
 <b>١.</b> افتح تطبيق «الاختصارات» ← اضغط «+» ← سمِّ الاختصار «إلى معين المعرفة».<br>
 <b>٢.</b> اضغط ⓘ (تفاصيل الاختصار) ← فعّل «إظهار في ورقة المشاركة»، واختر الأنواع: النص، وعناوين URL، وصفحات Safari.<br>
 <b>٣.</b> أضف إجراء «الحصول على محتويات عنوان URL» وضع فيه العنوان:<br><code style="direction:ltr;display:block;word-break:break-all;font-size:12px">${esc(url)}</code><button class="btn g" style="margin:4px 0" data-act="sh_cp" data-v="${esc(url)}">نسخ العنوان</button><br>
 ثم اضغط «إظهار المزيد»: الطريقة <b>POST</b>.<br>
 الرؤوس (Headers): أضف <code>apikey</code> وقيمته المفتاح العام <button class="btn g" style="margin:4px 0" data-act="sh_cp" data-v="${esc(CFG.SUPABASE_ANON_KEY)}">نسخ المفتاح العام</button>، وأضف <code>Content-Type</code> وقيمته <code>application/json</code>.<br>
 نص الطلب (Request Body): اختر JSON، وأضف حقلين نصيين: <code>p_token</code> وقيمته رمزك السري، و<code>p_text</code> وقيمته المتغير «مدخل الاختصار».<br>
 <b>٤.</b> أضف إجراء «إظهار الإشعار» واكتب فيه: أُضيفت إلى معين المعرفة ✓<br>
 <b>٥.</b> جرّبه: افتح مقالاً في Safari ← مشاركة ← «إلى معين المعرفة». ستجد الفائدة في «صندوق الأفكار ← للفرز» عند فتح التطبيق.</div>
 <p class="muted">المفتاح العام ليس سرياً، فهو في كل نسخة من التطبيق. السري هو رمزك وحده، وإن تسرّب فأنشئ رمزاً جديداً فيبطل القديم.</p>`)}
Object.assign(A,{
 sh_new:async()=>{if(SH_ON&&!confirm('الرمز الجديد يُبطل القديم، فيتوقف الاختصار الحالي حتى تضع فيه الرمز الجديد. متابعة؟'))return;
  try{const b=crypto.getRandomValues(new Uint8Array(24));const tok=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
   const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');
   const {error}=await sb.rpc('inbox_token_set',{p_hash:h});if(error)throw error;SH_ON=true;shareHelp(tok)}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}},
 sh_help:()=>shareHelp(''),sh_cp:d=>copyText(d.v)});

// ---------- 4) اسأل مكتبتك والبحث بالمعنى ----------
let EMB=null,EMB_ON=null,EMV=new Map(),embBusy=false;
async function embProbe(){if(EMB_ON!==null)return EMB_ON;try{const r=await fetch('/api/embed');const j=await r.json();EMB_ON=!!(j&&j.configured)}catch(e){EMB_ON=false}return EMB_ON}
async function embLoad(){if(EMB)return EMB;try{EMB=await IDBK.get('emb')}catch(e){}if(!EMB||!EMB.d)EMB={d:{}};return EMB}
const hstr=s=>{let h=0;for(let k=0;k<s.length;k++)h=(h*31+s.charCodeAt(k))|0;return (h>>>0).toString(36)+':'+s.length};
const embText=i=>((i.title?i.title+'\n':'')+bodyNoTitle(i)).replace(/\s+/g,' ').slice(0,3000);
const askPool=()=>S.items.filter(i=>!isVault(i)&&String(i.text||'').trim().length>8);
const b2i=b=>{const s=atob(b),a=new Int8Array(s.length);for(let k=0;k<s.length;k++)a[k]=(s.charCodeAt(k)<<24)>>24;return a};
function vecOf(id){if(EMV.has(id))return EMV.get(id);const e=EMB&&EMB.d[id];if(!e)return null;const v=b2i(e.v);let n=0;for(let k=0;k<v.length;k++)n+=v[k]*v[k];const o={v,n:Math.sqrt(n)||1};EMV.set(id,o);return o}
async function embCall(texts,type){for(let a=0;;a++){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const r=await fetch('/api/embed',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({texts,type})});const j=await r.json().catch(()=>({}));
 if(r.ok)return j.v;const m=String(j.error||r.status);if(a<6&&/rate|limit|429|too many|timeout|502|503/i.test(m+' '+r.status)){await new Promise(z=>setTimeout(z,Math.min(60000,5000*2**a)));continue}throw new Error(m)}}
const embMissing=()=>askPool().filter(i=>{const e=EMB&&EMB.d[i.id];return !e||e.h!==hstr(embText(i))});
async function embBuild(onp){if(embBusy)return;embBusy=true;await embLoad();const L=embMissing();let done=0,fail='';const B=[];for(let k=0;k<L.length;k+=24)B.push(L.slice(k,k+24));let bi=0;
 await Promise.all([0,1].map(async()=>{while(bi<B.length&&!fail){const G=B[bi++];try{const v=await embCall(G.map(embText),'document');G.forEach((i,k)=>{EMB.d[i.id]={h:hstr(embText(i)),v:v[k]};EMV.delete(i.id)})}catch(e){fail=e.message}done+=G.length;if(onp)onp(done,L.length);if(bi%6===0)try{await IDBK.set('emb',EMB)}catch(e){}}}));
 try{await IDBK.set('emb',EMB)}catch(e){}embBusy=false;if(fail)throw new Error(fail);return L.length}
function kwRank(q,P){const T=toks(q);if(!T.length)return [];const docs=P.map(i=>norm([i.title,i.text,i.topic,i.tags,i.author,i.notebook].join(' ')));
 const df=T.map(t=>docs.reduce((n,d)=>n+(d.includes(t)?1:0),0));const N=P.length;
 return P.map((i,k)=>{let s=0;T.forEach((t,j)=>{if(!df[j])return;const d=docs[k];let tf=0,p=d.indexOf(t);while(p>=0&&tf<4){tf++;p=d.indexOf(t,p+t.length)}if(tf)s+=Math.log(1+N/df[j])*(1+Math.log(tf))});return {i,s:s/Math.sqrt(1+docs[k].length/1500)}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.i)}
async function semRank(q,P){const qv=b2i((await embCall([q],'query'))[0]);let qn=0;for(let k=0;k<qv.length;k++)qn+=qv[k]*qv[k];qn=Math.sqrt(qn)||1;
 return P.map(i=>{const o=vecOf(i.id);if(!o)return null;let d=0;for(let k=0;k<qv.length;k++)d+=qv[k]*o.v[k];return {i,s:d/(qn*o.n)}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,60).map(x=>x.i)}
async function retrieve(q,n){const P=askPool();const kw=kwRank(q,P).slice(0,60);let sem=[];
 if(await embProbe()){await embLoad();const miss=embMissing();if(miss.length&&miss.length<=60)try{await embBuild()}catch(e){}
  if(Object.keys(EMB.d).length>P.length*0.5)try{sem=await semRank(q,P)}catch(e){console.warn('sem',e)}}
 if(!sem.length)return {L:kw.slice(0,n),mode:'kw'};const sc=new Map();[sem,kw].forEach((R,w)=>R.forEach((i,r)=>sc.set(i,(sc.get(i)||0)+(w?0.7:1)/(50+r))));
 return {L:[...sc.entries()].sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]),mode:'sem'}}
function askMeta(){if(EMB_ON===null){embProbe().then(()=>{const m=$('#ask_meta');if(m)m.innerHTML=askMeta()});return '…'}
 if(!EMB_ON)return 'البحث الآن بالكلمات (يتجاهل الهمزات والتشكيل). أضف مفتاح Voyage في Vercel للبحث بالمعنى.';
 const P=askPool().length,miss=EMB?embMissing().length:P;
 return miss>60?`فهرس المعنى: ${P-miss} من ${P}${embBusy?' — يُبنى تلقائياً في الخلفية…':''}. <a data-act="emb_build" style="cursor:pointer;color:var(--primary)">${embBusy?'':'ابنِ الفهرس الآن'}</a> (مجاني ضمن حصة Voyage، ويُحفظ في هذا الجهاز)`:`البحث بالمعنى مُفعّل ✓ (${P-miss} فائدة مفهرسة)`}
function sheetAsk(){embLoad().then(()=>{const m=$('#ask_meta');if(m)m.innerHTML=askMeta()});
 openSheet(`<div class="hd"><h2>💬 اسأل مكتبتك</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <textarea id="ask_q" class="f" rows="3" style="width:100%" placeholder="مثال: ما الذي جمعته عن العناد عند الأطفال؟">${esc(S.askQ||'')}</textarea>
 <div class="two" style="margin-top:8px">${S.aiOn?`<button class="btn ai" data-act="ask_go">${ic('spark')} أجبني من فوائدي</button>`:''}<button class="btn s" data-act="ask_find">🔎 اعرض الفوائد فقط</button></div>
 <div id="ask_meta" class="muted" style="margin:8px 0;font-size:13px">${askMeta()}</div>
 <div id="ask_out">${S.askOut||''}</div>`)}
function askCards(L){return L.map(i=>itemCard(i)).join('')}
async function embAuto(){try{if(!cloud||!user||embBusy||document.hidden)return;if(!(await embProbe()))return;await embLoad();const n=embMissing().length;if(!n)return;
 const big=n>60;const k=await embBuild();if(big&&k)toast('اكتمل فهرس البحث بالمعنى ✓ ('+k+' فائدة)')}catch(e){console.warn('embAuto',e)}}
Object.assign(A,{ask_open:()=>sheetAsk(),
 ask_find:async()=>{const q=$('#ask_q').value.trim();if(!q){toast('اكتب سؤالك');return}S.askQ=q;const o=$('#ask_out');o.innerHTML='<p class="muted">يبحث…</p>';
  try{const r=await retrieve(q,25);S.askOut=r.L.length?`<div class="sec"><span>أقرب ${r.L.length} فائدة ${r.mode==='sem'?'بالمعنى':'بالكلمات'}</span></div>${askCards(r.L)}`:'<div class="empty">لم أجد فوائد قريبة.</div>';o.innerHTML=S.askOut}catch(e){o.innerHTML='';toast('تعذّر البحث: '+e.message)}},
 ask_go:async(d,el)=>{const q=$('#ask_q').value.trim();if(!q){toast('اكتب سؤالك');return}S.askQ=q;const o=$('#ask_out');el.disabled=true;o.innerHTML='<p class="muted">يبحث في فوائدك ثم يكتب الجواب…</p>';
  try{const r=await retrieve(q,16);if(!r.L.length){o.innerHTML='<div class="empty">لم أجد في مكتبتك فوائد قريبة من السؤال.</div>';el.disabled=false;return}
   const txt=await ai('ask',{q,items:r.L.map(i=>({h:i.title||'',t:bodyNoTitle(i).replace(/\s+/g,' ').slice(0,1200)}))});
   const used=new Set();const html=esc(txt).replace(/\[(\d{1,2})\]/g,(m,n)=>{const i=r.L[+n-1];if(!i)return m;used.add(i);return `<a class="cite" data-act="open" data-id="${i.id}" style="color:var(--primary);cursor:pointer;font-weight:700">[${n}]</a>`}).replace(/\n/g,'<br>');
   S.askOut=`<div class="card" style="padding:14px 16px;line-height:2">${html}</div><div class="sec"><span>الفوائد التي استند إليها (${used.size})</span></div>${askCards([...used])}<p class="muted" style="font-size:12px">البحث ${r.mode==='sem'?'بالمعنى':'بالكلمات'} · الأرقام بين المعقوفين تفتح الفائدة.</p>`;o.innerHTML=S.askOut}
  catch(e){o.innerHTML='';toast('تعذّر: '+e.message)}el.disabled=false},
 emb_build:async()=>{if(embBusy)return;const m=$('#ask_meta');try{const n=await embBuild((d,t)=>{const x=$('#ask_meta');if(x)x.textContent=`يبني فهرس المعنى… ${d} / ${t}`});toast('اكتمل فهرس المعنى ✓ ('+n+')')}catch(e){toast('توقف البناء: '+e.message)}const x=$('#ask_meta');if(x)x.innerHTML=askMeta()}});
// ===================== المرحلة الثالثة: التعلّم والتذكّر (1.68) =====================
// ---------- القائمة الجانبية والشريط القابل للتخصيص ----------
const PAGES={home:['home','الرئيسية'],lib:['lib','فوائدي'],map:['map','المكتبات'],studio:['spark','الاستوديو'],learn:['grad','التعلّم'],cal:['cal','التقويم'],review:['play','المراجعة'],inbox:['inbox','الوارد'],fin:['wallet','ماليّتي']};
const TABS_DEF=['home','lib','studio','learn'];
const tabsSel=()=>{const t=(PREFS.tabs||[]).filter(k=>PAGES[k]);return t.length===4?t:TABS_DEF};
const MENU=[
 ['المكتبة',[['nav','home','🏠','الرئيسية'],['nav','lib','📚','فوائدي'],['act','fav_open','⭐','المفضلة'],['nav','map','🗂','المكتبات'],['box','','💡','صندوق الأفكار'],['act','lab_open_list','🧪','مختبر الأفكار'],['fu','','🔔','أفكار للمتابعة']]],
 ['شؤوني',[['nav','fin','💰','ماليّتي']]],
 ['التعلّم',[['nav','learn','🎓','صفحة التعلّم'],['nav','review','🔁','مراجعة اليوم'],['ln','cards','🃏','البطاقات'],['ln','quiz','📝','الاختبار الذاتي'],['ln','case','⚖️','مختبر الحالات'],['ln','memo','📖','المحفوظات'],['ln','crs','🎓','دراستي'],['ln','mast','📈','خريطة الإتقان'],['ln','lsci','🧠','تعلّم كيف تتعلّم']]],
 ['المحتوى والنشر',[['st','cont','📣','المحتوى والنشر'],['act','pw_open','✍️','منشورات الأسبوع'],['act','st_open','📊','الإحصاءات']]],
 ['الإنتاج',[['nav','studio','✨','الاستوديو'],['st','exp','📄','التصدير']]],
 ['أدوات سريعة',[['act','ask_open','💬','اسأل مكتبتك'],['act','cam_open','📷','التقاط من كتاب'],['act','dup_open','🧹','تنظيم المكتبة']]]];
function drwInit(){if($('#drw'))return;const o=document.createElement('div');o.id='drwov';o.onclick=drwClose;const d=document.createElement('aside');d.id='drw';document.body.append(o,d)}
function drwOpen(){drwInit();const d=$('#drw');
 d.innerHTML=`<div class="drwhd"><b>معين المعرفة</b><button class="ib" data-act="drw_x" aria-label="إغلاق">${ic('x')}</button></div>
 ${(()=>{let n=0;try{n=ibxRows().reduce((s,r)=>s+(r.v||1),0)}catch(e){}return `<div class="drwq"><button class="drwqi ${S.tab==='inbox'?'on':''}" data-act="drw_go" data-k="nav" data-v="inbox"><span class="drwqe">📥${n?`<i>${n}</i>`:''}</span><b>الوارد</b></button><button class="drwqi ${S.tab==='cal'?'on':''}" data-act="drw_go" data-k="nav" data-v="cal"><span class="drwqe">📅</span><b>التقويم</b></button></div>`})()}
 ${(()=>{const op=drwOpenSet(),isOn=(k,v)=>(k==='act'&&v==='fav_open'&&S.favV&&S.tab==='lib')||(k==='nav'&&S.tab===v&&!(v==='lib'&&S.favV))||(k==='ln'&&S.tab==='learn'&&S.lnSec===v)||(k==='st'&&S.tab==='studio'&&S.stSec===v);
  return [...MENU,['الإعدادات',[['tabs','','🧭','تخصيص الشريط السفلي'],['set','','⚙️','الإعدادات']]]].map(([g,L])=>{const act=L.some(([k,v])=>isOn(k,v)),open=op.includes(g)||act;
   return `<div class="drwgw ${open?'open':''}"><button class="drwg drwgt" data-act="drw_grp" data-g="${esc(g)}" aria-expanded="${open}"><span>${g}</span><small>${L.length}</small><i class="drwch">${ic('chev')}</i></button><div class="drwgl">${L.map(([k,v,e,n])=>`<button class="drwi ${isOn(k,v)?'on':''}" data-act="drw_go" data-k="${k}" data-v="${v}"><span>${e}</span>${n}</button>`).join('')}</div></div>`}).join('')})()}`;
 requestAnimationFrame(()=>{$('#drw').classList.add('on');$('#drwov').classList.add('on')})}
function drwOpenSet(){try{const a=JSON.parse(localStorage.getItem('drwOpen')||'null');if(Array.isArray(a))return a}catch(e){}return ['المكتبة']}
Object.assign(A,{drw_grp:(d,el)=>{const g=d.g;let a=drwOpenSet();const w=el.closest('.drwgw');const open=!w.classList.contains('open');w.classList.toggle('open',open);el.setAttribute('aria-expanded',open);a=a.filter(x=>x!==g);if(open)a.push(g);try{localStorage.setItem('drwOpen',JSON.stringify(a))}catch(e){}}});
function drwClose(){const d=$('#drw');if(d){d.classList.remove('on');$('#drwov').classList.remove('on')}}
function sheetTabs(){const cur=tabsSel(),opts=v=>Object.entries(PAGES).map(([k,[i,n]])=>`<option value="${k}" ${v===k?'selected':''}>${n}</option>`).join('');
 openSheet(`<div class="hd"><h2>🧭 تخصيص الشريط السفلي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 10px">اختر أربع صفحات للوصول السريع. الزر «+» يبقى في المنتصف، وبقية الصفحات في القائمة ☰.</p>
 <div class="two">${[0,1].map(k=>`<div><label class="l">${k===0?'الأول (يمين)':'الثاني'}</label><select class="f tsel">${opts(cur[k])}</select></div>`).join('')}</div>
 <div style="text-align:center;margin:6px 0;color:var(--muted)">＋</div>
 <div class="two">${[2,3].map(k=>`<div><label class="l">${k===2?'الثالث':'الرابع (يسار)'}</label><select class="f tsel">${opts(cur[k])}</select></div>`).join('')}</div>
 <div class="two" style="margin-top:12px"><button class="btn s" data-act="tabs_save">حفظ</button><button class="btn g" data-act="tabs_def">الافتراضي</button></div>`)}
Object.assign(A,{menu:()=>drwOpen(),drw_x:()=>drwClose(),
 drw_go:d=>{drwClose();const k=d.k,v=d.v;
  if(k==='nav'){A.tab({t:v});return}
  if(k==='ln'){S.lnSec=v;A.tab({t:'learn'});return}
  if(k==='st'){S.stSec=v;A.tab({t:'studio'});return}
  if(k==='box'||k==='fu'){const y=window.scrollY;S.fieldF='صندوق الأفكار';S.nbF=k==='fu'?FU_NB:'';S.q='';A.tab({t:'lib'});S.from={t:'home',y};render();return}
  if(k==='act'){A[v]&&A[v]({});return}
  if(k==='tabs'){sheetTabs();return}
  if(k==='set'){sheetSettings('');return}},
 tabs_save:()=>{const v=[...document.querySelectorAll('.tsel')].map(s=>s.value);if(new Set(v).size<4){toast('اختر أربع صفحات مختلفة');return}PREFS.tabs=v;prefsSave();closeSheet();render();toast('حُفظ الشريط ✓')},
 tabs_def:()=>{PREFS.tabs=TABS_DEF.slice();prefsSave();closeSheet();render()}});

// ---------- أدوات مشتركة: النطاق والمقتطفات ----------
const LN_POOL=()=>S.items.filter(i=>!isVault(i)&&!isQuick(i)&&String(i.text||'').trim().length>20);
function crsItems(c){return LN_POOL().filter(i=>i.field===c.f&&(!c.nb||i.notebook===c.nb)&&(!c.tp||i.topic===c.tp||String(i.topic||'').startsWith(c.tp+' >')||String(i.topic||'').startsWith(c.tp+'>')))}
function scopeSel(id,val){const P=LN_POOL(),cnt={};P.forEach(i=>{const k=i.field+'|'+(i.notebook||'');cnt[k]=(cnt[k]||0)+1});
 const C=PREFS.courses||[];const sh=Object.entries(cnt).filter(([k,n])=>n>=3).sort((a,b)=>a[0].localeCompare(b[0],'ar'));
 return `<select id="${id}" class="f">${S.sel.size?`<option value="sel:" ${val==='sel:'?'selected':''}>🎯 المحدد في الاستوديو (${S.sel.size})</option>`:''}
 ${C.length?`<optgroup label="المقررات">${C.map(c=>`<option value="crs:${c.id}" ${val==='crs:'+c.id?'selected':''}>🎓 ${esc(c.name)} (${crsItems(c).length})</option>`).join('')}</optgroup>`:''}
 <optgroup label="الرفوف">${sh.map(([k,n])=>{const [f,nb]=k.split('|');return `<option value="sh:${esc(k)}" ${val==='sh:'+k?'selected':''}>${esc(f)} › ${esc(nb||'بلا رف')} (${n})</option>`}).join('')}</optgroup>
 <optgroup label="الموضوعات">${topics().slice(0,120).map(t=>`<option value="tp:${esc(t)}" ${val==='tp:'+t?'selected':''}>${esc(t)}</option>`).join('')}</optgroup></select>`}
function scopeItems(v){v=String(v||'');const P=LN_POOL();
 if(v.startsWith('sel:'))return [...S.sel].map(id=>S.items.find(i=>i.id===id)).filter(i=>i&&!isVault(i));
 if(v.startsWith('crs:')){const c=(PREFS.courses||[]).find(x=>x.id===v.slice(4));return c?crsItems(c):[]}
 if(v.startsWith('sh:')){const [f,nb]=v.slice(3).split('|');return P.filter(i=>i.field===f&&(i.notebook||'')===nb)}
 if(v.startsWith('tp:')){const t=v.slice(3);return P.filter(i=>i.topic===t||String(i.topic||'').startsWith(t+' >')||String(i.topic||'').startsWith(t+'>'))}
 return []}
function scopeLabel(v){v=String(v||'');if(v.startsWith('sel:'))return 'المحدد';if(v.startsWith('crs:')){const c=(PREFS.courses||[]).find(x=>x.id===v.slice(4));return c?c.name:'مقرر'}if(v.startsWith('sh:'))return v.slice(3).replace('|',' › ');return v.slice(3)}
const itxt=i=>((i.title?i.title+' — ':'')+bodyNoTitle(i)).replace(YTRE,'').replace(/\s+/g,' ').trim();
function excerpts(L,budget,each){L=L.slice();for(let k=L.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[L[k],L[j]]=[L[j],L[k]]}const out=[];let n=0;for(const i of L){const t=itxt(i).slice(0,each||900);if(n+t.length>budget)break;out.push({i,t});n+=t.length}return out}
const lnPrefsLog=(k,o,max)=>{PREFS[k]=[o].concat(PREFS[k]||[]).slice(0,max||60);prefsSave()};

// ---------- 2) البطاقات ----------
const CARD_INT=[0,1,3,7,14,30,60,120];
const allCards=()=>{const o=[];LN_POOL().forEach(i=>(i.qa||[]).forEach(c=>o.push({i,c})));return o};
const dueCards=()=>{const now=Date.now();return allCards().filter(x=>(x.c.due||0)<=now)};
function lnCards(){const A_=allCards(),D=dueCards();if(S.cs)return csView();
 return `<div class="card srsst"><div><b>${A_.length}</b><span>بطاقة</span></div><div><b>${D.length}</b><span>مستحقة الآن</span></div><div><b>${A_.filter(x=>(x.c.b||0)>=4).length}</b><span>متقنة</span></div></div>
 ${D.length?`<button class="btn w" style="width:100%" data-act="cs_start">${ic('play')} ابدأ مراجعة البطاقات (${Math.min(D.length,30)})</button>`:''}
 <div class="card"><b>✨ ولّد بطاقات من فوائدك</b><label class="l">النطاق</label>${scopeSel('cg_scope',S.cgScope)}
 <label class="l">الأنواع</label><div class="scroll" style="margin:0">${[['qa','سؤال وجواب'],['cloze','ملء الفراغ'],['explain','اشرح بكلماتك']].map(([k,n])=>`<label class="chip"><input type="checkbox" class="cgt" value="${k}" ${k!=='explain'?'checked':''}> ${n}</label>`).join('')}</div>
 <p class="muted" style="font-size:13px;margin:6px 0">يأخذ حتى 30 فائدة لم تُصنع لها بطاقات بعد، وكل فائدة تعطي بطاقة إلى ثلاث. الكلفة قرابة 3 إلى 6 سنتات للدفعة.</p>
 <button class="btn ai w" style="width:100%" data-act="cg_go">${ic('spark')} ولّد البطاقات</button><div id="cg_st" class="muted" style="margin-top:6px"></div></div>
 <div class="spnote">البطاقة تسألك فتسترجع الجواب من ذاكرتك قبل أن تراه، وهذا «الاسترجاع» من أقوى طرق التثبيت. ما تتقنه يتباعد ظهوره، وما تنساه يعود قريباً.</div>`}
async function cgGo(el){const sc=$('#cg_scope').value;S.cgScope=sc;const types=[...document.querySelectorAll('.cgt:checked')].map(x=>x.value);if(!types.length){toast('اختر نوعاً واحداً على الأقل');return}
 const L=scopeItems(sc).filter(i=>!(i.qa||[]).length).slice(0,30);if(!L.length){toast('كل فوائد هذا النطاق لها بطاقات');return}
 el.disabled=true;const st=$('#cg_st');let made=0,done=0;const B=[];for(let k=0;k<L.length;k+=6)B.push(L.slice(k,k+6));let bi=0;
 await Promise.all([0,1].map(async()=>{while(bi<B.length){const G=B[bi++];try{const o=parseJSON(await ai('cards',{types,items:G.map((i,k)=>({c:String(k+1),t:itxt(i)}))}))||{};
  (o.r||[]).forEach(r=>{const i=G[+r.c-1];if(!i)return;const cs=(r.cards||[]).filter(c=>c&&c.q&&c.a&&types.includes(c.t)).slice(0,3).map(c=>({id:uid(),t:c.t,q:String(c.q).slice(0,600),a:String(c.a).slice(0,1500),b:0,due:0}));if(cs.length){i.qa=(i.qa||[]).concat(cs);made+=cs.length}})}catch(e){console.warn('cards',e)}
  done+=G.length;if(st)st.textContent=`يولّد… ${done}/${L.length} فائدة · ${made} بطاقة`}}));
 save();el.disabled=false;toast('صُنعت '+made+' بطاقة ✓');render()}
function csView(){const s=S.cs;const x=s.q[s.k];if(!x){const r=s.r;S.cs=null;markStudyDay();return `<div class="empty">${ic('check').replace('class="i"','class="i" style="width:44px;height:44px;color:var(--ok)"')}<div style="margin-top:8px;font-size:18px;font-weight:600;color:var(--ink)">أنهيت الجلسة</div>أتقنت ${r.ok} · صعبة ${r.hard} · نسيتها ${r.again}<div style="margin-top:12px"><a data-act="ln_sec" data-p="cards" style="color:var(--primary);cursor:pointer">العودة إلى البطاقات</a></div></div>`}
 const c=x.c,i=x.i;const kind={qa:'سؤال',cloze:'أكمل الفراغ',explain:'اشرح بكلماتك'}[c.t]||'سؤال';
 return `<div class="rvtop"><span>${s.k+1} / ${s.q.length}</span><span class="rvx"><a data-act="cs_end">إنهاء</a></span></div>
 <div class="card rvc"><div class="rvbc">${kind} · <a data-act="open" data-id="${i.id}" style="cursor:pointer">${esc((i.title||autoTitle(i.text)).slice(0,60))}</a></div>
 <div class="rvq" style="font-size:22px;line-height:1.9">${esc(c.q)}</div>
 ${c.t==='explain'&&!s.show?`<textarea id="cs_ans" class="f" rows="4" style="width:100%;margin-top:10px" placeholder="اكتب شرحك هنا (اختياري)، ثم اكشف الجواب">${esc(s.ans||'')}</textarea>`:''}
 ${s.show?`<div class="rva" style="margin-top:12px;padding-top:12px;border-top:1px dashed rgba(127,127,127,.35);font-size:19px;line-height:1.9;white-space:pre-wrap">${esc(c.a)}</div>${s.ex?`<div class="card" style="margin-top:10px;padding:10px 14px;line-height:1.9">💡 ${esc(s.ex)}</div>`:''}${s.fb?`<div class="card" style="margin-top:10px;padding:10px 14px;line-height:1.9">📝 ${esc(s.fb)}</div>`:''}`:''}</div>
 ${s.show?`<div class="two" style="grid-template-columns:repeat(3,1fr)"><button class="btn g" data-act="cs_g" data-g="0">نسيت</button><button class="btn g" data-act="cs_g" data-g="1">صعبة</button><button class="btn s" data-act="cs_g" data-g="2">أتقنتها</button></div>
 <div class="row" style="justify-content:center;gap:14px;margin-top:8px;font-size:14px">${S.aiOn?`<a data-act="cs_ex" style="cursor:pointer;color:var(--primary)">💡 اشرح لي</a>`:''}${S.aiOn&&c.t==='explain'&&s.ans?`<a data-act="cs_fb" style="cursor:pointer;color:var(--primary)">📝 قيّم شرحي</a>`:''}<a data-act="cs_del" style="cursor:pointer;color:var(--muted)">🗑 حذف البطاقة</a></div>`
 :`<button class="btn w" style="width:100%" data-act="cs_show">اكشف الجواب</button>`}`}
Object.assign(A,{cg_go:(d,el)=>cgGo(el),
 cs_start:()=>{const D=dueCards();for(let k=D.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[D[k],D[j]]=[D[j],D[k]]}S.cs={q:D.slice(0,30),k:0,show:false,r:{ok:0,hard:0,again:0}};render();window.scrollTo(0,0)},
 cs_show:()=>{const t=$('#cs_ans');if(t)S.cs.ans=t.value;S.cs.show=true;render()},
 cs_end:()=>{S.cs.k=S.cs.q.length;render()},
 cs_g:d=>{const s=S.cs,x=s.q[s.k],c=x.c,g=+d.g;if(g===0){c.b=0;c.due=Date.now()+10*MIN;s.r.again++;s.q.push(x)}else if(g===1){c.b=Math.max(1,c.b||0);c.due=Date.now()+CARD_INT[c.b]*DAY;s.r.hard++}else{c.b=Math.min(CARD_INT.length-1,(c.b||0)+1);c.due=Date.now()+CARD_INT[c.b]*DAY;s.r.ok++}
  c.n=(c.n||0)+1;s.k++;s.show=false;s.ex='';s.fb='';s.ans='';save();render()},
 cs_ex:async()=>{const s=S.cs,x=s.q[s.k];try{s.ex='…';render();s.ex=await ai('explain',{q:x.c.q,a:x.c.a,src:itxt(x.i)});render()}catch(e){s.ex='';toast('تعذّر: '+e.message);render()}},
 cs_fb:async()=>{const s=S.cs,x=s.q[s.k];try{s.fb='…';render();const o=parseJSON(await ai('grade',{items:[{q:x.c.q,pts:[x.c.a],ans:s.ans}]}))||{};const r=(o.r||[])[0]||{};s.fb=`${r.s!=null?r.s+' / 10 — ':''}${r.fb||''}`;render()}catch(e){s.fb='';toast('تعذّر: '+e.message);render()}},
 cs_del:()=>{const s=S.cs,x=s.q[s.k];if(!confirm('حذف هذه البطاقة؟'))return;x.i.qa=(x.i.qa||[]).filter(c=>c.id!==x.c.id);s.q=s.q.filter(y=>y.c.id!==x.c.id);save();s.show=false;render()}});

// ---------- 3) الاختبار الذاتي ----------
const QZ_FMT={q10:['اختبار سريع',10,0],mid:['محاكاة المنتصف — 20 اختيار + 2 مقالي',20,2],fin:['محاكاة النهائي — 40 اختيار + 4 مقالي',40,4],ess:['مقالي فقط — 4 أسئلة',0,4]};
function lnQuiz(){const z=S.qz;
 if(z&&z.res)return qzResult();
 if(z&&z.mcq)return qzForm();
 const log=PREFS.quizLog||[];
 return `<div class="card"><b>📝 اختبار جديد</b><label class="l">النطاق</label>${scopeSel('qz_scope',S.qzScope)}
 <label class="l">النوع</label><select id="qz_fmt" class="f">${Object.entries(QZ_FMT).map(([k,[n]])=>`<option value="${k}" ${S.qzFmt===k?'selected':''}>${n}</option>`).join('')}</select>
 <p class="muted" style="font-size:13px;margin:6px 0">محاكاة المنتصف والنهائي بنظام جامعة العين. تُبنى الأسئلة من فوائد النطاق وحدها، ويُصحَّح المقالي بالذكاء. الكلفة قرابة 5 إلى 15 سنتاً بحسب الحجم.</p>
 <button class="btn ai w" style="width:100%" data-act="qz_new">${ic('spark')} أنشئ الاختبار</button><div id="qz_st" class="muted" style="margin-top:6px"></div></div>
 ${log.length?`<div class="sec"><span>اختباراتك السابقة</span></div><div class="card" style="padding:6px 16px">${log.slice(0,10).map(l=>`<div class="kv"><span>${esc(l.label)} · ${esc(QZ_FMT[l.fmt]?QZ_FMT[l.fmt][0].split(' — ')[0]:'')}<br><small style="color:var(--muted)">${new Date(l.at).toLocaleDateString('ar')}</small></span><span><b>${l.pct}%</b></span></div>`).join('')}</div>`:''}`}
async function qzNew(el){const sc=$('#qz_scope').value,fmt=$('#qz_fmt').value;S.qzScope=sc;S.qzFmt=fmt;const [,nm,ne]=QZ_FMT[fmt];
 const L=scopeItems(sc);if(L.length<3){toast('النطاق فيه فوائد قليلة جداً');return}
 el.disabled=true;const st=$('#qz_st');st.textContent='يبني الاختبار من فوائدك… قد يستغرق دقيقة';
 const X=excerpts(L,fmt==='fin'?42000:fmt==='mid'?30000:16000);const items=X.map(x=>({t:x.t}));
 try{const calls=[];let rest=nm;while(rest>0){const n=Math.min(20,rest);rest-=n;calls.push(ai('quiz',{nmcq:n,ness:0,scope:scopeLabel(sc),items}))}
  if(ne)calls.push(ai('quiz',{nmcq:0,ness:ne,scope:scopeLabel(sc),items}));
  const R=(await Promise.all(calls)).map(t=>parseJSON(t)||{});let mcq=[],essay=[];
  R.forEach(o=>{(o.mcq||[]).forEach(q=>{if(q&&q.q&&Array.isArray(q.o)&&q.o.length>=2&&q.a>=0&&q.a<q.o.length)mcq.push(q)});(o.essay||[]).forEach(q=>{if(q&&q.q)essay.push(q)})});
  mcq=mcq.slice(0,nm);essay=essay.slice(0,ne);if(!mcq.length&&!essay.length)throw new Error('لم تُبنَ أسئلة');
  const src=k=>{const x=X[(+k||1)-1];return x?x.i.id:null};mcq.forEach(q=>q.sid=src(q.src));essay.forEach(q=>q.sid=src(q.src));
  S.qz={sc,fmt,label:scopeLabel(sc),mcq,essay,ans:{},eans:{}};render();window.scrollTo(0,0)}
 catch(e){toast('تعذّر: '+e.message)}el.disabled=false;if(st)st.textContent=''}
function qzForm(){const z=S.qz;
 return `<div class="card" style="padding:10px 16px"><b>${esc(z.label)}</b> · ${esc(QZ_FMT[z.fmt][0])}<div class="muted" style="font-size:13px">أجب ثم اضغط «سلّم الإجابات» في الأسفل.</div></div>
 ${z.mcq.length?`<div class="sec"><span>أولاً: الاختيار من متعدد (${z.mcq.length})</span></div>`:''}
 ${z.mcq.map((q,k)=>`<div class="card qzq"><b>${k+1}. ${esc(q.q)}</b>${q.o.map((o,j)=>`<label class="qzo"><input type="radio" name="qz${k}" value="${j}" ${z.ans[k]===j?'checked':''} data-qk="${k}"> ${esc(o)}</label>`).join('')}</div>`).join('')}
 ${z.essay.length?`<div class="sec"><span>ثانياً: الأسئلة المقالية (${z.essay.length})</span></div>`:''}
 ${z.essay.map((q,k)=>`<div class="card qzq"><b>${k+1}. ${esc(q.q)}</b><textarea class="f qze" data-ek="${k}" rows="6" style="width:100%;margin-top:8px">${esc(z.eans[k]||'')}</textarea></div>`).join('')}
 <button class="btn s w" style="width:100%" data-act="qz_submit">سلّم الإجابات</button><div id="qz_st2" class="muted" style="margin-top:6px"></div>
 <div style="text-align:center;margin-top:10px"><a data-act="qz_quit" style="color:var(--muted);cursor:pointer">إلغاء الاختبار</a></div>`}
async function qzSubmit(el){const z=S.qz;z.mcq.forEach((q,k)=>{const r=document.querySelector(`input[name=qz${k}]:checked`);z.ans[k]=r?+r.value:null});document.querySelectorAll('.qze').forEach(t=>z.eans[+t.dataset.ek]=t.value.trim());
 const un=z.mcq.filter((q,k)=>z.ans[k]==null).length;if(un&&!confirm('لم تجب عن '+un+' سؤال اختيار. تسليم الإجابات؟'))return;
 el.disabled=true;const st=$('#qz_st2');let eg=[];
 if(z.essay.length){st.textContent='يصحح الأسئلة المقالية…';try{const o=parseJSON(await ai('grade',{items:z.essay.map((q,k)=>({q:q.q,pts:q.pts||[],ans:z.eans[k]||''}))}))||{};eg=o.r||[]}catch(e){toast('تعذّر تصحيح المقالي: '+e.message)}}
 const mc=z.mcq.filter((q,k)=>z.ans[k]===q.a).length;const es=z.essay.reduce((n,q,k)=>n+(+((eg[k]||{}).s)||0),0);
 const tot=z.mcq.length+z.essay.length*10,got=mc+es;const pct=tot?Math.round(100*got/tot):0;
 z.res={mc,es,eg,pct};lnPrefsLog('quizLog',{at:Date.now(),sc:z.sc,label:z.label,fmt:z.fmt,mc:[mc,z.mcq.length],es:[es,z.essay.length*10],pct},80);
 markStudyDay();render();window.scrollTo(0,0)}
function qzResult(){const z=S.qz,r=z.res;const wrong=z.mcq.filter((q,k)=>z.ans[k]!==q.a).length;
 return `<div class="card srsst"><div><b>${r.pct}%</b><span>النتيجة</span></div>${z.mcq.length?`<div><b>${r.mc}/${z.mcq.length}</b><span>الاختيار</span></div>`:''}${z.essay.length?`<div><b>${r.es}/${z.essay.length*10}</b><span>المقالي</span></div>`:''}</div>
 <div class="two"><button class="btn s" data-act="qz_mkcards" ${wrong||r.eg.some(x=>(+x.s||0)<7)?'':'disabled'}>🃏 حوّل أخطائي إلى بطاقات</button><button class="btn g" data-act="qz_quit">اختبار جديد</button></div>
 ${z.mcq.map((q,k)=>{const ok=z.ans[k]===q.a;return `<div class="card qzq ${ok?'ok':'no'}"><b>${ok?'✅':'❌'} ${k+1}. ${esc(q.q)}</b>${!ok&&z.ans[k]!=null?`<div class="muted">إجابتك: ${esc(q.o[z.ans[k]])}</div>`:''}<div>الصحيح: <b>${esc(q.o[q.a])}</b></div>${q.why?`<div class="muted" style="margin-top:4px">${esc(q.why)}</div>`:''}${q.sid?`<a data-act="open" data-id="${q.sid}" style="font-size:13px;color:var(--primary);cursor:pointer">الفائدة المصدر ‹</a>`:''}</div>`}).join('')}
 ${z.essay.map((q,k)=>{const g=r.eg[k]||{};return `<div class="card qzq"><b>${k+1}. ${esc(q.q)}</b><div style="margin:6px 0"><b>${g.s!=null?g.s:'—'} / 10</b></div>${g.fb?`<div style="line-height:1.9">${esc(g.fb)}</div>`:''}${(q.pts||[]).length?`<details style="margin-top:6px"><summary>نقاط الإجابة النموذجية</summary><ul>${q.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></details>`:''}${q.sid?`<a data-act="open" data-id="${q.sid}" style="font-size:13px;color:var(--primary);cursor:pointer">الفائدة المصدر ‹</a>`:''}</div>`}).join('')}`}
Object.assign(A,{qz_new:(d,el)=>qzNew(el),qz_submit:(d,el)=>qzSubmit(el),qz_quit:()=>{S.qz=null;render()},
 qz_mkcards:()=>{const z=S.qz;let n=0;const add=(sid,c)=>{const i=S.items.find(x=>x.id===sid);if(!i)return;i.qa=(i.qa||[]).concat([Object.assign({id:uid(),b:0,due:0},c)]);n++};
  z.mcq.forEach((q,k)=>{if(z.ans[k]!==q.a&&q.sid)add(q.sid,{t:'qa',q:q.q,a:q.o[q.a]+(q.why?'\n'+q.why:'')})});
  z.essay.forEach((q,k)=>{const g=z.res.eg[k]||{};if((+g.s||0)<7&&q.sid)add(q.sid,{t:'explain',q:q.q,a:(q.pts||[]).map(p=>'• '+p).join('\n')})});
  save();toast('أُضيفت '+n+' بطاقة إلى مراجعتك ✓')}});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.qk!=null&&S.qz)S.qz.ans[+e.target.dataset.qk]=+e.target.value});
document.addEventListener('input',e=>{if(e.target.classList&&e.target.classList.contains('qze')&&S.qz)S.qz.eans[+e.target.dataset.ek]=e.target.value});

// ---------- 4) مختبر الحالات ----------
const CASE_KINDS=['بحسب الفوائد','قانونية — أحوال شخصية','قانونية — مرافعات وتنفيذ','إرشادية أسرية','نفسية تطبيقية'];
function lnCase(){const c=S.cz;const log=PREFS.caseLog||[];
 if(c&&c.res)return czResult();
 if(c&&c.facts)return `<div class="card"><b>${esc(c.title||'حالة')}</b><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.facts)}</div><div style="margin-top:10px"><b>المطلوب:</b> ${esc(c.task||'')}</div>
  <div class="muted" style="font-size:13px;margin-top:8px">يُقيَّم تحليلك في: ${(c.criteria||[]).map(x=>esc(x.n)).join('، ')}</div></div>
  <textarea id="cz_ans" class="f" rows="10" style="width:100%" placeholder="اكتب تحليلك هنا…">${esc(c.ans||'')}</textarea>
  <button class="btn s w" style="width:100%;margin-top:8px" data-act="cz_grade">قيّم تحليلي</button><div id="cz_st" class="muted" style="margin-top:6px"></div>
  <div style="text-align:center;margin-top:10px"><a data-act="cz_quit" style="color:var(--muted);cursor:pointer">حالة أخرى</a></div>`;
 return `<div class="card"><b>⚖️ حالة جديدة</b><label class="l">النطاق</label>${scopeSel('cz_scope',S.czScope)}
 <div class="two"><div><label class="l">نوع الحالة</label><select id="cz_kind" class="f">${CASE_KINDS.map(k=>`<option ${S.czKind===k?'selected':''}>${k}</option>`).join('')}</select></div><div><label class="l">المستوى</label><select id="cz_lv" class="f">${['مبتدئ','متوسط','متقدم'].map(k=>`<option ${(S.czLv||'متوسط')===k?'selected':''}>${k}</option>`).join('')}</select></div></div>
 <p class="muted" style="font-size:13px;margin:6px 0">يؤلّف الذكاء واقعة أو حالة واقعية من فوائد النطاق، فتحللها أنت، ثم يُقيَّم تحليلك بمعيار من أربعة. الكلفة قرابة 3 إلى 6 سنتات.</p>
 <button class="btn ai w" style="width:100%" data-act="cz_new">${ic('spark')} ولّد حالة</button><div id="cz_st" class="muted" style="margin-top:6px"></div></div>
 ${log.length?`<div class="sec"><span>حالاتك السابقة</span></div><div class="card" style="padding:6px 16px">${log.slice(0,10).map(l=>`<div class="kv"><span>${esc(l.title)}<br><small style="color:var(--muted)">${esc(l.label)} · ${new Date(l.at).toLocaleDateString('ar')}</small></span><span><b>${l.pct}%</b></span></div>`).join('')}</div>`:''}
 <div class="spnote">التعلم بالحالات ينقل المعرفة من الحفظ إلى التطبيق: تستخرج الوقائع المؤثرة، وتكيّفها، وتستند إلى النص أو النظرية، ثم تصل إلى الحكم أو خطة التدخل.</div>`}
async function czNew(el){const sc=$('#cz_scope').value;S.czScope=sc;S.czKind=$('#cz_kind').value;S.czLv=$('#cz_lv').value;const L=scopeItems(sc);if(L.length<2){toast('النطاق فيه فوائد قليلة');return}
 el.disabled=true;$('#cz_st').textContent='يؤلّف الحالة…';
 try{const X=excerpts(L,22000,1000);const o=parseJSON(await ai('case',{kind:S.czKind,level:S.czLv,items:X.map(x=>({t:x.t}))}))||{};if(!o.facts)throw new Error('لم تُبنَ حالة');
  S.cz=Object.assign(o,{sc,label:scopeLabel(sc),src:X.map(x=>x.i.id)});render();window.scrollTo(0,0)}catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#cz_st').textContent=''}}
async function czGrade(el){const c=S.cz;c.ans=$('#cz_ans').value.trim();if(c.ans.length<30){toast('اكتب تحليلاً أوفى');return}el.disabled=true;$('#cz_st').textContent='يقيّم تحليلك…';
 try{const o=parseJSON(await ai('casegrade',{facts:c.facts,task:c.task,criteria:c.criteria,model:c.model,ans:c.ans}))||{};const sc=o.scores||[];const tot=(c.criteria||[]).length*5||20,got=sc.reduce((n,x)=>n+(+x.s||0),0);
  c.res={scores:sc,overall:o.overall||'',pct:Math.round(100*got/tot)};lnPrefsLog('caseLog',{at:Date.now(),title:c.title||'حالة',label:c.label,pct:c.res.pct},60);markStudyDay();render();window.scrollTo(0,0)}
 catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#cz_st').textContent=''}}
function czResult(){const c=S.cz,r=c.res;
 return `<div class="card srsst"><div><b>${r.pct}%</b><span>تقييم التحليل</span></div></div>
 <div class="card"><b>${esc(c.title||'')}</b>${(c.criteria||[]).map(k=>{const s=r.scores.find(x=>x.k===k.k)||{};return `<div style="margin-top:10px"><div class="kv" style="padding:0"><span><b>${esc(k.n)}</b></span><span>${s.s!=null?s.s:'—'} / 5</span></div><div class="muted" style="line-height:1.9">${esc(s.fb||'')}</div></div>`}).join('')}
 ${r.overall?`<div style="margin-top:12px;line-height:1.9">📌 ${esc(r.overall)}</div>`:''}</div>
 <details class="card"><summary><b>التحليل النموذجي</b></summary><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.model||'')}</div></details>
 <details class="card"><summary><b>تحليلك</b></summary><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.ans||'')}</div></details>
 <div class="two"><button class="btn s" data-act="cz_save">احفظ الحالة وتحليلي كفائدة</button><button class="btn g" data-act="cz_quit">حالة أخرى</button></div>`}
Object.assign(A,{cz_new:(d,el)=>czNew(el),cz_grade:(d,el)=>czGrade(el),cz_quit:()=>{S.cz=null;render()},
 cz_save:()=>{const c=S.cz,r=c.res;const first=c.src&&S.items.find(i=>i.id===c.src[0]);
  sheetCapture(null,{title:'حالة: '+(c.title||''),text:`الوقائع:\n${c.facts}\n\nالمطلوب: ${c.task}\n\nتحليلي:\n${c.ans}\n\nالتقييم (${r.pct}%): ${r.overall||''}\n\nالتحليل النموذجي:\n${c.model||''}`,degree:'تأليفي',field:first?first.field:undefined,notebook:first?first.notebook:undefined,stage:'raw'})}});

// ---------- 5) المحفوظات ----------
const MEM_INT=[0,1,2,4,7,15,30,60];
function memSplit(t){const L=String(t||'').replace(/\r/g,'').split(/\n+|(?<=[.؟?!؛:،])\s+/).map(s=>s.trim()).filter(Boolean);const out=[];
 L.forEach(s=>{const w=s.split(/\s+/);for(let k=0;k<w.length;k+=14){const part=w.slice(k,k+14).join(' ');if(part)out.push(part)}});
 const m=[];out.forEach(s=>{if(m.length&&s.split(/\s+/).length<4)m[m.length-1]+=' '+s;else m.push(s)});return m.slice(0,80)}
const memItems=()=>S.items.filter(i=>i.mem&&Array.isArray(i.mem.seg)&&i.mem.seg.length);
function lnMemo(){if(S.mz)return mzView();const M=memItems(),now=Date.now(),due=M.filter(i=>(i.mem.due||0)<=now);
 const res=S.mq?LN_POOL().concat(S.items.filter(i=>isVault(i)?false:true)).filter((i,k,a)=>a.indexOf(i)===k&&!i.mem&&norm(itxt(i)).includes(norm(S.mq))).slice(0,15):[];
 return `<div class="card srsst"><div><b>${M.length}</b><span>نص للحفظ</span></div><div><b>${due.length}</b><span>للتسميع اليوم</span></div><div><b>${M.filter(i=>(i.mem.b||0)>=5).length}</b><span>محفوظ</span></div></div>
 ${due.length?`<div class="sec"><span>للتسميع اليوم</span></div>${due.map(i=>`<div class="rel" data-act="mz_go" data-id="${i.id}"><span>📖 ${esc((i.title||autoTitle(i.text)).slice(0,70))} <small style="color:var(--muted)">· ${i.mem.seg.length} مقطع</small></span></div>`).join('')}`:''}
 <div class="card"><b>➕ أضف نصاً للحفظ</b><div class="muted" style="font-size:13px;margin:4px 0 8px">آية أو حديث أو متن أو قاعدة. يُقسَّم إلى مقاطع قصيرة، وتسمّعها مقطعاً مقطعاً.</div>
 <input id="mq" class="f" placeholder="ابحث عن الفائدة بكلمة منها…" value="${esc(S.mq||'')}"><button class="btn g w" style="width:100%;margin-top:6px" data-act="mq_go">بحث</button>
 ${res.map(i=>`<div class="rel" data-act="mz_add" data-id="${i.id}"><span>${esc((i.title||autoTitle(i.text)).slice(0,80))} <b style="color:var(--primary)">＋</b></span></div>`).join('')}</div>
 ${M.length?`<div class="sec"><span>كل المحفوظات</span></div>${M.map(i=>`<div class="rel" data-act="mz_go" data-id="${i.id}"><span>${'●'.repeat(Math.min(5,i.mem.b||0))}${'○'.repeat(Math.max(0,5-(i.mem.b||0)))} ${esc((i.title||autoTitle(i.text)).slice(0,70))}</span></div>`).join('')}`:''}
 <div class="spnote">التسميع: يظهر لك المقطع السابق مفتاحاً، وتستحضر المقطع التالي من حفظك، ثم تكشفه وتقيّم نفسك. ما تخطئ فيه يعود إليك أسرع.</div>`}
function mzView(){const z=S.mz,i=S.items.find(x=>x.id===z.id);if(!i||!i.mem){S.mz=null;return lnMemo()}const seg=i.mem.seg;
 if(z.k>=seg.length){const bad=z.bad;S.mz=null;const m=i.mem;m.b=bad?Math.max(0,(m.b||0)-1):Math.min(MEM_INT.length-1,(m.b||0)+1);m.due=Date.now()+MEM_INT[m.b]*DAY+(bad?0:0);if(bad)m.due=Date.now()+DAY;m.n=(m.n||0)+1;save();markStudyDay();
  return `<div class="empty">${ic('check').replace('class="i"','class="i" style="width:44px;height:44px;color:var(--ok)"')}<div style="margin-top:8px;font-size:18px;font-weight:600;color:var(--ink)">${bad?'أكملت التسميع، وفيه '+bad+' مقطع يحتاج تثبيتاً':'أحسنت، سمّعته كاملاً'}</div>موعد التسميع القادم بعد ${Math.max(1,Math.round((m.due-Date.now())/DAY))} يوم<div style="margin-top:12px"><a data-act="ln_sec" data-p="memo" style="color:var(--primary);cursor:pointer">العودة إلى المحفوظات</a></div></div>`}
 return `<div class="rvtop"><span>مقطع ${z.k+1} / ${seg.length}</span><span class="rvx"><a data-act="mz_full">النص كاملاً</a> · <a data-act="mz_end">إنهاء</a></span></div>
 <div class="card rvc"><div class="rvbc">${esc((i.title||autoTitle(i.text)).slice(0,70))}</div>
 ${z.k?`<div class="muted serif" style="font-size:19px;line-height:2">… ${esc(seg[z.k-1])}</div>`:'<div class="muted">من البداية:</div>'}
 <div class="serif" style="font-size:24px;line-height:2.1;margin-top:8px;${z.show?'':'filter:blur(9px);user-select:none'}">${esc(seg[z.k])}</div></div>
 ${z.show?`<div class="two"><button class="btn g" data-act="mz_g" data-g="0">أخطأت فيه</button><button class="btn s" data-act="mz_g" data-g="1">سمّعته صحيحاً</button></div>`:`<button class="btn w" style="width:100%" data-act="mz_show">اكشف المقطع</button>`}
 ${z.full?`<div class="card serif" style="font-size:19px;line-height:2;white-space:pre-wrap">${esc(seg.join('\n'))}</div>`:''}
 <div style="text-align:center;margin-top:10px"><a data-act="mz_rm" style="color:var(--muted);cursor:pointer;font-size:13px">إزالة من المحفوظات</a></div>`}
Object.assign(A,{mq_go:()=>{S.mq=$('#mq').value.trim();render()},
 mz_add:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const seg=memSplit(bodyNoTitle(i).replace(YTRE,''));if(!seg.length){toast('النص فارغ');return}i.mem={seg,b:0,due:0,at:Date.now()};S.mq='';save();toast('أُضيف للحفظ: '+seg.length+' مقطع');render()},
 mz_go:d=>{S.mz={id:d.id,k:0,show:false,bad:0};render();window.scrollTo(0,0)},mz_show:()=>{S.mz.show=true;render()},mz_full:()=>{S.mz.full=!S.mz.full;render()},
 mz_g:d=>{if(d.g==='0')S.mz.bad++;S.mz.k++;S.mz.show=false;render()},mz_end:()=>{S.mz=null;render()},
 mz_rm:()=>{const i=S.items.find(x=>x.id===S.mz.id);if(i&&confirm('إزالة هذا النص من المحفوظات؟')){delete i.mem;S.mz=null;save();render()}}});

function crsNextExam(c){const now=sod();const L=[['المنتصف',c.mid],['النهائي',c.fin]].filter(x=>x[1]).map(([n,d])=>({n,t:new Date(d+'T09:00').getTime()})).filter(x=>x.t>=now).sort((a,b)=>a.t-b.t);return L[0]?{n:L[0].n,t:L[0].t,d:Math.ceil((L[0].t-now)/DAY)}:null}
function crsPlan(c){const ex=crsNextExam(c);if(!ex)return '';const L=crsItems(c),days=Math.max(1,ex.d-1);const studyDays=Math.max(1,days-Math.min(3,Math.floor(days/4)));
 const per=Math.ceil(L.length/studyDays);const out=[];for(let k=0;k<Math.min(days,60);k++){const t=sod()+k*DAY;const ds=new Date(t).toLocaleDateString('ar',{weekday:'short',day:'numeric',month:'short'});
  if(k<studyDays){const part=L.slice(k*per,(k+1)*per);if(part.length)out.push(`<div class="kv"><span>${ds}</span><span>مذاكرة ${part.length} فائدة + مراجعة البطاقات المستحقة</span></div>`)}
  else out.push(`<div class="kv"><span>${ds}</span><span>${k===days-1?'مراجعة نهائية + اختبار محاكاة':'مراجعة شاملة واختبار ذاتي'}</span></div>`)}
 return `<div class="card" style="padding:6px 16px"><b style="display:block;margin:8px 0">🗓 خطة المذاكرة حتى ${ex.n} (${ex.d} يوم)</b>${out.join('')}</div><button class="btn g w" style="width:100%" data-act="crs_cal" data-id="${c.id}">⏰ أضف موعد ${ex.n} إلى التقويم</button>`}
function ovTree(n,d){if(!n)return '';const kids=(n.c||[]).map(x=>ovTree(x,d+1)).join('');return d===0?`<div class="ovt"><b>${esc(n.t||'')}</b>${kids?`<ul>${kids}</ul>`:''}</div>`:`<li>${esc(n.t||'')}${kids?`<ul>${kids}</ul>`:''}</li>`}
// ---------- 6) دراستي: النظام الجامعي (v1.85) ----------
const TK={hw:['📝','واجب'],quiz:['✏️','كويز'],mid:['📘','اختبار المنتصف'],fin:['🎓','الاختبار النهائي'],proj:['📂','مشروع'],pres:['🎤','عرض تقديمي'],ms:['🏁','محطة في الرسالة'],meet:['👨‍🏫','لقاء المشرف'],sub:['📮','موعد تسليم'],catch:['🔁','تعويض ما فاتني'],fee:['💳','دفع الرسوم'],reg:['🗂','تسجيل'],proc:['📄','إجراء إداري']};
const TK_CRS=['hw','quiz','mid','fin','proj','pres','catch'],TK_PRG=['fee','reg','proc'],TK_TH=['ms','meet','sub','fee','reg','proc'];
const TST={todo:['○','لم يبدأ'],doing:['◐','قيد العمل'],done:['✓','أُنجز'],missed:['✗','فاتني']};
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],WDC=['SU','MO','TU','WE','TH','FR','SA'];
const DEGS=['بكالوريوس','ماجستير','دكتوراه','دبلوم'];
const AAU_LOC='Al Ain University - Abu Dhabi Campus, Abu Dhabi, UAE';
/* ---------- الدفعة الأسبوعية للمنشورات (v1.89) — وفق «سياسة النشر ومنهجيته» ---------- */
const PW_PIL={fam:['👨‍👩‍👧','الأسرة والعلاقات'],psy:['🧠','النفس والمهارات'],val:['💎','القيم والحكم'],law:['⚖️','القانون الأسري']};
const PW_FMT={car:['🎠','كاروسيل'],reel:['🎬','ريلز'],card:['🖼','بطاقة']};
const PW_DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const PW_TIMES=[['ig','إنستغرام','7:00 م'],['fb','فيسبوك','1:00 م'],['x','إكس','12:00 م'],['wa','واتساب','7:00 ص']];
const PW_ST={gen:['⏳','يُجهَّز…'],draft:['📝','بانتظار اعتمادك'],ok:['✓','معتمد'],done:['📣','نُشر'],err:['⚠️','تعذّر التجهيز'],empty:['∅','بلا فائدة مناسبة'],skip:['⤼','تخطّيته']};
const PW_LIBV=['الآداب والرقائق والحكمة','الشريعة الإسلامية','الفلسفة والفكر','اللغة والبلاغة','التاريخ والسير والأعلام'];
let PW_BUSY=false;
const pwSat=(t=Date.now())=>{const d=new Date(sod(t));return d.getTime()-((d.getDay()+1)%7)*DAY};
function pwPlan(sat){const wk=Math.ceil(new Date(sat).getDate()/7);const tue=wk===1?['law','car']:wk===3?['fam','car']:['val','car'];
 return [['fam','car'],['psy','reel'],['fam','reel'],tue,['psy','car'],['fam','reel'],['val','card']]}
function pwPil(i){if(i.lab&&i.lab.no){const d=(i.lab.dom||'')+' '+(i.lab.typ||'');return /أسر|زوج/.test(d)?'fam':/نفس|مهار/.test(d)?'psy':/قانون/.test(d)?'law':'val'}
 const f=i.field,t=(i.title||'')+' '+String(i.text||'').slice(0,400);
 if(f==='الأسرة')return 'fam';if(['علم النفس','التنمية البشرية','علم الاجتماع'].includes(f))return 'psy';
 if(f==='القانون')return /الأحوال|الأسر|الوساطة|الصلح|التوجيه|الحضانة|النفقة|الطلاق|الزواج/.test((i.notebook||'')+' '+(i.topic||'')+' '+t)?'law':'';
 if(PW_LIBV.includes(f))return 'val';
 if(/زوج|أسر|طلاق|الأبناء|أبناء|تربية|الوالدين|بيت/.test(t))return 'fam';if(/نفس|مشاعر|عاطف|قلق|ضغوط|الذات/.test(t))return 'psy';return 'val'}
const pwBody=i=>mdPlain(bodyNoTitle(i)).replace(YTRE,'').trim();
const PW_ARC='أرشيف المنشورات';
const pwOk=i=>!isVault(i)&&i.notebook!==PW_ARC&&i.source_app!=='pubw'&&!pendHas(i)&&!inSort(i)&&natOf(i)!=='task'&&!isBio(i)&&!(PREFS.pubUsed||[]).includes(i.id)&&(i.field!=='صندوق الأفكار'||!!(i.lab&&i.lab.pubq))&&pwBody(i).length>=60&&pwBody(i).length<=2500;
function pwScore(i){return (i.lab&&i.lab.pubq?100:0)+(i.stage==='ready'?40:i.stage==='verified'?25:0)+(i.fav?20:0)+(srcLine(i)?10:0)+(isMine(i)?8:0)+Math.random()*15}
function pwPick(p,used){const C=S.items.filter(i=>!used.has(i.id)&&pwPil(i)===p&&pwOk(i)).map(i=>[pwScore(i),i]).sort((a,b)=>b[0]-a[0]);return C.length?C[0][1]:null}
const pwCur=()=>{const w=PREFS.pubw;return w&&w.k===dayKey(pwSat())?w:null};
const pwSlot=(k,d)=>{const w=PREFS.pubw;return w&&w.k===k?w.slots.find(s=>s.d===d):null};
const pwDate=(w,d)=>new Date(w.sat+d*DAY+12*36e5);
async function pwBuild(force){if(PW_BUSY)return;if(!S.aiOn){toast('فعّل الذكاء من الإعدادات أولاً');return}
 const sat=pwSat(),k=dayKey(sat);if(pwCur()&&!force)return;
 const used=new Set();const slots=pwPlan(sat).map(([p,f],d)=>{let it=pwPick(p,used);if(!it&&p==='law')it=pwPick('fam',used);if(it)used.add(it.id);return {d,p,f,id:it?it.id:'',st:it?'gen':'empty'}});
 if(PREFS.pubw&&PREFS.pubw.k!==k){const H=PREFS.pubHist||(PREFS.pubHist=[]);H.unshift(PREFS.pubw);if(H.length>12)H.length=12}
 PREFS.pubw={k,sat,at:Date.now(),slots};prefsSave();render();pwRefresh();
 PW_BUSY=true;try{for(const s of slots)if(s.id)await pwGen(k,s.d)}finally{PW_BUSY=false}toast('✍️ منشورات الأسبوع جاهزة لاعتمادك')}
async function pwGen(k,d,note){let s=pwSlot(k,d);if(!s||!s.id)return;const i=S.items.find(x=>x.id===s.id);if(!i){s.st='empty';return}
 s.st='gen';pwRefresh(d);const prev=note&&s.tx?JSON.stringify(s.tx):'';
 try{const P={fmt:s.f,pil:PW_PIL[s.p][1],title:i.title||'',text:pwBody(i),cite:srcLine(i)||'',mine:isMine(i),note:note||'',prev};let raw;for(let t=0;t<2;t++){try{raw=await ai('weekpost',P);break}catch(e){if(t||!/load failed|failed to fetch|network|timeout|504|502/i.test(String(e.message||e)))throw e;await new Promise(r=>setTimeout(r,2500))}}
  let j=null;for(let t=0;t<2&&!j;t++){try{j=parseJSON(raw)}catch(e){if(t)throw e;raw=await ai('weekpost',P)}}
  if(!j||!j.ig)throw new Error('رد غير مفهوم');j=await pwEdit(j,i,s.f,P);s=pwSlot(k,d)||s;s.fix=j.fix||null;
  s.tx={ig:String(j.ig).slice(0,2200),fb:String(j.fb||''),x:String(j.x||''),wa:String(j.wa||''),slides:Array.isArray(j.slides)?j.slides.filter(x=>x&&(x.t||x.b)).slice(0,10).map(x=>({t:String(x.t||''),b:String(x.b||'')})):null,reel:String(j.reel||'')};s.st='draft';s.gat=Date.now()}
 catch(e){s=pwSlot(k,d)||s;s.st='err';s.er=String(e.message||e).slice(0,120)}
 prefsSave();pwRefresh(d);render()}
/* المراجعة الثانية: مدقّق يحذف الركيك وما لا معنى له قبل أن تراه (v1.94) */
async function pwEdit(j,i,f,P){try{const raw=await ai('weekedit',{draft:JSON.stringify({ig:j.ig,slides:j.slides||null,reel:j.reel||'',fb:j.fb||'',x:j.x||'',wa:j.wa||''}),title:P?P.title:(i.title||''),text:P?P.text:pwBody(i),cite:P?P.cite:(srcLine(i)||''),mine:P?P.mine:isMine(i),fmt:f});const e=parseJSON(raw);
 if(e&&e.ig&&String(e.ig).length>40)return Object.assign({},j,{ig:e.ig,slides:Array.isArray(e.slides)&&e.slides.length?e.slides:j.slides,reel:e.reel!=null?e.reel:j.reel,fb:e.fb||j.fb,x:e.x||j.x,wa:e.wa||j.wa,fix:Array.isArray(e.fix)?e.fix.map(String).slice(0,6):null})}catch(e){console.warn('weekedit',e)}return j}
async function pwPolishAll(){const w=pwCur();if(!w||PW_BUSY)return;const L=w.slots.filter(s=>s.tx&&s.st==='draft');if(!L.length){toast('لا مسودات بانتظار اعتمادك');return}PW_BUSY=true;let n=0;toast('تُراجَع '+L.length+' مسودات…');
 try{for(const s of L){const i=S.items.find(x=>x.id===s.id);if(!i)continue;s.st='gen';pwRefresh(s.d);render();try{const j=await pwEdit(Object.assign({},s.tx),i,s.f,null);const x=pwSlot(w.k,s.d)||s;x.tx={ig:String(j.ig).slice(0,2200),fb:String(j.fb||''),x:String(j.x||''),wa:String(j.wa||''),slides:Array.isArray(j.slides)?j.slides.filter(y=>y&&(y.t||y.b)).slice(0,10).map(y=>({t:String(y.t||''),b:String(y.b||'')})):null,reel:String(j.reel||'')};x.fix=j.fix||null;x.gat=Date.now();n++}catch(e){}const x=pwSlot(w.k,s.d)||s;x.st='draft';prefsSave();pwRefresh(s.d);render()}}
 finally{PW_BUSY=false}toast('رُوجعت '+n+' مسودات ✓')}
function pwRefresh(d){const sh=$('#pwsheet');if(!sh)return;const w=pwCur();if(!w)return;if(d==null){sheetWeek();return}const el=$('#pws'+d);if(el)el.outerHTML=pwCard(w,w.slots.find(s=>s.d===d))}
function pwCard(w,s){const i=S.items.find(x=>x.id===s.id),st=PW_ST[s.st]||PW_ST.draft,dt=pwDate(w,s.d),today=dayKey(dt)===dayKey(Date.now());
 const head=(s.tx&&s.tx.ig||'').split('\n').find(x=>x.trim())||'';
 return `<div class="card pws ${s.st} ${today?'today':''}" id="pws${s.d}"><div class="pwh"><b>${PW_DAYS[s.d]} <small>${nf({day:'numeric',month:'long'}).format(dt)}</small></b><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="bd">${PW_FMT[s.f][0]} ${PW_FMT[s.f][1]}</span><span class="pwst">${st[0]} ${st[1]}</span></div>
 ${i?`<div class="pwt" data-act="open" data-id="${i.id}">${esc(i.title||autoTitle(i.text))}</div>`:'<div class="spnote">لا توجد فائدة مناسبة لهذا المحور بعد. اختر واحدة من أي بطاقة بزر «✍️ إلى منشورات الأسبوع».</div>'}
 ${head&&s.st!=='gen'?`<div class="pwx">${esc(head.slice(0,140))}</div>`:''}
 <div class="tks">${s.st==='draft'?`<button class="on" data-act="pw_ok" data-d="${s.d}">✓ اعتمد</button>`:''}${s.tx&&s.st!=='gen'?`<button data-act="pw_slot" data-d="${s.d}">✏️ راجع</button>`:''}${s.st==='ok'||s.st==='draft'?`<button data-act="pw_pub" data-d="${s.d}">📣 انشر</button>`:''}${s.st==='ok'?`<button data-act="pw_done" data-d="${s.d}">✓ نشرتُه</button>`:''}${s.st==='done'&&s.arc&&S.items.some(x=>x.id===s.arc)?`<button data-act="open" data-id="${s.arc}">🗂 في الأرشيف</button>`:''}${s.st==='err'?`<button data-act="pw_re" data-d="${s.d}">↻ أعد المحاولة</button>`:''}${s.st!=='done'&&s.st!=='gen'?`<button data-act="pw_swap" data-d="${s.d}">🔄 فائدة أخرى</button>`:''}${s.st!=='done'&&s.st!=='gen'&&s.st!=='skip'?`<button data-act="pw_skip" data-d="${s.d}">⤼ تخطَّ</button>`:''}</div></div>`}
function pwSum(w){const L=w.slots.filter(s=>(s.st==='done'||s.st==='ok')&&s.d<6).map(s=>{const i=S.items.find(x=>x.id===s.id);if(!i)return '';const t=(s.tx&&s.tx.wa||pwBody(i)).replace(/\s+/g,' ').trim();return '◆ '+(i.title||autoTitle(i.text))+'\n'+t.slice(0,140)+(t.length>140?'…':'')}).filter(Boolean);
 return L.length?`🌿 حصاد الأسبوع في «مودة ورحمة»\n\n${L.join('\n\n')}\n\nجمعة مباركة، ونلقاكم الأسبوع القادم بإذن الله.`:''}
function sheetWeek(){const w=pwCur();
 if(!w){openSheet(`<div class="hd" id="pwsheet"><h2>✍️ منشورات الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><b>لم تُجهَّز دفعة هذا الأسبوع بعد</b><div class="spnote" style="margin:6px 0 10px">يختار التطبيق 7 فوائد بنسب المحاور (الأسرة 45%، النفس والمهارات 30%، القيم والحكم 20%، القانون الأسري 5%)، ويكتب لكل منها نسخة لإنستغرام وفيسبوك وإكس وقناة واتساب، ثم تعتمدها أنت. الأفكار التي قررت في المختبر أن تكون «منشوراً» تتقدّم على غيرها.</div>${S.aiOn?`<button class="btn w" data-act="pw_build">✨ جهّز دفعة الأسبوع</button>`:'<div class="spnote">فعّل الذكاء من الإعدادات أولاً.</div>'}</div>`);return}
 const n=k=>w.slots.filter(s=>s.st===k).length,sum=pwSum(w);
 openSheet(`<div class="hd" id="pwsheet"><h2>✍️ منشورات الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote" style="margin:-4px 0 8px">من السبت ${nf({day:'numeric',month:'long'}).format(pwDate(w,0))} إلى الجمعة ${nf({day:'numeric',month:'long'}).format(pwDate(w,6))} · ${n('draft')} بانتظار اعتمادك · ${n('ok')} معتمد · ${n('done')} نُشر${n('gen')?' · '+n('gen')+' تُجهَّز الآن':''}</div>
 <div class="pwtimes">${PW_TIMES.map(t=>`<span>${t[1]} <b>${t[2]}</b></span>`).join('')}</div>
 ${n('draft')>1?`<button class="btn w" style="margin-bottom:10px" data-act="pw_okall">✓ اعتمد الكل (${n('draft')})</button>`:''}${n('draft')&&S.aiOn&&!PW_BUSY?`<button class="btn g w" style="margin-bottom:10px" data-act="pw_polish">🧐 راجع لغة المسودات (${n('draft')})</button>`:''}
 ${w.slots.map(s=>pwCard(w,s)).join('')}
 <div class="card"><b>📮 حصاد الأسبوع لقناة «مودة ورحمة»</b><div class="spnote" style="margin:4px 0 8px">يُنشر آخر الجمعة، ويُبنى مما اعتمدته أو نشرته هذا الأسبوع.</div>${sum?`<textarea id="pw_sum" class="f" style="min-height:140px;font-family:inherit;font-size:15px">${esc(sum)}</textarea><div class="row" style="margin-top:8px"><button class="btn s" data-act="pw_sumshare">${ic('share')} مشاركة إلى واتساب</button><button class="btn g" data-act="pw_sumcopy">${ic('copy')} نسخ</button></div>`:'<div class="spnote">يظهر هنا بعد اعتماد منشورات الأسبوع.</div>'}</div>
 ${S.aiOn&&!PW_BUSY?`<button class="btn g w" style="margin-top:6px" data-act="pw_rebuild">↻ أعد تجهيز الدفعة كلها</button>`:''}`)}
function sheetPwSlot(d){const w=pwCur();if(!w)return;const s=w.slots.find(x=>x.d===d);if(!s||!s.tx)return;const i=S.items.find(x=>x.id===s.id);const tx=s.tx;
 const ta=(id,lab,v,h)=>`<label class="l">${lab}</label><textarea id="${id}" class="f" style="min-height:${h||120}px;font-family:inherit;font-size:15px">${esc(v||'')}</textarea>`;
 openSheet(`<div class="hd"><h2>${PW_DAYS[d]} · ${PW_FMT[s.f][0]} ${PW_FMT[s.f][1]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="pwh"><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="pwst">${(PW_ST[s.st]||PW_ST.draft).join(' ')}</span></div>${i?`<div class="pwt" data-act="open" data-id="${i.id}">${esc(i.title||autoTitle(i.text))} ›</div>`:''}</div>${s.fix&&s.fix.length?`<div class="card"><b>🧐 ما أصلحه المدقّق</b><ul class="pwfix">${s.fix.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${ta('pw_ig',brandIc('ig','sm')+' إنستغرام · الكابشن (7:00 م)',tx.ig,170)}
 ${s.f==='car'?ta('pw_sl','شرائح الكاروسيل (العنوان في سطر، ونصه تحته، وبين الشرائح سطر ---)',(tx.slides||[]).map(x=>x.t+'\n'+x.b).join('\n---\n'),200)+`<button class="btn g w" style="margin-top:6px" data-act="pw_slimg" data-d="${d}">🖼 صور الشرائح</button><div id="pw_slv" class="pwsl"></div>`:''}
 ${s.f==='reel'?ta('pw_reel','نص الريلز (تؤديه أمام الكاميرا)',tx.reel,170):''}
 ${ta('pw_fb',brandIc('fb','sm')+' فيسبوك (1:00 م)',tx.fb,140)}${ta('pw_x',brandIc('x','sm')+' إكس (12:00 م) · بين التغريدات سطر ---',tx.x,120)}${ta('pw_wa',brandIc('wa','sm')+' قناة واتساب (7:00 ص)',tx.wa,110)}
 <div class="card cmdbox" style="margin-top:12px"><b>✍️ ملاحظاتك على هذا المنشور</b><div class="spnote">مثل: اختصر الكابشن، أو ابدأ بسؤال، أو أضف مثالاً من الحياة الزوجية</div><textarea id="pw_note" class="f" style="min-height:70px;font-family:inherit;font-size:15px"></textarea><button class="btn ai w" style="margin-top:6px" data-act="pw_note" data-d="${d}">${ic('spark')} نفّذ</button></div>
 <div class="row" style="margin-top:12px"><button class="btn" style="flex:1" data-act="pw_save" data-d="${d}">حفظ</button>${s.st==='draft'?`<button class="btn s" style="flex:1" data-act="pw_save" data-ok="1" data-d="${d}">✓ احفظ واعتمد</button>`:''}</div>
 <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn g" data-act="pw_pub" data-d="${d}">📣 انشر</button><button class="btn g" data-act="pw_copy" data-k="fb" data-d="${d}">${ic('copy')} نص فيسبوك</button><button class="btn g" data-act="pw_swap" data-d="${d}">🔄 فائدة أخرى</button></div>`)}
function pwRead(s){const v=id=>{const el=$('#'+id);return el?el.value.trim():null};const tx=s.tx||{};
 [['ig','pw_ig'],['fb','pw_fb'],['x','pw_x'],['wa','pw_wa'],['reel','pw_reel']].forEach(([k,id])=>{const x=v(id);if(x!=null)tx[k]=x});
 const sl=v('pw_sl');if(sl!=null)tx.slides=sl.split(/\n\s*---\s*\n/).map(b=>{const L=b.trim().split('\n');return {t:(L.shift()||'').trim(),b:L.join('\n').trim()}}).filter(x=>x.t||x.b);s.tx=tx}
async function pwSlideImgs(d){const w=pwCur(),s=w&&w.slots.find(x=>x.d===d);if(!s)return;pwRead(s);const i=S.items.find(x=>x.id===s.id);if(!i)return;const box=$('#pw_slv');if(box)box.innerHTML='<div class="spnote">تُرسم الشرائح…</div>';
 const B=[];for(const sl of (s.tx.slides||[]))B.push(await drawCard(Object.assign({},i,{title:sl.t,text:sl.b,media:[],icon:i.icon}),{jpeg:true}));
 const files=B.map((b,k)=>new File([b],`slide-${k+1}.jpg`,{type:'image/jpeg'}));
 if(box)box.innerHTML=B.map(b=>`<img src="${URL.createObjectURL(b)}" alt="">`).join('')+`<button class="btn s w" style="margin-top:8px" data-act="pw_slshare">${ic('share')} احفظ أو شارك الشرائح (${files.length})</button>`;window.__pwFiles=files}
function pwPublish(d){const w=pwCur(),s=w&&w.slots.find(x=>x.d===d);if(!s)return;if($('#pw_ig'))pwRead(s);const i=S.items.find(x=>x.id===s.id);if(!i)return;prefsSave();sheetPub(i.id);
 const fill=()=>{const set=(id,v)=>{const el=$('#'+id);if(el&&v){el.value=v;el.dispatchEvent(new Event('input'))}};set('p_ig',s.tx.ig);set('p_x',s.tx.x);set('p_wa',s.tx.wa);
  const h=$('#sheet .hd');if(h&&!$('#pwback')){h.insertAdjacentHTML('afterend',`<div class="card ibc" id="pwback"><div><b>📣 منشور ${PW_DAYS[d]} من دفعة الأسبوع</b><small>النصوص من الدفعة. بعد النشر اضغط «نشرتُه».</small></div><span class="tks"><button class="on" data-act="pw_done" data-d="${d}">✓ نشرتُه</button><button data-act="pw_open">الدفعة</button></span></div>`)}};
 fill();setTimeout(fill,600)}
function pwTodayCard(){const w=pwCur();if(!w)return '';const s=w.slots.find(x=>dayKey(pwDate(w,x.d))===dayKey(Date.now()));if(!s||s.st==='skip'||s.st==='empty')return '';const i=S.items.find(x=>x.id===s.id);if(!i)return '';const st=PW_ST[s.st]||PW_ST.draft;
 return `<div class="card pwtd ${s.st}"><div class="pwh"><b>📣 منشور اليوم</b><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="bd">${PW_FMT[s.f][0]} ${PW_FMT[s.f][1]}</span><span class="pwst">${st[0]} ${st[1]}</span></div><div class="pwt" data-act="${s.tx?'pw_slot':'pw_open'}" data-d="${s.d}">${esc(i.title||autoTitle(i.text))}</div>
 <div class="tks">${s.st==='done'?'<span class="spnote">نُشر اليوم ✓</span>':`${s.st==='draft'?`<button class="on" data-act="pw_ok" data-d="${s.d}">✓ اعتمد</button>`:''}${s.tx?`<button data-act="pw_pub" data-d="${s.d}">📣 انشر الآن</button><button data-act="pw_slot" data-d="${s.d}">✏️ راجع</button>`:''}${s.st==='ok'?`<button data-act="pw_done" data-d="${s.d}">✓ نشرتُه</button>`:''}`}<button data-act="pw_open">الأسبوع ›</button></div></div>`}
function pwStudioCard(){const w=pwCur();if(!w)return `<div class="card pwsc" data-act="pw_open"><div class="pwh"><b>✍️ منشورات الأسبوع</b><span class="pwst">${S.aiOn?'جهّز الدفعة ›':'فعّل الذكاء أولاً'}</span></div><div class="spnote">7 منشورات من فوائدك بنسب المحاور، لإنستغرام وفيسبوك وإكس وقناة واتساب</div></div>`;
 const n=k=>w.slots.filter(s=>s.st===k).length;return `<div class="card pwsc" data-act="pw_open"><div class="pwh"><b>✍️ منشورات الأسبوع</b><span class="pwst">${n('draft')?n('draft')+' بانتظار اعتمادك':'افتح ›'}</span></div>
 <div class="pwdots">${w.slots.map(s=>`<span class="pwd ${s.st} ${dayKey(pwDate(w,s.d))===dayKey(Date.now())?'today':''}" title="${PW_DAYS[s.d]} · ${(PW_ST[s.st]||PW_ST.draft)[1]}"><i>${PW_DAYS[s.d].replace('ال','').slice(0,2)}</i>${(PW_ST[s.st]||PW_ST.draft)[0]}</span>`).join('')}</div>
 <div class="spnote">${n('ok')} معتمد · ${n('done')} نُشر · ${n('gen')?n('gen')+' تُجهَّز · ':''}من ${nf({day:'numeric',month:'long'}).format(pwDate(w,0))}</div>
 <div class="plbtns">${PLATS.map(p=>`<button data-act="st_sec" data-p="pl_${p.k}">${brandIc(p.k)}<span>${p.b}</span></button>`).join('')}</div></div>`}

/* أيقونات المنصات الرسمية — Simple Icons (CC0) */
const BRAND={ig:['إنستغرام','#E4405F','M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],x:['إكس','#000000','M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z'],wa:['واتساب','#25D366','M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'],fb:['فيسبوك','#0866FF','M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z']};
const brandIc=(k,cls)=>{const b=BRAND[k];return b?`<span class="bri bri-${k} ${cls||''}" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="${b[2]}"/></svg></span>`:''};
/* المنصات: أضف منصة جديدة هنا (مع أيقونتها في BRAND ونصها في دفعة الأسبوع) فتظهر صفحتها وزرها تلقائياً */
const PLATS=[{k:'ig',t:'منشورات إنستغرام',b:'إنستغرام',sub:'معاينة البطاقة والكابشن كما ستظهر، والاعتماد والنشر',img:1},
 {k:'fb',t:'منشورات فيسبوك',b:'فيسبوك',sub:'المنشور مع صورة البطاقة، والاعتماد والنشر',img:1},
 {k:'x',t:'منشورات إكس',b:'إكس',sub:'التغريدات وسلاسلها مع عدّاد الأحرف، والاعتماد والنشر'},
 {k:'wa',t:'قناة «مودة ورحمة» على واتساب',b:'القناة',sub:'رسائل القناة اليومية وحصاد الجمعة'}];
const PL_SEC=Object.fromEntries(PLATS.map(p=>['pl_'+p.k,p.k]));
const PL_F=[['all','الكل'],['draft','بانتظار اعتمادك'],['ok','معتمد'],['done','نُشر']];
let PL_IMG={};
function plTx(s,k){return String((s.tx||{})[k]||'')}
function plCount(k){const w=pwCur();if(!w)return '';const L=w.slots.filter(s=>s.tx&&plTx(s,k));const dr=w.slots.filter(s=>s.st==='draft'&&s.tx&&plTx(s,k)).length;return L.length?`${L.length} منشورات هذا الأسبوع${dr?' · '+dr+' بانتظار اعتمادك':''}`:''}
function plPost(w,s,k){const i=S.items.find(x=>x.id===s.id),st=PW_ST[s.st]||PW_ST.draft,dt=pwDate(w,s.d),tm=(PW_TIMES.find(t=>t[0]===k)||[])[2]||'';
 const when=`${PW_DAYS[s.d]} ${nf({day:'numeric',month:'long'}).format(dt)}${tm?` <span class="pltm">${tm}</span>`:''}`;
 const title=i?esc(i.title||autoTitle(i.text)):'';
 if(s.st==='gen'||!s.tx)return `<div class="card plp gen"><div class="plh"><b>${when}</b><span class="pwst">${s.st==='err'?'⚠️ تعذّر':s.st==='empty'?'— بلا فائدة':'⏳ يُجهَّز الآن'}</span></div>${title?`<div class="spnote">${title}</div>`:''}${s.st==='err'?`<div class="tks"><button data-act="pw_re" data-d="${s.d}">↻ أعد المحاولة</button></div>`:''}</div>`;
 const tx=plTx(s,k);if(!tx)return '';
 const PLI=PLATS.find(p=>p.k===k)||{};const me=k==='wa'?`<div class="plme"><span class="plav">م</span><span><b>مودة ورحمة الثقافية</b><small>قناة واتساب</small></span>${brandIc(k,'sm')}</div>`:`<div class="plme"><span class="plav">ي</span><span><b>يحيى الحربي</b><small><bdi dir="ltr">@yahya_alharbi84</bdi></small></span>${brandIc(k,'sm')}</div>`;
 let body='';
 if(PLI.img){const im=`<div class="plimg" data-pli="${s.d}">${PL_IMG[s.d+':'+s.gat]?`<img src="${PL_IMG[s.d+':'+s.gat]}" alt="">`:'<div class="spnote">تُرسم البطاقة…</div>'}</div>${s.f==='car'&&s.tx.slides&&s.tx.slides.length?`<div class="spnote">كاروسيل · ${s.tx.slides.length} شرائح</div>`:s.f==='reel'?'<div class="spnote">🎬 ريلز: نص الأداء في «تعديل»</div>':''}`;body=k==='fb'?`<div class="plcap" data-act="pl_more">${esc(tx)}</div>`+im:im+`<div class="plcap" data-act="pl_more">${esc(tx)}</div>`}
 else if(k==='x'){const T=xSplit(tx);body=T.map((t,n)=>{const L=xLen(t);return `<div class="pltw">${esc(t)}<small class="${L>280?'bad':''}">${T.length>1?(n+1)+'/'+T.length+' · ':''}${L}/280</small></div>`}).join('')}
 else body=`<div class="plwa">${esc(tx)}<small>${tm||''}</small></div>`;
 return `<div class="card plp ${s.st}"><div class="plh"><b>${when}</b><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="pwst">${st[0]} ${st[1]}</span></div>${me}${body}
 ${title?`<div class="plsrc" data-act="open" data-id="${i.id}">من فائدة: ${title} ›</div>`:''}
 <div class="tks">${s.st==='draft'?`<button class="on" data-act="pw_ok" data-d="${s.d}">✓ اعتمد</button>`:''}<button data-act="pw_slot" data-d="${s.d}">✏️ تعديل</button>${s.st==='ok'||s.st==='draft'?`<button data-act="pw_pub" data-d="${s.d}">📣 انشر</button>`:''}<button data-act="pw_copy" data-k="${k}" data-d="${s.d}">نسخ</button>${s.st==='ok'?`<button data-act="pw_done" data-d="${s.d}">✓ نشرتُه</button>`:''}</div></div>`}
function vPlat(k){const w=pwCur(),b=BRAND[k],f=S.plF||'all';
 const head=`<div class="sthd"><button class="ib" data-act="st_sec" data-p="cont">${ic('chev')}</button><h2 class="plt">${brandIc(k)} ${k==='wa'?'قناة «مودة ورحمة»':(PLATS.find(p=>p.k===k)||{t:b[0]}).t}</h2></div>`;
 if(!w)return head+`<div class="card"><b>لم تُجهَّز دفعة هذا الأسبوع بعد</b><div class="tks" style="margin-top:8px"><button class="on" data-act="pw_open">✍️ افتح منشورات الأسبوع</button></div></div>`;
 const all=w.slots.filter(s=>s.st!=='skip'&&(s.st==='gen'||s.st==='err'||s.st==='empty'||plTx(s,k)));
 const L=f==='all'?all:all.filter(s=>s.st===f);const n=x=>all.filter(s=>s.st===x).length;
 return head+`<div class="spnote" style="margin:-4px 0 8px">من السبت ${nf({day:'numeric',month:'long'}).format(pwDate(w,0))} · ${n('draft')} بانتظار اعتمادك · ${n('ok')} معتمد · ${n('done')} نُشر${n('gen')?' · '+n('gen')+' يُجهَّز':''}</div>
 <div class="chips" style="margin-bottom:10px">${PL_F.map(x=>`<button class="chip ${f===x[0]?'on':''}" data-act="pl_f" data-v="${x[0]}">${x[1]}${x[0]!=='all'&&n(x[0])?' ('+n(x[0])+')':''}</button>`).join('')}</div>
 ${n('draft')>1&&f!=='ok'&&f!=='done'?`<button class="btn w" style="margin-bottom:10px" data-act="pw_okall">✓ اعتمد الكل (${n('draft')})</button>`:''}${n('draft')&&S.aiOn&&!PW_BUSY&&f!=='ok'&&f!=='done'?`<button class="btn g w" style="margin-bottom:10px" data-act="pw_polish">🧐 راجع لغة المسودات (${n('draft')})</button>`:''}
 ${L.length?L.map(s=>plPost(w,s,k)).join(''):'<div class="card"><div class="spnote">لا منشورات في هذا التصنيف.</div></div>'}
 ${k==='wa'?(()=>{const sum=pwSum(w);return `<div class="card"><b>📮 حصاد الأسبوع (آخر الجمعة)</b><div class="spnote" style="margin:4px 0 8px">يُبنى مما اعتمدته أو نشرته هذا الأسبوع.</div>${sum?`<div class="plwa">${esc(sum)}</div><div class="tks"><button class="on" data-act="pw_open">افتح للمشاركة ›</button></div>`:'<div class="spnote">يظهر هنا بعد اعتماد منشورات الأسبوع.</div>'}</div>`})():''}`}
async function plImgs(){const w=pwCur();if(!w)return;for(const el of document.querySelectorAll('.plimg[data-pli]')){const d=+el.dataset.pli,s=w.slots.find(x=>x.d===d);if(!s||!s.tx)continue;const key=d+':'+s.gat;if(PL_IMG[key]){if(!el.querySelector('img'))el.innerHTML=`<img src="${PL_IMG[key]}" alt="">`;continue}
 const i=S.items.find(x=>x.id===s.id);if(!i)continue;try{const sl=s.f==='car'&&s.tx.slides&&s.tx.slides[0];const b=await drawCard(sl?Object.assign({},i,{title:sl.t,text:sl.b,media:[]}):i,{jpeg:true});PL_IMG[key]=URL.createObjectURL(b);const e2=document.querySelector(`.plimg[data-pli="${d}"]`);if(e2)e2.innerHTML=`<img src="${PL_IMG[key]}" alt="">`}catch(e){el.innerHTML='<div class="spnote">تعذّر رسم البطاقة</div>'}}}
const PUB_DOC='https://claude.ai/artifact/G2m7swjzSM1bYav4jv9JTY';
function contHubCard(){const w=pwCur(),dr=w?w.slots.filter(s=>s.st==='draft').length:0,pq=S.items.filter(i=>i.lab&&i.lab.pubq&&i.lab.st==='post').length;
 return `<button class="card conthub" data-act="st_sec" data-p="cont"><span class="chi">📣</span><span class="cht"><b>المحتوى والنشر</b><small>${w?`منشورات الأسبوع${dr?' · '+dr+' بانتظار اعتمادك':''}`:'منشورات الأسبوع، التوليد، النشر، أفكار للنشر'}${pq?' · '+pq+' فكرة للنشر':''}</small></span><span class="sech">${ic('chev')}</span></button>`}
function vCont(){const pq=S.items.filter(i=>i.lab&&i.lab.pubq&&i.lab.st==='post').length;
 const row=(act,ico,t,sub,ex)=>`<button class="setrow" data-act="${act}"${ex||''}><span class="sei">${ico}</span><span class="set"><b>${t}</b><small>${sub}</small></span><span class="sech">${ic('chev')}</span></button>`;
 return `<div class="sthd"><button class="ib" data-act="st_sec" data-p="">${ic('chev')}</button><h2>📣 المحتوى والنشر</h2></div>
 ${pwTodayCard()}${pwStudioCard()}
 ${vwBar('المنصات','nav','cont',VW_NAV,'list')}<div class="${navCls('cont')}">${PLATS.map(p=>row('st_sec',brandIc(p.k),p.t,plCount(p.k)||p.sub,` data-p="pl_${p.k}"`)).join('')}</div>
 <div class="sec"><span>الأدوات</span></div><div class="${navCls('cont')}">${row('st_sec','✨','التوليد بالذكاء','كابشن، كاروسيل، نص ريل، مقال، مخطط محاضرة من الفوائد المحددة',' data-p="gen"')}
 ${row('st_sec','📤','النشر المباشر وسجل ما نُشر','من أي فائدة إلى المنصات مباشرة',' data-p="pub"')}
 ${row('lab_list','💡','أفكار قررتَ نشرها',pq?pq+' فكرة من مختبر الأفكار، وتتقدّم في دفعة الأسبوع':'ما تحوّله في المختبر إلى «منشور» يظهر هنا',' data-s="post"')}
 ${row('st_open','📊','الإحصاءات','المتابعون، والإرسال لكل 1000 وصول، والأفضل والأضعف، وتجربة الأوقات')}
 ${row('pub_doc','📜','سياسة النشر ومنهجيته','المحاور ونسبها، الجدول والأوقات، الضوابط التحريرية')}
 ${row('set_sec','🔗','الحسابات المربوطة','ربط إنستغرام وإكس للنشر المباشر، وحالة الربط',' data-p="svc"')}</div>`}
async function pwResume(){const w=pwCur();if(!w||PW_BUSY||!S.aiOn)return;const L=w.slots.filter(s=>s.id&&(s.st==='gen'||s.st==='err'));if(!L.length)return;PW_BUSY=true;try{for(const s of L)await pwGen(w.k,s.d)}finally{PW_BUSY=false}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(()=>{try{pwResume()}catch(e){}},1500)});
function pwAuto(){if(!S.aiOn||!cloud||!user||PW_BUSY||PREFS.pwAuto===false)return;if(pwCur()){pwResume();return}if(!S.items.some(pwOk))return;pwBuild()}
function pwInbox(){const w=pwCur(),R=[];if(!w){if(S.aiOn&&S.items.length)R.push({cat:'lib',pri:4,ic:'✍️',lab:'جهّز دفعة منشورات الأسبوع',v:null,act:'pw_open',k:''});return R}
 const dr=w.slots.filter(s=>s.st==='draft').length;if(dr)R.push({cat:'lib',pri:3,ic:'✍️',lab:'منشورات الأسبوع بانتظار اعتمادك',v:dr,act:'pw_open',k:''});
 const td=w.slots.find(s=>dayKey(pwDate(w,s.d))===dayKey(Date.now())&&(s.st==='ok'||s.st==='draft'));if(td)R.push({cat:'me',pri:2,ic:'📣',lab:'منشور اليوم: '+PW_FMT[td.f][1]+' · '+PW_PIL[td.p][1],v:null,act:'pw_slot_or',k:String(td.d)});return R}
function pwArchive(w,s){const src=S.items.find(x=>x.id===s.id);if(!src||!s.tx)return null;const tx=s.tx,dt=pwDate(w,s.d);
 const parts=[tx.ig||''];if(s.f==='car'&&tx.slides&&tx.slides.length)parts.push('## شرائح الكاروسيل\n'+tx.slides.map((x,k)=>`${toArD(k+1)}. **${x.t}** — ${x.b}`).join('\n'));if(s.f==='reel'&&tx.reel)parts.push('## نص الريلز\n'+tx.reel);
 if(tx.fb)parts.push('## فيسبوك\n'+tx.fb);if(tx.x)parts.push('## إكس\n'+tx.x.split(/\n\s*---\s*\n/).map(t=>'- '+t.replace(/\n+/g,' ')).join('\n'));if(tx.wa)parts.push('## قناة «مودة ورحمة»\n'+tx.wa);
 const text=parts.filter(Boolean).join('\n\n---\n\n');const title=(src.title||autoTitle(src.text))+' · منشور '+nf({day:'numeric',month:'short'}).format(dt);
 let a=s.arc&&S.items.find(x=>x.id===s.arc);
 if(a){Object.assign(a,{text,title})}else{a=fix({title,text,field:'مكتبتي الخاصة',notebook:PW_ARC,degree:'تأليفي',type:'أخرى',nat:'fw',icon:'📣',source_app:'pubw',source_ref:w.k+'|'+s.d,tags:['منشور',PW_PIL[s.p][1],PW_FMT[s.f][1]].join('، '),links:[src.id],srs:'susp',stage:'ready'});S.items.push(a);s.arc=a.id}
 if(!(src.links||[]).includes(a.id)){src.links=[...(src.links||[]),a.id]}save();return a}
function pwOfItem(id){const L=[];[PREFS.pubw,...(PREFS.pubHist||[])].filter(Boolean).forEach(w=>w.slots.forEach(s=>{if(s.id===id)L.push({w,s})}));return L}
function pwUse(id){const u=PREFS.pubUsed||(PREFS.pubUsed=[]);if(!u.includes(id))u.push(id);if(u.length>800)u.splice(0,u.length-800)}
Object.assign(A,{pub_doc:()=>window.open(PUB_DOC,'_blank','noopener'),pw_open:()=>sheetWeek(),pw_build:()=>{pwBuild();setTimeout(()=>sheetWeek(),50)},pw_rebuild:()=>{if(!confirm('إعادة تجهيز الدفعة كلها؟ ستُستبدل المسودات غير المعتمدة.'))return;pwBuild(true);setTimeout(()=>sheetWeek(),50)},
 pl_f:d=>{S.plF=d.v;render()},pl_more:(d,el)=>{const c=el&&el.closest?el.closest('.plcap'):document.querySelector('.plcap');if(c)c.classList.toggle('open')},pw_polish:()=>{pwPolishAll().then(()=>{if($('#pwsheet'))sheetWeek();render()})},pw_ok:d=>{const s=pwSlot(pwCur().k,+d.d);s.st='ok';prefsSave();pwRefresh(+d.d);render();toast('اعتُمد ✓')},
 pw_okall:()=>{const w=pwCur();w.slots.forEach(s=>{if(s.st==='draft')s.st='ok'});prefsSave();sheetWeek();render();toast('اعتُمدت الدفعة ✓')},
 pw_done:d=>{const w=pwCur(),s=w&&pwSlot(w.k,+d.d);if(!s)return;s.st='done';s.pat=Date.now();pwUse(s.id);try{pwArchive(w,s)}catch(e){}const i=S.items.find(x=>x.id===s.id);if(i&&i.lab&&i.lab.pubq&&i.lab.st==='post'){i.lab.st='prod';save()}prefsSave();toast('نُشر ✓');sheetWeek();render()},
 pw_skip:d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);s.st='skip';prefsSave();pwRefresh(+d.d);render()},
 pw_re:d=>pwGen(pwCur().k,+d.d),
 pw_swap:async d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);const used=new Set(w.slots.map(x=>x.id).filter(Boolean));const old=s.id;let it=pwPick(s.p,used);if(!it){toast('لا توجد فائدة أخرى مناسبة لهذا المحور');return}s.id=it.id;s.tx=null;s.st='gen';prefsSave();if(!$('#pwsheet'))sheetWeek();else pwRefresh(+d.d);await pwGen(w.k,+d.d)},
 pw_slot:d=>sheetPwSlot(+d.d),pw_slot_or:d=>{const w=pwCur(),s=w&&pwSlot(w.k,+d.k);if(s&&s.tx)sheetPwSlot(+d.k);else sheetWeek()},
 pw_save:d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);pwRead(s);if(d.ok)s.st='ok';prefsSave();toast(d.ok?'حُفظ واعتُمد ✓':'حُفظ ✓');sheetWeek();render()},
 pw_note:async(d,el)=>{const w=pwCur(),s=pwSlot(w.k,+d.d);pwRead(s);const n=($('#pw_note')||{}).value||'';if(!n.trim()){toast('اكتب ملاحظتك أولاً');return}el.disabled=true;el.textContent='يُنفَّذ…';await pwGen(w.k,+d.d,n.trim());const s2=pwSlot(w.k,+d.d);if(s2&&s2.st==='draft'){sheetPwSlot(+d.d);toast('نُفّذت ملاحظاتك ✓')}else{toast('تعذّر التنفيذ');el.disabled=false;el.textContent='نفّذ'}},
 pw_pub:d=>pwPublish(+d.d),
 pw_copy:async d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);pwRead(s);try{await navigator.clipboard.writeText(s.tx[d.k]||'');toast('نُسخ ✓')}catch(e){toast('تعذّر النسخ')}},
 pw_slimg:d=>pwSlideImgs(+d.d),
 pw_slshare:async()=>{const f=window.__pwFiles||[];try{if(navigator.canShare&&navigator.canShare({files:f}))await navigator.share({files:f});else f.forEach(x=>{const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download=x.name;a.click()})}catch(e){}},
 pw_sumcopy:async()=>{try{await navigator.clipboard.writeText($('#pw_sum').value);toast('نُسخ ✓')}catch(e){toast('تعذّر النسخ')}},
 pw_sumshare:async()=>{const t=$('#pw_sum').value;try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);window.open(WA_CH,'_blank')}}catch(e){}},
 i_pw:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const w=pwCur();if(!w){toast('جهّز دفعة الأسبوع أولاً');sheetWeek();return}if(w.slots.some(s=>s.id===i.id)){toast('هي في دفعة هذا الأسبوع');sheetWeek();return}
  const p=pwPil(i)||'val';const free=w.slots.filter(s=>s.st!=='done'&&s.st!=='ok'&&s.st!=='gen');const s=free.find(x=>x.p===p)||free.find(x=>x.st==='empty'||x.st==='skip')||free[0];if(!s){toast('لا مكان: كل منشورات الأسبوع معتمدة');return}
  if(!confirm(`تضعها في منشور ${PW_DAYS[s.d]} (${PW_PIL[s.p][1]} · ${PW_FMT[s.f][1]}) بدل ما فيه؟`))return;s.id=i.id;s.tx=null;s.st='gen';prefsSave();sheetWeek();pwGen(w.k,s.d)}});

/* ---------- إحصاءات المنشورات (v1.91) — المؤشرات من «سياسة النشر ومنهجيته» ---------- */
let STB=null,STBUSY=false;
const stNum=n=>n==null||isNaN(n)?'—':new Intl.NumberFormat('en',{maximumFractionDigits:n<10?1:0}).format(n);
const stAvg=a=>{a=a.filter(x=>x!=null&&!isNaN(x));return a.length?a.reduce((s,x)=>s+x,0)/a.length:null};
const sendsK=m=>m&&m.reach?(m.shares||0)/m.reach*1000:null;
async function stLoad(withX){if(STBUSY)return;STBUSY=true;try{
 let posts=[];try{const {data}=await sb.from('social_posts').select('platform,post_id,item_id,url,created_at').order('created_at',{ascending:false}).limit(200);posts=data||[]}catch(e){}
 const xids=posts.filter(p=>p.platform==='x').map(p=>p.post_id).slice(0,50);
 const r=await socApi('stats',{ig:true,x:!!withX,xids});
 const st=PREFS.stats||(PREFS.stats={hist:[]});st.at=Date.now();st.posts=posts.map(p=>({pl:p.platform,pid:p.post_id,item:p.item_id,url:p.url,ts:p.created_at}));
 if(r.ig&&!r.ig.err){st.ig=r.ig}else if(r.ig)st.igErr=r.ig.err;
 if(r.x&&!r.x.err){st.x=r.x;st.xAt=Date.now()}else if(r.x)st.xErr=r.x.err;
 if(r.ig&&!r.ig.err)delete st.igErr;if(r.x&&!r.x.err)delete st.xErr;
 const k=dayKey(Date.now()),h=st.hist.find(x=>x.d===k)||(st.hist.push({d:k}),st.hist[st.hist.length-1]);if(st.ig&&st.ig.acc)h.ig=st.ig.acc.followers;if(st.x&&st.x.acc)h.x=st.x.acc.followers;
 if(st.hist.length>400)st.hist.splice(0,st.hist.length-400);prefsSave()}catch(e){toast('تعذّر جلب الأرقام: '+(e.message||e))}finally{STBUSY=false}}
function stDelta(k){const H=((PREFS.stats||{}).hist||[]).filter(x=>x[k]!=null);if(H.length<2)return '';const last=H[H.length-1],wk=H.filter(x=>x.d<=dayKey(Date.now()-7*DAY)).pop()||H[0];const d=last[k]-wk[k];return d?`<small class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} ${stNum(Math.abs(d))} خلال ${wk===H[0]&&H[0].d>dayKey(Date.now()-7*DAY)?'المدة المسجلة':'أسبوع'}</small>`:'<small>ثابت</small>'}
function stJoin(){const st=PREFS.stats||{},M=(st.ig&&st.ig.media)||[],P=st.posts||[];
 // ربط منشورات الأسابيع بالوسائط: عبر سجل النشر (item_id) أولاً
 const byPid={};M.forEach(m=>byPid[m.id]=m);const rows=[];
 const weeks=[PREFS.pubw,...(PREFS.pubHist||[])].filter(Boolean);
 weeks.forEach(w=>w.slots.forEach(s=>{if(s.st!=='done')return;const p=P.find(x=>x.pl==='ig'&&x.item===s.id);const m=p&&byPid[p.pid];rows.push({w,s,m,i:S.items.find(x=>x.id===s.id)})}));
 return rows}
function sheetStats(){const st=PREFS.stats||{},ig=st.ig,x=st.x,M=(ig&&ig.media)||[],m30=M.filter(m=>new Date(m.ts)>Date.now()-30*DAY),man=st.man||{};
 const rows=stJoin(),k=(a,f)=>stAvg(a.map(f));
 const best=[...m30].filter(m=>m.reach).sort((a,b)=>sendsK(b)-sendsK(a));
 const pil=Object.keys(PW_PIL).map(p=>{const R=rows.filter(r=>r.s.p===p&&r.m);return [p,R.length,k(R,r=>r.m.reach),k(R,r=>sendsK(r.m))]}).filter(r=>r[1]);
 const fmt=['car','reel','img'].map(t=>{const R=m30.filter(m=>m.type===t&&m.reach);return [t,R.length,k(R,m=>m.reach),k(R,m=>sendsK(m)),k(R,m=>m.saved)]}).filter(r=>r[1]);
 const hr=[['قبل العصر',m=>new Date(m.ts).getHours()<15],['بعد العصر',m=>new Date(m.ts).getHours()>=15]].map(([n,f])=>{const R=m30.filter(m=>m.reach&&f(m));return [n,R.length,k(R,m=>m.reach)]}).filter(r=>r[1]);
 const FN={car:'كاروسيل',reel:'ريلز',img:'صورة'};const mc=(t,v,sub)=>`<div class="stc"><small>${t}</small><b>${v}</b>${sub||''}</div>`;
 const done=rows.slice(0,14);
 openSheet(`<div class="hd" id="stsheet"><h2>📊 إحصاءات المنشورات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote" style="margin:-4px 0 8px">${st.at?'آخر تحديث: '+nf({day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}).format(new Date(st.at)):'لم تُجلب الأرقام بعد'} · المؤشرات بحسب سياسة النشر، والمراجعة شهرية لا يومية</div>
 <div class="row" style="gap:8px;margin-bottom:10px"><button class="btn s" style="flex:1" data-act="st_load" ${STBUSY?'disabled':''}>${STBUSY?'يجلب…':'↻ حدّث أرقام إنستغرام'}</button><button class="btn g" data-act="st_loadx" title="قراءة إكس تستهلك من رصيد X API">↻ إكس</button></div>
 ${st.igErr?`<div class="card warn">⚠️ إنستغرام: ${esc(st.igErr)}</div>`:''}${ig&&ig.insErr?`<div class="card warn">⚠️ عدد المتابعين يصل، أما تفاصيل كل منشور فتحتاج صلاحية «الإحصاءات» في ربط إنستغرام. أعد الربط من الإعدادات وفعّلها إن طلبها منك. (${esc(ig.insErr.slice(0,90))})</div>`:''}${st.xErr?`<div class="card warn">⚠️ إكس: ${esc(st.xErr)}</div>`:''}
 <div class="sec"><span>👥 المتابعون</span></div>
 <div class="stg">${mc('إنستغرام',ig?stNum(ig.acc.followers):'—',stDelta('ig'))}${mc('إكس',x?stNum(x.acc.followers):'—',stDelta('x'))}
  <div class="stc"><small>قناة «مودة ورحمة»</small><input class="f stin" type="number" inputmode="numeric" data-sm="wa" value="${man.wa||''}" placeholder="أدخل العدد"></div><div class="stc"><small>فيسبوك</small><input class="f stin" type="number" inputmode="numeric" data-sm="fb" value="${man.fb||''}" placeholder="أدخل العدد"></div></div>
 <div class="sec"><span>📈 إنستغرام آخر 30 يوماً (${m30.length} منشور)</span></div>
 <div class="stg">${mc('الإرسال لكل 1000 وصول',stNum(k(m30,sendsK)),'<small>المؤشر الرئيس</small>')}${mc('متوسط الوصول',stNum(k(m30,m=>m.reach)))}${mc('متوسط الحفظ',stNum(k(m30,m=>m.saved)))}${mc('متوسط التعليقات',stNum(k(m30,m=>m.com)))}</div>
 ${fmt.length?`<div class="card"><b>حسب الصيغة</b><table class="stt"><tr><th>الصيغة</th><th>عدد</th><th>الوصول</th><th>الإرسال/1000</th><th>الحفظ</th></tr>${fmt.map(r=>`<tr><td>${FN[r[0]]}</td><td>${r[1]}</td><td>${stNum(r[2])}</td><td><b>${stNum(r[3])}</b></td><td>${stNum(r[4])}</td></tr>`).join('')}</table></div>`:''}
 ${pil.length?`<div class="card"><b>حسب المحور</b> <small class="spnote">من منشورات الأسبوع المرتبطة بالنشر المباشر</small><table class="stt"><tr><th>المحور</th><th>عدد</th><th>الوصول</th><th>الإرسال/1000</th></tr>${pil.map(r=>`<tr><td>${PW_PIL[r[0]][0]} ${PW_PIL[r[0]][1]}</td><td>${r[1]}</td><td>${stNum(r[2])}</td><td><b>${stNum(r[3])}</b></td></tr>`).join('')}</table></div>`:''}
 ${hr.length>1?`<div class="card"><b>⏰ تجربة الأوقات</b><table class="stt"><tr><th>الوقت</th><th>عدد</th><th>متوسط الوصول</th></tr>${hr.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${stNum(r[2])}</td></tr>`).join('')}</table><div class="spnote">الحكم بعد 6 أسابيع من التناوب، لا قبلها.</div></div>`:''}
 ${best.length>=4?`<div class="card"><b>🏆 الأفضل والأضعف (الإرسال لكل 1000)</b>${[...best.slice(0,3).map(m=>['▲',m]),...best.slice(Math.max(3,best.length-3)).reverse().map(m=>['▼',m])].map(([t,m])=>`<a class="tkr stlk" href="${esc(m.link||'#')}" target="_blank" rel="noopener"><div class="tkm"><b>${t} ${esc((m.cap||'').split('\n')[0].slice(0,60)||FN[m.type])}</b><small>${FN[m.type]} · وصول ${stNum(m.reach)} · إرسال ${stNum(m.shares)} · حفظ ${stNum(m.saved)}</small></div><span class="stbig">${stNum(sendsK(m))}</span></a>`).join('')}</div>`:''}
 ${x&&x.tweets&&x.tweets.length?`<div class="sec"><span>𝕏 إكس</span></div><div class="stg">${mc('متوسط الردود',stNum(stAvg(x.tweets.map(t=>t.reply_count))),'<small>المؤشر الرئيس</small>')}${mc('متوسط إعادة النشر',stNum(stAvg(x.tweets.map(t=>t.retweet_count))))}${mc('متوسط الإعجاب',stNum(stAvg(x.tweets.map(t=>t.like_count))))}${mc('تغريدات',x.tweets.length)}</div>`:''}
 <div class="sec"><span>✍️ أرقام فيسبوك والقناة</span></div>
 <div class="card"><div class="spnote" style="margin-bottom:6px">فيسبوك وقناة واتساب غير مربوطتين، فاكتب أرقام كل منشور بعد يومين من نشره.</div>
 ${done.length?done.map(r=>{const v=(r.s.mm||{});const inp=(k2,ph)=>`<input class="f stin sm" type="number" inputmode="numeric" data-mk="${r.w.k}|${r.s.d}|${k2}" value="${v[k2]!=null?v[k2]:''}" placeholder="${ph}">`;return `<div class="stm"><b>${PW_DAYS[r.s.d]} ${nf({day:'numeric',month:'short'}).format(pwDate(r.w,r.s.d))} · ${esc(r.i?(r.i.title||autoTitle(r.i.text)):'')}</b><div class="stmi"><span>فيسبوك</span>${inp('fbs','مشاركات')}${inp('fbc','تعليقات')}<span>القناة</span>${inp('wav','مشاهدات')}${inp('war','تفاعلات')}</div></div>`}).join(''):'<div class="spnote">تظهر هنا المنشورات التي ضغطت عليها «✓ نشرتُه».</div>'}</div>
 ${(()=>{const R=rows.filter(r=>r.s.mm);if(!R.length)return '';return `<div class="stg">${mc('فيسبوك: متوسط المشاركات',stNum(k(R,r=>r.s.mm.fbs)),'<small>المؤشر الرئيس</small>')}${mc('فيسبوك: متوسط التعليقات',stNum(k(R,r=>r.s.mm.fbc)))}${mc('القناة: متوسط المشاهدات',stNum(k(R,r=>r.s.mm.wav)),'<small>المؤشر الرئيس</small>')}${mc('القناة: متوسط التفاعلات',stNum(k(R,r=>r.s.mm.war)))}</div>`})()}
 <div class="card"><b>🗓 المراجعة الشهرية</b><div class="spnote">أول سبت من كل شهر مع المراجعة الأسبوعية: أفضل 3 منشورات وأضعف 3، وما الذي نغيّره. ونقارن كل شهر قالبين للمحور نفسه.</div>${S.aiOn&&M.length?`<button class="btn ai w" style="margin-top:8px" data-act="st_ai">${ic('spark')} اقرأ الأرقام واقترح ما نغيّره</button><div id="st_aiout" class="out" style="margin-top:8px;display:none"></div>`:''}</div>`);
 const stSave=debounce(()=>prefsSave(),700);$('#sheet').oninput=ev=>{const t=ev.target;if(!t.classList.contains('stin'))return;const v=t.value===''?null:+t.value;const st2=PREFS.stats||(PREFS.stats={hist:[]});
  if(t.dataset.sm){st2.man=st2.man||{};st2.man[t.dataset.sm]=v;const h=st2.hist.find(x=>x.d===dayKey(Date.now()))||(st2.hist.push({d:dayKey(Date.now())}),st2.hist[st2.hist.length-1]);h[t.dataset.sm]=v}
  else if(t.dataset.mk){const [wk,d,k2]=t.dataset.mk.split('|');const w=[PREFS.pubw,...(PREFS.pubHist||[])].find(x=>x&&x.k===wk);const s=w&&w.slots.find(x=>x.d===+d);if(s){s.mm=s.mm||{};s.mm[k2]=v}}
  stSave()}}
function stMonthly(){const d=new Date();return d.getDay()===6&&d.getDate()<=7&&(PREFS.stRev||'')!==dayKey(Date.now())}
Object.assign(A,{st_open:()=>{sheetStats();const st=PREFS.stats;if(cloud&&user&&(!st||!st.at||Date.now()-st.at>6*36e5))stLoad(false).then(()=>{if($('#stsheet'))sheetStats()})},
 st_load:async(d,el)=>{el.disabled=true;el.textContent='يجلب…';await stLoad(false);sheetStats()},
 st_loadx:async(d,el)=>{if(!confirm('قراءة أرقام إكس تستهلك من رصيد X API. أتابع؟'))return;el.disabled=true;await stLoad(true);sheetStats()},
 st_rev_done:()=>{PREFS.stRev=dayKey(Date.now());prefsSave();render()},
 st_ai:async(d,el)=>{const st=PREFS.stats||{},M=((st.ig&&st.ig.media)||[]).slice(0,30);el.disabled=true;el.textContent='يقرأ الأرقام…';
  try{const R=stJoin().filter(r=>r.m);const t=await ai('statsai',{rows:M.map(m=>`${String(m.ts).slice(0,10)} · ${m.type} · ${m.reach||0} · ${m.shares||0} · ${m.saved||0} · ${m.com} · ${String(m.cap||'').replace(/\s+/g,' ').slice(0,80)}`),extra:R.length?'المحاور: '+R.map(r=>PW_PIL[r.s.p][1]+' ← وصول '+(r.m.reach||0)+'، إرسال '+(r.m.shares||0)).join(' | '):''});
   const o=$('#st_aiout');if(o){o.style.display='block';o.textContent=String(t)}}catch(e){toast('تعذّر: '+e.message)}el.disabled=false;el.textContent='اقرأ الأرقام واقترح ما نغيّره'}});

function studyInit(){if(PREFS.study&&PREFS.study.progs)return PREFS.study;
 const aau={id:'p_'+uid(),uni:'جامعة العين',deg:'بكالوريوس',major:'علم النفس التطبيقي',campus:'حرم أبوظبي',loc:AAU_LOC,tasks:[]};
 const cai={id:'p_'+uid(),uni:'جامعة القاهرة',deg:'دكتوراه',major:'المرافعات المدنية',campus:'',loc:'',thesis:true,tasks:[]};
 const t1={id:'t_'+uid(),prog:aau.id,name:'الفصل الحالي',start:'',end:''};
 (PREFS.courses||[]).forEach(c=>{if(c.prog)return;c.prog=aau.id;c.term=t1.id;c.since=c.since||Date.now();c.slots=c.slots||[];c.att=c.att||{};c.tasks=c.tasks||[];
  if(c.mid)c.tasks.push({id:uid(),k:'mid',t:'اختبار المنتصف',date:c.mid,time:'',st:'todo'});if(c.fin)c.tasks.push({id:uid(),k:'fin',t:'الاختبار النهائي',date:c.fin,time:'',st:'todo'})});
 PREFS.study={v:1,progs:[aau,cai],terms:[t1]};setTimeout(()=>prefsSave(),0);return PREFS.study}
const stProg=id=>(PREFS.study.progs||[]).find(p=>p.id===id);
const stTerm=id=>(PREFS.study.terms||[]).find(t=>t.id===id);
const crsOf=p=>(PREFS.courses||[]).filter(c=>c.prog===p.id);
function crsSync(c){const g=k=>((c.tasks||[]).filter(t=>t.k===k&&t.date).sort((a,b)=>a.date.localeCompare(b.date))[0]||{}).date||'';c.mid=g('mid');c.fin=g('fin')}
const tkDue=t=>new Date(t.date+'T'+(t.time||'09:00')).getTime();
const tkOpen=t=>t.date&&t.st!=='done'&&t.st!=='missed';
function allTasks(){const out=[];if(!PREFS.study)return out;(PREFS.study.progs||[]).forEach(p=>(p.tasks||[]).forEach(t=>out.push({t,p,c:null,sc:'p:'+p.id})));(PREFS.courses||[]).forEach(c=>(c.tasks||[]).forEach(t=>out.push({t,c,p:stProg(c.prog),sc:c.id})));return out}
function scopeList(sc){if(String(sc).startsWith('p:')){const p=stProg(sc.slice(2));return p?(p.tasks=p.tasks||[]):null}const c=(PREFS.courses||[]).find(x=>x.id===sc);return c?(c.tasks=c.tasks||[]):null}
const hm=s=>{const [h,m]=String(s||'0:0').split(':').map(Number);return h*60+(m||0)};
const fmtT=s=>{if(!s)return '';const [h,m]=s.split(':').map(Number);const d=new Date();d.setHours(h,m||0,0,0);return d.toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})};
const fmtD=d=>new Date(d+'T12:00').toLocaleDateString('ar',{weekday:'short',day:'numeric',month:'short'});
const ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function termOk(c,t){const tm=stTerm(c.term);if(!tm)return true;const d=ymd(t);if(tm.start&&d<tm.start)return false;if(tm.end&&d>tm.end)return false;return true}
function sessionsOn(t){const d=new Date(t).getDay(),out=[];(PREFS.courses||[]).forEach(c=>(c.slots||[]).forEach(s=>{if(+s.d===d&&termOk(c,t))out.push({c,s,key:ymd(t)+'@'+s.s})}));return out.sort((a,b)=>hm(a.s.s)-hm(b.s.s))}
function attPending(){if(!PREFS.study)return [];const out=[],now=Date.now();for(let k=0;k<14;k++){const day=sod()-k*DAY;sessionsOn(day).forEach(x=>{const end=day+hm(x.s.e||x.s.s)*6e4;if(end>now)return;if(x.c.since&&end<x.c.since)return;if(!(x.c.att||{})[x.key])out.push(x)})}return out}
function studyCounts(){if(!PREFS.study)return {lec:0,first:'',due:0,att:0};const now=Date.now(),lec=sessionsOn(sod()).filter(x=>sod()+hm(x.s.e||x.s.s)*6e4>now);
 const due=allTasks().filter(x=>tkOpen(x.t)&&tkDue(x.t)<now+3*DAY).length;return {lec:lec.length,first:lec[0]?fmtT(lec[0].s.s):'',due,att:attPending().length}}
function tkRow(x){const t=x.t,k=TK[t.k]||TK.proc,od=tkOpen(t)&&tkDue(t)<Date.now();const st=TST[t.st||'todo'];
 return `<div class="tkr ${t.st||'todo'} ${od?'late':''}"><div class="tkm"><b>${k[0]} ${esc(t.t||k[1])}</b><small>${x.c&&x.showC?esc(x.c.name)+' · ':''}${t.date?fmtD(t.date)+(t.time?' · '+fmtT(t.time):''):'بلا موعد'}${od?' · فات موعده':''}${t.cal?' · 📅':''}</small></div>
 <div class="tks">${['done','doing','missed'].map(s=>`<button class="${t.st===s?'on':''}" data-act="tk_st" data-sc="${esc(x.sc)}" data-id="${t.id}" data-s="${s}" title="${TST[s][1]}">${TST[s][0]} ${TST[s][1]}</button>`).join('')}${t.cal||!t.date?'':`<button data-act="tk_cal" data-sc="${esc(x.sc)}" data-id="${t.id}" title="إلى التقويم">📅</button>`}<button data-act="tk_del" data-sc="${esc(x.sc)}" data-id="${t.id}" title="حذف">${ic('x')}</button></div></div>`}
function tkForm(sc,kinds){const k=sc.replace(/[^a-z0-9]/gi,'');return `<details class="tkf"><summary>➕ أضف موعداً</summary><div class="two"><select id="tk_k_${k}" class="f">${kinds.map(x=>`<option value="${x}">${TK[x][0]} ${TK[x][1]}</option>`).join('')}</select><input id="tk_t_${k}" class="f" placeholder="العنوان (اختياري)"></div>
 <div class="two"><input id="tk_d_${k}" class="f" type="date"><input id="tk_h_${k}" class="f" type="time"></div><label class="pchk"><input type="checkbox" id="tk_c_${k}" checked> أضفه إلى التقويم بتنبيه قبله بيوم وقبله بساعتين</label>
 <button class="btn s w" style="width:100%;margin-top:6px" data-act="tk_add" data-sc="${esc(sc)}" data-kk="${k}">أضف</button></details>`}
function stToday(){const L=sessionsOn(sod());if(!L.length)return '';const now=Date.now();
 return `<div class="card"><b>🎓 محاضرات اليوم</b>${L.map(x=>{const st=(x.c.att||{})[x.key],past=sod()+hm(x.s.e||x.s.s)*6e4<now;return `<div class="tkr"><div class="tkm" data-act="crs_open" data-id="${x.c.id}"><b>${fmtT(x.s.s)}${x.s.e?' – '+fmtT(x.s.e):''} · ${esc(x.c.name)}</b><small>${esc(x.s.room||'')}</small></div>${past||st?attBtns(x):''}</div>`}).join('')}</div>`}
function attBtns(x){const st=(x.c.att||{})[x.key];return `<div class="tks">${[['p','✓ حضرت'],['a','✗ غبت'],['e','عذر']].map(([v,n])=>`<button class="${st===v?'on':''}" data-act="att_set" data-c="${x.c.id}" data-k="${x.key}" data-v="${v}">${n}</button>`).join('')}</div>`}
function stAtt(){const L=attPending();if(!L.length)return '';const by={};L.forEach(x=>{const d=x.key.split('@')[0];(by[d]=by[d]||[]).push(x)});
 return `<div class="card"><b>🗓 متابعة الحضور اليومية</b>${Object.keys(by).sort().reverse().slice(0,5).map(d=>`<div class="attday"><div class="row" style="justify-content:space-between;align-items:center;margin-top:8px"><b>${fmtD(d)}</b><span class="tks"><button data-act="att_day" data-d="${d}" data-v="p">✓ حضرت الكل</button><button data-act="att_day" data-d="${d}" data-v="a">✗ غبت اليوم كله</button><button data-act="att_day" data-d="${d}" data-v="e">عذر لليوم</button></span></div>${by[d].map(x=>`<div class="tkr"><div class="tkm"><b>${esc(x.c.name)}</b><small>${fmtT(x.s.s)}</small></div>${attBtns(x)}</div>`).join('')}</div>`).join('')}<div class="spnote">عند الغياب يُضاف تلقائياً «🔁 تعويض ما فاتني» إلى مواعيد المساق حتى تُتمّه.</div></div>`}
function attMark(c,key,v){c.att=c.att||{};const was=c.att[key];if(was===v){delete c.att[key];return}c.att[key]=v;
 if((v==='a'||v==='e')&&!(c.tasks||[]).some(t=>t.k==='catch'&&t.ref===key)){const d=key.split('@')[0];const nx=ymd(new Date(d+'T12:00').getTime()+DAY);c.tasks=(c.tasks||[]).concat([{id:uid(),k:'catch',t:'تعويض محاضرة '+fmtD(d),date:nx,time:'',st:'todo',ref:key}])}
 if(v==='p')c.tasks=(c.tasks||[]).filter(t=>!(t.k==='catch'&&t.ref===key&&t.st!=='done'))}
function stUpcoming(){const L=allTasks().filter(x=>tkOpen(x.t)).sort((a,b)=>tkDue(a.t)-tkDue(b.t)).filter(x=>tkDue(x.t)<Date.now()+21*DAY);if(!L.length)return '';L.forEach(x=>{x.showC=true;if(!x.c&&x.p)x.c={name:x.p.uni}});return `<div class="card"><b>📌 القادم خلال 3 أسابيع</b>${L.slice(0,12).map(tkRow).join('')}</div>`}
function absInfo(c){const v=Object.values(c.att||{});const a=v.filter(x=>x==='a').length,p=v.filter(x=>x==='p').length,e=v.filter(x=>x==='e').length;return {a,p,e,max:+c.absMax||0}}
function progBlock(p){const C=crsOf(p),T=(PREFS.study.terms||[]).filter(t=>t.prog===p.id);const tasks=(p.tasks||[]).slice().sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));
 const crsRow=c=>{const ab=absInfo(c),nx=(c.tasks||[]).filter(tkOpen).sort((a,b)=>tkDue(a)-tkDue(b))[0];return `<div class="setrow" data-act="crs_open" data-id="${c.id}" style="cursor:pointer"><span class="sei">📘</span><span class="set"><b>${esc(c.name)}${c.code?' <small>'+esc(c.code)+'</small>':''}</b><small>${(c.slots||[]).length?(c.slots||[]).map(s=>WD[s.d]+' '+fmtT(s.s)).join('، '):'بلا جدول محاضرات'}${nx?' · '+(TK[nx.k]||TK.proc)[1]+' '+fmtD(nx.date):''}${ab.a?' · غياب '+ab.a+(ab.max?' من '+ab.max:''):''}</small></span><span class="sech">${ic('chev')}</span></div>`};
 const byTerm=T.map(t=>{const L=C.filter(c=>c.term===t.id);return `<div class="sec" style="margin-top:6px"><span>${esc(t.name)}${t.end?' · حتى '+fmtD(t.end):''}</span><a data-act="term_edit" data-id="${t.id}">تعديل</a></div>${L.map(crsRow).join('')||'<div class="spnote">لا مساقات بعد.</div>'}`}).join('')+(C.filter(c=>!stTerm(c.term)).map(crsRow).join(''));
 return `<details class="card prg" ${S.prgOpen===p.id||(!S.prgOpen&&!p.thesis)?'open':''}><summary><b>🏛 ${esc(p.uni)} › ${esc(p.deg)} › ${esc(p.major)}</b>${p.campus?`<small> · ${esc(p.campus)}</small>`:''}</summary>
 ${p.thesis?`<div class="spnote" style="margin:6px 0">محطات الرسالة ومواعيدها، ولقاءات المشرف، والرسوم والإجراءات.</div>`:byTerm+`<details class="tkf"><summary>➕ مساق جديد</summary><input id="nc_n_${p.id}" class="f" placeholder="اسم المساق"><div class="two"><input id="nc_c_${p.id}" class="f" placeholder="رمز المساق (اختياري)"><select id="nc_t_${p.id}" class="f">${T.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}<option value="__new">فصل جديد…</option></select></div><button class="btn s w" style="width:100%;margin-top:6px" data-act="nc_add" data-p="${p.id}">أضف المساق</button></details>`}
 <div class="sec" style="margin-top:8px"><span>${p.thesis?'المحطات والمواعيد':'الرسوم والإجراءات'}</span></div>${tasks.map(t=>tkRow({t,p,c:null,sc:'p:'+p.id})).join('')||'<div class="spnote">لا مواعيد بعد.</div>'}${tkForm('p:'+p.id,p.thesis?TK_TH:TK_PRG)}
 <div class="row" style="justify-content:flex-end;margin-top:6px"><a class="spnote" style="cursor:pointer" data-act="prg_edit" data-id="${p.id}">تعديل البرنامج</a></div></details>`}
function lnCrs(){studyInit();const C=PREFS.courses||[];if(S.crs){const c=C.find(x=>x.id===S.crs);if(c)return crsView(c);S.crs=null}
 return `${stToday()}${stAtt()}${stUpcoming()}${PREFS.study.progs.map(progBlock).join('')}
 <div class="card"><b>⬆ ارفع الخطة الدراسية أو جدول الفصل</b><div class="spnote" style="margin:4px 0 8px">صورة أو PDF؛ يستخرج التطبيق المساقات وأيام المحاضرات وساعاتها والاختبارات، ثم تراجعها قبل اعتمادها.</div>
 <select id="sp_p" class="f">${PREFS.study.progs.filter(p=>!p.thesis).map(p=>`<option value="${p.id}">${esc(p.uni)} › ${esc(p.deg)} › ${esc(p.major)}</option>`).join('')}</select>
 <label class="btn ai w" style="display:block;text-align:center;width:100%;margin-top:8px;cursor:pointer" id="sp_lbl">${ic('spark')} اختر الملف<input id="sp_f" type="file" accept="image/*,application/pdf" hidden></label></div>
 <details class="card"><summary><b>➕ برنامج دراسي جديد</b></summary><label class="l">الجامعة</label><input id="np_u" class="f"><div class="two"><div><label class="l">الدرجة</label><select id="np_d" class="f">${DEGS.map(d=>`<option>${d}</option>`).join('')}</select></div><div><label class="l">التخصص</label><input id="np_m" class="f"></div></div>
 <label class="l">الحرم أو العنوان (لتذكير وقت المغادرة)</label><input id="np_l" class="f"><label class="pchk"><input type="checkbox" id="np_th"> برنامج بالرسالة (محطات بدل مساقات)</label><button class="btn s w" style="width:100%;margin-top:8px" data-act="np_add">أضف البرنامج</button></details>`}
function crsView(c){const L=crsItems(c),cards=L.reduce((n,i)=>n+(i.qa||[]).length,0),q=(PREFS.quizLog||[]).find(l=>l.sc==='crs:'+c.id);const m=mastery(L);const p=stProg(c.prog),ab=absInfo(c);
 const pend=attPending().filter(x=>x.c.id===c.id);const tasks=(c.tasks||[]).slice().sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));
 const shOpts=()=>{const cnt={};LN_POOL().forEach(i=>{const k=i.field+'|'+(i.notebook||'');cnt[k]=(cnt[k]||0)+1});return `<option value="">— بلا رف —</option>`+Object.entries(cnt).sort((a,b)=>a[0].localeCompare(b[0],'ar')).map(([k,n])=>`<option value="${esc(k)}" ${k===c.f+'|'+(c.nb||'')?'selected':''}>${esc(k.replace('|',' › '))} (${n})</option>`).join('')};
 return `<div class="sthd"><button class="ib" data-act="crs_back">${ic('chev')}</button><h2>📘 ${esc(c.name)}</h2></div>${p?`<div class="spnote" style="margin:-6px 0 8px">${esc(p.uni)} › ${esc(p.major)}${stTerm(c.term)?' › '+esc(stTerm(c.term).name):''}${c.inst?' · '+esc(c.inst):''}</div>`:''}
 <div class="card"><b>🗓 المحاضرات</b>${(c.slots||[]).map((s,k)=>`<div class="tkr"><div class="tkm"><b>${WD[s.d]} · ${fmtT(s.s)}${s.e?' – '+fmtT(s.e):''}</b><small>${esc(s.room||'')}${s.cal?' · 📅 في التقويم':''}</small></div><div class="tks"><button data-act="sl_del" data-id="${c.id}" data-k="${k}">${ic('x')}</button></div></div>`).join('')||'<div class="spnote">أضف أيام المحاضرات وساعاتها.</div>'}
 <details class="tkf"><summary>➕ محاضرة أسبوعية</summary><div class="two"><select id="sl_d" class="f">${WD.map((n,k)=>`<option value="${k}">${n}</option>`).join('')}</select><input id="sl_r" class="f" placeholder="القاعة أو أونلاين"></div><div class="two"><input id="sl_s" class="f" type="time"><input id="sl_e" class="f" type="time"></div><button class="btn s w" style="width:100%;margin-top:6px" data-act="sl_add" data-id="${c.id}">أضف</button></details>
 ${(c.slots||[]).some(s=>!s.cal)?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="sl_cal" data-id="${c.id}">📅 أضف المحاضرات إلى التقويم (تتكرر أسبوعياً، بتنبيه قبلها بـ30 دقيقة)</button>`:''}
 <div class="kv" style="margin-top:8px"><span>الحضور</span><span>حضرت ${ab.p} · غبت ${ab.a}${ab.max?' من '+ab.max+' مسموح':''} · بعذر ${ab.e}</span></div>${ab.max&&ab.a>=ab.max-1?`<div class="cfw" style="margin-top:4px">⚠️ ${ab.a>=ab.max?'تجاوزت':'اقتربت من'} حد الغياب المسموح</div>`:''}
 ${pend.map(x=>`<div class="tkr"><div class="tkm"><b>${fmtD(x.key.split('@')[0])} · ${fmtT(x.s.s)}</b><small>لم يُسجَّل</small></div>${attBtns(x)}</div>`).join('')}</div>
 <div class="card"><b>📌 الواجبات والاختبارات</b>${tasks.map(t=>tkRow({t,c,sc:c.id})).join('')||'<div class="spnote">لا مواعيد بعد.</div>'}${tkForm(c.id,TK_CRS)}</div>
 <div class="card srsst"><div><b>${L.length}</b><span>فائدة</span></div><div><b>${cards}</b><span>بطاقة</span></div><div><b>${m}%</b><span>الإتقان</span></div><div><b>${q?q.pct+'%':'—'}</b><span>آخر اختبار</span></div></div>
 ${L.length?`<div class="two"><button class="btn s" data-act="crs_quiz" data-id="${c.id}" data-f="mid">📝 محاكاة المنتصف</button><button class="btn s" data-act="crs_quiz" data-id="${c.id}" data-f="fin">📝 محاكاة النهائي</button></div>
 <div class="two"><button class="btn g" data-act="crs_cards" data-id="${c.id}">🃏 بطاقات المقرر</button><button class="btn g" data-act="crs_case" data-id="${c.id}">⚖️ حالة من المقرر</button></div>
 <div class="two"><button class="btn ai" data-act="crs_ai" data-id="${c.id}" data-m="outline">🗺 مخطط ذهني</button><button class="btn ai" data-act="crs_ai" data-id="${c.id}" data-m="csum">📋 ملخص المقرر</button></div>`:'<div class="spnote">اربط المساق برف فوائده من «إعدادات المساق» لتظهر أدوات المذاكرة والاختبارات.</div>'}
 <div id="crs_st" class="muted"></div>
 ${c.out?`<details class="card" open><summary><b>🗺 المخطط الذهني</b></summary>${ovTree(c.out,0)}</details>`:''}
 ${c.sum?`<details class="card"><summary><b>📋 ملخص المقرر</b></summary><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.sum)}</div><button class="btn g w" style="width:100%;margin-top:8px" data-act="crs_sumsave" data-id="${c.id}">احفظ الملخص كفائدة</button></details>`:''}
 ${L.length?crsPlan(c):''}
 <details class="card"><summary>⚙️ إعدادات المساق</summary><label class="l">الاسم</label><input id="cs_n" class="f" value="${esc(c.name)}"><div class="two"><div><label class="l">الرمز</label><input id="cs_c" class="f" value="${esc(c.code||'')}"></div><div><label class="l">الساعات المعتمدة</label><input id="cs_cr" class="f" type="number" value="${esc(c.cr||'')}"></div></div>
 <div class="two"><div><label class="l">المحاضر</label><input id="cs_i" class="f" value="${esc(c.inst||'')}"></div><div><label class="l">حد الغياب المسموح</label><input id="cs_a" class="f" type="number" min="0" value="${esc(c.absMax||'')}"></div></div>
 <label class="l">الفصل</label><select id="cs_t" class="f">${(PREFS.study.terms||[]).filter(t=>t.prog===c.prog).map(t=>`<option value="${t.id}" ${t.id===c.term?'selected':''}>${esc(t.name)}</option>`).join('')}</select>
 <label class="l">رف الفوائد المرتبط</label><select id="cs_sh" class="f">${shOpts()}</select>
 <div class="two" style="margin-top:8px"><button class="btn s" data-act="crs_upd" data-id="${c.id}">حفظ</button><button class="btn g" data-act="crs_del" data-id="${c.id}">حذف المساق</button></div></details>`}
async function calTo(){await calStatus();const c=CALST||{};if(c.google&&c.google.acc)return 'google';if(c.icloud&&c.icloud.ready)return 'icloud';return null}
async function tkCal(x){const to=await calTo();if(!to)throw new Error('اربط تقويم Google من الإعدادات أولاً');const t=x.t,k=TK[t.k]||TK.proc,exam=['mid','fin','quiz'].includes(t.k);
 const p=x.p||(x.c&&stProg(x.c.prog));const ev={title:`${k[0]} ${t.t&&t.t!==k[1]?k[1]+': '+t.t:k[1]}${x.c?' — '+x.c.name:p?' — '+p.uni:''}`,start:tkDue(t),allDay:!t.time,dur:exam?120:60,alarms:t.time?[1440,120]:[1440],location:exam&&p&&p.loc?p.loc:'',notes:'من «دراستي» في معين المعرفة'};
 const r=await calApi('add',{target:to,event:ev});t.cal=r.id||true;return r}
async function slCal(c){const to=await calTo();if(!to)throw new Error('اربط تقويم Google من الإعدادات أولاً');const p=stProg(c.prog),tm=stTerm(c.term);let n=0;
 for(const s of (c.slots||[])){if(s.cal)continue;let day=sod();if(tm&&tm.start&&new Date(tm.start+'T00:00').getTime()>day)day=new Date(tm.start+'T00:00').getTime();while(new Date(day).getDay()!==+s.d)day+=DAY;
  const until=tm&&tm.end?';UNTIL='+tm.end.replace(/-/g,'')+'T235959Z':'';const loc=/أونلاين|online|zoom|teams/i.test(s.room||'')?'':(p&&p.loc?p.loc:'');
  const ev={title:'🎓 '+c.name+(s.room?' · '+s.room:''),start:day+hm(s.s)*6e4,dur:Math.max(30,hm(s.e||s.s)-hm(s.s))||60,alarms:[30],rrule:'WEEKLY;BYDAY='+WDC[s.d]+until,location:loc,notes:'محاضرة أسبوعية — من «دراستي» في معين المعرفة'};
  await calApi('add',{target:to,event:ev});s.cal=true;n++}return n}
function imgToJpeg(f){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1800/Math.max(im.width,im.height));const cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL('image/jpeg',.85))};im.onerror=rej;im.src=URL.createObjectURL(f)})}
const fileB64=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});
let SP=null;
async function spUpload(f){if(!f)return;const pid=($('#sp_p')||{}).value;const lb=$('#sp_lbl');if(lb)lb.firstChild.textContent='يقرأ الملف… ';
 try{let data,type;if(f.type==='application/pdf'){if(f.size>4e6)throw new Error('الملف أكبر من 4 ميغابايت؛ صوّر الصفحة المهمة بدلاً منه');data=await fileB64(f);type='application/pdf'}else{data=await imgToJpeg(f);type='image/jpeg'}
  const j=parseJSON(await ai('studyplan',{data,type}));if(!j||!(j.courses||[]).length)throw new Error('لم أجد مساقات في الملف');SP={...j,pid};sheetSP()}
 catch(e){toast('تعذّر: '+(e.message||e))}finally{const l=$('#sp_lbl');if(l)l.firstChild.textContent='اختر الملف'}}
function sheetSP(){const j=SP,p=stProg(j.pid),T=(PREFS.study.terms||[]).filter(t=>t.prog===j.pid);
 openSheet(`<div class="hd"><h2>⬆ ما استخرجته من الملف</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote">راجع المساقات وألغِ تحديد ما لا تريده، ثم اعتمد. المساق الموجود بالاسم أو الرمز نفسه تُدمج مواعيده فيه.</div>
 <div class="card"><label class="l" style="margin-top:0">البرنامج</label><div><b>${esc(p.uni)} › ${esc(p.deg)} › ${esc(p.major)}</b></div><label class="l">الفصل</label><select id="sp_t" class="f">${T.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}<option value="__new" ${j.term?'selected':''}>فصل جديد: ${esc(j.term||'…')}</option></select><input id="sp_tn" class="f" style="margin-top:6px" placeholder="اسم الفصل الجديد" value="${esc(j.term||'')}"></div>
 ${(j.courses||[]).map((c,k)=>`<label class="card" style="display:block;cursor:pointer"><input type="checkbox" class="sp_c" data-k="${k}" checked> <b>${esc(c.name||'')}</b> ${c.code?'<small>'+esc(c.code)+'</small>':''}${c.cr?' · '+c.cr+' ساعات':''}${c.year?' · '+esc(c.year):''}
 <div class="spnote">${(c.slots||[]).map(s=>WD[s.d]+' '+fmtT(s.s)+(s.e?'–'+fmtT(s.e):'')+(s.room?' ('+esc(s.room)+')':'')).join('، ')||'بلا محاضرات'}${(c.tasks||[]).length?' · '+(c.tasks||[]).map(t=>(TK[t.k]||TK.proc)[1]+' '+(t.date||'')).join('، '):''}</div></label>`).join('')}
 <button class="btn s w" style="width:100%" data-act="sp_ok">✓ اعتمد واستورد</button>`)}
function spImport(){const j=SP;if(!j)return;let tid=($('#sp_t')||{}).value;if(tid==='__new'){const t={id:'t_'+uid(),prog:j.pid,name:($('#sp_tn').value||j.term||'فصل جديد').trim(),start:'',end:''};PREFS.study.terms.push(t);tid=t.id}
 const ks=[...document.querySelectorAll('.sp_c')].filter(x=>x.checked).map(x=>+x.dataset.k);let nn=0,nm=0;
 ks.forEach(k=>{const s=j.courses[k];if(!s||!s.name)return;const key=x=>String(x||'').replace(/\s/g,'');let c=(PREFS.courses||[]).find(x=>x.prog===j.pid&&((s.code&&key(x.code)===key(s.code))||key(x.name)===key(s.name)));
  const slots=(s.slots||[]).filter(x=>x&&x.s!=null&&x.d!=null).map(x=>({d:+x.d,s:String(x.s).slice(0,5),e:String(x.e||'').slice(0,5),room:String(x.room||'').slice(0,60)}));
  const tasks=(s.tasks||[]).filter(t=>TK[t.k]&&t.date).map(t=>({id:uid(),k:t.k,t:String(t.t||TK[t.k][1]).slice(0,120),date:String(t.date).slice(0,10),time:String(t.time||'').slice(0,5),st:'todo'}));
  if(c){nm++;if(slots.length)c.slots=slots;c.tasks=c.tasks||[];tasks.forEach(t=>{if(!c.tasks.some(x=>x.k===t.k&&x.date===t.date))c.tasks.push(t)});if(s.code&&!c.code)c.code=s.code;if(s.inst&&!c.inst)c.inst=s.inst;if(s.cr&&!c.cr)c.cr=s.cr}
  else{nn++;c={id:uid(),name:String(s.name).slice(0,120),f:'',nb:'',tp:'',prog:j.pid,term:tid,code:String(s.code||'').slice(0,30),cr:s.cr||'',inst:String(s.inst||'').slice(0,80),slots,tasks,att:{},since:Date.now()};PREFS.courses=(PREFS.courses||[]).concat([c])}crsSync(c)});
 SP=null;prefsSave();closeSheet();render();toast(`استُورد ${nn} مساق جديد${nm?' ودُمج '+nm:''} ✓`)}
function sheetPrg(id){const p=stProg(id);if(!p)return;openSheet(`<div class="hd"><h2>تعديل البرنامج</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><label class="l" style="margin-top:0">الجامعة</label><input id="pe_u" class="f" value="${esc(p.uni)}"><div class="two"><div><label class="l">الدرجة</label><select id="pe_d" class="f">${DEGS.map(d=>`<option ${d===p.deg?'selected':''}>${d}</option>`).join('')}</select></div><div><label class="l">التخصص</label><input id="pe_m" class="f" value="${esc(p.major)}"></div></div>
 <label class="l">الحرم</label><input id="pe_c" class="f" value="${esc(p.campus||'')}"><label class="l">العنوان للتقويم (لتذكير وقت المغادرة)</label><input id="pe_l" class="f" dir="ltr" value="${esc(p.loc||'')}"><label class="pchk"><input type="checkbox" id="pe_th" ${p.thesis?'checked':''}> برنامج بالرسالة</label>
 <div class="two" style="margin-top:8px"><button class="btn s" data-act="pe_ok" data-id="${id}">حفظ</button><button class="btn g" data-act="pe_del" data-id="${id}">حذف البرنامج</button></div></div>`)}
function sheetTerm(id){const t=stTerm(id);if(!t)return;openSheet(`<div class="hd"><h2>الفصل الدراسي</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><label class="l" style="margin-top:0">الاسم</label><input id="te_n" class="f" value="${esc(t.name)}"><div class="two"><div><label class="l">البداية</label><input id="te_s" class="f" type="date" value="${esc(t.start||'')}"></div><div><label class="l">النهاية</label><input id="te_e" class="f" type="date" value="${esc(t.end||'')}"></div></div><div class="spnote">تحدّد النهاية آخر تكرار للمحاضرات في التقويم، ولا تُطلب تسجيلات حضور خارج الفصل.</div><button class="btn s w" style="width:100%;margin-top:8px" data-act="te_ok" data-id="${id}">حفظ</button></div>`)}
function tkFind(sc,id){const L=scopeList(sc);if(!L)return null;const t=L.find(x=>x.id===id);if(!t)return null;const c=String(sc).startsWith('p:')?null:(PREFS.courses||[]).find(x=>x.id===sc);return {L,t,c,p:c?stProg(c.prog):stProg(String(sc).slice(2))}}
Object.assign(A,{study_go:()=>{studyInit();S.tab='learn';S.lnSec='crs';S.crs=null;render();window.scrollTo(0,0)},
 tk_add:async(d,el)=>{const k=d.kk,L=scopeList(d.sc);if(!L)return;const date=$('#tk_d_'+k).value;if(!date){toast('حدد التاريخ');return}const t={id:uid(),k:$('#tk_k_'+k).value,t:$('#tk_t_'+k).value.trim(),date,time:$('#tk_h_'+k).value,st:'todo'};if(!t.t)t.t=TK[t.k][1];L.push(t);
  const x=tkFind(d.sc,t.id);if(x.c)crsSync(x.c);prefsSave();if($('#tk_c_'+k).checked){el.disabled=true;el.textContent='يضيفه إلى التقويم…';try{await tkCal(x);prefsSave();toast('أُضيف، وفي التقويم بتنبيه ✓')}catch(e){toast('أُضيف؛ لم يُضف للتقويم: '+e.message)}}else toast('أُضيف ✓');render()},
 tk_st:d=>{const x=tkFind(d.sc,d.id);if(!x)return;x.t.st=x.t.st===d.s?'todo':d.s;prefsSave();render()},
 tk_del:d=>{const x=tkFind(d.sc,d.id);if(!x||!confirm('حذف هذا الموعد؟'+(x.t.cal?'\n(يبقى في التقويم؛ احذفه منه إن أردت)':'')))return;x.L.splice(x.L.indexOf(x.t),1);if(x.c)crsSync(x.c);prefsSave();render()},
 tk_cal:async(d,el)=>{const x=tkFind(d.sc,d.id);if(!x)return;el.disabled=true;try{await tkCal(x);prefsSave();toast('أُضيف إلى التقويم ✓');render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false}},
 att_day:d=>{const L=sessionsOn(new Date(d.d+'T12:00').getTime());L.forEach(x=>{if((x.c.att||{})[x.key]!==d.v)attMark(x.c,x.key,d.v)});prefsSave();render();toast(d.v==='p'?'سُجّل حضورك لليوم ✓':d.v==='a'?'سُجّل غياب اليوم، وأُضيف تعويض لكل مساق':'سُجّل العذر لليوم')},
 att_set:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.c);if(!c)return;attMark(c,d.k,d.v);prefsSave();render();const ab=absInfo(c);if(d.v==='a'&&ab.max&&ab.a>=ab.max-1)toast('⚠️ غيابك في '+c.name+': '+ab.a+' من '+ab.max)},
 sl_add:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);const s=$('#sl_s').value;if(!s){toast('حدد وقت البداية');return}c.slots=(c.slots||[]).concat([{d:+$('#sl_d').value,s,e:$('#sl_e').value,room:$('#sl_r').value.trim()}]);c.since=c.since||Date.now();prefsSave();render()},
 sl_del:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);const s=(c.slots||[])[+d.k];if(!s||!confirm('حذف هذه المحاضرة من الجدول؟'+(s.cal?'\n(تبقى في التقويم؛ احذفها منه إن أردت)':'')))return;c.slots.splice(+d.k,1);prefsSave();render()},
 sl_cal:async(d,el)=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);el.disabled=true;el.textContent='يضيف المحاضرات…';try{const n=await slCal(c);prefsSave();toast('أُضيفت '+n+' محاضرة متكررة إلى التقويم ✓');render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false;el.textContent='📅 أضف المحاضرات إلى التقويم'}},
 nc_add:d=>{const p=stProg(d.p);const n=$('#nc_n_'+d.p).value.trim();if(!n){toast('اكتب اسم المساق');return}let tid=$('#nc_t_'+d.p).value;if(tid==='__new'){const nm=(prompt('اسم الفصل الجديد')||'').trim();if(!nm)return;const t={id:'t_'+uid(),prog:p.id,name:nm,start:'',end:''};PREFS.study.terms.push(t);tid=t.id}
  const c={id:uid(),name:n,f:'',nb:'',tp:'',prog:p.id,term:tid,code:$('#nc_c_'+d.p).value.trim(),slots:[],tasks:[],att:{},since:Date.now()};PREFS.courses=(PREFS.courses||[]).concat([c]);prefsSave();S.crs=c.id;render();window.scrollTo(0,0)},
 np_add:()=>{const u=$('#np_u').value.trim(),m=$('#np_m').value.trim();if(!u||!m){toast('اكتب الجامعة والتخصص');return}const deg=$('#np_d').value;const p={id:'p_'+uid(),uni:u,deg,major:m,campus:'',loc:$('#np_l').value.trim(),thesis:$('#np_th').checked,tasks:[]};PREFS.study.progs.push(p);if(!p.thesis)PREFS.study.terms.push({id:'t_'+uid(),prog:p.id,name:'الفصل الحالي',start:'',end:''});prefsSave();S.prgOpen=p.id;render()},
 prg_edit:d=>sheetPrg(d.id),pe_ok:d=>{const p=stProg(d.id);p.uni=$('#pe_u').value.trim()||p.uni;p.deg=$('#pe_d').value;p.major=$('#pe_m').value.trim()||p.major;p.campus=$('#pe_c').value.trim();p.loc=$('#pe_l').value.trim();p.thesis=$('#pe_th').checked;if(!p.thesis&&!(PREFS.study.terms||[]).some(t=>t.prog===p.id))PREFS.study.terms.push({id:'t_'+uid(),prog:p.id,name:'الفصل الحالي',start:'',end:''});prefsSave();closeSheet();render()},
 pe_del:d=>{const p=stProg(d.id);if(!p||!confirm('حذف البرنامج «'+p.uni+' › '+p.major+'» ومساقاته ومواعيده؟ (الفوائد لا تُحذف)'))return;PREFS.study.progs=PREFS.study.progs.filter(x=>x.id!==p.id);PREFS.study.terms=PREFS.study.terms.filter(t=>t.prog!==p.id);PREFS.courses=(PREFS.courses||[]).filter(c=>c.prog!==p.id);prefsSave();closeSheet();render()},
 term_edit:d=>sheetTerm(d.id),te_ok:d=>{const t=stTerm(d.id);t.name=$('#te_n').value.trim()||t.name;t.start=$('#te_s').value;t.end=$('#te_e').value;prefsSave();closeSheet();render()},
 sp_ok:()=>spImport(),
 crs_upd:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);c.name=$('#cs_n').value.trim()||c.name;c.code=$('#cs_c').value.trim();c.cr=$('#cs_cr').value;c.inst=$('#cs_i').value.trim();c.absMax=+$('#cs_a').value||0;c.term=$('#cs_t').value||c.term;const sh=$('#cs_sh').value;if(sh){const [f,nb]=sh.split('|');c.f=f;c.nb=nb||''}else{c.f='';c.nb=''}prefsSave();render();toast('حُفظ ✓')}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='sp_f'){const f=e.target.files[0];e.target.value='';spUpload(f)}});

Object.assign(A,{crs_open:d=>{S.crs=d.id;render();window.scrollTo(0,0)},crs_back:()=>{S.crs=null;render()},
 crs_add:()=>{const n=$('#cr_n').value.trim();if(!n){toast('اكتب اسم المقرر');return}const [f,nb]=$('#cr_sh').value.split('|');const c={id:uid(),name:n,f,nb:nb||'',tp:$('#cr_tp').value.trim(),mid:$('#cr_mid').value,fin:$('#cr_fin').value};
  PREFS.courses=(PREFS.courses||[]).concat([c]);prefsSave();S.crs=c.id;render()},
 
 crs_del:d=>{if(!confirm('حذف المقرر؟ لن تُحذف فوائده.'))return;PREFS.courses=(PREFS.courses||[]).filter(x=>x.id!==d.id);prefsSave();S.crs=null;render()},
 crs_quiz:d=>{S.qzScope='crs:'+d.id;S.qzFmt=d.f;S.qz=null;S.lnSec='quiz';render();window.scrollTo(0,0)},
 crs_cards:d=>{S.cgScope='crs:'+d.id;S.lnSec='cards';render();window.scrollTo(0,0)},
 crs_case:d=>{S.czScope='crs:'+d.id;S.cz=null;S.lnSec='case';render();window.scrollTo(0,0)},
 crs_ai:async(d,el)=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id),L=crsItems(c);if(L.length<3){toast('المقرر فيه فوائد قليلة');return}el.disabled=true;$('#crs_st').textContent=d.m==='outline'?'يبني المخطط الذهني…':'يكتب الملخص…';
  try{const X=excerpts(L,40000,900);const t=await ai(d.m,{name:c.name,items:X.map(x=>({t:x.t}))});if(d.m==='outline'){const o=parseJSON(t);if(!o)throw new Error('تعذّر بناء المخطط');c.out=o}else c.sum=t.trim();prefsSave();render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#crs_st').textContent=''}},
 crs_sumsave:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);sheetCapture(null,{title:'ملخص مقرر '+c.name,text:c.sum,degree:'تلخيص',field:c.f,notebook:c.nb,topic:c.tp||'',stage:'edited'})},
 crs_cal:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id),ex=crsNextExam(c);if(ex)sheetEvent({title:'اختبار '+ex.n+' — '+c.name,date:ex.t})}});

// ---------- 7) خريطة الإتقان ----------
function mastery(L){if(!L.length)return 0;const srs=L.filter(i=>i.srs==='review'&&i.ivl>=21).length/L.length;const C=L.flatMap(i=>i.qa||[]);const cm=C.length?C.filter(c=>(c.b||0)>=4).length/C.length:null;
 return Math.round(100*(cm==null?srs:(srs*0.6+cm*0.4)))}
function lnMast(){const st=srsStats(),P=LN_POOL();const ql=PREFS.quizLog||[],avg=ql.length?Math.round(ql.slice(0,10).reduce((n,l)=>n+l.pct,0)/Math.min(10,ql.length)):null;
 const by={};P.forEach(i=>{const k=i.field+' › '+(i.notebook||'بلا رف');(by[k]=by[k]||[]).push(i)});const rows=Object.entries(by).filter(([k,L])=>L.length>=5).map(([k,L])=>[k,L.length,mastery(L)]).sort((a,b)=>b[1]-a[1]).slice(0,16);
 const bar=(p)=>`<div style="height:8px;border-radius:6px;background:rgba(127,127,127,.18);overflow:hidden;margin-top:4px"><div style="height:100%;width:${p}%;background:var(--primary)"></div></div>`;
 const R=PREFS.reflect||[];
 return `<div class="card srsst"><div><b>${st.streak}</b><span>أيام متتالية</span></div><div><b>${st.mature}</b><span>فوائد راسخة</span></div><div><b>${dueCards().length}</b><span>بطاقة مستحقة</span></div><div><b>${avg==null?'—':avg+'%'}</b><span>متوسط اختباراتك</span></div></div>
 ${(PREFS.courses||[]).length?`<div class="sec"><span>المقررات</span></div><div class="card">${PREFS.courses.map(c=>{const m=mastery(crsItems(c));return `<div style="margin:8px 0"><div class="kv" style="padding:0"><span>🎓 ${esc(c.name)}</span><span>${m}%</span></div>${bar(m)}</div>`}).join('')}</div>`:''}
 <div class="sec"><span>الرفوف</span></div><div class="card">${rows.map(([k,n,m])=>`<div style="margin:8px 0"><div class="kv" style="padding:0"><span>${esc(k)} <small style="color:var(--muted)">(${n})</small></span><span>${m}%</span></div>${bar(m)}</div>`).join('')}</div>
 <div class="spnote">الإتقان: نسبة الفوائد التي ثبتت في المراجعة المتباعدة (تباعدت ثلاثة أسابيع فأكثر)، مع نسبة البطاقات المتقنة. الشعور بالفهم يخدع، والقياس يكشف الحقيقة.</div>
 <div class="card"><b>🪞 تأمل الأسبوع</b><div class="muted" style="font-size:13px;margin:4px 0 8px">ماذا تعلمت هذا الأسبوع؟ وما الذي ما زال غامضاً؟ وما خطتك للأسبوع القادم؟</div><textarea id="rf_t" class="f" rows="4" style="width:100%"></textarea><button class="btn g w" style="width:100%;margin-top:6px" data-act="rf_save">احفظ التأمل</button>
 ${R.slice(0,5).map(r=>`<div style="margin-top:10px;border-top:1px dashed rgba(127,127,127,.3);padding-top:8px"><small class="muted">${new Date(r.at).toLocaleDateString('ar')}</small><div style="white-space:pre-wrap;line-height:1.9">${esc(r.t)}</div></div>`).join('')}</div>`}
Object.assign(A,{rf_save:()=>{const t=$('#rf_t').value.trim();if(!t)return;lnPrefsLog('reflect',{at:Date.now(),t:t.slice(0,3000)},30);render();toast('حُفظ ✓')}});

// ---------- 9) تعلّم كيف تتعلّم ----------
const LSCI_SEED=[
 {id:'s1',t:'اختبر نفسك ووزّع مذاكرتك',find:'تحليل جامع لعشر طرق تعلّم شمل 242 دراسة وجد أن أقوى الطرق أثراً هما المذاكرة الموزعة على أيام والاختبار الذاتي، وأن التظليل والتلخيص أضعفها أثراً.',tip:'بدل إعادة القراءة والتظليل، اختبر نفسك على ما قرأت، ووزّع المراجعة على عدة أيام.',cite:'Donoghue & Hattie، 2021، Frontiers in Education',url:'https://consensus.app/papers/details/w:e8825eed-31f1-4688-8090-61fad5c16a3b/',year:2021,tag:'المراجعة المتباعدة'},
 {id:'s2',t:'الاسترجاع ينفع في الصفوف الحقيقية',find:'مراجعة منهجية لخمسين تجربة في المدارس والصفوف وجدت أن 57% منها أظهرت فائدة متوسطة أو كبيرة للاسترجاع، على اختلاف المراحل والمواد وأشكال الاختبار.',tip:'بعد كل جلسة قراءة، أغلق الكتاب واكتب أهم ما تذكره، ثم قارنه بالأصل.',cite:'Agarwal وآخرون، 2021، Educational Psychology Review',url:'https://consensus.app/papers/details/w:d75ede03-68ab-4a33-86db-d4049f68e80c/',year:2021,tag:'الاسترجاع'},
 {id:'s3',t:'الجهد الذهني شرط الفائدة',find:'تحليل جامع لـ53 دراسة صفية وجد آثاراً إيجابية للاسترجاع والتوزيع والتداخل، لكنها لا تظهر بثبات إلا إذا استُثيرت عمليات التذكر فعلاً أثناء التدريب، وتتأثر بالتغذية الراجعة.',tip:'لا تكشف الجواب سريعاً؛ حاول التذكر بجد أولاً، ثم صحّح نفسك فوراً.',cite:'Ruitenburg وآخرون، 2026، Educational Psychology Review',url:'https://consensus.app/papers/details/w:08a94097-7a5b-468e-b319-4fa0764eadcb/',year:2026,tag:'الاسترجاع'},
 {id:'s4',t:'ست استراتيجيات ثبتت بالبحث',find:'مراجعة تعليمية لخلاصة عقود من البحث تحدد ست استراتيجيات مدعومة بقوة: المذاكرة الموزعة، والتداخل، والاسترجاع، والتوسيع بالسؤال عن لماذا وكيف، والأمثلة الملموسة، والجمع بين اللفظ والصورة.',tip:'لكل مفهوم جديد: اسأل لماذا هو كذلك، وهات له مثالاً من واقعك، وارسمه في مخطط.',cite:'Weinstein وآخرون، 2018، Cognitive Research: Principles and Implications',url:'https://consensus.app/papers/details/w:be0abde1-d6bd-4855-be17-dcf8daccf73a/',year:2018,tag:'التعلم الذاتي'},
 {id:'s5',t:'التداخل بين الموضوعات: متى ينفع؟',find:'تحليل جامع لـ59 دراسة وجد أثراً متوسطاً لخلط أنواع المسائل والأمثلة بدل تجميعها، أقوى مع المواد المتشابهة بين الفئات والمعقدة، وغير حاسم مع النصوص الشرحية.',tip:'اخلط في اختبارك الذاتي مسائل من أبواب متشابهة (مثل أنواع الفرقة أو الحضانة) ليتدرب ذهنك على التمييز بينها.',cite:'Brunmair & Richter، 2019، Psychological Bulletin',url:'https://consensus.app/papers/details/w:26bb7cec-0325-46d2-b3e6-7bd28b340c65/',year:2019,tag:'المراجعة المتباعدة'},
 {id:'s6',t:'لماذا لا نستعمل الطرق الفعالة؟',find:'مراجعة في Nature Reviews Psychology تبين أن المتعلمين يقلّ استعمالهم للتوزيع والاسترجاع بسبب تصورات خاطئة عن التعلم وطبيعة هذه الطرق المخالفة للحدس، وتؤكد أهمية الوعي بما وراء المعرفة.',tip:'إذا شعرت أن المراجعة سهلة ومريحة فاحذر؛ الصعوبة المعقولة علامة تعلّم حقيقي.',cite:'Carpenter وآخرون، 2022، Nature Reviews Psychology',url:'https://consensus.app/papers/details/w:8b7abddc-f3bf-4487-8185-c46694487418/',year:2022,tag:'التعلم الذاتي'},
 {id:'s7',t:'التوزيع ينفع حتى في الرياضيات',find:'تحليل جامع لتعلم الرياضيات وجد أثراً صغيراً إلى متوسط للمذاكرة الموزعة مقارنة بالمكثفة، بينما لم تكن نتائج الاسترجاع فيها حاسمة لقلة الدراسات.',tip:'في المواد الإجرائية، حلّ مسائل قليلة كل يوم بدل حل كثير منها في جلسة واحدة.',cite:'Murray وآخرون، 2025، Educational Psychology Review',url:'https://consensus.app/papers/details/w:2b4fe717-a922-423e-ac99-d4b24c00feb4/',year:2025,tag:'المراجعة المتباعدة'},
 {id:'s8',t:'الحالات تنمّي التفكير النقدي في فقه الأسرة',find:'دراسة شبه تجريبية على 62 طالباً في مقرر الشريعة الإسلامية والمجتمع، عملوا على حالات في الطلاق والنفقة والحضانة، وجدت تحسناً ملحوظاً في التفكير النقدي وفي الاستدلال القانوني.',tip:'حوّل ما تتعلمه في الأحوال الشخصية إلى حالات: استخرج الوقائع، وكيّفها، واستدل، ثم احكم.',cite:'Keadan، 2026، Education Sciences',url:'https://consensus.app/papers/details/w:59a3ca85-aad7-431d-98f7-54f4e9298bb3/',year:2026,tag:'التعلم الذاتي'},
 {id:'s9',t:'التباعد في المقررات الجامعية: النتائج متفاوتة',find:'دراسة على تسعة مقررات جامعية تمهيدية وجدت أثراً موجباً للمراجعة المتباعدة في بعضها دون بعض، ورأت أن طبيعة أنشطة الاسترجاع والتغذية الراجعة قد تحدد الفائدة.',tip:'لا تكتفِ بالمراجعة المتباعدة؛ اجعلها أسئلة إنتاجية (اكتب الجواب) مع تصحيح فوري.',cite:'Bego وآخرون، 2024، International Journal of STEM Education',url:'https://consensus.app/papers/details/w:74a94d0c-1e7d-4018-8ac7-91ae842cb1d2/',year:2024,tag:'المراجعة المتباعدة'}];
const lsciAll=()=>(PREFS.lsci||[]).concat(LSCI_SEED.filter(s=>!(PREFS.lsci||[]).some(x=>x.id===s.id)));
function lnLsci(){const C=lsciAll(),tags=[...new Set(C.map(c=>c.tag).filter(Boolean))],f=S.lsTag||'';const L=C.filter(c=>!f||c.tag===f);
 return `<div class="scroll" style="margin-bottom:8px"><span class="chip ${!f?'on':''}" data-act="ls_tag" data-t="">الكل (${C.length})</span>${tags.map(t=>`<span class="chip ${f===t?'on':''}" data-act="ls_tag" data-t="${esc(t)}">${esc(t)}</span>`).join('')}</div>
 ${S.aiOn?`<button class="btn ai w" style="width:100%;margin-bottom:10px" data-act="ls_ref">${ic('spark')} حدّث بأحدث الدراسات</button><div id="ls_st" class="muted" style="margin:-4px 0 8px;font-size:13px"></div>`:''}
 ${L.map(c=>`<div class="card lsc"><div class="muted" style="font-size:12px">${esc(c.tag||'')}${c.year?' · '+c.year:''}</div><b style="font-size:18px;display:block;margin:4px 0 6px">${esc(c.t)}</b>
 <div style="line-height:1.9">${esc(c.find)}</div><div style="margin-top:8px;line-height:1.9">✅ <b>طبّقها:</b> ${esc(c.tip)}</div>
 <div class="muted" style="font-size:13px;margin-top:8px">📚 ${esc(c.cite)} ${c.url?`· <a href="${esc(c.url)}" target="_blank" rel="noopener" style="color:var(--primary)">الدراسة ↗</a>`:''}</div>
 <div style="margin-top:8px">${c.saved?'<span class="muted" style="font-size:13px">✓ في مكتبتك</span>':`<a data-act="ls_save" data-id="${esc(c.id)}" style="color:var(--primary);cursor:pointer;font-size:14px">＋ احفظ في مكتبتي</a>`}</div></div>`).join('')}
 <div class="spnote">بطاقات مختصرة من دراسات محكّمة في طرق التعلم والحفظ والتذكر. التحديث يبحث عن الجديد ويضيفه دون تكرار، بكلفة قرابة 10 إلى 20 سنتاً.</div>`}
Object.assign(A,{ls_tag:d=>{S.lsTag=d.t;render()},
 ls_ref:async(d,el)=>{el.disabled=true;$('#ls_st').textContent='يبحث في أحدث الدراسات… قد يستغرق دقيقة';
  try{const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode:'lsci',payload:{have:lsciAll().map(c=>c.t+' — '+c.cite)}})});
   const j=await r.json();if(!r.ok)throw new Error(j.error||'خطأ');const N=(j.cards||[]).map(c=>({id:uid(),t:String(c.t).slice(0,140),find:String(c.find).slice(0,600),tip:String(c.tip||'').slice(0,400),cite:String(c.cite||'').slice(0,240),url:c.url,year:c.year,tag:c.tag||'أخرى',ai:1}));
   PREFS.lsci=N.concat(PREFS.lsci||[]).slice(0,150);prefsSave();toast(N.length?'أُضيفت '+N.length+' بطاقة جديدة ✓':'لم أجد دراسات جديدة الآن');render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#ls_st').textContent=''}},
 ls_save:d=>{const c=lsciAll().find(x=>x.id===d.id);if(!c)return;const f='المعارف العامة',nb='علوم التعلّم';
  if(!SHELVES.some(x=>x.n===f)){PREFS.libs=(PREFS.libs||[]).concat([{n:f,e:'🧭',c:'#38BDF8'}]);applyPrefs()}
  PREFS.shelves=PREFS.shelves||{};if(!(PREFS.shelves[f]||[]).includes(nb)){PREFS.shelves[f]=(PREFS.shelves[f]||[]).concat([nb]);applyPrefs()}
  const it=fix({id:uid(),title:c.t,text:c.t+'\n'+c.find+'\n\nطبّقها: '+c.tip,field:f,notebook:nb,degree:'تلخيص',type:'بحث/مقال',created:Date.now(),icon:'🧠',
   sources:[{id:uid(),at:Date.now(),kind:'web',title:c.cite,url:c.url||'',origin:c.ai?'ai':'user',status:c.ai?'suggested':'verified',note:'من «تعلّم كيف تتعلّم»'}],src_state:'searched'});
  S.items.push(it);if(c.ai){c.saved=1}else{PREFS.lsci=(PREFS.lsci||[]).concat([Object.assign({},c,{saved:1})])}prefsSave();save();toast('حُفظت في المعارف العامة › علوم التعلّم ✓');render()}});

// ---------- الصفحة ----------
const LN_SECS=[
 ['rev','🔁','مراجعة اليوم',()=>{const q=srsQueue('');return q.total?q.total+' بطاقة مستحقة اليوم':'أنجزت مراجعة اليوم ✓'}],
 ['cards','🃏','البطاقات',()=>{const n=dueCards().length,a=allCards().length;return a?`${a} بطاقة · ${n} مستحقة`:'ولّد بطاقات سؤال وجواب وفراغات من فوائدك'}],
 ['quiz','📝','الاختبار الذاتي',()=>'اختيار ومقالي، ومحاكاة اختبارات جامعة العين'],
 ['case','⚖️','مختبر الحالات',()=>'وقائع وحالات من فوائدك تحللها ويُقيَّم تحليلك'],
 ['memo','📖','المحفوظات',()=>{const M=memItems();return M.length?`${M.length} نصاً · ${M.filter(i=>(i.mem.due||0)<=Date.now()).length} للتسميع اليوم`:'آيات وأحاديث ومتون تحفظها مقطعاً مقطعاً'}],
 ['crs','🎓','دراستي',()=>{const c=studyCounts();const n=(PREFS.courses||[]).length;return [c.lec?c.lec+' محاضرة اليوم':'',c.due?c.due+' مستحق قريباً':'',n?n+' مساق':'جامعاتك ومساقاتك ومواعيدها'].filter(Boolean).join(' · ')}],
 ['mast','📈','خريطة الإتقان',()=>'ما ثبت عندك وما يحتاج مراجعة، وتأمل الأسبوع'],
 ['lect','🎧','المحاضرات',()=>{const L=lcList(),r=L.filter(x=>x.st==='rev').length,w=L.filter(x=>['up','stt','ai','rec'].includes(x.st)).length;return L.length?[L.length+' محاضرة',r?r+' بانتظار مراجعتك':'',w?w+' قيد المعالجة':''].filter(Boolean).join(' · '):'سجّل المحاضرة أو ارفعها، فتُفرَّغ وتُلخَّص وتُصنع منها بطاقات'}],
 ['lsci','🧠','تعلّم كيف تتعلّم',()=>lsciAll().length+' بطاقة من دراسات التعلم والذاكرة']];
/* ---------- المحاضرات: تسجيل أو رفع، ثم تفريغ (ElevenLabs) وتلخيص وبطاقات (v1.96) ---------- */
const LC_SEG=10*60*1000,LC_PART=45*1024*1024,LC_MAX=300*1024*1024,LC_INF='صندوق الأفكار',LC_INN='المحاضرات';
const LC_ST={rec:['🎙','يُسجَّل الآن'],up:['⬆','يُرفع التسجيل'],stt:['✍️','يُفرَّغ'],tx:['📄','فُرِّغ'],ai:['✨','يُلخَّص'],rev:['👀','بانتظار مراجعتك'],done:['✓','في المكتبة'],err:['⚠️','تعذّر']};
const LC_OKM=['audio/mp4','audio/m4a','audio/x-m4a','audio/aac','audio/webm','audio/ogg','audio/mpeg','audio/wav','video/mp4','video/quicktime','video/webm'];
let LCREC=null,LCQ=Promise.resolve(),LCBUSY={},LCKEY=null;
const LC_MODE={ideas:['💡','ملخص الأفكار والفوائد','للمضمون: الأفكار الرئيسة والفوائد، مع بطاقات المراجعة'],full:['🧭','ملخص شامل','لفهم المحاضرة ومحاضرها: تقسيمها، وأسلوب العرض، والأدلة والحقائق، مع الأفكار والفوائد'],raw:['📄','تفريغ كامل فقط','النص كاملاً منقّحاً، ثم تطلب منه ما تريد متى شئت']};
const lcModeSel=(name,cur)=>`<div class="lcmode">${Object.entries(LC_MODE).map(([k,[e,t,d]])=>`<label class="lcm"><input type="radio" name="${name}" value="${k}" ${k===cur?'checked':''}><span><b>${e} ${t}</b><small>${d}</small></span></label>`).join('')}</div>`;
const lcModeOf=name=>(document.querySelector('input[name='+name+']:checked')||{}).value||'ideas';
const lcList=()=>PREFS.lects||(PREFS.lects=[]);
const lcGet=id=>lcList().find(x=>x.id===id);
const lcT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
function lcUpd(L,patch){Object.assign(L,patch||{});prefsSave();const sh=$('#lcsheet');if(sh&&sh.dataset.id===L.id&&!(L.st==='rev'&&$('#lc_f')))sheetLect(L.id);if(S.tab==='learn'&&S.lnSec==='lect'&&!$('#sheet.on'))render()}
/* حفظ مؤقت للتسجيل في الجهاز حتى يكتمل رفعه */
const lcDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('moeen-lect',1);r.onupgradeneeded=()=>r.result.createObjectStore('b');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function idbDo(mode,fn){const d=await lcDB();return new Promise((ok,no)=>{const t=d.transaction('b',mode);const st=t.objectStore('b');let out;const q=fn(st);if(q)q.onsuccess=()=>{out=q.result};t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error)})}
const idbPut=(k,v)=>idbDo('readwrite',st=>st.put(v,k)),idbGet=k=>idbDo('readonly',st=>st.get(k)),idbDel=k=>idbDo('readwrite',st=>st.delete(k)),idbKeys=()=>idbDo('readonly',st=>st.getAllKeys());
function lcMime(t){const b=String(t||'').split(';')[0].toLowerCase();return LC_OKM.includes(b)?b:'audio/mp4'}
function lcExt(t,name){const m=String(name||'').match(/\.([a-z0-9]{2,5})$/i);if(m)return m[1].toLowerCase();const b=lcMime(t);return b.includes('webm')?'webm':b.includes('mpeg')?'mp3':b.includes('wav')?'wav':b.includes('ogg')?'ogg':b.includes('quicktime')?'mov':b.startsWith('video')?'mp4':'m4a'}
async function lcKey(){if(LCKEY!==null)return LCKEY;try{const {data}=await sb.auth.getSession();const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'ping'})});const j=await r.json();LCKEY=!!j.ready}catch(e){LCKEY=false}return LCKEY}
function lcInbox(){PREFS.shelves=PREFS.shelves||{};const L=PREFS.shelves[LC_INF]=PREFS.shelves[LC_INF]||[];if(!L.includes(LC_INN)){L.push(LC_INN);applyPrefs();prefsSave()}}
function lcNew(o){const L=Object.assign({id:'lc'+uid(),t:'',by:'',dt:new Date().toISOString().slice(0,10),src:'file',keep:false,st:'up',segs:[],prog:'',err:'',res:null,ids:[],txId:'',created:Date.now()},o);lcList().unshift(L);prefsSave();return L}
/* الرفع: الملف الكبير يُقسَّم أجزاءً دون حد المخزن، ويجمعها الخادم */
async function lcUpBlob(L,k,blob,name){const seg=L.segs[k]=L.segs[k]||{k,parts:[],mime:lcMime(blob.type),ext:lcExt(blob.type,name),size:blob.size,up:false,tx:false};
 const n=Math.max(1,Math.ceil(blob.size/LC_PART));
 for(let j=seg.parts.length;j<n;j++){const part=blob.slice(j*LC_PART,Math.min(blob.size,(j+1)*LC_PART));const p=`${user.id}/lect/${L.id}/${k}-${j}.${seg.ext}`;let ok=false,er='';
  for(let t=0;t<3&&!ok;t++){const {error}=await sb.storage.from('media').upload(p,part,{contentType:seg.mime,upsert:true});if(!error)ok=true;else{er=error.message;await new Promise(r=>setTimeout(r,1500*(t+1)))}}
  if(!ok)throw new Error('تعذّر رفع جزء من التسجيل: '+er);seg.parts.push(p);if(n>1)lcUpd(L,{prog:`رُفع ${j+1} من ${n} أجزاء`})}
 seg.up=true;prefsSave();return seg}
async function lcFlushIDB(L){const ks=(await idbKeys().catch(()=>[])).filter(k=>String(k).startsWith(L.id+':')).sort((a,b)=>+String(a).split(':')[1]-+String(b).split(':')[1]);
 for(const key of ks){const k=+String(key).split(':')[1];const v=await idbGet(key);if(v&&v.blob){await lcUpBlob(L,k,v.blob,v.name);await idbDel(key)}}}
/* التفريغ */
function lcTxItem(L){let i=L.txId&&S.items.find(x=>x.id===L.txId);if(!i){lcInbox();i=fix({title:'التفريغ الكامل: '+(L.t||'محاضرة'),text:'',field:LC_INF,notebook:LC_INN,type:'محاضرة',degree:'نص منقول',source:L.t||'',author:L.by||'',source_app:'lect',source_ref:L.id,created:Date.now(),next:Date.now()});S.items.push(i);L.txId=i.id}return i}
async function lcStt(L){if(LCBUSY[L.id])return;LCBUSY[L.id]=1;try{await lcFlushIDB(L);
 if(!(await lcKey())){lcUpd(L,{st:'err',err:'مفتاح ElevenLabs غير مضبوط بعد في Vercel (ELEVENLABS_API_KEY). أضفه ثم اضغط «أعد المحاولة».'});return}
 const segs=L.segs.filter(s=>s&&s.up);if(!segs.length){lcUpd(L,{st:'err',err:'لا يوجد تسجيل مرفوع لهذه المحاضرة.'});return}
 const it=lcTxItem(L);let off=segs.filter(s=>s.tx).reduce((a,s)=>a+(s.dur||0),0);
 for(const s of segs){if(s.tx)continue;lcUpd(L,{st:'stt',prog:segs.length>1?`يُفرَّغ الجزء ${s.k+1} من ${segs.length}`:'يُفرَّغ التسجيل… قد يستغرق دقيقة أو أكثر',err:''});
  const {data:su,error:se}=await sb.storage.from('media').createSignedUrls(s.parts,3600);if(se)throw new Error(se.message);
  const {data}=await sb.auth.getSession();const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:su.map(x=>x.signedUrl),name:`lecture.${s.ext}`,mime:s.mime})});
  const j=await r.json().catch(()=>({error:'رد غير مفهوم ('+r.status+')'}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح ElevenLabs غير مضبوط في Vercel':j.error||'تعذّر التفريغ');
  const many=(j.spk||0)>1,sp={};let n=0;const lab=x=>{if(!many||!x)return '';if(!sp[x])sp[x]=++n;return 'المتحدث '+sp[x]+': '};
  const txt=(j.segs&&j.segs.length?j.segs.map(p=>lab(p.s)+p.x):[j.text]).join('\n\n');
  it.text=(it.text?it.text+'\n\n':'')+(segs.length>1?`⏱ ${lcT(off)}\n\n`:'')+txt;
  (L.marks||[]).forEach(m=>{if(m<off-1||m>off+(j.dur||0)+1)return;const near=(j.segs||[]).filter(p=>off+p.t>=m-45&&off+p.t<=m+8).map(p=>p.x).join(' ').slice(-700);if(near){L.markTx=(L.markTx||[]).filter(x=>x.t!==m).concat([{t:m,at:lcT(m),x:near}])}});
  off+=j.dur||0;s.dur=j.dur||0;s.tx=true;save();prefsSave()}
 if(!L.keep){const ps=segs.flatMap(s=>s.parts);if(ps.length)sb.storage.from('media').remove(ps);segs.forEach(s=>{s.parts=[];s.gone=true})}
 else{it.media=(it.media||[]).concat(segs.filter(s=>s.parts.length===1).map(s=>({k:'aud',p:s.parts[0],s:s.size,n:''})));save()}
 lcUpd(L,{st:'tx',prog:'',err:''});LCBUSY[L.id]=0;await lcAfterTx(L)}
 catch(e){lcUpd(L,{st:'err',err:String(e.message||e)})}finally{LCBUSY[L.id]=0}}
/* بعد التفريغ: التفريغ الكامل وحده لا يحتاج ذكاءً، وغيره يُلخَّص */
async function lcAfterTx(L){if(L.mode==='raw'){const it=lcTxItem(L);const sg=suggest(String(it.text||'').slice(0,6000))||{};lcUpd(L,{st:'rev',res:{raw:1,place:{field:sg.field||'',notebook:sg.notebook||''}}});toast('🎧 التفريغ جاهز لمراجعتك');return}if(S.aiOn)await lcAI(L)}
/* (ب) تخريج الآيات والأحاديث التي استشهد بها المحاضر */
const lcGrade=g=>/موضوع|باطل|لا أصل|منكر|ضعيف/.test(g||'')?'bad':/صحيح|حسن|إسناده جيد|ثابت/.test(g||'')?'ok':'';
async function lcTakhrij(j){for(const r of (j.refs||[])){try{const L=await srcFetch(r.k==='hadith'?'hadith':'quran',{q:r.x});const m=L&&L[0];if(!m){r.m=null;continue}
 r.m=r.k==='hadith'?{text:String(m.text||'').slice(0,400),src:[m.muhaddith,m.source,m.page].filter(Boolean).join(' · '),grade:m.grade||'',rawi:m.rawi||''}:{text:String(m.text||'').slice(0,400),src:`سورة ${m.surah} ${m.ayah}`,grade:''}}catch(e){r.m=null}}}
const lcRefsMd=refs=>(refs||[]).filter(r=>r.m).map(r=>r.k==='hadith'?`- «${r.x}…»: ${r.m.grade?'**'+r.m.grade+'** — ':''}${r.m.src}${r.m.rawi?' (الراوي: '+r.m.rawi+')':''}`:`- ﴿${r.m.text}﴾ [${r.m.src}]`).join('\n');
/* (ج) مقارنة فوائد المحاضرة بمكتبتك */
async function lcCompare(L,j){const P=S.items.filter(i=>!isVault(i)&&i.source_ref!==L.id&&i.field!==LC_INF);if(!P.length||!(j.fawaid||[]).length)return;
 const cand=[],idx=new Map();(j.fawaid||[]).slice(0,12).forEach(w=>{kwRank(String(w.t||'')+' '+String(w.x||''),P).slice(0,3).forEach(i=>{if(!idx.has(i.id)){idx.set(i.id,cand.length);cand.push(i)}})});
 if(!cand.length)return;const raw=await ai('lectcmp',{fw:j.fawaid.slice(0,12).map((w,k)=>({i:k,t:w.t,x:w.x})),cand:cand.slice(0,40).map((i,n)=>({n,t:i.title||autoTitle(i.text),s:mdPlain(String(i.text||'')).slice(0,260)}))});const o=parseJSON(raw)||{};
 j.cmp={rel:(o.rel||[]).filter(r=>r&&cand[+r.n]&&j.fawaid[+r.f]).slice(0,30).map(r=>({f:+r.f,id:cand[+r.n].id,r:String(r.r||''),why:String(r.why||'').slice(0,200)})),neu:(o.new||[]).map(Number).filter(n=>j.fawaid[n])}}
/* (ط) تسمية المتحدثين في التفريغ */
function lcSpk(L){const it=L.txId&&S.items.find(x=>x.id===L.txId);if(!it)return [];const C={};String(it.text||'').split('\n').forEach(line=>{const m=line.match(/^(المتحدث \d+):/);if(m)C[m[1]]=(C[m[1]]||0)+1});return Object.entries(C).sort((a,b)=>b[1]-a[1])}
function lcSpkBox(L){const sp=lcSpk(L);if(!sp.length)return '';return `<div class="card"><b>🏷 المتحدثون في التفريغ</b><div class="spnote" style="margin:4px 0 6px">سمِّ كل متحدث، فيُستبدل الاسم في التفريغ كله.</div>
 ${sp.map(([a,n],k)=>`<label class="l">${a} <small>(${n} فقرة)</small></label><input class="f lc_sp" data-a="${a}" value="${esc(k===0?(L.by||'المحاضر'):'سائل')}">`).join('')}
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="lc_spk" data-id="${L.id}">طبّق الأسماء</button></div>`}
/* التلخيص والفوائد والبطاقات */
async function lcAI(L){if(LCBUSY[L.id])return;LCBUSY[L.id]=1;try{const it=lcTxItem(L);if(!String(it.text||'').trim()){lcUpd(L,{st:'err',err:'التفريغ فارغ.'});return}
 lcUpd(L,{st:'ai',prog:(L.mode==='full'?'يُعَدّ الملخص الشامل':'يُلخَّص')+' ويُستخرج منه الفوائد والبطاقات… قرابة دقيقة أو دقيقتين',err:''});
 const libs=SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>({n:d.n,nb:nbNames(d.n).filter(x=>!SYS_NB().includes(x))}));
 const P={title:L.t,by:L.by,date:L.dt,text:it.text,libs,cards:true,post:true,mode:L.mode==='full'?'full':'ideas',marks:L.markTx||[]};let j=null;
 for(let t=0;t<2&&!j;t++){try{j=parseJSON(await ai('lectsum',P))}catch(e){if(t)throw e}}
 if(!j||!j.summary)throw new Error('رد غير مفهوم من الذكاء');
 const cl=a=>Array.isArray(a)?a:[];j.fawaid=cl(j.fawaid).filter(x=>x&&(x.t||x.x)).slice(0,20);j.cards=cl(j.cards).filter(c=>c&&c.q&&c.a).slice(0,20);j.quiz=cl(j.quiz).filter(q=>q&&q.q&&Array.isArray(q.o)&&q.o.length>1).slice(0,10);
 if(!L.t&&j.title)L.t=String(j.title).slice(0,160);it.title='التفريغ الكامل: '+(L.t||j.title||'محاضرة');save();
 j.refs=cl(j.refs).filter(x=>x&&x.x).slice(0,12).map(x=>({k:/hadith|حديث/i.test(x.k)?'hadith':'ayah',x:String(x.x).slice(0,160)}));
 lcUpd(L,{prog:'يُخرَّج ما استشهد به ويُقارن بمكتبتك…'});await Promise.all([lcTakhrij(j).catch(()=>{}),lcCompare(L,j).catch(()=>{})]);
 lcUpd(L,{st:'rev',res:j,prog:''});toast('🎧 المحاضرة جاهزة لمراجعتك')}
 catch(e){lcUpd(L,{st:'err',err:String(e.message||e),aiErr:1})}finally{LCBUSY[L.id]=0}}
/* التسجيل من التطبيق: أجزاء كل 10 دقائق تُحفظ وتُرفع فوراً */
async function lcRecStart(L){if(!navigator.mediaDevices||!window.MediaRecorder){toast('التسجيل غير مدعوم في هذا المتصفح');return}
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}})}catch(e){toast('لم يُسمح باستعمال الميكروفون');lcUpd(L,{st:'err',err:'لم يُسمح باستعمال الميكروفون. اسمح به من إعدادات الآيفون ثم أعد المحاولة.'});return}
 const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x))||'';
 LCREC={L,stream,mt,k:L.segs.length,segT0:Date.now(),acc:0,run:Date.now(),paused:false,saved:0,rec:null,stopping:false,lock:null,marks:(L.marks||[]).slice()};
 const mk=()=>{const R=LCREC;const chunks=[];const rec=new MediaRecorder(R.stream,mt?{mimeType:mt,audioBitsPerSecond:64000}:{});rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{const blob=new Blob(chunks,{type:rec.mimeType||mt||'audio/mp4'});const k=R.k++;if(blob.size>2000){const key=L.id+':'+k;LCQ=LCQ.then(()=>idbPut(key,{blob,name:'rec.'+lcExt(blob.type)}).catch(()=>{})).then(()=>lcUpBlob(L,k,blob,'rec.'+lcExt(blob.type))).then(()=>idbDel(key)).then(()=>{R.saved++;lcRecPaint()}).catch(e=>{L.err='سيُعاد رفع جزء محفوظ في جهازك: '+(e.message||e);prefsSave()})}
   if(!R.stopping&&LCREC===R){R.rec=mk();R.rec.start(5000);R.segT0=Date.now()}else if(R.stopping)lcRecDone(R)};return rec};
 LCREC.rec=mk();LCREC.rec.start(5000);
 try{LCREC.lock=await navigator.wakeLock.request('screen')}catch(e){}
 LCREC.tick=setInterval(()=>{const R=LCREC;if(!R)return;if(!R.paused&&Date.now()-R.segT0>=LC_SEG&&R.rec.state==='recording')R.rec.stop();lcRecPaint()},1000);
 lcUpd(L,{st:'rec',prog:'',err:''})}
function lcRecSecs(){const R=LCREC;return R?(R.acc+(R.paused?0:Date.now()-R.run))/1000:0}
function lcRecPaint(){const R=LCREC;if(!R)return;const t=$('#lc_tm');if(t)t.textContent=lcT(lcRecSecs());const s=$('#lc_sv');if(s)s.textContent=R.saved?`رُفع ${R.saved} ${R.saved===1?'جزء':'أجزاء'} من التسجيل بأمان`:'يُحفظ تلقائياً كل 10 دقائق'}
function lcRecPause(){const R=LCREC;if(!R)return;if(R.paused){R.rec.resume();R.paused=false;R.run=Date.now()}else{R.rec.pause();R.paused=true;R.acc+=Date.now()-R.run}sheetLect(R.L.id)}
function lcRecStop(){const R=LCREC;if(!R)return;R.stopping=true;if(!R.paused)R.acc+=Date.now()-R.run;try{R.rec.state!=='inactive'?R.rec.stop():lcRecDone(R)}catch(e){lcRecDone(R)}}
function lcRecDone(R){clearInterval(R.tick);R.stream.getTracks().forEach(t=>t.stop());try{R.lock&&R.lock.release()}catch(e){}const L=R.L;L.dur=Math.round((R.acc)/1000);L.marks=R.marks;LCREC=null;lcUpd(L,{st:'up',prog:'يكتمل رفع التسجيل…'});LCQ.then(()=>lcStt(L))}
document.addEventListener('visibilitychange',()=>{const R=LCREC;if(!R)return;if(document.visibilityState==='hidden'){if(!R.paused&&R.rec.state==='recording')R.rec.stop()}else{try{navigator.wakeLock.request('screen').then(l=>R.lock=l)}catch(e){}}});
/* الملف المرفوع */
async function lcFile(f){if(!f)return;if(f.size>LC_MAX){toast('الملف أكبر من 300 ميغابايت. صدّر الصوت وحده ثم ارفعه.');return}
 const L=lcNew({t:($('#ln_t')||{}).value||f.name.replace(/\.[^.]+$/,''),by:($('#ln_by')||{}).value||'',keep:!!($('#ln_keep')||{}).checked,mode:lcModeOf('ln_mode'),src:'file',prog:'يبدأ الرفع…'});sheetLect(L.id);
 try{await lcUpBlob(L,0,f,f.name);lcUpd(L,{prog:''});await lcStt(L)}catch(e){lcUpd(L,{st:'err',err:String(e.message||e)})}}
/* الحفظ في المكتبة */
const lcSumTitle=(m,t)=>(m==='full'?'الملخص الشامل: ':'ملخص الأفكار والفوائد: ')+t;
function lcMakeItems(L,r,pl,o){const t=L.t||pl.tp;const base={field:pl.f,notebook:pl.nb,topic:pl.tp,type:'محاضرة',source:t,author:L.by||'',source_app:'lect',source_ref:L.id,created:Date.now(),next:Date.now()};const ids=[];const AR=['أ','ب','ج','د','هـ','و'];
 if(o.sum||o.cards){const cards=o.cards?(r.cards||[]).map(c=>({id:uid(),t:c.t==='cloze'?'cloze':'qa',q:String(c.q).slice(0,600),a:String(c.a).slice(0,1500),b:0,due:0})).concat((r.quiz||[]).map(q=>({id:uid(),t:'qa',q:(String(q.q)+'\n'+q.o.slice(0,6).map((x,k)=>AR[k]+') '+x).join('\n')).slice(0,600),a:(AR[+q.c||0]+') '+(q.o[+q.c||0]||'')+(q.e?' — '+q.e:'')).slice(0,1500),b:0,due:0}))):[];
  const rf=lcRefsMd(r.refs);const sm=fix(Object.assign({},base,{title:lcSumTitle(r.mode,t),text:String(r.summary||'')+(rf?'\n\n## تخريج الشواهد\n'+rf:'')+'\n\n— '+[L.by?'المحاضر: '+L.by:'',L.dt||''].filter(Boolean).join(' · '),degree:'تلخيص',qa:cards.length?cards:null}));S.items.push(sm);ids.push(sm.id)}
 if(o.sum)(r.fawaid||[]).forEach((w,k)=>{if(o.fw&&!o.fw.includes(k))return;const rel=((r.cmp&&r.cmp.rel)||[]).filter(x=>x.f===k&&S.items.some(y=>y.id===x.id));const it=fix(Object.assign({},base,{title:String(w.t||'').slice(0,160),text:String(w.x||w.t||'')+(rel.length?'\n\n'+rel.map(x=>`↔ ${x.r}: «${(S.items.find(y=>y.id===x.id)||{}).title||''}» — ${x.why}`).join('\n'):''),degree:'تلخيص',links:(ids.length?[ids[0]]:[]).concat(rel.map(x=>x.id))}));S.items.push(it);ids.push(it.id);rel.forEach(x=>{const y=S.items.find(z=>z.id===x.id);if(y)y.links=[...new Set((y.links||[]).concat([it.id]))]})});
 if(o.post&&r.post&&(r.post.ig||r.post.x)){const it=fix(Object.assign({},base,{title:'مسودة منشور: '+t,text:[r.post.ig?'## إنستغرام\n'+r.post.ig:'',r.post.x?'## إكس\n'+r.post.x:''].filter(Boolean).join('\n\n'),degree:'تأليفي'}));S.items.push(it);ids.push(it.id)}
 if(ids.length>1){const sm=S.items.find(x=>x.id===ids[0]);if(sm)sm.links=[...new Set((sm.links||[]).concat(ids.slice(1)))]}
 return ids}
function lcSaveLib(L){const r=L.res||{};const f=$('#lc_f').value,nb=$('#lc_nb').value,tp=($('#lc_tp').value||L.t||'محاضرة').trim().replace(/>/g,'›'),t=($('#lc_t').value||L.t||tp).trim();
 const ON={};['lc_o_sum','lc_o_cards','lc_o_tx','lc_o_post'].forEach(id=>{const x=$('#'+id);ON[id]=!!(x&&x.checked)});if(!f||!nb){toast('اختر المكتبة والرف');return}
 if(r.raw){ON.lc_o_tx=true;ON.lc_o_sum=ON.lc_o_cards=ON.lc_o_post=false}
 L.t=t;const pl={f,nb,tp};const fw=[...document.querySelectorAll('.lc_fw:checked')].map(x=>+x.value);
 const ids=r.raw?[]:lcMakeItems(L,Object.assign({mode:L.mode},r),pl,{sum:ON.lc_o_sum,cards:ON.lc_o_cards,post:ON.lc_o_post,fw});
 const tx=S.items.find(x=>x.id===L.txId);
 if(tx){if(ON.lc_o_tx){Object.assign(tx,{field:f,notebook:nb,topic:tp,title:'التفريغ الكامل: '+t,source:t,author:L.by||''});ids.push(tx.id)}else{S.items=S.items.filter(x=>x.id!==tx.id);L.txId=''}}
 save();lcUpd(L,{st:'done',ids,place:pl,res:null,doneAt:Date.now(),made:r.raw?[]:[L.mode]});toast('حُفظت المحاضرة في «'+f+' › '+nb+'» ✓');if(ON.lc_o_tx&&tx&&S.aiOn&&(r.raw?(($('#lc_clean')||{checked:true}).checked!==false):true))lcClean(L)}
/* بعد الحفظ: تلخيص إضافي بنوع آخر، أو طلب حر من التفريغ */
async function lcMore(L,mode){const it=S.items.find(x=>x.id===L.txId);if(!it||!L.place){toast('لا يوجد تفريغ محفوظ لهذه المحاضرة');return}if(LCBUSY[L.id])return;LCBUSY[L.id]=1;
 try{lcUpd(L,{work:(mode==='full'?'يُعَدّ الملخص الشامل':'يُعَدّ ملخص الأفكار والفوائد')+'…'});const libs=[];let j=null;
  for(let k=0;k<2&&!j;k++){try{j=parseJSON(await ai('lectsum',{title:L.t,by:L.by,date:L.dt,text:it.text,libs,cards:true,post:false,mode}))}catch(e){if(k)throw e}}
  if(!j||!j.summary)throw new Error('رد غير مفهوم');j.mode=mode;const ids=lcMakeItems(L,j,L.place,{sum:true,cards:true,post:false});save();
  lcUpd(L,{work:'',ids:(L.ids||[]).concat(ids),made:[...new Set((L.made||[]).concat([mode]))]});toast('أُضيف '+lcSumTitle(mode,'').replace(/: $/,'')+' إلى مجلد المحاضرة ✓')}
 catch(e){L.work='تعذّر: '+(e.message||e)}finally{LCBUSY[L.id]=0;lcUpd(L)}}
async function lcAsk(L,q){const it=S.items.find(x=>x.id===L.txId);if(!it||!L.place){toast('لا يوجد تفريغ محفوظ لهذه المحاضرة');return}q=String(q||'').trim();if(q.length<4){toast('اكتب طلبك');return}if(LCBUSY[L.id])return;LCBUSY[L.id]=1;
 try{lcUpd(L,{work:'يُنفَّذ طلبك…'});const md=String(await ai('lectask',{ask:q,title:L.t,by:L.by,text:it.text})||'').trim();if(!md)throw new Error('رد فارغ');
  const m=md.match(/^#\s+(.+)\n/);const title=(m?m[1]:q).slice(0,140);const body=m?md.slice(m[0].length).trim():md;
  const x=fix({title:title+' — '+(L.t||'محاضرة'),text:body+'\n\n— الطلب: '+q,field:L.place.f,notebook:L.place.nb,topic:L.place.tp,type:'محاضرة',degree:'تلخيص',source:L.t||'',author:L.by||'',source_app:'lect',source_ref:L.id,created:Date.now(),next:Date.now(),links:[it.id]});S.items.push(x);save();
  lcUpd(L,{work:'',ids:(L.ids||[]).concat([x.id])});closeSheet();sheetItem(x.id)}
 catch(e){L.work='تعذّر: '+(e.message||e)}finally{LCBUSY[L.id]=0;lcUpd(L)}}
async function lcClean(L){const it=S.items.find(x=>x.id===L.txId);if(!it||LCBUSY[L.id+'c'])return;LCBUSY[L.id+'c']=1;const P=String(it.text||'').split(/\n{2,}/),C=[];let cur='';
 P.forEach(p=>{if((cur+p).length>6000&&cur){C.push(cur);cur=''}cur+=(cur?'\n\n':'')+p});if(cur)C.push(cur);const out=[];
 try{for(let k=0;k<C.length;k++){lcUpd(L,{clean:`يُنقَّح التفريغ ${k+1} من ${C.length}`});if(/^⏱ /.test(C[k].trim())&&C[k].trim().length<12){out.push(C[k]);continue}let x='';try{x=String(await ai('lectclean',{text:C[k]})||'').trim()}catch(e){x=''}out.push(x&&x.length>C[k].length*.45?x:C[k])}
  it.text=out.join('\n\n');save();lcUpd(L,{clean:'نُقّح ✓'})}catch(e){lcUpd(L,{clean:'تعذّر التنقيح، وبقي التفريغ كما هو'})}finally{LCBUSY[L.id+'c']=0}}
function lcDel(L){if(!confirm('حذف هذه المحاضرة من القائمة؟'+(L.st!=='done'?'\nسيُحذف تفريغها والتسجيل غير المكتمل.':'\nالبطاقات المحفوظة في المكتبة تبقى.')))return;
 if(L.st!=='done'){if(L.txId)S.items=S.items.filter(x=>x.id!==L.txId);const ps=L.segs.flatMap(s=>s.parts||[]);if(ps.length)sb.storage.from('media').remove(ps);idbKeys().then(ks=>ks.filter(k=>String(k).startsWith(L.id+':')).forEach(idbDel)).catch(()=>{});save()}
 PREFS.lects=lcList().filter(x=>x.id!==L.id);prefsSave();closeSheet();render()}
async function lcResume(){if(!cloud||!user)return;for(const L of lcList()){if(LCBUSY[L.id]||(LCREC&&LCREC.L===L))continue;
 if(L.st==='rec'){L.st='up';prefsSave()}
 if(L.st==='up'||L.st==='stt'){if(await lcKey())lcStt(L)}else if(L.st==='ai'&&S.aiOn)lcAI(L)}}
/* الواجهة */
function vLect(){const Ls=lcList();
 return `<div class="card"><b>🎧 المحاضرات</b><div class="spnote" style="margin:4px 0 10px">سجّل المحاضرة أو ارفع تسجيلها، فتُفرَّغ نصاً، ثم تُستخرج منها الفوائد والملخص وبطاقات المراجعة، وتحفظها في المكان الذي تختاره.</div><button class="btn ai w" style="width:100%" data-act="lc_new">＋ محاضرة جديدة</button></div>
 ${Ls.length?`${vwBar('محاضراتي','nav','lect',VW_NAV,'list')}<div class="${navCls('lect')}">${Ls.map(L=>{const st=LC_ST[L.st]||LC_ST.err;return `<button class="setrow" data-act="lc_open" data-id="${L.id}"><span class="sei">${st[0]}</span><span class="set"><b>${esc(L.t||'محاضرة بلا عنوان')}</b><small>${st[1]}${L.by?' · '+esc(L.by):''}${L.dur?' · '+lcT(L.dur):''}${L.place?' · '+esc(L.place.f+' › '+L.place.nb):''}</small></span><span class="sech">${ic('chev')}</span></button>`}).join('')}</div>`:'<div class="empty">لا محاضرات بعد.</div>'}`}
function sheetLectNew(){openSheet(`<div class="hd"><h2>🎧 محاضرة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">العنوان (اختياري، يقترحه الذكاء إن تركته)</label><input id="ln_t" class="f" placeholder="مثل: مهارات الحوار الأسري">
 <label class="l">المحاضر</label><input id="ln_by" class="f" placeholder="اسم المحاضر">
 <label class="l">ماذا تريد منها؟</label>${lcModeSel('ln_mode','ideas')}
 <label class="pchk" style="margin-top:10px"><input type="checkbox" id="ln_keep"> احفظ التسجيل الصوتي مع المحاضرة (يشغل مساحة من المخزن)</label>
 <div id="ln_key" class="spnote" style="margin-top:8px"></div></div>
 <div class="lcsrc"><button class="lcbig" data-act="lc_rec"><span>🎙</span><b>سجّل الآن</b><small>يُحفظ كل 10 دقائق</small></button>
 <label class="lcbig"><span>📁</span><b>ارفع ملفاً</b><small>صوت أو فيديو حتى 300 ميغابايت، ومنه جوجل درايف</small><input id="ln_file" type="file" accept="audio/*,video/*,.m4a,.mp3,.wav,.aac,.ogg,.webm,.mp4,.mov" hidden></label>
 <button class="lcbig" data-act="lc_paste"><span>📋</span><b>الصق تفريغاً</b><small>نص جاهز يُلخَّص مباشرة</small></button></div>
 <div id="ln_pw" hidden><textarea id="ln_tx" class="f" style="min-height:180px;font-family:inherit;font-size:15px" placeholder="الصق نص المحاضرة هنا"></textarea><button class="btn ai w" style="width:100%;margin-top:8px" data-act="lc_pastego">${ic('spark')} لخّص واستخرج الفوائد</button></div>`);
 const fi=$('#ln_file');if(fi)fi.onchange=()=>lcFile(fi.files[0]);
 lcKey().then(ok=>{const k=$('#ln_key');if(k)k.innerHTML=ok?'✓ خدمة التفريغ جاهزة':'⚠️ خدمة التفريغ غير مفعّلة بعد: أضف المفتاح <bdi dir="ltr">ELEVENLABS_API_KEY</bdi> في إعدادات Vercel. يمكنك الآن لصق تفريغ جاهز.'})}
function sheetLect(id){const L=lcGet(id);if(!L)return;const st=LC_ST[L.st]||LC_ST.err,r=L.res||{};
 const head=`<div class="hd" id="lcsheet" data-id="${L.id}"><h2>${st[0]} ${esc(L.t||'محاضرة جديدة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin:-4px 0 10px">${st[1]}${L.by?' · '+esc(L.by):''}${L.dt?' · '+L.dt:''}${L.dur?' · '+lcT(L.dur):''}</div>`;
 let body='';
 if(L.st==='rec'&&LCREC&&LCREC.L===L)body=`<div class="card lcrec"><div class="lcdot ${LCREC.paused?'pz':''}"></div><div id="lc_tm" class="lctm">${lcT(lcRecSecs())}</div><div id="lc_sv" class="spnote"></div>
  <button class="btn w lcmark" style="width:100%;margin-top:14px" data-act="lc_mark">📌 لحظة مهمة <span id="lc_mk">${LCREC.marks.length?'('+LCREC.marks.length+')':''}</span></button>
  <div class="row" style="gap:10px;margin-top:10px"><button class="btn g" style="flex:1" data-act="lc_pause">${LCREC.paused?'▶ استئناف':'⏸ إيقاف مؤقت'}</button><button class="btn" style="flex:1;background:#DC2626;color:#fff" data-act="lc_stop">⏹ إنهاء وتفريغ</button></div>
  <div class="spnote" style="margin-top:12px">أبقِ التطبيق مفتوحاً والشاشة مضاءة أثناء التسجيل؛ فالآيفون يوقف الميكروفون إذا أُغلقت الشاشة أو انتقلت إلى تطبيق آخر. وما سُجّل قبل ذلك يبقى محفوظاً.</div></div>`;
 else if(['up','stt','ai'].includes(L.st))body=`<div class="card"><div class="lcspin"></div><div style="text-align:center;margin-top:8px">${esc(L.prog||st[1])}</div><div class="spnote" style="text-align:center;margin-top:6px">يمكنك إغلاق هذه النافذة؛ تستمر المعالجة ما دام التطبيق مفتوحاً، وتُستأنف عند فتحه لاحقاً.</div></div>`;
 else if(L.st==='err')body=`<div class="card"><b>⚠️ تعذّر الإكمال</b><div class="spnote" style="margin:6px 0 10px">${esc(L.err||'')}</div><button class="btn s w" style="width:100%" data-act="lc_retry" data-id="${L.id}">↻ أعد المحاولة</button></div>`;
 else if(L.st==='tx')body=`<div class="card"><b>📄 التفريغ جاهز</b><div class="spnote" style="margin:6px 0 10px">${S.aiOn?'':'فعّل الذكاء من الإعدادات لتلخيصها واستخراج فوائدها.'}</div>${S.aiOn||L.mode==='raw'?`<button class="btn ai w" style="width:100%" data-act="lc_ai" data-id="${L.id}">${ic('spark')} ${L.mode==='raw'?'تابع إلى الحفظ':'لخّص واستخرج الفوائد'}</button>`:''}${L.txId?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="open" data-id="${L.txId}">افتح التفريغ</button>`:''}</div>`;
 else if(L.st==='rev'){const libs=SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>d.n);const pf=r.place&&libs.includes(r.place.field)?r.place.field:libs[0];const nbs=nbNames(pf).filter(x=>!SYS_NB().includes(x));const pnb=r.place&&nbs.includes(r.place.notebook)?r.place.notebook:nbs[0];const t=L.t||r.title||'';
  const modeBox=`<div class="card"><b>🎯 نوع الناتج</b>${lcModeSel('lc_mode',r.raw?'raw':(L.mode||'ideas'))}<div class="spnote">غيّر النوع ثم اضغط «طبّق» ليُعاد الإعداد.</div><button class="btn g w" style="width:100%;margin-top:6px" data-act="lc_remode" data-id="${L.id}">طبّق النوع المختار</button></div>`;
  if(r.raw)body=`<div class="card"><b>📍 مكان الحفظ</b>
  <label class="l">عنوان المحاضرة</label><input id="lc_t" class="f" value="${esc(t)}">
  <label class="l">المكتبة</label><select id="lc_f" class="f">${libs.map(x=>`<option ${x===pf?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">الرف</label><select id="lc_nb" class="f">${nbs.map(x=>`<option ${x===pnb?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">المجلد (باسم المحاضرة)</label><input id="lc_tp" class="f" value="${esc(t)}">
  <label class="pchk" style="margin-top:10px"><input type="checkbox" id="lc_clean" checked> نقّح التفريغ (ترقيم وفقرات وحذف التكرار) بعد الحفظ</label>
  <button class="btn s w" style="width:100%;margin-top:12px" data-act="lc_save" data-id="${L.id}">احفظ التفريغ في المكتبة</button></div>
  ${lcSpkBox(L)}<div class="card"><b>📄 بداية التفريغ</b><div class="spnote" style="white-space:pre-wrap;max-height:260px;overflow:auto;margin-top:6px">${esc(String((S.items.find(x=>x.id===L.txId)||{}).text||'').slice(0,2500))}</div></div>`+modeBox;
  else body=`<div class="card"><b>📍 مكان الحفظ</b>${r.place&&r.place.why?`<div class="spnote" style="margin:4px 0">اقتراح: ${esc(r.place.why)}</div>`:''}
  <label class="l">عنوان المحاضرة</label><input id="lc_t" class="f" value="${esc(t)}">
  <label class="l">المكتبة</label><select id="lc_f" class="f">${libs.map(x=>`<option ${x===pf?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">الرف</label><select id="lc_nb" class="f">${nbs.map(x=>`<option ${x===pnb?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">المجلد (باسم المحاضرة)</label><input id="lc_tp" class="f" value="${esc(t)}"></div>
  <div class="card"><b>📦 ما يُحفظ</b>
  <label class="pchk"><input type="checkbox" id="lc_o_sum" checked> الملخص المنظّم و${(r.fawaid||[]).length} فوائد</label>
  <label class="pchk"><input type="checkbox" id="lc_o_cards" checked> ${(r.cards||[]).length} بطاقة مراجعة و${(r.quiz||[]).length} أسئلة اختيار (تدخل المراجعة المتباعدة)</label>
  <label class="pchk"><input type="checkbox" id="lc_o_tx" checked> التفريغ الكامل منقّحاً</label>
  ${r.post?`<label class="pchk"><input type="checkbox" id="lc_o_post" checked> مسودة منشور (إنستغرام وإكس)</label>`:''}
  <button class="btn s w" style="width:100%;margin-top:12px" data-act="lc_save" data-id="${L.id}">احفظ في المكتبة</button></div>
  <div class="card"><b>📝 ${L.mode==='full'?'الملخص الشامل':'ملخص الأفكار والفوائد'}</b><div class="lcsum">${mdView(String(r.summary||''))}</div></div>
  <div class="card"><b>💡 الفوائد</b><div class="spnote" style="margin:2px 0 6px">ألغِ ما لا تريد حفظه.${r.cmp?` · ${r.cmp.neu.length} جديدة كلياً على مكتبتك`:''}</div>${(r.fawaid||[]).map((w,k)=>{const rel=((r.cmp&&r.cmp.rel)||[]).filter(x=>x.f===k);const dup=rel.some(x=>/مكرر/.test(x.r));return `<label class="lcfw ${w.mk?'mk':''}"><input type="checkbox" class="lc_fw" value="${k}" ${dup?'':'checked'}><span><b>${esc(w.t||'')}${r.cmp&&r.cmp.neu.includes(k)?' <i class="lcnew">جديدة</i>':''}</b><small>${esc(w.x||'')}</small>${rel.map(x=>{const y=S.items.find(z=>z.id===x.id);return y?`<small class="lcrel r-${/مكرر/.test(x.r)?'dup':/يخالف/.test(x.r)?'neg':'pos'}">↔ ${esc(x.r)}: «${esc(y.title||autoTitle(y.text))}» — ${esc(x.why)}</small>`:''}).join('')}</span></label>`}).join('')}</div>
  ${(r.refs||[]).length?`<div class="card"><b>🔎 تخريج الشواهد</b><div class="spnote" style="margin:2px 0 6px">أقرب نتيجة في المصحف والدرر السنية لكل ما استشهد به؛ تحقّق منها قبل النشر.</div>${r.refs.map(x=>`<div class="lcref"><b>${x.k==='hadith'?'حديث':'آية'}: «${esc(x.x)}»</b>${x.m?`<small>${esc(x.m.text)}</small><small>${x.m.grade?`<i class="g-${lcGrade(x.m.grade)}">${esc(x.m.grade)}</i> · `:''}${esc(x.m.src)}</small>`:'<small>لم يُعثر عليه بهذا اللفظ</small>'}</div>`).join('')}</div>`:''}
  ${(r.cards||[]).length?`<div class="card"><b>🃏 عيّنة من البطاقات</b>${r.cards.slice(0,3).map(c=>`<div class="lccd"><b>${esc(c.q)}</b><small>${esc(c.a)}</small></div>`).join('')}</div>`:''}`+lcSpkBox(L)+modeBox}
 else if(L.st==='done'){const p=L.place||{};body=`<div class="card"><b>✓ في المكتبة</b><div class="spnote" style="margin:4px 0 10px">${esc((p.f||'')+' › '+(p.nb||'')+' › '+(p.tp||''))} · ${(L.ids||[]).length} بطاقات${L.clean?' · '+esc(L.clean):''}</div>
  <button class="btn s w" style="width:100%" data-act="lc_go" data-id="${L.id}">افتح مجلد المحاضرة</button>${GX_ON&&cloud&&user&&lcCoverId(L)?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="i_gen" data-id="${lcCoverId(L)}">🎨 ولّد صورة لملخص المحاضرة</button>`:''}</div>
  ${lcNbBox(L)}${lcSpkBox(L)}${L.txId&&S.items.some(x=>x.id===L.txId)?`<div class="card"><b>🧠 ماذا تريد من هذه المحاضرة أيضاً؟</b>${L.work?`<div class="spnote" style="margin:6px 0">${esc(L.work)}</div>`:''}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${['ideas','full'].map(m=>`<button class="btn g" style="flex:1" data-act="lc_more" data-id="${L.id}" data-m="${m}" ${LCBUSY[L.id]?'disabled':''}>${LC_MODE[m][0]} ${LC_MODE[m][1]}${(L.made||[]).includes(m)?' ✓':''}</button>`).join('')}</div>
  <label class="l">أو اطلب ما تريد من التفريغ</label><textarea id="lc_ask" class="f" style="min-height:80px;font-family:inherit;font-size:15px" placeholder="مثل: استخرج الأمثلة والقصص التي ذكرها، أو اكتب منها مقالة قصيرة، أو قارن رأيه بما في مكتبتي عن الموضوع"></textarea>
  <button class="btn ai w" style="width:100%;margin-top:6px" data-act="lc_ask" data-id="${L.id}" ${LCBUSY[L.id]?'disabled':''}>${ic('spark')} نفّذ واحفظ في مجلد المحاضرة</button></div>`:''}`}
 openSheet(head+body+`<button class="btn g w" style="width:100%;margin-top:10px" data-act="lc_del" data-id="${L.id}">🗑 احذف المحاضرة من القائمة</button>`);
 const fs=$('#lc_f'),ns=$('#lc_nb');if(fs&&ns)fs.onchange=()=>{const L2=nbNames(fs.value).filter(x=>!SYS_NB().includes(x));ns.innerHTML=L2.map(x=>`<option>${esc(x)}</option>`).join('')};
 const tt=$('#lc_t'),tp=$('#lc_tp');if(tt&&tp){let same=tt.value===tp.value;tp.oninput=()=>{same=false};tt.oninput=()=>{if(same)tp.value=tt.value}}
 lcRecPaint()}
Object.assign(A,{lc_new:()=>sheetLectNew(),lc_open:d=>sheetLect(d.id),
 lc_rec:()=>{const L=lcNew({t:($('#ln_t')||{}).value||'',by:($('#ln_by')||{}).value||'',keep:!!($('#ln_keep')||{}).checked,mode:lcModeOf('ln_mode'),src:'rec',st:'rec'});lcRecStart(L).then(()=>sheetLect(L.id))},
 lc_pause:()=>lcRecPause(),lc_mark:()=>{const R=LCREC;if(!R)return;const t=lcRecSecs();R.marks.push(t);R.L.marks=R.marks;prefsSave();const m=$('#lc_mk');if(m)m.textContent='('+R.marks.length+')';toast('📌 عُلّمت عند '+lcT(t))},lc_stop:()=>{if(confirm('إنهاء التسجيل وبدء التفريغ؟'))lcRecStop()},
 lc_paste:()=>{const w=$('#ln_pw');if(w){w.hidden=false;$('#ln_tx').focus()}},
 lc_pastego:()=>{const x=($('#ln_tx').value||'').trim();if(x.length<200){toast('النص قصير جداً');return}const L=lcNew({t:($('#ln_t')||{}).value||'',by:($('#ln_by')||{}).value||'',mode:lcModeOf('ln_mode'),src:'paste',st:'tx'});const it=lcTxItem(L);it.text=x;save();prefsSave();sheetLect(L.id);lcAfterTx(L)},
 lc_retry:d=>{const L=lcGet(d.id);if(!L)return;LCKEY=null;if(L.aiErr||L.segs.every(s=>s.tx||s.gone)&&L.txId){L.aiErr=0;lcAI(L)}else lcStt(L)},
 lc_ai:d=>{const L=lcGet(d.id);if(L)lcAfterTx(L)},lc_spk:d=>{const L=lcGet(d.id);const it=L&&S.items.find(x=>x.id===L.txId);if(!it)return;let t=String(it.text||''),n=0;document.querySelectorAll('.lc_sp').forEach(inp=>{const a=inp.dataset.a,v=inp.value.trim();if(!v||v===a)return;t=t.split('\n').map(line=>{if(line.startsWith(a+':')){n++;return v+':'+line.slice(a.length+1)}return line}).join('\n')});it.text=t;save();toast(n?'سُمّي المتحدثون في '+n+' فقرة ✓':'لا تغيير');sheetLect(L.id)},lc_more:d=>{const L=lcGet(d.id);if(L)lcMore(L,d.m)},lc_ask:d=>{const L=lcGet(d.id);if(L)lcAsk(L,($('#lc_ask')||{}).value)},
 lc_remode:d=>{const L=lcGet(d.id);if(!L)return;L.mode=lcModeOf('lc_mode');L.res=null;L.st='tx';prefsSave();lcAfterTx(L)},lc_save:d=>{const L=lcGet(d.id);if(L)lcSaveLib(L)},
 lc_go:d=>{const L=lcGet(d.id);if(!L||!L.place)return;closeSheet();S.tab='lib';S.fieldF=L.place.f;S.nbF=L.place.nb;S.topicF=L.place.tp;S.q='';render();window.scrollTo(0,0)},
 lc_del:d=>{const L=lcGet(d.id);if(L)lcDel(L)}});
/* ===== خدمات Google: Gemini Notebook (NotebookLM) و Nano Banana ===== */
async function gApi(path,op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch(path,{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op,...(body||{})})});let j={};try{j=await r.json()}catch(e){}if(!r.ok){const e=new Error(j.error||('خطأ '+r.status));e.code=j.code||'';throw e}return j}
const GX_ON=false;/* خدمتا Google (NotebookLM و Nano Banana) مؤجلتان بقرار يحيى 22-12-2026 */
let GNB=null,GIMG=null;
async function gnbStatus(force){if(!cloud||!user)return null;if(GNB&&!force)return GNB;try{GNB=await gApi('/api/gnb','status')}catch(e){GNB={err:e.message}}return GNB}
async function gimgStatus(force){if(!cloud||!user)return null;if(GIMG&&!force)return GIMG;try{GIMG=await gApi('/api/img','ping')}catch(e){GIMG={err:e.message}}return GIMG}
async function gnbConnect(){const c=await gnbStatus(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}if(!c.ready){toast('أضف GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET في Vercel أولاً');return}
 const st='n.'+rnd(12);localStorage.setItem('sc_state',st);
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:c.client_id,redirect_uri:c.redirect,response_type:'code',scope:c.scope+' openid email',access_type:'offline',prompt:'consent',state:st})}
function gCard(){if(!cloud||!user)return '';if(!GX_ON){if(LCKEY===null)lcKey().then(()=>setTimeout(()=>setRefresh('svc'),80));return `<div class="card"><b>🎙 تفريغ المحاضرات (ElevenLabs)</b><div class="kv" style="margin-top:6px"><span>الحالة</span><span>${LCKEY===null?'…':LCKEY?'<span style="color:#10b981">جاهز ✓</span> · <a href="#" data-act="lc_test">فحص</a>':'<span style="color:var(--muted)">بانتظار ELEVENLABS_API_KEY في Vercel</span>'}</span></div></div>`}const n=GNB,g=GIMG;
 const nb=!n?'…':n.err?'تعذّر الفحص':!n.ready?'<span style="color:var(--muted)">بانتظار مفاتيح Google في Vercel</span>':n.acc?`<bdi dir="ltr">${esc(n.acc)}</bdi> · <a href="#" data-act="gnb_test">فحص</a> · <a href="#" data-act="gnb_off">فصل</a>`:'<button class="btn s" data-act="gnb_on">ربط</button>';
 const im=!g?'…':g.err?'تعذّر الفحص':g.ready?'<span style="color:#10b981">جاهز ✓</span> · <a href="#" data-act="gimg_test">فحص</a>':'<span style="color:var(--muted)">بانتظار GEMINI_API_KEY في Vercel</span>';
 const rf=()=>setTimeout(()=>setRefresh('svc'),80);if(!n)gnbStatus().then(rf);if(LCKEY===null)lcKey().then(rf);if(!g)gimgStatus().then(rf);
 return `<div class="card"><b>خدمات Google</b><div style="color:var(--muted);font-size:13px;margin:4px 0 6px;line-height:1.8">NotebookLM يستقبل تفريغ المحاضرة وملخصها مصدراً في دفتر جديد. و Nano Banana يولّد صور البطاقات والمنشورات على حساب رصيدك في Google.</div>
 <div class="kv"><span>🎙 ElevenLabs (تفريغ المحاضرات)</span><span>${LCKEY===null?'…':LCKEY?'<span style="color:#10b981">جاهز ✓</span> · <a href="#" data-act="lc_test">فحص</a>':'<span style="color:var(--muted)">بانتظار ELEVENLABS_API_KEY في Vercel</span>'}</span></div>
 <div class="kv"><span>📓 NotebookLM</span><span>${nb}</span></div><div class="kv"><span>🎨 Nano Banana (الصور)</span><span>${im}</span></div></div>`}
/* إرسال المحاضرة إلى NotebookLM */
function lcNbSources(L){const t=L.t||'محاضرة',S2=[];const tx=S.items.find(x=>x.id===L.txId);
 if(tx&&String(tx.text||'').trim())S2.push({name:'تفريغ: '+t,md:'# تفريغ محاضرة: '+t+(L.by?'\n\nالمحاضر: '+L.by:'')+'\n\n'+tx.text});
 const rest=(L.ids||[]).map(id=>S.items.find(x=>x.id===id)).filter(x=>x&&x.id!==L.txId&&!isVault(x));
 if(rest.length)S2.push({name:'الملخص والفوائد: '+t,md:'# الملخص والفوائد: '+t+'\n\n'+rest.map(x=>'## '+(x.title||'')+'\n\n'+String(x.text||'')).join('\n\n')});
 return S2}
async function lcToNb(L){if(LCBUSY[L.id])return;const c=await gnbStatus(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}
 if(!c.acc){if(confirm('اربط NotebookLM بحساب Google أولاً؟ سينتقل التطبيق إلى صفحة الإذن في Google ثم يعود.'))gnbConnect();return}
 let src=lcNbSources(L);if(!src.length){toast('لا يوجد تفريغ أو ملخص محفوظ للإرسال');return}
 if(L.gnb&&L.gnb.nb){if(!confirm('أُرسلت هذه المحاضرة من قبل. أأضيف النسخة الحالية إلى الدفتر نفسه بوصفها تحديثاً؟ (لا تحذف واجهة Google المصادر القديمة، فاحذفها من الدفتر إن شئت)'))return;const d=new Date().toLocaleDateString('ar');src=src.map(x=>Object.assign(x,{name:x.name+' — تحديث '+d}))}
 LCBUSY[L.id]=true;sheetLect(L.id);toast('يرسل إلى NotebookLM…');
 try{const r=await gApi('/api/gnb','push',{title:L.t||'محاضرة',notebook:(L.gnb&&L.gnb.nb)||'',sources:src});lcUpd(L,{gnb:{nb:r.notebook,url:r.url,at:Date.now(),n:((L.gnb&&L.gnb.n)||0)+r.sources.length}});toast('أُضيفت '+r.sources.length+' مصادر إلى دفتر NotebookLM ✓')}
 catch(e){toast('تعذّر الإرسال: '+e.message)}finally{delete LCBUSY[L.id];lcUpd(L,{});const s=$('#lcsheet');if(s&&s.dataset.id===L.id)sheetLect(L.id)}}
const lcCoverId=L=>((L.ids||[]).find(id=>id!==L.txId&&S.items.some(x=>x.id===id))||'');
function lcNbBox(L){if(!GX_ON||!cloud||!user||!L.txId)return '';const g=L.gnb;
 return `<div class="card"><b>📓 NotebookLM</b><div class="spnote" style="margin:4px 0 8px">${g?`أُرسلت إلى دفتر «${esc(L.t||'')}» (${g.n||0} مصادر) · ${new Date(g.at).toLocaleDateString('ar')}. افتحه هناك لتستمع إلى الملخص الصوتي أو ترى الخريطة الذهنية.`:'يضع التفريغ والملخص مصدرين في دفتر جديد باسم المحاضرة، لتستعمل هناك الملخص الصوتي والخرائط الذهنية من اشتراكك.'}</div>
 <div class="row" style="gap:8px"><button class="btn ${g?'g':'s'}" style="flex:1" data-act="lc_nb" data-id="${L.id}" ${LCBUSY[L.id]?'disabled':''}>${g?'↻ أرسل النسخة الحالية مرة أخرى':'📓 أرسل إلى NotebookLM'}</button>${g&&g.url?`<a class="btn g" href="${esc(g.url)}" target="_blank" rel="noopener">افتح ↗</a>`:''}</div></div>`}
/* Nano Banana: توليد الصور */
const GI_STY={ill:['رسم توضيحي هادئ','A calm, elegant flat editorial illustration with soft natural colors and generous negative space'],photo:['صورة واقعية','A realistic, softly lit documentary-style photograph'],sym:['رمزي مجرد','A minimal symbolic abstract composition with geometric shapes and a warm muted palette'],water:['ألوان مائية','A gentle watercolor painting with paper texture']};
const GI_R={'4:5':'بوست 4:5','1:1':'مربع 1:1','9:16':'ستوري 9:16','16:9':'عريض 16:9'};
function giPrompt(i,sty,extra){const s=(GI_STY[sty]||GI_STY.ill)[1];const body=bodyNoTitle(i).replace(YTRE,'').trim().slice(0,700);
 return `${s}. The image visually expresses the central idea of this Arabic note, without illustrating it literally word by word.\nTitle: ${i.title||''}\nIdea: ${body}\n${extra?'Extra direction from the author: '+extra+'\n':''}Strict rules: no text, letters, numbers, captions, watermarks or logos anywhere in the image. No depiction of prophets, angels or sacred figures. If people appear, they are modestly dressed in a Gulf Arab context and faces are not the focus. Respectful and suitable for a family-counseling and Islamic knowledge audience.`}
let GI={blob:null,url:'',id:'',busy:false};
function sheetImgGen(id,ctx){const i=S.items.find(x=>x.id===id);if(!i)return;if(isVault(i)){toast('محتوى الرفوف الخاصة لا يُرسل إلى خدمات خارجية');return}
 GI={blob:null,url:'',id,busy:false,ctx:ctx||''};const ready=GIMG&&GIMG.ready;
 openSheet(`<div class="hd"><h2>🎨 صورة بـ Nano Banana</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${GIMG&&!ready?`<div class="card"><b>⚠️ الخدمة غير مفعّلة</b><div class="spnote">أضف GEMINI_API_KEY في Vercel ثم أعد المحاولة.</div></div>`:''}
 <div class="card"><b>${esc(i.title||autoTitle(i.text))}</b>
  <div class="two" style="margin-top:8px"><div><label class="l" style="margin-top:0">الأسلوب</label><select id="gi_sty" class="f">${Object.entries(GI_STY).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></div>
  <div><label class="l" style="margin-top:0">المقاس</label><select id="gi_r" class="f">${Object.entries(GI_R).map(([k,v])=>`<option value="${k}" ${k===(ctx==='story'?'9:16':'4:5')?'selected':''}>${v}</option>`).join('')}</select></div></div>
  <label class="l">الجودة</label><select id="gi_m" class="f"><option value="fast">سريعة · Nano Banana 2</option><option value="pro">احترافية · Nano Banana Pro</option></select><div class="spnote">السريعة بنحو 4.5 سنت للصورة، والاحترافية أغلى وأبطأ. تُخصم من رصيد Google.</div>
  <label class="l">توجيه إضافي (اختياري)</label><textarea id="gi_x" class="f" style="min-height:70px;font-family:inherit;font-size:15px" placeholder="مثل: أسرة تتناول الإفطار، أو: باب مفتوح على ضوء الصباح"></textarea>
  <button class="btn ai w" style="width:100%;margin-top:10px" data-act="gi_go" id="gi_go">${ic('spark')} ولّد الصورة</button></div>
 <div id="gi_out"></div>`);
 if(!GIMG)gimgStatus()}
async function giGo(){if(GI.busy)return;const i=S.items.find(x=>x.id===GI.id);if(!i)return;const out=$('#gi_out'),b=$('#gi_go');GI.busy=true;if(b)b.disabled=true;
 if(out)out.innerHTML='<div class="card"><div class="lcspin"></div><div style="text-align:center;margin-top:8px">يولّد الصورة… (10 إلى 40 ثانية)</div></div>';
 try{const r=await gApi('/api/img','gen',{prompt:giPrompt(i,$('#gi_sty').value,$('#gi_x').value.trim()),ratio:$('#gi_r').value,model:$('#gi_m').value});
  const bin=Uint8Array.from(atob(r.data),c=>c.charCodeAt(0));GI.blob=await giJpeg(new Blob([bin],{type:r.mime}));if(GI.url)URL.revokeObjectURL(GI.url);GI.url=URL.createObjectURL(GI.blob);
  if(out)out.innerHTML=`<div class="card"><img src="${GI.url}" alt="" style="width:100%;border-radius:12px;display:block"><div class="spnote" style="margin:6px 0">صورة مولّدة بالذكاء الاصطناعي (Google Gemini). راجعها قبل النشر.</div>
   ${GI.ctx?`<button class="btn s w" style="width:100%" data-act="gi_use">استعملها في المنشور</button>`:''}
   <div class="row" style="gap:8px;margin-top:8px"><button class="btn ${GI.ctx?'g':'s'}" style="flex:1" data-act="gi_att">أرفقها بالبطاقة</button><button class="btn g" style="flex:1" data-act="gi_as">احفظها في الصور</button></div>
   <button class="btn g w" style="width:100%;margin-top:8px" data-act="gi_go">↻ ولّد غيرها</button></div>`}
 catch(e){if(out)out.innerHTML=`<div class="card"><b>⚠️ تعذّر التوليد</b><div class="spnote" style="margin-top:6px">${esc(e.message==='NO_KEY'?'أضف GEMINI_API_KEY في Vercel أولاً.':giErr(e.message))}</div></div>`}
 finally{GI.busy=false;const b2=$('#gi_go');if(b2)b2.disabled=false}}
function giErr(m){m=String(m||'');if(/429|RESOURCE_EXHAUSTED|prepay|quota/i.test(m))return 'نفد الرصيد أو الحصة في Google: تأكد من تفعيل رصيد اشتراكك في Google AI Studio وأن حساب الفوترة مربوط بالمشروع. ('+m.slice(0,160)+')';if(/40[13]|API key|PERMISSION/i.test(m))return 'المفتاح غير صالح أو لا يملك صلاحية: أعد إنشاءه في Google AI Studio. ('+m.slice(0,160)+')';if(/SAFETY|blocked|PROHIBITED/i.test(m))return 'رفضت Google الوصف لسبب يتعلق بسياسة المحتوى. عدّل التوجيه وأعد المحاولة.';return m}
function giJpeg(blob){return new Promise((res,rej)=>{const u=URL.createObjectURL(blob),im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('jpeg')),'image/jpeg',0.92)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('تعذّر قراءة الصورة'))};im.src=u})}
async function giAttach(){const i=S.items.find(x=>x.id===GI.id);if(!i||!GI.blob)return;const p=`${user.id}/${i.id}-gen-${Date.now()}.jpg`;
 const {error}=await sb.storage.from('media').upload(p,GI.blob,{contentType:'image/jpeg',upsert:false,cacheControl:'31536000'});if(error){toast('تعذّر الرفع: '+error.message);return}
 i.media=(i.media||[]).concat([{k:'img',p,n:'صورة مولّدة',s:GI.blob.size}]);i.updated=Date.now();save();toast('أُرفقت بالبطاقة ✓');closeSheet();render();sheetItem(i.id)}
async function giAsset(){const i=S.items.find(x=>x.id===GI.id);if(!GI.blob)return;const id=uid(),p=user.id+'/assets/'+id+'.jpg';
 try{const {error}=await sb.storage.from('media').upload(p,GI.blob,{contentType:'image/jpeg',upsert:true});if(error)throw error;
  const row={id,user_id:user.id,kind:'img',ref:p,title:String((i&&i.title)||'صورة مولّدة').slice(0,160),coll:'مولّدة',tags:'',lic:'مولّدة بالذكاء الاصطناعي',author:'Google Gemini (Nano Banana)',src:'',created:Date.now()};
  const r=await sb.from('assets').insert(row);if(r.error)throw r.error;ASSETS=[row].concat(ASSETS||[]);toast('حُفظت في «الرموز والصور › مولّدة» ✓')}catch(e){toast('تعذّر الحفظ: '+(e.message||e))}}
function giUse(){if(!GI.blob)return;GIPUB=GI.blob;sheetPub(GI.id);toast('ستُنشر الصورة المولّدة ✓')}
Object.assign(A,{gnb_on:()=>gnbConnect(),gnb_off:async()=>{if(!confirm('فصل NotebookLM عن التطبيق؟'))return;try{await gApi('/api/gnb','off');await gnbStatus(true);sheetSettings();toast('فُصل NotebookLM')}catch(e){toast('تعذّر: '+e.message)}},
 gnb_test:async()=>{toast('يفحص NotebookLM…');try{const r=await gApi('/api/gnb','test');toast('NotebookLM يعمل ✓ ('+r.count+' دفاتر)')}catch(e){toast('NotebookLM: '+e.message)}},
 lc_test:async()=>{toast('يفحص مفتاح ElevenLabs…');try{await gApi('/api/lect','test');toast('ElevenLabs يعمل ✓')}catch(e){toast('ElevenLabs: '+(e.message==='NO_KEY'?'المفتاح غير مضاف':e.message))}},
 gimg_test:async()=>{toast('يفحص مفتاح Gemini…');try{const r=await gApi('/api/img','test');toast('Nano Banana جاهز ✓ ('+r.model+')')}catch(e){toast('Gemini: '+giErr(e.message))}},
 lc_nb:d=>{const L=lcGet(d.id);if(L)lcToNb(L)},i_gen:d=>sheetImgGen(d.id),p_gen:d=>sheetImgGen(d.id,'post'),gi_go:()=>giGo(),gi_att:()=>giAttach(),gi_as:()=>giAsset(),gi_use:()=>giUse()});

hbActs();
/* ---------- طرق العرض والفرز داخل الرف والمجلد + معجمي (v1.99) ---------- */
const SRT={time:['⏱','زمني'],abc:['🔤','قاموس'],topic:['🧭','موضوعي'],src:['📚','المصدر'],deg:['🏷','الدرجة']};
const TERMS_SH=['المصطلحات والمفاهيم','مصطلحات ومفاهيم'];
const srtKey=()=>[S.fieldF,S.nbF,S.topicF||''].join('|');
function srtDef(){if(TERMS_SH.includes(S.nbF))return 'abc';if(S.nbF==='آثار الصحابة والسلف'||S.nbF==='الملخصات')return 'src';return 'time'}
function srtGet(){if(!S.fieldF||!S.nbF||S.q)return 'time';const m=(PREFS.srt||{})[srtKey()]||((PREFS.srt||{})[S.fieldF+'|'+S.nbF+'|'])||srtDef();return SRT[m]?m:'time'}
const arNorm=s=>String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[«»"'()\[\]•\-–—:،.]/g,' ').trim().replace(/^(?:و?ال)(?=\S{2,})/,'').replace(/^[أإآٱ]/,'ا');
const ttlOf=i=>i.title||autoTitle(i.text);
const arLetter=s=>{const c=arNorm(s).charAt(0);return /[\u0621-\u064A]/.test(c)?c.replace(/[ىئ]/,'ي').replace('ؤ','و').replace('ة','ه'):'#'};
const DEG_ORD=['تأليفي','فكرة | خاطرة','تلخيص','نص منقول','مولّدة بالذكاء'];
function srtTopicMap(){return ((PREFS.stpc||{})[S.fieldF+'|'+S.nbF])||null}
function srtGroups(l,m){if(m==='abc'){const a=l.slice().sort((x,y)=>arNorm(ttlOf(x)).localeCompare(arNorm(ttlOf(y)),'ar'));const g=[];a.forEach(i=>{const h=arLetter(ttlOf(i));let G=g[g.length-1];if(!G||G.h!==h){G={h,items:[]};g.push(G)}G.items.push(i)});return g}
 const by=f=>{const M=new Map();l.forEach(i=>{const k=f(i)||'';if(!M.has(k))M.set(k,[]);M.get(k).push(i)});return [...M.entries()].map(([h,items])=>({h,items}))};
 if(m==='src'){const g=by(i=>i.source||i.author||'');g.forEach(G=>{if(!G.h)G.h='بلا مصدر'});return g.sort((a,b)=>(a.h==='بلا مصدر')-(b.h==='بلا مصدر')||b.items.length-a.items.length)}
 if(m==='deg'){const g=by(i=>i.degree||'غير محددة');return g.sort((a,b)=>(DEG_ORD.indexOf(a.h)+99*(DEG_ORD.indexOf(a.h)<0))-(DEG_ORD.indexOf(b.h)+99*(DEG_ORD.indexOf(b.h)<0)))}
 if(m==='topic'&&l.some(i=>subjOf(i).length)){const M=new Map();l.forEach(i=>{const ts=subjOf(i);(ts.length?ts:['بلا موضوع']).forEach(t=>{if(!M.has(t))M.set(t,[]);M.get(t).push(i)})});return [...M.entries()].map(([h,items])=>({h,items})).sort((a,b)=>(a.h==='بلا موضوع')-(b.h==='بلا موضوع')||b.items.length-a.items.length)}
 if(m==='topic'){const T=srtTopicMap();if(!T)return null;const g=by(i=>T.map[i.id]||'غير مصنّف');const ord=T.topics||[];return g.sort((a,b)=>((ord.indexOf(a.h)+1)||99)-((ord.indexOf(b.h)+1)||99))}
 return null}
function srtBar(l){if(!S.fieldF||!S.nbF||S.q||!l.length||(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF)))return '';const m=srtGet();
 return `<div class="srtb" role="group" aria-label="ترتيب البطاقات"><span class="srtl">⇅</span>${Object.entries(SRT).map(([k,v])=>`<button type="button" class="${m===k?'on':''}" data-act="srt_set" data-k="${k}" aria-pressed="${m===k}">${v[0]} ${v[1]}</button>`).join('')}</div>${m==='topic'?srtTopicBox(l):''}`}
function srtTopicBox(l){const mg=S.fieldF&&S.nbF&&!isVault({field:S.fieldF,notebook:S.nbF})?`<div class="vmlink"><a class="lnk" data-act="vm_open">🏷️ إدارة موضوعات الرف</a></div>`:'';if(l.some(i=>subjOf(i).length)){const n=l.filter(i=>!subjOf(i).length).length;return mg+(n&&S.aiOn?`<div class="srtt"><span>${n} بطاقة بلا موضوع</span><button type="button" class="btn ai" data-act="subj_ai" ${SRTBUSY?'disabled':''}>${SRTBUSY?'يقترح…':'اقترح مواضيعها'}</button></div>`:'')}
 const T=srtTopicMap(),n=T?l.filter(i=>!T.map[i.id]).length:l.length;
 if(!S.aiOn)return '<div class="spnote" style="margin:-2px 0 8px">التصنيف الموضوعي يحتاج تفعيل الذكاء الاصطناعي.</div>';
 return `<div class="srtt">${T?`<span>🧭 ${T.topics.length} مواضيع${n?' · '+n+' بطاقة غير مصنّفة':''}</span>`:`<span>لم يُصنّف هذا الرف بعد (${l.length} بطاقة)</span>`}<button type="button" class="btn ${T?'g':'ai'}" data-act="srt_cls" ${SRTBUSY?'disabled':''}>${SRTBUSY?'يصنّف…':T?(n?'صنّف الجديد':'↻ أعد التصنيف'):'صنّف موضوعياً'}</button></div>`}
let SRTBUSY=false;
function srtList(l,v,R){if(!l.length)return '<div id="list"><div class="empty">لا نتائج.</div></div>';const m=srtGet();const lim=listLim(l);
 if(m==='time')return `<div id="list" class="lv-${v}">${l.slice(0,lim).map(i=>R(i,S.q)).join('')}</div>`;
 const g=srtGroups(l,m);if(!g)return `<div id="list" class="lv-${v}">${l.slice(0,lim).map(i=>R(i,S.q)).join('')}</div>`;
 let left=lim;const parts=[];for(const G of g){if(left<=0)break;const it=G.items.slice(0,left);left-=it.length;
  parts.push(`<div class="srtg" id="srt-${esc(G.h)}"><div class="srth"><b>${esc(G.h)}</b><small>${G.items.length}</small>${m==='topic'&&G.h!=='غير مصنّف'?`<button type="button" class="ib" data-act="srt_tren" data-h="${esc(G.h)}" aria-label="تعديل الموضوع">✎</button>`:''}${m==='topic'?`<button type="button" class="ib" data-act="srt_tmv" data-h="${esc(G.h)}" aria-label="نقل بطاقات بين المواضيع">⇄</button>`:''}</div><div class="lv-${v}">${it.map(i=>R(i,S.q)).join('')}</div></div>`)}
 const idx=m==='abc'&&g.length>4?`<nav class="srtx" data-p="srt-" aria-label="فهرس الحروف، اسحب للتنقل">${g.map(G=>`<a data-act="srt_jump" data-h="${esc(G.h)}">${esc(G.h)}</a>`).join('')}</nav>`:'';
 return `${idx}<div id="list" class="${idx?'srtw':''}">${parts.join('')}</div>`}
async function srtClassify(){const l=S.items.filter(matches).filter(i=>!isVault(i));if(l.length<2){toast('يحتاج الرف بطاقتين على الأقل');return}const k=S.fieldF+'|'+S.nbF,old=srtTopicMap();
 const todo=old?l.filter(i=>!old.map[i.id]):l;const redo=!old||!todo.length;if(redo&&old&&!confirm('إعادة تصنيف كل بطاقات الرف؟ ستُستبدل المواضيع الحالية.'))return;
 const items=(redo?l:todo).slice(0,220).map(i=>({id:i.id,t:ttlOf(i),x:bodyNoTitle(i).slice(0,160)}));SRTBUSY=true;render();toast('يصنّف '+items.length+' بطاقة…');
 try{const r=await aiJ('shelftopics',{path:S.fieldF+' › '+S.nbF,items,topics:redo?[]:(old.topics||[])});const T=redo?{topics:r.topics,map:{}}:{topics:[...new Set((old.topics||[]).concat(r.topics))],map:Object.assign({},old.map)};Object.assign(T.map,r.map);T.at=Date.now();
  PREFS.stpc=Object.assign({},PREFS.stpc||{},{[k]:T});prefsSave();toast('صُنّف الرف في '+T.topics.length+' مواضيع ✓'+(l.length>220?' (أول 220 بطاقة)':''))}catch(e){toast('تعذّر: '+e.message)}finally{SRTBUSY=false;render()}}
function subjSheet(h){const L=S.items.filter(matches).filter(i=>h==='بلا موضوع'?!subjOf(i).length:subjOf(i).includes(h));const V=shelfVocab(S.fieldF,S.nbF);
 openSheet(`<div class="hd"><h2>⇄ «${esc(h)}»</h2><button class="ib" data-act="close">${ic('x')}</button></div><p class="spnote" style="margin:0 0 8px">غيّر موضوع أي بطاقة. تبقى البطاقة في رفها، ويتغير موضوعها فقط.</p>
 ${L.map(i=>`<div class="kv" style="gap:8px"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttlOf(i))}</span><select class="f sbjsel" data-id="${i.id}" style="width:auto;max-width:50%">${(h==='بلا موضوع'?['بلا موضوع']:[]).concat(V).map(t=>`<option ${t===h?'selected':''}>${esc(t)}</option>`).join('')}<option value="__new">＋ موضوع جديد…</option></select></div>`).join('')}`);
 $('#sheet').onchange=e=>{const sel=e.target.closest('.sbjsel');if(!sel)return;const i=S.items.find(x=>x.id===sel.dataset.id);if(!i)return;let v=sel.value;if(v==='__new'){v=(prompt('اسم الموضوع الجديد')||'').trim();if(!v){sel.value=h;return}}
  const ts=subjOf(i).filter(t=>t!==h);if(v!=='بلا موضوع')ts.unshift(v);i.subj=subjNorm(ts.join('؛'));i.updated=Date.now();save();render();toast('صار موضوعها «'+v+'»')}}
async function subjAI(){const l=S.items.filter(matches).filter(i=>!isVault(i)&&!subjOf(i).length).slice(0,200);if(!l.length)return;const voc=shelfVocab(S.fieldF,S.nbF);SRTBUSY=true;render();toast('يقترح مواضيع '+l.length+' بطاقة…');
 try{const fx=!!((PREFS.vocab||{})[S.fieldF+'|'+S.nbF]||[]).length;const r=await aiJ('shelftopics',{path:S.fieldF+' › '+S.nbF,items:l.map(i=>({id:i.id,t:ttlOf(i),x:bodyNoTitle(i).slice(0,160)})),topics:voc,fixed:fx});let n=0;l.forEach(i=>{const t=r.map[i.id];if(t&&(!fx||voc.includes(t))){i.subj=subjNorm(t);i.updated=Date.now();n++}});save();toast('أُضيفت مواضيع '+n+' بطاقة ✓ راجعها من «⇄»')}catch(e){toast('تعذّر: '+e.message)}finally{SRTBUSY=false;render()}}
function srtTopicSheet(h){if(S.items.filter(matches).some(i=>subjOf(i).length))return subjSheet(h);const T=srtTopicMap();if(!T)return;const L=S.items.filter(matches).filter(i=>(T.map[i.id]||'غير مصنّف')===h);
 openSheet(`<div class="hd"><h2>⇄ بطاقات «${esc(h)}»</h2><button class="ib" data-act="close">${ic('x')}</button></div><p class="spnote" style="margin:0 0 8px">غيّر موضوع أي بطاقة من القائمة. التغيير يمس العرض فقط، والبطاقة تبقى في رفها.</p>
 ${L.map(i=>`<div class="kv" style="gap:8px"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttlOf(i))}</span><select class="f srtsel" data-id="${i.id}" style="width:auto;max-width:48%">${T.topics.concat(['غير مصنّف']).map(t=>`<option ${t===h?'selected':''}>${esc(t)}</option>`).join('')}<option value="__new">＋ موضوع جديد…</option></select></div>`).join('')}`);
 $('#sheet').onchange=e=>{const sel=e.target.closest('.srtsel');if(!sel)return;let v=sel.value;if(v==='__new'){v=(prompt('اسم الموضوع الجديد')||'').trim();if(!v){sel.value=h;return}T.topics.push(v)}if(v==='غير مصنّف')delete T.map[sel.dataset.id];else T.map[sel.dataset.id]=v;prefsSave();render();toast('نُقلت إلى «'+v+'»')}}
/* معجمي */
let GLOS={q:'',lib:''};
function glosItems(){return S.items.filter(i=>TERMS_SH.includes(i.notebook)&&!isVault(i))}
function sheetGlos(){const all=glosItems(),libs=[...new Set(all.map(i=>i.field))];const q=arNorm(GLOS.q);
 const L=all.filter(i=>(!GLOS.lib||i.field===GLOS.lib)&&(!q||arNorm(ttlOf(i)+' '+i.text).includes(q)));
 const g=[];L.slice().sort((x,y)=>arNorm(ttlOf(x)).localeCompare(arNorm(ttlOf(y)),'ar')).forEach(i=>{const h=arLetter(ttlOf(i));let G=g[g.length-1];if(!G||G.h!==h){G={h,items:[]};g.push(G)}G.items.push(i)});
 openSheet(`<div class="hd"><h2>📖 معجمي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="searchbar">${ic('search')}<input id="glos_q" placeholder="ابحث في ${all.length} مصطلحاً…" value="${esc(GLOS.q)}" type="search"></div>
 <div class="scroll" style="margin-bottom:6px"><span class="chip ${!GLOS.lib?'on':''}" data-act="glos_lib" data-f="">الكل</span>${libs.map(f=>`<span class="chip ${GLOS.lib===f?'on':''}" data-act="glos_lib" data-f="${esc(f)}">${libE(f)} ${esc(f)}</span>`).join('')}</div>
 ${g.length>4?`<nav class="srtx" data-p="gl-" aria-label="فهرس الحروف، اسحب للتنقل">${g.map(G=>`<a data-act="glos_jump" data-h="${esc(G.h)}">${esc(G.h)}</a>`).join('')}</nav>`:''}
 <div id="glos_l">${g.length?g.map(G=>`<div class="srtg" id="gl-${esc(G.h)}"><div class="srth"><b>${esc(G.h)}</b><small>${G.items.length}</small></div>${G.items.map(i=>`<div class="glr" data-act="open" data-id="${i.id}"><b>${esc(ttlOf(i))}</b><span class="glf">${libE(i.field)} ${esc(i.field)}</span><small>${esc(bodyNoTitle(i).replace(/[*#>_`]/g,'').slice(0,110))}</small></div>`).join('')}</div>`).join(''):'<div class="empty">لا مصطلحات مطابقة.</div>'}</div>`);
 const qi=$('#glos_q');if(qi){qi.oninput=()=>{GLOS.q=qi.value;clearTimeout(qi._t);qi._t=setTimeout(()=>{const p=qi.selectionStart;sheetGlos();const n=$('#glos_q');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}},250)}}}
function srtActs(){Object.assign(A,{srt_set:d=>{PREFS.srt=Object.assign({},PREFS.srt||{},{[srtKey()]:d.k});prefsSave();render()},srt_cls:()=>srtClassify(),subj_ai:()=>subjAI(),srt_tmv:d=>srtTopicSheet(d.h),
 srt_tren:d=>{const L=S.items.filter(matches).filter(i=>subjOf(i).includes(d.h));if(L.length){const v=(prompt('الاسم الجديد للموضوع في هذا الرف',d.h)||'').trim();if(!v||v===d.h)return;L.forEach(i=>{i.subj=subjNorm(subjOf(i).map(t=>t===d.h?v:t).join('؛'));i.updated=Date.now()});const vk=S.fieldF+'|'+S.nbF;if(PREFS.vocab&&PREFS.vocab[vk]){PREFS.vocab[vk]=[...new Set(PREFS.vocab[vk].map(t=>t===d.h?v:t))];prefsSave()}save();render();toast('أُعيدت التسمية في '+L.length+' بطاقة');return}const T=srtTopicMap();if(!T)return;const v=(prompt('الاسم الجديد للموضوع',d.h)||'').trim();if(!v||v===d.h)return;T.topics=T.topics.map(t=>t===d.h?v:t);Object.keys(T.map).forEach(id=>{if(T.map[id]===d.h)T.map[id]=v});prefsSave();render()},
 srt_jump:d=>{const el=document.getElementById('srt-'+d.h);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},
 glos_open:()=>{GLOS={q:'',lib:''};sheetGlos()},glos_lib:d=>{GLOS.lib=d.f;sheetGlos()},glos_jump:d=>{const el=document.getElementById('gl-'+d.h);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}})}
srtActs();
/* ---------- الموضوعات والأشكال بدل المجلدات (v2.00) ---------- */
const FORMS={'مخطط':['🗺'],'ورقة عمل':['📝'],'صورة':['🖼'],'قصة':['📖'],'تمرين':['🏋'],'جدول':['📊'],'اقتباس':['❝']};
const subjNorm=s=>[...new Set(String(s||'').split(/\s*[؛;]\s*/).map(x=>x.trim()).filter(Boolean))].join('؛');
const subjOf=i=>String((i&&i.subj)||'').split('؛').map(x=>x.trim()).filter(Boolean);
function shelfVocab(f,nb){const c={};S.items.forEach(i=>{if(i.field===f&&i.notebook===nb)subjOf(i).forEach(t=>c[t]=(c[t]||0)+1)});const V=((PREFS.vocab||{})[f+'|'+nb])||[];V.forEach(t=>{if(!(t in c))c[t]=0});return Object.keys(c).sort((a,b)=>c[b]-c[a]||a.localeCompare(b,'ar'))}
function formRow(l){if(!S.fieldF||!S.nbF)return '';const c={};S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook===S.nbF&&i.form)c[i.form]=(c[i.form]||0)+1});const ks=Object.keys(c);if(!ks.length)return '';
 return `<div class="scroll nbs"><span class="chip ${!S.formF?'on':''}" data-act="form_f" data-f="">كل الأشكال</span>${ks.map(k=>`<span class="chip ${S.formF===k?'on':''}" data-act="form_f" data-f="${esc(k)}">${(FORMS[k]||['🧩'])[0]} ${esc(k)} <small style="opacity:.7">${c[k]}</small></span>`).join('')}</div>`}
function subjBan(){if(!S.subjF)return '';const L=S.items.filter(i=>subjOf(i).includes(S.subjF)&&!isVault(i)),libs=[...new Set(L.map(i=>i.field))];
 return `<div class="card sbjban"><div class="row" style="justify-content:space-between;align-items:center"><b>#${esc(S.subjF)}</b><button class="ib" data-act="subj_clr" aria-label="إلغاء">${ic('x')}</button></div><div class="spnote">${L.length} بطاقة في ${libs.length} ${libs.length>2?'مكتبات':'مكتبة'}: ${libs.map(esc).join('، ')}</div></div>`}
let VM={f:'',nb:''},VMQ=null;const vmRk=f=>{const i=SHELVES.findIndex(d=>d.n===f);return i<0?99:i};
function vmLibs(){const o={};Object.keys(PREFS.vocab||{}).forEach(k=>{const[f,nb]=k.split('|');(o[f]=o[f]||new Set()).add(nb)});S.items.forEach(i=>{if(i.subj&&i.field&&i.notebook&&!isVault(i))(o[i.field]=o[i.field]||new Set()).add(i.notebook)});return o}
function vmCards(t){return S.items.filter(i=>i.field===VM.f&&i.notebook===VM.nb&&subjOf(i).includes(t))}
function vmBody(){const L=vmLibs(),fs=Object.keys(L).sort((a,b)=>vmRk(a)-vmRk(b));if(!fs.includes(VM.f))VM.f=fs[0]||'';const no=(PREFS.nbOrder||{})[VM.f]||((SHELVES.find(d=>d.n===VM.f)||{}).nb)||[];const nbs=VM.f?[...L[VM.f]].sort((a,b)=>(no.indexOf(a)+1||99)-(no.indexOf(b)+1||99)):[];if(!nbs.includes(VM.nb))VM.nb=nbs[0]||'';
 const V=VM.nb?shelfVocab(VM.f,VM.nb):[],cnt=t=>vmCards(t).length;
 let q='';if(VMQ){const n=cnt(VMQ.t);q=`<div class="card vmq"><b>${VMQ.op==='ren'?`تغيير «${esc(VMQ.t)}» إلى «${esc(VMQ.v)}»`:`حذف «${esc(VMQ.t)}»`}</b><div class="spnote" style="margin:4px 0 10px">هذا الموضوع في ${n} بطاقة. ماذا أفعل بها؟</div>
 ${VMQ.op==='ren'?`<button class="btn w" data-act="vm_do" data-m="all">غيّر البطاقات كلها إلى «${esc(VMQ.v)}»</button>`:`<div class="row" style="gap:6px"><select id="vm_to" class="f" style="flex:1">${V.filter(t=>t!==VMQ.t).map(t=>`<option>${esc(t)}</option>`).join('')}</select><button class="btn" data-act="vm_do" data-m="move">انقلها إليه</button></div>`}
 <button class="btn g w" style="margin-top:8px" data-act="vm_do" data-m="strip">احذف الموضوع منها دون بديل</button><button class="btn g w" style="margin-top:8px" data-act="vm_cancel">إلغاء</button></div>`}
 return `<p class="spnote" style="margin:0 0 8px">لكل رف قائمة موضوعات تظهر خيارات في شاشة البطاقة. عدّلها هنا، وإذا مسّ التعديل بطاقات سألتك ماذا أفعل بها.</p>
 <div class="sec"><span>المكتبة</span></div><div class="chips vmc">${fs.map(f=>`<button class="chip ${f===VM.f?'on':''}" data-act="vm_f" data-v="${esc(f)}">${esc(f)}</button>`).join('')}</div>
 <div class="sec"><span>الرف</span></div><div class="chips vmc">${nbs.map(nb=>`<button class="chip ${nb===VM.nb?'on':''}" data-act="vm_nb" data-v="${esc(nb)}">${esc(nb)}</button>`).join('')}</div>
 ${q}<div class="sec"><span>الموضوعات ${V.length?'('+V.length+')':''}</span></div>
 ${V.map(t=>{const n=cnt(t);return `<div class="kv vmr"><span style="flex:1;min-width:0">${esc(t)} <small class="muted">${n?n+' بطاقة':'لا بطاقات'}</small></span><button class="ib" data-act="vm_ren" data-t="${esc(t)}" aria-label="تعديل ${esc(t)}">✎</button><button class="ib" data-act="vm_del" data-t="${esc(t)}" aria-label="حذف ${esc(t)}">${ic('trash')}</button></div>`}).join('')||'<div class="spnote">لا موضوعات لهذا الرف بعد.</div>'}
 ${VM.nb?`<div class="row" style="gap:6px;margin-top:10px"><input id="vm_new" class="f" placeholder="موضوع جديد لهذا الرف" style="flex:1"><button class="btn" data-act="vm_add">＋ أضف</button></div>`:''}`}
function vmSet(V){PREFS.vocab=PREFS.vocab||{};PREFS.vocab[VM.f+'|'+VM.nb]=[...new Set(V)];prefsSave()}
function vmActs(){Object.assign(A,{vm_open:()=>{VM={f:S.fieldF,nb:S.nbF};VMQ=null;sheetSettings('subj')},vm_f:d=>{VM.f=d.v;VM.nb='';VMQ=null;sheetSettings('subj')},vm_nb:d=>{VM.nb=d.v;VMQ=null;sheetSettings('subj')},vm_cancel:()=>{VMQ=null;sheetSettings('subj')},
 vm_add:()=>{const el=$('#vm_new');const v=subjNorm(el?el.value:'');if(!v){if(el)el.focus();return}vmSet(shelfVocab(VM.f,VM.nb).concat(v.split('؛')));toast('أُضيف ✓');sheetSettings('subj')},
 vm_ren:d=>{const v=subjNorm(prompt('الاسم الجديد للموضوع',d.t)||'');if(!v||v===d.t)return;if(vmCards(d.t).length){VMQ={op:'ren',t:d.t,v};sheetSettings('subj');return}vmSet(shelfVocab(VM.f,VM.nb).map(t=>t===d.t?v:t));toast('عُدّل ✓');sheetSettings('subj')},
 vm_del:d=>{if(vmCards(d.t).length){VMQ={op:'del',t:d.t};sheetSettings('subj');return}vmSet(shelfVocab(VM.f,VM.nb).filter(t=>t!==d.t));toast('حُذف ✓');sheetSettings('subj')},
 vm_do:d=>{if(!VMQ)return;const{op,t}=VMQ;let to=op==='ren'?VMQ.v:'';if(d.m==='move'){to=($('#vm_to')||{}).value||'';if(!to)return}if(d.m==='strip')to='';
  const L=vmCards(t);L.forEach(i=>{i.subj=subjNorm(subjOf(i).map(x=>x===t?to:x).filter(Boolean).join('؛'));i.updated=Date.now()});
  let V=shelfVocab(VM.f,VM.nb);V=op==='ren'?V.map(x=>x===t?VMQ.v:x):V.filter(x=>x!==t);vmSet(V);VMQ=null;save();render();
  toast((d.m==='strip'?'حُذف الموضوع من ':'نُقلت ')+L.length+' بطاقة ✓');sheetSettings('subj')}})}
function subjChipsHTML(f,nb,sel){const V=shelfVocab(f,nb);sel.forEach(t=>{if(!V.includes(t))V.push(t)});const op=PREFS.subjOpen!==false;const L=op?V:V.filter(t=>sel.includes(t));const tg=V.length?`<button type="button" class="chip subjtg" data-act="subj_vis" aria-expanded="${op}">${op?'إخفاء القائمة ▴':'كل الموضوعات ('+V.length+') ▾'}</button>`:'';const nw=$('#c_subjnw');if(nw)nw.style.display=op?'':'none';if(!V.length)return '<div class="muted" style="font-size:12px">لا موضوعات لهذا الرف بعد، اكتب أول موضوع</div>';return L.map(t=>`<button type="button" class="chip${sel.includes(t)?' on':''}" data-act="subj_tg" data-t="${esc(t)}">${esc(t)}</button>`).join('')+(!op&&!L.length?'<span class="muted" style="font-size:12px;align-self:center">لم تختر موضوعاً</span>':'')+tg}
function subjChipsRe(){const c=$('#c_subjc'),h=$('#c_subj');if(!c||!h)return;const nb=($('#c_notebook')||{}).value||'';c.innerHTML=subjChipsHTML(($('#c_field')||{}).value||'',nb==='__new'?'':nb,subjOf({subj:h.value}))}
function vocabAdd(f,nb,ts){if(!f||!nb||!ts.length||isVault({field:f,notebook:nb}))return;PREFS.vocab=PREFS.vocab||{};const k=f+'|'+nb,V=PREFS.vocab[k]||[];const nw=ts.filter(t=>!V.includes(t));if(!nw.length)return;PREFS.vocab[k]=V.concat(nw);prefsSave()}
function subjActs(){Object.assign(A,{subj_vis:()=>{PREFS.subjOpen=PREFS.subjOpen===false;prefsSave();subjChipsRe()},subj_tg:d=>{const h=$('#c_subj');if(!h)return;const ts=subjOf({subj:h.value});const i=ts.indexOf(d.t);if(i>=0)ts.splice(i,1);else ts.push(d.t);h.value=subjNorm(ts.join('؛'));dirty.add('c_subj');subjChipsRe()},
 subj_add:()=>{const n=$('#c_subjn'),h=$('#c_subj');if(!n||!h)return;const v=subjNorm(n.value);if(!v){n.focus();return}h.value=subjNorm(h.value+'؛'+v);n.value='';dirty.add('c_subj');subjChipsRe()},subj_go:d=>{S.subjF=d.t;S.fieldF='';S.nbF='';S.topicF='';S.formF='';S.q='';if(typeof closeSheet==='function')try{closeSheet()}catch(e){}S.tab='lib';render();scrollTo(0,0)},
 subj_clr:()=>{S.subjF='';render()},form_f:d=>{S.formF=d.f;render()}})}
/* ---------- ماليّتي: إدارة الشؤون المالية (v2.09 · المرحلة الأولى) ---------- */
const FIN={tx:[],ob:[],loaded:false,loading:false,mo:'',ent:'',pv:null,sec:'dash'};
const FIN_ENTS=[{id:'me',n:'مصاريفي الشخصية',e:'👤',k:'شخصي|مصاريفي|لي'},{id:'h1',n:'الزوجة الأولى (أم فاطمة)',e:'🏠',k:'البيت الأول|البيت الاول|بيت أم فاطمة|بيت ام فاطمة|أم فاطمة|ام فاطمة|فاطمة|الزوجة الأولى|الزوجة الاولى'},{id:'h2',n:'الزوجة الثانية (أم عبدالله)',e:'🏡',k:'البيت الثاني|بيت أم عبدالله|بيت ام عبدالله|أم عبدالله|ام عبدالله|ام عبد الله|أم عبد الله|عبدالله|الزوجة الثانية'}];
const FIN_OUT=[['طعام ومطاعم','🍽','مطعم مطاعم غداء عشاء فطور قهوة كافيه كوفي طلبات talabat deliveroo ستاربكس مكدونالدز برجر بيتزا شاورما وجبة'],
 ['بقالة وسوبرماركت','🛒','بقالة سوبرماركت سوبر كارفور لولو تموينات خضار فواكه لحم دجاج خبز حليب مقاضي'],
 ['وقود ومواصلات','🚗','بنزين وقود ادنوك adnoc سالك تاكسي اوبر أوبر كريم careem باركينج مواقف صيانة غسيل سيارة دارب تأمين مخالفة'],
 ['فواتير وخدمات','💡','كهرباء ماء مياه ديوا طاقة اتصالات دو انترنت إنترنت فاتورة تكييف غاز'],
 ['سكن وإيجار','🏘','إيجار ايجار سكن عقار'],
 ['تعليم','🎓','رسوم جامعة مدرسة كتب كتاب دورة تدريب دراسة'],
 ['صحة','🩺','صيدلية دواء طبيب مستشفى عيادة تحاليل أسنان'],
 ['ملابس وتسوق','🛍','ملابس أحذية احذية أمازون امازون نون تسوق عطر'],
 ['أبناء وأسرة','👨‍👩‍👧','أولاد اولاد بنات مصروف حضانة ألعاب العاب هدية هدايا عيدية'],
 ['اشتراكات','🔁','اشتراك نتفليكس netflix سبوتيفاي spotify icloud آيكلاود جوجل google كلود claude chatgpt سحابة يوتيوب'],
 ['صدقات وزكاة','🤲','صدقة زكاة تبرع'],
 ['سفر','🧳','طيران فندق سفر تذكرة حجز'],
 ['صيانة وإصلاحات','🔧','صيانة سباك كهربائي نجار إصلاح اصلاح تصليح مكيف فني دهان'],
 ['عمالة منزلية','🧹','خادمة الخادمة عاملة العاملة سائق السائق شغالة مربية'],
 ['أخرى','📦','']];
const FIN_IN=[['راتب','💼','راتب معاش'],['دخل إضافي','💰','دخل مكافأة أرباح عمولة إيجار محاضرة استشارة'],['أخرى','📦','']];
const FIN_OBK={bill:['فاتورة','💡'],rent:['إيجار','🏘'],chq:['شيك','🧾'],loan:['قسط أو دين','🏦'],sub:['اشتراك','🔁'],ess:['مصروف أساسي','🛒'],other:['أخرى','📌']};
const FIN_FRQ={monthly:'شهرياً',yearly:'سنوياً',weekly:'أسبوعياً',once:'مرة واحدة'};
const finSet=()=>{PREFS.fin=PREFS.fin||{};const f=PREFS.fin;f.ents=f.ents&&f.ents.length?f.ents:FIN_ENTS.map(x=>({...x}));if(!f.entV){f.ents.forEach(e=>{const d=FIN_ENTS.find(x=>x.id===e.id);if(d){if(['البيت الأول','البيت الثاني'].includes(e.n))e.n=d.n;e.k=d.k}});f.entV=1}f.bud=f.bud||{};f.cur=f.cur||'AED';f.acc=f.acc||[];f.rem=f.rem||{days:3,auto:false,push:false,cal:''};if(f.cats&&f.cats.length&&!FIN.catsOK){FIN.catsOK=1;finCatsSync()}return f};
const finEnt=id=>(finSet().ents.find(e=>e.id===id)||{n:'غير محدد',e:'•'});
const finCatE=(c,k)=>((k==='in'?FIN_IN:FIN_OUT).find(x=>x[0]===c)||['','📦'])[1];
const finMoKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const finMoName=k=>{const [y,m]=k.split('-').map(Number);return ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][m-1]+' '+y};
const finMoShift=(k,n)=>{const [y,m]=k.split('-').map(Number);const d=new Date(y,m-1+n,1);return finMoKey(d.getTime())};
const finFmt=(n,c)=>{const v=Math.round((+n||0)*100)/100,t=Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:Math.abs(v)>=1000?0:2});return (v<0?'\u2066\u2212'+t+'\u2069':t)+' '+((c||finSet().cur)==='AED'?'د.إ':(c||finSet().cur))};
const finAmt=(n,k,c)=>`<bdi dir="ltr">${k==='in'?'+':'−'}${(Math.round((+n||0)*100)/100).toLocaleString('en-US',{maximumFractionDigits:2})}</bdi> ${(c||finSet().cur)==='AED'?'د.إ':(c||finSet().cur)}`;
const finDay=t=>new Date(t).toLocaleDateString('ar-AE-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});
const finUid=()=>'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const finDigits=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/٬/g,',');
function finParse(raw){let s=finDigits(raw).trim();if(!s)return null;
 const m=s.match(/(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?/);if(!m)return {err:'اكتب المبلغ مع الوصف، مثل: بنزين 120'};
 const amount=parseFloat(m[1].replace(/,/g,'')+(m[2]?'.'+m[2]:''));let rest=(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)).replace(/درهم|دراهم|د\.إ|aed|AED/g,' ');
 const low=' '+rest.toLowerCase()+' ';const kind=/راتب|معاش|دخل|استلمت|إيداع|ايداع|مكافأة|مكافاة|أرباح/.test(low)?'in':'out';
 let ts=Date.now();if(/أمس|امس/.test(low)){ts-=864e5;rest=rest.replace(/أمس|امس/,' ')}
 const F=finSet();let ent=FIN.lastEnt||F.ents[0].id;{const al=[];F.ents.forEach(e=>{[e.n,finEntS(e)].concat(String(e.k||'').split('|')).forEach(w=>{w=String(w||'').trim();if(w.length>1)al.push([w,e.id])})});al.sort((a,b)=>b[0].length-a[0].length);for(const [w,id] of al){if(low.includes(' '+w.toLowerCase())||low.includes(w.toLowerCase()+' ')&&w.length>3){ent=id;rest=rest.replace(w,' ');break}}}
 const L=kind==='in'?FIN_IN:FIN_OUT;let cat='أخرى';for(const [c,,kw] of L){if(kw&&kw.split(' ').some(w=>w&&low.includes(w.toLowerCase()))){cat=c;break}}
 const note=rest.replace(/\s+/g,' ').trim().replace(/^لل/,'ال').replace(/^ل(?=[^ل])/,'');const lr=(F.learn||{})[finKeyOf({note})];if(lr&&L.some(x=>x[0]===lr))cat=lr;
 let mem='';for(const m of (F.mem||[])){if(m.n&&m.n.length>1&&(' '+low+' ').includes(m.n.toLowerCase())){mem=m.id;ent=m.ent;if((m.r==='maid'||m.r==='drv')&&cat==='أخرى')cat='عمالة منزلية';break}}
 return {amount,kind,cat,ent,ts,note,mem}}
async function finLoad(force){if(!VAULT.open||!cloud||!user||FIN.loading)return;if(FIN.loaded&&!force)return;FIN.loading=true;
 try{const since=Date.now()-400*864e5;const [a,b]=await Promise.all([sb.from('fin_tx').select('*').gte('ts',since).order('ts',{ascending:false}).limit(5000),sb.from('fin_ob').select('*')]);
  if(a.error||b.error)throw (a.error||b.error);FIN.tx=(a.data||[]).map(r=>({...r,amount:+r.amount}));FIN.ob=(b.data||[]).map(r=>({...r,amount:+r.amount}));FIN.loaded=true;setTimeout(finAfterLoad,300)}
 catch(e){toast('تعذّر تحميل البيانات المالية: '+(e.message||e))}FIN.loading=false;if(S.tab==='fin')render()}
async function finPut(tb,r){r.updated=Date.now();r.user_id=user.id;const {error}=await sb.from(tb).upsert(r);if(error){toast('تعذّر الحفظ: '+error.message);return false}return true}
async function finDel(tb,id){const {error}=await sb.from(tb).delete().eq('id',id);if(error){toast('تعذّر الحذف: '+error.message);return false}return true}
function finAdv(o){const d=new Date(o.due);if(o.freq==='monthly')d.setMonth(d.getMonth()+1);else if(o.freq==='yearly')d.setFullYear(d.getFullYear()+1);else if(o.freq==='weekly')d.setDate(d.getDate()+7);else return null;return d.getTime()}
function finScope(L){return FIN.ent?L.filter(x=>x.ent===FIN.ent):L}
function vFin(){
 if(!VAULT.open)return `<div class="emp" style="margin-top:18px"><div class="emi">🔒</div><b>ماليّتي مقفلة</b><p>بياناتك المالية لا تُحمَّل ولا تظهر إلا بعد فتحها برمزك السري، وتُقفل تلقائياً بعد خمس دقائق من عدم الاستعمال.</p><button class="btn ai" data-act="vault_open">🔓 افتح بالرمز</button></div>`;
 if(!FIN.loaded){finLoad();return `<div class="skl">${'<div class="sk"><i class="a"></i><i class="b"></i><i class="c"></i></div>'.repeat(3)}</div>`}
 const F=finSet();if(!FIN.mo)FIN.mo=finMoKey(Date.now());const mo=FIN.mo,pm=finMoShift(mo,-1),sec=FIN.sec||'dash';
 const isCur=mo===finMoKey(Date.now());const AL=finAlerts(),nb=AL.filter(x=>x.k!=='b').length;
 const head=`<div class="fnhd">${sec==='dash'||sec==='tx'?`<button class="shqb" data-act="fn_mo" data-n="1" aria-label="الشهر التالي" ${isCur?'disabled':''}>›</button><b>${finMoName(mo)}</b><button class="shqb" data-act="fn_mo" data-n="-1" aria-label="الشهر السابق">‹</button>`:`<b style="text-align:right">${{acc:'حساباتي',tools:'الأدوات'}[sec]}</b>`}<span style="flex:1"></span><button class="shqb fbell" data-act="fn_bell" aria-label="التنبيهات">🔔${nb?`<i>${nb}</i>`:''}</button><button class="shqb" data-act="fn_set" aria-label="الإعداد">⚙</button><button class="shqb" data-act="vault_lock" aria-label="اقفل">🔒</button></div>
 <div class="fnseg" role="tablist">${[['dash','🏠','الرئيسية'],['tx','🧾','الحركات'],['acc','🏦','الحسابات'],['tools','🧰','الأدوات']].map(([k,e,t])=>`<button role="tab" aria-selected="${sec===k}" class="${sec===k?'on':''}" data-act="fn_sec" data-s="${k}"><span>${e}</span>${t}${k==='dash'&&FIN.rev.length?`<i>${FIN.rev.length}</i>`:''}</button>`).join('')}</div>
 <div class="scroll fnent"><button class="chip ${!FIN.ent?'on':''}" data-act="fn_ent" data-e="">الكل</button>${F.ents.map(e=>`<button class="chip ${FIN.ent===e.id?'on':''}" data-act="fn_ent" data-e="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 <input type="file" id="fn_rc" accept="image/*" hidden><input type="file" id="fn_st" accept=".pdf,.csv,.xlsx,.xls,image/*" hidden>`;
 if(sec==='acc')return head+finAccHTML();
 if(sec==='tools')return head+finTools()+finInsHTML();
 const inMo=(x,k)=>finMoKey(x.ts)===k;const T=finScope(FIN.tx),M=T.filter(x=>inMo(x,mo)),P=T.filter(x=>inMo(x,pm));
 if(sec==='tx'){const days={};M.slice().sort((a,b)=>b.ts-a.ts).forEach(x=>{const k=new Date(x.ts).toDateString();(days[k]=days[k]||[]).push(x)});
  return head+`<div class="sec"><span>🧾 حركات ${finMoName(mo)}</span><small class="muted">${M.length}</small></div>
  ${M.length?Object.entries(days).map(([k,L])=>`<div class="fnday"><div class="fdh">${finDay(L[0].ts)}<small>${finFmt(L.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0))}</small></div>${L.map(finTxRow).join('')}</div>`).join(''):`<div class="emp"><div class="emi">🧾</div><b>لا حركات في ${finMoName(mo)}</b><p>سجّل من «الرئيسية» بنقرة على البند ثم المبلغ.</p></div>`}`}
 const sum=(L,k)=>L.filter(x=>x.kind===k).reduce((a,x)=>a+x.amount,0);const out=sum(M,'out'),inc=sum(M,'in'),pout=sum(P,'out');
 const dPct=pout?Math.round((out-pout)*100/pout):null;
 const byCat={};M.filter(x=>x.kind==='out').forEach(x=>{byCat[x.cat]=(byCat[x.cat]||0)+x.amount});
 const budOf=c=>FIN.ent?(+F.bud[FIN.ent+'|'+c]||0):F.ents.reduce((a,e)=>a+(+F.bud[e.id+'|'+c]||0),0);
 const cats=FIN_OUT.map(x=>x[0]).filter(c=>byCat[c]||budOf(c));
 const ob=finScope(FIN.ob).filter(finDated).sort((a,b)=>a.due-b.due),soon=ob.filter(o=>o.due<=Date.now()+30*864e5).slice(0,5);
 const pv=FIN.pv,recent=M.slice().sort((a,b)=>b.ts-a.ts).slice(0,4);
 return head+`${isCur?finHero():''}${finGrid()}
${finAskBox()}
 ${pv?`<div class="card fnpv"><div class="fnpva"><b class="${pv.kind==='in'?'in':''}">${finAmt(pv.amount,pv.kind)}</b><small>${esc(pv.note||'')}</small></div>
  <div class="two"><div><label class="l">النوع</label><select id="pv_k" class="f"><option value="out" ${pv.kind==='out'?'selected':''}>مصروف</option><option value="in" ${pv.kind==='in'?'selected':''}>دخل</option></select></div><div><label class="l">لمن</label><select id="pv_e" class="f">${F.ents.map(e=>`<option value="${e.id}" ${pv.ent===e.id?'selected':''}>${e.e} ${esc(finEntS(e))}</option>`).join('')}</select></div></div>
  <label class="l">البند</label><div class="chips fncat">${(pv.kind==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<button type="button" class="chip ${pv.cat===c?'on':''}" data-act="pv_cat" data-c="${esc(c)}">${e} ${esc(c)}</button>`).join('')}</div>
  <div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:2" data-act="pv_save">✓ احفظ</button><button class="btn g" style="flex:1" data-act="pv_x">إلغاء</button></div></div>`:''}
 ${finRevHTML()}
 ${finSumTiles(out,inc,dPct,pm)}

 ${!isCur&&AL.length?`<div class="sec"><span>🔔 تنبيهات</span>${AL.length>3?`<a data-act="fn_bell">الكل (${AL.length})</a>`:''}</div><div class="card falc">${AL.slice(0,3).map(finAlRow).join('')}</div>`:''}
 <div class="sec"><span>📅 المدفوعات القادمة</span><a data-act="fn_ob_new">＋ التزام</a></div>
 ${soon.length?`<div class="card fnob">${soon.map(o=>{const d=Math.ceil((o.due-Date.now())/864e5);return `<div class="fo ${d<0?'late':d<=o.remind?'near':''}"><span class="foi">${(FIN_OBK[o.kind]||FIN_OBK.other)[1]}</span><span class="fot" data-act="fn_ob_ed" data-id="${o.id}"><b>${esc(o.title)}</b><small>${d<0?'متأخر '+(-d)+' يوماً':d===0?'اليوم':d===1?'غداً':'بعد '+d+' أيام'}${o.meta&&o.meta.min?' · الحد الأدنى '+finFmt(o.meta.min):''} · ${finEnt(o.ent).e} ${esc(finEntS(finEnt(o.ent)))}${o.meta&&o.meta.cal?' · 📅':''}</small></span><span class="foa"><b>${finFmt(o.amount,o.cur)}</b><span><button class="tbp" data-act="fn_ob_paid" data-id="${o.id}">✓ دُفع</button>${o.meta&&o.meta.cal?'':`<button class="tbp" data-act="fn_ob_cal" data-id="${o.id}" aria-label="أضف إلى التقويم مع التنبيه">📅</button>`}</span></span></div>`}).join('')}</div>`:`<div class="spnote">${ob.length?'لا مدفوعات خلال الثلاثين يوماً القادمة.':'أضف إيجارك وفواتيرك وأقساطك ومصروفاتك الأساسية، لينبّهك التطبيق قبل مواعيدها.'}</div>`}
 ${ob.length>soon.length?`<a class="lnk" data-act="fn_ob_all" style="display:block;margin:-4px 0 12px;font-size:13px">كل الالتزامات (${ob.length})</a>`:''}
 <div class="sec"><span>🎯 الميزانية حسب البند</span><a data-act="fn_bud">${cats.length?'تعديل':'حدّد ميزانيتك'}</a></div>
 ${cats.length?`<div class="card fnbud">${cats.sort((a,b)=>(byCat[b]||0)-(byCat[a]||0)).map(c=>{const s=byCat[c]||0,b=budOf(c),p=b?Math.min(100,Math.round(s*100/b)):0;return `<button class="fb" data-act="fn_cat" data-c="${esc(c)}"><span class="fbt"><span>${finCatE(c)} ${esc(c)}</span><span><b>${finFmt(s)}</b>${b?` <small>من ${finFmt(b)}</small>`:''}</span></span>${b?`<i class="fbar ${s>=b?'r':s>=b*.8?'y':''}"><i style="width:${p}%"></i></i>`:''}</button>`}).join('')}</div>`:'<div class="spnote">لا مصروفات في هذا الشهر بعد.</div>'}
 ${S.aiOn&&M.length>=5?`<button class="card fnai" data-act="adv_month"><span>🤖</span><span><b>قراءة ذكية لشهرك</b><small>أين ذهب المال، وما الذي يمكن توفيره، وما يستحق الانتباه</small></span></button>`:''}
 ${recent.length?`<div class="sec"><span>🧾 آخر الحركات</span><a data-act="fn_sec" data-s="tx">الكل (${M.length})</a></div>${recent.map(finTxRow).join('')}`:''}`}
function finSafe(inc,out){const now=new Date(),end=new Date(now.getFullYear(),now.getMonth()+1,0,23,59).getTime(),left=Math.max(1,Math.ceil((end-now)/864e5));
 const due=finScope(FIN.ob).filter(o=>finDated(o)&&o.due<=end).reduce((a,o)=>a+o.amount,0);if(!inc)return '';const v=inc-out-due;
 return `<div class="card fsafe ${v<0?'neg':''}"><div><small>المتاح للصرف حتى آخر الشهر</small><b>${finFmt(v)}</b></div><div><small>في اليوم تقريباً</small><b>${v>0?finFmt(v/left):'—'}</b></div><p>الدخل ${finFmt(inc)} − المصروف ${finFmt(out)} − المستحق قبل آخر الشهر ${finFmt(due)}</p></div>`}
function finFreq(){const g={},cut=Date.now()-90*864e5;finScope(FIN.tx).forEach(x=>{if(x.kind!=='out'||x.ts<cut||!x.note)return;const k=x.cat+'|'+x.note.trim()+'|'+x.amount;(g[k]=g[k]||{x,n:0}).n++});return Object.values(g).filter(v=>v.n>=2).sort((a,b)=>b.n-a.n).slice(0,5).map(v=>v.x)}
function finTxRow(x){const a=x.meta&&x.meta.acc&&finAcc(x.meta.acc);return `<button class="ft" data-act="fn_tx" data-id="${x.id}">${a?finLogo(a,34):`<span class="fti">${finCatE(x.cat,x.kind)}</span>`}<span class="ftt"><b>${esc(x.note||x.cat)}</b><small>${esc(x.cat)} · ${finEnt(x.ent).e} ${esc(finEntS(finEnt(x.ent)))}${x.meta&&x.meta.mem&&finMem(x.meta.mem)?' · '+finRel(finMem(x.meta.mem))[1]+' '+esc(finMem(x.meta.mem).n):''}</small></span><b class="fta ${x.kind==='in'?'in':''}">${finAmt(x.amount,x.kind,x.cur)}</b></button>`}
function finGrid(){const c={},cut=Date.now()-90*864e5;FIN.tx.forEach(x=>{if(x.kind==='out'&&x.ts>cut)c[x.cat]=(c[x.cat]||0)+1});
 const L=finOutFor(FIN.ent).map((x,i)=>[x,i]).sort((a,b)=>(a[0][0]==='أخرى')-(b[0][0]==='أخرى')||(c[b[0][0]]||0)-(c[a[0][0]]||0)||a[1]-b[1]).map(([x])=>x);
 return `<div class="fngrid">${L.map(([n,e])=>`<button type="button" class="fgt" data-act="fn_add" data-c="${esc(n)}" data-k="out"><span>${e}</span><small>${esc(n.split(' و')[0])}</small></button>`).join('')}<button type="button" class="fgt in" data-act="fn_add" data-c="راتب" data-k="in"><span>💼</span><small>دخل</small></button><button type="button" class="fgt cam" data-act="rc_pick"><span>📷</span><small>إيصال</small></button></div>
 ${(()=>{const Q=finFreq();return Q.length?`<div class="scroll fnrep">${Q.map(x=>`<button type="button" class="chip" data-act="fn_again" data-id="${x.id}">${finCatE(x.cat)} ${esc(x.note)} <b><bdi dir="ltr">${x.amount}</bdi></b></button>`).join('')}</div>`:''})()}
`}
function sheetFinAdd(cat,kind,pre){pre=pre||{};const F=finSet(),ent=pre.ent||FIN.ent||FIN.lastEnt||F.ents[0].id;const AC=finAccs();
 const acc=pre.acc||(FIN.lastAcc&&FIN.lastAcc[ent])||((AC.find(a=>a.ent===ent&&!finOwe(a))||{}).id)||'';FIN.add={cat,kind,ent,day:0,acc,mem:pre.mem||''};
 const L=kind==='in'?FIN_IN:FIN_OUT;const pd=pre.date&&pre.date!==new Date().toISOString().slice(0,10)?pre.date:'';
 openSheet(`<div class="hd"><h2>${finCatE(cat,kind)} ${esc(cat)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fnamt ${kind==='in'?'in':''}"><input id="fa_a" inputmode="decimal" enterkeyhint="done" autocomplete="off" placeholder="0" aria-label="المبلغ" value="${pre.amount||''}"><span>${F.cur==='AED'?'د.إ':F.cur}</span></div>
 ${kind==='in'?`<div class="chips">${L.map(([c,e])=>`<button type="button" class="chip ${c===cat?'on':''}" data-act="fa_cat" data-c="${esc(c)}">${e} ${esc(c)}</button>`).join('')}</div>`:''}
 <div class="chips" id="fa_e">${F.ents.map(e=>`<button type="button" class="chip ${e.id===ent?'on':''}" data-act="fa_ent" data-e="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 <div class="chips" id="fa_m">${finMemChips(ent,pre.mem||'','fa_mem')}</div>
 ${AC.length?`<div class="chips faac">${AC.map(a=>`<button type="button" class="chip ${a.id===acc?'on':''}" data-act="fa_acc" data-a="${a.id}">${finLogo(a,20)} ${esc(finAccName(a))}${a.l4?` <bdi dir="ltr">••${esc(a.l4)}</bdi>`:''}</button>`).join('')}<button type="button" class="chip ${!acc?'on':''}" data-act="fa_acc" data-a="">💵 نقداً</button></div>`:''}
 <div class="chips" id="fa_d"><button type="button" class="chip ${pd?'':'on'}" data-act="fa_day" data-d="0">اليوم</button><button type="button" class="chip" data-act="fa_day" data-d="1">أمس</button><button type="button" class="chip" data-act="fa_day" data-d="2">قبل يومين</button><input type="date" id="fa_dt" class="f" style="width:auto;min-height:36px;padding:0 8px" aria-label="تاريخ آخر" value="${pd}"></div>
 <input id="fa_n" class="f" style="margin-top:10px" placeholder="ملاحظة (اختياري)" autocomplete="off" value="${esc(pre.note||'')}">
 <button class="btn w fasave" data-act="fa_save">✓ سجّل</button>`);
 const i=$('#fa_a');if(i){i.focus();i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();A.fa_save()}})}}
function sheetFinTx(id){const x=FIN.tx.find(t=>t.id===id);if(!x)return;const F=finSet();const d=new Date(x.ts),loc=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 openSheet(`<div class="hd"><h2>${finCatE(x.cat,x.kind)} تعديل الحركة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <div class="two"><div><label class="l">المبلغ</label><input id="tx_a" class="f" inputmode="decimal" value="${x.amount}"></div><div><label class="l">التاريخ</label><input id="tx_d" class="f" type="date" value="${loc}"></div></div>
 <label class="l">الوصف</label><input id="tx_n" class="f" value="${esc(x.note)}">
 <div class="two"><div><label class="l">النوع</label><select id="tx_k" class="f"><option value="out" ${x.kind==='out'?'selected':''}>مصروف</option><option value="in" ${x.kind==='in'?'selected':''}>دخل</option></select></div><div><label class="l">لمن</label><select id="tx_e" class="f">${F.ents.map(e=>`<option value="${e.id}" ${x.ent===e.id?'selected':''}>${e.e} ${esc(finEntS(e))}</option>`).join('')}</select></div></div>${finMems().length?`<label class="l">الفرد</label><select id="tx_mem" class="f"><option value="">🏠 البيت كله</option>${finMems().map(m=>`<option value="${m.id}" ${x.meta&&x.meta.mem===m.id?'selected':''}>${finRel(m)[1]} ${esc(m.n)} · ${esc(finEntS(finEnt(m.ent)))}</option>`).join('')}</select>`:''}${finAccs().length?`<label class="l">الحساب</label><select id="tx_acc" class="f"><option value="">💵 نقداً</option>${finAccs().map(a=>`<option value="${a.id}" ${x.meta&&x.meta.acc===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}
 <label class="l">البند</label><select id="tx_c" class="f">${(x.kind==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<option ${x.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="tx_save" data-id="${id}">✓ احفظ</button><button class="btn g" style="flex:1;color:#e5484d" data-act="tx_del" data-id="${id}">🗑 حذف</button></div></div>`)}
function sheetFinObAll(){const L=finScope(FIN.ob).slice().sort((a,b)=>(b.active-a.active)||a.due-b.due);const tot=L.filter(o=>o.active&&o.freq==='monthly').reduce((a,o)=>a+o.amount,0)+L.filter(o=>o.active&&o.freq==='yearly').reduce((a,o)=>a+o.amount/12,0);
 openSheet(`<div class="hd"><h2>📅 كل الالتزامات</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin-bottom:10px">ما يلتزمك شهرياً تقريباً: <b>${finFmt(tot)}</b> (والسنوي مقسوم على 12).</div><div class="swl">${L.map(o=>`<button class="swr" data-act="fn_ob_ed" data-id="${o.id}" style="${o.active?'':'opacity:.5'}"><span class="swi">${(FIN_OBK[o.kind]||FIN_OBK.other)[1]}</span><span class="swn">${esc(o.title)}<br><small>${o.meta&&o.meta.nodue?'دين بلا موعد':FIN_FRQ[o.freq]} · ${o.active?(o.meta&&o.meta.nodue?'المتبقي '+finFmt(+o.meta.bal||o.amount,o.cur):finDay(o.due)):(o.meta&&o.meta.paused?'موقوف'+(o.meta.since?' منذ '+finMonths(o.meta.since)+' شهراً':''):o.meta&&o.meta.cond?'مشروط':'منتهٍ')}</small></span><small>${finFmt(o.amount,o.cur)}</small></button>`).join('')}</div>`)}
function sheetFinBud(){const F=finSet();const e=FIN.ent||F.ents[0].id;
 openSheet(`<div class="hd"><h2>🎯 الميزانية الشهرية</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin-bottom:8px">حدّد لكل بند حداً شهرياً، واترك الخانة فارغة لما لا تريد له حداً. ينبّهك التطبيق عند 80% وعند التجاوز.</div>
 <label class="l">الجهة</label><select id="bd_e" class="f" data-act-change="1">${F.ents.map(x=>`<option value="${x.id}" ${x.id===e?'selected':''}>${x.e} ${esc(x.n)}</option>`).join('')}</select>
 <div id="bd_l" class="card" style="margin-top:10px">${finOutFor(e).map(([c,em])=>`<div class="kv"><span>${em} ${esc(c)}</span><input class="f bdi" data-c="${esc(c)}" inputmode="decimal" style="width:110px;text-align:center" value="${F.bud[e+'|'+c]||''}" placeholder="—"></div>`).join('')}</div>
 <button class="btn w" style="margin-top:12px" data-act="bud_save">✓ احفظ الميزانية</button>`);
 const sel=$('#bd_e');if(sel)sel.onchange=()=>{FIN.budE=sel.value;document.querySelectorAll('.bdi').forEach(i=>{i.value=F.bud[sel.value+'|'+i.dataset.c]||''})}}
function sheetFinSet(){const F=finSet();
 openSheet(`<div class="hd"><h2>⚙ إعداد ماليّتي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="sec"><span>الجهات</span></div><div class="card">${F.ents.map(e=>`<div class="row" style="gap:6px;margin-bottom:8px"><input class="f fse" data-id="${e.id}" value="${esc(e.e)}" style="width:54px;text-align:center"><input class="f fsn" data-id="${e.id}" value="${esc(e.n)}" style="flex:1"></div>`).join('')}<small class="muted">يظهر في الأزرار ما بين القوسين إن وُجد، مثل: الزوجة الأولى (أم فاطمة) ← أم فاطمة.</small><button class="btn g w" data-act="fs_addent">＋ جهة أخرى</button></div>
 <button class="btn g w" style="margin-top:10px" data-act="fn_mem">👨‍👩‍👧 أفراد كل بيت والعاملات</button><div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="fn_cats">🏷 البنود</button><button class="btn g" style="flex:1" data-act="fn_cmp">⚖️ مقارنة البيوت</button></div>
 <div class="sec"><span>العملة الأساسية</span></div><select id="fs_cur" class="f">${['AED','SAR','USD','EUR','EGP','KWD','QAR','OMR','BHD'].map(c=>`<option ${F.cur===c?'selected':''}>${c}</option>`).join('')}</select>
 <button class="btn w" style="margin-top:14px" data-act="fs_save">✓ احفظ</button>
 <p class="spnote" style="margin-top:12px">لا يحفظ التطبيق أرقام الحسابات أو البطاقات. والمستشار في المراحل القادمة يحلّل بياناتك ويعرض الخيارات، ولا يغني عن مستشار مالي مرخّص.</p>`)}
function finActs(){Object.assign(A,{fn_txt:()=>{FIN.txt=!FIN.txt;render();if(FIN.txt)setTimeout(()=>{const q=$('#fn_q');q&&q.focus()},30)},
 fn_add:d=>sheetFinAdd(d.c,d.k),
 fa_ent:d=>{if(!FIN.add)return;FIN.add.ent=d.e;FIN.add.mem='';{const m=$('#fa_m');if(m)m.innerHTML=finMemChips(d.e,'','fa_mem')}document.querySelectorAll('#fa_e .chip').forEach(b=>b.classList.toggle('on',b.dataset.e===d.e))},
 fa_day:d=>{if(!FIN.add)return;FIN.add.day=+d.d;FIN.add.dt='';const x=$('#fa_dt');if(x)x.value='';document.querySelectorAll('#fa_d .chip').forEach(b=>b.classList.toggle('on',b.dataset.d===d.d))},
 fa_cat:d=>{if(!FIN.add)return;FIN.add.cat=d.c;document.querySelectorAll('.chips [data-act=fa_cat]').forEach(b=>b.classList.toggle('on',b.dataset.c===d.c));const h=$('#sheet .hd h2');if(h)h.textContent=finCatE(d.c,FIN.add.kind)+' '+d.c},
 fa_save:async()=>{const ad=FIN.add;if(!ad)return;const inp=$('#fa_a');const a=parseFloat(finDigits(inp?inp.value:'').replace(/,/g,''));if(!(a>0)){toast('اكتب المبلغ');inp&&inp.focus();return}
  const dt=($('#fa_dt')||{}).value;let ts=Date.now()-ad.day*864e5;if(dt)ts=new Date(dt+'T12:00').getTime();
  const r={id:finUid(),ts,amount:a,cur:finSet().cur,kind:ad.kind,cat:ad.cat,ent:ad.ent,note:(($('#fa_n')||{}).value||'').trim(),src:ad.src||'tap',meta:Object.assign(ad.acc?{acc:ad.acc}:{},ad.mem?{mem:ad.mem}:{}),created:Date.now()};FIN.lastAcc=FIN.lastAcc||{};FIN.lastAcc[ad.ent]=ad.acc||'';
  const b=$('.fasave');if(b){b.disabled=true;b.textContent='يُسجَّل…'}
  if(await finPut('fin_tx',r)){FIN.tx.unshift(r);FIN.lastEnt=ad.ent;FIN.add=null;FIN.mo=finMoKey(ts);closeSheet();render();toast('سُجّل '+finFmt(a)+' ✓');try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}else if(b){b.disabled=false;b.textContent='✓ سجّل'}},
 fn_mo:d=>{FIN.mo=finMoShift(FIN.mo,+d.n);render()},fn_ent:d=>{FIN.ent=d.e;render()},
 fn_parse:()=>{const q=$('#fn_q');const raw=q?q.value:'';const r=finParse(raw);if(!r){q&&q.focus();return}if(r.err){toast(r.err);return}FIN.pv=r;render();if(r.cat==='أخرى'&&S.aiOn&&r.note){r.ai=1;aiJ('finx',{kind:'sms',text:raw,cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)}).then(o=>{const it=(o.items||[])[0];if(it&&FIN.pv===r&&FIN_OUT.some(c=>c[0]===it.cat)&&it.cat!=='أخرى'){r.cat=it.cat;if(it.merchant&&!r.note)r.note=it.merchant;render();toast('🤖 اقترح الذكاء البند: '+it.cat)}}).catch(()=>{})}setTimeout(()=>{const p=$('.fnpv');p&&p.scrollIntoView({block:'nearest',behavior:'smooth'})},50)},
 pv_cat:d=>{if(FIN.pv){FIN.pv.cat=d.c;render()}},pv_x:()=>{FIN.pv=null;render()},
 pv_save:async()=>{const p=FIN.pv;if(!p)return;p.kind=($('#pv_k')||{}).value||p.kind;p.ent=($('#pv_e')||{}).value||p.ent;if(p.kind==='in'&&!FIN_IN.some(x=>x[0]===p.cat))p.cat=FIN_IN[0][0];if(p.kind==='out'&&!FIN_OUT.some(x=>x[0]===p.cat))p.cat='أخرى';
  const r={id:finUid(),ts:p.ts,amount:p.amount,cur:finSet().cur,kind:p.kind,cat:p.cat,ent:p.ent,note:p.note,src:'quick',meta:{},created:Date.now()};if(await finPut('fin_tx',r)){FIN.tx.unshift(r);FIN.lastEnt=p.ent;FIN.pv=null;FIN.mo=finMoKey(r.ts);render();toast('سُجّل ✓');try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}},
 fn_tx:d=>sheetFinTx(d.id),
 tx_save:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;const a=parseFloat(finDigits($('#tx_a').value).replace(/,/g,''));if(!(a>0)){toast('المبلغ غير صحيح');return}const dt=$('#tx_d').value;const r={...x,amount:a,note:$('#tx_n').value.trim(),kind:$('#tx_k').value,ent:$('#tx_e').value,cat:$('#tx_c').value,ts:dt?new Date(dt+'T12:00').getTime():x.ts};{r.meta={...(x.meta||{})};const ac=$('#tx_acc');if(ac){if(ac.value)r.meta.acc=ac.value;else delete r.meta.acc}const mm=$('#tx_mem');if(mm){if(mm.value)r.meta.mem=mm.value;else delete r.meta.mem}}if(await finPut('fin_tx',r)){if(r.cat!==x.cat&&r.note){const F=finSet();F.learn=F.learn||{};F.learn[finKeyOf(r)]=r.cat;prefsSave()}Object.assign(x,r);closeSheet();render();toast('حُفظ ✓')}},
 tx_del:async d=>{if(!confirm('حذف هذه الحركة؟'))return;if(await finDel('fin_tx',d.id)){FIN.tx=FIN.tx.filter(t=>t.id!==d.id);closeSheet();render();toast('حُذفت')}},
 fn_ob_new:()=>sheetFinOb(null),fn_ob_ed:d=>sheetFinOb(d.id),fn_ob_all:()=>sheetFinObAll(),
 ob_del:async d=>{if(!confirm('حذف هذا الالتزام؟ (الحركات المسجّلة له تبقى)'))return;if(await finDel('fin_ob',d.id)){FIN.ob=FIN.ob.filter(o=>o.id!==d.id);closeSheet();render()}},
 fn_ob_paid:async d=>{const o=FIN.ob.find(x=>x.id===d.id);if(!o)return;if(!confirm(`تسجيل دفع «${o.title}» بمبلغ ${finFmt(o.amount,o.cur)}؟`))return;
  const tx={id:finUid(),ts:Date.now(),amount:o.amount,cur:o.cur,kind:'out',cat:o.cat,ent:o.ent,note:o.title,src:'ob',meta:o.meta&&o.meta.acc?{ob:o.id,acc:o.meta.acc}:{ob:o.id},created:Date.now()};if(o.kind==='loan'&&o.meta&&o.meta.bal)o.meta.bal=Math.max(0,o.meta.bal-o.amount);if(o.meta&&o.meta.card){const c=finAcc(o.meta.card);if(c){const v=finAccBal(c);c.bal=Math.max(0,(v==null?0:v)-o.amount);c.bts=Date.now();prefsSave()}}if(!(await finPut('fin_tx',tx)))return;FIN.tx.unshift(tx);
  const nx=finAdv(o);const r={...o,due:nx||o.due,active:!!nx};if(await finPut('fin_ob',r))Object.assign(o,r);render();toast(nx?'سُجّل الدفع، والموعد القادم '+finDay(nx):'سُجّل الدفع ✓')},
 fn_bud:()=>sheetFinBud(),fn_cat:()=>sheetFinBud(),
 bud_save:()=>{const F=finSet(),e=($('#bd_e')||{}).value;if(!e)return;document.querySelectorAll('.bdi').forEach(i=>{const v=parseFloat(finDigits(i.value).replace(/,/g,''));if(v>0)F.bud[e+'|'+i.dataset.c]=v;else delete F.bud[e+'|'+i.dataset.c]});prefsSave();closeSheet();render();toast('حُفظت الميزانية ✓')},
 fn_set:()=>sheetFinSet(),
 fs_addent:()=>{const F=finSet();F.ents.push({id:'e'+Date.now().toString(36),n:'جهة جديدة',e:'🏷'});sheetFinSet()},
 fs_save:()=>{const F=finSet();document.querySelectorAll('.fsn').forEach(i=>{const e=F.ents.find(x=>x.id===i.dataset.id);if(e&&i.value.trim())e.n=i.value.trim()});document.querySelectorAll('.fse').forEach(i=>{const e=F.ents.find(x=>x.id===i.dataset.id);if(e&&i.value.trim())e.e=i.value.trim()});F.cur=$('#fs_cur').value;prefsSave();closeSheet();render();toast('حُفظ ✓')}})}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='fn_q'){e.preventDefault();A.fn_parse()}});

/* ---------- ماليّتي: الالتقاط الآلي والذكاء (v2.09 · المرحلتان الثانية والثالثة) ---------- */
FIN.rev=[];FIN.chat=[];FIN.inboxN=0;
const finKeyOf=x=>String(x.note||x.merchant||x.cat||'').toLowerCase().replace(/[0-9٠-٩#*\-_.]+/g,' ').replace(/\s+/g,' ').trim().split(' ').slice(0,3).join(' ');
function finIsDup(it){const t=new Date(it.date+'T12:00').getTime();return FIN.tx.some(x=>x.kind===it.kind&&Math.abs(x.amount-it.amount)<0.011&&Math.abs(x.ts-t)<=2.5*864e5)}
function finRevAdd(items,src,accO){const F=finSet();let n=0;items.forEach(it=>{if(!(it.amount>0))return;const k=it.kind==='in'?FIN_IN:FIN_OUT;const lr=(F.learn||{})[finKeyOf({note:it.merchant||it.note})];let cat=k.some(c=>c[0]===it.cat)?it.cat:(it.kind==='in'?'دخل إضافي':'أخرى');if(lr&&k.some(c=>c[0]===lr))cat=lr;
 const dup=finIsDup(it)||FIN.rev.some(r=>r.kind===it.kind&&Math.abs(r.amount-it.amount)<0.011&&r.date===it.date);const ac=finAccMatch(it.card4)||(accO&&finAcc(accO));const nm=it.merchant||it.note||'',kk=finKeyOf({note:nm});const known=kk&&FIN.tx.some(x=>finKeyOf(x)===kk);const unk=it.kind==='out'&&!lr&&!known&&(!!it.unclear||!nm||cat==='أخرى');FIN.rev.push({rid:finUid(),date:it.date,amount:it.amount,kind:it.kind,cat,note:nm,card4:it.card4||'',acc:ac?ac.id:'',ent:ac?ac.ent:'',src,dup,unk:unk&&!dup,on:!dup});n++});return n}
async function finInboxPull(){if(!VAULT.open||!cloud||!user)return;if(!S.aiOn){try{const {count}=await sb.from('fin_inbox').select('id',{count:'exact',head:true});FIN.inboxN=count||0}catch(e){}return}try{const {data,error}=await sb.from('fin_inbox').select('*').order('id').limit(60);if(error||!data||!data.length){FIN.inboxN=0;return}
 FIN.inboxN=data.length;const text=data.map((r,i)=>`--- رسالة ${i+1} (${r.src}) ---\n${r.text}`).join('\n\n');
 const r=await aiJ('finx',{kind:'sms',text,cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)});const n=finRevAdd(r.items||[],'auto');
 const {error:e2}=await sb.from('fin_inbox').delete().in('id',data.map(x=>x.id));if(!e2)FIN.inboxN=0;const u=FIN.rev.filter(x=>x.unk).length;if(n)toast(u?'❓ وصل خصم لم أتعرّف عليه، هل تعرفه؟':'📥 وصلت '+n+' حركة من رسائلك، راجعها');if(S.tab==='fin')render()}catch(e){console.warn('fin inbox',e)}}
function finRevHTML(){if(!FIN.rev.length)return '';const F=finSet();const on=FIN.rev.filter(r=>r.on).length;
 return `<div class="card fnrev"><div class="fnrh"><b>📥 حركات للمراجعة (${FIN.rev.length})</b><small>من رسائلك أو بريدك أو الكشف. المكرر يُستبعد تلقائياً.</small></div>
 ${FIN.rev.some(r=>!r.acc)?`<label class="l">لمن الحركات غير المرتبطة بحساب</label><select id="rv_e" class="f">${F.ents.map(e=>`<option value="${e.id}" ${(FIN.ent||FIN.lastEnt||F.ents[0].id)===e.id?'selected':''}>${e.e} ${esc(finEntS(e))}</option>`).join('')}</select>`:''}
 ${FIN.lastStmt&&S.aiOn?`<button class="btn ai w" style="margin:8px 0" data-act="st_rep">🤖 حلّل الكشف وأعدّ تقريراً</button>`:''}<div class="fnrl">${FIN.rev.map(r=>`<div class="fr ${r.on?'on':''} ${r.dup?'dup':''} ${r.unk&&!r.dis?'unk':''} ${r.dis?'dis':''}"><button type="button" class="frc" data-act="rv_tg" data-id="${r.rid}" aria-label="تحديد">${r.on?'✓':''}</button><span class="frt"><b>${esc(r.note||r.cat)}</b><small>${r.date}${r.acc&&finAcc(r.acc)?' · '+esc(finAccName(finAcc(r.acc))):''}${r.card4?' · ••'+esc(r.card4):''}${r.dup?' · مكرر محتمل':''}</small><select class="frs" data-id="${r.rid}" aria-label="البند">${(r.kind==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<option ${c===r.cat?'selected':''}>${e} ${esc(c)}</option>`).join('')}</select>${r.dis?`<span class="fru">⚠️ ستُحفظ «لا أعرفه» وأذكّرك بمراجعة البنك <a class="lnk" data-act="rv_unk" data-id="${r.rid}" data-v="yes">تراجع</a></span>`:r.unk?`<span class="fru">❓ لم أتعرّف على هذا الخصم، هل تعرفه؟ <button type="button" class="tbp" data-act="rv_unk" data-id="${r.rid}" data-v="yes">أعرفه</button><button type="button" class="tbp" data-act="rv_unk" data-id="${r.rid}" data-v="no">لا أعرفه</button></span>`:''}</span><b class="fta ${r.kind==='in'?'in':''}">${finAmt(r.amount,r.kind)}</b></div>`).join('')}</div>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:2" data-act="rv_save">✓ احفظ المحدد (${on})</button><button class="btn g" style="flex:1;white-space:nowrap" data-act="rv_clear">تجاهل الكل</button></div></div>`}
function finTools(){return `<div class="fntg">${[['rc_pick','📷','صوّر إيصالاً','يقرأ المبلغ والمتجر'],['st_pick','📄','استورد كشفاً','PDF أو Excel أو صورة'],['fn_link','🔗','الربط الآلي','رسائل البنك والبريد'],['fn_rem','🔔','التذكيرات','التقويم والإشعارات'],['fn_debt','🏦','الديون','خطة السداد'],['fn_goals','🎯','الأهداف','والطوارئ'],['fn_zakat','🕌','الزكاة','حاسبة النصاب'],['fn_adv','💬','المستشار','اسأل عن مالك'],['fn_aecb','🏛','تقريري الائتماني','الاتحاد للمعلومات الائتمانية'],['fn_rep','📑','التقارير','التحليلات والتصدير'],['fn_cmp','⚖️','مقارنة البيوت','بنداً ببند'],['fn_mem','👨‍👩‍👧','الأفراد','الأسرة والعاملات'],['fn_cats','🏷','البنود','إضافة وإخفاء'],['fn_bud','📊','الميزانية','حدود البنود'],['fn_wish','🛍','قائمة الرغبات','التوقيت والعروض']].map(([a,e,t,s])=>`<button type="button" class="fnt" data-act="${a}"><span>${e}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>`}
/* الرؤى: الاشتراكات والتسرّب والرسوم */
function finInsights(){const now=Date.now(),cut=now-150*864e5,F=finScope(FIN.tx).filter(x=>x.kind==='out'&&x.ts>cut),g={};F.forEach(x=>{const k=finKeyOf(x);if(!k)return;(g[k]=g[k]||[]).push(x)});
 const obT=FIN.ob.map(o=>o.title.toLowerCase());const subs=[],leaks=[];
 Object.entries(g).forEach(([k,L])=>{L.sort((a,b)=>a.ts-b.ts);const am=L.map(x=>x.amount),avg=am.reduce((a,b)=>a+b,0)/am.length;
  if(L.length>=2){const gaps=L.slice(1).map((x,i)=>(x.ts-L[i].ts)/864e5);const monthly=gaps.length&&gaps.every(d=>d>=24&&d<=37)&&am.every(a=>Math.abs(a-avg)<=Math.max(2,avg*.12));
   if((monthly||L[0].cat==='اشتراكات')&&!obT.some(t=>t.includes(k)||k.includes(t)))subs.push({k,name:L[L.length-1].note||k,amt:L[L.length-1].amount,yr:L[L.length-1].amount*12,cat:L[0].cat,ent:L[L.length-1].ent})}
  const mo=L.filter(x=>finMoKey(x.ts)===FIN.mo);if(mo.length>=5&&avg<=60)leaks.push({k,name:L[L.length-1].note||k,n:mo.length,sum:mo.reduce((a,x)=>a+x.amount,0)})});
 const fees=finScope(FIN.tx).filter(x=>x.kind==='out'&&finMoKey(x.ts)===FIN.mo&&/رسوم|رسم |غرامة|غرامات|فائدة|fee|charge|penalty|late/i.test((x.note||'')+' '+(x.cat||'')));
 return {subs:subs.sort((a,b)=>b.yr-a.yr),leaks:leaks.sort((a,b)=>b.sum-a.sum),fees}}
function finInsHTML(){const I=finInsights();if(!I.subs.length&&!I.leaks.length&&!I.fees.length)return '';const yr=I.subs.reduce((a,s)=>a+s.yr,0);
 return `<div class="sec"><span>🔎 ما قد تغفل عنه</span></div><div class="card fnins">
 ${I.subs.length?`<div class="fih">🔁 مدفوعات متكررة لم تُسجَّل التزاماً: <b>${finFmt(yr)}</b> في السنة</div>${I.subs.slice(0,6).map(s=>`<div class="fi"><span><b>${esc(s.name)}</b><small>${finFmt(s.amt)} شهرياً ≈ ${finFmt(s.yr)} سنوياً</small></span><button class="tbp" data-act="ins_ob" data-k="${esc(s.k)}">＋ التزام</button></div>`).join('')}`:''}
 ${I.leaks.length?`<div class="fih">💧 مصروفات صغيرة متكررة هذا الشهر</div>${I.leaks.slice(0,4).map(l=>`<div class="fi"><span><b>${esc(l.name)}</b><small>${l.n} مرة = ${finFmt(l.sum)}</small></span></div>`).join('')}`:''}
 ${I.fees.length?`<div class="fih">⚠️ رسوم وغرامات هذا الشهر: <b>${finFmt(I.fees.reduce((a,x)=>a+x.amount,0))}</b></div>${I.fees.slice(0,4).map(x=>`<div class="fi"><span><b>${esc(x.note||x.cat)}</b><small>${finDay(x.ts)}</small></span><b>${finFmt(x.amount)}</b></div>`).join('')}`:''}</div>`}
/* الديون وخطة السداد */
function finMonths(d){const a=new Date(d),n=new Date();return Math.max(0,(n.getFullYear()-a.getFullYear())*12+n.getMonth()-a.getMonth()+(n.getDate()>=a.getDate()?1:0))}
function finDated(o){return o.active&&!(o.meta&&o.meta.nodue)}
function finDebts(){return finScope(FIN.ob).filter(o=>o.active&&o.kind==='loan').map(o=>({id:o.id,n:o.title,bal:+(o.meta&&o.meta.bal)||0,rate:+(o.meta&&o.meta.rate)||0,min:o.amount}))}
function finPlan(D,extra,how){let L=D.filter(d=>d.bal>0).map(d=>({...d})),m=0,int=0,order=[];if(!L.length)return {m:0,int:0,order:[]};const budget=L.reduce((a,d)=>a+d.min,0)+(+extra||0);
 while(L.some(d=>d.bal>0.5)&&m<600){m++;L.forEach(d=>{if(d.bal>0){const i=d.bal*d.rate/1200;d.bal+=i;int+=i}});let pool=budget;
  L.forEach(d=>{if(d.bal>0){const p=Math.min(d.min,d.bal);d.bal-=p;pool-=p}});
  const act=L.filter(d=>d.bal>0.5).sort(how==='av'?(a,b)=>b.rate-a.rate||a.bal-b.bal:(a,b)=>a.bal-b.bal||b.rate-a.rate);for(const d of act){if(pool<=0)break;const p=Math.min(pool,d.bal);d.bal-=p;pool-=p}
  L.forEach(d=>{if(d.bal<=0.5&&!order.includes(d.n)){d.bal=0;order.push(d.n)}})}
 return {m,int,order,stuck:m>=600}}
function sheetFinDebt(){const D=finDebts(),ex=+(FIN.extra||0);const miss=D.filter(d=>!d.bal);
 const P=(h)=>{const r=finPlan(D,ex,h);const end=new Date();end.setMonth(end.getMonth()+r.m);return `<div class="fdp"><b>${h==='sb'?'❄️ الأصغر أولاً':'⛰️ الأعلى فائدة أولاً'}</b><small>${h==='sb'?'تتخلص من دين كامل بسرعة فتشعر بالإنجاز':'أقل تكلفة إجمالية'}</small>${r.stuck?'<p class="neg">الأقساط الحالية لا تكفي لتغطية الفوائد. زد المبلغ الشهري.</p>':`<p>تتحرر من الديون بعد <b>${r.m}</b> شهراً (${end.toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'})})</p><p>مجموع الفوائد: <b>${finFmt(r.int)}</b></p><p class="muted">الترتيب: ${r.order.map(esc).join(' ← ')}</p>`}</div>`};
 openSheet(`<div class="hd"><h2>🏦 الديون وخطة السداد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${D.length?`<div class="card">${D.map(d=>`<div class="kv"><span><b>${esc(d.n)}</b><br><small class="muted">قسط ${finFmt(d.min)}${d.rate?' · فائدة '+d.rate+'%':''}</small></span><span>${d.bal?finFmt(d.bal):`<a class="lnk" data-act="fn_ob_ed" data-id="${d.id}">أدخل المتبقي</a>`}</span></div>`).join('')}<div class="kv"><b>المجموع</b><b>${finFmt(D.reduce((a,d)=>a+d.bal,0))}</b></div></div>
 <label class="l">مبلغ إضافي شهرياً فوق الأقساط</label><input id="db_x" class="f" inputmode="decimal" value="${ex||''}" placeholder="مثل 500">
 <div id="db_p">${miss.length===D.length?'<p class="spnote">أدخل المبلغ المتبقي لكل دين لأحسب لك الخطة.</p>':P('sb')+P('av')}</div>`:`<div class="emp"><div class="emi">🏦</div><b>لا ديون مسجّلة</b><p>أضف كل دين التزاماً من نوع «قسط أو دين»، واكتب المتبقي منه ونسبة الفائدة إن وُجدت.</p><button class="btn" data-act="fn_ob_new_loan">＋ دين جديد</button></div>`}
 <button class="btn g w" style="margin-top:10px" data-act="fn_ob_new_loan">＋ دين آخر</button>`);
 const x=$('#db_x');if(x)x.oninput=()=>{FIN.extra=parseFloat(finDigits(x.value).replace(/,/g,''))||0;const b=$('#db_p');if(b&&miss.length!==D.length)b.innerHTML=P('sb')+P('av')}}
/* الأهداف وصندوق الطوارئ */
function finAvgOut(){const ks=[1,2,3].map(n=>finMoShift(finMoKey(Date.now()),-n));const s=ks.map(k=>FIN.tx.filter(x=>x.kind==='out'&&finMoKey(x.ts)===k).reduce((a,x)=>a+x.amount,0)).filter(v=>v>0);return s.length?s.reduce((a,b)=>a+b,0)/s.length:0}
function sheetFinGoals(){const F=finSet();F.goals=F.goals||[];const av=finAvgOut(),em=F.goals.find(g=>g.em);
 openSheet(`<div class="hd"><h2>🎯 الأهداف والطوارئ</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>🛟 صندوق الطوارئ</b><p class="spnote" style="margin:6px 0">${av?`متوسط مصروفك الشهري في آخر ثلاثة أشهر ${finFmt(av)}. المستحسن أن يغطي الصندوق 3 إلى 6 أشهر: من <b>${finFmt(av*3)}</b> إلى <b>${finFmt(av*6)}</b>.`:'يُحسب الحد المستحسن بعد تسجيل مصروفات شهر كامل على الأقل.'}</p>${em?'':`<button class="btn g w" data-act="gl_em">＋ أنشئ هدف الطوارئ${av?' ('+finFmt(av*3)+')':''}</button>`}</div>
 ${F.goals.map(g=>{const p=g.target?Math.min(100,Math.round(g.saved*100/g.target)):0;const left=g.target-g.saved;const mo=g.due?Math.max(1,Math.round((g.due-Date.now())/(30*864e5))):0;return `<div class="card fgl"><div class="kv"><b>${g.em?'🛟':'🎯'} ${esc(g.n)}</b><span>${finFmt(g.saved)} / ${finFmt(g.target)}</span></div><i class="fbar"><i style="width:${p}%"></i></i><small class="muted">${p}%${left>0&&mo?' · تحتاج '+finFmt(left/mo)+' شهرياً حتى '+new Date(g.due).toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'}):''}</small><div class="row" style="gap:6px;margin-top:8px"><button class="tbp" data-act="gl_add" data-id="${g.id}">＋ أضف مبلغاً</button><button class="tbp" data-act="gl_del" data-id="${g.id}">حذف</button></div></div>`}).join('')}
 <div class="card"><b>＋ هدف جديد</b><input id="gl_n" class="f" placeholder="مثل: سيارة، عمرة، دفعة أولى" style="margin-top:8px"><div class="two"><div><label class="l">المبلغ المطلوب</label><input id="gl_t" class="f" inputmode="decimal"></div><div><label class="l">الموعد (اختياري)</label><input id="gl_d" class="f" type="month"></div></div><button class="btn w" style="margin-top:10px" data-act="gl_new">أضف الهدف</button></div>`)}
/* حاسبة الزكاة */
function sheetFinZakat(){const F=finSet(),z=F.zk||{};const v=k=>z[k]||'';
 openSheet(`<div class="hd"><h2>🕌 زكاة المال</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l">النقد والأرصدة والمدخرات</label><input id="zk_c" class="f" inputmode="decimal" value="${v('c')}">
 <label class="l">ذهب مدّخر (بالغرام، بعيار 24 أو ما يعادله)</label><input id="zk_g" class="f" inputmode="decimal" value="${v('g')}">
 <label class="l">ديون لك يُرجى سدادها</label><input id="zk_r" class="f" inputmode="decimal" value="${v('r')}">
 <label class="l">ديون حالّة عليك</label><input id="zk_p" class="f" inputmode="decimal" value="${v('p')}">
 <label class="l">سعر غرام الذهب عيار 24 اليوم</label><div class="row" style="gap:6px"><input id="zk_pr" class="f" inputmode="decimal" style="flex:1" value="${v('pr')}"><button class="btn g" data-act="zk_price">${S.aiOn?'🔎 سعر اليوم':'—'}</button></div><small class="muted" id="zk_src">${z.src?esc(z.src):''}</small>
 <button class="btn w" style="margin-top:12px" data-act="zk_calc">احسب</button><div id="zk_out"></div></div>
 <p class="spnote">النصاب قيمة 85 غراماً من الذهب، والزكاة ربع العشر (2.5%) إذا بلغ صافي المال النصاب وحال عليه حول قمري كامل. هذه حاسبة تقريبية، والتفاصيل كالذهب الملبوس ومال التجارة يُرجع فيها إلى أهل العلم.</p>`)}
/* المستشار */
function finCtx(){const F=finSet(),ks=[0,1,2].map(n=>finMoShift(finMoKey(Date.now()),-n));const ent=id=>finEnt(id).n;
 const months=ks.map(k=>{const L=FIN.tx.filter(x=>finMoKey(x.ts)===k);const by={},be={},mer={};L.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount;be[ent(x.ent)]=(be[ent(x.ent)]||0)+x.amount;const m=finKeyOf(x);if(m)mer[m]=(mer[m]||0)+x.amount});
  return {شهر:finMoName(k),الدخل:Math.round(L.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amount,0)),المصروف:Math.round(L.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0)),حسب_البند:by,حسب_الجهة:be,أعلى_الجهات_صرفاً:Object.entries(mer).sort((a,b)=>b[1]-a[1]).slice(0,12)}});
 const I=finInsights();
 return {العملة:F.cur,الجهات:F.ents.map(e=>e.n),الشهور:months,الميزانيات:Object.fromEntries(Object.entries(F.bud).map(([k,v])=>[ent(k.split('|')[0])+' | '+k.split('|')[1],v])),
  الالتزامات:FIN.ob.filter(o=>o.active).map(o=>({الاسم:o.title,المبلغ:o.amount,التكرار:FIN_FRQ[o.freq],النوع:(FIN_OBK[o.kind]||[''])[0],الجهة:ent(o.ent),المتبقي:o.meta&&o.meta.bal||undefined,الفائدة:o.meta&&o.meta.rate||undefined})),
  الأهداف:(F.goals||[]).map(g=>({الهدف:g.n,المطلوب:g.target,المدّخر:g.saved})),متكرر_غير_مسجل:I.subs.slice(0,8).map(s=>[s.name,s.amt]),متوسط_المصروف_الشهري:Math.round(finAvgOut()),التقرير_الائتماني:finSet().aecb?{الدرجة:finSet().aecb.score,الأقساط:finSet().aecb.facilities.reduce((a,f)=>a+f.installment,0),الرصيد_القائم:finSet().aecb.facilities.reduce((a,f)=>a+f.balance,0),متأخرات:finSet().aecb.facilities.reduce((a,f)=>a+f.overdue,0)}:undefined,خصومات_مجهولة:FIN.tx.filter(x=>x.meta&&x.meta.dis).length,الأفراد:finMems().map(m=>({الصفة:finRel(m)[0],البيت:finEntS(finEnt(m.ent)),مصروف_الشهر:FIN.tx.filter(x=>x.kind==='out'&&x.meta&&x.meta.mem===m.id&&finMoKey(x.ts)===finMoKey(Date.now())).reduce((a,x)=>a+x.amount,0)})),الحسابات:finAccs().map(a=>({البنك:finAccName(a),النوع:(FIN_ACT[a.t]||[''])[0],الجهة:ent(a.ent),[finOwe(a)?'المستحق':'الرصيد']:finAccBal(a)}))}}
function sheetFinAdv(){const C=FIN.chat;
 openSheet(`<div class="hd"><h2>💬 المستشار المالي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fnchat" id="fc_l">${C.length?C.map(m=>`<div class="fcm ${m.r}">${m.r==='a'?mdLite(m.t):esc(m.t)}</div>`).join(''):`<p class="spnote">أسأله عن مالك بلغتك، ويجيبك من بياناتك المسجّلة وحدها: آخر ثلاثة أشهر، والتزاماتك، وديونك، وأهدافك.</p>`}</div>
 <div class="chips" style="margin:8px 0">${['راجع لي هذا الشهر','أين أستطيع أن أوفّر؟','ضع لي خطة لسداد ديوني','كم أدّخر شهرياً لأهدافي؟','هل أستطيع تحمّل مصروف جديد؟'].map(q=>`<button type="button" class="chip" data-act="adv_q" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <div class="row" style="gap:6px"><textarea id="fc_q" class="f" rows="2" style="flex:1" placeholder="اكتب سؤالك…"></textarea><button class="btn ai" data-act="adv_send">إرسال</button></div>
 <p class="spnote" style="margin-top:8px">ما يرسَل للمستشار ملخصات بالأرقام والبنود وأسماء الجهات، بلا أرقام حسابات أو بطاقات. وهو قراءة لبياناتك لا استشارة مرخّصة.</p>`);const l=$('#fc_l');if(l)l.scrollTop=l.scrollHeight}
const mdLite=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#+\s*(.+)$/gm,'<b>$1</b>').replace(/^[-•]\s+/gm,'• ').replace(/\n/g,'<br>');
/* التقارير */
function finRange(k){const n=new Date();if(k==='pm')return [finMoShift(finMoKey(Date.now()),-1)];if(k==='yr'){const y=n.getFullYear();return Array.from({length:12},(_,i)=>y+'-'+String(i+1).padStart(2,'0'))}return [finMoKey(Date.now())]}
function sheetFinRep(){const RP=finReps();openSheet(`<div class="hd"><h2>📑 التقارير</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${RP.length?`<div class="sec"><span>تقارير التحليل</span></div><div class="swl">${RP.map(r=>`<button class="swr" data-act="rep_open" data-id="${r.id}"><span class="swi">📑</span><span class="swn">${esc(r.t)}<br><small>${relT(r.ts)}</small></span></button>`).join('')}</div>`:`<p class="spnote">تظهر هنا تقارير تحليل الكشوف بعد أن ترسل كشف حساب وتضغط «🤖 حلّل الكشف».</p>`}
 <div class="sec"><span>📤 تصدير الحركات</span></div>
 <label class="l">الفترة</label><select id="rp_k" class="f"><option value="cm">هذا الشهر</option><option value="pm">الشهر السابق</option><option value="yr">هذه السنة</option></select>
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-act="rp_csv">⬇ ملف Excel ‏(CSV)</button><button class="btn g" style="flex:1" data-act="rp_pdf">🖨 طباعة أو PDF</button></div>
 <p class="spnote" style="margin-top:10px">الملف يُنشأ على جهازك، ولا يُرسل إلى أي جهة.</p>`)}
function finRepRows(k){const R=finRange(k);return finScope(FIN.tx).filter(x=>R.includes(finMoKey(x.ts))).sort((a,b)=>a.ts-b.ts)}
/* الربط الآلي: رسائل البنك والبريد */
function sheetFinLink(tok){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/fin_inbox_add';
 const gs=`// ماليّتي — يرسل رسائل البنوك من هذا البريد إلى التطبيق كل ساعة
const TOKEN = '${tok||'ضع_رمزك_هنا'}';
const URL = '${url}';
const KEY = '${CFG.SUPABASE_ANON_KEY}';
// عدّل هذا السطر: عناوين البنوك التي تصلك منها رسائل الخصم
const QUERY = 'from:(bank1.ae OR bank2.com) newer_than:3d -label:maaliyati';
function run(){
  const lab = GmailApp.getUserLabelByName('maaliyati') || GmailApp.createLabel('maaliyati');
  GmailApp.search(QUERY, 0, 30).forEach(th => {
    th.getMessages().forEach(m => {
      const t = (m.getSubject() + '\\n' + m.getPlainBody()).slice(0, 3500);
      UrlFetchApp.fetch(URL, {method:'post', contentType:'application/json', headers:{apikey:KEY},
        payload: JSON.stringify({p_token:TOKEN, p_text:t, p_src:'email'}), muteHttpExceptions:true});
    });
    th.addLabel(lab);
  });
}`;FIN.gs=gs;
 openSheet(`<div class="hd"><h2>🔗 الربط الآلي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card">${tok?`<b>رمزك السري (يظهر الآن فقط):</b><code class="fcode">${esc(tok)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(tok)}">نسخ الرمز</button><p class="spnote">ضعه في الاختصار وفي برنامج البريد. إن تسرّب فأنشئ رمزاً جديداً فيبطل القديم.</p>`:`<p class="spnote">يحتاج الربط رمزاً سرياً خاصاً بماليّتي، منفصلاً عن رمز المشاركة.</p><button class="btn" data-act="fl_tok">${FIN.tokOn?'أنشئ رمزاً جديداً (يبطل القديم)':'أنشئ الرمز'}</button>`}</div>
 <div class="sec"><span>📱 رسائل البنك على الآيفون</span></div><div class="card fstep"><b>١.</b> افتح تطبيق «الاختصارات» ← «الأتمتة» ← «＋» ← «الرسالة». في «المرسل» اختر جهة البنك، و«يحتوي على» اكتب كلمة مثل «تم خصم» أو «Purchase»، واختر «تشغيل فوراً».<br>
 <b>٢.</b> أضف إجراء «الحصول على محتويات عنوان URL» وضع فيه:<code class="fcode">${esc(url)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(url)}">نسخ العنوان</button><br>الطريقة <b>POST</b>. الرؤوس: <code>apikey</code> وقيمته المفتاح العام <button class="btn g" data-act="sh_cp" data-v="${esc(CFG.SUPABASE_ANON_KEY)}">نسخ المفتاح العام</button>، و<code>Content-Type</code> وقيمته <code>application/json</code>.<br>
 نص الطلب JSON بثلاثة حقول: <code>p_token</code> رمزك، و<code>p_text</code> المتغير «الرسالة ← المحتوى»، و<code>p_src</code> وقيمته <code>sms</code>.<br>
 <b>٣.</b> كرّر الأتمتة لكل بنك. تصل الحركات إلى «📥 الوارد» عند فتح ماليّتي، فتراجعها بنقرة.</div>
 <div class="sec"><span>✉️ بريد الخصم (Gmail وبقية الحسابات)</span></div><div class="card fstep"><b>١.</b> اختر حساب Gmail واحداً يكون «المجمِّع». وفي حساباتك الأخرى (Outlook وiCloud وغيرها) أنشئ قاعدة تحوّل رسائل البنوك وحدها إليه.<br>
 <b>٢.</b> في حساب المجمِّع افتح <b>script.google.com</b> ← «مشروع جديد»، والصق هذا البرنامج${tok?' (فيه رمزك)':' (ضع رمزك مكان العبارة المحددة)'}، وعدّل سطر QUERY بعناوين بنوكك:<button class="btn g" data-act="fl_cpgs">نسخ البرنامج</button><pre class="fcode" dir="ltr">${esc(gs)}</pre>
 <b>٣.</b> اضغط «تشغيل» مرة واحدة ووافق على الأذونات، ثم من «المشغّلات» (الساعة) أضف مشغّلاً لدالة run «بحسب الوقت ← كل ساعة».</div>
 <p class="spnote">لا يرى التطبيق إلا ما يصله من رسائل البنوك. والرمز وحده يتيح الإضافة إلى صندوقك، ولا يتيح قراءة شيء.</p>`)}
/* قراءة ملف الكشف */
async function finStmtText(f){const n=(f.name||'').toLowerCase();
 if(/\.pdf$/.test(n)||f.type==='application/pdf'){const P=await pdfJs();const doc=await P.getDocument({data:await f.arrayBuffer()}).promise;let t='';for(let i=1;i<=Math.min(doc.numPages,15);i++){const pg=await doc.getPage(i);const c=await pg.getTextContent();t+=c.items.map(x=>x.str).join(' ')+'\n'}return t}
 if(/\.xlsx?$/.test(n)){await loadJS('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js');const wb=XLSX.read(await f.arrayBuffer());return wb.SheetNames.slice(0,3).map(s=>XLSX.utils.sheet_to_csv(wb.Sheets[s])).join('\n')}
 return await f.text()}
function finActs2(){Object.assign(A,{
 rv_open:()=>{if(FIN.rev.length){FIN.sec='dash';render();setTimeout(()=>{const r=$('.fnrev');r&&r.scrollIntoView({block:'start',behavior:'smooth'})},60)}else{toast('لا حركات للمراجعة الآن');finInboxPull()}},
 rv_tg:d=>{const r=FIN.rev.find(x=>x.rid===d.id);if(r){r.on=!r.on;render()}},
 rv_clear:()=>{if(!confirm('تجاهل كل الحركات الواردة؟'))return;FIN.rev=[];render()},
 rv_save:async()=>{const ent=($('#rv_e')||{}).value||finSet().ents[0].id;document.querySelectorAll('.frs').forEach(s=>{const r=FIN.rev.find(x=>x.rid===s.dataset.id);if(r)r.cat=s.value.replace(/^\S+\s/,'')});
  const L=FIN.rev.filter(r=>r.on);if(!L.length){toast('حدّد حركة واحدة على الأقل');return}let ok=0;
  for(const r of L){const meta={};if(r.card4)meta.card4=r.card4;if(r.acc)meta.acc=r.acc;if(r.dis)meta.dis='open';const tx={id:finUid(),ts:new Date(r.date+'T12:00').getTime(),amount:r.amount,cur:finSet().cur,kind:r.kind,cat:r.cat,ent:r.ent||ent,note:r.note,src:r.src,meta,created:Date.now()};if(await finPut('fin_tx',tx)){FIN.tx.unshift(tx);ok++}}
  FIN.rev=FIN.rev.filter(r=>!r.on);FIN.lastEnt=ent;render();toast('حُفظت '+ok+' حركة ✓')},
 rc_pick:()=>{if(!S.aiOn){toast('قراءة الإيصال تحتاج تفعيل الذكاء');return}const i=$('#fn_rc');if(i){i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;toast('📷 يقرأ الإيصال…');try{const img=await imgToJpeg(f);const r=await aiJ('finx',{kind:'receipt',img,cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)});const it=(r.items||[])[0];if(!it){toast('لم أجد مبلغاً واضحاً في الصورة');return}
  if((r.items||[]).length>1){finRevAdd(r.items,'receipt');FIN.sec='dash';render();toast('في الإيصال أكثر من حركة، راجعها في الوارد');return}{const ac=finAccMatch(it.card4);sheetFinAdd(FIN_OUT.some(c=>c[0]===it.cat)?it.cat:'أخرى',it.kind,{amount:it.amount,note:it.merchant,date:it.date,acc:ac?ac.id:''})}}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}};i.click()}},
 st_pick:()=>{if(!S.aiOn){toast('قراءة الكشف تحتاج تفعيل الذكاء');return}const i=$('#fn_st');if(i){i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;toast('📄 يقرأ الكشف، قد يستغرق دقيقة…');try{let r;if(/^image\//.test(f.type)){r=await aiJ('finx',{kind:'stmt',img:await imgToJpeg(f),cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)})}else{const t=await finStmtText(f);r=await aiJ('finx',{kind:'stmt',text:t.slice(0,60000),cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)})}
  const n=finRevAdd(r.items||[],'stmt');const d=FIN.rev.filter(x=>x.src==='stmt'&&x.dup).length;FIN.sec='dash';render();setTimeout(()=>{const v=$('.fnrev');v&&v.scrollIntoView({block:'start',behavior:'smooth'})},60);toast(n?`وجدت ${n} حركة${d?'، منها '+d+' مسجّلة من قبل فاستبعدتها':''}`:'لم أجد حركات في الملف')}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}};i.click()}},
 ins_ob:d=>{const I=finInsights(),s=I.subs.find(x=>x.k===d.k);if(!s)return;sheetFinOb(null,{title:s.name,amount:s.amt,kind:'sub',cat:s.cat==='أخرى'?'اشتراكات':s.cat,ent:s.ent})},
 fn_debt:()=>sheetFinDebt(),fn_ob_new_loan:()=>sheetFinOb(null,{kind:'loan',cat:'أخرى',title:''}),
 fn_goals:()=>sheetFinGoals(),
 gl_em:()=>{const F=finSet();F.goals=F.goals||[];const av=finAvgOut();F.goals.unshift({id:finUid(),n:'صندوق الطوارئ',target:Math.round(av*3)||10000,saved:0,due:0,em:true});prefsSave();sheetFinGoals()},
 gl_new:()=>{const F=finSet();F.goals=F.goals||[];const n=$('#gl_n').value.trim(),t=parseFloat(finDigits($('#gl_t').value).replace(/,/g,'')),d=$('#gl_d').value;if(!n||!(t>0)){toast('اكتب الاسم والمبلغ');return}F.goals.push({id:finUid(),n,target:t,saved:0,due:d?new Date(d+'-28').getTime():0});prefsSave();sheetFinGoals();toast('أُضيف الهدف ✓')},
 gl_add:d=>{const F=finSet(),g=(F.goals||[]).find(x=>x.id===d.id);if(!g)return;const v=parseFloat(finDigits(prompt('المبلغ الذي ادّخرته لهذا الهدف (اكتب بالسالب للسحب)','')||'').replace(/,/g,''));if(!v)return;g.saved=Math.max(0,(g.saved||0)+v);prefsSave();sheetFinGoals()},
 gl_del:d=>{const F=finSet();if(!confirm('حذف هذا الهدف؟'))return;F.goals=(F.goals||[]).filter(x=>x.id!==d.id);prefsSave();sheetFinGoals()},
 fn_zakat:()=>sheetFinZakat(),
 zk_price:async()=>{if(!S.aiOn)return;const b=$('[data-act=zk_price]');if(b){b.disabled=true;b.textContent='يبحث…'}try{const r=await aiJ('goldprice',{});$('#zk_pr').value=r.g24;$('#zk_src').textContent='المصدر: '+(r.src||'بحث الويب')+(r.date?' · '+r.date:'')+' — تحقّق منه قبل الاعتماد'}catch(e){toast(e.message||'تعذّر')}if(b){b.disabled=false;b.textContent='🔎 سعر اليوم'}},
 zk_calc:()=>{const F=finSet(),g=k=>parseFloat(finDigits($('#zk_'+k).value).replace(/,/g,''))||0;const z={c:g('c'),g:g('g'),r:g('r'),p:g('p'),pr:g('pr'),src:($('#zk_src')||{}).textContent||''};F.zk=z;prefsSave();
  const out=$('#zk_out');if(!z.pr){out.innerHTML='<p class="neg">أدخل سعر غرام الذهب.</p>';return}const nis=85*z.pr,net=z.c+z.g*z.pr+z.r-z.p;
  finArchive('حساب الزكاة · '+finToday(),[`- النقد والأرصدة: ${finFmt(z.c)}`,`- الذهب: ${z.g} غ × ${finFmt(z.pr)}`,`- ديون لك: ${finFmt(z.r)} · ديون عليك: ${finFmt(z.p)}`,`- صافي المال: ${finFmt(net)}`,`- النصاب (85 غ ذهب): ${finFmt(nis)}`,net>=nis?`- **الزكاة الواجبة (2.5%): ${finFmt(net*.025)}** إذا حال الحول`:'- لم يبلغ المال النصاب'].join('\n'),'zakat:'+finToday(),'تلخيص');
  out.innerHTML=`<div class="fzk"><div class="kv"><span>صافي المال</span><b>${finFmt(net)}</b></div><div class="kv"><span>النصاب (85 غ ذهب)</span><b>${finFmt(nis)}</b></div>${net>=nis?`<div class="kv big"><span>الزكاة الواجبة (2.5%)</span><b>${finFmt(net*.025)}</b></div><p class="spnote">إذا حال الحول على بلوغ مالك النصاب.</p>`:`<p>لم يبلغ مالك النصاب، فلا زكاة فيه الآن.</p>`}</div>`},
 fn_adv:()=>{if(!S.aiOn){toast('المستشار يحتاج تفعيل الذكاء');return}sheetFinAdv()},
 adv_month:()=>{if(!S.aiOn)return;sheetFinAdv();const q=$('#fc_q');if(q){q.value='راجع لي '+finMoName(FIN.mo)+': أين ذهب المال مقارنة بالشهر السابق، وما ثلاث خطوات عملية للتوفير، وهل هناك مدفوعات قادمة تحتاج استعداداً؟';A.adv_send()}},
 adv_q:d=>{const q=$('#fc_q');if(q){q.value=d.q;A.adv_send()}},
 adv_send:async()=>{const q=$('#fc_q'),t=(q&&q.value||'').trim();if(!t)return;FIN.chat.push({r:'u',t});q.value='';sheetFinAdv();const l=$('#fc_l');if(l){l.insertAdjacentHTML('beforeend','<div class="fcm a wait">يفكّر في أرقامك…</div>');l.scrollTop=l.scrollHeight}
  try{const r=await aiJ('finadv',{q:t,ctx:finCtx(),hist:FIN.chat.slice(-7,-1)});FIN.chat.push({r:'a',t:r.text||'—'})}catch(e){FIN.chat.push({r:'a',t:'تعذّر الرد: '+(e.message||e)})}if($('#fc_l'))sheetFinAdv()},
 fn_rep:()=>sheetFinRep(),
 rp_csv:()=>{const k=$('#rp_k').value,L=finRepRows(k);if(!L.length){toast('لا حركات في هذه الفترة');return}const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const csv='\ufeff'+['التاريخ,النوع,المبلغ,العملة,البند,الجهة,الوصف,المصدر'].concat(L.map(x=>[new Date(x.ts).toISOString().slice(0,10),x.kind==='in'?'دخل':'مصروف',x.amount,x.cur,x.cat,finEnt(x.ent).n,x.note,x.src].map(q).join(','))).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='ماليتي '+(k==='yr'?new Date().getFullYear():finRange(k)[0])+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},
 rp_pdf:()=>{const k=$('#rp_k').value,L=finRepRows(k);if(!L.length){toast('لا حركات في هذه الفترة');return}const by={};L.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount});const out=L.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0),inc=L.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amount,0);
  const ttl=k==='yr'?'سنة '+new Date().getFullYear():finMoName(finRange(k)[0]);
  const h=`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>تقرير ماليّتي — ${ttl}</title><style>body{font-family:system-ui,-apple-system,'Segoe UI',Tahoma;margin:28px;color:#111}h1{font-size:22px}table{width:100%;border-collapse:collapse;margin:12px 0;font-size:13px}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:right}.s{display:flex;gap:20px;margin:10px 0}.s div{border:1px solid #ddd;border-radius:10px;padding:10px 14px}</style><h1>تقرير ماليّتي — ${ttl}${FIN.ent?' · '+esc(finEnt(FIN.ent).n):''}</h1><div class="s"><div>المصروف<br><b>${finFmt(out)}</b></div><div>الدخل<br><b>${finFmt(inc)}</b></div><div>المتبقي<br><b>${finFmt(inc-out)}</b></div></div><h3>حسب البند</h3><table>${Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<tr><td>${esc(c)}</td><td>${finFmt(v)}</td><td>${Math.round(v*100/out)}%</td></tr>`).join('')}</table><h3>الحركات</h3><table><tr><th>التاريخ</th><th>الوصف</th><th>البند</th><th>الجهة</th><th>المبلغ</th></tr>${L.map(x=>`<tr><td>${new Date(x.ts).toISOString().slice(0,10)}</td><td>${esc(x.note)}</td><td>${esc(x.cat)}</td><td>${esc(finEnt(x.ent).n)}</td><td>${x.kind==='in'?'+':'−'}${finFmt(x.amount)}</td></tr>`).join('')}</table><script>setTimeout(()=>print(),400)<\/script></html>`;
  const w=window.open(URL.createObjectURL(new Blob([h],{type:'text/html'})),'_blank');if(!w)toast('اسمح بفتح النوافذ لطباعة التقرير')},
 fn_link:async()=>{try{const {data}=await sb.rpc('fin_token_on');FIN.tokOn=!!data}catch(e){}sheetFinLink('')},
 fl_tok:async()=>{if(FIN.tokOn&&!confirm('الرمز الجديد يبطل القديم، فيتوقف الاختصار وبرنامج البريد حتى تضع الرمز الجديد. متابعة؟'))return;try{const b=crypto.getRandomValues(new Uint8Array(24));const tok=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');const {error}=await sb.rpc('fin_token_set',{p_hash:h});if(error)throw error;FIN.tokOn=true;sheetFinLink(tok)}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}},
 fl_cpgs:()=>copyText(FIN.gs||'')})}
document.addEventListener('change',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('frs')){const r=FIN.rev.find(x=>x.rid===e.target.dataset.id);if(r)r.cat=e.target.value.replace(/^\S+\s/,'')}});

/* ---------- ماليّتي: الحسابات البنكية، والتنبيهات والتذكيرات، والواجهة المقسّمة (v2.09) ---------- */
const FIN_BANKS=[['enbd','الإمارات دبي الوطني','emiratesnbd.com','#00448B','ENBD'],['fab','بنك أبوظبي الأول','bankfab.com','#1F2A6B','FAB'],['adcb','بنك أبوظبي التجاري','adcb.com','#C8102E','ADCB'],['adib','مصرف أبوظبي الإسلامي','adib.ae','#00843D','ADIB'],
 ['dib','بنك دبي الإسلامي','dib.ae','#00704A','DIB'],['ei','الإمارات الإسلامي','emiratesislamic.ae','#004B87','EI'],['mashreq','بنك المشرق','mashreq.com','#F26522','MQ'],['rak','بنك رأس الخيمة','rakbank.ae','#E30613','RAK'],
 ['cbd','بنك دبي التجاري','cbd.ae','#00A3A1','CBD'],['hilal','مصرف الهلال','alhilalbank.ae','#7A1F5C','AHB'],['sib','مصرف الشارقة الإسلامي','sib.ae','#005A9C','SIB'],['ajman','مصرف عجمان','ajmanbank.ae','#8C1D40','AJB'],
 ['nbf','بنك الفجيرة الوطني','nbf.ae','#003B71','NBF'],['uab','البنك العربي المتحد','uab.ae','#00205B','UAB'],['wio','ويو Wio','wio.io','#5B2EFF','Wio'],['liv','لِف Liv','liv.me','#00B2A9','Liv'],
 ['ruya','بنك رويا','ruyabank.ae','#0B4F5C','RUYA'],['tabby','تابي Tabby','tabby.ai','#1E1E1E','tabby'],['hsbc','HSBC','hsbc.ae','#DB0011','HSBC'],['sc','ستاندرد تشارترد','sc.com','#0072AA','SC'],['citi','سيتي بنك','citibank.ae','#003B70','Citi'],['cash','نقد ومحفظة','','#6B7280',''],['other','بنك آخر','','#64748B','']];
const FIN_ACT={cur:['حساب جاري','🏦'],sav:['حساب توفير','💰'],cc:['بطاقة ائتمان','💳'],fin:['تمويل أو قرض','🏛'],dep:['وديعة أو استثمار','📈'],wal:['محفظة أو نقد','👛']};
const finOwe=a=>a.t==='cc'||a.t==='fin';
const finBank=k=>FIN_BANKS.find(b=>b[0]===k)||FIN_BANKS[FIN_BANKS.length-1];
const finEntS=e=>{const m=String(e.n||'').match(/\(([^)]+)\)/);return m?m[1]:e.n};
const finAccs=()=>finSet().acc;
const finAcc=id=>finAccs().find(a=>a.id===id);
const finAccName=a=>a.nick||(a.b==='other'&&a.bn?a.bn:finBank(a.b)[1]);
function finLogo(a,sz){const b=finBank(a.b||a),s=sz||40,ini=b[4]||(a.bn||b[1]).replace(/^(بنك|مصرف|البنك)\s+/,'').trim().slice(0,2);
 return `<span class="blg" style="width:${s}px;height:${s}px;background:${b[3]};font-size:${Math.round(s*(ini.length>3?.26:ini.length>2?.3:.36))}px"><i>${b[0]==='cash'?'💵':esc(ini)}</i>${a.img?`<img src="${a.img}" alt="">`:b[2]?`<img src="https://www.google.com/s2/favicons?domain=${b[2]}&sz=128" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`}
function finAccBal(a){if(a.bal==null||a.bal==='')return null;let v=+a.bal;const s=finOwe(a)?-1:1;FIN.tx.forEach(x=>{if(x.meta&&x.meta.acc===a.id&&x.ts>(a.bts||0))v+=s*(x.kind==='in'?x.amount:-x.amount)});return v}
function finAccMatch(card4){if(!card4)return null;return finAccs().find(a=>a.l4&&a.l4===card4)||finAccs().find(a=>a.c4&&String(a.c4).split(/[\s,،]+/).includes(card4))||null}
/* التنبيهات */
function finAlerts(){const F=finSet(),now=Date.now(),L=[],mo=finMoKey(now);
 finScope(FIN.ob).filter(finDated).forEach(o=>{const d=Math.ceil((o.due-now)/864e5);const k=(FIN_OBK[o.kind]||FIN_OBK.other);
  if(o.kind==='chq'&&d>=0&&d<=Math.max(o.remind||0,3)){L.push({k:'r',ic:'🧾',t:`شيك يُصرف ${d===0?'اليوم':d===1?'غداً':'بعد '+d+' أيام'}: ${o.title}`,s:`${finFmt(o.amount,o.cur)} · تأكد أن الرصيد يكفي${o.meta&&o.meta.acc&&finAcc(o.meta.acc)?' في '+finAccName(finAcc(o.meta.acc)):''}`,ob:o.id});return}
  if(d<0)L.push({k:'r',ic:'⏰',t:`متأخر: ${o.title}`,s:`${finFmt(o.amount,o.cur)} · كان موعده ${finDay(o.due)}`,ob:o.id});
  else if(d<=Math.max(o.remind||0,0))L.push({k:o.kind==='ess'?'b':'y',ic:k[1],t:`${d===0?'اليوم':d===1?'غداً':'بعد '+d+' أيام'}: ${o.title}`,s:`${finFmt(o.amount,o.cur)} · ${finEntS(finEnt(o.ent))}`,ob:o.id})});
 const T=finScope(FIN.tx).filter(x=>x.kind==='out'&&finMoKey(x.ts)===mo),by={};T.forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount});
 const budOf=c=>FIN.ent?(+F.bud[FIN.ent+'|'+c]||0):F.ents.reduce((a,e)=>a+(+F.bud[e.id+'|'+c]||0),0);
 FIN_OUT.forEach(([c,e])=>{const b=budOf(c),s=by[c]||0;if(!b)return;if(s>=b)L.push({k:'r',ic:e,t:`تجاوزت ميزانية «${c}»`,s:`${finFmt(s)} من ${finFmt(b)}`,go:'bud'});else if(s>=b*.8)L.push({k:'y',ic:e,t:`اقتربت من حد «${c}»`,s:`صرفت ${Math.round(s*100/b)}% من الميزانية`,go:'bud'})});
 finAccs().filter(a=>!FIN.ent||a.ent===FIN.ent).forEach(a=>{const v=finAccBal(a);if(v==null||finOwe(a))return;const need=FIN.ob.filter(o=>finDated(o)&&o.meta&&o.meta.acc===a.id&&o.due<now+7*864e5).reduce((s,o)=>s+o.amount,0);
  if(need&&v<need)L.push({k:'r',ic:'💧',t:`رصيد ${finAccName(a)} لا يكفي`,s:`المتاح ${finFmt(v)} والمستحق هذا الأسبوع ${finFmt(need)}`,acc:a.id})});
 {const u=FIN.rev.filter(r=>r.unk&&!r.dis).length;if(u)L.push({k:'y',ic:'❓',t:`${u} خصم لم أتعرّف عليه، هل تعرفه؟`,s:'افتح المراجعة وأخبرني: أعرفه أو لا أعرفه',go:'rev'});if(FIN.rev.length)L.push({k:'b',ic:'📥',t:`${FIN.rev.length} حركة وصلت تنتظر مراجعتك`,s:'من رسائل البنك أو البريد أو الكشف',go:'rev'})}
 finScope(FIN.tx).filter(x=>x.meta&&(x.meta.dis==='open'||x.meta.dis==='bank'&&now-(x.meta.disT||0)>7*864e5)).forEach(x=>L.push({k:'r',ic:'❓',t:x.meta.dis==='bank'?`تابع البنك: خصم ${finFmt(x.amount)}`:`خصم لا تعرفه: ${finFmt(x.amount)}`,s:`${x.note||'بلا وصف'} · ${new Date(x.ts).toISOString().slice(0,10)} · ${x.meta.dis==='bank'?'مضى أسبوع على مراجعتك البنك':'راجع البنك للتأكد منه'}`,dis:x.id}));
 finAccs().filter(a=>a.t==='cc'&&a.lim&&(!FIN.ent||a.ent===FIN.ent)).forEach(a=>{const v=finAccBal(a);if(v!=null&&v>a.lim)L.push({k:'r',ic:'💳',t:`${finAccName(a)} تجاوزت حدّها`,s:`المستحق ${finFmt(v)} والحد ${finFmt(a.lim)}، وقد تُفرض رسوم تجاوز`,acc:a.id});else if(v!=null&&v>=a.lim*.8)L.push({k:'y',ic:'💳',t:`${finAccName(a)} قاربت حدّها`,s:`استعملت ${Math.round(v*100/a.lim)}% من ${finFmt(a.lim)}`,acc:a.id})});
 finStmtDue().forEach(a=>L.push({k:'y',ic:'📄',t:`حان كشف حساب ${finAccName(a)}`,s:`${a.st===1?'كل شهر':'كل ثلاثة أشهر'} · أرسله لأحلّل نفقاته`,stf:a.id}));
 {const R0=F.aecb;if(R0&&now-(R0.at||0)>182*864e5)L.push({k:'b',ic:'🏛',t:'حدّث تقريرك الائتماني',s:'مضت ستة أشهر على آخر تقرير',go:'aecb'})}
 wishOpen().filter(wishGood).forEach(w=>L.push({k:'y',ic:'🎯',t:`فرصة شراء: ${w.t}`,s:`${w.ck.store||'عرض حقيقي'}${w.ck.price?' '+finFmt(w.ck.price):''} · ميزانيتك تسمح`,wish:w.id}));
 if(FIN.inboxN&&!S.aiOn)L.push({k:'b',ic:'📥',t:`${FIN.inboxN} رسالة بنكية تنتظر`,s:'تُقرأ عند تفعيل الذكاء',go:''});
 const ord={r:0,y:1,b:2};return L.sort((a,b)=>ord[a.k]-ord[b.k])}
function finAlRow(x){return `<div class="fal ${x.k}"><span class="fali">${x.ic}</span><span class="falt" ${x.ob?`data-act="fn_ob_ed" data-id="${x.ob}"`:x.dis?`data-act="fn_dis" data-id="${x.dis}"`:x.stf?`data-act="st_for" data-a="${x.stf}"`:x.acc?`data-act="fn_acc" data-id="${x.acc}"`:x.go?`data-act="al_go" data-g="${x.go}"`:x.wish?`data-act="wish_ed" data-id="${x.wish}"`:''}><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.ob?`<button class="tbp" data-act="fn_ob_paid" data-id="${x.ob}">✓ دُفع</button>`:''}</div>`}
function sheetFinAlerts(){const L=finAlerts();
 openSheet(`<div class="hd"><h2>🔔 التنبيهات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${L.length?`<div class="card falc">${L.map(finAlRow).join('')}</div>`:`<div class="emp"><div class="emi">🔔</div><b>لا تنبيهات الآن</b><p>تظهر هنا المدفوعات القريبة والمتأخرة، وتجاوز الميزانية، ونقص الرصيد قبل الاستحقاق.</p></div>`}
 <button class="btn g w" style="margin-top:10px" data-act="fn_rem">⚙ إعداد التذكيرات</button>`)}
function sheetFinRem(){const F=finSet(),R=F.rem,T=calTargets();const ob=FIN.ob.filter(o=>o.active),inCal=ob.filter(o=>o.meta&&o.meta.cal).length;
 openSheet(`<div class="hd"><h2>⚙ التذكيرات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>📅 في التقويم</b><p class="spnote" style="margin:6px 0">أضمن طريقة: يصلك التنبيه على الجوال حتى لو كان التطبيق مغلقاً، قبل الموعد بالمدة التي اخترتها لكل التزام، ثم يوم الموعد.</p>
 <label class="l">التقويم</label><select id="rm_t" class="f">${T.map(([k,n])=>`<option value="${k}" ${(R.cal||localStorage.getItem('calTarget')||'')===k?'selected':''}>${n}</option>`).join('')}</select>
 <label class="pchk" style="margin-top:10px"><input type="checkbox" id="rm_auto" ${R.auto?'checked':''}> أضف كل التزام جديد إلى التقويم تلقائياً</label>
 <button class="btn w" style="margin-top:10px" data-act="rm_all">${inCal?`أضف الباقي (${ob.length-inCal}) إلى التقويم`:`أضف الالتزامات (${ob.length}) إلى التقويم`}</button>${inCal?`<small class="muted">في التقويم الآن: ${inCal}</small>`:''}</div>
 <div class="card"><b>📱 إشعار عند فتح ماليّتي</b><p class="spnote" style="margin:6px 0">ملخص يومي واحد بعدد المستحقات (بلا مبالغ) يظهر حين تفتح التطبيق.</p><label class="pchk"><input type="checkbox" id="rm_push" ${R.push?'checked':''}> فعّل الإشعار</label></div>
 <div class="card"><b>⏳ موعد التنبيه الافتراضي للالتزامات الجديدة</b><div class="chips" style="margin-top:8px">${[[0,'يوم الموعد'],[1,'قبل يوم'],[3,'قبل 3 أيام'],[7,'قبل أسبوع']].map(([v,t])=>`<button type="button" class="chip ${R.days===v?'on':''}" data-act="chs" data-t="rm_d" data-v="${v}">${t}</button>`).join('')}</div><input type="hidden" id="rm_d" value="${R.days}"></div>
 <button class="btn w" data-act="rm_save">✓ احفظ</button>`)}
function finCalEv(o){const d=new Date(o.due);d.setHours(9,0,0,0);const r=o.remind||0;return {title:'🔔 '+o.title+' — '+finFmt(o.amount,o.cur),start:d.getTime(),allDay:false,dur:15,alarms:r?[r*1440,0]:[0],rrule:o.freq==='monthly'?'MONTHLY':o.freq==='yearly'?'YEARLY':o.freq==='weekly'?'WEEKLY':'',notes:'من ماليّتي · '+finEntS(finEnt(o.ent)),url:''}}
async function finCalAdd(L,to){if(!L.length)return 0;
 if(to==='google'||to==='icloud'){let n=0;for(const o of L){try{await calApi('add',{target:to,event:finCalEv(o)});o.meta={...(o.meta||{}),cal:to};await finPut('fin_ob',o);n++}catch(e){toast('تعذّر: '+(e.message||e));break}}return n}
 const ics=L.map(o=>buildICS({...finCalEv(o),start:new Date(finCalEv(o).start),alarm:String((o.remind||0)*1440)})).map((s,i)=>i?s.replace(/^[\s\S]*?BEGIN:VEVENT/,'BEGIN:VEVENT').replace(/END:VCALENDAR\s*$/,''):s.replace(/END:VCALENDAR\s*$/,'')).join('\r\n')+'\r\nEND:VCALENDAR';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));a.download='التزاماتي.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);
 for(const o of L){o.meta={...(o.meta||{}),cal:'file'};await finPut('fin_ob',o)}return L.length}
function finNotify(){try{const R=finSet().rem;if(!R.push||!window.Notification||Notification.permission!=='granted'||!navigator.serviceWorker)return;const k=new Date().toDateString();if(localStorage.getItem('finNt')===k)return;
 const now=Date.now(),L=FIN.ob.filter(o=>finDated(o)&&o.due<now+((o.remind||0)+1)*864e5);if(!L.length)return;const late=L.filter(o=>o.due<now-864e5).length;
 localStorage.setItem('finNt',k);navigator.serviceWorker.ready.then(r=>r.showNotification('💰 ماليّتي',{body:`${L.length} من مدفوعاتك مستحقة قريباً${late?'، منها '+late+' متأخرة':''}`,icon:'icon-192.png',tag:'fin'}))}catch(e){}}
function finAfterLoad(){finNotify();if(!FIN.pulled){FIN.pulled=1;finInboxPull()}finTipLoad();finMonthly();wishAuto()}
/* الحسابات */
function finAccHTML(){const A0=finAccs().filter(a=>!FIN.ent||a.ent===FIN.ent);
 const has=A0.filter(a=>!finOwe(a)).map(finAccBal).filter(v=>v!=null),owe=A0.filter(finOwe).map(finAccBal).filter(v=>v!=null);
 return `${A0.length?`<div class="fnsum" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="fs inc"><small>مجموع الأرصدة</small><b>${has.length?finFmt(has.reduce((a,b)=>a+b,0)):'—'}</b></div><div class="fs out"><small>مجموع المستحق</small><b>${owe.length?finFmt(owe.reduce((a,b)=>a+b,0)):'—'}</b></div></div>${has.length||owe.length?`<div class="card fsafe"><div><small>صافي ما تملك</small><b>${finFmt(has.reduce((a,b)=>a+b,0)-owe.reduce((a,b)=>a+b,0)-FIN.ob.filter(o=>o.active&&o.kind==='loan'&&o.meta&&o.meta.bal&&!((o.meta.acc&&finOwe(finAcc(o.meta.acc)||{}))||(o.meta.card&&finAcc(o.meta.card)))).reduce((a,o)=>a+o.meta.bal,0))}</b></div><p>الأرصدة − المستحق على البطاقات − الديون المسجّلة في الالتزامات</p></div>`:''}`:''}
 ${A0.length?`<div class="facl">${A0.map(a=>{const v=finAccBal(a),mo=FIN.tx.filter(x=>x.meta&&x.meta.acc===a.id&&x.kind==='out'&&finMoKey(x.ts)===FIN.mo).reduce((s,x)=>s+x.amount,0);const ty=FIN_ACT[a.t]||FIN_ACT.cur;
  return `<button class="fac" data-act="fn_acc" data-id="${a.id}" style="--bc:${finBank(a.b)[3]}">${finLogo(a,44)}<span class="fact"><b>${esc(finAccName(a))}</b><small>${ty[0]}${a.l4?' · <bdi dir="ltr">••'+esc(a.l4)+'</bdi>':''}${a.c4?' · 💳<bdi dir="ltr">••'+esc(a.c4)+'</bdi>':''} · ${finEnt(a.ent).e} ${esc(finEntS(finEnt(a.ent)))}</small>${mo?`<small>صُرف منه في ${finMoName(FIN.mo).split(' ')[0]}: ${finFmt(mo)}</small>`:''}</span><span class="facb"><small>${finOwe(a)?'المستحق':'الرصيد'}${a.lim?' من '+finFmt(a.lim):''}</small><b class="${v!=null&&!finOwe(a)&&v<0?'neg':''}">${v==null?'—':finFmt(v)}</b>${a.bts?`<small>${relT(a.bts)}</small>`:''}</span></button>`}).join('')}</div>`:`<div class="emp"><div class="emi">🏦</div><b>أضف حساباتك</b><p>اختر البنك بنقرة، ثم نوع الحساب. آخر أربعة أرقام تكفي ليربط التطبيق رسائل البنك بالحساب الصحيح تلقائياً، ولا يُحفظ أي رقم كامل.</p></div>`}
 <button class="btn w" style="margin-top:10px" data-act="acc_new">＋ حساب أو بطاقة</button>`}
function sheetFinAccNew(){openSheet(`<div class="hd"><h2>🏦 اختر البنك</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="bgrid">${FIN_BANKS.map(b=>`<button type="button" class="bgt" data-act="acc_bank" data-b="${b[0]}">${finLogo({b:b[0]},46)}<small>${esc(b[1])}</small></button>`).join('')}</div>`)}
function sheetFinAcc(id,bank){const F=finSet();const a=id?finAcc(id):{id:'',b:bank,t:bank==='cash'?'wal':'cur',ent:FIN.ent||F.ents[0].id,l4:'',nick:'',bal:null};if(!a)return;FIN.accImg=a.img||'';
 const v=id?finAccBal(a):null;
 openSheet(`<div class="hd"><h2>${id?'تعديل الحساب':'حساب جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fach"><span id="ac_lg">${finLogo(a,56)}</span><div><b>${esc(a.b==='other'?(a.bn||'بنك آخر'):finBank(a.b)[1])}</b><a class="lnk" data-act="acc_img">📷 ${a.img?'غيّر الصورة':'صورة من عندك'}</a>${a.img?` · <a class="lnk" data-act="acc_imgx">الشعار الأصلي</a>`:''}</div></div>
 <input type="file" id="ac_f" accept="image/*" hidden>
 ${a.b==='other'?`<input id="ac_bn" class="f" placeholder="اسم البنك" value="${esc(a.bn||'')}">`:''}
 <div class="sec"><span>النوع</span></div><div class="chips">${Object.entries(FIN_ACT).map(([k,[n,e]])=>`<button type="button" class="chip ${a.t===k?'on':''}" data-act="chs" data-t="ac_t" data-v="${k}">${e} ${n}</button>`).join('')}</div><input type="hidden" id="ac_t" value="${a.t}">
 <div class="sec"><span>لمن</span></div><div class="chips">${F.ents.map(e=>`<button type="button" class="chip ${a.ent===e.id?'on':''}" data-act="chs" data-t="ac_e" data-v="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div><input type="hidden" id="ac_e" value="${a.ent}">
 <div class="two" style="margin-top:12px"><div><label class="l">آخر 4 أرقام</label><input id="ac_l4" class="f" inputmode="numeric" maxlength="4" pattern="[0-9]*" value="${esc(a.l4||'')}" placeholder="اختياري" style="text-align:center;letter-spacing:3px" dir="ltr"></div><div><label class="l">آخر 4 من البطاقة</label><input id="ac_c4" class="f" inputmode="numeric" maxlength="9" value="${esc(a.c4||'')}" placeholder="اختياري" style="text-align:center;letter-spacing:3px" dir="ltr"></div></div><div class="two" style="margin-top:8px"><div><label class="l">${finOwe(a)?'المستحق الآن':'الرصيد الآن'}</label><input id="ac_b" class="f" inputmode="decimal" value="${v==null?'':Math.round(v*100)/100}" placeholder="اختياري" dir="ltr" style="text-align:center"></div></div>
 ${a.t==='cc'||!id?`<div id="ac_limw" ${a.t==='cc'?'':'hidden'}><label class="l">حد البطاقة الائتماني</label><input id="ac_lim" class="f" inputmode="decimal" value="${a.lim||''}" placeholder="اختياري" dir="ltr" style="text-align:center"></div>`:''}
 <input id="ac_n" class="f" style="margin-top:10px" placeholder="اسم مختصر (اختياري): مثل حساب الراتب" value="${esc(a.nick||'')}">
 <div class="sec"><span>📄 ذكّرني بإرسال كشفه</span></div><div class="chips">${[[1,'كل شهر (نشط)'],[3,'كل 3 أشهر'],[0,'لا']].map(([v,t])=>`<button type="button" class="chip ${(a.st!=null?a.st:(['cur','cc'].includes(a.t)?1:3))===v?'on':''}" data-act="chs" data-t="ac_st" data-v="${v}">${t}</button>`).join('')}</div><input type="hidden" id="ac_st" value="${a.st!=null?a.st:(['cur','cc'].includes(a.t)?1:3)}">
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="acc_save" data-id="${a.id}" data-b="${a.b}">✓ احفظ</button>${id?`<button class="btn g" style="flex:1;color:#e5484d" data-act="acc_del" data-id="${a.id}">🗑 حذف</button>`:''}</div>
 <p class="spnote" style="margin-top:10px">الرصيد تقديري: يبدأ مما تكتبه هنا، ثم يتحرك مع الحركات المسجّلة على هذا الحساب. حدّثه متى شئت.</p>`);
 const l=$('#ac_l4');if(l)l.oninput=()=>{l.value=finDigits(l.value).replace(/\D/g,'').slice(0,4)}}
/* الالتزام: حقول أقل وخيارات بالنقر */
const FIN_OBT=[['شيك الإيجار','chq','سكن وإيجار','once'],['إيجار','rent','سكن وإيجار','monthly'],['كهرباء وماء','bill','فواتير وخدمات','monthly'],['إنترنت وجوال','bill','فواتير وخدمات','monthly'],['قسط','loan','أخرى','monthly'],['سداد البطاقة','loan','أخرى','monthly'],['رسوم المدرسة','ess','تعليم','yearly'],['مقاضي البيت','ess','بقالة وسوبرماركت','monthly'],['مصروف الأولاد','ess','أبناء وأسرة','monthly'],['راتب العاملة','ess','عمالة منزلية','monthly'],['اشتراك','sub','اشتراكات','monthly'],['تأمين','bill','وقود ومواصلات','yearly']];
function sheetFinOb(id,pre){const F=finSet();const o=id?FIN.ob.find(t=>t.id===id):{title:'',amount:'',kind:'bill',freq:'monthly',due:Date.now()+3*864e5,remind:F.rem.days,ent:FIN.ent||F.ents[0].id,cat:'فواتير وخدمات',active:true,meta:{},...(pre||{})};if(!o)return;
 const d=new Date(o.due),loc=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),m=o.meta||{};const ch=(t,v,L)=>`<div class="chips">${L.map(([k,n])=>`<button type="button" class="chip ${String(v)===String(k)?'on':''}" data-act="chs" data-t="${t}" data-v="${k}">${n}</button>`).join('')}</div><input type="hidden" id="${t}" value="${esc(String(v))}">`;
 openSheet(`<div class="hd"><h2>📅 ${id?'تعديل التزام':'التزام جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${id?'':`<div class="scroll obtp">${FIN_OBT.map(([n,k,c,f],i)=>`<button type="button" class="chip" data-act="ob_tpl" data-i="${i}">${(FIN_OBK[k]||FIN_OBK.other)[1]} ${n}</button>`).join('')}</div>`}
 <input id="ob_t" class="f" value="${esc(o.title)}" placeholder="الاسم: مثل إيجار بيت أم فاطمة" style="margin-top:8px">
 <div class="fnamt sm"><input id="ob_a" inputmode="decimal" enterkeyhint="done" value="${o.amount}" placeholder="0" aria-label="المبلغ"><span>${F.cur==='AED'?'د.إ':F.cur}</span></div>
 <div class="row" style="gap:8px;align-items:center"><label class="l" style="margin:0;white-space:nowrap">الموعد القادم</label><input id="ob_d" class="f" type="date" value="${loc}" style="flex:1"></div>
 <div class="sec"><span>التكرار</span></div>${ch('ob_f',o.freq,Object.entries(FIN_FRQ))}
 <div class="sec"><span>لمن</span></div>${ch('ob_e',o.ent,F.ents.map(e=>[e.id,e.e+' '+esc(finEntS(e))]))}
 <div class="sec"><span>🔔 نبّهني</span></div>${ch('ob_r',o.remind,[[0,'يوم الموعد'],[1,'قبل يوم'],[3,'قبل 3 أيام'],[7,'قبل أسبوع']])}
 <details class="srcd obmore" ${o.kind==='loan'?'open':''}><summary>خيارات أكثر</summary>
 <div class="two"><div><label class="l">النوع</label><select id="ob_k" class="f">${Object.entries(FIN_OBK).map(([k,v])=>`<option value="${k}" ${o.kind===k?'selected':''}>${v[1]} ${v[0]}</option>`).join('')}</select></div><div><label class="l">البند في الميزانية</label><select id="ob_c" class="f">${FIN_OUT.map(([c])=>`<option ${o.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div></div>
 ${finAccs().length?`<label class="l">يُدفع من</label><select id="ob_acc" class="f"><option value="">—</option>${finAccs().map(a=>`<option value="${a.id}" ${m.acc===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}
 <div class="two" id="ob_loan"><div><label class="l">المتبقي من الدين</label><input id="ob_bal" class="f" inputmode="decimal" value="${m.bal||''}" placeholder="للديون والأقساط"></div><div><label class="l">نسبة الفائدة السنوية %</label><input id="ob_rate" class="f" inputmode="decimal" value="${m.rate||''}" placeholder="0 إن كان بلا فائدة"></div></div></details>
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="ob_save" data-id="${id||''}">✓ احفظ</button>${id?`<button class="btn g" style="flex:1;color:#e5484d" data-act="ob_del" data-id="${id}">🗑 حذف</button>`:''}</div>
 ${id&&m.cal?`<p class="spnote" style="margin-top:8px">📅 هذا الالتزام في تقويمك${m.cal==='file'?' (أضيف بملف)':''}. إن غيّرت موعده فعدّله في التقويم أيضاً.</p>`:''}`);
 if(!id&&!o.title)setTimeout(()=>{const t=$('#ob_t');t&&t.focus()},60)}
function finActs3(){Object.assign(A,{
 chs:(d,el)=>{const h=$('#'+d.t);if(h)h.value=d.v;if(d.t==='ac_t'){const w=$('#ac_limw');if(w)w.hidden=d.v!=='cc'}if(d.t==='ak_e'&&FIN.ask){FIN.ask.mem='';const m=$('#ak_m');if(m)m.innerHTML=finMemChips(d.v,'','ak_mem')}const box=el&&el.closest('.chips');if(box)box.querySelectorAll('[data-act=chs]').forEach(b=>b.classList.toggle('on',b===el))},
 fn_sec:d=>{FIN.sec=d.s;render();scrollTo({top:0})},
 fn_bell:()=>sheetFinAlerts(),fn_rem:()=>sheetFinRem(),
 al_go:d=>{closeSheet();if(d.g==='aecb')sheetFinAecb();else if(d.g==='bud')sheetFinBud();else if(d.g==='rev'){FIN.sec='dash';render();setTimeout(()=>{const r=$('.fnrev');r&&r.scrollIntoView({block:'start',behavior:'smooth'})},60)}},
 rm_save:async()=>{const R=finSet().rem;R.cal=$('#rm_t').value;R.auto=$('#rm_auto').checked;R.days=+$('#rm_d').value;const p=$('#rm_push').checked;
  if(p&&window.Notification&&Notification.permission!=='granted'){try{const g=await Notification.requestPermission();if(g!=='granted'){toast('لم يُسمح بالإشعارات من الجهاز');R.push=false}else R.push=true}catch(e){R.push=false}}else R.push=p;
  try{localStorage.setItem('calTarget',R.cal)}catch(e){}prefsSave();closeSheet();toast('حُفظت التذكيرات ✓')},
 rm_all:async()=>{const to=$('#rm_t').value,b=$('[data-act=rm_all]');const L=FIN.ob.filter(o=>finDated(o)&&!(o.meta&&o.meta.cal));if(!L.length){toast('كل الالتزامات في التقويم');return}
  if(b){b.disabled=true;b.textContent='يُضاف…'}const n=await finCalAdd(L,to);finSet().rem.cal=to;prefsSave();toast(n?(to==='file'?'نُزّل ملف التقويم، افتحه لإضافة '+n+' التزاماً':'أُضيف '+n+' التزاماً إلى التقويم ✓'):'لم يُضف شيء');sheetFinRem()},
 fn_ob_cal:async d=>{const o=FIN.ob.find(x=>x.id===d.id);if(!o)return;const R=finSet().rem;const to=R.cal||localStorage.getItem('calTarget')||calTargets()[0][0];const n=await finCalAdd([o],to);if(n){toast(to==='file'?'نُزّل ملف التقويم':'أُضيف إلى التقويم مع التنبيه ✓');render()}},
 ob_tpl:(d,el)=>{const [n,k,c,f]=FIN_OBT[+d.i];const t=$('#ob_t');if(t&&!t.value.trim())t.value=n;else if(t)t.value=n+' '+t.value.replace(new RegExp('^'+n+'\\s*'),'');$('#ob_k').value=k;$('#ob_c').value=c;const fb=document.querySelector(`[data-act=chs][data-t=ob_f][data-v=${f}]`);fb&&A.chs({t:'ob_f',v:f},fb);
  el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const mo=$('.obmore');if(mo&&k==='loan')mo.open=true;const a=$('#ob_a');a&&a.focus()},
 ob_save:async d=>{const t=$('#ob_t').value.trim(),a=parseFloat(finDigits($('#ob_a').value).replace(/,/g,'')),dt=$('#ob_d').value;if(!t){toast('اكتب اسم الالتزام');$('#ob_t').focus();return}if(!(a>=0)){toast('اكتب المبلغ');$('#ob_a').focus();return}if(!dt){toast('حدد الموعد');return}
  const old=d.id?FIN.ob.find(o=>o.id===d.id):null;const meta={...((old&&old.meta)||{})};const ac=$('#ob_acc');if(ac)meta.acc=ac.value||undefined;const bal=parseFloat(finDigits($('#ob_bal').value).replace(/,/g,'')),rate=parseFloat(finDigits($('#ob_rate').value).replace(/,/g,''));
  if(bal>0)meta.bal=bal;else delete meta.bal;if(rate>=0&&$('#ob_rate').value.trim())meta.rate=rate;else delete meta.rate;
  const due=new Date(dt+'T09:00').getTime();if(old&&old.due!==due&&meta.cal&&meta.cal!=='file')toast('تذكير: عدّل الموعد في التقويم أيضاً');
  const r={id:d.id||finUid(),title:t,amount:a||0,cur:finSet().cur,kind:$('#ob_k').value,freq:$('#ob_f').value,due,remind:+$('#ob_r').value,ent:$('#ob_e').value,cat:$('#ob_c').value,active:true,meta,created:(old&&old.created)||Date.now()};
  if(await finPut('fin_ob',r)){if(old)Object.assign(old,r);else FIN.ob.push(r);closeSheet();render();toast('حُفظ الالتزام ✓');const R=finSet().rem;if(!old&&R.auto&&(R.cal==='google'||R.cal==='icloud')){const n=await finCalAdd([r],R.cal);if(n)toast('وأُضيف إلى التقويم مع التنبيه ✓')}}},
 fn_again:d=>{const x=FIN.tx.find(t=>t.id===d.id);if(x)sheetFinAdd(x.cat,x.kind,{amount:x.amount,note:x.note,acc:x.meta&&x.meta.acc||'',ent:x.ent,mem:x.meta&&x.meta.mem||''})},
 fn_acc:d=>sheetFinAcc(d.id),acc_new:()=>sheetFinAccNew(),acc_bank:d=>sheetFinAcc('',d.b),
 acc_img:()=>{const i=$('#ac_f');if(!i)return;i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{const u=await imgToJpeg(f);const im=new Image();im.src=u;await im.decode();const c=document.createElement('canvas'),s=160;c.width=c.height=s;const x=c.getContext('2d');const r=Math.min(im.width,im.height);x.drawImage(im,(im.width-r)/2,(im.height-r)/2,r,r,0,0,s,s);FIN.accImg=c.toDataURL('image/jpeg',.85);$('#ac_lg').innerHTML=`<span class="blg" style="width:56px;height:56px"><img src="${FIN.accImg}" alt=""></span>`}catch(e){toast('تعذّرت قراءة الصورة')}};i.click()},
 acc_imgx:()=>{FIN.accImg='';const b=$('[data-act=acc_save]');$('#ac_lg').innerHTML=finLogo({b:b.dataset.b},56)},
 acc_save:d=>{const F=finSet();const old=d.id?finAcc(d.id):null;const l4=finDigits($('#ac_l4').value).replace(/\D/g,'').slice(-4);const bv=$('#ac_b').value.trim();const bal=bv?parseFloat(finDigits(bv).replace(/,/g,'')):null;
  const a={...(old||{}),id:d.id||finUid(),b:d.b,t:$('#ac_t').value,ent:$('#ac_e').value,l4,nick:$('#ac_n').value.trim(),img:FIN.accImg||undefined,lim:parseFloat(finDigits(($('#ac_lim')||{}).value||'').replace(/,/g,''))||undefined,st:+(($('#ac_st')||{}).value||0),c4:finDigits(($('#ac_c4')||{}).value||'').replace(/[^\d,]/g,'').split(',').map(x=>x.slice(-4)).filter(x=>x.length===4).join(','),cts:(old&&old.cts)||Date.now()};const bn=$('#ac_bn');if(bn)a.bn=bn.value.trim();
  if(bal!=null&&!isNaN(bal)){const cur=old?finAccBal(old):null;if(cur==null||Math.abs(cur-bal)>.005){a.bal=bal;a.bts=Date.now()}}else{a.bal=null;a.bts=0}
  if(old)Object.assign(old,a);else F.acc.push(a);prefsSave();closeSheet();FIN.sec='acc';render();toast('حُفظ الحساب ✓')},
 acc_del:d=>{const F=finSet();if(!confirm('حذف هذا الحساب من القائمة؟ الحركات المسجّلة تبقى.'))return;F.acc=F.acc.filter(a=>a.id!==d.id);prefsSave();closeSheet();render()},
 fa_acc:(d,el)=>{if(!FIN.add)return;FIN.add.acc=d.a;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const a=finAcc(d.a);if(a&&a.ent){FIN.add.ent=a.ent;document.querySelectorAll('#fa_e .chip').forEach(b=>b.classList.toggle('on',b.dataset.e===a.ent))}}})}

/* ---------- ماليّتي: لوحة اليوم، والحاسبات الثلاث (v2.09) ---------- */
const finToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function finMoStats(k,L){L=L||finScope(FIN.tx);const M=L.filter(x=>finMoKey(x.ts)===k);const out=M.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0),inc=M.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amount,0);return {M,out,inc}}
function finSafeV(){const now=new Date(),end=new Date(now.getFullYear(),now.getMonth()+1,0,23,59).getTime(),left=Math.max(1,Math.ceil((end-now)/864e5));const {out,inc}=finMoStats(finMoKey(Date.now()));const due=finScope(FIN.ob).filter(o=>finDated(o)&&o.due<=end).reduce((a,o)=>a+o.amount,0);return {v:inc-out-due,day:(inc-out-due)/left,inc,out,due,left}}
function finDebtTot(){return finScope(FIN.ob).filter(o=>o.active&&o.kind==='loan').reduce((a,o)=>a+(+(o.meta&&o.meta.bal)||0),0)+finAccs().filter(a=>finOwe(a)&&(!FIN.ent||a.ent===FIN.ent)&&!FIN.ob.some(o=>o.kind==='loan'&&o.meta&&(o.meta.acc===a.id||o.meta.card===a.id)&&o.meta.bal)).reduce((s,a)=>s+Math.max(0,finAccBal(a)||0),0)}
function finTipLocal(){const F=finSet(),T=[],mo=finMoKey(Date.now()),{out,inc,M}=finMoStats(mo),S0=finSafeV(),by={};M.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount});
 const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];const I=finInsights();const av=finAvgOut();const nx=finScope(FIN.ob).filter(o=>finDated(o)&&o.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
 if(S0.inc&&S0.v<0)T.push(['انتبه للشهر',`مصروفك والتزاماتك المتبقية تزيد على دخلك هذا الشهر بـ${finFmt(-S0.v)}. أجّل ما يمكن تأجيله من المشتريات غير الضرورية حتى الراتب القادم.`]);
 if(nx)T.push(['استعد للدفعة القادمة',`«${nx.title}» بمبلغ ${finFmt(nx.amount)} ${finDay(nx.due)}. خصّص مبلغها الآن في حساب مستقل حتى لا يذوب في المصروف اليومي.`]);
 if(top&&out)T.push(['أكبر بنودك',`«${top[0]}» أخذ ${Math.round(top[1]*100/out)}% من مصروف الشهر (${finFmt(top[1])}). لو خفّضته 10% لوفّرت نحو ${finFmt(top[1]*.1)} شهرياً.`]);
 if(I.subs.length)T.push(['راجع اشتراكاتك',`لديك ${I.subs.length} دفعة متكررة لم تسجّلها التزاماً، كلفتها نحو ${finFmt(I.subs.reduce((a,s)=>a+s.yr,0))} في السنة. ألغِ ما لا تستعمله هذا الأسبوع.`]);
 if(av&&!(F.goals||[]).some(g=>g.em))T.push(['صندوق الطوارئ',`متوسط مصروفك الشهري ${finFmt(av)}. ابدأ صندوق طوارئ يغطي ثلاثة أشهر (${finFmt(av*3)})، ولو بمبلغ صغير ثابت كل راتب.`]);
 if(inc&&S0.v>0)T.push(['ادفع لنفسك أولاً',`المتاح لك حتى آخر الشهر ${finFmt(S0.v)}. حوّل جزءاً منه الآن إلى الادخار قبل أن يُصرف، ولو 10% (${finFmt(S0.v*.1)}).`]);
 T.push(['الصدقة بركة','الصدقة لا تنقص المال. خصّص لها بنداً ثابتاً صغيراً في الميزانية لتكون عادة لا تنقطع.']);
 const i=Math.floor(Date.now()/864e5)%T.length;return {h:T[i][0],t:T[i][1],loc:1}}
async function finTipLoad(force){const F=finSet();if(!force&&F.tip&&F.tip.d===finToday())return;if(!S.aiOn||!FIN.tx.length||FIN.tipBusy)return;FIN.tipBusy=1;if(force&&S.tab==='fin')render();
 try{const r=await aiJ('fintip',{ctx:finCtx(),today:finToday(),prev:F.tip&&F.tip.t||''});F.tip={d:finToday(),h:r.h,t:r.t};prefsSave()}catch(e){if(force)toast('تعذّرت النصيحة الآن')}FIN.tipBusy=0;if(S.tab==='fin')render()}
function finHero(){const F=finSet(),tip=F.tip&&F.tip.d===finToday()?F.tip:finTipLocal(),AL=finAlerts(),imp=AL.filter(x=>x.k!=='b').slice(0,2),S0=finSafeV();const nd=new Date();
 const slides=[];
 slides.push(`<div class="fhs"><div class="fhl">💡 نصيحة اليوم${tip.loc?'':' <i>بالذكاء</i>'}</div><b class="fht">${esc(tip.h)}</b><p>${esc(tip.t)}</p><div class="fhb">${S.aiOn?`<button data-act="tip_new" ${FIN.tipBusy?'disabled':''}>${FIN.tipBusy?'يفكّر…':'🔄 نصيحة أخرى'}</button><button data-act="fn_adv">💬 اسأل المستشار</button>`:''}</div></div>`);
 if(imp.length)slides.push(`<div class="fhs"><div class="fhl">🔔 تذكير مهم</div>${imp.map(x=>`<div class="fhr"><span>${x.ic}</span><span ${x.ob?`data-act="fn_ob_ed" data-id="${x.ob}"`:x.dis?`data-act="fn_dis" data-id="${x.dis}"`:x.stf?`data-act="st_for" data-a="${x.stf}"`:x.go?`data-act="al_go" data-g="${x.go}"`:x.acc?`data-act="fn_acc" data-id="${x.acc}"`:x.wish?`data-act="wish_ed" data-id="${x.wish}"`:''}><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.ob?`<button data-act="fn_ob_paid" data-id="${x.ob}">✓ دُفع</button>`:''}</div>`).join('')}${AL.length>imp.length?`<div class="fhb"><button data-act="fn_bell">كل التنبيهات (${AL.length})</button></div>`:''}</div>`);
 {const G=wishOpen().filter(wishGood);if(G.length)slides.push(`<div class="fhs"><div class="fhl">🎯 فرصة شراء</div><b class="fht">${esc(G[0].t)}${G[0].ck.price?' · '+finFmt(G[0].ck.price):''}</b><p>${esc(G[0].ck.why)}</p><div class="fhb"><button data-act="wish_ed" data-id="${G[0].id}">التفاصيل</button><button data-act="fn_wish">قائمة الرغبات${G.length>1?' ('+G.length+')':''}</button></div></div>`)}
 if(FIN.rev.length||FIN.inboxN)slides.push(`<div class="fhs"><div class="fhl">📥 صندوق الوارد</div><b class="fht">${FIN.rev.length?FIN.rev.length+' حركة تنتظر مراجعتك':FIN.inboxN+' رسالة بنكية وصلت'}</b><p>${FIN.rev.length?'وصلت من رسائل البنك أو البريد أو الكشف. راجعها واحفظها بنقرة، والمكرر مستبعد.':'تُقرأ تلقائياً حين يكون الذكاء مفعّلاً.'}</p><div class="fhb"><button data-act="rv_open">راجع الآن</button></div></div>`);
 return `<div class="hero fhero"><div class="fhh"><span>${nf({weekday:'long'}).format(nd)} · ${nf({day:'numeric',month:'long'}).format(nd)}</span>${S0.inc?`<span class="fhsafe" title="الدخل − المصروف − المستحق قبل آخر الشهر"><small>المتاح حتى آخر الشهر</small><b class="${S0.v<0?'neg':''}">${finFmt(S0.v)}</b><small>${S0.v>0?'≈ '+finFmt(S0.day)+' في اليوم':'تجاوزت دخلك'}</small></span>`:''}</div>
 <div class="fhtrack" id="fh_t">${slides.join('')}</div>${slides.length>1?`<div class="fhdots">${slides.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}</div>`}
document.addEventListener('scroll',e=>{const t=e.target;if(!t||t.id!=='fh_t')return;const i=Math.round(Math.abs(t.scrollLeft)/t.clientWidth);document.querySelectorAll('.fhdots i').forEach((d,k)=>d.classList.toggle('on',k===i))},{capture:true,passive:true});
/* الحاسبات: المصروف والدخل والميزان والديون */
function finSumTiles(out,inc,dPct,pm){const debt=finDebtTot();return `<div class="fnsum f4"><button class="fs out" data-act="fc_out"><small>المصروف ›</small><b>${finFmt(out)}</b>${dPct===null?'':`<i class="${dPct>0?'up':'dn'}">${dPct>0?'▲':'▼'} ${Math.abs(dPct)}% عن ${finMoName(pm).split(' ')[0]}</i>`}</button><button class="fs inc" data-act="fc_in"><small>الدخل ›</small><b>${finFmt(inc)}</b>${inc?`<i>ادّخرت ${Math.max(0,Math.round((inc-out)*100/inc))}%</i>`:''}</button><button class="fs bal" data-act="fc_flow"><small>المتبقي ›</small><b class="${inc-out<0?'neg':''}">${finFmt(inc-out)}</b></button><button class="fs dbt" data-act="fn_debt"><small>الديون ›</small><b>${debt?finFmt(debt):'—'}</b>${debt?'':'<i>أضف ديونك لخطة السداد</i>'}</button></div>`}
function finBars(L,tot,cls){const mx=Math.max(...L.map(x=>x[1]),1);return `<div class="fbars">${L.map(([n,v,sub])=>`<div class="fbr"><span class="fbn">${n}</span><span class="fbv"><i class="${cls||''}" style="width:${Math.max(2,Math.round(v*100/mx))}%"></i></span><b>${finFmt(v)}</b>${tot?`<small>${Math.round(v*100/tot)}%</small>`:''}${sub?`<small class="fbs">${sub}</small>`:''}</div>`).join('')}</div>`}
function sheetFinOut(){const mo=FIN.mo,{M,out}=finMoStats(mo),pm=finMoStats(finMoShift(mo,-1)),O=M.filter(x=>x.kind==='out');const now=new Date(),isCur=mo===finMoKey(Date.now());const dim=new Date(+mo.slice(0,4),+mo.slice(5),0).getDate(),day=isCur?now.getDate():dim;
 const avgD=out/day,proj=isCur?avgD*dim:out;const g=(f)=>{const o={};O.forEach(x=>{const k=f(x);o[k]=(o[k]||0)+x.amount});return Object.entries(o).sort((a,b)=>b[1]-a[1])};
 const byC=g(x=>x.cat).map(([c,v])=>[finCatE(c)+' '+esc(c),v]),byE=g(x=>x.ent).map(([e,v])=>[finEnt(e).e+' '+esc(finEntS(finEnt(e))),v]),byA=g(x=>x.meta&&x.meta.acc||'').map(([a,v])=>[a&&finAcc(a)?esc(finAccName(finAcc(a))):'💵 نقداً أو غير محدد',v]),byN=g(x=>finKeyOf(x)).filter(([k])=>k).slice(0,6).map(([k,v])=>[esc(k),v]);
 openSheet(`<div class="hd"><h2>🧮 حاسبة المصروف · ${finMoName(mo)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fkp"><div><small>المصروف</small><b class="neg">${finFmt(out)}</b></div><div><small>متوسط اليوم</small><b>${finFmt(Math.round(avgD))}</b></div><div><small>${isCur?'المتوقع للشهر':'الشهر السابق'}</small><b>${finFmt(Math.round(isCur?proj:pm.out))}</b></div></div>
 ${isCur&&pm.out?`<p class="spnote">إذا استمر الصرف بهذا المعدل ينتهي الشهر عند ${finFmt(Math.round(proj))}، ${proj>pm.out?'أي أكثر من الشهر السابق بـ'+finFmt(Math.round(proj-pm.out)):'أي أقل من الشهر السابق بـ'+finFmt(Math.round(pm.out-proj))}.</p>`:''}
 <div class="sec"><span>حسب البند</span></div>${O.length?finBars(byC,out,'r'):'<div class="spnote">لا مصروفات بعد.</div>'}
 ${byE.length>1?`<div class="sec"><span>حسب الجهة</span><a data-act="fn_cmp">⚖️ قارن البيوت</a></div>${finBars(byE,out,'r')}`:''}
 ${(()=>{const bm=g(x=>x.meta&&x.meta.mem||'').filter(([m])=>m&&finMem(m)).map(([m,v])=>[finRel(finMem(m))[1]+' '+esc(finMem(m).n),v]);return bm.length?`<div class="sec"><span>حسب الأفراد</span><a data-act="fn_mem">👨‍👩‍👧 الأفراد</a></div>${finBars(bm,out,'r')}`:''})()}
 ${finAccs().length&&byA.length?`<div class="sec"><span>حسب الحساب</span></div>${finBars(byA,out,'r')}`:''}
 ${byN.length?`<div class="sec"><span>أين تصرف أكثر</span></div>${finBars(byN,out,'r')}`:''}`)}
function sheetFinIn(){const mo=FIN.mo,{M,inc,out}=finMoStats(mo),I=M.filter(x=>x.kind==='in');const ks=[1,2,3,4,5,6].map(n=>finMoShift(mo,-n)),hist=ks.map(k=>finMoStats(k).inc).filter(v=>v>0);const avg=hist.length?hist.reduce((a,b)=>a+b,0)/hist.length:0;
 const g={};I.forEach(x=>{const k=x.cat+(x.note?' · '+x.note:'');g[k]=(g[k]||0)+x.amount});const L=Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[esc(k),v]);const rate=inc?Math.round((inc-out)*100/inc):0;
 openSheet(`<div class="hd"><h2>🧮 حاسبة الدخل · ${finMoName(mo)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fkp"><div><small>الدخل</small><b class="pos">${finFmt(inc)}</b></div><div><small>متوسط 6 أشهر</small><b>${avg?finFmt(avg):'—'}</b></div><div><small>نسبة الادخار</small><b class="${rate<0?'neg':'pos'}">${inc?rate+'%':'—'}</b></div></div>
 <p class="spnote">${inc?(rate>=20?'نسبة ادخار جيدة. القاعدة الشائعة أن يُدّخر 20% من الدخل على الأقل.':rate>0?`تدّخر ${rate}% من دخلك. لو بلغت 20% لادّخرت ${finFmt(inc*.2)} هذا الشهر.`:'مصروفك هذا الشهر تجاوز دخلك.'):'لم يُسجَّل دخل هذا الشهر بعد. سجّل الراتب من زر «💼 دخل».'}</p>
 <div class="sec"><span>مصادر الدخل</span></div>${L.length?finBars(L,inc,'g'):'<div class="spnote">—</div>'}
 <button class="btn g w" style="margin-top:12px" data-act="fc_addin">＋ سجّل دخلاً</button>`)}
function sheetFinFlow(){const ks=[5,4,3,2,1,0].map(n=>finMoShift(FIN.mo,-n)),R=ks.map(k=>({k,...finMoStats(k)})),mx=Math.max(...R.map(r=>Math.max(r.inc,r.out)),1);
 const sv=R.filter(r=>r.inc).map(r=>r.inc-r.out),avgS=sv.length?sv.reduce((a,b)=>a+b,0)/sv.length:0;
 openSheet(`<div class="hd"><h2>⚖️ ميزان الأشهر الستة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fflow">${R.map(r=>`<div class="ffc"><div class="ffb"><i class="g" style="height:${Math.round(r.inc*100/mx)}%"></i><i class="r" style="height:${Math.round(r.out*100/mx)}%"></i></div><small>${finMoName(r.k).split(' ')[0]}</small><b class="${r.inc-r.out<0?'neg':''}">${r.inc||r.out?Math.round((r.inc-r.out)/100)/10+'k':'—'}</b></div>`).join('')}</div>
 <div class="ffl"><span><i class="g"></i> الدخل</span><span><i class="r"></i> المصروف</span></div>
 <div class="fkp"><div><small>متوسط ما يتبقى شهرياً</small><b class="${avgS<0?'neg':'pos'}">${sv.length?finFmt(avgS):'—'}</b></div><div><small>لو ادّخرته سنة</small><b>${sv.length&&avgS>0?finFmt(avgS*12):'—'}</b></div></div>`)}
function finActs4(){Object.assign(A,{fc_out:()=>sheetFinOut(),fc_in:()=>sheetFinIn(),fc_flow:()=>sheetFinFlow(),fc_addin:()=>{closeSheet();sheetFinAdd('راتب','in')},tip_new:()=>finTipLoad(true)})}

/* ---------- ماليّتي: مصروف لا أعرف بنده، والخصم المجهول، والكشوف الدورية وتقاريرها، وتقرير الاتحاد للمعلومات الائتمانية (v2.10) ---------- */
function finAskBox(){return `<div class="fnask"><div class="searchbar"><span style="font-size:18px">❓</span><input id="fn_q" placeholder="مصروف لا تعرف بنده؟ أو «أريد شراء…»" autocomplete="off" enterkeyhint="done"></div><button class="tb ask" data-act="fn_parse" aria-label="صنّفه"><span>✓</span><small>صنّفه</small></button></div>`}
function sheetFinAsk(r,raw){const F=finSet();FIN.ask={...r,rec:'once',fq:'monthly',raw};const L=finOutFor(r.ent);if(!L.some(x=>x[0]===r.cat))r.cat='أخرى';
 const ch=(t,v,A0)=>`<div class="chips">${A0.map(([k,n])=>`<button type="button" class="chip ${String(v)===String(k)?'on':''}" data-act="chs" data-t="${t}" data-v="${k}">${n}</button>`).join('')}</div><input type="hidden" id="${t}" value="${esc(String(v))}">`;
 openSheet(`<div class="hd"><h2>❓ صنّف المصروف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fnamt sm"><input id="ak_a" inputmode="decimal" value="${r.amount||''}" placeholder="0" aria-label="المبلغ"><span>${F.cur==='AED'?'د.إ':F.cur}</span></div>
 <input id="ak_n" class="f" value="${esc(r.note||'')}" placeholder="لمن دفعته أو على ماذا">
 <div class="sec"><span>البند ${FIN.askAI?'<small class="muted">· 🤖 يقترح…</small>':''}</span></div><div class="chips" id="ak_cs">${L.map(([c,e])=>`<button type="button" class="chip ${r.cat===c?'on':''}" data-act="chs" data-t="ak_c" data-v="${esc(c)}">${e} ${esc(c)}</button>`).join('')}</div><input type="hidden" id="ak_c" value="${esc(r.cat)}">
 <div class="sec"><span>لمن</span></div>${ch('ak_e',r.ent,F.ents.map(e=>[e.id,e.e+' '+esc(finEntS(e))]))}<div class="chips" id="ak_m">${finMemChips(r.ent,r.mem||'','ak_mem')}</div>
 <div class="sec"><span>هل هو مرة واحدة أم يتكرر؟</span></div><div class="chips"><button type="button" class="chip on" data-act="ak_rec" data-v="once">مرة واحدة</button><button type="button" class="chip" data-act="ak_rec" data-v="rec">يتكرر</button></div>
 <div id="ak_rx" hidden><div class="sec"><span>كل كم؟</span></div>${ch('ak_f','monthly',[['weekly','أسبوعياً'],['monthly','شهرياً'],['yearly','سنوياً']])}<p class="spnote">سأسجّله الآن، وأضيفه إلى التزاماتك لأذكّرك به في موعده القادم.</p></div>
 <button class="btn w fasave" data-act="ak_save">✓ سجّل</button>`);
 const a=$('#ak_a');if(a&&!r.amount)a.focus()}
/* الخصم المجهول */
function sheetFinDis(id){const x=FIN.tx.find(t=>t.id===id);if(!x)return;const a=x.meta&&x.meta.acc&&finAcc(x.meta.acc);const st=x.meta.dis;
 openSheet(`<div class="hd"><h2>❓ خصم لم تتعرّف عليه</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="fnpva"><b>${finAmt(x.amount,'out')}</b><small>${esc(x.note||'بلا وصف')} · ${new Date(x.ts).toISOString().slice(0,10)}${a?' · '+esc(finAccName(a)):''}${x.meta.card4?' · ••'+esc(x.meta.card4):''}</small></div>
 ${st==='bank'?`<p class="spnote">أبلغت البنك ${x.meta.disT?relT(x.meta.disT):''}. سأذكّرك بالمتابعة بعد أسبوع إن لم يُحسم.</p>`:''}</div>
 <div class="card fstep"><b>ماذا تفعل؟</b><br>١. راجع إيصالاتك ورسائلك ومن معك في البيت، فقد يكون اشتراكاً أو دفعة نسيتها.<br>٢. إن لم تعرفه: افتح تطبيق البنك أو اتصل به، واطلب تفاصيل الحركة (اسم التاجر الكامل ورقم المرجع).<br>٣. إن لم تكن أنت من أجراها: اطلب الاعتراض عليها، وأوقف البطاقة مؤقتاً من تطبيق البنك.</div>
 <div class="fdis"><button class="btn" data-act="dis_k" data-id="${id}">عرفته ← صنّفه</button><button class="btn g" data-act="dis_b" data-id="${id}">📞 راجعت البنك</button><button class="btn g" data-act="dis_r" data-id="${id}">↩ أُعيد المبلغ</button><button class="btn g" data-act="dis_ok" data-id="${id}">كان صحيحاً</button></div>`)}
/* الكشوف الدورية */
function finStmtDue(){return finAccs().filter(a=>a.st&&(!FIN.ent||a.ent===FIN.ent)&&Date.now()-(a.lastSt||a.cts||0)>a.st*30*864e5)}
function sheetFinStPick(){const L=finAccs();if(!L.length){A.st_for({a:''});return}
 openSheet(`<div class="hd"><h2>📄 كشف أي حساب؟</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="facl">${L.map(a=>`<button class="fac" data-act="st_for" data-a="${a.id}" style="--bc:${finBank(a.b)[3]}">${finLogo(a,40)}<span class="fact"><b>${esc(finAccName(a))}</b><small>${(FIN_ACT[a.t]||FIN_ACT.cur)[0]}${a.l4?' · ••'+esc(a.l4):''}${a.lastSt?' · آخر كشف '+relT(a.lastSt):''}</small></span></button>`).join('')}<button class="fac" data-act="st_for" data-a=""><span class="blg" style="width:40px;height:40px;background:#64748B"><i>؟</i></span><span class="fact"><b>حساب غير مسجّل</b></span></button></div><p class="spnote" style="margin-top:10px">PDF أو Excel أو صورة. يُقرأ الملف على جهازك ثم يرسَل نصه للذكاء لاستخراج الحركات، ولا يُحفظ الملف نفسه.</p>`)}
function finStmtSum(items){const out=items.filter(x=>x.kind==='out'),inc=items.filter(x=>x.kind==='in'),by={},mer={};out.forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount;const k=(x.merchant||x.note||'').trim();if(k)mer[k]=(mer[k]||{n:0,s:0}),mer[k].n++,mer[k].s+=x.amount});
 const ds=items.map(x=>x.date).sort();return {من:ds[0],إلى:ds[ds.length-1],عدد_الحركات:items.length,مجموع_الخارج:Math.round(out.reduce((a,x)=>a+x.amount,0)),مجموع_الداخل:Math.round(inc.reduce((a,x)=>a+x.amount,0)),حسب_البند:by,
  أكثر_الجهات:Object.entries(mer).sort((a,b)=>b[1].s-a[1].s).slice(0,20).map(([k,v])=>[k,Math.round(v.s),v.n]),غير_واضحة:out.filter(x=>x.unclear).slice(0,20).map(x=>[x.date,x.amount,x.merchant||x.note]),رسوم:out.filter(x=>/رسوم|fee|charge|فائدة|غرامة|interest|penalty/i.test((x.merchant||'')+' '+(x.note||''))).map(x=>[x.date,x.amount,x.merchant||x.note]),الحركات:items.slice(0,250).map(x=>[x.date,x.kind==='in'?x.amount:-x.amount,x.merchant||x.note,x.cat])}}
/* التقارير المحفوظة */
function finReps(){const F=finSet();F.reps=F.reps||[];return F.reps}
function sheetFinRepView(id){const r=finReps().find(x=>x.id===id);if(!r)return;
 openSheet(`<div class="hd"><h2>📑 ${esc(r.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card frep">${mdLite(r.md)}</div><p class="spnote">📚 له نسخة في «المكتبة الشخصية ← المالية والتركة ← التقارير المالية».</p>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:1" data-act="rep_print" data-id="${id}">🖨 طباعة أو PDF</button><button class="btn g" style="flex:1;color:#e5484d" data-act="rep_del" data-id="${id}">🗑 حذف</button></div>`)}
function finPrintDoc(title,body){const h=`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:system-ui,-apple-system,'Segoe UI',Tahoma;margin:28px;color:#111;line-height:1.9}h1{font-size:22px}b{font-weight:700}table{width:100%;border-collapse:collapse;font-size:13px}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:right}</style><h1>${esc(title)}</h1>${body}<script>setTimeout(()=>print(),400)<\/script></html>`;const w=window.open(URL.createObjectURL(new Blob([h],{type:'text/html'})),'_blank');if(!w)toast('اسمح بفتح النوافذ للطباعة')}
/* تقرير الاتحاد للمعلومات الائتمانية */
const AECB_BANDS=[[746,'ممتاز','#16a34a'],[711,'جيد جداً','#22c55e'],[651,'جيد','#84cc16'],[541,'مقبول','#f59e0b'],[300,'يحتاج تحسيناً','#e5484d']];
const aecbBand=s=>AECB_BANDS.find(b=>s>=b[0])||AECB_BANDS[AECB_BANDS.length-1];
function sheetFinAecb(){const F=finSet(),R=F.aecb;
 const up=`<input type="file" id="ae_f" accept=".pdf,image/*" hidden><button class="btn ${R?'g':''} w" data-act="ae_up" style="margin-top:10px">${R?'⬆ حدّث بتقرير جديد':'⬆ ارفع تقريرك (PDF)'}</button>`;
 if(!R)return openSheet(`<div class="hd"><h2>🏛 تقريرك الائتماني</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="emp"><div class="emi">🏛</div><b>تقرير الاتحاد للمعلومات الائتمانية</b><p>نزّله من تطبيق الاتحاد للمعلومات الائتمانية بالهوية الرقمية (UAE PASS)، ثم ارفعه هنا. يستخرج التطبيق درجتك وتسهيلاتك وأقساطك والمتأخرات والشيكات المرتجعة، ويقترح خطوات لتحسين سجلك، ويذكّرك بتحديثه كل ستة أشهر.</p></div>${up}
 <p class="spnote">لا يحفظ التطبيق اسمك ولا رقم هويتك ولا أرقام الحسابات من التقرير، ولا الملف نفسه؛ يحفظ الأرقام المالية الملخصة فقط.</p>`);
 const b=aecbBand(R.score),act=R.facilities.filter(f=>!/مغلق|closed/i.test(f.status)),tot=act.reduce((a,f)=>a+f.balance,0),inst=act.reduce((a,f)=>a+f.installment,0),od=act.reduce((a,f)=>a+f.overdue,0);
 const ccL=act.filter(f=>/بطاقة/.test(f.type)),ccU=ccL.reduce((a,f)=>a+f.limit,0)?Math.round(ccL.reduce((a,f)=>a+f.balance,0)*100/ccL.reduce((a,f)=>a+f.limit,0)):null;
 const inc=finAvgIn();const dbr=inc?Math.round(inst*100/inc):null;
 openSheet(`<div class="hd"><h2>🏛 تقريرك الائتماني</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${R.score?`<div class="aeg"><div class="aegb"><i style="inset-inline-start:${Math.round((R.score-300)*100/600)}%;background:${b[2]}"></i></div><div class="aegs"><b style="color:${b[2]}">${R.score}</b><span>${b[1]}</span><small>من 300 إلى 900 · تقرير ${esc(R.date||'')}</small></div></div>`:''}
 <div class="fkp"><div><small>الرصيد القائم</small><b>${finFmt(tot)}</b></div><div><small>الأقساط الشهرية</small><b>${finFmt(inst)}</b></div><div><small>متأخرات</small><b class="${od?'neg':'pos'}">${od?finFmt(od):'لا يوجد'}</b></div></div>
 <div class="fkp"><div><small>استعمال البطاقات</small><b class="${ccU>30?'neg':''}">${ccU==null?'—':ccU+'%'}</b></div><div><small>الأقساط من الدخل</small><b class="${dbr>50?'neg':''}">${dbr==null?'—':dbr+'%'}</b></div><div><small>شيكات مرتجعة</small><b class="${R.bounced.count?'neg':'pos'}">${R.bounced.count||'لا يوجد'}</b></div></div>
 ${R.summary?`<p class="spnote">${esc(R.summary)}</p>`:''}
 <div class="sec"><span>التسهيلات القائمة (${act.length})</span></div><div class="card fnob">${act.map(f=>`<div class="fo"><span class="foi">${/بطاقة/.test(f.type)?'💳':/سيارة/.test(f.type)?'🚗':/عقار/.test(f.type)?'🏠':'🏦'}</span><span class="fot"><b>${esc(f.lender)}</b><small>${esc(f.type)}${f.last4?' · ••'+esc(f.last4):''}${f.limit?' · الحد '+finFmt(f.limit):''}</small></span><span class="foa"><b>${finFmt(f.balance)}</b><small class="muted">${f.installment?finFmt(f.installment)+' شهرياً':''}${f.overdue?' · <b class="neg">متأخر '+finFmt(f.overdue)+'</b>':''}</small></span></div>`).join('')||'<div class="spnote">لا تسهيلات قائمة.</div>'}</div>
 ${R.tips&&R.tips.length?`<div class="sec"><span>لتحسين سجلك</span></div><div class="card"><ul class="aetip">${R.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:1" data-act="ae_debts">＋ أضف التسهيلات إلى ديوني</button><button class="btn g" style="flex:1" data-act="ae_print">🖨 طباعة</button></div>${up}
 <p class="spnote">نطاقات الدرجة استرشادية وتختلف تسمياتها بين الجهات. لا يحفظ التطبيق اسمك ولا هويتك ولا أرقام الحسابات.</p>`)}
function finAvgIn(){const ks=[1,2,3].map(n=>finMoShift(finMoKey(Date.now()),-n)).concat([finMoKey(Date.now())]);const s=ks.map(k=>FIN.tx.filter(x=>x.kind==='in'&&finMoKey(x.ts)===k).reduce((a,x)=>a+x.amount,0)).filter(v=>v>0);return s.length?s.reduce((a,b)=>a+b,0)/s.length:0}
function finActs5(){Object.assign(A,{
 fn_parse:()=>{const q=$('#fn_q');const raw=q?q.value.trim():'';if(!raw){q&&q.focus();return}if(/^(أريد|اريد|أبغى|ابغى|أبي|ابي|ودّي|ودي|نفسي|بشتري|سأشتري)\s+(شراء|أشتري|اشتري)/.test(raw)){q.value='';wishAdd(raw);return}const r=finParse(raw)||{};if(r.err){toast(r.err);return}if(!r.amount){toast('اكتب المبلغ مع الوصف');return}
  q.value='';FIN.askAI=S.aiOn&&r.cat==='أخرى';sheetFinAsk(r,raw);
  if(FIN.askAI){const tok=FIN.ask;aiJ('finx',{kind:'sms',text:raw,cats:FIN_OUT.map(c=>c[0]),today:finToday()}).then(o=>{const it=(o.items||[])[0];FIN.askAI=false;if(FIN.ask!==tok)return;if(it&&FIN_OUT.some(c=>c[0]===it.cat)){const b=document.querySelector(`#ak_cs [data-v="${it.cat}"]`);if(b){A.chs({t:'ak_c',v:it.cat},b);toast('🤖 اقترح الذكاء: '+it.cat)}}const h=$('#sheet .sec small');h&&h.remove()}).catch(()=>{FIN.askAI=false})}},
 ak_rec:(d,el)=>{FIN.ask.rec=d.v;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const x=$('#ak_rx');if(x)x.hidden=d.v!=='rec'},
 ak_save:async()=>{const k=FIN.ask;if(!k)return;const a=parseFloat(finDigits($('#ak_a').value).replace(/,/g,''));if(!(a>0)){toast('اكتب المبلغ');return}const note=$('#ak_n').value.trim(),cat=$('#ak_c').value||'أخرى',ent=$('#ak_e').value;
  const tx={id:finUid(),ts:k.ts||Date.now(),amount:a,cur:finSet().cur,kind:'out',cat,ent,note,src:'ask',meta:k.mem?{mem:k.mem}:{},created:Date.now()};if(!(await finPut('fin_tx',tx)))return;FIN.tx.unshift(tx);
  if(note&&cat!==k.cat){const F=finSet();F.learn=F.learn||{};F.learn[finKeyOf(tx)]=cat;prefsSave()}
  if(k.rec==='rec'){const fq=$('#ak_f').value;const nx=finAdv({due:tx.ts,freq:fq});const ob={id:finUid(),title:note||cat,amount:a,cur:tx.cur,kind:cat==='اشتراكات'?'sub':cat==='فواتير وخدمات'?'bill':'ess',freq:fq,due:nx,remind:finSet().rem.days,ent,cat,active:true,meta:k.mem?{mem:k.mem}:{},created:Date.now()};if(await finPut('fin_ob',ob))FIN.ob.push(ob)}
  FIN.ask=null;closeSheet();render();toast(k.rec==='rec'?'سُجّل، وأُضيف إلى التزاماتك المتكررة ✓':'سُجّل في «'+cat+'» ✓')},
 rv_unk:d=>{const r=FIN.rev.find(x=>x.rid===d.id);if(!r)return;if(d.v==='no'){r.dis=1;r.on=true}else{r.unk=false;r.dis=0}render()},
 fn_dis:d=>sheetFinDis(d.id),
 dis_k:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;delete x.meta.dis;await finPut('fin_tx',x);closeSheet();sheetFinTx(d.id)},
 dis_b:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;x.meta={...x.meta,dis:'bank',disT:Date.now()};await finPut('fin_tx',x);closeSheet();render();toast('سأذكّرك بالمتابعة بعد أسبوع')},
 dis_ok:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;delete x.meta.dis;await finPut('fin_tx',x);closeSheet();render();toast('حُفظ ✓')},
 dis_r:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;x.meta={...x.meta,dis:'done'};await finPut('fin_tx',x);const r={id:finUid(),ts:Date.now(),amount:x.amount,cur:x.cur,kind:'in',cat:'أخرى',ent:x.ent,note:'استرداد: '+(x.note||''),src:'refund',meta:x.meta.acc?{acc:x.meta.acc,ref:x.id}:{ref:x.id},created:Date.now()};if(await finPut('fin_tx',r))FIN.tx.unshift(r);closeSheet();render();toast('سُجّل الاسترداد ✓')},
 st_pick:()=>{if(!S.aiOn){toast('قراءة الكشف تحتاج تفعيل الذكاء');return}sheetFinStPick()},
 st_for:d=>{FIN.stAcc=d.a||'';closeSheet();const i=$('#fn_st');if(!i)return;i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;toast('📄 يقرأ الكشف، قد يستغرق دقيقة…');
  try{let r;if(/^image\//.test(f.type))r=await aiJ('finx',{kind:'stmt',img:await imgToJpeg(f),cats:FIN_OUT.map(c=>c[0]),today:finToday()});else{const t=await finStmtText(f);r=await aiJ('finx',{kind:'stmt',text:t.slice(0,60000),cats:FIN_OUT.map(c=>c[0]),today:finToday()})}
   const items=r.items||[];const ac=FIN.stAcc&&finAcc(FIN.stAcc);const n=finRevAdd(items,'stmt',FIN.stAcc);if(ac){ac.lastSt=Date.now();prefsSave()}
   FIN.lastStmt=items.length?{acc:FIN.stAcc,name:ac?finAccName(ac):'كشف حساب',ts:Date.now(),items}:null;const dd=FIN.rev.filter(x=>x.src==='stmt'&&x.dup).length;FIN.sec='dash';render();setTimeout(()=>{const v=$('.fnrev');v&&v.scrollIntoView({block:'start',behavior:'smooth'})},60);
   toast(n?`وجدت ${n} حركة${dd?'، منها '+dd+' مسجّلة من قبل':''}`:'لم أجد حركات في الملف')}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}};i.click()},
 st_rep:async(d,el)=>{const L=FIN.lastStmt;if(!L||!S.aiOn)return;if(el){el.disabled=true;el.textContent='🤖 يحلّل الكشف ويكتب التقرير…'}
  try{const r=await aiJ('finrep',{stmt:{الحساب:L.name,...finStmtSum(L.items)},ctx:finCtx()});const rep={id:finUid(),ts:Date.now(),t:'تحليل كشف '+L.name+' · '+new Date().toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'}),md:r.md};const R=finReps();R.unshift(rep);R.splice(12);prefsSave();finArchive(rep.t,rep.md,'rep:'+rep.id,GEN_DEG);FIN.lastStmt=null;render();sheetFinRepView(rep.id)}catch(e){toast('تعذّر التحليل: '+(e.message||e));if(el){el.disabled=false;el.textContent='🤖 حلّل الكشف وأعدّ تقريراً'}}},
 rep_open:d=>sheetFinRepView(d.id),rep_print:d=>{const r=finReps().find(x=>x.id===d.id);if(r)finPrintDoc(r.t,mdLite(r.md))},
 rep_del:d=>{if(!confirm('حذف هذا التقرير؟'))return;const F=finSet();F.reps=finReps().filter(x=>x.id!==d.id);prefsSave();closeSheet()},
 fn_aecb:()=>sheetFinAecb(),
 ae_up:()=>{if(!S.aiOn){toast('قراءة التقرير تحتاج تفعيل الذكاء');return}const i=$('#ae_f');if(!i)return;i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;const b=$('[data-act=ae_up]');if(b){b.disabled=true;b.textContent='يقرأ التقرير…'}
  try{let r;if(/^image\//.test(f.type))r=await aiJ('finaecb',{img:await imgToJpeg(f)});else{const P=await pdfJs();const doc=await P.getDocument({data:await f.arrayBuffer()}).promise;let t='';for(let k=1;k<=Math.min(doc.numPages,15);k++){const pg=await doc.getPage(k);const c=await pg.getTextContent();t+=c.items.map(x=>x.str).join(' ')+'\n'}r=await aiJ('finaecb',{text:t})}
   const F=finSet();F.aecb={...r,at:Date.now()};prefsSave();{const act=r.facilities.filter(f=>!/مغلق|closed/i.test(f.status));finArchive('التقرير الائتماني · '+(r.date||finToday()),[`## الدرجة: ${r.score||'—'} (${aecbBand(r.score)[1]})`,r.summary||'','','## التسهيلات القائمة',...act.map(f=>`- ${f.lender} · ${f.type}: الرصيد ${finFmt(f.balance)}، القسط ${finFmt(f.installment)}${f.overdue?'، متأخر '+finFmt(f.overdue):''}`),'',`- شيكات مرتجعة: ${r.bounced.count} · استعلامات: ${r.enquiries}`,...((r.tips||[]).length?['','## لتحسين السجل',...r.tips.map(t=>'- '+t)]:[])].join('\n'),'aecb:'+(r.date||finToday()),'تلخيص')}sheetFinAecb();toast('قُرئ التقرير، وحُفظت نسخة في رف «المالية والتركة» ✓')}catch(e){toast('تعذّرت القراءة: '+(e.message||e));if(b){b.disabled=false;b.textContent='⬆ ارفع تقريرك (PDF)'}}};i.click()},
 ae_debts:async()=>{const R=finSet().aecb;if(!R)return;let n=0;for(const f of R.facilities.filter(f=>!/مغلق|closed/i.test(f.status)&&f.balance>0)){const t=f.lender+' · '+f.type;if(FIN.ob.some(o=>o.kind==='loan'&&o.title===t))continue;
  const ob={id:finUid(),title:t,amount:f.installment||Math.round(f.balance*.05),cur:'AED',kind:'loan',freq:'monthly',due:Date.now()+15*864e5,remind:3,ent:'me',cat:'أخرى',active:true,meta:{bal:f.balance,aecb:1},created:Date.now()};if(await finPut('fin_ob',ob)){FIN.ob.push(ob);n++}}
  toast(n?`أُضيف ${n} ديناً. عدّل موعد كل قسط ونسبة فائدته من «الالتزامات»`:'التسهيلات مضافة من قبل');closeSheet();render()},
 ae_print:()=>{const R=finSet().aecb;if(!R)return;const act=R.facilities.filter(f=>!/مغلق|closed/i.test(f.status));finPrintDoc('ملخص التقرير الائتماني '+(R.date||''),`<p>الدرجة: <b>${R.score||'—'}</b> (${aecbBand(R.score)[1]})</p><p>${esc(R.summary||'')}</p><table><tr><th>الجهة</th><th>النوع</th><th>الحد</th><th>الرصيد</th><th>القسط</th><th>متأخر</th></tr>${act.map(f=>`<tr><td>${esc(f.lender)}</td><td>${esc(f.type)}</td><td>${finFmt(f.limit)}</td><td>${finFmt(f.balance)}</td><td>${finFmt(f.installment)}</td><td>${finFmt(f.overdue)}</td></tr>`).join('')}</table><p>شيكات مرتجعة: ${R.bounced.count} · استعلامات: ${R.enquiries}</p>${(R.tips||[]).length?'<h3>لتحسين السجل</h3><ul>'+R.tips.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':''}`)}})}

/* ---------- ماليّتي: البنود الخاصة، وإخفاء البنود لكل جهة، ومقارنة البيوت (v2.10) ---------- */
function finCatsSync(){const F=PREFS.fin||{};(F.cats||[]).forEach(c=>{if(!FIN_OUT.some(x=>x[0]===c[0])){const i=FIN_OUT.findIndex(x=>x[0]==='أخرى');FIN_OUT.splice(i<0?FIN_OUT.length:i,0,[c[0],c[1]||'🏷',c[2]||''])}});
 for(let i=FIN_OUT.length-1;i>=0;i--){const n=FIN_OUT[i][0];if(FIN_OUT[i].cu&&!(F.cats||[]).some(c=>c[0]===n))FIN_OUT.splice(i,1)}FIN_OUT.forEach(x=>{if((F.cats||[]).some(c=>c[0]===x[0]))x.cu=1})}
const finHid=(e)=>{const F=finSet();return (F.hide&&e&&F.hide[e])||[]};
const finOutFor=(e)=>{const h=finHid(e);return FIN_OUT.filter(x=>!h.includes(x[0])||x[0]==='أخرى')};
function sheetFinCats(e){const F=finSet();e=e||FIN.catE||FIN.ent||'h1';if(!F.ents.some(x=>x.id===e))e=F.ents[0].id;FIN.catE=e;const h=finHid(e);
 openSheet(`<div class="hd"><h2>🏷 البنود</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote">اختر الجهة، ثم انقر البند لإظهاره أو إخفائه في شبكتها. البند المخفي يبقى في الحسابات القديمة ولا يُحذف.</p>
 <div class="chips">${F.ents.map(x=>`<button type="button" class="chip ${x.id===e?'on':''}" data-act="ct_e" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 <div class="fctl">${FIN_OUT.map(([c,em])=>{const off=h.includes(c)&&c!=='أخرى';const cu=(F.cats||[]).some(k=>k[0]===c);return `<div class="fct ${off?'off':''}"><button type="button" class="fctb" data-act="ct_tg" data-c="${esc(c)}" ${c==='أخرى'?'disabled':''}><span>${em}</span><b>${esc(c)}</b><small>${c==='أخرى'?'ثابت':off?'مخفي':'ظاهر'}</small></button>${cu?`<button type="button" class="tbp" data-act="ct_del" data-c="${esc(c)}" aria-label="حذف البند">🗑</button>`:''}</div>`}).join('')}</div>
 <div class="card"><b>＋ بند جديد</b><div class="row" style="gap:6px;margin-top:8px"><input id="ct_em" class="f" style="width:58px;text-align:center" placeholder="🏷" maxlength="4"><input id="ct_n" class="f" style="flex:1" placeholder="مثل: مصروف المزرعة، هدايا، حيوانات أليفة"></div>
 <input id="ct_k" class="f" style="margin-top:6px" placeholder="كلمات يُعرف بها (اختياري): مزرعة علف بيطري">
 <div class="chips" style="margin-top:8px"><span class="muted" style="font-size:12.5px">يظهر في:</span>${F.ents.map(x=>`<button type="button" class="chip on" data-act="ct_ein" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 <button class="btn w" style="margin-top:10px" data-act="ct_add">أضف البند</button></div>`)}
function sheetFinCmp(){const F=finSet(),mo=FIN.mo||finMoKey(Date.now()),pm=finMoShift(mo,-1);const E=F.ents.filter(e=>FIN.cmpE?FIN.cmpE.includes(e.id):e.id!=='me');const cols=['#2563eb','#db2777','#059669','#d97706'];
 const M=FIN.tx.filter(x=>x.kind==='out'&&finMoKey(x.ts)===mo),P=FIN.tx.filter(x=>x.kind==='out'&&finMoKey(x.ts)===pm);
 const s=(L,e,c)=>L.filter(x=>x.ent===e&&(!c||x.cat===c)).reduce((a,x)=>a+x.amount,0);
 const cats=FIN_OUT.map(x=>x[0]).filter(c=>E.some(e=>s(M,e.id,c)));const mx=Math.max(1,...cats.flatMap(c=>E.map(e=>s(M,e.id,c))));
 openSheet(`<div class="hd"><h2>⚖️ مقارنة البيوت · ${finMoName(mo)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="chips">${F.ents.map(e=>`<button type="button" class="chip ${E.some(x=>x.id===e.id)?'on':''}" data-act="cmp_e" data-e="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 <div class="fkp" style="grid-template-columns:repeat(${Math.max(1,E.length)},minmax(0,1fr));margin-top:10px">${E.map((e,i)=>{const t=s(M,e.id),p=s(P,e.id),d=p?Math.round((t-p)*100/p):null;return `<div style="border-top:4px solid ${cols[i]}"><small>${e.e} ${esc(finEntS(e))}</small><b>${finFmt(t)}</b><small>${d===null?'':(d>0?'▲ ':'▼ ')+Math.abs(d)+'% عن '+finMoName(pm).split(' ')[0]}</small></div>`}).join('')}</div>
 ${cats.length?`<div class="fcmp">${cats.map(c=>`<div class="fcr"><div class="fcn">${finCatE(c)} ${esc(c)}</div>${E.map((e,i)=>{const v=s(M,e.id,c);const b=+F.bud[e.id+'|'+c]||0;return `<div class="fcb"><span class="fce">${e.e}</span><span class="fcv"><i style="width:${Math.max(v?2:0,Math.round(v*100/mx))}%;background:${cols[i]}"></i></span><b>${v?finFmt(v):'—'}</b>${b?`<small class="${v>b?'neg':''}">من ${finFmt(b)}</small>`:''}</div>`}).join('')}</div>`).join('')}</div>`:'<div class="spnote">لا مصروفات مسجّلة لهذه الجهات في هذا الشهر.</div>'}
 <div class="ffl">${E.map((e,i)=>`<span><i style="background:${cols[i]}"></i> ${esc(finEntS(e))}</span>`).join('')}</div>`)}
function finActs6(){Object.assign(A,{
 fn_cats:()=>{closeSheet();sheetFinCats()},ct_e:d=>sheetFinCats(d.e),
 ct_tg:d=>{const F=finSet();F.hide=F.hide||{};const e=FIN.catE,L=F.hide[e]=F.hide[e]||[];const i=L.indexOf(d.c);if(i>=0)L.splice(i,1);else L.push(d.c);prefsSave();sheetFinCats(e);if(S.tab==='fin')render()},
 ct_ein:(d,el)=>el.classList.toggle('on'),
 ct_add:()=>{const F=finSet();const n=$('#ct_n').value.trim().replace(/\s+/g,' ');if(!n){toast('اكتب اسم البند');$('#ct_n').focus();return}if(FIN_OUT.some(x=>x[0]===n)||FIN_IN.some(x=>x[0]===n)){toast('البند موجود');return}
  F.cats=F.cats||[];F.cats.push([n,$('#ct_em').value.trim()||'🏷',$('#ct_k').value.trim()]);F.hide=F.hide||{};document.querySelectorAll('[data-act=ct_ein]').forEach(b=>{if(!b.classList.contains('on')){const L=F.hide[b.dataset.e]=F.hide[b.dataset.e]||[];L.push(n)}});
  finCatsSync();prefsSave();sheetFinCats(FIN.catE);render();toast('أُضيف البند ✓')},
 ct_del:d=>{const F=finSet();const used=FIN.tx.filter(x=>x.cat===d.c).length;if(!confirm(used?`في هذا البند ${used} حركة، ستبقى مسجّلة باسمه. حذف البند من القائمة؟`:'حذف هذا البند؟'))return;F.cats=(F.cats||[]).filter(c=>c[0]!==d.c);Object.values(F.hide||{}).forEach(L=>{const i=L.indexOf(d.c);if(i>=0)L.splice(i,1)});finCatsSync();prefsSave();sheetFinCats(FIN.catE);render()},
 fn_cmp:()=>{closeSheet();sheetFinCmp()},
 cmp_e:d=>{const F=finSet();let L=FIN.cmpE||F.ents.filter(e=>e.id!=='me').map(e=>e.id);L=L.includes(d.e)?L.filter(x=>x!==d.e):L.concat(d.e);if(!L.length)return;FIN.cmpE=F.ents.map(e=>e.id).filter(id=>L.includes(id));sheetFinCmp()}})}

/* ---------- ماليّتي: أرشفة التقارير في رف «المالية والتركة»، وأفراد كل بيت (v2.10) ---------- */
const FIN_ARC_NB='المالية والتركة',FIN_ARC_TP='التقارير المالية';
function finArchive(title,text,ref,deg){try{if(!VAULT.open)return;const old=S.items.find(i=>i.source_app==='maliyyati'&&i.source_ref===ref);
 if(old){old.title=title;old.text=text}else{const it=fix({title,text,field:VAULT_LIB,notebook:FIN_ARC_NB,topic:FIN_ARC_TP,degree:deg||'تلخيص',type:'أخرى',source_app:'maliyyati',source_ref:ref,icon:'📑'});Object.assign(it,{field:VAULT_LIB,notebook:FIN_ARC_NB,topic:FIN_ARC_TP});S.items.push(it)}save()}catch(e){console.warn('archive',e)}}
function finMonthText(k){const F=finSet(),{M,out,inc}=finMoStats(k,FIN.tx),pk=finMoShift(k,-1),P=finMoStats(pk,FIN.tx);const by={},be={};M.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount;be[x.ent]=(be[x.ent]||0)+x.amount});
 const paid=M.filter(x=>x.src==='ob');const rate=inc?Math.round((inc-out)*100/inc):null;const d=P.out?Math.round((out-P.out)*100/P.out):null;
 return [`## ملخص ${finMoName(k)}`,`- الدخل: ${finFmt(inc)}`,`- المصروف: ${finFmt(out)}${d===null?'':` (${d>0?'أكثر':'أقل'} من ${finMoName(pk)} بـ${Math.abs(d)}%)`}`,`- المتبقي: ${finFmt(inc-out)}${rate===null?'':` · نسبة الادخار ${rate}%`}`,
  '','## أكبر البنود',...Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,v])=>`- ${c}: ${finFmt(v)}${out?` (${Math.round(v*100/out)}%)`:''}`),
  '','## حسب الجهة',...Object.entries(be).sort((a,b)=>b[1]-a[1]).map(([e,v])=>`- ${finEnt(e).n}: ${finFmt(v)}`),
  ...(finMems().length?['','## حسب الأفراد',...finMems().map(m=>[m,M.filter(x=>x.kind==='out'&&x.meta&&x.meta.mem===m.id).reduce((a,x)=>a+x.amount,0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([m,v])=>`- ${m.n} (${finRel(m)[0]}، ${finEntS(finEnt(m.ent))}): ${finFmt(v)}`)]:[]),
  ...(paid.length?['','## الالتزامات المدفوعة',...paid.map(x=>`- ${x.note}: ${finFmt(x.amount)}`)]:[])].join('\n')}
function finMonthly(){const F=finSet(),pk=finMoShift(finMoKey(Date.now()),-1);if(F.moArc===pk)return;if(!FIN.tx.some(x=>finMoKey(x.ts)===pk)){F.moArc=pk;prefsSave();return}
 const md=finMonthText(pk),t='الملخص المالي · '+finMoName(pk);const R=finReps();if(!R.some(r=>r.ref==='mo:'+pk)){R.unshift({id:finUid(),ts:Date.now(),t,md,ref:'mo:'+pk});R.splice(12)}
 finArchive(t,md,'mo:'+pk,'تلخيص');F.moArc=pk;prefsSave()}
/* الأفراد */
const FIN_REL={son:['ابن','👦'],dau:['ابنة','👧'],wife:['زوجة','👩'],maid:['عاملة','🧹'],drv:['سائق','🚘'],oth:['آخر','👤']};
const finMems=()=>{const F=finSet();F.mem=F.mem||[];return F.mem};
const finMem=id=>finMems().find(m=>m.id===id);
const finRel=m=>FIN_REL[m.r]||FIN_REL.oth;
const finMemChips=(ent,sel,act)=>{const L=finMems().filter(m=>m.ent===ent);return L.length?`<button type="button" class="chip ${!sel?'on':''}" data-act="${act}" data-m="">🏠 البيت كله</button>${L.map(m=>`<button type="button" class="chip ${sel===m.id?'on':''}" data-act="${act}" data-m="${m.id}">${finRel(m)[1]} ${esc(m.n)}</button>`).join('')}`:''};
function sheetFinMem(e){const F=finSet();e=e||FIN.memE||FIN.ent||'h1';if(!F.ents.some(x=>x.id===e))e=F.ents[0].id;FIN.memE=e;const L=finMems().filter(m=>m.ent===e),yr=new Date().getFullYear(),mo=finMoKey(Date.now());
 openSheet(`<div class="hd"><h2>👨‍👩‍👧 الأفراد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="chips">${F.ents.map(x=>`<button type="button" class="chip ${x.id===e?'on':''}" data-act="mm_e" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 ${L.length?`<div class="card fnob" style="margin-top:10px">${L.map(m=>{const T=FIN.tx.filter(x=>x.kind==='out'&&x.meta&&x.meta.mem===m.id);const tm=T.filter(x=>finMoKey(x.ts)===mo).reduce((a,x)=>a+x.amount,0),ty=T.filter(x=>new Date(x.ts).getFullYear()===yr).reduce((a,x)=>a+x.amount,0);
  const wk=m.r==='maid'||m.r==='drv';const months=wk?Array.from({length:new Date().getMonth()+1},(_,i)=>{const k=yr+'-'+String(i+1).padStart(2,'0');return [k,T.some(x=>finMoKey(x.ts)===k&&x.cat==='عمالة منزلية')]}):[];
  return `<div class="fo"><span class="foi">${finRel(m)[1]}</span><span class="fot" data-act="mm_ed" data-id="${m.id}"><b>${esc(m.n)}</b><small>${finRel(m)[0]} · هذا الشهر ${finFmt(tm)} · منذ بداية السنة ${finFmt(ty)}</small>${wk?`<span class="fmon">${months.map(([k,ok])=>`<i class="${ok?'ok':''}" title="${finMoName(k)}">${+k.slice(5)}</i>`).join('')}</span>`:''}</span><span class="foa">${wk&&m.sal?`<b>${finFmt(m.sal)}</b><small class="muted">الراتب</small>`:''}</span></div>`}).join('')}</div>`:`<div class="spnote" style="margin:10px 0">لا أفراد مسجّلين لهذه الجهة بعد.</div>`}
 <div class="card" id="mm_f"><b>＋ فرد جديد في ${esc(finEntS(finEnt(e)))}</b><input id="mm_n" class="f" style="margin-top:8px" placeholder="الاسم">
 <div class="chips" style="margin-top:8px">${Object.entries(FIN_REL).map(([k,[n,em]])=>`<button type="button" class="chip ${k==='son'?'on':''}" data-act="mm_r" data-r="${k}">${em} ${n}</button>`).join('')}</div><input type="hidden" id="mm_r" value="son">
 <div id="mm_w" hidden><div class="two"><div><label class="l">الراتب الشهري</label><input id="mm_s" class="f" inputmode="decimal" placeholder="اختياري"></div><div><label class="l">يوم الدفع من الشهر</label><input id="mm_d" class="f" inputmode="numeric" placeholder="مثل 1"></div></div><small class="muted">إن كتبت الراتب أضفته التزاماً شهرياً باسمه، فيذكّرك بموعده ويسجّل الأشهر المدفوعة.</small></div>
 <button class="btn w" style="margin-top:10px" data-act="mm_add">أضف</button></div>
 <p class="spnote">يحفظ التطبيق الاسم والصفة فقط. اختيار الفرد عند التسجيل اختياري، وما لا يُحدَّد له فرد يُحسب على البيت كله.</p>`)}
function sheetFinMemEd(id){const m=finMem(id);if(!m)return;const F=finSet();
 openSheet(`<div class="hd"><h2>${finRel(m)[1]} ${esc(m.n)}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l">الاسم</label><input id="me_n" class="f" value="${esc(m.n)}">
 <div class="sec"><span>الصفة</span></div><div class="chips">${Object.entries(FIN_REL).map(([k,[n,em]])=>`<button type="button" class="chip ${m.r===k?'on':''}" data-act="chs" data-t="me_r" data-v="${k}">${em} ${n}</button>`).join('')}</div><input type="hidden" id="me_r" value="${m.r}">
 <div class="sec"><span>البيت</span></div><div class="chips">${F.ents.map(x=>`<button type="button" class="chip ${m.ent===x.id?'on':''}" data-act="chs" data-t="me_e" data-v="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div><input type="hidden" id="me_e" value="${m.ent}">
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="me_save" data-id="${id}">✓ احفظ</button><button class="btn g" style="flex:1;color:#e5484d" data-act="me_del" data-id="${id}">🗑 حذف</button></div></div>`)}
/* قائمة الرغبات (v2.11): مصفوفة الأهمية والاستعجال، وفحص التوقيت والعروض */
const WQ={iu:['هام ومستعجل','🔴',7],in:['هام غير مستعجل','🟢',30],nu:['غير هام مستعجل','🟡',30],nn:['غير هام وغير مستعجل','⚪',30]};
const WV={now:['✅','مناسب الآن'],wait:['⏳','انتظر'],no:['✋','غير مناسب الآن']};
const WISH_Q=[{q:'هل يحلّ محل شيء تعطّل أو لم يعد يؤدي الغرض؟',o:[{t:'نعم',i:2,u:1},{t:'جزئياً',i:1,u:0},{t:'لا',i:-1,u:-1}]},{q:'كم مرة ستستعمله؟',o:[{t:'يومياً',i:2,u:0},{t:'أسبوعياً',i:1,u:0},{t:'نادراً',i:-2,u:0}]},{q:'لو انتظرت 30 يوماً؟',o:[{t:'يضرّني التأخير',i:0,u:2},{t:'لا فرق',i:0,u:-1},{t:'قد أستغني عنه',i:-2,u:-2}]}];
function finWishes(){const F=finSet();if(!Array.isArray(F.wish))F.wish=[];return F.wish}
function wishOpen(){return finWishes().filter(w=>w.st==='open')}
function wishQuad(i,u){return (i>=2?'i':'n')+(u>=2?'u':'n')}
function wishDue(w){return !w.ck||Date.now()-(w.ck.at||0)>WQ[w.q][2]*864e5}
function wishGood(w){return w.st==='open'&&w.ck&&w.ck.verdict==='now'&&w.ck.offer}
function wishPrice(raw){const m=String(raw).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/,/g,'').match(/(\d+(?:\.\d+)?)\s*(ألف|الف|k)?/i);return m?Math.round(+m[1]*(m[2]?1000:1)):0}
function wishV(w){if(!w.ck)return `<span class="wv">لم يُفحص</span>`;const v=WV[w.ck.verdict]||WV.wait;return `<span class="wv ${w.ck.verdict}">${v[0]} ${v[1]}</span>`}
function wishRow(w){const q=WQ[w.q];return `<button type="button" class="wi" data-act="wish_ed" data-id="${w.id}"><span class="wiq">${q[1]}</span><span class="wit"><b>${esc(w.t)}${wishGood(w)?' <i class="wof">🎯 عرض</i>':''}</b><small>${w.p?'نحو '+finFmt(w.p):'بلا سعر'}${w.ck?' · فُحص '+finDay(w.ck.at):''}${w.ck&&w.ck.price?' · الآن '+finFmt(w.ck.price):''}</small></span>${wishV(w)}</button>`}
function sheetFinWish(){const L=finWishes(),O=L.filter(w=>w.st==='open'),D=L.filter(w=>w.st!=='open');
 openSheet(`<div class="hd"><h2>🛍 قائمة الرغبات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote">اكتب ما تنوي شراءه، فأسألك عن أهميته، وأحكم على توقيته من وضعك المالي، وأبحث عن العروض الحقيقية. الهام والمستعجل أراجعه أسبوعياً، وغيره شهرياً.</div>
 <div class="fnask"><div class="searchbar"><span style="font-size:18px">🛍</span><input id="wi_t" placeholder="مثال: آيفون جديد نحو 4500" autocomplete="off" enterkeyhint="done"></div><button class="tb ask" data-act="wish_add" aria-label="أضف"><span>＋</span><small>أضف</small></button></div>
 <div class="wmx">${Object.entries(WQ).map(([k,q])=>{const n=O.filter(w=>w.q===k).length;return `<div class="wq ${k}"><b>${q[1]} ${q[0]}</b><small>${n?n+' رغبة':'لا شيء'} · مراجعة ${q[2]===7?'أسبوعية':'شهرية'}</small></div>`}).join('')}</div>
 ${O.length?Object.keys(WQ).filter(k=>O.some(w=>w.q===k)).map(k=>`<div class="sec"><span>${WQ[k][1]} ${WQ[k][0]}</span></div><div class="wl">${O.filter(w=>w.q===k).map(wishRow).join('')}</div>`).join(''):`<div class="emp"><div class="emi">🛍</div><b>القائمة فارغة</b><p>أضف أول رغبة، ويمكنك أيضاً أن تكتب في صندوق السؤال بالرئيسية: «أريد شراء…».</p></div>`}
 ${S.aiOn&&O.length?`<button class="btn g w" style="margin-top:12px" data-act="wish_all">🔄 افحص المستحق الآن</button>`:''}
 ${D.length?`<details class="srcd" style="margin-top:12px"><summary>المشتراة والملغاة (${D.length})</summary><div class="wl">${D.map(w=>`<button type="button" class="wi off" data-act="wish_ed" data-id="${w.id}"><span class="wiq">${w.st==='bought'?'✓':'✕'}</span><span class="wit"><b>${esc(w.t)}</b><small>${w.st==='bought'?'اشتُريت':'أُلغيت'} ${w.done?finDay(w.done):''}</small></span></button>`).join('')}</div></details>`:''}`)}
async function wishAdd(raw){raw=String(raw||'').trim().replace(/^(أريد|اريد|أبغى|ابغى|أبي|ابي|ودّي|ودي|نفسي|بشتري|سأشتري)\s+(شراء|أشتري|اشتري|اشتري)?\s*/,'');if(raw.length<2){toast('اكتب الرغبة');return}
 const w={t:raw.replace(/\s*(بـ?|نحو|حوالي|تقريباً|تقريبا)?\s*[\d٠-٩][\d٠-٩,.]*\s*(ألف|الف|k|درهم|د\.إ)?\s*$/i,'').trim()||raw,p:wishPrice(raw),note:raw,qs:WISH_Q};FIN.wd=w;
 if(S.aiOn){openSheet(`<div class="hd"><h2>🛍 رغبة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote">⏳ أجهّز أسئلة قصيرة عن «${esc(w.t)}»…</div>`);
  try{const r=await aiJ('wishq',{text:raw});if(FIN.wd!==w)return;w.t=r.name||w.t;w.p=w.p||r.price||0;w.qs=r.q}catch(e){}}
 if(FIN.wd===w)sheetWishQs()}
function sheetWishQs(){const w=FIN.wd;if(!w)return;
 openSheet(`<div class="hd"><h2>🛍 رغبة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">الرغبة</label><input id="wd_t" class="f" value="${esc(w.t)}">
 <label class="l">السعر التقريبي</label><div class="fnamt sm"><input id="wd_p" inputmode="decimal" value="${w.p||''}" placeholder="0"><span>د.إ</span></div>
 ${w.qs.map((x,n)=>`<label class="l">${n+1}. ${esc(x.q)}</label><div class="chips">${x.o.map((o,m)=>`<button type="button" class="chip" data-act="chs" data-t="wd_q${n}" data-v="${m}">${esc(o.t)}</button>`).join('')}</div><input type="hidden" id="wd_q${n}" value="">`).join('')}
 <details class="srcd"><summary>أو اختر التصنيف بنفسك</summary><div class="chips">${Object.entries(WQ).map(([k,q])=>`<button type="button" class="chip" data-act="chs" data-t="wd_o" data-v="${k}">${q[1]} ${q[0]}</button>`).join('')}</div><input type="hidden" id="wd_o" value=""></details>
 <label class="l">ملاحظة (اختياري)</label><input id="wd_n" class="f" placeholder="رابط المنتج، أو اللون، أو المواصفات" value="">
 <button class="btn w" style="margin-top:14px" data-act="wish_save">✓ احفظ${S.aiOn?' وافحص التوقيت':''}</button>`)}
function sheetWishEd(id){const w=finWishes().find(x=>x.id===id);if(!w)return;const c=w.ck,q=WQ[w.q];
 openSheet(`<div class="hd"><h2>${q[1]} ${esc(w.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${c?`<div class="card wck ${c.verdict}"><div class="wckh">${wishV(w)}${c.offer?'<span class="wv now">🎯 عرض حقيقي</span>':c.real===false&&c.price?'':''}<small>${finDay(c.at)}${c.loc?' · حساب محلي':''}</small></div><p>${esc(c.why)}</p>${c.until?`<p><b>متى:</b> ${esc(c.until)}</p>`:''}${c.save_m?`<p><b>ادّخر لها:</b> ${finFmt(c.save_m)} شهرياً</p>`:''}${c.price?`<p><b>السعر الآن:</b> ${finFmt(c.price)}${c.usual?` <small class="muted">(المعتاد ${finFmt(c.usual)})</small>`:''}${c.store?' · '+esc(c.store):''}</p>`:''}${c.note?`<p class="muted">${esc(c.note)}</p>`:''}${c.url?`<a class="lnk" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">↗ صفحة العرض</a>`:''}</div>`:`<div class="spnote">لم تُفحص بعد.</div>`}
 <label class="l">التصنيف</label><div class="chips">${Object.entries(WQ).map(([k,x])=>`<button type="button" class="chip ${w.q===k?'on':''}" data-act="wish_q" data-id="${w.id}" data-q="${k}">${x[1]} ${x[0]}</button>`).join('')}</div>
 <div class="spnote">${w.p?'السعر الذي ذكرته: '+finFmt(w.p)+' · ':''}المراجعة ${q[2]===7?'أسبوعية':'شهرية'}${w.note&&w.note!==w.t?' · '+esc(w.note):''}</div>
 ${w.st==='open'?`<div class="row" style="gap:8px;margin-top:12px">${S.aiOn?`<button class="btn" style="flex:2" data-act="wish_chk" data-id="${w.id}">🔄 افحص الآن</button>`:''}<button class="btn g" style="flex:1" data-act="wish_st" data-id="${w.id}" data-s="bought">✓ اشتريتها</button><button class="btn g" style="flex:1" data-act="wish_st" data-id="${w.id}" data-s="drop">✕ ألغِها</button></div>`:`<button class="btn g w" style="margin-top:12px" data-act="wish_st" data-id="${w.id}" data-s="open">↩ أعدها إلى القائمة</button>`}`)}
function wishLocal(w){const S0=finSafeV(),p=+w.p||0,imp=w.q[0]==='i';const v=!p?'wait':S0.v-p>=0&&(imp||S0.v-p>=p)?'now':imp?'wait':'no';
 return {verdict:v,why:p?`المتاح حتى آخر الشهر ${finFmt(S0.v)} والسعر نحو ${finFmt(p)}.`:'أضف سعراً تقريبياً ليتضح الحكم.',until:v==='now'?'':'بعد نزول الراتب القادم',save_m:v==='now'?0:Math.ceil(p/3),at:Date.now(),loc:1}}
async function wishCheck(w,quiet){if(!S.aiOn){w.ck=wishLocal(w);prefsSave();return}
 try{const r=await aiJ('wishchk',{w:{t:w.t,p:w.p,q:WQ[w.q][0],note:w.note},ctx:finCtx(),safe:finSafeV(),debt:finDebtTot(),today:finToday()});const was=wishGood(w);w.ck={...r,at:Date.now()};prefsSave();if(!was&&wishGood(w))wishNotify(w)}catch(e){if(!quiet)toast(e.message||'تعذّر الفحص الآن');if(!w.ck){w.ck=wishLocal(w);prefsSave()}}}
function wishNotify(w){try{if(!window.Notification||Notification.permission!=='granted'||!navigator.serviceWorker)return;navigator.serviceWorker.ready.then(r=>r.showNotification('🎯 فرصة شراء',{body:`${w.t}: ${w.ck.store||'عرض'} ${w.ck.price?finFmt(w.ck.price):''}، وميزانيتك تسمح`,icon:'icon-192.png',tag:'wish-'+w.id}))}catch(e){}}
async function wishAuto(){if(!S.aiOn||FIN.wishBusy)return;const k=finToday();try{if(localStorage.getItem('wishAt')===k)return}catch(e){}
 const L=wishOpen().filter(wishDue).sort((a,b)=>(a.q==='iu'?0:1)-(b.q==='iu'?0:1)).slice(0,2);if(!L.length)return;try{localStorage.setItem('wishAt',k)}catch(e){}
 FIN.wishBusy=1;for(const w of L)await wishCheck(w,true);FIN.wishBusy=0;if(S.tab==='fin')render()}
function finActs8(){Object.assign(A,{
 fn_wish:()=>sheetFinWish(),
 wish_add:()=>{const i=$('#wi_t');wishAdd(i?i.value:'')},
 wish_save:async()=>{const w=FIN.wd;if(!w)return;let i=0,u=0;w.qs.forEach((x,n)=>{const v=$('#wd_q'+n).value;if(v!==''){const o=x.o[+v];i+=o.i;u+=o.u}});
  const ov=$('#wd_o').value,t=$('#wd_t').value.trim();if(!t){toast('اكتب الرغبة');return}
  const W={id:finUid(),t,p:+String($('#wd_p').value).replace(/,/g,'')||0,note:$('#wd_n').value.trim()||w.note,q:ov||wishQuad(i,u),st:'open',created:Date.now()};
  finWishes().unshift(W);FIN.wd=null;prefsSave();toast(WQ[W.q][1]+' صُنّفت: '+WQ[W.q][0]);sheetWishEd(W.id);
  if(S.aiOn){const b=$('[data-act=wish_chk]');if(b){b.disabled=true;b.textContent='⏳ أبحث وأحسب…'}}await wishCheck(W);sheetWishEd(W.id)},
 wish_ed:d=>sheetWishEd(d.id),
 wish_q:d=>{const w=finWishes().find(x=>x.id===d.id);if(!w)return;w.q=d.q;prefsSave();sheetWishEd(w.id)},
 wish_chk:async(d,el)=>{const w=finWishes().find(x=>x.id===d.id);if(!w)return;if(el){el.disabled=true;el.textContent='⏳ أبحث وأحسب…'}await wishCheck(w);sheetWishEd(w.id)},
 wish_st:d=>{const w=finWishes().find(x=>x.id===d.id);if(!w)return;w.st=d.s;w.done=d.s==='open'?0:Date.now();prefsSave();toast(d.s==='bought'?'✓ مبارك. سجّل المبلغ من الرئيسية':d.s==='drop'?'أُلغيت، وتبقى في «المشتراة والملغاة»':'أُعيدت إلى القائمة');sheetFinWish();if(S.tab==='fin')render()},
 wish_all:async(d,el)=>{const L=wishOpen().filter(wishDue);if(!L.length){toast('كل الرغبات فُحصت في موعدها');return}if(el){el.disabled=true;el.textContent='⏳ أفحص '+L.length+'…'}for(const w of L.slice(0,5))await wishCheck(w,true);sheetFinWish()}
})}
function finActs7(){Object.assign(A,{
 fn_mem:()=>{closeSheet();sheetFinMem()},mm_e:d=>sheetFinMem(d.e),mm_ed:d=>sheetFinMemEd(d.id),
 mm_r:(d,el)=>{$('#mm_r').value=d.r;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));$('#mm_w').hidden=!(d.r==='maid'||d.r==='drv')},
 mm_add:async()=>{const n=$('#mm_n').value.trim();if(!n){toast('اكتب الاسم');$('#mm_n').focus();return}const r=$('#mm_r').value,e=FIN.memE;const sal=parseFloat(finDigits(($('#mm_s')||{}).value||'').replace(/,/g,''))||0;
  const m={id:finUid(),n,r,ent:e};if(sal)m.sal=sal;finMems().push(m);prefsSave();
  if(sal&&(r==='maid'||r==='drv')){const day=Math.min(28,Math.max(1,parseInt(finDigits(($('#mm_d')||{}).value||'1'))||1));const d=new Date();d.setDate(day);d.setHours(9,0,0,0);if(d.getTime()<Date.now())d.setMonth(d.getMonth()+1);
   const ob={id:finUid(),title:'راتب '+n,amount:sal,cur:finSet().cur,kind:'ess',freq:'monthly',due:d.getTime(),remind:1,ent:e,cat:'عمالة منزلية',active:true,meta:{mem:m.id},created:Date.now()};if(await finPut('fin_ob',ob))FIN.ob.push(ob)}
  sheetFinMem(e);render();toast('أُضيف '+n+' ✓')},
 me_save:d=>{const m=finMem(d.id);if(!m)return;m.n=$('#me_n').value.trim()||m.n;m.r=$('#me_r').value;m.ent=$('#me_e').value;prefsSave();sheetFinMem(m.ent);render()},
 me_del:d=>{if(!confirm('حذف هذا الفرد من القائمة؟ الحركات المسجّلة تبقى.'))return;const F=finSet();F.mem=finMems().filter(m=>m.id!==d.id);prefsSave();sheetFinMem(FIN.memE);render()},
 fa_mem:(d,el)=>{if(!FIN.add)return;FIN.add.mem=d.m;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const m=finMem(d.m);if(m&&m.r==='maid'||m&&m.r==='drv'){if(FIN.add.kind==='out'&&FIN.add.cat!=='عمالة منزلية'&&confirm('هل هو راتب أو مصروف للعاملة؟ اختر «موافق» ليُسجَّل في بند «عمالة منزلية»')){FIN.add.cat='عمالة منزلية';const h=$('#sheet .hd h2');if(h)h.textContent=finCatE('عمالة منزلية')+' عمالة منزلية'}}},
 ak_mem:(d,el)=>{if(!FIN.ask)return;FIN.ask.mem=d.m;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el))}})}

subjActs();vmActs();shActs();finActs();finActs2();finActs3();finActs4();finActs5();finActs6();finActs7();finActs8();
/* ---------- تعديل المكتبات والرفوف والمجلدات بالضغطة المطولة (v2.01) ---------- */
let LED=null,LEDLP=null;
function edReturn(){if(LED){closeSheet();Object.assign(ED,LED);render()}else{sheetEd();render()}}
const ledCtx=()=>S.tab==='map'?{k:'lib',f:'',nb:''}:S.tab==='lib'&&S.fieldF&&!S.nbF&&S.fieldF!==VAULT_LIB?{k:'nb',f:S.fieldF,nb:''}:S.tab==='lib'&&S.fieldF&&S.nbF&&!S.topicF&&S.fieldF!==VAULT_LIB?{k:'tp',f:S.fieldF,nb:S.nbF}:null;
const ledOn=()=>{const c=ledCtx();return !!(LED&&c&&c.k===LED.k&&c.f===LED.f&&c.nb===LED.nb)};
function ledHTML(){Object.assign(ED,LED);const L=edList(),t={lib:'المكتبات',nb:'الرفوف',tp:'المجلدات'}[LED.k];
 return `<div class="hedbar"><div><b>تعديل ${t}</b><small>اسحب ≡ للترتيب · «تعديل» للاسم والرمز${LED.k==='lib'?' واللون':''} · ⊖ للحذف</small></div>${LED.k==='lib'?'<button class="btn g" data-act="lo_def">الافتراضي</button>':''}<button class="btn s" data-act="led_done">تم</button></div>
 <div class="edl ljig">${L.map(n=>{const c=edCount(LED.k,LED.f,LED.nb,n),pr=edProt(LED.k,LED.f,n);return `<div class="edr" data-n="${esc(n)}"><button class="edx" data-act="ed_del" data-n="${esc(n)}" ${pr?'disabled title="قسم أساسي لا يُحذف"':''} aria-label="حذف">−</button><span class="ede">${edIc(LED.k,LED.f,n)}</span><span class="edt"><b>${esc(n)}</b><small>${c?fawaidN(c):'فارغ'}</small></span><button class="edb" data-act="ed_item" data-n="${esc(n)}">تعديل</button><span class="dh" aria-label="اسحب لتغيير الترتيب">≡</span></div>`}).join('')||'<div class="empty">لا شيء هنا بعد.</div>'}</div>`}
function ledEnter(){const c=ledCtx();if(!c)return;LED=c;Object.assign(ED,c);try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}HBSWALLOW=Date.now();render();const b=$('.hedbar');if(b)b.scrollIntoView({block:'start',behavior:'smooth'})}
const LED_SEL='#app .libboxes .box,#app .card.lib>.n.lh,#app .shl .nbk,#app .boxes .box';
document.addEventListener('pointerdown',e=>{if(LED||HED||!ledCtx())return;const b=e.target.closest(LED_SEL);if(!b||b.closest('#sheet'))return;
 const x0=e.clientX,y0=e.clientY;clearTimeout(LEDLP&&LEDLP.t);LEDLP={x0,y0,t:setTimeout(()=>{LEDLP=null;ledEnter()},550)}});
document.addEventListener('pointermove',e=>{if(LEDLP&&Math.hypot(e.clientX-LEDLP.x0,e.clientY-LEDLP.y0)>9){clearTimeout(LEDLP.t);LEDLP=null}});
['pointerup','pointercancel','scroll'].forEach(ev=>document.addEventListener(ev,()=>{if(LEDLP){clearTimeout(LEDLP.t);LEDLP=null}},true));
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest(LED_SEL))e.preventDefault()});
function ledActs(){Object.assign(A,{led_open:()=>ledEnter(),led_done:()=>{LED=null;render();toast('حُفظ الترتيب ✓')}})}
ledActs();
/* ---------- بطاقة على نمط المجلد (v1.98): تقليد البطاقات + قالب المجلد + نوع البطاقة + تحقق ---------- */
const HC_KINDS=[['auto','📁 نمط المجلد'],['fw','📚 فائدة'],['bio','👤 ترجمة عَلَم'],['term','🔤 تعريف مصطلح'],['book','📖 ملخص كتاب'],['idea','💡 فكرة']];
let HC={kind:'auto',busy:false,tplOpen:false};
async function aiJ(mode,payload){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode,payload})});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||'خطأ '+r.status);return j}
function hcCtx(){const f=($('#c_field')||{}).value||'',nb=($('#c_notebook')||{}).value||'',tp=(($('#c_topic')||{}).value||'').trim();return {f,nb:nb==='__new'?'':nb,tp}}
const hcKeys=c=>[c.f+'|'+c.nb+'|'+c.tp,c.f+'|'+c.nb,c.f].filter((k,ix)=>ix===2?!!c.f:ix===1?!!c.nb:!!c.tp);
function hcTpl(c){const T=PREFS.tpls||{};for(const k of hcKeys(c))if(T[k]&&T[k].t)return {k,t:T[k].t,own:k===hcKeys(c)[0]};return null}
const hcPath=c=>[c.f,c.nb,c.tp].filter(Boolean).join(' › ');
function hcSamplesFor(c){const ok=i=>!isVault(i)&&i.degree!==GEN_DEG&&natOf(i)!=='task'&&String(i.text||'').trim().length>40;
 const tpm=i=>!c.tp||i.topic===c.tp||String(i.topic||'').startsWith(c.tp+' >');
 const lv=[['المجلد',i=>i.field===c.f&&i.notebook===c.nb&&c.tp&&tpm(i)],['الرف',i=>i.field===c.f&&i.notebook===c.nb],['المكتبة',i=>i.field===c.f]];
 for(const [scope,fn] of lv){const a=S.items.filter(i=>ok(i)&&fn(i));if(a.length>=2||scope==='المكتبة'){a.sort((x,y)=>(!!y.fav-!!x.fav)||(y.created-x.created));return {scope,n:a.length,samples:a.slice(0,5).map(i=>({title:i.title||autoTitle(i.text),text:i.text}))}}}
 return {scope:'',n:0,samples:[]}}
function hcPanel(){const el=$('#c_genp');if(!el)return;const c=hcCtx(),S2=hcSamplesFor(c),tp=hcTpl(c);
 if(c.f===VAULT_LIB||c.f===VAULT_OLD||VAULT_SH.includes(c.nb)){el.innerHTML='<div class="spnote">الرفوف الخاصة لا تُرسل إلى الذكاء الاصطناعي.</div>';return}
 el.innerHTML=`<div class="hcp-h"><b>✨ بطاقة على نمط: ${esc(hcPath(c)||'اختر المكتبة والرف أولاً')}</b><button type="button" class="ib" data-act="hc_close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" style="margin-top:6px">موضوع البطاقة</label><input id="hc_subj" class="f" placeholder="مثل: ألبرت باندورا، أو: التعلّم بالملاحظة" value="${esc(HC.subj||'')}">
 <div class="hck">${HC_KINDS.map(([k,v])=>`<button type="button" data-act="hc_kind" data-k="${k}" class="${HC.kind===k?'on':''}">${v}</button>`).join('')}</div>
 <div class="hcinfo">📑 تتعلّم من ${S2.n?`${Math.min(5,S2.n)} بطاقات من ${S2.scope} (${S2.n} فيه)`:'لا بطاقات بعد في هذا المكان، فتكتب بنمط عام'}</div>
 <div class="hctpl"><div class="row" style="justify-content:space-between;align-items:center;gap:6px"><span>🧩 قالب ${tp?(tp.own?'هذا المكان':'موروث من «'+esc(tp.k.split('|').slice(-1)[0]||tp.k)+'»'):'المكان: لا يوجد'}</span>
  <span>${S2.n>=2?`<button type="button" class="btn g" data-act="hc_tplx">${tp?'↻ أعد استخراجه':'استخرجه من البطاقات'}</button>`:''}${tp?` <button type="button" class="btn g" data-act="hc_tplv">${HC.tplOpen?'إخفاء':'عرض وتعديل'}</button>`:''}</span></div>
  ${(HC.tplOpen&&tp)||HC.tplDraft?`<textarea id="hc_tpl" class="f" style="min-height:150px;font-size:14px;line-height:1.8;margin-top:6px">${esc(HC.tplDraft||(tp&&tp.t)||'')}</textarea><div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn s" style="flex:1" data-act="hc_tpls">اعتمد قالباً لـ«${esc(c.tp||c.nb||c.f)}»</button>${tp&&tp.own?'<button type="button" class="btn g" data-act="hc_tpld">احذفه</button>':''}</div>`:''}</div>
 <label class="hcv"><input type="checkbox" id="hc_ver" ${HC.ver===false?'':'checked'}> 🔎 تحقّق من الوقائع ببحث الويب واذكر المصادر</label>
 <input id="hc_note" class="f" placeholder="توجيه إضافي (اختياري): ركّز على أثره في الإرشاد الأسري" value="${esc(HC.note||'')}">
 <button type="button" class="btn ai w" style="width:100%;margin-top:8px" data-act="hc_go" ${HC.busy?'disabled':''}>${HC.busy?'<span class="lcspin" style="width:16px;height:16px;display:inline-block;vertical-align:-3px"></span> يكتب ويتحقق…':ic('spark')+' اكتب البطاقة'}</button>
 <div id="hc_out">${HC.res?hcResHTML(HC.res):''}</div>`;hydrate(el)}
function hcResHTML(r){return `${(r.person||HC.kind==='bio')?hcImgHTML(r):''}<div class="hcres">✓ كُتبت في المحرر بدرجة «${GEN_DEG}». راجعها قبل الحفظ.${r.unsure&&r.unsure.length?`<div class="hcun"><b>⚠️ لم يتحقق منها:</b><ul>${r.unsure.map(u=>`<li>${esc(u)}</li>`).join('')}</ul></div>`:''}${r.sources&&r.sources.length?`<div class="hcsrc"><b>🔗 المصادر:</b>${r.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title||x.url)}</a>`).join('')}</div>`:r.ver?'<div class="spnote">لم يجد البحث مصدراً يُعتمد، فراجع الوقائع بنفسك.</div>':''}</div>`}
function hcImgHTML(r){const I=HC.img||{};return `<div class="hcimg"><div class="row" style="justify-content:space-between;align-items:center"><b>🖼️ صورة العَلَم</b><span class="spnote">${I.picked?'✓ أُرفقت':'اختر صورة أو تجاوز'}</span></div>
 ${I.busy?'<div class="spnote" style="margin:8px 0">يبحث في ويكيميديا كومنز…</div>':I.list?(I.list.length?`<div class="hcig">${I.list.map((x,k)=>`<button type="button" class="hcit ${I.picked===k+1?'on':''}" data-act="hc_img" data-k="${k}"><img src="${esc(x.thumb)}" alt="" loading="lazy"><small>${esc(x.lic||'')}</small></button>`).join('')}</div><div class="spnote">من ويكيميديا كومنز بتراخيص حرة. تأكد أن الصورة لصاحب الترجمة نفسه.</div>`:'<div class="spnote" style="margin:8px 0">لم أجد صورة حرة الترخيص باسمه في كومنز.</div>'):''}
 ${I.mine?`<div class="hcig">${I.mine.length?I.mine.map(a=>`<button type="button" class="hcit" data-act="hc_mine" data-id="${esc(a.id)}"><img data-sp="${esc(a.ref)}" alt=""><small>${esc(a.title||'')}</small></button>`).join(''):'<div class="spnote">لا صور محفوظة في الاستوديو بعد.</div>'}</div>`:''}
 <div class="row" style="gap:6px;margin-top:8px"><button type="button" class="btn g" style="flex:1" data-act="hc_mineo">💾 من صوري</button><button type="button" class="btn g" style="flex:1" data-act="m_img">📤 ارفع صورة</button></div></div>`}
async function hcImgSearch(r){const q=(r.en||HC.subj||'').trim();if(!q)return;HC.img={busy:true};hcPanel();
 try{const L=await srcFetch('wc',{q});HC.img={list:(L||[]).filter(x=>x.thumb&&x.lic).slice(0,6)}}catch(e){HC.img={list:[]}}hcPanel()}
async function hcAttachBlob(blob,name,credit){if(!user){toast('سجّل الدخول أولاً');return false}const ext=(blob.type.split('/')[1]||'jpg').replace('jpeg','jpg').replace('svg+xml','svg');const path=`${user.id}/${uid()}.${ext}`;
 const {error}=await sb.storage.from('media').upload(path,blob,{contentType:blob.type,upsert:false,cacheControl:'31536000'});if(error){toast('تعذّر الرفع: '+(error.message||''));return false}
 capNew.push(path);capMedia.unshift({k:'img',p:path,n:String(name||'').slice(0,80),s:blob.size});renderCapMedia();
 if(credit){const ta=$('#c_text');ta.value=String(ta.value||'').replace(/\n\n\*الصورة: [^\n]*\*$/,'')+'\n\n*الصورة: '+credit+'*'}return true}
async function hcPickImg(k){const x=((HC.img||{}).list||[])[k];if(!x)return;toast('يرفق الصورة…');
 try{const [b]=await srcFetch('img',{q:x.url||x.thumb});if(!b)throw new Error('تعذّر جلب الصورة');const bin=Uint8Array.from(atob(b.data),c=>c.charCodeAt(0));
  const ok=await hcAttachBlob(new Blob([bin],{type:b.type}),'صورة: '+(HC.subj||''),['ويكيميديا كومنز',x.author,x.lic].filter(Boolean).join(' · ')+(x.src?' — '+x.src:''));if(ok){HC.img.picked=k+1;hcPanel();toast('أُرفقت الصورة مع نسبتها ✓')}}catch(e){toast('تعذّر: '+e.message)}}
async function hcPickMine(id){const a=(ASSETS||[]).find(x=>x.id===id);if(!a)return;try{const ext=(a.ref.split('.').pop()||'jpg');const path=`${user.id}/${uid()}.${ext}`;const {error}=await sb.storage.from('media').copy(a.ref,path);if(error)throw error;
 capNew.push(path);capMedia.unshift({k:'img',p:path,n:String(a.title||'صورة').slice(0,80),s:0});renderCapMedia();if(a.lic||a.author){const ta=$('#c_text');ta.value=String(ta.value||'').replace(/\n\n\*الصورة: [^\n]*\*$/,'')+'\n\n*الصورة: '+[a.author,a.lic].filter(Boolean).join(' · ')+'*'}
 HC.img=Object.assign(HC.img||{},{mine:null,picked:-1});hcPanel();toast('أُرفقت الصورة ✓')}catch(e){toast('تعذّر: '+(e.message||e))}}
function hcSave(){const s1=$('#hc_subj'),n=$('#hc_note'),v=$('#hc_ver'),t=$('#hc_tpl');if(s1)HC.subj=s1.value;if(n)HC.note=n.value;if(v)HC.ver=v.checked;if(t)HC.tplDraft=t.value}
async function hcGo(){hcSave();const c=hcCtx();if(!c.f){toast('اختر المكتبة أولاً');return}if(c.f===VAULT_LIB||c.f===VAULT_OLD||VAULT_SH.includes(c.nb)){toast('الرفوف الخاصة لا تُرسل إلى الذكاء الاصطناعي');return}const subj=(HC.subj||'').trim();if(subj.length<2){toast('اكتب موضوع البطاقة');return}if(HC.busy)return;
 const S2=hcSamplesFor(c),tp=hcTpl(c);HC.busy=true;HC.res=null;hcPanel();
 try{const r=await aiJ('herecard',{subject:subj,kind:HC.kind,path:hcPath(c),samples:S2.samples,tpl:HC.tplDraft||(tp&&tp.t)||'',note:HC.note||'',verify:HC.ver!==false});
  let md=String(r.text||'').trim();if(r.unsure&&r.unsure.length)md+='\n\n**للتحقق قبل الاعتماد:** '+r.unsure.join('؛ ');if(r.sources&&r.sources.length)md+='\n\n**المصادر:**\n'+r.sources.map(x=>'- '+(x.title||'مصدر')+': '+x.url).join('\n');
  $('#c_text').value=md;const ti=$('#c_title');if(ti&&!ti.value.trim())ti.value=r.title||subj;
  const dg=$('#c_degree');if(dg){[...dg.options].forEach(o=>{if(o.value===GEN_DEG)o.hidden=false});dg.value=GEN_DEG;dirty.add('c_degree')}
  const tg=$('#c_tags');if(tg&&r.tags&&r.tags.length){const cur=tg.value.split(/[،,]\s*/).map(x=>x.trim()).filter(Boolean);tg.value=[...new Set(cur.concat(r.tags))].join('، ');dirty.add('c_tags')}
  capNat='fw';capNatManual=true;const nb=$('#c_natbar');if(nb)nb.innerHTML=natBtns();
  HC.res=Object.assign({ver:HC.ver!==false},r);HC.img=null;toast('كُتبت البطاقة ✓ راجعها ثم احفظ');if(r.person||HC.kind==='bio')setTimeout(()=>hcImgSearch(r),0)}
 catch(e){toast('تعذّر: '+e.message)}finally{HC.busy=false;hcPanel()}}
async function hcTplX(){hcSave();const c=hcCtx(),S2=hcSamplesFor(c);if(S2.n<2){toast('يحتاج المكان بطاقتين على الأقل');return}toast('يستخرج القالب من '+Math.min(5,S2.n)+' بطاقات…');
 try{const r=await aiJ('tplinfer',{path:hcPath(c),samples:S2.samples});HC.tplDraft=r.tpl||'';HC.tplOpen=true;hcPanel();toast('راجع القالب ثم اعتمده')}catch(e){toast('تعذّر: '+e.message)}}
function hcTplSave(){hcSave();const c=hcCtx(),k=hcKeys(c)[0],t=(HC.tplDraft||'').trim();if(!k||!t){toast('القالب فارغ');return}PREFS.tpls=Object.assign({},PREFS.tpls||{},{[k]:{t,at:Date.now()}});prefsSave();HC.tplDraft='';HC.tplOpen=false;hcPanel();toast('اعتُمد القالب لهذا المكان ✓')}
function hcInit(){const el=$('#c_genp');if(!el)return;['c_field','c_notebook','c_topic'].forEach(id=>{const x=$('#'+id);if(x)x.addEventListener('change',()=>{if(!el.hidden){hcSave();HC.tplDraft='';hcPanel()}})})}
Object.assign(A,{hc_open:()=>{const el=$('#c_genp');if(!el)return;HC={kind:'auto',busy:false,tplOpen:false};el.hidden=false;hcInit();hcPanel();const s1=$('#hc_subj');if(s1)s1.focus()},
 hc_img:d=>hcPickImg(+d.k),hc_mine:d=>hcPickMine(d.id),hc_mineo:async()=>{await assetsLoad();HC.img=Object.assign(HC.img||{},{mine:(ASSETS||[]).filter(a=>a.kind==='img').slice(0,24)});hcPanel()},
 hc_close:()=>{const el=$('#c_genp');if(el)el.hidden=true},hc_kind:d=>{hcSave();HC.kind=d.k;hcPanel()},hc_go:()=>hcGo(),hc_tplx:()=>hcTplX(),hc_tplv:()=>{hcSave();HC.tplOpen=!HC.tplOpen;if(!HC.tplOpen)HC.tplDraft='';hcPanel()},hc_tpls:()=>hcTplSave(),
 hc_tpld:()=>{const k=hcKeys(hcCtx())[0];if(!k||!confirm('حذف قالب هذا المكان؟'))return;const T=Object.assign({},PREFS.tpls||{});delete T[k];PREFS.tpls=T;prefsSave();HC.tplOpen=false;HC.tplDraft='';hcPanel()}});
function vLearn(){const sec=LN_SECS.find(x=>x[0]===S.lnSec&&x[0]!=='rev');
 if(!sec)return `${vwBar('التعلّم والتذكّر — استرجع، طبّق، راجع، قِس','nav','ln',VW_NAV,'list')}
 <div class="${navCls('ln')}">${LN_SECS.map(x=>`<button class="setrow" ${x[0]==='rev'?'data-act="tab" data-t="review"':`data-act="ln_sec" data-p="${x[0]}"`}><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`;
 const body={cards:lnCards,quiz:lnQuiz,case:lnCase,memo:lnMemo,crs:lnCrs,mast:lnMast,lsci:lnLsci,lect:vLect}[sec[0]];
 return `<div class="sthd"><button class="ib" data-act="ln_sec" data-p="">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>${body()}`}
Object.assign(A,{ln_sec:d=>{S.lnSec=d.p||'';if(d.p!=='crs')S.crs=null;render();window.scrollTo(0,0)}});
/* ---------- معمل الأدوات: ركن التأليف، أدوات PDF، الصوتيات والفيديو، ملفاتي (درايف) ---------- */
const LAB_SECS=[
 ['auth','✒️','ركن التأليف',()=>{const n=auProjects().length;return n?n+' مشروعاً في «'+AUTH_LIB+'» — الخطة والمادة والمسودات والإشراف':'مشاريع الكتب والبحوث'}],
 ['pdf','📑','أدوات PDF',()=>'دمج، استخراج، حذف، تدوير، صور ↔ PDF، علامة مائية، ترقيم، ضغط، استخراج النص'],
 ['media','🎧','الصوتيات والفيديو',()=>'قصّ، تحويل الصيغة، استخراج الصوت، ضغط، كتم، GIF، دمج، تغيير السرعة'],
 ['files','🗂️','ملفاتي',()=>'مدير ملفات على جوجل درايف: مجلدات، رفع، تنزيل، تثبيت، بحث']];
const LAB_KEYS=LAB_SECS.map(x=>x[0]);
const JS_LOADED={};
function loadJS(src){return JS_LOADED[src]=JS_LOADED[src]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete JS_LOADED[src];no(new Error('تعذّر تحميل '+src))};document.head.appendChild(s)})}
async function pdfLib(){await loadJS('/vendor/pdf-lib.min.js');return window.PDFLib}
async function pdfJs(){await loadJS('/vendor/pdf.min.js');const P=window.pdfjsLib;P.GlobalWorkerOptions.workerSrc='/vendor/pdf.worker.min.js';return P}
const fmtSize=b=>b==null?'':b<1024?b+' بايت':b<1048576?(b/1024).toFixed(0)+' ك.ب':(b/1048576).toFixed(1)+' م.ب';
const baseName=n=>String(n||'ملف').replace(/\.[^.]+$/,'');
const LAB={tool:'',files:[],out:[],text:'',busy:false,msg:'',pct:0};
function labReset(){LAB.files=[];LAB.out=[];LAB.text='';LAB.busy=false;LAB.msg='';LAB.pct=0}
function labProg(msg,pct){LAB.msg=msg;if(pct!=null)LAB.pct=pct;const el=$('#lab_prog');if(el)el.innerHTML=labProgHTML()}
const labProgHTML=()=>LAB.busy?`<div class="labp"><span>${esc(LAB.msg||'جارٍ العمل…')}</span>${LAB.pct?`<i style="width:${Math.min(100,LAB.pct)}%"></i>`:'<i class="ind"></i>'}</div>`:(LAB.msg?`<div class="labp done"><span>${esc(LAB.msg)}</span></div>`:'');
function labOutHTML(){if(!LAB.out.length&&!LAB.text)return '';
 const rows=LAB.out.map((o,k)=>`<div class="srow"><div class="stx"><b>${esc(o.name)}</b><small>${fmtSize(o.blob.size)}</small></div>
  <button class="ib" data-act="lab_dl" data-k="${k}" title="تنزيل" aria-label="تنزيل">${ic('down')}</button>
  <button class="ib" data-act="lab_drv" data-k="${k}" title="حفظ في درايف" aria-label="حفظ في درايف">${ic('cloud')}</button>
  ${/pdf$/i.test(o.name)&&S.stSec==='pdf'?`<button class="ib" data-act="lab_reuse" data-k="${k}" title="استعمله في أداة أخرى" aria-label="استعمله في أداة أخرى">${ic('spark')}</button>`:''}</div>`).join('');
 const txt=LAB.text?`<label class="l">النص المستخرج</label><textarea class="f" id="lab_txt" rows="10">${esc(LAB.text)}</textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn s" data-act="lab_tcopy">${ic('copy')} نسخ</button><button class="btn s" data-act="lab_tsave">${ic('plus')} حفظه فائدة</button></div>`:'';
 return `<div class="card"><div class="sec" style="margin:0 0 6px"><span>النتيجة</span></div>${rows}${txt}</div>`}
function labPicker(accept,multi,label){
 return `<label class="labin"><input type="file" id="lab_in" accept="${accept}" ${multi?'multiple':''} hidden><span>${ic('plus')} ${label}</span></label>
 ${LAB.files.length?`<div class="labfs">${LAB.files.map((f,k)=>`<div class="srow"><div class="stx"><b>${esc(f.name)}</b><small>${fmtSize(f.size)}</small></div>${multi&&k?`<button class="ib" data-act="lab_up" data-k="${k}" title="تقديم" aria-label="تقديم">↑</button>`:''}<button class="ib" data-act="lab_rm" data-k="${k}" title="إزالة" aria-label="إزالة">${ic('x')}</button></div>`).join('')}</div>`:''}`}
document.addEventListener('change',e=>{if(e.target.id!=='lab_in')return;const F=[...e.target.files];if(!F.length)return;const t=labToolDef();
 LAB.files=t&&t.multi?LAB.files.concat(F):[F[0]];LAB.out=[];LAB.text='';LAB.msg='';render()});

/* ---------- أدوات PDF ---------- */
const PDF_T=[
 ['merge','🧩','دمج ملفات PDF','application/pdf',1,'اختر ملفين أو أكثر، ورتّبها بزر ↑'],
 ['split','✂️','استخراج صفحات','application/pdf',0,'اكتب الصفحات المطلوبة: 1-3، 7، 10-12'],
 ['del','🗑️','حذف صفحات','application/pdf',0,'اكتب الصفحات التي تُحذف'],
 ['rot','🔄','تدوير الصفحات','application/pdf',0,'اترك الصفحات فارغة لتدوير الكل'],
 ['img2pdf','🖼️','صور إلى PDF','image/*',1,'كل صورة في صفحة A4 بترتيب الاختيار'],
 ['pdf2img','🏞️','PDF إلى صور','application/pdf',0,'صورة JPG لكل صفحة (حتى 40 صفحة)'],
 ['wm','💧','علامة مائية','application/pdf',0,'نص مائل شفاف في وسط كل صفحة'],
 ['num','🔢','ترقيم الصفحات','application/pdf',0,'رقم في أسفل كل صفحة'],
 ['cmp','🗜️','ضغط الحجم','application/pdf',0,'يحوّل الصفحات إلى صور مضغوطة؛ يناسب الملفات الممسوحة'],
 ['ocr','🔎','استخراج النص (OCR)','application/pdf,image/*',0,'يقرأ النص بالذكاء الاصطناعي، حتى 15 صفحة في المرة']];
const MED_T=[
 ['trim','✂️','قصّ مقطع','audio/*,video/*',0,'من الثانية… إلى الثانية… (مثل 1:20 إلى 3:05)'],
 ['conv','🔁','تحويل الصيغة','audio/*,video/*',0,'MP3، M4A، WAV، MP4'],
 ['aud','🎵','استخراج الصوت من فيديو','video/*',0,'ملف MP3'],
 ['vcmp','🗜️','ضغط فيديو','video/*',0,'تصغير الأبعاد وخفض الجودة لتقليل الحجم'],
 ['mute','🔇','كتم صوت الفيديو','video/*',0,'يحذف المسار الصوتي'],
 ['gif','🎞️','فيديو إلى GIF','video/*',0,'مقطع قصير متحرك'],
 ['join','🔗','دمج ملفات صوتية','audio/*',1,'يضمها في ملف MP3 واحد بالترتيب'],
 ['speed','⏩','تغيير سرعة الصوت','audio/*,video/*',0,'لمراجعة المحاضرات بسرعة أعلى']];
function labToolDef(){const L=S.stSec==='pdf'?PDF_T:S.stSec==='media'?MED_T:[];const t=L.find(x=>x[0]===LAB.tool);return t?{k:t[0],e:t[1],n:t[2],acc:t[3],multi:!!t[4],hint:t[5]}:null}
function vLabTools(list){if(LAB.tool&&!labToolDef())LAB.tool='';
 if(!LAB.tool)return `<div class="labg">${list.map(t=>`<button class="labt" data-act="lab_tool" data-k="${t[0]}"><span>${t[1]}</span><b>${t[2]}</b></button>`).join('')}</div>
  ${S.stSec==='media'?`<div class="muted" style="font-size:13px;margin-top:10px;line-height:1.8">تعمل الأدوات داخل جهازك فلا تُرفع ملفاتك إلى أي خادم. في أول استعمال يُحمَّل محرّك المعالجة (نحو 32 م.ب) مرة واحدة.</div>`:`<div class="muted" style="font-size:13px;margin-top:10px">تعمل داخل جهازك، والملفات لا تغادره إلا إذا حفظتها في درايف.</div>`}`;
 const t=labToolDef();
 return `<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:17px">${t.e} ${t.n}</b><a class="lnk" data-act="lab_tool" data-k="">كل الأدوات</a></div>
 <div class="muted" style="font-size:13px;margin:4px 0 10px">${esc(t.hint)}</div>
 ${labPicker(t.acc,t.multi,t.multi?'إضافة ملفات':'اختيار ملف')}
 ${labOpts(t.k)}
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="lab_run" ${LAB.busy?'disabled':''}>${ic('spark')} تنفيذ</button>
 <div id="lab_prog">${labProgHTML()}</div></div>${labOutHTML()}`}
function labOpts(k){const v=id=>esc((LAB.o||{})[id]||'');
 if(k==='split'||k==='del')return `<label class="l">الصفحات</label><input class="f" id="lo_rng" placeholder="1-3، 7" value="${v('rng')}" inputmode="numeric">`;
 if(k==='rot')return `<div class="two"><div><label class="l">الاتجاه</label><select class="f" id="lo_ang"><option value="90">90° مع عقارب الساعة</option><option value="180">180°</option><option value="270">90° عكس عقارب الساعة</option></select></div><div><label class="l">الصفحات</label><input class="f" id="lo_rng" placeholder="الكل"></div></div>`;
 if(k==='wm')return `<label class="l">نص العلامة</label><input class="f" id="lo_wm" value="${v('wm')||'يحيى الحربي'}">`;
 if(k==='num')return `<div class="two"><div><label class="l">الشكل</label><select class="f" id="lo_nf"><option value="n">1</option><option value="nt">1 / 20</option><option value="d">— 1 —</option></select></div><div><label class="l">ابدأ من الصفحة</label><input class="f" id="lo_ns" value="1" inputmode="numeric"></div></div>`;
 if(k==='cmp')return `<label class="l">الجودة</label><select class="f" id="lo_q"><option value="m">متوازنة</option><option value="l">حجم أصغر</option><option value="h">جودة أعلى</option></select>`;
 if(k==='ocr')return `<label class="l">الصفحات (لملف PDF)</label><input class="f" id="lo_rng" placeholder="1-5 (الافتراضي أول 15 صفحة)">`;
 if(k==='trim')return `<div class="two"><div><label class="l">من</label><input class="f" id="lo_s" placeholder="0:00" value="${v('s')}"></div><div><label class="l">إلى</label><input class="f" id="lo_e" placeholder="1:30" value="${v('e')}"></div></div>`;
 if(k==='conv')return `<label class="l">الصيغة الجديدة</label><select class="f" id="lo_fmt"><option value="mp3">MP3 (صوت)</option><option value="m4a">M4A (صوت)</option><option value="wav">WAV (صوت بلا ضغط)</option><option value="mp4">MP4 (فيديو)</option></select>`;
 if(k==='vcmp')return `<label class="l">الأبعاد</label><select class="f" id="lo_h"><option value="720">720p</option><option value="480">480p (أصغر)</option><option value="1080">1080p</option></select>`;
 if(k==='gif')return `<div class="two"><div><label class="l">من الثانية</label><input class="f" id="lo_s" placeholder="0:00"></div><div><label class="l">المدة (ثوانٍ)</label><input class="f" id="lo_d" value="5" inputmode="numeric"></div></div>`;
 if(k==='speed')return `<label class="l">السرعة</label><select class="f" id="lo_sp"><option value="1.25">1.25×</option><option value="1.5" selected>1.5×</option><option value="1.75">1.75×</option><option value="2">2×</option><option value="0.75">0.75× (أبطأ)</option></select>`;
 return ''}
const ov=id=>{const el=$('#'+id);return el?el.value.trim():''};
function parseRange(s,n){s=String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[،؛]/g,',').replace(/\s+/g,'');if(!s)return [...Array(n).keys()];
 const out=new Set();s.split(',').filter(Boolean).forEach(p=>{const m=p.match(/^(\d+)(?:[-–](\d+))?$/);if(!m)return;let a=+m[1],b=m[2]?+m[2]:a;if(a>b)[a,b]=[b,a];for(let k=a;k<=b&&k<=n;k++)if(k>=1)out.add(k-1)});return [...out].sort((a,b)=>a-b)}
async function pdfRender(file,pages,scale,q,each){const P=await pdfJs();const doc=await P.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;const n=doc.numPages;const idx=pages?pages(n):[...Array(n).keys()];const res=[];
 for(let j=0;j<idx.length;j++){const pg=await doc.getPage(idx[j]+1);const vp=pg.getViewport({scale});const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:x,viewport:vp}).promise;const b1=pg.getViewport({scale:1});res.push({blob:await new Promise(r=>c.toBlob(r,'image/jpeg',q)),w:b1.width,h:b1.height,p:idx[j]+1,url:each?c.toDataURL('image/jpeg',q):null});c.width=c.height=0;labProg('صفحة '+(j+1)+' من '+idx.length,(j+1)/idx.length*100)}
 return {res,n}}
function imgToJpeg(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const k=Math.min(1,2400/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>ok({blob:b,w:c.width,h:c.height}),'image/jpeg',.88)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('تعذّر فتح الصورة '+file.name))};im.src=u})}
function textPng(t,px){const c=document.createElement('canvas'),x=c.getContext('2d');const f=`700 ${px}px 'Noto Naskh Arabic','Traditional Arabic','Amiri',serif`;x.font=f;const w=Math.ceil(x.measureText(t).width)+20;c.width=w;c.height=Math.ceil(px*1.6);x.font=f;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(t,w/2,c.height/2);return new Promise(r=>c.toBlob(b=>b.arrayBuffer().then(a=>r({a:new Uint8Array(a),w,h:c.height})),'image/png'))}
async function pdfRun(k){const PL=await pdfLib();const {PDFDocument,degrees,StandardFonts,rgb}=PL;const F=LAB.files;const nm=baseName(F[0].name);
 const load=async f=>PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});const out=async(doc,name)=>{const b=await doc.save();LAB.out=[{name,blob:new Blob([b],{type:'application/pdf'})}]};
 if(k==='merge'){if(F.length<2)throw new Error('اختر ملفين على الأقل');const d=await PDFDocument.create();for(let j=0;j<F.length;j++){labProg('يدمج '+F[j].name,(j+1)/F.length*100);const s=await load(F[j]);(await d.copyPages(s,s.getPageIndices())).forEach(p=>d.addPage(p))}return out(d,nm+' - مدمج.pdf')}
 if(k==='split'||k==='del'){const s=await load(F[0]);const n=s.getPageCount();const r=parseRange(ov('lo_rng'),n);if(!ov('lo_rng'))throw new Error('اكتب أرقام الصفحات');const keep=k==='split'?r:[...Array(n).keys()].filter(i=>!r.includes(i));if(!keep.length)throw new Error('لن تبقى أي صفحة');const d=await PDFDocument.create();(await d.copyPages(s,keep)).forEach(p=>d.addPage(p));return out(d,nm+(k==='split'?' - صفحات مختارة.pdf':' - بعد الحذف.pdf'))}
 if(k==='rot'){const d=await load(F[0]);const P=d.getPages();const a=+ov('lo_ang')||90;parseRange(ov('lo_rng'),P.length).forEach(i=>{const p=P[i];p.setRotation(degrees(((p.getRotation().angle||0)+a)%360))});return out(d,nm+' - مدوّر.pdf')}
 if(k==='img2pdf'){const d=await PDFDocument.create();for(let j=0;j<F.length;j++){labProg('صورة '+(j+1)+' من '+F.length,(j+1)/F.length*100);const im=await imgToJpeg(F[j]);const e=await d.embedJpg(new Uint8Array(await im.blob.arrayBuffer()));const W=595,H=842,m=24;const s=Math.min((W-2*m)/im.w,(H-2*m)/im.h);const w=im.w*s,h=im.h*s;d.addPage([W,H]).drawImage(e,{x:(W-w)/2,y:(H-h)/2,width:w,height:h})}return out(d,nm+' - صور.pdf')}
 if(k==='pdf2img'){const {res}=await pdfRender(F[0],n=>[...Array(Math.min(n,40)).keys()],2,.9);LAB.out=res.map(r=>({name:nm+' - صفحة '+r.p+'.jpg',blob:r.blob}));return}
 if(k==='wm'){const t=ov('lo_wm');if(!t)throw new Error('اكتب نص العلامة');LAB.o=Object.assign(LAB.o||{},{wm:t});const d=await load(F[0]);const im=await textPng(t,120);const e=await d.embedPng(im.a);
  d.getPages().forEach(p=>{const {width:W,height:H}=p.getSize();const s=Math.min(W*.8/im.w,1);const w=im.w*s,h=im.h*s;const ang=Math.atan2(H,W);p.drawImage(e,{x:W/2-(w/2)*Math.cos(ang)+(h/2)*Math.sin(ang),y:H/2-(w/2)*Math.sin(ang)-(h/2)*Math.cos(ang),width:w,height:h,rotate:degrees(ang*180/Math.PI),opacity:.13})});return out(d,nm+' - بعلامة مائية.pdf')}
 if(k==='num'){const d=await load(F[0]);const f=await d.embedFont(StandardFonts.Helvetica);const P=d.getPages();const st=Math.max(1,+ov('lo_ns')||1),fm=ov('lo_nf')||'n';P.forEach((p,i)=>{if(i+1<st)return;const n=i+1-st+1,tot=P.length-st+1;const t=fm==='nt'?n+' / '+tot:fm==='d'?'- '+n+' -':String(n);const {width:W}=p.getSize();const w=f.widthOfTextAtSize(t,11);p.drawText(t,{x:(W-w)/2,y:22,size:11,font:f,color:rgb(.25,.25,.3)})});return out(d,nm+' - مرقّم.pdf')}
 if(k==='cmp'){const q={l:[1.1,.5],m:[1.5,.62],h:[2,.75]}[ov('lo_q')||'m'];const {res}=await pdfRender(F[0],null,q[0],q[1]);const d=await PDFDocument.create();for(const r of res){const e=await d.embedJpg(new Uint8Array(await r.blob.arrayBuffer()));d.addPage([r.w,r.h]).drawImage(e,{x:0,y:0,width:r.w,height:r.h})}await out(d,nm+' - مضغوط.pdf');
  const a=F[0].size,b=LAB.out[0].blob.size;LAB.doneMsg=b<a?`صغُر الملف من ${fmtSize(a)} إلى ${fmtSize(b)}`:`لم يصغر الملف (${fmtSize(a)} ← ${fmtSize(b)})؛ الملف الأصلي مضغوط أصلاً، فاحتفظ به`;return}
 if(k==='ocr'){if(!S.aiOn)throw new Error('استخراج النص يحتاج تفعيل الذكاء الاصطناعي');let imgs=[];
  if(/pdf/i.test(F[0].type)||/\.pdf$/i.test(F[0].name)){const {res}=await pdfRender(F[0],n=>parseRange(ov('lo_rng'),n).slice(0,15),2,.85,true);imgs=res.map(r=>({u:r.url,p:r.p}))}
  else{const im=await imgToJpeg(F[0]);imgs=[{u:await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(im.blob)}),p:0}]}
  const parts=[];for(let j=0;j<imgs.length;j++){labProg('يقرأ '+(imgs[j].p?'الصفحة '+imgs[j].p:'الصورة')+' ('+(j+1)+' من '+imgs.length+')',(j+1)/imgs.length*100);
   try{const o=parseJSON(await ai('ocr',{img:imgs[j].u,how:'full',mt:'image/jpeg'}))||{};parts.push((imgs.length>1?'— صفحة '+imgs[j].p+' —\n':'')+String(o.text||'').trim())}catch(e){parts.push('— صفحة '+imgs[j].p+': تعذّرت القراءة —')}}
  LAB.text=parts.join('\n\n');LAB.ocrName=nm;return}}

/* ---------- الصوتيات والفيديو (ffmpeg.wasm داخل الجهاز) ---------- */
const FF={ff:null,loading:null};
async function blobURL(u,type,label){const r=await fetch(u);if(!r.ok)throw new Error('تعذّر تحميل المحرّك');const tot=+r.headers.get('content-length')||0;
 if(!r.body||!tot)return URL.createObjectURL(new Blob([await r.arrayBuffer()],{type}));const rd=r.body.getReader();const ch=[];let got=0;
 for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;labProg(label+' '+fmtSize(got)+' من '+fmtSize(tot),got/tot*100)}return URL.createObjectURL(new Blob(ch,{type}))}
async function ffGet(){if(FF.ff)return FF.ff;if(FF.loading)return FF.loading;
 FF.loading=(async()=>{await loadJS('/vendor/ffmpeg/ffmpeg.js');const base='https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd';
  const coreURL=await blobURL(base+'/ffmpeg-core.js','text/javascript','يحمّل المحرّك');const wasmURL=await blobURL(base+'/ffmpeg-core.wasm','application/wasm','يحمّل المحرّك (مرة واحدة)');
  const ff=new FFmpegWASM.FFmpeg();ff.on('progress',({progress})=>{if(LAB.busy&&progress>0&&progress<=1)labProg('يعالج… '+Math.round(progress*100)+'%',progress*100)});
  await ff.load({coreURL,wasmURL});FF.ff=ff;return ff})();
 try{return await FF.loading}catch(e){FF.loading=null;throw e}}
const tsec=s=>{s=String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();if(!s)return 0;const p=s.split(':').map(Number);if(p.some(isNaN))return NaN;return p.reduce((a,b)=>a*60+b,0)};
const extOf=n=>(String(n).match(/\.([a-z0-9]+)$/i)||[,''])[1].toLowerCase()||'bin';
async function medRun(k){const F=LAB.files;const ff=await ffGet();const nm=baseName(F[0].name);const ins=[];
 for(let j=0;j<F.length;j++){const n='in'+j+'.'+extOf(F[j].name);await ff.writeFile(n,new Uint8Array(await F[j].arrayBuffer()));ins.push(n)}
 const isV=/^video/.test(F[0].type)||/\.(mp4|mov|m4v|webm|mkv|avi)$/i.test(F[0].name);let args,out,label,mime;
 if(k==='trim'){const a=tsec(ov('lo_s')),b=tsec(ov('lo_e'));if(isNaN(a)||isNaN(b)||!b||b<=a)throw new Error('اكتب وقت البداية والنهاية بصيغة دقيقة:ثانية');LAB.o={s:ov('lo_s'),e:ov('lo_e')};out='out.'+extOf(F[0].name);args=['-ss',String(a),'-i',ins[0],'-t',String(b-a),'-c','copy',out];label=nm+' - مقصوص.'+extOf(F[0].name)}
 if(k==='conv'){const f=ov('lo_fmt')||'mp3';out='out.'+f;args=f==='mp3'?['-i',ins[0],'-vn','-c:a','libmp3lame','-q:a','4',out]:f==='m4a'?['-i',ins[0],'-vn','-c:a','aac','-b:a','128k',out]:f==='wav'?['-i',ins[0],'-vn',out]:['-i',ins[0],'-c:v','libx264','-preset','veryfast','-crf','26','-c:a','aac','-b:a','128k','-movflags','+faststart',out];label=nm+'.'+f}
 if(k==='aud'){out='out.mp3';args=['-i',ins[0],'-vn','-c:a','libmp3lame','-q:a','4',out];label=nm+' - صوت.mp3'}
 if(k==='vcmp'){const h=ov('lo_h')||'720';out='out.mp4';args=['-i',ins[0],'-vf','scale=-2:\'min('+h+',ih)\'','-c:v','libx264','-preset','veryfast','-crf','28','-c:a','aac','-b:a','96k','-movflags','+faststart',out];label=nm+' - مضغوط.mp4'}
 if(k==='mute'){out='out.'+extOf(F[0].name);args=['-i',ins[0],'-an','-c:v','copy',out];label=nm+' - بلا صوت.'+extOf(F[0].name)}
 if(k==='gif'){const a=tsec(ov('lo_s'))||0,d=Math.min(30,Math.max(1,+ov('lo_d')||5));out='out.gif';args=['-ss',String(a),'-t',String(d),'-i',ins[0],'-vf','fps=10,scale=480:-1:flags=lanczos',out];label=nm+'.gif'}
 if(k==='join'){if(ins.length<2)throw new Error('اختر ملفين على الأقل');out='out.mp3';args=ins.flatMap(n=>['-i',n]).concat(['-filter_complex',ins.map((_,j)=>'['+j+':a]').join('')+'concat=n='+ins.length+':v=0:a=1[a]','-map','[a]','-c:a','libmp3lame','-q:a','4',out]);label=nm+' - مدمج.mp3'}
 if(k==='speed'){const sp=+(ov('lo_sp')||1.5);out=isV?'out.mp4':'out.mp3';args=isV?['-i',ins[0],'-filter_complex','[0:v]setpts='+(1/sp).toFixed(4)+'*PTS[v];[0:a]atempo='+sp+'[a]','-map','[v]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','26','-c:a','aac',out]:['-i',ins[0],'-vn','-filter:a','atempo='+sp,'-c:a','libmp3lame','-q:a','4',out];label=nm+' - '+sp+'x.'+(isV?'mp4':'mp3')}
 mime={mp3:'audio/mpeg',m4a:'audio/mp4',wav:'audio/wav',mp4:'video/mp4',gif:'image/gif',mov:'video/quicktime',webm:'video/webm'}[extOf(out)]||'application/octet-stream';
 labProg('يعالج…',1);const rc=await ff.exec(args);let data=null;try{data=await ff.readFile(out)}catch(e){}
 for(const n of ins.concat([out]))try{await ff.deleteFile(n)}catch(e){}
 if(!data||!data.length)throw new Error(rc?'تعذّرت المعالجة؛ قد تكون الصيغة غير مدعومة':'لم يُنتج ملف');LAB.out=[{name:label,blob:new Blob([data.buffer],{type:mime})}]}

/* ---------- ملفاتي على درايف ---------- */
const FS={root:null,path:[],list:null,err:'',q:'',busy:false};
const FS_SUBS=['PDF','صوتيات','فيديو','صور','مستندات','التأليف'];
const DF='https://www.googleapis.com/drive/v3/files';
function dReady(){return DRV.tok&&Date.now()<DRV.exp}
function dAuth(){return new Promise(async(ok,no)=>{if(dReady())return ok(true);if(!CFG.GOOGLE_CLIENT_ID)return no(new Error('لم يُضبط معرّف Google'));await driveLoad();
 const c=google.accounts.oauth2.initTokenClient({client_id:CFG.GOOGLE_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.file',callback:r=>{if(r.error)return no(new Error('لم يكتمل الربط بدرايف'));DRV.tok=r.access_token;DRV.exp=Date.now()+(r.expires_in-60)*1000;localStorage.setItem('drive_ok','1');ok(true)}});
 c.requestAccessToken({prompt:localStorage.getItem('drive_ok')?'':'consent'})})}
async function dj(url,opt){const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({},dh(),(opt||{}).headers||{})}));if(r.status===401){DRV.tok=null;throw new Error('انتهت جلسة درايف؛ اضغط «ربط درايف»')}if(!r.ok)throw new Error('درايف '+r.status);return r.status===204?{}:r.json()}
async function dMkdir(name,parent){const ex=await dFind(`name='${name.replace(/'/g,"\\'")}' and '${parent}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`);if(ex.length)return ex[0].id;
 return (await dj(DF,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,mimeType:'application/vnd.google-apps.folder',parents:[parent]})})).id}
async function fsRoot(){if(FS.root)return FS.root;let id=localStorage.getItem('fs_root');
 if(id){try{const j=await dj(DF+'/'+id+'?fields=id,trashed');if(!j.trashed){FS.root=id;return id}}catch(e){}}
 const top=await dFolder();id=await dMkdir('ملفاتي',top);for(const s of FS_SUBS)await dMkdir(s,id);localStorage.setItem('fs_root',id);FS.root=id;return id}
const fsCur=()=>FS.path.length?FS.path[FS.path.length-1].id:FS.root;
async function fsLoad(){FS.busy=true;FS.err='';try{await fsRoot();const q=FS.q?`name contains '${FS.q.replace(/'/g,"\\'")}' and trashed=false`:`'${fsCur()}' in parents and trashed=false`;
 const j=await dj(DF+'?pageSize=300&orderBy='+encodeURIComponent('folder,starred desc,modifiedTime desc')+'&fields='+encodeURIComponent('files(id,name,mimeType,size,modifiedTime,starred,webViewLink)')+'&q='+encodeURIComponent(q));FS.list=j.files||[]}
 catch(e){FS.err=e.message;FS.list=null}FS.busy=false;if(S.stSec==='files')render()}
const isDir=f=>f.mimeType==='application/vnd.google-apps.folder';
const fIcon=f=>isDir(f)?'📁':/pdf/.test(f.mimeType)?'📕':/^audio/.test(f.mimeType)?'🎧':/^video/.test(f.mimeType)?'🎬':/^image/.test(f.mimeType)?'🖼️':/document|word/.test(f.mimeType)?'📄':/sheet|excel/.test(f.mimeType)?'📊':'📎';
function vFiles(){
 if(!dReady())return `<div class="card"><div style="font-size:15px;line-height:1.9">ملفاتك تُحفظ في درايف داخل مجلد «معين المعرفة ← ملفاتي»، مرتبة في مجلدات: ${FS_SUBS.join('، ')}.</div>
  <div class="muted" style="font-size:13px;margin-top:6px">يرى التطبيق ما يرفعه هو فقط في درايف، لا بقية ملفاتك.</div><button class="btn ai w" style="width:100%;margin-top:12px" data-act="fs_conn">${ic('cloud')} ربط درايف</button></div>`;
 if(FS.list===null&&!FS.err&&!FS.busy){FS.busy=true;setTimeout(fsLoad,0)}
 const crumbs=`<div class="fscr"><a data-act="fs_go" data-k="-1">ملفاتي</a>${FS.path.map((p,k)=>` ‹ <a data-act="fs_go" data-k="${k}">${esc(p.name)}</a>`).join('')}</div>`;
 const bar=`<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px"><input class="f" id="fs_q" placeholder="ابحث في ملفاتك" value="${esc(FS.q)}" style="flex:1;min-width:150px"><button class="btn s" data-act="fs_find">بحث</button></div>
  <div class="row" style="gap:8px;flex-wrap:wrap"><label class="btn s labin2"><input type="file" id="fs_in" multiple hidden>${ic('plus')} رفع ملفات</label><button class="btn g" data-act="fs_mk">📁 مجلد جديد</button><button class="btn g" data-act="fs_ref">تحديث</button></div>`;
 const L=FS.list||[];const rows=L.map(f=>`<div class="srow fsr"><div class="stx" data-act="${isDir(f)?'fs_open':'fs_dl'}" data-id="${f.id}" data-n="${esc(f.name)}"><b>${f.starred?'📌 ':''}${fIcon(f)} ${esc(f.name)}</b><small>${isDir(f)?'مجلد':fmtSize(+f.size)} · ${new Date(f.modifiedTime).toLocaleDateString('ar',{day:'numeric',month:'short',year:'numeric'})}</small></div>
  <button class="ib" data-act="fs_more" data-id="${f.id}" aria-label="خيارات">⋯</button></div>`).join('');
 return `<div class="card">${bar}</div>${crumbs}<div id="fs_prog"></div><div class="card" style="padding:6px 14px">${FS.busy?'<div class="muted" style="padding:12px 0">يحمّل…</div>':FS.err?`<div style="color:#EF4444;padding:10px 0">${esc(FS.err)}</div>`:rows||'<div class="muted" style="padding:12px 0">لا ملفات هنا بعد.</div>'}</div>`}
async function dUpload(blob,name,parent,onp){const s=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name',{method:'POST',headers:{...dh(),'content-type':'application/json; charset=UTF-8','X-Upload-Content-Type':blob.type||'application/octet-stream'},body:JSON.stringify({name,parents:[parent]})});
 if(!s.ok)throw new Error('درايف '+s.status);const loc=s.headers.get('location');
 return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('PUT',loc);x.upload.onprogress=e=>{if(e.lengthComputable&&onp)onp(e.loaded/e.total)};x.onload=()=>x.status<300?ok(JSON.parse(x.responseText||'{}')):no(new Error('رفع '+x.status));x.onerror=()=>no(new Error('انقطع الرفع'));x.send(blob)})}
const subFor=(name,type)=>/pdf/i.test(type)||/\.pdf$/i.test(name)?'PDF':/^audio/.test(type)?'صوتيات':/^video/.test(type)?'فيديو':/^image/.test(type)?'صور':'مستندات';
async function toDrive(blob,name,sub){await dAuth();const root=await fsRoot();const p=await dMkdir(sub||subFor(name,blob.type),root);return dUpload(blob,name,p,f=>{const el=$('#lab_prog')||$('#fs_prog');if(el)el.innerHTML=`<div class="labp"><span>يرفع إلى درايف ${Math.round(f*100)}%</span><i style="width:${f*100}%"></i></div>`})}
document.addEventListener('change',async e=>{if(e.target.id!=='fs_in')return;const F=[...e.target.files];if(!F.length)return;const p=fsCur();
 for(let j=0;j<F.length;j++){try{await dUpload(F[j],F[j].name,p,f=>{const el=$('#fs_prog');if(el)el.innerHTML=`<div class="labp"><span>يرفع ${esc(F[j].name)} (${j+1}/${F.length}) ${Math.round(f*100)}%</span><i style="width:${f*100}%"></i></div>`})}catch(er){toast('تعذّر رفع '+F[j].name+': '+er.message)}}
 toast('رُفعت الملفات ✓');fsLoad()});
async function fsBlob(id){const r=await fetch(DF+'/'+id+'?alt=media',{headers:dh()});if(!r.ok)throw new Error('تنزيل '+r.status);return r.blob()}
function fsMore(id){const f=(FS.list||[]).find(x=>x.id===id);if(!f)return;const tool=/pdf/.test(f.mimeType)?'pdf':/^(audio|video)/.test(f.mimeType)?'media':'';
 openSheet(`<div class="hd"><h2>${fIcon(f)} ${esc(f.name)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="setlist">${isDir(f)?`<button class="setrow" data-act="fs_open" data-id="${f.id}" data-n="${esc(f.name)}"><span class="sei">📂</span><span class="set"><b>فتح المجلد</b></span></button>`:`<button class="setrow" data-act="fs_dl" data-id="${f.id}" data-n="${esc(f.name)}"><span class="sei">⬇️</span><span class="set"><b>تنزيل</b></span></button>`}
 ${tool?`<button class="setrow" data-act="fs_tool" data-id="${f.id}" data-t="${tool}"><span class="sei">🛠️</span><span class="set"><b>فتحه في ${tool==='pdf'?'أدوات PDF':'أدوات الصوتيات والفيديو'}</b></span></button>`:''}
 ${f.webViewLink?`<a class="setrow" href="${esc(f.webViewLink)}" target="_blank" rel="noopener"><span class="sei">↗</span><span class="set"><b>فتحه في درايف</b></span></a>`:''}
 <button class="setrow" data-act="fs_star" data-id="${f.id}"><span class="sei">📌</span><span class="set"><b>${f.starred?'إلغاء التثبيت':'تثبيت في الأعلى'}</b></span></button>
 <button class="setrow" data-act="fs_ren" data-id="${f.id}"><span class="sei">✏️</span><span class="set"><b>إعادة التسمية</b></span></button>
 <button class="setrow" data-act="fs_trash" data-id="${f.id}"><span class="sei">🗑️</span><span class="set"><b>نقل إلى سلة درايف</b><small>يمكن استرجاعه من درايف خلال 30 يوماً</small></span></button></div>`)}

/* ---------- ركن التأليف ---------- */
const AU_ST=['فكرة','خطة','جمع المادة','مسودة','تحرير','مراجعة','جاهز'];
const AU_SUB={eval:'الفكرة والتقييم',plan:'الخطة والفهرس',gaps:'المادة والفجوات',draft:'المسودات',review:'ملاحظات الإشراف'};
const AU={k:'',busy:'',out:'',ch:0};
const auKey=(sh,p)=>sh+'|'+p;
function auProjects(){const out=[];const seen=new Set();const sh=(SHELVES.find(d=>d.n===AUTH_LIB)||{nb:[]}).nb;
 sh.forEach(s=>{(PREFS.subs&&PREFS.subs[AUTH_LIB+'|'+s]||[]).forEach(p=>{const k=auKey(s,p);if(!seen.has(k)){seen.add(k);out.push({sh:s,p,k})}})});
 S.items.forEach(i=>{if(i.field!==AUTH_LIB||!i.topic)return;const p=i.topic.split('>')[0].trim();const k=auKey(i.notebook,p);if(p&&!seen.has(k)){seen.add(k);out.push({sh:i.notebook,p,k})}});return out}
const auItems=pr=>S.items.filter(i=>i.field===AUTH_LIB&&i.notebook===pr.sh&&(i.topic||'').split('>')[0].trim()===pr.p);
function auSt(k){PREFS.authp=PREFS.authp||{};return PREFS.authp[k]=PREFS.authp[k]||{stage:0,plan:null,mat:[]}}
/* الطيّ والفتح للأقسام — يُتذكّر لكل قسم */
let FOLD=null;function foldGet(){if(!FOLD){try{FOLD=JSON.parse(localStorage.getItem('fold')||'{}')}catch(e){FOLD={}}}return FOLD}
function foldOpen(k,def){const F=foldGet();return k in F?!!F[k]:def}
function foldSet(k,v){const F=foldGet();F[k]=v;try{localStorage.setItem('fold',JSON.stringify(F))}catch(e){}}
function fold(k,head,cnt,body,def,ex){const o=foldOpen(k,def!==false);return `<div class="fold ${o?'open':''}" data-fk="${esc(k)}"><div class="sec foldh"><button type="button" class="foldt" data-act="fold" data-k="${esc(k)}" aria-expanded="${o}"><span class="foldi">${ic('chev')}</span><span>${head}</span>${cnt!=null&&cnt!==''?`<small class="foldc">${cnt}</small>`:''}</button>${ex||''}</div><div class="foldb"><div class="foldin">${body}</div></div></div>`}
function foldBar(pfx){return `<div class="foldbar"><a class="lnk" data-act="fold_all" data-p="${esc(pfx)}" data-v="1">فتح الكل</a><span>·</span><a class="lnk" data-act="fold_all" data-p="${esc(pfx)}" data-v="0">طيّ الكل</a></div>`}
Object.assign(A,{fold:(d,el)=>{const w=el.closest('.fold');const o=!w.classList.contains('open');w.classList.toggle('open',o);el.setAttribute('aria-expanded',o);foldSet(d.k,o)},
 fold_all:d=>{const v=d.v==='1';document.querySelectorAll('.fold').forEach(w=>{const k=w.dataset.fk||'';if(!k.startsWith(d.p))return;w.classList.toggle('open',v);const b=w.querySelector('.foldt');if(b)b.setAttribute('aria-expanded',v);foldSet(k,v)})}});
function vAuth(){
 const P=auProjects();if(!P.length)return `<div class="card muted">لا مشاريع بعد في «${AUTH_LIB}». أضف مجلداً فرعياً لمشروع داخل أحد رفوفها.</div>`;
 if(!AU.k){const by={};P.forEach(p=>(by[p.sh]=by[p.sh]||[]).push(p));
  const E=Object.entries(by),av=vwGet('box','au','list');return `<div class="vwbar2">${E.length>1?foldBar('au:'):'<span></span>'}${vwSeg('box',av,{list:['☰','قائمة'],grid:['▦','مربعات']},'au')}</div>`+E.map(([sh,L])=>fold('au:'+sh,`${shelfIc(AUTH_LIB,sh)} ${esc(sh)}`,L.length,av==='grid'?`<div class="boxes grid">${L.map(p=>{const st=auSt(p.k),n=auItems(p).length;return `<button class="box" data-act="au_open" data-k="${esc(p.k)}"><span class="bxe">✒️</span><span class="bxt"><b>${esc(p.p)}</b><small>${AU_ST[st.stage]} · ${n} ${n===1?'ملاحظة':'ملاحظات'}</small></span></button>`}).join('')}</div>`:`<div class="card" style="padding:4px 14px">${L.map(p=>{const st=auSt(p.k);const n=auItems(p).length;
   return `<div class="srow"><div class="stx" data-act="au_open" data-k="${esc(p.k)}"><b>${esc(p.p)}</b><small>${AU_ST[st.stage]} · ${n} ${n===1?'ملاحظة':'ملاحظات'}${st.mat&&st.mat.length?' · مادة: '+st.mat.length:''}</small></div><span class="auchip s${st.stage}">${AU_ST[st.stage]}</span></div>`}).join('')}</div>`)).join('')}
 const pr=P.find(x=>x.k===AU.k);if(!pr){AU.k='';return vAuth()}const st=auSt(pr.k);const its=auItems(pr);
 const groups={};its.forEach(i=>{const s=(i.topic||'').split('>').slice(1).map(x=>x.trim()).join(' › ')||'الفكرة الأصلية';(groups[s]=groups[s]||[]).push(i)});
 const plan=st.plan;const chs=plan&&plan.chapters||[];
 const tools=[['eval','💡','تقييم الفكرة','الجوهر، الجمهور، الأصالة، المخاطر، الحكم'],['plan','🗺️','الخطة والفهرس','إشكالية وأهداف ومنهج، وأبواب وفصول ومباحث'],['mat','📚','جمع المادة من مكتبتك','بحث بالمعنى في كل فوائدك'],['gaps','🧭','تقرير الفجوات','ما غطّته مادتك وما ينقصها لكل فصل'],['draft','✍️','مسودة فصل','من مادتك فقط، بحواشٍ من مراجعها'],['review','🎓','مراجعة المشرف','نقد علمي ومنهجي ولغوي بأولويات'],['word','📄','تصدير Word','الخطة والمسودات في ملف واحد'],['pack','📦','حزمة لمهارات Claude','الخطة والمادة بتوثيقها لمشروعك في Claude']];
 return `<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:18px">${esc(pr.p)}</b><a class="lnk" data-act="au_open" data-k="">كل المشاريع</a></div>
 <div class="muted" style="font-size:13px;margin:2px 0 10px">${esc(AUTH_LIB)} › ${esc(pr.sh)}</div>
 <div class="austeps">${AU_ST.map((s,j)=>`<button class="${j<=st.stage?'on':''} ${j===st.stage?'cur':''}" data-act="au_stage" data-j="${j}">${s}</button>`).join('')}</div></div>
 ${plan?`<div class="card"><div class="sec" style="margin:0 0 6px"><span>🗺️ ${esc(plan.title||'الخطة')}</span></div>${plan.problem?`<div style="font-size:14px;line-height:1.9;margin-bottom:6px"><b>الإشكالية:</b> ${esc(plan.problem)}</div>`:''}
  ${chs.map((c,j)=>`<div class="auch"><b>${j+1}. ${esc(c.t)}</b>${(c.secs||[]).length?`<small>${(c.secs||[]).map(esc).join(' · ')}</small>`:''}</div>`).join('')}</div>`:''}
 <div class="labg au">${tools.map(t=>`<button class="labt" data-act="au_do" data-k="${t[0]}" ${AU.busy?'disabled':''}><span>${t[1]}</span><b>${t[2]}</b><small>${t[3]}</small></button>`).join('')}</div>
 ${AU.busy?`<div class="labp"><span>${esc(AU.busy)}</span><i class="ind"></i></div>`:''}
 ${AU.out?`<div class="card"><div class="out" style="white-space:pre-wrap">${esc(AU.out)}</div><div class="row" style="margin-top:10px"><button class="btn s" data-act="au_copy">${ic('copy')} نسخ</button></div></div>`:''}
 ${fold('auf:'+pr.k,'ملفات المشروع في المكتبة',its.length,(()=>{const v=vwGet('item','auf','rows');return `<div class="vwbar2"><span></span>${vwSeg('item',v,Object.assign({rows:['≡','صفوف']},VW_ITEM),'auf')}</div>`+Object.entries(groups).map(([g,L])=>v==='rows'?`<div class="card" style="padding:6px 14px"><div class="muted" style="font-size:13px;margin:6px 0">${esc(g)} <small>(${L.length})</small></div>${L.map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(String(i.text).slice(0,90))}</small></div></div>`).join('')}</div>`:`<div class="muted" style="font-size:13px;margin:10px 0 6px">${esc(g)} <small>(${L.length})</small></div>${itemsView(L,'auf','rows')}`).join('')})())}
 ${st.mat&&st.mat.length?`<div class="sec"><span>المادة المعتمدة (${st.mat.length})</span><a class="lnk" data-act="au_do" data-k="mat">تعديل</a></div><div class="card" style="padding:6px 14px">${st.mat.slice(0,12).map(id=>S.items.find(i=>i.id===id)).filter(Boolean).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}</small></div></div>`).join('')}${st.mat.length>12?`<div class="muted" style="font-size:13px;padding:6px 0">و${st.mat.length-12} أخرى</div>`:''}</div>`:''}`}
const auCur=()=>auProjects().find(x=>x.k===AU.k);
const auIdea=pr=>auItems(pr).filter(i=>!/>/.test(i.topic||'')).map(itxt).join('\n\n').slice(0,6000);
function auSave(pr,step,title,text){const it=fix({id:uid(),text,title,field:AUTH_LIB,notebook:pr.sh,topic:pr.p+' > '+AU_SUB[step],degree:'فكرة | خاطرة',type:'أخرى',stage:'raw'});S.items.push(it);save();return it}
const auPool=()=>askPool().filter(i=>i.field!==AUTH_LIB);
function auMat(pr){const st=auSt(pr.k);return (st.mat||[]).map(id=>S.items.find(i=>i.id===id)).filter(Boolean)}
async function auRetrieve(q,n){const r=await retrieve(q,n+20);return r.L.filter(i=>i.field!==AUTH_LIB).slice(0,n)}
function numbered(L,each){return L.map((i,k)=>({n:k+1,i,t:itxt(i).slice(0,each||1100),c:srcLine(i)||''}))}
function withNotes(text,ex){const used=new Set();const t=String(text).replace(/\[(\d{1,3})\]/g,(m,d)=>{const e=ex[+d-1];if(!e)return m;used.add(+d);return '⁽'+d+'⁾'});
 const notes=[...used].sort((a,b)=>a-b).map(n=>{const e=ex[n-1];return `(${n}) ${e.c||'فائدة من مكتبتي: '+(e.i.title||autoTitle(e.i.text))}`});return notes.length?t+'\n\n———\nالحواشي:\n'+notes.join('\n'):t}
async function auDo(k){const pr=auCur();if(!pr)return;const st=auSt(pr.k);
 if(k==='word')return auWord(pr);if(k==='pack')return auPack(pr);if(k==='mat')return auMatSheet(pr);
 if(k==='draft')return auDraftSheet(pr);if(k==='review')return auReviewSheet(pr);
 if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}
 AU.out='';AU.busy=k==='eval'?'يقيّم الفكرة…':k==='plan'?'يبني الخطة والفهرس…':'يكتب تقرير الفجوات…';render();
 try{const idea=auIdea(pr);
  if(k==='eval'){const rel=numbered(await auRetrieve(pr.p+' '+idea.slice(0,300),12),500);const t=await ai('auth',{step:'eval',name:pr.p,shelf:pr.sh,idea,items:rel});AU.out=t;auSave(pr,'eval','تقييم فكرة: '+pr.p,t)}
  if(k==='plan'){const mat=auMat(pr);const L=mat.length?mat.slice(0,40):await auRetrieve(pr.p+' '+idea.slice(0,300),30);const t=await ai('auth',{step:'plan',name:pr.p,shelf:pr.sh,idea,items:numbered(L,600)});
   const j=parseJSON(t);if(!j||!Array.isArray(j.chapters))throw new Error('لم تصل خطة صالحة، أعد المحاولة');st.plan=j;if(st.stage<1)st.stage=1;await prefsSave();
   const txt=`${j.title||pr.p}\n\nالإشكالية: ${j.problem||''}\n\nالأهداف:\n${(j.goals||[]).map(g=>'- '+g).join('\n')}\n\nالمنهج: ${j.method||''}\n\nالفهرس:\n${j.chapters.map((c,n)=>`${n+1}. ${c.t}\n${(c.secs||[]).map(s=>'   - '+s).join('\n')}${c.need?'\n   (المادة المطلوبة: '+c.need+')':''}`).join('\n')}`;
   AU.out=txt;auSave(pr,'plan','الخطة والفهرس: '+pr.p,txt)}
  if(k==='gaps'){if(!st.plan){throw new Error('ابنِ الخطة والفهرس أولاً')}const mat=auMat(pr);if(!mat.length)throw new Error('اجمع المادة من مكتبتك أولاً');const t=await ai('auth',{step:'gaps',name:pr.p,plan:st.plan,items:numbered(mat.slice(0,60),450)});AU.out=t;auSave(pr,'gaps','تقرير الفجوات: '+pr.p,t)}
  toast('حُفظ في ملفات المشروع ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
async function auMatSheet(pr){const st=auSt(pr.k);const q=[pr.p,st.plan?(st.plan.chapters||[]).map(c=>c.t).join(' '):auIdea(pr).slice(0,300)].join(' ');
 openSheet(`<div class="hd"><h2>📚 جمع المادة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="muted" id="au_mt">يبحث في مكتبتك…</div>`);
 const L=await auRetrieve(q,40);const have=new Set(st.mat||[]);const ids=[...new Set((st.mat||[]).concat(L.map(i=>i.id)))].map(id=>S.items.find(i=>i.id===id)).filter(Boolean);AU.cand=ids.map(i=>i.id);
 openSheet(`<div class="hd"><h2>📚 جمع المادة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">أقرب ما في مكتبتك لموضوع «${esc(pr.p)}». أبقِ علامة ✓ على ما يصلح مادةً للكتاب.</p>
 <div class="row" style="gap:8px;margin-bottom:8px"><input class="f" id="au_mq" placeholder="ابحث عن مادة إضافية بموضوع محدد" style="flex:1"><button class="btn s" data-act="au_mq">بحث</button></div>
 <div id="au_ml">${auMatRows(ids,have.size?have:new Set(L.slice(0,20).map(i=>i.id)))}</div>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_msave">اعتماد المادة المحددة</button>`)}
const auMatRows=(L,on)=>L.map(i=>`<label class="srow" style="cursor:pointer"><input type="checkbox" class="au_mc" value="${i.id}" ${on.has(i.id)?'checked':''} style="width:20px;height:20px;flex:none"><div class="stx"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''} — ${esc(String(i.text).slice(0,80))}</small></div></label>`).join('');
function auDraftSheet(pr){const st=auSt(pr.k);if(!st.plan){toast('ابنِ الخطة والفهرس أولاً');return}if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}
 openSheet(`<div class="hd"><h2>✍️ مسودة فصل</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">الفصل</label><select class="f" id="au_ch">${(st.plan.chapters||[]).map((c,j)=>`<option value="${j}">${j+1}. ${esc(c.t)}</option>`).join('')}</select>
 <label class="l">الأسلوب</label><select class="f" id="au_sty"><option value="acad">علمي محكم (رسالة أو بحث)</option><option value="pop">ثقافي للقارئ العام</option></select>
 <label class="l">ملاحظة للكاتب (اختياري)</label><input class="f" id="au_nt" placeholder="مثال: ركّز على التطبيقات القضائية الإماراتية">
 <div class="muted" style="font-size:13px;margin-top:8px;line-height:1.8">يكتب من مادتك وحدها، وكل معلومة تحيل إلى رقم فائدة يتحوّل حاشية من توثيقها. ما لا تغطيه مادتك يُعلَّم [يحتاج مصدراً].</div>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_dgo">${ic('spark')} اكتب المسودة</button>`)}
async function auDraft(){const pr=auCur();const st=auSt(pr.k);const j=+$('#au_ch').value,c=st.plan.chapters[j];const sty=$('#au_sty').value,note=$('#au_nt').value.trim();closeSheet();
 AU.out='';AU.busy='يكتب مسودة: '+c.t+'…';render();
 try{const q=c.t+' '+(c.secs||[]).join(' ')+' '+(c.need||'');const mat=auMat(pr);let L=mat.length?kwRank(q,mat).slice(0,18):[];if(L.length<14){const more=await auRetrieve(q,24);more.forEach(i=>{if(L.length<24&&!L.includes(i))L.push(i)})}
  const ex=numbered(L,1300);const t=await ai('auth',{step:'draft',name:pr.p,plan:st.plan,ch:c,chn:j+1,style:sty,note,items:ex});const out=withNotes(t,ex);
  AU.out=out;auSave(pr,'draft','مسودة الفصل '+(j+1)+': '+c.t,out);if(st.stage<3){st.stage=3;await prefsSave()}toast('حُفظت المسودة في ملفات المشروع ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
function auReviewSheet(pr){const D=auItems(pr).filter(i=>/المسودات/.test(i.topic||''));if(!D.length){toast('اكتب مسودة فصل أولاً');return}if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}
 openSheet(`<div class="hd"><h2>🎓 مراجعة المشرف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">المسودة</label><select class="f" id="au_dr">${D.map(i=>`<option value="${i.id}">${esc(i.title||autoTitle(i.text))}</option>`).join('')}</select>
 <div class="muted" style="font-size:13px;margin-top:8px;line-height:1.8">مراجعة بعين مشرف أكاديمي: الحجة والمنهج، والتوثيق، واللغة، مع قائمة تعديلات مرتبة بالأولوية. تستعمل أقوى نموذج، فهي أعلى كلفة من غيرها.</div>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_rgo">${ic('spark')} راجِع</button>`)}
async function auReview(){const pr=auCur();const it=S.items.find(i=>i.id===$('#au_dr').value);closeSheet();if(!it)return;AU.out='';AU.busy='يراجع: '+(it.title||'')+'…';render();
 try{const t=await ai('auth',{step:'review',name:pr.p,shelf:pr.sh,title:it.title,text:it.text});AU.out=t;auSave(pr,'review','مراجعة: '+(it.title||''),t);const st=auSt(pr.k);if(st.stage<5){st.stage=5;await prefsSave()}toast('حُفظت ملاحظات الإشراف ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
function auWord(pr){const st=auSt(pr.k);const D=auItems(pr).filter(i=>/المسودات/.test(i.topic||'')).sort((a,b)=>{const n=x=>+((x.title||'').match(/الفصل (\d+)/)||[,999])[1];return n(a)-n(b)||a.created-b.created});
 const p=st.plan;const html=s=>esc(s).replace(/\n/g,'<br>');
 let b=`<h1 style="text-align:center">${esc(p&&p.title||pr.p)}</h1><p style="text-align:center;color:#555">يحيى عبدالله الحربي</p>`;
 if(p){b+=`<h2>الإشكالية</h2><p>${html(p.problem||'')}</p><h2>الأهداف</h2><ul>${(p.goals||[]).map(g=>`<li>${esc(g)}</li>`).join('')}</ul><h2>المنهج</h2><p>${html(p.method||'')}</p><h2>الفهرس</h2><ol>${(p.chapters||[]).map(c=>`<li>${esc(c.t)}${(c.secs||[]).length?`<ul>${c.secs.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ol>`}
 D.forEach(i=>{b+=`<br style="page-break-before:always"><h2>${esc((i.title||'').replace(/^مسودة\s*/,''))}</h2><p>${html(i.text)}</p>`});
 if(!p&&!D.length){toast('لا خطة ولا مسودات بعد');return}
 const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><style>body{direction:rtl;font-family:'Traditional Arabic','Amiri',serif;font-size:16pt;line-height:1.7}h1,h2{color:#1F2A44}</style></head><body dir="rtl">${b}</body></html>`;
 const blob=new Blob(['\ufeff',h],{type:'application/msword'});download(pr.p+'.doc',blob);toast('نُزّل ملف Word');
 if(dReady())toDrive(blob,pr.p+'.doc','التأليف').then(()=>toast('وحُفظت نسخة في درايف ✓')).catch(()=>{})}
function auPack(pr){const st=auSt(pr.k);const mat=auMat(pr);const p=st.plan;
 const t=`# مشروع تأليف: ${pr.p}\nالمجال: ${pr.sh}\nالمرحلة: ${AU_ST[st.stage]}\n\n## الفكرة\n${auIdea(pr)}\n\n${p?`## الخطة\nالعنوان: ${p.title||''}\nالإشكالية: ${p.problem||''}\nالمنهج: ${p.method||''}\n\n### الفهرس\n${(p.chapters||[]).map((c,n)=>`${n+1}. ${c.t}${(c.secs||[]).length?'\n'+c.secs.map(s=>'   - '+s).join('\n'):''}`).join('\n')}\n\n`:''}## المادة من مكتبتي (${mat.length})\n${mat.map((i,n)=>`[${n+1}] ${itxt(i)}\n   التوثيق: ${(citation(i)||'').replace(/^—\s*/,'')||'غير موثّق'}`).join('\n\n')}\n\n---\nالمطلوب: اعمل على هذا المشروع بمهارة البحث العلمي المناسبة، واعتمد المادة المرقمة أعلاه مع توثيقها.`;
 copyText(t)}

/* ---------- عرض المعمل داخل الاستوديو ---------- */
function vLab(){const sec=LAB_SECS.find(x=>x[0]===S.stSec);
 const head=`<div class="sthd"><button class="ib" data-act="${S.stSec==='auth'&&AU.k?'au_open':S.stSec!=='files'&&LAB.tool?'lab_tool':'st_sec'}" data-p="" data-k="">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>`;
 if(S.stSec==='auth')return head+vAuth();if(S.stSec==='pdf')return head+vLabTools(PDF_T);if(S.stSec==='media')return head+vLabTools(MED_T);if(S.stSec==='files')return head+vFiles()}
Object.assign(A,{
 lab_tool:d=>{LAB.tool=d.k||'';labReset();LAB.o={};render();window.scrollTo(0,0)},
 lab_rm:d=>{LAB.files.splice(+d.k,1);render()},lab_up:d=>{const k=+d.k;if(k>0){[LAB.files[k-1],LAB.files[k]]=[LAB.files[k],LAB.files[k-1]];render()}},
 lab_run:async(d,el)=>{const t=labToolDef();if(!t||LAB.busy)return;if(!LAB.files.length){toast('اختر ملفاً أولاً');return}
  LAB.busy=true;LAB.out=[];LAB.text='';LAB.doneMsg='';labProg('يبدأ…',0);el.disabled=true;
  try{if(S.stSec==='pdf')await pdfRun(t.k);else await medRun(t.k);LAB.busy=false;LAB.msg=LAB.doneMsg||'تمّ ✓'}catch(e){console.error(e);LAB.busy=false;LAB.msg='تعذّر: '+(e.message||e)}render()},
 lab_dl:d=>{const o=LAB.out[+d.k];if(o)download(o.name,o.blob)},
 lab_drv:async d=>{const o=LAB.out[+d.k];if(!o)return;try{await toDrive(o.blob,o.name);toast('حُفظ في درايف ← ملفاتي ✓');labProg('حُفظ في درايف ✓');LAB.busy=false;const el=$('#lab_prog');if(el)el.innerHTML=labProgHTML()}catch(e){toast('تعذّر الحفظ في درايف: '+e.message)}},
 lab_reuse:d=>{const o=LAB.out[+d.k];if(!o)return;LAB.files=[new File([o.blob],o.name,{type:'application/pdf'})];LAB.tool='';LAB.out=[];LAB.msg='';render();toast('اختر الأداة التالية؛ الملف جاهز فيها')},
 lab_tcopy:()=>copyText(($('#lab_txt')||{}).value||LAB.text),
 lab_tsave:()=>{const t=(($('#lab_txt')||{}).value||LAB.text).trim();if(!t)return;sheetCapture(null,{text:t,title:LAB.ocrName||'',type:'كتاب',degree:'نص منقول',stage:'raw'})},
 fs_conn:async()=>{try{await dAuth();FS.list=null;render()}catch(e){toast(e.message)}},
 fs_go:d=>{const k=+d.k;FS.path=k<0?[]:FS.path.slice(0,k+1);FS.q='';FS.list=null;render()},
 fs_open:d=>{closeSheet();FS.path.push({id:d.id,name:d.n});FS.q='';FS.list=null;render()},
 fs_find:()=>{FS.q=ov('fs_q');FS.list=null;render()},fs_ref:()=>{FS.list=null;render()},
 fs_mk:async()=>{const n=(prompt('اسم المجلد الجديد')||'').trim();if(!n)return;try{await dMkdir(n,fsCur());fsLoad()}catch(e){toast(e.message)}},
 fs_more:d=>fsMore(d.id),
 fs_dl:async d=>{closeSheet();toast('يُنزّل…');try{download(d.n||((FS.list||[]).find(x=>x.id===d.id)||{}).name||'ملف',await fsBlob(d.id))}catch(e){toast(e.message)}},
 fs_tool:async d=>{closeSheet();const f=(FS.list||[]).find(x=>x.id===d.id);if(!f)return;toast('يجهّز الملف…');try{const b=await fsBlob(d.id);labReset();LAB.tool='';LAB.files=[new File([b],f.name,{type:f.mimeType})];S.stSec=d.t;render();window.scrollTo(0,0);toast('اختر الأداة؛ الملف جاهز فيها')}catch(e){toast(e.message)}},
 fs_star:async d=>{closeSheet();const f=(FS.list||[]).find(x=>x.id===d.id);try{await dj(DF+'/'+d.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({starred:!(f&&f.starred)})});fsLoad()}catch(e){toast(e.message)}},
 fs_ren:async d=>{closeSheet();const f=(FS.list||[]).find(x=>x.id===d.id);const n=(prompt('الاسم الجديد',f?f.name:'')||'').trim();if(!n)return;try{await dj(DF+'/'+d.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({name:n})});fsLoad()}catch(e){toast(e.message)}},
 fs_trash:async d=>{const f=(FS.list||[]).find(x=>x.id===d.id);if(!confirm('نقل «'+(f?f.name:'')+'» إلى سلة درايف؟ يمكن استرجاعه من درايف خلال 30 يوماً.'))return;closeSheet();try{await dj(DF+'/'+d.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({trashed:true})});toast('نُقل إلى السلة');fsLoad()}catch(e){toast(e.message)}},
 au_open:d=>{AU.k=d.k||'';AU.out='';render();window.scrollTo(0,0)},
 au_stage:async d=>{const pr=auCur();if(!pr)return;auSt(pr.k).stage=+d.j;await prefsSave();render()},
 au_do:d=>auDo(d.k),au_copy:()=>copyText(AU.out),au_dgo:()=>auDraft(),au_rgo:()=>auReview(),
 au_mq:async()=>{const q=ov('au_mq');if(!q)return;const on=new Set([...document.querySelectorAll('.au_mc:checked')].map(x=>x.value));const L=await auRetrieve(q,25);const ids=[...new Set(AU.cand.concat(L.map(i=>i.id)))];AU.cand=ids;
  $('#au_ml').innerHTML=auMatRows(ids.map(id=>S.items.find(i=>i.id===id)).filter(Boolean),on)},
 au_msave:async()=>{const pr=auCur();const st=auSt(pr.k);st.mat=[...document.querySelectorAll('.au_mc:checked')].map(x=>x.value);if(st.stage<2)st.stage=2;await prefsSave();closeSheet();toast('اعتُمدت '+st.mat.length+' فائدة مادةً للمشروع ✓');render()}});

document.addEventListener('change',e=>{if(e.target.id==='src_auto_cb'){try{localStorage.setItem('srcAuto',e.target.checked?'1':'0')}catch(x){}if(e.target.checked)srcSweep()}});
setTimeout(()=>srcSweep(),6000);

(async()=>{
 await loadIDB();
 if(LOCK.on()&&cloud&&cachedUser())lockBoot();
 if(cloud){let ses=null,err=null;try{const r=await sb.auth.getSession();ses=r.data.session;err=r.error}catch(e){err=e}
  if(ses){user=ses.user;rememberUser(user);await pull();await probeAI();socFinish();setTimeout(embAuto,8000)}
  else{const cu=cachedUser();if(cu&&(err||!navigator.onLine)){user=cu;cstat='off'}}}
 render();
 if(cloud){sb.auth.onAuthStateChange((ev,ses)=>{if(ses&&ses.user){const wasCached=!!(user&&!user.aud);user=ses.user;rememberUser(user);if(wasCached){pull().then(()=>{probeAI();render()})}socFinish()}});
  window.addEventListener('online',async()=>{try{const {data}=await sb.auth.getSession();if(data.session){user=data.session.user;await pull();render()}}catch(e){}})}
})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
