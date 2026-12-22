/* ---------- المراجعة المتباعدة: FSRS (افتراضياً) أو SM-2 ---------- */
const DAY=864e5,MIN=6e4;
const SRSD={algo:'fsrs',ret:0.9,newDay:20,revDay:200,learn:[1,10],relearn:[10],grad:1,easy:4,ease:2.5,easyBonus:1.3,hard:1.2,minEase:1.3,maxIvl:36500};
const srsCfg=()=>{let loc={};try{loc=JSON.parse(localStorage.getItem('srscfg')||'{}')}catch(e){}return Object.assign({},SRSD,PREFS.srs||loc)};
function srsDays(){let a=[];try{a=JSON.parse(localStorage.getItem('srsdays')||'[]')}catch(e){}return [...new Set(a.concat(PREFS.srsDays||[]))].sort((x,y)=>x-y).slice(-400)}
function srsMigrate(){let ch=false;try{const loc=JSON.parse(localStorage.getItem('srscfg')||'null');if(loc&&!PREFS.srs){PREFS.srs=loc;ch=true}}catch(e){}const d=srsDays();if(d.length!==(PREFS.srsDays||[]).length){PREFS.srsDays=d;ch=true}if(ch&&cloud&&user)prefsSave()}
const sod=(t=Date.now())=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const eod=()=>sod()+DAY-1;
const inDeck=(i,deck)=>{if(!deck)return true;const [f,nb]=deck.split('|');return i.field===f&&(!nb||i.notebook===nb)};
const studyable=i=>!isQuick(i)&&i.srs!=='susp';
function srsQueue(deck){const c=srsCfg(),now=Date.now(),E=eod(),T=sod();
 const pool=S.items.filter(i=>studyable(i)&&inDeck(i,deck));
 const learn=pool.filter(i=>(i.srs==='learn'||i.srs==='relearn')&&i.next<=now+20*MIN).sort((a,b)=>a.next-b.next);
 const revAll=pool.filter(i=>i.srs==='review'&&i.next<=E).sort((a,b)=>a.next-b.next);
 const revDone=S.items.filter(i=>i.lst>=T&&i.srs==='review'&&i.fst<T).length;
 const rev=revAll.slice(0,Math.max(0,c.revDay-revDone));
 const newToday=S.items.filter(i=>i.fst>=T).length;
 const nw=pool.filter(i=>i.srs==='new').sort((a,b)=>a.created-b.created).slice(0,Math.max(0,c.newDay-newToday));
 return {learn,rev,nw,total:learn.length+rev.length+nw.length,newLeft:pool.filter(i=>i.srs==='new').length}}
function due(){return [...Array(srsQueue('').total)]}
function nextCard(q){const now=Date.now();const l=q.learn.filter(i=>i.next<=now);if(l.length)return l[0];
 // تناوب بين الجديد والمراجعة كما في أنكي
 if(q.rev.length&&(!q.nw.length||(S.revCount||0)%4!==3))return q.rev[0];if(q.nw.length)return q.nw[0];if(q.rev.length)return q.rev[0];return q.learn[0]||null}
