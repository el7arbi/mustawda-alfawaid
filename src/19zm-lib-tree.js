/* ——— المكتبات (شجرة): طي المجلدات الداخلية، والبحث داخل المكتبة (ملاحظة يحيى، 28 ديسمبر 2026) ———
   المجلد الذي تحته مجلدات مطوي في الأصل ويظهر عدد ما تحته، وتُحفظ حاله مع حال الرفوف (mapst2) بمفتاح «المكتبة|الرف|المسار».
   وبحث المكتبة يعرض الرفوف والمجلدات ثم الفوائد في مكانه، بلا إعادة رسم للصفحة. ولا يظهر في مكتبة الرفوف الخاصة، ولا تدخله فوائدها. */
const trCn=n=>lpCn(n,'مجلد واحد','مجلدان','مجلدات','مجلداً');
function trUl(o,top,f,nb,base,st){const E=top?tpSort(Object.entries(o),top):Object.entries(o),at=p=>`data-act="topic" data-p="${esc(p)}" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}"`;
 return '<ul>'+E.map(([k,v])=>{const c=Object.keys(v.k).length,key=base+'|'+v.path,op=c&&st.o.includes(key);
  if(!c)return `<li><div class="n" ${at(v.path)}><span>📒 ${esc(k)}</span><span class="cnt">${v.c}</span></div></li>`;
  return `<li><div class="n trf"><span class="nbl" data-act="mtog" data-k="${esc(key)}">📒 ${esc(k)}<small class="mini">${trCn(c)}</small></span><span class="cnt">${v.c}</span><button class="tg ${op?'op':''}" data-act="mtog" data-k="${esc(key)}" aria-expanded="${op?'true':'false'}" aria-label="${op?'طيّ':'فتح'} ${esc(k)}">${ic('chev')}</button></div>
  ${op?`<div class="n allnb" ${at(v.path)}><span>📚 كل فوائد هذا المجلد</span><span class="cnt">${v.c}</span></div>${trUl(v.k,'',f,nb,base,st)}`:''}</li>`}).join('')+'</ul>'}
/* بحث واحد لكل مكتبة يشمل رفوفها ومجلداتها وفوائدها (طلب يحيى: لا أكثر من مكان للبحث) */
const trFind=f=>f===VAULT_LIB?'':`<div class="tqbar"><label class="searchbar">${ic('search')}<input type="search" class="tqi" value="${S.tqs&&S.tqs.f===f?esc(S.tqs.q):''}" data-f="${esc(f)}" placeholder="ابحث في رفوفها وفوائدها…" aria-label="ابحث في مكتبة ${esc(f)}"></label><div class="tqr" aria-live="polite"></div></div>`;
function trSearch(f,q){const W=norm(q).split(/\s+/).filter(Boolean),hit=t=>{const n=norm(t);return W.every(w=>n.includes(w))},L=S.items.filter(i=>i.field===f&&!isVault(i)),D={},add=(n,p)=>{const P=String(p||'').split('>').map(x=>x.trim()).filter(Boolean);P.forEach((s,k)=>{const full=P.slice(0,k+1).join(' > '),id=n+'|'+full;D[id]=D[id]||{n,p:full,s,up:P.slice(0,k).join(' ← ')}})};
 L.forEach(i=>add(i.notebook||'بلا رف',i.topic));Object.entries(PREFS.subs||{}).forEach(([k,a])=>{const [x,n]=k.split('|');if(x===f)(a||[]).forEach(p=>add(n,p))});
 return {sh:[...new Set((((SHELVES.find(d=>d.n===f)||{}).nb)||[]).concat(L.map(i=>i.notebook||'بلا رف')))].filter(hit),fo:Object.values(D).filter(x=>hit(x.s)),it:L.filter(i=>hit([i.title,i.text,i.source,i.author,i.tags].join(' ')))}}
function trDraw(inp){const r=inp.closest('.tqbar').querySelector('.tqr'),f=inp.dataset.f,q=inp.value.trim();inp.closest('.shl').classList.toggle('tqon',q.length>1);if(q.length<2){r.innerHTML='';return}
 const R=trSearch(f,q),X=(S.tqs&&S.tqs.x)||{},row=(act,ex,e,t,s)=>`<button type="button" class="tqrow" data-act="${act}" ${ex}><span>${e}</span><span class="tqt"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${ic('chev')}</button>`,nn=n=>n==='بلا رف'?'':esc(n),
 sec=(t,k,fn,F)=>{const A2=R[k],m=F+(X[k]||0);return A2.length?`<div class="tqh">${t} <small>(${A2.length})</small></div>${A2.slice(0,m).map(fn).join('')}${A2.length>m?`<button type="button" class="lnk tqmr" data-act="tq_more" data-k="${k}">اعرض المزيد (بقي ${A2.length-m})</button>`:''}`:''};
 r.innerHTML=sec('الرفوف','sh',n=>row('nbgo',`data-f="${esc(f)}" data-n="${nn(n)}"`,'🗂️',n,''),8)
  +sec('المجلدات','fo',x=>row('topic',`data-p="${esc(x.p)}" data-f="${esc(f)}" data-n="${nn(x.n)}"`,'📒',x.s,[x.n,x.up].filter(Boolean).join(' ← ')),8)
  +sec('الفوائد','it',i=>row('open',`data-id="${i.id}"`,i.icon||'📄',i.title||autoTitle(i.text),[i.notebook,String(i.topic||'').replace(/ > /g,' ← ')].filter(Boolean).join(' ← ')),20)
  ||'<p class="muted tqmo">لا نتيجة. جرّب كلمة أخرى.</p>'}
A.tq_more=(d,el)=>{const t=el.closest('.tqbar').querySelector('.tqi');S.tqs=S.tqs||{f:t.dataset.f,q:t.value};S.tqs.x=S.tqs.x||{};S.tqs.x[d.k]=(S.tqs.x[d.k]||0)+30;trDraw(t)};
let TQ_T=0;document.addEventListener('input',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('tqi')){/* تُحفظ فوراً، فلا يضيع المكتوب إن أُعيد رسم الصفحة */S.tqs=t.value.trim()?{f:t.dataset.f,q:t.value}:null;clearTimeout(TQ_T);TQ_T=setTimeout(()=>trDraw(t),180)}});
/* العودة من نتيجة إلى المكتبات تُبقي البحث كما كان */
{const _r=render;render=function(){const a=document.activeElement,on=a&&a.classList&&a.classList.contains('tqi')?{f:a.dataset.f,p:a.selectionStart}:null,x=_r.apply(this,arguments);
 if(S.tab==='map')document.querySelectorAll('.tqi').forEach(t=>{if(t.value)trDraw(t);if(on&&t.dataset.f===on.f){t.focus({preventScroll:true});try{t.setSelectionRange(on.p,on.p)}catch(e){}}});return x}}
