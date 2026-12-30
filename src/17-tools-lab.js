/* ---------- معمل الأدوات: ركن التأليف، أدوات PDF، الصوتيات والفيديو، ملفاتي (درايف) ---------- */
const LAB_SECS=[
 ['auth','✒️','ركن التأليف',()=>{const n=auProjects().length;return n?n+' مشروعاً في «'+AUTH_LIB+'» — الخطة والمادة والمسودات والإشراف':'مشاريع الكتب والبحوث'}],
 ['pdf','📑','أدوات PDF',()=>'دمج، استخراج، حذف، تدوير، صور ↔ PDF، علامة مائية، ترقيم، ضغط، استخراج النص'],
 ['media','🎧','الصوتيات والفيديو',()=>'قصّ، تحويل الصيغة، استخراج الصوت، ضغط، كتم، GIF، دمج، تغيير السرعة'],
 ['files','🗂️','ملفاتي',()=>'مدير ملفات على جوجل درايف: مجلدات، رفع، تنزيل، تثبيت، بحث']];
const LAB_KEYS=LAB_SECS.map(x=>x[0]);
const JS_LOADED={};
function loadJS(src){return JS_LOADED[src]=JS_LOADED[src]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete JS_LOADED[src];no(new Error('تعذّر تحميل '+src))};document.head.appendChild(s)})}
async function pdfLib(){await loadJS('/vendor/pdf-lib.min.js');return window.PDFLib}
async function pdfJs(){await loadJS('/vendor/pdf.min.js');const P=window.pdfjsLib;P.GlobalWorkerOptions.workerSrc='/vendor/pdf.worker.min.js';return P}
const fmtSize=b=>b==null?'':b<1024?b+' بايت':b<1048576?(b/1024).toFixed(0)+' ك.ب':(b/1048576).toFixed(1)+' م.ب';
const baseName=n=>String(n||'ملف').replace(/\.[^.]+$/,'');
const LAB={tool:'',files:[],out:[],text:'',busy:false,msg:'',pct:0};
function labReset(){LAB.files=[];LAB.out=[];LAB.text='';LAB.busy=false;LAB.msg='';LAB.pct=0}
function labProg(msg,pct){LAB.msg=msg;if(pct!=null)LAB.pct=pct;const el=$('#lab_prog');if(el)el.innerHTML=labProgHTML()}
const labProgHTML=()=>LAB.busy?`<div class="labp"><span>${esc(LAB.msg||'جارٍ العمل…')}</span>${LAB.pct?`<i style="width:${Math.min(100,LAB.pct)}%"></i>`:'<i class="ind"></i>'}</div>`:(LAB.msg?`<div class="labp done"><span>${esc(LAB.msg)}</span></div>`:'');
function labOutHTML(){if(!LAB.out.length&&!LAB.text)return '';
 const rows=LAB.out.map((o,k)=>`<div class="srow"><div class="stx"><b>${esc(o.name)}</b><small>${fmtSize(o.blob.size)}</small></div>
  <button class="ib" data-act="lab_dl" data-k="${k}" title="تنزيل" aria-label="تنزيل">${ic('down')}</button>
  <button class="ib" data-act="lab_drv" data-k="${k}" title="حفظ في درايف" aria-label="حفظ في درايف">${ic('cloud')}</button>
  ${/pdf$/i.test(o.name)&&S.stSec==='pdf'?`<button class="ib" data-act="lab_reuse" data-k="${k}" title="استعمله في أداة أخرى" aria-label="استعمله في أداة أخرى">${ic('spark')}</button>`:''}</div>`).join('');
 const txt=LAB.text?`<label class="l">النص المستخرج</label><textarea class="f" id="lab_txt" rows="10">${esc(LAB.text)}</textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn s" data-act="lab_tcopy">${ic('copy')} نسخ</button><button class="btn s" data-act="lab_tsave">${ic('plus')} حفظه فائدة</button></div>`:'';
 return `<div class="card"><div class="sec" style="margin:0 0 6px"><span>النتيجة</span></div>${rows}${txt}</div>`}
function labPicker(accept,multi,label){
 return `<label class="labin"><input type="file" id="lab_in" accept="${accept}" ${multi?'multiple':''} hidden><span>${ic('plus')} ${label}</span></label>
 ${LAB.files.length?`<div class="labfs">${LAB.files.map((f,k)=>`<div class="srow"><div class="stx"><b>${esc(f.name)}</b><small>${fmtSize(f.size)}</small></div>${multi&&k?`<button class="ib" data-act="lab_up" data-k="${k}" title="تقديم" aria-label="تقديم">↑</button>`:''}<button class="ib" data-act="lab_rm" data-k="${k}" title="إزالة" aria-label="إزالة">${ic('x')}</button></div>`).join('')}</div>`:''}`}
document.addEventListener('change',e=>{if(e.target.id!=='lab_in')return;const F=[...e.target.files];if(!F.length)return;const t=labToolDef();
 LAB.files=t&&t.multi?LAB.files.concat(F):[F[0]];LAB.out=[];LAB.text='';LAB.msg='';render()});

/* ---------- أدوات PDF ---------- */
const PDF_T=[
 ['merge','🧩','دمج ملفات PDF','application/pdf',1,'اختر ملفين أو أكثر، ورتّبها بزر ↑'],
 ['split','✂️','استخراج صفحات','application/pdf',0,'اكتب الصفحات المطلوبة: 1-3، 7، 10-12'],
 ['del','🗑️','حذف صفحات','application/pdf',0,'اكتب الصفحات التي تُحذف'],
 ['rot','🔄','تدوير الصفحات','application/pdf',0,'اترك الصفحات فارغة لتدوير الكل'],
 ['img2pdf','🖼️','صور إلى PDF','image/*',1,'كل صورة في صفحة A4 بترتيب الاختيار'],
 ['pdf2img','🏞️','PDF إلى صور','application/pdf',0,'صورة JPG لكل صفحة (حتى 40 صفحة)'],
 ['wm','💧','علامة مائية','application/pdf',0,'نص مائل شفاف في وسط كل صفحة'],
 ['num','🔢','ترقيم الصفحات','application/pdf',0,'رقم في أسفل كل صفحة'],
 ['cmp','🗜️','ضغط الحجم','application/pdf',0,'يحوّل الصفحات إلى صور مضغوطة؛ يناسب الملفات الممسوحة'],
 ['ocr','🔎','استخراج النص (OCR)','application/pdf,image/*',0,'يقرأ النص بالذكاء الاصطناعي، حتى 15 صفحة في المرة']];
const MED_T=[
 ['trim','✂️','قصّ مقطع','audio/*,video/*',0,'من الثانية… إلى الثانية… (مثل 1:20 إلى 3:05)'],
 ['conv','🔁','تحويل الصيغة','audio/*,video/*',0,'MP3، M4A، WAV، MP4'],
 ['aud','🎵','استخراج الصوت من فيديو','video/*',0,'ملف MP3'],
 ['vcmp','🗜️','ضغط فيديو','video/*',0,'تصغير الأبعاد وخفض الجودة لتقليل الحجم'],
 ['mute','🔇','كتم صوت الفيديو','video/*',0,'يحذف المسار الصوتي'],
 ['gif','🎞️','فيديو إلى GIF','video/*',0,'مقطع قصير متحرك'],
 ['join','🔗','دمج ملفات صوتية','audio/*',1,'يضمها في ملف MP3 واحد بالترتيب'],
 ['speed','⏩','تغيير سرعة الصوت','audio/*,video/*',0,'لمراجعة المحاضرات بسرعة أعلى']];
