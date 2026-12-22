/* ---------- ماسح المستندات (v2.23) ----------
   كاميرا حيّة تتعرّف على حواف المستند وترسمها، وتلتقط تلقائياً حين يثبت، ثم تقوّم المنظور
   وتوحّد الإضاءة وتزيل الظلال. البديل عند رفض الكاميرا: اختيار صورة ثم المعالجة نفسها.
   docScan() تعيد ملف JPEG أو null إن أُلغي. لا تُحفظ الصور في أي مكان. */
const DSC={};let DSC_BS=.46;
function dscOn(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}
function docScan(o){o=o||{};return new Promise(res=>{DSC.done=res;DSC.title=o.title||'ماسح المستندات';DSC.hint=o.hint||'';dscOpen()})}

/* ---- اكتشاف الحواف: عتبة أوتسو، فأكبر كتلة فاتحة، فغلافها المحدّب، فأكبر رباعي ---- */
function dscDetect(cv){let q=null,c=null;try{q=dscLines(cv)}catch(e){}try{c=dscDetectC(cv)}catch(e){}if(!q)return c;if(!c)return q;
 const aq=dscArea(q),ac=dscArea(c),cx=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,cy=(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4;return ac>aq&&ac<aq*2&&dscIn(c,[cx,cy])&&q.every(p=>dscIn(c,p,.03))?c:q}
function dscIn(Q,p,tol){tol=tol||0;let s=0;for(let i=0;i<4;i++){const a=Q[i],b=Q[(i+1)%4],cr=(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;if(cr/l<-tol)s|=1;if(cr/l>tol)s|=2}return s!==3}
function dscDetectC(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,N=w*h;
 const R=[],G=[],B=[];const sb=(x,y)=>{const j=(y*w+x)*4;R.push(d[j]);G.push(d[j+1]);B.push(d[j+2])};for(let x=0;x<w;x+=2){sb(x,0);sb(x,1);sb(x,h-1);sb(x,h-2)}for(let y=0;y<h;y+=2){sb(0,y);sb(1,y);sb(w-1,y);sb(w-2,y)}
 const md=A=>{A.sort((a,b)=>a-b);return A[A.length>>1]},br=md(R),bg=md(G),bb=md(B);
 const Dst=new Uint8Array(N),L=new Uint8Array(N);for(let i=0,j=0;i<N;i++,j+=4){Dst[i]=Math.min(255,(Math.abs(d[j]-br)+Math.abs(d[j+1]-bg)+Math.abs(d[j+2]-bb))/2);L[i]=(d[j]*77+d[j+1]*150+d[j+2]*29)>>8}
 const to=dscOtsu(Dst,N);return dscComp(Dst,w,h,Math.max(22,Math.min(60,to*.4)))||dscComp(L,w,h)}
function dscOtsu(V,N){const hist=new Uint32Array(256);for(let i=0;i<N;i++)hist[V[i]]++;let sum=0;for(let i=0;i<256;i++)sum+=i*hist[i];let sb=0,wb=0,best=0,t=128;for(let i=0;i<256;i++){wb+=hist[i];if(!wb)continue;const wf=N-wb;if(!wf)break;sb+=i*hist[i];const mb=sb/wb,mf=(sum-sb)/wf,v=wb*wf*(mb-mf)*(mb-mf);if(v>best){best=v;t=i}}return t}
function dscComp(V,w,h,tt){const N=w*h,t=tt||dscOtsu(V,N);
 const M=new Uint8Array(N);for(let i=0;i<N;i++)M[i]=V[i]>t?1:0;
 const lab=new Int32Array(N),st=new Int32Array(N);let bestL=0,bestN=0,cur=0;
 for(let s=0;s<N;s++){if(!M[s]||lab[s])continue;cur++;let sp=0,n=0;st[sp++]=s;lab[s]=cur;while(sp){const p=st[--sp];n++;const x=p%w,y=(p/w)|0;
   if(x>0&&M[p-1]&&!lab[p-1]){lab[p-1]=cur;st[sp++]=p-1}if(x<w-1&&M[p+1]&&!lab[p+1]){lab[p+1]=cur;st[sp++]=p+1}if(y>0&&M[p-w]&&!lab[p-w]){lab[p-w]=cur;st[sp++]=p-w}if(y<h-1&&M[p+w]&&!lab[p+w]){lab[p+w]=cur;st[sp++]=p+w}}
  if(n>bestN){bestN=n;bestL=cur}}
 if(bestN<N*.1||bestN>N*.96)return null;
 const P=[];for(let y=0;y<h;y++){let a=-1,b=-1;const r=y*w;for(let x=0;x<w;x++)if(lab[r+x]===bestL){if(a<0)a=x;b=x}if(a>=0){P.push([a,y]);if(b!==a)P.push([b,y])}}
 const H=dscHull(P);if(H.length<4)return null;
 let bq=null,ba=0;for(let k=0;k<12;k++){const th=k*Math.PI/24,q=[];for(let j=0;j<4;j++){const a=th+Math.PI/4+j*Math.PI/2,cx=Math.cos(a),cy=Math.sin(a);let m=-1e9,mp=null;for(const p of H){const v=p[0]*cx+p[1]*cy;if(v>m){m=v;mp=p}}q.push(mp)}const ar=dscArea(q);if(ar>ba){ba=ar;bq=q}}
 if(!bq||ba<N*.1||dscArea(H)>ba*1.25)return null;const Q=dscOrder(bq.map(p=>[(p[0]+.5)/w,(p[1]+.5)/h]));return dscValid(Q)?Q:null}
function dscHull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
 for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}lo.pop();up.pop();return lo.concat(up)}
