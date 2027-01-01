/* ——— 3.39: «النمو الشخصي والتخطيط»، الإصدار الأول (اعتمده يحيى 1 يناير 2027، المواصفات في «مواصفات النمو الشخصي والتخطيط») ———
   أسبوعي ← خطّط لغدك ← يومي، ثم يعود الباقي إلى أسبوعي. لا يُكتب الشيء مرتين: كل بند هنا مرجع إلى أصله، وإنجازه ينجز الأصل.
   مفتاح البند: tk مهمة، وst خطوة هدف (بنصها)، وac درس، وev موعد من التقويم (قراءة فقط)، وmy أضافه بنفسه، وro خطوة دور.
   البيانات في PREFS.grow: wk[السبت]={top:{k,u}, add:{المفتاح:{t,c,d,u,x}}, mk:{المفتاح:{v,u}}, hid:{المفتاح:{u,x}}}، وt3[يوم]=[{k,t,o,u,p,x}].
   u وقت آخر تعديل، وx محذوف: فإذا عدّل جهازان الأسبوع نفسه جُمع التعديلان وأُخذ الأحدث من كل بند. */
const osbG=()=>{const G=cmG();G.wk=G.wk||{};return G};
const osbT=k=>new Date(k+'T00:00').getTime(),osbPlus=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return ymd(d.getTime())};
const OSB0={add:{},mk:{},hid:{}},osbR=w=>Object.assign({},OSB0,((PREFS.grow||{}).wk||{})[w]||{});
function osbW(w){const G=osbG(),W=G.wk[w]=G.wk[w]||{};['add','mk','hid'].forEach(x=>W[x]=W[x]||{});const ks=Object.keys(G.wk).sort();while(ks.length>16)delete G.wk[ks.shift()];return W}
/* الأسابيع التي يعود منها ما لم يُنجز: هذا الأسبوع وأربعة قبله */
const osbBack=w=>[0,1,2,3,4].map(n=>osbPlus(w,-7*n));
/* الأحدث من كل بند عند دمج جهازين */
function osbMrgU(a,b){const o=Object.assign({},a);Object.keys(b||{}).forEach(k=>{const x=(a||{})[k],y=b[k];o[k]=x&&y&&(+x.u||0)>(+y.u||0)?x:y});return o}
{const _m=prefsMerge;prefsMerge=function(base,over){const o=_m.apply(this,arguments);try{if(prIsObj(base)&&prIsObj(over)){const B=base.grow,V=over.grow;if(prIsObj(B)&&prIsObj(V)&&prIsObj(o.grow)){
 if(prIsObj(B.t3)&&prIsObj(V.t3))Object.keys(B.t3).forEach(d=>{const a=B.t3[d],b=V.t3[d];if(!Array.isArray(a)||!Array.isArray(b))return;const key=x=>x.k||x.t,M={};a.concat(b).forEach(x=>{const e=M[key(x)];if(!e||(+x.u||0)>=(+e.u||0))M[key(x)]=x});o.grow.t3[d]=Object.values(M).sort((x,y)=>(+y.p||0)-(+x.p||0)||(x.o||0)-(y.o||0)||(y.u||0)-(x.u||0))});
 if(prIsObj(B.wk)&&prIsObj(V.wk))Object.keys(B.wk).forEach(w=>{const a=B.wk[w],b=V.wk[w];if(!prIsObj(a)||!prIsObj(b))return;const r=o.grow.wk[w]={};['add','mk','hid'].forEach(x=>r[x]=osbMrgU(a[x]||{},b[x]||{}));const T=osbMrgU(a.top?{t:a.top}:{},b.top?{t:b.top}:{}).t;if(T)r.top=T})}}}catch(e){}return o}}

/* ——— البنود ——— */
const osbGoal=id=>id&&grSt().goals.find(g=>g.id===id&&cmFresh(g));
const osbSea=()=>grSt().goals.filter(g=>cmFresh(g)&&!g.wait);
const osbNm=i=>String(i.title||autoTitle(i.text)||'').trim();
const osbUg=due=>!!due&&due<Date.now()+2*DAY;
const osbLes=()=>{try{return acdAll()}catch(e){return []}},osbLDn=i=>{try{return acdDn(i)}catch(e){return false}};
function osbTk(i,w){const t=i.task||{},g=osbGoal(t.goal),P=tkPrjs(i),late=tskLate(i),d=t.due?(t.time?t.due:dayEnd(t.due)):0;
 return {k:'tk:'+i.id,t:osbNm(i),s:[g?'يخدم هدف: '+g.t:P.length?'يخدم «'+tkPName(P[0])+'»':tkRd(i)?'مهمة قراءة':'مهمة',t.due?(late&&t.due<osbT(w||cmWk())?'باقٍ من أسبوع سابق':tskWhen(i)):t.st==='doing'?'جارية':''].filter(Boolean).join(' · '),done:t.st==='done',at:+t.doneAt||0,im:!!(g||P.length),ug:osbUg(d),due:d,go:g&&g.id}}
const osbSt=(g,s)=>({k:'st:'+g.id+':'+s.t,t:s.t,s:'خطوة من هدف: '+g.t,done:!!s.done,at:s.at?Date.parse(s.at)||0:0,im:true,ug:false,due:0,go:g.id});
const osbAc=i=>({k:'ac:'+i.id,t:i.title,s:'الأكاديمية · '+(i.lp.d===ymd(Date.now())?'درس اليوم':acdLbl(i.lp.d)),done:osbLDn(i),at:+i.lp.fin||0,im:true,ug:false,due:osbT(i.lp.d)+12*36e5,ld:i.lp.d});
const osbMy=(k,x,w0,w)=>({k,t:x.t,s:w0<w?'باقٍ من الأسبوع الماضي':'أضفتَه بنفسك',done:!!x.d,at:+x.d||0,im:false,ug:false,due:0});
const osbEvK=e=>'ev:'+dayKey(e.start)+':'+String(e.title||'').slice(0,40);
const osbEv=e=>({k:osbEvK(e),t:e.title||'موعد',s:'من التقويم · '+new Date(e.start).toLocaleDateString('ar-AE',{weekday:'long'})+(e.allDay?'':' '+nf({hour:'numeric',minute:'2-digit'}).format(new Date(e.start))),ev:true,done:false,at:0,im:false,ug:!e.allDay||osbUg(new Date(e.start).getTime()),due:new Date(e.start).getTime()});
/* بند واحد من مفتاحه، أو null إن زال أصله */
function osbGet(k){const ty=String(k).slice(0,2),id=String(k).slice(3);
 if(ty==='tk'){const i=S.items.find(x=>x.id===id&&isTk(x)&&!isVault(x));return i?osbTk(i):null}
 if(ty==='st'){const j=id.indexOf(':'),g=grSt().goals.find(x=>x.id===id.slice(0,j)),s=g&&(g.steps||[]).find(x=>x.t===id.slice(j+1));return s?osbSt(g,s):null}
 if(ty==='ac'){const i=osbLes().find(x=>x.id===id);return i?osbAc(i):null}
 if(ty==='my'){const w=cmWk();for(const v of [osbPlus(w,7)].concat(osbBack(w))){const x=osbR(v).add[k];if(x)return x.x?null:osbMy(k,x,v,w)}return null}
 if(ty==='ro'){const x=(osbG().wplan[cmWk()]||{})[id];return x&&x.t?{k,t:x.t,s:'دورك: '+id,done:!!x.done,at:0,im:false,ug:false,due:0}:null}
 return null}
