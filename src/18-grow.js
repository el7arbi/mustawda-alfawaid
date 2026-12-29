/* النمو الشخصي (v2.32): قسم رئيسي مستقل ببياناته في PREFS.grow
   الأجزاء: لوحة اليوم، والأهداف (WOOP وخطط «إذا… فسأفعل»)، والعادات (المرسى والعادة الصغيرة، نعم/تخطٍّ)،
   والروحانية (قُربات بجداولها، وخطة ختمة)، والمراجعة الأسبوعية ومحاسبة النفس، واليوميات والامتنان (رف «اليوميات والامتنان» المقفل).
   الأساس العلمي في GR_EV، ويظهر مختصراً في كل جزء. */
try{if(!IC.sprout){const m=String(emSvg('🌱')).match(/<svg[^>]*>([\s\S]*)<\/svg>/);if(m)IC.sprout=m[1]}}catch(e){}
if(!IC.sprout)IC.sprout='<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 5-3 8-8 7z"/><path d="M12 15c0-3-2.5-5.5-7-5.5 0 4 2.5 6 7 5.5z"/>';
const GR_JR='اليوميات والامتنان',GR_QP=604;
const GR_AREAS=['🕌 روحي','🏡 أسري','📚 علمي','💼 مهني','💚 صحي','💰 مالي','🤝 اجتماعي','🌱 ذاتي'];
const GR_SC={d:'يومياً',fri:'يوم الجمعة',mt:'الاثنين والخميس',bd:'الأيام البيض',w:'أيام أختارها'};
const GR_SP=[['fard','🕌','الصلوات الخمس في وقتها','cnt','صلاة',5,'d'],['raw','🕌','السنن الرواتب','cnt','ركعة',12,'d'],['duha','☀️','صلاة الضحى','chk','',0,'d'],['witr','🌙','الوتر','chk','',0,'d'],['qiyam','🌙','قيام الليل','chk','',0,'d'],
 ['am','📿','أذكار الصباح','chk','',0,'d'],['pm','📿','أذكار المساء','chk','',0,'d'],['ist','📿','الاستغفار','cnt','مرة',100,'d'],['kahf','📖','سورة الكهف','chk','',0,'fri'],
 ['smt','🌙','صيام الاثنين والخميس','chk','',0,'mt'],['sbd','🌙','صيام الأيام البيض','chk','',0,'bd'],['sdq','💚','صدقة','chk','',0,'d'],['dua','🤲','دعاء للوالدين','chk','',0,'d']];
const GR_SP_DEF=['fard','am','pm','witr','kahf','sdq'];
const GR_EV={
 woop:'التباين الذهني مع خطط «إذا… فسأفعل» (WOOP): أثر إيجابي في السلوكيات الصحية (g = 0.28) في مراجعة تحليلية (Cross & Sheffield, 2019)، وخطط «إذا… فسأفعل» أظهرت أثراً متوسطاً إلى كبير في مراجعة 2006 (d = .65، 94 اختباراً؛ Gollwitzer & Sheeran)، والمراجعة الأوسع (642 اختباراً؛ Sheeran et al., 2024) وجدت آثاراً صغيرة إلى متوسطة تختلف باختلاف نوع النتيجة.',
 why:'الهدف المنسجم مع قيمك يُبذل فيه جهد أدوم ويُبلغ أكثر، ويعود بنفع أكبر على الرضا (Sheldon & Elliot, 1999).',
 hab:'المدة التي تصير فيها العادة تلقائية تتفاوت كثيراً بين الناس: وسيطها في دراسة لالي نحو 66 يوماً، وتراوحت بين 18 و254 يوماً، وتفويت يوم واحد لم يُضعفها (Lally et al., 2010). وابدأ صغيراً بعد عادة ثابتة، وكافئ نفسك فوراً (Fogg, Tiny Habits).',
 sp:'«أحبُّ الأعمال إلى الله أدومها وإن قلّ» (البخاري 6464، ومسلم 783): فالقليل الدائم يُقدَّم على الكثير المنقطع.',
 rev:'كلما زادت متابعة التقدّم زاد بلوغ الأهداف، ويزيد الأثر إذا سُجّلت المتابعة (Harkin et al., 2016، 138 دراسة). وقال عمر رضي الله عنه: «حاسبوا أنفسكم قبل أن تُحاسَبوا» (ابن الجوزي، القصاص والمذكرين).',
 jr:'كتابة النِّعم أسبوعياً رفعت التفاؤل والرضا عن الحياة (Emmons & McCullough, 2003)، والكتابة الحرة عن المواقف الصعبة أثرها صغير في تخفيف الضغط (Guo, 2023).'};
const grD=(t)=>ymd(t||Date.now());
function grSt(){PREFS.grow=PREFS.grow||{};const G=PREFS.grow;G.goals=G.goals||[];G.habits=G.habits||[];G.log=G.log||{};G.revs=G.revs||[];G.cfg=G.cfg||{};{const D={revDay:5,evH:21,rem:true,revRem:true,grat:'w'};for(const k in D)if(!(k in G.cfg))G.cfg[k]=D[k]}
 if(!G.sp){G.sp=GR_SP.map(([id,ic,t,kind,unit,tgt,sc])=>({id,ic,t,kind,unit,tgt,sc,on:GR_SP_DEF.includes(id)}))}
 G.kh=G.kh||{on:false,cur:1,end:'',start:''};return G}
