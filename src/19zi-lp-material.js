/* ——— مواد البرنامج والتلخيص الذكي (v3.01، طلب يحيى 28 ديسمبر) ———
   صور الدفتر، أو ملف، أو صوت، أو نص، أو مقطع يوتيوب ← نص منقول كما هو ← محاور ونقاط ← مراجعة يحيى ← مادة في صفحة البرنامج ومجلده بالمكتبة.
   المادة فائدة: lp={k:'note', pid, ep:رقم الحلقة أو 0 للبرنامج كله, mat:نوعها, raw:النص الأصلي, fw:[{t,x}]}، وصورها في media. لا يُحفظ شيء قبل المراجعة. */
const LPM_K={img:['📷','صور من دفتري'],file:['📄','ملف'],aud:['🎧','ملف صوتي'],txt:['📋','نص'],vid:['▶️','مقطع يوتيوب']};
const LPM_MAX=120000,LPM_PG=20;
const lpMats=(pid,n)=>lpNotes(pid,n).filter(x=>x.lp.mat);
let LPM=null,LPM_N=0;
const lpmVid=(p,n)=>{const e=n?lpEps(p).find(x=>+x.n===+n):null;return lpYtId(e&&e.u)||((!n||lpEps(p).length===1)?lpYtId(p.lp.url):'')};
function lpmText(o){const out=[];if(o.sum)out.push(o.sum);(o.parts||[]).forEach(x=>out.push((x.h?'◆ '+x.h+'\n':'')+(x.pts||[]).map(y=>'• '+y).join('\n')));
 if((o.terms||[]).length)out.push('◆ المصطلحات\n'+o.terms.map(x=>'• '+x.t+(x.d?': '+x.d:'')).join('\n'));return out.join('\n\n')}
