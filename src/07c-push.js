/* إشعارات الهاتف (v2.30): تصل إلى شاشة الهاتف والتطبيق مغلق، عبر Web Push وخادم Supabase.
   التطبيق يحسب مواعيد التنبيه ويضعها في طابور push_queue، ودالة push-send ترسل ما حان منها كل 10 دقائق.
   المفتاح الخاص يُولَّد على جهاز يحيى ويضيفه بنفسه في أسرار الدوال، ولا يُخزَّن في قاعدة البيانات. */
const PUSH={cfg:undefined,st:null,priv:'',sub:null,syncT:0,last:0,busy:0,up:null};
const PUSH_FN=()=>CFG.SUPABASE_URL+'/functions/v1/push-send';
const PUSH_SECRETS='https://supabase.com/dashboard/project/umbfpxotvvkanfwjlpzy/functions/secrets';
const PUSH_CATS=[['imp','⭐ المهم فقط','مطالب المشرف المتأخرة والقريبة، وطول الانقطاع عنه، ومواعيد اللائحة الحرجة، وأخبار الجامعة'],['study','🎓 الدراسة والمحاضرات','قبل كل محاضرة، وقبل التسليمات والاختبارات، ومواعيد التقويم الأكاديمي'],['fin','💰 المالية','المستحقات والشيكات، والحركات البنكية والفواتير الجديدة، والتنبيهات الحمراء']];
const pushIOS=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const pushStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const pushB64=u=>{let s='';u.forEach(c=>s+=String.fromCharCode(c));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const pushU8=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),o=new Uint8Array(b.length);for(let i=0;i<b.length;i++)o[i]=b.charCodeAt(i);return o};
const pushHash=s=>{let h=5381;s=String(s);for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
const pushHM=ms=>new Date(ms).toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'});
const pushAt=(ms,h,m)=>{const d=new Date(ms);d.setHours(h,m||0,0,0);return d.getTime()};
const pushWk=ms=>Math.floor((ms+4*3600e3)/(7*864e5));
const pushDev=()=>pushIOS()?'iPhone/iPad':/Android/i.test(navigator.userAgent)?'Android':'متصفح';

async function pushApi(op){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch(PUSH_FN(),{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j}
async function pushLoadCfg(){if(!cloud||!user)return null;try{const {data}=await sb.from('push_cfg').select('*').maybeSingle();PUSH.cfg=data||null}catch(e){PUSH.cfg=PUSH.cfg||null}return PUSH.cfg}
async function pushDevSub(){try{if(!pushOK())return null;const reg=await navigator.serviceWorker.ready;return await reg.pushManager.getSubscription()}catch(e){return null}}

/* ——— بناء التنبيهات المجدولة من بيانات التطبيق ——— */
function pushStudy(out,C,now){const lead=(+C.lec||30)*60e3;
 try{(typeof uhLectures==='function'?uhLectures(null,40):[]).filter(x=>x.a<now+8*DAY&&x.a-lead>now-5*60e3).forEach(x=>{const room=x.s&&(x.s.room||'');out.push({k:'c:lec:'+x.c.id+':'+x.a,cat:'study',at:x.a-lead,exp:x.a,t:'🎓 '+x.c.name,b:'المحاضرة بعد '+(+C.lec||30)+' دقيقة، الساعة '+pushHM(x.a)+(room?' · '+room:''),u:'/?go=uni'})})}catch(e){}
 try{allTasks().filter(x=>tkOpen(x.t)).forEach(x=>{const due=tkDue(x.t);if(!(due>now)||due>now+40*DAY)return;const who=(x.c&&x.c.name)||(x.p&&(x.p.uni||x.p.name))||'';const id=x.t.id||pushHash(x.t.t+x.t.date);
  const eve=pushAt(due-DAY,18);if(eve>now-3600e3)out.push({k:'c:tk1:'+id+':'+x.t.date,cat:'study',at:eve,exp:due,t:'📝 غداً: '+x.t.t,b:(who?who+' · ':'')+(x.t.time?'الساعة '+pushHM(due):ymdAr(new Date(due))),u:'/?go='+(x.p&&x.p.thesis?'phd':'uni')});
  if(x.t.time){const pre=due-2*3600e3;if(pre>now-600e3)out.push({k:'c:tk2:'+id+':'+x.t.date+x.t.time,cat:'study',at:pre,exp:due,t:'⏰ بعد ساعتين: '+x.t.t,b:who,u:'/?go='+(x.p&&x.p.thesis?'phd':'uni')})}
  else{const am=pushAt(due,7);if(am>now-3600e3)out.push({k:'c:tk0:'+id+':'+x.t.date,cat:'study',at:am,exp:pushAt(due,23,59),t:'📌 اليوم: '+x.t.t,b:who,u:'/?go='+(x.p&&x.p.thesis?'phd':'uni')})}})}catch(e){}
 try{if(typeof uhEvents==='function'){const today=ymd(now);uhEvents(null).L.filter(x=>x.d>today).forEach(x=>{const d0=new Date(x.d+'T00:00').getTime();if(d0>now+15*DAY)return;const eve=pushAt(d0-DAY,19);if(eve<now-3600e3)return;
  out.push({k:'c:ac:'+(x.term&&x.term.id||'')+':'+x.d+':'+pushHash(x.t||''),cat:'study',at:eve,exp:d0+DAY,t:'🗓 غداً: '+(x.t||'موعد أكاديمي'),b:(x.term&&x.term.name)||'التقويم الأكاديمي',u:'/?go=uni'})})}}catch(e){}}
function pushImp(out,now){
 try{ntDue().forEach(x=>out.push({k:'c:nt:'+x.k,cat:'imp',at:now,t:x.e+' '+x.t,b:x.s||'',u:'/?go=phd'}))}catch(e){}
 try{(PREFS.study&&PREFS.study.progs||[]).filter(p=>p.thesis&&p.phd).forEach(p=>{const d=phdOf(p);phInboxItems(p,d).filter(x=>x.ty==='r'&&x.g!=='sup'&&x.g!=='news').forEach(x=>{const mo=new Date(now).toISOString().slice(0,7);out.push({k:'c:phr:'+x.g+':'+pushHash(x.e+x.act)+':'+mo,cat:'imp',at:now,t:x.e+' '+x.t,b:x.s||'',u:'/?go=phd'})})})}catch(e){}}
function pushFin(out,C,now){const det=!!C.det,gen='افتح الإدارة المالية للتفاصيل';
 try{(FIN.ob||[]).filter(o=>finDated(o)&&o.due>now-DAY&&o.due<now+60*DAY).forEach(o=>{const r=+o.remind||0,day=pushAt(o.due,9),chq=o.kind==='chq',am=det?finFmt(o.amount,o.cur):'';
  const ttl=(w)=>det?(chq?'🧾 شيك يُصرف '+w+': ':'💳 مستحق '+w+': ')+o.title:(chq?'🧾 لديك شيك يُصرف '+w:'💰 لديك التزام مستحق '+w);
  const r2=chq?Math.max(r,1):r;if(r2>0){const pre=pushAt(o.due-r2*DAY,9);if(pre>now-3600e3)out.push({k:'c:ob:'+o.id+':'+o.due+':'+r2,cat:'fin',at:pre,exp:day,t:ttl(r2===1?'غداً':'بعد '+r2+' أيام'),b:det?am+(chq?' · تأكد أن الرصيد يكفي':''):(chq?'تأكد أن الرصيد يكفي · ':'')+gen,u:'/?go=fin'})}
  if(day>now-3600e3)out.push({k:'c:ob0:'+o.id+':'+o.due,cat:'fin',at:day,exp:pushAt(o.due,23,59),t:ttl('اليوم'),b:det?am:gen,u:'/?go=fin'})})}catch(e){}
 try{finAlerts().filter(x=>x.k==='r'&&!x.ob).forEach(x=>out.push({k:'c:fa:'+pushHash(x.ic+(x.go||x.acc||x.dis||x.t))+':'+pushWk(now),cat:'fin',at:now,t:det?x.ic+' '+x.t:'💰 تنبيه مالي يحتاج انتباهك',b:det?x.s:gen,u:'/?go=fin'}))}catch(e){}}
function pushItems(C){const now=Date.now(),cats=C.cats||{},out=[],done=new Set();
 if(cats.study!==false){done.add('study');pushStudy(out,C,now)}
 if(cats.imp!==false){done.add('imp');pushImp(out,now);try{growPush(out,now)}catch(e){}}
 if(cats.fin!==false&&typeof FIN!=='undefined'&&FIN.loaded&&VAULT.open){done.add('fin');pushFin(out,C,now)}
 const seen=new Set(),L=out.filter(x=>x.t&&(!x.exp||x.exp>now)&&!seen.has(x.k)&&seen.add(x.k)).sort((a,b)=>a.at-b.at).slice(0,250);return {L,done}}
async function pushSync(){if(!cloud||!user||!PUSH.cfg||PUSH.busy)return;PUSH.busy=1;try{const C=PUSH.cfg,{L,done}=pushItems(C),cats=C.cats||{};
 const {data:cur,error}=await sb.from('push_queue').select('k,cat').eq('src','app').is('sent_at',null);if(error)throw error;
 const keep=new Set(L.map(x=>x.k)),del=(cur||[]).filter(r=>cats[r.cat]===false||(done.has(r.cat)&&!keep.has(r.k))).map(r=>r.k);
 for(let i=0;i<del.length;i+=100)await sb.from('push_queue').delete().eq('src','app').is('sent_at',null).in('k',del.slice(i,i+100));
 const rows=L.map(x=>({user_id:user.id,k:x.k,cat:x.cat,at:new Date(x.at).toISOString(),exp:x.exp?new Date(x.exp).toISOString():null,title:String(x.t).slice(0,140),body:String(x.b||'').slice(0,300),url:x.u||'/',src:'app'}));
 for(let i=0;i<rows.length;i+=100){const {error:e2}=await sb.from('push_queue').upsert(rows.slice(i,i+100),{onConflict:'user_id,k'});if(e2)throw e2}
 PUSH.last=Date.now();PUSH.fail=0;PUSH.n=L.filter(x=>x.at>Date.now()).length}catch(e){const m=String(e&&e.message||e),net=/load failed|failed to fetch|networkerror|network request|aborted|timeout/i.test(m)||document.hidden||!navigator.onLine;
  PUSH.fail=(PUSH.fail||0)+1;clearTimeout(PUSH.syncT);PUSH.syncT=setTimeout(pushSync,Math.min(10,PUSH.fail)*60e3);
  if(!net&&PUSH.fail>=3)try{ntAdd('تعذّرت جدولة إشعارات الهاتف: '+m,'warn')}catch(x){}}finally{PUSH.busy=0}}
function pushSyncSoon(ms){if(!PUSH.cfg)return;clearTimeout(PUSH.syncT);PUSH.syncT=setTimeout(pushSync,ms||5000)}
{const _ps=prefsSave;prefsSave=function(){const r=_ps.apply(this,arguments);try{pushSyncSoon()}catch(e){}return r}}
{const _fl=finLoad;finLoad=async function(){const r=await _fl.apply(this,arguments);try{pushSyncSoon(1500)}catch(e){}return r}}

/* ——— فتح الموضع المناسب عند الضغط على الإشعار ——— */
function pushGo(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(!g)return;
 try{if(g==='nt'){sheetNt();return}if(g==='grow'){S.grSec='';A.tab({t:'grow'});return}if(g==='fin'){A.tab({t:'fin'});return}if(g==='phd'){const p=uniProgs().find(x=>x.thesis&&x.phd);if(p)S.uniP=p.id}if(g==='phd'||g==='uni')A.tab({t:'uni'})}catch(e){}}
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.go)setTimeout(()=>pushGo(e.data.go),50)});
async function pushBoot(){const g=new URLSearchParams(location.search).get('go');if(g){history.replaceState(null,'',location.pathname+location.hash);setTimeout(()=>pushGo('?go='+g),300)}
 await pushLoadCfg();if(PUSH.cfg)pushSyncSoon(800)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&PUSH.cfg&&Date.now()-PUSH.last>30*60e3)pushSyncSoon(2000)});

