/* 2.52: تقييم البرامج والحلقات بالنجوم، وأهمية البرنامج، والتذكير بما لم يكتمل (في الصفحة وبإشعار)
   الأهمية ثلاث درجات (اختيار يحيى)، والتذكير بعد 2 · 4 · 7 أيام بلا تقدّم، والإشعار 8:30 مساءً افتراضياً. */
const LP_IMP={3:['🔥','عالية',2],2:['🔸','متوسطة',4],1:['▫️','منخفضة',7]};
const lpImp=p=>LP_IMP[+p.lp.imp]?+p.lp.imp:2;
const lpDaysAr=d=>d<=0?'اليوم':d===1?'أمس':d===2?'قبل يومين':'قبل '+d+(d<=10?' أيام':' يوماً');
function lpStars(v,act,attrs){v=+v||0;let h='';for(let i=1;i<=5;i++)h+=`<button type="button" class="lpstar ${i<=v?'on':''}" data-act="${act}" ${attrs} data-v="${i}" aria-label="${i} من 5">★</button>`;return `<span class="lpstars" role="group" aria-label="التقييم بالنجوم">${h}</span>`}
const lpStarsMini=v=>v?`<i class="lpsm" aria-label="${v} من 5">${'★'.repeat(v)}<i>${'★'.repeat(5-v)}</i></i>`:'';
function lpLastAct(p){let t=(p.lp.last||{}).t||0;lpEps(p).forEach(e=>{if((e.dt||0)>t)t=e.dt});return t||(+p.created||0)}
function lpIncomplete(now){now=now||Date.now();return lpProgs().filter(p=>{const L=p.lp;if(L.kind==='live'||L.mute)return false;const tot=lpTot(p),dn=lpDone(p);return (dn>0||lpEps(p).some(e=>e.st==='stop'))&&(!tot||dn<tot)})
 .map(p=>{const la=lpLastAct(p)||now,imp=lpImp(p);return {p,imp,la,days:Math.max(0,Math.floor((now-la)/DAY)),iv:LP_IMP[imp][2],nx:lpNextEp(p)}}).sort((a,b)=>b.imp-a.imp||b.days-a.days)}
