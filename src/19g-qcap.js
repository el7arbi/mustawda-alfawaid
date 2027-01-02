/* ---------- ⚡ الالتقاط السريع (v2.40) ----------
   مكان واحد يكتب فيه يحيى أو يتكلم أو يصوّر ما يجول في ذهنه، فيفهمه الذكاء ويقسمه أموراً
   (مهمة، تذكير، موعد، التزام مالي، مصروف، فائدة، فكرة، خاطرة، ملخص، ملاحظة)،
   ويعرض كل أمر بطاقةَ تأكيد، ولا يُنفَّذ شيء إلا بضغطته. */
const QCK={task:['✅','مهمة'],remind:['🔔','تذكير'],event:['📅','موعد'],fin_ob:['🧾','التزام مالي'],fin_out:['💸','مصروف'],fin_in:['💰','دخل'],fw:['📚','فائدة'],idea:['💡','فكرة'],kh:['💭','خاطرة'],sum:['📝','ملخص'],note:['🗒️','ملاحظة']};
const QC_NOTE=new Set(['fw','idea','kh','sum','note']),QC_FIN=new Set(['fin_ob','fin_out','fin_in']);
const QC_OBK={bill:'فواتير وخدمات',rent:'سكن وإيجار',sub:'اشتراكات',loan:'أقساط وتمويل',chq:'أخرى',ess:'أخرى',other:'أخرى'};
let QC={text:'',img:null,res:null,busy:'',ctx:null,pend:null,imgPath:''};let REC_TO=null;
const qcPad=n=>String(n).padStart(2,'0');
const qcYmd=d=>d.getFullYear()+'-'+qcPad(d.getMonth()+1)+'-'+qcPad(d.getDate());
const qcLoc=d=>qcYmd(d)+'T'+qcPad(d.getHours())+':'+qcPad(d.getMinutes());
function qcNow(){const d=new Date(),W=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];const days=[];for(let k=0;k<9;k++){const x=new Date(d);x.setDate(d.getDate()+k);days.push((k===0?'اليوم ':k===1?'الغد ':'')+W[x.getDay()]+' '+qcYmd(x))}
 return {now:W[d.getDay()]+' '+qcLoc(d)+' (توقيت الإمارات)',days:days.join('، ')}}
/* قراءة «when» إلى تاريخ */
function qcWhen(w,def){if(!w)return null;const m=String(w).match(/^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?$/);if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3],m[4]?+m[4]:(def||9),m[5]?+m[5]:0,0,0);return {d,time:!!m[4]}}

function sheetQC(o){o=o||{};if(o.ctx!==undefined)QC.ctx=o.ctx;if(o.reset){QC={text:'',img:null,res:null,busy:'',ctx:QC.ctx,pend:null,imgPath:''}}
 if(o.src){const it=S.items.find(i=>i.id===o.src);if(it){QC={text:String(it.text||'').trim(),img:null,res:null,busy:'',ctx:null,pend:null,imgPath:'',src:it.id,srcUsed:0}}}
 const ai=S.aiOn;
 openSheet(`<div class="hd"><h2>${QC.src?'📲 من المشاركة':'⚡ الالتقاط السريع'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card qcbox"><textarea id="qc_x" class="qcx" rows="4" placeholder="اكتب ما يجول في ذهنك كيفما كان: فكرة، مهمة، موعد، تذكير، قسط، مصروف، فائدة، خاطرة…">${esc(QC.text||'')}</textarea>
  <div id="qc_img">${qcImgHTML()}</div>
  <div class="qcb"><button class="qmic ${REC?'on':''}" data-act="qc_mic" aria-label="تكلّم">${ic('mic')}</button><button class="qcam" data-act="qc_cam" aria-label="صورة">📷</button><span class="qhint" id="qc_h">${esc(QC.busy||'')}</span></div></div>
 ${ai?`<button class="btn s w qcgo" data-act="qc_go" ${QC.busy?'disabled':''}>✨ افهم وصنّف</button>`:`<div class="spnote">الذكاء غير مفعّل، فيُحفظ ما تكتبه في صندوق الالتقاط كما هو.</div>`}
 <div class="qcrow"><button class="btn g" data-act="qc_raw">📥 احفظ دون تصنيف</button><span class="qclk">${ai?'<a class="lnk" data-act="lab_open_list">🧪 مختبر الأفكار</a>':''}<a class="lnk" data-act="qc_full">✍️ المحرر الكامل</a></span></div>
 <div id="qc_res">${qcResHTML()}</div>
 <input type="file" id="qc_file" accept="image/*" hidden>`);
 const t=$('#qc_x');t.oninput=()=>{QC.text=t.value;if(!QC.src)S.qdraft=t.value};if(QC.src&&S.aiOn&&!QC.res&&QC.text)setTimeout(()=>qcGo(),120);if(!QC.res&&!o.cam)setTimeout(()=>{try{t.focus()}catch(e){}},200);
 t.onkeydown=e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();ai?A.qc_go():A.qc_raw()}};
 const f=$('#qc_file');f.onchange=async()=>{const x=f.files&&f.files[0];f.value='';if(!x)return;const b=await compressImg(x);if(QC.img&&QC.img.url)URL.revokeObjectURL(QC.img.url);QC.img={blob:b,url:URL.createObjectURL(b)};QC.imgPath='';const w=$('#qc_img');if(w)w.innerHTML=qcImgHTML();if(S.aiOn&&!QC.res)A.qc_go()};
 if(o.cam)f.click();if(o.mic)setTimeout(()=>A.qc_mic(),150)}
