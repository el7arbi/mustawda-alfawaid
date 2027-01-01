/* ——— v2.51: «الخطة الشخصية» (طلب يحيى) ———
   بيت الجانب المعنوي: الرؤية والرسالة والقيم والأدوار، ثم مجالات الحياة الثمانية (الصورة بعد ثلاث سنوات، وغاية هذه السنة)،
   ثم الموسم (12 أسبوعاً) وأهدافه، والعادات المرتبطة بكل مجال. الكوتش يصوغ ويحيى يعتمد.
   البيانات في PREFS.grow.plan: {start, areas:{مجال:{y3,y1,at}}, sug:{مجال:{y3,y1,why,goal,habit,at}}, upd, srv}. وربط العادة بمجال في h.area. */
function plG(){const G=cmG();G.plan=G.plan||{};const P=G.plan;P.areas=P.areas||{};P.sug=P.sug||{};if(!P.start){const d=new Date();P.start=String(d.getMonth()>=10?d.getFullYear()+1:d.getFullYear())}return G}
const plYears=P=>{const y=+P.start||new Date().getFullYear();return y+' — '+(y+2)};
const plAreaN=a=>String(a).replace(/^\S+\s/,'');
const plAreaE=a=>String(a).split(' ')[0];
function plScore(a){const W=(gsG().wheel||[])[0];return W&&W.v&&W.v[a]!=null?+W.v[a]:null}
function plGoals(a){return grSt().goals.filter(g=>(g.area||'🌱 ذاتي')===a&&g.st!=='drop')}
function plHabs(a){return grSt().habits.filter(h=>!h.arch&&h.area===a)}
const plSkip=a=>!!((plG().plan.skip||{})[a]);
const plActive=()=>GR_AREAS.filter(a=>!plSkip(a));
function plPct(){const G=plG(),V=G.vis||{},P=G.plan,AC=plActive();let k=0,n=4+AC.length;if(V.vision)k++;if(V.mission)k++;if((V.values||[]).length>=3)k++;if((V.roles||[]).length)k++;
 AC.forEach(a=>{const x=P.areas[a]||{};k+=(x.y3?.5:0)+(x.y1?.5:0)});return {p:Math.round(k*100/n),miss:AC.filter(a=>!(P.areas[a]||{}).y3||!(P.areas[a]||{}).y1),sk:GR_AREAS.length-AC.length}}