/* العلامة: المحسوبة، أو ما غيّره يحيى */
function osbMark(o,w){const a=(o.im?'i':'')+(o.ug?'u':'')||'n',m=[w,osbPlus(w,-7)].map(v=>osbR(v).mk[o.k]).find(Boolean);o.au=a;o.m=m&&!m.x?m.v:a;return o}
const OSB_M={i:'مهم',u:'عاجل',iu:'مهم وعاجل',n:'عادي'};
function osbItems(w){const G=osbG(),W=osbR(w),BK=osbBack(w),t0=osbT(w),t1=osbT(osbPlus(w,7)),R=[],in_=at=>at>=t0&&at<t1,les=osbLes(),lk=new Set(),pull=new Set();
 BK.forEach(v=>Object.entries(osbR(v).add).forEach(([k,x])=>{if(x.x)return;if(k.startsWith('tk:'))pull.add(k);else if(!x.d||in_(x.d))R.push(osbMy(k,x,v,w))}));
 osbSea().forEach(g=>{const S2=g.steps||[],n=S2.find(s=>!s.done);S2.filter(s=>s.done&&s.at&&in_(Date.parse(s.at))).forEach(s=>R.push(osbSt(g,s)));if(n)R.push(osbSt(g,n))});
 const LT=les.filter(i=>i.lp.d<w&&!osbLDn(i)&&['new','run'].includes(acdState(i))).slice(-3);LT.concat(les.filter(i=>i.lp.d>=w&&osbT(i.lp.d)<t1)).forEach(i=>{lk.add(i.id);R.push(osbAc(i))});
 tkAll().forEach(i=>{const t=i.task||{};if(t.src&&t.src.k==='acd'&&lk.has(t.src.id))return;if(t.st==='done'?in_(+t.doneAt||0):(t.due&&t.due<t1)||t.st==='doing'||pull.has('tk:'+i.id))R.push(osbTk(i,w))});
 const P=G.wplan[w]||{};((G.vis||{}).roles||[]).forEach(r=>{const x=P[r];if(x&&x.t)R.push({k:'ro:'+r,t:x.t,s:'دورك: '+r,done:!!x.done,at:0,im:false,ug:false,due:0})});
 const tt=new Set(R.map(x=>x.t)),sn=new Set();((S.cal&&S.cal.events)||[]).forEach(e=>{const s=new Date(e.start).getTime();if(!(s>=t0&&s<t1)||isAppEv(e)||tt.has(e.title))return;if((e.allDay?dayEnd(s):e.end?new Date(e.end).getTime():s+36e5)<Date.now())return;const o=osbEv(e);if(sn.has(o.k))return;sn.add(o.k);R.push(o)});
 const top=W.top&&!W.top.x&&W.top.k,rk=x=>x.done?9:x.k===top?0:{iu:1,u:2,i:3,n:4}[x.m];
 return R.filter(x=>{const h=W.hid[x.k];return !(h&&!h.x)||x.done}).map(x=>{osbMark(x,w);x.top=x.k===top;return x}).sort((a,b)=>rk(a)-rk(b)||(a.done?b.at-a.at:(a.due||9e15)-(b.due||9e15)))}
/* مهام مفتوحة بلا موعد وليست في الأسبوع */
const osbRest=(w,L)=>{const H=new Set((L||osbItems(w)).map(x=>x.k));return tkOpenL().filter(i=>!H.has('tk:'+i.id)).sort((a,b)=>tkPrjs(b).length-tkPrjs(a).length||(b.created||0)-(a.created||0)).map(i=>osbMark(osbTk(i,w),w))};
const osbTop=w=>{const T=osbR(w).top;if(!T||T.x)return null;return osbGet(T.k)||null};

/* ——— الإنجاز: في الأصل نفسه ——— */
async function osbTg(k){const ty=k.slice(0,2),id=k.slice(3),o=osbGet(k),now=Date.now();if(!o)return;
 if(ty==='tk'){A.tsk_st({id,k:o.done?'todo':'done',from:'list'});return}
 if(ty==='ac'){closeSheet();toast(o.done?'هذا الدرس منجز':'أنهِ الدرس من صفحته فيُحسب هنا');A.acd_open({id});return}
 if(ty==='st'){const j=id.indexOf(':'),g=grSt().goals.find(x=>x.id===id.slice(0,j)),s=(g.steps||[]).find(x=>x.t===id.slice(j+1));s.done=!s.done;s.at=s.done?new Date().toISOString():''}
 if(ty==='ro'){const x=osbG().wplan[cmWk()][id];x.done=!x.done}
 if(ty==='my'){const w=[osbPlus(cmWk(),7)].concat(osbBack(cmWk())).find(v=>osbR(v).add[k]),x=osbW(w).add[k];x.d=x.d?0:now;x.u=now}
 grSave();render();if(!o.done)toast(grCheer())}
function osbAddMy(t,w){t=String(t||'').replace(/\s+/g,' ').trim().slice(0,140);if(!t)return '';const k='my:'+uid();osbW(w).add[k]={t,c:Date.now(),d:0,u:Date.now()};return k}
/* «أخرجه من الأسبوع»: المهمة المضافة بيده تعود إلى مكانها، وغيرها يُخفى في هذا الأسبوع وحده، وما كتبه هنا يُحذف */
function osbOut(k,w){const now=Date.now();if(k.startsWith('my:')){const v=[osbPlus(w,7)].concat(osbBack(w)).find(v=>osbR(v).add[k]);if(v)Object.assign(osbW(v).add[k],{x:1,u:now})}
 else{osbBack(w).forEach(v=>{const x=osbR(v).add[k];if(x&&!x.x)Object.assign(osbW(v).add[k],{x:1,u:now})});osbW(w).hid[k]={u:now}}}
function osbIn(k,w){const now=Date.now();osbW(w).add[k]={u:now};if(osbR(w).hid[k])osbW(w).hid[k]={x:1,u:now}}

