// ===================== المرحلة الثانية (1.66) =====================
// ---------- 1) الالتقاط من كتاب بالكاميرا ----------
let CAM={how:'full'};
const CAM_HOW=[['full','تفريغ كامل','ينقل نص الصفحة كله، ومعه الحواشي إن وُجدت.'],['marked','المظلَّل تلقائياً','يستخرج ما ظللته أو وضعت تحته خطاً فقط.'],['crop','تحديد بإصبعي','ارسم بإصبعك مستطيلاً حول الفقرة التي تريدها.']];
function sheetCam(){const h=CAM.how||'full';CAM={how:h};
 openSheet(`<div class="hd"><h2>📷 التقاط من كتاب</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="scroll" style="margin-bottom:6px">${CAM_HOW.map(([k,n])=>`<span class="chip ${h===k?'on':''}" data-act="cam_how" data-k="${k}">${n}</span>`).join('')}</div>
 <p class="muted" style="margin:0 0 10px">${CAM_HOW.find(x=>x[0]===h)[2]}</p>
 <div class="two"><label class="btn s" style="text-align:center">📷 تصوير الصفحة<input type="file" id="cam_shot" accept="image/*" capture="environment" hidden></label><label class="btn s" style="text-align:center">🖼 من الصور<input type="file" id="cam_pick" accept="image/*" hidden></label></div>
 <div id="cam_stage" style="margin-top:12px"></div>`)}
function camDraw(){const c=$('#cam_cv');if(!c||!CAM.bmp)return;const x=c.getContext('2d');x.drawImage(CAM.bmp,0,0,c.width,c.height);
 if(CAM.how==='crop'&&CAM.r){const r=CAM.r;x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,c.width,c.height);x.drawImage(CAM.bmp,r.x/CAM.k,r.y/CAM.k,r.w/CAM.k,r.h/CAM.k,r.x,r.y,r.w,r.h);x.strokeStyle='#38BDF8';x.lineWidth=3;x.strokeRect(r.x,r.y,r.w,r.h)}}
async function camLoad(f){if(!f)return;try{const b=await createImageBitmap(f);CAM.bmp=b;CAM.r=null;
 const st=$('#cam_stage');const W=Math.min(st.clientWidth||340,1000);CAM.k=W/b.width;
 st.innerHTML=`<canvas id="cam_cv" width="${W}" height="${Math.round(b.height*CAM.k)}" style="width:100%;border-radius:14px;touch-action:${CAM.how==='crop'?'none':'auto'}"></canvas>
 ${CAM.how==='crop'?'<p class="muted" style="margin:6px 0">اسحب إصبعك على الفقرة لرسم المستطيل، ويمكنك إعادة الرسم.</p>':''}
 <button class="btn ai w" style="width:100%;margin-top:10px" data-act="cam_go">${ic('spark')} استخرج النص</button>`;camDraw();
 if(CAM.how==='crop'){const c=$('#cam_cv');let s=null;const pt=e=>{const R=c.getBoundingClientRect();return {x:(e.clientX-R.left)*c.width/R.width,y:(e.clientY-R.top)*c.height/R.height}};
  c.addEventListener('pointerdown',e=>{s=pt(e);c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!s)return;const p=pt(e);CAM.r={x:Math.min(s.x,p.x),y:Math.min(s.y,p.y),w:Math.abs(p.x-s.x),h:Math.abs(p.y-s.y)};camDraw()});
  c.addEventListener('pointerup',()=>{s=null;if(CAM.r&&(CAM.r.w<12||CAM.r.h<12))CAM.r=null;camDraw()})}
 }catch(e){toast('تعذّرت قراءة الصورة')}}
