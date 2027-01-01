/* ——— مساعد ذكي لكل قسم باسمه (3.16، فكرة يحيى 30 ديسمبر 2026، واختياره «نجمع بين الخيارات الثلاثة») ———
   زر واحد في كل الصفحات يتغير اسمه ودوره بحسب القسم المفتوح، ومحادثة موحّدة الشكل تعرف بيانات قسمها وتفتح أدواته، والأدوات الذكية القديمة باقية في أماكنها بالاسم نفسه.
   الخصوصية: كل مساعد يرى بيانات قسمه وحده. المالية لا يراها غير مستشارها وبعد فتح القفل، ومحادثتها ومحادثة الكوتش لا تُحفظان على الجهاز. والرفوف الخاصة واليوميات خارجهم جميعاً.
   المستشار المالي يعمل بنمط finadv، وأمين المكتبة بنمط ask، والبقية بنمط asst. */
const astGo=(k,v)=>()=>A.drw_go({k,v});
/* المفتاح: الرمز، والاسم، والاسم القصير للزر، والتعريف، وأسئلة جاهزة، والأدوات [رمز، أيقونة، اسم، وصف للذكاء، تنفيذ] */
const AST={
 tsk:{e:'🗂️',n:'السكرتير الذكي',s:'السكرتير الذكي',d:'يعرف مهامك ومواعيدها، ويرتّب يومك، ويحوّل كلامك إلى مهمة.',ph:'اكتب ما تريد إنجازه أو اسأل عن يومك…',q:['رتّب لي يومي','ما المتأخر من مهامي؟','ما أهم ثلاث مهام هذا الأسبوع؟'],
  t:[['task','✅','أضف مهمة','يحوّل جملة إلى مهمة بموعدها ليراجعها. q: الجملة كاملة',q=>astTask(q)],['tasks','📋','صفحة المهام','كل المهام',()=>A.tab({t:'tsk'})],['cal','📅','التقويم','المواعيد',astGo('nav','cal')],['inbox','📥','الوارد','ما ينتظر قراره',astGo('nav','inbox')]]},
 learn:{e:'🎓',n:'المعلم الذكي',s:'المعلم الذكي',d:'للقراءة والتعلّم الذاتي والتأليف: يشرح ويختبر فهمك ويناقش كتبك ومشاريعك، وينطلق من فوائدك.',ph:'اسأل، أو اطلب شرحاً أو نقاشاً…',q:['اشرح لي مفهوماً بمثال من عملي','ماذا أراجع اليوم؟','ناقشني في الكتاب الذي أقرؤه','ساعدني في مشروعي الكتابي'],
  t:[['rev','🔁','مراجعة اليوم','يبدأ مراجعة المستحق اليوم',()=>A.rvu_all?A.rvu_all({}):astGo('nav','review')()],['read','📖','قراءاتي','كتبه وجلسات القراءة',astGo('ln','read')],['acd','📘','درس اليوم','الأكاديمية اليومية',()=>{S.lnSec='acd';A.tab({t:'learn'})}],['quiz','📝','اختبر نفسك','اختبار من فوائده',astGo('ln','quiz')],['prog','📚','برامجي التعليمية','الدورات والحلقات',astGo('ln','prog')],['auth','✒️','ركن التأليف','مشاريع الكتابة وأدواتها',astGo('st','auth')],['stuck','🧱','عالق في الكتابة','حوار قصير يشخّص سبب التعثر في التأليف',()=>{astGo('st','auth')();setTimeout(()=>A.auc_t({k:'stk'}),450)}],['task','✅','اجعله مهمة','يحوّل جملة إلى مهمة. q: الجملة كاملة',q=>astTask(q)]]},
 studio:{e:'🎨',n:'المصمم الذكي',s:'المصمم الذكي',d:'لأفكار المنشورات ونصوصها وتصميم بطاقاتها. يقترح، ثم يفتح لك أداة التنفيذ.',ph:'صف المنشور أو البطاقة التي تريدها…',q:['اقترح فكرة منشور من فوائدي','حسّن نص بطاقة سأكتبها لك','أي تصميم يناسب منشوراً عن الحوار الزوجي؟'],
  t:[['week','✍️','منشورات الأسبوع','بطاقات الأسبوع ونصوصها وتصميمها',()=>A.pw_open({})],['cont','📣','لوحة المحتوى والنشر','المنشورات والمنصات',astGo('st','cont')],['stats','📊','الإحصاءات','أداء المنشورات',()=>A.st_open({})],['media','🎧','الصوتيات والفيديو','قص وتحويل ودمج',astGo('st','media')],['pdf','📑','أدوات PDF','دمج وضغط واستخراج',astGo('st','pdf')],['task','✅','اجعله مهمة','يحوّل جملة إلى مهمة. q: الجملة كاملة',q=>astTask(q)]]},
 lib:{e:'📚',n:'أمين المكتبة الذكي',s:'أمين المكتبة',d:'يجيب من فوائدك وحدها، ويضع رقم الفائدة بعد كل جملة، فتفتحها بلمسة.',ph:'اسأل عمّا جمعته في مكتبتك…',q:['ماذا جمعت عن الحوار بين الزوجين؟','ما الذي عندي عن تربية المراهق؟','لخّص ما قيّدته عن الصبر'],
  t:[['fw','➕','فائدة جديدة','',()=>sheetCapture(null)],['map','🗂','المكتبات','',astGo('nav','map')],['cam','📷','التقاط من كتاب','',()=>A.cam_open({})],['dup','🧹','تنظيم المكتبة','',()=>A.dup_open({})]]},
 fin:{e:'💼',n:'المستشار المالي الذكي',s:'المستشار المالي',d:'يقرأ آخر ثلاثة أشهر والتزاماتك وديونك وأهدافك، ويجيبك منها وحدها. قراءة لبياناتك لا استشارة مرخّصة.',ph:'اسأل عن مالك…',q:['راجع لي هذا الشهر','أين أستطيع أن أوفّر؟','ضع لي خطة لسداد ديوني','كم أدّخر شهرياً لأهدافي؟','هل أستطيع تحمّل مصروف جديد؟'],
  t:[['add','➕','أضف مصروفات','',()=>A.fbx_open({})],['ob','📆','الالتزامات','',astGo('fn','!fh_ob')],['bud','📊','الميزانية والتقارير','',astGo('fn','!fh_bud')]]},
 uni:{e:'🏛️',n:'المرشد الجامعي الذكي',s:'المرشد الجامعي',d:'يعرف مساقاتك وواجباتك ومطالب المشرف. واللوائح والمواعيد الرسمية يبحث عنها في مواقع الجامعة.',ph:'اسأل عن دراستك أو جامعتك…',q:['ما القادم من واجباتي واختباراتي؟','ضع لي خطة مذاكرة لهذا الأسبوع','رتّب لي مطالب المشرف'],
  t:[['ua','🔎','ابحث في المواقع الرسمية','للوائح والمواعيد والرسوم والإجراءات في جامعة العين. q: السؤال كاملاً',q=>astUni(q,0)],['uc','🔎','ابحث في مواقع جامعة القاهرة','للوائح الدكتوراه ومواعيدها ورسومها. q: السؤال كاملاً',q=>astUni(q,1)],['hw','📌','الواجبات والاختبارات','',astGo('uni','tasks')],['crs','📘','المساقات','',astGo('uni','crs')],['task','✅','اجعله مهمة','يحوّل جملة إلى مهمة. q: الجملة كاملة',q=>astTask(q)]]},
 grow:{e:'🌱',n:'الكوتش الذكي',s:'الكوتش الذكي',d:'لأهدافك وعاداتك وخطتك. يرى ما سمحت بإرساله في «ما يُرسل إلى الكوتش»، ولا يرى يومياتك.',ph:'ما الذي يشغلك في أهدافك؟',q:['ما خطوتي القادمة؟','أي عاداتي تتعثر؟','ساعدني في مراجعة أسبوعي'],
  t:[['build','🎯','جلسة هدف جديد','جلسة منظمة لبناء هدف',()=>A.gc_start({k:'build'})],['review','📈','جلسة متابعة','متابعة أهدافه القائمة',()=>A.gc_start({k:'review'})],['stuck','🧱','هدف متعثر','جلسة لهدف تعثّر',()=>A.gc_stuckpick({})],['plan','📘','الخطة الشخصية','الرؤية والمجالات والموسم',astGo('gr','plan')],['hab','🔁','العادات','',astGo('gr','hab')],['send','🔐','ما يُرسل إلى الكوتش','',()=>A.cm_prv({})]]},
 spr:{e:'💠',n:'الدليل الذكي',s:'الدليل الذكي',d:'يدلّك على نصوص التطبيق بمصادرها، ويعينك على المداومة. لا يفتي، وأسئلة الأحكام لأهلها.',ph:'اسأل عن ذكر أو كتاب أو عمل في التطبيق…',q:['دلّني على ما قيل في الصبر','بأي عمل يسير أبدأ اليوم؟','ما الموسم القادم وكيف أستعد له؟'],
  t:[['adh','📿','الأذكار والدعاء','',()=>sprGo('adh')],['qrn','📖','القرآن والختمة','',()=>sprGo('qrn')],['qlb','🤍','تزكية القلب','مقاطع كتب التزكية',()=>sprGo('qlb')],['mws','🌙','مواسم الخيرات','',()=>sprGo('mws')],['qrb','✅','قُرباتي ومتابعتها','',()=>sprGo('qrb')]]}};