/* ——— صفحة «أسبوعي» ——— */
const osbWk=()=>S.osbN?osbPlus(cmWk(),7):cmWk();
const osbTag=(x,b)=>{const c='osb-g '+x.m,t=OSB_M[x.m];return b?`<button type="button" class="${c}" data-act="osb_mk" data-k="${esc(x.k)}" aria-label="العلامة: ${t}. اضغط لتغييرها">${t}</button>`:`<span class="${c}">${t}</span>`};
const osbChk=x=>x.ev?`<span class="osb-c ev" aria-hidden="true">📅</span>`:`<button type="button" class="osb-c ${x.done?'on':''}" data-act="osb_tg" data-k="${esc(x.k)}" aria-pressed="${x.done}" aria-label="${x.done?'تراجع عن إنجاز':'أنجزت'}: ${esc(x.t)}"><i>${x.done?'✓':''}</i></button>`;
const osbRow=(x,o)=>`<div class="osb-r ${x.done?'dn':''}">${osbChk(x)}<button type="button" class="osb-t" data-act="osb_it" data-k="${esc(x.k)}"><b>${x.top?'⭐ ':''}${esc(x.t)}</b><small>${esc(x.s)}</small></button>${x.done||(o&&o.nt)?'':osbTag(x,1)}</div>`;
const osbN=n=>lpCn(n,'عمل واحد','عملان','أعمال','عملاً');
const osbRng=w=>{const a=new Date(w+'T12:00'),b=new Date(osbPlus(w,6)+'T12:00'),m=d=>d.toLocaleDateString('ar-AE',{month:'long'}),n=d=>d.getDate();return 'السبت '+n(a)+(m(a)===m(b)?'':' '+m(a))+' – الجمعة '+n(b)+' '+m(b)};
let OSB_CAL=0;
function vOsb(){if(!S.calBusy&&(!S.cal||Date.now()-(S.cal.t||0)>6e5)&&Date.now()-OSB_CAL>6e4)try{OSB_CAL=Date.now();const p=loadCal();p&&p.then&&p.then(()=>setTimeout(()=>{if(S.cal&&S.tab==='grow'&&S.grSec==='wk'&&!$('#sheet').classList.contains('on'))render()},0))}catch(e){}
 const w=osbWk(),L=osbItems(w),C=L.filter(x=>!x.ev),D=C.filter(x=>x.done),O=L.filter(x=>!x.done),T=osbTop(w),p=C.length?Math.round(D.length*100/C.length):0,R=(grSt().vis||{}).roles||[],F=S.osbF||'',
  fl={i:x=>x.m.includes('i'),u:x=>x.m.includes('u'),ro:x=>x.k.startsWith('ro:')},V=fl[F]?O.filter(fl[F]):O,rs=osbRest(w,L),
  ch=(k,t,n)=>`<button type="button" class="chip ${F===k?'on':''}" data-act="osb_f" data-k="${k}" aria-pressed="${F===k}">${t}${n==null?'':' '+n}</button>`;
 return `<div class="card osb-h"><div class="osb-w"><small>${osbRng(w)}</small><button type="button" class="lnk" data-act="osb_wk">${S.osbN?'‹ هذا الأسبوع':'الأسبوع القادم ›'}</button></div>
  <small>أهم ما في ${S.osbN?'الأسبوع القادم':'هذا الأسبوع'}</small>${T?`<button type="button" class="osb-tp ${T.done?'dn':''}" data-act="osb_it" data-k="${esc(T.k)}"><b>${T.done?'✓ ':''}${esc(T.t)}</b></button>`:`<button type="button" class="lnk osb-tp0" data-act="osb_top">⭐ اختر عملاً واحداً</button>`}
  ${C.length?`<div class="osb-p"><i role="img" aria-label="أُنجز ${p}%"><em style="width:${p}%"></em></i><span>أُنجز ${D.length} من ${C.length}</span></div>`:''}</div>
 <div class="osb-b"><button type="button" class="btn" data-act="osb_pl">🌙 خطّط لغدك</button><button type="button" class="btn g" data-act="osb_add">＋ أضف عملاً</button></div>
 <div class="chips osb-f">${ch('','الكل',O.length)}${ch('i','مهم',O.filter(fl.i).length)}${ch('u','عاجل',O.filter(fl.u).length)}${R.length?ch('ro','👥 بالأدوار'):''}</div>
 <div class="card osb-l" data-sdfk="osb:l" data-sdfs="${osbN(O.length)}"><div class="grct"><b>🗓 أعمال الأسبوع</b></div>${V.map(x=>osbRow(x)).join('')||`<p class="osb-e">${F==='ro'?'خطوة واحدة لكل دور في هذا الأسبوع.':F?'لا شيء بهذه العلامة.':D.length?'أنجزت أعمال هذا الأسبوع ✓':'لا أعمال في هذا الأسبوع بعد. أضف عملاً، أو اختر من مهامك.'}</p>`}${F==='ro'&&!S.osbN?'<button type="button" class="lnk" data-act="cm_roles">✏️ خطّط أدوارك</button>':''}</div>
 ${rs.length?`<details class="card osb-x" ${!O.length||S.osbX?'open':''}><summary><b>✅ من مهامك خارج الأسبوع</b><span>${tkN(rs.length)}</span></summary>${rs.slice(0,S.osbA?99:8).map(x=>`<div class="osb-r"><button type="button" class="osb-t" data-act="osb_it" data-k="${esc(x.k)}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></button><button type="button" class="btn g osb-i" data-act="osb_in" data-k="${esc(x.k)}" aria-label="أضف إلى الأسبوع: ${esc(x.t)}">＋ للأسبوع</button></div>`).join('')}${rs.length>8&&!S.osbA?`<button type="button" class="lnk" data-act="osb_all">عرض الكل (${rs.length})</button>`:''}</details>`:''}
 ${D.length?`<details class="card osb-d" ${S.osbD?'open':''}><summary><b>✓ أُنجز هذا الأسبوع</b><span>${osbN(D.length)}</span></summary>${D.map(x=>osbRow(x)).join('')}</details>`:''}`}
