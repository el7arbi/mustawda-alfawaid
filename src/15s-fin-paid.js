/* ——— المسدَّد يختفي (طلب يحيى 29 ديسمبر 2026، بعد تحويل سُجّل مرتين) ———
   ما سُدّد يخرج من «المدفوعات حتى الراتب القادم» ومن مجموعات «كل الالتزامات»، ويبقى في «✅ المسدّدة» وفي التقارير،
   ثم يعود وحده مع دورة الراتب التي يحين فيها موعده. ولا يُسجَّل سداد ثانٍ للالتزام نفسه في الدورة نفسها إلا بعد سؤال. */
const OB_LEAD={weekly:1,monthly:7,q:14,h:14,yearly:21};
const OB_GUARD={weekly:4,monthly:20,q:60,h:90,yearly:200};
const obLastTx=o=>FIN.tx.filter(x=>x.meta&&x.meta.ob===o.id&&x.kind!=='in').sort((a,b)=>b.ts-a.ts)[0]||null;
/* لا يعود إلا مع دورة الراتب التي يحين فيها موعده القادم (طلبه). والاستثناء الوحيد: سداد متأخر وموعده التالي في الدورة نفسها،
   فيعود قبله بأسبوع حتى لا يفوت */
function obCov(o){if(!o||!finDated(o)||o.freq==='once')return false;const x=obLastTx(o);if(!x)return false;const now=Date.now();let a=0,b=0;try{const k=finMoKey(now);a=+finCycStart(k);b=+finCycEnd()}catch(e){}
 if(!b)return o.due-now>(OB_LEAD[o.freq]||7)*DAY;return o.due>b||(x.ts>=a&&o.due-now>(OB_LEAD[o.freq]||7)*DAY)}
/* انتهى بالسداد: لا يُعرض مع الموقوف */
const obDone=o=>!o.active&&!(o.meta&&(o.meta.paused||o.meta.cond))&&!!obLastTx(o);
const obBack=(f,t)=>{const d=new Date(t);if(f==='weekly')d.setDate(d.getDate()-7);else if(f==='yearly')d.setFullYear(d.getFullYear()-1);else if(f==='monthly'||f==='q'||f==='h')d.setMonth(d.getMonth()-({monthly:1,q:3,h:6})[f]);return d.getTime()};
function obCovBox(L){return L.length?`<details class="obg pd"><summary class="obgh"><span>✅ سُدّدت، وتعود مع راتب موعدها</span><small>${L.length} ⌄</small></summary>${L.sort((a,b)=>a.due-b.due).map(o=>{const x=obLastTx(o);return `<div class="obr"><button type="button" class="obt" data-act="fn_ob_ed" data-id="${o.id}"><span class="swi">✅</span><span class="obn"><b>${esc(o.title)}</b><small>${o.kind==='xfer'?'حُوّلت':x.meta.via?'غطّاها التحويل':x.meta.autob?'خُصمت':'سُدّدت'} ${esc(finDay(x.ts))} · القادم ${esc(finDay(o.due))}</small></span><i>${finFmt(x.amount,x.cur)}</i></button></div>`}).join('')}</details>`:''}
/* تبويب «المسدّدة» */
function sheetFinPaid(){const L=finScope(FIN.tx).filter(x=>x.meta&&x.meta.ob&&x.kind!=='in').sort((a,b)=>b.ts-a.ts),G={};L.forEach(x=>{const k=finMoKey(x.ts);(G[k]=G[k]||[]).push(x)});
 const top={};L.forEach(x=>{top[x.meta.ob]=top[x.meta.ob]||x.id});
 openSheet(`<div class="hd"><h2>✅ المدفوعات المسدّدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${L.length?`<div class="spnote" style="margin-bottom:10px">كل ما سدّدته من التزاماتك. «↶» يتراجع عن آخر سداد سُجّل خطأً، فيعود الالتزام إلى موعده.</div>${Object.keys(G).sort().reverse().map((k,i)=>{const A2=G[k],t=A2.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0);return `<details class="obg pd" ${i?'':'open'}><summary class="obgh"><span>${esc(finMoName(k))}</span><small>${A2.length} · ${finFmt(t)} ⌄</small></summary>${A2.map(x=>`<div class="obr pdr"><button type="button" class="obt" data-act="fn_tx" data-id="${x.id}"><span class="swi">${x.kind==='tr'?'↔️':finCatE(x.cat)}</span><span class="obn"><b>${esc(x.note||x.cat)}</b><small>${esc(finDay(x.ts))}${x.kind==='tr'?' · تحويل':x.meta.via?' · غطّاه التحويل':x.meta.autob?' · خُصم تلقائياً':''}</small></span><i>${finFmt(x.amount,x.cur)}</i></button>${top[x.meta.ob]===x.id&&!x.meta.autob&&FIN.ob.some(o=>o.id===x.meta.ob)?`<button type="button" class="ib pdu" data-act="ob_undo" data-id="${x.id}" aria-label="تراجع عن هذا السداد">↶</button>`:''}</div>`).join('')}</details>`}).join('')}`:'<div class="emp"><div class="emi">✅</div><b>لا مدفوعات مسدّدة بعد</b><p>ما تسجّل سداده من التزاماتك ينتقل إلى هنا.</p></div>'}`);
 setTimeout(finHubBar,0)}
