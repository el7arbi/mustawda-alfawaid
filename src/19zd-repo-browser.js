/* v2.89: «مستودع كتب PDF» داخل التطبيق بإذن درايف الكامل (اختيار يحيى ب، 27 ديسمبر).
   «من Google Drive» لملفات PDF يعرض كتب المستودع داخل التطبيق على كل الأجهزة، والآيفون منها، بلا نافذة Google ولا «الملفات».
   الكتاب المختار من أصل المستودع يُنقل إلى قسمه ويُسمّى «العنوان - المؤلف»، والنسخ القديمة تُنقل إلى مجلد «للحذف» داخل المستودع. */
const DRV_DEL_N='للحذف',DRV_IN_N='📥 وارد الكتب';
/* v2.90: «📥 وارد الكتب» (اختيار يحيى أ): تُوضع فيه الكتب الجديدة، وينقلها التطبيق منه إلى أقسامها. وأصل المستودع يُعامل معاملته للكتب القديمة */
async function dInbox(){const root=await dBooks();const M=rdRepoSecIds();if(M[DRV_IN_N])return M[DRV_IN_N];const id=await dMkdir(DRV_IN_N,root);M[DRV_IN_N]=id;try{localStorage.setItem('drive_bsec',JSON.stringify(M))}catch(e){}return id}
const RPB={files:null,root:'',secs:{},q:'',tab:'new',cb:null,id:'',busy:0};
async function dDelFolder(){const root=await dBooks();const M=rdRepoSecIds();if(M[DRV_DEL_N])return M[DRV_DEL_N];const id=await dMkdir(DRV_DEL_N,root);M[DRV_DEL_N]=id;try{localStorage.setItem('drive_bsec',JSON.stringify(M))}catch(e){}return id}
async function dMoveTo(fid,to){const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?fields=parents',{headers:dh()});if(!r.ok)return false;const j=await r.json();const rm=(j.parents||[]).filter(x=>x!==to).join(',');
 const p=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?addParents='+to+(rm?'&removeParents='+rm:'')+'&fields=id',{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body:'{}'});return p.ok}
/* النسخة القديمة إلى «للحذف» بدل سلة درايف، حين يكون الإذن كاملاً */
{const t=rdRepoTrashOld;rdRepoTrashOld=async function(b,fid){if(!DRV.full)return t.apply(this,arguments);try{const s0=b&&b.src;if(!s0||!s0.gid||!s0.gup||s0.gid===fid||!dReady())return;const ok=await dMoveTo(s0.gid,await dDelFolder());if(ok)toast('📦 نُقلت النسخة القديمة إلى «'+DRV_DEL_N+'» في المستودع')}catch(e){}}}
async function rpbLoad(){await dAuth();RPB.root=await dBooks();try{await dBooksSecsAll()}catch(e){}try{RPB.inbox=await dInbox()}catch(e){RPB.inbox=''}RPB.secs=rdRepoSecIds();const ids=[RPB.root].concat(Object.entries(RPB.secs).filter(([n])=>n!==DRV_DEL_N).map(x=>x[1]));
 const q="("+ids.map(i=>"'"+i+"' in parents").join(' or ')+") and mimeType='application/pdf' and trashed=false";let L=[],tok='';
 for(let k=0;k<6;k++){const r=await fetch('https://www.googleapis.com/drive/v3/files?pageSize=200&orderBy=modifiedTime desc&fields=nextPageToken,files(id,name,size,parents,modifiedTime,webViewLink)&q='+encodeURIComponent(q)+(tok?'&pageToken='+tok:''),{headers:dh()});if(!r.ok)throw new Error('درايف '+r.status);const j=await r.json();L=L.concat(j.files||[]);tok=j.nextPageToken;if(!tok)break}
 const nm={};Object.entries(RPB.secs).filter(([n])=>n!==DRV_IN_N).forEach(([n,i])=>nm[i]=n);RPB.files=L.map(f=>({id:f.id,name:f.name,size:+f.size||0,url:f.webViewLink||'',sec:(f.parents||[]).map(p=>nm[p]).find(Boolean)||'',isNew:(f.parents||[]).some(p=>p===RPB.root||(RPB.inbox&&p===RPB.inbox))}))}
function rpbList(){if(!RPB.files)return `<div class="rpbe">… يقرأ المستودع</div>`;const q=RPB.q.trim();let L=RPB.files.filter(f=>RPB.tab==='new'?f.isNew:true);if(q)L=L.filter(f=>f.name.includes(q)||(f.sec||'').includes(q));
 const used=new Set(rdSt().b.map(b=>(b.src||{}).gid).filter(Boolean));
 if(!L.length)return `<div class="rpbe">${RPB.tab==='new'?'لا كتب جديدة. ضع كتبك في «'+(typeof EL!=='undefined'&&EL.lib?EL_N+' ← '+DRV_IN_N:DRV_ROOT_N+' ← '+DRV_BOOKS_N+' ← '+DRV_IN_N)+'» من درايف، ثم عد هنا.':'لا نتائج'}</div>`;
 return L.slice(0,120).map(f=>`<button type="button" class="rpbr" data-act="rpb_pick" data-f="${f.id}"><span class="rpbi">📄</span><span class="rpbt"><b>${esc(f.name.replace(/\.pdf$/i,''))}</b><small>${f.isNew?'جديد في «'+DRV_IN_N+'»':esc(f.sec||'')}${f.size?' · '+rdMB(f.size):''}${used.has(f.id)?' · في قراءاتي':''}</small></span></button>`).join('')}
function rpbHTML(){return `<div class="rpb" id="rpb"><div class="rpbh"><b>📚 ${DRV_BOOKS_N}</b><button type="button" class="lnk" data-act="rpb_x">إغلاق</button></div>
 <div class="rpbtabs"><button type="button" class="chip ${RPB.tab==='new'?'on':''}" data-act="rpb_tab" data-k="new">الجديد ${RPB.files?'· '+RPB.files.filter(f=>f.isNew).length:''}</button><button type="button" class="chip ${RPB.tab==='all'?'on':''}" data-act="rpb_tab" data-k="all">كل المستودع ${RPB.files?'· '+RPB.files.length:''}</button><button type="button" class="lnk" data-act="rpb_re">↻ حدّث</button></div>
 <div class="searchbar">${ic('search')}<input id="rpb_q" type="search" placeholder="ابحث بالعنوان أو القسم" value="${esc(RPB.q)}"></div><div class="rpbl" id="rpb_l">${rpbList()}</div>
 <small class="muted">تختار الكتاب فينزل إلى هذا الجهاز، ويُنقل من «${DRV_IN_N}» إلى قسمه باسم «العنوان - المؤلف».${RD_IOS?'':' <button type="button" class="lnk" data-act="rpb_picker">تصفّح درايف كله</button>'}</small></div>`}
function rpbPaint(){const l=$('#rpb_l');if(l)l.innerHTML=rpbList();const w=$('#rpb');if(w){const t=w.querySelector('.rpbtabs');if(t)t.outerHTML=rpbHTML().match(/<div class="rpbtabs">[\s\S]*?<\/div>/)[0]}}
async function rpbOpen(id,cb){RPB.id=id||'';RPB.cb=cb||null;RPB.q='';RPB.tab='new';const old=$('#rpb');if(old)old.remove();
 const host=cb?($('#rd_pc_pdf')||$('#rd_es_pdf')):null;if(host){host.insertAdjacentHTML('afterend',rpbHTML());setTimeout(()=>{try{$('#rpb').scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}},50)}
 else openSheet(`<div class="hd"><h2>📚 ${DRV_BOOKS_N}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>${rpbHTML().replace('<button type="button" class="lnk" data-act="rpb_x">إغلاق</button>','')}`);
 try{if(!RPB.files)await rpbLoad();else rpbLoad().then(rpbPaint).catch(()=>{});rpbPaint();if(RPB.files&&!RPB.files.some(f=>f.isNew)){RPB.tab='all';rpbPaint()}}catch(e){const l=$('#rpb_l');if(l)l.innerHTML=`<div class="rpbe">تعذّر فتح المستودع: ${esc(e.message||e)}</div>`}}
{const _p=rdDrivePick;rdDrivePick=async function(id,kind,cb){if(kind!=='pdf')return _p.apply(this,arguments);try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}if(!DRV.full)return _p.apply(this,arguments);return rpbOpen(id,cb)}}
Object.assign(A,{
 rpb_x:()=>{const w=$('#rpb');if(w)w.remove()},
 rpb_tab:d=>{RPB.tab=d.k;rpbPaint()},
 rpb_re:async()=>{RPB.files=null;rpbPaint();try{await rpbLoad()}catch(e){toast('تعذّر: '+(e.message||e))}rpbPaint()},
 rpb_picker:()=>{const id=RPB.id,cb=RPB.cb;A.rpb_x();closeSheet();const full=DRV.full;DRV.full=false;Promise.resolve(rdDrivePick(id,'pdf',cb)).finally(()=>{DRV.full=full})},
 rpb_pick:async d=>{const f=(RPB.files||[]).find(x=>x.id===d.f);if(!f)return;const cb=RPB.cb,id=RPB.id;if(cb){cb({id:f.id,name:f.name,sizeBytes:f.size,url:f.url});A.rpb_x();return}
  closeSheet();await rdDriveGet(id,'pdf',f.id,f.name,f.size,f.url);RPB.files=null}});