const fuzz=d=>d<3?d:Math.round(d*(0.95+Math.random()*0.1));
/* FSRS-5: نموذج الذاكرة بثلاثة مكونات (الاستقرار، والصعوبة، واحتمال التذكر) */
const FW=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const F_DEC=-0.5,F_FAC=19/81;
const fClampD=d=>Math.min(10,Math.max(1,d));
const fR=(t,S)=>Math.pow(1+F_FAC*t/S,F_DEC);
const fIvl=(S,r)=>Math.max(1,S/F_FAC*(Math.pow(r,1/F_DEC)-1));
const fS0=g=>Math.max(0.1,FW[g-1]);
const fD0=g=>fClampD(FW[4]-Math.exp(FW[5]*(g-1))+1);
const fDn=(D,g)=>{const d1=D+(-FW[6]*(g-3))*(10-D)/9;return fClampD(FW[7]*fD0(4)+(1-FW[7])*d1)};
const fSucc=(D,S,R,g)=>S*(1+Math.exp(FW[8])*(11-D)*Math.pow(S,-FW[9])*(Math.exp(FW[10]*(1-R))-1)*(g===2?FW[15]:1)*(g===4?FW[16]:1));
const fFail=(D,S,R)=>Math.min(S,FW[11]*Math.pow(D,-FW[12])*(Math.pow(S+1,FW[13])-1)*Math.exp(FW[14]*(1-R)));
const fShort=(S,g)=>S*Math.exp(FW[17]*(g-3+FW[18]));
function fsInit(i){if(i.fs_s>0&&i.fs_d>0)return {S:i.fs_s,D:i.fs_d};if((i.srs==='review'||i.srs==='relearn')&&i.ivl>0){return {S:Math.max(0.5,i.ivl),D:fClampD(5+(2.5-(i.ease||2.5))*4)}}return null}
function fsrsNext(i,g){const c=srsCfg(),now=Date.now(),r=Math.min(0.97,Math.max(0.7,+c.ret||0.9));
 const o={srs:i.srs||'new',step:i.step||0,ease:i.ease||c.ease,ivl:i.ivl||0,lapses:i.lapses||0,reps:(i.reps||0)+1};
 let st=fsInit(i);const days=i.lst?Math.max(0,(now-i.lst)/DAY):0;
 if(!st){st={S:fS0(g),D:fD0(g)}}
 else if(days<1&&o.srs!=='review'){st={S:fShort(st.S,g),D:fDn(st.D,g)}}
 else{const R=fR(Math.max(days,0.01),st.S);st=g===1?{S:fFail(st.D,st.S,R),D:fDn(st.D,g)}:{S:fSucc(st.D,st.S,R,g),D:fDn(st.D,g)}}
 st.S=Math.min(36500,Math.max(0.1,st.S));o.fs_s=Math.round(st.S*100)/100;o.fs_d=Math.round(st.D*100)/100;o.ease=Math.round((2.5-(st.D-5)/4)*100)/100;
 const learning=o.srs==='new'||o.srs==='learn',steps=learning?c.learn:c.relearn;const toReview=()=>{let iv=Math.min(c.maxIvl,Math.round(fIvl(st.S,r)));if(g===4)iv=Math.max(iv,2);o.srs='review';o.step=0;o.ivl=fuzz(iv);o.next=sod()+o.ivl*DAY+4*3600e3};
 if(o.srs==='review'){if(g===1){o.lapses++;o.srs='relearn';o.step=0;o.ivl=Math.max(1,Math.round(fIvl(st.S,r)));o.next=now+c.relearn[0]*MIN;return o}
  let iv=Math.round(fIvl(st.S,r));const cur=i.ivl||1;if(g===2)iv=Math.max(Math.min(iv,Math.round(cur*1.2)+1),cur>1?cur:1);if(g===3)iv=Math.max(iv,cur+1);if(g===4)iv=Math.max(iv,cur+2);
  o.ivl=Math.min(c.maxIvl,fuzz(iv));o.next=sod()+o.ivl*DAY+4*3600e3;return o}
 if(o.srs==='new'){o.srs='learn';o.step=0}
 if(g===1){o.step=0;o.next=now+steps[0]*MIN}
 else if(g===2){const a=steps[o.step]||steps[0],b=steps[o.step+1];o.next=now+Math.round((b?(a+b)/2:a*1.5))*MIN}
 else if(g===3){o.step++;if(o.step>=steps.length)toReview();else o.next=now+steps[o.step]*MIN}
 else toReview();
 return o}
// يحسب الحالة التالية للبطاقة بحسب التقدير: 1 إعادة، 2 صعب، 3 جيد، 4 سهل
function srsNext(i,g){if(srsCfg().algo!=='sm2')return fsrsNext(i,g);const c=srsCfg(),now=Date.now();const o={srs:i.srs||'new',step:i.step||0,ease:i.ease||c.ease,ivl:i.ivl||0,lapses:i.lapses||0,reps:(i.reps||0)+1};
 const learning=o.srs==='new'||o.srs==='learn',steps=learning?c.learn:c.relearn;
 if(learning||o.srs==='relearn'){
  if(o.srs==='new'){o.srs='learn';o.step=0}
  if(g===1){o.step=0;o.next=now+steps[0]*MIN}
  else if(g===2){const a=steps[o.step]||steps[0],b=steps[o.step+1];o.next=now+Math.round((b?(a+b)/2:a*1.5))*MIN}
  else if(g===3){o.step++;if(o.step>=steps.length){if(o.srs==='relearn'){o.srs='review';o.ivl=Math.max(1,o.ivl)}else{o.srs='review';o.ivl=c.grad}o.step=0;o.next=sod()+o.ivl*DAY+4*3600e3}else o.next=now+steps[o.step]*MIN}
  else{const iv=o.srs==='relearn'?Math.max(o.ivl+1,1):c.easy;o.srs='review';o.ivl=iv;o.step=0;o.next=sod()+iv*DAY+4*3600e3}
  return o}
 // بطاقة في المراجعة
 const late=Math.max(0,(now-i.next)/DAY);
 if(g===1){o.lapses++;o.ease=Math.max(c.minEase,o.ease-0.2);o.ivl=1;o.srs='relearn';o.step=0;o.next=now+c.relearn[0]*MIN;return o}
 let iv;if(g===2){o.ease=Math.max(c.minEase,o.ease-0.15);iv=Math.max(o.ivl+1,o.ivl*c.hard)}
 else if(g===3){iv=Math.max(o.ivl+1,(o.ivl+late/2)*o.ease)}
 else{o.ease+=0.15;iv=Math.max(o.ivl+2,(o.ivl+late)*o.ease*c.easyBonus)}
 o.ivl=Math.min(c.maxIvl,fuzz(Math.round(iv)));o.next=sod()+o.ivl*DAY+4*3600e3;return o}
