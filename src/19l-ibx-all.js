/* 2.63: الوارد الموحّد (اختار يحيى «أ» في 25 ديسمبر 2026).
   - كل الأقسام ترسل تنبيهاتها إلى الوارد بدرجة: عاجل (1–2)، ثم اليوم، ثم للمراجعة.
   - مربع الرئيسية: أهم 3، والرقم مقسوم «عاجل · للمراجعة» بدل مجموع واحد.
   - المالية مقفلة: ما دام القفل مغلقاً يظهر سطر عام بعددٍ محفوظ من آخر فتح، بلا مبالغ ولا أسماء.
   - الأقسام تُختار من الإعدادات ← الوارد (PREFS.ibxOff). */
Object.assign(IBX_CAT,{fin:['💰','المالية'],grow:['🌱','النمو الشخصي'],lp:['🎬','برامجي التعليمية'],au:['✍️','التأليف'],sys:['⚙️','التطبيق']});
const IBX_NEW=['fin','grow','lp','au','sys'];
function ibxOff(){return Array.isArray(PREFS.ibxOff)?PREFS.ibxOff:[]}
function ibxFinRows(){const R=[];
 if(typeof FIN!=='undefined'&&FIN.loaded&&VAULT.open){let att=0,pay=0,sal=false;
  try{const st=finAttSt(),now=Date.now();if(!(st.until&&now<st.until)){const D=new Set(st.gone||[]);att=finAttRows().filter(r=>!D.has(r.k)).length}}catch(e){}
  try{sal=finSalVirt()}catch(e){}try{pay=finPayL().me.length}catch(e){}
  if(att)R.push({cat:'fin',pri:1,ic:'⚠️',lab:'يحتاج انتباهك في المالية',v:att,act:'ibx_go',k:'fin'});
  if(sal)R.push({cat:'fin',pri:2,ic:'🔋',lab:'أكّد نزول الراتب',v:null,act:'ibx_go',k:'fin'});
  if(pay)R.push({cat:'fin',pri:2,ic:'✋',lab:'دفعات الراتب الباقية',v:pay,act:'ibx_fpay',k:''});
  try{localStorage.setItem('ibxFin',JSON.stringify({n:att+pay+(sal?1:0),t:Date.now()}))}catch(e){}
  return R}
 let c=null;try{c=JSON.parse(localStorage.getItem('ibxFin')||'null')}catch(e){}
 if(c&&c.n>0&&Date.now()-c.t<3*DAY)R.push({cat:'fin',pri:1,ic:'🔒',lab:'المالية: أمور تحتاج انتباهك',v:c.n,act:'ibx_go',k:'fin'});
 return R}
function ibxMoreRows(){const R=[],now=Date.now(),h=new Date().getHours();
 try{R.push(...ibxFinRows())}catch(e){}
 try{if(PREFS.grow){const P=grDayPct(now);const ev=+((grSt().cfg||{}).evH)||21;if(P&&P.n&&P.k<P.n&&h>=Math.max(12,ev-3))R.push({cat:'grow',pri:3,ic:'🧭',lab:'محاسبة اليوم: باقٍ '+(P.n-P.k)+' من '+P.n,v:null,act:'ibx_go',k:'grow'})}}catch(e){}
 try{const nw=lpProgs().reduce((s,p)=>s+(p.lp.nw&&p.lp.nw.c||0),0);if(nw)R.push({cat:'lp',pri:3,ic:'🆕',lab:'حلقات جديدة في برامجك',v:nw,act:'ibx_go',k:'lp'});
  const L=lpIncomplete();if(L.length&&lpRemCfg().on!==false)R.push({cat:'lp',pri:4,ic:'📌',lab:'تابع ما بدأته',v:L.length,act:'ibx_go',k:'lp'})}catch(e){}
 try{const W=auW();if(W.on){const x=W.log[ymd(now)],[hh]=String(W.hm).split(':').map(Number);if(!(x&&(x.w||x.m))&&h>=(hh||0))R.push({cat:'au',pri:3,ic:'✍️',lab:'جلسة الكتابة اليوم',v:null,act:'ibx_go',k:'auth'})}}catch(e){}
 try{if(usageWarn())R.push({cat:'sys',pri:2,ic:'📊',lab:'الاستهلاك قارب حد الخطة المجانية',v:null,act:'ibx_set',k:'use'})}catch(e){}
 return R}
{const _r=ibxRows;ibxRows=function(){const off=new Set(ibxOff());let R=[];try{R=_r()}catch(e){}try{R=R.concat(ibxMoreRows())}catch(e){}return R.filter(r=>!off.has(r.cat)).sort((a,b)=>a.pri-b.pri)}}
function ibxNums(R){const u=R.filter(r=>r.pri<=2).length,rv=R.filter(r=>r.pri>2).reduce((s,r)=>s+(r.v||1),0);return {u,rv}}