function labToolDef(){const L=S.stSec==='pdf'?PDF_T:S.stSec==='media'?MED_T:[];const t=L.find(x=>x[0]===LAB.tool);return t?{k:t[0],e:t[1],n:t[2],acc:t[3],multi:!!t[4],hint:t[5]}:null}
function vLabTools(list){if(LAB.tool&&!labToolDef())LAB.tool='';
 if(!LAB.tool)return `<div class="labg">${list.map(t=>`<button class="labt" data-act="lab_tool" data-k="${t[0]}"><span>${t[1]}</span><b>${t[2]}</b></button>`).join('')}</div>
  ${S.stSec==='media'?`<div class="muted" style="font-size:13px;margin-top:10px;line-height:1.8">تعمل الأدوات داخل جهازك فلا تُرفع ملفاتك إلى أي خادم. في أول استعمال يُحمَّل محرّك المعالجة (نحو 32 م.ب) مرة واحدة.</div>`:`<div class="muted" style="font-size:13px;margin-top:10px">تعمل داخل جهازك، والملفات لا تغادره إلا إذا حفظتها في درايف.</div>`}`;
 const t=labToolDef();
 return `<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:17px">${t.e} ${t.n}</b><a class="lnk" data-act="lab_tool" data-k="">كل الأدوات</a></div>
 <div class="muted" style="font-size:13px;margin:4px 0 10px">${esc(t.hint)}</div>
 ${labPicker(t.acc,t.multi,t.multi?'إضافة ملفات':'اختيار ملف')}
 ${labOpts(t.k)}
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="lab_run" ${LAB.busy?'disabled':''}>${ic('spark')} تنفيذ</button>
 <div id="lab_prog">${labProgHTML()}</div></div>${labOutHTML()}`}
function labOpts(k){const v=id=>esc((LAB.o||{})[id]||'');
 if(k==='split'||k==='del')return `<label class="l">الصفحات</label><input class="f" id="lo_rng" placeholder="1-3، 7" value="${v('rng')}" inputmode="numeric">`;
 if(k==='rot')return `<div class="two"><div><label class="l">الاتجاه</label><select class="f" id="lo_ang"><option value="90">90° مع عقارب الساعة</option><option value="180">180°</option><option value="270">90° عكس عقارب الساعة</option></select></div><div><label class="l">الصفحات</label><input class="f" id="lo_rng" placeholder="الكل"></div></div>`;
 if(k==='wm')return `<label class="l">نص العلامة</label><input class="f" id="lo_wm" value="${v('wm')||'يحيى الحربي'}">`;
 if(k==='num')return `<div class="two"><div><label class="l">الشكل</label><select class="f" id="lo_nf"><option value="n">1</option><option value="nt">1 / 20</option><option value="d">— 1 —</option></select></div><div><label class="l">ابدأ من الصفحة</label><input class="f" id="lo_ns" value="1" inputmode="numeric"></div></div>`;
 if(k==='cmp')return `<label class="l">الجودة</label><select class="f" id="lo_q"><option value="m">متوازنة</option><option value="l">حجم أصغر</option><option value="h">جودة أعلى</option></select>`;
 if(k==='ocr')return `<label class="l">الصفحات (لملف PDF)</label><input class="f" id="lo_rng" placeholder="1-5 (الافتراضي أول 15 صفحة)">`;
 if(k==='trim')return `<div class="two"><div><label class="l">من</label><input class="f" id="lo_s" placeholder="0:00" value="${v('s')}"></div><div><label class="l">إلى</label><input class="f" id="lo_e" placeholder="1:30" value="${v('e')}"></div></div>`;
 if(k==='conv')return `<label class="l">الصيغة الجديدة</label><select class="f" id="lo_fmt"><option value="mp3">MP3 (صوت)</option><option value="m4a">M4A (صوت)</option><option value="wav">WAV (صوت بلا ضغط)</option><option value="mp4">MP4 (فيديو)</option></select>`;
 if(k==='vcmp')return `<label class="l">الأبعاد</label><select class="f" id="lo_h"><option value="720">720p</option><option value="480">480p (أصغر)</option><option value="1080">1080p</option></select>`;
 if(k==='gif')return `<div class="two"><div><label class="l">من الثانية</label><input class="f" id="lo_s" placeholder="0:00"></div><div><label class="l">المدة (ثوانٍ)</label><input class="f" id="lo_d" value="5" inputmode="numeric"></div></div>`;
 if(k==='speed')return `<label class="l">السرعة</label><select class="f" id="lo_sp"><option value="1.25">1.25×</option><option value="1.5" selected>1.5×</option><option value="1.75">1.75×</option><option value="2">2×</option><option value="0.75">0.75× (أبطأ)</option></select>`;
 return ''}
const ov=id=>{const el=$('#'+id);return el?el.value.trim():''};
function parseRange(s,n){s=String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[،؛]/g,',').replace(/\s+/g,'');if(!s)return [...Array(n).keys()];
 const out=new Set();s.split(',').filter(Boolean).forEach(p=>{const m=p.match(/^(\d+)(?:[-–](\d+))?$/);if(!m)return;let a=+m[1],b=m[2]?+m[2]:a;if(a>b)[a,b]=[b,a];for(let k=a;k<=b&&k<=n;k++)if(k>=1)out.add(k-1)});return [...out].sort((a,b)=>a-b)}
async function pdfRender(file,pages,scale,q,each){const P=await pdfJs();const doc=await P.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;const n=doc.numPages;const idx=pages?pages(n):[...Array(n).keys()];const res=[];
 for(let j=0;j<idx.length;j++){const pg=await doc.getPage(idx[j]+1);const vp=pg.getViewport({scale});const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:x,viewport:vp}).promise;const b1=pg.getViewport({scale:1});res.push({blob:await new Promise(r=>c.toBlob(r,'image/jpeg',q)),w:b1.width,h:b1.height,p:idx[j]+1,url:each?c.toDataURL('image/jpeg',q):null});c.width=c.height=0;labProg('صفحة '+(j+1)+' من '+idx.length,(j+1)/idx.length*100)}
 return {res,n}}
