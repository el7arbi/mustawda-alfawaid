/* ——— «📚 مكتبتي الإلكترونية» (3.15، فكرة يحيى 30 ديسمبر 2026، واختياره أ بشروطه) ———
   شاشة واحدة لإدارة كتبه في درايف، مكانها الإعدادات وحدها (قرار يحيى): حالة الربط والأعداد، وفرز الوارد، وخطة الدردشة، والنسخ المكررة، والتراجع.
   شروط يحيى في فرز الوارد: ١) المكرر بالمحتوى يُفحص قبل اقتراح القسم. ٢) المؤلف المجهول يُسأل عنه ولا يُخمَّن. ٣) القسم والاسم يُعدَّلان لكل كتاب قبل النقل.
   ٤) لا نقل ولا حذف إلا باعتماده، والمكرر إلى السلة، مع تراجع. ٥) تبقى خطة الدردشة للدفعات الكبيرة.
   إلى الذكاء (نمط elibk): اسم الملف وصور صفحاته الأربع الأولى ونص أوله وأسماء الأقسام فقط. */
const ELB={L:[],T:[],oth:0,run:0,stop:0,rd:0,last:null,load:0,err:'',max:30,more:0,res:''};
const elbBk=(n,acc)=>lpCn(n,acc?'كتاباً واحداً':'كتاب واحد',acc?'كتابين':'كتابان','كتب','كتاباً');
const elbCp=(n,acc)=>lpCn(n,'نسخة مكررة واحدة',acc?'نسختين مكررتين':'نسختان مكررتان','نسخ مكررة','نسخة مكررة');
const elbNm=n=>String(n||'').replace(/\.pdf$/i,'').trim();
/* آخر أعداد قُرئت، لتظهر قبل الربط */
const elbC=()=>{try{return JSON.parse(localStorage.getItem('elbC')||'null')}catch(e){return null}};
const elbInF=()=>EL.inbox?EL.F.filter(f=>elIn(f.par,EL.inbox)):[];
function elbCount(){const n=EL.F.filter(f=>elInB(f.par)).length,s=new Set(Object.keys(EL.D).filter(k=>EL.D[k].p===EL.books&&/^0\d\d /.test(EL.D[k].n.trim()))).size,b=elbInF().length,o={n,s,b,t:Date.now()};try{localStorage.setItem('elbC',JSON.stringify(o))}catch(e){}return o}
/* أقسام المكتبة بفروعها: ما يبدأ اسمه برقم، دون مجلدات الدورات والصوتيات */
function elbSecs(){const O=[];Object.keys(EL.D).forEach(id=>{const P=elPath(id),i=P.findIndex(x=>x.id===EL.books);if(i<0||!EL.books)return;const R=P.slice(i+1).map(x=>x.n.trim());if(!R.length||!/^0\d\d /.test(R[0])||!R.every(n=>/^\d{2,4}\s/.test(n))||R.some(n=>/^\d+9[89] (الدورات|الكتب المسموعة)/.test(n))||elProt({par:id}))return;O.push({id,R,k:R.map(n=>n.match(/^\d+/)[0].padStart(4,'0')).join('.')})});return O.sort((a,b)=>a.k<b.k?-1:1).map((x,i)=>Object.assign(x,{c:'S'+(i+1)}))}
const elbSecN=id=>{const P=elPath(id),i=P.findIndex(x=>x.id===EL.books);return i>=0?P.slice(i+1).map(x=>x.n).join(' ← '):''};
/* ما اقترحه الذكاء وما عدّله يحيى يبقى إن خرج من التطبيق قبل الاعتماد */
const elbS=()=>{try{return JSON.parse(localStorage.getItem('elbS')||'{}')}catch(e){return {}}};
function elbKeep(x){try{const M=elbS();M[x.f.id]={t:x.t,a:x.a,af:x.af,s:x.s,s2:x.s2,cf:x.cf,why:x.why,nt:x.nt,noA:x.noA,off:x.on?0:1,at:Date.now()};const K=Object.keys(M).sort((a,b)=>M[b].at-M[a].at).slice(0,80),O={};K.forEach(k=>O[k]=M[k]);localStorage.setItem('elbS',JSON.stringify(O))}catch(e){}}
function elbDrop(ids){try{const M=elbS();ids.forEach(i=>delete M[i]);localStorage.setItem('elbS',JSON.stringify(M))}catch(e){}}
/* عنوان قريب في المكتبة بمحتوى مختلف: تنبيه لا حكم */
function elbNear(x){const W=norm(x.t).replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').filter(w=>w.length>2).map(w=>w.replace(/^ال(?=..)/,''));if(W.length<2)return null;return EL.F.find(f=>{if(f.id===x.f.id||!elInB(f.par))return false;const T=norm(f.name).replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').map(w=>w.replace(/^ال(?=..)/,''));return W.every(w=>T.includes(w))})||null}
/* ——— قراءة الصفحات الأولى من درايف بلا تنزيل الكتاب كله ——— */
const elbWait=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('طال الانتظار')),ms))]);
async function elbDoc(f){const u='https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(f.id)+'?alt=media',P=await pdfJs(),o={disableFontFace:true};
 const get=async(b,e)=>{const r=await fetch(u,{headers:e?{...dh(),Range:'bytes='+b+'-'+(e-1)}:dh()});if(!r.ok)throw new Error('درايف '+r.status);return {all:r.status===200,u:new Uint8Array(await r.arrayBuffer())}};
 if(!f.size||f.size<2.5e6)return P.getDocument(Object.assign(o,{data:(await get()).u})).promise;
 const h=await get(0,262144);if(h.all&&h.u.length>262144)return P.getDocument(Object.assign(o,{data:h.u})).promise;
 const T=new P.PDFDataRangeTransport(f.size,h.u);let no;const bad=new Promise((_,x)=>{no=x});T.requestDataRange=(b,e)=>{get(b,e).then(r=>T.onDataRange(b,r.all?r.u.slice(b,e):r.u)).catch(no)};
 const t=P.getDocument(Object.assign(o,{range:T,rangeChunkSize:262144,disableAutoFetch:true,disableStream:true}));return Promise.race([t.promise,bad])}
