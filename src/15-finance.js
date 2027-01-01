/* ---------- الإدارة المالية: إدارة الشؤون المالية (v2.09 · المرحلة الأولى) ---------- */
const FIN={tx:[],ob:[],loaded:false,loading:false,mo:'',ent:'',pv:null,sec:'dash'};
const FIN_ENTS=[{id:'me',n:'مصاريفي الشخصية',e:'👤',k:'شخصي|مصاريفي|لي'},{id:'h1',n:'الزوجة الأولى (أم فاطمة)',e:'🏠',k:'البيت الأول|البيت الاول|بيت أم فاطمة|بيت ام فاطمة|أم فاطمة|ام فاطمة|فاطمة|الزوجة الأولى|الزوجة الاولى'},{id:'h2',n:'الزوجة الثانية (أم عبدالله)',e:'🏡',k:'البيت الثاني|بيت أم عبدالله|بيت ام عبدالله|أم عبدالله|ام عبدالله|ام عبد الله|أم عبد الله|عبدالله|الزوجة الثانية'}];
const FIN_OUT=[['طعام ومطاعم','🍽','مطعم مطاعم غداء عشاء فطور قهوة كافيه كوفي طلبات talabat deliveroo ستاربكس مكدونالدز برجر بيتزا شاورما وجبة'],
 ['بقالة وسوبرماركت','🛒','بقالة سوبرماركت سوبر كارفور لولو تموينات خضار فواكه لحم دجاج خبز حليب مقاضي'],
 ['السيارة','🚙','سيارة السيارة سيارتي غسيل إطارات اطارات تواير زيت كراج تأمين مخالفة ملكية'],
 ['وقود ومواصلات','🚗','بنزين وقود ادنوك adnoc سالك تاكسي اوبر أوبر كريم careem باركينج مواقف دارب'],
 ['كهرباء وماء','⚡','كهرباء ماء مياه طاقة taqa addc aadc أبوظبي للتوزيع العين للتوزيع تبريد مركزي تكييف'],
 ['اتصالات وإنترنت','📱','اتصالات etisalat دو du انترنت إنترنت جوال هاتف باقة شريحة واي فاي رصيد مكالمات شحن'],
 ['غاز','🔥','غاز اسطوانة أسطوانة'],
 ['رسوم ومعاملات','🏛','إقامة اقامة تأشيرة تاشيرة هوية جواز تصديق معاملة تسهيل تم tamm محكمة'],
 ['فواتير وخدمات','💡','فاتورة خدمة خدمات بلدية رسوم'],
 ['سكن وإيجار','🏘','إيجار ايجار سكن عقار'],
 ['أثاث وأجهزة منزلية','🛋','أثاث اثاث كنب سرير خزانة ثلاجة غسالة تلفزيون ستائر سجاد ايكيا ikea مفروشات'],
 ['تعليم','🎓','رسوم جامعة مدرسة كتب كتاب دورة تدريب دراسة'],
 ['صحة','🩺','صيدلية دواء طبيب مستشفى عيادة تحاليل أسنان'],
 ['ملابس وتسوق','🛍','ملابس أحذية احذية أمازون امازون نون تسوق عطر'],
 ['عناية شخصية','🧴','حلاق حلاقة صالون سبا عناية'],
 ['هدايا ومناسبات','🎁','هدية هدايا عيدية عيادي مناسبة عرس حفلة ضيافة ورد'],
 ['أبناء وأسرة','👨‍👩‍👧','أولاد اولاد بنات مصروف حضانة ألعاب العاب'],
 ['اشتراكات','🔁','اشتراك نتفليكس netflix سبوتيفاي spotify icloud آيكلاود جوجل google كلود claude chatgpt سحابة يوتيوب'],
 ['صدقات وزكاة','🤲','صدقة زكاة تبرع'],
 ['ترفيه وسفر','🧳','ترفيه سينما ملاهي مهرجان festival فعالية معرض نادي نزهة رحلة سفر طيران فندق تذكرة حجز booking'],
 ['صيانة وإصلاحات','🔧','صيانة سباك كهربائي نجار إصلاح اصلاح تصليح مكيف فني دهان'],
 ['عمالة منزلية','🧹','خادمة الخادمة عاملة العاملة سائق السائق شغالة مربية'],
 ['أقساط وتمويل','🏦','قسط أقساط اقساط قرض تمويل دين تمارا tamara صكوك'],
 ['أخرى','📦','']];
const FIN_IN=[['راتب','💼','راتب معاش'],['دخل إضافي','💰','دخل مكافأة أرباح عمولة إيجار محاضرة استشارة'],['أخرى','📦','']];
const FIN_OBK={bill:['فاتورة','💡'],rent:['إيجار','🏘'],chq:['شيك','🧾'],loan:['قسط أو دين','🏦'],sub:['اشتراك','🔁'],ess:['مصروف أساسي','🛒'],other:['أخرى','📌']};
const FIN_FRQ={monthly:'شهرياً',yearly:'سنوياً',weekly:'أسبوعياً',once:'مرة واحدة'};
/* 3.23 (رأي يحيى 30 ديسمبر): «ترفيه وفعاليات» و«نزهة وسفر» بند واحد «ترفيه وسفر». الحركات القديمة تُقرأ بالاسم الجديد */
const FIN_CAT_OLD={'سفر':'ترفيه وسفر','نزهة وسفر':'ترفيه وسفر','ترفيه وفعاليات':'ترفيه وسفر'},finCatN=c=>FIN_CAT_OLD[c]||c;
const finSet=()=>{PREFS.fin=PREFS.fin||{};const f=PREFS.fin;f.ents=f.ents&&f.ents.length?f.ents:FIN_ENTS.map(x=>({...x}));if(!f.entV){f.ents.forEach(e=>{const d=FIN_ENTS.find(x=>x.id===e.id);if(d){if(['البيت الأول','البيت الثاني'].includes(e.n))e.n=d.n;e.k=d.k}});f.entV=1}f.bud=f.bud||{};f.cur=f.cur||'AED';f.acc=f.acc||[];f.rem=f.rem||{days:3,auto:false,push:false,cal:''};if((f.catV||0)<2){f.catV=2;for(const k in f.bud){const p=k.lastIndexOf('|'),n=finCatN(k.slice(p+1));if(p>=0&&n!==k.slice(p+1)){const nk=k.slice(0,p+1)+n;f.bud[nk]=(+f.bud[nk]||0)+(+f.bud[k]||0);delete f.bud[k]}}for(const k in (f.learn||{}))f.learn[k]=finCatN(f.learn[k]);(f.occ||[]).forEach(x=>{if(x)x.cat=finCatN(x.cat)});for(const k in (f.hide||{}))f.hide[k]=[...new Set(f.hide[k].map(finCatN))]}if(f.cats&&f.cats.length&&!FIN.catsOK){FIN.catsOK=1;finCatsSync()}return f};
const finEnt=id=>(finSet().ents.find(e=>e.id===id)||{n:'غير محدد',e:'•'});
const finCatE=(c,k)=>((k==='in'?FIN_IN:FIN_OUT).find(x=>x[0]===c)||['','📦'])[1];
const finCalKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
/* 2.52: الشهر المالي دورة من الراتب إلى الراتب (اختيار يحيى). تبدأ دورة راتب الشهر يوم نزوله الفعلي إن سُجّل مبكراً، وإلا يومه الثابت (28) */
const finCycOn=()=>{const f=(PREFS.fin||{}),sl=f.sal;return !!(sl&&sl.net>0&&sl.cyc!==false)};
function finCycStart(k){const sl=(PREFS.fin||{}).sal||{},g=(sl.got||{})[k];if(g)return new Date(g).setHours(0,0,0,0);const [y,m]=k.split('-').map(Number),last=new Date(y,m,0).getDate();return new Date(y,m-1,Math.min(+sl.day||28,last),0,0,0).getTime()}
const finMoKey=t=>{const k=finCalKey(t);if(!finCycOn())return k;return t>=finCycStart(k)?k:finMoShift(k,-1)};
const finMoName=k=>{const [y,m]=k.split('-').map(Number);return ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][m-1]+' '+y};
const finMoShift=(k,n)=>{const [y,m]=k.split('-').map(Number);const d=new Date(y,m-1+n,1);return finCalKey(d.getTime())};
const finFmt=(n,c)=>{const v=Math.round((+n||0)*100)/100,t=Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:Math.abs(v)>=1000?0:2});return (v<0?'\u2066\u2212'+t+'\u2069':t)+' '+((c||finSet().cur)==='AED'?'د.إ':(c||finSet().cur))};
const finAmt=(n,k,c)=>`<bdi dir="ltr">${k==='in'?'+':'−'}${(Math.round((+n||0)*100)/100).toLocaleString('en-US',{maximumFractionDigits:2})}</bdi> ${(c||finSet().cur)==='AED'?'د.إ':(c||finSet().cur)}`;
const finDay=t=>new Date(t).toLocaleDateString('ar-AE-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});
const finUid=()=>'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const finDigits=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/٬/g,',').replace(/^(\s*\d+)[,،](\d{1,2})(\s*)$/,'$1.$2$3');
/* القسط مع القروض أياً كان موضوعه (قاعدة يحيى 29 ديسمبر 2026)، عدا أقساط الدراسة */
const finInst=t=>/(^|\s)(ال)?(قسط|أقساط|اقساط|قرض)(\s|$)/.test(t)&&!/مدرس|جامع|دراس/.test(t)&&FIN_OUT.some(x=>x[0]==='أقساط وتمويل');
function finParse(raw){let s=finDigits(raw).trim();if(!s)return null;
 const m=s.match(/(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?/);if(!m)return {err:'اكتب المبلغ مع الوصف، مثل: بنزين 120'};
 const amount=parseFloat(m[1].replace(/,/g,'')+(m[2]?'.'+m[2]:''));let rest=(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length));const cur=FX_RE.test(rest)?'USD':'';rest=rest.replace(FX_REG,' ').replace(/درهم|دراهم|د\.إ|aed|AED/g,' ');
 const low=' '+rest.toLowerCase()+' ';const kind=/راتب|معاش|دخل|استلمت|إيداع|ايداع|مكافأة|مكافاة|أرباح/.test(low)?'in':'out';
 let ts=Date.now();if(/أمس|امس/.test(low)){ts-=864e5;rest=rest.replace(/أمس|امس/,' ')}
 const F=finSet();let ent=FIN.lastEnt||F.ents[0].id;{const al=[];F.ents.forEach(e=>{[e.n,finEntS(e)].concat(String(e.k||'').split('|')).forEach(w=>{w=String(w||'').trim();if(w.length>1)al.push([w,e.id])})});al.sort((a,b)=>b[0].length-a[0].length);for(const [w,id] of al){if(low.includes(' '+w.toLowerCase())||low.includes(w.toLowerCase()+' ')&&w.length>3){ent=id;rest=rest.replace(w,' ');break}}}
 const L=kind==='in'?FIN_IN:FIN_OUT;let cat='أخرى';for(const [c,,kw] of L){if(kw&&kw.split(' ').some(w=>w&&low.includes(w.toLowerCase()))){cat=c;break}}if(kind==='out'&&finInst(low))cat='أقساط وتمويل';
 const note=rest.replace(/\s+/g,' ').trim().replace(/^لل/,'ال').replace(/^ل(?=[^ل])/,'');const lr=(F.learn||{})[finKeyOf({note})];if(lr&&L.some(x=>x[0]===lr))cat=lr;
 let mem='';for(const m of (F.mem||[])){if(m.n&&m.n.length>1&&(' '+low+' ').includes(m.n.toLowerCase())){mem=m.id;ent=m.ent;if((m.r==='maid'||m.r==='drv')&&cat==='أخرى')cat='عمالة منزلية';break}}
 return {amount:finAed(amount,cur),kind,cat,ent,ts,note,mem,...(cur?{fx:{c:cur,a:amount}}:{})}}
async function finLoad(force){if(!VAULT.open||!cloud||!user||FIN.loading)return;if(FIN.loaded&&!force)return;FIN.loading=true;
 try{const since=Date.now()-400*864e5;const [a,b]=await Promise.all([sb.from('fin_tx').select('*').gte('ts',since).order('ts',{ascending:false}).limit(5000),sb.from('fin_ob').select('*')]);
  if(a.error||b.error)throw (a.error||b.error);FIN.tx=(a.data||[]).map(r=>({...r,cat:finCatN(r.cat),amount:+r.amount}));FIN.ob=(b.data||[]).map(r=>({...r,cat:finCatN(r.cat),amount:+r.amount}));FIN.loaded=true;setTimeout(finAfterLoad,300);if(FIN.after){const f=FIN.after;FIN.after='';setTimeout(()=>{if(S.tab==='fin'&&A[f])A[f]({})},350)}}
 catch(e){toast('تعذّر تحميل البيانات المالية: '+(e.message||e))}FIN.loading=false;if(S.tab==='fin')render()}
async function finPut(tb,r){if(r.cat)r.cat=finCatN(r.cat);r.updated=Date.now();r.user_id=user.id;const {error}=await sb.from(tb).upsert(r);if(error){toast('تعذّر الحفظ: '+error.message);return false}return true}
async function finDel(tb,id){const {error}=await sb.from(tb).delete().eq('id',id);if(error){toast('تعذّر الحذف: '+error.message);return false}return true}
function finAdv(o){const d=new Date(o.due);if(o.freq==='monthly')d.setMonth(d.getMonth()+1);else if(o.freq==='yearly')d.setFullYear(d.getFullYear()+1);else if(o.freq==='weekly')d.setDate(d.getDate()+7);else return null;return d.getTime()}
function finScope(L){return FIN.ent?L.filter(x=>x.ent===FIN.ent):L}
function vFin(){
 if(!VAULT.open)return `<div class="emp" style="margin-top:18px"><div class="emi">🔒</div><b>الإدارة المالية مقفلة</b><p>بياناتك المالية لا تُحمَّل ولا تظهر إلا بعد فتحها برمزك السري، وتُقفل تلقائياً بعد خمس دقائق من عدم الاستعمال.</p><button class="btn ai" data-act="vault_open">🔓 افتح بالرمز</button></div>`;
 if(!FIN.loaded){finLoad();return `<div class="skl">${'<div class="sk"><i class="a"></i><i class="b"></i><i class="c"></i></div>'.repeat(3)}</div>`}
 const F=finSet();if(!FIN.mo)FIN.mo=finMoKey(Date.now());const mo=FIN.mo,pm=finMoShift(mo,-1),sec=FIN.sec||'dash';
 const isCur=mo===finMoKey(Date.now());const AL=finAlerts(),nb=AL.filter(x=>x.k!=='b').length;
 const head=`<div class="fnhd">${sec==='dash'||sec==='tx'?`<button class="shqb" data-act="fn_mo" data-n="1" aria-label="الشهر التالي" ${isCur?'disabled':''}>›</button><b>${typeof finCycName==='function'?finCycName(mo):finMoName(mo)}</b><button class="shqb" data-act="fn_mo" data-n="-1" aria-label="الشهر السابق">‹</button>`:`${sec==='acc'&&!finBar().includes('acc')?`<button class="shqb" data-act="fn_sec" data-s="tools" aria-label="الأدوات">›</button>`:''}<b style="text-align:right">${{acc:'حساباتي',tools:'الأدوات'}[sec]}</b>`}<span style="flex:1"></span><button class="shqb fbell" data-act="fn_bell" aria-label="التنبيهات">🔔${nb?`<i>${nb}</i>`:''}</button><button class="shqb" data-act="fn_set" aria-label="الإعداد">⚙</button><button class="shqb" data-act="vault_lock" aria-label="اقفل">🔒</button></div>
 ${finBarHTML(sec)}${finMapStrip(sec)}
 ${sec==='acc'?'':`<div class="scroll fnent"><button class="chip ${!FIN.ent?'on':''}" data-act="fn_ent" data-e="">الكل</button>${F.ents.map(e=>`<button class="chip ${FIN.ent===e.id?'on':''}" data-act="fn_ent" data-e="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>`}
 <input type="file" id="fn_rc" accept="image/*" hidden><input type="file" id="fn_obx" accept="image/*" hidden><input type="file" id="fn_st" accept=".pdf,.csv,.xlsx,.xls,image/*" hidden>`;
 if(sec==='acc')return head+finAccHTML();
 if(sec==='tools')return head+finTools()+finInsHTML();
 const inMo=(x,k)=>finMoKey(x.ts)===k;const T=finScope(FIN.tx),M=T.filter(x=>inMo(x,mo)),P=T.filter(x=>inMo(x,pm));
 if(sec==='tx'){const days={};M.slice().sort((a,b)=>b.ts-a.ts).forEach(x=>{const k=new Date(x.ts).toDateString();(days[k]=days[k]||[]).push(x)});
  return head+`<button type="button" class="card fninvl" data-act="fn_inv"><span>🧾</span><b>أرشيف الفواتير</b><small>نسخ واضحة للضمان والمطالبات</small><i>›</i></button><div class="sec"><span>🧾 حركات ${finMoName(mo)}</span><small class="muted">${M.length}</small></div>
  ${M.length?Object.entries(days).map(([k,L])=>`<div class="fnday"><div class="fdh">${finDay(L[0].ts)}<small>${finFmt(L.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0))}</small></div>${L.map(finTxRow).join('')}</div>`).join(''):`<div class="emp"><div class="emi">🧾</div><b>لا حركات في ${finMoName(mo)}</b><p>سجّل من «الرئيسية» بنقرة على البند ثم المبلغ.</p></div>`}`}
 const sum=(L,k)=>L.filter(x=>x.kind===k).reduce((a,x)=>a+x.amount,0);const out=sum(M,'out'),inc=sum(M,'in'),pout=sum(P,'out');
 const dPct=pout?Math.round((out-pout)*100/pout):null;
 const byCat={};M.filter(x=>x.kind==='out').forEach(x=>{byCat[x.cat]=(byCat[x.cat]||0)+x.amount});
 const budOf=c=>FIN.ent?(+F.bud[FIN.ent+'|'+c]||0):F.ents.reduce((a,e)=>a+(+F.bud[e.id+'|'+c]||0),0);
 const cats=FIN_OUT.map(x=>x[0]).filter(c=>byCat[c]||budOf(c));
 const ob=finScope(FIN.ob).filter(finDated).sort((a,b)=>a.due-b.due),soon=ob.filter(o=>o.due<=Date.now()+30*864e5&&!obCov(o)).slice(0,5);
 const pv=FIN.pv,recent=M.slice().sort((a,b)=>b.ts-a.ts).slice(0,4);
 return head+`${isCur&&typeof finSalCard==='function'?finSalCard():''}${isCur?finHero():''}${finDashGrid()}
 ${pv?`<div class="card fnpv"><div class="fnpva"><b class="${pv.kind==='in'?'in':''}">${finAmt(pv.amount,pv.kind)}</b><small>${esc(pv.note||'')}</small></div>
  <div class="two"><div><label class="l">النوع</label><select id="pv_k" class="f"><option value="out" ${pv.kind==='out'?'selected':''}>مصروف</option><option value="in" ${pv.kind==='in'?'selected':''}>دخل</option></select></div><div><label class="l">لمن</label><select id="pv_e" class="f">${F.ents.map(e=>`<option value="${e.id}" ${pv.ent===e.id?'selected':''}>${e.e} ${esc(finEntS(e))}</option>`).join('')}</select></div></div>
  <label class="l">البند</label><div class="chips fncat">${(pv.kind==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<button type="button" class="chip ${pv.cat===c?'on':''}" data-act="pv_cat" data-c="${esc(c)}">${e} ${esc(c)}</button>`).join('')}</div>
  <div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:2" data-act="pv_save">✓ احفظ</button><button class="btn g" style="flex:1" data-act="pv_x">إلغاء</button></div></div>`:''}
 ${finRevHTML()}

 ${!isCur&&AL.length?`<div class="sec"><span>🔔 تنبيهات</span>${AL.length>3?`<a data-act="fn_bell">الكل (${AL.length})</a>`:''}</div><div class="card falc">${AL.slice(0,3).map(finAlRow).join('')}</div>`:''}
 ${soon.length?`<div class="card fnob" data-sdfk="fin:ob" data-sdfd="0">${finObHead(soon,ob)}${soon.map(o=>{const d=Math.ceil((o.due-Date.now())/864e5);return `<div class="fo ${d<0?'late':d<=o.remind?'near':''}"><span class="foi">${(FIN_OBK[o.kind]||FIN_OBK.other)[1]}</span><span class="fot" data-act="fn_ob_ed" data-id="${o.id}"><b>${esc(o.title)}</b><small>${d<0?'متأخر '+(-d)+' يوماً':d===0?'اليوم':d===1?'غداً':'بعد '+d+' أيام'}${o.meta&&o.meta.min?' · الحد الأدنى '+finFmt(o.meta.min):''} · ${finEnt(o.ent).e} ${esc(finEntS(finEnt(o.ent)))}${o.meta&&o.meta.cal?' · 📅':''}</small></span><span class="foa"><b>${finFmt(o.amount,o.cur)}</b><span><button class="tbp" data-act="fn_ob_paid" data-id="${o.id}">✓ دُفع</button>${o.meta&&o.meta.cal?'':`<button class="tbp" data-act="fn_ob_cal" data-id="${o.id}" aria-label="أضف إلى التقويم مع التنبيه">📅</button>`}</span></span></div>`}).join('')}</div>`:`<div class="sec"><span>${finCycOn()?'📅 المدفوعات حتى الراتب القادم':'📅 المدفوعات القادمة'}</span><a data-act="fn_ob_new">＋ التزام</a></div><div class="spnote">${ob.length?'لا مدفوعات خلال الثلاثين يوماً القادمة.':'أضف إيجارك وفواتيرك وأقساطك ومصروفاتك الأساسية، لينبّهك التطبيق قبل مواعيدها.'}</div>`}

 <div class="sec"><span>🎯 الميزانية حسب البند</span><a data-act="fn_bud">${cats.length?'تعديل':'حدّد ميزانيتك'}</a></div>
 ${cats.length?`<div class="card fnbud">${cats.sort((a,b)=>(byCat[b]||0)-(byCat[a]||0)).map(c=>{const s=byCat[c]||0,b=budOf(c),p=b?Math.min(100,Math.round(s*100/b)):0;return `<button class="fb" data-act="fn_cat" data-c="${esc(c)}"><span class="fbt"><span>${finCatE(c)} ${esc(c)}</span><span><b>${finFmt(s)}</b>${b?` <small>من ${finFmt(b)}</small>`:''}</span></span>${b?`<i class="fbar ${s>=b?'r':s>=b*.8?'y':''}"><i style="width:${p}%"></i></i>`:''}</button>`}).join('')}</div>`:'<div class="spnote">لا مصروفات في هذا الشهر بعد.</div>'}
 <div class="sec"><span>📊 ${finCycOn()?'ملخص الدورة':'ملخص الشهر'}</span></div>${finSumTiles(out,inc,dPct,pm)}
 ${S.aiOn&&M.length>=5?`<button class="card fnai" data-act="adv_month"><span>🤖</span><span><b>قراءة ذكية لشهرك</b><small>أين ذهب المال، وما الذي يمكن توفيره، وما يستحق الانتباه</small></span></button>`:''}
 ${recent.length?`<div class="sec"><span>🧾 آخر الحركات</span><a data-act="fn_sec" data-s="tx">الكل (${M.length})</a></div>${recent.map(finTxRow).join('')}`:''}`}
function finSafe(inc,out){const now=new Date(),end=new Date(now.getFullYear(),now.getMonth()+1,0,23,59).getTime(),left=Math.max(1,Math.ceil((end-now)/864e5));
 const due=finScope(FIN.ob).filter(o=>finDated(o)&&o.due<=end).reduce((a,o)=>a+o.amount,0);if(!inc)return '';const v=inc-out-due;
 return `<div class="card fsafe ${v<0?'neg':''}"><div><small>المتاح للصرف حتى آخر الشهر</small><b>${finFmt(v)}</b></div><div><small>في اليوم تقريباً</small><b>${v>0?finFmt(v/left):'—'}</b></div><p>الدخل ${finFmt(inc)} − المصروف ${finFmt(out)} − المستحق قبل آخر الشهر ${finFmt(due)}</p></div>`}
function finFreq(){const g={},cut=Date.now()-90*864e5;finScope(FIN.tx).forEach(x=>{if(x.kind!=='out'||x.ts<cut||!x.note)return;const k=x.cat+'|'+x.note.trim()+'|'+x.amount;(g[k]=g[k]||{x,n:0}).n++});return Object.values(g).filter(v=>v.n>=2).sort((a,b)=>b.n-a.n).slice(0,5).map(v=>v.x)}
function finTxRow(x){const a=x.meta&&x.meta.acc&&finAcc(x.meta.acc);return `<button class="ft" data-act="fn_tx" data-id="${x.id}">${a?finLogo(a,34):`<span class="fti">${finCatE(x.cat,x.kind)}</span>`}<span class="ftt"><b>${esc(x.note||x.cat)}</b><small>${esc(x.cat)} · ${finEnt(x.ent).e} ${esc(finEntS(finEnt(x.ent)))}${x.meta&&x.meta.mem&&finMem(x.meta.mem)?' · '+finRel(finMem(x.meta.mem))[1]+' '+esc(finMem(x.meta.mem).n):''}</small></span><b class="fta ${x.kind==='in'?'in':''}">${finAmt(x.amount,x.kind,x.cur)}</b></button>`}
function finGrid(){const c={},cut=Date.now()-90*864e5;FIN.tx.forEach(x=>{if(x.kind==='out'&&x.ts>cut)c[x.cat]=(c[x.cat]||0)+1});
 const L=finOutFor(FIN.ent).map((x,i)=>[x,i]).sort((a,b)=>(a[0][0]==='أخرى')-(b[0][0]==='أخرى')||(c[b[0][0]]||0)-(c[a[0][0]]||0)||a[1]-b[1]).map(([x])=>x);
 return `<div class="fngrid">${L.map(([n,e])=>`<button type="button" class="fgt" data-act="fn_add" data-c="${esc(n)}" data-k="out"><span>${e}</span><small>${esc(n.split(' و')[0])}</small></button>`).join('')}<button type="button" class="fgt in" data-act="fn_add" data-c="راتب" data-k="in"><span>💼</span><small>دخل</small></button><button type="button" class="fgt cam" data-act="rc_pick"><span>📷</span><small>إيصال</small></button></div>
 ${finOccRow()}${(()=>{const Q=finFreq();return Q.length?`<div class="scroll fnrep">${Q.map(x=>`<button type="button" class="chip" data-act="fn_again" data-id="${x.id}">${finCatE(x.cat)} ${esc(x.note)} <b><bdi dir="ltr">${x.amount}</bdi></b></button>`).join('')}</div>`:''})()}
`}
function sheetFinAdd(cat,kind,pre){pre=pre||{};const F=finSet(),ent=pre.ent||FIN.ent||FIN.lastEnt||F.ents[0].id;const PA=finPayAccs();
 const la=FIN.lastAcc&&FIN.lastAcc[ent];const acc=pre.acc||(la&&PA.some(a=>a.id===la)?la:'')||(F.sal&&PA.some(a=>a.id===F.sal.acc)&&ent==='me'?F.sal.acc:'')||((PA.find(a=>a.ent===ent&&!finOwe(a))||PA.find(a=>!finOwe(a))||{}).id)||'';FIN.add={cat,kind,ent,day:0,acc,mem:pre.mem||'',occ:pre.occ||''};
 const L=kind==='in'?FIN_IN:FIN_OUT;const pd=pre.date&&pre.date!==new Date().toISOString().slice(0,10)?pre.date:'';
 openSheet(`<div class="hd"><h2>${finCatE(cat,kind)} ${esc(cat)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fnamt ${kind==='in'?'in':''}"><input id="fa_a" inputmode="decimal" enterkeyhint="done" autocomplete="off" placeholder="0" aria-label="المبلغ" value="${pre.amount||''}">${cuBtn('fa')}</div>
 ${kind==='in'?`<div class="chips fqin">${L.map(([c,e])=>`<button type="button" class="chip ${c===cat?'on':''}" data-act="fa_cat" data-c="${esc(c)}">${e} ${esc(c)}</button>`).join('')}</div>`:''}
 <div class="fqpk">
  <button type="button" class="fqrow" data-act="fa_pick" data-k="ent" aria-expanded="false"><span class="fqk">${kind==='in'?'لـ':'لـ'}</span><span class="fqv" id="fa_ev">${finFaEnt(ent)}</span><span class="fqc">⌄</span></button>
  <div class="fqpan" id="fa_pp_ent" hidden></div>
  <button type="button" class="fqrow" data-act="fa_pick" data-k="mem" id="fa_mr" aria-expanded="false" ${finMems().some(m=>m.ent===ent)?'':'hidden'}><span class="fqk">الفرد</span><span class="fqv" id="fa_mv">${finFaMem(pre.mem||'')}</span><span class="fqc">⌄</span></button>
  <div class="fqpan" id="fa_pp_mem" hidden></div>
  <button type="button" class="fqrow" data-act="fa_pick" data-k="acc" aria-expanded="false"><span class="fqk">${kind==='in'?'إلى':'من'}</span><span class="fqv" id="fa_av">${finFaAcc(acc)}</span><span class="fqc">⌄</span></button>
  <div class="fqpan" id="fa_pp_acc" hidden></div>
  <div class="fqrow fqdr"><span class="fqk">متى</span><span class="fqseg" id="fa_d"><button type="button" class="chip ${pd?'':'on'}" data-act="fa_day" data-d="0">اليوم</button><button type="button" class="chip" data-act="fa_day" data-d="1">أمس</button><button type="button" class="chip" data-act="fa_day" data-d="2">قبل يومين</button></span><label class="fqdt" title="تاريخ آخر">📅<input type="date" id="fa_dt" aria-label="تاريخ آخر" value="${pd}"></label></div>
  <label class="fqrow fqnr"><span class="fqk">ملاحظة</span><input id="fa_n" placeholder="اختياري" autocomplete="off" value="${esc(pre.note||'')}"></label>
 </div>
 <button class="btn w fasave" data-act="fa_save">✓ سجّل</button>`);
 const i=$('#fa_a');if(i){i.focus();i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();A.fa_save()}})}
 const dt=$('#fa_dt');if(dt)dt.addEventListener('change',()=>{FIN.add&&(FIN.add.day=0);document.querySelectorAll('#fa_d .chip').forEach(b=>b.classList.toggle('on',false));dt.parentNode.classList.toggle('on',!!dt.value)});if(pd&&dt)dt.parentNode.classList.add('on')}
function finFaEnt(id){const e=finEnt(id)||finSet().ents[0];return `<i>${e.e}</i> ${esc(id==='me'?e.n:finEntS(e))}`}
function finFaMem(id){if(!id)return '<i>🏠</i> البيت كله';const m=finMem(id);return m?`<i>${finRel(m)[1]}</i> ${esc(m.n)}`:'<i>🏠</i> البيت كله'}
function finFaAcc(id){const a=id&&finAcc(id);return a?`${finLogo(a,22)} ${finAccShort(a)}`:'<i>💵</i> نقداً'}
function finFaPanel(k){const ad=FIN.add;if(!ad)return '';const F=finSet();
 if(k==='ent')return F.ents.map(e=>`<button type="button" class="fqopt ${e.id===ad.ent?'on':''}" data-act="fa_set" data-k="ent" data-v="${e.id}"><i>${e.e}</i><span class="fqn">${esc(e.id==='me'?e.n:finEntS(e))}</span></button>`).join('');
 if(k==='mem'){const L=finMems().filter(m=>m.ent===ad.ent);return `<button type="button" class="fqopt ${!ad.mem?'on':''}" data-act="fa_set" data-k="mem" data-v=""><i>🏠</i><span class="fqn">البيت كله</span></button>`+L.map(m=>`<button type="button" class="fqopt ${ad.mem===m.id?'on':''}" data-act="fa_set" data-k="mem" data-v="${m.id}"><i>${finRel(m)[1]}</i><span class="fqn">${esc(m.n)}</span></button>`).join('')}
 const PA=finPayAccs();const mine=a=>a.ent===ad.ent?0:1;let h='';
 FIN_PAYG.forEach(([t,n])=>{const G=PA.filter(a=>a.t===t).sort((x,y)=>mine(x)-mine(y));if(!G.length)return;h+=`<div class="fqgh">${n}</div>`+G.map(a=>`<button type="button" class="fqopt ${a.id===ad.acc?'on':''}" data-act="fa_set" data-k="acc" data-v="${a.id}">${finLogo(a,26)}<span class="fqn">${finAccShort(a)}</span>${a.ent!=='me'?`<small>${esc(finEntS(finEnt(a.ent)||{n:''}))}</small>`:''}</button>`).join('')});
 return h+`<div class="fqgh">أخرى</div><button type="button" class="fqopt ${!ad.acc?'on':''}" data-act="fa_set" data-k="acc" data-v=""><i>💵</i><span class="fqn">نقداً</span></button>`}
function sheetFinTx(id){const x=FIN.tx.find(t=>t.id===id);if(!x)return;const F=finSet();const d=new Date(x.ts),loc=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 openSheet(`<div class="hd"><h2>${finCatE(x.cat,x.kind)} تعديل الحركة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <div class="two"><div><label class="l">المبلغ</label><div class="cuin"><input id="tx_a" class="f" inputmode="decimal" value="${x.amount}">${cuBtn('tx')}</div></div><div><label class="l">التاريخ</label><input id="tx_d" class="f" type="date" value="${loc}"></div></div>
 <label class="l">الوصف</label><input id="tx_n" class="f" value="${esc(x.note)}">
 <div class="two"><div><label class="l">النوع</label><select id="tx_k" class="f"><option value="out" ${x.kind==='out'?'selected':''}>مصروف</option><option value="in" ${x.kind==='in'?'selected':''}>دخل</option></select></div><div><label class="l">لمن</label><select id="tx_e" class="f">${F.ents.map(e=>`<option value="${e.id}" ${x.ent===e.id?'selected':''}>${e.e} ${esc(finEntS(e))}</option>`).join('')}</select></div></div>${finMems().length?`<label class="l">الفرد</label><select id="tx_mem" class="f"><option value="">🏠 البيت كله</option>${finMems().map(m=>`<option value="${m.id}" ${x.meta&&x.meta.mem===m.id?'selected':''}>${finRel(m)[1]} ${esc(m.n)} · ${esc(finEntS(finEnt(m.ent)))}</option>`).join('')}</select>`:''}${finAccs().length?`<label class="l">الحساب</label><select id="tx_acc" class="f"><option value="">💵 نقداً</option>${finAccs().map(a=>`<option value="${a.id}" ${x.meta&&x.meta.acc===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}
 <label class="l">البند</label><select id="tx_c" class="f">${(x.kind==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<option ${x.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="tx_save" data-id="${id}">✓ احفظ</button><button class="btn g" style="flex:1;color:#e5484d" data-act="tx_del" data-id="${id}">🗑 حذف</button></div></div>`)}
function sheetFinObAll(){const L=finScope(FIN.ob).slice().sort((a,b)=>(b.active-a.active)||a.due-b.due);const tot=L.filter(o=>o.active&&o.freq==='monthly').reduce((a,o)=>a+o.amount,0)+L.filter(o=>o.active&&o.freq==='yearly').reduce((a,o)=>a+o.amount/12,0);
 openSheet(`<div class="hd"><h2>📅 كل الالتزامات</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin-bottom:10px">ما يلتزمك شهرياً تقريباً: <b>${finFmt(tot)}</b> (والسنوي مقسوم على 12).</div><div class="swl">${L.map(o=>`<button class="swr" data-act="fn_ob_ed" data-id="${o.id}" style="${o.active?'':'opacity:.5'}"><span class="swi">${(FIN_OBK[o.kind]||FIN_OBK.other)[1]}</span><span class="swn">${esc(o.title)}<br><small>${o.meta&&o.meta.nodue?'دين بلا موعد':FIN_FRQ[o.freq]} · ${o.active?(o.meta&&o.meta.nodue?'المتبقي '+finFmt(+o.meta.bal||o.amount,o.cur):finDay(o.due)):(o.meta&&o.meta.paused?'موقوف'+(o.meta.since?' منذ '+finMonths(o.meta.since)+' شهراً':''):o.meta&&o.meta.cond?'مشروط':'منتهٍ')}</small></span><small>${finFmt(o.amount,o.cur)}</small></button>`).join('')}</div>`)}
function sheetFinBud(){const F=finSet();const e=FIN.ent||F.ents[0].id;
 openSheet(`<div class="hd"><h2>🎯 الميزانية الشهرية</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin-bottom:8px">حدّد لكل بند حداً شهرياً، واترك الخانة فارغة لما لا تريد له حداً. ينبّهك التطبيق عند 80% وعند التجاوز.</div>
 <label class="l">الجهة</label><select id="bd_e" class="f" data-act-change="1">${F.ents.map(x=>`<option value="${x.id}" ${x.id===e?'selected':''}>${x.e} ${esc(x.n)}</option>`).join('')}</select>
 <div id="bd_l" class="card" style="margin-top:10px">${finOutFor(e).map(([c,em])=>`<div class="kv"><span>${em} ${esc(c)}</span><input class="f bdi" data-c="${esc(c)}" inputmode="decimal" style="width:110px;text-align:center" value="${F.bud[e+'|'+c]||''}" placeholder="—"></div>`).join('')}</div>
 <button class="btn w" style="margin-top:12px" data-act="bud_save">✓ احفظ الميزانية</button>`);
 const sel=$('#bd_e');if(sel)sel.onchange=()=>{FIN.budE=sel.value;document.querySelectorAll('.bdi').forEach(i=>{i.value=F.bud[sel.value+'|'+i.dataset.c]||''})}}
function sheetFinSet(){const F=finSet();
 openSheet(`<div class="hd"><h2>⚙ إعداد الإدارة المالية</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="sec"><span>الجهات</span></div><div class="card">${F.ents.map(e=>`<div class="row" style="gap:6px;margin-bottom:8px"><input class="f fse" data-id="${e.id}" value="${esc(e.e)}" style="width:54px;text-align:center"><input class="f fsn" data-id="${e.id}" value="${esc(e.n)}" style="flex:1"></div>`).join('')}<small class="muted">يظهر في الأزرار ما بين القوسين إن وُجد، مثل: الزوجة الأولى (أم فاطمة) ← أم فاطمة.</small><button class="btn g w" data-act="fs_addent">＋ جهة أخرى</button></div>
 <button class="btn g w" style="margin-top:10px" data-act="fn_mem">👨‍👩‍👧 أفراد كل بيت والعاملات</button><div class="row" style="gap:8px;margin-top:8px"><button class="btn g" style="flex:1" data-act="fn_cats">🏷 البنود</button><button class="btn g" style="flex:1" data-act="fn_cmp">⚖️ مقارنة البيوت</button></div>
 <div class="sec"><span>العملة الأساسية</span></div><select id="fs_cur" class="f">${['AED','SAR','USD','EUR','EGP','KWD','QAR','OMR','BHD'].map(c=>`<option ${F.cur===c?'selected':''}>${c}</option>`).join('')}</select>
 <button class="btn w" style="margin-top:14px" data-act="fs_save">✓ احفظ</button>
 <p class="spnote" style="margin-top:12px">لا يحفظ التطبيق أرقام الحسابات أو البطاقات. والمستشار في المراحل القادمة يحلّل بياناتك ويعرض الخيارات، ولا يغني عن مستشار مالي مرخّص.</p>`)}
function finActs(){Object.assign(A,{fn_txt:()=>{FIN.txt=!FIN.txt;render();if(FIN.txt)setTimeout(()=>{const q=$('#fn_q');q&&q.focus()},30)},
 fn_add:d=>sheetFinAdd(d.c,d.k),
 fa_ent:d=>{if(!FIN.add)return;FIN.add.ent=d.e;FIN.add.mem='';{const m=$('#fa_m');if(m)m.innerHTML=finMemChips(d.e,'','fa_mem')}document.querySelectorAll('#fa_e .chip').forEach(b=>b.classList.toggle('on',b.dataset.e===d.e))},
 fa_pick:(d,el)=>{if(!FIN.add)return;const k=d.k,p=$('#fa_pp_'+k);if(!p)return;const open=p.hidden;document.querySelectorAll('.fqpan').forEach(x=>{x.hidden=true;x.innerHTML=''});document.querySelectorAll('.fqrow[aria-expanded]').forEach(x=>x.setAttribute('aria-expanded','false'));if(open){p.innerHTML=finFaPanel(k);p.hidden=false;el.setAttribute('aria-expanded','true');setTimeout(()=>{const o=p.querySelector('.fqopt.on');(o||p).scrollIntoView({block:'nearest',behavior:'smooth'})},30)}},
 fa_set:d=>{const ad=FIN.add;if(!ad)return;const k=d.k,v=d.v;
  if(k==='ent'){ad.ent=v;ad.mem='';$('#fa_ev').innerHTML=finFaEnt(v);const mr=$('#fa_mr');if(mr)mr.hidden=!finMems().some(m=>m.ent===v);$('#fa_mv').innerHTML=finFaMem('');const la=FIN.lastAcc&&FIN.lastAcc[v];if(la!==undefined&&(la===''||finPayAccs().some(a=>a.id===la))){ad.acc=la;$('#fa_av').innerHTML=finFaAcc(la)}}
  else if(k==='mem'){ad.mem=v;$('#fa_mv').innerHTML=finFaMem(v);const m=finMem(v);if(m&&(m.r==='maid'||m.r==='drv')&&ad.kind==='out'&&ad.cat!=='عمالة منزلية'&&confirm('هل هو راتب أو مصروف للعاملة؟ اختر «موافق» ليُسجَّل في بند «عمالة منزلية»')){ad.cat='عمالة منزلية';const h=$('#sheet .hd h2');if(h)h.textContent=finCatE('عمالة منزلية')+' عمالة منزلية'}}
  else if(k==='acc'){ad.acc=v;$('#fa_av').innerHTML=finFaAcc(v);const a=finAcc(v);if(a&&a.ent&&a.ent!==ad.ent&&finEnt(a.ent)){ad.ent=a.ent;ad.mem='';$('#fa_ev').innerHTML=finFaEnt(a.ent);const mr=$('#fa_mr');if(mr)mr.hidden=!finMems().some(m=>m.ent===a.ent);$('#fa_mv').innerHTML=finFaMem('')}}
  const p=$('#fa_pp_'+k);if(p){p.hidden=true;p.innerHTML=''}document.querySelectorAll('.fqrow[aria-expanded]').forEach(x=>x.setAttribute('aria-expanded','false'));try{navigator.vibrate&&navigator.vibrate(5)}catch(e){}},
 fa_day:d=>{if(!FIN.add)return;FIN.add.day=+d.d;FIN.add.dt='';const x=$('#fa_dt');if(x){x.value='';x.parentNode.classList.remove('on')}document.querySelectorAll('#fa_d .chip').forEach(b=>b.classList.toggle('on',b.dataset.d===d.d))},
 fa_cat:d=>{if(!FIN.add)return;FIN.add.cat=d.c;document.querySelectorAll('.chips [data-act=fa_cat]').forEach(b=>b.classList.toggle('on',b.dataset.c===d.c));const h=$('#sheet .hd h2');if(h)h.textContent=finCatE(d.c,FIN.add.kind)+' '+d.c},
 fa_save:async()=>{const ad=FIN.add;if(!ad)return;const inp=$('#fa_a');const a=parseFloat(finDigits(inp?inp.value:'').replace(/,/g,''));if(!(a>0)){toast('اكتب المبلغ');inp&&inp.focus();return}
  const dt=($('#fa_dt')||{}).value;let ts=Date.now()-ad.day*864e5;if(dt)ts=new Date(dt+'T12:00').getTime();
  const r={id:finUid(),ts,amount:a,cur:finSet().cur,kind:ad.kind,cat:ad.cat,ent:ad.ent,note:(($('#fa_n')||{}).value||'').trim(),src:ad.src||'tap',meta:Object.assign(ad.acc?{acc:ad.acc}:{},ad.occ?{occ:ad.occ}:{},ad.mem?{mem:ad.mem}:{}),created:Date.now()};FIN.lastAcc=FIN.lastAcc||{};FIN.lastAcc[ad.ent]=ad.acc||'';
  const b=$('.fasave');if(b){b.disabled=true;b.textContent='يُسجَّل…'}
  if(await finPut('fin_tx',r)){FIN.tx.unshift(r);FIN.lastEnt=ad.ent;FIN.add=null;FIN.mo=finMoKey(ts);closeSheet();render();toast('سُجّل '+finFmt(r.amount)+' ✓');try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}invAfter(r)}else if(b){b.disabled=false;b.textContent='✓ سجّل'}},
 fn_mo:d=>{FIN.mo=finMoShift(FIN.mo,+d.n);render()},fn_ent:d=>{FIN.ent=d.e;render()},
 fn_parse:()=>{const q=$('#fn_q');const raw=q?q.value:'';const r=finParse(raw);if(!r){q&&q.focus();return}if(r.err){toast(r.err);return}FIN.pv=r;render();if(r.cat==='أخرى'&&S.aiOn&&r.note){r.ai=1;aiJ('finx',{kind:'sms',text:raw,cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)}).then(o=>{const it=(o.items||[])[0];if(it&&FIN.pv===r&&FIN_OUT.some(c=>c[0]===it.cat)&&it.cat!=='أخرى'){r.cat=it.cat;if(it.merchant&&!r.note)r.note=it.merchant;render();toast('🤖 اقترح الذكاء البند: '+it.cat)}}).catch(()=>{})}setTimeout(()=>{const p=$('.fnpv');p&&p.scrollIntoView({block:'nearest',behavior:'smooth'})},50)},
 pv_cat:d=>{if(FIN.pv){FIN.pv.cat=d.c;render()}},pv_x:()=>{FIN.pv=null;render()},
 pv_save:async()=>{const p=FIN.pv;if(!p)return;p.kind=($('#pv_k')||{}).value||p.kind;p.ent=($('#pv_e')||{}).value||p.ent;if(p.kind==='in'&&!FIN_IN.some(x=>x[0]===p.cat))p.cat=FIN_IN[0][0];if(p.kind==='out'&&!FIN_OUT.some(x=>x[0]===p.cat))p.cat='أخرى';
  const r={id:finUid(),ts:p.ts,amount:p.amount,cur:finSet().cur,kind:p.kind,cat:p.cat,ent:p.ent,note:p.note,src:'quick',meta:p.fx&&finAed(p.fx.a,p.fx.c)===p.amount?{fx:p.fx}:{},created:Date.now()};if(await finPut('fin_tx',r)){FIN.tx.unshift(r);FIN.lastEnt=p.ent;FIN.pv=null;FIN.mo=finMoKey(r.ts);render();toast('سُجّل ✓');try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}invAfter(r)}},
 fn_tx:d=>sheetFinTx(d.id),
 tx_save:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;const a=parseFloat(finDigits($('#tx_a').value).replace(/,/g,''));if(!(a>0)){toast('المبلغ غير صحيح');return}const dt=$('#tx_d').value;const r={...x,amount:a,cur:CU.tx||x.cur,note:$('#tx_n').value.trim(),kind:$('#tx_k').value,ent:$('#tx_e').value,cat:$('#tx_c').value,ts:dt?new Date(dt+'T12:00').getTime():x.ts};{r.meta={...(x.meta||{})};if(CU.tx||Math.abs(a-x.amount)>.005)delete r.meta.fx;const ac=$('#tx_acc');if(ac){if(ac.value)r.meta.acc=ac.value;else delete r.meta.acc}const mm=$('#tx_mem');if(mm){if(mm.value)r.meta.mem=mm.value;else delete r.meta.mem}}if(await finPut('fin_tx',r)){if(r.cat!==x.cat&&r.note){const F=finSet();F.learn=F.learn||{};F.learn[finKeyOf(r)]=r.cat;prefsSave()}Object.assign(x,r);closeSheet();render();toast('حُفظ ✓')}},
 tx_del:async d=>{if(!confirm('حذف هذه الحركة؟'))return;if(await finDel('fin_tx',d.id)){FIN.tx=FIN.tx.filter(t=>t.id!==d.id);closeSheet();render();toast('حُذفت')}},
 fn_ob_new:()=>sheetFinOb(null),fn_ob_ed:d=>sheetFinOb(d.id),fn_ob_all:()=>sheetFinObAll(),
 ob_del:async d=>{if(!confirm('حذف هذا الالتزام؟ (الحركات المسجّلة له تبقى)'))return;if(await finDel('fin_ob',d.id)){FIN.ob=FIN.ob.filter(o=>o.id!==d.id);closeSheet();render()}},
 fn_ob_paid:async d=>{const o=FIN.ob.find(x=>x.id===d.id);if(!o)return;if(!d.q&&!confirm(`تسجيل دفع «${o.title}» بمبلغ ${finFmt(o.amount,o.cur)}؟`))return;
  const tx={id:finUid(),ts:Date.now(),amount:o.amount,cur:o.cur,kind:'out',cat:o.cat,ent:o.ent,note:o.title,src:'ob',meta:o.meta&&o.meta.acc?{ob:o.id,acc:o.meta.acc}:{ob:o.id},created:Date.now()};if(o.kind==='loan'&&o.meta&&o.meta.bal)o.meta.bal=Math.max(0,o.meta.bal-o.amount);if(o.meta&&o.meta.card){const c=finAcc(o.meta.card);if(c){const v=finAccBal(c);c.bal=Math.max(0,(v==null?0:v)-o.amount);c.bts=Date.now();prefsSave()}}if(!(await finPut('fin_tx',tx)))return;FIN.tx.unshift(tx);
  const nx=finAdv(o);const r={...o,due:nx||o.due,active:!!nx};if(await finPut('fin_ob',r))Object.assign(o,r);render();if(!d.q)toast(nx?'سُجّل الدفع، والموعد القادم '+finDay(nx):'سُجّل الدفع ✓');return nx||1},
 fn_spec:()=>sheetFinSpec(),fn_spec_yes:()=>sheetFinSpec('w'),
 fn_spec_later:()=>{try{localStorage.setItem('finSpecSnz',new Date().toDateString())}catch(e){}closeSheet();render();toast('سأسألك غداً')},
 fn_spec_none:async()=>{const q=finSpecAsk();if(!q)return;finSet().spec={mk:q.mk,n:0};await prefsSave();closeSheet();render();toast('تمام، لا التزامات خاصة هذا الشهر')},
 fn_spec_parse:()=>{const t=($('#sp_t')||{}).value||'';FIN.specRaw=t;const P=finSpecParse(t);if(!P.length){toast('اكتب المبلغ بجانب كل التزام');return}FIN.spec=P;sheetFinSpec('w')},
 fn_spec_rm:d=>{(FIN.spec||[]).splice(+d.i,1);sheetFinSpec('w')},
 fn_spec_save:async()=>{const q=finSpecAsk(),P=FIN.spec||[];if(!q||!P.length)return;const F=finSet(),due=q.sd.getTime();let n=0;
  for(const x of P){const ob={id:finUid(),title:x.t,amount:x.v,cur:F.cur,kind:'other',freq:'once',due,remind:0,ent:'me',cat:x.cat,active:true,meta:{spec:q.mk,acc:F.sal.acc},created:Date.now()};if(await finPut('fin_ob',ob)){FIN.ob.push(ob);n++}}
  F.spec={mk:q.mk,n,tot:P.reduce((a,x)=>a+x.v,0)};FIN.spec=null;FIN.specRaw='';await prefsSave();closeSheet();render();toast(`✓ رتّبت ${n} التزاماً خاصاً بـ ${finFmt(F.spec.tot)}، وسأسألك عن كل واحد يوم الراتب`)},
 fn_sal:()=>sheetFinSal(),
 fn_sal_yes:async d=>{const q=finSalAsk();if(!q)return;const el=$('#sal_v');const v=el?parseFloat(finDigits(el.value||'').replace(/,/g,''))||0:q.net;if(!(v>0)){toast('اكتب المبلغ');return}
  const tx={id:finUid(),ts:Date.now(),amount:v,cur:finSet().cur,kind:'in',cat:'راتب',ent:'me',note:'راتب '+q.mo,src:'sal',meta:q.acc?{acc:q.acc}:{},created:Date.now()};if(!(await finPut('fin_tx',tx)))return;FIN.tx.unshift(tx);
  const F=finSet();F.sal.ok=q.mk;if(el&&v!==q.net&&confirm('هل أجعل '+finFmt(v)+' مبلغ الراتب المعتاد للأشهر القادمة؟'))F.sal.net=v;await prefsSave();if(el)closeSheet();render();toast('✓ سُجّل الراتب، مبارك عليك')},
 fn_sal_no:d=>{const w=(d&&d.w)||'tmr',t=new Date();let u,m;if(w==='2h'){u=Date.now()+2*36e5;m='سأسألك بعد ساعتين'}else if(w==='eve'){t.setHours(20,0,0,0);u=t.getTime();m='سأسألك الساعة الثامنة مساءً'}else{t.setDate(t.getDate()+1);t.setHours(6,0,0,0);u=t.getTime();m='سأسألك غداً صباحاً'}
  try{localStorage.setItem('finSalSnz',String(u));localStorage.removeItem('finSalAsk');localStorage.removeItem('finNt')}catch(e){}closeSheet();render();toast('حسناً، '+m)},
 fn_bud:()=>sheetFinBud(),fn_cat:()=>sheetFinBud(),
 bud_save:()=>{const F=finSet(),e=($('#bd_e')||{}).value;if(!e)return;document.querySelectorAll('.bdi').forEach(i=>{const v=parseFloat(finDigits(i.value).replace(/,/g,''));if(v>0)F.bud[e+'|'+i.dataset.c]=v;else delete F.bud[e+'|'+i.dataset.c]});prefsSave();closeSheet();render();toast('حُفظت الميزانية ✓')},
 fn_set:()=>sheetFinSet(),
 fs_addent:()=>{const F=finSet();F.ents.push({id:'e'+Date.now().toString(36),n:'جهة جديدة',e:'🏷'});sheetFinSet()},
 fs_save:()=>{const F=finSet();document.querySelectorAll('.fsn').forEach(i=>{const e=F.ents.find(x=>x.id===i.dataset.id);if(e&&i.value.trim())e.n=i.value.trim()});document.querySelectorAll('.fse').forEach(i=>{const e=F.ents.find(x=>x.id===i.dataset.id);if(e&&i.value.trim())e.e=i.value.trim()});F.cur=$('#fs_cur').value;prefsSave();closeSheet();render();toast('حُفظ ✓')}})}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='fn_q'){e.preventDefault();A.fn_parse()}});

