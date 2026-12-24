/* نسخ مؤرخة واسترجاع (v2.34)
   كل نسخة ملف مضغوط في درايف: «معين المعرفة ← نسخ مؤرخة»، فيه الفوائد والإعدادات وبيانات الأقسام (لا المالية، فلها جداولها).
   خانات يومية بأرقام أيام الشهر (يُكتب فوق خانة اليوم نفسه في الشهر التالي، فيبقى آخر شهر دون حذف أي ملف)، ونسخة لكل شهر تبقى دائماً.
   الاسترجاع خاص بهذا التطبيق: لا يقبل إلا ملفاً يحمل توقيعه، ويعرض قبل أي تغيير ما سيُضاف ويتغير ويُحذف.
   «العودة الكاملة» تحفظ أولاً نسخة «قبل الاسترجاع» من حالتك، فإن تعذّر حفظها لم يُمسّ شيء. */
const SNAP_APP='mustawda-alfawaid',SNAP_DIR='نسخ مؤرخة';
const RS={files:null,busy:false,snap:null,name:'',msg:'',dir:''};
const snapGz=()=>typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined';
const snapRow=i=>{const r=row(i);delete r.user_id;return r};
function snapBuild(){const items=(VAULT.open?S.items:S.items.filter(i=>!isVault(i))).map(snapRow);
 return {app:SNAP_APP,kind:'snapshot',v:1,ver:APP_VER,at:new Date().toISOString(),vault:!!VAULT.open,n:items.length,items,prefs:JSON.parse(JSON.stringify(PREFS))}}
async function snapBlob(o){const t=JSON.stringify(o);if(!snapGz())return {b:new Blob([t],{type:'application/json'}),ext:'.json'};
 return {b:await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).blob(),ext:'.json.gz'}}
