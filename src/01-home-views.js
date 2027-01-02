/* ---------- views ---------- */
function itemCard(i,term){
 const sel=S.sel.has(i.id);
 if(isBio(i))return bioCard(i,term,sel);
 return `<div class="swp" data-id="${i.id}">${S.selMode?'':`<div class="swa"><button type="button" data-act="mv_item" data-id="${i.id}"${isVault(i)?' hidden':''}><b>📂</b><small>نقل</small></button><button type="button" data-act="it_favs" data-id="${i.id}"><b>${i.fav?'★':'☆'}</b><small>${i.fav?'إزالة':'مفضلة'}</small></button><button type="button" class="d" data-act="it_del" data-id="${i.id}"><b>🗑</b><small>حذف</small></button></div>`}<div class="card it ${sel?'sel':''}" data-act="open" data-id="${i.id}" style="--lc:${dcol(i.field)}">
 ${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}
 ${mStrip(i.media)}${i.title?`<div class="ttl"><span class="emo">${icoH(i.icon)}</span><span>${hl(i.title,term)}</span></div>`:''}<div class="tx">${hl(mdPlain(bodyNoTitle(i).replace(YTRE,'')).trim()||(i.title?'':'فيديو يوتيوب'),term)}</div>
 <div class="m">${shLvl()&&i.notebook===S.nbF&&i.field===S.fieldF?'':`<span class="bd"><i style="background:${dcol(i.field)}"></i>${i.notebook?shelfE(i.notebook):libE(i.field)} ${esc(i.notebook||i.field)}</span>`}
 ${natBd(i)}${fuChip(i)}${(i.sources||[]).length?srcChip(i):`<span class="bd srcq" data-act="srcs" data-id="${i.id}" title="أضف مصدراً" aria-label="لا مصدر، أضف مصدراً">📚؟</span>`}
 ${i.topic?`<span class="bd">${esc(i.topic)}</span>`:''}${subjOf(i).slice(0,2).map(t=>`<span class="bd sbj" data-act="subj_go" data-t="${esc(t)}">#${esc(t)}</span>`).join('')}${i.form?`<span class="bd frm">${(FORMS[i.form]||['🧩'])[0]} ${esc(i.form)}</span>`:''}
 ${i.links&&i.links.length?`<span class="bd">${ic('link').replace('class="i"','class="i" style="width:13px;height:13px"')} ${i.links.length}</span>`:''}
 ${i.fav?'<span style="color:var(--accent)">★</span>':''}${pendHas(i)?`<span class="bd pnb">⏳ بانتظار اعتمادك</span>`:''}${i.lab&&i.lab.no?`<span class="bd">🧪 #${i.lab.no} ${(LAB_ST[i.lab.st]||LAB_ST.new)[1]}</span>`:''}${S.selMode?'':`<span class="qna ita"><button class="qib more" data-act="it_more" data-id="${i.id}" aria-label="خيارات البطاقة" title="خيارات">⋯</button></span>`}</div>${pendBar(i)}</div></div>`}

const BR_OUT='M70 160C40 140 40 90 75 70C95 40 140 28 180 32C225 28 275 42 300 75C322 100 325 140 305 162C296 172 281 176 268 172C240 182 200 186 165 182C130 190 95 185 70 160Z';
/* مواضع المكتبات في الدماغ: لكل مكتبة موضع مستقل [x,y,نصف القطر]، والروحانية في القلب */
const BR_SP=[187,108,17],BR_R={'الفلسفة والفكر':[150,83,18],'التنمية البشرية':[70,120,15],'الشريعة الإسلامية':[191,66,17],'القانون':[295,96,15],'علم النفس':[112,104,17],'الأسرة':[144,168,12],'اللغة والبلاغة':[185,174,14],'الآداب والرقائق والحكمة':[225,43,13],
 'التاريخ والسير والأعلام':[106,148,14],'علم الاجتماع':[258,119,17],'الاقتصاد وإدارة الأعمال':[293,142,14],'مكتبتي الخاصة':[270,180,15],'صندوق الأفكار':[226,176,13],'البحث العلمي ومناهجه':[119,52,14],'مداد التأليف':[161,39,12],'أكاديمية التعلّم الذاتي':[82,75,14],
 'المعارف العامة':[229,88,17],'قائمة الكتب':[149,127,17],'المكتبة الشخصية':[218,135,17],'صناعة العطور':[266,62,15]};
/* «نصفا الدماغ» من أعلى (طلب يحيى 29 ديسمبر 2026): المكتبات موزعة بين النصفين توزيعاً موضوعياً لا تشريحياً، والروحانية في الجسر الذي يصلهما */
const BT_SP=[160,158,12],BT_R={'مداد التأليف':[209,41,16],'البحث العلمي ومناهجه':[111,41,16],'الفلسفة والفكر':[251,76,15],'اللغة والبلاغة':[69,76,15],'صندوق الأفكار':[191,93,17],'القانون':[129,93,17],'الشريعة الإسلامية':[236,126,17],'علم الاجتماع':[84,126,17],'علم النفس':[188,148,13],'التاريخ والسير والأعلام':[132,148,13],'الآداب والرقائق والحكمة':[273,165,14],'المعارف العامة':[47,165,14],'الأسرة':[224,186,17],'أكاديمية التعلّم الذاتي':[96,186,17],'مكتبتي الخاصة':[189,225,15],'التنمية البشرية':[131,225,15],'المكتبة الشخصية':[266,220,15],'قائمة الكتب':[54,220,15],'صناعة العطور':[230,263,17],'الاقتصاد وإدارة الأعمال':[90,263,17]},
 BT_POLY=[[174,20],[195,13],[208,20],[220,25],[232,27],[243,33],[250,44],[257,56],[266,65],[273,77],[276,92],[277,109],[281,125],[285,144],[291,168],[287,187],[286,204],[286,221],[279,234],[270,245],[264,257],[258,270],[248,278],[235,282],[223,288],[211,296],[196,299],[174,293],[173,280],[170,266],[172,252],[173,238],[170,224],[172,210],[173,196],[171,182],[172,168],[173,154],[171,140],[172,126],[173,112],[171,98],[172,84],[173,70],[171,56],[172,42]];
const brGeo=st=>st==='top'?{R:BT_R,SP:BT_SP,P:[BT_POLY,BT_POLY.map(([x,y])=>[320-x,y])]}:{R:BR_R,SP:BR_SP,P:[BP_POLY]};
// مكتبة جديدة لا موضع لها: أوسع فراغ متبقٍّ
function brPos(n,g){g=g||brGeo();if(g.R[n])return g.R[n];const inn=(x,y)=>g.P.some(P=>[[0,0],[-9,0],[9,0],[0,-9],[0,9]].every(([a,b])=>inPoly(x+a,y+b,P)));let b=[238,218,7],m=0;const L=Object.values(g.R).concat([g.SP]);for(let x=24;x<316;x+=6)for(let y=24;y<294;y+=6){if(!inn(x,y))continue;const d=Math.min(...L.map(q=>Math.hypot(q[0]-x,q[1]-y)));if(d>m){m=d;b=[x,y,9]}}return g.R[n]=b}
/* الروحانية في الدماغ: خلية لكل صلاة ولكل قربة مفعّلة اليوم، تمتلئ نوراً إذا أُدّيت */
function brSpirit(){try{const L=grLogR(grD()),o=PR_NAMES.filter(x=>x[0]!=='sunrise').map(x=>!!(L.pr||{})[x[0]]);grSpOn(Date.now()).filter(x=>x.id!=='fard').slice(0,11).forEach(x=>o.push(grSpDone(x,L)));return o}catch(e){return []}}
let BR_CTX=null;function brIn(x,y,sc){if(!BR_CTX){BR_CTX=document.createElement('canvas').getContext('2d');BR_CTX.P=new Path2D(BR_OUT)}const c=BR_CTX;c.setTransform(1,0,0,1,0,0);if(sc){c.translate(188,110);c.scale(sc,sc);c.translate(-188,-110)}return c.isPointInPath(c.P,x,y)}
function brRnd(seed){let sd=seed;return()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648}}
// صورة جانبية تشريحية للدماغ: الفص الجبهي يساراً، الفص الصدغي أسفل، المخيخ وجذع الدماغ خلفاً
const BP_POLY=[[62,150],[52,126],[50,102],[57,80],[72,60],[94,43],[122,31],[154,24],[190,21],[222,25],[252,33],[278,47],[298,65],[312,87],[318,111],[316,135],[307,153],[312,170],[307,188],[292,199],[272,201],[257,194],[250,201],[247,222],[241,244],[232,246],[229,224],[226,203],[214,192],[190,194],[164,190],[140,183],[120,180],[105,174],[97,163],[88,157],[74,157]];
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function delaunay(P){const n=P.length,pts=P.concat([[-1e4,-1e4],[1e4,-1e4],[0,1e4]]);
 const cc=(a,b,c)=>{const [ax,ay]=pts[a],[bx,by]=pts[b],[cx,cy]=pts[c],d=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by));const A=ax*ax+ay*ay,B=bx*bx+by*by,C=cx*cx+cy*cy;const ux=(A*(by-cy)+B*(cy-ay)+C*(ay-by))/d,uy=(A*(cx-bx)+B*(ax-cx)+C*(bx-ax))/d;return [a,b,c,ux,uy,(ax-ux)**2+(ay-uy)**2]};
 let T=[cc(n,n+1,n+2)];
 for(let i=0;i<n;i++){const [px,py]=pts[i],bad=[],keep=[];T.forEach(t=>((px-t[3])**2+(py-t[4])**2<t[5]?bad:keep).push(t));
  const ec={};bad.forEach(t=>[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(([u,v])=>{const k=u<v?u+','+v:v+','+u;ec[k]=(ec[k]||0)+1}));
  T=keep;Object.entries(ec).forEach(([k,c])=>{if(c===1){const [u,v]=k.split(',').map(Number);T.push(cc(u,v,i))}})}
 return T.filter(t=>t[0]<n&&t[1]<n&&t[2]<n).map(t=>[t[0],t[1],t[2]])}
/* الإشارات العصبية (طلب يحيى 29 ديسمبر 2026): الدماغ ثابت بلا دوران، ونبضات ضوء تسري على خيوط الشبكة من خلية إلى خلية،
   وقد تتفرع إلى مسارين، ثم تضيء الخلية التي تصلها وخيوطها. V العقد [x,y]، وL وصلاتها [a,b]، وH عقد الفوائد (تبدأ منها أكثر الإشارات) */
function brSig(V,L,H,hash,n,X){const G={};L.forEach(([a,b])=>{(G[a]=G[a]||[]).push(b);(G[b]=G[b]||[]).push(a)});
 const K=Object.keys(G).map(Number);if(K.length<4)return '';const hs=(H||[]).filter(x=>G[x]),P=x=>V[x][0].toFixed(1)+' '+V[x][1].toFixed(1);let o='';
 const walk=(W,dir,m,sd)=>{W=W.slice();let c=W[W.length-1];while(W.length<m){const nx=G[c].filter(x=>!W.includes(x));if(!nx.length)break;
  const sc=x=>Math.cos(Math.atan2(V[x][1]-V[c][1],V[x][0]-V[c][0])-dir)+hash(sd+x)*.7;c=nx.sort((x,y)=>sc(y)-sc(x))[0];W.push(c)}return W};
 const len=W=>W.reduce((a,x,k)=>k?a+Math.hypot(V[x][0]-V[W[k-1]][0],V[x][1]-V[W[k-1]][1]):0,0);
 const put=(W,l1,ss,all)=>all.forEach(w=>{const d='M'+w.map(P).join('L'),pl=(100*len(w)/l1).toFixed(1),e=w[w.length-1];
   o+=`<g ${ss}><path class="sg sgw" pathLength="${pl}" d="${d}"/><path class="sg" pathLength="${pl}" d="${d}"/>${pl>=88?`<path class="sgb" d="${G[e].map(x=>'M'+P(e)+'L'+P(x)).join('')}"/><circle class="sgc" cx="${V[e][0].toFixed(1)}" cy="${V[e][1].toFixed(1)}" r="8"/>`:''}</g>`});
 for(let q=0;q<n;q++){const c=hs.length&&q%3?hs[Math.floor(hash('sh'+q)*hs.length)]:K[Math.floor(hash('sk'+q)*K.length)],dir=hash('sd'+q)*6.283,m=6+Math.floor(hash('sm'+q)*6);
  const W=walk([c],dir,m,'st'+q);if(W.length<4)continue;const l1=len(W),T=Math.max(4.4,l1/14),ss=`style="--t:${T.toFixed(2)}s;--w:-${(hash('sl'+q)*T).toFixed(2)}s"`,all=[W];
  /* فرع يشارك أول المسار ثم ينفصل: السرعة نفسها، فتبدو النبضة كأنها انقسمت */
  if(q%2===0){const B=walk(W.slice(0,Math.ceil(W.length/2)),dir+(hash('sb'+q)<.5?1.25:-1.25),W.length,'sc'+q);if(B.length>3&&len(B)<=l1*1.02)all.push(B)}
  put(W,l1,ss,all)}
 /* إشارات تعبر من نصف إلى نصف: تبدأ في عمق أحدهما وتمر بالجسر وتنتهي في عمق الآخر */
 (X||[]).forEach(([a,b],q)=>{if(q%2)[a,b]=[b,a];const da=V[a][0]>V[b][0]?0:Math.PI,z=(hash('xd'+q)-.5)*1.6,A=walk([b,a],da+z,7,'xa'+q),B=walk([a,b],Math.PI-da+z,7,'xb'+q),W=A.slice(1).reverse().concat(B.slice(1).filter(k=>!A.includes(k)));const l1=len(W),T=Math.max(5,l1/14);put(W,l1,`style="--t:${T.toFixed(2)}s;--w:-${(hash('xl'+q)*T).toFixed(2)}s"`,[W])});
 return o}
/* أسماء المكتبات على الدماغ (طلب يحيى 29 ديسمبر 2026): ثلاث مجموعات تتناوب، ولا يتقاطع اسمان في المجموعة الواحدة.
   يسري التبديل من اليمين إلى اليسار، فلا تظهر الأسماء كلها معاً ولا تختفي كلها معاً */
const BR_SH={'الآداب والرقائق والحكمة':'الآداب والرقائق','البحث العلمي ومناهجه':'البحث العلمي','الاقتصاد وإدارة الأعمال':'الاقتصاد','التاريخ والسير والأعلام':'التاريخ والسير','أكاديمية التعلّم الذاتي':'التعلّم الذاتي'},BR_LT=18;
function brLabs(N,vb){const [vx,vy,vw,vh]=vb.split(' ').map(Number),W=330,k=W/vw,G=[[],[],[]];
 const L=N.map(([n,x,y,c])=>{const t=BR_SH[n]||(n.length>18?n.split(' ').slice(0,2).join(' '):n),w=[...t.replace(/[\u064B-\u0652]/g,'')].length*6.4+18;return {t,c,w,x:Math.max(w/2+2,Math.min(W-w/2-2,(x-vx)*k)),y:(y-vy)*k}});
 const hit=(a,b)=>Math.max(0,(a.w+b.w)/2+5-Math.abs(a.x-b.x))*Math.max(0,25-Math.abs(a.y-b.y));
 L.slice().sort((a,b)=>b.w-a.w).forEach(l=>{const g=[0,1,2].map(q=>[G[q].reduce((s,o)=>s+hit(l,o),0),G[q].length,q]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])[0][2];G[g].push(l);l.g=g});
 /* ما بقي متقاطعاً يُزاح قليلاً إلى أعلى أو أسفل */
 for(let q=0;q<30;q++)G.forEach(A=>A.forEach((a,i)=>A.forEach((b,j)=>{if(j<=i||!hit(a,b))return;const d=(25.5-Math.abs(a.y-b.y))/2,u=a.y<=b.y?-1:1;a.y=Math.max(13,Math.min(vh*k-13,a.y+u*d));b.y=Math.max(13,Math.min(vh*k-13,b.y-u*d))})));
 return `<div class="brls" aria-hidden="true">${L.map(l=>`<span class="brl g${l.g}" style="left:${(l.x/W*100).toFixed(1)}%;top:${(l.y/(vh*k)*100).toFixed(1)}%;--c:${l.c};--w:-${(BR_LT+3.4-l.g*BR_LT/3-(1-l.x/W)*2.5).toFixed(2)}s">${esc(l.t)}</span>`).join('')}</div>`}
const brLgO=()=>{try{return localStorage.getItem('brLg')==='1'}catch(e){return false}};
const BR_ST=[['poly','الدماغ المضلّع'],['plexus','الشبكة الكونية'],['top','نصفا الدماغ']];
const brSt=()=>{const s=localStorage.getItem('brain');return BR_ST.some(x=>x[0]===s)?s:'poly'};
function vCons(){
 if(document.documentElement.dataset.skin!=='cosmos'||!S.items.length)return '';
 const st=brSt(),GEO=brGeo(st),BR_SP=GEO.SP;
 const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295};
 const f1=v=>v.toFixed(1);
 const big=i=>i.fav||i.idea||(i.links||[]).length>=2,NW=Date.now()-3*DAY,isN=i=>i.created>NW;
 /* حصة لكل مكتبة تكبر بحجمها، فتظهر المكتبات كلها لا أكبرها وحدها؛ والجديد أولاً ثم الأهم */
 const by={};S.items.forEach(i=>(by[i.field]=by[i.field]||[]).push(i));
 const pool=Object.values(by).flatMap(L=>L.sort((x,y)=>(isN(y)-isN(x))||(big(y)-big(x))||(y.created-x.created)).slice(0,Math.round(4+Math.min(9,Math.sqrt(L.length)*.42))));
 const pos={},cnt={};
 pool.forEach(i=>{const [x0,y0,rm]=brPos(i.field,GEO);const k=cnt[i.field]=(cnt[i.field]||0)+1;
  const r=k===1?0:Math.min(rm,5.4*Math.sqrt(k-1))*(.88+hash(i.id)*.24),a=k*2.39996+hash(i.field)*6.28;pos[i.id]=[x0+Math.cos(a)*r,y0+Math.sin(a)*r*.88]});
 let syn='',done=new Set();pool.forEach(i=>(i.links||[]).forEach(l=>{const k=[i.id,l].sort().join();if(pos[l]&&!done.has(k)){done.add(k);
  syn+=`<line class="syn" x1="${f1(pos[i.id][0])}" y1="${f1(pos[i.id][1])}" x2="${f1(pos[l][0])}" y2="${f1(pos[l][1])}"/>`}}));
 const used=SHELVES.filter(d=>S.items.some(i=>i.field===d.n));
 const grads=SHELVES.map((d,k)=>`<radialGradient id="rg${k}"><stop offset="0" stop-color="${d.c}" stop-opacity=".42"/><stop offset="1" stop-color="${d.c}" stop-opacity="0"/></radialGradient>`).join('');
 const glow=used.map(d=>{const [x,y,rm]=brPos(d.n,GEO);return `<circle cx="${x}" cy="${y}" r="${rm+9}" fill="url(#rg${SHELVES.indexOf(d)})"/>`}).join('');
 const stars=pool.map(i=>{const [x,y]=pos[i.id],b=big(i),c=dcol(i.field),r=b?2.6:1.6;
  return `<g class="p${b?' big':''}" data-act="open" data-id="${i.id}"><circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="transparent"/>${b?`<circle class="halo" cx="${f1(x)}" cy="${f1(y)}" r="${r*2.6}" fill="${c}"/>`:''}<circle class="st" cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"${b?' stroke="#fff" stroke-width=".9"':''}/></g>`}).join('');
 /* الروحانية: خلايا بيضاء في وسط الدماغ */
 const SP=brSpirit(),spn=SP.filter(Boolean).length,spv=SP.map((v,k)=>{const r=k?Math.min(BR_SP[2],5.4*Math.sqrt(k)):0,a=k*2.39996;return [BR_SP[0]+Math.cos(a)*r,BR_SP[1]+Math.sin(a)*r*.88,v]});
 const spc=SP.length?`<g class="spz" data-act="br_sp"><circle cx="${BR_SP[0]}" cy="${BR_SP[1]}" r="${BR_SP[2]+4}" fill="transparent"/>${spv.map(q=>`<circle class="spd${q[2]?' on':''}" cx="${f1(q[0])}" cy="${f1(q[1])}" r="${q[2]?2.3:1.7}"/>`).join('')}</g>`:'';
 /* الوميض الهادئ: خلايا ما أُضيف خلال ثلاثة أيام، وهالة لأكثر ثلاث مكتبات عملاً هذا الأسبوع، وهالة للروحانية بقدر ما أُنجز اليوم */
 const wk=used.map(d=>[d,by[d.n].filter(i=>i.created>Date.now()-7*DAY).length]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).slice(0,3);
 const br=(k,t)=>`style="--t:${t}s;--w:-${(hash('br'+k)*t).toFixed(2)}s"`;
 const pulse=wk.map(([d])=>{const [x,y,rm]=brPos(d.n,GEO);return `<circle class="bz" ${br(d.n,7)} cx="${x}" cy="${y}" r="${rm+11}" fill="url(#rz${SHELVES.indexOf(d)})"/>`}).join('')
  +(spn?`<circle class="bz" ${br('sp',8)} cx="${BR_SP[0]}" cy="${BR_SP[1]}" r="${f1(BR_SP[2]+4+10*spn/SP.length)}" fill="url(#rzs)"/>`:'')
  +Object.values(by).flatMap(L=>L.filter(i=>isN(i)&&pos[i.id]).slice(0,3)).slice(0,24).map(i=>`<circle class="bn" ${br(i.id,5)} cx="${f1(pos[i.id][0])}" cy="${f1(pos[i.id][1])}" r="6.5" fill="url(#rz${Math.max(0,SHELVES.findIndex(d=>d.n===i.field))})"/>`).join('');
 const gz=(id,c)=>`<radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".28" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
 const gzz=used.map(d=>gz('rz'+SHELVES.indexOf(d),d.c)).join('')+gz('rzs','#FFF7DC');
 let art='',sig='',vb='';const ED=k=>[...k].map(e=>e.split('-').map(Number));
 if(st==='poly'){
  vb='30 8 300 250';const P=BP_POLY;
  const far=(V,x,y,d)=>V.every(v=>(v[0]-x)**2+(v[1]-y)**2>d);
  const tri=(V,mx)=>{const E=new Set();delaunay(V).forEach(t=>{const cx=(V[t[0]][0]+V[t[1]][0]+V[t[2]][0])/3,cy=(V[t[0]][1]+V[t[1]][1]+V[t[2]][1])/3;
   if(!inPoly(cx,cy,P)||![[0,1],[1,2],[2,0]].every(([a,b])=>Math.hypot(V[t[a]][0]-V[t[b]][0],V[t[a]][1]-V[t[b]][1])<mx))return;[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(([a,b])=>E.add(a<b?a+'-'+b:b+'-'+a))});return E};
  const seg=(V,E)=>ED(E).map(([a,b])=>`M${f1(V[a][0])} ${f1(V[a][1])}L${f1(V[b][0])} ${f1(V[b][1])}`).join('');
  // الطبقة الخلفية: شبكة أخفت خلف الأولى تعطي عمقاً
  const r2=brRnd(5417),Bk=[];for(let gx=58;gx<316;gx+=21)for(let gy=30;gy<236;gy+=18){const x=gx+(r2()-.5)*15,y=gy+(r2()-.5)*13;if(inPoly(x,y,P))Bk.push([x,y])}
  const rnd=brRnd(271828),V=[];
  // عقد الحافة: تقسيم أضلاع المضلّع
  for(let i=0;i<P.length;i++){const [x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length],L=Math.hypot(x1-x0,y1-y0),m=Math.max(1,Math.round(L/13));for(let k=0;k<m;k++)V.push([x0+(x1-x0)*k/m,y0+(y1-y0)*k/m])}
  const ne=V.length;
  // عقد على الشقّ الجانبي وحدّ المخيخ لتظهر الفصوص، والمخيخ أكثف
  [[104,156],[122,150],[142,145],[162,141],[182,137],[202,133],[222,129],[240,126],[258,186],[270,178],[284,170],[298,163]].forEach(q=>V.push(q));
  for(let gx=258;gx<308;gx+=9)for(let gy=172;gy<200;gy+=8){const x=gx+(rnd()-.5)*4,y=gy+(rnd()-.5)*4;if(inPoly(x,y,P)&&far(V,x,y,34))V.push([x,y])}
  for(let gx=56;gx<320;gx+=15)for(let gy=26;gy<246;gy+=13){const x=gx+(rnd()-.5)*9,y=gy+(rnd()-.5)*8;if(inPoly(x,y,P)&&far(V,x,y,60))V.push([x,y])}
  const nb=V.length;pool.forEach(i=>{const [x,y]=pos[i.id];if(inPoly(x,y,P))V.push([x,y])});
  const E=tri(V,34),d=seg(V,E);
  sig=brSig(V,ED(E),V.map((v,k)=>k>=nb?k:-1).filter(k=>k>=0),hash,20);
  const nd=(L,f)=>L.map((v,k)=>`<circle cx="${f1(v[0])}" cy="${f1(v[1])}" r="${f(k)}"/>`).join('');
  const nr=k=>k<ne?'1.75':k%5===0?'2.1':'1.45';
  art=`<g class="pback"><path d="${seg(Bk,tri(Bk,40))}"/>${nd(Bk,()=>'1')}</g><path class="pglow" filter="url(#bglow)" d="${d}"/><path class="pmesh" d="${d}"/><g class="pnh" filter="url(#bglow)">${nd(V.slice(0,nb),k=>k<ne||k%5===0?'3':'2.2')}</g><g class="pnodes">${nd(V.slice(0,nb),nr)}</g>${glow}`;
 }else if(st==='top'){
  vb='22 4 276 304';const V=[],EE=new Set(),bk=[],EB=new Set(),edge=new Set(),rnd=brRnd(161803);let nbs=[];
  /* الأخاديد كما تُرى من أعلى: المركزي، والذي أمامه، والذي خلفه، والجبهي العلوي، وبين الجداري */
  const SU=[[[178,150],[196,146],[212,136],[230,130],[248,118],[266,112]],[[190,118],[206,112],[222,104],[240,96],[256,90]],[[180,184],[198,178],[214,170],[232,164],[250,152],[272,146]],[[200,40],[204,58],[202,76],[200,94]],[[206,196],[212,212],[218,228],[214,246]],[[262,170],[268,186],[262,204],[252,220]]];
  let ss='';GEO.P.forEach((P,side)=>{const mx=x=>side?320-x:x,o=V.length,U=[],far=(x,y,d)=>U.every(v=>(v[0]-x)**2+(v[1]-y)**2>d);
   for(let i=0;i<P.length;i++){const [x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length],m=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/14));for(let k=0;k<m;k++)U.push([x0+(x1-x0)*k/m,y0+(y1-y0)*k/m])}
   const ne=U.length;SU.forEach(L=>{const Q=L.map(([x,y])=>[mx(x+4),y]);ss+='M'+Q.map(q=>f1(q[0])+' '+f1(q[1])).join('L');Q.forEach(q=>U.push(q))});
   for(let gx=14;gx<310;gx+=15)for(let gy=12;gy<302;gy+=14){const x=gx+(rnd()-.5)*8,y=gy+(rnd()-.5)*8;if(inPoly(x,y,P)&&far(x,y,72))U.push([x,y])}
   U.forEach((v,k)=>{if(k<ne)edge.add(o+k);nbs.push(o+k)});pool.forEach(i=>{const [x,y]=pos[i.id];if(inPoly(x,y,P))U.push([x,y])});
   delaunay(U).forEach(t=>{const cx=(U[t[0]][0]+U[t[1]][0]+U[t[2]][0])/3,cy=(U[t[0]][1]+U[t[1]][1]+U[t[2]][1])/3;if(!inPoly(cx,cy,P)||![[0,1],[1,2],[2,0]].every(([a,b])=>Math.hypot(U[t[a]][0]-U[t[b]][0],U[t[a]][1]-U[t[b]][1])<36))return;[[t[0],t[1]],[t[1],t[2]],[t[2],t[0]]].forEach(([a,b])=>EE.add(o+Math.min(a,b)+'-'+(o+Math.max(a,b))))});
   U.forEach(v=>V.push(v))});
  /* الجسر العصبي (الجسم الثفني): ألياف تصل حافتي النصفين في الوسط */
  const md=s=>[...edge].filter(k=>(s?V[k][0]<160&&V[k][0]>140:V[k][0]>160&&V[k][0]<180)&&V[k][1]>74&&V[k][1]<246).sort((a,b)=>V[a][1]-V[b][1]),mr=md(0),ml=md(1),X=[];
  let br2='';mr.forEach((a,q)=>{const b=ml[q];if(b===undefined)return;X.push([a,b]);const y=V[a][1],c=(y-158)*.18;br2+=`M${f1(V[a][0])} ${f1(y)}Q160 ${f1(y-c)} ${f1(V[b][0])} ${f1(V[b][1])}`;const e=ml[q+1];if(e!==undefined)br2+=`M${f1(V[a][0])} ${f1(y)}L${f1(V[e][0])} ${f1(V[e][1])}`});
  const E=ED(EE),d=E.map(([a,b])=>`M${f1(V[a][0])} ${f1(V[a][1])}L${f1(V[b][0])} ${f1(V[b][1])}`).join(''),ol=GEO.P.map(P=>'M'+P.map(q=>q.join(' ')).join('L')+'Z').join('');
  sig=brSig(V,E.concat(X),[],hash,14,X.filter((x,q)=>q%2===0));
  const nd=(f,r)=>nbs.filter(f).map(k=>`<circle cx="${f1(V[k][0])}" cy="${f1(V[k][1])}" r="${r(k)}"/>`).join('');
  art=`<path class="pglow" filter="url(#bglow)" d="${ol}${br2}"/><path class="phf" d="${ol}"/><path class="psu" d="${ss}"/><path class="pmesh" d="${d}"/><path class="pol" d="${ol}"/><path class="pbr" d="${br2}"/><g class="pnodes">${nd(k=>1,k=>edge.has(k)?'1.7':'1.35')}</g>${glow}`;
 }else{
  vb='-24 -14 408 288';const rnd=brRnd(31337),N=[];let tries=0;
  while(N.length<430&&tries<9000){tries++;const x=-22+rnd()*404,y=-12+rnd()*284;N.push({x,y,r:rnd()<.1?1.7+rnd()*1.3:.5+rnd()*.75})}
  pool.forEach(i=>N.push({x:pos[i.id][0],y:pos[i.id][1],r:0,ben:1}));
  const E=new Set();let lines='';const dmax=50;
  N.forEach((a,ia)=>{N.map((b,ib)=>[ib,Math.hypot(a.x-b.x,a.y-b.y)]).filter(x=>x[0]!==ia).sort((p,q)=>p[1]-q[1]).slice(0,a.r>1.6||a.ben?8:6).forEach(([ib,d])=>{if(d>dmax)return;const k=ia<ib?ia+'-'+ib:ib+'-'+ia;if(E.has(k))return;E.add(k);const b=N[ib];
   const op=(.1+.6*(1-d/dmax)).toFixed(2);lines+=`<line class="px" x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}" style="opacity:${a.ben||b.ben?Math.min(.9,+op+.2):op}"/>`})});
  sig=brSig(N.map(n=>[n.x,n.y]),ED(E),N.map((n,k)=>n.ben?k:-1).filter(k=>k>=0),hash,20);
  const deco=N.filter(n=>!n.ben);
  const halo=deco.filter(n=>n.r>1.6).map(n=>`<circle cx="${f1(n.x)}" cy="${f1(n.y)}" r="${(n.r*2.8).toFixed(1)}"/>`).join('');
  const dots=deco.map(n=>`<circle cx="${f1(n.x)}" cy="${f1(n.y)}" r="${n.r.toFixed(2)}"/>`).join('');
  let dust='';for(let k=0;k<220;k++)dust+=`<circle cx="${f1(-24+rnd()*408)}" cy="${f1(-14+rnd()*288)}" r="${(.25+rnd()*.35).toFixed(2)}"/>`;
  art=`<g class="dust">${dust}</g><g class="pxl">${lines}</g><g class="halo2" filter="url(#bglow)">${halo}</g><g class="pxd">${dots}</g>`;
 }
 const legend=used.map(d=>`<span class="lg" data-act="domain" data-f="${esc(d.n)}"><i style="background:${d.c};box-shadow:0 0 8px ${d.c}"></i>${esc(d.n)} <b>${S.items.filter(i=>i.field===d.n).length}</b></span>`).join('');
 /* الإشارات في رسم مستقل فوق الرسم الثابت، فلا يُعاد رسم الشبكة مع كل حركة */
 return `<div class="sec"><span>دماغ معرفتك</span><span style="font-size:12px;color:var(--muted)">${S.items.length} نجمة · ${done.size} وصلة</span></div>
 <div class="card brain ${st==='top'?'b-poly b-top':'b-'+st}"><div class="brw"><svg viewBox="${vb}" role="img" aria-label="خريطة الفوائد على شكل دماغ"><defs>${grads}<filter id="bglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter><linearGradient id="brg" gradientUnits="userSpaceOnUse" x1="110" y1="20" x2="240" y2="240"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#D5DEEC"/><stop offset="1" stop-color="#A9B8D0"/></linearGradient></defs>
 ${art}${syn}${stars}${spc}</svg><svg class="sig" viewBox="${vb}" aria-hidden="true"><defs><radialGradient id="sgf"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#C5F4FF" stop-opacity=".75"/><stop offset="1" stop-color="#38BDF8" stop-opacity="0"/></radialGradient>${gzz}</defs>${pulse}${sig}</svg>${brLabs(used.map(d=>[d.n,...brPos(d.n,GEO).slice(0,2),d.c]).concat(SP.length?[['الروحانية',BR_SP[0],BR_SP[1],'#FFF7DC']]:[]),vb)}</div>
 <div class="lgb${brLgO()?' on':''}"><button type="button" class="lgt" data-act="br_lg" aria-expanded="${brLgO()}"><span>المكتبات <b>${used.length}</b></span>${ic('chev')}</button><div class="lgin"><div class="legend">${SP.length?`<span class="lg" data-act="br_sp"><i style="background:#fff;box-shadow:0 0 8px #FFF7DC"></i>الروحانية <b>${spn}/${SP.length}</b></span>`:''}${legend}</div>${pulse?`<div class="brk">✨ يومض بهدوء: الجديد في آخر 3 أيام، والأكثر عملاً هذا الأسبوع${spn?'، وما أدّيته اليوم من القُربات':''}</div>`:''}</div></div></div>`}

