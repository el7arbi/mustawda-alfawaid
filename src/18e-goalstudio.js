/* استوديو الأهداف والكوتش الذكي (v2.47) — مبني على نموذج GROW لويتمور (الهدف ← الواقع ← الخيارات ← الالتزام)،
   ومعه WOOP لأوتنغن، وأسئلة بانغاي ستانير، والحلول المركّزة لغرانت، والأسئلة الفاعلة لغولدسميث، وتأصيل خفيف.
   البيانات في PREFS.grow: goals (حقول GROW مضافة)، وwheel (عجلة الحياة)، وbps (أفضل نسخة مني)، وcoach (الجلسة الجارية). */
const GROW_PH=[['G','الهدف','ما الذي تريده؟'],['R','الواقع','أين أنت الآن؟'],['O','الخيارات','ما الطرق والعوائق؟'],['W','الالتزام','ما الذي ستفعله، ومتى؟']];
const GS_PR=[
 ['clear','🎯','واضح وصعب، ومعقول','الهدف المحدد الصعب يرفع الجهد والأداء أكثر من «سأبذل جهدي». والصعوبة المعقولة تحدٍّ تصدّق أنك تقدر عليه، فإن شككت فصغّره.','بدل «أتقدّم في الرسالة»: «أنهي مسودة المبحث الأول من الباب الثاني قبل 31 يناير».','نظرية وضع الأهداف (Locke & Latham, 2002؛ 2019). وفي تحليل 141 بحثاً كان لوضع الهدف أثر صغير ثابت (d = 0.34)، أكبر حين يكون الهدف صعباً أو معلناً (Epton et al., 2017).'],
 ['why','🧭','لماذا؟ قيمتك ونيتك','الهدف المنسجم مع قيمك واهتمامك يُبذل فيه جهد أدوم ويُبلغ أكثر، ويزيد الرضا بعد بلوغه. أما ما تسوقه توقعات الآخرين أو الشعور بالذنب فيتعثر أسرع.','«أنهي الباب لأنه علم ينفع الأسر وأحتسبه» أقوى من «لأن المشرف ينتظره».','نموذج الانسجام الذاتي (Sheldon & Elliot, 1999)، وارتبط الانسجام بجهد وبلوغ أكبر في تحليل 77 دراسة (Sezer et al., 2025). و«إنما الأعمال بالنيات» (البخاري 1، ومسلم 1907).'],
 ['learn','📚','هدف تعلّم أم أداء؟','في المهام الجديدة أو المعقدة يكون هدف التعلّم (إتقان طريقة) أنفع من هدف الأداء (رقم ونتيجة). فإذا أتقنت الطريقة جاء الأداء.','بدل «أكتب 50 صفحة»: «أتقن منهج التحليل المقارن في ثلاثة مباحث».','Locke & Latham (2019)؛ وLatham et al. (2007) عن أهداف التعلّم في المهام المعقدة.'],
 ['woop','🌗','الأمنية ثم العائق (WOOP)','تخيّل أفضل نتيجة، ثم واجه العائق الذي في داخلك: شعور أو عادة أو فكرة. هذا التباين يحوّل الأمنية إلى طاقة عمل أكثر من التفكير الإيجابي وحده.','«أفضل نتيجة: أناقش الرسالة مطمئناً. العائق: أؤجل حين لا أعرف من أين أبدأ».','Oettingen وGollwitzer؛ وفي تحليل 21 دراسة: g = 0.34، وكان أكبر في الدراسات التي تفاعل فيها المشاركون مع باحث (Wang et al., 2021)، ولم يُختبر بعدُ مع كوتش آلي. و«احرص على ما ينفعك، واستعن بالله، ولا تعجز» (مسلم 2664).'],
 ['ifthen','🔀','خطة «إذا… فسأفعل»','اربط الفعل بموقف محدد: وقت ومكان، أو بعد عمل معتاد، أو عند ظهور العائق نفسه. والصيغة الشرطية مع تكرارها في الذهن تقوّي أثرها.','«إذا جلستُ إلى المكتب بعد الفجر، فسأفتح ملف الفصل وأكتب 20 دقيقة».','Gollwitzer & Sheeran (2006): d = 0.65 في 94 اختباراً؛ وSheeran et al. (2024): 642 اختباراً.'],
 ['track','📈','تابِع ودوّن','متابعة التقدّم وتسجيله من أقوى ما يرفع فرص البلوغ، ويزيد الأثر إذا دوّنته أو أطلعت عليه غيرك. واسأل نفسك: «هل بذلتُ أفضل ما عندي؟» لا «هل نجحت؟».','كل أسبوع: كم تقدّمت؟ ما الذي عطّلني؟ ما خطوتي التالية؟','Harkin et al. (2016): 138 دراسة، d = 0.40؛ والأسئلة الفاعلة عند غولدسميث (Triggers, 2015).'],
 ['keep','🌱','القليل الدائم','الخطوة الصغيرة المستمرة أبقى من الاندفاعة المنقطعة. ابدأ بخطوة تُنجز في دقائق، ثم ارفع.','«20 دقيقة كتابة كل يوم» تفوق «يوماً كاملاً كل شهر».','«أحبّ الأعمال إلى الله أدومها وإن قلّ» (البخاري 6464، ومسلم 783).']];
const GS_KIND={learn:['📚','هدف تعلّم','تتقن طريقة أو مهارة (أنفع في الجديد والمعقد)'],perf:['🏁','هدف أداء','نتيجة أو رقم محدد'],habit:['🔁','هدف سلوك دائم','فعل يتكرر حتى يثبت']};
const GW_ST=[['G','الهدف'],['G','لماذا؟'],['G','أفضل نتيجة'],['R','الواقع'],['O','الخيارات والعوائق'],['W','الخطة'],['W','الالتزام']];
const GS_WHY=[['a1','a','لأنه يعبّر عن قيمي وما أؤمن به'],['a2','a','لأنه يهمني ويثير اهتمامي'],['c1','c','لأن غيري يتوقعه مني'],['c2','c','حتى لا أشعر بالذنب أو التقصير']];
const GS_TS={why:'وأصلِح النية: «إنما الأعمال بالنيات» (البخاري 1، ومسلم 1907).',obs:'«احرص على ما ينفعك، واستعن بالله، ولا تعجز» (مسلم 2664).',plan:'«أحبّ الأعمال إلى الله أدومها وإن قلّ» (البخاري 6464، ومسلم 783).',big:'للقرارات الكبيرة: صلاة الاستخارة (البخاري 1162 بترقيم فتح الباري)، والاستشارة: {وشاورهم في الأمر} [آل عمران: 159].'};
function gsG(){const G=grSt();G.wheel=G.wheel||[];G.bps=G.bps||[];return G}
/* ——— مقياس جودة الهدف ——— */
function grGQ(g){const C=[['هدف واضح بموعد',!!(g.t&&g.t.length>=6&&g.due)],['لماذا؟ منسجم مع قيمك',!!g.why&&!(g.conc&&g.conc.c>g.conc.a)],['أفضل نتيجة متخيّلة',!!g.out],['العائق الداخلي محدد',!!g.obs],['خطة «إذا… فسأفعل»',(g.plans||[]).some(p=>p.i&&p.t)],['خطوة أولى وخطوات',(g.steps||[]).length>0],['طريقة القياس والمتابعة',!!g.measure]];
 return {k:C.filter(c=>c[1]).length,n:C.length,miss:C.filter(c=>!c[1]).map(c=>c[0]),C}}
