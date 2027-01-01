/* ——— ترتيب لوحة النمو الشخصي بحسب الأولوية (طلب يحيى 29 ديسمبر 2026) ———
   اليوم أولاً، ثم ما يحتاج قراراً، ثم أعمال اليوم، ثم الأهداف والمشاريع، ثم المسيرة والأقسام، ثم النصيحة.
   بطاقة «الروحانية» لا تظهر هنا لأن لها قسماً مستقلاً، والقُربات باقية في نسبة اليوم فيُذكر عددها داخل بطاقة اليوم.
   يعمل بعد كل من يضيف بطاقة إلى اللوحة، وأي بطاقة لا يعرفها يضعها في «أقسام النمو ومسيرتي» فلا تضيع. */
const goHas=(e,t)=>{const b=e.querySelector('.grct b');return !!b&&b.textContent.includes(t)};
const GO_G=[
 ['now','',e=>e.matches('.plwarn,.cmcare,.cmnudge,.cmonb,.plent')||(e.matches('.grcta')&&e.dataset.p==='rev')],
 ['day','أعمال اليوم',e=>e.matches('.cmt3,.lhc,.osb-m,.osb-v')||goHas(e,'عاداتي اليوم')||goHas(e,'صباحك')||goHas(e,'خاتمة يومك')],
 ['aim','أهدافي ومشاريعي',e=>e.matches('.pdcd,.gsdash')||goHas(e,'أهدافي')],
 ['way','أقسام النمو ومسيرتي',()=>true]];
function goOrder(h){const T=document.createElement('template');T.innerHTML=h;const R=T.content,K=[...R.children],out=[];
 const take=f=>{const i=K.findIndex(f);return i<0?null:K.splice(i,1)[0]};
 take(e=>e.matches('.sec')&&e.textContent.includes('النمو الشخصي'));take(e=>e.matches('.sprgc'));
 const hero=take(e=>e.matches('.grhero')),tip=take(e=>e.matches('.sdtip')),L=[];for(let e;e=take(x=>x.matches('.cmsimp'));)L.push(e);
 if(hero){const now=Date.now(),sp=grSpOn(now),lg=grLogR(grD());if(sp.length){const a=document.createElement('button');a.type='button';a.className='gospl';a.dataset.act='gr_sec';a.dataset.p='sp';a.textContent=`منها القُربات ${sp.filter(x=>grSpDone(x,lg)).length} من ${sp.length} ›`;const s=hero.querySelector('small.muted');if(s)s.append(' · ',a)}}
 const G={now:[],day:[],aim:[],way:[]};K.forEach(e=>G[GO_G.find(g=>g[2](e))[0]].push(e));
 /* بلا عادة ولا هدف: بطاقتان فارغتان تصيران بطاقة واحدة بزرين */
 const st=grSt(),eh=G.day.findIndex(e=>goHas(e,'عاداتي اليوم')),eg=G.aim.findIndex(e=>goHas(e,'أهدافي'));
 if(!st.habits.length&&!st.goals.length&&eh>=0&&eg>=0){G.day.splice(eh,1);G.aim.splice(eg,1);const d=document.createElement('div');d.className='card goadd';d.innerHTML='<div class="grct"><b>🌱 ابدأ بخطوة واحدة</b></div><div class="row"><button class="btn g" data-act="gr_habnew">＋ عادة</button><button class="btn g" data-act="gr_goalnew">＋ هدف</button></div>';G.day.unshift(d)}
 const rank=(A,f)=>A.sort((a,b)=>f(a)-f(b));
 rank(G.now,e=>e.matches('.cmcare')?0:e.matches('.plwarn')?1:e.matches('.grcta:not(.plent)')?2:e.matches('.cmnudge')?3:e.matches('.cmonb')?4:5);
 rank(G.day,e=>e.matches('.cmt3')?0:e.matches('.goadd')||goHas(e,'عاداتي اليوم')?1:e.matches('.osb-m')?2:e.matches('.osb-v')?3:e.matches('.lhc')?5:4);
 rank(G.aim,e=>goHas(e,'أهدافي')?0:e.matches('.pdcd')?1:2);
 rank(G.way,e=>e.matches('.grtiles')?0:e.matches('.grpath')?1:2);
 if(hero)out.push(hero);GO_G.forEach(([k,t])=>{if(!G[k].length)return;if(t){const s=document.createElement('div');s.className='sec gosec';s.textContent=t;out.push(s)}out.push(...G[k])});
 if(tip)out.push(tip);out.push(...L);const W=document.createElement('div');W.append(...out);return W.innerHTML}
{const _g=vGrow;vGrow=function(){const h=_g.apply(this,arguments);if(S.grSec||S.tab==='spr'||!String(h).includes('grhero'))return h;try{return goOrder(h)}catch(e){return h}}}