function grLog(d){const G=grSt(),k=d||grD();G.log[k]=G.log[k]||{h:{},s:{}};G.log[k].h=G.log[k].h||{};G.log[k].s=G.log[k].s||{};return G.log[k]}
function grSave(){const G=grSt();Object.keys(G.log).forEach(k=>{const L=G.log[k];if(grLogEmpty(L)&&Object.keys(L).every(x=>['h','s'].includes(x)))delete G.log[k]});const ks=Object.keys(G.log).sort();if(ks.length>420)ks.slice(0,ks.length-420).forEach(k=>delete G.log[k]);prefsSave()}
function grHij(t){try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}).formatToParts(new Date(t));return {d:+f.find(x=>x.type==='day').value,m:+f.find(x=>x.type==='month').value}}catch(e){return {d:0,m:0}}}
function grHijAr(t){try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long'}).format(new Date(t))}catch(e){return ''}}
function grDue(x,t){const d=new Date(t||Date.now()),wd=d.getDay();if(x.created){const c=Date.parse(x.created);if(c&&grD(d.getTime())<grD(c))return false}if(x.archAt&&grD(d.getTime())>=x.archAt)return false;if(x.sc==='fri')return wd===5;if(x.sc==='mt')return wd===1||wd===4;if(x.sc==='bd'){const h=grHij(d);return h.d>=13&&h.d<=15}if(x.sc==='w')return (x.days||[]).includes(wd);return true}
const grSpOn=t=>grSt().sp.filter(x=>x.on&&grDue(x,t)).concat(typeof msDeeds==='function'?msDeeds(t):[]);
const grHabOn=t=>grSt().habits.filter(h=>(!h.arch||(h.archAt&&grD(t||Date.now())<h.archAt))&&grDue(h,t));
const grSpDone=(x,L)=>x.kind==='cnt'?(+L.s[x.id]||0)>=(+x.tgt||1):!!L.s[x.id];
/* حساب الإنجاز بأربع حالات (v2.48 بعد المراجعة): أُنجز، ولم يُنجز، وتخطٍّ مقصود، وغير مسجّل أو غير مستحق.
   القراءة لا تكتب في السجل، واليوم الماضي الذي لم يُسجَّل فيه شيء «لا بيانات» لا «لم يُنجز»، ويوم التخطّي الكامل بلا نسبة. */
function grLogR(d){const L=grSt().log[d]||{};return {h:L.h||{},s:L.s||{},m:L.m,pr:L.pr,w:L.w}}
function grLogEmpty(L){return !L||(!Object.keys(L.h||{}).length&&!Object.keys(L.s||{}).length&&!L.m&&!Object.keys(L.pr||{}).length)}
function grDayPct(t){const d=grD(t),L=grLogR(d),sp=grSpOn(t),hb=grHabOn(t);const n=sp.length+hb.length;if(!n)return null;if(d<grD()&&grLogEmpty(grSt().log[d]))return null;const k=sp.filter(x=>grSpDone(x,L)).length+hb.filter(h=>L.h[h.id]===1).length,sk=hb.filter(h=>L.h[h.id]===-1).length;if(!(n-sk))return null;return {k,n:n-sk,p:Math.round(k*100/(n-sk))}}
function grStreak(h){let n=0,t=Date.now();const G=grSt();for(let i=0;i<400;i++){const k=grD(t-i*DAY),v=(G.log[k]&&G.log[k].h||{})[h.id];if(!grDue(h,t-i*DAY))continue;if(v===1)n++;else if(v===-1)continue;else if(i===0)continue;else break}return n}
function grReps(h){const G=grSt();return Object.values(G.log).filter(L=>L.h&&L.h[h.id]===1).length}
function grKh(){const K=grSt().kh;if(!K.on||!K.end)return null;const left=Math.max(0,GR_QP-(+K.cur||1)+1),days=Math.max(1,Math.ceil((new Date(K.end+'T23:59').getTime()-Date.now())/DAY)),today=+(grLog().kp||0);return {left,days,share:Math.ceil(left/days),today,pct:Math.round(((+K.cur||1)-1)*100/GR_QP)}}
const grCheer=()=>['أحسنت ✓','بارك الله فيك 🌿','خطوة ثابتة ✓','زادك الله توفيقاً 🌱','القليل الدائم خير ✓'][Math.floor(Math.random()*5)];
const grBar=p=>`<div class="grbar" style="--p:${Math.round(Math.max(0,Math.min(100,p)))}%"></div>`;
const grEv=k=>`<p class="grev">📚 ${esc(GR_EV[k])}</p>`;
const GR_SECS=[['goals','🎯','الأهداف',()=>{const n=grSt().goals.filter(g=>g.st!=='done'&&g.st!=='drop').length;return n?n+' هدفاً قائماً':'هدف، وعائق، وخطة «إذا… فسأفعل»'}],
 ['hab','🔁','العادات',()=>{const n=grSt().habits.filter(h=>!h.arch).length;return n?n+' عادة':'المرسى والعادة الصغيرة'}],
 ['sp','📿','الروحانية',()=>{const K=grKh();return grSt().sp.filter(x=>x.on).length+' من القُربات'+(K?' · الختمة '+K.pct+'%':'')}],
 ['rev','🧭','المراجعة الأسبوعية',()=>{const r=grSt().revs[0];return r?'آخر مراجعة: '+ymdAr(new Date(r.d+'T12:00')):'ومحاسبة النفس'}],
 ['jr','📓','اليوميات والامتنان',()=>VAULT.open?grJrItems().length+' تدوينة':'🔒 مقفلة بالرمز']];

/* ——— الواجهة ——— */
function vGrow(){grSt();const sec=GR_SECS.find(x=>x[0]===S.grSec);
 if(!sec)return grDash();
 const body={goals:grGoals,hab:grHabits,sp:grSp,rev:grRev,jr:grJr}[sec[0]];
 return `<div class="sthd"><button class="ib" data-act="gr_sec" data-p="">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>${body()}`}
/* عمر الاستعمال بالأيام: من أول يوم فيه سجل أو هدف أو عادة (حساب لا يكتب شيئاً) */
function grSince(){const G=grSt(),c=[...Object.keys(G.log||{})];(G.goals||[]).concat(G.habits||[]).forEach(x=>{if(x.created)c.push(String(x.created).slice(0,10))});c.sort();return c[0]||grD()}
function grAge(){return Math.floor((Date.parse(grD()+'T12:00')-Date.parse(grSince()+'T12:00'))/DAY)}
function grSimple(){const C=grSt().cfg||{};return C.simple!==undefined&&C.simple!==null?!!C.simple:grAge()<14}
function grRevDue(){const G=grSt(),r=G.revs[0];if(!r&&grAge()<7)return false;const wd=new Date().getDay();return (!r||Date.now()-new Date(r.d+'T12:00').getTime()>5*DAY)&&(wd===+G.cfg.revDay||!r||Date.now()-new Date(r.d+'T12:00').getTime()>8*DAY)}
function grDash(){const G=grSt(),now=Date.now(),L=grLogR(grD()),P=grDayPct(now),sp=grSpOn(now),hb=grHabOn(now),K=grKh();
 const goals=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop').slice(0,3);
 const hdr=`<div class="card grhero"><div class="grhd"><div><b>${esc(new Date().toLocaleDateString('ar-AE',{weekday:'long',day:'numeric',month:'long'}))}</b><small>${esc(grHijAr(now))}</small></div>${P?`<div class="grring" style="--p:${P.p}"><span>${P.p}%</span></div>`:''}</div>
  ${P?`<small class="muted">أنجزتَ اليوم ${P.k} من ${P.n}</small>`:`<small class="muted">ابدأ باختيار قُرباتك وعاداتك.</small>`}
  <div class="grmood">${[['1','😞'],['2','😕'],['3','😐'],['4','🙂'],['5','😄']].map(([v,e])=>`<button class="${+L.m===+v?'on':''}" data-act="gr_mood" data-v="${v}" aria-label="مزاجي ${v}">${e}</button>`).join('')}</div></div>`;
 const rev=grRevDue()?`<button class="card grcta" data-act="gr_sec" data-p="rev"><b>🧭 حان وقت المراجعة الأسبوعية</b><small>خمس دقائق: ما تقدّم، وما تعثّر، ومحاسبة النفس، ونِعم الأسبوع.</small></button>`:'';
 const spC=`<div class="card"><div class="grct"><b>📿 الروحانية اليوم</b><button class="grlnk" data-act="gr_sec" data-p="sp">الكل</button></div>${sp.length?sp.map(x=>grSpRow(x,L)).join(''):`<div class="spnote">اختر قُرباتك من «الروحانية».</div>`}
  ${K?`<div class="grkh"><span>📖 الختمة: نصيب اليوم ${K.share} صفحة · قرأت ${K.today}</span><button class="btn g sm" data-act="gr_khlog">＋ سجّل صفحات</button></div>`:''}</div>`;
 const hbC=`<div class="card"><div class="grct"><b>🔁 عاداتي اليوم</b><button class="grlnk" data-act="gr_sec" data-p="hab">الكل</button></div>${hb.length?hb.map(h=>grHabRow(h,L)).join(''):`<button class="btn g w" data-act="gr_habnew">＋ أضف عادتك الأولى</button>`}</div>`;
 const glC=`<div class="card"><div class="grct"><b>🎯 أهدافي</b><button class="grlnk" data-act="gr_sec" data-p="goals">الكل</button></div>${goals.length?goals.map(grGoalMini).join(''):`<button class="btn g w" data-act="gr_goalnew">＋ أضف هدفاً</button>`}</div>`;
 const h=new Date().getHours(),jrC=`<div class="card"><div class="grct"><b>📓 ${h<12?'صباحك':'خاتمة يومك'}</b><button class="grlnk" data-act="gr_sec" data-p="jr">اليوميات</button></div><div class="row" style="gap:8px;flex-wrap:wrap">
  <button class="btn g" data-act="gr_jrnew" data-k="${h<12?'am':'pm'}">${h<12?'☀️ نيّة اليوم وأهم ثلاثة أعمال':'🌙 ما الذي أحسنتُه اليوم؟'}</button><button class="btn g" data-act="gr_jrnew" data-k="gr">🙏 نِعم أشكر الله عليها</button></div></div>`;
 const simp=grSimple();return `<div class="sec">🌱 النمو الشخصي</div>${hdr}${rev}${simp||grAge()<7?'':grWeekCard(now)}${simp?'':grTiles(now)}<!--grT-->${spC}${hbC}${glC}${jrC}`}
/* لوحة النتائج: أسبوعك، وبطاقات الأقسام */
function grWeekCard(now){const G=grSt(),wd=['ح','ن','ث','ر','خ','ج','س'],day=t=>{const P=grDayPct(t);return P?P.p:null};
 const d=[];for(let i=6;i>=0;i--){const t=now-i*DAY;d.push({t,p:day(t)})}
 const wk=[];for(let w=3;w>=0;w--){let s=0,n=0;for(let i=0;i<7;i++){const p=day(now-(w*7+i)*DAY);if(p!=null){s+=p;n++}}wk.push(n?Math.round(s/n):null)}
 const cur=wk[3],prv=wk[2],dl=cur!=null&&prv!=null?cur-prv:null;
 let hn=0,hk=0,sn=0,sk=0;for(let i=0;i<30;i++){const t=now-i*DAY,L=(G.log[grD(t)])||{h:{},s:{}};grHabOn(t).forEach(h=>{if((L.h||{})[h.id]===-1)return;hn++;if((L.h||{})[h.id]===1)hk++});grSpOn(t).forEach(x=>{sn++;if(grSpDone(x,Object.assign({h:{},s:{}},L)))sk++})}
 const m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);const chkM=G.goals.reduce((a,g)=>a+(g.chk||[]).filter(c=>new Date(c.d+'T12:00')>=m0).length,0),doneN=G.goals.filter(g=>g.st==='done').length;
 const st=[['🔁','العادات (30 يوماً)',hn?Math.round(hk*100/hn)+'%':'—'],['📿','القُربات (30 يوماً)',sn?Math.round(sk*100/sn)+'%':'—'],['🏆','أهداف بلغتها',doneN],['📈','متابعات هذا الشهر',chkM]];
 return `<section class="card grpath"><div class="grct"><b>📊 مسار تقدّمك</b>${cur!=null?`<small class="grdl ${dl>0?'up':dl<0?'dn':''}">هذا الأسبوع ${cur}%${dl!=null?(dl?` · ${dl>0?'▲ أعلى':'▼ أقل'} بـ${Math.abs(dl)} نقطة`:' · مثل الماضي'):''}</small>`:''}</div>
 <div class="grwk">${d.map((x,i)=>`<span class="${i===6?'td':''}"><i style="height:${x.p==null?4:Math.max(6,x.p)}%"></i><small>${wd[new Date(x.t).getDay()]}</small></span>`).join('')}</div>
 <div class="grtr"><small class="muted">آخر أربعة أسابيع</small><div>${wk.map((p,i)=>`<span><b>${p==null?'—':p+'%'}</b><small>${['قبل 3 أسابيع','قبل أسبوعين','الماضي','الحالي'][i]}</small></span>`).join('')}</div></div>
 <div class="grst">${st.map(x=>`<span><em class="gsi">${x[0]}</em><b>${x[2]}</b><small>${x[1]}</small></span>`).join('')}</div></section>`}
