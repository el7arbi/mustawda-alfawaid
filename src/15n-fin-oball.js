/* 2.67 (ملاحظة يحيى): «كل الالتزامات» مجموعات واضحة بدل قائمة واحدة مختلطة، ولكل التزام بموعد زر «✓ سدّدت»،
   وللدين بلا موعد «سدّدت جزءاً». وزر البيت في النوافذ يعود إلى رئيسية القسم قبل رئيسية التطبيق. */
const OBG=[['inst','🏦','الأقساط والفواتير والإيجار'],['once','💳','دفعات تقسيط ودفعات لمرة واحدة'],['sub','🔁','الاشتراكات'],['ess','🛒','المصروفات الأساسية الشهرية'],['debt','🤝','ديون بلا موعد'],['off','⏸','موقوفة ومنتهية']];
function obgOf(o){if(!o.active)return 'off';if(o.meta&&o.meta.nodue)return 'debt';if(o.kind==='sub')return 'sub';if(o.kind==='ess')return 'ess';if(o.freq==='once')return 'once';return 'inst'}
const obMon=o=>o.kind==='xfer'?0:o.freq==='monthly'?o.amount:o.freq==='yearly'?o.amount/12:o.freq==='q'?o.amount/3:o.freq==='h'?o.amount/6:o.freq==='weekly'?o.amount*52/12:0;
function obRow(o){const g=obgOf(o),nd=o.meta&&o.meta.nodue,auto=typeof finObAuto==='function'&&finObAuto(o);let sub=nd?'المتبقي '+finFmt(+o.meta.bal||o.amount,o.cur):o.active?(FIN_FRQ[o.freq]||'')+' · '+finDay(o.due):(o.meta&&o.meta.paused?'موقوف':o.meta&&o.meta.cond?'مشروط':'منتهٍ');
 if(o.active&&o.meta&&o.meta.end&&typeof finObCount==='function'){const c=finObCount(o.freq,o.due,o.meta.end);sub+=' · حتى '+finMY(o.meta.end)+(c?' ('+c+' باقية)':'')}const nI=nd&&Array.isArray(o.meta.items)?o.meta.items.filter(x=>(+x.a||0)-(+x.p||0)>.004).length:0;if(nI)sub+=' · '+(nI===1?'بند واحد':nI===2?'بندان':nI<11?nI+' بنود':nI+' بنداً');else if(o.meta&&o.meta.why)sub+=' · '+o.meta.why;
 const late=o.active&&!nd&&o.due<new Date().setHours(0,0,0,0);
 return `<div class="obr ${g} ${late?'late':''}"><button type="button" class="obt" data-act="fn_ob_ed" data-id="${o.id}"><span class="swi">${(FIN_OBK[o.kind]||FIN_OBK.other)[1]}</span><span class="obn"><b>${esc(o.title)}</b><small>${esc(sub)}${late?' · متأخر':''}</small></span><i>${finFmt(o.amount,o.cur)}</i></button>
 ${o.active?`<div class="oba">${auto&&!nd?'<small class="obauto">⚙ يُخصم تلقائياً</small>':''}${nd?`<button type="button" class="obp" data-act="${dbiIs(o)?'dbi_quick':'fn_ob_ed'}" data-id="${o.id}">✓ سدّد مبلغاً</button>`:`<button type="button" class="obp" data-act="obl_paid" data-id="${o.id}">✓ سدّدت</button>`}</div>`:''}</div>`}
{const _a=sheetFinObAll;sheetFinObAll=function(){const r=_a.apply(this,arguments);const box=$('#sheet .swl');if(!box)return r;
 const L=finScope(FIN.ob).filter(o=>!obDone(o)),G={},V=L.filter(obCov);L.forEach(o=>{if(!obCov(o))(G[obgOf(o)]=G[obgOf(o)]||[]).push(o)});const V2=k=>V.filter(o=>obgOf(o)===k);Object.values(G).forEach(a=>a.sort((x,y)=>(x.meta&&x.meta.nodue?1:0)-(y.meta&&y.meta.nodue?1:0)||x.due-y.due));
 box.outerHTML=`<div class="obgs">${OBG.filter(([k])=>G[k]).map(([k,e,t])=>{const A2=G[k],tot=k==='debt'?A2.reduce((a,o)=>a+(+(o.meta&&o.meta.bal)||o.amount),0):k==='once'||k==='off'?A2.reduce((a,o)=>a+o.amount,0):A2.concat(V2(k)).reduce((a,o)=>a+obMon(o),0);
  const head=`<span>${e} ${t}</span><small>${V2(k).length?'بقي ':''}${A2.length} · ${k==='debt'?'المتبقي ':k==='once'?'المجموع ':k==='off'?'':'شهرياً '}${k==='off'?'':finFmt(tot)}</small>`;
  return k==='off'?`<details class="obg off"><summary class="obgh">${head}</summary>${A2.map(obRow).join('')}</details>`:`<div class="obg ${k}"><div class="obgh">${head}</div>${A2.map(obRow).join('')}</div>`}).join('')}${obCovBox(V)}</div>`;return r}}
Object.assign(A,{obl_paid:async d=>{const b=document.querySelector(`#sheet [data-act=obl_paid][data-id="${d.id}"]`);const ok=await A.fn_ob_paid({id:d.id});if(!ok)return;if(document.querySelector('#sheet .obgs'))sheetFinObAll(),setTimeout(()=>typeof finHubBar==='function'&&finHubBar(),0);else if(b){b.textContent='✓';b.disabled=true}}});
/* زر البيت: داخل قسم يعود أولاً إلى رئيسية القسم، ومنها إلى رئيسية التطبيق */
{const _h=A.go_home;A.go_home=function(){const sh=document.documentElement.classList.contains('shon');
 if(S.tab==='fin'&&(sh||(FIN.sec&&FIN.sec!=='dash'))){closeSheet();FIN.sec='dash';FIN.hub='';render();window.scrollTo({top:0,behavior:'smooth'});return}
 if(S.tab==='uni'&&(sh||(S.uniSec&&S.uniSec!=='dash')||S.crs||(S.phSec&&S.phSec!=='pdash'))){closeSheet();S.uniSec='dash';S.crs=null;S.phSec='pdash';render();window.scrollTo({top:0,behavior:'smooth'});return}
 if(sh&&S.tab&&S.tab!=='home'){closeSheet();window.scrollTo({top:0,behavior:'smooth'});return}
 return _h.apply(this,arguments)}}