async function snapDir(){if(RS.dir)return RS.dir;RS.dir=await dMkdir(SNAP_DIR,await dFolder());return RS.dir}
/* درايف لا يُظهر الملف الجديد في البحث فوراً، فيُحفظ معرّف كل نسخة على الجهاز ويُحدَّث الملف نفسه (v2.39) */
const snapIds=()=>{try{return JSON.parse(localStorage.getItem('snap_ids')||'{}')}catch(e){return {}}};
const snapIdSet=(n,id)=>{const m=snapIds();if(id)m[n]=id;else delete m[n];try{localStorage.setItem('snap_ids',JSON.stringify(m))}catch(e){}};
async function snapPatch(id,blob){const r=await fetch('https://www.googleapis.com/upload/drive/v3/files/'+id+'?uploadType=media',{method:'PATCH',headers:{...dh(),'content-type':'application/octet-stream'},body:blob});if(r.status===404)return false;if(!r.ok)throw new Error('تعذّر تحديث النسخة ('+r.status+')');return true}
async function snapFindId(name){const c=snapIds()[name];if(c)return c;const dir=await snapDir(),q=name.replace(/'/g,"\\'");const ex=await dFind(`name='${q}' and '${dir}' in parents and trashed=false`);if(ex.length){snapIdSet(name,ex[0].id);return ex[0].id}return ''}
async function snapPut(name,blob){let id=await snapFindId(name);
 if(id){if(await snapPatch(id,blob))return id;snapIdSet(name,'');id=''}
 const j=await dUpload(new Blob([blob],{type:'application/octet-stream'}),name,await snapDir());if(j&&j.id)snapIdSet(name,j.id);return j&&j.id}
let SNAP_RUN=null;
function snapSave(kind){if(SNAP_RUN)return SNAP_RUN;SNAP_RUN=snapSave1(kind).finally(()=>{SNAP_RUN=null});return SNAP_RUN}
async function snapSave1(kind){const o=snapBuild(),{b,ext}=await snapBlob(o),d=new Date();
 if(kind==='pre'){const hm=String(d.getHours()).padStart(2,'0')+'-'+String(d.getMinutes()).padStart(2,'0');return snapPut('قبل الاسترجاع '+ymd(d)+' '+hm+ext,b)}
 await snapPut('يومي '+String(d.getDate()).padStart(2,'0')+ext,b);
 const mo=ymd(d).slice(0,7),mn='شهري '+mo+ext;if(!(await snapFindId(mn)))await snapPut(mn,b);
 localStorage.setItem('snap_last',String(Date.now()));try{const e=$('#snaplt');if(e)e.textContent=snapLastTxt()}catch(e){}}
/* النسخة المؤرخة مع النسخ الاحتياطي المعتاد، مرة كل نصف ساعة على الأكثر */
{const _db=driveBackup;driveBackup=async function(manual){await _db(manual);try{if(manual||Date.now()-(+localStorage.getItem('snap_last')||0)>30*60e3)await snapSave()}catch(e){console.error(e);if(manual)toast('حُفظت النسخة، وتعذّرت النسخة المؤرخة: '+(e.message||e))}}}

/* قراءة ملف نسخة والتحقق أنه من هذا التطبيق */
async function snapRead(blob){const u=new Uint8Array(await blob.slice(0,2).arrayBuffer());let t;
 if(u[0]===0x1f&&u[1]===0x8b){if(!snapGz())throw new Error('هذا المتصفح لا يفك الملفات المضغوطة');t=await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text()}else t=await blob.text();
 let d;try{d=JSON.parse(t)}catch(e){throw new Error('الملف ليس نسخة صالحة')}
 if(d&&d.app===SNAP_APP&&d.kind==='snapshot'&&Array.isArray(d.items))return {items:d.items.map(unrow),prefs:d.prefs||null,at:d.at,ver:d.ver,vault:!!d.vault,old:false};
 const arr=Array.isArray(d)?d:(d&&Array.isArray(d.rows)?d.rows:null);
 if(arr&&arr.length&&arr.every(i=>i&&i.id&&i.text!=null&&('field' in i||'notebook' in i)))return {items:arr.map(unrow),prefs:null,at:d.exported_at||'',ver:'',vault:arr.some(isVault),old:true};
 throw new Error('هذا الملف ليس نسخة من «معين المعرفة»، فلا يُسترجع منه')}
function snapDiff(sn){const vOK=VAULT.open,cur=S.items.filter(i=>vOK||!isVault(i)),cm=new Map(cur.map(i=>[i.id,i])),sm=new Map();
 sn.items.forEach(i=>{if(i&&i.id&&(vOK||!isVault(i)))sm.set(i.id,i)});
 const add=[],chg=[],del=[];sm.forEach((i,id)=>{const c=cm.get(id);if(!c)add.push(i);else if(sig(c)!==sig(i))chg.push(i)});
 cur.forEach(i=>{if(!sm.has(i.id)&&(!isVault(i)||sn.vault))del.push(i)});
 const pr=!!sn.prefs&&JSON.stringify(sn.prefs)!==JSON.stringify(PREFS);return {add,chg,del,pr,n:sm.size}}

const rsDate=s=>{try{return new Date(s).toLocaleString('ar-AE',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return s||''}};
const rsKind=n=>/^شهري/.test(n)?'🗓 شهرية':/^قبل الاسترجاع/.test(n)?'🛟 قبل استرجاع':/^يومي/.test(n)?'📅 يومية':'📦 قديمة (الفوائد فقط)';
async function rsList(){const dir=await snapDir(),top=await dFolder();
 const q=encodeURIComponent(`('${dir}' in parents or ('${top}' in parents and name='فوائد.json')) and trashed=false and mimeType!='application/vnd.google-apps.folder'`);
 const r=await fetch('https://www.googleapis.com/drive/v3/files?pageSize=100&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime,size)&q='+q,{headers:dh()});if(!r.ok)throw new Error('تعذّر جلب قائمة النسخ ('+r.status+')');
 const seen=new Set();RS.files=((await r.json()).files||[]).filter(f=>{if(seen.has(f.name))return false;seen.add(f.name);return true})}
function sheetRestore(){const F=RS.files,sn=RS.snap;
 if(sn){const D=snapDiff(sn),none=!D.add.length&&!D.chg.length&&!D.del.length&&!D.pr;
  openSheet(`<div class="hd"><button class="ib" data-act="rs_back" aria-label="رجوع">${ic('chev')}</button><h2>⏪ ${esc(rsKind(RS.name))}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
  <div class="card"><b>${esc(sn.at?rsDate(sn.at):RS.name)}</b><div class="spnote" style="margin-top:2px">${sn.ver?'الإصدار '+esc(sn.ver)+' · ':''}${D.n} فائدة${sn.old?' · نسخة قديمة فيها الفوائد وحدها':''}${!VAULT.open?' · الرفوف الخاصة مقفلة فلا تُمسّ':''}</div>
   <div class="kv"><span>➕ فوائد ليست عندك الآن</span><b>${D.add.length}</b></div>
   <div class="kv"><span>✎ فوائد تغيّرت بعد النسخة</span><b>${D.chg.length}</b></div>
   <div class="kv"><span>🗑 فوائد أُضيفت بعد النسخة</span><b>${D.del.length}</b></div>
   <div class="kv"><span>⚙️ الإعدادات وبيانات الأقسام</span><b>${sn.prefs?(D.pr?'تختلف':'مطابقة'):'ليست في النسخة'}</b></div></div>
  ${none?'<div class="emp">هذه النسخة مطابقة لحالتك الآن، فلا شيء يُسترجع.</div>':`
  ${D.add.length?`<div class="card"><b>➕ أضف الناقص فقط</b><div class="spnote" style="margin-top:2px">يعيد ${D.add.length} فائدة غير موجودة، ولا يغيّر شيئاً موجوداً ولا يحذفه.</div><button class="btn w" style="margin-top:8px" data-act="rs_add" ${RS.busy?'disabled':''}>أضف ${D.add.length} فائدة</button></div>`:''}
  <div class="card"><b>⏪ العودة الكاملة إلى هذه النسخة</b><div class="spnote" style="margin-top:2px">${[D.add.length?'يعيد '+D.add.length+' فائدة':'',D.chg.length?'ويرجع '+D.chg.length+' إلى صيغتها يومها':'',D.del.length?'ويحذف '+D.del.length+' أُضيفت بعدها':'',D.pr?'ويعيد الإعدادات وبيانات الأقسام':''].filter(Boolean).join('، ')}. وقبل ذلك تُحفظ نسخة «قبل الاسترجاع» من حالتك الآن، فتستطيع التراجع منها.</div><button class="btn g w" style="margin-top:8px" data-act="rs_full" ${RS.busy?'disabled':''}>عُد إلى هذه النسخة</button></div>`}
  ${RS.msg?`<div class="spnote">${esc(RS.msg)}</div>`:''}`);return}
 openSheet(`<div class="hd"><h2>⏪ استرجاع واستيراد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote" style="margin-top:0">نسخ «معين المعرفة» المؤرخة في درايف بتواريخها. اختر نسخة لترى ما سيتغير قبل أي استرجاع.</p>
 ${F===null?`<div class="emp">${RS.msg?esc(RS.msg):'يجلب النسخ من درايف…'}</div>`:F.length?`<div class="card" style="padding:4px 12px">${F.map(f=>`<div class="kv" data-act="rs_pick" data-id="${f.id}" data-n="${esc(f.name)}" style="cursor:pointer"><span><b style="font-weight:600">${esc(rsDate(f.modifiedTime))}</b><br><small class="muted">${esc(rsKind(f.name))} · ${fmtMB(+f.size||0)}</small></span><span>‹</span></div>`).join('')}</div>`:'<div class="emp">لا نسخ مؤرخة بعد. تُحفظ أول نسخة مع النسخ الاحتياطي التالي.</div>'}
 <div class="card"><b>📥 استيراد من تطبيق آخر</b><div class="spnote" style="margin-top:2px">يُقرأ الملف على جهازك، وترى قبل الاستيراد كل دفتر وما فيه من جديد ومكرر.</div>
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn g" data-act="rs_anb"><img class="appic" src="/img/ic-anote.png" alt="">من أوسم نوت</button><button class="btn g" data-act="rs_enex"><img class="appic" src="/img/ic-evernote.png" alt="">من إيفرنوت</button></div>
 <div class="spnote" style="margin-top:8px">أوسم نوت: ملف النسخة الاحتياطية ‎(.anb أو .zip). إيفرنوت: ملف التصدير ‎(.enex) أو zip فيه ملفات enex.</div>
 <button class="grlnk" style="margin-top:6px" data-act="rs_file">ملف آخر: نسخة «معين المعرفة» أو Google Keep أو Markdown وTXT وHTML</button>
 <input type="file" id="rs_f" style="display:none"></div>`)}
async function rsOpen(){RS.snap=null;RS.files=null;RS.msg='';sheetRestore();try{await dAuth();await rsList()}catch(e){RS.files=null;RS.msg='تعذّر الوصول إلى درايف: '+(e.message||e)}sheetRestore()}
async function rsAddIds(L){const ids=L.map(i=>i.id);try{for(let k=0;k<ids.length;k+=200)await sb.from('fawaid_tomb').delete().in('id',ids.slice(k,k+200))}catch(e){}}
Object.assign(A,{
 imp:()=>rsOpen(),rs_open:()=>rsOpen(),
 rs_back:()=>{RS.snap=null;RS.msg='';sheetRestore()},
 rs_pick:async d=>{RS.msg='يقرأ النسخة…';try{const r=await fetch(DF+'/'+d.id+'?alt=media',{headers:dh()});if(!r.ok)throw new Error('تعذّر تنزيل النسخة ('+r.status+')');RS.snap=await snapRead(await r.blob());RS.name=d.n;RS.msg='';sheetRestore()}catch(e){toast(e.message||String(e))}},
 rs_add:async()=>{const sn=RS.snap;if(!sn||RS.busy)return;const D=snapDiff(sn);if(!D.add.length)return;if(!confirm('إضافة '+D.add.length+' فائدة من هذه النسخة، دون تغيير أي شيء موجود؟'))return;
  RS.busy=true;try{D.add.forEach(i=>S.items.push(i));await rsAddIds(D.add);save();render();toast('✓ استُرجعت '+D.add.length+' فائدة');RS.snap=null;closeSheet()}finally{RS.busy=false}},
 rs_full:async()=>{const sn=RS.snap;if(!sn||RS.busy)return;const D=snapDiff(sn);
  if(!confirm('العودة الكاملة إلى نسخة '+(sn.at?rsDate(sn.at):RS.name)+':\n'+[D.add.length?'• إعادة '+D.add.length+' فائدة':'',D.chg.length?'• إرجاع '+D.chg.length+' فائدة إلى صيغتها يومها':'',D.del.length?'• حذف '+D.del.length+' فائدة أُضيفت بعدها':'',D.pr?'• إعادة الإعدادات وبيانات الأقسام':''].filter(Boolean).join('\n')+'\n\nستُحفظ قبلها نسخة «قبل الاسترجاع» من حالتك الآن. متابعة؟'))return;
  RS.busy=true;RS.msg='يحفظ نسخة من حالتك الآن…';sheetRestore();
  try{await dAuth();await snapSave('pre')}catch(e){RS.busy=false;RS.msg='';sheetRestore();toast('لم يُسترجع شيء: تعذّر حفظ نسخة «قبل الاسترجاع» ('+(e.message||e)+')');return}
  try{const sm=new Map(sn.items.filter(i=>i&&i.id&&(VAULT.open||!isVault(i))).map(i=>[i.id,i])),delIds=new Set(D.del.map(i=>i.id));
   S.items=S.items.filter(i=>!delIds.has(i.id)&&!sm.has(i.id)).concat([...sm.values()]);
   if(sn.prefs&&D.pr){const keep={fbLast:PREFS.fbLast};PREFS=Object.assign({libs:[],shelves:{},subs:{}},JSON.parse(JSON.stringify(sn.prefs)),keep);await prefsSave()}
   await rsAddIds(D.add);save();render();RS.snap=null;closeSheet();toast('✓ عُدتَ إلى نسخة '+(sn.at?new Date(sn.at).toLocaleDateString('ar-AE',{day:'numeric',month:'long'}):RS.name))}
  catch(e){toast('تعذّر الاسترجاع: '+(e.message||e))}finally{RS.busy=false;RS.msg=''}}});
