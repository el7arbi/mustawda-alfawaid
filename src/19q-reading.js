/* «قراءاتي» (v2.75): واجهة القراءة الذاتية — الكتب بأغراضها وطرقها، والجلسات، والمؤشرات، والإنجازات، ونصائح متجددة،
   مربوطة بالمراجعة المتباعدة والبطاقات والتأليف والنمو الشخصي. المرجع: مستند «أنواع القراءة في قراءاتي» المعتمد 26/12/2026 */
const RD_PUR=[
 ['tkh','🎓','تخصصية','تأصيل ثم تعمق ثم رسوخ في تخصصك: القانون، والإرشاد الأسري وعلم النفس، والمهني والإداري'],
 ['shr','📿','شرعية','الفقه والعقيدة والتفسير وعلوم القرآن والقواعد الفقهية والأصولية'],
 ['ist','🔭','استطلاعية','المعرفة والأفكار والفلسفة، ومهارات التعلم، وكتب المتعة النافعة'],
 ['mhr','🛠','مهارية','إدارة الحياة وتنمية الذات ومهارات العرض وغيرها'],
 ['tal','✍️','تأليفية','موضوعات أبحاثك ومشاريع تأليفك'],
 ['kas','🔎','استكشافية','تعرف محتوى الكتاب ومستواه ومناسبته لك دون قراءته كاملاً، أو تقتنيه مرجعاً']];
const RD_METH=[
 ['kash','🔎','استكشافية','تصفّح العنوان والمقدمة والفهرس والخاتمة في دقائق','تصفّح العنوان والمقدمة والفهرس والخاتمة في دقائق لا تعدو الخمس، ثم أجب عن أسئلة الاستكشاف الأربعة وقرّر أي قراءة يستحق الكتاب.'],
 ['dars','📝','درس وتحصيل','قراءة متأنية بالضبط والتلخيص والمراجعة','اقرأ متأنياً، وقيّد فوائد كل فصل، واسترجع في آخر الجلسة دون النظر في الكتاب. وجرّب الجلسة الموجّهة SQ3R.'],
 ['ntq','🎯','انتقائية','أبواب أو فصول بعينها','حدّد المسألة أو الباب قبل أن تفتح الكتاب، وابدأ من الفهرس، ولا تُلزم نفسك بما سواه.'],
 ['sr3','⚡','سريعة','لالتقاط النافع','التقط النافع وقيّده، ولا تقف عند كل جملة. السرعة هنا للتصفح لا للتأصيل.'],
 ['tam','💭','تأملية ناقدة','التأمل في الأفكار ونقدها بآدابه','قف عند الفكرة واسأل: ماذا يقول؟ هل هو صحيح كله أو بعضه؟ ما أهميته لي؟ ولا تقابل الكلام بالمغاضبة ولا بالتصديق قبل البرهان.'],
 ['nkh','✂️','النخل','تقييد كل فائدة من الكتاب','قيّد كل فائدة برقم صفحتها حين تمرّ بك، فزر «＋ فائدة» حاضر في كل جلسة.']];
const RD_DEG=['تأصيل','تعمّق','رسوخ'];
const RD_ST=[['now','أقرأ الآن'],['want','أريد قراءته'],['done','أنهيته'],['drop','توقفت']];
const RD_COL={tkh:'#3a7ca5',shr:'#2f8f62',ist:'#c28a2a',mhr:'#8a5cc2',tal:'#c45a3c',kas:'#6f8199'};
const RD_EXQ=[['fan','ما فنّه وموضوعه؟'],['fit','هل يناسبني الآن؟'],['aut','من مؤلفه وما منهجه؟'],['dsv','أي قراءة يستحق؟']];
const rdPur=k=>RD_PUR.find(x=>x[0]===k)||['','📘','بلا غرض',''],rdMth=k=>RD_METH.find(x=>x[0]===k)||null;
function rdSpecPur(sp){sp=String(sp||'');if(/شريع|فقه|عقيد|تفسير/.test(sp))return 'shr';if(/مهار|تنمية/.test(sp))return 'mhr';if(/فلسف|فكر|اجتماع|تاريخ|سير/.test(sp))return 'ist';return 'tkh'}
function rdSt(){PREFS.rd=PREFS.rd||{};const R=PREFS.rd;R.b=R.b||[];R.s=R.s||[];R.tips=R.tips||[];R.cfg=R.cfg||{};const D={dmin:30,yr:{},push:true,gap:2,hab:'',ygoal:''};for(const k in D)if(!(k in R.cfg))R.cfg[k]=D[k];
 if(!R.mig&&S.items&&S.items.length>20)rdMig(R);return R}
const rdB=id=>rdSt().b.find(b=>b.id===id),rdSesOf=id=>rdSt().s.filter(s=>s.b===id).sort((a,b)=>b.d-a.d);
function rdSpecs(){const L=(PREFS.subs&&PREFS.subs[LP_LIB+'|'+LP_BKS])||[];const sp=L.filter(x=>!x.includes('>'));rdSt().b.forEach(b=>{if(b.spec&&!sp.includes(b.spec))sp.push(b.spec)});return sp}
function rdTop(b){return (b.spec||'عام')+' > '+String(b.t||'').trim()}
function rdItems(b){const t=b.top||rdTop(b);return S.items.filter(i=>!isVault(i)&&i.field===LP_LIB&&i.notebook===LP_BKS&&(i.topic===t||String(i.topic||'').startsWith(t+' >')))}
function rdMig(R){const G={};S.items.forEach(i=>{if(i.field!==LP_LIB||i.notebook!==LP_BKS||!i.topic)return;const seg=String(i.topic).split('>').map(x=>x.trim()).filter(Boolean);if(seg.length<2)return;const k=seg[0]+' > '+seg[1];(G[k]=G[k]||{sp:seg[0],t:seg[1],L:[]}).L.push(i)});
 Object.entries(G).forEach(([k,g])=>{if(R.b.some(b=>b.top===k))return;const r=(g.L.find(i=>i.ref&&i.ref.author)||{}).ref||{};const m=g.L.map(i=>(i.media||[]).find(x=>x.k==='img'&&x.p)).find(Boolean);
  R.b.push({id:uid(),t:g.t,aut:r.author||'',spec:g.sp,sub:'',pur:rdSpecPur(g.sp),deg:'',meth:'',st:'done',pg:0,cur:0,cov:m?m.p:'',src:{p:1},rate:0,val:0,rev:'',nr:1,ex:{},top:k,add:Math.min(...g.L.map(i=>+i.created||Date.now())),fin:0,imp:1})});
 R.mig=1;setTimeout(()=>prefsSave(),50)}
