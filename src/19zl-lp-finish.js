/* ——— إتمام البرنامج و«برامج أتممتها» (اختيار يحيى أ، 28 ديسمبر 2026) ———
   مع آخر حلقة تظهر بطاقة الإتمام، ثم يخرج البرنامج من الجارية إلى قسم مطوي في آخر صفحة البرامج.
   p.lp.fin={at,take,rev}: تاريخ الإتمام، وأهم ما خرج به، وموعد المراجعة. و p.lp.re=1: أعاده إلى الجارية مع تمام حلقاته.
   البرنامج الحي لا نهاية لحلقاته، فلا يُعدّ منجزاً إلا بزر «انتهى هذا البرنامج». وإن وصلت حلقة جديدة لبرنامج منجز عاد إلى الجارية وحده. */
const lpAllDn=p=>{const t=lpTot(p);return p.lp.kind!=='live'&&t>0&&lpDone(p)>=t};
const lpFin=p=>!p.lp.re&&(p.lp.kind==='live'?!!p.lp.fin:lpAllDn(p));
const lpFinAt=p=>{const F=p.lp.fin||{};if(p.lp.kind==='live')return F.at||0;return Math.max(0,...lpEps(p).map(e=>+e.dt||0))||F.at||(p.lp.last||{}).t||+p.created||0};
const lpCn=(n,a,b,c,d)=>n===1?a:n===2?b:n+' '+(n%100>=3&&n%100<=10?c:d);
const lpPtsAr=n=>lpCn(n,'نقطة واحدة','نقطتان','نقاط','نقطة');
const lpFinD=t=>new Date(t).getFullYear()===new Date().getFullYear()?nf({day:'numeric',month:'long'}).format(new Date(t)):ymdAr(t);
const lpFinRev=()=>lpProgs().filter(p=>lpFin(p)&&p.lp.fin&&+p.lp.fin.rev&&p.lp.fin.rev<=Date.now());
function lpFinRow(p){const n=lpStats(p).pts;return `<button type="button" class="lpfr" data-act="lp_open" data-id="${p.id}"><i class="lpfk lpfok"></i><span class="lpft"><b>${esc(p.title)}</b><small>أتممته ${esc(lpFinD(lpFinAt(p)))}${n?' · '+lpPtsAr(n):''}${lpStarsMini(+p.lp.rate||0)}</small></span>${ic('chev')}</button>`}
/* القسم المطوي: يبقى منه عند الطي العدد وآخر برنامج */
function lpFinCard(L){if(!L.length)return '';L=L.slice().sort((a,b)=>lpFinAt(b)-lpFinAt(a));const y=new Date().getFullYear(),X=L.map(lpStats),yr=L.filter(p=>new Date(lpFinAt(p)).getFullYear()===y).length,sp=X.reduce((a,x)=>a+x.spent,0),pt=X.reduce((a,x)=>a+x.pts,0),all=S.lpFAll||L.length<=8;
 return `<div class="card lpfin" data-sdfk="lp:fin" data-sdfd="0"><div class="lpfh"><b>🏅 برامج أتممتها (${L.length})</b></div><small class="sdfkp sdfln">آخرها: ${esc(L[0].title)} · ${esc(lpFinD(lpFinAt(L[0])))}</small>
 <div class="lpfg"><div><b>${yr}</b><small>هذه السنة</small></div><div><b>${lpH(sp)}</b><small>وقت التعلّم</small></div><div><b>${pt}</b><small>نقطة دوّنتها</small></div></div>
 ${(all?L:L.slice(0,8)).map(lpFinRow).join('')}${all?'':`<button type="button" class="lnk" data-act="lp_fall">اعرض الكل (${L.length})</button>`}</div>`}