/* ---------- بطاقة اليوم: التاريخ والمواعيد ---------- */
const nf=(o,l='ar-AE-u-nu-latn')=>new Intl.DateTimeFormat(l,o);
function fawaidN(n){return n===1?'فائدة واحدة':n===2?'فائدتان':n>=3&&n<=10?n+' فوائد':n+' فائدة'}
function dayKey(ms){return nf({year:'numeric',month:'2-digit',day:'2-digit'},'en-CA').format(new Date(ms))}
const clkT=()=>{const d=new Date();return String(d.getHours()%12||12).padStart(2,'0')+'<i class="cln">:</i>'+String(d.getMinutes()).padStart(2,'0')};
const clkS=()=>{const h=new Date().getHours();return h<5?'ليلاً':h<12?'صباحاً':h<15?'ظهراً':h<18?'عصراً':'مساءً'};
/* الثواني إطار حول مربع الساعة (اقتراح يحيى، 1 يناير 2027): يبدأ من منتصف الأعلى ويكتمل مع نهاية الدقيقة. المسار يُبنى من مقاس المربع واستدارته، فيناسب كل تصميم */
function clkRing(){const e=document.getElementById('clkb'),b=e&&e.parentElement;if(!b)return;const w=b.offsetWidth,h=b.offsetHeight;if(!w||!h)return;const s=new Date().getSeconds(),k=w+'x'+h+(document.documentElement.dataset.skin||'');
 if(e.dataset.k!==k){e.dataset.k=k;const o=1.5,r=Math.max(0,Math.min(parseFloat(getComputedStyle(b).borderTopLeftRadius)||0,h/2)-o),R=w-o,B=h-o,q=(x,y)=>r?`A${r} ${r} 0 0 1 ${x} ${y}`:'',d=`M${w/2} ${o}H${R-r}${q(R,o+r)}V${B-r}${q(R-r,B)}H${o+r}${q(o,B-r)}V${o+r}${q(o+r,o)}Z`;e.setAttribute('viewBox',`0 0 ${w} ${h}`);e.innerHTML=`<defs><linearGradient id="clkg" x1="1" y1="0" x2="0" y2="1"><stop offset="0" class="cg1"/><stop offset="1" class="cg2"/></linearGradient></defs><path class="cs0" d="${d}" pathLength="60"/><path class="cs1" d="${d}" pathLength="60"/>`}
 const p=e.lastElementChild;p.classList.toggle('z',!s);p.style.strokeDashoffset=60-(s||.01)}