function qcImgHTML(){return QC.img?`<div class="qcim"><img src="${QC.img.url}" alt=""><button class="ib" data-act="qc_imgx" aria-label="إزالة الصورة">${ic('x')}</button></div>`:''}
function qcHint(t){QC.busy=t||'';const h=$('#qc_h');if(h)h.textContent=QC.busy;const g=$('.qcgo');if(g)g.disabled=!!QC.busy}

/* البطاقات */
function qcResHTML(){const R=QC.res;if(!R)return '';const open=R.filter(x=>!x.st);
 if(!R.length)return `<div class="spnote">لم أفهم أمراً واضحاً، فاحفظه دون تصنيف أو أعد صياغته.</div>`;
 return `<div class="qch"><b>فهمتُ ${R.length===1?'أمراً واحداً':R.length===2?'أمرين':R.length+(R.length>10?' أمراً':' أمور')}</b>${open.length>1?`<button class="btn s sm" data-act="qc_all">✓ نفّذ الكل (${open.length})</button>`:''}</div>${R.map((x,i)=>qcCard(x,i)).join('')}`}
function qcCard(x,i){const [e,n]=QCK[x.k]||QCK.note;
 if(x.st)return `<div class="card qcc ${x.st}"><div class="qcct"><span>${e}</span><b>${esc(x.t||n)}</b></div><div class="qcdone">${x.st==='skip'?'تُرك':'✓ '+esc(x.msg||'نُفّذ')}${x.lab&&x.iid?` · <a class="lnk" data-act="open" data-id="${x.iid}">🧪 التقييم</a>`:''}</div></div>`;
 const sel=`<select class="qck" id="qc_k${i}" data-i="${i}">${Object.entries(QCK).map(([k,v])=>`<option value="${k}" ${k===x.k?'selected':''}>${v[0]} ${v[1]}</option>`).join('')}</select>`;
 const w=qcWhen(x.when),dv=w?qcYmd(w.d):'',tv=w&&w.time?qcPad(w.d.getHours())+':'+qcPad(w.d.getMinutes()):'';
 let f='';
 if(x.k==='task')f=`<div class="two"><div><label class="l">الموعد النهائي</label><input type="date" class="f" id="qc_d${i}" value="${dv}"></div><div><label class="l">الساعة (اختياري)</label><input type="time" class="f" id="qc_h${i}" value="${tv}"></div></div>`;
 else if(x.k==='remind'||x.k==='event')f=`<div class="two"><div><label class="l">اليوم</label><input type="date" class="f" id="qc_d${i}" value="${dv||qcYmd(new Date())}"></div><div><label class="l">الساعة</label><input type="time" class="f" id="qc_h${i}" value="${tv||(x.k==='remind'?'09:00':'')}"></div></div>
  <div class="two"><div><label class="l">التكرار</label><select class="f" id="qc_r${i}">${[['','مرة واحدة'],['DAILY','يومياً'],['WEEKLY','أسبوعياً'],['MONTHLY','شهرياً']].map(([k,v])=>`<option value="${k}" ${x.rr===k?'selected':''}>${v}</option>`).join('')}</select></div>
  ${x.k==='event'?`<div><label class="l">المدة</label><select class="f" id="qc_u${i}">${[[15,'15 دقيقة'],[30,'30 دقيقة'],[60,'ساعة'],[90,'ساعة ونصف'],[120,'ساعتان'],[180,'3 ساعات']].map(([k,v])=>`<option value="${k}" ${+x.dur===k?'selected':''}>${v}</option>`).join('')}</select></div>`:'<div></div>'}</div>`;
 else if(QC_FIN.has(x.k))f=`<div class="two"><div><label class="l">المبلغ (${esc(x.cur||'AED')})</label><input class="f" id="qc_a${i}" inputmode="decimal" value="${x.amt||''}"></div><div><label class="l">${x.k==='fin_ob'?'الاستحقاق القادم':'التاريخ'}</label><input type="date" class="f" id="qc_d${i}" value="${dv||qcYmd(new Date())}"></div></div>
  ${x.k==='fin_ob'?`<div class="two"><div><label class="l">التكرار</label><select class="f" id="qc_f${i}">${Object.entries(FIN_FRQ).map(([k,v])=>`<option value="${k}" ${(x.freq||'monthly')===k?'selected':''}>${v}</option>`).join('')}</select></div><div><label class="l">النوع</label><select class="f" id="qc_o${i}">${Object.entries(FIN_OBK).map(([k,v])=>`<option value="${k}" ${(x.obk||'other')===k?'selected':''}>${v[1]} ${v[0]}</option>`).join('')}</select></div></div>`:''}`;
 const dest=x.k==='task'?'يُضاف إلى «المهام»':x.k==='remind'||x.k==='event'?'يُضاف إلى تقويمك بتنبيه':x.k==='fin_ob'?(VAULT.open?'يُضاف إلى التزامات المالية':'🔒 يحتاج فتح المالية'):QC_FIN.has(x.k)?'يُرسل إلى «حركات للمراجعة» في المالية':'يُحفظ في صندوق الالتقاط، ويُقترح له مكان في المكتبة';
 const go=x.k==='fin_ob'&&!VAULT.open?'🔒 افتح المالية وأضِفه':'✓ نفّذ';
 return `<div class="card qcc" id="qc_c${i}"><div class="qcct">${sel}${x.why?`<small>${esc(x.why)}</small>`:''}</div>
 <input class="f qct" id="qc_t${i}" value="${esc(x.t||'')}" placeholder="العنوان">
 ${QC_NOTE.has(x.k)||(x.body&&x.body!==x.t)?`<textarea class="f qcbd" id="qc_b${i}" rows="${QC_NOTE.has(x.k)?4:2}">${esc(x.body||'')}</textarea>`:''}
 ${f}<div class="qcf"><span class="spnote">${dest}</span><span><button class="btn g sm" data-act="qc_skip" data-i="${i}">تجاهل</button><button class="btn s sm" data-act="qc_do" data-i="${i}">${go}</button></span></div>${S.aiOn&&(x.k==='idea'||x.k==='kh')?`<button class="btn ai w qclab" data-act="qc_lab" data-i="${i}">🧪 نفّذ واختبرها في مختبر الأفكار</button>`:''}</div>`}
