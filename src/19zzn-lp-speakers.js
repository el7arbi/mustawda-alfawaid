/* ——— 3.27: «المتحدثون» وجمع حلقات الشخص الواحد (اختيار يحيى ج، 31 ديسمبر 2026) ———
   1) صفحة لكل متحدث: برامجه، وحلقاته داخل قوائم غيره، وكتبه في «قراءاتي»، من أي مصدر كانت. تُبنى من أسماء المتحدثين وحدها، ولا تُخزَّن.
   2) «اجمعها في برنامج واحد»: حلقاته المنفردة تصير برنامجاً واحداً، ولكل حلقة رابطها وتقدّمها ونقاطها. ومعه «فكّ الجمع».
      والقوائم التي تُحدَّث من مصدرها (قائمة يوتيوب، وبودكاست، ومجلد درايف) تبقى مستقلة، وتظهر في صفحته.
   3) الاسم لا يُخمَّن: ما يقترحه الذكاء يُقبل إن وردت كلماته في العنوان أو الوصف أو القناة، ولا يُحفظ إلا باعتماد يحيى.
   البيانات: lp.spk للبرنامج، وe.spk للحلقة، وlp.mg=[{k,t,x,lp}] أصول البرنامج المجموع، وe.o أصل الحلقة. وPREFS.spkNo={"أ|ب":1} اسمان ليسا لشخص واحد. */