setInterval(()=>{const a=document.getElementById('clk');if(!a)return;const t=clkT();if(a.dataset.t!==t){a.innerHTML=t;a.dataset.t=t}const b=document.getElementById('clks');if(b){const x=clkS();if(b.textContent!==x)b.textContent=x}clkRing()},1000);
/* ---------- مكان التوقيت ---------- */
const TZ_AR={"Asia/Dubai":["🇦🇪","الإمارات"],"Asia/Muscat":["🇴🇲","عُمان"],"Asia/Riyadh":["🇸🇦","السعودية"],"Asia/Qatar":["🇶🇦","قطر"],"Asia/Bahrain":["🇧🇭","البحرين"],"Asia/Kuwait":["🇰🇼","الكويت"],"Asia/Baghdad":["🇮🇶","العراق"],"Asia/Amman":["🇯🇴","الأردن"],"Asia/Damascus":["🇸🇾","سوريا"],"Asia/Beirut":["🇱🇧","لبنان"],"Asia/Gaza":["🇵🇸","فلسطين"],"Asia/Hebron":["🇵🇸","فلسطين"],"Asia/Aden":["🇾🇪","اليمن"],"Africa/Cairo":["🇪🇬","مصر"],"Africa/Khartoum":["🇸🇩","السودان"],"Africa/Tripoli":["🇱🇾","ليبيا"],"Africa/Tunis":["🇹🇳","تونس"],"Africa/Algiers":["🇩🇿","الجزائر"],"Africa/Casablanca":["🇲🇦","المغرب"],"Africa/Nouakchott":["🇲🇷","موريتانيا"],"Africa/Mogadishu":["🇸🇴","الصومال"],"Africa/Djibouti":["🇩🇯","جيبوتي"],"Europe/Istanbul":["🇹🇷","تركيا"],"Asia/Tehran":["🇮🇷","إيران"],"Asia/Karachi":["🇵🇰","باكستان"],"Asia/Kolkata":["🇮🇳","الهند"],"Asia/Calcutta":["🇮🇳","الهند"],"Asia/Dhaka":["🇧🇩","بنغلاديش"],"Asia/Kabul":["🇦🇫","أفغانستان"],"Asia/Tashkent":["🇺🇿","أوزبكستان"],"Asia/Almaty":["🇰🇿","كازاخستان"],"Asia/Baku":["🇦🇿","أذربيجان"],"Asia/Tbilisi":["🇬🇪","جورجيا"],"Asia/Yerevan":["🇦🇲","أرمينيا"],"Indian/Maldives":["🇲🇻","المالديف"],"Asia/Colombo":["🇱🇰","سريلانكا"],"Asia/Kathmandu":["🇳🇵","نيبال"],"Asia/Kuala_Lumpur":["🇲🇾","ماليزيا"],"Asia/Singapore":["🇸🇬","سنغافورة"],"Asia/Jakarta":["🇮🇩","إندونيسيا"],"Asia/Makassar":["🇮🇩","إندونيسيا"],"Asia/Bangkok":["🇹🇭","تايلاند"],"Asia/Manila":["🇵🇭","الفلبين"],"Asia/Shanghai":["🇨🇳","الصين"],"Asia/Hong_Kong":["🇭🇰","هونغ كونغ"],"Asia/Tokyo":["🇯🇵","اليابان"],"Asia/Seoul":["🇰🇷","كوريا"],"Asia/Ho_Chi_Minh":["🇻🇳","فيتنام"],"Europe/London":["🇬🇧","بريطانيا"],"Europe/Dublin":["🇮🇪","أيرلندا"],"Europe/Paris":["🇫🇷","فرنسا"],"Europe/Berlin":["🇩🇪","ألمانيا"],"Europe/Madrid":["🇪🇸","إسبانيا"],"Europe/Rome":["🇮🇹","إيطاليا"],"Europe/Amsterdam":["🇳🇱","هولندا"],"Europe/Brussels":["🇧🇪","بلجيكا"],"Europe/Zurich":["🇨🇭","سويسرا"],"Europe/Vienna":["🇦🇹","النمسا"],"Europe/Stockholm":["🇸🇪","السويد"],"Europe/Oslo":["🇳🇴","النرويج"],"Europe/Copenhagen":["🇩🇰","الدنمارك"],"Europe/Lisbon":["🇵🇹","البرتغال"],"Europe/Athens":["🇬🇷","اليونان"],"Europe/Prague":["🇨🇿","التشيك"],"Europe/Warsaw":["🇵🇱","بولندا"],"Europe/Budapest":["🇭🇺","المجر"],"Europe/Sarajevo":["🇧🇦","البوسنة"],"Europe/Moscow":["🇷🇺","موسكو"],"America/New_York":["🇺🇸","نيويورك"],"America/Chicago":["🇺🇸","شيكاغو"],"America/Denver":["🇺🇸","دنفر"],"America/Los_Angeles":["🇺🇸","لوس أنجلوس"],"America/Phoenix":["🇺🇸","فينيكس"],"America/Toronto":["🇨🇦","تورنتو"],"America/Vancouver":["🇨🇦","فانكوفر"],"America/Mexico_City":["🇲🇽","المكسيك"],"America/Sao_Paulo":["🇧🇷","البرازيل"],"America/Argentina/Buenos_Aires":["🇦🇷","الأرجنتين"],"Australia/Sydney":["🇦🇺","سيدني"],"Australia/Melbourne":["🇦🇺","ملبورن"],"Australia/Perth":["🇦🇺","بيرث"],"Pacific/Auckland":["🇳🇿","نيوزيلندا"],"Africa/Johannesburg":["🇿🇦","جنوب أفريقيا"],"Africa/Nairobi":["🇰🇪","كينيا"],"Africa/Addis_Ababa":["🇪🇹","إثيوبيا"],"Africa/Lagos":["🇳🇬","نيجيريا"],"Africa/Dakar":["🇸🇳","السنغال"],"Asia/Jerusalem":["🇵🇸","فلسطين"],"Asia/Tel_Aviv":["🇵🇸","فلسطين"]};
const devTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Dubai'}catch(e){return 'Asia/Dubai'}};
const homeTz=()=>{try{return localStorage.getItem('homeTz')||'Asia/Dubai'}catch(e){return 'Asia/Dubai'}};
function tzOff(tz){try{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName');return (p&&p.value||'GMT').replace('GMT','')||'0'}catch(e){return ''}}
const TZ_CITY={"Asia/Dubai": "أبوظبي", "Asia/Muscat": "مسقط", "Asia/Riyadh": "الرياض", "Asia/Qatar": "الدوحة", "Asia/Bahrain": "المنامة", "Asia/Kuwait": "الكويت", "Asia/Baghdad": "بغداد", "Asia/Amman": "عمّان", "Asia/Damascus": "دمشق", "Asia/Beirut": "بيروت", "Asia/Gaza": "غزة", "Asia/Hebron": "الخليل", "Asia/Aden": "صنعاء", "Africa/Cairo": "القاهرة", "Africa/Khartoum": "الخرطوم", "Africa/Tripoli": "طرابلس", "Africa/Tunis": "تونس", "Africa/Algiers": "الجزائر", "Africa/Casablanca": "الرباط", "Africa/Nouakchott": "نواكشوط", "Africa/Mogadishu": "مقديشو", "Africa/Djibouti": "جيبوتي", "Europe/Istanbul": "إسطنبول", "Asia/Tehran": "طهران", "Asia/Karachi": "إسلام آباد", "Asia/Kolkata": "نيودلهي", "Asia/Calcutta": "نيودلهي", "Asia/Dhaka": "دكا", "Asia/Kabul": "كابل", "Asia/Tashkent": "طشقند", "Asia/Almaty": "أستانا", "Asia/Baku": "باكو", "Asia/Tbilisi": "تبليسي", "Asia/Yerevan": "يريفان", "Indian/Maldives": "ماليه", "Asia/Colombo": "كولومبو", "Asia/Kathmandu": "كاتماندو", "Asia/Kuala_Lumpur": "كوالالمبور", "Asia/Singapore": "سنغافورة", "Asia/Jakarta": "جاكرتا", "Asia/Makassar": "ماكاسار", "Asia/Bangkok": "بانكوك", "Asia/Manila": "مانيلا", "Asia/Shanghai": "بكين", "Asia/Hong_Kong": "هونغ كونغ", "Asia/Tokyo": "طوكيو", "Asia/Seoul": "سيول", "Asia/Ho_Chi_Minh": "هانوي", "Europe/London": "لندن", "Europe/Dublin": "دبلن", "Europe/Paris": "باريس", "Europe/Berlin": "برلين", "Europe/Madrid": "مدريد", "Europe/Rome": "روما", "Europe/Amsterdam": "أمستردام", "Europe/Brussels": "بروكسل", "Europe/Zurich": "برن", "Europe/Vienna": "فيينا", "Europe/Stockholm": "ستوكهولم", "Europe/Oslo": "أوسلو", "Europe/Copenhagen": "كوبنهاغن", "Europe/Lisbon": "لشبونة", "Europe/Athens": "أثينا", "Europe/Prague": "براغ", "Europe/Warsaw": "وارسو", "Europe/Budapest": "بودابست", "Europe/Sarajevo": "سراييفو", "America/Mexico_City": "مكسيكو سيتي", "America/Sao_Paulo": "برازيليا", "America/Argentina/Buenos_Aires": "بوينس آيرس", "Pacific/Auckland": "ويلينغتون", "Africa/Johannesburg": "بريتوريا", "Africa/Nairobi": "نيروبي", "Africa/Addis_Ababa": "أديس أبابا", "Africa/Lagos": "أبوجا", "Africa/Dakar": "داكار", "Asia/Jerusalem": "القدس", "Asia/Tel_Aviv": "القدس"};
function tzInfo(tz){tz=tz||devTz();const t=TZ_AR[tz];let name=TZ_CITY[tz]||(t&&t[1]);
 if(!name){try{name=new Intl.DateTimeFormat('ar',{timeZone:tz,timeZoneName:'longGeneric'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName').value.replace(/^توقيت\s*/,'')}catch(e){name=tz.split('/').pop().replace(/_/g,' ')}}
 return {tz,flag:t?t[0]:'🌐',name,off:tzOff(tz)}}
const tzKey=tz=>{const t=TZ_AR[tz];return t?t[1]:tz};
function isAway(){return tzKey(devTz())!==tzKey(homeTz())}
function minsDiff(a,b){const f=tz=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',hour:'2-digit',minute:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return (+p.day)*1440+(+p.hour)*60+(+p.minute)};let d=f(a)-f(b);if(d>720)d-=43200;if(d<-720)d+=43200;return d}
function homeClock(){const h=homeTz(),d=minsDiff(h,devTz()),z=tzInfo(h);const t=new Intl.DateTimeFormat('en-US',{timeZone:h,hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date()).replace(/\s?[AP]M/,'');
 const hh=Math.floor(Math.abs(d)/60),mm=Math.abs(d)%60,ds=d===0?'التوقيت نفسه':(d>0?'تسبقك بـ ':'تتأخر عنك ')+(hh?hh+' س':'')+(mm?' '+mm+' د':'');
 return `<div class="zhome" id="clkh"><span class="zhi">🏠</span><span class="zhn">${z.flag} ${esc(z.name)}</span><b>${t}</b><small>${ds}</small></div>`}
function tzPill(){const z=tzInfo();return `<div class="zpill ${isAway()?'away':''}" id="clkz" data-tz="${esc(z.tz)}"><span class="zflag">${z.flag}</span><span class="zname">${esc(z.name)}</span>${isAway()?'<span class="zair" aria-label="مسافر">✈️</span>':''}<span class="zsep"></span><span id="clks">${clkS()}</span></div>`}
setInterval(()=>{const z=document.getElementById('clkz');if(!z)return;if(z.dataset.tz!==devTz()){if(S.tab==='home')render();return}const h=document.getElementById('clkh');if(h&&new Date().getSeconds()===0)h.outerHTML=homeClock()},1000);
const isAppEv=e=>/معين المعرفة/.test(e.title||'')||/^(🎓|📝|✏️|📘|📂|🎤|🏁|👨‍🏫|📮|🔁|💳|🗂|📄) /u.test(e.title||'');
function heroHTML(d){requestAnimationFrame(clkRing);
 const now=new Date();
 const wd=nf({weekday:'long'}).format(now),gd=nf({day:'numeric',month:'long',year:'numeric'}).format(now);
 let hj='';try{hj=nf({day:'numeric',month:'long',year:'numeric'},'ar-SA-u-ca-islamic-umalqura-nu-latn').format(now)}catch(e){}
 const c=S.cal,ev=((c&&c.events)||[]).filter(e=>!isAppEv(e)),today=dayKey(now);
 const tm=e=>e.allDay?'طوال اليوم':nf({hour:'numeric',minute:'2-digit'}).format(new Date(e.start));
 const tod=ev.filter(e=>dayKey(e.start)===today),up=ev.filter(e=>dayKey(e.start)>today).slice(0,2);
 let cal='';
 if(!cloud||!user)cal=`<div class="none">سجّل الدخول لتظهر مواعيدك هنا</div>`;
 else if(!c)cal=`<div class="none">جارٍ قراءة تقويمك…</div>`;
 else if(c.configured===false)cal=`<div class="none">اربط تقويمك لتظهر مواعيدك هنا</div>`;
 else if(c.error)cal=`<div class="none">تعذّرت قراءة التقويم الآن</div>`;
 else{
  cal=`<div class="hlb">📅 من تقويمك · اليوم <a data-act="tab" data-t="cal" style="float:left;font-size:13px;font-weight:600;color:var(--primary);cursor:pointer">التقويم ‹</a></div>`+(tod.length?tod.slice(0,3).map(e=>`<div class="ev"><b>${tm(e)}</b><span>${esc(e.title)}</span></div>`).join('')+(tod.length>3?`<div class="none">و${tod.length-3} غيرها</div>`:''):`<div class="none">لا مواعيد اليوم</div>`);
  if(up.length)cal+=`<div class="hlb up">القادم</div>`+up.map(e=>`<div class="ev"><b>${nf({weekday:'long'}).format(new Date(e.start))}</b><span>${esc(e.title)}</span></div>`).join('');
 }
 return `<div class="hero"><div class="hd"><div><div class="wd">${wd}</div><div class="gd">${gd}</div>${hj?`<div class="hj">${hj}</div>`:''}</div><div class="hclk">${(()=>{try{return clkFace()}catch(e){return ''}})()||`<div class="cglass"><div id="clk" class="ct" data-t='${clkT()}'>${clkT()}</div><svg id="clkb" class="csec" aria-hidden="true"></svg>${tzPill()}</div>`}${isAway()?homeClock():''}<div class="cbtn"><button data-act="alarm_new" aria-label="منبّه">⏰<span>منبّه</span></button><button data-act="timer_new" aria-label="مؤقّت">⏱️<span>مؤقّت</span></button></div></div></div>${tmrChip()}
 <div class="hev">${cal}</div>
 ${inboxHTML()}
 <img class="hwm" src="quill.png" alt="" aria-hidden="true"></div>`}
function revCard(d){const n=d.length;return `<div class="card hrvc" data-act="tab" data-t="review"><span class="rvi">🧠</span><div class="rvt"><b>مراجعة اليوم</b><small>${n?fawaidN(n)+' تنتظر التثبيت':'لا شيء مستحق اليوم'}</small></div><span class="rvg">${n?'ابدأ':'فوائدي'} ${ic('chev')}</span></div>`}
async function loadCal(force){
 if(!cloud||!user||S.calBusy)return;
 if(!force&&S.cal&&Date.now()-(S.cal.t||0)<10*60000)return;
 S.calBusy=true;
 try{const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
  const r=await fetch('/api/cal',{headers:{Authorization:'Bearer '+t}});const j=await r.json();
  S.cal={t:Date.now(),configured:j.configured!==false&&!(r.status===403),events:j.events||[],partial:j.partial||null,error:r.ok?null:(j.error||'err')};
  if(r.status===403)S.cal.configured=false;
  try{localStorage.setItem('calCache',JSON.stringify(S.cal))}catch(e){}
 }catch(e){S.cal={t:Date.now(),error:'net',events:[]}}
 S.calBusy=false;if(S.tab==='home')render();
}

/* ---------- متابعة الأفكار ---------- */
const fuOpen=i=>!!(i&&i.fu&&i.fu.st==='open'&&i.fu.due);
const dayEnd=(t=Date.now())=>{const d=new Date(t);d.setHours(23,59,59,999);return d.getTime()};
const fuDue=i=>fuOpen(i)&&i.fu.due<=dayEnd();
function fuLabel(i){if(!fuOpen(i))return '';const d=new Date(i.fu.due),t0=new Date();t0.setHours(0,0,0,0);const dd=Math.round((new Date(d).setHours(0,0,0,0)-t0)/864e5);
 return dd<0?`متأخرة ${-dd===1?'يوماً':-dd===2?'يومين':-dd+' أيام'}`:dd===0?'اليوم':dd===1?'غداً':d.toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'})}
const fuChip=i=>fuOpen(i)?`<span class="bd fu ${i.fu.due<Date.now()&&!fuDue(i)?'':''}${i.fu.due<new Date().setHours(0,0,0,0)?' late':''}">🔔 ${fuLabel(i)}</span>`:'';
let fuPick=null;
function sheetFU(id){const i=S.items.find(x=>x.id===id);if(!i)return;const f=i.fu||{};fuPick=f.st==='open'&&f.due?f.due:null;
 const opt=(n,l)=>`<span class="chip" data-act="fu_q" data-n="${n}">${l}</span>`;
 const ds=fuPick?new Date(fuPick):null,iso=ds?new Date(ds.getTime()-ds.getTimezoneOffset()*6e4).toISOString().slice(0,10):'';
 openSheet(`<div class="hd"><h2>🔔 متابعة الفكرة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card" style="padding:12px 14px"><b>${esc(i.title||autoTitle(i.text))}</b></div>
 ${fuOpen(i)?`<div class="fubox">الموعد الحالي: <b>${fuLabel(i)}</b>${f.next?`<br>الخطوة التالية: ${esc(f.next)}`:''}</div>`:''}
 <label class="l">الخطوة التالية (اختياري)</label><input id="fu_next" class="f" value="${esc(f.next||'')}" placeholder="مثال: أبحث عن مصادر للفكرة، أعرضها على…">
 <label class="l">متى أتابعها؟</label><div class="seg" style="flex-wrap:wrap">${opt(1,'غداً')}${opt(3,'بعد ٣ أيام')}${opt(7,'بعد أسبوع')}${opt(14,'بعد أسبوعين')}${opt(30,'بعد شهر')}</div>
 <input id="fu_date" class="f" type="date" value="${iso}" style="margin-top:8px">
 ${i.field==='صندوق الأفكار'&&i.notebook!==FU_NB?`<label class="chk" style="margin-top:10px"><input type="checkbox" id="fu_move" checked> انقلها إلى رف «${FU_NB}»</label>`:''}
 <label class="chk" style="margin-top:6px"><input type="checkbox" id="fu_cal"> أضف تذكيراً في التقويم أيضاً</label>
 <button class="btn s w" style="margin-top:14px" data-act="fu_save" data-id="${id}">حفظ المتابعة</button>
 ${fuOpen(i)?`<div class="two" style="margin-top:10px"><button class="btn s" data-act="fu_done" data-id="${id}">✓ تمت المتابعة</button><button class="btn g" data-act="fu_stop" data-id="${id}">إيقاف المتابعة</button></div>`:''}
 ${(f.log||[]).length?`<div class="sec"><span>سجل المتابعة</span></div>${f.log.slice(-6).reverse().map(l=>`<div class="kv"><span>${new Date(l.t).toLocaleDateString('ar',{day:'numeric',month:'short'})}</span><span>${esc(l.a)}</span></div>`).join('')}`:''}`);
 const dt=$('#fu_date');if(dt)dt.onchange=()=>{fuPick=dt.value?new Date(dt.value+'T09:00').getTime():null;document.querySelectorAll('[data-act=fu_q]').forEach(c=>c.classList.remove('on'))}}
function fuLog(i,a){i.fu=i.fu||{};i.fu.log=(i.fu.log||[]).concat([{t:Date.now(),a}]).slice(-30)}
function vFollow(){const L=S.items.filter(fuOpen).sort((a,b)=>a.fu.due-b.fu.due);if(!L.length)return '';const d=L.filter(fuDue);
 const row=i=>`<div class="furow ${i.fu.due<new Date().setHours(0,0,0,0)?'late':''}"><div class="fut" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>🔔 ${fuLabel(i)}${i.fu.next?' · '+esc(i.fu.next):''}</small></div><button class="ib" data-act="fu_done" data-id="${i.id}" title="تمت">${ic('check')}</button><button class="ib" data-act="fu_snz" data-id="${i.id}" title="أجّل أسبوعاً">+٧</button></div>`;
 return `<div class="card fucard"><div class="row" style="justify-content:space-between;align-items:center"><span class="hlb2">🔔 أفكار للمتابعة</span><a data-act="nbgo" data-f="صندوق الأفكار" data-n="${FU_NB}">عرض الكل (${L.length})</a></div>
 ${d.length?d.slice(0,5).map(row).join(''):`<div class="muted" style="font-size:14px;margin-top:6px">لا متابعات مستحقة اليوم. أقربها: ${esc(L[0].title||autoTitle(L[0].text))} — ${fuLabel(L[0])}</div>`}</div>`}
/* ---------- ترتيب الرئيسية: ضغطة مطولة ← ترتيب وإخفاء وتحجيم (v1.97) ---------- */
const HB=[['hero','📅 التاريخ والتقويم والوارد'],['post','📣 منشور اليوم'],['rev','🧠 مراجعة اليوم'],['qn','⚡ الالتقاط السريع'],['fu','🔔 أفكار للمتابعة'],['cap','✍️ اكتب فائدة جديدة'],['stats','📊 الأرقام'],['cons','✨ دماغ معرفتك'],['libs','📚 المكتبات'],['recent','🕘 آخر ما أُضيف']];
let HED=false,HBDRAG=null,HBLP=null,HBSWALLOW=0;
const hbLbl=k=>(HB.find(b=>b[0]===k)||[,k])[1];
function hbOrder(){const o=(PREFS.homeOrder||[]).filter(k=>HB.some(b=>b[0]===k));HB.forEach((b,ix)=>{if(!o.includes(b[0]))o.splice(Math.min(ix,o.length),0,b[0])});return o}
/* بطاقة الدماغ الكبيرة تنطوي خلف صورتها أمام الاسم (19zzzzb) */
const hbHid=k=>k==='cons'&&brmOn()?!PREFS.brLow:(PREFS.homeHide||[]).includes(k),hbSm=k=>(PREFS.homeSm||[]).includes(k);
function hbTog(key,k){const a=(PREFS[key]||[]).slice(),i=a.indexOf(k);if(i<0)a.push(k);else a.splice(i,1);PREFS[key]=a;prefsSave()}
function hbHide(k){if(k==='cons'&&brmOn()){PREFS.brLow=PREFS.brLow?0:1;prefsSave()}else hbTog('homeHide',k)}
function hbBody(k,d,sm){const wk=()=>S.items.filter(i=>i.created>Date.now()-7*864e5).length;
 switch(k){
 case 'hero':return heroHTML(d);
 case 'post':return pwTodayCard();
 case 'rev':return revCard(d);
 case 'qn':return qnBox();
 case 'fu':return vFollow();
 case 'cap':return `<div class="card capture" data-act="new_full">${`<span class="ic">${ic('plus')}</span>`}<span>✍️ فائدة موثّقة بالمحرر الكامل…</span></div>`;
 case 'stats':return `<div class="grid3"><div class="stat"><b>${S.items.length}</b><span>فائدة</span></div><div class="stat"><b>${new Set(S.items.filter(i=>i.notebook).map(i=>i.field+'|'+i.notebook)).size}</b><span>رف</span></div><div class="stat"><b>${wk()}</b><span>هذا الأسبوع</span></div></div>`;
 case 'cons':return vCons();
 case 'libs':{const dm=DOMAINS.map(x=>({...x,n2:S.items.filter(i=>i.field===x.n).length})).filter(x=>x.n2>0);return dm.length?`<div class="sec"><span>المكتبات</span></div><div class="dom">${dm.map(x=>`<div data-act="domain" data-f="${esc(x.n)}"><i style="background:${x.c}"></i><div><b>${esc(x.n)}</b><span>${x.n2} فائدة</span></div></div>`).join('')}</div>`:''}
 case 'recent':return `${vwBar('آخر ما أُضيف','item','home',VW_ITEM,'card','<a data-act="tab" data-t="lib">عرض الكل</a>')}${S.items.length?itemsView(S.items.slice(-(sm?1:(vwGet('item','home','card')==='card'?3:6))).reverse(),'home','card'):'<div class="empty">ابدأ بإضافة أول فائدة لك ✦</div>'}`;
 }return ''}
function hbBlocks(d){return `${HED?`<div class="hedbar"><div><b>ترتيب الرئيسية</b><small>اسحب ≡ للتحريك · ⤡ للتصغير · ⊖ للإخفاء</small></div><button class="btn g" data-act="hb_reset">الافتراضي</button><button class="btn s" data-act="hb_done">تم</button></div>`:''}
 <div id="hblocks" class="${HED?'hed':''}">${hbOrder().map(k=>{const hid=hbHid(k),sm=hbSm(k);if(hid&&!HED)return '';const h=hbBody(k,d,sm);if(!h&&!HED)return '';
  return `<div class="hb ${sm?'hbsm':''} ${hid?'off':''}" data-hb="${k}">${HED?`<div class="hbtools"><span class="hbh" aria-label="اسحب للتحريك">≡</span><b>${hbLbl(k)}</b><button data-act="hb_sz" data-k="${k}">${sm?'⤢ كاملة':'⤡ مصغّرة'}</button><button data-act="hb_hide" data-k="${k}">${hid?'＋ أظهِر':'⊖ أخفِ'}</button></div>`:''}<div class="hbc">${h||`<div class="card hbph">لا يظهر الآن (يظهر حين يكون له محتوى)</div>`}</div></div>`}).join('')}</div>`}
function hbEnter(){if(HED)return;HED=true;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}render();const b=$('.hedbar');if(b)b.scrollIntoView({block:'start',behavior:'smooth'})}
document.addEventListener('pointerdown',e=>{if(HED||S.tab!=='home')return;const b=e.target.closest('#hblocks .hb');if(!b||e.target.closest('input,textarea,select,[contenteditable]'))return;
 const x0=e.clientX,y0=e.clientY;clearTimeout(HBLP&&HBLP.t);HBLP={x0,y0,t:setTimeout(()=>{HBLP=null;HBSWALLOW=Date.now();hbEnter()},550)}});
document.addEventListener('pointermove',e=>{if(HBLP&&Math.hypot(e.clientX-HBLP.x0,e.clientY-HBLP.y0)>9){clearTimeout(HBLP.t);HBLP=null}});
['pointerup','pointercancel','scroll'].forEach(ev=>document.addEventListener(ev,()=>{if(HBLP){clearTimeout(HBLP.t);HBLP=null}},true));
document.addEventListener('click',e=>{if(Date.now()-HBSWALLOW<700){e.preventDefault();e.stopPropagation();HBSWALLOW=0}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#hblocks .hb'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.hbh');if(!h||!HED)return;const r=h.closest('.hb');e.preventDefault();HBDRAG={r,list:r.parentNode,id:e.pointerId,moved:false};r.classList.add('drg');try{h.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener('pointermove',e=>{if(!HBDRAG||e.pointerId!==HBDRAG.id)return;e.preventDefault();const y=e.clientY,{r,list}=HBDRAG;
 const sibs=[...list.children].filter(x=>x!==r&&x.classList.contains('hb'));let before=null;for(const x of sibs){const b=x.getBoundingClientRect();if(y<b.top+b.height/2){before=x;break}}
 if(before!==r.nextElementSibling&&!(before===null&&r===list.lastElementChild)){list.insertBefore(r,before);HBDRAG.moved=true}
 if(y<70)window.scrollBy(0,-14);else if(y>innerHeight-90)window.scrollBy(0,14)},{passive:false});
const hbDrop=()=>{if(!HBDRAG)return;const {r,list,moved}=HBDRAG;HBDRAG=null;r.classList.remove('drg');if(moved){r.classList.add('lofl');setTimeout(()=>r.classList.remove('lofl'),700);PREFS.homeOrder=[...list.querySelectorAll('.hb')].map(x=>x.dataset.hb);prefsSave()}};
document.addEventListener('pointerup',hbDrop);document.addEventListener('pointercancel',hbDrop);
function hbActs(){Object.assign(A,{hb_done:()=>{HED=false;render();toast('حُفظ ترتيب الرئيسية ✓')},hb_sz:d=>{hbTog('homeSm',d.k);render()},hb_hide:d=>{hbHide(d.k);render()},
 hb_reset:()=>{if(!confirm('إعادة الرئيسية إلى ترتيبها الافتراضي وإظهار كل الأقسام بحجمها الكامل؟'))return;PREFS.homeOrder=[];PREFS.homeHide=[];PREFS.homeSm=[];PREFS.brLow=0;PREFS.brMini=1;prefsSave();render()}});}
function vHome(){
 setTimeout(()=>{loadCal();loadUsage();qnWire();S.items.filter(isQuick).forEach(i=>{const q=QSUG[i.id];if(!q)qnClassify(i.id);else if(q.src!=='manual'&&q.src!=='rule'){const r=clsRule(i.text);if(r){QSUG[i.id]=r;qsSave();qnRefresh()}}})},0);
 const d=due();
 const h=new Date().getHours(),g=h<12?'صباح الخير':h<18?'نهارك سعيد':'مساء الخير';
 return `<div class="hmh"><div style="padding:8px 0 4px"><div style="color:var(--muted);font-size:14px">${g}</div><div style="font-size:24px;font-weight:700;letter-spacing:-.3px">الدكتور يحيى الحربي</div></div>
 <div class="searchbar" style="margin-top:8px">${ic('search')}<input id="hq" placeholder="ابحث في كل الفوائد…" type="search" enterkeyhint="search"></div></div>
 ${usageWarn()}
 ${hbBlocks(d)}`}
function tpfRow(){if(!S.fieldF||!S.nbF||!S.topicF||(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF)))return '';
 const c={};S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook===S.nbF&&i.topic){const k=i.topic.split(/\s*>\s*/)[0];c[k]=(c[k]||0)+1}});
 const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]);if(!ks.length)return '';
 return `<div class="scroll nbs"><span class="chip ${!S.topicF?'on':''}" data-act="tpf" data-p="">📂 كل المجلدات</span>${ks.map(k=>`<span class="chip ${S.topicF===k?'on':''}" data-act="tpf" data-p="${esc(k)}">📁 ${esc(k)} <small style="opacity:.7">${c[k]}</small></span>`).join('')}</div>`}
function libFrom(){if(S.tab!=='lib')S.from={t:S.tab,y:window.scrollY}}
function libBack(){
 const F=S.from,T={home:'الرئيسية',map:'المكتبات',studio:'الاستوديو',learn:'التعلّم',review:'المراجعة',cal:'التقويم'};
 let t='';if(S.inbox)t=F&&T[F.t]?'رجوع إلى '+T[F.t]:'كل الفوائد';else if(S.sciShow)t='كل الفوائد';else if(S.nbF&&S.topicF&&!(F&&F.tp===S.topicF))t='رجوع إلى '+S.nbF;else if(F&&T[F.t])t='رجوع إلى '+T[F.t];else if(S.nbF)t='رجوع إلى '+S.fieldF;else if(S.fieldF||S.topicF)t='كل الفوائد';
 return t?`<button class="lbk" data-act="lib_back"><span class="lbi">${ic('chev')}</span>${esc(t)}</button>`:'';
}
/* ---------- طرق العرض والإضافة من داخل المكان (v1.92) ---------- */
const VW_ITEM={card:['▤','بطاقات'],list:['☰','قائمة'],grid:['▦','شبكة']},VW_BOX={grid:['▦','شبكة'],list:['☰','قائمة']};
const vwCtx=()=>[S.fieldF||'*',S.nbF||'*',S.topicF||'*'].join('|');
function vwGet(kind,ctx,def){let M={};try{M=JSON.parse(localStorage.getItem('vw_'+kind)||'{}')}catch(e){}if(ctx)return M[ctx]||def||(kind==='item'?'card':kind==='nav'?'list':'grid');return M[vwCtx()]||M._last||(kind==='item'?'card':'grid')}
function vwSet(kind,v,ctx){let M={};try{M=JSON.parse(localStorage.getItem('vw_'+kind)||'{}')}catch(e){}if(ctx){M[ctx]=v;try{localStorage.setItem('vw_'+kind,JSON.stringify(M))}catch(e){}return}M[vwCtx()]=v;M._last=v;try{localStorage.setItem('vw_'+kind,JSON.stringify(M))}catch(e){}}
const vwSeg=(kind,cur,D,ctx)=>`<span class="vwseg" role="group" aria-label="طريقة العرض">${Object.entries(D).map(([k,v])=>`<button class="${cur===k?'on':''}" data-act="vw_set" data-k="${kind}" data-v="${k}"${ctx?` data-c="${esc(ctx)}"`:''} title="${v[1]}" aria-label="${v[1]}">${v[0]}</button>`).join('')}</span>`;

/* أنماط العرض العامة لكل قائمة في التطبيق (v1.93) */
const VW_NAV={list:['☰','قائمة'],grid:['▦','مربعات']};
function vwBar(label,kind,ctx,D,def,ex){const v=vwGet(kind,ctx,def);return `<div class="sec vwbar"><span>${label}</span><span class="vwbr">${ex||''}${vwSeg(kind,v,D,ctx)}</span></div>`}
function itemsView(L,ctx,def,term){const v=vwGet('item',ctx,def),Rn=v==='list'?itemRow:v==='grid'?itemTile:itemCard;return `<div class="lv-${v}">${L.map(i=>Rn(i,term)).join('')}</div>`}
const navCls=ctx=>'setlist sl-'+vwGet('nav',ctx,'list');
function hereCtx(){if(S.inbox||S.sciShow||S.q)return null;let f=S.fieldF,nb=S.nbF,tp=S.topicF;if(!f&&tp){const it=S.items.find(i=>i.topic===tp||String(i.topic).startsWith(tp+' >'));if(it){f=it.field;nb=it.notebook}}if(!f)return null;if(f===VAULT_LIB&&VAULT_SH.includes(nb)&&!VAULT.open)return null;return {field:f,notebook:nb||'',topic:tp||''}}
function hereBtn(){const c=hereCtx();if(!c)return '';const nm=c.topic?c.topic.split('>').pop().trim():c.notebook||c.field;return `<button class="btn w herebtn" data-act="new_here">${ic('plus')} إضافة في «${esc(nm)}»</button>`}
function itemRow(i,term){const sel=S.sel.has(i.id),b=mdPlain(bodyNoTitle(i).replace(YTRE,'')).replace(/\s+/g,' ').trim();
 return `<div class="irow ${sel?'sel':''}" data-act="open" data-id="${i.id}">${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}<span class="irico">${icoH(i.icon)||libE(i.field)}</span><span class="irt"><b>${hl(i.title||autoTitle(i.text),term)}</b><small>${hl(b.slice(0,110),term)}${b.length>110?'…':''}</small></span><span class="irm">${natOf(i)==='fw'?'':NAT[natOf(i)][0]}${i.fav?'<i class="fv">★</i>':''}</span></div>`}
function itemTile(i,term){const sel=S.sel.has(i.id),img=(i.media||[]).find(m=>m.k==='img'&&m.p);
 return `<div class="itile ${sel?'sel':''}" data-act="open" data-id="${i.id}" style="--lc:${dcol(i.field)}">${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}${img?`<img class="itimg" data-sp="${esc(img.p)}" alt="">`:`<span class="itico">${icoH(i.icon)||libE(i.field)}</span>`}<b>${hl(i.title||autoTitle(i.text),term)}</b><small>${esc(i.topic?i.topic.split('>').pop().trim():i.notebook||i.field)}</small></div>`}
function boxesHTML(){if(S.inbox||S.sciShow||S.q)return '';if(LED&&ledOn()&&LED.k!=='lib')return ledHTML();const v=vwGet('box');let L=[],ttl='';
 if(S.fieldF&&!S.nbF){ttl='الرفوف';const c={};((SHELVES.find(d=>d.n===S.fieldF)||{nb:[]}).nb||[]).forEach(n=>{c[n]=0});S.items.filter(i=>i.field===S.fieldF).forEach(i=>{const n=i.notebook||'';c[n]=(c[n]||0)+1});
  L=ordE(Object.entries(c).filter(([n])=>!(S.fieldF===VAULT_LIB&&!VAULT.open&&VAULT_SH.includes(n))),(PREFS.nbOrder||{})[S.fieldF]).map(([n,k])=>({st:bxSt(i=>i.field===S.fieldF&&(i.notebook||'')===n),act:'nb',arg:`data-f="${esc(n)}"`,e:n?shelfIc(S.fieldF,n):'🗂️',t:n||'بلا رف',c:k,sub:(()=>{const s2=new Set(S.items.filter(i=>i.field===S.fieldF&&i.notebook===n&&i.topic).map(i=>i.topic.split(/\s*>\s*/)[0]));return s2.size?s2.size+' مجلد':''})()}))}
 else if(S.fieldF&&S.nbF&&!S.topicF){ttl='المجلدات';const c={};((PREFS.subs||{})[S.fieldF+'|'+S.nbF]||[]).forEach(n=>{const k=String(n).split('>')[0].trim();if(k)c[k]=0});S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook===S.nbF&&i.topic){const k=i.topic.split(/\s*>\s*/)[0];c[k]=(c[k]||0)+1}});
  L=ordE(Object.entries(c),(PREFS.tpOrder||{})[S.fieldF+'|'+S.nbF]).map(([n,k])=>({st:bxSt(i=>i.field===S.fieldF&&i.notebook===S.nbF&&(i.topic||'').split(/\s*>\s*/)[0]===n),act:'tpf',arg:`data-p="${esc(n)}"`,e:'📁',t:n,c:k,sub:''}))}
 if(!L.length)return '';
 return `<div class="boxhd"><b>${ttl} <small>${L.length}</small></b><span class="vwbr">${S.fieldF===VAULT_LIB?'':`<a class="lnk" data-act="led_open">✎ تعديل</a>`}${vwSeg('box',v,VW_BOX)}</span></div><div class="boxes ${v}">${L.map(x=>`<button class="box" data-act="${x.act}" ${x.arg}${S.fieldF?` style="--lc:${dcol(S.fieldF)}"`:''}><span class="bxe">${x.e}</span><span class="bxt"><b>${esc(x.t)}</b>${x.sub?`<small>${x.sub}</small>`:''}${x.st&&x.st.last?`<small class="bxl">آخر إضافة ${relT(x.st.last)}</small>`:''}</span><span class="cnt">${x.c}</span>${x.st&&x.c?`<i class="bxp" style="--p:${x.st.pct}%" title="${x.st.pct}% موثّقة أو جاهزة"></i>`:''}</button>`).join('')}</div>`}