function qcSync(i){const x=QC.res&&QC.res[i];if(!x||x.st)return x;const v=id=>{const e=$('#'+id+i);return e?e.value:null};
 const k=v('qc_k');if(k)x.k=k;const t=v('qc_t');if(t!==null)x.t=t.trim();const b=v('qc_b');if(b!==null)x.body=b.trim();
 const d=v('qc_d'),h=v('qc_h');if(d!==null)x.when=d?(h?d+'T'+h:d):'';const r=v('qc_r');if(r!==null)x.rr=r;const u=v('qc_u');if(u!==null)x.dur=+u;
 const a=v('qc_a');if(a!==null)x.amt=parseFloat(finDigits(a).replace(/,/g,''))||0;const f=v('qc_f');if(f!==null)x.freq=f;const o=v('qc_o');if(o!==null)x.obk=o;return x}
function qcPaint(){(QC.res||[]).forEach((x,i)=>qcSync(i));const r=$('#qc_res');if(r)r.innerHTML=qcResHTML();qcWireRes()}
function qcWireRes(){document.querySelectorAll('#qc_res .qck').forEach(s=>s.onchange=()=>{const i=+s.dataset.i;qcSync(i);qcPaint()})}

/* الفهم */
async function qcB64(b){return await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result));r.onerror=no;r.readAsDataURL(b)})}
async function qcGo(){const t=$('#qc_x');QC.text=(t?t.value:QC.text||'').trim();if(!QC.text&&!QC.img){toast('اكتب شيئاً أو صوّر أو تكلّم أولاً');return}
 if(!S.aiOn){qcRaw();return}if(QC.busy)return;qcHint(QC.img?'يقرأ الصورة ويفهم…':'يفهم ما كتبته…');
 try{const p={text:QC.text,...qcNow()};if(QC.img){p.img=await qcB64(QC.img.blob);p.mt='image/jpeg'}
  const r=await aiJ('qcap',p);QC.res=(r.items||[]).map(x=>({...x,body:x.body||(QC.img?'':QC.text)}));if(!QC.res.length&&QC.text)QC.res=[];qcHint('');const el=$('#qc_res');if(el){el.innerHTML=qcResHTML();qcWireRes();el.scrollIntoView({block:'start',behavior:'smooth'})}}
 catch(e){qcHint('');toast('تعذّر الفهم: '+e.message+'. يمكنك حفظه دون تصنيف')}}

