/* «قراءاتي»: الجلسة والمؤقّت، والإضافة والتعديل، والإنهاء، والكوتش، والنبذة، والربط بالمنظومة */
try{S.rdT=JSON.parse(localStorage.getItem('rdT')||'null')}catch(e){S.rdT=null}
function rdTSave(){try{localStorage.setItem('rdT',JSON.stringify(S.rdT||null))}catch(e){}}
const RD_MODES=[['p25','25/5',25,5],['p50','50/10',50,10],['flex','مرن',0,0]];
function rdEl(){const T=S.rdT;if(!T)return 0;return (T.acc||0)+(T.run?Date.now()-T.t0:0)}
function rdWork(ms,mode){const M=RD_MODES.find(x=>x[0]===mode)||RD_MODES[2],min=ms/60000;if(!M[2])return min;const c=M[2]+M[3],f=Math.floor(min/c),pos=min-f*c;return f*M[2]+Math.min(pos,M[2])}
function rdPhase(){const T=S.rdT;if(!T)return null;const M=RD_MODES.find(x=>x[0]===T.mode)||RD_MODES[2];if(!M[2])return {br:false,left:0,p:0};const min=rdEl()/60000,c=M[2]+M[3],pos=min%c;
 return pos<M[2]?{br:false,left:M[2]-pos,p:pos*100/M[2]}:{br:true,left:c-pos,p:(pos-M[2])*100/M[3]}}
