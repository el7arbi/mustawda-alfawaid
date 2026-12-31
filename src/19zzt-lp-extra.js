/* ——— 3.31: المقاطع الإضافية، وأسماء ملفات ماك (ملاحظتا يحيى، 31 ديسمبر 2026) ———
   ١) مقطع الإعلان أو الترويج ليس محاضرة: لا يُعدّ في التقدّم، ومكانه بطاقة «ملفات ومقاطع إضافية»، ويُشغَّل منها.
      يُعرف من اسمه وقِصَره، ولا يُنقل وحده ما عليه نقاط أو مهمة. وليحيى نقل أي مقطع بيده في الاتجاهين، وما أعاده محاضرةً (lp.xk) لا يُنقل ثانية.
      يُحفظ مع ملفات الدورة: docs={id,n,t:'vid'|'aud',sz,d,u}.
   ٢) أجهزة ماك تكتب الهمزة منفصلة عن حرفها، فلا تُعرف «الأولى» ولا يُربط الملف بمحاضرته. تُوحَّد الكتابة عند القراءة من درايف، ويُصلح ما حُفظ من قبل. */
const LTX_U='مقاطع إضافية';
const nfc=t=>String(t||'').normalize('NFC');
const LTX_R=/(^|[^\p{L}])(ال)?(اعلان|اعلاني|اعلانيه|ترويج|ترويجي|ترويجيه|برومو|تشويقي|تشويقيه|دعائي|promo|trailer|teaser)(?=$|[^\p{L}])/iu,LTX_S=/(^|[^\p{L}])((مقطع|فيديو|كليب)\s+(ال)?(اعلان|ترويج|تشويق|دعائ)|(اعلان|برومو)\s+(ال)?(برنامج|دوره|سلسله|دبلوم|محاضر)|برومو|promo|trailer|teaser)/iu;
/* المدة تفصل بين إعلان الدورة ومحاضرة عنوانها «الإعلان»: عشر دقائق فأقل. فإن جُهلت المدة لزم لفظ صريح */
const ltxAd=(t,d)=>{const s=norm(nfc(t));return +d>0?+d<=600&&LTX_R.test(s):LTX_S.test(s)};
const ltxBusy=(p,e)=>lpNotes(p.id,e.n).length>0||S.items.some(i=>{const s=i.task&&i.task.src;return s&&s.k==='lpe'&&s.id===p.id&&+s.n===+e.n});
const ltxDocs=e=>[[e.u,e.k||(e.ua?'v':avKind(e))||'v'],[e.ua,'a']].map(([u,k])=>({id:lpDrvFile(u),k})).filter(x=>x.id).map((x,i)=>({id:x.id,n:e.t||'مقطع',t:x.k==='a'?'aud':'vid',sz:0,d:+e.d||0,u:LTX_U,ep:0}));
/* من المحاضرات إلى المقاطع الإضافية */
function ltxOut(p,L){L=L.filter(e=>lpDrvFile(e.u));if(!L.length)return 0;const N=new Set(L.map(e=>+e.n)),lt=p.lp.last&&N.has(+p.lp.last.n);p.lp.docs=dcL(p);const H=new Set(p.lp.docs.map(d=>d.id));L.forEach(e=>ltxDocs(e).forEach(d=>{if(!H.has(d.id)){H.add(d.id);p.lp.docs.push(d)}}));if(p.lp.dq)p.lp.dq=p.lp.dq.filter(i=>!L.some(e=>i===lpDrvFile(e.u)||i===lpDrvFile(e.ua)));
 if(lt)delete p.lp.last;avRe(p,()=>{L.forEach(e=>lpEps(p).splice(lpEps(p).indexOf(e),1));return new Map()});if(p.lp.nw){const c=lpEps(p).filter(e=>e.nw).length;if(c)p.lp.nw.c=c;else delete p.lp.nw}AV.dm=null;return L.length}
