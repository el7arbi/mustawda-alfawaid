/* ——— 3.38: صفحة «بنود الدين» (طلب يحيى 1 يناير 2027، ومواصفاتها في «مواصفات الإدارة المالية») ———
   لكل دين شخصي بلا موعد صفحة ببنوده: سداد بند أو بعضه أو عدة بنود بدفعة واحدة، وزيادة عليها، وسجل بما سُدّد.
   البيانات في meta الالتزام نفسه: items=[{id,a المبلغ,p المسدَّد,n السبب,d التاريخ,pd آخر سداد,tx حركة وصوله,sub تفاصيل للعلم,inc الزيادات}]
   وpays=[{id,d,v,its:[{id,v}],tx,acc,at}]. وamount وmeta.bal مجموع الباقي دائماً، فلا يتغير ما يقرؤهما.
   السداد حركة مصروف واحدة ولو شمل بنوداً (meta.ob وmeta.db)، والسلفة الواصلة إلى حساب حركة tr فيها to وحده فلا تُحسب دخلاً. */
const dbiIs=o=>!!(o&&o.kind==='loan'&&o.meta&&o.meta.nodue),dbiR=v=>Math.round((+v||0)*100)/100,dbiLeft=i=>dbiR(i.a-i.p);
const DBI={id:'',open:'',pay:'',from:'',man:0,mode:'auto',sel:[],amt:'',d:'',acc:null};
/* قراءة البنود كاملة الحقول، بلا حفظ: يُعطى كل بند معرّفاً ثابتاً، وما سُدّد قبل وجود السجل يُجمع دفعات بحسب تاريخه. والدين بلا بنود بند واحد بمبلغه */
function dbiNorm(o){const m=o.meta||{},I0=Array.isArray(m.items)&&m.items.length?m.items:null,used=new Set();let I;
 if(I0){I0.forEach(x=>x.id&&used.add(x.id));I=I0.map((x,k)=>{let id=x.id;if(!id){id='i'+k;while(used.has(id))id+='x';used.add(id)}return {...x,id,a:dbiR(x.a),p:dbiR(x.p),n:x.n||'بلا وصف'}})}
 else{const b=dbiR(m.bal!=null?m.bal:o.amount);I=b>0?[{id:'i0',a:b,p:0,n:'أصل الدين'}]:[]}
 const P=(Array.isArray(m.pays)?m.pays:[]).map(p=>({...p,v:dbiR(p.v),its:(p.its||[]).map(z=>({...z}))})),G={};
 I.forEach(x=>{const got=P.reduce((s,p)=>s+p.its.filter(z=>z.id===x.id).reduce((a,z)=>a+(+z.v||0),0),0),r=dbiR(x.p-got);if(r>.004){const k=x.pd||'';(G[k]=G[k]||[]).push({id:x.id,v:r})}});
 Object.keys(G).forEach(k=>P.push({id:'old'+(k||'0'),d:k,v:dbiR(G[k].reduce((s,z)=>s+z.v,0)),its:G[k],old:1}));
 return {items:I,pays:P}}
const dbiSum=I=>dbiR(I.reduce((s,x)=>s+Math.max(0,dbiLeft(x)),0));
const dbiTs=d=>{const t=d?Date.parse(d):NaN;return isNaN(t)?9e15:t};
const dbiD=d=>{const p=String(d||'').split('-');return p.length===3?(+p[2])+'/'+(+p[1])+'/'+p[0]:p.length===2?(+p[1])+'/'+p[0]:d||''};
const dbiNum=v=>dbiR(parseFloat(finDigits(v||'').replace(/,/g,'')));
const dbiOb=()=>FIN.ob.find(x=>x.id===DBI.id);
/* التوزيع التلقائي: الأقرب إلى المبلغ أولاً، وعند التساوي الأقدم، وما زاد ينتقل إلى الأقرب إلى الباقي */
function dbiAlloc(I,amt){const L=I.map(x=>({id:x.id,left:dbiLeft(x),ts:dbiTs(x.d)})).filter(x=>x.left>0),out=[];let r=dbiR(amt);if(!(r>0)||r>L.reduce((s,x)=>s+x.left,0)+.004)return null;
 while(r>.004&&L.length){L.sort((a,b)=>Math.abs(a.left-r)-Math.abs(b.left-r)||a.ts-b.ts);const x=L.shift(),v=Math.min(x.left,r);out.push({id:x.id,v:dbiR(v)});r=dbiR(r-v)}return out}