const lpEpTitle=(p,e)=>e.t||((p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n);
function lpRemCfg(){const R=PREFS.lpRem||{};return {on:R.on!==false,hm:R.hm||'20:30'}}
const lpHmAr=hm=>{const [h,m]=String(hm).split(':').map(Number),h12=((h+11)%12)+1;return h12+':'+String(m||0).padStart(2,'0')+(h<12?' ص':' م')};
/* بطاقة «تابع ما بدأته» */
function lpRemCard(){const L=lpIncomplete();if(!L.length)return '';const R=lpRemCfg();
 return `<div class="card lprem"><div class="grct"><b>📌 تابع ما بدأته <i class="lpnew">${L.length}</i></b><button class="grlnk" data-act="lp_remset">🔔 ${R.on?lpHmAr(R.hm):'الإشعار مطفأ'}</button></div>
 ${L.slice(0,5).map(x=>{const e=x.nx,I=LP_IMP[x.imp],due=x.days>=x.iv;return `<button class="lprr ${due?'due':''}" data-act="${e?'lp_ep':'lp_open'}" data-id="${x.p.id}" ${e?`data-n="${e.n}"`:''}><span class="lpri2" title="أهمية ${I[1]}">${I[0]}</span><span class="grt"><b>${esc(x.p.title)}</b><small>${e?(e.st==='stop'?`⏸ توقفت عند <bdi dir="ltr">${lpT(e.at)}</bdi> من «${esc(lpEpTitle(x.p,e))}»`:`▶ التالي: «${esc(lpEpTitle(x.p,e))}»`):'لم تكمله بعد'}</small><small class="muted">آخر تقدّم ${lpDaysAr(x.days)} · ${lpDone(x.p)} من ${lpTot(x.p)||'؟'}${due?' · حان التذكير':''}</small></span></button>`}).join('')}
 ${L.length>5?`<small class="muted">و${L.length-5===1?'برنامج آخر':L.length-5===2?'برنامجان آخران':(L.length-5)+' برامج أخرى'}.</small>`:''}
 <small class="muted lpremn">الأهم أولاً. يذكّرك الإشعار بالأهمية العالية بعد يومين بلا تقدّم، والمتوسطة بعد 4 أيام، والمنخفضة بعد أسبوع.</small></div>`}
/* ترتيب البرامج داخل التخصص */
const LP_ORD=[['last','الأحدث'],['imp','الأهم'],['rate','الأعلى تقييماً']];
function lpOrdFn(a,b){const o=PREFS.lpOrd||'last',la=x=>((x.lp.last||{}).t||x.created);if(o==='imp')return lpImp(b)-lpImp(a)||la(b)-la(a);if(o==='rate')return (+b.lp.rate||0)-(+a.lp.rate||0)||la(b)-la(a);return la(b)-la(a)}
function lpOrdChips(){const o=PREFS.lpOrd||'last';return `<div class="lpchips lpord"><small class="muted">رتّب:</small>${LP_ORD.map(([k,n])=>`<button class="chip ${o===k?'on':''}" data-act="lp_ord" data-v="${k}">${n}</button>`).join('')}</div>`}
/* صف الأهمية والتقييم في صفحة البرنامج */
function lpMetaRow(p){const L=p.lp,i=lpImp(p),live=L.kind==='live'||lpFin(p);/* الأهمية والتذكير للبرامج الجارية وحدها */
 return `<div class="lpmeta"><div class="lpmr"><span class="muted">التقييم</span>${lpStars(L.rate,'lp_rate',`data-id="${p.id}"`)}</div>
 ${live?'':`<div class="lpmr"><span class="muted">الأهمية</span><span class="lpchips">${[3,2,1].map(k=>`<button class="chip ${i===k?'on':''}" data-act="lp_imp" data-id="${p.id}" data-v="${k}">${LP_IMP[k][0]} ${LP_IMP[k][1]}</button>`).join('')}</span></div>
 <button class="lnk lpmute" data-act="lp_mute" data-id="${p.id}">${L.mute?'🔕 لا يذكّرك به التطبيق · فعّل التذكير':'🔔 يذكّرك به بعد '+(LP_IMP[i][2]===7?'أسبوع':LP_IMP[i][2]===2?'يومين':LP_IMP[i][2]+' أيام')+' بلا تقدّم · أوقفه'}</button>`}</div>`}
/* الحلقة المهمة تتقدّم داخل برنامجها */
{const _n=lpNextEp;lpNextEp=function(p){const E=lpEps(p);return E.find(e=>e.st==='stop'&&e.pin)||E.find(e=>e.st==='stop')||E.find(e=>e.pin&&e.st!=='done')||_n(p)}}
/* الإشعار: واحد في اليوم على الأكثر، يجمع ما حان تذكيره، وأهمه أولاً */
function lpRemPush(out,now){const R=lpRemCfg();if(!R.on)return;const [h,m]=R.hm.split(':').map(Number);
 for(let i=0;i<8;i++){const t=now+i*DAY,at=pushAt(t,h||0,m||0);if(at<now-600e3)continue;const due=lpIncomplete(at).filter(x=>x.days>=x.iv&&x.days%x.iv===0);if(!due.length)continue;
  const x=due[0],e=x.nx,more=due.length-1;out.push({k:'c:lpr:'+grD(t),cat:'study',at,exp:pushAt(t,23,59),t:'📌 تابع «'+x.p.title+'»',b:(e?(e.st==='stop'?'توقفت عند '+lpT(e.at)+' من «'+lpEpTitle(x.p,e)+'»':'التالي: «'+lpEpTitle(x.p,e)+'»'):'لم تكمله بعد')+(more?(more===1?' · وبرنامج آخر ينتظرك':more===2?' · وبرنامجان آخران':' · و'+more+' برامج أخرى'):''),u:'/?go=lp&id='+encodeURIComponent(x.p.id)+(e?'&n='+e.n:'')})}}
{const _ps=pushStudy;pushStudy=function(out,C,now){_ps(out,C,now);try{lpRemPush(out,now)}catch(e){}}}
{const _pg=pushGo;pushGo=function(u){let q=null;try{q=new URL(u,location.href).searchParams}catch(e){}const r=_pg(u);if(q&&q.get('go')==='lp'&&q.get('id')){const id=q.get('id'),n=q.get('n');if(lpGet(id)){S.lpId=id;render();if(n)setTimeout(()=>sheetLpEp(id,+n),350)}}return r}}
/* لصق العناصر في القائمة والبطاقة والصفحة وورقة الحلقة */
{const _l=lpList;lpList=function(){const h=_l(),i=h.indexOf('<div class="lpchips">');return i<0?h:h.slice(0,i)+lpRemCard()+h.slice(i).replace('</div>','</div>'+lpOrdChips())}}
{const _c=lpCard;lpCard=function(p){const L=p.lp,b=(L.kind!=='live'&&lpImp(p)===3?' <i class="lpimp" title="أهمية عالية">🔥</i>':'')+lpStarsMini(+L.rate||0);if(!b)return _c(p);return _c(p).replace('</b><small>',b+'</b><small>')}}
{const _p=lpPage;lpPage=function(p){let h=_p(p);const i=h.indexOf('</small>');if(i>=0)h=h.slice(0,i+8)+lpMetaRow(p)+h.slice(i+8);
 lpEps(p).forEach(e=>{if(!e.pin&&!e.r)return;const k=`data-act="lp_ep" data-id="${p.id}" data-n="${e.n}">`,j=h.indexOf(k);if(j<0)return;const bj=h.indexOf('</b>',j);if(bj<0)return;h=h.slice(0,bj)+(e.pin?' <i class="lppin">📌</i>':'')+(e.r?' '+lpStarsMini(e.r):'')+h.slice(bj)});return h}}
{const _s=sheetLpEp;sheetLpEp=function(pid,n){_s(pid,n);const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n),b=document.querySelector('#sheet .lpstb');if(!e||!b)return;
 b.insertAdjacentHTML('afterend',`<div class="lpeprate"><span class="muted">قيّم الحلقة</span>${lpStars(e.r,'lp_erate',`data-id="${pid}" data-n="${n}"`)}<button type="button" class="chip ${e.pin?'on':''}" data-act="lp_epin" data-id="${pid}" data-n="${n}">📌 بارزة</button></div>`)}}
