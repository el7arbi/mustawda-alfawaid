/* الروحانية (v2.96، اختيار يحيى أ في 28 ديسمبر 2026): قسم مستقل بلوحة يوم وخمسة أبواب.
   البيانات كما كانت في PREFS.grow (sp وkh وlog وwird)، فلم يُنقل شيء ولم يُحذف، وتبقى القُربات محسوبة في محاسبة اليوم.
   «تزكية القلب»: رفّ كتب من data/wird.json (wabil وkt، ووصف الكتب في bk، والموضوعات في tp)، وكل مقطع يتحوّل إلى فائدة. */
const SPR=[['adh','📿','الأذكار والدعاء'],['qrn','📖','القرآن والختمة'],['qlb','🤍','تزكية القلب'],['mws','🌙','مواسم الخيرات'],['qrb','✅','قُرباتي ومتابعتها']];
function sprGo(k){closeSheet();S.spSec=k||'';S.qbk='';S.qtp='';A.tab({t:'spr'})}
const sprHd=(t,p,a)=>`<div class="sthd"><button class="ib" data-act="${a||'spr_sec'}" data-p="${esc(p||'')}" aria-label="رجوع">${ic('chev')}</button><h2>${t}</h2></div>`;
/* ——— نصوص تزكية القلب ——— */
let QLB=null;
function qlbAll(){const D=WIRD.d;if(!D)return [];if(QLB&&QLB.d===D)return QLB.L;const L=[],add=(k,a)=>(a||[]).forEach((x,i)=>{const r=x.s||'«الوابل الصيب» لابن القيم، ص '+x.pg;L.push({k,i,id:k+'.'+wirdHash(x.t+x.x.slice(0,40)).toString(36),t:x.t,x:x.x,r,p:x.p||'',b:(r.match(/«([^»]+)»/)||[])[1]||''})});
 add('w',D.wabil);Object.keys(D.kt||{}).forEach(k=>add(k,D.kt[k]));QLB={d:D,L};return L}
const qlbBk=()=>((WIRD.d||{}).bk||[]),qlbTp=()=>((WIRD.d||{}).tp||[]);
const qlbRd=()=>{const W=wirdCfg();return W.hr=W.hr||{}};
function qlbN(L){const R=qlbRd();return L.filter(x=>R[x.id]).length}
const qlbFw=x=>S.items.find(i=>i.source_app==='qalb'&&i.text.includes(x.r)&&(i.title===x.t||i.text.startsWith(x.x.slice(0,60))));
function qlbIt(x,op){const rd=qlbRd()[x.id],fw=qlbFw(x),d=`data-id="${esc(x.id)}"`;
 return `<details class="card c qlit ${rd?'rd':''}" ${op?'open':''} data-q="${esc(x.id)}"><summary><span class="qltt"><b>${esc(x.t)}</b><small>${esc(x.r)}</small></span>${rd?`<i class="qlok" aria-label="قرأته">${ic('check')}</i>`:''}</summary>
 <div class="qlx">${esc(x.x)}</div>
 <div class="row qlbt"><button type="button" class="btn" data-act="ql_fw" ${d}>${fw?'✓ في فوائدك':'💡 حوّلها إلى فائدة'}</button><button type="button" class="btn g" data-act="ql_rd" ${d}>${rd?'↺ لم أقرأه':'✓ قرأته'}</button><button type="button" class="ib" data-act="ql_cp" ${d} aria-label="انسخ">📋</button><button type="button" class="ib" data-act="ql_pub" ${d} aria-label="أضفه للنشر">📣</button></div></details>`}
