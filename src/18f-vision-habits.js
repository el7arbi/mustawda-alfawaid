/* الكوتش في كل حقل، وصفحة «الرؤية والرسالة والقيم»، و«منظومة العادات» (v2.47).
   كل حقل: اقتراحات ذكية من الكوتش تنقرها، ومكان لإضافتك الشخصية. البناء: الرؤية ← الرسالة ← القيم ← الأهداف ← العادات. */
S.gsAI=S.gsAI||{};
const GS_FT={t:['gw_t','set'],why:['gw_why','add'],out:['gw_out','add'],now:['gw_now','add'],opts:['gw_opts','line'],obs:['gw_obs','set'],plans:['','plan'],first:['gw_first','set'],steps:['gw_steps','line'],measure:['gw_meas','set'],
 vision:['vs_vis','set'],mission:['vs_mis','set'],values:['','val'],roles:['','role'],habits:['','hab']};
const GS_FL={t:'صياغة الهدف',why:'لماذا',out:'أفضل نتيجة',now:'الواقع',opts:'الخيارات',obs:'العائق',plans:'خطط «إذا… فسأفعل»',first:'أول خطوة',steps:'الخطوات',measure:'القياس',review:'مراجعة الهدف كله',vision:'الرؤية',mission:'الرسالة',values:'القيم',roles:'الأدوار',habits:'العادات'};
function gsAI(kind,f){const R=S.gsAI[kind+':'+f];return `<div class="gsai" id="gsai_${kind}_${f}">${gsAIin(kind,f,R)}</div>`}
function gsAIin(kind,f,R){const lab=f==='review'?'🧑‍🏫 راجع الكوتش هدفي كله':'✨ اقترح الكوتش';
 if(!R)return `<button type="button" class="gsaib" data-act="gs_ai" data-k="${kind}" data-f="${f}">${lab}</button>`;
 if(R.busy)return `<div class="gsair"><small class="muted">🧑‍🏫 الكوتش يفكّر في «${esc(GS_FL[f]||f)}»…</small></div>`;
 return `<div class="gsair">${R.q?`<p class="gsaq">🧑‍🏫 ${esc(R.q)}</p>`:''}${R.tip?`<small class="gsat">💡 ${esc(R.tip)}</small>`:''}
  ${(R.notes||[]).length?`<ol class="gsan">${R.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ol>`:''}${R.better?`<button type="button" class="chip gsas" data-act="gs_better" data-k="${kind}">✍️ اعتمد الصياغة: ${esc(R.better)}</button>`:''}
  ${(R.sugg||[]).length?`<div class="gsas2">${R.sugg.map((x,i)=>`<button type="button" class="chip gsas" data-act="gs_ais" data-k="${kind}" data-f="${f}" data-i="${i}">${esc(x.replace(/\s*\|\s*/g,' ← '))}</button>`).join('')}</div>`:''}
  <div class="gsaf"><input class="f" id="gsx_${kind}_${f}" placeholder="أضف توجيهاً للكوتش (اختياري) ثم أعد"><button type="button" class="gsaib" data-act="gs_ai" data-k="${kind}" data-f="${f}">↻ غيرها</button></div></div>`}
function gsDraft(kind){if(kind==='goal'){gwRead();const D=Object.assign({},S.gw||{});delete D._s;delete D._id;delete D.cw;return D}
 if(kind==='vis'){vsRead();return Object.assign({},grSt().vis||{})}
 if(kind==='me'){const M=grSt().me||{};return {strengths:M.str||[]}}
 if(kind==='habit'){const g=S.habGoal?grSt().goals.find(x=>x.id===S.habGoal):null;return {habit:{t:($('#gh_t')||{}).value||'',cue:($('#gh_cue')||{}).value||'',tiny:($('#gh_tiny')||{}).value||''},goal:g?{t:g.t,why:g.why,plans:g.plans,first:g.first,kind:g.kind}:null}}return {}}
async function gsAsk(kind,f){const k=kind+':'+f,box=$('#gsai_'+kind+'_'+f);const extra=(($('#gsx_'+kind+'_'+f)||{}).value||'').trim();const draft=gsDraft(kind);
 S.gsAI[k]={busy:1};if(box)box.innerHTML=gsAIin(kind,f,S.gsAI[k]);
 try{const r=await aiJ('gstep',{kind,field:f,draft,ctx:gcCtx('build'),extra,today:ymd(Date.now())});S.gsAI[k]=r}catch(e){delete S.gsAI[k];toast('تعذّر الاتصال بالكوتش: '+(e.message||e))}
 const b2=$('#gsai_'+kind+'_'+f);if(b2)b2.innerHTML=gsAIin(kind,f,S.gsAI[k])}
function gsApply(kind,f,txt){const T=GS_FT[f]||['','set'],parts=txt.split('|').map(x=>x.trim());
 if(T[1]==='plan'){const i=parts[0]||'',t=(parts[1]||'').replace(/^فسوف\s*/,'');let r=[0,1].find(n=>{const a=$('#gw_i'+n);return a&&!a.value.trim()});if(r==null)r=1;const a=$('#gw_i'+r),b=$('#gw_th'+r);if(a)a.value=i;if(b)b.value=t?'فسوف '+t:'';toast('✓ وُضعت في الخطة');return}
 if(T[1]==='val'){vsRead();const V=vsSt(),v=(parts[0]||'').slice(0,40);if(v&&!V.values.some(x=>x.v===v)){if(V.values.length>=7){toast('القيم الجوهرية 7 على الأكثر');return}V.values.push({v,b:parts[1]||''})}sheetVsRefresh();return}
 if(T[1]==='role'){vsRead();const V=vsSt(),v=(parts[0]||'').slice(0,40);if(v&&!V.roles.includes(v))V.roles.push(v);sheetVsRefresh();return}
 if(T[1]==='hab'){const t=$('#gh_t'),c=$('#gh_cue'),y=$('#gh_tiny');if(t)t.value=parts[0]||'';if(c)c.value=(parts[1]||'').replace(/^المرسى:\s*/,'').replace(/^بعد أن\s*/,'');if(y)y.value=(parts[2]||'').replace(/^النسخة الصغيرة:\s*/,'');toast('✓ وُضعت في العادة');return}
 if(T[1]==='note'||!T[0]){try{navigator.clipboard.writeText(txt.replace(/\s*\|\s*/g,' ← '))}catch(e){}toast('✓ نُسخت، أضفها خطوةً في هدفك');return}
 const e=$('#'+T[0]);if(!e)return;const v=txt.replace(/\s*\|\s*/g,' ');if(T[1]==='set'||!e.value.trim())e.value=v;else e.value=e.value.trim()+(T[1]==='line'?'\n':' ')+v;e.focus()}
function gwVals(D){const V=(grSt().vis||{}).values||[];if(!V.length)return `<small class="muted gsnote">🧭 حدّد قيمك الجوهرية في صفحة «الرؤية والرسالة والقيم» لتربط بها أهدافك. <button type="button" class="lnk" data-act="gr_sec" data-p="vis">افتحها ›</button></small>`;
 return `<label class="l">أي قيمك يخدم؟</label><div class="grchips">${V.map(x=>`<button type="button" class="grchip ${(D.vals||[]).includes(x.v)?'on':''}" data-act="gw_val" data-v="${esc(x.v)}">${esc(x.v)}</button>`).join('')}</div>`}
/* ——— الرؤية والرسالة والقيم ——— */
const VS_VALS=['الإيمان','الإحسان','الإتقان','العلم','الحكمة','الأسرة','البر','الرحمة','العدل','الصدق','الأمانة','المسؤولية','خدمة الناس','العطاء','الأثر','الصبر','الشكر','التواضع','الشجاعة','الانضباط','النمو','الإبداع','الاستقلال','الصحة','التوازن','الطمأنينة','الصداقة','الريادة','الوفاء','الجمال'];
function vsSt(){const G=grSt();G.vis=G.vis||{};const V=G.vis;V.values=V.values||[];V.roles=V.roles||[];return V}
function vsRead(){if(!$('#vs_vis'))return;const V=vsSt();V.vision=$('#vs_vis').value.trim();V.mission=$('#vs_mis').value.trim();V.values.forEach((x,i)=>{const e=$('#vs_vb'+i);if(e)x.b=e.value.trim()});const r=$('#vs_rn');if(r&&r.value.trim()){r.value.split(/[،,]/).map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!V.roles.includes(x))V.roles.push(x)});r.value=''}}
function grVis(){const V=vsSt(),G=grSt(),gN=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop').length,hN=G.habits.filter(h=>!h.arch).length;
 const lvl=[['🌅','الرؤية',V.vision?'✓':'—'],['📜','الرسالة',V.mission?'✓':'—'],['💎','القيم',V.values.length||'—'],['🎯','الأهداف',gN||'—'],['🔁','العادات',hN||'—']];
 return `<div class="card vspy"><b>هرم النمو</b><small class="muted">الرؤية تحدد الاتجاه، والرسالة تحدد الدور، والقيم تحكم الطريق، ثم تأتي الأهداف، وتثبّتها العادات.</small><div class="vsl">${lvl.map((x,i)=>`<span style="--w:${100-i*12}%"><b>${x[0]} ${x[1]}</b><small>${x[2]}</small></span>`).join('')}</div>
  <button class="btn s w" data-act="gc_start" data-k="vision">🧑‍🏫 صُغها مع الكوتش في جلسة واحدة</button></div>
 <div class="card"><b>🌅 رؤيتي</b><small class="muted">كيف تريد أن تكون حياتك بعد عشر سنوات؟ ماذا تريد أن يُقال عنك؟</small><textarea id="vs_vis" class="f" placeholder="مثال: أسرة مطمئنة، وعلم نافع يصل إلى المحاكم والأسر…">${esc(V.vision||'')}</textarea>${gsAI('vis','vision')}</div>
 <div class="card"><b>📜 رسالتي</b><small class="muted">لماذا أنا هنا؟ ماذا أقدّم، ولمن، وكيف؟ مثال الصيغة: «أن أفعل… لـ… من خلال…»</small><textarea id="vs_mis" class="f">${esc(V.mission||'')}</textarea>${gsAI('vis','mission')}</div>
 <div class="card"><b>💎 قيمي الجوهرية</b><small class="muted">اختر من 3 إلى 7 قيم تحكم قراراتك، ثم اكتب لكل قيمة سلوكاً يظهرها. القيمة التي لا تظهر في سلوك شعار.</small>
  <div class="grchips vsvc">${VS_VALS.map(v=>`<button type="button" class="grchip ${V.values.some(x=>x.v===v)?'on':''}" data-act="vs_val" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>
  <div class="row" style="gap:6px"><input id="vs_vn" class="f" placeholder="قيمة أخرى…"><button class="btn g" data-act="vs_valadd">＋</button></div>
  ${V.values.map((x,i)=>`<div class="vsvr"><b>${esc(x.v)}</b><input id="vs_vb${i}" class="f" value="${esc(x.b||'')}" placeholder="كيف تظهر في سلوكي؟"><button class="ib" data-act="vs_valdel" data-i="${i}" aria-label="احذف">${ic('x')}</button></div>`).join('')}${gsAI('vis','values')}</div>
 <div class="card"><b>👥 أدواري</b><small class="muted">الأدوار التي تحمل فيها رسالتك: أب، وزوج، وابن، وباحث، وموجّه…</small><div class="grchips">${V.roles.map((r,i)=>`<button type="button" class="grchip on" data-act="vs_roledel" data-i="${i}">${esc(r)} ✕</button>`).join('')}</div><input id="vs_rn" class="f" placeholder="أضف أدواراً (افصل بفاصلة)">${gsAI('vis','roles')}</div>
 <button class="btn w" data-act="vs_save">✓ احفظ الرؤية والرسالة والقيم</button>
 <small class="muted gsev" style="display:block;margin-top:8px">📖 «ابدأ والغاية في ذهنك» (Covey, 1989). والأهداف المنسجمة مع القيم يُبذل فيها جهد أدوم وتُبلغ أكثر (Sheldon & Elliot, 1999)، وارتبط الانسجام بجهد وبلوغ أكبر في تحليل 77 دراسة (Sezer et al., 2025).${V.upd?' · آخر تحديث: '+ymdAr(new Date(V.upd)):''}</small>`}
function sheetVsRefresh(){if(S.tab==='grow'&&S.grSec==='vis'){render()}}
/* ——— منظومة العادات ——— */
{const _h=grHabits;grHabits=function(){const G=grSt(),A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop'),H=G.habits.filter(h=>!h.arch),lk=A1.map(g=>[g,H.filter(h=>h.goal===g.id).length]);
 const top=`<div class="card gshab"><b>🔁 منظومة العادات</b><small class="muted">العادة تثبّت الهدف: اربط كل عادة بهدف، والهدف بقيمة. ابدأ بنسخة صغيرة بعد عمل ثابت (مرسى)، فالعادة تصير تلقائية في مدة تتفاوت بين الناس (أسابيع إلى أشهر)، وتفويت يوم لا يهدمها.</small>
  <div class="row gsgo"><button class="btn" data-act="hab_fromgoal">🎯 عادة من هدف</button><button class="btn g" data-act="gr_habnew">＋ عادة مستقلة</button></div>
  ${lk.length?`<div class="gshl">${lk.map(([g,n])=>`<button class="grrow" data-act="hab_fromgoal" data-id="${g.id}"><span class="gri">🎯</span><span class="grt"><b>${esc(g.t)}</b><small>${n?n+' عادة مرتبطة':'لا عادة مرتبطة بعد · أضف واحدة'}</small></span><span class="sech">＋</span></button>`).join('')}</div>`:''}
  <small class="muted gsev">📖 Lally et al. (2010)؛ وFogg (Tiny Habits, 2019)؛ وخطط «إذا… فسأفعل» (Gollwitzer & Sheeran, 2006). «أحبّ الأعمال إلى الله أدومها وإن قلّ» (البخاري 6464، ومسلم 783).</small></div>`;
 return top+_h()}}
{const _s=sheetHabit;sheetHabit=function(id){_s(id);const h=id?grSt().habits.find(x=>x.id===id):null;if(h&&h.goal)S.habGoal=h.goal;else if(id)S.habGoal='';const A1=grSt().goals.filter(g=>g.st!=='done'&&g.st!=='drop');const g=S.habGoal?grSt().goals.find(x=>x.id===S.habGoal):null;
 if(!id&&g){const t=$('#gh_t');if(t&&!t.value){const p=(g.plans||[]).find(x=>x.t);if(p){t.value=p.t.replace(/^فسوف\s*/,'');const c=$('#gh_cue');if(c)c.value=p.i.replace(/^\s*إذا\s*/,'').replace(/،\s*$/,'')}}}
 const x=$('#gh_t');if(!x)return;const blk=`<label class="l">مرتبطة بهدف</label><select id="gh_goal" class="f"><option value="">— لا —</option>${A1.map(a=>`<option value="${a.id}" ${S.habGoal===a.id?'selected':''}>${esc(a.t)}</option>`).join('')}</select>${gsAI('habit','habits')}`;
 x.insertAdjacentHTML('afterend',blk);const sel=$('#gh_goal');if(sel)sel.addEventListener('change',()=>{S.habGoal=sel.value;delete S.gsAI['habit:habits']})}}
{const _hs=A.gr_habsave;A.gr_habsave=function(d){const gid=($('#gh_goal')||{}).value||'',t=($('#gh_t')||{}).value||'';const G=grSt(),before=G.habits.length;_hs(d);let h=d.id?G.habits.find(x=>x.id===d.id):(G.habits.length>before?G.habits[G.habits.length-1]:null);if(h&&t.trim()){h.goal=gid;grSave()}S.habGoal=''}}
Object.assign(A,{
 gs_ai:d=>gsAsk(d.k,d.f),
 gs_ais:d=>{const R=S.gsAI[d.k+':'+d.f];if(!R||!R.sugg)return;gsApply(d.k,d.f,R.sugg[+d.i]||'')},
 gs_better:d=>{const R=S.gsAI[d.k+':review'];if(!R||!R.better)return;const e=$('#gw_t');if(S.gw){gwRead();S.gw.t=R.better;toast('✓ عُدّلت صياغة الهدف');if(e)e.value=R.better}},
 gw_val:d=>{gwRead();const D=S.gw;D.vals=D.vals||[];const i=D.vals.indexOf(d.v);if(i<0)D.vals.push(d.v);else D.vals.splice(i,1);document.querySelectorAll('#sheet [data-act=gw_val]').forEach(b=>b.classList.toggle('on',D.vals.includes(b.dataset.v)))},
 vs_val:d=>{vsRead();const V=vsSt(),i=V.values.findIndex(x=>x.v===d.v);if(i>=0)V.values.splice(i,1);else{if(V.values.length>=7){toast('القيم الجوهرية 7 على الأكثر');return}V.values.push({v:d.v,b:''})}render()},
 vs_valadd:()=>{const e=$('#vs_vn'),v=(e&&e.value||'').trim();if(!v)return;vsRead();const V=vsSt();if(V.values.length>=7){toast('القيم الجوهرية 7 على الأكثر');return}if(!V.values.some(x=>x.v===v))V.values.push({v,b:''});render()},
 vs_valdel:d=>{vsRead();vsSt().values.splice(+d.i,1);render()},
 vs_roledel:d=>{vsRead();vsSt().roles.splice(+d.i,1);render()},
 vs_save:()=>{vsRead();const V=vsSt();V.upd=new Date().toISOString();grSave();toast('✓ حُفظت');render()},
 vs_acceptc:()=>{const C=gcSess();if(!C||!C.res||!C.res.vis)return;const V=vsSt(),R=C.res.vis;if(R.vision)V.vision=R.vision;if(R.mission)V.mission=R.mission;if(R.values&&R.values.length)V.values=R.values.slice(0,7);if(R.roles&&R.roles.length)V.roles=[...new Set(V.roles.concat(R.roles))];V.upd=new Date().toISOString();C.res.saved=1;grSave();closeSheet();S.tab='grow';S.grSec='vis';render();toast('✓ اعتُمدت الرؤية والرسالة والقيم')},
 hab_fromgoal:d=>{const A1=grSt().goals.filter(g=>g.st!=='done'&&g.st!=='drop');if(d&&d.id){S.habGoal=d.id;delete S.gsAI['habit:habits'];sheetHabit('');return}
  if(!A1.length){toast('ابنِ هدفاً أولاً، أو أضف عادة مستقلة');return}openSheet(`<div class="hd"><h2>🎯 من أي هدف؟</h2><button class="ib" data-act="close">${ic('x')}</button></div>${A1.map(g=>`<button class="grrow" data-act="hab_fromgoal" data-id="${g.id}"><span class="gri">🎯</span><span class="grt"><b>${esc(g.t)}</b><small>${esc(g.area||'')}</small></span></button>`).join('')}`)}});
/* قسم الرؤية في النمو الشخصي، ورسالتي في أعلى اللوحة */
GR_SECS.unshift(['vis','🧭','الرؤية والرسالة والقيم',()=>{const V=grSt().vis||{};return V.mission?'رسالتي: '+V.mission.slice(0,40)+(V.mission.length>40?'…':''):(V.values||[]).length?(V.values.length+' قيم جوهرية'):'الاتجاه الذي تُبنى عليه الأهداف والعادات'}]);
{const _vg=vGrow;vGrow=function(){if(S.grSec==='vis')return `<div class="sthd"><button class="ib" data-act="gr_sec" data-p="">${ic('chev')}</button><h2>🧭 الرؤية والرسالة والقيم</h2></div>${grVis()}`;return _vg()}}
{const _d=grDash;grDash=function(){const h=_d(),V=grSt().vis||{};if(!V.mission&&!V.vision){const m='<div class="sec">🌱 النمو الشخصي</div>',i=h.indexOf(m);return i<0?h:h.slice(0,i+m.length)+`<button class="card vsdash vs0" data-act="gr_sec" data-p="vis"><small>🧭 ابدأ من هنا</small><b>اكتب رؤيتك ورسالتك وقيمك، فعليها تُبنى أهدافك وعاداتك</b></button>`+h.slice(i+m.length)}const card=`<button class="card vsdash" data-act="gr_sec" data-p="vis"><small>🧭 ${V.mission?'رسالتي':'رؤيتي'}</small><b>${esc((V.mission||V.vision).slice(0,160))}</b>${(V.values||[]).length?`<span>${V.values.slice(0,5).map(x=>`<i>${esc(x.v)}</i>`).join('')}</span>`:''}</button>`;const m='<div class="sec">🌱 النمو الشخصي</div>',i=h.indexOf(m);return i<0?h:h.slice(0,i+m.length)+card+h.slice(i+m.length)}}
/* في عرض الهدف: قيمه، وزر «ابنِ منه عادة» */
{const _v=sheetGoalView;sheetGoalView=function(id){_v(id);const g=grSt().goals.find(x=>x.id===id);if(!g)return;const H=grSt().habits.filter(h=>!h.arch&&h.goal===id);
 const ex=`<div class="card"><div class="grct"><b>🔁 عادات تخدم هذا الهدف</b></div>${(g.vals||[]).length?`<small class="muted">يخدم: ${g.vals.map(esc).join('، ')}</small>`:''}${H.map(h=>`<div class="grplan">🔁 ${esc(h.t)}${h.cue?' · بعد أن '+esc(h.cue):''}</div>`).join('')||'<small class="muted">لا عادة بعد. العادة الصغيرة الدائمة تحمل الهدف إلى آخره.</small>'}<button class="btn g w" style="margin-top:8px" data-act="hab_fromgoal" data-id="${id}">＋ ابنِ منه عادة</button></div>`;
 const b=$('#sheet .btn[data-act=gr_goaledit]');if(b)b.insertAdjacentHTML('beforebegin',ex)}}
/* المراجعة الأسبوعية: تبدأ بمتابعة الأهداف (مسار GROW الأسبوعي) */
{const _r=grRev;grRev=function(){const G=grSt(),A1=G.goals.filter(g=>g.st!=='done'&&g.st!=='drop');if(!A1.length)return _r();const due=A1.filter(gsChkDue);
 return `<div class="card gshab"><b>📈 أهدافك هذا الأسبوع</b><small class="muted">${due.length?due.length+' هدف حان موعد متابعته.':'تابعتَ أهدافك هذا الأسبوع.'} المتابعة المدوّنة من أقوى ما يرفع فرص البلوغ.</small>
  ${A1.map(g=>{const c=(g.chk||[])[0];return `<button class="grrow" data-act="gs_chk" data-id="${g.id}"><span class="gri">${gsChkDue(g)?'⏳':'✓'}</span><span class="grt"><b>${esc(g.t)}</b><small>${c?'آخر متابعة: '+c.p+'%':'لم تتابعه بعد'}</small></span><span class="sech">${ic('chev')}</span></button>`}).join('')}
  <button class="btn s w" data-act="gc_start" data-k="review">🧑‍🏫 تابعها مع الكوتش في جلسة واحدة</button></div>`+_r()}}
