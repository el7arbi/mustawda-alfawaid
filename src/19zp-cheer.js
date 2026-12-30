/* ——— عبارات التشجيع (طلب يحيى، 28 ديسمبر 2026): عبارة ونصيحة قصيرة عند إتمام عمل في أي قسم ———
   النصائح من صياغة التطبيق، وما بُني منها على دراسة أو حديث كُتب مصدره تحته (s). تُطفأ من الإعدادات: PREFS.cheerOff.
   تظهر مكان رسالة «تمّ» نفسها، وتبقى ست ثوانٍ، ولا تعترض العمل. */
const CH_S={lal:'لالي وآخرون، 2010، المجلة الأوروبية لعلم النفس الاجتماعي',gol:'غولفيتسر وشيران، 2006، تحليل بعدي',hrk:'هاركين وآخرون، 2016، Psychological Bulletin',roe:'روديغر وكاربيك، 2006، Psychological Science',cep:'سيبيدا وآخرون، 2009، Experimental Psychology'};
const CHX={
 spr:{n:'الروحانية',p:['تقبّل الله منك','بارك الله في وقتك','زادك الله قرباً','عملٌ صالح في ميزانك إن شاء الله','ثبّتك الله على الخير'],
  t:[['«أحبُّ الأعمال إلى الله تعالى أدومُها وإن قلّ». فاختر قدراً تطيقه كل يوم.','مسلم 783'],['اجعل لهذا العمل وقتاً ثابتاً، كبعد صلاة بعينها، ليسهل عليك غداً.','lal'],['إن فاتك يوم فعُد في الذي يليه، ولا تترك العمل كله.','lal'],['استحضر نيتك قبل العمل القادم، ولو لحظة.'],['ادعُ أحد أهلك ليشاركك هذا العمل مرة هذا الأسبوع.'],['اقرأ معنى ذكر واحد مما تردده، فالفهم يعين على حضور القلب.']]},
 grow:{n:'النمو الشخصي',p:['أحسنت، خطوة ثابتة','وفيتَ بما وعدتَ به نفسك','خطوة أقرب إلى هدفك','هكذا تُبنى العادة'],
  t:[['اكتب متى وأين ستفعلها غداً: «إذا حان كذا، فعلتُ كذا».','gol'],['تفويت مرة واحدة لا يهدم العادة، والمهم أن تعود في اليوم التالي.','lal'],['سجّل تقدّمك بانتظام، فمتابعته مكتوباً تعين على بلوغ الهدف.','hrk'],['اربط العادة بشيء تفعله كل يوم، كبعد الإفطار.','lal'],['اجعل خطوتك القادمة صغيرة بحيث لا تجد عذراً لتركها.']]},
 learn:{n:'التعلّم',p:['أحسنت، علمٌ زاد اليوم','جهدٌ في محله','تقدّمتَ خطوة في طريق العلم','بارك الله في علمك'],
  t:[['أغلق المادة واكتب ما تذكره منها، فالاستذكار أثبت من إعادة القراءة.','roe'],['وزّع مراجعتك على أيام بدل جمعها في جلسة واحدة.','cep'],['اشرح ما تعلمته لغيرك في دقيقتين، وستعرف ما ينقصك.'],['حدّد الآن موعد جلستك القادمة ومكانها.','gol'],['قيّد فائدة واحدة قبل أن تنتقل إلى غيرها.']]},
 read:{n:'القراءة',p:['قراءة مباركة','صفحات أضافت إليك','أحسنت، حافظت على وردك من القراءة'],
  t:[['لخّص ما قرأته في سطرين من ذاكرتك قبل أن تغلق الكتاب.','roe'],['ضع علامة عند السؤال الذي ستبدأ به جلستك القادمة.'],['اقرأ في الموعد نفسه غداً، ولو عشر صفحات.','lal'],['قيّد فائدة واحدة بصفحتها، فهي أنفع من صفحات بلا تقييد.']]},
 uni:{n:'الدراسة',p:['أحسنت، إنجاز في دراستك','خطوة أقرب إلى التخرّج','جهدك يثمر'],
  t:[['ابدأ المهمة القادمة بجزء تنهيه في ربع ساعة.'],['وزّع مذاكرة المقرر على الأسبوع كله.','cep'],['اختبر نفسك في ما ذاكرته قبل أن تعيد قراءته.','roe'],['حدّد موعد المهمة التالية ومكانها الآن.','gol']]},
 write:{n:'التأليف',p:['أحسنت، سطورك تتراكم','عملٌ أقرب إلى الاكتمال','بارك الله في قلمك'],
  t:[['دوّن أول جملة ستبدأ بها جلستك القادمة، فالبداية أصعب ما فيها.'],['افصل بين الكتابة والتحرير، ولا تصحّح وأنت تكتب.'],['راقب عدد كلماتك أسبوعياً، فالمتابعة المكتوبة تعينك على الإتمام.','hrk'],['خصّص للكتابة وقتاً ثابتاً، ولو نصف ساعة.','lal']]},
 pub:{n:'النشر',p:['أحسنت، علمٌ نفعتَ به غيرك','وصلت فائدتك إلى الناس','نفع الله بما نشرت'],
  t:[['ارجع بعد يومين إلى التعليقات، ففيها أفكار منشورك القادم.'],['جهّز المنشور التالي اليوم وأنت حاضر الذهن.'],['سجّل ما لقي قبولاً، لتعرف ما ينفع جمهورك.','hrk']]},
 fin:{n:'المالية',p:['أحسنت، التزام أدّيته','ضبطٌ حسن لمالك','بارك الله لك في رزقك'],
  t:[['راجع مصروفاتك دقيقة واحدة كل أسبوع، فالمتابعة تعين على الهدف.','hrk'],['ادّخر أول الشهر قبل أن تصرف، لا مما بقي في آخره.'],['سجّل المصروف في وقته، فالتأجيل يُنسي.']]},
 lib:{n:'الفوائد',p:['فائدة محفوظة، نفعك الله بها','أحسنت، قيّدتَ علماً','زادت مكتبتك فائدة'],
  t:[['أضف سطراً بكلماتك: أين ستستعمل هذه الفائدة؟'],['اربطها بفائدة سابقة، فالعلم يثبت بالصلات.'],['راجعها بعد أيام، فالمراجعة المتباعدة أثبت.','cep']]},
 task:{n:'المهام',p:['أُنجزت، أحسنت','مهمة أقل على قائمتك','عملٌ متقن، بارك الله فيك'],
  t:[['اختر الآن المهمة التالية وحدها، ودع البقية.'],['حدّد متى وأين تبدأ المهمة القادمة.','gol'],['ابدأ غداً بأثقل مهمة وأنت في نشاطك.']]}};
