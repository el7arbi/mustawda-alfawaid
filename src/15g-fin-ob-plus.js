/* 2.60: الالتزام الكامل (اختار يحيى «أ» في 25 ديسمبر 2026): يبقى في مكانه، ويُكمَّل النموذج نفسه.
   - السبب، والمدة (عدد الدفعات الباقية أو تاريخ آخر دفعة)، وتكرار كل 3 أشهر وكل 6 أشهر.
   - حسبة إجمالية حية وأنت تكتب، ويُغلق الالتزام وحده بعد آخر دفعة.
   - «عبء الأقساط من راتبك»: أقساط القروض والديون الشهرية إلى الراتب، مع سقف مصرف الإمارات المركزي 50% (اللائحة 29/2011)، وما يتحرر من الراتب حين ينتهي كل التزام. */
{const o={...FIN_FRQ};Object.keys(FIN_FRQ).forEach(k=>delete FIN_FRQ[k]);Object.assign(FIN_FRQ,{monthly:o.monthly,q:'كل 3 أشهر',h:'كل 6 أشهر',yearly:o.yearly,weekly:o.weekly,once:o.once})}
const FIN_FRM={monthly:1,q:3,h:6,yearly:12};
const finNDf=n=>n===1?'دفعة واحدة':n===2?'دفعتان':n<=10?n+' دفعات':n+' دفعة';
const finMY=t=>new Date(t).toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'});
function finObMo(o){const a=obAed(o);if(o.freq==='weekly')return a*52/12;const m=FIN_FRM[o.freq];return m?a/m:0}
function finStep(f,t){const d=new Date(t);if(f==='monthly')d.setMonth(d.getMonth()+1);else if(f==='q')d.setMonth(d.getMonth()+3);else if(f==='h')d.setMonth(d.getMonth()+6);else if(f==='yearly')d.setFullYear(d.getFullYear()+1);else if(f==='weekly')d.setDate(d.getDate()+7);else return null;return d.getTime()}
finAdv=function(o){const n=finStep(o.freq,o.due),e=o.meta&&o.meta.end;return n&&e&&n>e?null:n};
function finObCount(f,due,end){if(f==='once')return 1;if(!end)return null;let n=0,t=due,g=0;while(t&&t<=end&&g++<600){n++;t=finStep(f,t)}return n}
function finObEndOf(f,due,n){let t=due;for(let i=1;i<n&&t;i++)t=finStep(f,t);return t}

/* عبء الالتزامات من الراتب */
function finBurden(skip,add){const sl=(PREFS.fin||{}).sal,inc=sl&&+sl.net||0,C=finSet().cur;
 const L=FIN.ob.filter(o=>o.active&&o.kind!=='xfer'&&o!==skip&&!(o.meta&&o.meta.nodue));if(add)L.push(add);
 const loans=L.filter(o=>o.kind==='loan').reduce((s,o)=>s+finObMo(o),0),all=L.reduce((s,o)=>s+finObMo(o),0);
 return {inc,loans,all,dbr:inc?Math.round(loans*100/inc):null,allp:inc?Math.round(all*100/inc):null,fr:L.filter(o=>o.meta&&o.meta.end&&o!==add).sort((a,b)=>a.meta.end-b.meta.end).slice(0,3)}}
function finBurdenCard(){const B=finBurden();if(!B.inc)return `<div class="spnote" style="margin-bottom:10px">ما يلتزمك شهرياً تقريباً: <b>${finFmt(B.all)}</b>. أضف راتبك ليحسب التطبيق نسبة الأقساط منه.</div>`;
 const d=B.dbr,cls=d>=50?'neg':d>=40?'warn':'';
 return `<div class="card fburd"><div class="fbh"><b>⚖️ عبء الأقساط من راتبك</b><span class="${cls}">${d}%</span></div><i class="fbbar"><em class="${cls}" style="width:${Math.min(100,d)}%"></em><u></u></i>
 <small class="muted">أقساط القروض والديون ${finFmt(B.loans)} شهرياً من صافي راتب ${finFmt(B.inc)}. سقف مصرف الإمارات المركزي لمجموع الأقساط 50% من الراتب الإجمالي (اللائحة 29/2011)، والعلامة في منتصف الشريط عنده.</small>
 <div class="kv"><span>كل التزاماتك الشهرية</span><b>${finFmt(B.all)} · ${B.allp}%</b></div>
 ${B.fr.map(o=>`<div class="kv fbfree"><span>🔓 بعد ${esc(finMY(o.meta.end))} ينتهي «${esc(o.title)}»</span><b>+${finFmt(finObMo(o))} شهرياً</b></div>`).join('')}</div>`}