function dscArea(q){let a=0;for(let i=0;i<q.length;i++){const [x1,y1]=q[i],[x2,y2]=q[(i+1)%q.length];a+=x1*y2-x2*y1}return Math.abs(a)/2}
function dscOrder(q){const cx=q.reduce((a,p)=>a+p[0],0)/4,cy=q.reduce((a,p)=>a+p[1],0)/4;const s=q.slice().sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx));let k=0,m=9;s.forEach((p,i)=>{if(p[0]+p[1]<m){m=p[0]+p[1];k=i}});return s.slice(k).concat(s.slice(0,k))}
function dscValid(q){if(!q||q.length!==4||q.some(p=>!p))return false;for(let i=0;i<4;i++){const a=q[(i+3)%4],b=q[i],c=q[(i+1)%4],v1=[a[0]-b[0],a[1]-b[1]],v2=[c[0]-b[0],c[1]-b[1]],n=Math.hypot(...v1)*Math.hypot(...v2);if(!n)return false;const ang=Math.acos(Math.max(-1,Math.min(1,(v1[0]*v2[0]+v1[1]*v2[1])/n)))*180/Math.PI;if(ang<45||ang>135)return false}return dscArea(q)>.1}

/* ---- ضبط الإضاءة: تقدير خلفية الورق بشبكة قِمم منعّمة، ثم القسمة عليها ---- */
function dscLight(src,mode){const W=src.width,H=src.height,o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d');x.drawImage(src,0,0);if(mode==='orig')return o;
 const im=x.getImageData(0,0,W,H),d=im.data,b=Math.max(12,Math.round(Math.max(W,H)/40)),gw=Math.ceil(W/b),gh=Math.ceil(H/b);let G=new Float32Array(gw*gh);
 for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const h0=new Uint16Array(64);let n=0;for(let y=gy*b;y<Math.min(H,gy*b+b);y+=2)for(let xx=gx*b;xx<Math.min(W,gx*b+b);xx+=2){const j=(y*W+xx)*4;h0[(d[j]*77+d[j+1]*150+d[j+2]*29)>>10]++;n++}
  let c=0,v=63;const lim=n*.1;while(v>0&&(c+=h0[v])<lim)v--;G[gy*gw+gx]=v*4+2}
 const mx=A=>{const R=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let xx=0;xx<gw;xx++){let m=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,x2=xx+dx;if(yy>=0&&yy<gh&&x2>=0&&x2<gw)m=Math.max(m,A[yy*gw+x2])}R[y*gw+xx]=m}return R};
 const bl=A=>{const R=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let xx=0;xx<gw;xx++){let s=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,x2=xx+dx;if(yy>=0&&yy<gh&&x2>=0&&x2<gw){s+=A[yy*gw+x2];n++}}R[y*gw+xx]=s/n}return R};
 G=mx(mx(G));{const S2=Array.from(G).sort((a,b)=>a-b),gw9=S2[Math.floor(S2.length*.9)]||255,fl=Math.max(80,gw9*.62);for(let i=0;i<G.length;i++)G[i]=Math.max(fl,G[i])}G=bl(bl(G));
 for(let y=0;y<H;y++){const fy=Math.min(gh-1,Math.max(0,(y-b/2)/b)),y0=fy|0,y1=Math.min(gh-1,y0+1),ty=fy-y0;
  for(let xx=0;xx<W;xx++){const fx=Math.min(gw-1,Math.max(0,(xx-b/2)/b)),x0=fx|0,x1=Math.min(gw-1,x0+1),tx=fx-x0;
   const bg=(G[y0*gw+x0]*(1-tx)+G[y0*gw+x1]*tx)*(1-ty)+(G[y1*gw+x0]*(1-tx)+G[y1*gw+x1]*tx)*ty,j=(y*W+xx)*4,k=255/bg;
   if(mode==='bw'){const l=((d[j]*77+d[j+1]*150+d[j+2]*29)>>8)*k;let v=(l-95)*255/(215-95);v=v<0?0:v>255?255:v;d[j]=d[j+1]=d[j+2]=v}
   else for(let c=0;c<3;c++){let v=d[j+c]*k;v=(v-22)*1.12;d[j+c]=v<0?0:v>255?255:v}}}
 x.putImageData(im,0,0);return o}

