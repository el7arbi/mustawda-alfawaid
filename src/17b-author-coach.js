/* 2.54: كوتش التأليف (طلب يحيى 25 ديسمبر 2026): من الاكتناز المعرفي إلى الإنتاج.
   أ) ميزان «أتعلّم / أُنتج»، ب) جلسة كتابة قصيرة ثابتة بخطة «إذا… فسأفعل»، ج) بوابة قبل كل برنامج تعليمي جديد،
   د) من الفوائد إلى منتج، هـ) هدف إنتاج في الخطة الشخصية، و) كوتش متخصص، ز) زاد الكاتب اليومي: نصيحة وفكرة ومهارة. */
const AU_TIPS=[
 ['اكتب قليلاً وبانتظام','جلسات قصيرة منتظمة تُخرج أكثر مما يُخرجه انتظار يوم فارغ طويل. ابدأ بربع ساعة في وقت ثابت.','Boice (1990), Professors as Writers'],
 ['الكتابة تولّد الفكرة','لا تنتظر أن تكتمل الفكرة لتكتب؛ اكتب فتتضح. أكثر الأفكار تولد أثناء الكتابة لا قبلها.','Boice (1984), Behaviour Research and Therapy'],
 ['وقت الكتابة يُحجز ولا يُعثر عليه','ضع للكتابة موعداً في جدولك كموعد عمل، ولا تنتظر أن يفرغ لها وقت.','Silvia (2007), How to Write a Lot'],
 ['المسودة الأولى مسموح لها أن تكون رديئة','اكتب المسودة الأولى لنفسك بلا رقيب، ثم حسّنها في مرحلة أخرى.','Lamott (1994), Bird by Bird'],
 ['توقّف وأنت تعرف ما بعده','أنهِ جلستك في منتصف فكرة تعرف تكملتها، فيسهل البدء غداً.','Hemingway (1935), Monologue to the Maestro'],
 ['اربط الكتابة بموقف ثابت','«إذا صلّيت الفجر فسأكتب 25 دقيقة قبل أن أفتح أي درس». الخطة المحددة بموقف تنقل النية إلى فعل.','Gollwitzer & Sheeran (2006)'],
 ['المخطط قبل المسودة','رؤوس أقلام قصيرة قبل الكتابة تخفف العبء على ذهنك وترفع جودة النص.','Kellogg (1988), JEP: Learning, Memory, and Cognition'],
 ['افصل الكتابة عن التحرير','لا تصحّح وأنت تكتب؛ اكتب أولاً ثم حرّر في جلسة مستقلة.','Elbow (1973), Writing Without Teachers'],
 ['احذف ما لا يحمل معنى','كل كلمة لا تضيف شيئاً تُثقل النص. راجع فقرتك واحذف ربعها.','Zinsser (1976), On Writing Well'],
 ['اكتب لتتعلّم','كتابة فقرة بعد كل درس تعمّق الفهم أكثر من الاكتفاء بالقراءة، وتحوّل التعلّم نفسه إلى إنتاج.','Bangert-Drowns, Hurley & Wilkinson (2004), Review of Educational Research'],
 ['سجّل تقدّمك','متابعة ما أنجزته بالأرقام (كلمات، جلسات) ترفع احتمال بلوغ الهدف، خاصة حين تُسجَّل.','Harkin et al. (2016), Psychological Bulletin'],
 ['تمرّن تمريناً متعمداً','تتحسن المهارة بتمرين مركّز على جزئية واحدة مع ملاحظة، لا بالكتابة العامة وحدها.','Ericsson, Krampe & Tesch-Römer (1993), Psychological Review'],
 ['قيّد الخاطر قبل أن يذهب','الخواطر تعرض ثم تغيب، فقيّدها فور ورودها في كلمات، ثم عُد إليها للكتابة.','ابن الجوزي، صيد الخاطر (المقدمة)'],
 ['اعرض على قارئ مبكراً','تحدّث عمّا تكتبه واعرض جزءاً منه على قارئ تثق به قبل أن يكتمل.','Boice (1994), How Writers Journey to Comfort and Fluency']];