function fmtIvl(ms){const m=ms/MIN;if(m<60)return m<1.5?'دقيقة':Math.round(m)+' د';const h=m/60;if(h<20)return Math.round(h)+' ساعة';const d=Math.round(ms/DAY);if(d<=1)return 'يوم';if(d===2)return 'يومان';if(d<=10)return d+' أيام';if(d<31)return d+' يوماً';const mo=Math.round(d/30.4*10)/10;if(mo<12)return mo+' شهر';return Math.round(d/36.5)/10+' سنة'}
const ivlLabel=(i,g)=>{const o=srsNext(i,g);return fmtIvl(o.next-Date.now())};
let srsUndo=null;
function srsGrade(id,g){const i=S.items.find(x=>x.id===id);if(!i)return;srsUndo={id,prev:{fs_s:i.fs_s,fs_d:i.fs_d,srs:i.srs,step:i.step,ease:i.ease,ivl:i.ivl,lapses:i.lapses,reps:i.reps,next:i.next,fst:i.fst,lst:i.lst}};
 const wasState=i.srs;const o=srsNext(i,g);Object.assign(i,o);const now=Date.now();if(!i.fst)i.fst=now;i.lst=now;if(wasState==='review')S.revCount=(S.revCount||0)+1;
 S.rv={show:false,typed:''};save();render();
 if(sb&&user)sb.from('srs_log').insert({item_id:id,grade:g,state:wasState,ivl:o.ivl,at:now}).then(()=>{})}
function srsUndoLast(){if(!srsUndo)return;const i=S.items.find(x=>x.id===srsUndo.id);if(i){Object.assign(i,srsUndo.prev);save();S.rv={show:false,typed:''};S.rvForce=i.id;render();toast('تراجعت عن آخر تقدير')}srsUndo=null}
function srsStats(){const T=sod();const st={nw:0,learn:0,young:0,mature:0,susp:0};S.items.filter(i=>!isQuick(i)).forEach(i=>{if(i.srs==='susp')st.susp++;else if(i.srs==='new')st.nw++;else if(i.srs!=='review')st.learn++;else if(i.ivl>=21)st.mature++;else st.young++});
 st.today=S.items.filter(i=>i.lst>=T).length;
 let streak=0;try{const days=srsDays();const set=new Set(days);let d=sod();if(!set.has(d))d-=DAY;while(set.has(d)){streak++;d-=DAY}}catch(e){}st.streak=streak;return st}
function markStudyDay(){try{const a=srsDays(),t=sod();if(a.includes(t))return;a.push(t);const L=a.slice(-400);localStorage.setItem('srsdays',JSON.stringify(L));PREFS.srsDays=L;prefsSave()}catch(e){}}
function deckRows(){const rows=[{k:'',n:'كل المكتبات',e:'🧠'}];SHELVES.forEach(d=>{if(S.items.some(i=>i.field===d.n&&studyable(i)))rows.push({k:d.n,n:d.n,e:libE(d.n)})});
 return rows.map(r=>{const q=srsQueue(r.k);return `<div class="deck ${S.deck===r.k?'on':''}" data-act="rv_deck" data-k="${esc(r.k)}"><span class="dn">${r.e} ${esc(r.n)}</span><span class="dc"><b class="cn">${q.nw.length}</b><b class="cl">${q.learn.length}</b><b class="cr">${q.rev.length}</b></span></div>`}).join('')}
