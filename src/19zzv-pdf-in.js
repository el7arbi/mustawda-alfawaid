/* ——— 3.34: إضافة PDF من الهاتف بلا نافذة «الملفات» (طلب يحيى 31 ديسمبر 2026: «فعل الطرق الممكنة كلها») ———
   أ) اختصار «PDF إلى معين» من زر المشاركة: يطلب من الخادم رابط رفع مؤقتاً برمز خاص به (لا تُحفظ إلا بصمته)، ثم يرفع الملف إلى مخزن انتظار خاص (pdfin).
   ب) تطبيق Google Drive.  ج) البريد إلى نفسه، ينقله سكربت في حساب يحيى.
   ما يصل بالاختصار ينتظر حتى يختار يحيى مكانه: «وارد الكتب» للكتب، أو أي صفحة تطلب ملفاً (19zzw). لا يُنقل وحده إلى الكتب، فقد يكون كشف حساب أو شهادة.
   وعند الحفظ في درايف يُتحقق من حجم الملف، ثم تُحذف النسخة العابرة. */
const PDI={L:[],at:0,on:null,busy:0};
const pdiName=n=>{const m=String(n).match(/^(\d+)_(.*)\.pdf$/);if(!m||m[2]==='x')return 'ملف PDF';try{return new TextDecoder().decode(Uint8Array.from(atob(m[2].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))||'ملف PDF'}catch(e){return 'ملف PDF'}};
const pdiN=n=>lpCn(n,'ملف','ملفان','ملفات','ملفاً');
async function pdiLoad(force){if(!cloud||!user||(!force&&Date.now()-PDI.at<45e3))return;PDI.at=Date.now();
 try{const {data,error}=await sb.storage.from('pdfin').list(user.id,{limit:50,sortBy:{column:'name',order:'asc'}});if(error)return;const L=(data||[]).filter(f=>/\.pdf$/.test(f.name)&&f.metadata).map(f=>({k:f.name,n:pdiName(f.name),s:+f.metadata.size||0,t:+f.name.split('_')[0]||0}));
  const ch=L.map(x=>x.k).join()!==PDI.L.map(x=>x.k).join();PDI.L=L;if(ch&&(S.tab==='home'||S.stSec==='pdf'))setRefresh2()}catch(e){}}
function setRefresh2(){const a=document.activeElement;if(document.querySelector('#sheet.on')||(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)))return;render()}
const pdiBlob=async k=>{const {data,error}=await sb.storage.from('pdfin').download(user.id+'/'+k);if(error||!data)throw new Error('تعذّر تنزيل الملف');return new Blob([data],{type:'application/pdf'})};
async function pdiRm(k){const {error}=await sb.storage.from('pdfin').remove([user.id+'/'+k]);if(error)throw error;PDI.L=PDI.L.filter(x=>x.k!==k)}
/* إلى «وارد الكتب» في درايف. ولا تُحذف النسخة العابرة قبل التحقق من وصول الملف بحجمه */
async function pdiMove(auto,one){if(PDI.busy||!PDI.L.length)return 0;PDI.busy=1;let n=0,dup=0,er='';
 try{await dAuth();if(!DRV.full)throw new Error('امنح التطبيق إذن درايف الكامل عند الربط');await elLoad();const box=await dInbox();
  for(const f of PDI.L.filter(x=>!one||x.k===one)){try{const b=await pdiBlob(f.k);let had=null;const C=EL.F.filter(x=>x.size===b.size&&x.sha);if(C.length){const h=await elSha(b);had=C.find(x=>x.sha===h)}
    if(had)dup++;else{const nm=(f.n==='ملف PDF'?'ملف من الهاتف '+finDM(f.t)+' '+String(f.t).slice(-4):f.n)+'.pdf',j=await dUpload(b,nm,box);const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(j.id)+'?fields=size',{headers:dh()}),z=r.ok?+(await r.json()).size:0;if(z!==b.size)throw new Error('لم يكتمل الحفظ في درايف');n++}
    await pdiRm(f.k)}catch(e){er=e.message||String(e)}}
 }catch(e){er=e.message||String(e)}
 PDI.busy=0;if(n||dup){EL.t=0;RPB.files=null}
 if(n)toast('📥 حُفظ '+pdiN(n)+' في «وارد الكتب»'+(dup?'، و'+pdiN(dup)+' موجود في مكتبتك من قبل':''));else if(dup)toast('موجود في مكتبتك من قبل، فلم يُحفظ ثانية');if(er&&!auto)toast('تعذّر: '+er);
 if(document.querySelector('#sheet.on .pdil'))PDI.L.length?sheetPdi():closeSheet();setRefresh2();return n}
