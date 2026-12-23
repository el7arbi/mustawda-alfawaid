/* الصحة ضمن «النمو الشخصي» (v2.32): الوزن، والنوم، والرياضة والخطوات، والأدوية (تظهر بعد فتح الرفوف الخاصة)،
   والربط بـ«صحة أبل» عبر اختصار آيفون يومي يرسل إلى hl_add برمز سري خاص بالصحة. */
const HL_EV={sleep:'يُوصى للبالغين بالنوم 7 ساعات فأكثر بانتظام (الأكاديمية الأمريكية لطب النوم وجمعية أبحاث النوم، 2015).',
 ex:'يُوصى للبالغين بـ150–300 دقيقة أسبوعياً من النشاط المعتدل، مع تمارين تقوية العضلات يومين أو أكثر (منظمة الصحة العالمية، 2020).',
 steps:'انخفض خطر الوفاة مع زيادة الخطوات حتى نحو 8,000–10,000 خطوة يومياً لمن دون الستين، و6,000–8,000 لمن فوقها (Paluch et al., 2022، 15 دراسة).'};
const HL_EXT=[['🚶','مشي'],['🏃','جري'],['🏊','سباحة'],['🚴','دراجة'],['🏋️','تمارين قوة'],['🧘','إطالة'],['⚽','رياضة جماعية'],['💪','أخرى']];
function hlSt(){const G=grSt();G.hl=G.hl||{};const H=G.hl;H.cfg=H.cfg||{};{const D={h:'',wT:'',sleepT:7,stepsT:8000,exT:150,wDay:5,wH:8,sleepAl:true,wRem:true,medRem:false};for(const k in D)if(!(k in H.cfg))H.cfg[k]=D[k]}H.w=H.w||[];H.days=H.days||{};H.meds=H.meds||[];H.mlog=H.mlog||{};return H}
function hlDay(d){const H=hlSt(),k=d||grD();H.days[k]=H.days[k]||{};return H.days[k]}
const hlN=(v,f=1)=>v==null||v===''?'—':Number(v).toLocaleString('en-US',{maximumFractionDigits:f});
function hlLastW(){const W=hlSt().w;return W.length?W.slice().sort((a,b)=>a.d<b.d?1:-1)[0]:null}
function hlWAgo(days){const t=grD(Date.now()-days*DAY),W=hlSt().w.filter(x=>x.d<=t).sort((a,b)=>a.d<b.d?1:-1);return W[0]||null}
function hlWeek(k){const H=hlSt();let s=0,n=0;for(let i=0;i<7;i++){const D=H.days[grD(Date.now()-i*DAY)];if(D&&D[k]!=null&&D[k]!==''){s+=+D[k];n++}}return {s,n,avg:n?s/n:null}}
function hlSub(){const w=hlLastW(),s=hlDay(grD(Date.now()-DAY)).sleep??hlDay().sleep;return [w?hlN(w.kg)+' كغ':'',s!=null?'نوم '+hlN(s)+' س':'',VAULT.open&&hlSt().meds.length?hlSt().meds.filter(m=>m.on!==false).length+' دواء':''].filter(Boolean).join(' · ')||'الوزن والنوم والرياضة والأدوية'}
/* الأدوية المستحقة اليوم */
function hlDoses(t){const H=hlSt(),d=grD(t),L=H.mlog[d]||{},out=[];H.meds.filter(m=>m.on!==false&&grDue(m,t)).forEach(m=>(m.times&&m.times.length?m.times:['']).forEach(tm=>out.push({m,tm,k:m.id+'@'+tm,done:!!L[m.id+'@'+tm]})));return out.sort((a,b)=>a.tm<b.tm?-1:1)}
const hlOn=()=>!!grSt().cfg.hlOn;
function hlMini(){if(!hlOn())return '';const H=hlSt(),y=hlDay(grD(Date.now()-DAY)),td=hlDay(),w=hlLastW(),ds=VAULT.open?hlDoses(Date.now()):[],sl=td.sleep??y.sleep;
 return `<div class="card"><div class="grct"><b>💚 الصحة</b><button class="grlnk" data-act="gr_sec" data-p="hl">الكل</button></div>
 <div class="hlq"><button data-act="hl_log" data-k="sleep"><span>😴</span><b>${hlN(sl)}</b><small>ساعات النوم</small></button><button data-act="hl_log" data-k="steps"><span>👣</span><b>${hlN(td.steps??y.steps,0)}</b><small>خطوة</small></button><button data-act="hl_log" data-k="ex"><span>🏃</span><b>${hlN(hlWeek('ex').s,0)}</b><small>دقيقة هذا الأسبوع</small></button><button data-act="hl_log" data-k="w"><span>⚖️</span><b>${w?hlN(w.kg):'—'}</b><small>الوزن</small></button></div>
 ${ds.length?`<div class="hlmeds">${ds.map(x=>`<button class="grrow ${x.done?'ok':''}" data-act="hl_md" data-k="${esc(x.k)}"><span class="gri">💊</span><span class="grt"><b>${esc(x.m.t)}</b><small>${esc([x.tm,x.m.dose].filter(Boolean).join(' · '))}</small></span><span class="grchk">${x.done?'✓':''}</span></button>`).join('')}</div>`:''}</div>`}
