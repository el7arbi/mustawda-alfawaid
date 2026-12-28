/* عداد الأذكار (v2.46): إشارة صغيرة على بطاقة الذكر في «زاد اليوم»، ونقرة تفتح «وضع التسبيح».
   العدد من الحديث إن ذُكر فيه، وإلا يختار يحيى (حرّ، 33، 100). العدّ يُحفظ لليوم، وبلوغ العدد يُسجَّل في محاسبة اليوم. */
const TS_Z={1:'سبحان الله وبحمده، سبحان الله العظيم',5:'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير',6:'سبحان الله وبحمده',
 11:'سبحان الله وبحمده، عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته',14:'اللهم اهدني وسدّدني',15:'لا حول ولا قوة إلا بالله',16:'أستغفر الله وأتوب إليه',
 21:'باسمك ربي وضعت جنبي، وبك أرفعه، إن أمسكت نفسي فارحمها، وإن أرسلتها فاحفظها بما تحفظ به عبادك الصالحين',
 22:'اللهم أسلمت وجهي إليك، وفوضت أمري إليك، وألجأت ظهري إليك، رغبة ورهبة إليك، لا ملجأ ولا منجا منك إلا إليك، آمنت بكتابك الذي أنزلت، وبنبيك الذي أرسلت'};
/* العدد المنصوص في الحديث نفسه */
const TS_C={5:100,6:100,11:3};
function tsSt(){const W=wirdCfg();W.ts=W.ts||{};const T=W.ts;T.c=T.c||{};T.g=T.g||{};if(T.snd===undefined)T.snd=false;return T}
function tsIdx(it){return it&&it.ty==='a'?+String(it.id).slice(1):null}
function tsPhrase(it){if(it.set)return it.x;const i=tsIdx(it);if(TS_Z[i])return TS_Z[i];const m=String(it.x).match(/«([^»]+)»/);return (m?m[1]:it.x).replace(/^قل:\s*/,'')}
function tsGoal(it){if(it.set)return {n:it.c,fx:1};const i=tsIdx(it);if(TS_C[i])return {n:TS_C[i],fx:1};const g=tsSt().g[it.id];return {n:g===undefined?0:+g,fx:0}}
function tsDay(){const T=tsSt(),d=ymd(Date.now());T.c[d]=T.c[d]||{};const ks=Object.keys(T.c).sort();while(ks.length>60)delete T.c[ks.shift()];return T.c[d]}
function tsCount(it){return +(tsDay()[it.id]||0)}
function tsDone(it,c){const g=tsGoal(it).n;c=c==null?tsCount(it):c;return g?c>=g:c>=33}
function wirdTsRow(it){if(!it||it.ty!=='a')return '';const c=tsCount(it),g=tsGoal(it).n,p=g?Math.min(100,Math.round(c*100/g)):0;
 return `<button type="button" class="tsrow ${tsDone(it,c)&&c?'ok':''}" data-act="ts_open" data-k="${it.k}"${it.set?` data-i="${it.i}"`:''}><span class="tschip">📿 ${c}${g?' / '+g:''}</span><span class="tsgo">${tsDone(it,c)&&c?'أتممت، وافتح للزيادة':c?'أكمل التسبيح':'افتح للتسبيح'} ›</span>${g?`<span class="tsbar"><i style="width:${p}%"></i></span>`:''}</button>`}
let TS_CUR=null,TS_SV=0,TS_AC=null;
function tsRing(c,g){const R=88,L=2*Math.PI*R,f=g?Math.min(1,c/g):(c%33)/33;return `<svg class="tsring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="${R}" class="tsr0"/><circle cx="100" cy="100" r="${R}" class="tsr1" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L*(1-f)).toFixed(1)}" transform="rotate(-90 100 100)"/></svg>`}
function sheetTs(k){wirdLoad().then(()=>{if(!WIRD.d)return;S.wdAlt=S.wdAlt||{};const it=wirdItem(k,Date.now(),S.wdAlt[k]);if(!it||it.ty!=='a')return;if(it.set)wdSetIx(k,it.i);TS_CUR=it;
 const c=tsCount(it),G=tsGoal(it),T=tsSt();
 openSheet(`<div class="hd"><h2>📿 ${esc(it.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="tswrap"><p class="tsz">${esc(tsPhrase(it))}</p>
 <button type="button" class="tstap" id="ts_tap" aria-label="سبّح، العدد ${c}">${tsRing(c,G.n)}<span class="tsn"><b id="ts_n">${c}</b><small id="ts_g">${G.n?'من '+G.n:'عدّ حرّ'}</small></span></button>
 <p class="tshint" id="ts_live" aria-live="polite" aria-atomic="true">${tsDone(it,c)&&c?'✓ أتممت، ولك أن تزيد':'انقر في الدائرة أو في أي مكان حولها للعدّ'}</p>
 <div class="chips tsgl">${G.fx?`<span class="chip on">${G.n} كما في الحديث</span>`:[[0,'حرّ'],[33,'33'],[100,'100']].map(([v,l])=>`<button type="button" class="chip ${G.n===v?'on':''}" data-act="ts_goal" data-v="${v}">${l}</button>`).join('')}</div>
 <div class="row tsac"><button class="btn g" data-act="ts_dec" aria-label="أنقص واحداً">نقص ١</button><button class="btn g" data-act="ts_zero" id="ts_zero">↺ صفّر</button><button class="btn g" data-act="ts_snd" aria-pressed="${T.snd?'true':'false'}">${T.snd?'🔔 صوت':'🔕 صامت'}</button></div>
 <small class="muted tsft">${esc(it.r||'')}</small></div>`);
 const sh=$('#sheet');sh.classList.add('tssh');const tap=e=>{if(e.target.closest('button:not(#ts_tap),a,.chip'))return;e.preventDefault();tsInc(1)};
 sh.querySelector('.tswrap').addEventListener('pointerdown',tap)})}