function grTiles(now){const G=grSt(),L=grLogR(grD()),V=G.vis||{},A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop'),hb=grHabOn(now),sp=grSpOn(now),K=grKh();
 const gp=A1.length?Math.round(A1.reduce((a,g)=>{const c=(g.chk||[])[0],S2=g.steps||[];return a+(c?c.p:S2.length?S2.filter(x=>x.done).length*100/S2.length:0)},0)/A1.length):0;
 const hd=hb.filter(h=>L.h[h.id]===1).length,best=G.habits.filter(h=>!h.arch).reduce((m,h)=>Math.max(m,grStreak(h)),0),spd=sp.filter(x=>grSpDone(x,L)).length;
 const due=typeof gsChkDue==='function'?A1.filter(gsChkDue).length:0,r=G.revs[0];
 const T=[['vis','🧭','الرؤية والقيم',V.mission||V.vision?((V.values||[]).length+' قيم'):'ابدأ هنا',V.mission?'رسالتك مكتوبة':'اكتب رؤيتك ورسالتك',V.mission?100:V.vision?50:0],
  ['goals','🎯','الأهداف',A1.length?A1.length+' قائمة':'لا أهداف',A1.length?('متوسط التقدّم '+gp+'%'+(due?' · '+due+' للمتابعة':'')):'ابنِ أول هدف',gp],
  ['hab','🔁','العادات',hb.length?hd+' / '+hb.length:'—',best?'🔥 أطول سلسلة '+best:'اربطها بأهدافك',hb.length?hd*100/hb.length:0],
  ['sp','📿','الروحانية',sp.length?spd+' / '+sp.length:'—',K?'الختمة '+K.pct+'%':'قُرباتك اليوم',sp.length?spd*100/sp.length:0],
  ['rev','🗓','المراجعة',r?ymdAr(new Date(r.d+'T12:00')):'لم تبدأ',grRevDue()?'حان وقتها':'محاسبة النفس كل أسبوع',r?100:0],
  ['jr','📓','اليوميات',VAULT.open?grJrItems().length+'':'🔒',VAULT.open?'تدوينة':'مقفلة بالرمز',0]];
 return `<div class="grtiles">${T.map(x=>`<button class="grtile" data-act="gr_sec" data-p="${x[0]}"><span class="grti">${x[1]}</span><small>${esc(x[2])}</small><b>${esc(String(x[3]))}</b><em>${esc(x[4])}</em><i class="grtb"><i style="width:${Math.round(x[5])}%"></i></i></button>`).join('')}</div>`}
function grSpRow(x,L){const v=+L.s[x.id]||0,done=grSpDone(x,L);
 if(x.kind==='cnt')return `<div class="grrow ${done?'ok':''}"><span class="gri">${x.ic}</span><span class="grt"><b>${esc(x.t)}</b><small>${v} / ${x.tgt} ${esc(x.unit||'')}</small></span><span class="grstep"><button data-act="gr_spc" data-id="${x.id}" data-n="-1" aria-label="أنقص">−</button><button data-act="gr_spc" data-id="${x.id}" data-n="1" aria-label="زد">＋</button>${+x.tgt>=10?`<button data-act="gr_spc" data-id="${x.id}" data-n="${x.tgt}" aria-label="أكملت">✓</button>`:''}</span></div>`;
 return `<button class="grrow ${done?'ok':''}" data-act="gr_spt" data-id="${x.id}"><span class="gri">${x.ic}</span><span class="grt"><b>${esc(x.t)}</b>${x.sc!=='d'?`<small>${GR_SC[x.sc]}</small>`:''}</span><span class="grchk">${done?'✓':''}</span></button>`}
function grHabRow(h,L){const v=L.h[h.id],s=grStreak(h);
 return `<button class="grrow ${v===1?'ok':v===-1?'sk':''}" data-act="gr_ht" data-id="${h.id}"><span class="gri">${h.ic||'🔁'}</span><span class="grt"><b>${esc(h.t)}</b><small>${h.cue?'بعد أن '+esc(h.cue)+' · ':''}${s?'🔥 '+s+' متتالية':'ابدأ اليوم'}</small></span><span class="grchk">${v===1?'✓':v===-1?'⏭':''}</span></button>`}
