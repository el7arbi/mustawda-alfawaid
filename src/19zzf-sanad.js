/* ——— «سند»: المساعد الرئيس في الصفحة الرئيسية (3.16، فكرة يحيى 30 ديسمبر 2026، واختياره «أ»: على مرحلتين) ———
   المرحلة الأولى: يجمع ما يحتاج الانتباه من الأقسام كلها، ويعرض حال كل مساعد، ويحوّل الطلب إلى المساعد المناسب، ويرسل موجزاً كل صباح.
   المتابعة حساب من البيانات بلا ذكاء، فتُعاد كلما تغيّر شيء. ولا ينفّذ ولا يعدّل شيئاً بنفسه.
   الخصوصية: لا يرى من المالية إلا العدد (وهو نفسه في الوارد)، ولا يرى اليوميات والرفوف الخاصة. */
const SND_BY={st:'uni',lib:'lib',me:'tsk',fin:'fin',grow:'grow',lp:'learn',au:'learn'};
const sndGo=k=>astTo(k,'snd');
AST.snd={e:'✨',n:'سند',s:'سند',d:'المسؤول عن المساعدين جميعاً: يتابع أقسامك، ويعرض عليك المهم، ويحوّل طلبك إلى صاحبه.',ph:'اطلب من سند، وهو يحوّله إلى المساعد المناسب…',q:['أعطني موجز يومي','بماذا أبدأ الآن؟','ما الذي أهملته هذا الأسبوع؟'],
 t:Object.entries(AST_JOB).map(([k,w])=>[k,AST[k].e,AST[k].n,w+'. q: طلب يحيى كاملاً كما يفهمه هذا المساعد وحده',sndGo(k)]).concat([['task','✅','أضف مهمة','يحوّل جملة إلى مهمة. q: الجملة كاملة بموعدها',q=>astTask(q)]])};
AST_ORD.unshift('snd');
{const _k=astKey;astKey=()=>S.tab==='home'?'snd':_k()}
const sndCfg=()=>{const C=PREFS.snd=PREFS.snd||{};if(C.on===undefined)C.on=true;if(!/^\d\d:\d\d$/.test(C.hm||''))C.hm='07:30';C.z=C.z||{};return C};
const sndCare=()=>{try{return grSt().careUntil>Date.now()}catch(e){return false}};

/* ——— ما يحتاج الانتباه، من الأقسام كلها: [مفتاح، درجة، أيقونة، نص، سطر ثانٍ، المساعد، فتح] ——— */
function sndAll(){const R=[],now=Date.now(),add=(k,p,ic,t,s,by,f)=>R.push({k,p,ic,t,s:s||'',by,f});
 const nm=i=>(i.title||autoTitle(i.text)||'').slice(0,90);
 astTry(()=>{const L=S.items.filter(i=>!isVault(i)&&tskLate(i)).sort((a,b)=>a.task.due-b.task.due);if(L.length)add('late',1,'⏰',L.length===1?'مهمة فات موعدها':'مهام فات موعدها: '+L.length,(L.length>1?'أقدمها: ':'')+nm(L[0]),'tsk',()=>A.tab({t:'tsk'}));
  const T=S.items.filter(i=>!isVault(i)&&tskOpen(i)&&!tskLate(i)&&i.task.due&&dayKey(i.task.due)===dayKey(now));if(T.length)add('today',2,'✅',T.length===1?'مهمة اليوم':'مهام اليوم: '+T.length,T.slice(0,2).map(nm).join('، '),'tsk',()=>A.tab({t:'tsk'}))});
 astTry(()=>ntDueAll().forEach(x=>add('nt:'+x.k,x.ty==='err'?1:x.ty==='warn'?2:3,x.e,x.t,x.s,'uni',()=>A.nt_go({p:x.p,id:x.k}))));
 astTry(()=>ibxRows().forEach(r=>{if(r.cat==='me'&&/^مهام/.test(r.lab))return;add('ibx:'+r.cat+':'+r.lab.replace(/[\d٠-٩]+/g,''),r.pri,r.ic,r.lab+(r.v!=null&&!/[\d٠-٩]/.test(r.lab)?': '+r.v:''),'',/منشور|نشر/.test(r.lab)?'studio':/مراجعة اليوم|تقرأ|قراء/.test(r.lab)?'learn':SND_BY[r.cat]||'',()=>{const f=A[r.act];if(f)f({k:r.k||''})})}));
 astTry(()=>{const N=acdNow();if(N.les.some(i=>['new','run'].includes(acdState(i))))add('acd',3,'📘','درس اليوم في الأكاديمية',(N.les.find(i=>['new','run'].includes(acdState(i)))||N.les[0]).title,'learn',()=>{S.lnSec='acd';A.tab({t:'learn'})})});
 AST_R.forEach(r=>{const s=astRSt(r)[0];if(s==='new'||s==='err')add('req:'+r.id,2,AST[r.k].e,s==='new'?'رد لم تقرأه':'طلب لم يكتمل',r.q,r.k,()=>sheetAst(r.k))});
 return R.sort((a,b)=>a.p-b.p)}
