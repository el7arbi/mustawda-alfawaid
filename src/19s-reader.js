/* قارئ الكتب ومشغّل الكتاب الصوتي في «قراءاتي» (v2.76) — الملف على الجهاز (IndexedDB)، والتظليل والملاحظات وموضع القراءة في PREFS.rd فتظهر على كل الأجهزة.
   مستند المراجعة: «قارئ الكتب في قراءاتي — مراجعة أفضل تطبيقات القراءة» (اختيارات يحيى: أ الجهاز ثم درايف، أ معاني الألوان، أ القارئ والمشغّل معاً) */
const RD_HL=[['y','💡','فائدة','#f7d64a'],['g','📖','تعريف أو مصطلح','#6fcf8e'],['b','📜','دليل أو نص منقول','#6fb3f2'],['r','⭐','مسألة مشكلة أو نقد','#f28b82']];
const rdHlC=k=>(RD_HL.find(x=>x[0]===k)||RD_HL[0]);
/* التخزين على الجهاز */
const RDB={db:null};
function rdDb(){return new Promise((ok,no)=>{if(RDB.db)return ok(RDB.db);try{const r=indexedDB.open('moeen-books',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('f')}catch(e){}};r.onsuccess=()=>{RDB.db=r.result;ok(r.result)};r.onerror=()=>no(r.error||new Error('IndexedDB'))}catch(e){no(e)}})}
async function rdFPut(k,v){const db=await rdDb();return new Promise((ok,no)=>{const t=db.transaction('f','readwrite');t.objectStore('f').put(v,k);t.oncomplete=()=>ok(true);t.onerror=()=>no(t.error)})}
async function rdFGet(k){const db=await rdDb();return new Promise((ok,no)=>{const t=db.transaction('f','readonly'),r=t.objectStore('f').get(k);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error)})}
async function rdFDel(k){const db=await rdDb();return new Promise((ok,no)=>{const t=db.transaction('f','readwrite');t.objectStore('f').delete(k);t.oncomplete=()=>ok(true);t.onerror=()=>no(t.error)})}
function rdHas(){try{return JSON.parse(localStorage.getItem('rdHas')||'{}')}catch(e){return {}}}
function rdHasSet(id,k,v){const H=rdHas();H[id]=H[id]||{};if(v)H[id][k]=v;else delete H[id][k];if(!Object.keys(H[id]).length)delete H[id];try{localStorage.setItem('rdHas',JSON.stringify(H))}catch(e){}}
const rdMB=n=>(n/1048576).toFixed(n>10485760?0:1)+' م.ب';
function rdAnn(id){const R=rdSt();R.ann=R.ann||{};return R.ann[id]=R.ann[id]||[]}
function rdBm(id){const R=rdSt();R.bm=R.bm||{};return R.bm[id]=R.bm[id]||[]}
const rdAudOk=u=>/^https?:\/\/.+\.(mp3|m4a|m4b|aac|ogg|opus|wav)(\?|$)/i.test(String(u||''));
async function rdAddFile(id,kind,f){if(!f)return;const b=rdB(id);if(!b)return;if(kind==='pdf'&&!/pdf$/i.test(f.type||'')&&!/\.pdf$/i.test(f.name||'')){toast('اختر ملف PDF');return}
 if(kind==='aud'&&!/^audio\//.test(f.type||'')&&!/\.(mp3|m4a|m4b|aac|ogg|opus|wav)$/i.test(f.name||'')){toast('اختر ملفاً صوتياً');return}
 toast('يحفظ الملف على هذا الجهاز…');try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist().catch(()=>{});
  await rdFPut(kind+':'+id,{blob:f,name:f.name||'',size:f.size||0,type:f.type||'',at:Date.now()});rdHasSet(id,kind,f.size||1);toast('✓ حُفظ الملف على هذا الجهاز ('+rdMB(f.size||0)+')');render()}catch(e){toast('تعذّر الحفظ: '+(e.message||e))}}
/* بطاقة القارئ في صفحة الكتاب */
function rdReaderCard(b){const H=rdHas()[b.id]||{},A=rdAnn(b.id),bm=rdBm(b.id),au=b.aud||{},aurl=rdAudOk((b.src||{}).au);
 return `<div class="card rdrc"><div class="rdrch"><b>📚 الكتاب في التطبيق</b>${A.length||bm.length?`<button class="lnk" data-act="rd_notes" data-id="${b.id}">📒 دفتر الكتاب (${A.length})</button>`:''}</div>
 ${H.pdf?`<button class="btn w rdrbig" data-act="rd_read" data-id="${b.id}">📖 اقرأ في التطبيق${b.rpos?' · ص '+b.rpos:''}</button>`:`<button class="btn g w" data-act="rd_pdfadd" data-id="${b.id}">📄 أضف ملف PDF من جهازك</button>`}
 ${H.aud||aurl?`<button class="btn s w" data-act="rd_listen" data-id="${b.id}">🎧 استمع${au.pos?' · '+rdHMS(au.pos):''}${au.dur?' من '+rdHMS(au.dur):''}</button>`:`<button class="btn g w" data-act="rd_audadd" data-id="${b.id}">🎧 أضف ملف الكتاب الصوتي</button>`}
 <small class="muted">${H.pdf||H.aud?'الملف محفوظ على هذا الجهاز وحده'+(H.pdf?' · PDF '+rdMB(H.pdf):'')+(H.aud&&H.aud>1?' · صوت '+rdMB(H.aud):'')+'، وتظليلك وموضعك يظهران على كل أجهزتك.':'يُحفظ الملف على هذا الجهاز وحده، ولا يُرفع. وتظليلك وملاحظاتك وموضع قراءتك تظهر على كل أجهزتك.'}</small>
 ${H.pdf||H.aud?`<div class="rdrcx">${H.pdf?`<button class="lnk" data-act="rd_fdel" data-id="${b.id}" data-k="pdf">احذف نسخة PDF من هذا الجهاز</button>`:''}${H.aud?`<button class="lnk" data-act="rd_fdel" data-id="${b.id}" data-k="aud">احذف الصوت من هذا الجهاز</button>`:''}</div>`:''}
 <input type="file" id="rd_pdff" accept="application/pdf,.pdf" style="display:none"><input type="file" id="rd_audf" accept="audio/*,.mp3,.m4a,.m4b" style="display:none"></div>`}
