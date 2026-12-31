/* ——— 3.24: الفئات العمرية السبع (قرار يحيى 30 ديسمبر 2026، «سجل الجسر بين معين وغراس» غ1-19): فئة أو أكثر، و«عام» لما يصلح للجميع، والتصفية بأي فئة ———
   تُحفظ كل فئة وسماً مستقلاً («العمر: من 3 حتى 6»)، والأضيق منها في وسم «التحديد الأدق: …»، و«عام» بصيغته المحفوظة «كل الأعمار».
   والقيم القديمة («4-6» و«13 فأكثر») في المسودات تُحوَّل إلى فئتها. وحدّا البلوغ والرشد تقريبيان لهذا التحويل وحده. */
const AGE_ALL='كل الأعمار',AGES=[['من قبل الزواج إلى الحمل (للوالدين)','',-1,-1],['من الحمل إلى الولادة','',-1,-1],['من 0 حتى 2','',0,2],['من 3 حتى 6','',3,6],['من 7 حتى 10','',7,10],['من 11 حتى البلوغ','',11,14],['من البلوغ حتى الرشد','',15,99],[AGE_ALL,'عام',-1,-1]].map(a=>[a[0],a[1]||a[0],a[2],a[3]]),AGE_RX=/(?:^|[،,])\s*العمر\s*:\s*([^،,]+)/g,AGE_FX=/(?:^|[،,])\s*التحديد الأدق\s*:\s*([^،,]+)/;
/* اسمان سابقان (3.24 و3.25)، بدّلهما يحيى في 31 ديسمبر، ويبقيان مفهومين */
const AGE_OLD={'من الولادة إلى الفطام':'من 0 حتى 2','من الولادة حتى الفطام':'من 0 حتى 2','من 2 حتى 6':'من 3 حتى 6'};
const ageN=k=>(AGES.find(a=>a[0]===k)||[k,k])[1];
/* من قيمة واحدة أو من وسوم الفائدة كلها إلى الفئات */
function ageOf(t){t=arDig(String(t||''));const V=/العمر\s*:/.test(t)?[...t.matchAll(AGE_RX)].map(m=>m[1]):t.split(/[،,]/),S0=new Set();
 V.forEach(v=>{v=v.trim();if(!v)return;if(/^(عام|عامة|كل الأعمار|جميع الأعمار|للجميع|الجميع)$/.test(v)){S0.add(AGE_ALL);return}
  v=v.replace(/\s+/g,' ');v=AGE_OLD[v]||v;const x=AGES.find(a=>a[0]===v);if(x){S0.add(x[0]);return}
  let m=v.match(/(\d+)\s*(?:-|–|—|إلى|حتى)\s*(\d+)/),lo,hi;if(m){lo=+m[1];hi=+m[2]}else if(m=v.match(/(\d+)\s*(فأكثر|فما فوق|\+)?/)){lo=+m[1];hi=m[2]?99:lo}else return;
  AGES.forEach(a=>{if(a[3]>=0&&a[2]<=hi&&a[3]>=lo)S0.add(a[0])})});return AGES.map(a=>a[0]).filter(k=>S0.has(k))}
const ageFine=t=>(String(t||'').match(AGE_FX)||[])[1]?.trim()||'',ageFx=v=>String(v||'').replace(/[،,]+/g,'؛').replace(/\s+/g,' ').trim();
/* وسوم الفائدة بلا وسوم العمر المفهومة، ثم الفئات المختارة. وما لا يُفهم من صيغ العمر يبقى كما كُتب */
const agesI=i=>/العمر/.test(i.tags||'')?ageOf(i.tags):[];
/* ما يصلح للجميع يظهر مع كل فئة، واختيار «عام» يعرضه وحده */
const ageHit=(i,k)=>{const A0=agesI(i);return A0.includes(k)||(k!==AGE_ALL&&A0.includes(AGE_ALL))};
function ageBox(id,on,fine){return `<div class="agbx"><label class="l">العمر <small class="muted">(فئة أو أكثر)</small></label><input type="hidden" id="${id}" value="${esc(on.join('، '))}"><div class="chips tkag">${AGES.map(a=>`<button type="button" class="chip ${on.includes(a[0])?'on':''}" data-act="age_tg" data-for="${id}" data-v="${a[0]}" aria-pressed="${on.includes(a[0])}">${a[1]}</button>`).join('')}</div>${fine==null?'':`<label class="l" for="${id}f">التحديد الأدق <small class="muted">(اختياري)</small></label><input id="${id}f" class="f" value="${esc(fine)}" placeholder="مثل: 4 إلى 6">`}</div>`}
function ageFlt(L){const c={};L.forEach(i=>AGES.forEach(a=>{if(ageHit(i,a[0]))c[a[0]]=(c[a[0]]||0)+1}));if(!Object.keys(c).length&&!S.ageF)return '';
 return `<div class="sec"><span>العمر</span></div><div class="chips"><button type="button" class="chip ${!S.ageF?'on':''}" data-act="flt_set" data-k="age" data-v="">الكل</button>${AGES.map(a=>`<button type="button" class="chip ${S.ageF===a[0]?'on':''}" data-act="flt_set" data-k="age" data-v="${a[0]}">${a[1]} <small>${c[a[0]]||0}</small></button>`).join('')}</div>${c[AGE_ALL]?'<small class="muted">كل فئة معها ما وُسم بـ«عام».</small>':''}`}