const rdMMSS=m=>{const s=Math.max(0,Math.round(m*60));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function rdClk(){return rdMMSS(rdEl()/60000)}
const rdRunFor=id=>!!(S.rdT&&S.rdT.bid===id);
setInterval(()=>{const T=S.rdT;if(!T||!T.run)return;document.querySelectorAll('[data-rdclk]').forEach(e=>e.textContent=rdClk());const ph=rdPhase();
 const pe=$('#rd_ph');if(pe&&T.run)pe.textContent=T.mode==='flex'?'قراءة مرنة':ph.br?'☕ استراحة · '+rdMMSS(ph.left):'📖 قراءة · تبقّى '+rdMMSS(ph.left);
 const rg=$('#rd_ring');if(rg){rg.style.setProperty('--p',(T.mode==='flex'?(rdEl()/60000%60)*100/60:ph.p)+'%');rg.classList.toggle('br',!!ph.br)}
 if(T.mode!=='flex'&&T.lastBr!==ph.br){T.lastBr=ph.br;rdTSave();toast(ph.br?'☕ وقت الاستراحة، أرح عينيك':'📖 عُد إلى القراءة');try{navigator.vibrate&&navigator.vibrate([220,120,220])}catch(e){}}},1000);
function rdEnsureSub(b){PREFS.subs=PREFS.subs||{};const k=LP_LIB+'|'+LP_BKS,L=PREFS.subs[k]=PREFS.subs[k]||[];let ch=false;if(b.spec&&!L.includes(b.spec)){L.push(b.spec);ch=true}const t=b.top||rdTop(b);if(!L.includes(t)){L.push(t);ch=true}return ch}
function rdCap(b,text){if(rdEnsureSub(b))prefsSave();sheetCapture(null,{field:LP_LIB,notebook:LP_BKS,topic:b.top||rdTop(b),text:text||'',type:'كتاب',ref:{author:b.aut||'',title:b.t||'',page:''}})}
function rdMarkHab(){const h=rdHab();if(!h)return;const L=grLog(grD());if(L.h[h.id]!==1){L.h[h.id]=1;grSave()}}
function rdGoalStep(b){const G=grSt(),R=rdSt();[...new Set([b.goal,R.cfg.ygoal].filter(Boolean))].forEach(gid=>{const g=G.goals.find(x=>x.id===gid);if(!g)return;g.steps=g.steps||[];const t='📘 أنهيت: '+b.t;if(!g.steps.some(x=>x.t===t))g.steps.push({t,done:true})});grSave()}
function rdCoachBook(b){return {t:b.t,aut:b.aut,spec:b.spec,sub:b.sub,pur:rdPur(b.pur)[2],meth:(rdMth(b.meth)||[,,''])[2],deg:b.deg,pg:b.pg,cur:b.cur,nr:b.nr||1}}
function rdCoachSes(b){return rdSesOf(b.id).slice(0,6).map(s=>({d:rdDay(s.d),m:s.m,pp:Math.max(0,(s.p2||0)-(s.p1||0)),q:s.pq||'',rc:s.rc||''}))}
const rdCoachFw=b=>rdItems(b).slice(-14).map(i=>itxt(i));
/* الجلسة */
function sheetRdSes(id){const b=rdB(id);if(!b)return;const T=S.rdT,m=rdMth(b.meth);
 if(T&&T.bid&&T.bid!==id&&rdB(T.bid)){openSheet(`<div class="hd"><h2>⏱ جلسة جارية</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><p>معك جلسة جارية في «${esc(rdB(T.bid).t)}» منذ ${rdClk()}.</p><button class="btn w" style="width:100%" data-act="rd_ses" data-id="${T.bid}">افتح تلك الجلسة</button></div>`);return}
 const SQ=[['مسح','تصفّح العناوين والمقدمة والخلاصات'],['سؤال','حوّل العنوان إلى سؤال'],['قراءة','اقرأ لتجيب عنه'],['تسميع','قل الجواب بكلماتك دون النظر'],['مراجعة','راجع ما فاتك في آخر الجلسة']];
 const sq=b.meth==='dars'?`<div class="rdsq"><b>🔁 SQ3R</b>${SQ.map(([n,d],k)=>`<button class="${T&&(T.sq||[])[k]?'on':''}" data-act="rd_sq" data-n="${k}" ${T?'':'disabled'}><i>${k+1}</i><span><b>${n}</b><small>${d}</small></span></button>`).join('')}</div>`:'';
 if(!T||T.bid!==id){const md=localStorage.getItem('rdMode')||'p25';
  openSheet(`<div class="hd"><h2>▶ جلسة قراءة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
  <div class="card rdsh"><div class="rdshb">${rdCov(b,'sm')}<span><b>${esc(b.t)}</b><small>${b.pg?'ص '+(+b.cur||0)+' من '+b.pg:esc(b.aut||'')}</small></span></div>
  <label class="l">وضع المؤقّت</label><div class="rdseg">${RD_MODES.map(([k,n])=>`<label><input type="radio" name="rd_mode" value="${k}" ${md===k?'checked':''}><span>${n}</span></label>`).join('')}</div>
  <label class="l">❓ سؤالي قبل القراءة</label><textarea id="rd_pq" class="f" rows="2" placeholder="ما الذي تريد أن تعرفه من هذه الجلسة؟"></textarea>
  ${S.aiOn?`<button class="btn ai w" style="width:100%;margin-top:6px" data-act="rd_pre" data-id="${id}">🧭 اقترح الكوتش تقنية وسؤالاً</button><div id="rd_pro"></div>`:''}
  ${m?`<div class="rdmt sm"><span>${m[1]}</span><p>${esc(m[4])}</p></div>`:''}
  <button class="btn w" style="width:100%;margin-top:12px" data-act="rd_go" data-id="${id}">▶ ابدأ</button></div>`);return}
 const ph0=rdPhase();
 openSheet(`<div class="hd"><h2>⏱ ${esc(String(b.t).slice(0,30))}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card rdtimer"><div id="rd_ring" class="rdtring ${ph0&&ph0.br?'br':''}" style="--p:${T.mode==='flex'?(rdEl()/60000%60)*100/60:(ph0?ph0.p:0)}%"><div><b data-rdclk>${rdClk()}</b><small id="rd_ph">${!T.run?'⏸ متوقف مؤقتاً':T.mode==='flex'?'قراءة مرنة':ph0.br?'☕ استراحة · '+rdMMSS(ph0.left):'📖 قراءة · تبقّى '+rdMMSS(ph0.left)}</small></div></div>
 <div class="rdtb"><button class="btn ${T.run?'g':''}" data-act="rd_pause">${T.run?'⏸ إيقاف مؤقت':'▶ تابع'}</button><button class="btn" data-act="rd_end">⏹ إنهاء الجلسة</button></div>
 <button class="btn g w" style="width:100%" data-act="rd_fw" data-id="${id}">＋ قيّد فائدة الآن</button>
 ${T.pq?`<div class="rdpq">❓ ${esc(T.pq)}</div>`:''}${T.tech?`<div class="rdpq">🧭 ${esc(T.tech)}</div>`:''}</div>${sq}
 <small class="muted" style="display:block;text-align:center">المؤقّت يعمل ولو أغلقت هذه النافذة، وتجده في «قراءاتي».</small>`)}
function sheetRdEnd(){const T=S.rdT;if(!T)return;const b=rdB(T.bid);if(!b){S.rdT=null;rdTSave();return}const m=Math.max(1,Math.round(rdWork(rdEl(),T.mode)));
 openSheet(`<div class="hd"><h2>🏁 ختام الجلسة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="two"><div><label class="l">الدقائق</label><input id="rd_m" class="f" inputmode="numeric" value="${m}"></div><div><label class="l">من صفحة</label><input id="rd_p1" class="f" inputmode="numeric" value="${+b.cur||0}"></div></div>
 <label class="l">وصلت إلى صفحة${b.pg?' (من '+b.pg+')':''}</label><input id="rd_p2" class="f" inputmode="numeric" placeholder="${+b.cur||0}">
 ${T.pq?`<div class="rdpq">❓ سؤالك: ${esc(T.pq)}</div>`:''}
 <label class="l">🧠 استرجع: اكتب أهم ما بقي في ذهنك دون النظر في الكتاب</label><textarea id="rd_rc" class="f" rows="5" placeholder="${T.pq?'وأجب عن سؤالك…':'ثلاث أفكار أو أكثر بكلماتك…'}"></textarea>
 <small class="muted">الاسترجاع بعد القراءة من أقوى طرق التثبيت. ارجع بعد كتابته إلى الكتاب لتصحح.</small>
 ${S.aiOn?`<button class="btn ai w" style="width:100%;margin-top:8px" data-act="rd_post">🧭 تعليق الكوتش على استرجاعي</button><div id="rd_po"></div>`:''}
 <button class="btn w" style="width:100%;margin-top:12px" data-act="rd_save">حفظ الجلسة</button>
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="rd_save" data-fw="1">حفظ واجعل الاسترجاع فائدة</button>
 <button class="lnk" style="display:block;margin:10px auto 0" data-act="rd_discard">تجاهل هذه الجلسة</button></div>`)}
const rdNum=v=>+String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d]/g,'')||0;
/* الإضافة والتعديل */
function sheetRdEdit(id,pre){const R=rdSt(),b=id?rdB(id):Object.assign({st:'now',pur:'',meth:'',src:{p:1}},pre||{});if(id&&!b)return;S.rdF={id:id||'',cov:b.cov||''};S.rdRes=[];
 const specs=rdSpecs(),sp=b.spec||specs[0]||'';
 openSheet(`<div class="hd"><h2>${id?'تعديل الكتاب':'＋ كتاب جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card">${id?'':`<label class="l">ابحث عن الكتاب</label><div class="row" style="gap:6px"><input id="rd_q" class="f" placeholder="العنوان أو المؤلف" value="${esc(b.t||'')}" style="flex:1"><button class="btn g" data-act="rd_srch">🔍</button></div><div id="rd_res" class="rdres"></div>`}
 <div class="rdcovf"><span id="rd_covp" class="rdcovp">${b.cov?lpCovImg(b.cov):'<i>📘</i>'}</span><div><button type="button" class="btn g" data-act="rd_covup">⬆ صورة الغلاف</button><button type="button" class="lnk" data-act="rd_covrm" id="rd_covrm" style="${b.cov?'':'display:none'}">إزالة</button><small class="muted">تُجلب من البحث تلقائياً إن وُجدت</small></div></div><input type="file" id="rd_covf" accept="image/*" style="display:none">
 <label class="l">العنوان</label><input id="rd_t" class="f" value="${esc(b.t||'')}">
 <div class="two"><div><label class="l">المؤلف</label><input id="rd_au" class="f" value="${esc(b.aut||'')}"></div><div><label class="l">عدد الصفحات</label><input id="rd_pgs" class="f" inputmode="numeric" value="${b.pg||''}"></div></div>
 <div class="two"><div><label class="l">التخصص</label><select id="rd_spec" class="f">${specs.map(s=>`<option ${s===sp?'selected':''}>${esc(s)}</option>`).join('')}<option value="__new">＋ تخصص جديد…</option></select><input id="rd_specn" class="f" placeholder="اسم التخصص الجديد" style="display:none;margin-top:6px"></div>
 <div><label class="l">التصنيف الدقيق</label><input id="rd_sub" class="f" value="${esc(b.sub||'')}" placeholder="مثل: التنفيذ، الأحوال الشخصية"></div></div>
 <label class="l">غرض القراءة</label><div class="rdpick">${RD_PUR.map(p=>`<label title="${esc(p[3])}"><input type="radio" name="rd_pur" value="${p[0]}" ${(b.pur||rdSpecPur(sp))===p[0]?'checked':''}><span style="--c:${RD_COL[p[0]]}">${p[1]} ${p[2]}</span></label>`).join('')}</div>
 <div id="rd_degw" style="${['tkh','shr'].includes(b.pur||rdSpecPur(sp))?'':'display:none'}"><label class="l">الدرجة</label><div class="rdseg">${RD_DEG.map(d=>`<label><input type="radio" name="rd_deg" value="${d}" ${b.deg===d?'checked':''}><span>${d}</span></label>`).join('')}</div></div>
 <label class="l">طريقة القراءة</label><div class="rdpick">${RD_METH.map(m=>`<label title="${esc(m[3])}"><input type="radio" name="rd_meth" value="${m[0]}" ${b.meth===m[0]?'checked':''}><span>${m[1]} ${m[2]}</span></label>`).join('')}</div>
 <label class="l">الحالة</label><select id="rd_stt" class="f">${RD_ST.map(([k,n])=>`<option value="${k}" ${b.st===k?'selected':''}>${n}</option>`).join('')}</select>
 <label class="l">المصادر</label><div class="rdseg"><label><input type="checkbox" id="rd_sp" ${(b.src||{}).p?'checked':''}><span>📕 ورقي</span></label><label><input type="checkbox" id="rd_se" ${(b.src||{}).eb?'checked':''}><span>📱 إلكتروني</span></label></div>
 <input id="rd_pdf" class="f" style="margin-top:6px" placeholder="📄 رابط الكتاب في درايف (PDF)" value="${esc((b.src||{}).pdf||'')}"><input id="rd_aul" class="f" style="margin-top:6px" placeholder="🎧 رابط الكتاب الصوتي (اختياري)" value="${esc((b.src||{}).au||'')}">
 <button class="btn w" style="width:100%;margin-top:14px" data-act="rd_bsave">${id?'حفظ':'أضف إلى قراءاتي'}</button>
 ${id?`<button class="lnk" style="display:block;margin:12px auto 0;color:var(--danger)" data-act="rd_del" data-id="${id}">حذف الكتاب من قراءاتي (تبقى فوائده في المكتبة)</button>`:''}</div>`);
 hydrate($('#sheet'));const f=$('#rd_covf');if(f)f.addEventListener('change',async()=>{const x=f.files&&f.files[0];f.value='';if(x)await rdCovUp(x)})}