function bxSt(f){let n=0,v=0,last=0;S.items.forEach(i=>{if(!f(i))return;n++;const g=stageOf(i);if(g==='verified'||g==='ready')v++;const t=Number(i.created)||0;if(t>last)last=t});return {n,last,pct:n?Math.round(v*100/n):0}}
function relT(t){const d=Math.floor((Date.now()-t)/864e5);if(d<1)return 'اليوم';if(d<2)return 'أمس';if(d<3)return 'قبل يومين';if(d<11)return 'قبل '+d+' أيام';if(d<14)return 'قبل '+d+' يوماً';if(d<60){const w=Math.round(d/7);return w===2?'قبل أسبوعين':'قبل '+w+' أسابيع'}const m=Math.round(d/30);if(m<12)return m===2?'قبل شهرين':m<=10?'قبل '+m+' أشهر':'قبل '+m+' شهراً';const y=Math.round(d/365);return y===1?'قبل سنة':y===2?'قبل سنتين':'قبل '+y+' سنوات'}
function vLib(){
 {const fk=S.fieldF+'|'+S.nbF;if(S._fk!==fk){S._fk=fk;S.formF=''}if(S.fieldF||S.nbF)S.subjF=''}
 const l=S.items.filter(matches).slice().reverse();if(S.inbox)l.sort((a,b)=>pendHas(b)-pendHas(a));if(S.nbF===FU_NB)l.sort((a,b)=>(fuOpen(a)?a.fu.due:9e15)-(fuOpen(b)?b.fu.due:9e15));
 const used=DOMAINS.filter(d=>S.items.some(i=>i.field===d.n));
 if(shLvl())return shView(l);
 return `${libBack()}<div class="searchbar">${ic('search')}<input id="q" placeholder="ابحث في الفوائد والمصادر والرفوف…" value="${esc(S.q)}" type="search"></div>
 <div class="row" style="gap:8px;margin:0 0 10px"><button class="btn ai" style="flex:1" data-act="ask_open">💬 اسأل مكتبتك</button><button class="btn g" data-act="glos_open">📖 معجمي</button>${S.aiOn?'<button class="btn g" data-act="lab_open_list">🧪 المختبر</button>':''}</div>
 <div class="scroll"><span class="chip ${!S.fieldF?'on':''}" data-act="field" data-f="">الكل</span>${used.map(d=>`<span class="chip ${S.fieldF===d.n?'on':''}" data-act="field" data-f="${esc(d.n)}">${libE(d.n)} ${esc(d.n)}</span>`).join('')}</div>
 ${S.fieldF&&S.nbF?(()=>{const nbs=mostCommon(S.items.filter(i=>i.field===S.fieldF).map(i=>i.notebook));return nbs.length?`<div class="scroll nbs"><span class="chip ${!S.nbF?'on':''}" data-act="nb" data-f="">كل الرفوف</span>${nbs.map(n=>`<span class="chip ${S.nbF===n?'on':''}" data-act="nb" data-f="${esc(n)}">${shelfIc(S.fieldF,n)} ${esc(n)}</span>`).join('')}</div>`:''})():''}
 ${S.fieldF&&S.nbF&&!(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF))?(()=>{const p=shImg(S.fieldF,S.nbF);const em=p?`<img class="shbig" data-sp="${esc(p)}" alt="">`:`<span class="shemo">${shelfE(S.nbF)}</span>`;const hasI=p||S.items.some(i=>i.field===S.fieldF&&i.notebook===S.nbF&&(i.media||[]).some(m=>m.k==='img'&&m.p));return `<div class="shban">${hasI?`<button type="button" class="shemb" data-act="shimg_pick" aria-label="${p?'تغيير':'اختيار'} صورة الرف" title="${p?'تغيير':'اختيار'} صورة الرف">${em}<span class="shcam">🖼</span></button>`:em}<div class="sht"><b>${esc(S.nbF)}</b><small>${esc(S.fieldF)}</small></div>${S.nbF===SORT_SH?`<button class="btn ai" data-act="srt_open">✨ فرز</button>`:''}</div>`})():''}
 ${inboxBan()}
 ${S.sciShow?`<div class="row" style="margin-bottom:8px"><span class="chip on" data-act="sci_clr">🧪 نتائج التفريغ (${S.sciShow.length}) ${ic('x').replace('class="i"','class="i" style="width:14px;height:14px"')}</span></div>`:''}
 ${subjBan()}${tpfRow()}${formRow()}
 ${stageFilterRow()}
 ${S.topicF&&!S.nbF?`<div class="row" style="margin-bottom:8px"><span class="chip on" data-act="topicclr">${esc(S.topicF)} ${ic('x').replace('class="i"','class="i" style="width:14px;height:14px"')}</span></div>`:''}
 ${hereBtn()}${boxesHTML()}
 ${srtBar(l)}
 <div class="row" style="justify-content:space-between;align-items:center;margin:2px 0 8px;gap:8px"><span style="font-size:13px;color:var(--muted)">${l.length} نتيجة</span><span style="flex:1"></span>${l.length?vwSeg('item',vwGet('item'),VW_ITEM):''}<a style="color:var(--primary);cursor:pointer;font-size:14px" data-act="selmode">${S.selMode?'إلغاء التحديد':'تحديد'}</a></div>
 ${S.selMode?`<div class="selbar"><span>${S.sel.size} محددة</span><span style="margin-right:auto"></span><a data-act="selall" style="cursor:pointer">تحديد الكل</a>${S.sel.size?`<a data-act="cp_many" style="cursor:pointer">نسخ</a>`:''}<a data-act="tab" data-t="studio" style="cursor:pointer;font-weight:700">إلى الاستوديو ‹</a></div>`:''}
 ${(()=>{const v=vwGet('item'),R=v==='list'?itemRow:v==='grid'?itemTile:itemCard;return srtList(l,v,R)})()}${l.length>S.lim?`<button class="btn g w more" data-act="more" style="margin-top:10px">عرض المزيد (${l.length-S.lim} متبقية)</button>`:''}`}