function sheetLpMat(pid,n){const p=lpGet(pid);if(!p)return;if(LPM)lpmFree();LPM={pid,ep:+n||0,k:'',imgs:[],raw:'',o:null,busy:'',err:'',id:++LPM_N};lpmDraw(1)}
function lpmFree(){(LPM&&LPM.imgs||[]).forEach(x=>{try{URL.revokeObjectURL(x.u)}catch(e){}})}
function lpmDraw(open){const M=LPM;if(!M)return;const p=lpGet(M.pid);if(!p)return;const E=lpEps(p),v=lpmVid(p,M.ep);
 const row=(k,i,b,s)=>`<button type="button" class="lpmode" data-act="lpm_go" data-k="${k}"><span>${i}</span><span><b>${b}</b><small>${s}</small></span></button>`;
 let h='';
 if(M.busy)h=`<div class="card lpmbz"><span class="spin"></span><b id="lpm_msg">${esc(M.busy)}</b><small class="muted">أبقِ التطبيق مفتوحاً حتى ينتهي.</small></div>`;
 else if(M.o)h=lpmRev(M);
 else if(M.k==='img')h=`<div class="card"><b>📷 صفحات الدفتر (${M.imgs.length})</b><small class="muted">تُقرأ بترتيبها هنا. ولأفضل قراءة صوّر كل صفحة وحدها في ضوء جيد.</small>
   <div class="lpmth">${M.imgs.map((x,i)=>`<span class="lpmim"><img src="${x.u}" alt="صفحة ${i+1}"><i>${i+1}</i><button type="button" class="mrm" data-act="lpm_rm" data-i="${i}" aria-label="احذف الصفحة ${i+1}">${ic('x')}</button></span>`).join('')}<button type="button" class="lpmim add" data-act="lpm_go" data-k="img">＋<small>صفحة</small></button></div>
   <button type="button" class="btn w" data-act="lpm_run" ${M.imgs.length?'':'disabled'}>✨ استخرج النص ورتّبه</button></div>`;
 else if(M.k==='txt')h=`${M.g?`<div class="card"><b>1. انسخ الطلب وافتح Gemini</b><small class="muted">الطلب جاهز ومعه رابط المقطع. الصقه هناك، ثم انسخ الجواب كاملاً.</small><div class="row lpacts" style="margin-top:8px"><button type="button" class="btn g" data-act="lpm_gem" data-m="tx">📄 تفريغ كامل</button><button type="button" class="btn g" data-act="lpm_gem" data-m="sum">✨ ملخص</button></div><small class="muted">في المقاطع الطويلة قد يختصر Gemini التفريغ. اطلب منه «أكمل»، والصق الأجزاء هنا متتابعة.</small></div>`:''}<div class="card"><b>${M.g?'2. الصق جواب Gemini هنا':'📋 الصق النص'}</b><textarea id="lpm_t" class="f" rows="8" placeholder="ملاحظاتك، أو تفريغ المحاضرة">${esc(M.raw)}</textarea><button type="button" class="btn w" data-act="lpm_run">✨ رتّبه ولخّصه</button></div>`;
 else h=`<div class="lpmodes">${row('img','📷','صوّر دفترك أو اختر صوراً','ينقل خط يدك نصاً، ثم يرتبه في محاور ونقاط')}${row('file','📄','ملف','PDF أو Word أو بوربوينت أو نص، والمصوَّر منه يُقرأ كذلك')}${row('aud','🎧','ملف صوتي أو فيديو من جهازك','يُفرَّغ كلامه ثم يُلخَّص')}${row('vid','▶️','من مقطع يوتيوب',v?'يلخّص مقطع هذا البرنامج من رابطه مباشرة':'اختر من الأعلى حلقة لها رابط يوتيوب')}${v?row('gem','✨','يوتيوب عبر تطبيق Gemini','تنسخ الطلب وتلصقه في Gemini باشتراكك، ثم تعود بالناتج'):''}${row('txt','📋','نص مكتوب أو مفرّغ','الصقه فيُرتَّب ويُلخَّص')}</div>`;
 if(M.err)h=`<div class="card lpmer">${M.err}</div>`+h;
 const html=`<div class="hd"><h2>✨ تلخيص ذكي</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
  <small class="muted">${lpIcon(p)} ${esc(p.title)}</small>
  ${M.busy?'':`<label class="l" style="margin-top:8px">تُحفظ في</label><select id="lpm_ep" class="f"><option value="0">📚 البرنامج كله</option>${E.map(e=>`<option value="${e.n}" ${+e.n===M.ep?'selected':''}>${esc(lpEpLbl(p,e))}</option>`).join('')}</select>`}
  ${!M.busy&&!M.o&&M.k?`<button type="button" class="lnk" data-act="lpm_back">› طريقة أخرى</button>`:''}${h}
  <input type="file" id="lpm_fi" accept="image/*" multiple style="display:none"><input type="file" id="lpm_ff" accept=".pdf,.docx,.pptx,.txt,.md,application/pdf,text/plain" style="display:none"><input type="file" id="lpm_fa" accept="audio/*,video/*,.m4a,.mp3,.wav,.aac,.ogg,.opus,.mp4" style="display:none">`;
 const on=$('#lpm_w');if(open||!on)openSheet(`<div id="lpm_w">${html}</div>`);else on.innerHTML=html;
 const s=$('#lpm_ep');if(s)s.onchange=()=>{lpmKeep();M.ep=+s.value||0;lpmDraw()};
 const w=(id,f)=>{const x=$(id);if(x)x.onchange=()=>{const F=[...(x.files||[])];x.value='';if(F.length)f(F)}};
 w('#lpm_fi',lpmAddImgs);w('#lpm_ff',F=>lpmFile(F[0]));w('#lpm_fa',F=>lpmAud(F[0]))}
