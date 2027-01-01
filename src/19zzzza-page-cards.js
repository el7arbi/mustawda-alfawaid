/* ——— 3.37: إعدادات الصفحة: إظهار بطاقاتها وإخفاؤها (طلب يحيى 1 يناير 2027) ———
   زر «⚙ إعدادات الصفحة» أعلى كل صفحة فيها أكثر من بطاقة. يعرض بطاقاتها وأقسامها، ولكل منها مفتاح. الإخفاء عرض فقط: لا يحذف بيانات ولا يوقف تذكيراً.
   المحفوظ: PREFS.pgHide[صفحة]=[مفاتيح]، وPREFS.pgName للأسماء. والرئيسية تستعمل نظامها نفسه (homeHide وhomeOrder) حتى لا يتعارض مع الضغطة المطوّلة.
   بطاقة جديدة في أي صفحة تدخل هنا وحدها. وما هو عنصر في قائمة (فائدة أو كتاب أو دعاء) يُضاف صنفه إلى PGS_L فيتبع عنوان قسمه. */
const PGS_L='.it,.lib,.qlit,.qlau,.fnbud,.plarea,.srsst,.stbar,.uask,.muted,.lpemp,.lpnol,.lpsum,.lpc,.lpeps,.rdempty,.prg,.qn,.capture,.tqfoc,.fnrev';
/* بطاقات لا عنوان واضحاً في أولها */
const PGS_N=[['.sdhero','بطاقة الترحيب'],['.sdtip','💡 نصيحة اليوم'],['.sdatt','🔔 يحتاج انتباهك'],['.sdrec','🕘 آخر ما فتحته'],['.fatt','⚠️ يحتاج انتباهك'],['.fsal','💼 دورة الراتب'],['.uhero','🗓 يومك الدراسي'],['.grhero:not(.plhero)','بطاقة اليوم'],['.plhero','📘 ملخص الخطة'],['.msprc','🕌 الصلاة'],['.qb','✅ قُرباتي اليوم'],['.wird','🌾 زاد اليوم'],['.pwtd','📣 منشور اليوم'],['.rdhero','بطاقة اليوم'],['.rdhm0','📖 تابع القراءة'],['.qltd','📜 فائدة اليوم'],['.qlst','📊 أرقام القسم'],['.rvu','📋 مراجعة اليوم'],['.cmrep','📝 تقرير الأسبوع'],['.cmonb','🚀 البداية'],['.plchk','🔍 فحص الخطة'],['.gshero','🧑‍🏫 استوديو الأهداف'],['.gshab','🔁 استوديو العادات'],['.cmsea','🗓 الموسم'],['.plent','📘 الخطة الشخصية'],['.grcta','🕌 أعمال يوم الجمعة'],['.rdtip','💡 نصيحة القراءة'],['.qllb','📚 فوائد رفّ التزكية'],['.mmtp','🌱 عمل اليوم'],[':has(>.deck)','📊 مجموعات المراجعة'],['.unit','🏫 جامعتي'],['.lhc','📚 تعلّم اليوم'],['.tqhd','📝 راجع تدوينك']];
/* المفتاح والاسم بلا أرقام ولا أسماء أشهر، حتى لا يعود المخفي مع أول الشهر */
const PGS_MO=/(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s*\d*/g,pgsK=t=>String(t||'').replace(PGS_MO,'').replace(/[^\u0621-\u064AA-Za-z]+/g,'').slice(0,20),pgsN=t=>String(t||'').replace(PGS_MO,'').replace(/\(\s*\d+\s*\)|^\s*\d+\s+/g,'').replace(/\s+/g,' ').trim().slice(0,46);
const pgsObj=k=>{const o=PREFS[k];return o&&typeof o==='object'&&!Array.isArray(o)?o:(PREFS[k]={})};
function pgsKey(){const t=S.tab;if(t==='home')return 'home';if(t==='fin')return 'fin.'+(FIN.sec||'dash');
 if(t==='uni'){let th=0;try{const p=uniSelP();th=p&&p.thesis}catch(e){}return 'uni.'+(th?'phd.'+(S.phSec||''):(S.uniSec||'dash'))+(S.crs?'.c':'')}
 if(t==='learn')return 'learn.'+(S.lnSec||'')+(S.lnSec==='read'&&S.rdB?'.b':S.lnSec==='prog'&&S.lpId?'.p':S.crs?'.c':'');
 if(t==='studio')return 'studio.'+(S.stSec||'')+(S.stSec==='auth'&&AU.k?'.p':'');if(t==='spr')return 'spr.'+(S.spSec||'');if(t==='grow')return 'grow.'+(S.grSec||'');return t}
const pgsTitle=()=>{if(S.tab==='home')return 'الرئيسية';const h=document.querySelector('#app .sthd h2'),b=document.querySelector('#top .brand'),x=(h||b);return x?pgsTx(x):'الصفحة'};
function pgsTx(e){const c=e.cloneNode(true);c.querySelectorAll('small,a,button,select,input,svg.sec,.secn,.sdfbt,.sdfkp').forEach(x=>x.remove());return (c.textContent||'').replace(/\s+/g,' ').trim()}
function pgsName(c){const m=PGS_N.find(x=>c.matches(x[0]));if(m)return m[1];for(const x of [...c.querySelectorAll('summary,h2,h3,b')].slice(0,4)){const t=pgsTx(x);if(t.length>2&&/[\u0621-\u064A]{3}/.test(t))return t.slice(0,46)}return pgsTx(c.firstElementChild||c).slice(0,46)}
/* وحدات الصفحة بترتيبها: البطاقة المستقلة، أو العنوان وما تحته. والعنوان الذي تحته بطاقات مستقلة يختفي حين تختفي كلها */
function pgsUnits(){const a=$('#app');if(!a||S.tab==='home'||a.querySelector('.hedbar'))return [];const P=pgsKey(),E=[...a.querySelectorAll('.card,details,.sec')].filter(c=>!c.parentElement.closest('.card,details,.overlay')),C={},U=[];
 const cls=c=>[...c.classList].filter(x=>!/^(card|mscard|ftc|msftc|fr|msprc|fsal0|sdfold|pgx|ok|on|off|now|near|late|empty|err|c|hbsm)$/.test(x)).join('.');
 E.forEach(c=>{const k=cls(c);if(k)C[k]=(C[k]||0)+1});
 const own=c=>!c.matches('.sec')&&!c.matches(PGS_L)&&!(cls(c)&&C[cls(c)]>3)&&!/^🔒/.test((c.textContent||'').trim()),N={};
 const key=(c,t)=>{const d=c.dataset.sdfk||'';let k=d&&!/^a:/.test(d)?d:cls(c)||pgsK(t);N[k]=(N[k]||0)+1;return N[k]>1?k+'#'+N[k]:k};
 let head=null;E.forEach(c=>{if(c.matches('.sec')){const t=pgsTx(c.firstElementChild||c).replace(/\s*·.*$/,'').slice(0,46)||pgsTx(c).slice(0,46),els=[];let sub=0;for(let e=c.nextElementSibling;e&&!e.matches('.sec');e=e.nextElementSibling){if((e.matches('.card,details')&&own(e))||[...e.querySelectorAll('.card,details')].some(x=>!x.parentElement.closest('.card,details')&&own(x))){sub=1;break}els.push(e)}
   head=null;if(els.length)U.push({k:'s:'+pgsK(t),t:pgsN(t),els:[c,...els]});else if(sub)U.push(head={h:c,kids:[]})}
  else if(own(c)){const t=pgsN(pgsName(c));if(!t)return;const u={k:key(c,t),t,els:[c]};U.push(u);if(head)head.kids.push(u)}});
 U.p=P;return U}
const pgsHid=p=>{const L=((PREFS&&PREFS.pgHide)||{})[p];return Array.isArray(L)?L:[]};
function pgsApply(){const a=$('#app');if(!a)return;let U=[];try{U=pgsUnits()}catch(e){}const p=pgsKey(),H=pgsHid(p),R=U.filter(u=>u.k);let ch=0;
 const put=(e,o)=>{if(e.classList.contains('pgx')!==o){e.classList.toggle('pgx',o);ch=1}};
 R.forEach(u=>{u.x=H.includes(u.k);u.els.forEach(e=>put(e,u.x))});U.forEach(u=>{if(u.h)put(u.h,u.kids.length>0&&u.kids.every(x=>x.x))});
 const show=S.tab==='home'?!HED&&!!a.querySelector('#hblocks'):R.length>1||H.length>0,wide=document.documentElement.classList.contains('wide')&&$('#top .brand'),n=S.tab==='home'?pgsHomeN():H.length;let b=$('#pgset');
 if(!show){if(b)b.remove()}else{const f=$('#fldbar'),at=f||null;
  if(!b||(wide?!b.closest('#top'):b.parentElement!==a)||(f&&b.previousElementSibling!==f)){if(b)b.remove();b=document.createElement('button');b.type='button';b.id='pgset';b.className='lnk';b.dataset.act='pgs_open';if(at)at.after(b);else if(wide)wide.after(b);else a.insertBefore(b,a.firstChild)}
  const t='⚙ إعدادات الصفحة'+(n?' ('+n+' مخفية)':'');if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=`<span class="i">⚙</span> <span class="t">إعدادات الصفحة</span>${n?` <small>${n} مخفية</small>`:''}`;b.setAttribute('aria-label',t)}}
 if(ch){try{fldBar();wdApply()}catch(e){}}}
{const _a=fldAll;fldAll=function(){const X=_a.apply(this,arguments),f=e=>!e.closest('.pgx');return {c:X.c.filter(f),d:X.d.filter(f),s:X.s.filter(f)}}}
{const _f=fldApply;fldApply=function(){const x=_f.apply(this,arguments);try{pgsApply()}catch(e){}return x}}
/* الرئيسية: أقسامها من hbOrder، ومعها صورة الدماغ أمام الاسم */
function pgsHome(){const cos=document.documentElement.dataset.skin==='cosmos',L=hbOrder().filter(k=>k!=='cons'||cos).map(k=>({k,t:hbLbl(k)+(k==='cons'&&brmOn()?' (البطاقة الكبيرة أسفل الصفحة)':''),off:hbHid(k),now:hbHid(k)||!!document.querySelector(`#hblocks .hb[data-hb="${k}"]`)}));
 if(cos)L.unshift({k:'brm',t:'✨ صورة الدماغ أمام الاسم',off:PREFS.brMini===0,now:true});return L}