const AST_ORD=['tsk','learn','studio','lib','fin','uni','grow','spr'];
/* مساعد الصفحة المفتوحة */
function astKey(){const t=S.tab;if(t==='studio')return S.stSec==='auth'?'learn':'studio';return ({fin:'fin',uni:'uni',learn:'learn',review:'learn',spr:'spr',grow:'grow',lib:'lib',map:'lib',libd:'lib'})[t]||'tsk'}
/* المحادثات: المحفوظ منها على الجهاز وحده، بلا المالية والكوتش */
const AST_MEM=['fin','grow'],AST_H=(()=>{try{const H=JSON.parse(localStorage.getItem('astH')||'{}')||{};Object.values(H).forEach(C=>C.forEach(m=>(m.hops||[]).forEach(h=>{if(h.st==='run'||h.st==='wait')h.st='err'})));return H}catch(e){return {}}})();
const astL=k=>k==='fin'?FIN.chat:(AST_H[k]=AST_H[k]||[]);
function astSave(){try{const O={};AST_ORD.forEach(k=>{if(!AST_MEM.includes(k)&&(AST_H[k]||[]).length)O[k]=AST_H[k].slice(-16)});localStorage.setItem('astH',JSON.stringify(O))}catch(e){}}
const ASTS={k:'',busy:{},draft:{},by:''};
/* ——— سجل الطلبات: كل ما يُطلب من أي مساعد، مباشرة أو عبر سند، ليتابعه سند. نص طلبات المالية والكوتش لا يُسجَّل. على الجهاز وحده ——— */
const AST_R=(()=>{try{const L=JSON.parse(localStorage.getItem('astR')||'[]')||[];L.forEach(r=>{if(r.st==='run'||r.st==='wait')r.st='err'});return L.filter(r=>r.k&&r.id)}catch(e){return []}})();
function astRSave(){const now=Date.now();for(let i=AST_R.length-1;i>=0;i--){const r=AST_R[i];if(now-r.t>(astRSt(r)[0]==='ok'?2:7)*DAY)AST_R.splice(i,1)}if(AST_R.length>30)AST_R.splice(0,AST_R.length-30);try{localStorage.setItem('astR',JSON.stringify(AST_R))}catch(e){}}
/* الحال: يعمل، أو وصل ولم يُقرأ، أو ينتظر خطوة، أو تمّ، أو تعذّر */
function astRSt(r){if(r.st==='run')return ['run',r.k==='snd'?'سند يتأكد من صاحبه':'يعمل الآن'];if(r.st==='wait')return ['step','ينتظر أن تفتح المالية'];if(r.st==='err')return ['err','لم يكتمل، أعد طلبه'];if(!r.seen)return ['new','وصل الرد، ولم تقرأه'];const g=r.go&&!r.gd&&astTools(r.k).find(t=>t[0]===r.go);return g?['step','ينتظر خطوتك: '+g[2]]:['ok','تمّ']}
const astRNew=(k,q,by)=>{const r={id:uid(),k,q:AST_MEM.includes(k)?'':String(q).replace(/\s+/g,' ').slice(0,140),t:Date.now(),by:by||'',st:'run'};AST_R.push(r);astRSave();return r};
function astRAdd(k,q){if(k==='snd')return null;const x=AST_MEM.includes(k)?'':q.replace(/\s+/g,' ').slice(0,140);for(let i=AST_R.length-1;i>=0;i--){const r=AST_R[i];if(r.k===k&&(r.st==='wait'||(r.st==='err'&&r.q===x)))AST_R.splice(i,1)}return astRNew(k,q,ASTS.by)}
function astREnd(r,a,seen){if(!r)return;r.st=a.er?'err':'ok';r.seen=seen?1:0;r.go=(a.go||[]).length?a.go[0].c:'';if(a.er)a.rid=r.id;astRSave()}
function astRSeen(k){let c=0;AST_R.forEach(r=>{if(r.k===k&&r.st==='ok'&&!r.seen){r.seen=1;c=1}});if(c)astRSave()}
/* المسار (طلب يحيى 30 ديسمبر): المساعد لا يجيب عمّا ليس من عمله، بل يوصله إلى سند، فيتأكد سند ويرسله إلى المختص، أو يجيب بنفسه إن لم يكن له مختص */
const AST_JOB={tsk:'المهام والمواعيد وترتيب اليوم',learn:'القراءة والتعلّم والتأليف',studio:'المنشورات والتصميم',lib:'ما جمعه في مكتبة فوائده',fin:'المال والمصروف والالتزامات',uni:'الجامعة والمشرف',grow:'الأهداف والعادات',spr:'الأذكار والقربات'};
const astTo=(k,by)=>q=>{q=String(q||'').trim();sheetAst(k);if(!q)return;if(k==='fin'&&!(VAULT.open&&FIN.loaded)){ASTS.draft.fin=q;return}ASTS.by=by||'';astSend(k,q);ASTS.by=''};
const astTools=k=>k==='snd'?AST.snd.t:AST[k].t.concat([['to_snd','✨','أرسله إلى سند','ما ليس من عمل هذا القسم. q: الطلب كاملاً',q=>{sheetAst('snd');astHand(k,{},q,AST_MEM.includes(k)?null:AST_R.filter(r=>r.k===k&&r.go==='to_snd').pop())}]]);
/* ——— أدوات تحتاج نصاً ——— */
function astTask(q){q=String(q||'').trim();if(q)tksKeep(q);A.tab({t:'tsk'});window.scrollTo(0,0);setTimeout(()=>{const e=$('#tk_sx');if(e&&q)tksGo();else if(e)e.focus()},450)}
function astUni(q,th){const L=uniProgs(),p=L.find(x=>!!x.thesis===!!th)||uniSelP()||L[0];if(!p){toast('أضف برنامجك الدراسي أولاً');return}q=String(q||'').trim();if(q)uaAsk(p,q);else{A.tab({t:'uni'});setTimeout(()=>{const e=$('#ua_q');if(e){e.focus();e.scrollIntoView({block:'center'})}},400)}}
/* ——— بيانات كل قسم ——— */
const astD=t=>{try{return nf({weekday:'long',day:'numeric',month:'long'}).format(new Date(t))}catch(e){return ''}};
const astTry=f=>{try{return f()||''}catch(e){return ''}};
function astTasks(n){const now=Date.now(),L=tkOpenL().slice().sort((a,b)=>((a.task||{}).due||9e15)-((b.task||{}).due||9e15));return L.length?'المهام المفتوحة ('+L.length+'):\n'+L.slice(0,n).map(i=>{const t=i.task||{},a=t.ar&&tkArG(t.ar);return '- '+(i.title||autoTitle(i.text)).slice(0,120)+(t.due?' | '+(t.due<sod()?'متأخرة منذ ':'موعدها ')+astD(t.due):' | بلا موعد')+(a?' | '+a[2]:'')+((t.prj||[]).length?' | مشروع: '+t.prj.map(tkPName).join('، '):'')+(t.st==='doing'?' | بدأها':'')}).join('\n'):'لا مهام مفتوحة.'}
async function astFw(q,n){try{const r=await retrieve(q,n);return r.L}catch(e){return []}}
const astFwT=L=>L.length?'من فوائده:\n'+L.map((i,k)=>`[${k+1}] ${(i.title||'').slice(0,100)}: ${bodyNoTitle(i).replace(/\s+/g,' ').slice(0,600)}${i.author||i.source?' ('+[i.author,i.source].filter(Boolean).join('، ').slice(0,120)+')':''}`).join('\n'):'';
async function astCtx(k,q){const L=[];let ids=[];
 if(k==='tsk'){L.push(astTasks(45));L.push(astTry(()=>{const c=studyCounts();return 'الدراسة اليوم: '+c.lec+' محاضرة، و'+c.due+' مستحق خلال ثلاثة أيام'}))}
 else if(k==='learn'){const F=await astFw(q,8);ids=F.map(i=>i.id);L.push(astFwT(F));
  L.push(astTry(()=>{const P=rvuParts();return 'المستحق للمراجعة اليوم: '+P.fw+' فائدة، و'+P.cd+' بطاقة، و'+P.mz.length+' محفوظ'}));
  L.push(astTry(()=>{const B=rdSt().b.filter(b=>b.st==='now');return B.length?'يقرأ الآن: '+B.map(b=>b.t+(b.aut?' - '+b.aut:'')+(b.pg?' ('+rdPct(b)+'%)':'')).join('؛ '):''}));
  L.push(astTry(()=>{const N=acdNow(),i=N.les&&N.les[0];return i?'درس اليوم في الأكاديمية: '+i.title:''}));
  L.push(astTry(()=>{const P=lpProgs().filter(p=>!p.lp.fin).slice(0,8);return P.length?'برامجه التعليمية: '+P.map(p=>p.title).join('؛ '):''}));
  L.push(astTry(()=>{const P=auProjects(),c=auCurPr();return P.length?'مشاريع التأليف: '+P.slice(0,20).map(p=>p.p).join('؛ ')+(c?'\nالمشروع الحالي: '+c.p:''):''}))}
 else if(k==='studio'){const F=await astFw(q,6);ids=F.map(i=>i.id);L.push(astFwT(F));
  L.push(astTry(()=>{const w=pwCur();return w?'منشورات هذا الأسبوع:\n'+w.slots.map(s=>{const i=S.items.find(x=>x.id===s.id);return '- '+PW_DAYS[s.d]+' | '+(PW_PIL[s.p]||['',''])[1]+' | '+(PW_ST[s.st]||PW_ST.draft)[1]+(i?' | '+(i.title||'').slice(0,90):'')}).join('\n'):'لم تُجهَّز منشورات هذا الأسبوع.'}))}
 else if(k==='uni'){uniProgs().forEach(p=>L.push(astTry(()=>[p.deg,p.major,p.uni].filter(Boolean).join(' · ')+(p.thesis?' [دكتوراه]':'')+': '+uaCtx(p))));
  L.push(astTry(()=>{const T=allTasks().filter(x=>tkOpen(x.t)).sort((a,b)=>tkDue(a.t)-tkDue(b.t)).slice(0,25);return T.length?'الواجبات والاختبارات القادمة:\n'+T.map(x=>'- '+(TK[x.t.k]||TK.proc)[1]+(x.t.t?': '+x.t.t:'')+(x.c?' | '+x.c.name:'')+(x.t.date?' | '+astD(tkDue(x.t)):' | بلا موعد')).join('\n'):'لا واجبات ولا اختبارات مسجّلة.'}));
  L.push(astTry(()=>{const T=sessionsOn(sod());return T.length?'محاضرات اليوم: '+T.map(x=>(x.c?x.c.name+' ':'')+fmtT(x.s.s)).join('؛ '):'لا محاضرات اليوم.'}));
  L.push(astTry(()=>{const p=tkThesis();if(!p)return '';const O=phdOpen(phdOf(p));return O.length?'مطالب المشرف المفتوحة:\n'+O.slice(0,15).map(({a})=>'- '+a.t+(a.due?' | '+a.due:'')).join('\n'):'لا مطالب مفتوحة من المشرف.'}))}
 else if(k==='grow')L.push(astTry(()=>gcCtx('build','')));
 else if(k==='spr'){const D=await wirdLoad().catch(()=>null)||WIRD.d;if(D){const P=qlbAll().map(x=>({title:x.t,text:x.x,src:x.r})).concat((D.vals||[]).map(x=>({title:x.t+(x.v?' — '+x.v.slice(0,80):''),text:x.x,src:'الأربعون النووية. '+(x.r||'')})),(D.adhkar||[]).map(x=>({title:x.t,text:x.x,src:x.r||''})),YD.map(x=>({title:x[2]||'',text:(x[3]||'')+' '+(x[5]||''),src:x[4]||''}))),M=kwRank(q,P).slice(0,6);
   if(M.length)L.push('نصوص من التطبيق:\n'+M.map(x=>'- '+x.title+': '+x.text.replace(/\s+/g,' ').slice(0,900)+' [المصدر: '+x.src+']').join('\n'))}
  L.push(astTry(()=>'كتب «تزكية القلب» في التطبيق: '+qlbBk().map(b=>b[0]+' لـ'+b[1]).join('؛ ')));
  L.push(astTry(()=>'أعمال «قليلٌ دائم» (عناوين): '+YD.map(x=>x[2]||'').filter(Boolean).join('؛ ').slice(0,1800)));
  L.push(astTry(()=>{const O=grSpOn(Date.now()),l=grLogR(grD());return 'قُربات اليوم: '+O.map(x=>x.t+(grSpDone(x,l)?' ✓':'')).join('، ')}));
  L.push(astTry(()=>{const s=msState(),a=s.act[0],u=s.up[0];return (a?'الموسم الجاري: '+a.s.n+'. ':'')+(u?'الموسم القادم: '+u.s.n+' بعد '+u.days+' يوماً':'')}))}
 return {t:L.filter(Boolean).join('\n\n'),ids}}
