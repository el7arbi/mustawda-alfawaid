/* تذكيرات الأماكن (v2.33): تذكير يظهر حين تصل إلى مكان أو تغادره.
   التطبيق لا يستطيع مراقبة الموقع في الخلفية، فالمراقبة لاختصار الآيفون «عند الوصول/عند المغادرة»:
   يرسل اسم المكان إلى loc_arrive برمز سري، فيعيد نص التذكيرات ليعرضه إشعاراً، وتُعلَّم تذكيرات «مرة واحدة» منجزة.
   الأماكن أسماء فقط (لا إحداثيات في التطبيق)، والتذكيرات في جدول place_rem. */
const PL_DEF=[['🏠','البيت الأول'],['🏡','البيت الثاني'],['🏛','العمل'],['🎓','جامعة العين'],['🕌','المسجد'],['🛒','السوق']];
const PLC={rows:null,busy:false,st:null,tok:'',edit:false};
function plPlaces(){if(!Array.isArray(PREFS.places)||!PREFS.places.length)PREFS.places=PL_DEF.map(([e,n])=>({e,n}));return PREFS.places}
async function plLoad(){if(!cloud||!user)return;PLC.busy=true;try{const {data,error}=await sb.from('place_rem').select('*').order('created');if(error)throw error;PLC.rows=data||[]}catch(e){PLC.rows=PLC.rows||[];toast('تعذّر تحميل تذكيرات الأماكن')}PLC.busy=false}
async function plStatus(){if(!cloud||!user)return;try{const {data}=await sb.rpc('loc_status');PLC.st=data||{on:false}}catch(e){}}
const plOpen=()=>(PLC.rows||[]).filter(r=>!r.done_at);
function sheetPlaces(){const P=plPlaces(),R=PLC.rows,open=plOpen();
 const byPl=n=>open.filter(r=>r.place===n);
 const row=r=>`<div class="plr"><span class="plw">${r.wh==='lv'?'🚪':'📍'}</span><span class="plt"><b>${esc(r.txt)}</b><small>${r.wh==='lv'?'عند المغادرة':'عند الوصول'} · ${r.once?'مرة واحدة':'كل مرة'}${r.last_at?' · آخر ظهور '+esc(new Date(r.last_at).toLocaleDateString('ar-AE',{day:'numeric',month:'short'})):''}</small></span><button class="ib" data-act="pl_done" data-id="${r.id}" aria-label="تم">${ic('check')}</button><button class="ib" data-act="pl_del" data-id="${r.id}" aria-label="حذف">${ic('trash')}</button></div>`;
 const s=PLC.st;
 openSheet(`<div class="hd"><h2>📍 تذكيرات الأماكن</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>＋ تذكير جديد</b>
  <input id="pl_t" class="f" style="margin-top:8px" placeholder="مثال: أطلب ختم الإفادة من شؤون الطلبة">
  <label class="l">المكان</label><div class="grchips" id="pl_ps">${P.map((p,i)=>`<button class="grchip ${i===(PLC.pi||0)?'on':''}" data-act="pl_pick" data-i="${i}">${esc(p.e)} ${esc(p.n)}${byPl(p.n).length?' · '+byPl(p.n).length:''}</button>`).join('')}<button class="grchip" data-act="pl_edit">✎ الأماكن</button></div>
  <div class="row" style="gap:8px;margin-top:8px"><select id="pl_w" class="f"><option value="arr">عند الوصول</option><option value="lv">عند المغادرة</option></select><select id="pl_o" class="f"><option value="1">مرة واحدة</option><option value="0">كل مرة</option></select></div>
  <button class="btn w" style="margin-top:10px" data-act="pl_add">✓ أضف التذكير</button></div>
 ${PLC.edit?`<div class="card"><b>✎ أماكني</b><div class="spnote" style="margin-top:2px">الاسم هنا يطابق ما تكتبه في الاختصار حرفاً بحرف.</div>${P.map((p,i)=>`<div class="row" style="gap:6px;margin-top:6px"><input class="f pl_e" data-i="${i}" value="${esc(p.e)}" style="width:56px;flex:none;text-align:center"><input class="f pl_n" data-i="${i}" value="${esc(p.n)}" style="flex:1"><button class="ib" data-act="pl_prm" data-i="${i}" aria-label="حذف">${ic('trash')}</button></div>`).join('')}
  <div class="row" style="gap:8px;margin-top:8px"><button class="btn g" data-act="pl_padd">＋ مكان</button><button class="btn" style="flex:1" data-act="pl_psave">✓ احفظ الأماكن</button></div></div>`:''}
 ${R===null?'<div class="emp">يحمّل…</div>':P.map(p=>{const L=byPl(p.n);return L.length?`<div class="sec"><span>${esc(p.e)} ${esc(p.n)}</span></div><div class="card" style="padding:4px 12px">${L.map(row).join('')}</div>`:''}).join('')||'<div class="emp">لا تذكيرات أماكن بعد.</div>'}
 ${(()=>{const D=(R||[]).filter(r=>r.done_at).slice(-8).reverse();return D.length?`<details class="chg"><summary><span class="cht"><b>ظهرت وانتهت (${D.length})</b></span></summary>${D.map(r=>`<div class="kv"><span>${esc(r.txt)} <small class="muted">· ${esc(r.place)}</small></span><button class="grlnk" data-act="pl_back" data-id="${r.id}">أعِده</button></div>`).join('')}</details>`:''})()}
 <div class="card"><div class="grct"><b>⌚ الربط بالآيفون</b><button class="grlnk" data-act="pl_link">${s&&s.on?'الإعداد':'اربط الآن'}</button></div><div class="spnote" style="margin-top:0">${s&&s.on?(s.last_in?'آخر وصول: '+esc(s.last_place||'')+' · '+esc(new Date(s.last_in).toLocaleString('ar-AE',{weekday:'long',hour:'numeric',minute:'2-digit'})):'الرمز جاهز، ولم يصل أي اختصار بعد.'):'يراقب الآيفون وصولك ومغادرتك باختصار لكل مكان، ويعرض تذكيراته إشعاراً.'}</div></div>`)}
