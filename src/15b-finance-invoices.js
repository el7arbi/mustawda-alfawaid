/* ---------- الإدارة المالية: أرشيف الفواتير (v2.11) ----------
   كل فاتورة بطاقة مقفلة في «المكتبة الشخصية ← المالية والتركة ← الفواتير»، وفهرسها في PREFS.fin.invs.
   الصورة تُقصّ وتُقوَّم بزوايا يحدّدها الذكاء، ويُرفع تباينها، ويُفحص وضوحها قبل الحفظ. */
const INV_TP='الفواتير';
const INV_K=[['dev','أجهزة وإلكترونيات','💻'],['home','أثاث وتجهيز البيت','🛋'],['fix','صيانة وإصلاحات','🔧'],['edu','تعليم ودراسة','🎓'],['health','صحة وعلاج','🩺'],['travel','سفر','🧳'],['car','السيارة','🚗'],['power','كهرباء وماء','⚡'],['tel','اتصالات وإنترنت','📱'],['bills','فواتير وخدمات','💡'],['cloth','ملابس','👕'],['gov','رسوم حكومية','🏛'],['oth','أخرى','📦']];
const INV_FROM_CAT={'السيارة':'car','أثاث وأجهزة منزلية':'home','رسوم ومعاملات':'gov','صيانة وإصلاحات':'fix','تعليم':'edu','صحة':'health','ترفيه وسفر':'travel','وقود ومواصلات':'car','فواتير وخدمات':'bills','كهرباء وماء':'power','اتصالات وإنترنت':'tel','غاز':'bills','ملابس وتسوق':'cloth','سكن وإيجار':'home'};
const INV_ASK_CATS=['السيارة','أثاث وأجهزة منزلية','صيانة وإصلاحات','تعليم','صحة','ترفيه وسفر','ملابس وتسوق','سكن وإيجار'];
const INV_SKIP_CATS=['عمالة منزلية','صدقات وزكاة','أبناء وأسرة','اشتراكات','طعام ومطاعم','بقالة وسوبرماركت'];
function invK(k){return INV_K.find(x=>x[0]===k)||INV_K[INV_K.length-1]}
function invIdx(){const F=finSet();if(!Array.isArray(F.invs))F.invs=[];return F.invs}
function invNeeds(tx){if(!tx||tx.kind!=='out'||(tx.meta&&tx.meta.inv))return false;if(INV_SKIP_CATS.includes(tx.cat)&&tx.amount<200)return false;if(['عمالة منزلية','صدقات وزكاة','أبناء وأسرة'].includes(tx.cat))return false;return INV_ASK_CATS.includes(tx.cat)||tx.amount>=200}
function invWait(){return FIN.tx.filter(x=>x.meta&&x.meta.invLater&&!x.meta.inv)}
function invAfter(tx){if(!VAULT.open||!tx)return;const f=FIN.rcFile&&Date.now()-(FIN.rcAt||0)<6e5?FIN.rcFile:null;FIN.rcFile=null;if(f&&tx.kind==='out'){setTimeout(()=>invFromFile(f,{txId:tx.id,src:'صورة الإيصال'}),350);return}if(invNeeds(tx))setTimeout(()=>sheetInvAsk(tx.id),350)}

/* ---- معالجة الصورة: قصّ وتقويم، وتباين، وفحص اهتزاز ---- */
async function invLoadImg(f){try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){}return await new Promise((ok,no)=>{const u=URL.createObjectURL(f);const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error('تعذّر فتح الصورة'));im.src=u})}
function invCanvas(src,max){const W=src.width||src.naturalWidth,H=src.height||src.naturalHeight,k=Math.min(1,max/Math.max(W,H));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(W*k));c.height=Math.max(1,Math.round(H*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0,c.width,c.height);return c}
function invBlur(c){const s=invCanvas(c,640),d=s.getContext('2d').getImageData(0,0,s.width,s.height).data,w=s.width,h=s.height,g=new Float32Array(w*h);for(let i=0;i<w*h;i++)g[i]=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];let m=0,m2=0,n=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,l=4*g[i]-g[i-1]-g[i+1]-g[i-w]-g[i+w];m+=l;m2+=l*l;n++}if(!n)return 999;m/=n;return m2/n-m*m}
function invQuadOk(q){if(!Array.isArray(q)||q.length!==4)return false;let a=0;for(let i=0;i<4;i++){const [x1,y1]=q[i],[x2,y2]=q[(i+1)%4];a+=x1*y2-x2*y1}a=Math.abs(a)/2;const full=q[0][0]<.03&&q[0][1]<.03&&q[2][0]>.97&&q[2][1]>.97;return a>.15&&a<.99&&!full&&q[1][0]>q[0][0]&&q[2][1]>q[1][1]&&q[2][0]>q[3][0]&&q[3][1]>q[0][1]}
function invHomo(src,dst){const A=[],B=[];for(let i=0;i<4;i++){const [x,y]=dst[i],[u,v]=src[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);B.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);B.push(v)}
 for(let i=0;i<8;i++){let p=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[B[i],B[p]]=[B[p],B[i]];for(let r=0;r<8;r++){if(r===i)continue;const f=A[r][i]/A[i][i];for(let k=i;k<8;k++)A[r][k]-=f*A[i][k];B[r]-=f*B[i]}}return B.map((b,i)=>b/A[i][i])}