function grGoalMini(g){const S2=g.steps||[],d=S2.filter(x=>x.done).length,p=S2.length?Math.round(d*100/S2.length):0,nx=S2.find(x=>!x.done);
 return `<button class="grgoal" data-act="gr_goal" data-id="${g.id}"><b>${esc(g.t)}</b><small>${esc(g.area||'')}${g.due?' · حتى '+ymdAr(new Date(g.due+'T12:00')):''}</small>${grBar(p)}<small>${nx?'التالي: '+esc(nx.t):S2.length?'اكتملت الخطوات ✓':'أضف خطوات للهدف'}</small></button>`}

/* الأهداف */
function grGoals(){const G=grSt(),A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop'),D=G.goals.filter(g=>g.st==='done');
 const ar={};A1.forEach(g=>{ar[g.area||'🌱 ذاتي']=(ar[g.area||'🌱 ذاتي']||0)+1});
 return `${grEv('woop')}<button class="btn w" data-act="gr_goalnew">＋ هدف جديد</button>
 ${Object.keys(ar).length?`<div class="grareas">${GR_AREAS.map(a=>`<span class="${ar[a]?'on':''}">${esc(a.replace(/^\S+\s/,''))}${ar[a]?' · '+ar[a]:''}</span>`).join('')}</div><small class="muted">توزّع أهدافك القائمة على مجالات حياتك.</small>`:''}
 ${A1.map(grGoalMini).join('')||'<div class="emp">لا أهداف قائمة بعد.</div>'}
 ${D.length?`<details class="chg"><summary><span class="cht"><b>✓ أهداف بلغتها (${D.length})</b></span></summary>${D.map(grGoalMini).join('')}</details>`:''}`}
function sheetGoal(id){const G=grSt(),g=id?G.goals.find(x=>x.id===id):{plans:[{i:'',t:''}],steps:[]};if(!g)return;const P=(g.plans&&g.plans.length?g.plans:[{i:'',t:''}]).concat([{i:'',t:''}]).slice(0,3);
 openSheet(`<div class="hd"><h2>🎯 ${id?'الهدف':'هدف جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">الأمنية (Wish): ما الذي تريد بلوغه؟</label><input id="gg_t" class="f" value="${esc(g.t||'')}" placeholder="مثال: إنهاء الباب الثاني من الرسالة">
 <div class="grchips">${GR_AREAS.map(a=>`<button class="grchip ${(g.area||'🌱 ذاتي')===a?'on':''}" data-act="gr_area" data-v="${esc(a)}">${esc(a)}</button>`).join('')}</div><input type="hidden" id="gg_ar" value="${esc(g.area||'🌱 ذاتي')}">
 <label class="l">الموعد (اختياري)</label><input id="gg_due" type="date" class="f" value="${esc(g.due||'')}">
 <label class="l">الخطوات (خطوة في كل سطر)</label><textarea id="gg_st" class="f" style="min-height:80px" placeholder="الخطوة الأولى…">${esc((g.steps||[]).filter(x=>!x.done).map(x=>x.t).join('\n'))}</textarea>
 <details class="grmore" ${g.why||g.obs||id?'open':''}><summary>🧭 خطة WOOP: لماذا، والعائق، و«إذا… ←…» <small>(تزيد فرص بلوغ الهدف)</small></summary>
 <label class="l">لماذا يهمني؟ (القيمة التي يخدمها)</label><textarea id="gg_why" class="f" placeholder="مثال: لأنه علم ينفع الأسر">${esc(g.why||'')}</textarea>
 <label class="l">أفضل نتيجة (Outcome): كيف تبدو حياتك حين تبلغه؟</label><textarea id="gg_out" class="f">${esc(g.out||'')}</textarea>
 <label class="l">العائق الداخلي (Obstacle): ما الذي في داخلك قد يمنعك؟</label><textarea id="gg_obs" class="f" placeholder="مثال: التسويف بعد العمل">${esc(g.obs||'')}</textarea>
 <label class="l">الخطة (Plan): إذا… فسأفعل</label>${P.map((p,i)=>`<div class="grif"><input class="f" id="gg_i${i}" value="${esc(p.i||'')}" placeholder="إذا… (موقف محدد أو العائق)"><input class="f" id="gg_th${i}" value="${esc(p.t||'')}" placeholder="فسوف… (فعل واضح، مثال: أكتب 20 دقيقة)"></div>`).join('')}
${grEv('woop')}</details>
 ${(g.steps||[]).filter(x=>x.done).length?`<small class="muted">خطوات منجزة: ${(g.steps||[]).filter(x=>x.done).length}</small>`:''}
 <button class="btn w" data-act="gr_goalsave" data-id="${id||''}">✓ احفظ الهدف</button>
 ${id?`<div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="gr_goalst" data-id="${id}" data-v="done">🏆 بلغته</button><button class="btn g" style="flex:1" data-act="gr_goalst" data-id="${id}" data-v="drop">تركته</button></div>`:''}`)}
function sheetGoalView(id){const g=grSt().goals.find(x=>x.id===id);if(!g)return;const S2=g.steps||[],d=S2.filter(x=>x.done).length;
 openSheet(`<div class="hd"><h2>🎯 ${esc(g.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><small class="muted">${esc(g.area||'')}${g.due?' · حتى '+ymdAr(new Date(g.due+'T12:00')):''}</small>${grBar(S2.length?d*100/S2.length:0)}${g.why?`<div class="kv"><span>لماذا</span><span>${esc(g.why)}</span></div>`:''}${g.out?`<div class="kv"><span>أفضل نتيجة</span><span>${esc(g.out)}</span></div>`:''}${g.obs?`<div class="kv"><span>العائق</span><span>${esc(g.obs)}</span></div>`:''}</div>
 ${(g.plans||[]).filter(p=>p.i||p.t).length?`<div class="card"><b>خطتي</b>${g.plans.filter(p=>p.i||p.t).map(p=>`<div class="grplan">إذا <b>${esc(String(p.i||"").replace(/^\s*إذا\s*/,""))}</b> ← <b>${esc(p.t)}</b></div>`).join('')}</div>`:''}
 <div class="card"><b>الخطوات (${d}/${S2.length})</b>${S2.map((x,i)=>`<button class="grrow ${x.done?'ok':''}" data-act="gr_step" data-id="${id}" data-i="${i}"><span class="grt"><b>${esc(x.t)}</b></span><span class="grchk">${x.done?'✓':''}</span></button>`).join('')||'<div class="spnote">لا خطوات بعد.</div>'}</div>
 <button class="btn g w" data-act="gr_goaledit" data-id="${id}">✏️ تعديل الهدف</button>`)}