/* البطاقة الكبيرة خلف صورتها ليست مخفية بطلبه، فلا تُعدّ */
const pgsHomeN=()=>pgsHome().filter(x=>x.off&&!(x.k==='cons'&&brmOn())).length;
const PGS_SET=p=>{const t=p.split('.')[0],k=p==='learn.prog'||p==='learn.prog.p'?'lpset':({home:'look',fin:'finset',grow:'grow',spr:'grow',uni:'study',review:'rev',lib:'libs',libd:'libs',map:'libs',inbox:'ibxset'})[t];return k&&SET_SECS.find(x=>x[0]===k)};
const pgsRow=(p,x)=>`<button type="button" class="pgsr${x.off?' off':''}" role="switch" aria-checked="${!x.off}" data-act="pgs_tg" data-p="${esc(p)}" data-k="${esc(x.k)}" data-n="${esc(x.t)}"><span><b>${esc(x.t)}</b>${x.now?'':'<small>لا تظهر الآن، وتظهر في وقتها</small>'}</span><i class="pgsw"></i></button>`;
function pgsList(p){if(p==='home')return pgsHome();const H=pgsHid(p),nm=((PREFS.pgName||{})[p])||{},L=p===pgsKey()?pgsUnits().filter(u=>u.k).map(u=>({k:u.k,t:u.t,off:H.includes(u.k),now:true})):[];
 H.filter(k=>!L.some(x=>x.k===k)).forEach(k=>L.push({k,t:nm[k]||k,off:true,now:false}));return L}