/* ---- الواجهة ---- */
function dscOpen(){dscClose(true);const el=document.createElement('div');el.id='dsc';el.setAttribute('dir','rtl');DSC.auto=localStorage.getItem('dscAuto')!=='0';
 el.innerHTML=`<div class="dsct"><button class="dscb" data-dsc="x" aria-label="إغلاق">✕</button><b>${esc(DSC.title)}</b><button class="dscb dsca ${DSC.auto?'on':''}" data-dsc="auto">${DSC.auto?'⚡ تلقائي':'✋ يدوي'}</button></div>
 <div class="dscv"><video playsinline muted autoplay></video><canvas class="dsco"></canvas></div>
 <div class="dsch">${DSC.hint?esc(DSC.hint)+' · ':''}ضع المستند على سطح داكن</div>
 <div class="dscf"><button class="dscb" data-dsc="gal" aria-label="من الصور">🖼</button><button class="dscs" data-dsc="shot" aria-label="التقاط"><i></i></button><button class="dscb" data-dsc="torch" hidden aria-label="الفلاش">🔦</button></div>`;
 document.body.appendChild(el);el.addEventListener('click',dscClick);DSC.el=el;DSC.q=null;DSC.stab=0;DSC.live=true;dscCam()}
async function dscCam(){const v=DSC.el.querySelector('video');if(!dscOn()){dscPick();return}
 try{DSC.st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:2560},height:{ideal:1920}},audio:false})}catch(e){dscHint('لم يُسمح بالكاميرا، اختر صورة بدلاً منها');setTimeout(dscPick,400);return}
 if(!DSC.el){DSC.st.getTracks().forEach(t=>t.stop());return}v.srcObject=DSC.st;try{await v.play()}catch(e){}
 const tr=DSC.st.getVideoTracks()[0];try{const c=tr.getCapabilities&&tr.getCapabilities();if(c&&c.torch)DSC.el.querySelector('[data-dsc=torch]').hidden=false}catch(e){}
 DSC.sm=document.createElement('canvas');dscLoop()}
function dscRect(){const v=DSC.el.querySelector('video'),r=v.getBoundingClientRect(),vw=v.videoWidth,vh=v.videoHeight;if(!vw)return null;const k=Math.min(r.width/vw,r.height/vh),w=vw*k,h=vh*k;return {x:(r.width-w)/2,y:(r.height-h)/2,w,h,W:r.width,H:r.height}}
function dscLoop(){if(!DSC.el||!DSC.live)return;const v=DSC.el.querySelector('video');
 if(v.videoWidth){const s=DSC.sm,k=320/Math.max(v.videoWidth,v.videoHeight);s.width=Math.round(v.videoWidth*k);s.height=Math.round(v.videoHeight*k);s.getContext('2d',{willReadFrequently:true}).drawImage(v,0,0,s.width,s.height);
  let q=null;try{q=dscDetect(s)}catch(e){}
  if(q&&DSC.q){const mv=Math.max(...q.map((p,i)=>Math.hypot(p[0]-DSC.q[i][0],p[1]-DSC.q[i][1])));DSC.stab=mv<.02?DSC.stab+1:0;DSC.q=q.map((p,i)=>[DSC.q[i][0]*.5+p[0]*.5,DSC.q[i][1]*.5+p[1]*.5])}else{DSC.q=q;DSC.stab=0;DSC.miss=q?0:(DSC.miss||0)+1}
  dscDraw();const need=10;
  if(DSC.q&&DSC.auto&&DSC.stab>=need){dscShot();return}
  dscHint(!DSC.q?'قرّب المستند حتى تظهر حوافه كاملة':DSC.auto?(DSC.stab>3?'ثبّت الجوال… يلتقط الآن':'وجدت المستند، ثبّت الجوال'):'وجدت المستند، اضغط للالتقاط')}
 DSC.raf=setTimeout(dscLoop,90)}
