/* v2.78: ترتيب صفحات «التعلّم الذاتي» بالأهمية، وإظهار القراءة في لوحة القسم، وربط القراءة بالمكتبة والفوائد (طلب يحيى 26 ديسمبر). */
/* 1) الترتيب: العادة اليومية أولاً، ثم مصادر التعلّم، ثم أدوات التثبيت، ثم القياس، ثم التعلّم عن التعلّم */
const LN_ORDER=['rev','read','prog','cards','memo','lect','quiz','case','mast','lsci'];
{const rk=k=>{const i=LN_ORDER.indexOf(k);return i<0?50:i};
 const L=LN_SECS.slice().sort((a,b)=>rk(a[0])-rk(b[0]));LN_SECS.length=0;L.forEach(x=>LN_SECS.push(x));
 const g=MENU.find(x=>x[0]==='التعلّم الذاتي');if(g){const head=g[1].filter(x=>x[1]==='learn'),rest=g[1].filter(x=>x[1]!=='learn').sort((a,b)=>rk(a[1]==='review'?'rev':a[1])-rk(b[1]==='review'?'rev':b[1]));g[1]=head.concat(rest)}}

/* 2) القراءة في لوحة التعلّم الذاتي */
function rdBookOf(i){if(!i)return null;const R=rdSt();if(i.field===LP_LIB&&i.notebook===LP_BKS){const t=String(i.topic||'');const b=R.b.find(b=>{const k=b.top||rdTop(b);return t===k||t.startsWith(k+' >')});if(b)return b}
 const rt=String((i.ref||{}).title||'').trim();if(rt){const n=s=>String(s||'').replace(/[\u064B-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();return R.b.find(b=>n(b.t)===n(rt))||null}return null}
sdLearn=function(){let q={total:0},due=0,mem=0,inc=[],progs=[],weps=0,rec=[],lect=0;const now=Date.now();
 try{q=srsQueue('')}catch(e){}try{due=dueCards().length}catch(e){}try{mem=memItems().filter(i=>(i.mem.due||0)<=now).length}catch(e){}try{inc=lpIncomplete(now)}catch(e){}try{lect=lcList().filter(x=>x.st==='rev').length}catch(e){}
 try{progs=lpProgs();progs.forEach(p=>lpEps(p).forEach(e=>{if(e.st==='done'&&e.dt){if(e.dt>now-7*DAY)weps++;rec.push([e.t||e.title||'حلقة',(p.title||'')+' · '+sdRel(e.dt),'sd_lp',` data-id="${p.id}"`,e.dt])}}))}catch(e){}
 let R={b:[],s:[],cfg:{}},cur=[],today=0,dm=30,rdd={d:0};try{R=rdSt();cur=R.b.filter(b=>b.st==='now');today=rdDays()[rdDay()]||0;dm=+R.cfg.dmin||30;rdd=rdDue();
  R.b.filter(b=>b.t&&b.st==='done'&&b.fin).forEach(b=>rec.push(['✓ '+b.t,'أنهيته · '+sdRel(b.fin),'rd_open',` data-id="${b.id}"`,b.fin]));
  const ls={};R.s.forEach(s=>{if(!ls[s.b]||s.d>ls[s.b].d)ls[s.b]=s});Object.values(ls).forEach(s=>{const b=rdB(s.b);if(b&&b.t&&b.st!=='done')rec.push(['📖 '+b.t,'جلسة '+(s.m||0)+' د'+(s.p2?' · حتى ص '+s.p2:'')+' · '+sdRel(s.d),'rd_open',` data-id="${b.id}"`,s.d])})}catch(e){}
 rec=rec.sort((a,b)=>b[4]-a[4]).slice(0,5).map(x=>x.slice(0,4));
 const att=[];let P={n:0,fw:0,cd:0,mz:[]};try{P=rvuParts()}catch(e){}if(P.n)att.push(['📋',sdN(P.n)+' في مراجعة اليوم: '+[P.fw&&sdN(P.fw)+' فائدة',P.cd&&sdN(P.cd)+' بطاقة',P.mz.length&&sdN(P.mz.length)+' تسميع'].filter(Boolean).join('، '),'rvu_all','']);
 try{if(cur.length){const L=R.s.filter(s=>cur.some(b=>b.id===s.b)),last=L.length?Math.max(...L.map(s=>s.d)):0,b=cur[0],gap=last?Math.floor((now-last)/DAY):-1;
  if(gap<0||gap>=2)att.push(['📖',(gap<0?'لم تبدأ جلسة':'لم تقرأ منذ '+sdN(gap)+' أيام')+' في «'+String(b.t).slice(0,28)+'»','rd_ses',` data-id="${b.id}"`]);
  else if(today<dm&&new Date().getHours()>=16)att.push(['⏱','بقي '+sdN(dm-today)+' دقيقة من هدف القراءة اليوم','rd_ses',` data-id="${b.id}"`])}
}catch(e){}
if(inc.length)att.push(['▶️',sdN(inc.length)+' برنامجاً لم تكمله منذ مدة','ln_sec',' data-p="prog"']);if(lect)att.push(['🎧',sdN(lect)+' محاضرة تنتظر مراجعتك','ln_sec',' data-p="lect"']);
 let rdc='';try{rdc=`<div class="sdrd">${rdHome()}</div>`}catch(e){}
 return sdHero('learn','مراجعاتك وقراءتك وبرامجك وتقدّمك',[[P.n,'مراجعة اليوم','tab',' data-t="review"'],[today,'دقيقة قراءة اليوم','ln_sec',' data-p="read"'],[weps,'حلقة هذا الأسبوع','ln_sec',' data-p="prog"'],[(()=>{try{return srsStats().streak}catch(e){return 0}})(),'يوماً متتالياً','tab',' data-t="review"']])+rdc+sdAtt(att,'learn')+sdTipCard('learn')+sdRecent('آخر ما أتممته',rec,'learn')};

/* 3) الربط بالمكتبة والفوائد */
/* بطاقة الفائدة: «صفحة الكتاب في قراءاتي» إن كانت من كتاب مسجّل */
{const _s=sheetItem;sheetItem=function(id){const r=_s.apply(this,arguments);try{const i=S.items.find(x=>x.id===id),b=rdBookOf(i),t=$('#sheet .itop');if(b&&t&&!t.querySelector('[data-act=rd_open]'))t.insertAdjacentHTML('beforeend',`<button data-act="rd_open" data-id="${b.id}">📖 الكتاب في قراءاتي</button>`)}catch(e){}return r}}
/* مجلد الكتاب في رف «الكتب والملخصات»: بطاقة تفتح صفحته */
{const _v=shView;shView=function(){let h=_v.apply(this,arguments);try{if(S.fieldF===LP_LIB&&S.nbF===LP_BKS&&S.topicF){const R=rdSt(),b=R.b.find(b=>{const k=b.top||rdTop(b);return S.topicF===k||String(S.topicF).startsWith(k+' >')||k.endsWith('> '+S.topicF)});
  if(b)h=`<button class="card rdlnk" data-act="rd_open" data-id="${b.id}">${rdCov(b,'sm')}<span><b>📖 ${esc(b.t)}</b><small>${esc((RD_ST.find(x=>x[0]===b.st)||[,b.st])[1]||'')}${b.pg?' · '+rdPct(b)+'%':''} · افتح صفحته في قراءاتي</small></span>${ic('chev')}</button>`+h}}catch(e){}return h}}