/* ---------- مثير البطاقة: سؤال أو حجب عبارة ---------- */
const rvBody=i=>bodyNoTitle(i).replace(YTRE,'').trim();
const PR_INF=new Set();
function prOk(i){const p=i.pr;if(!p)return false;if(p.k==='c')return !!p.h&&rvBody(i).includes(p.h);return p.k==='q'&&!!p.q}
function prLocal(i){const b=rvBody(i);const W=[...b.matchAll(/\S+/g)];if(W.length>=4&&W.length<=70){const st=Math.floor(W.length*0.6),a=W[st].index,e=W[W.length-1].index+W[W.length-1][0].length;return {k:'c',h:b.slice(a,e),m:'local',at:Date.now()}}
 return {k:'q',q:'ما خلاصة هذه الفائدة'+(i.topic?' في «'+i.topic.split('>').pop().trim()+'»':i.notebook?' من رف «'+i.notebook+'»':'')+'؟',m:'local',at:Date.now()}}
function prFind(b,h){if(!h)return '';if(b.includes(h))return h;const strip=x=>x.replace(/[\u064B-\u0652\u0670\u0640]/g,'');const sb2=strip(b),sh=strip(h).trim();const k=sb2.indexOf(sh);if(k<0)return '';
 let n=-1,a=-1,e=-1;for(let j=0;j<b.length;j++){if(!/[\u064B-\u0652\u0670\u0640]/.test(b[j]))n++;if(n===k&&a<0)a=j;if(n===k+sh.length-1){e=j+1;break}}return a>=0&&e>a?b.slice(a,e):''}
async function prGen(list,avoid){list=list.filter(i=>i&&!isVault(i)&&!PR_INF.has(i.id));if(!list.length)return 0;list.forEach(i=>PR_INF.add(i.id));let n=0;
 try{const j=parseJSON(await ai('rvp',{items:list.map((i,k)=>({c:k+1,ty:i.type,nb:i.notebook||i.field,h:i.title||'',t:rvBody(i),av:avoid&&avoid[i.id]||''}))}));
  (j&&j.r||[]).forEach(x=>{const i=list[+x.c-1];if(!i)return;let p=null;if(x.k==='c'){const h=prFind(rvBody(i),String(x.h||'').trim());if(h)p={k:'c',h,m:'ai',at:Date.now()}}if(!p&&x.q)p={k:'q',q:String(x.q).trim().slice(0,300),m:'ai',at:Date.now()};if(p){i.pr=p;n++}})}
 catch(e){}finally{list.forEach(i=>PR_INF.delete(i.id))}
 list.forEach(i=>{if(!prOk(i)&&!(avoid&&avoid[i.id]))i.pr=prLocal(i)});save();return n}
let PR_BUSY=false;
async function rvPrefetch(q){if(PR_BUSY)return;const L=[].concat(q.learn,q.rev,q.nw).filter(i=>!prOk(i)&&!isVault(i)).slice(0,10);if(!L.length)return;
 if(!S.aiOn){L.forEach(i=>i.pr=prLocal(i));save();if(S.tab==='review'&&S.rvOn&&!S.rv.show)render();return}
 PR_BUSY=true;try{await prGen(L)}finally{PR_BUSY=false}if(S.tab==='review'&&S.rvOn&&!S.rv.show)render()}
function prMask(i){const b=rvBody(i),p=i.pr;const k=b.indexOf(p.h);return esc(b.slice(0,k))+'<span class="rvgap" style="width:'+Math.min(14,Math.max(3,Math.round([...p.h].length*0.55)))+'em"></span>'+esc(b.slice(k+p.h.length))}
function prMark(i){const b=rvBody(i),p=i.pr;if(!p||p.k!=='c'||!b.includes(p.h))return linkify(b);const k=b.indexOf(p.h);return linkify(b.slice(0,k))+'<mark class="rvhit">'+esc(p.h)+'</mark>'+linkify(b.slice(k+p.h.length))}
function sheetPrEdit(id){const i=S.items.find(x=>x.id===id);if(!i)return;const p=prOk(i)?i.pr:{k:'q',q:''};
 openSheet(`<div class="hd"><h2>تعديل البطاقة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">نوع الاختبار</label><select id="pr_k" class="f"><option value="q" ${p.k==='q'?'selected':''}>سؤال</option><option value="c" ${p.k==='c'?'selected':''}>حجب عبارة من النص</option></select>
 <div id="pr_qw"><label class="l">السؤال</label><textarea id="pr_q" class="f" rows="3">${esc(p.k==='q'?p.q:'')}</textarea></div>
 <div id="pr_cw"><label class="l">العبارة التي تُحجب (انسخها من النص كما هي)</label><input id="pr_h" class="f" value="${esc(p.k==='c'?p.h:'')}"><div class="spnote" style="margin:6px 0 0">النص: ${esc(rvBody(i).slice(0,400))}</div></div></div>
 <button class="btn w" data-act="pr_save" data-id="${id}">${ic('check')} حفظ</button>`);
 const k=$('#pr_k'),sw=()=>{$('#pr_qw').style.display=k.value==='q'?'':'none';$('#pr_cw').style.display=k.value==='c'?'':'none'};k.onchange=sw;sw()}
