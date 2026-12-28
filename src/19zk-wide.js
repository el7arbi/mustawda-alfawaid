/* ——— الشاشة العريضة (v3.02، اختيار يحيى ب، 28 ديسمبر 2026) ———
   الفولد مفتوحاً والآيباد عرضياً: عمودان من البطاقات، والشريط السفلي ينتقل إلى الجانب الأيمن. الحكم للمقاس لا لاسم الجهاز.
   كل بطاقة تأخذ العمود الأقصر، والعنوان وما ليس بطاقة يأخذ السطر كله، فلا تصعد بطاقة فوق عنوان قسمها. */
const WD_Q=window.matchMedia('(min-width:800px) and (min-height:480px)');
let WD_W=innerWidth,WD_RO=null,WD_T=0;
const wdOn=()=>document.documentElement.classList.contains('wide');
/* ما يأخذ السطر كله وإن كان بطاقة */
const WD_FULL='.stbar,.uask,.brain,.hedbar,.mzfull';
const wdCard=x=>x.matches('.card,details,.hb')&&!x.matches(WD_FULL)&&!(x.matches('.hb')&&(!x.querySelector('.card,.hero')||x.querySelector('.hbc>.sec,.hbc>.vwbar,.brain,.dom,#list,.lib')));
function wdHosts(){const a=$('#app'),S2=new Set();if(!a||HED||(typeof LED!=='undefined'&&LED))return [];const h=a.querySelector('#hblocks');
 a.querySelectorAll('.card,details').forEach(c=>{const p=c.parentElement;if(!p||S2.has(p)||c.parentElement.closest('.card,details,.mzfull'))return;if(p.classList.contains('mzc')||getComputedStyle(p).display==='block')S2.add(p)});
 /* الداخلي قبل الخارجي، لأن ارتفاع الخارجي يتبعه */
 return [...S2].filter(p=>p!==a||!h).filter(p=>[...p.children].filter(x=>wdCard(x)&&x.offsetHeight).length>1).concat(h?[h]:[])}
function wdLay(p){const K=[...p.children].filter(x=>x.offsetHeight||x.classList.contains('mzf')),M=K.map(x=>{const f=!wdCard(x),s=getComputedStyle(x);return {x,f,h:x.offsetHeight?Math.ceil(x.offsetHeight+(f?parseFloat(s.marginTop)+parseFloat(s.marginBottom):14)):0}});
 const n=M.filter(m=>!m.f&&m.h).length;let H=[0,0];M.forEach((m,i)=>{const s=m.x.style;if(!m.h){s.gridRow=s.gridColumn='';return}
  /* بطاقة وحيدة بين عنوانين تأخذ السطر كله بدل نصفه */
  const solo=!m.f&&(!M[i-1]||M.slice(0,i).reverse().find(q=>q.h)?.f!==false)&&(M.slice(i+1).find(q=>q.h)?.f!==false)&&n>1;
  if(m.f||solo){const r=Math.max(H[0],H[1]);s.gridColumn='1/-1';s.gridRow=(r+1)+'/span '+m.h;H=[r+m.h,r+m.h]}else{const c=H[1]<H[0]-6?1:0;s.gridColumn=String(c+1);s.gridRow=(H[c]+1)+'/span '+m.h;H[c]+=m.h}})}
function wdClear(){document.querySelectorAll('.mzc').forEach(p=>{p.classList.remove('mzc');[...p.children].forEach(x=>{x.classList.remove('mzf','mzk');x.style.gridRow=x.style.gridColumn=''})})}
function wdApply(){if(WD_RO)WD_RO.disconnect();if(!wdOn()){wdClear();return}const H=wdHosts();document.querySelectorAll('.mzc').forEach(p=>{if(!H.includes(p)){p.classList.remove('mzc');[...p.children].forEach(x=>{x.style.gridRow=x.style.gridColumn=''})}});
 H.forEach(p=>{p.classList.add('mzc');[...p.children].forEach(x=>{const c=wdCard(x);x.classList.toggle('mzk',c);x.classList.toggle('mzf',!c)})});H.forEach(wdLay);
 if(!WD_RO&&window.ResizeObserver)WD_RO=new ResizeObserver(()=>{cancelAnimationFrame(WD_T);WD_T=requestAnimationFrame(()=>document.querySelectorAll('.mzc').forEach(wdLay))});
 if(WD_RO)H.forEach(p=>[...p.children].forEach(x=>WD_RO.observe(x)))}
function wdSync(){/* لوحة المفاتيح تقلل الارتفاع ولا تغيّر العرض، فلا يتبدّل الشكل أثناء الكتابة */
 const ty=document.activeElement&&/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);if(ty&&innerWidth===WD_W&&!WD_Q.matches)return;WD_W=innerWidth;if(wdOn()===WD_Q.matches)return;document.documentElement.classList.toggle('wide',WD_Q.matches);const b=$('#fldbar');if(b)b.remove();fldBar();wdApply()}
document.documentElement.classList.toggle('wide',WD_Q.matches);
WD_Q.addEventListener('change',wdSync);window.addEventListener('resize',wdSync);
{const _f=fldApply;fldApply=function(){const x=_f.apply(this,arguments);try{wdApply()}catch(e){}return x}}
/* الحقل المفتوح يبقى مركّزاً عليه بعد إغلاق النافذة، فيظن التطبيق أن لوحة المفاتيح ظاهرة ويُخفي الشريط */
{const _c=closeSheet;closeSheet=function(){const e=document.activeElement;if(e&&e!==document.body&&e.closest&&e.closest('#sheet'))e.blur();return _c.apply(this,arguments)}}