/* المؤشرات */
const rdDay=t=>ymd(t||Date.now());
function rdDays(){const M={};rdSt().s.forEach(s=>{const d=s.day||rdDay(s.d);M[d]=(M[d]||0)+(+s.m||0)});return M}
function rdStreak(){const M=rdDays();let n=0;for(let i=0;i<800;i++){const d=rdDay(Date.now()-i*DAY);if(M[d])n++;else if(i===0)continue;else break}return n}
function rdBest(){const ks=Object.keys(rdDays()).sort();let b=0,c=0,prev=null;ks.forEach(k=>{const t=Date.parse(k+'T12:00:00');c=prev&&Math.round((t-prev)/DAY)===1?c+1:1;prev=t;b=Math.max(b,c)});return b}
function rdWeek(off){off=off||0;const R=rdSt(),from=sod()-(6+off*7)*DAY,to=sod()+DAY-off*7*DAY;const L=R.s.filter(s=>s.d>=from&&s.d<to);const pur={};let min=0,pages=0;
 L.forEach(s=>{const b=rdB(s.b);const m=+s.m||0;min+=m;pages+=Math.max(0,(+s.p2||0)-(+s.p1||0));const k=b?b.pur||'':'';if(k)pur[k]=(pur[k]||0)+m});
 const bars=[...Array(7)].map((_,i)=>{const t=from+i*DAY,d=rdDay(t);return {d,t,m:L.filter(s=>(s.day||rdDay(s.d))===d).reduce((a,s)=>a+(+s.m||0),0)}});
 return {min,pages,days:new Set(L.map(s=>s.day||rdDay(s.d))).size,pur,bars,n:L.length}}
function rdYear(y){y=y||new Date().getFullYear();return rdSt().b.filter(b=>b.st==='done'&&b.fin&&new Date(b.fin).getFullYear()===y)}
function rdPace(b){const L=rdSesOf(b.id).filter(s=>(+s.p2||0)>(+s.p1||0));const pg=L.reduce((a,s)=>a+(s.p2-s.p1),0),m=L.reduce((a,s)=>a+(+s.m||0),0);
 const recent=rdSt().s.filter(s=>s.b===b.id&&s.d>Date.now()-14*DAY);const days=new Set(recent.map(s=>s.day||rdDay(s.d))).size;const rp=recent.reduce((a,s)=>a+Math.max(0,(+s.p2||0)-(+s.p1||0)),0);
 return {pph:m?Math.round(pg*60/m):0,pdy:rp?rp/14:0,days}}
function rdEta(b){if(!b.pg||b.cur>=b.pg)return '';const p=rdPace(b);if(!p.pdy)return '';const d=Math.ceil((b.pg-b.cur)/p.pdy);return d<=1?'تنهيه غداً على وتيرتك':d<60?'تنهيه في نحو '+d+' يوماً على وتيرتك':''}
const rdPct=b=>b.st==='done'?100:b.pg?Math.min(100,Math.round((+b.cur||0)*100/b.pg)):0;
const rdMinStr=m=>m>=60?(Math.floor(m/60)+' س'+(m%60?' '+m%60+' د':'')):(m+' د');
/* الأغلفة */
function rdHue(s){let h=0;String(s||'').split('').forEach(c=>{h=(h*31+c.charCodeAt(0))%360});return h}
function rdCov(b,cls){const c=b.cov?lpCovImg(b.cov):'';if(c)return `<span class="rdcov ${cls||''}">${c}</span>`;const h=rdHue(b.spec||b.t);
 return `<span class="rdcov rdgc ${cls||''}" style="--h:${h}"><i>${esc(rdPur(b.pur)[1])}</i><b>${esc(String(b.t||'').slice(0,46))}</b><small>${esc(String(b.aut||'').slice(0,30))}</small></span>`}
