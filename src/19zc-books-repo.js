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
const rdRepoName=(b,n)=>String((b.t||'كتاب')+(n?' - الجزء '+n:'')).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim().slice(0,120)+'.pdf';
const rdRepoQ=()=>{try{return JSON.parse(localStorage.getItem('rdRepoQ')||'[]')}catch(e){return []}};
const rdRepoQSet=L=>{try{localStorage.setItem('rdRepoQ',JSON.stringify(L.slice(-40)))}catch(e){}};
function rdRepoHas(b,n){if(n){const v=(rdVols(b)||[])[n-1];return !!(v&&v.gid)}return !!(b.src&&b.src.gid)}
async function rdRepoUp(id,n,blob,quiet){const b=rdB(id);if(!b||!blob||rdRepoHas(b,n))return;
 if(!dReady()){const L=rdRepoQ();if(!L.some(x=>x.id===id&&x.n===(n||0))){L.push({id,n:n||0});rdRepoQSet(L)}if(!quiet)toast('☁️ تُحفظ نسخته في «'+DRV_BOOKS_N+'» حين تربط درايف');return}
 try{const fld=await dBooks();if(!quiet)toast('☁️ يرفع نسخة إلى «'+DRV_BOOKS_N+'»…');const o=await dUpload(blob.type?blob:new Blob([blob],{type:'application/pdf'}),rdRepoName(b,n),fld);const b2=rdB(id);if(!b2||!o.id)return;
  if(n){const v=(rdVols(b2)||[])[n-1];if(v)v.gid=o.id}else{b2.src=b2.src||{};b2.src.gid=o.id}prefsSave();rdRepoQSet(rdRepoQ().filter(x=>!(x.id===id&&x.n===(n||0))));toast('✓ حُفظت نسخة الكتاب في «'+DRV_BOOKS_N+'»')}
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
try{HLP.rdbook.v=2;HLP.rdbook.hidden.unshift('كل كتاب PDF تضيفه من جهازك تُحفظ نسخته في درايف في «تطبيق معين المعرفة ← مستودع كتب PDF»، فتنزّله على أجهزتك الأخرى بزر «⬇ نزّل الكتاب من درايف».');
 HLP.rdbook.warn.push('إن لم يكن درايف مربوطاً حين تضيف الكتاب، تنتظر نسخته وتُرفع عند أول ربط. وزر «احفظ نسخته في المستودع» يرفعها فوراً.');
 HLP.rdadd.v=2;HLP.rdadd.steps[2]=['الملف','«📄 أضف كتاب PDF ← من Google Drive» يفتح «مستودع كتب PDF» مباشرة، فضع كتبك فيه من درايف. أو أضف الملف من جهازك فتُرفع نسخته إلى المستودع وحدها.'];
 HLP.rdadd.warn.push('على الآيفون يفتح «الملفات» بدل نافذة Google: اختر Google Drive من «المواقع» ثم «تطبيق معين المعرفة ← مستودع كتب PDF». ويتذكّر «الملفات» آخر مجلد فتحته.');
 HLP.reading.v=2;HLP.reading.hidden.unshift('مجلد التطبيق في درايف اسمه «تطبيق معين المعرفة»، وفيه «مستودع كتب PDF» لكتبك، و«ملفات المشروع»، والنسخ الاحتياطية.')}catch(e){}