/* ---------- شاشة الرف المنظمة (v2.03) ---------- */
const shLvl=()=>S.tab==='lib'&&!S.inbox&&!S.sciShow&&!(S.topicF&&!S.nbF)&&!(S.fieldF===VAULT_LIB&&VAULT_SH.includes(S.nbF)&&!VAULT.open);
function shQ(){return `<span class="shq"><button type="button" class="shqb" data-act="sh_find" aria-label="بحث">${ic('search')}</button><button type="button" class="shqb" data-act="flt_open" aria-label="تصفية">⚲</button></span>`}
(()=>{let raf=0;const upd=()=>{raf=0;const t=$('#top');if(t)document.documentElement.style.setProperty('--toph',t.offsetHeight+'px');const h=document.querySelector('.shhd');if(h)h.classList.toggle('mini',window.scrollY>140)};addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);setInterval(()=>{if(!raf)raf=requestAnimationFrame(upd)},1200)})();
function favBar(){const L=S.items.filter(i=>i.fav),k=new Set(L.map(i=>i.field)).size;return `<button type="button" class="favbar" data-act="fav_open"><span class="fvi">★</span><span class="fvt"><b>المفضلة</b><small>${L.length?L.length+' فائدة في '+k+(k===1?' مكتبة':' مكتبات'):'انقر ☆ في أي بطاقة لتجتمع هنا'}</small></span><span class="fvc">${L.length}</span>${ic('chev')}</button>`}
function favHead(){const L=S.items.filter(i=>i.fav),c={};L.forEach(i=>{c[i.field]=(c[i.field]||0)+1});const fs=DOMAINS.map(d=>d.n).filter(n=>c[n]).concat(Object.keys(c).filter(n=>!DOMAINS.some(d=>d.n===n)));
 return `<div class="shhd"><button type="button" class="shbk" data-act="lib_back" aria-label="رجوع">${ic('chev')}</button><span class="shemo" style="color:#f5b301">★</span><div class="shsw" style="cursor:default"><b>المفضلة${S.fieldF?' · '+esc(S.fieldF):''}</b><small>${L.length} فائدة · موزعة على ${fs.length} ${fs.length===1?'مكتبة':'مكتبات'}</small></div>${shQ()}</div>
 <div class="scroll favch"><button type="button" class="chip ${!S.fieldF?'on':''}" data-act="fav_f" data-f="">الكل <small>${L.length}</small></button>${fs.map(f=>`<button type="button" class="chip ${S.fieldF===f?'on':''}" data-act="fav_f" data-f="${esc(f)}">${libE(f)} ${esc(f)} <small>${c[f]}</small></button>`).join('')}</div>`}
