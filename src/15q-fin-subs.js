/* ——— «أي اشتراك؟»: القائمة الفرعية لبند «اشتراكات» (طلب يحيى 29 ديسمبر 2026) ———
   أولاً اشتراكاته المسجّلة في الالتزامات بأسعارها، ثم المنصات بحسب النوع. ويختار أكثر من واحد ما دام المبلغ يستوعب.
   تُحفظ في meta.subs=[{n:الاسم, ob:معرّف الالتزام إن وُجد}] في حركة واحدة. */
const SUB_CAT='اشتراكات';
const SUB_T=[['ai','🤖','ذكاء اصطناعي',['ChatGPT','Claude','Gemini','Perplexity','Copilot','NotebookLM','Midjourney']],
 ['tv','🎬','مشاهدة وترفيه',['Netflix','شاهد','YouTube Premium','Yango Play','Disney+','OSN+','Prime Video','Apple TV+','StarzPlay','TOD']],
 ['aud','🎧','صوت وموسيقى',['Spotify','أنغامي','Apple Music','Audible','Storytel']],
 ['st','☁️','تخزين وبرامج',['iCloud+','Google One','Microsoft 365','Dropbox','Notion','Zoom','Keeper','iLovePDF']],
 ['des','🎨','تصميم ومونتاج',['Canva','Adobe','CapCut','Figma','Envato']],
 ['soc','💬','تواصل وتوثيق',['Meta Verified','X Premium','Telegram Premium','Snapchat+','LinkedIn Premium']],
 ['shop','🛍','تسوق وتوصيل',['Amazon Prime','noon One','طلبات برو','Careem Plus','Deliveroo Plus']],
 ['lrn','📚','قراءة وتعلّم',['Kindle Unlimited','Coursera','Udemy','Duolingo','أبجد']],
 ['club','🏋','عضويات ومزايا',['نادٍ رياضي','فزعة','إسعاد','The Entertainer']],
 ['gm','🎮','ألعاب',['PlayStation Plus','Xbox Game Pass','Apple Arcade']]];
const SUB_ST={};/* fa: إضافة مصروف واحد، tx: تعديل حركة */
const subNew=()=>({L:[],t:''});
const subGet=eid=>{if(eid==='fa'||eid==='tx')return SUB_ST[eid]=SUB_ST[eid]||subNew();const r=FBX.rows.find(x=>x.id===eid)||FIN.rev.find(x=>x.rid===eid);return r?(r.sb=r.sb||subNew()):subNew()};
const subAmt=eid=>{const v=eid==='fa'?($('#fa_a')||{}).value:eid==='tx'?($('#tx_a')||{}).value:(FBX.rows.find(x=>x.id===eid)||{}).amount;const r=eid!=='fa'&&eid!=='tx'&&FBX.rows.find(x=>x.id===eid);if(r)return r.av==='sub'?0:rAed(r);{const q=FIN.rev.find(x=>x.rid===eid);if(q)return +q.amount||0}return finAed(parseFloat(finDigits(String(v||'')).replace(/,/g,''))||0,CU[eid])};
const subPrice=o=>Math.round(o.amount*(o.cur==='USD'&&finSet().cur!=='USD'?3.6725:1)*100)/100;
const subMine=()=>FIN.ob.filter(o=>o.active&&o.kind==='sub').map(o=>({ob:o.id,n:o.title,p:subPrice(o),a:+o.amount,c:o.cur==='USD'?'USD':''})).sort((a,b)=>a.n.localeCompare(b.n));
const subSum=e=>{const M=subMine();return Math.round(e.L.reduce((a,x)=>{const m=M.find(y=>y.ob===x.ob);return a+(m?m.p:0)},0)*100)/100};
const subFits=(e,p,amt)=>!e.L.length||!amt||!p||subSum(e)+p<=amt*1.01+.05;
/* هل يساوي المبلغ مجموع اشتراكات مسجّلة؟ يُقترح أقل عدد منها، ولا يُقترح إن تعددت الاحتمالات */
function subGuess(amt){const M=subMine().filter(m=>m.p>0&&m.p<=amt+.05).slice(0,18);if(!amt||!M.length)return null;let best=[],bn=4;
 const go=(i,s,P)=>{if(P.length&&Math.abs(s-amt)<.06){if(P.length<bn){best=[P.slice()];bn=P.length}else if(P.length===bn)best.push(P.slice());return}if(P.length>=3)return;for(let k=i;k<M.length;k++)if(s+M[k].p<=amt+.05)go(k+1,s+M[k].p,P.concat(M[k]))};go(0,0,[]);return best.length===1?best[0]:null}