function invWarp(c,cn){const W=c.width,H=c.height,P=cn.map(([u,v])=>[u*W,v*H]),dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let w=Math.round((dd(P[0],P[1])+dd(P[3],P[2]))/2),h=Math.round((dd(P[0],P[3])+dd(P[1],P[2]))/2);if(w<200||h<200)return null;const k=Math.min(1,2400/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
 const T=invHomo(P,[[0,0],[w,0],[w,h],[0,h]]),sd=c.getContext('2d').getImageData(0,0,W,H).data,o=document.createElement('canvas');o.width=w;o.height=h;const ox=o.getContext('2d'),od=ox.createImageData(w,h),D=od.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const z=T[6]*x+T[7]*y+1,u=(T[0]*x+T[1]*y+T[2])/z,v=(T[3]*x+T[4]*y+T[5])/z,o4=(y*w+x)*4;D[o4+3]=255;if(!(u>=0&&v>=0&&u<W-1&&v<H-1)){D[o4]=D[o4+1]=D[o4+2]=255;continue}const x0=u|0,y0=v|0,fx=u-x0,fy=v-y0,i00=(y0*W+x0)*4,i10=i00+4,i01=i00+W*4,i11=i01+4;for(let ch=0;ch<3;ch++)D[o4+ch]=(sd[i00+ch]*(1-fx)+sd[i10+ch]*fx)*(1-fy)+(sd[i01+ch]*(1-fx)+sd[i11+ch]*fx)*fy}
 ox.putImageData(od,0,0);return o}
function invEnhance(c){const x=c.getContext('2d'),im=x.getImageData(0,0,c.width,c.height),d=im.data,hist=new Uint32Array(256);for(let i=0;i<d.length;i+=4)hist[(d[i]*77+d[i+1]*150+d[i+2]*29)>>8]++;const N=d.length/4;let lo=0,hi=255,a=0;while(lo<254&&(a+=hist[lo])<N*.01)lo++;a=0;while(hi>1&&(a+=hist[hi])<N*.03)hi--;if(hi-lo<40)return c;const lut=new Uint8ClampedArray(256);for(let v=0;v<256;v++){const t=Math.min(1,Math.max(0,(v-lo)/(hi-lo)));lut[v]=255*Math.pow(t,.92)}for(let i=0;i<d.length;i+=4){d[i]=lut[d[i]];d[i+1]=lut[d[i+1]];d[i+2]=lut[d[i+2]]}x.putImageData(im,0,0);return c}
const invBlob=(c,q)=>new Promise(r=>c.toBlob(r,'image/jpeg',q||.92));
const invB64=f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});
async function invProcess(f,mx){const mo=mx?{multi:1,cats:mx}:{};const isPdf=f.type==='application/pdf'||/\.pdf$/i.test(f.name||'');const kinds=INV_K.map(k=>k[0]+'='+k[1]);
 if(isPdf){if(f.size>20*1024*1024)throw new Error('الملف أكبر من 20 ميجابايت');let ai=null;if(S.aiOn){if(f.size<=3*1024*1024){try{ai=await aiJ('invx',{pdf:await invB64(f),kinds,today:finToday(),...mo})}catch(e){ai={err:e.message||'تعذّرت القراءة'}}}else ai={err:'الملف كبير على القراءة الآلية، أكمل البيانات بنفسك'}}
  if(mx&&ai&&ai.doc==='txs')return {txs:ai.txs||[],ai};
  return {pdf:true,blob:f,name:(f.name||'فاتورة.pdf').slice(0,80),ai}}
 const src=await invLoadImg(f),full=invCanvas(src,3000),blur=invBlur(full);let ai=null;
 if(S.aiOn){try{ai=await aiJ('invx',{img:invCanvas(full,mx&&full.height>full.width*1.8?2200:1600).toDataURL('image/jpeg',.85),kinds,today:finToday(),...mo})}catch(e){ai={err:e.message||'تعذّرت القراءة'}}}
 if(mx&&ai&&ai.doc==='txs')return {txs:ai.txs||[],ai};
 const warped=ai&&ai.corners&&invQuadOk(ai.corners)?invWarp(full,ai.corners):null;
 const orig=await invBlob(invCanvas(full,2400),.9),enh=await invBlob(invEnhance(warped||invCanvas(full,2400)),.92);
 return {pdf:false,orig,enh,warped:!!warped,blur,name:(f.name||'فاتورة.jpg').slice(0,80),ai,use:'enh'}}
async function invFromFile(f,o){o=o||{};openSheet(`<div class="hd"><h2>🧾 فاتورة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote">⏳ أقرأ الفاتورة وأقصّها وأحسّن وضوحها…</div>`);
 try{const D=await invProcess(f);Object.assign(D,o);FIN.invD=D;sheetInvForm()}catch(e){toast(e.message||'تعذّرت المعالجة');closeSheet()}}