/* ---------- تنبيهات «مشكلة في الفوترة»: تُثبَّت في أعلى المالية ولا تُعامل حركةً مالية (v2.39) ---------- */
const FIN_BILL=/مشكلة في (الفوترة|الدفع|طريقة الدفع)|billing problem|payment (failed|declined|problem)|payment to .{1,60} (was )?unsuccessful|(weren't|were not|couldn't) able to charge|update your payment|تعذّ?ر (الدفع|التجديد|تحصيل)/i;
const finBills=()=>(Array.isArray(PREFS.finBill)?PREFS.finBill:[]).filter(b=>!b.done);
function finBillParse(r){{const m=String(r.text||'').match(/([$€£]?\s?[0-9][0-9.,]*)?\s*payment to (.{1,60}?) (?:was )?unsuccessful/i);if(m)return {id:'b'+r.id,date:(String(r.text).match(/التاريخ:\s*(20\d\d-\d\d-\d\d)/)||[])[1]||String(r.created||'').slice(0,10),name:m[2].trim(),amt:(m[1]||'').trim(),src:''}}const t=String(r.text||''),L=t.split('\n').map(x=>x.trim()).filter(Boolean);const d=(t.match(/(20\d\d-\d\d-\d\d)/)||[])[1]||String(r.created||'').slice(0,10);
 const ln=L.find((x,i)=>i>0&&/[0-9٠-٩]/.test(x)&&!/^(من|التاريخ):/.test(x))||L[1]||'';const am=(ln.match(/([0-9٠-٩][0-9٠-٩.,]*)\s*(د\.?إ|درهم|AED)/)||ln.match(/(AED|د\.?إ)\s*([0-9٠-٩][0-9٠-٩.,]*)/)||[]);
 const name=ln.replace(/\(.*?\)/g,'').replace(/[0-9٠-٩][0-9٠-٩.,]*\s*(د\.?إ\.?|درهم|AED)?\s*(\/\s*شهر)?/g,'').replace(/\s*—\s*/g,' — ').replace(/[\s—-]+$/,'').trim().slice(0,70)||'اشتراك';
 return {id:'b'+r.id,date:d,name,amt:am[1]&&/[0-9]/.test(am[1])?am[1]:(am[2]||''),src:/apple/i.test(t)?'Apple':''}}
async function finBillPull(){try{const {data,error}=await sb.from('fin_inbox').select('id,text,created').order('id').limit(200);if(error||!data)return;const B=data.filter(r=>FIN_BILL.test(r.text||''));if(!B.length)return;
 const cur=Array.isArray(PREFS.finBill)?PREFS.finBill:[];B.forEach(r=>{const b=finBillParse(r),k=b.name.toLowerCase();const o=cur.find(x=>x.name.toLowerCase()===k);if(o){if(b.date>o.date){o.date=b.date;o.amt=b.amt||o.amt}o.done=0}else cur.unshift(b)});
 PREFS.finBill=cur.slice(0,30);await prefsSave();await sb.from('fin_inbox').delete().in('id',B.map(x=>x.id));if(S.tab==='fin')render()}catch(e){console.warn('fin bill',e)}}
function finBillHTML(){const L=finBills();if(!L.length)return '';
 return `<div class="card fbill"><div class="fnrh"><b>⚠️ مشكلة في الدفع (${L.length})</b><small>اشتراكات قد يتوقف تجديدها. حدّث طريقة الدفع${L.some(b=>b.src==='Apple')?' من حسابك في Apple على جهازك (الإعدادات ← اسمك ← الاشتراكات)':''}، ثم اضغط «عالجتها».</small></div>
 ${L.map(b=>`<div class="fbr"><span><b>${esc(b.name)}</b><small>${b.amt?(/[$€£]/.test(b.amt)?esc(b.amt):esc(b.amt)+' د.إ شهرياً')+' · ':''}${b.date?new Date(b.date+'T12:00').toLocaleDateString('ar-AE',{day:'numeric',month:'long'}):''}</small></span><button class="btn g sm" data-act="fb_done" data-id="${b.id}">✓ عالجتها</button></div>`).join('')}</div>`}
