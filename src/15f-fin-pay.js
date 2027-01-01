/* 2.60: الراتب ودفعاته (طلب يحيى في 25 ديسمبر 2026).
   - لكل التزام طريقة دفع: «🏦 يُستقطع تلقائياً» (الأقساط والاشتراكات والشيكات افتراضياً) أو «✋ أدفعه بنفسي».
   - التلقائي لا يُسأل عنه «هل سدّدت؟» ولا يُذكَّر به. يمضي موعده وحده، ويُطابَق مع خصم البنك إن ظهر.
   - عند نزول الراتب (بالزر، أو يوم موعده إن لم يُضغط) تبدأ «دفعات هذا الراتب» لما يدفعه بنفسه، مع تذكير حتى يُنهيها.
   - إن جاء موعد الراتب ولم يُسجَّل، تبدأ الدورة وحدها بالمبلغ المتوقَّع مؤقتاً، ويصله إشعار لتأكيده.
   - الدخل الإضافي (مكافأة، عمل إضافي، ورث، هدية، وأخرى يُكتب مصدرها) خارج حسبة الدورة دائماً. */
const FIN_AUTOK=['loan','sub','chq'];
const FIN_EXTRA=['مكافأة','عمل إضافي','ورث','هدية','دخل إضافي'];
FIN_IN.splice(1,0,['مكافأة','🎁','مكافأة حافز بونص'],['عمل إضافي','🛠','عمل إضافي محاضرة استشارة تدريب دورة'],['ورث','📜','ورث ميراث تركة'],['هدية','🎀','هدية عيدية']);
function finObAuto(o){const m=o&&o.meta;return m&&m.pay?m.pay==='auto':FIN_AUTOK.includes(o&&o.kind)}
const finIsSal=x=>x.kind==='in'&&(x.src==='sal'||/راتب/.test(x.cat||''));
function finSalVirt(){const sl=(PREFS.fin||{}).sal;return !!(finCycOn()&&sl&&sl.net>0&&!finSalGot(finMoKey(Date.now())))}

/* «هل سدّدت؟» لما يدفعه بنفسه فقط */
{const _d=finDueNow;finDueNow=function(){return _d().filter(o=>!finObAuto(o))}}

/* متاح الدورة: الراتب (أو المتوقَّع منه حتى يُؤكَّد) وبقية الدخل العادي، بلا الدخل الإضافي */
finSafeV=function(){const now=new Date(),end=finCycEnd(),left=Math.max(1,Math.ceil((end-now)/864e5)),k=finMoKey(Date.now()),{M,out}=finMoStats(k);
 let inc=0,ex=0;M.filter(x=>x.kind==='in').forEach(x=>{if(FIN_EXTRA.includes(x.cat)||x.src==='xin')ex+=x.amount;else inc+=x.amount});
 const virt=finSalVirt()&&(!FIN.ent||FIN.ent==='me');if(virt)inc+=+finSet().sal.net;
 const due=finScope(FIN.ob).filter(o=>finDated(o)&&o.kind!=='xfer'&&o.due<=end).reduce((a,o)=>a+o.amount,0);return {v:inc-out-due,day:(inc-out-due)/left,inc,out,due,left,ex,virt}};

/* دفعات هذا الراتب */
function finPayL(){const k=finMoKey(Date.now()),a=finCycStart(k),b=finCycStart(finMoShift(k,1));
 const L=FIN.ob.filter(o=>finDated(o)&&o.due<b).sort((x,y)=>x.due-y.due),me=L.filter(o=>!finObAuto(o)),au=L.filter(finObAuto);
 const done=FIN.tx.filter(x=>x.kind==='out'&&x.src==='ob'&&x.meta&&x.meta.ob&&!x.meta.autob&&x.ts>=a&&x.ts<b).filter(x=>{const o=FIN.ob.find(z=>z.id===x.meta.ob);return !o||!finObAuto(o)});
 return {k,a,b,me,au,done}}
