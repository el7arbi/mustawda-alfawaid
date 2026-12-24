/* التواصل مع المشرف (v2.26): تسجيل زيارة بنقرة، وتسجيل صوتي يستخرج المطالب، وتذكيرات في الجرس، وربط المطالب بأجزاء الرسالة، وجدول أعمال الزيارة القادمة */
const PHD_MK=[['visit','🤝','زيارة حضورية'],['call','📞','اتصال'],['wa','💬','واتساب'],['mail','✉️','بريد'],['send','📤','إرسال جزء للمشرف'],['fb','📥','ملاحظات المشرف'],['fu','🔔','متابعة']];
const PHD_MKOLD={'لقاء حضوري':'visit','اتصال':'call','مراسلة':'wa','ملاحظات مكتوبة':'fb'};
let PV=null,PL_PART={};
function mkOf(m){return (m&&m.k)||PHD_MKOLD[m&&m.mode]||'visit'}
function mkRow(m){return PHD_MK.find(x=>x[0]===mkOf(m))||PHD_MK[0]}
function mkLbl(m){const r=mkRow(m);return r[1]+' '+r[2]}
/* كل أجزاء الرسالة مسطّحة: الباب والفصل والمبحث */
function phdNodes(d){const L=[];(d.parts||[]).forEach((a,i)=>{if(!a.id)a.id=uid();L.push({id:a.id,t:a.t,lv:0,n:a,top:a});(a.ch||[]).forEach((b,j)=>{if(!b.id)b.id=uid();L.push({id:b.id,t:b.t,lv:1,n:b,up:a,top:a});(b.sec||[]).forEach(c=>{if(!c.id)c.id=uid();L.push({id:c.id,t:c.t,lv:2,n:c,up:b,top:a})})})});return L}
const phShort=t=>String(t||'').split(':')[0].trim();
function phNodeLbl(x){if(!x)return '';if(x.lv===0)return phShort(x.t);if(x.lv===1)return phShort(x.t)+' — '+phShort(x.top.t);return phShort(x.t)+' — '+phShort(x.up.t)+'، '+phShort(x.top.t)}
function phNode(d,id){return id?phdNodes(d).find(x=>x.id===id):null}
function phSetSt(n,st,ok){const kids=(n.ch&&n.ch.length?n.ch:null)||(n.sec&&n.sec.length?n.sec:null);if(kids){kids.forEach(k=>phSetSt(k,st,ok));return}if(ok(n.st||'no'))n.st=st}
const phDays=s=>s?Math.floor((sod()-new Date(s+'T00:00').getTime())/DAY):null;
function phdLast(d){const today=ymd(Date.now());return (d.meets||[]).map(m=>m.d).filter(x=>x&&x<=today).sort().pop()||''}
/* أجزاء أُرسلت للمشرف ولم تصل ملاحظاته عليها بعد */
function phdWait(d){const M=(d.meets||[]).slice().sort((a,b)=>(a.d||'').localeCompare(b.d||''));const W={};M.forEach(m=>{const k=mkOf(m);if(!m.part)return;if(k==='send')W[m.part]={id:m.part,d:m.d,m};else if(k==='fb')delete W[m.part]});return Object.values(W).map(w=>Object.assign(w,{node:phNode(d,w.id)})).filter(w=>w.node)}
function phdOpen(d){return (d.meets||[]).flatMap(m=>(m.acts||[]).filter(a=>!a.done).map(a=>({a,m}))).sort((x,y)=>(x.a.due||'9').localeCompare(y.a.due||'9')||(x.m.d||'').localeCompare(y.m.d||''))}
function phdNext(d){const today=ymd(Date.now());return (d.meets||[]).map(m=>m.next).filter(x=>x&&x>=today).sort()[0]||''}
const phCD=d=>+d.cDays||30;
function phActRow(d,{a,m},chk){const nd=phNode(d,a.part),dd=a.due?-phDays(a.due):null;
 return `<label class="phact"><input type="checkbox" data-act="ph_actdone" data-m="${m.id}" data-a="${a.id}" ${a.done?'checked':''}><span class="${a.done?'done':''}">${esc(a.t)}${nd?` <small class="phtag">📑 ${esc(phNodeLbl(nd))}</small>`:''}${a.due?` <small class="${dd<0&&!a.done?'neg':dd<=3&&!a.done?'soonx':''}">· ${dd<0&&!a.done?'متأخر · ':''}${ymdAr(new Date(a.due+'T00:00'))}</small>`:''}</span></label>`}