/* ——— الإرسال ——— */
async function astSend(k,q,rq0){q=String(q||'').trim();if(!q||ASTS.busy[k])return;if(!S.aiOn){toast('فعّل الذكاء من الإعدادات أولاً');return}
 if(k==='fin'&&!(VAULT.open&&FIN.loaded)){/* 3.23: أُقفلت المالية أثناء الكتابة: تبقى الرسالة ويُخبر بها */ASTS.draft.fin=q;sheetAst('fin');toast('أُقفلت المالية قبل الإرسال. افتحها، ورسالتك محفوظة');return}
 /* ضيق شديد في الكلام: وضع العناية القائم في الكوتش، من أي مساعد */
 if(GC_RISK.test(q)){const G=gsG();G.coach={kind:'build',gid:'',msgs:[{r:'u',t:q}],stage:'G',done:false,care:true,at:Date.now()};ASTS.draft[k]='';grSave();gcAsk(false);return}
 const C=astL(k),hist=C.slice(-8).map(m=>({r:m.r,t:m.t}));C.push({r:'u',t:q});const rq=rq0||astRAdd(k,q),bySnd=!!(rq&&rq.by==='snd');ASTS.draft[k]='';ASTS.busy[k]=1;astPaint(k);let a;
 try{if(k==='fin'){let r;try{r=await finAsk(q,hist.slice(-6))}catch(e){if(!e.setup)throw e;r={text:'لم أستطع البحث في بريدك: '+e.message+'. التفعيل مرة واحدة.',gms:1}}if(!String(r.text||'').trim())throw new Error('لم يكتمل الجواب');a={r:'a',t:r.text,src:r.src||[],gmq:r.gmq||'',gml:r.gml||0,gms:r.gms||0,go:r.snd&&!bySnd?[{c:'to_snd',q}]:[]}}
  else if(k==='lib'){const r=await retrieve(q,16);if(!r.L.length)a={r:'a',t:'لم أجد في مكتبتك فوائد قريبة من هذا السؤال. جرّب كلمات أخرى.',go:bySnd?[]:[{c:'to_snd',q}]};else a={r:'a',t:await ai('ask',{q,items:r.L.map(i=>({h:i.title||'',t:bodyNoTitle(i).replace(/\s+/g,' ').slice(0,1200)}))}),ids:r.L.map(i=>i.id)}}
  else{const X=await astCtx(k,q),r=await aiJ('asst',{k,q,hist,ctx:X.t,now:qcNow().now,tools:astTools(k).filter(t=>!(bySnd&&t[0]==='to_snd')).map(t=>[t[0],t[2],t[3]])});a={r:'a',t:r.text,go:r.go||[],src:r.src||[],ids:X.ids}}}
 catch(e){a={r:'a',t:'تعذّر الرد: '+(e.message||e),er:1,q}}
 ASTS.busy[k]=0;C.push(a);if(C.length>40)C.splice(0,C.length-40);
 const hd=k!=='snd'&&!AST_MEM.includes(k)&&k!=='lib'&&(a.go||[]).find(g=>g.c==='to_snd');if(hd){a.go=[];astHand(k,a,hd.q||q,rq);return}
 const SD=k==='snd'?(a.go||[]).filter(g=>g.s&&AST_JOB[g.c]):[];if(SD.length){a.go=a.go.filter(g=>!SD.includes(g));astDispatch(['snd'],a,SD,null);return}
 astSave();const vis=astPaint(k);astREnd(rq,a,vis&&!document.hidden);if(!vis&&!a.er)toast(AST[k].n+' ردّ على سؤالك')}