/* ما استُعمل في صفحة يبقى في القائمة بعلامته، ولا يعود إلى التنبيه */
const pdiUsed=()=>{try{return JSON.parse(localStorage.getItem('pdiU')||'[]')}catch(e){return []}};
const pdiMark=k=>{try{localStorage.setItem('pdiU',JSON.stringify([...new Set(pdiUsed().concat(k))].slice(-60)))}catch(e){}};
const pdiNew=()=>{const U=pdiUsed();return PDI.L.filter(f=>!U.includes(f.k))};
const pdiBar=()=>{const L=pdiNew();return L.length?`<button type="button" class="qcsh pdib" data-act="pdi_open"><span>📄</span><span><b>وصل من هاتفك ${pdiN(L.length)}</b><small>اختر مكانه: وارد الكتب، أو أدوات PDF، أو أي صفحة تطلب ملفاً</small></span></button>`:''};
{const _q=qcShareBar;qcShareBar=function(){return pdiBar()+_q.apply(this,arguments)}}
function sheetPdi(){const U=pdiUsed();openSheet(`<div class="hd"><h2>📄 ملفات من هاتفك</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 ${PDI.L.length?`<div class="card pdil">${PDI.L.map(f=>`<div class="pdir"><div class="stx"><b>${esc(f.n)}</b><small>${fmtSize(f.s)}${U.includes(f.k)?' · ✓ استُعمل':''}</small></div><div class="pdia"><button type="button" class="btn g" data-act="pdi_save" data-k="${esc(f.k)}">📥 وارد الكتب</button><button type="button" class="btn g" data-act="pdi_lab" data-k="${esc(f.k)}">✂️ أدوات PDF</button><button type="button" class="ib" data-act="pdi_del" data-k="${esc(f.k)}" aria-label="حذف">${ic('trash')}</button></div></div>`).join('')}</div><p class="spnote">وفي أي صفحة تطلب ملفاً (كشف حساب، أو شهادة، أو مادة برنامج) تجد هذه الملفات في نافذة الاختيار.</p>`:'<div class="emp"><b>لا ملفات تنتظر</b></div>'}
 <button class="btn g w" data-act="pdi_help">📲 طرق إضافة PDF من الهاتف</button>`)}
const pdiUrl=()=>CFG.SUPABASE_URL+'/functions/v1/pdf-in';
/* صفحة الطرق الثلاث */
function sheetPdiHelp(tok){const cp=(v,t)=>`<button type="button" class="btn g pdic" data-act="sh_cp" data-v="${esc(v)}">${t}</button>`,mail=(user&&user.email)||'بريدك';
 openSheet(`<div class="hd"><h2>📲 إضافة PDF من الهاتف</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <p class="spnote">تبدأ كلها من زر المشاركة في واتساب أو غيره، دون تطبيق «الملفات». ثم تختار الملف من داخل معين في أي صفحة تطلب PDF.</p>
 ${tok?`<div class="card pdik"><b>رمزك السري</b><small>يظهر الآن مرة واحدة. ضعه في الاختصار، ولا ترسله لأحد ولا في أي محادثة.</small><code>${esc(tok)}</code>${cp(tok,'نسخ الرمز')}</div>`:''}
 <details class="obg pd pdis" ${tok||PDI.on===false?'open':''}><summary class="obgh"><span>أ) اختصار «PDF إلى معين»</span><small>${PDI.on?'✓ له رمز':'يُعدّ مرة واحدة'} ⌄</small></summary>
  <p>بعد الإعداد: مشاركة ← «PDF إلى معين». حتى 50 ميغابايت للملف.</p>
  <button type="button" class="btn ${PDI.on?'g':''} w" data-act="pdi_new">${PDI.on?'أنشئ رمزاً جديداً (يُبطل القديم)':'🔑 أنشئ رمز الاختصار'}</button>
  <ol><li>افتح تطبيق «الاختصارات» ← ＋ ← سمِّه «PDF إلى معين».</li>
  <li>اضغط ⓘ ← فعّل «إظهار في ورقة المشاركة»، واترك من الأنواع «ملفات PDF» و«الملفات» فقط.</li>
  <li>أضف الإجراء «الحصول على محتويات عنوان URL» <small>(Get Contents of URL)</small>، وضع العنوان: ${cp(pdiUrl(),'نسخ العنوان')}<br>ثم «إظهار المزيد»: الطريقة <b>POST</b>، ونص الطلب <b>JSON</b>، وأضف حقلين نصيين:<br><code>t</code> قيمته رمزك السري.<br><code>n</code> قيمته المتغير «مدخل الاختصار»، ثم اضغط المتغير نفسه واختر «الاسم».</li>
  <li>أضف الإجراء نفسه مرة ثانية، وضع في خانة العنوان المتغير الناتج من الإجراء الأول («محتويات عنوان URL»). ثم الطريقة <b>PUT</b>، ونص الطلب <b>ملف</b>، واختر له «مدخل الاختصار».</li>
  <li>أضف «إظهار الإشعار» واكتب: وصل إلى معين ✓</li></ol></details>
 <details class="obg pd pdis"><summary class="obgh"><span>ب) تطبيق Google Drive</span><small>بلا إعداد ⌄</small></summary>
  <ol><li>من واتساب: اضغط على الملف مطولاً ← مشاركة ← Drive.</li><li>اختر المجلد: «مكتبة يحيى الحربي الإلكترونية ← 📥 وارد الكتب»، ثم احفظ.</li><li>في معين: قراءاتي ← أضف كتاب PDF ← من Google Drive، أو أدوات PDF ← من مكتبتي في درايف.</li></ol></details>
 <details class="obg pd pdis"><summary class="obgh"><span>ج) البريد</span><small>خلال نحو 10 دقائق ⌄</small></summary>
  <ol><li>مشاركة ← Gmail، وأرسل الملف من بريدك إلى بريدك نفسه: ${cp(mail,'نسخ البريد')}</li><li>يُنقل المرفق إلى «وارد الكتب» وحده، وتبقى رسالتك كما هي.</li></ol><p>حتى 25 ميغابايت للرسالة.</p></details>`)}
