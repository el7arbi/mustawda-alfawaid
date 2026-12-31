/* ——— 3.34: نافذة اختيار واحدة لكل صفحة تطلب PDF (سؤال يحيى 31 ديسمبر 2026: «هل هذه الطرق صالحة في كل الصفحات؟») ———
   أي حقل ملفات يقبل PDF يعرض أولاً: ما وصل من الهاتف، ودرايف، ثم نافذة الهاتف المعتادة. الملف المختار يُسلَّم للحقل نفسه، فتعمل الصفحة كما هي.
   تظهر على الآيفون، وعلى غيره إن كان ملف ينتظر. وفي الفواتير والإيصالات (FPK_Q) لا تظهر إلا إن كان ملف ينتظر، حتى لا تزيد خطوة على تصوير كل إيصال. */
const FPK={i:null,by:0,q:'',L:null,busy:0};
const FPK_Q=['fbx_f','fbx_af','fv_f','inv_in'],FPK_X=['lab_in','rs_f'];
function fpkOn(i){if(FPK.by||!i||i.type!=='file'||i.hasAttribute('capture')||i.webkitdirectory||FPK_X.includes(i.id))return false;const a=(i.accept||'').toLowerCase();if(a&&!a.includes('pdf'))return false;
 const w=pdiNew().length>0;if(FPK_Q.includes(i.id)||/^rd_n?pdff$/.test(i.id))return w;return RD_IOS||w}
function fpkClose(){const w=$('#fpk');if(w)w.remove();FPK.q=''}
function fpkOpen(i){FPK.i=i;FPK.q='';FPK.L=null;fpkClose();const w=document.createElement('div');w.id='fpk';w.setAttribute('role','dialog');w.setAttribute('aria-label','اختيار ملف');document.body.appendChild(w);fpkMain();w.onclick=e=>{if(e.target===w)fpkClose()};pdiLoad(1).then(()=>{if($('#fpk .fpkm'))fpkMain()})}
const fpkBox=(t,h)=>{const w=$('#fpk');if(w)w.innerHTML=`<div class="fpkb sheet"><div class="hd"><h2>${t}</h2><button type="button" class="ib" data-act="fpk_x" aria-label="إغلاق">${ic('x')}</button></div>${h}</div>`};
function fpkMain(){const U=pdiUsed(),img=/image/.test((FPK.i||{}).accept||'');
 fpkBox('📎 من أين الملف؟',`<div class="fpkm">${PDI.L.length?`<b class="l">وصل من هاتفك</b>${PDI.L.map(f=>`<button type="button" class="fpkr" data-act="fpk_in" data-k="${esc(f.k)}"><span>📄</span><span><b>${esc(f.n)}</b><small>${fmtSize(f.s)}${U.includes(f.k)?' · ✓ استُعمل':''}</small></span></button>`).join('')}`:''}
 <button type="button" class="btn g w" data-act="fpk_drv">${RD_GDSVG} من درايف</button><button type="button" class="btn ${PDI.L.length?'g':''} w" data-act="fpk_dev">📱 ${img?'الصور والكاميرا وملفات الهاتف':'ملفات الهاتف'}</button>${pdiLnk}</div>`)}
/* درايف: ملفات PDF كلها، الأحدث أولاً، مع البحث */
function fpkList(){const L=FPK.L;if(!L)return '<div class="rpbe">… يقرأ درايف</div>';const nz=t=>String(t).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/_/g,' ').toLowerCase(),q=nz(FPK.q).trim().split(/\s+/).filter(Boolean),R=L.filter(f=>{const n=nz(f.name);return q.every(w=>n.includes(w))});
 return R.slice(0,60).map(f=>`<button type="button" class="fpkr" data-act="fpk_get" data-k="${esc(f.id)}"><span>📄</span><span><b>${esc(f.name.replace(/\.pdf$/i,''))}</b><small>${esc(elWhere(f))} · ${fmtSize(f.size)}</small></span></button>`).join('')||'<div class="rpbe">لا نتائج</div>'}
/* تسليم الملف للحقل: إن أُعيد رسم الصفحة أثناء التنزيل يُؤخذ الحقل الحالي بمعرّفه */
function fpkGive(F){let i=FPK.i;if(i&&i.id&&!i.isConnected)i=document.getElementById(i.id)||i;fpkClose();if(!i)return;const d=new DataTransfer();d.items.add(F);i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))}
Object.assign(A,{
 fpk_x:()=>fpkClose(),fpk_back:()=>fpkMain(),
 fpk_dev:()=>{const i=FPK.i;fpkClose();if(!i)return;FPK.by=1;try{i.click()}finally{FPK.by=0}},
 fpk_in:async d=>{if(FPK.busy)return;FPK.busy=1;const f=PDI.L.find(x=>x.k===d.k);try{fpkBox('📄 يجهّز الملف',`<p class="spnote">${esc(f.n)}</p>`);const b=await pdiBlob(d.k);pdiMark(d.k);fpkGive(new File([b],f.n+'.pdf',{type:'application/pdf'}))}catch(e){toast(e.message||String(e));if($('#fpk'))fpkMain()}FPK.busy=0},
 fpk_drv:async()=>{try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}if(!DRV.full){toast('امنح التطبيق إذن درايف الكامل عند الربط');return}
  fpkBox('📁 من درايف',`<div class="searchbar">${ic('search')}<input id="fpk_q" type="search" placeholder="ابحث باسم الملف"></div><div class="fpkl">${fpkList()}</div><button type="button" class="btn g w" data-act="fpk_back">رجوع</button>`);
  try{await elLoad(Date.now()-EL.t>6e4);FPK.L=EL.F.slice().sort((a,b)=>a.at<b.at?1:-1)}catch(e){toast('تعذّر: '+(e.message||e));FPK.L=[]}const l=$('#fpk .fpkl');if(l)l.innerHTML=fpkList()},
 fpk_get:async d=>{const f=(FPK.L||[]).find(x=>x.id===d.k);if(!f||FPK.busy)return;FPK.busy=1;fpkBox('📄 ينزّل من درايف',`<p class="spnote">${esc(f.name)}${f.size?' · '+fmtSize(f.size):''}</p>`);
  try{const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(f.id)+'?alt=media&supportsAllDrives=true',{headers:dh()});if(r.status===401){DRV.tok=null;throw new Error('انتهت جلسة درايف، أعد المحاولة')}if(!r.ok)throw new Error('درايف '+r.status);const b=await r.blob();if($('#fpk'))fpkGive(new File([b],f.name,{type:'application/pdf'}))}catch(e){toast('تعذّر: '+(e.message||e));if($('#fpk'))fpkMain()}FPK.busy=0}});
{const _h=A.pdi_help;A.pdi_help=function(){fpkClose();return _h.apply(this,arguments)}}
document.addEventListener('input',e=>{if(!e.target||e.target.id!=='fpk_q')return;FPK.q=e.target.value;const l=$('#fpk .fpkl');if(l)l.innerHTML=fpkList()});
/* الحقل يُفتح بلمس عنوانه (حدث في الصفحة)، أو من الشيفرة، وقد يكون خارج الصفحة */
document.addEventListener('click',e=>{const i=e.target;if(i&&i.tagName==='INPUT'&&fpkOn(i)){e.preventDefault();e.stopImmediatePropagation();fpkOpen(i)}},true);
{const _c=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(fpkOn(this))return fpkOpen(this);return _c.apply(this,arguments)}}