const AU_SKILLS=[
 ['جملة الافتتاح','ابدأ بسؤال أو مشهد أو مفارقة تجعل القارئ يكمل.','اكتب ثلاث افتتاحيات مختلفة لموضوع واحد، واختر أقواها.'],
 ['الفقرة ذات الفكرة الواحدة','جملة موضوع، ثم دليل أو مثال، ثم جملة تربط بما بعدها.','خذ فقرة طويلة كتبتها وقسّمها إلى فقرات لكل منها فكرة واحدة.'],
 ['الانتقال بين الفقرات','اجعل آخر الفقرة يمهّد لأولها التالية.','اكتب جملة انتقال بين فكرتين متجاورتين في مشروعك.'],
 ['المثال قبل القاعدة','قدّم الحالة أو القصة، ثم استخرج منها القاعدة.','أعد كتابة فقرة نظرية لتبدأ بمثال من عملك في التوجيه الأسري.'],
 ['حذف الحشو','احذف المؤكدات الزائدة والتكرار والجمل التي لا تحمل جديداً.','اختصر فقرة من 150 كلمة إلى 100 دون أن تفقد معنى.'],
 ['العنوان الوظيفي','عنوان يخبر القارئ بما سيأخذه، لا بموضوع عام.','اكتب خمسة عناوين لمقال واحد، ثم اختر أوضحها فائدة.'],
 ['الحجة المحكمة','دعوى، ثم دليل، ثم تعليل يربط الدليل بالدعوى، ثم رد على اعتراض.','اكتب دعوى واحدة من مشروعك بأركانها الأربعة.'],
 ['الفكرة المركزية في جملة','إن لم تستطع تلخيص فصلك في جملة فلم تتضح فكرته بعد.','لخّص فصلك أو مقالك القادم في جملة واحدة لا تزيد على 25 كلمة.'],
 ['تبسيط المصطلح','عرّف المصطلح بمثال من الحياة قبل التعريف العلمي.','اشرح مصطلحاً قانونياً أو نفسياً لقارئ غير متخصص في 80 كلمة.'],
 ['التوثيق أثناء الكتابة','ضع علامة المصدر فور كتابة المعلومة، فلا تضيع منك.','وثّق ثلاث معلومات كتبتها مؤخراً بحواشيها.'],
 ['الخاتمة التي تترك أثراً','اختم بسؤال للقارئ أو خطوة عملية أو عودة إلى صورة البداية.','اكتب خاتمتين لمقال واحد: واحدة بسؤال، وأخرى بخطوة عملية.'],
 ['القصة في خدمة الفكرة','قصة قصيرة محددة الزمان والشخص والموقف، تنتهي عند الفكرة.','اكتب قصة من 120 كلمة تخدم فكرة من فوائدك.']];
function auW(){PREFS.auw=PREFS.auw||{};const W=PREFS.auw;W.log=W.log||{};if(W.on===undefined)W.on=true;W.hm=W.hm||'05:30';W.tgt=+W.tgt||1500;W.mins=+W.mins||25;return W}
const auDOY=t=>{const d=new Date(t||Date.now());return Math.floor((d-new Date(d.getFullYear(),0,0))/DAY)};
const auWk0=t=>{const d=new Date(t||Date.now());d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+1)%7));return d.getTime()}; /* الأسبوع يبدأ السبت */
const auWords=t=>String(t||'').trim().split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
function auLogSum(from,to){const W=auW();let w=0,m=0,n=0;Object.entries(W.log).forEach(([d,x])=>{const t=new Date(d+'T12:00').getTime();if(t>=from&&t<to){w+=+x.w||0;m+=+x.m||0;n+=+x.n||0}});return {w,m,n}}
function auStreak(){const W=auW();let c=0;for(let i=0;i<60;i++){const d=ymd(Date.now()-i*DAY),x=W.log[d];if(x&&(x.w||x.m)){c++}else if(i>0)break}return c}
function auBal(from,to){let eps=0;try{lpProgs().forEach(p=>lpEps(p).forEach(e=>{if(e.st==='done'&&e.dt>=from&&e.dt<to)eps++}))}catch(e){}
 const fw=S.items.filter(i=>i.field!==AUTH_LIB&&!isVault(i)&&+i.created>=from&&+i.created<to).length,notes=S.items.filter(i=>i.field===AUTH_LIB&&+i.created>=from&&+i.created<to).length,L=auLogSum(from,to);return {eps,fw,words:L.w,notes,sess:L.n}}
