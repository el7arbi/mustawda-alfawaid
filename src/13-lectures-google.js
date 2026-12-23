/* ---------- المحاضرات: تسجيل أو رفع، ثم تفريغ (ElevenLabs) وتلخيص وبطاقات (v1.96) ---------- */
const LC_SEG=10*60*1000,LC_PART=45*1024*1024,LC_MAX=300*1024*1024,LC_INF='صندوق الأفكار',LC_INN='المحاضرات';
const LC_ST={rec:['🎙','يُسجَّل الآن'],up:['⬆','يُرفع التسجيل'],stt:['✍️','يُفرَّغ'],tx:['📄','فُرِّغ'],ai:['✨','يُلخَّص'],rev:['👀','بانتظار مراجعتك'],done:['✓','في المكتبة'],err:['⚠️','تعذّر']};
const LC_OKM=['audio/mp4','audio/m4a','audio/x-m4a','audio/aac','audio/webm','audio/ogg','audio/mpeg','audio/wav','video/mp4','video/quicktime','video/webm'];
let LCREC=null,LCQ=Promise.resolve(),LCBUSY={},LCKEY=null;
const LC_MODE={ideas:['💡','ملخص الأفكار والفوائد','للمضمون: الأفكار الرئيسة والفوائد، مع بطاقات المراجعة'],full:['🧭','ملخص شامل','لفهم المحاضرة ومحاضرها: تقسيمها، وأسلوب العرض، والأدلة والحقائق، مع الأفكار والفوائد'],raw:['📄','تفريغ كامل فقط','النص كاملاً منقّحاً، ثم تطلب منه ما تريد متى شئت']};
const lcModeSel=(name,cur)=>`<div class="lcmode">${Object.entries(LC_MODE).map(([k,[e,t,d]])=>`<label class="lcm"><input type="radio" name="${name}" value="${k}" ${k===cur?'checked':''}><span><b>${e} ${t}</b><small>${d}</small></span></label>`).join('')}</div>`;
const lcModeOf=name=>(document.querySelector('input[name='+name+']:checked')||{}).value||'ideas';
const lcList=()=>PREFS.lects||(PREFS.lects=[]);
const lcGet=id=>lcList().find(x=>x.id===id);
const lcT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
function lcUpd(L,patch){Object.assign(L,patch||{});prefsSave();const sh=$('#lcsheet');if(sh&&sh.dataset.id===L.id&&!(L.st==='rev'&&$('#lc_f')))sheetLect(L.id);if(S.tab==='learn'&&S.lnSec==='lect'&&!$('#sheet.on'))render()}
/* حفظ مؤقت للتسجيل في الجهاز حتى يكتمل رفعه */
const lcDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('moeen-lect',1);r.onupgradeneeded=()=>r.result.createObjectStore('b');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function idbDo(mode,fn){const d=await lcDB();return new Promise((ok,no)=>{const t=d.transaction('b',mode);const st=t.objectStore('b');let out;const q=fn(st);if(q)q.onsuccess=()=>{out=q.result};t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error)})}
const idbPut=(k,v)=>idbDo('readwrite',st=>st.put(v,k)),idbGet=k=>idbDo('readonly',st=>st.get(k)),idbDel=k=>idbDo('readwrite',st=>st.delete(k)),idbKeys=()=>idbDo('readonly',st=>st.getAllKeys());
function lcMime(t){const b=String(t||'').split(';')[0].toLowerCase();return LC_OKM.includes(b)?b:'audio/mp4'}
function lcExt(t,name){const m=String(name||'').match(/\.([a-z0-9]{2,5})$/i);if(m)return m[1].toLowerCase();const b=lcMime(t);return b.includes('webm')?'webm':b.includes('mpeg')?'mp3':b.includes('wav')?'wav':b.includes('ogg')?'ogg':b.includes('quicktime')?'mov':b.startsWith('video')?'mp4':'m4a'}
async function lcKey(){if(LCKEY!==null)return LCKEY;try{const {data}=await sb.auth.getSession();const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'ping'})});const j=await r.json();LCKEY=!!j.ready}catch(e){LCKEY=false}return LCKEY}
function lcInbox(){PREFS.shelves=PREFS.shelves||{};const L=PREFS.shelves[LC_INF]=PREFS.shelves[LC_INF]||[];if(!L.includes(LC_INN)){L.push(LC_INN);applyPrefs();prefsSave()}}
function lcNew(o){const L=Object.assign({id:'lc'+uid(),t:'',by:'',dt:new Date().toISOString().slice(0,10),src:'file',keep:false,st:'up',segs:[],prog:'',err:'',res:null,ids:[],txId:'',created:Date.now()},o);lcList().unshift(L);prefsSave();return L}
/* الرفع: الملف الكبير يُقسَّم أجزاءً دون حد المخزن، ويجمعها الخادم */
async function lcUpBlob(L,k,blob,name){const seg=L.segs[k]=L.segs[k]||{k,parts:[],mime:lcMime(blob.type),ext:lcExt(blob.type,name),size:blob.size,up:false,tx:false};
 const n=Math.max(1,Math.ceil(blob.size/LC_PART));
 for(let j=seg.parts.length;j<n;j++){const part=blob.slice(j*LC_PART,Math.min(blob.size,(j+1)*LC_PART));const p=`${user.id}/lect/${L.id}/${k}-${j}.${seg.ext}`;let ok=false,er='';
  for(let t=0;t<3&&!ok;t++){const {error}=await sb.storage.from('media').upload(p,part,{contentType:seg.mime,upsert:true});if(!error)ok=true;else{er=error.message;await new Promise(r=>setTimeout(r,1500*(t+1)))}}
  if(!ok)throw new Error('تعذّر رفع جزء من التسجيل: '+er);seg.parts.push(p);if(n>1)lcUpd(L,{prog:`رُفع ${j+1} من ${n} أجزاء`})}
 seg.up=true;prefsSave();return seg}
async function lcFlushIDB(L){const ks=(await idbKeys().catch(()=>[])).filter(k=>String(k).startsWith(L.id+':')).sort((a,b)=>+String(a).split(':')[1]-+String(b).split(':')[1]);
 for(const key of ks){const k=+String(key).split(':')[1];const v=await idbGet(key);if(v&&v.blob){await lcUpBlob(L,k,v.blob,v.name);await idbDel(key)}}}
/* التفريغ */
function lcTxItem(L){let i=L.txId&&S.items.find(x=>x.id===L.txId);if(!i){lcInbox();i=fix({title:'التفريغ الكامل: '+(L.t||'محاضرة'),text:'',field:LC_INF,notebook:LC_INN,type:'محاضرة',degree:'نص منقول',source:L.t||'',author:L.by||'',source_app:'lect',source_ref:L.id,created:Date.now(),next:Date.now()});S.items.push(i);L.txId=i.id}return i}
async function lcStt(L){if(LCBUSY[L.id])return;LCBUSY[L.id]=1;try{await lcFlushIDB(L);
 if(!(await lcKey())){lcUpd(L,{st:'err',err:'مفتاح ElevenLabs غير مضبوط بعد في Vercel (ELEVENLABS_API_KEY). أضفه ثم اضغط «أعد المحاولة».'});return}
 const segs=L.segs.filter(s=>s&&s.up);if(!segs.length){lcUpd(L,{st:'err',err:'لا يوجد تسجيل مرفوع لهذه المحاضرة.'});return}
 const it=lcTxItem(L);let off=segs.filter(s=>s.tx).reduce((a,s)=>a+(s.dur||0),0);
 for(const s of segs){if(s.tx)continue;lcUpd(L,{st:'stt',prog:segs.length>1?`يُفرَّغ الجزء ${s.k+1} من ${segs.length}`:'يُفرَّغ التسجيل… قد يستغرق دقيقة أو أكثر',err:''});
  const {data:su,error:se}=await sb.storage.from('media').createSignedUrls(s.parts,3600);if(se)throw new Error(se.message);
  const {data}=await sb.auth.getSession();const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:su.map(x=>x.signedUrl),name:`lecture.${s.ext}`,mime:s.mime})});
  const j=await r.json().catch(()=>({error:'رد غير مفهوم ('+r.status+')'}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح ElevenLabs غير مضبوط في Vercel':j.error||'تعذّر التفريغ');
  const many=(j.spk||0)>1,sp={};let n=0;const lab=x=>{if(!many||!x)return '';if(!sp[x])sp[x]=++n;return 'المتحدث '+sp[x]+': '};
  const txt=(j.segs&&j.segs.length?j.segs.map(p=>lab(p.s)+p.x):[j.text]).join('\n\n');
  it.text=(it.text?it.text+'\n\n':'')+(segs.length>1?`⏱ ${lcT(off)}\n\n`:'')+txt;
  (L.marks||[]).forEach(m=>{if(m<off-1||m>off+(j.dur||0)+1)return;const near=(j.segs||[]).filter(p=>off+p.t>=m-45&&off+p.t<=m+8).map(p=>p.x).join(' ').slice(-700);if(near){L.markTx=(L.markTx||[]).filter(x=>x.t!==m).concat([{t:m,at:lcT(m),x:near}])}});
  off+=j.dur||0;s.dur=j.dur||0;s.tx=true;save();prefsSave()}
 if(!L.keep){const ps=segs.flatMap(s=>s.parts);if(ps.length)sb.storage.from('media').remove(ps);segs.forEach(s=>{s.parts=[];s.gone=true})}
 else{it.media=(it.media||[]).concat(segs.filter(s=>s.parts.length===1).map(s=>({k:'aud',p:s.parts[0],s:s.size,n:''})));save()}
 lcUpd(L,{st:'tx',prog:'',err:''});LCBUSY[L.id]=0;await lcAfterTx(L)}
 catch(e){lcUpd(L,{st:'err',err:String(e.message||e)})}finally{LCBUSY[L.id]=0}}