/* الإنجازات */
const RD_ACH=[
 ['b1','📘','أول كتاب','أنهيت كتاباً',()=>rdSt().b.filter(b=>b.st==='done').length,1],
 ['b5','📚','خمسة كتب','خمسة كتب منتهية',()=>rdSt().b.filter(b=>b.st==='done').length,5],
 ['b12','🏛','اثنا عشر كتاباً','اثنا عشر كتاباً منتهياً',()=>rdSt().b.filter(b=>b.st==='done').length,12],
 ['st7','🔥','أسبوع متصل','سبعة أيام قراءة متتالية',()=>rdBest(),7],
 ['st30','⚡','شهر متصل','ثلاثون يوماً متتالية',()=>rdBest(),30],
 ['h10','⏱','عشر ساعات','عشر ساعات في جلسات القراءة',()=>Math.floor(rdSt().s.reduce((a,s)=>a+(+s.m||0),0)/60),10],
 ['h50','🕰','خمسون ساعة','خمسون ساعة قراءة',()=>Math.floor(rdSt().s.reduce((a,s)=>a+(+s.m||0),0)/60),50],
 ['fw50','✍️','خمسون فائدة','خمسون فائدة من كتبك',()=>rdSt().b.reduce((a,b)=>a+rdItems(b).length,0),50],
 ['sp3','🧭','ثلاثة تخصصات','قرأت في ثلاثة تخصصات',()=>new Set(rdSt().b.filter(b=>b.st!=='want').map(b=>b.spec)).size,3],
 ['nr2','🔁','قراءة الرسوخ','أعدت كتاباً مؤسِّساً',()=>rdSt().b.filter(b=>(b.nr||1)>1).length,1],
 ['shr','📿','الكتاب الشرعي','أنهيت كتاباً في القراءة الشرعية',()=>rdSt().b.filter(b=>b.st==='done'&&b.pur==='shr').length,1],
 ['tal','🖋','مادة للتأليف','ربطت كتاباً بمشروع تأليف',()=>rdSt().b.filter(b=>b.auk).length,1]];
function rdAch(){return RD_ACH.map(([id,ic2,t,d,f,n])=>{let v=0;try{v=f()}catch(e){}return {id,ic:ic2,t,d,v:Math.min(v,n),n,ok:v>=n}})}
/* النصائح: بذور موثقة + ما يجلبه البحث */
const RD_SEED=[
 {id:'s1',t:'استرجع بدل أن تعيد القراءة',tip:'إذا انتهيت من فصل فأغلق الكتاب واكتب أهم ما بقي في ذهنك، ثم ارجع لتصحح. الاسترجاع يثبّت المعلومة أكثر من إعادة القراءة.',src:'Dunlosky et al., 2013؛ Adesope et al., 2017',url:'https://consensus.app/papers/details/w:963ffed7-eead-4f23-951d-0a4b16798b03/',tag:'التذكر'},
 {id:'s2',t:'وزّع مراجعة الكتاب على أيام',tip:'مراجعة الفوائد على فترات متباعدة أنفع من مراجعتها دفعة واحدة، ولهذا تدخل فوائد كتبك «مراجعة اليوم».',src:'Mawson et al., 2025',url:'https://consensus.app/papers/details/w:d642f7a6-59ec-493a-9809-39b10cf828d6/',tag:'التذكر'},
 {id:'s3',t:'اقرأ لتجيب عن سؤال',tip:'اكتب قبل الجلسة سؤالاً تريد جوابه، وأجب عنه في آخرها. توليد الأسئلة أثناء القراءة يحسّن الفهم.',src:'Joseph et al., 2015',url:'https://consensus.app/papers/details/w:5475d12f-3892-41b3-8de2-093ba09ecfa1/',tag:'الفهم'},
 {id:'s4',t:'اشرح لنفسك: لماذا؟ وبماذا يرتبط؟',tip:'حين تمرّ بفكرة مهمة، اشرحها لنفسك بكلماتك واربطها بما تعرف. الشرح الذاتي يرفع الفهم العميق.',src:'Chi et al., 1994',url:'https://consensus.app/papers/details/w:b2e0969d-4c3e-4a6b-bb3f-ba8d8cc21d3a/',tag:'الفهم'},
 {id:'s5',t:'التظليل وحده لا يكفي',tip:'التظليل والتلخيص وإعادة القراءة قليلة النفع إذا اقتصرت عليها. ظلّل ثم حوّل المظلَّل إلى سؤال تسترجعه.',src:'Dunlosky et al., 2013',url:'https://consensus.app/papers/details/w:963ffed7-eead-4f23-951d-0a4b16798b03/',tag:'التقييد'},
 {id:'s6',t:'استكشف الكتاب قبل أن تقرأه',tip:'تصفّح العنوان والمقدمة والفهرس والخاتمة في دقائق، ثم قرّر أي قراءة يستحق الكتاب.',src:'فهد الحمود، «قراءة القراءة»',url:'',tag:'الفهم'},
 {id:'s7',t:'اجعل معظم قراءتك في فنّك',tip:'علاج التشتت في القراءة أن تقضي معظمها في فن واحد، فتكون متخصصاً في مادة مثقفاً في الجملة.',src:'فهد الحمود، «قراءة القراءة»',url:'',tag:'التخصص'},
 {id:'s8',t:'أعد الكتاب المؤسِّس',tip:'قراءة كتاب واحد ثلاث مرات غالباً أنفع من قراءة ثلاثة كتب في الموضوع نفسه. هذه درجة «الرسوخ».',src:'فهد الحمود، «قراءة القراءة»',url:'',tag:'التخصص'},
 {id:'s9',t:'قيّد الفائدة الآن',tip:'لا تؤجل تقييد الفائدة على أمل العودة إلى الكتاب، فقد لا تعود. قيّدها برقم صفحتها حين تمرّ بك.',src:'فهد الحمود، «قراءة القراءة»',url:'',tag:'التقييد'},
 {id:'s10',t:'التأمل بعد الفراغ هو الثمرة',tip:'إذا أنهيت الكتاب فاسأل نفسك: ما خلاصته؟ وما الذي أضافه لي؟ وأين أستعمله؟',src:'فهد الحمود، «قراءة القراءة»',url:'',tag:'النقد'},
 {id:'s11',t:'لا تغضب ولا تصدّق قبل البرهان',tip:'في القراءة الناقدة افهم قول المؤلف قبل أن تحكم عليه، ولا تقابله بالمغاضبة ولا بالتسليم قبل الدليل.',src:'فهد الحمود ناقلاً عن ابن حزم، «قراءة القراءة»',url:'',tag:'النقد'},
 {id:'s12',t:'الورق لكتب التأصيل',tip:'الفهم على الورق أفضل قليلاً في النصوص المعلوماتية، والفرق يقلّ إذا لم تحتج إلى التمرير.',src:'Delgado et al., 2018',url:'https://consensus.app/papers/details/w:79b5b2f4-41b5-4e46-8a11-9e6ee195ddcb/',tag:'التركيز'},
 {id:'s13',t:'خذ فواصل منتظمة',tip:'الفواصل المنتظمة في جلسة طويلة حسّنت المزاج وقلّلت التعب في دراسة، ولم تجد أخرى فرقاً في الإنجاز. جرّب ما يناسبك: 25/5 أو 50/10 أو مرن.',src:'Biwer et al., 2023؛ Smits et al., 2025',url:'https://consensus.app/papers/details/w:4e31f394-8c71-4f5a-914d-77d052d987d0/',tag:'التركيز'},
 {id:'s14',t:'يوم للثقافة ويومان للتبحر',tip:'اجعل الجزء الأكبر من وقتك للتأصيل والتعمق في فنّك، واترك للثقافة العامة نصيباً أقل منتظماً.',src:'علي العمران، «اقرأ وارقَ» (من ملخصك)',url:'',tag:'العادة'},
 {id:'s15',t:'أسئلة أدلر الأربعة',tip:'عمّ يتحدث الكتاب كله؟ وماذا يقول بالتفصيل؟ وهل هو صحيح كله أو بعضه؟ وما أهميته لي؟',src:'Mortimer Adler, How to Read a Book (عرض fs.blog)',url:'https://fs.blog/how-to-read-a-book/',tag:'النقد'}];