/* العادات */
function grHabits(){const G=grSt(),H=G.habits.filter(h=>!h.arch),now=Date.now();
 const days=[...Array(7)].map((_,i)=>now-(6-i)*DAY);
 return `${grEv('hab')}<button class="btn w" data-act="gr_habnew">＋ عادة جديدة</button>
 ${H.map(h=>{const r=grReps(h);return `<div class="card grhab"><div class="grct"><b>${h.ic||'🔁'} ${esc(h.t)}</b><button class="grlnk" data-act="gr_habedit" data-id="${h.id}">تعديل</button></div>
  ${h.cue?`<small class="muted">بعد أن ${esc(h.cue)} ← ${esc(h.tiny||h.t)}</small>`:''}
  <div class="grweek">${days.map(t=>{const v=(G.log[grD(t)]&&G.log[grD(t)].h||{})[h.id],due=grDue(h,t);return `<button class="${v===1?'ok':v===-1?'sk':''} ${due?'':'off'}" data-act="gr_ht" data-id="${h.id}" data-d="${grD(t)}" ${due?'':'disabled'}><small>${new Date(t).toLocaleDateString('ar-AE',{weekday:'narrow'})}</small><span>${v===1?'✓':v===-1?'⏭':''}</span></button>`}).join('')}</div>
  <div class="kv"><span>🔥 متتالية ${grStreak(h)}</span><span>${r} مرة منذ بدأتها</span></div></div>`}).join('')||'<div class="emp">لا عادات بعد.</div>'}
 <small class="muted">اضغط اليوم مرة: ✓ فعلتُها، ومرة ثانية: ⏭ تخطٍّ بعذر (لا يكسر السلسلة)، والثالثة تمسح.</small>
 ${G.habits.filter(h=>h.arch).length?`<details class="chg"><summary><span class="cht"><b>عادات مؤرشفة (${G.habits.filter(h=>h.arch).length})</b></span></summary>${G.habits.filter(h=>h.arch).map(h=>`<div class="kv"><span>${esc(h.t)}</span><button class="grlnk" data-act="gr_habarch" data-id="${h.id}">إعادة</button></div>`).join('')}</details>`:''}`}
function sheetHabit(id){const h=id?grSt().habits.find(x=>x.id===id):{sc:'d',days:[0,1,2,3,4,5,6]};if(!h)return;const wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 openSheet(`<div class="hd"><h2>🔁 ${id?'تعديل العادة':'عادة جديدة'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${id?'':`<label class="l" style="margin-top:0">ابدأ بقالب (اختياري)</label><div class="grchips">${GR_HT.map((x,i)=>`<button class="grchip" data-act="gr_htpl" data-i="${i}">${x[0]} ${esc(x[1])}</button>`).join('')}</div>`}
 <label class="l">العادة</label><input id="gh_t" class="f" value="${esc(h.t||'')}" placeholder="مثال: القراءة">
 <label class="l">المرسى: بعد أيّ عمل ثابت في يومك؟</label><input id="gh_cue" class="f" value="${esc(h.cue||'')}" placeholder="مثال: أصلّي الفجر">
 <label class="l">النسخة الصغيرة (أقل من دقيقتين في البداية)</label><input id="gh_tiny" class="f" value="${esc(h.tiny||'')}" placeholder="مثال: أقرأ صفحة واحدة">
 <div class="row" style="gap:8px"><div style="flex:1"><label class="l">الرمز</label><input id="gh_ic" class="f" value="${esc(h.ic||'🔁')}" maxlength="4"></div><div style="flex:2"><label class="l">التكرار</label><select id="gh_sc" class="f">${['d','w','fri','mt'].map(k=>`<option value="${k}" ${h.sc===k?'selected':''}>${GR_SC[k]}</option>`).join('')}</select></div></div>
 <label class="l">وقت التذكير على الهاتف (اختياري)</label><input id="gh_at" type="time" class="f" value="${esc(h.at||'')}">
 <div class="grdays">${wd.map((n,i)=>`<label><input type="checkbox" class="gh_wd" value="${i}" ${(h.days||[]).includes(i)?'checked':''}> ${n}</label>`).join('')}</div><small class="muted">الأيام تُعتمد حين تختار «أيام أختارها».</small>
 ${grEv('hab')}
 <button class="btn w" data-act="gr_habsave" data-id="${id||''}">✓ احفظ العادة</button>
 ${id?`<button class="btn g w" style="margin-top:8px" data-act="gr_habarch" data-id="${id}">📦 أرشفة العادة</button>`:''}`)}

/* الروحانية */
function grSpToday(){const L=grLogR(grD());return `<div class="card"><b>اليوم</b>${grSpOn(Date.now()).map(x=>grSpRow(x,L)).join('')||'<div class="spnote">لا قُربات مجدولة اليوم.</div>'}</div>`}
function grKhCard(){const G=grSt(),K=grKh();return `<div class="card"><div class="grct"><b>📖 خطة الختمة</b><button class="grlnk" data-act="gr_khset">${G.kh.on?'تعديل':'إعداد'}</button></div>
  ${K?`<div class="kv"><span>وصلتَ إلى الصفحة</span><span>${G.kh.cur} من ${GR_QP}</span></div>${grBar(K.pct)}<div class="kv"><span>نصيب اليوم حتى تختم في موعدك</span><span>${K.share} صفحة</span></div><div class="kv"><span>بقي</span><span>${K.left} صفحة في ${K.days} يوماً</span></div><button class="btn g w" data-act="gr_khlog">＋ سجّل ما قرأت</button>`:'<div class="spnote">حدّد صفحتك الحالية وموعد الختم، فيحسب لك نصيب كل يوم.</div>'}</div>`}
function grSpWeek(){const G=grSt(),now=Date.now(),on=G.sp.filter(x=>x.on),wk=[...Array(7)].map((_,i)=>now-(6-i)*DAY);return `<div class="card"><b>آخر سبعة أيام</b>${on.map(x=>`<div class="grsw"><span>${x.ic} ${esc(x.t)}</span><span class="grdots">${wk.map(t=>{const Lg=G.log[grD(t)];const due=grDue(x,t),ok=Lg&&grSpDone(x,{s:Lg.s||{},h:{}});return `<span class="grdot ${!due?'off':ok?'ok':''}"></span>`}).join('')}</span></div>`).join('')}</div>`}
/* 2.96: صفحة «الروحانية» صارت قسماً مستقلاً في 19zf، وهذه احتياط للمسار القديم */
function grSp(){return grEv('sp')+grSpToday()+grKhCard()+grSpWeek()}
function sheetSpSet(){const G=grSt();
 openSheet(`<div class="hd"><h2>📿 قُرباتي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote">اختر ما تتابعه. القليل الدائم أحبّ من الكثير المنقطع، فابدأ بما تقدر على المداومة عليه.</p>
 ${G.sp.map(x=>`<div class="grspset"><label class="pchk"><input type="checkbox" class="gs_on" data-id="${x.id}" ${x.on?'checked':''}> ${x.ic} ${esc(x.t)} <small class="muted">(${GR_SC[x.sc]})</small></label>${x.kind==='cnt'?`<span class="grtg"><input type="number" min="1" class="f gs_tg" data-id="${x.id}" value="${+x.tgt||1}"> ${esc(x.unit)}</span>`:''}</div>`).join('')}
 <label class="l" style="margin-top:12px">قُربة خاصة تضيفها</label><div class="row" style="gap:8px"><input id="gs_nt" class="f" style="flex:2" placeholder="مثال: حفظ آية"><select id="gs_nsc" class="f" style="flex:1">${['d','fri','mt','bd'].map(k=>`<option value="${k}">${GR_SC[k]}</option>`).join('')}</select></div>
 <button class="btn w" style="margin-top:10px" data-act="gr_spsave">✓ احفظ</button>`)}
function sheetKh(){const K=grSt().kh,d=new Date(Date.now()+30*DAY);
 openSheet(`<div class="hd"><h2>📖 خطة الختمة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">الصفحة التي وصلتَ إليها (من ${GR_QP})</label><input id="gk_cur" type="number" min="1" max="${GR_QP}" class="f" value="${+K.cur||1}">
 <label class="l">موعد الختم</label><input id="gk_end" type="date" class="f" value="${esc(K.end||ymd(d))}">
 <div class="row" style="gap:8px;flex-wrap:wrap;margin:6px 0">${[[30,'شهر'],[60,'شهران'],[90,'ثلاثة أشهر']].map(([n,l])=>`<button class="btn g sm" data-act="gr_khq" data-n="${n}">${l}</button>`).join('')}</div>
 <button class="btn w" data-act="gr_khsave">✓ احفظ الخطة</button>${K.on?`<button class="btn g w" style="margin-top:8px" data-act="gr_khoff">إيقاف الخطة</button>`:''}`)}

