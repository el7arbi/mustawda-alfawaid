/* 2.52: بطاقة الراتب ودورته (اعتمد يحيى النموذج في 25 ديسمبر 2026).
   الراتب يوم 28 من كل شهر (قابل للتعديل)، وزر «🔋 نزل الراتب الآن» إن نزل قبل موعده، فتبدأ الدورة من لحظة نزوله.
   البطارية = ما بقي من دخل الدورة بعد المصروف والمستحق قبل الراتب القادم. */
function finCycEnd(){const now=Date.now();if(!finCycOn()){const d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,0,23,59).getTime()}return finCycStart(finMoShift(finMoKey(now),1))-1}
const finMoN=k=>finMoName(k).split(' ')[0];
const finDM=t=>nf({day:'numeric',month:'long'}).format(new Date(t));
function finCycName(k){if(!finCycOn())return finMoName(k);const y=+k.slice(0,4);return 'دورة راتب '+(y===new Date().getFullYear()?finMoN(k):finMoName(k))}
function finCycRange(k){const a=finCycStart(k),b=finCycStart(finMoShift(k,1))-DAY;return finDM(a)+' – '+finDM(b)}
function finSalGot(k){const a=finCycStart(k),b=finCycStart(finMoShift(k,1));return FIN.tx.some(x=>x.kind==='in'&&(x.ent||'me')==='me'&&x.ts>=a&&x.ts<b&&(x.src==='sal'||/راتب/.test(x.cat||'')))}
const finDaysAr=d=>d<=0?'اليوم':d===1?'غداً':d===2?'بعد يومين':'بعد '+d+(d<=10?' أيام':' يوماً');
function finBat(p,cls){p=Math.max(0,Math.min(100,Math.round(p)));return `<div class="fbat ${cls||''}" role="img" aria-label="المتبقي ${p}%"><div class="fbcase"><div class="fbfill ${p<=20?'low':p<=45?'mid':''}" style="width:${Math.max(p,8)}%"><span>${p}%</span></div></div></div>`}
function finSalCard(){const F=finSet(),sl=F.sal;
 if(!sl||!(sl.net>0))return `<button class="card fsal fsal0" data-act="fsal_set"><b>💼 أضف راتبك ويوم نزوله</b><small>فتبدأ حسبة الميزانية والمصروف من لحظة نزول الراتب، ويذكّرك التطبيق قبله.</small></button>`;
 const now=Date.now(),k=finMoKey(now),nk=finMoShift(k,1),ns=finCycStart(nk),dl=Math.max(0,Math.ceil((ns-now)/DAY)),S0=finSafeV(),got=finSalGot(k),pct=S0.inc?S0.v*100/S0.inc:0;
 const near=dl<=7,early=!got||near;
 const tiles=`<div class="fsalt"><div><small>في اليوم</small><b>${S0.v>0?finFmt(S0.day):'—'}</b></div><div><small>صرفت</small><b>${finFmt(S0.out)}</b></div><div><small>يُستحق قبل الراتب</small><b>${finFmt(S0.due)}</b></div></div>`;
 const head=`<div class="fsalh"><b>💼 ${got?'دورة راتب '+esc(finMoN(k)):'راتب '+esc(finMoN(got?nk:k))}</b><small>${got?'بدأت '+esc(finDM(finCycStart(k))):'يوم '+(+sl.day||28)+' من كل شهر'}</small></div>`;
 let body;
 if(!got)body=`<div class="fsbig">لم يُسجَّل راتب هذه الدورة</div><small class="muted">موعده ${esc(finDM(finCycStart(k)))} · المتوقَّع ${finFmt(sl.net)}</small>${finBat(0,'chg')}`;
 else if(near)body=`<div class="fsbig">الراتب القادم ${finDaysAr(dl)}</div><small class="muted">${esc(finDM(ns))} · المتوقَّع ${finFmt(sl.net)}</small>${finBat(pct)}<div class="kv"><span>بقي من راتب ${esc(finMoN(k))}</span><b class="${S0.v<0?'neg':''}">${finFmt(S0.v)}</b></div><div class="kv"><span>يكفي في اليوم حتى الراتب</span><b>${S0.v>0?finFmt(S0.day):'—'}</b></div>`;
 else body=`<div class="fsbig ${S0.v<0?'neg':''}">${finFmt(S0.v)}</div><small class="muted">المتاح من ${finFmt(S0.inc)} بعد المصروف والمستحق · الراتب القادم ${finDaysAr(dl)}</small>${finBat(pct)}${tiles}`;
 return `<div class="card fsal">${head}${body}${early?`<button class="btn fsalgo" data-act="fsal_early">🔋 نزل الراتب الآن</button><small class="muted fsaln">${got?'إن نزل قبل موعده، اضغط فتبدأ دورته من اليوم':'سجّله حين ينزل، فتبدأ حسبة الدورة منه'}</small>`:''}<button type="button" class="lnk fsale" data-act="fsal_set">✏️ مبلغ الراتب ويوم نزوله</button></div>`}
