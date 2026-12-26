/* ربط قارئ «قراءاتي» بالقرّاء الآخرين (v2.76، اختيار يحيى الأربعة):
   أ) التظليل المحفوظ داخل ملف PDF: يُستورد عند الفتح، ويُصدَّر في نسخة من الملف · ب) افتح في تطبيق آخر بقائمة المشاركة
   ج) استيراد تصدير Kindle (ملف HTML أو نص) والكتب من Apple · د) Readwise برمز يضعه يحيى على جهازه وحده */
function rdNearC(rgb){if(!rgb||rgb.length<3)return 'y';const [r,g,b]=Array.from(rgb).map(x=>x>1?x/255:x);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx-mn<0.12)return 'y';let h;
 if(mx===r)h=((g-b)/(mx-mn))%6;else if(mx===g)h=(b-r)/(mx-mn)+2;else h=(r-g)/(mx-mn)+4;h=(h*60+360)%360;return h<20||h>=300?'r':h<75?'y':h<170?'g':'b'}
const RD_HLRGB={y:[0.97,0.84,0.29],g:[0.44,0.81,0.56],b:[0.44,0.70,0.95],r:[0.95,0.55,0.51]};
/* أ) استيراد تظليل الملف */
async function rdImportPdfAnn(silent){const b=RDR.b;if(!b||!RDR.pdf)return 0;const L=rdAnn(b.id);let n=0;
 for(let p=1;p<=RDR.n;p++){let an=[];try{an=await (await RDR.pdf.getPage(p)).getAnnotations()}catch(e){continue}
  const hl=an.filter(a=>['Highlight','Underline','Squiggly','StrikeOut','Text','FreeText'].includes(a.subtype)&&a.rect);if(!hl.length)continue;
  const pg=await RDR.pdf.getPage(p),vp=pg.getViewport({scale:1});let tc=null;
  for(const a of hl){const note=String((a.contentsObj&&a.contentsObj.str)||a.contents||'').trim();
   const quads=a.quadPoints&&a.quadPoints.length?(Array.isArray(a.quadPoints[0])?a.quadPoints.map(q=>[q[0].x,q[0].y,q[1].x,q[1].y,q[2].x,q[2].y,q[3].x,q[3].y]):(()=>{const o=[];const Q=Array.from(a.quadPoints);for(let i=0;i+7<Q.length;i+=8)o.push(Q.slice(i,i+8));return o})()):[[a.rect[0],a.rect[3],a.rect[2],a.rect[3],a.rect[0],a.rect[1],a.rect[2],a.rect[1]]];
   const R=quads.map(q=>{const xs=[q[0],q[2],q[4],q[6]],ys=[q[1],q[3],q[5],q[7]];const v=vp.convertToViewportRectangle([Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]);const x0=Math.min(v[0],v[2]),y0=Math.min(v[1],v[3]),x1=Math.max(v[0],v[2]),y1=Math.max(v[1],v[3]);return [x0/vp.width,y0/vp.height,(x1-x0)/vp.width,(y1-y0)/vp.height]}).filter(r=>r[2]>0&&r[3]>0).slice(0,40);
   if(!R.length)continue;const key=p+':'+R.map(r=>r.map(x=>x.toFixed(3)).join(',')).join('|');if(L.some(x=>x.ik===key))continue;
   let t='';if(['Highlight','Underline','Squiggly','StrikeOut'].includes(a.subtype)){if(!tc)try{tc=await pg.getTextContent()}catch(e){tc={items:[]}}
    const parts=tc.items.filter(x=>x.str&&x.str.trim()).map(x=>{const v=vp.convertToViewportRectangle([x.transform[4],x.transform[5],x.transform[4]+(x.width||0),x.transform[5]+(x.height||Math.abs(x.transform[3])||1)]);const x0=Math.min(v[0],v[2])/vp.width,y0=Math.min(v[1],v[3])/vp.height,x1=Math.max(v[0],v[2])/vp.width,y1=Math.max(v[1],v[3])/vp.height;return {t:x.str,x:x0,y:y1,w:x1-x0,h:y1-y0}})
     .filter(o=>R.some(r=>o.x+o.w>r[0]+0.002&&o.x<r[0]+r[2]-0.002&&o.y-o.h/2>r[1]-0.004&&o.y-o.h/2<r[1]+r[3]+0.004));t=rdOrderText(parts)}
   L.push({id:uid(),p,at:Date.now(),c:a.subtype==='Text'||a.subtype==='FreeText'?'y':rdNearC(a.color),t:t.slice(0,2000),n:note.slice(0,1500),r:a.subtype==='Text'||a.subtype==='FreeText'?[[R[0][0],R[0][1],Math.max(R[0][2],0.05),Math.max(R[0][3],0.03)]]:R,ik:key,src:'pdf',pn:a.subtype==='Text'||a.subtype==='FreeText'?1:0});n++}}
 b.pdfImp=Date.now();prefsSave();rdDrawHl();rdMeta();if(n)toast('📥 استُورد '+n+' تظليلاً من الملف نفسه');else if(!silent)toast('لا تظليل محفوظ داخل هذا الملف');return n}
{const _o=rdOpen;rdOpen=async function(id){await _o.apply(this,arguments);try{if(RDR.b&&RDR.b.id===id&&RDR.pdf&&!RDR.b.pdfImp)setTimeout(()=>rdImportPdfAnn(1),400)}catch(e){}}}
/* أ) تصدير نسخة بتظليلي، و ب) افتح في تطبيق آخر */
async function rdExportPdf(){const b=RDR.b||rdB(S.rdB);if(!b)return null;const f=await rdFGet('pdf:'+b.id);if(!f){toast('أضف ملف الكتاب أولاً');return null}
 await loadJS('/vendor/pdf-lib.min.js');const {PDFDocument,PDFName,PDFHexString,PDFNumber}=window.PDFLib;const doc=await PDFDocument.load(await f.blob.arrayBuffer(),{ignoreEncryption:true});const pages=doc.getPages(),ctx=doc.context;let n=0;
 rdAnn(b.id).filter(a=>a.src!=='pdf'&&(a.r||[]).length&&a.p>=1&&a.p<=pages.length).forEach(a=>{const pg=pages[a.p-1],mb=pg.getMediaBox(),W=mb.width,H=mb.height;const Q=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  a.r.forEach(([x,y,w,h])=>{const L=mb.x+x*W,R=mb.x+(x+w)*W,T=mb.y+(1-y)*H,B=mb.y+(1-y-h)*H;Q.push(L,T,R,T,L,B,R,B);x0=Math.min(x0,L);x1=Math.max(x1,R);y0=Math.min(y0,B);y1=Math.max(y1,T)});
  const c=RD_HLRGB[a.c]||RD_HLRGB.y;const txt=[a.n,a.t&&!a.n?'':''].filter(Boolean).join('\n');
  const o=ctx.obj({Type:'Annot',Subtype:a.pn?'Text':'Highlight',Rect:[x0,y0,x1,y1],C:c,CA:a.pn?1:0.45,F:4,T:PDFHexString.fromText('معين المعرفة · '+rdHlC(a.c)[2]),Contents:PDFHexString.fromText(a.n||a.t||'')});
  if(!a.pn)o.set(PDFName.of('QuadPoints'),ctx.obj(Q));try{pg.node.addAnnot(ctx.register(o));n++}catch(e){}});
 const bytes=await doc.save();const nm=String(b.t||'كتاب').replace(/[\\/:*?"<>|#&']/g,' ').slice(0,60).trim()+' - بتظليلي.pdf';return {file:new File([bytes],nm,{type:'application/pdf'}),n}}
async function rdShareFile(file){try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:file.name});return true}}catch(e){if(e&&e.name==='AbortError')return true}
 const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);toast('⬇ نُزّل الملف، افتحه من «الملفات» في التطبيق الذي تريد');return true}
