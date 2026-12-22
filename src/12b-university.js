/* الدراسة الجامعية: قسم مستقل بصفحاته (اللوحة والجدول، الواجبات والاختبارات، المساقات والخطة، الحضور والدرجات) */
{const i=LN_SECS.findIndex(x=>x[0]==='crs');if(i>=0)LN_SECS.splice(i,1)}
function uniTerms(){return ((PREFS.study&&PREFS.study.terms)||[]).slice().sort((a,b)=>(a.start||'').localeCompare(b.start||''))}
function uniTermNow(){const d=ymd(Date.now()),T=uniTerms();const cur=T.find(t=>t.start&&t.end&&t.start<=d&&d<=t.end);if(cur)return {t:cur,st:'on'};const nx=T.find(t=>t.start&&t.start>d);if(nx)return {t:nx,st:'next'};return T.length?{t:T[T.length-1],st:'past'}:null}
function uniCourses(){const q=uniTermNow();const C=PREFS.courses||[];if(!q)return C;const L=C.filter(c=>c.term===q.t.id);return L.length?L:C}
function uniStrip(){const s=S.uniSec||'dash';return `<div class="fnmap unimap">${UNI_MAP.map(([v,e,n])=>`<button class="fnmi ${s===v&&!S.crs?'on':''}" data-act="uni_go" data-v="${v}"><span>${e}</span>${n}${v==='tasks'?(()=>{const n=allTasks().filter(x=>tkOpen(x.t)&&tkDue(x.t)<Date.now()+7*DAY).length;return n?`<i>${n}</i>`:''})():''}</button>`).join('')}</div>`}
function uniTermCard(){const q=uniTermNow();if(!q)return '';const t=q.t,now=sod(),s=new Date(t.start+'T00:00').getTime(),e=new Date(t.end+'T00:00').getTime();const dd=x=>Math.round((x-now)/DAY);
 let line,pct=0;if(q.st==='on'){const wk=Math.floor((now-s)/(7*DAY))+1,tot=Math.ceil((e-s+DAY)/(7*DAY));pct=Math.min(100,Math.round((now-s)*100/Math.max(DAY,e-s)));line=`الأسبوع ${wk} من ${tot} · يبقى ${dd(e)} يوماً`}
 else if(q.st==='next')line=`إجازة بين الفصلين · يبدأ ${dd(s)===1?'غداً':'بعد '+dd(s)+' يوماً'} (${fmtD(t.start)})`;else line='انتهى آخر فصل مسجّل';
 const br=t.brk||t.break;const n=uniCourses().length,cr=uniCourses().reduce((a,c)=>a+(+c.cr||0),0);
 return `<div class="card unit"><div class="unith"><span class="unie">🏫</span><span><b>${esc(t.name||'الفصل')}</b><small>${line}</small></span></div>${q.st==='on'?`<div class="unibar"><i style="width:${pct}%"></i></div>`:''}<div class="unik"><span><b>${n}</b> مساقات</span>${cr?`<span><b>${cr}</b> ساعة معتمدة</span>`:''}<span>${fmtD(t.start)} – ${fmtD(t.end)}</span></div>${br?`<div class="spnote" style="margin-top:6px">إجازة الفصل: ${esc(typeof br==='string'?br:(br.s||br.start||'')+' – '+(br.e||br.end||''))}</div>`:''}</div>`}
function uniWeek(){const C=uniCourses().filter(c=>(c.slots||[]).length);if(!C.length)return `<div class="card"><b>🗓 الجدول الأسبوعي</b><div class="spnote" style="margin-top:6px">أضف أيام المحاضرات من صفحة كل مساق، أو ارفع جدول الفصل من «المساقات والخطة».</div></div>`;
 const td=new Date().getDay(),by={};C.forEach(c=>c.slots.forEach(s=>{(by[s.d]=by[s.d]||[]).push({c,s})}));
 return `<div class="card"><b>🗓 الجدول الأسبوعي</b><div class="uniwk">${[0,1,2,3,4,5,6].filter(d=>by[d]).map(d=>`<div class="uniday ${+d===td?'on':''}"><div class="unidn">${WD[d]}</div><div>${by[d].sort((a,b)=>hm(a.s.s)-hm(b.s.s)).map(x=>`<button class="unisl" data-act="crs_open" data-id="${x.c.id}"><b dir="ltr">${fmtT(x.s.s)}${x.s.e?' – '+fmtT(x.s.e):''}</b><span>${esc(x.c.name)}</span>${x.s.room?`<small>${esc(x.s.room)}</small>`:''}</button>`).join('')}</div></div>`).join('')}</div></div>`}
function uniDash(){studyInit();const P=(PREFS.study.progs||[]);if(!P.length)return `<div class="emp"><div class="emi">🏫</div><b>لا برامج دراسية بعد</b><p>أضف جامعتك وتخصصك، ثم ارفع جدول الفصل ليظهر لك يومك وأسبوعك هنا.</p><button class="btn s" data-act="uni_go" data-v="crs">➕ أضف برنامجاً دراسياً</button></div>`;
 return `${uniTermCard()}${stToday()}${stAtt()}${stUpcoming()||`<div class="card"><b>📌 القادم خلال 3 أسابيع</b><div class="spnote" style="margin-top:6px">لا واجبات ولا اختبارات قريبة.</div></div>`}${uniWeek()}`}