/* ما كُتب في الحقول لا يضيع عند إعادة الرسم */
function lpmKeep(){const M=LPM;if(!M)return;const t=$('#lpm_t');if(t)M.raw=t.value;const r=$('#lpm_raw');if(r)M.raw=r.value;const a=$('#lpm_title');if(a&&M.o)M.o.title=a.value;const b=$('#lpm_body');if(b)M.body=b.value}
function lpmRev(M){const o=M.o,q=(M.raw.match(/\[غير واضح\]/g)||[]).length;
 return `${o.note?`<div class="card lpmer">⚠️ ${esc(o.note)}</div>`:''}${M.cut?`<div class="card lpmer">⚠️ ${esc(M.cut)}${M.more?'<button type="button" class="btn g w" data-act="lpm_more">↻ أكمل الأجزاء الباقية</button>':''}</div>`:''}
 <div class="card"><b>راجع قبل الحفظ</b><input id="lpm_title" class="f" value="${esc(o.title||'')}" placeholder="عنوان المادة" aria-label="عنوان المادة"><textarea id="lpm_body" class="f" rows="12" aria-label="المادة المرتبة">${esc(M.body)}</textarea>
 ${(o.fw||[]).length?`<small class="mesg">فوائد مقترحة (${o.fw.length}): تبقى مع المادة، وتحوّل منها ما تريد</small>${o.fw.map(f=>`<div class="lpnote"><span>${f.t?`<b>${esc(f.t)}</b><br>`:''}${esc(f.x)}</span></div>`).join('')}`:''}
 ${M.raw?`<details class="lpmrw"><summary>النص الأصلي كما نُقل${q?` · ${q===1?'كلمة غير واضحة':q===2?'كلمتان غير واضحتين':q+' مواضع غير واضحة'}`:''}</summary><textarea id="lpm_raw" class="f" rows="9" aria-label="النص الأصلي">${esc(M.raw)}</textarea><button type="button" class="btn g w" data-act="lpm_re">↻ رتّب من جديد بعد تصحيحي</button></details>`:''}
 <button type="button" class="btn w" data-act="lpm_save">💾 احفظها في ${M.ep?'الحلقة والبرنامج':'صفحة البرنامج'}</button></div>`}