function finSalTarget(){const now=Date.now(),k=finMoKey(now);return finSalGot(k)?finMoShift(k,1):k}
function sheetFinSalEarly(){const F=finSet(),sl=F.sal||{},km=finSalTarget(),PA=finPayAccs(),sch=finCycStart(km)>Date.now();
 openSheet(`<div class="hd"><h2>🔋 نزل راتب ${esc(finMoN(km))}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="spnote" style="margin-bottom:10px">${sch?'موعده المعتاد '+esc(finDM(finCycStart(km)))+'، وستبدأ دورته من الآن.':'تبدأ دورته من '+esc(finDM(finCycStart(km)))+'.'} عدّل المبلغ إن اختلف.</div>
 <input id="fse_v" class="f" inputmode="decimal" dir="ltr" value="${+sl.net||''}" style="text-align:center;font-size:24px;font-weight:700">
 ${PA.length?`<label class="l">في حساب</label><select id="fse_a" class="f">${PA.map(a=>`<option value="${a.id}" ${a.id===sl.acc?'selected':''}>${finAccShort(a)}</option>`).join('')}</select>`:''}
 <button class="btn s w" style="width:100%;margin-top:12px" data-act="fsal_early_ok" data-k="${km}">✓ سجّل نزول الراتب</button></div>`)}
function sheetFinSalSet(){const F=finSet(),sl=F.sal||{},PA=finPayAccs();
 openSheet(`<div class="hd"><h2>💼 الراتب</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">صافي الراتب الشهري</label><input id="fss_v" class="f" inputmode="decimal" dir="ltr" value="${+sl.net||''}">
 <label class="l">يوم نزوله من كل شهر</label><input id="fss_d" class="f" type="number" min="1" max="31" inputmode="numeric" value="${+sl.day||28}">
 ${PA.length?`<label class="l">الحساب الذي ينزل فيه</label><select id="fss_a" class="f">${PA.map(a=>`<option value="${a.id}" ${a.id===sl.acc?'selected':''}>${finAccShort(a)}</option>`).join('')}</select>`:''}
 <label class="gsck"><input type="checkbox" id="fss_c" ${sl.cyc!==false?'checked':''}> شهر الميزانية من الراتب إلى الراتب</label><small class="muted">إن ألغيته عادت الحسبة إلى الشهر الميلادي.</small>
 <button class="btn w" data-act="fsal_save">✓ احفظ</button>`)}
Object.assign(A,{
 fsal_set:()=>sheetFinSalSet(),
 fsal_early:()=>sheetFinSalEarly(),
 fsal_save:async()=>{const F=finSet(),v=parseFloat(finDigits(($('#fss_v')||{}).value||'').replace(/,/g,''))||0,d=Math.max(1,Math.min(31,parseInt(finDigits(($('#fss_d')||{}).value||''))||28));if(!(v>0)){toast('اكتب مبلغ الراتب');return}
  F.sal=Object.assign({},F.sal||{},{net:v,day:d,cyc:!!($('#fss_c')||{}).checked});const a=($('#fss_a')||{}).value;if(a)F.sal.acc=a;await prefsSave();closeSheet();FIN.mo=finMoKey(Date.now());render();toast('✓ حُفظ الراتب')},
 fsal_early_ok:async d=>{const F=finSet(),sl=F.sal=F.sal||{},km=d.k,v=parseFloat(finDigits(($('#fse_v')||{}).value||'').replace(/,/g,''))||0;if(!(v>0)){toast('اكتب المبلغ');return}const acc=($('#fse_a')||{}).value||sl.acc||'';
  const now=Date.now(),sch=finCycStart(km);sl.got=sl.got||{};if(now<sch)sl.got[km]=now;
  {const ks=Object.keys(sl.got).sort();while(ks.length>24)delete sl.got[ks.shift()]}
  const tx={id:finUid(),ts:now,amount:v,cur:F.cur,kind:'in',cat:'راتب',ent:'me',note:'راتب '+finMoN(km),src:'sal',meta:acc?{acc}:{},created:now};if(!(await finPut('fin_tx',tx))){delete sl.got[km];return}FIN.tx.unshift(tx);
  sl.ok=km;if(!(+sl.net>0))sl.net=v;await prefsSave();closeSheet();FIN.mo=finMoKey(Date.now());render();toast('🔋 سُجّل الراتب وبدأت دورة '+finMoN(km)+'، مبارك عليك')}});