/* مربع الرئيسية */
inboxHTML=function(){if(!S.items.length)return '';const R=ibxRows(),{u,rv}=ibxNums(R);
 return `<div class="ibx ${R.length?'on':''}"><div class="ibh" data-act="inbox_pg" data-k=""><i class="ibd ${u?'urg':''}"></i>الوارد${u?`<b class="ibn ibu">${u}</b><small>عاجل</small>`:''}${rv?`<small class="ibrv">${u?'· ':''}${rv} للمراجعة</small>`:''}<span class="ibmore">الوارد كله ›</span></div>
 ${R.slice(0,3).map(r=>`<div class="ibr ${r.pri<=2?'ibup':''}" data-act="${r.act}" data-k="${r.k}"><span>${r.ic===IBX_CAT[r.cat][0]?'':`<i class="ibt">${IBX_CAT[r.cat][0]}</i>`}${r.ic} ${esc(r.lab)}</span><span class="ibv">${r.btn||''}${r.v!=null?`<b>${r.v}</b>`:''}</span></div>`).join('')}</div>`};

/* صفحة الوارد: الأقسام الجديدة، ورقم الكل مقسوم */
{const _v=vInbox;vInbox=function(){let html=_v();const k=S.ibx||'',R=ibxRows(),off=new Set(ibxOff());
 const ex=IBX_NEW.filter(c=>!off.has(c)&&(!k||k===c)).map(c=>{const L=R.filter(r=>r.cat===c);if(!L.length)return '';return `<div class="sec"><span>${IBX_CAT[c][0]} ${IBX_CAT[c][1]}</span></div><div class="card ibxl">${L.map(r=>`<div class="tkr ibr2 ${r.pri<=2?'ibup':''}" data-act="${r.act}" data-k="${r.k}"><div class="tkm"><b>${r.ic} ${esc(r.lab)}</b></div><span class="ibv">${r.btn||''}${r.v!=null?`<b>${r.v}</b>`:''}<i>›</i></span></div>`).join('')}</div>`}).join('');
 /* شرائح الأقسام: تُخفى الأقسام المطفأة */
 const t=document.createElement('template');t.innerHTML=html;t.content.querySelectorAll('[data-act=ibx_tab]').forEach(ch=>{const c=ch.dataset.k;if(c&&(off.has(c)||(/\s0$/.test(ch.textContent.trim())&&c!==k))){ch.remove();return}if(!c){const {u,rv}=ibxNums(R);ch.textContent='الكل'+(u?' · '+u+' عاجل':'')+(rv?' · '+rv:'')}});
 if(IBX_NEW.includes(k)){const lb=t.content.querySelector('.lbk'),nb=t.content.querySelector('.nbs');const keep=(lb?lb.outerHTML:'')+(nb?nb.outerHTML:'');return keep+(ex||'<div class="empty">لا شيء ينتظرك هنا الآن ✓</div>')}
 html=t.innerHTML;if(!ex)return html;const e=html.indexOf('<div class="empty">لا شيء ينتظرك هنا الآن');if(e>=0)return html.slice(0,e)+ex;
 /* العاجل من الأقسام الجديدة يُقدَّم على غيره */
 const nb=html.indexOf('</div>',html.indexOf('class="scroll nbs"'));return R.some(r=>IBX_NEW.includes(r.cat)&&r.pri<=2)&&nb>0?html.slice(0,nb+6)+ex+html.slice(nb+6):html+ex}}

/* الإعدادات ← الوارد */
{const i=SET_SECS.findIndex(x=>x[0]==='ntf');SET_SECS.splice(i<0?SET_SECS.length:i+1,0,['ibxset','📥','الوارد',()=>{const n=Object.keys(IBX_CAT).length-ibxOff().filter(c=>IBX_CAT[c]).length;return n+' من '+Object.keys(IBX_CAT).length+' أقسام تُعرض فيه'},'sys'])}
{const _b=setSecBody;setSecBody=function(k){if(k!=='ibxset')return _b(k);const off=new Set(ibxOff());
 return `<div class="card"><b>📥 ما يظهر في الوارد</b><div class="muted" style="font-size:13px;margin:4px 0 10px">الوارد في الرئيسية يجمع أهم التنبيهات من الأقسام التي تختارها، والعاجل أولاً. المالية لا تُظهر مبلغاً ولا اسماً ما دام قفلها مغلقاً.</div><div class="chips">${Object.entries(IBX_CAT).map(([c,[e,n]])=>`<button type="button" class="chip ${off.has(c)?'':'on'}" data-act="ibx_cat_tg" data-k="${c}">${e} ${n}</button>`).join('')}</div></div>`}}

Object.assign(A,{
 ibx_go:d=>{const g=d.k||'';if(g==='fin'){A.tab({t:'fin'});return}pushGo('/?go='+g)},
 ibx_fpay:()=>{A.tab({t:'fin'});setTimeout(()=>{try{if(FIN.loaded)sheetFinPay()}catch(e){}},400)},
 ibx_set:d=>sheetSettings(d.k||''),
 ibx_cat_tg:async d=>{const s=new Set(ibxOff());if(s.has(d.k))s.delete(d.k);else s.add(d.k);PREFS.ibxOff=[...s];await prefsSave();setRefresh('ibxset');render()}});