function subBox(eid){const e=subGet(eid),amt=subAmt(eid),M=subMine(),on=x=>e.L.some(y=>x.ob?y.ob===x.ob:!y.ob&&y.n===x.n),sum=subSum(e),known=e.L.some(x=>x.ob),unk=e.L.some(x=>!x.ob);
 const low=M.map(m=>m.n.toLowerCase()).join(' | '),T=SUB_T.find(t=>t[0]===e.t),G=e.L.length?null:subGuess(amt);
 const extra=e.L.filter(x=>!x.ob&&!(T&&T[3].includes(x.n)));
 const c=(x,p)=>{const o=on(x),ok=o||subFits(e,p,amt);return `<button type="button" class="chip ${o?'on':''} ${ok?'':'subno'}" data-act="sub_tg" data-eid="${eid}" data-n="${esc(x.n)}" data-ob="${x.ob||''}" aria-pressed="${o}">${esc(x.n)}${p?` <b><bdi dir="ltr">${p}</bdi></b>`:''}</button>`};
 return `<div class="who subbox" data-eid="${eid}"><div class="whoh"><small>أي اشتراك؟ <i>يمكن اختيار أكثر من واحد</i></small></div>
 ${G?`<button type="button" class="btn g subg" data-act="sub_g" data-eid="${eid}">✓ المبلغ يطابق: ${G.map(x=>esc(x.n)).join(' + ')}</button>`:''}
 ${M.length?`<div class="whog"><small>اشتراكاتي المسجّلة</small><div class="chips">${M.map(m=>c(m,m.p)).join('')}</div></div>`:''}
 <div class="whog"><small>منصات أخرى بحسب النوع</small><div class="chips">${SUB_T.map(([k,i,t])=>`<button type="button" class="chip subt ${e.t===k?'sel':''}" data-act="sub_t" data-eid="${eid}" data-v="${k}" aria-expanded="${e.t===k}">${i} ${t}</button>`).join('')}</div></div>
 ${T?`<div class="whog subp"><small>${T[2]}</small><div class="chips">${T[3].filter(n=>!low.includes(n.toLowerCase())).map(n=>c({n},0)).join('')}<button type="button" class="chip" data-act="sub_new" data-eid="${eid}">＋ اسم آخر</button></div></div>`:''}
 ${extra.length?`<div class="chips whob">${extra.map(x=>c(x,0)).join('')}</div>`:''}
 ${e.L.length&&amt&&known?`<div class="subs ${sum>amt*1.01+.05?'bad':''}">المختار <b>${finFmt(sum)}</b> من <b>${finFmt(amt)}</b>${sum>amt*1.01+.05?' · أكثر من المبلغ':amt-sum>.05?` · ${unk?'والباقي لما اخترته بلا سعر مسجّل':'بقي '+finFmt(Math.round((amt-sum)*100)/100)}`:' · مطابق ✓'}</div>`:''}</div>`}