async function elbPages(f){const doc=await elbDoc(f),O={imgs:[],text:'',n:doc.numPages,th:''};try{for(let i=1;i<=Math.min(4,O.n);i++){const pg=await doc.getPage(i),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:Math.min(2,900/v0.width)}),c=document.createElement('canvas');c.width=v.width|0;c.height=v.height|0;await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;O.imgs.push(c.toDataURL('image/jpeg',.66));
   if(i===1){const m=document.createElement('canvas');m.width=132;m.height=Math.min(200,132*c.height/c.width)|0;m.getContext('2d').drawImage(c,0,0,m.width,132*c.height/c.width);O.th=m.toDataURL('image/jpeg',.7)}c.width=c.height=0;
   try{O.text+=rdTcText(await pg.getTextContent())+'\n'}catch(e){}}O.text=O.text.replace(/[ \t]+/g,' ').slice(0,4000)}finally{try{doc.destroy()}catch(e){}}return O}
/* ——— الفرز ——— */
function elbScan(){const I=elbInF(),M=elbS(),K={};ELB.T=[];ELB.L=[];ELB.more=0;ELB.res='';
 EL.F.forEach(f=>{if(f.md5&&elInB(f.par)&&!elProt(f)){const k=f.md5+f.size;if(!K[k]||f.at<K[k].at)K[k]=f}});
 I.sort((a,b)=>a.at<b.at?-1:1).forEach(f=>{const k=f.md5&&f.md5+f.size;if(k&&K[k]){ELB.T.push({f,k:K[k],in:!elInB(K[k].par),lk:elUsed(f.id),on:!elUsed(f.id)});return}if(k)K[k]=f;ELB.L.push(f)});
 if(ELB.L.length>ELB.max){ELB.more=ELB.L.length-ELB.max;ELB.L=ELB.L.slice(0,ELB.max)}
 ELB.L=ELB.L.map(f=>{const c=M[f.id],x={f,st:'wait',t:'',a:'',af:'',s:'',s2:'',cf:'',why:'',nt:'',noA:0,on:1,th:'',tr:0};if(c&&(!c.s||EL.D[c.s])){Object.assign(x,c,{on:c.off?0:1,st:'ok'});x.near=elbNear(x)}return x})}
const elbReady=x=>x.st!=='wait'&&x.st!=='read'&&!!x.t.trim()&&(!!x.a.trim()||!!x.noA)&&!!x.s&&!!EL.D[x.s];
const elbFull=x=>rdRepoName({t:x.t,aut:x.noA?'':x.a},0);
async function elbOne(x){x.st='read';elbCard(x);let P={imgs:[],text:'',n:0};try{P=await elbWait(elbPages(x.f),75e3)}catch(e){x.nr=1}if(P.th)x.th=P.th;x.pg=P.n;
 const S1=elbSecs();try{const r=await aiJ('elibk',{name:x.f.name,imgs:P.imgs,text:P.text,pages:P.n,secs:S1.map(s=>[s.c,s.R.join(' ← ')])}),id=c=>(S1.find(s=>s.c===c)||{}).id||'';
  if(!x.ed){x.t=r.t||elbNm(x.f.name);x.a=r.a||'';x.af=r.af||''}if(!x.s)x.s=id(r.s);x.s2=id(r.s2);x.cf=r.cf;x.why=r.why||'';x.nt=r.nt||'';if(x.nt)x.on=0;x.st='ok'}
 catch(e){if(!x.t)x.t=elbNm(x.f.name);x.st='err';x.er=e.message||String(e)}
 x.near=elbNear(x);if(x.st==='ok')elbKeep(x);elbCard(x)}