const rdTips=()=>(rdSt().tips||[]).concat(RD_SEED);
function rdTipIdx(){const L=rdTips();if(S.rdTip==null){const n=Math.floor((sod()+4*3600e3)/DAY);S.rdTip=n%L.length}return ((S.rdTip%L.length)+L.length)%L.length}
/* واجهة القسم */
function rdRing(p,big,lab,sub){p=Math.max(0,Math.min(100,Math.round(p||0)));return `<div class="rdring ${big?'big':''}" style="--p:${p}%"><div><b>${lab}</b>${sub?`<small>${sub}</small>`:''}</div></div>`}
function rdNowCard(b){const p=rdPct(b),eta=rdEta(b),run=rdRunFor(b.id);
 return `<div class="rdnow" style="--h:${rdHue(b.spec||b.t)}"><button class="rdnowc" data-act="rd_open" data-id="${b.id}">${rdCov(b,'lg')}</button>
 <div class="rdnowt"><span class="rdpl" style="--c:${RD_COL[b.pur]||'#888'}">${rdPur(b.pur)[1]} ${rdPur(b.pur)[2]}${b.deg?' · '+esc(b.deg):''}</span>
 <b data-act="rd_open" data-id="${b.id}">${esc(b.t)}</b><small>${esc(b.aut||'')}</small>
 <div class="rdbar"><i style="width:${p}%"></i></div><small class="rdmeta">${b.pg?`ص ${+b.cur||0} من ${b.pg} · ${p}%`:'أضف عدد الصفحات لتتبّع التقدم'}${eta?' · '+eta:''}</small>
 <div class="rdnowb">${run?`<button class="btn s" data-act="rd_ses" data-id="${b.id}">⏱ ${rdClk()} · تابع</button>`:`<button class="btn" data-act="rd_ses" data-id="${b.id}">▶ جلسة</button>`}<button class="btn g" data-act="rd_fw" data-id="${b.id}">＋ فائدة</button></div></div></div>`}