/* بطاقة الإتمام */
function lpFinView(p){const F=p.lp.fin||{},live=p.lp.kind==='live',X=lpStats(p),E=lpEps(p).map(e=>+e.dt||0).filter(Boolean),d=E.length>1?Math.max(1,Math.round((Math.max(...E)-Math.min(...E))/DAY)+1):0;
 const sub=[d?'في '+lpCn(d,'يوم واحد','يومين','أيام','يوماً'):'',X.spent>=60?lpH(X.spent):'',X.pts?lpPtsAr(X.pts):''].filter(Boolean).join(' · '),SM=lpNotes(p.id).filter(x=>x.lp.sum&&!+x.lp.ep),has=lpNotes(p.id).length>0,busy=S.lpSum&&S.lpSum.pid===p.id,rv=S.lpFinR!==0;
 return `<div class="sthd"><button class="ib" data-act="lp_finx" aria-label="رجوع إلى صفحة البرنامج">${ic('chev')}</button><h2>${lpIcon(p)} ${esc(p.title)}</h2></div>
 <div class="card mscard ftc lpfv lpfhero"><span class="lpfm">🏅</span><b>${live&&!p.lp.fin?'انتهى البرنامج؟':'أتممت البرنامج'}</b>${sub?`<small>${sub}</small>`:''}</div>
 <div class="card lpfv"><b class="lpfq">كيف تقيّمه؟</b>${lpStars(p.lp.rate,'lp_rate',`data-id="${p.id}"`)}<label class="lpfq" for="lp_take">أهم ما خرجت به</label><textarea id="lp_take" class="f" rows="3" maxlength="600" placeholder="جملة أو جملتان تبقى معك">${esc(S.lpFinT!=null?S.lpFinT:F.take||'')}</textarea></div>
 <div class="card lpfv"><div class="lpfl"><span><b>✨ خلاصة البرنامج</b><small>${SM.length?'محفوظة في مجلد البرنامج':has?'تُجمع من نقاطك وموادّك، وتراجعها قبل حفظها':'لا نقاط ولا موادّ في هذا البرنامج لتُلخَّص'}</small></span>${SM.length?`<button class="btn g" data-act="open" data-id="${SM[SM.length-1].id}">افتحها</button>`:has&&!busy?`<button class="btn g" data-act="lp_psum" data-id="${p.id}">أنشئها</button>`:''}</div>
 <label class="lpfl"><span><b>🔁 راجعه بعد شهر</b><small>تذكير واحد في «مراجعة اليوم»</small></span><input type="checkbox" id="lp_frv" ${rv?'checked':''}></label></div>
 ${busy?lpSumCard(S.lpSum):''}
 <button class="btn w" data-act="lp_finok" data-id="${p.id}">${p.lp.fin&&!p.lp.re?'💾 احفظ':'🏅 أضفه إلى ما أتممته'}</button>${p.lp.fin&&!p.lp.re?'':`<button class="btn g w lpfno" data-act="lp_finno" data-id="${p.id}">لم أنتهِ بعد</button>`}`}
/* شريط أعلى صفحة البرنامج المنجز */
function lpFinStrip(p){const F=p.lp.fin||{},b=(a,t,g)=>`<button class="btn ${g?'g':''}" data-act="${a}" data-id="${p.id}">${t}</button>`;
 if(p.lp.re)return `<div class="card lpfst"><b>${p.lp.kind==='live'?'أعدته إلى البرامج الجارية':'أتممت حلقاته، وهو باقٍ في البرامج الجارية'}</b><div class="row">${b('lp_finc','🏅 أضفه إلى ما أتممته')}</div></div>`;
 if(!lpFin(p))return '';const due=+F.rev&&F.rev<=Date.now();
 return `<div class="card lpfst"><b>🏅 أتممته ${esc(ymdAr(lpFinAt(p)))}</b>${F.take?`<p>${esc(F.take)}</p>`:''}${due?`<small>🔁 حان موعد مراجعته</small><div class="row">${b('lp_frvok','✓ راجعته')}${b('lp_frvwk','ذكّرني بعد أسبوع',1)}</div>`:''}<div class="row">${b('lp_finc',p.lp.fin?'✏️ بطاقة الإتمام':'🏅 أكمل بطاقة الإتمام',!!p.lp.fin)}${b('lp_refin','↺ أعده إلى الجارية',1)}</div></div>`}
{const _p=lpPage;lpPage=function(p){const h=_p.apply(this,arguments);return lpFinStrip(p)+h+(p.lp.kind==='live'&&!p.lp.fin&&lpEps(p).length?`<button type="button" class="lnk lpfend" data-act="lp_finc" data-id="${p.id}">انتهى هذا البرنامج؟ أضفه إلى ما أتممته</button>`:'')}}
{const _v=vLpSec;vLpSec=function(){const p=S.lpId&&S.lpFinC===S.lpId?lpGet(S.lpId):null;if(p){try{lhSync()}catch(e){}return lpFinView(p)}return _v.apply(this,arguments)}}
/* «مراجعة اليوم»: برنامج أتممته حان موعد مراجعته */
{const _r=vReview;vReview=function(){const h=_r.apply(this,arguments);let L=[];try{L=lpFinRev()}catch(e){}if(!L.length||S.rvOn)return h;
 return `<div class="card lpfrv"><b>🔁 برامج حان موعد مراجعتها</b>${L.map(p=>`<button type="button" class="lpfr" data-act="lp_frvgo" data-id="${p.id}"><i class="lpfk">🏅</i><span class="lpft"><b>${esc(p.title)}</b><small>${esc((p.lp.fin.take||'أتممته '+lpFinD(lpFinAt(p))).slice(0,90))}</small></span>${ic('chev')}</button>`).join('')}</div>`+h}}
