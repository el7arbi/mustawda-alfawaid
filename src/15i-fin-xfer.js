/* 2.62: طلبات يحيى مساء 25 ديسمبر 2026.
   - التحويل بين حساباتي (kind 'xfer' في الالتزامات، وحركة 'tr'): تذكير شهري، و«✓ حوّلت» ينقل الرصيد من حساب إلى آخر،
     ولا يُحسب مصروفاً ولا دخلاً ولا يدخل في «بقي» ولا في عبء الأقساط.
   - الفاتورة المتغيّرة (meta.var): تذكير شهري، وعند السداد تكتب القيمة أو تصوّر الفاتورة أو إيصال الدفع فيقرأ التطبيق المبلغ ويحفظ الصورة في الأرشيف.
   - طريقة الدفع الافتراضية أدق: التلقائي للاشتراكات والشيكات، وللأقساط الشهرية المربوطة بحساب، لا لسداد البطاقات ولا للديون الشخصية. */
FIN_OBK.xfer=['تحويل بين حساباتي','↔️'];
FIN_OBT.push(['تحويل شهري بين حساباتي','xfer','أخرى','monthly'],['فاتورة طاقة (كهرباء وماء)','bill','كهرباء وماء','monthly'],['فاتورة دو','bill','اتصالات وإنترنت','monthly'],['فاتورة اتصالات e&','bill','اتصالات وإنترنت','monthly']);
const FIN_VART=/طاقة|كهرب|ماء|مياه|غاز|(^|\s)دو(\s|$)|(^|\s)du(\s|$)|اتصالات|e&|إنترنت|انترنت|جوال|هاتف/i;
finObAuto=function(o){const m=o&&o.meta;if(m&&m.pay)return m.pay==='auto';if(!o||o.kind==='xfer'||(m&&m.var))return false;if(o.kind==='sub'||o.kind==='chq')return true;
 return o.kind==='loan'&&o.freq!=='once'&&!!(m&&(m.acc||m.card))&&!/بطاقة|تابي|tabby|card|كشف/i.test(o.title||'')};
const finIsXf=o=>o&&o.kind==='xfer';

/* الرصيد: الحساب المحوَّل إليه يزيد */
{const _b=finAccBal;finAccBal=function(a){let v=_b(a);if(v==null)return v;const s=finOwe(a)?-1:1;FIN.tx.forEach(x=>{if(x.kind==='tr'&&x.meta&&x.meta.to===a.id&&x.ts>(a.bts||0))v+=s*x.amount});return v}}
/* صف الحركة: التحويل محايد */
{const _r=finTxRow;finTxRow=function(x){if(x.kind!=='tr')return _r(x);const m=x.meta||{},f=m.acc&&finAcc(m.acc),t=m.to&&finAcc(m.to);
 return `<button class="ft ftr" data-act="fn_tx" data-id="${x.id}"><span class="fti">↔️</span><span class="ftt"><b>${esc(x.note||'تحويل بين حساباتي')}</b><small>${f?esc(finAccName(f)):'—'} ← ${t?esc(finAccName(t)):'—'} · لا يُحسب مصروفاً</small></span><b class="fta">${finFmt(x.amount,x.cur)}</b></button>`}}

/* السداد: التحويل يُسجَّل حركة تحويل، والفاتورة المتغيّرة تسأل عن قيمتها أولاً */
{const _p=A.fn_ob_paid;A.fn_ob_paid=async d=>{const o=FIN.ob.find(x=>x.id===d.id);if(!o)return;
 if(o.meta&&o.meta.var&&!(+d.v>0)){sheetFinVar(o.id);return null}
 if(o.meta&&o.meta.var&&+d.v>0){o.amount=+d.v}
 if(!finIsXf(o))return _p(d);
 const m=o.meta||{};if(!d.q&&!confirm(`تسجيل تحويل ${finFmt(o.amount,o.cur)}؟`))return;
 const tx={id:finUid(),ts:Date.now(),amount:o.amount,cur:o.cur,kind:'tr',cat:'تحويل بين حساباتي',ent:o.ent,note:o.title,src:'ob',meta:{ob:o.id,acc:m.from||'',to:m.to||''},created:Date.now()};
 if(!(await finPut('fin_tx',tx)))return;FIN.tx.unshift(tx);const nx=finAdv(o),r={...o,due:nx||o.due,active:!!nx};if(await finPut('fin_ob',r))Object.assign(o,r);render();if(!d.q)toast('↔️ سُجّل التحويل'+(nx?'، والموعد القادم '+finDay(nx):''));return nx||1}}

