/* 🌙 مواسم الخيرات (v2.74): مواسم الطاعات الواردة بعدّاد للأيام الباقية.
   الأصل بطاقة في «الروحانية»، وسطر تحت التاريخ في الرئيسية، وتنبيه قبل الموسم بثلاثة أيام وليلة دخوله.
   أثناء الموسم تُضاف طاعاته إلى «قُرباتك اليوم» وتختفي بعده.
   التاريخ بتقويم أم القرى، مع تعديل يوم قبل أو بعد إذا اختلف ثبوت الشهر في الإمارات.
   النصوص طوبقت بالمكتبة الشاملة (26 ديسمبر 2026). المناسبات التي لم يثبت تخصيصها بعبادة تُعرض تاريخاً فقط. */
const MS=[
 {id:'shaban',sh:'شعبان',ic:'🌗',n:'شهر شعبان',m:8,d:1,len:'m',pri:1,
  ev:[['«ما رأيتُ رسول الله ﷺ استكمل صيام شهر قط إلا رمضان، وما رأيتُه في شهر أكثر صياماً منه في شعبان»','رواه مالك في الموطأ']],
  deeds:[['saum','🌙','صيام نفل اليوم']]},
 {id:'ramadan',sh:'رمضان',ic:'🌙',n:'شهر رمضان',m:9,d:1,len:'m',pri:2,
  ev:[['«من صام رمضان إيماناً واحتساباً غُفر له ما تقدّم من ذنبه»','متفق عليه'],['﴿شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ﴾','البقرة: 185']],
  deeds:[['saum','🌙','صيام اليوم'],['qiyam','🌌','قيام الليل'],['quran','📖','وِرد القرآن'],['sadaqa','🤲','صدقة اليوم']],
  prep:[['اقضِ ما عليك من أيام رمضان الماضي قبل دخوله',''],['ضع خطة ختمة تناسب الشهر','gr_khset'],['حدّد صدقتك ونيّتك من الآن','']]},
 {id:'ashr',sh:'العشر الأواخر',ic:'✨',n:'العشر الأواخر',m:9,d:21,len:'m',pri:3,
  ev:[['«كان رسول الله ﷺ إذا دخل العشر شدّ مئزره، وأحيا ليله، وأيقظ أهله»','رواه البخاري'],['﴿لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ﴾','القدر: 3']],
  deeds:[['ihya','🌌','إحياء الليل بالقيام'],['dua','🤲','الدعاء وتحرّي ليلة القدر'],['itikaf','🕌','الاعتكاف إن تيسّر'],['fitr','🌾','زكاة الفطر قبل صلاة العيد',28,30,1]]},
 {id:'fitr',sh:'عيد الفطر',ic:'🎉',n:'عيد الفطر',m:10,d:1,len:1,pri:4,
  ev:[['«فرض رسول الله ﷺ زكاة الفطر… وأمر بها أن تؤدّى قبل خروج الناس إلى الصلاة»','متفق عليه']],
  deeds:[['zf','🌾','زكاة الفطر قبل الصلاة',1,1,1],['takbir','📣','تكبير العيد']]},
 {id:'shawwal',sh:'ستّ شوال',ic:'🌙',n:'ستّ من شوال',m:10,d:2,len:'m',pri:2,goal:['s6',6],
  ev:[['«من صام رمضان ثم أتبعه ستّاً من شوال كان كصيام الدهر»','رواه مسلم']],
  deeds:[['s6','🌙','صمتُ اليوم من الستّ']]},
 {id:'dh10',sh:'عشر ذي الحجة',ic:'🕋',n:'عشر ذي الحجة',m:12,d:1,len:10,pri:2,
  ev:[['«ما العمل في أيام أفضل منها في هذه» يعني عشر ذي الحجة','رواه البخاري'],['﴿وَالْفَجْرِ ۝ وَلَيَالٍ عَشْرٍ﴾','الفجر: 1-2']],
  deeds:[['takbir','📣','التكبير والتهليل والتحميد'],['saum','🌙','صيام اليوم',1,8],['amal','🤲','عمل صالح أو صدقة']]},
 {id:'arafa',sh:'يوم عرفة',ic:'⛰️',n:'يوم عرفة',m:12,d:9,len:1,pri:5,
  ev:[['«صيام يوم عرفة أحتسب على الله أن يكفّر السنة التي قبله والسنة التي بعده»','رواه مسلم (1162)']],
  deeds:[['saum','🌙','صيام عرفة لغير الحاج'],['dua','🤲','الإكثار من الدعاء']]},
 {id:'nahr',sh:'أيام التشريق',ic:'🐑',n:'يوم النحر وأيام التشريق',m:12,d:10,len:4,pri:4,
  ev:[['«أيام التشريق أيام أكل وشرب وذكر لله»','رواه مسلم (1141)'],['﴿وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَعْدُودَاتٍ﴾','البقرة: 203']],
  deeds:[['udh','🐑','الأضحية',10,13,1],['takbir','📣','التكبير والذكر']]},
 {id:'muharram',sh:'المحرّم',ic:'🌙',n:'شهر الله المحرّم',m:1,d:1,len:'m',pri:1,
  ev:[['«أفضل الصيام بعد رمضان شهر الله المحرّم»','رواه مسلم']],
  deeds:[['saum','🌙','صيام نفل اليوم']]},
 {id:'ashura',sh:'عاشوراء',ic:'🌊',n:'تاسوعاء وعاشوراء',m:1,d:9,len:2,pri:5,
  ev:[['«صيام يوم عاشوراء أحتسب على الله أن يكفّر السنة التي قبله»','رواه مسلم'],['«لئن بقيتُ إلى قابل لأصومنّ التاسع»','رواه مسلم']],
  deeds:[['s9','🌙','صيام تاسوعاء',9,9],['s10','🌙','صيام عاشوراء',10,10]]}];