FIN_HUBS.ob.tabs.splice(2,0,['paid','✅ المسدّدة',()=>sheetFinPaid()]);
{const _p=A.fn_ob_paid;A.fn_ob_paid=async function(d){const o=FIN.ob.find(x=>x.id===d.id);if(!o)return;const v=+d.v>0,l=v?null:obLastTx(o);
 if(l&&Date.now()-l.ts<(OB_GUARD[o.freq]||20)*DAY&&!confirm(`سجّلت ${o.kind==='xfer'?'تحويل':'سداد'} «${o.title}» ${finDay(l.ts)} بمبلغ ${finFmt(l.amount,l.cur)}.\nهل هذه دفعة ثانية فعلاً؟`))return;
 const od=o.due,r=await _p.call(this,d);if(r){const x=obLastTx(o);if(x&&!x.meta.due&&Date.now()-(x.created||0)<6e4){x.meta={...x.meta,due:od};await finPut('fin_tx',x)}}return r}}
/* ——— التحويل يغطي أقساطاً (طلبه): meta.covers=[معرّفات الالتزامات] ———
   عند تأكيد التحويل يُسجَّل سداد الأقساط التي يحين موعدها بعده مباشرة (autob+via)، وإن ظهر خصم البنك الحقيقي حلّ محلها. */
/* حساب القرض نفسه ينقص بالسداد ويزيد بالتراجع */
function obCard(o,v){const c=o.meta&&o.meta.card&&finAcc(o.meta.card);if(!c||c.bal==null)return;const b=finAccBal(c);c.bal=Math.max(0,Math.round(((b==null?0:b)+v)*100)/100);c.bts=Date.now();prefsSave()}
const obCovers=o=>((o.meta&&o.meta.covers)||[]).map(id=>FIN.ob.find(x=>x.id===id)).filter(Boolean);
const obAsk=o=>{if(o.kind!=='xfer')return 'هل سدّدت «'+o.title+'»؟';const t=o.meta&&o.meta.to&&finAcc(o.meta.to);return 'هل حوّلت '+finFmt(o.amount,o.cur)+(t?' إلى حسابك في '+(t.b==='other'?finAccName(t):finBank(t.b)[1]):' («'+o.title+'»)')+'؟'};
async function finCover(){if(FIN.covRun)return 0;FIN.covRun=1;let n=0;try{const a=+finCycStart(finMoKey(Date.now()));
 for(const o of FIN.ob.filter(x=>x.kind==='xfer'&&obCovers(x).length)){const x=obLastTx(o);if(!x||x.kind!=='tr'||x.meta.cov||x.ts<a)continue;let ok=1;
  for(const c of obCovers(o)){if(!finDated(c)||c.due<x.ts-3*DAY||c.due>x.ts+12*DAY)continue;
   const tx={id:finUid(),ts:x.ts,amount:c.amount,cur:c.cur,kind:'out',cat:c.cat,ent:c.ent,note:c.title,src:'ob',meta:{ob:c.id,autob:1,via:x.id,due:c.due,acc:(c.meta&&c.meta.acc)||o.meta.to},created:Date.now()};
   if(!(await finPut('fin_tx',tx))){ok=0;break}FIN.tx.unshift(tx);const m={...(c.meta||{})};if(c.kind==='loan'&&m.bal)m.bal=Math.max(0,Math.round((m.bal-c.amount)*100)/100);
   const nx=finAdv(c),r={...c,due:nx||c.due,active:!!nx,meta:m};if(!(await finPut('fin_ob',r))){ok=0;break}Object.assign(c,r);obCard(c,-c.amount);n++}
  if(ok){x.meta={...x.meta,cov:1};await finPut('fin_tx',x)}}}catch(e){console.warn('finCover',e)}FIN.covRun=0;return n}
{const _l=finAfterLoad;finAfterLoad=function(){const r=_l.apply(this,arguments);finCover().then(n=>{if(n&&S.tab==='fin')render()});return r}}
{const _p=A.fn_ob_paid;A.fn_ob_paid=async function(d){const o=FIN.ob.find(x=>x.id===d.id),r=await _p.call(this,d);if(r&&o&&o.kind==='xfer'){const n=await finCover();if(n){render();setTimeout(()=>toast('✓ سُجّل التحويل، ومعه سداد '+(n===1?'قسط':n===2?'القسطين':n+' أقساط')),60)}}return r}}
/* سؤال التحويل يظهر من أول الدورة، أي من تسجيل نزول الراتب ولو قبل موعده */
{const _d=finDueNow;finDueNow=function(){const L=_d(),z=finSnz(),td=new Date().toDateString();let b=0;try{b=+finCycEnd()}catch(e){}
 return finScope(FIN.ob).filter(o=>o.kind==='xfer'&&obCovers(o).length&&finDated(o)&&!L.includes(o)&&o.due<=b&&o.due-Date.now()<=8*DAY&&!obCov(o)&&z[o.id]!==td).concat(L)}}
