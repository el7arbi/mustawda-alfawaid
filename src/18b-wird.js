/* زاد اليوم (v2.43): أربعة أوقات في اليوم من النمو الشخصي.
   خانة الأذكار (2.95، طلب يحيى 28 ديسمبر) أول الصف وتتغير بوقتها: الصباح من الفجر، ثم المساء، ثم النوم، وفي البطاقة مختصر، وصفحة الأذكار فيها بطاقة لكل ذكر: قرأته أو تجاوز (D.sets، من «حصن المسلم»).
   9 ص قيمة سلوكية من الأربعين النووية، 1 ظ «تزكية القلب»: مقطع من ابن القيم ثم ابن تيمية ثم ابن رجب بالتناوب، 4 ع ذكر أو دعاء من الصحيحين، والنوم 9 م.
   النصوص في data/wird.json، منقولة من المكتبة الشاملة ومطابقة لها، والفوائد السلوكية من صياغة التطبيق. */
const WIRD={d:null,p:null};
const WIRD_SL=[['q','09:00','🌿','قيمة اليوم'],['w','13:00','📜','تزكية القلب'],['d','16:00','📿','ذكر ودعاء']];
const WIRD_PH={am:['am','05:30','🌅','أذكار الصباح'],pm:['pm','15:30','🌇','أذكار المساء'],n:['n','21:00','🌙','أذكار النوم']};
const wirdS=k=>WIRD_PH[k]||WIRD_SL.find(s=>s[0]===k);
const wirdSL=t=>[WIRD_PH[wirdPhase(t)],...WIRD_SL];
/* المواقيت من بطاقة الصلاة نفسها */
function wirdPT(t){const L=prLoc();return prTimes(t||Date.now(),L.lat,L.lng,prMethodKey(L))}
function wirdNMin(){const {h,m}=wirdHM(wirdT('n'));return h*60+m}
function wirdPhase(t){t=t||Date.now();const T=wirdPT(t),d=new Date(t),mn=d.getHours()*60+d.getMinutes(),n=wirdNMin(),late=n<720;if(t<T.fajr)return late&&mn<n?'pm':'n';if(t<T.dhuhr)return 'am';return !late&&mn>=n&&t>=T.asr?'n':'pm'}
/* ما بعد منتصف الليل وقبل الفجر يُحسب لليلة التي قبله */
function wdDK(k,t){t=t||Date.now();return ymd((k==='n'||k==='pm')&&t<wirdPT(t).fajr?t-DAY:t)}
function wdSet(k){return ((WIRD.d||{}).sets||{})[k]||[]}
/* 3.04: «الإخلاص والمعوذتان» صارت ثلاث بطاقات (h76a وb وc). وما سُجّل بالمعرّف القديم يُحسب للثلاث */
function wdOld(R,k){const o=k+':h76',v=R[o];if(v&&wdSet(k).some(x=>x.id===o+'a')){['a','b','c'].forEach(s=>{if(R[o+s]==null)R[o+s]=v});delete R[o]}return R}
function wdAr(k,t){const W=wirdCfg();return wdOld((W.ar||{})[wdDK(k,t)+':'+k]||{},k)}
function wdDone(k,t){const dk=wdDK(k,t),r=wirdCfg().read[dk]||{};if(r[k])return true;return (k==='am'||k==='pm')&&!!(grLogR(dk).s||{})[k]}
function wdSetDone(k,on){const W=wirdCfg(),dk=wdDK(k);W.read[dk]=W.read[dk]||{};W.read[dk][k]=on?1:0;if(k==='am'||k==='pm'){const L=grLog(dk);if(on)L.s[k]=1;else delete L.s[k]}}
/* حال الذكر في W.ar: 1 قُرئ، 2 تُجووز. وتكتمل المجموعة حين لا يبقى منها شيء وقُرئ منها ذكر على الأقل */
function wdN(k){const L=wdSet(k),R=wdAr(k);return {n:L.length,r:L.filter(x=>R[x.id]===1).length,s:L.filter(x=>R[x.id]===2).length,l:L.filter(x=>!R[x.id]).length}}
function wdMark(k,ids,v){const W=wirdCfg(),key=wdDK(k)+':'+k;W.ar=W.ar||{};const R=wdOld(W.ar[key]=W.ar[key]||{},k),was=wdDone(k);[].concat(ids).forEach(id=>{if(v)R[id]=v;else delete R[id]});const ks=Object.keys(W.ar).sort();while(ks.length>9)delete W.ar[ks.shift()];
 const c=wdN(k),all=c.n&&!c.l&&c.r>0;if(all&&!was){wdSetDone(k,true);toast('✓ '+wdDW(k)+' '+wirdS(k)[3]+'، تقبّل الله منك')}else if(!all&&was&&!v)wdSetDone(k,false);prefsSave();return all}