/* المؤجَّل يختفي حتى موعده، وفي وقت العناية يبقى العاجل وحده */
function sndItems(){const Z=sndCfg().z,now=Date.now();return sndAll().filter(x=>!(Z[x.k]>now)&&(!sndCare()||x.p<=1))}
/* منذ آخر زيارة: مرجع ثابت ما دامت الزيارة مستمرة، ويتجدد بعد نصف ساعة من الانقطاع */
const SNDV={base:null,at:0};
function sndVisit(L){const now=Date.now();let v=null;if(!SNDV.base||now-SNDV.at>18e5){try{v=JSON.parse(localStorage.getItem('sndV')||'null')}catch(e){}SNDV.base=v&&Array.isArray(v.k)?{k:v.k,t:v.t}:{k:null,t:0}}SNDV.at=now;
 try{localStorage.setItem('sndV',JSON.stringify({k:L.map(x=>x.k),t:now}))}catch(e){}
 const B=SNDV.base.k;if(!B)return {nw:new Set(),gone:0,t:0};const has=new Set(sndAll().map(x=>x.k)),b=new Set(B);return {nw:new Set(L.filter(x=>!b.has(x.k)).map(x=>x.k)),gone:B.filter(k=>!has.has(k)).length,t:SNDV.base.t}}

/* ——— حال الأقسام: سطر لكل مساعد ——— */
function sndTeam(){const pl=(n,w)=>n+' '+w,J=a=>a.filter(Boolean).join(' · ');
 return [['tsk',()=>{const L=tkOpenL(),l=L.filter(tskLate).length;return L.length?J([pl(L.length,'مفتوحة'),l&&pl(l,'متأخرة')]):'لا مهام مفتوحة'}],
 ['learn',()=>{const n=rvuParts().n,b=rdSt().b.filter(b=>b.st==='now');return J([n?pl(n,'للمراجعة'):'لا مراجعة اليوم',b.length&&'يقرأ: '+b[0].t.slice(0,40)])}],
 ['studio',()=>{const w=pwCur();if(!w)return 'لم تُجهَّز منشورات الأسبوع';const c=s=>w.slots.filter(x=>x.st===s).length;return J([c('draft')&&pl(c('draft'),'بانتظار اعتمادك'),c('ok')&&pl(c('ok'),'معتمد'),c('done')&&pl(c('done'),'نُشر')])||'الأسبوع جاهز'}],
 ['lib',()=>{const c=inboxCounts();return J([c.p&&pl(c.p,'للاعتماد'),c.s&&pl(c.s,'للفرز')])||'مرتّبة'}],
 ['fin',()=>{if(!(VAULT.open&&FIN.loaded))return '🔒 مقفلة، تُفتح برمزك';const n=ibxFinRows().reduce((s,r)=>s+(r.v||1),0);return n?pl(n,'تحتاج انتباهك'):'لا شيء عاجل'}],
 ['uni',()=>{const T=allTasks().filter(x=>tkOpen(x.t)),n=T.filter(x=>tkDue(x.t)<Date.now()+7*DAY).length,p=tkThesis(),o=p?phdOpen(phdOf(p)).length:0;return J([n&&pl(n,'خلال أسبوع'),o&&pl(o,'من مطالب المشرف')])||'لا مستحقات قريبة'}],
 ['grow',()=>{const P=grDayPct(Date.now());return P&&P.n?'اليوم '+P.k+' من '+P.n:'لا أعمال اليوم'}],
 ['spr',()=>{const O=grSpOn(Date.now()),l=grLogR(grD());return O.length?'القُربات '+O.filter(x=>grSpDone(x,l)).length+' من '+O.length:'لا قُربات مسجّلة'}]].map(([k,f])=>[k,astTry(f)||'—'])}