/* نافذة قيمة الفاتورة: كتابة أو صورة فاتورة أو إيصال */
function sheetFinVar(id,pre){const o=FIN.ob.find(x=>x.id===id);if(!o)return;FIN.varD=pre&&pre.D||null;
 const H=FIN.tx.filter(x=>x.meta&&x.meta.ob===o.id&&x.kind==='out').sort((a,b)=>b.ts-a.ts).slice(0,3);
 openSheet(`<div class="hd"><h2>🧾 ${esc(o.title)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote" style="margin-bottom:10px">اكتب قيمة فاتورة هذا الشهر، أو صوّر الفاتورة أو إيصال الدفع فيقرأ التطبيق المبلغ.</div>
 <div class="fnamt"><input id="fv_a" inputmode="decimal" enterkeyhint="done" placeholder="0" aria-label="قيمة الفاتورة" value="${pre&&pre.a||''}"><span>${finSet().cur==='AED'?'د.إ':finSet().cur}</span></div>
 ${H.length?`<small class="muted fvh">الأشهر السابقة: ${H.map(x=>finFmt(x.amount)).join(' · ')}</small>`:''}
 <div class="row" style="gap:8px;margin-top:10px"><button type="button" class="btn g" style="flex:1" data-act="fv_cam" data-id="${o.id}">📷 صوّر الفاتورة</button><button type="button" class="btn g" style="flex:1" data-act="fv_pick" data-id="${o.id}">🖼 صورة أو PDF</button></div>
 <input type="file" id="fv_f" accept="image/*,application/pdf" hidden>${FIN.varD?'<span class="bd" style="margin-top:8px;display:inline-block">🧾 الفاتورة مرفقة، وتُحفظ في الأرشيف</span>':''}
 <button class="btn w" style="margin-top:14px" data-act="fv_ok" data-id="${o.id}">✓ سجّل الدفع</button>`);
 const f=$('#fv_f');if(f)f.onchange=()=>{const x=(f.files||[])[0];f.value='';if(x)finVarRead(o.id,x)};const i=$('#fv_a');if(i&&!pre)setTimeout(()=>i.focus(),80)}
async function finVarRead(id,f){toast('🧾 يقرأ الفاتورة…');try{const D=await invProcess(f),a=D.ai&&!D.ai.err?D.ai:{};sheetFinVar(id,{D,a:+a.amount>0?+a.amount:(($('#fv_a')||{}).value||'')});if(!(+a.amount>0))toast('لم أقرأ المبلغ، اكتبه بنفسك');{const o=FIN.ob.find(x=>x.id===id),z=a.acct4&&obA4(o)&&a.acct4!==obA4(o);if(z){const w=ubObA4(a.acct4);toast('⚠️ الفاتورة لحساب '+ubDots(a.acct4)+(w?' ('+ubNm(w)+')':'')+'، لا لهذا الالتزام')}}}catch(e){toast('تعذّرت قراءة الملف')}}

