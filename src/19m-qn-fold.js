/* 2.71: «ملاحظات بانتظار الأرشفة» في الرئيسية بطاقة واحدة تُطوى وتُفتح (طلب يحيى)، فلا تطول الصفحة ويبقى ما بعدها ظاهراً.
   مطوية افتراضياً: العدد وأحدث ملاحظة في سطر، والضغط يفتح القائمة كما كانت. الحالة محفوظة على الجهاز. */
const qnOpen=()=>{try{return localStorage.getItem('qnOpen')==='1'}catch(e){return false}};
{const _l=qnList;qnList=function(){const q=S.items.filter(isQuick);if(!q.length)return '';
 const n=q.length,last=q.slice().reverse()[0],op=qnOpen();
 const snip=AUD_RE.test(last.text||'')||!String(last.text||'').trim()?'🎙️ ملاحظة صوتية':String(last.text).replace(/\s+/g,' ').slice(0,90);
 const head=`<button type="button" class="qnfh" data-act="qn_fold" aria-expanded="${op}"><span class="qnfi">📝</span><span class="qnft"><b>ملاحظات بانتظار قرارك</b><small>${op?'اختر لكل ملاحظة: أرشفة ونقل، أو حذف':esc(snip)}</small></span><span class="qnfn">${n}</span><span class="qnfc ${op?'op':''}">${ic('chev')}</span></button>`;
 if(!op)return `<div class="card qnfold">${head}</div>`;
 return `<div class="card qnfold op">${head}<div class="qnfb">${_l.apply(this,arguments).replace(/^<div class="sec"><span>[^<]*<\/span><\/div>/,'')}</div></div>`}}
A.qn_fold=()=>{try{localStorage.setItem('qnOpen',qnOpen()?'0':'1')}catch(e){}qnRefresh()};
/* 2.71: «المكتبات» في الرئيسية مطوية على أحدث مكتبتين نشاطاً (آخر فائدة أُضيفت أو عُدّلت فيها)، و«عرض الكل» يفتح البقية بالترتيب نفسه (طلب يحيى) */
const libsOpen=()=>{try{return localStorage.getItem('libsOpen')==='1'}catch(e){return false}};
function homeLibs(){const act={},cnt={};S.items.forEach(i=>{if(!i.field)return;cnt[i.field]=(cnt[i.field]||0)+1;const t=Math.max(+i.updated||0,+i.created||0);if(t>(act[i.field]||0))act[i.field]=t});
 const dm=DOMAINS.filter(x=>cnt[x.n]>0).map(x=>({...x,n2:cnt[x.n],t:act[x.n]||0})).sort((a,b)=>b.t-a.t);if(!dm.length)return '';
 const op=libsOpen(),L=op?dm:dm.slice(0,2),more=dm.length-2;
 return `<div class="sec hlbh"><span>المكتبات</span>${more>0?`<button type="button" class="hlbt" data-act="libs_fold" aria-expanded="${op}">${op?'اطوِ':'عرض الكل ('+dm.length+')'} <span class="qnfc ${op?'op':''}">${ic('chev')}</span></button>`:''}</div>
 <div class="dom">${L.map(x=>`<div data-act="domain" data-f="${esc(x.n)}"><i style="background:${x.c}"></i><div><b>${esc(x.n)}</b><span>${x.n2} فائدة</span></div></div>`).join('')}</div>
 ${!op&&more>0?`<button type="button" class="hlbx" data-act="libs_fold">＋ ${more===1?'مكتبة أخرى':more===2?'مكتبتان أخريان':more<=10?more+' مكتبات أخرى':more+' مكتبة أخرى'}</button>`:''}`}
{const _h=hbBody;hbBody=function(k){if(k==='libs')return homeLibs();return _h.apply(this,arguments)}}
A.libs_fold=()=>{try{localStorage.setItem('libsOpen',libsOpen()?'0':'1')}catch(e){}render()};