/* ——— الإعداد ——— */
async function pushGen(){if(!cloud||!user){toast('سجّل الدخول أولاً');return}if(PUSH.cfg&&PUSH.st&&PUSH.st.match&&!confirm('الإشعارات تعمل الآن. توليد مفتاحين جديدين يوقفها حتى تضيف المفتاح الخاص الجديد وتعيد التفعيل على أجهزتك. أتابع؟'))return;
 const kp=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);const j=await crypto.subtle.exportKey('jwk',kp.privateKey);const pub=pushB64(new Uint8Array(await crypto.subtle.exportKey('raw',kp.publicKey)));
 const {error}=await sb.from('push_cfg').upsert({user_id:user.id,pub,updated:new Date().toISOString()},{onConflict:'user_id'});if(error){toast('تعذّر حفظ المفتاح العام: '+error.message);return}
 try{const s=await pushDevSub();if(s)await s.unsubscribe()}catch(e){}await sb.from('push_subs').delete().eq('user_id',user.id);
 PUSH.priv=j.d;await pushLoadCfg();PUSH.st=null;sheetPush()}
async function pushCheck(){try{PUSH.st=await pushApi('ping')}catch(e){PUSH.st={err:e.message}}return PUSH.st}
async function pushOn(){if(!pushOK()){toast('هذا المتصفح لا يدعم الإشعارات');return}
 let p=Notification.permission;if(p!=='granted')p=await Notification.requestPermission();
 if(p!=='granted'){toast('لم يُسمح بالإشعارات. اسمح بها من إعدادات الهاتف ← الإشعارات ← معين المعرفة');sheetPush();return}
 try{if(!PUSH.cfg)await pushLoadCfg();if(!PUSH.cfg){toast('ولّد مفتاحي الإشعار أولاً');return}
  const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();
  if(s&&s.options&&s.options.applicationServerKey&&pushB64(new Uint8Array(s.options.applicationServerKey))!==PUSH.cfg.pub){await s.unsubscribe();s=null}
  if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushU8(PUSH.cfg.pub)});
  const j=s.toJSON();const {error}=await sb.from('push_subs').upsert({user_id:user.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,dev:pushDev(),fails:0},{onConflict:'endpoint'});if(error)throw error;
  toast('✓ فُعّلت الإشعارات على هذا الجهاز');pushSyncSoon(300)}catch(e){toast('تعذّر التفعيل: '+(e.message||e))}sheetPush()}
