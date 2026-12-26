/* 2.66 (طلب يحيى، اختياره «أ»): «شروط الحصول على الدكتوراه» قائمة واحدة تحل محل «الإجراءات حتى المناقشة».
   المرجع: دليل الطالب لمرحلتي الليسانس والدراسات العليا 2024–2025، كلية الحقوق – جامعة القاهرة (المواد 7 و35 و36 و41–47).
   الشروط المرتبطة بخطوة قديمة (pk) تقرأ حالتها وتكتبها في d.proc نفسها، فلا يتغير ما يعتمد عليه التنبيه واللوحة. والبقية في d.cond. */
const PHD_LAW_SRC='https://law.cu.edu.eg/storage/articles/kGXi5rvvbuj4kFX5VyYULBlkqeijyTqvnDTS38tS.pdf';
const PHD_CONDS=[
 {k:'qual',g:'reg',t:'الماجستير في الحقوق',a:'م 41/1',b:'درجة الماجستير في الحقوق من جامعة مصرية أو جامعة أجنبية معترف بها، ويُقبل دبلوم من دبلومات الدراسات العليا في القانون الخاص أو العام.'},
 {k:'topic',g:'reg',t:'الموضوع من الخطة البحثية للقسم',a:'م 41/2',b:'يُختار الموضوع من التخصصات البحثية التي أقرها مجلس القسم، ويتصل بمادة درسها الطالب في الماجستير.'},
 {k:'sup',g:'reg',t:'تعيين المشرف',a:'م 41/3 · م 42',b:'يرشّح مجلس القسم مشرفاً أستاذاً أو أستاذاً مساعداً. ويجوز أن يشارك مدرّس في الإشراف، ولا يكتب تقرير الصلاحية. ولا تجوز القرابة حتى الدرجة الرابعة.'},
 {k:'reg',pk:'reg',g:'reg',t:'اعتماد التسجيل من مجلسي القسم والكلية',a:'م 41/4 · م 41/7',b:'يُقدَّم الطلب إلى مجلس القسم بموافقة المشرف، ثم يعتمد مجلس الكلية التسجيل ويعيّن المشرف. وتُحسب مدة التسجيل من تاريخ موافقة مجلس الكلية.'},
 {k:'plan',pk:'plan',g:'reg',t:'السيمينار وعرض خطة الرسالة',a:'م 41/5',b:'يعقد القسم حلقة نقاش يحضرها ثلاثة من أعضاء هيئة التدريس على الأقل، يعرض فيها الطالب أهمية الموضوع والدراسات السابقة وأهدافه.'},
 {k:'fee',pk:'fee',g:'yr',t:'سداد الرسوم السنوية',a:'م 41/9 · م 43',b:'تُسدَّد الرسوم عن كل عام جامعي، وجزء العام يُحسب عاماً كاملاً. ويسقط القيد إن لم تُسدَّد بعد شهر من بدء العام الجامعي الجديد.'},
 {k:'prog',pk:'prog',g:'yr',t:'تقرير التقدم السنوي من المشرف',a:'م 43',b:'يرفع المشرف في نهاية كل عام جامعي تقريراً عن سير البحث إلى مجلس القسم، ولمجلس الكلية إلغاء التسجيل بناءً عليه.'},
 {k:'pubs',pk:'pubs',g:'pre',t:'نشر بحث محكّم أو قبوله للنشر',a:'م 7',b:'نشر بحث في مجلة علمية محكّمة، أو قبوله للنشر إن لم يصدر بعد، وذلك قبل تقرير المشرف عن الرسالة.'},
 {k:'draft',pk:'draft',g:'pre',t:'إنجاز الرسالة بحثاً أصيلاً',a:'م 47/1',b:'يقدّم الطالب بحثاً أصيلاً في موضوع مبتكر يمثّل إضافة علمية، ويعدّه مدة سنتين على الأقل من اعتماد التسجيل.'},
 {k:'minT',g:'pre',t:'مرور سنتين على اعتماد التسجيل',a:'م 46/1 · م 47/1',b:'لا تجوز المناقشة قبل مضي سنتين على الأقل من تاريخ موافقة مجلس الكلية على التسجيل.'},
 {k:'maxT',g:'pre',t:'الإنجاز خلال خمس سنوات',a:'م 43 · م 47/2',b:'يسقط التسجيل بعد خمس سنوات من تاريخه، إلا إذا مدّه مجلس الكلية بناءً على تقرير المشرف، ولا يزيد المد على سنتين.'},
 {k:'lang',g:'pre',t:'اجتياز اختبار اللغة',a:'م 46/2',b:'قبل المناقشة: اجتياز اختبار اللغة الإنجليزية (TOEFL بدرجة 500 أو IELTS بدرجة 5.5)، أو شهادة المستوى الخامس في الفرنسية.'},
 {k:'digi',g:'pre',t:'شهادة أساسيات التحول الرقمي (FDTC)',a:'متطلب جامعي',b:'شهادة يمنحها مركز التحول الرقمي بجامعة القاهرة بعد دورة واختبار، ومعتمدة من المجلس الأعلى للجامعات، وهي من متطلبات منح شهادات الدراسات العليا بقرارات المجلس. لم ترد في دليل كلية الحقوق.'},
 {k:'wcourse',g:'pre',t:'دورة قواعد كتابة الرسالة',a:'متطلب جامعي',b:'دورة في قواعد إعداد الرسائل العلمية وتوثيقها يطلبها الجامعة من طلاب الدراسات العليا. لم ترد في دليل كلية الحقوق، فاحفظ شهادتها هنا.'},
 {k:'plag',pk:'plag',g:'pre',t:'فحص لجنة النزاهة العلمية',a:'م 35 · م 44',b:'تفحص لجنة النزاهة العلمية الرسالة: نسبة الاقتباس، والأصالة، واحترام حقوق الملكية الفكرية، والالتزام بأخلاقيات البحث، وترفع تقريرها إلى مجلس القسم.'},
 {k:'valid',pk:'valid',g:'def',t:'تقرير صلاحية الرسالة من المشرف',a:'م 36/1',b:'يرفع المشرف تقريراً بصلاحية الرسالة للمناقشة إلى مجلس القسم قبل تشكيل لجنة الحكم.'},
 {k:'comm',pk:'comm',g:'def',t:'تشكيل لجنة الحكم واعتمادها',a:'م 45',b:'من ثلاثة أعضاء إلى خمسة، منهم المشرف أو المشرفون، ويرأسها أقدمهم. يعتمدها مجلس الكلية ثم نائب رئيس الجامعة للدراسات العليا.'},
 {k:'print',pk:'print',g:'def',t:'طباعة الرسالة وتسليم النسخ',a:'إجراء إداري',b:'لم يرد عدد النسخ في دليل الطالب، فاسأل إدارة الدراسات العليا عن العدد وطريقة التسليم.'},
 {k:'def',pk:'def',g:'def',t:'المناقشة العلنية',a:'م 45 · م 46',b:'تُعقد المناقشة خلال ستة أشهر من اعتماد الجامعة للجنة، وإلا أعيد تشكيلها. وللجنة أن توصي بالمنح، أو تعيد الرسالة للتعديل مدة لا تقل عن ستة أشهر، أو ترفضها.'},
 {k:'cert',pk:'cert',g:'def',t:'منح الدرجة واستلام الشهادة',a:'م 46/5 · م 47/3–4',b:'لا تُمنح الدرجة بأقل من 60. ومرتبة الشرف لمن قُدّر بامتياز. ويقترح مجلس الكلية المنح، وتُبيَّن في الشهادة الموضوع والتقدير والتخصص.'}];