/* باب في صفحة الإعدادات يفتح الإعداد نفسه */
{const i=SET_SECS.findIndex(x=>x[0]==='study');SET_SECS.splice(i<0?SET_SECS.length:i+1,0,['lpset','🎬','برامجي التعليمية',()=>{const R=lpRemCfg();return 'تذكير «تابع ما بدأته» · '+(R.on?lpHmAr(R.hm):'مطفأ')},'sec'])}
{const _b=setSecBody;setSecBody=function(k){if(k!=='lpset')return _b(k);const R=lpRemCfg();return `<div class="card"><b>📌 تابع ما بدأته</b><div class="muted" style="font-size:14px;line-height:1.8;margin:4px 0 10px">إشعار واحد في اليوم على الأكثر بالبرامج التي بدأتها ولم تكملها، بحسب أهميتها. ${R.on?'الإشعار الساعة '+lpHmAr(R.hm)+'.':'الإشعار مطفأ.'}</div><button class="btn g" data-act="set_go" data-a="lp_remset" data-s="lpset">غيّر الوقت أو أوقفه</button></div>`}}
function sheetLpRem(){const R=lpRemCfg();openSheet(`<div class="hd"><h2>🔔 تذكير «تابع ما بدأته»</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <small class="muted">من فئة «الدراسة والمحاضرات» في إشعارات الهاتف. الأهمية العالية بعد يومين بلا تقدّم، والمتوسطة بعد 4 أيام، والمنخفضة بعد أسبوع، ثم يتكرر بالمدة نفسها ما لم تتقدّم.</small>
 <label class="l">وقت الإشعار</label><input id="lp_remhm" class="f" type="time" dir="ltr" value="${esc(R.hm)}">
 <div class="row" style="gap:6px"><button class="btn ${R.on?'':'g'}" style="flex:1" data-act="lp_remsave" data-on="1">✓ احفظ وفعّل</button><button class="btn g" data-act="lp_remsave" data-on="0">أوقف الإشعار</button></div>`)}