/* الصوت: يُسجَّل ثم يُفرَّغ نصاً في المربع، ويُحذف التسجيل المؤقت */
async function qcVoice(blob,type,dur){if(dur<1)return;const ext=/mp4|aac|m4a/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm';const path=`${user.id}/qc-${uid()}.${ext}`;qcHint('يفرّغ كلامك…');
 try{const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:false});if(error)throw new Error(error.message);
  const {data:su}=await sb.storage.from('media').createSignedUrls([path],600);const {data}=await sb.auth.getSession();
  const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:[su[0].signedUrl],name:'qc.'+ext,mime:ext==='m4a'?'audio/mp4':ext==='ogg'?'audio/ogg':'audio/webm'})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح خدمة التفريغ غير مضبوط':j.error||'تعذّر التفريغ');
  const txt=(j.segs&&j.segs.length?j.segs.map(p=>p.x).join(' '):(j.text||'')).trim();
  try{await sb.storage.from('media').remove([path])}catch(e){}
  if(!txt){qcHint('');toast('لم يُسمع كلام واضح');return}const t=$('#qc_x');QC.text=((t?t.value:QC.text)||'').trim();QC.text=(QC.text?QC.text+'\n':'')+txt;if(t)t.value=QC.text;S.qdraft=QC.text;qcHint('');
  if(S.aiOn)qcGo()}
 catch(e){qcHint('');try{await sb.storage.from('media').remove([path])}catch(x){}toast('تعذّر التفريغ: '+e.message)}}