/* ج) استيراد تصدير Kindle والكتب */
function rdParseKindleHtml(html){const d=new DOMParser().parseFromString(html,'text/html');const H=[...d.querySelectorAll('.noteHeading')];const out=[];
 H.forEach(h=>{let t=h.nextElementSibling;while(t&&!t.classList.contains('noteText')&&!t.classList.contains('noteHeading'))t=t.nextElementSibling;if(!t||!t.classList.contains('noteText'))return;const head=h.textContent.replace(/\s+/g,' ').trim(),txt=t.textContent.replace(/\s+\n/g,'\n').trim();
  const pg=(head.match(/(?:Page|الصفحة|صفحة)\s*([0-9٠-٩]+)/i)||[])[1],loc=(head.match(/(?:Location|الموقع)\s*([0-9٠-٩]+)/i)||[])[1],col=(head.match(/\((yellow|blue|pink|orange|أصفر|أزرق|وردي|برتقالي)\)/i)||[])[1]||'';
  const isNote=/^(Note|ملاحظة)/i.test(head);if(isNote&&out.length){out[out.length-1].n=(out[out.length-1].n?out[out.length-1].n+'\n':'')+txt;return}
  out.push({t:txt,p:pg?rdNum(pg):0,loc:loc?rdNum(loc):0,c:/blue|أزرق/i.test(col)?'b':/pink|وردي/i.test(col)?'r':'y',n:''})});
 const title=(d.querySelector('.bookTitle')||{}).textContent||'',aut=(d.querySelector('.authors')||{}).textContent||'';return {items:out,title:title.trim(),aut:aut.trim()}}
