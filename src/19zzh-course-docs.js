/* ——— ملفات الدورة (3.19، ملاحظة يحيى 30 ديسمبر 2026) ———
   بعض الدورات معها مواد مكتوبة أو عروض. تُربط بصفحة الدورة وتُقرأ منها، والملف باقٍ في درايف: لا يُحفظ هنا إلا معرّفه واسمه.
   ١) ما في مجلد الدورة يُجمع وحده عند الاستيراد، وما خارجه يُضاف بالاختيار ملفاً أو مجلداً (أوراق بعض الدورات في مجلد مجاور لمقاطعها).
   ٢) PDF وملفات جوجل تُعرض صفحاتها داخل التطبيق. وWord وبوربوينت يُعرض نصهما، والأصل بشكله وصوره في درايف. وما سواها يُفتح في درايف.
   ٣) الفائدة المأخوذة من ملف تحمل اسمه وصفحته مصدراً، و«لخّصه» يمر بالتلخيص الذكي القائم (19zi) ويُحفظ معه.
   البيانات في lp: docs=[{id,n,t,sz,u,x,p}] (u الوحدة، وx أضافه يحيى من خارج المجلد، وp موضع الوقوف)، وdd مجلدات أضافها، وdq ما أزاله فلا يعود وحده. */
const DC_G='application/vnd.google-apps.',DC_O='application/vnd.openxmlformats-officedocument.';
const DC_Q="mimeType='application/pdf' or mimeType contains '"+DC_O+"' or mimeType='application/msword' or mimeType='application/vnd.ms-powerpoint' or mimeType='application/vnd.ms-excel' or mimeType='"+DC_G+"document' or mimeType='"+DC_G+"presentation' or mimeType='"+DC_G+"spreadsheet' or mimeType='text/plain' or mimeType='application/rtf' or mimeType='text/rtf'";
const DC_K={pdf:['PDF','pdf'],docx:['Word','doc'],pptx:['عرض','ppt'],gdoc:['Google','doc'],gsl:['عرض','ppt'],txt:['نص','txt'],doc:['Word','doc'],ppt:['عرض','ppt'],xls:['Excel','xls'],rtf:['نص','txt']};
const dcKind=t=>{t=String(t||'');return t==='application/pdf'?'pdf':t===DC_O+'wordprocessingml.document'?'docx':t===DC_O+'presentationml.presentation'?'pptx':t.startsWith(DC_O)&&/presentation/.test(t)?'ppt':t.startsWith(DC_O)&&/sheet/.test(t)?'xls':t.startsWith(DC_O)?'doc':t===DC_G+'document'?'gdoc':t===DC_G+'presentation'?'gsl':t===DC_G+'spreadsheet'?'xls':t==='application/msword'?'doc':t==='application/vnd.ms-powerpoint'?'ppt':t==='application/vnd.ms-excel'?'xls':t==='text/plain'?'txt':/\/rtf$/.test(t)?'rtf':''};
const dcIn=k=>['pdf','docx','pptx','gdoc','gsl','txt'].includes(k),dcPdf=k=>k==='pdf'||k==='gdoc'||k==='gsl';
const dcCn=(n,acc)=>lpCn(n,acc?'ملفاً واحداً':'ملف واحد',acc?'ملفين':'ملفان','ملفات','ملفاً');
const dcClean=n=>dvClean(String(n||'').replace(/\.(pdf|docx?|pptx?|ppsx?|xlsx?|rtf|txt)$/i,''));
const dcSz=n=>n<943718?Math.max(1,Math.round(n/1024))+' ك.ب':dvSz(n);
const dcOrig=d=>/^g|xls/.test(d.t)?'https://drive.google.com/open?id='+d.id:dvUrl(d.id);
/* من ملفات درايف إلى صفوف الدورة. cut: ما يُحذف من أول مسار الوحدات، كما في عناوين الحلقات */
const dcRows=(L,cut)=>(L||[]).map(f=>({id:f.id,n:f.n,t:dcKind(f.t),sz:f.sz||0,u:(f.U||[]).slice(cut||0).map(x=>dvClean(x.n)).join(' › ').replace(/\|/g,'¦')})).filter(d=>d.t);
const dcL=p=>p.lp.docs||[];
const DCP={w:{},sc:{}};/* ما قُرئ عند الاستيراد ينتظر حفظ الدورة */
function dcMerge(p,L,x){const H=new Set(dcL(p).map(d=>d.id)),Q=new Set(p.lp.dq||[]);let n=0;p.lp.docs=dcL(p);L.forEach(d=>{if(H.has(d.id)||!x&&Q.has(d.id)||p.lp.docs.length>=600)return;H.add(d.id);p.lp.docs.push(x?Object.assign({},d,{x:1}):d);n++});if(x&&p.lp.dq){const S1=new Set(L.map(d=>d.id));p.lp.dq=p.lp.dq.filter(i=>!S1.has(i));if(!p.lp.dq.length)delete p.lp.dq}return n}
const dcFid=p=>lpDrvFolder(p.lp.url);
/* يجمع ملفات مجلد الدورة وما أضافه يحيى من مجلدات */
async function dcScan(p){const L=[],f=dcFid(p);if(f){const E=dcOwn(p,await dvScan(f));L.push(...dcRows(E.docs,p.lp.cut||0))}for(const g of p.lp.dd||[]){const E=await dvScan(g.id).catch(()=>null);if(E)L.push(...dcRows(E.docs.map(d=>Object.assign({},d,{U:[{n:g.n}].concat(d.U)})),0))}return L}
/* ما لم يختره يحيى من مجلدات عند الاستيراد (sk) لا يعود عند البحث عن الجديد، لا مقاطعه ولا ملفاته */
const dcOwn=(p,E)=>{const K=p.lp.sk||[];if(!K.length)return E;const o=f=>!f.U[0]||!K.includes(f.U[0].id),R=E.filter(o);R.docs=E.docs.filter(o);return R};
const dcSort=(a,b)=>dvCmp(a.n,b.n);
function dcGroups(p){const G={};dcL(p).forEach(d=>(G[d.u||'']=G[d.u||'']||[]).push(d));return Object.keys(G).sort((a,b)=>!a?-1:!b?1:dvCmp(a,b)).map(u=>[u,G[u].sort(dcSort)])}
const dcGet=(pid,id)=>{const p=lpGet(pid);return [p,p&&dcL(p).find(d=>d.id===id)]};
const dcNotes=(pid,id)=>S.items.filter(i=>i.lp&&i.lp.k==='note'&&i.lp.pid===pid&&i.lp.doc===id);

