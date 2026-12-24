/* مركز التنبيهات (v2.20): كل رسالة يعرضها التطبيق، وكل خطأ يقع أثناء العمل، تُحفظ هنا مع وقتها ومكانها وتفاصيلها */
const NT_K='ntLog',NT_MAX=150;
const ntGet=()=>{try{return JSON.parse(localStorage.getItem(NT_K)||'[]')}catch(e){return []}};
const ntSet=L=>{try{localStorage.setItem(NT_K,JSON.stringify(L.slice(0,NT_MAX)))}catch(e){}};
const NT_TY={err:['❌','خطأ'],warn:['⚠️','تنبيه'],ok:['✅','تمّ'],info:['ℹ','معلومة']};
function ntType(m){m=String(m||'');if(/تعذّر|تعذر|خطأ|فشل|error|failed|exception|انقطع|ناقص|لا يوجد اتصال|غير صحيح|رفض|مرفوض|لم يُحفظ|لم تُحفظ/i.test(m))return 'err';if(/^✓|^✅|تمّ|تم |حُفظ|حفظت|سُجّل|أُضيف|نُشر|اكتمل/.test(m))return 'ok';if(/⚠|تنبيه|انتبه|اكتب|اختر|حدّد|أدخل/.test(m))return 'warn';return 'info'}
function ntWhere(){const T={home:'الرئيسية',lib:'فوائدي',map:'المكتبات',studio:'الاستوديو',review:'المراجعة',cal:'التقويم',learn:'التعلّم الذاتي',inbox:'الوارد',fin:'الإدارة المالية',uni:'الدراسة الجامعية'};let w=T[S&&S.tab]||(S&&S.tab)||'';
 try{if(S.tab==='fin'&&FIN.sec)w+=' › '+FIN.sec;if(S.tab==='uni'&&S.uniSec)w+=' › '+S.uniSec;if(S.tab==='studio'&&S.stSec)w+=' › '+S.stSec;if(S.tab==='learn'&&S.lnSec)w+=' › '+S.lnSec}catch(e){}
 const sh=document.getElementById('sheet');if(sh&&sh.classList.contains('on')){const h=sh.querySelector('.hd h2');if(h)w+=' › نافذة «'+h.textContent.trim().slice(0,60)+'»'}return w}
function ntAdd(m,ty,det){m=String(m||'').trim();if(!m)return;const L=ntGet(),now=Date.now();ty=ty||ntType(m);
 if(!det&&NT_CTX&&now-NT_CTX.t<8000){det=NT_CTX.d;NT_CTX=null}
 const f=L[0];if(f&&f.m===m&&now-f.t<6000){f.n=(f.n||1)+1;f.t=now;f.r=(ty==='ok'||ty==='info')?1:0;if(det&&!f.d)f.d=det}else L.unshift({id:now.toString(36)+Math.random().toString(36).slice(2,5),t:now,m,ty,w:ntWhere(),go:ntGoOf(),d:det||'',r:(ty==='ok'||ty==='info')?1:0});ntSet(L);ntBadge()}
