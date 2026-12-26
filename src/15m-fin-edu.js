/* 2.66 (طلب يحيى، اختياره «أ»): تفاصيل المصروفات التعليمية.
   المال في المالية وحدها (meta.edu = {p: معرّف البرنامج أو 'oth', ty: [أنواع]})، والمعلومة تظهر في صفحة الجامعة وفي شروط الدكتوراه.
   والتفاصيل خيارات يختارها يحيى (واحد أو أكثر)، لا اقتراحاً من النص. */
const EDU_TY=[['fee','💳','رسوم دراسية'],['book','📚','كتب ومراجع'],['pub','📰','نشر'],['lang','🗣','لغة'],['print','🖨','طباعة وتوثيق'],['oth','📌','أخرى']];
const EDU_CAT='تعليم';
function eduProgs(){try{return uniProgs().map(p=>({id:p.id,l:(p.uni||'برنامج')+(p.deg?' · '+p.deg:'')}))}catch(e){return []}}
/* 2.66 (اقتراح يحيى، اختياره «أ»): «لمن» أولاً — لي (الجامعة وأنواع مصروفاتي) أو أحد الأبناء (أنواع تعليم الأبناء)، و«فرد آخر» يفتح بقية الأسرة.
   اختيار الفرد يربط المصروف به وببيته. meta.edu = {w:'me'|معرّف الفرد, p, ty} */
const EDU_KID=[['sch','🏫','رسوم مدرسية'],['tut','👩‍🏫','درس خصوصي'],['sup','✏️','مستلزمات وأدوات'],['sub','💻','اشتراكات ومنصات'],['trip','🚌','رحلات وأنشطة'],['unif','👕','زي مدرسي'],['oth','📌','أخرى']];
const EDU_ST={};/* حالة المربع المفتوح: fa (إضافة مصروف) وtx (تعديل حركة) */
function eduGet(eid){if(eid==='fa'||eid==='tx')return EDU_ST[eid]=EDU_ST[eid]||{w:'me',p:'',ty:[]};const r=(typeof FBX!=='undefined'?FBX.rows:[]).find(x=>x.id===eid);if(!r)return {w:'me',p:'',ty:[]};return r.edu=r.edu||{w:r.mem||'me',p:'',ty:[]}}
const eduKids=()=>finMems().filter(m=>m.r==='son'||m.r==='dau'),eduOthers=()=>finMems().filter(m=>m.r!=='son'&&m.r!=='dau');
function eduBox(eid,e){e=e||{w:'me',p:'',ty:[]};const w=e.w||'me',me=w==='me',P=eduProgs(),K=eduKids(),O=eduOthers(),oOn=!me&&O.some(m=>m.id===w),T=me?EDU_TY:EDU_KID;
 const chip=(v,l,on)=>`<button type="button" class="chip ${on?'on':''}" data-act="edu_w" data-eid="${eid}" data-v="${v}">${l}</button>`;
 return `<div class="edubox" data-eid="${eid}"><small class="edul">🎓 تفاصيل التعليم <i>اختياري</i></small>
 <div class="chips eduwho">${chip('me','👤 لي',me)}${K.map(m=>chip(m.id,finRel(m)[1]+' '+esc(m.n),w===m.id)).join('')}${O.length?`<button type="button" class="chip ${oOn||e.oo?'on':''}" data-act="edu_oo" data-eid="${eid}">👥 فرد آخر ${e.oo||oOn?'▴':'▾'}</button>`:''}</div>
 ${O.length&&(e.oo||oOn)?`<div class="chips eduoth">${O.map(m=>chip(m.id,finRel(m)[1]+' '+esc(m.n),w===m.id)).join('')}</div>`:''}
 ${me?`<div class="chips eduw">${P.map(p=>`<button type="button" class="chip ${e.p===p.id?'on':''}" data-act="edu_p" data-eid="${eid}" data-v="${p.id}">${esc(p.l)}</button>`).join('')}<button type="button" class="chip ${e.p==='oth'?'on':''}" data-act="edu_p" data-eid="${eid}" data-v="oth">جهة أخرى</button></div>`:''}
 <div class="chips edut">${T.map(([k,ic2,l])=>`<button type="button" class="chip ${(e.ty||[]).includes(k)?'on':''}" data-act="edu_t" data-eid="${eid}" data-v="${k}">${ic2} ${l}</button>`).join('')}</div></div>`}
