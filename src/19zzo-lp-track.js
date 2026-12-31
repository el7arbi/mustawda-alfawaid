/* ——— 3.27: «البرنامج التكويني» (طلب يحيى، 31 ديسمبر 2026) ———
   ثلاثة مستويات: برنامج تكويني رئيسي ← برامج فرعية ← محاضرات كل برنامج.
   التكويني صف مستقل في المكتبة: lp={k:'track',sec,ct}. والبرنامج الفرعي برنامج كامل كما هو (رابطه وتجدّده وغلافه)، ويزيد عليه: lp.par=معرّف التكويني، وlp.po=ترتيبه.
   وفي المكتبة: التخصص ← البرنامج التكويني ← البرنامج الفرعي ← المحاضرة. وموضع كل برنامج من lpTopicOf وحدها. */
function trkAll(){return S.items.filter(i=>i.lp&&i.lp.k==='track')}
function trkGet(id){return id?S.items.find(i=>i.id===id&&i.lp&&i.lp.k==='track'):null}
function trkOf(p){return p&&p.lp&&p.lp.par?trkGet(p.lp.par):null}
const trkKids=t=>lpProgs().filter(p=>p.lp.par===t.id).sort((a,b)=>(+a.lp.po||0)-(+b.lp.po||0)||(a.created-b.created));
const trkSt=t=>{const K=trkKids(t);return {K,e:K.reduce((a,p)=>a+lpTot(p),0),d:K.reduce((a,p)=>a+lpDone(p),0),f:K.filter(lpFin).length,pt:K.reduce((a,p)=>a+lpStats(p).pts,0)}};
const trkTp=(sec,t)=>sec+' > '+t.replace(/>/g,'›');
function trkMk(t,sec){lpEnsure();t=t.trim();const x=fix({title:t,text:'برنامج تكويني: '+t,type:'أخرى',degree:'تأليفي',field:LP_LIB,notebook:LP_CRS,topic:trkTp(sec,t),icon:'🧭',source:'',lp:{k:'track',sec,ct:Date.now()}});S.items.unshift(x);lpSub(sec);lpSub(x.topic);return x}
function trkAdd(t,L){let n=trkKids(t).reduce((a,p)=>Math.max(a,+p.lp.po||0),0);L.forEach(p=>{if(p.lp.par===t.id)return;const o=p.topic;p.lp.par=t.id;p.lp.po=++n;lpPlace(p,o)})}
function trkOut(p){const o=p.topic;delete p.lp.par;delete p.lp.po;lpPlace(p,o)}
const trkSub=s=>`${lpCn(s.K.length,'برنامج فرعي واحد','برنامجان فرعيان','برامج فرعية','برنامجاً فرعياً')} · ${s.d} من ${s.e||'؟'} محاضرة${s.K.length&&s.f===s.K.length?' · مكتمل ✓':''}`;
const trkBar=s=>s.e?`<i class="grtb"><i style="width:${Math.round(s.d*100/s.e)}%"></i></i>`:'';
function trkCard(t){const s=trkSt(t),c=t.lp.cov||(s.K.find(p=>p.lp.cov)||{lp:{}}).lp.cov;return `<div class="card lpc"><button class="lpcb" data-act="trk_open" data-id="${t.id}">${c?`<span class="lpi lpcov">${lpCovImg(c)}</span>`:'<span class="lpi">🧭</span>'}<span class="lpct"><b>${esc(t.title)}</b><small>${s.K.length?trkSub(s):'لا برامج فرعية بعد'}</small>${trkBar(s)}</span></button></div>`}
{const f=lpList;lpList=function(){const h=f.apply(this,arguments),sh=S.lpSh||'',L=trkAll().filter(t=>!sh||t.lp.sec===sh||trkKids(t).some(p=>lpSecsOf(p).includes(sh))).sort((a,b)=>b.created-a.created);let r=h;
 if(!L.length)return r;const k=r.search(/<div class="lpgh">|<p class="muted lpnone">/),b=`<div class="lpgh">🧭 البرامج التكوينية <small>· ${L.length}</small></div>${L.map(trkCard).join('')}`;return k<0?r+b:r.slice(0,k)+b+r.slice(k)}}