/* رسم الوزن */
function hlSpark(){const W=hlSt().w.filter(x=>x.d>=grD(Date.now()-120*DAY)).sort((a,b)=>a.d<b.d?-1:1);if(W.length<2)return '';
 const v=W.map(x=>+x.kg),mn=Math.min(...v),mx=Math.max(...v),r=Math.max(.5,mx-mn),t0=Date.parse(W[0].d),t1=Date.parse(W[W.length-1].d)||t0+1,X=d=>8+((Date.parse(d)-t0)/Math.max(1,t1-t0))*284,Y=k=>62-((k-mn)/r)*50;
 const pts=W.map(x=>X(x.d).toFixed(1)+','+Y(+x.kg).toFixed(1)).join(' ');
 return `<svg class="hlsp" viewBox="0 0 300 70" preserveAspectRatio="none" dir="ltr"><polyline points="${pts}" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${W.map(x=>`<circle cx="${X(x.d).toFixed(1)}" cy="${Y(+x.kg).toFixed(1)}" r="2.6" fill="var(--primary)"/>`).join('')}</svg><div class="kv" dir="ltr" style="border:0;font-size:12px"><span>${esc(ymdAr(new Date(W[0].d+'T12:00')))}</span><span>${esc(ymdAr(new Date(W[W.length-1].d+'T12:00')))}</span></div>`}
function hlBars(k,tgt,unit){const H=hlSt(),D=[...Array(7)].map((_,i)=>Date.now()-(6-i)*DAY),v=D.map(t=>{const x=H.days[grD(t)];return x&&x[k]!=null&&x[k]!==''?+x[k]:null}),mx=Math.max(tgt*1.25,...v.filter(x=>x!=null));
 return `<div class="hlbars">${D.map((t,i)=>`<div><span style="height:${v[i]==null?0:Math.max(4,v[i]/mx*100)}%" class="${v[i]!=null&&v[i]>=tgt?'ok':''}"></span><small>${new Date(t).toLocaleDateString('ar-AE',{weekday:'narrow'})}</small></div>`).join('')}<i style="bottom:calc(${tgt/mx*100}% + 18px)"></i></div><small class="muted">الخط: هدفك ${hlN(tgt)} ${unit}</small>`}