/* المراجعة الأسبوعية */
function grWeekStats(){const G=grSt(),now=Date.now();let hk=0,hn=0,sk=0,sn=0;
 for(let i=0;i<7;i++){const t=now-i*DAY,L=G.log[grD(t)]||{h:{},s:{}};grHabOn(t).forEach(h=>{const v=(L.h||{})[h.id];if(v===-1)return;hn++;if(v===1)hk++});grSpOn(t).forEach(x=>{sn++;if(grSpDone(x,{s:L.s||{},h:{}}))sk++})}
 const wk=new Date(now-7*DAY).toISOString(),gs=G.goals.reduce((s,g)=>s+(g.steps||[]).filter(x=>x.done&&x.at&&x.at>wk).length,0);
 const ms=[...Array(7)].map((_,i)=>+(G.log[grD(now-i*DAY)]||{}).m||0).filter(Boolean);
 return {h:hn?Math.round(hk*100/hn):null,s:sn?Math.round(sk*100/sn):null,g:gs,m:ms.length?(ms.reduce((a,b)=>a+b,0)/ms.length).toFixed(1):null}}
function grRev(){const G=grSt(),W=grWeekStats();
 return `${grEv('rev')}
 <div class="card"><b>أسبوعك بالأرقام</b><div class="grstats"><div><b>${W.h===null?'—':W.h+'%'}</b><small>العادات</small></div><div><b>${W.s===null?'—':W.s+'%'}</b><small>القُربات</small></div><div><b>${W.g}</b><small>خطوات أهداف</small></div><div><b>${W.m||'—'}</b><small>متوسط المزاج</small></div></div></div>
 <button class="btn w" data-act="gr_revnew">🧭 ابدأ مراجعة هذا الأسبوع</button>
 ${G.revs.slice(0,12).map(r=>`<details class="chg"><summary><span class="cht"><b>${ymdAr(new Date(r.d+'T12:00'))}</b><small>العادات ${r.st&&r.st.h!=null?r.st.h+'%':'—'} · القُربات ${r.st&&r.st.s!=null?r.st.s+'%':'—'}</small></span></summary><div class="grrv">${[['ما الذي تقدّم','a'],['ما الذي تعثّر ولماذا','b'],['محاسبة النفس','c'],['نِعم الأسبوع','g'],['الأهم للأسبوع القادم','n']].filter(([,k])=>r[k]).map(([l,k])=>`<p><b>${l}:</b> ${esc(r[k])}</p>`).join('')}</div></details>`).join('')}`}
function sheetRev(){const W=grWeekStats();
 openSheet(`<div class="hd"><h2>🧭 مراجعة الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="grstats"><div><b>${W.h===null?'—':W.h+'%'}</b><small>العادات</small></div><div><b>${W.s===null?'—':W.s+'%'}</b><small>القُربات</small></div><div><b>${W.g}</b><small>خطوات</small></div></div>
 <label class="l">١. ما الذي تقدّم هذا الأسبوع؟</label><textarea id="gr_a" class="f"></textarea>
 <label class="l">٢. ما الذي تعثّر؟ ولماذا؟ وما الذي ستغيّره؟</label><textarea id="gr_b" class="f"></textarea>
 <label class="l">٣. محاسبة النفس: حقّ الله، وحقّ الأهل، وحقّ النفس</label><textarea id="gr_c" class="f" placeholder="ما الذي قصّرتُ فيه، وما الذي أحمد الله عليه؟"></textarea>
 <label class="l">٤. خمس نِعم من هذا الأسبوع</label><textarea id="gr_g" class="f" placeholder="١.\n٢.\n٣.\n٤.\n٥."></textarea>
 <label class="l">٥. الأهم للأسبوع القادم (عمل واحد أو اثنان)</label><textarea id="gr_n" class="f"></textarea>
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="gr_tojr" ${VAULT.open?'checked':''} ${VAULT.open?'':'disabled'}> احفظ نسخة في «اليوميات والامتنان»${VAULT.open?'':' (افتح الرفوف الخاصة أولاً)'}</label>
 <button class="btn w" data-act="gr_revsave">✓ احفظ المراجعة</button>`)}

/* اليوميات والامتنان: تدوينات في رف «اليوميات والامتنان» المقفل */
const grJrItems=()=>VAULT.open?S.items.filter(i=>i.field===VAULT_LIB&&i.notebook===GR_JR).sort((a,b)=>(b.created||0)-(a.created||0)):[];
function grJr(){if(!VAULT.open)return `${grEv('jr')}<div class="card"><b>🔒 مقفلة</b><div class="spnote">يومياتك في رف «${GR_JR}» ضمن الرفوف الخاصة، ولا تظهر إلا بعد فتحها بالرمز، ولا تدخل البحث ولا الذكاء.</div><button class="btn w" data-act="vault_open">🔓 افتح بالرمز</button></div>`;
 const L=grJrItems();
 return `${grEv('jr')}<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn g" data-act="gr_jrnew" data-k="am">☀️ صباحي</button><button class="btn g" data-act="gr_jrnew" data-k="pm">🌙 مسائي</button><button class="btn g" data-act="gr_jrnew" data-k="gr">🙏 نِعم</button><button class="btn g" data-act="gr_jrnew" data-k="fr">✍️ تدوينة حرة</button></div>
 <div class="sec" style="margin-top:12px">${L.length} تدوينة</div>${L.slice(0,40).map(i=>itemCard(i)).join('')||'<div class="emp">لا تدوينات بعد.</div>'}`}