function auCurPr(){const W=auW(),P=auProjects();return P.find(p=>p.k===W.cur)||P.find(p=>/رسالة الدكتوراه/.test(p.p))||P[0]||null}
const auSpec=sh=>String(sh||'').replace(/^(المؤلفات|مؤلفات)\s*/,'').trim()||sh;
function auCurSel(pr){const P=auProjects();if(!P.length)return '';return `<button type="button" class="aucurb" data-act="auc_list"><span>📚 قائمة المشاريع</span><b>${pr?esc(pr.p):'اختر مشروعاً'}</b><small>${pr?esc(auSpec(pr.sh)):''} · ${P.length} ${P.length<=10?'مشاريع':'مشروعاً'} ▾</small></button>`}
function sheetAuList(){const P=auProjects(),pr=auCurPr(),by={};P.forEach(p=>(by[p.sh]=by[p.sh]||[]).push(p));const E=Object.entries(by);
 openSheet(`<div class="hd"><h2>📚 قائمة المشاريع</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">مرتبة بحسب التخصص. اختر المشروع الذي يتابعه المعلم وتُحفظ فيه جلساتك.</small>
 <div class="lpchips auspc"><button type="button" class="chip ${!S.auSpec?'on':''}" data-act="auc_spec" data-v="">الكل</button>${E.map(([sh,L])=>`<button type="button" class="chip ${S.auSpec===sh?'on':''}" data-act="auc_spec" data-v="${esc(sh)}">${esc(auSpec(sh))} (${L.length})</button>`).join('')}</div>
 ${E.filter(([sh])=>!S.auSpec||S.auSpec===sh).map(([sh,L])=>`<div class="sec"><span>${esc(auSpec(sh))}</span><small>${L.length}</small></div><div class="card aulst">${L.map(p=>`<button type="button" class="aulr ${pr&&p.k===pr.k?'on':''}" data-act="auc_cur" data-k="${esc(p.k)}"><span>${pr&&p.k===pr.k?'✓':''}</span><b>${esc(p.p)}</b><small>${AU_ST[auSt(p.k).stage]||''}</small></button>`).join('')}</div>`).join('')}`)}
/* زاد الكاتب اليومي */
function auDaily(){const W=auW(),d=ymd(Date.now()),n=auDOY(),tip=AU_TIPS[n%AU_TIPS.length],sk=AU_SKILLS[(n*5)%AU_SKILLS.length];const D=W.daily&&W.daily.d===d?W.daily:null;
 let idea=D&&D.idea&&D.idea.t?D.idea:null;if(!idea){const R=auPool().filter(i=>+i.created>Date.now()-30*DAY).slice(-60);const f=R.length?R[n%R.length]:null;idea=f?{t:'اكتب فقرة من 150 كلمة تشرح فيها «'+(f.title||autoTitle(f.text)).slice(0,90)+'» لقارئ غير متخصص، بمثال من عملك.',from:(f.title||autoTitle(f.text)).slice(0,90),local:1}:{t:'اكتب صفحة واحدة عن أكثر فكرة شغلتك هذا الأسبوع، بلا تحرير.',from:'',local:1}}
 return {tip,sk,idea,drill:D&&D.drill||sk[2]}}
async function auDailyAI(force){const W=auW(),d=ymd(Date.now());if(!S.aiOn)return;if(!force&&W.daily&&W.daily.d===d)return;if(S.auDBusy)return;S.auDBusy=1;
 try{const sk=AU_SKILLS[(auDOY()*5)%AU_SKILLS.length],R=auPool().slice(-40).map(i=>(i.title||autoTitle(i.text)).slice(0,140));const j=await aiJ('audaily',{skill:sk[0],projects:auProjects().map(p=>p.p),recent:R.slice(-15)});
  if(j&&j.idea&&j.idea.t){W.daily={d,idea:j.idea,drill:j.drill||''};prefsSave();if(S.stSec==='auth'&&!AU.k)render()}}catch(e){if(force)toast('تعذّر: '+(e.message||e))}S.auDBusy=0}