const NT_SEEN='ntSeen';
function ntSeenGet(){try{return new Set(JSON.parse(localStorage.getItem(NT_SEEN)||'[]'))}catch(e){return new Set()}}
function ntSeenSet(S2){try{localStorage.setItem(NT_SEEN,JSON.stringify([...S2].slice(-300)))}catch(e){}}
function ntDueAll(){const Z=ntDzGet(),now=Date.now();return (typeof ntDue==='function'?ntDue():[]).filter(x=>!(Z[x.k]>now))}
function ntBadge(){const L=ntGet().filter(x=>!x.r&&!(x.snz>Date.now())),seen=ntSeenGet(),D=ntDueAll().filter(x=>!seen.has(x.k)),n=L.length+D.length,er=L.some(x=>x.ty==='err')||D.some(x=>x.ty==='err');document.querySelectorAll('.nbell .nb').forEach(b=>{b.textContent=n>99?'99+':n;b.hidden=!n;b.classList.toggle('er',er)})}
{const _t=toast;toast=function(m){_t(m);try{ntAdd(m)}catch(e){}}}
window.addEventListener('error',e=>{try{if(!e||!e.message||/ResizeObserver|Script error/i.test(e.message))return;ntAdd('خطأ برمجي: '+e.message,'err',[(e.filename||'').split('/').pop()+(e.lineno?':'+e.lineno:''),e.error&&e.error.stack?String(e.error.stack).split('\n').slice(0,4).join('\n'):''].filter(Boolean).join('\n'))}catch(x){}});
window.addEventListener('unhandledrejection',e=>{try{const r=e&&e.reason;const m=r&&(r.message||String(r))||'';if(!m||/AbortError|The user aborted|NotAllowedError/i.test(m))return;ntAdd('عملية لم تكتمل: '+m,'err',r&&r.stack?String(r.stack).split('\n').slice(0,4).join('\n'):'')}catch(x){}});
const ntAgo=t=>{const s=Math.round((Date.now()-t)/1000);if(s<60)return 'الآن';const m=Math.round(s/60);if(m<60)return 'منذ '+m+' د';const h=Math.round(m/60);if(h<24)return 'منذ '+h+' س';return new Date(t).toLocaleDateString('ar-AE',{day:'numeric',month:'short'})+' '+new Date(t).toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'})};
function sheetNt(f){const now=Date.now();let all=ntGet();const old=all.length;all=all.filter(x=>!(x.r&&x.ty!=='err'&&now-x.t>30*DAY));if(all.length!==old)ntSet(all);const ALL0=all;all=all.filter(x=>!(x.snz>now));
 const D=ntDueAll();if(f===undefined||!S.ntSnap){const sn=ntSeenGet();S.ntSnap={l:new Set(all.filter(x=>!x.r).map(x=>x.id)),d:new Set(D.filter(x=>!sn.has(x.k)).map(x=>x.k))}}
 const SN=S.ntSnap,seen={has:k=>!SN.d.has(k)},nNew=D.filter(x=>SN.d.has(x.k)).length,uNew=all.filter(x=>SN.l.has(x.id)).length,isNew=x=>SN.l.has(x.id);
 if(f===undefined)f=(nNew||(!uNew&&D.length))?'fu':'';S.ntF=f;
 const L=f==='fu'?[]:f?all.filter(x=>f==='err'?x.ty==='err':x.ty!=='err'):all;const ne=all.filter(x=>x.ty==='err').length;
 const chip=(k,lab,n,nw)=>`<button type="button" class="chip ${f===k?'on':''}" data-act="nt_f" data-f="${k}">${lab} ${n}${nw?'<i class="ntdot"></i>':''}</button>`;
 openSheet(`<div class="hd"><h2>🔔 التنبيهات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="chips">${chip('fu','📌 للمتابعة',D.length,nNew)}${chip('','الكل',all.length,uNew)}${chip('err','❌ الأخطاء',ne,all.some(x=>isNew(x)&&x.ty==='err'))}${chip('ops','العمليات والرسائل',all.length-ne,all.some(x=>isNew(x)&&x.ty!=='err'))}</div>
 ${f==='fu'?(D.length?ntDueHtml(D,seen).replace(/data-act="nt_go"/g,'data-act="nt_dk"')+`<button class="btn g w" style="margin-top:10px" data-act="nt_dhide">🙈 أخفِ بنود المتابعة أسبوعاً</button>`:`<div class="emp" style="padding:30px 10px"><div class="emi">📌</div><b>لا شيء للمتابعة</b><p>هنا تظهر مطالب المشرف القريبة أو المتأخرة، وما تنتظر ملاحظاته عليه، وطول الانقطاع عن التواصل.</p></div>`)
 :L.length?`<div class="card ntl">${L.map(x=>`<div class="ntr ${x.ty} ${isNew(x)?'new':'rd'}"><span class="nti">${(NT_TY[x.ty]||NT_TY.info)[0]}</span><span class="ntt" data-act="nt_one" data-id="${x.id}"><b>${isNew(x)?'<i class="ntnew">جديد</i> ':''}${esc(x.m)}${x.n>1?` <small>×${x.n}</small>`:''}</b><small>${ntAgo(x.t)}${x.w?' · '+esc(x.w):''}</small><small class="ntmore">افتح للخيارات ›</small></span><button class="ib" data-act="nt_cp" data-id="${x.id}" aria-label="نسخ">${ic('copy')}</button></div>`).join('')}</div>`:`<div class="emp" style="padding:30px 10px"><div class="emi">🔔</div><b>لا تنبيهات</b><p>ستجد هنا كل رسالة يعرضها التطبيق وكل خطأ يقع أثناء العمل، مع وقته ومكانه.</p></div>`}
 ${f!=='fu'&&all.length?`<div class="row" style="gap:8px;margin-top:10px"><button class="btn" style="flex:2" data-act="nt_cpall">📋 انسخ ${f==='err'||ne?'الأخطاء':'التنبيهات'} لإرسالها</button><button class="btn g" style="flex:1" data-act="nt_clr">🗑 مسح الكل</button></div>`:''}
 <p class="spnote">${f==='fu'?'تبقى بنود المتابعة هنا حتى تُنجزها، ويختفي رقمها من الجرس بمجرد اطلاعك عليها، ثم يعود الجرس يذكّرك بها مرة كل أسبوع ما دامت قائمة.':'يُنبّهك رقم الجرس بالأخطاء والتحذيرات وبنود المتابعة فقط، أما رسائل نجاح العمليات فتُسجَّل هنا بهدوء. وتُعلَّم التنبيهات مقروءةً بمجرد فتح هذه النافذة فيختفي رقمها من الجرس، وتبقى ظاهرة بلون أخف. تُحذف المقروءة تلقائياً بعد 30 يوماً، وتبقى الأخطاء حتى تمسحها. تُحفظ على هذا الجهاز فقط، آخر '+NT_MAX+' تنبيهاً.'}</p><button class="btn g w" style="margin-top:8px" data-act="push_open">📲 إشعارات الهاتف</button>`);
 ntSeenSet(new Set(D.map(x=>x.k)));ntSet(ALL0.map(x=>{if(!(x.snz>now)){x.r=1;delete x.snz}return x}));ntBadge()}
const ntTxt=x=>`[${new Date(x.t).toLocaleString('ar-AE')}] ${(NT_TY[x.ty]||NT_TY.info)[1]}: ${x.m}${x.n>1?' (×'+x.n+')':''}\nالمكان: ${x.w||'—'}${x.d?'\nالتفاصيل: '+x.d:''}\nالإصدار: ${typeof APP_VER!=='undefined'?APP_VER:''}`;
Object.assign(A,{
 ntc:()=>{S.ntSnap=null;sheetNt()},
 nt_f:d=>sheetNt(d.f||''),
 nt_cp:async d=>{const x=ntGet().find(y=>y.id===d.id);if(!x)return;try{await navigator.clipboard.writeText(ntTxt(x));_ntToast('✓ نُسخ التنبيه')}catch(e){_ntToast('تعذّر النسخ')}},
 nt_cpall:async()=>{const all=ntGet(),E=all.filter(x=>x.ty==='err');const L=(S.ntF==='ops'?all.filter(x=>x.ty!=='err'):E.length&&S.ntF!==''?E:(E.length?E:all)).slice(0,30);try{await navigator.clipboard.writeText('تنبيهات معين المعرفة\n\n'+L.map(ntTxt).join('\n\n'));_ntToast('✓ نُسخت، الصقها في المحادثة')}catch(e){_ntToast('تعذّر النسخ')}},
 nt_clr:()=>{if(!confirm('مسح كل التنبيهات من هذا الجهاز؟'))return;ntSet([]);sheetNt('')}});
/* رسالة لا تُسجَّل في التنبيهات (لعمليات مركز التنبيهات نفسه) */
function _ntToast(m){const e=$('#toast');if(!e)return;e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}

/* بطاقة التنبيه الواحد وخياراته (v2.42): اذهب إلى مكانه، تمّ واحذفه، ذكّرني لاحقاً */
function ntGoOf(){try{return {tab:S.tab,fs:S.tab==='fin'&&typeof FIN!=='undefined'?FIN.sec||'':'',us:S.uniSec||'',ss:S.stSec||'',ls:S.lnSec||''}}catch(e){return null}}
const NT_DZ='ntDueSnz';
function ntDzGet(){try{return JSON.parse(localStorage.getItem(NT_DZ)||'{}')}catch(e){return {}}}
function ntDzSet(Z){const now=Date.now();Object.keys(Z).forEach(k=>{if(!(Z[k]>now))delete Z[k]});try{localStorage.setItem(NT_DZ,JSON.stringify(Z))}catch(e){}}
function ntLater(){const d=new Date(),t9=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,9,0,0).getTime(),e8=new Date(d.getFullYear(),d.getMonth(),d.getDate(),20,0,0).getTime();
 const L=[[Date.now()+36e5,'بعد ساعة'],[Date.now()+3*36e5,'بعد 3 ساعات']];if(e8-Date.now()>36e5*1.5)L.push([e8,'الليلة 8 م']);L.push([t9,'غداً 9 ص'],[Date.now()+7*864e5,'بعد أسبوع']);return L}