/* ——— متابعة ما طُلب من المساعدين، مباشرة أو عبر سند ——— */
function sndReq(){const L=AST_R.slice().reverse(),w=L.filter(r=>astRSt(r)[0]!=='ok').length;if(!L.length)return '';
 return `<details class="astt2 sndt"><summary>📋 ما طلبته من المساعدين${w?' · '+w+' قيد المتابعة':''}</summary>${L.slice(0,12).map(r=>{const s=astRSt(r);return `<div class="sndr"><button type="button" class="sndm" data-act="ast_sw" data-k="${r.k}"><span class="sndi" aria-hidden="true">${AST[r.k].e}</span><span><b>${esc(r.q||'طلب خاص، نصه غير محفوظ')}</b><small><i class="snds ${s[0]}">${esc(s[1])}</i> · ${esc(AST[r.k].n)}${r.fr?' · أوصله '+esc(AST[r.fr].n):''}${r.by==='snd'?' · أرسله سند':''} · ${ntAgo(r.t)}</small></span></button>${s[0]==='run'?'':`<button type="button" class="sndz" data-act="snd_rx" data-id="${r.id}" aria-label="أنهِ متابعة هذا الطلب">أنهِه</button>`}</div>`}).join('')}</details>`}
/* ——— البطاقة ——— */
const SNDS={L:[],more:false};
function sndRow(x,i,V){return `<div class="sndr p${x.p}"><button type="button" class="sndm" data-act="snd_go" data-i="${i}"><span class="sndi" aria-hidden="true">${x.ic}</span><span><b>${V.nw.has(x.k)?'<i class="ntnew">جديد</i> ':''}${esc(x.t)}</b><small>${esc([x.s,x.by?'من '+AST[x.by].n:''].filter(Boolean).join(' · '))}</small></span></button><button type="button" class="sndz" data-act="snd_z" data-i="${i}" aria-label="أجّل إلى الغد: ${esc(x.t)}">أجّل</button></div>`}
function sndTop(){const L=SNDS.L=sndItems(),V=sndVisit(L),n=SNDS.more?L.length:3,C=sndCfg(),pu=!!PUSH.cfg&&((PUSH.cfg.cats||{}).imp!==false);
 return `<div class="sndb"><b class="sndh">يحتاج انتباهك${L.length?` <em>${L.length}</em>`:''}</b>
 ${V.gone?`<small class="sndg">✓ منذ آخر زيارة لم يعد قائماً: ${V.gone}</small>`:''}
 ${L.length?L.slice(0,n).map((x,i)=>sndRow(x,i,V)).join(''):`<p class="sndn">${sndCare()?'لا شيء عاجل. خذ وقتك.':'لا شيء ينتظرك الآن ✓'}</p>`}
 ${L.length>3?`<button type="button" class="lnk sndmo" data-act="snd_more">${SNDS.more?'أخفِ الباقي':'المزيد: '+(L.length-3)}</button>`:''}</div>
 ${sndReq()}<details class="astt2 sndt"><summary>👥 حال الأقسام</summary>${sndTeam().map(([k,s])=>`<button type="button" class="sndw" data-act="ast_sw" data-k="${k}"><span aria-hidden="true">${AST[k].e}</span><b>${esc(AST[k].n)}</b><small>${esc(s)}</small></button>`).join('')}</details>
 <details class="astt2 sndt"><summary>⏰ إشعار الصباح: ${C.on?(pu?tkHMs(C.hm):'يحتاج تفعيل الإشعارات'):'متوقف'}</summary><p class="spnote">إشعار واحد بما عليك في اليوم، ولا يصل إن لم يكن عليك شيء. ويُبنى من آخر مرة فتحت فيها التطبيق.</p>
 <div class="sndc"><label><input type="checkbox" id="snd_on" ${C.on?'checked':''}> أرسله كل صباح</label><input type="time" class="f" id="snd_hm" value="${C.hm}" aria-label="وقت الإشعار"><button type="button" class="btn g sm" data-act="snd_cfg">احفظ</button></div>${pu?'':`<button type="button" class="lnk" data-act="snd_push">فعّل إشعارات الهاتف</button>`}</details>`}
