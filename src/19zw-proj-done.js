/* ——— منجزات المشاريع في «النمو الشخصي» (طلب يحيى 27 ديسمبر 2026، واختياره أ) ———
   المصدر: المهام المنجزة في «المهام» التي عليها وسم مشروع. أول وسم هو اسم المشروع. لا يكتب هذا الملف شيئاً في البيانات، ولا يدخل في نسبة اليوم. */
/* المشروع المربوط بالمهمة مقدَّم (3.14)، ويبقى أول وسم للمهام القديمة */
const pdPrj=i=>{const k=((i.task||{}).prj||[])[0];return k?String(k).split('|').slice(1).join('|'):''};
const pdTag=i=>String(i.tags||'').split(/[,،]/)[0].replace(/^#/,'').trim();
function pdList(){const M={};S.items.forEach(i=>{if(natOf(i)!=='task'||!i.task||i.task.st!=='done'||!i.task.doneAt||isVault(i))return;const t=pdPrj(i)||pdTag(i);if(!t)return;(M[t]=M[t]||[]).push(i)});
 return Object.entries(M).map(([n,L])=>({n,L:L.sort((a,b)=>b.task.doneAt-a.task.doneAt)})).sort((a,b)=>b.L[0].task.doneAt-a.L[0].task.doneAt)}
const pdN=n=>lpCn(n,'منجز واحد','منجزان','منجزات','منجزاً');
/* العنوان بلا اسم المشروع المكرر في أوله */
const pdT=(i,n)=>{const t=String(i.title||autoTitle(i.text)||'');return t.startsWith(n+':')?t.slice(n.length+1).trim():t};
const pdDay=t=>new Date(t).toLocaleDateString('ar-AE',{day:'numeric',month:'long'});
function pdCard(){const P=pdList();if(!P.length)return '';const now=Date.now(),wk=P.reduce((a,p)=>a+p.L.filter(i=>now-i.task.doneAt<7*DAY).length,0),all=P.reduce((a,p)=>a+p.L.length,0);
 return `<div class="card pdcd" data-sdfk="grow:pd" data-sdfd="1" data-sdfs="${wk?pdN(wk)+' في آخر 7 أيام':pdN(all)}"><div class="grct"><b>🏆 منجزات مشاريعي</b></div>
 ${P.map((p,k)=>`<details class="pdp" ${k?'':'open'}><summary><b>${esc(p.n)}</b><span>${pdN(p.L.length)}</span></summary>${p.L.slice(0,S.pdAll===p.n?200:4).map(i=>`<button type="button" class="pdr" data-act="open" data-id="${esc(i.id)}"><i>✓</i><span>${esc(pdT(i,p.n))}</span><small>${esc(pdDay(i.task.doneAt))}</small></button>`).join('')}${p.L.length>4&&S.pdAll!==p.n?`<button type="button" class="lnk pdm" data-act="pd_all" data-n="${esc(p.n)}">عرض الكل (${p.L.length})</button>`:''}</details>`).join('')}</div>`}
{const _d=grDash;grDash=function(){const h=_d();let c='';try{c=pdCard()}catch(e){}if(!c)return h;const i=h.indexOf('<div class="card"><div class="grct"><b>🎯 أهدافي</b>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)}}
Object.assign(A,{pd_all:d=>{S.pdAll=d.n;render()}});