/* ---------- الإدارة المالية: الالتقاط الآلي والذكاء (v2.09 · المرحلتان الثانية والثالثة) ---------- */
FIN.rev=[];FIN.chat=[];FIN.inboxN=0;
const finKeyOf=x=>String(x.note||x.merchant||x.cat||'').toLowerCase().replace(/[0-9٠-٩#*\-_.]+/g,' ').replace(/\s+/g,' ').trim().split(' ').slice(0,3).join(' ');
/* السلفة الواصلة (tr فيها to وحده) تقابل إيداع البنك، والتحويل الخارج (acc وحده) يقابل خصمه، فلا يُسجَّل أي منهما مرة ثانية */
const finKindEq=(x,k)=>x.kind===k||(x.kind==='tr'&&!!x.meta&&(k==='in'?!!x.meta.to&&!x.meta.acc:k==='out'?!!x.meta.acc&&!x.meta.to:false));
function finIsDup(it){const t=new Date(it.date+'T12:00').getTime();return FIN.tx.some(x=>finKindEq(x,it.kind)&&Math.abs(finTxA(x)-it.amount)<0.011&&Math.abs(x.ts-t)<=2.5*864e5)}
function finRevAdd(items,src,accO){const F=finSet();let n=0;items.forEach(it=>{if(!(it.amount>0))return;const k=it.kind==='in'?FIN_IN:FIN_OUT;const lr=(F.learn||{})[finKeyOf({note:it.merchant||it.note})];let cat=k.some(c=>c[0]===it.cat)?it.cat:(it.kind==='in'?'دخل إضافي':'أخرى');if(lr&&k.some(c=>c[0]===lr))cat=lr;
 const dup=finIsDup(it)||FIN.rev.some(r=>r.kind===it.kind&&Math.abs(r.amount-it.amount)<0.011&&r.date===it.date);const ac=finAccMatch(it.card4)||(accO&&finAcc(accO));const nm=it.merchant||it.note||'',kk=finKeyOf({note:nm});const known=kk&&FIN.tx.some(x=>finKeyOf(x)===kk);const unk=it.kind==='out'&&!lr&&!known&&(!!it.unclear||!nm||cat==='أخرى');FIN.rev.push({rid:finUid(),date:it.date,amount:it.amount,kind:it.kind,cat,note:nm,card4:it.card4||'',acc:ac?ac.id:'',ent:ac?ac.ent:'',src,dup,unk:unk&&!dup,on:!dup});n++});return n}
function finRevKeep(){const j=JSON.stringify(FIN.rev||[]);if(j===FIN.revJ)return;FIN.revJ=j;PREFS.finRev=JSON.parse(j);clearTimeout(FIN.revT);FIN.revT=setTimeout(()=>prefsSave(),800)}
function finRevLoad(){if(!FIN.rev.length&&Array.isArray(PREFS.finRev)&&PREFS.finRev.length){FIN.rev=PREFS.finRev.map(r=>({...r,cat:finCatN(r.cat)}));FIN.revJ=JSON.stringify(FIN.rev)}}
const FIN_MONEY=/(AED|د\.?إ|درهم|USD|\$|SAR|ر\.?س|EUR|€|GBP|£)\s*[0-9٠-٩]|[0-9٠-٩][0-9٠-٩.,]*\s*(AED|د\.?إ|درهم|USD|SAR|EUR|GBP|دولار|ريال)/i;
async function finInboxPull(){if(!VAULT.open||!cloud||!user)return;await finBillPull();if(!S.aiOn){try{const {count}=await sb.from('fin_inbox').select('id',{count:'exact',head:true});FIN.inboxN=count||0}catch(e){}return}try{const {data,error}=await sb.from('fin_inbox').select('*').order('id').limit(60);if(error||!data||!data.length){FIN.inboxN=0;return}
 FIN.inboxN=data.length;const keep=data.filter(r=>r.src==='sms'||FIN_MONEY.test(r.text||''));if(!keep.length){await sb.from('fin_inbox').delete().in('id',data.map(x=>x.id));FIN.inboxN=0;return}const text=keep.map((r,i)=>`--- رسالة ${i+1} (${r.src}) ---\n${r.text}`).join('\n\n');
 const r=await aiJ('finx',{kind:'sms',text,cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)});const n=finRevAdd(r.items||[],'auto');finRevKeep();await prefsSave();
 const {error:e2}=await sb.from('fin_inbox').delete().in('id',data.map(x=>x.id));if(!e2)FIN.inboxN=0;const u=FIN.rev.filter(x=>x.unk).length;if(n)toast(u?'❓ وصل خصم لم أتعرّف عليه، هل تعرفه؟':'📥 وصلت '+n+' حركة من رسائلك، راجعها');if(S.tab==='fin')render()}catch(e){console.warn('fin inbox',e)}}
function finRevHTML(){finRevKeep();if(!FIN.rev.length)return '';const F=finSet();const on=FIN.rev.filter(r=>r.on).length;
 return `<div class="card fnrev"><div class="fnrh"><b>📥 حركات للمراجعة (${FIN.rev.length})</b><small>من رسائلك أو بريدك أو الكشف. المكرر يُستبعد تلقائياً.</small></div>
 ${FIN.rev.some(r=>!r.acc)?`<label class="l">لمن الحركات غير المرتبطة بحساب</label><select id="rv_e" class="f">${F.ents.map(e=>`<option value="${e.id}" ${(FIN.ent||FIN.lastEnt||F.ents[0].id)===e.id?'selected':''}>${e.e} ${esc(finEntS(e))}</option>`).join('')}</select>`:''}
 ${FIN.lastStmt&&S.aiOn?`<button class="btn ai w" style="margin:8px 0" data-act="st_rep">🤖 حلّل الكشف وأعدّ تقريراً</button>`:''}<div class="fnrl">${FIN.rev.map(r=>`<div class="fr ${r.on?'on':''} ${r.dup?'dup':''} ${r.unk&&!r.dis?'unk':''} ${r.dis?'dis':''}"><button type="button" class="frc" data-act="rv_tg" data-id="${r.rid}" aria-label="تحديد">${r.on?'✓':''}</button><span class="frt"><b>${esc(r.note||r.cat)}</b><small>${r.date}${r.acc&&finAcc(r.acc)?' · '+esc(finAccName(finAcc(r.acc))):''}${r.card4?' · ••'+esc(r.card4):''}${r.dup?' · مكرر محتمل':''}</small><select class="frs" data-id="${r.rid}" aria-label="البند">${(r.kind==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<option ${c===r.cat?'selected':''}>${e} ${esc(c)}</option>`).join('')}</select>${r.dis?`<span class="fru">⚠️ ستُحفظ «لا أعرفه» وأذكّرك بمراجعة البنك <a class="lnk" data-act="rv_unk" data-id="${r.rid}" data-v="yes">تراجع</a></span>`:r.unk?`<span class="fru">❓ لم أتعرّف على هذا الخصم، هل تعرفه؟ <button type="button" class="tbp" data-act="rv_unk" data-id="${r.rid}" data-v="yes">أعرفه</button><button type="button" class="tbp" data-act="rv_unk" data-id="${r.rid}" data-v="no">لا أعرفه</button></span>`:''}</span><b class="fta ${r.kind==='in'?'in':''}">${finAmt(r.amount,r.kind)}</b></div>`).join('')}</div>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:2" data-act="rv_save">✓ احفظ المحدد (${on})</button><button class="btn g" style="flex:1;white-space:nowrap" data-act="rv_clear">تجاهل الكل</button></div></div>`}
function finTools(){return `<div class="fntg">${[['rc_pick','📷','صوّر إيصالاً','يقرأ المبلغ والمتجر'],['st_pick','📄','استورد كشفاً','PDF أو Excel أو صورة'],['fn_link','🔗','الربط الآلي','رسائل البنك والبريد'],['fn_rem','🔔','التذكيرات','التقويم والإشعارات'],['fn_debt','🏦','الديون','خطة السداد'],['fn_goals','🎯','الأهداف','والطوارئ'],['fn_zakat','🕌','الزكاة','حاسبة النصاب'],['fn_adv','💼','المستشار المالي الذكي','اسأل عن مالك'],['fn_aecb','🏛','تقريري الائتماني','الاتحاد للمعلومات الائتمانية'],['fn_rep','📑','التقارير','التحليلات والتصدير'],['fn_cmp','⚖️','مقارنة البيوت','بنداً ببند'],['fn_mem','👨‍👩‍👧','الأفراد','الأسرة والعاملات'],['fn_occm','📌','المصروفات العارضة','غير الدائمة وغير الرسمية'],['fn_cats','🏷','البنود','إضافة وإخفاء'],['fn_bud','📊','الميزانية','حدود البنود'],['fn_wish','🛍','قائمة الرغبات','التوقيت والعروض'],['fn_inv','🧾','أرشيف الفواتير','نسخ واضحة للجهات']].map(([a,e,t,s])=>`<button type="button" class="fnt" data-act="${a}"><span>${e}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>`}
/* الرؤى: الاشتراكات والتسرّب والرسوم */
function finInsights(){const now=Date.now(),cut=now-150*864e5,F=finScope(FIN.tx).filter(x=>x.kind==='out'&&x.ts>cut),g={};F.forEach(x=>{const k=finKeyOf(x);if(!k)return;(g[k]=g[k]||[]).push(x)});
 const obT=FIN.ob.map(o=>o.title.toLowerCase());const subs=[],leaks=[];
 Object.entries(g).forEach(([k,L])=>{L.sort((a,b)=>a.ts-b.ts);const am=L.map(x=>x.amount),avg=am.reduce((a,b)=>a+b,0)/am.length;
  if(L.length>=2){const gaps=L.slice(1).map((x,i)=>(x.ts-L[i].ts)/864e5);const monthly=gaps.length&&gaps.every(d=>d>=24&&d<=37)&&am.every(a=>Math.abs(a-avg)<=Math.max(2,avg*.12));
   if((monthly||L[0].cat==='اشتراكات')&&!obT.some(t=>t.includes(k)||k.includes(t)))subs.push({k,name:L[L.length-1].note||k,amt:L[L.length-1].amount,yr:L[L.length-1].amount*12,cat:L[0].cat,ent:L[L.length-1].ent})}
  const mo=L.filter(x=>finMoKey(x.ts)===FIN.mo);if(mo.length>=5&&avg<=60)leaks.push({k,name:L[L.length-1].note||k,n:mo.length,sum:mo.reduce((a,x)=>a+x.amount,0)})});
 const fees=finScope(FIN.tx).filter(x=>x.kind==='out'&&finMoKey(x.ts)===FIN.mo&&/رسوم|رسم |غرامة|غرامات|فائدة|fee|charge|penalty|late/i.test((x.note||'')+' '+(x.cat||'')));
 return {subs:subs.sort((a,b)=>b.yr-a.yr),leaks:leaks.sort((a,b)=>b.sum-a.sum),fees}}
function finInsHTML(){const I=finInsights();if(!I.subs.length&&!I.leaks.length&&!I.fees.length)return '';const yr=I.subs.reduce((a,s)=>a+s.yr,0);
 return `<div class="sec"><span>🔎 ما قد تغفل عنه</span></div><div class="card fnins">
 ${I.subs.length?`<div class="fih">🔁 مدفوعات متكررة لم تُسجَّل التزاماً: <b>${finFmt(yr)}</b> في السنة</div>${I.subs.slice(0,6).map(s=>`<div class="fi"><span><b>${esc(s.name)}</b><small>${finFmt(s.amt)} شهرياً ≈ ${finFmt(s.yr)} سنوياً</small></span><button class="tbp" data-act="ins_ob" data-k="${esc(s.k)}">＋ التزام</button></div>`).join('')}`:''}
 ${I.leaks.length?`<div class="fih">💧 مصروفات صغيرة متكررة هذا الشهر</div>${I.leaks.slice(0,4).map(l=>`<div class="fi"><span><b>${esc(l.name)}</b><small>${l.n} مرة = ${finFmt(l.sum)}</small></span></div>`).join('')}`:''}
 ${I.fees.length?`<div class="fih">⚠️ رسوم وغرامات هذا الشهر: <b>${finFmt(I.fees.reduce((a,x)=>a+x.amount,0))}</b></div>${I.fees.slice(0,4).map(x=>`<div class="fi"><span><b>${esc(x.note||x.cat)}</b><small>${finDay(x.ts)}</small></span><b>${finFmt(x.amount)}</b></div>`).join('')}`:''}</div>`}
/* الديون وخطة السداد */
function finMonths(d){const a=new Date(d),n=new Date();return Math.max(0,(n.getFullYear()-a.getFullYear())*12+n.getMonth()-a.getMonth()+(n.getDate()>=a.getDate()?1:0))}
function finDated(o){return o.active&&!(o.meta&&o.meta.nodue)}
function finDebts(){return finScope(FIN.ob).filter(o=>o.active&&o.kind==='loan').map(o=>({id:o.id,n:o.title,bal:+(o.meta&&o.meta.bal)||0,rate:+(o.meta&&o.meta.rate)||0,min:o.amount}))}
function finPlan(D,extra,how){let L=D.filter(d=>d.bal>0).map(d=>({...d})),m=0,int=0,order=[];if(!L.length)return {m:0,int:0,order:[]};const budget=L.reduce((a,d)=>a+d.min,0)+(+extra||0);
 while(L.some(d=>d.bal>0.5)&&m<600){m++;L.forEach(d=>{if(d.bal>0){const i=d.bal*d.rate/1200;d.bal+=i;int+=i}});let pool=budget;
  L.forEach(d=>{if(d.bal>0){const p=Math.min(d.min,d.bal);d.bal-=p;pool-=p}});
  const act=L.filter(d=>d.bal>0.5).sort(how==='av'?(a,b)=>b.rate-a.rate||a.bal-b.bal:(a,b)=>a.bal-b.bal||b.rate-a.rate);for(const d of act){if(pool<=0)break;const p=Math.min(pool,d.bal);d.bal-=p;pool-=p}
  L.forEach(d=>{if(d.bal<=0.5&&!order.includes(d.n)){d.bal=0;order.push(d.n)}})}
 return {m,int,order,stuck:m>=600}}
function sheetFinDebt(){const D=finDebts(),ex=+(FIN.extra||0);const miss=D.filter(d=>!d.bal);
 const P=(h)=>{const r=finPlan(D,ex,h);const end=new Date();end.setMonth(end.getMonth()+r.m);return `<div class="fdp"><b>${h==='sb'?'❄️ الأصغر أولاً':'⛰️ الأعلى فائدة أولاً'}</b><small>${h==='sb'?'تتخلص من دين كامل بسرعة فتشعر بالإنجاز':'أقل تكلفة إجمالية'}</small>${r.stuck?'<p class="neg">الأقساط الحالية لا تكفي لتغطية الفوائد. زد المبلغ الشهري.</p>':`<p>تتحرر من الديون بعد <b>${r.m}</b> شهراً (${end.toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'})})</p><p>مجموع الفوائد: <b>${finFmt(r.int)}</b></p><p class="muted">الترتيب: ${r.order.map(esc).join(' ← ')}</p>`}</div>`};
 openSheet(`<div class="hd"><h2>🏦 الديون وخطة السداد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${D.length?`<div class="card">${D.map(d=>`<div class="kv" ${dbiIs(FIN.ob.find(o=>o.id===d.id))?`data-act="fn_ob_ed" data-id="${d.id}" role="button" tabindex="0" style="cursor:pointer"`:''}><span><b>${esc(d.n)}</b><br><small class="muted">قسط ${finFmt(d.min)}${d.rate?' · فائدة '+d.rate+'%':''}</small></span><span>${d.bal?finFmt(d.bal):`<a class="lnk" data-act="fn_ob_ed" data-id="${d.id}">أدخل المتبقي</a>`}</span></div>`).join('')}<div class="kv"><b>المجموع</b><b>${finFmt(D.reduce((a,d)=>a+d.bal,0))}</b></div></div>
 <label class="l">مبلغ إضافي شهرياً فوق الأقساط</label><input id="db_x" class="f" inputmode="decimal" value="${ex||''}" placeholder="مثل 500">
 <div id="db_p">${miss.length===D.length?'<p class="spnote">أدخل المبلغ المتبقي لكل دين لأحسب لك الخطة.</p>':P('sb')+P('av')}</div>`:`<div class="emp"><div class="emi">🏦</div><b>لا ديون مسجّلة</b><p>أضف كل دين التزاماً من نوع «قسط أو دين»، واكتب المتبقي منه ونسبة الفائدة إن وُجدت.</p><button class="btn" data-act="fn_ob_new_loan">＋ دين جديد</button></div>`}
 <button class="btn g w" style="margin-top:10px" data-act="fn_ob_new_loan">＋ دين آخر</button>`);
 const x=$('#db_x');if(x)x.oninput=()=>{FIN.extra=parseFloat(finDigits(x.value).replace(/,/g,''))||0;const b=$('#db_p');if(b&&miss.length!==D.length)b.innerHTML=P('sb')+P('av')}}
/* الأهداف وصندوق الطوارئ */
function finAvgOut(){const ks=[1,2,3].map(n=>finMoShift(finMoKey(Date.now()),-n));const s=ks.map(k=>FIN.tx.filter(x=>x.kind==='out'&&finMoKey(x.ts)===k).reduce((a,x)=>a+x.amount,0)).filter(v=>v>0);return s.length?s.reduce((a,b)=>a+b,0)/s.length:0}
function sheetFinGoals(){const F=finSet();F.goals=F.goals||[];const av=finAvgOut(),em=F.goals.find(g=>g.em);
 openSheet(`<div class="hd"><h2>🎯 الأهداف والطوارئ</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>🛟 صندوق الطوارئ</b><p class="spnote" style="margin:6px 0">${av?`متوسط مصروفك الشهري في آخر ثلاثة أشهر ${finFmt(av)}. المستحسن أن يغطي الصندوق 3 إلى 6 أشهر: من <b>${finFmt(av*3)}</b> إلى <b>${finFmt(av*6)}</b>.`:'يُحسب الحد المستحسن بعد تسجيل مصروفات شهر كامل على الأقل.'}</p>${em?'':`<button class="btn g w" data-act="gl_em">＋ أنشئ هدف الطوارئ${av?' ('+finFmt(av*3)+')':''}</button>`}</div>
 ${F.goals.map(g=>{const p=g.target?Math.min(100,Math.round(g.saved*100/g.target)):0;const left=g.target-g.saved;const mo=g.due?Math.max(1,Math.round((g.due-Date.now())/(30*864e5))):0;return `<div class="card fgl"><div class="kv"><b>${g.em?'🛟':'🎯'} ${esc(g.n)}</b><span>${finFmt(g.saved)} / ${finFmt(g.target)}</span></div><i class="fbar"><i style="width:${p}%"></i></i><small class="muted">${p}%${left>0&&mo?' · تحتاج '+finFmt(left/mo)+' شهرياً حتى '+new Date(g.due).toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'}):''}</small><div class="row" style="gap:6px;margin-top:8px"><button class="tbp" data-act="gl_add" data-id="${g.id}">＋ أضف مبلغاً</button><button class="tbp" data-act="gl_del" data-id="${g.id}">حذف</button></div></div>`}).join('')}
 <div class="card"><b>＋ هدف جديد</b><input id="gl_n" class="f" placeholder="مثل: سيارة، عمرة، دفعة أولى" style="margin-top:8px"><div class="two"><div><label class="l">المبلغ المطلوب</label><input id="gl_t" class="f" inputmode="decimal"></div><div><label class="l">الموعد (اختياري)</label><input id="gl_d" class="f" type="month"></div></div><button class="btn w" style="margin-top:10px" data-act="gl_new">أضف الهدف</button></div>`)}
/* حاسبة الزكاة */
function sheetFinZakat(){const F=finSet(),z=F.zk||{};const v=k=>z[k]||'';
 openSheet(`<div class="hd"><h2>🕌 زكاة المال</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="l">النقد والأرصدة والمدخرات</label><input id="zk_c" class="f" inputmode="decimal" value="${v('c')}">
 <label class="l">ذهب مدّخر (بالغرام، بعيار 24 أو ما يعادله)</label><input id="zk_g" class="f" inputmode="decimal" value="${v('g')}">
 <label class="l">ديون لك يُرجى سدادها</label><input id="zk_r" class="f" inputmode="decimal" value="${v('r')}">
 <label class="l">ديون حالّة عليك</label><input id="zk_p" class="f" inputmode="decimal" value="${v('p')}">
 <label class="l">سعر غرام الذهب عيار 24 اليوم</label><div class="row" style="gap:6px"><input id="zk_pr" class="f" inputmode="decimal" style="flex:1" value="${v('pr')}"><button class="btn g" data-act="zk_price">${S.aiOn?'🔎 سعر اليوم':'—'}</button></div><small class="muted" id="zk_src">${z.src?esc(z.src):''}</small>
 <button class="btn w" style="margin-top:12px" data-act="zk_calc">احسب</button><div id="zk_out"></div></div>
 <p class="spnote">النصاب قيمة 85 غراماً من الذهب، والزكاة ربع العشر (2.5%) إذا بلغ صافي المال النصاب وحال عليه حول قمري كامل. هذه حاسبة تقريبية، والتفاصيل كالذهب الملبوس ومال التجارة يُرجع فيها إلى أهل العلم.</p>`)}
/* المستشار */
function finCtx(){const F=finSet(),ks=[0,1,2].map(n=>finMoShift(finMoKey(Date.now()),-n));const ent=id=>finEnt(id).n;
 const months=ks.map(k=>{const L=FIN.tx.filter(x=>finMoKey(x.ts)===k);const by={},be={},mer={};L.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount;be[ent(x.ent)]=(be[ent(x.ent)]||0)+x.amount;const m=finKeyOf(x);if(m)mer[m]=(mer[m]||0)+x.amount});
  return {شهر:finMoName(k),الدخل:Math.round(L.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amount,0)),المصروف:Math.round(L.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0)),حسب_البند:by,حسب_الجهة:be,أعلى_الجهات_صرفاً:Object.entries(mer).sort((a,b)=>b[1]-a[1]).slice(0,12)}});
 const I=finInsights();
 return {العملة:F.cur,الجهات:F.ents.map(e=>e.n),الشهور:months,الميزانيات:Object.fromEntries(Object.entries(F.bud).map(([k,v])=>[ent(k.split('|')[0])+' | '+k.split('|')[1],v])),
  الالتزامات:FIN.ob.filter(o=>o.active).map(o=>({الاسم:o.title,المبلغ:o.amount,التكرار:FIN_FRQ[o.freq],النوع:(FIN_OBK[o.kind]||[''])[0],الجهة:ent(o.ent),المتبقي:o.meta&&o.meta.bal||undefined,الفائدة:o.meta&&o.meta.rate||undefined})),
  الأهداف:(F.goals||[]).map(g=>({الهدف:g.n,المطلوب:g.target,المدّخر:g.saved})),متكرر_غير_مسجل:I.subs.slice(0,8).map(s=>[s.name,s.amt]),متوسط_المصروف_الشهري:Math.round(finAvgOut()),الدرجة_الائتمانية:finSet().aecbScore?finSet().aecbScore.score+' من '+finSet().aecbScore.max+' ('+finSet().aecbScore.band+')':undefined,التقرير_الائتماني:finSet().aecb?{الدرجة:finSet().aecb.score,الأقساط:finSet().aecb.facilities.reduce((a,f)=>a+f.installment,0),الرصيد_القائم:finSet().aecb.facilities.reduce((a,f)=>a+f.balance,0),متأخرات:finSet().aecb.facilities.reduce((a,f)=>a+f.overdue,0)}:undefined,خصومات_مجهولة:FIN.tx.filter(x=>x.meta&&x.meta.dis).length,الأفراد:finMems().map(m=>({الصفة:finRel(m)[0],البيت:finEntS(finEnt(m.ent)),مصروف_الشهر:FIN.tx.filter(x=>x.kind==='out'&&x.meta&&x.meta.mem===m.id&&finMoKey(x.ts)===finMoKey(Date.now())).reduce((a,x)=>a+x.amount,0)})),الحسابات:finAccs().map(a=>({البنك:finAccName(a),النوع:(FIN_ACT[a.t]||[''])[0],الجهة:ent(a.ent),[finOwe(a)?'المستحق':'الرصيد']:finAccBal(a)}))}}
function sheetFinAdv(){const C=FIN.chat;
 openSheet(`<div class="hd"><h2>💬 المستشار المالي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fnchat" id="fc_l">${C.length?C.map(m=>`<div class="fcm ${m.r}">${m.r==='a'?mdLite(m.t):esc(m.t)}</div>`).join(''):`<p class="spnote">أسأله عن مالك بلغتك، ويجيبك من بياناتك المسجّلة وحدها: آخر ثلاثة أشهر، والتزاماتك، وديونك، وأهدافك.</p>`}</div>
 <div class="chips" style="margin:8px 0">${['راجع لي هذا الشهر','أين أستطيع أن أوفّر؟','ضع لي خطة لسداد ديوني','كم أدّخر شهرياً لأهدافي؟','هل أستطيع تحمّل مصروف جديد؟'].map(q=>`<button type="button" class="chip" data-act="adv_q" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <div class="row" style="gap:6px"><textarea id="fc_q" class="f" rows="2" style="flex:1" placeholder="اكتب سؤالك…"></textarea><button class="btn ai" data-act="adv_send">إرسال</button></div>
 <p class="spnote" style="margin-top:8px">ما يرسَل للمستشار ملخصات بالأرقام والبنود وأسماء الجهات، بلا أرقام حسابات أو بطاقات. وهو قراءة لبياناتك لا استشارة مرخّصة.</p>`);const l=$('#fc_l');if(l)l.scrollTop=l.scrollHeight}
const mdLite=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#+\s*(.+)$/gm,'<b>$1</b>').replace(/^[-•]\s+/gm,'• ').replace(/\n/g,'<br>');
/* التقارير */
function finRange(k){const n=new Date();if(k==='pm')return [finMoShift(finMoKey(Date.now()),-1)];if(k==='yr'){const y=n.getFullYear();return Array.from({length:12},(_,i)=>y+'-'+String(i+1).padStart(2,'0'))}return [finMoKey(Date.now())]}
function sheetFinRep(){const RP=finReps();openSheet(`<div class="hd"><h2>📑 التقارير</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${RP.length?`<div class="sec"><span>تقارير التحليل</span></div><div class="swl">${RP.map(r=>`<button class="swr" data-act="rep_open" data-id="${r.id}"><span class="swi">📑</span><span class="swn">${esc(r.t)}<br><small>${relT(r.ts)}</small></span></button>`).join('')}</div>`:`<p class="spnote">تظهر هنا تقارير تحليل الكشوف بعد أن ترسل كشف حساب وتضغط «🤖 حلّل الكشف».</p>`}
 <div class="sec"><span>📤 تصدير الحركات</span></div>
 <label class="l">الفترة</label><select id="rp_k" class="f"><option value="cm">هذا الشهر</option><option value="pm">الشهر السابق</option><option value="yr">هذه السنة</option></select>
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-act="rp_csv">⬇ ملف Excel ‏(CSV)</button><button class="btn g" style="flex:1" data-act="rp_pdf">🖨 طباعة أو PDF</button></div>
 <p class="spnote" style="margin-top:10px">الملف يُنشأ على جهازك، ولا يُرسل إلى أي جهة.</p>`)}
function finRepRows(k){const R=finRange(k);return finScope(FIN.tx).filter(x=>R.includes(finMoKey(x.ts))).sort((a,b)=>a.ts-b.ts)}
/* الربط الآلي: رسائل البنك والبريد */
function sheetFinLink(tok){const url=CFG.SUPABASE_URL+'/rest/v1/rpc/fin_inbox_add';
 const gs=`// الإدارة المالية — يرسل رسائل البنوك من هذا البريد إلى التطبيق كل ساعة
// شغّل الدالة setup مرة واحدة: تضبط التشغيل الآلي كل ساعة وتجري أول فحص
const TOKEN = '${tok||'ضع_رمزك_هنا'}';
const URL = '${url}';
const PING = '${CFG.SUPABASE_URL}/rest/v1/rpc/fin_ping';
const KEY = '${CFG.SUPABASE_ANON_KEY}';
// الإصدار 2: رسائل البنوك، وأي رسالة مالية من غيرها (شراء، دفع، إيصال، فاتورة، تحويل…)، والعروض والتواصل مستبعدة
const BANKS = 'adib.ae OR dib.ae OR emiratesislamic.ae OR emiratesnbd.com OR fab.ae OR bankfab.com OR mashreq.com OR alhilalbank.ae OR ruya.ae OR tabby.ai OR tamara.co';
const WORDS = 'transaction OR purchase OR payment OR paid OR receipt OR invoice OR debit OR debited OR credited OR transfer OR refund OR bill OR statement OR معاملة OR خصم OR شراء OR دفع OR سداد OR فاتورة OR إيصال OR حوالة OR تحويل OR استرداد';
const QUERY = '(from:(' + BANKS + ') OR subject:(' + WORDS + ')) newer_than:3d -category:promotions -category:social -label:maaliyati';
// لا تُرسل إلا الرسالة التي فيها مبلغ وحركة
const MONEY = /(AED|د\\.?إ|درهم|USD|\\$|SAR|ر\\.?س|EUR|€|GBP|£)\\s*[0-9٠-٩]|[0-9٠-٩][0-9٠-٩.,]*\\s*(AED|د\\.?إ|درهم|USD|SAR|EUR|GBP)/i;
function setup(){
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'run'))
    ScriptApp.newTrigger('run').timeBased().everyHours(1).create();
  run();
}
function run(){
  const lab = GmailApp.getUserLabelByName('maaliyati') || GmailApp.createLabel('maaliyati');
  GmailApp.search(QUERY, 0, 30).forEach(th => {
    th.getMessages().forEach(m => {
      const t = (m.getSubject() + '\\n' + m.getPlainBody()).slice(0, 3500);
      if (!MONEY.test(t)) return;
      UrlFetchApp.fetch(URL, {method:'post', contentType:'application/json', headers:{apikey:KEY},
        payload: JSON.stringify({p_token:TOKEN, p_text:t, p_src:'email'}), muteHttpExceptions:true});
    });
    th.addLabel(lab);
  });
  UrlFetchApp.fetch(PING, {method:'post', contentType:'application/json', headers:{apikey:KEY},
    payload: JSON.stringify({p_token:TOKEN, p_kind:'mail2'}), muteHttpExceptions:true});
}`;FIN.gs=gs;
 openSheet(`<div class="hd"><h2>🔗 الربط الآلي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${finLinkCard()}
 <div class="card">${tok?`<b>رمزك السري (يظهر الآن فقط):</b><code class="fcode">${esc(tok)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(tok)}">نسخ الرمز</button><p class="spnote">ضعه في الاختصار وفي برنامج البريد. إن تسرّب فأنشئ رمزاً جديداً فيبطل القديم.</p>`:`<p class="spnote">يحتاج الربط رمزاً سرياً خاصاً بالإدارة المالية، منفصلاً عن رمز المشاركة.</p><button class="btn" data-act="fl_tok">${FIN.tokOn?'أنشئ رمزاً جديداً (يبطل القديم)':'أنشئ الرمز'}</button>`}</div>
 <div class="sec"><span>📱 رسائل البنك على الآيفون</span></div><div class="card fstep"><b>١.</b> افتح تطبيق «الاختصارات» ← «الأتمتة» ← «＋» ← «الرسالة». في «المرسل» اختر جهة البنك، و«يحتوي على» اكتب كلمة مثل «تم خصم» أو «Purchase»، واختر «تشغيل فوراً».<br>
 <b>٢.</b> أضف إجراء «الحصول على محتويات عنوان URL» وضع فيه:<code class="fcode">${esc(url)}</code><button class="btn g" data-act="sh_cp" data-v="${esc(url)}">نسخ العنوان</button><br>الطريقة <b>POST</b>. الرؤوس: <code>apikey</code> وقيمته المفتاح العام <button class="btn g" data-act="sh_cp" data-v="${esc(CFG.SUPABASE_ANON_KEY)}">نسخ المفتاح العام</button>، و<code>Content-Type</code> وقيمته <code>application/json</code>.<br>
 نص الطلب JSON بثلاثة حقول: <code>p_token</code> رمزك، و<code>p_text</code> المتغير «الرسالة ← المحتوى»، و<code>p_src</code> وقيمته <code>sms</code>.<br>
 <b>٣.</b> كرّر الأتمتة لكل بنك. تصل الحركات إلى «📥 الوارد» عند فتح الإدارة المالية، فتراجعها بنقرة.</div>
 <div class="sec"><span>✉️ بريد الخصم (Gmail وبقية الحسابات)</span></div><div class="card fstep"><b>١.</b> اختر حساب Gmail واحداً يكون «المجمِّع». وفي حساباتك الأخرى (Outlook وiCloud وغيرها) أنشئ قاعدة تحوّل رسائل البنوك وحدها إليه.<br>
 <b>٢.</b> في حساب المجمِّع افتح <b>script.google.com</b> ← «مشروع جديد»، والصق هذا البرنامج${tok?' (فيه رمزك)':' (ضع رمزك مكان العبارة المحددة)'}، وعدّل سطر QUERY بعناوين بنوكك:<button class="btn g" data-act="fl_cpgs">نسخ البرنامج</button><pre class="fcode" dir="ltr">${esc(gs)}</pre>
 <b>٣.</b> اختر الدالة <b>setup</b> من القائمة أعلى المحرر واضغط «تشغيل» مرة واحدة، ووافق على الأذونات. هي تضبط التشغيل الآلي كل ساعة بنفسها، فلا تحتاج إلى إضافة مشغّل يدوياً. وإن كان عندك البرنامج القديم فاستبدله بهذا كاملاً ثم شغّل setup.</div>
 <p class="spnote">لا يرى التطبيق إلا ما يصله من رسائل البنوك. والرمز وحده يتيح الإضافة إلى صندوقك، ولا يتيح قراءة شيء.</p>`)}
/* قراءة ملف الكشف */
async function finStmtText(f){const n=(f.name||'').toLowerCase();
 if(/\.pdf$/.test(n)||f.type==='application/pdf'){const P=await pdfJs();const doc=await P.getDocument({data:await f.arrayBuffer()}).promise;let t='';for(let i=1;i<=Math.min(doc.numPages,15);i++){const pg=await doc.getPage(i);const c=await pg.getTextContent();t+=c.items.map(x=>x.str).join(' ')+'\n'}return t}
 if(/\.xlsx?$/.test(n)){await loadJS('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js');const wb=XLSX.read(await f.arrayBuffer());return wb.SheetNames.slice(0,3).map(s=>XLSX.utils.sheet_to_csv(wb.Sheets[s])).join('\n')}
 return await f.text()}
function finActs2(){Object.assign(A,{
 rv_open:()=>{if(FIN.rev.length){FIN.sec='dash';render();setTimeout(()=>{const r=$('.fnrev');r&&r.scrollIntoView({block:'start',behavior:'smooth'})},60)}else{toast('لا حركات للمراجعة الآن');finInboxPull()}},
 rv_tg:d=>{const r=FIN.rev.find(x=>x.rid===d.id);if(r){r.on=!r.on;render()}},
 rv_clear:()=>{if(!confirm('تجاهل كل الحركات الواردة؟'))return;FIN.rev=[];render()},
 rv_save:async()=>{const ent=($('#rv_e')||{}).value||finSet().ents[0].id;document.querySelectorAll('.frs').forEach(s=>{const r=FIN.rev.find(x=>x.rid===s.dataset.id);if(r)r.cat=s.value.replace(/^\S+\s/,'')});
  const L=FIN.rev.filter(r=>r.on);if(!L.length){toast('حدّد حركة واحدة على الأقل');return}let ok=0;
  for(const r of L){const meta={};if(r.card4)meta.card4=r.card4;if(r.acc)meta.acc=r.acc;if(r.dis)meta.dis='open';if(r.mid)meta.mail=r.mid;{const s=r.cat===SUB_CAT&&subClean(r.sb),t=tyClean(r.ty,r.cat);if(s)meta.subs=s;if(t)meta.ty=t}const tx={id:finUid(),ts:new Date(r.date+'T12:00').getTime(),amount:r.amount,cur:finSet().cur,kind:r.kind,cat:r.cat,ent:r.ent||ent,note:r.note,src:r.src,meta,created:Date.now()};if(await finPut('fin_tx',tx)){FIN.tx.unshift(tx);ok++}}
  FIN.rev=FIN.rev.filter(r=>!r.on);FIN.lastEnt=ent;render();toast('حُفظت '+ok+' حركة ✓')},
 rc_pick:()=>{if(!S.aiOn){toast('قراءة الإيصال تحتاج تفعيل الذكاء');return}{docScan({title:'صوّر الإيصال'}).then(async f=>{if(!f)return;toast('📷 يقرأ الإيصال…');try{const img=await imgToJpeg(f);const r=await aiJ('finx',{kind:'receipt',img,cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)});const it=(r.items||[])[0];if(!it){toast('لم أجد مبلغاً واضحاً في الصورة');return}
  if((r.items||[]).length>1){finRevAdd(r.items,'receipt');FIN.sec='dash';render();toast('في الإيصال أكثر من حركة، راجعها في الوارد');return}{const ac=finAccMatch(it.card4);FIN.rcFile=f;FIN.rcAt=Date.now();sheetFinAdd(FIN_OUT.some(c=>c[0]===it.cat)?it.cat:'أخرى',it.kind,{amount:it.amount,note:it.merchant,date:it.date,acc:ac?ac.id:''})}}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}})}},
 st_pick:()=>{if(!S.aiOn){toast('قراءة الكشف تحتاج تفعيل الذكاء');return}const i=$('#fn_st');if(i){i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;toast('📄 يقرأ الكشف، قد يستغرق دقيقة…');try{let r;if(/^image\//.test(f.type)){r=await aiJ('finx',{kind:'stmt',img:await imgToJpeg(f),cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)})}else{const t=await finStmtText(f);r=await aiJ('finx',{kind:'stmt',text:t.slice(0,60000),cats:FIN_OUT.map(c=>c[0]),today:new Date().toISOString().slice(0,10)})}
  const n=finRevAdd(r.items||[],'stmt');const d=FIN.rev.filter(x=>x.src==='stmt'&&x.dup).length;FIN.sec='dash';render();setTimeout(()=>{const v=$('.fnrev');v&&v.scrollIntoView({block:'start',behavior:'smooth'})},60);toast(n?`وجدت ${n} حركة${d?'، منها '+d+' مسجّلة من قبل فاستبعدتها':''}`:'لم أجد حركات في الملف')}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}};i.click()}},
 ins_ob:d=>{const I=finInsights(),s=I.subs.find(x=>x.k===d.k);if(!s)return;sheetFinOb(null,{title:s.name,amount:s.amt,kind:'sub',cat:s.cat==='أخرى'?'اشتراكات':s.cat,ent:s.ent})},
 fn_debt:()=>sheetFinDebt(),fn_ob_new_loan:()=>sheetFinOb(null,{kind:'loan',cat:'أخرى',title:''}),
 fn_goals:()=>sheetFinGoals(),
 gl_em:()=>{const F=finSet();F.goals=F.goals||[];const av=finAvgOut();F.goals.unshift({id:finUid(),n:'صندوق الطوارئ',target:Math.round(av*3)||10000,saved:0,due:0,em:true});prefsSave();sheetFinGoals()},
 gl_new:()=>{const F=finSet();F.goals=F.goals||[];const n=$('#gl_n').value.trim(),t=parseFloat(finDigits($('#gl_t').value).replace(/,/g,'')),d=$('#gl_d').value;if(!n||!(t>0)){toast('اكتب الاسم والمبلغ');return}F.goals.push({id:finUid(),n,target:t,saved:0,due:d?new Date(d+'-28').getTime():0});prefsSave();sheetFinGoals();toast('أُضيف الهدف ✓')},
 gl_add:d=>{const F=finSet(),g=(F.goals||[]).find(x=>x.id===d.id);if(!g)return;const v=parseFloat(finDigits(prompt('المبلغ الذي ادّخرته لهذا الهدف (اكتب بالسالب للسحب)','')||'').replace(/,/g,''));if(!v)return;g.saved=Math.max(0,(g.saved||0)+v);prefsSave();sheetFinGoals()},
 gl_del:d=>{const F=finSet();if(!confirm('حذف هذا الهدف؟'))return;F.goals=(F.goals||[]).filter(x=>x.id!==d.id);prefsSave();sheetFinGoals()},
 fn_zakat:()=>sheetFinZakat(),
 zk_price:async()=>{if(!S.aiOn)return;const b=$('[data-act=zk_price]');if(b){b.disabled=true;b.textContent='يبحث…'}try{const r=await aiJ('goldprice',{});$('#zk_pr').value=r.g24;$('#zk_src').textContent='المصدر: '+(r.src||'بحث الويب')+(r.date?' · '+r.date:'')+' — تحقّق منه قبل الاعتماد'}catch(e){toast(e.message||'تعذّر')}if(b){b.disabled=false;b.textContent='🔎 سعر اليوم'}},
 zk_calc:()=>{const F=finSet(),g=k=>parseFloat(finDigits($('#zk_'+k).value).replace(/,/g,''))||0;const z={c:g('c'),g:g('g'),r:g('r'),p:g('p'),pr:g('pr'),src:($('#zk_src')||{}).textContent||''};F.zk=z;prefsSave();
  const out=$('#zk_out');if(!z.pr){out.innerHTML='<p class="neg">أدخل سعر غرام الذهب.</p>';return}const nis=85*z.pr,net=z.c+z.g*z.pr+z.r-z.p;
  finArchive('حساب الزكاة · '+finToday(),[`- النقد والأرصدة: ${finFmt(z.c)}`,`- الذهب: ${z.g} غ × ${finFmt(z.pr)}`,`- ديون لك: ${finFmt(z.r)} · ديون عليك: ${finFmt(z.p)}`,`- صافي المال: ${finFmt(net)}`,`- النصاب (85 غ ذهب): ${finFmt(nis)}`,net>=nis?`- **الزكاة الواجبة (2.5%): ${finFmt(net*.025)}** إذا حال الحول`:'- لم يبلغ المال النصاب'].join('\n'),'zakat:'+finToday(),'تلخيص');
  out.innerHTML=`<div class="fzk"><div class="kv"><span>صافي المال</span><b>${finFmt(net)}</b></div><div class="kv"><span>النصاب (85 غ ذهب)</span><b>${finFmt(nis)}</b></div>${net>=nis?`<div class="kv big"><span>الزكاة الواجبة (2.5%)</span><b>${finFmt(net*.025)}</b></div><p class="spnote">إذا حال الحول على بلوغ مالك النصاب.</p>`:`<p>لم يبلغ مالك النصاب، فلا زكاة فيه الآن.</p>`}</div>`},
 fn_adv:()=>{if(!S.aiOn){toast('المستشار يحتاج تفعيل الذكاء');return}sheetFinAdv()},
 adv_month:()=>{if(!S.aiOn)return;sheetFinAdv();const q=$('#fc_q');if(q){q.value='راجع لي '+finMoName(FIN.mo)+': أين ذهب المال مقارنة بالشهر السابق، وما ثلاث خطوات عملية للتوفير، وهل هناك مدفوعات قادمة تحتاج استعداداً؟';A.adv_send()}},
 adv_q:d=>{const q=$('#fc_q');if(q){q.value=d.q;A.adv_send()}},
 adv_send:async()=>{const q=$('#fc_q'),t=(q&&q.value||'').trim();if(!t)return;FIN.chat.push({r:'u',t});q.value='';sheetFinAdv();const l=$('#fc_l');if(l){l.insertAdjacentHTML('beforeend','<div class="fcm a wait">يفكّر في أرقامك…</div>');l.scrollTop=l.scrollHeight}
  try{const r=await aiJ('finadv',{q:t,ctx:finCtx(),hist:FIN.chat.slice(-7,-1)});FIN.chat.push({r:'a',t:r.text||'لم يكتمل الجواب. أعد المحاولة.'})}catch(e){FIN.chat.push({r:'a',t:'تعذّر الرد: '+(e.message||e)})}if($('#fc_l'))sheetFinAdv()},
 fn_rep:()=>sheetFinRep(),
 rp_csv:()=>{const k=$('#rp_k').value,L=finRepRows(k);if(!L.length){toast('لا حركات في هذه الفترة');return}const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const csv='\ufeff'+['التاريخ,النوع,المبلغ,العملة,البند,الجهة,الوصف,المصدر'].concat(L.map(x=>[new Date(x.ts).toISOString().slice(0,10),x.kind==='in'?'دخل':'مصروف',x.amount,x.cur,x.cat,finEnt(x.ent).n,x.note,x.src].map(q).join(','))).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='ماليتي '+(k==='yr'?new Date().getFullYear():finRange(k)[0])+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)},
 rp_pdf:()=>{const k=$('#rp_k').value,L=finRepRows(k);if(!L.length){toast('لا حركات في هذه الفترة');return}const by={};L.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount});const out=L.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0),inc=L.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amount,0);
  const ttl=k==='yr'?'سنة '+new Date().getFullYear():finMoName(finRange(k)[0]);
  const h=`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>تقرير الإدارة المالية — ${ttl}</title><style>body{font-family:system-ui,-apple-system,'Segoe UI',Tahoma;margin:28px;color:#111}h1{font-size:22px}table{width:100%;border-collapse:collapse;margin:12px 0;font-size:13px}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:right}.s{display:flex;gap:20px;margin:10px 0}.s div{border:1px solid #ddd;border-radius:10px;padding:10px 14px}</style><h1>تقرير الإدارة المالية — ${ttl}${FIN.ent?' · '+esc(finEnt(FIN.ent).n):''}</h1><div class="s"><div>المصروف<br><b>${finFmt(out)}</b></div><div>الدخل<br><b>${finFmt(inc)}</b></div><div>المتبقي<br><b>${finFmt(inc-out)}</b></div></div><h3>حسب البند</h3><table>${Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<tr><td>${esc(c)}</td><td>${finFmt(v)}</td><td>${Math.round(v*100/out)}%</td></tr>`).join('')}</table><h3>الحركات</h3><table><tr><th>التاريخ</th><th>الوصف</th><th>البند</th><th>الجهة</th><th>المبلغ</th></tr>${L.map(x=>`<tr><td>${new Date(x.ts).toISOString().slice(0,10)}</td><td>${esc(x.note)}</td><td>${esc(x.cat)}</td><td>${esc(finEnt(x.ent).n)}</td><td>${x.kind==='in'?'+':'−'}${finFmt(x.amount)}</td></tr>`).join('')}</table><script>setTimeout(()=>print(),400)<\/script></html>`;
  const w=window.open(URL.createObjectURL(new Blob([h],{type:'text/html'})),'_blank');if(!w)toast('اسمح بفتح النوافذ لطباعة التقرير')},
 fn_link:async()=>{try{const {data}=await sb.rpc('fin_token_on');FIN.tokOn=!!data}catch(e){}await finLinkLoad();sheetFinLink('')},
 fl_tok:async()=>{if(FIN.tokOn&&!confirm('الرمز الجديد يبطل القديم، فيتوقف الاختصار وبرنامج البريد حتى تضع الرمز الجديد. متابعة؟'))return;try{const b=crypto.getRandomValues(new Uint8Array(24));const tok=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))].map(x=>x.toString(16).padStart(2,'0')).join('');const {error}=await sb.rpc('fin_token_set',{p_hash:h});if(error)throw error;FIN.tokOn=true;sheetFinLink(tok)}catch(e){toast('تعذّر إنشاء الرمز: '+(e.message||e))}},
 fl_cpgs:()=>copyText(FIN.gs||'')})}