/* بطاقة لوحة الرسالة */
function phdContact(p,d){const last=phdLast(d),ld=phDays(last),W=phdWait(d),O=phdOpen(d),nx=phdNext(d),late=ld===null||ld>phCD(d);
 return `<div class="card phc"><div class="phrow"><b>👨‍🏫 التواصل مع المشرف</b><span class="${late?'neg':''}">${last?`آخر تواصل: <b>${ld===0?'اليوم':ld===1?'أمس':'منذ '+ld+' يوماً'}</b>`:'لم يُسجَّل تواصل بعد'}</span></div>
 ${W.map(w=>{const n=phDays(w.d);return `<div class="phw">📤 بانتظار ملاحظات المشرف على <b>${esc(phNodeLbl(w.node))}</b> منذ ${n} يوماً${n>21?' <button class="phx" data-act="ph_q" data-k="fu" data-part="'+w.id+'">🔔 سجّل متابعة</button>':''}</div>`}).join('')}
 ${nx?`<div class="phw">📅 التواصل القادم: <b>${ymdAr(new Date(nx+'T00:00'))}</b></div>`:''}
 ${late&&last?`<div class="phw neg">⏳ مضى أكثر من ${phCD(d)} يوماً على آخر تواصل.</div>`:''}
 <div class="phq">${PHD_MK.filter(x=>['visit','call','wa'].includes(x[0])).map(([k,e,n])=>`<button class="btn g" data-act="ph_q" data-k="${k}">${e} ${k==='visit'?'زرته اليوم':k==='call'?'اتصلت اليوم':'راسلته اليوم'}</button>`).join('')}</div>
 <button class="btn ai w" style="width:100%;margin-top:8px" data-act="ph_log">📝 تسجيل زيارة أو تواصل بالتفصيل</button>
 ${O.length?`<div class="phopen"><b>📌 المطالب المفتوحة · ${O.length}</b>${O.slice(0,5).map(x=>phActRow(d,x)).join('')}${O.length>5?`<button class="btn g" data-act="ph_go" data-v="psup">عرض الكل</button>`:''}</div>`:''}
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="ph_agenda">📋 جدول أعمال الزيارة القادمة</button></div>`}
function phdContactMini(d){const W=phdWait(d),last=phdLast(d),ld=phDays(last);return `<div class="phq" style="margin-top:6px">${PHD_MK.map(([k,e,n])=>`<button class="btn g" data-act="ph_q" data-k="${k}">${e} ${n}</button>`).join('')}</div>${last?`<p class="spnote">آخر تواصل ${ld===0?'اليوم':ld===1?'أمس':'منذ '+ld+' يوماً'}${W.length?' · بانتظار ملاحظاته على '+W.map(w=>esc(phNodeLbl(w.node))).join('، '):''}</p>`:''}<button class="btn g w" style="width:100%;margin:6px 0" data-act="ph_agenda">📋 جدول أعمال الزيارة القادمة</button>`}
/* سجل التواصل في تبويب المشرف */
function phdLogList(p,d){const M=d.meets.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||''));
 return M.map(m=>{const o=(m.acts||[]).filter(a=>!a.done).length,nd=phNode(d,m.part);return `<details class="phm"><summary><span>${mkLbl(m)} · ${m.d?ymdAr(new Date(m.d+'T00:00')):''}${nd?` <small>· ${esc(phNodeLbl(nd))}</small>`:''}</span>${o?`<i>${o} مطلوب</i>`:'<i class="ok">✓</i>'}</summary>${m.notes?`<p>${esc(m.notes).replace(/\n/g,'<br>')}</p>`:''}
  ${(m.acts||[]).map(a=>phActRow(d,{a,m})).join('')}${m.next?`<p class="spnote">📅 التواصل القادم: ${ymdAr(new Date(m.next+'T00:00'))}</p>`:''}
  ${m.tx?`<details class="phtx"><summary>🎙 التفريغ الكامل</summary><p>${esc(m.tx).replace(/\n/g,'<br>')}</p></details>`:''}
  <div class="row" style="gap:8px;margin-top:6px">${m.audio?`<button class="btn g" data-act="ph_play" data-id="${m.id}">▶ التسجيل</button>`:''}<button class="btn g" data-act="ph_log" data-id="${m.id}">تعديل</button><button class="btn g" data-act="ph_mdel" data-id="${m.id}">حذف</button></div></details>`}).join('')||'<div class="empty">سجّل تواصلك مع المشرف، وتتحول مطالبه إلى مهام تتابعها.</div>'}