const rdHMS=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
/* نص الكتاب العربي: كثير من ملفات PDF العربية تحفظ الحروف بأشكال العرض وبالترتيب البصري، فيُعاد ترتيبها سطراً سطراً من اليمين ويُطبَّع الشكل (NFKC) */
const RD_AR=/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/,RD_PF=/[\uFB50-\uFDFF\uFE70-\uFEFF]/;
function rdOrderText(parts){const P=parts.filter(x=>x&&x.t!=null&&x.h>0).sort((a,b)=>a.y-b.y);const lines=[];P.forEach(x=>{const L=lines.find(l=>Math.abs(l.y-x.y)<Math.max(l.h,x.h)*0.55);if(L){L.it.push(x);L.h=Math.max(L.h,x.h)}else lines.push({y:x.y,h:x.h,it:[x]})});
 return lines.map(l=>{const ar=l.it.some(x=>RD_AR.test(x.t));const it=l.it.filter(x=>x.t.trim()).sort((a,b)=>ar?(b.x+b.w)-(a.x+a.w):a.x-b.x);let out='',prev=null;
  it.forEach(x=>{let t=x.t;if(ar&&t.length>1&&RD_PF.test(t))t=[...t].reverse().join('');if(prev){const gap=ar?prev.x-(x.x+x.w):x.x-(prev.x+prev.w);if(gap>Math.max(prev.h,x.h)*0.18&&!/\s$/.test(out))out+=' '}out+=t;prev=x});return out}).join('\n').normalize('NFKC')/* لام ألف في بعض ملفات PDF تخرج مقلوبة: «اإلعجاب» و«األول» و«االجتماع» و«إال». تُصحَّح الصور التي لا توجد في العربية وحدها */.replace(/ا([إأآا])ل/g,'ال$1').replace(/(^|[^\p{L}])إال(?=$|[^\p{L}])/gu,'$1إلا').replace(/[ \t]+/g,' ').trim()}
function rdTcText(tc){return rdOrderText(tc.items.filter(x=>x.str!=null).map(x=>({t:x.str,x:x.transform[4],y:-x.transform[5],w:x.width||0,h:x.height||Math.abs(x.transform[3])||1})))}
function rdSelText(){const sel=window.getSelection();if(!sel.rangeCount)return '';const rg=sel.getRangeAt(0),pr=$('#rdr_pw').getBoundingClientRect();
 const sp=[...document.querySelectorAll('#rdr_tl span')].filter(e=>{try{return rg.intersectsNode(e)}catch(x){return false}});if(!sp.length)return String(sel).normalize('NFKC');
 return rdOrderText(sp.map(e=>{const r=e.getBoundingClientRect();return {t:e.textContent,x:r.left-pr.left,y:r.top-pr.top+r.height,w:r.width,h:r.height}}))}
/* القارئ */
const RDR={b:null,pdf:null,p:1,n:0,zoom:1,mode:'',busy:false,txt:{},pend:null,scale:1};
function rdTheme(){return localStorage.getItem('rdTheme')||'l'}
async function rdOpen(id){const b=rdB(id);if(!b)return;let f=null;try{f=await rdFGet('pdf:'+id)}catch(e){}
 if(!f){rdHasSet(id,'pdf',0);toast('لا توجد نسخة على هذا الجهاز، أضف الملف');render();return}
 closeSheet();RDR.b=b;RDR.ar=null;RDR.arE='';RDR.zoom=+localStorage.getItem('rdZoom')||1;RDR.mode='';RDR.txt={};
 let el=$('#rdr');if(!el){el=document.createElement('div');el.id='rdr';document.body.appendChild(el)}
 document.documentElement.classList.add('rdon');el.className='rdr th-'+rdTheme();
 el.innerHTML=`<div class="rdrtop"><button class="ib" data-act="rd_rclose" aria-label="إغلاق">${ic('x')}</button><div class="rdrtt"><b>${esc(b.t)}</b><small id="rdr_meta">يفتح الكتاب…</small></div>
 <button class="ib rdrinfo" data-act="rd_legend" aria-label="معاني ألوان التظليل">!</button><button class="ib" data-act="rd_nb" aria-label="دفتر الكتاب">📒</button><button class="ib" data-act="rd_rset" aria-label="إعدادات القارئ">${ic('gear')}</button></div>
 <div class="rdrpg" id="rdr_pg"><div class="rdrpw" id="rdr_pw"><canvas id="rdr_cv"></canvas><div class="rdhl" id="rdr_hl"></div><div class="rdtl" id="rdr_tl"></div><div class="rdarea" id="rdr_ar"></div></div></div>
 <div class="rdrbar"><button class="ib" data-act="rd_pgn" data-d="1" aria-label="الصفحة التالية">‹</button>
 <button class="rdrpn" data-act="rd_pgj"><b id="rdr_pn">…</b><small id="rdr_left"></small></button>
 <button class="ib" data-act="rd_pgn" data-d="-1" aria-label="الصفحة السابقة">›</button></div>
 <div class="rdrtools"><button data-act="rd_tool" data-k="area" class="${RDR.mode==='area'?'on':''}" id="rdr_area">▭ تحديد منطقة</button><button data-act="rd_bmk" id="rdr_bmk">🔖 علامة</button><button data-act="rd_pnote">✎ ملاحظة على الصفحة</button>${S.rdT&&S.rdT.bid===b.id?`<span class="rdrclk">⏱ <i data-rdclk>${rdClk()}</i></span>`:''}</div>
 <div id="rdr_pop" class="rdrpop" hidden></div><div id="rdr_sel" class="rdrsel" hidden>${RD_HL.map(([k,e,n,c])=>`<button data-act="rd_hlsel" data-k="${k}" style="--c:${c}" title="${n}" aria-label="${n}"></button>`).join('')}<button data-act="rd_selx" class="x">✕</button></div>`;
 try{const P=await pdfJs();const buf=await f.blob.arrayBuffer();RDR.pdf=await P.getDocument({data:buf,disableFontFace:true}).promise;RDR.n=RDR.pdf.numPages;
  if(!b.pg){b.pg=RDR.n;prefsSave()}RDR.p=Math.min(RDR.n,Math.max(1,b.rpos||b.cur||1));
  if(!S.rdT){S.rdT={bid:b.id,t0:Date.now(),st0:Date.now(),acc:0,run:1,mode:localStorage.getItem('rdMode')||'flex',pq:'',tech:'',sq:[],lastBr:false,p1:RDR.p,p2:RDR.p,rdr:1};rdTSave();toast('⏱ بدأت جلسة القراءة')}
  else if(S.rdT.bid===b.id){if(S.rdT.p1==null)S.rdT.p1=RDR.p;if(!S.rdT.run){S.rdT.t0=Date.now();S.rdT.run=1}rdTSave()}
  {const tl=$('.rdrtools');if(tl&&S.rdT&&S.rdT.bid===b.id&&!tl.querySelector('.rdrclk'))tl.insertAdjacentHTML('beforeend','<span class="rdrclk">⏱ <i data-rdclk>'+rdClk()+'</i></span>')}
  await rdRender();rdBindGestures()}catch(e){const m=$('#rdr_meta');if(m)m.textContent='تعذّر فتح الملف: '+(e.message||e)}}