const MS_DATES=[{id:'mawlid',ic:'📅',n:'ذكرى المولد النبوي (على المشهور)',m:3,d:12},{id:'isra',ic:'📅',n:'ذكرى الإسراء والمعراج (على المشهور)',m:7,d:27},{id:'nisf',ic:'📅',n:'ليلة النصف من شعبان',m:8,d:15}];
const MS_DNOTE='تاريخ للعلم فقط؛ لا يقترح التطبيق فيه عبادة مخصوصة';
const MS_HURUM={ms:[11,12,1,7],ev:['﴿مِنْهَا أَرْبَعَةٌ حُرُمٌ ذَلِكَ الدِّينُ الْقَيِّمُ فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ﴾','التوبة: 36']};
const MS_MG={11:'ذي القعدة',12:'ذي الحجة',1:'المحرّم',7:'رجب'};
const MS_MN=['','المحرّم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
let MS_F=null;const MS_HC={};
const msOff=()=>Math.max(-1,Math.min(1,+((PREFS.ms||{}).off)||0));
const msCfg=()=>{PREFS.ms=PREFS.ms||{};const C=PREFS.ms;if(!('home' in C))C.home=true;if(!('push' in C))C.push=true;return C};
const msDay0=t=>{const d=new Date(t||Date.now());d.setHours(0,0,0,0);return d.getTime()};
function msH(t){const t0=msDay0(t),k=t0+':'+msOff();if(MS_HC[k])return MS_HC[k];let r={d:0,m:0,y:0};
 try{MS_F=MS_F||new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});const p=MS_F.formatToParts(new Date(t0+12*3600e3+msOff()*DAY)),g=x=>parseInt((p.find(z=>z.type===x)||{}).value,10)||0;r={d:g('day'),m:g('month'),y:g('year')}}catch(e){}
 return MS_HC[k]=r}