const MHT_TT=/^(?:(?:ا\.?\s*د|ا|د|م)\s*\.|الاستاذه?|استاذه?|الدكتوره?|دكتوره?|البروفيسور|بروفيسور|الشيخ|المهندسه?|مهندسه?|المستشاره?)\s*/;
const mhtStrip=s=>{let t=norm(s).replace(/[«»"'()\[\]]/g,' ').replace(/\s+/g,' ').trim(),p='';while(p!==t){p=t;t=t.replace(MHT_TT,'').replace(/^[/\s]+/,'').trim()}return t};
const mhtKey=s=>mhtStrip(s);
const mhtSplit=s=>String(s||'').split(/[،,\/&+]/).map(x=>x.trim()).filter(x=>mhtKey(x).length>1);
/* كلمات الاسم بلا «ال» و«أبو/بن»، للمقارنة بين الصيغ */
const mhtTok=s=>mhtStrip(s).split(' ').map(x=>x.replace(/^ال(?=..)/,'')).filter(x=>x&&!/^(ابو|بو|ابي|ابا|بن|ابن|ال)$/.test(x));
const mhtHas=(hay,name)=>(' '+norm(hay).replace(/[^\p{L}\p{N}]+/gu,' ')+' ').includes(' '+mhtKey(name)+' ');
function mhtPeople(){const M={},g=n=>{const k=mhtKey(n);return M[k]=M[k]||{k,n:'',N:{},P:[],E:[]}},add=(n)=>{const x=g(n),c=n.trim();x.N[c]=(x.N[c]||0)+1;return x};
 const A0=lpProgs();A0.forEach(p=>{mhtSplit(p.lp.spk).forEach(n=>{const x=add(n);if(!x.P.includes(p))x.P.push(p)});lpEps(p).forEach(e=>{if(e.spk)mhtSplit(e.spk).forEach(n=>{const x=add(n);if(!x.E.some(y=>y.p===p&&y.e===e))x.E.push({p,e})})})});
 const L=Object.values(M);
 /* حلقة في قائمة غيره، واسمه كامل في عنوانها */
 L.filter(x=>x.k.split(' ').length>1).forEach(x=>A0.forEach(p=>{if(x.P.includes(p))return;lpEps(p).forEach(e=>{if(!e.spk&&e.t&&mhtHas(e.t,x.k)&&!x.E.some(y=>y.p===p&&y.e===e))x.E.push({p,e})})}));
 L.forEach(x=>{x.E=x.E.filter(y=>!x.P.includes(y.p));x.n=Object.entries(x.N).sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length)[0][0]});
 return L.filter(x=>x.P.length||x.E.length).sort((a,b)=>(b.P.length+b.E.length)-(a.P.length+a.E.length)||a.n.localeCompare(b.n,'ar'))}
const mhtGet=k=>mhtPeople().find(x=>x.k===k);
const mhtNo=()=>PREFS.spkNo=PREFS.spkNo||{},mhtPair=(a,b)=>[a,b].sort().join('|');
/* اسمان متقاربان: يُسأل يحيى، ولا يُدمجان وحدهما */
function mhtLike(L){const O=[],no=mhtNo();for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(no[mhtPair(a.k,b.k)])continue;const x=mhtTok(a.n),y=mhtTok(b.n),s=x.length<=y.length?x:y,t=s===x?y:x;if(s.length>1&&s.every(w=>t.includes(w)))O.push([a,b])}return O}
const mhtCnt=x=>[x.P.length?lpCn(x.P.length,'برنامج واحد','برنامجان','برامج','برنامجاً'):'',x.E.length?lpCn(x.E.length,'حلقة في قائمة','حلقتان في قوائم','حلقات في قوائم','حلقة في قوائم'):''].filter(Boolean).join(' · ');
/* ما لا متحدث له */
const mhtNone=()=>lpProgs().filter(p=>!String(p.lp.spk||'').trim()&&!p.lp.spkx&&!lpEps(p).some(e=>e.spk));
/* ——— الصفحات ——— */
const mhtHd=(t,k)=>`<div class="sthd"><button class="ib" data-act="mht_back" aria-label="رجوع">${ic('chev')}</button><h2>${t}</h2>${k?`<button type="button" class="ib" data-act="mht_ren" data-k="${esc(k)}" aria-label="عدّل الاسم">✏️</button>`:''}</div>`;
function mhtListPg(){const L=mhtPeople(),K=mhtLike(L),N=mhtNone();
 return mhtHd('👤 المتحدثون')+(K.length?`<div class="card mht_c_spk1"><b>هل هما شخص واحد؟</b>${K.slice(0,3).map(([a,b])=>`<div class="mht_c_spq"><span>«${esc(a.n)}» و«${esc(b.n)}»</span><span class="row"><button type="button" class="btn" data-act="mht_same" data-a="${esc(a.k)}" data-b="${esc(b.k)}">نعم</button><button type="button" class="btn g" data-act="mht_diff" data-a="${esc(a.k)}" data-b="${esc(b.k)}">لا</button></span></div>`).join('')}</div>`:'')
 +(L.length?`<div class="card mht_c_splst"><b class="mht_c_h">${lpCn(L.length,'متحدث واحد','متحدثان','متحدثين','متحدثاً')}</b>${L.map(x=>`<button type="button" class="lpfr" data-act="mht_open" data-k="${esc(x.k)}"><span class="lpft"><b>${esc(x.n)}</b><small>${mhtCnt(x)}</small></span>${ic('chev')}</button>`).join('')}</div>`:`<div class="card"><b>لا متحدثين بعد</b><small class="muted">تظهر صفحة لكل متحدث حين يُكتب اسمه في برنامج واحد على الأقل.</small></div>`)
 +(N.length?`<details class="card tked mht_c_spnon" ${L.length>3?'':'open'}><summary>برامج بلا متحدث <small>${N.length}</small></summary><small class="muted">يقرأ الذكاء العناوين ووصف المقاطع ويقترح الأسماء، وأنت تعتمدها.</small><button type="button" class="btn w" data-act="mht_sug">✨ اقترح الأسماء</button>${N.map(p=>`<button type="button" class="lpfr" data-act="lp_edit" data-id="${p.id}"><span class="lpft"><b>${esc(p.title)}</b><small>${lpEps(p).length>1?lpCn(lpEps(p).length,'','حلقتان','حلقات','حلقة'):'اكتب اسمه بنفسك'}</small></span>${ic('chev')}</button>`).join('')}</details>`:'')}
/* ما يُجمع: مسجّل له حلقات ولا يُحدَّث من مصدره */
const mhtWhy=p=>p.lp.kind==='live'?'برنامج حيّ':lpDrvFolder(p.lp.url)?'مجلد درايف يتجدد':lpYtList(p.lp.url||'')?'قائمة يوتيوب تتجدد':(p.lp.feed||lpIsFeed(p.lp.url||''))?'بودكاست يتجدد':!lpEps(p).length?'لا حلقات فيه':'';
const mhtCan=x=>x.P.filter(p=>!mhtWhy(p));
function mhtPg(x){const C=mhtCan(x),T=C.find(p=>p.lp.mg),E=x.P.reduce((a,p)=>a+lpEps(p).length,0)+x.E.length,D=x.P.reduce((a,p)=>a+lpDone(p),0)+x.E.filter(y=>y.e.st==='done').length,nt=x.P.reduce((a,p)=>a+lpStats(p).pts,0);
 let B=[];try{B=rdSt().b.filter(b=>mhtSplit(b.aut).some(n=>mhtKey(n)===x.k))}catch(e){}
 return mhtHd('👤 '+esc(x.n),x.k)+`<div class="card"><div class="lpbig"><b>${D} من ${E}</b> <small class="muted">حلقة أتممتها${nt?' · '+lpPtsAr(nt):''}</small></div>${E?`<i class="grtb"><i style="width:${Math.round(D*100/E)}%"></i></i>`:''}
 ${C.length>1?`<button type="button" class="btn w" data-act="mht_mrg" data-k="${esc(x.k)}">${T?`＋ ضمّ ${lpCn(C.length-1,'برنامجاً','برنامجين','برامج','برنامجاً')} إلى «${esc(T.title)}»`:'🧩 اجمعها في برنامج واحد'}</button>`:''}</div>`
 +x.P.slice().sort(lpOrdFn).map(lpCard).join('')
 +(x.E.length?`<details class="card tked" open><summary>حلقاته في قوائم أخرى <small>${x.E.length}</small></summary>${x.E.map(({p,e})=>`<button type="button" class="lpep" data-act="lp_ep" data-id="${p.id}" data-n="${e.n}"><span class="lpst ${e.st==='done'?'d':e.st==='stop'?'p':''}">${e.st==='done'?'✓':e.st==='stop'?'⏸':e.n}</span><span class="lpet"><b>${esc(e.t)}</b><small>${esc(p.title)}</small></span></button>`).join('')}</details>`:'')
 +(B.length?`<details class="card tked" open><summary>كتبه في «قراءاتي» <small>${B.length}</small></summary>${B.map(b=>`<button type="button" class="lpfr" data-act="rd_open" data-id="${b.id}"><span class="lpft"><b>${esc(b.t)}</b></span>${ic('chev')}</button>`).join('')}</details>`:'')}
{const f=vLpSec;vLpSec=function(){if(!S.lpId&&S.mht){if(S.mht==='*')return mhtListPg();const x=mhtGet(S.mht);if(x)return mhtPg(x);S.mht='*';return mhtListPg()}
 let h=f.apply(this,arguments);try{const p=S.lpId&&lpGet(S.lpId);if(p){const N=mhtSplit(p.lp.spk);if(N.length)h=h.replace(/<div class="lpspk lpspkh">[\s\S]*?<\/div>/,m=>`<div class="lpspk lpspkh">🎙 ${N.map(n=>`<button type="button" class="lnk" data-act="mht_open" data-k="${esc(mhtKey(n))}">${esc(n)}</button>`).join('، ')}${p.lp.chan&&p.lp.chan!==p.title?' · '+esc(p.lp.chan):''}</div>`);
  if((p.lp.mg||[]).length){const i=h.lastIndexOf('<div class="row lpacts">');if(i>=0)h=h.slice(0,i)+`<small class="muted lpchk">🧩 جُمعت من ${lpCn(p.lp.mg.length,'برنامج واحد','برنامجين','برامج','برنامجاً')} · <a class="lnk" data-act="mht_unm" data-id="${p.id}">فكّ الجمع</a></small>`+h.slice(i)}}}catch(e){}return h}}
{const f=lpList;lpList=function(){const h=f.apply(this,arguments),n=mhtPeople().length,i=h.indexOf('</label></div>');if(i<0||!lpProgs().length)return h;return h.slice(0,i+8)+`<button type="button" class="chip mht_c_spall" data-act="mht_all">👤 المتحدثون${n?' ('+n+')':''}</button>`+h.slice(i+8)}}
{const f=lpCard;lpCard=function(p){const h=f.apply(this,arguments);return p.lp.mg?h.replace('دورة مسجّلة','حلقات مجموعة'):h}}
/* ——— الجمع وفكّه ——— */
const mhtName=x=>'حلقات '+x.n;
function sheetMhtMrg(k){const x=mhtGet(k);if(!x)return;const T=mhtCan(x).find(p=>p.lp.mg);
 openSheet(`<div class="hd"><h2>🧩 اجمع حلقات ${esc(x.n)}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" for="mht_t">اسم البرنامج</label><input id="mht_t" class="f" maxlength="120" value="${esc(T?T.title:mhtName(x))}">
 <div class="card mht_c_splst">${x.P.map(p=>{const w=mhtWhy(p),me=p===T;return `<label class="mht_c_spck ${w?'off':''}"><input type="checkbox" class="mht_c_spmk" value="${p.id}" ${w?'disabled':'checked'} ${me?'disabled':''}><span class="lpft"><b>${esc(p.title)}</b><small>${me?'البرنامج المجموع':w?w+'، فيبقى مستقلاً':lpCn(lpEps(p).length,'حلقة واحدة','حلقتان','حلقات','حلقة')}</small></span></label>`}).join('')}</div>
 <small class="muted">تبقى لكل حلقة رابطها وتقدّمها وتقييمها ونقاطها. ويمكنك فكّ الجمع متى شئت.</small>
 <button type="button" class="btn w" data-act="mht_mrgok" data-k="${esc(k)}">✓ اجمعها</button>`)}
const mhtRelink=(a,b)=>S.items.forEach(i=>{if((i.links||[]).includes(a))i.links=[...new Set(i.links.map(x=>x===a?b:x))];const s=i.task&&i.task.src;if(s&&s.id===a)s.id=b});
/* موضع البرنامج في المكتبة، من مكان واحد: التخصص ← البرنامج، أو التخصص ← البرنامج التكويني ← البرنامج */
const lpTopicOf=p=>{const t=trkOf(p);return (t?t.topic:lpSecOf(p))+' > '+String(p.title||'').replace(/>/g,'›')};
const mhtMk=(t,tx,lp)=>{lpEnsure();const sec=lp.sec,p=fix({title:t,text:tx||('برنامج تعليمي: '+t),type:'أخرى',degree:'تأليفي',field:LP_LIB,notebook:LP_CRS,topic:sec+' > '+t.replace(/>/g,'›'),icon:'🎓',source:lp.url||'',lp});S.items.unshift(p);lpSub(sec);lpSub(p.topic);return p};
const mhtSubs=p=>{if(lpSeries(p))lpEps(p).forEach(e=>lpSub(lpNoteTopic(p,e)));lpRetopic(p)};
/* مجلدات البرنامج القديم تُزال من الشجرة إن خلت */
function mhtUnsub(tp){const k=LP_LIB+'|'+LP_CRS,L=(PREFS.subs||{})[k]||[],busy=S.items.filter(i=>i.field===LP_LIB&&i.notebook===LP_CRS).map(i=>i.topic||'');const nx=L.filter(x=>!((x===tp||x.startsWith(tp+' > '))&&!busy.some(b=>b===x||b.startsWith(x+' > '))));if(nx.length!==L.length)PREFS.subs[k]=nx}
function mhtMerge(ids,title,name){const L=ids.map(lpGet).filter(p=>p&&!mhtWhy(p)).sort((a,b)=>(a.created||0)-(b.created||0));if(L.length<2)return null;let T=L.find(p=>p.lp.mg);const src=L.filter(p=>p!==T);
 if(!T){const c={};L.forEach(p=>{const s=lpSecOf(p);c[s]=(c[s]||0)+1});const sec=Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0];
  T=mhtMk(title,'',{k:'prog',sec,secs:[sec],kind:'rec',src:'mix',url:'',feed:'',eps:[],live:null,cov:'',ct:Date.now(),spk:name,mg:[]});const pr=L[0].lp.par||'';if(pr&&L.every(p=>(p.lp.par||'')===pr)){T.lp.par=pr;T.lp.po=Math.min(...L.map(p=>+p.lp.po||0));const o=T.topic;T.topic=lpTopicOf(T);lpSub(T.topic);mhtUnsub(o)}}
 else if(title&&T.title!==title){const o=T.topic;T.title=title;T.topic=lpTopicOf(T);lpSub(T.topic);mhtSubs(T);mhtUnsub(o)}
 const G=T.lp;src.forEach(p=>{const E=lpEps(p),one=E.length===1,M={};
  E.forEach(e=>{const K=lpEpKeys(e),tw=lpEps(T).find(x=>lpEpKeys(x).some(k=>K.includes(k)));
   if(tw){M[e.n]=tw.n;if(e.st==='done'&&tw.st!=='done'){tw.st='done';tw.dt=e.dt}else if(e.st==='stop'&&!tw.st){tw.st='stop';tw.at=e.at;tw.dt=e.dt}if(e.nt&&!String(tw.nt||'').includes(e.nt))tw.nt=[tw.nt,e.nt].filter(Boolean).join('\n');if(!tw.r&&e.r)tw.r=e.r;return}
   const n=lpEps(T).reduce((a,x)=>Math.max(a,+x.n||0),0)+1,x=Object.assign({},e,{n,t:e.t||p.title,u:e.u||(one?p.lp.url:''),o:p.id});if(one&&!x.r&&+p.lp.rate)x.r=+p.lp.rate;lpEps(T).push(x);M[e.n]=n});
  lpNotes(p.id).forEach(x=>{const ep=+x.lp.ep||0;x.lp.pid=T.id;x.lp.ep=ep?(M[ep]||0):(one&&!x.lp.doc?M[E[0].n]:0)});
  G.mg.push({k:p.id,t:p.title,x:p.text||'',lp:Object.assign({},p.lp,{eps:[]})});
  if((p.lp.docs||[]).length)G.docs=(G.docs||[]).concat(p.lp.docs);if(!G.cov)G.cov=p.lp.cov||'';if(!G.goal&&p.lp.goal)G.goal=p.lp.goal;if(!G.prod&&p.lp.prod)G.prod=p.lp.prod;if(+p.lp.imp>(+G.imp||0))G.imp=+p.lp.imp;
  lpSecsOf(p).forEach(s=>{if(!G.secs.includes(s))G.secs.push(s)});
  const a=p.lp.last;if(a&&M[a.n]!=null&&(!G.last||(a.t||0)>(G.last.t||0)))G.last=Object.assign({},a,{n:M[a.n]});
  mhtRelink(p.id,T.id)});
 const del=new Set(src.map(p=>p.id)),old=src.map(p=>p.topic);S.items=S.items.filter(i=>!del.has(i.id));mhtSubs(T);old.forEach(t=>{if(t!==T.topic){mhtMv(t,T.topic);mhtUnsub(t)}});prefsSave();save();return T}