document.addEventListener('toggle',e=>{const t=e.target;if(!t||!t.classList)return;if(t.classList.contains('osb-d'))S.osbD=t.open?1:0;if(t.classList.contains('osb-x'))S.osbX=t.open?1:0},true);
{const _v=vGrow;vGrow=function(){if(S.grSec!=='wk')return _v.apply(this,arguments);return `<div class="sthd"><button class="ib" data-act="gr_sec" data-p="" aria-label="رجوع">${ic('chev')}</button><h2>🗓 أسبوعي</h2></div>${vOsb()}`}}
/* نافذة البند: كل ما يمكن فعله به في مكان واحد */
function sheetOsbIt(k){const o=osbGet(k)||osbItems(osbWk()).find(x=>x.k===k);if(!o)return;const w=osbWk(),L=osbItems(w),x=L.find(y=>y.k===k)||osbMark(o,w),inW=L.some(y=>y.k===k),td=osbDay(grD()),in3=!td.sug&&td.some(y=>y.k===k),my=k.startsWith('my:'),b=(a,t,c)=>`<button type="button" class="btn ${c===undefined?'g':c} w" data-act="${a}" data-k="${esc(k)}">${t}</button>`;
 openSheet(`<div class="hd"><h2>${esc(OSB_TY[k.slice(0,2)]||'عمل')}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><div class="card osb-s"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></div>
 ${my?`<label class="l" for="osb_rn">النص</label><div class="osb-q"><input id="osb_rn" class="f" value="${esc(x.t)}"><button type="button" class="btn g" data-act="osb_ren" data-k="${esc(k)}">احفظ</button></div>`:''}
 ${x.done?'':`<label class="l">العلامة</label><div class="chips osb-f">${Object.entries(OSB_M).map(([v,t])=>`<button type="button" class="chip ${x.m===v?'on':''}" data-act="osb_mk" data-k="${esc(k)}" data-v="${v}" aria-pressed="${x.m===v}">${t}</button>`).join('')}</div>`}
 <div class="osb-z">${x.ev?'':b('osb_tgs',x.done?'↺ لم يُنجز بعد':k.startsWith('ac:')?'📘 افتح الدرس':'✓ أنجزت','')}${my||x.ev||k.startsWith('ro:')||k.startsWith('ac:')?'':b('osb_go','↗ افتح الأصل')}${x.done||x.ev?'':b('osb_t3',in3?'أخرجه من ثلاثة اليوم':'🎯 إلى أهم ثلاثة اليوم')}${x.done||x.ev||x.top?'':b('osb_tset',S.osbN?'⭐ أهم ما في الأسبوع القادم':'⭐ أهم ما في الأسبوع')}${x.ev||k.startsWith('ro:')||x.done?'':!inW&&k.startsWith('tk:')?b('osb_in','＋ أضفه إلى الأسبوع'):b('osb_out',my?'🗑 احذفه':'أخرجه من هذا الأسبوع')}</div>`)}
const OSB_TY={tk:'✅ مهمة',st:'🎯 خطوة هدف',ac:'📘 درس',ev:'📅 موعد',my:'🗓 عمل الأسبوع',ro:'👥 خطوة دور'};
function osbGo(k){const id=k.slice(3);closeSheet();if(k.startsWith('tk:'))return sheetItem(id);if(k.startsWith('st:'))return sheetGoalView(id.slice(0,id.indexOf(':')));if(k.startsWith('ac:'))return A.acd_open({id})}
function sheetOsbAdd(){const w=osbWk(),rs=osbRest(w);openSheet(`<div class="hd"><h2>＋ أضف عملاً</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" for="osb_n">عمل لهذا الأسبوع</label><div class="osb-q"><input id="osb_n" class="f" enterkeyhint="done" placeholder="مثل: زيارة عائلية"><button type="button" class="btn" data-act="osb_addn">أضفه</button></div><button type="button" class="lnk" data-act="osb_task">✅ اجعله مهمة بموعد ومشروع</button>
 ${rs.length?`<div class="sec"><span>أو اختر من مهامك</span></div><div class="card osb-l">${rs.slice(0,60).map(x=>`<div class="osb-r"><span class="osb-t"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><button type="button" class="btn g osb-i" data-act="osb_in" data-s="1" data-k="${esc(x.k)}" aria-label="أضف إلى الأسبوع: ${esc(x.t)}">＋</button></div>`).join('')}</div>`:''}`);const e=$('#osb_n');e.onkeydown=v=>{if(v.key==='Enter'){v.preventDefault();A.osb_addn()}}}
/* أهم ما في الأسبوع */
function osbSetTop(k,w){osbW(w).top={k,u:Date.now()}}
function sheetOsbTop(){const w=osbWk(),L=osbItems(w).filter(x=>!x.done&&!x.ev);openSheet(`<div class="hd"><h2>⭐ أهم ما في الأسبوع</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><p class="spnote">عمل واحد، إن أنجزته كان أسبوعك ناجحاً. ويُسأل عنه أيضاً في مراجعة الجمعة.</p>
 <div class="osb-q"><input id="osb_tn" class="f" enterkeyhint="done" placeholder="اكتبه هنا" aria-label="أهم عمل في الأسبوع"><button type="button" class="btn" data-act="osb_tnew">اعتمده</button></div>${L.length?`<div class="sec"><span>أو اختر من الأسبوع</span></div><div class="card osb-l">${L.map(x=>`<button type="button" class="osb-r osb-k" data-act="osb_tset" data-k="${esc(x.k)}"><span class="osb-t"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${osbTag(x)}</button>`).join('')}</div>`:''}`)}

/* ——— أهم ثلاثة اليوم ——— */
/* المقترح: عمل مهم غير عاجل واحد على الأقل، مع العاجل بترتيب موعده. ولا ذكاء */
function osbSug(d){const w=cmWk(osbT(d)+12*36e5),L=osbItems(w).filter(x=>!x.done&&!x.ev&&!(x.ld&&x.ld>d)),U=L.filter(x=>x.m.includes('u')),I=L.filter(x=>x.m==='i'),N=L.filter(x=>x.m==='n'),top=L.filter(x=>x.top),out=[],add=A0=>A0.forEach(x=>{if(out.length<3&&!out.some(y=>y.k===x.k))out.push(x)});
 add(top);add(U.slice(0,2));add(I);add(U);add(N);if(out.length<3)add(osbRest(w,L));return out}
function osbDay(d){const E=((PREFS.grow||{}).t3||{})[d]||[],R=E.filter(e=>!e.x).slice(0,6).map(e=>{if(!e.k)return {k:'x:'+e.t,t:e.t,s:'أضفتَه بنفسك',done:!!e.done,old:1};if(e.k.startsWith('ev:'))return {k:e.k,t:e.t,s:'من التقويم',done:!!e.done,ev0:1};return osbGet(e.k)}).filter(Boolean).slice(0,3);
 if(R.length){R.pl=E.some(e=>e.p&&!e.x);return R}const G=osbSug(d);G.sug=true;return G}