function auDailyCard(){const D=auDaily();return `<div class="card audaily"><div class="grct"><b>☀️ زاد الكاتب اليوم</b><button class="grlnk" data-act="auc_dre" ${S.auDBusy?'disabled':''}>${S.auDBusy?'…':'↻ فكرة أخرى'}</button></div>
 <div class="audr"><span>💡</span><div><b>نصيحة: ${esc(D.tip[0])}</b><p>${esc(D.tip[1])}</p><small class="muted">${esc(D.tip[2])}</small></div></div>
 <div class="audr"><span>🌱</span><div><b>فكرة اليوم</b><p>${esc(D.idea.t)}</p>${D.idea.from?`<small class="muted">من: ${esc(D.idea.from)}</small>`:''}<button class="btn g sm" data-act="auc_sess" data-seed="${esc(D.idea.t)}">✍️ اكتبها الآن</button></div></div>
 <div class="audr"><span>🛠</span><div><b>مهارة اليوم: ${esc(D.sk[0])}</b><p>${esc(D.sk[1])}</p><p class="audrl">تمرين عشر دقائق: ${esc(D.drill)}</p></div></div></div>`}
/* لوحة الكوتش */
function auCoachCard(){const W=auW(),pr=auCurPr(),P=auProjects(),w0=auWk0(),wk=auLogSum(w0,w0+7*DAY),pc=Math.min(100,Math.round(wk.w*100/W.tgt)),st=auStreak(),today=W.log[ymd(Date.now())];const R=W.rep;
 return `<div class="card aucoach"><div class="grct"><b>🎓 المعلم الذكي · التأليف</b><button class="grlnk" data-act="auc_set">⚙ الإعداد</button></div>
 ${auCurSel(pr)}
 <div class="auwk"><div><small>كلمات هذا الأسبوع</small><b><bdi dir="ltr">${wk.w.toLocaleString('en-US')} / ${W.tgt.toLocaleString('en-US')}</bdi></b></div><div><small>جلسات</small><b>${wk.n}</b></div><div><small>أيام متتالية</small><b>${st}</b></div></div><i class="grtb"><i style="width:${pc}%"></i></i>
 <small class="muted">${W.on?'⏰ جلستك اليومية '+esc(W.hm)+(W.ifthen?' · '+esc(W.ifthen):''):'التذكير اليومي مطفأ'}${today&&today.w?' · كتبت اليوم '+today.w+' كلمة ✓':''}</small>
 <button class="btn w augo" data-act="auc_sess">✍️ ابدأ جلسة ${W.mins} دقيقة</button>
 <div class="row" style="gap:6px;margin-top:6px"><button class="btn g" style="flex:1" data-act="auc_rev" ${S.auCBusy?'disabled':''}>${S.auCBusy?'يقرأ أسبوعك…':'🧑‍🏫 راجع أسبوعي'}</button><button class="btn g" style="flex:1" data-act="auc_ask">💬 اسأل المعلم</button></div>
 ${R&&R.summary?`<div class="aurep"><small class="muted">آخر مراجعة ${esc(relT(R.at))}</small><p>${esc(R.summary)}</p>${(R.next||[]).length?`<b>للأسبوع القادم:</b>${R.next.map(x=>`<p>• ${esc(x)}</p>`).join('')}`:''}${R.skill?`<p class="audrl">مهارة الأسبوع: ${esc(R.skill)}</p>`:''}<button class="lnk" data-act="auc_repv">اعرض المراجعة كاملة ›</button></div>`:''}
 ${W.goal&&grSt().goals.some(g=>g.id===W.goal&&g.st!=='drop')?'<small class="muted">🎯 مربوط بخطتك الشخصية في مجال «علمي»</small>':`<button class="lnk" data-act="auc_goal">🎯 اربط هدف الكتابة بخطتي الشخصية</button>`}</div>`}