async function rdRender(){const b=RDR.b;if(!b||!RDR.pdf)return;const p=RDR.p;RDR.busy=true;const pg=await RDR.pdf.getPage(p);const box=$('#rdr_pg');if(!box)return;
 const vw=Math.min(box.clientWidth||360,900)-16,v1=pg.getViewport({scale:1}),scale=vw*RDR.zoom/v1.width,vp=pg.getViewport({scale}),dpr=Math.min(2.5,window.devicePixelRatio||1);RDR.scale=scale;
 const cv=$('#rdr_cv'),pw=$('#rdr_pw');cv.width=Math.floor(vp.width*dpr);cv.height=Math.floor(vp.height*dpr);cv.style.width=vp.width+'px';cv.style.height=vp.height+'px';pw.style.width=vp.width+'px';pw.style.height=vp.height+'px';
 await pg.render({canvasContext:cv.getContext('2d'),viewport:vp,transform:dpr!==1?[dpr,0,0,dpr,0,0]:null}).promise;
 const tl=$('#rdr_tl');tl.innerHTML='';tl.style.setProperty('--scale-factor',scale);
 try{const tc=await pg.getTextContent();RDR.txt[p]=rdTcText(tc);if(tc.items.length){const P=window.pdfjsLib;await P.renderTextLayer({textContentSource:tc,container:tl,viewport:vp,textDivs:[]}).promise}}catch(e){}
 rdDrawHl();rdMeta();rdArDraw();RDR.busy=false;
 if(S.rdT&&S.rdT.bid===b.id){S.rdT.p2=Math.max(+S.rdT.p2||0,p);rdTSave()}b.rpos=p;if(p>(+b.cur||0)&&b.st==='now')b.cur=p;clearTimeout(RDR.svT);RDR.svT=setTimeout(()=>prefsSave(),4000)}
function rdMeta(){const b=RDR.b;if(!b)return;const p=RDR.p,n=RDR.n,pc=rdPace(b);$('#rdr_pn').textContent='ص '+p+' من '+n;
 const left=pc.pph&&n>p?Math.round((n-p)*60/pc.pph):0;$('#rdr_left').textContent=left?'تبقّى نحو '+rdMinStr(left)+' على سرعتك':'';
 const m=$('#rdr_meta');if(m)m.textContent=Math.round(p*100/n)+'%'+(rdAnn(b.id).filter(a=>a.p===p).length?' · في هذه الصفحة '+rdAnn(b.id).filter(a=>a.p===p).length+' تظليل':'');
 const bk=$('#rdr_bmk');if(bk)bk.classList.toggle('on',rdBm(b.id).some(x=>x.p===p))}
function rdDrawHl(){const b=RDR.b,el=$('#rdr_hl');if(!b||!el)return;const W=parseFloat($('#rdr_pw').style.width),H=parseFloat($('#rdr_pw').style.height);
 el.innerHTML=rdAnn(b.id).filter(a=>a.p===RDR.p&&(a.r||[]).length&&a.id!==RDR.arE).map(a=>a.r.map(([x,y,w,h])=>`<i data-act="rd_hlopen" data-id="${a.id}" class="${a.area?'ar':''} ${a.n?'nt':''}" style="left:${x*W}px;top:${y*H}px;width:${w*W}px;height:${h*H}px;--c:${rdHlC(a.c)[3]}"></i>`).join('')).join('')}
async function rdGo(p){p=Math.max(1,Math.min(RDR.n,p));if(p===RDR.p||RDR.busy)return;RDR.p=p;if(RDR.ar)rdArSet(null);rdPopClose();await rdRender();const g=$('#rdr_pg');if(g)g.scrollTop=0}
function rdBindGestures(){const g=$('#rdr_pg');if(!g||g._b)return;g._b=1;let sx=0,sy=0,t0=0;
 g.addEventListener('touchstart',e=>{if(RDR.mode==='area'||e.touches.length>1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;t0=Date.now()},{passive:true});
 g.addEventListener('touchend',e=>{if(RDR.mode==='area'||!t0)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;t0=0;const sel=String(window.getSelection()||'');if(sel.trim())return;
  if(Math.abs(dx)>70&&Math.abs(dy)<60&&RDR.zoom<=1){const rtl=(RDR.b.rdir||'rtl')==='rtl';rdGo(RDR.p+((dx>0)===rtl?1:-1))}},{passive:true});
 rdArBind($('#rdr_ar'));
 document.addEventListener('selectionchange',rdSelChange)}
/* مربع «تحديد منطقة» (2.93، طلب يحيى 27 ديسمبر): يبقى بعد رسمه، وتُضبط حدوده من الزوايا والأضلاع ويُنقل من وسطه، ثم يُعتمد. RDR.ar بنسب الصفحة، وRDR.arE معرّف تظليل محفوظ تُعدَّل حدوده */
const RD_ARH=['nw','n','ne','e','se','s','sw','w'];
function rdArMode(on){RDR.mode=on?'area':'';const a=$('#rdr_ar'),b=$('#rdr_area');if(a)a.classList.toggle('on',on);if(b)b.classList.toggle('on',on)}
function rdArSet(R,id){const was=RDR.arE;RDR.ar=R;RDR.arE=R?id||'':'';if(R&&RDR.mode!=='area')rdArMode(true);if(was!==RDR.arE)rdDrawHl();rdArDraw()}
function rdArDraw(){const ar=$('#rdr_ar'),R=RDR.ar;if(!ar)return;let b=ar.querySelector('b');ar.classList.toggle('has',!!R);
 if(!R){if(b)b.remove();rdArBar(false);return}
 if(!b){b=document.createElement('b');b.innerHTML=RD_ARH.map(h=>`<i data-h="${h}"></i>`).join('');ar.appendChild(b)}
 Object.assign(b.style,{left:R[0]*100+'%',top:R[1]*100+'%',width:R[2]*100+'%',height:R[3]*100+'%'});
 b.classList.toggle('tl',R[3]*ar.clientHeight>=96);b.classList.toggle('wd',R[2]*ar.clientWidth>=120)}
function rdArBar(on){const t=$('#rdr .rdrtools');if(!t)return;let x=t.querySelector('.rdarb');if(!on){if(x)x.remove();t.classList.remove('arx');t.style.minHeight='';return}
 if(x)x.remove();else t.style.minHeight=t.offsetHeight+'px';t.classList.add('arx');const ed=!!RDR.arE;
 t.insertAdjacentHTML('beforeend',`<div class="rdarb"><small>اسحب الزوايا أو الأضلاع لضبط الحدود، واسحب الوسط لنقل المربع.</small><div><button class="btn" data-act="rd_arok">${ed?'✓ احفظ الحدود':'✓ اعتمد المنطقة'}</button>${ed?'':'<button class="btn g" data-act="rd_arnew">↺ ارسم من جديد</button>'}<button class="btn g" data-act="rd_arx">إلغاء</button></div></div>`)}
function rdArMove(h,R0,dx,dy){const ar=$('#rdr_ar'),mw=Math.min(R0[2],28/ar.clientWidth),mh=Math.min(R0[3],16/ar.clientHeight),cl=(v,a,b)=>Math.max(a,Math.min(b,v));let l=R0[0],t=R0[1],r=l+R0[2],b=t+R0[3];
 if(h==='mv'){l=cl(l+dx,0,1-R0[2]);t=cl(t+dy,0,1-R0[3]);return [l,t,R0[2],R0[3]]}
 if(h.includes('w'))l=cl(l+dx,0,r-mw);if(h.includes('e'))r=cl(r+dx,l+mw,1);if(h.includes('n'))t=cl(t+dy,0,b-mh);if(h.includes('s'))b=cl(b+dy,t+mh,1);return [l,t,r-l,b-t]}
function rdArBind(ar){let D=null,raf=0;const pt=()=>{const r=ar.getBoundingClientRect();return [(D.cx-r.left)/r.width,(D.cy-r.top)/r.height]};
 const upd=()=>{const [x,y]=pt(),c=v=>Math.max(0,Math.min(1,v));if(D.h==='new'){const a=c(x),b=c(y);RDR.ar=[Math.min(a,D.x),Math.min(b,D.y),Math.abs(a-D.x),Math.abs(b-D.y)]}else RDR.ar=rdArMove(D.h,D.R,x-D.x,y-D.y);rdArDraw()};
 /* حين يبلغ الإصبع حافة الشاشة تتحرك الصفحة، ليمتد المربع إلى ما وراء الظاهر منها */
 const edge=()=>{raf=0;if(!D)return;const g=$('#rdr_pg');if(!g)return;const q=g.getBoundingClientRect(),m=34,sp=(v,a,b)=>v<a+m?-7:v>b-m?7:0,sx=g.scrollLeft,sy=g.scrollTop;
  g.scrollTop+=sp(D.cy,q.top,q.bottom);if(g.scrollWidth>g.clientWidth+16)g.scrollLeft+=sp(D.cx,q.left,q.right);if(g.scrollTop!==sy||g.scrollLeft!==sx){upd();raf=requestAnimationFrame(edge)}};
 ar.addEventListener('pointerdown',e=>{if(RDR.mode!=='area'||D)return;const hd=e.target.closest('[data-h]'),bx=e.target.closest('b');if(RDR.ar&&!bx)return;e.preventDefault();D={id:e.pointerId,cx:e.clientX,cy:e.clientY};const [x,y]=pt();D.x=x;D.y=y;D.h=hd?hd.dataset.h:bx?'mv':'new';D.R=RDR.ar&&RDR.ar.slice();try{ar.setPointerCapture(e.pointerId)}catch(x){}});
 ar.addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;D.cx=e.clientX;D.cy=e.clientY;upd();if(!raf)raf=requestAnimationFrame(edge)});
 const end=e=>{if(!D||e.pointerId!==D.id)return;const h=D.h;D=null;if(h==='new'){const R=RDR.ar;if(!R||R[2]<0.04||R[3]<0.012){RDR.ar=null;rdArDraw();toast('اسحب إصبعك لترسم المستطيل');return}rdArBar(true)}};
 ar.addEventListener('pointerup',end);ar.addEventListener('pointercancel',end)}