function uniTasks(){studyInit();const L=allTasks(),open=L.filter(x=>tkOpen(x.t)).sort((a,b)=>tkDue(a.t)-tkDue(b.t)),done=L.filter(x=>!tkOpen(x.t)).sort((a,b)=>tkDue(b.t)-tkDue(a.t));[...open,...done].forEach(x=>{x.showC=true;if(!x.c&&x.p)x.c={name:x.p.uni}});
 const C=uniCourses(),cid=(C.find(c=>c.id===S.uniTkC)||C[0]||{}).id;const late=open.filter(x=>tkDue(x.t)<Date.now());
 return `${C.length?`<div class="card"><b>➕ موعد جديد</b><label class="l">المساق</label><select class="f" data-act="uni_tkc" onchange="A.uni_tkc({v:this.value})">${C.map(c=>`<option value="${c.id}" ${c.id===cid?'selected':''}>${esc(c.name)}</option>`).join('')}</select>${cid?tkForm(cid,TK_CRS).replace('<details class="tkf">','<details class="tkf" open>'):''}</div>`:''}
 ${late.length?`<div class="card"><b>⚠️ متأخر (${late.length})</b>${late.map(tkRow).join('')}</div>`:''}
 <div class="card"><b>📌 القادم (${open.length-late.length})</b>${open.filter(x=>tkDue(x.t)>=Date.now()).map(tkRow).join('')||'<div class="spnote" style="margin-top:6px">لا مواعيد قادمة.</div>'}</div>
 ${done.length?`<details class="card"><summary><b>✅ المنجز (${done.length})</b></summary>${done.slice(0,40).map(tkRow).join('')}</details>`:''}`}
function uniMk(c){const m=c.marks||{},v=k=>m[k]===undefined||m[k]===''?'':m[k];const tot=['cw','mid','fin'].reduce((a,k)=>a+(+m[k]||0),0),any=['cw','mid','fin'].some(k=>v(k)!=='');
 return `<div class="unimk"><label><small>الأعمال</small><input class="f" inputmode="decimal" id="mk_cw_${c.id}" value="${v('cw')}"></label><label><small>المنتصف</small><input class="f" inputmode="decimal" id="mk_mid_${c.id}" value="${v('mid')}"></label><label><small>النهائي</small><input class="f" inputmode="decimal" id="mk_fin_${c.id}" value="${v('fin')}"></label><span class="unitot"><small>المجموع</small><b>${any?tot:'—'}</b></span><button class="btn g" data-act="uni_mk" data-id="${c.id}">حفظ</button></div>`}
function uniAtt(){studyInit();const C=uniCourses();if(!C.length)return `<div class="spnote">لا مساقات في الفصل الحالي.</div>`;
 return `${stAtt()}${C.map(c=>{const ab=absInfo(c),warn=ab.max&&ab.a>=ab.max-1;return `<div class="card"><div class="uniah" data-act="crs_open" data-id="${c.id}"><b>📘 ${esc(c.name)}</b>${c.code?`<small dir="ltr">${esc(c.code)}</small>`:''}</div>
 <div class="unik"><span>حضرت <b>${ab.p}</b></span><span>غبت <b class="${warn?'neg':''}">${ab.a}</b>${ab.max?' من '+ab.max:''}</span><span>بعذر <b>${ab.e}</b></span>${c.cr?`<span><b>${c.cr}</b> ساعات</span>`:''}</div>${warn?`<div class="cfw" style="margin-top:6px">⚠️ ${ab.a>=ab.max?'تجاوزت':'اقتربت من'} حد الغياب المسموح</div>`:''}${!ab.max?`<div class="spnote" style="margin-top:4px">حدّد حد الغياب المسموح من «إعدادات المساق».</div>`:''}
 ${uniMk(c)}</div>`}).join('')}`}
function vUni(){studyInit();const s=S.uniSec||'dash';if(S.crs){const c=(PREFS.courses||[]).find(x=>x.id===S.crs);if(c)return uniStrip()+crsView(c);S.crs=null}
 const body={dash:uniDash,tasks:uniTasks,crs:()=>lnCrs(1),att:uniAtt}[s]||uniDash;return uniStrip()+body()}
Object.assign(A,{
 uni_go:d=>{S.uniSec=d.v||'dash';S.crs=null;if(S.tab!=='uni')A.tab({t:'uni'});else render();window.scrollTo(0,0)},
 uni_tkc:d=>{S.uniTkC=d.v;render()},
 uni_mk:async d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);if(!c)return;const g=k=>{const v=finDigits(($('#mk_'+k+'_'+c.id)||{}).value||'').trim();return v===''?'':+v};c.marks={cw:g('cw'),mid:g('mid'),fin:g('fin')};await prefsSave();render();toast('✓ حُفظت الدرجات')},
 crs_open:d=>{S.crs=d.id;if(S.tab!=='uni'){if(typeof navPush==='function')navPush();S.uniSec='crs';S.tab='uni'}render();window.scrollTo(0,0)},
 crs_back:()=>{S.crs=null;render()},
 crs_open_ln:d=>{if(typeof navPush==='function')navPush();S.uniSec='crs';S.crs=d.id;A.tab({t:'uni'});S.crs=d.id;render()},
 study_go:()=>{studyInit();S.crs=null;S.uniSec='dash';A.tab({t:'uni'});window.scrollTo(0,0)}});