function gsChkDue(g){if(g.st&&g.st!=='act')return false;const c=(g.chk||[])[0],base=c?new Date(c.d+'T12:00').getTime():new Date(g.created||Date.now()).getTime();return Date.now()-base>6.5*DAY}
{const _m=grGoalMini;grGoalMini=function(g){const h=_m(g),q=grGQ(g),due=gsChkDue(g);const i=h.lastIndexOf('</button>');return h.slice(0,i)+`${due?'<span class="gsqrow"><small class="gsdue">📈 حان موعد المتابعة</small></span>':''}`+h.slice(i)}}
/* ——— صفحة الأهداف: استوديو الأهداف ——— */
function gsGrowPills(cur){return `<div class="gsgrow">${GROW_PH.map(p=>`<span class="${cur===p[0]?'on':''}"><b>${p[0]}</b><small>${p[1]}</small></span>`).join('')}</div>`}
grGoals=function(){const G=gsG(),A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop'),D=G.goals.filter(g=>g.st==='done'),Dr=G.goals.filter(g=>g.st==='drop');
 const ar={};A1.forEach(g=>{ar[g.area||'🌱 ذاتي']=(ar[g.area||'🌱 ذاتي']||0)+1});const dueN=A1.filter(gsChkDue).length,W=G.wheel[0];
 return `<div class="card gshero"><b>🧑‍🏫 استوديو الأهداف</b><small class="muted">كل هدف يُبنى على نموذج GROW: الهدف، فالواقع، فالخيارات، فالالتزام.</small>${gsGrowPills('')}
  <div class="row gsgo"><button class="btn" data-act="gw_new">🧭 أبنيه بنفسي</button><button class="btn s" data-act="gc_start" data-k="build">🤖 مع الكوتش</button></div>
  <button type="button" class="lnk gsq2" data-act="gr_goalq">النموذج السريع (كل الحقول في شاشة واحدة)</button></div>
 <div class="gstools">
  <button class="card gst" data-act="gc_start" data-k="review"><span>📈</span><b>جلسة متابعة</b><small>${dueN?dueN+' هدف حان موعد متابعته':'مع الكوتش، كل أسبوع'}</small></button>
  <button class="card gst" data-act="gc_stuckpick"><span>🧱</span><b>أنا عالق</b><small>هدف متعثر؟ نجد السبب ونعيد الخطة</small></button>
  <button class="card gst" data-act="gs_wheel"><span>☸️</span><b>عجلة الحياة</b><small>${W?'آخر تقييم: '+ymdAr(new Date(W.d+'T12:00')):'قيّم ثمانية مجالات لتختار أين تبدأ'}</small></button>
  <button class="card gst" data-act="gs_bps"><span>🌅</span><b>أفضل نسخة مني</b><small>تمرين كتابة يكشف ما تريده حقاً</small></button></div>
 <details class="card gspr"><summary><b>📚 سبعة مبادئ تعمل</b><small class="muted"> · من أبحاث وضع الأهداف والتدريب</small></summary><div class="gsprl">${GS_PR.map(p=>`<button type="button" class="gsprc" data-act="gs_pr" data-k="${p[0]}"><span>${p[1]}</span><b>${esc(p[2])}</b></button>`).join('')}</div></details>
 ${Object.keys(ar).length?`<div class="grareas">${GR_AREAS.map(a=>`<span class="${ar[a]?'on':''}">${esc(a.replace(/^\S+\s/,''))}${ar[a]?' · '+ar[a]:''}</span>`).join('')}</div><small class="muted">توزّع أهدافك القائمة على مجالات حياتك.</small>`:''}
 ${A1.map(grGoalMini).join('')||'<div class="emp">لا أهداف قائمة بعد. ابدأ بنفسك، أو مع الكوتش.</div>'}
 ${D.length?`<details class="chg"><summary><span class="cht"><b>✓ أهداف بلغتها (${D.length})</b></span></summary>${D.map(grGoalMini).join('')}</details>`:''}
 ${Dr.length?`<details class="chg"><summary><span class="cht"><b>أهداف تركتها (${Dr.length})</b></span></summary>${Dr.map(grGoalMini).join('')}</details>`:''}`};
function sheetGsPr(k){const p=GS_PR.find(x=>x[0]===k);if(!p)return;const i=GS_PR.indexOf(p);
 openSheet(`<div class="hd"><h2>${p[1]} ${esc(p[2])}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><p class="gsp">${esc(p[3])}</p><div class="gsex"><b>مثال</b><p>${esc(p[4])}</p></div><small class="muted gsev">📖 ${esc(p[5])}</small></div>
 <div class="row" style="gap:8px">${i>0?`<button class="btn g" style="flex:1" data-act="gs_pr" data-k="${GS_PR[i-1][0]}">‹ السابق</button>`:''}${i<GS_PR.length-1?`<button class="btn g" style="flex:1" data-act="gs_pr" data-k="${GS_PR[i+1][0]}">التالي ›</button>`:`<button class="btn" style="flex:1" data-act="gw_new">🧭 ابنِ هدفك الآن</button>`}</div>`)}
/* ——— المعالج: أبنيه بنفسي (سبع خطوات على GROW) ——— */
function gwFrom(g){g=g||{};return {_id:g.id||'',_s:0,t:g.t||'',area:g.area||'🌱 ذاتي',kind:g.kind||'',due:g.due||'',why:g.why||'',niyya:g.niyya||'',conc:Object.assign({},g.conc||{}),cw:Object.assign({},g.cw||{}),out:g.out||'',now:g.now||'',nowScore:g.nowScore==null?'':g.nowScore,res:g.res||'',opts:g.opts||'',obs:g.obs||'',ext:g.ext||'',plans:(g.plans&&g.plans.length?g.plans:[]).map(p=>({i:p.i||'',t:p.t||''})),first:g.first||'',stepsTx:(g.steps||[]).filter(x=>!x.done).map(x=>x.t).filter(t=>t!==g.first).join('\n'),measure:g.measure||'',conf:g.conf==null?'':g.conf,partner:g.partner||'',big:!!g.big,vals:(g.vals||[]).slice()}}
function gwRead(){const D=S.gw;if(!D)return;const v=id=>{const e=$('#'+id);return e?e.value:null};const set=(k,id,f)=>{const x=v(id);if(x!==null)D[k]=f?f(x):x.trim()};
 set('t','gw_t');set('due','gw_due');set('why','gw_why');set('niyya','gw_niy');set('out','gw_out');set('now','gw_now');set('res','gw_res');set('opts','gw_opts');set('obs','gw_obs');set('ext','gw_ext');set('first','gw_first');set('stepsTx','gw_steps',x=>x);set('measure','gw_meas');set('partner','gw_part');
 if($('#gw_ns'))D.nowScore=+$('#gw_ns').value;if($('#gw_cf'))D.conf=+$('#gw_cf').value;if($('#gw_big'))D.big=$('#gw_big').checked;
 GS_WHY.forEach(w=>{const e=$('#gw_w_'+w[0]);if(e)D.cw[w[0]]=e.checked});D.conc={a:GS_WHY.filter(w=>w[1]==='a'&&D.cw[w[0]]).length,c:GS_WHY.filter(w=>w[1]==='c'&&D.cw[w[0]]).length};
 if($('#gw_i0')){D.plans=[0,1].map(i=>({i:(v('gw_i'+i)||'').trim(),t:(v('gw_th'+i)||'').trim()})).filter(p=>p.i||p.t)}}
