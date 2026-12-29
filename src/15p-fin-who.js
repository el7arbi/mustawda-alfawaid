/* ——— «لمن؟» بحسب نوع المصروف (طلب يحيى 29 ديسمبر 2026) ———
   كل سطر في «أضف مصروفات» يسأل عمّن صُرف له، والخيارات تتبع البند: البيوت للصيانة والكهرباء، والأفراد للملابس والصحة، والعاملون للعمالة المنزلية.
   «كلا البيتين» (اختياره أ): حصتان قابلتان للتعديل، تُحفظان حركتين بينهما meta.split={g,of}. */
const WHO_K={'أثاث وأجهزة منزلية':'h','هدايا ومناسبات':'p','عناية شخصية':'p','رسوم ومعاملات':'g','صيانة وإصلاحات':'h','كهرباء وماء':'h','غاز':'h','سكن وإيجار':'h','أبناء وأسرة':'f','ملابس وتسوق':'p','صحة':'g','عمالة منزلية':'w','تعليم':'edu'};
const whoK=c=>WHO_K[c]||'x';
const whoH=()=>finSet().ents.filter(e=>e.id!=='me');
const whoHN=e=>'بيت '+finEntS(e);
const whoWk=m=>m.r==='maid'||m.r==='drv';
const whoV=r=>r.both?'both':r.mem&&finMem(r.mem)?'m:'+r.mem:r.ent?'e:'+r.ent:'';
/* مبلغ الحركة كما خرج من البنك: المقسومة على بيتين تُطابَق بمجموعها مرة واحدة، فلا يكررها إشعار البنك أو البريد */
function finTxA(x){const s=x.meta&&x.meta.split;if(!s)return x.amount;const L=FIN.tx.filter(y=>y.meta&&y.meta.split&&y.meta.split.g===s.g);return L[0]&&L[0].id!==x.id?NaN:L.reduce((a,y)=>a+(+y.amount),0)}
/* آخر اختيار للجهة نفسها في البند نفسه */
function whoLast(r){const k=finKeyOf({note:r.note});if(!k||k.length<3)return null;const x=FIN.tx.filter(y=>y.kind==='out'&&y.cat===r.cat&&finKeyOf(y)===k).sort((a,b)=>b.ts-a.ts)[0];if(!x)return null;
 if(x.meta&&x.meta.split)return {both:1};return {ent:x.ent,mem:x.meta&&x.meta.mem&&finMem(x.meta.mem)?x.meta.mem:''}}
/* h بيوت · x أنا والبيوت · p أنا والأسرة · g أنا والجميع ومعهم العاملون · f الأسرة · w العاملون */
const whoIn=(r,v)=>{const k=whoK(r.cat);if(!v)return false;if(v==='both')return whoH().length>1&&k!=='w';if(v==='e:me')return 'xpg'.includes(k);if(v[0]==='e')return true;const m=finMem(v.slice(2));return !!m&&(k==='g'||(k==='w'?whoWk(m):(k==='p'||k==='f')&&!whoWk(m)))};
/* يُحسب مرة لكل بند: ما اختاره يحيى يبقى، ثم آخر مرة، ثم الأصل */
function whoInit(r){if(whoK(r.cat)==='edu')return;if(r.wc===r.cat)return;const had=r.wc!==undefined,v=whoV(r);r.wc=r.cat;r.sug=0;
 if(v&&(!had||r.wp)&&(!had||whoIn(r,v)))return;delete r.ent;delete r.mem;r.both=0;r.wp=0;r.more=0;
 const l=whoLast(r);if(l&&(l.both||l.mem||l.ent!=='me'||whoIn(r,'e:me'))){Object.assign(r,l);r.sug=1;return}
 const k=whoK(r.cat),d=FBX.ent||'me';if(d!=='me'&&(k==='h'||k==='x'))r.ent=d;else if(k==='x')r.ent='me'}