let MS_ST=null;
/* المواسم الجارية والقادمة لليوم t: يمسح من 40 يوماً مضت إلى 400 يوم قادمة */
function msState(t){const t0=msDay0(t),k=t0+':'+msOff();if(MS_ST&&MS_ST.k===k)return MS_ST;
 const D=[];for(let i=-40;i<=400;i++){const ti=t0+i*DAY;D.push({i,t:ti,h:msH(ti)})}
 const occ=[];MS.forEach(s=>{D.forEach((x,j)=>{if(x.h.m!==s.m||x.h.d!==s.d)return;let e=j;
  if(s.len==='m'){while(e+1<D.length&&D[e+1].h.m===s.m)e++}else e=Math.min(D.length-1,j+s.len-1);
  occ.push({s,start:x.t,end:D[e].t,len:e-j+1,days:x.i,hy:x.h.y})})});
 const act=occ.filter(o=>o.start<=t0&&o.end>=t0).sort((a,b)=>b.s.pri-a.s.pri);
 const up=occ.filter(o=>o.start>t0).sort((a,b)=>a.start-b.start);
 const dates=[];MS_DATES.forEach(s=>{const x=D.find(z=>z.i>=0&&z.h.m===s.m&&z.h.d===s.d);if(x)dates.push({s,start:x.t,days:x.i,hy:x.h.y})});dates.sort((a,b)=>a.start-b.start);
 const h=msH(t0);let bd=null;for(let i=0;i<40;i++){const z=msH(t0+i*DAY);if(z.d>=13&&z.d<=15){bd=i;break}}
 return MS_ST={k,t0,h,act,up,dates,bd,hurum:MS_HURUM.ms.includes(h.m)}}
const msDayIdx=(o,t)=>Math.round((msDay0(t)-o.start)/DAY)+1;
const msLogDone=(id,t)=>{const L=(grSt().log[grD(t)]||{}).s||{};return !!L[id]};
function msCountDone(o,id,t){let n=0;for(let x=o.start;x<=Math.min(o.end,msDay0(t));x+=DAY)if(msLogDone(id,x))n++;return n}
/* طاعات الموسم الجارية في اليوم t، بصيغة قُربات «الروحانية» */
function msDeeds(t){try{const st=msState(t),t0=msDay0(t),out=[];
 st.act.forEach(o=>{const hd=msH(t0).d;(o.s.deeds||[]).forEach(([id,ic,tt,a,b,once])=>{if(a&&(hd<a||hd>(b||a)))return;const kid='ms_'+o.s.id+'_'+id;
  if(once){for(let x=o.start;x<t0;x+=DAY)if(msLogDone(kid,x))return}
  if(o.s.goal&&o.s.goal[0]===id&&msCountDone(o,kid,t0-DAY)>=o.s.goal[1])return;
  GR_SC['ms_'+o.s.id]='🌙 '+o.s.n;out.push({id:kid,ic,t:tt,kind:'chk',unit:'',tgt:1,sc:'ms_'+o.s.id,on:true,ms:1})})});return out}catch(e){return []}}
const msG=t=>nf({day:'numeric',month:'long'}).format(new Date(t));
const msHj=(o)=>`${msH(o.start).d} ${MS_MN[o.s.m]} ${o.hy||''}`.trim();
/* تمييز العدد: 3 أيام، 39 يوماً، 100 يوم */
const msDyU=n=>{const m=n%100;return m>=3&&m<=10?'أيام':m>10?'يوماً':'يوم'};
const msDaysTxt=n=>n===0?'اليوم':n===1?'غداً':n===2?'بعد يومين':`بعد ${n} ${msDyU(n)}`;
/* الباقي في قائمة المواسم بالكلمات (ملاحظة يحيى، 31 ديسمبر 2026: «الأفضل أن توضح الرقم، مثال: باقي 39 يوم») */
const msLeft=(n,now)=>now?'الآن':n===0?'اليوم':n===1?'غداً':n===2?'باقي <b>يومان</b>':`باقي <b>${n}</b> ${msDyU(n)}`;
const msEvH=ev=>(ev||[]).map(([x,s])=>`<p class="msev"><span class="serif">${esc(x)}</span><small>— ${esc(s)}</small></p>`).join('');
/* سطر الرئيسية */
function msLine(){if(!msCfg().home)return '';const st=msState();const a=st.act[0];
 if(a){const di=msDayIdx(a),g=a.s.goal;const tx=g?`${a.s.sh}: صمتَ ${Math.min(g[1],msCountDone(a,'ms_'+a.s.id+'_'+g[0],Date.now()))} من ${g[1]}`:a.len>1?`اليوم ${di} من ${a.s.sh}`:`اليوم ${a.s.sh}`;return `<button class="hms" data-act="ms_go">${a.s.ic} ${tx}</button>`}
 const u=st.up[0];return u?`<button class="hms" data-act="ms_go">${u.s.ic} ${u.s.sh} ${msDaysTxt(u.days)}</button>`:''}