async function elbRun(){if(ELB.run)return;ELB.run=1;ELB.stop=0;const Q=ELB.L.filter(x=>x.st==='wait');let i=0;const W=async()=>{while(i<Q.length&&!ELB.stop){if(!dReady()){ELB.stop=2;break}await elbOne(Q[i++])}};elbProg();try{await Promise.all([W(),W()])}finally{ELB.run=0;elbProg();elbFoot()}}
/* ——— العرض ——— */
const elbOpt=(cur)=>{const L=elbSecs();let h='<option value="">— اختر القسم —</option>',g='';L.forEach(s=>{if(s.R[0]!==g){if(g)h+='</optgroup>';g=s.R[0];h+=`<optgroup label="${esc(g)}">`}h+=`<option value="${s.id}" ${s.id===cur?'selected':''}>${esc(s.R.length>1?'· '.repeat(s.R.length-2)+s.R[s.R.length-1]:s.R[0]+' (عام)')}</option>`});return h+(g?'</optgroup>':'')};
function elbCardH(x,i){const w=x.st==='wait'||x.st==='read',nA=!w&&!x.a.trim()&&!x.noA,sn=x.s?elbSecN(x.s):'';
 return `<div class="card elbc ${elbReady(x)?'':'nr'} ${x.on?'':'off'}" data-i="${i}" data-fldx="1"><div class="elbh">${x.th?`<img src="${x.th}" alt="">`:'<span class="elbi">📄</span>'}<div class="elbt"><b>${esc(w?elbNm(x.f.name):elbNm(elbFull(x)))}</b><small>${w?(x.st==='read'?'✨ يقرأ صفحاته الأولى…':'ينتظر دوره'):'في الوارد باسم: '+esc(elbNm(x.f.name))}${x.f.size>6e4?' · '+rdMB(x.f.size):''}</small></div>${w?'':`<label class="elbk"><input type="checkbox" class="elbon" ${x.on?'checked':''} aria-label="انقله"></label>`}</div>
 ${w?'':`${x.nt?`<div class="elbn">⚠️ ${esc(x.nt)}</div>`:''}${x.nr&&x.st==='ok'?'<div class="elbn">لم تُفتح صفحاته، فالاقتراح من اسم الملف وحده.</div>':''}${x.st==='err'?`<div class="elbn">تعذّر الاقتراح: ${esc(x.er||'')} <button type="button" class="lnk" data-act="elb_again" data-i="${i}">أعد المحاولة</button></div>`:''}
 <label class="elbf"><small>العنوان</small><input class="f elbin" data-k="t" value="${esc(x.t)}"></label>
 <label class="elbf"><small>المؤلف${x.a&&x.af?' · '+(x.af==='file'?'من اسم الملف':'من الصفحة '+x.af):''}</small><input class="f elbin ${nA?'ask':''}" data-k="a" value="${esc(x.noA?'':x.a)}" placeholder="${x.noA?'بلا مؤلف':'اكتب اسم المؤلف'}"></label>
 ${nA?`<div class="elbq"><span>من مؤلفه؟ لم أجد اسمه في صفحاته الأولى ولا في اسم الملف.</span><button type="button" class="btn g sm" data-act="elb_noa" data-i="${i}">بلا مؤلف</button></div>`:''}
 <label class="elbf"><small>القسم${sn&&x.cf!=='high'&&!x.se?' · <i class="elbw">أتردد فيه، راجعه</i>':''}</small><select class="f elbsel">${elbOpt(x.s)}</select></label>
 ${x.why&&!x.se?`<small class="elby">${esc(x.why)}</small>`:''}${x.s2&&x.s2!==x.s&&EL.D[x.s2]?`<button type="button" class="chip elbs2" data-act="elb_s2" data-i="${i}">أو: ${esc(EL.D[x.s2].n)}</button>`:''}
 ${x.near?`<div class="elbn">في مكتبتك كتاب بعنوان قريب ومحتوى مختلف: «${esc(elbNm(x.near.name))}». قد يكون طبعة أخرى.</div>`:''}
 <a class="btn g sm elbo" href="${esc(x.f.url||'https://drive.google.com/file/d/'+x.f.id+'/view')}" target="_blank" rel="noopener">افتح الملف</a>`}</div>`}