function vReview(){S.rv=S.rv||{show:false,typed:''};
 if(!S.rvOn){const st=srsStats(),q=srsQueue(S.deck||'');const c=srsCfg();
  return `<div class="sec"><span>المراجعة المتباعدة</span><a data-act="rv_cfg">الإعدادات</a></div>
  <div class="card srsst"><div><b>${st.today}</b><span>بطاقة اليوم</span></div><div><b>${st.streak}</b><span>أيام متتالية</span></div><div><b>${st.mature}</b><span>راسخة</span></div><div><b>${st.nw}</b><span>لم تُدرس</span></div></div>
  <div class="card" style="padding:6px 14px"><div class="deck hd2"><span>المجموعة</span><span class="dc"><b class="cn">جديد</b><b class="cl">تعلّم</b><b class="cr">مراجعة</b></span></div>${deckRows()}</div>
  ${q.total?`<button class="btn w" style="width:100%;margin-top:6px" data-act="rv_start">${ic('play')} ابدأ الدراسة (${q.total})</button>`:`<div class="empty" style="padding:18px 0">${ic('check').replace('class="i"','class="i" style="width:40px;height:40px;color:var(--ok)"')}<div style="margin-top:6px;font-weight:600;color:var(--ink)">أنجزت مراجعة اليوم في هذه المجموعة</div>${q.newLeft?`بقي ${q.newLeft} بطاقة جديدة؛ تُعرض ${c.newDay} منها كل يوم.`:''}</div>`}
  <div class="spnote">كل فائدة بطاقة: يُعرض عليك سؤال عنها، أو نصها وقد حُجبت عبارته الجوهرية، فتستحضر الجواب، ثم تكشف الجواب وتقيّم تذكّرك، فيحدد البرنامج موعد ظهورها التالي بخوارزمية ${c.algo==='sm2'?'أنكي (SM-2)':'FSRS التي تقدّر احتمال تذكرك لكل بطاقة وتعيدها قبل أن تنساها بقليل، عند نسبة تذكر '+Math.round((+c.ret||0.9)*100)+'%'}: ما تتقنه يتباعد، وما تنساه يعود قريباً.</div>`}
 const q=srsQueue(S.deck||'');let i=S.rvForce?S.items.find(x=>x.id===S.rvForce):nextCard(q);S.rvForce=null;
 if(!i){S.rvOn=false;markStudyDay();return `<div class="empty">${ic('check').replace('class="i"','class="i" style="width:44px;height:44px;color:var(--ok)"')}<div style="margin-top:8px;font-size:18px;font-weight:600;color:var(--ink)">أحسنت، أنهيت جلسة اليوم</div><a data-act="rv_home" style="color:var(--primary);cursor:pointer">العودة إلى المجموعات</a></div>`}
 if(q.learn.length&&!q.rev.length&&!q.nw.length&&i.next>Date.now()&&!S.rv.show){const w=Math.ceil((i.next-Date.now())/MIN);return `<div class="empty">بقيت بطاقات في مرحلة التعلّم، أقربها بعد ${w} دقيقة.<div class="row" style="justify-content:center;margin-top:12px"><button class="btn s" data-act="rv_now" data-id="${i.id}">اعرضها الآن</button><button class="btn g" data-act="rv_home">لاحقاً</button></div></div>`}
 const isNew=i.srs==='new';const body=bodyNoTitle(i).replace(YTRE,'').trim();const show=S.rv.show;
 return `<div class="rvtop"><span class="dc"><b class="cn ${isNew?'u':''}">${q.nw.length}</b><b class="cl ${i.srs==='learn'||i.srs==='relearn'?'u':''}">${q.learn.length}</b><b class="cr ${i.srs==='review'?'u':''}">${q.rev.length}</b></span><span class="rvx"><a data-act="rv_undo" ${srsUndo?'':'style="opacity:.35;pointer-events:none"'}>تراجع</a> · <a data-act="rv_home">إنهاء</a></span></div>
 <div class="card rvc"><div class="rvbc">${libE(i.field)} ${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${i.topic?' › '+esc(i.topic.split('>').pop().trim()):''}</div>
 ${(()=>{const ok=prOk(i),p=i.pr;if(!ok&&!show)setTimeout(()=>rvPrefetch(q),0);else setTimeout(()=>rvPrefetch(q),400);
  if(show)return `${ok&&p.k==='q'?`<div class="rvpq">${esc(p.q)}</div>`:''}<div class="rvq"><span class="emo">${icoH(i.icon)}</span>${esc(i.title||autoTitle(i.text))}</div>${S.rv.typed?`<div class="rvmine"><b>ما تذكّرتَه:</b> ${esc(S.rv.typed)}</div>`:''}<div class="rvhr"></div><div class="serif rva">${ok?prMark(i):linkify(body)}</div>${srcLine(i)?`<div class="rvsrc">— ${esc(srcLine(i))}</div>`:''}`;
  if(!ok)return `<div class="rvwait">يجهّز سؤال البطاقة…</div>`;
  return (p.k==='c'?`<div class="rvhint">ما العبارة المحجوبة؟</div><div class="serif rva">${prMask(i)}</div>`:`<div class="rvhint">أجب من ذاكرتك:</div><div class="rvq">${esc(p.q)}</div>`)+`<textarea id="rv_typed" class="f" rows="2" placeholder="اكتب ما تتذكره (اختياري)" style="margin-top:12px">${esc(S.rv.typed)}</textarea>`})()}</div>
 ${show?`<div class="rvb">${[[1,'إعادة','again'],[2,'صعب','hard'],[3,'جيد','good'],[4,'سهل','easy']].map(([g,n,c])=>`<button class="${c}" data-act="rv_g" data-id="${i.id}" data-g="${g}"><small>${ivlLabel(i,g)}</small>${n}</button>`).join('')}</div>`
 :`<button class="btn w" style="width:100%" data-act="rv_show">إظهار الجواب</button>`}
 <div class="rvfoot">${prOk(i)?`<a data-act="pr_new" data-id="${i.id}">${i.pr.k==='c'?'عبارة أخرى':'سؤال آخر'}</a> · <a data-act="pr_edit" data-id="${i.id}">تعديل البطاقة</a> · `:''}<a data-act="open" data-id="${i.id}">فتح الفائدة</a> · <a data-act="rv_susp" data-id="${i.id}">استبعاد من المراجعة</a></div>`}