const PHC_G={reg:'التسجيل',yr:'كل عام جامعي',pre:'قبل المناقشة',def:'المناقشة والمنح'};
function phcRec(d,c){if(c.pk){let s=d.proc.find(x=>x.k===c.pk);if(!s){s={k:c.pk,t:c.t,st:'todo',d:''};d.proc.push(s)}return s}d.cond=d.cond||{};return d.cond[c.k]=d.cond[c.k]||{st:'',d:'',n:''}}
/* الحالة الفعلية: done | doing | todo، مع سطر حالة قصير ودليل التلقائي */
function phcState(p,d,c){const r=phcRec(d,c),du=phdDur(d),reg=d.proc.find(x=>x.k==='reg')||{},regOk=reg.st==='done',fmt=t=>ymdAr(t);let st=r.st||'todo',s='',auto=false;
 if(c.k==='qual'||c.k==='topic'){if(!r.st&&regOk){st='done';auto=true;s='ثابت بقرار التسجيل'}}
 else if(c.k==='sup'){if(!r.st&&d.sup){st='done';auto=true;s=d.sup}}
 else if(c.k==='pubs'){const L=d.pubs||[],ok=L.filter(x=>x.st==='acc'||x.st==='pub').length,req=+d.pubReq||1;s=ok+' من '+req+' مقبول أو منشور';if(ok>=req){st='done';auto=true}else if(L.length)st='doing'}
 else if(c.k==='fee'){const ay=phAcadYear();if(String(r.n||'').includes(ay)){st='done';s='سُدِّدت رسوم '+ay}else{st='todo';s='رسوم '+ay+' لم تُسجَّل'}}
 else if(c.k==='minT'){auto=true;if(!du){st='todo';s='سجّل تاريخ التسجيل'}else if(du.left<=0){st='done';s='منذ '+fmt(du.min)}else{st='doing';s='يجوز من '+fmt(du.min)+' · بقي '+du.left+' يوماً'}}
 else if(c.k==='maxT'){auto=true;const def=(d.proc.find(x=>x.k==='def')||{}).st==='done';if(def){st='done';s='نوقشت الرسالة في المدة'}else if(!du||!du.max){st='todo';s='سجّل تاريخ التسجيل'}else{st=du.maxLeft<0?'todo':'doing';s=(du.maxLeft<0?'انقضت المدة ':'حتى ')+fmt(du.max)+(du.maxLeft>=0?' · بقي '+Math.round(du.maxLeft/30)+' شهراً':'')}}
 else if(c.k==='draft'){const pc=phdPct(d);if(r.st!=='done'){st=pc>=100?'done':pc>0?'doing':st;s='أُنجز '+pc+'% من الأبواب والفصول'}}
 else if(c.k==='def'&&d.defense&&st!=='done'){s='الموعد '+fmt(new Date(d.defense+'T00:00'))}
 if(!s&&r.d)s=fmt(new Date(r.d+'T00:00'));return {r,st,s,auto}}