async function pushOff(){try{const s=await pushDevSub();if(s){await sb.from('push_subs').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}toast('أُوقفت الإشعارات على هذا الجهاز')}catch(e){toast('تعذّر: '+(e.message||e))}sheetPush()}
async function pushTest(){try{const r=await pushApi('test');toast(r.ok?'✓ أُرسل إشعار تجريبي إلى '+r.ok+(r.ok===1?' جهاز':' أجهزة'):'لم يصل إلى أي جهاز، فعّل الإشعارات على هذا الجهاز أولاً')}catch(e){toast('تعذّر: '+e.message)}}
async function pushSaveCfg(){const C=PUSH.cfg;if(!C)return;const cats={};PUSH_CATS.forEach(([k])=>{const el=$('#pu_'+k);cats[k]=!el||el.checked});
 const q={on:!!($('#pu_q')&&$('#pu_q').checked),s:+($('#pu_qs')||{}).value||22,e:+($('#pu_qe')||{}).value||7};const lec=+($('#pu_lec')||{}).value||30,det=!!($('#pu_det')&&$('#pu_det').checked);
 const {error}=await sb.from('push_cfg').update({cats,quiet:q,lec,det,updated:new Date().toISOString()}).eq('user_id',user.id);if(error){toast('تعذّر الحفظ: '+error.message);return}
 Object.assign(C,{cats,quiet:q,lec,det});toast('✓ حُفظت إعدادات الإشعارات');await pushSync();sheetPush()}
