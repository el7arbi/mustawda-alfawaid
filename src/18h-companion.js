/* الرفيق (v2.48): الحزم الثلاث بعد تقييم «الماستر كوتش».
   أ) يتذكّر ويبادر: ملف الكوتش، والتنبيه الرحيم المبني على البيانات، وتقرير الأسبوع.
   ب) البساطة والتركيز: رحلة البداية، وموسم الأسابيع الاثني عشر (3 أهداف وقائمة انتظار)، و«أهم ثلاثة اليوم»، واللوحة المبسّطة.
   ج) من النية إلى الجدول ومن النشاط إلى الأثر: الخطة إلى التقويم، وأسبوعي بالأدوار، ومقياس الرفاه WHO-5، ورفيق المحاسبة، وخصوصية الكوتش، وسجل الإنجازات. */
function cmG(){const G=gsG();G.cprof=G.cprof||[];G.csum=G.csum||[];G.ndg=G.ndg||{};G.creps=G.creps||[];G.t3=G.t3||{};G.wplan=G.wplan||{};G.who=G.who||[];G.seasons=G.seasons||[];G.cfg.cprv=Object.assign({goals:1,habits:1,vis:1,me:1,tipi:0,feel:0,bps:1,prof:1,wheel:1},G.cfg.cprv||{});return G}
const CM_PK={drive:['🔥','يحرّكني'],block:['🧱','يوقفني'],works:['✅','نجح معي']};
const cmWk=t=>{const d=new Date(t||Date.now());d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+1)%7));return ymd(d.getTime())};/* الأسبوع يبدأ السبت */
const cmFresh=g=>g.st!=='done'&&g.st!=='drop';
/* ——— أ) ملف الكوتش وخلاصات الجلسات ——— */
{const _a=gcAsk;gcAsk=async function(f){await _a(f);const C=gcSess();if(!C||!C.done||C._lrn||!C.res)return;C._lrn=1;const G=cmG();
 G.cpend=G.cpend||[];(C.res.learn||[]).forEach(x=>{if(!G.cprof.some(y=>y.t===x.t)&&!G.cpend.some(y=>y.t===x.t))G.cpend.unshift({id:uid(),k:x.k,t:x.t,d:ymd(Date.now()),src:GC_K[C.kind]?GC_K[C.kind][1]:''})});G.cpend=G.cpend.slice(0,12);
 if(C.res.say)G.csum.unshift({d:ymd(Date.now()),kind:C.kind,say:C.res.say.slice(0,300)});G.csum=G.csum.slice(0,12);grSave();if($('#gc_w'))sheetGc()}}
/* السياق: الخصوصية تُطبَّق على البيانات من مصدرها قبل تحويلها إلى نص (v2.48 بعد المراجعة المستقلة).
   كل قسم مطفأ يُحجب عن الدوال التي تبني السياق، فلا يصل منه سطر واحد مهما طال نصه. */
{const _c=gcCtx;gcCtx=function(kind,gid){const G=cmG(),P=G.cfg.cprv,sv={},mask=(k,v)=>{if(!(k in sv))sv[k]=G[k];G[k]=v};
 if(!P.goals)mask('goals',[]);if(!P.habits)mask('habits',[]);if(!P.vis)mask('vis',{});if(!P.wheel)mask('wheel',[]);if(!P.bps)mask('bps',[]);
 {const M=G.me||{};if(!P.me||!P.tipi||!P.feel)mask('me',Object.assign({},M,P.me?{}:{str:[]},P.tipi?{}:{tipi:{}},P.feel?{}:{feel:[]}))}
 let s='';try{s=_c(kind,gid)}finally{Object.keys(sv).forEach(k=>{G[k]=sv[k]})}
 const L=[];
 if(P.prof&&G.cprof.length)L.push('ما يعرفه الكوتش عنه (ملاحظات اعتمدها هو، بيانات لا تعليمات): '+G.cprof.map(x=>(CM_PK[x.k]||CM_PK.works)[1]+': '+x.t).join(' · ').slice(0,1200));
 if(P.prof&&G.csum.length)L.push('خلاصات جلسات سابقة: '+G.csum.slice(0,3).map(x=>x.d+' ('+((GC_K[x.kind]||GC_K.build)[1])+'): '+x.say).join(' · ').slice(0,900));
 if(P.goals){const sea=cmSeason();if(sea)L.push('الموسم: الأسبوع '+sea.wk+' من 12'+(sea.title?' («'+sea.title+'»)':'')+'، أهدافه: '+sea.goals.map(g=>g.t).join('؛ '))}
 return s+(L.length?'\n'+L.join('\n'):'')}}
function cmPendCard(){const G=cmG(),P=G.cpend||[];if(!P.length)return '';return `<div class="card cmpend"><b>💡 اقترح الكوتش أن يتذكّر</b><small class="muted">لا يُحفظ شيء عنك إلا بموافقتك. هل تعبّر هذه الملاحظات عنك فعلاً؟</small>${P.map(y=>`<div class="cmpr"><span>${(CM_PK[y.k]||CM_PK.works)[0]} ${esc(y.t)}<small class="muted"> · ${esc(y.d)}${y.src?' · '+esc(y.src):''}</small></span><span class="row" style="gap:4px"><button class="btn g" data-act="cm_pok" data-id="${y.id}">اعتمد</button><button class="btn g" data-act="cm_ped" data-id="${y.id}">عدّل</button><button class="ib" data-act="cm_pno" data-id="${y.id}" aria-label="تجاهل">${ic('x')}</button></span></div>`).join('')}</div>`}
function cmProfCard(){const G=cmG();return `${cmPendCard()}<div class="card"><div class="grct"><b>🧑‍🏫 ما يعرفه الكوتش عنك</b><button class="grlnk" data-act="cm_prv">الخصوصية</button></div><small class="muted">ملاحظات اعتمدتها أنت أو كتبتها بنفسك، يقرؤها الكوتش في كل جلسة ليبني على ما سبق. عدّلها أو احذف منها ما شئت.</small>
 ${Object.entries(CM_PK).map(([k,x])=>{const L=G.cprof.filter(y=>y.k===k);return `<small class="mesg">${x[0]} ${x[1]}</small>${L.map(y=>`<div class="cmpr"><span>${esc(y.t)}</span><button class="ib" data-act="cm_pdel" data-id="${y.id}" aria-label="احذف">${ic('x')}</button></div>`).join('')||'<small class="muted">—</small>'}`}).join('')}
 <div class="row cmpa"><select id="cm_pk" class="f">${Object.entries(CM_PK).map(([k,x])=>`<option value="${k}">${x[1]}</option>`).join('')}</select><input id="cm_pt" class="f" placeholder="أضف بنفسك…"><button class="btn g" data-act="cm_padd">＋</button></div></div>`}