/* في بطاقة الفائدة: الفئات تُكتب في خانة الوسوم نفسها */
const ageOnRx=/العمر\s*:|غراس|غِراس|تربية|التربوي|الأبناء|الأطفال|الطفل/;
let AGE_PRJ='';
function ageCap(){const t=$('#c_tags');if(!t)return;const g=k=>($('#'+k)||{}).value||'',on=ageOnRx.test([t.value,g('c_notebook'),g('c_topic'),AGE_PRJ].join('،')),b=$('#c_age')&&$('#c_age').closest('.agbx');if(!on){if(b)b.remove();return}const h=ageBox('c_age',/العمر/.test(t.value)?ageOf(t.value):[],ageFine(t.value));if(b)b.outerHTML=h;else t.insertAdjacentHTML('afterend',h);const fx=$('#c_agef');if(fx)fx.addEventListener('input',()=>{const v=ageFx(fx.value);t.value=t.value.split(/[،,]/).map(x=>x.trim()).filter(x=>x&&!/^التحديد الأدق\s*:/.test(x)).concat(v?['التحديد الأدق: '+v]:[]).join('، ')})}
function ageTags(tags,on){const T=String(tags||'').split(/[،,]/).map(x=>x.trim()).filter(x=>x&&!(/^العمر\s*:/.test(x)&&ageOf(x).length));return T.concat(on.map(a=>'العمر: '+a)).join('، ')}
{const f=sheetCapture;sheetCapture=function(id){const r=f.apply(this,arguments);try{const i=id&&S.items.find(x=>x.id===id);AGE_PRJ=i&&natOf(i)!=='task'?prjOfItem(i).map(x=>x.p.p).join('،'):'';if(!(i&&natOf(i)==='task')){ageCap();['c_tags','c_notebook','c_topic'].forEach(k=>{const e=$('#'+k);if(e)e.addEventListener('change',ageCap)})}}catch(e){}return r}}
Object.assign(A,{flt_age:d=>{S.ageF=d.v||'';render()},pr_age:d=>{S.prAge=S.prAge===d.v?'':d.v;S.prAgeN=0;render()},pr_agem:()=>{S.prAgeN=1;render()},
 age_tg:d=>{const e=document.getElementById(d.for);if(!e)return;let L=ageOf(e.value);L=L.includes(d.v)?L.filter(x=>x!==d.v):d.v===AGE_ALL?[AGE_ALL]:L.filter(x=>x!==AGE_ALL).concat(d.v);L=ageOf(L.join('،'));e.value=L.join('، ');
  e.closest('.agbx').querySelectorAll('.chip').forEach(c=>{const o=L.includes(c.dataset.v);c.classList.toggle('on',o);c.setAttribute('aria-pressed',o)});
  if(d.for==='c_age'){const t=$('#c_tags');if(t){t.value=ageTags(t.value,L);t.dispatchEvent(new Event('input',{bubbles:true}))}}else e.dispatchEvent(new Event('input',{bubbles:true}))}});
/* في المهمة: فئات العمر التي يبدأ بها التدوين منها (task.ages) */
{const f=tskFields;tskFields=function(t){let h=f.apply(this,arguments);try{t=t||{};const L=ageOf((t.ages||[]).join('،'));h+=`<details class="tked agtk" ${L.length?'open':''}><summary>👶 عمر الفوائد <small>${L.length?esc(L.map(ageN).join('، ')):'لمهام القراءة التربوية'}</small></summary>${ageBox('c_tages',L)}</details>`}catch(e){}return h}}
{const f=readTask;readTask=function(){const t=f.apply(this,arguments),e=$('#c_tages');if(e){const L=ageOf(e.value);if(L.length)t.ages=L;else delete t.ages}return t}}
/* في صفحة مشروع التأليف: المادة بحسب العمر، ومنها المرشّحة عبر الكتب المربوطة */
{const v=vAuth;vAuth=function(){let h=v.apply(this,arguments);try{const pr=AU.k&&auCur();if(!pr)return h;const M=auMat(pr).filter(i=>agesI(i).length);if(!M.length)return h;const c={};M.forEach(i=>AGES.forEach(a=>{if(ageHit(i,a[0]))c[a[0]]=(c[a[0]]||0)+1}));
  const dir=new Set(auSt(pr.k).mat||[]),k=S.prAge||'',L=k?M.filter(i=>ageHit(i,k)):M,N=S.prAgeN?L.length:8;
  h+=`<div class="card prage"><div class="sec"><span>👶 المادة بحسب العمر (${L.length})</span></div><div class="chips">${AGES.map(a=>`<button type="button" class="chip ${k===a[0]?'on':''}" data-act="pr_age" data-v="${a[0]}" aria-pressed="${k===a[0]}">${a[1]} <small>${c[a[0]]||0}</small></button>`).join('')}</div>${L.length?L.slice(0,N).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${esc(i.id)}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(agesI(i).map(ageN).join(' · '))}${dir.has(i.id)?'':' · عبر كتاب، تنتظر اعتمادك'}</small></div></div>`).join(''):'<small class="muted">لا فوائد لهذه الفئة بعد.</small>'}${L.length>N?`<button type="button" class="lnk" data-act="pr_agem">اعرض الكل (${L.length})</button>`:''}</div>`}catch(e){}return h}}
try{HLP.tsk.v=2;HLP.tsk.steps.push(['العمر في التدوين','في مهام التربية اختر فئة أو أكثر من فئات العمر، أو «عام» لما يصلح للجميع. وتصفّي بها من «⚲ تصفية» في المكتبة، ومن «المادة بحسب العمر» في صفحة المشروع.'])}catch(e){}