/* السير لا الكمال: ما أنجزته في آخر سبعة أيام */
function plWalk(){const G=grSt(),now=Date.now(),from=now-7*DAY;let st=0,hb=0;G.goals.forEach(g=>(g.steps||[]).forEach(x=>{if(x.done&&x.at&&Date.parse(x.at)>=from)st++}));for(let i=0;i<7;i++){const L=G.log[grD(now-i*DAY)];if(L&&L.h)hb+=Object.values(L.h).filter(v=>v===1).length}return {st,hb}}
function plSeasonDue(){const s=typeof cmSeason==='function'?cmSeason():null;return s&&s.wk>12?s:null}
/* ——— ⓘ شرح المصطلحات (طلب يحيى): ما هو، والفرق، وطريقة الصياغة، ومثال، وأخطاء شائعة، والمرجع ——— */
const PL_INFO={
 flex:['🚶','خطة ناقصة تسير','الخطة لا يُشترط أن تكتمل: تكتب ما تريده في المجالات التي تهمك الآن، وتترك غيرها كما هي.','الكمال في الورق غير الحركة في الواقع: خطة من مجالين تمشي فيها كل أسبوع خير من ثمانية مجالات مكتوبة لا تتحرك.','اختر مجالاً أو اثنين، واكتب غايتهما، وخطوة واحدة لهذا الأسبوع. والمجال الذي لا تريده الآن اضغط فيه «لا أريد خطة لهذا المجال الآن».','«الأسرة والعلم» هذه السنة، وبقية المجالات مؤجلة باختياري.','أن تؤجل البدء حتى تكتمل الخطة، أو أن تلوم نفسك على ما لم يُكتب.','Harkin et al. (2016): متابعة التقدّم بانتظام رفعت احتمال بلوغ الأهداف في تحليل جمع 138 دراسة، وأثرها أكبر حين تُسجَّل المتابعة.'],
 vbal:['⚖️','ميزان القيم','عرض يبيّن كم هدفاً وعادة يخدم كل قيمة من قيمك الجوهرية.','القيم تُعلَن، أما الميزان فيكشف أين يذهب جهدك فعلاً؛ وقد تتسع المسافة بين ما تقول إنه مهم وما تعمل له.','اربط كل هدف بقيمة أو اثنتين في خانة «أي قيمك يخدم؟» في استوديو الأهداف، وتُحسب العادة للقيمة التي يخدمها هدفها.','قيمة «الأسرة» بلا هدف ولا عادة، وقيمة «العلم» تحمل ثلاثة أهداف: هنا موضع المراجعة.','أن تظن التوازن تساوياً؛ المطلوب ألا تبقى قيمة مهمة بلا شيء يخدمها، لا أن تتساوى الأعداد.','Sheldon & Elliot (1999): الأهداف المتسقة مع قيم الإنسان واهتماماته يُبذل فيها جهد أدوم، ويتحقق منها أكثر.'],
 one:['🌱','عادة واحدة في كل مرة','أن تبني العادة الجديدة حتى تثبت قبل أن تضيف التي بعدها.','ليست قاعدة صارمة: العادة الصغيرة جداً قد تجاور غيرها، لكن العادات الجديدة تتنافس على انتباهك وإرادتك في أسابيعها الأولى.','ابدأ بالأهم، وصغّرها، واربطها بموقف ثابت في يومك؛ وأضف التالية حين تصير الأولى شبه تلقائية.','«ساعة كتابة بعد الفجر» أولاً، ثم «المشي بعد العصر» بعد شهر أو شهرين.','أن تبدأ خمس عادات مع أول الموسم فتسقط كلها في الأسبوع الثالث.','Lally et al. (2010): قاربت العادات أقصى تلقائيتها بعد 66 يوماً في المتوسط، بمدى من 18 إلى 254 يوماً. وحدّ الثلاثين يوماً في التنبيه اختيار من التطبيق، لا من الدراسة.'],
 plan:['📘','الخطة الشخصية','وثيقة واحدة تربط ما تريده لحياتك بما تفعله هذا الأسبوع: من الرؤية والقيم، إلى صورة كل مجال بعد ثلاث سنوات، إلى غاية هذه السنة، إلى أهداف الموسم وعاداتك اليومية.','الخطة ليست قائمة أمنيات ولا جدول مهام؛ هي السلسلة التي تجعل كل عادة صغيرة تخدم غاية، وكل غاية تخدم رؤية.','ابدأ من أعلى (الرؤية والقيم) ثم انزل مجالاً مجالاً. لا يلزم أن تكتب المجالات الثمانية في جلسة واحدة.','—','أن تملأ كل شيء بأهداف كثيرة؛ ثلاثة أهداف في الموسم أنفع من عشرة.','نظرية وضع الأهداف (Locke & Latham, 2002)، ونموذج توافق الهدف مع الذات (Sheldon & Elliot, 1999).'],
 vision:['🌅','الرؤية','الصورة البعيدة لحياتك كما تريدها: كيف تكون بعد عشر سنوات أو أكثر، وماذا يبقى من أثرك.','الرؤية «إلى أين»، والرسالة «لماذا أنا هنا وماذا أقدّم». الرؤية لا تُنجَز في سنة، بل تُقترب منها.','اكتبها بصيغة الحاضر كأنها تحققت، في جملة أو جملتين، وفيها أهم مجالين أو ثلاثة.','«أسرة مطمئنة، وعلم نافع يصل إلى المحاكم والأسر.»','أن تكتبها عامة جداً («أن أكون ناجحاً») فلا توجّه قراراً.','أدبيات التدريب؛ والرؤية أداة توجيه لا مقياس أداء.'],
 mission:['📜','الرسالة','ما تقدّمه، ولمن، وكيف. هي سبب وجودك في أدوارك.','الرسالة ثابتة نسبياً وتصف العطاء، أما الأهداف فتتغير وتصف النتائج.','«أن أفعل… لـ… من خلال…»','«أن أبسّط علم الأسرة والقانون للأسر والقضاة من خلال البحث والتوجيه والمحتوى.»','أن تخلطها بوصف الوظيفة.','—'],
 values:['💎','القيم','المبادئ التي تحكم قراراتك حين تتعارض الخيارات.','القيمة لا تُنجَز؛ هي معيار تختار به الهدف وطريقته.','اختر من 3 إلى 7 قيم، واكتب لكل قيمة سلوكاً يظهرها.','«الإحسان: أتقن العمل الذي لا يراه أحد.»','قيم كثيرة بلا سلوك؛ القيمة التي لا تظهر في سلوك شعار.','الأهداف المتوافقة مع القيم يُبذل فيها جهد أطول وتُبلَغ أكثر، ويعود بلوغها بأثر أكبر على الرضا (Sheldon & Elliot, 1999؛ تحليل جامع: Sezer et al., 2025).'],
 roles:['👥','الأدوار','الصفات التي تحمل فيها رسالتك: زوج، وأب، وابن، وباحث، وموجّه…','الأدوار «من أنا للناس»، والمجالات «جوانب حياتي». الدور يظهر في الخطة الأسبوعية.','اكتب الأدوار التي تريد أن تُحسن فيها هذا العام، لا كل الأدوار.','—','أدوار كثيرة تتنافس على أسبوع واحد.','—'],
 wheel:['☸️','مجالات الحياة','ثمانية جوانب تقيّم رضاك عن كل منها من 10، فترى أين التوازن وأين النقص.','التقييم صورة اليوم؛ و«الصورة بعد ثلاث سنوات» هي ما تريده.','قيّم بصدق ثم اختر مجالين أو ثلاثة تبدأ بها، لا كلها.','—','أن تعامل المجالات الثمانية بالأولوية نفسها.','أداة تدريبية شائعة؛ هي للتأمل وترتيب الأولويات لا للقياس الدقيق.'],
 y3:['🔭','الصورة بعد ثلاث سنوات','وصف ما تريد أن يكون عليه هذا المجال بعد ثلاث سنوات.','أقرب من الرؤية وأبعد من الهدف: تحدد الاتجاه في المجال وتُشتق منها غاية كل سنة.','صيغة الحاضر، وفيها ما يُرى ويُقاس قدر الإمكان.','«ناقشتُ الدكتوراه ونشرتُ ثلاثة أبحاث محكّمة.»','أن تكتب فيها خطوات بدل النتيجة.','—'],
 y1:['🎯','غاية هذه السنة','أهم نتيجة تريدها في هذا المجال قبل نهاية السنة، وهي خطوة واضحة نحو صورته بعد ثلاث سنوات.','الغاية سنوية وواحدة لكل مجال، والأهداف أصغر منها وتُبنى في المواسم.','نتيجة محددة يُعرف تحققها، صعبة لكن ممكنة: «أن… بحلول…».','«اعتماد الباب الأول من المشرف قبل يونيو.»','غاية غامضة («أن أتحسن») أو كثيرة؛ الغايات المحددة الصعبة ترفع الأداء أكثر من «افعل ما تستطيع».','نظرية وضع الأهداف (Locke & Latham, 2002؛ 2019). وفي مجال جديد عليك قد يكون «هدف التعلّم» أنفع من هدف الأداء (Swann et al., 2020).'],
 season:['🗓','الموسم','اثنا عشر أسبوعاً تعمل فيها على ثلاثة أهداف على الأكثر.','السنة بعيدة فتضيع؛ الموسم قريب فيُرى فيه التقدم كل أسبوع.','اختر من غايات السنة أهم ثلاثة، واجعل لكل منها هدفاً للموسم وخطوة أسبوعية.','—','أن تبدأ الموسم بأهداف كثيرة.','فكرة تطبيقية من أدبيات الإدارة الذاتية (السنة ذات الاثني عشر أسبوعاً)، لا نظرية علمية مستقلة.'],
 goal:['🧭','الهدف','نتيجة محددة في وقت محدد، تخدم غاية السنة، وتُبنى بخطوات وخطة «إذا… فسأفعل».','الغاية «ماذا أريد هذه السنة»، والهدف «ماذا سأبلغ في هذا الموسم».','محدد، يُقاس، له موعد، ومعه خطة لما يعيق: «إذا حدث… فسأفعل…».','«إرسال المبحث الثاني للمشرف قبل 15 مارس.»','هدف بلا خطوة أولى ولا خطة للعائق.','خطط «إذا… فسأفعل» ترفع بلوغ الأهداف (Gollwitzer & Sheeran, 2006؛ Sheeran et al., 2024).'],
 habit:['🔁','العادة','سلوك صغير متكرر مربوط بمرسى ثابت في يومك، يخدم غاية مجال.','الهدف ينتهي، والعادة تبقى وتحمل الهدف.','«بعد [المرسى] سأفعل [النسخة الصغيرة]».','«بعد صلاة الفجر أكتب صفحة واحدة.»','عادة كبيرة من أول يوم.','تكوّن العادة يأخذ وقتاً متفاوتاً بين الناس (Lally et al., 2010).']};