function dscDraw(){const c=DSC.el&&DSC.el.querySelector('.dsco');if(!c)return;const R=dscRect();if(!R)return;const dpr=devicePixelRatio||1;if(c.width!==Math.round(R.W*dpr)){c.width=Math.round(R.W*dpr);c.height=Math.round(R.H*dpr)}
 const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,R.W,R.H);if(!DSC.q)return;const P=DSC.q.map(([u,v])=>[R.x+u*R.w,R.y+v*R.h]),ok=DSC.stab>3;
 x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle=ok?'rgba(34,197,94,.22)':'rgba(56,189,248,.18)';x.fill();x.lineWidth=3;x.strokeStyle=ok?'#22c55e':'#38bdf8';x.stroke();
 P.forEach(p=>{x.beginPath();x.arc(p[0],p[1],7,0,7);x.fillStyle='#fff';x.fill()})}
function dscHint(t){const h=DSC.el&&DSC.el.querySelector('.dsch');if(h&&h.textContent!==t)h.textContent=t}
function dscStop(){DSC.live=false;clearTimeout(DSC.raf);if(DSC.st){DSC.st.getTracks().forEach(t=>t.stop());DSC.st=null}}
function dscClose(silent){dscStop();if(DSC.el){DSC.el.remove();DSC.el=null}if(!silent&&DSC.done){const f=DSC.done;DSC.done=null;f(null)}}
function dscShot(){const v=DSC.el.querySelector('video');if(!v.videoWidth){toast('الكاميرا لم تجهز بعد');return}const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
 const q=DSC.q;dscStop();try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}DSC.el.classList.add('flash');setTimeout(()=>DSC.el&&DSC.el.classList.remove('flash'),250);dscEdit(c,q,!q)}
function dscPick(){let i=$('#dsc_in');if(!i){i=document.createElement('input');i.type='file';i.id='dsc_in';i.accept='image/*';i.hidden=true;document.body.appendChild(i)}i.value='';
 i.onchange=async()=>{const f=i.files[0];if(!f){return}try{const src=await invLoadImg(f),c=invCanvas(src,2600),s=invCanvas(c,320);let q=null;try{q=dscDetect(s)}catch(e){}dscStop();if(!DSC.el)dscOpen0();dscEdit(c,q,!q)}catch(e){toast('تعذّر فتح الصورة')}};i.click()}
function dscOpen0(){const el=document.createElement('div');el.id='dsc';el.setAttribute('dir','rtl');document.body.appendChild(el);el.addEventListener('click',dscClick);DSC.el=el}
/* ---- النتيجة: صورة مقوّمة بإضاءة مضبوطة، مع تعديل الحواف والمرشّحات ---- */
function dscEdit(full,q,manual){DSC.full=full;DSC.cq=q||[[.06,.06],[.94,.06],[.94,.94],[.06,.94]];DSC.mode=DSC.mode||'enh';DSC.rot=0;if(manual){dscCorners();return}dscResult()}
function dscRender(){const f=DSC.full;let w=null;try{w=invWarp(f,DSC.cq)}catch(e){}let c=w||invCanvas(f,2400);if(Math.max(c.width,c.height)>2400)c=invCanvas(c,2400);
 if(DSC.rot){const r=document.createElement('canvas'),t=DSC.rot%2;r.width=t?c.height:c.width;r.height=t?c.width:c.height;const x=r.getContext('2d');x.translate(r.width/2,r.height/2);x.rotate(DSC.rot*Math.PI/2);x.drawImage(c,-c.width/2,-c.height/2);c=r}
 DSC.base=c;DSC.out=dscLight(c,DSC.mode)}