/* ═══ البطاقة ═══ */
function dcRow(p,d){const N=dcNotes(p.id,d.id),s=N.some(x=>x.lp.mat),f=N.filter(x=>!x.lp.mat).length,K=DC_K[d.t]||['ملف','txt'],m=[d.sz?dcSz(d.sz):'',d.p>1&&dcIn(d.t)?'وقفت عند '+(d.t==='pptx'?'شريحة ':'ص ')+d.p:'',f?lpCn(f,'فائدة','فائدتان','فوائد','فائدة'):'',s?'✓ لُخّص':'',dcIn(d.t)?'':'يُفتح في درايف'].filter(Boolean).join(' · ');
 return `<div class="dcr" data-s="${esc(norm(d.n))}"><button type="button" class="dcb" data-act="dc_open" data-p="${p.id}" data-id="${esc(d.id)}"><i class="dct k-${K[1]}">${K[0]}</i><span><b>${esc(dcClean(d.n))}</b>${m?`<small>${esc(m)}</small>`:''}</span></button><button type="button" class="ib dcm" data-act="dc_more" data-p="${p.id}" data-id="${esc(d.id)}" aria-label="خيارات الملف">⋯</button></div>`}
function lpDocsHTML(p){const L=p.lp,f=dcFid(p);
 if(L.docs==null&&f&&DCP.w[f]){const w=DCP.w[f];dcMerge(p,w.L);if(w.cut)L.cut=1;if(w.sk.length)L.sk=w.sk;delete DCP.w[f];setTimeout(save,0)}
 const D=dcL(p),b=S.dcBusy===p.id;if(!f&&!D.length)return '';
 if(L.docs==null&&!b&&dReady()&&DRV.full&&!DCP.sc[p.id]){DCP.sc[p.id]=1;setTimeout(()=>dcRefresh(p.id,1),50)}
 const G=dcGroups(p),one=G.length===1&&!G[0][0],op=S.dcO=S.dcO||{};
 const last=D.filter(d=>d.at).sort((a,b)=>b.at-a.at)[0];
 return `<div class="card lpdocs" data-sdfk="lp:docs" data-sdfd="1" data-sdfs="${esc(D.length?(last?'آخر ما فتحته: '+dcClean(last.n):dcCn(D.length)):b?'يقرأ المجلد…':'لا ملفات بعد')}"><div class="grct"><b>📚 ملفات الدورة${D.length?` (${D.length})`:''}</b><button type="button" class="btn g" data-act="dc_add" data-p="${p.id}">＋ أضف</button></div>
 ${b?`<small class="muted dcw"><span class="elbsp"></span> يقرأ مجلد الدورة…</small>`:''}
 ${D.length>12?`<input class="f dcq" type="search" placeholder="ابحث في أسماء الملفات" aria-label="ابحث في أسماء الملفات">`:''}
 ${D.length?one?G[0][1].map(d=>dcRow(p,d)).join(''):G.map(([u,A2])=>{const k=p.id+'|'+u,o=k in op?op[k]:D.length<=8;return `<details class="dcg" data-dcg="${esc(k)}"${o?' open':''}><summary><b>${esc(u||'ملفات عامة')}</b><small>${dcCn(A2.length)}</small></summary>${A2.map(d=>dcRow(p,d)).join('')}${u&&A2.some(d=>d.x)?`<button type="button" class="lnk dcgx" data-act="dc_gdel" data-p="${p.id}" data-u="${esc(u)}">أزل هذه المجموعة من الدورة</button>`:''}</details>`}).join('')
  :b?'':L.docs==null?`<small class="muted">قد يكون في مجلد الدورة ملفات مكتوبة أو عروض. اجمعها لتقرأها من هنا.</small><button type="button" class="btn g w dcgo" data-act="dc_scan" data-p="${p.id}">🔎 اجمع ملفات المجلد</button>`:'<small class="muted">لا ملفات مكتوبة في مجلد الدورة. وإن كانت في مجلد آخر فاضغط «＋ أضف».</small>'}
 ${D.length&&(f||(L.dd||[]).length)&&!b?`<button type="button" class="lnk dcre" data-act="dc_scan" data-p="${p.id}">↻ ابحث عن ملفات جديدة</button>`:''}</div>`}
/* البرنامج الذي ليس من درايف ولا ملفات له: سطر واحد بدل بطاقة فارغة */
const lpDocsLnk=p=>dcFid(p)||dcL(p).length?'':`<small class="muted lpchk">عندك أوراق أو عرض لهذه الدورة في درايف؟ <a class="lnk" data-act="dc_add" data-p="${p.id}">📚 أضف ملفاتها</a></small>`;
/* في الحلقة: ملفات وحدتها */
function dcEpHTML(p,e){const t=String(e.t||''),D=dcL(p).filter(d=>d.u&&t.startsWith(d.u+' — ')).sort(dcSort);return D.length?`<details class="card dcep"><summary><b>📚 ملفات هذه الوحدة</b><small>${dcCn(D.length)}</small></summary>${D.map(d=>dcRow(p,d)).join('')}</details>`:''}
async function dcRefresh(pid,quiet){const p=lpGet(pid);if(!p||S.dcBusy)return;if(!quiet)try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}
 S.dcBusy=pid;if(S.lpId===pid)render();let n=0,er='';try{n=dcMerge(p,await dcScan(p));save()}catch(e){er=e.message||String(e)}finally{S.dcBusy=''}
 if(S.lpId===pid&&!$('#sheet').classList.contains('on'))render();if(er){if(!quiet)toast('تعذّرت القراءة: '+er)}else if(!quiet)toast(n?'✓ أُضيف '+dcCn(n):'لا ملفات جديدة')}
document.addEventListener('toggle',e=>{const x=e.target;if(x.dataset&&x.dataset.dcg!=null){S.dcO=S.dcO||{};S.dcO[x.dataset.dcg]=x.open}},true);
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.classList||!t.classList.contains('dcq'))return;const q=norm(t.value.trim()),c=t.closest('.card');c.querySelectorAll('.dcr').forEach(r=>{r.hidden=!!q&&!r.dataset.s.includes(q)});c.querySelectorAll('.dcg').forEach(g=>{const n=[...g.querySelectorAll('.dcr')].some(r=>!r.hidden);g.hidden=!n;if(q){if(g._o==null)g._o=g.open;g.open=n}else if(g._o!=null){g.open=g._o;g._o=null}})});