/* التنفيذ */
async function qcImgUp(){if(!QC.img)return null;if(QC.imgPath)return QC.imgPath;const path=`${user.id}/${uid()}.jpg`;const {error}=await sb.storage.from('media').upload(path,QC.img.blob,{contentType:'image/jpeg',upsert:false,cacheControl:'31536000'});if(error)throw new Error(error.message);QC.imgPath=path;return path}
function qcNoteItem(x){if(QC.src&&!QC.srcUsed){const o=S.items.find(i=>i.id===QC.src);if(o){const nat=x.k==='idea'?'idea':x.k==='kh'?'kh':x.k==='fw'||x.k==='sum'?'fw':natGuess(x.body||x.t,{degree:'فكرة | خاطرة'});QC.srcUsed=1;
  Object.assign(o,{text:x.body||x.t||o.text,title:x.t||o.title||autoTitle(x.body||''),notebook:QN_NB,degree:'فكرة | خاطرة',source_app:'quick',nat:nat==='task'?'kh':nat});o.__reuse=1;return o}}const nat=x.k==='idea'?'idea':x.k==='kh'?'kh':x.k==='fw'||x.k==='sum'?'fw':natGuess(x.body||x.t,{degree:'فكرة | خاطرة'});const it=fix({text:x.body||x.t,title:x.t||autoTitle(x.body||''),icon:x.k==='sum'?'📝':'',field:'صندوق الأفكار',notebook:QN_NB,degree:'فكرة | خاطرة',source_app:'quick',nat:nat==='task'?'kh':nat});return it}
async function qcCal(x,remind){const w=qcWhen(x.when,remind?9:10);if(!w){toast('حدد اليوم');return null}const start=w.d,all=!remind&&!w.time;
 const ev={title:(remind?'🔔 ':'')+(x.t||'تذكير'),start,allDay:all,dur:remind?5:(+x.dur||60),alarm:remind?'0':'30',rrule:x.rr||'',notes:x.body&&x.body!==x.t?x.body:'',url:''};
 if(!CALST&&cloud&&user)try{await calStatus()}catch(e){}const T=calTargets().map(t=>t[0]);let to=localStorage.getItem('calTarget')||'';if(!T.includes(to)||to==='file')to=T.find(t=>t!=='file')||'file';
 if(to==='google'||to==='icloud'){await calApi('add',{target:to,event:{...ev,start:start.getTime()}});setTimeout(()=>{try{loadCal(true);if(S.cm)S.cm={}}catch(e){}},1500);return (to==='google'?'أُضيف إلى تقويم Google':'أُضيف إلى تقويم iCloud')+' · '+nf({weekday:'long',day:'numeric',month:'long',...(all?{}:{hour:'numeric',minute:'2-digit'})}).format(start)}
 const ics=buildICS(ev);if(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document)location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);else download((ev.title.slice(0,40)||'موعد')+'.ics',new Blob([ics],{type:'text/calendar;charset=utf-8'}));return 'فُتحت نافذة الإضافة إلى التقويم'}