phdProc=function(p,d){const L=PHD_CONDS.map(c=>Object.assign({c},phcState(p,d,c))),done=L.filter(x=>x.st==='done'),rest=L.filter(x=>x.st!=='done'),pc=Math.round(done.length*100/L.length);
 const ic2={done:'✅',doing:'🔄',todo:'⬜'};
 const row=x=>`<button type="button" class="phc ${x.st}" data-act="phc_open" data-k="${x.c.k}"><span class="phci">${ic2[x.st]}</span><span class="phct"><b>${esc(x.c.t)}</b><small>${esc(x.s||PHC_G[x.c.g])}${x.r.l||(x.r.f||[]).length?' · 📎':''}</small></span><i class="phca">${esc(x.c.a)}</i></button>`;
 const grp=[...new Set(rest.map(x=>x.c.g))];
 return `<div class="card phconds"><div class="phrow"><b>📜 شروط الحصول على الدكتوراه</b>${d.docs?`<a class="phf" href="${esc(d.docs)}" target="_blank" rel="noopener">📂 الأوراق</a>`:''}</div>
 <div class="phcsum"><span><b>${done.length}</b> من ${L.length} مستوفى</span><span>${rest.length?'بقي '+rest.length:'✓ اكتملت الشروط'}</span></div><div class="phcbar"><i style="width:${pc}%"></i></div>
 ${rest.length?grp.map(g=>`<div class="phcg">${PHC_G[g]}</div>${rest.filter(x=>x.c.g===g).map(row).join('')}`).join(''):''}
 ${done.length?`<div class="phcg">المستوفى (${done.length})</div><div class="phcdone">${done.map(x=>`<button type="button" class="phcchip" data-act="phc_open" data-k="${x.c.k}">✅ ${esc(x.c.t)}${x.r.l||(x.r.f||[]).length?' 📎':''}</button>`).join('')}</div>`:''}
 <p class="spnote" style="margin-top:8px">اضغط أي شرط لتفاصيله ومرفقاته وبيانات إنجازه. المرجع: <a href="${PHD_LAW_SRC}" target="_blank" rel="noopener">دليل الطالب 2024–2025، كلية الحقوق – جامعة القاهرة</a>. نُقلت المواد من نسخة ممسوحة ضوئياً، فتأكد من إدارة الدراسات العليا قبل أي إجراء حاسم.</p></div>
 <div class="card"><b>📌 المواعيد</b>${(p.tasks||[]).slice().sort((a,b)=>(a.date||'9').localeCompare(b.date||'9')).map(t=>tkRow({t,p,c:null,sc:'p:'+p.id})).join('')||'<div class="spnote">لا مواعيد بعد.</div>'}${tkForm('p:'+p.id,TK_TH)}</div>`};