function favList(l){if(S.fieldF)return null;const g={};l.forEach(i=>{(g[i.field]=g[i.field]||[]).push(i)});const fs=DOMAINS.map(d=>d.n).filter(n=>g[n]).concat(Object.keys(g).filter(n=>!DOMAINS.some(d=>d.n===n)));const v=vwGet('item'),R=v==='list'?itemRow:v==='grid'?itemTile:itemCard;
 return fs.map(f=>`<div class="favg"><button type="button" class="favgh" data-act="fav_f" data-f="${esc(f)}" style="--lc:${dcol(f)}"><span>${libE(f)} ${esc(f)}</span><small>${g[f].length}</small></button><div class="lv-${v}">${g[f].map(i=>R(i)).join('')}</div></div>`).join('')}
function shHead(){if(S.favV)return favHead();if(!S.nbF){const n=S.fieldF?S.items.filter(i=>i.field===S.fieldF).length:S.items.length,bt=libBack();
 return `<div class="shhd">${bt?`<button type="button" class="shbk" data-act="lib_back" aria-label="رجوع">${ic('chev')}</button>`:''}<span class="shemo">${S.fieldF?libE(S.fieldF):'📚'}</span><button type="button" class="shsw" data-act="sh_switch" aria-label="تنقل بين المكتبات"><b>${esc(S.fieldF||'كل الفوائد')}</b><small>${n} بطاقة</small></button>${shQ()}<button type="button" class="shswb" data-act="sh_switch">المكتبات ▾</button></div>`}
 const p=shImg(S.fieldF,S.nbF);const em=p?`<img class="shbig" data-sp="${esc(p)}" alt="">`:`<span class="shemo">${shelfE(S.nbF)}</span>`;const hasI=p||S.items.some(i=>i.field===S.fieldF&&i.notebook===S.nbF&&(i.media||[]).some(m=>m.k==='img'&&m.p));
 return `<div class="shhd"><button type="button" class="shbk" data-act="lib_back" aria-label="رجوع إلى ${esc(S.topicF?S.nbF:S.fieldF)}">${ic('chev')}</button>${hasI?`<button type="button" class="shemb" data-act="shimg_pick" aria-label="صورة الرف">${em}<span class="shcam">🖼</span></button>`:em}<button type="button" class="shsw" data-act="sh_switch" aria-label="تنقل بين الرفوف والمكتبات"><b>${esc(S.nbF)}</b><small>${libE(S.fieldF)} ${esc(S.fieldF)}</small></button>${shQ()}<button type="button" class="shswb" data-act="sh_switch">الرفوف ▾</button>${S.nbF===SORT_SH?`<button class="btn ai" data-act="srt_open">✨ فرز</button>`:''}</div>`}
