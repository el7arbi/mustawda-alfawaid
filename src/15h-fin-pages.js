/* 2.61: صفحات المالية من 13 إلى 6 (اختيار يحيى «أ» في 25 ديسمبر 2026)، ولم تُحذف خدمة.
   اللوحة · الحركات (وفيها أرشيف الفواتير) · الالتزامات (المستحق، الكل، الاشتراكات، الديون) ·
   الميزانية والتقارير (ومقارنة البيوت) · الأهداف والرغبات · الأدوات (وأولها حساباتي، والتقرير الائتماني).
   والشريط العلوي يُخصَّص من إعداد المالية: الرئيسية ثابتة، وحتى 5 أزرار. */
const FIN_BARK={dash:['🏠','الرئيسية'],tx:['🧾','الحركات'],ob:['📅','الالتزامات','fh_ob'],bud:['📊','الميزانية','fh_bud'],goal:['🎯','الأهداف','fh_goal'],acc:['🏦','الحسابات'],tools:['🧰','الأدوات']};
const FIN_BAR0=['dash','tx','tools'];
function finBar(){const b=(PREFS.fin||{}).bar;const L=Array.isArray(b)?b.filter(k=>FIN_BARK[k]):FIN_BAR0;return ['dash',...L.filter(k=>k!=='dash')].slice(0,5)}
function finBarHTML(sec){const L=finBar(),on=k=>sec===k||(k==='tools'&&sec==='acc'&&!L.includes('acc')),nd=finDueNow().length;
 return `<div class="fnseg" role="tablist" style="grid-template-columns:repeat(${L.length},minmax(0,1fr))">${L.map(k=>{const [e,t,act]=FIN_BARK[k];
  return `<button role="tab" aria-selected="${on(k)}" class="${on(k)?'on':''}" ${act?`data-act="${act}"`:`data-act="fn_sec" data-s="${k}"`}><span>${e}</span>${t}${k==='dash'&&FIN.rev.length?`<i>${FIN.rev.length}</i>`:k==='ob'&&nd?`<i>${nd}</i>`:''}</button>`}).join('')}</div>`}

/* الصفحات المجمّعة: تبويبات فوق الصفحات القائمة نفسها */
const FIN_HUBS={
 ob:{t:'📅 الالتزامات',tabs:[['due','💳 المستحق',()=>sheetFinDue()],['all','📅 الكل',()=>sheetFinObAll()],['sub','🔁 الاشتراكات',()=>sheetFinSubs()],['debt','🏛 الديون',()=>sheetFinDebt()]]},
 bud:{t:'📊 الميزانية والتقارير',tabs:[['bud','📊 الميزانية',()=>sheetFinBud()],['rep','📑 التقارير',()=>sheetFinRep()],['cmp','⚖️ مقارنة البيوت',()=>sheetFinCmp()]]},
 goal:{t:'🎯 الأهداف والرغبات',tabs:[['goal','🎯 الأهداف والطوارئ',()=>sheetFinGoals()],['wish','🛍 الرغبات',()=>sheetFinWish()]]}};
FIN.hubT=FIN.hubT||{};
function finHubBar(){const h=FIN.hub;if(!h||!FIN_HUBS[h])return;const sh=$('#sheet');if(!sh||!document.documentElement.classList.contains('shon'))return;const hd=sh.querySelector('.hd');if(!hd||sh.querySelector('.fhubt'))return;
 const H=FIN_HUBS[h],cur=FIN.hubT[h],nd=finDueNow().length;const t=hd.querySelector('h2');if(t)t.textContent=H.t;
 hd.insertAdjacentHTML('afterend',`<div class="scroll fhubt" role="tablist">${H.tabs.map(([k,n])=>`<button type="button" role="tab" class="chip ${k===cur?'on':''}" data-act="fhub" data-h="${h}" data-t="${k}">${n}${k==='due'&&nd?` <b>${nd}</b>`:''}</button>`).join('')}</div>`)}
function finHub(h,tab){const H=FIN_HUBS[h];if(!H)return;tab=tab||FIN.hubT[h]||(h==='ob'&&finDueNow().length?'due':H.tabs[h==='ob'?1:0][0]);const T=H.tabs.find(x=>x[0]===tab)||H.tabs[0];
 FIN.hub=h;FIN.hubT[h]=T[0];T[2]();setTimeout(finHubBar,0)}
/* كل صفحة من صفحات التبويبات تعيد شريطها إن فُتحت من داخل الصفحة المجمّعة */
['sheetFinDue','sheetFinObAll','sheetFinSubs','sheetFinDebt','sheetFinBud','sheetFinRep','sheetFinCmp','sheetFinGoals','sheetFinWish'].forEach(n=>{const f=window[n];if(typeof f!=='function')return;
 window[n]=function(){const r=f.apply(this,arguments);setTimeout(finHubBar,0);return r}});
{const _c=closeSheet;closeSheet=function(){FIN.hub=null;return _c.apply(this,arguments)}}