function ltxAuto(p){if(!p||p.lp.kind==='live'||!(p.lp.src==='drv'||dcFid(p)))return 0;const X=new Set(p.lp.xk||[]),L=lpEps(p).filter(e=>{const id=lpDrvFile(e.u);return id&&!X.has(id)&&ltxAd(String(e.t||'').split(' — ').pop(),e.d)&&!ltxBusy(p,e)});return L.length&&L.length<lpEps(p).length?ltxOut(p,L):0}
/* ومن المقاطع الإضافية إلى المحاضرات، في آخرها */
function ltxIn(p,d){p.lp.docs=dcL(p).filter(x=>x!==d);p.lp.xk=[...new Set((p.lp.xk||[]).concat([d.id]))].slice(-200);const e={n:0,t:nfc(d.n),u:dvUrl(d.id),au:'',g:'',d:+d.d||0,pd:'',k:d.t==='aud'?'a':'v'};avRe(p,()=>{lpEps(p).push(e);return new Map()});if(lpSeries(p))lpSub(lpNoteTopic(p,e));AV.dm=null;return e}
/* كل موضع يجمع الصوت والفيديو يفرز المقاطع الإضافية بعده */
{const f=avPair;avPair=function(p){const n=f.apply(this,arguments);return n+ltxAuto(p)}}
/* ما فُرز أو أُزيل لا يعود محاضرةً عند البحث عن مقاطع جديدة */
{const f=lpFetchList;lpFetchList=async function(p){const r=await f.apply(this,arguments);if(!r||!lpDrvFolder(p.lp.url))return r;const H=new Set(dcL(p).filter(dcVid).map(d=>d.id).concat(p.lp.dq||[]));return r.filter(x=>!H.has(lpDrvFile(x.u)))}}
/* إصلاح ما حُفظ بهمزة منفصلة: أسماء الملفات والعناوين، وتتبعها مجلدات المكتبة */
function ltxNfc(p){let n=0;(p.lp.docs||[]).forEach(d=>['n','u'].forEach(k=>{if(d[k]&&d[k]!==nfc(d[k])){d[k]=nfc(d[k]);n++}}));if(!trkIs(p)&&lpEps(p).some(e=>e.t&&e.t!==nfc(e.t))){avRe(p,()=>{lpEps(p).forEach(e=>{if(e.t)e.t=nfc(e.t)});return new Map()});n++}if(n)AV.dm=null;return n}
{const f=avHeal;avHeal=function(){let n=0;lpProgs().concat(trkAll()).forEach(p=>{n+=ltxNfc(p)});const r=f.apply(this,arguments);if(n&&!r){prefsSave();save()}return n+r}}
{const f=dvKids;dvKids=async function(){const L=await f.apply(this,arguments);L.forEach(x=>{x.n=nfc(x.n)});return L}}
/* إعلان البرنامج التكويني في مجلده الرئيسي، خارج مجلدات دوراته */
{const f=trkScan;trkScan=async function(t){const n=await f.apply(this,arguments);if(!dcFid(t))return n;const K=await dvKids(dcFid(t)).catch(()=>[]);return n+dcMerge(t,K.filter(x=>!x.dir&&!x.dc&&ltxAd(dvClean(x.n),x.d)).map(x=>({id:x.id,n:dvClean(x.n),t:/^audio/.test(x.t)?'aud':'vid',sz:x.sz||0,d:x.d||0,u:LTX_U})))}}
/* تشغيله: المشغّل نفسه، بلا موضع محفوظ ولا تقدّم */
function ltxPlay(p,d){d.at=Date.now();save();openSheet(`<div class="hd"><h2>${d.t==='aud'?'🎧':'🎬'} ${esc(dcClean(d.n))}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><small class="muted">${esc([LTX_U,d.d?lpT(d.d):'',p.title].filter(Boolean).join(' · '))}</small><div id="lp_dv" class="lpdv"></div>${trkIs(p)?'':`<small class="muted">لا يُحسب من محاضرات البرنامج.</small> <button type="button" class="lnk" data-act="ltx_in" data-p="${p.id}" data-id="${esc(d.id)}">↩ اجعله محاضرة</button>`}`);dvMount(p,{n:-1},d.id,dReady())}
/* في نافذة المحاضرة: نقلها باليد */
{const f=sheetLpEp;sheetLpEp=function(pid,n){const r=f.apply(this,arguments);try{const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n),b=document.querySelector('#sheet [data-act=lp_epedit]');if(e&&b&&lpDrvFile(e.u)&&lpEps(p).length>1)b.insertAdjacentHTML('afterend',`<button type="button" class="lnk avlk" data-act="ltx_out" data-id="${pid}" data-n="${n}">📎 ليست محاضرة، انقلها إلى المقاطع الإضافية</button>`)}catch(x){}return r}}
Object.assign(A,{
 ltx_out:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;if(ltxBusy(p,e)){toast('عليها نقاط أو مهمة، فتبقى محاضرة');return}dvStop();if(p.lp.xk)p.lp.xk=p.lp.xk.filter(i=>i!==lpDrvFile(e.u));ltxOut(p,[e]);prefsSave();save();closeSheet();render();toast('✓ نُقلت إلى «ملفات ومقاطع إضافية»، ولم تعد تُحسب من المحاضرات')},
 ltx_in:d=>{const [p,x]=dcGet(d.p,d.id);if(!x||trkIs(p))return;dvStop();const e=ltxIn(p,x);prefsSave();save();closeSheet();render();toast('✓ صار المحاضرة '+e.n)},
 lp_covup:()=>{const f=$('#lp_covf');if(f)f.click()},lp_covrm:()=>lpCovSet('')});
try{HLP.prog.v=(HLP.prog.v||1)+1;HLP.prog.steps.push(['المقاطع الإضافية','مقطع الإعلان أو الترويج لا يُحسب محاضرة. تجده في بطاقة «ملفات ومقاطع إضافية» وتشغّله منها. ولنقل غيره افتح المحاضرة واضغط «ليست محاضرة».'])}catch(e){}