function sheetPgs(p){p=p||pgsKey();const L=pgsList(p),st=PGS_SET(p),nm=p==='home'?'الرئيسية':p===pgsKey()?pgsTitle():((PREFS.pgName||{})[p]||{})._||'الصفحة';
 openSheet(`<div class="hd" data-pgs="${esc(p)}"><h2>⚙ إعدادات ${esc(nm)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote" style="margin:0 0 10px">ما تطفئه يختفي من هذه الصفحة في كل أجهزتك. لا يُحذف شيء من بياناتك، ولا تتوقف تنبيهاتك.</p>
 <div class="pgsl">${L.map(x=>pgsRow(p,x)).join('')||'<div class="spnote">لا بطاقات في هذه الصفحة الآن.</div>'}</div>
 ${p==='home'?`<button type="button" class="btn g w" style="margin-top:12px" data-act="pgs_ord">↕️ رتّب البطاقات بالسحب</button>`:''}
 ${st?`<button type="button" class="setrow pgsx" data-act="pgs_sec" data-p="${st[0]}"><span class="sei">${st[1]}</span><span class="set"><b>إعدادات ${esc(st[2])}</b><small>${esc(st[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`:''}
 <button type="button" class="btn g w" style="margin-top:10px" data-act="pgs_all" data-p="${esc(p)}">أظهر الكل</button>`)}
function pgsSet(p,k,off,name){if(p==='home'){if(k==='brm')PREFS.brMini=off?0:1;else if(hbHid(k)!==off)hbHide(k);prefsSave();return}
 const o=pgsObj('pgHide'),L=pgsHid(p).filter(x=>x!==k);if(off)L.push(k);o[p]=L;if(off){const n=pgsObj('pgName');n[p]=Object.assign({},n[p],{[k]:name||k},p===pgsKey()?{_:pgsTitle()}:{})}prefsSave()}
const pgsShow=()=>{if(S.tab==='home')render();else pgsApply()};
Object.assign(A,{pgs_open:()=>sheetPgs(),pgs_ord:()=>{closeSheet();hbEnter()},pgs_sec:d=>{closeSheet();sheetSettings(d.p)},
 pgs_tg:(d,el)=>{const off=!el.classList.contains('off');pgsSet(d.p,d.k,off,d.n);el.classList.toggle('off',off);el.setAttribute('aria-checked',!off);pgsShow();
  if(d.p==='home'&&d.k==='brm'){const s=$('#sheet'),y=s?s.scrollTop:0;sheetPgs('home');if(s)s.scrollTop=y}},
 pgs_all:d=>{if(d.p==='home'){PREFS.homeHide=[];PREFS.brMini=1;prefsSave()}else{pgsObj('pgHide')[d.p]=[];prefsSave()}pgsShow();if($('#sheet .hd[data-set]'))sheetSettings('pgs');else sheetPgs(d.p);toast('✓ ظهرت كل البطاقات')},
 pgs_pg:d=>sheetPgs(d.p)});
/* باب في صفحة الإعدادات: الصفحات التي أُخفي منها شيء */
const pgsPages=()=>{const o=(PREFS&&PREFS.pgHide)||{},L=Object.keys(o).filter(p=>pgsHid(p).length).map(p=>[p,((PREFS.pgName||{})[p]||{})._||'صفحة',pgsHid(p).length]),h=pgsHomeN();return [['home','الرئيسية',h],...L]};
{const i=SET_SECS.findIndex(x=>x[0]==='look');SET_SECS.splice(i+1,0,['pgs','🧩','بطاقات الصفحات',()=>{const n=pgsPages().reduce((a,x)=>a+x[2],0);return n?n+' مخفية الآن':'أظهر بطاقات أي صفحة أو أخفها'},'sys'])}
{const _b=setSecBody;setSecBody=function(k){if(k!=='pgs')return _b.apply(this,arguments);return `<p class="spnote">في أعلى كل صفحة زر «⚙ إعدادات الصفحة»، ومنه تختار بطاقاتها. وهنا الصفحات التي أخفيت منها شيئاً.</p><div class="setlist">${pgsPages().map(([p,n,c])=>`<button class="setrow" data-act="pgs_pg" data-p="${esc(p)}"><span class="sei">${p==='home'?'🏠':'🧩'}</span><span class="set"><b>${esc(n)}</b><small>${c?c+' مخفية':'كل بطاقاتها ظاهرة'}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`}}