function rdParseText(s){s=String(s||'').replace(/\r/g,'');if(/class=["']?noteHeading/.test(s))return rdParseKindleHtml(s);
 let blocks=s.split(/\n?(?:Excerpt From|مقتطف من|مقتطفات من)[^\n]*\n(?:[^\n]*\n){0,2}(?:This material may be protected by copyright\.?|قد تكون هذه المادة محمية[^\n]*)?/i);
 const apple=blocks.length>=2;if(apple)blocks=blocks.map(x=>{const m=x.match(/[“"«]([\s\S]+?)[”"»]/);return m?m[1]:''});else blocks=s.split(/\n\s*\n+/);
 const items=blocks.map(x=>x.trim().replace(/^[“"«]+|[”"»]+$/g,'').trim()).filter(x=>x.length>3).map(t=>{const m=t.match(/[(\[](?:ص|صفحة|p\.?|page)\s*([0-9٠-٩]+)[)\]]\s*$/i);return {t:m?t.slice(0,m.index).trim():t,p:m?rdNum(m[1]):0,c:'y',n:''}});return {items,title:'',aut:''}}
function sheetRdImp(id){const b=rdB(id);if(!b)return;S.rdImp={id,items:[]};const tok=!!localStorage.getItem('rwTok');
 openSheet(`<div class="hd"><h2>📥 استيراد تظليل</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>من Kindle أو الكتب</b><small class="muted" style="display:block;margin:4px 0 8px">Kindle: في الكتاب افتح «دفتري» ثم المشاركة ← البريد ← «تصدير»، واحفظ الملف المرفق، ثم اختره هنا. الكتب من Apple: شارك التظليل نصاً والصقه هنا.</small>
 <button class="btn g w" style="width:100%" data-act="rd_impf">📄 اختر ملف التصدير (HTML أو نص)</button><input type="file" id="rd_impfile" accept=".html,.htm,.txt,.md,text/html,text/plain" style="display:none">
 <label class="l">أو الصق النص</label><textarea id="rd_imptx" class="f" rows="5" placeholder="الصق ما صدّرته، وكل تظليل في فقرة"></textarea><button class="btn w" style="width:100%;margin-top:8px" data-act="rd_impparse">اقرأ ما لصقته</button>
 <div id="rd_impl"></div></div>
 <div class="card"><b>🔗 Readwise</b><small class="muted" style="display:block;margin:4px 0 8px">${tok?'الرمز محفوظ على هذا الجهاز وحده.':'ضع رمز الوصول من readwise.io/access_token بنفسك. يُحفظ على هذا الجهاز وحده، ولا يُحفظ في الخادم ولا في قاعدة البيانات.'}</small>
 ${tok?`<div class="row" style="gap:8px"><button class="btn g" style="flex:1" data-act="rd_rwget" data-id="${id}">اجلب تظليل هذا الكتاب</button><button class="lnk" data-act="rd_rwrm">احذف الرمز</button></div>`:`<input id="rd_rwtok" class="f" type="password" autocomplete="off" placeholder="رمز Readwise"><button class="btn g w" style="width:100%;margin-top:8px" data-act="rd_rwsave">احفظ واختبر الربط</button>`}<div id="rd_rwl"></div></div>`);
 const f=$('#rd_impfile');if(f)f.addEventListener('change',async()=>{const x=f.files&&f.files[0];f.value='';if(!x)return;rdImpShow(rdParseText(await x.text()))})}
function rdImpShow(o){const el=$('#rd_impl');if(!el)return;S.rdImp.items=o.items||[];const b=rdB(S.rdImp.id);
 el.innerHTML=o.items.length?`<div class="rdimph"><b>${o.items.length} تظليلاً</b>${o.title&&b&&nrm(o.title).indexOf(nrm(b.t).slice(0,12))<0?`<small class="muted">من «${esc(o.title.slice(0,60))}»، تأكد أنه هذا الكتاب</small>`:''}</div>
 ${o.items.slice(0,40).map((x,k)=>`<label class="rdimi"><input type="checkbox" class="rd_impc" value="${k}" checked><span><small>${x.p?'ص '+x.p:x.loc?'موقع '+x.loc:'بلا صفحة'} · ${rdHlC(x.c)[2]}</small>${esc(x.t.slice(0,180))}${x.n?`<i>✎ ${esc(x.n.slice(0,100))}</i>`:''}</span></label>`).join('')}${o.items.length>40?`<small class="muted">و${o.items.length-40} غيرها تُستورد معها</small>`:''}
 <label class="chip" style="margin-top:8px"><input type="checkbox" id="rd_impfw"> واجعلها كلها فوائد في ملف الكتاب</label><button class="btn w" style="width:100%;margin-top:8px" data-act="rd_impgo">استورد إلى دفتر الكتاب</button>`:'<small class="muted">لم أجد تظليلاً في النص. تأكد أنه ملف التصدير نفسه.</small>'}
function rdImpAdd(id,items,src,fw){const L=rdAnn(id);let n=0;items.forEach(x=>{const key=(src||'imp')+':'+(x.rid||nrm(x.t).slice(0,80));if(L.some(a=>a.ik===key))return;const a={id:uid(),p:x.p||0,at:Date.now(),c:x.c||'y',t:String(x.t||'').slice(0,2000),n:String(x.n||'').slice(0,1500),r:[],ik:key,src:src||'imp',loc:x.loc||0};L.push(a);if(fw)rdAnnFw(a,id);n++});prefsSave();return n}
Object.assign(A,{
 rd_pdfimp:async()=>{rdPopClose();await rdImportPdfAnn(0)},
 rd_pdfexp:async(d,el)=>{if(el){el.disabled=true;el.textContent='يجهّز النسخة…'}try{const o=await rdExportPdf();if(o){await rdShareFile(o.file);toast('📤 نسخة فيها '+o.n+' تظليلاً')}}catch(e){toast('تعذّر: '+(e.message||e))}if(el){el.disabled=false;el.textContent='📤 صدّر نسخة بتظليلي'}},
 rd_share:async d=>{const id=d.id||(RDR.b&&RDR.b.id)||S.rdB;const f=await rdFGet('pdf:'+id).catch(()=>null);if(!f){toast('أضف ملف الكتاب أولاً');return}const b=rdB(id);await rdShareFile(new File([f.blob],f.name||((b&&b.t)||'كتاب')+'.pdf',{type:'application/pdf'}))},
 rd_imp:d=>sheetRdImp(d.id||S.rdB),
 rd_impf:()=>{const f=$('#rd_impfile');if(f)f.click()},
 rd_impparse:()=>rdImpShow(rdParseText(($('#rd_imptx')||{}).value||'')),
 rd_impgo:()=>{const I=S.rdImp;if(!I)return;const ks=new Set([...document.querySelectorAll('.rd_impc')].filter(x=>!x.checked).map(x=>+x.value));const items=I.items.filter((x,k)=>!ks.has(k));const n=rdImpAdd(I.id,items,'imp',$('#rd_impfw')&&$('#rd_impfw').checked);closeSheet();render();toast('📥 استُورد '+n+' تظليلاً إلى دفتر الكتاب')},
 rd_rwsave:async()=>{const t=(($('#rd_rwtok')||{}).value||'').trim();if(!t)return;const el=$('#rd_rwl');if(el)el.innerHTML='<small class="muted">يختبر الرمز…</small>';try{const j=await aiJ('rwx',{tok:t,op:'auth'});if(j.ok){localStorage.setItem('rwTok',t);toast('✓ رُبط Readwise على هذا الجهاز');sheetRdImp(S.rdImp.id)}else if(el)el.innerHTML='<small class="muted">الرمز غير صحيح</small>'}catch(e){if(el)el.innerHTML='<small class="muted">تعذّر: '+esc(e.message||e)+'</small>'}},
 rd_rwrm:()=>{localStorage.removeItem('rwTok');toast('حُذف رمز Readwise من هذا الجهاز');sheetRdImp(S.rdImp.id)},
 rd_rwget:async d=>{const b=rdB(d.id),el=$('#rd_rwl'),tok=localStorage.getItem('rwTok');if(!b||!tok||!el)return;el.innerHTML='<small class="muted">يجلب كتبك من Readwise…</small>';
  try{let cur='',books=[];for(let i=0;i<8;i++){const j=await aiJ('rwx',{tok,op:'export',cursor:cur});books=books.concat(j.results||[]);cur=j.next||'';if(!cur)break}S.rwBooks=books;
   const nb=nrm(b.t),sc=x=>{const t=nrm(x.title||'');return t===nb?3:t.includes(nb.slice(0,14))||nb.includes(t.slice(0,14))?2:0};const L=books.filter(x=>(x.highlights||[]).length).sort((x,y)=>sc(y)-sc(x)||(y.highlights.length-x.highlights.length)).slice(0,12);
   el.innerHTML=L.length?`<small class="muted">اختر الكتاب المقابل:</small>${L.map(x=>`<button class="rdri" data-act="rd_rwpick" data-k="${books.indexOf(x)}" data-id="${b.id}">${x.cover_image_url?`<img src="${esc(x.cover_image_url)}" alt="" referrerpolicy="no-referrer">`:'<i>📘</i>'}<span><b>${esc(x.title||'')}</b><small>${esc(x.author||'')} · ${x.highlights.length} تظليلاً${sc(x)?' · مطابق':''}</small></span></button>`).join('')}`:'<small class="muted">لا تظليل في حسابك على Readwise</small>'}catch(e){el.innerHTML='<small class="muted">تعذّر: '+esc(e.message||e)+'</small>'}},
 rd_rwpick:d=>{const x=(S.rwBooks||[])[+d.k];if(!x)return;const items=(x.highlights||[]).filter(h=>!h.is_deleted&&h.text).map(h=>({rid:'rw'+h.id,t:h.text,n:h.note||'',p:h.location_type==='page'?+h.location||0:0,loc:h.location_type!=='page'?+h.location||0:0,c:rdNearC(({yellow:[1,.85,.3],blue:[.4,.7,1],pink:[1,.5,.6],orange:[1,.6,.2],purple:[.6,.4,.9],green:[.4,.8,.5]})[h.color]||null)}));
  const n=rdImpAdd(d.id,items,'rw',false);closeSheet();render();toast('📥 استُورد '+n+' تظليلاً من Readwise')}});
/* الأزرار في القارئ وفي بطاقة الكتاب */
{const _s=A.rd_rset;A.rd_rset=function(){_s.apply(this,arguments);const p=$('#rdr_pop');if(p)p.insertAdjacentHTML('beforeend',`<label class="l">الربط بالقرّاء الآخرين</label><div class="rdpa"><button class="btn g" data-act="rd_share">📤 افتح في تطبيق آخر</button><button class="btn g" data-act="rd_pdfexp">📤 صدّر نسخة بتظليلي</button><button class="btn g" data-act="rd_pdfimp">📥 استورد تظليل الملف</button></div>`)}}
{const _c=rdReaderCard;rdReaderCard=function(b){const h=_c.apply(this,arguments),H=rdHas()[b.id]||{};return h.replace(/<input type="file" id="rd_pdff"/,`<div class="rdrcx"><button class="lnk" data-act="rd_imp" data-id="${b.id}">📥 استورد تظليلاً من Kindle أو الكتب أو Readwise</button>${H.pdf?`<button class="lnk" data-act="rd_share" data-id="${b.id}">📤 افتح في تطبيق آخر</button>`:''}</div><input type="file" id="rd_pdff"`)}}