/* نموذج الالتزام: السبب والمدة والحسبة */
{const _o=sheetFinOb;sheetFinOb=function(id,pre){_o(id,pre);const t=$('#ob_t'),f=$('#ob_f');if(!t||!f)return;const o=id?FIN.ob.find(x=>x.id===id):null,m=(o&&o.meta)||{};
 const ymdL=ms=>{const d=new Date(ms);return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
 t.insertAdjacentHTML('afterend',`<input id="ob_why" class="f" value="${esc(m.why||'')}" placeholder="السبب (اختياري): مثل تجديد سيارة البيت الثاني" style="margin-top:8px">`);
 f.insertAdjacentHTML('afterend',`<div class="obdurw"><div class="sec"><span>المدة</span></div><div class="two obdur"><div><label class="l">عدد الدفعات الباقية</label><input id="ob_n" class="f" inputmode="numeric" placeholder="بلا نهاية"></div><div><label class="l">آخر دفعة</label><input id="ob_end" class="f" type="date" value="${m.end?ymdL(m.end):''}"></div></div></div><div class="obsum" id="ob_sum"></div>`);
 let last='e';const N=$('#ob_n'),E=$('#ob_end');
 const val=()=>{const a=parseFloat(finDigits(($('#ob_a')||{}).value||'').replace(/,/g,''))||0,fq=$('#ob_f').value,dv=($('#ob_d')||{}).value,due=dv?new Date(dv+'T09:00').getTime():Date.now();return {a,fq,due}};
 const upd=()=>{const V0=val(),a=finAed(V0.a,CU.ob),fq=V0.fq,due=V0.due,w=$('.obdurw');if(w)w.hidden=fq==='once';
  if(fq!=='once'){if(last==='n'&&N.value){const n=Math.max(1,parseInt(finDigits(N.value))||1);E.value=ymdL(finObEndOf(fq,due,n))}else if(E.value){N.value=finObCount(fq,due,new Date(E.value+'T12:00').getTime())||''}else N.value=''}
  const end=E.value&&fq!=='once'?new Date(E.value+'T12:00').getTime():null,n=fq==='once'?1:end?finObCount(fq,due,end):null,bal=+m.bal||parseFloat(finDigits(($('#ob_bal')||{}).value||'').replace(/,/g,''))||0;
  let h=fq==='once'?`دفعة واحدة بمبلغ <b>${finFmt(a)}</b>`:n?`<b>${finNDf(n)}</b> × ${finFmt(a)} = <b>${finFmt(n*a)}</b> · آخر دفعة ${esc(finMY(end))}`:`يتكرر ${FIN_FRQ[fq]||''} بلا نهاية · نحو <b>${finFmt(finObMo({amount:a,freq:fq})*12)}</b> في السنة`;
  if(!n&&fq!=='once'&&bal>0&&a>0){const k=Math.ceil(bal/a);h+=`<br><button type="button" class="lnk" data-obn="${k}">بحسب المتبقي من الدين (${finFmt(bal)}): نحو ${finNDf(k)}، اعتمدها</button>`}
  const kd=($('#ob_k')||{}).value;if(kd==='loan'&&fq!=='once'){const B=finBurden(o,{amount:a,freq:fq,kind:'loan',active:true,meta:{}});if(B.inc)h+=`<br><span class="${B.dbr>=50?'neg':B.dbr>=40?'warn':''}">⚖️ عبء الأقساط بعده ${B.dbr}% من راتبك${B.dbr>=50?' · فوق سقف المصرف المركزي 50%':''}</span>`}
  $('#ob_sum').innerHTML=h};
 N.addEventListener('input',()=>{last='n';upd()});E.addEventListener('change',()=>{last='e';upd()});
 ['#ob_a','#ob_d','#ob_bal'].forEach(s=>{const x=$(s);x&&x.addEventListener('input',upd);x&&x.addEventListener('change',upd)});
 const k=$('#ob_k');k&&k.addEventListener('change',upd);
 const fc=f.previousElementSibling;fc&&fc.addEventListener('click',()=>setTimeout(upd,0));
 document.querySelectorAll('[data-act=ob_tpl]').forEach(b=>b.addEventListener('click',()=>setTimeout(upd,0)));
 $('#ob_sum').addEventListener('click',e=>{const b=e.target.closest('[data-obn]');if(b){N.value=b.dataset.obn;last='n';upd()}});upd()}}

/* كل الالتزامات: العبء أولاً، والمدة على كل التزام، وزر إضافة */
{const _a=sheetFinObAll;sheetFinObAll=function(){_a();const n=document.querySelector('#sheet .spnote');if(n)n.outerHTML=finBurdenCard();
 document.querySelectorAll('#sheet .swr[data-id]').forEach(r=>{const o=FIN.ob.find(x=>x.id===r.dataset.id),sm=r.querySelector('.swn small');if(!o||!sm)return;
  if(o.active&&o.meta&&o.meta.end){const c=finObCount(o.freq,o.due,o.meta.end);sm.insertAdjacentText('beforeend',' · حتى '+finMY(o.meta.end)+(c?' ('+c+' باقية)':''))}
  if(o.meta&&o.meta.why)sm.insertAdjacentText('beforeend',' · '+o.meta.why)});
 const L=document.querySelector('#sheet .swl');if(L&&!document.querySelector('#sheet [data-act=fn_ob_new]'))L.insertAdjacentHTML('afterend','<button class="btn g w" style="margin-top:12px" data-act="fn_ob_new">＋ التزام جديد</button>')}}

/* التقويم: كل 3 و6 أشهر، وينتهي التكرار بآخر دفعة */
{const _c=finCalEv;finCalEv=function(o){const e=_c(o);if(o.freq==='q')e.rrule='MONTHLY;INTERVAL=3';else if(o.freq==='h')e.rrule='MONTHLY;INTERVAL=6';if(e.rrule&&o.meta&&o.meta.end)e.rrule+=';UNTIL='+new Date(o.meta.end).toISOString().slice(0,10).replace(/-/g,'')+'T235959Z';return e}}
