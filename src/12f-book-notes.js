/* ملخصات الكتب (v2.27): بطاقة لكل كتاب بغلافه، وزر «＋ فائدة» يُلحق الفائدة بآخرها مع رقم الصفحة، ويمكن تصوير الصفحة ليُقرأ نصها */
const BN_NB='الملخصات';
function bnIs(i){return !!i&&!isVault(i)&&(i.notebook===BN_NB||i.degree==='تلخيص'||/^\s*\u200f?(ملخص|تلخيص|فوائد)\s/.test(i.title||''))}
function bnRow(i){if(!bnIs(i))return '';const L=i.bn||[],last=L[L.length-1];
 return `<div class="bnrow"><button class="btn ai" data-act="bn_add" data-id="${i.id}">＋ فائدة لهذا ${/برنامج|دورة|محاضر|بودكاست|حلقة/.test(i.title||'')?'الملخص':'الكتاب'}</button>${L.length?`<small>${L.length} ${L.length===1?'فائدة أُضيفت':L.length===2?'فائدتان أُضيفتا':'فوائد أُضيفت'} من التطبيق · آخرها ${nf({day:'numeric',month:'long'}).format(new Date(last.at))}${last.p?' · ص '+esc(last.p):''}</small>`:''}</div>`}
function bnBooks(){return S.items.filter(bnIs).sort((a,b)=>(((b.bn||[]).slice(-1)[0]||{}).at||b.created||0)-(((a.bn||[]).slice(-1)[0]||{}).at||a.created||0))}
function sheetBnPick(){const B=bnBooks();
 openSheet(`<div class="hd"><h2>📝 فائدة إلى ملخص</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><input id="bn_q" class="f" placeholder="ابحث عن الكتاب أو البرنامج" oninput="bnFilter(this.value)"><div id="bn_l" class="bnl">${bnList(B)}</div>
 <button class="btn g w" style="width:100%;margin-top:10px" data-act="bn_newbook">＋ ملخص كتاب جديد</button></div>`)}
function bnList(B){return B.slice(0,60).map(i=>{const m=(i.media||[]).find(x=>x.k==='img'&&x.p);return `<button class="bnb" data-act="bn_add" data-id="${i.id}">${m?`<img data-mp="${esc(m.p)}" alt="">`:'<span class="bnph">📘</span>'}<span><b>${esc(String(i.title||'').replace(/^\u200f/,''))}</b><small>${(i.bn||[]).length?(i.bn.length+' فائدة من التطبيق'):esc(i.notebook||'')}</small></span></button>`}).join('')||'<p class="spnote">لا ملخصات بعد.</p>'}
function bnFilter(q){const n=nrm(q||''),B=bnBooks().filter(i=>!n||nrm(i.title||'').includes(n));const el=$('#bn_l');if(el){el.innerHTML=bnList(B);bnThumbs()}}
async function bnThumbs(){const L=[...document.querySelectorAll('.bnb img[data-mp]')];if(!L.length)return;try{const P=[...new Set(L.map(x=>x.dataset.mp))];const {data}=await sb.storage.from('media').createSignedUrls(P,3600);const U={};(data||[]).forEach((d,k)=>{if(d&&d.signedUrl)U[P[k]]=d.signedUrl});L.forEach(x=>{if(U[x.dataset.mp])x.src=U[x.dataset.mp]})}catch(e){}}
function sheetBnAdd(id){const i=S.items.find(x=>x.id===id);if(!i)return;const last=(i.bn||[]).slice(-1)[0]||{};
 openSheet(`<div class="hd"><h2>＋ فائدة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <b class="bnt">${esc(String(i.title||'').replace(/^\u200f/,''))}</b>
 <label class="l">الفائدة</label><textarea id="bn_t" class="f" rows="6" placeholder="اكتب الفائدة كما مرّت بك، أو صوّر الصفحة"></textarea>
 <div class="row" style="gap:8px;margin-top:6px"><label class="btn g" style="flex:1;text-align:center">📷 الصفحة كاملة<input type="file" accept="image/*" capture="environment" hidden onchange="bnOcr(this,'full')"></label><label class="btn g" style="flex:1;text-align:center">🖍 المظلَّل فقط<input type="file" accept="image/*" capture="environment" hidden onchange="bnOcr(this,'marked')"></label></div>
 <p class="spnote" id="bn_s">يُقرأ نص الصورة فتراجعه قبل الحفظ.</p>
 <div class="two"><div><label class="l">الصفحة</label><input id="bn_p" class="f" inputmode="numeric" value="" placeholder="${last.p?'آخر صفحة: '+esc(last.p):''}"></div><div><label class="l">عنوان فرعي (اختياري)</label><input id="bn_h" class="f" placeholder="الفصل أو المحور"></div></div>
 <button class="btn w" style="margin-top:14px" data-act="bn_ok" data-id="${id}">حفظ في الملخص</button>
 <button class="btn g w" style="width:100%;margin-top:8px" data-act="bn_okmore" data-id="${id}">حفظ وإضافة فائدة أخرى</button></div>`);setTimeout(()=>{const t=$('#bn_t');if(t)t.focus()},250)}
async function bnOcr(inp,how){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;const s=$('#bn_s');if(s)s.textContent='يُقرأ نص الصفحة…';
 try{const img=await imgToJpeg(f);const o=parseJSON(await ai('ocr',{img,how,mt:'image/jpeg'}))||{};const tx=String(o.text||'').trim();
  if(!tx){if(s)s.textContent=how==='marked'?'لم أجد تظليلاً، جرّب «الصفحة كاملة».':'لم يُقرأ نص في الصورة.';return}
  const t=$('#bn_t');if(t)t.value=(t.value.trim()?t.value.trim()+'\n':'')+tx;if(s)s.textContent='✓ قُرئ النص، راجعه ثم احفظ.'}catch(e){if(s)s.textContent='تعذّر: '+(e.message||e)}}
function bnSave(id){const i=S.items.find(x=>x.id===id);if(!i)return false;const t=($('#bn_t').value||'').trim();if(!t){toast('اكتب الفائدة أولاً');return false}
 const p=($('#bn_p').value||'').trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),h=($('#bn_h').value||'').trim();
 const body=t.split('\n').map(x=>x.trim()).filter(Boolean),first=body.shift();const line='- '+first+(body.length?'\n'+body.join('\n'):'')+(p?' (ص '+p+')':'');
 i.text=String(i.text||'').replace(/\s+$/,'')+'\n\n'+(h?h+':\n':'')+line;(i.bn=i.bn||[]).push({at:Date.now(),p,h});save();toast('✓ أُضيفت الفائدة إلى «'+String(i.title||'').replace(/^\u200f/,'').slice(0,40)+'»');return true}
Object.assign(A,{
 bn_add:d=>sheetBnAdd(d.id),
 bn_pick:()=>{sheetBnPick();bnThumbs()},
 bn_ok:d=>{if(bnSave(d.id)){render();sheetItem(d.id)}},
 bn_okmore:d=>{if(bnSave(d.id)){const i=S.items.find(x=>x.id===d.id),p=(i.bn.slice(-1)[0]||{}).p;sheetBnAdd(d.id);const e=$('#bn_p');if(e&&p)e.placeholder='آخر صفحة: '+p;render()}},
 bn_newbook:()=>sheetCapture(null,{field:'مكتبتي الخاصة',notebook:BN_NB})
});