document.addEventListener('change',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('frs')){const r=FIN.rev.find(x=>x.rid===e.target.dataset.id);if(r)r.cat=e.target.value.replace(/^\S+\s/,'')}});

/* ---------- الإدارة المالية: الحسابات البنكية، والتنبيهات والتذكيرات، والواجهة المقسّمة (v2.09) ---------- */
const FIN_BANKS=[['enbd','الإمارات دبي الوطني','emiratesnbd.com','#00448B','ENBD'],['fab','بنك أبوظبي الأول','bankfab.com','#1F2A6B','FAB'],['adcb','بنك أبوظبي التجاري','adcb.com','#C8102E','ADCB'],['adib','مصرف أبوظبي الإسلامي','adib.ae','#00843D','ADIB'],
 ['dib','بنك دبي الإسلامي','dib.ae','#00704A','DIB'],['ei','الإمارات الإسلامي','emiratesislamic.ae','#004B87','EI'],['mashreq','بنك المشرق','mashreq.com','#F26522','MQ'],['rak','بنك رأس الخيمة','rakbank.ae','#E30613','RAK'],
 ['cbd','بنك دبي التجاري','cbd.ae','#00A3A1','CBD'],['hilal','مصرف الهلال','alhilalbank.ae','#7A1F5C','AHB'],['sib','مصرف الشارقة الإسلامي','sib.ae','#005A9C','SIB'],['ajman','مصرف عجمان','ajmanbank.ae','#8C1D40','AJB'],
 ['nbf','بنك الفجيرة الوطني','nbf.ae','#003B71','NBF'],['uab','البنك العربي المتحد','uab.ae','#00205B','UAB'],['wio','ويو Wio','wio.io','#5B2EFF','Wio'],['liv','لِف Liv','liv.me','#00B2A9','Liv'],
 ['ruya','بنك رويا','ruyabank.ae','#0B4F5C','RUYA'],['tabby','تابي Tabby','tabby.ai','#1E1E1E','tabby'],['hsbc','HSBC','hsbc.ae','#DB0011','HSBC'],['sc','ستاندرد تشارترد','sc.com','#0072AA','SC'],['citi','سيتي بنك','citibank.ae','#003B70','Citi'],['cash','نقد ومحفظة','','#6B7280',''],['other','بنك آخر','','#64748B','']];
const FIN_ACT={cur:['حساب جاري','🏦'],sav:['حساب توفير','💰'],cc:['بطاقة ائتمان','💳'],fin:['تمويل أو قرض','🏛'],dep:['وديعة أو استثمار','📈'],wal:['محفظة أو نقد','👛']};
const finOwe=a=>a.t==='cc'||a.t==='fin';
const finBank=k=>FIN_BANKS.find(b=>b[0]===k)||FIN_BANKS[FIN_BANKS.length-1];
const finEntS=e=>{const m=String(e.n||'').match(/\(([^)]+)\)/);return m?m[1]:e.n};
const finAccs=()=>finSet().acc;
const finAcc=id=>finAccs().find(a=>a.id===id);
const finAccName=a=>a.nick||(a.b==='other'&&a.bn?a.bn:finBank(a.b)[1]);
const finPayAccs=()=>finAccs().filter(a=>a.t!=='fin'&&a.t!=='dep'&&!a.noPay&&!/مغلقة/.test(a.nick||''));
const FIN_PAYG=[['cur','الحسابات الجارية'],['cc','البطاقات'],['sav','التوفير'],['wal','المحافظ']];
const finAccShort=a=>esc(finAccName(a).replace(/\s*\((?:مغلقة للاستعمال|[^)]*)\)\s*$/,''))+(a.l4?` <bdi dir="ltr" class="fql4">•${esc(a.l4)}</bdi>`:'');
function finLogo(a,sz){const b=finBank(a.b||a),s=sz||40,ini=b[4]||(a.bn||b[1]).replace(/^(بنك|مصرف|البنك)\s+/,'').trim().slice(0,2);
 return `<span class="blg" style="width:${s}px;height:${s}px;background:${b[3]};font-size:${Math.round(s*(ini.length>3?.26:ini.length>2?.3:.36))}px"><i>${b[0]==='cash'?'💵':esc(ini)}</i>${a.img?`<img src="${a.img}" alt="">`:b[2]?`<img src="https://www.google.com/s2/favicons?domain=${b[2]}&sz=128" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`}
function finAccBal(a){if(a.bal==null||a.bal==='')return null;let v=+a.bal;const s=finOwe(a)?-1:1;FIN.tx.forEach(x=>{if(x.meta&&x.meta.acc===a.id&&x.ts>(a.bts||0))v+=s*(x.kind==='in'?x.amount:-x.amount)});return v}
function finAccMatch(card4){if(!card4)return null;const x=finAccs().find(a=>a.l4&&a.l4===card4)||finAccs().find(a=>a.c4&&String(a.c4).split(/[\s,،]+/).includes(card4));if(x)return x;
 /* 2.92: بعض البنوك تعرض آخر ثلاثة أرقام فقط (*183)، فتُطابق إن كانت لحساب واحد لا غير */
 if(String(card4).length!==3)return null;const L=finAccs().filter(a=>[a.l4].concat(String(a.c4||'').split(/[\s,،]+/)).some(n=>n&&String(n).length===4&&String(n).endsWith(card4)));return L.length===1?L[0]:null}
/* التنبيهات */
function finAlerts(){const F=finSet(),now=Date.now(),L=[],mo=finMoKey(now);
 finScope(FIN.ob).filter(finDated).forEach(o=>{const d=Math.ceil((o.due-now)/864e5);const k=(FIN_OBK[o.kind]||FIN_OBK.other);
  if(o.kind==='chq'&&d>=0&&d<=Math.max(o.remind||0,3)){L.push({k:'r',ic:'🧾',t:`شيك يُصرف ${d===0?'اليوم':d===1?'غداً':'بعد '+d+' أيام'}: ${o.title}`,s:`${finFmt(o.amount,o.cur)} · تأكد أن الرصيد يكفي${o.meta&&o.meta.acc&&finAcc(o.meta.acc)?' في '+finAccName(finAcc(o.meta.acc)):''}`,ob:o.id});return}
  if(d<0)L.push({k:'r',ic:'⏰',t:`متأخر: ${o.title}`,s:`${finFmt(o.amount,o.cur)} · كان موعده ${finDay(o.due)}`,ob:o.id});
  else if(d<=Math.max(o.remind||0,0))L.push({k:o.kind==='ess'?'b':'y',ic:k[1],t:`${d===0?'اليوم':d===1?'غداً':'بعد '+d+' أيام'}: ${o.title}`,s:`${finFmt(o.amount,o.cur)} · ${finEntS(finEnt(o.ent))}`,ob:o.id})});
 const T=finScope(FIN.tx).filter(x=>x.kind==='out'&&finMoKey(x.ts)===mo),by={};T.forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount});
 const budOf=c=>FIN.ent?(+F.bud[FIN.ent+'|'+c]||0):F.ents.reduce((a,e)=>a+(+F.bud[e.id+'|'+c]||0),0);
 FIN_OUT.forEach(([c,e])=>{const b=budOf(c),s=by[c]||0;if(!b)return;if(s>=b)L.push({k:'r',ic:e,t:`تجاوزت ميزانية «${c}»`,s:`${finFmt(s)} من ${finFmt(b)}`,go:'bud'});else if(s>=b*.8)L.push({k:'y',ic:e,t:`اقتربت من حد «${c}»`,s:`صرفت ${Math.round(s*100/b)}% من الميزانية`,go:'bud'})});
 finAccs().filter(a=>!FIN.ent||a.ent===FIN.ent).forEach(a=>{const v=finAccBal(a);if(v==null||finOwe(a))return;const need=FIN.ob.filter(o=>finDated(o)&&o.meta&&o.meta.acc===a.id&&o.due<now+7*864e5).reduce((s,o)=>s+o.amount,0);
  if(need&&v<need)L.push({k:'r',ic:'💧',t:`رصيد ${finAccName(a)} لا يكفي`,s:`المتاح ${finFmt(v)} والمستحق هذا الأسبوع ${finFmt(need)}`,acc:a.id})});
 {const u=FIN.rev.filter(r=>r.unk&&!r.dis).length;if(u)L.push({k:'y',ic:'❓',t:`${u} خصم لم أتعرّف عليه، هل تعرفه؟`,s:'افتح المراجعة وأخبرني: أعرفه أو لا أعرفه',go:'rev'});if(FIN.rev.length)L.push({k:'b',ic:'📥',t:`${FIN.rev.length} حركة وصلت تنتظر مراجعتك`,s:'من رسائل البنك أو البريد أو الكشف',go:'rev'})}
 finScope(FIN.tx).filter(x=>x.meta&&(x.meta.dis==='open'||x.meta.dis==='bank'&&now-(x.meta.disT||0)>7*864e5)).forEach(x=>L.push({k:'r',ic:'❓',t:x.meta.dis==='bank'?`تابع البنك: خصم ${finFmt(x.amount)}`:`خصم لا تعرفه: ${finFmt(x.amount)}`,s:`${x.note||'بلا وصف'} · ${new Date(x.ts).toISOString().slice(0,10)} · ${x.meta.dis==='bank'?'مضى أسبوع على مراجعتك البنك':'راجع البنك للتأكد منه'}`,dis:x.id}));
 finAccs().filter(a=>a.t==='cc'&&a.lim&&(!FIN.ent||a.ent===FIN.ent)).forEach(a=>{const v=finAccBal(a);if(v!=null&&v>a.lim)L.push({k:'r',ic:'💳',t:`${finAccName(a)} تجاوزت حدّها`,s:`المستحق ${finFmt(v)} والحد ${finFmt(a.lim)}، وقد تُفرض رسوم تجاوز`,acc:a.id});else if(v!=null&&v>=a.lim*.8)L.push({k:'y',ic:'💳',t:`${finAccName(a)} قاربت حدّها`,s:`استعملت ${Math.round(v*100/a.lim)}% من ${finFmt(a.lim)}`,acc:a.id})});
 finStmtDue().forEach(a=>L.push({k:'y',ic:'📄',t:`حان كشف حساب ${finAccName(a)}`,s:`${a.st===1?'كل شهر':'كل ثلاثة أشهر'} · أرسله لأحلّل نفقاته`,stf:a.id}));
 {const R0=F.aecb;if(R0&&now-(R0.at||0)>182*864e5)L.push({k:'b',ic:'🏛',t:'حدّث تقريرك الائتماني',s:'مضت ستة أشهر على آخر تقرير',go:'aecb'})}
 wishOpen().filter(wishGood).forEach(w=>L.push({k:'y',ic:'🎯',t:`فرصة شراء: ${w.t}`,s:`${w.ck.store||'عرض حقيقي'}${w.ck.price?' '+finFmt(w.ck.price):''} · ميزانيتك تسمح`,wish:w.id}));
 {const H=finLinkHealth(FIN.link);if(H&&H.k!=='g')L.push({k:H.k==='r'?'r':'y',ic:'🔗',t:H.t,s:H.s,lnk:1});const HI=finInvHealth(FIN.link);if(HI)L.push({k:'y',ic:'🧾',t:HI.t,s:HI.s,lnk:1})}
 {const nb=(FIN.invBox||[]).length,nw=invWait().length;if(nb)L.push({k:'y',ic:'🧾',t:`${nb} فاتورة وصلت من البريد`,s:'راجعها واحفظها في أرشيف الفواتير',go:'inv'});if(nw)L.push({k:'b',ic:'⏰',t:`${nw} شراء بانتظار فاتورته`,s:'أضف صورتها إلى أرشيف الفواتير',go:'inv'})}
 if(FIN.inboxN&&!S.aiOn)L.push({k:'b',ic:'📥',t:`${FIN.inboxN} رسالة بنكية تنتظر`,s:'تُقرأ عند تفعيل الذكاء',go:''});
 const ord={r:0,y:1,b:2};return L.sort((a,b)=>ord[a.k]-ord[b.k])}
function finAlRow(x){return `<div class="fal ${x.k}"><span class="fali">${x.ic}</span><span class="falt" ${x.ob?`data-act="fn_ob_ed" data-id="${x.ob}"`:x.dis?`data-act="fn_dis" data-id="${x.dis}"`:x.stf?`data-act="st_for" data-a="${x.stf}"`:x.acc?`data-act="fn_acc" data-id="${x.acc}"`:x.lnk?`data-act="fn_link"`:x.go?`data-act="al_go" data-g="${x.go}"`:x.wish?`data-act="wish_ed" data-id="${x.wish}"`:''}><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.ob?`<button class="tbp" data-act="fn_ob_paid" data-id="${x.ob}">✓ دُفع</button>`:''}</div>`}
function sheetFinAlerts(){const L=finAlerts();
 openSheet(`<div class="hd"><h2>🔔 التنبيهات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${L.length?`<div class="card falc">${L.map(finAlRow).join('')}</div>`:`<div class="emp"><div class="emi">🔔</div><b>لا تنبيهات الآن</b><p>تظهر هنا المدفوعات القريبة والمتأخرة، وتجاوز الميزانية، ونقص الرصيد قبل الاستحقاق.</p></div>`}
 <button class="btn g w" style="margin-top:10px" data-act="fn_rem">⚙ إعداد التذكيرات</button>`)}
function sheetFinRem(){const F=finSet(),R=F.rem,T=calTargets();const ob=FIN.ob.filter(o=>o.active),inCal=ob.filter(o=>o.meta&&o.meta.cal).length;
 openSheet(`<div class="hd"><h2>⚙ التذكيرات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>📅 في التقويم</b><p class="spnote" style="margin:6px 0">أضمن طريقة: يصلك التنبيه على الجوال حتى لو كان التطبيق مغلقاً، قبل الموعد بالمدة التي اخترتها لكل التزام، ثم يوم الموعد.</p>
 <label class="l">التقويم</label><select id="rm_t" class="f">${T.map(([k,n])=>`<option value="${k}" ${(R.cal||localStorage.getItem('calTarget')||'')===k?'selected':''}>${n}</option>`).join('')}</select>
 <label class="pchk" style="margin-top:10px"><input type="checkbox" id="rm_auto" ${R.auto?'checked':''}> أضف كل التزام جديد إلى التقويم تلقائياً</label>
 <button class="btn w" style="margin-top:10px" data-act="rm_all">${inCal?`أضف الباقي (${ob.length-inCal}) إلى التقويم`:`أضف الالتزامات (${ob.length}) إلى التقويم`}</button>${inCal?`<small class="muted">في التقويم الآن: ${inCal}</small>`:''}</div>
 <div class="card"><b>📱 إشعار عند فتح الإدارة المالية</b><p class="spnote" style="margin:6px 0">ملخص يومي واحد بعدد المستحقات (بلا مبالغ) يظهر حين تفتح التطبيق.</p><label class="pchk"><input type="checkbox" id="rm_push" ${R.push?'checked':''}> فعّل الإشعار</label></div>
 <div class="card"><b>⏳ موعد التنبيه الافتراضي للالتزامات الجديدة</b><div class="chips" style="margin-top:8px">${[[0,'يوم الموعد'],[1,'قبل يوم'],[3,'قبل 3 أيام'],[7,'قبل أسبوع']].map(([v,t])=>`<button type="button" class="chip ${R.days===v?'on':''}" data-act="chs" data-t="rm_d" data-v="${v}">${t}</button>`).join('')}</div><input type="hidden" id="rm_d" value="${R.days}"></div>
 <button class="btn w" data-act="rm_save">✓ احفظ</button>`)}
function finCalEv(o){const d=new Date(o.due);d.setHours(9,0,0,0);const r=o.remind||0;return {title:'🔔 '+o.title+' — '+finFmt(o.amount,o.cur),start:d.getTime(),allDay:false,dur:15,alarms:r?[r*1440,0]:[0],rrule:o.freq==='monthly'?'MONTHLY':o.freq==='yearly'?'YEARLY':o.freq==='weekly'?'WEEKLY':'',notes:'من الإدارة المالية · '+finEntS(finEnt(o.ent)),url:''}}
async function finCalAdd(L,to){if(!L.length)return 0;
 if(to==='google'||to==='icloud'){let n=0;for(const o of L){try{await calApi('add',{target:to,event:finCalEv(o)});o.meta={...(o.meta||{}),cal:to};await finPut('fin_ob',o);n++}catch(e){toast('تعذّر: '+(e.message||e));break}}return n}
 const ics=L.map(o=>buildICS({...finCalEv(o),start:new Date(finCalEv(o).start),alarm:String((o.remind||0)*1440)})).map((s,i)=>i?s.replace(/^[\s\S]*?BEGIN:VEVENT/,'BEGIN:VEVENT').replace(/END:VCALENDAR\s*$/,''):s.replace(/END:VCALENDAR\s*$/,'')).join('\r\n')+'\r\nEND:VCALENDAR';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));a.download='التزاماتي.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);
 for(const o of L){o.meta={...(o.meta||{}),cal:'file'};await finPut('fin_ob',o)}return L.length}
function finNotify(){try{const R=finSet().rem;if(!R.push||!window.Notification||Notification.permission!=='granted'||!navigator.serviceWorker)return;const k=new Date().toDateString();if(localStorage.getItem('finNt')===k)return;
 const now=Date.now(),L=FIN.ob.filter(o=>finDated(o)&&o.due<now+((o.remind||0)+1)*864e5),sq=finSalAsk();const pq=!sq&&finSpecAsk();if(pq){localStorage.setItem('finNt',k);navigator.serviceWorker.ready.then(r=>r.showNotification('🗓️ الإدارة المالية',{body:`راتبك ينزل ${pq.dd===1?'غداً':pq.dd===0?'اليوم':'بعد يومين'}: هل توجد التزامات خاصة بهذا الشهر؟ اذكرها لأرتّبها وتُستقطع عند نزوله`,icon:'icon-192.png',tag:'fin'}));return}if(sq){localStorage.setItem('finNt',k);navigator.serviceWorker.ready.then(r=>r.showNotification('💼 الإدارة المالية',{body:`صباح الخير يا يحيى، هل استلمت راتب ${sq.mo}؟ افتح الإدارة المالية وأكّد بنقرة`,icon:'icon-192.png',tag:'fin'}));return}if(!L.length)return;const late=L.filter(o=>o.due<now-864e5).length;
 localStorage.setItem('finNt',k);navigator.serviceWorker.ready.then(r=>r.showNotification('💰 الإدارة المالية',{body:(()=>{const td=L.filter(o=>o.due<=new Date().setHours(23,59,59,999));return td.length?`هل سدّدت ${td.length===1?'«'+td[0].title+'»':td.length+' دفعات'} اليوم؟ افتح الإدارة المالية وأكّد بنقرة`:`${L.length} من مدفوعاتك مستحقة قريباً${late?'، منها '+late+' متأخرة':''}`})(),icon:'icon-192.png',tag:'fin'}))}catch(e){}}
function finAfterLoad(){finRevLoad();if(!FIN.linkT){FIN.linkT=1;finLinkLoad().then(()=>{if(S.tab==='fin')render()})}finNotify();if(!FIN.pulled){FIN.pulled=1;finInboxPull()}finTipLoad();finMonthly();wishAuto();invBoxPull().then(()=>{if((FIN.invBox||[]).length&&S.tab==='fin')render()})}
/* الحسابات */
function finAccHTML(){const A0=finAccs().filter(a=>!FIN.ent||a.ent===FIN.ent);
 const has=A0.filter(a=>!finOwe(a)).map(finAccBal).filter(v=>v!=null),owe=A0.filter(finOwe).map(finAccBal).filter(v=>v!=null);
 return `${A0.length?`<div class="fnsum" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="fs inc"><small>مجموع الأرصدة</small><b>${has.length?finFmt(has.reduce((a,b)=>a+b,0)):'—'}</b></div><div class="fs out"><small>مجموع المستحق</small><b>${owe.length?finFmt(owe.reduce((a,b)=>a+b,0)):'—'}</b></div></div>${has.length||owe.length?`<div class="card fsafe"><div><small>صافي ما تملك</small><b>${finFmt(has.reduce((a,b)=>a+b,0)-owe.reduce((a,b)=>a+b,0)-FIN.ob.filter(o=>o.active&&o.kind==='loan'&&o.meta&&o.meta.bal&&!((o.meta.acc&&finOwe(finAcc(o.meta.acc)||{}))||(o.meta.card&&finAcc(o.meta.card)))).reduce((a,o)=>a+o.meta.bal,0))}</b></div><p>الأرصدة − المستحق على البطاقات − الديون المسجّلة في الالتزامات</p></div>`:''}`:''}
 ${A0.length?`<div class="facl">${A0.map(a=>{const v=finAccBal(a),mo=FIN.tx.filter(x=>x.meta&&x.meta.acc===a.id&&x.kind==='out'&&finMoKey(x.ts)===FIN.mo).reduce((s,x)=>s+x.amount,0);const ty=FIN_ACT[a.t]||FIN_ACT.cur;
  return `<button class="fac" data-act="fn_acc" data-id="${a.id}" style="--bc:${finBank(a.b)[3]}">${finLogo(a,44)}<span class="fact"><b>${esc(finAccName(a))}</b><small>${ty[0]}${a.l4?' · <bdi dir="ltr">••'+esc(a.l4)+'</bdi>':''}${a.c4?' · 💳<bdi dir="ltr">••'+esc(a.c4)+'</bdi>':''} · ${finEnt(a.ent).e} ${esc(finEntS(finEnt(a.ent)))}</small>${mo?`<small>صُرف منه في ${finMoName(FIN.mo).split(' ')[0]}: ${finFmt(mo)}</small>`:''}</span><span class="facb"><small>${finOwe(a)?'المستحق':'الرصيد'}${a.lim?' من '+finFmt(a.lim):''}</small><b class="${v!=null&&!finOwe(a)&&v<0?'neg':''}">${v==null?'—':finFmt(v)}</b>${a.bts?`<small>${relT(a.bts)}</small>`:''}</span></button>`}).join('')}</div>`:`<div class="emp"><div class="emi">🏦</div><b>أضف حساباتك</b><p>اختر البنك بنقرة، ثم نوع الحساب. آخر أربعة أرقام تكفي ليربط التطبيق رسائل البنك بالحساب الصحيح تلقائياً، ولا يُحفظ أي رقم كامل.</p></div>`}
 <button class="btn w" style="margin-top:10px" data-act="acc_new">＋ حساب أو بطاقة</button>`}
function sheetFinAccNew(){openSheet(`<div class="hd"><h2>🏦 اختر البنك</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="bgrid">${FIN_BANKS.map(b=>`<button type="button" class="bgt" data-act="acc_bank" data-b="${b[0]}">${finLogo({b:b[0]},46)}<small>${esc(b[1])}</small></button>`).join('')}</div>`)}
function sheetFinAcc(id,bank){const F=finSet();const a=id?finAcc(id):{id:'',b:bank,t:bank==='cash'?'wal':'cur',ent:FIN.ent||F.ents[0].id,l4:'',nick:'',bal:null};if(!a)return;FIN.accImg=a.img||'';
 const v=id?finAccBal(a):null;
 openSheet(`<div class="hd"><h2>${id?'تعديل الحساب':'حساب جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fach"><span id="ac_lg">${finLogo(a,56)}</span><div><b>${esc(a.b==='other'?(a.bn||'بنك آخر'):finBank(a.b)[1])}</b><a class="lnk" data-act="acc_img">📷 ${a.img?'غيّر الصورة':'صورة من عندك'}</a>${a.img?` · <a class="lnk" data-act="acc_imgx">الشعار الأصلي</a>`:''}</div></div>
 <input type="file" id="ac_f" accept="image/*" hidden>
 ${a.b==='other'?`<input id="ac_bn" class="f" placeholder="اسم البنك" value="${esc(a.bn||'')}">`:''}
 <div class="sec"><span>النوع</span></div>${id?`<div class="actyv" id="ac_tv"><span class="chip on">${(FIN_ACT[a.t]||FIN_ACT.cur)[1]} ${(FIN_ACT[a.t]||FIN_ACT.cur)[0]}</span><button type="button" class="lnk" data-act="ac_tchg">تغيير النوع</button></div>`:''}<select id="ac_t" class="f" ${id?'hidden':''} onchange="const w=document.getElementById('ac_limw');if(w)w.hidden=this.value!=='cc'">${Object.entries(FIN_ACT).map(([k,[n,e]])=>`<option value="${k}" ${a.t===k?'selected':''}>${e} ${n}</option>`).join('')}</select>
 <input type="hidden" id="ac_e" value="${id?a.ent:(F.ents.some(e=>e.id==='me')?'me':F.ents[0].id)}">
 <div class="two" style="margin-top:12px"><div><label class="l">آخر 4 أرقام</label><input id="ac_l4" class="f" inputmode="numeric" maxlength="4" pattern="[0-9]*" value="${esc(a.l4||'')}" placeholder="اختياري" style="text-align:center;letter-spacing:3px" dir="ltr"></div><div><label class="l">آخر 4 من البطاقة</label><input id="ac_c4" class="f" inputmode="numeric" maxlength="9" value="${esc(a.c4||'')}" placeholder="اختياري" style="text-align:center;letter-spacing:3px" dir="ltr"></div></div><div class="two" style="margin-top:8px"><div><label class="l">${finOwe(a)?'المستحق الآن':'الرصيد الآن'}</label><input id="ac_b" class="f" inputmode="decimal" value="${v==null?'':Math.round(v*100)/100}" placeholder="اختياري" dir="ltr" style="text-align:center"></div></div>
 ${a.t==='cc'||!id?`<div id="ac_limw" ${a.t==='cc'?'':'hidden'}><label class="l">حد البطاقة الائتماني</label><input id="ac_lim" class="f" inputmode="decimal" value="${a.lim||''}" placeholder="اختياري" dir="ltr" style="text-align:center"></div>`:''}
 <input id="ac_n" class="f" style="margin-top:10px" placeholder="اسم مختصر (اختياري): مثل حساب الراتب" value="${esc(a.nick||'')}">
 ${a.t!=='fin'?`<div class="sec"><span>💳 وسيلة دفع</span></div><div class="chips">${[[0,'يظهر عند تسجيل المصروف'],[1,'مغلق للاستعمال']].map(([v,t])=>`<button type="button" class="chip ${(a.noPay?1:0)===v?'on':''}" data-act="chs" data-t="ac_np" data-v="${v}">${t}</button>`).join('')}</div><input type="hidden" id="ac_np" value="${a.noPay?1:0}">`:''}
 <div class="sec"><span>📄 ذكّرني بإرسال كشفه</span></div><div class="chips">${[[1,'كل شهر (نشط)'],[3,'كل 3 أشهر'],[0,'لا']].map(([v,t])=>`<button type="button" class="chip ${(a.st!=null?a.st:(['cur','cc'].includes(a.t)?1:3))===v?'on':''}" data-act="chs" data-t="ac_st" data-v="${v}">${t}</button>`).join('')}</div><input type="hidden" id="ac_st" value="${a.st!=null?a.st:(['cur','cc'].includes(a.t)?1:3)}">
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="acc_save" data-id="${a.id}" data-b="${a.b}">✓ احفظ</button>${id?`<button class="btn g" style="flex:1;color:#e5484d" data-act="acc_del" data-id="${a.id}">🗑 حذف</button>`:''}</div>
 <p class="spnote" style="margin-top:10px">الرصيد تقديري: يبدأ مما تكتبه هنا، ثم يتحرك مع الحركات المسجّلة على هذا الحساب. حدّثه متى شئت.</p>`);
 const l=$('#ac_l4');if(l)l.oninput=()=>{l.value=finDigits(l.value).replace(/\D/g,'').slice(0,4)}}
/* الالتزام: حقول أقل وخيارات بالنقر */
const FIN_OBT=[['شيك الإيجار','chq','سكن وإيجار','once'],['إيجار','rent','سكن وإيجار','monthly'],['كهرباء وماء','bill','كهرباء وماء','monthly'],['إنترنت وجوال','bill','اتصالات وإنترنت','monthly'],['الغاز','bill','غاز','monthly'],['قسط','loan','أقساط وتمويل','monthly'],['سداد البطاقة','loan','أخرى','monthly'],['رسوم المدرسة','ess','تعليم','yearly'],['مقاضي البيت','ess','بقالة وسوبرماركت','monthly'],['مصروف الأولاد','ess','أبناء وأسرة','monthly'],['راتب العاملة','ess','عمالة منزلية','monthly'],['اشتراك','sub','اشتراكات','monthly'],['تأمين','bill','وقود ومواصلات','yearly']];
function sheetFinOb(id,pre){const F=finSet();const o=id?FIN.ob.find(t=>t.id===id):{title:'',amount:'',kind:'bill',freq:'monthly',due:Date.now()+3*864e5,remind:F.rem.days,ent:FIN.ent||F.ents[0].id,cat:'فواتير وخدمات',active:true,meta:{},...(pre||{})};if(!o)return;
 const d=new Date(o.due),loc=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),m=o.meta||{};const ch=(t,v,L)=>`<div class="chips">${L.map(([k,n])=>`<button type="button" class="chip ${String(v)===String(k)?'on':''}" data-act="chs" data-t="${t}" data-v="${k}">${n}</button>`).join('')}</div><input type="hidden" id="${t}" value="${esc(String(v))}">`;
 openSheet(`<div class="hd"><h2>📅 ${id?'تعديل التزام':'التزام جديد'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${id?'':`<div class="scroll obtp">${FIN_OBT.map(([n,k,c,f],i)=>`<button type="button" class="chip" data-act="ob_tpl" data-i="${i}">${(FIN_OBK[k]||FIN_OBK.other)[1]} ${n}</button>`).join('')}</div>`}
 <input id="ob_t" class="f" value="${esc(o.title)}" placeholder="الاسم: مثل إيجار بيت أم فاطمة" style="margin-top:8px">
 <div class="fnamt sm"><input id="ob_a" inputmode="decimal" enterkeyhint="done" value="${o.amount}" placeholder="0" aria-label="المبلغ">${cuBtn('ob')}</div>
 <div class="row" style="gap:8px;align-items:center"><label class="l" style="margin:0;white-space:nowrap">الموعد القادم</label><input id="ob_d" class="f" type="date" value="${loc}" style="flex:1"></div>
 <div class="sec"><span>التكرار</span></div>${ch('ob_f',o.freq,Object.entries(FIN_FRQ))}
 <div class="sec"><span>لمن</span></div>${ch('ob_e',o.ent,F.ents.map(e=>[e.id,e.e+' '+esc(finEntS(e))]))}
 <div class="sec"><span>🔔 نبّهني</span></div>${ch('ob_r',o.remind,[[0,'يوم الموعد'],[1,'قبل يوم'],[3,'قبل 3 أيام'],[7,'قبل أسبوع']])}
 <details class="srcd obmore" ${o.kind==='loan'?'open':''}><summary>خيارات أكثر</summary>
 <div class="two"><div><label class="l">النوع</label><select id="ob_k" class="f">${Object.entries(FIN_OBK).map(([k,v])=>`<option value="${k}" ${o.kind===k?'selected':''}>${v[1]} ${v[0]}</option>`).join('')}</select></div><div><label class="l">البند في الميزانية</label><select id="ob_c" class="f">${FIN_OUT.map(([c])=>`<option ${o.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div></div>
 ${finAccs().length?`<label class="l">يُدفع من</label><select id="ob_acc" class="f"><option value="">—</option>${finAccs().map(a=>`<option value="${a.id}" ${m.acc===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}
 <div class="two" id="ob_loan"><div><label class="l">المتبقي من الدين</label><input id="ob_bal" class="f" inputmode="decimal" value="${m.bal||''}" placeholder="للديون والأقساط"></div><div><label class="l">نسبة الفائدة السنوية %</label><input id="ob_rate" class="f" inputmode="decimal" value="${m.rate||''}" placeholder="0 إن كان بلا فائدة"></div></div></details>
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="ob_save" data-id="${id||''}">✓ احفظ</button>${id?`<button class="btn g" style="flex:1;color:#e5484d" data-act="ob_del" data-id="${id}">🗑 حذف</button>`:''}</div>
 ${id&&m.cal?`<p class="spnote" style="margin-top:8px">📅 هذا الالتزام في تقويمك${m.cal==='file'?' (أضيف بملف)':''}. إن غيّرت موعده فعدّله في التقويم أيضاً.</p>`:''}`);
 if(!id&&!o.title)setTimeout(()=>{const t=$('#ob_t');t&&t.focus()},60)}
function finActs3(){Object.assign(A,{
 ac_tchg:()=>{const v=$('#ac_tv'),t=$('#ac_t');if(v)v.hidden=true;if(t){t.hidden=false;t.focus()}},
 chs:(d,el)=>{const h=$('#'+d.t);if(h)h.value=d.v;if(d.t==='ac_t'){const w=$('#ac_limw');if(w)w.hidden=d.v!=='cc'}if(d.t==='ak_e'&&FIN.ask){FIN.ask.mem='';const m=$('#ak_m');if(m)m.innerHTML=finMemChips(d.v,'','ak_mem')}const box=el&&el.closest('.chips');if(box)box.querySelectorAll('[data-act=chs]').forEach(b=>b.classList.toggle('on',b===el))},
 fn_sec:d=>{FIN.sec=d.s;render();scrollTo({top:0})},
 fn_bell:()=>sheetFinAlerts(),fn_rem:()=>sheetFinRem(),
 al_go:d=>{closeSheet();if(d.g==='inv')A.fn_inv();else if(d.g==='aecb')sheetFinAecb();else if(d.g==='bud')sheetFinBud();else if(d.g==='rev'){FIN.sec='dash';render();setTimeout(()=>{const r=$('.fnrev');r&&r.scrollIntoView({block:'start',behavior:'smooth'})},60)}},
 rm_save:async()=>{const R=finSet().rem;R.cal=$('#rm_t').value;R.auto=$('#rm_auto').checked;R.days=+$('#rm_d').value;const p=$('#rm_push').checked;
  if(p&&window.Notification&&Notification.permission!=='granted'){try{const g=await Notification.requestPermission();if(g!=='granted'){toast('لم يُسمح بالإشعارات من الجهاز');R.push=false}else R.push=true}catch(e){R.push=false}}else R.push=p;
  try{localStorage.setItem('calTarget',R.cal)}catch(e){}prefsSave();closeSheet();toast('حُفظت التذكيرات ✓')},
 rm_all:async()=>{const to=$('#rm_t').value,b=$('[data-act=rm_all]');const L=FIN.ob.filter(o=>finDated(o)&&!(o.meta&&o.meta.cal));if(!L.length){toast('كل الالتزامات في التقويم');return}
  if(b){b.disabled=true;b.textContent='يُضاف…'}const n=await finCalAdd(L,to);finSet().rem.cal=to;prefsSave();toast(n?(to==='file'?'نُزّل ملف التقويم، افتحه لإضافة '+n+' التزاماً':'أُضيف '+n+' التزاماً إلى التقويم ✓'):'لم يُضف شيء');sheetFinRem()},
 fn_ob_cal:async d=>{const o=FIN.ob.find(x=>x.id===d.id);if(!o)return;const R=finSet().rem;const to=R.cal||localStorage.getItem('calTarget')||calTargets()[0][0];const n=await finCalAdd([o],to);if(n){toast(to==='file'?'نُزّل ملف التقويم':'أُضيف إلى التقويم مع التنبيه ✓');render()}},
 ob_tpl:(d,el)=>{const [n,k,c,f]=FIN_OBT[+d.i];const t=$('#ob_t');if(t&&!t.value.trim())t.value=n;else if(t)t.value=n+' '+t.value.replace(new RegExp('^'+n+'\\s*'),'');$('#ob_k').value=k;$('#ob_c').value=c;const fb=document.querySelector(`[data-act=chs][data-t=ob_f][data-v=${f}]`);fb&&A.chs({t:'ob_f',v:f},fb);
  el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const mo=$('.obmore');if(mo&&k==='loan')mo.open=true;const a=$('#ob_a');a&&a.focus()},
 ob_save:async d=>{const t=$('#ob_t').value.trim(),a=parseFloat(finDigits($('#ob_a').value).replace(/,/g,'')),dt=$('#ob_d').value;if(!t){toast('اكتب اسم الالتزام');$('#ob_t').focus();return}if(!(a>=0)){toast('اكتب المبلغ');$('#ob_a').focus();return}if(!dt){toast('حدد الموعد');return}
  const old=d.id?FIN.ob.find(o=>o.id===d.id):null;const meta={...((old&&old.meta)||(!d.id&&FIN.obPre)||{})};{const pp=$('#ob_p');if(pp&&pp.value)meta.pay=pp.value}{const k=$('#ob_k').value,xf=$('#ob_xf'),xt=$('#ob_xt'),vr=$('#ob_var');if(k==='xfer'&&xf){meta.from=xf.value||undefined;meta.to=xt.value||undefined;if(meta.from&&meta.from===meta.to){toast('اختر حسابين مختلفين');return}}else{delete meta.from;delete meta.to}if(vr&&k==='bill'&&vr.checked)meta.var=1;else delete meta.var}{const w=$('#ob_why');if(w){const v=w.value.trim();if(v)meta.why=v;else delete meta.why}const en=$('#ob_end');if(en){if(en.value&&$('#ob_f').value!=='once')meta.end=new Date(en.value+'T12:00').getTime();else delete meta.end}}const ac=$('#ob_acc');if(ac)meta.acc=ac.value||undefined;const bal=parseFloat(finDigits($('#ob_bal').value).replace(/,/g,'')),rate=parseFloat(finDigits($('#ob_rate').value).replace(/,/g,''));
  if(bal>0)meta.bal=bal;else delete meta.bal;if(rate>=0&&$('#ob_rate').value.trim())meta.rate=rate;else delete meta.rate;
  const due=new Date(dt+'T09:00').getTime();if(old&&old.due!==due&&meta.cal&&meta.cal!=='file')toast('تذكير: عدّل الموعد في التقويم أيضاً');
  const r={id:d.id||finUid(),title:t,amount:a||0,cur:CU.ob||finSet().cur,kind:$('#ob_k').value,freq:$('#ob_f').value,due,remind:+$('#ob_r').value,ent:$('#ob_e').value,cat:$('#ob_c').value,active:true,meta,created:(old&&old.created)||Date.now()};
  if(await finPut('fin_ob',r)){if(old)Object.assign(old,r);else FIN.ob.push(r);closeSheet();render();toast('حُفظ الالتزام ✓');const R=finSet().rem;if(!old&&R.auto&&(R.cal==='google'||R.cal==='icloud')){const n=await finCalAdd([r],R.cal);if(n)toast('وأُضيف إلى التقويم مع التنبيه ✓')}}},
 fn_again:d=>{const x=FIN.tx.find(t=>t.id===d.id);if(x)sheetFinAdd(x.cat,x.kind,{amount:x.amount,note:x.note,acc:x.meta&&x.meta.acc||'',ent:x.ent,mem:x.meta&&x.meta.mem||''})},
 fn_acc:d=>sheetFinAcc(d.id),acc_new:()=>sheetFinAccNew(),acc_bank:d=>sheetFinAcc('',d.b),
 acc_img:()=>{const i=$('#ac_f');if(!i)return;i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{const u=await imgToJpeg(f);const im=new Image();im.src=u;await im.decode();const c=document.createElement('canvas'),s=160;c.width=c.height=s;const x=c.getContext('2d');const r=Math.min(im.width,im.height);x.drawImage(im,(im.width-r)/2,(im.height-r)/2,r,r,0,0,s,s);FIN.accImg=c.toDataURL('image/jpeg',.85);$('#ac_lg').innerHTML=`<span class="blg" style="width:56px;height:56px"><img src="${FIN.accImg}" alt=""></span>`}catch(e){toast('تعذّرت قراءة الصورة')}};i.click()},
 acc_imgx:()=>{FIN.accImg='';const b=$('[data-act=acc_save]');$('#ac_lg').innerHTML=finLogo({b:b.dataset.b},56)},
 acc_save:d=>{const F=finSet();const old=d.id?finAcc(d.id):null;const l4=finDigits($('#ac_l4').value).replace(/\D/g,'').slice(-4);const bv=$('#ac_b').value.trim();const bal=bv?parseFloat(finDigits(bv).replace(/,/g,'')):null;
  const a={...(old||{}),id:d.id||finUid(),b:d.b,t:$('#ac_t').value,ent:$('#ac_e').value,l4,nick:$('#ac_n').value.trim(),img:FIN.accImg||undefined,lim:parseFloat(finDigits(($('#ac_lim')||{}).value||'').replace(/,/g,''))||undefined,st:+(($('#ac_st')||{}).value||0),c4:finDigits(($('#ac_c4')||{}).value||'').replace(/[^\d,]/g,'').split(',').map(x=>x.slice(-4)).filter(x=>x.length===4).join(','),cts:(old&&old.cts)||Date.now(),noPay:(($('#ac_np')||{}).value==='1')||undefined,net:(($('#ac_net')||{}).value)||undefined,tier:(($('#ac_tier')||{}).value)||undefined};const bn=$('#ac_bn');if(bn)a.bn=bn.value.trim();
  if(bal!=null&&!isNaN(bal)){const cur=old?finAccBal(old):null;if(cur==null||Math.abs(cur-bal)>.005){a.bal=bal;a.bts=Date.now()}}else{a.bal=null;a.bts=0}
  if(old)Object.assign(old,a);else F.acc.push(a);prefsSave();closeSheet();FIN.sec='acc';render();toast('حُفظ الحساب ✓')},
 acc_del:d=>{const F=finSet();if(!confirm('حذف هذا الحساب من القائمة؟ الحركات المسجّلة تبقى.'))return;F.acc=F.acc.filter(a=>a.id!==d.id);prefsSave();closeSheet();render()},
 fa_acc:(d,el)=>{if(!FIN.add)return;FIN.add.acc=d.a;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const a=finAcc(d.a);if(a&&a.ent){FIN.add.ent=a.ent;document.querySelectorAll('#fa_e .chip').forEach(b=>b.classList.toggle('on',b.dataset.e===a.ent))}}})}

/* ---------- الإدارة المالية: لوحة اليوم، والحاسبات الثلاث (v2.09) ---------- */
const finToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function finMoStats(k,L){L=L||finScope(FIN.tx);const M=L.filter(x=>finMoKey(x.ts)===k);const out=M.filter(x=>x.kind==='out').reduce((a,x)=>a+x.amount,0),inc=M.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amount,0);return {M,out,inc}}
function finSafeV(){const now=new Date(),end=finCycEnd(),left=Math.max(1,Math.ceil((end-now)/864e5));const {out,inc}=finMoStats(finMoKey(Date.now()));const due=finScope(FIN.ob).filter(o=>finDated(o)&&o.due<=end).reduce((a,o)=>a+o.amount,0);return {v:inc-out-due,day:(inc-out-due)/left,inc,out,due,left}}
function finDebtTot(){return finScope(FIN.ob).filter(o=>o.active&&o.kind==='loan').reduce((a,o)=>a+(+(o.meta&&o.meta.bal)||0),0)+finAccs().filter(a=>finOwe(a)&&(!FIN.ent||a.ent===FIN.ent)&&!FIN.ob.some(o=>o.kind==='loan'&&o.meta&&(o.meta.acc===a.id||o.meta.card===a.id)&&o.meta.bal)).reduce((s,a)=>s+Math.max(0,finAccBal(a)||0),0)}
function finTipLocal(){const F=finSet(),T=[],mo=finMoKey(Date.now()),{out,inc,M}=finMoStats(mo),S0=finSafeV(),by={};M.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount});
 const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];const I=finInsights();const av=finAvgOut();const nx=finScope(FIN.ob).filter(o=>finDated(o)&&o.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
 if(S0.inc&&S0.v<0)T.push(['انتبه للشهر',`مصروفك والتزاماتك المتبقية تزيد على دخلك هذا الشهر بـ${finFmt(-S0.v)}. أجّل ما يمكن تأجيله من المشتريات غير الضرورية حتى الراتب القادم.`]);
 if(nx)T.push(['استعد للدفعة القادمة',`«${nx.title}» بمبلغ ${finFmt(nx.amount)} ${finDay(nx.due)}. خصّص مبلغها الآن في حساب مستقل حتى لا يذوب في المصروف اليومي.`]);
 if(top&&out)T.push(['أكبر بنودك',`«${top[0]}» أخذ ${Math.round(top[1]*100/out)}% من مصروف الشهر (${finFmt(top[1])}). لو خفّضته 10% لوفّرت نحو ${finFmt(top[1]*.1)} شهرياً.`]);
 if(I.subs.length)T.push(['راجع اشتراكاتك',`لديك ${I.subs.length} دفعة متكررة لم تسجّلها التزاماً، كلفتها نحو ${finFmt(I.subs.reduce((a,s)=>a+s.yr,0))} في السنة. ألغِ ما لا تستعمله هذا الأسبوع.`]);
 if(av&&!(F.goals||[]).some(g=>g.em))T.push(['صندوق الطوارئ',`متوسط مصروفك الشهري ${finFmt(av)}. ابدأ صندوق طوارئ يغطي ثلاثة أشهر (${finFmt(av*3)})، ولو بمبلغ صغير ثابت كل راتب.`]);
 if(inc&&S0.v>0)T.push(['ادفع لنفسك أولاً',`المتاح لك حتى آخر الشهر ${finFmt(S0.v)}. حوّل جزءاً منه الآن إلى الادخار قبل أن يُصرف، ولو 10% (${finFmt(S0.v*.1)}).`]);
 T.push(['الصدقة بركة','الصدقة لا تنقص المال. خصّص لها بنداً ثابتاً صغيراً في الميزانية لتكون عادة لا تنقطع.']);
 const i=Math.floor(Date.now()/864e5)%T.length;return {h:T[i][0],t:T[i][1],loc:1}}