function labImgToJpeg(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const k=Math.min(1,2400/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>ok({blob:b,w:c.width,h:c.height}),'image/jpeg',.88)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('تعذّر فتح الصورة '+file.name))};im.src=u})}
function textPng(t,px){const c=document.createElement('canvas'),x=c.getContext('2d');const f=`700 ${px}px 'Noto Naskh Arabic','Traditional Arabic','Amiri',serif`;x.font=f;const w=Math.ceil(x.measureText(t).width)+20;c.width=w;c.height=Math.ceil(px*1.6);x.font=f;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(t,w/2,c.height/2);return new Promise(r=>c.toBlob(b=>b.arrayBuffer().then(a=>r({a:new Uint8Array(a),w,h:c.height})),'image/png'))}
async function pdfRun(k){const PL=await pdfLib();const {PDFDocument,degrees,StandardFonts,rgb}=PL;const F=LAB.files;const nm=baseName(F[0].name);
 const load=async f=>PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});const out=async(doc,name)=>{const b=await doc.save();LAB.out=[{name,blob:new Blob([b],{type:'application/pdf'})}]};
 if(k==='merge'){if(F.length<2)throw new Error('اختر ملفين على الأقل');const d=await PDFDocument.create();for(let j=0;j<F.length;j++){labProg('يدمج '+F[j].name,(j+1)/F.length*100);const s=await load(F[j]);(await d.copyPages(s,s.getPageIndices())).forEach(p=>d.addPage(p))}return out(d,nm+' - مدمج.pdf')}
 if(k==='split'||k==='del'){const s=await load(F[0]);const n=s.getPageCount();const r=parseRange(ov('lo_rng'),n);if(!ov('lo_rng'))throw new Error('اكتب أرقام الصفحات');const keep=k==='split'?r:[...Array(n).keys()].filter(i=>!r.includes(i));if(!keep.length)throw new Error('لن تبقى أي صفحة');const d=await PDFDocument.create();(await d.copyPages(s,keep)).forEach(p=>d.addPage(p));return out(d,nm+(k==='split'?' - صفحات مختارة.pdf':' - بعد الحذف.pdf'))}
 if(k==='rot'){const d=await load(F[0]);const P=d.getPages();const a=+ov('lo_ang')||90;parseRange(ov('lo_rng'),P.length).forEach(i=>{const p=P[i];p.setRotation(degrees(((p.getRotation().angle||0)+a)%360))});return out(d,nm+' - مدوّر.pdf')}
 if(k==='img2pdf'){const d=await PDFDocument.create();for(let j=0;j<F.length;j++){labProg('صورة '+(j+1)+' من '+F.length,(j+1)/F.length*100);const im=await labImgToJpeg(F[j]);const e=await d.embedJpg(new Uint8Array(await im.blob.arrayBuffer()));const W=595,H=842,m=24;const s=Math.min((W-2*m)/im.w,(H-2*m)/im.h);const w=im.w*s,h=im.h*s;d.addPage([W,H]).drawImage(e,{x:(W-w)/2,y:(H-h)/2,width:w,height:h})}return out(d,nm+' - صور.pdf')}
 if(k==='pdf2img'){const {res}=await pdfRender(F[0],n=>[...Array(Math.min(n,40)).keys()],2,.9);LAB.out=res.map(r=>({name:nm+' - صفحة '+r.p+'.jpg',blob:r.blob}));return}
 if(k==='wm'){const t=ov('lo_wm');if(!t)throw new Error('اكتب نص العلامة');LAB.o=Object.assign(LAB.o||{},{wm:t});const d=await load(F[0]);const im=await textPng(t,120);const e=await d.embedPng(im.a);
  d.getPages().forEach(p=>{const {width:W,height:H}=p.getSize();const s=Math.min(W*.8/im.w,1);const w=im.w*s,h=im.h*s;const ang=Math.atan2(H,W);p.drawImage(e,{x:W/2-(w/2)*Math.cos(ang)+(h/2)*Math.sin(ang),y:H/2-(w/2)*Math.sin(ang)-(h/2)*Math.cos(ang),width:w,height:h,rotate:degrees(ang*180/Math.PI),opacity:.13})});return out(d,nm+' - بعلامة مائية.pdf')}
 if(k==='num'){const d=await load(F[0]);const f=await d.embedFont(StandardFonts.Helvetica);const P=d.getPages();const st=Math.max(1,+ov('lo_ns')||1),fm=ov('lo_nf')||'n';P.forEach((p,i)=>{if(i+1<st)return;const n=i+1-st+1,tot=P.length-st+1;const t=fm==='nt'?n+' / '+tot:fm==='d'?'- '+n+' -':String(n);const {width:W}=p.getSize();const w=f.widthOfTextAtSize(t,11);p.drawText(t,{x:(W-w)/2,y:22,size:11,font:f,color:rgb(.25,.25,.3)})});return out(d,nm+' - مرقّم.pdf')}
 if(k==='cmp'){const q={l:[1.1,.5],m:[1.5,.62],h:[2,.75]}[ov('lo_q')||'m'];const {res}=await pdfRender(F[0],null,q[0],q[1]);const d=await PDFDocument.create();for(const r of res){const e=await d.embedJpg(new Uint8Array(await r.blob.arrayBuffer()));d.addPage([r.w,r.h]).drawImage(e,{x:0,y:0,width:r.w,height:r.h})}await out(d,nm+' - مضغوط.pdf');
  const a=F[0].size,b=LAB.out[0].blob.size;LAB.doneMsg=b<a?`صغُر الملف من ${fmtSize(a)} إلى ${fmtSize(b)}`:`لم يصغر الملف (${fmtSize(a)} ← ${fmtSize(b)})؛ الملف الأصلي مضغوط أصلاً، فاحتفظ به`;return}
 if(k==='ocr'){if(!S.aiOn)throw new Error('استخراج النص يحتاج تفعيل الذكاء الاصطناعي');let imgs=[];
  if(/pdf/i.test(F[0].type)||/\.pdf$/i.test(F[0].name)){const {res}=await pdfRender(F[0],n=>parseRange(ov('lo_rng'),n).slice(0,15),2,.85,true);imgs=res.map(r=>({u:r.url,p:r.p}))}
  else{const im=await labImgToJpeg(F[0]);imgs=[{u:await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(im.blob)}),p:0}]}
  const parts=[];for(let j=0;j<imgs.length;j++){labProg('يقرأ '+(imgs[j].p?'الصفحة '+imgs[j].p:'الصورة')+' ('+(j+1)+' من '+imgs.length+')',(j+1)/imgs.length*100);
   try{const o=parseJSON(await ai('ocr',{img:imgs[j].u,how:'full',mt:'image/jpeg'}))||{};parts.push((imgs.length>1?'— صفحة '+imgs[j].p+' —\n':'')+String(o.text||'').trim())}catch(e){parts.push('— صفحة '+imgs[j].p+': تعذّرت القراءة —')}}
  LAB.text=parts.join('\n\n');LAB.ocrName=nm;return}}

/* ---------- الصوتيات والفيديو (ffmpeg.wasm داخل الجهاز) ---------- */
const FF={ff:null,loading:null};
async function blobURL(u,type,label){const r=await fetch(u);if(!r.ok)throw new Error('تعذّر تحميل المحرّك');const tot=+r.headers.get('content-length')||0;
 if(!r.body||!tot)return URL.createObjectURL(new Blob([await r.arrayBuffer()],{type}));const rd=r.body.getReader();const ch=[];let got=0;
 for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;labProg(label+' '+fmtSize(got)+' من '+fmtSize(tot),got/tot*100)}return URL.createObjectURL(new Blob(ch,{type}))}
async function ffGet(){if(FF.ff)return FF.ff;if(FF.loading)return FF.loading;
 FF.loading=(async()=>{await loadJS('/vendor/ffmpeg/ffmpeg.js');const base='https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd';
  const coreURL=await blobURL(base+'/ffmpeg-core.js','text/javascript','يحمّل المحرّك');const wasmURL=await blobURL(base+'/ffmpeg-core.wasm','application/wasm','يحمّل المحرّك (مرة واحدة)');
  const ff=new FFmpegWASM.FFmpeg();ff.on('progress',({progress})=>{if(LAB.busy&&progress>0&&progress<=1)labProg('يعالج… '+Math.round(progress*100)+'%',progress*100)});
  await ff.load({coreURL,wasmURL});FF.ff=ff;return ff})();
 try{return await FF.loading}catch(e){FF.loading=null;throw e}}
const tsec=s=>{s=String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();if(!s)return 0;const p=s.split(':').map(Number);if(p.some(isNaN))return NaN;return p.reduce((a,b)=>a*60+b,0)};
const extOf=n=>(String(n).match(/\.([a-z0-9]+)$/i)||[,''])[1].toLowerCase()||'bin';
async function medRun(k){const F=LAB.files;const ff=await ffGet();const nm=baseName(F[0].name);const ins=[];
 for(let j=0;j<F.length;j++){const n='in'+j+'.'+extOf(F[j].name);await ff.writeFile(n,new Uint8Array(await F[j].arrayBuffer()));ins.push(n)}
 const isV=/^video/.test(F[0].type)||/\.(mp4|mov|m4v|webm|mkv|avi)$/i.test(F[0].name);let args,out,label,mime;
 if(k==='trim'){const a=tsec(ov('lo_s')),b=tsec(ov('lo_e'));if(isNaN(a)||isNaN(b)||!b||b<=a)throw new Error('اكتب وقت البداية والنهاية بصيغة دقيقة:ثانية');LAB.o={s:ov('lo_s'),e:ov('lo_e')};out='out.'+extOf(F[0].name);args=['-ss',String(a),'-i',ins[0],'-t',String(b-a),'-c','copy',out];label=nm+' - مقصوص.'+extOf(F[0].name)}
 if(k==='conv'){const f=ov('lo_fmt')||'mp3';out='out.'+f;args=f==='mp3'?['-i',ins[0],'-vn','-c:a','libmp3lame','-q:a','4',out]:f==='m4a'?['-i',ins[0],'-vn','-c:a','aac','-b:a','128k',out]:f==='wav'?['-i',ins[0],'-vn',out]:['-i',ins[0],'-c:v','libx264','-preset','veryfast','-crf','26','-c:a','aac','-b:a','128k','-movflags','+faststart',out];label=nm+'.'+f}
 if(k==='aud'){out='out.mp3';args=['-i',ins[0],'-vn','-c:a','libmp3lame','-q:a','4',out];label=nm+' - صوت.mp3'}
 if(k==='vcmp'){const h=ov('lo_h')||'720';out='out.mp4';args=['-i',ins[0],'-vf','scale=-2:\'min('+h+',ih)\'','-c:v','libx264','-preset','veryfast','-crf','28','-c:a','aac','-b:a','96k','-movflags','+faststart',out];label=nm+' - مضغوط.mp4'}
 if(k==='mute'){out='out.'+extOf(F[0].name);args=['-i',ins[0],'-an','-c:v','copy',out];label=nm+' - بلا صوت.'+extOf(F[0].name)}
 if(k==='gif'){const a=tsec(ov('lo_s'))||0,d=Math.min(30,Math.max(1,+ov('lo_d')||5));out='out.gif';args=['-ss',String(a),'-t',String(d),'-i',ins[0],'-vf','fps=10,scale=480:-1:flags=lanczos',out];label=nm+'.gif'}
 if(k==='join'){if(ins.length<2)throw new Error('اختر ملفين على الأقل');out='out.mp3';args=ins.flatMap(n=>['-i',n]).concat(['-filter_complex',ins.map((_,j)=>'['+j+':a]').join('')+'concat=n='+ins.length+':v=0:a=1[a]','-map','[a]','-c:a','libmp3lame','-q:a','4',out]);label=nm+' - مدمج.mp3'}
 if(k==='speed'){const sp=+(ov('lo_sp')||1.5);out=isV?'out.mp4':'out.mp3';args=isV?['-i',ins[0],'-filter_complex','[0:v]setpts='+(1/sp).toFixed(4)+'*PTS[v];[0:a]atempo='+sp+'[a]','-map','[v]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','26','-c:a','aac',out]:['-i',ins[0],'-vn','-filter:a','atempo='+sp,'-c:a','libmp3lame','-q:a','4',out];label=nm+' - '+sp+'x.'+(isV?'mp4':'mp3')}
 mime={mp3:'audio/mpeg',m4a:'audio/mp4',wav:'audio/wav',mp4:'video/mp4',gif:'image/gif',mov:'video/quicktime',webm:'video/webm'}[extOf(out)]||'application/octet-stream';
 labProg('يعالج…',1);const rc=await ff.exec(args);let data=null;try{data=await ff.readFile(out)}catch(e){}
 for(const n of ins.concat([out]))try{await ff.deleteFile(n)}catch(e){}
 if(!data||!data.length)throw new Error(rc?'تعذّرت المعالجة؛ قد تكون الصيغة غير مدعومة':'لم يُنتج ملف');LAB.out=[{name:label,blob:new Blob([data.buffer],{type:mime})}]}