/* بعد التفريغ: التفريغ الكامل وحده لا يحتاج ذكاءً، وغيره يُلخَّص */
async function lcAfterTx(L){if(L.mode==='raw'){const it=lcTxItem(L);const sg=suggest(String(it.text||'').slice(0,6000))||{};lcUpd(L,{st:'rev',res:{raw:1,place:{field:sg.field||'',notebook:sg.notebook||''}}});toast('🎧 التفريغ جاهز لمراجعتك');return}if(S.aiOn)await lcAI(L)}
/* (ب) تخريج الآيات والأحاديث التي استشهد بها المحاضر */
const lcGrade=g=>/موضوع|باطل|لا أصل|منكر|ضعيف/.test(g||'')?'bad':/صحيح|حسن|إسناده جيد|ثابت/.test(g||'')?'ok':'';
async function lcTakhrij(j){for(const r of (j.refs||[])){try{const L=await srcFetch(r.k==='hadith'?'hadith':'quran',{q:r.x});const m=L&&L[0];if(!m){r.m=null;continue}
 r.m=r.k==='hadith'?{text:String(m.text||'').slice(0,400),src:[m.muhaddith,m.source,m.page].filter(Boolean).join(' · '),grade:m.grade||'',rawi:m.rawi||''}:{text:String(m.text||'').slice(0,400),src:`سورة ${m.surah} ${m.ayah}`,grade:''}}catch(e){r.m=null}}}
const lcRefsMd=refs=>(refs||[]).filter(r=>r.m).map(r=>r.k==='hadith'?`- «${r.x}…»: ${r.m.grade?'**'+r.m.grade+'** — ':''}${r.m.src}${r.m.rawi?' (الراوي: '+r.m.rawi+')':''}`:`- ﴿${r.m.text}﴾ [${r.m.src}]`).join('\n');
/* (ج) مقارنة فوائد المحاضرة بمكتبتك */
async function lcCompare(L,j){const P=S.items.filter(i=>!isVault(i)&&i.source_ref!==L.id&&i.field!==LC_INF);if(!P.length||!(j.fawaid||[]).length)return;
 const cand=[],idx=new Map();(j.fawaid||[]).slice(0,12).forEach(w=>{kwRank(String(w.t||'')+' '+String(w.x||''),P).slice(0,3).forEach(i=>{if(!idx.has(i.id)){idx.set(i.id,cand.length);cand.push(i)}})});
 if(!cand.length)return;const raw=await ai('lectcmp',{fw:j.fawaid.slice(0,12).map((w,k)=>({i:k,t:w.t,x:w.x})),cand:cand.slice(0,40).map((i,n)=>({n,t:i.title||autoTitle(i.text),s:mdPlain(String(i.text||'')).slice(0,260)}))});const o=parseJSON(raw)||{};
 j.cmp={rel:(o.rel||[]).filter(r=>r&&cand[+r.n]&&j.fawaid[+r.f]).slice(0,30).map(r=>({f:+r.f,id:cand[+r.n].id,r:String(r.r||''),why:String(r.why||'').slice(0,200)})),neu:(o.new||[]).map(Number).filter(n=>j.fawaid[n])}}
/* (ط) تسمية المتحدثين في التفريغ */
function lcSpk(L){const it=L.txId&&S.items.find(x=>x.id===L.txId);if(!it)return [];const C={};String(it.text||'').split('\n').forEach(line=>{const m=line.match(/^(المتحدث \d+):/);if(m)C[m[1]]=(C[m[1]]||0)+1});return Object.entries(C).sort((a,b)=>b[1]-a[1])}
function lcSpkBox(L){const sp=lcSpk(L);if(!sp.length)return '';return `<div class="card"><b>🏷 المتحدثون في التفريغ</b><div class="spnote" style="margin:4px 0 6px">سمِّ كل متحدث، فيُستبدل الاسم في التفريغ كله.</div>
 ${sp.map(([a,n],k)=>`<label class="l">${a} <small>(${n} فقرة)</small></label><input class="f lc_sp" data-a="${a}" value="${esc(k===0?(L.by||'المحاضر'):'سائل')}">`).join('')}
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="lc_spk" data-id="${L.id}">طبّق الأسماء</button></div>`}
/* التلخيص والفوائد والبطاقات */
async function lcAI(L){if(LCBUSY[L.id])return;LCBUSY[L.id]=1;try{const it=lcTxItem(L);if(!String(it.text||'').trim()){lcUpd(L,{st:'err',err:'التفريغ فارغ.'});return}
 lcUpd(L,{st:'ai',prog:(L.mode==='full'?'يُعَدّ الملخص الشامل':'يُلخَّص')+' ويُستخرج منه الفوائد والبطاقات… قرابة دقيقة أو دقيقتين',err:''});
 const libs=SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>({n:d.n,nb:nbNames(d.n).filter(x=>!SYS_NB().includes(x))}));
 const P={title:L.t,by:L.by,date:L.dt,text:it.text,libs,cards:true,post:true,mode:L.mode==='full'?'full':'ideas',marks:L.markTx||[]};let j=null;
 for(let t=0;t<2&&!j;t++){try{j=parseJSON(await ai('lectsum',P))}catch(e){if(t)throw e}}
 if(!j||!j.summary)throw new Error('رد غير مفهوم من الذكاء');
 const cl=a=>Array.isArray(a)?a:[];j.fawaid=cl(j.fawaid).filter(x=>x&&(x.t||x.x)).slice(0,20);j.cards=cl(j.cards).filter(c=>c&&c.q&&c.a).slice(0,20);j.quiz=cl(j.quiz).filter(q=>q&&q.q&&Array.isArray(q.o)&&q.o.length>1).slice(0,10);
 if(!L.t&&j.title)L.t=String(j.title).slice(0,160);it.title='التفريغ الكامل: '+(L.t||j.title||'محاضرة');save();
 j.refs=cl(j.refs).filter(x=>x&&x.x).slice(0,12).map(x=>({k:/hadith|حديث/i.test(x.k)?'hadith':'ayah',x:String(x.x).slice(0,160)}));
 lcUpd(L,{prog:'يُخرَّج ما استشهد به ويُقارن بمكتبتك…'});await Promise.all([lcTakhrij(j).catch(()=>{}),lcCompare(L,j).catch(()=>{})]);
 lcUpd(L,{st:'rev',res:j,prog:''});toast('🎧 المحاضرة جاهزة لمراجعتك')}
 catch(e){lcUpd(L,{st:'err',err:String(e.message||e),aiErr:1})}finally{LCBUSY[L.id]=0}}