async function qcExec(i){const x=qcSync(i);if(!x||x.st)return true;
 if(x.k==='fin_ob'&&!(VAULT.open&&FIN.loaded)){if(!VAULT.open){QC.pend=i;sheetVault();return false}if(!(await finReady())){toast('تعذّر فتح المالية');return false}}
 try{let msg='';
  if(QC_NOTE.has(x.k)){if(!(x.body||x.t)){toast('النص فارغ');return false}const it=qcNoteItem(x);const p=await qcImgUp().catch(()=>null);if(p&&!QC.imgUsed){it.media=[{k:'img',p,n:'صورة الالتقاط',s:QC.img.blob.size}];QC.imgUsed=1}if(it.__reuse)delete it.__reuse;else S.items.push(it);x.iid=it.id;save();try{qnClassify(it.id)}catch(e){}msg='حُفظ'+(x.k==='note'?'ت':'')+' في صندوق الالتقاط'}
  else if(x.k==='task'){const w=qcWhen(x.when,23);const it=fix({text:x.body||x.t,title:x.t||autoTitle(x.body||''),field:'صندوق الأفكار',notebook:TASK_NB,nat:'task',task:{st:'todo',due:w?(w.time?w.d.getTime():new Date(w.d.getFullYear(),w.d.getMonth(),w.d.getDate()).getTime()):0,time:!!(w&&w.time)}});S.items.push(it);save();msg='أُضيفت إلى «المهام»'+(w?' · '+nf({weekday:'long',day:'numeric',month:'long'}).format(w.d):'')}
  else if(x.k==='remind'||x.k==='event'){msg=await qcCal(x,x.k==='remind');if(!msg)return false}
  else if(x.k==='fin_out'||x.k==='fin_in'){if(!(x.amt>0)){toast('اكتب المبلغ');return false}const d=(x.when||qcYmd(new Date())).slice(0,10);
   const {error}=await sb.from('fin_inbox').insert({user_id:user.id,src:'quick',text:`التقاط سريع (${d}): ${x.k==='fin_in'?'استلمت':'دفعت'} ${x.amt} ${x.cur==='AED'||!x.cur?'درهم':x.cur} — ${x.t||''}${x.body&&x.body!==x.t?'\n'+x.body:''}`});if(error)throw new Error(error.message);
   msg='أُرسل إلى «حركات للمراجعة» في المالية';if(VAULT.open&&FIN.loaded)setTimeout(()=>{try{finInboxPull()}catch(e){}},300)}
  else if(x.k==='fin_ob'){if(!(x.amt>0)){toast('اكتب المبلغ');return false}const w=qcWhen(x.when,12)||{d:new Date(Date.now()+3*864e5)};const F=finSet();
   const ob={id:finUid(),title:x.t||'التزام',amount:x.amt,cur:x.cur||F.cur||'AED',kind:x.obk||'other',freq:x.freq||'monthly',due:w.d.getTime(),remind:(F.rem&&F.rem.days)||3,ent:FIN.ent||F.ents[0].id,cat:QC_OBK[x.obk]||'أخرى',active:true,meta:{src:'quick'},created:Date.now()};
   if(!(await finPut('fin_ob',ob)))return false;FIN.ob.push(ob);msg='أُضيف إلى التزامات المالية · '+FIN_FRQ[ob.freq]}
  x.st='done';x.msg=msg;return true}
 catch(e){toast('تعذّر التنفيذ: '+e.message);return false}}
function qcAfter(){qcPaint();const R=QC.res||[];if(R.length&&R.every(x=>x.st)){const n=R.filter(x=>x.st==='done').length;QC.text='';S.qdraft='';const t=$('#qc_x');if(t)t.value='';if(QC.img&&QC.img.url)URL.revokeObjectURL(QC.img.url);QC.img=null;const w=$('#qc_img');if(w)w.innerHTML='';
  const src=QC.src;if(src){qcShareDone(src);QC.src=null}
  setTimeout(()=>{const R2=QC.res;if(R2===R){closeSheet();QC.res=null;QC.imgPath='';QC.imgUsed=0;render();toast(n?'✓ نُفّذ '+(n===1?'أمر واحد':n===2?'أمران':n+(n>10?' أمراً':' أمور')):'تُرك كل شيء');if(src){const nx=qcShares()[0];if(nx)setTimeout(()=>sheetQC({src:nx.id}),700)}}},n?1100:300)}}
/* انتظر تحميل المالية حتى لو بدأه جزء آخر من التطبيق قبلنا (إصلاح v2.42: كان الالتزام لا يُضاف) */
async function finReady(){await finLoad();for(let k=0;k<60&&FIN.loading;k++)await new Promise(r=>setTimeout(r,200));if(!FIN.loaded){await finLoad();for(let k=0;k<60&&FIN.loading;k++)await new Promise(r=>setTimeout(r,200))}return !!FIN.loaded}
/* المشاركات النصية الواردة من اختصار iOS: تمر بالالتقاط السريع عند فتح التطبيق (v2.41) */
const qcShares=()=>{const D=new Set(PREFS.qcDone||[]);return S.items.filter(i=>i.source_app==='share'&&i.field==='صندوق الأفكار'&&i.notebook==='للفرز'&&!D.has(i.id)&&String(i.text||'').trim()).sort((a,b)=>(a.created||0)-(b.created||0))};
function qcShareDone(id){PREFS.qcDone=(PREFS.qcDone||[]).filter(x=>x!==id).concat([id]).slice(-400);try{prefsSave()}catch(e){}}
function qcShareBar(){if(!S.aiOn)return '';const L=qcShares();if(!L.length)return '';return `<button class="qcsh" data-act="qc_shares"><span>📲</span><span><b>وصل من المشاركة (${L.length})</b><small>${esc(String(L[0].text).replace(/\s+/g,' ').slice(0,70))}${L.length>1?' …':''}</small></span><span class="qcshg">افهمها ✨</span></button>`}
function qcRaw(){const t=$('#qc_x');QC.text=(t?t.value:QC.text||'').trim();if(!QC.text&&!QC.img){toast('اكتب شيئاً أولاً');return}
 QC.res=[{k:'note',t:QC.text?autoTitle(QC.text):'صورة',body:QC.text||'صورة من الالتقاط السريع',why:''}];qcExec(0).then(ok=>{if(ok)qcAfter()})}

