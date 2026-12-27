/* v2.85: الكتب متعددة الأجزاء (اختيار يحيى أ، 27 ديسمبر) وعدد الصفحات من الملف نفسه.
   b.vols=[{t,pg,cur,st:''|'now'|'done',rpos,aud}] و b.vk الجزء الحالي. b.pg و b.cur للكتاب مجموع الأجزاء، فتبقى الإحصاءات كما هي.
   الملفات والتظليل والعلامات لكل جزء بمفتاح id~vN، والقارئ والمشغّل يعملان على الجزء بتبديل حقوله مؤقتاً (RDV.full) ثم إعادتها. */
const RDV={id:'',n:0,full:false};
const rdVols=b=>b&&Array.isArray(b.vols)&&b.vols.length>1?b.vols:null;
const rdVk=id=>(RDV.id===id&&RDV.n)?id+'~v'+RDV.n:id;
function rdVolAgg(b){const V=rdVols(b);if(!V)return;b.pg=V.every(v=>+v.pg)?V.reduce((s,v)=>s+(+v.pg||0),0):(V.reduce((s,v)=>s+(+v.pg||0),0)||b.pg||0);
 b.cur=V.reduce((s,v)=>s+(v.st==='done'?(+v.pg||+v.cur||0):(+v.cur||0)),0);delete b.rpos;b.aud=null;if(!b.vk||b.vk>V.length)b.vk=1}
function rdVolOff(){if(!RDV.id)return;const b=rdB(RDV.id),V=rdVols(b);if(RDV.full&&V){const v=V[RDV.n-1];if(v){v.rpos=b.rpos||v.rpos||null;v.cur=Math.max(+v.cur||0,+b.cur||0);if(+b.pg)v.pg=+b.pg;v.aud=b.aud||v.aud||null;if(v.cur&&v.st!=='done')v.st='now'}}
 const full=RDV.full;RDV.id='';RDV.n=0;RDV.full=false;if(full&&V){rdVolAgg(b);prefsSave()}}
function rdVolKey(b,n){if(RDV.full&&RDV.id===b.id&&RDV.n===n)return;if(RDV.full)rdVolOff();RDV.id=b.id;RDV.n=n;RDV.full=false}
function rdVolOn(b,n){const V=rdVols(b);if(!V)return;n=Math.min(Math.max(1,+n||b.vk||1),V.length);if(RDV.full&&RDV.id===b.id&&RDV.n===n)return;rdVolOff();const v=V[n-1];
 RDV.id=b.id;RDV.n=n;RDV.full=true;b.vk=n;b.rpos=v.rpos||null;b.cur=+v.cur||0;b.pg=+v.pg||0;b.aud=v.aud||null}
const rdVolName=(b,n)=>{const v=(rdVols(b)||[])[n-1]||{};return 'الجزء '+n+(v.t?': '+v.t:'')};
/* مفاتيح التخزين على الجهاز */
const rdVkKey=k=>{const m=/^(pdf|aud):(.+)$/.exec(k||'');return m&&RDV.n&&m[2]===RDV.id?m[1]+':'+rdVk(m[2]):k};
{const g=rdFGet,p=rdFPut,d=rdFDel;rdFGet=function(k){return g.call(this,rdVkKey(k))};rdFPut=function(k,v){const kk=rdVkKey(k);const r=p.call(this,kk,v);try{if(/^pdf:/.test(kk)&&v&&v.blob)rdPgFromBlob(kk,v.blob)}catch(e){}return r};rdFDel=function(k){return d.call(this,rdVkKey(k))}}
const rdHasRaw=()=>{try{return JSON.parse(localStorage.getItem('rdHas')||'{}')}catch(e){return {}}};
rdHas=function(){const H=rdHasRaw();if(RDV.id&&RDV.n){const x=H[rdVk(RDV.id)];if(x)H[RDV.id]=x;else delete H[RDV.id]}return H};
rdHasSet=function(id,k,v){const rid=rdVk(id),H=rdHasRaw();H[rid]=H[rid]||{};if(v)H[rid][k]=v;else delete H[rid][k];if(!Object.keys(H[rid]).length)delete H[rid];try{localStorage.setItem('rdHas',JSON.stringify(H))}catch(e){}
 try{if(v){const b=rdB(id);if(b){b.src=b.src||{};const f=k==='pdf'?'eb':'ab';if(!b.src[f]){b.src[f]=1;prefsSave()}}}}catch(e){}};
{const a=rdAnn,m=rdBm;rdAnn=function(id){return a.call(this,rdVk(id))};rdBm=function(id){return m.call(this,rdVk(id))}}

