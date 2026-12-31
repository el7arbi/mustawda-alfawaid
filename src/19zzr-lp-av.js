/* ——— 3.29: الصوت والفيديو نسختان لمحاضرة واحدة (ملاحظة يحيى بصورة، 31 ديسمبر 2026، واختياره أ) ———
   كان لكل ملف حلقة، فتُعدّ المحاضرة مرتين. صارت المحاضرة واحدة: e.u الفيديو، وe.ua الصوت، وتقدّمها وملاحظاتها واحدة.
   وتبويب «الفيديو | الصوت» يحدد ما يُشغَّل، وآخر اختيار يبقى في PREFS.avK. وما له نوع واحد يظهر في التبويبين بعلامته.
   الجمع بتطابق الاسم والرقم بعد حذف كلمة النوع، ملف صوت واحد مع ملف فيديو واحد. وما فصله يحيى بيده (lp.avx) لا يُجمع ثانية.
   ومعه: ملف كل محاضرة بجانبها. يُعرف من رقم المحاضرة في اسمه، أو يحدده يحيى (d.ep، و0 تعني: ليس لمحاضرة). */
const AV={K:{},fx:0};
const AV_AW='صوت|صوتي|صوتية|صوتيات|الصوت|الصوتي|الصوتية|الصوتيات|audio|mp3',AV_VW='فيديو|فديو|الفيديو|مرئي|مرئية|مرئيات|المرئي|المرئية|المرئيات|video|mp4';
const AV_TG=new RegExp('\\s*[(\\[]\\s*(?:ملف\\s+|نسخة\\s+)?('+AV_AW+'|'+AV_VW+')\\s*[)\\]]','giu'),AV_WD=new RegExp('(^|[\\s\\-–—_:›])('+AV_AW+'|'+AV_VW+')(?=$|[\\s\\-–—_:›])','giu');
const avWk=t=>{t=String(t||'');AV_TG.lastIndex=0;const m=AV_TG.exec(t),w=m?m[1]:(t.match(new RegExp('^('+AV_AW+'|'+AV_VW+')\\s+[—›]|[\\s\\-–—_]('+AV_AW+'|'+AV_VW+')\\s*$','iu'))||[]).slice(1).find(Boolean);return !w?'':new RegExp('^('+AV_AW+')$','iu').test(w)?'a':'v'};
function avKind(e){const id=lpDrvFile(e.u);return e.ua?'':e.k||(id&&AV.K[id])||avWk(e.t)}
const avKey=t=>lpTnorm(dvSk(String(t||'').replace(AV_TG,' ').replace(AV_WD,'$1 ').replace(AV_WD,'$1 ')));
/* عنوان المحاضرة بعد الجمع: بلا علامة النوع، وبلا مجلد النوع في أوله */
const avTtl=t=>{const s=String(t||'').replace(AV_TG,'').replace(new RegExp('^('+AV_AW+'|'+AV_VW+')\\s*[—›]\\s*','iu'),'').replace(new RegExp('[\\s\\-–—_]+('+AV_AW+'|'+AV_VW+')\\s*$','iu'),'').replace(/\s+/g,' ').trim();return s||String(t||'')};
const avSel=()=>PREFS.avK==='a'?'a':'v',avU=e=>e.ua&&avSel()==='a'?e.ua:e.u;
const avHas=p=>lpEps(p).some(e=>e.ua);
/* كل تغيير في قائمة المحاضرات يمر من هنا: تُرقَّم من جديد، وتتبعها النقاط والمهام والملفات ومجلدات المكتبة */
function avRe(p,fn){const O=lpEps(p).map(e=>({e,n:+e.n,tp:lpNoteTopic(p,e)})),n0=O.length,mv=fn()||new Map(),to=e=>mv.get(e)||e;if(+p.lp.tot&&+p.lp.tot<=n0)delete p.lp.tot;lpEps(p).forEach((e,i)=>{e.n=i+1});
 const M={};O.forEach(o=>{const x=to(o.e);if(lpEps(p).includes(x))M[o.n]=+x.n});const N=lpNotes(p.id).filter(x=>x.lp.ep!=null);N.forEach(x=>{if(M[x.lp.ep]!=null)x.lp.ep=M[x.lp.ep]});
 if(p.lp.last&&M[p.lp.last.n]!=null)p.lp.last.n=M[p.lp.last.n];(p.lp.docs||[]).forEach(d=>{if(d.ep&&M[d.ep]!=null)d.ep=M[d.ep]});
 S.items.forEach(i=>{const s=i.task&&i.task.src;if(s&&s.k==='lpe'&&s.id===p.id&&M[+s.n]!=null)s.n=M[+s.n]});
 /* ملخصان لمحاضرة واحدة يصيران ملخصاً واحداً */
 lpEps(p).forEach(e=>{const L=lpNotes(p.id,e.n).filter(x=>x.lp.pn);if(L.length<2)return;const T=L[0];L.slice(1).forEach(x=>{['pts','ai','fws'].forEach(k=>{T.lp[k]=(T.lp[k]||[]).concat(x.lp[k]||[])});T.links=[...new Set((T.links||[]).concat(x.links||[]))].filter(l=>l!==T.id&&l!==x.id);S.items.forEach(i=>{if((i.links||[]).includes(x.id))i.links=[...new Set(i.links.map(l=>l===x.id?T.id:l))].filter(l=>l!==i.id)})});T.lp.pts=lpPtSort(T.lp.pts);const G=new Set(L.slice(1));S.items=S.items.filter(i=>!G.has(i))});
 mhtSubs(p);lpEps(p).forEach(e=>{const x=lpPN(p.id,e.n);if(x)lpPNsync(p,e,x)});
 if(lpSeries(p)||n0>1){const now=new Set(lpEps(p).map(e=>lpNoteTopic(p,e)));O.forEach(o=>{if(now.has(o.tp)||o.tp===p.topic)return;const x=to(o.e),nt=lpEps(p).includes(x)?lpNoteTopic(p,x):p.topic;S.items.forEach(i=>{if(i.field===LP_LIB&&i.notebook===LP_CRS&&i.topic===o.tp&&!(i.lp&&i.lp.k!=='note'))i.topic=nt});mhtUnsub(o.tp)})}}