function rdSelChange(){const s=$('#rdr_sel');if(!s||!RDR.b)return;const sel=window.getSelection();const t=String(sel||'').trim();const tl=$('#rdr_tl');
 if(!t||!sel.rangeCount||!tl||!tl.contains(sel.anchorNode)){s.hidden=true;return}const r=sel.getRangeAt(0).getBoundingClientRect();s.hidden=false;s.style.top=Math.max(60,r.top-52)+'px'}
function rdSelRects(){const sel=window.getSelection();if(!sel.rangeCount)return [];const pr=$('#rdr_pw').getBoundingClientRect();const L=[...sel.getRangeAt(0).getClientRects()].filter(r=>r.width>1&&r.height>1);
 const out=[];L.forEach(r=>{const x=(r.left-pr.left)/pr.width,y=(r.top-pr.top)/pr.height,w=r.width/pr.width,h=r.height/pr.height;const last=out[out.length-1];if(last&&Math.abs(last[1]-y)<0.004&&Math.abs(last[3]-h)<0.01&&x<=last[0]+last[2]+0.01&&x+w>=last[0]-0.01){const nx=Math.min(last[0],x),nr=Math.max(last[0]+last[2],x+w);last[0]=nx;last[2]=nr-nx}else out.push([x,y,w,h])});return out.slice(0,40)}
function rdAddAnn(o){const b=RDR.b;const a=Object.assign({id:uid(),p:RDR.p,at:Date.now(),c:'y',t:'',n:'',r:[]},o);rdAnn(b.id).push(a);prefsSave();rdDrawHl();rdMeta();return a}
async function rdAreaPick(R){const cv=$('#rdr_cv');const sx=cv.width,sy=cv.height;const c=document.createElement('canvas');const w=Math.max(1,Math.floor(R[2]*sx)),h=Math.max(1,Math.floor(R[3]*sy));c.width=w;c.height=h;
 c.getContext('2d').drawImage(cv,Math.floor(R[0]*sx),Math.floor(R[1]*sy),w,h,0,0,w,h);const img=c.toDataURL('image/jpeg',0.88);
 rdPop(`<b>▭ المنطقة المحددة · ص ${RDR.p}</b><img class="rdarimg" src="${img}" alt=""><label class="l">نصها${S.aiOn?' (يقرؤه الذكاء)':''}</label><textarea id="rdp_t" class="f" rows="4" placeholder="${S.aiOn?'يقرأ النص…':'اكتب النص المهم هنا'}"></textarea>
 <div class="rdpc">${RD_HL.map(([k,e,n,col])=>`<button data-act="rd_arsave" data-k="${k}" style="--c:${col}"><i></i>${e} ${n}</button>`).join('')}</div><div class="rdpf"><button class="lnk" data-act="rd_arre">↔ عدّل الحدود</button><button class="lnk" data-act="rd_popx">إلغاء</button></div>`);
 const P=RDR.pend={r:[R],img};if(S.aiOn){try{const o=parseJSON(await ai('ocr',{img,how:'crop',mt:'image/jpeg'}))||{};const t=RDR.pend===P&&$('#rdp_t');if(t&&!t.value.trim())t.value=String(o.text||'').trim();if(t&&!t.value)t.placeholder='لم يُقرأ نص، اكتبه بنفسك'}catch(e){const t=RDR.pend===P&&$('#rdp_t');if(t)t.placeholder='تعذّرت القراءة، اكتب النص بنفسك'}}}