/* عدد الصفحات من ملف PDF نفسه، بلا ذكاء ولا كتابة يدوية */
async function rdPgFromBlob(key,blob){try{const m=/^pdf:(.+?)(?:~v(\d+))?$/.exec(key);if(!m)return;const P=await pdfJs(),doc=await P.getDocument({data:await blob.arrayBuffer(),disableFontFace:true}).promise,n=doc.numPages;try{doc.destroy()}catch(e){}
 const b=rdB(m[1]);if(!b||!n)return;if(m[2]){const V=rdVols(b),v=V&&V[+m[2]-1];if(!v||+v.pg)return;v.pg=n;if(RDV.full&&RDV.id===b.id&&RDV.n===+m[2])b.pg=n;else rdVolAgg(b)}else{if(+b.pg)return;b.pg=n}
 prefsSave();toast('✓ عدد الصفحات من الملف: '+n);if(S.tab==='learn'&&!document.querySelector('#rdr'))render()}catch(e){}}

/* القارئ والمشغّل والجلسات والفوائد على الجزء */
{const r=A.rd_read,l=A.rd_listen,pg=A.rd_pg,ses=A.rd_ses,sv=A.rd_save;
 A.rd_read=function(d){const b=rdB(d.id);if(rdVols(b))rdVolOn(b,d.v||b.vk);return r.apply(this,arguments)};
 A.rd_listen=function(d){const b=rdB(d.id);if(rdVols(b))rdVolOn(b,d.v||b.vk);return l.apply(this,arguments)};
 A.rd_pg=function(d){const b=rdB(d.id);if(!rdVols(b))return pg.apply(this,arguments);rdVolOn(b,b.vk);const x=pg.apply(this,arguments);if(RDV.full&&!document.querySelector('#sheet .rdfin'))rdVolOff();render();return x};
 A.rd_ses=function(d){const b=rdB(d.id);const x=ses.apply(this,arguments);try{if(rdVols(b)&&S.rdT&&S.rdT.bid===b.id&&!S.rdT.v){S.rdT.v=b.vk||1;rdTSave()}}catch(e){}return x};
 A.rd_save=function(d){const T=S.rdT,b=T&&rdB(T.bid),v=T&&T.v;if(b&&v&&rdVols(b))rdVolOn(b,v);const n0=rdSt().s.length;const x=sv.apply(this,arguments);try{if(v){const L=rdSt().s;if(L.length>n0)L[L.length-1].v=v}}catch(e){}
  if(RDV.full&&!(b&&b.pg&&b.cur>=b.pg))rdVolOff();return x}}
{const o=rdOpen;rdOpen=async function(id){const r=await o.apply(this,arguments);try{if(RDV.full&&RDV.id===id&&S.rdT&&S.rdT.bid===id){S.rdT.v=RDV.n;rdTSave()}}catch(e){}return r}}
{const L=rdListen;rdListen=function(id){const r=L.apply(this,arguments);try{if(RDV.full&&RDV.id===id&&S.rdT&&S.rdT.bid===id){S.rdT.v=RDV.n;rdTSave()}}catch(e){}return r}}
{const f=sheetRdFin;sheetRdFin=function(id){const b=rdB(id),V=rdVols(b);if(!V)return f.apply(this,arguments);const n=RDV.full&&RDV.id===id?RDV.n:(b.vk||1),v=V[n-1];
 if(v){v.st='done';if(+v.pg)v.cur=+v.pg}if(RDV.full)rdVolOff();const nx=V.findIndex(x=>x.st!=='done');if(nx>=0){b.vk=nx+1;rdVolAgg(b);prefsSave();toast('✓ أنهيت '+rdVolName(b,n)+'، والتالي '+rdVolName(b,nx+1));render();return}
 rdVolAgg(b);prefsSave();return f.apply(this,arguments)}}
{const fw=rdAnnFw;rdAnnFw=function(a,bid){const had=!!a.fw,it=fw.apply(this,arguments);try{if(it&&!had&&RDV.id===bid&&RDV.n){it.ref=it.ref||{};it.ref.vol=String(RDV.n);save()}}catch(e){}return it}}
{const c=rdCap;rdCap=function(b,text){const V=rdVols(b);if(!V)return c.apply(this,arguments);if(rdEnsureSub(b))prefsSave();const v=V[(b.vk||1)-1]||{};
 sheetCapture(null,{field:LP_LIB,notebook:LP_BKS,topic:b.top||rdTop(b),text:text||'',type:'كتاب',ref:{author:b.aut||'',title:b.t||'',vol:String(b.vk||1),page:v.cur?String(v.cur):''}})}}

/* صفحة الكتاب: شريط الأجزاء، والقارئ على الجزء المختار */
function rdVolStrip(b){const V=rdVols(b);if(!V)return '';const k=b.vk||1,v=V[k-1]||{};
 return `<div class="card rdvols"><div class="rdvh"><b>📚 ${V.length} أجزاء</b><small>${esc(rdVolName(b,k))}${v.pg?' · ص '+(+v.cur||0)+' من '+v.pg:''}</small></div><div class="rdvc">${V.map((x,i)=>`<button type="button" class="rdvb ${i+1===k?'on':''} ${x.st||''}" data-act="rd_vsel" data-id="${b.id}" data-n="${i+1}"><b>ج${i+1}</b><small>${x.st==='done'?'✓':x.cur?(x.pg?Math.round(x.cur*100/x.pg)+'%':'◐'):x.pg?x.pg+' ص':'—'}</small></button>`).join('')}</div></div>`}