function rdTile(ic2,v,l,act){return `<button class="rdtile" ${act||''}><span>${ic2}</span><b>${v}</b><small>${l}</small></button>`}
function rdView(){const R=rdSt();if(S.rdB){const b=rdB(S.rdB);if(b)return rdBookView(b);S.rdB=null}
 const W=rdWeek(),y=new Date().getFullYear(),yg=+R.cfg.yr[y]||0,yd=rdYear(y).length,now=R.b.filter(b=>b.st==='now'),st=rdStreak(),today=(rdDays()[rdDay()]||0),dm=+R.cfg.dmin||30;
 const tot=Object.values(W.pur).reduce((a,v)=>a+v,0),tk=(W.pur.tkh||0),warn=tot>=60&&tk*2<tot;
 const mx=Math.max(dm,...W.bars.map(x=>x.m));
 const tip=rdTips()[rdTipIdx()];
 const due=rdDue(),A_=rdAch(),ok=A_.filter(a=>a.ok).length;
 return `<div class="sthd"><button class="ib" data-act="ln_sec" data-p="">${ic('chev')}</button><h2>📖 قراءاتي</h2><button class="ib rdcfgb" data-act="rd_cfg" aria-label="إعدادات القراءة">${ic('gear')}</button></div>
 <div class="card rdhero"><div class="rdhtx"><small>${esc(nf({weekday:'long',day:'numeric',month:'long'}).format(new Date()))}</small><h3>${today?`قرأت اليوم ${rdMinStr(today)}`:now.length?'جلستك اليوم بانتظارك':'ابدأ رحلتك بكتاب'}</h3>
 <p>${st>1?`🔥 ${st} أيام متتالية`:st===1?'🔥 بدأت سلسلتك':'لا سلسلة بعد'} · ${now.length} ${now.length===1?'كتاب مفتوح':'كتب مفتوحة'}</p></div>
 <div class="rdrings">${rdRing(today*100/dm,1,today+'/'+dm,'دقيقة اليوم')}${rdRing(yg?yd*100/yg:0,0,yd+(yg?'/'+yg:''),'كتب '+y)}</div></div>
 ${S.rdT&&S.rdT.bid&&rdB(S.rdT.bid)?`<button class="card rdlive" data-act="rd_ses" data-id="${S.rdT.bid}"><span class="rdpulse"></span><b>جلسة جارية: ${esc(rdB(S.rdT.bid).t)}</b><span data-rdclk>${rdClk()}</span></button>`:''}
 ${now.length?`<div class="sec"><span>أقرأ الآن</span><a class="lnk" data-act="rd_add">＋ كتاب</a></div><div class="rdnows">${now.map(rdNowCard).join('')}</div>`:`<button class="card rdempty" data-act="rd_add"><span>📚</span><b>أضف الكتاب الذي تقرؤه الآن</b><small>ابحث عنه بالعنوان، فيُجلب غلافه وعدد صفحاته</small></button>`}
 <div class="rdtiles">${rdTile('⏱',rdMinStr(W.min),'آخر 7 أيام')}${rdTile('📄',W.pages,'صفحة')}${rdTile('📅',W.days+'/7','أيام القراءة')}${rdTile('🏅',ok+'/'+A_.length,'إنجاز','data-act="rd_ach"')}</div>
 <div class="card rdweek"><div class="rdwh"><b>أسبوعك</b><small>${W.n} ${W.n===1?'جلسة':'جلسات'}</small></div><div class="rdbars">${W.bars.map(x=>`<div class="rdbc ${x.d===rdDay()?'td':''}"><i style="height:${Math.max(x.m?6:2,Math.round(x.m*100/mx))}%" title="${x.m} د"></i><small>${esc(nf({weekday:'narrow'}).format(new Date(x.t)))}</small></div>`).join('')}<span class="rdgoal" style="bottom:${Math.round(dm*100/mx)}%"></span></div>
 ${tot?`<div class="rdbal">${RD_PUR.filter(p=>W.pur[p[0]]).map(p=>`<i style="flex:${W.pur[p[0]]};background:${RD_COL[p[0]]}" title="${p[2]}"></i>`).join('')}</div><div class="rdleg">${RD_PUR.filter(p=>W.pur[p[0]]).map(p=>`<span><i style="background:${RD_COL[p[0]]}"></i>${p[1]} ${p[2]} ${Math.round(W.pur[p[0]]*100/tot)}%</span>`).join('')}</div>`:'<small class="muted">ميزان الأغراض يظهر بعد أول جلسة.</small>'}
 ${warn?`<div class="rdwarn">⚖️ القراءة التخصصية هذا الأسبوع أقل من النصف. «يوم للثقافة ويومان للتبحر».</div>`:''}</div>
 ${tip?`<div class="card rdtip"><div class="rdtiph"><span>💡 نصيحة القراءة</span><span class="rdtag">${esc(tip.tag||'')}</span></div><b>${esc(tip.t)}</b><p>${esc(tip.tip)}</p>${tip.why?`<small class="muted">${esc(tip.why)}</small>`:''}
 <div class="rdtipf"><small>${tip.url?`<a href="${esc(tip.url)}" target="_blank" rel="noopener">${esc(tip.src||'المصدر')}</a>`:esc(tip.src||'')}</small><span><button class="ib" data-act="rd_tipn" data-d="-1" aria-label="السابقة">‹</button><button class="ib" data-act="rd_tipn" data-d="1" aria-label="التالية">›</button></span></div>
 ${S.aiOn?`<button class="btn g w rdtipu" data-act="rd_tipsu" ${S.rdTipBusy?'disabled':''}>${S.rdTipBusy?'يبحث في المصادر…':'🔄 جدّد النصائح من المصادر'}</button>`:''}</div>`:''}
 <div class="card rdsys"><b>🔗 منظومتك</b><div class="rdsysg">
 <button data-act="tab" data-t="review"><span>🔁</span><b>${due.n}</b><small>فائدة من كتبك في المراجعة${due.d?` · ${due.d} مستحقة`:''}</small></button>
 <button data-act="rd_cardsall"><span>🃏</span><b>${due.qa}</b><small>بطاقة أنكي من كتبك</small></button>
 <button data-act="rd_tal"><span>✍️</span><b>${R.b.filter(b=>b.auk).length}</b><small>كتاب مربوط بالتأليف</small></button>
 <button data-act="rd_grow"><span>🌱</span><b>${rdHab()?esc(rdHab().t).slice(0,18):'—'}</b><small>${rdHab()?'عادة القراءة تُسجَّل تلقائياً':'اربط عادة القراءة'}</small></button></div></div>
 ${S.aiOn?`<div class="card rdcoach"><div><b>🎓 المعلم الذكي · القراءة</b><small>يعرف كتبك وجلساتك وفوائدك، ويعمل على الفهم والتذكر والربط والتحليل والنقد والتفكير</small></div><div class="row" style="gap:8px"><button class="btn ai" style="flex:1" data-act="rd_week" ${S.rdWk?'disabled':''}>${S.rdWk?'يراجع أسبوعك…':'📋 مراجعة الأسبوع'}</button>${R.wrep?`<button class="btn g" data-act="rd_wrep">آخر مراجعة</button>`:''}</div></div>`:''}
 ${rdShelves()}
 <div class="card rdach"><div class="rdwh"><b>🏅 رفّ الإنجازات</b><a class="lnk" data-act="rd_ach">الكل</a></div><div class="rdachs">${A_.slice().sort((a,b)=>(b.ok-a.ok)||(b.v/b.n-a.v/a.n)).slice(0,6).map(a=>`<span class="rdbdg ${a.ok?'ok':''}" title="${esc(a.d)}"><i>${a.ic}</i><small>${esc(a.t)}</small>${a.ok?'':`<em style="--p:${Math.round(a.v*100/a.n)}%"></em>`}</span>`).join('')}</div></div>`}