const whoNeed=r=>whoK(r.cat)!=='edu'&&!whoV(r);
function whoSh(r){const t=Math.round((+r.amount||0)*100)/100;let a=r.shM?Math.min(t,Math.max(0,+r.sh||0)):Math.round(t*50)/100;a=Math.round(a*100)/100;return [a,Math.round((t-a)*100)/100]}
function whoParts(r){if(r.both){const H=whoH(),S2=whoSh(r),P=[0,1].map(i=>({ent:H[i].id,amount:S2[i],mem:''})).filter(p=>p.amount>0);if(P.length)return P}
 return [{ent:r.ent||'me',mem:r.mem||'',amount:+r.amount}]}
function whoBox(r){const k=whoK(r.cat);if(k==='edu')return '';whoInit(r);const v=whoV(r),H=whoH(),M=finMems();
 const c=(x,e,t)=>`<button type="button" class="chip ${v===x?'on':''}" data-act="who_set" data-id="${r.id}" data-v="${x}" aria-pressed="${v===x}">${e} ${esc(t)}</button>`;
 const me=c('e:me','👤','لي'),hs=H.map(e=>c('e:'+e.id,e.e||'🏠',whoHN(e))).join('')+(H.length>1?c('both','🏘','كلا البيتين'):'');
 const grp=(f,all)=>H.map(e=>{const L=M.filter(m=>m.ent===e.id&&f(m));return L.length||all?`<div class="whog"><small>${esc(whoHN(e))}</small><div class="chips">${L.map(m=>c('m:'+m.id,finRel(m)[1],m.n)).join('')}${all?c('e:'+e.id,'🏠','البيت كله'):''}</div></div>`:''}).join('');
 const pp=m=>!whoWk(m);
 const nm=()=>{if(v==='both')return '🏘 كلا البيتين';if(v[0]==='m'){const m=finMem(r.mem);return finRel(m)[1]+' '+esc(m.n)+(H.length>1&&finEnt(m.ent).n?' · '+esc(whoHN(finEnt(m.ent))):'')}return r.ent==='me'?'👤 لي':(finEnt(r.ent).e||'🏠')+' '+esc(whoHN(finEnt(r.ent)))};
 let b='';const big=r.more||'pgfw'.includes(k),bo=H.length>1?`<div class="chips whob">${c('both','🏘','كلا البيتين')}</div>`:'';
 if(v&&!r.op&&(big||!whoIn(r,v)))b=`<div class="whos"><span class="chip on">${nm()}</span><button type="button" class="lnk" data-act="who_op" data-id="${r.id}">تغيير</button></div>`;
 else if(r.more)b=`<div class="chips">${me}${hs}</div>${grp(()=>true,0)}`;
 else if(k==='h')b=`<div class="chips">${hs}</div>`;
 else if(k==='w')b=grp(whoWk,1);
 else if(k==='f')b=grp(pp,1)+bo;
 else if(k==='g')b=`<div class="chips">${me}</div>${grp(()=>true,1)}${bo}`;
 else if(k==='p')b=`<div class="chips">${me}</div>${grp(pp,1)}${bo}`;
 else b=`<div class="chips">${me}${hs}</div>`;
 const sh=r.both?whoSh(r):null,same=v&&r.wp?FBX.rows.filter(x=>x!==r&&!x.dup&&x.cat===r.cat&&!x.wp&&whoV(x)!==v).length:0;
 return `<div class="who ${r.miss&&!v?'miss':''}" data-w="${r.id}"><div class="whoh"><small>لمن؟${r.sug&&v?' <i>كما في آخر مرة</i>':''}${r.miss&&!v?' <i class="whom">اختر قبل الحفظ</i>':''}</small>${!r.more&&(!v||r.op||!big)?`<button type="button" class="lnk" data-act="who_more" data-id="${r.id}">${k==='x'?'فرد محدد':'خيارات أخرى'}</button>`:''}</div>${b}
 ${sh?`<div class="whosh">${[0,1].map(i=>`<label><small>${esc(whoHN(H[i]))}</small><input class="f" inputmode="decimal" dir="ltr" data-sh="${i}" data-id="${r.id}" value="${sh[i]}" aria-label="حصة ${esc(whoHN(H[i]))}"></label>`).join('')}</div>`:''}
 ${same?`<button type="button" class="lnk whoall" data-act="who_all" data-id="${r.id}">طبّقه على بقية «${esc(r.cat)}» في القائمة (${same})</button>`:''}</div>`}