function shView(l){const m=srtGet(),nf=(S.formF?1:0)+(S.stF?1:0)+(S.ageF?1:0),tm=m==='topic';
 return `${shHead()}
 <div class="sqrow"><div class="searchbar">${ic('search')}<input id="q" placeholder="${S.aiOn?'ابحث…':S.nbF?'ابحث في هذا الرف…':S.fieldF?'ابحث في هذه المكتبة…':'ابحث في كل الفوائد…'}" value="${esc(S.q)}" type="search"></div><button type="button" class="tb ask" data-act="ask_open" aria-label="اسأل مكتبتك"><span>💬</span><small>اسأل</small></button><button type="button" class="tb glos" data-act="glos_open" aria-label="معجمي"><span>📖</span><small>معجمي</small></button>${S.aiOn?'<button type="button" class="tb glos" data-act="lab_open_list" aria-label="مختبر الأفكار"><span>🧪</span><small>المختبر</small></button>':''}</div>
 ${subjBan()}${tpfRow()}${S.nbF||S.favV?'':boxesHTML()}
 <div class="shtb">${S.nbF?`<button type="button" class="tbp" data-act="srt_menu" aria-label="الترتيب">${SRT[m]?SRT[m][0]+' '+SRT[m][1]:'⇅ ترتيب'} ▾</button>`:''}<button type="button" class="tbp ${nf?'on':''}" data-act="flt_open" aria-label="تصفية">⚲ تصفية${nf?' ('+nf+')':''}</button>${l.length?vwSeg('item',vwGet('item'),VW_ITEM):''}<button type="button" class="tbp ${S.selMode?'on':''}" data-act="selmode">${S.selMode?'✕ إلغاء':'☑ تحديد'}</button><span class="cnt">${l.length} بطاقة</span></div>
 ${S.formF||S.stF||S.ageF?`<div class="tipl">${S.ageF?`<button class="tbp on" data-act="flt_age" data-v="">👶 ${esc(ageN(S.ageF))} ✕</button>`:''}${S.formF?`<button class="tbp on" data-act="form_f" data-f="">${(FORMS[S.formF]||['🧩'])[0]} ${esc(S.formF)} ✕</button>`:''}${S.stF?`<button class="tbp on" data-act="stf" data-s="">${(STAGES.find(x=>x[0]===S.stF)||['','',''])[2]} ${esc((STAGES.find(x=>x[0]===S.stF)||['',S.stF])[1])} ✕</button>`:''}</div>`:''}
 ${S.nbF&&tm&&!S.q&&l.length?shTip(l):''}
 ${S.nbF?boxesHTML():''}
 ${S.selMode?`<div class="selbar"><span>${S.sel.size} محددة</span><span style="margin-right:auto"></span><a data-act="selall" style="cursor:pointer">تحديد الكل</a>${S.sel.size?`<a data-act="cp_many" style="cursor:pointer">نسخ</a>`:''}<a data-act="tab" data-t="studio" style="cursor:pointer;font-weight:700">إلى الاستوديو ‹</a></div>`:''}
 ${!l.length?shEmpty():S.favV&&!S.fieldF&&!S.q?(l.length?favList(l):'<div class="empty" style="text-align:center;padding:30px 10px;color:var(--muted)">لا مفضلة بعد. انقر ☆ في أي بطاقة، أو اسحبها واختر «مفضلة».</div>'):(()=>{const v=vwGet('item'),R=v==='list'?itemRow:v==='grid'?itemTile:itemCard;return srtList(l,v,R)})()}${!S.favV&&l.length>S.lim?`<button class="btn g w more" data-act="more" style="margin-top:10px">عرض المزيد (${l.length-S.lim} متبقية)</button>`:''}`}
function shEmpty(){if(cloud&&user&&!PULLED&&!S.items.length)return `<div class="skl" aria-label="يجري التحميل">${'<div class="sk"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i></div>'.repeat(4)}</div>`;
 if(S.q)return `<div class="emp"><div class="emi">🔍</div><b>لا نتائج لـ«${esc(S.q)}»</b><p>جرّب كلمة أخرى${S.fieldF||S.nbF||S.favV?'، أو ابحث في كل فوائدك':''}.</p>${S.fieldF||S.nbF||S.favV?`<button class="btn" data-act="emp_all">ابحث في كل الفوائد</button>`:''}</div>`;
 if(S.stF||S.formF||S.ageF)return `<div class="emp"><div class="emi">⚲</div><b>لا بطاقات بهذه التصفية</b><p>غيّر التصفية أو ألغِها لترى كل بطاقات المكان.</p><button class="btn" data-act="emp_clr">إلغاء التصفية</button></div>`;
 if(S.favV)return `<div class="emp"><div class="emi">⭐</div><b>لا مفضلة بعد</b><p>انقر ☆ في قائمة أي بطاقة، أو اسحبها واختر «مفضلة»، فتجتمع هنا.</p></div>`;
 return `<div class="emp"><div class="emi">${S.nbF?shelfE(S.nbF):S.fieldF?libE(S.fieldF):'📚'}</div><b>${S.nbF?'هذا الرف ينتظر أول فائدة':S.fieldF?'هذه المكتبة ينتظرها أول فائدة':'مكتبتك تنتظر أول فائدة'}</b><p>كل فائدة تقيّدها اليوم رصيد تعود إليه غداً.</p><button class="btn ai" data-act="new">＋ أضف أول فائدة${S.nbF?' هنا':''}</button></div>`}
function shTip(l){if(!l.some(i=>subjOf(i).length))return srtTopicBox(l);const n=l.filter(i=>!subjOf(i).length).length;
 return `<div class="tipl"><button type="button" class="tbp" data-act="vm_open">🏷️ الموضوعات</button>${n?`<span>${n} بلا موضوع</span>${S.aiOn?`<button type="button" class="tbp ai" data-act="subj_ai" ${SRTBUSY?'disabled':''}>${SRTBUSY?'يقترح…':'✨ اقترح'}</button>`:''}`:''}</div>`}