function lpFinOpen(p){S.lpFinT=null;S.lpFinR=p.lp.fin&&!p.lp.re?(+p.lp.fin.rev?1:0):1;S.lpSum=null;S.tab='learn';S.lnSec='prog';S.lpId=p.id;S.lpFinC=p.id;render();window.scrollTo(0,0)}
const lpFinOff=()=>{S.lpFinC=null;S.lpFinT=null};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='lp_take')S.lpFinT=e.target.value});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='lp_frv')S.lpFinR=e.target.checked?1:0});
/* آخر حلقة بزر «أتممتها»: تُحفظ النقطة المكتوبة أولاً، ثم تظهر البطاقة */
{const _d=A.lp_done;A.lp_done=function(d){const p=lpGet(d.id),was=p&&lpAllDn(p),t=$('#lp_pt');if(p&&!was&&t&&t.value.trim()&&lpEps(p).filter(e=>e.st!=='done').length===1&&A.lp_padd)A.lp_padd(d);
 const r=_d.apply(this,arguments);if(p&&!was&&lpAllDn(p)){if(p.lp.re){delete p.lp.re;save()}/* النافذة تُفتح في الإطار التالي، فتُغلق بعده */requestAnimationFrame(()=>{closeSheet();lpFinOpen(p)})}return r}}
/* وإن انتهى المقطع وحده فلا نقاطعه وهو يكتب نقاطه: تنتظر البطاقة في صفحة البرنامج */
{const _e=lpEnded;lpEnded=function(pid){const p=lpGet(pid),was=p&&lpAllDn(p),r=_e.apply(this,arguments);if(p&&!was&&lpAllDn(p)){if(p.lp.re){delete p.lp.re;save()}if(S.lpId===pid){S.lpFinT=null;S.lpFinR=1;S.lpFinC=pid;render()}toast('🏅 أتممت «'+p.title+'». أغلق نافذة الحلقة لتجد بطاقة الإتمام')}return r}}
['lp_open','lp_back','sd_lp'].forEach(k=>{const _a=A[k];if(_a)A[k]=function(){lpFinOff();return _a.apply(this,arguments)}});
Object.assign(A,{lp_fall:()=>{S.lpFAll=1;render()},
 lp_finc:d=>{const p=lpGet(d.id);if(p)lpFinOpen(p)},
 lp_finx:()=>{lpFinOff();S.lpSum=null;render();window.scrollTo(0,0)},
 lp_finno:d=>{const p=lpGet(d.id);if(!p)return;if(p.lp.kind!=='live'||p.lp.fin)p.lp.re=1;lpFinOff();S.lpSum=null;save();render();window.scrollTo(0,0);toast('بقي في البرامج الجارية')},
 lp_refin:d=>{const p=lpGet(d.id);if(!p)return;p.lp.re=1;save();render();window.scrollTo(0,0);toast('↺ عاد إلى البرامج الجارية')},
 lp_finok:d=>{const p=lpGet(d.id);if(!p)return;const O=p.lp.fin,ed=O&&!p.lp.re,take=(($('#lp_take')||{}).value||'').trim();
  p.lp.fin={at:ed?O.at:Date.now(),take,rev:S.lpFinR===0?0:(ed&&+O.rev?O.rev:Date.now()+30*DAY)};delete p.lp.re;lpFinOff();S.lpSum=null;save();if(ed){render();window.scrollTo(0,0);toast('✓ حُفظت بطاقة الإتمام');return}
  S.lpId=null;S.lpSh='';render();const c=$('#app .lpfin');if(c)c.scrollIntoView({block:'center'});toast('🏅 أُضيف إلى ما أتممته ('+lpProgs().filter(lpFin).length+')')},
 lp_frvgo:d=>{S.tab='learn';A.sd_lp(d)},
 lp_frvok:d=>{const p=lpGet(d.id);if(!p||!p.lp.fin)return;p.lp.fin.rev=0;save();render();toast('✓ راجعته')},
 lp_frvwk:d=>{const p=lpGet(d.id);if(!p||!p.lp.fin)return;p.lp.fin.rev=Date.now()+7*DAY;save();render();toast('🔁 يعود في «مراجعة اليوم» بعد أسبوع')}});