/* بعد فتح المالية لالتزام معلّق: تُحمَّل المالية وتعود بطاقات الالتقاط كما كانت */
{const _vo=vaultOpen;vaultOpen=function(){const r=_vo.apply(this,arguments);if(QC.pend!=null&&QC.res){const i=QC.pend;QC.pend=null;setTimeout(async()=>{try{await finReady()}catch(e){}sheetQC();qcWireRes();if(await qcExec(i))qcAfter();else qcPaint()},350)}return r}}

/* الصوت عبر المسجّل الموحد */
Object.assign(A,{
 qc_open:()=>sheetQC(),qc_shares:()=>{const nx=qcShares()[0];if(nx)sheetQC({src:nx.id});else toast('لا مشاركات جديدة')},new_full:()=>{const c=S.tab==='lib'&&hereCtx();sheetCapture(null,c||undefined)},qc_open_mic:()=>sheetQC({mic:1}),qc_open_cam:()=>sheetQC({cam:1}),
 qc_go:()=>qcGo(),qc_raw:()=>qcRaw(),
 qc_mic:()=>{if(!REC){if(!cloud||!user){toast('الصوت يحتاج تسجيل الدخول');return}REC_TO=qcVoice}qnRec()},
 qc_cam:()=>{const f=$('#qc_file');if(f)f.click()},
 qc_imgx:()=>{if(QC.img&&QC.img.url)URL.revokeObjectURL(QC.img.url);QC.img=null;QC.imgPath='';const w=$('#qc_img');if(w)w.innerHTML=''},
 qc_full:()=>{const t=$('#qc_x');const tx=(t?t.value:QC.text||'').trim();const c=QC.ctx||{};closeSheet();sheetCapture(null,{...c,text:tx})},
 qc_do:async d=>{const b=$(`#qc_c${d.i} [data-act=qc_do]`);if(b)b.disabled=true;if(await qcExec(+d.i))qcAfter();else{const b2=$(`#qc_c${d.i} [data-act=qc_do]`);if(b2)b2.disabled=false}},
 /* حفظ الفكرة ثم حكم أولي عليها، ومنه إلى المختبر (طلب يحيى، 2 يناير 2027). وإن بقيت بطاقات أخرى جرى التقييم في الخلفية */
 qc_lab:async(d,el)=>{const i=+d.i,x=QC.res&&QC.res[i];if(!x)return;if(el)el.disabled=true;if(!(await qcExec(i))){if(el&&el.isConnected)el.disabled=false;return}x.lab=1;const last=(QC.res||[]).every(y=>y.st);qcAfter();if(!x.iid)return;labQuick(x.iid);if(last){QC.res=null;QC.imgPath='';QC.imgUsed=0;closeSheet();render();sheetItem(x.iid);setTimeout(()=>{const q=document.querySelector('#sheet .labq');if(q)q.scrollIntoView({block:'center'})},350)}},
 qc_skip:d=>{qcSync(+d.i);const x=QC.res[+d.i];if(x)x.st='skip';qcAfter()},
 qc_all:async()=>{const R=QC.res||[];R.forEach((x,i)=>qcSync(i));const order=R.map((x,i)=>i).filter(i=>!R[i].st).sort((a,b)=>(R[a].k==='fin_ob')-(R[b].k==='fin_ob'));
  for(const i of order){if(!(await qcExec(i)))break}qcAfter()}
});