const plI=k=>`<button type="button" class="plinfo" data-act="pl_info" data-k="${k}" aria-label="ما معنى ${esc((PL_INFO[k]||[])[1]||'')}؟">ⓘ</button>`;
function sheetPlInfo(k){const I=PL_INFO[k];if(!I)return;const [e,t,what,diff,how,ex,bad,src]=I;
 const help={vision:['gc_start','vision'],mission:['gc_start','vision'],values:['gc_start','vision'],roles:['gc_start','vision'],goal:['gc_start','build'],wheel:['gs_wheel',''],y3:['pl_allsug',''],y1:['pl_allsug',''],plan:['pl_allsug',''],season:['gr_sec','goals'],habit:['gr_habnew','']}[k];
 openSheet(`<div class="hd"><h2>${e} ${esc(t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="plinf"><p>${esc(what)}</p>${diff&&diff!=='—'?`<b>الفرق</b><p>${esc(diff)}</p>`:''}${how&&how!=='—'?`<b>كيف تكتبها</b><p>${esc(how)}</p>`:''}${ex&&ex!=='—'?`<b>مثال</b><p class="plex">${esc(ex)}</p>`:''}${bad&&bad!=='—'?`<b>خطأ شائع</b><p>${esc(bad)}</p>`:''}${src&&src!=='—'?`<small class="muted">📚 ${esc(src)}</small>`:''}</div>
 ${help?`<button class="btn s w" data-act="${help[0]}" ${help[0]==='gr_sec'?`data-p="${help[1]}"`:`data-k="${help[1]}"`}>🧑‍🏫 ساعدني فيها</button>`:''}`)}
/* ——— الصفحة ——— */
function plAreaCard(a){if(plSkip(a))return `<button class="card plarea skip" data-act="pl_area" data-a="${esc(a)}"><span class="plsc skip"><b>⏸</b></span><span class="plt"><b>${plAreaE(a)} ${esc(plAreaN(a))}</b><small>ليس الآن، باختيارك · يبقى كما هو</small></span></button>`;const G=plG(),x=G.plan.areas[a]||{},sg=G.plan.sug[a],sc=plScore(a),gN=plGoals(a).filter(g=>g.st!=='done').length,hN=plHabs(a).length,full=x.y3||x.y1;
 return `<button class="card plarea ${full?'':'empty'}" data-act="pl_area" data-a="${esc(a)}"><span class="plsc" style="--p:${sc==null?0:sc*10}"><b>${sc==null?'—':sc}</b></span><span class="plt"><b>${plAreaE(a)} ${esc(plAreaN(a))}${sg&&!sg.ok?' <i class="lpnew">✨ اقتراح</i>':''}</b><small>${x.y3?'🔭 '+esc(x.y3):'لم تُكتب صورته بعد'}</small>${x.y1?`<small>🎯 هذه السنة: ${esc(x.y1)}</small>`:''}${plNextHTML(a)}</span><span class="plk">${plTrendHTML(a)}${gN?`<i>🎯 ${gN}</i>`:''}${hN?`<i>🔁 ${hN}</i>`:''}</span></button>`}
function grPlan(){const G=plG(),V=G.vis||{},P=G.plan,pc=plPct(),s=typeof cmSeason==='function'?cmSeason():null,due=plSeasonDue(),busy=S.plBusy;
 const vals=(V.values||[]).map(x=>x.v),roles=V.roles||[];
 return `<div class="card grhero plhero"><div class="grhd"><div><b>خطة ${esc(plYears(P))} ${plI('plan')}</b><small>${P.upd?'آخر تحديث '+esc(relT(P.upd)):'لم تُعتمد بعد'}${s?' · الموسم، الأسبوع '+Math.min(s.wk,12)+' من 12':''}</small></div><div class="grring" style="--p:${pc.p}"><span>${pc.p}%</span></div></div>
  ${plFlexNote(pc)}
  ${due?`<button class="card grcta" data-act="pl_allsug" data-k="season"><b>🗓 انتهى الموسم: حان تحديث خطتك</b><small>يراجع الكوتش ما بلغته في الأسابيع الاثني عشر ويقترح غايات الموسم القادم.</small></button>`:''}
  <div class="row" style="gap:6px;margin-top:10px"><button class="btn s" style="flex:1" data-act="pl_allsug" ${busy?'disabled':''}>${busy?'✨ يصوغ الكوتش…':'🧑‍🏫 حدّث خطتي مع الكوتش'}</button><button class="btn g" data-act="pl_view">📄 اعرضها كاملة</button></div></div>
 <div class="card plnl" role="button" tabindex="0" data-act="gr_sec" data-p="vis"><b>🌅 الرؤية والرسالة ${plI('vision')}</b><small class="muted">${V.vision?'«'+esc(V.vision.slice(0,140))+'»':'لم تُكتب الرؤية بعد'}</small><small class="muted">${V.mission?'📜 '+esc(V.mission.slice(0,120)):'📜 لم تُكتب الرسالة بعد'} · عدّل ›</small></div>
 <div class="card plnl" role="button" tabindex="0" data-act="gr_sec" data-p="vis"><b>💎 قيمي وأدواري ${plI('values')}</b>${vals.length?`<div class="grchips">${vals.map(v=>`<span class="grchip on">${esc(v)}</span>`).join('')}</div>`:'<small class="muted">لم تُختر القيم بعد</small>'}<small class="muted">👥 ${roles.length?roles.map(esc).join(' · '):'لم تُكتب الأدوار بعد'} ${plI('roles')}</small></div>
 ${plValCard()}
 <div class="pltitle"><b>☸️ مجالات حياتي ${plI('wheel')}</b><small>الصورة بعد ثلاث سنوات ${plI('y3')} ← غاية هذه السنة ${plI('y1')} ← الأهداف والعادات</small>${(gsG().wheel||[]).length?'':`<button class="grlnk" data-act="gs_wheel">☸️ قيّم مجالاتك أولاً</button>`}</div>
 ${GR_AREAS.map(plAreaCard).join('')}
 <div class="card plseason"><div class="grct"><b>🗓 ${s?'الموسم الحالي · الأسبوع '+Math.min(s.wk,12)+' من 12':'الموسم'} ${plI('season')}</b><button class="grlnk" data-act="gr_sec" data-p="goals">الأهداف ›</button></div>
  ${s?`<i class="grbar" style="--p:${Math.min(100,Math.round(Math.min(s.wk,12)*100/12))}%"></i>${s.goals.length?s.goals.map(grGoalMini).join(''):'<small class="muted">لا أهداف في الموسم بعد.</small>'}`:`<small class="muted">لم يبدأ موسم بعد. ابدأه من صفحة الأهداف حين تختار أهم ثلاثة أهداف.</small>`}</div>
 <div class="card"><b>🔄 كيف تتحدث الخطة</b><small class="muted">كل أسبوع: المراجعة الأسبوعية. وكل 12 أسبوعاً: مراجعة الموسم وتحديث الغايات. وكل سنة: تجديد الصورة البعيدة.</small><div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="btn g" data-act="gr_sec" data-p="rev">🧭 المراجعة الأسبوعية</button><button class="btn g" data-act="gr_sec" data-p="hab">🔁 العادات</button><button class="btn g" data-act="pl_years">📅 مدى الخطة</button></div></div>`}