async function finTipLoad(force){const F=finSet();if(!force&&F.tip&&F.tip.d===finToday())return;if(!S.aiOn||!FIN.tx.length||FIN.tipBusy)return;FIN.tipBusy=1;if(force&&S.tab==='fin')render();
 try{const r=await aiJ('fintip',{ctx:finCtx(),today:finToday(),prev:F.tip&&F.tip.t||''});F.tip={d:finToday(),h:r.h,t:r.t};prefsSave()}catch(e){if(force)toast('تعذّرت النصيحة الآن')}FIN.tipBusy=0;if(S.tab==='fin')render()}
function finHero(){const F=finSet(),tip=F.tip&&F.tip.d===finToday()?F.tip:finTipLocal(),AL=finAlerts(),S0=finSafeV();const nd=new Date();
 const R=[],due=finDueNow(),fb=finBills();if(fb.length)R.push(`<div class="fhr fbl"><span>⚠️</span><span data-act="fb_open"><b>${fb.length===1?'مشكلة في دفع «'+esc(fb[0].name)+'»':fb.length+' اشتراكات عليها مشكلة في الدفع'}</b><small><em class="fhg">تنبيه</em> حدّث طريقة الدفع حتى لا تنقطع الخدمة</small></span></div>`);const sq=finSalAsk(),pq=!sq&&finSpecAsk();if(pq){R.push(finSpecRow());const k=new Date().toDateString();let a='';try{a=localStorage.getItem('finSpecAsk')||''}catch(e){}if(a!==k&&!document.documentElement.classList.contains('shon')){try{localStorage.setItem('finSpecAsk',k)}catch(e){}setTimeout(()=>{if(S.tab==='fin'&&finSpecAsk())sheetFinSpec()},450)}}if(sq){R.push(finSalRow());const k=new Date().toDateString();let a='';try{a=localStorage.getItem('finSalAsk')||''}catch(e){}if(a!==k&&!document.documentElement.classList.contains('shon')){try{localStorage.setItem('finSalAsk',k);localStorage.setItem('finDueAsk',k)}catch(e){}setTimeout(()=>{if(S.tab==='fin'&&finSalAsk())sheetFinSal()},450)}}
 if(due.length){const k=new Date().toDateString();if(localStorage.getItem('finDueAsk')!==k&&!document.documentElement.classList.contains('shon')){localStorage.setItem('finDueAsk',k);setTimeout(()=>{if(S.tab==='fin'&&finDueNow().length)sheetFinDue()},450)}
  const tot=due.reduce((a,o)=>a+obAed(o),0);R.push(`<div class="fhr"><span>💳</span><span data-act="fn_due"><b>${due.length===1?esc(obAsk(due[0])):'هل سدّدت '+due.length+' دفعات مستحقة؟'}</b><small><em class="fhg">سداد</em> ${finFmt(tot)}</small></span>${due.length===1?`<button data-act="fn_due_yes" data-id="${due[0].id}">✓ نعم</button>`:`<button data-act="fn_due">أكّد</button>`}</div>`)}
 if(FIN.rev.length||FIN.inboxN)R.push(`<div class="fhr"><span>📥</span><span data-act="rv_open"><b>${FIN.rev.length?FIN.rev.length+' حركة تنتظر مراجعتك':FIN.inboxN+' رسالة وصلت من البنك والبريد'}</b><small><em class="fhg">الوارد</em> ${FIN.rev.length?'احفظها بنقرة، والمكرر مستبعد':'تُقرأ تلقائياً حين يكون الذكاء مفعّلاً'}</small></span><button data-act="rv_open">راجع</button></div>`);
 const dueIds=new Set(due.map(o=>o.id));AL.filter(x=>x.k!=='b'&&!(x.ob&&dueIds.has(x.ob))).slice(0,Math.max(0,3-R.length)).forEach(x=>R.push(`<div class="fhr"><span>${x.ic}</span><span ${x.ob?`data-act="fn_ob_ed" data-id="${x.ob}"`:x.dis?`data-act="fn_dis" data-id="${x.dis}"`:x.stf?`data-act="st_for" data-a="${x.stf}"`:x.go?`data-act="al_go" data-g="${x.go}"`:x.acc?`data-act="fn_acc" data-id="${x.acc}"`:x.wish?`data-act="wish_ed" data-id="${x.wish}"`:''}><b>${esc(x.t)}</b><small><em class="fhg">${x.k==='r'?'عاجل':'تنبيه'}</em> ${esc(x.s)}</small></span>${x.ob?`<button data-act="fn_ob_paid" data-id="${x.ob}">✓ دُفع</button>`:''}</div>`));
 {const G=wishOpen().filter(wishGood);if(G.length&&R.length<3)R.push(`<div class="fhr"><span>🎯</span><span data-act="wish_ed" data-id="${G[0].id}"><b>${esc(G[0].t)}${G[0].ck.price?' · '+finFmt(G[0].ck.price):''}</b><small><em class="fhg">فرصة</em> ${esc(G[0].ck.why||'')}</small></span></div>`)}
 const more=AL.filter(x=>x.k!=='b').length;
 return `<div class="hero fhero fhero2"><div class="fhh"><span>${nf({weekday:'long'}).format(nd)} · ${nf({day:'numeric',month:'long'}).format(nd)}<br><b class="fhti">${R.length?'يحتاج انتباهك':'لا شيء يحتاج انتباهك اليوم ✓'}</b></span>${S0.inc&&!finCycOn()?`<span class="fhsafe" title="الدخل − المصروف − المستحق قبل آخر الشهر"><small>المتاح حتى آخر الشهر</small><b class="${S0.v<0?'neg':''}">${finFmt(S0.v)}</b><small>${S0.v>0?'≈ '+finFmt(S0.day)+' في اليوم':'تجاوزت دخلك'}</small></span>`:''}</div>
 ${R.length?`<div class="fhlist">${R.join('')}${more>R.length?`<button class="fhall" data-act="fn_bell">كل التنبيهات (${more}) ›</button>`:''}</div>`:''}
 <div class="fhtip fhtip2"><div class="fhtt"><span>💡</span><b>${esc(tip.h)}</b>${tip.loc?'':'<i>بالذكاء</i>'}</div><p>${esc(tip.t)}</p><div class="fhb"><button data-act="fn_adv" class="fhadv">💬 اسأل المستشار المالي الذكي</button>${S.aiOn?`<button data-act="tip_new" ${FIN.tipBusy?'disabled':''}>${FIN.tipBusy?'يفكّر…':'🔄 نصيحة أخرى'}</button>`:''}</div></div></div>`}
document.addEventListener('scroll',e=>{const t=e.target;if(!t||t.id!=='fh_t')return;const i=Math.round(Math.abs(t.scrollLeft)/t.clientWidth);document.querySelectorAll('.fhdots i').forEach((d,k)=>d.classList.toggle('on',k===i))},{capture:true,passive:true});
/* الحاسبات: المصروف والدخل والميزان والديون */
function finSumTiles(out,inc,dPct,pm){const debt=finDebtTot();return `<div class="fnsum f4"><button class="fs out" data-act="fc_out"><small>المصروف ›</small><b>${finFmt(out)}</b>${dPct===null?'':`<i class="${dPct>0?'up':'dn'}">${dPct>0?'▲':'▼'} ${Math.abs(dPct)}% عن ${finMoName(pm).split(' ')[0]}</i>`}</button><button class="fs inc" data-act="fc_in"><small>الدخل ›</small><b>${finFmt(inc)}</b>${inc?`<i>ادّخرت ${Math.max(0,Math.round((inc-out)*100/inc))}%</i>`:''}</button><button class="fs bal" data-act="fc_flow"><small>المتبقي ›</small><b class="${inc-out<0?'neg':''}">${finFmt(inc-out)}</b></button><button class="fs dbt" data-act="fn_debt"><small>الديون ›</small><b>${debt?finFmt(debt):'—'}</b>${debt?'':'<i>أضف ديونك لخطة السداد</i>'}</button></div>`}
function finBars(L,tot,cls){const mx=Math.max(...L.map(x=>x[1]),1);return `<div class="fbars">${L.map(([n,v,sub])=>`<div class="fbr"><span class="fbn">${n}</span><span class="fbv"><i class="${cls||''}" style="width:${Math.max(2,Math.round(v*100/mx))}%"></i></span><b>${finFmt(v)}</b>${tot?`<small>${Math.round(v*100/tot)}%</small>`:''}${sub?`<small class="fbs">${sub}</small>`:''}</div>`).join('')}</div>`}
function sheetFinOutStats(){const mo=FIN.mo,{M,out}=finMoStats(mo),pm=finMoStats(finMoShift(mo,-1)),O=M.filter(x=>x.kind==='out');const now=new Date(),isCur=mo===finMoKey(Date.now());const dim=new Date(+mo.slice(0,4),+mo.slice(5),0).getDate(),day=isCur?now.getDate():dim;
 const avgD=out/day,proj=isCur?avgD*dim:out;const g=(f)=>{const o={};O.forEach(x=>{const k=f(x);o[k]=(o[k]||0)+x.amount});return Object.entries(o).sort((a,b)=>b[1]-a[1])};
 const byC=g(x=>x.cat).map(([c,v])=>[finCatE(c)+' '+esc(c),v]),byE=g(x=>x.ent).map(([e,v])=>[finEnt(e).e+' '+esc(finEntS(finEnt(e))),v]),byA=g(x=>x.meta&&x.meta.acc||'').map(([a,v])=>[a&&finAcc(a)?esc(finAccName(finAcc(a))):'💵 نقداً أو غير محدد',v]),byN=g(x=>finKeyOf(x)).filter(([k])=>k).slice(0,6).map(([k,v])=>[esc(k),v]);
 openSheet(`<div class="hd"><h2>🧮 حاسبة المصروف · ${finMoName(mo)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fkp"><div><small>المصروف</small><b class="neg">${finFmt(out)}</b></div><div><small>متوسط اليوم</small><b>${finFmt(Math.round(avgD))}</b></div><div><small>${isCur?'المتوقع للشهر':'الشهر السابق'}</small><b>${finFmt(Math.round(isCur?proj:pm.out))}</b></div></div>
 ${isCur&&pm.out?`<p class="spnote">إذا استمر الصرف بهذا المعدل ينتهي الشهر عند ${finFmt(Math.round(proj))}، ${proj>pm.out?'أي أكثر من الشهر السابق بـ'+finFmt(Math.round(proj-pm.out)):'أي أقل من الشهر السابق بـ'+finFmt(Math.round(pm.out-proj))}.</p>`:''}
 <div class="sec"><span>حسب البند</span></div>${O.length?finBars(byC,out,'r'):'<div class="spnote">لا مصروفات بعد.</div>'}
 ${byE.length>1?`<div class="sec"><span>حسب الجهة</span><a data-act="fn_cmp">⚖️ قارن البيوت</a></div>${finBars(byE,out,'r')}`:''}
 ${(()=>{const bm=g(x=>x.meta&&x.meta.mem||'').filter(([m])=>m&&finMem(m)).map(([m,v])=>[finRel(finMem(m))[1]+' '+esc(finMem(m).n),v]);return bm.length?`<div class="sec"><span>حسب الأفراد</span><a data-act="fn_mem">👨‍👩‍👧 الأفراد</a></div>${finBars(bm,out,'r')}`:''})()}
 ${finAccs().length&&byA.length?`<div class="sec"><span>حسب الحساب</span></div>${finBars(byA,out,'r')}`:''}
 ${byN.length?`<div class="sec"><span>أين تصرف أكثر</span></div>${finBars(byN,out,'r')}`:''}`)}