function rdPop(h){const p=$('#rdr_pop');if(!p)return;p.innerHTML=h;p.hidden=false}
function rdPopClose(){const p=$('#rdr_pop');if(p){p.hidden=true;p.innerHTML=''}const s=$('#rdr_sel');if(s)s.hidden=true}
function rdAnnPop(a){const b=RDR.b||rdB(S.rdNb),fw=a.fw&&S.items.find(i=>i.id===a.fw),au=b&&b.auk;const C=rdHlC(a.c);
 return `<div class="rdph"><span class="rdpdot" style="--c:${C[3]}"></span><b>${C[1]} ${C[2]} · ص ${a.p}</b></div>${a.pn?'':`<textarea id="rdp_tt" class="f rdpt" rows="3" placeholder="نص التظليل">${esc(a.t||'')}</textarea>${a.r&&a.r.length&&RDR.b&&RDR.p===a.p?`<button class="lnk" data-act="rd_hlocr" data-id="${a.id}">🔤 النص غير سليم؟ اقرأه من الصورة${S.aiOn?'':' (يحتاج الذكاء)'}</button>`:''}${a.area&&a.r&&a.r.length&&RDR.b&&RDR.p===a.p?`<button class="lnk" data-act="rd_ared" data-id="${a.id}">↔ عدّل حدود المنطقة</button>`:''}`}
 <div class="rdpc sm">${RD_HL.map(([k,e,n,col])=>`<button data-act="rd_hlc" data-id="${a.id}" data-k="${k}" style="--c:${col}" class="${a.c===k?'on':''}" title="${n}"><i></i></button>`).join('')}</div>
 <label class="l">ملاحظتك</label><textarea id="rdp_n" class="f" rows="2" placeholder="لماذا ظللته؟ وبماذا يرتبط عندك؟">${esc(a.n||'')}</textarea>
 <div class="rdpa">${fw?`<button class="btn g" data-act="open" data-id="${fw.id}">✓ فائدة · افتحها</button>`:`<button class="btn" data-act="rd_hlfw" data-id="${a.id}">💡 اجعله فائدة</button>`}
 <button class="btn g" data-act="rd_hlqa" data-id="${a.id}">🃏 بطاقة أنكي</button>${au?`<button class="btn g" data-act="rd_hlau" data-id="${a.id}">✍️ إلى مشروع التأليف</button>`:''}${S.aiOn&&a.t?`<button class="btn ai" data-act="rd_hlexp" data-id="${a.id}">🧭 اشرح لي</button>`:''}</div><div id="rdp_x"></div>
 <div class="rdpf"><button class="lnk" data-act="rd_hlsave" data-id="${a.id}">حفظ الملاحظة</button><button class="lnk" data-act="rd_hldel" data-id="${a.id}" style="color:var(--danger)">حذف التظليل</button><button class="lnk" data-act="rd_popx">إغلاق</button></div>`}
function rdFindAnn(id){const R=rdSt();for(const k in (R.ann||{})){const a=R.ann[k].find(x=>x.id===id);if(a)return [a,k]}return [null,null]}
function rdAnnFw(a,bid){const b=rdB(bid);if(!b)return null;if(a.fw){const x=S.items.find(i=>i.id===a.fw);if(x)return x}if(rdEnsureSub(b))prefsSave();
 const c=a.c||'y',txt=(a.t||'').trim()+(a.n?'\n\n'+a.n:'');const it=fix({id:uid(),text:txt||('ملاحظة على ص '+a.p),field:LP_LIB,notebook:LP_BKS,topic:b.top||rdTop(b),type:'كتاب',degree:c==='b'?'نص منقول':c==='g'?'مفهوم ومصطلح':'',icon:rdHlC(c)[1],ref:{author:b.aut||'',title:b.t||'',page:String(a.p)},created:Date.now()});
 if(!it.degree)delete it.degree;S.items.push(it);a.fw=it.id;save();prefsSave();return it}
function rdNotesHTML(b,filt){const A=rdAnn(b.id).slice().sort((x,y)=>(x.p||1e6)-(y.p||1e6)||(x.loc||0)-(y.loc||0)||x.at-y.at).filter(a=>!filt||a.c===filt),bm=rdBm(b.id).slice().sort((x,y)=>x.p-y.p);
 return `<div class="rdnbf"><button class="chip ${!filt?'on':''}" data-act="rd_nbf" data-k="">الكل ${rdAnn(b.id).length}</button>${RD_HL.map(([k,e,n,c])=>{const m=rdAnn(b.id).filter(a=>a.c===k).length;return m?`<button class="chip ${filt===k?'on':''}" data-act="rd_nbf" data-k="${k}"><i class="rdpdot" style="--c:${c}"></i> ${n} ${m}</button>`:''}).join('')}</div>
 ${bm.length?`<div class="rdnbm">${bm.map(x=>`<button data-act="rd_nbgo" data-p="${x.p}">🔖 ص ${x.p}${x.n?' · '+esc(x.n):''}</button>`).join('')}</div>`:''}
 ${A.length?A.map(a=>`<div class="rdnbi" style="--c:${rdHlC(a.c)[3]}"><button data-act="rd_nbgo" data-p="${a.p}" data-id="${a.id}"><small>${a.p?'ص '+a.p:a.loc?'موقع '+a.loc:'بلا صفحة'} · ${rdHlC(a.c)[2]}${a.src==='pdf'?' · من الملف':a.src==='rw'?' · Readwise':a.src==='imp'?' · مستورد':''}${a.area?' · منطقة':''}${a.fw?' · ✓ فائدة':''}</small><b>${esc((a.t||'').slice(0,240))||'<i>ملاحظة على الصفحة</i>'}</b>${a.n?`<span>✎ ${esc(a.n.slice(0,200))}</span>`:''}</button></div>`).join(''):'<small class="muted">لا تظليل بعد. ظلّل النص، أو اضغط «▭ تحديد منطقة» في الكتاب الممسوح.</small>'}`}
function rdLegendHTML(){return `<div class="rdleg2"><b>معاني ألوان التظليل</b>${RD_HL.map(([k,e,n,c])=>`<div><i style="--c:${c}"></i><span><b>${e} ${n}</b><small>${{y:'ما تريد تقييده وتذكّره',g:'تعريف تحتاج الرجوع إليه، ويُحفظ فائدةً من نوع «مفهوم ومصطلح»',b:'آية أو حديث أو نص قانوني أو قول تنقله كما هو، ويُحفظ «نصاً منقولاً»',r:'ما أشكل عليك أو تنتقده، ويحمل علامة ⭐ كما عند العمران'}[k]}</small></span></div>`).join('')}
 <small class="muted">ظلّل بتحديد النص ثم اختر اللون. وفي الكتاب الممسوح اضغط «▭ تحديد منطقة» وارسم مستطيلاً، واضبط حدوده من زواياه ثم اعتمده، فيقرأ الذكاء نصه.</small></div>`}