const subClean=e=>e&&e.L.length?e.L.map(x=>x.ob?{n:x.n,ob:x.ob}:{n:x.n}):null;
function subDraw(eid){const o=document.querySelector(`#sheet .subbox[data-eid="${eid}"]`);if(o)o.outerHTML=subBox(eid)}
Object.assign(A,{
 sub_tg:d=>{const e=subGet(d.eid),i=e.L.findIndex(y=>d.ob?y.ob===d.ob:!y.ob&&y.n===d.n);if(i>=0)e.L.splice(i,1);else{const m=d.ob&&subMine().find(x=>x.ob===d.ob);if(m&&!subFits(e,m.p,subAmt(d.eid))){toast('المبلغ لا يستوعب «'+m.n+'» مع ما اخترته');return}e.L.push(d.ob?{n:d.n,ob:d.ob}:{n:d.n})}subSync(d.eid);subDraw(d.eid)},
 sub_t:d=>{const e=subGet(d.eid);e.t=e.t===d.v?'':d.v;subDraw(d.eid)},
 sub_g:d=>{const e=subGet(d.eid),G=subGuess(subAmt(d.eid));if(G)e.L=G.map(x=>({n:x.n,ob:x.ob}));subSync(d.eid);subDraw(d.eid)},
 sub_new:d=>{const n=(prompt('اسم المنصة أو الاشتراك')||'').trim().slice(0,40);if(!n)return;const e=subGet(d.eid);if(!e.L.some(x=>x.n===n))e.L.push({n});subDraw(d.eid)}});
/* «أضف مصروفات»: لكل سطر اشتراك */
{const _s=sheetFbx;sheetFbx=function(){const o=_s.apply(this,arguments);FBX.rows.forEach(r=>{if(r.dup||r.cat!==SUB_CAT)return;const w=document.querySelector(`#fbx_l .who[data-w="${r.id}"]`);if(!w)return;w.insertAdjacentHTML('afterend',subBox(r.id));
  const a=document.querySelector(`#fbx_l input[data-f=amount][data-id="${r.id}"]`);a&&a.addEventListener('input',()=>subDraw(r.id))});return o}}
/* إضافة مصروف واحد، ثم تعديل الحركة */
{const _s=sheetFinAdd;sheetFinAdd=function(cat,kind){SUB_ST.fa=subNew();const r=_s.apply(this,arguments);if(cat===SUB_CAT&&kind!=='in'){const b=$('#sheet .fasave');b&&b.insertAdjacentHTML('beforebegin',subBox('fa'));const a=$('#fa_a');a&&a.addEventListener('input',()=>subDraw('fa'))}return r}}
let SUB_PEND=null;
{const _f=A.fa_save;A.fa_save=async function(){const ad=FIN.add;SUB_PEND=ad&&ad.cat===SUB_CAT?subClean(SUB_ST.fa):null;try{return await _f.apply(this,arguments)}finally{SUB_PEND=null}}}
{const _p=finPut;finPut=function(t,x){if(SUB_PEND&&t==='fin_tx'&&x&&x.cat===SUB_CAT&&!(x.meta&&x.meta.subs)){x.meta={...(x.meta||{}),subs:SUB_PEND};SUB_PEND=null}return _p.apply(this,arguments)}}
{const _s=sheetFinTx;sheetFinTx=function(id){const r=_s.apply(this,arguments),x=FIN.tx.find(t=>t.id===id);SUB_ST.tx={L:((x&&x.meta&&x.meta.subs)||[]).map(y=>({...y})),t:''};
 const c=$('#tx_c'),put=()=>{const o=$('#sheet .subbox');if(c.value===SUB_CAT&&$('#tx_k').value==='out'){if(!o)c.insertAdjacentHTML('afterend',subBox('tx'))}else if(o)o.remove()};if(c){put();c.addEventListener('change',put);const k=$('#tx_k');k&&k.addEventListener('change',put);const a=$('#tx_a');a&&a.addEventListener('input',()=>subDraw('tx'))}return r}}
{const _t=A.tx_save;A.tx_save=async function(d){const x=FIN.tx.find(t=>t.id===d.id);if(x){const c=$('#tx_c');x.meta={...(x.meta||{})};const L=c&&c.value===SUB_CAT?subClean(SUB_ST.tx):null;if(L)x.meta.subs=L;else delete x.meta.subs}return _t.apply(this,arguments)}}
{const _t=finTxRow;finTxRow=function(x){const h=_t.apply(this,arguments),L=x.meta&&x.meta.subs;return L&&L.length?h.replace('</small></span><b class="fta',` · 🔁 ${L.map(y=>esc(y.n)).join('، ')}</small></span><b class="fta`):h}}