function avJoin(p,P){if(!P.length)return 0;avRe(p,()=>{const mv=new Map(),E=lpEps(p);P.forEach(([v,a])=>{const i=Math.min(E.indexOf(v),E.indexOf(a)),dn=v.st==='done'?v:a.st==='done'?a:null,st=dn||[v,a].filter(e=>e.st==='stop').sort((x,y)=>(y.dt||0)-(x.dt||0))[0];
  v.ua=a.u;v.t=avTtl(v.t)||avTtl(a.t);if(!v.d&&a.d)v.d=a.d;if(st&&st!==v){v.st=st.st;v.at=st.at||0;v.dt=st.dt}['r','pin','spk'].forEach(k=>{if(v[k]==null&&a[k]!=null)v[k]=a[k]});v.nt=[v.nt,a.nt].filter(Boolean).join(' · ')||undefined;if(!v.nt)delete v.nt;delete v.k;if(!(v.nw&&a.nw))delete v.nw;
  E.splice(E.indexOf(a),1);E.splice(E.indexOf(v),1);E.splice(Math.min(i,E.length),0,v);mv.set(a,v)});if(p.lp.nw){const c=E.filter(e=>e.nw).length;if(c)p.lp.nw.c=c;else delete p.lp.nw}return mv});return P.length}
function avPair(p){if(!p||p.lp.kind==='live')return 0;const X=new Set(p.lp.avx||[]),C=[];lpEps(p).forEach(e=>{const id=lpDrvFile(e.u);if(!id||e.ua)return;const k=avKind(e);if(k&&!e.k)e.k=k;if(k&&!X.has(id))C.push({e,k,a:avKey(e.t)})});if(C.length<2)return 0;
 const P=[],go=f=>{const G={};C.forEach(c=>{if(c.x)return;const q=f(c);if(q.length>1)(G[q]=G[q]||[]).push(c)});Object.values(G).forEach(L=>{const v=L.filter(c=>c.k==='v'),a=L.filter(c=>c.k==='a');if(v.length===1&&a.length===1){v[0].x=a[0].x=1;P.push([v[0].e,a[0].e])}})};
 go(c=>c.a);go(c=>c.a.replace(/^\d+/,''));return avJoin(p,P)}