const tkHMs=h=>{const [a,b]=h.split(':').map(Number);return pushHM(pushAt(Date.now(),a,b))};
function sndPaint(){const w=$('#snd_top');if(!w||ASTS.k!=='snd'||w.contains(document.activeElement)&&/INPUT/.test(document.activeElement.tagName))return;const o=[...w.querySelectorAll('details')].map(d=>d.open).reverse();w.innerHTML=sndTop();[...w.querySelectorAll('details')].reverse().forEach((d,i)=>{d.open=!!o[i]})}

/* ——— ما يراه حين تحدّثه ——— */
{const _c=astCtx;astCtx=async function(k,q){if(k!=='snd')return _c(k,q);const L=sndItems(),Z=sndAll().length-L.length;
 return {t:['يحتاج انتباهه (الدرجة 1 عاجل، و5 يحتمل التأجيل):\n'+(L.length?L.slice(0,25).map(x=>'- ['+x.p+'] '+x.t+(x.s?' | '+x.s:'')+(x.by?' | من '+AST[x.by].n:'')).join('\n'):'لا شيء.')+(Z>0?'\nوأجّل بنفسه '+Z+' بنداً.':''),
  'حال الأقسام:\n'+sndTeam().map(([k,s])=>'- '+AST[k].n+': '+s).join('\n'),astTasks(20),
  AST_R.length?'ما طلبه من المساعدين (الأحدث أولاً):\n'+AST_R.slice(-12).reverse().map(r=>'- '+AST[r.k].n+': '+(r.q||'طلب خاص لا يُعرض نصه')+' | '+astRSt(r)[1]+' | '+(r.by==='snd'?'أرسلتَه أنت إليه':'طلبه مباشرة')+(r.fr?' (أوصله '+AST[r.fr].n+')':'')+' | '+ntAgo(r.t)).join('\n'):'',
  astTry(()=>{const T=sessionsOn(sod());return T.length?'محاضرات اليوم: '+T.map(x=>x.c.name+' '+fmtT(x.s.s)).join('؛ '):''}),
  astTry(()=>{const E=((S.cal&&S.cal.events)||[]).filter(e=>!isAppEv(e)&&dayKey(e.start)===dayKey(new Date()));return E.length?'مواعيد اليوم: '+E.slice(0,8).map(e=>(e.allDay?'طوال اليوم':nf({hour:'numeric',minute:'2-digit'}).format(new Date(e.start)))+' '+e.title).join('؛ '):''}),
  sndCare()?'هو الآن في وقت عناية: خفّف، ولا تذكر المتأخر إلا إن سأل.':''].filter(Boolean).join('\n\n'),ids:[]}}}

/* ——— إشعار الصباح: سبعة أيام قادمة، من بيانات كل يوم ——— */
function sndPush(out,now){const C=sndCfg();if(!C.on||sndCare())return;const [h,m]=C.hm.split(':').map(Number);
 for(let i=0;i<7;i++){const at=pushAt(now+i*DAY,h,m);if(at<now-6e5)continue;const d0=pushAt(at,0),d1=pushAt(at+DAY,0),P=[];
  const T=S.items.filter(x=>!isVault(x)&&tskOpen(x)&&x.task.due),t=T.filter(x=>x.task.due>=d0&&x.task.due<d1),l=T.filter(x=>x.task.due<d0).length;
  if(t.length)P.push(t.length===1?'مهمة: '+(t[0].title||autoTitle(t[0].text)).slice(0,60):t.length+' مهام اليوم');
  astTry(()=>{const u=allTasks().filter(x=>tkOpen(x.t)&&tkDue(x.t)>=d0&&tkDue(x.t)<d1).length,s=sessionsOn(d0).length;if(u)P.push(u+' من الواجبات والاختبارات');if(s)P.push(s===1?'محاضرة واحدة':s+' محاضرات')});
  astTry(()=>{const a=acdAll().find(x=>x.lp.d===ymd(d0)&&['new','run'].includes(acdState(x)));if(a)P.push('درس: '+a.title.slice(0,50))});
  if(l&&i<2)P.push(l+' متأخرة');
  if(P.length)out.push({k:'c:snd:'+ymd(d0),cat:'imp',at,exp:at+6*36e5,t:'✨ سند: موجز يومك',b:P.join(' · '),u:'/?go=snd'})}}
{const _g=growPush;growPush=function(out,now){_g.apply(this,arguments);try{sndPush(out,now)}catch(e){}}}
{const _p=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(g!=='snd')return _p.apply(this,arguments);A.tab({t:'home'});setTimeout(()=>sheetAst('snd'),200)}}