/* مقطع اليوم هو نفسه مقطع «زاد اليوم» */
function qlbToday(){const it=wirdItem('w',Date.now(),(S.wdAlt||{}).w);if(!it)return '';const b=(it.r.match(/«([^»]+)»/)||[])[1]||'';
 const q=qlbAll().find(y=>y.x===it.x);
 return `<div class="card qltd"><button type="button" class="qltdb" data-act="wd_open" data-k="w"><small>📜 مقطع اليوم${wdDone('w')?' · قرأته':''}</small><b>${esc(it.t)}</b><span>${esc(it.x.replace(/\s+/g,' ').slice(0,150))}${it.x.length>150?'…':''}</span><em>«${esc(b)}»</em></button>${q?`<div class="row qlbt"><button type="button" class="btn" data-act="ql_fw" data-id="${esc(q.id)}">${qlbFw(q)?'✓ في فوائدك':'💡 حوّلها إلى فائدة'}</button><button type="button" class="btn g" data-act="ql_pub" data-id="${esc(q.id)}">📣 للنشر</button></div>`:''}</div>`}
/* ما خرج من الرفّ إلى المكتبة: المقاطع نصوص مرفقة بالتطبيق، ولا تدخل المكتبة إلا حين تُقيَّد */
const QL_AT=['الشريعة الإسلامية','الزاد اليومي','تزكية القلب'];
const qlbMine=b=>S.items.filter(i=>i.source_app==='qalb'&&(!b||i.source===b));
const qlN=(n,a)=>n===1?a[0]:n===2?a[1]:n+' '+(n<=10?a[2]:a[3]);
function qlbLib(){const n=qlbMine().length;return `<div class="card qllb"><span aria-hidden="true">📚</span><div><b>${n?'في مكتبتك '+qlN(n,['فائدة واحدة','فائدتان','فوائد','فائدة'])+' من هذا الرفّ':'لم تُقيّد فائدة من هذا الرفّ بعد'}</b><small>${n?'':'ما تقيّده يُحفظ في '}${QL_AT.join(' ← ')}</small></div>${n?'<button type="button" class="btn g" data-act="ql_lib">افتحها</button>':''}</div>`}
function qlbMineHTML(b){const F=qlbMine(b);return F.length?`<details class="card qlau qlmn"><summary><span class="qltt"><b>💡 فوائدي من هذا الكتاب</b><small>${qlN(F.length,['فائدة واحدة','فائدتان','فوائد','فائدة'])}</small></span></summary>${F.map(i=>`<button type="button" class="qlbk" data-act="open" data-id="${i.id}"><span class="qlbt2"><b>${esc(i.title||i.text.slice(0,60))}</b></span><span class="sech">${ic('chev')}</span></button>`).join('')}</details>`:''}
function sprQlb(){if(!WIRD.d){wirdLoad().then(d=>{if(d&&S.tab==='spr')render()});return sprHd('🤍 تزكية القلب')+'<div class="card"><small class="muted">تُحمَّل النصوص…</small></div>'}
 const L=qlbAll(),B=qlbBk(),T=qlbTp();
 if(S.qbk){const o=B.find(b=>b[0]===S.qbk),M=L.filter(x=>x.b===S.qbk);if(o)return sprHd('📕 '+esc(o[0]),'','ql_back')+`<div class="card qlbh"><b>${esc(o[1])}</b><small>توفي سنة ${esc(o[2])}هـ${o[3]?' · '+esc(o[3]):''}</small><div class="kv"><span>قرأت</span><span id="ql_n">${qlbN(M)} من ${M.length}</span></div>${grBar(M.length?qlbN(M)*100/M.length:0)}<button type="button" class="btn w qlmy" data-act="ql_my" data-b="${esc(o[0])}">✍️ قيّد فائدة من عندك</button></div>${qlbMineHTML(o[0])}<p class="spnote qlhint">ظلّل أي جزء من النص، فيظهر شريط لتحويله إلى فائدة أو نشره.</p>${M.map((x,i)=>qlbIt(x)).join('')}`}
 if(S.qtp){const o=T.find(t=>t[0]===S.qtp),M=L.filter(x=>x.p===S.qtp);if(o)return sprHd(o[1]+' '+esc(o[2]),'','ql_back')+`<div class="card qlbh"><div class="kv"><span>قرأت</span><span id="ql_n">${qlbN(M)} من ${M.length}</span></div>${grBar(M.length?qlbN(M)*100/M.length:0)}</div>${M.map(x=>qlbIt(x)).join('')}`}
 const au=[...new Set(B.map(b=>b[1]))],fw=S.items.filter(i=>i.source_app==='qalb').length;
 return sprHd('🤍 تزكية القلب')+qlbToday()+`<div class="card qlst"><div><b>${L.length}</b><small>مقطعاً</small></div><div><b>${B.length}</b><small>كتاباً ورسالة</small></div><div><b>${qlbN(L)}</b><small>قرأتها</small></div><div><b>${fw}</b><small>صارت فوائد</small></div></div>${qlbLib()}
 <div class="sec sdds"><span>بحسب الموضوع</span></div><div class="qltp">${T.map(t=>{const n=L.filter(x=>x.p===t[0]).length;return `<button type="button" class="qltb" data-act="ql_t" data-p="${t[0]}"><span aria-hidden="true">${t[1]}</span><b>${esc(t[2])}</b><small>${n}</small></button>`}).join('')}</div>
 <div class="sec sdds"><span>رفّ الكتب</span></div>${au.map(a=>{const bs=B.filter(b=>b[1]===a),AM=L.filter(x=>bs.some(b=>b[0]===x.b)),ar=qlbN(AM);return `<details class="card qlau" data-au="${esc(a)}" ${(S.qlO||{})[a]?'open':''}><summary><span class="qltt"><b>${esc(a)}</b><small>ت ${esc(bs[0][2])}هـ · ${qlN(bs.length,['كتاب واحد','كتابان','كتب','كتاباً'])} · ${qlN(AM.length,['مقطع','مقطعان','مقاطع','مقطعاً'])}${ar?' · قرأت '+ar:''}</small></span></summary>${bs.map(b=>{const M=L.filter(x=>x.b===b[0]),r=qlbN(M);return `<button type="button" class="qlbk" data-act="ql_b" data-p="${esc(b[0])}"><span class="qlsp" aria-hidden="true"></span><span class="qlbt2"><b>${esc(b[0])}</b><small>${M.length} ${M.length>10?'مقطعاً':'مقاطع'}${r?' · قرأت '+r:''}</small></span><span class="sech">${ic('chev')}</span></button>`}).join('')}</details>`}).join('')}
 <p class="spnote">مقاطع مختارة بنصّها من المكتبة الشاملة، ومع كل مقطع كتابه وصفحته، وعلامات الترقيم من التطبيق. ولقراءة كتاب كامل أضفه في «قراءاتي».</p>
 <button type="button" class="btn g w" data-act="drw_go" data-k="ln" data-v="read">📗 افتح «قراءاتي»</button>`}