function dscResult(){dscRender();const u=DSC.out.toDataURL('image/jpeg',.8);
 DSC.el.innerHTML=`<div class="dsct"><button class="dscb" data-dsc="x" aria-label="إغلاق">✕</button><b>${esc(DSC.title)}</b><button class="dscb" data-dsc="rot" aria-label="تدوير">⟳</button></div>
 <div class="dscr"><img src="${u}" alt="المستند بعد المعالجة"></div>
 <div class="dscm">${[['enh','✨ محسّن'],['bw','⚫ أبيض وأسود'],['orig','🖼 بدون تحسين']].map(([k,t])=>`<button class="${DSC.mode===k?'on':''}" data-dsc="mode" data-m="${k}">${t}</button>`).join('')}</div>
 <div class="dscf res"><button class="dscg" data-dsc="again">↺ إعادة</button><button class="dscg" data-dsc="edge">✂️ الحواف</button><button class="dscu" data-dsc="use">✓ استخدم</button></div>`}
function dscCorners(){const u=invCanvas(DSC.full,1400).toDataURL('image/jpeg',.8);
 DSC.el.innerHTML=`<div class="dsct"><button class="dscb" data-dsc="x" aria-label="إغلاق">✕</button><b>اسحب الزوايا على حواف المستند</b><span></span></div>
 <div class="dscv dsce"><img src="${u}" alt=""><canvas class="dsco"></canvas>${[0,1,2,3].map(i=>`<i class="dsck" data-i="${i}"></i>`).join('')}</div>
 <div class="dscf res"><button class="dscg" data-dsc="again">↺ إعادة</button><button class="dscu" data-dsc="edok">✓ تم</button></div>`;
 const box=DSC.el.querySelector('.dsce'),img=box.querySelector('img');const place=()=>{const r=box.getBoundingClientRect(),iw=DSC.full.width,ih=DSC.full.height,k=Math.min(r.width/iw,r.height/ih),w=iw*k,h=ih*k,ox=(r.width-w)/2,oy=(r.height-h)/2;DSC.er={ox,oy,w,h};
  box.querySelectorAll('.dsck').forEach(el=>{const p=DSC.cq[+el.dataset.i];el.style.left=(ox+p[0]*w)+'px';el.style.top=(oy+p[1]*h)+'px'});
  const c=box.querySelector('.dsco'),dpr=devicePixelRatio||1;c.width=r.width*dpr;c.height=r.height*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,r.width,r.height);x.beginPath();DSC.cq.forEach((p,i)=>{const X=ox+p[0]*w,Y=oy+p[1]*h;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.fillStyle='rgba(56,189,248,.16)';x.fill();x.lineWidth=2.5;x.strokeStyle='#38bdf8';x.stroke()};
 if(img.complete)place();else img.onload=place;
 box.querySelectorAll('.dsck').forEach(el=>{el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);const mv=ev=>{const r=box.getBoundingClientRect(),E=DSC.er;DSC.cq[+el.dataset.i]=[Math.max(0,Math.min(1,(ev.clientX-r.left-E.ox)/E.w)),Math.max(0,Math.min(1,(ev.clientY-r.top-E.oy)/E.h))];place()};
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up)};el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up)})})}
function dscClick(e){const b=e.target.closest('[data-dsc]');if(!b)return;const k=b.dataset.dsc;
 if(k==='x')dscClose();else if(k==='shot'){if(DSC.live)dscShot()}else if(k==='gal'){dscStop();dscPick()}
 else if(k==='auto'){DSC.auto=!DSC.auto;try{localStorage.setItem('dscAuto',DSC.auto?'1':'0')}catch(er){}b.classList.toggle('on',DSC.auto);b.textContent=DSC.auto?'⚡ تلقائي':'✋ يدوي';DSC.stab=0}
 else if(k==='torch'){const t=DSC.st&&DSC.st.getVideoTracks()[0];if(t){DSC.torch=!DSC.torch;t.applyConstraints({advanced:[{torch:DSC.torch}]}).catch(()=>{})}}
 else if(k==='mode'){DSC.mode=b.dataset.m;dscResult()}else if(k==='rot'){DSC.rot=(DSC.rot+1)%4;dscResult()}
 else if(k==='edge')dscCorners();else if(k==='edok'){if(!dscValid(DSC.cq)&&dscArea(DSC.cq)<.05){toast('الزوايا غير صحيحة');return}dscResult()}
 else if(k==='again'){const t=DSC.title,h=DSC.hint,f=DSC.done;DSC.done=null;dscClose(true);DSC.done=f;DSC.title=t;DSC.hint=h;dscOpen()}
 else if(k==='use'){DSC.out.toBlob(bl=>{const f=DSC.done;DSC.done=null;dscClose(true);DSC.full=DSC.base=DSC.out=null;f&&f(bl?new File([bl],'scan.jpg',{type:'image/jpeg'}):null)},'image/jpeg',.9)}}