function wdIx(k){const L=wdSet(k),R=wdAr(k),x=(S.wdIx||{})[k];if(x!=null&&L[x])return x;const i=L.findIndex(q=>!R[q.id]);return i<0?0:i}
function wdSetIx(k,i){S.wdIx=S.wdIx||{};if(i==null)delete S.wdIx[k];else S.wdIx[k]=i}
function wirdCfg(){const G=grSt();G.wird=G.wird||{};const W=G.wird;if(W.on===undefined)W.on=true;if(W.push===undefined)W.push=true;if(!W.start){W.start=ymd(Date.now());try{prefsSave()}catch(e){}}W.t=W.t||{};W.read=W.read||{};return W}
const wirdT=k=>{const W=wirdCfg(),s=wirdS(k);if(k==='am'||k==='pm'){const d=new Date(wirdPT()[k==='am'?'fajr':'asr']);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}return W.t[k]||(s&&s[1])||'09:00'};
function wirdLoad(){if(WIRD.d)return Promise.resolve(WIRD.d);if(WIRD.p)return WIRD.p;
 try{const c=JSON.parse(localStorage.getItem('wirdD')||'null');if(c&&c.v===5&&c.wabil&&c.sets&&c.kt){WIRD.d=c}}catch(e){}
 WIRD.p=fetch('data/wird.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.wabil){WIRD.d=j;try{localStorage.setItem('wirdD',JSON.stringify(j))}catch(e){}}WIRD.p=null;return WIRD.d}).catch(()=>{WIRD.p=null;return WIRD.d});
 return WIRD.d?Promise.resolve(WIRD.d):WIRD.p}
function wirdDay(t){const W=wirdCfg(),a=new Date(W.start+'T00:00').getTime(),d=new Date(t);d.setHours(0,0,0,0);return Math.max(0,Math.round((d.getTime()-a)/DAY))}
/* تنويع (v2.43): كل مجموعة تُعرض بترتيب مختلط يتجدد كل دورة دون تكرار قبل انتهائها، ومقاطع الوابل يبقى أجزاء الفصل الواحد متتابعة.
   ويُراعى الزمان: يوم الجمعة يكون ذكر العصر الصلاة على النبي ﷺ. وزر «🔀 غيره» يعرض غيره في الحال. */
function wirdRnd(seed){let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function wirdHash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const WIRD_PERM={};
function wirdOrder(key,groups,cyc){const ck=wirdCfg().start+'|'+key+':'+cyc;if(WIRD_PERM[ck])return WIRD_PERM[ck];const r=wirdRnd(wirdHash(ck)),g=groups.map(x=>x.slice());
 for(let i=g.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[g[i],g[j]]=[g[j],g[i]]}
 let o=[].concat(...g);if(cyc>0){const prev=wirdOrder(key,groups,cyc-1);if(o.length>1&&o[0]===prev[prev.length-1])o.push(o.shift())}
 return WIRD_PERM[ck]=o}
function wirdPick(key,groups,n){const N=groups.reduce((s,g)=>s+g.length,0),cyc=Math.floor(n/N);return wirdOrder(key,groups,cyc)[n%N]}
function wirdItem(k,t,alt){const D=WIRD.d;if(!D)return null;if(WIRD_PH[k]){const L=wdSet(k),i=wdIx(k),x=L[i];return x?{k,ty:'a',set:1,i,n:L.length,t:x.t,x:x.z,f:x.f,c:x.c||1,r:x.r,id:x.id}:null}const di=wirdDay(t)+(alt||0),dow=new Date(t).getDay();
 if(k==='q'){const L=D.vals,i=wirdPick('q',L.map((x,i)=>[i]),di),x=L[i];return {k,ty:'q',t:'«'+x.t+'» من الأربعين النووية',x:x.x,r:x.r,v:x.v,a:x.a,u:x.u||'',src:D.src.vals,more:D.src.more,id:'q'+x.n}}
 if(k==='w'){/* تزكية القلب: كل يوم مؤلف، ولكل كتاب دورته الخاصة فلا يتكرر مقطع قبل انتهائها */
  const O=['w','mh','ty','sk','rj','gz','dd','sh','aq','mw','ix','ti','tw'].filter(z=>z==='w'||(D.kt||{})[z]),au=O[di%O.length],n=Math.floor(di/O.length),L=au==='w'?D.wabil:(D.kt||{})[au]||D.wabil,G=[];L.forEach((x,i)=>{const b=x.t.replace(/\s*\(\d+\)$/,'');if(G.length&&G[G.length-1].b===b)G[G.length-1].a.push(i);else G.push({b,a:[i]})});
  const i=wirdPick(au,G.map(g=>g.a),n),x=L[i];return {k,ty:'w',au,t:x.t,x:x.x,r:x.s||'«الوابل الصيب» لابن القيم، ص '+x.pg,src:(z=>{const b=(D.bk||[]).find(q=>q[0]===z);return b?`«${b[0]}» · ${b[1]} (ت ${b[2]}هـ)${b[3]?' · '+b[3]:''}`:D.src[au==='w'?'wabil':au]})(((x.s||'«الوابل الصيب»').match(/«([^»]+)»/)||[])[1]),id:au+i}}
 const isS=z=>/الصلاة على النبي/.test(z.a.t),A0=D.adhkar.map((a,i)=>({a,i})).filter(o=>o.a.k===(k==='n'?'n':'d'));let o;
 if(k==='d'&&dow===5&&!alt)o=A0.find(isS);
 if(!o){const L=k==='d'?A0.filter(z=>!isS(z)):A0;const d0=wirdDay(t),fr=k==='d'?Math.floor((d0+((dow-5+7)%7===0?0:7-((5-dow+7)%7)))/7):0;
  /* أيام الجمعة لا تستهلك من المجموعة، فيبقى كل ذكر يأتي مرة في الدورة */
  let n=di;if(k==='d'){let c=0;const st=new Date(wirdCfg().start+'T12:00');for(let i=0;i<d0;i++){if(new Date(st.getTime()+i*DAY).getDay()===5)c++}n=di-c}
  const i=wirdPick(k,L.map(z=>[z.i]),Math.max(0,n));o=L.find(z=>z.i===i)}
 const x=o.a;return {k,ty:'a',t:x.t+(k==='d'&&dow===5&&!alt&&/الصلاة على النبي/.test(x.t)?' · يوم الجمعة':''),x:x.x,r:x.r,id:'a'+o.i}}
function wirdHM(hm){const [h,m]=String(hm).split(':').map(Number);return {h:h||0,m:m||0}}
/* الأذكار غير المقروءة أولاً في وقتها، ثم آخر خانة حلّ وقتها */
function wirdNow(t){t=t||Date.now();const ph=wirdPhase(t);if(!wdDone(ph,t)&&(ph!=='pm'||t<wirdPT(t).fajr||t>=wirdPT(t).asr))return ph;const d=new Date(t),mins=d.getHours()*60+d.getMinutes();let cur=null;WIRD_SL.forEach(s=>{const {h,m}=wirdHM(wirdT(s[0]));if(h*60+m<=mins)cur=s[0]});return cur||ph}
function wdCnt(c){return c===3?'ثلاث مرات':c===100?'مئة':c>1?c+' مرات':''}
function wdDW(k){return wdN(k).s?'انتهيت من':'أتممت'}
function wdSum(k){const c=wdN(k);return `قرأت ${c.r}${c.s?' · تجاوزت '+c.s:''}${c.l?' · بقي '+c.l:''}`}
function wdBar(k){const c=wdN(k),p=x=>c.n?Math.round(x*100/c.n):0;return `<span class="wdpg" aria-hidden="true"><i style="width:${p(c.r)}%"></i><i class="sk" style="width:${p(c.s)}%"></i></span>`}
/* المختصر في «زاد اليوم»: أول ذكر لم يُقرأ، والضغط عليه يفتح الصفحة كاملة */
function wdSetBody(k){const s=wirdS(k),c=wdN(k),op=`data-act="wd_open" data-k="${k}"`;if(!c.n)return '<small class="muted">يُحمَّل…</small>';
 if(wdDone(k))return `<button type="button" class="wddone" ${op}><span aria-hidden="true">${ic('check')}</span><b>${wdDW(k)} ${esc(s[3])}</b><small>${c.r?wdSum(k)+'. ':''}تقبّل الله منك.</small></button><div class="row wdac wdac2"><button class="btn g" ${op}>📖 افتح ${esc(s[3])}</button></div>`;
 const it=wirdItem(k,Date.now());
 return `<button type="button" class="wdsum" ${op} aria-label="افتح ${esc(s[3])} كلها"><span class="wdsr"><b class="wdt">${esc(it.t)}</b>${wdCnt(it.c)?`<span class="wdcn">${wdCnt(it.c)}</span>`:''}</span><span class="wdx wdx3">${esc(it.x)}</span></button>
 <div class="wdst">${wdBar(k)}<small>${wdSum(k)}</small></div>
 <div class="row wdac wdac2"><button class="btn" ${op}>📖 افتحها كلها (${c.n})</button><button class="btn g" data-act="wd_rd1" data-k="${k}" data-id="${esc(it.id)}" data-v="1">✓ قرأته</button></div>`}
/* صفحة الأذكار: بطاقة لكل ذكر، وما قُرئ أو تُجووز ينطوي في سطر، والضغط عليه يعيده */
/* 3.04 (اختيار يحيى ب): ما عدده من 2 إلى 32 يُعدّ بلمس أي مكان في بطاقته، ويُحفظ العدد في W.tc لليوم نفسه. وما زاد يفتح المسبحة */
const wdSm=x=>x.c>1&&x.c<33;
function wdTc(k){const W=wirdCfg(),key=wdDK(k)+':'+k;W.tc=W.tc||{};if(!W.tc[key]){W.tc[key]={};const ks=Object.keys(W.tc).sort();while(ks.length>4)delete W.tc[ks.shift()]}return W.tc[key]}
const wdTn=(k,id)=>+(((wirdCfg().tc||{})[wdDK(k)+':'+k]||{})[id]||0);
/* الهزّ: نقرة خفيفة لكل عدّة، وهزّة عند كل 33، وهزّة أطول عند الاكتمال. ولا تتيحه تطبيقات الويب على الآيفون */
const VB={t:12,h:[80,50,80],e:[110,60,110,60,220]};
function vb(p){try{navigator.vibrate&&navigator.vibrate(VB[p])}catch(e){}}
function wdRing(n,c){return `<button type="button" class="wdrg" data-act="wd_tap1" aria-label="عدّ مرة، العدد ${n} من ${c}" style="--p:${Math.min(100,n*100/c)}%"><span><b>${n>=c?ic('check'):n}</b><small>من ${c}</small></span></button>`}
function wdNxt(k,i,op){const L=wdSet(k),R=wdAr(k);let j=L.findIndex((x,q)=>q>i&&!R[x.id]);if(j<0)j=L.findIndex(x=>!R[x.id]);S.wdGd=Date.now()+(op?900:600);setTimeout(()=>{const e=j<0?$('#wd_foot'):$('#wdi_'+j);if(e&&$('#sheet .wdlist'))e.scrollIntoView({block:j<0?'center':'start',behavior:op||matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},op?340:60);return j}
function wdItHTML(k,i){const x=wdSet(k)[i],v=wdAr(k)[x.id],d=`data-k="${k}" data-id="${esc(x.id)}"`;
 if(v)return `<button type="button" class="wdrow ${v===2?'sk':''}" id="wdi_${i}" data-act="wd_rd1" ${d} data-sh="1" data-v="0"><span class="wdrk" aria-hidden="true">${v===1?ic('check'):'–'}</span><b>${esc(x.t)}</b><small>${v===1?'قرأته':'تجاوزته'} · تراجع</small></button>`;
 const sm=wdSm(x),n=sm?wdTn(k,x.id):0;
 return `<div class="card wird wdit ${sm?'wdtp':''}" id="wdi_${i}" ${sm?`data-act="wd_tap" ${d} data-i="${i}"`:x.c>=33?`data-act="ts_open" data-k="${k}" data-i="${i}"`:''}><div class="wdsr"><b class="wdt">${i+1}. ${esc(x.t)}</b>${wdCnt(x.c)?`<span class="wdcn">${wdCnt(x.c)}</span>`:''}</div><div class="wdx">${esc(x.z)}</div>${x.f?`<p class="wdf">${esc(x.f)}</p>`:''}${x.w?'<span class="wdwk">ضعّف الألباني حديثه</span>':''}<small class="wdr">${esc(x.r)}</small>${x.c>=33?wirdTsRow({k,ty:'a',set:1,i,c:x.c,id:x.id,x:x.z}):''}${sm?`<div class="wdct">${wdRing(n,x.c)}<span class="wdch">المس أي مكان في البطاقة لتعدّ</span><button type="button" class="btn g wdmn" data-act="wd_tdec" ${d} data-i="${i}" ${n?'':'hidden'}>نقص ١</button></div>`:''}
 <div class="row wdbt"><button type="button" class="btn" data-act="wd_rd1" ${d} data-sh="1" data-v="1" aria-label="تمت قراءته">✓ تم</button><button type="button" class="btn g" data-act="wd_rd1" ${d} data-sh="1" data-v="2">تجاوز</button><button type="button" class="ib" data-act="wd_cp" ${d} aria-label="انسخ">📋</button><button type="button" class="ib" data-act="wd_pub" ${d} aria-label="أضفه للنشر">📣</button></div></div>`}
function wdFoot(k){const c=wdN(k);return wdDone(k)?`<div class="wddone"><span aria-hidden="true">${ic('check')}</span><b>${wdDW(k)} ${esc(wirdS(k)[3])}</b><small>${c.r?wdSum(k)+'. ':''}سُجّلت ${k==='n'?'لهذه الليلة':'في محاسبة اليوم'}.</small></div>${c.r+c.s?`<button type="button" class="lnk wdmore wdall" data-act="wd_again" data-k="${k}">↺ ابدأ من جديد</button>`:''}`:`<div class="row wdac wdac2">${c.r?`<button class="btn" data-act="wd_rdall" data-k="${k}" data-v="2">✓ اكتفيت بما قرأت</button>`:''}<button class="btn g" data-act="wd_rdall" data-k="${k}" data-v="1">✓ قرأتها كلها</button></div>`}
function sheetWirdSet(k){const s=wirdS(k),L=wdSet(k);if(!L.length){toast('لم تُحمَّل الأذكار بعد، اتصل بالشبكة وأعد المحاولة');return}
 openSheet(`<div class="hd"><h2>${s[2]} ${esc(s[3])}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="chips wdph">${Object.values(WIRD_PH).map(p=>`<button type="button" class="chip ${p[0]===k?'on':''}" data-act="wd_open" data-k="${p[0]}">${p[2]} ${esc(p[3].replace('أذكار ',''))}${wdDone(p[0])?' ✓':''}</button>`).join('')}</div>
 <div class="wdst" id="wd_sum">${wdBar(k)}<small>${wdSum(k)}</small></div><div class="wdlist">${L.map((x,i)=>wdItHTML(k,i)).join('')}</div><div id="wd_foot">${wdFoot(k)}</div>
 <p class="spnote">الأذكار وترتيبها من «حصن المسلم» لسعيد بن وهف القحطاني، ومع كل ذكر تخريجه والحكم عليه منسوباً إلى قائله، وأكثره من كتب الألباني.${L.some(x=>x.w)?' وما ضعّف الألباني حديثه عليه علامة ظاهرة.':''}</p>`)}
function wirdBody(it,full){const long=!full&&it.x.length>520;
 return `${it.ty==='q'?`<div class="wdh ${!full&&it.x.length>420?'wdx cut':''}">${esc(it.x)}</div>${!full&&it.x.length>420?`<button type="button" class="lnk wdmore" data-act="wd_open" data-k="${it.k}">اقرأ الحديث كاملاً ›</button>`:''}<small class="wdr">${esc(it.r)}</small><div class="wdv"><b>🌿 الفائدة</b><p>${esc(it.v)}</p><b>✅ تطبيق اليوم</b><p>${esc(it.a)}</p></div>${it.u?`<a class="wdlk" href="${esc(it.u)}" target="_blank" rel="noopener">📖 اقرأ شرح ابن عثيمين لهذا الحديث ›</a>`:''}`
  :`<div class="wdx ${long?'cut':''}">${esc(it.x)}</div>${long?`<button type="button" class="lnk wdmore" data-act="wd_open" data-k="${it.k}">اقرأ المقطع كاملاً ›</button>`:''}<small class="wdr">${esc(it.r)}</small>`}`}
function wirdCard(){const W=wirdCfg();if(!W.on)return '';wirdLoad();if(!WIRD.d){wirdLoad().then(d=>{if(d&&['grow','home','spr'].includes(S.tab))render()});return `<div class="card wird"><b>🌾 زاد اليوم</b><small class="muted">يُحمَّل…</small></div>`}
 S.wdAlt=S.wdAlt||{};const SL=wirdSL(),k=WIRD_PH[S.wdK]?SL[0][0]:S.wdK&&wirdS(S.wdK)?S.wdK:wirdNow(),st=!!WIRD_PH[k],it=st?null:wirdItem(k,Date.now(),S.wdAlt[k]),rd={};SL.forEach(s=>{rd[s[0]]=wdDone(s[0])});
 const kn=wirdNow(),s0=wirdS(kn),i0=WIRD_PH[kn]?null:wirdItem(kn,Date.now(),S.wdAlt[kn]);
 return `<div class="card wird" data-gf="1" data-sdfk="spr:wd" data-sdfd="1"><div class="wdhd"><b>🌾 زاد اليوم</b><button class="ib" data-act="wd_cfg" aria-label="إعدادات زاد اليوم">${ic('gear')}</button></div>
 <button type="button" class="wdfk sdfkp" data-act="wd_open" data-k="${kn}"><span class="wdi">${s0[2]}</span><span class="wdfb"><small>${rd[kn]?'✓ قرأته':'الآن'} · ${esc(wirdT(kn))}</small><b>${esc(s0[3])}${i0?' · '+esc(i0.t):''}</b></span>${i0?'':`<span class="wdfn">${wdN(kn).r+wdN(kn).s} / ${wdN(kn).n}</span>`}</button>
 <div class="chips wdsl">${SL.map(s=>`<button type="button" class="chip ${s[0]===k?'on':''} ${rd[s[0]]?'done':''}" data-act="wd_k" data-k="${s[0]}" ${rd[s[0]]?'aria-label="'+esc(s[3])+'، قرأته"':''}><span class="wdi">${s[2]}${rd[s[0]]?`<i class="wdok" aria-hidden="true">${ic('check')}</i>`:''}</span>${esc(s[3])}<small>${rd[s[0]]?'قرأته · ':''}${esc(wirdT(s[0]))}</small></button>`).join('')}</div>
 ${st?wdSetBody(k)+'</div>':`<b class="wdt">${esc(it.t)}</b>${wirdBody(it,false)}${wirdTsRow(it)}
 <div class="row wdac"><button class="btn s" data-act="wd_read" data-k="${k}">${rd[k]?'✓ قرأته':'قرأته'}</button><button class="btn g" data-act="wd_pub" data-k="${k}">📣 للنشر</button><button class="btn g" data-act="wd_alt" data-k="${k}" aria-label="غيره">🔀</button><button class="btn g" data-act="wd_cp" data-k="${k}">📋</button></div></div>`}`}
function wirdHome(sm){const W=wirdCfg();if(!W.on)return '';wirdLoad();if(!WIRD.d)return '';const k=wirdNow(),it=wirdItem(k,Date.now()),s=wirdS(k);if(!it)return '';
 const sn=(it.ty==='q'?it.v:it.x).replace(/\s+/g,' '),dn=wdDone(k),of=it.set&&!dn&&wdN(k).r?` · ${wdSum(k)}`:'';return `<button class="card wdhome ${dn?'done':''}" data-act="wd_open" data-k="${k}"><span class="wdhi wdi">${s[2]}${dn?`<i class="wdok" aria-hidden="true">${ic('check')}</i>`:''}</span><span class="wdhb"><small>${esc(s[3])} · ${esc(wirdT(k))}${of}</small><b>${esc(it.t)}</b>${sm?'':`<span>${esc(sn.slice(0,140))}${sn.length>140?'…':''}</span>`}</span><span class="sech">${ic('chev')}</span></button>`}
function sheetWird(k){wirdLoad().then(()=>{if(!WIRD.d){toast('تعذّر تحميل زاد اليوم');return}k=wirdS(k)?k:wirdNow();if(WIRD_PH[k]){sheetWirdSet(k);return}S.wdAlt=S.wdAlt||{};const it=wirdItem(k,Date.now(),S.wdAlt[k]),s=wirdS(k),rd=(wirdCfg().read[ymd(Date.now())]||{});
 openSheet(`<div class="hd"><h2>${s[2]} ${esc(s[3])}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card wird"><b class="wdt">${esc(it.t)}</b>${wirdBody(it,true)}<small class="muted" style="display:block;margin-top:8px">${esc(it.src||'')}${it.more?'<br>'+esc(it.more):''}</small>${wirdTsRow(it)}</div>
 <div class="row wdac"><button class="btn s" data-act="wd_read" data-k="${k}">${rd[k]?'✓ قرأته':'قرأته'}</button><button class="btn g" data-act="wd_pub" data-k="${k}">📣 أضفه للنشر</button><button class="btn g" data-act="wd_alt" data-k="${k}" data-sh="1">🔀 غيره</button><button class="btn g" data-act="wd_cp" data-k="${k}">📋 انسخ</button></div>`)})}
function sheetWirdCfg(){const W=wirdCfg();
 openSheet(`<div class="hd"><h2>🌾 إعدادات زاد اليوم</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="pchk"><input type="checkbox" id="wd_on" ${W.on?'checked':''}> اعرض زاد اليوم في الروحانية والرئيسية</label>
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="wd_push" ${W.push?'checked':''}> أرسل إشعاراً في كل وقت</label></div>
 <div class="card"><b>الأوقات</b><p class="spnote" style="margin:6px 0 0">خانة الأذكار تتغير وحدها بمواقيت الصلاة: أذكار الصباح من الفجر (${esc(wirdT('am'))}) حتى الظهر، ثم أذكار المساء ويبدأ وقتها من العصر (${esc(wirdT('pm'))})، ثم أذكار النوم من الوقت الذي تختاره حتى الفجر.</p>${[WIRD_PH.n,...WIRD_SL].map(s=>`<label class="l">${s[2]} ${esc(s[3])}</label><input id="wd_t_${s[0]}" type="time" class="f" value="${esc(wirdT(s[0]))}">`).join('')}</div>
 <p class="spnote">القيمة من «الأربعين النووية» مع فائدة سلوكية من صياغة التطبيق، و«تزكية القلب» مقاطع بالتناوب من «الوابل الصيب» لابن القيم، ومن «فصل في تزكية النفس» و«الكلم الطيب» لابن تيمية، ومن رسائل ابن رجب: «ذم قسوة القلب» و«الذل والانكسار» و«المحجة في سير الدلجة». و«ذكر ودعاء» من الصحيحين. وأذكار الصباح والمساء والنوم من «حصن المسلم» بترتيبه، ومع كل ذكر تخريجه والحكم عليه. تأتي القيمة والمقطع والذكر منوّعة لا بالترتيب، ولا يتكرر شيء حتى تمر المجموعة كلها، ويوم الجمعة يكون ذكر العصر الصلاة على النبي ﷺ. و«🔀 غيره» يعرض غيره في الحال. كلها منقولة من المكتبة الشاملة ومطابقة لنصها.</p>
 <button class="btn w" data-act="wd_cfgok">✓ احفظ</button>`)}
function wirdTxt(it){return [it.t,'',it.x,it.ty==='q'?'\nالفائدة: '+it.v+'\nتطبيق اليوم: '+it.a:'','',it.r].filter((x,i)=>x!==''||i===1).join('\n').replace(/\n{3,}/g,'\n\n')}
Object.assign(A,{
 wd_k:d=>{S.wdK=d.k;render()},
 wd_tap1:(d,el)=>{const c=el&&el.closest('.wdtp');if(c)A.wd_tap(c.dataset)},
 wd_tap:d=>{if(Date.now()<(S.wdGd||0))return;const s=window.getSelection&&String(window.getSelection());if(s&&s.trim())return;const i=+d.i,x=wdSet(d.k)[i],e=$('#wdi_'+i);if(!x||!e||wdAr(d.k)[x.id])return;
  const T=wdTc(d.k),n=T[x.id]=Math.min(x.c,(+T[x.id]||0)+1),g=e.querySelector('.wdrg');if(g)g.outerHTML=wdRing(n,x.c);const m=e.querySelector('.wdmn');if(m)m.hidden=false;const r=e.querySelector('.wdrg');if(r)r.classList.add('pulse');
  if(n<x.c){vb('t');tsClick();S.wdGd=Date.now()+220;clearTimeout(S.wdSv);S.wdSv=setTimeout(()=>prefsSave(),1200);return}
  /* اكتمل: هزّة، ثم تنطوي البطاقة وينتقل إلى التالي */
  vb('e');tsClick(1);e.classList.add('wdfl');S.wdGd=Date.now()+1200;setTimeout(()=>{if($('#wdi_'+i)&&!wdAr(d.k)[x.id])A.wd_rd1({k:d.k,id:x.id,v:'1',sh:'1'})},520)},
 wd_tdec:d=>{const T=wdTc(d.k),i=+d.i;T[d.id]=Math.max(0,(+T[d.id]||0)-1);const e=$('#wdi_'+i);if(e)e.outerHTML=wdItHTML(d.k,i);prefsSave()},
 wd_rd1:d=>{const L=wdSet(d.k),i=L.findIndex(x=>x.id===d.id);if(i<0)return;const was=wdDone(d.k);if(!+d.v)delete wdTc(d.k)[d.id];wdMark(d.k,d.id,+d.v);if(d.sh){const e=$('#wdi_'+i);if(e)e.outerHTML=wdItHTML(d.k,i);const m=$('#wd_sum');if(m)m.innerHTML=wdBar(d.k)+`<small>${wdSum(d.k)}</small>`;const f=$('#wd_foot');if(f)f.innerHTML=wdFoot(d.k);const ph=document.querySelector('.wdph .chip.on');if(ph&&was!==wdDone(d.k))ph.innerHTML=ph.innerHTML.replace(/\s*✓$/,'')+(wdDone(d.k)?' ✓':'');if(+d.v)wdNxt(d.k,i)}else S.wdK=d.k;render()},
 wd_rdall:d=>{const R=wdAr(d.k);wdMark(d.k,wdSet(d.k).filter(x=>!R[x.id]).map(x=>x.id),+d.v);closeSheet();render()},
 wd_again:d=>{const W=wirdCfg();if(W.tc)delete W.tc[wdDK(d.k)+':'+d.k];wdMark(d.k,wdSet(d.k).map(x=>x.id),0);sheetWirdSet(d.k);render()},
 wd_alt:d=>{S.wdAlt=S.wdAlt||{};S.wdAlt[d.k]=(S.wdAlt[d.k]||0)+1;if(d.sh)sheetWird(d.k);else{S.wdK=d.k;render()}},
 wd_open:d=>sheetWird(d.k),
 wd_cfg:()=>sheetWirdCfg(),
 wd_cfgok:()=>{const W=wirdCfg();W.on=$('#wd_on').checked;W.push=$('#wd_push').checked;[WIRD_PH.n,...WIRD_SL].forEach(s=>{const v=($('#wd_t_'+s[0])||{}).value;if(v)W.t[s[0]]=v});prefsSave();closeSheet();render();try{pushSync()}catch(e){}toast('✓ حُفظت إعدادات زاد اليوم')},
 wd_read:d=>{const W=wirdCfg(),k=ymd(Date.now());W.read[k]=W.read[k]||{};W.read[k][d.k]=W.read[k][d.k]?0:1;const ks=Object.keys(W.read).sort();while(ks.length>60)delete W.read[ks.shift()];prefsSave();if($('#sheet.on'))sheetWird(d.k);render()},
 wd_cp:async d=>{if(d.id)wdSetIx(d.k,wdSet(d.k).findIndex(x=>x.id===d.id));const it=wirdItem(d.k,Date.now(),(S.wdAlt||{})[d.k]);if(d.id)wdSetIx(d.k,null);if(!it)return;try{await navigator.clipboard.writeText(wirdTxt(it));toast('✓ نُسخ')}catch(e){toast('تعذّر النسخ')}},
 wd_pub:d=>{if(d.id)wdSetIx(d.k,wdSet(d.k).findIndex(x=>x.id===d.id));const it=wirdItem(d.k,Date.now(),(S.wdAlt||{})[d.k]);if(d.id)wdSetIx(d.k,null);if(!it)return;const text=it.ty==='q'?`${it.x}\n${it.r}\n\n${it.v}`:`${it.x}\n${it.r}`;
  const ttl=it.ty==='q'?it.v.split(/[،:.]/)[0].slice(0,80):it.t.replace(/\s*\(\d+\)$/,'');let x=S.items.find(i=>i.source_app==='wird'&&i.text===text);if(!x){x=fix({title:ttl,text,field:'الشريعة الإسلامية',notebook:'الزاد اليومي',topic:it.ty==='w'?'تزكية القلب':it.ty==='q'?'الأربعون النووية':'الأذكار والأدعية',source_app:'wird',source:it.ty==='w'?((it.r.match(/«([^»]+)»/)||[])[1]||'الوابل الصيب'):it.ty==='q'?'الأربعون النووية':'',author:it.ty==='w'?(((WIRD.d.bk||[]).find(q=>q[0]===((it.r.match(/«([^»]+)»/)||[])[1]))||[])[1]||'ابن قيم الجوزية'):it.ty==='q'?'النووي':''});S.items.push(x);save()}
  closeSheet();setTimeout(()=>sheetPub(x.id),250)}});
/* الإشعارات: أربعة في اليوم لثلاثة أيام قادمة (فئة «المهم فقط») */
function wirdPush(out,now){try{const W=wirdCfg();if(!W.on||!W.push||!WIRD.d)return;
 for(let i=0;i<3;i++){const t=now+i*DAY,dk=ymd(t);[WIRD_PH.n,...WIRD_SL].forEach(s=>{const {h,m}=wirdHM(wirdT(s[0])),a=pushAt(t,h,m);if(a<now-600e3)return;
  if(s[0]==='n'){const L=wdSet('n');if(L.length&&!wdDone('n',a))out.push({k:'c:gr:wird:n:'+dk,cat:'imp',at:a,exp:a+5*3600e3,t:'🌙 أذكار النوم',b:L.slice(0,4).map(x=>x.t).join('، ')+'…',u:'/?go=wirdn'});return}const it=wirdItem(s[0],t);if(!it)return;const b=(it.ty==='q'?it.v:it.x).replace(/\s+/g,' ');
  out.push({k:'c:gr:wird:'+s[0]+':'+dk,cat:'imp',at:a,exp:a+5*3600e3,t:s[2]+' '+s[3]+': '+it.t.slice(0,60),b:b.slice(0,170)+(b.length>170?'…':''),u:'/?go=wird'+s[0]})})}}catch(e){}}
{const _gp=growPush;growPush=function(out,now){_gp(out,now);wirdPush(out,now)}}
{const _pg=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(/^wird/.test(g)){S.spSec='';A.tab({t:'spr'});setTimeout(()=>sheetWird(g.slice(4)),450);return}return _pg(u)}}
/* بطاقة في الرئيسية وفي لوحة النمو الشخصي */
HB.splice(2,0,['wird','🌾 زاد اليوم']);
{const _hb=hbBody;hbBody=function(k,d,sm){return k==='wird'?wirdHome(sm):_hb(k,d,sm)}}
{const _gd=grDash;grDash=function(){const h=_gd();const i=h.indexOf('</div>',h.indexOf('class="card grhero"'));if(i<0)return h;let j=h.indexOf('<div class="card',i);if(j<0)j=i;return h.slice(0,j)+wirdCard()+h.slice(j)}}
setTimeout(()=>{wirdLoad()},1500);