document.addEventListener('input',e=>{if(!e.target||e.target.id!=='rpb_q')return;RPB.q=e.target.value;const l=$('#rpb_l');if(l)l.innerHTML=rpbList()});
/* بالإذن الكامل لا يتكرر الكتاب على الآيفون، فلا حاجة إلى «الملفات» لكتب درايف */
{const _s=sheetRdSrc;sheetRdSrc=function(id,k){const r=_s.apply(this,arguments);try{if(RD_IOS&&k==='pdf'&&localStorage.getItem('drive_ok2')){const b=document.querySelector('#sheet .rdsrcr[data-s=gd] small');if(b)b.textContent='يفتح «'+DRV_BOOKS_N+'» داخل التطبيق'}}catch(e){}return r}}
try{HLP.rdadd.v=5;HLP.rdadd.steps[2]=['الملف','ضع كتبك في درايف داخل «'+DRV_ROOT_N+' ← '+DRV_BOOKS_N+'». ثم «📄 أضف كتاب PDF ← من Google Drive» يعرض كتب المستودع داخل التطبيق، فاختر الكتاب، فينقله التطبيق إلى قسمه ويسمّيه «العنوان - المؤلف». أو أضف الملف من جهازك فتُرفع نسخته إلى قسمه.'];
 HLP.rdadd.warn=HLP.rdadd.warn.filter(x=>!/على الآيفون يُرفع الكتاب المختار/.test(x)&&!/على الآيفون يفتح «الملفات»/.test(x));
 HLP.rdadd.warn.push('أول ربط بعد التحديث يطلب منك Google الموافقة على إذن درايف الكامل، وقد يقول «لم تتحقق Google من هذا التطبيق»: اضغط «متقدم» ثم «الانتقال إلى التطبيق». وإن لم تمنح الإذن الكامل يعمل التطبيق بالطريقة القديمة.');
 HLP.rdadd.hidden.push('في المستودع مجلد «'+DRV_DEL_N+'»: تنقل إليه التطبيق النسخ القديمة بدل حذفها، فتحذفها أنت متى شئت.','تبويب «كل المستودع» يعرض كتب الأقسام كلها، فتربط أي كتاب منها بكتاب في قراءاتي.');
 HLP.rdbook.v=4;HLP.rdbook.hidden=HLP.rdbook.hidden.map(x=>x.replace('بزر «⬇ نزّل الكتاب من درايف».','بزر «⬇ نزّل الكتاب من درايف». والنسخ القديمة تذهب إلى «'+DRV_DEL_N+'» في المستودع.'))}catch(e){}

