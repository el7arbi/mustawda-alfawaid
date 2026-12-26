/* 2.65 (طلب يحيى): بطاقة التنبيه بأزرار متناسقة عصرية، وحذف التنبيه من القائمة قبل فتحه.
   - رسالة «انقطع الاتصال لأن التطبيق خرج إلى الخلفية، سأكمل حين تعود» ليست خطأً: التطبيق يعيد الطلب وحده، فتُسجَّل معلومةً مقروءة. */
{const _ty=ntType;ntType=function(m){return /سأكمل حين تعود|خرج إلى الخلفية/.test(String(m||''))?'info':_ty(m)}}
try{const L=ntGet();let ch=0;L.forEach(x=>{if(x.ty==='err'&&/سأكمل حين تعود|خرج إلى الخلفية/.test(x.m||'')){x.ty='info';x.r=1;ch=1}});if(ch)ntSet(L)}catch(e){}
function ntActs(B){return `<div class="ntact n${B.length}">${B.map(b=>`<button type="button" class="ntab ${b.k||''}" data-act="${b.a}" ${b.d||''}><span class="ntabi">${b.i}</span><span>${b.l}</span></button>`).join('')}</div>`}
function ntLaterBox(act,key){return `<div class="ntlbox"><div class="ntlh"><b>⏰ ذكّرني لاحقاً</b><small>يختفي الآن ويعود في الوقت الذي تختاره</small></div><div class="ntlg">${ntLater().map(([t,l])=>`<button type="button" class="ntlc" data-act="${act}" data-id="${esc(key)}" data-t="${t}">${l}</button>`).join('')}</div></div>`}
sheetNtOne=function(id){const x=ntGet().find(y=>y.id===id);if(!x){sheetNt(S.ntF||'');return}const T=NT_TY[x.ty]||NT_TY.info;
 const B=[];if(x.go&&x.go.tab)B.push({k:'pr',a:'nt_goto',d:`data-id="${x.id}"`,i:ic('share'),l:'اذهب إلى مكانه'+(NT_TAB[x.go.tab]?`<small>${NT_TAB[x.go.tab]}</small>`:'')});
 B.push({k:'ok',a:'nt_done',d:`data-id="${x.id}"`,i:ic('check'),l:'تمّ، احذفه'},{a:'nt_cp',d:`data-id="${x.id}"`,i:ic('copy'),l:'انسخه'});
 openSheet(`<div class="hd"><button class="ib" data-act="nt_back" aria-label="رجوع">${ic('chev')}</button><h2>${T[0]} ${T[1]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card ntone ntone2 ${x.ty}"><b>${esc(x.m)}${x.n>1?` <small>×${x.n}</small>`:''}</b><small class="muted">${ntAgo(x.t)}${x.w?' · '+esc(x.w):''}</small>${x.d?`<details><summary>التفاصيل والمسار</summary><pre dir="auto">${esc(x.d)}</pre></details>`:''}</div>
 ${ntActs(B)}${ntLaterBox('nt_snz',x.id)}`)};
sheetNtDk=function(k){const x=(typeof ntDue==='function'?ntDue():[]).find(y=>y.k===k);if(!x){sheetNt('fu');return}
 openSheet(`<div class="hd"><button class="ib" data-act="nt_back" aria-label="رجوع">${ic('chev')}</button><h2>📌 للمتابعة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card ntone ntone2"><b>${x.e} ${esc(x.t)}</b><small class="muted">${esc(x.s||'')}</small></div>
 ${ntActs([{k:'pr',a:'nt_go',d:`data-p="${esc(x.p||'')}"`,i:ic('share'),l:'افتح مكانه'},{k:'ok',a:'nt_dok',d:`data-id="${esc(k)}"`,i:ic('check'),l:'اطّلعت، أخفِه'}])}
 ${ntLaterBox('nt_dsnz',k)}<p class="spnote">يعود البند وحده إن بقي قائماً حتى الموعد الذي تختاره أو تغيّرت حالته.</p>`)};