const lpmSay=(M,t)=>{M.busy=t;if(LPM!==M)return;const e=$('#lpm_msg');if(e)e.textContent=t;else lpmDraw()};
const lpmFail=(M,x)=>{M.busy='';M.err='تعذّر: '+esc(x&&x.message||x);if(LPM===M)lpmDraw()};
function lpmAddImgs(F){const M=LPM;if(!M)return;const L=F.filter(f=>/^image\//.test(f.type)||/\.(heic|png|jpe?g|webp)$/i.test(f.name)),free=LPM_PG-M.imgs.length;M.k='img';M.err=L.length>free?`الحد ${LPM_PG} صفحة في المرة. أضف الباقي مادةً أخرى.`:'';L.slice(0,Math.max(0,free)).forEach(f=>M.imgs.push({f,u:URL.createObjectURL(f)}));lpmDraw()}
async function lpmB64(f){const b=await createImageBitmap(f),k=Math.min(1,1900/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);let q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>1700000&&q>.4){q-=.14;d=c.toDataURL('image/jpeg',q)}return d}
/* صفحتان في كل طلب: يبقى الطلب دون حد الخادم، وتبقى القراءة دقيقة */
async function lpmOcr(M,get,n){const T=[];for(let k=0;k<n;k+=2){lpmSay(M,`يقرأ الصفحة ${k+1}${k+1<n?' و'+(k+2):''} من ${n}…`);const D=[];for(let j=k;j<Math.min(n,k+2);j++)D.push(await get(j));const r=await aiJ('lpmatocr',{imgs:D});if(r.text)T.push(r.text)}return T.join('\n\n')}
async function lpmOrg(M,kind){const p=lpGet(M.pid),e=M.ep?lpEps(p).find(x=>+x.n===M.ep):null;M.raw=String(M.raw||'').trim();if(M.raw.replace(/\[غير واضح\]/g,'').trim().length<5)throw new Error('لم يُعثر على نص مقروء');
 M.cut=M.raw.length>LPM_MAX?`النص طويل (${M.raw.length.toLocaleString('ar')} حرفاً)، فرُتّب أول ${LPM_MAX.toLocaleString('ar')} حرف منه. والنص الأصلي محفوظ كاملاً.`:(M.cut0||'');
 lpmSay(M,'يرتّب المحاور والنقاط…');const o=await aiJ('lpmatorg',{text:M.raw.slice(0,LPM_MAX),prog:p.title,sh:lpSecOf(p),ep:e?lpEt(p,e):'',kind});lpmDone(M,o)}
function lpmDone(M,o){M.o=o;M.body=lpmText(o);M.busy='';M.err='';if(LPM===M)lpmDraw();else toast('✓ جهز الترتيب')}
function lpmCan(){if(!S.aiOn){toast('الذكاء غير متاح الآن');return false}return true}
async function lpmRunImgs(M){try{lpmSay(M,'يجهّز الصور…');M.raw=await lpmOcr(M,async j=>{try{return await lpmB64(M.imgs[j].f)}catch(e){throw new Error('لم تُفتح الصورة '+(j+1))}},M.imgs.length);await lpmOrg(M,'ملاحظات بخط اليد من الدفتر')}catch(x){lpmFail(M,x)}}
const lpmXml=(s,para)=>{const d=new DOMParser().parseFromString(s,'application/xml');return [...d.getElementsByTagName(para+':p')].map(p=>[...p.getElementsByTagName(para+':t')].map(t=>t.textContent).join('')).filter(x=>x.trim()).join('\n')};
async function lpmFile(f){const M=LPM;if(!M||!lpmCan())return;M.k='file';M.fn=f.name||'';M.err='';M.cut0='';const ext=(f.name.split('.').pop()||'').toLowerCase();
 try{if(f.size>60*1024*1024)throw new Error('الملف أكبر من 60 ميغابايت');lpmSay(M,'يفتح الملف…');
  if(ext==='pdf'||f.type==='application/pdf'){const P=await pdfJs(),d=await P.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise,T=[];
   for(let i=1;i<=d.numPages;i++){T.push(rdTcText(await (await d.getPage(i)).getTextContent()));if(T.join('').length>LPM_MAX*1.2)break}
   const tx=T.join('\n\n').trim();if(tx.length>=T.length*40){M.raw=tx}
   else{const n=Math.min(d.numPages,LPM_PG);if(d.numPages>n)M.cut0=`الملف مصوَّر وفيه ${d.numPages} صفحة، فقُرئت أول ${n} صفحة منه.`;
    M.raw=await lpmOcr(M,async j=>{const pg=await d.getPage(j+1),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:Math.min(3,1800/Math.max(v0.width,v0.height))}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;let q=.8,u=c.toDataURL('image/jpeg',q);while(u.length>1700000&&q>.4){q-=.14;u=c.toDataURL('image/jpeg',q)}return u},n)}}
  else if(ext==='docx'||ext==='pptx'){const z=await zipList(f),td=new TextDecoder(),W=ext==='docx'?z.filter(e=>e.name==='word/document.xml'):z.filter(e=>/^ppt\/slides\/slide\d+\.xml$/.test(e.name)).sort((a,b)=>+a.name.match(/\d+/)[0]-+b.name.match(/\d+/)[0]);
   const T=[];for(const e of W)T.push(lpmXml(td.decode(await zipRead(f,e)),ext==='docx'?'w':'a'));M.raw=T.join('\n\n')}
  else if(ext==='txt'||ext==='md'||/^text\//.test(f.type))M.raw=await f.text();
  else throw new Error('صيغة غير مدعومة. المتاح: PDF وWord (docx) وبوربوينت (pptx) ونص');
  await lpmOrg(M,'ملف: '+M.fn)}catch(x){lpmFail(M,x)}}
async function lpmAud(f){const M=LPM;if(!M||!lpmCan())return;M.k='aud';M.fn=f.name||'';M.err='';
 try{if(f.size>300*1024*1024)throw new Error('الملف أكبر من 300 ميغابايت. صدّر الصوت وحده ثم أرفقه');lpmSay(M,'يرفع الملف ويفرّغه… قد يستغرق دقيقة أو أكثر');
  const j=await lpSttFile(f,'lpm-'+M.pid);M.raw=(j.segs&&j.segs.length?j.segs.map(x=>x.x).join('\n\n'):j.text)||'';await lpmOrg(M,'تفريغ صوتي')}catch(x){lpmFail(M,x)}}
/* ضمّ الأجزاء: محاور كل جزء تحت مداه الزمني، والمصطلحات والفوائد بلا تكرار */
function lpmJoin(D){const T={},W={},o={title:D[0].o.title||'',sum:D.map(g=>g.o.sum).filter(Boolean).join('\n'),parts:[],terms:[],fw:[],note:''};D.forEach(g=>{(g.o.parts||[]).forEach((x,i)=>o.parts.push({h:(x.h||'محور')+(i?'':` [${lpT(g.a)} – ${lpT(g.b)}]`),pts:x.pts}));(g.o.terms||[]).forEach(x=>{if(!T[x.t]){T[x.t]=1;o.terms.push(x)}});(g.o.fw||[]).forEach(x=>{if(!W[x.x]){W[x.x]=1;o.fw.push(x)}})});return o}
async function lpmVidGo(){const M=LPM,p=lpGet(M.pid),e=M.ep?lpEps(p).find(x=>+x.n===M.ep):null,id=lpmVid(p,M.ep);if(!id){M.err=lpEps(p).some(x=>lpYtId(x.u))?'اختر من «تُحفظ في» الحلقة التي تريد تلخيص مقطعها.':'لا رابط يوتيوب في هذا البرنامج.';lpmDraw();return}
 if(!lpmCan())return;M.k='vid';M.err='';
 try{if(!M.seg||M.sid!==id){lpmSay(M,'يفتح المقطع…');let d=0;try{d=+(await lpApi('ytd',{id})).d||0}catch(x){}M.sid=id;M.dur=d;
   /* أكثر من 40 دقيقة: أجزاء من نصف ساعة، حتى لا تنقطع المهلة ولا يضيع ما أُنجز إن تعثّر جزء */
   const n=d>2400?Math.ceil(d/1800):1;M.seg=Array.from({length:n},(_,k)=>n>1?{a:Math.round(k*d/n),b:Math.round((k+1)*d/n)}:{a:0,b:0})}
  const L=M.seg,many=L.length>1;let er=null;
  for(let k=0;k<L.length;k++){const g=L[k];if(g.o)continue;for(let t=0;t<2&&!g.o;t++){lpmSay(M,many?`يلخّص الجزء ${k+1} من ${L.length}${t?' (محاولة ثانية)':''}…`:'يشاهد المقطع ويلخّصه… قد يستغرق دقائق للمقطع الطويل');
    try{g.o=await aiJ('lpvid',{id,prog:p.title,ep:e?lpEt(p,e):'',a:g.a,b:g.b})}catch(x){er=x;if(x.message==='NO_GEMINI'||!many||/حد Gemini|غير صحيح/.test(x.message))break;await new Promise(r=>setTimeout(r,6000))}}
   if(!g.o&&!L.some(y=>y.o))throw er;if(!g.o&&/حد Gemini/.test(er.message))break}
  const D=L.filter(y=>y.o),miss=L.filter(y=>!y.o);if(!D.length)throw er;M.raw='';
  M.cut=miss.length?`لم يكتمل: ${miss.map(y=>lpT(y.a)+' – '+lpT(y.b)).join('، ')}. ${er&&er.message||''}. تستطيع إكماله الآن أو حفظ ما وصل.`:'';M.more=miss.length;
  lpmDone(M,many?lpmJoin(D):D[0].o)}
 catch(x){M.k='';if(x.message==='NO_GEMINI'){M.busy='';M.err='<b>تلخيص المقاطع غير مفعّل بعد</b><br>Claude لا يشاهد الفيديو. ويحتاج هذا الخيار مفتاح Gemini، تضيفه بنفسك في Vercel باسم <bdi dir="ltr">GEMINI_API_KEY</bdi>.<br>وإلى ذلك الحين استعمل «يوتيوب عبر تطبيق Gemini» في القائمة.';if(LPM===M)lpmDraw()}else{lpmFail(M,x);if(LPM===M){M.err+='<br>جرّب «يوتيوب عبر تطبيق Gemini» في القائمة.';lpmDraw()}}}}
async function lpmSave(){const M=LPM;if(!M||!M.o||M.sv)return;lpmKeep();const p=lpGet(M.pid),e=M.ep?lpEps(p).find(x=>+x.n===M.ep):null,body=String(M.body||'').trim();if(!body){toast('المادة فارغة');return}
 M.sv=1;let media=[],miss=0;if(M.imgs.length&&M.k==='img'){for(let i=0;i<M.imgs.length;i++){lpmSay(M,`يحفظ الصورة ${i+1} من ${M.imgs.length}…`);try{const b=await compressImg(M.imgs[i].f),path=`${user.id}/${uid()}.jpg`;const {error}=await sb.storage.from('media').upload(path,b,{contentType:b.type||'image/jpeg',upsert:false,cacheControl:'31536000'});if(error)throw error;media.push({k:'img',p:path,n:'صفحة '+(i+1),s:b.size})}catch(x){miss++}}}
 const t=String(M.o.title||'').trim()||LPM_K[M.k][1];
 S.items.unshift(fix({text:body,title:t,type:'محاضرة',degree:'تلخيص',field:LP_LIB,notebook:LP_CRS,topic:e?lpNoteTopic(p,e):p.topic,source:p.title+(e?' — '+lpEt(p,e):M.dc&&M.fn?' — '+dcClean(M.fn):''),icon:LPM_K[M.k][0],media,lp:{k:'note',pid:p.id,ep:M.ep,at:null,mat:M.k,raw:M.raw||'',fn:M.fn||'',fw:(M.o.fw||[]),...(M.dc?{doc:M.dc}:{})}}));
 if(e&&lpSub(lpNoteTopic(p,e)))prefsSave();save();lpmFree();LPM=null;closeSheet();S.lpId=p.id;S.tab='learn';S.lnSec='prog';render();
 toast(miss?`✓ حُفظت المادة، ولم تُرفع ${miss===1?'صورة واحدة':miss+' من الصور'}`:'✓ حُفظت في صفحة البرنامج ومجلده بالمكتبة');setTimeout(()=>{const x=$('.lpmats');if(x)x.scrollIntoView({block:'start',behavior:'smooth'})},250)}
/* قسم المواد في صفحة البرنامج */
function lpMatsHTML(p){const L=lpMats(p.id).slice().sort((a,b)=>b.created-a.created);S.lpmO=S.lpmO||{};
 return `<div class="card lpmats" data-sdfk="lp:mats" data-sdfd="1" data-sdfs="${esc(L.length?'آخرها: '+L[0].title:'لا مواد بعد')}"><div class="grct"><b>📎 مواد البرنامج${L.length?` (${L.length})`:''}</b><button type="button" class="btn" data-act="lpm_new" data-id="${p.id}">✨ تلخيص ذكي</button></div>
 ${L.length?L.map(x=>{const e=x.lp.ep?lpEps(p).find(y=>+y.n===+x.lp.ep):null,K=LPM_K[x.lp.mat]||LPM_K.txt;return `<details class="lpmt" data-lpm="${x.id}"${S.lpmO[x.id]?' open':''}><summary><span class="lpmi">${K[0]}</span><span><b>${esc(x.title)}</b><small>${esc(e?lpEpLbl(p,e):'البرنامج كله')} · ${esc(relT(x.created))}</small></span></summary>
  <div class="lpmb">${lpmBody(x.text)}</div>${(x.media||[]).length?`<div class="lpmth">${x.media.map((m,i)=>`<button type="button" class="lpmim" data-act="lpm_img" data-p="${esc(m.p)}" aria-label="افتح الصورة ${i+1}"><img data-sp="${esc(m.p)}" alt="" loading="lazy"><i>${i+1}</i></button>`).join('')}</div>`:''}
  ${(x.lp.fw||[]).length?`<small class="mesg">فوائد مقترحة</small>${x.lp.fw.map((f,i)=>`<div class="lpnote"><span>${f.t?`<b>${esc(f.t)}</b><br>`:''}${esc(f.x)}</span><button type="button" class="ib" data-act="lpm_fw" data-id="${x.id}" data-i="${i}" title="اجعلها فائدة" aria-label="اجعلها فائدة">💡</button></div>`).join('')}`:''}
  ${x.lp.raw?`<details class="lpmrw"><summary>النص الأصلي كما نُقل</summary><div class="lpmb">${esc(x.lp.raw).replace(/\n/g,'<br>')}</div></details>`:''}
  <div class="row lpacts"><button type="button" class="btn g" data-act="open" data-id="${x.id}">📖 افتحها في المكتبة</button></div></details>`}).join(''):'<small class="muted">صوّر صفحات دفترك، أو أرفق ملفاً أو صوتاً، فيُستخرج النص ويُرتَّب في محاور ونقاط، ويبقى هنا مرجعاً للبرنامج.</small>'}</div>`}
const lpmBody=t=>esc(t).split('\n').map(l=>l.startsWith('◆ ')?`<b class="lpmh">${l.slice(2)}</b>`:l.startsWith('• ')?`<span class="lpmp">${l.slice(2)}</span>`:l?`<span class="lpmln">${l}</span>`:'').join('');
Object.assign(A,{lpm_new:d=>sheetLpMat(d.id,d.n),
 lpm_go:d=>{const M=LPM;if(!M)return;M.err='';if(d.k==='img'){$('#lpm_fi').click()}else if(d.k==='file')$('#lpm_ff').click();else if(d.k==='aud')$('#lpm_fa').click();else if(d.k==='vid')lpmVidGo();else{M.k='txt';M.g=d.k==='gem'?1:0;lpmDraw()}},
 lpm_back:()=>{const M=LPM;if(!M)return;lpmFree();M.imgs=[];M.k='';M.g=0;M.raw='';M.err='';lpmDraw()},
 lpm_rm:d=>{const M=LPM,x=M&&M.imgs[+d.i];if(!x)return;URL.revokeObjectURL(x.u);M.imgs.splice(+d.i,1);lpmDraw()},
 lpm_run:()=>{const M=LPM;if(!M||M.busy||!lpmCan())return;lpmKeep();M.err='';if(M.k==='img')lpmRunImgs(M);else lpmOrg(M,M.g?'ملخص أو تفريغ مقطع مرئي من Gemini':'نص').catch(x=>lpmFail(M,x))},
 lpm_re:()=>{const M=LPM;if(!M||M.busy)return;lpmKeep();const o=M.o,b=M.body;M.o=null;lpmOrg(M,(LPM_K[M.k]||LPM_K.txt)[1]).catch(x=>{M.o=o;M.body=b;lpmFail(M,x)})},
 lpm_save:()=>lpmSave(),
 lpm_more:()=>{const M=LPM;if(!M||M.busy)return;M.o=null;lpmVidGo()},
 /* بديل بلا مفتاح: الطلب جاهز مع الرابط، يُلصق في تطبيق Gemini، ثم يعود الناتج إلى خانة النص */
 lpm_gem:async d=>{const M=LPM;if(!M)return;const p=lpGet(M.pid),e=M.ep?lpEps(p).find(x=>+x.n===M.ep):null,id=lpmVid(p,M.ep);if(!id)return;lpmKeep();
  const t=(d.m==='tx'?'فرّغ كلام هذا المقطع كاملاً بالعربية كما قيل، بلا تلخيص ولا حذف، واذكر الدقيقة في أول كل فقرة. إن كان طويلاً فأرسله أجزاءً، وانتظر قولي «أكمل» بعد كل جزء. وما لم يتضح فاكتب مكانه [غير واضح].':'لخّص هذا المقطع بالعربية الفصحى في محاور ونقاط بحسب تسلسله، واذكر دقيقة بداية كل محور، ثم المصطلحات، ثم أهم الفوائد. لا تضف ما لم يُذكر فيه.')+'\n'+(e?'الحلقة: '+lpEt(p,e)+'\n':'')+'https://www.youtube.com/watch?v='+id;
  let ok=true;try{await navigator.clipboard.writeText(t)}catch(x){ok=false}if(!ok){toast('تعذّر النسخ');return}toast('✓ نُسخ الطلب. الصقه في Gemini ثم عُد بالجواب');window.open('https://gemini.google.com/app','_blank','noopener')},
 lpm_img:async d=>{await signed([d.p]);const u=SURL[d.p];if(u)lightbox(u.u);else toast('تعذّر فتح الصورة')},
 lpm_fw:d=>{const x=S.items.find(i=>i.id===d.id),f=x&&(x.lp.fw||[])[+d.i];if(!f)return;sheetCapture(null,{title:f.t||'',text:f.x,source:x.source,type:'محاضرة'})}});
document.addEventListener('toggle',e=>{const x=e.target;if(x.dataset&&x.dataset.lpm){S.lpmO=S.lpmO||{};S.lpmO[x.dataset.lpm]=x.open?1:0}},true);
