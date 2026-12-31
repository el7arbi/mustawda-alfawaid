/* v2.79: دمج صفحات «التعلّم الذاتي» (اختيار يحيى أ، 26 ديسمبر): سبع صفحات بدل إحدى عشرة، بلا حذف خدمة ولا مساس بالبيانات.
   1 اللوحة · 2 مراجعة اليوم (طابور واحد: فوائد ثم بطاقات ثم تسميع) · 3 قراءاتي · 4 برامجي التعليمية (والمحاضرات المسجّلة تبويباً)
   5 البطاقات والمحفوظات (تبويبان) · 6 اختبر نفسك (الاختبار الذاتي ومختبر الحالات) · 7 خريطة الإتقان (وتعلّم كيف تتعلّم تبويباً) */
const LN_HUBS=[
 {k:'prog',e:'📚',t:'برامجي التعليمية',m:[['prog','📚','البرامج'],['lect','🎧','محاضراتي المسجّلة']]},
 {k:'cards',e:'🃏',t:'البطاقات والمحفوظات',m:[['cards','🃏','البطاقات'],['memo','📖','المحفوظات']]},
 {k:'quiz',e:'📝',t:'اختبر نفسك',m:[['quiz','📝','الاختبار الذاتي'],['case','⚖️','مختبر الحالات']]},
 {k:'mast',e:'📈',t:'خريطة الإتقان',m:[['mast','📈','خريطة الإتقان'],['lsci','🧠','تعلّم كيف تتعلّم']]}];
const lnHubOf=k=>LN_HUBS.find(h=>h.m.some(x=>x[0]===k));

/* طابور مراجعة اليوم الواحد */
function rvuParts(){let fw=0,cd=0,mz=[];try{fw=srsQueue('').total}catch(e){}try{cd=Math.min(dueCards().length,30)}catch(e){}try{const n=Date.now();mz=memItems().filter(i=>(i.mem.due||0)<=n)}catch(e){}return {fw,cd,mz,n:fw+cd+mz.length}}
function rvuNextStage(skip){const P=rvuParts();if(P.fw&&skip!=='fw')return ['fw',P.fw];if(P.cd&&skip!=='cd')return ['cd',P.cd];if(P.mz.length&&skip!=='mz')return ['mz',P.mz.length,P.mz[0].id];return null}
const RVU_N={fw:['🔁','فوائد المكتبة'],cd:['🃏','بطاقات الأسئلة'],mz:['📖','تسميع المحفوظات']};
function rvuCard(){const P=rvuParts(),row=(k,n,sub)=>`<button type="button" class="rvur ${n?'':'off'}" data-act="rvu_go" data-s="${k}" ${n?'':'disabled'}><span class="rvui">${RVU_N[k][0]}</span><span class="rvut"><b>${RVU_N[k][1]}</b><small>${sub}</small></span><span class="rvun">${n?sdN(n):'✓'}</span></button>`;
 return `<div class="card rvu"><div class="rvuh"><div><b>📋 مراجعة اليوم كلها</b><small>${P.n?'طابور واحد: الفوائد، ثم البطاقات، ثم التسميع':'أنجزت كل ما يستحق اليوم'}</small></div><span class="rvutot">${sdN(P.n)}</span></div>
 ${row('fw',P.fw,P.fw?'تستحضر الفائدة ثم تقيّم تذكّرك':'لا فوائد مستحقة')}${row('cd',P.cd,P.cd?'أسئلة وأجوبة وملء فراغ من فوائدك':'لا بطاقات مستحقة')}${row('mz',P.mz.length,P.mz.length?P.mz.slice(0,2).map(i=>(i.title||autoTitle(i.text)).slice(0,24)).join('، '):'لا تسميع اليوم')}
 ${P.n?`<button class="btn w rvugo" data-act="rvu_all">${ic('play')} ابدأ مراجعة اليوم · ${P.n}</button>`:''}</div>`}
function rvuNextCard(done){if(!S.rvu)return '';const nx=rvuNextStage(done);if(!nx){S.rvu=0;return `<div class="card rvu rvudone"><b>✓ أنهيت مراجعة اليوم كلها</b><small>الفوائد والبطاقات والتسميع</small><button class="btn g" data-act="tab" data-t="learn">العودة إلى التعلّم الذاتي</button></div>`}
 return `<div class="card rvu rvunx"><small>التالي في مراجعة اليوم</small><button class="btn w" data-act="rvu_go" data-s="${nx[0]}">${RVU_N[nx[0]][0]} ${RVU_N[nx[0]][1]} · ${nx[1]} ›</button><a data-act="rvu_stop">أكتفي بهذا اليوم</a></div>`}
Object.assign(A,{
 rvu_all:()=>{S.rvu=1;const nx=rvuNextStage();if(nx)A.rvu_go({s:nx[0]})},
 rvu_stop:()=>{S.rvu=0;render()},
 rvu_go:d=>{const s=d.s;if(s==='fw'){S.deck='';if(S.tab!=='review'){S.lnSec='';A.tab({t:'review'})}A.rv_start();return}
  if(S.tab!=='learn')A.tab({t:'learn'});if(s==='cd'){S.lnSec='cards';A.cs_start();return}
  if(s==='mz'){const P=rvuParts();if(P.mz.length){S.lnSec='memo';A.mz_go({id:P.mz[0].id})}}}});