function auBalCard(){const w0=auWk0(),B=auBal(w0,w0+7*DAY),P=auBal(w0-7*DAY,w0),cons=B.eps+B.fw,prod=B.words,lowNow=cons>=5&&prod<300,lowPrev=(P.eps+P.fw)>=5&&P.words<300;
 const cu=Math.min(100,cons*4),pu=Math.min(100,Math.round(prod/20));
 return `<div class="card aubal ${lowNow&&lowPrev?'warn':''}"><div class="grct"><b>⚖️ أتعلّم / أُنتج · هذا الأسبوع</b></div>
 <div class="aubr"><span>📥 تعلّمت</span><i class="aubb in"><i style="width:${cu}%"></i></i><small>${B.eps} ${B.eps===1?'حلقة':'حلقات'} · ${B.fw} فائدة</small></div>
 <div class="aubr"><span>📤 أنتجت</span><i class="aubb out"><i style="width:${pu}%"></i></i><small>${B.words.toLocaleString('en-US')} كلمة · ${B.notes} ملاحظة تأليف</small></div>
 <small class="${lowNow&&lowPrev?'auwarn':'muted'}">${lowNow&&lowPrev?'⚠️ أسبوعان والميزان مائل إلى التعلّم. اجعل جلسة الكتابة اليوم قبل أي درس، أو اكتب فقرة من آخر درس سمعته.':lowNow?'الميزان مائل إلى التعلّم هذا الأسبوع. فقرة واحدة من آخر درس تعيده.':prod?'أحسنت، الإنتاج حاضر هذا الأسبوع.':'لم تكتب هذا الأسبوع بعد. ربع ساعة تكفي للبداية.'}</small></div>`}
function auPickCard(){const W=auW(),K=W.pick;const L=K&&K.items||[];
 return `<div class="card aupick"><div class="grct"><b>🧩 من فوائدك إلى منتج</b><button class="grlnk" data-act="auc_pick" ${S.auPBusy?'disabled':''}>${S.auPBusy?'يختار…':L.length?'↻ اختر غيرها':'اختر لي'}</button></div>
 ${L.length?L.map((x,j)=>`<div class="aupk"><b>${esc(x.kind)} · ${esc(x.t)}</b><p>${esc(x.angle||'')}</p><small class="muted">${x.ids.map(id=>{const i=S.items.find(y=>y.id===id);return i?'«'+esc((i.title||autoTitle(i.text)).slice(0,60))+'»':''}).filter(Boolean).join('، ')}</small><button class="btn g sm" data-act="auc_pkgo" data-j="${j}">✍️ ابدأ مسودة</button></div>`).join(''):`<small class="muted">كل أسبوع يختار لك المعلم ثلاث مجموعات من فوائدك الأخيرة تصلح لمقال أو منشور أو فقرة في مشروعك.</small>`}</div>`}
function auDash(){setTimeout(()=>{auDailyAI(false);const W=auW();if(S.aiOn&&(!W.pick||Date.now()-(W.pick.at||0)>7*DAY)&&!S.auPBusy&&auPool().length>=5)auPick(false)},900);return auCoachCard()+auDailyCard()+auBalCard()+auPickCard()}
{const _v=vAuth;vAuth=function(){const h=_v();if(AU.k){const W=auW();return h.replace('<div class="labg au">',`<button class="btn w augo" data-act="auc_sess" data-k="${esc(AU.k)}" style="margin:0 0 10px">✍️ جلسة كتابة ${W.mins} دقيقة في هذا المشروع</button><div class="labg au">`)}return auDash()+h}}
/* جلسة الكتابة */
let AUS=null;
function auSessOpen(o){o=o||{};const W=auW(),P=auProjects(),pr=(o.k&&P.find(p=>p.k===o.k))||auCurPr();let draft='';try{draft=localStorage.getItem('auSess')||''}catch(e){}
 AUS={t0:Date.now(),k:pr&&pr.k,min:W.mins,seed:o.seed||'',iv:0};
 openSheet(`<div class="hd"><h2>✍️ جلسة كتابة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="ausbar"><b id="aus_t">${W.mins}:00</b><small id="aus_w">0 كلمة</small><span class="chips">${[15,25,45].map(m=>`<button type="button" class="chip ${m===W.mins?'on':''}" data-act="aus_min" data-m="${m}">${m} د</button>`).join('')}</span></div>
 ${P.length?`<select id="aus_p" class="f">${P.map(p=>`<option value="${esc(p.k)}" ${pr&&p.k===pr.k?'selected':''}>${esc(p.p)}</option>`).join('')}</select>`:'<small class="muted">لا مشروع في «'+esc(AUTH_LIB)+'» بعد؛ ستُحفظ الجلسة في صندوق الأفكار.</small>'}
 ${o.seed?`<div class="spnote aussd">🌱 ${esc(o.seed)}</div>`:''}
 <textarea id="aus_x" class="f ausx" rows="12" placeholder="اكتب الآن بلا تحرير. التنقيح وقته جلسة أخرى.">${esc(draft)}</textarea>
 <details class="ausout"><summary>كتبت خارج التطبيق؟</summary><div class="row" style="gap:6px"><input id="aus_n" class="f" type="number" min="0" inputmode="numeric" placeholder="عدد الكلمات"></div></details>
 <button class="btn w" data-act="aus_end">✓ أنهِ الجلسة واحفظها</button>`);
 const x=$('#aus_x');if(x){x.addEventListener('input',()=>{const w=$('#aus_w');if(w)w.textContent=auWords(x.value)+' كلمة';try{localStorage.setItem('auSess',x.value)}catch(e){}});const w=$('#aus_w');if(w)w.textContent=auWords(x.value)+' كلمة'}
 clearInterval(AUS.iv);AUS.iv=setInterval(auSessTick,1000)}
