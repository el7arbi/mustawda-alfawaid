/* ——— 3.32: سداد بطاقة الائتمان بمبلغ يختاره يحيى (طلبه 31 ديسمبر 2026) ———
   ثلاثة خيارات: السداد الكامل، أو الحد الأدنى، أو مبلغ آخر. كان «سدّدت» يسجّل مبلغاً واحداً ثابتاً.
   meta.full ما يمنع الرسوم في كشف الشهر، وmeta.min الحد الأدنى، وmeta.st0 مبلغاهما الأصليان قبل أي سداد جزئي.
   الباقي: إن طلب التذكير به يبقى الالتزام بموعده وبالباقي وحده، وإلا ينتقل إلى الشهر القادم. وكل سداد يحمل حال الالتزام قبله (meta.crp.pre) فيعود بالتراجع كما كان. */
const crpAcc=o=>finAcc(o.meta&&o.meta.card);
const crpIs=o=>!!(o&&o.kind==='loan'&&o.meta&&o.meta.card&&(crpAcc(o)||{}).t==='cc');
/* مبالغ البطاقة بالفلس: من يدفع 5,579 بدل 5,579.08 لا يكتمل سداده */
const crpF=(n,c)=>{const v=crpR(n),t=Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),cu=c||finSet().cur;return (v<0?'\u2066\u2212'+t+'\u2069':t)+' '+(cu==='AED'?'د.إ':cu)};
const crpR=v=>Math.round((+v||0)*100)/100;
const crpT=o=>String(o.title||'').replace(/^\s*سداد\s+/,'').replace(/\s*\((لتجنب الرسوم|الحد الأدنى)\)\s*$/,'');
function crpV(o){const m=o.meta||{},a=+o.amount||0,mn=/الحد الأدنى/.test(o.title||''),c=crpAcc(o);let b=c?finAccBal(c):null;if(b==null)b=m.bal!=null?+m.bal:0;
 return {full:crpR(m.full!=null?m.full:mn?(b||a):a),min:crpR(m.min!=null?m.min:mn?a:0),bal:crpR(b),est:!!m.est,part:!!m.part}}