const GR_JRT={am:d=>`☀️ صباح ${d}\nنيّتي اليوم:\nأهم ثلاثة أعمال:\n١.\n٢.\n٣.\n`,pm:d=>`🌙 خاتمة ${d}\nما الذي أحسنتُه اليوم؟\nما الذي كان يمكن أن يكون أفضل؟\nما الذي تعلّمته؟\n`,gr:d=>`🙏 نِعم أشكر الله عليها — ${d}\n١.\n٢.\n٣.\n٤.\n٥.\n`,fr:d=>`✍️ ${d}\n`};
function grJrNew(k){if(!VAULT.open){toast('افتح الرفوف الخاصة بالرمز أولاً');A.vault_open&&A.vault_open();return}const d=new Date().toLocaleDateString('ar-AE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 sheetCapture(null,{field:VAULT_LIB,notebook:GR_JR,text:(GR_JRT[k]||GR_JRT.fr)(d),title:({am:'صباح',pm:'خاتمة يوم',gr:'نِعم',fr:'تدوينة'}[k]||'تدوينة')+' '+new Date().toLocaleDateString('ar-AE',{day:'numeric',month:'long'})})}

/* ——— الإجراءات ——— */
Object.assign(A,{
 br_lg:(d,el)=>{const b=el.closest('.lgb'),o=b.classList.toggle('on');el.setAttribute('aria-expanded',o);try{localStorage.setItem('brLg',o?'1':'0')}catch(e){}},
 br_sp:()=>A.gr_go({v:'sp'}),
 gr_sec:d=>{S.grSec=d.p||'';render();window.scrollTo(0,0)},
 gr_go:d=>{closeSheet();S.grSec=d.v||'';A.tab({t:'grow'})},
 gr_mood:d=>{const L=grLog();L.m=+L.m===+d.v?0:+d.v;grSave();render()},
 gr_spt:d=>{const L=grLog();L.s[d.id]=L.s[d.id]?0:1;if(L.s[d.id])toast(grCheer());grSave();render()},
 gr_spc:d=>{const x=grSt().sp.find(y=>y.id===d.id);if(!x)return;const L=grLog(),n=+d.n,v=Math.max(0,(+L.s[d.id]||0)+(n===+x.tgt&&n>=10?(+x.tgt-(+L.s[d.id]||0)):n));const was=grSpDone(x,L);L.s[d.id]=v;if(!was&&grSpDone(x,L))toast(grCheer());grSave();render()},
 gr_ht:d=>{const L=grLog(d.d||grD()),v=L.h[d.id];L.h[d.id]=v===1?-1:v===-1?0:1;if(!L.h[d.id])delete L.h[d.id];if(L.h[d.id]===1)toast(grCheer());grSave();render()},
 gr_goalnew:()=>sheetGoal(''),gr_goal:d=>sheetGoalView(d.id),gr_goaledit:d=>sheetGoal(d.id),
 gr_goalsave:d=>{const t=$('#gg_t').value.trim();if(!t){toast('اكتب الهدف أولاً');return}const G=grSt();let g=d.id?G.goals.find(x=>x.id===d.id):null;
  if(!g){g={id:uid(),st:'act',created:new Date().toISOString(),steps:[]};G.goals.unshift(g)}
  const plans=[0,1,2].map(i=>({i:($('#gg_i'+i)||{}).value||'',t:($('#gg_th'+i)||{}).value||''})).map(p=>({i:p.i.trim(),t:p.t.trim()})).filter(p=>p.i||p.t);
  const done=(g.steps||[]).filter(x=>x.done),todo=$('#gg_st').value.split('\n').map(s=>s.trim()).filter(Boolean).map(t=>({t,done:false}));
  Object.assign(g,{t,why:$('#gg_why').value.trim(),area:$('#gg_ar').value,due:$('#gg_due').value,out:$('#gg_out').value.trim(),obs:$('#gg_obs').value.trim(),plans,steps:done.concat(todo)});grSave();closeSheet();render();toast('✓ حُفظ الهدف')},
 gr_goalst:d=>{const g=grSt().goals.find(x=>x.id===d.id);if(!g)return;g.st=d.v;g.end=new Date().toISOString();grSave();closeSheet();render();toast(d.v==='done'?'🏆 مبارك! بلغتَ هدفك':'نُقل الهدف إلى المتروك')},
 gr_step:d=>{const g=grSt().goals.find(x=>x.id===d.id);if(!g)return;const s=g.steps[+d.i];s.done=!s.done;s.at=s.done?new Date().toISOString():'';if(s.done)toast(grCheer());grSave();sheetGoalView(d.id);render()},
 gr_habnew:()=>sheetHabit(''),gr_habedit:d=>sheetHabit(d.id),
 gr_habsave:d=>{const t=$('#gh_t').value.trim();if(!t){toast('اكتب العادة أولاً');return}const G=grSt();let h=d.id?G.habits.find(x=>x.id===d.id):null;if(!h){h={id:uid(),created:new Date().toISOString()};G.habits.push(h)}
  Object.assign(h,{t,cue:$('#gh_cue').value.trim(),tiny:$('#gh_tiny').value.trim(),ic:$('#gh_ic').value.trim()||'🔁',sc:$('#gh_sc').value,at:($('#gh_at')||{}).value||'',days:[...document.querySelectorAll('.gh_wd:checked')].map(x=>+x.value)});grSave();closeSheet();render();toast('✓ حُفظت العادة')},
 gr_habarch:d=>{const h=grSt().habits.find(x=>x.id===d.id);if(!h)return;h.arch=!h.arch;if(h.arch)h.archAt=grD();else delete h.archAt;grSave();closeSheet();render()},
 gr_spset:()=>sheetSpSet(),
 gr_spsave:()=>{const G=grSt();document.querySelectorAll('.gs_on').forEach(c=>{const x=G.sp.find(y=>y.id===c.dataset.id);if(x)x.on=c.checked});document.querySelectorAll('.gs_tg').forEach(c=>{const x=G.sp.find(y=>y.id===c.dataset.id);if(x)x.tgt=Math.max(1,+c.value||1)});
  const nt=$('#gs_nt').value.trim();if(nt)G.sp.push({id:'u'+uid().slice(0,6),ic:'🤲',t:nt,kind:'chk',unit:'',tgt:0,sc:$('#gs_nsc').value,on:true});grSave();closeSheet();render();toast('✓ حُفظت قُرباتك')},
 gr_khset:()=>sheetKh(),gr_khq:d=>{$('#gk_end').value=ymd(Date.now()+(+d.n)*DAY)},
 gr_khsave:()=>{const K=grSt().kh;K.cur=Math.min(GR_QP,Math.max(1,+$('#gk_cur').value||1));K.end=$('#gk_end').value;K.on=!!K.end;K.start=K.start||grD();grSave();closeSheet();render();toast('✓ حُفظت خطة الختمة')},
 gr_khoff:()=>{grSt().kh.on=false;grSave();closeSheet();render()},
 gr_khlog:d=>{if(!d||!d.n){sheetKhLog();return}const n=Math.round(+d.n);if(!(n>0))return;closeSheet();const K=grSt().kh,L=grLog();K.cur=Math.min(GR_QP+1,(+K.cur||1)+n);L.kp=(+L.kp||0)+n;const q=grSt().sp.find(x=>x.id==='wird');if(q)L.s.wird=(+L.s.wird||0)+n;grSave();render();toast(K.cur>GR_QP?'🎉 ختمتَ القرآن! تقبّل الله منك':grCheer())},
 gr_revnew:()=>sheetRev(),
 gr_revsave:async()=>{const r={d:grD(),st:grWeekStats()};['a','b','c','g','n'].forEach(k=>r[k]=$('#gr_'+k).value.trim());if(!['a','b','c','g','n'].some(k=>r[k])){toast('اكتب شيئاً في المراجعة أولاً');return}
  const G=grSt();G.revs=G.revs.filter(x=>x.d!==r.d);G.revs.unshift(r);G.revs=G.revs.slice(0,104);grSave();
  const toJr=$('#gr_tojr')&&$('#gr_tojr').checked&&VAULT.open;closeSheet();
  if(toJr){const txt=`🧭 مراجعة الأسبوع — ${ymdAr(new Date())}\n\nما الذي تقدّم:\n${r.a}\n\nما الذي تعثّر:\n${r.b}\n\nمحاسبة النفس:\n${r.c}\n\nنِعم الأسبوع:\n${r.g}\n\nالأهم للأسبوع القادم:\n${r.n}`;
   try{const it=fix({id:uid(),text:txt,title:'مراجعة الأسبوع '+new Date().toLocaleDateString('ar-AE',{day:'numeric',month:'long'}),field:VAULT_LIB,notebook:GR_JR,created:Date.now()});S.items.unshift(it);save()}catch(e){toast('حُفظت المراجعة، وتعذّر نسخها إلى اليوميات')}}
  render();toast('✓ حُفظت مراجعة الأسبوع، بارك الله في أسبوعك القادم')},
 gr_jrnew:d=>grJrNew(d.k),
 gr_cfg:()=>{const C=grSt().cfg;C.revDay=+$('#grc_rd').value;C.evH=+$('#grc_eh').value;C.rem=$('#grc_rem').checked;C.revRem=$('#grc_rr').checked;C.amT=$('#grc_am').value||'06:30';C.pmT=$('#grc_pm').value||'17:00';C.adhRem=$('#grc_adh').checked;grSave();toast('✓ حُفظت إعدادات النمو الشخصي');if(typeof pushSyncSoon==='function')pushSyncSoon(500);sheetSettings('grow')}});

/* إعدادات القسم في صفحة الإعدادات */
function setGrowBody(){const C=grSt().cfg,wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 const lk=(v,t,d)=>`<div class="card"><b>${t}</b><div style="color:var(--muted);font-size:14px;line-height:1.8;margin:4px 0 10px">${d}</div><button class="btn g" data-act="gr_go" data-v="${v}">فتح</button></div>`;
 return `<div class="card"><b>⏰ التذكيرات</b>
  <label class="l">يوم المراجعة الأسبوعية</label><select id="grc_rd" class="f">${wd.map((n,i)=>`<option value="${i}" ${+C.revDay===i?'selected':''}>${n}</option>`).join('')}</select>
  <label class="l">وقت التذكير المسائي بما بقي من القُربات والعادات</label><select id="grc_eh" class="f">${[18,19,20,21,22].map(h=>`<option value="${h}" ${+C.evH===h?'selected':''}>${h}:00</option>`).join('')}</select>
  <label class="l">وقت تذكير أذكار الصباح والمساء</label><div class="row" style="gap:8px"><input id="grc_am" type="time" class="f" value="${esc(C.amT||'06:30')}"><input id="grc_pm" type="time" class="f" value="${esc(C.pmT||'17:00')}"></div>
  <label class="pchk" style="margin-top:8px"><input type="checkbox" id="grc_adh" ${C.adhRem!==false?'checked':''}> تذكير بأذكار الصباح والمساء إن لم أسجّلها</label>
  <label class="pchk" style="margin-top:8px"><input type="checkbox" id="grc_rem" ${C.rem?'checked':''}> تذكير مسائي إذا بقي شيء من يومك</label>
  <label class="pchk"><input type="checkbox" id="grc_rr" ${C.revRem?'checked':''}> تذكير بالمراجعة الأسبوعية</label>
  <small class="muted">تصل على الهاتف ضمن فئة «⭐ المهم فقط» في إشعارات الهاتف.</small>
  <button class="btn w" style="margin-top:10px" data-act="gr_cfg">✓ احفظ</button></div>
 ${lk('sp','📿 القُربات وخطة الختمة','اختيار القُربات وأهدافها وجداولها، وخطة الختمة.')}${lk('hab','🔁 العادات','إضافة العادات وتعديلها وأرشفتها.')}${lk('goals','🎯 الأهداف','الأهداف القائمة والمبلوغة.')}`}

/* إشعارات الهاتف: يُستدعى من جدولة 07c ضمن فئة «المهم» */
function growPush(out,now){try{const G=grSt(),C=G.cfg;if(C.rem){for(let i=0;i<3;i++){const t=now+i*DAY,at=pushAt(t,+C.evH||21);if(at<now-600e3)continue;const P=i===0?grDayPct(t):{k:0,n:grSpOn(t).length+grHabOn(t).length};if(!P||!P.n||(i===0&&P.k>=P.n))continue;
   out.push({k:'c:gr:ev:'+grD(t),cat:'imp',at,exp:pushAt(t,23,59),t:'🌱 لحظة لنفسك',b:'القليل الدائم خير: افتح «النمو الشخصي» حين يناسبك',u:'/?go=grow'})}}
  if(C.revRem){const last=G.revs[0];for(let i=0;i<8;i++){const t=now+i*DAY;if(new Date(t).getDay()!==+C.revDay)continue;if(last&&grD(t)===last.d)break;const at=pushAt(t,20);if(at<now-600e3)continue;out.push({k:'c:gr:rev:'+grD(t),cat:'imp',at,exp:pushAt(t,23,59)+DAY,t:'🧭 حان وقت مراجعة الأسبوع',b:'خمس دقائق: ما تقدّم، وما تعثّر، ومحاسبة النفس، ونِعم الأسبوع',u:'/?go=grow'});break}}}catch(e){}}

const GR_HT=[['📖','القراءة','أصلّي الفجر','أقرأ صفحتين'],['🚶','المشي','أتناول العشاء','أمشي 10 دقائق'],['💧','شرب الماء','أستيقظ','أشرب كوب ماء'],['🌙','النوم مبكراً','أصلّي العشاء','أطفئ الشاشات قبل النوم بنصف ساعة'],['✍️','الكتابة','أنتهي من الفطور','أكتب فقرة واحدة'],['📞','صلة الرحم','أصلّي الجمعة','أتصل بقريب واحد'],['🏋️','تمارين القوة','أعود من الدوام','أؤدي تمريناً واحداً'],['📵','تقليل الهاتف','أدخل البيت','أضع الهاتف في مكانه']];
function sheetKhLog(){const K=grKh();openSheet(`<div class="hd"><h2>📖 سجّل ما قرأت</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${K?`<p class="spnote" style="margin-top:0">نصيب اليوم ${K.share} صفحة، وقرأت ${K.today}.</p>`:''}
 <div class="grbig">${[[1,'صفحة'],[2,'صفحتان'],[5,'5 صفحات'],[10,'10 صفحات'],[20,'جزء كامل']].map(([n,l])=>`<button data-act="gr_khlog" data-n="${n}"><b dir="ltr">+${n}</b><small>${l}</small></button>`).join('')}${K&&K.share>0?`<button class="pri" data-act="gr_khlog" data-n="${Math.max(1,K.share-K.today)}"><b>✓</b><small>أكملت نصيب اليوم</small></button>`:''}</div>
 <label class="l">عدد آخر</label><div class="row" style="gap:8px"><input id="gk_n" type="number" min="1" class="f" style="flex:1" inputmode="numeric"><button class="btn" data-act="gr_khn">سجّل</button></div>`)}
Object.assign(A,{gr_area:d=>{$('#gg_ar').value=d.v;document.querySelectorAll('#sheet .grchip[data-act=gr_area]').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))},
 gr_htpl:d=>{const x=GR_HT[+d.i];if(!x)return;$('#gh_ic').value=x[0];$('#gh_t').value=x[1];$('#gh_cue').value=x[2];$('#gh_tiny').value=x[3]},
 gr_khn:()=>{const n=Math.round(+$('#gk_n').value);if(n>0)A.gr_khlog({n})}});