function auSessTick(){if(!AUS)return;const el=$('#aus_t');if(!el){clearInterval(AUS.iv);return}const left=AUS.min*60-Math.floor((Date.now()-AUS.t0)/1000);
 if(left<=0){el.textContent='✓ انتهى الوقت';el.classList.add('ok');if(!AUS.rang){AUS.rang=1;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}toast('انتهت الجلسة. احفظ ما كتبت، أو أكمل إن شئت.')}return}
 el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
async function auSessEnd(){if(!AUS)return;const W=auW(),x=(($('#aus_x')||{}).value||'').trim(),ext=+(($('#aus_n')||{}).value||0)||0,wc=auWords(x)+ext,mins=Math.max(1,Math.round((Date.now()-AUS.t0)/60000)),k=(($('#aus_p')||{}).value)||AUS.k;
 if(!x&&!ext){toast('اكتب شيئاً، أو اكتب عدد كلماتك خارج التطبيق');return}
 if(x){const pr=auProjects().find(p=>p.k===k);const ttl='جلسة كتابة '+nf({day:'numeric',month:'long'}).format(new Date())+(AUS.seed?' · '+AUS.seed.slice(0,40):'');
  if(pr)auSave(pr,'draft',ttl,x);else{S.items.push(fix({id:uid(),text:x,title:ttl,field:'صندوق الأفكار',notebook:'الأفكار السريعة',degree:'فكرة | خاطرة'}));save()}}
 const d=ymd(Date.now());W.log[d]=W.log[d]||{w:0,m:0,n:0};W.log[d].w+=wc;W.log[d].m+=mins;W.log[d].n+=1;{const ks=Object.keys(W.log).sort();while(ks.length>400)delete W.log[ks.shift()]}
 if(k)W.cur=k;try{localStorage.removeItem('auSess')}catch(e){}clearInterval(AUS.iv);AUS=null;await prefsSave();closeSheet();render();toast('✓ سُجّلت الجلسة: '+wc+' كلمة في '+mins+' دقيقة'+(auStreak()>1?' · '+auStreak()+' أيام متتالية':''))}
/* المراجعة والسؤال */
function auCtx(q){const W=auW(),w0=auWk0(),B=auBal(w0,w0+7*DAY),P=auBal(w0-7*DAY,w0),days=[...Array(14)].map((_,i)=>{const d=ymd(Date.now()-i*DAY),x=W.log[d]||{};return {d,m:x.m||0,w:x.w||0}}),pr=auCurPr();
 return {q:q||'',cur:pr?pr.p:'',projects:auProjects().map(p=>{const s=auSt(p.k);return {p:p.p,stage:AU_ST[s.stage]||'',notes:auItems(p).length,plan:!!s.plan,chapters:((s.plan||{}).chapters||[]).map(c=>c.t)}}),days,target:W.tgt,week:{w:auLogSum(w0,w0+7*DAY).w,n:auLogSum(w0,w0+7*DAY).n},bal:{eps:B.eps,fw:B.fw,words:B.words,notes:B.notes,prevWords:P.words,prevCons:P.eps+P.fw}}}
async function auReview(q){if(!S.aiOn){toast('فعّل الذكاء من الإعدادات');return}if(S.auCBusy)return;S.auCBusy=1;render();
 try{const j=await aiJ('aucoach',auCtx(q));const W=auW();if(q){S.auAns={q,a:j.a||j.summary||''};sheetAuAsk()}else{W.rep=Object.assign({at:Date.now()},j);await prefsSave();sheetAuRep()}}catch(e){toast('تعذّر: '+(e.message||e))}S.auCBusy=0;render()}