function sheetLibSwitch(){const used=DOMAINS.filter(d=>S.items.some(i=>i.field===d.n)),c={};S.items.forEach(i=>{c[i.field]=(c[i.field]||0)+1});
 openSheet(`<div class="hd"><h2>📚 المكتبات</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="swl"><button type="button" class="swr ${!S.fieldF?'on':''}" data-act="sw_lib" data-f=""><span class="swi">📚</span><span class="swn">كل الفوائد</span><small>${S.items.length}</small></button>${used.map(d=>`<button type="button" class="swr ${S.fieldF===d.n?'on':''}" data-act="sw_lib" data-f="${esc(d.n)}"><span class="swi">${libE(d.n)}</span><span class="swn">${esc(d.n)}</span><small>${c[d.n]||0}</small></button>`).join('')}</div>`)}
function sheetShSwitch(){if(!S.nbF)return sheetLibSwitch();const nbs=(()=>{const c={};S.items.forEach(i=>{if(i.field===S.fieldF&&i.notebook)c[i.notebook]=(c[i.notebook]||0)+1});const no=(PREFS.nbOrder||{})[S.fieldF]||((SHELVES.find(d=>d.n===S.fieldF)||{}).nb)||[];return Object.keys(c).sort((a,b)=>(no.indexOf(a)+1||99)-(no.indexOf(b)+1||99)).map(n=>[n,c[n]])})();
 const used=DOMAINS.filter(d=>S.items.some(i=>i.field===d.n));
 openSheet(`<div class="hd"><h2>${libE(S.fieldF)} ${esc(S.fieldF)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="sec"><span>الرفوف</span></div><div class="swl">${nbs.map(([n,c])=>`<button type="button" class="swr ${n===S.nbF?'on':''}" data-act="sw_nb" data-f="${esc(n)}"><span class="swi">${shelfIc(S.fieldF,n)}</span><span class="swn">${esc(n)}</span><small>${c}</small></button>`).join('')}</div>
 <button type="button" class="btn g w" style="margin:10px 0" data-act="sw_nb" data-f="">كل رفوف «${esc(S.fieldF)}»</button>
 <div class="sec"><span>مكتبة أخرى</span></div><div class="chips">${used.map(d=>`<button type="button" class="chip ${S.fieldF===d.n?'on':''}" data-act="sw_lib" data-f="${esc(d.n)}">${libE(d.n)} ${esc(d.n)}</button>`).join('')}</div>`)}
function sheetSrtMenu(){const m=srtGet();openSheet(`<div class="hd"><h2>⇅ ترتيب البطاقات</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="swl">${Object.entries(SRT).map(([k,v])=>`<button type="button" class="swr ${m===k?'on':''}" data-act="srt_pick" data-k="${k}"><span class="swi">${v[0]}</span><span class="swn">${v[1]}</span>${m===k?'<small>✓</small>':''}</button>`).join('')}</div>`)}
function sheetFlt(){const L=S.items.filter(i=>(!S.fieldF||i.field===S.fieldF)&&(!S.nbF||i.notebook===S.nbF)&&!(isVault(i)&&!VAULT.open)),fc={},sc={};L.forEach(i=>{if(i.form)fc[i.form]=(fc[i.form]||0)+1;const g=stageOf(i);sc[g]=(sc[g]||0)+1});
 openSheet(`<div class="hd"><h2>⚲ تصفية «${esc(S.nbF||S.fieldF||'كل الفوائد')}»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="sec"><span>الشكل</span></div><div class="chips"><button type="button" class="chip ${!S.formF?'on':''}" data-act="flt_set" data-k="form" data-v="">الكل</button>${Object.keys(FORMS).filter(k=>fc[k]).map(k=>`<button type="button" class="chip ${S.formF===k?'on':''}" data-act="flt_set" data-k="form" data-v="${esc(k)}">${FORMS[k][0]} ${esc(k)} <small>${fc[k]}</small></button>`).join('')||'<span class="muted" style="font-size:13px">لا أشكال محددة في هذا الرف</span>'}</div>
 <div class="sec"><span>مرحلة الفائدة</span></div><div class="chips"><button type="button" class="chip ${!S.stF?'on':''}" data-act="flt_set" data-k="st" data-v="">الكل</button>${STAGES.map(([k,n,e])=>`<button type="button" class="chip ${S.stF===k?'on':''}" data-act="flt_set" data-k="st" data-v="${k}">${e} ${n} <small>${sc[k]||0}</small></button>`).join('')}</div>
 ${ageFlt(L)}
 <button type="button" class="btn w" style="margin-top:14px" data-act="close">عرض ${S.items.filter(matches).length} بطاقة</button>`)}
/* سحب البطاقة لكشف أوامرها، والضغطة المطولة لمعاينتها (v2.05) */
let SWSWALLOW=0;
document.addEventListener('click',e=>{if(Date.now()-SWSWALLOW<450){e.preventDefault();e.stopPropagation();SWSWALLOW=0;return}const o=document.querySelector('.swp.open');if(o&&!e.target.closest('.swp.open .swa')){swClose(o);if(e.target.closest('.swp')===o){e.preventDefault();e.stopPropagation()}}},true);
function swClose(w){if(!w)return;const c=w.querySelector('.card.it');if(c){c.style.transition='transform .22s ease';c.style.transform=''}w.classList.remove('open','sl','sr')}
(()=>{let w=null,c=null,x0=0,y0=0,dx=0,ax='',lp=null,t0=0;
 const cancelLp=()=>{if(lp){clearTimeout(lp);lp=null}};
 document.addEventListener('touchstart',e=>{const card=e.target.closest&&e.target.closest('.swp>.card.it');if(!card||S.selMode||e.target.closest('button,a,.qib,input,textarea,[data-act=subj_go],[data-act=srcs]'))return;
  const o=document.querySelector('.swp.open');if(o&&o!==card.parentNode)swClose(o);
  w=card.parentNode;c=card;const t=e.touches[0];x0=t.clientX;y0=t.clientY;dx=0;ax='';t0=Date.now();c.style.transition='none';
  cancelLp();lp=setTimeout(()=>{lp=null;if(ax)return;SWSWALLOW=Date.now();try{navigator.vibrate&&navigator.vibrate(10)}catch(x){}sheetPeek(w.dataset.id);w=null;c=null},520)},{passive:true});
 document.addEventListener('touchmove',e=>{if(!c)return;const t=e.touches[0],mx=t.clientX-x0,my=t.clientY-y0;
  if(!ax){if(Math.abs(mx)<8&&Math.abs(my)<8)return;cancelLp();ax=Math.abs(mx)>Math.abs(my)*1.2?'x':'y';if(ax==='y'){c=null;w=null;return}}
  e.preventDefault();const base=w.classList.contains('open')?(w.classList.contains('sl')?-190:190):0;dx=Math.max(-220,Math.min(220,base+mx));c.style.transform=`translateX(${dx}px)`;w.classList.toggle('sl',dx<0);w.classList.toggle('sr',dx>0)},{passive:false});
 const end=()=>{cancelLp();if(!c||ax!=='x'){c=null;w=null;return}SWSWALLOW=Date.now();c.style.transition='transform .22s ease';
  if(Math.abs(dx)>64){c.style.transform=`translateX(${dx<0?-190:190}px)`;w.classList.add('open');try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}}else swClose(w);c=null;w=null};
 document.addEventListener('touchend',end);document.addEventListener('touchcancel',end)})();
function sheetPeek(id){const i=S.items.find(x=>x.id===id);if(!i)return;
 openSheet(`<div class="hd"><h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${icoH(i.icon)} ${esc(ttlOf(i)||'معاينة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="peek"><div class="pkx">${esc(mdPlain(bodyNoTitle(i)).trim()).replace(/\n/g,'<br>')}</div><div class="pkm">${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${subjOf(i).length?' · #'+subjOf(i).map(esc).join(' #'):''}</div></div>
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn w" style="flex:2" data-act="pk_open" data-id="${id}">فتح البطاقة</button><button class="btn g" style="flex:1" data-act="it_more" data-id="${id}">⋯ خيارات</button></div>`)}
function sheetItMore(id){const i=S.items.find(x=>x.id===id);if(!i)return;const r=(a,e,t,c)=>`<button type="button" class="swr${c?' dng':''}" data-act="${a}" data-id="${id}"><span class="swi">${e}</span><span class="swn">${t}</span></button>`;
 openSheet(`<div class="hd"><h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttlOf(i)||'البطاقة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="swl">${r('edit','✏️','تعديل')}${isVault(i)?'':r('mv_item','📂','نقل إلى رف آخر')}${isVault(i)||!S.aiOn||natOf(i)==='task'?'':i.lab&&i.lab.no&&i.lab.ev?r('lab_open','🧪','افتحها في المختبر (#'+i.lab.no+')'):r('lab_go','🧪','اختبرها في مختبر الأفكار')}${r('i_copy','⧉','نسخ')}${r('it_favm',i.fav?'★':'☆',i.fav?'إزالة من المفضلة':'إضافة إلى المفضلة')}${r('it_delm','🗑','حذف','d')}</div>`)}
function shActs(){Object.assign(A,{emp_all:()=>{const q=S.q;S.fieldF='';S.nbF='';S.topicF='';S.favV=false;S.q=q;render()},emp_clr:()=>{S.stF='';S.formF='';S.ageF='';render()},sh_find:()=>{scrollTo({top:0,behavior:'smooth'});setTimeout(()=>{const q=$('#q');if(q)q.focus()},350)},fav_open:()=>{S.tab='lib';S.favV=true;S.fieldF='';S.nbF='';S.topicF='';S.q='';S.inbox=null;S.sciShow=null;S.stF='';S.formF='';S.ageF='';S.subjF='';render();scrollTo(0,0)},fav_f:d=>{S.fieldF=d.f;render();scrollTo(0,0)},pk_open:d=>{closeSheet();setTimeout(()=>sheetItem(d.id),60)},it_favs:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.fav=!i.fav;i.updated=Date.now();save();render();toast(i.fav?'أُضيفت إلى المفضلة ★':'أُزيلت من المفضلة')},it_delm:d=>{closeSheet();setTimeout(()=>A.it_del(d),60)},it_more:d=>sheetItMore(d.id),it_favm:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.fav=!i.fav;i.updated=Date.now();save();closeSheet();render()},sh_switch:()=>sheetShSwitch(),sw_nb:d=>{closeSheet();S.favV=false;S.nbF=d.f;S.topicF='';S.q='';S.lim=40;render();scrollTo(0,0)},sw_lib:d=>{closeSheet();S.favV=false;S.fieldF=d.f;S.nbF='';S.topicF='';S.q='';S.lim=40;render();scrollTo(0,0)},
 srt_menu:()=>sheetSrtMenu(),srt_pick:d=>{PREFS.srt=Object.assign({},PREFS.srt||{},{[srtKey()]:d.k});prefsSave();closeSheet();render()},
 flt_open:()=>sheetFlt(),flt_set:d=>{if(d.k==='form')S.formF=d.v;else if(d.k==='age')S.ageF=d.v;else S.stF=d.v;render();sheetFlt()}})}
/* فهرس الحروف الجانبي على طريقة جهات الاتصال: انقر أو اسحب بإصبعك */
(()=>{let nav=null,last='';const bub=()=>{let b=document.getElementById('idxb');if(!b){b=document.createElement('div');b.id='idxb';b.setAttribute('aria-hidden','true');document.body.appendChild(b)}return b};
 const at=(x,y)=>{const r=nav.getBoundingClientRect();const el=document.elementFromPoint(r.left+r.width/2,Math.min(Math.max(y,r.top+2),r.bottom-2));return el&&el.closest?el.closest('.srtx a[data-h]'):null};
 const go=a=>{if(!a||a.dataset.h===last)return;last=a.dataset.h;nav.querySelectorAll('a.on').forEach(x=>x.classList.remove('on'));a.classList.add('on');const t=document.getElementById((nav.dataset.p||'srt-')+a.dataset.h);if(t)t.scrollIntoView({block:'start'});const b=bub();b.textContent=a.dataset.h;b.classList.add('on');try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}};
 const end=()=>{if(!nav)return;nav.classList.remove('act');nav=null;last='';setTimeout(()=>{if(!nav)bub().classList.remove('on')},350)};
 document.addEventListener('pointerdown',e=>{const n=e.target.closest&&e.target.closest('.srtx');if(!n)return;nav=n;n.classList.add('act');try{n.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();go(at(e.clientX,e.clientY))},{passive:false});
 document.addEventListener('pointermove',e=>{if(nav){e.preventDefault();go(at(e.clientX,e.clientY))}},{passive:false});
 ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,end));})();
function sheetShelfImg(){const f=S.fieldF,nb=S.nbF;if(!f||!nb)return;const cur=shImg(f,nb);
 const ps=[...new Set(S.items.filter(i=>i.field===f&&i.notebook===nb).flatMap(i=>(i.media||[]).filter(m=>m.k==='img'&&m.p).map(m=>m.p)))].slice(0,90);
 openSheet(`<div class="hd"><h2>🖼 صورة رف «${esc(nb)}»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${ps.length?`<p class="muted" style="margin:0 0 10px">اختر صورة من صور هذا الرف لتظهر شعاراً له.</p><div class="shgrid">${ps.map(p=>`<img class="${p===cur?'on':''}" data-sp="${esc(p)}" data-act="shimg_set" data-p="${esc(p)}" alt="">`).join('')}</div>`:'<p class="muted">لا صور في هذا الرف بعد.</p>'}
 ${cur?'<button class="btn w" data-act="shimg_set" data-p="" style="margin-top:12px">إزالة صورة الرف</button>':''}`);hydrate($('#sheet'))}