/* فكّ الجمع: كل أصل يعود برنامجاً بحلقاته ونقاطها كما صارت الآن. والمعرّف جديد لأن القديم مسجّل محذوفاً */
function mhtUnmerge(p){const G=p.lp.mg||[],out=[],tp=p.topic;G.forEach(m=>{const E=lpEps(p).filter(e=>e.o===m.k);if(!E.length)return;const lp=Object.assign({},m.lp,{eps:[]}),N={};delete lp.last;E.sort((a,b)=>a.n-b.n).forEach((e,i)=>{const x=Object.assign({},e,{n:i+1});delete x.o;N[e.n]=i+1;lp.eps.push(x)});
  if(p.lp.last&&N[p.lp.last.n])lp.last=Object.assign({},p.lp.last,{n:N[p.lp.last.n]});const q=mhtMk(m.t,m.x,lp),D=new Set((lp.docs||[]).map(d=>d.id));
  lpNotes(p.id).forEach(x=>{if(N[x.lp.ep]){x.lp.pid=q.id;x.lp.ep=N[x.lp.ep]}else if(x.lp.doc&&D.has(x.lp.doc))x.lp.pid=q.id});out.push(q)});
 if(!out.length)return out;const mv=new Set(G.map(m=>m.k));p.lp.eps=lpEps(p).filter(e=>!mv.has(e.o));
 if(p.lp.eps.length){delete p.lp.mg;delete p.lp.docs;delete p.lp.last;lpEps(p).forEach((e,i)=>{lpNotes(p.id,e.n).forEach(x=>x.lp.ep=i+1);e.n=i+1});mhtSubs(p)}
 else{lpNotes(p.id).forEach(x=>{x.lp.pid=out[0].id;x.lp.ep=0});mhtRelink(p.id,out[0].id);S.items=S.items.filter(i=>i.id!==p.id)}
 out.forEach(q=>{const o=q.topic;q.topic=lpTopicOf(q);lpSub(q.topic);mhtSubs(q);if(o!==q.topic)mhtUnsub(o)});if(!p.lp.eps.length){mhtMv(tp,out[0].topic);mhtUnsub(tp)}prefsSave();save();return out}