/* المشغّل الصوتي */
const RDA={b:null,el:null,url:'',sv:0};
async function rdListen(id){const b=rdB(id);if(!b)return;let src='';try{const f=await rdFGet('aud:'+id);if(f)src=URL.createObjectURL(f.blob)}catch(e){}
 if(!src&&rdAudOk((b.src||{}).au))src=b.src.au;if(!src){toast('أضف ملف الكتاب الصوتي أولاً');return}
 if(RDA.url&&RDA.url.startsWith('blob:'))URL.revokeObjectURL(RDA.url);RDA.b=b;RDA.url=src;let el=$('#rdau');if(!el){el=document.createElement('div');el.id='rdau';document.body.appendChild(el)}
 el.innerHTML=`<audio id="rda_a" preload="metadata" src="${esc(src)}"></audio><div class="rdaut"><b>🎧 ${esc(String(b.t).slice(0,40))}</b><button class="ib" data-act="rd_aux" aria-label="إغلاق المشغّل">${ic('x')}</button></div>
 <input type="range" id="rda_s" min="0" max="1000" value="0" aria-label="الموضع"><div class="rdaum"><small id="rda_c">0:00</small><small id="rda_d">…</small></div>
 <div class="rdauc"><button class="ib" data-act="rd_auj" data-d="-15" aria-label="رجوع 15 ثانية">↺15</button><button class="rdaup" data-act="rd_aup" id="rda_p" aria-label="تشغيل">▶</button><button class="ib" data-act="rd_auj" data-d="30" aria-label="تقدّم 30 ثانية">30↻</button><button class="rdausp" data-act="rd_aur" id="rda_r">${(b.aud&&b.aud.rate)||1}×</button><button class="ib" data-act="rd_aufw" aria-label="فائدة عند هذه الدقيقة">＋</button></div>`;
 el.hidden=false;const a=$('#rda_a');a.playbackRate=(b.aud&&b.aud.rate)||1;
 a.addEventListener('loadedmetadata',()=>{if(b.aud&&b.aud.pos&&b.aud.pos<a.duration-5)a.currentTime=b.aud.pos;$('#rda_d').textContent=rdHMS(a.duration);b.aud=Object.assign({},b.aud,{dur:Math.round(a.duration)})});
 a.addEventListener('timeupdate',()=>{const s=$('#rda_s');if(s&&!s._drag&&a.duration)s.value=Math.round(a.currentTime*1000/a.duration);$('#rda_c').textContent=rdHMS(a.currentTime);if(Date.now()-RDA.sv>5000){RDA.sv=Date.now();rdAuSave()}});
 a.addEventListener('play',()=>{$('#rda_p').textContent='⏸';if(!S.rdT){S.rdT={bid:b.id,t0:Date.now(),st0:Date.now(),acc:0,run:1,mode:'flex',pq:'',tech:'',sq:[],lastBr:false,p1:+b.cur||0,p2:+b.cur||0,aud:1};rdTSave()}else if(S.rdT.bid===b.id&&!S.rdT.run){S.rdT.t0=Date.now();S.rdT.run=1;rdTSave()}});
 a.addEventListener('pause',()=>{$('#rda_p').textContent='▶';rdAuSave(1)});
 const s=$('#rda_s');s.addEventListener('input',()=>{s._drag=1});s.addEventListener('change',()=>{s._drag=0;if(a.duration)a.currentTime=s.value*a.duration/1000});
 try{if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:b.t,artist:b.aut||'',album:'معين المعرفة · قراءاتي'});navigator.mediaSession.setActionHandler('seekbackward',()=>{a.currentTime-=15});navigator.mediaSession.setActionHandler('seekforward',()=>{a.currentTime+=30})}}catch(e){}
 a.play().catch(()=>{})}