async function pushUpcoming(){try{const {data}=await sb.from('push_queue').select('title,at,cat').is('sent_at',null).gte('at',new Date().toISOString()).order('at').limit(6);PUSH.up=data||[]}catch(e){PUSH.up=[]}}
async function sheetPushOpen(){PUSH.ld=1;PUSH.ldT=Date.now();if(!$('#sheet .hd[data-set=ntf]'))sheetSettings('ntf');
 await pushLoadCfg();PUSH.sub=await pushDevSub();if(PUSH.cfg){await pushCheck();if(PUSH.st&&PUSH.st.match){await pushSync();await pushUpcoming()}}if($('#sheet.on .hd[data-set=ntf]'))sheetSettings('ntf')}
function pushBody(){const C=PUSH.cfg,st=PUSH.st||{},sub=PUSH.sub,perm=window.Notification?Notification.permission:'',ok=pushOK(),ios=pushIOS(),sa=pushStandalone();
 const hrs=v=>Array.from({length:24},(_,h)=>`<option value="${h}" ${+v===h?'selected':''}>${String(h).padStart(2,'0')}:00</option>`).join('');
 const q=(C&&C.quiet)||{on:true,s:22,e:7},cats=(C&&C.cats)||{},ready=!!st.match;
 const s1=!C?`<p class="spnote" style="margin:6px 0">يولّد التطبيق على جهازك مفتاحين: عامّ يُحفظ في حسابك، وخاص تضيفه أنت بنفسك في أسرار الخادم، فلا يمرّ بالمحادثة ولا يُخزَّن في قاعدة البيانات.</p><button class="btn w" data-act="push_gen">🔑 ولّد مفتاحي الإشعار</button>`
  :ready?`<div class="kv"><span>الحالة</span><span style="color:#10b981">جاهز ✓</span></div>`
  :PUSH.priv?`<p class="spnote" style="margin:6px 0">هذا مفتاحك الخاص، ويظهر الآن فقط:</p><textarea class="f" readonly dir="ltr" style="font-family:monospace;font-size:13px;min-height:54px">${esc(PUSH.priv)}</textarea>
   <button class="btn g w" data-act="sh_cp" data-v="${esc(PUSH.priv)}">📋 انسخ المفتاح الخاص</button>
   <ol class="spnote" style="margin:8px 0;padding-inline-start:18px;line-height:2"><li>افتح <a href="${PUSH_SECRETS}" target="_blank" rel="noopener">صفحة أسرار الدوال في Supabase</a>.</li><li>اضغط «Add new secret».</li><li>اكتب الاسم <code dir="ltr">VAPID_PRIVATE_KEY</code> والصق المفتاح في القيمة، ثم احفظ.</li><li>ارجع هنا واضغط «تحقّق».</li></ol>
   <button class="btn w" data-act="push_chk">✓ تحقّق</button>`
  :`<div class="kv"><span>الحالة</span><span style="color:#f59e0b">${st.err?esc(st.err):st.ready?'المفتاح الخاص المضاف لا يطابق المفتاح العام':'بانتظار إضافة المفتاح الخاص في أسرار الخادم'}</span></div>
   <p class="spnote" style="margin:6px 0">إن لم تعد تملك المفتاح الخاص الذي ولّدته، فولّد مفتاحين جديدين واتّبع الخطوات.</p><div class="row" style="gap:8px"><button class="btn" style="flex:1" data-act="push_chk">✓ تحقّق</button><button class="btn g" style="flex:1" data-act="push_gen">🔑 ولّد من جديد</button></div>`;
 const s2=!ok?(ios&&!sa?`<p class="spnote" style="margin:6px 0">على الآيفون تصل الإشعارات إلى التطبيق المضاف إلى الشاشة الرئيسية فقط. افتح الموقع في سفاري، ثم اضغط زر المشاركة ← «إضافة إلى الشاشة الرئيسية»، وافتح التطبيق من أيقونته وعد إلى هنا.</p>`:`<p class="spnote" style="margin:6px 0">هذا المتصفح لا يدعم الإشعارات.</p>`)
  :!ready?`<p class="spnote" style="margin:6px 0">يتاح بعد اكتمال الخطوة الأولى.</p>`
  :sub?`<div class="kv"><span>هذا الجهاز</span><span style="color:#10b981">مفعّل ✓</span></div><div class="kv"><span>الأجهزة المفعّلة</span><span>${st.devices||1}</span></div><div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="flex:2" data-act="push_test">🔔 أرسل إشعاراً تجريبياً</button><button class="btn g" style="flex:1" data-act="push_off">أوقف هنا</button></div>`
  :`${perm==='denied'?`<p class="spnote" style="margin:6px 0;color:#ef4444">الإشعارات ممنوعة لهذا التطبيق. اسمح بها من إعدادات الهاتف ← الإشعارات ← معين المعرفة، ثم عد إلى هنا.</p>`:''}<button class="btn w" data-act="push_on">📲 فعّل الإشعارات على هذا الجهاز</button>${st.devices?`<small class="muted">مفعّلة على ${st.devices} ${st.devices===1?'جهاز آخر':'أجهزة أخرى'}</small>`:''}`;
 const s3=!C?'':`<div class="card"><b>٣. ماذا يصلك</b>
  ${PUSH_CATS.map(([k,n,d])=>`<label class="pchk" style="margin-top:10px;align-items:flex-start"><input type="checkbox" id="pu_${k}" ${cats[k]!==false?'checked':''}> <span><b>${n}</b><br><small class="muted">${d}</small></span></label>`).join('')}
  <label class="l" style="margin-top:12px">التذكير قبل المحاضرة</label><select id="pu_lec" class="f">${[15,30,45,60].map(v=>`<option value="${v}" ${(+C.lec||30)===v?'selected':''}>قبل ${v} دقيقة</option>`).join('')}</select>
  <label class="pchk" style="margin-top:12px"><input type="checkbox" id="pu_q" ${q.on?'checked':''}> ساعات الهدوء: لا إشعار ليلاً، ويصلك المؤجَّل صباحاً</label>
  <div class="row" style="gap:8px;margin-top:6px"><div style="flex:1"><label class="l">من</label><select id="pu_qs" class="f">${hrs(q.s)}</select></div><div style="flex:1"><label class="l">إلى</label><select id="pu_qe" class="f">${hrs(q.e)}</select></div></div>
  <label class="pchk" style="margin-top:12px;align-items:flex-start"><input type="checkbox" id="pu_det" ${C.det?'checked':''}> <span>أظهر اسم الالتزام والمبلغ في إشعارات المالية<br><small class="muted">مغلقة افتراضياً لأن الإدارة المالية مقفلة بالرمز، والإشعار يظهر على شاشة القفل.</small></span></label>
  <button class="btn w" style="margin-top:12px" data-act="push_save">✓ احفظ</button></div>`;
 const up=ready&&PUSH.up&&PUSH.up.length?`<div class="card"><b>⏭ القادم من الإشعارات</b>${PUSH.up.map(x=>`<div class="kv"><span>${esc(x.title)}</span><span><bdi>${new Date(x.at).toLocaleString('ar-AE',{weekday:'short',hour:'numeric',minute:'2-digit'})}</bdi></span></div>`).join('')}<small class="muted">تُجدَّد الجدولة كلما فتحت التطبيق أو غيّرت بياناتك. إشعارات المالية تُجدوَل حين تفتح الإدارة المالية بالرمز.</small></div>`:'';
 return `<div class="card"><b>١. مفتاح الإشعارات (مرة واحدة)</b>${s1}</div>
 <div class="card"><b>٢. هذا الجهاز</b>${s2}</div>${s3}${up}
 <p class="spnote">تصل الإشعارات والتطبيق مغلق، ويفحص الخادم الطابور كل 10 دقائق. إذا اجتمع أكثر من ثلاثة تنبيهات في وقت واحد وصلك إشعار واحد يجمعها.</p>`}