function sheetPlArea(a){const G=plG(),x=G.plan.areas[a]||{},sg=G.plan.sug[a],sc=plScore(a),Gs=plGoals(a),Hs=plHabs(a),others=grSt().habits.filter(h=>!h.arch&&h.area!==a);
 openSheet(`<div class="hd"><h2>${plAreaE(a)} المجال ${esc(plAreaN(a))}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">${sc==null?'لم تقيّمه في عجلة الحياة بعد':'تقييمك في عجلة الحياة: '+sc+' من 10'}</small>${plSpark(a)}
 <label class="l">🔭 بعد ثلاث سنوات ${plI('y3')}</label><textarea id="pl_y3" class="f" rows="2" placeholder="كيف تريد أن يكون هذا المجال بعد ثلاث سنوات؟">${esc(x.y3||'')}</textarea>
 <label class="l">🎯 غاية هذه السنة ${plI('y1')}</label><textarea id="pl_y1" class="f" rows="2" placeholder="أهم نتيجة تريدها فيه قبل نهاية السنة">${esc(x.y1||'')}</textarea>
 ${sg&&!sg.ok?`<div class="card pldraft"><b>✨ اقتراح الكوتش</b><small class="muted">من رؤيتك وقيمك وتقييمك وأهدافك. اعتمده أو عدّله.</small>${sg.y3?`<p><b>🔭</b> ${esc(sg.y3)}</p>`:''}${sg.y1?`<p><b>🎯</b> ${esc(sg.y1)}</p>`:''}${sg.why?`<small class="muted">${esc(sg.why)}</small>`:''}${sg.goal?`<p><b>🧭 هدف مقترح للموسم:</b> ${esc(sg.goal)}</p>`:''}${sg.habit?`<p><b>🔁 عادة تخدمه:</b> ${esc(sg.habit)}</p>`:''}
  <div class="row" style="gap:6px"><button class="btn s" style="flex:1" data-act="pl_sugok" data-a="${esc(a)}">✓ اعتمده</button><button class="btn g" data-act="pl_sugedit" data-a="${esc(a)}">عدّله</button><button class="btn g" data-act="pl_sugno" data-a="${esc(a)}">تجاهل</button></div></div>`:`<button class="btn g w" data-act="pl_sug" data-a="${esc(a)}" ${S.plBusy?'disabled':''}>${S.plBusy===a?'✨ يصوغ…':'✨ اقترح لي صياغة'}</button>`}
 <div class="card"><div class="grct"><b>🧭 الأهداف المرتبطة ${plI('goal')}</b><button class="grlnk" data-act="pl_goalnew" data-a="${esc(a)}">＋ هدف من الغاية</button></div>${plNextBox(a)}${Gs.length?Gs.map(grGoalMini).join(''):'<small class="muted">لا أهداف في هذا المجال بعد.</small>'}</div>
 <div class="card"><div class="grct"><b>🔁 العادات التي تخدمه ${plI('habit')}</b><button class="grlnk" data-act="pl_habnew" data-a="${esc(a)}">＋ عادة جديدة</button></div>${Hs.map(h=>`<div class="grrow"><span class="grt"><b>${esc(h.t)}</b><small>${grStreak(h)?'🔥 '+grStreak(h)+' يوماً':'لم تبدأ سلسلتها'}</small></span><button class="ib" data-act="pl_habun" data-id="${h.id}" data-a="${esc(a)}" aria-label="افصلها عن المجال">${ic('x')}</button></div>`).join('')||'<small class="muted">لا عادات مرتبطة بعد.</small>'}
  ${others.length?`<label class="l">اربط عادة موجودة</label><div class="grchips">${others.map(h=>`<button type="button" class="grchip" data-act="pl_hablink" data-id="${h.id}" data-a="${esc(a)}">＋ ${esc(h.t)}</button>`).join('')}</div>`:''}</div>
 <button class="btn w" data-act="pl_save" data-a="${esc(a)}">✓ احفظ المجال</button>
 <button class="btn g w plskb" data-act="pl_skip" data-a="${esc(a)}">${plSkip(a)?'↩ أعده إلى خطتي':'⏸ لا أريد خطة لهذا المجال الآن'}</button>`)}
function plText(){const G=plG(),V=G.vis||{},P=G.plan,L=[];L.push('الخطة الشخصية '+plYears(P));if(V.vision)L.push('\n🌅 الرؤية: '+V.vision);if(V.mission)L.push('📜 الرسالة: '+V.mission);
 if((V.values||[]).length)L.push('💎 القيم: '+V.values.map(x=>x.v+(x.b?' ('+x.b+')':'')).join('، '));if((V.roles||[]).length)L.push('👥 الأدوار: '+V.roles.join('، '));
 plActive().forEach(a=>{const x=P.areas[a]||{},Gs=plGoals(a).filter(g=>g.st!=='done'),Hs=plHabs(a);if(!x.y3&&!x.y1&&!Gs.length&&!Hs.length)return;L.push('\n'+a);if(x.y3)L.push('🔭 بعد ثلاث سنوات: '+x.y3);if(x.y1)L.push('🎯 غاية السنة: '+x.y1);Gs.forEach(g=>L.push('🧭 '+g.t));Hs.forEach(h=>L.push('🔁 '+h.t))});
 {const sk=GR_AREAS.filter(plSkip);if(sk.length)L.push('\n⏸ مجالات بلا خطة الآن باختياري: '+sk.map(plAreaN).join('، '))}
 return L.join('\n')}
function sheetPlView(){openSheet(`<div class="hd"><h2>📄 خطتي كاملة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="plfull">${esc(plText()).replace(/\n/g,'<br>')}</div><button class="btn g w" data-act="pl_copy">📋 انسخها</button>`)}
/* ——— الكوتش: سياق محترم لإعدادات الخصوصية ——— */
function plCtx(only){const G=plG(),pv=G.cfg.cprv||{},V=G.vis||{},W=(G.wheel||[])[0];const A=(only?[only]:plActive()).map(a=>{const x=G.plan.areas[a]||{};return {a,score:pv.wheel&&W&&W.v?W.v[a]:null,y3:x.y3||'',y1:x.y1||'',goals:pv.goals?plGoals(a).filter(g=>g.st!=='done').map(g=>g.t).slice(0,6):[],habits:pv.habits?plHabs(a).map(h=>h.t).slice(0,6):[]}});
 const s=typeof cmSeason==='function'?cmSeason():null;
 return {years:plYears(G.plan),vision:pv.vis?V.vision||'':'',mission:pv.vis?V.mission||'':'',values:pv.vis?(V.values||[]).map(x=>x.v):[],roles:pv.vis?V.roles||[]:[],areas:A,
  season:s&&pv.goals?{wk:s.wk,goals:s.goals.map(g=>({t:g.t,p:(g.steps||[]).length?Math.round((g.steps.filter(x=>x.done).length)*100/g.steps.length):0}))}:null}}