/* ═══ الإضافة من درايف ═══ */
const DCA={pid:'',cur:null,k:null,sel:new Map(),err:'',busy:'',id:0};
function sheetDcAdd(){const C=DCA.cur,K=DCA.k||[],ff=K.filter(f=>f.dir),dd=K.filter(f=>f.dc),p=lpGet(DCA.pid);if(!p)return;const H=new Set(dcL(p).map(d=>d.id));
 const body=!dReady()?`<div class="card"><b>☁️ اربط درايف أولاً</b><p class="muted elbp">تختار بعدها الملفات أو المجلد. تبقى في مكانها، ولا تُنسخ.</p><button type="button" class="btn w" data-act="dc_conn">اربط درايف</button></div>`
 :DCA.err?`<div class="card"><b>تعذّرت القراءة</b><p class="muted elbp">${esc(DCA.err)}</p><button type="button" class="btn g w" data-act="dc_conn">أعد المحاولة</button></div>`
 :DCA.busy||!DCA.k?`<div class="dvmsg"><span class="elbsp"></span> <span id="dc_bz">${esc(DCA.busy||'يقرأ '+(C&&C.n?'«'+C.n+'»':'المجلد')+'…')}</span></div>`
 :`<p class="muted ndp">أنت في: <b>${esc(C.n)}</b>. ادخل مجلداً، أو علّم الملفات التي تريدها.</p>${C.id!=='root'?`<button type="button" class="btn g w" data-act="dc_all">＋ أضف كل ملفات «${esc(C.n)}» وما تحته</button>`:''}
 <div class="dvl">${ff.map(x=>`<button type="button" class="dvrow" data-act="dc_in" data-id="${esc(x.id)}" data-n="${esc(x.n)}"><i>📁</i><span><b>${esc(x.n)}</b></span><em>‹</em></button>`).join('')}</div>
 ${dd.length?`<div class="dcpk">${dd.map(x=>{const h=H.has(x.id),k=DC_K[dcKind(x.t)]||['ملف','txt'];return `<label class="dcpr${h?' off':''}"><input type="checkbox" class="dcck" data-id="${esc(x.id)}" ${h||DCA.sel.has(x.id)?'checked':''} ${h?'disabled':''}><i class="dct k-${k[1]}">${k[0]}</i><span><b>${esc(dcClean(x.n))}</b><small>${[x.sz?dcSz(x.sz):'',h?'مضاف من قبل':''].filter(Boolean).join(' · ')}</small></span></label>`}).join('')}</div>`:!ff.length?'<p class="muted ndp">لا مجلدات ولا ملفات مكتوبة هنا.</p>':''}
 <details class="dvlk"><summary>أو الصق رابط ملف أو مجلد</summary><div class="row" style="gap:6px"><input id="dc_lk" class="f" dir="ltr" placeholder="https://drive.google.com/…"><button type="button" class="btn g" data-act="dc_lk">أضف</button></div></details>
 <div class="ndf"><button type="button" class="btn w" id="dc_ok" data-act="dc_ok"></button></div>`;
 openSheet(`<div class="hd">${C&&C.id!=='root'&&dReady()&&!DCA.busy?`<button class="ib" data-act="dc_up" aria-label="المجلد الأعلى">${ic('chev')}</button>`:''}<h2>📚 أضف ملفات الدورة</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><small class="muted">${lpIcon(p)} ${esc(p.title)}</small><div id="dc_pk">${body}</div>`);dcFoot()}
function dcFoot(){const b=$('#dc_ok');if(!b)return;const n=DCA.sel.size;b.disabled=!n;b.textContent=n?'✓ أضف '+dcCn(n,1):'لم تختر ملفاً'}
const dcPkOn=()=>!!$('#dc_pk')&&$('#sheet').classList.contains('on');
const dcMeta=id=>dj(DF+'/'+encodeURIComponent(id)+'?supportsAllDrives=true&fields='+encodeURIComponent('id,name,mimeType,size,parents,shortcutDetails'));
async function dcGo(c){const me=++DCA.id;if(c)DCA.cur=c;DCA.k=null;DCA.err='';DCA.busy='';sheetDcAdd();if(!dReady())return;
 try{/* البداية من المجلد الذي يضم مجلد الدورة، فملفات بعض الدورات بجواره */
  if(!DCA.cur){const p=lpGet(DCA.pid),f=dcFid(p);let s=null;if(f){const m=await dcMeta(f).catch(()=>null),u=m&&(m.parents||[])[0];if(u){const x=await dcMeta(u).catch(()=>null);if(x)s={id:u,n:x.name}}}if(!s){await elLoad();s=EL.lib?{id:EL.lib,n:EL_N}:{id:'root',n:'درايف كله'}}if(me!==DCA.id)return;DCA.cur=s}
  const k=await dvKids(DCA.cur.id);if(me!==DCA.id)return;DCA.k=k}catch(e){if(me!==DCA.id)return;DCA.err=e.message||String(e)}if(dcPkOn())sheetDcAdd()}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.classList||!t.classList.contains('dcck'))return;const f=(DCA.k||[]).find(x=>x.id===t.dataset.id);if(!f)return;if(t.checked)DCA.sel.set(f.id,f);else DCA.sel.delete(f.id);dcFoot()});
function dcAdded(p,n,open){save();closeSheet();S.tab='learn';S.lnSec='prog';S.lpId=p.id;if(open)(S.dcO=S.dcO||{})[p.id+'|'+open]=true;render();toast(n?'✓ أُضيف '+dcCn(n)+' إلى الدورة':'هذه الملفات مضافة من قبل');setTimeout(()=>{const x=$('.lpdocs');if(x)x.scrollIntoView({block:'start',behavior:'smooth'})},250)}
async function dcAddDir(c){const p=lpGet(DCA.pid),me=++DCA.id;if(!p)return;DCA.busy='يقرأ «'+c.n+'» وما تحته…';sheetDcAdd();
 try{const E=await dvScan(c.id,n=>{const m=$('#dc_bz');if(m)m.textContent='قرأ '+lpCn(n,'مجلداً واحداً','مجلدين','مجلدات','مجلداً')+'…'});if(me!==DCA.id||!dcPkOn())return;DCA.busy='';if(!E.docs.length){toast('لا ملفات مكتوبة في هذا المجلد');sheetDcAdd();return}
  const own=c.id===dcFid(p),L=own?dcRows(E.docs,p.lp.cut||0):dcRows(E.docs.map(d=>Object.assign({},d,{U:[{n:c.n}].concat(d.U)})),0),nw=L.filter(d=>!dcL(p).some(x=>x.id===d.id)).length;
  if(nw>60&&!confirm('في هذا المجلد '+dcCn(nw)+'. أتضيفها كلها إلى الدورة؟')){sheetDcAdd();return}
  const n=dcMerge(p,L,1);if(!own){p.lp.dd=(p.lp.dd||[]).filter(x=>x.id!==c.id).concat([{id:c.id,n:c.n}])}dcAdded(p,n,own?'':dvClean(c.n))}
 catch(e){if(me!==DCA.id)return;DCA.busy='';DCA.err=e.message||String(e);if(dcPkOn())sheetDcAdd()}}

