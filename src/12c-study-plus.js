/* ---------- الدراسة الجامعية: البرنامجان، والدكتوراه، والمؤقت، والحاسبة، والملفات، والتقويم الأكاديمي (v2.25) ---------- */
const PHD_MAP=[['pdash','📊','لوحة الرسالة'],['pparts','📑','الأبواب والفصول'],['psup','👨‍🏫','المشرف واللقاءات'],['pwrite','✍️','الكتابة والمراجع'],['pproc','🗂','الإجراءات والمواعيد']];
const PHD_ST={no:['⚪','لم يبدأ',0],dr:['✏️','مسودة',40],rv:['🛠','قيد التنقيح',65],sp:['📨','عند المشرف',85],ok:['✅','معتمد',100]};
const PHD_PROC=[['reg','قرار التسجيل في الدكتوراه'],['plan','اعتماد خطة الرسالة'],['fee','سداد الرسوم السنوية'],['prog','تقرير التقدم السنوي'],['draft','اكتمال الكتابة'],['valid','تقرير الصلاحية من المشرف'],['plag','فحص الاقتباس'],['comm','تشكيل لجنة المناقشة'],['print','طباعة الرسالة وتسليم النسخ'],['def','المناقشة'],['cert','استلام الشهادة']];
const ACAL_K={reg:['🗂','التسجيل'],add:['➕','الحذف والإضافة'],wd:['↩️','آخر موعد للانسحاب'],exam:['📝','الاختبارات'],hol:['🌙','إجازة'],res:['📣','إعلان النتائج'],oth:['📌','موعد']};
function uniProgs(){return ((PREFS.study||{}).progs)||[]}
function uniSelP(){const P=uniProgs();let p=P.find(x=>x.id===S.uniP);if(!p)p=P.find(x=>!x.thesis)||P[0];return p}
function uniSwitch(){const P=uniProgs();if(P.length<2)return '';const cur=uniSelP();
 return `<div class="uniswitch">${P.map(p=>`<button class="${p===cur?'on':''}" data-act="uni_p" data-id="${p.id}"><span>${p.thesis?'⚖️':'🎓'}</span><b>${esc(p.deg||'')}</b><small>${esc(p.uni||'')}</small></button>`).join('')}</div>`}
function yrsAr(n){n=+n;return n===1?'سنة':n===2?'سنتين':n>=3&&n<=10?n+' سنوات':n+' سنة'}
function phdOf(p){if(!p.phd)p.phd={};const d=p.phd;d.parts=d.parts||[];d.meets=d.meets||[];d.refs=d.refs||[];d.proc=d.proc||PHD_PROC.map(([k,t])=>({k,t,st:'todo',d:''}));d.minY=d.minY||2;d.maxY=d.maxY===undefined?5:d.maxY;d.goal=d.goal||300;return d}
function phdLeaves(d){const L=[];d.parts.forEach(pt=>{if(!(pt.ch||[]).length){L.push(pt);return}pt.ch.forEach(ch=>{if(!(ch.sec||[]).length){L.push(ch);return}ch.sec.forEach(s=>L.push(s))})});return L}
function phdPct(d){const L=phdLeaves(d);if(!L.length)return 0;return Math.round(L.reduce((a,x)=>a+((PHD_ST[x.st]||PHD_ST.no)[2]),0)/L.length)}
function phdNodePct(n){const L=n.ch?phdLeaves({parts:[n]}):n.sec?n.sec:[n];if(!L.length)return (PHD_ST[n.st]||PHD_ST.no)[2];return Math.round(L.reduce((a,x)=>a+((PHD_ST[x.st]||PHD_ST.no)[2]),0)/L.length)}
function phdDur(d){if(!d.reg)return null;const r=new Date(d.reg+'T00:00').getTime(),now=Date.now(),min=new Date(d.reg+'T00:00');min.setFullYear(min.getFullYear()+(+d.minY||2));const max=d.maxY?(()=>{const m=new Date(d.reg+'T00:00');m.setFullYear(m.getFullYear()+ +d.maxY);return m.getTime()})():0;
 const el=now-r,tot=min.getTime()-r;return {el,pct:Math.max(0,Math.min(100,Math.round(el*100/tot))),left:Math.ceil((min.getTime()-now)/DAY),min:min.getTime(),max,maxLeft:max?Math.ceil((max-now)/DAY):null}}
function ymdAr(t){return nf({day:'numeric',month:'long',year:'numeric'}).format(new Date(t))}
function durTxt(ms){const days=Math.floor(ms/DAY),y=Math.floor(days/365),m=Math.floor(days%365/30),dd=days%365%30;return [y?y+' '+(y===1?'سنة':y===2?'سنتان':y<11?'سنوات':'سنة'):'',m?m+' '+(m===1?'شهر':m===2?'شهران':m<11?'أشهر':'شهراً'):'',dd&&!y?dd+' يوم':''].filter(Boolean).join(' و')||'أقل من يوم'}
function ring(pct,big,sub,cls){const r=42,c=2*Math.PI*r,o=c*(1-Math.max(0,Math.min(100,pct))/100);return `<div class="phring ${cls||''}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" class="bg"/><circle cx="50" cy="50" r="${r}" class="fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${o.toFixed(1)}"/></svg><div><b>${big}</b><small>${sub}</small></div></div>`}
function phdStrip(){const s=S.phSec||'pdash';return `<div class="fnmap unimap">${PHD_MAP.map(([v,e,n])=>`<button class="fnmi ${s===v?'on':''}" data-act="ph_go" data-v="${v}"><span>${e}</span>${n}</button>`).join('')}</div>`}
function vPhd(p){const d=phdOf(p);const s=S.phSec||'pdash';const body={pdash:phdDash,pparts:phdParts,psup:phdSup,pwrite:phdWrite,pproc:phdProc}[s]||phdDash;return phdStrip()+body(p,d)}
function phdDash(p,d){const pc=phdPct(d),du=phdDur(d),L=phdLeaves(d);const cnt=k=>L.filter(x=>(x.st||'no')===k).length;
 const acts=d.meets.flatMap(m=>(m.acts||[]).filter(a=>!a.done).map(a=>({a,m}))),wk=phdWeekMin(),T=(p.tasks||[]).filter(tkOpen).sort((a,b)=>tkDue(a)-tkDue(b));
 const def=d.defense?Math.ceil((new Date(d.defense+'T00:00').getTime()-Date.now())/DAY):null;
 return `<div class="card phhero"><div class="phtt"><small>${esc(p.uni)} · ${esc(p.deg)} في ${esc(p.major||'')}</small><b>${esc(d.title||'عنوان الرسالة')}</b>${d.sup?`<span>👨‍🏫 ${esc(d.sup)}</span>`:''}</div>
 <div class="phrings">${ring(pc,pc+'%','إنجاز الرسالة','r1')}${du?ring(du.pct,du.left>0?du.left:'✓',du.left>0?'يوماً حتى جواز المناقشة':'يجوز لك المناقشة','r2'):`<button class="phset" data-act="ph_set">📅 أدخل تاريخ موافقة مجلس الكلية<br><small>على التسجيل لتشغيل عدّاد المدة</small></button>`}</div>
 <div class="phfacts">${du?`<span>⏳ مضى على القيد <b>${durTxt(du.el)}</b></span><span>🗓 أقرب موعد للمناقشة <b>${ymdAr(du.min)}</b> (بعد ${yrsAr(d.minY)} من موافقة مجلس الكلية على التسجيل)</span>${du.max?`<span>⌛ نهاية المدة القصوى <b>${ymdAr(du.max)}</b> · باقٍ ${du.maxLeft} يوماً</span>`:''}`:''}${def!==null?`<span>🎓 موعد المناقشة المستهدف <b>${ymdAr(new Date(d.defense+'T00:00'))}</b> · ${def>0?'بعد '+def+' يوماً':'حان'}</span>`:''}</div>
 <div class="phst">${Object.entries(PHD_ST).map(([k,[e,n]])=>`<span>${e} ${n} <b>${cnt(k)}</b></span>`).join('')}</div>
 <button class="btn g w" style="width:100%;margin-top:10px" data-act="ph_set">⚙️ بيانات الرسالة والمدة</button></div>
 ${acts.length?`<div class="card"><b>📌 مطالب المشرف المفتوحة · ${acts.length}</b>${acts.slice(0,5).map(({a,m})=>`<label class="phact"><input type="checkbox" data-act="ph_actdone" data-m="${m.id}" data-a="${a.id}"><span>${esc(a.t)}${a.due?` <small>· ${ymdAr(new Date(a.due+'T00:00'))}</small>`:''}</span></label>`).join('')}</div>`:''}
 <div class="card"><div class="phrow"><b>✍️ الكتابة هذا الأسبوع</b><span><b>${wk}</b> من ${d.goal} دقيقة</span></div><div class="uplbar"><i style="width:${Math.min(100,Math.round(wk*100/d.goal))}%"></i></div><button class="btn ai w" style="width:100%;margin-top:8px" data-act="tm_open" data-k="write" data-r="${p.id}">⏱ ابدأ جلسة كتابة</button></div>
 ${T.length?`<div class="card"><b>🏁 القادم</b>${T.slice(0,4).map(t=>tkRow({t,p,c:null,sc:'p:'+p.id})).join('')}</div>`:''}`}
