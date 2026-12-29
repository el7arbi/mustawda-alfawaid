/* ——— سؤال لكل التزام (طلب يحيى 29 ديسمبر 2026) ———
   «هل قمت بسداد كذا؟» وجوابه «✓ نعم» أو «⏰ ذكّرني غداً»: للأقساط (ولو كانت تُستقطع وحدها)، وأقساط الجامعة وشيكاتها، وفواتير الخدمات.
   ولا يُسجَّل قسط من نفسه؛ إما أن يؤكده، أو يظهر خصمه من البنك. والاشتراكات الصغيرة وحدها تمضي بلا سؤال. */
const obAsked=o=>o.kind!=='sub'||!finObAuto(o);
{const _a=obAsk;obAsk=function(o){if(o.kind==='xfer')return _a(o);const t=String(o.title||'').replace(/\s*\([^)]*\)\s*$/,'');return (o.kind==='chq'?'هل صُرف «':'هل قمت بسداد «')+t+'»؟'}}
/* نهاية يوم الراتب المعتاد في هذه الدورة إن سُجّل الراتب قبله: التزامات يوم الراتب تبدأ مع نزوله */
function finEarlyEnd(){try{const sl=(PREFS.fin||{}).sal,k=finMoKey(Date.now()),g=sl&&(sl.got||{})[k];if(!g||!finCycOn())return 0;const [y,m]=k.split('-').map(Number),d=new Date(y,m-1,Math.min(+sl.day||28,new Date(y,m,0).getDate()),23,59,59).getTime();return g<d-DAY&&Date.now()>=g?d:0}catch(e){return 0}}
function finAskL(snz){const end=new Date().setHours(23,59,59,999),z=snz===false?{}:finSnz(),td=new Date().toDateString(),ee=finEarlyEnd();let b=0;try{b=+finCycEnd()}catch(e){}
 const L=finScope(FIN.ob).filter(o=>finDated(o)&&obAsked(o)&&(o.due<=end||(ee&&o.due<=ee&&!obCov(o))||(o.kind==='xfer'&&obCovers(o).length&&o.due<=b&&o.due-Date.now()<=8*DAY&&!obCov(o))));
 /* ما يغطيه تحويل لم يُؤكَّد بعد يُسأل عنه بسؤال التحويل وحده */
 const cv=new Set(L.filter(o=>o.kind==='xfer').flatMap(o=>obCovers(o).map(c=>c.id)));
 return L.filter(o=>!cv.has(o.id)&&z[o.id]!==td).sort((x,y)=>(y.kind==='xfer')-(x.kind==='xfer')||x.due-y.due)}
finDueNow=function(){return finAskL()};
const obVarOpen=o=>o.meta&&o.meta.var;
{const _y=A.fn_due_yes;A.fn_due_yes=async function(d){const o=FIN.ob.find(x=>x.id===d.id);if(o&&obVarOpen(o)){FIN.dueBack=Date.now();sheetFinVar(o.id);return}return _y.apply(this,arguments)}}
{const _k=A.fv_ok;A.fv_ok=async function(){const back=FIN.dueBack&&Date.now()-FIN.dueBack<3e5;const n0=FIN.tx.length,r=await _k.apply(this,arguments);if(back&&FIN.tx.length>n0){FIN.dueBack=0;if(finDueNow().length)setTimeout(sheetFinDue,420)}return r}}
A.fn_due_all=async()=>{let n=0;for(const o of finDueNow().filter(o=>!obVarOpen(o))){if(await A.fn_ob_paid({id:o.id,q:1}))n++}if(n)toast('✓ سُجّل سداد '+n);if(finDueNow().length)sheetFinDue();else closeSheet()};
/* الإشعارات: السؤال نفسه يوم الموعد، ثم كل صباح حتى تجيب */
{const _p=pushFin;pushFin=function(out,C,now){const n0=out.length;_p(out,C,now);const det=!!C.det,cv=new Set(FIN.ob.filter(o=>o.kind==='xfer'&&finDated(o)).flatMap(o=>obCovers(o).map(c=>c.id)));
 for(let i=out.length-1;i>=n0;i--){const m=/^c:ob(0?):([^:]+):/.exec(out[i].k||'');if(!m)continue;const o=FIN.ob.find(z=>String(z.id)===m[2]);if(!o)continue;if(cv.has(o.id)){out.splice(i,1);continue}
  if(m[1]&&det){out[i].t='💳 '+obAsk(o);out[i].b=(+o.amount>0?finFmt(o.amount,o.cur)+' · ':'')+(o.kind==='xfer'&&obCovers(o).length?'بتأكيدك يُسجَّل معه سداد '+obCovers(o).length+' من أقساطك':'افتح وأجب: نعم، أو ذكّرني غداً')}}
 /* التزامات يوم واحد: إشعار واحد إن زادت على اثنين */
 {const G={};for(let i=n0;i<out.length;i++)if(/^c:ob0:/.test(out[i].k))(G[out[i].at]=G[out[i].at]||[]).push(out[i]);Object.values(G).filter(g=>g.length>2).forEach(g=>{const T=g.map(x=>{const o=FIN.ob.find(z=>x.k.includes(':'+z.id+':'));return String(o&&o.title||'').replace(/\s*\([^)]*\)\s*$/,'')});g.forEach(x=>out.splice(out.indexOf(x),1));out.push({k:'c:ob0:day:'+g[0].at,cat:'fin',at:g[0].at,exp:g[0].exp,t:det?'💳 '+g.length+' التزامات تنتظر جوابك اليوم':'💰 لديك '+g.length+' التزامات مستحقة اليوم',b:det?T.slice(0,4).join('، ')+(T.length>4?'…':''):'افتح الإدارة المالية وأجب عنها',u:'/?go=fin'})})}
 try{const f=FIN.ent;FIN.ent='';const L=finAskL(false);FIN.ent=f;if(!L.length)return;for(let i=1;i<=5;i++){const at=pushAt(now+i*DAY,9);out.push({k:'c:obq:'+ymd(at),cat:'fin',at,exp:pushAt(at,23,59),t:det?(L.length===1?'💳 '+obAsk(L[0]):'💳 '+(L.length===2?'التزامان ينتظران':L.length+' التزامات تنتظر')+' جوابك'):'💰 لديك التزام ينتظر جوابك',b:det?(L.length===1?(+L[0].amount>0?finFmt(L[0].amount,L[0].cur)+' · ':'')+'نعم، أو ذكّرني غداً':L.slice(0,4).map(o=>String(o.title||'').replace(/\s*\([^)]*\)\s*$/,'')).join('، ')):'افتح الإدارة المالية للتفاصيل',u:'/?go=fin'})}}catch(e){}}}