/* سند يرسل الطلب إلى صاحبه، وحاله يظهر في كل محادثة مرّ بها */
async function astDispatch(ks,m,L,r){m.hops=L.map(x=>({to:x.c,st:'run'}));const up=()=>{astSave();astRSave();ks.forEach(astPaint)};
 const E=L.map((x,i)=>{if(!i&&r){r.k=x.c;if(AST_MEM.includes(x.c))r.q='';r.by='snd';r.st='run';r.go='';r.gd=0;return r}return astRNew(x.c,x.q,'snd')});up();
 await Promise.all(L.map(async(x,i)=>{const h=m.hops[i],e=E[i];if(x.c==='fin'&&!(VAULT.open&&FIN.loaded)){ASTS.draft.fin=x.q;e.st=h.st='wait';up();return}
  for(let n=0;ASTS.busy[x.c]&&n<90;n++)await new Promise(z=>setTimeout(z,1000));await astSend(x.c,x.q,e);h.st=e.st==='ok'?'ok':'err';up()}))}
/* المساعد يوصل ما ليس من عمله إلى سند */
async function astHand(k,m,q,r){const up=()=>{astSave();astRSave();astPaint(k);astPaint('snd')};m.hops=[{to:'snd',st:'run'}];if(!r)r=astRNew('snd',AST_MEM.includes(k)?'':q,'');r.fr=k;r.k='snd';r.st='run';r.go='';up();
 for(let n=0;ASTS.busy.snd&&n<90;n++)await new Promise(z=>setTimeout(z,1000));const C=astL('snd');C.push({r:'u',t:q,fr:k});ASTS.busy.snd=1;up();let a;
 try{const X=await astCtx('snd',q),o=await aiJ('asst',{k:'snd',from:AST[k].n,q,hist:[],ctx:X.t,now:qcNow().now,tools:astTools('snd').map(t=>[t[0],t[2],t[3]])});a={r:'a',t:o.text,go:o.go||[],src:o.src||[]}}
 catch(e){ASTS.busy.snd=0;C.pop();m.hops=null;m.go=[{c:'to_snd',q}];r.k=k;r.st='ok';r.seen=1;r.go='to_snd';r.gd=0;up();toast('تعذّر الوصول إلى سند: '+(e.message||e));return}
 ASTS.busy.snd=0;C.push(a);if(C.length>40)C.splice(0,C.length-40);const SD=a.go.filter(g=>AST_JOB[g.c]);
 if(SD.length){a.go=a.go.filter(g=>!SD.includes(g));const p=astDispatch([k,'snd'],a,SD,r);m.hops=a.hops;up();await p}
 else{m.hops=[{to:'snd',st:'ok'}];up();astREnd(r,a,ASTS.k==='snd'&&$('#sheet').classList.contains('on'));if(!r.seen)toast('سند أجابك عن طلبك')}}