function grHl(){const H=hlSt(),C=H.cfg,w=hlLastW(),w30=hlWAgo(30),sl=hlWeek('sleep'),st=hlWeek('steps'),ex=hlWeek('ex'),bmi=w&&+C.h?(+w.kg/Math.pow(+C.h/100,2)):null;
 const wc=`<div class="card"><div class="grct"><b>⚖️ الوزن</b><button class="grlnk" data-act="hl_log" data-k="w">＋ وزن اليوم</button></div>
  <div class="grstats"><div><b>${w?hlN(w.kg):'—'}</b><small>آخر وزن (كغ)</small></div><div><b dir="ltr">${w&&w30&&w30!==w?(w.kg-w30.kg>0?'+':'')+hlN(w.kg-w30.kg):'—'}</b><small>خلال 30 يوماً</small></div><div><b dir="ltr">${C.wT&&w?(w.kg-C.wT>0?'+':'')+hlN(w.kg-C.wT):'—'}</b><small>عن الهدف</small></div><div><b>${bmi?hlN(bmi):'—'}</b><small>مؤشر الكتلة</small></div></div>
  ${hlSpark()||'<div class="spnote">سجّل وزنك مرة في الأسبوع لترى المنحنى.</div>'}</div>`;
 const sc=`<div class="card"><div class="grct"><b>😴 النوم</b><button class="grlnk" data-act="hl_log" data-k="sleep">＋ نوم الليلة</button></div>
  <div class="kv"><span>متوسط آخر 7 أيام</span><span>${sl.avg==null?'—':hlN(sl.avg)+' ساعات'}</span></div>${hlBars('sleep',+C.sleepT||7,'ساعات')}<p class="grev">📚 ${esc(HL_EV.sleep)}</p></div>`;
 const xc=`<div class="card"><div class="grct"><b>🏃 الرياضة والخطوات</b><button class="grlnk" data-act="hl_log" data-k="ex">＋ تمرين</button></div>
  <div class="kv"><span>نشاط هذا الأسبوع</span><span>${hlN(ex.s,0)} من ${hlN(C.exT,0)} دقيقة</span></div>${grBar(ex.s*100/(+C.exT||150))}
  <div class="kv"><span>متوسط الخطوات</span><span>${st.avg==null?'—':hlN(st.avg,0)} من ${hlN(C.stepsT,0)}</span><button class="grlnk" data-act="hl_log" data-k="steps">＋</button></div>${hlBars('steps',+C.stepsT||8000,'خطوة')}
  ${(()=>{const L=[];for(let i=0;i<7;i++){(hlDay(grD(Date.now()-i*DAY)).wk||[]).forEach(x=>L.push([i,x]))}return L.length?`<div class="hlwk">${L.slice(0,6).map(([i,x])=>`<span>${esc(x.e||'💪')} ${esc(x.t)} · ${hlN(x.min,0)} د${i?'':' · اليوم'}</span>`).join('')}</div>`:''})()}
  <p class="grev">📚 ${esc(HL_EV.ex)} ${esc(HL_EV.steps)}</p></div>`;
 const mc=VAULT.open?`<div class="card"><div class="grct"><b>💊 الأدوية</b><button class="grlnk" data-act="hl_med" data-id="">＋ دواء</button></div>
  ${hlDoses(Date.now()).map(x=>`<button class="grrow ${x.done?'ok':''}" data-act="hl_md" data-k="${esc(x.k)}"><span class="gri">💊</span><span class="grt"><b>${esc(x.m.t)}</b><small>${esc([x.tm,x.m.dose].filter(Boolean).join(' · '))}</small></span><span class="grchk">${x.done?'✓':''}</span></button>`).join('')||'<div class="spnote">لا جرعات اليوم.</div>'}
  ${H.meds.length?`<details class="chg"><summary><span class="cht"><b>قائمة الأدوية (${H.meds.length})</b></span></summary>${H.meds.map(m=>`<div class="kv"><span>${m.on===false?'⏸ ':''}${esc(m.t)}${m.dose?' · '+esc(m.dose):''}<small class="muted"> ${esc((m.times||[]).join('، '))}</small></span><button class="grlnk" data-act="hl_med" data-id="${m.id}">تعديل</button></div>`).join('')}</details>`:''}
  <p class="spnote">تصل تنبيهات الأدوية في وقتها حتى في ساعات الهدوء، بعبارة عامة لا تذكر اسم الدواء. والتطبيق يذكّر ولا يغني عن إرشاد الطبيب أو الصيدلي.</p></div>`
 :`<div class="card"><b>💊 الأدوية</b><div class="spnote">مقفلة مع الرفوف الخاصة، فلا تظهر إلا بعد فتحها بالرمز.</div><button class="btn g" data-act="vault_open">🔓 افتح بالرمز</button></div>`;
 return `${hlLinkCard()}${wc}${sc}${xc}${mc}<button class="btn g w" data-act="hl_cfg">⚙ أهداف الصحة والتذكيرات</button>`}