function sheetPlLink(){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/loc_arrive',tok=PLC.tok,s=PLC.st;
 openSheet(`<div class="hd"><h2>⌚ ربط الأماكن بالآيفون</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card">${tok?`<b>رمز الأماكن السري (يظهر الآن فقط):</b><code class="fcode">${esc(tok)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(tok)}">نسخ الرمز</button><p class="spnote">ضعه في كل اختصارات الأماكن. هو منفصل عن رمز المالية، ويتيح قراءة تذكيرات المكان الذي تُرسل اسمه فقط.</p>`:`<p class="spnote" style="margin-top:0">${s&&s.on?'الرمز موجود. إن فقدته فأنشئ رمزاً جديداً، فيبطل القديم.':'يحتاج الربط رمزاً سرياً خاصاً بالأماكن.'}</p><button class="btn" data-act="pl_tok">${s&&s.on?'أنشئ رمزاً جديداً (يبطل القديم)':'أنشئ الرمز'}</button>`}</div>
 <div class="card fstep"><b>١.</b> افتح «الاختصارات» ← «الأتمتة» ← «＋» ← «الوصول» (أو «المغادرة»)، واختر الموقع من الخريطة، واجعل الدائرة بحجم المكان. واختر «تشغيل فوراً» إن ظهر لك.<br>
 <b>٢.</b> أضف «الحصول على محتويات عنوان URL» بهذا العنوان:<code class="fcode">${esc(url)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(url)}">نسخ العنوان</button><br>الطريقة <b>POST</b>. الرؤوس: <code>apikey</code> وقيمته المفتاح العام <button class="btn g" data-act="sh_cp" data-v="${esc(CFG.SUPABASE_ANON_KEY)}">نسخ المفتاح العام</button>، و<code>Content-Type</code> وقيمته <code>application/json</code>.<br>
 نص الطلب JSON بثلاثة حقول: <code>p_token</code> رمزك، و<code>p_place</code> اسم المكان كما هو في التطبيق (مثل <code>جامعة العين</code>)، و<code>p_when</code> وقيمته <code>arr</code> للوصول أو <code>lv</code> للمغادرة.<br>
 <b>٣.</b> أضف «إذا» ← «محتويات عنوان URL» «لديه أي قيمة»، وداخلها «إظهار إشعار» بالنتيجة.<br>
 <b>٤.</b> كرّر الأتمتة لكل مكان. ويمكنك نسخ الأتمتة الأولى وتغيير الموقع واسم المكان فقط.</div>
 <p class="spnote">إن لم يظهر لك «تشغيل فوراً» فسيعرض الآيفون إشعاراً تضغطه لتشغيل الاختصار، وهذا من قيود أبل على أتمتة الموقع. ولا يرى التطبيق موقعك أبداً، بل يصله اسم المكان فقط حين يعمل الاختصار.</p>`)}
async function plTokNew(){try{const b=crypto.getRandomValues(new Uint8Array(24)),tok=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const {error}=await sb.rpc('loc_token_set',{p_hash:h});if(error)throw error;PLC.tok=tok;await plStatus();sheetPlLink()}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}}
async function plOpenSheet(){if(!cloud||!user){toast('تذكيرات الأماكن تحتاج تسجيل الدخول');return}sheetPlaces();await Promise.all([plLoad(),plStatus()]);sheetPlaces()}
Object.assign(A,{
 pl_open:()=>plOpenSheet(),
 pl_pick:d=>{PLC.pi=+d.i;document.querySelectorAll('#pl_ps .grchip[data-act=pl_pick]').forEach((b,i)=>b.classList.toggle('on',i===PLC.pi))},
 pl_add:async()=>{const t=$('#pl_t').value.trim();if(!t){toast('اكتب التذكير أولاً');return}const p=plPlaces()[PLC.pi||0];if(!p)return;
  const r={id:'pr'+uid(),user_id:user.id,place:p.n,txt:t.slice(0,300),wh:$('#pl_w').value,once:$('#pl_o').value==='1'};
  const {error}=await sb.from('place_rem').insert(r);if(error){toast('تعذّر الحفظ: '+error.message);return}PLC.rows.push({...r,created:new Date().toISOString()});sheetPlaces();toast('✓ أُضيف التذكير لـ'+p.n)},
 pl_done:async d=>{const {error}=await sb.from('place_rem').update({done_at:new Date().toISOString()}).eq('id',d.id);if(error){toast('تعذّر');return}const r=PLC.rows.find(x=>x.id===d.id);if(r)r.done_at=new Date().toISOString();sheetPlaces()},
 pl_back:async d=>{const {error}=await sb.from('place_rem').update({done_at:null}).eq('id',d.id);if(error){toast('تعذّر');return}const r=PLC.rows.find(x=>x.id===d.id);if(r)r.done_at=null;sheetPlaces()},
 pl_del:async d=>{if(!confirm('حذف هذا التذكير؟'))return;const {error}=await sb.from('place_rem').delete().eq('id',d.id);if(error){toast('تعذّر الحذف');return}PLC.rows=PLC.rows.filter(x=>x.id!==d.id);sheetPlaces()},
 pl_edit:()=>{PLC.edit=!PLC.edit;sheetPlaces()},
 pl_padd:()=>{plPlaces().push({e:'📍',n:'مكان جديد'});sheetPlaces()},
 pl_prm:d=>{const P=plPlaces(),p=P[+d.i];if(!p)return;if(plOpen().some(r=>r.place===p.n)&&!confirm('لهذا المكان تذكيرات. أحذفه من القائمة؟ (تبقى تذكيراته محفوظة)'))return;P.splice(+d.i,1);sheetPlaces()},
 pl_psave:async()=>{const P=plPlaces(),old=P.map(p=>p.n);document.querySelectorAll('.pl_n').forEach(x=>{const p=P[+x.dataset.i];if(p)p.n=x.value.trim()||p.n});document.querySelectorAll('.pl_e').forEach(x=>{const p=P[+x.dataset.i];if(p)p.e=x.value.trim()||'📍'});
  const seen=new Set();PREFS.places=P.filter(p=>p.n&&!seen.has(p.n)&&seen.add(p.n));
  for(let i=0;i<old.length;i++){const nw=P[i]&&P[i].n;if(nw&&old[i]!==nw&&(PLC.rows||[]).some(r=>r.place===old[i])){await sb.from('place_rem').update({place:nw}).eq('place',old[i]);PLC.rows.forEach(r=>{if(r.place===old[i])r.place=nw})}}
  prefsSave();PLC.edit=false;sheetPlaces();toast('✓ حُفظت الأماكن')},
 pl_link:async()=>{await plStatus();sheetPlLink()},
 pl_tok:async()=>{if(PLC.st&&PLC.st.on&&!confirm('الرمز الجديد يبطل القديم، فتتوقف اختصارات الأماكن حتى تضع الرمز الجديد. أتابع؟'))return;plTokNew()}});