/* التسجيل من التطبيق: أجزاء كل 10 دقائق تُحفظ وتُرفع فوراً */
async function lcRecStart(L){if(!navigator.mediaDevices||!window.MediaRecorder){toast('التسجيل غير مدعوم في هذا المتصفح');return}
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}})}catch(e){toast('لم يُسمح باستعمال الميكروفون');lcUpd(L,{st:'err',err:'لم يُسمح باستعمال الميكروفون. اسمح به من إعدادات الآيفون ثم أعد المحاولة.'});return}
 const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x))||'';
 LCREC={L,stream,mt,k:L.segs.length,segT0:Date.now(),acc:0,run:Date.now(),paused:false,saved:0,rec:null,stopping:false,lock:null,marks:(L.marks||[]).slice()};
 const mk=()=>{const R=LCREC;const chunks=[];const rec=new MediaRecorder(R.stream,mt?{mimeType:mt,audioBitsPerSecond:64000}:{});rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{const blob=new Blob(chunks,{type:rec.mimeType||mt||'audio/mp4'});const k=R.k++;if(blob.size>2000){const key=L.id+':'+k;LCQ=LCQ.then(()=>idbPut(key,{blob,name:'rec.'+lcExt(blob.type)}).catch(()=>{})).then(()=>lcUpBlob(L,k,blob,'rec.'+lcExt(blob.type))).then(()=>idbDel(key)).then(()=>{R.saved++;lcRecPaint()}).catch(e=>{L.err='سيُعاد رفع جزء محفوظ في جهازك: '+(e.message||e);prefsSave()})}
   if(!R.stopping&&LCREC===R){R.rec=mk();R.rec.start(5000);R.segT0=Date.now()}else if(R.stopping)lcRecDone(R)};return rec};
 LCREC.rec=mk();LCREC.rec.start(5000);
 try{LCREC.lock=await navigator.wakeLock.request('screen')}catch(e){}
 LCREC.tick=setInterval(()=>{const R=LCREC;if(!R)return;if(!R.paused&&Date.now()-R.segT0>=LC_SEG&&R.rec.state==='recording')R.rec.stop();lcRecPaint()},1000);
 lcUpd(L,{st:'rec',prog:'',err:''})}
function lcRecSecs(){const R=LCREC;return R?(R.acc+(R.paused?0:Date.now()-R.run))/1000:0}
function lcRecPaint(){const R=LCREC;if(!R)return;const t=$('#lc_tm');if(t)t.textContent=lcT(lcRecSecs());const s=$('#lc_sv');if(s)s.textContent=R.saved?`رُفع ${R.saved} ${R.saved===1?'جزء':'أجزاء'} من التسجيل بأمان`:'يُحفظ تلقائياً كل 10 دقائق'}
function lcRecPause(){const R=LCREC;if(!R)return;if(R.paused){R.rec.resume();R.paused=false;R.run=Date.now()}else{R.rec.pause();R.paused=true;R.acc+=Date.now()-R.run}sheetLect(R.L.id)}
function lcRecStop(){const R=LCREC;if(!R)return;R.stopping=true;if(!R.paused)R.acc+=Date.now()-R.run;try{R.rec.state!=='inactive'?R.rec.stop():lcRecDone(R)}catch(e){lcRecDone(R)}}
function lcRecDone(R){clearInterval(R.tick);R.stream.getTracks().forEach(t=>t.stop());try{R.lock&&R.lock.release()}catch(e){}const L=R.L;L.dur=Math.round((R.acc)/1000);L.marks=R.marks;LCREC=null;lcUpd(L,{st:'up',prog:'يكتمل رفع التسجيل…'});LCQ.then(()=>lcStt(L))}
document.addEventListener('visibilitychange',()=>{const R=LCREC;if(!R)return;if(document.visibilityState==='hidden'){if(!R.paused&&R.rec.state==='recording')R.rec.stop()}else{try{navigator.wakeLock.request('screen').then(l=>R.lock=l)}catch(e){}}});
/* الملف المرفوع */
async function lcFile(f){if(!f)return;if(f.size>LC_MAX){toast('الملف أكبر من 300 ميغابايت. صدّر الصوت وحده ثم ارفعه.');return}
 const L=lcNew({t:($('#ln_t')||{}).value||f.name.replace(/\.[^.]+$/,''),by:($('#ln_by')||{}).value||'',keep:!!($('#ln_keep')||{}).checked,mode:lcModeOf('ln_mode'),src:'file',prog:'يبدأ الرفع…'});sheetLect(L.id);
 try{await lcUpBlob(L,0,f,f.name);lcUpd(L,{prog:''});await lcStt(L)}catch(e){lcUpd(L,{st:'err',err:String(e.message||e)})}}
/* الحفظ في المكتبة */
const lcSumTitle=(m,t)=>(m==='full'?'الملخص الشامل: ':'ملخص الأفكار والفوائد: ')+t;
function lcMakeItems(L,r,pl,o){const t=L.t||pl.tp;const base={field:pl.f,notebook:pl.nb,topic:pl.tp,type:'محاضرة',source:t,author:L.by||'',source_app:'lect',source_ref:L.id,created:Date.now(),next:Date.now()};const ids=[];const AR=['أ','ب','ج','د','هـ','و'];
 if(o.sum||o.cards){const cards=o.cards?(r.cards||[]).map(c=>({id:uid(),t:c.t==='cloze'?'cloze':'qa',q:String(c.q).slice(0,600),a:String(c.a).slice(0,1500),b:0,due:0})).concat((r.quiz||[]).map(q=>({id:uid(),t:'qa',q:(String(q.q)+'\n'+q.o.slice(0,6).map((x,k)=>AR[k]+') '+x).join('\n')).slice(0,600),a:(AR[+q.c||0]+') '+(q.o[+q.c||0]||'')+(q.e?' — '+q.e:'')).slice(0,1500),b:0,due:0}))):[];
  const rf=lcRefsMd(r.refs);const sm=fix(Object.assign({},base,{title:lcSumTitle(r.mode,t),text:String(r.summary||'')+(rf?'\n\n## تخريج الشواهد\n'+rf:'')+'\n\n— '+[L.by?'المحاضر: '+L.by:'',L.dt||''].filter(Boolean).join(' · '),degree:'تلخيص',qa:cards.length?cards:null}));S.items.push(sm);ids.push(sm.id)}
 if(o.sum)(r.fawaid||[]).forEach((w,k)=>{if(o.fw&&!o.fw.includes(k))return;const rel=((r.cmp&&r.cmp.rel)||[]).filter(x=>x.f===k&&S.items.some(y=>y.id===x.id));const it=fix(Object.assign({},base,{title:String(w.t||'').slice(0,160),text:String(w.x||w.t||'')+(rel.length?'\n\n'+rel.map(x=>`↔ ${x.r}: «${(S.items.find(y=>y.id===x.id)||{}).title||''}» — ${x.why}`).join('\n'):''),degree:'تلخيص',links:(ids.length?[ids[0]]:[]).concat(rel.map(x=>x.id))}));S.items.push(it);ids.push(it.id);rel.forEach(x=>{const y=S.items.find(z=>z.id===x.id);if(y)y.links=[...new Set((y.links||[]).concat([it.id]))]})});
 if(o.post&&r.post&&(r.post.ig||r.post.x)){const it=fix(Object.assign({},base,{title:'مسودة منشور: '+t,text:[r.post.ig?'## إنستغرام\n'+r.post.ig:'',r.post.x?'## إكس\n'+r.post.x:''].filter(Boolean).join('\n\n'),degree:'تأليفي'}));S.items.push(it);ids.push(it.id)}
 if(ids.length>1){const sm=S.items.find(x=>x.id===ids[0]);if(sm)sm.links=[...new Set((sm.links||[]).concat(ids.slice(1)))]}
 return ids}
function lcSaveLib(L){const r=L.res||{};const f=$('#lc_f').value,nb=$('#lc_nb').value,tp=($('#lc_tp').value||L.t||'محاضرة').trim().replace(/>/g,'›'),t=($('#lc_t').value||L.t||tp).trim();
 const ON={};['lc_o_sum','lc_o_cards','lc_o_tx','lc_o_post'].forEach(id=>{const x=$('#'+id);ON[id]=!!(x&&x.checked)});if(!f||!nb){toast('اختر المكتبة والرف');return}
 if(r.raw){ON.lc_o_tx=true;ON.lc_o_sum=ON.lc_o_cards=ON.lc_o_post=false}
 L.t=t;const pl={f,nb,tp};const fw=[...document.querySelectorAll('.lc_fw:checked')].map(x=>+x.value);
 const ids=r.raw?[]:lcMakeItems(L,Object.assign({mode:L.mode},r),pl,{sum:ON.lc_o_sum,cards:ON.lc_o_cards,post:ON.lc_o_post,fw});
 const tx=S.items.find(x=>x.id===L.txId);
 if(tx){if(ON.lc_o_tx){Object.assign(tx,{field:f,notebook:nb,topic:tp,title:'التفريغ الكامل: '+t,source:t,author:L.by||''});ids.push(tx.id)}else{S.items=S.items.filter(x=>x.id!==tx.id);L.txId=''}}
 save();lcUpd(L,{st:'done',ids,place:pl,res:null,doneAt:Date.now(),made:r.raw?[]:[L.mode]});toast('حُفظت المحاضرة في «'+f+' › '+nb+'» ✓');if(ON.lc_o_tx&&tx&&S.aiOn&&(r.raw?(($('#lc_clean')||{checked:true}).checked!==false):true))lcClean(L)}
