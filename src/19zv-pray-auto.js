/* ——— الصلوات الخمس تُسجَّل مع دخول وقتها (طلب يحيى، 28 ديسمبر 2026: «فالحمد لله أنا لا أترك فرضاً») ———
   كل صلاة دخل وقتها تُسجَّل وحدها، واليوم الذي لم يُفتح فيه التطبيق يُستدرك إلى 30 يوماً، من يوم التفعيل لا قبله.
   من ألغى تسجيل صلاة بلمسها بقيت ملغاة (prx=1). ويُطفأ من ترس بطاقة الصلاة فتعود الطريقة السابقة. */
const prRecOn=()=>grSt().cfg.prRec!==0;
function prRecSync(L){const x=grSt().sp.find(y=>y.id==='fard');if(!x||!x.on)return;const n=Object.keys(L.pr||{}).filter(k=>L.pr[k]).length;if(n)L.s.fard=n;else delete L.s.fard}
/* يعيد عدد ما تغيّر */
function prRec(now){if(!prRecOn()||(typeof cloud!=='undefined'&&cloud&&user&&!PULLED))return 0;now=now||Date.now();const C=grSt().cfg,td=grD(now),Lc=prLoc(),mk=prMethodKey(Lc);let ch=0;if(!C.prFrom){C.prFrom=td;ch++}
 for(let i=30;i>=0;i--){const t=i?now-i*DAY:now,d=grD(t);if(d<C.prFrom||d>td)continue;const T=prTimes(t,Lc.lat,Lc.lng,mk);let L=null,c=0;
  PR_NAMES.forEach(([k])=>{if(k==='sunrise')return;const R=grLogR(d),x=(grSt().log[d]||{}).prx||{},on=!!(R.pr||{})[k];if(x[k]){if(on){L=grLog(d);delete L.pr[k];c++}return}if(!on&&T[k]<=now){L=grLog(d);L.pr=L.pr||{};L.pr[k]=1;c++}});
  if(c){L=grLog(d);L.pa=1;prRecSync(L);ch+=c}}
 if(ch)prefsSave();return ch}
/* اليوم الذي ليس فيه إلا التسجيل التلقائي «لا بيانات»، فلا تنخفض به نسبة الأيام التي لم يُفتح فيها التطبيق */
{const _e=grLogEmpty;grLogEmpty=function(L){if(L&&L.pa&&!Object.keys(L.h||{}).length&&!L.m&&!Object.keys(L.s||{}).some(k=>k!=='fard'))return true;return _e.apply(this,arguments)}}
{const _p=A.pr_log;A.pr_log=function(d){const L=grLog(grD()),had=!!((L.pr||{})[d.k]);L.prx=L.prx||{};L.prx[d.k]=had?1:0;const r=_p.apply(this,arguments);if(had&&prRecOn())toast('أُلغي تسجيلها اليوم. المسها ثانية لتعود');return r}}
{const _c=prayerCard;prayerCard=function(){const h=_c.apply(this,arguments);return prRecOn()?h.replace('انقر الصلاة بعد أدائها لتُسجَّل في محاسبة اليوم','تُسجَّل كل صلاة وحدها عند دخول وقتها، والمسها لإلغاء تسجيلها'):h}}
{const _s=sheetPrCfg;sheetPrCfg=function(){const r=_s.apply(this,arguments),p=document.querySelector('#sheet .spnote');if(p)p.insertAdjacentHTML('beforebegin',`<div class="card prrc"><div><b>✓ سجّل الصلوات تلقائياً</b><small class="muted">كل صلاة تُسجَّل عند دخول وقتها، وتلغيها بلمسة متى شئت</small></div><button type="button" class="prsw ${prRecOn()?'on':''}" data-act="pr_rec" role="switch" aria-checked="${prRecOn()}" aria-label="سجّل الصلوات تلقائياً"><i></i></button></div>`);return r}}
Object.assign(A,{pr_rec:()=>{const C=grSt().cfg,on=!prRecOn();C.prRec=on?1:0;if(on)C.prFrom=grD();prefsSave();if(on)prRec();sheetPrCfg();render();toast(on?'تُسجَّل الصلوات عند دخول وقتها':'تُسجَّل الصلوات بلمسك')}});
/* عند الفتح والعودة إلى التطبيق وكل دقيقة. والرسم قبل العرض حتى تظهر الصلاة مسجّلة فوراً */
{const _r=render;render=function(){try{prRec()}catch(e){}return _r.apply(this,arguments)}}
setInterval(()=>{try{if(document.visibilityState==='visible'&&prRec()&&!document.querySelector('#sheet.on')&&['home','spr','grow'].includes(S.tab))render()}catch(e){}},60e3);