/* ——— الأذكار والدعاء ——— */
function sprAdh(){wirdLoad();if(!WIRD.d)wirdLoad().then(d=>{if(d&&S.tab==='spr')render()});const ph=wirdPhase(),D=(WIRD.d||{}).adhkar||[],set=Object.values(WIRD_PH).map(p=>{const k=p[0],c=wdN(k),dn=wdDone(k);return `<button type="button" class="card spad ${k===ph?'now':''}" data-act="wd_open" data-k="${k}"><span class="spai">${p[2]}</span><span class="spat"><b>${esc(p[3])}${k===ph?' <i>الآن</i>':''}</b><small>${dn?'✓ أتممتها':c.n?(c.r+c.s?wdSum(k):c.n+' ذكراً · '+esc(wirdT(k))):'…'}</small>${c.n?wdBar(k):''}</span><span class="sech">${ic('chev')}</span></button>`}).join('');
 return sprHd('📿 الأذكار والدعاء')+set+tsbCard()+(D.length?`<div class="sec sdds"><span>ذكر ودعاء (${D.length})</span></div>${D.map((x,i)=>`<details class="card c qlit"><summary><span class="qltt"><b>${esc(x.t)}</b></span></summary><div class="qlx">${esc(x.x)}</div><small class="wdr">${esc(x.r)}</small><div class="row qlbt"><button type="button" class="btn g" data-act="sp_dcp" data-i="${i}">📋 انسخ</button></div></details>`).join('')}`:'')+`<button type="button" class="btn g w" data-act="wd_cfg">⚙ أوقات زاد اليوم وإشعاراته</button>`}