function phdParts(p,d){const node=(n,lv,path)=>{const st=PHD_ST[n.st||'no']||PHD_ST.no,kids=lv===0?n.ch:lv===1?n.sec:null,pc=phdNodePct(n);
  return `<div class="phn lv${lv}"><div class="phnh"><span class="phnt">${esc(n.t)}</span>${kids&&kids.length?`<i class="phnp">${pc}%</i>`:`<select class="phsel" data-act="ph_st" data-path="${path}">${Object.entries(PHD_ST).map(([k,[e,nm]])=>`<option value="${k}" ${k===(n.st||'no')?'selected':''}>${e} ${nm}</option>`).join('')}</select>`}</div>
  <div class="phnb">${(n.files||[]).map((f,i)=>`<button class="phf" data-act="ph_fopen" data-path="${path}" data-i="${i}">📎 ${esc(f.n)}</button>`).join('')}<button class="phx" data-act="ph_nmenu" data-path="${path}" data-lv="${lv}">⋯</button></div>
  ${kids&&kids.length?`<div class="phkids">${kids.map((k,i)=>node(k,lv+1,path+'.'+i)).join('')}</div>`:''}</div>`};
 return `<div class="card"><div class="phrow"><b>📑 هيكل الرسالة</b><span>الإنجاز <b>${phdPct(d)}%</b></span></div><p class="spnote" style="margin:4px 0 8px">غيّر حالة كل مبحث من قائمته، واضغط ⋯ لإضافة فرع أو ملف أو إعادة التسمية.</p>
 ${d.parts.map((n,i)=>node(n,0,String(i))).join('')||'<div class="empty">لا هيكل بعد.</div>'}
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="ph_addpart">＋ باب أو عنصر رئيس</button></div>
 <div class="card"><b>💡 كيف يُحسب الإنجاز</b><p class="spnote" style="margin-top:4px">${Object.values(PHD_ST).map(([e,n,v])=>`${e} ${n} = ${v}%`).join(' · ')}، ومتوسط المباحث هو نسبة الرسالة.</p></div>`}
function phdSup(p,d){const M=d.meets.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||''));
 return `<div class="card"><b>👨‍🏫 المشرف</b><div class="phsup"><b>${esc(d.sup||'—')}</b>${d.supT?`<small>${esc(d.supT)}</small>`:''}${d.supC?`<small dir="ltr">${esc(d.supC)}</small>`:''}</div><button class="btn g" data-act="ph_set">تعديل</button></div>
 <div class="card"><div class="phrow"><b>🗒 اللقاءات · ${M.length}</b><button class="btn ai" data-act="ph_meet">＋ لقاء</button></div>
 ${M.map(m=>{const o=(m.acts||[]).filter(a=>!a.done).length;return `<details class="phm"><summary><span>${esc(m.mode||'لقاء')} · ${m.d?ymdAr(new Date(m.d+'T00:00')):''}</span>${o?`<i>${o} مطلوب</i>`:'<i class="ok">✓</i>'}</summary>${m.notes?`<p>${esc(m.notes).replace(/\n/g,'<br>')}</p>`:''}
  ${(m.acts||[]).map(a=>`<label class="phact"><input type="checkbox" data-act="ph_actdone" data-m="${m.id}" data-a="${a.id}" ${a.done?'checked':''}><span class="${a.done?'done':''}">${esc(a.t)}${a.due?` <small>· ${ymdAr(new Date(a.due+'T00:00'))}</small>`:''}</span></label>`).join('')}
  <div class="row" style="gap:8px;margin-top:6px"><button class="btn g" data-act="ph_meet" data-id="${m.id}">تعديل</button><button class="btn g" data-act="ph_mdel" data-id="${m.id}">حذف</button></div></details>`}).join('')||'<div class="empty">سجّل لقاءك القادم بالمشرف، وتتحول مطالبه إلى مهام.</div>'}</div>`}