function avSplit(p,n){const e=lpEps(p).find(x=>+x.n===+n);if(!e||!e.ua)return null;const a={n:0,t:e.t+' (صوت)',u:e.ua,k:'a',d:0,au:'',g:'',pd:'',st:e.st==='done'?'done':'',dt:e.st==='done'?e.dt:0};p.lp.avx=[...new Set((p.lp.avx||[]).concat([lpDrvFile(e.u),lpDrvFile(e.ua)]))].slice(-400);
 avRe(p,()=>{delete e.ua;e.k='v';e.t+=' (فيديو)';lpEps(p).splice(lpEps(p).indexOf(e)+1,0,a)});return e}
/* الدورات المضافة من قبل تُجمع عند أول فتح لصفحة البرامج */
function avHeal(){let n=0;lpProgs().forEach(p=>{if(p.lp.src==='drv')n+=avPair(p)});if(n){prefsSave();save()}return n}
{const f=vLpSec;vLpSec=function(){if(!AV.fx&&lpProgs().length){AV.fx=1;try{avHeal()}catch(e){}}return f.apply(this,arguments)}}
{const f=dvEps;dvEps=function(L){L.forEach(x=>{AV.K[x.id]=/^audio/.test(x.t)?'a':'v'});return f.apply(this,arguments)}}
{const f=dvMake;dvMake=function(){const p=f.apply(this,arguments);p.lp.dcv=2;avPair(p);return p}}
{const f=A.lp_save;A.lp_save=async function(d){const bf=new Set(lpProgs().map(p=>p.id)),r=await f.apply(this,arguments),p=d&&d.id?lpGet(d.id):lpProgs().find(x=>!bf.has(x.id));if(p&&!$('#sheet.on #lp_t')&&avPair(p)){prefsSave();save();render()}return r}}
{const f=lpCheckNew;lpCheckNew=async function(p){const r=await f.apply(this,arguments);if(p&&lpDrvFolder(p.lp.url)){const n=avPair(p);if(n){prefsSave();save();return Math.max(0,r-n)}}return r}}
/* التبويب والعلامة */
const avTabs=(x)=>`<div class="seg avt" role="group" aria-label="نوع التشغيل">${[['v','🎬 الفيديو'],['a','🎧 الصوت']].map(([k,n])=>`<button type="button" class="${avSel()===k?'on':''}" data-act="av_k" data-k="${k}" aria-pressed="${avSel()===k}" ${x||''}>${n}</button>`).join('')}</div>`;
const avTag=(p,e)=>{if(e.ua)return ' <small class="avtg">🎬 فيديو · 🎧 صوت</small>';if(!avHas(p))return '';const k=avKind(e);return k?` <small class="avtg">${k==='a'?'🎧 صوت فقط':'🎬 فيديو فقط'}</small>`:''};
/* ——— ملف كل محاضرة ——— */
const AV_L='(?:المحاضره|المحاضرة|محاضره|محاضرة|الدرس|درس|اليوم|يوم|الحلقه|الحلقة|حلقه|حلقة|اللقاء|لقاء|الجلسه|الجلسة|جلسه|جلسة|المجلس|مجلس|lecture|lesson|day|session)';
const avNo=(t,w)=>{const s=dvSk(String(t||'').replace(/\.(pdf|docx?|pptx?|ppsx?|xlsx?|rtf|txt|png|jpe?g|webp|gif|heic|heif|bmp)$/i,'')).replace(/[()[\]:،,._-]+/g,' ').replace(/\s+/g,' '),m=s.match(new RegExp('(?:^|\\s)'+AV_L+'\\s+(?:رقم\\s+)?0*(\\d{1,3})(?=\\s|$)','i'))||(w?s.match(/^0*(\d{1,3})(?=\s)/):null);return m?+m[1]:0};
function avDocMap(p){if(AV.dm&&AV.dm.p===p)return AV.dm.m;const m={},E=lpEps(p),un=t=>{const i=String(t||'').indexOf(' — ');return i<0?'':t.slice(0,i)},R=E.map(e=>({n:+e.n,u:un(e.t),k:avKey(String(e.t||'').split(' — ').pop()),no:avNo(String(e.t||'').split(' — ').pop(),1)}));
 if(p.lp.k==='prog'&&E.length)(p.lp.docs||[]).forEach(d=>{if(d.ep!=null){if(d.ep)m[d.id]=+d.ep;return}const L=d.u?R.filter(r=>r.u===d.u):R,t=avKey(dcClean(d.n)),q=L.filter(r=>r.k.length>3&&r.k===t),no=avNo(d.n),h=q.length===1?q:no?L.filter(r=>r.no===no):[];if(h.length===1)m[d.id]=h[0].n});
 AV.dm={p,m};setTimeout(()=>{AV.dm=null},0);return m}