function tsPaint(){const it=TS_CUR;if(!it)return;const c=tsCount(it),g=tsGoal(it).n,n=$('#ts_n');if(!n)return;n.textContent=c;
 const R=$('#sheet .tsring');if(R)R.outerHTML=tsRing(c,g);const b=$('#ts_tap');if(b)b.setAttribute('aria-label','سبّح، العدد '+c);
 $('#ts_g').textContent=g?'من '+g:'عدّ حرّ'}
function tsClick(end){try{if(!tsSt().snd)return;TS_AC=TS_AC||new (window.AudioContext||window.webkitAudioContext)();const o=TS_AC.createOscillator(),v=TS_AC.createGain();o.type='sine';o.frequency.value=end?1175:880;v.gain.setValueAtTime(end?.12:.08,TS_AC.currentTime);v.gain.exponentialRampToValueAtTime(.0001,TS_AC.currentTime+(end?.35:.06));o.connect(v);v.connect(TS_AC.destination);o.start();o.stop(TS_AC.currentTime+(end?.37:.07))}catch(e){}}
function tsInc(d){const it=TS_CUR;if(!it)return;const D=tsDay(),was=tsDone(it);let c=Math.max(0,(+D[it.id]||0)+d);D[it.id]=c;tsPaint();
 const now=tsDone(it),fin=now&&!was&&c>0;if(d>0){const h=c%33===0;tsClick(h||fin);const b=$('#ts_tap');if(b){b.classList.remove('pulse','big');void b.offsetWidth;b.classList.add('pulse');if(h||fin)b.classList.add('big')}vb(fin?'e':h?'h':'t')}
 if(now&&!was&&c){const live=$('#ts_live');if(live)live.textContent='✓ أتممت، تقبّل الله. ولك أن تزيد';const W=wirdCfg(),k=ymd(Date.now());W.read[k]=W.read[k]||{};if(it.set){W.ar=W.ar||{};wdMark(it.k,it.id,1);/* ينتقل وحده إلى الذكر التالي */setTimeout(()=>{const s=$('#sheet');if(TS_CUR===it&&s&&s.classList.contains('tssh')&&s.classList.contains('on')&&tsDone(it))closeSheet()},1500)}else W.read[k][it.k]=1;toast('✓ أتممت '+(tsGoal(it).n||33)+' — سُجّل في محاسبة اليوم')}
 if(!now&&was){const live=$('#ts_live');if(live)live.textContent='انقر في الدائرة أو في أي مكان حولها للعدّ'}
 clearTimeout(TS_SV);TS_SV=setTimeout(()=>prefsSave(),1200)}
Object.assign(A,{
 ts_open:d=>{if(d.i)wdSetIx(d.k,+d.i);sheetTs(d.k)},
 ts_dec:()=>tsInc(-1),
 ts_zero:()=>{const b=$('#ts_zero');if(b&&!b.dataset.sure){b.dataset.sure='1';b.textContent='اضغط ثانية للتصفير';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='↺ صفّر'}},2500);return}const it=TS_CUR;if(!it)return;tsDay()[it.id]=0;prefsSave();sheetTs(it.k)},
 ts_goal:d=>{const it=TS_CUR;if(!it)return;tsSt().g[it.id]=+d.v;prefsSave();sheetTs(it.k)},
 ts_snd:()=>{const T=tsSt();T.snd=!T.snd;prefsSave();if(TS_CUR)sheetTs(TS_CUR.k)}});
/* عند إغلاق وضع التسبيح تُحدَّث البطاقة والنسبة */
{const _cs=closeSheet;closeSheet=function(){const was=!!TS_CUR&&$('#sheet')&&$('#sheet').classList.contains('tssh');try{$('#sheet').classList.remove('tssh')}catch(e){}const r=_cs.apply(this,arguments);if(was){const bk=TS_CUR.set?TS_CUR.k:'';if(bk){const i=TS_CUR.i;wdSetIx(bk,null);setTimeout(()=>{sheetWirdSet(bk);if(wdAr(bk)[(wdSet(bk)[i]||{}).id]){wdNxt(bk,i,1);return}S.wdGd=Date.now()+600;const e=$('#wdi_'+i);if(e)e.scrollIntoView({block:'center'})},90)}TS_CUR=null;clearTimeout(TS_SV);prefsSave();setTimeout(()=>{if((S.tab==='grow'||S.tab==='spr')||S.tab==='home')render()},60)}return r}}
/* بلوغ عدد ذكر واحد في اليوم بند من بنود محاسبة اليوم، ابتداءً من يوم تفعيل العداد */
{const _dp=grDayPct;grDayPct=function(t){const r=_dp(t),d=grD(t),T=tsSt(),st=Object.keys(T.c||{}).sort()[0];if(!st||d<st||(!r&&d<grD()))return r;const C=T.c[d]||{};
 const ok=Object.keys(C).some(id=>{const i=+id.slice(1),g=TS_C[i]||(/:100$/.test(id)?100:0)||+(T.g[id]||0);return g?C[id]>=g:C[id]>=33})?1:0;const k=(r?r.k:0)+ok,n=(r?r.n:0)+1;return {k,n,p:n?Math.round(k*100/n):100}}}
/* بداية احتساب المسبحة = أول يوم سُجّل فيه عدّ، فلا يكتب العرض شيئاً (v2.48) */