function camShot(){const b=CAM.bmp;let sx=0,sy=0,sw=b.width,sh=b.height;
 if(CAM.how==='crop'&&CAM.r){sx=CAM.r.x/CAM.k;sy=CAM.r.y/CAM.k;sw=CAM.r.w/CAM.k;sh=CAM.r.h/CAM.k}
 const k=Math.min(CAM.how==='crop'?2.5:1,1800/Math.max(sw,sh));const c=document.createElement('canvas');c.width=Math.round(sw*k);c.height=Math.round(sh*k);
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,sx,sy,sw,sh,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)}
async function camGo(el){if(!CAM.bmp)return;if(CAM.how==='crop'&&!CAM.r){toast('ارسم المستطيل حول الفقرة أولاً');return}
 el.disabled=true;el.textContent='يقرأ الصفحة…';
 try{const o=parseJSON(await ai('ocr',{img:camShot(),how:CAM.how,mt:'image/jpeg'}))||{};
  if(CAM.how==='marked'&&(!o.text||o.marked===false)){el.disabled=false;el.innerHTML=ic('spark')+' استخرج النص';toast('لم أجد تظليلاً — جرّب «تفريغ كامل» أو «تحديد بإصبعي»');return}
  if(!String(o.text||'').trim()){throw new Error('لم يُقرأ نص')}
  camResult(o)}catch(e){el.disabled=false;el.innerHTML=ic('spark')+' استخرج النص';toast('تعذّر التفريغ: '+e.message)}}
function recentBooks(){const seen=new Set(),out=[];S.items.slice().sort((a,b)=>b.created-a.created).forEach(i=>{const r=i.ref||{};const t=(r.title||'').trim();if(i.type==='كتاب'&&t&&!seen.has(t)&&out.length<10){seen.add(t);out.push({t,a:r.author||'',i})}});return out}
function camResult(o){CAM.res=o;CAM.book=null;const B=recentBooks();
 openSheet(`<div class="hd"><h2>📷 النص المستخرج</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 6px">راجع النص وصحّح ما يلزم، ثم اختر الكتاب.${/\[؟\]/.test(o.text)?' الكلمات غير المقروءة معلّمة بـ [؟].':''}</p>
 <textarea id="cam_text" class="f" rows="9" style="width:100%">${esc(o.text)}</textarea>${S.aiOn?spOrgBtn('#cam_text'):''}
 <div class="two"><div><label class="l">الصفحة</label><input id="cam_page" class="f" value="${esc(o.page||'')}" inputmode="numeric"></div><div><label class="l">الجزء</label><input id="cam_vol" class="f" value=""></div></div>
 <label class="l">الكتاب</label>${o.header?`<p class="muted" style="margin:0 0 6px">ظهر في رأس الصفحة: «${esc(o.header)}»</p>`:''}
 <div class="scroll" id="cam_books">${B.map((b,k)=>`<span class="chip" data-act="cam_book" data-k="${k}">📘 ${esc(b.t.slice(0,40))}</span>`).join('')}<span class="chip" data-act="cam_book" data-k="-1">✍️ كتاب آخر</span></div>
 <div id="cam_other" ${B.length?'hidden':''}><div class="two"><div><label class="l">عنوان الكتاب</label><input id="cam_bt" class="f" value="${esc(B.length?'':o.header||'')}"></div><div><label class="l">المؤلف</label><input id="cam_ba" class="f"></div></div></div>
 <button class="btn s w" style="width:100%;margin-top:12px" data-act="cam_use">افتح كفائدة جديدة ‹</button>`);CAM.B=B}
function camUse(){const t=$('#cam_text').value.trim();if(!t){toast('النص فارغ');return}
 const page=$('#cam_page').value.trim(),vol=$('#cam_vol').value.trim();let ref={},field,nb;
 if(CAM.book){const r=CAM.book.i.ref||{};['author','title','editor','edition','publisher','place','year'].forEach(k=>{if(r[k])ref[k]=r[k]});field=CAM.book.i.field;nb=CAM.book.i.notebook}
 else{const bt=($('#cam_bt')||{}).value||'',ba=($('#cam_ba')||{}).value||'';if(bt.trim())ref.title=bt.trim();if(ba.trim())ref.author=ba.trim()}
 if(page)ref.page=page;if(vol)ref.vol=vol;
 const pre={text:t,type:'كتاب',degree:'نص منقول',ref,stage:'raw'};if(field){pre.field=field;pre.notebook=nb||''}
 sheetCapture(null,pre);setTimeout(()=>{try{if(refHas(ref))refSync()}catch(e){}},60)}