/* ═══ القارئ ═══ */
const DCV={p:null,d:null,pdf:null,n:0,pg:1,z:1,id:0,io:null,q:0};
const dcAuthE=e=>/AUTH|401|انتهت جلسة/.test(String(e&&e.message||e));
async function dcFetch(d,say){const g=/^g/.test(d.t),r=await fetch(DF+'/'+encodeURIComponent(d.id)+(g?'/export?mimeType='+encodeURIComponent('application/pdf'):'?alt=media&supportsAllDrives=true'),{headers:dh()});
 if(r.status===401){DRV.tok=null;throw new Error('AUTH')}if(r.status===404)throw new Error('لم أجد الملف في درايف. قد يكون نُقل إلى السلة، أو أُلغيت مشاركته معك');if(r.status===403)throw new Error(g?'الملف كبير على العرض هنا':'صاحب الملف يمنع تنزيله، فلا يُفتح إلا داخل درايف');if(!r.ok)throw new Error('درايف '+r.status);
 const tot=+r.headers.get('content-length')||d.sz||0;if(!say||!r.body||tot<3e6)return r.blob();const R=r.body.getReader(),P=[];let n=0;for(;;){const x=await R.read();if(x.done)break;P.push(x.value);n+=x.value.length;say(Math.min(99,Math.round(n*100/tot)))}return new Blob(P)}
function dcClose(keep){const V=DCV;if(!V.d)return;V.id++;dcPos(1);if(V.io)V.io.disconnect();V.io=null;try{V.pdf&&V.pdf.destroy()}catch(e){}V.pdf=null;V.d=V.p=null;const el=$('#dcv');if(el)el.remove();document.documentElement.classList.remove('dcon');if(!keep&&S.lpId&&!$('#sheet').classList.contains('on'))render()}
function dcPos(sv){const V=DCV,d=V.d;if(!d||!V.n)return;if(d.p!==V.pg||sv){d.p=V.pg;d.at=Date.now();clearTimeout(V.t);if(sv)save();else V.t=setTimeout(()=>save(),5000)}}
const dcLbl=d=>d.t==='pptx'?'شريحة ':'ص ';
async function dcOpen(pid,id){const [p,d]=dcGet(pid,id);if(!d)return;if(!dcIn(d.t)){d.at=Date.now();save();window.open(dcOrig(d),'_blank','noopener');return}
 if(!dReady())try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}
 dcClose(1);const V=DCV,me=++V.id;Object.assign(V,{p,d,pdf:null,n:0,pg:1,z:+localStorage.getItem('dcZ'+(dcPdf(d.t)?'':'t'))||1});
 const el=document.createElement('div');el.id='dcv';el.className='rdr dcv';el.setAttribute('role','dialog');el.setAttribute('aria-label',dcClean(d.n));document.documentElement.classList.add('dcon');
 el.innerHTML=`<div class="rdrtop"><button class="ib" data-act="dc_close" aria-label="إغلاق">${ic('x')}</button><div class="rdrtt"><b>${esc(dcClean(d.n))}</b><small>${esc(p.title)}</small></div><a class="btn g dcor" href="${esc(dcOrig(d))}" target="_blank" rel="noopener">الأصل في درايف</a></div>
 <div class="dcbd" id="dc_bd"><div class="dvmsg"><span class="elbsp"></span> <span id="dc_st">يفتح الملف…</span></div></div>
 <div class="rdrbar dcft"><button class="ib" data-act="dc_z" data-d="-1" aria-label="صغّر">−</button><button class="rdrpn" data-act="dc_j" aria-label="اذهب إلى صفحة"><b id="dc_pn">…</b></button><button class="ib" data-act="dc_z" data-d="1" aria-label="كبّر">＋</button><button class="btn" id="dc_fb" data-act="dc_fw">💡 فائدة</button></div>
 <div id="dc_pop" class="rdrpop" hidden></div>`;document.body.appendChild(el);
 const live=()=>V.id===me&&!!$('#dcv');
 try{if(dcPdf(d.t)){const P=await pdfJs();let doc;if(d.t==='pdf'&&d.sz>2.5e6)doc=await elbDoc({id:d.id,size:d.sz});else doc=await P.getDocument({data:new Uint8Array(await (await dcFetch(d,n=>{const s=$('#dc_st');if(s)s.textContent='يفتح الملف… '+n+'%'})).arrayBuffer()),disableFontFace:true}).promise;if(!live()){doc.destroy();return}V.pdf=doc;V.n=doc.numPages;await dcPdfDraw(me)}
  else{const b=await dcFetch(d);if(!live())return;const B=d.t==='txt'?dcTxt(await b.text()):d.t==='docx'?await dcDocx(b):await dcPptx(b);if(!live())return;V.n=d.t==='pptx'?B.length:0;dcTextDraw(B)}
  if(d.p>1)dcJump(d.p);dcSpy();d.at=Date.now();save()}
 catch(e){if(!live())return;const a=dcAuthE(e);if(a)DRV.tok=null;$('#dc_bd').innerHTML=`<div class="dvmsg er"><b>${a?'انتهت جلسة درايف':'تعذّر فتح الملف هنا'}</b><small>${esc(a?'يطلب جوجل الربط من جديد كل ساعة تقريباً.':e.message||e)}</small><div class="row" style="gap:8px;margin-top:10px">${a?`<button type="button" class="btn" data-act="dc_open" data-p="${p.id}" data-id="${esc(d.id)}">اربط وافتحه</button>`:''}<a class="btn g" href="${esc(dcOrig(d))}" target="_blank" rel="noopener">افتحه في درايف</a></div></div>`;const f=$('#dcv .dcft');if(f)f.hidden=true}}
/* الصفحات متتابعة تُمرَّر، ولا يُرسم إلا القريب منها حتى لا تمتلئ ذاكرة الهاتف */
async function dcPdfDraw(me){const V=DCV,bd=$('#dc_bd'),v=(await V.pdf.getPage(1)).getViewport({scale:1});if(V.id!==me)return;V.r=V.r||{};V.r={};bd.innerHTML='<div class="dcps">'+Array.from({length:V.n},(_,i)=>`<div class="dcpg" data-pg="${i+1}"></div>`).join('')+'</div>';V.v1=v;dcSize();
 V.io=new IntersectionObserver(L=>L.forEach(x=>{const e=x.target;if(x.isIntersecting)dcPage(e,me);else if(e._c){e._c=0;e._t=null;e.innerHTML=''}}),{root:bd,rootMargin:'900px 0px'});bd.querySelectorAll('.dcpg').forEach(e=>V.io.observe(e))}
