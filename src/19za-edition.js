/* v2.85: بيانات الطبعة للتوثيق (طلب يحيى 27 ديسمبر): قسم مطوي في صفحة الكتاب، يملؤه الذكاء من صفحة العنوان وصفحة الحقوق في الملف نفسه أو من صورتها، ثم يراجعه يحيى.
   b.ed={editor,edition,publisher,place,year,isbn,ai} وتنتقل تلقائياً إلى توثيق كل فائدة من الكتاب (REF_F في 00-core). */
const RD_EDF=[['edition','الطبعة','الثانية'],['publisher','الناشر','دار ابن حزم'],['place','مكان النشر','بيروت'],['year','سنة الطبعة','1431هـ - 2010م'],['editor','المحقق / المترجم','تحقيق: …'],['isbn','ISBN','']];
const rdEdHas=b=>!!(b&&b.ed&&RD_EDF.some(([k])=>b.ed[k]));
const rdEdLine=e=>[e.edition?edTxt(e.edition):'',e.publisher,e.place,e.year].filter(Boolean).join('، ');
function rdEdBox(b){const e=(b&&b.ed)||{},n=RD_EDF.filter(([k])=>e[k]).length;
 return `<details class="rdedx" id="rd_edx"${e.ai?' open':''}><summary><span>📑 بيانات الطبعة</span><small class="rdeds ${n>=4?'ok':''}">${n?(n>=4?'✓ ':'')+n+' من '+RD_EDF.length:'للتوثيق'}</small></summary>
 <div class="rdedg">${RD_EDF.map(([k,l,ph])=>`<label class="rded1"><small>${l}</small><input id="rded_${k}" class="f${e.ai&&e[k]?' rdedai':''}" value="${esc(e[k]||'')}" placeholder="${esc(ph)}"></label>`).join('')}</div>
 <div class="rdedb"><button type="button" class="btn g sm" data-act="rd_edai">✨ من صفحة الحقوق في الملف</button><label class="btn g sm rdedcam">📷 صوّر أو ارفع صفحة الحقوق<input type="file" id="rded_cam" accept="image/*" multiple hidden></label></div>
 <small class="muted rdedn" id="rd_edn">${e.ai?'✨ عبّأها الذكاء من صفحات الكتاب. راجعها ثم احفظ.':'يقرأ الذكاء صفحة العنوان وصفحة الحقوق، ويكتب ما طُبع فيهما فقط. وللكتاب الورقي صوّرها أو ارفع صورتها.'}</small></details>`}
{const e=sheetRdEdit;sheetRdEdit=function(id){const r=e.apply(this,arguments);try{if($('#rd_edx'))return r;const b=id?rdB(id):null,anchor=$('.rdvedit')||($('#rd_pgs')&&$('#rd_pgs').parentNode&&$('#rd_pgs').parentNode.parentNode);if(!anchor)return r;
  anchor.insertAdjacentHTML('afterend',rdEdBox(b));rdCovMenuMount();}catch(x){}return r}}
const rdEdRead=()=>{const o={};RD_EDF.forEach(([k])=>{const el=$('#rded_'+k);if(el&&el.value.trim())o[k]=el.value.trim()});return o};
{const s=rdBSave;rdBSave=function(){const box=$('#rd_edx'),o=box?rdEdRead():null,F=S.rdF||{},R=rdSt(),ids=new Set(R.b.map(b=>b.id)),tt=($('#rd_t')||{}).value;const x=s.apply(this,arguments);
 try{if(o){const b=F.id?rdB(F.id):(R.b.find(y=>!ids.has(y.id))||R.b.find(y=>y.t===tt));if(b){if(Object.keys(o).length)b.ed=o;else delete b.ed;prefsSave()}}}catch(e){}return x}}
{const p=A.rd_pick;A.rd_pick=function(d){const r=p.apply(this,arguments);try{const x=(S.rdRes||[])[+d.k]||{};[['publisher',x.pub],['year',x.yr]].forEach(([k,v])=>{const el=$('#rded_'+k);if(el&&v&&!el.value.trim())el.value=v})}catch(e){}return r}}

/* صور الصفحات: الأولى ست والأخيرة، من ملف PDF */
async function rdEdPages(blob){const P=await pdfJs(),doc=await P.getDocument({data:await blob.arrayBuffer(),disableFontFace:true}).promise,N=doc.numPages,L=[];for(let i=1;i<=Math.min(6,N);i++)L.push(i);if(N>8)L.push(N);
 const out=[];for(const n of L){try{const pg=await doc.getPage(n),v0=pg.getViewport({scale:1}),sc=Math.min(2,1000/v0.width),v=pg.getViewport({scale:sc}),c=document.createElement('canvas');c.width=v.width|0;c.height=v.height|0;
  await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;out.push(c.toDataURL('image/jpeg',.72));c.width=c.height=0}catch(e){}}try{doc.destroy()}catch(e){}return out}