function elbCard(x){const i=ELB.L.indexOf(x),el=document.querySelector('#sheet .elbc[data-i="'+i+'"]');if(el)el.outerHTML=elbCardH(x,i);elbProg();elbFoot()}
function elbProg(){const p=$('#elb_pg');if(!p)return;const n=ELB.L.length,d=ELB.L.filter(x=>x.st==='ok'||x.st==='err').length;p.hidden=!n||(d>=n&&!ELB.run);p.innerHTML=ELB.run?`<span class="elbsp"></span>قرأ ${d} من ${n}. تستطيع المراجعة أثناء القراءة.`:ELB.stop===2?'انتهت جلسة درايف. <button type="button" class="lnk" data-act="elb_go2">أكمل القراءة</button>':`بقي ${n-d} لم تُقرأ. <button type="button" class="lnk" data-act="elb_go2">أكمل القراءة</button>`}
const elbSel=()=>({J:ELB.L.filter(x=>x.on&&elbReady(x)),X:ELB.T.filter(x=>x.on&&!x.lk)});
function elbFoot(){const b=$('#elb_ok'),s=$('#elb_wt');if(!b)return;const {J,X}=elbSel(),W=ELB.L.filter(x=>x.on&&(x.st==='ok'||x.st==='err')&&!elbReady(x)).length;b.disabled=ELB.busy||!(J.length+X.length);if(!ELB.busy)b.textContent=J.length+X.length?'✓ اعتمد: '+[J.length?'انقل '+elbBk(J.length,1):'',X.length?elbCp(X.length,1)+' إلى السلة':''].filter(Boolean).join('، و'):'لا شيء جاهز للاعتماد';if(s){s.hidden=!W;s.textContent=elbBk(W)+' '+(W===1?'ينتظر':W===2?'ينتظران':'تنتظر')+' منك المؤلف أو القسم، ولن '+(W===1?'يُنقل':W===2?'يُنقلا':'تُنقل')+' قبلها.'}}
function sheetElb(){const n=ELB.L.length+ELB.more,t=ELB.T.length;openSheet(`<div class="hd"><h2>📥 فرز الوارد</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <p class="muted ndp">${ELB.res?ELB.res:`في الوارد ${elbBk(n+t)}: ${t?elbCp(t)+(n?'، و'+elbBk(n)+(n===1?' جديد':n===2?' جديدان':n<11?' جديدة':' جديداً'):''):'كلها جديدة، ولا نسخة مكررة بينها'}. لا يُنقل شيء ولا يُحذف قبل أن تعتمده.`}</p>
 ${t?`<div class="card ndg" data-fldx="1"><b>🧹 ${t===1?'نسخة لها مطابق':'نسخ لها مطابق'} في مكتبتك</b><small class="ndk">المحتوى نفسه تماماً وإن اختلف الاسم. المحدد يذهب إلى سلة درايف، ويُسترجع خلال 30 يوماً.</small>${ELB.T.map((x,i)=>`<label class="ndr ${x.lk?'lk':''}"><input type="checkbox" class="elbt1" data-i="${i}" ${x.lk?'disabled':x.on?'checked':''}><span>${esc(elbNm(x.f.name))}<small>${x.in?'مطابق لملف آخر في الوارد: ':'✓ باقٍ في '+esc(elbSecN(x.k.par))+': '}«${esc(elbNm(x.k.name))}»${x.lk?' · مرتبط بفائدة أو مشروع، فلا يُحذف':''}</small></span></label>`).join('')}</div>`:''}
 <p class="muted ndp" id="elb_pg" hidden></p><div id="elb_l">${ELB.L.map(elbCardH).join('')}</div>
 ${ELB.more?`<p class="muted ndp">هذه أول ${ELB.max} كتاباً. اعتمدها ثم افتح الفرز ثانية لـ${elbBk(ELB.more,1)}. وللدفعات الكبيرة اطلب خطة من دردشة المكتبة.</p>`:''}${ELB.oth?`<p class="muted ndp">وفي الوارد ${lpCn(ELB.oth,'ملف واحد ليس','ملفان ليسا','ملفات ليست','ملفاً ليست')} PDF، تُرك مكانه.</p>`:''}
 <div class="ndf"><p class="muted elbwt" id="elb_wt" hidden></p>${n+t?'<button type="button" class="btn w" id="elb_ok" data-act="elb_ok"></button>':'<button type="button" class="btn g w" data-act="elb_open">العودة إلى مكتبتي</button>'}</div>`);elbProg();elbFoot()}