/* الإشعارات قسم مستقل في الإعدادات (v2.31) */
function sheetPush(){if(!PUSH.ld){PUSH.ld=1;sheetPushOpen();return}sheetSettings('ntf')}
function pushSecBody(){if(cloud&&user&&(!PUSH.ld||Date.now()-(PUSH.ldT||0)>60e3))setTimeout(()=>sheetPushOpen(),30);return !cloud||!user?'<div class="card"><div class="spnote">تعمل الإشعارات بعد تسجيل الدخول.</div></div>':PUSH.cfg===undefined?'<div class="emp"><b>…</b></div>':pushBody()}
const pushSecSub=()=>PUSH.cfg===undefined?'إشعارات الهاتف والتطبيق مغلق':!PUSH.cfg?'غير مُعدّة بعد':PUSH.st&&PUSH.st.match?(PUSH.sub?'تعمل على هذا الجهاز':'جاهزة، فعّلها على هذا الجهاز'):'تحتاج إكمال الإعداد';
function pushCard(){if(!cloud||!user)return '';if(!PUSH.chk){PUSH.chk=1;(async()=>{await pushLoadCfg();if(PUSH.cfg)await pushCheck();setTimeout(()=>setRefresh('svc'),60)})()}const ready=PUSH.st&&PUSH.st.match;
 return `<div class="card"><b>📲 إشعارات الهاتف</b><div class="kv" style="margin-top:6px"><span>الحالة</span><span>${PUSH.cfg===undefined?'…':!PUSH.cfg?'غير مُعدّة':ready?'<span style="color:#10b981">تعمل ✓</span>':'تحتاج إكمال الإعداد'}</span></div><button class="btn g w" style="margin-top:8px" data-act="push_open">⚙ إعداد الإشعارات</button></div>`}
Object.assign(A,{push_open:()=>{PUSH.ld=0;sheetPushOpen()},push_gen:()=>pushGen(),push_chk:async()=>{await pushCheck();if(PUSH.st&&PUSH.st.match){PUSH.priv='';toast('✓ المفتاح مطابق، فعّل الإشعارات على جهازك الآن')}else toast(PUSH.st&&PUSH.st.err?'تعذّر: '+PUSH.st.err:'لم يُعثر على مفتاح مطابق بعد');PUSH.sub=await pushDevSub();sheetPush()},
 push_on:()=>pushOn(),push_off:()=>pushOff(),push_test:()=>pushTest(),push_save:()=>pushSaveCfg()});