async function rdEdImg(file,box){const u=URL.createObjectURL(file);try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});let sx=0,sy=0,sw=im.width,sh=im.height;
 if(box&&box.length===4){const [a,b,c,d]=box.map(Number),w=c-a,h=d-b;if(w*h>=2000&&w*h<=9600&&a>=0&&b>=0&&c<=100&&d<=100){const m=2;sx=Math.max(0,(a-m)/100*im.width);sy=Math.max(0,(b-m)/100*im.height);sw=Math.min(im.width-sx,(w+2*m)/100*im.width);sh=Math.min(im.height-sy,(h+2*m)/100*im.height)}}
 const L=box?1200:1500,sc=Math.min(1,L/Math.max(sw,sh)),c=document.createElement('canvas');c.width=sw*sc|0;c.height=sh*sc|0;c.getContext('2d').drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);return c.toDataURL('image/jpeg',box?.86:.8)}finally{URL.revokeObjectURL(u)}}
const rdDataBlob=d=>{const [h,b]=d.split(','),bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:'image/jpeg'})};
const RD_ORD=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة'];
const rdEdNum=v=>{const m=/^(الطبعة\s*)?(ال[أا]ولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة)(.*)$/.exec(String(v).trim());if(!m)return v;const n=RD_ORD.indexOf(m[2].replace('الاولى','الأولى'))+1;return n?String(n)+(m[3].trim()?' '+m[3].trim().replace(/^[،,-]\s*/,''):''):v};
async function rdEdAsk(imgs){const o=parseJSON(await ai('rdedn',{imgs}))||{};if(o.edition)o.edition=rdEdNum(o.edition);const e={};RD_EDF.forEach(([k])=>{const v=String(o[k]||'').trim();if(v)e[k]=v});return {e,vols:parseInt(o.vols)||0,pages:o.pages||[],note:String(o.note||''),title:String(o.title||'').trim(),author:String(o.author||'').trim(),cover:parseInt(o.cover)||0,box:Array.isArray(o.box)?o.box:[]}}
function rdEdFill(res){let n=0;const diff=[];RD_EDF.forEach(([k,l])=>{const el=$('#rded_'+k),v=res.e[k];if(!el||!v)return;if(!el.value.trim()){el.value=v;el.classList.add('rdedai');n++}else if(el.value.trim()!==v)diff.push(l+': '+v)});
 const nv=$('#rd_nv');if(nv&&res.vols>1&&(+nv.value||1)<=1){nv.value=res.vols;nv.dispatchEvent(new Event('input',{bubbles:true}));n++}
 const msg=$('#rd_edn');if(msg)msg.textContent=(n?'✨ عُبّئ '+n+' من صفحات الكتاب'+(res.pages&&res.pages.length?' (الصفحة '+res.pages.join('، ')+')':'')+'. راجعها ثم احفظ.':'لم يظهر في الصفحات جديد غير ما كتبته.')+(diff.length?' وفي الصفحات: '+diff.join('؛ '):'')+(res.note?' · '+res.note:'');
 const bx=$('#rd_edx');if(bx)bx.open=true;return n}
async function rdEdAnyPdf(id){const b=rdB(id),K=['pdf:'+id].concat((rdVols(b)||[]).map((v,i)=>'pdf:'+id+'~v'+(i+1)));for(const k of K){const f=await rdFGet(k).catch(()=>null);if(f&&f.blob)return f.blob}return null}
const rdEdHasPdf=id=>{const H=rdHasRaw(),b=rdB(id);return !!((H[id]||{}).pdf||(rdVols(b)||[]).some((v,i)=>(H[id+'~v'+(i+1)]||{}).pdf))};
async function rdEdBlob(){const P=(S.rdPend||{}).pdf;if(P&&P.file)return P.file;const id=(S.rdF||{}).id;return id?rdEdAnyPdf(id):null}
A.rd_edai=async(d,el)=>{const blob=await rdEdBlob();if(!blob){toast((S.rdPend||{}).pdf?'احفظ الكتاب أولاً حتى يُنزَّل الملف من Drive، ثم أعد المحاولة':'لا يوجد ملف PDF لهذا الكتاب على الجهاز. صوّر صفحة الحقوق بدلاً منه');return}
 const t=el&&el.textContent;if(el){el.disabled=true;el.textContent='… يقرأ صفحات الكتاب'}try{const imgs=await rdEdPages(blob);if(!imgs.length)throw new Error('تعذّر فتح صفحات الملف');rdEdFill(await rdEdAsk(imgs))}catch(e){toast('تعذّر: '+(e.message||e))}finally{if(el){el.disabled=false;el.textContent=t}}};
