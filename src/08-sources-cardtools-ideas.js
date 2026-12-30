/* ---------- المصادر: لكل فائدة مصدرها ---------- */
const SURAH='الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس'.split(' ').map(x=>x.replace('_',' '));
const SURAH_N=(()=>{const m={};SURAH.forEach((n,k)=>{m[norm(n)]=k+1;m[norm(n.replace(/^ال/,''))]=m[norm(n.replace(/^ال/,''))]||k+1});return m})();
const ME_NB=['كتاباتي ومقالاتي','مؤلفاتي وأبحاثي','تغريداتي','منشوراتي في إنستغرام','مقالاتي في سبستيك','الهوية والرؤية والمنهج'];
const isMine=i=>['خاطرتي','خاطرة وفكرة','فكرة | خاطرة','تأليفي'].includes(i.degree)||ME_NB.includes(i.notebook)||i.topic==='مخططات وأوراق عمل';
const arDig=s=>String(s).replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-1632);
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
const SRC_KIND={quran:'آية',hadith:'حديث',law:'تشريع',judgment:'حكم قضائي',book:'كتاب',article:'مقال',study:'دراسة',web:'موقع',video:'فيديو',me:'كتاباتي'};
function localSrc(i){
 const out=[],add=s=>{if(out.some(x=>(s.url&&x.url===s.url)||(x.title===s.title&&(x.work||'')===(s.work||''))))return;out.push(Object.assign({id:uid(),at:Date.now(),author:'',work:'',url:''},s))};
 if(isMine(i))add({kind:'me',title:i.topic==='مخططات وأوراق عمل'?'من ملفات يحيى الحربي — مخططات وأوراق عمل':'من كتابات يحيى الحربي',author:'يحيى الحربي',work:i.created?nf({year:'numeric',month:'long'}).format(new Date(i.created)):'',origin:'me',status:'verified'});
 if(i.source||i.author)add({kind:i.type==='نص تشريعي'?'law':i.type==='حكم قضائي'?'judgment':i.type==='بحث/مقال'?'article':'book',title:i.source||i.author,author:i.source?i.author||'':'',work:i.volume||'',origin:'note',status:'verified'});
 const t=String(i.text||'');
 (t.match(/https?:\/\/[^\s)»"'<>\]]+/g)||[]).slice(0,4).forEach(u=>add({kind:/youtu\.?be/.test(u)?'video':'web',title:hostOf(u),url:u,origin:'note',status:'verified'}));
 const qre=/[\[(﴾]\s*(?:سورة\s+)?([\u0621-\u064A]+(?:\s[\u0621-\u064A]+)?)\s*[:،\-–]\s*(?:الآية\s*|آية\s*)?([\d\u0660-\u0669]+)(?:\s*[-–]\s*([\d\u0660-\u0669]+))?\s*[\])]/g;let m,qn=0;
 while((m=qre.exec(t))&&qn<3){const sn=SURAH_N[norm(m[1])];if(!sn)continue;const a=arDig(m[2]),b=m[3]?arDig(m[3]):'';qn++;
  add({kind:'quran',title:'القرآن الكريم — سورة '+SURAH[sn-1],work:'الآية '+a+(b?'–'+b:''),url:`https://quran.com/${sn}/${a}${b?'-'+b:''}`,origin:'note',status:'verified'})}
 const hr=/(رواه|أخرجه)\s+([^\n.،؛()\[\]]{3,50})/g;let hn=0;while((m=hr.exec(t))&&hn<2){hn++;add({kind:'hadith',title:m[1]+' '+m[2].trim(),origin:'note',status:'verified'})}
 const lr=/(?:^|\n)\s*(?:المصدر|المرجع|المراجع)\s*[:：]\s*([^\n]{3,200})/g;while((m=lr.exec(t)))add({kind:/https?:/.test(m[1])?'web':'book',title:m[1].trim(),origin:'note',status:'verified'});
 return out}
function srcState(i){const s=i.sources||[];return s.length?(s.some(x=>x.origin==='ai')?'searched':'local'):'none'}
function srcRefresh(i){const keep=(i.sources||[]).filter(s=>s.origin==='ai'||s.origin==='user');const loc=localSrc(i).filter(s=>!keep.some(k=>(s.url&&k.url===s.url)||k.title===s.title));i.sources=loc.concat(keep);const st=srcState(i);i.src_state=i.src_state==='notfound'&&st==='none'?'notfound':st}
let srcQ=[],srcBusy=false;
const SRC_SINCE=(()=>{try{let v=+localStorage.getItem('srcSince');if(!v){v=Date.now();localStorage.setItem('srcSince',v)}return v}catch(e){return Date.now()}})();
function srcAutoOn(){try{return localStorage.getItem('srcAuto')!=='0'}catch(e){return true}}
function srcSweep(){let ch=false;
 S.items.forEach(i=>{if(!i.src_state&&!isVault(i)){srcRefresh(i);ch=true}});
 if(S.aiOn&&srcAutoOn())S.items.filter(i=>!isVault(i)&&i.src_state==='none'&&!isMine(i)&&i.created>=SRC_SINCE&&!srcQ.includes(i.id)&&!(i.media||[]).some(m=>m.k==='img'&&!String(i.text||'').trim())).forEach(i=>srcQ.push(i.id));
 if(ch){persistLocal();if(cloud&&user)sync()}
 srcRun()}
async function srcRun(){if(srcBusy||!srcQ.length)return;srcBusy=true;
 const W=S.batch?3:1;let rd=0;
 await Promise.all(Array.from({length:W},async()=>{while(srcQ.length){const id=srcQ.shift();const i=S.items.find(x=>x.id===id);if(!i||isVault(i))continue;
  try{await srcAI(i,true)}catch(e){console.warn('src',e);if(/غير مفعّل|401|403|credit|balance/i.test(e.message)){toast('بحث المصادر: '+e.message);srcQ=[];break}}
  if(S.batch&&++rd%5===0)setRefresh('libs');
  await new Promise(r=>setTimeout(r,800))}}));
 srcBusy=false;S.batch=null;S.srcBatch=null;if(S.tab!=='review')render()}
async function srcAI(i,quiet){
 const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const known=(i.sources||[]).filter(s=>s.origin!=='me').map(s=>[s.title,s.author,s.work,s.url].filter(Boolean).join('، ')).join(' | ');
 const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode:'sources',payload:{text:(i.title?i.title+'\n':'')+bodyNoTitle(i),field:i.field,notebook:i.notebook,known}})});
 const j=await r.json();if(!r.ok)throw new Error(j.error||('خطأ '+r.status));
 const got=(j.sources||[]).filter(s=>!(i.sources||[]).some(x=>(s.url&&x.url===s.url)||(x.title===s.title&&x.work===s.work)));
 i.sources=(i.sources||[]).concat(got.map(s=>({id:uid(),at:Date.now(),kind:s.kind,title:s.title,author:s.author||'',work:s.work||'',url:s.url||'',note:s.note||'',conf:s.confidence||'low',origin:'ai',status:'suggested'})));
 i.src_state=got.length?'searched':(i.sources.length?srcState(i):'notfound');if(!got.length&&j.none_reason)i.src_note=j.none_reason;
 save();if(S.batch)S.batch.done++;
 if(!quiet){toast(got.length?'وُجد '+got.length+' مصدر مقترح ✓':'لم يُعثر على مصدر محدد');}
 return got.length}
function srcBadge(s){return s.origin==='me'?'<span class="sb me">من كتاباتي</span>':s.status==='suggested'?'<span class="sb sg">مقترح · يحتاج تحقق</span>':s.origin==='note'?'<span class="sb nt">من نص الفائدة</span>':'<span class="sb ok">موثّق ✓</span>'}
function srcRow(i,s,manage){return `<div class="srow"><div class="sk">${s.kind==='me'?'✍️':s.kind==='quran'?'📖':s.kind==='hadith'?'📿':s.kind==='law'?'⚖️':s.kind==='judgment'?'🏛️':s.kind==='video'?'🎬':s.url?'🔗':'📚'}</div><div class="sbody">
 <b>${esc(s.title||hostOf(s.url))}</b>${s.author||s.work?`<small>${esc([s.author,s.work].filter(Boolean).join(' · '))}</small>`:''}
 ${s.note?`<small class="sn">${esc(s.note)}</small>`:''}
 <div class="sm">${srcBadge(s)}${s.origin==='me'||s.kind==='me'?'':`<span class="sb kd">${SRC_KIND[s.kind]||'مصدر'}</span>`}${s.url?`<a class="sb lk" href="${esc(s.url)}" target="_blank" rel="noopener">فتح الرابط ↗</a>`:''}</div>
 ${manage&&s.origin!=='me'?`<div class="sa">${s.status==='suggested'?`<a data-act="src_ok" data-id="${i.id}" data-s="${s.id}">✓ اعتماد</a>`:''}<a data-act="src_del" data-id="${i.id}" data-s="${s.id}">حذف</a></div>`:''}</div></div>`}
function srcChip(i){const s=i.sources||[];if(!s.length)return `<span class="bd srcb no" data-act="srcs" data-id="${i.id}">📚 بلا مصدر</span>`;
 const sug=s.some(x=>x.status==='suggested');return `<span class="bd srcb ${sug?'sg':''}" data-act="srcs" data-id="${i.id}">📚 ${s.length===1?'مصدر':s.length+' مصادر'}${sug?' · مقترح':''}</span>`}
function srcSection(i){const s=i.sources||[];if(!s.length)return `<div class="sec"><span>📚 المصادر</span><a data-act="srcs" data-id="${i.id}">أضف مصدراً</a></div><div class="card srcc"><div class="none">${i.src_state==='notfound'?'لم يُعثر على مصدر محدد'+(i.src_note?': '+esc(i.src_note):''):'لا مصدر مسجّل لهذه الفائدة بعد'}</div></div>`;
 const sug=s.filter(x=>x.status==='suggested').length;
 return `<details class="srcd"><summary><span class="srcdt">📚 المصادر <span class="srcn">${s.length}</span>${sug?`<span class="srcsg">${sug} مقترح</span>`:''}</span><span class="srcch" aria-hidden="true">▾</span></summary>
 <div class="card srcc">${s.map(x=>srcRow(i,x,false)).join('')}</div><a class="srcmg" data-act="srcs" data-id="${i.id}">إدارة المصادر ‹</a></details>`}
function sheetSrc(id){const i=S.items.find(x=>x.id===id);if(!i)return;const s=i.sources||[];
 openSheet(`<div class="hd"><h2>📚 مصادر الفائدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card" style="padding:12px 16px"><b>${esc(i.title||autoTitle(i.text))}</b></div>
 <div class="card srcc">${s.length?s.map(x=>srcRow(i,x,true)).join(''):`<div class="none">${i.src_state==='notfound'?'بحثنا ولم نجد مصدراً محدداً'+(i.src_note?': '+esc(i.src_note):''):'لا مصدر بعد'}</div>`}</div>
 ${S.aiOn&&!isMine(i)?`<button class="btn ai w" style="width:100%" data-act="src_ai" data-id="${id}">${ic('search')} ابحث عن مصدر بالذكاء</button><div class="spnote" style="text-align:center">يبحث في الويب ويقترح المصدر الأصلي برابطه. المقترح يظهر بالأصفر حتى تعتمده.</div>`:''}
 <details class="card" style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">＋ أضف مصدراً يدوياً</summary>
 <label class="l">النوع</label><select id="s_kind" class="f">${Object.entries(SRC_KIND).filter(([k])=>k!=='me').map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select>
 <label class="l">العنوان أو اسم الكتاب</label><input id="s_title" class="f">
 <div class="two"><div><label class="l">المؤلف</label><input id="s_author" class="f"></div><div><label class="l">الجزء والصفحة / الآية / المادة</label><input id="s_work" class="f"></div></div>
 <label class="l">الرابط (اختياري)</label><input id="s_url" class="f" dir="ltr" type="url" placeholder="https://">
 <button class="btn w" style="width:100%;margin-top:12px" data-act="src_add" data-id="${id}">${ic('check')} أضف المصدر</button></details>`)}
const SRC_NEED=i=>!isMine(i)&&!isVault(i)&&i.field!==VAULT_LIB&&i.field!=='صندوق الأفكار'&&i.field!==BOOKS_LIB&&i.field!==AUTH_LIB;
function srcCard(){const all=S.items.filter(SRC_NEED),none=all.filter(i=>!(i.sources||[]).length),sug=S.items.filter(i=>(i.sources||[]).some(s=>s.status==='suggested')).length;
 return `<div class="card"><b>📚 المصادر</b>
 <div class="kv"><span>فوائد لها مصدر</span><span>${all.length-none.length} من ${all.length}</span></div>
 <div class="kv"><span>مصادر مقترحة تنتظر اعتمادك</span><span>${sug}</span></div>
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="src_auto_cb" ${srcAutoOn()?'checked':''}> ابحث تلقائياً عن مصدر لكل فائدة جديدة بلا مصدر</label>
 ${S.aiOn&&none.length?`<button class="btn g w" style="width:100%;margin-top:10px" data-act="${srcBusy?'src_stop':'src_batch'}">${S.batch&&srcBusy?'جارٍ البحث… '+S.batch.done+'/'+S.batch.n+' · اضغط للإيقاف':'ابحث عن مصادر للفوائد التي بلا مصدر ('+none.filter(i=>i.src_state!=='notfound').length+')'}</button><div class="spnote">يُخصم من رصيد مفتاح Claude في Console. الكلفة التقريبية سنتان إلى خمسة سنتات للفائدة.</div>`:''}
 ${(()=>{const kc=knCands().length,kh=S.items.reduce((n,i)=>n+(i.sources||[]).filter(s=>s.via==='kn'&&s.conf==='high'&&s.status==='suggested').length,0);return S.aiOn&&(kc||knBusy)?`<button id="kn_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${knBusy?'kn_stop':'kn_run'}">${knBusy?'نسبة سريعة… '+knDone+'/'+knN+' (نُسب '+knAdd+') · اضغط للإيقاف':'⚡ نسبة سريعة من معرفة الذكاء ('+kc+') — قرابة '+Math.max(1,Math.ceil(kc*0.002))+' دولار'}</button>`+(kh?`<button class="btn s w" style="width:100%;margin-top:8px" data-act="kn_okhi">اعتماد ما نسبه بثقة عالية (${kh})</button>`:''):kh?`<button class="btn s w" style="width:100%;margin-top:10px" data-act="kn_okhi">اعتماد ما نسبه بثقة عالية (${kh})</button>`:''})()}
 ${ttlBtn()}
 ${bkBtn()}${sciBtn()}${asBtn()}
 ${none.length||PREFS.extB?`<button class="btn s w" style="width:100%;margin-top:10px" data-act="ext_open">🌐 البحث عبر Perplexity (بلا كلفة على المفتاح)</button>`:''}</div>`}
