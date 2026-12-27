/* اختيار ملف الكتاب من درايف (v2.77، الخيار «د» الذي اعتمده يحيى): نافذة الاختيار من Google (Picker) بإذن drive.file نفسه،
   فيُنزَّل الملف إلى الجهاز، ويُحفظ معرّفه في الكتاب، فينزل على أي جهاز آخر بضغطة دون اختيار جديد.
   مفتاح النافذة في متغير البيئة GOOGLE_PICKER_KEY في Vercel وحده، لا في المستودع العام، ومعرّف التطبيق رقم المشروع من معرّف العميل. */
const RDG={cfg:null,gapi:null};
async function rdGcfg(){if(RDG.cfg)return RDG.cfg;const j=await aiJ('gcfg',{});RDG.cfg={key:j.key||'',app:String(CFG.GOOGLE_CLIENT_ID||'').split('-')[0]};return RDG.cfg}
function rdGapi(){return RDG.gapi||(RDG.gapi=new Promise((ok,no)=>{const go=()=>window.gapi.load('picker',{callback:ok,onerror:()=>no(new Error('picker'))});if(window.gapi)return go();const s=document.createElement('script');s.src='https://apis.google.com/js/api.js';s.onload=go;s.onerror=()=>{RDG.gapi=null;no(new Error('تعذّر تحميل نافذة درايف'))};document.head.appendChild(s)}))}
const RD_GMIME={pdf:'application/pdf',aud:'audio/mpeg,audio/mp4,audio/x-m4a,audio/m4a,audio/aac,audio/ogg,audio/wav,audio/x-m4b'};
async function rdDrivePick(id,kind,cb){const b=cb?null:rdB(id);if(!cb&&!b)return;let c;try{c=await rdGcfg()}catch(e){toast('تعذّر: '+(e.message||e));return}if(!c.key){sheetRdGsetup();return}
 try{await dAuth();await rdGapi()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}
 let par='';if(kind==='pdf'){try{par=await dBooks()}catch(e){}}
 const P=google.picker;const v=new P.DocsView(P.ViewId.DOCS).setMimeTypes(RD_GMIME[kind]).setIncludeFolders(true).setSelectFolderEnabled(false).setMode(P.DocsViewMode.LIST);if(par){try{v.setParent(par)}catch(e){}}
 const pk=new P.PickerBuilder().addView(v).addView(new P.DocsView(P.ViewId.DOCS).setMimeTypes(RD_GMIME[kind]).setOwnedByMe(true)).setOAuthToken(DRV.tok).setDeveloperKey(c.key).setAppId(c.app).setLocale('ar').setTitle(kind==='pdf'?(par?'مستودع كتب PDF · اختر الكتاب':'اختر ملف PDF للكتاب'):'اختر ملف الكتاب الصوتي')
  .setCallback(async d=>{if(d.action!==P.Action.PICKED)return;const f=(d.docs||[])[0];if(!f)return;if(typeof cb==='function'){cb(f);return}await rdDriveGet(id,kind,f.id,f.name,f.sizeBytes,f.url)}).build();pk.setVisible(true)}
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
 <li>من «Credentials ← Create credentials ← API key» أنشئ مفتاحاً، ثم قيّده: «Website restrictions» بالموقعين <b>https://mustawda-alfawaid.vercel.app/*</b> و<b>https://docs.google.com/*</b>، و«API restrictions» بـGoogle Picker API وGoogle Drive API.</li>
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

/* v2.81: صفحة «إضافة كتاب» وتعديله بالطريقة نفسها: زرّا «أضف كتاب PDF» و«أضف كتاباً صوتياً» بشعاري المصدرين، والاختيار يظهر تحت الزر داخل الصفحة نفسها.
   الملف المختار يُحفظ مع حفظ الكتاب، والرابط الخارجي باقٍ مطوياً لمن يريده. وإصلاح: تعديل الكتاب كان يمحو معرّف درايف المحفوظ. */
function rdPendChip(k){const p=(S.rdPend||{})[k];if(!p)return '';return `<div class="rdpch"><span>✓ ${esc(String(p.name||'ملف').slice(0,40))}${p.size?' · '+rdMB(+p.size):''}${p.gid?' · من درايف':' · من جهازك'}</span><button class="ib" data-act="rd_pendx" data-k="${k}">${ic('x')}</button></div>`}
function rdEdSrcHTML(b){const H=b&&b.id?(rdHas()[b.id]||{}):{},row=k=>{const has=k==='pdf'?H.pdf:H.aud;return `<div class="rdesrc" id="rd_es_${k}">${has?`<div class="rdpch"><span>✓ ${k==='pdf'?'ملف PDF':'الكتاب الصوتي'} محفوظ على هذا الجهاز</span></div>`:`${rdAddBtnIn(k)}<div class="rdsrcin" id="rd_sin_${k}" hidden><button class="btn g" data-act="rd_pendgo" data-k="${k}" data-s="dev">${RD_DEVSVG} من جهازك</button><button class="btn g" data-act="rd_pendgo" data-k="${k}" data-s="gd">${RD_GDSVG} من Google Drive</button></div><div id="rd_pc_${k}">${rdPendChip(k)}</div>`}</div>`};
 return `<label class="l">الكتاب في التطبيق</label>${row('pdf')}${row('aud')}<input type="file" id="rd_npdff" accept="application/pdf,.pdf" style="display:none"><input type="file" id="rd_naudf" accept="audio/*,.mp3,.m4a,.m4b" style="display:none">`}