/* نموذج الالتزام: الحسابان للتحويل، والفاتورة المتغيّرة */
{const _o=sheetFinOb;sheetFinOb=function(id,pre){_o(id,pre);const k=$('#ob_k');if(!k)return;const o=id?FIN.ob.find(x=>x.id===id):null,m=(o&&o.meta)||{},A0=finAccs().filter(a=>!finOwe(a));
 const opt=v=>`<option value="">—</option>${A0.map(a=>`<option value="${a.id}" ${v===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}`;
 const t=$('#ob_t');t&&t.insertAdjacentHTML('afterend',`<div class="obxf" hidden><div class="two"><div><label class="l">من حساب</label><select id="ob_xf" class="f">${opt(m.from)}</select></div><div><label class="l">إلى حساب</label><select id="ob_xt" class="f">${opt(m.to)}</select></div></div><small class="muted">التحويل بين حساباتك لا يُحسب مصروفاً، ويذكّرك به التطبيق في موعده.</small></div>
 <label class="gsck obvar" hidden><input type="checkbox" id="ob_var" ${m.var?'checked':''}> قيمتها تتغيّر كل شهر: يذكّرني التطبيق، وأكتب القيمة أو أصوّر الفاتورة عند الدفع</label>`);
 const sync=()=>{const x=k.value==='xfer',b=k.value==='bill';const w=$('.obxf'),v=$('.obvar');if(w)w.hidden=!x;if(v)v.hidden=!b;const c=$('#ob_c');if(x&&c)c.value='أخرى';
  if(x){const p=$('#ob_p');if(p){p.value='me';p.dataset.t='1';document.querySelectorAll('.obpay .chip').forEach(z=>z.classList.toggle('on',z.dataset.v==='me'))}}};
 k.addEventListener('change',sync);document.querySelectorAll('[data-act=ob_tpl]').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{sync();const n=($('#ob_t')||{}).value||'';const vb=$('#ob_var');const cc=($('#ob_c')||{}).value;if(vb&&k.value==='bill'&&(['كهرباء وماء','اتصالات وإنترنت','غاز'].includes(cc)||FIN_VART.test(n)))vb.checked=true},0)));
 if(k.value==='xfer'||k.value==='bill'){const mo=$('.obmore');if(mo&&k.value==='xfer')mo.open=true}sync()}}

Object.assign(A,{
 fv_cam:d=>{docScan({title:'صوّر الفاتورة أو الإيصال'}).then(f=>{if(f)finVarRead(d.id,f);else sheetFinVar(d.id)})},
 fv_pick:()=>{const f=$('#fv_f');if(f)f.click()},
 fv_ok:async d=>{const v=parseFloat(finDigits(($('#fv_a')||{}).value||'').replace(/,/g,''));if(!(v>0)){toast('اكتب قيمة الفاتورة');return}const D=FIN.varD;FIN.varD=null;
  const r=await A.fn_ob_paid({id:d.id,q:1,v});if(!r)return;const x=FIN.tx.find(t=>t.meta&&t.meta.ob===d.id&&t.kind==='out');if(D&&x){try{if(await invStoreD(D,{amount:v,merchant:x.note,date:finToday(),ent:x.ent,txId:x.id}))prefsSave()}catch(e){}}
  closeSheet();toast('✓ سُجّل دفع '+finFmt(v));render()}});
/* نص الإشعار للفاتورة المتغيّرة وللتحويل */
{const _p=pushFin;pushFin=function(out,C,now){const n0=out.length;_p(out,C,now);for(let i=n0;i<out.length;i++){const m=/^c:ob(0?):([^:]+):/.exec(out[i].k||'');if(!m)continue;const o=FIN.ob.find(z=>String(z.id)===m[2]);if(!o)continue;
 const w=m[1]?'اليوم':'قريباً';if(o.meta&&o.meta.var){out[i].t='🧾 '+(C.det?o.title:'فاتورة')+' '+w;out[i].b='اكتب قيمتها أو صوّر الفاتورة أو الإيصال، والتطبيق يحسب'}
 else if(o.kind==='xfer'){out[i].t='↔️ '+(C.det?o.title:'تحويل بين حساباتك')+' '+w;out[i].b=C.det?obAsk(o)+(obCovers(o).length?' بتأكيدك يُسجَّل سداد '+obCovers(o).length+' من أقساطك':' ثم اضغط «حوّلت»'):'افتح الإدارة المالية للتفاصيل'}}}}
