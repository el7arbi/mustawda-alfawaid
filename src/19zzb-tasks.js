/* ——— المهام ومشاريعها (3.14، طلب يحيى 30 ديسمبر 2026، المواصفات في «سجل الجسر بين معين وغراس») ———
   المهمة فائدة نوعها task كما كانت، ولا نقل للبيانات. والجديد في عمود task وحده:
   prj مفاتيح المشاريع (auKey)، وrd مهمة القراءة {b الكتاب، v الجزء، p1 وp2 الصفحات، u الرابط}.
   وar المجال، وsrc الأصل الذي أُنشئت منه {k النوع، id، n، t العنوان}.
   ربط المهمة بمشروع لا يدخل مادته (mat)، فلا يقرؤها الذكاء في الخطة ولا المسودة.
   وما يُدوَّن من مهمة قراءة يُربط بها في links، ومنه العدد الظاهر على المهمة. */
const BOX_LIB='صندوق الأفكار',TK_AGES=['4-6','7-9','10-12','13 فأكثر'];
const isTk=i=>natOf(i)==='task',tkInBox=i=>i.field===BOX_LIB&&i.notebook===TASK_NB&&isTk(i);
const tkAll=()=>S.items.filter(i=>isTk(i)&&!isVault(i)),tkOpenL=()=>tkAll().filter(i=>(i.task||{}).st!=='done');
const tkPrjs=i=>((i.task||{}).prj||[]).filter(Boolean),tkPName=k=>String(k).split('|').slice(1).join('|')||String(k);
const tkN=n=>lpCn(n,'مهمة واحدة','مهمتان','مهام','مهمة'),tkFN=n=>lpCn(n,'فائدة واحدة','فائدتان','فوائد','فائدة');
const tkNew=o=>({nat:'task',field:BOX_LIB,notebook:TASK_NB,task:Object.assign({st:'todo',due:0,time:false},o||{})});
/* ——— المجالات: ثمانية ثابتة وما يضيفه يحيى في PREFS.tkAr ——— */
const TK_AR0=[['work','💼','العمل'],['uni','🏫','الجامعة'],['learn','🧠','التعلّم الذاتي'],['read','📗','القراءة'],['spr','💠','الروحانية'],['home','🏠','البيت والأسرة'],['auth','✍️','التأليف'],['app','📱','التطبيقات']];
const tkArs=()=>TK_AR0.concat((PREFS.tkAr||[]).map(a=>[a.k,'🏷️',a.n])),tkArG=k=>tkArs().find(a=>a[0]===k);
const tkArOf=i=>{const t=i.task||{};return t.ar&&tkArG(t.ar)?t.ar:tkPrjs(i).length?'auth':t.rd?'read':''};
function tkArAdd(n){n=String(n||'').trim().slice(0,40);if(!n)return '';const o=tkArs().find(a=>a[2]===n);if(o)return o[0];const k='x'+uid();(PREFS.tkAr=PREFS.tkAr||[]).push({k,n});prefsSave();return k}
const tkArOpts=c=>`<option value="">بلا مجال</option>${tkArs().map(a=>`<option value="${esc(a[0])}" ${a[0]===c?'selected':''}>${a[1]} ${esc(a[2])}</option>`).join('')}<option value="__new">＋ مجال جديد…</option>`;
document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='c_tar'||t.value!=='__new')return;const k=tkArAdd(prompt('اسم المجال الجديد')||'');t.innerHTML=tkArOpts(k||t.dataset.v||'')});
function sheetTkAr(){const C=PREFS.tkAr||[],n=k=>tkAll().filter(i=>(i.task||{}).ar===k).length;openSheet(`<div class="hd"><h2>🏷️ مجالات المهام</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>مجالاتك</b>${C.map(a=>`<div class="kv tkar"><span>${esc(a.n)} <small class="muted">${n(a.k)?tkN(n(a.k)):''}</small></span><span><button type="button" class="lnk" data-act="tk_arn" data-k="${esc(a.k)}">سمِّه</button><button type="button" class="lnk" data-act="tk_arx" data-k="${esc(a.k)}">احذف</button></span></div>`).join('')||'<small class="muted">لم تضف مجالاً بعد.</small>'}<button type="button" class="btn g w" data-act="tk_ara" style="margin-top:10px">＋ مجال جديد</button></div>
 <div class="card"><b>الثابتة</b><div class="chips tkag">${TK_AR0.map(a=>`<span class="chip">${a[1]} ${a[2]}</span>`).join('')}</div></div>`)}
/* ——— مهمة القراءة ——— */
const tkRd=i=>{const r=(i.task||{}).rd;return r&&(r.b||r.u||r.p1)?r:null},tkPg=v=>+arDig(String(v==null?'':v)).replace(/[^\d].*$/,'')||0;
/* pp حين تكون الصفحات أكثر من نطاق: [[31,35],[43,48]]، وp1 وp2 طرفاها (من دردشة الجسر) */
const tkSpans=r=>Array.isArray(r.pp)&&r.pp.length?r.pp:r.p1?[[r.p1,r.p2||r.p1]]:[],tkIn=(r,p)=>tkSpans(r).some(([a,b])=>p>=a&&p<=(b||a));
const tkRange=r=>{const L=tkSpans(r);return L.length?'ص '+L.map(([a,b])=>a+(b&&b!==a?'–'+b:'')).join(' و'):''};
/* المدوَّن: ما كُتب من المهمة، وما قُيّد من صفحة الكتاب أو قارئه بعد إنشاء المهمة وصفحته في نطاقها */
function tkFw(i){const r=tkRd(i);if(!r)return [];const b=r.b&&rdB(r.b),B=b&&r.p1?new Set(rdItems(b).map(x=>x.id)):null;
 return S.items.filter(x=>x.id!==i.id&&!isTk(x)&&!isVault(x)&&((x.links||[]).includes(i.id)||(B&&B.has(x.id)&&x.created>i.created&&(()=>{const p=tkPg((x.ref||{}).page);return tkIn(r,p)&&(!r.v||tkPg((x.ref||{}).vol)===+r.v)})()))).sort((a,b)=>tkPg((a.ref||{}).page)-tkPg((b.ref||{}).page)||a.created-b.created)}