/* ---------- ملفاتي على درايف ---------- */
const FS={root:null,path:[],list:null,err:'',q:'',busy:false};
const FS_SUBS=['PDF','صوتيات','فيديو','صور','مستندات','التأليف'];
const DF='https://www.googleapis.com/drive/v3/files';
function dReady(){return DRV.tok&&Date.now()<DRV.exp}
function dAuth(){return new Promise(async(ok,no)=>{if(dReady())return ok(true);if(!CFG.GOOGLE_CLIENT_ID)return no(new Error('لم يُضبط معرّف Google'));await driveLoad();
 const c=google.accounts.oauth2.initTokenClient({client_id:CFG.GOOGLE_CLIENT_ID,scope:DRV_SCOPE,callback:r=>{if(r.error)return no(new Error('لم يكتمل الربط بدرايف'));DRV.tok=r.access_token;drvGot(r);DRV.exp=Date.now()+(r.expires_in-60)*1000;localStorage.setItem('drive_ok','1');ok(true)}});
 c.requestAccessToken({prompt:localStorage.getItem('drive_ok2')?'':'consent'})})}
async function dj(url,opt){const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({},dh(),(opt||{}).headers||{})}));if(r.status===401){DRV.tok=null;throw new Error('انتهت جلسة درايف؛ اضغط «ربط درايف»')}if(!r.ok)throw new Error('درايف '+r.status);return r.status===204?{}:r.json()}
async function dMkdir(name,parent){const ex=await dFind(`name='${name.replace(/'/g,"\\'")}' and '${parent}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`);if(ex.length)return ex[0].id;
 return (await dj(DF,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,mimeType:'application/vnd.google-apps.folder',parents:[parent]})})).id}
async function fsRoot(){if(FS.root)return FS.root;let id=localStorage.getItem('fs_root');
 if(id){try{const j=await dj(DF+'/'+id+'?fields=id,trashed');if(!j.trashed){FS.root=id;return id}}catch(e){}}
 const top=await dFolder();id=await dMkdir('ملفاتي',top);for(const s of FS_SUBS)await dMkdir(s,id);localStorage.setItem('fs_root',id);FS.root=id;return id}
const fsCur=()=>FS.path.length?FS.path[FS.path.length-1].id:FS.root;
async function fsLoad(){FS.busy=true;FS.err='';try{await fsRoot();const q=FS.q?`name contains '${FS.q.replace(/'/g,"\\'")}' and trashed=false`:`'${fsCur()}' in parents and trashed=false`;
 const j=await dj(DF+'?pageSize=300&orderBy='+encodeURIComponent('folder,starred desc,modifiedTime desc')+'&fields='+encodeURIComponent('files(id,name,mimeType,size,modifiedTime,starred,webViewLink)')+'&q='+encodeURIComponent(q));FS.list=j.files||[]}
 catch(e){FS.err=e.message;FS.list=null}FS.busy=false;if(S.stSec==='files')render()}
const isDir=f=>f.mimeType==='application/vnd.google-apps.folder';
const fIcon=f=>isDir(f)?'📁':/pdf/.test(f.mimeType)?'📕':/^audio/.test(f.mimeType)?'🎧':/^video/.test(f.mimeType)?'🎬':/^image/.test(f.mimeType)?'🖼️':/document|word/.test(f.mimeType)?'📄':/sheet|excel/.test(f.mimeType)?'📊':'📎';
function vFiles(){
 if(!dReady())return `<div class="card"><div style="font-size:15px;line-height:1.9">ملفاتك تُحفظ في درايف داخل مجلد «معين المعرفة ← ملفاتي»، مرتبة في مجلدات: ${FS_SUBS.join('، ')}.</div>
  <div class="muted" style="font-size:13px;margin-top:6px">يرى التطبيق ما يرفعه هو فقط في درايف، لا بقية ملفاتك.</div><button class="btn ai w" style="width:100%;margin-top:12px" data-act="fs_conn">${ic('cloud')} ربط درايف</button></div>`;
 if(FS.list===null&&!FS.err&&!FS.busy){FS.busy=true;setTimeout(fsLoad,0)}
 const crumbs=`<div class="fscr"><a data-act="fs_go" data-k="-1">ملفاتي</a>${FS.path.map((p,k)=>` ‹ <a data-act="fs_go" data-k="${k}">${esc(p.name)}</a>`).join('')}</div>`;
 const bar=`<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px"><input class="f" id="fs_q" placeholder="ابحث في ملفاتك" value="${esc(FS.q)}" style="flex:1;min-width:150px"><button class="btn s" data-act="fs_find">بحث</button></div>
  <div class="row" style="gap:8px;flex-wrap:wrap"><label class="btn s labin2"><input type="file" id="fs_in" multiple hidden>${ic('plus')} رفع ملفات</label><button class="btn g" data-act="fs_mk">📁 مجلد جديد</button><button class="btn g" data-act="fs_ref">تحديث</button></div>`;
 const L=FS.list||[];const rows=L.map(f=>`<div class="srow fsr"><div class="stx" data-act="${isDir(f)?'fs_open':'fs_dl'}" data-id="${f.id}" data-n="${esc(f.name)}"><b>${f.starred?'📌 ':''}${fIcon(f)} ${esc(f.name)}</b><small>${isDir(f)?'مجلد':fmtSize(+f.size)} · ${new Date(f.modifiedTime).toLocaleDateString('ar',{day:'numeric',month:'short',year:'numeric'})}</small></div>
  <button class="ib" data-act="fs_more" data-id="${f.id}" aria-label="خيارات">⋯</button></div>`).join('');
 return `<div class="card">${bar}</div>${crumbs}<div id="fs_prog"></div><div class="card" style="padding:6px 14px">${FS.busy?'<div class="muted" style="padding:12px 0">يحمّل…</div>':FS.err?`<div style="color:#EF4444;padding:10px 0">${esc(FS.err)}</div>`:rows||'<div class="muted" style="padding:12px 0">لا ملفات هنا بعد.</div>'}</div>`}
async function dUpload(blob,name,parent,onp){const s=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name',{method:'POST',headers:{...dh(),'content-type':'application/json; charset=UTF-8','X-Upload-Content-Type':blob.type||'application/octet-stream'},body:JSON.stringify({name,parents:[parent]})});
 if(!s.ok)throw new Error('درايف '+s.status);const loc=s.headers.get('location');
 return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('PUT',loc);x.upload.onprogress=e=>{if(e.lengthComputable&&onp)onp(e.loaded/e.total)};x.onload=()=>x.status<300?ok(JSON.parse(x.responseText||'{}')):no(new Error('رفع '+x.status));x.onerror=()=>no(new Error('انقطع الرفع'));x.send(blob)})}