function sheetAuRep(){const R=auW().rep;if(!R)return;openSheet(`<div class="hd"><h2>🧑‍🏫 مراجعة أسبوعك في الكتابة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">${esc(relT(R.at))}</small><p class="gsp">${esc(R.summary||'')}</p>
 ${(R.wins||[]).length?`<div class="card"><b>✓ ما أحسنت فيه</b>${R.wins.map(x=>`<p>• ${esc(x)}</p>`).join('')}</div>`:''}
 ${R.concern?`<div class="card"><b>⚠️ ما يحتاج انتباهك</b><p>${esc(R.concern)}</p></div>`:''}
 ${(R.next||[]).length?`<div class="card"><b>🎯 خطوات الأسبوع القادم</b>${R.next.map(x=>`<p>• ${esc(x)}</p>`).join('')}</div>`:''}
 ${R.skill?`<div class="card"><b>🛠 مهارة الأسبوع</b><p>${esc(R.skill)}</p></div>`:''}`)}
function sheetAuAsk(){const A1=S.auAns;openSheet(`<div class="hd"><h2>💬 اسأل المعلم الذكي عن كتابتك</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <textarea id="auq" class="f" rows="3" placeholder="مثال: كيف أبدأ الفصل الثاني وأنا لم أكمل جمع المادة؟">${A1?esc(A1.q):''}</textarea><button class="btn w" data-act="auc_qgo" ${S.auCBusy?'disabled':''}>${S.auCBusy?'يفكّر…':'أرسل'}</button>
 ${A1&&A1.a?`<div class="card aurep"><p style="white-space:pre-wrap">${esc(A1.a)}</p></div>`:''}<small class="muted">يرى المعلم مشاريعك ومراحلها وسجل جلساتك وميزان أسبوعك، ولا يرى نصوص فوائدك الخاصة ولا يومياتك.</small>`)}
/* من الفوائد إلى منتج */
async function auPick(force){if(!S.aiOn){if(force)toast('فعّل الذكاء من الإعدادات');return}if(S.auPBusy)return;const L=auPool().slice(-40);if(L.length<3){if(force)toast('قيّد فوائد أكثر أولاً');return}S.auPBusy=1;if(S.stSec==='auth')render();
 try{const pr=auCurPr(),j=await aiJ('aupick',{cur:pr?pr.p:'',fw:L.map(i=>({id:i.id,t:(i.title||autoTitle(i.text)).slice(0,150),x:itxt(i).slice(0,200)}))});const W=auW();W.pick={at:Date.now(),items:j.pieces||[]};await prefsSave()}catch(e){if(force)toast('تعذّر: '+(e.message||e))}S.auPBusy=0;if(S.stSec==='auth')render()}
function auPickGo(j){const W=auW(),x=(W.pick&&W.pick.items||[])[+j];if(!x)return;const F=x.ids.map(id=>S.items.find(i=>i.id===id)).filter(Boolean);
 const seed=x.kind+': '+x.t+(x.angle?' — '+x.angle:'');let base='';try{base=localStorage.getItem('auSess')||''}catch(e){}
 if(!base){const out='# '+x.t+'\n\nالزاوية: '+(x.angle||'')+'\n\nمن فوائدي:\n'+F.map(i=>'- '+(i.title||autoTitle(i.text))+(srcLine(i)?' ('+srcLine(i)+')':'')).join('\n')+'\n\n';try{localStorage.setItem('auSess',out)}catch(e){}}
 auSessOpen({seed})}
/* الإعداد وهدف الخطة */
function sheetAuSet(){const W=auW();openSheet(`<div class="hd"><h2>⚙ إعداد المعلم الذكي · التأليف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">هدف الكلمات الأسبوعي</label><input id="aut_t" class="f" type="number" min="100" step="100" inputmode="numeric" value="${W.tgt}">
 <label class="l">مدة الجلسة (دقائق)</label><input id="aut_m" class="f" type="number" min="5" max="120" inputmode="numeric" value="${W.mins}">
 <label class="l">موعد الجلسة اليومية</label><input id="aut_h" class="f" type="time" dir="ltr" value="${esc(W.hm)}">
 <label class="l">خطة «إذا… فسأفعل» ${typeof plI==='function'?plI('habit'):''}</label><input id="aut_i" class="f" maxlength="140" placeholder="إذا صلّيت الفجر، كتبت 25 دقيقة قبل أن أفتح أي درس" value="${esc(W.ifthen||'')}">
 <label class="gsck"><input type="checkbox" id="aut_o" ${W.on?'checked':''}> ذكّرني بإشعار في موعد الجلسة إن لم أكتب بعد</label>
 <button class="btn w" data-act="auc_setsave">✓ احفظ</button>`)}