function rdShelves(){const R=rdSt(),tab=S.rdTab||'all',sp=S.rdSpec||'',so=S.rdSort||'new';
 let L=R.b.filter(b=>(tab==='all'||b.st===tab)&&(!sp||b.spec===sp));
 const cmp={new:(a,b)=>(b.fin||b.start||b.add||0)-(a.fin||a.start||a.add||0),rate:(a,b)=>(b.rate||0)-(a.rate||0),val:(a,b)=>(b.val||0)-(a.val||0),abc:(a,b)=>String(a.t).localeCompare(String(b.t),'ar'),pur:(a,b)=>RD_PUR.findIndex(p=>p[0]===a.pur)-RD_PUR.findIndex(p=>p[0]===b.pur),meth:(a,b)=>RD_METH.findIndex(p=>p[0]===a.meth)-RD_METH.findIndex(p=>p[0]===b.meth)}[so];if(cmp)L.sort(cmp);
 const cnt=k=>R.b.filter(b=>(k==='all'||b.st===k)&&(!sp||b.spec===sp)).length,specs=rdSpecs();
 const miss=rdMissing();
 return `<div class="sec"><span>رفوفي</span><a class="lnk" data-act="rd_add">＋ أضف كتاباً</a></div>
 <div class="rdtabs">${[['all','الكل']].concat(RD_ST).map(([k,n])=>`<button class="${tab===k?'on':''}" data-act="rd_tab" data-k="${k}">${n} <small>${cnt(k)}</small></button>`).join('')}</div>
 <div class="scroll rdspecs"><button class="chip ${!sp?'on':''}" data-act="rd_spec" data-k="">كل التخصصات</button>${specs.map(s=>{const n=R.b.filter(b=>b.spec===s).length;return n?`<button class="chip ${sp===s?'on':''}" data-act="rd_spec" data-k="${esc(s)}">${esc(s)} ${n}</button>`:''}).join('')}</div>
 <div class="rdsort"><small>الترتيب</small><select id="rd_sort" class="f">${[['new','الأحدث'],['rate','تقييمي'],['val','القيمة العلمية'],['abc','أبجدياً'],['pur','نوع القراءة'],['meth','الطريقة']].map(([k,n])=>`<option value="${k}" ${so===k?'selected':''}>${n}</option>`).join('')}</select></div>
 ${L.length?`<div class="rdgrid">${L.map(b=>`<button class="rdgi" data-act="rd_open" data-id="${b.id}">${rdCov(b)}${b.st==='now'?`<span class="rdgp"><i style="width:${rdPct(b)}%"></i></span>`:''}<b>${esc(b.t)}</b><small>${rdPur(b.pur)[1]}${b.rate?' '+'★'.repeat(b.rate):''}${(b.nr||1)>1?' · 🔁'+b.nr:''}</small></button>`).join('')}</div>`:`<div class="card muted" style="text-align:center">لا كتب في هذا الرف بعد</div>`}
 ${miss.length?`<button class="card rdmiss" data-act="rd_miss"><span>📥</span><span><b>${miss.length} ${miss.length===1?'كتاب':'كتب'} في مكتبتك لم تُسجَّل في قراءاتي</b><small>${esc(miss.slice(0,3).map(m=>m.t).join('، '))}</small></span></button>`:''}`}
