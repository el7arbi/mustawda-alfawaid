/* v2.88: مجلد «تطبيق معين المعرفة» في درايف و«مستودع كتب PDF» (طلب يحيى 27 ديسمبر، اختياره أ: مجلد واحد، والنسخ إلى المستودع تلقائي).
   مجلد التطبيق القديم «معين المعرفة» يُعاد تسميته مرة واحدة (التطبيق وحده يملك ذلك بإذن drive.file)، وينشئ التطبيق المستودع داخله.
   نافذة درايف لملفات PDF تفتح على المستودع (setParent في 19u)، وكل PDF يُضاف من الجهاز تُرفع نسخته إليه، فيظهر على الأجهزة الأخرى. */
const DRV_ROOT_N='تطبيق معين المعرفة',DRV_BOOKS_N='مستودع كتب PDF';
{const f=dFolder;dFolder=async function(){if(!localStorage.getItem('drive_folder')){try{const x=await dFind(`name='${DRV_ROOT_N}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);if(x.length)localStorage.setItem('drive_folder',x[0].id)}catch(e){}}
 const id=await f.apply(this,arguments);try{if(id&&localStorage.getItem('drive_named')!==id){const r=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?fields=name',{headers:dh()});const j=r.ok?await r.json():{};
  if(j.name&&j.name!==DRV_ROOT_N){const p=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?fields=id,name',{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({name:DRV_ROOT_N})});if(p.ok)localStorage.setItem('drive_named',id)}else if(j.name===DRV_ROOT_N)localStorage.setItem('drive_named',id)}}catch(e){}return id}}
async function dBooks(){let id=localStorage.getItem('drive_books')||(PREFS.drv&&PREFS.drv.books)||'';
 if(id){try{const r=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?fields=id,trashed',{headers:dh()});if(r.ok){const j=await r.json();if(!j.trashed){localStorage.setItem('drive_books',id);return id}}}catch(e){}}
 const root=await dFolder();id=await dMkdir(DRV_BOOKS_N,root);localStorage.setItem('drive_books',id);PREFS.drv=Object.assign({},PREFS.drv||{},{books:id});prefsSave();return id}

/* v2.89: أقسام المستودع بتصنيف «مكتبة يحيى الحربي الإلكترونية» (اختيار يحيى أ)، بلا تفريع أعمق */
const RD_REPO_SECS=[['000 المراجع',/مراجع|معاجم|معجم|موسوع|لغة|لغو|نحو|بلاغ/],['008 القانون',/قانون|قضا|مرافعات|تشريع|نظام|محاكم|حقوق/],['001 الشريعة',/شرع|دين|فقه|حديث|تفسير|قرآن|عقيد|أصول الفقه|إسلام|سنة/],['002 الأخلاق والتزكية والسير',/أخلاق|تزكي|سير|سيرة|روح|سلوك|تراجم/],['003 الفلسفة',/فلسف|فكر|منطق/],['006 الإرشاد الأسري والزواجي',/أسر|زواج|زوج|تربي|أبناء|طفل/],['004 علم النفس',/نفس/],['005 علم الاجتماع',/اجتماع/],['007 التنمية البشرية',/تنمية|تطوير|ذات|مهار|إدار|قياد|إنتاجي/],['009 الإنتاج الشخصي',/إنتاجي الشخصي|مؤلفاتي|الإنتاج الشخصي/]];
const RD_REPO_ORDER=RD_REPO_SECS.map(x=>x[0]).sort();
function rdRepoSec(b){const t=String((b&&b.spec)||'')+' '+String((b&&b.sub)||'');if(/الإنتاج الشخصي|مؤلفاتي/.test(t))return '009 الإنتاج الشخصي';const m=RD_REPO_SECS.find(([n,rx])=>rx.test(t));return m?m[0]:''}
const rdRepoSecIds=()=>{try{return JSON.parse(localStorage.getItem('drive_bsec')||'{}')}catch(e){return {}}};
async function dBooksSec(b){const root=await dBooks(),n=rdRepoSec(b);if(!n)return root;const M=rdRepoSecIds();if(M[n])return M[n];const id=await dMkdir(n,root);M[n]=id;try{localStorage.setItem('drive_bsec',JSON.stringify(M))}catch(e){}return id}
async function dBooksSecsAll(){if(localStorage.getItem('drive_bsec_all'))return;const root=await dBooks(),M=rdRepoSecIds();for(const n of RD_REPO_ORDER){if(!M[n]){try{M[n]=await dMkdir(n,root)}catch(e){}}}try{localStorage.setItem('drive_bsec',JSON.stringify(M));localStorage.setItem('drive_bsec_all','1')}catch(e){}}
const rdRepoName=(b,n)=>String((b.t||'كتاب').trim()+(b.aut?' - '+String(b.aut).trim():'')+(n?' - الجزء '+n:'')).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim().slice(0,120)+'.pdf';
const rdRepoQ=()=>{try{return JSON.parse(localStorage.getItem('rdRepoQ')||'[]')}catch(e){return []}};
const rdRepoQSet=L=>{try{localStorage.setItem('rdRepoQ',JSON.stringify(L.slice(-40)))}catch(e){}};
function rdRepoHas(b,n){if(n){const v=(rdVols(b)||[])[n-1];return !!(v&&v.gid)}return !!(b.src&&b.src.gid)}
async function rdRepoUp(id,n,blob,quiet){const b=rdB(id);if(!b||!blob||rdRepoHas(b,n))return;
 if(!dReady()){const L=rdRepoQ();if(!L.some(x=>x.id===id&&x.n===(n||0))){L.push({id,n:n||0});rdRepoQSet(L)}if(!quiet)toast('☁️ تُحفظ نسخته في «'+DRV_BOOKS_N+'» حين تربط درايف');return}
 try{const fld=await dBooksSec(b);dBooksSecsAll().catch(()=>{});if(!quiet)toast('☁️ يرفع نسخة إلى «'+DRV_BOOKS_N+'»…');const o=await dUpload(blob.type?blob:new Blob([blob],{type:'application/pdf'}),rdRepoName(b,n),fld);const b2=rdB(id);if(!b2||!o.id)return;
  const ios=S.rdIosDrv&&Date.now()-S.rdIosDrv<15*60e3;if(n){const v=(rdVols(b2)||[])[n-1];if(v){v.gid=o.id;v.gup=1;if(ios)v.orig=1}}else{b2.src=b2.src||{};b2.src.gid=o.id;b2.src.gup=1;if(ios)b2.src.orig=1}prefsSave();rdRepoQSet(rdRepoQ().filter(x=>!(x.id===id&&x.n===(n||0))));toast('✓ حُفظت نسخة الكتاب في «'+DRV_BOOKS_N+'»'+(rdRepoSec(b2)?' ← '+rdRepoSec(b2):''))}
 catch(e){const L=rdRepoQ();if(!L.some(x=>x.id===id&&x.n===(n||0))){L.push({id,n:n||0});rdRepoQSet(L)}if(!quiet)toast('تعذّر رفع النسخة الآن، وستُرفع لاحقاً: '+(e.message||e))}}
async function rdRepoFlush(){const L=rdRepoQ();if(!L.length||!dReady())return;for(const x of L){try{const k='pdf:'+x.id+(x.n?'~v'+x.n:'');const f=await rdFGet(k).catch(()=>null);if(f&&f.blob)await rdRepoUp(x.id,x.n,f.blob,true);else rdRepoQSet(rdRepoQ().filter(y=>!(y.id===x.id&&y.n===x.n)))}catch(e){}}}
/* كل PDF يُضاف من الجهاز */
{const a=rdAddFile;rdAddFile=async function(id,kind,f){const n=(RDV.id===id&&RDV.n)?RDV.n:0;const r=await a.apply(this,arguments);try{if(kind==='pdf'&&f&&PREFS.rdRepo!==false){const H=rdHasRaw()[n?id+'~v'+n:id];if(H&&H.pdf)rdRepoUp(id,n,f)}}catch(e){}return r}}
/* بعد كل ربط بدرايف تُرفع النسخ المؤجلة */
{const d=dAuth;dAuth=function(){return d.apply(this,arguments).then(v=>{setTimeout(()=>{rdRepoFlush().catch(()=>{})},800);return v})}}
/* صفحة الكتاب: زر للكتب التي على الجهاز وليست في المستودع */
A.rd_repoup=async(d,el)=>{const b=rdB(d.id);if(!b)return;const n=+d.n||0;const f=await rdFGet('pdf:'+b.id+(n?'~v'+n:'')).catch(()=>null);if(!f||!f.blob){toast('لا يوجد ملف هذا الكتاب على الجهاز');return}
 if(el){el.disabled=true;el.textContent='… يرفع'}try{await dAuth()}catch(e){toast('لم يكتمل الربط بدرايف');if(el){el.disabled=false;el.textContent='☁️ احفظ نسخته في مستودع الكتب'}return}await rdRepoUp(b.id,n,f.blob);render()};
{const bv=rdBookView;rdBookView=function(b0){let h=bv.apply(this,arguments);try{const b=b0||rdB(S.rdB);if(!b)return h;const n=rdVols(b)?(b.vk||1):0,H=rdHasRaw()[n?b.id+'~v'+n:b.id]||{};
  if(H.pdf&&!rdRepoHas(b,n)){const q=rdRepoQ().some(x=>x.id===b.id&&x.n===n);const line=`<div class="rdrepo"><span>${q?'☁️ تنتظر نسخته الرفع إلى «'+DRV_BOOKS_N+'»':'☁️ ملف الكتاب على هذا الجهاز وحده'}</span><button type="button" class="lnk" data-act="rd_repoup" data-id="${b.id}" data-n="${n}">احفظ نسخته في المستودع</button></div>`;
   const i=h.indexOf('<div class="card rdrc');if(i>=0)h=h.slice(0,i)+line+h.slice(i);else h+=line}}catch(e){}return h}}
/* شرح الصفحات: المستودع */
try{HLP.rdbook.v=3;HLP.rdbook.hidden.unshift('كل كتاب PDF تضيفه من جهازك تُحفظ نسخته في درايف في «تطبيق معين المعرفة ← مستودع كتب PDF»، فتنزّله على أجهزتك الأخرى بزر «⬇ نزّل الكتاب من درايف».');
 HLP.rdbook.warn.push('إن لم يكن درايف مربوطاً حين تضيف الكتاب، تنتظر نسخته وتُرفع عند أول ربط. وزر «احفظ نسخته في المستودع» يرفعها فوراً.');
 HLP.rdadd.v=3;HLP.rdadd.hidden.push('تخصص الكتاب يحدد قسمه في المستودع (مثل 008 القانون أو 004 علم النفس)، فاختره قبل إضافة الملف.');HLP.rdadd.steps[2]=['الملف','«📄 أضف كتاب PDF ← من Google Drive» يفتح «مستودع كتب PDF» مباشرة، فضع كتبك فيه من درايف. أو أضف الملف من جهازك فتُرفع نسخته إلى المستودع وحدها.'];
 HLP.rdadd.warn.push('على الآيفون يفتح «الملفات» بدل نافذة Google: اختر Google Drive من «المواقع» ثم «تطبيق معين المعرفة ← مستودع كتب PDF». ويتذكّر «الملفات» آخر مجلد فتحته.');
 HLP.reading.v=3;HLP.reading.hidden.unshift('مجلد التطبيق في درايف اسمه «تطبيق معين المعرفة»، وفيه «مستودع كتب PDF» لكتبك، و«ملفات المشروع»، والنسخ الاحتياطية. والمستودع مقسوم بأقسام مكتبتك: 000 المراجع إلى 009 الإنتاج الشخصي، وكل كتاب يُرفع إلى قسمه بحسب تخصصه.')}catch(e){}

/* v2.89: الكتاب الذي يضعه يحيى في أصل المستودع ثم يختاره في التطبيق، ينقله التطبيق إلى قسمه (اختيار الملف في نافذة درايف يعطي التطبيق إذناً به) */
async function rdRepoFile(id,fid){try{const b=rdB(id);if(!b||!fid||!dReady())return;const root=await dBooks();const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?fields=parents,name',{headers:dh()});if(!r.ok)return;const j=await r.json();
 if(!(j.parents||[]).includes(root))return;const sec=await dBooksSec(b);if(!sec||sec===root)return;
 const nm=rdRepoName(b,0);const p=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?addParents='+sec+'&removeParents='+root+'&fields=id,parents,name',{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({name:nm})});
 if(p.ok)toast('📁 نُقل إلى قسم '+rdRepoSec(b)+' باسم «'+nm.replace(/\.pdf$/,'').slice(0,40)+'»')}catch(e){}}
/* نسخة قديمة رفعها التطبيق لهذا الكتاب تُنقل إلى سلة درايف حين يُختار ملف آخر له (تبقى 30 يوماً قابلة للاسترجاع) */
async function rdRepoTrashOld(b,fid){try{const s0=b&&b.src;if(!s0||!s0.gid||!s0.gup||s0.gid===fid||!dReady())return;const old=s0.gid;const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(old)+'?fields=id',{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({trashed:true})});if(r.ok){delete s0.gup;delete s0.orig;toast('🗑 نُقلت النسخة القديمة من المستودع إلى سلة درايف')}}catch(e){}}
{const g=rdDriveGet;rdDriveGet=async function(id,kind,fid){const b0=rdB(id),prev=b0&&b0.src?Object.assign({},b0.src):null;const r=await g.apply(this,arguments);try{if(kind==='pdf'&&fid&&prev&&prev.gup&&prev.gid&&prev.gid!==fid){const b1=rdB(id);if(b1){await rdRepoTrashOld(Object.assign({},b1,{src:Object.assign({},prev)}),fid);delete b1.src.gup;delete b1.src.orig;prefsSave()}}}catch(e){}try{if(kind==='pdf'&&fid)await rdRepoFile(id,fid)}catch(e){}return r}}
try{HLP.rdadd.steps[2]=['الملف','ضع كتبك في «تطبيق معين المعرفة ← مستودع كتب PDF» من درايف، ثم «📄 أضف كتاب PDF ← من Google Drive» يفتح المستودع، فاختر الكتاب. وينقله التطبيق إلى قسمه بحسب تخصص الكتاب. أو أضف الملف من جهازك فتُرفع نسخته إلى قسمه وحدها.']}catch(e){}

/* الآيفون: الملف المختار من Google Drive عبر «الملفات» يأتي بلا معرّف، فتُرفع نسخته باسم صحيح إلى قسمه، ويبقى الأصل في أصل المستودع ولا يملك التطبيق حذفه */
{const _p=rdDrivePick;rdDrivePick=function(id,kind){if(RD_IOS&&kind==='pdf')S.rdIosDrv=Date.now();return _p.apply(this,arguments)}}
A.rd_origdone=d=>{const b=rdB(d.id);if(!b)return;const n=+d.n||0;if(n){const v=(rdVols(b)||[])[n-1];if(v)delete v.orig}else if(b.src)delete b.src.orig;prefsSave();render()};
{const bv=rdBookView;rdBookView=function(b0){let h=bv.apply(this,arguments);try{const b=b0||rdB(S.rdB);if(!b)return h;const n=rdVols(b)?(b.vk||1):0,o=n?((rdVols(b)||[])[n-1]||{}).orig:(b.src||{}).orig;if(!o)return h;
  const fid=localStorage.getItem('drive_books')||(PREFS.drv||{}).books||'';const line=`<div class="rdrepo"><span>📌 حُفظ الكتاب في قسمه باسم صحيح، والملف الأصلي ما زال في أصل «${DRV_BOOKS_N}». احذفه من درايف حتى لا يتكرر.</span>${fid?`<a class="lnk" href="https://drive.google.com/drive/folders/${esc(fid)}" target="_blank" rel="noopener">افتح المستودع</a>`:''}<button type="button" class="lnk" data-act="rd_origdone" data-id="${b.id}" data-n="${n}">✓ حذفته</button></div>`;
  const i=h.indexOf('<div class="card rdrc');if(i>=0)h=h.slice(0,i)+line+h.slice(i);else h+=line}catch(e){}return h}}
try{HLP.rdadd.v=4;HLP.rdadd.hidden.push('يُسمّى الكتاب في درايف «العنوان - المؤلف» وحده حين يُنقل أو يُرفع. وإن كان له نسخة قديمة رفعها التطبيق ثم اخترت ملفاً آخر، تُنقل القديمة إلى سلة درايف.');
 HLP.rdadd.warn.push('على الآيفون يُرفع الكتاب المختار من درايف نسخةً إلى قسمه، ويبقى الأصل في أصل المستودع لأن التطبيق لا يملك حذفه، فيظهر لك تذكير بحذفه.')}catch(e){}