const subFor=(name,type)=>/pdf/i.test(type)||/\.pdf$/i.test(name)?'PDF':/^audio/.test(type)?'صوتيات':/^video/.test(type)?'فيديو':/^image/.test(type)?'صور':'مستندات';
async function toDrive(blob,name,sub){await dAuth();const root=await fsRoot();const p=await dMkdir(sub||subFor(name,blob.type),root);return dUpload(blob,name,p,f=>{const el=$('#lab_prog')||$('#fs_prog');if(el)el.innerHTML=`<div class="labp"><span>يرفع إلى درايف ${Math.round(f*100)}%</span><i style="width:${f*100}%"></i></div>`})}
document.addEventListener('change',async e=>{if(e.target.id!=='fs_in')return;const F=[...e.target.files];if(!F.length)return;const p=fsCur();
 for(let j=0;j<F.length;j++){try{await dUpload(F[j],F[j].name,p,f=>{const el=$('#fs_prog');if(el)el.innerHTML=`<div class="labp"><span>يرفع ${esc(F[j].name)} (${j+1}/${F.length}) ${Math.round(f*100)}%</span><i style="width:${f*100}%"></i></div>`})}catch(er){toast('تعذّر رفع '+F[j].name+': '+er.message)}}
 toast('رُفعت الملفات ✓');fsLoad()});
async function fsBlob(id){const r=await fetch(DF+'/'+id+'?alt=media',{headers:dh()});if(!r.ok)throw new Error('تنزيل '+r.status);return r.blob()}
function fsMore(id){const f=(FS.list||[]).find(x=>x.id===id);if(!f)return;const tool=/pdf/.test(f.mimeType)?'pdf':/^(audio|video)/.test(f.mimeType)?'media':'';
 openSheet(`<div class="hd"><h2>${fIcon(f)} ${esc(f.name)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="setlist">${isDir(f)?`<button class="setrow" data-act="fs_open" data-id="${f.id}" data-n="${esc(f.name)}"><span class="sei">📂</span><span class="set"><b>فتح المجلد</b></span></button>`:`<button class="setrow" data-act="fs_dl" data-id="${f.id}" data-n="${esc(f.name)}"><span class="sei">⬇️</span><span class="set"><b>تنزيل</b></span></button>`}
 ${tool?`<button class="setrow" data-act="fs_tool" data-id="${f.id}" data-t="${tool}"><span class="sei">🛠️</span><span class="set"><b>فتحه في ${tool==='pdf'?'أدوات PDF':'أدوات الصوتيات والفيديو'}</b></span></button>`:''}
 ${f.webViewLink?`<a class="setrow" href="${esc(f.webViewLink)}" target="_blank" rel="noopener"><span class="sei">↗</span><span class="set"><b>فتحه في درايف</b></span></a>`:''}
 <button class="setrow" data-act="fs_star" data-id="${f.id}"><span class="sei">📌</span><span class="set"><b>${f.starred?'إلغاء التثبيت':'تثبيت في الأعلى'}</b></span></button>
 <button class="setrow" data-act="fs_ren" data-id="${f.id}"><span class="sei">✏️</span><span class="set"><b>إعادة التسمية</b></span></button>
 <button class="setrow" data-act="fs_trash" data-id="${f.id}"><span class="sei">🗑️</span><span class="set"><b>نقل إلى سلة درايف</b><small>يمكن استرجاعه من درايف خلال 30 يوماً</small></span></button></div>`)}

/* ---------- ركن التأليف ---------- */
const AU_ST=['فكرة','خطة','جمع المادة','مسودة','تحرير','مراجعة','جاهز'];
const AU_SUB={eval:'الفكرة والتقييم',plan:'الخطة والفهرس',gaps:'المادة والفجوات',draft:'المسودات',review:'ملاحظات الإشراف'};
const AU={k:'',busy:'',out:'',ch:0};
const auKey=(sh,p)=>sh+'|'+p;
function auProjects(){const out=[];const seen=new Set();const sh=(SHELVES.find(d=>d.n===AUTH_LIB)||{nb:[]}).nb;
 sh.forEach(s=>{(PREFS.subs&&PREFS.subs[AUTH_LIB+'|'+s]||[]).forEach(p=>{const k=auKey(s,p);if(!seen.has(k)){seen.add(k);out.push({sh:s,p,k})}})});
 S.items.forEach(i=>{if(i.field!==AUTH_LIB||!i.topic)return;const p=i.topic.split('>')[0].trim();const k=auKey(i.notebook,p);if(p&&!seen.has(k)){seen.add(k);out.push({sh:i.notebook,p,k})}});return out}
const auItems=pr=>S.items.filter(i=>i.field===AUTH_LIB&&i.notebook===pr.sh&&(i.topic||'').split('>')[0].trim()===pr.p);
function auSt(k){PREFS.authp=PREFS.authp||{};return PREFS.authp[k]=PREFS.authp[k]||{stage:0,plan:null,mat:[]}}
/* الطيّ والفتح للأقسام — يُتذكّر لكل قسم */
let FOLD=null;function foldGet(){if(!FOLD){try{FOLD=JSON.parse(localStorage.getItem('fold')||'{}')}catch(e){FOLD={}}}return FOLD}
function foldOpen(k,def){const F=foldGet();return k in F?!!F[k]:def}
function foldSet(k,v){const F=foldGet();F[k]=v;try{localStorage.setItem('fold',JSON.stringify(F))}catch(e){}}
function fold(k,head,cnt,body,def,ex){const o=foldOpen(k,def!==false);return `<div class="fold ${o?'open':''}" data-fk="${esc(k)}"><div class="sec foldh"><button type="button" class="foldt" data-act="fold" data-k="${esc(k)}" aria-expanded="${o}"><span class="foldi">${ic('chev')}</span><span>${head}</span>${cnt!=null&&cnt!==''?`<small class="foldc">${cnt}</small>`:''}</button>${ex||''}</div><div class="foldb"><div class="foldin">${body}</div></div></div>`}
function foldBar(pfx){return `<div class="foldbar"><a class="lnk" data-act="fold_all" data-p="${esc(pfx)}" data-v="1">فتح الكل</a><span>·</span><a class="lnk" data-act="fold_all" data-p="${esc(pfx)}" data-v="0">طيّ الكل</a></div>`}
Object.assign(A,{fold:(d,el)=>{const w=el.closest('.fold');const o=!w.classList.contains('open');w.classList.toggle('open',o);el.setAttribute('aria-expanded',o);foldSet(d.k,o)},
 fold_all:d=>{const v=d.v==='1';document.querySelectorAll('.fold').forEach(w=>{const k=w.dataset.fk||'';if(!k.startsWith(d.p))return;w.classList.toggle('open',v);const b=w.querySelector('.foldt');if(b)b.setAttribute('aria-expanded',v);foldSet(k,v)})}});