function lpStarsSet(sel,v){document.querySelectorAll(sel).forEach(b=>b.classList.toggle('on',+b.dataset.v<=v))}
Object.assign(A,{
 lp_rate:d=>{const p=lpGet(d.id);if(!p)return;p.lp.rate=+p.lp.rate===+d.v?0:+d.v;save();render()},
 lp_imp:d=>{const p=lpGet(d.id);if(!p)return;p.lp.imp=+d.v;save();render();try{pushSyncSoon()}catch(e){}},
 lp_mute:d=>{const p=lpGet(d.id);if(!p)return;p.lp.mute=!p.lp.mute;if(!p.lp.mute)delete p.lp.mute;save();render();toast(p.lp.mute?'لن يذكّرك التطبيق بهذا البرنامج':'سيذكّرك التطبيق بهذا البرنامج');try{pushSyncSoon()}catch(e){}},
 lp_erate:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;e.r=+e.r===+d.v?0:+d.v;if(!e.r)delete e.r;save();lpStarsSet('#sheet [data-act=lp_erate]',e.r||0)},
 lp_epin:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;e.pin=!e.pin;if(!e.pin)delete e.pin;save();const b=document.querySelector('#sheet [data-act=lp_epin]');if(b)b.classList.toggle('on',!!e.pin);toast(e.pin?'📌 صارت مهمة: تتقدّم على غيرها في هذا البرنامج':'أُزيلت علامة الأهمية')},
 lp_ord:d=>{PREFS.lpOrd=d.v;prefsSave();render()},
 lp_remset:()=>sheetLpRem(),
 lp_remsave:d=>{const v=(($('#lp_remhm')||{}).value||'20:30').slice(0,5);PREFS.lpRem={on:d.on==='1',hm:/^\d\d:\d\d$/.test(v)?v:'20:30'};prefsSave();closeSheet();render();toast(d.on==='1'?'🔔 التذكير الساعة '+lpHmAr(PREFS.lpRem.hm):'أُوقف إشعار «تابع ما بدأته»');try{pushSyncSoon()}catch(e){}}});

/* 2.52: طيّ قائمة الحلقات (الحلقة الحالية وحدها في الأساس)، والتشغيل التلقائي للحلقة التالية */
const lpFoldOn=p=>!(S.lpAll||{})[p.id];
const lpAutoOn=()=>!!PREFS.lpAuto;
function lpEpsHead(p,fold){const E=lpEps(p),dn=lpDone(p);return `<div class="lpepsh"><b>📋 الحلقات <small class="muted">${dn} من ${E.length}${fold?' · تظهر الحالية فقط':''}</small></b><button type="button" class="chip ${lpAutoOn()?'on':''}" data-act="lp_auto" aria-pressed="${lpAutoOn()?'true':'false'}">${lpAutoOn()?'⏭ التشغيل التلقائي: يعمل':'⏭ التشغيل التلقائي: متوقف'}</button></div>`}
function lpEnded(pid,n){const p=lpGet(pid),E=p?lpEps(p):[],i=E.findIndex(x=>+x.n===+n),e=E[i];if(!e)return;
 if(e.st!=='done'){e.st='done';try{const dd=lpDur();if(dd)e.d=Math.round(dd)}catch(x){}e.at=0;e.dt=Date.now();p.lp.last={n:e.n,at:0,t:Date.now()};save()}
 const nx=E.slice(i+1).find(x=>x.st!=='done');
 if(!lpAutoOn()){toast('✓ أتممت «'+lpEpTitle(p,e)+'»'+(nx?' · فعّل «التشغيل التلقائي» ليبدأ ما بعدها وحده':''));return}
 if(!nx){toast('🎉 أتممت آخر حلقة في «'+p.title+'»');return}
 toast('⏭ التالية: «'+lpEpTitle(p,nx)+'»');setTimeout(()=>{const sh=$('#sheet');if(!sh||!document.documentElement.classList.contains('shon'))return;S.lpAutoGo=1;sheetLpEp(pid,nx.n)},1600)}
Object.assign(A,{
 lp_fold:d=>{S.lpAll=S.lpAll||{};S.lpAll[d.id]=!S.lpAll[d.id];render()},
 lp_auto:()=>{PREFS.lpAuto=!PREFS.lpAuto;prefsSave();render();toast(PREFS.lpAuto?'⏭ تبدأ الحلقة التالية وحدها حين تنتهي الحالية':'أُوقف التشغيل التلقائي')}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='lp_shs'){S.lpSh=e.target.value;render()}});