function whoDraw(r){const el=document.querySelector(`#fbx_l .who[data-w="${r.id}"]`);if(!el)return sheetFbx();el.outerHTML=whoBox(r);whoBind(r)}
function whoBind(r){document.querySelectorAll(`#fbx_l .who[data-w="${r.id}"] input[data-sh]`).forEach(i=>i.addEventListener('input',()=>{const t=+r.amount||0,n=Math.min(t,Math.max(0,parseFloat(finDigits(i.value).replace(/,/g,''))||0));r.shM=1;r.sh=i.dataset.sh==='0'?n:Math.round((t-n)*100)/100;const o=i.closest('.whosh').querySelector(`input[data-sh="${i.dataset.sh==='0'?1:0}"]`);if(o)o.value=Math.round((t-n)*100)/100}))}
{const _s=sheetFbx;sheetFbx=function(){const o=_s.apply(this,arguments);FBX.rows.forEach(r=>{if(r.dup)return;whoBind(r);
  const s=document.querySelector(`#fbx_l select[data-f=cat][data-id="${r.id}"]`);if(s&&!s.querySelector('[value=__new]'))s.insertAdjacentHTML('beforeend','<option value="__new">＋ بند جديد…</option>');if(s)s.addEventListener('change',()=>{if(s.value==='__new'){const n=(prompt('اسم البند الجديد')||'').trim().replace(/\s+/g,' ').slice(0,40);if(n&&n!=='__new'){if(!FIN_OUT.some(x=>x[0]===n)){const F=finSet();F.cats=F.cats||[];F.cats.push([n,'🏷','']);finCatsSync();prefsSave()}r.cat=n}fbxKeepVals();sheetFbx();return}r.cat=s.value;fbxKeepVals();sheetFbx()});
  const a=document.querySelector(`#fbx_l input[data-f=amount][data-id="${r.id}"]`);if(a)a.addEventListener('input',()=>{if(!r.both)return;const v=whoSh(r);document.querySelectorAll(`#fbx_l .who[data-w="${r.id}"] input[data-sh]`).forEach((i,k)=>i.value=v[k])})});return o}}
const whoRow=d=>FBX.rows.find(x=>x.id===d.id);
function whoSet(r,v){r.both=0;delete r.mem;delete r.ent;r.shM=0;if(v==='both')r.both=1;else if(v[0]==='m'){const m=finMem(v.slice(2));r.mem=m.id;r.ent=m.ent}else r.ent=v.slice(2);r.wc=r.cat;r.wp=1;r.sug=0;r.op=0;r.miss=0}
Object.assign(A,{
 who_set:d=>{const r=whoRow(d);if(!r)return;whoSet(r,d.v);whoDraw(r)},
 who_op:d=>{const r=whoRow(d);if(r){r.op=1;whoDraw(r)}},
 who_more:d=>{const r=whoRow(d);if(r){r.more=1;r.op=1;whoDraw(r)}},
 who_all:d=>{const r=whoRow(d);if(!r)return;const v=whoV(r);FBX.rows.forEach(x=>{if(x!==r&&!x.dup&&x.cat===r.cat&&!x.wp){whoSet(x,v);whoDraw(x)}});whoDraw(r)}});
{const _v=A.fbx_save;A.fbx_save=function(){const L=FBX.rows.filter(fbxOn);L.forEach(whoInit);const N=L.filter(whoNeed);if(N.length){N.forEach(r=>{r.miss=1;whoDraw(r)});const el=document.querySelector(`#fbx_l .who[data-w="${N[0].id}"]`);if(el)el.scrollIntoView({block:'center',behavior:'smooth'});toast(N.length===1?'حدّد لمن هذا المصروف':'حدّد لمن هذه المصروفات ('+N.length+')');return}return _v.apply(this,arguments)}}
{const _t=finTxRow;finTxRow=function(x){const h=_t.apply(this,arguments),s=x.meta&&x.meta.split;return s?h.replace('</small></span><b class="fta',` · 🏘 حصة من ${finFmt(s.of,x.cur)}</small></span><b class="fta`):h}}