/* نافذة التسجيل */
function sheetPhdLog(p,id,o={}){const d=phdOf(p),N=phdNodes(d);const m=d.meets.find(x=>x.id===id)||{id:'',d:ymd(Date.now()),k:o.k||'visit',part:o.part||'',notes:'',acts:[]};PL_PART={};(m.acts||[]).forEach(a=>{if(a.part)PL_PART[a.t]=a.part});
 const prev=phdOpen(d).filter(x=>x.m.id!==m.id);
 openSheet(`<div class="hd"><h2>📝 ${id?'سجل التواصل':'تسجيل تواصل مع المشرف'}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <div class="phmk">${PHD_MK.map(([k,e,n])=>`<label><input type="radio" name="pl_k" value="${k}" ${k===mkOf(m)?'checked':''}><span>${e} ${n}</span></label>`).join('')}</div>
 <div class="two"><div><label class="l">التاريخ</label><input id="pl_d" class="f" type="date" value="${esc(m.d||'')}"></div><div><label class="l">الجزء المعني</label><select id="pl_p" class="f"><option value="">عام</option>${N.map(x=>`<option value="${x.id}" ${x.id===m.part?'selected':''}>${'· '.repeat(x.lv)}${esc(phNodeLbl(x))}</option>`).join('')}</select></div></div>
 <label class="phchk"><input type="checkbox" id="pl_up" checked><span>حدّث حالة الجزء تلقائياً: الإرسال يجعله «عند المشرف»، والملاحظات تجعله «قيد التنقيح»</span></label>
 <label class="l">ما دار</label><textarea id="pl_n" class="f" rows="5" placeholder="اكتب، أو الصق رسائل واتساب، أو سجّل صوتك">${esc(m.notes||'')}</textarea>
 <div class="row" style="gap:8px;margin-top:6px"><button class="btn ai" style="flex:1" id="pv_b" data-act="pv_rec">🎙 سجّل صوتياً</button><button class="btn g" style="flex:1" data-act="pv_ex">✨ استخرج المطالب</button></div>
 <p class="spnote" id="pv_s">التسجيل يُفرَّغ تلقائياً، ثم تُستخرج المطالب وتُربط بأجزاء الرسالة.</p>
 <label class="l">مطالب المشرف وما التزمت به (كل مطلب في سطر، ويمكن إضافة تاريخ بعد | مثل: إضافة تمهيد | 2027-01-15)</label><textarea id="pl_a" class="f" rows="5">${(m.acts||[]).map(a=>a.t+(a.due?' | '+a.due:'')).join('\n')}</textarea>
 <label class="l">التواصل أو الزيارة القادمة (اختياري)</label><input id="pl_nx" class="f" type="date" value="${esc(m.next||'')}">
 ${prev.length?`<div class="phprev"><b>ما أنجزته من المطالب السابقة</b>${prev.map(({a,m:mm})=>`<label class="phact"><input type="checkbox" data-plx="${mm.id}:${a.id}"><span>${esc(a.t)}${a.part&&phNode(d,a.part)?` <small class="phtag">📑 ${esc(phNodeLbl(phNode(d,a.part)))}</small>`:''}</span></label>`).join('')}</div>`:''}
 <input type="hidden" id="pl_au" value="${esc(m.audio||'')}"><textarea id="pl_tx" hidden>${esc(m.tx||'')}</textarea>
 <button class="btn w" style="margin-top:14px" data-act="pl_ok" data-id="${p.id}" data-m="${m.id}">حفظ</button></div>`)}