/* واجهة المراجعة: البطاقة الموحّدة أعلى الصفحة، وزر «التالي» بعد كل مرحلة */
{const _r=vReview;vReview=function(){const on=S.rvOn,h=_r.apply(this,arguments);try{if(!on)return rvuCard()+h;if(on&&!S.rvOn)return h+rvuNextCard('fw')}catch(e){}return h}}
{const _c=csView;csView=function(){const h=_c.apply(this,arguments);try{if(!S.cs)return h+rvuNextCard('cd')}catch(e){}return h}}
{const _m=mzView;mzView=function(){const had=!!S.mz,h=_m.apply(this,arguments);try{if(had&&!S.mz){const P=rvuParts();return h+(S.rvu?(P.mz.length?`<div class="card rvu rvunx"><small>التالي في مراجعة اليوم</small><button class="btn w" data-act="rvu_go" data-s="mz">📖 ${esc((P.mz[0].title||autoTitle(P.mz[0].text)).slice(0,30))} · ${P.mz.length} ›</button><a data-act="rvu_stop">أكتفي بهذا اليوم</a></div>`:rvuNextCard('mz')):'')}}catch(e){}return h}}

/* تبويبات الصفحات المدمجة، والقائمة المختصرة في لوحة القسم */
function lnHubBar(h){return `<div class="lnhub" role="tablist">${h.m.map(([k,e,n])=>`<button type="button" role="tab" class="${S.lnSec===k?'on':''}" data-act="ln_sec" data-p="${k}" aria-selected="${S.lnSec===k}">${e} ${n}</button>`).join('')}</div>`}
{const _v=vLearn;vLearn=function(){
 const k=S.lnSec;
 if(!k){/* لوحة القسم: صف لكل صفحة من السبع */
  const keep=LN_SECS.slice(),orig=q=>{const x=keep.find(y=>y[0]===q);try{return x?String(x[3]()):''}catch(e){return ''}},hide=new Set(['memo','lect','case','lsci']),ren={cards:'البطاقات والمحفوظات',quiz:'اختبر نفسك'};
  const sum={rev:()=>{const P=rvuParts();return P.n?[P.fw&&P.fw+' فائدة',P.cd&&P.cd+' بطاقة',P.mz.length&&P.mz.length+' للتسميع'].filter(Boolean).join(' · '):'لا شيء مستحق اليوم'},
   prog:()=>{const a=orig('prog'),b=orig('lect');return a+(b?' · 🎧 '+b:'')},cards:()=>{let a=0,m=0;try{a=allCards().length;m=memItems().length}catch(e){}return a+' بطاقة · '+m+' نص للحفظ'},
   quiz:()=>'اختيار ومقالي، ومحاكاة الاختبارات، وتحليل الحالات',mast:()=>'ما ثبت عندك وما يحتاج مراجعة، ودراسات التعلّم والذاكرة'};
  const L=keep.filter(x=>!hide.has(x[0])).map(x=>{const y=x.slice();if(ren[y[0]])y[2]=ren[y[0]];if(sum[y[0]]){const f=sum[y[0]];y[3]=()=>{try{return f()}catch(e){return ''}}}return y});
  LN_SECS.length=0;L.forEach(x=>LN_SECS.push(x));let h;try{h=_v.apply(this,arguments)}finally{LN_SECS.length=0;keep.forEach(x=>LN_SECS.push(x))}return h}
 let h=_v.apply(this,arguments);const hub=lnHubOf(k);
 if(hub&&!(k==='prog'&&(S.lpId||S.mht||S.trk))&&!S.cs&&!S.mz&&!S.qz&&!S.cz){const bar=lnHubBar(hub);
  if(h.startsWith('<div class="sthd">')){const e=h.indexOf('</div>')+6;h=h.slice(0,e).replace(/<h2>[\s\S]*?<\/h2>/,`<h2>${hub.e} ${hub.t}</h2>`)+bar+h.slice(e)}else h=bar+h}
 return h}}
/* القائمة الجانبية: سبعة عناصر */
{const g=MENU.find(x=>x[0]==='التعلّم الذاتي');if(g){const L=[['nav','learn','📊','لوحة التعلّم الذاتي'],['nav','review','🔁','مراجعة اليوم'],['ln','read','📗','قراءاتي'],['ln','prog','📚','برامجي التعليمية'],['ln','cards','🃏','البطاقات والمحفوظات'],['ln','quiz','📝','اختبر نفسك'],['ln','mast','📈','خريطة الإتقان']];g[1].length=0;L.forEach(x=>g[1].push(x))}}
{const _o=drwOpen;drwOpen=function(){const r=_o.apply(this,arguments);try{const h=lnHubOf(S.lnSec);if(S.tab==='learn'&&h&&h.k!==S.lnSec){const b=document.querySelector(`#drw [data-act=drw_go][data-k=ln][data-v="${h.k}"]`);if(b)b.classList.add('on')}}catch(e){}return r}}