async function plSuggest(only,kind){if(S.plBusy)return;if(!S.aiOn){toast('الذكاء غير متاح الآن');return}S.plBusy=only||'all';only?sheetPlArea(only):render();
 try{const j=await aiJ('plan',Object.assign(plCtx(only),{kind:kind||'',only:only||''}));const G=plG();let n=0;(j.areas||[]).forEach(r=>{if(!GR_AREAS.includes(r.a)||(plSkip(r.a)&&r.a!==only))return;G.plan.sug[r.a]={y3:r.y3||'',y1:r.y1||'',why:r.why||'',goal:r.goal||'',habit:r.habit||'',at:Date.now()};n++});grSave();
  toast(n?'✨ صاغ الكوتش اقتراحاً لـ'+(n===1?'مجال واحد':n===2?'مجالين':n+' مجالات')+'. راجعها واعتمد ما يناسبك':'لم يقترح الكوتش شيئاً جديداً')}catch(e){toast('تعذّر الاقتراح: '+(e.message||e))}
 S.plBusy=null;if(only&&$('#pl_y3'))sheetPlArea(only);else render()}
Object.assign(A,{
 pl_info:d=>sheetPlInfo(d.k),
 pl_area:d=>sheetPlArea(d.a),
 pl_view:()=>sheetPlView(),
 pl_copy:()=>{try{navigator.clipboard.writeText(plText());toast('✓ نُسخت الخطة')}catch(e){toast('تعذّر النسخ')}},
 pl_years:()=>{const G=plG(),v=prompt('سنة بداية الخطة (ثلاث سنوات)',G.plan.start);if(!v||!/^\d{4}$/.test(v.trim()))return;G.plan.start=v.trim();grSave();render()},
 pl_save:d=>{const G=plG(),a=d.a,y3=($('#pl_y3')||{}).value||'',y1=($('#pl_y1')||{}).value||'';G.plan.areas[a]=Object.assign({},G.plan.areas[a],{y3:y3.trim(),y1:y1.trim(),at:Date.now()});G.plan.upd=Date.now();grSave();closeSheet();toast('✓ حُفظ المجال '+plAreaN(a));render()},
 pl_sug:d=>plSuggest(d.a),
 pl_allsug:d=>{closeSheet();S.grSec='plan';plSuggest('',d&&d.k==='season'?'season':'')},
 pl_sugok:d=>{const G=plG(),a=d.a,sg=G.plan.sug[a];if(!sg)return;const x=G.plan.areas[a]=Object.assign({},G.plan.areas[a]);if(sg.y3)x.y3=sg.y3;if(sg.y1)x.y1=sg.y1;x.at=Date.now();sg.ok=1;G.plan.upd=Date.now();grSave();sheetPlArea(a);toast('✓ اعتُمد. وإن أعجبك الهدف المقترح فأضفه من «＋ هدف من الغاية»')},
 pl_sugedit:d=>{const G=plG(),sg=G.plan.sug[d.a];if(!sg)return;if(sg.y3)$('#pl_y3').value=sg.y3;if(sg.y1)$('#pl_y1').value=sg.y1;sg.ok=1;grSave();toast('عدّل الصياغة ثم «احفظ المجال»');$('#pl_y1').focus()},
 pl_sugno:d=>{const G=plG();if(G.plan.sug[d.a])G.plan.sug[d.a].ok=1;grSave();sheetPlArea(d.a)},
 pl_goalnew:d=>{const G=plG(),a=d.a,x=G.plan.areas[a]||{},sg=G.plan.sug[a]||{};closeSheet();S.gw=gwFrom(null);S.gw.area=a;S.gw.t=sg.goal&&!(plGoals(a).some(g=>g.t===sg.goal))?sg.goal:'';S.gw.why=x.y1?'يخدم غاية السنة: '+x.y1:'';sheetGW()},
 pl_habnew:d=>{S.plHabArea=d.a;closeSheet();sheetHabit('')},
 pl_hablink:d=>{const h=grSt().habits.find(x=>x.id===d.id);if(!h)return;h.area=d.a;grSave();sheetPlArea(d.a)},
 pl_habun:d=>{const h=grSt().habits.find(x=>x.id===d.id);if(!h)return;delete h.area;grSave();sheetPlArea(d.a)}});
/* العادة الجديدة من صفحة المجال تُربط به */
{const _s=A.gr_habsave;A.gr_habsave=function(d){const n0=grSt().habits.length,a=S.plHabArea;const r=_s.apply(this,arguments);if(a){const G=grSt();if(G.habits.length>n0){G.habits[G.habits.length-1].area=a;grSave()}S.plHabArea=null}return r}}
/* ——— دمجها في النمو الشخصي ——— */
GR_SECS.unshift(['plan','📘','الخطة الشخصية',()=>{const p=plPct().p;return p?'اكتملت '+p+'%':'الرؤية والقيم ومجالات حياتك وأهدافك'}]);
{const _vg=vGrow;vGrow=function(){if(S.grSec==='plan')return `<div class="sthd"><button class="ib" data-act="gr_sec" data-p="">${ic('chev')}</button><h2>📘 الخطة الشخصية</h2></div>${grPlan()}`;
 let h=_vg();if(S.grSec==='vis'||S.grSec==='goals'){h=h.replace('<button class="ib" data-act="gr_sec" data-p="">','<button class="ib" data-act="gr_sec" data-p="plan">')}
 if(S.grSec==='vis'){h=h.replace('<b>🌅 رؤيتي</b>','<b>🌅 رؤيتي '+plI('vision')+'</b>').replace('<b>📜 رسالتي</b>','<b>📜 رسالتي '+plI('mission')+'</b>').replace('<b>💎 قيمي الجوهرية</b>','<b>💎 قيمي الجوهرية '+plI('values')+'</b>').replace('<b>👥 أدواري</b>','<b>👥 أدواري '+plI('roles')+'</b>')}
 if(S.grSec==='goals'){h=h.replace('<b>🧑‍🏫 استوديو الأهداف</b>','<b>🧑‍🏫 استوديو الأهداف '+plI('goal')+'</b>')}return h}}
{const _t=grTiles;grTiles=function(now){let h=_t(now);const pc=plPct().p;
 h=h.replace(/<button class="grtile" data-act="gr_sec" data-p="vis">[\s\S]*?<\/i><\/i><\/button>/,'').replace(/<button class="grtile" data-act="gr_sec" data-p="goals">[\s\S]*?<\/i><\/i><\/button>/,'');
 return h.replace('<div class="grtiles">',`<div class="grtiles"><button class="grtile" data-act="gr_sec" data-p="plan"><span class="grti">📘</span><small>الخطة الشخصية</small><b>${pc}%</b><em>${plPct().miss.length?'بقي '+plPct().miss.length+' مجالات':'مكتملة'}</em><i class="grtb"><i style="width:${pc}%"></i></i></button>`)}}
{const _d=grDash;grDash=function(){return _d().replace(/data-act="gr_sec" data-p="vis"/g,'data-act="gr_sec" data-p="plan"').replace('<b>اكتب رؤيتك ورسالتك وقيمك، فعليها تُبنى أهدافك وعاداتك</b>','<b>ابدأ خطتك الشخصية: رؤيتك وقيمك، ثم مجالات حياتك، فعليها تُبنى أهدافك وعاداتك</b>')}}
/* ——— v2.51: تنبيهات الاتساق (طلب يحيى): ما يعارض الخطة أو لا يخدمها ———
   قواعد محلية فورية، وفحص بالكوتش يقرأ المعنى (هدف يعارض قيمة أو هدفاً آخر، أو يأخذ من مجال تريد رفعه). يجري تلقائياً عند فتح الخطة إن تغيّر شيء (مرة كل ست ساعات على الأكثر)، وبزر «افحص الآن». */