function auGoal(){const W=auW(),pr=auCurPr(),G=grSt();const g={id:uid(),t:'أكتب '+W.tgt.toLocaleString('en-US')+' كلمة كل أسبوع'+(pr?' في «'+pr.p+'»':''),area:'📚 علمي',st:'act',created:new Date().toISOString(),steps:[{t:'جلسة كتابة '+W.mins+' دقيقة في '+W.hm}],why:'أن أنتقل من التعلّم والاكتناز إلى التأليف والإنتاج',measure:'كلمات أسبوعياً (من ركن التأليف)'};G.goals.push(g);W.goal=g.id;grSave();prefsSave();render();toast('🎯 أُضيف الهدف إلى خطتك في مجال «علمي»')}
/* الإشعار اليومي */
{const _gp=growPush;growPush=function(out,now){_gp(out,now);try{const W=auW();if(!W.on)return;const [h,m]=String(W.hm).split(':').map(Number);for(let i=0;i<3;i++){const t=now+i*DAY,d=ymd(t),x=W.log[d];if(x&&(x.w||x.m))continue;const at=pushAt(t,h||0,m||0);if(at<now-600e3)continue;out.push({k:'c:auw:'+d,cat:'imp',at,exp:at+4*3600e3,t:'✍️ موعد جلسة الكتابة',b:W.ifthen||('ربع ساعة من الكتابة قبل أي تعلّم جديد'),u:'/?go=auth'})}}catch(e){}}}
{const _pg=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(g==='auth'){S.tab='studio';S.stSec='auth';AU.k='';render();return}return _pg(u)}}
Object.assign(A,{
 auc_sess:d=>auSessOpen({seed:d&&d.seed,k:d&&d.k}),
 aus_min:d=>{const W=auW();W.mins=+d.m;if(AUS){AUS.min=+d.m}document.querySelectorAll('#sheet [data-act=aus_min]').forEach(b=>b.classList.toggle('on',+b.dataset.m===+d.m));prefsSave();auSessTick()},
 aus_end:()=>auSessEnd(),
 auc_cur:d=>{auW().cur=d.k;prefsSave();closeSheet();render();toast('✓ المشروع الحالي: '+((auCurPr()||{}).p||''))},
 auc_list:()=>sheetAuList(),
 auc_spec:d=>{S.auSpec=d.v||'';sheetAuList()},
 auc_rev:()=>auReview(''),
 auc_repv:()=>sheetAuRep(),
 auc_ask:()=>sheetAuAsk(),
 auc_qgo:()=>{const q=(($('#auq')||{}).value||'').trim();if(!q){toast('اكتب سؤالك');return}S.auAns={q,a:''};auReview(q)},
 auc_dre:()=>auDailyAI(true),
 auc_pick:()=>auPick(true),
 auc_pkgo:d=>auPickGo(d.j),
 auc_set:()=>sheetAuSet(),
 auc_setsave:()=>{const W=auW();W.tgt=Math.max(100,+(($('#aut_t')||{}).value||1500)||1500);W.mins=Math.max(5,Math.min(120,+(($('#aut_m')||{}).value||25)||25));const h=(($('#aut_h')||{}).value||'05:30').slice(0,5);W.hm=/^\d\d:\d\d$/.test(h)?h:'05:30';W.ifthen=(($('#aut_i')||{}).value||'').trim();W.on=!!($('#aut_o')||{}).checked;prefsSave();closeSheet();render();toast('✓ حُفظ');try{pushSyncSoon()}catch(e){}},
 auc_goal:()=>auGoal()});
/* إغلاق الجلسة بلا حفظ يبقي المسودة في الجهاز */
{const _cs=closeSheet;closeSheet=function(){if(AUS){clearInterval(AUS.iv);const x=$('#aus_x');if(x&&x.value.trim())toast('بقيت مسودة الجلسة محفوظة على جهازك، وتعود حين تفتح جلسة');AUS=null}return _cs.apply(this,arguments)}}