function phdWeekMin(k,ref){const w0=sod()-((new Date().getDay()+1)%7)*DAY;return Math.round((PREFS.study.sess||[]).filter(s=>s.s>=w0&&(!k||s.k===k)&&(!ref||s.r===ref)).reduce((a,s)=>a+s.m,0))}
function phdWrite(p,d){const S7=(PREFS.study.sess||[]).filter(s=>s.k==='write');const days=new Set(S7.map(s=>ymd(s.s)));let st=0;for(let k=0;k<400;k++){if(days.has(ymd(Date.now()-k*DAY)))st++;else if(k>0)break}
 const byD={};S7.forEach(s=>{const k=new Date(s.s).getDay();byD[k]=(byD[k]||0)+s.m});const best=Object.entries(byD).sort((a,b)=>b[1]-a[1])[0];const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 const q=(S.phRq||'').trim(),R=d.refs.filter(r=>!q||[r.t,r.a,r.k,r.n].join(' ').includes(q));
 return `<div class="card"><div class="phrow"><b>✍️ متتبع الكتابة</b><span>هدف الأسبوع <b>${d.goal}</b> دقيقة</span></div>
 <div class="srsst" style="margin-top:8px"><div><b>${phdWeekMin('write')}</b><span>دقيقة هذا الأسبوع</span></div><div><b>${st}</b><span>أيام متتالية</span></div><div><b>${best?DN[best[0]]:'—'}</b><span>أكثر أيامك كتابة</span></div></div>
 <button class="btn ai w" style="width:100%;margin-top:10px" data-act="tm_open" data-k="write" data-r="${p.id}">⏱ ابدأ جلسة كتابة</button>
 ${S7.length?`<details class="phm" style="margin-top:8px"><summary><span>آخر الجلسات</span><i>${S7.length}</i></summary>${S7.slice(-12).reverse().map(s=>`<div class="unirc"><span>${ymdAr(s.s)}${s.u?' · '+esc(s.u):''}</span><b>${Math.round(s.m)} د</b></div>`).join('')}</details>`:''}</div>
 <div class="card"><div class="phrow"><b>📚 مراجع الرسالة · ${d.refs.length}</b><button class="btn ai" data-act="ph_ref">＋ مرجع</button></div>
 ${d.drive?`<a class="phf" href="${esc(d.drive)}" target="_blank" rel="noopener">🗂 مكتبة الرسالة في درايف ‹</a>`:''}
 ${d.refs.length>5?`<input class="f" id="ph_rq" placeholder="ابحث في المراجع" value="${esc(S.phRq||'')}" style="margin-top:8px">`:''}
 ${R.map(r=>`<div class="phref"><span><b>${esc(r.t)}</b><small>${[r.a,r.y,r.k].filter(Boolean).map(esc).join(' · ')}</small>${r.n?`<small class="phrn">${esc(r.n)}</small>`:''}</span><span>${r.l?`<a href="${esc(r.l)}" target="_blank" rel="noopener">فتح</a>`:''}<button class="phx" data-act="ph_ref" data-id="${r.id}">✏️</button></span></div>`).join('')||'<div class="empty">أضف مراجعك مع ملاحظاتك عليها.</div>'}</div>`}
function phdProc(p,d){const du=phdDur(d);return `<div class="card"><b>🗂 الإجراءات حتى المناقشة</b>${d.proc.map((x,i)=>`<div class="phpr ${x.st}"><button data-act="ph_proc" data-i="${i}">${x.st==='done'?'✅':x.st==='doing'?'🔄':'⬜'}</button><span><b>${esc(x.t)}</b>${x.d?`<small>${ymdAr(new Date(x.d+'T00:00'))}</small>`:''}${x.k==='def'&&du&&du.left>0?`<small>يجوز بعد ${ymdAr(du.min)}</small>`:''}</span><button class="phx" data-act="ph_procd" data-i="${i}">📅</button></div>`).join('')}
 <p class="spnote" style="margin-top:6px">اضغط المربع لتغيير الحالة (لم يبدأ ← جارٍ ← تم)، و📅 لتاريخه.</p></div>
 <div class="card"><b>📌 المواعيد</b>${(p.tasks||[]).slice().sort((a,b)=>(a.date||'9').localeCompare(b.date||'9')).map(t=>tkRow({t,p,c:null,sc:'p:'+p.id})).join('')||'<div class="spnote">لا مواعيد بعد.</div>'}${tkForm('p:'+p.id,TK_TH)}</div>`}
function phdPath(d,path){const ix=String(path).split('.').map(Number);let n=d.parts[ix[0]];if(ix.length>1)n=n&&(n.ch||[])[ix[1]];if(ix.length>2)n=n&&(n.sec||[])[ix[2]];return n}
function phdParent(d,path){const ix=String(path).split('.').map(Number);if(ix.length===1)return {arr:d.parts,i:ix[0]};const a=phdPath(d,ix.slice(0,-1).join('.'));return {arr:ix.length===2?a.ch:a.sec,i:ix[ix.length-1]}}
function sheetPhdSet(p){const d=phdOf(p);openSheet(`<div class="hd"><h2>⚙️ بيانات الرسالة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">عنوان الرسالة</label><textarea id="ps_t" class="f" rows="3">${esc(d.title||'')}</textarea>
 <label class="l">المشرف</label><input id="ps_s" class="f" value="${esc(d.sup||'')}"><label class="l">صفة المشرف</label><input id="ps_st" class="f" value="${esc(d.supT||'')}"><label class="l">وسيلة التواصل</label><input id="ps_sc" class="f" dir="ltr" value="${esc(d.supC||'')}">
 <label class="l">تاريخ موافقة مجلس الكلية على التسجيل</label><small class="mut" style="display:block;margin:-2px 0 6px;font-size:12px">تُحسب مدة التسجيل من هذا التاريخ، ولا تُناقش الرسالة قبل مضي سنتين منه، وتُنهى خلال خمس سنوات ما لم يُبقِ مجلس الكلية التسجيل مدة أخرى (المادتان 46 و47 من لائحة الدراسات العليا بكلية الحقوق - جامعة القاهرة).</small><input id="ps_r" class="f" type="date" value="${esc(d.reg||'')}">
 <div class="two"><div><label class="l">الحد الأدنى قبل المناقشة (سنوات)</label><input id="ps_min" class="f" inputmode="decimal" value="${d.minY||2}"></div><div><label class="l">المدة القصوى (سنوات)</label><input id="ps_max" class="f" inputmode="decimal" value="${d.maxY||''}"></div></div>
 <label class="l">موعد المناقشة المستهدف (اختياري)</label><input id="ps_d" class="f" type="date" value="${esc(d.defense||'')}">
 <label class="l">هدف الكتابة الأسبوعي (دقائق)</label><input id="ps_g" class="f" inputmode="numeric" value="${d.goal||300}">
 <label class="l">رابط مكتبة الرسالة في درايف</label><input id="ps_dr" class="f" dir="ltr" value="${esc(d.drive||'')}">
 <button class="btn w" style="margin-top:14px" data-act="ph_setok" data-id="${p.id}">حفظ</button></div>`)}