function plHash(){const G=plG(),V=G.vis||{};const j=JSON.stringify([V.vision,V.mission,(V.values||[]).map(x=>x.v),V.roles,G.plan.areas,G.goals.filter(g=>g.st!=='done'&&g.st!=='drop').map(g=>[g.t,g.area,g.due,g.vals]),G.habits.filter(h=>!h.arch).map(h=>[h.t,h.area,h.created])]);let x=5381;for(let i=0;i<j.length;i++)x=((x<<5)+x+j.charCodeAt(i))|0;return String(x)}
function plLocal(){const G=plG(),P=G.plan,out=[],s=typeof cmSeason==='function'?cmSeason():null,A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop');
 if(s&&s.goals.length>3)out.push({k:'l:over',lvl:'overload',t:'في الموسم '+s.goals.length+' أهداف',why:'الموسم يحتمل ثلاثة أهداف على الأكثر؛ الأهداف الكثيرة تتنافس على أسبوعك فيتعثر أكثرها.',fix:'أجّل ما زاد على ثلاثة إلى الموسم القادم.',go:'goals'});
 A1.forEach(g=>{const a=g.area||'🌱 ذاتي',x=P.areas[a]||{};if(plSkip(a))return;if(!x.y1&&!x.y3)out.push({k:'l:nogoal:'+g.id,lvl:'gap',a,t:'«'+g.t+'» لا تقابله غاية في مجاله',why:'المجال '+plAreaN(a)+' لم تُكتب صورته ولا غايته، فلا يُعرف أي غاية يخدم هذا الهدف.',fix:'اكتب غاية المجال، أو انقل الهدف إلى المجال الذي يخدمه.',area:a})});
 plActive().forEach(a=>{const x=P.areas[a]||{};if(x.y1&&!plGoals(a).filter(g=>g.st!=='done').length&&!plHabs(a).length)out.push({k:'l:empty:'+a,lvl:'gap',a,t:'غاية '+plAreaN(a)+' بلا هدف ولا عادة',why:'الغاية التي لا يحملها هدف في موسم ولا عادة في يوم تبقى أمنية.',fix:'أضف هدفاً من الغاية، أو اربط بها عادة صغيرة.',area:a})});
 plValMap().filter(m=>!m.gs.length&&!m.hs.length).forEach(m=>out.push({k:'l:val:'+m.v,lvl:'gap',t:'قيمة «'+m.v+'» لا يخدمها هدف ولا عادة',why:'اخترتها من قيمك الجوهرية، لكن لا شيء في أهدافك ولا عاداتك يعمل لها الآن.',fix:'اربط بها هدفاً من استوديو الأهداف، أو راجع هل ما تزال من قيمك.',go:'goals'}));
 const nh=plNewHabs('');if(nh.length>=2)out.push({k:'l:habs:'+nh.map(h=>h.id).join(','),lvl:'overload',t:(nh.length===2?'عادتان جديدتان':nh.length+' عادات جديدة')+' بدأت في شهر واحد',why:'العادات الجديدة تتنافس على انتباهك في أسابيعها الأولى، فيسقط أكثرها: '+nh.map(h=>'«'+h.t+'»').join('، ')+'.',fix:'ثبّت واحدة أولاً، وأجّل الباقي حتى تصير شبه تلقائية.',go:'hab'});
 return out}
async function plCheck(force){const G=plG(),P=G.plan,h=plHash();if(S.plChkBusy)return;if(!force&&P.chk&&(P.chk.h===h||Date.now()-(P.chk.at||0)<6*3600e3))return;if(!S.aiOn){if(force)toast('الذكاء غير متاح الآن');return}
 const A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop');if(!A1.length&&!G.habits.filter(x=>!x.arch).length&&!Object.keys(P.areas).length){if(force)toast('أضف غايات أو أهدافاً أولاً');return}
 S.plChkBusy=1;if(S.grSec==='plan')render();
 try{const pv=G.cfg.cprv||{},V=G.vis||{};const ctx=Object.assign(plCtx(),{valuesB:pv.vis?(V.values||[]).map(x=>({v:x.v,b:x.b||''})):[],goalsAll:pv.goals?A1.slice(0,20).map(g=>({id:g.id,t:g.t,a:g.area||'🌱 ذاتي',due:g.due||'',why:g.why||''})):[],habitsAll:pv.habits?G.habits.filter(x=>!x.arch).slice(0,20).map(x=>({id:x.id,t:x.t,a:x.area||''})):[]});
  const j=await aiJ('planchk',ctx);P.chk={at:Date.now(),h,items:(j.items||[]).slice(0,8).map((x,i)=>Object.assign({k:'a:'+i+':'+String(x.t||'').slice(0,30)},x)),dis:(P.chk&&P.chk.dis)||{}};grSave();
  const n=P.chk.items.filter(x=>x.lvl==='conflict').length;if(n)toast('⚠️ الكوتش وجد '+(n===1?'تعارضاً واحداً':n===2?'تعارضين':n+' تعارضات')+' في خطتك')}catch(e){if(force)toast('تعذّر الفحص: '+(e.message||e))}
 S.plChkBusy=0;if(S.grSec==='plan'||S.tab==='grow')render()}
function plIssues(){const G=plG(),P=G.plan,dis=(P.chk&&P.chk.dis)||{};return plLocal().concat((P.chk&&P.chk.items)||[]).filter(x=>!dis[x.k])}
const PL_LV={conflict:['⚠️','تعارض'],gap:['🧩','لا يخدم الخطة'],overload:['⚖️','حِمل زائد'],drift:['🧭','بعيد عن الرؤية']};
function plIssuesCard(){const L=plIssues(),P=plG().plan;if(!L.length&&!S.plChkBusy)return `<div class="card plchk ok"><div class="grct"><b>🔍 اتساق الخطة</b><button class="grlnk" data-act="pl_chk">افحص الآن</button></div><small class="muted">${P.chk?'لا تعارض ظاهر بين أهدافك وعاداتك وخطتك · آخر فحص '+esc(relT(P.chk.at)):'يفحص الكوتش هل في أهدافك وعاداتك ما يعارض خطتك أو لا يخدمها.'}</small></div>`;
 L.sort((a,b)=>({conflict:0,drift:1,overload:2,gap:3}[a.lvl]||4)-({conflict:0,drift:1,overload:2,gap:3}[b.lvl]||4));
 return `<div class="card plchk"><div class="grct"><b>🔍 تنبيهات الاتساق ${L.length?'<i class="lpnew">'+L.length+'</i>':''}</b><button class="grlnk" data-act="pl_chk" ${S.plChkBusy?'disabled':''}>${S.plChkBusy?'يفحص…':'افحص الآن'}</button></div>
  ${L.map(x=>{const lv=PL_LV[x.lvl]||PL_LV.gap;return `<div class="plis ${x.lvl}"><b>${lv[0]} ${esc(x.t||'')}</b><small class="muted">${esc(lv[1])}${x.a?' · '+esc(plAreaN(x.a)):''}</small>${x.why?`<p>${esc(x.why)}</p>`:''}${x.fix?`<p class="plfix">💡 ${esc(x.fix)}</p>`:''}<div class="row" style="gap:6px">${x.a&&GR_AREAS.includes(x.a)?`<button class="btn g sm" data-act="pl_area" data-a="${esc(x.a)}">افتح المجال</button>`:x.go?`<button class="btn g sm" data-act="gr_sec" data-p="${x.go}">${x.go==="hab"?"افتح العادات":"افتح الأهداف"}</button>`:''}<button class="btn g sm" data-act="pl_chkno" data-k="${esc(x.k)}">تجاهله</button></div></div>`}).join('')}</div>`}