/* التسجيل السريع */
function sheetHlLog(k){const H=hlSt(),C=H.cfg,d=grD(),y=grD(Date.now()-DAY);
 const head=(e,t)=>`<div class="hd"><h2>${e} ${t}</h2><button class="ib" data-act="close">${ic('x')}</button></div>`;
 const big=(arr,act,extra,on)=>`<div class="grbig">${arr.map(([v,l])=>`<button class="${on!=null&&+v===+on?'pri':''}" data-act="${act}" data-v="${v}"${extra||''}><b>${l}</b></button>`).join('')}</div>`;
 if(k==='w'){const w=hlLastW(),b=w?+w.kg:80;openSheet(`${head('⚖️','وزن اليوم')}${big([-1,-.5,-.2,0,.2,.5,1].map(x=>[(b+x).toFixed(1),(b+x).toFixed(1)]),'hl_set',' data-k="w"',w?b.toFixed(1):null)}
  <label class="l">أو اكتب الوزن (كغ)</label><div class="row" style="gap:8px"><input id="hl_v" class="f" type="number" step="0.1" inputmode="decimal" value="${w?w.kg:''}" style="flex:1"><button class="btn" data-act="hl_setv" data-k="w">سجّل</button></div><p class="spnote">الأدق: الوزن صباحاً بعد الاستيقاظ وقبل الأكل، بالميزان نفسه.</p>`);return}
 if(k==='sleep'){const cur=hlDay(d).sleep;openSheet(`${head('😴','نوم الليلة الماضية')}${big([5,5.5,6,6.5,7,7.5,8,8.5,9].map(x=>[x,x+' س']),'hl_set',' data-k="sleep"',cur)}
  <label class="l">أو من وقت النوم إلى وقت الاستيقاظ</label><div class="row" style="gap:8px"><input id="hl_s1" type="time" class="f" value="23:00"><input id="hl_s2" type="time" class="f" value="06:30"><button class="btn" data-act="hl_sleept">سجّل</button></div>${cur!=null?`<p class="spnote">المسجّل الآن: ${hlN(cur)} ساعات.</p>`:''}`);return}
 if(k==='steps'){const cur=hlDay(d).steps;openSheet(`${head('👣','خطوات اليوم')}${big([2000,4000,6000,8000,10000,12000].map(x=>[x,x.toLocaleString('en-US')]),'hl_set',' data-k="steps"')}
  <label class="l">أو اكتب العدد</label><div class="row" style="gap:8px"><input id="hl_v" class="f" type="number" inputmode="numeric" value="${cur??''}" style="flex:1"><button class="btn" data-act="hl_setv" data-k="steps">سجّل</button></div><p class="spnote">مع الربط بـ«صحة أبل» تصل الخطوات تلقائياً كل صباح.</p>`);return}
 if(k==='ex'){S.hlEx=S.hlEx||HL_EXT[0];openSheet(`${head('🏃','تمرين')}<div class="grchips">${HL_EXT.map((x,i)=>`<button class="grchip ${S.hlEx[1]===x[1]?'on':''}" data-act="hl_ext" data-i="${i}">${x[0]} ${esc(x[1])}</button>`).join('')}</div>
  <label class="l">المدة</label>${big([10,15,20,30,45,60,90].map(x=>[x,x+' دقيقة']),'hl_ex')}
  <label class="l">أو اكتب الدقائق</label><div class="row" style="gap:8px"><input id="hl_v" class="f" type="number" inputmode="numeric" style="flex:1"><button class="btn" data-act="hl_exv">سجّل</button></div>`);return}}
