/* استيراد عام من ملفات النسخ الاحتياطية الشائعة (v2.34)
   ملف واحد أو ملف zip، ويُتعرّف على نوعه بمحتواه:
   • نسخة «معين المعرفة» (.json / .json.gz) ← الاسترجاع مع المقارنة.
   • أوسم نوت aNote (.anb / .zip فيه ‎.anote) ← مستورد aNote القائم بخريطة دفاتره.
   • إيفرنوت (.enex، أو zip فيه ملفات enex) بالنصوص والصور والتسجيلات.
   • Google Keep (ملفات JSON من Google Takeout، أو zip منه) بالمرفقات.
   • ملفات Markdown وTXT وHTML (من Bear وObsidian وNotion وApple Notes وغيرها، أو zip منها): ملاحظة لكل ملف.
   يُقرأ كل شيء على الجهاز، ثم ترى خطة بكل دفتر وما فيه من جديد ومكرر قبل الاستيراد. والجديد يذهب إلى «صندوق الأفكار ← للفرز»،
   واسم الدفتر الأصلي يصير موضوعه، فتنظمه بعدها بـ«🧩 نظّم» أو فرز «للفرز». */
const IMP={notes:[],plan:null,run:false,name:'',kind:''};
const IMP_KIND={enex:'إيفرنوت',keep:'Google Keep',md:'ملفات نصية',html:'صفحات HTML',json:'JSON'};
const impHash=s=>{let h=5381,h2=52711;s=String(s);for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h=((h<<5)+h+c)|0;h2=((h2<<5)+h2^c)|0}return (h>>>0).toString(36)+(h2>>>0).toString(36)};
const impBase=n=>String(n||'').split('/').pop().replace(/\.[^.]+$/,'');
const impDir=n=>{const p=String(n||'').split('/');p.pop();return p.filter(x=>x&&!/^(takeout|keep)$/i.test(x)).pop()||''};
function impHtmlText(html){const d=new DOMParser().parseFromString('<div>'+html+'</div>','text/html');
 d.querySelectorAll('en-todo').forEach(e=>e.replaceWith(e.getAttribute('checked')==='true'?'☑ ':'☐ '));d.querySelectorAll('en-media,img,script,style').forEach(e=>e.remove());
 d.querySelectorAll('br').forEach(e=>e.replaceWith('\n'));d.querySelectorAll('li').forEach(e=>e.prepend('• '));
 d.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,h6,tr,blockquote,pre').forEach(e=>e.append('\n'));
 return (d.body.textContent||'').replace(/\u00a0/g,' ').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()}
