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
/* v2.80: زر واحد لكل نوع (اقتراح يحيى): «أضف كتاب PDF» و«أضف كتاباً صوتياً»، عليه شعارا المصدرين، ويفتح اختيار المصدر */
const RD_GDSVG='<svg class="gdl" viewBox="0 0 87.3 78" aria-hidden="true"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>';
const RD_DEVSVG='<svg class="gdl" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>';
function rdAddBtn(b,k){const pdf=k==='pdf';return `<button class="btn g w rdadd" data-act="rd_src" data-id="${b.id}" data-k="${k}"><span class="rdaddt">${pdf?'📄 أضف كتاب PDF':'🎧 أضف كتاباً صوتياً'}</span><span class="rdaddi">${RD_DEVSVG}${RD_GDSVG}</span></button>`}
function sheetRdSrc(id,k){const pdf=k==='pdf';openSheet(`<div class="hd"><h2>${pdf?'📄 أضف كتاب PDF':'🎧 أضف كتاباً صوتياً'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="rdsrc"><button class="card rdsrcr" data-act="rd_srcgo" data-id="${id}" data-k="${k}" data-s="dev"><span class="rdsrci">${RD_DEVSVG}</span><span><b>من جهازك</b><small>${pdf?'الملفات أو iCloud أو أي ملف محفوظ':'الملفات أو iCloud، بصيغة mp3 أو m4a أو m4b'}</small></span>${ic('chev')}</button>
 <button class="card rdsrcr" data-act="rd_srcgo" data-id="${id}" data-k="${k}" data-s="gd"><span class="rdsrci">${RD_GDSVG}</span><span><b>من Google Drive</b><small>يرى التطبيق الملف الذي تختاره وحده، ويمكن تنزيله على جهازك الآخر بضغطة</small></span>${ic('chev')}</button></div>
 <small class="muted">يُحفظ الملف على هذا الجهاز ولا يُرفع إلى التطبيق، وتظليلك وملاحظاتك وموضع قراءتك تظهر على كل أجهزتك.</small>`)}
Object.assign(A,{rd_src:d=>sheetRdSrc(d.id,d.k||'pdf'),
 rd_srcgo:d=>{const k=d.k||'pdf';closeSheet();if(d.s==='dev'){S.rdB=d.id;const f=$(k==='pdf'?'#rd_pdff':'#rd_audf');if(f)f.click();return}rdDrivePick(d.id,k)}});
{const _c=rdReaderCard;rdReaderCard=function(b){let h=_c.apply(this,arguments);const H=rdHas()[b.id]||{},src=b.src||{};
 if(!H.pdf)h=h.replace(/<button class="btn g w" data-act="rd_pdfadd"[^>]*>[^<]*<\/button>/,(src.gid?`<button class="btn w" data-act="rd_gget" data-id="${b.id}" data-k="pdf">⬇ نزّل الكتاب من درايف إلى هذا الجهاز</button>`:'')+rdAddBtn(b,'pdf'));
 if(!H.aud)h=h.replace(/<button class="btn g w" data-act="rd_audadd"[^>]*>[^<]*<\/button>/,(src.gaid?`<button class="btn s w" data-act="rd_gget" data-id="${b.id}" data-k="aud">⬇ نزّل الصوت من درايف</button>`:'')+rdAddBtn(b,'aud'));
 return h}}