const dcW=()=>Math.max(200,Math.min(($('#dc_bd')||{}).clientWidth||360,900)-16)*DCV.z;
function dcSize(){const V=DCV,w=dcW();$('#dc_bd').querySelectorAll('.dcpg').forEach(e=>{const r=V.r[e.dataset.pg]||V.v1.height/V.v1.width;e.style.width=w+'px';e.style.height=Math.round(w*r)+'px'})}
async function dcPage(e,me){const V=DCV,w=dcW();if(e._c===w)return;e._c=w;const n=+e.dataset.pg,ok=()=>V.id===me&&e._c===w&&V.pdf;
 try{const pg=await V.pdf.getPage(n);if(!ok())return;const v1=pg.getViewport({scale:1}),r=v1.height/v1.width;if(Math.abs(r-(V.r[n]||V.v1.height/V.v1.width))>.004){V.r[n]=r;e.style.height=Math.round(w*r)+'px'}
  const vp=pg.getViewport({scale:w/v1.width}),dpr=Math.min(2.5,window.devicePixelRatio||1,Math.sqrt(12e6/(vp.width*vp.height))),c=document.createElement('canvas');c.width=Math.floor(vp.width*dpr);c.height=Math.floor(vp.height*dpr);
  await pg.render({canvasContext:c.getContext('2d'),viewport:vp,transform:dpr!==1?[dpr,0,0,dpr,0,0]:null}).promise;if(!ok()){c.width=c.height=0;return}const tl=document.createElement('div');tl.className='rdtl';tl.style.setProperty('--scale-factor',w/v1.width);e.innerHTML='';e.append(c,tl);
  const tc=await pg.getTextContent();if(ok()&&tc.items.length)await window.pdfjsLib.renderTextLayer({textContentSource:tc,container:tl,viewport:vp,textDivs:[]}).promise}
 catch(x){if(ok()){e._c=0;if(dcAuthE(x))e.innerHTML='<div class="dvmsg er"><b>انتهت جلسة درايف</b><small>أغلق الملف وافتحه من جديد، ويعود إلى موضعك.</small></div>'}}}
/* النص: كتل بسيطة مرتبة، وكل شريحة بطاقة */
function dcTextDraw(B){const pp=DCV.d.t==='pptx',h=pp?B.map((s,i)=>`<section class="dcsl" data-pg="${i+1}"><small>شريحة ${i+1}</small>${s||'<p class="muted">لا نص في هذه الشريحة. قد تكون صورة، وتراها في الأصل.</p>'}</section>`).join(''):B;$('#dc_bd').innerHTML=`<div class="dctx" id="dc_tx" style="--z:${DCV.z}"><p class="dcnt">هذا نص الملف وحده. ${pp?'التصميم والصور':'الصور والتنسيق'} في «الأصل في درايف».</p>${h||'<p class="muted">لا نص في هذا الملف.</p>'}</div>`}
function dcSpy(){const V=DCV,bd=$('#dc_bd'),pn=$('#dc_pn'),L=[...bd.querySelectorAll('[data-pg]')];const f=()=>{if(!V.n){pn.textContent='النص كامل';return}const y=bd.scrollTop+bd.clientHeight*.4;let k=1;for(const e of L){if(e.offsetTop<=y)k=+e.dataset.pg;else break}if(bd.scrollTop+bd.clientHeight>=bd.scrollHeight-4&&bd.scrollTop>0)k=V.n;V.pg=k;pn.textContent=dcLbl(V.d)+k+' من '+V.n;dcPos()};bd.onscroll=()=>{if(!V.q){V.q=1;requestAnimationFrame(()=>{V.q=0;if(V.d&&$('#dc_bd')===bd)f()})}};f()}
function dcJump(n){const e=$('#dc_bd [data-pg="'+n+'"]');if(e)$('#dc_bd').scrollTop=e.offsetTop-6}
const dcXml=s=>new DOMParser().parseFromString(s,'application/xml');
const dcEl=(n,t)=>[...n.getElementsByTagName(t)],dcAt=(n,a)=>n?n.getAttribute(a)||'':'';
const dcTxt=t=>String(t||'').split(/\n{2,}/).filter(x=>x.trim()).map(x=>`<p dir="auto">${esc(x.trim()).replace(/\n/g,'<br>')}</p>`).join('');
async function dcZip(b){const Z=await zipList(b),td=new TextDecoder();return async n=>{const e=Z.find(x=>x.name===n);return e?dcXml(td.decode(await zipRead(b,e))):null}}
async function dcDocx(b){const rd=await dcZip(b),D=await rd('word/document.xml');if(!D)throw new Error('الملف تالف، أو ليس بصيغة Word الحديثة');const N=await rd('word/numbering.xml'),AB={},NM={},CT={},Y=await rd('word/styles.xml'),ST={};
 if(Y)dcEl(Y,'w:style').forEach(x=>{const np=dcEl(x,'w:numPr')[0];ST[dcAt(x,'w:styleId')]={h:/^(heading|title|عنوان)/i.test(dcAt(dcEl(x,'w:name')[0],'w:val')),id:np?dcAt(dcEl(np,'w:numId')[0],'w:val'):'',lv:np?+dcAt(dcEl(np,'w:ilvl')[0],'w:val')||0:0}});
 if(N){dcEl(N,'w:abstractNum').forEach(a=>{const m=AB[dcAt(a,'w:abstractNumId')]={};dcEl(a,'w:lvl').forEach(l=>{m[dcAt(l,'w:ilvl')]=dcAt(dcEl(l,'w:numFmt')[0],'w:val')})});dcEl(N,'w:num').forEach(n=>{NM[dcAt(n,'w:numId')]=AB[dcAt(dcEl(n,'w:abstractNumId')[0],'w:val')]||{}})}
 const run=r=>{let t='';for(const c of r.children){const k=c.nodeName;if(k==='w:t')t+=c.textContent;else if(k==='w:tab')t+=' ';else if(k==='w:br'||k==='w:cr')t+='\n';else if(k==='w:sym')t+='☐'}const B=dcEl(r,'w:b')[0];t=esc(t).replace(/\n/g,'<br>');return t.trim()&&B&&!/^(0|false)$/.test(dcAt(B,'w:val'))?'<b>'+t+'</b>':t};
 /* مربعات النص تُكتب في الملف مرتين، فتؤخذ الأولى */
 const inl=n=>{let t='',bx=[];const go=x=>{for(const c of x.children){const k=c.nodeName;if(k==='mc:Fallback'||k==='w:del'||k==='w:pPr')continue;if(k==='w:r'){t+=run(c);dcEl(c,'w:txbxContent').forEach(q=>{if(!up(q,'mc:Fallback'))bx.push(q)})}else go(c)}};go(n);return [t,bx]};
 const up=(q,n)=>{for(let x=q.parentElement;x;x=x.parentElement)if(x.nodeName===n)return true;return false};
 const par=(p,cell)=>{const [t,bx]=inl(p),P=[...p.children].find(c=>c.nodeName==='w:pPr'),st=P?dcAt(dcEl(P,'w:pStyle')[0],'w:val'):'',np=P&&dcEl(P,'w:numPr')[0],sy=ST[st]||{};let h='';if(t.replace(/<[^>]+>/g,'').trim()){const hd=sy.h||/^(heading|title)/i.test(st);let m='';if(np||sy.id&&!hd){const id=np?dcAt(dcEl(np,'w:numId')[0],'w:val'):sy.id,lv=np?+dcAt(dcEl(np,'w:ilvl')[0],'w:val')||0:sy.lv,fm=(NM[id]||{})[lv];if(id&&id!=='0'){if(fm&&fm!=='bullet'&&fm!=='none'){const C=CT[id]=CT[id]||[];C[lv]=(C[lv]||0)+1;C.length=lv+1;m=C[lv]+'. '}else m='• ';h=`<p dir="auto" class="dcli" style="--l:${Math.min(4,lv)}">${m}${t}</p>`}}if(!h)h=hd?`<h3 dir="auto">${t}</h3>`:`<p dir="auto">${t}</p>`}return h+bx.map(q=>`<div class="dcbx">${blk(q)}</div>`).join('')};
 const tbl=t=>'<div class="dctb"><table>'+[...t.children].filter(c=>c.nodeName==='w:tr').map(r=>'<tr>'+[...r.children].filter(c=>c.nodeName==='w:tc').map(c=>{const s=+dcAt(dcEl(c,'w:gridSpan')[0],'w:val')||1;return `<td${s>1?` colspan="${s}"`:''}>${blk(c)}</td>`}).join('')+'</tr>').join('')+'</table></div>';
 const blk=n=>[...n.children].map(c=>c.nodeName==='w:p'?par(c):c.nodeName==='w:tbl'?tbl(c):c.nodeName==='w:sdt'?blk(dcEl(c,'w:sdtContent')[0]||c):'').join('');
 return blk(dcEl(D,'w:body')[0]||D)}