/* زر «صورة الغلاف» واحد بخيارين (طلب يحيى): تصوير الغلاف وصفحة الحقوق فيملأ الذكاء البيانات، أو رفع صورة الغلاف وحدها */
function rdCovMenuMount(){const btn=$('#sheet [data-act=rd_covup]');if(!btn||$('#rd_covx'))return;const box=(btn.parentNode&&btn.parentNode.parentNode)||btn.parentNode;
 const hint=btn.parentNode&&btn.parentNode.querySelector('small.muted');if(hint)hint.textContent='أو تُجلب من البحث تلقائياً إن وُجدت';
 box.insertAdjacentHTML('afterend',`<div id="rd_covx"><div class="rdcovm" id="rd_covm" hidden><label class="rdcovo"><span class="rdcovi">📷</span><span class="rdcovt"><b>صوّر أو ارفع الغلاف وصفحة الحقوق</b><small>من الكاميرا أو الصور أو الملفات. يُضاف الغلاف، ويملأ الذكاء العنوان والمؤلف وبيانات الطبعة. صورة أو أكثر، ويمكن إضافة الثانية بعد الأولى</small></span><input type="file" id="rd_papf" accept="image/*" multiple hidden></label><button type="button" class="rdcovo" data-act="rd_covfile"><span class="rdcovi">🖼</span><span class="rdcovt"><b>صورة الغلاف وحدها</b><small>تُضاف كما هي، بلا قصّ ولا قراءة للبيانات</small></span></button></div><small class="muted" id="rd_papn"></small></div>`)}