function sheetPhdMeet(p,id){const d=phdOf(p),m=d.meets.find(x=>x.id===id)||{id:'',d:ymd(Date.now()),mode:'لقاء حضوري',notes:'',acts:[]};
 openSheet(`<div class="hd"><h2>🗒 ${id?'تعديل اللقاء':'لقاء بالمشرف'}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <div class="two"><div><label class="l" style="margin-top:0">التاريخ</label><input id="pm_d" class="f" type="date" value="${esc(m.d||'')}"></div><div><label class="l" style="margin-top:0">النوع</label><select id="pm_m" class="f">${['لقاء حضوري','اتصال','مراسلة','ملاحظات مكتوبة'].map(x=>`<option ${x===m.mode?'selected':''}>${x}</option>`).join('')}</select></div></div>
 <label class="l">ما دار في اللقاء</label><textarea id="pm_n" class="f" rows="5" placeholder="الملاحظات العامة">${esc(m.notes||'')}</textarea>
 <label class="l">مطالب المشرف (كل مطلب في سطر، ويمكن إضافة تاريخ بعد | مثل: إضافة خاتمة الباب | 2027-01-15)</label><textarea id="pm_a" class="f" rows="5">${(m.acts||[]).map(a=>a.t+(a.due?' | '+a.due:'')).join('\n')}</textarea>
 <button class="btn w" style="margin-top:14px" data-act="ph_meetok" data-id="${p.id}" data-m="${m.id}">حفظ</button></div>`)}
function sheetPhdRef(p,id){const d=phdOf(p),r=d.refs.find(x=>x.id===id)||{};openSheet(`<div class="hd"><h2>📚 ${id?'تعديل المرجع':'مرجع جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">العنوان</label><input id="pr_t" class="f" value="${esc(r.t||'')}"><div class="two"><div><label class="l">المؤلف</label><input id="pr_a" class="f" value="${esc(r.a||'')}"></div><div><label class="l">السنة</label><input id="pr_y" class="f" value="${esc(r.y||'')}"></div></div>
 <label class="l">النوع</label><select id="pr_k" class="f">${['كتاب','رسالة جامعية','بحث محكّم','تشريع','حكم قضائي','مرجع أجنبي','أخرى'].map(x=>`<option ${x===r.k?'selected':''}>${x}</option>`).join('')}</select>
 <label class="l">ملاحظتي عليه</label><textarea id="pr_n" class="f" rows="3">${esc(r.n||'')}</textarea><label class="l">رابط (درايف أو غيره)</label><input id="pr_l" class="f" dir="ltr" value="${esc(r.l||'')}">
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:1" data-act="ph_refok" data-id="${p.id}" data-r="${r.id||''}">حفظ</button>${id?`<button class="btn g" data-act="ph_refdel" data-id="${p.id}" data-r="${r.id}">حذف</button>`:''}</div></div>`)}
function sheetPhdNode(p,path,lv){const d=phdOf(p),n=phdPath(d,path);if(!n)return;openSheet(`<div class="hd"><h2>${esc(n.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">الاسم</label><input id="pn_t" class="f" value="${esc(n.t)}">
 <button class="btn w" style="margin-top:10px" data-act="ph_nren" data-id="${p.id}" data-path="${path}">حفظ الاسم</button>
 ${lv<2?`<label class="l">أضف ${lv===0?'فصلاً':'مبحثاً'}</label><div class="row" style="gap:8px"><input id="pn_c" class="f" style="flex:1" placeholder="${lv===0?'الفصل…':'المبحث…'}"><button class="btn g" data-act="ph_nadd" data-id="${p.id}" data-path="${path}" data-lv="${lv}">＋</button></div>`:''}
 <label class="l">ملفاته</label>${(n.files||[]).map((f,i)=>`<div class="unirc"><span>📎 ${esc(f.n)}</span><span><button class="phx" data-act="ph_fopen" data-path="${path}" data-i="${i}">فتح</button><button class="phx" data-act="ph_fdel" data-id="${p.id}" data-path="${path}" data-i="${i}">✕</button></span></div>`).join('')||'<div class="spnote">لا ملفات.</div>'}
 <div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="ph_fup" data-id="${p.id}" data-path="${path}">⬆ ارفع نسخة إلى التطبيق</button><button class="btn g" style="flex:1" data-act="ph_flink" data-id="${p.id}" data-path="${path}">🔗 رابط درايف</button></div>
 <button class="btn g w" style="margin-top:14px;color:#dc2626" data-act="ph_ndel" data-id="${p.id}" data-path="${path}">حذف هذا العنصر</button></div>`)}
/* ---- رفع الملفات إلى مخزن التطبيق الخاص وفتحها ---- */
async function stUpload(f,prefix){if(!sb||!user)throw new Error('سجّل الدخول أولاً');if(f.size>50*1024*1024)throw new Error('الملف أكبر من 50 ميغابايت');const safe=String(f.name||'file').replace(/[^\w.\-\u0600-\u06FF]+/g,'_').slice(-80);const path=`${user.id}/${prefix}/${uid()}-${safe}`;
 const {error}=await sb.storage.from('media').upload(path,f,{contentType:f.type||'application/octet-stream',upsert:false});if(error)throw new Error(error.message);return {n:f.name||safe,path,size:f.size,type:f.type||'',at:Date.now()}}
async function stOpenFile(f){if(f.link){window.open(f.link,'_blank','noopener');return}if(!sb)return;const w=window.open('','_blank');try{const {data,error}=await sb.storage.from('media').createSignedUrl(f.path,3600);if(error)throw error;if(w)w.location=data.signedUrl;else location.href=data.signedUrl}catch(e){if(w)w.close();toast('تعذّر فتح الملف: '+(e.message||e))}}
function stPick(accept,cb){const i=document.createElement('input');i.type='file';i.accept=accept||'';i.multiple=true;i.onchange=()=>{const F=[...i.files];if(F.length)cb(F)};i.click()}
/* ---- مؤقت المذاكرة والكتابة ---- */
let STM=null;try{STM=JSON.parse(localStorage.getItem('stm')||'null')}catch(e){}
function tmSave(){try{localStorage.setItem('stm',JSON.stringify(STM))}catch(e){}}
function tmSecs(){if(!STM)return 0;return Math.round(((STM.paused?STM.pAt:Date.now())-STM.s-(STM.pz||0))/1000)}
function tmRefName(){if(!STM)return '';if(STM.k==='write'){return 'كتابة الرسالة'}const c=(PREFS.courses||[]).find(x=>x.id===STM.r);return c?c.name:'مذاكرة'}
function tmPaint(){let el=$('#stm');if(!STM){if(el)el.remove();return}if(!el){el=document.createElement('button');el.id='stm';el.dataset.act='tm_sheet';document.body.appendChild(el)}
 const s=tmSecs(),goal=(STM.g||0)*60,left=goal?goal-s:0;el.className=STM.paused?'pz':'';el.innerHTML=`<span>${STM.k==='write'?'✍️':'⏱'}</span><b>${lcT(goal?Math.max(0,left):s)}</b><small>${esc(tmRefName()).slice(0,22)}</small>`;
 if(goal&&left<=0&&!STM.rang){STM.rang=1;tmSave();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}toast('⏰ انتهت الجلسة ('+STM.g+' دقيقة). خذ استراحة 5 دقائق ثم أكمل، أو أنهِ الجلسة لتُحفظ')}}