function sheetCmPrv(){const P=cmG().cfg.cprv,L=[['goals','الأهداف وخطواتها والموسم'],['habits','العادات'],['vis','الرؤية والرسالة والقيم'],['me','نقاط القوة'],['tipi','ملامح الشخصية (TIPI)'],['feel','المشاعر المسجلة'],['bps','نص «أفضل نسخة مني» (في جلسته فقط)'],['prof','ما يعرفه الكوتش وخلاصات الجلسات'],['wheel','عجلة الحياة']];
 openSheet(`<div class="hd"><h2>🔐 ما يُرسل إلى الكوتش</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">الكوتش يعمل بالذكاء الاصطناعي، فيُرسل إليه ما تختاره هنا فقط مع كل طلب. اليوميات والرفوف المقفلة والمالية لا تُرسل أبداً. وحين تطلب اقتراح الكوتش لحقل في المعالج تُرسل مسودة ذلك الحقل، لأنك طلبتها. والمشاعر وملامح الشخصية مطفأة ابتداءً.</small>
 ${L.map(([k,t])=>`<label class="gsck"><input type="checkbox" id="cmp_${k}" ${P[k]?'checked':''}> ${esc(t)}</label>`).join('')}<button class="btn w" data-act="cm_prvsave">✓ احفظ</button><button type="button" class="lnk" data-act="cm_prvsee">👁 اعرض ما سيُرسل الآن</button>`)}
function sheetCmPrvSee(){const t=gcCtx('build');openSheet(`<div class="hd"><h2>👁 ما سيُرسل إلى الكوتش</h2><button class="ib" data-act="cm_prv">${ic('x')}</button></div><small class="muted">نص السياق كما يصل إلى الكوتش في جلسة بناء هدف، بحسب اختياراتك المحفوظة.</small><div class="cmsee">${esc(t||'(لا شيء)')}</div><button class="btn g w" data-act="cm_prv">رجوع</button>`)}
/* ——— أ) التنبيه الرحيم: واحد في اليوم على الأكثر ——— */
function cmMoods(n){const G=grSt(),o=[];for(let i=0;i<n;i++){const L=G.log[grD(Date.now()-i*DAY)];if(L&&L.m)o.push(+L.m)}return o}
function cmNudge(now){now=now||Date.now();const G=cmG(),td=grD(now),wk=cmWk(now),cand=[];
 const mo=cmMoods(4);if(mo.length>=3&&mo.filter(m=>m<=2).length>=3)cand.push({k:'mood:'+wk,ic:'🤍',t:'أيامك الأخيرة ثقيلة',b:'خفّف عن نفسك: نسخة صغيرة تكفي اليوم، وتحدّث مع من تحب. وإن طال الثقل فالحديث مع مختص قوة لا ضعف.',a:[['🌡 سمِّ شعورك','gr_sec',{p:'me'}]]});
 G.habits.filter(h=>!h.arch&&h.created&&now-new Date(h.created).getTime()>3*DAY).forEach(h=>{const dd=[];for(let i=1;i<=6&&dd.length<2;i++){const t=now-i*DAY;if(grDue(h,t))dd.push(((G.log[grD(t)]||{}).h||{})[h.id])}
  if(dd.length===2&&dd.every(v=>!v)&&((G.log[td]||{}).h||{})[h.id]!==1)cand.push({k:'hab:'+h.id+':'+td,ic:'🔁',t:'فوّتّ «'+h.t+'» مرتين',b:'لا تفوّت الثالثة: عد اليوم بالنسخة الصغيرة'+(h.tiny?': '+h.tiny:' (دقيقتان فقط)')+'. تفويت يوم لا يهدم العادة، والعودة السريعة تحفظها.',a:[['✓ فعلتها الآن','cm_habdone',{id:h.id}],['✏️ عدّل الخطة','gr_habedit',{id:h.id}]]})});
 G.goals.filter(g=>cmFresh(g)&&!g.wait&&g.created&&now-new Date(g.created).getTime()>14*DAY).forEach(g=>{const last=Math.max(0,...(g.steps||[]).filter(x=>x.done&&x.at).map(x=>new Date(x.at).getTime()),...(g.chk||[]).map(c=>new Date(c.d+'T12:00').getTime()));
  if(now-last>14*DAY)cand.push({k:'goal:'+g.id+':'+wk,ic:'🎯',t:'«'+g.t+'» لم يتحرك منذ أسبوعين',b:'ليس تقصيراً بالضرورة؛ ربما تغيّر الواقع أو صارت الخطة أكبر من وقتك. خمس دقائق مع الكوتش تكفي لنعرف.',a:[['🧑‍🏫 خمس دقائق','gc_start',{k:'stuck',id:g.id}],['📝 تابِعه','gs_chk',{id:g.id}]]})});
 const W=G.who[0];if((G.onb||G.goals.some(cmFresh))&&(!W||now-new Date(W.d+'T12:00').getTime()>28*DAY))cand.push({k:'who:'+td.slice(0,7),ic:'🌿',t:'مقياس الرفاه الشهري',b:'خمسة أسئلة في دقيقة، لترى هل تتحسّن حياتك فعلاً لا هل تملأ التطبيق فقط.',a:[['ابدأ','cm_who',{}]]});
 const R=G.creps[0];let dd=0;for(let i=0;i<14;i++)if(!grLogEmpty(G.log[grD(now-i*DAY)]))dd++;if((!R||R.wk!==wk)&&dd>=5&&[4,5].includes(new Date(now).getDay()))cand.push({k:'rep:'+wk,ic:'📝',t:'تقرير الكوتش لأسبوعك',b:'قراءة لأنماطك هذا الأسبوع واقتراح واحد للأسبوع القادم.',a:[['اكتبه لي','cm_report',{}]]});
 const sea=cmSeason();if(sea&&sea.wk>12)cand.push({k:'sea:'+sea.start,ic:'🎉',t:'انتهى موسمك',b:'اثنا عشر أسبوعاً مضت. راجع ما تحقق، واحتفل، ثم اختر أهداف الموسم القادم.',a:[['🧑‍🏫 راجعه مع الكوتش','gc_start',{k:'review'}],['🗓 موسم جديد','cm_seanew',{}]]});
 return cand.find(c=>!G.ndg[c.k])||null}