function sheetSrsCfg(){const c=srsCfg();openSheet(`<div class="hd"><h2>إعدادات المراجعة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l" style="margin-top:0">الخوارزمية</label><select id="s_algo" class="f"><option value="fsrs" ${c.algo!=='sm2'?'selected':''}>FSRS — تتعلم نمط ذاكرتك (الأحدث)</option><option value="sm2" ${c.algo==='sm2'?'selected':''}>SM-2 — أنكي الكلاسيكية</option></select>
 <label class="l">نسبة التذكر المطلوبة (لـFSRS)</label><select id="s_ret" class="f">${[0.8,0.85,0.9,0.93,0.95].map(v=>`<option value="${v}" ${Math.abs((+c.ret||0.9)-v)<0.001?'selected':''}>${Math.round(v*100)}%${v===0.9?' (موصى بها)':v>0.9?' — مراجعات أكثر':' — مراجعات أقل'}</option>`).join('')}</select>
 <label class="l">بطاقات جديدة في اليوم</label><input id="s_new" class="f" type="number" min="0" max="500" value="${c.newDay}">
 <label class="l">حد المراجعات في اليوم</label><input id="s_rev" class="f" type="number" min="10" max="2000" value="${c.revDay}">
 <label class="l">خطوات التعلّم بالدقائق</label><input id="s_learn" class="f" value="${c.learn.join(' ')}">
 <label class="l">الفاصل عند التخرّج (أيام، لـSM-2)</label><input id="s_grad" class="f" type="number" min="1" value="${c.grad}">
 <label class="l">الفاصل عند «سهل» (أيام، لـSM-2)</label><input id="s_easy" class="f" type="number" min="1" value="${c.easy}">
 <div class="spnote">القيم الافتراضية هي قيم أنكي نفسها. البطاقات المستبعدة: ${S.items.filter(i=>i.srs==='susp').length}${S.items.some(i=>i.srs==='susp')?` · <a href="#" data-act="rv_unsusp">أعدها كلها</a>`:''}</div>
 <div class="row" style="margin-top:12px"><button class="btn w" data-act="rv_cfgsave">حفظ</button><button class="btn g" data-act="rv_reset">إعادة الافتراضي</button></div></div>`)}
document.addEventListener('keydown',e=>{if(S.tab!=='review'||!S.rvOn||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
 if(!S.rv.show&&(e.key===' '||e.key==='Enter')){e.preventDefault();A.rv_show()}else if(S.rv.show&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`[data-act=rv_g][data-g="${e.key}"]`);b&&b.click()}});