function eduClean(e){if(!e)return null;const w=e.w||'me';if(w==='me')return e.p||(e.ty||[]).length?{w:'me',p:e.p||'',ty:[...(e.ty||[])]}:null;return {w,ty:[...(e.ty||[])]}}
function eduRedraw(eid){const o=document.querySelector(`#sheet .edubox[data-eid="${eid}"]`);if(o)o.outerHTML=eduBox(eid,eduGet(eid))}
/* ربط الفرد بالمصروف نفسه */
function eduWho(eid,w){const m=w!=='me'&&finMem(w);
 if(eid==='fa'){const ad=FIN.add;if(!ad)return;if(m){if(ad.ent!==m.ent)A.fa_set({k:'ent',v:m.ent});A.fa_set({k:'mem',v:m.id})}else{if(ad.ent!=='me')A.fa_set({k:'ent',v:'me'});else A.fa_set({k:'mem',v:''})}return}
 if(eid==='tx'){const e=$('#tx_e'),mm=$('#tx_mem');if(m){if(e)e.value=m.ent;if(mm)mm.value=m.id}else{if(e)e.value='me';if(mm)mm.value=''}return}
 const r=FBX.rows.find(x=>x.id===eid);if(!r)return;if(m){r.mem=m.id;r.ent=m.ent}else{delete r.mem;r.ent='me'}}
Object.assign(A,{
 edu_w:(d)=>{const e=eduGet(d.eid);if(e.w===d.v)return;const was=e.w==='me'||!e.w,now=d.v==='me';e.w=d.v;if(was!==now){e.ty=[];e.p=''}eduWho(d.eid,d.v);if(d.eid!=='fa'&&d.eid!=='tx'){fbxKeepVals();sheetFbx()}else eduRedraw(d.eid)},
 edu_oo:(d)=>{const e=eduGet(d.eid);e.oo=!e.oo;eduRedraw(d.eid)},
 edu_p:(d,el)=>{const e=eduGet(d.eid);e.p=e.p===d.v?'':d.v;el.parentElement.querySelectorAll('[data-act=edu_p]').forEach(b=>b.classList.toggle('on',b.dataset.v===e.p))},
 edu_t:(d,el)=>{const e=eduGet(d.eid);e.ty=e.ty||[];const i=e.ty.indexOf(d.v);if(i>=0)e.ty.splice(i,1);else e.ty.push(d.v);el.classList.toggle('on',i<0)}});
/* إضافة مصروف واحد */
{const _s=sheetFinAdd;sheetFinAdd=function(cat,kind,pre){EDU_ST.fa={w:(pre&&pre.mem)||'me',p:'',ty:[]};const r=_s.apply(this,arguments);if(cat===EDU_CAT&&kind!=='in'){const b=$('#sheet .fasave');b&&b.insertAdjacentHTML('beforebegin',eduBox('fa',EDU_ST.fa))}return r}}
let EDU_PEND=null;
{const _f=A.fa_save;A.fa_save=async function(){const ad=FIN.add;EDU_PEND=ad&&ad.cat===EDU_CAT?eduClean(EDU_ST.fa):null;try{return await _f.apply(this,arguments)}finally{EDU_PEND=null}}}
{const _p=finPut;finPut=function(t,x){if(EDU_PEND&&t==='fin_tx'&&x&&x.cat===EDU_CAT&&!(x.meta&&x.meta.edu)){x.meta={...(x.meta||{}),edu:EDU_PEND};EDU_PEND=null}return _p.apply(this,arguments)}}
/* تعديل الحركة */
{const _s=sheetFinTx;sheetFinTx=function(id){const r=_s.apply(this,arguments),x=FIN.tx.find(t=>t.id===id);EDU_ST.tx=x&&x.meta&&x.meta.edu?{w:x.meta.edu.w||'me',p:x.meta.edu.p||'',ty:[...(x.meta.edu.ty||[])]}:{w:(x&&x.meta&&x.meta.mem)||'me',p:'',ty:[]};
 const c=$('#tx_c'),put=()=>{const o=$('#sheet .edubox');if(c.value===EDU_CAT&&$('#tx_k').value==='out'){if(!o)c.insertAdjacentHTML('afterend',eduBox('tx',EDU_ST.tx))}else if(o)o.remove()};if(c){put();c.addEventListener('change',put);const k=$('#tx_k');k&&k.addEventListener('change',put)}return r}}
{const _t=A.tx_save;A.tx_save=async function(d){const x=FIN.tx.find(t=>t.id===d.id);if(x){const c=$('#tx_c');x.meta={...(x.meta||{})};const e=c&&c.value===EDU_CAT?eduClean(EDU_ST.tx):null;if(e)x.meta.edu=e;else delete x.meta.edu}return _t.apply(this,arguments)}}
/* «أضف مصروفات»: لكل سطر تعليمي */
{const _s=sheetFbx;sheetFbx=function(){const r=_s.apply(this,arguments);
 document.querySelectorAll('#fbx_l .fbxr').forEach(el=>{const row=FBX.rows.find(x=>x.id===el.dataset.id);if(row&&row.cat===EDU_CAT)el.insertAdjacentHTML('beforeend',eduBox(row.id,row.edu))});
 document.querySelectorAll('#fbx_l select[data-f=cat]').forEach(s=>s.addEventListener('change',()=>{const row=FBX.rows.find(x=>x.id===s.dataset.id);if(row&&((s.value===EDU_CAT)!==!!s.closest('.fbxr').querySelector('.edubox'))){fbxKeepVals();row.cat=s.value;sheetFbx()}}));return r}}