async function dcPptx(b){const rd=await dcZip(b),P=await rd('ppt/presentation.xml'),R=await rd('ppt/_rels/presentation.xml.rels');if(!P||!R)throw new Error('الملف تالف، أو ليس بصيغة بوربوينت الحديثة');const M={};dcEl(R,'Relationship').forEach(r=>{M[dcAt(r,'Id')]=dcAt(r,'Target')});const O=[];
 for(const s of dcEl(P,'p:sldId')){const t=String(M[dcAt(s,'r:id')]||'').replace(/^\/?(ppt\/)?/,'ppt/'),X=await rd(t);if(!X){O.push('');continue}
  const ps=n=>dcEl(n,'a:p').map(p=>{const t=[...p.children].map(c=>c.nodeName==='a:br'?'\n':c.nodeName==='a:r'||c.nodeName==='a:fld'?dcEl(c,'a:t').map(q=>q.textContent).join(''):'').join('');return t.trim()?esc(t).replace(/\n/g,'<br>'):''}).filter(Boolean);
  let h='',ti='';const go=n=>{for(const c of n.children){const k=c.nodeName;if(k==='p:sp'){const ty=dcAt(dcEl(c,'p:ph')[0],'type');if(/^(sldNum|dt|ftr)$/.test(ty))continue;const L=ps(c);if(!L.length)continue;if(/title/i.test(ty)&&!ti)ti=`<h3 dir="auto">${L.join(' ')}</h3>`;else h+=L.map(x=>`<p dir="auto">${x}</p>`).join('')}else if(k==='p:graphicFrame'){dcEl(c,'a:tbl').forEach(t=>{h+='<div class="dctb"><table>'+dcEl(t,'a:tr').map(r=>'<tr>'+dcEl(r,'a:tc').map(x=>`<td dir="auto">${ps(x).join('<br>')}</td>`).join('')+'</tr>').join('')+'</table></div>'})}else if(k!=='mc:Fallback')go(c)}};const T=dcEl(X,'p:spTree')[0];if(T)go(T);O.push(ti+h)}
 return O}
/* ═══ فائدة من الملف ═══ */
function dcSel(){const s=window.getSelection();if(!s||!s.rangeCount||s.isCollapsed)return {t:'',pg:0};const rg=s.getRangeAt(0),bd=$('#dc_bd');if(!bd||!bd.contains(rg.startContainer))return {t:'',pg:0};const e=(rg.startContainer.nodeType===1?rg.startContainer:rg.startContainer.parentElement).closest('[data-pg]'),pg=e?+e.dataset.pg:0;
 if(!DCV.pdf)return {t:String(s).replace(/\n{3,}/g,'\n\n').trim(),pg};const q=bd.getBoundingClientRect(),sp=[...bd.querySelectorAll('.rdtl span')].filter(x=>{try{return rg.intersectsNode(x)}catch(z){return false}});return {t:sp.length?rdOrderText(sp.map(x=>{const r=x.getBoundingClientRect();return {t:x.textContent,x:r.left-q.left,y:r.top-q.top+r.height,w:r.width,h:r.height}})):String(s).normalize('NFKC'),pg}}