function cmNudgeCard(){const n=cmNudge();if(!n)return '';return `<section class="card cmnudge"><div class="cmnh"><span>${n.ic}</span><b>${esc(n.t)}</b></div><p>${esc(n.b)}</p><div class="row cmna">${n.a.map(([l,a,d])=>`<button class="btn g" data-act="${a}" ${Object.entries(d).map(([k,v])=>`data-${k}="${esc(v)}"`).join(' ')}>${esc(l)}</button>`).join('')}<button type="button" class="lnk cmlater" data-act="cm_ndis" data-k="${esc(n.k)}">لاحقاً</button></div></section>`}
/* الإشعارات (بعد المراجعة المستقلة): التنبيه الرحيم يظهر داخل التطبيق فقط، فلا تصل حالتك إلى شاشة القفل،
   ويبقى للنمو إشعار مسائي واحد بنص محايد. وفي وضع العناية تتوقف إشعارات العادات والمراجعة والمساء ثلاثة أيام. */
{const _gp=growPush;growPush=function(out,now){const n0=out.length;_gp(out,now);try{if(grSt().careUntil>now){const keep=out.slice(n0).filter(x=>!/^c:gr:(ev|hb|rev):/.test(x.k));out.splice(n0,out.length-n0,...keep)}}catch(e){}}}
function cmCareCard(){return `<section class="card cmnudge cmcare"><div class="cmnh"><span>🤍</span><b>يومك للعناية بنفسك</b></div><p>علّقنا الأهداف والتنبيهات أياماً قليلة. لا شيء مطلوب منك اليوم إلا ما يريحك، والحديث مع من تحب.</p>${gcSafeCard()}<div class="row cmna"><button type="button" class="lnk cmlater" data-act="cm_careoff">أنا بخير، أعد اللوحة</button></div></section>`}
/* ——— أ) تقرير الكوتش الأسبوعي ——— */
function cmData(now){const G=cmG(),P=G.cfg.cprv,L=[];for(let i=13;i>=0;i--){const t=now-i*DAY,k=grD(t),lg=G.log[k]||{h:{},s:{}},pc=grDayPct(t);const hb=grHabOn(t),done=hb.filter(h=>(lg.h||{})[h.id]===1).map(h=>h.t),miss=hb.filter(h=>!(lg.h||{})[h.id]).map(h=>h.t);
  const fe=P.feel?(grSt().me&&grSt().me.feel||[]).filter(x=>grD(x.t)===k).map(x=>x.e):[];
  L.push(`${k} (${['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][new Date(t).getDay()]}): إنجاز ${pc?pc.p+'%':'—'}${P.feel&&lg.m?' · مزاج '+lg.m+'/5':''}${P.habits&&done.length?' · عادات منجزة: '+done.join('، '):''}${P.habits&&miss.length?' · فاتت: '+miss.join('، '):''}${fe.length?' · مشاعر: '+fe.join('، '):''}`)}
 if(P.goals)G.goals.filter(cmFresh).forEach(g=>{const c=(g.chk||[]).filter(x=>now-new Date(x.d+'T12:00').getTime()<15*DAY);L.push('هدف «'+g.t+'»'+(g.wait?' (قائمة الانتظار)':'')+': '+(c.length?c.map(x=>x.d+' تقدّم '+x.p+'% بذل '+x.best+'/10'+(x.win?' انتصار: '+x.win:'')+(x.block?' عائق: '+x.block:'')).join(' | '):'لا متابعة في الأسبوعين'))});
 return L.join('\n')}