/* المقترح يثبت حين يُنجز منه شيء، فلا يتبدل الباقي خلال اليوم */
function osbKeep(d){const G=osbG();if((G.t3[d]||[]).some(e=>!e.x))return;osbPut(d,osbSug(d).map(x=>x.k),0)}
function osbPut(d,K,p,T){const G=osbG(),now=Date.now(),old=(G.t3[d]||[]).filter(e=>!K.includes(e.k)).map(e=>e.k?{k:e.k,x:1,u:now}:null).filter(Boolean);G.t3[d]=K.map((k,o)=>{const e=(G.t3[d]||[]).find(z=>z.k===k&&!z.x),g=osbGet(k);return Object.assign({k,t:g?g.t:(T&&T[k])||(e&&e.t)||'',o,u:now},e&&e.done?{done:true}:{},p||(e&&e.p)?{p:1}:{})}).concat(old);const ks=Object.keys(G.t3).sort();while(ks.length>40)delete G.t3[ks.shift()]}
cmTop3=now=>osbDay(grD(now));
function osb3(L,c){return L.map((x,j)=>`<button type="button" class="grrow ${x.done?'ok':''}" data-act="osb_d" data-k="${esc(x.k)}" aria-pressed="${!!x.done}"><span class="gri">${x.done?'✓':j+1}</span><span class="grt"><b>${esc(x.t)}</b><small>${esc(x.s||'')}</small></span></button>`).join('')}
cmTop3Card=function(){const d=grD(),L=osbDay(d),n=L.filter(x=>x.done).length;if(!L.length)return `<section class="card cmt3"><div class="grct"><b>🎯 أهم ثلاثة اليوم</b></div><p class="osb-e">أسبوعك خالٍ. أضف عملاً واحداً لتبدأ.</p><div class="osb-b"><button type="button" class="btn g" data-act="osb_open">🗓 أسبوعي</button><button type="button" class="btn g" data-act="osb_add">＋ أضف عملاً</button></div></section>`;
 return `<section class="card cmt3"><div class="grct"><b>🎯 أهم ثلاثة اليوم</b><small class="muted">${L.sug?'<i class="osb-g u">اقتراح</i>':n+' من '+L.length}</small></div>${osb3(L)}
 <div class="osb-ft"><button type="button" class="lnk" data-act="osb_pld">✏️ ${L.sug?'اختر بنفسك':'عدّلها'}</button><small class="muted">ما لم يُنجز يعود إلى أسبوعك.</small></div></section>`};
const osbEve=()=>{const h=new Date().getHours();return h>=17||h<4};
/* «غداً» بعد منتصف الليل وقبل الرابعة هو اليوم الذي يصبح عليه */
const osbTom=()=>{const n=new Date();return n.getHours()<4?ymd(n.getTime()):osbPlus(ymd(n.getTime()),1)};
function osbMore(){const d=grD(),T=new Set(osbDay(d).map(x=>x.k)),L=osbItems(cmWk()).filter(x=>!x.done&&!x.ev&&!T.has(x.k)&&!(x.ld&&x.ld>d)).slice(0,3);return L.length?`<section class="card osb-m"><div class="grct"><b>🕰 إن اتسع الوقت</b><button type="button" class="grlnk" data-act="osb_open">أسبوعي</button></div>${L.map(x=>osbRow(x,{nt:1})).join('')}</section>`:''}
function osbEveCard(){if(!osbEve())return '';const d=osbTom(),L=osbDay(d),ok=L.pl;return `<section class="card osb-v"><div class="grct"><b>🌙 خطّط لغدك</b><button type="button" class="btn ${ok?'g':''} sm" data-act="osb_pl">${ok?'عدّلها':'ابدأ'}</button></div><small class="muted">${ok?'✓ خطة الغد جاهزة: '+esc(L.map(x=>x.t).join('، ')):'اختر أهم ثلاثة أعمال للغد من أسبوعك.'}</small></section>`}
{const _d=grDash;grDash=function(){let h=_d.apply(this,arguments);const i=h.indexOf('<!--grT-->'),x=(grSt().careUntil>Date.now()?'':osbMore()+osbEveCard());h=i<0?h+x:h.slice(0,i)+x+h.slice(i);return h.replace('<div class="grtiles">',()=>{const L=osbItems(cmWk()).filter(y=>!y.ev),n=L.filter(y=>y.done).length;return `<div class="grtiles"><button class="grtile" data-act="osb_open"><span class="grti">🗓</span><small>أسبوعي</small><b>${L.length?n+' / '+L.length:'—'}</b><em>${L.length?'أعمال هذا الأسبوع':'ابدأ أسبوعك'}</em><i class="grtb"><i style="width:${L.length?Math.round(n*100/L.length):0}%"></i></i></button>`})}}

/* ——— خطّط لغدك ——— */
const OSBP={d:'',sel:[],T:{},all:0};
function sheetOsbPl(d){OSBP.d=d;OSBP.all=0;OSBP.T={};const E=((osbG().t3[d])||[]).filter(e=>!e.x&&e.k);OSBP.sel=osbDay(d).sug?[]:E.map(e=>e.k).filter(k=>k.startsWith('ev:')||osbGet(k)).slice(0,3);E.forEach(e=>OSBP.T[e.k]=e.t);const td=d===grD()&&new Date().getHours()>=4;
 openSheet(`<div class="hd"><h2>${td?'🎯 أهم ثلاثة اليوم':'🌙 خطّط لغدك'}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><p class="osb-e" style="margin-top:0">${new Date(d+'T12:00').toLocaleDateString('ar-AE',{weekday:'long',day:'numeric',month:'long'})} · اختر ثلاثة من أسبوعك</p><div id="osb_w"></div>
 <div class="osb-q"><input id="osb_pn" class="f" enterkeyhint="done" placeholder="أو اكتب عملاً آخر" aria-label="عمل آخر"><button type="button" class="btn g" data-act="osb_pnew">أضفه</button></div>
 <button type="button" class="btn w" style="margin-top:12px" id="osb_ok" data-act="osb_pok">${td?'✓ اعتمدها':'✓ اعتمد خطة الغد'}</button>${td?'':'<button type="button" class="lnk osb-no" data-act="close">ليس الليلة</button>'}`);$('#osb_pn').onkeydown=v=>{if(v.key==='Enter'){v.preventDefault();A.osb_pnew()}};osbPaint()}