async function pdiProbe(){if(PDI.on!==null||!cloud||!user)return;try{const {data,error}=await sb.rpc('pdf_token_on');if(!error)PDI.on=!!data}catch(e){}}
Object.assign(A,{
 pdi_open:()=>sheetPdi(),pdi_help:async()=>{await pdiProbe();sheetPdiHelp('')},
 pdi_save:(d,el)=>{if(el){el.disabled=true;el.textContent='يحفظ…'}return pdiMove(0,d.k).then(()=>{if(el&&el.isConnected){el.disabled=false;el.textContent='📥 وارد الكتب'}})},
 pdi_del:async d=>{const f=PDI.L.find(x=>x.k===d.k);if(!f||!confirm('حذف «'+f.n+'» من ملفات الانتظار؟ لم يُحفظ في درايف بعد.'))return;try{await pdiRm(d.k);PDI.L.length?sheetPdi():closeSheet();setRefresh2()}catch(e){toast('تعذّر الحذف: '+(e.message||e))}},
 pdi_lab:async d=>{const f=PDI.L.find(x=>x.k===d.k);if(!f||LAB.busy)return;toast('يجهّز الملف…');try{const b=await pdiBlob(d.k),t=S.stSec==='pdf'?labToolDef():null,F=new File([b],f.n+'.pdf',{type:'application/pdf'});pdiMark(d.k);closeSheet();if(!t){labReset();LAB.tool=''}LAB.files=t&&t.multi?LAB.files.concat(F):[F];S.tab='studio';S.stSec='pdf';render();window.scrollTo(0,0);if(!t)toast('اختر الأداة، والملف جاهز فيها')}catch(e){toast(e.message||String(e))}},
 pdi_new:async()=>{if(PDI.on&&!confirm('الرمز الجديد يُبطل القديم، فيتوقف الاختصار حتى تضع فيه الرمز الجديد. متابعة؟'))return;
  try{const tok=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join(''),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');const {error}=await sb.rpc('pdf_token_set',{p_hash:h});if(error)throw error;PDI.on=true;sheetPdiHelp(tok)}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}}});
/* أبوابها: أدوات PDF، واختيار ملف الكتاب، وإعدادات الخدمات */
const pdiLnk='<button type="button" class="lnk pdiln" data-act="pdi_help">📲 لا يفتح الهاتف ملفاتك؟ طرق أخرى للإضافة</button>';
{const _p=labPicker;labPicker=function(acc){const h=_p.apply(this,arguments);return /pdf/.test(acc)?h.replace(/(<button type="button" class="btn g w lbxd"[\s\S]*?<\/button>)/,'$1'+pdiLnk):h}}
{const _v=vLabTools;vLabTools=function(){return (S.stSec==='pdf'?pdiBar():'')+_v.apply(this,arguments)}}
{const _s=sheetRdSrc;sheetRdSrc=function(id,k){const r=_s.apply(this,arguments);if(k==='pdf'){const b=document.querySelector('#sheet .rdsrc');if(b)b.insertAdjacentHTML('afterend',pdiLnk)}return r}}
{const _c=shareSetCard;shareSetCard=function(){return _c.apply(this,arguments)+'<div class="card"><b>📄 إضافة PDF من الهاتف</b><div class="muted" style="font-size:14px;line-height:1.8;margin:4px 0 10px">ثلاث طرق من زر المشاركة، دون تطبيق «الملفات».</div><button type="button" class="btn g w" data-act="pdi_help">الطرق وخطواتها</button></div>'}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>pdiLoad(),2500)});setTimeout(()=>pdiLoad(),6000);setInterval(()=>{if(!document.hidden)pdiLoad()},12e4);