/* البطاقة في «الروحانية» */
function msCard(){const st=msState(),a=st.act[0],L=grLogR(grD());let body='';
 if(a){const di=msDayIdx(a),dd=msDeeds(Date.now()),k=dd.filter(x=>L.s[x.id]).length,g=a.s.goal;
  const gn=g?msCountDone(a,'ms_'+a.s.id+'_'+g[0],Date.now()):0;
  const nx=st.up.find(o=>o.start<=a.end+DAY*3);
  body=`<div class="msin"><div class="msh"><b>${a.s.ic} ${g?'موسم ':'أنت في '}${esc(a.s.n)}</b><span>${a.len>1?`اليوم ${di} من ${a.len}`:'اليوم'}</span></div>${a.len>1&&!g?grBar(di*100/a.len):''}
   ${msEvH(a.s.ev.slice(0,1))}
   ${dd.length?`<div class="msdd">✓ طاعات الموسم أُضيفت إلى «اليوم» أدناه: <b>${k} من ${dd.length}</b></div>`:''}
   ${g?`<div class="kv"><span>ما صمتَه من الستّ</span><span>${Math.min(gn,g[1])} من ${g[1]}</span></div>${grBar(Math.min(gn,g[1])*100/g[1])}`:''}
   ${st.act.slice(1).map(o=>`<div class="mssub">${o.s.ic} ومعه ${esc(o.s.n)}</div>`).join('')}
   ${nx?`<div class="mssub">${nx.s.ic} ${esc(nx.s.n)} ${msDaysTxt(nx.days)}</div>`:''}</div>`}
 else{const u=st.up[0];if(u){const p=Math.max(4,Math.min(100,Math.round((60-u.days)*100/60)));
  body=`<div class="msup"><div class="msring" style="--p:${p}%"><b>${u.days}</b><small>${u.days===2?'يومان':msDyU(u.days)}</small></div>
   <div class="msupt"><b>${esc(u.s.n)}</b><small>${esc(msHj(u))} · ${msG(u.start)} تقريباً</small>${msEvH(u.s.ev.slice(0,1))}</div></div>
   ${u.s.prep&&u.days<=45?`<div class="msprep"><b>استعدّ له</b>${u.s.prep.map(([x,ac])=>ac?`<button class="mspl" data-act="${ac}">${esc(x)} ‹</button>`:`<div>• ${esc(x)}</div>`).join('')}</div>`:''}`}}
 const nx0=a?st.up.find(o=>o.start<=a.end+DAY*3):null;const chips=[...st.up.filter(o=>o!==nx0&&o!==(a?null:st.up[0])).slice(0,2).map(o=>`${o.s.n} ${msDaysTxt(o.days)}`)];
 if(st.bd!==null)chips.push(st.bd===0?'اليوم من الأيام البيض':`الأيام البيض ${msDaysTxt(st.bd)}`);
 const hr=st.hurum?`<div class="mshr">🕋 نحن في شهر ${MS_MG[st.h.m]||MS_MN[st.h.m]}، من الأشهر الحرم: ${esc(MS_HURUM.ev[0])} <small>— ${MS_HURUM.ev[1]}</small></div>`:'';
 return `<div class="card mscard"><div class="grct"><b>🌙 مواسم الخيرات</b><button class="grlnk" data-act="ms_all">كل المواسم</button></div>${hr}${body}
  ${chips.length?`<div class="mschips">${chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}${mmBtns()}</div>`}
/* إحاطة الشهر (v2.95): زرّان، الأول أعمال الشهر وقرباته وما لم يثبت تخصيصه، والثاني التعريف به. النصوص في data/months.json، ومع كل معلومة كتابها وصفحتها */
const MM={d:null,p:null},MM_HAS=[1,2,3,4,5,6,7,8,9,10,11,12];
const mmG=m=>MS_MG[m]||MS_MN[m];/* مجروراً بعد الإضافة */
function mmLoad(){if(MM.d)return Promise.resolve(MM.d);if(MM.p)return MM.p;try{const c=JSON.parse(localStorage.getItem('mmD')||'null');if(c&&c.m)MM.d=c}catch(e){}
 MM.p=fetch('data/months.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.m){MM.d=j;try{localStorage.setItem('mmD',JSON.stringify(j))}catch(e){}}MM.p=null;return MM.d}).catch(()=>{MM.p=null;return MM.d});return MM.d?Promise.resolve(MM.d):MM.p}
/* الشهر الحالي ثم القادم، مما له مادة */
function mmMs(){const m=msH(Date.now()).m;return [m,m%12+1].filter(x=>MM_HAS.includes(x))}
function mmBtns(){const M=mmMs();return M.length?`<div class="row mmbt"><button type="button" class="btn g" data-act="mm_open" data-v="do">🤲 أعمال وقربات</button><button type="button" class="btn g" data-act="mm_open" data-v="ab">📖 عن شهر ${esc(mmG(M[0]))}</button></div>`:''}
const mmIt=(x,k,m)=>`<div class="mmit ${k||''}">${x.t?`<b>${esc(x.t)}</b>`:''}${x.g?`<span class="mmg ${/ضعيف|مقال|مختلف|موضوع|لا يصح/.test(x.g)?'w':''}">${esc(x.g)}</span>`:''}<p>${esc(x.x)}</p><small>📚 ${esc(x.s)}</small>${m?myBtn('m'+m+':'+x.t,x.t,x.x,x.s):''}</div>`;
async function sheetMm(v,m){const D=await mmLoad(),M=mmMs();m=+m||M[0];if(!M.includes(m))M.unshift(m);const o=D&&D.m[m];if(!o){toast('لم تُحمَّل المادة بعد، اتصل بالشبكة وأعد المحاولة');return}
 const now=msH(Date.now()).m,fold=(t,L,op,k)=>`<details class="c mmd" ${op?'open':''}><summary>${t}</summary>${L.map(x=>mmIt(x,k)).join('')}</details>`;
 openSheet(`<div class="hd"><h2>${o.ic} ${v==='do'?'أعمال وقربات':v==='tp'?'ممارسات '+esc(mmG(m)):'عن شهر '+esc(mmG(m))}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${M.length>1?`<div class="chips wdph">${M.map(x=>`<button type="button" class="chip ${x===m?'on':''}" data-act="mm_open" data-v="${v}" data-m="${x}">${esc(MS_MN[x])}${x===now?' · الآن':x===now%12+1?' · القادم':''}</button>`).join('')}</div>`:''}
 ${v==='tp'?`<p class="spnote">خطوات صغيرة تناسب الشهر، يظهر لك منها واحدة كل يوم.</p>${(o.tp||[]).map(x=>mmIt(x.a?Object.assign({},x,{g:mmTpDays(x)}):x,'tp',m)).join('')}`:v==='do'?`<h3 class="mmh">أعمال هذا الشهر</h3>${o.do.map(x=>mmIt(x,'ok',m)).join('')}<h3 class="mmh w">تنبيهات وما لم يثبت تخصيصه</h3>${o.no.map(x=>mmIt(x,'no')).join('')}`
 :fold('🏷️ سبب التسمية',o.name,1)+fold('✨ مكانته وفضله',o.fadl,1)+fold(`📜 الأحاديث الواردة (${o.hd.length})`,o.hd)+fold(`🗓 أهم الأحداث (${o.ev.length})`,[...o.ev,...(o.evn?[o.evn]:[])],0,'ev')}
 <div class="row mmft">${[['do','🤲 أعمال وقربات'],['ab','📖 عن الشهر'],['tp','🌱 ممارسات']].filter(q=>q[0]!==v).map(q=>`<button type="button" class="btn g" data-act="mm_open" data-v="${q[0]}" data-m="${m}">${q[1]}</button>`).join('')}</div>
 <p class="spnote">${v==='tp'?'الخطوة العملية من صياغة التطبيق، والمصدر المذكور لأصلها الشرعي.':'الشرح بصياغة التطبيق ملخصاً من المصادر المذكورة، ونصوص الأحاديث بين علامتي التنصيص.'} طوبقت بالمكتبة الشاملة في 28 ديسمبر 2026.</p>`);const e=$('#sheet');if(e)e.scrollTop=0}
/* ممارسة اليوم (v2.97): خطوة واحدة من ممارسات الشهر، تتبدّل كل يوم، وتتقدّم الممارسات المقيّدة بأيام (كالعشر الأواخر) في أيامها */
const mmTpDays=x=>x.a===x.b?`يوم ${x.a}`:`من ${x.a} إلى ${x.b===30?'آخر الشهر':x.b}`;
function mmTip(){if(!MM.d){mmLoad().then(d=>{if(d&&S.tab==='spr')render()});if(!MM.d)return null}
 const h=msH(Date.now()),o=MM.d.m[h.m],T=(o&&o.tp)||[];if(!T.length)return null;
 const R=T.filter(x=>x.a&&h.d>=x.a&&h.d<=x.b),G=T.filter(x=>!x.a),L=[...R,...G],n=Math.floor(msDay0()/DAY+.5),b=R.length?n%R.length:G.length?n%G.length:0;
 return {x:L[(b+(S.mpAlt||0))%L.length],n:L.length,m:h.m,o}}
function mmTpLog(){const C=msCfg();return C.tpd=C.tpd||{}}
function mmTipCard(){const r=mmTip();if(!r)return '';const k=grD(),D=mmTpLog(),dn=D[k]===r.x.t,h=msH(Date.now()),c=Object.keys(D).filter(q=>{const t=new Date(q+'T12:00').getTime();return t<=Date.now()+DAY&&t>=msDay0()-(h.d-1)*DAY}).length;
 return `<div class="card mmtp ${dn?'dn':''}"><div class="grct"><b>🌱 عمل اليوم · ${esc(r.o.n)}</b><button class="grlnk" data-act="mm_open" data-v="tp" data-m="${r.m}">كلها</button></div>
 <h3>${esc(r.x.t)}</h3><p>${esc(r.x.x)}</p><small>📚 ${esc(r.x.s)}</small>
 <div class="row mmtb"><button type="button" class="btn ${dn?'g':''}" data-act="mm_tpd">${dn?'↺ لم أفعلها':'✓ فعلتها'}</button><button type="button" class="btn g" data-act="mm_tpn">↻ غيرها</button>${c?`<span>${c===1?'ممارسة واحدة':c===2?'ممارستان':c<=10?c+' ممارسات':c+' ممارسة'} هذا الشهر</span>`:''}</div></div>`}
/* كل أشهر السنة */
function mmYear(){const now=msH(Date.now()).m;return `<div class="card"><b>🗓 أشهر السنة</b><p class="spnote" style="margin:4px 0 10px">أعمال كل شهر وقرباته، وسبب تسميته، وفضله، وأحاديثه، وأهم أحداثه.</p><div class="mmyr">${MM_HAS.map(x=>`<button type="button" class="chip ${x===now?'on':''}" data-act="mm_open" data-v="ab" data-m="${x}">${esc(MS_MN[x])}</button>`).join('')}</div></div>`}
function msListHTML(){const st=msState(),C=msCfg(),off=msOff();
 const row=(o,dn)=>`<div class="msrow${dn?' dn':''}"><span class="msri">${o.s.ic}</span><span class="msrt"><b>${esc(o.s.n)}</b><small>${esc(msHj(o))} · ${msG(o.start)}${dn?' · '+MS_DNOTE:''}</small></span><span class="msrd">${msLeft(o.days,o.now)}</span></div>`;
 const seen=new Set(),L=[...st.act.map(o=>Object.assign({},o,{days:0,now:o.len>1})),...st.up].filter(o=>!seen.has(o.s.id)&&seen.add(o.s.id));
 return `<p class="spnote">المواسم التي ورد فضلها والطاعات فيها، مرتبة بالأقرب.</p>
 <div class="card"><b class="msrh">🗓 المواسم القادمة</b>${L.map(o=>row(o)).join('')}</div>
 <details class="c"><summary>مناسبات تُعرض تاريخاً فقط</summary>${st.dates.map(o=>row(o,1)).join('')}</details>
 <div class="card"><b>ضبط التاريخ</b><p class="spnote" style="margin:4px 0 8px">التاريخ بتقويم أم القرى. إذا ثبت دخول الشهر عندك بيوم مختلف فعدّله هنا. اليوم عندك: ${msH(Date.now()).d} ${MS_MN[msH(Date.now()).m]}.</p>
  <div class="easeg msoff">${[[1,'يوم قبل'],[0,'كما هو'],[-1,'يوم بعد']].map(([v,l])=>`<button type="button" class="${off===v?'on':''}" data-act="ms_off" data-v="${v}">${l}</button>`).join('')}</div>
  <label class="pchk" style="margin-top:10px"><input type="checkbox" id="ms_home" ${C.home?'checked':''}> سطر الموسم تحت التاريخ في الرئيسية</label>
  <label class="pchk"><input type="checkbox" id="ms_push" ${C.push?'checked':''}> تنبيه قبل الموسم بثلاثة أيام وليلة دخوله</label></div>`}
function sheetMs(){openSheet(`<div class="hd"><h2>🌙 مواسم الخيرات</h2><button class="ib" data-act="close">${ic('x')}</button></div>${msListHTML()}`)}
/* الربط بالتطبيق */
{const _h=heroHTML;heroHTML=function(){let h=_h.apply(this,arguments);try{const l=msLine();if(l){const i=h.indexOf('<div class="hj">');if(i>=0){const j=h.indexOf('</div>',i)+6;h=h.slice(0,j)+l+h.slice(j)}else{const g=h.indexOf('<div class="gd">');if(g>=0){const j=h.indexOf('</div>',g)+6;h=h.slice(0,j)+l+h.slice(j)}}}}catch(e){}return h}}
{const _g=grSp;grSp=function(){const h=_g.apply(this,arguments);try{return msCard()+h}catch(e){return h}}}
{const _p=growPush;growPush=function(out,now){_p.apply(this,arguments);try{if(!msCfg().push)return;const st=msState(now);
 st.up.filter(o=>o.days<=10).forEach(o=>{const yr=o.hy||'';
  const pre=pushAt(o.start-3*DAY,20);if(o.days>=3&&pre>now-600e3)out.push({k:'c:ms:pre:'+o.s.id+':'+yr,cat:'imp',at:pre,exp:o.start,t:o.s.ic+' '+o.s.n+' بعد ثلاثة أيام',b:'مواسم الخيرات: استعدّ له من الآن',u:'/?go=spr.mws'});
  const eve=pushAt(o.start-DAY,19);if(eve>now-600e3)out.push({k:'c:ms:eve:'+o.s.id+':'+yr,cat:'imp',at:eve,exp:o.start+DAY,t:o.s.ic+' غداً '+o.s.n,b:(o.s.deeds||[]).slice(0,3).map(x=>x[2]).join(' · '),u:'/?go=spr.mws'})})}catch(e){}}}
Object.assign(A,{
 ms_go:()=>{closeSheet();S.grSec='sp';A.tab({t:'grow'})},
 ms_all:()=>sheetMs(),
 mm_open:d=>sheetMm(d.v,d.m),
 mm_tpn:()=>{S.mpAlt=(S.mpAlt||0)+1;const e=$('.mmtp');if(e)e.outerHTML=mmTipCard()},
 mm_tpd:()=>{const r=mmTip();if(!r)return;const D=mmTpLog(),k=grD();if(D[k]===r.x.t)delete D[k];else D[k]=r.x.t;Object.keys(D).sort().slice(0,-90).forEach(q=>delete D[q]);prefsSave();const e=$('.mmtp');if(e)e.outerHTML=mmTipCard();if(D[k])toast('تقبّل الله منك')},
 ms_off:d=>{msCfg().off=+d.v;MS_ST=null;prefsSave();if($('#sheet.on'))sheetMs();render();toast(+d.v===0?'التاريخ بتقويم أم القرى':'عُدّل التاريخ يوماً')},
 ms_cfg:()=>{const C=msCfg(),a=$('#ms_home'),b=$('#ms_push');if(a)C.home=a.checked;if(b)C.push=b.checked;prefsSave();render()}
});
document.addEventListener('change',e=>{const id=e.target&&e.target.id;if(id==='ms_home'||id==='ms_push')A.ms_cfg()});