Object.assign(A,{cam_open:()=>sheetCam(),cam_how:d=>{CAM.how=d.k;sheetCam()},cam_go:(d,el)=>camGo(el),cam_use:()=>camUse(),
 cam_book:d=>{const k=+d.k;document.querySelectorAll('#cam_books .chip').forEach(c=>c.classList.toggle('on',c.dataset.k===d.k));CAM.book=k>=0?CAM.B[k]:null;$('#cam_other').hidden=k>=0}});
document.addEventListener('change',e=>{if(e.target.id==='cam_shot'||e.target.id==='cam_pick')camLoad(e.target.files[0])});

// ---------- 2) مسار الفائدة ----------
const STAGES=[['raw','خام','⚪'],['edited','محررة','✏️'],['verified','موثّقة','📚'],['ready','جاهزة للنشر','🚀']];
const stageOf=i=>i.stage||((i.sources||[]).some(s=>s.status==='verified'&&s.origin!=='me')?'verified':'raw');
const stageName=k=>(STAGES.find(s=>s[0]===k)||STAGES[0]);
function stageRow(i){const cur=stageOf(i);return `<div class="card" style="padding:10px 14px"><div style="font-size:13px;color:var(--muted);margin-bottom:6px">مرحلة الفائدة${i.stage?'':' · مقترحة تلقائياً'}</div><div class="scroll" style="margin:0">${STAGES.map(([k,n,e])=>`<span class="chip ${cur===k?'on':''}" data-act="stg" data-id="${i.id}" data-s="${k}">${e} ${n}</span>`).join('')}</div></div>`}
Object.assign(A,{stg:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.stage=d.s;save();sheetItem(d.id)},stf:d=>{S.stF=d.s||'';render()}});
function stageFilterRow(){const c={};S.items.forEach(i=>{const s=stageOf(i);c[s]=(c[s]||0)+1});
 return `<div class="scroll nbs"><span class="chip ${!S.stF?'on':''}" data-act="stf" data-s="">كل المراحل</span>${STAGES.map(([k,n,e])=>`<span class="chip ${S.stF===k?'on':''}" data-act="stf" data-s="${k}">${e} ${n} (${c[k]||0})</span>`).join('')}</div>`}