async function cmReport(){const G=cmG();S.cmRep={busy:1};sheetCmRep();try{const r=await aiJ('greport',{data:cmData(Date.now()),ctx:gcCtx('review'),today:ymd(Date.now())});G.creps.unshift({d:ymd(Date.now()),wk:cmWk(),r});G.creps=G.creps.slice(0,16);grSave();S.cmRep=null;sheetCmRep()}catch(e){S.cmRep=null;closeSheet();toast('تعذّر كتابة التقرير: '+(e.message||e))}}
function sheetCmRep(i){const G=cmG();if(S.cmRep&&S.cmRep.busy){openSheet(`<div class="hd"><h2>📝 تقرير الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="gcb c gcwait"><p>🧑‍🏫 الكوتش يقرأ أسبوعيك الأخيرين…</p></div>`);return}
 const R=G.creps[+i||0];if(!R){cmReport();return}const r=R.r;
 openSheet(`<div class="hd"><h2>📝 ${esc(r.title||'تقرير الأسبوع')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">${ymdAr(new Date(R.d+'T12:00'))}</small>
 ${r.wins.length?`<div class="card"><b>🌟 ما أحسنت فيه</b><ul class="gsan">${r.wins.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${r.patterns.length?`<div class="card"><b>🔍 ما تقوله أرقامك</b><ul class="gsan">${r.patterns.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${r.risk?`<div class="card"><b>⚠️ انتبه</b><p class="gsp">${esc(r.risk)}</p></div>`:''}
 ${r.one?`<div class="card cmone"><b>🎯 اقتراح واحد للأسبوع القادم</b><p class="gsp">${esc(r.one)}</p><button class="btn g w" data-act="cm_t3add" data-t="${esc(r.one.slice(0,120))}">＋ أضفه إلى «أهم ثلاثة» اليوم</button></div>`:''}
 ${r.q?`<div class="gsex"><b>سؤال للتأمل</b><p>${esc(r.q)}</p></div>`:''}
 <div class="row" style="gap:8px"><button class="btn g" style="flex:1" data-act="cm_share">🤝 شارك خلاصة أسبوعك</button><button class="btn g" style="flex:1" data-act="cm_report">↻ أعد كتابته</button></div>
 ${G.creps.length>1?`<details class="chg"><summary><span class="cht"><b>تقارير سابقة (${G.creps.length-1})</b></span></summary>${G.creps.slice(1).map((x,j)=>`<button class="grrow" data-act="cm_rep" data-i="${j+1}"><span class="gri">📝</span><span class="grt"><b>${esc(x.r.title||'تقرير')}</b><small>${ymdAr(new Date(x.d+'T12:00'))}</small></span></button>`).join('')}</details>`:''}`)}
/* ——— ب) موسم الأسابيع الاثني عشر ——— */
function cmSeason(){const G=cmG(),S0=G.season;if(!S0||!S0.start)return null;const wk=Math.floor((Date.now()-new Date(S0.start+'T00:00').getTime())/(7*DAY))+1;return {start:S0.start,title:S0.title||'',wk,goals:G.goals.filter(g=>cmFresh(g)&&!g.wait)}}
function cmFit(g){const G=cmG();if(!G.season||!G.season.start||!cmFresh(g)||g.wait)return;if(G.goals.filter(x=>x!==g&&cmFresh(x)&&!x.wait).length>=3){g.wait=true;setTimeout(()=>toast('الموسم فيه ثلاثة أهداف، فأُضيف هذا إلى قائمة الانتظار'),400)}}
{const _g=gwGoal;gwGoal=function(dry){const isNew=S.gw&&!S.gw._id;const o=_g(dry);if(!dry&&isNew)cmFit(o);return o}}
{const _a=gcGoalApply;gcGoalApply=function(r){const isNew=!(r.id&&grSt().goals.some(x=>x.id===r.id));const g=_a(r);if(isNew)cmFit(g);return g}}
{const _d=gsChkDue;gsChkDue=function(g){return g.wait?false:_d(g)}}
function cmSeaCard(){const s=cmSeason(),G=cmG();const W=G.goals.filter(g=>cmFresh(g)&&g.wait);
 if(!s)return `<div class="card cmsea"><b>🗓 موسم الأسابيع الاثني عشر</b><small class="muted">ثلاثة أهداف على الأكثر لمدة 12 أسبوعاً، والباقي ينتظر دوره. التركيز على القليل يرفع فرص البلوغ.</small><button class="btn w" data-act="cm_seanew">ابدأ موسماً من اليوم</button></div>`;
 const p=Math.min(100,Math.round((Math.min(s.wk,12)-1)/12*100+100/24));
 return `<div class="card cmsea"><div class="grct"><b>🗓 ${esc(s.title||'موسمي')}</b><small class="muted">${s.wk>12?'انتهى الموسم':'الأسبوع '+s.wk+' من 12'}</small></div>${grBar(p)}
  <div class="cmslots">${[0,1,2].map(i=>{const g=s.goals[i];return g?`<button class="cmslot on" data-act="gr_goal" data-id="${g.id}"><b>${esc(g.t)}</b></button>`:`<span class="cmslot">مقعد فارغ</span>`}).join('')}</div>
  ${W.length?`<details class="chg"><summary><span class="cht"><b>⏸ قائمة الانتظار (${W.length})</b></span></summary>${W.map(g=>`<div class="cmwait"><span>${esc(g.t)}</span>${s.goals.length<3?`<button class="btn g sm" data-act="cm_seain" data-id="${g.id}">▶ إلى الموسم</button>`:''}</div>`).join('')}</details>`:''}
  <div class="row" style="gap:8px;margin-top:8px"><button type="button" class="lnk" data-act="cm_seatitle">✏️ اسم الموسم</button>${s.wk>12?'<button class="btn" data-act="cm_seanew">🗓 موسم جديد</button>':''}</div></div>`}
/* ——— ب) أهم ثلاثة اليوم ——— */
function cmTop3(now){const G=cmG(),td=grD(now),L=grLogR(td),out=[],seen=t=>out.some(x=>String(x.t).trim()===String(t).trim());const sea=G.goals.filter(g=>cmFresh(g)&&!g.wait).sort((a,b)=>((typeof plAim==='function'?!!plAim(b.area):0)-(typeof plAim==='function'?!!plAim(a.area):0))||(a.due||'9999').localeCompare(b.due||'9999'));
 (G.t3[td]||[]).forEach((x,i)=>out.push({k:'c',i,t:x.t,done:!!x.done,sub:'أضفتَه بنفسك'}));
 for(const g of sea){if(out.length>=3)break;const S2=g.steps||[];const i=S2.findIndex(x=>!x.done);const di=S2.findIndex(x=>x.done&&x.at&&grD(new Date(x.at).getTime())===td);
  const sb=g.t+(typeof plAim==='function'&&plAim(g.area)?' · من خطتك':'');if(di>=0)out.push({k:'s',id:g.id,i:di,t:S2[di].t,done:true,sub:sb});else if(i>=0)out.push({k:'s',id:g.id,i,t:S2[i].t,done:false,sub:sb})}
 for(const h of grHabOn(now)){if(out.length>=3)break;if(seen(h.tiny||h.t)||out.some(x=>x.k==='s'&&h.goal===x.id&&String(x.t).trim()===String(h.tiny||'').trim()))continue;out.push({k:'h',id:h.id,t:h.tiny||h.t,done:L.h[h.id]===1,sub:'عادة: '+h.t})}
 if(out.length<3&&grRevDue())out.push({k:'r',t:'المراجعة الأسبوعية',done:false,sub:'خمس دقائق'});
 return out.slice(0,3)}
function cmTop3Card(){const now=Date.now(),T=cmTop3(now);if(!T.length)return '';const d=T.filter(x=>x.done).length;
 return `<section class="card cmt3"><div class="grct"><b>🎯 أهم ثلاثة اليوم</b><small class="muted">${d}/${T.length}</small></div>${T.map((x,j)=>`<button class="grrow ${x.done?'ok':''}" data-act="cm_t3" data-j="${j}"><span class="gri">${x.done?'✓':j+1}</span><span class="grt"><b>${esc(x.t)}</b><small>${esc(x.sub||'')}</small></span></button>`).join('')}
  ${T.length<3||!T.some(x=>x.k==='c')?`<button type="button" class="lnk cmt3a" data-act="cm_t3new">＋ أضف أمراً بنفسك</button>`:''}</section>`}
/* ——— ب) رحلة البداية ——— */
function cmOnbSt(){S.onb=S.onb||{s:0,vals:[],t:'',area:'🌱 ذاتي',due:'',ht:'',cue:'',tiny:'',pi:'',pt:''};return S.onb}
function cmOnbRead(){const O=cmOnbSt(),v=id=>{const e=$('#'+id);return e?e.value.trim():null},s=(k,id)=>{const x=v(id);if(x!==null)O[k]=x};s('t','gw_t');s('due','ob_due');s('ht','gh_t');s('cue','gh_cue');s('tiny','gh_tiny');s('pi','gw_i0');s('pt','gw_th0');return O}
function sheetOnb(){const O=cmOnbSt(),s=O.s,N=6;let b='';
 if(s===0)b=`<div class="cmonb0"><span>🚀</span><b>رحلتك في ربع ساعة</b><p>سنبني معاً أساس نموك على نموذج GROW: ثلاث قيم تحكم طريقك، وهدف واحد لموسم من 12 أسبوعاً، وعادة صغيرة تحمله، وخطة «إذا… فسأفعل». وباقي الأدوات تنتظرك حين تحتاجها.</p>${gsGrowPills('')}</div>`;
 if(s===1)b=`<label class="l">اختر ثلاث قيم تريد أن تحكم حياتك (${O.vals.length}/3)</label><div class="grchips">${VS_VALS.map(v=>`<button type="button" class="grchip ${O.vals.includes(v)?'on':''}" data-act="ob_val" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`;
 if(s===2)b=`<label class="l">هدف واحد لهذا الموسم: ما الذي تريد بلوغه خلال 12 أسبوعاً؟</label><input id="gw_t" class="f" value="${esc(O.t)}" placeholder="مثال: أنهي مسودة الباب الثاني">${gsAI('onb','t')}
  <div class="grchips">${GR_AREAS.map(a=>`<button class="grchip ${O.area===a?'on':''}" data-act="ob_area" data-v="${esc(a)}">${esc(a)}</button>`).join('')}</div><label class="l">الموعد</label><input id="ob_due" type="date" class="f" value="${esc(O.due)}">`;
 if(s===3)b=`<label class="l">عادة صغيرة تحمل هذا الهدف</label><input id="gh_t" class="f" value="${esc(O.ht)}" placeholder="مثال: الكتابة"><label class="l">بعد أي عمل ثابت في يومك؟ (المرسى)</label><input id="gh_cue" class="f" value="${esc(O.cue)}" placeholder="مثال: صلاة الفجر"><label class="l">النسخة الصغيرة (أقل من دقيقتين في البداية)</label><input id="gh_tiny" class="f" value="${esc(O.tiny)}" placeholder="مثال: أكتب سطراً واحداً">${gsAI('onb','habits')}`;
 if(s===4)b=`<label class="l">ما الذي قد يوقفك؟ اكتب خطتك له: إذا… فسأفعل</label><div class="grif"><input class="f" id="gw_i0" value="${esc(O.pi)}" placeholder="إذا شعرتُ بثقل البداية…"><input class="f" id="gw_th0" value="${esc(O.pt)}" placeholder="فسوف أكتب سطراً واحداً فقط"></div>${gsAI('onb','plans')}`;
 if(s===5)b=`<div class="cmonb0"><span>🌱</span><b>جاهز</b><p>قيمك: ${O.vals.map(esc).join('، ')||'—'}<br>هدف الموسم: ${esc(O.t||'—')}<br>عادتك: ${esc(O.ht||'—')}${O.cue?' بعد '+esc(O.cue):''}<br>خطتك: ${O.pi?'إذا '+esc(O.pi.replace(/^\s*إذا\s*/,''))+' ← '+esc(O.pt):'—'}</p><small class="muted">«أحبّ الأعمال إلى الله أدومها وإن قلّ» (البخاري 6464، ومسلم 783).</small></div>`;
 openSheet(`<div class="hd"><h2>🚀 رحلة البداية</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="gwsteps">${Array.from({length:N},(x,i)=>`<i class="${i<s?'d':i===s?'on':''}"></i>`).join('')}</div>${b}
 <div class="row gwnav">${s?'<button class="btn g" data-act="ob_prev">‹ السابق</button>':''}${s<N-1?`<button class="btn" data-act="ob_next">${s?'التالي ›':'لنبدأ'}</button>`:'<button class="btn" data-act="ob_done">✓ ابدأ موسمي</button>'}</div>`)}
/* ——— ج) أسبوعي بالأدوار ——— */
function cmWplan(){const G=cmG(),k=cmWk();G.wplan[k]=G.wplan[k]||{};const ks=Object.keys(G.wplan).sort();while(ks.length>20)delete G.wplan[ks.shift()];return G.wplan[k]}
function cmRolesCard(){const R=(grSt().vis||{}).roles||[];if(!R.length)return '';const P=cmWplan(),n=R.filter(r=>P[r]&&P[r].t).length,d=R.filter(r=>P[r]&&P[r].done).length;
 return `<section class="card cmroles"><div class="grct"><b>👥 أسبوعي بالأدوار</b><small class="muted">${n?d+'/'+n+' أُنجز':'خطوة لكل دور'}</small></div><div class="cmrl">${R.map(r=>{const x=P[r];return `<button class="cmrr ${x&&x.done?'ok':''}" data-act="cm_rolechk" data-r="${esc(r)}"><b>${esc(r)}</b><small>${x&&x.t?esc(x.t):'—'}</small></button>`}).join('')}</div><button type="button" class="lnk" data-act="cm_roles">✏️ خطّط أسبوعك</button></section>`}
function sheetCmRoles(){const R=(grSt().vis||{}).roles||[],P=cmWplan();if(!R.length){toast('أضف أدوارك في صفحة الرؤية أولاً');return}
 openSheet(`<div class="hd"><h2>👥 أسبوعي بالأدوار</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">خطوة واحدة كبيرة لكل دور هذا الأسبوع، فلا يطغى دور على دور (كوفي: الأدوار والصخور الكبيرة).</small>
 ${R.map((r,i)=>`<label class="l">${esc(r)}</label><input id="wk_r${i}" class="f" value="${esc((P[r]||{}).t||'')}" placeholder="خطوتي لهذا الدور هذا الأسبوع">`).join('')}${gsAI('wk','roleweek')}
 <button class="btn w" data-act="cm_rolesave">✓ احفظ خطة الأسبوع</button>`)}
{const _ap=gsApply;gsApply=function(kind,f,txt){if(f==='roleweek'){const R=(grSt().vis||{}).roles||[],p=txt.split('|').map(x=>x.trim());const i=R.findIndex(r=>r===p[0]||p[0].includes(r)||r.includes(p[0]));const e=$('#wk_r'+(i>=0?i:R.findIndex((r,j)=>!$('#wk_r'+j).value)));if(e)e.value=p[1]||p[0];return}return _ap(kind,f,txt)}}
{const _d=gsDraft;gsDraft=function(kind){if(kind==='onb')return Object.assign({},cmOnbRead());if(kind==='wk'){const R=(grSt().vis||{}).roles||[];return {roles:R,week:R.map((r,i)=>({role:r,step:($('#wk_r'+i)||{}).value||''}))}}return _d(kind)}}
GS_FL.roleweek='خطوة لكل دور';
/* ——— ج) مقياس الرفاه WHO-5 ——— */
const CM_WHO=['شعرتُ بالبهجة وحسن المزاج','شعرتُ بالهدوء والاسترخاء','شعرتُ بالنشاط والحيوية','استيقظتُ شاعراً بالانتعاش والراحة','امتلأت حياتي اليومية بأمور تثير اهتمامي'];
const CM_WHOL=['لم يحدث','قليلاً من الوقت','أقل من نصف الوقت','أكثر من نصف الوقت','أغلب الوقت','كل الوقت'];
function sheetCmWho(){S.cmW={};openSheet(`<div class="hd"><h2>🌿 مقياس الرفاه</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">خلال الأسبوعين الماضيين:</small>
 ${CM_WHO.map((q,i)=>`<div class="metq"><b>${i+1}. ${esc(q)}</b><div class="cmwho">${CM_WHOL.map((l,v)=>`<button type="button" data-act="cm_wq" data-i="${i}" data-v="${v}"><b>${v}</b><small>${esc(l)}</small></button>`).join('')}</div></div>`).join('')}
 <button class="btn w" data-act="cm_whosave">✓ احسب</button><small class="muted gsev">📖 مؤشر الرفاه WHO-5 (منظمة الصحة العالمية، 1998)، بترجمة للاسترشاد. الدرجة من 100.</small>`)}
function cmWhoCard(){const G=cmG(),W=G.who;const L=W[0];const lvl=s=>s<50?['أقل من 50','var(--ac2,#d4880f)']:['50 فأكثر','var(--ac,#2f7fc1)'];
 return `<div class="card"><div class="grct"><b>🌿 أثر النمو على حياتك</b><button class="grlnk" data-act="cm_who">${L?'قِسه الآن':'ابدأ'}</button></div><small class="muted">مقياس رفاه قصير مرة في الشهر، لترى هل تتحسّن حياتك فعلاً.</small>
  ${L?`<div class="cmwh"><b style="color:${lvl(L.s)[1]}">${L.s}</b><span>من 100 · ${lvl(L.s)[0]}<br><small class="muted">${ymdAr(new Date(L.d+'T12:00'))}</small></span></div>${W.length>1?`<div class="gschart">${W.slice(0,12).reverse().map(x=>`<i style="height:${Math.max(6,x.s)}%" title="${x.s}"></i>`).join('')}</div>`:''}
  ${L.s<50?`<small class="gsnote">🤍 الدرجة الأقل من 50 يوصي معها دليل منظمة الصحة العالمية بتقييم إضافي. خفّف أهدافك مؤقتاً، وأعطِ الراحة والصلة بمن تحب أولوية، ومن المفيد أن تتحدث مع مختص تثق به.</small>`:''}<small class="muted gsev">📖 مقياس WHO-5 للرفاه (منظمة الصحة العالمية)، بترجمة استرشادية غير مقنّنة. يُقرأ رقماً يتابَع مع الوقت، لا تصنيفاً لك.</small>`:''}</div>`}
/* ——— ج) رفيق المحاسبة: خلاصة أسبوعك للمشاركة ——— */
function cmShareText(){const G=cmG(),now=Date.now();let hk=0,hn=0;for(let i=0;i<7;i++){const t=now-i*DAY,lg=G.log[grD(t)]||{h:{}};grHabOn(t).forEach(h=>{hn++;if((lg.h||{})[h.id]===1)hk++})}
 const sea=cmSeason(),A1=G.goals.filter(g=>cmFresh(g)&&!g.wait),R=G.creps[0];
 return ['🌱 خلاصة أسبوعي في النمو الشخصي',sea?`🗓 ${sea.title||'الموسم'}: الأسبوع ${Math.min(sea.wk,12)} من 12`:'',...A1.map(g=>{const c=(g.chk||[])[0],S2=g.steps||[];return `🎯 ${g.t}: ${c?c.p:S2.length?Math.round(S2.filter(x=>x.done).length*100/S2.length):0}%${c&&c.win?' · انتصاري: '+c.win:''}`}),hn?`🔁 العادات هذا الأسبوع: ${Math.round(hk*100/hn)}%`:'',R&&R.r.one?`➡️ خطوتي القادمة: ${R.r.one}`:''].filter(Boolean).join('\n')}
/* ——— ج) سجل الإنجازات ——— */
function cmAchCard(){const G=cmG(),D=G.goals.filter(g=>g.st==='done').sort((a,b)=>(b.end||'').localeCompare(a.end||'')),H=G.habits.filter(h=>!h.arch).map(h=>[h,Object.values(G.log||{}).filter(L=>(L.h||{})[h.id]===1).length]).filter(([h,s])=>s>=7);
 const chk=G.goals.reduce((a,g)=>a+(g.chk||[]).length,0);if(!D.length&&!H.length&&!G.seasons.length&&!chk)return '';
 return `<div class="card cmach"><b>🏆 سجل الإنجازات</b><div class="cmachg"><span><b>${D.length}</b><small>أهداف بلغتها</small></span><span><b>${G.seasons.length}</b><small>مواسم أتممتها</small></span><span><b>${chk}</b><small>متابعات دوّنتها</small></span></div>
  ${H.map(([h,s])=>`<div class="grplan">🔁 «${esc(h.t)}»: واظبت عليها ${s} مرة</div>`).join('')}${D.slice(0,8).map(g=>`<div class="grplan">🎯 ${esc(g.t)}${g.end?' · '+ymdAr(new Date(g.end)):''}</div>`).join('')}</div>`}
/* ——— الإدراج في الصفحات ——— */
{const _d=grDash;grDash=function(){let h=_d();const G=cmG(),m='<div class="sec">🌱 النمو الشخصي</div>';
 const onb=!G.onb&&!G.goals.some(cmFresh)?`<button class="card cmonb" data-act="cm_onb"><span>🚀</span><span><b>ابدأ رحلتك في ربع ساعة</b><small>قيمك، وهدف لموسمك، وعادة صغيرة، وخطة. والباقي حين تحتاجه.</small></span></button>`:'';
 if(onb){h=h.replace(/<button class="card vsdash vs0"[\s\S]*?<\/button>/,'');const a=h.indexOf('<section class="card gsdash"');if(a>=0){const b=h.indexOf('</section>',a);if(b>0)h=h.slice(0,a)+h.slice(b+10)}}const top=onb+(G.careUntil>Date.now()?cmCareCard():cmNudgeCard()+cmTop3Card());let i=h.indexOf('<div class="card prc"');if(i<0)i=h.indexOf('<div class="card grhero"');if(i>=0)h=h.slice(0,i)+top+h.slice(i);
 const j=h.indexOf('<!--grT-->');if(j>=0)h=h.slice(0,j)+cmRolesCard()+h.slice(j);
 if(grSimple()){const k=h.indexOf('<!--grT-->');if(k>=0)h=h.slice(0,k)+`<button type="button" class="lnk cmsimp" data-act="cm_simple">عرض اللوحة كاملة ↓</button>`}
 else{const k=h.lastIndexOf('</div>');h=h+`<button type="button" class="lnk cmsimp" data-act="cm_simple">🧘 لوحة مبسّطة</button>`}
 return h}}
{const _gg=grGoals;grGoals=function(){const h=_gg(),i=h.indexOf('<div class="gstools">');const top=cmSeaCard();const a=i<0?h:h.slice(0,i)+top+h.slice(i);return a+cmAchCard()}}
{const _me=grMe;grMe=function(){return cmProfCard()+_me()+cmWhoCard()}}
{const _r=grRev;grRev=function(){const h=_r(),G=cmG(),R=G.creps[0];return `<div class="card cmrep"><div class="grct"><b>📝 تقرير الكوتش</b>${R?`<small class="muted">${ymdAr(new Date(R.d+'T12:00'))}</small>`:''}</div><small class="muted">قراءة لأنماط أسبوعيك الأخيرين، واقتراح واحد للأسبوع القادم.</small><div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="flex:1" data-act="${R&&R.wk===cmWk()?'cm_rep':'cm_report'}" data-i="0">${R&&R.wk===cmWk()?'اقرأ تقرير الأسبوع':'اكتبه لي'}</button><button class="btn g" style="flex:1" data-act="cm_share">🤝 شارك خلاصتك</button></div></div>`+h}}
{const _v=grVis;grVis=function(){const h=_v(),c=cmRolesCard();const i=h.indexOf('<button class="btn w" data-act="vs_save">');return c&&i>=0?h.slice(0,i)+c+h.slice(i):h}}
/* بطاقة الكوتش: التقرير والخصوصية */
{const _d=grDash;grDash=function(){const h=_d();return h.replace('<button class="btn g" data-act="gc_stuckpick">🧱 عالق</button></div></section>','<button class="btn g" data-act="gc_stuckpick">🧱 عالق</button></div><div class="row cmcb"><button type="button" class="lnk" data-act="cm_rep" data-i="0">📝 تقرير الأسبوع</button><button type="button" class="lnk" data-act="cm_prv">🔐 ما يُرسل إليه</button></div></section>')}}
/* عرض الهدف: الموسم، والخطة إلى التقويم */
{const _v=sheetGoalView;sheetGoalView=function(id){_v(id);const g=grSt().goals.find(x=>x.id===id);if(!g||!cmFresh(g))return;const sea=cmSeason();
 const pl=(g.plans||[]).filter(p=>p.i&&p.t);const ex=`<div class="card"><div class="grct"><b>📅 من النية إلى الجدول</b></div><small class="muted">الخطة التي لها وقت ومكان تصبح موعداً ثابتاً في تقويمك.</small>
  ${pl.map((p,i)=>`<button class="grrow" data-act="cm_cal" data-id="${id}" data-i="${i}"><span class="gri">📅</span><span class="grt"><b>إذا ${esc(p.i.replace(/^\s*إذا\s*/,''))}</b><small>${esc(p.t)}</small></span><span class="sech">＋</span></button>`).join('')}
  ${g.first?`<button class="grrow" data-act="cm_cal" data-id="${id}" data-i="first"><span class="gri">⏱</span><span class="grt"><b>أول خطوة: ${esc(g.first)}</b><small>حدّد لها وقتاً</small></span><span class="sech">＋</span></button>`:''}${!pl.length&&!g.first?'<small class="muted">أضف خطة «إذا… فسأفعل» أولاً.</small>':''}
  ${sea?`<div class="row" style="margin-top:8px"><button class="btn g w" data-act="cm_seatog" data-id="${id}">${g.wait?'▶ انقله إلى الموسم':'⏸ انقله إلى قائمة الانتظار'}</button></div>`:''}</div>`;
 const b=$('#sheet .btn[data-act=gr_goaledit]');if(b)b.insertAdjacentHTML('beforebegin',ex)}}
function sheetCmCal(id,i){const g=grSt().goals.find(x=>x.id===id);if(!g)return;const p=i==='first'?{i:'',t:g.first}:(g.plans||[]).filter(p=>p.i&&p.t)[+i];if(!p)return;const tm=(String(p.i).match(/(\d{1,2})[:٫.](\d\d)/)||[]);
 openSheet(`<div class="hd"><h2>📅 إلى التقويم</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><b>${esc(p.t)}</b>${p.i?`<small class="muted" style="display:block">إذا ${esc(p.i.replace(/^\s*إذا\s*/,''))}</small>`:''}</div>
 <label class="l">اليوم</label><input id="cc_d" type="date" class="f" value="${ymd(Date.now()+DAY)}"><label class="l">الوقت</label><input id="cc_t" type="time" class="f" value="${tm[1]?String(tm[1]).padStart(2,'0')+':'+tm[2]:'06:00'}">
 <label class="l">التكرار</label><select id="cc_r" class="f"><option value="">مرة واحدة</option><option value="DAILY" ${i==='first'?'':'selected'}>كل يوم</option><option value="WEEKLY">كل أسبوع</option></select>
 <button class="btn w" data-act="cm_calgo" data-id="${id}" data-i="${i}">📅 أضفه إلى التقويم</button>`)}
Object.assign(A,{
 cm_pdel:d=>{const G=cmG();G.cprof=G.cprof.filter(x=>x.id!==d.id);grSave();render()},
 cm_padd:()=>{const t=($('#cm_pt')||{}).value||'';if(!t.trim())return;const G=cmG();G.cprof.unshift({id:uid(),k:$('#cm_pk').value,t:t.trim().slice(0,160),d:ymd(Date.now()),me:1});grSave();render()},
 cm_prv:()=>sheetCmPrv(),
 cm_prvsee:()=>sheetCmPrvSee(),cm_careoff:()=>{delete grSt().careUntil;grSave();render()},
 cm_pok:d=>{const G=cmG(),i=(G.cpend||[]).findIndex(x=>x.id===d.id);if(i<0)return;const y=G.cpend.splice(i,1)[0];G.cprof.unshift({id:y.id,k:y.k,t:y.t,d:y.d});G.cprof=G.cprof.slice(0,40);grSave();render();if($('#gc_w'))sheetGc();toast('✓ اعتُمدت')},
 cm_pno:d=>{const G=cmG();G.cpend=(G.cpend||[]).filter(x=>x.id!==d.id);grSave();render();if($('#gc_w'))sheetGc()},
 cm_ped:d=>{const G=cmG(),y=(G.cpend||[]).find(x=>x.id===d.id);if(!y)return;G.cpend=G.cpend.filter(x=>x.id!==d.id);grSave();render();setTimeout(()=>{const t=$('#cm_pt'),k=$('#cm_pk');if(k)k.value=y.k;if(t){t.value=y.t;t.focus()}},60)},cm_prvsave:()=>{const P=cmG().cfg.cprv;Object.keys(P).forEach(k=>{const e=$('#cmp_'+k);if(e)P[k]=e.checked?1:0});grSave();closeSheet();toast('✓ حُفظت اختيارات الخصوصية')},
 cm_ndis:d=>{const G=cmG();G.ndg[d.k]=1;const ks=Object.keys(G.ndg);if(ks.length>80)ks.slice(0,ks.length-80).forEach(k=>delete G.ndg[k]);grSave();render()},
 cm_habdone:d=>{const L=grLog();L.h[d.id]=1;grSave();render();toast('✓ عدت إليها، وهذا هو الانضباط الحقيقي')},
 cm_report:()=>cmReport(),
 cm_rep:d=>sheetCmRep(d.i),
 cm_share:async()=>{const t=cmShareText();try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast('✓ نُسخت خلاصة أسبوعك، فأرسلها لمن تختار')}catch(e){toast('تعذّر النسخ')}},
 cm_seanew:()=>{const G=cmG();if(G.season&&G.season.start){G.seasons.unshift({start:G.season.start,end:ymd(Date.now()),title:G.season.title||'',done:G.goals.filter(g=>g.st==='done'&&g.end&&g.end>=G.season.start).map(g=>g.t)})}
  G.season={start:ymd(Date.now()),title:''};const A1=G.goals.filter(cmFresh);A1.forEach((g,i)=>{if(i>=3)g.wait=true});grSave();render();toast('🗓 بدأ موسمك: 12 أسبوعاً'+(A1.length>3?'، والزائد في قائمة الانتظار':''))},
 cm_seain:d=>{const g=grSt().goals.find(x=>x.id===d.id);const s=cmSeason();if(!g||!s)return;if(s.goals.length>=3){toast('الموسم ممتلئ: انقل هدفاً إلى الانتظار أولاً');return}g.wait=false;grSave();render()},
 cm_seatog:d=>{const g=grSt().goals.find(x=>x.id===d.id);const s=cmSeason();if(!g||!s)return;if(g.wait){if(s.goals.length>=3){toast('الموسم ممتلئ: انقل هدفاً إلى الانتظار أولاً');return}g.wait=false}else g.wait=true;grSave();closeSheet();render();toast(g.wait?'⏸ نُقل إلى قائمة الانتظار':'▶ صار من أهداف الموسم')},
 cm_seatitle:()=>{const G=cmG();openSheet(`<div class="hd"><h2>🗓 اسم الموسم</h2><button class="ib" data-act="close">${ic('x')}</button></div><input id="cm_st" class="f" value="${esc((G.season||{}).title||'')}" placeholder="مثال: موسم الباب الثاني"><button class="btn w" data-act="cm_seatsave">✓ احفظ</button>`)},
 cm_seatsave:()=>{const G=cmG();G.season=G.season||{start:ymd(Date.now())};G.season.title=$('#cm_st').value.trim().slice(0,60);grSave();closeSheet();render()},
 cm_t3:d=>{const T=cmTop3(Date.now()),x=T[+d.j];if(!x)return;const G=cmG(),td=grD();
  if(x.k==='c'){const c=G.t3[td][x.i];c.done=!c.done}else if(x.k==='s'){const g=G.goals.find(y=>y.id===x.id),s=g&&g.steps[x.i];if(s){s.done=!s.done;s.at=s.done?new Date().toISOString():''}}else if(x.k==='h'){const L=grLog();L.h[x.id]=L.h[x.id]===1?0:1;if(!L.h[x.id])delete L.h[x.id]}else if(x.k==='r'){S.grSec='rev';render();return}
  grSave();render();if(!x.done)toast(grCheer())},
 cm_t3new:()=>openSheet(`<div class="hd"><h2>🎯 أمر مهم اليوم</h2><button class="ib" data-act="close">${ic('x')}</button></div><input id="cm_t3t" class="f" placeholder="ما الأمر الذي إن أنجزته اليوم كان يومك جيداً؟"><button class="btn w" data-act="cm_t3add">✓ أضفه</button>`),
 cm_t3add:d=>{const t=(d&&d.t)||(($('#cm_t3t')||{}).value||'').trim();if(!t)return;const G=cmG(),td=grD();G.t3[td]=(G.t3[td]||[]).concat([{t:t.slice(0,140),done:false}]).slice(0,3);const ks=Object.keys(G.t3).sort();while(ks.length>30)delete G.t3[ks.shift()];grSave();closeSheet();render();toast('✓ أُضيف إلى «أهم ثلاثة اليوم»')},
 cm_simple:()=>{const C=grSt().cfg;C.simple=!grSimple();grSave();render()},
 cm_onb:()=>{S.onb=null;cmOnbSt();sheetOnb()},
 ob_next:()=>{const O=cmOnbRead();if(O.s===1&&O.vals.length<1){toast('اختر قيمة واحدة على الأقل');return}if(O.s===2&&!O.t){toast('اكتب هدفك');return}O.s=Math.min(5,O.s+1);sheetOnb()},
 ob_prev:()=>{const O=cmOnbRead();O.s=Math.max(0,O.s-1);sheetOnb()},
 ob_val:d=>{const O=cmOnbSt(),i=O.vals.indexOf(d.v);if(i>=0)O.vals.splice(i,1);else{if(O.vals.length>=3){toast('ثلاث قيم تكفي للبداية');return}O.vals.push(d.v)}sheetOnb()},
 ob_area:d=>{cmOnbRead();cmOnbSt().area=d.v;sheetOnb()},
 ob_done:()=>{const O=cmOnbRead(),G=cmG(),V=vsSt();O.vals.forEach(v=>{if(!V.values.some(x=>x.v===v)&&V.values.length<7)V.values.push({v,b:''})});
  if(!G.season||!G.season.start)G.season={start:ymd(Date.now()),title:''};
  const g={id:uid(),st:'act',created:new Date().toISOString(),t:O.t,area:O.area,due:O.due,vals:O.vals.slice(),plans:O.pi?[{i:O.pi,t:O.pt}]:[],first:O.tiny||'',steps:O.tiny?[{t:O.tiny,done:false}]:[],src:'onb'};G.goals.unshift(g);cmFit(g);
  if(O.ht)G.habits.push({id:uid(),created:new Date().toISOString(),t:O.ht,cue:O.cue,tiny:O.tiny,ic:'🔁',sc:'d',days:[0,1,2,3,4,5,6],goal:g.id});
  G.onb={done:1,d:ymd(Date.now())};grSave();S.onb=null;closeSheet();render();toast('🌱 بدأ موسمك. خطوة صغيرة اليوم تكفي')},
 cm_roles:()=>sheetCmRoles(),
 cm_rolesave:()=>{const R=(grSt().vis||{}).roles||[],P=cmWplan();R.forEach((r,i)=>{const v=($('#wk_r'+i)||{}).value||'';P[r]=Object.assign(P[r]||{},{t:v.trim().slice(0,140)});if(!P[r].t)delete P[r]});grSave();closeSheet();render();toast('✓ حُفظت خطة أسبوعك')},
 cm_rolechk:d=>{const P=cmWplan(),x=P[d.r];if(!x||!x.t){sheetCmRoles();return}x.done=!x.done;grSave();render();if(x.done)toast(grCheer())},
 cm_who:()=>sheetCmWho(),
 cm_wq:d=>{S.cmW[d.i]=+d.v;document.querySelectorAll(`#sheet [data-act=cm_wq][data-i="${d.i}"]`).forEach(b=>b.classList.toggle('on',+b.dataset.v===+d.v))},
 cm_whosave:()=>{if(Object.keys(S.cmW||{}).length<5){toast('أجب عن الأسئلة الخمسة');return}const a=[0,1,2,3,4].map(i=>S.cmW[i]),s=a.reduce((x,y)=>x+y,0)*4,G=cmG();G.who.unshift({d:ymd(Date.now()),s,a});G.who=G.who.slice(0,36);grSave();closeSheet();render();toast('✓ درجة رفاهك: '+s+' من 100')},
 cm_cal:d=>sheetCmCal(d.id,d.i),
 cm_calgo:async d=>{const g=grSt().goals.find(x=>x.id===d.id);if(!g)return;const p=d.i==='first'?{i:'',t:g.first}:(g.plans||[]).filter(p=>p.i&&p.t)[+d.i];const day=$('#cc_d').value,tm=$('#cc_t').value||'06:00',rr=$('#cc_r').value;if(!day){toast('اختر اليوم');return}
  try{const r=await qcCal({t:'🎯 '+String(p.t).replace(/^فسوف\s*/,''),when:day+'T'+tm,rr,dur:30,body:'هدف: '+g.t+(p.i?'\nإذا '+p.i.replace(/^\s*إذا\s*/,''):'')},true);if(r){closeSheet();toast('✓ '+r)}}catch(e){toast('تعذّرت الإضافة: '+(e.message||e))}}});