Object.assign(A,{
 srcs:d=>sheetSrc(d.id),
 src_ai:async(d,el)=>{const i=S.items.find(x=>x.id===d.id);el.disabled=true;el.textContent='جارٍ البحث في الويب…';try{await srcAI(i);sheetSrc(d.id)}catch(e){toast('تعذّر: '+e.message);el.disabled=false;el.textContent='ابحث عن مصدر بالذكاء'}},
 src_ok:d=>{const i=S.items.find(x=>x.id===d.id);const s=(i.sources||[]).find(x=>x.id===d.s);if(s){s.status='verified';s.vat=Date.now()}save();sheetSrc(d.id)},
 src_del:d=>{const i=S.items.find(x=>x.id===d.id);if(!confirm('حذف هذا المصدر من الفائدة؟'))return;i.sources=(i.sources||[]).filter(x=>x.id!==d.s);i.src_state=srcState(i);save();sheetSrc(d.id)},
 src_add:d=>{const i=S.items.find(x=>x.id===d.id);const title=$('#s_title').value.trim(),url=$('#s_url').value.trim();if(!title&&!url){toast('اكتب العنوان أو الرابط');return}
  if(url&&!/^https?:\/\//.test(url)){toast('الرابط يبدأ بـ https://');return}
  i.sources=(i.sources||[]).concat([{id:uid(),at:Date.now(),kind:$('#s_kind').value,title:title||hostOf(url),author:$('#s_author').value.trim(),work:$('#s_work').value.trim(),url,origin:'user',status:'verified'}]);i.src_state=srcState(i);save();sheetSrc(d.id);toast('أُضيف المصدر ✓')},
 src_stop:()=>{srcQ=[];toast('سيتوقف بعد الفوائد الجارية — يكمل من حيث توقف إذا ضغطت مرة أخرى')},
 src_batch:()=>{if(srcBusy){toast('البحث جارٍ…');return}const L=S.items.filter(i=>SRC_NEED(i)&&!(i.sources||[]).length&&i.src_state!=='notfound');
  if(!L.length){toast('كل الفوائد لها مصادر');return}
  if(!confirm('سيبحث عن مصادر '+L.length+' فائدة واحدة تلو الأخرى، بكلفة تقريبية '+Math.ceil(L.length*0.035)+' دولار من رصيد مفتاح Claude. متابعة؟'))return;
  S.batch={n:L.length,done:0};srcQ=L.map(i=>i.id);srcRun();toast('بدأ البحث في الخلفية')}
});

// ===== النسبة السريعة من معرفة الذكاء (Haiku بلا بحث) =====
let knBusy=false,knStop=false,knDone=0,knN=0,knAdd=0;
const knCands=()=>S.items.filter(i=>SRC_NEED(i)&&!(i.sources||[]).length&&!['notfound','kn_none'].includes(i.src_state));
async function knRun(){if(knBusy)return;const L=knCands();if(!L.length){toast('لا فوائد تنتظر النسبة السريعة');return}
 if(!confirm('سينسب الذكاء الخفيف (بلا بحث في الويب) '+L.length+' فائدة من معرفته، دفعات من 15. الكلفة التقريبية '+Math.max(1,Math.ceil(L.length*0.002))+' دولار من رصيد مفتاح Claude. ما لا يعرفه يتركه. متابعة؟'))return;
 knBusy=true;knStop=false;knDone=0;knAdd=0;knN=L.length;const B=[];for(let k=0;k<L.length;k+=15)B.push(L.slice(k,k+15));setRefresh('libs');
 const {data}=await sb.auth.getSession();const tk=data.session&&data.session.access_token;let bi=0,fatal='';
 await Promise.all([0,1,2].map(async()=>{while(bi<B.length&&!knStop&&!fatal){const G=B[bi++];
  try{const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+tk},body:JSON.stringify({mode:'attrib',payload:{items:G.map((i,k)=>({c:String(k+1),t:(i.title&&!bodyNoTitle(i).startsWith(String(i.title).slice(0,20))?i.title+' — ':'')+bodyNoTitle(i).replace(/\s+/g,' ').slice(0,600)}))}})});
   const j=await r.json();if(!r.ok){if(/credit|balance|401|403|not configured/i.test(j.error||''))fatal=j.error;throw new Error(j.error)}
   const o=parseJSON(j.text)||{};const got=new Map((o.r||[]).map(x=>[String(x.c),x]));
   G.forEach((i,k)=>{const x=got.get(String(k+1));if(x&&(x.a||x.w)&&/high|medium/.test(x.conf||'')){
     const kind={quran:'quran',hadith:'hadith'}[x.k]||'book';
     i.sources=(i.sources||[]).concat([{id:uid(),at:Date.now(),kind,title:x.w||x.a,author:x.a||'',work:x.w||'',url:'',note:'من معرفة الذكاء دون بحث — يحتاج تحقق',conf:x.conf,origin:'ai',via:'kn',status:'suggested'}]);i.src_state='searched';knAdd++}
    else i.src_state='kn_none'});
  }catch(e){console.warn('kn',e)}
  knDone+=G.length;save();const kb=$('#kn_btn');if(kb)kb.textContent='نسبة سريعة… '+knDone+'/'+knN+' (نُسب '+knAdd+') · اضغط للإيقاف'}}));
 knBusy=false;setRefresh('libs');toast(fatal?'توقف: '+fatal:knStop?'أُوقفت النسبة السريعة — تكمل من حيث توقفت':'اكتملت: نُسبت '+knAdd+' من '+knN+' فائدة ✓')}
/* ---------- بطاقات الكتب من الصور ---------- */
const bkAlbums=()=>S.items.filter(i=>i.field===BOOKS_LIB&&!String(i.id).startsWith('bk-')&&(i.media||[]).some(m=>m.k==='img'&&m.p));
const bkTodo=()=>{const done=new Set(PREFS.bkDone||[]);const out=[];bkAlbums().forEach(i=>(i.media||[]).forEach(m=>{if(m.k==='img'&&m.p&&!done.has(m.p))out.push({i,m})}));return out};
let bkBusy=false,bkStop=false,bkDone=0,bkN=0,bkAdd=0;
async function bkImg(path){const {data,error}=await sb.storage.from('media').createSignedUrl(path,900);if(error)throw error;const b=await (await fetch(data.signedUrl)).blob();
 return new Promise((ok,no)=>{const u=URL.createObjectURL(b);const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('صورة تالفة'))};im.src=u})}
const bkKey=t=>nrm(String(t||'').replace(/^(كتاب|موسوعة)\s+/,'')).slice(0,60);
async function bkRun(){if(bkBusy)return;const L=bkTodo();if(!L.length){toast('كل صور الكتب معالجة');return}
 if(!confirm('سيقرأ الذكاء '+L.length+' صورة من «'+BOOKS_LIB+'» ويُنشئ بطاقة مستقلة لكل كتاب يظهر عنوانه: الغلاف والعنوان والمؤلف والناشر وملخص إن كان معروفاً. تبقى بطاقات الناشرين الأصلية كما هي. الكلفة التقريبية '+Math.max(1,Math.round(L.length*0.012))+' دولار. متابعة؟'))return;
 bkBusy=true;bkStop=false;bkDone=0;bkAdd=0;bkN=L.length;setRefresh('libs');let qi=0,fatal='';const uidp=user&&user.id;
 const have=new Set(S.items.filter(i=>i.field===BOOKS_LIB&&String(i.id).startsWith('bk-')).map(i=>i.notebook+'|'+bkKey(i.title)));
 await Promise.all([0,1,2].map(async()=>{while(qi<L.length&&!bkStop&&!fatal){const {i,m}=L[qi++];
  try{const img=await bkImg(m.p);const o=parseJSON(await ai('bookcov',{img,pub:i.notebook}))||{};
   for(const b of (o.books||[])){const t=String(b.title||'').trim();if(t.length<3)continue;const k=i.notebook+'|'+bkKey(t);if(have.has(k))continue;have.add(k);
    const id='bk-'+uid();let p2=m.p;try{const np=uidp+'/'+id+'.jpg';const {error}=await sb.storage.from('media').copy(m.p,np);if(!error)p2=np}catch(e){}
    const ref={title:t};if(b.author)ref.author=b.author;if(b.editor)ref.editor=b.editor;if(b.publisher||i.notebook)ref.publisher=b.publisher||i.notebook;if(b.vols)ref.vol=String(b.vols);
    const text=[b.author?'المؤلف: '+b.author:'',b.editor?'التحقيق أو الترجمة: '+b.editor:'','الناشر: '+(b.publisher||i.notebook),b.vols?'الأجزاء: '+b.vols:'',b.subject?'الموضوع: '+b.subject:'',b.summary?'\n'+b.summary:'',b.conf==='low'?'\n⚠️ العنوان لم يُقرأ كاملاً من الصورة؛ راجعه.':''].filter(Boolean).join('\n');
    S.items.push(fix({id,title:t,text,field:BOOKS_LIB,notebook:i.notebook,type:'كتاب',degree:'تلخيص',ref,icon:'📕',bk:{from:i.id,conf:b.conf||'mid'},media:[{k:'img',p:p2,n:'',s:m.s||0}]}));bkAdd++}
   PREFS.bkDone=(PREFS.bkDone||[]).concat([m.p])}
  catch(e){if(/credit|balance|401|403|not configured/i.test(e.message||''))fatal=e.message;console.warn('bk',e)}
  bkDone++;if(bkDone%10===0){save();prefsSave()}const b=$('#bk_btn');if(b)b.textContent='بطاقات الكتب… '+bkDone+'/'+bkN+' (أُنشئ '+bkAdd+') · اضغط للإيقاف'}}));
 save();await prefsSave();bkBusy=false;setRefresh('libs');toast(fatal?'توقف: '+fatal:bkStop?'أُوقف — يكمل من حيث توقف':'اكتمل: أُنشئت '+bkAdd+' بطاقة كتاب ✓')}