Object.assign(A,{
 pl_chk:()=>plCheck(true),
 pl_chkno:d=>{const P=plG().plan;P.chk=P.chk||{at:0,items:[]};P.chk.dis=P.chk.dis||{};P.chk.dis[d.k]=1;grSave();render()}});
{const _g=grPlan;grPlan=function(){const h=_g(),i=h.indexOf('<div class="pltitle">');setTimeout(()=>plCheck(false),1200);return i<0?h+plIssuesCard():h.slice(0,i)+plIssuesCard()+h.slice(i)}}
/* تنبيه في لوحة النمو إن وُجد تعارض */
{const _d=grDash;grDash=function(){const h=_d(),P=plG().plan,c=((P.chk&&P.chk.items)||[]).filter(x=>x.lvl==='conflict'&&!(P.chk.dis||{})[x.k]).length;if(!c)return h;const m='<div class="sec">🌱 النمو الشخصي</div>',i=h.indexOf(m);if(i<0)return h;
 return h.slice(0,i+m.length)+`<button class="card grcta plwarn" data-act="gr_sec" data-p="plan"><b>⚠️ ${c===1?'تعارض واحد':c===2?'تعارضان':c+' تعارضات'} بين أهدافك وخطتك</b><small>افتح «الخطة الشخصية» لترى ما يعارضها واقتراح الكوتش.</small></button>`+h.slice(i+m.length)}}

/* ——— 2.51: ما أخذناه من المنافسين ——— */
/* أ) ميزان القيم (من Lifetick): كم هدفاً وعادة يخدم كل قيمة */
function plValMap(){const G=plG(),V=(G.vis||{}).values||[],A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop'),H=G.habits.filter(h=>!h.arch);
 return V.map(x=>{const gs=A1.filter(g=>(g.vals||[]).includes(x.v)),ids=gs.map(g=>g.id);return {v:x.v,gs,hs:H.filter(h=>(h.vals||[]).includes(x.v)||(h.goal&&ids.includes(h.goal)))}})}
function plValCard(){const M=plValMap();if(!M.length)return '';const mx=Math.max(1,...M.map(m=>m.gs.length+m.hs.length)),noV=plG().goals.filter(g=>g.st!=='done'&&g.st!=='drop'&&!(g.vals||[]).length).length;
 return `<div class="card plbal"><div class="grct"><b>⚖️ ميزان القيم ${plI('vbal')}</b><small class="muted">أين يذهب جهدك</small></div>${M.map(m=>{const n=m.gs.length+m.hs.length;return `<button class="plbr ${n?'':'z'}" data-act="pl_val" data-v="${esc(m.v)}"><span class="plbn">${esc(m.v)}</span><i class="plbb"><i style="width:${Math.round(n*100/mx)}%"></i></i><small>${n?[m.gs.length?'🎯 '+m.gs.length:'',m.hs.length?'🔁 '+m.hs.length:''].filter(Boolean).join(' '):'لا شيء يخدمها'}</small></button>`}).join('')}${noV?`<small class="muted">${noV===1?'هدف واحد لم يُربط':noV===2?'هدفان لم يُربطا':noV+' أهداف لم تُربط'} بقيمة بعد.</small>`:''}</div>`}
function sheetPlVal(v){const m=plValMap().find(x=>x.v===v);if(!m)return;
 openSheet(`<div class="hd"><h2>💎 ${esc(v)}</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">ما يخدم هذه القيمة الآن من أهداف وعادات.</small>
 <div class="card"><b>🧭 الأهداف</b>${m.gs.length?m.gs.map(grGoalMini).join(''):'<small class="muted">لا هدف مربوط بها. اربطه من استوديو الأهداف في خانة «أي قيمك يخدم؟».</small>'}</div>
 <div class="card"><b>🔁 العادات</b>${m.hs.map(h=>`<div class="grrow"><span class="grt"><b>${esc(h.t)}</b><small>${grStreak(h)?'🔥 '+grStreak(h)+' يوماً':'لم تبدأ سلسلتها'}</small></span></div>`).join('')||'<small class="muted">لا عادة تخدمها بعد. تُحسب العادة لقيمة حين ترتبط بهدف يخدمها.</small>'}</div>
 <button class="btn g w" data-act="gr_sec" data-p="goals">استوديو الأهداف ›</button>`)}