const avDocs=(p,e)=>{const m=avDocMap(p);return dcL(p).filter(d=>m[d.id]===+e.n)};
const avRow=(p,e,b)=>{const D=avDocs(p,e);return D.length?`<div class="lpepw">${b}<div class="avds">${D.map(d=>`<button type="button" class="avd" data-act="dc_open" data-p="${p.id}" data-id="${esc(d.id)}">${d.t==='img'?'🖼':'📄'} <span>${esc(dcClean(d.n))}</span></button>`).join('')}</div></div>`:b};
{const f=dcEpHTML;dcEpHTML=function(p,e){const D=avDocs(p,e);let h=D.length?`<div class="card dcep avep"><b>📄 ${D.length>1?'ملفات':'ملف'} هذه المحاضرة</b>${D.map(d=>dcRow(p,d)).join('')}</div>`:'';return h+f.apply(this,arguments)}}
/* في نافذة المحاضرة: الفصل والجمع باليد */
{const f=sheetLpEp;sheetLpEp=function(pid,n){const r=f.apply(this,arguments);try{const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n),b=document.querySelector('#sheet [data-act=lp_epedit]');if(!e||!b)return r;const k=avKind(e),ot=k&&lpEps(p).some(x=>x!==e&&!x.ua&&lpDrvFile(x.u)&&avKind(x)&&avKind(x)!==k);
 if(e.ua)b.insertAdjacentHTML('afterend',`<button type="button" class="lnk avlk" data-act="av_split" data-id="${pid}" data-n="${n}">✂️ افصل الصوت عن الفيديو</button>`);else if(ot&&lpDrvFile(e.u))b.insertAdjacentHTML('afterend',`<button type="button" class="lnk avlk" data-act="av_pick" data-id="${pid}" data-n="${n}">🔗 اجمعها مع ${k==='a'?'الفيديو':'الصوت'} نفسه</button>`)}catch(x){}return r}}
Object.assign(A,{
 av_k:d=>{if(avSel()===d.k)return;const sh=$('#sheet.on .avt'),p=S.items&&d.id&&lpGet(d.id),go=!!(DV.v&&DV.on&&!DV.v.paused);if(p&&DV.v)try{lpAutoPos(d.id,+d.n)}catch(e){}PREFS.avK=d.k;prefsSave();if(p&&sh){S.lpAutoGo=go?1:0;sheetLpEp(d.id,+d.n);return}const y=window.scrollY;render();window.scrollTo(0,y)},
 av_split:d=>{const p=lpGet(d.id);if(!p)return;dvStop();const e=avSplit(p,d.n);if(!e)return;prefsSave();save();render();sheetLpEp(p.id,e.n);toast('فُصل الصوت، وصار محاضرة تالية. ملاحظاتك باقية مع الفيديو')},
 av_pick:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;const k=avKind(e),L=lpEps(p).filter(x=>x!==e&&!x.ua&&lpDrvFile(x.u)&&avKind(x)&&avKind(x)!==k);openSheet(`<div class="hd"><h2>🔗 اختر ${k==='a'?'الفيديو':'الصوت'}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><small class="muted">${esc(e.t)}</small><div class="card">${L.map(x=>`<button type="button" class="lpep" data-act="av_join" data-id="${p.id}" data-n="${e.n}" data-m="${x.n}"><span class="lpst">${x.n}</span><span class="lpet"><b>${esc(x.t)}</b></span></button>`).join('')}</div>`)},
 av_join:d=>{const p=lpGet(d.id),E=p?lpEps(p):[],a=E.find(x=>+x.n===+d.n),b=E.find(x=>+x.n===+d.m);if(!a||!b)return;const v=avKind(a)==='a'?b:a,I=[lpDrvFile(a.u),lpDrvFile(b.u)];if(p.lp.avx)p.lp.avx=p.lp.avx.filter(i=>!I.includes(i));avJoin(p,[[v,v===a?b:a]]);prefsSave();save();render();sheetLpEp(p.id,v.n);toast('✓ صارت محاضرة واحدة')}});