/* ——— الشاشة الرئيسية ——— */
function elbBody(){const c=elbC(),on=elOn(),dt=c?nf({day:'numeric',month:'long'}).format(new Date(c.t)):'';
 if(!on)return `<div class="card" id="elb_b"><b>☁️ مكتبتك في درايف</b><div class="muted elbp">${c?`آخر قراءة (${dt}): ${elbBk(c.n)} في ${lpCn(c.s,'قسم واحد','قسمين','أقسام','قسماً')}، و${c.b?elbBk(c.b)+' في الوارد':'الوارد فارغ'}.`:'لم تُقرأ مكتبتك على هذا الجهاز بعد.'} ربط درايف يُطلب من جديد كل ساعة تقريباً.</div><button type="button" class="btn w" data-act="elb_conn">اربط درايف واقرأ مكتبتي</button></div>`;
 if(!EL.t||ELB.load||ELB.err)return `<div class="card" id="elb_b"><b>☁️ مكتبتك في درايف</b><div class="muted elbp">${ELB.err?'تعذّرت القراءة: '+esc(ELB.err):'<span class="elbsp"></span>يقرأ مكتبتك…'}</div>${ELB.err?'<button type="button" class="btn g w" data-act="elb_conn">أعد المحاولة</button>':''}</div>`;
 if(!EL.books)return `<div class="card" id="elb_b"><b>لم أجد «${EL_N}» في درايف</b><div class="muted elbp">تأكد من اسم المجلد في درايف، ثم أعد القراءة.</div><button type="button" class="btn g w" data-act="elb_conn">أعد القراءة</button></div>`;
 const k=elbCount(),pn=PLN.d?plnRows().length:0,U='https://drive.google.com/drive/folders/',l=ELB.last;
 return `<div id="elb_b"><div class="card"><div class="elbst"><span><b>${k.n}</b><small>كتاباً في الأقسام</small></span><span><b>${k.s}</b><small>قسماً رئيسياً</small></span><span class="${k.b?'on':''}"><b>${k.b}</b><small>في الوارد</small></span></div><div class="elbln"><small class="muted">✓ درايف مربوط</small><button type="button" class="lnk" data-act="elb_conn">↻ حدّث</button><a class="lnk" href="${U+EL.lib}" target="_blank" rel="noopener">افتح المكتبة في درايف</a></div></div>
 <div class="card"><b>📥 وارد الكتب</b><div class="muted elbp">${k.b?'يفحص المكرر أولاً، ثم يقترح اسم كل كتاب جديد وقسمه، وتعتمد أنت ما يُنقل.':'الوارد فارغ. ضع فيه كتبك الجديدة من درايف، ثم افرزها من هنا.'}</div>${k.b?`<button type="button" class="btn w" data-act="elb_sort">✨ افرز الوارد (${k.b})</button>`:`${EL.inbox?`<a class="btn g w" href="${U+EL.inbox}" target="_blank" rel="noopener">افتح الوارد في درايف</a>`:''}`}</div>
 <div class="card"><b>📦 خطة من الدردشة</b><div class="muted elbp">${pn?'جهّزت لك الدردشة توزيع '+plnCn(pn,1)+'. راجعها ثم نفّذها.':'للدفعات الكبيرة: اطلب من دردشة المكتبة أن تجهّز خطة توزيع، فتظهر هنا لتراجعها وتنفّذها.'}</div>${pn?`<button type="button" class="btn g w" data-act="pln_open">راجع الخطة (${pn})</button>`:''}</div>
 <div class="card"><b>🧹 النسخ المكررة</b><div class="muted elbp">يفحص درايف كله، ويعرض عليك الكتب التي لها أكثر من نسخة بالمحتوى نفسه.</div><button type="button" class="btn g w" data-act="dup_scan">افحص النسخ المكررة</button></div>
 ${l?`<div class="card"><b>↩ التراجع</b><div class="muted elbp">آخر عملية ${l.at?'('+nf({day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}).format(new Date(l.at))+')':''}: ${[l.n?'نُقل '+(l.ap?elbBk(l.n):plnCnE(l.n)):'',l.x?elbCp(l.x)+' إلى السلة':''].filter(Boolean).join('، و')}.</div><button type="button" class="btn g w" data-act="pln_undo">تراجع عنها</button></div>`:''}</div>`}