const CRP={id:'',k:'',from:''};
function sheetCrp(id){const o=FIN.ob.find(x=>x.id===id);if(!o)return;const V=crpV(o),m=o.meta||{},c=crpAcc(o),A0=finAccs().filter(a=>!finOwe(a)&&a.b!=='tabby');if(CRP.id!==id)CRP.k='';CRP.id=id;
 const df=m.acc&&finAcc(m.acc)||A0.find(a=>c&&a.b===c.b)||A0[0]||null,cu=finSet().cur;
 const op=(k,t,v,s)=>`<button type="button" class="crpo ${CRP.k===k?'on':''}" data-act="crp_k" data-k="${k}" aria-pressed="${CRP.k===k}"><i></i><span><b>${t}</b><small>${s}</small></span>${v!=null?`<b class="crpv">${crpF(v,cu)}</b>`:''}</button>`;
 openSheet(`<div class="hd"><h2>💳 ${esc(crpT(o))}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <small class="muted">${esc([c&&c.l4?'••'+c.l4:'','الموعد '+finDay(o.due),V.bal?'رصيدها المستحق '+crpF(V.bal,cu):''].filter(Boolean).join(' · '))}</small>
 ${V.est?'<div class="spnote" style="margin-top:8px">هذه مبالغ الكشف السابق. حين يصل كشفك الجديد عدّلها من آخر النافذة.</div>':''}
 <b class="l" style="display:block;margin-top:12px">كم سدّدت؟</b>
 <div class="crpl" role="group" aria-label="كم سدّدت؟">${V.full?op('full',V.part?'الباقي كاملاً':'السداد الكامل',V.full,'لا رسوم على هذا الكشف'):''}${V.min&&V.min<V.full?op('min','الحد الأدنى',V.min,'يمنع غرامة التأخير، وتُحسب رسوم على الباقي'):''}${op('oth','مبلغ آخر',null,'اكتب ما دفعته')}</div>
 <div class="fnamt" id="crp_w" ${CRP.k==='oth'?'':'hidden style="display:none"'}><input id="crp_a" inputmode="decimal" enterkeyhint="done" placeholder="0" aria-label="المبلغ الذي دفعته"><span>${cu==='AED'?'د.إ':cu}</span></div>
 <div id="crp_r"></div>
 ${A0.length?`<label class="l" for="crp_c">من حساب</label><select id="crp_c" class="f">${A0.map(a=>`<option value="${a.id}" ${df&&df.id===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}<option value="">حساب آخر</option></select>`:''}
 <button class="btn w" style="margin-top:14px" data-act="crp_ok">✓ سجّل السداد</button>
 ${V.part?'<button class="btn g w" style="margin-top:8px" data-act="crp_end">اكتفيت بما دفعته هذا الشهر</button>':''}
 <details class="crpd"><summary>✎ عدّل مبالغ كشف هذا الشهر</summary><div class="two"><div><label class="l" for="crp_f">المبلغ الكامل</label><input id="crp_f" class="f" inputmode="decimal" value="${V.full||''}"></div><div><label class="l" for="crp_m">الحد الأدنى</label><input id="crp_m" class="f" inputmode="decimal" value="${V.min||''}"></div></div><label class="l" for="crp_d">آخر موعد</label><input id="crp_d" class="f" type="date" value="${ymd(o.due)}"><button class="btn g w" style="margin-top:8px" data-act="crp_set">حفظ المبالغ</button></details>`);
 const i=$('#crp_a');if(i)i.oninput=crpRest;crpRest()}
function crpVal(){const o=FIN.ob.find(x=>x.id===CRP.id);if(!o)return 0;const V=crpV(o);return CRP.k==='full'?V.full:CRP.k==='min'?V.min:CRP.k==='oth'?crpR(parseFloat(finDigits(($('#crp_a')||{}).value||'').replace(/,/g,''))):0}
/* ما يبقى بعد هذا السداد، وموعده */
function crpRest(){const w=$('#crp_r'),o=FIN.ob.find(x=>x.id===CRP.id);if(!w||!o)return;const V=crpV(o),v=crpVal(),r=crpR(V.full-v),mr=crpR(V.min-v),was=$('#crp_kp')?$('#crp_kp').checked:true;
 if(!(v>0)||r<=0.01){w.innerHTML='';return}
 w.innerHTML=mr>0.01?`<div class="spnote crpn">⚠️ أقل من الحد الأدنى بـ<b>${crpF(mr)}</b>. يبقى الالتزام مفتوحاً حتى يكتمل قبل ${esc(finDM(o.due))}.</div>`
  :`<div class="spnote crpn">يبقى <b>${crpF(r)}</b> لتجنب الرسوم حتى ${esc(finDM(o.due))}.</div>${o.due>Date.now()-864e5?`<label class="gsck"><input type="checkbox" id="crp_kp" ${was?'checked':''}> ذكّرني بالباقي قبل موعده</label>`:''}`}
/* التسجيل: old لحركة من كشف قديم، تُسجَّل ولا تمس الالتزام ولا رصيد البطاقة */
async function crpPay(o,{v,acc,ts,keep,mode,old,bank}){v=crpR(v);if(!(v>0))return null;const m={...(o.meta||{})},V=crpV(o),c=crpAcc(o),pre={amount:o.amount,due:o.due,active:o.active!==false,meta:JSON.parse(JSON.stringify(o.meta||{}))};
 const tx={id:finUid(),ts:ts||Date.now(),amount:v,cur:o.cur||finSet().cur,kind:'out',cat:!o.cat||o.cat==='أخرى'?'أقساط وتمويل':o.cat,ent:o.ent,note:'سداد '+crpT(o)+(mode==='min'?' (الحد الأدنى)':''),src:bank?'stmt':'ob',meta:Object.assign({ob:o.id,due:o.due,ty:['بطاقة ائتمان'],crp:{m:mode||'oth'}},acc?{acc}:{},bank?{bank:1}:{}),created:Date.now()};
 if(old){tx.meta.crp.old=1;if(!(await finPut('fin_tx',tx)))return null;FIN.tx.unshift(tx);return tx}
 tx.meta.crp.pre=pre;if(!(await finPut('fin_tx',tx)))return null;FIN.tx.unshift(tx);
 const st0=m.st0||{full:V.full,min:V.min,amount:o.amount},rest=crpR(V.full-v),mr=Math.max(0,crpR(V.min-v)),mn=/الحد الأدنى/.test(o.title||'');if(m.bal!=null)m.bal=Math.max(0,crpR(+m.bal-v));let r;
 if(rest>0.01&&(keep||mr>0.01)){Object.assign(m,{st0,full:rest,min:mr,part:1});delete m.est;r={...o,amount:mn&&mr?mr:rest,meta:m}}
 else{const nx=finAdv(o);Object.assign(m,{full:st0.full,min:st0.min,est:1});delete m.st0;delete m.part;r={...o,amount:st0.amount,due:nx||o.due,active:!!nx,meta:m}}
 if(await finPut('fin_ob',r))Object.assign(o,r);if(c)obCard(o,-v);return tx}
/* كل أبواب «سدّدت» تفتح الخيارات للبطاقة */
['fn_ob_paid','fn_due_yes','fpay_ok','obl_paid'].forEach(k=>{const f=A[k];if(!f)return;A[k]=async function(d){const o=d&&FIN.ob.find(x=>x.id===d.id);if(crpIs(o)){CRP.from=k==='fn_due_yes'?'due':k==='fpay_ok'?'pay':k==='obl_paid'?'all':'';CRP.id='';sheetCrp(o.id);return null}return f.apply(this,arguments)}});
A.fn_due_all=async()=>{let n=0;for(const o of finDueNow().filter(o=>!obVarOpen(o)&&!crpIs(o))){if(await A.fn_ob_paid({id:o.id,q:1}))n++}if(n)toast('✓ سُجّل سداد '+n);if(finDueNow().length)sheetFinDue();else closeSheet()};
function crpBack(){const f=CRP.from;CRP.from='';render();if(f==='due'&&finDueNow().length)sheetFinDue();else if(f==='pay')sheetFinPay();else if(f==='all')sheetFinObAll();else closeSheet()}
Object.assign(A,{
 crp_k:d=>{CRP.k=d.k;document.querySelectorAll('#sheet .crpo').forEach(b=>{const on=b.dataset.k===d.k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});const w=$('#crp_w');if(w){w.hidden=d.k!=='oth';w.style.display=d.k==='oth'?'':'none';if(d.k==='oth')$('#crp_a').focus()}crpRest()},
 crp_ok:async(d,el)=>{const o=FIN.ob.find(x=>x.id===CRP.id);if(!o)return;const v=crpVal();if(!CRP.k){toast('اختر كم سدّدت');return}if(!(v>0)){toast('اكتب المبلغ');return}if(el)el.disabled=true;
  const kp=$('#crp_kp'),x=await crpPay(o,{v,acc:($('#crp_c')||{}).value||'',keep:!!(kp&&kp.checked),mode:CRP.k});if(!x){if(el)el.disabled=false;return}
  CRP.k='';crpBack();toast('✓ سُجّل سداد '+crpF(v)+(o.meta.part?'، والباقي '+crpF(o.meta.full):''))},
 crp_end:async()=>{const o=FIN.ob.find(x=>x.id===CRP.id);if(!o)return;const m={...(o.meta||{})},s=m.st0||{full:m.full,min:m.min,amount:o.amount},nx=finAdv(o);Object.assign(m,{full:s.full,min:s.min,est:1});delete m.st0;delete m.part;const r={...o,amount:s.amount,due:nx||o.due,active:!!nx,meta:m};if(await finPut('fin_ob',r))Object.assign(o,r);crpBack();toast('✓ الموعد القادم '+finDay(o.due))},
 crp_set:async()=>{const o=FIN.ob.find(x=>x.id===CRP.id);if(!o)return;const n=k=>crpR(parseFloat(finDigits(($(k)||{}).value||'').replace(/,/g,''))),f=n('#crp_f'),mi=n('#crp_m'),dd=($('#crp_d')||{}).value;if(!(f>0)){toast('اكتب المبلغ الكامل');return}if(mi>f){toast('الحد الأدنى أكبر من المبلغ الكامل');return}
  const m={...(o.meta||{}),full:f,min:mi};delete m.est;delete m.st0;delete m.part;const r={...o,amount:/الحد الأدنى/.test(o.title||'')&&mi?mi:f,meta:m};if(dd)r.due=new Date(dd+'T09:00').getTime();if(await finPut('fin_ob',r)){Object.assign(o,r);render();sheetCrp(o.id);toast('✓ حُفظت مبالغ الكشف')}}});
/* التراجع يعيد الالتزام كما كان قبل السداد */
{const _u=A.ob_undo;A.ob_undo=async function(d){const x=FIN.tx.find(t=>t.id===d.id),p=x&&x.meta&&x.meta.crp;if(!p)return _u.apply(this,arguments);const o=FIN.ob.find(z=>z.id===x.meta.ob);if(!o||!confirm(`التراجع عن سداد «${crpT(o)}» (${crpF(x.amount,x.cur)})؟ تُحذف الحركة، ويعود الالتزام كما كان.`))return;
 if(p.pre){const r={...o,...p.pre};if(!(await finPut('fin_ob',r)))return;Object.assign(o,r)}if(!(await finDel('fin_tx',x.id)))return;FIN.tx=FIN.tx.filter(t=>t!==x);if(p.pre)obCard(o,x.amount);render();sheetFinPaid();toast('↶ عاد الالتزام كما كان')}}