function rdAuSave(now){const a=$('#rda_a'),b=RDA.b;if(!a||!b)return;b.aud=Object.assign({},b.aud,{pos:Math.floor(a.currentTime),dur:Math.round(a.duration||0)||(b.aud||{}).dur||0,rate:a.playbackRate,at:Date.now()});clearTimeout(RDA.t);RDA.t=setTimeout(()=>prefsSave(),now?100:3000)}
Object.assign(A,{
 rd_pdfadd:()=>{const f=$('#rd_pdff');if(f)f.click()},rd_audadd:()=>{const f=$('#rd_audf');if(f)f.click()},
 rd_fdel:async d=>{if(!confirm('حذف النسخة من هذا الجهاز؟ يبقى تظليلك وملاحظاتك.'))return;try{await rdFDel(d.k+':'+d.id)}catch(e){}rdHasSet(d.id,d.k,0);render();toast('حُذفت النسخة من هذا الجهاز')},
 rd_read:d=>rdOpen(d.id),
 rd_rclose:()=>{const b=RDR.b;if(b){b.rpos=RDR.p;prefsSave()}const T=S.rdT;if(T&&b&&T.bid===b.id&&T.run){rdPop(`<b>⏱ الجلسة جارية: ${rdClk()}</b><small class="muted">قرأت من ص ${T.p1||'—'} إلى ص ${T.p2||RDR.p}</small><div class="rdpa"><button class="btn" data-act="rd_rend">⏹ أنهِ الجلسة</button><button class="btn g" data-act="rd_rkeep">أبقِ المؤقّت يعمل</button><button class="btn g" data-act="rd_rpause">⏸ أوقفه مؤقتاً</button></div>`);return}A.rd_rkeep()},
 rd_rkeep:()=>{const el=$('#rdr');if(el)el.remove();document.documentElement.classList.remove('rdon');RDR.pdf=null;RDR.b=null;render()},
 rd_rpause:()=>{const T=S.rdT;if(T&&T.run){T.acc+=Date.now()-T.t0;T.run=0;rdTSave()}A.rd_rkeep()},
 rd_rend:()=>{A.rd_rkeep();A.rd_end()},
 rd_pgn:d=>rdGo(RDR.p+(+d.d)),
 rd_pgj:()=>{const v=prompt('اذهب إلى صفحة (1–'+RDR.n+'):',RDR.p);if(v==null)return;const n=rdNum(v);if(n)rdGo(n)},
 rd_tool:d=>{const on=RDR.mode!==d.k;if(RDR.ar)rdArSet(null);rdArMode(on);if(on)toast('ارسم مستطيلاً حول النص، ثم اضبط حدوده من زواياه')},
 rd_arok:()=>{const R=RDR.ar,id=RDR.arE;if(!R)return;rdArSet(null);if(!id){rdAreaPick(R);return}rdArMode(false);const [a]=rdFindAnn(id);if(!a)return;a.r=[R];prefsSave();rdDrawHl();rdPop(rdAnnPop(a));toast('✓ حُفظت الحدود. وإن تغيّر النص فاضغط «اقرأه من الصورة»')},
 rd_arnew:()=>rdArSet(null),
 rd_arx:()=>{rdArSet(null);rdArMode(false)},
 rd_arre:()=>{const P=RDR.pend;if(!P)return;RDR.pend=null;rdPopClose();rdArSet(P.r[0].slice());rdArBar(true)},
 rd_ared:d=>{const [a]=rdFindAnn(d.id);if(!a||a.p!==RDR.p||!(a.r||[]).length)return;const tt=$('#rdp_tt'),n=$('#rdp_n');if(tt)a.t=tt.value.trim();if(n)a.n=n.value.trim();prefsSave();rdPopClose();rdArSet(a.r[0].slice(),a.id);rdArBar(true)},
 rd_bmk:()=>{const b=RDR.b;if(!b)return;const L=rdBm(b.id),i=L.findIndex(x=>x.p===RDR.p);if(i>=0)L.splice(i,1);else L.push({p:RDR.p,at:Date.now(),n:''});prefsSave();rdMeta();toast(i>=0?'أُزيلت العلامة':'🔖 وُضعت علامة على ص '+RDR.p)},
 rd_pnote:()=>{const a=rdAddAnn({c:'y',t:'',r:[[0.9,0.012,0.07,0.035]],pn:1});rdPop(rdAnnPop(a));setTimeout(()=>{const t=$('#rdp_n');if(t)t.focus()},100)},
 rd_hlsel:d=>{const t=(rdSelText()||'').trim();const r=rdSelRects();if(!t||!r.length)return;const a=rdAddAnn({c:d.k,t:t.slice(0,2000),r});try{window.getSelection().removeAllRanges()}catch(e){}$('#rdr_sel').hidden=true;rdPop(rdAnnPop(a))},
 rd_selx:()=>{try{window.getSelection().removeAllRanges()}catch(e){}$('#rdr_sel').hidden=true},
 rd_arsave:d=>{const P=RDR.pend;if(!P)return;const t=(($('#rdp_t')||{}).value||'').trim();const a=rdAddAnn({c:d.k,t,r:P.r,area:1});RDR.pend=null;rdPop(rdAnnPop(a))},
 rd_hlopen:d=>{const [a]=rdFindAnn(d.id);if(a)rdPop(rdAnnPop(a))},
 rd_hlc:d=>{const [a]=rdFindAnn(d.id);if(!a)return;a.c=d.k;prefsSave();rdDrawHl();rdPop(rdAnnPop(a))},
 rd_hlsave:d=>{const [a]=rdFindAnn(d.id);if(!a)return;a.n=(($('#rdp_n')||{}).value||'').trim();const tt=$('#rdp_tt');if(tt)a.t=tt.value.trim();prefsSave();rdDrawHl();toast('✓ حُفظت الملاحظة');rdPopClose();if(S.rdNb)sheetRdNotes(S.rdNb)},
 rd_hldel:d=>{const [a,k]=rdFindAnn(d.id);if(!a)return;if(!confirm('حذف هذا التظليل؟'+(a.fw?' تبقى الفائدة في المكتبة.':'')))return;const L=rdAnn(k);L.splice(L.indexOf(a),1);prefsSave();rdDrawHl();rdMeta();rdPopClose();if(S.rdNb&&!RDR.b)sheetRdNotes(S.rdNb)},
 rd_hlfw:d=>{const [a,k]=rdFindAnn(d.id);if(!a)return;const n=$('#rdp_n');if(n)a.n=n.value.trim();const tt=$('#rdp_tt');if(tt)a.t=tt.value.trim();const it=rdAnnFw(a,k);if(it){toast('✓ صارت فائدة في ملف الكتاب، وتدخل المراجعة المتباعدة');if(RDR.b)rdPop(rdAnnPop(a));else sheetRdNotes(k)}},
 rd_hlqa:async(d,el)=>{const [a,k]=rdFindAnn(d.id);if(!a)return;const tt=$('#rdp_tt');if(tt&&tt.value.trim())a.t=tt.value.trim();if(!S.aiOn){toast('فعّل الذكاء لتوليد البطاقات');return}const it=rdAnnFw(a,k);if(!it)return;if(el){el.disabled=true;el.textContent='يولّد…'}
  try{const o=parseJSON(await ai('cards',{types:['qa','cloze'],items:[{c:'1',t:itxt(it)}]}))||{};const r=(o.r||[])[0]||{};const cs=(r.cards||[]).filter(c=>c&&c.q&&c.a).slice(0,3).map(c=>({id:uid(),t:c.t==='cloze'?'cloze':'qa',q:String(c.q).slice(0,600),a:String(c.a).slice(0,1500),b:0,due:0}));
   if(cs.length){it.qa=(it.qa||[]).concat(cs);save();toast('🃏 صُنعت '+cs.length+' بطاقة من هذا التظليل')}else toast('لم تُصنع بطاقة، جرّب مرة أخرى')}catch(e){toast('تعذّر: '+(e.message||e))}if(RDR.b)rdPop(rdAnnPop(a))},
 rd_hlau:d=>{const [a,k]=rdFindAnn(d.id);const b=rdB(k);if(!a||!b||!b.auk)return;const tt=$('#rdp_tt');if(tt&&tt.value.trim())a.t=tt.value.trim();const it=rdAnnFw(a,k);if(!it)return;const st=auSt(b.auk);st.mat=[...new Set((st.mat||[]).concat([it.id]))];if(st.stage<2)st.stage=2;prefsSave();toast('✍️ أُضيفت إلى مادة مشروع التأليف')},
 rd_hlexp:async d=>{const [a,k]=rdFindAnn(d.id);const b=rdB(k);const o=$('#rdp_x');if(!a||!b||!o)return;const tt=$('#rdp_tt');if(tt&&tt.value.trim())a.t=tt.value.trim();o.innerHTML='<small class="muted">يشرح المعلم…</small>';try{const j=await rdCoach('exp',b,{q:a.t,pq:String(a.p)});o.innerHTML=`<div class="rdco"><p>${esc(j.a||'')}</p>${j.q?`<b>🧠 ${esc(j.q)}</b>`:''}</div>`}catch(e){o.innerHTML='<small class="muted">تعذّر: '+esc(e.message||e)+'</small>'}},
 rd_hlocr:async(d,el)=>{const [a]=rdFindAnn(d.id);if(!a||!S.aiOn||!RDR.b)return;const cv=$('#rdr_cv'),X=a.r.map(r=>r[0]),Y=a.r.map(r=>r[1]);const x0=Math.max(0,Math.min(...X)-0.01),y0=Math.max(0,Math.min(...Y)-0.005),x1=Math.min(1,Math.max(...a.r.map(r=>r[0]+r[2]))+0.01),y1=Math.min(1,Math.max(...a.r.map(r=>r[1]+r[3]))+0.005);
  const c=document.createElement('canvas'),w=Math.max(1,Math.floor((x1-x0)*cv.width)),h=Math.max(1,Math.floor((y1-y0)*cv.height));c.width=w;c.height=h;c.getContext('2d').drawImage(cv,Math.floor(x0*cv.width),Math.floor(y0*cv.height),w,h,0,0,w,h);
  if(el){el.disabled=true;el.textContent='يقرأ…'}try{const o=parseJSON(await ai('ocr',{img:c.toDataURL('image/jpeg',0.9),how:'crop',mt:'image/jpeg'}))||{};const t=String(o.text||'').trim();if(t){a.t=t;prefsSave();rdPop(rdAnnPop(a));toast('✓ قُرئ النص من الصورة')}else toast('لم يُقرأ نص')}catch(e){toast('تعذّر: '+(e.message||e))}},
 rd_popx:()=>{RDR.pend=null;rdPopClose()},
 rd_legend:()=>{if(RDR.b)rdPop(rdLegendHTML()+`<button class="lnk" data-act="rd_popx">إغلاق</button>`);else openSheet(`<div class="hd"><h2>معاني الألوان</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">${rdLegendHTML()}</div>`)},
 rd_nb:()=>{const b=RDR.b;if(!b)return;rdPop(`<div class="rdph"><b>📒 دفتر الكتاب</b><button class="lnk" data-act="rd_popx">إغلاق</button></div><div class="rdsrch"><input id="rdp_q" class="f" placeholder="ابحث في نص الكتاب"><button class="btn g" data-act="rd_srchb">🔍</button></div><div id="rdp_sr"></div><div id="rdp_nb">${rdNotesHTML(b,S.rdNbF||'')}</div>`)},
 rd_nbf:d=>{S.rdNbF=d.k;const b=RDR.b||rdB(S.rdNb);if(!b)return;const el=$('#rdp_nb')||$('#rdn_l');if(el)el.innerHTML=rdNotesHTML(b,d.k)},
 rd_nbgo:async d=>{if(RDR.b){await rdGo(+d.p);rdPopClose();if(d.id){const [a]=rdFindAnn(d.id);if(a)rdPop(rdAnnPop(a))}}else if(rdHas()[S.rdNb]&&rdHas()[S.rdNb].pdf){const b=rdB(S.rdNb);b.rpos=+d.p;closeSheet();rdOpen(b.id)}else if(d.id){const [a]=rdFindAnn(d.id);if(a)openSheet(`<div class="hd"><h2>تظليل</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">${rdAnnPop(a)}</div>`)}},
 rd_srchb:async()=>{const q=(($('#rdp_q')||{}).value||'').trim(),o=$('#rdp_sr');if(!q||!o||!RDR.pdf)return;o.innerHTML='<small class="muted">يبحث…</small>';const n=nrm(q),hits=[];
  for(let p=1;p<=RDR.n&&hits.length<40;p++){if(RDR.txt[p]==null){try{const tc=await (await RDR.pdf.getPage(p)).getTextContent();RDR.txt[p]=rdTcText(tc)}catch(e){RDR.txt[p]=''}}const t=RDR.txt[p];const i=nrm(t).indexOf(n);if(i>=0)hits.push([p,t.slice(Math.max(0,i-40),i+q.length+60)])}
  const any=Object.values(RDR.txt).some(t=>t&&t.trim().length>20);o.innerHTML=hits.length?hits.map(([p,s])=>`<button class="rdsr1" data-act="rd_nbgo" data-p="${p}"><small>ص ${p}</small> ${esc(s)}</button>`).join(''):`<small class="muted">${any?'لا نتائج':'هذا الكتاب صور ممسوحة بلا نص، فلا يُبحث فيه. استعمل «▭ تحديد منطقة».'}</small>`},
 rd_rset:()=>{const th=rdTheme(),z=RDR.zoom,dir=(RDR.b&&RDR.b.rdir)||'rtl';rdPop(`<div class="rdph"><b>⚙️ القارئ</b><button class="lnk" data-act="rd_popx">إغلاق</button></div>
  <label class="l">الخلفية</label><div class="rdseg2">${[['l','فاتحة'],['s','دافئة'],['n','ليلية']].map(([k,n])=>`<button class="${th===k?'on':''}" data-act="rd_rth" data-k="${k}">${n}</button>`).join('')}</div>
  <label class="l">التكبير</label><div class="rdseg2">${[[1,'عرض الصفحة'],[1.4,'140%'],[1.8,'180%']].map(([k,n])=>`<button class="${z===k?'on':''}" data-act="rd_rz" data-k="${k}">${n}</button>`).join('')}</div>
  <label class="l">اتجاه التقليب بالسحب</label><div class="rdseg2"><button class="${dir==='rtl'?'on':''}" data-act="rd_rdir" data-k="rtl">كتاب عربي</button><button class="${dir==='ltr'?'on':''}" data-act="rd_rdir" data-k="ltr">كتاب إنجليزي</button></div>`)},
 rd_rth:d=>{localStorage.setItem('rdTheme',d.k);const el=$('#rdr');if(el)el.className='rdr th-'+d.k;A.rd_rset()},
 rd_rz:async d=>{RDR.zoom=+d.k;localStorage.setItem('rdZoom',d.k);await rdRender();A.rd_rset()},
 rd_rdir:d=>{if(RDR.b){RDR.b.rdir=d.k;prefsSave()}A.rd_rset()},
 rd_notes:d=>sheetRdNotes(d.id),
 rd_listen:d=>rdListen(d.id),
 rd_aup:()=>{const a=$('#rda_a');if(!a)return;a.paused?a.play():a.pause()},
 rd_auj:d=>{const a=$('#rda_a');if(a)a.currentTime=Math.max(0,a.currentTime+(+d.d))},
 rd_aur:()=>{const a=$('#rda_a');if(!a)return;const L=[0.8,1,1.25,1.5,1.75,2],i=L.indexOf(a.playbackRate);a.playbackRate=L[(i+1)%L.length];$('#rda_r').textContent=a.playbackRate+'×';rdAuSave(1)},
 rd_aufw:()=>{const a=$('#rda_a'),b=RDA.b;if(!a||!b)return;rdAuSave(1);rdCap(b,'[الدقيقة '+rdHMS(a.currentTime)+'] ')},
 rd_aux:()=>{const a=$('#rda_a');if(a){a.pause();rdAuSave(1)}const el=$('#rdau');if(el)el.remove();if(RDA.url&&RDA.url.startsWith('blob:'))URL.revokeObjectURL(RDA.url);RDA.url='';const T=S.rdT;if(T&&RDA.b&&T.bid===RDA.b.id&&T.aud)toast('⏱ جلسة الاستماع ما زالت جارية في «قراءاتي»');RDA.b=null;render()}});