function osbPaint(){const w=$('#osb_w');if(!w)return;const d=OSBP.d,wk=cmWk(osbT(d)+12*36e5),A0=osbItems(wk),L=A0.filter(x=>!x.done&&(!x.ev||dayKey(x.due)===dayKey(osbT(d)+12*36e5))),R=osbRest(wk,A0),M={};L.concat(R).forEach(x=>{M[x.k]=x;OSBP.T[x.k]=x.t});const sel=OSBP.sel,ok=sel.some(k=>M[k]&&M[k].m==='i'),y=$('#sheet').scrollTop,
 row=x=>{const on=sel.includes(x.k);return `<button type="button" class="osb-r osb-k" data-act="osb_ps" data-k="${esc(x.k)}" aria-pressed="${on}"><span class="osb-c ${on?'on':''}" aria-hidden="true"><i>${on?'✓':''}</i></span><span class="osb-t"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${osbTag(x)}</button>`};
 w.innerHTML=`<div class="card osb-3"><div class="grct"><b>أهم ثلاثة</b><small class="muted">${sel.length} من 3</small></div>${[0,1,2].map(n=>`<div class="${sel[n]?'':'no'}"><b>${n+1}</b><span>${esc(sel[n]?OSBP.T[sel[n]]||'':'اختر من القائمة')}</span>${sel[n]?`<button type="button" class="ib" data-act="osb_ps" data-k="${esc(sel[n])}" aria-label="أزل: ${esc(OSBP.T[sel[n]]||'')}">${ic('x')}</button>`:''}</div>`).join('')}</div>
 ${sel.length?`<div class="osb-a ${ok?'ok':''}" role="status">${ok?'في اختيارك عمل مهم غير عاجل، وهذا ما يحفظ أهدافك من ضغط اليوم.':'اختيارك كله عاجل أو عادي. أضف عملاً واحداً مهماً غير عاجل إن استطعت.'}</div>`:`<button type="button" class="lnk" data-act="osb_psug">✨ اقترح لي ثلاثة</button>`}
 ${L.length?`<div class="sec"><span>من أسبوعك</span></div><div class="card osb-l">${L.map(row).join('')}</div>`:''}
 ${R.length?`<details class="card osb-x" ${!L.length||OSBP.all?'open':''}><summary><b>من مهامك خارج الأسبوع</b><span>${tkN(R.length)}</span></summary>${R.slice(0,40).map(row).join('')}</details>`:''}`;
 $('#sheet').scrollTop=y;const x=w.querySelector('.osb-x');if(x)x.ontoggle=()=>{OSBP.all=x.open?1:0};const b=$('#osb_ok');if(b)b.disabled=!sel.length}

/* ——— الأفعال ——— */
const osbRe=()=>{grSave();render()};
Object.assign(A,{
 osb_open:()=>{closeSheet();S.osbN=0;S.grSec='wk';A.tab({t:'grow'});window.scrollTo(0,0)},
 osb_wk:()=>{S.osbN=S.osbN?0:1;render()},osb_f:d=>{S.osbF=d.k;render()},osb_all:()=>{S.osbA=1;S.osbX=1;render()},
 osb_it:d=>sheetOsbIt(d.k),osb_go:d=>osbGo(d.k),osb_tg:d=>osbTg(d.k),
 osb_tgs:d=>{closeSheet();osbTg(d.k)},
 osb_mk:(d,el)=>{const w=osbWk(),o=osbItems(w).find(x=>x.k===d.k)||(osbGet(d.k)&&osbMark(osbGet(d.k),w));if(!o)return;const V=['i','u','iu','n'],v=d.v||V[(V.indexOf(o.m)+1)%4];osbW(w).mk[d.k]=v===o.au?{x:1,u:Date.now()}:{v,u:Date.now()};osbRe();if(d.v)sheetOsbIt(d.k);else toast('العلامة: '+OSB_M[v])},
 osb_in:d=>{osbIn(d.k,osbWk());osbRe();toast('✓ أُضيفت إلى الأسبوع');if(d.s)sheetOsbAdd();else closeSheet()},
 osb_out:d=>{if(d.k.startsWith('my:')&&!confirm('حذف هذا العمل؟'))return;osbOut(d.k,osbWk());closeSheet();osbRe();toast(d.k.startsWith('my:')?'حُذف':'خرج من هذا الأسبوع، وأصله باقٍ في مكانه')},
 osb_ren:d=>{const t=$('#osb_rn').value.replace(/\s+/g,' ').trim().slice(0,140),w=osbWk(),v=[osbPlus(w,7)].concat(osbBack(w)).find(v=>osbR(v).add[d.k]);if(!t||!v)return;Object.assign(osbW(v).add[d.k],{t,u:Date.now()});closeSheet();osbRe();toast('✓ حُفظ')},
 osb_add:()=>sheetOsbAdd(),osb_addn:()=>{const e=$('#osb_n'),k=osbAddMy(e.value,osbWk());if(!k){toast('اكتب العمل أولاً');e.focus();return}osbRe();toast('✓ أُضيف إلى الأسبوع');e.value='';e.focus()},
 osb_task:()=>{const t=($('#osb_n')||{}).value||'';sheetTkNew({due:osbT(osbPlus(osbWk(),6))+9*36e5},{t:t.trim()})},
 osb_top:()=>sheetOsbTop(),osb_tset:d=>{osbSetTop(d.k,osbWk());closeSheet();osbRe();toast('⭐ هذا أهم ما في الأسبوع')},
 osb_tnew:()=>{const e=$('#osb_tn'),w=osbWk(),k=osbAddMy(e.value,w);if(!k){toast('اكتبه أولاً');e.focus();return}osbSetTop(k,w);closeSheet();osbRe();toast('⭐ هذا أهم ما في الأسبوع')},
 osb_t3:d=>{const t=grD();osbKeep(t);let K=osbDay(t).map(x=>x.k);if(K.includes(d.k))K=K.filter(k=>k!==d.k);else{if(K.length>=3){const un=osbDay(t).filter(x=>!x.done);if(!un.length){toast('أنجزت ثلاثتك اليوم، وهذا باقٍ في أسبوعك');return}K=K.filter(k=>k!==un[un.length-1].k)}K.push(d.k)}osbPut(t,K,0);closeSheet();osbRe();toast(K.includes(d.k)?'🎯 صار من أهم ثلاثة اليوم':'خرج من ثلاثة اليوم، وهو باقٍ في أسبوعك')},
 osb_d:d=>{const t=grD();osbKeep(t);const e=(osbG().t3[t]||[]).find(x=>(x.k||'x:'+x.t)===d.k);if(e&&(!e.k||e.k.startsWith('ev:'))){e.done=!e.done;e.u=Date.now();osbRe()}else{grSave();osbTg(d.k)}try{sndPaint()}catch(x){}},
 cm_t3new:()=>sheetOsbAdd(),cm_t3add:d=>{const t=(d&&d.t)||'';const k=osbAddMy(t,cmWk());if(!k)return;const q=grD();osbKeep(q);const K=osbDay(q).filter(x=>x.done).map(x=>x.k).concat([k],osbDay(q).filter(x=>!x.done).map(x=>x.k)).slice(0,3);osbPut(q,K,0);closeSheet();osbRe();toast('✓ أُضيف إلى «أهم ثلاثة اليوم»')},
 osb_pl:()=>sheetOsbPl(osbTom()),osb_pld:()=>sheetOsbPl(grD()),
 osb_ps:d=>{const i=OSBP.sel.indexOf(d.k);if(i>=0)OSBP.sel.splice(i,1);else if(OSBP.sel.length>=3){toast('ثلاثة تكفي. أزل واحداً لتختار غيره');return}else OSBP.sel.push(d.k);osbPaint()},
 osb_psug:()=>{OSBP.sel=osbSug(OSBP.d).map(x=>x.k);if(!OSBP.sel.length)toast('لا أعمال أقترح منها بعد');osbPaint()},
 osb_pnew:()=>{const e=$('#osb_pn'),k=osbAddMy(e.value,cmWk(osbT(OSBP.d)+12*36e5));if(!k){toast('اكتب العمل أولاً');e.focus();return}grSave();OSBP.T[k]=osbR(cmWk(osbT(OSBP.d)+12*36e5)).add[k].t;if(OSBP.sel.length<3)OSBP.sel.push(k);e.value='';osbPaint();render()},
 osb_pok:()=>{const d=OSBP.d,w=cmWk(osbT(d)+12*36e5),H=new Set(osbItems(w).map(x=>x.k));OSBP.sel.filter(k=>k.startsWith('tk:')&&!H.has(k)).forEach(k=>osbIn(k,w));osbPut(d,OSBP.sel,1,OSBP.T);closeSheet();osbRe();toast(d===grD()&&new Date().getHours()>=4?'✓ هذه ثلاثتك اليوم':'✓ خطة الغد جاهزة، ليلة هادئة');try{pushSyncSoon(1500)}catch(e){}}});
