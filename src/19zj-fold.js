/* ——— قاعدة الطي (قاعدة ثابتة بطلب يحيى، 28 ديسمبر 2026) ———
   الأصل أن كل بطاقة وقسم في أي صفحة قابل للطي والتمدد، ويبقى ظاهراً عند الطي جزؤه الأساسي. وما لا يصلح طيّه استثناء مكتوب هنا بسببه.
   البطاقة التي تحمل data-sdfk تعرّف نفسها (19k-sec-dash). وما سواها يصير قابلاً للطي تلقائياً من هذا الملف، مفتوحاً أول مرة، وتُحفظ حاله في sdFold. */
const FLD_MIN=112;
/* الاستثناءات وأسبابها */
const FLD_EX=[
 ['.it,.lib','الفائدة والمكتبة وحدة واحدة تُفتح بالضغط، ويُطوى قسمها كله'],
 ['.srsst','أرقام فقط، وكلها هي الجزء الأساسي'],
 ['.qn,.capture,.uask,.stbar','حقل كتابة أو شريط أدوات يُستعمل مباشرة'],
 ['.muted,.lpemp,.lpnol,.lpsum,.lpmbz,.lpmer','رسالة مؤقتة أو صفحة خالية'],
 ['.ydad','بطاقة الأذان قصيرة وتختفي وحدها'],
 ['.lpfv,.lpfst','بطاقة إتمام تُملأ مرة واحدة، وشريط حالة قصير'],
 ['.lpeps,.lpc','لها طيّها الخاص أو هي سطر واحد']];
/* الجزء الأساسي لكل بطاقة: محدِّد يبقى ظاهراً، أو دالة تعطي سطراً. وما ليس هنا يبقى عنوانه وأول سطر من محتواه */
const FLD_KEEP=[
 ['.rvu','.rvugo'],['.uhero',()=>''],['.rdweek',()=>''],['.rdtip','b'],['.tsbcard','.btn.w'],['.mmtp','h3'],['.brain','.lgb'],['.audaily',c=>(c.querySelector('.audr')||{}).innerText],
 ['.mscard:has(>.mshr)','.mshr'],
 [':scope:has(>.deck)','.deck.on'],
 [':scope:has(>.grrow)',c=>{const r=[...c.querySelectorAll('.grrow')];return r.filter(x=>x.classList.contains('ok')).length+' من '+r.length+' اليوم'}],
 [':scope:has(>.qbm)',c=>{const n=c.querySelectorAll('.qbm').length;return n+(n>10?' قُربة':' قُربات')}]];
const fldEx=c=>FLD_EX.some(([s])=>c.matches(s))||/^🔒/.test((c.textContent||'').trim());
const fldPage=()=>[S.tab,S.lnSec,S.stSec,S.spSec,S.grSec,S.unSec].filter(Boolean).join('.');
const fldName=c=>{if(c.classList.contains('pwtd'))return 'pwtd';const k=[...c.classList].filter(x=>!/^(card|mscard|ftc|sdfold|gfold|ok|on|off|now|near|late|c)$/.test(x)&&!/^b-/.test(x)).join('.');return k||String(c.firstElementChild&&c.firstElementChild.textContent||'').replace(/[\d٠-٩%·\s]+/g,'').slice(0,16)};
/* أول سطر مفيد بعد العنوان */
function fldLine(c){const a=[...c.children].slice(1).filter(x=>!x.matches('label,select,input,textarea,button,svg,.sdfbt,.row,.sdfsum'));for(const x of a){const t=(x.children.length>1&&!x.matches('p,small,span')?[...x.children].map(y=>String(y.innerText||'').replace(/\s+/g,' ').trim()).filter(Boolean).join(' · '):String(x.innerText||'')).replace(/\s+/g,' ').trim();if(t.length>2)return t.slice(0,140)}return ''}
function fldCards(root){const N={},F=sdfGet();let G=null;
 /* القراءة كلها قبل الكتابة، حتى لا يُعاد حساب الصفحة لكل بطاقة */
 const L=[...root.querySelectorAll('.card:not([data-sdfk]):not([data-fldx])')].filter(c=>c.tagName!=='BUTTON'&&c.tagName!=='DETAILS'&&!c.parentElement.closest('.card,details,.overlay')&&c.children.length>1&&!fldEx(c)&&c.offsetHeight>=FLD_MIN)
  .map(c=>{let k='a:'+fldPage()+':'+fldName(c);N[k]=(N[k]||0)+1;if(N[k]>1)k+='#'+N[k];const r=FLD_KEEP.find(([s])=>{try{return s.startsWith(':scope')?c.matches(s.slice(6)):c.matches(s)}catch(e){return false}});let keep=null,t='';if(r&&typeof r[1]==='string')keep=[...c.children].find(x=>x.matches(r[1]));if(!keep)t=r&&typeof r[1]==='function'?String(r[1](c)||'').replace(/\s+/g,' ').trim().slice(0,140):fldLine(c);
   if(!(k in F)&&typeof grfGet==='function'){G=G||grfGet();if(G[grfKey(c)])F[k]=0}return {c,k,keep,t}});
 L.forEach(({c,k,keep,t})=>{if(keep)keep.classList.add('sdfkeep');else if(t){const m=document.createElement('small');m.className='sdfkp sdfln';m.textContent=t;c.insertBefore(m,c.children[1]||null)}
  c.dataset.sdfd=F[k]===0?'0':'1';c.dataset.sdfa='1';c.dataset.sdfk=k});return L.length}