function sheetRdNotes(id){const b=rdB(id);if(!b)return;S.rdNb=id;openSheet(`<div class="hd"><h2>📒 دفتر «${esc(String(b.t).slice(0,26))}»</h2><button class="ib rdrinfo" data-act="rd_legend" aria-label="معاني الألوان">!</button><button class="ib" data-act="close">${ic('x')}</button></div><div class="card" id="rdn_l">${rdNotesHTML(b,S.rdNbF||'')}</div>`)}
document.addEventListener('change',e=>{const t=e.target;if(!t)return;if(t.id==='rd_pdff'||t.id==='rd_audf'){const f=t.files&&t.files[0];t.value='';if(f&&S.rdB)rdAddFile(S.rdB,t.id==='rd_pdff'?'pdf':'aud',f)}});
window.addEventListener('resize',()=>{if(RDR.b&&RDR.pdf){clearTimeout(RDR.rz);RDR.rz=setTimeout(()=>rdRender(),250)}});
/* ختام الجلسة يأخذ صفحات القارئ */
{const _e=sheetRdEnd;sheetRdEnd=function(){_e.apply(this,arguments);const T=S.rdT;if(!T)return;const p1=$('#rd_p1'),p2=$('#rd_p2');if(p1&&T.p1!=null)p1.value=T.p1;if(p2&&T.p2!=null&&T.p2>(T.p1||0))p2.value=T.p2}}