/* ——— العرض ——— */
function astHop(h){const n=AST[h.to].n,o=h.st==='run',t=h.to==='snd'?(o?'أوصلته إلى سند، وهو يتأكد من صاحبه':h.st==='ok'?'أجابك سند بنفسه':'لم يكتمل عند سند'):o?'أرسله سند إلى '+n+'، وهو يعمل عليه':h.st==='ok'?'وصل رد '+n:h.st==='wait'?'عند '+n+'، وينتظر أن تفتح المالية':'لم يكتمل عند '+n;
 return `<div class="asthp ${h.st}"><span>${o?'<i class="elbsp"></i>':AST[h.to].e+' '}${esc(t)}</span>${o||h.to===ASTS.k?'':`<button type="button" class="btn g sm" data-act="ast_sw" data-k="${h.to}">${h.st==='ok'?'افتح الرد':'افتحه'}</button>`}</div>`}
const astTxt=m=>{const ids=m.ids||[];return mdLite(m.t).replace(/\[(\d{1,2})\]/g,(x,n)=>{const i=ids[+n-1];return i&&S.items.some(y=>y.id===i)?`<a class="astc" data-act="open" data-id="${i}" aria-label="افتح الفائدة ${n}">${n}</a>`:x})};
function astMsg(k,m,i){if(m.r!=='a')return `${m.fr&&AST[m.fr]?`<small class="astfr">أوصله ${esc(AST[m.fr].n)}</small>`:''}<div class="fcm u">${esc(m.t)}</div>`;
 return `<div class="fcm a">${astTxt(m)}${(m.src||[]).length?`<div class="asts"><small>المصادر</small>${m.src.map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a>`).join('')}</div>`:''}</div>${(m.hops||[]).map(astHop).join('')}${m.er?`<div class="astg"><button type="button" class="btn g sm" data-act="ast_re" data-i="${i}">↻ أعد المحاولة</button></div>`:''}${(m.go||[]).length?`<div class="astg">${m.go.map((g,j)=>{const t=astTools(k).find(x=>x[0]===g.c);return t?`<button type="button" class="btn g sm" data-act="ast_go" data-i="${i}" data-j="${j}">${t[1]} ${k==='snd'&&AST[g.c]?'وجّهه إلى ':''}${esc(t[2])}</button>`:''}).join('')}</div>`:''}`}
function astList(k){const C=astL(k);if(k==='fin'&&!(VAULT.open&&FIN.loaded))return `<div class="card astlk"><b>🔒 المالية مقفلة</b><small>${ASTS.draft.fin?'رسالتك محفوظة، وتظهر هنا بعد الفتح.':ASTS.busy.fin?'المستشار يكتب رده، ويظهر هنا بعد الفتح.':C.length?'محادثتك محفوظة، وتظهر هنا بعد الفتح.':'يفتحها رمزك، ولا يرى المستشار شيئاً قبل ذلك.'}</small><button type="button" class="btn w" data-act="ast_fin">افتح المالية</button></div>`;
 return (C.length?C.map((m,i)=>astMsg(k,m,i)).join(''):k==='snd'?'':`<div class="asth"><span>${AST[k].e}</span><p>${esc(AST[k].d)}</p></div>`)+(ASTS.busy[k]?`<div class="fcm a wait"><span class="elbsp"></span>${k==='lib'?'يبحث في فوائدك…':k==='fin'?'يقرأ أرقامك…':'يفكّر…'}</div>`:'')}
function astPaint(k){const w=$('#ast_l');if(!w||ASTS.k!==k||!$('#sheet').classList.contains('on'))return false;w.innerHTML=astList(k);const s=$('#ast_sg');if(s)s.hidden=!!astL(k).length;const b=$('#ast_go'),t=$('#ast_q');if(b)b.disabled=!!ASTS.busy[k];if(t&&t.value!==(ASTS.draft[k]||''))t.value=ASTS.draft[k]||'';const n=$('#ast_new');if(n)n.hidden=!astL(k).length;const u=w.querySelectorAll('.fcm.u'),l=u[u.length-1];if(l)l.scrollIntoView({block:'start',behavior:'smooth'});return true}
/* 3.21 (ملاحظة يحيى 30 ديسمبر): لكل صفحة مساعد قسمها وحده. شريط المساعدين في سند فقط، ومن انتقل منه أو من رد عند غيره يجد رابط الرجوع */
function sheetAst(k,bk){k=AST[k]?k:astKey();if(bk!==undefined)ASTS.bk=AST[bk]&&bk!==k?bk:'';else if(ASTS.k!==k||!$('#ast_l')||!$('#sheet').classList.contains('on'))ASTS.bk='';ASTS.k=k;astRSeen(k);const X=AST[k],lk=k==='fin'&&!(VAULT.open&&FIN.loaded);
 openSheet(`<div class="hd"><h2>${X.e} ${esc(X.n)}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 ${k==='snd'?`<div class="scroll astw" role="tablist" aria-label="المساعدون">${AST_ORD.map(a=>`<button type="button" role="tab" aria-selected="${a===k}" class="chip ${a===k?'on':''}" data-act="ast_sw" data-k="${a}">${AST[a].e} ${esc(AST[a].s)}</button>`).join('')}</div>`:ASTS.bk?`<button type="button" class="lnk sndbk" data-act="ast_bk">↩ ارجع إلى ${esc(AST[ASTS.bk].n)}</button>`:''}
 ${S.aiOn?'':'<p class="spnote">الذكاء متوقف. فعّله من الإعدادات ليعمل المساعد، والأدوات أدناه تعمل بدونه.</p>'}
 ${k==='snd'?`<div id="snd_top" ${astL(k).length?'hidden':''}>${sndTop()}</div>${astL(k).length?'<button type="button" class="lnk sndbk" data-act="snd_top">↑ ما يحتاج انتباهك</button>':''}`:''}<div class="fnchat astl" id="ast_l">${astList(k)}</div>
 ${lk?'':`<div class="chips astq" id="ast_sg" ${astL(k).length?'hidden':''}>${X.q.map(q=>`<button type="button" class="chip" data-act="ast_ex" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`}
 <details class="astt2"><summary>${k==='snd'?'📣 وجّه طلباً بنفسك':'🧰 أدواته'}</summary><div class="chips">${X.t.map((t,i)=>`<button type="button" class="chip" data-act="ast_t" data-i="${i}">${t[1]} ${esc(t[2])}</button>`).join('')}</div></details>
 ${lk?'':`<div class="ndf astin"><div class="astr"><textarea id="ast_q" class="f" rows="2" placeholder="${esc(X.ph)}" aria-label="رسالتك إلى ${esc(X.n)}">${esc(ASTS.draft[k]||'')}</textarea><div class="astb"><button type="button" class="btn" id="ast_go" data-act="ast_send" ${ASTS.busy[k]?'disabled':''}>أرسل</button><button type="button" class="btn g qmic tkmic" data-act="ast_mic" aria-label="سجّل صوتك"><i class="acdrc" aria-hidden="true"></i><span>سجّل</span></button></div></div><div class="astf"><span class="qhint" id="ast_h"></span><button type="button" class="lnk" id="ast_new" data-act="ast_new" ${astL(k).length?'':'hidden'}>↺ محادثة جديدة</button></div></div>`}`);
 const on=document.querySelector('.astw .on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});if(astL(k).length)setTimeout(()=>{const s=$('#sheet');if(s)s.scrollTop=s.scrollHeight},60)}
/* الصوت إلى نص في مربع الرسالة، ويراجعه قبل الإرسال */
async function astStt(blob,type,dur){const k=ASTS.k,h=t=>{const e=$('#ast_h');if(e)e.textContent=t||''};if(dur<1)return;const ext=/mp4|aac|m4a/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm',path=`${user.id}/ast-${uid()}.${ext}`;h('يفرّغ كلامك…');
 try{const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:false});if(error)throw new Error(error.message);const {data:su}=await sb.storage.from('media').createSignedUrls([path],600),{data}=await sb.auth.getSession();
  const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:[su[0].signedUrl],name:'ast.'+ext,mime:ext==='m4a'?'audio/mp4':ext==='ogg'?'audio/ogg':'audio/webm'})}),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح خدمة التفريغ غير مضبوط':j.error||'تعذّر التفريغ');
  const t=(j.segs&&j.segs.length?j.segs.map(p=>p.x).join(' '):j.text||'').trim();h('');if(!t){toast('لم يُسمع كلام واضح');return}ASTS.draft[k]=((ASTS.draft[k]||'').trim()+' '+t).trim();const e=$('#ast_q');if(e&&ASTS.k===k){e.value=ASTS.draft[k];e.focus()}}
 catch(e){h('');toast('تعذّر التفريغ: '+(e.message||e))}finally{try{await sb.storage.from('media').remove([path])}catch(x){}}}