A.rd_covup=()=>{rdCovMenuMount();const m=$('#rd_covm');if(m)m.hidden=!m.hidden;else{const f=$('#rd_covf');if(f)f.click()}};
A.rd_covfile=()=>{const m=$('#rd_covm');if(m)m.hidden=true;const f=$('#rd_covf');if(f)f.click()};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='rd_papf'){const m=$('#rd_covm');if(m)m.hidden=true}},true);
/* كتاب ورقي: صورة الغلاف وصفحة الحقوق معاً أو واحدة بعد الأخرى. الغلاف يصير غلاف الكتاب، والبيانات تملأ الحقول الفارغة */
async function rdPaperPhotos(files){files=[...files].filter(f=>/^image\//.test(f.type||'image/')).slice(0,4);if(!files.length)return;const msg=$('#rd_papn')||$('#rd_edn');const say=t=>{[$('#rd_papn'),$('#rd_edn')].forEach(m=>{if(m)m.textContent=t})};say('… يقرأ '+(files.length>1?files.length+' صور':'الصورة'));
 try{const imgs=[];for(const f of files)imgs.push(await rdEdImg(f));const res=await rdEdAsk(imgs);const done=[];
  const set=(id,v)=>{const el=$(id);if(el&&v&&!el.value.trim()){el.value=v;el.classList.add('rdedai');return 1}return 0};
  if(set('#rd_t',res.title))done.push('العنوان');if(set('#rd_au',res.author))done.push('المؤلف');
  const sp=$('#rd_sp');if(sp&&!sp.checked){sp.checked=true}
  const ci=res.cover>=1&&res.cover<=files.length?res.cover-1:-1;
  if(ci>=0&&S.rdF&&!S.rdF.cov){const d=res.box&&res.box.length===4?await rdEdImg(files[ci],res.box):await rdEdImg(files[ci]);const f=new File([rdDataBlob(d)],'cover.jpg',{type:'image/jpeg'});await rdCovUp(f);done.push('الغلاف')}
  const n=rdEdFill(res);if(n)done.push('بيانات الطبعة');
  say(done.length?'✓ أُضيف: '+done.join('، ')+'. راجعها ثم احفظ.'+(ci<0&&!(S.rdF||{}).cov?' ولم تظهر صورة غلاف، فصوّره إن أردت.':'')+(res.note?' · '+res.note:''):'لم يظهر في الصور جديد غير ما كتبته.')}
 catch(x){toast('تعذّر: '+(x.message||x));say('')}}
document.addEventListener('change',e=>{const t=e.target;if(!t||(t.id!=='rded_cam'&&t.id!=='rd_papf')||!t.files||!t.files.length)return;const F=[...t.files];t.value='';rdPaperPhotos(F)});
/* تلقائياً: حين يُضاف ملف PDF لكتاب بلا بيانات طبعة، تُستخرج وتُعلَّم «راجعها» */
async function rdEdAuto(key,blob){try{const m=/^pdf:(.+?)(?:~v\d+)?$/.exec(key);if(!m)return;const b=rdB(m[1]);if(!b||rdEdHas(b))return;S.rdEdTried=S.rdEdTried||{};if(S.rdEdTried[b.id])return;S.rdEdTried[b.id]=1;
 const imgs=await rdEdPages(blob);if(!imgs.length)return;const res=await rdEdAsk(imgs),b2=rdB(m[1]);if(!b2||rdEdHas(b2)||!Object.keys(res.e).length)return;b2.ed=Object.assign(res.e,{ai:1});prefsSave();toast('✨ بيانات الطبعة من صفحة الحقوق: '+rdEdLine(res.e));if(S.tab==='learn'&&!document.querySelector('#rdr')&&!document.documentElement.classList.contains('shon'))render()}catch(e){}}
{const p=rdFPut;rdFPut=function(k,v){const r=p.apply(this,arguments);try{if(/^pdf:/.test(k)&&v&&v.blob){const kk=rdVkKey(k);setTimeout(()=>rdEdAuto(kk,v.blob),1500)}}catch(e){}return r}}
A.rd_edopen=d=>{S.rdEdOpen=1;sheetRdEdit(d.id)};
A.rd_edrun=async(d,el)=>{const b=rdB(d.id);if(!b)return;const blob=await rdEdAnyPdf(b.id);if(!blob){A.rd_edopen(d);return}if(el){el.disabled=true;el.textContent='… يقرأ صفحة الحقوق'}
 try{const res=await rdEdAsk(await rdEdPages(blob));if(!Object.keys(res.e).length){toast('لم تظهر بيانات طبعة في الصفحات الأولى. أضفها يدوياً');A.rd_edopen(d);return}b.ed=Object.assign({},b.ed||{},res.e,{ai:1});prefsSave();toast('✓ '+rdEdLine(res.e));render()}catch(e){toast('تعذّر: '+(e.message||e));if(el){el.disabled=false;el.textContent='✨ استخرجها من الملف'}}};

/* صفحة الكتاب: سطر الطبعة */
{const bv=rdBookView;rdBookView=function(b0){let h=bv.apply(this,arguments);try{const b=b0||rdB(S.rdB);if(!b)return h;const hasPdf=rdEdHasPdf(b.id);
  const line=rdEdHas(b)?`<div class="rdedl"><span>📑 ${esc(rdEdLine(b.ed)||'')}${b.ed.editor?' · '+esc(b.ed.editor):''}</span>${b.ed.ai?'<small class="rdedrv">✨ من صفحة الحقوق · راجعها</small>':''}<button type="button" class="lnk" data-act="rd_edopen" data-id="${b.id}">تعديل</button></div>`
   :`<div class="rdedl none"><span>📑 بيانات الطبعة غير مسجّلة</span>${hasPdf?`<button type="button" class="lnk" data-act="rd_edrun" data-id="${b.id}">✨ استخرجها من الملف</button>`:''}<button type="button" class="lnk" data-act="rd_edopen" data-id="${b.id}">أضفها</button></div>`;
  const i=h.indexOf('<div class="card rdvols');const j=i>=0?i:h.indexOf('<div class="card rdrc');if(j>=0)h=h.slice(0,j)+line+h.slice(j);else h+=line}catch(e){}return h}}
/* بعد حفظ التعديل تزول علامة «راجعها» */
{const s=rdBSave;rdBSave=function(){const F=S.rdF||{},had=!!$('#rd_edx');const x=s.apply(this,arguments);try{if(had&&F.id){const b=rdB(F.id);if(b&&b.ed){delete b.ed.ai;prefsSave()}}}catch(e){}return x}}

/* التوثيق: كل فائدة من الكتاب تأخذ بيانات طبعته */
function rdEdMerge(ref){try{if(!ref||!ref.title)return ref;const b=rdSt().b.find(y=>y.t===ref.title&&rdEdHas(y));if(!b)return ref;['editor','edition','publisher','place','year'].forEach(k=>{if(b.ed[k]&&!ref[k])ref[k]=b.ed[k]})}catch(e){}return ref}
{const c=sheetCapture;sheetCapture=function(x,o){try{if(o&&o.type==='كتاب'&&o.ref)rdEdMerge(o.ref)}catch(e){}return c.apply(this,arguments)}}
{const fw=rdAnnFw;rdAnnFw=function(a,bid){const it=fw.apply(this,arguments);try{if(it&&it.ref){const r0=JSON.stringify(it.ref);rdEdMerge(it.ref);if(JSON.stringify(it.ref)!==r0)save()}}catch(e){}return it}}