/* ---- السؤال بعد الشراء ---- */
function sheetInvAsk(id){const x=FIN.tx.find(t=>t.id===id);if(!x)return;FIN.invTx=id;FIN.invD=null;
 openSheet(`<div class="hd"><h2>🧾 عندك فاتورة؟</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote">${esc(x.note||x.cat)} · <b>${finFmt(x.amount)}</b><br>احفظ نسخة واضحة منها في أرشيف الفواتير، لتجدها عند الحاجة.</p>
 <div class="invq"><button class="btn" data-act="inv_pick" data-c="1">📷 صوّرها الآن</button><button class="btn g" data-act="inv_pick">📎 أرفق صورة أو PDF</button></div>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn g" style="flex:1" data-act="inv_later" data-id="${id}">⏰ لاحقاً</button><button class="btn g" style="flex:1" data-act="inv_none" data-id="${id}">✕ بلا فاتورة</button></div>`)}
function invPick(cam,o){if(cam){docScan({title:'صوّر الفاتورة'}).then(f=>{if(f)invFromFile(f,o)});return}let i=$('#inv_in');if(!i){i=document.createElement('input');i.type='file';i.id='inv_in';i.hidden=true;document.body.appendChild(i)}i.accept=cam?'image/*':'image/*,application/pdf';if(cam)i.setAttribute('capture','environment');else i.removeAttribute('capture');i.value='';i.onchange=()=>{const f=i.files[0];if(f)invFromFile(f,o)};i.click()}