function sheetFinPay(){const P=finPayL(),F=finSet(),C=F.cur,amt=o=>obAed(o),left=P.me.filter(o=>o.kind!=='xfer').reduce((s,o)=>s+amt(o),0),n=P.me.length+P.done.length,pc=n?Math.round(P.done.length*100/n):100;
 const ent=id=>(F.ents.find(e=>e.id===id)||{e:'📌'}).e,t0=new Date().setHours(0,0,0,0);
 const row=o=>{const d=Math.floor((t0-new Date(o.due).setHours(0,0,0,0))/DAY);return `<div class="fpr"><span class="fpri">${ent(o.ent)}</span><span class="fprt" data-act="fn_ob_ed" data-id="${o.id}"><b>${esc(o.title)}</b><small class="${d>0?'neg':''}">${finFmt(o.amount,o.cur)} · ${d>0?'متأخرة '+(d===1?'يوماً':d+' أيام'):d===0?'اليوم':esc(finDay(o.due))}</small></span><button type="button" class="btn s fpok" data-act="fpay_ok" data-id="${o.id}">${o.kind==='xfer'?'↔️ حوّلت':o.meta&&o.meta.var?'🧾 ادفع':'✓ دفعت'}</button></div>`};
 openSheet(`<div class="hd"><h2>✋ دفعات راتب ${esc(finMoN(P.k))}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote" style="margin-bottom:10px">ما تدفعه بنفسك من هذا الراتب. «✓ دفعت» يسجّله مصروفاً وينقل موعده إلى الدورة القادمة، ويذكّرك التطبيق بما بقي.</div>
 ${n?`<div class="fpp"><div><b>دفعت ${P.done.length} من ${n}</b><span>${left?'بقي '+finFmt(left):'أنهيتها كلها 🎉'}</span></div><i><em style="width:${pc}%"></em></i></div>`:''}
 ${P.me.length?`<div class="card fpl">${P.me.map(row).join('')}</div>`:`<div class="emp"><div class="emi">✅</div><b>${n?'لا دفعات باقية من هذا الراتب':'لا دفعات تدفعها بنفسك في هذه الدورة'}</b></div>`}
 ${P.done.length?`<details class="srcd fpdn"><summary>✓ دفعتها (${P.done.length})</summary>${P.done.map(x=>`<div class="kv"><span>${ent(x.ent)} ${esc(x.note||x.cat)}</span><b>${finFmt(x.amount,x.cur)}</b></div>`).join('')}</details>`:''}
 ${P.au.length?`<div class="sec"><span>🏦 تُستقطع وحدها في هذه الدورة</span></div><div class="card fpau">${P.au.map(o=>`<div class="kv" data-act="fn_ob_ed" data-id="${o.id}"><span>${ent(o.ent)} ${esc(o.title)} <small class="muted">${esc(finDay(o.due))}</small></span><b>${finFmt(o.amount,o.cur)}</b></div>`).join('')}<small class="muted">تُطابَق مع خصم البنك حين يظهر، وإلا سألك التطبيق عنها يوم موعدها.</small></div>`:''}
 <button class="btn g w" style="margin-top:12px" data-act="fn_ob_new">＋ دفعة أو التزام آخر</button>`)}

/* الالتزام التلقائي: يمضي موعده وحده، ويُربط بخصم البنك إن وُجد، وتُحذف الحركة المؤقتة إن ظهر الخصم الحقيقي بعدها */
async function finAutoRun(){if(FIN.autoRun)return;FIN.autoRun=1;const t0=new Date().setHours(0,0,0,0),now=Date.now();let ch=0;
 const near=(y,v,t,w,o)=>y.kind==='out'&&sbmOk(y,o,v)&&y.src!=='ob'&&!(y.meta&&y.meta.ob)&&Math.abs(finTxA(y)-v)<=Math.max(1,v*.01)&&Math.abs(y.ts-t)<=w;
 try{for(const t of FIN.tx.filter(x=>x.meta&&x.meta.autob&&now-x.ts<25*DAY)){const m=FIN.tx.find(y=>near(y,t.amount,t.ts,(t.meta.via?12:7)*DAY,FIN.ob.find(o=>o.id===t.meta.ob)));if(!m)continue;
   if(await finDel('fin_tx',t.id)){FIN.tx=FIN.tx.filter(x=>x!==t);m.meta={...(m.meta||{}),ob:t.meta.ob};await finPut('fin_tx',m);ch++}}
  for(const o of FIN.ob.filter(o=>finDated(o)&&finObAuto(o)&&o.due<t0)){let g=0;
   while(o.active&&o.due<t0&&g++<12){const m=FIN.tx.find(y=>near(y,finAed(o.amount,o.cur),o.due,5*DAY,o));
    if(!m&&obAsked(o))break;
    if(m){m.meta={...(m.meta||{}),ob:o.id};await finPut('fin_tx',m)}
    else if(now-o.due<40*DAY){const tx={id:finUid(),ts:o.due,amount:o.amount,cur:o.cur,kind:'out',cat:o.cat,ent:o.ent,note:o.title,src:'ob',meta:{ob:o.id,autob:1,...(o.meta&&o.meta.acc?{acc:o.meta.acc}:{})},created:now};if(!(await finPut('fin_tx',tx)))break;FIN.tx.unshift(tx);if(o.kind==='loan'&&o.meta&&o.meta.bal)o.meta.bal=Math.max(0,o.meta.bal-o.amount)}
    const nx=finAdv(o),r={...o,due:nx||o.due,active:!!nx};if(!(await finPut('fin_ob',r)))break;Object.assign(o,r);ch++}}}catch(e){console.warn('finAutoRun',e)}
 if(ch&&S.tab==='fin')render()}
{const _l=finAfterLoad;finAfterLoad=function(){_l();finAutoRun()}}