/* ——— بقية الأبواب ——— */
function sprQrn(){const G=grSt(),L=grLogR(grD()),R=G.sp.filter(x=>x.on&&/قرآن|القرآن|سورة|الكهف|الملك|آية|حفظ/.test(x.t)&&grSpOn(Date.now()).some(y=>y.id===x.id));
 return sprHd('📖 القرآن والختمة')+grKhCard()+(R.length?`<div class="card"><b>اليوم</b>${R.map(x=>grSpRow(x,L)).join('')}</div>`:'')+`<button type="button" class="btn g w" data-act="drw_go" data-k="ln" data-v="cards">🃏 محفوظاتي</button>`}
/* طاعات الموسم الجاري، وهي نفسها في «قُرباتي اليوم» */
function sprMsDeeds(){const D=msDeeds(Date.now()),L=grLogR(grD());return D.length?`<div class="card"><b>طاعات اليوم</b>${D.map(x=>grSpRow(x,L)).join('')}</div>`:''}
const sprMws=()=>sprHd('🌙 مواسم الخيرات')+msCard().replace(/<button class="grlnk" data-act="ms_all">[^<]*<\/button>/,'')+mmTipCard()+sprMsDeeds()+mmYear()+msListHTML();
const sprQrb=()=>sprHd('✅ قُرباتي ومتابعتها')+friCard()+grSpToday()+qbMonth()+`<button class="btn g w" data-act="gr_spset">⚙ اختيار القُربات وأهدافها</button>`+qbFadl()+grEv('sp');
/* عدّاد كل باب في اللوحة */
function sprTile(k){const now=Date.now(),L=grLogR(grD());try{
 if(k==='adh'){const p=wirdPhase(now),c=wdN(p);return [wdDone(p)?'✓':c.n?c.r+c.s+' / '+c.n:'—',wirdS(p)[3],wdDone(p)?100:c.n?(c.r+c.s)*100/c.n:0]}
 if(k==='qrn'){const K=grKh();return K?[K.pct+'%','نصيب اليوم '+K.share+' صفحة',K.pct]:['ابدأ','حدّد صفحتك وموعد الختم',0]}
 if(k==='qlb'){const A=qlbAll(),n=qlbN(A);return [A.length?n+' / '+A.length:'—',qlbBk().length?qlbBk().length+' كتاباً ورسالة':'مقاطع من كتب التزكية',A.length?n*100/A.length:0]}
 if(k==='mws'){const s=msState(),a=s.act[0],u=s.up[0];return a?[a.s.sh||a.s.n,a.len>1?`اليوم ${msDayIdx(a)} من ${a.len}`:'اليوم',100]:u?[msDaysTxt(u.days),u.s.sh||u.s.n,Math.max(4,(60-u.days)*100/60)]:['—','',0]}
 const O=grSpOn(now),n=O.filter(x=>grSpDone(x,L)).length;return [O.length?n+' / '+O.length:'—','قُرباتك اليوم',O.length?n*100/O.length:0]}catch(e){return ['—','',0]}}