/* النقل من «وارد الكتب» أو أصل المستودع إلى القسم */
{const f0=rdRepoFile;rdRepoFile=async function(id,fid){try{const b=rdB(id);if(!b||!fid||!dReady()||!DRV.full)return f0.apply(this,arguments);const root=await dBooks(),inb=await dInbox().catch(()=>'');
 const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?fields=parents,name',{headers:dh()});if(!r.ok)return;const j=await r.json();const from=(j.parents||[]).filter(p=>p===root||(inb&&p===inb));if(!from.length)return;
 const sec=await dBooksSec(b);if(!sec||from.includes(sec))return;const nm=rdRepoName(b,0);
 const p=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?addParents='+sec+'&removeParents='+from.join(',')+'&fields=id,parents,name',{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({name:nm})});
 if(p.ok)toast(sec===root?'✓ سُمّي «'+nm.replace(/\.pdf$/,'').slice(0,40)+'»، وبقي في أصل المستودع لأن تخصصه بلا قسم':'📁 نُقل إلى قسم '+rdRepoSec(b)+' باسم «'+nm.replace(/\.pdf$/,'').slice(0,40)+'»')}catch(e){}}}
try{HLP.rdadd.v=6;HLP.rdadd.steps[2]=['الملف','ضع كتبك في درايف داخل «'+DRV_ROOT_N+' ← '+DRV_BOOKS_N+' ← '+DRV_IN_N+'». ثم «📄 أضف كتاب PDF ← من Google Drive» يعرضها في تبويب «الجديد» داخل التطبيق، فاختر الكتاب، فينقله التطبيق إلى قسمه ويسمّيه «العنوان - المؤلف»، ويبقى «وارد الكتب» فارغاً. أو أضف الملف من جهازك فتُرفع نسخته إلى قسمه.'];
 HLP.reading.v=4;HLP.reading.hidden=HLP.reading.hidden.map(x=>x.replace('والمستودع مقسوم بأقسام مكتبتك','وفي المستودع «'+DRV_IN_N+'» للكتب الجديدة، وهو مقسوم بأقسام مكتبتك'))}catch(e){}