/* المدفوعات المرتبطة ببرنامج: تظهر في صفحة الجامعة «منجزة» فقط (النوع والتاريخ)، والمبالغ والتفاصيل تبقى في المالية (طلب يحيى).
   يُحفظ ملخص بلا مبالغ ولا أوصاف في localStorage eduPaid ليظهر المنجز والمالية مقفلة. */
const eduAY=t=>{const d=new Date(t),y=d.getFullYear();return d.getMonth()>=8?`${y}/${y+1}`:`${y-1}/${y}`};
function eduPaid(pid){let C={};try{C=JSON.parse(localStorage.getItem('eduPaid')||'{}')}catch(e){}
 if(VAULT.open&&FIN.loaded){const o={};FIN.tx.forEach(x=>{const e=x.kind==='out'&&x.meta&&x.meta.edu;if(!e||!e.p)return;(e.ty&&e.ty.length?e.ty:['oth']).forEach(k=>{((o[e.p]=o[e.p]||{})[k]=o[e.p][k]||[]).push(x.ts)})});Object.values(o).forEach(m=>Object.values(m).forEach(a=>a.sort((x,y)=>y-x)));C=o;try{localStorage.setItem('eduPaid',JSON.stringify(o))}catch(e){}}
 else if(VAULT.open&&!FIN.loaded&&!FIN.loading){finLoad().then(()=>render()).catch(()=>{})}
 return C[pid]||{}}
function eduDoneRows(M,only){return EDU_TY.filter(([k])=>M[k]&&(!only||only===k)).map(([k,e,l])=>{const T=M[k],ays=k==='fee'?[...new Set(T.map(eduAY))]:null;return `<div class="edud"><span>✅</span><span><b>${e} ${l}</b><small>${k==='fee'?'سُدِّدت رسوم '+ays.join('، '):'سُدِّد'+(T.length>1?' '+T.length+' مرات':'')+' · آخرها '+ymdAr(T[0])}</small></span></div>`}).join('')}
function eduCard(p){if(!p)return '';const M=eduPaid(p.id),has=Object.keys(M).length;
 return `<div class="card educ"><div class="phrow"><b>💳 مدفوعات الدراسة</b>${VAULT.open?`<button type="button" class="lnk" data-act="edu_fin">التفاصيل في المالية ›</button>`:''}</div>
 ${has?eduDoneRows(M):`<small class="muted">${VAULT.open||localStorage.getItem('eduPaid')?'لا مدفوعات مربوطة بعد. حين تسجّل مصروفاً في بند «🎓 تعليم» اختر هذه الجامعة ونوعه، فيظهر هنا منجزاً.':'افتح الإدارة المالية مرة ليظهر هنا ما سُدِّد.'}</small>`}</div>`}
Object.assign(A,{edu_fin:()=>{closeSheet();FIN.sec='tx';A.tab({t:'fin'})}});
/* في الصفحات: لوحة البكالوريوس، وصفحة شروط الدكتوراه */
{const _v=vUni;vUni=function(){const h=_v.apply(this,arguments);try{const sp=uniSelP();if(!sp)return h;if(sp.thesis)return (S.phSec==='pproc')?h+eduCard(sp):h;if((S.uniSec||'dash')==='dash'&&!S.crs)return h+eduCard(sp)}catch(e){}return h}}
/* في شروط الدكتوراه: الرسوم المدفوعة لهذا العام تجعل الشرط منجزاً، والنشر والطباعة واللغة يُذكر سدادها */
const PHC_EDU={fee:'fee',pubs:'pub',lang:'lang',print:'print'};
{const _st=phcState;phcState=function(p,d,c){const X=_st.apply(this,arguments),ty=PHC_EDU[c.k];if(!ty)return X;const T=(eduPaid(p&&p.id)[ty])||[];if(!T.length)return X;
 if(c.k==='fee'){const ay=phAcadYear();if(T.some(t=>eduAY(t)===ay)){X.st='done';X.s='سُدِّدت رسوم '+ay}}
 else X.s=(X.s?X.s+' · ':'')+(c.k==='pubs'?'سُدِّدت تكاليف النشر':'سُدِّدت رسومه');return X}}
{const _s=sheetPhc;sheetPhc=function(k){const r=_s.apply(this,arguments),ty=PHC_EDU[k];if(!ty)return r;const p=uniSelP(),M=eduPaid(p&&p.id),b=$('#sheet [data-act=phc_save]');if(!b)return r;
 b.insertAdjacentHTML('beforebegin',`<div class="card educ"><div class="phrow"><b>💳 السداد</b>${VAULT.open?`<button type="button" class="lnk" data-act="edu_fin">التفاصيل في المالية ›</button>`:''}</div>${M[ty]?eduDoneRows(M,ty):`<small class="muted">لم يُربط به مصروف بعد. سجّله في المالية في بند «🎓 تعليم» واختر هذه الجامعة و«${(EDU_TY.find(t=>t[0]===ty)||[])[2]}».</small>`}</div>`);return r}}