const impEnexDate=s=>{const m=String(s||'').match(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/);return m?Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]):Date.now()};
function impB64(s){const b=atob(String(s).replace(/\s+/g,'')),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function impEnex(xml,fname){const d=new DOMParser().parseFromString(xml,'application/xml');if(d.querySelector('parsererror')&&!d.querySelector('note'))throw new Error('ملف enex غير صالح');
 const book=impBase(fname)||'إيفرنوت';return [...d.querySelectorAll('note')].map(n=>{const q=s=>(n.querySelector(s)||{}).textContent||'';
  const media=[...n.querySelectorAll('resource')].map(r=>{const data=(r.querySelector('data')||{}).textContent||'',mime=((r.querySelector('mime')||{}).textContent||'').trim(),name=((r.querySelector('resource-attributes file-name')||{}).textContent||'').trim();
   return data&&/^(image|audio)\//.test(mime)?{mime,name,get:async()=>impB64(data)}:null}).filter(Boolean);
  return {src:'evernote',folder:book,title:q('title').trim(),text:impHtmlText(q('content')),created:impEnexDate(q('created')),tags:[...n.querySelectorAll('tag')].map(t=>t.textContent.trim()).filter(Boolean).join('، '),media}})}
function impKeep(o,fname,getFile){if(!o||o.isTrashed)return null;const list=(o.listContent||[]).map(x=>(x.isChecked?'☑ ':'☐ ')+(x.text||'')).join('\n');
 const media=(o.attachments||[]).filter(a=>/^(image|audio)\//.test(a.mimetype||'')&&getFile).map(a=>({mime:a.mimetype,name:a.filePath,get:()=>getFile(a.filePath)}));
 const lab=(o.labels||[]).map(l=>l.name).filter(Boolean);
 return {src:'keep',folder:lab[0]||'Google Keep',title:String(o.title||'').trim(),text:[o.textContent||'',list].filter(Boolean).join('\n').trim(),created:o.createdTimestampUsec?Math.round(o.createdTimestampUsec/1000):(o.userEditedTimestampUsec?Math.round(o.userEditedTimestampUsec/1000):Date.now()),tags:lab.join('، '),media}}
function impText(t,fname,folder,html){let title='',text=html?impHtmlText((t.match(/<body[^>]*>([\s\S]*)<\/body>/i)||[,t])[1]):String(t).replace(/\r/g,'').trim();
 if(html){const m=t.match(/<title>([^<]*)<\/title>/i)||t.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);if(m)title=impHtmlText(m[1])}
 else{const m=text.match(/^#{1,3}\s+(.+)\n?/);if(m){title=m[1].trim();text=text.slice(m[0].length).trim()}}
 if(!title)title=impBase(fname);if(title&&anbSk(text.split('\n')[0])===anbSk(title))text=text.split('\n').slice(1).join('\n').trim();
 return {src:html?'html':'md',folder:folder||'ملفات مستوردة',title,text,created:Date.now(),tags:'',media:[]}}
function impJsonNotes(o,fname){if(o&&(o.textContent!=null||o.listContent)&&('isTrashed' in o||'createdTimestampUsec' in o))return [impKeep(o,fname)].filter(Boolean);
 const arr=Array.isArray(o)?o:(o&&Array.isArray(o.notes)?o.notes:null);if(!arr)return null;
 const L=arr.map(x=>x&&typeof x==='object'?{src:'json',folder:String(x.notebook||x.folder||x.category||impBase(fname)||'JSON'),title:String(x.title||x.name||'').trim(),text:String(x.text||x.content||x.body||x.note||'').trim(),created:Date.parse(x.created||x.created_at||x.date||'')||Date.now(),tags:Array.isArray(x.tags)?x.tags.join('، '):String(x.tags||''),media:[]}:null).filter(n=>n&&(n.text||n.title));
 return L.length?L:null}
/* الدخول العام: يحدد النوع ويوجّه */
async function impAny(file){const nm=file.name||'',lo=nm.toLowerCase(),head=new Uint8Array(await file.slice(0,4).arrayBuffer());IMP.name=nm;
 const isZip=head[0]===0x50&&head[1]===0x4b,isGz=head[0]===0x1f&&head[1]===0x8b;
 if(isGz||/\.json$/.test(lo)){try{RS.snap=await snapRead(file);RS.name=nm;RS.msg='';sheetRestore();return}catch(e){if(isGz)throw e}
  let o;try{o=JSON.parse(await file.text())}catch(e){throw new Error('ملف JSON غير صالح')}const L=impJsonNotes(o,nm);if(!L)throw new Error('لم أتعرّف على محتوى هذا الملف');return impPlan(L,'json')}
 if(isZip){const ents=await zipList(file),names=ents.map(e=>e.name);
  if(names.some(n=>/\.anote$/i.test(n))){ANB.plan=null;anbSheet();toast('نسخة aNote: تُقرأ الآن…');return anbScan(file)}
  const byName=new Map(ents.map(e=>[e.name,e])),get=async n=>{const e=byName.get(n)||ents.find(x=>x.name.endsWith('/'+n)||x.name===n);if(!e)throw new Error('مرفق مفقود');return new Uint8Array(await zipRead(file,e))};
  const td=new TextDecoder(),L=[];let k=0;const say=t=>{const s=$('#imp_st');if(s)s.textContent=t};
  for(const e of ents){if(/\/$/.test(e.name)||/(^|\/)(__MACOSX|\.)/.test(e.name))continue;const n=e.name.toLowerCase();if(!/\.(enex|json|md|markdown|txt|html?)$/.test(n))continue;
   if(++k%25===0){say('يقرأ… '+k);await new Promise(r=>setTimeout(r,0))}
   try{const t=td.decode(await zipRead(file,e));
    if(n.endsWith('.enex'))L.push(...impEnex(t,e.name));
    else if(n.endsWith('.json')){let o;try{o=JSON.parse(t)}catch(x){continue}const dir=e.name.split('/').slice(0,-1).join('/');const kp=(o&&(o.textContent!=null||o.listContent))?impKeep(o,e.name,p=>get(dir?dir+'/'+p:p)):null;if(kp)L.push(kp);else{const J=impJsonNotes(o,e.name);if(J)L.push(...J)}}
    else if(/\.html?$/.test(n)){if(names.some(x=>x.toLowerCase()===n.replace(/\.html?$/,'.json')))continue;L.push(impText(t,e.name,impDir(e.name),true))}
    else L.push(impText(t,e.name,impDir(e.name),false))}catch(x){console.warn(x)}}
  if(!L.length)throw new Error('لم أجد في الملف المضغوط ملاحظات بصيغة أعرفها');return impPlan(L,'zip')}
 const t=await file.text();
 if(/\.enex$/.test(lo)||/<en-export/i.test(t.slice(0,2000)))return impPlan(impEnex(t,nm),'enex');
 if(/\.html?$/.test(lo))return impPlan([impText(t,nm,'',true)],'html');
 if(/\.(md|markdown|txt)$/.test(lo))return impPlan([impText(t,nm,'',false)],'md');
 throw new Error('صيغة غير معروفة. المدعوم: نسخ معين المعرفة، وaNote، وإيفرنوت ‎.enex، وGoogle Keep، وMarkdown وTXT وHTML، أو zip منها')}
function impPlan(L,kind){const I=anbIndex(),ids=new Set(S.items.map(i=>i.id).concat(VAULT.items.map(i=>i.id))),seen=new Set();
 L.forEach(n=>{n.text=(n.text||'').trim();n.id='im-'+n.src+'-'+impHash(n.title+'|'+n.created+'|'+n.text.slice(0,400));const s=anbSk(n.text)||('T'+anbSk(n.title));
  if(ids.has(n.id)){n.dup=n.id;return}if(s.length>3&&seen.has(s)){n.inner=true;return}seen.add(s);n.dup=anbDup(I,n.text,n.title)});
 const F={};L.filter(n=>n.text||n.title||n.media.length).forEach(n=>{const f=F[n.folder]=F[n.folder]||{n:0,nw:0,dup:0,img:0};f.n++;if(n.inner)return;if(n.dup)f.dup++;else{f.nw++;f.img+=n.media.length}});
 IMP.notes=L;IMP.plan=F;IMP.kind=kind;sheetImp()}
function sheetImp(){const F=IMP.plan;if(!F){openSheet(`<div class="hd"><h2>📥 استيراد من ملف</h2><button class="ib" data-act="close">${ic('x')}</button></div><div id="imp_st" class="emp">يقرأ الملف…</div>`);return}
 const rows=Object.entries(F).sort((a,b)=>b[1].nw-a[1].nw),tot=rows.reduce((a,[,v])=>a+v.nw,0);
 openSheet(`<div class="hd"><h2>📥 خطة الاستيراد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">${esc(IMP.name)} · ${IMP.notes.length} ملاحظة في ${rows.length===1?'دفتر واحد':rows.length===2?'دفترين':rows.length<11?rows.length+' دفاتر':rows.length+' دفتراً'}. الجديد يذهب إلى «صندوق الأفكار ← للفرز» واسم دفتره موضوعاً، والمكرر مع فوائدك يُتجاوز.</p>
 <div class="anbt">${rows.map(([f,v])=>`<label class="anbr"><input type="checkbox" class="impc" data-f="${esc(f)}" ${v.nw?'checked':''}><span class="anbn"><b>${esc(f)}</b><small>← صندوق الأفكار › للفرز › ${esc(f)}</small></span><span class="anbk"><b>${v.nw}</b> جديد${v.dup?` · ${v.dup} موجود`:''}${v.img?` · 🖼 ${v.img}`:''}</span></label>`).join('')}</div>
 ${tot?`<button class="btn s w" style="margin-top:14px" data-act="imp_go">استورد المحدد</button>`:'<div class="emp">كل ما في الملف موجود عندك أصلاً.</div>'}<div id="imp_st" class="muted" style="margin-top:10px"></div>`)}
async function impGo(){if(IMP.run)return;if(!sb||!user){toast('يلزم تسجيل الدخول');return}IMP.run=true;const sel=new Set([...document.querySelectorAll('.impc:checked')].map(x=>x.dataset.f));
 const st=$('#imp_st'),say=t=>{if(st)st.textContent=t};const todo=IMP.notes.filter(n=>sel.has(n.folder)&&!n.inner&&!n.dup&&(n.text||n.title||n.media.length));let done=0,imgs=0,fail=0;
 try{for(const n of todo){done++;if(done%5===0){say(`يستورد… ${done} / ${todo.length}${imgs?' · مرفقات '+imgs:''}${fail?' · تعذّر '+fail:''}`);await new Promise(r=>setTimeout(r,0))}
  const media=[];let c=0;for(const m of n.media){c++;try{const raw=await m.get();const isA=/^audio\//.test(m.mime);let ext=(String(m.name).split('.').pop()||'').toLowerCase();if(!/^[a-z0-9]{2,4}$/.test(ext))ext=isA?'m4a':(m.mime.split('/')[1]||'jpg').replace('jpeg','jpg');
    let blob=new Blob([raw],{type:m.mime}),type=m.mime;if(!isA&&!/gif|svg/.test(m.mime)){const cb=await compressImg(blob);if(cb!==blob){blob=cb;type='image/jpeg';ext='jpg'}}
    if(blob.size>50*1024*1024)continue;const path=`${user.id}/${n.id}-${c}.${ext}`;const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:true,cacheControl:'31536000'});
    if(error){fail++;continue}imgs++;media.push(isA?{k:'aud',p:path,s:blob.size,n:''}:{k:'img',n:'',p:path,s:blob.size})}catch(x){fail++}}
  S.items.push(fix({id:n.id,text:n.text||n.title||'مرفق',title:n.title,field:'صندوق الأفكار',notebook:SORT_SH,topic:n.folder,tags:n.tags||'',type:'أخرى',source_app:n.src,source_ref:IMP.name,created:n.created,next:Date.now(),media}))}
  save();await sync();closeSheet();render();toast(`اكتمل الاستيراد: ${todo.length} ملاحظة${imgs?` · ${imgs} مرفقاً`:''}${fail?` · تعذّر ${fail}`:''}`);IMP.plan=null}
 catch(e){toast('تعذّر: '+(e.message||e))}finally{IMP.run=false}}
async function impKindOk(x,want){if(!want)return;const lo=(x.name||'').toLowerCase(),h=new Uint8Array(await x.slice(0,4).arrayBuffer()),zip=h[0]===0x50&&h[1]===0x4b;
 if(want==='anb'){if(!zip||!(await zipList(x)).some(e=>/\.anote$/i.test(e.name)))throw new Error('هذا ليس ملف نسخة من أوسم نوت. اختر ملف النسخة الاحتياطية ‎(.anb أو .zip)')}
 else if(want==='enex'){const ok=zip?(await zipList(x)).some(e=>/\.enex$/i.test(e.name)):(/\.enex$/.test(lo)||/<en-export/i.test(await x.slice(0,3000).text()));if(!ok)throw new Error('هذا ليس ملف تصدير من إيفرنوت. اختر ملف ‎.enex')}}
function impPick(want){const f=$('#rs_f');if(!f)return;f.accept=want==='anb'?'.anb,.zip,application/zip':want==='enex'?'.enex,.zip,application/zip,text/xml':'';
 f.onchange=async()=>{const x=f.files[0];f.value='';if(!x)return;try{await impKindOk(x,want);if(want!=='anb'){IMP.plan=null;sheetImp()}await impAny(x)}catch(e){const s=$('#imp_st');if(s)s.textContent=e.message||String(e);toast(e.message||String(e))}};f.click()}
Object.assign(A,{
 rs_file:()=>impPick(''),rs_anb:()=>impPick('anb'),rs_enex:()=>impPick('enex'),
 imp_go:()=>impGo()});