/* صفحته: كل برنامج فرعي يُفتح عن محاضراته */
function trkPg(t){const s=trkSt(t),nx=s.K.map(p=>({p,e:lpFin(p)?null:lpNextEp(p)})).find(x=>x.e);S.trkO=S.trkO||{};
 return `<div class="sthd"><button class="ib" data-act="trk_back" aria-label="رجوع">${ic('chev')}</button><h2>🧭 ${esc(t.title)}</h2><button type="button" class="ib" data-act="trk_edit" data-id="${t.id}" aria-label="عدّل البرنامج التكويني">✏️</button></div>
 <div class="card"><div class="lpbig"><b>${s.d} من ${s.e||'؟'}</b> <small class="muted">محاضرة · ${lpCn(s.K.length,'برنامج فرعي واحد','برنامجان فرعيان','برامج فرعية','برنامجاً فرعياً')}${s.pt?' · '+lpPtsAr(s.pt):''}</small></div>${trkBar(s)}${nx?`<button type="button" class="btn w" data-act="lp_ep" data-id="${nx.p.id}" data-n="${nx.e.n}">▶ ${nx.e.st==='stop'?'استأنف':'التالية'}: ${esc(lpEpLbl(nx.p,nx.e))}</button>`:s.K.length&&s.f===s.K.length?'<b class="trkok">🏅 أتممت البرنامج التكويني كله</b>':''}</div>
 ${s.K.some(avHas)?avTabs():''}
 ${s.K.map((p,i)=>{const o=S.trkO[p.id]!=null?S.trkO[p.id]:!!(nx&&nx.p===p),E=lpEps(p),dn=lpDone(p),tt=lpTot(p);return `<div class="card trkk ${o?'on':''}" data-fldx="1"><button type="button" class="trkh" data-act="trk_tg" data-id="${p.id}" aria-expanded="${o}"><span class="trkn">${lpFin(p)?'✓':i+1}</span><span class="lpft"><b>${esc(p.title)}</b><small>${dn} من ${tt||'؟'}${lpWho(p)?' · 🎙 '+esc(lpWho(p)):''}</small></span><i class="trkc">${o?'▾':'◂'}</i></button>
 ${o?`${E.map(e=>avRow(p,e,`<button type="button" class="lpep" data-act="lp_ep" data-id="${p.id}" data-n="${e.n}"><span class="lpst ${e.st==='done'?'d':e.st==='stop'?'p':''}">${e.st==='done'?'✓':e.st==='stop'?'⏸':e.n}</span><span class="lpet"><b>${esc(e.t||'المحاضرة '+e.n)}</b>${avTag(p,e)}</span></button>`)).join('')||'<small class="muted">لا محاضرات بعد.</small>'}<div class="row trkb"><button type="button" class="btn g" data-act="lp_open" data-id="${p.id}">افتح صفحته</button><button type="button" class="ib" data-act="trk_mv" data-id="${p.id}" data-d="-1" aria-label="قدّمه" ${i?'':'disabled'}>↑</button><button type="button" class="ib" data-act="trk_mv" data-id="${p.id}" data-d="1" aria-label="أخّره" ${i<s.K.length-1?'':'disabled'}>↓</button></div>`:''}</div>`}).join('')}
 <div class="card"><b>أضف برنامجاً فرعياً</b><div class="row trkb"><button type="button" class="btn" data-act="trk_newsub" data-id="${t.id}">＋ جديد</button><button type="button" class="btn g" data-act="trk_pick" data-id="${t.id}">📚 من برامجي</button></div></div>
 <div class="row lpacts"><button type="button" class="btn g" data-act="cvr_open" data-id="${t.id}">🖼 الغلاف</button><button type="button" class="btn g" data-act="trk_lib" data-id="${t.id}">📂 في المكتبة</button></div>`}
{const f=vLpSec;vLpSec=function(){if(!S.lpId&&S.trk&&!S.mht){const t=trkGet(S.trk);if(t)return trkPg(t);S.trk=''}
 let h=f.apply(this,arguments);try{const p=S.lpId&&lpGet(S.lpId),t=trkOf(p);if(t){const i=h.indexOf('</h2></div>');if(i>=0)h=h.slice(0,i+11)+`<button type="button" class="lnk trkin" data-act="trk_open" data-id="${t.id}">🧭 ضمن «${esc(t.title)}»</button>`+h.slice(i+11)}}catch(e){}return h}}
{const f=lpCard;lpCard=function(p){const h=f.apply(this,arguments),t=trkOf(p);if(!t)return h;const i=h.indexOf('<span class="lpct">'),j=h.indexOf('</b>',i);return i<0||j<0?h:h.slice(0,j+4)+`<small class="lpsx">🧭 ضمن «${esc(t.title)}»</small>`+h.slice(j+4)}}
function sheetTrk(id,L){const t=trkGet(id),P=lpProgs().filter(p=>!trkOf(p)||(t&&p.lp.par===t.id)),on=new Set(t?trkKids(t).map(p=>p.id):(L||[])),sec=t?t.lp.sec:(S.lpSh||(P[0]?lpSecOf(P[0]):'نفسي'));
 openSheet(`<div class="hd"><h2>${t?'✏️ '+esc(t.title):'🧭 برنامج تكويني'}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" for="trk_t">اسمه</label><input id="trk_t" class="f" maxlength="120" value="${esc(t?t.title:'')}" placeholder="مثل: دبلوم الإرشاد الأسري">
 <label class="l" for="trk_s">تخصصه (مجلده في المكتبة)</label><select id="trk_s" class="f">${LP_SH.map(([n,e])=>`<option value="${n}" ${n===sec?'selected':''}>${e} ${n}</option>`).join('')}</select>
 <label class="l">برامجه الفرعية</label>${P.length?`<div class="card mht_c_splst">${P.map(p=>`<label class="mht_c_spck"><input type="checkbox" class="trkck" value="${p.id}" ${on.has(p.id)?'checked':''}><span class="lpft"><b>${esc(p.title)}</b><small>${lpCn(lpTot(p),'محاضرة واحدة','محاضرتان','محاضرات','محاضرة')}</small></span></label>`).join('')}</div>`:'<small class="muted">لا برامج متاحة. احفظه الآن ثم أضف إليه.</small>'}
 <small class="muted">يبقى كل برنامج فرعي برابطه ومحاضراته ونقاطه، وتنتقل مجلداته في المكتبة تحت مجلد البرنامج التكويني.</small>
 <button type="button" class="btn w" data-act="trk_save" data-id="${t?t.id:''}">✓ احفظ</button>${t?`<button type="button" class="lnk" data-act="trk_del" data-id="${t.id}" style="color:var(--danger)">احذف البرنامج التكويني (تبقى برامجه الفرعية ونقاطها)</button>`:''}`)}