/* ---- الاكتشاف بالخطوط: تدرّج سوبل، فتحويل هاف، فأفضل رباعي تدعمه الحواف ---- */
function dscLines(cv){const w=cv.width,h=cv.height,N=w*h,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,g=new Float32Array(N),b=new Float32Array(N);
 for(let i=0,j=0;i<N;i++,j+=4)g[i]=d[j]*.299+d[j+1]*.587+d[j+2]*.114;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,n=0;for(let k=-2;k<=2;k++){const xx=x+k;if(xx>=0&&xx<w){const wt=3-Math.abs(k);s+=g[y*w+xx]*wt;n+=wt}}b[y*w+x]=s/n}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let s=0,n=0;for(let k=-2;k<=2;k++){const yy=y+k;if(yy>=0&&yy<h){const wt=3-Math.abs(k);s+=b[yy*w+x]*wt;n+=wt}}g[y*w+x]=s/n}
 const mg=new Float32Array(N),an=new Float32Array(N);let mx=0;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,gx=g[i-w+1]+2*g[i+1]+g[i+w+1]-g[i-w-1]-2*g[i-1]-g[i+w-1],gy=g[i+w-1]+2*g[i+w]+g[i+w+1]-g[i-w-1]-2*g[i-w]-g[i-w+1],m=Math.hypot(gx,gy);mg[i]=m;an[i]=Math.atan2(gy,gx);if(m>mx)mx=m}
 if(mx<20)return null;const hs=new Uint32Array(64);for(let i=0;i<N;i++)hs[Math.min(63,(mg[i]/mx*64)|0)]++;let c=0,k=63;while(k>0&&(c+=hs[k])<N*.09)k--;const th=Math.max(mx*.08,k/64*mx);
 const E=new Uint8Array(N);const pts=[];for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(mg[i]<th)continue;const a=an[i],dx=Math.round(Math.cos(a)),dy=Math.round(Math.sin(a));if(mg[i]>=mg[i+dy*w+dx]&&mg[i]>=mg[i-dy*w-dx]){E[i]=1;pts.push(x,y,a)}}
 const ED=new Uint8Array(N);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(E[i]){ED[i]=ED[i-1]=ED[i+1]=ED[i-w]=ED[i+w]=1}}
 const NT=90,diag=Math.ceil(Math.hypot(w,h)),NR=2*diag+1,acc=new Uint16Array(NT*NR),CS=[],SN=[];for(let t=0;t<NT;t++){CS.push(Math.cos(t*Math.PI/NT));SN.push(Math.sin(t*Math.PI/NT))}
 for(let p=0;p<pts.length;p+=3){const x=pts[p],y=pts[p+1];let a=pts[p+2];if(a<0)a+=Math.PI;if(a>=Math.PI)a-=Math.PI;const tc=Math.round(a/Math.PI*NT);for(let dt=-1;dt<=1;dt++){const t=((tc+dt)%NT+NT)%NT;const r=Math.round(x*CS[t]+y*SN[t])+diag;acc[t*NR+r]++}}
 const L=[];const used=new Uint8Array(NT*NR);for(let n=0;n<20;n++){let bv=0,bi=-1;for(let i=0;i<acc.length;i++)if(!used[i]&&acc[i]>bv){bv=acc[i];bi=i}if(bi<0||bv<Math.min(w,h)*.12)break;const t=(bi/NR)|0,r=bi%NR-diag;L.push({t,r,v:bv});
  for(let dt=-6;dt<=6;dt++)for(let dr=-12;dr<=12;dr++){const tt=t+dt,rr=bi%NR+dr;const t2=((tt%NT)+NT)%NT,r2=tt<0||tt>=NT?2*diag-rr:rr;if(r2>=0&&r2<NR)used[t2*NR+r2]=1}}
 const BD=[{t:0,r:1,b:1},{t:0,r:w-2,b:1},{t:NT/2,r:1,b:1},{t:NT/2,r:h-2,b:1}];const AL=L.concat(BD);
 const ang=l=>l.t*180/NT,isH=l=>{const a=ang(l);return a>45&&a<135};const Hs=AL.filter(isH),Vs=AL.filter(l=>!isH(l));
 const X=(l1,l2)=>{const a1=CS[l1.t],b1=SN[l1.t],a2=CS[l2.t],b2=SN[l2.t],D=a1*b2-a2*b1;if(Math.abs(D)<1e-3)return null;return [(l1.r*b2-l2.r*b1)/D,(a1*l2.r-a2*l1.r)/D]};
 const sup=(p,q,l)=>{let ok=0;const n=36;for(let i=1;i<n;i++){const x=Math.round(p[0]+(q[0]-p[0])*i/n),y=Math.round(p[1]+(q[1]-p[1])*i/n);if(x>=0&&y>=0&&x<w&&y<h&&ED[y*w+x])ok++}return ok/(n-1)};
 let best=null,bs=0;
 for(let i=0;i<Hs.length;i++)for(let j=i+1;j<Hs.length;j++){let h1=Hs[i],h2=Hs[j];if(Math.abs(ang(h1)-ang(h2))>25)continue;
  for(let k=0;k<Vs.length;k++)for(let m=k+1;m<Vs.length;m++){let v1=Vs[k],v2=Vs[m];const a1=ang(v1)>90?ang(v1)-180:ang(v1),a2=ang(v2)>90?ang(v2)-180:ang(v2);if(Math.abs(a1-a2)>25)continue;
   if(h1.b&&h2.b&&v1.b&&v2.b)continue;const P=[X(h1,v1),X(h1,v2),X(h2,v2),X(h2,v1)];if(P.some(p=>!p||p[0]<-3||p[1]<-3||p[0]>w+2||p[1]>h+2))continue;
   const Ls=[h1,v2,h2,v1],S=[sup(P[0],P[1],h1),sup(P[1],P[2],v2),sup(P[2],P[3],h2),sup(P[3],P[0],v1)].filter((v,i)=>!Ls[i].b),nb=4-S.length;if(S.length<2)continue;const mn=Math.min(...S),me=S.reduce((a,v)=>a+v,0)/S.length;if(mn<.5)continue;
   const ar=dscArea(P)/N;if(ar<.12||ar>.97)continue;const cx=(P[0][0]+P[1][0]+P[2][0]+P[3][0])/4/w-.5,cy=(P[0][1]+P[1][1]+P[2][1]+P[3][1])/4/h-.5,ctr=1-Math.min(.85,Math.hypot(cx,cy)*2);const ct=dscCtr(g,w,h,P);const sc=(me*.6+mn*.4)*(.45+.55*Math.sqrt(ar))*(1-nb*.2)*ctr*(.4+Math.min(1,ct/60)*.6);if(sc>bs){bs=sc;best=P}}}
 if(!best)return null;const Q=dscOrder(best.map(p=>[Math.max(0,Math.min(1,p[0]/w)),Math.max(0,Math.min(1,p[1]/h))]));return dscValid(Q)?Q:null}
function dscCtr(g,w,h,P){const cx=(P[0][0]+P[1][0]+P[2][0]+P[3][0])/4,cy=(P[0][1]+P[1][1]+P[2][1]+P[3][1])/4;let si=0,ni=0,so=0,no=0;
 for(let k=0;k<4;k++){const a=P[k],b=P[(k+1)%4];for(let i=1;i<12;i++){const x=a[0]+(b[0]-a[0])*i/12,y=a[1]+(b[1]-a[1])*i/12,dx=cx-x,dy=cy-y,l=Math.hypot(dx,dy)||1;
  const xi=Math.round(x+dx/l*4),yi=Math.round(y+dy/l*4),xo=Math.round(x-dx/l*4),yo=Math.round(y-dy/l*4);if(xi>=0&&yi>=0&&xi<w&&yi<h){si+=g[yi*w+xi];ni++}if(xo>=0&&yo>=0&&xo<w&&yo<h){so+=g[yo*w+xo];no++}}}
 if(!ni)return 0;if(!no)return 60;return Math.abs(si/ni-so/no)}