/* تذكيرات الأذكار والعادات بوقتها (فئة «المهم فقط») */
function growPush2(out,now){try{const G=grSt(),C=G.cfg,at=(t,hm)=>{const [h,m]=String(hm).split(':').map(Number);return pushAt(t,h||0,m||0)};
 for(let i=0;i<3;i++){const t=now+i*DAY,d=grD(t),L=G.log[d]||{h:{},s:{}};
  if(C.adhRem!==false)[['am',C.amT||'06:30','📿 أذكار الصباح','حصّن يومك بأذكار الصباح'],['pm',C.pmT||'17:00','📿 أذكار المساء','وقت أذكار المساء']].forEach(([id,tm,ti,b])=>{const x=G.sp.find(y=>y.id===id);if(!x||!x.on||(L.s||{})[id])return;const a=at(t,tm);if(a<now-600e3)return;out.push({k:'c:gr:adh:'+id+':'+d,cat:'imp',at:a,exp:a+4*3600e3,t:ti,b,u:'/?go=wird'+id})});
  G.habits.filter(h=>!h.arch&&h.at&&grDue(h,t)&&!(L.h||{})[h.id]).forEach(h=>{const a=at(t,h.at);if(a<now-600e3)return;out.push({k:'c:gr:hb:'+h.id+':'+d,cat:'imp',at:a,exp:pushAt(t,23,59),t:(h.ic||'🔁')+' '+h.t,b:h.tiny?'ابدأ بالنسخة الصغيرة: '+h.tiny:'حان وقت عادتك',u:'/?go=grow'})})}
}catch(e){}}
{const _gp=growPush;growPush=function(out,now){_gp(out,now);growPush2(out,now)}}