/* بعد الحفظ: تلخيص إضافي بنوع آخر، أو طلب حر من التفريغ */
async function lcMore(L,mode){const it=S.items.find(x=>x.id===L.txId);if(!it||!L.place){toast('لا يوجد تفريغ محفوظ لهذه المحاضرة');return}if(LCBUSY[L.id])return;LCBUSY[L.id]=1;
 try{lcUpd(L,{work:(mode==='full'?'يُعَدّ الملخص الشامل':'يُعَدّ ملخص الأفكار والفوائد')+'…'});const libs=[];let j=null;
  for(let k=0;k<2&&!j;k++){try{j=parseJSON(await ai('lectsum',{title:L.t,by:L.by,date:L.dt,text:it.text,libs,cards:true,post:false,mode}))}catch(e){if(k)throw e}}
  if(!j||!j.summary)throw new Error('رد غير مفهوم');j.mode=mode;const ids=lcMakeItems(L,j,L.place,{sum:true,cards:true,post:false});save();
  lcUpd(L,{work:'',ids:(L.ids||[]).concat(ids),made:[...new Set((L.made||[]).concat([mode]))]});toast('أُضيف '+lcSumTitle(mode,'').replace(/: $/,'')+' إلى مجلد المحاضرة ✓')}
 catch(e){L.work='تعذّر: '+(e.message||e)}finally{LCBUSY[L.id]=0;lcUpd(L)}}