function rdAddBtnIn(k){const pdf=k==='pdf';return `<button type="button" class="btn g w rdadd" data-act="rd_srcin" data-k="${k}"><span class="rdaddt">${pdf?'📄 أضف كتاب PDF':'🎧 أضف كتاباً صوتياً'}</span><span class="rdaddi">${RD_DEVSVG}${RD_GDSVG}</span></button>`}
function rdPendShow(k){const c=$('#rd_pc_'+k);if(c)c.innerHTML=rdPendChip(k);const b=$('#rd_sin_'+k);if(b)b.hidden=true}
{const _e=sheetRdEdit;sheetRdEdit=function(id){S.rdPend={};const r=_e.apply(this,arguments);try{const pdf=$('#rd_pdf'),au=$('#rd_aul');if(pdf&&au){const b=id?rdB(id):null,has=!!(pdf.value||au.value);
  const box=document.createElement('div');box.className='rdedx';box.innerHTML=rdEdSrcHTML(b)+`<details class="rdlnkx"${has?' open':''}><summary>رابط خارجي للكتاب (اختياري)</summary></details>`;
  pdf.parentNode.insertBefore(box,pdf);const d=box.querySelector('details');d.appendChild(pdf);d.appendChild(au)}}catch(e){}return r}}
Object.assign(A,{
 rd_srcin:d=>{const b=$('#rd_sin_'+d.k);if(b)b.hidden=!b.hidden},
 rd_pendgo:d=>{const k=d.k;if(d.s==='dev'){const f=$(k==='pdf'?'#rd_npdff':'#rd_naudf');if(f)f.click();return}
  rdDrivePick('',k,f=>{(S.rdPend=S.rdPend||{})[k]={gid:f.id,name:f.name,size:f.sizeBytes,url:f.url};rdPendShow(k)})},
 rd_pendx:d=>{if(S.rdPend)delete S.rdPend[d.k];rdPendShow(d.k)}});
document.addEventListener('change',e=>{const t=e.target;if(!t||(t.id!=='rd_npdff'&&t.id!=='rd_naudf'))return;const f=t.files&&t.files[0];t.value='';if(!f)return;const k=t.id==='rd_npdff'?'pdf':'aud';
 if(k==='pdf'&&!/pdf$/i.test(f.type||'')&&!/\.pdf$/i.test(f.name||'')){toast('اختر ملف PDF');return}(S.rdPend=S.rdPend||{})[k]={file:f,name:f.name,size:f.size};rdPendShow(k)});
{const _s=rdBSave;rdBSave=function(){const R=rdSt(),F=S.rdF||{},ids=new Set(R.b.map(b=>b.id)),old=F.id?Object.assign({},(rdB(F.id)||{}).src||{}):{},P=S.rdPend||{};
 const r=_s.apply(this,arguments);try{const b=F.id?rdB(F.id):R.b.find(x=>!ids.has(x.id));if(!b)return r;b.src=b.src||{};
  ['gid','gaid'].forEach(k=>{if(old[k]&&!b.src[k])b.src[k]=old[k]});
  const go=async()=>{for(const k of ['pdf','aud']){const p=P[k];if(!p)continue;if(p.file)await rdAddFile(b.id,k,p.file);else if(p.gid)await rdDriveGet(b.id,k,p.gid,p.name,p.size,p.url)}};
  if(P.pdf||P.aud)go().catch(e=>toast('تعذّر حفظ الملف: '+(e.message||e)));S.rdPend={};prefsSave()}catch(e){}return r}}

/* v2.84: على الآيفون والآيباد تمنع ميزة منع التتبع في Safari نافذة اختيار Google (تحتاج ملفات تعريف ارتباط لطرف ثالث)،
   فيفتح خيار «من Google Drive» تطبيق «الملفات» مباشرة مع إرشاد إلى موقع Google Drive فيه (اختيار يحيى أ). وتبقى النافذة على الأجهزة الأخرى. */
const RD_IOS=(()=>{try{return typeof BIO_IS_IOS!=='undefined'?!!BIO_IS_IOS:/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}catch(e){return false}})();
const RD_IOSHINT='في نافذة الملفات: «تصفّح» ← «المواقع» ← Google Drive، ثم اختر الملف. (إن لم يظهر Google Drive: «⋯» ← «تعديل» وفعّله، ويلزم أن يكون تطبيق Google Drive مثبتاً)';
{const _p=rdDrivePick;rdDrivePick=async function(id,kind,cb){if(!RD_IOS)return _p.apply(this,arguments);
 const f=$(cb?(kind==='pdf'?'#rd_npdff':'#rd_naudf'):(kind==='pdf'?'#rd_pdff':'#rd_audf'));if(!cb)S.rdB=id;toast('اختر Google Drive من «المواقع» في نافذة الملفات');if(f)f.click()}}
{const _s=sheetRdSrc;sheetRdSrc=function(id,k){const r=_s.apply(this,arguments);try{if(RD_IOS){const b=document.querySelector('#sheet .rdsrcr[data-s=gd] small');if(b)b.textContent='على الآيفون يُفتح تطبيق «الملفات»، فاختر منه Google Drive في «المواقع»'}}catch(e){}return r}}
{const _e=rdEdSrcHTML;rdEdSrcHTML=function(){let h=_e.apply(this,arguments);if(RD_IOS)h=h.replace(/(<div class="rdsrcin" id="rd_sin_(pdf|aud)" hidden>[\s\S]*?<\/button><\/div>)/g,'$1').replace(/<div class="rdsrcin" id="rd_sin_(pdf|aud)" hidden>/g,'<div class="rdsrcin" id="rd_sin_$1" hidden data-ios="1">');return h}}
