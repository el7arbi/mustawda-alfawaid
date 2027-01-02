/* ——— الفاتورة لبيتها برقم الحساب (اعتمده يحيى 2 يناير 2027، «مواصفات الإدارة المالية» القسم 3) ———
   لكل التزام فاتورة آخر أربعة أرقام من رقم حسابه عند الجهة: meta.acct4. فإن تعددت التزامات الجهة الواحدة (طاقة لبيتين)
   اختير ما يطابق رقمه رقم الحساب في الرسالة، وإن لم يُعرف بقيت الرسالة بحالة billq وسُئل يحيى. ولا تُكتب قيمة بيت في التزام الآخر.
   ومعه: تأكيد الدفع من الجهة يُربط ببيته، وخصم البنك الواحد الذي يجمع فاتورتين يطابق السدادين معاً. ولا تُسجَّل حركة إلا بموافقته. */
const ubFlat=t=>finDigits(String(t||'')).replace(/<[^>]*>/g,' ').replace(/https?:\S+/g,' ').replace(/\s+/g,' ');
/* أرقام الحساب المكتوبة بجانب اسمها في الرسالة (آخر أربعة) */
function ubAccs(text){const t=ubFlat(text),R=[],rx=/(?:رقم الحساب|الحساب|account (?:number|no\.?|#)|contract account(?: number)?)\s*[:#]?\s*(\d{2,4}(?:[ -]\d{2,4}){2,5}(?!\d)|[•*xX\d]{4,20})/gi;let m;
 while(m=rx.exec(t)){const d=m[1].replace(/\D/g,'');if(d.length>=4&&(d.length>=6||/[•*xX]/.test(m[1])))R.push(d.slice(-4))}return [...new Set(R)]}
/* معزول الاتجاه، فلا تنقلب النقطتان إلى ما بعد الرقم */
const ubDots=a=>'\u2066••'+a+'\u2069';
const obA4=o=>String(o&&o.meta&&o.meta.acct4||'');
/* الالتزام صاحب آخر أربعة أرقام، إن كان واحداً */
function ubObA4(a){const L=a?FIN.ob.filter(o=>o.active&&obA4(o)===String(a)):[];return L.length===1?L[0]:null}
/* o: التزامه، أو ask: لا يُعرف، ومعه ac إن ذُكر رقم */
function ubPick(text,L){const A4=ubAccs(text),hit=L.filter(o=>obA4(o)&&A4.includes(obA4(o)));if(hit.length===1)return {o:hit[0],sure:1};
 if(A4.length)return L.length===1&&!obA4(L[0])?{o:L[0]}:{ask:1,ac:A4[0]};
 if(L.length===1)return {o:L[0]};
 const N=(ubFlat(text).match(/\d{6,20}/g)||[]),h=L.filter(o=>obA4(o)&&N.some(n=>n.endsWith(obA4(o))));return h.length===1?{o:h[0],sure:1}:{ask:1,ac:''}}
const ubObs=b=>FIN.ob.filter(o=>o.active&&o.kind==='bill'&&b[2].test(o.title||''));
/* رقم الحساب الكامل لا يبقى في نص الرسالة المحفوظ بعد معرفة صاحبه */
const ubMask=t=>String(t||'').replace(/((?:رقم الحساب|الحساب|account (?:number|no\.?)|contract account(?: number)?)\s*[:#]?\s*)(\d{2,16})(\d{4})(?!\d)/gi,'$1••$3');
/* ——— تأكيد الدفع من الجهة نفسها ——— */
function ubPaidOf(r){const t=String(r.text||''),h=UB_HEAD(t),b=UB_ISS.find(x=>x[1].test(h));if(!b||/fail|declin|unsuccess|فشل|تعذ/i.test(t.slice(0,600))||!(UB_PAID.test(h)||/payment success|successful ?payment/i.test(ubFlat(t))))return null;
 const it=(r.items||[]).find(x=>+x.amount>0&&x.kind!=='in');if(!it)return null;const L=ubObs(b),p=ubPick(t,L);let o=p.sure&&p.o;if(!o&&it.card4)o=L.find(x=>obA4(x)===it.card4);return o?{o,it,b}:null}
{const _h=fmHandle;fmHandle=async function(row){const P=ubPaidOf(row);if(!P)return _h.apply(this,arguments);const {o,it}=P,t=new Date(it.date+'T12:00').getTime(),near=x=>Math.abs(finTxA(x)-it.amount)<.011&&Math.abs(x.ts-t)<=4*864e5,tx=ubMask(row.text);
 const x=FIN.tx.find(x=>x.meta&&x.meta.ob===o.id&&x.kind!=='in'&&near(x));
 /* meta.conf لا meta.mail: حتى تجد رسالة البنك بعده حركتها فتطابقها ولا تُعرض مصروفاً جديداً */
 if(x){x.meta={...x.meta,conf:row.id};await finPut('fin_tx',x);await fmUpd(row.id,{status:'dup',text:tx,note:'تأكيد سداد '+ubNm(o)});return {dp:1}}
 if(FIN.tx.some(x=>x.kind==='out'&&near(x)))return _h.apply(this,arguments);
 if(!FIN.rev.some(r=>r.mid===row.id)){const n0=FIN.rev.length;finRevAdd([{...it,cat:o.cat,merchant:ubNm(o),note:'',unclear:false}],'mail');for(let i=n0;i<FIN.rev.length;i++)Object.assign(FIN.rev[i],{mid:row.id,ob:o.id,ent:o.ent,cat:o.cat,card4:'',dup:false,on:true,unk:false});finRevKeep()}
 await fmUpd(row.id,{status:'review',text:tx,note:'سداد '+ubNm(o)});return {rv:1}}}
const ubNm=o=>String(o.title||'').replace(/^فاتورة\s*/,'').replace(/\s*\([^)]*\)/,'').trim();
/* حفظ ما يخص التزاماً من «حركات للمراجعة» يسجّله سداداً له، فينتقل موعده */
{const _s=A.rv_save;A.rv_save=async function(){const L=FIN.rev.filter(r=>r.on&&r.ob&&FIN.ob.some(o=>o.id===r.ob));let n=0;
 for(const r of L){const o=FIN.ob.find(z=>z.id===r.ob),k=new Set(FIN.tx.map(x=>x.id));if(!(await A.fn_ob_paid({id:o.id,v:r.amount,q:1})))continue;const x=FIN.tx.find(z=>!k.has(z.id)&&z.meta&&z.meta.ob===o.id);if(!x)continue;
  x.ts=new Date(r.date+'T12:00').getTime();x.meta={...x.meta,conf:r.mid};if(r.acc)x.meta.acc=r.acc;await finPut('fin_tx',x);FIN.rev=FIN.rev.filter(z=>z!==r);if(r.mid)await fmUpd(r.mid,{status:'saved'});n++}
 if(n){finRevKeep();if(!FIN.rev.some(r=>r.on)){render();toast(n===1?'✓ سُجّل سداد '+ubNm(FIN.ob.find(o=>o.id===L[0].ob)):'✓ سُجّل سداد '+n);return}}return _s.apply(this,arguments)}}
/* ——— خصم واحد لفاتورتين أو أكثر من الجهة نفسها ——— */
function ubGrpTx(v,ts,used){if(!(v>0))return null;for(const b of UB_ISS){const ids=new Set(FIN.ob.filter(o=>o.kind==='bill'&&b[2].test(o.title||'')).map(o=>o.id));if(ids.size<2)continue;
  const P=FIN.tx.filter(x=>x.kind==='out'&&x.meta&&ids.has(x.meta.ob)&&!x.meta.bgrp&&!(used&&used.has(x.id))&&Math.abs(x.ts-ts)<=3.5*864e5).slice(0,6);
  for(let m=1;m<1<<P.length;m++){const G=P.filter((_,i)=>m>>i&1);if(G.length>1&&new Set(G.map(x=>x.meta.ob)).size===G.length&&Math.abs(G.reduce((a,x)=>a+(+x.amount),0)-v)<.011)return G}}return null}
{const _d=finIsDup;finIsDup=function(it){return _d.apply(this,arguments)||(it.kind==='out'&&!!ubGrpTx(+it.amount,new Date(it.date+'T12:00').getTime()))}}
{const _h=fmHandle;fmHandle=async function(row){const I=(row.items||[]).filter(x=>+x.amount>0),it=I[0];if(I.length===1&&it.kind==='out'&&!it.own&&!ubIssuer(row.text)&&!ubPaidOf(row)){const t=new Date(it.date+'T12:00').getTime(),ib=UB_ISS.find(b=>b[1].test(it.merchant||'')||b[2].test(it.merchant||'')),
  /* سداد أكّدته الجهة من قبل، ثم وصل خصمه من البنك باسمها */
  sg=ib&&FIN.tx.find(x=>x.kind==='out'&&x.meta&&!x.meta.bgrp&&Math.abs(x.amount-it.amount)<.011&&Math.abs(x.ts-t)<=3.5*864e5&&FIN.ob.some(o=>o.id===x.meta.ob&&o.kind==='bill'&&ib[2].test(o.title||''))),G=!fmTxMatch(it)&&(sg?[sg]:ubGrpTx(+it.amount,t));
  if(G){for(const x of G){x.meta={...x.meta,bgrp:row.id,bank:1};await finPut('fin_tx',x)}await fmUpd(row.id,{status:'dup',note:G.length===1?'خصم فاتورة مسجّلة':'خصم واحد لـ'+(G.length===2?'فاتورتين':G.length+' فواتير')+' مسجّلة'});return {dp:G.length}}
  /* وصل خصم البنك قبل أن يُحفظ السداد: لا يُعرض مرتين */
  const R=FIN.rev.filter(r=>r.ob&&r.mid!==row.id&&Math.abs(new Date(r.date+'T12:00').getTime()-t)<=3.5*864e5),s=R.reduce((a,r)=>a+(+r.amount),0),one=R.find(r=>Math.abs(r.amount-it.amount)<.011&&UB_ISS.some(b=>b[1].test(it.merchant||'')||b[2].test(it.merchant||''))),H=one?[one]:R.length>1&&Math.abs(s-it.amount)<.011?R:null;
  if(H){const ac=finAccMatch(it.card4);if(ac)H.forEach(r=>r.acc=ac.id);finRevKeep();await fmUpd(row.id,{status:'dup',note:'خصم '+(H.length>1?'الفواتير التي':'الفاتورة التي')+' تنتظر مراجعتك'});return {dp:1}}}
 return _h.apply(this,arguments)}}
/* ——— السؤال حين لا يُعرف الحساب ——— */
FM.bq=[];FM_ST.billq=['❓','فاتورة تنتظر أن تحدد التزامها'];
const ubQs=()=>(FM.bq||[]).map(r=>{const b=ubIssuer(r.text);if(!b)return null;const L=ubObs(b);return {r,b,L,ac:ubPick(r.text,L).ac||'',a:ubAmt(r.text),d:ubDate(r)}}).filter(Boolean);
async function ubQLoad(){if(!VAULT.open||!cloud||!user)return;const {data,error}=await sb.from('fin_mail').select('id,text,created,status').eq('status','billq').order('id').limit(20);if(error||!data)return;FM.bq=data;let n=0;for(const r of data.slice()){if(await ubTake(r).catch(()=>false)){n++}}if(n)FM.bq=FM.bq.filter(r=>r.status==='billq');return n}
{const _p=finInboxPull;finInboxPull=async function(){const n0=(FM.bq||[]).length,r=await _p.apply(this,arguments);try{const n=await ubQLoad();const Q=ubQs();if(Q.length>n0)toast('❓ وصلت فاتورة '+Q[Q.length-1].b[0]+(Q[Q.length-1].ac?' '+ubDots(Q[Q.length-1].ac):'')+': لأي التزام هي؟');if((n||Q.length!==n0)&&S.tab==='fin')render()}catch(e){console.warn('ubq',e)}return r}}
{const _r=finAttRows;finAttRows=function(){const R=_r.apply(this,arguments),Q=ubQs();if(!Q.length)return R;const q=Q[0],t=Q.length===1?'لأي التزام فاتورة '+q.b[0]+(q.ac?' '+ubDots(q.ac):'')+'؟':lpCn(Q.length,'فاتورة واحدة','فاتورتان','فواتير','فاتورة')+' لم يُعرف التزامها';
 return [{t,k:'ubq:'+q.r.id,bill:false,h:`<div class="fhr ubqr"><span>❓</span><span data-act="ubq"><b>${esc(t)}</b><small><em class="fhg">فاتورة</em> ${q.a?finFmt(q.a)+' · ':''}وصلت ${esc(finDM(q.d))}</small></span><button data-act="ubq">حدّد</button></div>`},...R]}}
function sheetUbq(){const q=ubQs()[0];if(!q){closeSheet();return}
 openSheet(`<div class="hd"><h2>🧾 لأي التزام هذه الفاتورة؟</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <div class="card"><div class="kv"><span>الجهة</span><b>${esc(q.b[0])}</b></div><div class="kv"><span>آخر أرقام الحساب</span><b>${q.ac?ubDots(q.ac):'لم يُذكر في الرسالة'}</b></div><div class="kv"><span>القيمة</span><b>${q.a?finFmt(q.a):'لم تُذكر'}</b></div><div class="kv"><span>وصلت</span><b>${esc(finDM(q.d))}</b></div></div>
 ${q.L.map(o=>`<button type="button" class="btn w ubqb" data-act="ubq_ok" data-id="${o.id}"><span>${esc(ubNm(o))}</span>${obA4(o)?`<small>حسابه ${ubDots(obA4(o))}</small>`:''}</button>`).join('')}
 <button type="button" class="btn g w ubqb" data-act="ubq_new">＋ التزام جديد لهذا الحساب</button><button type="button" class="btn g w ubqb" data-act="ubq_no">ليست لي، تجاهلها</button>
 <p class="spnote">${q.ac?'يُحفظ آخر أربعة أرقام مع الالتزام إن لم يكن له رقم، فلا يتكرر السؤال.':'أضف آخر أربعة أرقام من رقم الحساب في الالتزام حتى لا يتكرر السؤال.'} ولا يُسجَّل بهذا أي دفع.</p>`)}
const ubQNext=()=>{render();if(ubQs().length)sheetUbq();else closeSheet()};
Object.assign(A,{ubq:()=>sheetUbq(),
 ubq_ok:async d=>{const q=ubQs()[0],o=FIN.ob.find(x=>x.id===d.id);if(!q||!o)return;if(q.ac&&!obA4(o)){const n={...o,meta:{...o.meta,acct4:q.ac}};if(await finPut('fin_ob',n))Object.assign(o,n)}await ubTake(q.r,o);FM.bq=FM.bq.filter(r=>r!==q.r);toast('✓ كُتبت في '+ubNm(o));ubQNext()},
 ubq_no:async()=>{const q=ubQs()[0];if(!q)return;await fmUpd(q.r.id,{status:'ignored'});FM.bq=FM.bq.filter(r=>r!==q.r);ubQNext()},
 ubq_new:()=>{const q=ubQs()[0];if(!q)return;const c=(q.L[0]||{}).cat||'كهرباء وماء';sheetFinOb('',{title:'فاتورة '+q.b[0]+' — ',amount:q.a||'',cat:c,kind:'bill',freq:'monthly',remind:1,meta:{pay:'me',var:1,acct4:q.ac||undefined}});FIN.obPre={pay:'me',var:1};const vr=$('#ob_var');if(vr)vr.checked=true;const t=$('#ob_t');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}}});
/* ——— آخر أربعة أرقام في نموذج الالتزام وسطره ——— */
const ubA4V=v=>finDigits(String(v||'')).replace(/\D/g,'').slice(-4);
{const _o=sheetFinOb;sheetFinOb=function(id,pre){const r=_o.apply(this,arguments),k=$('#ob_k'),t=$('#ob_why')||$('#ob_t');if(!k||!t)return r;const o=id?FIN.ob.find(x=>x.id===id):pre;
 t.insertAdjacentHTML('afterend',`<div class="oba4" ${k.value==='bill'?'':'hidden'}><label class="l" for="ob_a4">آخر 4 أرقام من رقم الحساب عند الجهة</label><input id="ob_a4" class="f" inputmode="numeric" autocomplete="off" placeholder="مثل 1234" value="${esc(obA4(o))}"><small class="muted">يميّز فاتورة كل بيت حين تصل إلى بريدك. اكتب الأربعة الأخيرة وحدها.</small></div>`);
 const i=$('#ob_a4');i.addEventListener('change',()=>{i.value=ubA4V(i.value)});const sy=()=>{$('.oba4').hidden=k.value!=='bill'};k.addEventListener('change',sy);document.querySelectorAll('[data-act=ob_tpl]').forEach(b=>b.addEventListener('click',()=>setTimeout(sy,0)));return r}}
{const _s=A.ob_save;A.ob_save=async function(d){const i=$('#ob_a4');if(!i)return _s.apply(this,arguments);const v=$('#ob_k').value==='bill'?ubA4V(i.value):'';if(v&&v.length<4){toast('اكتب الأرقام الأربعة الأخيرة كاملة');i.focus();return}
 const ok=$('#ob_a').value,tt=$('#ob_t').value.trim(),m=FIN.ob.find(o=>o.active&&o.id!==d.id&&v&&obA4(o)===v&&o.kind==='bill');if(m&&!confirm('الرقم '+ubDots(v)+' مسجّل في «'+m.title+'». هل تريد حفظه هنا أيضاً؟'))return;
 const put=x=>{if(v)x.acct4=v;else delete x.acct4;return x};const old=d.id&&FIN.ob.find(o=>o.id===d.id);if(old)old.meta=put({...(old.meta||{})});else FIN.obPre=put({...(FIN.obPre||{})});
 const r=await _s.apply(this,arguments);if((FM.bq||[]).length&&await ubQLoad())render();return r}}
{const _r=obRow;obRow=function(o){const h=_r.apply(this,arguments);return obA4(o)?h.replace('</small></span><i>',` · ${ubDots(esc(obA4(o)))}</small></span><i>`):h}}