/* اختيار التكويني في صفحة إضافة البرنامج وتعديله */
{const f=sheetLpNew;sheetLpNew=function(id){const r=f.apply(this,arguments);try{const T=trkAll(),p=id?lpGet(id):null,cur=p?p.lp.par||'':S.trkNew||'',a=$('#sheet .lpnm');if(!p)S.trkNew='';if(T.length&&a&&!$('#lp_par'))a.insertAdjacentHTML('beforeend',`<label class="l" for="lp_par">ضمن برنامج تكويني</label><select id="lp_par" class="f"><option value="">— برنامج مستقل —</option>${T.map(t=>`<option value="${t.id}" ${t.id===cur?'selected':''}>🧭 ${esc(t.title)}</option>`).join('')}</select>`)}catch(e){}return r}}
{const f=A.lp_save;A.lp_save=async function(d){const s=$('#lp_par'),v=s?s.value:null,bf=new Set(lpProgs().map(p=>p.id)),r=await f.apply(this,arguments);if(v===null)return r;const p=d&&d.id?lpGet(d.id):lpProgs().find(x=>!bf.has(x.id));if(p&&(p.lp.par||'')!==v&&!$('#sheet.on #lp_t')){const t=trkGet(v);if(t)trkAdd(t,[p]);else trkOut(p);save();render()}return r}}
const trkGo=id=>{S.trk=id;S.mht='';S.lpId=null;S.lpSum=null;render();window.scrollTo(0,0)};
{const f=A.ln_sec;if(f)A.ln_sec=function(){S.trk='';return f.apply(this,arguments)}}
{const f=A.tab;A.tab=function(){S.trk='';return f.apply(this,arguments)}}
{const f=A.mht_open;A.mht_open=function(){S.trk='';return f.apply(this,arguments)}}
{const f=A.lp_back;A.lp_back=function(){const p=lpGet(S.lpId),t=trkOf(p);if(S.trk&&(!t||t.id!==S.trk))S.trk='';return f.apply(this,arguments)}}
Object.assign(A,{
 trk_open:d=>trkGo(d.id),trk_back:()=>trkGo(''),trk_new:()=>sheetTrk(''),trk_edit:d=>sheetTrk(d.id),trk_pick:d=>sheetTrk(d.id),
 trk_tg:d=>{S.trkO=S.trkO||{};const b=document.querySelector('.trkh[data-id="'+d.id+'"]');S.trkO[d.id]=!(b&&b.getAttribute('aria-expanded')==='true');render()},
 trk_mv:d=>{const p=lpGet(d.id),t=trkOf(p);if(!t)return;const K=trkKids(t),i=K.indexOf(p),j=i+ +d.d;if(j<0||j>=K.length)return;K.splice(i,1);K.splice(j,0,p);K.forEach((x,n)=>x.lp.po=n+1);S.trkO=S.trkO||{};S.trkO[p.id]=true;save();render()},
 trk_newsub:d=>{S.trkNew=d.id;sheetLpNew()},
 trk_lib:d=>{const t=trkGet(d.id);if(!t)return;if(typeof libFrom==='function')libFrom();S.tab='lib';S.fieldF=LP_LIB;S.nbF=LP_CRS;S.topicF=t.topic;render();window.scrollTo(0,0)},
 trk_save:d=>{const n=$('#trk_t').value.trim(),sec=$('#trk_s').value;if(!n){toast('اكتب اسم البرنامج التكويني');return}const tp=trkTp(sec,n),dup=trkAll().find(x=>x.topic===tp&&x.id!==d.id)||lpProgs().find(x=>x.topic===tp);if(dup){toast('في هذا التخصص برنامج بالاسم نفسه. غيّر الاسم');return}
  const I=new Set([...document.querySelectorAll('#sheet .trkck')].filter(c=>c.checked).map(c=>c.value));let t=trkGet(d.id);
  if(!t)t=trkMk(n,sec);else if(t.topic!==tp){const o=t.topic;t.title=n;t.text='برنامج تكويني: '+n;t.lp.sec=sec;t.topic=tp;lpSub(sec);lpSub(tp);S.items.forEach(i=>{if((!i.lp||i.lp.k==='note'&&i.lp.pid===t.id)&&i.field===LP_LIB&&i.notebook===LP_CRS&&i.topic===o)i.topic=tp});trkKids(t).forEach(p=>lpPlace(p,p.topic));mhtUnsub(o)}
  trkKids(t).filter(p=>!I.has(p.id)).forEach(trkOut);trkAdd(t,lpProgs().filter(p=>I.has(p.id)).reverse().sort((a,b)=>a.created-b.created));prefsSave();save();closeSheet();trkGo(t.id);toast('✓ حُفظ «'+n+'»')},
 trk_del:d=>{const t=trkGet(d.id);if(!t||!confirm('حذف «'+t.title+'»؟ تبقى برامجه الفرعية ومحاضراتها ونقاطها، وتعود برامج مستقلة.'))return;const o=t.topic;trkKids(t).forEach(trkOut);S.items.forEach(i=>{if(i.lp&&i.lp.k==='note'&&i.lp.pid===t.id)delete i.lp});S.items=S.items.filter(i=>i.id!==t.id);mhtUnsub(o);prefsSave();save();closeSheet();trkGo('')}});
try{HLP.prog.steps.push(['البرنامج التكويني','من «＋ إضافة» اختر «برنامج تكويني». يجمع برامج فرعية تحت برنامج رئيسي، ولكل برنامج محاضراته. اختر برامجه من القائمة، أو أضفها من صفحته، أو من درايف: المجلد الرئيسي ومجلداته الفرعية مرة واحدة.']);
 HLP.prog.hidden.push('مجلدات المكتبة تتبع البرامج: إن نقلت برنامجاً أو غيّرت اسمه انتقلت نقاطه معه، وأُزيل المجلد القديم إن خلا.')}catch(e){}