const tkRdLine=i=>{const r=tkRd(i);if(!r)return '';const b=r.b&&rdB(r.b),n=tkFw(i).length,t=String(i.title||'');
 return `<small class="tkrd">📖 ${esc([b&&!t.includes(b.t.split(' ')[0])?b.t:'',r.v?'ج'+r.v:'',r.p1&&t.includes(String(r.p1))?'':tkRange(r)].filter(Boolean).join('، '))}${(b&&!t.includes(b.t.split(' ')[0]))||r.v||(r.p1&&!t.includes(String(r.p1)))?' · ':''}${n?'دوّنت '+tkFN(n):'لم تدوّن بعد'}</small>`};
/* ——— سطر المهمة ——— */
function tkRowX(i,o){o=o||{};const t=i.task||{st:'todo'},id=esc(i.id),dn=t.st==='done',b=(k,s,c)=>`<button type="button" class="${c||''}" data-act="tsk_st" data-from="list" data-id="${id}" data-k="${k}">${s}</button>`,ot=tkPrjs(i).filter(k=>k!==o.k);
 return `<div class="tkx ${tskLate(i)?'late':''} ${dn?'dn':''}"><button type="button" class="tkxt" data-act="open" data-id="${id}"><b>${esc(o.n?pdT(i,o.n):i.title||autoTitle(i.text))}</b><small>${dn?'✓ '+(t.doneAt?esc(pdDay(t.doneAt)):'أُنجزت'):(TSK_ST[t.st]||TSK_ST.todo)[1]+' · '+tskWhen(i)}${ot.length&&o.k!=null?' · '+esc(ot.map(tkPName).join('، ')):''}${o.k!=null&&String(o.k).includes('|')&&t.ar&&t.ar!=='auth'&&tkArG(t.ar)?' · '+esc(tkArG(t.ar)[2]):''}</small>${tkRdLine(i)}</button>
 <div class="tkxb">${dn?b('todo','↺ أعِدها'):`${tkRd(i)?`<button type="button" class="on" data-act="tk_rd" data-id="${id}">📖 اقرأ ودوّن</button>`:''}${t.st==='todo'?b('doing','◐ بدأت'):''}${b('done','✓ أنجزت')}`}${t.src&&t.src.k!=='bk'?`<button type="button" class="tkol" data-act="tk_src" data-id="${id}">↗ افتح الأصل</button>`:''}</div></div>`}
const tkSort=L=>L.slice().sort((a,b)=>tskLate(b)-tskLate(a)||((a.task||{}).due||9e15)-((b.task||{}).due||9e15)||(b.task.st==='doing')-(a.task.st==='doing')||(a.created||0)-(b.created||0)||String(a.title).localeCompare(String(b.title),'ar'));
/* ——— الصفحة المستقلة ——— */
const tkBy=()=>{try{return localStorage.getItem('tkBy')==='ar'?'ar':'prj'}catch(e){return 'prj'}};
/* بالمشروع: المشاريع، ثم ما لا مشروع له بحسب مجاله. وبالمجال: كلها بمجالاتها. والمنجزات القديمة بوسمها */
function tkGroups(L,done){const G={},by=tkBy();L.forEach(i=>{const P=tkPrjs(i),a=tkArOf(i),tg=done&&!(i.task||{}).ar&&!P.length&&pdTag(i),K=by==='prj'&&P.length?P:tg?['#'+tg]:[a?'ar:'+a:''];K.forEach(k=>(G[k]=G[k]||[]).push(i))});
 return Object.entries(G).map(([k,l])=>{const a=k.startsWith('ar:')&&tkArG(k.slice(3));return {k,e:a?a[1]:k?(k[0]==='#'?'':'✍️'):'🗒',n:a?a[2]:k?(k[0]==='#'?k.slice(1):tkPName(k)):by==='ar'?'بلا مجال':'بلا مشروع',L:l}})}
const tkUni=()=>{try{return allTasks().filter(x=>tkOpen(x.t)&&tkDue(x.t)>=Date.now()-DAY).length}catch(e){return 0}};
function vTsk(){const O=tkOpenL(),D=tkAll().filter(i=>(i.task||{}).st==='done').sort((a,b)=>(b.task.doneAt||0)-(a.task.doneAt||0)),un=tkUni(),by=tkBy(),lt=O.filter(tskLate).length,dg=O.filter(i=>i.task.st==='doing').length,wk=D.filter(i=>Date.now()-(i.task.doneAt||0)<7*DAY).length;
 const G=tkGroups(O).sort((a,b)=>!a.k-!b.k||b.L.filter(tskLate).length-a.L.filter(tskLate).length||String(a.k).startsWith('ar:')-String(b.k).startsWith('ar:')||b.L.length-a.L.length),real=new Set(auProjects().map(p=>p.k));
 return `<div class="card tkhd"><div class="tkhs"><div><b>${O.length}</b><small>مفتوحة</small></div><div><b>${dg}</b><small>جارية</small></div><div class="${lt?'late':''}"><b>${lt}</b><small>متأخرة</small></div><div><b>${wk}</b><small>أُنجزت هذا الأسبوع</small></div></div>${tkSecHTML()}</div><div id="tk_sr">${tkSecRes()}</div>
 <div class="tkby"><div class="chips">${[['prj','بالمشروع'],['ar','بالمجال']].map(([k,n])=>`<button type="button" class="chip ${by===k?'on':''}" data-act="tk_by" data-k="${k}" aria-pressed="${by===k}">${n}</button>`).join('')}</div><button type="button" class="lnk" data-act="tk_ars">🏷️ المجالات</button></div>
 ${G.map(g=>`<div class="card tkgr" data-sdfk="tsk:${esc(g.k||'-')}" data-sdfs="${tkN(g.L.length)}"><div class="grct"><b>${g.e} ${esc(g.n)}</b></div>${tkSort(g.L).map(i=>tkRowX(i,{k:g.k,n:g.n})).join('')}<div class="tkft"><button type="button" class="lnk" data-act="tk_new" data-k="${esc(g.k)}">＋ مهمة هنا</button>${real.has(g.k)?`<button type="button" class="lnk" data-act="prj_open" data-k="${esc(g.k)}">افتح المشروع ›</button>`:''}</div></div>`).join('')}
 ${un?`<button type="button" class="card tkun" data-act="uni_go" data-v="tasks"><span>🎓 واجباتك واختباراتك القادمة: <b>${un}</b></span><small>في صفحة الجامعة ›</small></button>`:''}
 ${O.length?'':`<div class="card tkno"><b>لا مهام مفتوحة ✓</b><small>اكتبها في المربع، أو اكتبها في الالتقاط السريع ＋.</small></div>`}
 ${D.length?`<details class="card tkdn" ${S.tkDn?'open':''}><summary><b>✓ المنجزة</b><span>${tkN(D.length)}</span></summary>${tkGroups(D,1).map(g=>`<details class="pdp"><summary><b>${esc(g.n)}</b><span>${tkN(g.L.length)}</span></summary>${g.L.slice(0,S.tkAll===g.k?400:8).map(i=>tkRowX(i,{k:g.k,n:g.n})).join('')}${g.L.length>8&&S.tkAll!==g.k?`<button type="button" class="lnk pdm" data-act="tk_all" data-k="${esc(g.k)}">عرض الكل (${g.L.length})</button>`:''}</details>`).join('')}</details>`:''}`}
