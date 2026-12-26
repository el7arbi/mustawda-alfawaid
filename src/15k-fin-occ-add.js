/* 2.64 (اختيار يحيى «أ»): «مصروفات عارضة» تنتقل من لوحة المالية إلى «➕ أضف مصروفات»:
   أزرارها في تبويب «🔘 اختر» فوق شبكة البنود، والنقر يضيف سطراً إلى القائمة بمبلغه المعتاد.
   ومربع «مصروف لا تعرف بنده؟ أو أريد شراء…» ينتقل إلى تبويب «✍️ اكتب». */
finDashGrid=function(){const Q=finFreq();return Q.length?`<div class="scroll fnrep">${Q.map(x=>`<button type="button" class="chip" data-act="fn_again" data-id="${x.id}">${finCatE(x.cat)} ${esc(x.note)} <b><bdi dir="ltr">${x.amount}</bdi></b></button>`).join('')}</div>`:''};
function fbxOccHTML(){const F=finSet(),all=finOccL(),L=all.filter(o=>o.ent===FBX.ent),oth=all.length-L.length;
 return `<div class="fnocc fbxocc"><div class="fnocch"><b>📌 مصروفات عارضة</b><a data-act="fbx_occm">${all.length?'إدارة':'＋ أضف'}</a></div>
 ${L.length?`<div class="scroll fnrep">${L.map(o=>{const m=o.mem&&finMem(o.mem);return `<button type="button" class="chip" data-act="fbx_occ" data-id="${o.id}">${finCatE(o.cat)} ${esc(o.t)}${m&&!o.t.includes(m.n)?' · '+esc(m.n):''}${o.amt?` <b><bdi dir="ltr">${o.amt}</bdi></b>`:''}</button>`}).join('')}</div>`
  :`<small class="muted">${all.length?'لا مصروفات عارضة لهذا الاختيار في «لمن».':'مثل الدروس الخصوصية والهدايا والمناسبات: احفظها مرة، وأضفها بعد ذلك بنقرة.'}</small>`}
 ${L.length&&oth?`<small class="muted">${oth===1?'ومصروف آخر لبيت آخر':oth===2?'ومصروفان لبيوت أخرى':'و'+oth+' مصروفات لبيوت أخرى'}، يظهر حين تختار البيت في «لمن».</small>`:''}</div>`}
{const _s=sheetFbx;sheetFbx=function(){const r=_s.apply(this,arguments);const P=$('#sheet .fbxpane');if(P){
 if(FBX.tab==='c')P.insertAdjacentHTML('afterbegin',fbxOccHTML());
 else if(FBX.tab==='w')P.insertAdjacentHTML('beforeend',`<div class="fbxask"><small class="muted">لمصروف لا تعرف بنده، أو لشيء تنوي شراءه:</small>${finAskBox()}</div>`)}return r}}
{const _o=sheetFinOcc;sheetFinOcc=function(){const r=_o.apply(this,arguments);if(FBX.fromOcc){const b=$('#sheet .hd');b&&b.insertAdjacentHTML('afterend','<button type="button" class="lnk fbxback" data-act="fbx_back">↩ العودة إلى «أضف مصروفات»</button>')}return r}}
function fbxOccPush(id){const o=finOccL().find(x=>x.id===id);if(!o)return false;const r=fbxRow({cat:o.cat,amount:o.amt||0,note:o.t,mem:o.mem||'',ent:o.ent,occ:o.id,src:'tap'});FBX.rows.push(r);FBX.focus=r.id;return true}
{const _co=closeSheet;closeSheet=function(){FBX.fromOcc=0;return _co.apply(this,arguments)}}
Object.assign(A,{
 fbx_occ:d=>{fbxKeepVals();if(fbxOccPush(d.id))sheetFbx()},
 fbx_occm:()=>{fbxKeepVals();FBX.fromOcc=1;sheetFinOcc()},
 fbx_back:()=>{FBX.fromOcc=0;FBX.keep=1;fbxOpen()}});
{const _occ=A.fn_occ;A.fn_occ=d=>{if(FBX.fromOcc){if(fbxOccPush(d.id)){FBX.fromOcc=0;FBX.keep=1;FBX.tab='c';fbxOpen()}return}return _occ(d)}}
{const _p=A.fn_parse;A.fn_parse=function(){if($('#fbx_t')||$('#sheet .fbxpane')){fbxKeepVals();if(FBX.rows.length)FBX.keep=1}return _p.apply(this,arguments)}}