function vAuth(){
 const P=auProjects();if(!P.length)return `<div class="card muted">لا مشاريع بعد في «${AUTH_LIB}». أضف مجلداً فرعياً لمشروع داخل أحد رفوفها.</div>`;
 if(!AU.k){const by={};P.forEach(p=>(by[p.sh]=by[p.sh]||[]).push(p));
  const E=Object.entries(by),av=vwGet('box','au','list');return `<div class="vwbar2">${E.length>1?foldBar('au:'):'<span></span>'}${vwSeg('box',av,{list:['☰','قائمة'],grid:['▦','مربعات']},'au')}</div>`+E.map(([sh,L])=>fold('au:'+sh,`${shelfIc(AUTH_LIB,sh)} ${esc(sh)}`,L.length,av==='grid'?`<div class="boxes grid">${L.map(p=>{const st=auSt(p.k),n=auItems(p).length;return `<button class="box" data-act="au_open" data-k="${esc(p.k)}"><span class="bxe">✒️</span><span class="bxt"><b>${esc(p.p)}</b><small>${AU_ST[st.stage]} · ${n} ${n===1?'ملاحظة':'ملاحظات'}</small></span></button>`}).join('')}</div>`:`<div class="card" style="padding:4px 14px">${L.map(p=>{const st=auSt(p.k);const n=auItems(p).length;
   return `<div class="srow"><div class="stx" data-act="au_open" data-k="${esc(p.k)}"><b>${esc(p.p)}</b><small>${AU_ST[st.stage]} · ${n} ${n===1?'ملاحظة':'ملاحظات'}${st.mat&&st.mat.length?' · مادة: '+st.mat.length:''}</small></div><span class="auchip s${st.stage}">${AU_ST[st.stage]}</span></div>`}).join('')}</div>`)).join('')}
 const pr=P.find(x=>x.k===AU.k);if(!pr){AU.k='';return vAuth()}const st=auSt(pr.k);const its=auItems(pr);
 const groups={};its.forEach(i=>{const s=(i.topic||'').split('>').slice(1).map(x=>x.trim()).join(' › ')||'الفكرة الأصلية';(groups[s]=groups[s]||[]).push(i)});
 const plan=st.plan;const chs=plan&&plan.chapters||[];
 const tools=[['eval','💡','تقييم الفكرة','الجوهر، الجمهور، الأصالة، المخاطر، الحكم'],['plan','🗺️','الخطة والفهرس','إشكالية وأهداف ومنهج، وأبواب وفصول ومباحث'],['mat','📚','جمع المادة من مكتبتك','بحث بالمعنى في كل فوائدك'],['gaps','🧭','تقرير الفجوات','ما غطّته مادتك وما ينقصها لكل فصل'],['draft','✍️','مسودة فصل','من مادتك فقط، بحواشٍ من مراجعها'],['review','🎓','مراجعة المشرف','نقد علمي ومنهجي ولغوي بأولويات'],['word','📄','تصدير Word','الخطة والمسودات في ملف واحد'],['pack','📦','حزمة لمهارات Claude','الخطة والمادة بتوثيقها لمشروعك في Claude']];
 return `<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:18px">${esc(pr.p)}</b><a class="lnk" data-act="au_open" data-k="">كل المشاريع</a></div>
 <div class="muted" style="font-size:13px;margin:2px 0 10px">${esc(AUTH_LIB)} › ${esc(pr.sh)}</div>
 <div class="austeps">${AU_ST.map((s,j)=>`<button class="${j<=st.stage?'on':''} ${j===st.stage?'cur':''}" data-act="au_stage" data-j="${j}">${s}</button>`).join('')}</div></div>
 ${plan?`<div class="card"><div class="sec" style="margin:0 0 6px"><span>🗺️ ${esc(plan.title||'الخطة')}</span></div>${plan.problem?`<div style="font-size:14px;line-height:1.9;margin-bottom:6px"><b>الإشكالية:</b> ${esc(plan.problem)}</div>`:''}
  ${chs.map((c,j)=>`<div class="auch"><b>${j+1}. ${esc(c.t)}</b>${(c.secs||[]).length?`<small>${(c.secs||[]).map(esc).join(' · ')}</small>`:''}</div>`).join('')}</div>`:''}
 <div class="labg au">${tools.map(t=>`<button class="labt" data-act="au_do" data-k="${t[0]}" ${AU.busy?'disabled':''}><span>${t[1]}</span><b>${t[2]}</b><small>${t[3]}</small></button>`).join('')}</div>
 ${AU.busy?`<div class="labp"><span>${esc(AU.busy)}</span><i class="ind"></i></div>`:''}
 ${AU.out?`<div class="card"><div class="out" style="white-space:pre-wrap">${esc(AU.out)}</div><div class="row" style="margin-top:10px"><button class="btn s" data-act="au_copy">${ic('copy')} نسخ</button></div></div>`:''}
 ${fold('auf:'+pr.k,'ملفات المشروع في المكتبة',its.length,(()=>{const v=vwGet('item','auf','rows');return `<div class="vwbar2"><span></span>${vwSeg('item',v,Object.assign({rows:['≡','صفوف']},VW_ITEM),'auf')}</div>`+Object.entries(groups).map(([g,L])=>v==='rows'?`<div class="card" style="padding:6px 14px"><div class="muted" style="font-size:13px;margin:6px 0">${esc(g)} <small>(${L.length})</small></div>${L.map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(String(i.text).slice(0,90))}</small></div></div>`).join('')}</div>`:`<div class="muted" style="font-size:13px;margin:10px 0 6px">${esc(g)} <small>(${L.length})</small></div>${itemsView(L,'auf','rows')}`).join('')})())}
 ${st.mat&&st.mat.length?`<div class="sec"><span>المادة المعتمدة (${st.mat.length})</span><a class="lnk" data-act="au_do" data-k="mat">تعديل</a></div><div class="card" style="padding:6px 14px">${st.mat.slice(0,12).map(id=>S.items.find(i=>i.id===id)).filter(Boolean).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}</small></div></div>`).join('')}${st.mat.length>12?`<div class="muted" style="font-size:13px;padding:6px 0">و${st.mat.length-12} أخرى</div>`:''}</div>`:''}`}
const auCur=()=>auProjects().find(x=>x.k===AU.k);
const auIdea=pr=>auItems(pr).filter(i=>!/>/.test(i.topic||'')).map(itxt).join('\n\n').slice(0,6000);
function auSave(pr,step,title,text){const it=fix({id:uid(),text,title,field:AUTH_LIB,notebook:pr.sh,topic:pr.p+' > '+AU_SUB[step],degree:'فكرة | خاطرة',type:'أخرى',stage:'raw'});S.items.push(it);save();return it}
const auPool=()=>askPool().filter(i=>i.field!==AUTH_LIB&&natOf(i)!=='task');
function auMat(pr){const st=auSt(pr.k);return (st.mat||[]).map(id=>S.items.find(i=>i.id===id)).filter(Boolean)}
async function auRetrieve(q,n){const r=await retrieve(q,n+20);return r.L.filter(i=>i.field!==AUTH_LIB&&natOf(i)!=='task').slice(0,n)}
function numbered(L,each){return L.map((i,k)=>({n:k+1,i,t:itxt(i).slice(0,each||1100),c:srcLine(i)||''}))}
function withNotes(text,ex){const used=new Set();const t=String(text).replace(/\[(\d{1,3})\]/g,(m,d)=>{const e=ex[+d-1];if(!e)return m;used.add(+d);return '⁽'+d+'⁾'});
 const notes=[...used].sort((a,b)=>a-b).map(n=>{const e=ex[n-1];return `(${n}) ${e.c||'فائدة من مكتبتي: '+(e.i.title||autoTitle(e.i.text))}`});return notes.length?t+'\n\n———\nالحواشي:\n'+notes.join('\n'):t}