/* ---------- التقويم: الإضافة والتذكيرات ---------- */
const icsEsc=t=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
const icsDT=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
const icsDate=d=>`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
function buildICS(e){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Moeen//Ar','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:${uid()}@mustawda-alfawaid`,`DTSTAMP:${icsDT(new Date())}`];
 if(e.allDay){L.push(`DTSTART;VALUE=DATE:${icsDate(e.start)}`,`DTEND;VALUE=DATE:${icsDate(new Date(e.start.getTime()+DAY))}`)}else{L.push(`DTSTART:${icsDT(e.start)}`,`DTEND:${icsDT(new Date(e.start.getTime()+e.dur*MIN))}`)}
 L.push(`SUMMARY:${icsEsc(e.title)}`);if(e.notes)L.push(`DESCRIPTION:${icsEsc(e.notes)}`);if(e.url)L.push(`URL:${e.url}`);if(e.rrule)L.push(`RRULE:FREQ=${e.rrule}`);
 if(e.alarm!==''&&e.alarm!=null){L.push('BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${icsEsc(e.title)}`,`TRIGGER:-PT${+e.alarm}M`,'END:VALARM')}
 L.push('END:VEVENT','END:VCALENDAR');return L.join('\r\n')}
function sheetEvent(pre){pre=pre||{};const d=new Date(Date.now()+3600e3);d.setMinutes(0,0,0);if(pre.date)d.setTime(pre.date);
 const loc=x=>new Date(x.getTime()-x.getTimezoneOffset()*MIN).toISOString().slice(0,16);
 openSheet(`<div class="hd"><h2>${pre.title?'تذكير بالفائدة':'حدث أو تذكير جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l">العنوان</label><input id="e_t" class="f" value="${esc(pre.title||'')}" placeholder="مثال: جلسة توجيه أسري">
 <label class="l">الموعد</label><input id="e_d" class="f" type="datetime-local" value="${loc(d)}">
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="e_all"> طوال اليوم</label>
 <div class="two"><div><label class="l">المدة</label><select id="e_dur" class="f"><option value="15">15 دقيقة</option><option value="30" ${pre.title?'selected':''}>30 دقيقة</option><option value="60" ${pre.title?'':'selected'}>ساعة</option><option value="90">ساعة ونصف</option><option value="120">ساعتان</option></select></div>
 <div><label class="l">التنبيه</label><select id="e_al" class="f"><option value="">بلا تنبيه</option><option value="0" ${pre.title?'selected':''}>عند الموعد</option><option value="10">قبل 10 دقائق</option><option value="30" ${pre.title?'':'selected'}>قبل 30 دقيقة</option><option value="60">قبل ساعة</option><option value="1440">قبل يوم</option></select></div></div>
 <label class="l">التكرار</label><select id="e_rr" class="f"><option value="">مرة واحدة</option><option value="DAILY">يومياً</option><option value="WEEKLY">أسبوعياً</option><option value="MONTHLY">شهرياً</option></select>
 <label class="l">ملاحظات</label><textarea id="e_n" class="f" style="min-height:80px;font-family:inherit">${esc(pre.notes||'')}</textarea></div>
 <div class="card"><label class="l" style="margin-top:0">يُضاف إلى</label><select id="e_to" class="f">${calTargets().map(([k,n])=>`<option value="${k}" ${(localStorage.getItem('calTarget')||'')===k?'selected':''}>${n}</option>`).join('')}</select>
 <div class="spnote">${calTargets().length>1?'تقويما Google و iCloud يُضاف إليهما مباشرة دون تأكيد.':'اربط Google أو iCloud من الإعدادات لتُضاف المواعيد مباشرة؛ وإلى ذلك الحين يفتح الجهاز نافذة «إضافة إلى التقويم» فتؤكد.'}</div></div>
 <button class="btn w" style="width:100%" data-act="ev_add">${ic('check')} أضِف إلى التقويم</button>`);
 if(!CALST&&cloud&&user)calStatus().then(()=>{const el=$('#e_to');if(el)el.innerHTML=calTargets().map(([k,n])=>`<option value="${k}" ${(localStorage.getItem('calTarget')||'')===k?'selected':''}>${n}</option>`).join('')});
 if(pre.url)$('#e_t').dataset.url=pre.url}
async function evAdd(){const t=$('#e_t').value.trim();if(!t){toast('اكتب عنوان الحدث');return}const v=$('#e_d').value;if(!v){toast('حدد الموعد');return}
 const start=new Date(v);const ev={title:t,start,allDay:$('#e_all').checked,dur:+$('#e_dur').value,alarm:$('#e_al').value,rrule:$('#e_rr').value,notes:$('#e_n').value.trim(),url:$('#e_t').dataset.url||''};
 const to=($('#e_to')||{}).value||'file';try{localStorage.setItem('calTarget',to)}catch(e){}
 if(to==='google'||to==='icloud'){const b=$('[data-act=ev_add]');b.disabled=true;b.textContent='جارٍ الإضافة…';
  try{const r=await calApi('add',{target:to,event:{...ev,start:start.getTime()}});closeSheet();toast(to==='google'?'أُضيف إلى تقويم Google ✓':'أُضيف إلى تقويم iCloud'+(r.calendar?' ('+r.calendar+')':'')+' ✓');setTimeout(()=>{loadCal(true);S.cm={};if(S.tab==='cal')loadMonth(true)},1500)}
  catch(e){toast('تعذّرت الإضافة: '+e.message);b.disabled=false;b.textContent='أضِف إلى التقويم'}return}
 const ics=buildICS(ev);const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});
 if(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document){location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)}else download((t.slice(0,40)||'حدث')+'.ics',blob);
 closeSheet();toast('افتح الملف لإضافته إلى تقويمك')}