function sprDash(){const now=Date.now();
 return `<div class="sec sprs"><span>💠 الروحانية</span><small>${esc(grHijAr(now))}</small></div>${prayerCard()}${qbCard()}<div class="grtiles sprt">${SPR.filter(x=>x[0]!=='qrb').map(([k,e,n])=>{const t=sprTile(k);return `<button class="grtile" data-act="spr_sec" data-p="${k}"><span class="grti">${e}</span><small>${n}</small><b>${esc(String(t[0]))}</b><em>${esc(t[1])}</em><i class="grtb"><i style="width:${Math.round(Math.max(0,Math.min(100,t[2])))}%"></i></i></button>`}).join('')}<!--yd--></div>
 ${mmTipCard()}${friCard()}${wirdCard()}`}
function vSpr(){grSt();msState();return ({adh:sprAdh,qrn:sprQrn,qlb:sprQlb,mws:sprMws,qrb:sprQrb}[S.spSec]||sprDash)()}
/* ——— الربط: القائمة، والصفحات، والمسارات القديمة ——— */
PAGES.spr=['spirit','الروحانية'];MENU_IC['الروحانية']='💠';
{const i=MENU.findIndex(x=>x[0]==='النمو الشخصي');MENU.splice(i<0?MENU.length:i,0,['الروحانية',[['sp','','💠','لوحة اليوم'],...SPR.map(([k,e,n])=>['sp',k,e,n])]]);const g=MENU.find(x=>x[0]==='النمو الشخصي');if(g){const j=g[1].findIndex(x=>x[0]==='gr'&&x[1]==='sp');if(j>=0)g[1].splice(j,1)}}
{const _s=sdTitle;sdTitle=function(T){return S.tab==='spr'?'الروحانية':_s(T)}}
{const _g=A.gr_sec;A.gr_sec=function(d){if(d&&d.p==='sp'){sprGo('');return}return _g.apply(this,arguments)}}
{const _g=A.gr_go;A.gr_go=function(d){if(d&&d.v==='sp'){sprGo('');return}return _g.apply(this,arguments)}}
{const _g=A.drw_go;A.drw_go=function(d){if(d&&(d.k==='sp'||(d.k==='gr'&&d.v==='sp'))){drwClose();sprGo(d.k==='sp'?d.v:'');return}return _g.apply(this,arguments)}}
/* لوحة النمو: بطاقة واحدة للجانب الروحي بدل الصلاة وزاد اليوم والقُربات، فكلها في قسمها */
let SPR_IN=false;
[['prayerCard',()=>prayerCard,f=>{prayerCard=f}],['wirdCard',()=>wirdCard,f=>{wirdCard=f}],['friCard',()=>friCard,f=>{friCard=f}]].forEach(([n,g,s])=>{const o=g();s(function(){return SPR_IN?'':o.apply(this,arguments)})});
function sprGrowCard(){const now=Date.now(),L=grLogR(grD()),O=grSpOn(now),n=O.filter(x=>grSpDone(x,L)).length,p=wirdPhase(now),c=wdN(p);let nx='';try{const l=prLoc(),T=prTimes(now,l.lat,l.lng,prMethodKey(l)),x=PR_NAMES.find(q=>q[0]!=='sunrise'&&T[q[0]]>now);nx=x?x[1]+' '+new Date(T[x[0]]).toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'}):'الفجر غداً'}catch(e){}
 return `<button type="button" class="card sprgc" data-act="spr_sec" data-p=""><span class="spai">💠</span><span class="spat"><b>الروحانية</b><small>${nx?'الصلاة القادمة: '+nx+' · ':''}القُربات ${n} من ${O.length}${c.n?' · '+wirdS(p)[3]+(wdDone(p)?' ✓':' '+(c.r+c.s)+' من '+c.n):''}</small>${grBar(O.length?n*100/O.length:0)}</span><span class="sech">${ic('chev')}</span></button>`}
{const _g=vGrow;vGrow=function(){if(S.grSec==='sp'){S.grSec='';S.tab='spr';S.spSec='';document.body.dataset.tab='spr';chrome();return vSpr()}if(S.grSec)return _g.apply(this,arguments);let h;SPR_IN=true;try{h=_g.apply(this,arguments)}finally{SPR_IN=false}
 h=h.replace(/<button class="grtile" data-act="gr_sec" data-p="sp">[\s\S]*?<\/button>/,'');const w=htCut(h,h.indexOf('<div class="card"><div class="grct"><b>📿 الروحانية اليوم'));const c=sprGrowCard();if(w)h=h.slice(0,w[0])+h.slice(w[1]);
 const m='<div class="sec">🌱 النمو الشخصي</div>',q=h.indexOf(m);return q>=0?h.slice(0,q+m.length)+c+h.slice(q+m.length):c+h}}
{const _p=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(/^spr/.test(g)){sprGo(g.slice(4));return}return _p(u)}}
/* تحويل النص إلى فائدة: إن ظُلّل جزء من المقطع أُخذ وحده */
let QL_SEL={id:'',t:''};
document.addEventListener('selectionchange',()=>{if(S.tab!=='spr')return;const s=getSelection(),t=String(s||'').trim();if(!t)return;const n=s.anchorNode,e=n&&(n.nodeType===1?n:n.parentElement),q=e&&e.closest&&e.closest('.qlit[data-q]');if(q&&e.closest('.qlx')&&q.contains(s.focusNode)){QL_SEL={id:q.dataset.q,t,at:Date.now()};clearTimeout(QL_T);QL_T=setTimeout(()=>{const y=qlbAll().find(z=>z.id===QL_SEL.id);qlBar(y&&qlSelIn(QL_SEL.t,y.x)?1:0)},350)}});
let QL_T=0;
/* الجزء المظلَّل كما هو في النص الأصلي: صيغ الدعاء تُعرض رمزاً وهي في النص كلمات، والمسافات قد تختلف */
function qlSelIn(t,x){t=String(t||'').trim();if(t.length<8)return '';if(x.includes(t))return t;try{const m=x.match(new RegExp([...t.replace(/\s+/g,' ')].map(c=>HON_NAME[c]?'\\s*(?:'+c+'|[(﴿\\[]?\\s*'+honPat(HON_NAME[c])+'\\s*[)﴾\\]]?)':c===' '||c==='\u202F'?'\\s*':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')));return m?m[0].trim():''}catch(e){return ''}}
/* شريط التظليل أسفل الشاشة، لأن قائمة الهاتف تظهر عند النص نفسه */
function qlBar(on){let b=$('#qlbar');if(!on||S.tab!=='spr'){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='qlbar';b.innerHTML='<button type="button" class="btn" data-act="ql_selfw">💡 فائدة</button><button type="button" class="btn g" data-act="ql_selpub">📣 للنشر</button><button type="button" class="ib" data-act="ql_selx" aria-label="إلغاء">'+ic('x')+'</button>';b.addEventListener('pointerdown',e=>e.preventDefault());document.body.appendChild(b)}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.au){S.qlO=S.qlO||{};S.qlO[d.dataset.au]=d.open}},true);
{const _r=render;render=function(){if(S.tab!=='spr'||S.spSec!=='qlb')qlBar(0);return _r.apply(this,arguments)}}
function qlbPre(x,part){const b=qlbBk().find(q=>q[0]===x.b)||[];return {title:part?'':x.t,text:(part||x.x)+'\n'+x.r,field:'الشريعة الإسلامية',notebook:'الزاد اليومي',topic:'تزكية القلب',source:x.b,author:b[1]||'',source_app:'qalb'}}
Object.assign(A,{
 spr_sec:d=>sprGo(d.p),
 ql_b:d=>{S.qbk=d.p;S.qtp='';render();window.scrollTo(0,0)},
 ql_t:d=>{S.qtp=d.p;S.qbk='';render();window.scrollTo(0,0)},
 ql_back:()=>{S.qbk='';S.qtp='';render();window.scrollTo(0,0)},
 ql_rd:d=>{const R=qlbRd(),x=qlbAll().find(q=>q.id===d.id);if(!x)return;if(R[x.id])delete R[x.id];else R[x.id]=1;prefsSave();const e=document.querySelector(`.qlit[data-q="${CSS.escape(x.id)}"]`);if(e)e.outerHTML=qlbIt(x,!R[x.id]);const M=qlbAll().filter(q=>S.qbk?q.b===S.qbk:q.p===S.qtp),n=$('#ql_n');if(n){n.textContent=qlbN(M)+' من '+M.length;const b=n.closest('.card').querySelector('.grbar');if(b)b.style.setProperty('--p',Math.round(qlbN(M)*100/M.length)+'%')}},
 ql_fw:d=>{const x=qlbAll().find(q=>q.id===d.id);if(!x)return;const part=QL_SEL.id===x.id&&Date.now()-QL_SEL.at<20000?qlSelIn(QL_SEL.t,x.x):'';qlBar(0);QL_SEL={id:'',t:''};const f=!part&&qlbFw(x);if(f){A.open({id:f.id});return}sheetCapture(null,qlbPre(x,part));if(part)toast('أُخذ الجزء الذي ظلّلته')},
 ql_selpub:()=>{const x=qlbAll().find(q=>q.id===QL_SEL.id),part=x&&qlSelIn(QL_SEL.t,x.x);qlBar(0);QL_SEL={id:'',t:''};if(!part)return;const P=qlbPre(x,part);let i=S.items.find(y=>y.source_app==='qalb'&&y.text===P.text);if(!i){P.title=x.t;i=fix(P);S.items.push(i);save()}sheetPub(i.id)},
 ql_selfw:()=>{QL_SEL.at=Date.now();A.ql_fw({id:QL_SEL.id})},
 ql_selx:()=>{qlBar(0);QL_SEL={id:'',t:''};try{getSelection().removeAllRanges()}catch(e){}},
 ql_my:d=>{const b=qlbBk().find(q=>q[0]===d.b);if(!b)return;sheetCapture(null,Object.assign(qlbPre({b:b[0],t:'',x:'',r:''},''),{title:'',text:''}))},
 ql_lib:()=>{libFrom();S.fieldF=QL_AT[0];S.nbF=QL_AT[1];S.topicF=QL_AT[2];S.q='';A.tab({t:'lib'})},
 ql_cp:async d=>{const x=qlbAll().find(q=>q.id===d.id);if(!x)return;try{await navigator.clipboard.writeText(x.t+'\n\n'+x.x+'\n'+x.r);toast('✓ نُسخ')}catch(e){toast('تعذّر النسخ')}},
 ql_pub:d=>{const x=qlbAll().find(q=>q.id===d.id);if(!x)return;let i=qlbFw(x);if(!i){i=fix(qlbPre(x,''));S.items.push(i);save()}sheetPub(i.id)},
 sp_dcp:async d=>{const x=((WIRD.d||{}).adhkar||[])[+d.i];if(!x)return;try{await navigator.clipboard.writeText(x.x+'\n'+x.r);toast('✓ نُسخ')}catch(e){toast('تعذّر النسخ')}}});
A.ms_go=()=>sprGo('mws');A.gr_day=()=>{if(isFri())sheetFri();else sprGo('qrb')};
/* بعد حفظ الفائدة تُحدَّث علامة المقطع */
{const _c=closeSheet;closeSheet=function(){const was=$('#sheet')&&$('#sheet').classList.contains('on'),r=_c.apply(this,arguments);if(was&&S.tab==='spr'&&S.spSec==='qlb')setTimeout(()=>{document.querySelectorAll('.qlit[data-q]').forEach(e=>{const x=qlbAll().find(q=>q.id===e.dataset.q),b=e.querySelector('[data-act=ql_fw]');if(x&&b)b.textContent=qlbFw(x)?'✓ في فوائدك':'💡 حوّلها إلى فائدة'})},350);return r}}