function sheetFinIn(){const mo=FIN.mo,{M,inc,out}=finMoStats(mo),I=M.filter(x=>x.kind==='in');const ks=[1,2,3,4,5,6].map(n=>finMoShift(mo,-n)),hist=ks.map(k=>finMoStats(k).inc).filter(v=>v>0);const avg=hist.length?hist.reduce((a,b)=>a+b,0)/hist.length:0;
 const g={};I.forEach(x=>{const k=x.cat+(x.note?' · '+x.note:'');g[k]=(g[k]||0)+x.amount});const L=Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[esc(k),v]);const rate=inc?Math.round((inc-out)*100/inc):0;
 openSheet(`<div class="hd"><h2>🧮 حاسبة الدخل · ${finMoName(mo)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fkp"><div><small>الدخل</small><b class="pos">${finFmt(inc)}</b></div><div><small>متوسط 6 أشهر</small><b>${avg?finFmt(avg):'—'}</b></div><div><small>نسبة الادخار</small><b class="${rate<0?'neg':'pos'}">${inc?rate+'%':'—'}</b></div></div>
 <p class="spnote">${inc?(rate>=20?'نسبة ادخار جيدة. القاعدة الشائعة أن يُدّخر 20% من الدخل على الأقل.':rate>0?`تدّخر ${rate}% من دخلك. لو بلغت 20% لادّخرت ${finFmt(inc*.2)} هذا الشهر.`:'مصروفك هذا الشهر تجاوز دخلك.'):'لم يُسجَّل دخل هذا الشهر بعد. سجّل الراتب من زر «💼 دخل».'}</p>
 <div class="sec"><span>مصادر الدخل</span></div>${L.length?finBars(L,inc,'g'):'<div class="spnote">—</div>'}
 <button class="btn g w" style="margin-top:12px" data-act="fc_addin">＋ سجّل دخلاً</button>`)}
function sheetFinFlow(){const ks=[5,4,3,2,1,0].map(n=>finMoShift(FIN.mo,-n)),R=ks.map(k=>({k,...finMoStats(k)})),mx=Math.max(...R.map(r=>Math.max(r.inc,r.out)),1);
 const sv=R.filter(r=>r.inc).map(r=>r.inc-r.out),avgS=sv.length?sv.reduce((a,b)=>a+b,0)/sv.length:0;
 openSheet(`<div class="hd"><h2>⚖️ ميزان الأشهر الستة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fflow">${R.map(r=>`<div class="ffc"><div class="ffb"><i class="g" style="height:${Math.round(r.inc*100/mx)}%"></i><i class="r" style="height:${Math.round(r.out*100/mx)}%"></i></div><small>${finMoName(r.k).split(' ')[0]}</small><b class="${r.inc-r.out<0?'neg':''}">${r.inc||r.out?Math.round((r.inc-r.out)/100)/10+'k':'—'}</b></div>`).join('')}</div>
 <div class="ffl"><span><i class="g"></i> الدخل</span><span><i class="r"></i> المصروف</span></div>
 <div class="fkp"><div><small>متوسط ما يتبقى شهرياً</small><b class="${avgS<0?'neg':'pos'}">${sv.length?finFmt(avgS):'—'}</b></div><div><small>لو ادّخرته سنة</small><b>${sv.length&&avgS>0?finFmt(avgS*12):'—'}</b></div></div>`)}
function finActs4(){Object.assign(A,{fc_out:()=>sheetFinOutStats(),fc_in:()=>sheetFinIn(),fc_flow:()=>sheetFinFlow(),fc_addin:()=>{closeSheet();sheetFinAdd('راتب','in')},tip_new:()=>finTipLoad(true)})}

/* ---------- الإدارة المالية: مصروف لا أعرف بنده، والخصم المجهول، والكشوف الدورية وتقاريرها، وتقرير الاتحاد للمعلومات الائتمانية (v2.10) ---------- */
function finAskBox(){return `<div class="fnask"><div class="searchbar"><span style="font-size:18px">❓</span><input id="fn_q" placeholder="مصروف لا تعرف بنده؟ أو «أريد شراء…»" autocomplete="off" enterkeyhint="done"></div><button class="tb ask" data-act="fn_parse" aria-label="صنّفه"><span>✓</span><small>صنّفه</small></button></div>`}
function sheetFinAsk(r,raw){const F=finSet();FIN.ask={...r,rec:'once',fq:'monthly',raw};const L=finOutFor(r.ent);if(!L.some(x=>x[0]===r.cat))r.cat='أخرى';
 const ch=(t,v,A0)=>`<div class="chips">${A0.map(([k,n])=>`<button type="button" class="chip ${String(v)===String(k)?'on':''}" data-act="chs" data-t="${t}" data-v="${k}">${n}</button>`).join('')}</div><input type="hidden" id="${t}" value="${esc(String(v))}">`;
 openSheet(`<div class="hd"><h2>❓ صنّف المصروف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fnamt sm"><input id="ak_a" inputmode="decimal" value="${r.amount||''}" placeholder="0" aria-label="المبلغ"><span>${F.cur==='AED'?'د.إ':F.cur}</span></div>
 <input id="ak_n" class="f" value="${esc(r.note||'')}" placeholder="لمن دفعته أو على ماذا">
 <div class="sec"><span>البند ${FIN.askAI?'<small class="muted">· 🤖 يقترح…</small>':''}</span></div><div class="chips" id="ak_cs">${L.map(([c,e])=>`<button type="button" class="chip ${r.cat===c?'on':''}" data-act="chs" data-t="ak_c" data-v="${esc(c)}">${e} ${esc(c)}</button>`).join('')}</div><input type="hidden" id="ak_c" value="${esc(r.cat)}">
 <div class="sec"><span>لمن</span></div>${ch('ak_e',r.ent,F.ents.map(e=>[e.id,e.e+' '+esc(finEntS(e))]))}<div class="chips" id="ak_m">${finMemChips(r.ent,r.mem||'','ak_mem')}</div>
 <div class="sec"><span>هل هو مرة واحدة أم يتكرر؟</span></div><div class="chips"><button type="button" class="chip on" data-act="ak_rec" data-v="once">مرة واحدة</button><button type="button" class="chip" data-act="ak_rec" data-v="rec">يتكرر</button></div>
 <div id="ak_rx" hidden><div class="sec"><span>كل كم؟</span></div>${ch('ak_f','monthly',[['weekly','أسبوعياً'],['monthly','شهرياً'],['yearly','سنوياً']])}<p class="spnote">سأسجّله الآن، وأضيفه إلى التزاماتك لأذكّرك به في موعده القادم.</p></div>
 <button class="btn w fasave" data-act="ak_save">✓ سجّل</button>`);
 const a=$('#ak_a');if(a&&!r.amount)a.focus()}
/* الخصم المجهول */
function sheetFinDis(id){const x=FIN.tx.find(t=>t.id===id);if(!x)return;const a=x.meta&&x.meta.acc&&finAcc(x.meta.acc);const st=x.meta.dis;
 openSheet(`<div class="hd"><h2>❓ خصم لم تتعرّف عليه</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="fnpva"><b>${finAmt(x.amount,'out')}</b><small>${esc(x.note||'بلا وصف')} · ${new Date(x.ts).toISOString().slice(0,10)}${a?' · '+esc(finAccName(a)):''}${x.meta.card4?' · ••'+esc(x.meta.card4):''}</small></div>
 ${st==='bank'?`<p class="spnote">أبلغت البنك ${x.meta.disT?relT(x.meta.disT):''}. سأذكّرك بالمتابعة بعد أسبوع إن لم يُحسم.</p>`:''}</div>
 <div class="card fstep"><b>ماذا تفعل؟</b><br>١. راجع إيصالاتك ورسائلك ومن معك في البيت، فقد يكون اشتراكاً أو دفعة نسيتها.<br>٢. إن لم تعرفه: افتح تطبيق البنك أو اتصل به، واطلب تفاصيل الحركة (اسم التاجر الكامل ورقم المرجع).<br>٣. إن لم تكن أنت من أجراها: اطلب الاعتراض عليها، وأوقف البطاقة مؤقتاً من تطبيق البنك.</div>
 <div class="fdis"><button class="btn" data-act="dis_k" data-id="${id}">عرفته ← صنّفه</button><button class="btn g" data-act="dis_b" data-id="${id}">📞 راجعت البنك</button><button class="btn g" data-act="dis_r" data-id="${id}">↩ أُعيد المبلغ</button><button class="btn g" data-act="dis_ok" data-id="${id}">كان صحيحاً</button></div>`)}
/* الكشوف الدورية */
function finStmtDue(){return finAccs().filter(a=>a.st&&(!FIN.ent||a.ent===FIN.ent)&&Date.now()-(a.lastSt||a.cts||0)>a.st*30*864e5)}
function sheetFinStPick(){const L=finAccs();if(!L.length){A.st_for({a:''});return}
 openSheet(`<div class="hd"><h2>📄 كشف أي حساب؟</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="facl">${L.map(a=>`<button class="fac" data-act="st_for" data-a="${a.id}" style="--bc:${finBank(a.b)[3]}">${finLogo(a,40)}<span class="fact"><b>${esc(finAccName(a))}</b><small>${(FIN_ACT[a.t]||FIN_ACT.cur)[0]}${a.l4?' · ••'+esc(a.l4):''}${a.lastSt?' · آخر كشف '+relT(a.lastSt):''}</small></span></button>`).join('')}<button class="fac" data-act="st_for" data-a=""><span class="blg" style="width:40px;height:40px;background:#64748B"><i>؟</i></span><span class="fact"><b>حساب غير مسجّل</b></span></button></div><p class="spnote" style="margin-top:10px">PDF أو Excel أو صورة. يُقرأ الملف على جهازك ثم يرسَل نصه للذكاء لاستخراج الحركات، ولا يُحفظ الملف نفسه.</p>`)}
function finStmtSum(items){const out=items.filter(x=>x.kind==='out'),inc=items.filter(x=>x.kind==='in'),by={},mer={};out.forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount;const k=(x.merchant||x.note||'').trim();if(k)mer[k]=(mer[k]||{n:0,s:0}),mer[k].n++,mer[k].s+=x.amount});
 const ds=items.map(x=>x.date).sort();return {من:ds[0],إلى:ds[ds.length-1],عدد_الحركات:items.length,مجموع_الخارج:Math.round(out.reduce((a,x)=>a+x.amount,0)),مجموع_الداخل:Math.round(inc.reduce((a,x)=>a+x.amount,0)),حسب_البند:by,
  أكثر_الجهات:Object.entries(mer).sort((a,b)=>b[1].s-a[1].s).slice(0,20).map(([k,v])=>[k,Math.round(v.s),v.n]),غير_واضحة:out.filter(x=>x.unclear).slice(0,20).map(x=>[x.date,x.amount,x.merchant||x.note]),رسوم:out.filter(x=>/رسوم|fee|charge|فائدة|غرامة|interest|penalty/i.test((x.merchant||'')+' '+(x.note||''))).map(x=>[x.date,x.amount,x.merchant||x.note]),الحركات:items.slice(0,250).map(x=>[x.date,x.kind==='in'?x.amount:-x.amount,x.merchant||x.note,x.cat])}}
/* التقارير المحفوظة */
function finReps(){const F=finSet();F.reps=F.reps||[];return F.reps}
function sheetFinRepView(id){const r=finReps().find(x=>x.id===id);if(!r)return;
 openSheet(`<div class="hd"><h2>📑 ${esc(r.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card frep">${mdLite(r.md)}</div><p class="spnote">📚 له نسخة في «المكتبة الشخصية ← المالية والتركة ← التقارير المالية».</p>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:1" data-act="rep_print" data-id="${id}">🖨 طباعة أو PDF</button><button class="btn g" style="flex:1;color:#e5484d" data-act="rep_del" data-id="${id}">🗑 حذف</button></div>`)}
function finPrintDoc(title,body){const h=`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:system-ui,-apple-system,'Segoe UI',Tahoma;margin:28px;color:#111;line-height:1.9}h1{font-size:22px}b{font-weight:700}table{width:100%;border-collapse:collapse;font-size:13px}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:right}</style><h1>${esc(title)}</h1>${body}<script>setTimeout(()=>print(),400)<\/script></html>`;const w=window.open(URL.createObjectURL(new Blob([h],{type:'text/html'})),'_blank');if(!w)toast('اسمح بفتح النوافذ للطباعة')}
/* تقرير الاتحاد للمعلومات الائتمانية */
const AECB_BANDS=[[746,'ممتاز','#16a34a'],[711,'جيد جداً','#22c55e'],[651,'جيد','#84cc16'],[541,'مقبول','#f59e0b'],[300,'يحتاج تحسيناً','#e5484d']];
const aecbBand=s=>AECB_BANDS.find(b=>s>=b[0])||AECB_BANDS[AECB_BANDS.length-1];
function sheetFinAecb(){const F=finSet(),R=F.aecb;
 const up=`<input type="file" id="ae_f" accept=".pdf,image/*" hidden><button class="btn ${R?'g':''} w" data-act="ae_up" style="margin-top:10px">${R?'⬆ حدّث بتقرير جديد':'⬆ ارفع تقريرك (PDF)'}</button>`;
 const SC=F.aecbScore,scH=SC?`<div class="card fsafe"><div><small>درجتك الائتمانية · ${esc(SC.date||'')}</small><b>${SC.score} <small>من ${SC.max}</small></b><small>${esc(SC.band||'')}</small></div>${SC.prev?`<div><small>المقياس السابق</small><b>${SC.prev.score} <small>من ${SC.prev.max}</small></b><small>${esc(SC.prev.band||'')}</small></div>`:''}<p>من تطبيق الاتحاد للمعلومات الائتمانية. ارفع التقرير الكامل ليظهر تحليل تسهيلاتك ومتأخراتك.</p></div>`:'';
 if(!R)return openSheet(`<div class="hd"><h2>🏛 تقريرك الائتماني</h2><button class="ib" data-act="close">${ic('x')}</button></div>${scH}
 <div class="emp"><div class="emi">🏛</div><b>تقرير الاتحاد للمعلومات الائتمانية</b><p>نزّله من تطبيق الاتحاد للمعلومات الائتمانية بالهوية الرقمية (UAE PASS)، ثم ارفعه هنا. يستخرج التطبيق درجتك وتسهيلاتك وأقساطك والمتأخرات والشيكات المرتجعة، ويقترح خطوات لتحسين سجلك، ويذكّرك بتحديثه كل ستة أشهر.</p></div>${up}
 <p class="spnote">لا يحفظ التطبيق اسمك ولا رقم هويتك ولا أرقام الحسابات من التقرير، ولا الملف نفسه؛ يحفظ الأرقام المالية الملخصة فقط.</p>`);
 const b=aecbBand(R.score),act=R.facilities.filter(f=>!/مغلق|closed/i.test(f.status)),tot=act.reduce((a,f)=>a+f.balance,0),inst=act.reduce((a,f)=>a+f.installment,0),od=act.reduce((a,f)=>a+f.overdue,0);
 const ccL=act.filter(f=>/بطاقة/.test(f.type)),ccU=ccL.reduce((a,f)=>a+f.limit,0)?Math.round(ccL.reduce((a,f)=>a+f.balance,0)*100/ccL.reduce((a,f)=>a+f.limit,0)):null;
 const inc=finAvgIn();const dbr=inc?Math.round(inst*100/inc):null;
 openSheet(`<div class="hd"><h2>🏛 تقريرك الائتماني</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${R.score?`<div class="aeg"><div class="aegb"><i style="inset-inline-start:${Math.round((R.score-300)*100/600)}%;background:${b[2]}"></i></div><div class="aegs"><b style="color:${b[2]}">${R.score}</b><span>${b[1]}</span><small>من 300 إلى 900 · تقرير ${esc(R.date||'')}</small></div></div>`:''}
 <div class="fkp"><div><small>الرصيد القائم</small><b>${finFmt(tot)}</b></div><div><small>الأقساط الشهرية</small><b>${finFmt(inst)}</b></div><div><small>متأخرات</small><b class="${od?'neg':'pos'}">${od?finFmt(od):'لا يوجد'}</b></div></div>
 <div class="fkp"><div><small>استعمال البطاقات</small><b class="${ccU>30?'neg':''}">${ccU==null?'—':ccU+'%'}</b></div><div><small>الأقساط من الدخل</small><b class="${dbr>50?'neg':''}">${dbr==null?'—':dbr+'%'}</b></div><div><small>شيكات مرتجعة</small><b class="${R.bounced.count?'neg':'pos'}">${R.bounced.count||'لا يوجد'}</b></div></div>
 ${R.summary?`<p class="spnote">${esc(R.summary)}</p>`:''}
 <div class="sec"><span>التسهيلات القائمة (${act.length})</span></div><div class="card fnob">${act.map(f=>`<div class="fo"><span class="foi">${/بطاقة/.test(f.type)?'💳':/سيارة/.test(f.type)?'🚗':/عقار/.test(f.type)?'🏠':'🏦'}</span><span class="fot"><b>${esc(f.lender)}</b><small>${esc(f.type)}${f.last4?' · ••'+esc(f.last4):''}${f.limit?' · الحد '+finFmt(f.limit):''}</small></span><span class="foa"><b>${finFmt(f.balance)}</b><small class="muted">${f.installment?finFmt(f.installment)+' شهرياً':''}${f.overdue?' · <b class="neg">متأخر '+finFmt(f.overdue)+'</b>':''}</small></span></div>`).join('')||'<div class="spnote">لا تسهيلات قائمة.</div>'}</div>
 ${R.tips&&R.tips.length?`<div class="sec"><span>لتحسين سجلك</span></div><div class="card"><ul class="aetip">${R.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:1" data-act="ae_debts">＋ أضف التسهيلات إلى ديوني</button><button class="btn g" style="flex:1" data-act="ae_print">🖨 طباعة</button></div>${up}
 <p class="spnote">نطاقات الدرجة استرشادية وتختلف تسمياتها بين الجهات. لا يحفظ التطبيق اسمك ولا هويتك ولا أرقام الحسابات.</p>`)}
function finAvgIn(){const ks=[1,2,3].map(n=>finMoShift(finMoKey(Date.now()),-n)).concat([finMoKey(Date.now())]);const s=ks.map(k=>FIN.tx.filter(x=>x.kind==='in'&&finMoKey(x.ts)===k).reduce((a,x)=>a+x.amount,0)).filter(v=>v>0);return s.length?s.reduce((a,b)=>a+b,0)/s.length:0}
function finActs5(){Object.assign(A,{
 fn_parse:()=>{const q=$('#fn_q');const raw=q?q.value.trim():'';if(!raw){q&&q.focus();return}if(/^(أريد|اريد|أبغى|ابغى|أبي|ابي|ودّي|ودي|نفسي|بشتري|سأشتري)\s+(شراء|أشتري|اشتري)/.test(raw)){q.value='';wishAdd(raw);return}const r=finParse(raw)||{};if(r.err){toast(r.err);return}if(!r.amount){toast('اكتب المبلغ مع الوصف');return}
  q.value='';FIN.askAI=S.aiOn&&r.cat==='أخرى';sheetFinAsk(r,raw);
  if(FIN.askAI){const tok=FIN.ask;aiJ('finx',{kind:'sms',text:raw,cats:FIN_OUT.map(c=>c[0]),today:finToday()}).then(o=>{const it=(o.items||[])[0];FIN.askAI=false;if(FIN.ask!==tok)return;if(it&&FIN_OUT.some(c=>c[0]===it.cat)){const b=document.querySelector(`#ak_cs [data-v="${it.cat}"]`);if(b){A.chs({t:'ak_c',v:it.cat},b);toast('🤖 اقترح الذكاء: '+it.cat)}}const h=$('#sheet .sec small');h&&h.remove()}).catch(()=>{FIN.askAI=false})}},
 ak_rec:(d,el)=>{FIN.ask.rec=d.v;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const x=$('#ak_rx');if(x)x.hidden=d.v!=='rec'},
 ak_save:async()=>{const k=FIN.ask;if(!k)return;const a=parseFloat(finDigits($('#ak_a').value).replace(/,/g,''));if(!(a>0)){toast('اكتب المبلغ');return}const note=$('#ak_n').value.trim(),cat=$('#ak_c').value||'أخرى',ent=$('#ak_e').value;
  const tx={id:finUid(),ts:k.ts||Date.now(),amount:a,cur:finSet().cur,kind:'out',cat,ent,note,src:'ask',meta:k.mem?{mem:k.mem}:{},created:Date.now()};if(!(await finPut('fin_tx',tx)))return;FIN.tx.unshift(tx);
  if(note&&cat!==k.cat){const F=finSet();F.learn=F.learn||{};F.learn[finKeyOf(tx)]=cat;prefsSave()}
  if(k.rec==='rec'){const fq=$('#ak_f').value;const nx=finAdv({due:tx.ts,freq:fq});const ob={id:finUid(),title:note||cat,amount:a,cur:tx.cur,kind:cat==='اشتراكات'?'sub':cat==='فواتير وخدمات'?'bill':'ess',freq:fq,due:nx,remind:finSet().rem.days,ent,cat,active:true,meta:k.mem?{mem:k.mem}:{},created:Date.now()};if(await finPut('fin_ob',ob))FIN.ob.push(ob)}
  FIN.ask=null;closeSheet();render();toast(k.rec==='rec'?'سُجّل، وأُضيف إلى التزاماتك المتكررة ✓':'سُجّل في «'+cat+'» ✓');invAfter(tx)},
 rv_unk:d=>{const r=FIN.rev.find(x=>x.rid===d.id);if(!r)return;if(d.v==='no'){r.dis=1;r.on=true}else{r.unk=false;r.dis=0}render()},
 fn_dis:d=>sheetFinDis(d.id),
 dis_k:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;delete x.meta.dis;await finPut('fin_tx',x);closeSheet();sheetFinTx(d.id)},
 dis_b:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;x.meta={...x.meta,dis:'bank',disT:Date.now()};await finPut('fin_tx',x);closeSheet();render();toast('سأذكّرك بالمتابعة بعد أسبوع')},
 dis_ok:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;delete x.meta.dis;await finPut('fin_tx',x);closeSheet();render();toast('حُفظ ✓')},
 dis_r:async d=>{const x=FIN.tx.find(t=>t.id===d.id);if(!x)return;x.meta={...x.meta,dis:'done'};await finPut('fin_tx',x);const r={id:finUid(),ts:Date.now(),amount:x.amount,cur:x.cur,kind:'in',cat:'أخرى',ent:x.ent,note:'استرداد: '+(x.note||''),src:'refund',meta:x.meta.acc?{acc:x.meta.acc,ref:x.id}:{ref:x.id},created:Date.now()};if(await finPut('fin_tx',r))FIN.tx.unshift(r);closeSheet();render();toast('سُجّل الاسترداد ✓')},
 st_pick:()=>{if(!S.aiOn){toast('قراءة الكشف تحتاج تفعيل الذكاء');return}sheetFinStPick()},
 st_for:d=>{FIN.stAcc=d.a||'';closeSheet();const i=$('#fn_st');if(!i)return;i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;toast('📄 يقرأ الكشف، قد يستغرق دقيقة…');
  try{let r;if(/^image\//.test(f.type))r=await aiJ('finx',{kind:'stmt',img:await imgToJpeg(f),cats:FIN_OUT.map(c=>c[0]),today:finToday()});else{const t=await finStmtText(f);r=await aiJ('finx',{kind:'stmt',text:t.slice(0,60000),cats:FIN_OUT.map(c=>c[0]),today:finToday()})}
   const items=r.items||[];const ac=FIN.stAcc&&finAcc(FIN.stAcc);const n=finRevAdd(items,'stmt',FIN.stAcc);if(ac){ac.lastSt=Date.now();prefsSave()}
   FIN.lastStmt=items.length?{acc:FIN.stAcc,name:ac?finAccName(ac):'كشف حساب',ts:Date.now(),items}:null;const dd=FIN.rev.filter(x=>x.src==='stmt'&&x.dup).length;FIN.sec='dash';render();setTimeout(()=>{const v=$('.fnrev');v&&v.scrollIntoView({block:'start',behavior:'smooth'})},60);
   toast(n?`وجدت ${n} حركة${dd?'، منها '+dd+' مسجّلة من قبل':''}`:'لم أجد حركات في الملف')}catch(e){toast('تعذّرت القراءة: '+(e.message||e))}};i.click()},
 st_rep:async(d,el)=>{const L=FIN.lastStmt;if(!L||!S.aiOn)return;if(el){el.disabled=true;el.textContent='🤖 يحلّل الكشف ويكتب التقرير…'}
  try{const r=await aiJ('finrep',{stmt:{الحساب:L.name,...finStmtSum(L.items)},ctx:finCtx()});const rep={id:finUid(),ts:Date.now(),t:'تحليل كشف '+L.name+' · '+new Date().toLocaleDateString('ar-AE-u-nu-latn',{month:'long',year:'numeric'}),md:r.md};const R=finReps();R.unshift(rep);R.splice(12);prefsSave();finArchive(rep.t,rep.md,'rep:'+rep.id,GEN_DEG);FIN.lastStmt=null;render();sheetFinRepView(rep.id)}catch(e){toast('تعذّر التحليل: '+(e.message||e));if(el){el.disabled=false;el.textContent='🤖 حلّل الكشف وأعدّ تقريراً'}}},
 rep_open:d=>sheetFinRepView(d.id),rep_print:d=>{const r=finReps().find(x=>x.id===d.id);if(r)finPrintDoc(r.t,mdLite(r.md))},
 rep_del:d=>{if(!confirm('حذف هذا التقرير؟'))return;const F=finSet();F.reps=finReps().filter(x=>x.id!==d.id);prefsSave();closeSheet()},
 fn_aecb:()=>sheetFinAecb(),
 ae_up:()=>{if(!S.aiOn){toast('قراءة التقرير تحتاج تفعيل الذكاء');return}const i=$('#ae_f');if(!i)return;i.value='';i.onchange=async()=>{const f=i.files[0];if(!f)return;const b=$('[data-act=ae_up]');if(b){b.disabled=true;b.textContent='يقرأ التقرير…'}
  try{let r;if(/^image\//.test(f.type))r=await aiJ('finaecb',{img:await imgToJpeg(f)});else{const P=await pdfJs();const doc=await P.getDocument({data:await f.arrayBuffer()}).promise;let t='';for(let k=1;k<=Math.min(doc.numPages,15);k++){const pg=await doc.getPage(k);const c=await pg.getTextContent();t+=c.items.map(x=>x.str).join(' ')+'\n'}r=await aiJ('finaecb',{text:t})}
   const F=finSet();F.aecb={...r,at:Date.now()};prefsSave();{const act=r.facilities.filter(f=>!/مغلق|closed/i.test(f.status));finArchive('التقرير الائتماني · '+(r.date||finToday()),[`## الدرجة: ${r.score||'—'} (${aecbBand(r.score)[1]})`,r.summary||'','','## التسهيلات القائمة',...act.map(f=>`- ${f.lender} · ${f.type}: الرصيد ${finFmt(f.balance)}، القسط ${finFmt(f.installment)}${f.overdue?'، متأخر '+finFmt(f.overdue):''}`),'',`- شيكات مرتجعة: ${r.bounced.count} · استعلامات: ${r.enquiries}`,...((r.tips||[]).length?['','## لتحسين السجل',...r.tips.map(t=>'- '+t)]:[])].join('\n'),'aecb:'+(r.date||finToday()),'تلخيص')}sheetFinAecb();toast('قُرئ التقرير، وحُفظت نسخة في رف «المالية والتركة» ✓')}catch(e){toast('تعذّرت القراءة: '+(e.message||e));if(b){b.disabled=false;b.textContent='⬆ ارفع تقريرك (PDF)'}}};i.click()},
 ae_debts:async()=>{const R=finSet().aecb;if(!R)return;let n=0;for(const f of R.facilities.filter(f=>!/مغلق|closed/i.test(f.status)&&f.balance>0)){const t=f.lender+' · '+f.type;if(FIN.ob.some(o=>o.kind==='loan'&&o.title===t))continue;
  const ob={id:finUid(),title:t,amount:f.installment||Math.round(f.balance*.05),cur:'AED',kind:'loan',freq:'monthly',due:Date.now()+15*864e5,remind:3,ent:'me',cat:'أخرى',active:true,meta:{bal:f.balance,aecb:1},created:Date.now()};if(await finPut('fin_ob',ob)){FIN.ob.push(ob);n++}}
  toast(n?`أُضيف ${n} ديناً. عدّل موعد كل قسط ونسبة فائدته من «الالتزامات»`:'التسهيلات مضافة من قبل');closeSheet();render()},
 ae_print:()=>{const R=finSet().aecb;if(!R)return;const act=R.facilities.filter(f=>!/مغلق|closed/i.test(f.status));finPrintDoc('ملخص التقرير الائتماني '+(R.date||''),`<p>الدرجة: <b>${R.score||'—'}</b> (${aecbBand(R.score)[1]})</p><p>${esc(R.summary||'')}</p><table><tr><th>الجهة</th><th>النوع</th><th>الحد</th><th>الرصيد</th><th>القسط</th><th>متأخر</th></tr>${act.map(f=>`<tr><td>${esc(f.lender)}</td><td>${esc(f.type)}</td><td>${finFmt(f.limit)}</td><td>${finFmt(f.balance)}</td><td>${finFmt(f.installment)}</td><td>${finFmt(f.overdue)}</td></tr>`).join('')}</table><p>شيكات مرتجعة: ${R.bounced.count} · استعلامات: ${R.enquiries}</p>${(R.tips||[]).length?'<h3>لتحسين السجل</h3><ul>'+R.tips.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':''}`)}})}

/* ---------- الإدارة المالية: البنود الخاصة، وإخفاء البنود لكل جهة، ومقارنة البيوت (v2.10) ---------- */
function finCatsSync(){const F=PREFS.fin||{};(F.cats||[]).forEach(c=>{if(!FIN_OUT.some(x=>x[0]===c[0])){const i=FIN_OUT.findIndex(x=>x[0]==='أخرى');FIN_OUT.splice(i<0?FIN_OUT.length:i,0,[c[0],c[1]||'🏷',c[2]||''])}});
 for(let i=FIN_OUT.length-1;i>=0;i--){const n=FIN_OUT[i][0];if(FIN_OUT[i].cu&&!(F.cats||[]).some(c=>c[0]===n))FIN_OUT.splice(i,1)}FIN_OUT.forEach(x=>{if((F.cats||[]).some(c=>c[0]===x[0]))x.cu=1})}