/* بترتيب اختيار يحيى */
function dbiPick(I,ids,amt){let r=dbiR(amt);const out=[];ids.forEach(id=>{const x=I.find(z=>z.id===id);if(!x)return;const v=dbiR(Math.min(dbiLeft(x),Math.max(0,r)));out.push({id,v});r=dbiR(r-v)});return r>.004?null:out}
/* أحدث نسخة من الدين قبل أي تعديل، حتى لا يُكتب فوق ما عُدّل من جهاز آخر */
async function dbiFresh(o){try{const r=await sb.from('fin_ob').select('*').eq('id',o.id);const x=((r&&r.data)||[]).find(z=>z.id===o.id);if(x&&(+x.updated||0)>(+o.updated||0))Object.assign(o,x,{cat:finCatN(x.cat),amount:+x.amount})}catch(e){}return o}
async function dbiSave(o,N){const b=dbiSum(N.items),m={...(o.meta||{}),items:N.items,pays:N.pays,bal:b};if(b>0)delete m.paid;else m.paid=finToday();const r={...o,amount:b,active:b>0,meta:m};if(!(await finPut('fin_ob',r)))return false;Object.assign(o,r);return true}
const dbiShort=t=>String(t||'').replace(/^\s*(دين شخصي|دين)\s+/,'').trim()||'الدين';
const dbiTxTs=d=>!d||d===finToday()?Date.now():new Date(d+'T12:00').getTime();
/* السداد: حركة واحدة، ثم البنود. وإن تعذّر حفظ البنود حُذفت الحركة */
async function dbiPay(o,its,d,acc){await dbiFresh(o);const N=dbiNorm(o);its=its.filter(z=>z.v>0);const v=dbiR(its.reduce((s,z)=>s+z.v,0));if(!(v>0))return null;
 if(its.some(z=>{const x=N.items.find(i=>i.id===z.id);return !x||z.v>dbiLeft(x)+.004})){toast('تغيّر المتبقي في أحد البنود، فراجع التوزيع');return null}
 const pid=finUid(),nm=its.map(z=>N.items.find(i=>i.id===z.id).n),tx={id:finUid(),ts:dbiTxTs(d),amount:v,cur:o.cur||finSet().cur,kind:'out',cat:'أقساط وتمويل',ent:o.ent,note:('سداد '+dbiShort(o.title)+': '+(nm.length===1?nm[0]:nm.length+' بنود')).slice(0,120),src:'ob',meta:Object.assign({ob:o.id,due:o.due,ty:['دين لشخص'],db:{pid,its}},acc?{acc}:{}),created:Date.now()};
 if(!(await finPut('fin_tx',tx)))return null;
 its.forEach(z=>{const x=N.items.find(i=>i.id===z.id);x.p=dbiR(x.p+z.v);x.pd=d});N.pays.push(Object.assign({id:pid,d,v,its,tx:tx.id,at:Date.now()},acc?{acc}:{}));
 if(!(await dbiSave(o,N))){await finDel('fin_tx',tx.id);return null}FIN.tx.unshift(tx);FIN.tx.sort((a,b)=>b.ts-a.ts);return tx}
const dbiLast=P=>P.filter(p=>p.at).sort((a,b)=>b.at-a.at)[0]||null;
async function dbiUndo(o,pid){await dbiFresh(o);const N=dbiNorm(o),p=N.pays.find(x=>x.id===pid);if(!p)return false;N.pays=N.pays.filter(x=>x!==p);
 p.its.forEach(z=>{const x=N.items.find(i=>i.id===z.id);if(!x)return;x.p=Math.max(0,dbiR(x.p-z.v));const l=N.pays.filter(q=>q.its.some(y=>y.id===z.id)).map(q=>q.d).filter(Boolean).sort().pop();if(l)x.pd=l;else delete x.pd});
 if(!(await dbiSave(o,N)))return false;if(p.tx&&await finDel('fin_tx',p.tx))FIN.tx=FIN.tx.filter(t=>t.id!==p.tx);return true}
/* السلفة الواصلة إلى حساب */
async function dbiIn(o,v,d,acc,n){const tx={id:finUid(),ts:dbiTxTs(d),amount:v,cur:o.cur||finSet().cur,kind:'tr',cat:'تحويل بين حساباتي',ent:o.ent,note:('سلفة ('+dbiShort(o.title)+'): '+n).slice(0,120),src:'ob',meta:{to:acc,ob_debt:o.id},created:Date.now()};if(!(await finPut('fin_tx',tx)))return null;FIN.tx.unshift(tx);FIN.tx.sort((a,b)=>b.ts-a.ts);return tx}