/* قسم عنوانه سطر وتحته قائمة (فوائد أو مكتبات): يُطوى القسم كله ويبقى عنوانه وعدد ما فيه */
function fldSecs(root){const F=sdfGet(),W=[];root.querySelectorAll('.sec:not([data-fsk])').forEach(s=>{if(s.closest('.card,details'))return;const B=[];for(let e=s.nextElementSibling;e&&!e.classList.contains('sec');e=e.nextElementSibling)B.push(e);
  if(!B.length||B.some(e=>e.matches('.card[data-sdfk],details,button.card.sprgc,.prc,.sthd')||e.querySelector('.card[data-sdfk],details.card')))return;if(B.reduce((a,e)=>a+e.offsetHeight,0)<150)return;
  const it=B.reduce((a,e)=>a+(e.matches('.card,.lib,.it')?1:e.querySelectorAll('.card,.lib,.it,.grtile,.qltb').length),0);W.push({s,B,it,k:'s:'+fldPage()+':'+String(s.textContent||'').replace(/[\d٠-٩%·()\s]+/g,'').slice(0,20)})});
 W.forEach(({s,B,it,k})=>{s.dataset.fsk=k;const shut=F[k]===0,b=document.createElement('button');b.type='button';b.className='sdfbt secf';b.dataset.act='fld_sec';b.innerHTML=ic('chev');b.setAttribute('aria-label','اطوِ القسم أو افتحه');b.setAttribute('aria-expanded',shut?'false':'true');
  const m=document.createElement('small');m.className='secn';m.textContent=it?'('+it+')':'';s.append(m,b);s._fb=B;fldSecSet(s,!shut)});return W.length}
function fldSecSet(s,open){s.classList.toggle('secshut',!open);(s._fb||[]).forEach(e=>e.classList.toggle('sechid',!open));const b=s.querySelector('.secf');if(b)b.setAttribute('aria-expanded',open?'true':'false')}
const fldSave=(k,o)=>{const F=sdfGet();F[k]=o?1:0;try{localStorage.setItem('sdFold',JSON.stringify(F))}catch(e){}};
/* «اطوِ الكل»: يطوي الصفحة كلها إلى أجزائها الأساسية */
function fldAll(){const a=$('#app');return {c:[...a.querySelectorAll('.card[data-sdfk]')],d:[...a.querySelectorAll('details.card')].filter(x=>!x.parentElement.closest('details')),s:[...a.querySelectorAll('.sec[data-fsk]')]}}
function fldBar(){const a=$('#app'),X=fldAll(),n=X.c.length+X.s.length;let b=$('#fldbar');if(n<2){if(b)b.remove();return}
 const open=X.c.some(c=>!c.classList.contains('sdfold'))||X.s.some(s=>!s.classList.contains('secshut'));/* في الشاشة العريضة مكانه الشريط العلوي، فلا يأخذ سطراً */
 const br=document.documentElement.classList.contains('wide')&&$('#top .brand');if(!b||(br?b.previousElementSibling!==br:b.parentElement!==a)){if(b)b.remove();b=document.createElement('button');b.type='button';b.id='fldbar';b.className='lnk';b.dataset.act='fld_all';if(br)br.after(b);else a.insertBefore(b,a.firstChild)}
 const t=open?'⌃ اطوِ الكل':'⌄ افتح الكل';if(b.textContent!==t)b.textContent=t;b.dataset.o=open?'0':'1'}
let FLD_T=0,FLD_ON=false;
function fldApply(){const a=$('#app');if(!a||FLD_ON||(typeof LED!=='undefined'&&LED))return;FLD_ON=true;try{fldCards(a);sdFoldApply();fldSecs(a);fldBar()}catch(e){}finally{FLD_ON=false}}
{const _r=render;render=function(){const x=_r.apply(this,arguments);fldApply();return x}}
/* المحتوى الذي يصل بعد رسم الصفحة (نصوص، أو تقارير) يأخذ القاعدة نفسها */
{const a=$('#app');if(a)new MutationObserver(()=>{clearTimeout(FLD_T);FLD_T=setTimeout(()=>fldApply(),80)}).observe(a,{childList:true,subtree:true})}
/* الطي القديم بالخط الصغير في لوحتي النمو والروحانية حلّت محله القاعدة */
grFoldApply=function(){};
{const _s=A.sd_fold;A.sd_fold=function(){const x=_s.apply(this,arguments);fldBar();return x}}
Object.assign(A,{fld_sec:(d,el)=>{const s=el.closest('.sec');if(!s)return;const o=s.classList.contains('secshut');fldSecSet(s,o);fldSave(s.dataset.fsk,o);fldBar()},
 fld_all:d=>{const o=d.o==='1',X=fldAll();X.c.forEach(c=>{c.classList.toggle('sdfold',!o);const b=c.querySelector(':scope>.sdfbt');if(b)b.setAttribute('aria-expanded',o?'true':'false');fldSave(c.dataset.sdfk,o)});X.s.forEach(s=>{fldSecSet(s,o);fldSave(s.dataset.fsk,o)});if(!o)X.d.forEach(x=>{x.open=false});fldBar()}});