function pvSay(t){const e=$('#pv_s');if(e)e.textContent=t}
function pvPaint(){const b=$('#pv_b');if(!b)return;if(PV){const s=Math.round((Date.now()-PV.t0)/1000);b.textContent=`⏹ إيقاف ${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;b.classList.add('pvrec')}else{b.textContent='🎙 سجّل صوتياً';b.classList.remove('pvrec')}}
async function pvStart(){if(!navigator.mediaDevices||!window.MediaRecorder){toast('التسجيل غير مدعوم في هذا المتصفح');return}
 let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:true,autoGainControl:true}})}catch(e){toast('لم يُسمح باستعمال الميكروفون');return}
 const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x))||'';const ch=[];
 const rec=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:48000}:{});rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
 rec.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearInterval(PV&&PV.tm);try{PV&&PV.lock&&PV.lock.release()}catch(e){}PV=null;pvPaint();pvSend(new Blob(ch,{type:rec.mimeType||mt||'audio/mp4'}))};
 PV={rec,t0:Date.now(),tm:setInterval(pvPaint,1000)};try{PV.lock=await navigator.wakeLock.request('screen')}catch(e){}rec.start(5000);pvPaint();pvSay('يُسجَّل الآن… تكلّم بوضوح، واضغط إيقاف حين تنتهي.')}
async function pvSend(blob){if(blob.size<1500){pvSay('التسجيل قصير جداً، أعد المحاولة.');return}
 try{pvSay('يُرفع التسجيل…');const ext=/webm/.test(blob.type)?'webm':/ogg/.test(blob.type)?'ogg':'m4a',path=`${user.id}/meet/${uid()}.${ext}`;
  const {error:ue}=await sb.storage.from('media').upload(path,blob,{contentType:blob.type||'audio/mp4',upsert:false});if(ue)throw new Error(ue.message);const au=$('#pl_au');if(au)au.value=path;
  pvSay('يُفرَّغ الصوت… قد يستغرق دقيقة');const {data:su,error:se}=await sb.storage.from('media').createSignedUrls([path],3600);if(se)throw new Error(se.message);
  const {data}=await sb.auth.getSession();const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:su.map(x=>x.signedUrl),name:'meet.'+ext,mime:blob.type})});
  const j=await r.json().catch(()=>({error:'رد غير مفهوم ('+r.status+')'}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح ElevenLabs غير مضبوط في Vercel':j.error||'تعذّر التفريغ');
  const txt=(j.segs&&j.segs.length?j.segs.map(x=>x.x):[j.text||'']).join(' ').trim();if(!txt){pvSay('لم يُلتقط كلام واضح في التسجيل.');return}
  const tx=$('#pl_tx');if(tx)tx.value=((tx.value||'').trim()?tx.value.trim()+'\n\n':'')+txt;
  await pvExtract(txt,true)}catch(e){pvSay('تعذّر: '+(e.message||e));toast('تعذّر تفريغ التسجيل: '+(e.message||e))}}
async function pvExtract(text,voice){const p=uniSelP(),d=phdOf(p),N=phdNodes(d);text=String(text||'').trim();if(text.length<3){toast('اكتب ما دار أو الصق الرسائل أولاً');return}
 pvSay('✨ تُستخرج المطالب…');let j;try{j=parseJSON(await ai('meetx',{text,parts:N.map(x=>({id:x.id,t:phNodeLbl(x)})),today:ymd(Date.now()),title:d.title,sup:d.sup}))||{}}catch(e){pvSay('تعذّر الاستخراج: '+(e.message||e));return}
 const ids=new Set(N.map(x=>x.id)),n=$('#pl_n'),a=$('#pl_a'),nx=$('#pl_nx'),pp=$('#pl_p');
 if(j.notes&&n){if(voice||!n.value.trim())n.value=(n.value.trim()?n.value.trim()+'\n':'')+j.notes.trim()}
 const have=new Set((a.value||'').split('\n').map(s=>s.split('|')[0].trim()).filter(Boolean));const add=(j.acts||[]).filter(x=>x.t&&!have.has(x.t.trim()));
 add.forEach(x=>{if(ids.has(x.part))PL_PART[x.t.trim()]=x.part});if(add.length)a.value=(a.value.trim()?a.value.trim()+'\n':'')+add.map(x=>x.t.trim()+(x.due?' | '+x.due:'')).join('\n');
 if(j.next&&nx&&!nx.value)nx.value=j.next;if(j.part&&ids.has(j.part)&&pp&&!pp.value)pp.value=j.part;
 if(j.k&&PHD_MK.some(x=>x[0]===j.k)&&!$('#pl_d').dataset.kk){const r=document.querySelector(`input[name=pl_k][value="${j.k}"]`);if(r)r.checked=true}
 pvSay(add.length?`✓ استُخرج ${add.length} ${add.length===1?'مطلب':add.length===2?'مطلبان':'مطالب'}. راجعها ثم احفظ.`:'✓ لم أجد مطالب جديدة في النص.')}
/* جدول أعمال الزيارة القادمة */
function phdAgendaTxt(p,d){const O=phdOpen(d),W=phdWait(d),N=phdNodes(d),g={};O.forEach(x=>{const k=x.a.part||'';(g[k]=g[k]||[]).push(x)});
 const L=[`جدول أعمال الزيارة القادمة — ${d.sup||'المشرف'}`,d.title?'الرسالة: '+d.title:'',''];
 W.forEach(w=>L.push(`• أرسلت ${phNodeLbl(w.node)} في ${ymdAr(new Date(w.d+'T00:00'))}، وأنتظر ملاحظاتكم.`));if(W.length)L.push('');
 Object.keys(g).sort((a,b)=>N.findIndex(x=>x.id===a)-N.findIndex(x=>x.id===b)).forEach(k=>{const nd=phNode(d,k);L.push(nd?phNodeLbl(nd)+':':'عام:');g[k].forEach(x=>L.push('  - '+x.a.t+(x.a.due?' (موعده '+ymdAr(new Date(x.a.due+'T00:00'))+')':'')))});
 (d.ask||[]).filter(q=>!q.done).forEach((q,i)=>{if(!i)L.push('','أسئلتي:');L.push('  - '+q.t)});return L.filter((x,i,a)=>!(x===''&&a[i-1]==='')).join('\n').trim()}
function sheetPhdAgenda(p){const d=phdOf(p);d.ask=d.ask||[];const O=phdOpen(d),W=phdWait(d),N=phdNodes(d),g={};O.forEach(x=>{const k=x.a.part||'';(g[k]=g[k]||[]).push(x)});
 openSheet(`<div class="hd"><h2>📋 جدول أعمال الزيارة القادمة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${W.length?`<div class="card"><b>📤 بانتظار ملاحظاته</b>${W.map(w=>`<div class="phw">${esc(phNodeLbl(w.node))} · منذ ${phDays(w.d)} يوماً</div>`).join('')}</div>`:''}
 <div class="card"><b>📌 المطالب المفتوحة بحسب الجزء</b>${Object.keys(g).length?Object.keys(g).sort((a,b)=>N.findIndex(x=>x.id===a)-N.findIndex(x=>x.id===b)).map(k=>{const nd=phNode(d,k);return `<div class="phag"><small>${nd?'📑 '+esc(phNodeLbl(nd)):'عام'}</small>${g[k].map(x=>phActRow(d,x)).join('')}</div>`}).join(''):'<p class="spnote">لا مطالب مفتوحة.</p>'}</div>
 <div class="card"><b>❓ أسئلتي للمشرف</b>${d.ask.map((q,i)=>`<label class="phact"><input type="checkbox" data-act="ph_askdone" data-i="${i}" ${q.done?'checked':''}><span class="${q.done?'done':''}">${esc(q.t)}</span><button class="phx" data-act="ph_askdel" data-i="${i}">✕</button></label>`).join('')||'<p class="spnote">دوّن ما تريد سؤاله قبل الزيارة.</p>'}
 <div class="row" style="gap:8px;margin-top:6px"><input id="pa_q" class="f" placeholder="سؤال أو نقطة للنقاش" style="flex:1"><button class="btn g" data-act="ph_askadd">＋</button></div></div>
 <div class="row" style="gap:8px"><button class="btn" style="flex:1" data-act="ph_agcp">📋 انسخ الجدول</button><button class="btn g" style="flex:1" data-act="ph_agsh">↗ مشاركة</button></div>`)}
/* تذكيرات الجرس: تُحسب حيّةً من بيانات الدكتوراه */
function ntDue(){try{if(!PREFS||!PREFS.study)return [];const out=[],wk=n=>Math.floor(n/7);(PREFS.study.progs||[]).filter(p=>p.thesis&&p.phd).forEach(p=>{const d=phdOf(p);
  phdOpen(d).forEach(({a,m})=>{if(!a.due)return;const n=-phDays(a.due);if(n<0)out.push({k:'late:'+a.id,e:'⏰',t:'مطلب متأخر للمشرف: '+a.t,s:'كان موعده '+ymdAr(new Date(a.due+'T00:00')),p:p.id,ty:'err'});else if(n<=3)out.push({k:'soon:'+a.id,e:'📌',t:'مطلب للمشرف يحين '+(n===0?'اليوم':n===1?'غداً':'بعد '+n+' أيام')+': '+a.t,s:ymdAr(new Date(a.due+'T00:00')),p:p.id,ty:'warn'})});
  phdWait(d).forEach(w=>{const n=phDays(w.d);if(n>=21)out.push({k:'wait:'+w.id+':'+w.d+':'+wk(n),e:'📤',t:'لم تصل ملاحظات المشرف على '+phNodeLbl(w.node),s:'أُرسل منذ '+n+' يوماً · سجّل متابعة',p:p.id,ty:'warn'})});
  const last=phdLast(d),ld=phDays(last);if(last&&ld>phCD(d))out.push({k:'gap:'+last+':'+wk(ld),e:'👨‍🏫',t:'مضى '+ld+' يوماً على آخر تواصل مع المشرف',s:'آخر تواصل '+ymdAr(new Date(last+'T00:00')),p:p.id,ty:'warn'});
  const nx=phdNext(d);if(nx){const n=-phDays(nx);if(n<=1)out.push({k:'next:'+nx+':'+n,e:'📅',t:'التواصل المتفق عليه مع المشرف '+(n===0?'اليوم':'غداً'),s:ymdAr(new Date(nx+'T00:00')),p:p.id,ty:'info'})}});return out}catch(e){return []}}
function ntDueHtml(L,seen){L=L||ntDue();seen=seen||new Set();if(!L.length)return '';return `<div class="card ntdue">${L.map(x=>`<button class="ntdr ${x.ty} ${seen.has(x.k)?'rd':'new'}" data-act="nt_go" data-p="${x.p}" data-id="${esc(x.k)}"><span>${x.e}</span><span><b>${seen.has(x.k)?'':'<i class="ntnew">جديد</i> '}${esc(x.t)}</b><small>${esc(x.s)}</small></span></button>`).join('')}</div>`}
Object.assign(A,{
 ph_log:d=>sheetPhdLog(uniSelP(),d.id,{k:d.k,part:d.part}),
 ph_meet:d=>sheetPhdLog(uniSelP(),d.id),
 ph_q:d=>{const p=uniSelP(),x=phdOf(p),k=d.k||'visit',r=PHD_MK.find(z=>z[0]===k)||PHD_MK[0];const m={id:uid(),d:ymd(Date.now()),k,mode:r[2],part:d.part||'',notes:'',acts:[]};x.meets.push(m);prefsSave();render();toast(`✓ سُجّل ${r[2]} اليوم`);sheetPhdLog(p,m.id)},
 pv_rec:()=>{if(PV){try{PV.rec.stop()}catch(e){}return}pvStart()},
 pv_ex:()=>pvExtract(($('#pl_n')||{}).value||''),
 pl_ok:d=>{if(PV){toast('أوقف التسجيل أولاً');return}const p=uniProgs().find(x=>x.id===d.id);if(!p)return;const x=phdOf(p);let m=x.meets.find(y=>y.id===d.m);if(!m){m={id:uid()};x.meets.push(m)}
  const old=m.acts||[],k=(document.querySelector('input[name=pl_k]:checked')||{}).value||'visit',today=ymd(Date.now());
  m.d=$('#pl_d').value||today;m.k=k;m.mode=(PHD_MK.find(z=>z[0]===k)||PHD_MK[0])[2];m.part=$('#pl_p').value;m.notes=$('#pl_n').value.trim();m.next=$('#pl_nx').value;m.audio=$('#pl_au').value||m.audio||'';m.tx=$('#pl_tx').value.trim();
  m.acts=$('#pl_a').value.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const [t,due]=s.split('|').map(z=>z.trim());const o=old.find(a=>a.t===t);return {id:o?o.id:uid(),t,due:/^\d{4}-\d{2}-\d{2}$/.test(due||'')?due:'',done:o?o.done:false,part:PL_PART[t]||(o&&o.part)||m.part||''}});
  document.querySelectorAll('[data-plx]').forEach(c=>{if(!c.checked)return;const [mi,ai]=c.dataset.plx.split(':');const mm=x.meets.find(z=>z.id===mi),aa=mm&&(mm.acts||[]).find(z=>z.id===ai);if(aa){aa.done=true;aa.doneAt=m.d}});
  let st='';if($('#pl_up').checked&&m.part){const nd=phNode(x,m.part);if(nd){if(k==='send'){phSetSt(nd.n,'sp',s=>s!=='ok');st=' · صار الجزء «عند المشرف»'}else if(k==='fb'){phSetSt(nd.n,'rv',s=>s==='sp');st=' · صار الجزء «قيد التنقيح»'}}}
  prefsSave();closeSheet();render();toast('حُفظ التواصل ✓'+st)},
 ph_play:async d=>{const m=phdOf(uniSelP()).meets.find(x=>x.id===d.id);if(!m||!m.audio)return;const {data,error}=await sb.storage.from('media').createSignedUrl(m.audio,3600);if(error){toast('تعذّر فتح التسجيل');return}window.open(data.signedUrl,'_blank')},
 ph_agenda:()=>sheetPhdAgenda(uniSelP()),
 ph_askadd:()=>{const v=($('#pa_q')||{}).value||'';if(!v.trim())return;const x=phdOf(uniSelP());x.ask=x.ask||[];x.ask.push({t:v.trim(),done:false});prefsSave();sheetPhdAgenda(uniSelP())},
 ph_askdone:(d,el)=>{const x=phdOf(uniSelP());const q=(x.ask||[])[+d.i];if(q){q.done=el.checked;prefsSave()}},
 ph_askdel:d=>{const x=phdOf(uniSelP());(x.ask||[]).splice(+d.i,1);prefsSave();sheetPhdAgenda(uniSelP())},
 ph_agcp:async()=>{const p=uniSelP();try{await navigator.clipboard.writeText(phdAgendaTxt(p,phdOf(p)));toast('✓ نُسخ الجدول')}catch(e){toast('تعذّر النسخ')}},
 ph_agsh:async()=>{const p=uniSelP(),t=phdAgendaTxt(p,phdOf(p));if(navigator.share){try{await navigator.share({text:t})}catch(e){}}else{try{await navigator.clipboard.writeText(t);toast('✓ نُسخ الجدول')}catch(e){}}},
 nt_go:d=>{closeSheet();S.tab='uni';S.uniP=d.p;S.phSec='pdash';render();window.scrollTo(0,0)}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='pa_q'){e.preventDefault();A.ph_askadd()}});
/* الأبحاث المحكّمة: شرط النشر قبل تقرير الصلاحية */
const PUB_ST={sub:['📨','مقدَّم'],rev:['🔍','قيد التحكيم'],acc:['✅','مقبول للنشر'],pub:['📰','منشور']};
function phdPubs(p,d){const L=d.pubs||[],ok=L.filter(x=>x.st==='acc'||x.st==='pub').length,req=d.pubReq||2;
 return `<div class="card phpubs"><div class="phrow"><b>📰 الأبحاث المحكّمة</b><span class="${ok>=req?'pos':''}">${ok>=req?'✓ شرط النشر مستوفى':ok+' من '+req}</span></div>
 ${L.map((x,i)=>{const s=PUB_ST[x.st]||PUB_ST.sub,nd=phNode(d,x.part);return `<div class="phpub"><span class="ppst">${s[0]}</span><span><b>${esc(x.t)}</b><small>${esc(s[1])}${x.j?' · '+esc(x.j):''}${x.iss?' · '+esc(x.iss):''}</small>${nd?`<small class="phtag">📑 ${esc(phNodeLbl(nd))}</small>`:''}</span><span class="ppb">${x.url?`<a class="phf" href="${esc(x.url)}" target="_blank" rel="noopener">📎</a>`:''}<button class="phx" data-act="pub_ed" data-i="${i}">✎</button></span></div>`}).join('')||'<p class="spnote">سجّل أبحاثك المحكّمة، ففي لائحة الدراسات العليا بكلية الحقوق شرط نشر بحثين أو قبولهما للنشر قبل تقرير الصلاحية.</p>'}
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="pub_ed">＋ بحث</button></div>`}
function sheetPhdPub(i){const p=uniSelP(),d=phdOf(p),x=(d.pubs||[])[i]||{st:'sub'},N=phdNodes(d);
 openSheet(`<div class="hd"><h2>📰 ${i!=null&&d.pubs[i]?'تعديل البحث':'بحث جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">العنوان</label><textarea id="pb_t" class="f" rows="2">${esc(x.t||'')}</textarea>
 <label class="l">المجلة والجهة</label><input id="pb_j" class="f" value="${esc(x.j||'')}">
 <div class="two"><div><label class="l">العدد والإصدار</label><input id="pb_i" class="f" value="${esc(x.iss||'')}"></div><div><label class="l">الحالة</label><select id="pb_s" class="f">${Object.entries(PUB_ST).map(([k,[e,n]])=>`<option value="${k}" ${k===x.st?'selected':''}>${e} ${n}</option>`).join('')}</select></div></div>
 <div class="two"><div><label class="l">التاريخ</label><input id="pb_d" class="f" type="date" value="${esc(x.d||'')}"></div><div><label class="l">الجزء المرتبط</label><select id="pb_p" class="f"><option value="">—</option>${N.map(n=>`<option value="${n.id}" ${n.id===x.part?'selected':''}>${'· '.repeat(n.lv)}${esc(phNodeLbl(n))}</option>`).join('')}</select></div></div>
 <label class="l">رابط الإفادة أو البحث</label><input id="pb_u" class="f" dir="ltr" value="${esc(x.url||'')}">
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:2" data-act="pub_ok" data-i="${i==null?'':i}">حفظ</button>${d.pubs[i]?`<button class="btn g" style="flex:1" data-act="pub_del" data-i="${i}">حذف</button>`:''}</div></div>`)}
Object.assign(A,{
 pub_ed:d=>sheetPhdPub(d.i===undefined||d.i===''?null:+d.i),
 pub_ok:d=>{const x=phdOf(uniSelP());const v=k=>$(k).value.trim();if(!v('#pb_t')){toast('اكتب عنوان البحث');return}const o={t:v('#pb_t'),j:v('#pb_j'),iss:v('#pb_i'),st:v('#pb_s'),d:v('#pb_d'),part:v('#pb_p'),url:v('#pb_u')};if(d.i!==''&&x.pubs[+d.i])Object.assign(x.pubs[+d.i],o);else x.pubs.push(Object.assign({id:uid()},o));prefsSave();closeSheet();render();toast('حُفظ البحث ✓')},
 pub_del:d=>{if(!confirm('حذف هذا البحث؟'))return;const x=phdOf(uniSelP());x.pubs.splice(+d.i,1);prefsSave();closeSheet();render()}
});
/* إصلاح iOS: بعد إغلاق لوحة المفاتيح أو نافذة إدخال قد يبقى الشريط السفلي مزاحاً مع الصفحة، فنعيد ضبط الإطار */
const vpFix=()=>{try{window.scrollTo(window.scrollX,window.scrollY);const t=document.querySelector('.tabs');if(t){t.style.transform='translate3d(0,0,1px)';requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transform=''}))}}catch(e){}};
if(window.visualViewport){let VH=visualViewport.height;visualViewport.addEventListener('resize',()=>{const h=visualViewport.height;if(h>VH+60)setTimeout(vpFix,80);VH=h})}
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches||!a.matches('input,textarea,select,[contenteditable=true]'))vpFix()},250));
window.addEventListener('pageshow',()=>setTimeout(vpFix,50));