/* ——— صفحة المشروع: مهامه قبل أدواته ——— */
function tkPrjCard(k){const L=tkAll().filter(i=>tkPrjs(i).includes(k)),O=tkSort(L.filter(i=>i.task.st!=='done')),D=L.filter(i=>i.task.st==='done').sort((a,b)=>(b.task.doneAt||0)-(a.task.doneAt||0));
 return `<div class="card tkpc" data-sdfk="au:tsk" data-sdfs="${O.length?tkN(O.length)+' مفتوحة':'لا مهام مفتوحة'}"><div class="grct"><b>✅ مهام المشروع</b></div>${O.map(i=>tkRowX(i,{n:tkPName(k)})).join('')||'<small class="muted">لا مهام مفتوحة لهذا المشروع.</small>'}
 ${D.length?`<details class="pdp"><summary><b>✓ المنجزة</b><span>${tkN(D.length)}</span></summary>${D.map(i=>tkRowX(i,{n:tkPName(k)})).join('')}</details>`:''}<div class="tkft"><button type="button" class="btn g" data-act="tk_new" data-k="${esc(k)}">＋ مهمة</button><button type="button" class="lnk" data-act="tk_go">كل المهام ›</button></div></div>`}
{const v=vAuth;vAuth=function(){let h=v.apply(this,arguments);try{if(!AU.k||!auCur())return h;const c=tkPrjCard(AU.k),i=h.indexOf('<div class="labg au">');h=i<0?h+c:h.slice(0,i)+c+h.slice(i)}catch(e){}return h}}
/* ——— اختيار المشروع والقراءة في محرر المهمة ——— */
{const f=tskFields;tskFields=function(t){let h=f.apply(this,arguments);try{t=t||{};const P=auProjects(),cur=(t.prj||[])[0]||'',by={},r=t.rd||{},R=rdSt().b.filter(b=>b.t).slice().sort((a,b)=>a.t.localeCompare(b.t,'ar'));P.forEach(p=>(by[p.sh]=by[p.sh]||[]).push(p));
  h+=`<label class="l" for="c_tar">🏷️ المجال</label><select id="c_tar" class="f" data-v="${esc(t.ar||'')}">${tkArOpts(t.ar||'')}</select><label class="l" for="c_tprj">✍️ مشروع التأليف</label><select id="c_tprj" class="f"><option value="">بلا مشروع</option>${cur&&!P.some(p=>p.k===cur)?`<option value="${esc(cur)}" selected>${esc(tkPName(cur))}</option>`:''}${Object.entries(by).map(([s,L])=>`<optgroup label="${esc(s)}">${L.map(p=>`<option value="${esc(p.k)}" ${p.k===cur?'selected':''}>${esc(p.p)}</option>`).join('')}</optgroup>`).join('')}</select>
  <details class="tked" ${r.b||r.u||r.p1?'open':''}><summary>📖 مهمة قراءة <small>الكتاب والصفحات</small></summary><label class="l">الكتاب من «قراءاتي»</label><select id="c_trb" class="f"><option value="">بلا كتاب</option>${R.map(b=>`<option value="${esc(b.id)}" ${b.id===r.b?'selected':''}>${esc(b.t)}${b.aut?' - '+esc(b.aut):''}</option>`).join('')}</select>
  <div class="tkpp"><div><label class="l">من صفحة</label><input id="c_trp1" class="f" inputmode="numeric" value="${esc(r.p1||'')}"></div><div><label class="l">إلى صفحة</label><input id="c_trp2" class="f" inputmode="numeric" value="${esc(r.p2||'')}"></div><div><label class="l">الجزء</label><input id="c_trv" class="f" inputmode="numeric" value="${esc(r.v||'')}" placeholder="إن وُجد"></div></div>
  <label class="l">رابط القراءة (اختياري)</label><input id="c_tru" class="f" dir="ltr" inputmode="url" value="${esc(r.u||'')}" placeholder="https://"></details>`}catch(e){}return h}}
{const f=readTask;readTask=function(){const t=f.apply(this,arguments),p=$('#c_tprj');if(!p)return t;const old=t.prj||[],rest=old.slice(1).filter(k=>k!==p.value);if(p.value)t.prj=[p.value,...rest];else delete t.prj;const ar=($('#c_tar')||{}).value;if(ar&&ar!=='__new')t.ar=ar;else delete t.ar;
  const b=$('#c_trb').value,u=$('#c_tru').value.trim(),v=tkPg($('#c_trv').value);let p1=tkPg($('#c_trp1').value),p2=tkPg($('#c_trp2').value);if(!p1)p1=p2;if(!p2)p2=p1;if(p1>p2)[p1,p2]=[p2,p1];
  if(b||u||p1){const r={b,p1,p2};if(/^https?:\/\//i.test(u))r.u=u;if(v)r.v=v;const o=t.rd||{};if(o.pp&&o.p1===p1&&o.p2===p2)r.pp=o.pp;t.rd=r}else delete t.rd;return t}}
/* ——— ربط المهام مفصول عن مادة المشروع ——— */
{const f=prjOfItem;prjOfItem=function(i){if(!i||!isTk(i))return f.apply(this,arguments);const K=tkPrjs(i),P=auProjects();return K.map(k=>({p:P.find(p=>p.k===k)||{k,p:tkPName(k),sh:''},dir:true,via:false,bk:null}))}}
{const f=auMat;auMat=function(){return f.apply(this,arguments).filter(i=>!isTk(i))}}
{const sv=A.prj_save,un=A.prj_un,tk=d=>d.kind==='i'&&S.items.find(x=>x.id===d.id&&isTk(x)),set=(i,K)=>{i.task=Object.assign({st:'todo',due:0,time:false},i.task||{});if(K.length)i.task.prj=K;else delete i.task.prj;save();prjRepaint('i',i.id);tkBehind()};
 A.prj_save=function(d){const i=tk(d);if(!i)return sv.apply(this,arguments);const pk=$('#prjpk_i_'+CSS.escape(d.id));S.prjOpen='';if(!pk)return;const K=[...pk.querySelectorAll('.prj_cb:checked')].map(x=>x.value),n=prjNew();if(n){if(!K.includes(n))K.push(n);prefsSave()}set(i,K);toast(K.length?'✓ رُبطت المهمة بالمشروع':'✓ فُكّ الربط')};
 A.prj_un=function(d){const i=tk(d);if(!i)return un.apply(this,arguments);set(i,tkPrjs(i).filter(k=>k!==d.k))}}
function tkBehind(){if(['tsk','studio','inbox'].includes(S.tab)){const y=window.scrollY;render();window.scrollTo(0,y)}}
/* في بطاقة المهمة: القراءة وعدد المدوَّن */
{const f=itNatRow;itNatRow=function(i){let h=f.apply(this,arguments);try{if(isTk(i)&&tkRd(i))h+=`<div class="card tkib">${tkRdLine(i)}<button type="button" class="btn w" data-act="tk_rd" data-id="${esc(i.id)}">📖 اقرأ ودوّن</button></div>`}catch(e){}return h}}
/* ——— «اقرأ ودوّن» ——— */
const tkDr=()=>{try{return JSON.parse(localStorage.getItem('tkDraft')||'{}')}catch(e){return {}}},tkDrSet=(id,v)=>{const D=tkDr();if(v)D[id]=v;else delete D[id];try{localStorage.setItem('tkDraft',JSON.stringify(D))}catch(e){}};
/* العمر يظهر لمشاريع التربية، أو إن ذكرته المهمة، ويُضاف بلمسة في غيرها */
const tkAgeOn=i=>/العمر|غراس|غِراس|تربية|الأبناء|الأطفال/.test([i.title,i.text,i.tags,...tkPrjs(i).map(tkPName)].join(' '));
function tkOpenBtns(i){const r=tkRd(i)||{},b=r.b&&rdB(r.b),has=b&&(rdHasRaw()[b.id]||(r.v&&rdHasRaw()[b.id+'~v'+r.v])||{}).pdf,src=(b&&b.src)||{},L=[],lk=(u,t,c)=>`<a class="btn ${c}" href="${esc(u)}" target="_blank" rel="noopener"><span>${t}</span></a>`;
 if(has)L.push(`<button type="button" class="btn" data-act="tk_read" data-id="${esc(i.id)}">📖 اقرأ في التطبيق</button>`);
 if(r.u)L.push(lk(r.u,/shamela\.ws/.test(r.u)?'📖 افتح الموضع في الشاملة':'📖 افتح رابط القراءة',has?'g':''));
 else if(!has&&/^https?:/.test(src.pdf||''))L.push(lk(src.pdf,'📖 افتح ملف الكتاب',''));
 if(b&&!L.length)L.push(`<button type="button" class="btn g" data-act="rd_open" data-id="${esc(b.id)}">📗 صفحة الكتاب في «قراءاتي»</button>`);return L.join('')}
function sheetTkRd(id,o){o=o||{};const i=S.items.find(x=>x.id===id);if(!i)return;const r=tkRd(i)||{},b=r.b&&rdB(r.b),D=tkDr()[id]||{},F=tkFw(i),pg=o.p||D.p||'',ag=D.a!=null?D.a:(F.length?(String(F[F.length-1].tags||'').match(/العمر:\s*([^،,]+)/)||[])[1]||'':''),ageOn=tkAgeOn(i)||!!D.a;
 const body=String(i.text||'').split(/\n\s*\*{0,2}صيغة تدوين/)[0].trim(),L=F.length?`<details class="card tkfw" ${o.saved?'open':''}><summary><b>💡 دوّنت ${tkFN(F.length)}</b></summary>${F.map(x=>`<button type="button" class="pdr" data-act="open" data-id="${esc(x.id)}"><i>${(x.ref||{}).page?esc(String(x.ref.page)):'•'}</i><span>${esc(x.title||autoTitle(x.text))}</span></button>`).join('')}</details>`:'';
 openSheet(`<div class="hd"><h2>📖 اقرأ ودوّن</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card tkbk"><b>${esc(b?b.t:i.title||'')}</b><small>${esc([b&&b.aut,r.v?'ج'+r.v:'',tkRange(r)].filter(Boolean).join(' · '))}</small><div class="tkob">${tkOpenBtns(i)}</div>${body?`<details class="tkq"><summary>المطلوب وأسئلة القراءة</summary><div>${mdView(body,i.id)}</div></details>`:''}</div>
 ${o.saved?'<div class="tkok">✓ حُفظت الفائدة. اكتب التالية أو أغلق.</div>':''}
 <div class="card tkfm" data-id="${esc(id)}"><label class="l" for="tk_x" style="margin-top:0">النص</label><textarea id="tk_x" class="f" rows="4" placeholder="انقل النص كما هو من الكتاب">${esc(D.x||'')}</textarea>
 <div class="tkpp two2"><div><label class="l" for="tk_p">الصفحة</label><input id="tk_p" class="f" inputmode="numeric" value="${esc(pg)}" placeholder="${esc(r.p1?tkRange(r).replace('ص ',''):'')}"></div>${ageOn?`<div><label class="l" for="tk_a">العمر</label><input id="tk_a" class="f" value="${esc(ag)}" placeholder="مثل: 4-6"></div>`:''}</div>
 ${ageOn?`<div class="chips tkag">${TK_AGES.map(a=>`<button type="button" class="chip ${a===ag?'on':''}" data-act="tk_age" data-v="${a}">${a}</button>`).join('')}</div>`:''}
 <label class="l" for="tk_c">تعليقك</label><textarea id="tk_c" class="f" rows="2" placeholder="ما فهمته، أو كيف تطبّقه (اختياري)">${esc(D.c||'')}</textarea>
 <small class="tkwr" id="tk_w" hidden></small><button type="button" class="btn w" data-act="tk_save" data-id="${esc(id)}">💾 احفظ الفائدة</button></div>
 ${L}${i.task.st==='done'?'<div class="tkok">✓ هذه المهمة منجزة</div>':`<button type="button" class="btn g w" data-act="tk_done" data-id="${esc(id)}">✓ أنجزت القراءة</button>`}`);
 $('#sheet').onchange=null;$('#sheet').scrollTop=0;const fm=$('#sheet .tkfm');fm.addEventListener('input',()=>tkKeep(i))}
function tkKeep(i){const g=k=>($('#tk_'+k)||{}).value||'',v={x:g('x'),p:g('p'),c:g('c'),a:$('#tk_a')?g('a'):null},r=tkRd(i)||{},p=tkPg(v.p),w=$('#tk_w');tkDrSet(i.id,v.x.trim()||v.c.trim()?v:null);
 document.querySelectorAll('.tkag .chip').forEach(c=>c.classList.toggle('on',c.dataset.v===String(v.a||'').trim()));
 if(w){const out=p&&r.p1&&!tkIn(r,p);w.hidden=!out;w.textContent=out?'هذه الصفحة خارج نطاق المهمة ('+tkRange(r)+')، ويمكنك الحفظ.':''}}
function tkSave(id){const i=S.items.find(x=>x.id===id);if(!i)return;const x=($('#tk_x')||{}).value.trim(),p=arDig(($('#tk_p')||{}).value.trim()),c=($('#tk_c')||{}).value.trim(),a=(($('#tk_a')||{}).value||'').trim(),r=tkRd(i)||{},b=r.b&&rdB(r.b);
 if(!x){toast('اكتب النص أولاً');$('#tk_x').focus();return}if(!p){toast('اكتب رقم الصفحة للتوثيق');$('#tk_p').focus();return}
 let ref={author:b?b.aut||'':'',title:b?b.t:'',page:p};if(r.v)ref.vol=String(r.v);if(b)try{ref=rdEdMerge(ref,b)||ref}catch(e){}
 if(b&&rdEnsureSub(b))prefsSave();const lg=b?refLegacy('كتاب',ref):{author:'',source:'',volume:'ص '+p},tg=String(i.tags||'').split(/[,،]/).map(t=>t.trim()).filter(t=>t&&t!=='قراءة');if(a)tg.push('العمر: '+a);
 const n=fix(Object.assign({text:x+(c?'\n\n**تعليقي:** '+c:''),title:autoTitle(x),type:'كتاب',degree:'نص منقول',nat:'fw',tags:tg.join('، '),links:[id],ref:b?ref:null,src_state:'local'},lg,b?{field:LP_LIB,notebook:LP_BKS,topic:b.top||rdTop(b)}:{field:BOX_LIB,notebook:SORT_SH}));
 n.sources=[{id:uid(),at:Date.now(),kind:'book',title:lg.source||i.title||'',author:lg.author||'',work:lg.volume||'',url:r.u||'',origin:'user',status:'verified'}];
 S.items.push(n);i.links=[...new Set([...(i.links||[]),n.id])];if(i.task.st==='todo')i.task.st='doing';
 /* إن لم يكن الكتاب مربوطاً بمشروع المهمة دخلت الفائدة مادته مباشرة، وإلا ظهرت فيه عبر الكتاب */
 const bk=b?prjBookKeys(b):[],real=new Set(auProjects().map(q=>q.k));let ch=0;tkPrjs(i).filter(k=>real.has(k)&&!bk.includes(k)).forEach(k=>{const st=auSt(k);st.mat=st.mat||[];if(!st.mat.includes(n.id)){st.mat.push(n.id);if((st.stage||0)<2)st.stage=2;ch=1}});if(ch)prefsSave();
 tkDrSet(id,null);save();if(S.aiOn)setTimeout(()=>{try{ttlOne(n.id)}catch(e){}},400);tkBehind();sheetTkRd(id,{saved:1});toast('حُفظت الفائدة ✓')}
Object.assign(A,{tk_go:()=>{closeSheet();navPush();A.tab({t:'tsk'});window.scrollTo(0,0)},tk_new:d=>sheetTkNew(!d.k?{}:String(d.k).startsWith('ar:')?{ar:d.k.slice(3)}:{prj:[d.k]}),tk_by:d=>{try{localStorage.setItem('tkBy',d.k)}catch(e){}render()},tk_ars:()=>sheetTkAr(),
 tk_ara:()=>{if(tkArAdd(prompt('اسم المجال الجديد')||''))sheetTkAr()},tk_arn:d=>{const a=(PREFS.tkAr||[]).find(x=>x.k===d.k),n=a&&(prompt('اسم المجال',a.n)||'').trim();if(!n)return;a.n=n.slice(0,40);prefsSave();sheetTkAr();tkBehind()},
 tk_arx:d=>{const a=(PREFS.tkAr||[]).find(x=>x.k===d.k);if(!a||!confirm('حذف مجال «'+a.n+'»؟ تبقى مهامه بلا مجال.'))return;PREFS.tkAr=PREFS.tkAr.filter(x=>x!==a);tkAll().forEach(i=>{if((i.task||{}).ar===a.k)delete i.task.ar});prefsSave();save();sheetTkAr();tkBehind()},
 tk_addn:()=>tkAddNew(),tk_mk:d=>tkMake(d),tk_src:d=>tkGoSrc(d.id),tsk_new:()=>sheetTkNew({}),tk_all:d=>{S.tkAll=d.k;S.tkDn=1;render()},
 tk_rd:d=>sheetTkRd(d.id),tk_save:d=>tkSave(d.id),tk_age:d=>{const e=$('#tk_a');if(!e)return;e.value=e.value.trim()===d.v?'':d.v;e.dispatchEvent(new Event('input',{bubbles:true}))},
 tk_done:d=>{const f=$('#tk_x');if(f&&f.value.trim()&&!confirm('لديك نص لم يُحفظ. هل تنهي المهمة؟ سيبقى النص هنا.'))return;closeSheet();A.tsk_st({id:d.id,k:'done',from:'list'})},
 tk_read:d=>{const i=S.items.find(x=>x.id===d.id),r=i&&tkRd(i);if(!r)return;closeSheet();A.rd_read({id:r.b,v:r.v});S.tkRd=i.id}});
/* في القارئ: «فائدة من عندي» تفتح تدوين المهمة إن فُتح الكتاب منها */
{const f=A.rd_read;A.rd_read=function(){S.tkRd='';return f.apply(this,arguments)}}
{const f=A.rd_myfw;A.rd_myfw=function(){const i=S.tkRd&&RDR.b&&S.items.find(x=>x.id===S.tkRd),r=i&&tkRd(i);if(r&&r.b===RDR.b.id){const p=+RDR.p||0;sheetTkRd(i.id,{p:tkIn(r,p)?p:''});return}return f.apply(this,arguments)}}
document.addEventListener('toggle',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('tkdn'))S.tkDn=e.target.open?1:0},true);
/* ——— نافذة المهمة الجديدة: خانات المهمة وحدها ——— */
let TK_NEW=null;
function sheetTkNew(t,o){o=o||{};TK_NEW=Object.assign({st:'todo',due:0,time:false},t||{});capTask=Object.assign({},TK_NEW);
 openSheet(`<div class="hd"><h2>✅ مهمة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>${t&&t.src?`<small class="muted tkfr">من: ${esc(t.src.t)}. يبقى الأصل في مكانه.</small>`:''}
 <div class="card tkfm tknw"><label class="l" for="tk_t" style="margin-top:0">المهمة</label><textarea id="tk_t" class="f" rows="2" placeholder="ما الذي تريد إنجازه؟">${esc(o.t||'')}</textarea>
 <details class="tked" ${o.x?'open':''}><summary>📝 تفاصيل <small>اختيارية</small></summary><textarea id="tk_d" class="f" rows="3">${esc(o.x||'')}</textarea></details>${tskFields(capTask)}
 <button type="button" class="btn w" data-act="tk_addn">💾 احفظ المهمة</button></div>`);$('#sheet').onchange=null;$('#sheet').scrollTop=0;if(!o.t)setTimeout(()=>{const e=$('#tk_t');if(e)e.focus()},300)}
function tkAddNew(){const t=($('#tk_t')||{}).value.trim(),x=($('#tk_d')||{}).value.trim();if(!t){toast('اكتب المهمة أولاً');$('#tk_t').focus();return}
 const T=readTask(),cal=$('#c_tcal')&&$('#c_tcal').checked;if(T.src&&T.src.k==='bk'&&!(T.rd&&T.rd.b===T.src.id))delete T.src;const n=fix(Object.assign(tkNew(),{title:t.replace(/\s+/g,' ').slice(0,140),text:x||t,degree:'فكرة | خاطرة',type:'أخرى',task:T}));S.items.push(n);save();closeSheet();render();toast('أُضيفت إلى «المهام» ✓');
 if(cal)tskCal(n).then(()=>toast('أُضيفت إلى تقويمك ✓')).catch(e=>toast('تعذّر التقويم: '+e.message))}
/* ——— «✅ اجعلها مهمة» في الأقسام: مهمة جديدة لها رابط إلى أصلها، والأصل لا يتغير ——— */
const tkThesis=()=>((PREFS.study||{}).progs||[]).find(p=>p.thesis);
const tkAct=(m,a)=>{const p=tkThesis();if(!p)return null;const M=(phdOf(p).meets||[]).find(x=>x.id===m);return M&&(M.acts||[]).find(x=>x.id===a)||null};
function tkOrig(k,id,n){try{
 if(k==='acd'){const i=acdGet(id);return i&&{t:'درس: '+i.title,l:i.title,ar:'learn',due:i.lp.d>=ymd(Date.now())?new Date(i.lp.d+'T09:00').getTime():0}}
 if(k==='lp'||k==='lpe'){const p=lpGet(id);if(!p)return null;if(k==='lp')return {t:'متابعة: '+p.title,l:p.title,ar:'learn'};const e=lpEps(p).find(x=>+x.n===+n);return e&&{t:'مشاهدة: '+(e.t||'الحلقة '+e.n),x:'من «'+p.title+'»',l:e.t||p.title,ar:'learn'}}
 if(k==='bk'){const b=rdB(id);return b&&{t:'قراءة «'+b.t+'»',l:b.t,ar:'read',rd:{b:id,p1:+b.cur?+b.cur+1:0,p2:0}}}
 if(k==='crs'){const c=(PREFS.courses||[]).find(x=>x.id===id);return c&&{t:'مذاكرة '+c.name,l:c.name,ar:'uni'}}
 if(k==='pha'){const a=tkAct(id,n);return a&&{t:a.t,l:a.t,ar:'uni',due:a.due?new Date(a.due+'T09:00').getTime():0}}
 if(k==='ql')return {t:'قراءة «'+id+'»',l:id,ar:'spr'}}catch(e){}return null}
const tkSame=(s,k,id,n)=>!!s&&s.k===k&&String(s.id)===String(id)&&String(s.n==null?'':s.n)===String(n==null?'':n);
const tkFrom=(k,id,n)=>tkOpenL().find(i=>tkSame(i.task.src,k,id,n));
const TK_MKL={bk:'✅ اجعل قراءته مهمة',ql:'✅ اجعل قراءته مهمة',crs:'✅ مهمة لهذا المساق',lpe:'✅ اجعلها مهمة'};
function tkMkBtn(k,id,n,c,s){const o=tkFrom(k,id,n);return o?`<button type="button" class="${c} tkmk" data-act="open" data-id="${esc(o.id)}">${s?'✓ في مهامك':'✓ في مهامك · '+(TSK_ST[o.task.st]||TSK_ST.todo)[1]}</button>`:`<button type="button" class="${c} tkmk" data-act="tk_mk" data-k="${k}" data-id="${esc(id)}"${n==null?'':` data-n="${esc(n)}"`}>${s?'＋ مهمة':TK_MKL[k]||'✅ اجعله مهمة'}</button>`}
function tkMake(d){const n=d.n===undefined?undefined:d.n,O=tkOrig(d.k,d.id,n);if(!O){toast('تعذّر العثور على الأصل');return}if(d.k==='lpe')try{A.lp_close({id:d.id,n:d.n})}catch(e){}
 const src={k:d.k,id:d.id,t:String(O.l).slice(0,120)};if(n!==undefined)src.n=n;const t={ar:O.ar,src};if(O.due)t.due=O.due;if(O.rd)t.rd=O.rd;sheetTkNew(t,{t:O.t,x:O.x})}
function tkGoSrc(id){const i=S.items.find(x=>x.id===id),s=i&&(i.task||{}).src;if(!s)return;if(!tkOrig(s.k,s.id,s.n)){toast('لم يعد الأصل موجوداً');return}closeSheet();
 if(s.k==='acd')return A.acd_open({id:s.id});if(s.k==='bk')return A.rd_open({id:s.id});if(s.k==='ql'){navPush();sprGo('qlb');S.qbk=s.id;render();window.scrollTo(0,0);return}
 if(s.k==='crs'){navPush();const c=(PREFS.courses||[]).find(x=>x.id===s.id);if(c&&c.prog)S.uniP=c.prog;S.uniSec='crs';A.tab({t:'uni'});S.crs=s.id;render();window.scrollTo(0,0);return}
 if(s.k==='lp'||s.k==='lpe'){navPush();S.lnSec='prog';A.tab({t:'learn'});A.sd_lp({id:s.id});if(s.k==='lpe')sheetLpEp(s.id,s.n);return}
 const p=tkThesis();navPush();S.crs=null;S.uniSec='dash';S.uniP=p.id;S.phSec='psup';A.tab({t:'uni'});const e=[...document.querySelectorAll('#app [data-act=ph_actdone]')].find(x=>x.dataset.a===s.n);if(e){for(let q=e.closest('details');q;q=q.parentElement.closest('details'))q.open=true;e.scrollIntoView({block:'center'})}}
/* مطلب المشرف: إنجازه في أحد المكانين يُنجزه في الآخر */
{const f=A.tsk_st;A.tsk_st=function(d){const i=S.items.find(x=>x.id===d.id),s=i&&(i.task||{}).src;if(s&&s.k==='pha'){const a=tkAct(s.id,s.n);if(a&&!!a.done!==(d.k==='done')){a.done=d.k==='done';prefsSave()}}return f.apply(this,arguments)}}
{const f=A.ph_actdone;A.ph_actdone=function(d,el){tkAll().filter(i=>tkSame((i.task||{}).src,'pha',d.m,d.a)).forEach(i=>{const dn=!!el.checked;if((i.task.st==='done')===dn)return;i.task.st=dn?'done':'todo';if(dn)i.task.doneAt=Date.now();else delete i.task.doneAt;save()});return f.apply(this,arguments)}}
/* مواضع الزر */
{const f=acdPage;acdPage=function(i){const h=f.apply(this,arguments);try{return h.replace('</p></div>','</p>'+tkMkBtn('acd',i.id,null,'btn g')+'</div>')}catch(e){return h}}}
{const f=lpPage;lpPage=function(p){const h=f.apply(this,arguments);try{return h.replace(/(<div class="row lpacts">)/,(m)=>tkMkBtn('lp',p.id,null,'btn g w')+m)}catch(e){return h}}}
{const f=sheetLpEp;sheetLpEp=function(pid,n){const x=f.apply(this,arguments);try{const b=$('#sheet .lpstb');if(b&&!$('#sheet .tkmk'))b.insertAdjacentHTML('afterend',tkMkBtn('lpe',pid,n,'btn g w'))}catch(e){}return x}}
{const f=rdBookView;rdBookView=function(b0){const h=f.apply(this,arguments);try{const b=b0||rdB(S.rdB);if(!b||b.st==='done')return h;const i=h.indexOf('<div class="rdacts">'),j=h.indexOf('</div>',i);return i<0?h:h.slice(0,j)+tkMkBtn('bk',b.id,null,'btn g')+h.slice(j)}catch(e){return h}}}
{const f=crsView;crsView=function(c){const h=f.apply(this,arguments);try{const i=h.indexOf('<div class="card"><b>📌 الواجبات');return i<0?h:h.slice(0,i)+tkMkBtn('crs',c.id,null,'btn g w')+h.slice(i)}catch(e){return h}}}
{const f=phActRow;phActRow=function(d,{a,m}){const h=f.apply(this,arguments);return a.done?h:h.replace(/<\/label>$/,tkMkBtn('pha',m.id,a.id,'lnk',1)+'</label>')}}
{const f=sprQlb;sprQlb=function(){const h=f.apply(this,arguments);if(!S.qbk||!h.includes('ql_my'))return h;return h.replace(/(<button type="button" class="btn w qlmy")/,(m)=>tkMkBtn('ql',S.qbk,null,'btn g w')+m)}}
/* ——— المكان: القائمة الجانبية، والشريط السفلي، وصندوق الأفكار ——— */
IC.tasks='<path fill="currentColor" opacity=".5" d="M3 8c0-2.4 0-3.5.7-4.3C4.5 3 5.6 3 8 3h8c2.4 0 3.5 0 4.3.7.7.8.7 1.9.7 4.3v8c0 2.4 0 3.5-.7 4.3-.8.7-1.9.7-4.3.7H8c-2.4 0-3.5 0-4.3-.7C3 19.5 3 18.4 3 16V8Z"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="m6.8 8.6 1.2 1.2 2.2-2.5M6.8 15.4l1.2 1.2 2.2-2.5M13.3 8.9h4M13.3 15.7h4"/>';
PAGES.tsk=['tasks','المهام'];FTC_SEL.push('.tkhd');
{const f=sdTitle;sdTitle=function(T){return S.tab==='tsk'?'المهام':f(T)}}
/* رفّ «المهام» يُخفى من عرض «صندوق الأفكار»، وتبقى فيه إن كان فيه ما ليس مهمة. والبحث يصل إليها كما كان */
const tkHideSh=()=>!S.items.some(i=>i.field===BOX_LIB&&i.notebook===TASK_NB&&!isTk(i));
{const f=matches;matches=function(i){if(S.tab==='lib'&&S.fieldF===BOX_LIB&&!S.nbF&&!S.q&&!S.inbox&&!S.sciShow&&i&&tkInBox(i))return false;return f.apply(this,arguments)}}
const tkBoxView=f=>function(){const all=S.items,sh=SHELVES.find(d=>d.n===BOX_LIB),nb=sh&&sh.nb;if(!tkHideSh())return f.apply(this,arguments);S.items=all.filter(i=>!tkInBox(i));if(nb)sh.nb=nb.filter(n=>n!==TASK_NB);try{return f.apply(this,arguments)}finally{S.items=all;if(nb)sh.nb=nb}};
{const w=tkBoxView(boxesHTML),f=boxesHTML;boxesHTML=function(){return S.fieldF===BOX_LIB&&!S.nbF?w.apply(this,arguments):f.apply(this,arguments)}}
{const w=tkBoxView(shHead),f=shHead;shHead=function(){return S.fieldF===BOX_LIB&&!S.nbF&&!S.favV?w.apply(this,arguments):f.apply(this,arguments)}}
{const w=tkBoxView(sheetShSwitch),f=sheetShSwitch;sheetShSwitch=function(){return S.fieldF===BOX_LIB?w.apply(this,arguments):f.apply(this,arguments)}}
vMap=tkBoxView(vMap);
/* ——— طريقة الاستخدام ——— */
HLP.tsk={v:1,sec:'التنظيم',t:'المهام',steps:[['السكرتير الذكي','اكتب ما تريد إنجازه في جملة أو قلها بصوتك، ثم «✨ رتّبها لي». يستخرج المهمة وموعدها، ويربطها بمجالها ومشروعها أو كتابها. وتراجعها قبل أن تُضاف.'],['أضف مهمة بنفسك','اضغط «＋ يدوياً»، واكتبها، واختر مجالها، ومشروعها إن كانت لكتاب. أو اضغط «＋ مهمة هنا» تحت أي مشروع أو مجال فتُربط به وحدها.'],['من الأقسام الأخرى','زر «✅ اجعله مهمة» أو ما يشبهه في درس الأكاديمية، والبرنامج التعليمي وحلقاته، وصفحة الكتاب، والمساق، وكتب تزكية القلب. ولمطالب المشرف «＋ مهمة». يبقى الأصل في مكانه، ومن المهمة تعود إليه بـ«↗ افتح الأصل».'],['ترتيبها','«بالمشروع» أو «بالمجال» أعلى الصفحة. ومن «🏷️ المجالات» تضيف مجالاً وتسميه.'],['تابعها','«◐ بدأت» ثم «✓ أنجزت». المنجزة تنتقل إلى آخر الصفحة مطوية، وتظهر في «منجزات مشاريعي» في النمو الشخصي.'],['مهمة القراءة','في محرر المهمة افتح «📖 مهمة قراءة»، واختر الكتاب والصفحات، والرابط إن وُجد.'],['اقرأ ودوّن','يفتح لك الكتاب أو رابطه، وتحته النص والصفحة والعمر وتعليقك. كل فائدة تُحفظ موثّقة بالكتاب والصفحة، ويزيد العدد على المهمة.']],
 warn:['القُربات اليومية مكانها الروحانية، والواجبات والاختبارات مكانها صفحة الجامعة، ويظهر عددها هنا.','إن أنجزت مطلب المشرف من المهام أُنجز في صفحة الرسالة، والعكس.','المهام محفوظة في مكانها كما كانت، وأُخفي رفّها من «صندوق الأفكار» وحده.','ربط المهمة بمشروع لا يضيفها إلى مادته، فلا يقرؤها الذكاء في الخطة ولا المسودة.'],hidden:['تستطيع وضع «المهام» في الشريط السفلي من ☰ ← الإعدادات ← تخصيص الشريط السفلي.','ما تكتبه في «اقرأ ودوّن» يبقى إن خرجت إلى الكتاب ثم عدت.','في قارئ التطبيق، زر «💡 فائدة من عندي» يفتح تدوين المهمة إن فتحت الكتاب منها.']};
HLP_ORDER.push('tsk');{const f=hlpKey;hlpKey=function(){return S.tab==='tsk'?'tsk':f.apply(this,arguments)}}