const plnCnE=n=>lpCn(n,'عنصر واحد','عنصران','عناصر','عنصراً');
const elbShown=()=>SETSEC==='elib'&&!!document.querySelector('#sheet .hd[data-set=elib]');
function elbPaint(){if(!elbShown())return;const b=$('#elb_b');if(b)b.outerHTML=elbBody()}
async function elbLoad(force){if(ELB.load)return;ELB.load=1;ELB.err='';elbPaint();try{await elLoad(force);if(EL.books){await plnLoad().catch(()=>{});await elbLast()}}catch(e){ELB.err=e.message||String(e)}ELB.load=0;elbPaint()}
/* سجل آخر عملية: النقل (L) والسلة (T) */
async function elbLast(){ELB.last=null;const O=await dFind("name='"+PLN_LOG+"' and trashed=false");PLN.log=O[0]||null;if(!PLN.log)return;try{const D=await plnGet(PLN.log.id);ELB.last={at:D.at||'',n:(D.L||[]).length,x:(D.T||[]).length,ap:D.id==='app'}}catch(e){ELB.last={at:'',n:0,x:0}}}
async function elbLog(L,T){const bl=new Blob([JSON.stringify({at:new Date().toISOString(),id:'app',L,T})],{type:'application/json'}),O=await dFind("name='"+PLN_LOG+"' and trashed=false");for(const o of O)await plnPatch(o.id,'',{name:'سجل توزيع الكتب - سابق '+ymd(Date.now())+' '+uid()+'.json'});PLN.log=await dUpload(bl,PLN_LOG,await elLogs());if(!PLN.log||!PLN.log.id)throw new Error('لم يُحفظ السجل')}
{const i=SET_SECS.findIndex(x=>x[0]==='libs');SET_SECS.splice(i<0?SET_SECS.length:i+1,0,['elib','📚','مكتبتي الإلكترونية',()=>{const c=elbC();return c?elbBk(c.n)+' في درايف · '+(c.b?elbBk(c.b)+' في الوارد':'الوارد فارغ'):'كتبك في درايف: الوارد والأقسام والنسخ المكررة'},'sec'])}
{const _b=setSecBody;setSecBody=function(k){return k==='elib'?elbBody():_b.apply(this,arguments)}}
{const _s=sheetSettings;sheetSettings=function(){const r=_s.apply(this,arguments);if(elbShown()){hlpInSheet('elib');if(elOn()&&!ELB.load)setTimeout(()=>elbLoad(),30)}return r}}
document.addEventListener('input',e=>{const t=e.target,c=t&&t.classList&&t.classList.contains('elbin')&&t.closest('.elbc');if(!c)return;const x=ELB.L[+c.dataset.i];if(!x)return;x[t.dataset.k]=t.value;x.ed=1;if(t.dataset.k==='a'){x.af='';x.noA=0;t.classList.toggle('ask',!t.value.trim());const q=c.querySelector('.elbq');if(q)q.hidden=!!t.value.trim()}c.querySelector('.elbt b').textContent=elbNm(elbFull(x));c.classList.toggle('nr',!elbReady(x));elbKeep(x);elbFoot()});
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.classList)return;if(t.classList.contains('elbt1')){const x=ELB.T[+t.dataset.i];if(x)x.on=t.checked;elbFoot();return}const c=t.closest&&t.closest('.elbc'),x=c&&ELB.L[+c.dataset.i];if(!x)return;if(t.classList.contains('elbon'))x.on=t.checked?1:0;else if(t.classList.contains('elbsel')){x.s=t.value;x.se=1}else return;elbKeep(x);elbCard(x)});
Object.assign(A,{
 elb_open:()=>sheetSettings('elib'),
 elb_conn:async()=>{try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}if(!DRV.full){toast('تحتاج إدارة المكتبة إلى إذن درايف الكامل. أعد الربط ووافق على الإذن كله');return}elbPaint();await elbLoad(true)},
 elb_sort:async(d,el)=>{if(ELB.run||ELB.busy){sheetElb();return}const o=el&&el.textContent;if(el){el.disabled=true;el.textContent='… يفحص المكرر'}try{await dAuth();await elLoad(true);ELB.oth=0;try{ELB.oth=(await elGet("'"+EL.inbox+"' in parents and trashed=false and mimeType!='application/pdf' and mimeType!='application/vnd.google-apps.folder'",'id',1)).length}catch(e){}elbScan();sheetElb();elbRun()}catch(e){toast('تعذّر الفحص: '+(e.message||e))}finally{if(el&&el.isConnected){el.disabled=false;el.textContent=o}}},
 elb_go2:async()=>{try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}elbRun()},
 elb_again:async d=>{const x=ELB.L[+d.i];if(!x||ELB.run)return;try{await dAuth()}catch(e){return}x.st='wait';elbRun()},
 elb_noa:d=>{const x=ELB.L[+d.i];if(!x)return;x.noA=1;x.a='';x.af='';elbKeep(x);elbCard(x)},
 elb_s2:d=>{const x=ELB.L[+d.i];if(!x)return;const o=x.s;x.s=x.s2;x.s2=o;x.se=1;elbKeep(x);elbCard(x)},
 elb_ok:async()=>{if(ELB.busy)return;const {J,X}=elbSel();if(!J.length&&!X.length)return;try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}
  const lo=J.filter(x=>x.cf!=='high'&&!x.se).length;if(!confirm([J.length?'نقل '+elbBk(J.length,1)+' إلى الأقسام'+(lo?' (منها '+elbBk(lo)+' ترددتُ في قسمها)':''):'',X.length?'ونقل '+elbCp(X.length,1)+' إلى سلة درايف':''].filter(Boolean).join('، ').replace(/^و/,'')+'؟ ويمكنك التراجع بعدها.'))return;
  ELB.busy=1;ELB.stop=1;const b=$('#elb_ok'),say=t=>{const q=$('#elb_ok');if(q){q.disabled=true;q.textContent=t}};say('… يحفظ سجل التراجع');
  const MJ=J.map(x=>({x,f:x.f,to:x.s,nm:elbFull(x)}));
  try{await elbLog(MJ.map(m=>[m.f.id,m.f.par,m.f.name,m.to]),X.map(x=>[x.f.id,x.f.par,x.f.name,x.k.id]))}catch(e){ELB.busy=0;elbFoot();toast('تعذّر حفظ سجل التراجع، فلم يتغير شيء: '+(e.message||e));return}
  let mv=0,tr=0,bad=0,n=0;const tot=MJ.length+X.length,step=()=>say('… '+(++n)+' من '+tot);
  let i=0;const W=async()=>{while(i<MJ.length){const m=MJ[i++],s=await plnPatch(m.f.id,'&addParents='+m.to+(m.f.par?'&removeParents='+m.f.par:''),m.nm!==m.f.name?{name:m.nm}:{}).catch(()=>'err');if(s==='ok'){m.f.par=m.to;m.f.name=m.nm;m.x.done=1;mv++}else bad++;step()}};await Promise.all([W(),W(),W()]);
  /* النسخة الباقية تُفحص قبل حذف مكررها */
  for(const x of X){let ok=false;try{const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(x.k.id)+'?fields=id,trashed,md5Checksum',{headers:dh()}),j=r.ok?await r.json():null;if(j&&!j.trashed&&j.md5Checksum===x.f.md5)ok=await plnPatch(x.f.id,'',{trashed:true})==='ok'}catch(e){}
   if(ok){x.done=1;tr++;EL.F=EL.F.filter(f=>f.id!==x.f.id);rdSt().b.forEach(b=>{if(b.src&&b.src.gid===x.f.id){b.src.gid=x.k.id;if(x.k.url)b.src.pdf=x.k.url}(b.vols||[]).forEach(v=>{if(v&&v.gid===x.f.id)v.gid=x.k.id})})}else bad++;step()}
  if(tr)prefsSave();elbDrop(MJ.filter(m=>m.x.done).map(m=>m.f.id));RPB.files=null;ELB.busy=0;ELB.last={at:new Date().toISOString(),n:mv,x:tr,ap:1};ELB.L=ELB.L.filter(x=>!x.done);ELB.T=ELB.T.filter(x=>!x.done);elbCount();
  const msg='✓ '+[mv?'نُقل '+elbBk(mv):'',tr?elbCp(tr)+' إلى السلة':''].filter(Boolean).join('، و')+(bad?'، وتعذّر '+bad:'');
  if(ELB.L.length||ELB.T.length){ELB.res=msg+'. وبقي في الوارد ما لم تعتمده. <button type="button" class="lnk" data-act="pln_undo">↩ تراجع</button>';if($('#elb_l')){sheetElb();if(ELB.L.some(x=>x.st==='wait')){ELB.stop=0;elbRun()}}}else if($('#elb_l'))sheetSettings('elib');toast(msg)},
 /* التراجع يعيد المنقول إلى مكانه واسمه، ويسترجع ما ذهب إلى السلة في العملية نفسها */
 pln_undo:async()=>{if(PLN.busy||ELB.busy||!PLN.log)return;try{await dAuth()}catch(e){return}if(!confirm('التراجع عن آخر عملية؟ تعود الكتب إلى أماكنها وأسمائها السابقة، ويُسترجع ما نُقل معها إلى السلة.'))return;PLN.busy=1;PLN.stop=0;let D;try{D=await plnGet(PLN.log.id);await elLoad()}catch(e){PLN.busy=0;toast('تعذّر فتح السجل');return}
  const M=plnMap(),J=(D.L||[]).filter(x=>{const f=M.get(x[0]);return f&&f.par===x[3]}),R=await plnRun(J,async x=>{const f=M.get(x[0]),s=await plnPatch(x[0],'&addParents='+x[1]+'&removeParents='+x[3],{name:x[2]});if(s==='ok'){f.par=x[1];f.name=x[2];try{for(const c of await dFind("shortcutDetails.targetId='"+x[0]+"' and '"+x[1]+"' in parents and trashed=false"))await plnPatch(c.id,'',{trashed:true})}catch(e){}}return s},'أُعيد');
  let tr=0,tb=0;for(const x of D.T||[]){if(await plnPatch(x[0],'',{trashed:false}).catch(()=>'')==='ok')tr++;else tb++}
  if(!R.bad&&!R.auth&&!tb){await plnPatch(PLN.log.id,'',{name:'سجل توزيع الكتب - أُعيد '+ymd(Date.now())+' '+uid()+'.json'}).catch(()=>{});PLN.log=null;ELB.last=null}
  PLN.busy=0;RPB.files=null;if((D.T||[]).length)EL.t=0;toast('↩ '+([R.ok?'أُعيد '+plnCnE(R.ok):'',tr?'استُرجعت '+elbCp(tr)+' من السلة':''].filter(Boolean).join('، و')||'لا شيء يُعاد')+(R.bad+tb?'، وتعذّر '+(R.bad+tb):''));
  if($('#pln_go'))sheetPln();else if($('#elb_l'))sheetSettings('elib');else if(elbShown())elbLoad()}});