/* في نموذج التحويل: الأقساط التي يغطيها */
{const _o=sheetFinOb;sheetFinOb=function(id){const r=_o.apply(this,arguments),o=id&&FIN.ob.find(x=>x.id===id),w=$('.obxf');if(!o||o.kind!=='xfer'||!w)return r;const C=(o.meta&&o.meta.covers)||[],L=FIN.ob.filter(x=>x.active&&(x.kind==='loan'||x.kind==='rent')&&x.freq!=='once');
 if(L.length)w.insertAdjacentHTML('beforeend',`<label class="l" style="margin-top:10px">يغطي هذه الأقساط</label><div class="chips">${L.map(x=>`<button type="button" class="chip ${C.includes(x.id)?'on':''}" data-act="ob_cv" data-id="${x.id}">${esc(x.title.replace(/\s*\([^)]*\)\s*$/,''))}</button>`).join('')}</div><small class="muted">حين تؤكد التحويل يُسجَّل سدادها معه.</small>`);return r}}
{const _s=A.ob_save;A.ob_save=async function(d){const o=d&&d.id&&FIN.ob.find(x=>x.id===d.id),B=[...document.querySelectorAll('#sheet [data-act=ob_cv]')];if(o&&B.length){const c=B.filter(b=>b.classList.contains('on')).map(b=>b.dataset.id);o.meta={...(o.meta||{})};if(c.length)o.meta.covers=c;else delete o.meta.covers}return _s.apply(this,arguments)}}
Object.assign(A,{ob_cv:(d,el)=>el.classList.toggle('on'),
 ob_undo:async d=>{const x=FIN.tx.find(t=>t.id===d.id),o=x&&FIN.ob.find(z=>z.id===x.meta.ob);if(!o)return;
 if(!confirm(`التراجع عن ${x.kind==='tr'?'تحويل':'سداد'} «${o.title}» (${finFmt(x.amount,x.cur)})؟ تُحذف الحركة، ويعود الالتزام إلى موعده.`))return;
 const m={...(o.meta||{})};if(o.kind==='loan'&&m.bal!=null)m.bal=Math.round((+m.bal+x.amount)*100)/100;
 const r={...o,active:true,due:x.meta.due||(o.active?obBack(o.freq,o.due):o.due),meta:m};if(!(await finPut('fin_ob',r)))return;Object.assign(o,r);
 if(!(await finDel('fin_tx',x.id)))return;FIN.tx=FIN.tx.filter(t=>t!==x);
 obCard(o,x.amount);
 /* والأقساط التي غطّاها هذا التحويل تعود معه */
 for(const y of FIN.tx.filter(t=>t.meta&&t.meta.via===x.id)){const c=FIN.ob.find(z=>z.id===y.meta.ob);if(c){const m2={...(c.meta||{})};if(c.kind==='loan'&&m2.bal!=null)m2.bal=Math.round((+m2.bal+y.amount)*100)/100;const r2={...c,active:true,due:y.meta.due,meta:m2};if(!(await finPut('fin_ob',r2)))continue;Object.assign(c,r2);obCard(c,y.amount)}if(await finDel('fin_tx',y.id))FIN.tx=FIN.tx.filter(t=>t!==y)}
 render();sheetFinPaid();toast('↶ عاد الالتزام إلى '+finDay(o.due))}});