function hlSave(){grSave();render()}
function sheetMed(id){const m=id?hlSt().meds.find(x=>x.id===id):{times:['08:00'],sc:'d',days:[0,1,2,3,4,5,6],on:true};if(!m)return;const wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 openSheet(`<div class="hd"><h2>💊 ${id?'تعديل الدواء':'دواء جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">الاسم</label><input id="md_t" class="f" value="${esc(m.t||'')}">
 <label class="l">الجرعة (اختياري)</label><input id="md_d" class="f" value="${esc(m.dose||'')}" placeholder="مثال: حبة واحدة بعد الأكل">
 <label class="l">مواعيد الجرعات</label><div id="md_tm">${(m.times||[]).map(t=>`<input type="time" class="f md_t" value="${esc(t)}" style="margin-bottom:6px">`).join('')}</div><button class="btn g sm" data-act="hl_mdt">＋ موعد آخر</button>
 <label class="l">الأيام</label><select id="md_sc" class="f">${['d','w'].map(k=>`<option value="${k}" ${m.sc===k?'selected':''}>${GR_SC[k]}</option>`).join('')}</select>
 <div class="grdays">${wd.map((n,i)=>`<label><input type="checkbox" class="md_wd" value="${i}" ${(m.days||[]).includes(i)?'checked':''}> ${n}</label>`).join('')}</div>
 <label class="pchk"><input type="checkbox" id="md_on" ${m.on!==false?'checked':''}> مستمر (أزل العلامة لإيقافه مؤقتاً)</label>
 <label class="l">ملاحظة (اختياري)</label><textarea id="md_n" class="f">${esc(m.note||'')}</textarea>
 <button class="btn w" data-act="hl_mdsave" data-id="${id||''}">✓ احفظ</button>${id?`<button class="btn g w" style="margin-top:8px" data-act="hl_mddel" data-id="${id}">حذف الدواء</button>`:''}`)}
function sheetHlCfg(){const C=hlSt().cfg,wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],n=(id,l,v,st)=>`<div style="flex:1"><label class="l">${l}</label><input id="${id}" type="number" ${st?`step="${st}"`:''} class="f" value="${esc(v??'')}" inputmode="decimal"></div>`;
 openSheet(`<div class="hd"><h2>⚙ أهداف الصحة والتذكيرات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="row" style="gap:8px">${n('hc_h','الطول (سم)',C.h)}${n('hc_wT','الوزن المستهدف (كغ)',C.wT,'0.1')}</div>
 <div class="row" style="gap:8px">${n('hc_sl','هدف النوم (ساعات)',C.sleepT,'0.5')}${n('hc_st','هدف الخطوات اليومي',C.stepsT)}</div>
 <div class="row" style="gap:8px">${n('hc_ex','هدف النشاط الأسبوعي (دقيقة)',C.exT)}</div>
 <label class="l">تذكير الوزن الأسبوعي</label><div class="row" style="gap:8px"><select id="hc_wd" class="f">${wd.map((x,i)=>`<option value="${i}" ${+C.wDay===i?'selected':''}>${x}</option>`).join('')}</select><select id="hc_wh" class="f">${[6,7,8,9,10].map(h=>`<option value="${h}" ${+C.wH===h?'selected':''}>${h}:00</option>`).join('')}</select></div>
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="hc_wr" ${C.wRem?'checked':''}> تذكير بالوزن مرة في الأسبوع</label>
 <label class="pchk"><input type="checkbox" id="hc_sa" ${C.sleepAl?'checked':''}> تنبيه إن قلّ نومي عن هدفي (بعد وصول بيانات «صحة أبل»)</label>
 <label class="pchk"><input type="checkbox" id="hc_mr" ${C.medRem?'checked':''}> تنبيهات مواعيد الأدوية</label>
 <button class="btn w" style="margin-top:10px" data-act="hl_cfgsave">✓ احفظ</button>`)}
/* الربط بصحة أبل */
var HLK={st:null,tok:''};
function hlLinkCard(){const s=HLK.st;return `<div class="card hllink"><div class="grct"><b>⌚ الربط بـ«صحة أبل»</b><button class="grlnk" data-act="hl_link">${s&&s.on?'الإعداد':'اربط الآن'}</button></div>
 <div class="spnote" style="margin-top:0">${s&&s.on?(s.last_in?'آخر وصول: '+esc(new Date(s.last_in).toLocaleString('ar-AE',{weekday:'long',hour:'numeric',minute:'2-digit'}))+' · '+s.n_in+' مرة':'الرمز جاهز، ولم تصل بيانات بعد. أكمل خطوات الاختصار.'):'اختصار آيفون يرسل كل صباح النوم والخطوات والتمارين والوزن من «صحة أبل»، ومن الساعة والميزان إن كانا يكتبان فيها.'}</div></div>`}