/* ——— اقتراح الأسماء ——— */
/* لا يُقبل اسم لم ترد كلماته في النص نفسه */
const mhtIn=(n,src)=>{const T=mhtTok(n),H=new Set(norm(src).replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').map(x=>x.replace(/^ال(?=..)/,'')));return T.length>0&&T.every(w=>H.has(w))};
const mhtOn=()=>!!$('#mhtg')&&document.documentElement.classList.contains('shon');
let MHT_G=null,MHT_N=0;
async function mhtSug(){const P=mhtNone();if(!P.length)return;if(!S.aiOn){toast('فعّل الذكاء أولاً، أو اكتب الاسم من «عدّل البرنامج»');return}const G=MHT_G={id:++MHT_N,R:[],bad:0,done:0,tot:0};
 const one=P.filter(p=>lpEps(p).length<2),mul=P.filter(p=>lpEps(p).length>1),kn=lpsSpk().slice(0,60);G.tot=mul.length+(one.length?1:0);mhtSugDraw(1);
 const D={};await Promise.all(one.slice(0,30).map(async p=>{const v=lpYtId(p.lp.url)||lpYtId((lpEps(p)[0]||{}).u);if(v)try{const j=await lpApi('ytd',{id:v});D[p.id]={ds:j.ds||'',ch:j.ch||''}}catch(e){}}));
 const it=p=>{const d=D[p.id]||{},E=lpEps(p);return {i:p.id,t:p.title,ch:p.lp.chan||d.ch||'',ds:d.ds||'',eps:E.length>1?E.slice(0,80).map(e=>[e.n,e.t||'']):[(E[0]||{}).t||'']}};
 const ask=async L=>{const I=L.map(it);try{const j=await aiJ('spkrs',{items:I,known:kn});if(MHT_G!==G)return;(j.L||[]).forEach(r=>{const x=I.find(y=>y.i===r.i),p=x&&lpGet(x.i);if(!p)return;const hay=[x.t,x.ch,x.ds].join(' ')+' '+x.eps.map(e=>Array.isArray(e)?e[1]:e).join(' ');
   const s=r.s&&mhtIn(r.s,hay)?r.s:'',E=s||x.eps.length<2?[]:(r.e||[]).filter(e=>{const y=x.eps.find(z=>+z[0]===+e[0]);return y&&mhtIn(e[1],y[1])});const B={};E.forEach(e=>{const k=mhtKey(e[1]);(B[k]=B[k]||{n:e[1],L:[]}).L.push(+e[0])});G.R.push({p:p.id,t:p.title,s,E:Object.values(B)})});
   L.forEach(p=>{if(!G.R.some(r=>r.p===p.id))G.R.push({p:p.id,t:p.title,s:'',E:[]})})}catch(e){G.bad++}G.done++;if(MHT_G===G)mhtSugDraw()};
 if(one.length)await ask(one);for(const p of mul){if(MHT_G!==G||!mhtOn())return;await ask([p])}G.end=1;if(MHT_G===G)mhtSugDraw()}
function mhtSugDraw(open){const G=MHT_G;if(!G)return;if(!open&&!mhtOn())return;
 const h=G.end?`${G.bad?`<div class="card lpmer">تعذّرت قراءة بعضها. أعد المحاولة لاحقاً.</div>`:''}<small class="muted">عدّل ما تشاء، واترك الحقل فارغاً لما لا تريد حفظه.</small>
 ${G.R.map((r,i)=>`<div class="card"><label class="l" for="mhtg_${i}" style="margin-top:0">${esc(r.t)}</label>${r.E.length?`<small class="muted">متحدثوها مختلفون. أسماء وردت في عناوين حلقاتها:</small>${r.E.map((x,j)=>`<label class="mht_c_spck"><input type="checkbox" class="mht_c_spgk" data-i="${i}" data-j="${j}" checked><span class="lpft"><b>${esc(x.n)}</b><small>${lpCn(x.L.length,'حلقة واحدة','حلقتان','حلقات','حلقة')}</small></span></label>`).join('')}`:`<input id="mhtg_${i}" class="f mht_c_spgs" data-i="${i}" maxlength="120" value="${esc(r.s)}" placeholder="لم يظهر اسم المتحدث. اكتبه إن عرفته">`}</div>`).join('')}
 <button type="button" class="btn w" data-act="mht_sugok">✓ اعتمد الأسماء</button>`:`<div class="card lpmbz"><span class="spin"></span><b>يقرأ العناوين ووصف المقاطع… ${G.done} من ${G.tot}</b><small class="muted">أبقِ التطبيق مفتوحاً حتى ينتهي.</small></div>`;
 if(open)openSheet(`<div class="hd"><h2>✨ أسماء المتحدثين</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><div id="mhtg">${h}</div>`);else $('#mhtg').innerHTML=h}
/* توحيد الاسم في البرامج والحلقات */
function mhtRename(k,to){lpProgs().forEach(p=>{const f=s=>mhtSplit(s).map(n=>mhtKey(n)===k?to:n).filter((n,i,a)=>a.findIndex(m=>mhtKey(m)===mhtKey(n))===i).join('، ');if(p.lp.spk&&mhtSplit(p.lp.spk).some(n=>mhtKey(n)===k))p.lp.spk=f(p.lp.spk);lpEps(p).forEach(e=>{if(e.spk&&mhtSplit(e.spk).some(n=>mhtKey(n)===k))e.spk=f(e.spk)})});save()}
const mhtGo=k=>{S.mht=k;S.lpId=null;S.lpSum=null;render();window.scrollTo(0,0)};
{const f=A.ln_sec;if(f)A.ln_sec=function(){S.mht='';return f.apply(this,arguments)}}
{const f=A.tab;A.tab=function(){S.mht='';return f.apply(this,arguments)}}
Object.assign(A,{
 mht_all:()=>mhtGo('*'),mht_open:d=>{S.mhtB=S.lpId||'';mhtGo(d.k)},
 mht_back:()=>{const b=S.mhtB;S.mhtB='';if(b&&S.mht!=='*'&&lpGet(b)){S.mht='';S.lpId=b;render();window.scrollTo(0,0);return}mhtGo(S.mht==='*'?'':'*')},
 mht_same:d=>{const a=mhtGet(d.a),b=mhtGet(d.b);if(!a||!b)return;const w=(b.P.length+b.E.length)>(a.P.length+a.E.length)||(b.P.length+b.E.length===a.P.length+a.E.length&&b.n.length>a.n.length)?b:a,l=w===a?b:a;mhtRename(l.k,w.n);render();toast('✓ جُمعا في «'+w.n+'». ولتغيير الاسم افتح صفحته واضغط ✏️')},
 mht_diff:d=>{mhtNo()[mhtPair(d.a,d.b)]=1;prefsSave();render()},
 mht_ren:d=>{const x=mhtGet(d.k);if(!x)return;openSheet(`<div class="hd"><h2>✏️ اسم المتحدث</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><input id="mht_nm" class="f" maxlength="120" aria-label="الاسم" value="${esc(x.n)}"><small class="muted">يتغير في كل برامجه وحلقاته.</small><button type="button" class="btn w" data-act="mht_renok" data-k="${esc(d.k)}">✓ احفظ</button>`)},
 mht_renok:d=>{const v=(($('#mht_nm')||{}).value||'').replace(/[،,\/&+]/g,' ').replace(/\s+/g,' ').trim();if(mhtKey(v).length<2){toast('اكتب الاسم');return}const x=mhtGet(d.k);if(x)x.E.forEach(({e})=>{if(!e.spk)e.spk=x.n});mhtRename(d.k,v);closeSheet();mhtGo(mhtKey(v))},
 mht_mrg:d=>sheetMhtMrg(d.k),
 mht_mrgok:d=>{const x=mhtGet(d.k);if(!x)return;const t=$('#mht_t').value.trim()||mhtName(x),I=[...document.querySelectorAll('#sheet .mht_c_spmk')].filter(c=>c.checked).map(c=>c.value);if(I.length<2){toast('اختر برنامجين على الأقل');return}const p=mhtMerge(I,t,x.n);if(!p)return;closeSheet();S.mht='';S.mhtB='';S.lpId=p.id;render();window.scrollTo(0,0);toast('✓ جُمعت '+lpCn(lpEps(p).length,'حلقة واحدة','حلقتان','حلقات','حلقة')+' في «'+p.title+'»')},
 mht_unm:d=>{const p=lpGet(d.id);if(!p||!p.lp.mg)return;if(!confirm('فكّ جمع «'+p.title+'»؟ يعود كل برنامج كما كان، ومعه تقدّمك ونقاطك.'))return;const n=mhtSplit(p.lp.spk)[0],L=mhtUnmerge(p);if(!L.length){toast('لا أصول محفوظة لهذا البرنامج');return}S.lpId=null;S.mht=n?mhtKey(n):'';render();window.scrollTo(0,0);toast('✓ عادت '+lpCn(L.length,'برنامجاً واحداً','برنامجين','برامج','برنامجاً'))},
 mht_sug:()=>mhtSug(),
 mht_sugok:()=>{const G=MHT_G;if(!G)return;let n=0;document.querySelectorAll('#mhtg .mht_c_spgs').forEach(i=>{const r=G.R[+i.dataset.i],p=r&&lpGet(r.p),v=i.value.trim();if(p&&mhtKey(v).length>1){p.lp.spk=v;n++}});document.querySelectorAll('#mhtg .mht_c_spgk').forEach(c=>{if(!c.checked)return;const r=G.R[+c.dataset.i],p=r&&lpGet(r.p),x=r&&r.E[+c.dataset.j];if(!p||!x)return;x.L.forEach(k=>{const e=lpEps(p).find(y=>+y.n===k);if(e){e.spk=x.n;n++}})});MHT_G=null;if(n)save();closeSheet();mhtGo('*');toast(n?'✓ حُفظت الأسماء':'لم يُحفظ شيء')}});
try{HLP.prog.v=3;HLP.prog.steps.unshift(['أضف برنامجاً','في «مصدر المادة» الصق الرابط واضغط «اجلب»، أو اختر من درايف، أو ملفاً، أو اكتب العناوين. وينبّهك إن كان الرابط مضافاً من قبل.']);
 HLP.prog.steps.push(['المتحدثون','«👤 المتحدثون» في أعلى القائمة: صفحة لكل متحدث تجمع برامجه وحلقاته وكتبه من أي مصدر. و«✨ اقترح الأسماء» يقترح ما ينقص، وأنت تعتمده.'],['جمع حلقات الشخص الواحد','في صفحة المتحدث اضغط «🧩 اجمعها في برنامج واحد». تبقى لكل حلقة رابطها وتقدّمها ونقاطها، و«فكّ الجمع» في صفحة البرنامج يعيدها كما كانت.']);
 HLP.prog.warn.push('قائمة يوتيوب والبودكاست ومجلد درايف تتجدد من مصدرها، فلا تدخل في الجمع، وتظهر في صفحة المتحدث.')}catch(e){}
/* ——— المكتبة تتبع البرامج دائماً (طلب يحيى، 31 ديسمبر 2026) ———
   عند تغيير الاسم أو التخصص أو الحذف تُزال مجلدات البرنامج القديمة إن خلت من الفوائد. ومجلد فيه فائدة لا يُمس. */
{const f=A.lp_save;A.lp_save=async function(d){const o=d&&d.id&&lpGet(d.id),t=o&&o.topic,r=await f.apply(this,arguments);const p=o&&lpGet(d.id);if(p)lpPlace(p,t);return r}}
{const f=A.lp_del;A.lp_del=function(d){const o=lpGet(d.id),t=o&&o.topic,r=f.apply(this,arguments);if(t&&!lpGet(d.id)&&!lpProgs().some(p=>p.topic===t)){mhtUnsub(t);prefsSave()}return r}}
/* فائدة وضعها يحيى بنفسه في مجلد البرنامج تنتقل معه */
function mhtMv(o,n){if(!o||o===n||lpProgs().some(q=>q.topic===o))return;S.items.forEach(i=>{if(i.field!==LP_LIB||i.notebook!==LP_CRS||(i.lp&&(i.lp.k!=='note'||lpGet(i.lp.pid))))return;const t=i.topic||'';if(t===o)i.topic=n;else if(t.startsWith(o+' > ')){i.topic=n+t.slice(o.length);lpSub(i.topic)}})}
/* يضع البرنامج ونقاطه في مجلده الصحيح، ويزيل القديم إن خلا */
function lpPlace(p,was){const o=p.topic,n=lpTopicOf(p);if(o!==n){p.topic=n;lpSub(n);mhtSubs(p)}[o,was].forEach(t=>{if(t&&t!==n&&!lpProgs().some(q=>q.topic===t)){mhtMv(t,n);mhtUnsub(t)}});if(o!==n||(was&&was!==n)){prefsSave();save()}}
/* مرة في كل فتح: مجلد فارغ باسم برنامج صار مكانه في تخصص آخر */
let MHT_FX=0;
function mhtTree(){const k=LP_LIB+'|'+LP_CRS,L=(PREFS.subs||{})[k]||[],P=lpProgs();if(!P.length)return 0;const T=new Set(P.map(p=>p.topic).concat(trkAll().map(t=>t.topic))),N=new Set(P.map(p=>p.title.replace(/>/g,'›'))),n0=L.length;
 [...new Set(L.map(x=>x.split(' > ')).filter(s=>s.length>1).map(s=>s.slice(0,2).join(' > ')))].forEach(t=>{if(!T.has(t)&&N.has(t.split(' > ')[1]))mhtUnsub(t)});const d=n0-PREFS.subs[k].length;if(d)prefsSave();/* برنامج فرعي تغيّر موضع برنامجه التكويني أو حُذف من المكتبة: يتبعه موضعه */P.forEach(p=>{if(!p.lp.par||p.topic===lpTopicOf(p))return;const up=p.topic.split(' > ').slice(0,-1).join(' > ');lpPlace(p,p.topic);if(up.includes(' > ')&&!trkAll().some(t=>t.topic===up)&&!lpProgs().some(q=>q.topic===up||q.topic.startsWith(up+' > '))){mhtUnsub(up);prefsSave()}});return d}
{const f=vLpSec;vLpSec=function(){if(!MHT_FX&&lpProgs().length){MHT_FX=1;try{mhtTree()}catch(e){}}return f.apply(this,arguments)}}
