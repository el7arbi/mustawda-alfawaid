/* ——— 3.37: وجهة التنبيه (لقطة يحيى 1 يناير 2027) ———
   ما يعمل في الخلفية كان يُسجَّل بالصفحة المفتوحة لحظة وصوله: «حلقة جديدة في …» تفتح المالية.
   NTD: [نمط الرسالة، دالة تعيد {l: الاسم المعروض، f: الفتح} أو null]. وأي رسالة جديدة تأتي من الخلفية تُضاف إليها. */
const NTD=[[/^🆕.*حلق[ةتا].* في «([^»]+)»/,m=>{const k=lpTnorm(m[1]),p=lpProgs().find(x=>x.title===m[1])||lpProgs().find(x=>lpTnorm(x.title)===k);return p?{l:p.title,f:()=>{S.tab='learn';S.lnSec='lp';A.lp_open({id:p.id})}}:{l:'برامجي التعليمية',f:()=>{S.tab='learn';S.lnSec='lp';S.lpId='';render();window.scrollTo(0,0)}}}]];
function ntDest(x){for(const [r,g] of NTD){const m=String(x&&x.m||'').match(r);if(m)try{const d=g(m);if(d)return d}catch(e){}}return null}
/* المكان بأسماء الصفحات لا بمفاتيحها، وبلا ذكر صفحة لا صلة لها بالتنبيه */
const ntPl=w=>{const P=String(w||'').split(' › ');if(P[1]&&/^[a-z_]+$/i.test(P[1])){const n={};try{FIN_MAP.forEach(([v,,t])=>n['الإدارة المالية|'+v]=t)}catch(e){}try{LN_SECS.forEach(s=>n['التعلّم الذاتي|'+s[0]]=s[2])}catch(e){}try{ST_SECS.forEach(s=>n['الاستوديو|'+s[0]]=s[2])}catch(e){}const t=n[P[0]+'|'+P[1]];if(t)P[1]=t;else P.splice(1,1)}return P.join(' › ')};
{const f=sheetNtOne;sheetNtOne=function(id){const r=f.apply(this,arguments),x=ntGet().find(y=>y.id===id),d=x&&ntDest(x);if(!x)return r;
 const s=document.querySelector('#sheet .ntone>small.muted');if(s)s.textContent=ntAgo(x.t)+(d?'':x.w?' · '+ntPl(x.w):'');
 if(d){const b=document.querySelector('#sheet [data-act=nt_goto]');if(b){const t=b.lastElementChild;t.innerHTML='اذهب إلى مكانه<small>'+esc(d.l)+'</small>'}}return r}}
{const f=sheetNt;sheetNt=function(){const r=f.apply(this,arguments),L=ntGet();document.querySelectorAll('#sheet .ntr .ntt').forEach(e=>{const x=L.find(y=>y.id===e.dataset.id);if(!x)return;[...e.children].forEach(c=>{if(c.tagName==='SMALL'&&!c.classList.contains('ntmore'))c.textContent=ntAgo(x.t)+(ntDest(x)?'':x.w?' · '+ntPl(x.w):'')})});return r}}
{const f=A.nt_goto;A.nt_goto=function(d){const x=ntGet().find(y=>y.id===d.id),g=x&&ntDest(x);if(!g)return f.apply(this,arguments);ntSet(ntGet().map(y=>y.id===x.id?Object.assign(y,{r:1}):y));ntBadge();closeSheet();g.f()}}