const bkBtn=()=>{if(!S.aiOn||!cloud||!user)return '';const n=bkTodo().length;if(!n&&!bkBusy)return '';return `<button id="bk_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${bkBusy?'bk_stop':'bk_run'}">${bkBusy?'بطاقات الكتب… '+bkDone+'/'+bkN+' (أُنشئ '+bkAdd+') · اضغط للإيقاف':'📚 بطاقة لكل كتاب من صور «'+BOOKS_LIB+'» ('+n+' صورة)'}</button>`};
Object.assign(A,{bk_run:()=>bkRun(),bk_stop:()=>{bkStop=true;toast('يتوقف بعد الصور الجارية')}});
/* ---------- البطاقة العلمية: تفريغ الصور وتصميمها بهوية علمية مستقلة ---------- */
const SCI_W=1080,SCI_M=64;
const SF=(w,s)=>`${w} ${s}px "IBM Plex Sans Arabic","Noto Naskh Arabic",sans-serif`;
function sciPal(f){const p=cardPal(f);return {d:p.b1,a:p.a,l:p.al}}
function sciRR(x,X,Y,w,h,r){r=Math.min(r,h/2,w/2);x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function sciLines(x,t,font,w){return String(t||'').trim()?wrapT(x,String(t).trim(),font,w):[]}
function sciTxt(x,L,X,Y,lh,font,col,draw,al){if(draw&&L.length){x.font=font;x.fillStyle=col;x.textAlign=al||'right';L.forEach((l,k)=>x.fillText(l,X,Y+k*lh))}return L.length*lh}
function sciNum(x,n,cx,cy,r,P,draw){if(!draw)return;x.fillStyle=P.d;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#fff';x.font=SF(700,Math.round(r*1.05));x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),cx,cy+1);x.textBaseline='top'}
const SCI_BODY={
 list(x,d,P,draw,y){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M;(d.items||[]).forEach((it,k)=>{const hl=sciLines(x,it.h,SF(700,34),W-120),tl=sciLines(x,it.t,SF(500,29),W-120);const h=Math.max(104,52+hl.length*48+tl.length*44);
   if(draw){x.fillStyle='#fff';sciRR(x,SCI_M,y,W,h,22);x.fill();x.strokeStyle='#E4E6EC';x.lineWidth=2;x.stroke();x.fillStyle=P.a;sciRR(x,R-10,y,10,h,5);x.fill()}
   sciNum(x,k+1,R-56,y+52,26,P,draw);let yy=y+26;yy+=sciTxt(x,hl,R-100,yy,48,SF(700,34),'#14161B',draw);sciTxt(x,tl,R-100,yy,44,SF(500,29),'#4A5060',draw);y+=h+18});return y},
 definition(x,d,P,draw,y){return SCI_BODY.list(x,d,P,draw,y)},
 steps(x,d,P,draw,y){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M,cx=R-34,its=d.items||[];its.forEach((it,k)=>{const hl=sciLines(x,it.h,SF(700,34),W-110),tl=sciLines(x,it.t,SF(500,29),W-110);const h=Math.max(96,hl.length*48+tl.length*44+30);
   if(draw&&k<its.length-1){x.strokeStyle=P.a;x.lineWidth=5;x.setLineDash([2,12]);x.lineCap='round';x.beginPath();x.moveTo(cx,y+70);x.lineTo(cx,y+h+14);x.stroke();x.setLineDash([])}
   sciNum(x,k+1,cx,y+34,32,P,draw);let yy=y+8;yy+=sciTxt(x,hl,R-90,yy,48,SF(700,34),'#14161B',draw);sciTxt(x,tl,R-90,yy,44,SF(500,29),'#4A5060',draw);y+=h+20});return y},
 table(x,d,P,draw,y){let cols=(d.cols||[]).slice(0,3),rows=(d.rows||[]).filter(r=>Array.isArray(r)).slice(0,10);if(!cols.length||!rows.length)return SCI_BODY.list(x,d,P,draw,y);
   const n=cols.length,G=12,W=SCI_W-2*SCI_M,cw=(W-G*(n-1))/n,colX=j=>SCI_W-SCI_M-j*(cw+G);
   const hh=Math.max(...cols.map(c=>sciLines(x,c,SF(700,31),cw-36).length))*44+30;
   cols.forEach((c,j)=>{if(draw){x.fillStyle=j?P.a:P.d;sciRR(x,colX(j)-cw,y,cw,hh,18);x.fill()}sciTxt(x,sciLines(x,c,SF(700,31),cw-36),colX(j)-cw/2,y+15,44,SF(700,31),j?'#14161B':'#fff',draw,'center')});y+=hh+G;
   rows.forEach((r,ri)=>{const L=cols.map((_,j)=>sciLines(x,r[j]||'',SF(j?500:600,28),cw-36));const h=Math.max(...L.map(l=>l.length))*42+30;
    cols.forEach((_,j)=>{if(draw){x.fillStyle=ri%2?'#F3F4F7':'#fff';sciRR(x,colX(j)-cw,y,cw,h,14);x.fill();x.strokeStyle='#E4E6EC';x.lineWidth=2;x.stroke()}sciTxt(x,L[j],colX(j)-18,y+15,42,SF(j?500:600,28),j?'#3A3F4C':'#14161B',draw)});y+=h+G});return y},
 compare(x,d,P,draw,y){return SCI_BODY.table(x,d,P,draw,y)},
 cycle(x,d,P,draw,y){const its=(d.items||[]).slice(0,7),n=its.length;if(n<3)return SCI_BODY.list(x,d,P,draw,y);const cx=SCI_W/2,cy=y+330,R=250,r=92;
   if(draw){x.strokeStyle=P.a;x.lineWidth=6;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
    for(let k=0;k<n;k++){const a=-Math.PI/2+(k+.5)*2*Math.PI/n,ax=cx+R*Math.cos(a),ay=cy+R*Math.sin(a);x.save();x.translate(ax,ay);x.rotate(a+Math.PI/2);x.fillStyle=P.a;x.beginPath();x.moveTo(12,0);x.lineTo(-10,-11);x.lineTo(-10,11);x.closePath();x.fill();x.restore()}
    x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,R-r-24,0,7);x.fill()}
   its.forEach((it,k)=>{const a=-Math.PI/2+k*2*Math.PI/n,nx=cx+R*Math.cos(a),ny=cy+R*Math.sin(a);if(draw){x.fillStyle=P.d;x.beginPath();x.arc(nx,ny,r,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.stroke()}
    const L=sciLines(x,it.h,SF(700,26),r*1.6).slice(0,3);sciTxt(x,L,nx,ny-L.length*17,34,SF(700,26),'#fff',draw,'center')});
   const cl=sciLines(x,d.center||d.title,SF(700,30),(R-r-40)*1.6).slice(0,4);sciTxt(x,cl,cx,cy-cl.length*21,42,SF(700,30),P.d,draw,'center');
   y=cy+R+r+40;return SCI_BODY.legend(x,its,P,draw,y)},
 pyramid(x,d,P,draw,y){const its=(d.items||[]).slice(0,7),n=its.length;if(n<2)return SCI_BODY.list(x,d,P,draw,y);const W=SCI_W-2*SCI_M,lh=96,cx=SCI_W/2;
   its.forEach((it,k)=>{const wt=240+(W-240)*k/n,wb=240+(W-240)*(k+1)/n,yy=y+k*(lh+8);if(draw){x.fillStyle=k%2?P.a:P.d;x.beginPath();x.moveTo(cx-wt/2,yy);x.lineTo(cx+wt/2,yy);x.lineTo(cx+wb/2,yy+lh);x.lineTo(cx-wb/2,yy+lh);x.closePath();x.fill()}
    const L=sciLines(x,it.h,SF(700,30),wt-40).slice(0,2);sciTxt(x,L,cx,yy+lh/2-L.length*20,40,SF(700,30),k%2?'#14161B':'#fff',draw,'center')});
   y+=n*(lh+8)+30;return SCI_BODY.legend(x,its,P,draw,y)},
 legend(x,its,P,draw,y){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M;its.forEach((it,k)=>{if(!it.t)return;const L=sciLines(x,(it.h?it.h+': ':'')+it.t,SF(500,28),W-70);sciNum(x,k+1,R-20,y+20,18,P,draw);sciTxt(x,L,R-54,y,42,SF(500,28),'#3A3F4C',draw);y+=L.length*42+16});return y}
};
function sciLay(x,d,P,draw){const W=SCI_W-2*SCI_M,R=SCI_W-SCI_M;x.direction='rtl';x.textBaseline='top';let y=60;
 x.font=SF(600,26);const bd=String(d._badge||'').slice(0,60),bw=x.measureText(bd).width+44;if(draw&&bd){x.fillStyle=P.d;sciRR(x,R-bw,y,bw,50,25);x.fill();x.fillStyle='#fff';x.textAlign='right';x.fillText(bd,R-22,y+10)}y+=bd?78:0;
 y+=sciTxt(x,sciLines(x,d.title,SF(700,56),W),R,y,74,SF(700,56),'#14161B',draw);
 if(d.sub)y+=8+sciTxt(x,sciLines(x,d.sub,SF(500,30),W),R,y+8,44,SF(500,30),'#5B6170',draw);
 y+=22;if(draw){x.fillStyle=P.a;sciRR(x,R-140,y,140,8,4);x.fill();x.fillStyle=P.d;sciRR(x,R-176,y,26,8,4);x.fill()}y+=44;
 y=(SCI_BODY[d.layout]||SCI_BODY.list)(x,d,P,draw,y);
 if(d.note){const L=sciLines(x,d.note,SF(600,30),W-80),h=L.length*44+44;y+=8;if(draw){x.fillStyle=P.l+'55';sciRR(x,SCI_M,y,W,h,22);x.fill();x.fillStyle=P.d;sciRR(x,R-8,y,8,h,4);x.fill()}sciTxt(x,L,R-36,y+22,44,SF(600,30),'#14161B',draw);y+=h+12}
 y+=30;if(draw){x.strokeStyle='#DADDE4';x.lineWidth=2;x.beginPath();x.moveTo(SCI_M,y);x.lineTo(R,y);x.stroke();x.textAlign='right';x.font=SF(700,28);x.fillStyle=P.d;x.fillText('يحيى الحربي',R,y+22);x.font=SF(500,22);x.fillStyle='#8A90A0';x.fillText('بطاقة علمية',R,y+58);
  if(d.source){x.textAlign='left';x.font=SF(500,22);x.fillStyle='#8A90A0';const sl=sciLines(x,'المصدر: '+d.source,SF(500,22),W*0.55).slice(0,2);sl.forEach((l,k)=>x.fillText(l,SCI_M,y+24+k*30))}}
 return y+100}
async function drawSci(i,d){await loadF();try{await document.fonts.load(SF(700,40))}catch(e){}const P=sciPal(i.field);d=Object.assign({},d);if(!d._badge)d._badge=[i.notebook||i.field,(i.topic||'').split('>').pop().trim()].filter(Boolean).join(' · ');
 const m=document.createElement('canvas').getContext('2d');const H=Math.min(3600,Math.max(700,Math.ceil(sciLay(m,d,P,false))));const c=document.createElement('canvas');c.width=SCI_W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#FAFAF7';x.fillRect(0,0,SCI_W,H);x.fillStyle='rgba(20,22,27,.045)';for(let a=32;a<SCI_W;a+=32)for(let b=32;b<H;b+=32){x.beginPath();x.arc(a,b,1.3,0,7);x.fill()}
 x.fillStyle=P.d;x.fillRect(0,0,SCI_W,14);x.fillStyle=P.a;x.fillRect(0,14,SCI_W,4);
 sciLay(x,d,P,true);return new Promise(r=>c.toBlob(r,'image/jpeg',.92))}
const SCI_SKIP=new Set([VAULT_LIB,BOOKS_LIB,'مكتبتي الخاصة','صناعة العطور']);
const sciCand=()=>{const done=new Set(PREFS.sciDone||[]);return S.items.filter(i=>!done.has(i.id)&&!String(i.id).startsWith('bk-')&&!isVault(i)&&!SCI_SKIP.has(i.field)&&(i.media||[]).some(m=>m.k==='img'&&m.p)&&String(i.text||'').replace(/\s/g,'').length<=12)};
let sciBusy=false,sciStop=false,sciN=0,sciK=0,sciOK=0;
function sheetSci(){const L=sciCand(),T=L.filter(i=>!/مخططات/.test(i.topic||''));
 openSheet(`<div class="hd"><h2>🧪 تفريغ الصور وتصميمها علمياً</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 12px;line-height:1.8">يقرأ الذكاء كل صورة، ويفرّغ ما فيها نصاً مرتباً في متن البطاقة بعنوان يلخصها، ثم يصمم لها بطاقة علمية بهويتك العلمية (مستقلة عن هوية المنشورات) تصير الصورة الأولى، ويبقى الأصل محفوظاً بعدها. الصور التي لا معلومات فيها تُترك كما هي.</p>
 <button class="btn ai w" style="width:100%;margin-bottom:8px" data-act="sci_run" data-k="t10">تجربة على ${Math.min(10,T.length)} بطاقات من غير «مخططات وأوراق عمل»</button>
 <button class="btn s w" style="width:100%;margin-bottom:8px" data-act="sci_run" data-k="all">كل بطاقات المعرفة (${L.length} بطاقة، نحو ${Math.max(1,Math.round(L.length*0.025))} دولار)</button>
 <div class="spnote">تُستثنى: المكتبة الشخصية، وقائمة الكتب، ومكتبتي الخاصة، وصناعة العطور.</div>`)}
async function sciDo(i,auto){const m=(i.media||[]).find(z=>z.k==='img'&&z.p&&z.n!=='بطاقة علمية')||(i.media||[]).find(z=>z.k==='img'&&z.p);if(!m)return false;
 const img=await bkImg(m.p);const o=parseJSON(await ai('imgsci',{img,f:i.field,nb:i.notebook}))||{};
 if(o.kind!=='info'||!String(o.text||'').trim())return false;
 const old=String(i.title||'').trim(),ot=i.text;i.text=String(o.text).trim();if(!old||old==='صورة'||old.length<4)i.title=String(o.title||'').trim().slice(0,120)||old;
 const d=o.design||{};if((d.items&&d.items.length)||(d.rows&&d.rows.length)){const blob=await drawSci(i,d);const np=user.id+'/'+i.id+'-sci-'+Date.now()+'.jpg';const {error}=await sb.storage.from('media').upload(np,blob,{contentType:'image/jpeg',upsert:true});
  if(!error)i.media=[{k:'img',p:np,n:'بطاقة علمية',s:blob.size}].concat((i.media||[]).filter(z=>z.n!=='بطاقة علمية'))}
 if(auto){if(inSort(i)){try{const s2=await clsDecide(i);if(s2&&(s2.conf==='high'||s2.conf==='mid')&&clsOk(s2.field)){const from={f:i.field,nb:i.notebook||'',tp:i.topic||''};moveItem(i,{field:s2.field,notebook:s2.notebook,topic:s2.topic||''},'تفريغ صورة');if(s2.conf!=='high')pendAdd(i,'cls',{from,conf:s2.conf,why:s2.why||''})}}catch(e){}}
  pendAdd(i,'sci',{ot,oti:old})}
 PREFS.sciDone=[...new Set((PREFS.sciDone||[]).concat([i.id]))];return true}
/* ---------- أوامر البطاقة: اكتب المطلوب وينفّذه التطبيق (v1.83) ---------- */
const cmdOk=i=>S.aiOn&&cloud&&user&&i&&!isVault(i);
const cmdBox=i=>cmdOk(i)?`<div class="cmdbox"><div class="cmdh">✍️ أسند المهمة للتطبيق <small>أو نفّذها بنفسك من الأزرار أعلاه</small></div><textarea id="cmd_t" rows="3" placeholder="مثال: فرّغ محتوى الصورة، واربطها بمصدر أصيل، وانقلها إلى مكتبة الاقتصاد وإدارة الأعمال"></textarea><button class="btn ai w" style="width:100%;margin-top:8px" data-act="cmd_go" data-id="${i.id}">${ic('spark')} نفّذ</button><div id="cmd_log" class="cmdlog"></div></div>`:'';
let cmdBusy=false;
const CMD_L={icon:'رمز البطاقة',transcribe:'تفريغ الصورة وتصميمها علمياً',source:'البحث عن مصدر أصيل',move:'النقل',classify:'التصنيف التلقائي',title:'العنوان',type:'النوع',degree:'الدرجة',topic:'المجلد الفرعي',tags:'الوسوم',fav:'المفضلة',fu:'المتابعة',approve:'الاعتماد',delete:'حذف البطاقة'};
function cmdFixLoc(f,nb){const d=SHELVES.find(x=>x.n===f)||SHELVES.find(x=>nrm(x.n).includes(nrm(f||''))&&nrm(f||''));if(!d||d.n===VAULT_LIB)return null;let n=d.nb.find(x=>x===nb)||d.nb.find(x=>nb&&(nrm(x).includes(nrm(nb))||nrm(nb).includes(nrm(x))));return {field:d.n,notebook:n||''}}
async function cmdRun(id){if(cmdBusy)return;const i=S.items.find(x=>x.id===id);const ta=$('#cmd_t');const cmd=(ta&&ta.value||'').trim();if(!i||!cmd){toast('اكتب المطلوب أولاً');return}
 const log=$('#cmd_log'),btn=document.querySelector('[data-act=cmd_go]');const L=[];const show=()=>{const el=$('#cmd_log');if(el)el.innerHTML=L.map(x=>`<div class="${x.s}">${x.s==='run'?'⏳':x.s==='ok'?'✓':x.s==='no'?'✗':'•'} ${esc(x.t)}</div>`).join('')};
 cmdBusy=true;if(btn){btn.disabled=true;btn.textContent='يفهم المطلوب…'}
 try{const pk=Object.keys(i.pend||{}).map(k=>PEND_L[k]).join('، ');
  const j=parseJSON(await ai('cmd',{cmd,item:{title:i.title,text:bodyNoTitle(i).slice(0,1500),field:i.field,notebook:i.notebook,topic:i.topic,type:i.type,degree:i.degree,img:(i.media||[]).some(m=>m.k==='img'&&m.p),pend:pk},libs:SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>({n:d.n,nb:d.nb})),types:TYPES,degrees:DEGREES}))||{};
  const steps=(j.steps||[]).filter(x=>x&&CMD_L[x.a]);
  if(!steps.length){L.push({s:'info',t:j.ask||j.skip||'لم أفهم المطلوب؛ اكتبه بصيغة أوضح'});show();return}
  if(j.say)L.push({s:'info',t:j.say});steps.forEach(x=>L.push({s:'wait',t:CMD_L[x.a]+(x.a==='move'?' ← '+x.field+(x.notebook?' › '+x.notebook:''):'')}));if(j.skip)L.push({s:'no',t:'لن يُنفَّذ: '+j.skip});show();
  let del=false;
  for(let k=0;k<steps.length;k++){const x=steps[k],ln=L.find(z=>z.s==='wait');if(ln){ln.s='run'};show();
   try{let ok=true,note='';
    if(x.a==='transcribe'){ok=await sciDo(i,false);if(!ok)note='لم أجد في الصورة معلومات تُفرَّغ'}
    else if(x.a==='source'){await srcAI(i,true);const n=(i.sources||[]).filter(s=>s.origin==='ai'&&s.status==='suggested').length;note=n?'اقتُرح '+n+' مصدر، راجعه في «المصادر»':'لم يُعثر على مصدر محدد';ok=!!n}
    else if(x.a==='classify'){const s2=await clsDecide(i);if(s2&&clsOk(s2.field)){moveItem(i,{field:s2.field,notebook:s2.notebook,topic:s2.topic||''},'أمر يدوي');note=locStr(s2)}else{ok=false;note='لم يتضح مكانها'}}
    else if(x.a==='move'){let to=cmdFixLoc(x.field,x.notebook);if(to&&!to.notebook){const s2=await clsDecide(i);if(s2&&s2.field===to.field)to.notebook=s2.notebook;else to.notebook=shelf(to.field).nb[0]||''}
     if(!to||!to.notebook){ok=false;note='لم أجد هذا المكان في مكتبتك'}else{moveItem(i,{field:to.field,notebook:to.notebook,topic:x.topic!=null?x.topic:''},'أمر يدوي');try{await clsLearn(i.text,{field:to.field,notebook:to.notebook,topic:i.topic},null,true)}catch(e){}note=locStr(to)}}
    else if(x.a==='title'){if(x.v){i.title=String(x.v).slice(0,140);note=i.title}else ok=false}
    else if(x.a==='type'){if(TYPES.includes(x.v))i.type=x.v;else ok=false}
    else if(x.a==='degree'){if(DEGREES.includes(x.v))i.degree=x.v;else ok=false}
    else if(x.a==='topic')i.topic=String(x.v||'').trim();
    else if(x.a==='tags')i.tags=String(x.v||'').trim();
    else if(x.a==='fav')i.fav=x.v!==false;
    else if(x.a==='fu'){const dd=Math.max(1,Math.min(365,Number(x.days)||7));const due=dayEnd(Date.now()+dd*864e5);i.fu=Object.assign(i.fu||{},{st:'open',due,next:String(x.note||'')});try{fuLog(i,'بدء المتابعة بأمر')}catch(e){}note='بعد '+dd+' يوماً'}
    else if(x.a==='icon'){ok=await asAutoIcon(i,String(x.q||i.title||''));if(!ok)note='لم أجد رمزاً مناسباً'}
    else if(x.a==='approve'){pendOk(i,'')}
    else if(x.a==='delete'){del=true;note='يحتاج تأكيدك'}
    if(ln){ln.s=ok?'ok':'no';if(note)ln.t+=' — '+note}}
   catch(e){if(ln){ln.s='no';ln.t+=' — تعذّر: '+(e.message||e)}}
   save();show()}
  if(['move','classify'].some(a=>steps.some(x=>x.a===a)))pendClr(i,'cls');
  save();render();
  if(del){if(confirm('طلبتَ حذف هذه البطاقة نهائياً بعد تنفيذ ما سبق:\n«'+String(i.title||autoTitle(i.text)).slice(0,60)+'»\nهل أحذفها؟')){A.it_del_now(i.id);toast('نُفّذ المطلوب وحُذفت البطاقة');return}else{const ln=L.find(z=>z.t.startsWith(CMD_L.delete));if(ln){ln.s='no';ln.t=CMD_L.delete+' — ألغيتَه'}}}
  const keep=L.slice();sheetItem(id);setTimeout(()=>{const el=$('#cmd_log');if(el){L.length=0;keep.forEach(z=>L.push(z));show();el.scrollIntoView({block:'nearest'})}},60);toast('نُفّذ المطلوب ✓')}
 catch(e){L.push({s:'no',t:'تعذّر: '+(e.message||e)});show()}
 finally{cmdBusy=false;const b=document.querySelector('[data-act=cmd_go]');if(b){b.disabled=false;b.innerHTML=ic('spark')+' نفّذ'}}}
/* ---------- مستودع الرموز (v1.84) — يظهر في الواجهة باسم «الرموز» ---------- */
let ASSETS=null,ASL=false;
async function assetsLoad(force){if(!cloud||!user){ASSETS=ASSETS||[];return ASSETS}if(ASSETS&&!force)return ASSETS;try{const {data,error}=await sb.from('assets').select('*').order('created',{ascending:false}).limit(3000);if(error)throw error;ASSETS=data||[]}catch(e){console.warn('assets',e);ASSETS=ASSETS||[]}return ASSETS}
const icURL=r=>'https://api.iconify.design/'+String(r).replace(/^ic:/,'').replace(':','/')+'.svg';
function icoH(v,cls){v=String(v||'');if(!v)return '';const c=cls||'ico';
 if(v.startsWith('ic:'))return `<img class="${c}" src="${icURL(v)}" alt="" loading="lazy">`;
 if(v.startsWith('as:')){if(ASSETS===null&&!ASL){ASL=true;assetsLoad().then(()=>render())}const a=(ASSETS||[]).find(x=>x.id===v.slice(3));if(!a)return '🖼️';return a.ref.startsWith('ic:')?`<img class="${c}" src="${icURL(a.ref)}" alt="" loading="lazy">`:`<img class="${c}" data-sp="${esc(a.ref)}" alt="">`}
 return esc(v)}
const AS_SRC=[['ic','✨ أيقونات مميزة'],['emoji','😊 إيموجي مختلف'],['sci','🧬 علمي وطبي'],['wc','🩺 رسوم علمية (ويكيميديا وServier)'],['ov','🖼️ صور مفتوحة'],['mine','💾 محفوظاتي'],['pin','📌 روابط إلهام']];
const AS_ST=[['soft3d','ثلاثي الأبعاد'],['clay','صلصال'],['glass','زجاجي'],['sticker','ملصقات'],['pastel','باستيل'],['color','ملوّن عصري'],['hand','مرسوم باليد']];
const AS_COLL=['عام','الشريعة','القانون','علم النفس','الأسرة','الاجتماع','الفكر','التنمية','الإدارة'];
const AS_PACK={'الشريعة':['🕌',['mosque','book','prayer beads','crescent','lantern','kaaba']],'القانون':['⚖️',['scale','gavel','courthouse','contract','handshake','shield','signature']],'علم النفس':['🧠',['brain','mind','emotion','meditation','thinking','puzzle']],'الأسرة':['🏡',['family','home','baby','ring','couple','hug']],'الاجتماع':['🌍',['people','community','globe','network','conversation','group']],'الفكر':['🦉',['lightbulb','owl','telescope','compass','book open','idea']],'التنمية':['🚀',['rocket','target','trophy','growth','mountain','stairs']],'الإدارة':['💼',['briefcase','chart','money','calendar','presentation','team']]};
const AS_DICT={'دماغ':'brain','مخ':'brain','عقل':'mind','ميزان':'scale','عدالة':'justice','عدل':'justice','قاضي':'gavel','مطرقة':'gavel','محكمة':'courthouse','قانون':'law','عقد':'contract','اتفاق':'handshake','مصافحة':'handshake','حماية':'shield','توقيع':'signature','أسرة':'family','اسرة':'family','عائلة':'family','طفل':'child','اطفال':'children','أطفال':'children','رضيع':'baby','زواج':'wedding ring','خاتم':'ring','قلب':'heart','حب':'love','بيت':'home','منزل':'home','مسجد':'mosque','قرآن':'quran','مصحف':'quran','كتاب':'book','كتب':'books','صلاة':'prayer','دعاء':'pray','مسبحة':'prayer beads','هلال':'crescent','فانوس':'lantern','فكرة':'lightbulb','أفكار':'idea','تفكير':'thinking','بومة':'owl','هدف':'target','نمو':'growth','نجاح':'trophy','صاروخ':'rocket','مال':'money','اقتصاد':'economy','عمل':'briefcase','حقيبة':'briefcase','مشاعر':'emotion','حزن':'sad','سعادة':'happy','فرح':'happy','غضب':'angry','قلق':'anxiety','خوف':'fear','نوم':'sleep','تأمل':'meditation','مجتمع':'community','ناس':'people','حوار':'conversation','تواصل':'communication','تعليم':'education','دراسة':'study','بحث':'research','علم':'science','عصبون':'neuron','خلية':'cell','جينات':'dna','ذاكرة':'memory','تعلم':'learning','وقت':'clock','ساعة':'clock','تقويم':'calendar','شجرة':'tree','بذرة':'seed','مفتاح':'key','قفل':'lock','نجمة':'star','شمس':'sun','قمر':'moon','سلام':'peace','حمامة':'dove','يد':'hand','عين':'eye','أذن':'ear','صحة':'health','طبيب':'doctor','دواء':'medicine'};
const AS={src:'ic',st:'soft3d',q:'',res:[],sel:null,mode:'browse',target:'',coll:'',busy:false,view:'feat'};
const AS_ICSRC=['ic','emoji','sci'];
const asStKey=()=>AS.src==='ic'?AS.st:AS.src;
function asUsed(){const C={};S.items.forEach(i=>{const v=String(i.icon||'');if(v.startsWith('ic:')||v.startsWith('as:'))C[v]=(C[v]||0)+1});(ASSETS||[]).forEach(a=>{if(a.kind==='link')return;const v=a.ref.startsWith('ic:')?a.ref:'as:'+a.id;C[v]=(C[v]||0)+.5});
 return Object.entries(C).sort((a,b)=>b[1]-a[1]).slice(0,96).map(([v])=>{if(v.startsWith('ic:'))return {k:'icon',ref:v,title:v.split(':').pop().replace(/-/g,' '),_u:1};const a=(ASSETS||[]).find(x=>x.id===v.slice(3));return a?Object.assign({},a,{_as:1}):null}).filter(Boolean)}
async function asFeat(){AS.view='feat';AS.q='';AS.coll='';AS.sel=null;const key='as_feat_'+asStKey();let c=null;try{c=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
 if(c&&Date.now()-c.t<7*864e5&&c.L&&c.L.length){AS.res=c.L;AS.busy=false;asPaint();return}
 AS.busy=true;asPaint();try{const L=AS_ICSRC.includes(AS.src)?await srcFetch('icf',{q:'featured',st:asStKey()}):await asFetch('family');AS.res=L;try{localStorage.setItem(key,JSON.stringify({t:Date.now(),L}))}catch(e){}}catch(e){AS.res=[];toast('تعذّر جلب الرموز الرائجة: '+(e.message||e))}AS.busy=false;asPaint()}
async function asUsedView(){AS.view='used';AS.q='';AS.coll='';AS.sel=null;await assetsLoad();AS.res=asUsed();AS.busy=false;asPaint()}
const asEl=()=>AS.mode==='cap'?$('#c_iconpick'):$('#asbox');
async function asKw(q){q=q.trim();if(!/[\u0600-\u06FF]/.test(q))return q;const w=q.replace(/^(ال)/,'');if(AS_DICT[q])return AS_DICT[q];if(AS_DICT[w])return AS_DICT[w];
 if(S.aiOn){try{const j=parseJSON(await ai('kw',{q}));if(j&&j.en)return String(j.en)}catch(e){}}return q}
function asGrid(){const L=AS.res;if(AS.busy)return '<div class="spnote">يبحث…</div>';if(!L.length)return `<div class="spnote">${AS.src==='mine'?'لا رموز محفوظة بعد. ابحث في المصادر واحفظ ما يعجبك، أو ارفع رموزك.':AS.view==='used'?'لم تستعمل رموزاً من المكتبة بعد. اختر من «رائجة» أو ابحث.':AS.q?'لا نتائج؛ جرّب كلمة أخرى أو نمطاً آخر.':'اكتب ما تبحث عنه، أو اختر حزمة تخصصك.'}</div>`;
 return `<div class="asg ${L[0].k==='img'||L[0].kind==='img'?'big':''}">${L.map((x,k)=>{const r=x.ref||'';const im=(x.k||x.kind)==='icon'||r.startsWith('ic:')?`<img src="${icURL(r)}" alt="" loading="lazy">`:(x.kind==='img'?`<img data-sp="${esc(r)}" alt="">`:`<img src="${esc(x.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer">`);return `<button type="button" class="asi ${AS.sel===k?'on':''}" data-act="as_sel" data-i="${k}">${im}</button>`}).join('')}</div>`}
function asPrev(){const x=AS.res[AS.sel];if(!x)return '';const mine=AS.src==='mine';const isIc=(x.ref||'').startsWith('ic:');
 const pic=isIc?`<img src="${icURL(x.ref)}" alt="">`:(mine||x._as?`<img data-sp="${esc(x.ref)}" alt="">`:`<img src="${esc(x.thumb)}" alt="" referrerpolicy="no-referrer">`);
 const use=AS.mode!=='browse'?`<button class="btn s" data-act="as_use">✓ اجعله رمز البطاقة</button>`:'';
 return `<div class="aspv"><div class="aspi">${pic}</div><div class="aspt"><b>${esc(x.title||'رمز')}</b><small>${esc([x.lic,x.author].filter(Boolean).join(' · ')||'—')}</small>${x.src?`<a href="${esc(x.src)}" target="_blank" rel="noopener">المصدر ↗</a>`:''}</div></div>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">${use}${mine?`<button class="btn g" data-act="as_del">🗑 احذف من الرموز</button>`:`<select id="as_coll" class="f" style="width:auto;padding:8px">${AS_COLL.map(c=>`<option ${c===(AS.coll||'عام')?'selected':''}>${c}</option>`).join('')}</select><button class="btn ${use?'g':'s'}" data-act="as_save">💾 احفظ في الرموز</button>`}</div>`}
function asPaint(){const el=asEl();if(!el)return;const s=AS.src;
 const head=AS.mode==='cap'?`<div class="row" style="justify-content:space-between;margin-bottom:6px"><b>🎨 الرموز</b><button type="button" class="btn g" style="padding:5px 10px" data-act="c_icons_emo">الإيموجي ↩</button></div>`:'';
 el.innerHTML=`${head}<div class="asx"><div class="scroll nbs">${AS_SRC.map(([k,n])=>`<span class="chip ${s===k?'on':''}" data-act="as_src" data-s="${k}">${n}</span>`).join('')}</div>
 ${s==='ic'?`<div class="scroll nbs">${AS_ST.map(([k,n])=>`<span class="chip ${AS.st===k?'on':''}" data-act="as_st" data-s="${k}">${n}</span>`).join('')}</div>`:''}
 ${s==='pin'?asPinUI():s==='mine'?`<div class="scroll nbs"><span class="chip ${!AS.coll?'on':''}" data-act="as_coll" data-c="">الكل</span>${AS_COLL.map(c=>`<span class="chip ${AS.coll===c?'on':''}" data-act="as_coll" data-c="${c}">${c}</span>`).join('')}</div><label class="btn g" style="display:inline-block;margin:4px 0 8px;cursor:pointer">⬆ ارفع رمزاً من جهازك<input id="as_up" type="file" accept="image/*" hidden></label>`
 :`<div class="row asq"><input id="as_q" class="f" placeholder="ابحث بالعربية: دماغ، ميزان العدالة، أسرة…" value="${esc(AS.q)}" enterkeyhint="search"><button type="button" class="btn s" data-act="as_go">بحث</button></div>
 <div class="scroll nbs"><span class="chip ${AS.view==='feat'&&!AS.q&&!AS.coll?'on':''}" data-act="as_feat">⭐ ${AS_ICSRC.includes(s)?'رائجة':'مقترحة'}</span><span class="chip ${AS.view==='used'?'on':''}" data-act="as_used">🕘 الأكثر استعمالاً عندي</span>${Object.entries(AS_PACK).map(([n,[e]])=>`<span class="chip ${AS.coll===n&&AS.view==='pack'?'on':''}" data-act="as_pack" data-p="${n}">${e} ${n}</span>`).join('')}</div>
 ${AS.view==='feat'&&!AS.q&&!AS.coll?`<div class="spnote" style="margin:2px 0 6px">${AS_ICSRC.includes(s)?'مختارات من أكثر الرموز طلباً في هذا النمط، أو ابحث عمّا تريد.':'صور مقترحة، أو ابحث عمّا تريد.'}</div>`:AS.view==='used'?'<div class="spnote" style="margin:2px 0 6px">رموز استعملتها في بطاقاتك أو حفظتها، الأكثر استعمالاً أولاً.</div>':''}`}
 ${s==='pin'?'':`<div id="as_res">${asGrid()}</div><div id="as_pv">${asPrev()}</div>`}</div>`;
 hydrate(el);if(s!=='mine'&&s!=='pin'&&!AS.busy&&!AS.res.length&&!AS.q&&!AS.coll&&AS.view==='feat'&&!AS._ft){AS._ft=1;setTimeout(()=>{AS._ft=0;asFeat()},0)}const q=$('#as_q');if(q)q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();asSearch(q.value)}};const up=$('#as_up');if(up)up.onchange=()=>asUpload(up.files[0])}