function gwTip(k){const p=GS_PR.find(x=>x[0]===k);return p?`<button type="button" class="gstip" data-act="gs_pr" data-k="${k}">${p[1]} ${esc(p[2])} ›</button>`:''}
function sheetGW(){const D=S.gw;if(!D)return;const s=D._s,st=GW_ST[s],P=D.plans.concat([{i:'',t:''},{i:'',t:''}]).slice(0,2);let body='';
 if(s===0)body=`<label class="l">في أي مجال من حياتك؟</label><div class="grchips">${GR_AREAS.map(a=>`<button class="grchip ${D.area===a?'on':''}" data-act="gw_area" data-v="${esc(a)}">${esc(a)}</button>`).join('')}</div>
  <label class="l">ما الذي تريد بلوغه؟ (اكتبه بصيغة واضحة)</label><input id="gw_t" class="f" value="${esc(D.t)}" placeholder="مثال: أنهي مسودة المبحث الأول من الباب الثاني">${gsAI('goal','t')}
  <label class="l">ما نوعه؟</label><div class="gskind">${Object.entries(GS_KIND).map(([k,x])=>`<button type="button" class="gsk ${D.kind===k?'on':''}" data-act="gw_kind" data-v="${k}"><b>${x[0]} ${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>
  <label class="l">متى؟ (الموعد يجعل الهدف هدفاً لا أمنية)</label><input id="gw_due" type="date" class="f" value="${esc(D.due)}">${gwTip('clear')}${gwTip('learn')}`;
 if(s===1)body=`<label class="l">لماذا يهمك هذا الهدف؟ ما القيمة التي يخدمها؟</label><textarea id="gw_why" class="f" placeholder="مثال: لأنه علم ينفع الأسر، ولأني أحب أن أُتمّ ما بدأت">${esc(D.why)}</textarea>${gsAI('goal','why')}${gwVals(D)}
  <label class="l">ما الذي يدفعك إليه؟ (اختر ما ينطبق بصدق)</label>${GS_WHY.map(w=>`<label class="gsck"><input type="checkbox" id="gw_w_${w[0]}" ${D.cw[w[0]]?'checked':''}> ${esc(w[2])}</label>`).join('')}
  <small class="muted gsnote">إذا غلب «غيري يتوقعه» و«حتى لا أشعر بالذنب»، فابحث فيه عن معنى يخصك، أو أعد صياغته حتى يصير هدفك أنت.</small>
  <label class="l">نيتي فيه</label><input id="gw_niy" class="f" value="${esc(D.niyya)}" placeholder="مثال: أبتغي به نفع الناس وبرّ والديّ"><small class="muted gsnote">🌿 ${esc(GS_TS.why)}</small>${gwTip('why')}`;
 if(s===2)body=`<label class="l">تخيّل أنك بلغته. ما أفضل نتيجة له؟ صفها في كلمات، ثم تأمّلها لحظة.</label><textarea id="gw_out" class="f" placeholder="مثال: أقف في المناقشة مطمئناً، وأرى أثر بحثي في عمل المحاكم">${esc(D.out)}</textarea>${gsAI('goal','out')}
  <button type="button" class="lnk" data-act="gs_bps">🌅 لا تعرف بعد؟ جرّب تمرين «أفضل نسخة مني»</button>${gwTip('woop')}`;
 if(s===3)body=`<label class="l">أين أنت الآن من هذا الهدف؟ <b id="gw_nsv">${D.nowScore===''?3:D.nowScore}</b> من 10</label><input id="gw_ns" type="range" min="0" max="10" step="1" value="${D.nowScore===''?3:D.nowScore}" class="gsr" oninput="document.getElementById('gw_nsv').textContent=this.value">
  <label class="l">ما الذي فعلته حتى الآن؟ وما الذي نجح معك من قبل في مثله؟</label><textarea id="gw_now" class="f">${esc(D.now)}</textarea>${gsAI('goal','now')}
  <label class="l">ما مواردك؟ (وقت، ومهارة، وأشخاص يعينونك)</label><input id="gw_res" class="f" value="${esc(D.res)}">`;
 if(s===4)body=`<label class="l">ما الطرق الممكنة لبلوغه؟ اكتب ثلاثاً على الأقل، ثم اسأل نفسك: «وماذا أيضاً؟»</label><textarea id="gw_opts" class="f" placeholder="طريقة في كل سطر">${esc(D.opts)}</textarea>${gsAI('goal','opts')}
  <label class="l">العائق الذي في داخلك: ما الذي يحدث عادةً قبل أن تتوقف أو تؤجل مباشرة؟</label><textarea id="gw_obs" class="f" placeholder="شعور أو عادة أو فكرة، مثال: أشعر بثقل البداية فأفتح الجوال">${esc(D.obs)}</textarea>${gsAI('goal','obs')}
  <label class="l">عائق خارجي (اختياري) وكيف تتعامل معه</label><input id="gw_ext" class="f" value="${esc(D.ext)}" placeholder="مثال: ضغط العمل آخر الشهر ← أقدّم الكتابة إلى الصباح"><small class="muted gsnote">🌿 ${esc(GS_TS.obs)}</small>${gwTip('woop')}`;
 if(s===5)body=`<label class="l">خطتك «إذا… فسأفعل» (واحدة على الأقل، ويفضّل أن تكون إحداهما للعائق نفسه)</label>
  ${P.map((p,i)=>`<div class="grif"><input class="f" id="gw_i${i}" value="${esc(p.i)}" placeholder="${i?'إذا ظهر العائق: إذا شعرتُ بـ…':'إذا… (وقت ومكان، أو بعد عمل معتاد)'}"><input class="f" id="gw_th${i}" value="${esc(p.t)}" placeholder="فسوف… (فعل تبدؤه في دقيقة)"></div>`).join('')}${gsAI('goal','plans')}
  <div class="gscue"><small class="muted">صيغ مساعدة:</small>${['بعد أن أصلي الفجر،','إذا جلستُ إلى المكتب،','إذا شعرتُ بالتسويف،','كل يوم سبت الساعة 9،'].map(c=>`<button type="button" class="chip" data-act="gw_cue" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <label class="l">أول خطوة خلال 24 ساعة</label><input id="gw_first" class="f" value="${esc(D.first)}" placeholder="مثال: أفتح ملف الفصل وأكتب العناوين الفرعية">${gsAI('goal','first')}
  <label class="l">الخطوات التالية (خطوة في كل سطر)</label><textarea id="gw_steps" class="f" style="min-height:80px">${esc(D.stepsTx)}</textarea>${gsAI('goal','steps')}<small class="muted gsnote">🌿 ${esc(GS_TS.plan)}</small>${gwTip('ifthen')}`;
 if(s===6){const q=grGQ(gwGoal(true));const lo=D.conf!==''&&D.conf<7;
  body=`<label class="l">كم تثق أنك ستنفّذ الخطة؟ <b id="gw_cfv">${D.conf===''?7:D.conf}</b> من 10</label><input id="gw_cf" type="range" min="0" max="10" step="1" value="${D.conf===''?7:D.conf}" class="gsr" oninput="document.getElementById('gw_cfv').textContent=this.value">
  <small class="muted gsnote">${lo?'⚠️ ثقتك أقل من 7: صغّر الهدف، أو أضف عوناً، حتى تصل إلى 7 على الأقل.':'إن كانت أقل من 7 فصغّر الهدف أو أضف عوناً.'}</small>
  <label class="l">كيف تقيس تقدّمك؟</label><input id="gw_meas" class="f" value="${esc(D.measure)}" placeholder="مثال: عدد المباحث المنجزة، أو الصفحات كل أسبوع">${gsAI('goal','measure')}
  <label class="l">من تُطلعه على هدفك؟ (اختياري، الهدف المعلن أقوى أثراً)</label><input id="gw_part" class="f" value="${esc(D.partner)}" placeholder="مثال: المشرف، أو صديق أثق به">
  <label class="gsck"><input type="checkbox" id="gw_big" ${D.big?'checked':''}> قرار كبير يحتاج استخارة واستشارة</label><small class="muted gsnote">🌿 ${esc(GS_TS.big)}</small>
  <div class="card gsqc"><b>جودة الهدف: ${q.k} من ${q.n}</b>${grBar(q.k*100/q.n)}${q.C.map(c=>`<small class="${c[1]?'ok':'no'}">${c[1]?'✓':'○'} ${esc(c[0])}</small>`).join('')}</div>${gsAI('goal','review')}${gwTip('track')}`}
 openSheet(`<div class="hd"><h2>🧭 ${D._id?'تعديل الهدف':'هدف جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${gsGrowPills(st[0])}<div class="gwsteps">${GW_ST.map((x,i)=>`<i class="${i<s?'d':i===s?'on':''}"></i>`).join('')}</div>
 <div class="gwhd"><small>الخطوة ${s+1} من ${GW_ST.length} · ${st[0]}</small><b>${esc(st[1])}</b></div>${body}
 <div class="row gwnav">${s?'<button class="btn g" data-act="gw_prev">‹ السابق</button>':''}${s<GW_ST.length-1?'<button class="btn" data-act="gw_next">التالي ›</button>':'<button class="btn" data-act="gw_save">✓ احفظ الهدف</button>'}</div>
 ${s<GW_ST.length-1&&D.t?'<button type="button" class="lnk gwskip" data-act="gw_save">احفظه الآن وأكمل لاحقاً</button>':''}`)}
function gwGoal(dry){const D=S.gw,G=grSt();let g=D._id?G.goals.find(x=>x.id===D._id):null;const base=g?Object.assign({},g):{id:uid(),st:'act',created:new Date().toISOString(),steps:[]};
 const done=(base.steps||[]).filter(x=>x.done),lines=[D.first].concat(String(D.stepsTx||'').split('\n')).map(x=>x.trim()).filter(Boolean),uniq=[...new Set(lines)];
 const o=Object.assign(base,{t:D.t,area:D.area,kind:D.kind,due:D.due,why:D.why,niyya:D.niyya,conc:D.conc,cw:D.cw,out:D.out,now:D.now,nowScore:D.nowScore===''?null:+D.nowScore,res:D.res,opts:D.opts,obs:D.obs,ext:D.ext,plans:D.plans,first:D.first,measure:D.measure,conf:D.conf===''?null:+D.conf,partner:D.partner,big:D.big,vals:D.vals||[],steps:done.concat(uniq.map(t=>{const old=(base.steps||[]).find(x=>!x.done&&x.t===t);return old||{t,done:false}}))});
 if(dry)return o;if(!g)G.goals.unshift(o);else Object.assign(g,o);return o}
/* ——— عرض الهدف: الجودة، وGROW، والمتابعة الأسبوعية ——— */
{const _v=sheetGoalView;sheetGoalView=function(id){_v(id);const g=grSt().goals.find(x=>x.id===id);if(!g)return;const q=grGQ(g),K=GS_KIND[g.kind],c=(g.chk||[])[0];
 const ex=`<div class="card gsqc"><b>جودة الهدف: ${q.k} من ${q.n}</b>${grBar(q.k*100/q.n)}${q.miss.length?`<small class="muted">ينقصه: ${q.miss.map(esc).join('، ')}</small><button type="button" class="lnk" data-act="gr_goaledit" data-id="${id}">أكمله في المعالج ›</button>`:'<small class="ok">✓ هدف مكتمل الأركان</small>'}</div>
  ${(K||g.now||g.measure||g.conf!=null||g.niyya)?`<div class="card">${K?`<div class="kv"><span>النوع</span><span>${K[0]} ${K[1]}</span></div>`:''}${g.niyya?`<div class="kv"><span>النية</span><span>${esc(g.niyya)}</span></div>`:''}${g.now?`<div class="kv"><span>الواقع</span><span>${esc(g.now)}${g.nowScore!=null?' ('+g.nowScore+'/10)':''}</span></div>`:''}${g.ext?`<div class="kv"><span>عائق خارجي</span><span>${esc(g.ext)}</span></div>`:''}${g.measure?`<div class="kv"><span>القياس</span><span>${esc(g.measure)}</span></div>`:''}${g.conf!=null?`<div class="kv"><span>الثقة</span><span>${g.conf}/10</span></div>`:''}${g.partner?`<div class="kv"><span>أطلعتُ</span><span>${esc(g.partner)}</span></div>`:''}</div>`:''}
  <div class="card"><div class="grct"><b>📈 المتابعة الأسبوعية</b>${gsChkDue(g)?'<small class="gsdue">حان موعدها</small>':''}</div>
  ${(g.chk||[]).length?`<div class="gschart">${(g.chk||[]).slice(0,10).reverse().map(x=>`<i style="height:${Math.max(6,x.p)}%" title="${x.p}%"></i>`).join('')}</div><small class="muted">آخر متابعة ${ymdAr(new Date(c.d+'T12:00'))}: التقدّم ${c.p}% · بذلتُ ${c.best}/10${c.next?' · التالي: '+esc(c.next):''}</small>`:'<small class="muted">لا متابعة بعد. المتابعة المدوّنة من أقوى ما يرفع فرص البلوغ.</small>'}
  <div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="gs_chk" data-id="${id}">📝 تابِع بنفسك</button><button class="btn g" style="flex:1" data-act="gc_start" data-k="stuck" data-id="${id}">🧑‍🏫 جلسة مع الكوتش</button></div></div>`;
 const b=$('#sheet .btn[data-act=gr_goaledit]');if(b)b.insertAdjacentHTML('beforebegin',ex)}}
function sheetGsChk(id){const g=grSt().goals.find(x=>x.id===id);if(!g)return;const c=(g.chk||[])[0]||{};const S2=g.steps||[],sp=S2.length?Math.round(S2.filter(x=>x.done).length*100/S2.length):0,p0=c.p!=null?c.p:sp;
 openSheet(`<div class="hd"><h2>📈 متابعة: ${esc(g.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">كم قطعتَ من الهدف؟ <b id="gk_pv">${p0}</b>%</label><input id="gk_p" type="range" min="0" max="100" step="5" value="${p0}" class="gsr" oninput="document.getElementById('gk_pv').textContent=this.value">
 <label class="l">هل بذلتُ أفضل ما عندي لهذا الهدف هذا الأسبوع؟ <b id="gk_bv">${c.best||7}</b> من 10</label><input id="gk_b" type="range" min="0" max="10" step="1" value="${c.best||7}" class="gsr" oninput="document.getElementById('gk_bv').textContent=this.value">
 <label class="l">ما انتصاري الصغير هذا الأسبوع؟</label><input id="gk_w" class="f" placeholder="ولو كان صغيراً، فالتقدّم الصغير يغذّي الدافع">
 <label class="l">ما الذي ساعدني؟</label><input id="gk_h" class="f">
 <label class="l">ما الذي عطّلني؟</label><input id="gk_k" class="f">
 <label class="l">خطوتي التالية</label><input id="gk_n" class="f" placeholder="فعل واضح هذا الأسبوع"><label class="gsck"><input type="checkbox" id="gk_add" checked> أضفها إلى خطوات الهدف</label>
 <button class="btn w" data-act="gs_chksave" data-id="${id}">✓ احفظ المتابعة</button>`)}
function gsChkPush(g,r){g.chk=g.chk||[];g.chk.unshift({d:ymd(Date.now()),p:+r.p||0,best:+r.best||0,help:r.help||'',win:r.win||'',block:r.block||'',next:r.next||''});g.chk=g.chk.slice(0,40);if(r.add&&r.next){g.steps=g.steps||[];if(!g.steps.some(x=>!x.done&&x.t===r.next))g.steps.push({t:r.next,done:false})}}
/* ——— عجلة الحياة ——— */
function gsRadar(v,prev){const n=GR_AREAS.length,R=96,cx=120,cy=120,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
 const poly=V=>GR_AREAS.map((a,i)=>pt(i,R*(+V[a]||0)/10).map(x=>x.toFixed(1)).join(',')).join(' ');
 return `<svg viewBox="0 0 240 240" class="gsrad" role="img" aria-label="عجلة الحياة">${[2,4,6,8,10].map(k=>`<polygon points="${GR_AREAS.map((a,i)=>pt(i,R*k/10).map(x=>x.toFixed(1)).join(',')).join(' ')}" class="gsg"/>`).join('')}
  ${GR_AREAS.map((a,i)=>{const p=pt(i,R);return `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" class="gsg"/>`}).join('')}
  ${prev?`<polygon points="${poly(prev)}" class="gsp0"/>`:''}<polygon points="${poly(v)}" class="gsp1"/>
  ${GR_AREAS.map((a,i)=>{const p=pt(i,R+16);return `<text x="${p[0].toFixed(1)}" y="${(p[1]+4).toFixed(1)}" text-anchor="middle" class="gsl">${a.split(' ')[0]}</text>`}).join('')}</svg>`}
function sheetGsWheel(){const G=gsG(),L=G.wheel[0],v=Object.assign({},L?L.v:{});GR_AREAS.forEach(a=>{if(v[a]==null)v[a]=5});S.gsWv=v;
 openSheet(`<div class="hd"><h2>☸️ عجلة الحياة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">قيّم رضاك عن كل مجال الآن من 1 إلى 10. لا يوجد جواب صحيح: الصدق هنا يدلّك على أين تبدأ.</small>
 <div id="gs_rad">${gsRadar(v,G.wheel[1]&&G.wheel[1].v)}</div>
 ${GR_AREAS.map((a,i)=>`<label class="l gswl">${esc(a)} <b id="gs_wv${i}">${v[a]}</b></label><input type="range" min="1" max="10" step="1" value="${v[a]}" class="gsr" data-i="${i}" oninput="gsWheelIn(this)">`).join('')}
 <button class="btn w" data-act="gs_wsave">✓ احفظ التقييم</button>
 ${G.wheel.length?`<small class="muted" style="display:block;margin-top:6px">${G.wheel.length} تقييم محفوظ. الخط الباهت هو التقييم السابق.</small>`:''}`)}
function gsWheelIn(el){const i=+el.dataset.i,a=GR_AREAS[i];S.gsWv[a]=+el.value;const b=$('#gs_wv'+i);if(b)b.textContent=el.value;const G=gsG(),r=$('#gs_rad');if(r)r.innerHTML=gsRadar(S.gsWv,G.wheel[0]&&G.wheel[0].v)}
function sheetGsWheelRes(){const G=gsG(),L=G.wheel[0];if(!L)return;const low=GR_AREAS.slice().sort((a,b)=>L.v[a]-L.v[b]).slice(0,2);
 openSheet(`<div class="hd"><h2>☸️ نتيجة العجلة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div>${gsRadar(L.v,G.wheel[1]&&G.wheel[1].v)}</div>
 <div class="card"><b>أقل مجالين رضاً</b>${low.map(a=>`<div class="kv"><span>${esc(a)}</span><span>${L.v[a]}/10</span></div>`).join('')}<small class="muted">ليس الأقل دائماً هو الأَولى؛ اختر المجال الذي إن تحسّن رفع غيره.</small></div>
 ${low.map(a=>`<button class="btn g w" data-act="gw_new" data-a="${esc(a)}">🧭 ابنِ هدفاً في «${esc(a.replace(/^\S+\s/,''))}»</button>`).join('')}
 <button class="btn w" data-act="gc_start" data-k="wheel">🧑‍🏫 ناقش النتيجة مع الكوتش</button>`)}
/* ——— أفضل نسخة مني ——— */
function sheetGsBps(){const G=gsG(),L=G.bps[0];
 openSheet(`<div class="hd"><h2>🌅 أفضل نسخة مني</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><p class="gsp">تخيّل نفسك بعد ثلاث سنوات، وقد سار كل شيء على أحسن ما يمكن بعد جهد صادق وتوفيق من الله. اكتب 10 دقائق عمّا تراه: في بيتك، وعلمك، وعملك، وعلاقتك بربك. اكتب بلا تنقيح.</p><small class="muted gsev">📖 تمرين «أفضل ذات ممكنة»: في تحليل 29 دراسة رفع الرفاه (d = 0.33) والتفاؤل (d = 0.33) (Carrillo et al., 2019).</small></div>
 <textarea id="gs_bpt" class="f" style="min-height:220px" placeholder="بعد ثلاث سنوات…">${esc(L&&Date.now()-new Date(L.d+'T12:00').getTime()<DAY?L.t:'')}</textarea>
 <div class="row" style="gap:8px"><button class="btn g" style="flex:1" data-act="gs_bpsave">✓ احفظ</button><button class="btn" style="flex:1" data-act="gs_bpcoach">🧑‍🏫 استخرج منه هدفاً مع الكوتش</button></div>
 ${G.bps.length?`<details class="chg"><summary><span class="cht"><b>كتاباتي السابقة (${G.bps.length})</b></span></summary>${G.bps.map(x=>`<div class="card"><small class="muted">${ymdAr(new Date(x.d+'T12:00'))}</small><p class="gsp">${esc(x.t)}</p></div>`).join('')}</details>`:''}`)}
function gsBpsSave(){const t=($('#gs_bpt')||{}).value||'';if(t.trim().length<20){toast('اكتب بضعة أسطر أولاً');return null}const G=gsG(),d=ymd(Date.now());if(G.bps[0]&&G.bps[0].d===d)G.bps[0].t=t.trim();else G.bps.unshift({d,t:t.trim()});G.bps=G.bps.slice(0,12);grSave();return t.trim()}
/* ——— الكوتش الذكي ——— */
const GC_K={vision:['🧭','الرؤية والرسالة والقيم'],build:['🎯','بناء هدف'],review:['📈','جلسة متابعة'],stuck:['🧱','هدف متعثر'],bps:['🌅','من أفضل نسخة مني'],wheel:['☸️','من عجلة الحياة']};
function gcCtx(kind,gid){const G=gsG(),A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop');const L=[];
 const gl=g=>{const S2=g.steps||[],c=(g.chk||[])[0];return `- [${g.id}] ${g.t} | ${g.area||''}${g.due?' | حتى '+g.due:''} | الخطوات ${S2.filter(x=>x.done).length}/${S2.length}${c?' | آخر متابعة '+c.d+' تقدّم '+c.p+'%':''}${g.why?' | لماذا: '+g.why.slice(0,160):''}${g.obs?' | العائق: '+g.obs.slice(0,120):''}${(g.plans||[]).filter(p=>p.i).map(p=>' | إذا '+p.i+' ← '+p.t).join('').slice(0,240)}`};
 if(kind==='stuck'&&gid){const g=G.goals.find(x=>x.id===gid);if(g){L.push('الهدف المتعثر:');L.push(gl(g));const nx=(g.steps||[]).filter(x=>!x.done).slice(0,5).map(x=>x.t);if(nx.length)L.push('خطوات معلّقة: '+nx.join('؛ '));if(g.now)L.push('الواقع الذي كتبه: '+g.now.slice(0,200))}}
 L.push('الأهداف القائمة ('+A1.length+'):');A1.slice(0,10).forEach(g=>L.push(gl(g)));
 const hb=(G.habits||[]).filter(h=>!h.arch).slice(0,10);if(hb.length)L.push('العادات: '+hb.map(h=>h.t+(typeof grStreak==='function'?' ('+grStreak(h)+' متتالية)':'')).join('، '));
 if(G.wheel[0])L.push('عجلة الحياة ('+G.wheel[0].d+'): '+GR_AREAS.map(a=>a.replace(/^\S+\s/,'')+' '+G.wheel[0].v[a]).join('، '));
 {const V=G.vis||{};if(V.vision)L.push('رؤيته: '+V.vision.slice(0,400));if(V.mission)L.push('رسالته: '+V.mission.slice(0,300));if((V.values||[]).length)L.push('قيمه الجوهرية: '+V.values.map(x=>x.v+(x.b?' ('+x.b+')':'')).join('، ').slice(0,500));if((V.roles||[]).length)L.push('أدواره: '+V.roles.join('، '))}
 if(kind==='bps'&&G.bps[0])L.push('نص «أفضل نسخة مني»:\n'+G.bps[0].t.slice(0,2500));
 return L.join('\n')}
function gcSess(){const G=gsG();return G.coach}
/* وضع العناية (v2.48): إن ظهر ضيق في الكلام حاور الكوتش بلطف دون أهداف ولا أزرار ولا ختم. أُخفيت بطاقة الأرقام وتعليق التنبيهات بقرار يحيى (استعمال شخصي)، وبقيت الدوال للنسخة العامة إن بُنيت. */
const GC_RISK=/(انتحار|انتحر|أنتحر|انتحِر|اقتل نفسي|أقتل نفسي|أؤذي نفسي|اؤذي نفسي|إيذاء نفسي|ايذاء نفسي|أجرح نفسي|لا أريد أن أعيش|لا اريد ان اعيش|ما ابي اعيش|ما أبي أعيش|أتمنى الموت|اتمنى الموت|أريد أن أموت|اريد ان اموت|أنهي حياتي|انهي حياتي|لا فائدة من حياتي|الموت أرحم|الموت ارحم)/;
function gcRiskIn(C){const u=(C.msgs||[]).filter(m=>m.r==='u').slice(-1)[0];return !!(u&&GC_RISK.test(String(u.t||'')))}
function gcCareOn(){const G=grSt();G.careUntil=Date.now()+3*DAY;grSave()}
function gcSafeCard(){const n=(t,h)=>`<a class="gcsn" dir="ltr" href="tel:${h}">${t}</a>`;return `<div class="card gcsafe"><b>🤍 لست وحدك</b><p>إن كنت في خطر الآن فاتصل بالطوارئ: ${n('999','999')}</p><div class="gcsl"><span>الخط الوطني للدعم النفسي · اتصال أو واتساب</span>${n('800 4673','8004673')}</div><div class="gcsl"><span>سكينة · أبوظبي · على مدار الساعة</span>${n('800 725462','800725462')}</div><small class="muted">الأرقام داخل الإمارات. وتحدّث الآن مع إنسان تثق به: أهلك أو صديق قريب. طلب العون قوة لا ضعف.</small></div>`}
async function gcAsk(finish){const C=gcSess();if(!C||C.busy)return;C.busy=true;if(gcRiskIn(C))C.care=true;sheetGc();
 try{const r=await aiJ('gcoach',{kind:C.kind,gid:C.gid||'',msgs:C.msgs,ctx:gcCtx(C.kind,C.gid),today:ymd(Date.now()),finish:!!finish&&!C.care,care:!!C.care});C.busy=false;
  if(r.care){C.care=true;C.msgs.push({r:'c',t:r.say||'',say:r.say||'',q:'',opts:[],care:1});C.at=Date.now();grSave();sheetGc();return}
  C.stage=r.stage||C.stage||'G';C.msgs.push({r:'c',t:(r.say?r.say+'\n':'')+(r.q||''),say:r.say||'',q:r.q||'',opts:r.opts||[]});if(r.done){C.done=true;C.res={goal:r.goal||null,review:r.review||null,vis:r.vis||null,say:r.say||'',learn:r.learn||[]}}
  C.at=Date.now();grSave();sheetGc()}catch(e){C.busy=false;sheetGc();toast('تعذّر الاتصال بالكوتش: '+(e.message||e))}}
function gcStart(kind,gid){const G=gsG();G.coach={kind,gid:gid||'',msgs:[],stage:'G',done:false,at:Date.now()};grSave();gcAsk(false)}
function sheetGc(){const C=gcSess();if(!C)return;const K=GC_K[C.kind]||GC_K.build,last=C.msgs.filter(m=>m.r==='c').slice(-1)[0];
 const bub=C.msgs.map((m,i)=>m.r==='c'?`<div class="gcb c">${m.say?`<p class="gcs">${esc(m.say)}</p>`:''}${m.q?`<p class="gcq">${esc(m.q)}</p>`:m.say?'':`<p class="gcq">${esc(m.t)}</p>`}</div>`:`<div class="gcb u"><p>${esc(m.t)}</p></div>`).join('');
 let res='';if(C.done&&C.res){const g=C.res.goal,R=C.res.review;
  if(g)res=`<div class="card gcres"><b>📋 الهدف كما صاغه الكوتش</b><div class="kv"><span>الهدف</span><span>${esc(g.t)}</span></div>${g.due?`<div class="kv"><span>الموعد</span><span>${esc(g.due)}</span></div>`:''}${g.why?`<div class="kv"><span>لماذا</span><span>${esc(g.why)}</span></div>`:''}${g.obs?`<div class="kv"><span>العائق</span><span>${esc(g.obs)}</span></div>`:''}${(g.plans||[]).map(p=>`<div class="grplan">إذا <b>${esc(String(p.i||"").replace(/^\s*إذا\s*/,""))}</b> ← <b>${esc(p.t)}</b></div>`).join('')}${g.first?`<div class="kv"><span>أول خطوة</span><span>${esc(g.first)}</span></div>`:''}${g.measure?`<div class="kv"><span>القياس</span><span>${esc(g.measure)}</span></div>`:''}
   <div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="flex:1" data-act="gc_accept">✓ اعتمده</button><button class="btn g" style="flex:1" data-act="gc_toWiz">✏️ راجعه في المعالج</button></div></div>`;
  const V=C.res.vis;if(V)res=`<div class="card gcres"><b>📋 كما صاغها الكوتش</b>${V.vision?`<div class="kv"><span>الرؤية</span><span>${esc(V.vision)}</span></div>`:''}${V.mission?`<div class="kv"><span>الرسالة</span><span>${esc(V.mission)}</span></div>`:''}${(V.values||[]).map(x=>`<div class="kv"><span>${esc(x.v)}</span><span>${esc(x.b||'')}</span></div>`).join('')}${(V.roles||[]).length?`<div class="kv"><span>الأدوار</span><span>${V.roles.map(esc).join('، ')}</span></div>`:''}<button class="btn w" data-act="vs_acceptc">✓ اعتمدها في صفحة الرؤية</button></div>`;
  if(R&&R.length)res=`<div class="card gcres"><b>📋 خلاصة المتابعة</b>${R.map(r=>{const gg=grSt().goals.find(x=>x.id===r.id);return gg?`<div class="kv"><span>${esc(gg.t)}</span><span>${r.p}% · بذل ${r.best}/10${r.next?'<br>التالي: '+esc(r.next):''}</span></div>`:''}).join('')}<button class="btn w" data-act="gc_saverev">✓ احفظها في متابعة أهدافي</button></div>`}
 openSheet(`<div class="hd"><h2>🌱 الكوتش الذكي · ${K[0]} ${K[1]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>${gsGrowPills(C.stage||'G')}
 <div class="gcw" id="gc_w">${bub}${C.busy?'<div class="gcb c gcwait"><p>…</p></div>':''}</div>${res}${C.done&&typeof cmPendCard==='function'?cmPendCard():''}
 ${!C.done&&last&&!C.busy?`${(last.opts||[]).length&&!C.care?`<div class="gcopts">${last.opts.map((o,i)=>`<button type="button" class="chip" data-act="gc_opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`:''}
 <div class="gcin"><textarea id="gc_t" class="f" placeholder="اكتب جوابك…"></textarea><button class="btn" data-act="gc_send" aria-label="أرسل">${ic('chev')}</button></div>
 <div class="row gcft">${C.care?'<button type="button" class="lnk" data-act="close">أغلق الجلسة الآن</button>':'<button type="button" class="lnk" data-act="gc_fin">اختم الآن وصُغ النتيجة</button>'}<button type="button" class="lnk" data-act="gc_new" data-k="${C.kind}">↺ ابدأ من جديد</button></div>`:''}
 ${C.done?`<button type="button" class="lnk" data-act="gc_new" data-k="${C.kind}">↺ جلسة جديدة</button>`:''}`);
 const w=$('#gc_w');if(w)w.scrollTop=w.scrollHeight;const t=$('#gc_t');if(t)t.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();A.gc_send()}})}
function gcGoalApply(r){const G=grSt();let g=r.id?G.goals.find(x=>x.id===r.id):null;const steps=[r.first].concat(r.steps||[]).map(x=>String(x||'').trim()).filter(Boolean);
 const f={t:r.t,area:GR_AREAS.includes(r.area)?r.area:(g&&g.area)||'🌱 ذاتي',kind:r.kind,due:r.due||(g&&g.due)||'',why:r.why,out:r.out,now:r.now,nowScore:r.nowScore,obs:r.obs,ext:r.ext,plans:r.plans,first:r.first,measure:r.measure,conf:r.conf,src:'coach'};
 if(g){Object.keys(f).forEach(k=>{if(f[k]!==''&&f[k]!=null&&!(Array.isArray(f[k])&&!f[k].length))g[k]=f[k]});g.steps=g.steps||[];[...new Set(steps)].forEach(t=>{if(!g.steps.some(x=>x.t===t))g.steps.push({t,done:false})})}
 else{g=Object.assign({id:uid(),st:'act',created:new Date().toISOString(),steps:[...new Set(steps)].map(t=>({t,done:false}))},f);G.goals.unshift(g)}return g}
/* بطاقة الكوتش في لوحة النمو */
{const _d=grDash;grDash=function(){const h=_d(),G=gsG(),A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop'),due=A1.filter(gsChkDue).length,C=G.coach,open=C&&!C.done&&C.msgs&&C.msgs.length&&Date.now()-(C.at||0)<3*DAY;
 const card=`<section class="card gsdash"><div class="grct"><b>🌱 الكوتش الذكي</b><small class="muted">على نموذج GROW</small></div>
  ${open?`<button class="grrow" data-act="gc_resume"><span class="gri">💬</span><span class="grt"><b>أكمل جلستك: ${esc((GC_K[C.kind]||GC_K.build)[1])}</b><small>${C.msgs.filter(m=>m.r==='u').length} إجابة حتى الآن</small></span></button>`:''}
  <div class="gsdq"><button class="btn g" data-act="gc_start" data-k="build">🎯 هدف جديد</button><button class="btn g ${due?'gsdueb':''}" data-act="gc_start" data-k="review">📈 متابعة${due?' · '+due:''}</button><button class="btn g" data-act="gc_stuckpick">🧱 عالق</button></div></section>`;
 const i=h.indexOf('<!--grT-->');return i<0?h:h.slice(0,i)+card+h.slice(i)}}
Object.assign(A,{
 gr_goalnew:()=>A.gw_new({}),
 gr_goaledit:d=>{const g=grSt().goals.find(x=>x.id===d.id);S.gw=gwFrom(g);const q=grGQ(g);if(q.miss.length){const m={'هدف واضح بموعد':0,'لماذا؟ منسجم مع قيمك':1,'أفضل نتيجة متخيّلة':2,'العائق الداخلي محدد':4,'خطة «إذا… فسأفعل»':5,'خطوة أولى وخطوات':5,'طريقة القياس والمتابعة':6};S.gw._s=m[q.miss[0]]||0}sheetGW()},
 gr_goalq:()=>sheetGoal(''),
 gw_new:d=>{S.gw=gwFrom(null);if(d&&d.a)S.gw.area=d.a;sheetGW()},
 gw_area:d=>{gwRead();S.gw.area=d.v;document.querySelectorAll('#sheet [data-act=gw_area]').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))},
 gw_kind:d=>{gwRead();S.gw.kind=d.v;document.querySelectorAll('#sheet [data-act=gw_kind]').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))},
 gw_cue:d=>{const a=$('#gw_i0'),b=$('#gw_i1');const t=a&&!a.value?a:b&&!b.value?b:a;if(t){t.value=d.v+' ';t.focus()}},
 gw_next:()=>{gwRead();if(S.gw._s===0&&!S.gw.t){toast('اكتب الهدف أولاً');return}S.gw._s=Math.min(GW_ST.length-1,S.gw._s+1);sheetGW()},
 gw_prev:()=>{gwRead();S.gw._s=Math.max(0,S.gw._s-1);sheetGW()},
 gw_save:()=>{gwRead();if(!S.gw.t){toast('اكتب الهدف أولاً');return}const g=gwGoal(false),q=grGQ(g);grSave();S.gw=null;closeSheet();render();toast(q.k===q.n?'✓ حُفظ هدف مكتمل الأركان':'✓ حُفظ الهدف · الجودة '+q.k+'/'+q.n);setTimeout(()=>sheetGoalView(g.id),250)},
 gs_pr:d=>sheetGsPr(d.k),
 gs_chk:d=>sheetGsChk(d.id),
 gs_chksave:d=>{const g=grSt().goals.find(x=>x.id===d.id);if(!g)return;gsChkPush(g,{p:$('#gk_p').value,best:$('#gk_b').value,help:$('#gk_h').value.trim(),win:($('#gk_w')||{}).value?$('#gk_w').value.trim():'',block:$('#gk_k').value.trim(),next:$('#gk_n').value.trim(),add:$('#gk_add').checked});grSave();closeSheet();render();toast('✓ حُفظت المتابعة');setTimeout(()=>sheetGoalView(g.id),250)},
 gs_wheel:()=>sheetGsWheel(),
 gs_wsave:()=>{const G=gsG(),d=ymd(Date.now()),v=Object.assign({},S.gsWv);if(G.wheel[0]&&G.wheel[0].d===d)G.wheel[0].v=v;else G.wheel.unshift({d,v});G.wheel=G.wheel.slice(0,24);grSave();sheetGsWheelRes()},
 gs_bps:()=>{if(S.gw&&$('#gw_out'))gwRead();sheetGsBps()},
 gs_bpsave:()=>{if(gsBpsSave()){toast('✓ حُفظت كتابتك');sheetGsBps()}},
 gs_bpcoach:()=>{if(gsBpsSave())gcStart('bps')},
 gc_start:d=>{const k=d.k||'build';if(k==='review'&&!grSt().goals.some(g=>g.st!=='done'&&g.st!=='drop')){toast('لا أهداف قائمة لمتابعتها بعد');return}gcStart(k,d.id||'')},
 gc_resume:()=>sheetGc(),
 gc_new:d=>gcStart(d.k||'build',(gcSess()||{}).gid||''),
 gc_stuckpick:()=>{const A1=grSt().goals.filter(g=>g.st!=='done'&&g.st!=='drop');if(!A1.length){gcStart('stuck','');return}
  openSheet(`<div class="hd"><h2>🧱 أي هدف تعثّر؟</h2><button class="ib" data-act="close">${ic('x')}</button></div>${A1.map(g=>`<button class="grrow" data-act="gc_start" data-k="stuck" data-id="${g.id}"><span class="gri">🎯</span><span class="grt"><b>${esc(g.t)}</b><small>${esc(g.area||'')}</small></span></button>`).join('')}<button class="btn g w" data-act="gc_start" data-k="stuck">أمر آخر لم أسجّله هدفاً</button>`)},
 gc_opt:d=>{const C=gcSess(),last=C&&C.msgs.filter(m=>m.r==='c').slice(-1)[0];if(!last)return;const o=(last.opts||[])[+d.i];const t=$('#gc_t');if(t){t.value=(t.value?t.value+' ':'')+o;t.focus()}},
 gc_send:()=>{const C=gcSess(),t=$('#gc_t');if(!C||!t)return;const v=t.value.trim();if(!v){toast('اكتب جوابك أو اختر من المقترحات');return}C.msgs.push({r:'u',t:v});gcAsk(false)},
 gc_fin:()=>{const C=gcSess();if(!C)return;const t=$('#gc_t');if(t&&t.value.trim())C.msgs.push({r:'u',t:t.value.trim()});gcAsk(true)},
 gc_accept:()=>{const C=gcSess();if(!C||!C.res||!C.res.goal)return;const g=gcGoalApply(C.res.goal);C.res.saved=g.id;grSave();closeSheet();render();toast('✓ اعتُمد الهدف');setTimeout(()=>sheetGoalView(g.id),250)},
 gc_toWiz:()=>{const C=gcSess();if(!C||!C.res||!C.res.goal)return;const r=C.res.goal,g0=r.id?grSt().goals.find(x=>x.id===r.id):null;const D=gwFrom(g0);Object.assign(D,{t:r.t||D.t,area:GR_AREAS.includes(r.area)?r.area:D.area,kind:r.kind||D.kind,due:r.due||D.due,why:r.why||D.why,out:r.out||D.out,now:r.now||D.now,nowScore:r.nowScore!=null?r.nowScore:D.nowScore,obs:r.obs||D.obs,ext:r.ext||D.ext,plans:(r.plans&&r.plans.length)?r.plans:D.plans,first:r.first||D.first,stepsTx:(r.steps||[]).join('\n')||D.stepsTx,measure:r.measure||D.measure,conf:r.conf!=null?r.conf:D.conf});S.gw=D;sheetGW()},
 gc_saverev:()=>{const C=gcSess();if(!C||!C.res||!C.res.review)return;let n=0;C.res.review.forEach(r=>{const g=grSt().goals.find(x=>x.id===r.id);if(g){gsChkPush(g,Object.assign({},r,{add:true}));n++}});C.res.saved=1;grSave();closeSheet();render();toast('✓ حُفظت متابعة '+n+' هدف')}});