async function lcAsk(L,q){const it=S.items.find(x=>x.id===L.txId);if(!it||!L.place){toast('لا يوجد تفريغ محفوظ لهذه المحاضرة');return}q=String(q||'').trim();if(q.length<4){toast('اكتب طلبك');return}if(LCBUSY[L.id])return;LCBUSY[L.id]=1;
 try{lcUpd(L,{work:'يُنفَّذ طلبك…'});const md=String(await ai('lectask',{ask:q,title:L.t,by:L.by,text:it.text})||'').trim();if(!md)throw new Error('رد فارغ');
  const m=md.match(/^#\s+(.+)\n/);const title=(m?m[1]:q).slice(0,140);const body=m?md.slice(m[0].length).trim():md;
  const x=fix({title:title+' — '+(L.t||'محاضرة'),text:body+'\n\n— الطلب: '+q,field:L.place.f,notebook:L.place.nb,topic:L.place.tp,type:'محاضرة',degree:'تلخيص',source:L.t||'',author:L.by||'',source_app:'lect',source_ref:L.id,created:Date.now(),next:Date.now(),links:[it.id]});S.items.push(x);save();
  lcUpd(L,{work:'',ids:(L.ids||[]).concat([x.id])});closeSheet();sheetItem(x.id)}
 catch(e){L.work='تعذّر: '+(e.message||e)}finally{LCBUSY[L.id]=0;lcUpd(L)}}
async function lcClean(L){const it=S.items.find(x=>x.id===L.txId);if(!it||LCBUSY[L.id+'c'])return;LCBUSY[L.id+'c']=1;const P=String(it.text||'').split(/\n{2,}/),C=[];let cur='';
 P.forEach(p=>{if((cur+p).length>6000&&cur){C.push(cur);cur=''}cur+=(cur?'\n\n':'')+p});if(cur)C.push(cur);const out=[];
 try{for(let k=0;k<C.length;k++){lcUpd(L,{clean:`يُنقَّح التفريغ ${k+1} من ${C.length}`});if(/^⏱ /.test(C[k].trim())&&C[k].trim().length<12){out.push(C[k]);continue}let x='';try{x=String(await ai('lectclean',{text:C[k]})||'').trim()}catch(e){x=''}out.push(x&&x.length>C[k].length*.45?x:C[k])}
  it.text=out.join('\n\n');save();lcUpd(L,{clean:'نُقّح ✓'})}catch(e){lcUpd(L,{clean:'تعذّر التنقيح، وبقي التفريغ كما هو'})}finally{LCBUSY[L.id+'c']=0}}
function lcDel(L){if(!confirm('حذف هذه المحاضرة من القائمة؟'+(L.st!=='done'?'\nسيُحذف تفريغها والتسجيل غير المكتمل.':'\nالبطاقات المحفوظة في المكتبة تبقى.')))return;
 if(L.st!=='done'){if(L.txId)S.items=S.items.filter(x=>x.id!==L.txId);const ps=L.segs.flatMap(s=>s.parts||[]);if(ps.length)sb.storage.from('media').remove(ps);idbKeys().then(ks=>ks.filter(k=>String(k).startsWith(L.id+':')).forEach(idbDel)).catch(()=>{});save()}
 PREFS.lects=lcList().filter(x=>x.id!==L.id);prefsSave();closeSheet();render()}
async function lcResume(){if(!cloud||!user)return;for(const L of lcList()){if(LCBUSY[L.id]||(LCREC&&LCREC.L===L))continue;
 if(L.st==='rec'){L.st='up';prefsSave()}
 if(L.st==='up'||L.st==='stt'){if(await lcKey())lcStt(L)}else if(L.st==='ai'&&S.aiOn)lcAI(L)}}
/* الواجهة */
function vLect(){const Ls=lcList();
 return `<div class="card"><b>🎧 المحاضرات</b><div class="spnote" style="margin:4px 0 10px">سجّل المحاضرة أو ارفع تسجيلها، فتُفرَّغ نصاً، ثم تُستخرج منها الفوائد والملخص وبطاقات المراجعة، وتحفظها في المكان الذي تختاره.</div><button class="btn ai w" style="width:100%" data-act="lc_new">＋ محاضرة جديدة</button></div>
 ${Ls.length?`${vwBar('محاضراتي','nav','lect',VW_NAV,'list')}<div class="${navCls('lect')}">${Ls.map(L=>{const st=LC_ST[L.st]||LC_ST.err;return `<button class="setrow" data-act="lc_open" data-id="${L.id}"><span class="sei">${st[0]}</span><span class="set"><b>${esc(L.t||'محاضرة بلا عنوان')}</b><small>${st[1]}${L.by?' · '+esc(L.by):''}${L.dur?' · '+lcT(L.dur):''}${L.place?' · '+esc(L.place.f+' › '+L.place.nb):''}</small></span><span class="sech">${ic('chev')}</span></button>`}).join('')}</div>`:'<div class="empty">لا محاضرات بعد.</div>'}`}
function sheetLectNew(){openSheet(`<div class="hd"><h2>🎧 محاضرة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">العنوان (اختياري، يقترحه الذكاء إن تركته)</label><input id="ln_t" class="f" placeholder="مثل: مهارات الحوار الأسري">
 <label class="l">المحاضر</label><input id="ln_by" class="f" placeholder="اسم المحاضر">
 <label class="l">ماذا تريد منها؟</label>${lcModeSel('ln_mode','ideas')}
 <label class="pchk" style="margin-top:10px"><input type="checkbox" id="ln_keep"> احفظ التسجيل الصوتي مع المحاضرة (يشغل مساحة من المخزن)</label>
 <div id="ln_key" class="spnote" style="margin-top:8px"></div></div>
 <div class="lcsrc"><button class="lcbig" data-act="lc_rec"><span>🎙</span><b>سجّل الآن</b><small>يُحفظ كل 10 دقائق</small></button>
 <label class="lcbig"><span>📁</span><b>ارفع ملفاً</b><small>صوت أو فيديو حتى 300 ميغابايت، ومنه جوجل درايف</small><input id="ln_file" type="file" accept="audio/*,video/*,.m4a,.mp3,.wav,.aac,.ogg,.webm,.mp4,.mov" hidden></label>
 <button class="lcbig" data-act="lc_paste"><span>📋</span><b>الصق تفريغاً</b><small>نص جاهز يُلخَّص مباشرة</small></button></div>
 <div id="ln_pw" hidden><textarea id="ln_tx" class="f" style="min-height:180px;font-family:inherit;font-size:15px" placeholder="الصق نص المحاضرة هنا"></textarea><button class="btn ai w" style="width:100%;margin-top:8px" data-act="lc_pastego">${ic('spark')} لخّص واستخرج الفوائد</button></div>`);
 const fi=$('#ln_file');if(fi)fi.onchange=()=>lcFile(fi.files[0]);
 lcKey().then(ok=>{const k=$('#ln_key');if(k)k.innerHTML=ok?'✓ خدمة التفريغ جاهزة':'⚠️ خدمة التفريغ غير مفعّلة بعد: أضف المفتاح <bdi dir="ltr">ELEVENLABS_API_KEY</bdi> في إعدادات Vercel. يمكنك الآن لصق تفريغ جاهز.'})}
function sheetLect(id){const L=lcGet(id);if(!L)return;const st=LC_ST[L.st]||LC_ST.err,r=L.res||{};
 const head=`<div class="hd" id="lcsheet" data-id="${L.id}"><h2>${st[0]} ${esc(L.t||'محاضرة جديدة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin:-4px 0 10px">${st[1]}${L.by?' · '+esc(L.by):''}${L.dt?' · '+L.dt:''}${L.dur?' · '+lcT(L.dur):''}</div>`;
 let body='';
 if(L.st==='rec'&&LCREC&&LCREC.L===L)body=`<div class="card lcrec"><div class="lcdot ${LCREC.paused?'pz':''}"></div><div id="lc_tm" class="lctm">${lcT(lcRecSecs())}</div><div id="lc_sv" class="spnote"></div>
  <button class="btn w lcmark" style="width:100%;margin-top:14px" data-act="lc_mark">📌 لحظة مهمة <span id="lc_mk">${LCREC.marks.length?'('+LCREC.marks.length+')':''}</span></button>
  <div class="row" style="gap:10px;margin-top:10px"><button class="btn g" style="flex:1" data-act="lc_pause">${LCREC.paused?'▶ استئناف':'⏸ إيقاف مؤقت'}</button><button class="btn" style="flex:1;background:#DC2626;color:#fff" data-act="lc_stop">⏹ إنهاء وتفريغ</button></div>
  <div class="spnote" style="margin-top:12px">أبقِ التطبيق مفتوحاً والشاشة مضاءة أثناء التسجيل؛ فالآيفون يوقف الميكروفون إذا أُغلقت الشاشة أو انتقلت إلى تطبيق آخر. وما سُجّل قبل ذلك يبقى محفوظاً.</div></div>`;
 else if(['up','stt','ai'].includes(L.st))body=`<div class="card"><div class="lcspin"></div><div style="text-align:center;margin-top:8px">${esc(L.prog||st[1])}</div><div class="spnote" style="text-align:center;margin-top:6px">يمكنك إغلاق هذه النافذة؛ تستمر المعالجة ما دام التطبيق مفتوحاً، وتُستأنف عند فتحه لاحقاً.</div></div>`;
 else if(L.st==='err')body=`<div class="card"><b>⚠️ تعذّر الإكمال</b><div class="spnote" style="margin:6px 0 10px">${esc(L.err||'')}</div><button class="btn s w" style="width:100%" data-act="lc_retry" data-id="${L.id}">↻ أعد المحاولة</button></div>`;
 else if(L.st==='tx')body=`<div class="card"><b>📄 التفريغ جاهز</b><div class="spnote" style="margin:6px 0 10px">${S.aiOn?'':'فعّل الذكاء من الإعدادات لتلخيصها واستخراج فوائدها.'}</div>${S.aiOn||L.mode==='raw'?`<button class="btn ai w" style="width:100%" data-act="lc_ai" data-id="${L.id}">${ic('spark')} ${L.mode==='raw'?'تابع إلى الحفظ':'لخّص واستخرج الفوائد'}</button>`:''}${L.txId?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="open" data-id="${L.txId}">افتح التفريغ</button>`:''}</div>`;
 else if(L.st==='rev'){const libs=SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>d.n);const pf=L.crsF&&libs.includes(L.crsF)?L.crsF:r.place&&libs.includes(r.place.field)?r.place.field:libs[0];const nbs=nbNames(pf).filter(x=>!SYS_NB().includes(x));const pnb=L.crsNb&&nbs.includes(L.crsNb)?L.crsNb:r.place&&nbs.includes(r.place.notebook)?r.place.notebook:nbs[0];const t=L.t||r.title||'';
  const modeBox=`<div class="card"><b>🎯 نوع الناتج</b>${lcModeSel('lc_mode',r.raw?'raw':(L.mode||'ideas'))}<div class="spnote">غيّر النوع ثم اضغط «طبّق» ليُعاد الإعداد.</div><button class="btn g w" style="width:100%;margin-top:6px" data-act="lc_remode" data-id="${L.id}">طبّق النوع المختار</button></div>`;
  if(r.raw)body=`<div class="card"><b>📍 مكان الحفظ</b>
  <label class="l">عنوان المحاضرة</label><input id="lc_t" class="f" value="${esc(t)}">
  <label class="l">المكتبة</label><select id="lc_f" class="f">${libs.map(x=>`<option ${x===pf?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">الرف</label><select id="lc_nb" class="f">${nbs.map(x=>`<option ${x===pnb?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">المجلد (باسم المحاضرة)</label><input id="lc_tp" class="f" value="${esc(t)}">
  <label class="pchk" style="margin-top:10px"><input type="checkbox" id="lc_clean" checked> نقّح التفريغ (ترقيم وفقرات وحذف التكرار) بعد الحفظ</label>
  <button class="btn s w" style="width:100%;margin-top:12px" data-act="lc_save" data-id="${L.id}">احفظ التفريغ في المكتبة</button></div>
  ${lcSpkBox(L)}<div class="card"><b>📄 بداية التفريغ</b><div class="spnote" style="white-space:pre-wrap;max-height:260px;overflow:auto;margin-top:6px">${esc(String((S.items.find(x=>x.id===L.txId)||{}).text||'').slice(0,2500))}</div></div>`+modeBox;
  else body=`<div class="card"><b>📍 مكان الحفظ</b>${r.place&&r.place.why?`<div class="spnote" style="margin:4px 0">اقتراح: ${esc(r.place.why)}</div>`:''}
  <label class="l">عنوان المحاضرة</label><input id="lc_t" class="f" value="${esc(t)}">
  <label class="l">المكتبة</label><select id="lc_f" class="f">${libs.map(x=>`<option ${x===pf?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">الرف</label><select id="lc_nb" class="f">${nbs.map(x=>`<option ${x===pnb?'selected':''}>${esc(x)}</option>`).join('')}</select>
  <label class="l">المجلد (باسم المحاضرة)</label><input id="lc_tp" class="f" value="${esc(t)}"></div>
  <div class="card"><b>📦 ما يُحفظ</b>
  <label class="pchk"><input type="checkbox" id="lc_o_sum" checked> الملخص المنظّم و${(r.fawaid||[]).length} فوائد</label>
  <label class="pchk"><input type="checkbox" id="lc_o_cards" checked> ${(r.cards||[]).length} بطاقة مراجعة و${(r.quiz||[]).length} أسئلة اختيار (تدخل المراجعة المتباعدة)</label>
  <label class="pchk"><input type="checkbox" id="lc_o_tx" checked> التفريغ الكامل منقّحاً</label>
  ${r.post?`<label class="pchk"><input type="checkbox" id="lc_o_post" checked> مسودة منشور (إنستغرام وإكس)</label>`:''}
  <button class="btn s w" style="width:100%;margin-top:12px" data-act="lc_save" data-id="${L.id}">احفظ في المكتبة</button></div>
  <div class="card"><b>📝 ${L.mode==='full'?'الملخص الشامل':'ملخص الأفكار والفوائد'}</b><div class="lcsum">${mdView(String(r.summary||''))}</div></div>
  <div class="card"><b>💡 الفوائد</b><div class="spnote" style="margin:2px 0 6px">ألغِ ما لا تريد حفظه.${r.cmp?` · ${r.cmp.neu.length} جديدة كلياً على مكتبتك`:''}</div>${(r.fawaid||[]).map((w,k)=>{const rel=((r.cmp&&r.cmp.rel)||[]).filter(x=>x.f===k);const dup=rel.some(x=>/مكرر/.test(x.r));return `<label class="lcfw ${w.mk?'mk':''}"><input type="checkbox" class="lc_fw" value="${k}" ${dup?'':'checked'}><span><b>${esc(w.t||'')}${r.cmp&&r.cmp.neu.includes(k)?' <i class="lcnew">جديدة</i>':''}</b><small>${esc(w.x||'')}</small>${rel.map(x=>{const y=S.items.find(z=>z.id===x.id);return y?`<small class="lcrel r-${/مكرر/.test(x.r)?'dup':/يخالف/.test(x.r)?'neg':'pos'}">↔ ${esc(x.r)}: «${esc(y.title||autoTitle(y.text))}» — ${esc(x.why)}</small>`:''}).join('')}</span></label>`}).join('')}</div>
  ${(r.refs||[]).length?`<div class="card"><b>🔎 تخريج الشواهد</b><div class="spnote" style="margin:2px 0 6px">أقرب نتيجة في المصحف والدرر السنية لكل ما استشهد به؛ تحقّق منها قبل النشر.</div>${r.refs.map(x=>`<div class="lcref"><b>${x.k==='hadith'?'حديث':'آية'}: «${esc(x.x)}»</b>${x.m?`<small>${esc(x.m.text)}</small><small>${x.m.grade?`<i class="g-${lcGrade(x.m.grade)}">${esc(x.m.grade)}</i> · `:''}${esc(x.m.src)}</small>`:'<small>لم يُعثر عليه بهذا اللفظ</small>'}</div>`).join('')}</div>`:''}
  ${(r.cards||[]).length?`<div class="card"><b>🃏 عيّنة من البطاقات</b>${r.cards.slice(0,3).map(c=>`<div class="lccd"><b>${esc(c.q)}</b><small>${esc(c.a)}</small></div>`).join('')}</div>`:''}`+lcSpkBox(L)+modeBox}
 else if(L.st==='done'){const p=L.place||{};body=`<div class="card"><b>✓ في المكتبة</b><div class="spnote" style="margin:4px 0 10px">${esc((p.f||'')+' › '+(p.nb||'')+' › '+(p.tp||''))} · ${(L.ids||[]).length} بطاقات${L.clean?' · '+esc(L.clean):''}</div>
  <button class="btn s w" style="width:100%" data-act="lc_go" data-id="${L.id}">افتح مجلد المحاضرة</button>${GX_ON&&cloud&&user&&lcCoverId(L)?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="i_gen" data-id="${lcCoverId(L)}">🎨 ولّد صورة لملخص المحاضرة</button>`:''}</div>
  ${lcNbBox(L)}${lcSpkBox(L)}${L.txId&&S.items.some(x=>x.id===L.txId)?`<div class="card"><b>🧠 ماذا تريد من هذه المحاضرة أيضاً؟</b>${L.work?`<div class="spnote" style="margin:6px 0">${esc(L.work)}</div>`:''}
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${['ideas','full'].map(m=>`<button class="btn g" style="flex:1" data-act="lc_more" data-id="${L.id}" data-m="${m}" ${LCBUSY[L.id]?'disabled':''}>${LC_MODE[m][0]} ${LC_MODE[m][1]}${(L.made||[]).includes(m)?' ✓':''}</button>`).join('')}</div>
  <label class="l">أو اطلب ما تريد من التفريغ</label><textarea id="lc_ask" class="f" style="min-height:80px;font-family:inherit;font-size:15px" placeholder="مثل: استخرج الأمثلة والقصص التي ذكرها، أو اكتب منها مقالة قصيرة، أو قارن رأيه بما في مكتبتي عن الموضوع"></textarea>
  <button class="btn ai w" style="width:100%;margin-top:6px" data-act="lc_ask" data-id="${L.id}" ${LCBUSY[L.id]?'disabled':''}>${ic('spark')} نفّذ واحفظ في مجلد المحاضرة</button></div>`:''}`}
 openSheet(head+body+`<button class="btn g w" style="width:100%;margin-top:10px" data-act="lc_del" data-id="${L.id}">🗑 احذف المحاضرة من القائمة</button>`);
 const fs=$('#lc_f'),ns=$('#lc_nb');if(fs&&ns)fs.onchange=()=>{const L2=nbNames(fs.value).filter(x=>!SYS_NB().includes(x));ns.innerHTML=L2.map(x=>`<option>${esc(x)}</option>`).join('')};
 const tt=$('#lc_t'),tp=$('#lc_tp');if(tt&&tp){let same=tt.value===tp.value;tp.oninput=()=>{same=false};tt.oninput=()=>{if(same)tp.value=tt.value}}
 lcRecPaint()}
Object.assign(A,{lc_new:()=>sheetLectNew(),lc_open:d=>sheetLect(d.id),
 lc_rec:()=>{const L=lcNew({t:($('#ln_t')||{}).value||'',by:($('#ln_by')||{}).value||'',keep:!!($('#ln_keep')||{}).checked,mode:lcModeOf('ln_mode'),src:'rec',st:'rec'});lcRecStart(L).then(()=>sheetLect(L.id))},
 lc_pause:()=>lcRecPause(),lc_mark:()=>{const R=LCREC;if(!R)return;const t=lcRecSecs();R.marks.push(t);R.L.marks=R.marks;prefsSave();const m=$('#lc_mk');if(m)m.textContent='('+R.marks.length+')';toast('📌 عُلّمت عند '+lcT(t))},lc_stop:()=>{if(confirm('إنهاء التسجيل وبدء التفريغ؟'))lcRecStop()},
 lc_paste:()=>{const w=$('#ln_pw');if(w){w.hidden=false;$('#ln_tx').focus()}},
 lc_pastego:()=>{const x=($('#ln_tx').value||'').trim();if(x.length<200){toast('النص قصير جداً');return}const L=lcNew({t:($('#ln_t')||{}).value||'',by:($('#ln_by')||{}).value||'',mode:lcModeOf('ln_mode'),src:'paste',st:'tx'});const it=lcTxItem(L);it.text=x;save();prefsSave();sheetLect(L.id);lcAfterTx(L)},
 lc_retry:d=>{const L=lcGet(d.id);if(!L)return;LCKEY=null;if(L.aiErr||L.segs.every(s=>s.tx||s.gone)&&L.txId){L.aiErr=0;lcAI(L)}else lcStt(L)},
 lc_ai:d=>{const L=lcGet(d.id);if(L)lcAfterTx(L)},lc_spk:d=>{const L=lcGet(d.id);const it=L&&S.items.find(x=>x.id===L.txId);if(!it)return;let t=String(it.text||''),n=0;document.querySelectorAll('.lc_sp').forEach(inp=>{const a=inp.dataset.a,v=inp.value.trim();if(!v||v===a)return;t=t.split('\n').map(line=>{if(line.startsWith(a+':')){n++;return v+':'+line.slice(a.length+1)}return line}).join('\n')});it.text=t;save();toast(n?'سُمّي المتحدثون في '+n+' فقرة ✓':'لا تغيير');sheetLect(L.id)},lc_more:d=>{const L=lcGet(d.id);if(L)lcMore(L,d.m)},lc_ask:d=>{const L=lcGet(d.id);if(L)lcAsk(L,($('#lc_ask')||{}).value)},
 lc_remode:d=>{const L=lcGet(d.id);if(!L)return;L.mode=lcModeOf('lc_mode');L.res=null;L.st='tx';prefsSave();lcAfterTx(L)},lc_save:d=>{const L=lcGet(d.id);if(L)lcSaveLib(L)},
 lc_go:d=>{const L=lcGet(d.id);if(!L||!L.place)return;closeSheet();S.tab='lib';S.fieldF=L.place.f;S.nbF=L.place.nb;S.topicF=L.place.tp;S.q='';render();window.scrollTo(0,0)},
 lc_del:d=>{const L=lcGet(d.id);if(L)lcDel(L)}});
/* ===== خدمات Google: Gemini Notebook (NotebookLM) و Nano Banana ===== */
async function gApi(path,op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch(path,{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op,...(body||{})})});let j={};try{j=await r.json()}catch(e){}if(!r.ok){const e=new Error(j.error||('خطأ '+r.status));e.code=j.code||'';throw e}return j}
const GX_ON=false;/* خدمتا Google (NotebookLM و Nano Banana) مؤجلتان بقرار يحيى 22-12-2026 */
let GNB=null,GIMG=null;
async function gnbStatus(force){if(!cloud||!user)return null;if(GNB&&!force)return GNB;try{GNB=await gApi('/api/gnb','status')}catch(e){GNB={err:e.message}}return GNB}
async function gimgStatus(force){if(!cloud||!user)return null;if(GIMG&&!force)return GIMG;try{GIMG=await gApi('/api/img','ping')}catch(e){GIMG={err:e.message}}return GIMG}
async function gnbConnect(){const c=await gnbStatus(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}if(!c.ready){toast('أضف GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET في Vercel أولاً');return}
 const st='n.'+rnd(12);localStorage.setItem('sc_state',st);
 location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:c.client_id,redirect_uri:c.redirect,response_type:'code',scope:c.scope+' openid email',access_type:'offline',prompt:'consent',state:st})}
function gCard(){if(!cloud||!user)return '';if(!GX_ON){if(LCKEY===null)lcKey().then(()=>setTimeout(()=>setRefresh('svc'),80));return `<div class="card"><b>🎙 تفريغ المحاضرات (ElevenLabs)</b><div class="kv" style="margin-top:6px"><span>الحالة</span><span>${LCKEY===null?'…':LCKEY?'<span style="color:#10b981">جاهز ✓</span> · <a href="#" data-act="lc_test">فحص</a>':'<span style="color:var(--muted)">بانتظار ELEVENLABS_API_KEY في Vercel</span>'}</span></div></div>`}const n=GNB,g=GIMG;
 const nb=!n?'…':n.err?'تعذّر الفحص':!n.ready?'<span style="color:var(--muted)">بانتظار مفاتيح Google في Vercel</span>':n.acc?`<bdi dir="ltr">${esc(n.acc)}</bdi> · <a href="#" data-act="gnb_test">فحص</a> · <a href="#" data-act="gnb_off">فصل</a>`:'<button class="btn s" data-act="gnb_on">ربط</button>';
 const im=!g?'…':g.err?'تعذّر الفحص':g.ready?'<span style="color:#10b981">جاهز ✓</span> · <a href="#" data-act="gimg_test">فحص</a>':'<span style="color:var(--muted)">بانتظار GEMINI_API_KEY في Vercel</span>';
 const rf=()=>setTimeout(()=>setRefresh('svc'),80);if(!n)gnbStatus().then(rf);if(LCKEY===null)lcKey().then(rf);if(!g)gimgStatus().then(rf);
 return `<div class="card"><b>خدمات Google</b><div style="color:var(--muted);font-size:13px;margin:4px 0 6px;line-height:1.8">NotebookLM يستقبل تفريغ المحاضرة وملخصها مصدراً في دفتر جديد. و Nano Banana يولّد صور البطاقات والمنشورات على حساب رصيدك في Google.</div>
 <div class="kv"><span>🎙 ElevenLabs (تفريغ المحاضرات)</span><span>${LCKEY===null?'…':LCKEY?'<span style="color:#10b981">جاهز ✓</span> · <a href="#" data-act="lc_test">فحص</a>':'<span style="color:var(--muted)">بانتظار ELEVENLABS_API_KEY في Vercel</span>'}</span></div>
 <div class="kv"><span>📓 NotebookLM</span><span>${nb}</span></div><div class="kv"><span>🎨 Nano Banana (الصور)</span><span>${im}</span></div></div>`}
/* إرسال المحاضرة إلى NotebookLM */
function lcNbSources(L){const t=L.t||'محاضرة',S2=[];const tx=S.items.find(x=>x.id===L.txId);
 if(tx&&String(tx.text||'').trim())S2.push({name:'تفريغ: '+t,md:'# تفريغ محاضرة: '+t+(L.by?'\n\nالمحاضر: '+L.by:'')+'\n\n'+tx.text});
 const rest=(L.ids||[]).map(id=>S.items.find(x=>x.id===id)).filter(x=>x&&x.id!==L.txId&&!isVault(x));
 if(rest.length)S2.push({name:'الملخص والفوائد: '+t,md:'# الملخص والفوائد: '+t+'\n\n'+rest.map(x=>'## '+(x.title||'')+'\n\n'+String(x.text||'')).join('\n\n')});
 return S2}
async function lcToNb(L){if(LCBUSY[L.id])return;const c=await gnbStatus(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}
 if(!c.acc){if(confirm('اربط NotebookLM بحساب Google أولاً؟ سينتقل التطبيق إلى صفحة الإذن في Google ثم يعود.'))gnbConnect();return}
 let src=lcNbSources(L);if(!src.length){toast('لا يوجد تفريغ أو ملخص محفوظ للإرسال');return}
 if(L.gnb&&L.gnb.nb){if(!confirm('أُرسلت هذه المحاضرة من قبل. أأضيف النسخة الحالية إلى الدفتر نفسه بوصفها تحديثاً؟ (لا تحذف واجهة Google المصادر القديمة، فاحذفها من الدفتر إن شئت)'))return;const d=new Date().toLocaleDateString('ar');src=src.map(x=>Object.assign(x,{name:x.name+' — تحديث '+d}))}
 LCBUSY[L.id]=true;sheetLect(L.id);toast('يرسل إلى NotebookLM…');
 try{const r=await gApi('/api/gnb','push',{title:L.t||'محاضرة',notebook:(L.gnb&&L.gnb.nb)||'',sources:src});lcUpd(L,{gnb:{nb:r.notebook,url:r.url,at:Date.now(),n:((L.gnb&&L.gnb.n)||0)+r.sources.length}});toast('أُضيفت '+r.sources.length+' مصادر إلى دفتر NotebookLM ✓')}
 catch(e){toast('تعذّر الإرسال: '+e.message)}finally{delete LCBUSY[L.id];lcUpd(L,{});const s=$('#lcsheet');if(s&&s.dataset.id===L.id)sheetLect(L.id)}}
const lcCoverId=L=>((L.ids||[]).find(id=>id!==L.txId&&S.items.some(x=>x.id===id))||'');
function lcNbBox(L){if(!GX_ON||!cloud||!user||!L.txId)return '';const g=L.gnb;
 return `<div class="card"><b>📓 NotebookLM</b><div class="spnote" style="margin:4px 0 8px">${g?`أُرسلت إلى دفتر «${esc(L.t||'')}» (${g.n||0} مصادر) · ${new Date(g.at).toLocaleDateString('ar')}. افتحه هناك لتستمع إلى الملخص الصوتي أو ترى الخريطة الذهنية.`:'يضع التفريغ والملخص مصدرين في دفتر جديد باسم المحاضرة، لتستعمل هناك الملخص الصوتي والخرائط الذهنية من اشتراكك.'}</div>
 <div class="row" style="gap:8px"><button class="btn ${g?'g':'s'}" style="flex:1" data-act="lc_nb" data-id="${L.id}" ${LCBUSY[L.id]?'disabled':''}>${g?'↻ أرسل النسخة الحالية مرة أخرى':'📓 أرسل إلى NotebookLM'}</button>${g&&g.url?`<a class="btn g" href="${esc(g.url)}" target="_blank" rel="noopener">افتح ↗</a>`:''}</div></div>`}
/* Nano Banana: توليد الصور */
const GI_STY={ill:['رسم توضيحي هادئ','A calm, elegant flat editorial illustration with soft natural colors and generous negative space'],photo:['صورة واقعية','A realistic, softly lit documentary-style photograph'],sym:['رمزي مجرد','A minimal symbolic abstract composition with geometric shapes and a warm muted palette'],water:['ألوان مائية','A gentle watercolor painting with paper texture']};
const GI_R={'4:5':'بوست 4:5','1:1':'مربع 1:1','9:16':'ستوري 9:16','16:9':'عريض 16:9'};
function giPrompt(i,sty,extra){const s=(GI_STY[sty]||GI_STY.ill)[1];const body=bodyNoTitle(i).replace(YTRE,'').trim().slice(0,700);
 return `${s}. The image visually expresses the central idea of this Arabic note, without illustrating it literally word by word.\nTitle: ${i.title||''}\nIdea: ${body}\n${extra?'Extra direction from the author: '+extra+'\n':''}Strict rules: no text, letters, numbers, captions, watermarks or logos anywhere in the image. No depiction of prophets, angels or sacred figures. If people appear, they are modestly dressed in a Gulf Arab context and faces are not the focus. Respectful and suitable for a family-counseling and Islamic knowledge audience.`}
let GI={blob:null,url:'',id:'',busy:false};
function sheetImgGen(id,ctx){const i=S.items.find(x=>x.id===id);if(!i)return;if(isVault(i)){toast('محتوى الرفوف الخاصة لا يُرسل إلى خدمات خارجية');return}
 GI={blob:null,url:'',id,busy:false,ctx:ctx||''};const ready=GIMG&&GIMG.ready;
 openSheet(`<div class="hd"><h2>🎨 صورة بـ Nano Banana</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${GIMG&&!ready?`<div class="card"><b>⚠️ الخدمة غير مفعّلة</b><div class="spnote">أضف GEMINI_API_KEY في Vercel ثم أعد المحاولة.</div></div>`:''}
 <div class="card"><b>${esc(i.title||autoTitle(i.text))}</b>
  <div class="two" style="margin-top:8px"><div><label class="l" style="margin-top:0">الأسلوب</label><select id="gi_sty" class="f">${Object.entries(GI_STY).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></div>
  <div><label class="l" style="margin-top:0">المقاس</label><select id="gi_r" class="f">${Object.entries(GI_R).map(([k,v])=>`<option value="${k}" ${k===(ctx==='story'?'9:16':'4:5')?'selected':''}>${v}</option>`).join('')}</select></div></div>
  <label class="l">الجودة</label><select id="gi_m" class="f"><option value="fast">سريعة · Nano Banana 2</option><option value="pro">احترافية · Nano Banana Pro</option></select><div class="spnote">السريعة بنحو 4.5 سنت للصورة، والاحترافية أغلى وأبطأ. تُخصم من رصيد Google.</div>
  <label class="l">توجيه إضافي (اختياري)</label><textarea id="gi_x" class="f" style="min-height:70px;font-family:inherit;font-size:15px" placeholder="مثل: أسرة تتناول الإفطار، أو: باب مفتوح على ضوء الصباح"></textarea>
  <button class="btn ai w" style="width:100%;margin-top:10px" data-act="gi_go" id="gi_go">${ic('spark')} ولّد الصورة</button></div>
 <div id="gi_out"></div>`);
 if(!GIMG)gimgStatus()}
async function giGo(){if(GI.busy)return;const i=S.items.find(x=>x.id===GI.id);if(!i)return;const out=$('#gi_out'),b=$('#gi_go');GI.busy=true;if(b)b.disabled=true;
 if(out)out.innerHTML='<div class="card"><div class="lcspin"></div><div style="text-align:center;margin-top:8px">يولّد الصورة… (10 إلى 40 ثانية)</div></div>';
 try{const r=await gApi('/api/img','gen',{prompt:giPrompt(i,$('#gi_sty').value,$('#gi_x').value.trim()),ratio:$('#gi_r').value,model:$('#gi_m').value});
  const bin=Uint8Array.from(atob(r.data),c=>c.charCodeAt(0));GI.blob=await giJpeg(new Blob([bin],{type:r.mime}));if(GI.url)URL.revokeObjectURL(GI.url);GI.url=URL.createObjectURL(GI.blob);
  if(out)out.innerHTML=`<div class="card"><img src="${GI.url}" alt="" style="width:100%;border-radius:12px;display:block"><div class="spnote" style="margin:6px 0">صورة مولّدة بالذكاء الاصطناعي (Google Gemini). راجعها قبل النشر.</div>
   ${GI.ctx?`<button class="btn s w" style="width:100%" data-act="gi_use">استعملها في المنشور</button>`:''}
   <div class="row" style="gap:8px;margin-top:8px"><button class="btn ${GI.ctx?'g':'s'}" style="flex:1" data-act="gi_att">أرفقها بالبطاقة</button><button class="btn g" style="flex:1" data-act="gi_as">احفظها في الصور</button></div>
   <button class="btn g w" style="width:100%;margin-top:8px" data-act="gi_go">↻ ولّد غيرها</button></div>`}
 catch(e){if(out)out.innerHTML=`<div class="card"><b>⚠️ تعذّر التوليد</b><div class="spnote" style="margin-top:6px">${esc(e.message==='NO_KEY'?'أضف GEMINI_API_KEY في Vercel أولاً.':giErr(e.message))}</div></div>`}
 finally{GI.busy=false;const b2=$('#gi_go');if(b2)b2.disabled=false}}
function giErr(m){m=String(m||'');if(/429|RESOURCE_EXHAUSTED|prepay|quota/i.test(m))return 'نفد الرصيد أو الحصة في Google: تأكد من تفعيل رصيد اشتراكك في Google AI Studio وأن حساب الفوترة مربوط بالمشروع. ('+m.slice(0,160)+')';if(/40[13]|API key|PERMISSION/i.test(m))return 'المفتاح غير صالح أو لا يملك صلاحية: أعد إنشاءه في Google AI Studio. ('+m.slice(0,160)+')';if(/SAFETY|blocked|PROHIBITED/i.test(m))return 'رفضت Google الوصف لسبب يتعلق بسياسة المحتوى. عدّل التوجيه وأعد المحاولة.';return m}
function giJpeg(blob){return new Promise((res,rej)=>{const u=URL.createObjectURL(blob),im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('jpeg')),'image/jpeg',0.92)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('تعذّر قراءة الصورة'))};im.src=u})}
async function giAttach(){const i=S.items.find(x=>x.id===GI.id);if(!i||!GI.blob)return;const p=`${user.id}/${i.id}-gen-${Date.now()}.jpg`;
 const {error}=await sb.storage.from('media').upload(p,GI.blob,{contentType:'image/jpeg',upsert:false,cacheControl:'31536000'});if(error){toast('تعذّر الرفع: '+error.message);return}
 i.media=(i.media||[]).concat([{k:'img',p,n:'صورة مولّدة',s:GI.blob.size}]);i.updated=Date.now();save();toast('أُرفقت بالبطاقة ✓');closeSheet();render();sheetItem(i.id)}
async function giAsset(){const i=S.items.find(x=>x.id===GI.id);if(!GI.blob)return;const id=uid(),p=user.id+'/assets/'+id+'.jpg';
 try{const {error}=await sb.storage.from('media').upload(p,GI.blob,{contentType:'image/jpeg',upsert:true});if(error)throw error;
  const row={id,user_id:user.id,kind:'img',ref:p,title:String((i&&i.title)||'صورة مولّدة').slice(0,160),coll:'مولّدة',tags:'',lic:'مولّدة بالذكاء الاصطناعي',author:'Google Gemini (Nano Banana)',src:'',created:Date.now()};
  const r=await sb.from('assets').insert(row);if(r.error)throw r.error;ASSETS=[row].concat(ASSETS||[]);toast('حُفظت في «الرموز والصور › مولّدة» ✓')}catch(e){toast('تعذّر الحفظ: '+(e.message||e))}}
function giUse(){if(!GI.blob)return;GIPUB=GI.blob;sheetPub(GI.id);toast('ستُنشر الصورة المولّدة ✓')}
Object.assign(A,{gnb_on:()=>gnbConnect(),gnb_off:async()=>{if(!confirm('فصل NotebookLM عن التطبيق؟'))return;try{await gApi('/api/gnb','off');await gnbStatus(true);sheetSettings();toast('فُصل NotebookLM')}catch(e){toast('تعذّر: '+e.message)}},
 gnb_test:async()=>{toast('يفحص NotebookLM…');try{const r=await gApi('/api/gnb','test');toast('NotebookLM يعمل ✓ ('+r.count+' دفاتر)')}catch(e){toast('NotebookLM: '+e.message)}},
 lc_test:async()=>{toast('يفحص مفتاح ElevenLabs…');try{await gApi('/api/lect','test');toast('ElevenLabs يعمل ✓')}catch(e){toast('ElevenLabs: '+(e.message==='NO_KEY'?'المفتاح غير مضاف':e.message))}},
 gimg_test:async()=>{toast('يفحص مفتاح Gemini…');try{const r=await gApi('/api/img','test');toast('Nano Banana جاهز ✓ ('+r.model+')')}catch(e){toast('Gemini: '+giErr(e.message))}},
 lc_nb:d=>{const L=lcGet(d.id);if(L)lcToNb(L)},i_gen:d=>sheetImgGen(d.id),p_gen:d=>sheetImgGen(d.id,'post'),gi_go:()=>giGo(),gi_att:()=>giAttach(),gi_as:()=>giAsset(),gi_use:()=>giUse()});

hbActs();