async function hlStatus(){if(!cloud||!user)return;try{const {data}=await sb.rpc('hl_status');HLK.st=data||{on:false}}catch(e){HLK.st=HLK.st||null}}
async function hlPull(){if(!cloud||!user||!hlOn())return;try{const since=grD(Date.now()-60*DAY);const {data,error}=await sb.from('hl_in').select('*').gte('d',since);if(error)throw error;const H=hlSt();let ch=0;
 (data||[]).forEach(r=>{const D=hlDay(r.d);D.ap=D.ap||{};[['steps','steps'],['sleep_h','sleep'],['ex_min','ex'],['kcal','kcal']].forEach(([a,b])=>{if(r[a]==null)return;const mine=D[b]!=null&&!D.ap[b];if(!mine&&+D[b]!==+r[a]){D[b]=+r[a];D.ap[b]=1;ch=1}});
  if(r.weight!=null&&!H.w.some(x=>x.d===r.d)){H.w.push({d:r.d,kg:+r.weight,src:'apple'});ch=1}});
 if(ch)grSave();await hlStatus();if(S.tab==='grow')render()}catch(e){}}
function sheetHlLink(){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/hl_add',tok=HLK.tok,s=HLK.st;
 openSheet(`<div class="hd"><h2>⌚ الربط بـ«صحة أبل»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card">${tok?`<b>رمز الصحة السري (يظهر الآن فقط):</b><code class="fcode">${esc(tok)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(tok)}">نسخ الرمز</button><p class="spnote">ضعه في الاختصار. هو منفصل عن رمز الإدارة المالية، ويتيح الإرسال فقط ولا يتيح قراءة شيء.</p>`:`<p class="spnote" style="margin-top:0">${s&&s.on?'الرمز موجود. إن فقدته فأنشئ رمزاً جديداً، فيبطل القديم.':'يحتاج الربط رمزاً سرياً خاصاً بالصحة.'}</p><button class="btn" data-act="hl_tok">${s&&s.on?'أنشئ رمزاً جديداً (يبطل القديم)':'أنشئ الرمز'}</button>`}</div>
 <div class="card fstep"><b>١.</b> افتح «الاختصارات» ← «الأتمتة» ← «＋» ← «الوقت من اليوم»، واختر 8:00 صباحاً «يومياً»، ثم «تشغيل فوراً».<br>
 <b>٢.</b> أضف إجراء «البحث عن عينات الصحة»: النوع «الخطوات»، و«تاريخ البدء» «في آخر 1 يوم». ثم إجراء «حساب الإحصاءات» ← «المجموع». سمِّ النتيجة «الخطوات».<br>
 <b>٣.</b> كرّر ذلك لـ«تحليل النوم» (القيمة «نائم»، وفي آخر 1 يوم) مع «المجموع» للمدة، ولـ«دقائق التمرين» مع «المجموع»، ولـ«الطاقة النشطة» إن أردت. وللوزن: «البحث عن عينات الصحة» النوع «وزن الجسم»، والترتيب «الأحدث»، والحد 1.<br>
 <b>٤.</b> أضف «الحصول على محتويات عنوان URL» بهذا العنوان:<code class="fcode">${esc(url)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(url)}">نسخ العنوان</button><br>الطريقة <b>POST</b>. الرؤوس: <code>apikey</code> وقيمته المفتاح العام <button class="btn g" data-act="sh_cp" data-v="${esc(CFG.SUPABASE_ANON_KEY)}">نسخ المفتاح العام</button>، و<code>Content-Type</code> وقيمته <code>application/json</code>.<br>
 نص الطلب JSON: <code>p_token</code> رمزك، و<code>p_steps</code> و<code>p_sleep</code> و<code>p_ex</code> و<code>p_weight</code> و<code>p_kcal</code> من النتائج. ويكفي أي حقل منها، فما لا تضيفه لا يُرسل.<br>
 <b>٥.</b> شغّل الاختصار مرة بيدك، ثم ارجع هنا: يظهر «آخر وصول» في بطاقة الربط.</div>
 <p class="spnote">تُسجَّل البيانات لليوم السابق. النوم يُقبل بالساعات أو بالدقائق، والأرقام تُقبل بأي صيغة («7,234» أو «82.4 كغ»). وإن سجّلتَ قيمة بيدك لليوم نفسه بقيت قيمتك.</p>`)}
async function hlTokNew(){try{const b=crypto.getRandomValues(new Uint8Array(24)),tok=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const {error}=await sb.rpc('hl_token_set',{p_hash:h});if(error)throw error;HLK.tok=tok;await hlStatus();sheetHlLink();render()}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}}
Object.assign(A,{
 hl_log:d=>sheetHlLog(d.k),
 hl_set:d=>{const v=+d.v;if(!(v>0))return;if(d.k==='w'){const H=hlSt(),dd=grD();H.w=H.w.filter(x=>x.d!==dd);H.w.push({d:dd,kg:Math.round(v*10)/10,src:'me'})}else{const D=hlDay();D[d.k]=v;if(D.ap)delete D.ap[d.k]}closeSheet();hlSave();toast('✓ سُجّل')},
 hl_setv:d=>{const v=+String($('#hl_v').value).replace(',','.');if(!(v>0)){toast('اكتب رقماً صحيحاً');return}A.hl_set({k:d.k,v})},
 hl_sleept:()=>{const [a,b]=[$('#hl_s1').value,$('#hl_s2').value].map(x=>{const [h,m]=x.split(':').map(Number);return h*60+m});let m=b-a;if(m<=0)m+=1440;A.hl_set({k:'sleep',v:Math.round(m/6)/10})},
 hl_ext:d=>{S.hlEx=HL_EXT[+d.i];document.querySelectorAll('#sheet .grchip[data-act=hl_ext]').forEach((b,i)=>b.classList.toggle('on',i===+d.i))},
 hl_ex:d=>{const n=+d.v;if(!(n>0))return;const D=hlDay(),x=S.hlEx||HL_EXT[0];D.wk=D.wk||[];D.wk.push({e:x[0],t:x[1],min:n});D.ex=(D.ap&&D.ap.ex?0:+D.ex||0)+n;if(D.ap)delete D.ap.ex;closeSheet();hlSave();toast('✓ سُجّل التمرين، '+grCheer())},
 hl_exv:()=>A.hl_ex({v:Math.round(+$('#hl_v').value)}),
 hl_md:d=>{const H=hlSt(),dd=grD();H.mlog[dd]=H.mlog[dd]||{};H.mlog[dd][d.k]=H.mlog[dd][d.k]?0:1;if(!H.mlog[dd][d.k])delete H.mlog[dd][d.k];const ks=Object.keys(H.mlog).sort();if(ks.length>120)ks.slice(0,ks.length-120).forEach(k=>delete H.mlog[k]);hlSave()},
 hl_med:d=>{if(!VAULT.open){A.vault_open&&A.vault_open();return}sheetMed(d.id)},
 hl_mdt:()=>{const i=document.createElement('input');i.type='time';i.className='f md_t';i.style.marginBottom='6px';i.value='20:00';$('#md_tm').append(i)},
 hl_mdsave:d=>{const t=$('#md_t').value.trim();if(!t){toast('اكتب اسم الدواء');return}const H=hlSt();let m=d.id?H.meds.find(x=>x.id===d.id):null;if(!m){m={id:'m'+uid().slice(0,8)};H.meds.push(m)}
  Object.assign(m,{t,dose:$('#md_d').value.trim(),times:[...document.querySelectorAll('.md_t')].map(x=>x.value).filter(Boolean).sort(),sc:$('#md_sc').value,days:[...document.querySelectorAll('.md_wd:checked')].map(x=>+x.value),on:$('#md_on').checked,note:$('#md_n').value.trim()});closeSheet();hlSave();toast('✓ حُفظ الدواء')},
 hl_mddel:d=>{if(!confirm('حذف هذا الدواء من القائمة؟'))return;const H=hlSt();H.meds=H.meds.filter(x=>x.id!==d.id);closeSheet();hlSave()},
 hl_cfg:()=>sheetHlCfg(),
 hl_cfgsave:()=>{const C=hlSt().cfg,num=(id,def)=>{const v=+$('#'+id).value;return v>0?v:def};C.h=num('hc_h','');C.wT=num('hc_wT','');C.sleepT=num('hc_sl',7);C.stepsT=num('hc_st',8000);C.exT=num('hc_ex',150);C.wDay=+$('#hc_wd').value;C.wH=+$('#hc_wh').value;C.wRem=$('#hc_wr').checked;C.sleepAl=$('#hc_sa').checked;C.medRem=$('#hc_mr').checked;closeSheet();hlSave();toast('✓ حُفظت أهداف الصحة')},
 hl_link:async()=>{await hlStatus();sheetHlLink()},
 hl_tok:async()=>{if(HLK.st&&HLK.st.on&&!confirm('الرمز الجديد يبطل القديم، فيتوقف الاختصار حتى تضع الرمز الجديد. أتابع؟'))return;hlTokNew()}});
/* تذكيرات الصحة والأدوية والأذكار والعادات (فئة «المهم فقط») */
function growPush2(out,now){try{const G=grSt(),C=G.cfg,H=hlSt(),HC=H.cfg,at=(t,hm)=>{const [h,m]=String(hm).split(':').map(Number);return pushAt(t,h||0,m||0)};
 for(let i=0;i<3;i++){const t=now+i*DAY,d=grD(t),L=G.log[d]||{h:{},s:{}};
  if(hlOn()&&HC.medRem)hlDoses(t).forEach(x=>{if(!x.tm||x.done)return;const a=at(t,x.tm);if(a<now-600e3)return;out.push({k:'c:gr:med:'+x.k+':'+d,cat:'imp',at:a,exp:a+3*3600e3,t:'💊 حان موعد دوائك',b:'سجّل الجرعة في «النمو الشخصي ← الصحة»',u:'/?go=grow'})});
  if(C.adhRem!==false)[['am',C.amT||'06:30','📿 أذكار الصباح','حصّن يومك بأذكار الصباح'],['pm',C.pmT||'17:00','📿 أذكار المساء','وقت أذكار المساء']].forEach(([id,tm,ti,b])=>{const x=G.sp.find(y=>y.id===id);if(!x||!x.on||(L.s||{})[id])return;const a=at(t,tm);if(a<now-600e3)return;out.push({k:'c:gr:adh:'+id+':'+d,cat:'imp',at:a,exp:a+4*3600e3,t:ti,b,u:'/?go=grow'})});
  G.habits.filter(h=>!h.arch&&h.at&&grDue(h,t)&&!(L.h||{})[h.id]).forEach(h=>{const a=at(t,h.at);if(a<now-600e3)return;out.push({k:'c:gr:hb:'+h.id+':'+d,cat:'imp',at:a,exp:pushAt(t,23,59),t:(h.ic||'🔁')+' '+h.t,b:h.tiny?'ابدأ بالنسخة الصغيرة: '+h.tiny:'حان وقت عادتك',u:'/?go=grow'})});
  if(hlOn()&&HC.wRem&&new Date(t).getDay()===+HC.wDay&&!H.w.some(w=>w.d===d)){const a=pushAt(t,+HC.wH||8);if(a>=now-600e3)out.push({k:'c:gr:wt:'+d,cat:'imp',at:a,exp:pushAt(t,13),t:'⚖️ وزن الأسبوع',b:'سجّل وزنك صباحاً قبل الأكل',u:'/?go=grow'})}}
}catch(e){}}
{const _gp=growPush;growPush=function(out,now){_gp(out,now);growPush2(out,now)}}
{const _gs=A.gr_sec;A.gr_sec=d=>{_gs(d);if(d.p==='hl'){hlPull()}}}

/* قسم الصحة معطَّل افتراضياً (يحيى يتابع الصحة والأدوية في تطبيقات الآيفون)، ويُفعَّل من إعدادات النمو الشخصي */
{const i=GR_SECS.findIndex(x=>x[0]==='hl');if(i>=0){const H=GR_SECS.splice(i,1)[0];const _v=vGrow;vGrow=function(){const k=GR_SECS.findIndex(x=>x[0]==='rev');if(hlOn()&&!GR_SECS.some(x=>x[0]==='hl'))GR_SECS.splice(k<0?GR_SECS.length:k,0,H);if(!hlOn()){const j=GR_SECS.findIndex(x=>x[0]==='hl');if(j>=0)GR_SECS.splice(j,1);if(S.grSec==='hl')S.grSec=''}return _v()}}}
A.gr_hlon=d=>{grSt().cfg.hlOn=!grSt().cfg.hlOn;grSave();sheetSettings('grow');toast(grSt().cfg.hlOn?'فُعِّل قسم الصحة':'عُطِّل قسم الصحة')};