/* ---- نموذج المراجعة ---- */
function sheetInvForm(){const D=FIN.invD;if(!D)return;const a=D.ai&&!D.ai.err?D.ai:{},tx=D.txId&&FIN.tx.find(t=>t.id===D.txId);
 const v={m:a.merchant||(tx&&tx.note)||'',a:a.amount||(tx&&tx.amount)||'',d:a.date||(tx?new Date(tx.ts).toISOString().slice(0,10):finToday()),n:a.inv_no||'',k:INV_K.some(k=>k[0]===a.kind)?a.kind:(tx&&INV_FROM_CAT[tx.cat])||'oth',e:(tx&&tx.ent)||(ubObA4(a.acct4)||{}).ent||FIN.ent||'me',x:a.items||''};
 const bad=!D.pdf&&((D.ai&&!D.ai.err&&D.ai.readable===false)||D.blur<35);const url=D.pdf?'':URL.createObjectURL(D.use==='orig'?D.orig:D.enh);
 openSheet(`<div class="hd"><h2>🧾 فاتورة للأرشيف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${D.pdf?`<div class="card invpdf">📄 <b>${esc(D.name)}</b><small>يُحفظ الملف كما وصل</small></div>`:`<div class="invpv"><img src="${url}" alt="معاينة الفاتورة"></div>
 <div class="chips" style="justify-content:center">${[['enh',D.warped?'✨ مقصوصة ومحسّنة':'✨ محسّنة'],['orig','الأصلية']].map(([k,t])=>`<button type="button" class="chip ${D.use===k?'on':''}" data-act="inv_use" data-u="${k}">${t}</button>`).join('')}</div>`}
 ${bad?`<div class="card invbad"><b>⚠️ النسخة غير واضحة بما يكفي</b><small>${esc((D.ai&&D.ai.issues)||'الصورة مهتزة أو معتمة')}. الجهات الرسمية قد ترفضها.</small><button class="btn" data-act="inv_pick" data-c="1">📷 أعد التصوير</button></div>`:''}
 ${D.ai&&D.ai.err?`<div class="spnote">⚠️ ${esc(D.ai.err)}. أكمل البيانات بنفسك.</div>`:''}
 <label class="l">الجهة أو المتجر</label><input id="iv_m" class="f" value="${esc(v.m)}">
 <div class="two"><div><label class="l">المبلغ</label><input id="iv_a" class="f" inputmode="decimal" value="${v.a}"></div><div><label class="l">التاريخ</label><input id="iv_d" class="f" type="date" value="${v.d}"></div></div>
 <label class="l">نوع الشراء</label><div class="chips">${INV_K.map(([k,t,e])=>`<button type="button" class="chip ${v.k===k?'on':''}" data-act="chs" data-t="iv_k" data-v="${k}">${e} ${t}</button>`).join('')}</div><input type="hidden" id="iv_k" value="${v.k}">
 <label class="l">البيت</label><div class="chips">${finSet().ents.map(e=>`<button type="button" class="chip ${v.e===e.id?'on':''}" data-act="chs" data-t="iv_e" data-v="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div><input type="hidden" id="iv_e" value="${v.e}">${!(tx&&tx.ent)&&ubObA4(a.acct4)?`<small class="muted ivbt">عُرف البيت من رقم الحساب ${ubDots(a.acct4)} في الفاتورة.</small>`:''}
 <details class="srcd"><summary>رقم الفاتورة وملاحظة</summary><label class="l">رقم الفاتورة</label><input id="iv_n" class="f" value="${esc(v.n)}"><label class="l">ملاحظة</label><input id="iv_x" class="f" value="${esc(v.x)}"></details>
 <button class="btn w" style="margin-top:14px" data-act="inv_save">✓ احفظ في الأرشيف</button>`)}

/* ---- الأرشيف ---- */
async function invBoxPull(){if(!sb||!user||!VAULT.open)return;try{const {data}=await sb.from('fin_invbox').select('id,name,mime,subject,sender,mdate,created').order('created',{ascending:true}).limit(50);FIN.invBox=data||[]}catch(e){}}
function invRow(v){const K=invK(v.k),E=finEnt(v.e);return `<button type="button" class="wi" data-act="inv_view" data-id="${v.id}"><span class="wiq">${v.pdf?'📄':K[2]}</span><span class="wit"><b>${esc(v.m)}</b><small>${esc(v.d||'')} · ${E.e} ${esc(finEntS(E))}${v.no?' · رقم '+esc(v.no):''}</small></span><b class="fta">${finFmt(v.a)}</b></button>`}
function invFilter(){const I=invIdx(),F0=FIN.invF||(FIN.invF={y:'',e:'',k:''});return I.filter(v=>(!F0.y||(v.d||'').startsWith(F0.y))&&(!F0.e||v.e===F0.e)&&(!F0.k||v.k===F0.k))}
function sheetInvArc(){const I=invIdx(),F0=FIN.invF||(FIN.invF={y:'',e:'',k:''}),yrs=[...new Set(I.map(v=>(v.d||'').slice(0,4)).filter(Boolean))].sort().reverse(),L=invFilter(),W=invWait(),B=FIN.invBox||[];
 const g={};L.forEach(v=>{(g[v.k]=g[v.k]||[]).push(v)});
 openSheet(`<div class="hd"><h2>🧾 أرشيف الفواتير</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote">نسخ واضحة من فواتيرك، مرتّبة بحسب نوع الشراء، ومحفوظة في «المكتبة الشخصية ← المالية والتركة ← الفواتير» 🔒.</p>
 <div class="invq"><button class="btn" data-act="inv_pick" data-c="1">📷 صوّر فاتورة</button><button class="btn g" data-act="inv_pick">📎 صورة أو PDF</button></div>
 <div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="inv_exp">📤 ملف للتقديم</button><button class="btn g" style="flex:1" data-act="inv_mail">📧 ربط البريد</button></div>
 ${B.length?`<div class="sec"><span>📧 وصلت من البريد (${B.length})</span></div><div class="wl">${B.map(b=>`<div class="wi"><span class="wiq">${/pdf/.test(b.mime)?'📄':'🖼'}</span><span class="wit"><b>${esc(b.subject||b.name)}</b><small>${esc((b.sender||'').replace(/<.*>/,'').trim())} · ${esc((b.mdate||'').slice(0,10))}</small></span><button class="tbp" data-act="inv_box" data-id="${b.id}">راجع</button><button class="tbp" data-act="inv_box_x" data-id="${b.id}" aria-label="ليست فاتورة">✕</button></div>`).join('')}</div>`:''}
 ${W.length?`<div class="sec"><span>⏰ مشتريات بانتظار فاتورتها (${W.length})</span></div><div class="wl">${W.slice(0,10).map(x=>`<div class="wi"><span class="wiq">${finCatE(x.cat)}</span><span class="wit"><b>${esc(x.note||x.cat)}</b><small>${finDay(x.ts)} · ${finFmt(x.amount)}</small></span><button class="tbp" data-act="inv_for" data-id="${x.id}">📷 أضفها</button></div>`).join('')}</div>`:''}
 ${I.length?`<div class="chips" style="margin-top:12px"><button type="button" class="chip ${!F0.y?'on':''}" data-act="inv_f" data-f="y" data-v="">كل السنوات</button>${yrs.map(y=>`<button type="button" class="chip ${F0.y===y?'on':''}" data-act="inv_f" data-f="y" data-v="${y}">${y}</button>`).join('')}</div>
 <div class="chips"><button type="button" class="chip ${!F0.e?'on':''}" data-act="inv_f" data-f="e" data-v="">كل البيوت</button>${finSet().ents.map(e=>`<button type="button" class="chip ${F0.e===e.id?'on':''}" data-act="inv_f" data-f="e" data-v="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 ${L.length?INV_K.filter(([k])=>g[k]).map(([k,t,e])=>`<div class="sec"><span>${e} ${t}</span><small class="muted">${g[k].length} · ${finFmt(g[k].reduce((s,v)=>s+(+v.a||0),0))}</small></div><div class="wl">${g[k].sort((a,b)=>(b.d||'').localeCompare(a.d||'')).map(invRow).join('')}</div>`).join(''):`<div class="spnote">لا فواتير بهذه التصفية.</div>`}`:`<div class="emp"><div class="emi">🧾</div><b>الأرشيف فارغ</b><p>صوّر أول فاتورة، أو سجّل شراءً في الإدارة المالية وسأسألك عن فاتورته.</p></div>`}`)}
function sheetInvView(id){const v=invIdx().find(x=>x.id===id);if(!v)return;const it=S.items.find(i=>i.id===id),K=invK(v.k),E=finEnt(v.e);
 openSheet(`<div class="hd"><h2>${K[2]} ${esc(v.m)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${it?mView(it.media):''}
 <div class="card invinf"><p><b>المبلغ:</b> ${finFmt(v.a)}</p><p><b>التاريخ:</b> ${esc(v.d||'')}</p>${v.no?`<p><b>رقم الفاتورة:</b> ${esc(v.no)}</p>`:''}<p><b>البيت:</b> ${E.e} ${esc(E.n)}</p></div>
 <label class="l">نوع الشراء</label><div class="chips">${INV_K.map(([k,t,e])=>`<button type="button" class="chip ${v.k===k?'on':''}" data-act="inv_k" data-id="${id}" data-k="${k}">${e} ${t}</button>`).join('')}</div>
 <button class="btn w" style="margin-top:12px" data-act="inv_one" data-id="${id}">📤 ملف PDF لهذه الفاتورة</button>`);hydrate($('#sheet'))}
function sheetInvExp(){const F0=FIN.invX||(FIN.invX={k:[],y:'',e:''}),I=invIdx(),yrs=[...new Set(I.map(v=>(v.d||'').slice(0,4)).filter(Boolean))].sort().reverse();
 const L=I.filter(v=>(!F0.k.length||F0.k.includes(v.k))&&(!F0.y||(v.d||'').startsWith(F0.y))&&(!F0.e||v.e===F0.e));
 openSheet(`<div class="hd"><h2>📤 ملف للتقديم</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote">ملف PDF واحد: صفحة ملخّص بجدول الفواتير ومجموعها، ثم كل فاتورة في صفحة A4 مستقلة. مناسب لطلبات سداد المديونية في الديوان وغيره.</p>
 <label class="l">النوع (يمكن اختيار أكثر من نوع)</label><div class="chips">${INV_K.filter(([k])=>I.some(v=>v.k===k)).map(([k,t,e])=>`<button type="button" class="chip ${F0.k.includes(k)?'on':''}" data-act="inv_xk" data-k="${k}">${e} ${t}</button>`).join('')}</div>
 <label class="l">السنة</label><div class="chips"><button type="button" class="chip ${!F0.y?'on':''}" data-act="inv_xf" data-f="y" data-v="">الكل</button>${yrs.map(y=>`<button type="button" class="chip ${F0.y===y?'on':''}" data-act="inv_xf" data-f="y" data-v="${y}">${y}</button>`).join('')}</div>
 <label class="l">البيت</label><div class="chips"><button type="button" class="chip ${!F0.e?'on':''}" data-act="inv_xf" data-f="e" data-v="">الكل</button>${finSet().ents.map(e=>`<button type="button" class="chip ${F0.e===e.id?'on':''}" data-act="inv_xf" data-f="e" data-v="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 <div class="card fsafe"><div><small>الفواتير</small><b>${L.length}</b></div><div><small>المجموع</small><b>${finFmt(L.reduce((s,v)=>s+(+v.a||0),0))}</b></div></div>
 <label class="l">عنوان الملف</label><input id="ix_t" class="f" value="${esc(FIN.invXt||'فواتير '+(F0.k.length===1?invK(F0.k[0])[1]:'المشتريات')+(F0.y?' '+F0.y:''))}">
 <button class="btn w" style="margin-top:12px" data-act="inv_build" ${L.length?'':'disabled'}>📄 أنشئ الملف</button>`)}
function invSumCanvas(rows,title,start,all,last){const c=document.createElement('canvas');c.width=1240;c.height=1754;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.direction='rtl';x.textAlign='right';x.fillStyle='#111';
 const F='system-ui,-apple-system,"Segoe UI",Tahoma,Arial';x.font='bold 46px '+F;x.fillText(title,1150,140);x.font='26px '+F;x.fillStyle='#555';x.fillText('يحيى عبدالله الحربي · أُعدّ في '+new Date().toLocaleDateString('ar-AE-u-nu-latn',{day:'numeric',month:'long',year:'numeric'})+' · عدد الفواتير '+all.length,1150,190);
 const cols=[[1150,'#'],[1080,'التاريخ'],[900,'الجهة'],[520,'النوع'],[300,'المبلغ (د.إ)']];let y=270;x.fillStyle='#f1f1f1';x.fillRect(90,y-44,1060,62);x.fillStyle='#111';x.font='bold 26px '+F;cols.forEach(([cx,t])=>x.fillText(t,cx,y));
 x.font='25px '+F;rows.forEach((v,i)=>{y+=58;if(i%2){x.fillStyle='#fafafa';x.fillRect(90,y-40,1060,58)}x.fillStyle='#111';const cl=(s,w)=>{s=String(s||'');while(s&&x.measureText(s).width>w)s=s.slice(0,-1);return s};x.fillText(String(start+i+1),1150,y);x.fillText(v.d||'',1080,y);x.fillText(cl(v.m,350),900,y);x.fillText(cl(invK(v.k)[1],210),520,y);x.textAlign='left';x.fillText((+v.a||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),110,y);x.textAlign='right'});
 if(last){y+=80;x.strokeStyle='#111';x.lineWidth=2;x.beginPath();x.moveTo(90,y-50);x.lineTo(1150,y-50);x.stroke();x.font='bold 30px '+F;x.fillText('المجموع',1150,y);x.textAlign='left';x.fillText(all.reduce((s,v)=>s+(+v.a||0),0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),110,y);x.textAlign='right'}
 return c}
async function invBuildPdf(list,title){const {PDFDocument}=await pdfLib();const doc=await PDFDocument.create(),A4=[595.28,841.89],per=22;
 for(let s=0;s<list.length;s+=per){const c=invSumCanvas(list.slice(s,s+per),title,s,list,s+per>=list.length);const b=await new Promise(r=>c.toBlob(r,'image/png'));const png=await doc.embedPng(await b.arrayBuffer());doc.addPage(A4).drawImage(png,{x:0,y:0,width:A4[0],height:A4[1]})}
 await signed(list.map(v=>v.p));let miss=0;
 for(const v of list){const u=SURL[v.p];if(!u){miss++;continue}try{const by=await (await fetch(u.u)).arrayBuffer();
  if(v.pdf){const s=await PDFDocument.load(by,{ignoreEncryption:true});(await doc.copyPages(s,s.getPageIndices())).forEach(p=>doc.addPage(p))}
  else{const im=await doc.embedJpg(by),pg=doc.addPage(A4),m=24,k=Math.min((A4[0]-2*m)/im.width,(A4[1]-2*m)/im.height),w=im.width*k,h=im.height*k;pg.drawImage(im,{x:(A4[0]-w)/2,y:(A4[1]-h)/2,width:w,height:h})}}catch(e){miss++}}
 if(miss)toast('تعذّر تضمين '+miss+' فاتورة');return new Blob([await doc.save()],{type:'application/pdf'})}
async function invShare(blob,name){const f=new File([blob],name,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}download(name,blob)}
function sheetInvMail(){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/fin_inv_add';
 const gs=`// الإدارة المالية — يرسل فواتير البريد إلى أرشيف الفواتير، مرة كل يوم
const TOKEN = 'ضع_رمزك_هنا'; // الرمز نفسه الذي في «الربط الآلي»
const URL = '${url}';
const KEY = '${CFG.SUPABASE_ANON_KEY}';
const PING = '${CFG.SUPABASE_URL}/rest/v1/rpc/fin_ping';
// شغّل الدالة setup مرة واحدة: تضبط التشغيل الآلي كل يوم وتجري أول فحص
function setup(){
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'run'))
    ScriptApp.newTrigger('run').timeBased().everyDays(1).atHour(6).create();
  run();
}
// الرسائل التي تضع عليها تصنيف «فواتير»، ورسائل المتاجر المعروفة التي فيها فاتورة أو إيصال
const QUERY = 'newer_than:3d -label:maaliyati-inv (label:فواتير OR (from:(amazon.ae OR noon.com OR ikea.com OR sharafdg.com OR carrefouruae.com OR jumbo.ae OR apple.com OR etisalat.ae OR du.ae OR talabat.com OR addc.ae) subject:(invoice OR receipt OR "tax invoice" OR فاتورة OR إيصال)))';
function run() {
  const lab = GmailApp.getUserLabelByName('maaliyati-inv') || GmailApp.createLabel('maaliyati-inv');
  GmailApp.search(QUERY, 0, 20).forEach(th => {
    th.getMessages().forEach(m => {
      let sent = 0;
      m.getAttachments({includeInlineImages: false}).forEach(a => {
        const t = a.getContentType();
        if (!/pdf|jpeg|png|heic|webp/i.test(t) || a.getSize() > 5000000) return;
        send(a.getName(), /pdf/i.test(t) ? 'application/pdf' : t, Utilities.base64Encode(a.getBytes()), m); sent++;
      });
      if (!sent) { // فاتورة في نص الرسالة: تُحوَّل إلى PDF
        const pdf = Utilities.newBlob(m.getBody(), 'text/html', 'invoice.html').getAs('application/pdf');
        send((m.getSubject() || 'فاتورة').slice(0, 60) + '.pdf', 'application/pdf', Utilities.base64Encode(pdf.getBytes()), m);
      }
    });
    th.addLabel(lab);
  });
  UrlFetchApp.fetch(PING, {method: 'post', contentType: 'application/json', headers: {apikey: KEY}, muteHttpExceptions: true,
    payload: JSON.stringify({p_token: TOKEN, p_kind: 'inv'})});
}
function send(name, mime, b64, m) {
  UrlFetchApp.fetch(URL, {method: 'post', contentType: 'application/json', headers: {apikey: KEY}, muteHttpExceptions: true,
    payload: JSON.stringify({p_token: TOKEN, p_name: name, p_mime: mime, p_data: b64, p_subject: m.getSubject(), p_from: m.getFrom(), p_date: m.getDate().toISOString()})});
}`;FIN.invGs=gs;
 openSheet(`<div class="hd"><h2>📧 فواتير البريد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card fstep"><b>١.</b> في Gmail أنشئ تصنيفاً اسمه <b>فواتير</b>، وضعه على أي رسالة فيها فاتورة. رسائل المتاجر المعروفة (أمازون، ونون، وإيكيا، وشرف دي جي، واتصالات ودو…) تُلتقط وحدها.<br>
 <b>٢.</b> افتح <b>script.google.com</b> بحسابك ← مشروع جديد ← الصق البرنامج أدناه، وضع رمزك في السطر الأول. إن لم يكن عندك رمز فأنشئه من «الأدوات ← الربط الآلي».<br>
 <b>٣.</b> اختر الدالة <b>setup</b> واضغط «تشغيل» مرة واحدة، ووافق على الأذونات. هي تضبط التشغيل الآلي كل يوم بنفسها. وإن كان عندك البرنامج القديم فاستبدله بهذا ثم شغّل setup.<br>
 فتصل الفواتير إلى «📧 وصلت من البريد» في الأرشيف، فتراجعها بنقرة.</div>
 <pre class="fcode" style="max-height:220px;overflow:auto;direction:ltr;text-align:left;white-space:pre-wrap">${esc(gs)}</pre><button class="btn g w" data-act="inv_cpgs">نسخ البرنامج</button>`)}
function invLinkTx(id,v){if(v.tx)return;const t=new Date(v.d+'T12:00').getTime();const x=FIN.tx.find(t2=>t2.kind==='out'&&!(t2.meta&&t2.meta.inv)&&Math.abs(t2.amount-v.a)<=1&&Math.abs(t2.ts-t)<=3*864e5);if(x){x.meta={...(x.meta||{}),inv:id};delete x.meta.invLater;v.tx=x.id;finPut('fin_tx',x)}}
function finActs9(){Object.assign(A,{
 fn_inv:()=>{sheetInvArc();invBoxPull().then(()=>{if($('#sheet h2')&&/أرشيف الفواتير/.test($('#sheet h2').textContent))sheetInvArc()})},
 inv_pick:d=>invPick(!!d.c,FIN.invD?{txId:FIN.invD.txId,box:FIN.invD.box,src:FIN.invD.src}:FIN.invTx?{txId:FIN.invTx}:{}),
 inv_for:d=>{FIN.invTx=d.id;FIN.invD=null;invPick(true,{txId:d.id})},
 inv_later:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;x.meta={...(x.meta||{}),invLater:1};await finPut('fin_tx',x);FIN.invTx=null;closeSheet();toast('⏰ تجدها في «أرشيف الفواتير ← بانتظار فاتورتها»')},
 inv_none:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;x.meta={...(x.meta||{}),inv:'none'};delete x.meta.invLater;await finPut('fin_tx',x);FIN.invTx=null;closeSheet()},
 inv_use:d=>{if(FIN.invD){FIN.invD.use=d.u;sheetInvForm()}},
 inv_save:async(d,el)=>{const D=FIN.invD;if(!D||!sb||!user)return;const g=id=>(($('#'+id)||{}).value||'').trim();const amount=parseFloat(finDigits(g('iv_a')).replace(/,/g,''))||0,merchant=g('iv_m'),date=g('iv_d')||finToday(),kind=g('iv_k')||'oth',ent=g('iv_e')||'me',no=g('iv_n'),note=g('iv_x');
  if(!merchant){toast('اكتب الجهة');$('#iv_m').focus();return}if(!(amount>0)){toast('اكتب المبلغ');$('#iv_a').focus();return}
  if(el){el.disabled=true;el.textContent='⏳ يحفظ…'}
  const blob=D.pdf?D.blob:(D.use==='orig'?D.orig:D.enh),ext=D.pdf?'pdf':'jpg',path=`${user.id}/inv/${uid()}.${ext}`;
  const {error}=await sb.storage.from('media').upload(path,blob,{contentType:D.pdf?'application/pdf':'image/jpeg',upsert:false,cacheControl:'31536000'});
  if(error){toast('تعذّر رفع الفاتورة: '+(error.message||''));if(el){el.disabled=false;el.textContent='✓ احفظ في الأرشيف'}return}
  const K=invK(kind),E=finEnt(ent),title=`فاتورة · ${merchant} · ${finFmt(amount)} · ${date}`,ai=D.ai&&!D.ai.err?D.ai:{};
  const text=[`الجهة: ${merchant}`,`المبلغ: ${finFmt(amount)}${ai.vat?' (منها ضريبة '+finFmt(ai.vat)+')':''}`,`التاريخ: ${date}`,no?`رقم الفاتورة: ${no}`:'',`النوع: ${K[1]}`,`البيت: ${E.n}`,ai.pay?`الدفع: ${ai.pay}`:'',note?`ملاحظة: ${note}`:'',D.src?`المصدر: ${D.src}`:''].filter(Boolean).join('\n');
  const it=fix({title,text,field:VAULT_LIB,notebook:FIN_ARC_NB,topic:INV_TP,tags:'فاتورة،'+K[1],degree:'نص منقول',type:'أخرى',source_app:'maliyyati',source_ref:'inv:'+path,icon:'🧾',media:[{k:D.pdf?'pdf':'img',p:path,n:D.name||'',s:blob.size}]});Object.assign(it,{field:VAULT_LIB,notebook:FIN_ARC_NB,topic:INV_TP});S.items.push(it);save();
  const v={id:it.id,d:date,a:amount,m:merchant,k:kind,e:ent,no,tx:'',p:path,pdf:!!D.pdf,at:Date.now()};invIdx().unshift(v);
  if(D.txId){const x=FIN.tx.find(t=>t.id===D.txId);if(x){x.meta={...(x.meta||{}),inv:it.id};delete x.meta.invLater;v.tx=x.id;await finPut('fin_tx',x)}}else invLinkTx(it.id,v);
  if(D.box){try{await sb.from('fin_invbox').delete().eq('id',D.box)}catch(e){}FIN.invBox=(FIN.invBox||[]).filter(b=>b.id!==D.box)}
  prefsSave();FIN.invD=null;FIN.invTx=null;toast('🧾 حُفظت في أرشيف الفواتير ✓');sheetInvArc()},
 inv_view:d=>sheetInvView(d.id),
 inv_k:d=>{const v=invIdx().find(x=>x.id===d.id);if(!v)return;v.k=d.k;const it=S.items.find(i=>i.id===d.id);if(it){it.tags='فاتورة،'+invK(d.k)[1];it.text=String(it.text||'').replace(/^النوع: .*$/m,'النوع: '+invK(d.k)[1]);save()}prefsSave();sheetInvView(d.id)},
 inv_f:d=>{const F0=FIN.invF||(FIN.invF={y:'',e:'',k:''});F0[d.f]=d.v;sheetInvArc()},
 inv_exp:()=>sheetInvExp(),
 inv_xk:d=>{const F0=FIN.invX||(FIN.invX={k:[],y:'',e:''});const i=F0.k.indexOf(d.k);if(i>=0)F0.k.splice(i,1);else F0.k.push(d.k);FIN.invXt=null;sheetInvExp()},
 inv_xf:d=>{const F0=FIN.invX||(FIN.invX={k:[],y:'',e:''});F0[d.f]=d.v;FIN.invXt=null;sheetInvExp()},
 inv_build:async(d,el)=>{const F0=FIN.invX||{k:[],y:'',e:''},L=invIdx().filter(v=>(!F0.k.length||F0.k.includes(v.k))&&(!F0.y||(v.d||'').startsWith(F0.y))&&(!F0.e||v.e===F0.e)).sort((a,b)=>(a.d||'').localeCompare(b.d||''));if(!L.length)return;
  const t=(($('#ix_t')||{}).value||'فواتير').trim();if(el){el.disabled=true;el.textContent='⏳ يجمع '+L.length+' فاتورة…'}
  try{const b=await invBuildPdf(L,t);await invShare(b,t.replace(/[\\/:*?"<>|]/g,'-')+'.pdf')}catch(e){toast('تعذّر إنشاء الملف: '+(e.message||e))}if(el){el.disabled=false;el.textContent='📄 أنشئ الملف'}},
 inv_one:async(d,el)=>{const v=invIdx().find(x=>x.id===d.id);if(!v)return;if(el){el.disabled=true;el.textContent='⏳…'}try{const t='فاتورة '+v.m+' '+(v.d||'');await invShare(await invBuildPdf([v],t),t.replace(/[\\/:*?"<>|]/g,'-')+'.pdf')}catch(e){toast('تعذّر: '+(e.message||e))}if(el){el.disabled=false;el.textContent='📤 ملف PDF لهذه الفاتورة'}},
 inv_mail:()=>sheetInvMail(),inv_cpgs:()=>copyText(FIN.invGs||''),
 inv_box:async(d,el)=>{if(el){el.disabled=true;el.textContent='⏳'}try{const {data,error}=await sb.from('fin_invbox').select('*').eq('id',d.id).single();if(error||!data)throw new Error(error?error.message:'غير موجود');
  const bin=atob(data.data),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);const f=new File([u8],data.name||'فاتورة',{type:data.mime});
  await invFromFile(f,{box:data.id,src:'البريد: '+(data.subject||'').slice(0,80)})}catch(e){toast('تعذّر فتحها: '+(e.message||e));if(el){el.disabled=false;el.textContent='راجع'}}},
 inv_box_x:async d=>{if(!confirm('ليست فاتورة؟ تُحذف من صندوق البريد هنا فقط، وتبقى رسالتها في Gmail.'))return;try{await sb.from('fin_invbox').delete().eq('id',d.id)}catch(e){}FIN.invBox=(FIN.invBox||[]).filter(b=>String(b.id)!==String(d.id));sheetInvArc()}
})}
finActs9();