setInterval(()=>{if(STM)tmPaint()},1000);setTimeout(tmPaint,1500);
function sheetTimer(k,r){if(STM){sheetTmRun();return}const C=uniCourses().filter(c=>!c.grade),W=k==='write';
 openSheet(`<div class="hd"><h2>${W?'✍️ جلسة كتابة':'⏱ جلسة مذاكرة'}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 ${W?`<label class="l" style="margin-top:0">ماذا ستكتب؟ (اختياري)</label><input id="tm_u" class="f" placeholder="مثل: المبحث الأول من الفصل الثاني">`:`<label class="l" style="margin-top:0">المساق</label><select id="tm_r" class="f">${C.map(c=>`<option value="${c.id}" ${c.id===r?'selected':''}>${esc(c.name)}</option>`).join('')}<option value="">مذاكرة عامة</option></select>`}
 <label class="l">مدة الجلسة</label><div class="chips">${[[25,'25 دقيقة'],[50,'50 دقيقة'],[90,'90 دقيقة'],[0,'مفتوحة']].map(([v,t],i)=>`<button type="button" class="chip ${i===0?'on':''}" data-act="tm_len" data-v="${v}">${t}</button>`).join('')}</div>
 <button class="btn ai w" style="width:100%;margin-top:14px" data-act="tm_go" data-k="${k||'study'}" data-r="${esc(r||'')}">▶ ابدأ</button>
 <p class="spnote" style="margin-top:8px">يبقى المؤقت ظاهراً أسفل الشاشة وأنت تتنقل، وتُحفظ الجلسة في سجلك عند إنهائها.</p></div>`);S.tmLen=25}
function sheetTmRun(){if(!STM)return;openSheet(`<div class="hd"><h2>${STM.k==='write'?'✍️':'⏱'} ${esc(tmRefName())}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card lcrec"><div class="lctm">${lcT(tmSecs())}</div><div class="spnote">${STM.g?'الجلسة '+STM.g+' دقيقة':'جلسة مفتوحة'}${STM.u?' · '+esc(STM.u):''}</div>
 <div class="row" style="gap:10px;margin-top:12px"><button class="btn g" style="flex:1" data-act="tm_pause">${STM.paused?'▶ استئناف':'⏸ إيقاف مؤقت'}</button><button class="btn" style="flex:1" data-act="tm_stop">⏹ إنهاء وحفظ</button></div><button class="btn g w" style="width:100%;margin-top:8px" data-act="tm_cancel">إلغاء بلا حفظ</button></div>`)}
/* ---- حاسبة المعدل ---- */
const GR_MIN={'A':90,'B+':85,'B':80,'C+':75,'C':70,'D+':65,'D':60};
function gpaLetter(v){return Object.entries(AAU_GP).find(([g,x])=>g!=='FA'&&v>=x-0.001)?.[0]||'F'}
function uniCalc(P){const L=P.plan,reg=(PREFS.courses||[]).filter(c=>!c.grade&&c.prog===P.id&&(L.items||[]).some(x=>x.code===c.code&&!x.g));const W=S.wif||{};
 const t=+(S.gTarget||Math.min(4,Math.round((+L.gpa+0.05)*100)/100)),G=+L.graded,R=+L.rem||0,need=R?(t*(G+R)-L.gpa*G)/R:null;
 let q=0,cr=0;reg.forEach(c=>{const g=W[c.id];if(g in AAU_GP){q+=AAU_GP[g]*(+c.cr||3);cr+=+c.cr||3}});const sg=cr?q/cr:null,ng=cr?(L.gpa*G+q)/(G+cr):null;
 return `<div class="card"><b>🎯 حاسبة المعدل</b>
 <div class="gcalc"><label>المعدل التراكمي الذي تريده عند التخرج<input id="g_t" class="f" inputmode="decimal" value="${t}"></label>
 <div class="gres">${need===null?'':need>4.001?`<span class="neg">لا يمكن بلوغه: يحتاج معدلاً ${need.toFixed(2)} في الساعات الباقية</span>`:need<=0?'<span>بلغته فعلاً ✓</span>':`<span>تحتاج معدلاً قدره <b>${need.toFixed(2)}</b> (نحو ${gpaLetter(need)}) في الساعات الـ${R} الباقية</span>`}</div></div>
 ${reg.length?`<div class="sec"><span>ماذا لو؟ تقديراتك المتوقعة في المساقات المسجّلة</span></div>${reg.map(c=>`<div class="unirc"><span><b>${esc(c.name)}</b></span><select class="f gwif" data-act="g_wif" data-id="${c.id}"><option value="">—</option>${Object.keys(GR_MIN).map(g=>`<option ${W[c.id]===g?'selected':''}>${g}</option>`).join('')}</select></div>`).join('')}
 ${sg!==null?`<div class="gres"><span>المعدل الفصلي المتوقع <b>${sg.toFixed(2)}</b> · والتراكمي <b>${ng.toFixed(2)}</b> (الآن ${(+L.gpa).toFixed(2)})</span></div>`:'<p class="spnote">اختر تقديراً متوقعاً لترى أثره.</p>'}`:''}
 <p class="spnote" style="margin-top:6px">حساب تقريبي على الساعات المحتسبة في المعدل (${G} ساعة)، والرسمي ما في البوابة.</p></div>`}
function uniNeedFin(c){const m=c.marks||{};if(m.fin!==undefined&&m.fin!=='')return '';if(m.cw===undefined&&m.mid===undefined)return '';const have=(+m.cw||0)+(+m.mid||0);
 return `<div class="gneed">${['A','B+','B'].map(g=>{const n=GR_MIN[g]-have;return `<span>لـ <b dir="ltr">${g}</b> تحتاج <b>${n<=0?'0':n}</b> في النهائي</span>`}).join('')}</div>`}
/* ---- التقويم الأكاديمي ---- */
function acalList(){const T=uniTerms().filter(t=>t.prog===(uniSelP()||{}).id);return T.flatMap(t=>(t.cal||[]).map((e,i)=>({e,t,i}))).sort((a,b)=>a.e.d.localeCompare(b.e.d))}
function uniAcal(all){const today=ymd(Date.now()),L=acalList().filter(x=>all||x.e.d>=today);const q=uniTermNow();
 return `<div class="card"><div class="phrow"><b>🗓 التقويم الأكاديمي</b><span><button class="btn g" data-act="ac_add">＋</button> <button class="btn ai" data-act="ac_img">📷 من صورة</button></span></div>
 ${L.slice(0,all?99:6).map(({e,t,i})=>{const k=ACAL_K[e.k]||ACAL_K.oth,dd=Math.ceil((new Date(e.d+'T00:00')-sod())/DAY);return `<div class="acr"><span class="ace">${k[0]}</span><span><b>${esc(e.t||k[1])}</b><small>${ymdAr(new Date(e.d+'T00:00'))}${e.e?' – '+ymdAr(new Date(e.e+'T00:00')):''} · ${esc(t.name||'')}</small></span><i class="${dd<=7&&dd>=0?'soon':''}">${dd>0?'بعد '+dd+' يوماً':dd===0?'اليوم':'مضى'}</i><button class="phx" data-act="ac_cal" data-t="${t.id}" data-i="${i}">📅</button><button class="phx" data-act="ac_del" data-t="${t.id}" data-i="${i}">✕</button></div>`}).join('')||`<div class="spnote">أضف مواعيد التسجيل والحذف والإضافة والانسحاب والاختبارات، أو صوّر التقويم الأكاديمي${q?' لـ'+esc(q.t.name):''} ليقرأه التطبيق.</div>`}
 ${!all&&acalList().length>6?`<button class="fhall" data-act="ac_all">كل المواعيد ›</button>`:''}</div>`}