function sheetPhc(k){const p=uniSelP(),d=phdOf(p),c=PHD_CONDS.find(x=>x.k===k);if(!c)return;const X=phcState(p,d,c),r=X.r,F=r.f||[];
 const stB=[['todo','⬜ لم يبدأ'],['doing','🔄 جارٍ'],['done','✅ مستوفى']];
 openSheet(`<div class="hd"><h2>📜 ${esc(c.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card phcd ${X.st}"><div class="phcdh"><span class="phcst">${{done:'✅ مستوفى',doing:'🔄 جارٍ',todo:'⬜ متبقٍ'}[X.st]}</span><i>${esc(c.a)} · ${PHC_G[c.g]}</i></div><p>${esc(c.b)}</p>${X.s?`<small class="muted">${esc(X.s)}</small>`:''}${X.auto?'<small class="muted">تُحسب حالته تلقائياً من بيانات الرسالة.</small>':''}</div>
 <div class="card"><b>بيانات الإنجاز</b>
 ${['minT','maxT'].includes(k)?'':`<label class="l">الحالة</label><div class="seg phcseg">${stB.map(([v,l])=>`<button type="button" class="${(r.st||X.st)===v?'on':''}" data-act="phc_st" data-v="${v}">${l}</button>`).join('')}</div><input type="hidden" id="phc_s" value="${esc(r.st||'')}">`}
 <label class="l">تاريخ الإنجاز</label><input id="phc_d" class="f" type="date" value="${esc(r.d||'')}">
 <label class="l">ملاحظات وبيانات</label><textarea id="phc_n" class="f" rows="3" placeholder="رقم القرار، والجهة، والدرجة، وما تحتاج تذكّره">${esc(r.n||'')}</textarea>
 <label class="l">رابط (درايف أو غيره)</label><input id="phc_l" class="f" type="url" dir="ltr" value="${esc(r.l||'')}" placeholder="https://"></div>
 <div class="card"><div class="phrow"><b>📎 المرفقات</b><button type="button" class="btn g" data-act="phc_up" ${S.phcBusy?'disabled':''}>${S.phcBusy?'⏳ يُرفع…':'＋ أرفق ملفاً'}</button></div>
 ${F.length?F.map((f,i)=>`<div class="phcf"><button type="button" class="lnk" data-act="phc_fo" data-i="${i}">${/pdf$/i.test(f.p)?'📄':'🖼'} ${esc(f.n||'ملف')}</button><button type="button" class="ib" data-act="phc_fx" data-i="${i}" aria-label="أزل المرفق">${ic('x')}</button></div>`).join(''):(r.l?'':'<small class="muted">صورة القرار أو الإيصال أو الشهادة، أو ملف PDF.</small>')}${r.l?`<div class="phcf"><a class="lnk" href="${esc(r.l)}" target="_blank" rel="noopener">🔗 فتح الرابط</a></div>`:''}
 <input type="file" id="phc_file" accept="image/*,application/pdf" hidden></div>
 <button class="btn w" style="margin-top:4px" data-act="phc_save" data-k="${k}">حفظ</button>`);
 S.phcK=k;const fi=$('#phc_file');if(fi)fi.onchange=()=>{const f=fi.files&&fi.files[0];fi.value='';if(f)phcUpload(k,f)}}