/* ——— المتابعة المستمرة: كل دقيقتين، وعند العودة إلى التطبيق. الحساب محلي، ويعاد جدولة الإشعار إن تغيّر ما عليك ——— */
let SNDH='';
function sndTick(){if(document.hidden||!S.items.length)return;try{astTab();sndPaint();const o=[];sndPush(o,Date.now());const h=pushHash(JSON.stringify(o));if(SNDH&&h!==SNDH)pushSyncSoon(4000);SNDH=h}catch(e){}}
setInterval(sndTick,12e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(sndTick,1500)});
/* رقم العاجل على زر سند في الرئيسية */
{const _t=astTab;astTab=function(){_t();const b=document.querySelector('.astt');if(!b)return;const n=b.dataset.a==='snd'?sndItems().filter(x=>x.p<=2).length:0;let e=b.querySelector('.astu');if(!n){if(e)e.remove();return}if(!e){e=document.createElement('span');e.className='astu';b.appendChild(e)}e.textContent=n;b.setAttribute('aria-label','افتح سند، '+n+' عاجل')}}
Object.assign(A,{
 snd_go:d=>{const x=SNDS.L[+d.i];if(!x)return;closeSheet();setTimeout(()=>{try{x.f()}catch(e){toast('تعذّر فتح المكان: '+(e.message||e))}},260)},
 snd_z:d=>{const x=SNDS.L[+d.i];if(!x)return;const C=sndCfg(),now=Date.now();Object.keys(C.z).forEach(k=>{if(!(C.z[k]>now))delete C.z[k]});C.z[x.k]=pushAt(now+DAY,5);prefsSave();sndPaint();astTab();toast('أُجّل إلى الغد')},
 snd_top:()=>{const w=$('#snd_top');if(!w)return;w.hidden=!w.hidden;sndPaint();if(!w.hidden)w.scrollIntoView({block:'start',behavior:'smooth'})},
 snd_push:()=>sheetPush(),
 snd_rx:d=>{const i=AST_R.findIndex(r=>r.id===d.id);if(i<0)return;AST_R.splice(i,1);astRSave();sndPaint();astTab()},
 snd_more:()=>{SNDS.more=!SNDS.more;sndPaint()},
 snd_cfg:()=>{const C=sndCfg(),h=($('#snd_hm')||{}).value;C.on=!!($('#snd_on')||{}).checked;if(/^\d\d:\d\d/.test(h||''))C.hm=h.slice(0,5);prefsSave();if(document.activeElement)document.activeElement.blur();sndPaint();toast(C.on?'✓ إشعار الصباح '+tkHMs(C.hm):'أُوقف إشعار الصباح')}});
HLP.snd={v:1,sec:'التنظيم',t:'سند',steps:[['افتحه من الرئيسية','الزر «سند» فوق الشريط السفلي، ورقمه عدد العاجل. وفي بقية الصفحات يحمل الزر اسم مساعد القسم.'],['ابدأ بما يحتاج انتباهك','أهم ثلاثة أمور من الأقسام كلها، ومع كل أمر المساعد صاحبه. المسه لتفتح مكانه، أو «أجّل» ليعود غداً.'],['اطلب منه','اكتب أو «سجّل». يجيبك من حال أقسامك، وإن طلبت عملاً أرسله إلى المساعد المختص، ومع الرد زر يفتحه. وما لا مختص له يجيبك عنه بنفسه.'],['تابع ما طلبته','«📋 ما طلبته من المساعدين» يجمع طلباتك كلها، المباشرة والمحوّلة، بحالها: يعمل، أو وصل الرد ولم تقرأه، أو ينتظر خطوتك، أو لم يكتمل. و«أنهِه» يغلق المتابعة.'],['تابع الأقسام','«👥 حال الأقسام» سطر لكل مساعد، ولمسه يفتح محادثته.']],
 warn:['لا يعدّل ولا يحذف ولا ينشر شيئاً بنفسه.','لا يرى من المالية إلا عدد ما يحتاج انتباهك، ولا يرى اليوميات والرفوف الخاصة.','إشعار الصباح يُبنى من آخر مرة فتحت فيها التطبيق.'],
 hidden:['سجل الطلبات على هذا الجهاز وحده، ونص طلبات المالية والكوتش لا يُحفظ فيه.','«جديد» بجانب ما ظهر منذ آخر زيارة.','وقت إشعار الصباح وإيقافه من «⏰ إشعار الصباح» في البطاقة.']};
HLP_ORDER.push('snd');