const astRun=(t,q)=>{closeSheet();setTimeout(()=>{try{t[4](q)}catch(e){toast('تعذّر فتح الأداة: '+(e.message||e))}},260)};
Object.assign(A,{
 ast_open:d=>sheetAst((d&&d.k)||astKey(),''),ast_sw:d=>sheetAst(d.k,d.k===ASTS.bk?'':ASTS.k),ast_bk:()=>sheetAst(ASTS.bk||astKey(),''),
 ast_send:()=>{const e=$('#ast_q');if(!e)return;const q=e.value.trim();if(q.length<2){e.focus();return}astSend(ASTS.k,q)},
 ast_ex:d=>{const e=$('#ast_q');if(/سأكتبها لك|اشرح لي مفهوماً/.test(d.q)&&e){ASTS.draft[ASTS.k]=e.value=/اشرح/.test(d.q)?'اشرح لي مفهوم ':'حسّن نص هذه البطاقة: ';e.focus();return}astSend(ASTS.k,d.q)},
 ast_re:d=>{const C=astL(ASTS.k),m=C[+d.i];if(!m||!m.er||ASTS.busy[ASTS.k])return;C.splice(+d.i-1,2);const e=AST_R.find(r=>r.id===m.rid);if(e){e.st='run';e.t=Date.now()}astSend(ASTS.k,m.q,e)},
 ast_go:d=>{const m=astL(ASTS.k)[+d.i],g=m&&(m.go||[])[+d.j],t=g&&astTools(ASTS.k).find(x=>x[0]===g.c);if(!t)return;const R=AST_R.filter(r=>r.k===ASTS.k&&r.go===g.c&&!r.gd).pop();if(R){R.gd=1;astRSave()}astRun(t,g.q)},
 ast_t:d=>{const t=AST[ASTS.k].t[+d.i];if(t)astRun(t,'')},
 ast_new:()=>{const k=ASTS.k;if(ASTS.busy[k])return;astL(k).length=0;astSave();for(let i=AST_R.length-1;i>=0;i--)if(AST_R[i].k===k)AST_R.splice(i,1);astRSave();sheetAst(k)},
 ast_fin:()=>{closeSheet();setTimeout(()=>A.tab({t:'fin'}),260)},
 ast_mic:()=>{if(!REC){if(!cloud||!user){toast('تحويل الصوت إلى نص يحتاج إلى تسجيل الدخول');return}REC_TO=astStt}qnRec()}});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='ast_q')ASTS.draft[ASTS.k]=e.target.value});