function phcKeep(){const k=S.phcK;if(!k)return;const p=uniSelP(),d=phdOf(p),c=PHD_CONDS.find(x=>x.k===k),r=phcRec(d,c);const v=id=>{const e=$(id);return e?e.value.trim():null};
 const s=v('#phc_s');if(s!==null&&s!=='')r.st=s;const dd=v('#phc_d');if(dd!==null)r.d=dd;const n=v('#phc_n');if(n!==null)r.n=n;const l=v('#phc_l');if(l!==null)r.l=l}
async function phcUpload(k,f){if(!sb||!user){toast('سجّل الدخول أولاً');return}if(f.size>20*1024*1024){toast('الملف أكبر من 20 ميغابايت');return}
 phcKeep();S.phcBusy=1;sheetPhc(k);const ext=(f.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||'bin',path=`${user.id}/phd/${k}-${Date.now().toString(36)}.${ext}`;
 try{const {error}=await sb.storage.from('media').upload(path,f,{contentType:f.type||undefined,upsert:false,cacheControl:'31536000'});if(error)throw new Error(error.message);
  const d=phdOf(uniSelP()),r=phcRec(d,PHD_CONDS.find(x=>x.k===k));r.f=r.f||[];r.f.push({p:path,n:f.name.slice(0,80),t:Date.now()});await prefsSave();toast('✓ أُرفق الملف')}
 catch(e){toast('تعذّر رفع الملف: '+(e.message||e))}S.phcBusy=0;if(S.phcK===k&&$('#sheet .hd'))sheetPhc(k);render()}
Object.assign(A,{
 phc_open:d=>sheetPhc(d.k),
 phc_st:d=>{const h=$('#phc_s');if(h)h.value=d.v;document.querySelectorAll('#sheet .phcseg button').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))},
 phc_up:()=>{const f=$('#phc_file');if(f)f.click()},
 phc_fo:async d=>{const r=phcRec(phdOf(uniSelP()),PHD_CONDS.find(x=>x.k===S.phcK)),f=(r.f||[])[+d.i];if(!f)return;const w=window.open('','_blank');try{const {data,error}=await sb.storage.from('media').createSignedUrl(f.p,900);if(error)throw error;if(w)w.location=data.signedUrl;else location.href=data.signedUrl}catch(e){if(w)w.close();toast('تعذّر فتح الملف')}},
 phc_fx:d=>{if(!confirm('إزالة هذا المرفق من الشرط؟ يبقى الملف محفوظاً في نسختك.'))return;phcKeep();const r=phcRec(phdOf(uniSelP()),PHD_CONDS.find(x=>x.k===S.phcK));(r.f||[]).splice(+d.i,1);prefsSave();sheetPhc(S.phcK)},
 phc_save:d=>{phcKeep();prefsSave();closeSheet();render();toast('حُفظ ✓')}});
{const _c=closeSheet;closeSheet=function(){S.phcK='';return _c.apply(this,arguments)}}
/* اسم الصفحة في شريط الدكتوراه */
try{const m=PHD_MAP.find(x=>x[0]==='pproc');if(m){m[1]='📜';m[2]='الشروط والمواعيد'}}catch(e){}