const finHid=(e)=>{const F=finSet();return (F.hide&&e&&F.hide[e])||[]};
const finOutFor=(e)=>{const h=finHid(e);return FIN_OUT.filter(x=>!h.includes(x[0])||x[0]==='أخرى')};
function sheetFinCats(e){const F=finSet();e=e||FIN.catE||FIN.ent||'h1';if(!F.ents.some(x=>x.id===e))e=F.ents[0].id;FIN.catE=e;const h=finHid(e);
 openSheet(`<div class="hd"><h2>🏷 البنود</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote">اختر الجهة، ثم انقر البند لإظهاره أو إخفائه في شبكتها. البند المخفي يبقى في الحسابات القديمة ولا يُحذف.</p>
 <div class="chips">${F.ents.map(x=>`<button type="button" class="chip ${x.id===e?'on':''}" data-act="ct_e" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 <div class="fctl">${FIN_OUT.map(([c,em])=>{const off=h.includes(c)&&c!=='أخرى';const cu=(F.cats||[]).some(k=>k[0]===c);return `<div class="fct ${off?'off':''}"><button type="button" class="fctb" data-act="ct_tg" data-c="${esc(c)}" ${c==='أخرى'?'disabled':''}><span>${em}</span><b>${esc(c)}</b><small>${c==='أخرى'?'ثابت':off?'مخفي':'ظاهر'}</small></button>${cu?`<button type="button" class="tbp" data-act="ct_del" data-c="${esc(c)}" aria-label="حذف البند">🗑</button>`:''}</div>`}).join('')}</div>
 <div class="card"><b>＋ بند جديد</b><div class="row" style="gap:6px;margin-top:8px"><input id="ct_em" class="f" style="width:58px;text-align:center" placeholder="🏷" maxlength="4"><input id="ct_n" class="f" style="flex:1" placeholder="مثل: مصروف المزرعة، هدايا، حيوانات أليفة"></div>
 <input id="ct_k" class="f" style="margin-top:6px" placeholder="كلمات يُعرف بها (اختياري): مزرعة علف بيطري">
 <div class="chips" style="margin-top:8px"><span class="muted" style="font-size:12.5px">يظهر في:</span>${F.ents.map(x=>`<button type="button" class="chip on" data-act="ct_ein" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 <button class="btn w" style="margin-top:10px" data-act="ct_add">أضف البند</button></div>`)}
function sheetFinCmp(){const F=finSet(),mo=FIN.mo||finMoKey(Date.now()),pm=finMoShift(mo,-1);const E=F.ents.filter(e=>FIN.cmpE?FIN.cmpE.includes(e.id):e.id!=='me');const cols=['#2563eb','#db2777','#059669','#d97706'];
 const M=FIN.tx.filter(x=>x.kind==='out'&&finMoKey(x.ts)===mo),P=FIN.tx.filter(x=>x.kind==='out'&&finMoKey(x.ts)===pm);
 const s=(L,e,c)=>L.filter(x=>x.ent===e&&(!c||x.cat===c)).reduce((a,x)=>a+x.amount,0);
 const cats=FIN_OUT.map(x=>x[0]).filter(c=>E.some(e=>s(M,e.id,c)));const mx=Math.max(1,...cats.flatMap(c=>E.map(e=>s(M,e.id,c))));
 openSheet(`<div class="hd"><h2>⚖️ مقارنة البيوت · ${finMoName(mo)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="chips">${F.ents.map(e=>`<button type="button" class="chip ${E.some(x=>x.id===e.id)?'on':''}" data-act="cmp_e" data-e="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 <div class="fkp" style="grid-template-columns:repeat(${Math.max(1,E.length)},minmax(0,1fr));margin-top:10px">${E.map((e,i)=>{const t=s(M,e.id),p=s(P,e.id),d=p?Math.round((t-p)*100/p):null;return `<div style="border-top:4px solid ${cols[i]}"><small>${e.e} ${esc(finEntS(e))}</small><b>${finFmt(t)}</b><small>${d===null?'':(d>0?'▲ ':'▼ ')+Math.abs(d)+'% عن '+finMoName(pm).split(' ')[0]}</small></div>`}).join('')}</div>
 ${cats.length?`<div class="fcmp">${cats.map(c=>`<div class="fcr"><div class="fcn">${finCatE(c)} ${esc(c)}</div>${E.map((e,i)=>{const v=s(M,e.id,c);const b=+F.bud[e.id+'|'+c]||0;return `<div class="fcb"><span class="fce">${e.e}</span><span class="fcv"><i style="width:${Math.max(v?2:0,Math.round(v*100/mx))}%;background:${cols[i]}"></i></span><b>${v?finFmt(v):'—'}</b>${b?`<small class="${v>b?'neg':''}">من ${finFmt(b)}</small>`:''}</div>`}).join('')}</div>`).join('')}</div>`:'<div class="spnote">لا مصروفات مسجّلة لهذه الجهات في هذا الشهر.</div>'}
 <div class="ffl">${E.map((e,i)=>`<span><i style="background:${cols[i]}"></i> ${esc(finEntS(e))}</span>`).join('')}</div>`)}
function finActs6(){Object.assign(A,{
 fn_cats:()=>{closeSheet();sheetFinCats()},ct_e:d=>sheetFinCats(d.e),
 ct_tg:d=>{const F=finSet();F.hide=F.hide||{};const e=FIN.catE,L=F.hide[e]=F.hide[e]||[];const i=L.indexOf(d.c);if(i>=0)L.splice(i,1);else L.push(d.c);prefsSave();sheetFinCats(e);if(S.tab==='fin')render()},
 ct_ein:(d,el)=>el.classList.toggle('on'),
 ct_add:()=>{const F=finSet();const n=$('#ct_n').value.trim().replace(/\s+/g,' ');if(!n){toast('اكتب اسم البند');$('#ct_n').focus();return}if(FIN_OUT.some(x=>x[0]===n)||FIN_IN.some(x=>x[0]===n)){toast('البند موجود');return}
  F.cats=F.cats||[];F.cats.push([n,$('#ct_em').value.trim()||'🏷',$('#ct_k').value.trim()]);F.hide=F.hide||{};document.querySelectorAll('[data-act=ct_ein]').forEach(b=>{if(!b.classList.contains('on')){const L=F.hide[b.dataset.e]=F.hide[b.dataset.e]||[];L.push(n)}});
  finCatsSync();prefsSave();sheetFinCats(FIN.catE);render();toast('أُضيف البند ✓')},
 ct_del:d=>{const F=finSet();const used=FIN.tx.filter(x=>x.cat===d.c).length;if(!confirm(used?`في هذا البند ${used} حركة، ستبقى مسجّلة باسمه. حذف البند من القائمة؟`:'حذف هذا البند؟'))return;F.cats=(F.cats||[]).filter(c=>c[0]!==d.c);Object.values(F.hide||{}).forEach(L=>{const i=L.indexOf(d.c);if(i>=0)L.splice(i,1)});finCatsSync();prefsSave();sheetFinCats(FIN.catE);render()},
 fn_cmp:()=>{closeSheet();sheetFinCmp()},
 cmp_e:d=>{const F=finSet();let L=FIN.cmpE||F.ents.filter(e=>e.id!=='me').map(e=>e.id);L=L.includes(d.e)?L.filter(x=>x!==d.e):L.concat(d.e);if(!L.length)return;FIN.cmpE=F.ents.map(e=>e.id).filter(id=>L.includes(id));sheetFinCmp()}})}

/* ---------- الإدارة المالية: أرشفة التقارير في رف «المالية والتركة»، وأفراد كل بيت (v2.10) ---------- */
const FIN_ARC_NB='المالية والتركة',FIN_ARC_TP='التقارير المالية';
function finArchive(title,text,ref,deg){try{if(!VAULT.open)return;const old=S.items.find(i=>i.source_app==='maliyyati'&&i.source_ref===ref);
 if(old){old.title=title;old.text=text}else{const it=fix({title,text,field:VAULT_LIB,notebook:FIN_ARC_NB,topic:FIN_ARC_TP,degree:deg||'تلخيص',type:'أخرى',source_app:'maliyyati',source_ref:ref,icon:'📑'});Object.assign(it,{field:VAULT_LIB,notebook:FIN_ARC_NB,topic:FIN_ARC_TP});S.items.push(it)}save()}catch(e){console.warn('archive',e)}}
function finMonthText(k){const F=finSet(),{M,out,inc}=finMoStats(k,FIN.tx),pk=finMoShift(k,-1),P=finMoStats(pk,FIN.tx);const by={},be={};M.filter(x=>x.kind==='out').forEach(x=>{by[x.cat]=(by[x.cat]||0)+x.amount;be[x.ent]=(be[x.ent]||0)+x.amount});
 const paid=M.filter(x=>x.src==='ob');const rate=inc?Math.round((inc-out)*100/inc):null;const d=P.out?Math.round((out-P.out)*100/P.out):null;
 return [`## ملخص ${finMoName(k)}`,`- الدخل: ${finFmt(inc)}`,`- المصروف: ${finFmt(out)}${d===null?'':` (${d>0?'أكثر':'أقل'} من ${finMoName(pk)} بـ${Math.abs(d)}%)`}`,`- المتبقي: ${finFmt(inc-out)}${rate===null?'':` · نسبة الادخار ${rate}%`}`,
  '','## أكبر البنود',...Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,v])=>`- ${c}: ${finFmt(v)}${out?` (${Math.round(v*100/out)}%)`:''}`),
  '','## حسب الجهة',...Object.entries(be).sort((a,b)=>b[1]-a[1]).map(([e,v])=>`- ${finEnt(e).n}: ${finFmt(v)}`),
  ...(finMems().length?['','## حسب الأفراد',...finMems().map(m=>[m,M.filter(x=>x.kind==='out'&&x.meta&&x.meta.mem===m.id).reduce((a,x)=>a+x.amount,0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([m,v])=>`- ${m.n} (${finRel(m)[0]}، ${finEntS(finEnt(m.ent))}): ${finFmt(v)}`)]:[]),
  ...(paid.length?['','## الالتزامات المدفوعة',...paid.map(x=>`- ${x.note}: ${finFmt(x.amount)}`)]:[])].join('\n')}
function finMonthly(){const F=finSet(),pk=finMoShift(finMoKey(Date.now()),-1);if(F.moArc===pk)return;if(!FIN.tx.some(x=>finMoKey(x.ts)===pk)){F.moArc=pk;prefsSave();return}
 const md=finMonthText(pk),t='الملخص المالي · '+finMoName(pk);const R=finReps();if(!R.some(r=>r.ref==='mo:'+pk)){R.unshift({id:finUid(),ts:Date.now(),t,md,ref:'mo:'+pk});R.splice(12)}
 finArchive(t,md,'mo:'+pk,'تلخيص');F.moArc=pk;prefsSave()}
/* الأفراد */
const FIN_REL={wife:['زوجة','👩'],mom:['والدة','👵'],son:['ابن','👦'],dau:['ابنة','👧'],maid:['عاملة','🧹'],drv:['سائق','🚘'],oth:['آخر','👤']};
const finAge=m=>m.by?Math.max(0,new Date().getFullYear()-(+m.by)):null;
const finMemSub=m=>[finRel(m)[0],m.by?'مواليد '+m.by+' ('+finAge(m)+(finAge(m)>10||finAge(m)<3?' سنة':' سنوات')+')':'',m.pay===false?'لست مسؤولاً عنه مادياً':''].filter(Boolean).join(' · ');
const finMems=()=>{const F=finSet();F.mem=F.mem||[];return F.mem};
const finMem=id=>finMems().find(m=>m.id===id);
const finRel=m=>FIN_REL[m.r]||FIN_REL.oth;
const finMemChips=(ent,sel,act)=>{const L=finMems().filter(m=>m.ent===ent);return L.length?`<button type="button" class="chip ${!sel?'on':''}" data-act="${act}" data-m="">🏠 البيت كله</button>${L.map(m=>`<button type="button" class="chip ${sel===m.id?'on':''}" data-act="${act}" data-m="${m.id}">${finRel(m)[1]} ${esc(m.n)}</button>`).join('')}`:''};
function sheetFinMem(e){const F=finSet();e=e||FIN.memE||FIN.ent||'h1';if(!F.ents.some(x=>x.id===e))e=F.ents[0].id;FIN.memE=e;const RO=Object.keys(FIN_REL),L=finMems().filter(m=>m.ent===e).sort((a,b)=>(RO.indexOf(a.r)-RO.indexOf(b.r))||((+a.by||0)-(+b.by||0))),yr=new Date().getFullYear(),mo=finMoKey(Date.now());
 openSheet(`<div class="hd"><h2>👨‍👩‍👧 الأفراد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="chips">${F.ents.map(x=>`<button type="button" class="chip ${x.id===e?'on':''}" data-act="mm_e" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 ${L.length?`<div class="card fnob" style="margin-top:10px">${L.map(m=>{const T=FIN.tx.filter(x=>x.kind==='out'&&x.meta&&x.meta.mem===m.id);const tm=T.filter(x=>finMoKey(x.ts)===mo).reduce((a,x)=>a+x.amount,0),ty=T.filter(x=>new Date(x.ts).getFullYear()===yr).reduce((a,x)=>a+x.amount,0);
  const wk=(m.r==='maid'||m.r==='drv')&&m.pay!==false;const months=wk?Array.from({length:new Date().getMonth()+1},(_,i)=>{const k=yr+'-'+String(i+1).padStart(2,'0');return [k,T.some(x=>finMoKey(x.ts)===k&&x.cat==='عمالة منزلية')]}):[];
  return `<div class="fo"><span class="foi">${finRel(m)[1]}</span><span class="fot" data-act="mm_ed" data-id="${m.id}"><b>${esc(m.n)}</b><small>${esc(finMemSub(m))}</small>${m.pay===false?'':`<small>هذا الشهر ${finFmt(tm)} · منذ بداية السنة ${finFmt(ty)}</small>`}${wk?`<span class="fmon">${months.map(([k,ok])=>`<i class="${ok?'ok':''}" title="${finMoName(k)}">${+k.slice(5)}</i>`).join('')}</span>`:''}</span><span class="foa">${wk&&m.sal?`<b>${finFmt(m.sal)}</b><small class="muted">الراتب</small>`:''}</span></div>`}).join('')}</div>`:`<div class="spnote" style="margin:10px 0">لا أفراد مسجّلين لهذه الجهة بعد.</div>`}
 <div class="card" id="mm_f"><b>＋ فرد جديد في ${esc(finEntS(finEnt(e)))}</b><input id="mm_n" class="f" style="margin-top:8px" placeholder="الاسم">
 <div class="chips" style="margin-top:8px">${Object.entries(FIN_REL).map(([k,[n,em]])=>`<button type="button" class="chip ${k==='son'?'on':''}" data-act="mm_r" data-r="${k}">${em} ${n}</button>`).join('')}</div><input type="hidden" id="mm_r" value="son"><input id="mm_by" class="f" style="margin-top:8px" inputmode="numeric" placeholder="سنة الميلاد (اختياري)">
 <div id="mm_w" hidden><div class="two"><div><label class="l">الراتب الشهري</label><input id="mm_s" class="f" inputmode="decimal" placeholder="اختياري"></div><div><label class="l">يوم الدفع من الشهر</label><input id="mm_d" class="f" inputmode="numeric" placeholder="مثل 1"></div></div><small class="muted">إن كتبت الراتب أضفته التزاماً شهرياً باسمه، فيذكّرك بموعده ويسجّل الأشهر المدفوعة.</small></div>
 <button class="btn w" style="margin-top:10px" data-act="mm_add">أضف</button></div>
 <p class="spnote">يحفظ التطبيق الاسم والصفة وسنة الميلاد فقط، ليكون سجلاً مرجعياً لكل بيت. اختيار الفرد عند التسجيل اختياري، وما لا يُحدَّد له فرد يُحسب على البيت كله.</p>`)}
function sheetFinMemEd(id){const m=finMem(id);if(!m)return;const F=finSet();
 openSheet(`<div class="hd"><h2>${finRel(m)[1]} ${esc(m.n)}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <label class="l">الاسم</label><input id="me_n" class="f" value="${esc(m.n)}">
 <div class="sec"><span>الصفة</span></div><div class="chips">${Object.entries(FIN_REL).map(([k,[n,em]])=>`<button type="button" class="chip ${m.r===k?'on':''}" data-act="chs" data-t="me_r" data-v="${k}">${em} ${n}</button>`).join('')}</div><input type="hidden" id="me_r" value="${m.r}">
 <div class="two"><div><label class="l">سنة الميلاد</label><input id="me_by" class="f" inputmode="numeric" value="${esc(m.by||'')}" placeholder="اختياري"></div><div><label class="l">المسؤولية المالية</label><label class="pchk" style="margin-top:10px"><input type="checkbox" id="me_pay" ${m.pay===false?'':'checked'}> أنا مسؤول عنه</label></div></div>
 <div class="sec"><span>البيت</span></div><div class="chips">${F.ents.map(x=>`<button type="button" class="chip ${m.ent===x.id?'on':''}" data-act="chs" data-t="me_e" data-v="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div><input type="hidden" id="me_e" value="${m.ent}">
 <div class="row" style="gap:8px;margin-top:14px"><button class="btn" style="flex:2" data-act="me_save" data-id="${id}">✓ احفظ</button><button class="btn g" style="flex:1;color:#e5484d" data-act="me_del" data-id="${id}">🗑 حذف</button></div></div>`)}
/* قائمة الرغبات (v2.11): مصفوفة الأهمية والاستعجال، وفحص التوقيت والعروض */
const WQ={iu:['هام ومستعجل','🔴',7],in:['هام غير مستعجل','🟢',30],nu:['غير هام مستعجل','🟡',30],nn:['غير هام وغير مستعجل','⚪',30]};
const WV={now:['✅','مناسب الآن'],wait:['⏳','انتظر'],no:['✋','غير مناسب الآن']};
const WISH_Q=[{q:'هل يحلّ محل شيء تعطّل أو لم يعد يؤدي الغرض؟',o:[{t:'نعم',i:2,u:1},{t:'جزئياً',i:1,u:0},{t:'لا',i:-1,u:-1}]},{q:'كم مرة ستستعمله؟',o:[{t:'يومياً',i:2,u:0},{t:'أسبوعياً',i:1,u:0},{t:'نادراً',i:-2,u:0}]},{q:'لو انتظرت 30 يوماً؟',o:[{t:'يضرّني التأخير',i:0,u:2},{t:'لا فرق',i:0,u:-1},{t:'قد أستغني عنه',i:-2,u:-2}]}];
function finWishes(){const F=finSet();if(!Array.isArray(F.wish))F.wish=[];return F.wish}
function wishOpen(){return finWishes().filter(w=>w.st==='open')}
function wishQuad(i,u){return (i>=2?'i':'n')+(u>=2?'u':'n')}
function wishDue(w){return !w.ck||Date.now()-(w.ck.at||0)>WQ[w.q][2]*864e5}
function wishGood(w){return w.st==='open'&&w.ck&&w.ck.verdict==='now'&&w.ck.offer}
function wishPrice(raw){const m=String(raw).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/,/g,'').match(/(\d+(?:\.\d+)?)\s*(ألف|الف|k)?/i);return m?Math.round(+m[1]*(m[2]?1000:1)):0}
function wishV(w){if(!w.ck)return `<span class="wv">لم يُفحص</span>`;const v=WV[w.ck.verdict]||WV.wait;return `<span class="wv ${w.ck.verdict}">${v[0]} ${v[1]}</span>`}
function wishRow(w){const q=WQ[w.q];return `<button type="button" class="wi" data-act="wish_ed" data-id="${w.id}"><span class="wiq">${q[1]}</span><span class="wit"><b>${esc(w.t)}${wishGood(w)?' <i class="wof">🎯 عرض</i>':''}</b><small>${w.p?'نحو '+finFmt(w.p):'بلا سعر'}${w.ck?' · فُحص '+finDay(w.ck.at):''}${w.ck&&w.ck.price?' · الآن '+finFmt(w.ck.price):''}</small></span>${wishV(w)}</button>`}
function sheetFinWish(){const L=finWishes(),O=L.filter(w=>w.st==='open'),D=L.filter(w=>w.st!=='open');
 openSheet(`<div class="hd"><h2>🛍 قائمة الرغبات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote">اكتب ما تنوي شراءه، فأسألك عن أهميته، وأحكم على توقيته من وضعك المالي، وأبحث عن العروض الحقيقية. الهام والمستعجل أراجعه أسبوعياً، وغيره شهرياً.</div>
 <div class="fnask"><div class="searchbar"><span style="font-size:18px">🛍</span><input id="wi_t" placeholder="مثال: آيفون جديد نحو 4500" autocomplete="off" enterkeyhint="done"></div><button class="tb ask" data-act="wish_add" aria-label="أضف"><span>＋</span><small>أضف</small></button></div>
 <div class="wmx">${Object.entries(WQ).map(([k,q])=>{const n=O.filter(w=>w.q===k).length;return `<div class="wq ${k}"><b>${q[1]} ${q[0]}</b><small>${n?n+' رغبة':'لا شيء'} · مراجعة ${q[2]===7?'أسبوعية':'شهرية'}</small></div>`}).join('')}</div>
 ${O.length?Object.keys(WQ).filter(k=>O.some(w=>w.q===k)).map(k=>`<div class="sec"><span>${WQ[k][1]} ${WQ[k][0]}</span></div><div class="wl">${O.filter(w=>w.q===k).map(wishRow).join('')}</div>`).join(''):`<div class="emp"><div class="emi">🛍</div><b>القائمة فارغة</b><p>أضف أول رغبة، ويمكنك أيضاً أن تكتب في صندوق السؤال بالرئيسية: «أريد شراء…».</p></div>`}
 ${S.aiOn&&O.length?`<button class="btn g w" style="margin-top:12px" data-act="wish_all">🔄 افحص المستحق الآن</button>`:''}
 ${D.length?`<details class="srcd" style="margin-top:12px"><summary>المشتراة والملغاة (${D.length})</summary><div class="wl">${D.map(w=>`<button type="button" class="wi off" data-act="wish_ed" data-id="${w.id}"><span class="wiq">${w.st==='bought'?'✓':'✕'}</span><span class="wit"><b>${esc(w.t)}</b><small>${w.st==='bought'?'اشتُريت':'أُلغيت'} ${w.done?finDay(w.done):''}</small></span></button>`).join('')}</div></details>`:''}`)}
async function wishAdd(raw){raw=String(raw||'').trim().replace(/^(أريد|اريد|أبغى|ابغى|أبي|ابي|ودّي|ودي|نفسي|بشتري|سأشتري)\s+(شراء|أشتري|اشتري|اشتري)?\s*/,'');if(raw.length<2){toast('اكتب الرغبة');return}
 const w={t:raw.replace(/\s*(بـ?|نحو|حوالي|تقريباً|تقريبا)?\s*[\d٠-٩][\d٠-٩,.]*\s*(ألف|الف|k|درهم|د\.إ)?\s*$/i,'').trim()||raw,p:wishPrice(raw),note:raw,qs:WISH_Q};FIN.wd=w;
 if(S.aiOn){openSheet(`<div class="hd"><h2>🛍 رغبة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote">⏳ أجهّز أسئلة قصيرة عن «${esc(w.t)}»…</div>`);
  try{const r=await aiJ('wishq',{text:raw});if(FIN.wd!==w)return;w.t=r.name||w.t;w.p=w.p||r.price||0;w.qs=r.q}catch(e){}}
 if(FIN.wd===w)sheetWishQs()}
function sheetWishQs(){const w=FIN.wd;if(!w)return;
 openSheet(`<div class="hd"><h2>🛍 رغبة جديدة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">الرغبة</label><input id="wd_t" class="f" value="${esc(w.t)}">
 <label class="l">السعر التقريبي</label><div class="fnamt sm"><input id="wd_p" inputmode="decimal" value="${w.p||''}" placeholder="0"><span>د.إ</span></div>
 ${w.qs.map((x,n)=>`<label class="l">${n+1}. ${esc(x.q)}</label><div class="chips">${x.o.map((o,m)=>`<button type="button" class="chip" data-act="chs" data-t="wd_q${n}" data-v="${m}">${esc(o.t)}</button>`).join('')}</div><input type="hidden" id="wd_q${n}" value="">`).join('')}
 <details class="srcd"><summary>أو اختر التصنيف بنفسك</summary><div class="chips">${Object.entries(WQ).map(([k,q])=>`<button type="button" class="chip" data-act="chs" data-t="wd_o" data-v="${k}">${q[1]} ${q[0]}</button>`).join('')}</div><input type="hidden" id="wd_o" value=""></details>
 <label class="l">ملاحظة (اختياري)</label><input id="wd_n" class="f" placeholder="رابط المنتج، أو اللون، أو المواصفات" value="">
 <button class="btn w" style="margin-top:14px" data-act="wish_save">✓ احفظ${S.aiOn?' وافحص التوقيت':''}</button>`)}
function sheetWishEd(id){const w=finWishes().find(x=>x.id===id);if(!w)return;const c=w.ck,q=WQ[w.q];
 openSheet(`<div class="hd"><h2>${q[1]} ${esc(w.t)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${c?`<div class="card wck ${c.verdict}"><div class="wckh">${wishV(w)}${c.offer?'<span class="wv now">🎯 عرض حقيقي</span>':c.real===false&&c.price?'':''}<small>${finDay(c.at)}${c.loc?' · حساب محلي':''}</small></div><p>${esc(c.why)}</p>${c.until?`<p><b>متى:</b> ${esc(c.until)}</p>`:''}${c.save_m?`<p><b>ادّخر لها:</b> ${finFmt(c.save_m)} شهرياً</p>`:''}${c.price?`<p><b>السعر الآن:</b> ${finFmt(c.price)}${c.usual?` <small class="muted">(المعتاد ${finFmt(c.usual)})</small>`:''}${c.store?' · '+esc(c.store):''}</p>`:''}${c.note?`<p class="muted">${esc(c.note)}</p>`:''}${c.url?`<a class="lnk" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">↗ صفحة العرض</a>`:''}</div>`:`<div class="spnote">لم تُفحص بعد.</div>`}
 <label class="l">التصنيف</label><div class="chips">${Object.entries(WQ).map(([k,x])=>`<button type="button" class="chip ${w.q===k?'on':''}" data-act="wish_q" data-id="${w.id}" data-q="${k}">${x[1]} ${x[0]}</button>`).join('')}</div>
 <div class="spnote">${w.p?'السعر الذي ذكرته: '+finFmt(w.p)+' · ':''}المراجعة ${q[2]===7?'أسبوعية':'شهرية'}${w.note&&w.note!==w.t?' · '+esc(w.note):''}</div>
 ${w.st==='open'?`<div class="row" style="gap:8px;margin-top:12px">${S.aiOn?`<button class="btn" style="flex:2" data-act="wish_chk" data-id="${w.id}">🔄 افحص الآن</button>`:''}<button class="btn g" style="flex:1" data-act="wish_st" data-id="${w.id}" data-s="bought">✓ اشتريتها</button><button class="btn g" style="flex:1" data-act="wish_st" data-id="${w.id}" data-s="drop">✕ ألغِها</button></div>`:`<button class="btn g w" style="margin-top:12px" data-act="wish_st" data-id="${w.id}" data-s="open">↩ أعدها إلى القائمة</button>`}`)}
function wishLocal(w){const S0=finSafeV(),p=+w.p||0,imp=w.q[0]==='i';const v=!p?'wait':S0.v-p>=0&&(imp||S0.v-p>=p)?'now':imp?'wait':'no';
 return {verdict:v,why:p?`المتاح حتى آخر الشهر ${finFmt(S0.v)} والسعر نحو ${finFmt(p)}.`:'أضف سعراً تقريبياً ليتضح الحكم.',until:v==='now'?'':'بعد نزول الراتب القادم',save_m:v==='now'?0:Math.ceil(p/3),at:Date.now(),loc:1}}
async function wishCheck(w,quiet){if(!S.aiOn){w.ck=wishLocal(w);prefsSave();return}
 try{const r=await aiJ('wishchk',{w:{t:w.t,p:w.p,q:WQ[w.q][0],note:w.note},ctx:finCtx(),safe:finSafeV(),debt:finDebtTot(),today:finToday()});const was=wishGood(w);w.ck={...r,at:Date.now()};prefsSave();if(!was&&wishGood(w))wishNotify(w)}catch(e){if(!quiet)toast(e.message||'تعذّر الفحص الآن');if(!w.ck){w.ck=wishLocal(w);prefsSave()}}}
function wishNotify(w){try{if(!window.Notification||Notification.permission!=='granted'||!navigator.serviceWorker)return;navigator.serviceWorker.ready.then(r=>r.showNotification('🎯 فرصة شراء',{body:`${w.t}: ${w.ck.store||'عرض'} ${w.ck.price?finFmt(w.ck.price):''}، وميزانيتك تسمح`,icon:'icon-192.png',tag:'wish-'+w.id}))}catch(e){}}
async function wishAuto(){if(!S.aiOn||FIN.wishBusy)return;const k=finToday();try{if(localStorage.getItem('wishAt')===k)return}catch(e){}
 const L=wishOpen().filter(wishDue).sort((a,b)=>(a.q==='iu'?0:1)-(b.q==='iu'?0:1)).slice(0,2);if(!L.length)return;try{localStorage.setItem('wishAt',k)}catch(e){}
 FIN.wishBusy=1;for(const w of L)await wishCheck(w,true);FIN.wishBusy=0;if(S.tab==='fin')render()}
function finActs8(){Object.assign(A,{
 fn_wish:()=>sheetFinWish(),
 wish_add:()=>{const i=$('#wi_t');wishAdd(i?i.value:'')},
 wish_save:async()=>{const w=FIN.wd;if(!w)return;let i=0,u=0;w.qs.forEach((x,n)=>{const v=$('#wd_q'+n).value;if(v!==''){const o=x.o[+v];i+=o.i;u+=o.u}});
  const ov=$('#wd_o').value,t=$('#wd_t').value.trim();if(!t){toast('اكتب الرغبة');return}
  const W={id:finUid(),t,p:+String($('#wd_p').value).replace(/,/g,'')||0,note:$('#wd_n').value.trim()||w.note,q:ov||wishQuad(i,u),st:'open',created:Date.now()};
  finWishes().unshift(W);FIN.wd=null;prefsSave();toast(WQ[W.q][1]+' صُنّفت: '+WQ[W.q][0]);sheetWishEd(W.id);
  if(S.aiOn){const b=$('[data-act=wish_chk]');if(b){b.disabled=true;b.textContent='⏳ أبحث وأحسب…'}}await wishCheck(W);sheetWishEd(W.id)},
 wish_ed:d=>sheetWishEd(d.id),
 wish_q:d=>{const w=finWishes().find(x=>x.id===d.id);if(!w)return;w.q=d.q;prefsSave();sheetWishEd(w.id)},
 wish_chk:async(d,el)=>{const w=finWishes().find(x=>x.id===d.id);if(!w)return;if(el){el.disabled=true;el.textContent='⏳ أبحث وأحسب…'}await wishCheck(w);sheetWishEd(w.id)},
 wish_st:d=>{const w=finWishes().find(x=>x.id===d.id);if(!w)return;w.st=d.s;w.done=d.s==='open'?0:Date.now();prefsSave();toast(d.s==='bought'?'✓ مبارك. سجّل المبلغ من الرئيسية':d.s==='drop'?'أُلغيت، وتبقى في «المشتراة والملغاة»':'أُعيدت إلى القائمة');sheetFinWish();if(S.tab==='fin')render()},
 wish_all:async(d,el)=>{const L=wishOpen().filter(wishDue);if(!L.length){toast('كل الرغبات فُحصت في موعدها');return}if(el){el.disabled=true;el.textContent='⏳ أفحص '+L.length+'…'}for(const w of L.slice(0,5))await wishCheck(w,true);sheetFinWish()}
})}
function finActs7(){Object.assign(A,{
 fn_mem:()=>{closeSheet();sheetFinMem()},mm_e:d=>sheetFinMem(d.e),mm_ed:d=>sheetFinMemEd(d.id),
 mm_r:(d,el)=>{$('#mm_r').value=d.r;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));$('#mm_w').hidden=!(d.r==='maid'||d.r==='drv')},
 mm_add:async()=>{const n=$('#mm_n').value.trim();if(!n){toast('اكتب الاسم');$('#mm_n').focus();return}const r=$('#mm_r').value,e=FIN.memE;const sal=parseFloat(finDigits(($('#mm_s')||{}).value||'').replace(/,/g,''))||0;
  const m={id:finUid(),n,r,ent:e};if(sal)m.sal=sal;{const by=parseInt(finDigits(($('#mm_by')||{}).value||''));if(by>1900&&by<=new Date().getFullYear())m.by=by}finMems().push(m);prefsSave();
  if(sal&&(r==='maid'||r==='drv')){const day=Math.min(28,Math.max(1,parseInt(finDigits(($('#mm_d')||{}).value||'1'))||1));const d=new Date();d.setDate(day);d.setHours(9,0,0,0);if(d.getTime()<Date.now())d.setMonth(d.getMonth()+1);
   const ob={id:finUid(),title:'راتب '+n,amount:sal,cur:finSet().cur,kind:'ess',freq:'monthly',due:d.getTime(),remind:1,ent:e,cat:'عمالة منزلية',active:true,meta:{mem:m.id},created:Date.now()};if(await finPut('fin_ob',ob))FIN.ob.push(ob)}
  sheetFinMem(e);render();toast('أُضيف '+n+' ✓')},
 me_save:d=>{const m=finMem(d.id);if(!m)return;m.n=$('#me_n').value.trim()||m.n;m.r=$('#me_r').value;m.ent=$('#me_e').value;{const by=parseInt(finDigits(($('#me_by')||{}).value||''));if(by>1900&&by<=new Date().getFullYear())m.by=by;else delete m.by}if($('#me_pay'))m.pay=$('#me_pay').checked?undefined:false;if(m.pay===undefined)delete m.pay;prefsSave();sheetFinMem(m.ent);render()},
 me_del:d=>{if(!confirm('حذف هذا الفرد من القائمة؟ الحركات المسجّلة تبقى.'))return;const F=finSet();F.mem=finMems().filter(m=>m.id!==d.id);prefsSave();sheetFinMem(FIN.memE);render()},
 fa_mem:(d,el)=>{if(!FIN.add)return;FIN.add.mem=d.m;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));const m=finMem(d.m);if(m&&m.r==='maid'||m&&m.r==='drv'){if(FIN.add.kind==='out'&&FIN.add.cat!=='عمالة منزلية'&&confirm('هل هو راتب أو مصروف للعاملة؟ اختر «موافق» ليُسجَّل في بند «عمالة منزلية»')){FIN.add.cat='عمالة منزلية';const h=$('#sheet .hd h2');if(h)h.textContent=finCatE('عمالة منزلية')+' عمالة منزلية'}}},
 ak_mem:(d,el)=>{if(!FIN.ask)return;FIN.ask.mem=d.m;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el))}})}

subjActs();vmActs();shActs();finActs();finActs2();finActs3();finActs4();finActs5();finActs6();finActs7();finActs8();

