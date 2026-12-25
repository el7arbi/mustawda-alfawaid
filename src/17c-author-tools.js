/* 2.56: أدوات كوتش التأليف الأربع (طلب يحيى 25 ديسمبر 2026)، كلها على أقوى نموذج وبمرجعية خبرة مشتركة في api/ai.js (AU_EXPERT):
   أ) مراجعة المسودة: تحسين «مراجعة المشرف» نفسها (مسودة من المشروع أو نص ملصق، وتركيز، ونوع النص)،
   ب) بناء المخطط: تحسين «الخطة والفهرس» نفسها (مقصد التأليف، والقارئ، والوعد، والفكرة المركزية)،
   ج) خطة الإنجاز بمواعيد (auplan)، د) جلسة «أنا عالق» (austuck).
   أ وب أداة واحدة في الكوتش وفي صفحة المشروع، فلا تكرار. */
const AU_PURP=['اختراع معدوم','جمع مفترق','تكميل ناقص','تفصيل مجمل','تهذيب مطوّل','ترتيب مخلّط','تعيين مبهم','تبيين خطأ'];
const AU_KIND=['كتاب علمي','كتاب ثقافي للقارئ العام','بحث محكّم','رسالة جامعية','كتيب أو دليل عملي','سلسلة مقالات'];
const auDt=d=>{try{return new Date(d+'T12:00').toLocaleDateString('ar-AE-u-nu-latn',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
function auGo(pr){if(pr&&AU.k!==pr.k){AU.k=pr.k;AU.out=''}return pr}
function auTL(k){const W=auW();W.tl=W.tl||{};return W.tl[k]||null}
function auTLNext(pr){const T=pr&&auTL(pr.k);return T&&T.ms?T.ms.find(m=>!m.ok)||null:null}
function auPace(){const w0=auWk0();let w=0,n=0;for(let i=1;i<=4;i++){const L=auLogSum(w0-i*7*DAY,w0-(i-1)*7*DAY);w+=L.w;n+=L.n}return {w:Math.round(w/4),n:Math.round(n/4*10)/10}}
function auToolsHTML(pr){const n=auTLNext(pr),td=ymd(Date.now());
 return `${n?`<button type="button" class="autln ${n.d<td?'late':''}" data-act="auc_t" data-k="tl"><small>🗓 المحطة القادمة · حتى ${esc(auDt(n.d))}${n.d<td?' · متأخرة':''}</small><b>${esc(n.t)}</b>${n.words?`<small><bdi dir="ltr">${n.words.toLocaleString('en-US')}</bdi> كلمة</small>`:''}</button>`:''}
 <div class="autools">${[['rev','📝','راجع مسودتي'],['out','🗺️','ابنِ المخطط'],['tl','🗓','خطة الإنجاز'],['stk','🆘','أنا عالق']].map(([k,e,t])=>`<button type="button" data-act="auc_t" data-k="${k}"><span>${e}</span>${t}</button>`).join('')}</div>`}
{const _c=auCoachCard;auCoachCard=function(){let h=_c.apply(this,arguments);try{const W=auW(),w0=auWk0(),wk=auLogSum(w0,w0+7*DAY);h=h.replace('<div class="card aucoach">',`<div class="card aucoach" data-sdfk="au:coach" data-sdfd="0" data-sdfs="${wk.w.toLocaleString('en-US')} / ${W.tgt.toLocaleString('en-US')} كلمة هذا الأسبوع">`)}catch(e){}const i=h.indexOf('<div class="row" style="gap:6px;margin-top:6px">');return i<0?h:h.slice(0,i)+auToolsHTML(auCurPr())+h.slice(i)}}

/* أ) مراجعة المسودة */
auReviewSheet=function(pr){if(!pr)return;if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}auGo(pr);S.auFc='';
 const D=auItems(pr).filter(i=>/المسودات/.test(i.topic||'')).sort((a,b)=>(+b.created||0)-(+a.created||0));
 openSheet(`<div class="hd"><h2>📝 مراجعة المسودة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">بعين مشرف أكاديمي ومحرر خبير على أقوى نموذج: ما أحسنت فيه، والبنية، والحجة، والتوثيق، والأسلوب، وتعديلات مرتبة بالأولوية، وتعديل واحد تبدأ به. في «${esc(pr.p)}».</small>
 <label class="l">المسودة</label><select class="f" id="au_dr">${D.map(i=>`<option value="${i.id}">${esc((i.title||autoTitle(i.text)).slice(0,90))}</option>`).join('')}<option value="_paste">✍️ نص ألصقه هنا</option></select>
 <textarea id="au_px" class="f" rows="7" placeholder="الصق النص الذي تريد مراجعته" style="display:${D.length?'none':'block'};margin-top:8px"></textarea>
 <label class="l">ركّز على</label><div class="lpchips" id="au_fc">${[['','الكل'],['st','البنية'],['arg','الحجة'],['sty','الأسلوب'],['doc','التوثيق']].map(([v,t],j)=>`<button type="button" class="chip ${j?'':'on'}" data-act="au_fc" data-v="${v}">${t}</button>`).join('')}</div>
 <label class="l">نوع النص</label><select class="f" id="au_kd">${['فصل','مبحث','مقال','بحث محكّم','مقدمة','خاتمة'].map(x=>`<option>${x}</option>`).join('')}</select>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_rgo">${ic('spark')} راجِع</button>`)};
/* كان اسم auReview مشتركاً بين مراجعة المسودة (17) ومراجعة الأسبوع في الكوتش (17b)، فغلب الثاني وصار زر «راجِع» يشغّل مراجعة الأسبوع. فُصل الاسمان في 2.56 */
async function auDraftReview(){const pr=auCur();if(!pr)return;const v=($('#au_dr')||{}).value,px=(($('#au_px')||{}).value||'').trim(),it=v&&v!=='_paste'?S.items.find(i=>i.id===v):null,text=it?it.text:px;
 if(!text||auWords(text)<30){toast('النص قصير، أضف 30 كلمة على الأقل');return}
 const focus=S.auFc||'',kind=($('#au_kd')||{}).value||'فصل',title=it?(it.title||autoTitle(it.text)):'نص ملصق: '+autoTitle(px).slice(0,60);closeSheet();AU.out='';AU.busy='يراجع: '+title+'…';render();window.scrollTo(0,0);
 try{const t=await ai('auth',{step:'review',name:pr.p,shelf:pr.sh,title,text,focus,kind});AU.out=t;auSave(pr,'review','مراجعة: '+title,t);const st=auSt(pr.k);if(it&&st.stage<5){st.stage=5;await prefsSave()}toast('حُفظت المراجعة في ملفات المشروع ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='au_dr'){const x=$('#au_px');if(x)x.style.display=e.target.value==='_paste'?'block':'none'}});

/* ب) بناء المخطط */
function sheetAuOutline(pr){if(!pr)return;if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}auGo(pr);const st=auSt(pr.k),o=st.out||{};
 openSheet(`<div class="hd"><h2>🗺️ بناء مخطط العمل</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">يبدأ من مقصد التأليف والقارئ والوعد، ثم الإشكالية والفهرس بوظيفة كل فصل، من فكرتك ومادة مكتبتك. ${st.plan?'يحلّ محل الخطة الحالية، وتبقى السابقة محفوظة في ملفات المشروع.':''}</small>
 <label class="l">نوع العمل</label><select class="f" id="auo_k">${AU_KIND.map(x=>`<option ${o.kind===x?'selected':''}>${x}</option>`).join('')}</select>
 <label class="l">مقصد التأليف</label><select class="f" id="auo_p"><option value="">اقترح عليّ الأنسب</option>${AU_PURP.map(x=>`<option ${o.purpose===x?'selected':''}>${x}</option>`).join('')}</select>
 <small class="muted">المعاني الثمانية التي يُصنَّف لها، كما نقلها القاسمي في «قواعد التحديث» عن أبي حيان.</small>
 <label class="l">القارئ</label><input class="f" id="auo_r" maxlength="160" placeholder="مثلاً: الموجهون الأسريون والقضاة والمحامون" value="${esc(o.reader||'')}">
 <label class="l">ماذا يخرج به القارئ؟</label><textarea class="f" id="auo_w" rows="2" maxlength="300" placeholder="في جملة أو جملتين">${esc(o.promise||'')}</textarea>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="auo_go">${ic('spark')} ابنِ المخطط</button>`)}
async function auOutlineGo(){const pr=auCur();if(!pr)return;const st=auSt(pr.k),v=id=>(($(id)||{}).value||'').trim();
 const o={kind:v('#auo_k'),purpose:v('#auo_p'),reader:v('#auo_r'),promise:v('#auo_w')};st.out=o;closeSheet();AU.out='';AU.busy='يبني المخطط…';render();window.scrollTo(0,0);
 try{const idea=auIdea(pr),mat=auMat(pr),L=mat.length?mat.slice(0,40):await auRetrieve(pr.p+' '+idea.slice(0,300),30);
  const t=await ai('auth',Object.assign({step:'plan',name:pr.p,shelf:pr.sh,idea,items:numbered(L,600)},o));const j=parseJSON(t);if(!j||!Array.isArray(j.chapters))throw new Error('لم يصل مخطط صالح، أعد المحاولة');
  st.plan=j;if(st.stage<1)st.stage=1;await prefsSave();
  const txt=`${j.title||pr.p}\n\n${j.purpose?'المقصد: '+j.purpose+'\n':''}${j.reader?'القارئ: '+j.reader+'\n':''}${j.promise?'الوعد: '+j.promise+'\n':''}${j.thesis?'الفكرة المركزية: '+j.thesis+'\n':''}\nالإشكالية: ${j.problem||''}\n\nالأهداف:\n${(j.goals||[]).map(g=>'- '+g).join('\n')}\n\nالمنهج: ${j.method||''}\n\nالفهرس:\n${j.chapters.map((c,n)=>`${n+1}. ${c.t}${c.why?'\n   (وظيفته: '+c.why+')':''}\n${(c.secs||[]).map(x=>'   - '+x).join('\n')}${c.need?'\n   (المادة المطلوبة: '+c.need+')':''}`).join('\n')}`;
  AU.out=txt;auSave(pr,'plan','الخطة والفهرس: '+pr.p,txt);toast('حُفظ المخطط في ملفات المشروع ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
{const _d=auDo;auDo=function(k){if(k==='plan')return sheetAuOutline(auCur());return _d.apply(this,arguments)}}

/* ج) خطة الإنجاز بمواعيد */
function sheetAuTL(pr){if(!pr)return;const W=auW(),T=auTL(pr.k),td=ymd(Date.now()),st=auSt(pr.k);
 if(T&&T.ms&&T.ms.length&&!S.auTLnew){const done=T.ms.filter(m=>m.ok).length;
  openSheet(`<div class="hd"><h2>🗓 خطة الإنجاز</h2><button class="ib" data-act="close">${ic('x')}</button></div>
  <small class="muted">«${esc(pr.p)}» · التسليم ${esc(auDt(T.dl))} · أنجزت ${done} من ${T.ms.length}</small>
  ${T.summary?`<p class="autlp">${esc(T.summary)}</p>`:''}${T.warn?`<div class="autlw">⚠️ ${esc(T.warn)}${T.dl2?' · الموعد الواقعي المقترح: '+esc(auDt(T.dl2)):''}</div>`:''}
  <div class="card autll">${T.ms.map((m,j)=>`<label class="autlr ${m.ok?'ok':''} ${!m.ok&&m.d<td?'late':''}"><input type="checkbox" data-act="auc_tlok" data-j="${j}" ${m.ok?'checked':''}><span><b>${esc(m.t)}</b><small>حتى ${esc(auDt(m.d))}${m.words?' · <bdi dir="ltr">'+m.words.toLocaleString('en-US')+'</bdi> كلمة':''}${m.dw?' · تمّ حين: '+esc(m.dw):''}</small></span></label>`).join('')}</div>
  ${T.first?`<div class="austep"><b>جلستك القادمة:</b><p>${esc(T.first)}</p><button class="btn w augo" data-act="auc_sess" data-k="${esc(pr.k)}" data-seed="${esc(T.first)}">✍️ ابدأ جلسة الآن</button></div>`:''}
  <button class="btn g w" style="margin-top:8px" data-act="auc_tlnew">🔄 أعد بناء الخطة</button>`);return}
 const P=auPace(),dl=T&&T.dl||ymd(Date.now()+90*DAY);
 openSheet(`<div class="hd"><h2>🗓 خطة الإنجاز</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">يقسّم الكوتش «${esc(pr.p)}» (المرحلة: ${AU_ST[st.stage]}${st.plan?'، وفيه '+(st.plan.chapters||[]).length+' فصول':''}) إلى محطات بمواعيد، على سرعتك الفعلية لا على الأمنية، مع هامش قبل الموعد.</small>
 <label class="l">موعد التسليم</label><input class="f" type="date" id="autl_d" dir="ltr" min="${td}" value="${esc(dl)}">
 <div class="row" style="gap:8px"><div style="flex:1"><label class="l">جلسات في الأسبوع</label><input class="f" type="number" id="autl_s" min="1" max="14" inputmode="numeric" value="${T&&T.spw||5}"></div><div style="flex:1"><label class="l">مدة الجلسة (دقائق)</label><input class="f" type="number" id="autl_m" min="10" max="240" inputmode="numeric" value="${T&&T.mins||W.mins}"></div></div>
 <label class="l">الحجم المتوقع بالكلمات (اختياري)</label><input class="f" type="number" id="autl_w" min="0" inputmode="numeric" placeholder="مثلاً 60000" value="${T&&T.total||''}">
 <label class="l">ملاحظة للكوتش (اختياري)</label><input class="f" id="autl_n" maxlength="300" placeholder="مثلاً: لقاء المشرف في فبراير" value="${esc(T&&T.note||'')}">
 <small class="muted">سرعتك في آخر أربعة أسابيع: <bdi dir="ltr">${P.w.toLocaleString('en-US')}</bdi> كلمة و${P.n} جلسة في الأسبوع.</small>
 <button class="btn ai w" style="width:100%;margin-top:12px" id="autl_go" data-act="auc_tlgo" ${S.auTLBusy?'disabled':''}>${S.auTLBusy?'يبني الخطة…':ic('spark')+' ابنِ الخطة'}</button>`)}
async function auTLGo(){const pr=auCurPr();if(!pr)return;if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}if(S.auTLBusy)return;
 const td=ymd(Date.now()),dl=(($('#autl_d')||{}).value||''),spw=Math.max(1,Math.min(14,+(($('#autl_s')||{}).value)||5)),mins=Math.max(10,Math.min(240,+(($('#autl_m')||{}).value)||25)),total=Math.max(0,+(($('#autl_w')||{}).value)||0),note=(($('#autl_n')||{}).value||'').trim();
 if(!/^\d{4}-\d\d-\d\d$/.test(dl)||dl<=td){toast('اختر موعد تسليم بعد اليوم');return}
 S.auTLBusy=1;const b=$('#autl_go');if(b){b.disabled=true;b.textContent='يبني الخطة…'}
 try{const st=auSt(pr.k),j=await aiJ('auplan',{p:pr.p,stage:AU_ST[st.stage],chapters:(st.plan&&st.plan.chapters||[]).map(c=>c.t),today:td,dl,spw,mins,total,pace:auPace(),note});
  if(!j.ms||!j.ms.length)throw new Error('لم تصل خطة صالحة، أعد المحاولة');const W=auW();W.tl=W.tl||{};W.tl[pr.k]={at:Date.now(),dl,spw,mins,total,note,summary:j.summary||'',warn:j.warn||'',dl2:j.dl2||'',first:j.first||'',ms:j.ms.map(m=>Object.assign({},m,{ok:0}))};
  await prefsSave();S.auTLnew=0;S.auTLBusy=0;if($('#autl_d'))sheetAuTL(pr);render();toast('✓ خطة الإنجاز جاهزة')}catch(e){S.auTLBusy=0;toast('تعذّر: '+(e.message||e));if($('#autl_d'))sheetAuTL(pr)}}

/* د) أنا عالق */
function sheetAuStk(){const pr=auCurPr();if(!pr)return;const K=S.auStk=S.auStk&&S.auStk.k===pr.k?S.auStk:{k:pr.k,msgs:[{r:'c',t:'يا يحيى، ما الذي يوقفك الآن؟ صِفه في جملة كما يخطر لك، ولو كان «لا أعرف من أين أبدأ».'}],step:''};
 openSheet(`<div class="hd"><h2>🆘 أنا عالق</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">حوار قصير مع الكوتش في «${esc(pr.p)}»: يشخّص سبب التعثّر، ثم يعطيك خطوة تبدأ الآن في عشر دقائق.</small>
 <div class="austk">${K.msgs.map(m=>`<div class="aum ${m.r}">${esc(m.t)}</div>`).join('')}${K.busy?'<div class="aum c">… يكتب</div>':''}</div>
 ${K.step?`<div class="austep"><b>خطوتك الآن (10 دقائق):</b><p>${esc(K.step)}</p><button class="btn w augo" data-act="auc_stkgo">✍️ ابدأ الآن 10 دقائق</button></div>`:''}
 <textarea class="f" id="austk_q" rows="2" maxlength="800" placeholder="اكتب هنا…"></textarea>
 <div class="row" style="gap:8px;margin-top:6px;align-items:center"><button class="btn ai" style="flex:1" data-act="auc_stksend" ${K.busy?'disabled':''}>أرسل</button><button class="lnk" data-act="auc_stkrst">ابدأ من جديد</button></div>`);
 const L=$('#sheet .austk');if(L)L.scrollTop=L.scrollHeight}
async function auStkSend(){const pr=auCurPr(),K=S.auStk;if(!pr||!K||K.busy)return;if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}const q=(($('#austk_q')||{}).value||'').trim();if(!q){toast('اكتب ما يوقفك');return}
 K.msgs.push({r:'u',t:q});K.busy=1;sheetAuStk();
 try{const st=auSt(pr.k),w0=auWk0(),j=await aiJ('austuck',{p:pr.p,stage:AU_ST[st.stage],chapters:(st.plan&&st.plan.chapters||[]).map(c=>c.t),week:auLogSum(w0,w0+7*DAY).w,msgs:K.msgs});K.msgs.push({r:'c',t:j.a||'…'});if(j.step)K.step=j.step}
 catch(e){K.msgs.push({r:'c',t:'تعذّر الوصول إلى الكوتش: '+(e.message||e)})}
 K.busy=0;if($('#sheet .austk'))sheetAuStk()}

Object.assign(A,{
 auc_t:d=>{const pr=auCurPr();if(!pr){toast('أضف مشروعاً في «'+AUTH_LIB+'» أولاً');return}
  if(d.k==='rev')return auReviewSheet(pr);if(d.k==='out')return sheetAuOutline(pr);if(d.k==='tl'){S.auTLnew=0;return sheetAuTL(pr)}if(d.k==='stk')return sheetAuStk()},
 au_fc:(d,el)=>{S.auFc=d.v||'';document.querySelectorAll('#au_fc .chip').forEach(b=>b.classList.toggle('on',b===el))},
 au_rgo:()=>auDraftReview(),
 auo_go:()=>auOutlineGo(),
 auc_tl:()=>{const pr=auCurPr();if(pr){S.auTLnew=0;sheetAuTL(pr)}},
 auc_tlnew:()=>{S.auTLnew=1;sheetAuTL(auCurPr())},
 auc_tlgo:()=>auTLGo(),
 auc_tlok:d=>{const pr=auCurPr(),T=pr&&auTL(pr.k);if(!T)return;const m=T.ms[+d.j];if(!m)return;m.ok=m.ok?0:Date.now();prefsSave();sheetAuTL(pr);render();if(m.ok)toast(T.ms.every(x=>x.ok)?'🎉 أتممت محطات الخطة كلها':'✓ أُنجزت المحطة')},
 auc_stksend:()=>auStkSend(),
 auc_stkrst:()=>{S.auStk=null;sheetAuStk()},
 auc_stkgo:()=>{const pr=auCurPr(),K=S.auStk;if(!pr||!K)return;auSessOpen({k:pr.k,seed:K.step});if(AUS){AUS.min=10;auSessTick();document.querySelectorAll('#sheet [data-act=aus_min]').forEach(b=>b.classList.remove('on'))}}});