function asPinUI(){const L=(ASSETS||[]).filter(a=>a.kind==='link');return `<div class="spnote" style="margin:4px 0 8px">احفظ روابط Pinterest أو أي صفحة تلهمك كمراجع؛ الصورة تبقى عند صاحبها وتفتحها متى شئت.</div>
 <input id="as_lu" class="f" placeholder="الرابط https://…" dir="ltr"><input id="as_lt" class="f" style="margin-top:6px" placeholder="وصف قصير (اختياري)"><button type="button" class="btn s w" style="width:100%;margin-top:6px" data-act="as_link">📌 احفظ الرابط</button>
 <div style="margin-top:10px">${L.map(a=>`<div class="furow"><div class="fut"><a href="${esc(a.ref)}" target="_blank" rel="noopener"><b>${esc(a.title||a.ref)}</b></a><small dir="ltr">${esc(a.ref.replace(/^https?:\/\//,'').slice(0,60))}</small></div><button class="ib" data-act="as_ldel" data-id="${a.id}">${ic('x')}</button></div>`).join('')||'<div class="spnote">لا روابط بعد.</div>'}</div>`}
async function asSearch(q,pack){AS.q=q||'';AS.sel=null;AS.view=pack?'pack':AS.q?'q':AS.view;if(AS.src==='mine'){asMine();return}if(!AS.q&&!pack)return;AS.busy=true;asPaint();
 try{let L=[];if(pack){const kws=AS_PACK[pack][1];AS.coll=pack;const t=AS.src==='ov'||AS.src==='wc'?[kws[0]]:kws.slice(0,AS.src==='ic'?6:4);
   const R=await Promise.all(t.map(k=>asFetch(k).catch(()=>[])));const seen=new Set();R.forEach(r=>r.slice(0,AS.src==='ic'?10:12).forEach(x=>{const key=x.ref||x.url;if(!seen.has(key)){seen.add(key);L.push(x)}}))}
  else L=await asFetch(await asKw(AS.q));AS.res=L}
 catch(e){AS.res=[];toast('تعذّر البحث: '+(e.message||e))}AS.busy=false;asPaint()}
function asFetch(en){const s=AS.src;if(s==='ov')return srcFetch('ov',{q:en});if(s==='wc')return srcFetch('wc',{q:en+(AS.coll==='علم النفس'||/brain|neuron|cell|anatomy/.test(en)?'':'')});return srcFetch('ic',{q:en,st:s==='ic'?AS.st:s})}
async function asMine(){await assetsLoad();AS.res=(ASSETS||[]).filter(a=>a.kind!=='link'&&(!AS.coll||a.coll===AS.coll));AS.busy=false;asPaint()}
async function asStore(x,coll){const id=uid();let row={id,user_id:user.id,kind:'icon',ref:x.ref,title:String(x.title||'').slice(0,160),coll:coll||'عام',tags:'',lic:String(x.lic||'').slice(0,120),author:String(x.author||'').slice(0,160),src:String(x.src||'').slice(0,600),created:Date.now()};
 if(!String(x.ref||'').startsWith('ic:')){const [b]=await srcFetch('img',{q:x.url||x.thumb});if(!b)throw new Error('تعذّر جلب الصورة');const bin=Uint8Array.from(atob(b.data),c=>c.charCodeAt(0));const ext=(b.type.split('/')[1]||'png').replace('svg+xml','svg').replace('jpeg','jpg');const p=user.id+'/assets/'+id+'.'+ext;
  const {error}=await sb.storage.from('media').upload(p,new Blob([bin],{type:b.type}),{contentType:b.type,upsert:true});if(error)throw error;row.kind='img';row.ref=p}
 if(String(x.ref||'').startsWith('ic:')){const dup=(ASSETS||[]).find(a=>a.ref===x.ref);if(dup)return dup}
 const {error}=await sb.from('assets').insert(row);if(error)throw error;await assetsLoad();ASSETS=[row].concat((ASSETS||[]).filter(a=>a.id!==id));return row}
async function asUpload(f){if(!f)return;if(f.size>4*1024*1024){toast('الملف أكبر من 4 ميغابايت');return}const id=uid();const ext=(f.name.split('.').pop()||'png').toLowerCase();const p=user.id+'/assets/'+id+'.'+ext;toast('يرفع…');
 try{const {error}=await sb.storage.from('media').upload(p,f,{contentType:f.type||'image/png',upsert:true});if(error)throw error;const row={id,user_id:user.id,kind:'img',ref:p,title:f.name.replace(/\.[^.]+$/,''),coll:AS.coll||'عام',tags:'',lic:'من عملي',author:'يحيى الحربي',src:'',created:Date.now()};const r=await sb.from('assets').insert(row);if(r.error)throw r.error;ASSETS=[row].concat(ASSETS||[]);toast('أُضيف إلى الرموز ✓');asMine()}catch(e){toast('تعذّر الرفع: '+(e.message||e))}}
function asApply(ref){if(AS.mode==='item'){const i=S.items.find(x=>x.id===AS.target);if(!i)return;i.icon=ref;save();closeSheet();render();sheetItem(i.id);toast('صار رمز البطاقة ✓')}
 else if(AS.mode==='cap'){capIcon=ref;capIconManual=true;const b=$('#c_iconbtn');if(b)b.innerHTML=icoH(ref);const el=$('#c_iconpick');if(el)el.hidden=true}}
function sheetAssets(mode,target){AS.mode=mode||'browse';AS.target=target||'';AS.sel=null;if(AS.src==='mine'||AS.src==='pin')assetsLoad().then(()=>{if(AS.src==='mine')asMine();else asPaint()});
 openSheet(`<div class="hd"><h2>🎨 الرموز</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin:-4px 0 8px">أيقونات ورسوم مفتوحة الترخيص، يُحفظ مع كل رمز ترخيصه وصاحبه.</div><div id="asbox"></div>`);asPaint();assetsLoad()}
const asBtn=()=>cloud&&user?`<button class="btn g w" style="width:100%;margin-top:10px" data-act="as_open">🎨 الرموز</button>`:'';
async function asAutoIcon(i,q){const L=await srcFetch('ic',{q:await asKw(q),st:'soft3d'}).catch(()=>[]);let x=L[0];if(!x){const L2=await srcFetch('ic',{q:await asKw(q),st:'color'}).catch(()=>[]);x=L2[0]}if(!x)return false;i.icon=x.ref;try{await asStore(x,'عام')}catch(e){}return true}
Object.assign(A,{as_open:()=>sheetAssets('browse'),as_item:d=>sheetAssets('item',d.id),
 as_src:d=>{AS.src=d.s;AS.sel=null;AS.res=[];if(d.s==='mine'){AS.coll='';asMine();return}if(d.s==='pin'){assetsLoad().then(asPaint);return}if(AS.q)asSearch(AS.q);else if(AS.coll&&AS.view==='pack')asSearch('',AS.coll);else if(AS.view==='used')asUsedView();else asFeat()},
 as_st:d=>{AS.st=d.s;if(AS.q)asSearch(AS.q);else if(AS.coll&&AS_PACK[AS.coll]&&AS.view==='pack')asSearch('',AS.coll);else if(AS.view==='used')asUsedView();else asFeat()},as_feat:()=>{const q=$('#as_q');if(q)q.value='';asFeat()},as_used:()=>{const q=$('#as_q');if(q)q.value='';asUsedView()},
 as_go:()=>{const q=$('#as_q');AS.coll='';asSearch(q?q.value:'')},as_pack:d=>{if(AS.src==='mine'||AS.src==='pin')AS.src='ic';asSearch('',d.p)},
 as_coll:d=>{AS.coll=d.c;asMine()},
 as_sel:d=>{AS.sel=+d.i;const g=$('#as_res');if(g){g.querySelectorAll('.asi').forEach((b,k)=>b.classList.toggle('on',k===AS.sel))}const p=$('#as_pv');if(p){p.innerHTML=asPrev();hydrate(p);p.scrollIntoView({block:'nearest',behavior:'smooth'})}},
 as_save:async(d,el)=>{const x=AS.res[AS.sel];if(!x)return;el.disabled=true;el.textContent='يحفظ…';try{const c=($('#as_coll')||{}).value||'عام';await asStore(x,c);toast('حُفظ في الرموز › '+c+' ✓');el.textContent='✓ حُفظ'}catch(e){toast('تعذّر الحفظ: '+(e.message||e));el.disabled=false;el.textContent='💾 احفظ في الرموز'}},
 as_use:async(d,el)=>{const x=AS.res[AS.sel];if(!x)return;el.disabled=true;el.textContent='…';try{if(AS.src==='mine'||x._as){asApply(x.ref.startsWith('ic:')?x.ref:'as:'+x.id);return}if(x.ref&&x.ref.startsWith('ic:')){asStore(x,($('#as_coll')||{}).value||'عام').catch(()=>{});asApply(x.ref);return}const r=await asStore(x,($('#as_coll')||{}).value||'عام');asApply('as:'+r.id)}catch(e){toast('تعذّر: '+(e.message||e));el.disabled=false;el.textContent='✓ اجعله رمز البطاقة'}},
 as_del:async()=>{const x=AS.res[AS.sel];if(!x||!confirm('حذف هذا الرمز من الرموز؟'))return;const {error}=await sb.from('assets').delete().eq('id',x.id);if(error){toast('تعذّر: '+error.message);return}if(x.kind==='img')sb.storage.from('media').remove([x.ref]);ASSETS=(ASSETS||[]).filter(a=>a.id!==x.id);AS.sel=null;asMine()},
 as_link:async()=>{const u=($('#as_lu').value||'').trim();if(!/^https?:\/\//.test(u)){toast('اكتب رابطاً صحيحاً');return}const row={id:uid(),user_id:user.id,kind:'link',ref:u.slice(0,1000),title:($('#as_lt').value||'').trim().slice(0,160),coll:'إلهام',tags:'',lic:'',author:'',src:u.slice(0,600),created:Date.now()};const {error}=await sb.from('assets').insert(row);if(error){toast('تعذّر: '+error.message);return}ASSETS=[row].concat(ASSETS||[]);toast('حُفظ الرابط 📌');asPaint()},
 as_ldel:async d=>{if(!confirm('حذف هذا الرابط؟'))return;await sb.from('assets').delete().eq('id',d.id);ASSETS=(ASSETS||[]).filter(a=>a.id!==d.id);asPaint()},
 c_icons_lib:()=>{AS.mode='cap';AS.sel=null;const el=$('#c_iconpick');el.hidden=false;if(AS.src==='mine')asMine();else asPaint()},
 c_icons_emo:()=>{const el=$('#c_iconpick');el.hidden=true;A.c_icons()}});

/* ---------- مختبر الأفكار (v1.88) — السجل المركزي للأفكار ---------- */
const LAB_ST={new:['🆕','جديدة'],eval:['🧪','تنتظر قرارك'],now:['⚡','قيد العمل'],kept:['📥','محفوظة'],unit:['🔗','ضمن وحدة'],merged:['🧩','مدموجة'],feed:['🌱','رافد لفكرة'],post:['✍️','للنشر'],proj:['🚀','مشروع'],prod:['✅','مُنتَجة']};
const LAB_C=[['v','القيمة'],['n','الجدة'],['b','الفائدة المضافة'],['q','الجودة']];
const labItems=()=>S.items.filter(i=>i.lab&&i.lab.no);
function labNext(){const m=Math.max(0,PREFS.labNo||0,...labItems().map(i=>+i.lab.no||0),...(PREFS.labDrops||[]).map(d=>+d.no||0));return m+1}
const labAvg=l=>{const s=l&&l.sc;if(!s)return 0;const v=LAB_C.map(([k])=>+s[k]||0);return Math.round(v.reduce((a,b)=>a+b,0)/4*10)/10};
async function labNb(i,n){const P=nbPool().filter(x=>x.id!==i.id);let L=[];
 try{if(await embProbe()){await embLoad();let v=vecOf(i.id);if(!v){const e=b2i((await embCall([embText(i)],'document'))[0]);let q=0;for(let k=0;k<e.length;k++)q+=e[k]*e[k];v={v:e,n:Math.sqrt(q)||1}}
  L=P.map(x=>{const o=vecOf(x.id);if(!o)return null;let d=0;for(let k=0;k<v.v.length;k++)d+=v.v[k]*o.v[k];return {x,s:d/(v.n*o.n)}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,n).map(y=>y.x)}}catch(e){}
 if(!L.length)L=kwRank(itxt(i).slice(0,500),P).slice(0,n);return L}
async function labRun(id){const i=S.items.find(x=>x.id===id);if(!i||isVault(i))return;if(!S.aiOn){toast('فعّل الذكاء من الإعدادات');return}
 const fresh=!i.lab||!i.lab.no;if(fresh){i.lab={no:labNext(),st:'new',at:Date.now()};PREFS.labNo=i.lab.no;prefsSave()}
 const b=document.querySelector('[data-act=lab_go]');if(b){b.disabled=true;b.textContent='🧪 يقيّم الفكرة بمعاييرك…'}
 try{const nb=(await labNb(i,12)).filter(x=>!(x.lab&&x.lab.no));const log=labItems().filter(x=>x.id!==i.id);
  const j=parseJSON(await ai('lab',{title:i.title,text:bodyNoTitle(i),log:log.map(x=>({no:x.lab.no,ttl:x.lab.ttl||x.title,unit:(x.lab.unit||'')})),units:PREFS.labUnits||[],nb:nb.map(x=>({t:x.title||autoTitle(x.text),s:bodyNoTitle(x).replace(/\s+/g,' ').slice(0,200)}))}));
  if(!j||!j.ttl)throw new Error('رد غير مفهوم');
  const links=(j.links||[]).map(l=>{const r=String(l.ref||'').trim();let it=null;if(/^L\d+/i.test(r)){const no=+r.slice(1);it=log.find(x=>+x.lab.no===no)}else if(/^N\d+/i.test(r)){it=nb[+r.slice(1)-1]}return it?{id:it.id,why:String(l.why||'').slice(0,240),real:!!l.real,dup:!!l.dup}:null}).filter(Boolean);
  Object.assign(i.lab,{ttl:String(j.ttl).slice(0,140),fm:String(j.fm||'').slice(0,900),dom:j.dom||'',typ:j.typ||'',keep:j.keep!==false,keepWhy:j.keepWhy||'',links,unitS:j.unit&&j.unit.name?{name:String(j.unit.name).slice(0,80),why:j.unit.why||''}:null,sc:j.sc||null,scU:j.scU||null,str:(j.str||[]).filter(Boolean).slice(0,5),weak:j.weak||'',miss:j.miss||'',crea:(j.crea||[]).filter(Boolean).slice(0,4),out:j.out||'',outWhy:j.outWhy||'',proj:!!j.proj,ref:j.proj?j.ref:null,q:j.q||'',st:'eval',ev:Date.now()});
  if(!i.title)i.title=i.lab.ttl;save();const sh=document.querySelector('#sheet [data-act=lab_go]')||!($('#sheet')&&$('#sheet').classList.contains('on'));if(sh)sheetLab(id);else toast('✓ اكتمل تقييم الفكرة #'+i.lab.no+' — تجدها في مختبر الأفكار')}
 catch(e){toast('تعذّر التقييم: '+(e.message||e));if(b){b.disabled=false;b.textContent='🧪 إلى المختبر'}}}
const labBar=(v)=>`<span class="labbar"><i style="width:${(+v||0)*20}%"></i></span><b>${+v||0}</b>`;
function sheetLab(id){const i=S.items.find(x=>x.id===id);if(!i||!i.lab)return;const l=i.lab,st=LAB_ST[l.st]||LAB_ST.new;
 const lk=(l.links||[]).map(x=>{const t=S.items.find(y=>y.id===x.id);if(!t)return '';return `<div class="tkr"><div class="tkm" data-act="open" data-id="${t.id}"><b>${t.lab&&t.lab.no?'🧪 #'+t.lab.no+' ':''}${esc(t.lab&&t.lab.ttl||t.title||autoTitle(t.text))}</b><small>${x.dup?'مكررة · ':''}${x.real?'ارتباط فعلي':'تشابه ظاهري'} — ${esc(x.why)}</small></div></div>`}).join('');
 const sc=l.sc?`<table class="labsc"><tr><th></th><th>منفردة</th>${l.scU?'<th>داخل الوحدة</th>':''}</tr>${LAB_C.map(([k,n])=>`<tr><td>${n}</td><td>${labBar(l.sc[k])}</td>${l.scU?`<td>${labBar(l.scU[k])}</td>`:''}</tr>`).join('')}<tr><td><b>المتوسط</b></td><td><b>${labAvg(l)}</b> / 5</td>${l.scU?`<td><b>${labAvg({sc:l.scU})}</b> / 5</td>`:''}</tr></table>`:'';
 const D=(a,e,n,extra)=>`<button class="btn ${a==='lab_drop'?'g':'s'}" data-act="${a}" data-id="${id}"${extra||''}>${e} ${n}</button>`;
 openSheet(`<div class="hd"><h2>🧪 الفكرة #${l.no}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:17px">${esc(l.ttl||i.title||'')}</b><span class="chip on" style="flex:none">${st[0]} ${st[1]}</span></div>
 ${l.fm?`<p style="line-height:1.9;margin:8px 0 6px">${esc(l.fm)}</p>`:''}<div class="spnote">${[l.dom,l.typ,l.unit?'وحدة: '+l.unit:''].filter(Boolean).map(esc).join(' · ')}</div>
 ${l.ev?`<div class="spnote" style="margin-top:6px">${l.keep?'✓ تستحق الحفظ':'✗ لا تستحق الحفظ'}${l.keepWhy?' — '+esc(l.keepWhy):''}</div>`:''}</div>
 ${l.ev?`<div class="card"><b>📏 التقييم بمعاييرك</b>${sc}
 ${(l.str||[]).length?`<div class="labk">💪 القوة</div><ul class="labul">${l.str.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${l.weak?`<div class="labk">⚠️ الضعف</div><p>${esc(l.weak)}</p>`:''}${l.miss?`<div class="labk">🧩 ما ينقصها</div><p>${esc(l.miss)}</p>`:''}</div>
 ${(l.crea||[]).length?`<div class="card"><b>💡 زوايا لتطويرها</b><ul class="labul">${l.crea.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 <div class="card"><b>🔗 المكرر والمتصل</b>${lk||'<div class="spnote">لم يُعثر على فكرة مكررة أو متصلة.</div>'}${l.unitS&&!l.unit?`<div class="cfw" style="margin-top:6px">يقترح ضمّها إلى وحدة «${esc(l.unitS.name)}»${l.unitS.why?' — '+esc(l.unitS.why):''}</div>`:''}</div>
 <div class="card"><b>🎯 المخرج المقترح: ${esc(l.out||'—')}</b>${l.outWhy?`<div class="spnote">${esc(l.outWhy)}</div>`:''}${l.proj?`<div class="cfw" style="margin-top:6px">🚀 يقترح المختبر فتح مشروع مستقل لها</div>`:''}${l.q?`<div class="spnote" style="margin-top:6px">❓ ${esc(l.q)}</div>`:''}</div>`:''}
 <div class="card"><b>قرارك</b><div class="labd">${D('lab_set','⚡','أعمل عليها الآن',' data-s="now"')}${D('lab_set','📥','احتفظ بها',' data-s="kept"')}${D('lab_unit','🔗','ضمّها إلى وحدة')}${(l.links||[]).length?D('lab_merge','🧩','ادمجها في فكرة')+D('lab_feed','🌱','رافد لفكرة'):''}${D('lab_set','✍️','حوّلها إلى منشور',' data-s="post"')}${D('lab_proj','🚀','حوّلها إلى مشروع')}${l.st==='now'||l.st==='post'||l.st==='proj'?D('lab_set','✅','أُنتجت',' data-s="prod"'):''}${D('lab_drop','🗑','ارفضها واحذفها')}</div>
 <button class="btn ai w" style="width:100%;margin-top:10px" data-act="lab_go" data-id="${id}">🔁 ${l.ev?'أعد التقييم':'قيّمها الآن'}</button>${l.dec?`<div class="spnote" style="margin-top:6px">آخر قرار: ${esc(l.dec)}</div>`:''}${l.next?`<div class="spnote">الخطوة التالية: ${esc(l.next)}</div>`:''}</div>`)}
function labRefText(i){const l=i.lab,r=l.ref||{};return `# بطاقة إحالة — الفكرة رقم ${l.no}: ${l.ttl||i.title}\n\n**الملخص:** ${r.sum||l.fm||''}\n**التحليل المختصر:** ${r.ana||''}\n**التصنيف:** ${[l.dom,l.typ].filter(Boolean).join(' · ')}\n**الهدف:** ${r.goal||''}\n**المخرج المقترح:** ${l.out||''}\n**التقييم:** ${LAB_C.map(([k,n])=>n+' '+((l.sc||{})[k]||'—')).join('، ')}\n**المراجع والاتجاهات البحثية:** ${r.refs||''}\n**المخاطر والأسئلة المفتوحة:** ${r.risks||l.miss||''}\n**توجيهات التطوير:** ${r.dev||(l.crea||[]).join('؛ ')}\n\n**النص الأصلي:**\n${bodyNoTitle(i)}`}
function sheetLabList(f){const L=labItems().slice().sort((a,b)=>(+b.lab.no)-(+a.lab.no)),k=f||S.labF||'';S.labF=k;const V=k?L.filter(i=>i.lab.st===k):L;const cnt=s=>L.filter(i=>i.lab.st===s).length;
 const U=PREFS.labUnits||[];
 openSheet(`<div class="hd"><h2>🧪 مختبر الأفكار</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin:-4px 0 8px">السجل المركزي لأفكارك: ${L.length} فكرة${(PREFS.labDrops||[]).length?' · '+(PREFS.labDrops||[]).length+' مرفوضة':''}. أرسل أي فكرة إليه من زر «🧪 إلى المختبر» في بطاقتها.</div>
 <div class="scroll nbs"><span class="chip ${!k?'on':''}" data-act="lab_list" data-s="">الكل ${L.length}</span>${Object.entries(LAB_ST).filter(([s])=>cnt(s)).map(([s,[e,n]])=>`<span class="chip ${k===s?'on':''}" data-act="lab_list" data-s="${s}">${e} ${n} ${cnt(s)}</span>`).join('')}</div>
 ${vwBar('الأفكار','nav','lab',VW_NAV,'list')}<div class="${navCls('lab')}">${V.map(i=>`<div class="setrow" data-act="lab_open" data-id="${i.id}" style="cursor:pointer"><span class="sei">${(LAB_ST[i.lab.st]||LAB_ST.new)[0]}</span><span class="set"><b>#${i.lab.no} ${esc(i.lab.ttl||i.title||autoTitle(i.text))}</b><small>${(LAB_ST[i.lab.st]||LAB_ST.new)[1]}${i.lab.sc?' · '+labAvg(i.lab)+'/5':''}${i.lab.out?' · '+esc(i.lab.out):''}${i.lab.unit?' · '+esc(i.lab.unit):''}</small></span><span class="sech">${ic('chev')}</span></div>`).join('')||'<div class="empty">لا أفكار هنا بعد.</div>'}</div>
 ${U.length?`<div class="sec"><span>🔗 الوحدات الموضوعية</span></div>${U.map(u=>{const m=L.filter(i=>i.lab.unit===u.name);return `<div class="kv"><span>${esc(u.name)}</span><span>${m.map(i=>'#'+i.lab.no).join('، ')||'—'}</span></div>`}).join('')}`:''}`)}
function labDecide(i,st,dec){i.lab.st=st;i.lab.dec=dec+' ('+new Date().toLocaleDateString('ar')+')';save()}
Object.assign(A,{lab_go:d=>labRun(d.id),lab_open:d=>sheetLab(d.id),lab_open_list:()=>sheetLabList(),lab_list:d=>sheetLabList(d.s),
 lab_set:d=>{const i=S.items.find(x=>x.id===d.id);const n=(LAB_ST[d.s]||[])[1]||d.s;labDecide(i,d.s,n);if(d.s==='post')i.lab.pubq=true;toast('القرار: '+n+' ✓');sheetLab(d.id);render()},
 lab_unit:d=>{const i=S.items.find(x=>x.id===d.id);const U=PREFS.labUnits=PREFS.labUnits||[];const sug=(i.lab.unitS&&i.lab.unitS.name)||'';const n=(prompt('اسم الوحدة الموضوعية'+(U.length?' (الموجودة: '+U.map(u=>u.name).join('، ')+')':''),sug)||'').trim();if(!n)return;
  if(!U.some(u=>u.name===n))U.push({no:U.length+1,name:n,at:Date.now()});i.lab.unit=n;labDecide(i,'unit','ضُمّت إلى وحدة «'+n+'»');prefsSave();toast('ضُمّت إلى «'+n+'» ✓');sheetLab(d.id)},
 lab_merge:d=>{const i=S.items.find(x=>x.id===d.id);const L=(i.lab.links||[]).map(x=>S.items.find(y=>y.id===x.id)).filter(Boolean);const pick=prompt('ادمجها في أي فكرة؟ اكتب رقمها في القائمة:\n'+L.map((t,k)=>(k+1)+') '+(t.lab&&t.lab.no?'#'+t.lab.no+' ':'')+(t.lab&&t.lab.ttl||t.title||autoTitle(t.text))).join('\n'));const t=L[+pick-1];if(!t)return;
  if(!confirm('سيُضاف نص الفكرة #'+i.lab.no+' إلى «'+(t.title||autoTitle(t.text))+'»، وتبقى هذه محفوظة بحالة «مدموجة». متابعة؟'))return;t.text=String(t.text||'')+'\n\n— مدموج من الفكرة #'+i.lab.no+': '+bodyNoTitle(i);i.lab.into=t.id;labDecide(i,'merged','دُمجت في «'+(t.title||autoTitle(t.text)).slice(0,50)+'»');toast('دُمجت ✓');sheetLab(d.id)},
 lab_feed:d=>{const i=S.items.find(x=>x.id===d.id);const L=(i.lab.links||[]).map(x=>S.items.find(y=>y.id===x.id)).filter(Boolean);const pick=prompt('رافدٌ لأي فكرة؟ اكتب رقمها:\n'+L.map((t,k)=>(k+1)+') '+(t.title||autoTitle(t.text))).join('\n'));const t=L[+pick-1];if(!t)return;
  i.links=[...new Set((i.links||[]).concat([t.id]))];t.links=[...new Set((t.links||[]).concat([i.id]))];i.lab.feeds=t.id;labDecide(i,'feed','رافد لـ«'+(t.title||autoTitle(t.text)).slice(0,50)+'»');toast('رُبطت رافداً ✓');sheetLab(d.id)},
 lab_proj:d=>{const i=S.items.find(x=>x.id===d.id);labDecide(i,'proj','حُوّلت إلى مشروع');copyText(labRefText(i));toast('نُسخت بطاقة الإحالة؛ الصقها في مشروع جديد في Claude');sheetLab(d.id)},
 lab_drop:d=>{const i=S.items.find(x=>x.id===d.id);if(!confirm('رفض الفكرة #'+i.lab.no+' وحذفها نهائياً؟\nيبقى رقمها محجوزاً في السجل ولا يُعاد استعماله.'))return;PREFS.labDrops=(PREFS.labDrops||[]).concat([{no:i.lab.no,ttl:(i.lab.ttl||i.title||'').slice(0,80),at:Date.now()}]);prefsSave();closeSheet();A.it_del_now(i.id);toast('رُفضت وحُذفت')}});

async function sciRun(k){if(sciBusy)return;let L=sciCand();if(k==='t10')L=L.filter(i=>!/مخططات/.test(i.topic||'')).slice(0,10);if(!L.length){toast('لا صور تحتاج تفريغاً');return}
 closeSheet();sciBusy=true;sciStop=false;sciN=L.length;sciK=0;sciOK=0;setRefresh('libs');let qi=0,fatal='';const ids=[];
 await Promise.all([0,1].map(async()=>{while(qi<L.length&&!sciStop&&!fatal){const i=L[qi++];const m=(i.media||[]).find(z=>z.k==='img'&&z.p);
  try{if(await sciDo(i,true)){sciOK++;ids.push(i.id)}else PREFS.sciDone=[...new Set((PREFS.sciDone||[]).concat([i.id]))]}
  catch(e){if(/credit|balance|401|403|not configured/i.test(e.message||''))fatal=e.message;console.warn('sci',e)}
  sciK++;if(sciK%5===0){save();prefsSave()}const b=$('#sci_btn');if(b)b.textContent='تفريغ الصور… '+sciK+'/'+sciN+' · اضغط للإيقاف'}}));
 save();await prefsSave();sciBusy=false;setRefresh('libs');toast(fatal?'توقف: '+fatal:sciStop?'أُوقف — يكمل من حيث توقف':'اكتمل: فُرّغت '+sciOK+' صورة وصُممت ✓');
 if(ids.length&&!fatal){S.tab='lib';S.fieldF='';S.nbF='';S.topicF='';S.q='';S.sciShow=ids;render()}}
const sciBtn=()=>{if(!S.aiOn||!cloud||!user)return '';const n=sciCand().length;if(!n&&!sciBusy)return '';return `<button id="sci_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${sciBusy?'sci_stop':'sci_open'}">${sciBusy?'تفريغ الصور… '+sciK+'/'+sciN+' · اضغط للإيقاف':'🧪 تفريغ الصور وتصميمها علمياً ('+n+' صورة)'}</button>`};
Object.assign(A,{sci_open:()=>sheetSci(),sci_run:d=>sciRun(d.k),sci_stop:()=>{sciStop=true;toast('يتوقف بعد الصور الجارية')}});
/* ---------- عناوين ملخِّصة بالذكاء ---------- */
const firstLine=t=>(String(t||'').split('\n').map(x=>x.trim()).find(Boolean)||'');
/* 3.22: عنوان هو جملة قُطعت من النص (استيراد aNote): يعاد إلى أول النص قبل تبديله، فلا ينقص المضمون */
const ttlCut=i=>i.source_app==='anote'&&!isVault(i)&&i.field!==BOOKS_LIB&&!!i.title&&!ttlHead(i.title)&&!nrm(i.text).includes(nrm(i.title).slice(0,25));
const ttlKeep=i=>{if(ttlCut(i))i.text=ttlClean(i.title)+'\n'+String(i.text||'')};
const ttlNeed=(i,min)=>{if(isVault(i)||isBio(i))return false;if(ttlCut(i))return true;const t=String(i.text||'').replace(YTRE,'').trim();if(t.length<(min||40))return false;const h=nrm(i.title||'').replace(/…$/,'');if(!h)return true;
 const f=nrm(firstLine(t));return f===h||(h.length>=8&&f.startsWith(h))||nrm(autoTitle(t))===h};
let ttlBusy=false,ttlStop=false,ttlDone=0,ttlN=0,ttlAdd=0;
async function ttlOne(id){const i=S.items.find(x=>x.id===id);if(!i||!S.aiOn)return;try{const j=parseJSON(await ai('title',{text:i.text}));if(j&&j.title&&ttlNeed(i,20)){ttlKeep(i);i.title=String(j.title).replace(/^["«“]|["»”]$/g,'').trim();save();if(S.tab!=='home')render()}}catch(e){}}
async function ttlRun(){if(ttlBusy)return;const L=S.items.filter(ttlNeed);if(!L.length){toast('كل العناوين ملخِّصة');return}
 if(!confirm('سيكتب الذكاء الخفيف عنواناً يلخّص فكرة '+L.length+' فائدة بدل أول سطر منها، دفعات من 20. يبقى أول سطر في نص الفائدة كما هو. الكلفة التقريبية '+Math.max(1,Math.ceil(L.length*0.0008))+' دولار. متابعة؟'))return;
 ttlBusy=true;ttlStop=false;ttlDone=0;ttlAdd=0;ttlN=L.length;const B=[];for(let k=0;k<L.length;k+=20)B.push(L.slice(k,k+20));setRefresh('libs');let bi=0,fatal='';
 await Promise.all([0,1,2].map(async()=>{while(bi<B.length&&!ttlStop&&!fatal){const G=B[bi++];
  try{const o=parseJSON(await ai('titles',{items:G.map((i,k)=>({c:String(k+1),h:i.title||'',t:String(i.text).replace(YTRE,'').replace(/\s+/g,' ').slice(0,1200)}))}))||{};
   const got=new Map((o.r||[]).map(x=>[String(x.c),String(x.t||'').replace(/^["«“]|["»”]$/g,'').trim()]));
   G.forEach((i,k)=>{const t=got.get(String(k+1));if(t&&t.length>=4&&nrm(t)!==nrm(i.title||'')){pendAdd(i,'ttl',{ot:i.title||''});ttlKeep(i);i.title=t;ttlAdd++}})}
  catch(e){if(/credit|balance|401|403|not configured/i.test(e.message||''))fatal=e.message;console.warn('ttl',e)}
  ttlDone+=G.length;save();const b=$('#ttl_btn');if(b)b.textContent='عناوين ملخِّصة… '+ttlDone+'/'+ttlN+' · اضغط للإيقاف'}}));
 ttlBusy=false;setRefresh('libs');toast(fatal?'توقف: '+fatal:ttlStop?'أُوقف — يكمل من حيث توقف':'اكتمل: تغيّر عنوان '+ttlAdd+' فائدة ✓')}
const ttlBtn=()=>{if(!S.aiOn)return '';const n=S.items.filter(ttlNeed).length;if(!n&&!ttlBusy)return '';return `<button id="ttl_btn" class="btn ai w" style="width:100%;margin-top:10px" data-act="${ttlBusy?'ttl_stop':'ttl_run'}">${ttlBusy?'عناوين ملخِّصة… '+ttlDone+'/'+ttlN+' · اضغط للإيقاف':'🏷️ عناوين تلخّص الفكرة بدل أول سطر ('+n+')'}</button>`};
const NAV=[];const navSnap=()=>({tab:S.tab,lnSec:S.lnSec,crs:S.crs,stSec:S.stSec,fieldF:S.fieldF,nbF:S.nbF,topicF:S.topicF,inbox:S.inbox,ibx:S.ibx,y:window.scrollY});
function navPush(){const n=navSnap();const l=NAV[NAV.length-1];if(!l||l.tab!==n.tab||l.crs!==n.crs||l.lnSec!==n.lnSec)NAV.push(n);if(NAV.length>20)NAV.shift()}
Object.assign(A,{go_home:()=>{closeSheet();NAV.length=0;S.from=null;S.inbox=null;S.sciShow=null;S.crs=null;S.fieldF='';S.nbF='';S.topicF='';S.q='';S.tab='home';render();window.scrollTo({top:0,behavior:'smooth'})},
 nav_back:()=>{const p=NAV.pop();if(!p){A.go_home();return}Object.assign(S,{tab:p.tab,lnSec:p.lnSec,crs:p.crs,stSec:p.stSec,fieldF:p.fieldF,nbF:p.nbF,topicF:p.topicF,inbox:p.inbox,ibx:p.ibx});render();requestAnimationFrame(()=>window.scrollTo(0,p.y||0))}});
Object.assign(A,{ibx_lab:()=>sheetLabList('eval'),cmd_go:d=>cmdRun(d.id),inbox_pg:d=>{S.ibx=d.k||'';A.tab({t:'inbox'})},ibx_tab:d=>{S.ibx=d.k;render()},crs_open_ln:d=>{navPush();S.lnSec='crs';S.crs=d.id;A.tab({t:'learn'});S.crs=d.id;render()},
 inbox:d=>goInbox(d.k),
 inbox_fu:()=>{libFrom();S.tab='lib';S.inbox=null;S.fieldF='صندوق الأفكار';S.nbF=FU_NB;S.topicF='';S.q='';window.scrollTo(0,0);render()},
 pnd_ok:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;pendOk(i,d.k);save();render();toast('اعتُمد ✓')},
 pnd_undo:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;pendUndo(i,d.k);save();render();toast('تراجعتُ عنه ↩')},
 pnd_all:()=>{const L=S.items.filter(i=>!isVault(i)&&pendHas(i)&&(!S.fieldF||i.field===S.fieldF));if(!L.length)return;if(!confirm('اعتماد '+L.length+' بطاقة كما هي؟'))return;L.forEach(i=>pendOk(i,''));save();render();toast('اعتُمدت '+L.length+' بطاقة ✓')},
 wk_done:()=>{wkCfg().last=Date.now();prefsSave();render();toast('أحسنت، سُجّلت مراجعة هذا الأسبوع ✓')},
 wk_day:()=>{const w=wkCfg();openSheet(`<div class="hd"><h2>🗓 يوم المراجعة الأسبوعية</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><div class="spnote" style="margin-bottom:10px">يظهر التذكير في «الوارد» من صباح هذا اليوم، ويبقى حتى تضغط «أنهيتها».</div><div class="row" style="gap:8px;flex-wrap:wrap">${WK_D.map((n,k)=>`<span class="chip ${w.d===k?'on':''}" data-act="wk_set" data-d="${k}">${n}</span>`).join('')}</div></div>`)},
 wk_set:d=>{wkCfg().d=Number(d.d);prefsSave();closeSheet();render();toast('يوم المراجعة: '+WK_D[Number(d.d)])}});
(()=>{if(location.hash!=='#week')return;history.replaceState(null,'',location.pathname+location.search);let n=0;const t=setInterval(()=>{n++;if(S.items.length||n>30){clearInterval(t);sheetWeek()}},300)})();
(()=>{if(location.hash!=='#inbox')return;history.replaceState(null,'',location.pathname+location.search);let n=0;const t=setInterval(()=>{n++;if(S.items.length||n>30){clearInterval(t);goInbox('a')}},300)})();
Object.assign(A,{ttl_run:()=>ttlRun(),ttl_stop:()=>{ttlStop=true;toast('يتوقف بعد الدفعات الجارية')}});
Object.assign(A,{kn_run:()=>knRun(),kn_stop:()=>{knStop=true;toast('يتوقف بعد الدفعات الجارية')},
 kn_okhi:()=>{let n=0;S.items.forEach(i=>(i.sources||[]).forEach(s=>{if(s.via==='kn'&&s.conf==='high'&&s.status==='suggested'){s.status='verified';s.vat=Date.now();n++}}));save();setRefresh('libs');toast('اعتُمد '+n+' مصدراً ✓')}});
// ===== البحث الخارجي عن المصادر (Perplexity / Gemini) =====
const EXT_N=100,EXT_CH=350;
const EXT_PROMPT=`أنت باحث توثيق دقيق. أمامك مجموعة فوائد، لكل فائدة رمز بين قوسين مثل [B01-001] ثم نصها (وقد يكون مقتطعاً من أوله).
المطلوب: ابحث لكل فائدة عن مصدرها الأصلي: القائل أو المؤلف، والكتاب أو المقال الذي وردت فيه، ورابط يثبت ذلك.
القواعد:
1. لا تخمّن ولا تخترع كتاباً أو رابطاً أو رقم صفحة. إن لم تجد مصدراً موثوقاً فاكتب «لم يُعثر» في عمود القائل واترك بقية الأعمدة فارغة.
2. الآية: اكتب اسم السورة ورقم الآية في عمود الكتاب. الحديث: اكتب كتاب الحديث ورقمه ودرجته إن وُجدت.
3. الشعر: اكتب الشاعر، والديوان أو القصيدة إن عُرفت.
4. انسخ الرمز كما هو حرفياً دون تغيير.
5. أخرج جدولاً واحداً فيه سطر لكل رمز، بهذه الأعمدة فقط وبهذا الترتيب:
| الرمز | القائل أو المؤلف | الكتاب أو المقال | الرابط | الثقة |
والثقة إحدى ثلاث: عالية، متوسطة، ضعيفة.
6. لا تكتب شيئاً قبل الجدول ولا بعده. إن طال الجواب فتوقّف عند آخر سطر كامل، وسأكتب لك «أكمل» فتكمل من الرمز التالي.`;
const extCands=()=>S.items.filter(i=>SRC_NEED(i)&&!(i.sources||[]).length&&i.src_state!=='notfound');
const extCode=(b,k)=>'B'+String(b+1).padStart(2,'0')+'-'+String(k+1).padStart(3,'0');
function extBuild(){const L=extCands(),B=[];for(let k=0;k<L.length;k+=EXT_N)B.push(L.slice(k,k+EXT_N).map(i=>i.id));PREFS.extB={at:Date.now(),b:B,done:[]};prefsSave();return PREFS.extB}
function extText(b){const ids=PREFS.extB.b[b];let t=EXT_PROMPT+`\n\n=== الفوائد: الدفعة ${b+1} من ${PREFS.extB.b.length} (${ids.length} فائدة) ===\n`;
 ids.forEach((id,k)=>{const i=S.items.find(x=>x.id===id);if(!i)return;const body=bodyNoTitle(i).replace(/\s+/g,' ').trim().slice(0,EXT_CH);
  const tt=String(i.title||'').replace(/\s+/g,' ').trim();t+=`\n[${extCode(b,k)}] ${tt&&!body.startsWith(tt.slice(0,20))?'العنوان: '+String(i.title).replace(/\s+/g,' ').slice(0,120)+' — ':''}${body}\n`});return t}
function sheetExt(msg){const E=PREFS.extB,n=extCands().length;
 openSheet(`<div class="hd"><h2>🌐 المصادر عبر Perplexity</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${msg?`<div style="margin-bottom:12px">${msg}</div>`:''}<p class="muted" style="margin:0 0 10px;line-height:1.9">١. انسخ دفعة أو نزّلها ملفاً.<br>٢. الصقها في Perplexity (فيها التعليمات جاهزة) أو أرفق الملف واكتب: نفّذ التعليمات في الملف.<br>٣. انسخ الجدول الذي يرجع والصقه في الأسفل، ثم «استيراد». تُضاف المصادر بعلامة «مقترح» حتى تعتمدها.</p>
 ${E&&E.b.length?`<div class="srt">${E.b.map((ids,b)=>`<div class="srow"><div class="stx"><b>الدفعة ${b+1} من ${E.b.length}</b><small>${ids.length} فائدة${(E.done||[]).includes(b)?' · ✓ استوردت نتائجها':''}</small></div><button class="btn s" data-act="ext_cp" data-b="${b}">نسخ</button><button class="btn s" data-act="ext_dl" data-b="${b}">ملف</button></div>`).join('')}</div>`:''}
 <button class="btn g w" style="width:100%;margin-top:10px" data-act="ext_new">${E?'إعادة تقسيم الدفعات':'تقسيم الفوائد إلى دفعات'} (${n} فائدة بلا مصدر)</button>
 <label class="l" style="margin-top:16px;display:block">جدول النتائج من Perplexity</label>
 <textarea id="ext_in" class="f" rows="6" dir="rtl" style="width:100%" placeholder="| الرمز | القائل أو المؤلف | الكتاب أو المقال | الرابط | الثقة |"></textarea>
 <div class="row" style="margin-top:8px;gap:8px"><button class="btn s" data-act="ext_imp">استيراد النتائج</button><label class="btn s">رفع ملف النتائج<input type="file" id="ext_file" accept=".txt,.csv,.tsv,.md,text/*" hidden></label></div>
 <div id="ext_res"></div>`)}
function extImport(txt){const E=PREFS.extB;if(!E)return null;
 const NF=/لم\s*ي[ُ]?عثر|غير معروف|لا يوجد|غير موجود|not found|unknown|^n\/?a$/i,CODE=/B\s*0*(\d{1,2})\s*[-–—_]\s*0*(\d{1,3})/i;
 const clean=s=>String(s||'').replace(/\*\*|`/g,'').replace(/^[-—–\s]+$/,'').replace(/\[(\d+)\]/g,'').trim();
 let add=0,nf=0,miss=0,hi=0;const seen=new Set(),bs=new Set();
 String(txt||'').split(/\r?\n/).forEach(line=>{const m=line.match(CODE);if(!m||/^\s*\|?\s*[-:|\s]+$/.test(line))return;
  const b=+m[1]-1,k=+m[2]-1,id=E.b[b]&&E.b[b][k];if(!id){miss++;return}
  const key=b+'-'+k;if(seen.has(key))return;seen.add(key);bs.add(b);const i=S.items.find(x=>x.id===id);if(!i){miss++;return}
  let c=(line.includes('|')?line.split('|'):line.split('\t')).map(x=>x.trim());const ci=c.findIndex(x=>CODE.test(x));c=c.slice(ci+1);
  const au=clean(c[0]),wk=clean(c[1]),url=((c[2]||'')+' '+(c[1]||'')).match(/https?:\/\/[^\s)\]|>]+/),cf=c[3]||'';
  const a2=NF.test(au)?'':au,w2=NF.test(wk)?'':wk,u=url?url[0]:'';
  if(!a2&&!w2&&!u){if(!(i.sources||[]).length){i.src_state='notfound';i.src_note='لم يجده البحث الخارجي'}nf++;return}
  const conf=/عال|high/i.test(cf)?'high':/متوسط|medium/i.test(cf)?'medium':'low';
  if((i.sources||[]).some(s=>s.via==='ext'&&s.work===w2&&s.author===a2&&s.url===u))return;
  if(conf==='high')hi++;
  i.sources=(i.sources||[]).concat([{id:uid(),at:Date.now(),kind:w2?'book':'web',title:w2.replace(/https?:\/\/\S+/,'').trim()||a2||hostOf(u),author:a2,work:w2.replace(/https?:\/\/\S+/,'').trim(),url:u,note:'بحث خارجي',conf,origin:'ai',via:'ext',status:'suggested'}]);
  i.src_state='searched';add++});
 let lost=0;bs.forEach(b=>{E.b[b].forEach((id,k)=>{if(!seen.has(b+'-'+k))lost++})});
 E.done=[...new Set([...(E.done||[]),...bs])];prefsSave();save();
 return {add,nf,miss,hi,lost,rows:seen.size,bs:[...bs].map(b=>b+1)}}
function extShow(r){if(!r){toast('قسّم الفوائد إلى دفعات أولاً');return}
 const hiN=S.items.reduce((n,i)=>n+(i.sources||[]).filter(s=>s.via==='ext'&&s.conf==='high'&&s.status==='suggested').length,0);
 sheetExt(`<div class="card" style="padding:12px 16px;line-height:1.9"><b>نتيجة الاستيراد${r.bs.length?' — الدفعة '+r.bs.join('، '):''}</b><br>
 أُضيف مصدر مقترح لـ <b>${r.add}</b> فائدة (عالية الثقة: ${r.hi})<br>لم يُعثر على مصدر: ${r.nf}${r.lost?`<br>لم ترد في الجدول: ${r.lost} — اكتب لـ Perplexity «أكمل» أو أعد إرسال الدفعة`:''}${r.miss?`<br>رموز لم تُطابق: ${r.miss}`:''}</div>
 ${hiN?`<button class="btn s w" style="width:100%;margin-top:8px" data-act="ext_okhi">اعتماد كل المصادر عالية الثقة (${hiN})</button>`:''}`)}
Object.assign(A,{
 ext_open:()=>sheetExt(),
 ext_new:()=>{if(PREFS.extB&&!confirm('إعادة التقسيم تلغي ترقيم الدفعات الحالية، فلا تُستورد بعدها نتائج الدفعات القديمة. متابعة؟'))return;const E=extBuild();toast('قُسّمت إلى '+E.b.length+' دفعة');sheetExt()},
 ext_cp:d=>copyText(extText(+d.b)),
 ext_dl:async d=>{const b=+d.b,name=`مصادر - الدفعة ${b+1}.txt`,blob=new Blob([extText(b)],{type:'text/plain'});
  try{const f=new File([blob],name,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}download(name,blob)},
 ext_imp:()=>{const t=$('#ext_in').value;if(!t.trim()){toast('الصق الجدول أولاً');return}extShow(extImport(t))},
 ext_okhi:()=>{let n=0;S.items.forEach(i=>(i.sources||[]).forEach(s=>{if(s.via==='ext'&&s.conf==='high'&&s.status==='suggested'){s.status='verified';s.vat=Date.now();n++}}));save();toast('اعتُمد '+n+' مصدراً ✓');sheetExt()}
});
document.addEventListener('change',async e=>{if(e.target.id==='ext_file'&&e.target.files[0]){const t=await e.target.files[0].text();extShow(extImport(t))}});

/* ---------- التقييم السريع (v2.21): حكم أولي في بطاقة الفكرة، والموسّع في المختبر ---------- */
const LABQ_BUSY=new Set(),LABQ_V={'واعدة':['🌟','ok'],'تحتاج تطويراً':['🌱','mid'],'ضعيفة':['⏳','low'],'مكررة':['📑','dup']};
async function labQuick(id){const i=S.items.find(x=>x.id===id);if(!i||isVault(i))return;if(!S.aiOn){toast('فعّل الذكاء من الإعدادات');return}
 if(LABQ_BUSY.has(id))return;LABQ_BUSY.add(id);labqRefresh(id);
 try{const log=labItems().filter(x=>x.id!==id);let nb=[];try{nb=kwRank(itxt(i).slice(0,500),nbPool().filter(x=>x.id!==id&&!(x.lab&&x.lab.no))).slice(0,8)}catch(e){}
  const j=parseJSON(await ai('labq',{title:i.title,text:bodyNoTitle(i),log:log.map(x=>({no:x.lab.no,ttl:x.lab.ttl||x.title||autoTitle(x.text)})),nb:nb.map(x=>({t:x.title||autoTitle(x.text),s:bodyNoTitle(x).replace(/\s+/g,' ').slice(0,160)}))}));if(!j||!j.v)throw new Error('رد غير مفهوم');
  const r=String(j.dup||'').trim();let dupIt=null;if(/^L\d+/i.test(r)){const no=+r.slice(1).match(/\d+/)[0];dupIt=log.find(x=>+x.lab.no===no)}else if(/^N\d+/i.test(r)){dupIt=nb[+r.slice(1).match(/\d+/)[0]-1]}
  i.labq={v:String(j.v).slice(0,30),sc:Math.max(1,Math.min(5,+j.sc||0))||0,why:String(j.why||'').slice(0,300),plus:String(j.plus||'').slice(0,200),miss:String(j.miss||'').slice(0,200),out:String(j.out||'').slice(0,60),q:String(j.q||'').slice(0,300),dup:dupIt?{id:dupIt.id,no:dupIt.lab&&dupIt.lab.no||0,t:(dupIt.lab&&dupIt.lab.ttl)||dupIt.title||autoTitle(dupIt.text)}:null,at:Date.now()};
  if(!i.title&&j.ttl)i.title=String(j.ttl).slice(0,140);save();LABQ_BUSY.delete(id);
  if(!labqRefresh(id))toast('⚡ اكتمل التقييم السريع: '+(i.title||autoTitle(i.text)).slice(0,40)+' — '+i.labq.v)}
 catch(e){LABQ_BUSY.delete(id);labqRefresh(id);toast('تعذّر التقييم السريع: '+(e.message||e))}}
function labqRefresh(id){const sh=$('#sheet'),el=sh&&sh.classList.contains('on')&&sh.querySelector('.labq[data-id="'+id+'"]');if(!el)return false;el.outerHTML=labqCard(S.items.find(x=>x.id===id));return true}
function labqCard(i){if(!i)return '';const id=i.id,q=i.labq,inLab=i.lab&&i.lab.no,busy=LABQ_BUSY.has(id);
 const deep=inLab?`<button class="btn g" data-act="${i.lab.ev?'lab_open':'lab_go'}" data-id="${id}">🧪 الفكرة #${i.lab.no} · ${(LAB_ST[i.lab.st]||LAB_ST.new)[1]}</button>`:`<button class="btn ai" data-act="lab_go" data-id="${id}">🧪 تقييم موسّع في المختبر</button>`;
 if(busy)return `<div class="labq busy" data-id="${id}"><div class="lqh"><span class="lqsp"></span><b>⚡ تقييم سريع جارٍ…</b></div><small>ثوانٍ قليلة، ويمكنك البقاء هنا.</small></div>`;
 if(!q)return `<div class="labq none" data-id="${id}"><div class="two"><button class="btn ai" data-act="labq_go" data-id="${id}">⚡ تقييم سريع</button>${inLab?deep:`<button class="btn g" data-act="lab_go" data-id="${id}">🧪 تقييم موسّع</button>`}</div><small class="lqn">السريع حكم أولي هنا خلال ثوانٍ، والموسّع تحليل كامل بمعاييرك وروابطه في المختبر.</small></div>`;
 const V=LABQ_V[q.v]||['💡','mid'];
 return `<div class="labq ${V[1]}" data-id="${id}"><div class="lqh"><span class="lqv">${V[0]} ${esc(q.v)}</span>${q.sc?`<span class="lqs">${'●'.repeat(q.sc)}${'○'.repeat(5-q.sc)} <b>${q.sc}/5</b></span>`:''}<button class="lqr" data-act="labq_go" data-id="${id}" title="أعد التقييم السريع">🔁</button></div>
 ${q.why?`<p class="lqw">${esc(q.why)}</p>`:''}${q.dup&&S.items.some(x=>x.id===q.dup.id)?`<button class="lqd" data-act="open" data-id="${q.dup.id}">📑 تشبه ${q.dup.no?'الفكرة #'+q.dup.no+': ':''}<b>${esc(String(q.dup.t||'').slice(0,70))}</b> ‹</button>`:''}
 <div class="lql">${q.plus?`<div><i>✦</i><span><b>أقوى ما فيها:</b> ${esc(q.plus)}</span></div>`:''}${q.miss?`<div><i>◌</i><span><b>ينقصها:</b> ${esc(q.miss)}</span></div>`:''}${q.out?`<div><i>📤</i><span><b>مخرج مقترح:</b> ${esc(q.out)}</span></div>`:''}${q.q?`<div><i>❓</i><span>${esc(q.q)}</span></div>`:''}</div>
 <div class="lqf">${deep}</div></div>`}
Object.assign(A,{labq_go:d=>labQuick(d.id)});