function rdCovSet(c){if(!S.rdF)return;S.rdF.cov=c||'';const v=$('#rd_covp');if(v){v.innerHTML=lpCovImg(c)||'<i>📘</i>';hydrate(v)}const r=$('#rd_covrm');if(r)r.style.display=c?'':'none'}
async function rdCovUp(f){if(!sb||!user){toast('سجّل الدخول أولاً');return}toast('⬆ يرفع الغلاف…');try{const b=typeof compressImg==='function'?await compressImg(f):f;const path=`${user.id}/rd/cov-${uid()}.jpg`;
 const {error}=await sb.storage.from('media').upload(path,b,{contentType:b.type||'image/jpeg',upsert:false});if(error)throw new Error(error.message);rdCovSet(path);toast('✓ رُفع الغلاف')}catch(e){toast('تعذّر رفع الصورة: '+(e.message||e))}}
async function rdSearch(){const q=(($('#rd_q')||{}).value||'').trim();const el=$('#rd_res');if(!q||!el)return;el.innerHTML='<small class="muted">يبحث…</small>';let L=[];
 try{const r=await fetch('https://www.googleapis.com/books/v1/volumes?maxResults=8&q='+encodeURIComponent(q));const j=await r.json();L=(j.items||[]).map(x=>{const v=x.volumeInfo||{};return {t:v.title+(v.subtitle?': '+v.subtitle:''),aut:(v.authors||[]).join('، '),pg:v.pageCount||0,cov:((v.imageLinks||{}).thumbnail||'').replace(/^http:/,'https:').replace('&edge=curl',''),pub:v.publisher||'',yr:(v.publishedDate||'').slice(0,4),desc:v.description||''}})}catch(e){}
 if(!L.length){try{const r=await fetch('https://openlibrary.org/search.json?limit=8&q='+encodeURIComponent(q));const j=await r.json();L=(j.docs||[]).map(d=>({t:d.title,aut:(d.author_name||[]).join('، '),pg:d.number_of_pages_median||0,cov:d.cover_i?`https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`:'',pub:(d.publisher||[])[0]||'',yr:d.first_publish_year||'',desc:''}))}catch(e){}}
 S.rdRes=L;el.innerHTML=L.length?L.map((x,k)=>`<button class="rdri" data-act="rd_pick" data-k="${k}">${x.cov?`<img src="${esc(x.cov)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'<i>📘</i>'}<span><b>${esc(x.t||'')}</b><small>${esc([x.aut,x.pub,x.yr,x.pg?x.pg+' ص':''].filter(Boolean).join(' · '))}</small></span></button>`).join('')+'<small class="muted">إن لم تجد كتابك فاكتب بياناته بنفسك.</small>':'<small class="muted">لم أجد نتائج، فاكتب البيانات بنفسك.</small>'}
function rdBSave(){const F=S.rdF||{},R=rdSt();const t=($('#rd_t').value||'').trim();if(!t){toast('اكتب عنوان الكتاب');return}
 let spec=$('#rd_spec').value;if(spec==='__new'){spec=($('#rd_specn').value||'').trim();if(!spec){toast('اكتب اسم التخصص الجديد');return}}
 const v=n=>{const x=document.querySelector(`input[name=${n}]:checked`);return x?x.value:''};
 let b=F.id?rdB(F.id):null;const isNew=!b;if(!b){b={id:uid(),add:Date.now(),nr:1,ex:{},rate:0,val:0,cur:0};R.b.push(b)}
 const oldTop=b.top;Object.assign(b,{t,aut:($('#rd_au').value||'').trim(),pg:rdNum($('#rd_pgs').value),spec,sub:($('#rd_sub').value||'').trim(),pur:v('rd_pur'),deg:['tkh','shr'].includes(v('rd_pur'))?v('rd_deg'):'',meth:v('rd_meth'),st:$('#rd_stt').value,cov:F.cov||'',
  src:{p:$('#rd_sp').checked?1:0,eb:$('#rd_se').checked?1:0,pdf:($('#rd_pdf').value||'').trim(),au:($('#rd_aul').value||'').trim()}});
 if(F.desc&&!b.about)b.about={sum:'',aut:'',gdesc:F.desc.slice(0,2000),srcs:[],at:Date.now()};
 b.top=rdTop(b);if(b.st==='now'&&!b.start)b.start=Date.now();if(b.st==='done'&&!b.fin)b.fin=Date.now();
 if(oldTop&&oldTop!==b.top){let n=0;S.items.forEach(i=>{if(i.field===LP_LIB&&i.notebook===LP_BKS&&(i.topic===oldTop||String(i.topic||'').startsWith(oldTop+' >'))){i.topic=b.top+String(i.topic).slice(oldTop.length);n++}});if(n)save()}
 rdEnsureSub(b);prefsSave();closeSheet();S.rdB=b.id;toast(isNew?'✓ أُضيف «'+t.slice(0,30)+'» إلى قراءاتي':'✓ حُفظ');render();window.scrollTo(0,0)}
/* الإنهاء والتأمل */
function sheetRdFin(id){const b=rdB(id);if(!b)return;S.rdFin={rate:b.rate||0,val:b.val||0};const rf=b.refl||{};
 openSheet(`<div class="hd"><h2>🏁 ${b.st==='done'?'التأمل والمراجعة':'أنهيت الكتاب'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card rdfinc">${b.st!=='done'?`<div class="rdcele">🎉<b>${esc(b.t)}</b><small>«التأمل بعد الفراغ من الكتاب هو الثمرة الحقيقية»</small></div>`:''}
 <b>⭐ تقييمي</b><div class="rdstars" id="rd_fs">${[1,2,3,4,5].map(n=>`<button data-act="rd_fst" data-k="rate" data-n="${n}" class="${S.rdFin.rate>=n?'on':''}">★</button>`).join('')}</div>
 <b>🎓 قيمته العلمية</b><div class="rdstars v" id="rd_fv">${[1,2,3,4,5].map(n=>`<button data-act="rd_fst" data-k="val" data-n="${n}" class="${S.rdFin.val>=n?'on':''}">◆</button>`).join('')}</div>
 ${RD_FINQ.map(([k,q])=>`<label class="l">${q}</label><textarea id="rd_f_${k}" class="f" rows="2">${esc(rf[k]||'')}</textarea>`).join('')}
 <label class="l">مراجعتي النقدية (اختياري)</label><textarea id="rd_rev" class="f" rows="3" placeholder="ما أحسن فيه المؤلف، وما أخذته عليه">${esc(b.rev||'')}</textarea>
 ${S.aiOn?`<button class="btn ai w" style="width:100%;margin-top:8px" data-act="rd_fincoach" data-id="${id}">🧭 أسئلة الكوتش وخلاصة مقترحة من فوائدك</button><div id="rd_fco"></div>`:''}
 <button class="btn w" style="width:100%;margin-top:12px" data-act="rd_finsave" data-id="${id}">حفظ</button>
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="rd_finsave" data-id="${id}" data-fw="1">حفظ واجعل الخلاصة فائدة</button></div>`)}
/* الكوتش */
async function rdCoach(k,b,extra){return await aiJ('rdcoach',Object.assign({k,book:b?rdCoachBook(b):null,ses:b?rdCoachSes(b):[],fw:b?rdCoachFw(b):[],want:rdSt().b.filter(x=>x.st==='want').map(x=>x.t)},extra||{}))}
function sheetRdDisc(id){const b=rdB(id);if(!b)return;const H=b.disc||[];
 openSheet(`<div class="hd"><h2>💬 ناقش الكتاب</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card rddisc"><small class="muted">حاور الكوتش في فكرة أو فصل من «${esc(b.t)}». يسألك أسئلة أدلر ومفاتيح النقد ليدفعك إلى التحليل.</small>
 <div class="rdmsgs">${H.length?H.map(m=>`<div class="rdmsg ${m.r}">${esc(m.t)}</div>`).join(''):'<div class="rdmsg a">ما الفكرة أو الفصل الذي تريد أن نتحاور فيه؟ اكتب ما فهمته منه بكلماتك.</div>'}</div>
 <textarea id="rd_dq" class="f" rows="3" placeholder="اكتب فكرتك أو سؤالك…"></textarea><div class="row" style="gap:8px;margin-top:8px"><button class="btn ai" style="flex:1" data-act="rd_dsend" data-id="${id}">إرسال</button>${H.length?`<button class="btn g" data-act="rd_dclr" data-id="${id}">محادثة جديدة</button>`:''}</div></div>`);
 const ms=$('.rdmsgs');if(ms)ms.scrollTop=ms.scrollHeight}
function sheetRdWrep(){const r=rdSt().wrep;if(!r)return;openSheet(`<div class="hd"><h2>📋 مراجعة الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card rdwrep"><small class="muted">${esc(ymdAr(r.at))}</small><p>${esc(r.a||'')}</p>${(r.wins||[]).length?`<b>✅ أحسنت</b><ul>${r.wins.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${r.care?`<b>⚖️ يحتاج عناية</b><p>${esc(r.care)}</p>`:''}${(r.next||[]).length?`<b>👣 الخطوات</b><ul>${(Array.isArray(r.next)?r.next:[r.next]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${r.book?`<b>📘 للأسبوع القادم</b><p>${esc(r.book)}</p>`:''}</div>`)}
/* النبذة */
function sheetRdAbEd(id){const b=rdB(id);if(!b)return;const a=b.about||{};openSheet(`<div class="hd"><h2>📖 نبذة عن الكتاب</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l">عن الكتاب</label><textarea id="rd_abs" class="f" rows="6">${esc(a.sum||a.gdesc||'')}</textarea><label class="l">عن المؤلف</label><textarea id="rd_aba" class="f" rows="4">${esc(a.aut||'')}</textarea>
 <button class="btn w" style="width:100%;margin-top:12px" data-act="rd_absave" data-id="${id}">حفظ</button></div>`)}
/* الإعدادات والإنجازات */
function sheetRdCfg(){const R=rdSt(),G=grSt(),y=new Date().getFullYear();openSheet(`<div class="hd"><h2>⚙️ إعدادات القراءة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="two"><div><label class="l">هدف اليوم (دقائق)</label><input id="rc_dm" class="f" inputmode="numeric" value="${R.cfg.dmin||30}"></div><div><label class="l">كتب ${y}</label><input id="rc_yr" class="f" inputmode="numeric" value="${R.cfg.yr[y]||''}" placeholder="مثل 24"></div></div>
 <label class="l">🌱 عادة القراءة في النمو الشخصي</label><select id="rc_hab" class="f"><option value="">${rdHab()&&!R.cfg.hab?'تلقائياً: '+esc(rdHab().t):'— اختر عادة —'}</option>${G.habits.filter(h=>!h.arch).map(h=>`<option value="${h.id}" ${R.cfg.hab===h.id?'selected':''}>${esc(h.ic||'')} ${esc(h.t||'')}</option>`).join('')}</select><small class="muted">كل جلسة قراءة تسجّل العادة منجزة في يومها.</small>
 <label class="l">🎯 هدف عدد الكتب في خطتك</label><select id="rc_yg" class="f"><option value="">— بلا ربط —</option>${G.goals.filter(g=>!g.arch).map(g=>`<option value="${g.id}" ${R.cfg.ygoal===g.id?'selected':''}>${esc(g.t||'')}</option>`).join('')}</select><small class="muted">كل كتاب تنهيه يُسجَّل خطوة منجزة فيه.</small>
 <label class="chip" style="margin-top:12px"><input type="checkbox" id="rc_push" ${R.cfg.push?'checked':''}> 🔔 ذكّرني إذا مرّ يومان بلا قراءة</label>
 <button class="btn w" style="width:100%;margin-top:14px" data-act="rd_cfgsave">حفظ</button></div>`)}
function sheetRdAch(){const A_=rdAch();openSheet(`<div class="hd"><h2>🏅 رفّ الإنجازات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="rdachg">${A_.map(a=>`<div class="rdbdg big ${a.ok?'ok':''}"><i>${a.ic}</i><b>${esc(a.t)}</b><small>${esc(a.d)}</small>${a.ok?'<span>✓ تحقق</span>':`<em style="--p:${Math.round(a.v*100/a.n)}%"></em><span>${a.v} من ${a.n}</span>`}</div>`).join('')}</div>`)}
function sheetRdMiss(){const M=rdMissing();openSheet(`<div class="hd"><h2>📥 كتب في مكتبتك</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><small class="muted">لها فوائد في «${esc(LP_BKS)}» ولم تُسجَّل في قراءاتي. اختر حالتها لتُضاف.</small>${M.map((m,k)=>`<div class="rdmr"><span><b>${esc(m.t)}</b><small>${esc(m.sp)}</small></span><span><button class="btn g" data-act="rd_missadd" data-k="${k}" data-s="done">أنهيته</button><button class="btn g" data-act="rd_missadd" data-k="${k}" data-s="now">أقرؤه</button></span></div>`).join('')}</div>`)}
function rdConfirmStart(b){const same=rdSt().b.filter(x=>x.id!==b.id&&x.st==='now'&&x.pur===b.pur);if(!same.length)return false;
 openSheet(`<div class="hd"><h2>📖 قبل أن تبدأ</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><p>معك ${same.length===1?'كتاب مفتوح':same.length+' كتب مفتوحة'} في القراءة ${esc(rdPur(b.pur)[2])}: ${same.map(x=>'«'+esc(x.t)+'»').join('، ')}.</p><small class="muted">«إذا عزمت على كتاب فأكمله». حذّر العلماء من التنقل من كتاب إلى كتاب من غير موجب.</small>
 <button class="btn w" style="width:100%;margin-top:12px" data-act="rd_start" data-id="${b.id}" data-f="1">ابدأ على كل حال</button><button class="btn g w" style="width:100%;margin-top:8px" data-act="rd_open" data-id="${same[0].id}">أكمل «${esc(same[0].t.slice(0,30))}»</button></div>`);return true}
Object.assign(A,{
 rd_go2:()=>{navPush();S.lnSec='read';S.rdB=null;A.tab({t:'learn'});window.scrollTo(0,0)},
 rd_open:d=>{closeSheet();if(S.tab!=='learn'||S.lnSec!=='read'){navPush();S.lnSec='read';S.rdB=d.id;A.tab({t:'learn'})}else{S.rdB=d.id;render()}window.scrollTo(0,0)},
 rd_back:()=>{S.rdB=null;render();window.scrollTo(0,0)},
 rd_add:()=>sheetRdEdit(''),rd_edit:d=>sheetRdEdit(d.id),rd_srch:()=>rdSearch(),
 rd_pick:d=>{const x=(S.rdRes||[])[+d.k];if(!x)return;$('#rd_t').value=x.t||'';$('#rd_au').value=x.aut||'';if(x.pg)$('#rd_pgs').value=x.pg;if(x.cov)rdCovSet(x.cov);S.rdF.desc=x.desc||'';$('#rd_res').innerHTML='<small class="muted">✓ عُبّئت البيانات، راجعها ثم أكمل.</small>'},
 rd_covup:()=>{const f=$('#rd_covf');if(f)f.click()},rd_covrm:()=>rdCovSet(''),rd_bsave:()=>rdBSave(),
 rd_del:d=>{const R=rdSt(),b=rdB(d.id);if(!b)return;if(!confirm('حذف «'+b.t+'» من قراءاتي؟ تبقى فوائده في المكتبة.'))return;R.b=R.b.filter(x=>x.id!==d.id);R.s=R.s.filter(s=>s.b!==d.id);if(S.rdT&&S.rdT.bid===d.id){S.rdT=null;rdTSave()}prefsSave();closeSheet();S.rdB=null;render()},
 rd_tab:d=>{S.rdTab=d.k;render()},rd_spec:d=>{S.rdSpec=d.k;render()},
 rd_tipn:d=>{S.rdTip=rdTipIdx()+(+d.d);render()},
 rd_tipsu:async()=>{S.rdTipBusy=1;render();try{const j=await aiJ('rdtips',{have:rdTips().map(x=>x.t)});const R=rdSt(),N=(j.tips||[]).map(x=>Object.assign({id:'w'+uid(),at:Date.now()},x));R.tips=N.concat(R.tips||[]).slice(0,80);if(N.length)S.rdTip=0;await prefsSave();toast(N.length?'أُضيفت '+N.length+' نصائح موثّقة ✓':'لم أجد نصائح جديدة الآن')}catch(e){toast('تعذّر: '+(e.message||e))}S.rdTipBusy=0;render()},
 rd_ses:d=>sheetRdSes(d.id),
 rd_go:d=>{const md=(document.querySelector('input[name=rd_mode]:checked')||{}).value||'p25';try{localStorage.setItem('rdMode',md)}catch(e){}
  S.rdT={bid:d.id,t0:Date.now(),st0:Date.now(),acc:0,run:1,mode:md,pq:(($('#rd_pq')||{}).value||'').trim(),tech:S.rdTech||'',sq:[],lastBr:false};S.rdTech='';rdTSave();const b=rdB(d.id);if(b&&b.st!=='now'){b.st='now';b.start=b.start||Date.now();prefsSave()}sheetRdSes(d.id)},
 rd_pause:()=>{const T=S.rdT;if(!T)return;if(T.run){T.acc+=Date.now()-T.t0;T.run=0}else{T.t0=Date.now();T.run=1}rdTSave();sheetRdSes(T.bid)},
 rd_sq:d=>{const T=S.rdT;if(!T)return;T.sq=T.sq||[];T.sq[+d.n]=!T.sq[+d.n];rdTSave();sheetRdSes(T.bid)},
 rd_end:()=>{const T=S.rdT;if(!T)return;if(T.run){T.acc+=Date.now()-T.t0;T.run=0;rdTSave()}sheetRdEnd()},
 rd_discard:()=>{if(!confirm('تجاهل هذه الجلسة دون حفظ؟'))return;S.rdT=null;rdTSave();closeSheet();render()},
 rd_save:d=>{const T=S.rdT;if(!T)return;const b=rdB(T.bid);if(!b){S.rdT=null;rdTSave();closeSheet();return}const R=rdSt();
  const m=Math.max(1,rdNum($('#rd_m').value)),p1=rdNum($('#rd_p1').value),p2r=rdNum($('#rd_p2').value),p2=p2r||p1,rc=($('#rd_rc').value||'').trim();
  R.s.push({id:uid(),b:b.id,d:T.st0||Date.now()-m*60000,day:rdDay(T.st0||Date.now()),m,p1,p2,pq:T.pq||'',rc,mode:T.mode});if(R.s.length>3000)R.s=R.s.slice(-3000);
  b.cur=Math.max(+b.cur||0,p2);b.st='now';b.start=b.start||Date.now();S.rdT=null;rdTSave();rdMarkHab();prefsSave();
  toast('✓ حُفظت الجلسة: '+rdMinStr(m)+(p2>p1?' · '+(p2-p1)+' صفحة':''));
  if(b.pg&&b.cur>=b.pg){sheetRdFin(b.id);return}
  if(d.fw&&rc){rdCap(b,rc);return}closeSheet();render()},
 rd_fw:d=>{const b=rdB(d.id);if(b)rdCap(b,'')},
 rd_pg:d=>{const b=rdB(d.id);if(!b)return;const v=prompt('وصلت إلى صفحة:',b.cur||'');if(v==null)return;b.cur=rdNum(v);prefsSave();if(b.pg&&b.cur>=b.pg){sheetRdFin(b.id);return}render()},
 rd_start:d=>{const b=rdB(d.id);if(!b)return;if(!d.f&&rdConfirmStart(b))return;b.st='now';b.start=Date.now();prefsSave();closeSheet();S.rdB=b.id;render();toast('📖 بدأت «'+b.t.slice(0,30)+'»')},
 rd_again:d=>{const b=rdB(d.id);if(!b)return;if(!confirm('تبدأ القراءة '+(['','الأولى','الثانية','الثالثة','الرابعة','الخامسة'][Math.min(5,(b.nr||1)+1)]||'التالية')+' لهذا الكتاب؟'))return;(b.hist=b.hist||[]).push({nr:b.nr||1,fin:b.fin,rate:b.rate});b.nr=(b.nr||1)+1;b.st='now';b.cur=0;b.start=Date.now();if(b.pur==='tkh')b.deg='رسوخ';prefsSave();render();toast('🔁 بدأت قراءة الرسوخ')},
 rd_fin:d=>sheetRdFin(d.id),
 rd_fst:d=>{S.rdFin[d.k]=+d.n;document.querySelectorAll(`#${d.k==='rate'?'rd_fs':'rd_fv'} button`).forEach((e,k)=>e.classList.toggle('on',k<+d.n))},
 rd_finsave:d=>{const b=rdB(d.id);if(!b)return;const was=b.st==='done';b.rate=S.rdFin.rate||0;b.val=S.rdFin.val||0;b.refl={};RD_FINQ.forEach(([k])=>{b.refl[k]=($('#rd_f_'+k).value||'').trim()});b.rev=($('#rd_rev').value||'').trim();
  if(!was){b.st='done';b.fin=Date.now();if(b.pg)b.cur=b.pg;rdGoalStep(b)}prefsSave();
  if(d.fw){const t=[b.refl.sum,b.refl.add?'ما أضافه لي: '+b.refl.add:'',b.refl.use?'أين أستعمله: '+b.refl.use:''].filter(Boolean).join('\n');if(t){rdCap(b,'خلاصة كتاب «'+b.t+'»:\n'+t);return}}
  closeSheet();S.rdB=b.id;render();toast(was?'✓ حُفظ':'🎉 مبارك! أنهيت «'+b.t.slice(0,30)+'»')},
 rd_rate:d=>{const b=rdB(d.id);if(!b)return;b[d.k]=b[d.k]===+d.n?0:+d.n;prefsSave();render()},
 rd_exsave:d=>{const b=rdB(d.id);if(!b)return;b.ex={};document.querySelectorAll('.rdexi').forEach(e=>{const v=e.value.trim();if(v)b.ex[e.dataset.k]=v});prefsSave();toast('✓ حُفظ الاستكشاف')},
 rd_cards:d=>{const b=rdB(d.id);if(!b)return;S.cgScope='tp:'+(b.top||rdTop(b));navPush();S.rdB=null;S.lnSec='cards';render();window.scrollTo(0,0)},
 rd_cardsall:()=>{S.cgScope='sh:'+LP_LIB+'|'+LP_BKS;navPush();S.lnSec='cards';render();window.scrollTo(0,0)},
 rd_lib:d=>{const b=rdB(d.id);if(!b)return;navPush();S.fieldF=LP_LIB;S.nbF=LP_BKS;S.q='';A.tab({t:'lib'})},
 rd_tal:()=>{const L=rdSt().b.filter(b=>b.auk);if(L.length){S.rdTab='all';S.rdSpec='';render();toast('الكتب المربوطة بالتأليف: '+L.map(b=>b.t).slice(0,4).join('، '))}else toast('اربط كتاباً بمشروع تأليف من صفحته، أو اختر له غرض «تأليفية»')},
 rd_grow:()=>{if(rdHab()){S.grSec='';A.tab({t:'grow'})}else sheetRdCfg()},
 rd_aumat:d=>{const b=rdB(d.id);if(!b||!b.auk)return;const st=auSt(b.auk),ids=rdItems(b).map(i=>i.id);const before=(st.mat||[]).length;st.mat=[...new Set((st.mat||[]).concat(ids))];if(st.stage<2)st.stage=2;prefsSave();toast('✓ أُضيفت '+(st.mat.length-before)+' فائدة إلى مادة المشروع');render()},
 rd_pre:async d=>{const b=rdB(d.id),o=$('#rd_pro');if(!b||!o)return;o.innerHTML='<small class="muted">يفكّر الكوتش…</small>';try{const j=await rdCoach('pre',b);S.rdTech=j.tech||'';o.innerHTML=`<div class="rdco"><b>🧭 ${esc(j.tech||'')}</b><p>${esc(j.why||'')}</p></div>`;if(j.q&&$('#rd_pq')&&!$('#rd_pq').value.trim())$('#rd_pq').value=j.q}catch(e){o.innerHTML='<small class="muted">تعذّر: '+esc(e.message||e)+'</small>'}},
 rd_post:async()=>{const T=S.rdT,b=T&&rdB(T.bid),o=$('#rd_po');if(!b||!o)return;o.innerHTML='<small class="muted">يقرأ الكوتش استرجاعك…</small>';try{const j=await rdCoach('post',b,{rc:($('#rd_rc').value||'').trim(),pq:T.pq||''});o.innerHTML=`<div class="rdco"><p>${esc(j.a||'')}</p>${j.rq?`<b>🧠 ${esc(j.rq)}</b>`:''}${j.lq?`<b>🔗 ${esc(j.lq)}</b>`:''}</div>`}catch(e){o.innerHTML='<small class="muted">تعذّر: '+esc(e.message||e)+'</small>'}},
 rd_fincoach:async d=>{const b=rdB(d.id),o=$('#rd_fco');if(!b||!o)return;o.innerHTML='<small class="muted">يقرأ الكوتش فوائدك…</small>';try{const j=await rdCoach('fin',b);o.innerHTML=`<div class="rdco">${(j.qs||[]).map(q=>`<b>❓ ${esc(q)}</b>`).join('')}${j.sum?`<small>خلاصة مقترحة من فوائدك</small><p>${esc(j.sum)}</p><button class="lnk" data-act="rd_usesum">ضعها في خانة الخلاصة</button>`:''}${j.next?`<small>بعده</small><p>${esc(Array.isArray(j.next)?j.next.join(' · '):j.next)}</p>`:''}</div>`;S.rdSum=j.sum||''}catch(e){o.innerHTML='<small class="muted">تعذّر: '+esc(e.message||e)+'</small>'}},
 rd_usesum:()=>{const t=$('#rd_f_sum');if(t&&S.rdSum)t.value=S.rdSum},
 rd_disc:d=>sheetRdDisc(d.id),
 rd_dsend:async d=>{const b=rdB(d.id),q=(($('#rd_dq')||{}).value||'').trim();if(!b||!q)return;const H=b.disc=b.disc||[];H.push({r:'u',t:q});const el=$('[data-act=rd_dsend]');if(el){el.disabled=true;el.textContent='يفكّر…'}
  try{const j=await rdCoach('disc',b,{q,h:H.slice(0,-1)});H.push({r:'a',t:[j.a,j.q].filter(Boolean).join('\n\n')});b.disc=H.slice(-16);prefsSave()}catch(e){H.pop();toast('تعذّر: '+(e.message||e))}sheetRdDisc(d.id)},
 rd_dclr:d=>{const b=rdB(d.id);if(!b)return;b.disc=[];prefsSave();sheetRdDisc(d.id)},
 rd_week:async()=>{const R=rdSt();S.rdWk=1;render();try{const W=rdWeek(),pur={};Object.entries(W.pur).forEach(([k,v])=>{pur[rdPur(k)[2]]=v});
  const j=await rdCoach('week',null,{week:{min:W.min,pages:W.pages,days:W.days,pur,open:R.b.filter(b=>b.st==='now').map(b=>b.t+' ('+rdPur(b.pur)[2]+(b.pg?' '+rdPct(b)+'%':'')+')'),want:R.b.filter(b=>b.st==='want').map(b=>b.t+' ('+rdPur(b.pur)[2]+')')}});
  R.wrep=Object.assign({at:Date.now()},j);await prefsSave();S.rdWk=0;render();sheetRdWrep()}catch(e){S.rdWk=0;render();toast('تعذّر: '+(e.message||e))}},
 rd_wrep:()=>sheetRdWrep(),
 rd_about:async d=>{const b=rdB(d.id);if(!b)return;if(!S.aiOn){sheetRdAbEd(d.id);return}toast('📖 يبحث عن الكتاب ومؤلفه في المصادر…');
  try{const j=await aiJ('rdabout',{t:b.t,aut:b.aut,spec:b.spec});if(!j.sum&&!j.aut){toast('لم أجد مصادر موثوقة عنه، فاكتب النبذة بنفسك');sheetRdAbEd(d.id);return}
   b.about={sum:j.sum,aut:j.aut,srcs:j.srcs||[],conf:j.conf,at:Date.now(),gdesc:(b.about||{}).gdesc||''};S.rdAbOpen=b.id;prefsSave();render();toast('✓ جُلبت النبذة من '+(j.srcs||[]).length+' مصادر')}catch(e){toast('تعذّر: '+(e.message||e));sheetRdAbEd(d.id)}},
 rd_abt:d=>{S.rdAbOpen=S.rdAbOpen===d.id?'':d.id;render()},
 rd_abed:d=>sheetRdAbEd(d.id),
 rd_absave:d=>{const b=rdB(d.id);if(!b)return;const s=($('#rd_abs').value||'').trim(),a=($('#rd_aba').value||'').trim();const o=b.about||{};b.about={sum:s,aut:a,srcs:o.srcs||[],conf:o.conf||'',at:Date.now(),man:(o.srcs||[]).length&&s===o.sum&&a===o.aut?0:1,gdesc:o.gdesc||''};S.rdAbOpen=b.id;prefsSave();closeSheet();render()},
 rd_cfg:()=>sheetRdCfg(),
 rd_cfgsave:()=>{const R=rdSt(),y=new Date().getFullYear();R.cfg.dmin=Math.max(5,rdNum($('#rc_dm').value)||30);const yv=rdNum($('#rc_yr').value);if(yv)R.cfg.yr[y]=yv;else delete R.cfg.yr[y];R.cfg.hab=$('#rc_hab').value;R.cfg.ygoal=$('#rc_yg').value;R.cfg.push=$('#rc_push').checked;prefsSave();closeSheet();render();toast('✓ حُفظت الإعدادات')},
 rd_ach:()=>sheetRdAch(),rd_miss:()=>sheetRdMiss(),
 rd_missadd:d=>{const m=rdMissing()[+d.k];if(!m)return;const R=rdSt();R.b.push({id:uid(),t:m.t,aut:'',spec:m.sp,sub:'',pur:rdSpecPur(m.sp),deg:'',meth:'',st:d.s,pg:0,cur:0,cov:'',src:{p:1},rate:0,val:0,rev:'',nr:1,ex:{},top:m.k,add:Date.now(),start:d.s==='now'?Date.now():0,fin:d.s==='done'?Date.now():0});prefsSave();if(rdMissing().length)sheetRdMiss();else closeSheet();render()}});
document.addEventListener('change',e=>{const t=e.target;if(!t)return;
 if(t.id==='rd_sort'){S.rdSort=t.value;render();return}
 if(t.id==='rd_spec'){const n=$('#rd_specn');if(n)n.style.display=t.value==='__new'?'':'none';if(t.value!=='__new'){const p=rdSpecPur(t.value),r=document.querySelector(`input[name=rd_pur][value=${p}]`);if(r&&!S.rdPurMan){r.checked=true;const w=$('#rd_degw');if(w)w.style.display=['tkh','shr'].includes(p)?'':'none'}}return}
 if(t.name==='rd_pur'){S.rdPurMan=1;const w=$('#rd_degw');if(w)w.style.display=['tkh','shr'].includes(t.value)?'':'none';return}
 if(t.id==='rd_auk'||t.id==='rd_goal'){const b=rdB(t.dataset.id);if(!b)return;if(t.id==='rd_auk')b.auk=t.value;else b.goal=t.value;prefsSave();render()}});
{const _o=sheetRdEdit;sheetRdEdit=function(){S.rdPurMan=0;return _o.apply(this,arguments)}}
/* مدخل القسم في «التعلّم والتذكّر» */
LN_SECS.splice(2,0,['read','📖','قراءاتي',()=>{const R=rdSt(),n=R.b.filter(b=>b.st==='now').length,st=rdStreak(),y=rdYear().length;return R.b.length?[n?n+' أقرؤها الآن':'',st>1?'🔥 '+st+' أيام':'',y?y+' منتهية هذا العام':''].filter(Boolean).join(' · ')||R.b.length+' كتاب':'كتبك وجلساتك وأهدافك ونصائح القراءة'}]);
{const _v=vLearn;vLearn=function(){if(S.lnSec==='read')return rdView();return _v.apply(this,arguments)}}
{const _a=A.ln_sec;A.ln_sec=function(d){if(d&&d.p!=='read')S.rdB=null;return _a.apply(this,arguments)}}
/* بطاقة الرئيسية */
HB.splice(4,0,['rd','📖 قراءاتي']);
function rdHome(){const R=rdSt(),now=R.b.filter(b=>b.st==='now').sort((a,b)=>(Math.max(...rdSesOf(b.id).map(s=>s.d),b.start||0))-(Math.max(...rdSesOf(a.id).map(s=>s.d),a.start||0))),b=now[0],today=rdDays()[rdDay()]||0,dm=+R.cfg.dmin||30,st=rdStreak();
 if(!b)return `<button class="card rdhm0" data-act="rd_go2"><span>📖</span><span><b>قراءاتي</b><small>${R.b.length?R.b.length+' كتاب · أضف ما تقرؤه الآن':'سجّل ما تقرؤه، وتابع جلساتك وأهدافك'}</small></span>${ic('chev')}</button>`;
 return `<div class="card rdhm"><button class="rdhmc" data-act="rd_open" data-id="${b.id}">${rdCov(b,'sm')}</button><div class="rdhmt"><small>📖 أقرأ الآن${now.length>1?' · '+now.length+' كتب':''}</small><b data-act="rd_open" data-id="${b.id}">${esc(b.t)}</b>
 <div class="rdbar"><i style="width:${rdPct(b)}%"></i></div><small class="rdmeta">${b.pg?rdPct(b)+'%':''}${today?' · اليوم '+today+'/'+dm+' د':''}${st>1?' · 🔥 '+st:''}</small></div>
 <button class="btn ${rdRunFor(b.id)?'s':''} rdhmb" data-act="rd_ses" data-id="${b.id}">${rdRunFor(b.id)?'⏱ <span data-rdclk>'+rdClk()+'</span>':'▶'}</button></div>`}
{const _h=hbBody;hbBody=function(k){if(k==='rd')return rdHome();return _h.apply(this,arguments)}}
/* لافتة في رفّ «الكتب والملخصات» */
{const _s=shView;shView=function(l){const h=_s.apply(this,arguments);if(S.fieldF===LP_LIB&&S.nbF===LP_BKS){const R=rdSt();return `<button class="card rdban" data-act="rd_go2"><span>📖</span><span><b>قراءاتي</b><small>${R.b.filter(b=>b.st==='now').length} أقرؤها الآن · ${R.b.filter(b=>b.st==='done').length} منتهية · الجلسات والأهداف والكوتش</small></span>${ic('chev')}</button>`+h}return h}}
/* نطاق البطاقات لكتاب بعينه */
{const _s=scopeSel;scopeSel=function(id,val){const h=_s.apply(this,arguments);if(val&&String(val).startsWith('tp:')&&!h.includes(`value="${esc(val)}"`)){const n=S.items.filter(i=>i.topic===val.slice(3)||String(i.topic||'').startsWith(val.slice(3)+' >')).length;return h.replace(/(<select[^>]*>)/,`$1<option value="${esc(val)}" selected>📘 ${esc(val.slice(3).split('>').pop().trim())} (${n})</option>`)}return h}}
/* كوتش التأليف يرى القراءة التأليفية */
{const _c=auCtx;auCtx=function(){const o=_c.apply(this,arguments);try{const R=rdSt(),L=R.b.filter(b=>b.auk||b.pur==='tal'),ids=new Set(L.map(b=>b.id)),from=Date.now()-7*DAY;const min=R.s.filter(s=>ids.has(s.b)&&s.d>=from).reduce((a,s)=>a+(+s.m||0),0);if(L.length)o.rd={min,books:L.map(b=>b.t)}}catch(e){}return o}}
/* تذكير إذا انقطعت القراءة */
{const _p=growPush;growPush=function(out,now){_p.apply(this,arguments);try{const R=rdSt();if(!R.cfg.push||!R.b.some(b=>b.st==='now'))return;const last=Math.max(0,...R.s.map(s=>s.d));const gap=+R.cfg.gap||2;
 if(last&&now-last<gap*DAY)return;const at=pushAt(now,20,30);if(at<now-600e3)return;const b=R.b.filter(b=>b.st==='now')[0];
 out.push({k:'c:rd:gap:'+rdDay(now),cat:'imp',at,exp:at+4*3600e3,t:'📖 كتابك بانتظارك',b:'«'+String(b.t).slice(0,40)+'»'+(b.pg?' · '+rdPct(b)+'%':'')+' — عشر دقائق تكفي اليوم',u:'/?go=rd'})}catch(e){}}}
{const _g=pushGo;pushGo=function(u){if(/[?&]go=rd\b/.test(String(u||''))){try{A.rd_go2()}catch(e){}return}return _g.apply(this,arguments)}}
/* v2.78: «قراءاتي» في القائمة الجانبية تحت «التعلّم الذاتي» بعد «برامجي التعليمية» (ملاحظة يحيى: لم يجدها في القائمة) */
{const g=MENU.find(x=>x[0]==='التعلّم الذاتي');if(g&&!g[1].some(x=>x[1]==='read')){const i=g[1].findIndex(x=>x[1]==='prog');g[1].splice(i<0?2:i+1,0,['ln','read','📗','قراءاتي'])}}