async function auDo(k){const pr=auCur();if(!pr)return;const st=auSt(pr.k);
 if(k==='word')return auWord(pr);if(k==='pack')return auPack(pr);if(k==='mat')return auMatSheet(pr);
 if(k==='draft')return auDraftSheet(pr);if(k==='review')return auReviewSheet(pr);
 if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}
 AU.out='';AU.busy=k==='eval'?'يقيّم الفكرة…':k==='plan'?'يبني الخطة والفهرس…':'يكتب تقرير الفجوات…';render();
 try{const idea=auIdea(pr);
  if(k==='eval'){const rel=numbered(await auRetrieve(pr.p+' '+idea.slice(0,300),12),500);const t=await ai('auth',{step:'eval',name:pr.p,shelf:pr.sh,idea,items:rel});AU.out=t;auSave(pr,'eval','تقييم فكرة: '+pr.p,t)}
  if(k==='plan'){const mat=auMat(pr);const L=mat.length?mat.slice(0,40):await auRetrieve(pr.p+' '+idea.slice(0,300),30);const t=await ai('auth',{step:'plan',name:pr.p,shelf:pr.sh,idea,items:numbered(L,600)});
   const j=parseJSON(t);if(!j||!Array.isArray(j.chapters))throw new Error('لم تصل خطة صالحة، أعد المحاولة');st.plan=j;if(st.stage<1)st.stage=1;await prefsSave();
   const txt=`${j.title||pr.p}\n\nالإشكالية: ${j.problem||''}\n\nالأهداف:\n${(j.goals||[]).map(g=>'- '+g).join('\n')}\n\nالمنهج: ${j.method||''}\n\nالفهرس:\n${j.chapters.map((c,n)=>`${n+1}. ${c.t}\n${(c.secs||[]).map(s=>'   - '+s).join('\n')}${c.need?'\n   (المادة المطلوبة: '+c.need+')':''}`).join('\n')}`;
   AU.out=txt;auSave(pr,'plan','الخطة والفهرس: '+pr.p,txt)}
  if(k==='gaps'){if(!st.plan){throw new Error('ابنِ الخطة والفهرس أولاً')}const mat=auMat(pr);if(!mat.length)throw new Error('اجمع المادة من مكتبتك أولاً');const t=await ai('auth',{step:'gaps',name:pr.p,plan:st.plan,items:numbered(mat.slice(0,60),450)});AU.out=t;auSave(pr,'gaps','تقرير الفجوات: '+pr.p,t)}
  toast('حُفظ في ملفات المشروع ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
async function auMatSheet(pr){const st=auSt(pr.k);const q=[pr.p,st.plan?(st.plan.chapters||[]).map(c=>c.t).join(' '):auIdea(pr).slice(0,300)].join(' ');
 openSheet(`<div class="hd"><h2>📚 جمع المادة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="muted" id="au_mt">يبحث في مكتبتك…</div>`);
 const L=await auRetrieve(q,40);const have=new Set(st.mat||[]);const ids=[...new Set((st.mat||[]).concat(L.map(i=>i.id)))].map(id=>S.items.find(i=>i.id===id)).filter(Boolean);AU.cand=ids.map(i=>i.id);
 openSheet(`<div class="hd"><h2>📚 جمع المادة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">أقرب ما في مكتبتك لموضوع «${esc(pr.p)}». أبقِ علامة ✓ على ما يصلح مادةً للكتاب.</p>
 <div class="row" style="gap:8px;margin-bottom:8px"><input class="f" id="au_mq" placeholder="ابحث عن مادة إضافية بموضوع محدد" style="flex:1"><button class="btn s" data-act="au_mq">بحث</button></div>
 <div id="au_ml">${auMatRows(ids,have.size?have:new Set(L.slice(0,20).map(i=>i.id)))}</div>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_msave">اعتماد المادة المحددة</button>`)}
const auMatRows=(L,on)=>L.map(i=>`<label class="srow" style="cursor:pointer"><input type="checkbox" class="au_mc" value="${i.id}" ${on.has(i.id)?'checked':''} style="width:20px;height:20px;flex:none"><div class="stx"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''} — ${esc(String(i.text).slice(0,80))}</small></div></label>`).join('');
function auDraftSheet(pr){const st=auSt(pr.k);if(!st.plan){toast('ابنِ الخطة والفهرس أولاً');return}if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}
 openSheet(`<div class="hd"><h2>✍️ مسودة فصل</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">الفصل</label><select class="f" id="au_ch">${(st.plan.chapters||[]).map((c,j)=>`<option value="${j}">${j+1}. ${esc(c.t)}</option>`).join('')}</select>
 <label class="l">الأسلوب</label><select class="f" id="au_sty"><option value="acad">علمي محكم (رسالة أو بحث)</option><option value="pop">ثقافي للقارئ العام</option></select>
 <label class="l">ملاحظة للكاتب (اختياري)</label><input class="f" id="au_nt" placeholder="مثال: ركّز على التطبيقات القضائية الإماراتية">
 <div class="muted" style="font-size:13px;margin-top:8px;line-height:1.8">يكتب من مادتك وحدها، وكل معلومة تحيل إلى رقم فائدة يتحوّل حاشية من توثيقها. ما لا تغطيه مادتك يُعلَّم [يحتاج مصدراً].</div>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_dgo">${ic('spark')} اكتب المسودة</button>`)}
async function auDraft(){const pr=auCur();const st=auSt(pr.k);const j=+$('#au_ch').value,c=st.plan.chapters[j];const sty=$('#au_sty').value,note=$('#au_nt').value.trim();closeSheet();
 AU.out='';AU.busy='يكتب مسودة: '+c.t+'…';render();
 try{const q=c.t+' '+(c.secs||[]).join(' ')+' '+(c.need||'');const mat=auMat(pr);let L=mat.length?kwRank(q,mat).slice(0,18):[];if(L.length<14){const more=await auRetrieve(q,24);more.forEach(i=>{if(L.length<24&&!L.includes(i))L.push(i)})}
  const ex=numbered(L,1300);const t=await ai('auth',{step:'draft',name:pr.p,plan:st.plan,ch:c,chn:j+1,style:sty,note,items:ex});const out=withNotes(t,ex);
  AU.out=out;auSave(pr,'draft','مسودة الفصل '+(j+1)+': '+c.t,out);if(st.stage<3){st.stage=3;await prefsSave()}toast('حُفظت المسودة في ملفات المشروع ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
function auReviewSheet(pr){const D=auItems(pr).filter(i=>/المسودات/.test(i.topic||''));if(!D.length){toast('اكتب مسودة فصل أولاً');return}if(!S.aiOn){toast('فعّل الذكاء الاصطناعي من الإعدادات');return}
 openSheet(`<div class="hd"><h2>🎓 مراجعة المشرف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">المسودة</label><select class="f" id="au_dr">${D.map(i=>`<option value="${i.id}">${esc(i.title||autoTitle(i.text))}</option>`).join('')}</select>
 <div class="muted" style="font-size:13px;margin-top:8px;line-height:1.8">مراجعة بعين مشرف أكاديمي: الحجة والمنهج، والتوثيق، واللغة، مع قائمة تعديلات مرتبة بالأولوية. تستعمل أقوى نموذج، فهي أعلى كلفة من غيرها.</div>
 <button class="btn ai w" style="width:100%;margin-top:12px" data-act="au_rgo">${ic('spark')} راجِع</button>`)}
async function auSupReview(){const pr=auCur();const it=S.items.find(i=>i.id===$('#au_dr').value);closeSheet();if(!it)return;AU.out='';AU.busy='يراجع: '+(it.title||'')+'…';render();
 try{const t=await ai('auth',{step:'review',name:pr.p,shelf:pr.sh,title:it.title,text:it.text});AU.out=t;auSave(pr,'review','مراجعة: '+(it.title||''),t);const st=auSt(pr.k);if(st.stage<5){st.stage=5;await prefsSave()}toast('حُفظت ملاحظات الإشراف ✓')}catch(e){toast('تعذّر: '+e.message)}AU.busy='';render()}
function auWord(pr){const st=auSt(pr.k);const D=auItems(pr).filter(i=>/المسودات/.test(i.topic||'')).sort((a,b)=>{const n=x=>+((x.title||'').match(/الفصل (\d+)/)||[,999])[1];return n(a)-n(b)||a.created-b.created});
 const p=st.plan;const html=s=>esc(s).replace(/\n/g,'<br>');
 let b=`<h1 style="text-align:center">${esc(p&&p.title||pr.p)}</h1><p style="text-align:center;color:#555">يحيى عبدالله الحربي</p>`;
 if(p){b+=`<h2>الإشكالية</h2><p>${html(p.problem||'')}</p><h2>الأهداف</h2><ul>${(p.goals||[]).map(g=>`<li>${esc(g)}</li>`).join('')}</ul><h2>المنهج</h2><p>${html(p.method||'')}</p><h2>الفهرس</h2><ol>${(p.chapters||[]).map(c=>`<li>${esc(c.t)}${(c.secs||[]).length?`<ul>${c.secs.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ol>`}
 D.forEach(i=>{b+=`<br style="page-break-before:always"><h2>${esc((i.title||'').replace(/^مسودة\s*/,''))}</h2><p>${html(i.text)}</p>`});
 if(!p&&!D.length){toast('لا خطة ولا مسودات بعد');return}
 const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><style>body{direction:rtl;font-family:'Traditional Arabic','Amiri',serif;font-size:16pt;line-height:1.7}h1,h2{color:#1F2A44}</style></head><body dir="rtl">${b}</body></html>`;
 const blob=new Blob(['\ufeff',h],{type:'application/msword'});download(pr.p+'.doc',blob);toast('نُزّل ملف Word');
 if(dReady())toDrive(blob,pr.p+'.doc','التأليف').then(()=>toast('وحُفظت نسخة في درايف ✓')).catch(()=>{})}
function auPack(pr){const st=auSt(pr.k);const mat=auMat(pr);const p=st.plan;
 const t=`# مشروع تأليف: ${pr.p}\nالمجال: ${pr.sh}\nالمرحلة: ${AU_ST[st.stage]}\n\n## الفكرة\n${auIdea(pr)}\n\n${p?`## الخطة\nالعنوان: ${p.title||''}\nالإشكالية: ${p.problem||''}\nالمنهج: ${p.method||''}\n\n### الفهرس\n${(p.chapters||[]).map((c,n)=>`${n+1}. ${c.t}${(c.secs||[]).length?'\n'+c.secs.map(s=>'   - '+s).join('\n'):''}`).join('\n')}\n\n`:''}## المادة من مكتبتي (${mat.length})\n${mat.map((i,n)=>`[${n+1}] ${itxt(i)}\n   التوثيق: ${(citation(i)||'').replace(/^—\s*/,'')||'غير موثّق'}`).join('\n\n')}\n\n---\nالمطلوب: اعمل على هذا المشروع بمهارة البحث العلمي المناسبة، واعتمد المادة المرقمة أعلاه مع توثيقها.`;
 copyText(t)}

/* ---------- عرض المعمل داخل الاستوديو ---------- */
function vLab(){const sec=LAB_SECS.find(x=>x[0]===S.stSec);
 const head=`<div class="sthd"><button class="ib" data-act="${S.stSec==='auth'&&AU.k?'au_open':S.stSec!=='files'&&LAB.tool?'lab_tool':'st_sec'}" data-p="" data-k="">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>`;
 if(S.stSec==='auth')return head+vAuth();if(S.stSec==='pdf')return head+vLabTools(PDF_T);if(S.stSec==='media')return head+vLabTools(MED_T);if(S.stSec==='files')return head+vFiles()}
Object.assign(A,{
 lab_tool:d=>{LAB.tool=d.k||'';labReset();LAB.o={};render();window.scrollTo(0,0)},
 lab_rm:d=>{LAB.files.splice(+d.k,1);render()},lab_up:d=>{const k=+d.k;if(k>0){[LAB.files[k-1],LAB.files[k]]=[LAB.files[k],LAB.files[k-1]];render()}},
 lab_run:async(d,el)=>{const t=labToolDef();if(!t||LAB.busy)return;if(!LAB.files.length){toast('اختر ملفاً أولاً');return}
  LAB.busy=true;LAB.out=[];LAB.text='';LAB.doneMsg='';labProg('يبدأ…',0);el.disabled=true;
  try{if(S.stSec==='pdf')await pdfRun(t.k);else await medRun(t.k);LAB.busy=false;LAB.msg=LAB.doneMsg||'تمّ ✓'}catch(e){console.error(e);LAB.busy=false;LAB.msg='تعذّر: '+(e.message||e)}render()},
 lab_dl:d=>{const o=LAB.out[+d.k];if(o)download(o.name,o.blob)},
 lab_drv:async d=>{const o=LAB.out[+d.k];if(!o)return;try{await toDrive(o.blob,o.name);toast('حُفظ في درايف ← ملفاتي ✓');labProg('حُفظ في درايف ✓');LAB.busy=false;const el=$('#lab_prog');if(el)el.innerHTML=labProgHTML()}catch(e){toast('تعذّر الحفظ في درايف: '+e.message)}},
 lab_reuse:d=>{const o=LAB.out[+d.k];if(!o)return;LAB.files=[new File([o.blob],o.name,{type:'application/pdf'})];LAB.tool='';LAB.out=[];LAB.msg='';render();toast('اختر الأداة التالية؛ الملف جاهز فيها')},
 lab_tcopy:()=>copyText(($('#lab_txt')||{}).value||LAB.text),
 lab_tsave:()=>{const t=(($('#lab_txt')||{}).value||LAB.text).trim();if(!t)return;sheetCapture(null,{text:t,title:LAB.ocrName||'',type:'كتاب',degree:'نص منقول',stage:'raw'})},
 fs_conn:async()=>{try{await dAuth();FS.list=null;render()}catch(e){toast(e.message)}},
 fs_go:d=>{const k=+d.k;FS.path=k<0?[]:FS.path.slice(0,k+1);FS.q='';FS.list=null;render()},
 fs_open:d=>{closeSheet();FS.path.push({id:d.id,name:d.n});FS.q='';FS.list=null;render()},
 fs_find:()=>{FS.q=ov('fs_q');FS.list=null;render()},fs_ref:()=>{FS.list=null;render()},
 fs_mk:async()=>{const n=(prompt('اسم المجلد الجديد')||'').trim();if(!n)return;try{await dMkdir(n,fsCur());fsLoad()}catch(e){toast(e.message)}},
 fs_more:d=>fsMore(d.id),
 fs_dl:async d=>{closeSheet();toast('يُنزّل…');try{download(d.n||((FS.list||[]).find(x=>x.id===d.id)||{}).name||'ملف',await fsBlob(d.id))}catch(e){toast(e.message)}},
 fs_tool:async d=>{closeSheet();const f=(FS.list||[]).find(x=>x.id===d.id);if(!f)return;toast('يجهّز الملف…');try{const b=await fsBlob(d.id);labReset();LAB.tool='';LAB.files=[new File([b],f.name,{type:f.mimeType})];S.stSec=d.t;render();window.scrollTo(0,0);toast('اختر الأداة؛ الملف جاهز فيها')}catch(e){toast(e.message)}},
 fs_star:async d=>{closeSheet();const f=(FS.list||[]).find(x=>x.id===d.id);try{await dj(DF+'/'+d.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({starred:!(f&&f.starred)})});fsLoad()}catch(e){toast(e.message)}},
 fs_ren:async d=>{closeSheet();const f=(FS.list||[]).find(x=>x.id===d.id);const n=(prompt('الاسم الجديد',f?f.name:'')||'').trim();if(!n)return;try{await dj(DF+'/'+d.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({name:n})});fsLoad()}catch(e){toast(e.message)}},
 fs_trash:async d=>{const f=(FS.list||[]).find(x=>x.id===d.id);if(!confirm('نقل «'+(f?f.name:'')+'» إلى سلة درايف؟ يمكن استرجاعه من درايف خلال 30 يوماً.'))return;closeSheet();try{await dj(DF+'/'+d.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({trashed:true})});toast('نُقل إلى السلة');fsLoad()}catch(e){toast(e.message)}},
 au_open:d=>{AU.k=d.k||'';AU.out='';render();window.scrollTo(0,0)},
 au_stage:async d=>{const pr=auCur();if(!pr)return;auSt(pr.k).stage=+d.j;await prefsSave();render()},
 au_do:d=>auDo(d.k),au_copy:()=>copyText(AU.out),au_dgo:()=>auDraft(),au_rgo:()=>auSupReview(),
 au_mq:async()=>{const q=ov('au_mq');if(!q)return;const on=new Set([...document.querySelectorAll('.au_mc:checked')].map(x=>x.value));const L=await auRetrieve(q,25);const ids=[...new Set(AU.cand.concat(L.map(i=>i.id)))];AU.cand=ids;
  $('#au_ml').innerHTML=auMatRows(ids.map(id=>S.items.find(i=>i.id===id)).filter(Boolean),on)},
 au_msave:async()=>{const pr=auCur();const st=auSt(pr.k);st.mat=[...document.querySelectorAll('.au_mc:checked')].map(x=>x.value);if(st.stage<2)st.stage=2;await prefsSave();closeSheet();toast('اعتُمدت '+st.mat.length+' فائدة مادةً للمشروع ✓');render()}});

document.addEventListener('change',e=>{if(e.target.id==='src_auto_cb'){try{localStorage.setItem('srcAuto',e.target.checked?'1':'0')}catch(x){}if(e.target.checked)srcSweep()}});
setTimeout(()=>srcSweep(),6000);

(async()=>{
 await loadIDB();
 if(LOCK.on()&&cloud&&cachedUser())lockBoot();
 if(cloud){let ses=null,err=null;try{const r=await sb.auth.getSession();ses=r.data.session;err=r.error}catch(e){err=e}
  if(ses){user=ses.user;rememberUser(user);await pull();await probeAI();socFinish();setTimeout(embAuto,8000)}
  else{const cu=cachedUser();if(cu&&(err||!navigator.onLine)){user=cu;cstat='off'}}}
 render();
 if(cloud){sb.auth.onAuthStateChange((ev,ses)=>{if(ses&&ses.user){const wasCached=!!(user&&!user.aud);user=ses.user;rememberUser(user);if(wasCached){pull().then(()=>{probeAI();render()})}socFinish()}});
  window.addEventListener('online',async()=>{try{const {data}=await sb.auth.getSession();if(data.session){user=data.session.user;await pull();render()}}catch(e){}})}
})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