/* الحذف من الخارج: زر في كل سطر، مع «تراجع» لثوانٍ */
let NT_UNDO=null;
{const _s=sheetNt;sheetNt=function(){const r=_s.apply(this,arguments);
 document.querySelectorAll('#sheet .ntr [data-act=nt_cp]').forEach(b=>{b.dataset.act='nt_del';b.classList.add('ntdel');b.setAttribute('aria-label','احذف التنبيه');b.innerHTML=ic('trash')});
 document.querySelectorAll('#sheet .ntdue .ntdr').forEach(b=>{const w=document.createElement('div');w.className='ntdw';b.replaceWith(w);w.appendChild(b);w.insertAdjacentHTML('beforeend',`<button type="button" class="ib ntdel" data-act="nt_dhd" data-id="${esc(b.dataset.id||'')}" aria-label="أخفِ البند">${ic('trash')}</button>`)});
 {const f=S.ntF,l=$('#sheet .ntl'),dd=$('#sheet .ntdue');
  if(f!=='fu'&&l){const n=l.querySelectorAll('.ntr').length;l.insertAdjacentHTML('beforebegin',`<div class="nttop"><small>${n} ${n===1?'تنبيه':n===2?'تنبيهان':n<=10?'تنبيهات':'تنبيهاً'}</small><button type="button" class="nttopb" data-act="nt_clrv">${ic('trash')} احذف الكل</button></div>`);const c=$('#sheet [data-act=nt_clr]');if(c){const p=c.parentElement;c.remove();const k=p&&p.querySelector('[data-act=nt_cpall]');if(k)k.style.flex='1'}}
  if(f==='fu'&&dd){dd.insertAdjacentHTML('beforebegin',`<div class="nttop"><small>للمتابعة</small><button type="button" class="nttopb" data-act="nt_dhide">${ic('trash')} أخفِ الكل أسبوعاً</button></div>`);const c=$('#sheet .btn[data-act=nt_dhide]');c&&c.remove()}}
 if(NT_UNDO&&Date.now()-NT_UNDO.t<6000){const h=$('#sheet .chips');h&&h.insertAdjacentHTML('afterend',`<div class="ntundo"><span>${NT_UNDO.lab}</span><button type="button" data-act="nt_undo">↶ تراجع</button></div>`)}
 return r}}
function ntRowOut(el,fn){const r=el&&el.closest('.ntr,.ntdw');if(!r){fn();return}r.classList.add('ntgone');setTimeout(fn,180)}
Object.assign(A,{
 nt_del:(d,el)=>{const L=ntGet(),i=L.findIndex(y=>y.id===d.id);if(i<0)return;const x=L[i];NT_UNDO={t:Date.now(),k:'l',x,i,lab:'حُذف التنبيه'};ntSet(L.filter(y=>y.id!==d.id));ntBadge();
  ntRowOut(el||document.querySelector(`#sheet [data-act=nt_del][data-id="${d.id}"]`),()=>{sheetNt(S.ntF||'');setTimeout(()=>{if(NT_UNDO&&Date.now()-NT_UNDO.t>=5900){const u=$('#sheet .ntundo');u&&u.remove()}},6000)})},
 nt_dhd:(d,el)=>{const Z=ntDzGet(),old=Z[d.id];Z[d.id]=Date.now()+30*864e5;ntDzSet(Z);NT_UNDO={t:Date.now(),k:'d',id:d.id,old,lab:'أُخفي البند 30 يوماً'};ntBadge();
  ntRowOut(el||document.querySelector(`#sheet [data-act=nt_dhd][data-id="${d.id}"]`),()=>sheetNt('fu'))},
 nt_clrv:()=>{const f=S.ntF||'',now=Date.now(),L=ntGet(),del=x=>!(x.snz>now)&&(f==='err'?x.ty==='err':f==='ops'?x.ty!=='err':true);const n=L.filter(del).length;if(!n)return;
  NT_UNDO={t:now,k:'all',L,lab:'حُذف '+(n===1?'تنبيه واحد':n===2?'تنبيهان':n+' تنبيهات')};ntSet(L.filter(x=>!del(x)));ntBadge();document.querySelectorAll('#sheet .ntr').forEach(r=>r.classList.add('ntgone'));setTimeout(()=>sheetNt(f),180)},
 nt_dhide:()=>{const Z=ntDzGet(),old=Object.assign({},Z),t=Date.now()+7*864e5;ntDueAll().forEach(x=>Z[x.k]=t);ntDzSet(Z);NT_UNDO={t:Date.now(),k:'dz',old,lab:'أُخفيت بنود المتابعة أسبوعاً'};ntBadge();sheetNt('fu')},
 nt_undo:()=>{const u=NT_UNDO;NT_UNDO=null;if(!u)return;if(u.k==='all'){ntSet(u.L);ntBadge();sheetNt(S.ntF||'');return}if(u.k==='dz'){ntDzSet(u.old);ntBadge();sheetNt('fu');return}if(u.k==='l'){const L=ntGet();L.splice(Math.min(u.i,L.length),0,u.x);ntSet(L)}else{const Z=ntDzGet();if(u.old)Z[u.id]=u.old;else delete Z[u.id];ntDzSet(Z)}ntBadge();sheetNt(u.k==='d'?'fu':(S.ntF||''))}});