/* السابقة: النداء القديم لبطاقة «أهم ثلاثة» */
A.cm_t3=d=>{const x=cmTop3(Date.now())[+d.j];if(x)A.osb_d({k:x.k})};

/* ——— مراجعة الجمعة: السؤال الخامس يصير أهم ما في الأسبوع القادم ——— */
const osbRevW=()=>{const g=new Date().getDay(),w=cmWk();return g===4||g===5?osbPlus(w,7):w};
{const _s=sheetRev;sheetRev=function(){const r=_s.apply(this,arguments),e=$('#gr_n');if(e){const L=osbItems(osbRevW()).filter(x=>!x.done&&!x.ev).slice(0,6);if(L.length)e.insertAdjacentHTML('afterend',`<div class="grchips osb-rc">${L.map(x=>`<button type="button" class="grchip" data-act="osb_rc" data-t="${esc(x.t)}">${esc(x.t.slice(0,60))}</button>`).join('')}</div>`)}return r}}
A.osb_rc=d=>{const e=$('#gr_n');if(e)e.value=d.t};
{const _r=A.gr_revsave;A.gr_revsave=async function(){const n=(($('#gr_n')||{}).value||'').split('\n').map(x=>x.replace(/^[\s\d١٢٣.\-–•]+/,'').trim()).filter(Boolean)[0]||'',was=(grSt().revs[0]||{}).d;const r=await _r.apply(this,arguments);if(n&&(grSt().revs[0]||{}).d===grD()){const w=osbRevW(),x=osbItems(w).find(y=>!y.done&&!y.ev&&y.t===n.slice(0,140)),k=x?x.k:osbAddMy(n,w);osbSetTop(k,w);osbRe()}return r}}

/* ——— «أسبوعي بالأدوار» صار تصفية داخل الصفحة ——— */
cmRolesCard=()=>'';

/* ——— المهمة والهدف ——— */
{const f=tskFields;tskFields=function(t){let h=f.apply(this,arguments);try{const L=grSt().goals.filter(cmFresh),c=(t||{}).goal||'';if(L.length)h=`<label class="l" for="c_tgoal">🎯 الهدف الذي تخدمه <small class="muted">(اختياري)</small></label><select id="c_tgoal" class="f"><option value="">بلا هدف</option>${L.map(g=>`<option value="${esc(g.id)}" ${g.id===c?'selected':''}>${esc(g.t)}</option>`).join('')}</select>`+h}catch(e){}return h}}
{const f=readTask;readTask=function(){const t=f.apply(this,arguments),e=$('#c_tgoal');if(!e)return t;if(e.value){t.goal=e.value;if(!t.ar){const g=osbGoal(e.value),a=g&&TK_AR0.find(x=>g.area&&g.area.includes(x[2]));if(a)t.ar=a[0]}}else delete t.goal;return t}}
{const f=itNatRow;itNatRow=function(i){let h=f.apply(this,arguments);try{const g=isTk(i)&&osbGoal((i.task||{}).goal);if(g)h+=`<button type="button" class="card osb-gl" data-act="osb_goal" data-id="${esc(g.id)}"><small>🎯 تخدم هدف</small><b>${esc(g.t)}</b></button>`}catch(e){}return h}}
const osbGTk=id=>tkAll().filter(i=>(i.task||{}).goal===id);
{const _v=sheetGoalView;sheetGoalView=function(id){const r=_v.apply(this,arguments),g=osbGoal(id),c=g&&$('#sheet .card');if(!c)return r;const L=tkSort(osbGTk(id)),O=L.filter(i=>i.task.st!=='done'),D=L.filter(i=>i.task.st==='done'),C=[...document.querySelectorAll('#sheet .card')],at=C.find(e=>/^\s*الخطوات/.test(e.textContent))||c;
 at.insertAdjacentHTML('afterend',`<div class="card osb-gt"><div class="grct"><b>✅ مهام الهدف${L.length?` (${D.length}/${L.length})`:''}</b><button type="button" class="grlnk" data-act="osb_lk" data-id="${esc(id)}">اربط مهمة</button></div>${O.concat(D).map(i=>osbRow(osbTk(i),{nt:1})).join('')||'<small class="muted">المهمة المربوطة تظهر في أسبوعك بعلامة «مهم».</small>'}</div>`);return r}}