A.rd_vsel=d=>{const b=rdB(d.id);if(!b)return;b.vk=+d.n||1;prefsSave();render()};
{const v=rdView;rdView=function(){try{if(RDV.full&&!document.querySelector('#rdr')&&!document.querySelector('#rdau'))rdVolOff();const b=S.rdB&&rdB(S.rdB);if(b&&rdVols(b)){if(!RDV.full)rdVolKey(b,b.vk||1)}else if(!RDV.full){RDV.id='';RDV.n=0}}catch(e){}return v.apply(this,arguments)}}
{const bv=rdBookView;rdBookView=function(b0){let h=bv.apply(this,arguments);try{const b=b0||rdB(S.rdB);if(!b)return h;
  if(rdVols(b)){const s=rdVolStrip(b),i=h.indexOf('<div class="card rdrc');if(i>=0)h=h.slice(0,i)+s+h.slice(i);else h=s+h;h=h.replace('الكتاب في التطبيق</b>','الكتاب في التطبيق · '+esc(rdVolName(b,b.vk||1))+'</b>')}
  const H=rdHasRaw()[rdVk(b.id)];if(H&&H.pdf&&!(rdVols(b)?+(rdVols(b)[(b.vk||1)-1]||{}).pg:+b.pg)){S.rdPgChk=S.rdPgChk||{};const key='pdf:'+rdVk(b.id);if(!S.rdPgChk[key]){S.rdPgChk[key]=1;rdFGet('pdf:'+b.id).then(f=>{if(f&&f.blob)rdPgFromBlob(key,f.blob)}).catch(()=>{})}}}catch(e){}return h}}

/* صفحة الإضافة والتعديل: «عدد الأجزاء» وأسطرها */
function rdVolRows(n,V){let h='';for(let i=0;i<n;i++){const v=(V||[])[i]||{};h+=`<div class="rdvr"><b>ج${i+1}</b><input class="f rdv_t" placeholder="عنوان الجزء (اختياري)" value="${esc(v.t||'')}"><input class="f rdv_p" inputmode="numeric" placeholder="الصفحات" value="${v.pg||''}"></div>`}return h}
{const e=sheetRdEdit;sheetRdEdit=function(id){const r=e.apply(this,arguments);try{const pg=$('#rd_pgs');if(!pg)return r;const b=id?rdB(id):null,V=rdVols(b),n=V?V.length:1,row=pg.parentNode&&pg.parentNode.parentNode;
  const box=document.createElement('div');box.className='rdvedit';box.innerHTML=`<label class="l rdlh">عدد الأجزاء <small class="muted">(للكتب في مجلدات)</small></label><input id="rd_nv" class="f" inputmode="numeric" value="${n}"><div id="rd_vrows">${n>1?`<small class="muted">إن تركت صفحات جزء فارغة تُحسب من ملفه حين تضيفه</small>`+rdVolRows(n,V):''}</div>`;
  if(row&&row.parentNode)row.parentNode.insertBefore(box,row.nextSibling);else pg.insertAdjacentElement('afterend',box);if(V){pg.value=b.pg||'';pg.readOnly=true;pg.title='مجموع صفحات الأجزاء'}}catch(x){}return r}}
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='rd_nv')return;const n=Math.min(60,Math.max(1,parseInt(String(t.value).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))||1)),box=$('#rd_vrows');if(!box)return;
 const cur=[...box.querySelectorAll('.rdvr')].map(r=>({t:r.querySelector('.rdv_t').value,pg:r.querySelector('.rdv_p').value}));box.innerHTML=n>1?`<small class="muted">إن تركت صفحات جزء فارغة تُحسب من ملفه حين تضيفه</small>`+rdVolRows(n,cur):'';const pg=$('#rd_pgs');if(pg){pg.readOnly=n>1}});
{const s=rdBSave;rdBSave=function(){const nv=$('#rd_nv'),rows=[...document.querySelectorAll('#rd_vrows .rdvr')].map(r=>({t:r.querySelector('.rdv_t').value.trim(),pg:rdNum(r.querySelector('.rdv_p').value)})),F=S.rdF||{},R=rdSt(),ids=new Set(R.b.map(b=>b.id));
 if(RDV.full)rdVolOff();const x=s.apply(this,arguments);try{const b=F.id?rdB(F.id):R.b.find(y=>!ids.has(y.id));if(!b||!nv)return x;const n=rows.length;
  if(n>1){const old=b.vols||[];b.vols=rows.map((r,i)=>Object.assign({cur:0,st:''},old[i]||{},{t:r.t,pg:r.pg||(old[i]||{}).pg||0}));if(!old.length&&+b.cur){b.vols[0].cur=+b.cur;b.vols[0].st='now'}rdVolAgg(b)}
  else if(b.vols){const v0=b.vols[0]||{};delete b.vols;delete b.vk;b.pg=+v0.pg||b.pg;b.cur=+v0.cur||b.cur}prefsSave()}catch(e){}return x}}