/* ——— نافذة إضافة الملف لاختيار الكتاب وحده، والإدارة هنا ——— */
plnBtn=async()=>{};
{const _h=rpbHTML;rpbHTML=function(){return _h.apply(this,arguments).replace(/<button type="button" class="btn g w ndb" data-act="dup_scan">[^<]*<\/button>/,'')}}
/* ——— طريقة الاستخدام ——— */
HLP.elib={v:1,sec:'القراءة',t:'مكتبتي الإلكترونية',steps:[['افتحها','من ☰ ← الإعدادات ← «مكتبتي الإلكترونية». واربط درايف إن طُلب.'],['ضع الجديد في الوارد','ضع كتبك الجديدة بأي اسم في «'+DRV_IN_N+'» من درايف.'],['افرز الوارد','يفحص المكرر بالمحتوى أولاً، ثم يقرأ الصفحات الأولى من كل كتاب جديد، ويقترح اسمه وقسمه. عدّل ما تشاء، وأزل العلامة عمّا لا تريد نقله.'],['اعتمد','زر «اعتمد» وحده ينقل الكتب إلى أقسامها، وينقل المكرر إلى سلة درايف.']],
 warn:['إن لم يظهر المؤلف في الكتاب ولا في اسم الملف سألك عنه، ولا يكتبه من عنده. ولن يُنقل الكتاب حتى تكتبه أو تختار «بلا مؤلف».','التراجع لآخر عملية فقط، وما في سلة درايف يبقى 30 يوماً.','يُرسل إلى الذكاء اسم الملف وصور صفحاته الأربع الأولى وأسماء الأقسام، لا الكتاب كله.'],
 hidden:['«أتردد فيه» بجانب القسم يعني أن الاقتراح ضعيف، فراجعه.','اقتراحات الفرز وتعديلاتك تبقى إن أغلقت النافذة قبل الاعتماد.','للدفعات الكبيرة اطلب خطة من دردشة المكتبة، فتظهر في بطاقة «خطة من الدردشة».','لا تُمس مكتبة التشريعات ولا مجلد الكندل ولا الدورات.']};
HLP_ORDER.push('elib');
try{HLP.rdadd.v=9;HLP.rdadd.hidden=HLP.rdadd.hidden.map(x=>/أسفل نافذة المكتبة/.test(x)?'فحص النسخ المكررة وفرز الوارد في الإعدادات ← «مكتبتي الإلكترونية».':x);HLP.reading.v=(HLP.reading.v||1)+1;HLP.reading.hidden.unshift('الإعدادات ← «مكتبتي الإلكترونية»: فرز الوارد إلى الأقسام، والنسخ المكررة، والتراجع.')}catch(e){}