/* هل سدّدت؟ — سؤال يوم الاستحقاق (v2.13) */
function finSnz(){try{return JSON.parse(localStorage.getItem('finSnz')||'{}')}catch(e){return {}}}
function finDueNow(){const end=new Date();end.setHours(23,59,59,999);const z=finSnz(),td=new Date().toDateString();return finScope(FIN.ob).filter(o=>finDated(o)&&o.due<=end.getTime()&&z[o.id]!==td).sort((a,b)=>a.due-b.due)}
/* «هل استلمت الراتب؟» صباح يوم الراتب، ويتكرر يومياً حتى يُؤكَّد */
function finSalAsk(){const F=finSet(),sl=F.sal;if(!sl||!(sl.net>0))return null;const n=new Date(),last=new Date(n.getFullYear(),n.getMonth()+1,0).getDate(),day=Math.min(sl.day||28,last);
 if(n.getDate()<day||n.getHours()<6)return null;const mk=finCalKey(Date.now());if(sl.ok===mk)return null;let z='';try{z=localStorage.getItem('finSalSnz')||''}catch(e){}if(z===n.toDateString()||(+z&&+z>Date.now()))return null;
 const st=new Date(n.getFullYear(),n.getMonth(),Math.max(1,day-5)).getTime();if(FIN.tx.some(x=>x.kind==='in'&&x.ts>=st&&(x.src==='sal'||/راتب/.test(x.cat||''))&&(x.ent||'me')==='me'))return null;
 return {net:sl.net,acc:sl.acc,mk,mo:finMoName(mk).split(' ')[0]}}
function sheetFinSal(){const q=finSalAsk();if(!q){toast('لا سؤال عن الراتب الآن');return}const a=q.acc&&finAcc(q.acc);
 openSheet(`<div class="hd"><h2>💼 هل استلمت الراتب؟</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><div class="spnote" style="margin-bottom:10px">راتب ${esc(q.mo)}${a?' في '+finAccShort(a):''}. عدّل المبلغ إن اختلف هذا الشهر.</div>
 ${(()=>{const nx=finSalDate(1).getTime(),L=finScope(FIN.ob).filter(o=>finDated(o)&&(o.ent||'me')==='me'&&o.due<nx),sp=L.filter(o=>o.meta&&o.meta.spec),t=L.reduce((a,o)=>a+obAed(o),0),ts=sp.reduce((a,o)=>a+obAed(o),0);return t?`<div class="fspt" style="margin:0 0 10px"><span>يُستقطع حتى الراتب القادم: ${L.length} التزاماً${sp.length?' (منها '+sp.length+' خاصة بـ '+finFmt(ts)+')':''}</span><b>${finFmt(t)}</b></div><div class="spnote" style="margin:-4px 0 10px">يبقى لك بعد الاستقطاع ≈ <b>${finFmt(q.net-t)}</b></div>`:''})()}
 <input id="sal_v" class="f" inputmode="decimal" dir="ltr" value="${q.net}" style="text-align:center;font-size:24px;font-weight:700">
 <button class="btn s w" style="width:100%;margin-top:12px" data-act="fn_sal_yes">✓ نعم، استلمته</button><div class="fsno"><small>لم يصل بعد؟ اسألني:</small><div>${[['2h','بعد ساعتين'],...(new Date().getHours()<19?[['eve','مساءً']]:[]),['tmr','غداً صباحاً']].map(([k,l])=>`<button class="chip" data-act="fn_sal_no" data-w="${k}">${l}</button>`).join('')}</div></div></div>`)}
/* «هل توجد التزامات خاصة بهذا الشهر؟» قبل نزول الراتب بيومين، لتُستقطع عند نزوله */
function finSalDate(off){const F=finSet(),sl=F.sal;if(!sl)return null;const n=new Date();const d=new Date(n.getFullYear(),n.getMonth()+(off||0),1,9,0,0,0);d.setDate(Math.min(sl.day||28,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d}
function finSpecAsk(){const F=finSet(),sl=F.sal;if(!sl||!(sl.net>0))return null;const n=new Date(),sd=finSalDate(0),mk=finCalKey(Date.now());if(sl.ok===mk||(F.spec&&F.spec.mk===mk))return null;
 const td=new Date(n);td.setHours(0,0,0,0);const dd=Math.round((new Date(sd).setHours(0,0,0,0)-td)/864e5);if(dd>2||dd<0||n.getHours()<6)return null;let z='';try{z=localStorage.getItem('finSpecSnz')||''}catch(e){}if(z===n.toDateString())return null;
 return {mk,mo:finMoName(mk).split(' ')[0],sd,dd}}
function finSpecParse(t){const L=String(t||'').split(/\n|،|;|؛/).map(x=>x.trim()).filter(Boolean),C=finOutFor('me').map(x=>x[0]);
 return L.map(l=>{const d=finDigits(l).replace(/(\d),(\d{3})/g,'$1$2');const m=d.match(/(\d+(?:\.\d+)?)\s*(ألف|الف|k)?/i);if(!m)return null;const v=parseFloat(m[1])*(m[2]?1000:1);
  const ti=d.replace(m[0],'').replace(/(دراهم|درهم|AED|د\.إ)/gi,'').replace(/\s+/g,' ').replace(/^[\s\-–:•]+|[\s\-–:•]+$/g,'')||'التزام خاص';
  const w=ti.split(' ').filter(x=>x.length>2),cat=C.find(c=>w.some(x=>c.includes(x)))||'أخرى';return v>0?{t:ti,v,cat}:null}).filter(Boolean)}
function sheetFinSpec(st){const q=finSpecAsk();if(!q){toast('لا سؤال الآن');return}const day=nf({day:'numeric',month:'long'}).format(q.sd),P=FIN.spec||[];
 openSheet(`<div class="hd"><h2>🗓️ التزامات خاصة هذا الشهر؟</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <div class="spnote" style="margin-bottom:10px">راتبك ينزل ${q.dd===0?'اليوم':q.dd===1?'غداً':'بعد يومين'} (${day}). هل عليك التزامات خاصة بهذا الشهر غير المعتادة، كرسوم أو مناسبة أو صيانة أو سداد لأحد؟ سأرتّبها لتُستقطع من الراتب عند نزوله.</div>
 ${st!=='w'?`<button class="btn s w" style="width:100%" data-act="fn_spec_yes">نعم، سأذكرها</button><button class="btn g w" style="width:100%;margin-top:8px" data-act="fn_spec_none">لا شيء خاص هذا الشهر</button><button class="lnk" style="display:block;margin:10px auto 0;font-size:13px" data-act="fn_spec_later">ذكّرني غداً</button>`:
 `<textarea id="sp_t" class="f" rows="5" placeholder="اكتب كل التزام في سطر، مثلاً:\nهدية زواج ابن خالي 1000\nصيانة السيارة 850\nرسوم نادي البنات 600">${esc(FIN.specRaw||'')}</textarea>
 <button class="btn w" style="width:100%;margin-top:8px" data-act="fn_spec_parse">رتّبها</button>
 ${P.length?`<div class="fsp">${P.map((x,i)=>`<div class="fspr"><span>${finCatE(x.cat)}</span><b>${esc(x.t)}</b><bdi dir="ltr">${finFmt(x.v)}</bdi><button class="ib" data-act="fn_spec_rm" data-i="${i}">${ic('x')}</button></div>`).join('')}<div class="fspt"><span>المجموع يُستقطع من الراتب</span><b>${finFmt(P.reduce((a,x)=>a+x.v,0))}</b></div></div>
 <button class="btn s w" style="width:100%;margin-top:10px" data-act="fn_spec_save">احفظها التزامات ليوم الراتب</button>`:''}`}</div>`);if(st==='w')setTimeout(()=>{const x=$('#sp_t');if(x&&!P.length)x.focus()},250)}
function finSpecRow(){const q=finSpecAsk();if(!q)return '';return `<div class="fhr"><span>🗓️</span><span data-act="fn_spec"><b>هل توجد التزامات خاصة بهذا الشهر؟</b><small><em class="fhg">قبل الراتب</em> تُستقطع عند نزوله ${q.dd===0?'اليوم':q.dd===1?'غداً':'بعد يومين'}</small></span><button data-act="fn_spec">أجب</button></div>`}
function finSalRow(){const q=finSalAsk();if(!q)return '';return `<div class="fhr"><span>💼</span><span data-act="fn_sal"><b>هل استلمت راتب ${esc(q.mo)}؟</b><small><em class="fhg">الراتب</em> ${finFmt(q.net)}</small></span><button data-act="fn_sal_yes" data-q="1">✓ نعم</button></div>`}
function finDueRow(o){const d=Math.floor((new Date().setHours(0,0,0,0)-new Date(o.due).setHours(0,0,0,0))/864e5);const a=o.meta&&o.meta.acc&&finAcc(o.meta.acc);
 return `<div class="fdq" id="fdq_${o.id}"><span class="fdqi">${(FIN_OBK[o.kind]||FIN_OBK.other)[1]}</span><span class="fdqt"><b>${esc(obAsk(o))}</b><small>${o.kind==='xfer'&&obCovers(o).length?'يغطي: '+obCovers(o).map(c=>esc(c.title.replace(/\s*\([^)]*\)\s*$/,''))).join('، '):d<0?'موعده '+esc(finDay(o.due)):d>0?'مستحق منذ '+(d===1?'أمس':d===2?'يومين':d<=10?d+' أيام':d+' يوماً'):'مستحق اليوم'}${o.grp?' · '+finNDf(o.L.length)+' في هذه الدورة':''}${a?' · من '+esc(finAccName(a).replace(/\s*\([^)]*\)\s*$/,''))+(a.l4?' •'+esc(a.l4):''):''}</small></span>${o.kind==='xfer'||!(+o.amount>0)?'':`<b class="fdqa">${finFmt(o.amount,o.cur)}</b>`}<span class="fdqb"><button class="fdy" data-act="fn_due_yes" data-id="${o.id}">✓ نعم</button><button class="fdn" data-act="fn_due_no" data-id="${o.id}">⏰ ذكّرني غداً</button></span>${o.grp?`<button type="button" class="lnk fdpk" data-act="fn_due_pick" data-k="${esc(o.grp)}">دفعت بعضها؟ اختر</button>`:''}</div>`}
function finDueCard(){const L=finDueNow();if(!L.length)return '';const k=new Date().toDateString();if(localStorage.getItem('finDueAsk')!==k&&!document.documentElement.classList.contains('shon')){localStorage.setItem('finDueAsk',k);setTimeout(()=>{if(S.tab==='fin'&&finDueNow().length)sheetFinDue()},450)}
 const tot=L.reduce((a,o)=>a+obAed(o),0);
 return `<button class="card fdqc" data-act="fn_due"><span class="fdqci">💳</span><span><b>${L.length===1?esc(obAsk(L[0])):'هل سدّدت '+L.length+' دفعات مستحقة؟'}</b><small>${finFmt(tot)} · اضغط لتأكيدها بنقرة</small></span><span class="fqc">‹</span></button>`}
function sheetFinDue(){const L=finDueNow();if(!L.length){const nx=finScope(FIN.ob).filter(finDated).sort((a,b)=>a.due-b.due)[0];openSheet(`<div class="hd"><h2>💳 هل سدّدت؟</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="emp"><div class="emi">✅</div><b>لا دفعات مستحقة اليوم</b><p>${nx?'أقرب دفعة: «'+esc(nx.title)+'» '+finDay(nx.due)+' بمبلغ '+finFmt(nx.amount,nx.cur):'سجّل التزاماتك ليسألك التطبيق عنها في مواعيدها.'}</p></div>`);return}
 openSheet(`<div class="hd"><h2>💳 التزامات تنتظر جوابك</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote" style="margin-bottom:10px">«نعم» يسجّلها مصروفاً وينقل موعدها إلى الدورة القادمة. «ذكّرني غداً» يعيد السؤال غداً.</div>
 <div class="fdql">${L.map(finDueRow).join('')}</div>${L.length>1?`<button class="btn w" style="margin-top:12px" data-act="fn_due_all">✓ كلها سُدّدت (${L.length})</button>`:''}`)}
function finDueOut(id){const r=$('#fdq_'+id);if(r){r.classList.add('done');setTimeout(()=>{r.remove();if(!document.querySelector('.fdq'))closeSheet()},260)}}
function finActs13(){Object.assign(A,{
 fn_due:()=>sheetFinDue(),
 fn_due_yes:async d=>{const b=document.querySelector(`#fdq_${d.id} .fdy`);if(b){b.disabled=true;b.textContent='…'}const r=await A.fn_ob_paid({id:d.id,q:1});if(r){finDueOut(d.id);toast('✓ سُجّل السداد')}else if(b){b.disabled=false;b.textContent='✓ نعم'}},
 fn_due_no:d=>{const z=finSnz();z[d.id]=new Date().toDateString();localStorage.setItem('finSnz',JSON.stringify(z));finDueOut(d.id);render();toast('⏰ سأسألك عنه غداً')},
 fn_due_all:async()=>{const L=finDueNow();let n=0;for(const o of L){if(await A.fn_ob_paid({id:o.id,q:1})){n++;finDueOut(o.id)}}toast('✓ سُجّل سداد '+n+' دفعة');closeSheet()}})}
finActs13();

/* خريطة الإدارة المالية: صفحاتها الفرعية من القائمة الرئيسية ومن داخل الشاشة (v2.13) */
function finGo(v){if(!v)return;S.favV=false;if(v[0]==='!'){FIN.sec='dash';A.tab({t:'fin'});const f=v.slice(1);if(VAULT.open&&FIN.loaded&&A[f])setTimeout(()=>A[f]({}),120);else FIN.after=f}else{FIN.sec=v;A.tab({t:'fin'});scrollTo({top:0})}}
function finMapStrip(sec){return `<div class="fnmap">${FIN_MAP.filter(([v])=>v[0]==='!').map(([v,e,n])=>`<button class="fnmi" data-act="fn_go" data-v="${v}"><span>${e}</span>${n}${v==='!fh_ob'&&finDueNow().length?`<i>${finDueNow().length}</i>`:''}</button>`).join('')}</div>`}
function sheetFinSubs(){const L=FIN.ob.filter(o=>o.kind==='sub').sort((a,b)=>(b.active-a.active)||a.due-b.due);const mo=L.filter(o=>o.active).reduce((a,o)=>a+(o.freq==='yearly'?o.amount/12:o.freq==='weekly'?o.amount*52/12:o.amount)*(o.cur&&o.cur!==finSet().cur&&o.cur==='USD'?3.6725:1),0);
 openSheet(`<div class="hd"><h2>🔁 الاشتراكات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${L.length?`<div class="spnote" style="margin-bottom:10px">ما تدفعه للاشتراكات شهرياً تقريباً: <b>${finFmt(mo)}</b>، وفي السنة نحو <b>${finFmt(mo*12)}</b>.</div><div class="swl">${L.map(o=>`<button class="swr" data-act="fn_ob_ed" data-id="${o.id}" style="${o.active?'':'opacity:.5'}"><span class="swi">🔁</span><span class="swn">${esc(o.title)}<br><small>${FIN_FRQ[o.freq]||''} · ${o.active?'يتجدد '+finDay(o.due):'ملغى'}</small></span><small>${finFmt(o.amount,o.cur)}</small></button>`).join('')}</div>`:`<div class="emp"><div class="emi">🔁</div><b>لا اشتراكات مسجلة بعد</b><p>سجّل اشتراكات التطبيقات والخدمات، فيذكّرك التطبيق قبل كل تجديد لتقرر إبقاءه أو إلغاءه.</p></div>`}
 <button class="btn w" style="margin-top:12px" data-act="fn_sub_new">＋ اشتراك</button>`)}
function finActs14(){Object.assign(A,{fn_go:d=>finGo(d.v),fn_subs:()=>sheetFinSubs(),fn_sub_new:()=>sheetFinOb(null,{kind:'sub',cat:'اشتراكات',freq:'monthly',ent:'me',title:''})})}
finActs14();

/* المصروفات العارضة: غير دائمة ولا رسمية (دروس خصوصية، هدايا، مناسبات…) — قائمة جاهزة تسجّل منها بنقرة */
const finOccL=()=>{const F=finSet();if(!Array.isArray(F.occ))F.occ=[];return F.occ};
function finOccRow(){const L=finOccL().filter(o=>!FIN.ent||o.ent===FIN.ent);return `<div class="fnocc"><div class="fnocch"><b>📌 مصروفات عارضة</b><a data-act="fn_occm">${L.length?'إدارة':'أضف'}</a></div>${L.length?`<div class="scroll fnrep">${L.map(o=>`<button type="button" class="chip" data-act="fn_occ" data-id="${o.id}">${finCatE(o.cat)} ${esc(o.t)}${o.amt?` <b><bdi dir="ltr">${o.amt}</bdi></b>`:''}</button>`).join('')}</div>`:''}</div>`}
function sheetFinOcc(){const F=finSet(),L=finOccL(),yr=new Date().getFullYear();const ent=FIN.occE||FIN.ent||'h1';
 openSheet(`<div class="hd"><h2>📌 المصروفات العارضة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote" style="margin:0 0 10px">مصروفات لا تتكرر بانتظام ولا يصدر بها إيصال رسمي، مثل الدروس الخصوصية والهدايا والمناسبات. تظهر أزراراً في «➕ أضف مصروفات» تحت «🔘 أو اختر البند من القائمة»، فتضيفها إلى القائمة بنقرة وتكتب المبلغ.</p>
 ${L.length?`<div class="card fnob">${L.map(o=>{const T=FIN.tx.filter(x=>x.meta&&x.meta.occ===o.id),ty=T.filter(x=>new Date(x.ts).getFullYear()===yr),last=T.sort((a,b)=>b.ts-a.ts)[0];const m=o.mem&&finMem(o.mem);
  return `<div class="fo"><span class="foi">${finCatE(o.cat)}</span><span class="fot" data-act="fn_occ" data-id="${o.id}"><b>${esc(o.t)}</b><small>${esc(finEntS(finEnt(o.ent)))}${m?' · '+esc(m.n):''} · ${esc(o.cat)}</small><small>هذه السنة ${ty.length} مرة · ${finFmt(ty.reduce((a,x)=>a+x.amount,0))}${last?' · آخرها '+finDay(last.ts):''}</small></span><span class="foa"><button class="ib" data-act="fn_occ_del" data-id="${o.id}">${ic('trash')}</button></span></div>`}).join('')}</div>`:''}
 <div class="card"><b>＋ مصروف عارض جديد</b><input id="oc_t" class="f" style="margin-top:8px" placeholder="مثل: دروس خصوصية لفاطمة">
 <div class="chips" style="margin-top:8px">${F.ents.map(x=>`<button type="button" class="chip ${x.id===ent?'on':''}" data-act="fn_occ_e" data-e="${x.id}">${x.e} ${esc(finEntS(x))}</button>`).join('')}</div>
 <div class="two"><div><label class="l">البند</label><select id="oc_c" class="f">${finOutFor(ent).map(([n])=>`<option ${n==='تعليم'?'selected':''}>${esc(n)}</option>`).join('')}</select></div><div><label class="l">الفرد (اختياري)</label><select id="oc_m" class="f"><option value="">— البيت كله —</option>${finMems().filter(m=>m.ent===ent).map(m=>`<option value="${m.id}">${esc(m.n)}</option>`).join('')}</select></div></div>
 <label class="l">المبلغ المعتاد (اختياري)</label><input id="oc_a" class="f" inputmode="decimal" placeholder="يُكتب كل مرة إن تركته فارغاً">
 <button class="btn w" style="margin-top:10px" data-act="fn_occ_add">أضف إلى القائمة</button></div>`)}
function finOccActs(){Object.assign(A,{
 fn_occm:()=>sheetFinOcc(),
 fn_occ_e:d=>{FIN.occE=d.e;sheetFinOcc()},
 fn_occ:d=>{const o=finOccL().find(x=>x.id===d.id);if(!o)return;sheetFinAdd(o.cat,'out',{ent:o.ent,mem:o.mem||'',note:o.t,amount:o.amt||'',occ:o.id})},
 fn_occ_add:()=>{const t=($('#oc_t').value||'').trim();if(!t){toast('اكتب اسم المصروف');$('#oc_t').focus();return}const a=parseFloat(finDigits(($('#oc_a')||{}).value||'').replace(/,/g,''))||0;
  const o={id:finUid(),t,cat:$('#oc_c').value,ent:FIN.occE||FIN.ent||'h1',mem:$('#oc_m').value||''};if(a)o.amt=a;finOccL().push(o);prefsSave();sheetFinOcc();render();toast('✓ أُضيف إلى المصروفات العارضة')},
 fn_occ_del:d=>{const F=finSet();if(!confirm('حذف هذا المصروف من القائمة؟ تبقى حركاته المسجّلة كما هي.'))return;F.occ=finOccL().filter(x=>x.id!==d.id);prefsSave();sheetFinOcc();render()}})}
finOccActs();

/* ---------- إضافة سريعة من زر ＋ وقراءة الشيكات والفواتير بالتصوير (v2.22) ---------- */
function sheetFinQuick(){openSheet(`<div class="hd"><h2>＋ إضافة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fqk">
 <button class="fqb" data-act="fq_out"><span class="fqe">💸</span><span><b>مصروف دفعته</b><small>اكتبه، أو صوّر فاتورته أو إشعار البنك، أو اختر بنده</small></span></button>
 <button class="fqb" data-act="fq_ob"><span class="fqe">📅</span><span><b>التزام قادم</b><small>قسط أو شيك أو فاتورة أو اشتراك: اكتبه أو صوّره، وعدة شيكات في صورة واحدة تصبح التزامات متتالية</small></span></button>
 </div><p class="spnote" style="margin-top:10px">🔒 لا تُحفظ صورة الشيك، ويُؤخذ منها آخر 4 أرقام من الحساب فقط.</p>`)}
function sheetFinOut(){openSheet(`<div class="hd"><h2>💸 مصروف · اختر البند</h2><button class="ib" data-act="close">${ic('x')}</button></div>${finGrid()}`)}
function finObxAcc(it){if(!it.l4)return '';const a=finAccs().find(x=>String(x.l4||'')===it.l4);return a?a.id:''}
function finObxRows(){const R=FIN.obx||[];return R.map((it,k)=>{const accs=finAccs();return `<div class="obxr ${it.off?'off':''}" data-k="${k}">
 <div class="obxh"><label class="obxc"><input type="checkbox" data-act="obx_tg" data-k="${k}" ${it.off?'':'checked'}><b>${(FIN_OBK[it.kind]||FIN_OBK.other)[1]}</b></label><input class="f obxt" data-f="title" data-k="${k}" value="${esc(it.title)}" placeholder="الاسم"></div>
 <div class="obxg"><div class="fnamt sm"><input inputmode="decimal" data-f="amount" data-k="${k}" value="${it.amount}" aria-label="المبلغ">${cuBtn('x'+k,it.cur)}</div><input class="f" type="date" data-f="date" data-k="${k}" value="${it.date}"></div>
 ${accs.length?`<select class="f" data-f="acc" data-k="${k}"><option value="">يُدفع من: —</option>${accs.map(a=>`<option value="${a.id}" ${it.acc===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}
 ${it.paid?`<p class="spnote" style="color:#16a34a">✓ يبدو أنه مدفوع (إيصال). أُلغي تحديده، فعّله إن أردت تسجيله التزاماً.</p>`:''}${it.note?`<p class="spnote">${esc(it.note)}</p>`:''}</div>`}).join('')}
function sheetFinObx(){const R=FIN.obx||[];const n=R.filter(x=>!x.off).length,t=R.filter(x=>!x.off).reduce((a,x)=>a+finAed(+x.amount||0,x.cur),0);
 openSheet(`<div class="hd"><h2>📷 ${R.length>1?R.length+' التزامات من الصورة':'التزام من الصورة'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="spnote" style="margin-bottom:8px">راجع ما قرأته، وعدّل أي حقل قبل الحفظ.</p><div id="obx_l">${finObxRows()}</div>
 <div class="sec"><span>لمن</span></div><div class="chips">${finSet().ents.map(e=>`<button type="button" class="chip ${FIN.obxEnt===e.id?'on':''}" data-act="obx_ent" data-e="${e.id}">${e.e} ${esc(finEntS(e))}</button>`).join('')}</div>
 <button class="btn w" style="margin-top:14px" data-act="obx_save" id="obx_sv">✓ احفظ ${n>1?n+' التزامات':'الالتزام'}${t?' · '+finFmt(t):''}</button>
 <button class="btn g w" style="margin-top:8px" data-act="fq_cam">📷 صورة أخرى</button>`);
 document.querySelectorAll('#obx_l [data-f]').forEach(el=>el.addEventListener('input',()=>{const it=FIN.obx[+el.dataset.k];if(!it)return;const f=el.dataset.f;it[f]=f==='amount'?parseFloat(finDigits(el.value).replace(/,/g,''))||0:el.value;finObxBtn()}))}
function finObxBtn(){const b=$('#obx_sv');if(!b)return;const L=(FIN.obx||[]).filter(x=>!x.off),t=L.reduce((a,x)=>a+finAed(+x.amount||0,x.cur),0);b.textContent='✓ احفظ '+(L.length>1?L.length+' التزامات':'الالتزام')+(t?' · '+finFmt(t):'');b.disabled=!L.length}
function finObxPick(){if(!S.aiOn){toast('قراءة الصورة تحتاج تفعيل الذكاء');return}docScan({title:'صوّر الشيك أو الفاتورة',hint:'عدة شيكات معاً؟ صوّرها في لقطة واحدة'}).then(f=>{if(f)finObxRun(f)})}
async function finObxRun(f){{openSheet(`<div class="hd"><h2>📷 يقرأ الصورة…</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="labq busy"><div class="lqh"><span class="lqsp"></span><b>يستخرج المبالغ والتواريخ والجهة</b></div><small>ثوانٍ قليلة.</small></div>`);
  try{const img=await imgToJpeg(f);const r=await aiJ('obx',{img,today:finToday(),cats:FIN_OUT.map(c=>c[0])});const L=(r.items||[]);if(!L.length){closeSheet();toast('لم أجد مبلغاً واضحاً في الصورة، أعد التصوير بإضاءة أوضح');return}
   const F=finSet();FIN.obxEnt=FIN.obxEnt||FIN.ent||'me';if(!F.ents.some(e=>e.id===FIN.obxEnt))FIN.obxEnt=F.ents[0].id;
   FIN.obx=L.map(x=>{const t=x.title||(x.kind==='chq'?'شيك '+(x.payee||''):x.payee||'التزام');return {title:t.trim().slice(0,80)+(L.length>1&&x.kind==='chq'&&!/من \d/.test(t)?'':''),amount:x.amount,cur:curN(x.cur),date:x.date||'',kind:x.kind,acc:finObxAcc(x),note:[x.note,x.no?'رقم الشيك ••'+x.no:'',x.bank&&!finObxAcc(x)?x.bank+(x.l4?' ••'+x.l4:''):''].filter(Boolean).join(' · '),no:x.no,payee:x.payee,cat:FIN_OUT.some(c=>c[0]===x.cat)?x.cat:({rent:'سكن وإيجار',sub:'اشتراكات',bill:'فواتير وخدمات'}[x.kind]||'أخرى'),paid:x.paid,off:!!x.paid}});
   {const s=FIN.obx.slice().sort((a,b)=>(a.off-b.off)||(a.date||'9').localeCompare(b.date||'9'));const C=s.filter(x=>x.kind==='chq'&&!x.off);if(C.length>1)C.forEach((x,k)=>{if(!/\d+ من \d+/.test(x.title))x.title=x.title+' ('+(k+1)+' من '+C.length+')'});FIN.obx=s}
   sheetFinObx()}catch(e){closeSheet();toast('تعذّرت قراءة الصورة: '+(e.message||e))}}}
Object.assign(A,{fq_cam:()=>{closeSheet();finObxPick()},fq_ob:()=>sheetFinOb(null),fq_out:()=>sheetFinOut(),
 obx_tg:(d,el)=>{const it=FIN.obx&&FIN.obx[+d.k];if(!it)return;it.off=!el.checked;const r=el.closest('.obxr');r&&r.classList.toggle('off',it.off);finObxBtn()},
 obx_ent:(d,el)=>{FIN.obxEnt=d.e;el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el))},
 obx_save:async()=>{const L=(FIN.obx||[]).filter(x=>!x.off);if(!L.length)return;const bad=L.find(x=>!(x.amount>0)||!x.title.trim());if(bad){toast('أكمل الاسم والمبلغ لكل التزام');return}
  const b=$('#obx_sv');if(b){b.disabled=true;b.textContent='يحفظ…'}const F=finSet();let n=0;const grp=L.length>1?finUid():'';const saved=[];
  for(const x of L){const due=x.date?new Date(x.date+'T09:00').getTime():Date.now()+3*864e5;const meta={src:'photo'};if(x.acc)meta.acc=x.acc;if(!x.date)meta.nodue=true;if(x.no)meta.chq4=x.no;if(grp)meta.grp=grp;if(x.payee)meta.payee=x.payee.slice(0,80);
   const r={id:finUid(),title:x.title.trim(),amount:+x.amount,cur:x.cur||F.cur,kind:x.kind,freq:'once',due,remind:F.rem.days,ent:FIN.obxEnt||F.ents[0].id,cat:x.cat||'أخرى',active:true,meta,created:Date.now()};
   if(!FIN_OUT.some(c=>c[0]===r.cat))r.cat=FIN_OUT[0][0];if(await finPut('fin_ob',r)){FIN.ob.push(r);saved.push(r);n++}}
  FIN.obx=null;closeSheet();render();toast(n?'حُفظ '+(n>1?n+' التزامات':'الالتزام')+' ✓':'تعذّر الحفظ');
  const R=F.rem;if(saved.length&&R.auto&&(R.cal==='google'||R.cal==='icloud')){const k=await finCalAdd(saved.filter(o=>!o.meta.nodue),R.cal);if(k)toast('وأُضيفت إلى التقويم مع التنبيه ✓')}}});

/* حالة الربط: آخر وصول وآخر فحص للبريد (v2.27) */
async function finLinkLoad(){try{const {data}=await sb.rpc('fin_link_status');FIN.link=data||null}catch(e){FIN.link=null}return FIN.link}
function finAgo(t){if(!t)return 'لم يصل شيء بعد';const m=Math.round((Date.now()-new Date(t).getTime())/6e4);const w=m<60?(m<1?'الآن':'قبل '+m+' دقيقة'):m<1440?'قبل '+Math.round(m/60)+' ساعة':'قبل '+Math.round(m/1440)+' يوم';return w+' · '+nf({day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}).format(new Date(t))}
function finLinkHealth(L){if(!L)return null;const h=t=>t?(Date.now()-new Date(t).getTime())/36e5:1e9;
 if(!L.last_ping)return {k:'w',t:'لم يعمل الفحص الآلي للبريد بالبرنامج الجديد بعد',s:'استبدل البرنامج في script.google.com بالجديد وشغّل الدالة setup مرة واحدة'};
 if(h(L.last_ping)>3)return {k:'r',t:'توقّف فحص البريد منذ '+finAgo(L.last_ping).split(' · ')[0].replace('قبل ',''),s:'افتح script.google.com وشغّل الدالة setup مرة واحدة لإعادة التشغيل الآلي'};
 return {k:'g',t:'فحص البريد يعمل كل ساعة',s:'آخر فحص '+finAgo(L.last_ping)}}
function finInvHealth(L){if(!L||!(L.n_inv>0))return null;const h=L.last_ping_inv?(Date.now()-new Date(L.last_ping_inv).getTime())/36e5:1e9;
 if(!L.last_ping_inv)return {t:'فواتير البريد لم تعمل بالبرنامج الجديد بعد',s:'استبدل برنامج الفواتير بالجديد من «الأرشيف ← ربط البريد» وشغّل setup مرة'};
 if(h>30)return {t:'توقّف جلب فواتير البريد',s:'آخر فحص '+finAgo(L.last_ping_inv).split(' · ')[0]+'، شغّل setup في برنامج الفواتير'};return null}
function finLinkCard(){const L=FIN.link;if(!L)return '';const H=finLinkHealth(L);
 return `<div class="card fnlk ${H?H.k:''}"><b>${H?(H.k==='g'?'🟢 ':H.k==='r'?'🔴 ':'🟡 ')+esc(H.t):''}</b>${H?`<p class="spnote" style="margin:2px 0 8px">${esc(H.s)}</p>`:''}
 <div class="fnlkr"><span>📥 آخر حركة وصلت</span><b>${esc(finAgo(L.last_tx))}${L.last_src?' ('+(L.last_src==='sms'?'رسالة نصية':'بريد')+')':''}</b></div>
 <div class="fnlkr"><span>🧾 آخر فاتورة وصلت</span><b>${esc(finAgo(L.last_inv))}</b></div>
 <div class="fnlkr"><span>🕘 آخر فحص لفواتير البريد</span><b>${esc(L.last_ping_inv?finAgo(L.last_ping_inv):'لم يُسجَّل بعد')}</b></div>
 <div class="fnlkr"><span>🔢 المجموع منذ الربط</span><b>${L.n_tx||0} رسالة · ${L.n_inv||0} فاتورة</b></div></div>`}