/* رسائل الإتمام التي يعرضها التطبيق، وقسم كل منها */
const CH_RX=[[/^أُنجزت ✓|أُغلقت المتابعة/,'task'],[/سُجّلت مراجعة هذا الأسبوع/,'lib'],[/^حُفظت (الفائدة|فائدة).*✓$/,'lib'],[/حُفظت مراجعة الأسبوع|الانضباط الحقيقي/,'grow'],[/أتممتها|أتممت آخر حلقة|^✓ أتممت «/,'learn'],[/حُفظت الجلسة: |مبارك! أنهيت «/,'read'],[/أتممت محطات|تمت المحطة|جلسة الكتابة/,'write'],[/^نُشر(ت)?( الستوري)?( على [^ ]+)? ✓/,'pub'],[/^✓ سُجّل (السداد|الدفع)/,'fin'],[/^✓ أتممت /,'spr'],[/^أحسنت ✓$/,'grow']];
const CH_GR=['أحسنت ✓','بارك الله فيك 🌿','خطوة ثابتة ✓','زادك الله توفيقاً 🌱','القليل الدائم خير ✓'];
const chOn=()=>!PREFS.cheerOff;
let CH_AC='',CH_T=0,CH_CK=0;document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-act]');CH_CK=Date.now();if(t)CH_AC=t.dataset.act},true);
/* الدور: لا تتكرر العبارة ولا النصيحة حتى تمرّ أخواتها */
function chPick(k){let C={};try{C=JSON.parse(localStorage.getItem('chN')||'{}')}catch(e){}const x=CHX[k],n=(C[k]==null?Math.floor(Math.random()*20):C[k]+1);C[k]=n;try{localStorage.setItem('chN',JSON.stringify(C))}catch(e){}const t=x.t[n%x.t.length];return {p:x.p[n%x.p.length],t:t[0],s:t[1]?CH_S[t[1]]||t[1]:''}}
function cheer(k,msg){if(!CHX[k])return;if(!chOn()){if(msg)chT0(msg);return}const c=chPick(k),e=$('#toast');if(!e)return;try{if(msg&&!CH_GR.includes(msg))ntAdd(msg)}catch(x){}
 const m=msg&&!CH_GR.includes(msg)?`<small class="chm">${esc(msg)}</small>`:'';e.innerHTML=`${m}<b>🌿 ${esc(c.p)}</b><span>${esc(c.t)}</span>${c.s?`<small class="chs">${esc(c.s)}</small>`:''}`;try{hydrate(e)}catch(x){}
 e.setAttribute('role','status');e.classList.add('cheer','on');CH_T=Date.now();clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),6000)}