document.addEventListener('selectionchange',()=>{const b=$('#dc_fb');if(!b)return;const o=!!dcSel().t;if(b._o!==o){b._o=o;b.textContent=o?'💡 من المحدد':'💡 فائدة'}});
const dcSrc=(p,d)=>p.title+' — '+dcClean(d.n);
function dcPop(){const V=DCV,s=dcSel(),pg=s.pg||(V.n?V.pg:0),e=$('#dc_pop');V.fp=pg;e.innerHTML=`<b>💡 فائدة من الملف</b><input id="dc_tt" class="f" placeholder="العنوان (اختياري)"><textarea id="dc_t" class="f" rows="5" placeholder="اكتب الفائدة، أو حدّد نصاً في الصفحة قبل الضغط">${esc(s.t)}</textarea><small class="muted">المصدر: ${esc(dcSrc(V.p,V.d))}${pg?'، '+dcLbl(V.d)+pg:''}</small>${s.t&&V.pdf&&S.aiOn&&(V.cr=dcCrop(s.pg))?'<button type="button" class="lnk" data-act="dc_ocr">🔤 النص غير سليم؟ اقرأه من الصورة</button>':''}<div class="row" style="gap:8px"><button type="button" class="btn" style="flex:1" data-act="dc_fsave">✓ احفظها</button><button type="button" class="btn g" data-act="dc_fed">المحرر الكامل</button><button type="button" class="btn g" data-act="dc_fx">إلغاء</button></div>`;e.hidden=false}
/* صورة الأسطر المحددة من الصفحة، لقراءة ما خرج نصه مشوَّهاً من ملف PDF */
function dcCrop(pg){try{const e=$('#dc_bd .dcpg[data-pg="'+pg+'"]'),c=e&&e.querySelector('canvas'),R=[...getSelection().getRangeAt(0).getClientRects()].filter(r=>r.width>1&&r.height>1);if(!c||!R.length)return '';const q=c.getBoundingClientRect(),k=c.height/q.height,y0=Math.max(0,Math.min(...R.map(r=>r.top))-q.top-6),y1=Math.min(q.height,Math.max(...R.map(r=>r.bottom))-q.top+6);if(y1-y0<6)return '';const o=document.createElement('canvas');o.width=c.width;o.height=Math.round((y1-y0)*k);o.getContext('2d').drawImage(c,0,y0*k,c.width,o.height,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.88)}catch(x){return ''}}
const dcFw=()=>{const V=DCV,t=($('#dc_t')||{}).value||'';if(!t.trim()){toast('اكتب الفائدة أولاً');return null}return {title:($('#dc_tt').value||'').trim(),text:t.trim(),type:'محاضرة',field:LP_LIB,notebook:LP_CRS,topic:V.p.topic,source:dcSrc(V.p,V.d),volume:V.fp?dcLbl(V.d)+V.fp:''}};

/* ═══ خيارات الملف ═══ */
function sheetDcMore(p,d){const N=dcNotes(p.id,d.id),us=[...new Set(dcL(p).map(x=>x.u).concat(lpEps(p).map(e=>{const m=String(e.t||'').split(' — ');return m.length>1?m[0]:''})).filter(Boolean))].sort(dvCmp),sm=['pdf','docx','pptx','gdoc','gsl','txt'].includes(d.t);
 openSheet(`<div class="hd"><h2>${esc(dcClean(d.n))}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><small class="muted">${esc([(DC_K[d.t]||['ملف'])[0],d.sz?dcSz(d.sz):'',p.title].filter(Boolean).join(' · '))}</small>
 <div class="dcac">${dcIn(d.t)?`<button type="button" class="btn w" data-act="dc_open" data-p="${p.id}" data-id="${esc(d.id)}">📖 اقرأه هنا</button>`:''}<a class="btn ${dcIn(d.t)?'g ':''}w" href="${esc(dcOrig(d))}" target="_blank" rel="noopener">↗ افتح الأصل في درايف</a>${sm?`<button type="button" class="btn g w" data-act="dc_sum" data-p="${p.id}" data-id="${esc(d.id)}">✨ لخّصه</button>`:''}</div>
 <label class="l" for="dc_u">مكانه في الدورة</label><select id="dc_u" class="f" data-p="${p.id}" data-id="${esc(d.id)}"><option value="">ملفات عامة</option>${us.map(u=>`<option ${u===d.u?'selected':''}>${esc(u)}</option>`).join('')}</select>
 ${N.length?`<label class="l">ما أخذته منه</label><div class="dcnl">${N.map(x=>`<button type="button" class="dvrow" data-act="open" data-id="${x.id}"><i>${x.lp.mat?'✨':'💡'}</i><span><b>${esc(x.title||String(x.text||'').slice(0,60))}</b>${x.volume?`<small>${esc(x.volume)}</small>`:''}</span><em>‹</em></button>`).join('')}</div>`:''}
 <button type="button" class="lnk dcx" data-act="dc_del" data-p="${p.id}" data-id="${esc(d.id)}">أزله من الدورة (يبقى في درايف)</button>`)}
document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='dc_u')return;const [,d]=dcGet(t.dataset.p,t.dataset.id);if(!d)return;d.u=t.value;save();render();toast('✓ نُقل إلى «'+(d.u||'ملفات عامة')+'»')});
function dcDrop(p,L){const I=new Set(L.map(d=>d.id));p.lp.docs=dcL(p).filter(d=>!I.has(d.id));p.lp.dq=[...new Set((p.lp.dq||[]).concat([...I]))].slice(-600);
 /* المجلد المضاف الذي أُزيلت ملفاته كلها لا يُبحث فيه بعدها */
 if(p.lp.dd){p.lp.dd=p.lp.dd.filter(g=>p.lp.docs.some(d=>d.x&&(d.u===dvClean(g.n)||String(d.u||'').startsWith(dvClean(g.n)+' › '))));if(!p.lp.dd.length)delete p.lp.dd}save()}