/* نموذج الالتزام: طريقة الدفع */
{const _o=sheetFinOb;sheetFinOb=function(id,pre){_o(id,pre);const r=$('#ob_r');if(!r)return;const o=id?FIN.ob.find(t=>t.id===id):null,set=!!(o&&o.meta&&o.meta.pay);
 const v=o?(finObAuto(o)?'auto':'me'):'me';
 r.insertAdjacentHTML('afterend',`<div class="sec"><span>طريقة الدفع</span></div><div class="chips obpay">${[['auto','🏦 يُستقطع تلقائياً'],['me','✋ أدفعه بنفسي']].map(([k,n])=>`<button type="button" class="chip ${v===k?'on':''}" data-act="chs" data-t="ob_p" data-v="${k}">${n}</button>`).join('')}</div><input type="hidden" id="ob_p" value="${set?v:''}" data-def="${v}"><small class="muted obpn">التلقائي يُؤكَّد بنفسه إن ظهر خصمه من البنك، وإلا سألك التطبيق عنه يوم موعده.</small>`);
 const k=$('#ob_k');if(k&&!set)k.addEventListener('change',()=>{const p=$('#ob_p');if(!p||p.dataset.t)return;const d=FIN_AUTOK.includes(k.value)?'auto':'me';document.querySelectorAll('.obpay .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===d));p.dataset.def=d});
 document.querySelectorAll('.obpay .chip').forEach(b=>b.addEventListener('click',()=>{const p=$('#ob_p');if(p)p.dataset.t='1'}))}}
{const _s=A.ob_save;A.ob_save=async d=>{const p=$('#ob_p');if(p&&!p.value)p.value=p.dataset.def||'';return _s(d)}}

/* نافذة نزول الراتب: رابط تعديل الراتب، ثم فتح الدفعات بعد التسجيل */
{const _e=sheetFinSalEarly;sheetFinSalEarly=function(){_e();const b=document.querySelector('#sheet [data-act=fsal_early_ok]');if(b)b.insertAdjacentHTML('afterend',`<button type="button" class="lnk fsedit" data-act="fsal_set">✏️ غيّر مبلغ الراتب المعتاد أو يوم نزوله</button>`)}}
{const _k=A.fsal_early_ok;A.fsal_early_ok=async d=>{await _k(d);if(finSalGot(finMoKey(Date.now()))&&finPayL().me.length)setTimeout(sheetFinPay,380)}}
/* إعداد المالية: باب الراتب */
{const _f=sheetFinSet;sheetFinSet=function(){_f();const b=document.querySelector('#sheet [data-act=fn_mem]');if(b)b.insertAdjacentHTML('beforebegin',`<button class="btn g w" style="margin-top:10px" data-act="fsal_set">💼 الراتب ويوم نزوله</button>`)}}

/* الدخل الإضافي: بلا «راتب»، وخارج الحسبة */
function sheetFinXin(){sheetFinAdd('مكافأة','in');if(FIN.add)FIN.add.src='xin';const c=document.querySelector('#sheet .fqin');if(!c)return;c.querySelectorAll('[data-c="راتب"]').forEach(b=>b.remove());
 const o=c.querySelector('[data-c="أخرى"]');if(o)o.textContent='✍️ أخرى';c.insertAdjacentHTML('afterend','<small class="muted fxinn">💰 الدخل الإضافي يُسجَّل في حساباتك ولا يدخل في حسبة دورة الراتب.</small>');
 c.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const oth=b.dataset.c==='أخرى',n=$('#fa_n'),k=n&&n.parentNode.querySelector('.fqk');if(!n)return;if(k)k.textContent=oth?'المصدر':'ملاحظة';n.placeholder=oth?'اكتب مورد الدخل: بيع، إيجار، تعويض…':'اختياري';n.parentNode.classList.toggle('fxreq',oth);if(oth)setTimeout(()=>n.focus(),50)})}
{const _s=A.fa_save;A.fa_save=async()=>{const ad=FIN.add;if(ad&&ad.src==='xin'&&ad.cat==='أخرى'&&!(($('#fa_n')||{}).value||'').trim()){toast('اكتب مصدر هذا الدخل');const n=$('#fa_n');n&&n.focus();return}return _s()}}

/* الإشعارات: لا تذكير بالتلقائي (عدا تنبيه رصيد الشيك)، وتأكيد الراتب، وتذكير الدفعات من نزول الراتب حتى تُنهى */
{const _p=pushFin;pushFin=function(out,C,now){const n0=out.length;_p(out,C,now);
 for(let i=out.length-1;i>=n0;i--){const m=/^c:ob0?:([^:]+):/.exec(out[i].k||'');if(!m)continue;const o=FIN.ob.find(z=>String(z.id)===m[1]);if(o&&!obAsked(o))out.splice(i,1)}
 try{const sl=finSet().sal,det=!!C.det;if(!(sl&&sl.net>0&&finCycOn()))return;const k=finMoKey(now),a=finCycStart(k),P=finPayL(),got=finSalGot(k);
  if(!got){const at=pushAt(a,9);if(now-at<3*DAY)out.push({k:'c:salask:'+k,cat:'fin',at:Math.max(at,now),exp:a+4*DAY,t:'🔋 هل نزل راتب '+finMoN(k)+'؟',b:'بدأت الدورة بالمبلغ المتوقَّع. أكّده أو عدّله بنقرة',u:'/?go=fin'})}
  if(!P.me.length)return;const st=got?((FIN.tx.find(x=>finIsSal(x)&&(x.ent||'me')==='me'&&x.ts>=a&&x.ts<P.b)||{}).ts||a):pushAt(a,9),left=P.me.reduce((s,o)=>s+obAed(o),0);
  for(let i=0;i<6;i++){const at=i?pushAt(st+i*2*DAY,20):st+3*60e3;if(at>=P.b||at<now-3600e3)continue;
   out.push({k:'c:salpay:'+k+':'+i,cat:'fin',at:Math.max(at,now),exp:P.b,t:i?'✋ بقيت دفعات من راتب '+finMoN(k):'✋ نزل الراتب: دفعاتك هذا الشهر',b:det?finNDf(P.me.length)+' تدفعها بنفسك بمبلغ '+finFmt(left):'لديك دفعات تدفعها بنفسك من هذا الراتب',u:'/?go=fin'})}}catch(e){}}}

Object.assign(A,{
 fpay_open:()=>sheetFinPay(),
 fpay_ok:async d=>{const b=document.querySelector(`[data-act=fpay_ok][data-id="${d.id}"]`);if(b){b.disabled=true;b.textContent='…'}const r=await A.fn_ob_paid({id:d.id,q:1});if(r){toast('✓ سُجّل الدفع');sheetFinPay()}else if(b){b.disabled=false;b.textContent='✓ دفعت'}},
 fxin_open:()=>sheetFinXin()});

/* 2.62: «نزل الراتب» قبل موعده بأسبوع أو أقل يُعدّ راتب الشهر القادم ويبدأ دورته (خطأ ظهر عند يحيى في 25 ديسمبر:
   سُجّل راتب ديسمبر المبكر في دورة نوفمبر، فقُسم على 3 أيام ولم تُخصم أقساط 28 ديسمبر). وتصحيح لمرة واحدة لما سُجّل قبل الإصلاح، باختيار يحيى «أ». */
finSalTarget=function(){const now=Date.now(),k=finMoKey(now),nk=finMoShift(k,1);if(finSalGot(k))return nk;return finCycStart(nk)-now<=7*DAY?nk:k};
function finSalRepair(){const F=PREFS.fin||{},sl=F.sal;if(!sl||!(sl.net>0)||sl.rep262||!finCycOn())return false;sl.rep262=1;
 const k=finMoKey(Date.now()),nk=finMoShift(k,1),a=finCycStart(k),b=finCycStart(nk);sl.got=sl.got||{};if(sl.got[nk])return true;
 const L=FIN.tx.filter(x=>x.src==='sal'&&x.kind==='in'&&(x.ent||'me')==='me'&&x.ts>=a&&x.ts<b);if(L.length!==1)return true;const x=L[0];
 if(b-x.ts>7*DAY||x.ts-a<20*DAY)return true;sl.got[nk]=x.ts-1000;sl.ok=nk;x.note='راتب '+finMoN(nk);finPut('fin_tx',x);FIN.mo=finMoKey(Date.now());return true}
{const _l=finAfterLoad;finAfterLoad=function(){_l();try{if(finSalRepair()){prefsSave();if(S.tab==='fin')render()}}catch(e){}}}