function rdMissing(){const R=rdSt(),have=new Set(R.b.map(b=>b.top)),out={};S.items.forEach(i=>{if(i.field!==LP_LIB||i.notebook!==LP_BKS||!i.topic)return;const seg=String(i.topic).split('>').map(x=>x.trim()).filter(Boolean);if(seg.length<2)return;const k=seg[0]+' > '+seg[1];if(!have.has(k)&&!out[k])out[k]={k,sp:seg[0],t:seg[1]}});return Object.values(out)}
function rdDue(){const R=rdSt(),E=eod();let n=0,d=0,qa=0;R.b.forEach(b=>rdItems(b).forEach(i=>{n++;if(i.srs==='review'&&i.next<=E||i.srs==='learn'||i.srs==='relearn')d++;qa+=(i.qa||[]).length}));return {n,d,qa}}
function rdHab(){const R=rdSt(),G=grSt();return (R.cfg.hab&&G.habits.find(h=>h.id===R.cfg.hab&&!h.arch))||G.habits.find(h=>!h.arch&&/قراء|مطالع/.test(h.t||''))||null}
/* صفحة الكتاب */
function rdBookView(b){const p=rdPct(b),L=rdSesOf(b.id),I=rdItems(b),m=rdMth(b.meth),pu=rdPur(b.pur),mins=L.reduce((a,s)=>a+(+s.m||0),0),pc=rdPace(b),run=rdRunFor(b.id);
 const au=b.auk?auProjects().find(x=>x.k===b.auk):null,G=grSt(),gl=b.goal?G.goals.find(g=>g.id===b.goal):null,E=eod(),due=I.filter(i=>i.srs==='review'&&i.next<=E).length,qa=I.reduce((a,i)=>a+(i.qa||[]).length,0);
 const src=b.src||{},stN=(RD_ST.find(x=>x[0]===b.st)||[,''])[1];
 return `<div class="sthd"><button class="ib" data-act="rd_back">${ic('chev')}</button><h2>📖 ${esc(String(b.t).slice(0,40))}</h2><button class="ib" data-act="rd_edit" data-id="${b.id}" aria-label="تعديل">${ic('edit')}</button></div>
 <div class="card rdbh" style="--h:${rdHue(b.spec||b.t)};--c:${RD_COL[b.pur]||'#888'}"><div class="rdbhbg">${b.cov?lpCovImg(b.cov):''}</div>${rdCov(b,'xl')}
 <div class="rdbht"><span class="rdst s-${b.st}">${esc(stN)}${(b.nr||1)>1?' · القراءة '+['','الأولى','الثانية','الثالثة','الرابعة','الخامسة'][Math.min(5,b.nr)]:''}</span><h3>${esc(b.t)}</h3><p>${esc(b.aut||'')}</p>
 <div class="rdchips"><span>${esc(b.spec||'')}${b.sub?' › '+esc(b.sub):''}</span><span style="--c:${RD_COL[b.pur]||'#888'}" class="rdpl">${pu[1]} ${pu[2]}${b.deg?' · '+esc(b.deg):''}</span>${m?`<span>${m[1]} ${m[2]}</span>`:''}${b.rate?`<span>${'★'.repeat(b.rate)}</span>`:''}</div></div></div>
 ${b.st!=='want'?`<div class="card rdprog"><div class="rdbar big"><i style="width:${p}%"></i></div><div class="rdprt"><b>${p}%</b><small>${b.pg?`ص ${+b.cur||0} من ${b.pg}`:'بلا عدد صفحات'}${rdEta(b)?' · '+rdEta(b):''}</small>${b.st==='now'?`<button class="lnk" data-act="rd_pg" data-id="${b.id}">سجّل صفحتك</button>`:''}</div></div>`:''}
 <div class="rdacts">${b.st==='want'?`<button class="btn" data-act="rd_start" data-id="${b.id}">📖 ابدأ القراءة</button>`:b.st==='done'?`<button class="btn" data-act="rd_again" data-id="${b.id}">🔁 قراءة ${RD_DEG[2]}</button>`:`<button class="btn" data-act="rd_ses" data-id="${b.id}">${run?'⏱ '+rdClk()+' · تابع':'▶ جلسة'}</button>`}
 <button class="btn g" data-act="rd_fw" data-id="${b.id}">＋ فائدة</button>${S.aiOn?`<button class="btn ai" data-act="rd_disc" data-id="${b.id}">💬 ناقش</button>`:''}</div>
 ${typeof rdReaderCard==='function'?rdReaderCard(b):''}
 ${rdAboutCard(b)}
 ${m?`<div class="card rdmt"><span>${m[1]}</span><div><b>طريقتك: ${m[2]}</b><p>${esc(m[4])}</p>${b.meth==='dars'?`<small class="muted">في الجلسة تجد خطوات SQ3R: مسح، سؤال، قراءة، تسميع، مراجعة.</small>`:''}</div></div>`:`<button class="card rdmt" data-act="rd_edit" data-id="${b.id}"><span>🧭</span><div><b>اختر طريقة القراءة</b><p>من ست طرق، فيظهر لك ما يناسبها في الجلسة.</p></div></button>`}
 ${b.st==='want'||b.meth==='kash'||b.pur==='kas'||Object.keys(b.ex||{}).length?`<div class="card rdex"><b>🔎 استكشاف الكتاب</b><small class="muted">أسئلة «فحص الكتاب» عند الحمود قبل أن تقرّر قراءته</small>${RD_EXQ.map(([k,q])=>`<label class="l">${q}</label><textarea class="f rdexi" data-k="${k}" rows="2">${esc((b.ex||{})[k]||'')}</textarea>`).join('')}<button class="btn g w" style="width:100%;margin-top:8px" data-act="rd_exsave" data-id="${b.id}">حفظ الاستكشاف</button></div>`:''}
 <div class="rdtiles">${rdTile('⏱',rdMinStr(mins),'في '+L.length+' جلسة')}${rdTile('🚀',pc.pph||'—','صفحة في الساعة')}${rdTile('✍️',I.length,'فائدة')}${rdTile('🔁',due,'مستحقة للمراجعة')}</div>
 <div class="card rdsrc"><b>📂 مصادر الكتاب</b><div class="rdsrcs">${src.p?'<span>📕 ورقي</span>':''}${src.eb?'<span>📱 إلكتروني</span>':''}${src.pdf?`<a href="${esc(src.pdf)}" target="_blank" rel="noopener">📄 افتح من درايف</a>`:''}${src.au?`<a href="${esc(src.au)}" target="_blank" rel="noopener">🎧 الكتاب الصوتي</a>`:''}${!src.p&&!src.eb&&!src.pdf&&!src.au?'<small class="muted">لم تُحدَّد مصادر بعد</small>':''}</div><small class="muted">قارئ PDF داخل التطبيق بأدوات التظليل في المرحلة الثانية.</small></div>
 <div class="sec"><span>فوائد الكتاب (${I.length})</span>${I.length?`<a class="lnk" data-act="rd_lib" data-id="${b.id}">في المكتبة</a>`:''}</div>
 ${I.length?`<div class="card rdfw">${I.slice().sort((a,b2)=>(b2.created||0)-(a.created||0)).slice(0,6).map(i=>`<button class="rdfwi" data-act="open" data-id="${i.id}"><b>${esc(String(i.title||itxt(i)).replace(/^\u200f/,'').slice(0,70))}</b><small>${esc(String(itxt(i)).slice(0,110))}</small></button>`).join('')}</div>
 <div class="rdacts"><button class="btn g" data-act="rd_cards" data-id="${b.id}">🃏 ${qa?qa+' بطاقة · ولّد المزيد':'ولّد بطاقات أنكي'}</button><button class="btn g" data-act="tab" data-t="review">🔁 مراجعة اليوم</button></div>`:`<div class="card muted rdfwe">«إذا قرأت كتاباً فقيّد فوائده الآن». كل فائدة تُقيّدها هنا تدخل المراجعة المتباعدة تلقائياً.</div>`}
 <div class="card rdlinks"><b>🔗 الربط</b>
 <div class="rdlk"><span>✍️ مشروع تأليف</span><select class="f" id="rd_auk" data-id="${b.id}"><option value="">— بلا ربط —</option>${auProjects().map(x=>`<option value="${esc(x.k)}" ${b.auk===x.k?'selected':''}>${esc(x.p)}</option>`).join('')}</select></div>
 ${au?`<button class="btn g w" style="width:100%" data-act="rd_aumat" data-id="${b.id}">أضف فوائده (${I.length}) إلى مادة «${esc(au.p)}»</button>`:''}
 <div class="rdlk"><span>🎯 هدف شخصي</span><select class="f" id="rd_goal" data-id="${b.id}"><option value="">— بلا ربط —</option>${G.goals.filter(g=>!g.arch&&!g.done).map(g=>`<option value="${g.id}" ${b.goal===g.id?'selected':''}>${esc(g.t||'')}</option>`).join('')}</select></div>
 ${gl?`<small class="muted">إنهاء الكتاب يُسجَّل خطوة منجزة في «${esc(gl.t||'')}».</small>`:''}</div>
 ${L.length?`<div class="sec"><span>الجلسات</span></div><div class="card rdses">${L.slice(0,6).map(s=>`<div class="rdsr"><span><b>${esc(nf({weekday:'short',day:'numeric',month:'short'}).format(new Date(s.d)))}</b><small>${rdMinStr(+s.m||0)}${s.p2>s.p1?' · ص '+s.p1+'–'+s.p2:''}${s.mode&&s.mode!=='flex'?' · '+s.mode.replace('p','')+' د':''}</small></span>${s.rc?`<p>🧠 ${esc(String(s.rc).slice(0,160))}</p>`:''}${s.pq?`<small class="muted">❓ ${esc(String(s.pq).slice(0,100))}</small>`:''}</div>`).join('')}</div>`:''}
 ${b.st==='done'?`<div class="card rdrev"><b>⭐ تقييمي</b><div class="rdstars">${[1,2,3,4,5].map(n=>`<button data-act="rd_rate" data-id="${b.id}" data-k="rate" data-n="${n}" class="${(b.rate||0)>=n?'on':''}">★</button>`).join('')}</div>
 <b>🎓 القيمة العلمية</b><div class="rdstars v">${[1,2,3,4,5].map(n=>`<button data-act="rd_rate" data-id="${b.id}" data-k="val" data-n="${n}" class="${(b.val||0)>=n?'on':''}">◆</button>`).join('')}</div>
 ${b.refl&&Object.values(b.refl).some(Boolean)?`<div class="rdrefl">${RD_FINQ.map(([k,q])=>b.refl[k]?`<small>${q}</small><p>${esc(b.refl[k])}</p>`:'').join('')}</div>`:''}${b.rev?`<p class="rdrevt">${esc(b.rev)}</p>`:''}<button class="btn g w" style="width:100%" data-act="rd_fin" data-id="${b.id}">${b.refl||b.rev?'تعديل التأمل والمراجعة':'✍️ التأمل بعد الفراغ'}</button></div>`:b.st==='now'?`<button class="btn g w rdfinb" data-act="rd_fin" data-id="${b.id}">🏁 أنهيت الكتاب</button>`:''}
 ${(b.hist||[]).length?`<small class="muted rdhist">قراءات سابقة: ${b.hist.map(h=>(h.fin?esc(ymdAr(h.fin)):'')+(h.rate?' '+'★'.repeat(h.rate):'')).join(' · ')}</small>`:''}`}