Object.assign(A,{
 dc_open:d=>dcOpen(d.p,d.id),dc_close:()=>dcClose(),
 dc_more:d=>{const [p,x]=dcGet(d.p,d.id);if(x)sheetDcMore(p,x)},
 dc_scan:d=>dcRefresh(d.p),
 dc_add:d=>{Object.assign(DCA,{pid:d.p,cur:null,k:null,err:'',busy:''});DCA.sel=new Map();dcGo()},
 dc_conn:async()=>{try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}if(!DRV.full){toast('تحتاج قراءة مجلداتك إلى إذن درايف الكامل. أعد الربط ووافق على الإذن كله');return}dcGo()},
 dc_in:d=>dcGo({id:d.id,n:d.n}),
 dc_up:async()=>{const c=DCA.cur;if(!c)return;DCA.k=null;sheetDcAdd();try{const m=await dcMeta(c.id),u=(m.parents||[])[0];if(!u){dcGo({id:'root',n:'درايف كله'});return}const x=await dcMeta(u);dcGo(x.parents&&x.parents.length?{id:u,n:x.name}:{id:'root',n:'درايف كله'})}catch(e){dcGo({id:'root',n:'درايف كله'})}},
 dc_all:()=>{if(DCA.cur)dcAddDir(DCA.cur)},
 dc_ok:()=>{const p=lpGet(DCA.pid);if(!p||!DCA.sel.size)return;dcAdded(p,dcMerge(p,dcRows([...DCA.sel.values()].map(f=>Object.assign({},f,{U:[]})),0),1),'')},
 dc_lk:async()=>{const v=($('#dc_lk')||{}).value||'',p=lpGet(DCA.pid),dir=lpDrvFolder(v),m=v.match(/docs\.google\.com\/\w+\/d\/([\w-]{10,})/),id=dir||lpDrvFile(v)||(m?m[1]:'');if(!id||!p){toast('الصق رابط ملف أو مجلد من درايف');return}try{let f=await dcMeta(id);if(f.shortcutDetails)f=await dcMeta(f.shortcutDetails.targetId);if(f.mimeType===DV_F){dcAddDir({id:f.id,n:f.name});return}const L=dcRows([{id:f.id,n:f.name,t:f.mimeType,sz:+f.size||0,U:[]}],0);if(!L.length){toast('هذا النوع لا يُضاف. المتاح: PDF وWord وبوربوينت وExcel ونص');return}dcAdded(p,dcMerge(p,L,1),'')}catch(e){toast('تعذّر فتح الرابط: '+(e.message||e))}},
 dc_gdel:d=>{const p=lpGet(d.p),L=p?dcL(p).filter(x=>(x.u||'')===d.u):[];if(!L.length||!confirm('إزالة '+dcCn(L.length,1)+' من صفحة الدورة؟ تبقى في درايف كما هي.'))return;dcDrop(p,L);render();toast('✓ أُزيلت من الدورة')},
 dc_del:d=>{const [p,x]=dcGet(d.p,d.id);if(!x)return;dcDrop(p,[x]);closeSheet();render();toast('✓ أُزيل من الدورة، وهو باقٍ في درايف')},
 dc_sum:async d=>{const [p,x]=dcGet(d.p,d.id);if(!x||!lpmCan())return;if(!dReady())try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}sheetLpMat(p.id,0);const M=LPM;M.dc=x.id;M.k='file';lpmSay(M,'يقرأ الملف من درايف…');lpmDraw();try{if(x.sz>60*1048576)throw new Error('الملف أكبر من 60 ميغابايت');const b=await dcFetch(x),g=/^g/.test(x.t),nm=g?dcClean(x.n)+'.pdf':x.t==='pdf'&&!/\.pdf$/i.test(x.n)?x.n+'.pdf':x.t==='docx'&&!/\.docx$/i.test(x.n)?x.n+'.docx':x.t==='pptx'&&!/\.pptx$/i.test(x.n)?x.n+'.pptx':x.t==='txt'&&!/\.txt$/i.test(x.n)?x.n+'.txt':x.n;if(LPM!==M)return;await lpmFile(new File([b],nm,{type:dcPdf(x.t)?'application/pdf':b.type}))}catch(e){lpmFail(M,dcAuthE(e)?'انتهت جلسة درايف. أغلق وأعد المحاولة':e)}},
 dc_z:d=>{const V=DCV;if(!V.d)return;const L=[.8,1,1.25,1.5,2,2.5,3],i=L.reduce((a,x,k)=>Math.abs(x-V.z)<Math.abs(L[a]-V.z)?k:a,0),z=L[Math.max(0,Math.min(L.length-1,i+ +d.d))];if(z===V.z)return;const pg=V.pg;V.z=z;localStorage.setItem('dcZ'+(V.pdf?'':'t'),z);if(V.pdf){dcSize();const bd=$('#dc_bd');bd.querySelectorAll('.dcpg').forEach(e=>{if(e._c){dcPage(e,V.id)}});dcJump(pg);bd.scrollLeft=(bd.scrollWidth-bd.clientWidth)/2*(getComputedStyle(bd).direction==='rtl'?-1:1)}else{const t=$('#dc_tx');if(t)t.style.setProperty('--z',z);if(V.n)dcJump(pg)}},
 dc_j:()=>{const V=DCV;if(!V.n)return;const v=prompt('رقم '+(V.d.t==='pptx'?'الشريحة':'الصفحة')+' (1 – '+V.n+')',V.pg),n=+lpDig(v);if(n)dcJump(Math.max(1,Math.min(V.n,n)))},
 dc_fw:()=>dcPop(),dc_fx:()=>{const e=$('#dc_pop');e.hidden=true;e.innerHTML=''},
 dc_ocr:async(d,el)=>{const V=DCV,img=V.cr,t=$('#dc_t');if(!img||!t)return;el.disabled=true;el.textContent='يقرأ النص…';try{const o=parseJSON(await ai('ocr',{img,how:'crop',mt:'image/jpeg'}))||{},x=String(o.text||'').trim();if(!t.isConnected)return;if(x){t.value=x;el.textContent='✓ قُرئ من الصورة، راجعه'}else{el.disabled=false;el.textContent='لم يُقرأ نص. أعد المحاولة'}}catch(e){if(el.isConnected){el.disabled=false;el.textContent='تعذّرت القراءة. أعد المحاولة'}}},
 dc_fsave:()=>{const V=DCV,o=dcFw();if(!o)return;const it=fix(Object.assign(o,{id:uid(),created:Date.now(),icon:'💡',lp:{k:'note',pid:V.p.id,ep:0,at:null,doc:V.d.id,pg:V.fp||0}}));S.items.unshift(it);save();A.dc_fx();const s=window.getSelection();if(s)s.removeAllRanges();toast('✓ حُفظت في مجلد الدورة بمصدرها')},
 dc_fed:()=>{const o=dcFw();if(!o)return;dcClose(1);sheetCapture(null,o)}});
/* الشاشة تدور أو تُفتح: يعاد المقاس من الموضع نفسه */
window.addEventListener('resize',()=>{const V=DCV;if(!V.pdf)return;clearTimeout(V.rz);V.rz=setTimeout(()=>{if(!V.pdf||!$('#dc_bd'))return;const pg=V.pg;dcSize();$('#dc_bd').querySelectorAll('.dcpg').forEach(e=>{if(e._c)dcPage(e,V.id)});dcJump(pg)},250)});
/* «ابحث عن مقاطع جديدة» يجمع الملفات الجديدة معها */
{const _c=A.lp_chk;A.lp_chk=async function(d){const p=lpGet(d.id),n0=p?dcL(p).length:0,r=await _c.apply(this,arguments);if(p&&dcFid(p)&&dReady()){const n=dcL(p).length-n0;if(n>0)setTimeout(()=>toast('📚 وأُضيف '+dcCn(n)),2300)}return r}}
try{HLP.prog.v=4;HLP.prog.steps.push(['ملفات الدورة','بطاقة «📚 ملفات الدورة» تجمع ما في مجلد الدورة من PDF وWord وعروض. اضغط الملف لتقرأه هنا، و«⋯» لتلخيصه أو نقله إلى وحدته. وما كان في مجلد آخر فأضفه من «＋ أضف».']);
 HLP.prog.warn.push('Word وبوربوينت يظهر نصهما هنا بلا صور. والأصل بشكله الكامل من زر «الأصل في درايف».');
 HLP.prog.hidden.push('حدّد نصاً في الملف ثم اضغط «💡 من المحدد»، فتُحفظ الفائدة باسم الملف ورقم الصفحة.','في الحلقة تظهر ملفات وحدتها، فتقرأ الورقة والمقطع مفتوح.')}catch(e){}