function sheetAcal(){const T=uniTerms().filter(t=>t.prog===(uniSelP()||{}).id);const q=uniTermNow();openSheet(`<div class="hd"><h2>🗓 موعد أكاديمي</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">الفصل</label><select id="ac_t" class="f">${T.map(t=>`<option value="${t.id}" ${q&&q.t.id===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}</select>
 <label class="l">النوع</label><select id="ac_k" class="f">${Object.entries(ACAL_K).map(([k,[e,n]])=>`<option value="${k}">${e} ${n}</option>`).join('')}</select>
 <label class="l">الوصف (اختياري)</label><input id="ac_n" class="f"><div class="two"><div><label class="l">من</label><input id="ac_d" class="f" type="date"></div><div><label class="l">إلى (اختياري)</label><input id="ac_e" class="f" type="date"></div></div>
 <button class="btn w" style="margin-top:14px" data-act="ac_ok">حفظ</button></div>`)}
/* ---- ملفات المساق ---- */
function crsFiles(c){const F=c.files||[];return `<div class="card"><div class="phrow"><b>📎 ملفات المساق · ${F.length}</b><span><button class="btn g" data-act="cf_up" data-id="${c.id}">⬆ رفع</button> <button class="btn g" data-act="cf_link" data-id="${c.id}">🔗 رابط</button></span></div>
 ${F.map((f,i)=>`<div class="unirc"><span>${/pdf/.test(f.type||'')||/\.pdf$/i.test(f.n)?'📕':/image/.test(f.type||'')?'🖼':f.link?'🔗':'📄'} <b>${esc(f.n)}</b></span><span><button class="phx" data-act="cf_open" data-id="${c.id}" data-i="${i}">فتح</button><button class="phx" data-act="cf_del" data-id="${c.id}" data-i="${i}">✕</button></span></div>`).join('')||'<div class="spnote">ارفع خطة المساق (السيلابس) والشرائح والمراجع لتجدها هنا.</div>'}</div>`}
function crsStudy(c){const m=phdWeekMin('study',c.id),dc=(typeof dueCards==='function'?dueCards():[]).filter(x=>x.i&&x.i.field===c.f&&(!c.nb||x.i.notebook===c.nb)).length,ex=typeof crsNextExam==='function'?crsNextExam(c):null,dd=ex?Math.ceil((ex.t-Date.now())/DAY):null;
 return `<div class="card"><b>📚 المذاكرة والمراجعة</b><div class="srsst" style="margin-top:8px"><div><b>${m}</b><span>دقيقة هذا الأسبوع</span></div><div><b>${dc}</b><span>بطاقة مستحقة</span></div>${dd!==null?`<div><b>${dd}</b><span>يوماً إلى ${esc(ex.n)}</span></div>`:''}</div>
 ${dd!==null&&dd>0?`<p class="spnote" style="margin-top:6px">خطة مقترحة: ${Math.max(1,Math.ceil(Math.max(dc,10)/Math.max(1,dd)))} بطاقة يومياً حتى الاختبار، وجلسة 25 دقيقة على الأقل كل يومين.</p>`:''}
 <div class="row" style="gap:8px;margin-top:8px"><button class="btn ai" style="flex:1" data-act="tm_open" data-k="study" data-r="${c.id}">⏱ جلسة مذاكرة</button><button class="btn g" style="flex:1" data-act="crs_cards" data-id="${c.id}">🃏 راجع البطاقات</button><button class="btn g" style="flex:1" data-act="crs_rec" data-id="${c.id}">🎙 سجّل محاضرة</button></div></div>`}
function uniStudyCard(){const C=uniCourses().filter(c=>!c.grade);if(!C.length)return '';const tot=phdWeekMin('study');
 return `<div class="card"><div class="phrow"><b>⏱ المذاكرة هذا الأسبوع</b><span><b>${tot}</b> دقيقة</span></div>${C.map(c=>{const m=phdWeekMin('study',c.id);return `<div class="unirc"><span>${esc(c.name)}</span><span><b>${m}</b> د <button class="phx" data-act="tm_open" data-k="study" data-r="${c.id}">▶</button></span></div>`}).join('')}</div>`}
/* ---- تسجيل المساقات المتبقية ---- */
function uniFutureTerms(P){const T=uniTerms().filter(t=>t.prog===P.id),today=ymd(Date.now());const out=T.filter(t=>!t.end||t.end>=today);
 const y=new Date().getMonth()>=8?new Date().getFullYear()+1:new Date().getFullYear();const want=[['su'+y,'الفصل الصيفي '+y],['f'+y,'الفصل الأول '+y+'/'+(y+1)],['s'+(y+1),'الفصل الثاني '+y+'/'+(y+1)]];
 want.forEach(([k,n])=>{if(!out.some(t=>t.name===n)&&!T.some(t=>t.name===n))out.push({id:'t_aau_'+k,name:n,prog:P.id,start:'',end:'',virt:1})});return out}
function sheetUniReg(code){const P=uniPlanP();if(!P)return;const it=P.plan.items.find(x=>x.code===code);if(!it)return;const T=uniFutureTerms(P);
 openSheet(`<div class="hd"><h2>تسجيل «${esc(it.name)}»</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><label class="l" style="margin-top:0">في أي فصل؟</label>
 ${T.map(t=>`<button class="setrow" data-act="ur_ok" data-code="${esc(code)}" data-t="${t.id}" data-n="${esc(t.name)}"><span class="sei">🗓</span><span class="set"><b>${esc(t.name)}</b>${t.start?`<small>${ymdAr(new Date(t.start+'T00:00'))}</small>`:''}</span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`)}
Object.assign(A,{
 uni_p:d=>{S.uniP=d.id;S.crs=null;render();window.scrollTo(0,0)},
 ph_go:d=>{S.phSec=d.v;render();window.scrollTo(0,0)},
 ph_set:()=>{const p=uniSelP();if(p)sheetPhdSet(p)},
 ph_setok:d=>{const p=uniProgs().find(x=>x.id===d.id);if(!p)return;const x=phdOf(p),v=s=>$(s).value.trim();x.title=v('#ps_t');x.sup=v('#ps_s');x.supT=v('#ps_st');x.supC=v('#ps_sc');x.reg=v('#ps_r');x.minY=parseFloat(finDigits(v('#ps_min')))||2;x.maxY=parseFloat(finDigits(v('#ps_max')))||0;x.defense=v('#ps_d');x.goal=parseInt(finDigits(v('#ps_g')))||300;x.drive=v('#ps_dr');prefsSave();closeSheet();render();toast('حُفظت بيانات الرسالة ✓')},
 ph_st:(d,el)=>{const p=uniSelP(),x=phdOf(p),n=phdPath(x,d.path);if(!n)return;n.st=el.value;prefsSave();render()},
 ph_nmenu:d=>sheetPhdNode(uniSelP(),d.path,+d.lv),
 ph_nren:d=>{const p=uniSelP(),n=phdPath(phdOf(p),d.path),t=$('#pn_t').value.trim();if(n&&t){n.t=t;prefsSave();closeSheet();render()}},
 ph_nadd:d=>{const p=uniSelP(),n=phdPath(phdOf(p),d.path),t=$('#pn_c').value.trim();if(!n||!t)return;const k=+d.lv===0?'ch':'sec';n[k]=n[k]||[];n[k].push({id:uid(),t,st:'no'});prefsSave();closeSheet();render()},
 ph_ndel:d=>{const p=uniSelP(),x=phdOf(p),r=phdParent(x,d.path);if(!r.arr)return;if(!confirm('حذف «'+r.arr[r.i].t+'» وما تحته؟'))return;r.arr.splice(r.i,1);prefsSave();closeSheet();render()},
 ph_addpart:()=>{const t=prompt('اسم الباب أو العنصر (مثل: الباب الثالث، المقدمة، الخاتمة)');if(!t)return;const p=uniSelP();phdOf(p).parts.push({id:uid(),t:t.trim(),st:'no',ch:[]});prefsSave();render()},
 ph_fopen:d=>{const n=phdPath(phdOf(uniSelP()),d.path);const f=n&&(n.files||[])[+d.i];if(f)stOpenFile(f)},
 ph_fdel:d=>{const p=uniSelP(),n=phdPath(phdOf(p),d.path);if(!n||!confirm('إزالة الملف من هذا العنصر؟'))return;const f=n.files.splice(+d.i,1)[0];if(f&&f.path&&sb)sb.storage.from('media').remove([f.path]);prefsSave();sheetPhdNode(p,d.path,String(d.path).split('.').length-1);render()},
 ph_flink:d=>{const u=prompt('الصق رابط الملف في درايف');if(!u||!/^https?:\/\//.test(u.trim()))return;const nm=prompt('اسم الملف','ملف من درايف')||'ملف من درايف';const p=uniSelP(),n=phdPath(phdOf(p),d.path);(n.files=n.files||[]).push({n:nm,link:u.trim(),at:Date.now()});prefsSave();sheetPhdNode(p,d.path,String(d.path).split('.').length-1);render()},
 ph_fup:d=>{const p=uniSelP();stPick('',async F=>{const n=phdPath(phdOf(p),d.path);toast('يُرفع '+F.length+' ملف…');try{for(const f of F)(n.files=n.files||[]).push(await stUpload(f,'phd'));prefsSave();toast('حُفظت الملفات في التطبيق ✓');sheetPhdNode(p,d.path,String(d.path).split('.').length-1);render()}catch(e){toast('تعذّر الرفع: '+(e.message||e))}})},
 ph_meet:d=>sheetPhdMeet(uniSelP(),d.id),
 ph_meetok:d=>{const p=uniProgs().find(x=>x.id===d.id);const x=phdOf(p);let m=x.meets.find(y=>y.id===d.m);if(!m){m={id:uid()};x.meets.push(m)}const old=m.acts||[];m.d=$('#pm_d').value;m.mode=$('#pm_m').value;m.notes=$('#pm_n').value.trim();
  m.acts=$('#pm_a').value.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const [t,due]=s.split('|').map(z=>z.trim());const o=old.find(a=>a.t===t);return {id:o?o.id:uid(),t,due:/^\d{4}-\d{2}-\d{2}$/.test(due||'')?due:'',done:o?o.done:false}});prefsSave();closeSheet();render();toast('حُفظ اللقاء ✓')},
 ph_mdel:d=>{const x=phdOf(uniSelP());if(!confirm('حذف هذا اللقاء؟'))return;x.meets=x.meets.filter(m=>m.id!==d.id);prefsSave();render()},
 ph_actdone:(d,el)=>{const x=phdOf(uniSelP()),m=x.meets.find(y=>y.id===d.m),a=m&&(m.acts||[]).find(z=>z.id===d.a);if(!a)return;a.done=el.checked;prefsSave();setTimeout(render,250)},
 ph_ref:d=>sheetPhdRef(uniSelP(),d.id),
 ph_refok:d=>{const p=uniProgs().find(x=>x.id===d.id),x=phdOf(p);const t=$('#pr_t').value.trim();if(!t){toast('اكتب العنوان');return}let r=x.refs.find(y=>y.id===d.r);if(!r){r={id:uid()};x.refs.push(r)}Object.assign(r,{t,a:$('#pr_a').value.trim(),y:$('#pr_y').value.trim(),k:$('#pr_k').value,n:$('#pr_n').value.trim(),l:$('#pr_l').value.trim()});prefsSave();closeSheet();render()},
 ph_refdel:d=>{const x=phdOf(uniProgs().find(y=>y.id===d.id));x.refs=x.refs.filter(r=>r.id!==d.r);prefsSave();closeSheet();render()},
 ph_proc:d=>{const x=phdOf(uniSelP()),s=x.proc[+d.i];s.st=s.st==='todo'?'doing':s.st==='doing'?'done':'todo';prefsSave();render()},
 ph_procd:d=>{const x=phdOf(uniSelP()),s=x.proc[+d.i];const v=prompt('تاريخ «'+s.t+'» (YYYY-MM-DD)',s.d||ymd(Date.now()));if(v===null)return;s.d=/^\d{4}-\d{2}-\d{2}$/.test(v.trim())?v.trim():'';prefsSave();render()},
 tm_open:d=>sheetTimer(d.k,d.r),tm_sheet:()=>sheetTmRun(),
 tm_len:(d,el)=>{S.tmLen=+d.v;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el))},
 tm_go:d=>{const r=d.k==='write'?d.r:(($('#tm_r')||{}).value||'');STM={k:d.k,r,u:(($('#tm_u')||{}).value||'').trim(),s:Date.now(),g:S.tmLen||0,pz:0};tmSave();closeSheet();tmPaint();toast('▶ بدأت الجلسة')},
 tm_pause:()=>{if(!STM)return;if(STM.paused){STM.pz+=Date.now()-STM.pAt;STM.paused=false}else{STM.paused=true;STM.pAt=Date.now()}tmSave();tmPaint();sheetTmRun()},
 tm_stop:()=>{if(!STM)return;const m=tmSecs()/60;if(m>=1){(PREFS.study.sess=PREFS.study.sess||[]).push({k:STM.k,r:STM.r,u:STM.u||'',s:STM.s,m:Math.round(m*10)/10});if(PREFS.study.sess.length>1500)PREFS.study.sess=PREFS.study.sess.slice(-1500);prefsSave();toast('✓ حُفظت الجلسة: '+Math.round(m)+' دقيقة')}else toast('الجلسة أقل من دقيقة، لم تُحفظ');STM=null;tmSave();tmPaint();closeSheet();render()},
 tm_cancel:()=>{if(!confirm('إلغاء الجلسة دون حفظ؟'))return;STM=null;tmSave();tmPaint();closeSheet()},
 g_wif:(d,el)=>{S.wif=S.wif||{};S.wif[d.id]=el.value;render()},
 ac_add:()=>sheetAcal(),ac_all:()=>{openSheet(`<div class="hd"><h2>🗓 التقويم الأكاديمي</h2><button class="ib" data-act="close">${ic('x')}</button></div>${uniAcal(true)}`)},
 ac_ok:()=>{const t=uniTerms().find(x=>x.id===$('#ac_t').value),dd=$('#ac_d').value;if(!t||!dd){toast('اختر الفصل والتاريخ');return}(t.cal=t.cal||[]).push({k:$('#ac_k').value,t:$('#ac_n').value.trim(),d:dd,e:$('#ac_e').value||''});prefsSave();closeSheet();render()},
 ac_del:d=>{const t=uniTerms().find(x=>x.id===d.t);if(!t||!confirm('حذف هذا الموعد؟'))return;t.cal.splice(+d.i,1);prefsSave();render()},
 ac_cal:d=>{const t=uniTerms().find(x=>x.id===d.t),e=t&&t.cal[+d.i];if(!e)return;sheetEvent({title:(e.t||(ACAL_K[e.k]||ACAL_K.oth)[1])+' — '+(t.name||''),date:new Date(e.d+'T09:00').getTime()})},
 ac_img:()=>{if(!S.aiOn){toast('فعّل الذكاء من الإعدادات');return}const q=uniTermNow(),P=uniSelP();docScan({title:'صوّر التقويم الأكاديمي'}).then(async f=>{if(!f)return;toast('يقرأ التقويم…');try{const img=await imgToJpeg(f);const j=parseJSON(await ai('acal',{img,today:ymd(Date.now()),terms:uniTerms().filter(t=>t.prog===P.id).map(t=>({id:t.id,name:t.name,start:t.start,end:t.end}))}));const L=(j&&j.items)||[];if(!L.length){toast('لم أجد مواعيد واضحة');return}
  let n=0;L.forEach(x=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x.d||''))return;const t=uniTerms().find(y=>y.id===x.term)||uniTerms().filter(y=>y.prog===P.id).find(y=>y.start&&y.end&&y.start<=x.d&&x.d<=y.end)||(q&&q.t);if(!t)return;t.cal=t.cal||[];if(t.cal.some(e=>e.d===x.d&&e.t===x.t))return;t.cal.push({k:ACAL_K[x.k]?x.k:'oth',t:String(x.t||'').slice(0,80),d:x.d,e:/^\d{4}-\d{2}-\d{2}$/.test(x.e||'')?x.e:''});n++});prefsSave();render();toast(n?'أُضيف '+n+' موعداً ✓':'المواعيد موجودة مسبقاً')}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}})},
 cf_up:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);stPick('',async F=>{toast('يُرفع '+F.length+' ملف…');try{for(const f of F)(c.files=c.files||[]).push(await stUpload(f,'crs/'+c.id));prefsSave();render();toast('حُفظت الملفات ✓')}catch(e){toast('تعذّر الرفع: '+(e.message||e))}})},
 cf_link:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);const u=prompt('الصق الرابط');if(!u||!/^https?:\/\//.test(u.trim()))return;const nm=prompt('اسم الملف','رابط')||'رابط';(c.files=c.files||[]).push({n:nm,link:u.trim(),at:Date.now()});prefsSave();render()},
 cf_open:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id),f=c&&(c.files||[])[+d.i];if(f)stOpenFile(f)},
 cf_del:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);if(!c||!confirm('حذف الملف؟'))return;const f=c.files.splice(+d.i,1)[0];if(f&&f.path&&sb)sb.storage.from('media').remove([f.path]);prefsSave();render()},
 crs_rec:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);if(!c)return;const L=lcNew({t:c.name+' — '+nf({day:'numeric',month:'long'}).format(new Date()),by:c.inst||'',keep:false,mode:'ideas',src:'rec',st:'rec',crs:c.id,crsF:c.f||'',crsNb:c.nb||''});lcRecStart(L).then(()=>sheetLect(L.id))},
 ur_reg:d=>sheetUniReg(d.code),
 ur_ok:d=>{const P=uniPlanP(),it=P.plan.items.find(x=>x.code===d.code);if(!it)return;let t=uniTerms().find(x=>x.id===d.t);if(!t){t={id:d.t,prog:P.id,name:d.n,start:'',end:''};PREFS.study.terms.push(t)}
  if((PREFS.courses||[]).some(c=>c.code===it.code&&!c.grade&&c.prog===P.id)){toast('مسجّل مسبقاً');closeSheet();return}
  (PREFS.courses=PREFS.courses||[]).push({id:'c_'+it.code+'_'+t.id.slice(-6),code:it.code,name:it.name,cr:String(it.cr),sec:'',crn:'',inst:'',f:'',nb:'',tp:'',att:{},slots:[],tasks:[],prog:P.id,term:t.id,since:Date.now()});prefsSave();closeSheet();render();toast('✓ سُجّل «'+it.name+'» في '+t.name)},
 ur_un:d=>{const P=uniPlanP(),c=(PREFS.courses||[]).find(x=>x.code===d.code&&!x.grade&&x.prog===P.id);if(!c)return;const used=(c.slots||[]).length||(c.tasks||[]).length||Object.keys(c.att||{}).length||c.marks||(c.files||[]).length;
  if(!confirm(used?'لهذا المساق بيانات (محاضرات أو مواعيد أو حضور). إلغاء تسجيله يحذفها. متابعة؟':'إلغاء تسجيل «'+c.name+'»؟'))return;PREFS.courses=PREFS.courses.filter(x=>x!==c);prefsSave();render();toast('أُلغي التسجيل')}
});
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='g_t'){const v=parseFloat(finDigits(t.value));if(v>0&&v<=4){S.gTarget=v;clearTimeout(S._gt);S._gt=setTimeout(()=>{const y=window.scrollY;render();window.scrollTo(0,y);const el=$('#g_t');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}},700)}}
 if(t&&t.id==='ph_rq'){S.phRq=t.value;clearTimeout(S._prq);S._prq=setTimeout(()=>{render();const el=$('#ph_rq');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}},400)}});