/* قفل المالية يمحو محادثتها من الشاشة */
setInterval(()=>{if(ASTS.k==='fin'&&$('#ast_l')&&!VAULT.open&&!$('#ast_l .astlk'))sheetAst('fin')},4000);
/* ——— الزر في كل الصفحات، باسم مساعد القسم ——— */
function astTab(){const t=document.querySelector('.tabs');if(!t)return;let b=t.querySelector('.astt');if(!b){b=document.createElement('button');b.type='button';b.className='astt';b.dataset.act='ast_open';t.appendChild(b)}const k=astKey();if(b.dataset.a!==k){b.dataset.a=k;b.innerHTML=`<span aria-hidden="true">✨</span><b class="astn">${esc(AST[k].s)}</b>`;b.setAttribute('aria-label','افتح '+AST[k].n)}}
{const _c=chrome;chrome=function(){const r=_c.apply(this,arguments);try{astTab()}catch(e){}return r}}
/* الأدوات القديمة تفتح المساعد نفسه */
A.fn_adv=()=>{if(!S.aiOn){toast('المستشار المالي الذكي يحتاج تفعيل الذكاء');return}sheetAst('fin')};
A.adv_month=()=>{if(!S.aiOn)return;sheetAst('fin');const q='راجع لي '+finMoName(FIN.mo)+': أين ذهب المال مقارنة بالشهر السابق، وما ثلاث خطوات عملية للتوفير؟';astSend('fin',q)};
/* ——— طريقة الاستخدام ——— */
HLP.ast={v:2,sec:'التنظيم',t:'المساعدون الأذكياء',steps:[['افتحه من أي صفحة','الزر «✨» فوق الشريط السفلي يحمل اسم مساعد القسم المفتوح: المستشار المالي في المالية، والمعلم في القراءة والتعلّم والتأليف، والمصمم في الاستوديو والنشر، وهكذا.'],['اسأله أو كلّفه','اكتب أو «سجّل»، أو المس سؤالاً جاهزاً. ويعرف بيانات قسمه، فلا تحتاج إلى شرحها.'],['نفّذ من الرد','يقترح تحت رده أداة تفتحها بلمسة، مثل «أضف مهمة» أو «منشورات الأسبوع». ولا ينفّذ شيئاً بنفسه.'],['لكلٍّ عمله','إن طلبت من مساعد ما ليس من قسمه أوصله إلى «سند»، فيتأكد منه ويرسله إلى المختص، أو يجيبك بنفسه إن لم يكن له مختص. ويظهر لك الحال تحت الرد.'],['انتقل بينهم من «سند»','كل صفحة تفتح مساعد قسمها وحده. وإن أردت غيره فافتح «سند» من الرئيسية، ففي أعلى نافذته أسماء المساعدين جميعاً، ومنه ترجع بضغطة.']],
 warn:['كل مساعد يرى بيانات قسمه وحده. المالية لا يراها غير مستشارها وبعد فتح القفل. والرفوف الخاصة واليوميات خارجهم جميعاً.','الدليل الذكي في الروحانية لا يفتي، وينقل من نصوص التطبيق بمصادرها.','المعلم يبحث في الويب حين تطلب مصدراً. وما قاله من معرفته العامة يحتاج إلى توثيق قبل أن تنقله.'],
 hidden:['الأرقام في الرد تفتح الفائدة التي بُني عليها.','المحادثات محفوظة على هذا الجهاز وحده، إلا المالية والكوتش فلا تُحفظان. و«↺ محادثة جديدة» تمحوها.','«الأدوات» الذكية القديمة باقية في أماكنها بالأسماء نفسها.']};
HLP_ORDER.push('ast');{const _s=sheetAst;sheetAst=function(){const r=_s.apply(this,arguments);try{hlpInSheet(ASTS.k==='snd'?'snd':'ast')}catch(e){}return r}}