function sheetOsbLk(id){const g=osbGoal(id);if(!g)return;const L=tkOpenL().sort((a,b)=>((b.task.goal===id)-(a.task.goal===id))||(b.created||0)-(a.created||0));openSheet(`<div class="hd"><h2>✅ اربط مهمة</h2><button class="ib" data-act="osb_goal" data-id="${esc(id)}" aria-label="رجوع إلى الهدف">${ic('x')}</button></div><p class="spnote">الهدف: ${esc(g.t)}</p>${L.length?`<div class="card osb-l">${L.map(i=>{const on=i.task.goal===id,o=!on&&osbGoal(i.task.goal);return `<button type="button" class="osb-r osb-k" data-act="osb_lks" data-g="${esc(id)}" data-id="${esc(i.id)}" aria-pressed="${on}"><span class="osb-c ${on?'on':''}" aria-hidden="true"><i>${on?'✓':''}</i></span><span class="osb-t"><b>${esc(osbNm(i))}</b><small>${esc([tkPrjs(i).map(tkPName)[0],tskWhen(i),o?'مربوطة بهدف: '+o.t:''].filter(Boolean).join(' · '))}</small></span></button>`}).join('')}</div>`:'<p class="osb-e">لا مهام مفتوحة.</p>'}<button type="button" class="btn g w" style="margin-top:12px" data-act="osb_gnew" data-id="${esc(id)}">＋ مهمة جديدة لهذا الهدف</button>`)}
Object.assign(A,{osb_goal:d=>sheetGoalView(d.id),osb_lk:d=>sheetOsbLk(d.id),osb_gnew:d=>sheetTkNew({goal:d.id}),
 osb_lks:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.task=i.task||{st:'todo'};if(i.task.goal===d.g)delete i.task.goal;else i.task.goal=d.g;save();const y=$('#sheet').scrollTop;sheetOsbLk(d.g);$('#sheet').scrollTop=y;render()}});

/* ——— سند يعرض الثلاثة نفسها، وتحتها «يحتاج انتباهك» ——— */
{const _t=sndTop;sndTop=function(){let h='';try{const L=sndCare()?[]:osbDay(grD());if(L.length)h=`<div class="sndb osb-sn"><b class="sndh">🎯 أهم ثلاثة اليوم${L.sug?' <i class="osb-g u">اقتراح</i>':''}</b>${osb3(L)}</div>`}catch(e){}return h+_t.apply(this,arguments)}}
{const _c=astCtx;astCtx=async function(k){const r=await _c.apply(this,arguments);if(k==='snd'&&!sndCare())try{const L=osbDay(grD());if(L.length)r.t='أهم ثلاثة اليوم ('+(L.sug?'اقترحها التطبيق':'اختارها يحيى')+'):\n'+L.map(x=>'- '+x.t+(x.done?' ✓ أُنجز':'')).join('\n')+'\n\n'+r.t}catch(e){}return r}}

/* ——— تذكير واحد مساءً: «خطّط لغدك» بدل التذكير السابق، ولا يصل إن خُطّط للغد ——— */
{const _g=growPush;growPush=function(out,now){const t=[];_g.call(this,t,now);t.forEach(x=>{if(!String(x.k).startsWith('c:gr:ev:'))out.push(x)});try{const C=grSt().cfg;if(!C.rem||grSt().careUntil>now)return;for(let i=0;i<3;i++){const q=now+i*DAY,at=pushAt(q,+C.evH||21),d=osbPlus(grD(q),1);if(at<now-6e5)continue;if((((PREFS.grow||{}).t3||{})[d]||[]).some(e=>e.p&&!e.x))continue;out.push({k:'c:gr:ev:'+grD(q),cat:'imp',at,exp:pushAt(q,23,59),t:'🌙 خطّط لغدك',b:'اختر أهم ثلاثة أعمال للغد من أسبوعك، في دقيقة',u:'/?go=plan'})}}catch(e){}}}
{const _p=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(g!=='plan')return _p.apply(this,arguments);S.grSec='';A.tab({t:'grow'});setTimeout(()=>sheetOsbPl(osbTom()),250)}}

/* ——— الأبواب: القائمة، والشريط السفلي، وصفحة المهام ——— */
IC.week='<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.6 15.2l2.3 2.2 4.5-4.4"/>';
PAGES.wk=['week','أسبوعي'];FTC_SEL.push('.osb-h');
{const g=MENU.find(x=>x[0]==='النمو الشخصي');if(g&&!g[1].some(x=>x[1]==='wk'))g[1].splice(1,0,['gr','wk','🗓','أسبوعي'])}
{const _t=A.tab;A.tab=function(d){if(d&&d.t==='wk'){S.grSec='wk';S.osbN=0;return _t.call(this,Object.assign({},d,{t:'grow'}))}if(d&&d.t==='grow'&&S.tab==='grow'&&S.grSec==='wk'&&tabsSel().includes('wk'))S.grSec='';return _t.apply(this,arguments)}}
{const _v=vTsk;vTsk=function(){const h=_v.apply(this,arguments),L=osbItems(cmWk()).filter(x=>!x.done).length;return h.replace('<div class="tkby">',()=>`<button type="button" class="card osb-tk" data-act="osb_open"><span>🗓 <b>أسبوعي</b></span><small>${L?osbN(L)+' في هذا الأسبوع':'اختر ما ستنجزه هذا الأسبوع'} ›</small></button><div class="tkby">`)}}
HLP.osb={v:1,sec:'النمو الشخصي',t:'أسبوعي وخطّط لغدك',steps:[['ابدأ من «أسبوعي»','من القائمة الجانبية ← النمو الشخصي، أو من صفحة «المهام». يجمع وحده مهام الأسبوع والمتأخر والجاري، وخطوة كل هدف، ودروس الأكاديمية، ومواعيد التقويم.'],['أضف إليه','«＋ أضف عملاً» لما تكتبه بنفسك، أو «＋ للأسبوع» أمام أي مهمة بلا موعد.'],['العلامة','«مهم» لما يخدم هدفاً أو مشروعاً أو درساً، و«عاجل» لما يستحق خلال يومين أو له موعد ثابت. المس العلامة لتغيّرها.'],['خطّط لغدك ليلاً','اختر أهم ثلاثة للغد، أو اضغط «اقترح لي ثلاثة». يذكّرك التطبيق مرة واحدة مساءً.'],['نفّذها في يومك','الثلاثة في لوحة النمو وفي «سند». وإنجاز العمل هناك ينجزه في مهامه أو هدفه.'],['اربط المهمة بهدفها','من محرر المهمة، أو من صفحة الهدف: «اربط مهمة».']],
 warn:['الدرس يُنهى من صفحته، ثم يظهر هنا منجزاً.','مواعيد التقويم للعرض فقط.','ما لم يُنجز يعود إلى أسبوعك، ولا ينقص من نسبة يومك.'],hidden:['أهم ما في الأسبوع يأتي من السؤال الخامس في المراجعة الأسبوعية.','يمكن وضع «أسبوعي» في الشريط السفلي من «تخصيص الشريط السفلي».','«الأسبوع القادم ›» أعلى الصفحة للتخطيط يوم الجمعة.']};
HLP_ORDER.push('osb');
{const _k=hlpKey;hlpKey=function(){return S.tab==='grow'&&S.grSec==='wk'?'osb':_k.apply(this,arguments)}}