function ntLaterChips(act,key){return `<div class="chips" style="margin-top:6px">${ntLater().map(([t,l])=>`<button type="button" class="chip" data-act="${act}" data-id="${esc(key)}" data-t="${t}">${l}</button>`).join('')}</div>`}
function ntGoTo(g){if(!g||!g.tab)return;closeSheet();S.tab=g.tab;try{if(g.tab==='fin'&&g.fs)FIN.sec=g.fs;if(g.tab==='uni'&&g.us)S.uniSec=g.us;if(g.tab==='studio'&&g.ss)S.stSec=g.ss;if(g.tab==='learn'&&g.ls)S.lnSec=g.ls}catch(e){}render();window.scrollTo(0,0)}
const NT_TAB={home:'الرئيسية',lib:'فوائدي',map:'المكتبات',studio:'الاستوديو',review:'المراجعة',cal:'التقويم',learn:'التعلّم الذاتي',inbox:'الوارد',fin:'الإدارة المالية',uni:'الدراسة الجامعية'};
function sheetNtOne(id){const x=ntGet().find(y=>y.id===id);if(!x){sheetNt(S.ntF||'');return}const T=NT_TY[x.ty]||NT_TY.info;
 openSheet(`<div class="hd"><button class="ib" data-act="nt_back" aria-label="رجوع">${ic('chev')}</button><h2>${T[0]} ${T[1]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card ntone"><b>${esc(x.m)}${x.n>1?` <small>×${x.n}</small>`:''}</b><small class="muted">${ntAgo(x.t)}${x.w?' · '+esc(x.w):''}</small>${x.d?`<details><summary>التفاصيل والمسار</summary><pre dir="auto">${esc(x.d)}</pre></details>`:''}</div>
 ${x.go&&x.go.tab?`<button class="btn w" data-act="nt_goto" data-id="${x.id}">↗ اذهب إلى مكانه${NT_TAB[x.go.tab]?' · '+NT_TAB[x.go.tab]:''}</button>`:''}
 <button class="btn s w" style="margin-top:8px" data-act="nt_done" data-id="${x.id}">✓ تمّ، احذفه من القائمة</button>
 <div class="card" style="margin-top:10px"><b>⏰ ذكّرني لاحقاً</b><small class="muted" style="display:block">يختفي الآن ثم يعود إلى الجرس في الوقت الذي تختاره</small>${ntLaterChips('nt_snz',x.id)}</div>
 <button class="btn g w" style="margin-top:8px" data-act="nt_cp" data-id="${x.id}">📋 انسخه لإرساله</button>`)}