// ---------- 3) الإضافة من زر المشاركة (اختصار iOS) ----------
let SH_ON=null;
async function shareProbe(){if(SH_ON!==null||!cloud||!user)return;try{const {data}=await sb.rpc('inbox_token_on');SH_ON=!!data;setRefresh('svc')}catch(e){SH_ON=false}}
function shareSetCard(){shareProbe();return `<div class="card"><b>📲 الإضافة من زر المشاركة</b>
 <div style="color:var(--muted);font-size:14px;line-height:1.8;margin:4px 0 10px">من أي تطبيق: مشاركة ← «إلى معين المعرفة»، فتصل الفائدة إلى «صندوق الأفكار ← للفرز» ولو كان التطبيق مغلقاً.</div>
 <div class="kv"><span>رمز المشاركة</span><span>${SH_ON?'مُفعّل ✓':SH_ON===false?'غير مُنشأ':'…'}</span></div>
 <button class="btn ${SH_ON?'g':'s'} w" style="width:100%;margin-top:8px" data-act="sh_new">${SH_ON?'إنشاء رمز جديد (يُبطل القديم)':'إنشاء رمز المشاركة وخطوات الاختصار'}</button>
 ${SH_ON?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="sh_help">خطوات إنشاء الاختصار</button>`:''}</div>`}
function shareHelp(tok){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/inbox_add';
 openSheet(`<div class="hd"><h2>📲 اختصار «إلى معين المعرفة»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${tok?`<div class="card" style="padding:12px 16px"><b>رمزك السري</b><div class="muted" style="margin:4px 0 8px">يظهر الآن مرة واحدة فقط. انسخه وضعه في الاختصار، ولا ترسله لأحد ولا في أي محادثة.</div><code style="direction:ltr;display:block;word-break:break-all;font-size:13px">${esc(tok)}</code><button class="btn s w" style="width:100%;margin-top:8px" data-act="sh_cp" data-v="${esc(tok)}">نسخ الرمز</button></div>`:''}
 <div class="card" style="padding:12px 16px;line-height:2">
 <b>١.</b> افتح تطبيق «الاختصارات» ← اضغط «+» ← سمِّ الاختصار «إلى معين المعرفة».<br>
 <b>٢.</b> اضغط ⓘ (تفاصيل الاختصار) ← فعّل «إظهار في ورقة المشاركة»، واختر الأنواع: النص، وعناوين URL، وصفحات Safari.<br>
 <b>٣.</b> أضف إجراء «الحصول على محتويات عنوان URL» وضع فيه العنوان:<br><code style="direction:ltr;display:block;word-break:break-all;font-size:12px">${esc(url)}</code><button class="btn g" style="margin:4px 0" data-act="sh_cp" data-v="${esc(url)}">نسخ العنوان</button><br>
 ثم اضغط «إظهار المزيد»: الطريقة <b>POST</b>.<br>
 الرؤوس (Headers): أضف <code>apikey</code> وقيمته المفتاح العام <button class="btn g" style="margin:4px 0" data-act="sh_cp" data-v="${esc(CFG.SUPABASE_ANON_KEY)}">نسخ المفتاح العام</button>، وأضف <code>Content-Type</code> وقيمته <code>application/json</code>.<br>
 نص الطلب (Request Body): اختر JSON، وأضف حقلين نصيين: <code>p_token</code> وقيمته رمزك السري، و<code>p_text</code> وقيمته المتغير «مدخل الاختصار».<br>
 <b>٤.</b> أضف إجراء «إظهار الإشعار» واكتب فيه: أُضيفت إلى معين المعرفة ✓<br>
 <b>٥.</b> جرّبه: افتح مقالاً في Safari ← مشاركة ← «إلى معين المعرفة». ستجد الفائدة في «صندوق الأفكار ← للفرز» عند فتح التطبيق.</div>
 <p class="muted">المفتاح العام ليس سرياً، فهو في كل نسخة من التطبيق. السري هو رمزك وحده، وإن تسرّب فأنشئ رمزاً جديداً فيبطل القديم.</p>`)}
Object.assign(A,{
 sh_new:async()=>{if(SH_ON&&!confirm('الرمز الجديد يُبطل القديم، فيتوقف الاختصار الحالي حتى تضع فيه الرمز الجديد. متابعة؟'))return;
  try{const b=crypto.getRandomValues(new Uint8Array(24));const tok=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
   const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');
   const {error}=await sb.rpc('inbox_token_set',{p_hash:h});if(error)throw error;SH_ON=true;shareHelp(tok)}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}},
 sh_help:()=>shareHelp(''),sh_cp:d=>copyText(d.v)});

// ---------- 4) اسأل مكتبتك والبحث بالمعنى ----------
let EMB=null,EMB_ON=null,EMV=new Map(),embBusy=false;
async function embProbe(){if(EMB_ON!==null)return EMB_ON;try{const r=await fetch('/api/embed');const j=await r.json();EMB_ON=!!(j&&j.configured)}catch(e){EMB_ON=false}return EMB_ON}
async function embLoad(){if(EMB)return EMB;try{EMB=await IDBK.get('emb')}catch(e){}if(!EMB||!EMB.d)EMB={d:{}};return EMB}
const hstr=s=>{let h=0;for(let k=0;k<s.length;k++)h=(h*31+s.charCodeAt(k))|0;return (h>>>0).toString(36)+':'+s.length};
const embText=i=>((i.title?i.title+'\n':'')+bodyNoTitle(i)).replace(/\s+/g,' ').slice(0,3000);
const askPool=()=>S.items.filter(i=>!isVault(i)&&String(i.text||'').trim().length>8);
const b2i=b=>{const s=atob(b),a=new Int8Array(s.length);for(let k=0;k<s.length;k++)a[k]=(s.charCodeAt(k)<<24)>>24;return a};
function vecOf(id){if(EMV.has(id))return EMV.get(id);const e=EMB&&EMB.d[id];if(!e)return null;const v=b2i(e.v);let n=0;for(let k=0;k<v.length;k++)n+=v[k]*v[k];const o={v,n:Math.sqrt(n)||1};EMV.set(id,o);return o}
async function embCall(texts,type){for(let a=0;;a++){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const r=await fetch('/api/embed',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({texts,type})});const j=await r.json().catch(()=>({}));
 if(r.ok)return j.v;const m=String(j.error||r.status);if(a<6&&/rate|limit|429|too many|timeout|502|503/i.test(m+' '+r.status)){await new Promise(z=>setTimeout(z,Math.min(60000,5000*2**a)));continue}throw new Error(m)}}
const embMissing=()=>askPool().filter(i=>{const e=EMB&&EMB.d[i.id];return !e||e.h!==hstr(embText(i))});
async function embBuild(onp){if(embBusy)return;embBusy=true;await embLoad();const L=embMissing();let done=0,fail='';const B=[];for(let k=0;k<L.length;k+=24)B.push(L.slice(k,k+24));let bi=0;
 await Promise.all([0,1].map(async()=>{while(bi<B.length&&!fail){const G=B[bi++];try{const v=await embCall(G.map(embText),'document');G.forEach((i,k)=>{EMB.d[i.id]={h:hstr(embText(i)),v:v[k]};EMV.delete(i.id)})}catch(e){fail=e.message}done+=G.length;if(onp)onp(done,L.length);if(bi%6===0)try{await IDBK.set('emb',EMB)}catch(e){}}}));
 try{await IDBK.set('emb',EMB)}catch(e){}embBusy=false;if(fail)throw new Error(fail);return L.length}
function kwRank(q,P){const T=toks(q);if(!T.length)return [];const docs=P.map(i=>norm([i.title,i.text,i.topic,i.tags,i.author,i.notebook].join(' ')));
 const df=T.map(t=>docs.reduce((n,d)=>n+(d.includes(t)?1:0),0));const N=P.length;
 return P.map((i,k)=>{let s=0;T.forEach((t,j)=>{if(!df[j])return;const d=docs[k];let tf=0,p=d.indexOf(t);while(p>=0&&tf<4){tf++;p=d.indexOf(t,p+t.length)}if(tf)s+=Math.log(1+N/df[j])*(1+Math.log(tf))});return {i,s:s/Math.sqrt(1+docs[k].length/1500)}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.i)}
async function semRank(q,P){const qv=b2i((await embCall([q],'query'))[0]);let qn=0;for(let k=0;k<qv.length;k++)qn+=qv[k]*qv[k];qn=Math.sqrt(qn)||1;
 return P.map(i=>{const o=vecOf(i.id);if(!o)return null;let d=0;for(let k=0;k<qv.length;k++)d+=qv[k]*o.v[k];return {i,s:d/(qn*o.n)}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,60).map(x=>x.i)}
async function retrieve(q,n){const P=askPool();const kw=kwRank(q,P).slice(0,60);let sem=[];
 if(await embProbe()){await embLoad();const miss=embMissing();if(miss.length&&miss.length<=60)try{await embBuild()}catch(e){}
  if(Object.keys(EMB.d).length>P.length*0.5)try{sem=await semRank(q,P)}catch(e){console.warn('sem',e)}}
 if(!sem.length)return {L:kw.slice(0,n),mode:'kw'};const sc=new Map();[sem,kw].forEach((R,w)=>R.forEach((i,r)=>sc.set(i,(sc.get(i)||0)+(w?0.7:1)/(50+r))));
 return {L:[...sc.entries()].sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]),mode:'sem'}}
function askMeta(){if(EMB_ON===null){embProbe().then(()=>{const m=$('#ask_meta');if(m)m.innerHTML=askMeta()});return '…'}
 if(!EMB_ON)return 'البحث الآن بالكلمات (يتجاهل الهمزات والتشكيل). أضف مفتاح Voyage في Vercel للبحث بالمعنى.';
 const P=askPool().length,miss=EMB?embMissing().length:P;
 return miss>60?`فهرس المعنى: ${P-miss} من ${P}${embBusy?' — يُبنى تلقائياً في الخلفية…':''}. <a data-act="emb_build" style="cursor:pointer;color:var(--primary)">${embBusy?'':'ابنِ الفهرس الآن'}</a> (مجاني ضمن حصة Voyage، ويُحفظ في هذا الجهاز)`:`البحث بالمعنى مُفعّل ✓ (${P-miss} فائدة مفهرسة)`}
function sheetAsk(){embLoad().then(()=>{const m=$('#ask_meta');if(m)m.innerHTML=askMeta()});
 openSheet(`<div class="hd"><h2>📚 أمين المكتبة الذكي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <textarea id="ask_q" class="f" rows="3" style="width:100%" placeholder="مثال: ما الذي جمعته عن العناد عند الأطفال؟">${esc(S.askQ||'')}</textarea>
 <div class="two" style="margin-top:8px">${S.aiOn?`<button class="btn ai" data-act="ask_go">${ic('spark')} أجبني من فوائدي</button>`:''}<button class="btn s" data-act="ask_find">🔎 اعرض الفوائد فقط</button></div>
 <div id="ask_meta" class="muted" style="margin:8px 0;font-size:13px">${askMeta()}</div>
 <div id="ask_out">${S.askOut||''}</div>`)}
function askCards(L){return L.map(i=>itemCard(i)).join('')}
async function embAuto(){try{if(!cloud||!user||embBusy||document.hidden)return;if(!(await embProbe()))return;await embLoad();const n=embMissing().length;if(!n)return;
 const big=n>60;const k=await embBuild();if(big&&k)toast('اكتمل فهرس البحث بالمعنى ✓ ('+k+' فائدة)')}catch(e){console.warn('embAuto',e)}}
Object.assign(A,{ask_open:()=>sheetAsk(),
 ask_find:async()=>{const q=$('#ask_q').value.trim();if(!q){toast('اكتب سؤالك');return}S.askQ=q;const o=$('#ask_out');o.innerHTML='<p class="muted">يبحث…</p>';
  try{const r=await retrieve(q,25);S.askOut=r.L.length?`<div class="sec"><span>أقرب ${r.L.length} فائدة ${r.mode==='sem'?'بالمعنى':'بالكلمات'}</span></div>${askCards(r.L)}`:'<div class="empty">لم أجد فوائد قريبة.</div>';o.innerHTML=S.askOut}catch(e){o.innerHTML='';toast('تعذّر البحث: '+e.message)}},
 ask_go:async(d,el)=>{const q=$('#ask_q').value.trim();if(!q){toast('اكتب سؤالك');return}S.askQ=q;const o=$('#ask_out');el.disabled=true;o.innerHTML='<p class="muted">يبحث في فوائدك ثم يكتب الجواب…</p>';
  try{const r=await retrieve(q,16);if(!r.L.length){o.innerHTML='<div class="empty">لم أجد في مكتبتك فوائد قريبة من السؤال.</div>';el.disabled=false;return}
   const txt=await ai('ask',{q,items:r.L.map(i=>({h:i.title||'',t:bodyNoTitle(i).replace(/\s+/g,' ').slice(0,1200)}))});
   const used=new Set();const html=esc(txt).replace(/\[(\d{1,2})\]/g,(m,n)=>{const i=r.L[+n-1];if(!i)return m;used.add(i);return `<a class="cite" data-act="open" data-id="${i.id}" style="color:var(--primary);cursor:pointer;font-weight:700">[${n}]</a>`}).replace(/\n/g,'<br>');
   S.askOut=`<div class="card" style="padding:14px 16px;line-height:2">${html}</div><div class="sec"><span>الفوائد التي استند إليها (${used.size})</span></div>${askCards([...used])}<p class="muted" style="font-size:12px">البحث ${r.mode==='sem'?'بالمعنى':'بالكلمات'} · الأرقام بين المعقوفين تفتح الفائدة.</p>`;o.innerHTML=S.askOut}
  catch(e){o.innerHTML='';toast('تعذّر: '+e.message)}el.disabled=false},
 emb_build:async()=>{if(embBusy)return;const m=$('#ask_meta');try{const n=await embBuild((d,t)=>{const x=$('#ask_meta');if(x)x.textContent=`يبني فهرس المعنى… ${d} / ${t}`});toast('اكتمل فهرس المعنى ✓ ('+n+')')}catch(e){toast('توقف البناء: '+e.message)}const x=$('#ask_meta');if(x)x.innerHTML=askMeta()}});
