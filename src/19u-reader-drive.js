/* اختيار ملف الكتاب من درايف (v2.77، الخيار «د» الذي اعتمده يحيى): نافذة الاختيار من Google (Picker) بإذن drive.file نفسه،
   فيُنزَّل الملف إلى الجهاز، ويُحفظ معرّفه في الكتاب، فينزل على أي جهاز آخر بضغطة دون اختيار جديد.
   مفتاح النافذة في متغير البيئة GOOGLE_PICKER_KEY في Vercel وحده، لا في المستودع العام، ومعرّف التطبيق رقم المشروع من معرّف العميل. */
const RDG={cfg:null,gapi:null};
async function rdGcfg(){if(RDG.cfg)return RDG.cfg;const j=await aiJ('gcfg',{});RDG.cfg={key:j.key||'',app:String(CFG.GOOGLE_CLIENT_ID||'').split('-')[0]};return RDG.cfg}
function rdGapi(){return RDG.gapi||(RDG.gapi=new Promise((ok,no)=>{const go=()=>window.gapi.load('picker',{callback:ok,onerror:()=>no(new Error('picker'))});if(window.gapi)return go();const s=document.createElement('script');s.src='https://apis.google.com/js/api.js';s.onload=go;s.onerror=()=>{RDG.gapi=null;no(new Error('تعذّر تحميل نافذة درايف'))};document.head.appendChild(s)}))}
const RD_GMIME={pdf:'application/pdf',aud:'audio/mpeg,audio/mp4,audio/x-m4a,audio/m4a,audio/aac,audio/ogg,audio/wav,audio/x-m4b'};
async function rdDrivePick(id,kind){const b=rdB(id);if(!b)return;let c;try{c=await rdGcfg()}catch(e){toast('تعذّر: '+(e.message||e));return}if(!c.key){sheetRdGsetup();return}
 try{await dAuth();await rdGapi()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}
 const P=google.picker;const v=new P.DocsView(P.ViewId.DOCS).setMimeTypes(RD_GMIME[kind]).setIncludeFolders(true).setSelectFolderEnabled(false).setMode(P.DocsViewMode.LIST);
 const pk=new P.PickerBuilder().addView(v).addView(new P.DocsView(P.ViewId.DOCS).setMimeTypes(RD_GMIME[kind]).setOwnedByMe(true)).setOAuthToken(DRV.tok).setDeveloperKey(c.key).setAppId(c.app).setLocale('ar').setTitle(kind==='pdf'?'اختر ملف PDF للكتاب':'اختر ملف الكتاب الصوتي')
  .setCallback(async d=>{if(d.action!==P.Action.PICKED)return;const f=(d.docs||[])[0];if(!f)return;await rdDriveGet(id,kind,f.id,f.name,f.sizeBytes,f.url)}).build();pk.setVisible(true)}
async function rdDriveGet(id,kind,fid,name,size,url){const b=rdB(id);if(!b||!fid)return;try{await dAuth()}catch(e){toast('لم يكتمل الربط بدرايف');return}
 toast('⬇ ينزّل «'+String(name||'الكتاب').slice(0,30)+'» من درايف'+(size?' ('+rdMB(+size)+')':'')+'…');
 try{const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?alt=media&supportsAllDrives=true',{headers:dh()});
  if(r.status===401){DRV.tok=null;throw new Error('انتهت جلسة درايف، أعد المحاولة')}if(r.status===403||r.status===404)throw new Error('لا يملك التطبيق إذناً بهذا الملف، اختره من درايف مرة أخرى');if(!r.ok)throw new Error('درايف '+r.status);
  const blob=await r.blob();if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist().catch(()=>{});
  await rdFPut(kind+':'+id,{blob,name:name||'',size:blob.size,type:blob.type||RD_GMIME[kind].split(',')[0],at:Date.now(),gid:fid});rdHasSet(id,kind,blob.size||1);
  b.src=b.src||{};b.src[kind==='pdf'?'gid':'gaid']=fid;if(kind==='pdf'&&url&&!b.src.pdf)b.src.pdf=url;prefsSave();toast('✓ نزل الملف إلى هذا الجهاز ('+rdMB(blob.size)+')');render()}catch(e){toast('تعذّر: '+(e.message||e))}}
function sheetRdGsetup(){openSheet(`<div class="hd"><h2>📁 ربط نافذة درايف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card rdgs"><p>لتختار كتبك من درايف داخل التطبيق، تحتاج نافذة الاختيار من Google مفتاحاً يُنشأ مرة واحدة في مشروعك على Google Cloud.</p>
 <ol><li>افتح <b>console.cloud.google.com</b> واختر المشروع الذي فيه معرّف الدخول بجوجل للتطبيق (رقمه ${esc(String(CFG.GOOGLE_CLIENT_ID||'').split('-')[0])}).</li>
 <li>من «APIs &amp; Services ← Library» فعّل <b>Google Picker API</b>، وتأكد أن <b>Google Drive API</b> مفعّلة.</li>
 <li>من «Credentials ← Create credentials ← API key» أنشئ مفتاحاً، ثم قيّده: «Website restrictions» بالموقع <b>https://mustawda-alfawaid.vercel.app/*</b>، و«API restrictions» بـGoogle Picker API.</li>
 <li>في Vercel، في إعدادات المشروع ← Environment Variables، أضف المتغير <b>GOOGLE_PICKER_KEY</b> والصق فيه المفتاح بنفسك.</li>
 <li>أخبرني، فأرفع إصداراً يُفعّل المتغير الجديد.</li></ol>
 <small class="muted">المفتاح لا يُكتب في المحادثة ولا في المستودع. وإذن درايف يبقى كما هو: التطبيق لا يرى إلا الملف الذي تختاره بنفسك.</small></div>`)}
Object.assign(A,{
 rd_gpick:d=>rdDrivePick(d.id||S.rdB,d.k||'pdf'),
 rd_gget:d=>{const b=rdB(d.id);if(!b)return;const k=d.k||'pdf',fid=(b.src||{})[k==='pdf'?'gid':'gaid'];if(fid)rdDriveGet(b.id,k,fid,b.t,0,'')},
 rd_gsetup:()=>sheetRdGsetup()});
{const _c=rdReaderCard;rdReaderCard=function(b){let h=_c.apply(this,arguments);const H=rdHas()[b.id]||{},src=b.src||{};
 if(!H.pdf)h=h.replace(/(<button class="btn g w" data-act="rd_pdfadd"[^>]*>[^<]*<\/button>)/,src.gid?`<button class="btn w" data-act="rd_gget" data-id="${b.id}" data-k="pdf">⬇ نزّل الكتاب من درايف إلى هذا الجهاز</button><div class="rdrc2">$1</div>`:`<div class="rdrc2">$1<button class="btn g w" data-act="rd_gpick" data-id="${b.id}" data-k="pdf">📁 اختر من درايف</button></div>`);
 if(!H.aud)h=h.replace(/(<button class="btn g w" data-act="rd_audadd"[^>]*>[^<]*<\/button>)/,src.gaid?`<button class="btn s w" data-act="rd_gget" data-id="${b.id}" data-k="aud">⬇ نزّل الصوت من درايف</button><div class="rdrc2">$1</div>`:`<div class="rdrc2">$1<button class="btn g w" data-act="rd_gpick" data-id="${b.id}" data-k="aud">📁 من درايف</button></div>`);
 return h}}
