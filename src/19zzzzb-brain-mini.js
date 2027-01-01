/* ——— 3.37: صورة الدماغ أمام الاسم في الرئيسية (فكرة يحيى 1 يناير 2027) ———
   رسم مصغّر من هندسة الدماغ نفسها وألوان مكتباته، والضغط عليه يفتح بطاقة «دماغ معرفتك» كاملة. وحين تظهر الصورة لا تتكرر البطاقة الكبيرة في الصفحة إلا إن شغّلها من «إعدادات الصفحة» (PREFS.brLow). في «كوكبة» وحدها، مثل البطاقة. */
function brmOn(){return document.documentElement.dataset.skin==='cosmos'&&S.items.length>0&&PREFS.brMini!==0}
let BRM_C={};
function brmSvg(){const st=brSt()==='top'?'top':'poly',used=SHELVES.filter(d=>S.items.some(i=>i.field===d.n)),ck=st+used.map(d=>d.n+d.c).join();if(BRM_C.k===ck)return BRM_C.h;
 /* بلا جذع الدماغ في الصورة المصغّرة (طلب يحيى)، وهو باقٍ في البطاقة الكبيرة */
 const g0=brGeo(st),G=st==='top'?g0:Object.assign({},g0,{P:[BP_POLY.filter(([x,y])=>y<202||x>262).filter(([x,y])=>!(x===250&&y===201))]}),f=v=>v.toFixed(1),rnd=brRnd(st==='top'?161803:271828);let d='',n='';
 G.P.forEach(P=>{const V=[],far=(x,y,q)=>V.every(v=>(v[0]-x)**2+(v[1]-y)**2>q);for(let i=0;i<P.length;i++){const [x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length],m=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/26));for(let k=0;k<m;k++)V.push([x0+(x1-x0)*k/m,y0+(y1-y0)*k/m])}
  for(let gx=50;gx<320;gx+=27)for(let gy=20;gy<300;gy+=25){const x=gx+(rnd()-.5)*13,y=gy+(rnd()-.5)*12;if(inPoly(x,y,P)&&far(x,y,230))V.push([x,y])}
  const E=new Set();delaunay(V).forEach(t=>{const cx=(V[t[0]][0]+V[t[1]][0]+V[t[2]][0])/3,cy=(V[t[0]][1]+V[t[1]][1]+V[t[2]][1])/3;if(!inPoly(cx,cy,P))return;[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(([a,b])=>{if(Math.hypot(V[a][0]-V[b][0],V[a][1]-V[b][1])<62)E.add(a<b?a+'-'+b:b+'-'+a)})});
  E.forEach(e=>{const [a,b]=e.split('-').map(Number);d+=`M${f(V[a][0])} ${f(V[a][1])}L${f(V[b][0])} ${f(V[b][1])}`});n+=V.map(v=>`<circle cx="${f(v[0])}" cy="${f(v[1])}" r="2.9"/>`).join('')});
 const L=used.map((q,i)=>[...brPos(q.n,G),q.c,i]);
 const h=`<svg viewBox="${st==='top'?'22 4 276 304':'42 14 284 196'}" aria-hidden="true"><defs>${L.map(q=>`<radialGradient id="bm${q[4]}"><stop offset="0" stop-color="${q[3]}" stop-opacity=".85"/><stop offset="1" stop-color="${q[3]}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${L.map(q=>`<circle class="bmg" style="--w:-${(q[4]*1.3%6).toFixed(1)}s" cx="${q[0]}" cy="${q[1]}" r="31" fill="url(#bm${q[4]})"/>`).join('')}<path class="bml" d="${d}"/><g class="bmn">${n}</g>${L.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="6.2" fill="${q[3]}" stroke="#fff" stroke-width="1.5"/>`).join('')}</svg>`;
 BRM_C={k:ck,h};return h}
const brmBtn=()=>brmOn()?`<button type="button" class="brmini" data-act="brm_open" aria-label="دماغ معرفتك">${brmSvg()}</button>`:'';
{const _v=vHome;vHome=function(){const h=_v.apply(this,arguments),b=brmBtn();return b?h.replace('<div class="hmh">','<div class="hmh hmb">'+b):h}}
function sheetBrm(){const h=vCons();if(!h)return;openSheet(`<div class="hd"><h2>دماغ معرفتك</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="brmx">${h.replace(/data-act="domain"/g,'data-act="brm_dom"')}</div>`)}
Object.assign(A,{brm_open:()=>sheetBrm(),brm_dom:d=>{closeSheet();A.domain(d)}});