/* الأدوات: حساباتي أولاً، ثم الأدوات في ثلاث مجموعات */
function finAccTot(){const A0=finAccs().filter(a=>!FIN.ent||a.ent===FIN.ent),has=A0.filter(a=>!finOwe(a)).map(finAccBal).filter(v=>v!=null).reduce((a,b)=>a+b,0),owe=A0.filter(finOwe).map(finAccBal).filter(v=>v!=null).reduce((a,b)=>a+b,0);return {n:A0.length,has,owe}}
finTools=function(){const T=finAccTot(),g=(t,L)=>`<div class="sec"><span>${t}</span></div><div class="fntg">${L.map(([a,e,n,s])=>`<button type="button" class="fnt" data-act="${a}"><span>${e}</span><b>${n}</b><small>${s}</small></button>`).join('')}</div>`;
 return `<button type="button" class="card fnaccw" data-act="fn_sec" data-s="acc"><span class="fnai0">🏦</span><span class="fnat"><b>حساباتي</b><small>${T.n?T.n+' '+(T.n<=10&&T.n>=3?'حسابات وبطاقات':'حساباً وبطاقة'):'أضف حساباتك وبطاقاتك'}</small></span>${T.n?`<span class="fnab"><small>الأرصدة</small><b>${finFmt(T.has)}</b>${T.owe?`<small>المستحق ${finFmt(T.owe)}</small>`:''}</span>`:''}<i>›</i></button>
 ${g('📥 التسجيل',[['rc_pick','📷','صوّر إيصالاً','يقرأ المبلغ والمتجر'],['st_pick','📄','استورد كشفاً','PDF أو Excel أو صورة'],['fm_open','📨','البريد المالي','ما وصل من البريد وحاله'],['fn_link','🔗','الربط الآلي','رسائل البنك والبريد']])}
 ${g('🗂 التنظيم',[['fn_rem','🔔','التذكيرات','التقويم والإشعارات'],['fn_mem','👨‍👩‍👧','الأفراد','الأسرة والعاملات'],['fn_cats','🏷','البنود','إضافة وإخفاء'],['fn_occm','📌','المصروفات العارضة','غير الدائمة وغير الرسمية']])}
 ${g('🧭 المعرفة والقرار',[['fn_adv','💼','المستشار المالي الذكي','اسأل عن مالك'],['fn_zakat','🕌','الزكاة','حاسبة النصاب'],['fn_aecb','📈','تقريري الائتماني','الاتحاد للمعلومات الائتمانية']])}`};

/* صفحة الحساب: كشوفه */
{const _a=sheetFinAcc;sheetFinAcc=function(id,bank){_a(id,bank);if(!id)return;const a=finAcc(id);const b=document.querySelector('#sheet [data-act=acc_save]');if(!a||!b)return;
 const n=FIN.tx.filter(x=>x.src==='stmt'&&x.meta&&x.meta.acc===id).length;
 b.closest('.row').insertAdjacentHTML('beforebegin',`<div class="card facst"><div class="facsh"><b>📄 كشوف هذا الحساب</b><small class="muted">${a.lastSt?'آخر كشف '+esc(finDM(a.lastSt))+(n?' · '+n+' حركة منه':''):'لم يُرفع له كشف بعد'}</small></div><button type="button" class="btn g w" data-act="st_pick1" data-a="${id}">📄 ارفع كشف هذا الحساب</button><small class="muted">PDF أو Excel أو CSV أو صورة. يُقرأ من PDF أول 15 صفحة.</small></div>`)}}

/* إعداد المالية: الشريط العلوي */
{const _f=sheetFinSet;sheetFinSet=function(){_f();const b=document.querySelector('#sheet [data-act=fn_mem]');if(!b)return;
 b.insertAdjacentHTML('beforebegin',`<div class="sec"><span>الشريط العلوي</span></div><div class="card"><div class="chips fbarc">${finBarChips()}</div><small class="muted">«الرئيسية» ثابتة، وحتى 5 أزرار. وكل الصفحات تبقى في قائمة ☰.</small></div>`)}}
function finBarChips(){const L=finBar();return Object.entries(FIN_BARK).map(([k,[e,t]])=>`<button type="button" class="chip ${L.includes(k)?'on':''}" data-act="fbar_tg" data-k="${k}" ${k==='dash'?'disabled':''}>${e} ${t}</button>`).join('')}

Object.assign(A,{
 fh_ob:()=>finHub('ob'),fh_bud:()=>finHub('bud'),fh_goal:()=>finHub('goal'),
 fhub:d=>finHub(d.h,d.t),
 st_pick1:d=>{if(!S.aiOn){toast('قراءة الكشف تحتاج تفعيل الذكاء');return}A.st_for({a:d.a})},
 fbar_tg:async d=>{if(d.k==='dash')return;const F=finSet();let L=finBar().filter(k=>k!=='dash');if(L.includes(d.k))L=L.filter(k=>k!==d.k);else{if(L.length>=4){toast('الحد 5 أزرار، أزل واحداً أولاً');return}L.push(d.k)}
  const ord=Object.keys(FIN_BARK);F.bar=L.sort((a,b)=>ord.indexOf(a)-ord.indexOf(b));await prefsSave();const c=document.querySelector('#sheet .fbarc');if(c)c.innerHTML=finBarChips();render()}});

/* «المدفوعات حتى الراتب القادم» بطاقة تُطوى: رأسها العدد والمجموع ورابط كل الالتزامات */
function finObHead(soon,ob){const C=finSet().cur;let t=0,cv=0;soon.filter(o=>o.kind!=='xfer').forEach(o=>{if(!o.cur||o.cur===C)t+=o.amount;else if(o.cur==='USD'&&C==='AED'){t+=o.amount*3.6725;cv=1}});const n=soon.length;
 return `<div class="fnobh"><b>${finCycOn()?'📅 المدفوعات حتى الراتب القادم':'📅 المدفوعات القادمة'}</b><small>${finNDf(n)} · المجموع ${cv?'نحو ':''}${finFmt(t)}</small><span class="fnobl"><button type="button" class="lnk" data-act="fhub" data-h="ob" data-t="all">📋 كل الالتزامات (${ob.length})</button><button type="button" class="lnk" data-act="fn_ob_new">＋ التزام</button></span></div>`}