/* ——— الصفحة ——— */
const dbiAccs=()=>finAccs().filter(a=>!finOwe(a)&&a.b!=='tabby');
const dbiAccSel=(id,v,none)=>`<select id="${id}" class="f"><option value="">${none}</option>${dbiAccs().map(a=>`<option value="${a.id}" ${v===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`;
const dbiDefAcc=o=>{const A0=dbiAccs(),L=dbiNorm(o).pays.filter(p=>p.at&&p.acc).sort((a,b)=>b.at-a.at)[0],m=o.meta||{};return (A0.find(a=>L&&a.id===L.acc)||A0.find(a=>a.id===m.acc)||A0[0]||{}).id||''};
const dbiHd=(t,x)=>`<div class="hd"><h2>${t}</h2><button type="button" class="ib" data-act="${x}" aria-label="إغلاق">${ic('x')}</button></div>`;
function dbiRow(o,x,N){const f=v=>finFmt(v,o.cur),L=dbiLeft(x),op=DBI.open===x.id,py=DBI.pay===x.id,H=N.pays.filter(p=>p.its.some(z=>z.id===x.id));
 return `<div class="dbi-r" data-i="${esc(x.id)}"><div class="dbi-m"><button type="button" class="dbi-n" data-act="dbi_open" data-i="${esc(x.id)}" aria-expanded="${op}"><b>${esc(x.n)}</b><small>${esc([dbiD(x.d),x.p>0?'سُدّد '+f(x.p)+' من '+f(x.a):'',x.sub&&x.sub.length?'له تفاصيل':''].filter(Boolean).join(' · ')||'بلا تاريخ')}</small></button><i>${f(L)}</i><button type="button" class="btn s" data-act="dbi_one" data-i="${esc(x.id)}" aria-expanded="${py}">سدّدت</button></div>
 ${py?`<div class="dbi-f"><div class="chips"><button type="button" class="chip on" data-act="dbi_ofull">كامل الباقي</button><button type="button" class="chip" data-act="dbi_opart">جزء منه</button></div><div class="fnamt sm"><input id="dbi_oa" inputmode="decimal" enterkeyhint="done" value="${L}" aria-label="المبلغ الذي سدّدته"><span>${o.cur==='AED'||!o.cur?'د.إ':esc(o.cur)}</span></div><div class="two"><div><label class="l" for="dbi_od">التاريخ</label><input id="dbi_od" class="f" type="date" value="${finToday()}" max="${finToday()}"></div><div><label class="l" for="dbi_oc">من حساب</label>${dbiAccSel('dbi_oc',dbiDefAcc(o),'بلا حساب')}</div></div><button type="button" class="btn w" data-act="dbi_ook" data-i="${esc(x.id)}">✓ سجّل السداد</button></div>`:''}
 ${op?`<div class="dbi-x">${x.sub&&x.sub.length?x.sub.map(z=>`<div class="kv"><span>${esc(z.n)}</span><b>${f(z.a)}</b></div>`).join(''):''}${(x.inc||[]).map(z=>`<div class="kv"><span>＋ زيادة ${esc(dbiD(z.d))}</span><b>${f(z.v)}</b></div>`).join('')}${H.map(p=>`<div class="kv"><span>✓ سُدّد ${esc(dbiD(p.d)||'بلا تاريخ')}</span><b>${f(p.its.filter(z=>z.id===x.id).reduce((s,z)=>s+z.v,0))}</b></div>`).join('')}<div class="dbi-b"><button type="button" class="tbp" data-act="dbi_inc" data-i="${esc(x.id)}">＋ زد عليه</button><button type="button" class="tbp" data-act="dbi_ed" data-i="${esc(x.id)}">✎ عدّل</button><button type="button" class="tbp" data-act="dbi_del" data-i="${esc(x.id)}">🗑 احذف</button></div></div>`:''}</div>`}
const dbiKey=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
function sheetDbi(id){if(id&&id!==DBI.id){DBI.open='';DBI.pay=''}DBI.id=id||DBI.id;const o=dbiOb();if(!o)return;const N=dbiNorm(o),f=v=>finFmt(v,o.cur),srt=dbiKey('dbiSort','d'),open=N.items.filter(x=>dbiLeft(x)>.004).sort(srt==='a'?(a,b)=>dbiLeft(b)-dbiLeft(a):(a,b)=>dbiTs(a.d)-dbiTs(b.d)),left=dbiSum(N.items),all=dbiR(N.items.reduce((s,x)=>s+x.a,0)),pd=dbiR(all-left),P=N.pays.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||'')||(b.at||0)-(a.at||0)),last=dbiLast(N.pays),nm=i=>(N.items.find(x=>x.id===i)||{}).n||'بند محذوف',y=$('#sheet')&&$('#sheet [data-dbi]')?$('#sheet').scrollTop:0;
 openSheet(`<div data-dbi="${esc(o.id)}">${dbiHd('🤝 '+esc(o.title),'dbi_close')}
 <div class="card dbi-h"><small>${left>0?'المتبقي':'سُدّد كله'}</small><b class="dbi-t">${f(left)}</b><i class="dbi-p" role="img" aria-label="سُدّد ${all?Math.round(pd*100/all):0}%"><em style="width:${all?Math.min(100,pd*100/all).toFixed(1):0}%"></em></i><div class="dbi-s"><span>سُدّد ${f(pd)}</span><span>الأصل ${f(all)}</span></div></div>
 <div class="dbi-a"><button type="button" class="btn g" data-act="dbi_new">＋ بند جديد</button>${left>0?'<button type="button" class="btn" data-act="dbi_pay">✓ سدّد مبلغاً</button>':''}</div>
 ${open.length?`<details class="dbi-g" data-k="o" ${dbiKey('dbiFo','1')==='1'?'open':''}><summary><span>📋 البنود القائمة (${open.length})</span><b>${f(left)}</b></summary>${open.length>1?`<div class="chips dbi-o"><button type="button" class="chip ${srt==='d'?'on':''}" data-act="dbi_srt" data-k="d">بالتاريخ</button><button type="button" class="chip ${srt==='a'?'on':''}" data-act="dbi_srt" data-k="a">بالمبلغ</button></div>`:''}<div class="card dbi-l">${open.map(x=>dbiRow(o,x,N)).join('')}</div></details>`:''}
 ${P.length?`<details class="dbi-g" data-k="p" ${dbiKey('dbiFp','1')==='1'?'open':''}><summary><span>✅ المبالغ المسدَّدة (${P.length})</span><b>${f(P.reduce((s,p)=>s+p.v,0))}</b></summary><div class="card dbi-l">${P.map(p=>{const one=p.its.length===1,ac=p.acc&&finAcc(p.acc),full=z=>{const x=N.items.find(i=>i.id===z.id);return x&&dbiLeft(x)<=.004?'':' · جزء منه'};return `<div class="dbi-r"><div class="dbi-m"><span class="dbi-n"><b>${esc(one?nm(p.its[0].id):p.its.length+' بنود بدفعة واحدة')}</b><small>${esc((p.d?dbiD(p.d):'بلا تاريخ سداد')+(one?full(p.its[0]):'')+(ac?' · من '+finAccName(ac):''))}</small></span><i class="dbi-ok">${f(p.v)}</i>${last&&last.id===p.id?`<button type="button" class="ib" data-act="dbi_undo" data-p="${esc(p.id)}" aria-label="تراجع عن هذا السداد">↶</button>`:''}</div>${one?'':p.its.map(z=>`<div class="kv"><span>${esc(nm(z.id)+full(z))}</span><b>${f(z.v)}</b></div>`).join('')}</div>`}).join('')}</div></details>`:''}
 <button type="button" class="btn g w" style="margin-top:14px" data-act="dbi_form">✎ تعديل بيانات الدين</button></div>`);
 if(y)$('#sheet').scrollTop=y;
 document.querySelectorAll('#sheet .dbi-g').forEach(g=>g.addEventListener('toggle',()=>{try{localStorage.setItem(g.dataset.k==='o'?'dbiFo':'dbiFp',g.open?'1':'0')}catch(e){}}))}
/* ——— سدّد مبلغاً ——— */
function sheetDbiPay(){const o=dbiOb();if(!o)return;if(!DBI.d)DBI.d=finToday();if(DBI.acc==null)DBI.acc=dbiDefAcc(o);
 openSheet(`${dbiHd('✓ سداد '+esc(dbiShort(o.title)),'dbi_back')}
 <div class="fnamt"><input id="dbi_a" inputmode="decimal" enterkeyhint="done" value="${esc(DBI.amt)}" placeholder="0" aria-label="المبلغ"><span>${o.cur==='AED'||!o.cur?'د.إ':esc(o.cur)}</span></div>
 <div class="two"><div><label class="l" for="dbi_d">التاريخ</label><input id="dbi_d" class="f" type="date" value="${DBI.d}" max="${finToday()}"></div><div><label class="l" for="dbi_c">من حساب</label>${dbiAccSel('dbi_c',DBI.acc,'بلا حساب')}</div></div>
 <div class="seg2 dbi-k" role="group" aria-label="طريقة السداد">${[['auto','سداد عام'],['pick','أختار البند']].map(([k,t])=>`<button type="button" class="btn ${DBI.mode===k?'':'g'}" data-act="dbi_mode" data-k="${k}" aria-pressed="${DBI.mode===k}">${t}</button>`).join('')}</div><div id="dbi_w"></div>
 <button type="button" class="btn w" style="margin-top:12px" data-act="dbi_ok" id="dbi_go">✓ سجّل السداد</button>`);
 const a=$('#dbi_a');a.oninput=()=>{DBI.amt=a.value;DBI.man=a.value.trim()?1:0;dbiDraw()};$('#dbi_d').onchange=e=>{DBI.d=e.target.value||finToday()};$('#dbi_c').onchange=e=>{DBI.acc=e.target.value};dbiDraw()}
/* التوزيع الحالي، أو سبب تعذّره */
function dbiPlan(){const o=dbiOb(),N=dbiNorm(o),v=dbiNum(DBI.amt),tot=dbiSum(N.items);if(DBI.mode==='auto'){if(!(v>0))return {N,e:'اكتب المبلغ لأعرض لك أين يُخصم.'};const r=dbiAlloc(N.items,v);return r?{N,v,its:r}:{N,v,bad:1,e:'المبلغ أكبر من المتبقي كله ('+finFmt(tot,o.cur)+').'}}
 const s=dbiR(DBI.sel.reduce((a,i)=>{const x=N.items.find(z=>z.id===i);return a+(x?dbiLeft(x):0)},0));if(!DBI.sel.length)return {N,v,s,e:'حدّد بنداً أو أكثر.'};const w=DBI.man?v:s;if(!(w>0))return {N,s,e:'اكتب المبلغ.'};const r=dbiPick(N.items,DBI.sel,w);return r?{N,v:w,s,its:r}:{N,v:w,s,bad:1,e:'المبلغ أكبر من المتبقي فيما اخترت ('+finFmt(s,o.cur)+'). حدّد بنداً آخر أو أنقص المبلغ.'}}
function dbiDraw(){const w=$('#dbi_w'),o=dbiOb();if(!w||!o)return;const P=dbiPlan(),f=v=>finFmt(v,o.cur),a=$('#dbi_a');
 if(DBI.mode==='pick'&&!DBI.man&&a&&document.activeElement!==a){DBI.amt=P.s?String(P.s):'';a.value=DBI.amt}
 const row=(x,s,v,c,b)=>`<${b?`button type="button" data-act="dbi_sel" data-i="${esc(x.id)}" aria-pressed="${c!=='of'}"`:'div'} class="dbi-r dbi-c"><span class="dbi-m"><span class="dbi-z ${c}">${c==='pt'?'½':c==='of'?'':'✓'}</span><span class="dbi-n"><b>${esc(x.n)}</b><small>${esc(s)}</small></span><i>${v}</i></span></${b?'button':'div'}>`,it=i=>P.N.items.find(x=>x.id===i),st=z=>{const r=dbiR(dbiLeft(it(z.id))-z.v);return r>.004?'يبقى منه '+f(r):'يُسدَّد كاملاً'};let h='';
 if(DBI.mode==='auto')h=P.its?`<div class="sec"><span>✨ يُخصم من الأقرب إلى المبلغ</span></div><div class="card dbi-l">${P.its.map(z=>row(it(z.id),st(z),f(z.v),dbiLeft(it(z.id))-z.v>.004?'pt':'')).join('')}</div><div class="spnote">ليس هذا ما تريد؟ اضغط «أختار البند».</div>`:'';
 else{const L=P.N.items.filter(x=>dbiLeft(x)>.004).sort((x,y)=>dbiTs(x.d)-dbiTs(y.d));h=`<div class="sec"><span>📋 من أي بند؟</span><b>${DBI.sel.length?'اخترت '+f(P.s):''}</b></div><div class="card dbi-l">${L.map(x=>{const z=P.its&&P.its.find(q=>q.id===x.id),on=DBI.sel.includes(x.id);return row(x,[dbiD(x.d),z?(z.v>0?st(z)+(dbiLeft(x)-z.v>.004?' بعد '+f(z.v):''):'لا يصله شيء من المبلغ'):''].filter(Boolean).join(' · ')||'بلا تاريخ',f(dbiLeft(x)),!on?'of':z&&dbiLeft(x)-z.v>.004?'pt':'',1)}).join('')}</div>`}
 const y=$('#sheet')?$('#sheet').scrollTop:0;w.innerHTML=h+(P.e?`<div class="spnote ${P.bad?'dbi-e':''}" role="status">${esc(P.e)}</div>`:'')+(P.its?`<div class="kv" style="margin-top:12px"><span>المتبقي بعد السداد</span><b>${f(dbiSum(P.N.items)-P.v)}</b></div>`:'');if($('#sheet'))$('#sheet').scrollTop=y;const g=$('#dbi_go');if(g)g.disabled=!P.its}
/* ——— بند جديد، أو زيادة، أو تعديل ——— */
function sheetDbiEd(k,i){const o=dbiOb();if(!o)return;const N=dbiNorm(o),x=i&&N.items.find(z=>z.id===i);if(k!=='new'&&!x)return;const ed=k==='ed',cu=o.cur==='AED'||!o.cur?'د.إ':esc(o.cur),full=!x||!x.d||x.d.length===10;
 openSheet(`${dbiHd(k==='new'?'＋ بند جديد':ed?'✎ تعديل البند':'＋ زيادة على البند','dbi_back')}
 ${k==='inc'?`<div class="spnote" style="margin-bottom:8px">«${esc(x.n)}»، المتبقي فيه ${finFmt(dbiLeft(x),o.cur)}.</div>`:''}
 <div class="fnamt"><input id="dbi_ea" inputmode="decimal" enterkeyhint="done" value="${ed?x.a:''}" placeholder="0" aria-label="المبلغ"><span>${cu}</span></div>
 ${ed&&x.p>0?`<small class="muted">أصل البند. سُدّد منه ${finFmt(x.p,o.cur)}، فلا يقل عنه.</small>`:''}
 ${k==='inc'?'':`<label class="l" for="dbi_en">السبب</label><input id="dbi_en" class="f" value="${ed?esc(x.n):''}" placeholder="مثل: سلفة لرسوم الدراسة">`}
 <div class="two"><div><label class="l" for="dbi_ed">التاريخ</label><input id="dbi_ed" class="f" type="${full?'date':'text'}" value="${ed?esc(x.d||''):finToday()}" max="${finToday()}"></div>${ed?'':`<div><label class="l" for="dbi_ec">وصل إلى حساب</label>${dbiAccSel('dbi_ec','','لم يصل إلى حساب')}</div>`}</div>
 ${ed?'':'<small class="muted">إن اخترت حساباً زاد رصيده، ولا يُحسب المبلغ دخلاً. وإن كان ديناً قديماً فاتركه بلا حساب.</small>'}
 <button type="button" class="btn w" style="margin-top:14px" data-act="dbi_esave" data-k="${k}" data-i="${esc(i||'')}">✓ احفظ</button>`);
 if(!ed)setTimeout(()=>{const a=$('#dbi_ea');a&&a.focus()},60)}
const dbiBusy=(el,on)=>{if(el)el.disabled=on};
Object.assign(A,{
 dbi_close:()=>{const f=DBI.from;DBI.from='';DBI.open=DBI.pay='';if(f==='all'){sheetFinObAll();setTimeout(()=>typeof finHubBar==='function'&&finHubBar(),0)}else if(f==='debt'){sheetFinDebt();setTimeout(()=>typeof finHubBar==='function'&&finHubBar(),0)}else closeSheet()},
 dbi_back:()=>sheetDbi(),
 dbi_form:()=>sheetFinOb(DBI.id),
 dbi_open:d=>{DBI.open=DBI.open===d.i?'':d.i;DBI.pay='';sheetDbi()},
 dbi_one:d=>{DBI.pay=DBI.pay===d.i?'':d.i;DBI.open='';sheetDbi()},
 dbi_srt:d=>{try{localStorage.setItem('dbiSort',d.k)}catch(e){}sheetDbi()},
 dbi_ofull:(d,el)=>{const x=dbiNorm(dbiOb()).items.find(z=>z.id===DBI.pay),a=$('#dbi_oa');if(x&&a)a.value=dbiLeft(x);el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el))},
 dbi_opart:(d,el)=>{const a=$('#dbi_oa');el.parentNode.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b===el));if(a){a.value='';a.focus()}},
 dbi_ook:async(d,el)=>{const o=dbiOb();if(!o)return;const x=dbiNorm(o).items.find(z=>z.id===d.i),v=dbiNum($('#dbi_oa').value);if(!x)return;if(!(v>0)){toast('اكتب المبلغ');return}if(v>dbiLeft(x)+.004){toast('المبلغ أكبر من المتبقي في البند ('+finFmt(dbiLeft(x),o.cur)+')');return}dbiBusy(el,true);
  const t=await dbiPay(o,[{id:d.i,v}],$('#dbi_od').value||finToday(),$('#dbi_oc').value);if(!t){dbiBusy(el,false);return}DBI.pay='';render();sheetDbi();toast('✓ سُجّل السداد، والمتبقي '+finFmt(o.amount,o.cur))},
 dbi_pay:()=>{Object.assign(DBI,{mode:'auto',sel:[],amt:'',man:0,d:finToday(),acc:null,pay:'',open:''});sheetDbiPay();setTimeout(()=>{const a=$('#dbi_a');a&&a.focus()},60)},
 dbi_mode:d=>{const a=$('#dbi_a');if(a)a.blur();DBI.mode=d.k;if(d.k==='auto'&&!DBI.man)DBI.amt='';if(a)a.value=DBI.amt;document.querySelectorAll('#sheet .dbi-k .btn').forEach(b=>{const on=b.dataset.k===d.k;b.classList.toggle('g',!on);b.setAttribute('aria-pressed',on)});dbiDraw()},
 dbi_sel:d=>{const a=$('#dbi_a');if(a)a.blur();DBI.sel=DBI.sel.includes(d.i)?DBI.sel.filter(x=>x!==d.i):[...DBI.sel,d.i];dbiDraw()},
 dbi_ok:async(d,el)=>{const o=dbiOb(),P=o&&dbiPlan();if(!P||!P.its)return;dbiBusy(el,true);const t=await dbiPay(o,P.its,DBI.d||finToday(),DBI.acc);if(!t){dbiBusy(el,false);dbiDraw();return}render();sheetDbi();$('#sheet').scrollTop=0;toast(o.amount>0?'✓ سُجّل السداد، والمتبقي '+finFmt(o.amount,o.cur):'✓ سُدّد الدين كله، الحمد لله')},
 dbi_undo:async d=>{const o=dbiOb(),p=o&&dbiNorm(o).pays.find(x=>x.id===d.p);if(!p||!confirm(`التراجع عن سداد ${finFmt(p.v,o.cur)}؟ تُحذف حركته، ويعود ما سُدّد إلى ${p.its.length>1?'بنوده':'بنده'}.`))return;if(await dbiUndo(o,p.id)){render();sheetDbi();toast('↶ عاد المبلغ إلى الدين')}},
 dbi_new:()=>sheetDbiEd('new'),dbi_inc:d=>sheetDbiEd('inc',d.i),dbi_ed:d=>sheetDbiEd('ed',d.i),
 dbi_esave:async(d,el)=>{const o=dbiOb();if(!o)return;const v=dbiNum($('#dbi_ea').value),n=$('#dbi_en')?$('#dbi_en').value.trim():'',dt=($('#dbi_ed').value||'').trim(),ac=$('#dbi_ec')?$('#dbi_ec').value:'';if(!(v>0)){toast('اكتب المبلغ');return}if(d.k!=='inc'&&!n){toast('اكتب السبب');$('#dbi_en').focus();return}dbiBusy(el,true);
  await dbiFresh(o);const N=dbiNorm(o),x=d.i&&N.items.find(z=>z.id===d.i);let tx=null,old=null;const stop=m=>{if(m)toast(m);dbiBusy(el,false)};if(d.k!=='new'&&!x)return stop('لم يعد هذا البند موجوداً');
  if(d.k==='ed'){if(v<x.p-.004)return stop('لا يقل المبلغ عن المسدَّد منه ('+finFmt(x.p,o.cur)+')');const t=x.tx&&!(x.inc||[]).length&&FIN.tx.find(z=>z.id===x.tx);if(t&&Math.abs(t.amount-v)>.004){if(!confirm('هذا البند مرتبط بحركة وصوله إلى حسابك ('+finFmt(t.amount,t.cur)+'). يتغيّر مبلغها معه، أتابع؟'))return stop();old=t;tx={...t,amount:v}}x.a=v;x.n=n;if(dt)x.d=dt;else delete x.d}
  else{if(ac){tx=await dbiIn(o,v,dt,ac,d.k==='inc'?x.n:n);if(!tx)return stop()}
   if(d.k==='inc'){x.a=dbiR(x.a+v);x.inc=[...(x.inc||[]),Object.assign({v,d:dt},tx?{tx:tx.id}:{})]}else N.items.push(Object.assign({id:finUid(),a:v,p:0,n},dt?{d:dt}:{},tx?{tx:tx.id}:{}))}
  if(!(await dbiSave(o,N))){if(tx&&!old&&await finDel('fin_tx',tx.id))FIN.tx=FIN.tx.filter(t=>t.id!==tx.id);return stop()}
  if(old&&await finPut('fin_tx',tx))Object.assign(old,tx);render();sheetDbi();toast(d.k==='ed'?'حُفظ البند ✓':'✓ صار المتبقي '+finFmt(o.amount,o.cur))},
 dbi_del:async d=>{const o=dbiOb();if(!o)return;await dbiFresh(o);const N=dbiNorm(o),x=N.items.find(z=>z.id===d.i);if(!x)return;if(x.p>0){toast('سُدّد جزء من هذا البند فلا يُحذف. تراجع عن السداد أولاً، أو عدّل مبلغه');return}
  const T=[x.tx,...(x.inc||[]).map(z=>z.tx)].filter(Boolean).map(i=>FIN.tx.find(t=>t.id===i)).filter(Boolean);if(!confirm(`حذف بند «${x.n}» (${finFmt(x.a,o.cur)})؟${T.length?' وتُحذف معه حركة وصوله إلى حسابك، فينقص رصيده.':''}`))return;
  N.items=N.items.filter(z=>z!==x);if(!N.items.length){toast('هذا آخر بند. احذف الدين نفسه من «تعديل بيانات الدين»');return}if(!(await dbiSave(o,N)))return;for(const t of T)if(await finDel('fin_tx',t.id))FIN.tx=FIN.tx.filter(z=>z!==t);DBI.open='';render();sheetDbi();toast('حُذف البند')}});

/* ——— الأبواب ——— */
/* الضغط على الدين في أي مكان يفتح صفحته، والنموذج خلف «✎ تعديل» */
{const _e=A.fn_ob_ed;A.fn_ob_ed=function(d){const o=FIN.ob.find(x=>x.id===d.id);if(!dbiIs(o))return _e.apply(this,arguments);DBI.from=document.querySelector('#sheet .obgs')?'all':document.querySelector('#sheet #db_x')?'debt':'';sheetDbi(d.id)}}
A.dbi_quick=d=>{A.fn_ob_ed({id:d.id});A.dbi_pay()};
/* لا يُسجَّل الدين كله مدفوعاً بضغطة من باب آخر */
{const _p=A.fn_ob_paid;A.fn_ob_paid=async function(d){const o=FIN.ob.find(x=>x.id===d.id);if(!dbiIs(o))return _p.apply(this,arguments);if(!d.q)A.dbi_quick(d);return null}}
/* النموذج: المبلغ والمتبقي من البنود، للقراءة */
{const _o=sheetFinOb;sheetFinOb=function(id){const r=_o.apply(this,arguments),o=id&&FIN.ob.find(x=>x.id===id);if(!dbiIs(o)||!(o.meta.items||[]).length)return r;['#ob_a','#ob_bal'].forEach(s=>{const i=$(s);if(i){i.value=dbiSum(dbiNorm(o).items);i.readOnly=true;i.setAttribute('aria-readonly','true');i.style.opacity='.65'}});const c=$('#ob_bal');if(c)c.insertAdjacentHTML('afterend','<small class="muted">يُحسب من بنود الدين.</small>');return r}}
{const _s=A.ob_save;A.ob_save=async function(d){const o=d&&d.id&&FIN.ob.find(x=>x.id===d.id),I=dbiIs(o)&&(o.meta.items||[]).length;if(I){await dbiFresh(o);const b=dbiSum(dbiNorm(o).items);['#ob_a','#ob_bal'].forEach(s=>{const i=$(s);if(i)i.value=b})}const was=o&&o.active,r=await _s.apply(this,arguments);if(I&&!was&&o.active&&!(o.amount>0)){const x={...o,active:false};if(await finPut('fin_ob',x))Object.assign(o,x);render()}return r}}
/* حركة السداد وحركة السلفة تتبعان الصفحة */
const dbiTx=x=>{const m=x&&x.meta||{},o=FIN.ob.find(z=>z.id===(m.db?m.ob:m.ob_debt));return dbiIs(o)?{o,pid:m.db&&m.db.pid,inn:!m.db}:null};
{const _u=A.ob_undo;A.ob_undo=async function(d){const x=FIN.tx.find(t=>t.id===d.id),z=x&&x.meta&&x.meta.db&&dbiTx(x);if(!z)return _u.apply(this,arguments);if(!confirm(`التراجع عن سداد «${z.o.title}» (${finFmt(x.amount,x.cur)})؟ تُحذف الحركة، ويعود المبلغ إلى بنوده.`))return;if(await dbiUndo(z.o,z.pid)){render();sheetFinPaid();toast('↶ عاد المبلغ إلى الدين')}}}
{const _d=A.tx_del;A.tx_del=async function(d){const x=FIN.tx.find(t=>t.id===d.id),z=x&&dbiTx(x);if(!z)return _d.apply(this,arguments);
 if(z.pid){if(!confirm('هذه الحركة سداد من «'+z.o.title+'». حذفها يعيد المبلغ إلى بنود الدين. أتابع؟'))return;if(await dbiUndo(z.o,z.pid)){FIN.tx=FIN.tx.filter(t=>t.id!==x.id);closeSheet();render();toast('حُذفت، وعاد المبلغ إلى الدين')}return}
 if(!confirm('هذه سلفة في «'+z.o.title+'». تُحذف حركتها وحدها، ويبقى بندها في الدين. أتابع؟'))return;if(!(await finDel('fin_tx',x.id)))return;FIN.tx=FIN.tx.filter(t=>t.id!==x.id);const N=dbiNorm(z.o);N.items.forEach(i=>{if(i.tx===x.id)delete i.tx;(i.inc||[]).forEach(y=>{if(y.tx===x.id)delete y.tx})});await dbiSave(z.o,N);closeSheet();render();toast('حُذفت')}}
{const _s=A.tx_save;A.tx_save=async function(d){const x=FIN.tx.find(t=>t.id===d.id),z=x&&dbiTx(x);if(!z)return _s.apply(this,arguments);const v=dbiNum(($('#tx_a')||{}).value),k=$('#tx_k');if(Math.abs(v-x.amount)>.004||(CU.tx&&CU.tx!==x.cur)){toast(z.pid?'لتغيير المبلغ تراجع عن السداد من صفحة الدين، ثم سجّله':'لتغيير المبلغ عدّل البند من صفحة الدين');return}
 if(k&&k.value!==x.kind&&[...k.options].some(p=>p.value===x.kind))k.value=x.kind;const kd=x.kind,r=await _s.apply(this,arguments);if(x.kind!==kd){x.kind=kd;await finPut('fin_tx',x)}
 if(z.pid){const N=dbiNorm(z.o),p=N.pays.find(q=>q.id===z.pid);if(p){const t=new Date(x.ts),nd=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),na=(x.meta||{}).acc||'';if(p.d!==nd||(p.acc||'')!==na){p.d=nd;if(na)p.acc=na;else delete p.acc;p.its.forEach(y=>{const i=N.items.find(q=>q.id===y.id);if(i)i.pd=N.pays.filter(q=>q.its.some(w=>w.id===i.id)).map(q=>q.d).filter(Boolean).sort().pop()});await dbiSave(z.o,N)}}}return r}}
{const _t=sheetFinTx;sheetFinTx=function(id){const r=_t.apply(this,arguments),x=FIN.tx.find(t=>t.id===id),z=x&&dbiTx(x),c=z&&$('#sheet .card');if(c)c.insertAdjacentHTML('beforebegin',`<button type="button" class="btn g w" style="margin-bottom:10px" data-act="dbi_go" data-id="${z.o.id}">🤝 افتح صفحة «${esc(z.o.title)}»</button>`);return r}}
A.dbi_go=d=>{DBI.from='';sheetDbi(d.id)};