let CALST=null;
async function calApi(op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch('/api/cal',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op,...(body||{})})});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||('خطأ '+r.status));return j}
async function calStatus(force){if(!cloud||!user)return null;if(CALST&&!force)return CALST;try{CALST=await calApi('status')}catch(e){CALST={err:e.message}}return CALST}
async function gcalConnect(){const c=await calStatus(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}if(!c.google.ready){toast('أضف GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET في Vercel أولاً');return}
 const st='g.'+rnd(12);localStorage.setItem('sc_state',st);
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:c.google.client_id,redirect_uri:c.redirect,response_type:'code',scope:'https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.readonly',access_type:'offline',prompt:'consent',include_granted_scopes:'true',state:st})}
function calTargets(){const c=CALST||{};const t=[];if(c.google&&c.google.acc)t.push(['google','تقويم Google']);if(c.icloud&&c.icloud.ready)t.push(['icloud','تقويم iCloud']);t.push(['file','نافذة الإضافة في الجهاز']);return t}
function calCard(){const c=S.cal;const rd=c&&c.configured&&!c.error;const st=CALST;
 const ok='<span style="color:#10b981">مربوط ✓</span>',no='<span style="color:var(--muted)">غير مربوط</span>';
 const rows=!cloud||!user?'<div class="spnote">يتطلب تسجيل الدخول.</div>':!st?'<div class="kv"><span>جارٍ الفحص…</span><span></span></div>':st.err?`<div class="kv"><span>تعذّر الفحص</span><span>${esc(st.err)}</span></div>`:
 `<div class="kv"><span>عرض مواعيد Google</span><span>${st.read.google?ok:no}</span></div>
 <div class="kv"><span>عرض مواعيد iCloud</span><span>${st.read.icloud?ok:no}</span></div>
 <div class="kv"><span>الإضافة المباشرة إلى Google</span><span>${st.google.acc?`<bdi dir="ltr">${esc(st.google.acc)}</bdi> · <a href="#" data-act="gcal_off">فصل</a>`:st.google.ready?`<button class="btn s" data-act="gcal_on">ربط</button>`:'<span style="color:var(--muted)">بانتظار مفاتيح Google في Vercel</span>'}</span></div>
 <div class="kv"><span>الإضافة المباشرة إلى iCloud</span><span>${st.icloud.ready?ok+(st.icloud.user?` <bdi dir="ltr" style="color:var(--muted);font-size:12px">${esc(st.icloud.user)}</bdi>`:''):'<span style="color:var(--muted)">بانتظار كلمة مرور التطبيق في Vercel</span>'}</span></div>`;
 return `<div class="card"><b>التقويم والتذكيرات</b>${rows}
 ${c&&c.partial?`<div class="spnote" style="color:#f59e0b">تعذّر جلب أحد التقويمين: ${esc(c.partial.join('، '))}</div>`:''}
 <div class="spnote">التذكير يُحفظ حدثاً بتنبيه في التقويم الذي تختاره، فيصلك على الآيفون والحاسوب. تذكيرات تطبيق «التذكيرات» في آبل لا تتيح آبل كتابتها من خارج أجهزتها.</div>
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn s" data-act="ev_new">${ic('plus')} حدث أو تذكير</button>${rd?`<button class="btn g" data-act="cal_refresh">تحديث المواعيد</button>`:''}</div></div>`}