const RD_FINQ=[['sum','ما خلاصة الكتاب في سطرين؟'],['add','ما الذي أضافه لي؟'],['use','أين سأستعمله؟']];
function rdAboutCard(b){const a=b.about;if(!a||!(a.sum||a.aut))return `<button class="card rdab0" data-act="rd_about" data-id="${b.id}"><span>📖</span><span><b>نبذة عن الكتاب ومؤلفه</b><small>${S.aiOn?'تُجلب من المصادر على الإنترنت، أو تكتبها بنفسك':'اكتبها بنفسك'}</small></span></button>`;
 const op=S.rdAbOpen===b.id;return `<div class="card rdab"><button class="rdabh" data-act="rd_abt" data-id="${b.id}"><b>📖 نبذة عن الكتاب ومؤلفه</b><small>${a.man?'كتبتها بنفسك':'من '+(a.srcs||[]).length+' '+((a.srcs||[]).length===1?'مصدر':'مصادر')+(a.conf==='low'?' · تحقّق منها':'')}</small><span class="sech">${ic('chev')}</span></button>
 ${op?`<div class="rdabb">${a.sum?`<small>عن الكتاب</small><p>${esc(a.sum)}</p>`:''}${a.aut?`<small>عن المؤلف</small><p>${esc(a.aut)}</p>`:''}${(a.srcs||[]).length?`<div class="rdabs">${a.srcs.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.t||x.url)}</a>`).join('')}</div>`:''}<div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="rd_abed" data-id="${b.id}">✏️ تعديل</button>${S.aiOn?`<button class="btn g" style="flex:1" data-act="rd_about" data-id="${b.id}">🔄 اجلب من جديد</button>`:''}</div></div>`:`<p class="rdabx">${esc(String(a.sum||a.aut).slice(0,150))}…</p>`}</div>`}