/* ب) مسار المجال عبر الزمن (من Remente) */
function plHist(a){return (gsG().wheel||[]).filter(w=>w&&w.v&&w.v[a]!=null).map(w=>({d:w.d,s:+w.v[a]})).reverse()}
function plTrend(a){const H=plHist(a);return H.length<2?null:H[H.length-1].s-H[H.length-2].s}
function plTrendHTML(a){const t=plTrend(a);if(t==null||t===0)return t===0?'<i class="pltr eq" title="كما كان في التقييم السابق">＝</i>':'';return `<i class="pltr ${t>0?'up':'dn'}" title="عن التقييم السابق">${t>0?'▲':'▼'} ${Math.abs(t)}</i>`}
function plSpark(a){const H=plHist(a).slice(-8);if(H.length<2)return '<small class="muted plsparkn">📈 يظهر مسار هذا المجال بعد تقييمين لعجلة الحياة.</small>';
 const W=280,Hh=64,n=H.length,X=i=>Math.round(14+i*(W-28)/(n-1)),Y=v=>Math.round(Hh-10-v*(Hh-20)/10),pts=H.map((p,i)=>X(i)+','+Y(p.s)).join(' '),t=H[n-1].s-H[0].s;
 return `<div class="plspark"><div class="grct"><b>📈 مسار المجال</b><small class="muted">${n} تقييمات · ${t>0?'تحسّن '+t:t<0?'تراجع '+(-t):'ثابت'}</small></div><svg dir="ltr" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="تقييمات المجال من ${esc(H[0].d||'')} إلى ${esc(H[n-1].d||'')}"><line x1="10" x2="${W-10}" y1="${Y(5)}" y2="${Y(5)}" class="plsg"/><polyline points="${pts}" class="plsl"/>${H.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.s)}" r="3.5" class="plsc2"><title>${esc(p.d||'')}: ${p.s}</title></circle><text x="${X(i)}" y="${Y(p.s)-7}" text-anchor="middle" class="plst">${p.s}</text>`).join('')}</svg><div class="plsx" dir="ltr"><small>${esc(H[0].d||'')}</small><small>${esc(H[n-1].d||'')}</small></div></div>`}
/* ج) خطوة اليوم من الخطة (من Remente) */
function plAim(a){const x=plG().plan.areas[a||'🌱 ذاتي']||{};return x.y1||x.y3||''}
function plNext(a){const L=plGoals(a).filter(g=>g.st!=='done').sort((x,y)=>(x.due||'9999').localeCompare(y.due||'9999'));for(const g of L){const i=(g.steps||[]).findIndex(z=>!z.done);if(i>=0)return {g,i,t:g.steps[i].t}}return null}
function plNextHTML(a){const n=plNext(a);return n?`<small class="plnext">▶ التالي: ${esc(n.t)}</small>`:''}
function plNextBox(a){const n=plNext(a);if(!n)return plGoals(a).filter(g=>g.st!=='done').length?'<small class="muted">لا خطوة مكتوبة في أهداف هذا المجال. أضف خطوة صغيرة من الهدف نفسه.</small>':'';
 return `<div class="plnextb"><span><small class="muted">▶ الخطوة التالية · ${esc(n.g.t)}</small><b>${esc(n.t)}</b><small class="muted">تظهر في «أهم ثلاثة اليوم» قبل غيرها لأنها من خطتك.</small></span><button class="btn s sm" data-act="pl_step" data-id="${n.g.id}" data-i="${n.i}" data-a="${esc(a)}">✓ أنجزتها</button></div>`}
/* د) عادة واحدة في كل مرة (من Fabulous) */
function plNewHabs(ex){const now=Date.now();return grSt().habits.filter(h=>!h.arch&&h.id!==ex&&h.created&&now-new Date(h.created).getTime()<30*DAY)}
{const _sh=sheetHabit;sheetHabit=function(id){_sh(id);if(id)return;const N=plNewHabs('');if(!N.length)return;const h=N[0],d=Math.max(0,Math.floor((Date.now()-new Date(h.created).getTime())/DAY)),hd=document.querySelector('#sheet .hd');if(!hd)return;
 hd.insertAdjacentHTML('afterend',`<div class="card plone"><b>🌱 عادة واحدة في كل مرة ${plI('one')}</b><small>${N.length===1?`بدأت «${esc(h.t)}» ${d===0?'اليوم':d===1?'أمس':d===2?'قبل يومين':'قبل '+d+(d<=10?' أيام':' يوماً')}`:'بدأت '+N.length+' عادات في الشهر الأخير'}. العادات الجديدة تتنافس على انتباهك في أسابيعها الأولى؛ الأفضل أن تثبت ${N.length===1?'هذه':'إحداها'} أولاً. ويمكنك المتابعة إن كانت هذه صغيرة جداً.</small></div>`)}}
{const _hs=A.gr_habsave;A.gr_habsave=function(d){const isNew=!(d&&d.id),n0=grSt().habits.length;const r=_hs.apply(this,arguments);if(isNew&&grSt().habits.length>n0&&plNewHabs(grSt().habits[grSt().habits.length-1].id).length)setTimeout(()=>toast('🌱 لديك عادة جديدة أخرى لم تثبت بعد؛ تابع الاثنتين بلطف أو أجّل إحداهما'),400);return r}}
Object.assign(A,{
 pl_val:d=>sheetPlVal(d.v),
 pl_step:d=>{const g=grSt().goals.find(x=>x.id===d.id),s=g&&(g.steps||[])[+d.i];if(!s)return;s.done=true;s.at=new Date().toISOString();grSave();toast(grCheer());if(d.a)sheetPlArea(d.a);render()}});

/* ——— 2.52: المرونة (طلب يحيى): مجالات «ليس الآن»، والتنبيه بأن الخطة ناقصة دون مطالبة بالكمال ——— */
function plFlexNote(pc){const w=plWalk(),miss=pc.miss.length,sk=pc.sk,AC=GR_AREAS.length-sk;
 const st=miss||sk?`<small class="muted">${miss?'الخطة غير مكتملة: '+(miss===1?'مجال واحد':miss===2?'مجالان':miss+' مجالات')+' بلا صورة أو غاية':'اكتملت مجالاتك المختارة'}${sk?' · '+(sk===1?'مجال واحد مؤجل':sk===2?'مجالان مؤجلان':sk+' مجالات مؤجلة')+' باختيارك':''}. لا بأس؛ العبرة بالسير والاستمرار لا بالكمال ${plI('flex')}</small>`:`<small class="muted">اكتملت المجالات الثمانية ${plI('flex')}</small>`;
 return st+`<div class="plwalk"><span>🚶 سيرك في آخر 7 أيام</span><b>${w.st} ${w.st===1?'خطوة':w.st===2?'خطوتان':w.st>=3&&w.st<=10?'خطوات':'خطوة'} · ${w.hb} ${w.hb===1?'تكرار عادة':'تكرارات عادات'}</b>${!w.st&&!w.hb?'<small class="muted">ابدأ بخطوة صغيرة واحدة من أي مجال؛ هذا ما يحرّك الخطة.</small>':''}</div>`}
Object.assign(A,{pl_skip:d=>{const P=plG().plan;P.skip=P.skip||{};if(P.skip[d.a])delete P.skip[d.a];else P.skip[d.a]=1;P.upd=Date.now();grSave();toast(P.skip[d.a]?'⏸ أُجّل المجال '+plAreaN(d.a)+'؛ يبقى كما هو ولا تنبيه عليه':'↩ عاد المجال '+plAreaN(d.a)+' إلى خطتك');sheetPlArea(d.a);render()}});
/* في اللوحة المبسّطة لا تظهر البطاقات، فهذا باب ثابت إلى الخطة */
{const _d=grDash;grDash=function(){const h=_d();if(!grSimple())return h;const m='<div class="sec">🌱 النمو الشخصي</div>',i=h.indexOf(m);if(i<0)return h;const pc=plPct();
 return h.slice(0,i+m.length)+`<button class="card grcta plent" data-act="gr_sec" data-p="plan"><b>📘 الخطة الشخصية · ${pc.p}%</b><small>رؤيتك وقيمك ومجالات حياتك وأهدافها. اكتب ما يهمك الآن، واترك الباقي.</small></button>`+h.slice(i+m.length)}}
/* v2.82: «الخطة الشخصية» في القائمة الجانبية بعد «لوحة اليوم» (اقتراح يحيى)، لأنها الوثيقة التي تجمع الرؤية والقيم والمجالات والأهداف والعادات */
{const g=MENU.find(x=>x[0]==='النمو الشخصي');if(g&&!g[1].some(x=>x[1]==='plan'))g[1].splice(1,0,['gr','plan','📘','الخطة الشخصية'])}