function sheetNtDk(k){const x=(typeof ntDue==='function'?ntDue():[]).find(y=>y.k===k);if(!x){sheetNt('fu');return}
 openSheet(`<div class="hd"><button class="ib" data-act="nt_back" aria-label="رجوع">${ic('chev')}</button><h2>📌 للمتابعة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card ntone"><b>${x.e} ${esc(x.t)}</b><small class="muted">${esc(x.s||'')}</small></div>
 <button class="btn w" data-act="nt_go" data-p="${esc(x.p||'')}">↗ افتح مكانه لإنجازه أو تسجيله</button>
 <button class="btn s w" style="margin-top:8px" data-act="nt_dok" data-id="${esc(k)}">✓ اطّلعت، أخفِه</button>
 <div class="card" style="margin-top:10px"><b>⏰ ذكّرني لاحقاً</b>${ntLaterChips('nt_dsnz',k)}</div>
 <p class="spnote">يعود البند وحده إن بقي قائماً حتى الموعد الذي تختاره أو تغيّرت حالته.</p>`)}
let NT_WAKE=0;function ntWake(){try{const now=Date.now(),L=ntGet().filter(x=>x.snz&&x.snz<=now&&x.snz>NT_WAKE);NT_WAKE=now;ntBadge();if(L.length){const m='🔔 تذكير: '+L[0].m+(L.length>1?' (+'+(L.length-1)+')':'');_ntToast(m);if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.showNotification('🔔 معين المعرفة',{body:L[0].m,icon:'icon-192.png',tag:'ntsnz'})).catch(()=>{})}}catch(e){}}
NT_WAKE=Date.now();setInterval(ntWake,60000);
Object.assign(A,{
 nt_one:d=>sheetNtOne(d.id),
 nt_dk:d=>sheetNtDk(d.id||''),
 nt_back:()=>sheetNt(S.ntF===undefined?'':S.ntF),
 nt_goto:d=>{const x=ntGet().find(y=>y.id===d.id);if(x){x.r=1;ntSet(ntGet().map(y=>y.id===x.id?x:y));ntGoTo(x.go)}},
 nt_done:d=>{ntSet(ntGet().filter(y=>y.id!==d.id));ntBadge();_ntToast('✓ حُذف التنبيه');sheetNt(S.ntF||'')},
 nt_snz:d=>{const t=+d.t;ntSet(ntGet().map(y=>y.id===d.id?Object.assign(y,{snz:t,r:0}):y));ntBadge();_ntToast('⏰ سأذكّرك '+ntAgoF(t));sheetNt(S.ntF||'')},
 nt_dok:d=>{const Z=ntDzGet();Z[d.id]=Date.now()+30*864e5;ntDzSet(Z);ntBadge();_ntToast('✓ أُخفي البند');sheetNt('fu')},
 nt_dsnz:d=>{const Z=ntDzGet();Z[d.id]=+d.t;ntDzSet(Z);ntBadge();_ntToast('⏰ سأذكّرك '+ntAgoF(+d.t));sheetNt('fu')},
 nt_dhide:()=>{const Z=ntDzGet(),t=Date.now()+7*864e5;ntDueAll().forEach(x=>Z[x.k]=t);ntDzSet(Z);ntBadge();_ntToast('🙈 أُخفيت بنود المتابعة أسبوعاً');sheetNt('')}});
function ntAgoF(t){const d=new Date(t),tod=new Date().toDateString()===d.toDateString();return (tod?'اليوم ':d.toLocaleDateString('ar-AE',{weekday:'long'})+' ')+d.toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'})}