const chSec=m=>{const s=String(m||'').trim();if(CH_GR.includes(s))return /^(gr_sp|yd_|my_|qb_|mm_|fri|wd_|ts|pr_)/.test(CH_AC)||S.tab==='spr'?'spr':'grow';const r=CH_RX.find(x=>x[0].test(s));return r?r[1]:''};
const chT0=(_t=>function(m){const e=$('#toast');if(e)e.classList.remove('cheer');return _t(m)})(toast);
toast=function(m){let k='';try{k=chOn()?chSec(m):''}catch(e){}if(k){cheer(k,m);return}/* رسالة جاءت وحدها (لا من نقرة) لا تقطع العبارة، بل تنتظر حتى تنتهي. والأخطاء تظهر فوراً */
 const w=CH_T+6000-Date.now();if(w>0&&CH_CK<=CH_T&&ntType(m)!=='err'){setTimeout(()=>{if(CH_T+6000<=Date.now()+50)chT0(m)},w+200);return}CH_T=0;return chT0.apply(this,arguments)};
/* أعمال لا رسالة لها عند إتمامها */
const chAfter=(a,f,k)=>{const o=A[a];if(!o)return;A[a]=function(){const b=f.apply(null,arguments),r=o.apply(this,arguments);Promise.resolve(r).then(()=>{try{if(!b&&f.apply(null,arguments))cheer(k)}catch(e){}});return r}};
chAfter('mm_tpd',()=>!!mmTpLog()[grD()],'spr');
chAfter('yd_ad',()=>(ydAdLog()[S.ydK]||[]).length>=3,'spr');
chAfter('pr_log',d=>!!((grLogR(grD()).pr||{})[d.k]),'spr');
chAfter('fri_tg',()=>friDone()>=FRI.length,'spr');
chAfter('ph_actdone',(d,el)=>!!(((phdOf(uniSelP()).meets.find(y=>y.id===d.m)||{}).acts||[]).find(z=>z.id===d.a)||{}).done,'uni');
{const _w=wdMark;wdMark=function(k){const was=wdDone(k),r=_w.apply(this,arguments);if(!was&&wdDone(k))setTimeout(()=>cheer('spr','✓ '+wdDW(k)+' '+wirdS(k)[3]),350);return r}}
/* انتهاء المراجعة والبطاقات والاختبار: تُحسب مرة كل نصف دقيقة، لأن الصفحة قد تُرسم أكثر من مرة */
{let t0=0;const _m=markStudyDay;markStudyDay=function(){const r=_m.apply(this,arguments);if(Date.now()-t0>30e3){t0=Date.now();setTimeout(()=>cheer('learn'),500)}return r}}
/* الإعدادات */
/* 3.21 (ملاحظة يحيى): كانت بنداً مستقلاً، فصارت في «الإشعارات»، وفيها قسمان يُطويان: التحفيز، وإشعارات التطبيق */
{const x=SET_SECS.find(x=>x[0]==='ntf');if(x){const o=x[3];x[3]=()=>o()+' · التحفيز '+(chOn()?'يظهر':'متوقف')}}
const ntFold=()=>{try{return JSON.parse(localStorage.getItem('ntFold')||'{}')||{}}catch(e){return {}}};
const ntSec=(k,t,h)=>`<details class="ntsec" data-k="${k}" ${ntFold()[k]?'':'open'}><summary>${t}</summary>${h}</details>`;
document.addEventListener('toggle',e=>{const d=e.target;if(!d.classList||!d.classList.contains('ntsec'))return;const F=ntFold();if(d.open)delete F[d.dataset.k];else F[d.dataset.k]=1;try{localStorage.setItem('ntFold',JSON.stringify(F))}catch(x){}},true);
const chCard=()=>`<div class="card" id="ch_card"><b>🌿 عبارات التشجيع</b><div class="muted" style="font-size:14px;line-height:1.8;margin:4px 0 10px">عبارة ونصيحة قصيرة داخل التطبيق كلما أتممت عملاً في أي قسم، ومصدرها تحتها إن كانت من دراسة أو حديث.</div><div class="chips"><button type="button" class="chip ${chOn()?'on':''}" data-act="ch_set" data-v="1">تظهر</button><button type="button" class="chip ${chOn()?'':'on'}" data-act="ch_set" data-v="0">متوقفة</button>${chOn()?'<button type="button" class="lnk" data-act="ch_try">أرني مثالاً</button>':''}</div></div>`;
{const _b=setSecBody;setSecBody=function(k){const r=_b.apply(this,arguments);return k==='ntf'?ntSec('ch','🌿 التحفيز',chCard())+ntSec('ap','🔔 إشعارات التطبيق',r):r}}
Object.assign(A,{ch_set:async d=>{PREFS.cheerOff=d.v==='1'?0:1;await prefsSave();const c=$('#ch_card');if(c)c.outerHTML=chCard()},ch_try:()=>{const K=Object.keys(CHX);cheer(K[Math.floor(Math.random()*K.length)])}});
