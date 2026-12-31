/* ——— 3.25: «أنهيت الدرس» (طلب يحيى 31 ديسمبر 2026) ———
   بطاقة بعد النتيجة وقبل المصادر: تحفظ ما كُتب، وتحتسب الدرس ومهمته المرتبطة، وتغلق الصفحة، ثم تسأل عن الدرس التالي لليوم نفسه في المجال الذي بعده.
   lp.fin وقت الإنهاء. وما لم يُتقن يُنهى يومه ويعود في موعده، وتبقى مهمته مفتوحة حتى يُتقن. */
const acdTks=i=>tkAll().filter(t=>tkSame((t.task||{}).src,'acd',i.id));
/* دروس اليوم نفسه بترتيبها، ثم ما بقي من دروس اليوم الحاضر إن كان الدرس من يوم آخر */
function acdNext(i){const L=acdAll().filter(x=>x.lp.d===i.lp.d),n=L.indexOf(i),R=L.slice(n+1).concat(L.slice(0,n)),d=acdDay(),T=i.lp.d===d?[]:acdAll().filter(x=>x.lp.d===d);return R.concat(T).find(x=>!acdDn(x))||null}
const acdDayN=d=>acdLbl(d,{day:undefined,month:undefined});
ACD_P.end=i=>{const t=acdLast(i);if(!t||acdBack(i)||(i.lp.cur&&i.lp.cur.qz))return '<div id="acd_end"></div>';const dn=i.lp.fin>=t.dt,n=dn&&(acdNext(i)||acdAll().find(x=>x.lp.d>i.lp.d&&!acdDn(x)));
 return `<div class="card acdfin" id="acd_end" data-fldx="1">${dn?`<b>✓ أنهيت هذا الدرس</b><small>${acdLbl(ymd(i.lp.fin))}</small>${n?`<button type="button" class="btn w" data-act="acd_open" data-id="${n.id}">الدرس التالي: ${esc(acdFd(n))}</button>`:''}`:`<button type="button" class="btn w" data-act="acd_fin" data-id="${i.id}">✓ أنهيت الدرس</button><small>تُحفظ ملاحظاتك وتُغلق الصفحة</small>`}</div>`};
{const f=A.acd_nx;A.acd_nx=function(d){const r=f.apply(this,arguments);acdPaint(d.id,'end');return r}}
{const f=A.acd_qs;A.acd_qs=function(d){const r=f.apply(this,arguments);acdPaint(d.id,'end');return r}}
function acdFinSheet(i,k){const t=acdLast(i),ok=acdState(i)==='ok',L=acdAll().filter(x=>x.lp.d===i.lp.d),m=L.filter(acdDn).length,n=acdNext(i),f=!n&&(acdAll().find(x=>x.lp.d>i.lp.d&&!acdDn(x))||acdAll().find(x=>!acdDn(x)&&!acdBack(x)&&['new','run'].includes(acdState(x))));
 openSheet(`<div class="hd"><h2>✅ أنهيت الدرس</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <div class="card acdfs"><b class="acdtt">${esc(i.title)}</b><p class="acdp"><bdi>${t.n}</bdi> من <bdi>${t.of}</bdi> · ${ok?'أتقنته':'يعود إليك '+(i.lp.due===acdPlus(acdDay(),1)?'غداً':acdLbl(i.lp.due))+' بما فاتك'}</p>${k?`<p class="acdp">✓ احتُسبت مهمته منجزة في «المهام»</p>`:''}${L.length>1?`<p class="acdp">أنهيت ${m} من ${L.length} من دروس ${acdDayN(i.lp.d)}</p>`:''}</div>
 ${n?`<div class="card acdfs"><small>${n.lp.d===i.lp.d?'الدرس التالي لهذا اليوم':'بقي من دروس اليوم'}</small><div class="acdt"><span class="acde">${n.lp.e||'📘'}</span><div>${acdSp(n)}<b class="acdtt">${esc(n.title)}</b></div></div><p class="acdp">هل تنتقل إليه الآن؟</p><button type="button" class="btn w" data-act="acd_open" data-id="${n.id}">نعم، ابدأ الدرس التالي</button><button type="button" class="btn g w" data-act="close">ليس الآن</button></div>`
 :`<div class="card acdfs"><b>اكتملت دروس ${acdDayN(i.lp.d)} ✓</b>${f?`<p class="acdp">التالي ${acdLbl(f.lp.d)}: ${esc(acdNm(f))}<br><b>${esc(f.title)}</b></p><button type="button" class="btn w" data-act="acd_open" data-id="${f.id}">ابدأه الآن</button><button type="button" class="btn g w" data-act="close">ليس الآن</button>`:'<button type="button" class="btn w" data-act="close">تم</button>'}</div>`}`)}
A.acd_fin=d=>{const i=acdGet(d.id),t=i&&acdLast(i);if(!t)return;const L=i.lp,x=String(L.ntd||'').trim();
 if(x){const N=L.nts=L.nts||[],o=N.find(y=>y.t===t.dt);if(o)o.x=x;else N.push({t:t.dt,x})}delete L.ntd;L.fin=Date.now();
 let k=0;if(acdState(i)==='ok')acdTks(i).forEach(q=>{if(q.task.st!=='done'){q.task.st='done';q.task.doneAt=Date.now();k++}});
 S.acdNe=0;acdSave(1);S.acd='';S.lnSec='';render();window.scrollTo(0,0);try{lhSync()}catch(e){}acdFinSheet(i,k)};
/* إنهاء درس اليوم يسجّل عادة التعلّم كما تسجّلها الحلقة المكتملة */
{const f=lhSync;lhSync=function(){const r=f.apply(this,arguments);try{if(PREFS.grow&&acdAll().some(i=>i.lp.fin>=sod())){const G=grLog(grD()),h=lhHab('lp');if(h&&grHabOn(Date.now()).some(y=>y.id===h.id)&&G.h[h.id]!==1&&G.h[h.id]!==-1){G.h[h.id]=1;grSave()}}}catch(e){}return r}}
try{HLP.acd.v=3;HLP.acd.steps.push(['أنهيت الدرس','زر بعد النتيجة مباشرة. يحفظ ما كتبته ويغلق الدرس ويحتسب مهمته منجزة إن كانت له مهمة، ثم يسألك عن الدرس التالي لليوم نفسه.'])}catch(e){}
