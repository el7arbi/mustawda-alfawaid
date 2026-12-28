/* ---------- استيراد نسخة aNote (.anb / .zip) ---------- */
const ANB={file:null,ents:null,folders:{},notes:[],plan:null,run:false};
const ANB_MAP={'الإعصار الفكري':['صندوق الأفكار','للفرز'],'مشاريع فطامي':['صندوق الأفكار','للفرز'],
 'الملف الشخصي':['المكتبة الشخصية','ملفي الذاتي'],'يوميات':['المكتبة الشخصية','اليوميات والامتنان','يوميات'],'قائمة الامتنان اليومية':['المكتبة الشخصية','اليوميات والامتنان','الامتنان'],
 'بيتي الأول (أم فاطمة)':['المكتبة الشخصية','البيت','بيت أم فاطمة'],'بيتي الثاني (ام عبدالله)':['المكتبة الشخصية','البيت','بيت أم عبدالله'],'ملفي المالي':['المكتبة الشخصية','المالية والتركة','ملفي المالي'],'ملف تركة الوالد':['المكتبة الشخصية','المالية والتركة','تركة الوالد'],
 'خاص':['المكتبة الشخصية','خاص'],'قائمة المشتريات':['المكتبة الشخصية','المشتريات'],'الدراسة الجامعية':['المكتبة الشخصية','الدراسة الجامعية'],'سفر وسياحة':['المكتبة الشخصية','السفر والسياحة'],'الصحة والوزن':['المكتبة الشخصية','الصحة'],'معلومات طبية':['المكتبة الشخصية','الصحة'],'تسليف الكتب':['المكتبة الشخصية','إعارة الكتب'],
 'موشكا للعطور':['صناعة العطور','موشكا للعطور'],'مدونة موشكا للثقافة العطرية':['صناعة العطور','مدونة موشكا'],'صناعة العطور والدخون':['صناعة العطور','المواد والتركيبات'],
 'فوائد في الصحة الجنسية':['الأسرة','الإرشاد الزواجي والعلاقات','الصحة الجنسية'],'فوائد في الإرشاد والعلاج النفسي':['علم النفس','الإرشاد والعلاج النفسي']};
const ANB_MINE=['كتاباتي ومقالاتي','مؤلفاتي وأبحاثي العلمية','تغريدات تويتر - X','منشورات إنستغرام - Instagram','مقالاتي في منصة سبستيك Substack','ملف الهوية الشخصية | الرؤية والمنهج','برنامج البيت السعيد','مدونة موشكا للثقافة العطرية','مجتمع مودة ورحمة للثقافة الاجتماعية','مجتمع الحوار النفسي والإنساني','أكاديمية نماء للعلوم الإنسانية','خدمة تواصل وتكاتف'];
const ANB_IDEA=['خزنة الافكار الابداعية','تساؤلات؟؟','الإعصار الفكري','مشاريع فطامي','الملف الشخصي','يوميات','قائمة الامتنان اليومية','بيتي الأول (أم فاطمة)','بيتي الثاني (ام عبدالله)','ملفي المالي','ملف تركة الوالد','خاص','قائمة المشتريات','الدراسة الجامعية','سفر وسياحة','الصحة والوزن','تسليف الكتب'];
const BOOKS_LIB='قائمة الكتب';
function anbTarget(folder,title){
 if(folder===BOOKS_LIB){let t=String(title||'').trim();if(!t||/^untitled/i.test(t))return [BOOKS_LIB,'غير مصنّف',''];
  const pub=/(دار|مكتبة|مؤسسة|المؤسسة|منشورات|مطبوعات|المركز|مركز|المكتب|شركة|المنظمة|منظمة|نادي|أوقاف|عطاءات|آفاق|تكوين|سطور|عصير الكتب|هنداوي|جرير|الشبكة|المجلس|منشأة|دَوّن|دون|مؤلفات|مراجع|كتب|قائمة)/;
  if(!pub.test(t))return [BOOKS_LIB,'كتب متفرقة',''];
  t=t.replace(/^قائمة\s+(بأهم\s+)?/,'').replace(/^(مطبوعات|كتب)\s+/,'').replace(/^قائمة\s+/,'').replace(/\s+/g,' ').trim();return [BOOKS_LIB,t||'غير مصنّف','']}
 const m=ANB_MAP[folder]||EN_MAP[folder];if(!m)return ['صندوق الأفكار','للفرز',''];
 return [m[0],m[1]||'',m[2]&&m[2]!=='*'?m[2]:'']}
const anbDegree=f=>ANB_MINE.includes(f)?'تأليفي':f==='تلخيصاتي للكتب والدروس'?'تلخيص':ANB_IDEA.includes(f)?'فكرة | خاطرة':'نص منقول';
/* zip */
const u16=(b,o)=>b[o]|b[o+1]<<8,u32=(b,o)=>(b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]<<24)>>>0;
async function zipList(file){const tl=Math.min(file.size,65557);const b=new Uint8Array(await file.slice(file.size-tl).arrayBuffer());let e=-1;
 for(let i=b.length-22;i>=0;i--)if(u32(b,i)===0x06054b50){e=i;break}if(e<0)throw new Error('ليس ملف zip صالحاً');
 const n=u16(b,e+10),cs=u32(b,e+12),co=u32(b,e+16);const c=new Uint8Array(await file.slice(co,co+cs).arrayBuffer());const td=new TextDecoder();const out=[];let p=0;
 for(let k=0;k<n&&u32(c,p)===0x02014b50;k++){const nl=u16(c,p+28),xl=u16(c,p+30),cl=u16(c,p+32);out.push({m:u16(c,p+10),cs:u32(c,p+20),us:u32(c,p+24),lho:u32(c,p+42),name:td.decode(c.subarray(p+46,p+46+nl))});p+=46+nl+xl+cl}return out}
async function zipRead(file,e){const h=new Uint8Array(await file.slice(e.lho,e.lho+30).arrayBuffer());const st=e.lho+30+u16(h,26)+u16(h,28);const blob=file.slice(st,st+e.cs);
 if(e.m===0)return await blob.arrayBuffer();if(e.m!==8)throw new Error('ضغط غير مدعوم');return await new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()}
/* binary plist + NSKeyedArchiver */
function bplist(buf){const u=new Uint8Array(buf),dv=new DataView(buf),L=u.length;const os=u[L-26],rs=u[L-25];const rd=(o,s)=>{let v=0;for(let i=0;i<s;i++)v=v*256+u[o+i];return v};
 const no=rd(L-24+4,4),top=rd(L-16+4,4),oto=rd(L-8+4,4);const off=i=>rd(oto+i*os,os);const td8=new TextDecoder('utf-8'),td16=new TextDecoder('utf-16be');const memo=new Map();
 const P=i=>{if(memo.has(i))return memo.get(i);let o=off(i);const mk=u[o],t=mk>>4;let inf=mk&15;let v;
  const len=()=>{if(inf!==15)return [inf,o+1];const im=u[o+1]&15,s=1<<im;return [rd(o+2,s),o+2+s]};
  if(t===0)v=mk===9?true:mk===8?false:null;
  else if(t===1){const s=1<<inf;v=s===8?Number(dv.getBigInt64(o+1)):rd(o+1,s)}
  else if(t===2)v=inf===2?dv.getFloat32(o+1):dv.getFloat64(o+1);
  else if(t===3)v=dv.getFloat64(o+1);
  else if(t===4){const [n,s]=len();v=u.subarray(s,s+n)}
  else if(t===5){const [n,s]=len();v=td8.decode(u.subarray(s,s+n))}
  else if(t===6){const [n,s]=len();v=td16.decode(u.subarray(s,s+2*n))}
  else if(t===8)v={UID:rd(o+1,inf+1)};
  else if(t===10){const [n,s]=len();v=[];memo.set(i,v);for(let k=0;k<n;k++)v.push(P(rd(s+k*rs,rs)))}
  else if(t===13){const [n,s]=len();v={};memo.set(i,v);for(let k=0;k<n;k++)v[P(rd(s+k*rs,rs))]=P(rd(s+(n+k)*rs,rs))}
  memo.set(i,v);return v};return P(top)}
function nska(buf){const p=bplist(buf),O=p.$objects;const R=(v,d)=>{if(v&&typeof v==='object'&&'UID'in v)v=O[v.UID];if(v==='$null')return null;
  if(v&&typeof v==='object'&&!(v instanceof Uint8Array)&&!Array.isArray(v)&&d<4){if('NS.objects'in v)return v['NS.objects'].map(x=>R(x,d+1));if('NS.string'in v)return v['NS.string'];const o={};for(const k in v)if(k!=='$class')o[k]=R(v[k],d+1);return o}return v};
 const root=O[p.$top.root.UID];const o={};for(const k in root)if(k!=='$class')o[k]=R(root[k],0);return o}
const anbClean=t=>String(t||'').replace(/<\/?@[a-zA-Z_]+[^>]*?\/?>/g,'').replace(/\r/g,'').replace(/\n{3,}/g,'\n\n').trim();
const anbSk=t=>String(t||'').normalize('NFKC').replace(/ـ/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A0-9a-zA-Z\u0660-\u0669]/g,'');
function anbIndex(){const W=10,idx=new Map(),len=new Map(),ex=new Map(),byT=new Map();const all=S.items.concat(VAULT.open?[]:VAULT.items);
 all.forEach(i=>{const s=anbSk(i.text);if(s.length<4){if(i.title)byT.set(anbSk(i.title),i.id);return}ex.set(s,i.id);len.set(i.id,s.length);for(let k=0;k+W<=s.length;k+=W){const g=s.slice(k,k+W);if(!idx.has(g))idx.set(g,[]);const a=idx.get(g);if(a.length<6)a.push(i.id)}});
 return {W,idx,len,ex,byT}}
function anbDup(I,text,title){const s=anbSk(text);if(s.length<4){const t=anbSk(title);return t&&I.byT.has(t)?I.byT.get(t):null}if(I.ex.has(s))return I.ex.get(s);
 const c=new Map();for(let j=0;j+I.W<=s.length;j++){const a=I.idx.get(s.slice(j,j+I.W));if(a)a.forEach(id=>c.set(id,(c.get(id)||0)+1))}
 let best=null,bs=0;c.forEach((n,id)=>{const ne=Math.max(1,Math.floor(I.len.get(id)/I.W));if(n>=Math.max(2,0.3*ne)&&n*I.W>=0.25*s.length&&n/ne>bs){bs=n/ne;best=id}});return best}
async function anbScan(file){ANB.file=file;ANB.notes=[];ANB.folders={};const st=$('#anb_st');const say=t=>{if(st)st.textContent=t};
 say('جارٍ قراءة فهرس الملف…');const ents=await zipList(file);ANB.ents=ents;
 for(const e of ents.filter(e=>/\.anfolder$/i.test(e.name))){try{const d=nska(await zipRead(file,e));if(d.FOLDER_16)ANB.folders[d.FOLDER_16]=d.FOLDER_13||''}catch(x){}}
 const ns=ents.filter(e=>/\.anote$/i.test(e.name));let k=0;
 for(const e of ns){k++;if(k%40===0){say(`قراءة الملاحظات… ${k} / ${ns.length}`);await new Promise(r=>setTimeout(r,0))}
  try{const d=nska(await zipRead(file,e));const media=Object.keys(d).filter(x=>/^NOTE_4[5-9]_/.test(x)&&d[x] instanceof Uint8Array);
   const rich=String(d.NOTE_33||'');const order=[...rich.matchAll(/filename='([^']+)'/g)].map(m=>m[1]);media.sort((a,b)=>{const ia=order.findIndex(f=>a.endsWith(f)),ib=order.findIndex(f=>b.endsWith(f));return (ia<0?99:ia)-(ib<0?99:ib)});
   let title=String(d.NOTE_36||'').trim();if(/^untitled(\s*\(\d+\))?$/i.test(title))title='';let text=anbClean(rich||d.NOTE_32);const fl=text.split('\n')[0];if(title&&anbSk(fl)===anbSk(title))text=text.split('\n').slice(1).join('\n').trim();
   ANB.notes.push({e,uuid:d.NOTE_39||('x'+e.lho),folder:ANB.folders[d.NOTE_42]||'بلا دفتر',title,text,created:d.NOTE_8?Math.round(d.NOTE_8*1000):Date.now(),media:media.map(x=>({key:x,size:d[x].length}))})}catch(x){console.warn(x)}}
 say('مطابقة مع فوائدك الحالية…');await new Promise(r=>setTimeout(r,0));const I=anbIndex();const seen=new Set();const ids=new Set(S.items.map(i=>i.id).concat(VAULT.items.map(i=>i.id)));
 ANB.notes.forEach(n=>{n.id='an-'+String(n.uuid).toLowerCase();const s=anbSk(n.text)||('T'+anbSk(n.title));if(ids.has(n.id)){n.dup=n.id;return}if(s.length>3&&seen.has(s)){n.inner=true;return}seen.add(s);n.dup=anbDup(I,n.text,n.title)});
 const F={};ANB.notes.forEach(n=>{const f=F[n.folder]=F[n.folder]||{n:0,nw:0,dup:0,img:0,fill:0};f.n++;if(n.inner)return;if(n.dup){f.dup++;const x=S.items.find(i=>i.id===n.dup)||VAULT.items.find(i=>i.id===n.dup);if(x&&!(x.media||[]).length&&n.media.length)f.fill++}else{f.nw++;f.img+=n.media.length}});
 ANB.plan=F;anbSheet()}
function anbSheet(){const F=ANB.plan;if(!F){openSheet(`<div class="hd"><h2>📥 استيراد نسخة aNote</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="line-height:1.9">اختر ملف النسخة الاحتياطية من تطبيق aNote (ملف zip). يُقرأ الملف على جهازك، ثم ترى قبل الاستيراد أين سيذهب كل دفتر، وكم فيه من جديد ومكرر.</p>
 <input type="file" id="anb_f" accept=".zip,.anb,application/zip" class="f" style="margin-top:10px"><div id="anb_st" class="muted" style="margin-top:10px"></div>`);
 $('#anb_f').onchange=e=>{const f=e.target.files[0];if(f)anbScan(f).catch(x=>{const s=$('#anb_st');if(s)s.textContent='تعذّر: '+x.message})};return}
 const rows=Object.entries(F).sort((a,b)=>b[1].nw-a[1].nw);const vlocked=f=>false;
 openSheet(`<div class="hd"><h2>📥 خطة الاستيراد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">${ANB.notes.length} ملاحظة في ${rows.length} دفتراً. المحدد يُستورد، والمكرر يُتجاوز${rows.some(r=>r[1].fill)?'، وتُكمَل صور الفوائد الموجودة التي نُقلت بلا صور':''}.</p>
 <div class="anbt">${rows.map(([f,v])=>{const t=anbTarget(f,'');const dest=f===BOOKS_LIB?'قائمة الكتب › رف لكل دار':`${t[0]}${t[1]?' › '+t[1]:''}`;const on=(v.nw>0||v.fill>0)&&!vlocked(f);
  return `<label class="anbr"><input type="checkbox" class="anbc" data-f="${esc(f)}" ${on?'checked':''} ${vlocked(f)?'disabled':''}><span class="anbn"><b>${esc(f)}</b><small>← ${esc(dest)}${vlocked(f)?' · 🔒 افتح الرفوف الخاصة':''}</small></span><span class="anbk"><b>${v.nw}</b> جديد${v.dup?` · ${v.dup} موجود`:''}${v.img?` · 🖼 ${v.img}`:''}${v.fill?` · يُكمل ${v.fill}`:''}</span></label>`}).join('')}</div>
 <button class="btn s w" style="margin-top:14px" data-act="anb_go">استورد المحدد</button><div id="anb_st" class="muted" style="margin-top:10px"></div>`)}
async function anbGo(){if(ANB.run)return;if(!sb||!user){toast('يلزم تسجيل الدخول');return}ANB.run=true;const sel=new Set([...document.querySelectorAll('.anbc:checked')].map(x=>x.dataset.f));const st=$('#anb_st');const say=t=>{if(st)st.textContent=t};
 const todo=ANB.notes.filter(n=>sel.has(n.folder)&&!n.inner&&(!n.dup||(n.media.length&&(()=>{const x=S.items.find(i=>i.id===n.dup)||VAULT.items.find(i=>i.id===n.dup);return x&&!(x.media||[]).length})())));
 const newLibs={},newSh={};let done=0,imgs=0,fail=0;const vaultRows=[];
 todo.forEach(n=>{if(n.dup)return;const [f,nb]=anbTarget(n.folder,n.title);if(!SHELVES.some(d=>d.n===f))newLibs[f]=1;if(nb){const d=SHELVES.find(x=>x.n===f);if(!d||!d.nb.includes(nb)){newSh[f]=newSh[f]||new Set();newSh[f].add(nb)}}});
 PREFS.libs=PREFS.libs||[];Object.keys(newLibs).forEach(n=>{if(!PREFS.libs.some(l=>l.n===n))PREFS.libs.push({n,e:n===BOOKS_LIB?'📚':'🗂️',c:n===BOOKS_LIB?'#B45309':'#94A3B8'})});
 PREFS.shelves=PREFS.shelves||{};Object.entries(newSh).forEach(([f,s])=>{PREFS.shelves[f]=[...new Set((PREFS.shelves[f]||[]).concat([...s]))]});applyPrefs();
 for(const n of todo){done++;if(done%5===0)say(`يستورد… ${done} / ${todo.length}${imgs?' · صور '+imgs:''}${fail?' · تعذّر '+fail:''}`);
  let media=[];if(n.media.length){try{const d=nska(await zipRead(ANB.file,n.e));let c=0;for(const m of n.media){c++;const raw=d[m.key];if(!raw)continue;const isA=/voice|\.m4a$|\.aac$/i.test(m.key);const ext=(m.key.split('.').pop()||'jpg').toLowerCase();
     let blob=new Blob([raw],{type:isA?(ext==='aac'?'audio/aac':'audio/mp4'):(ext==='png'?'image/png':'image/jpeg')}),type=blob.type,e2=ext;if(!isA&&ext!=='gif'){const cb=await compressImg(blob);if(cb!==blob){blob=cb;type='image/jpeg';e2='jpg'}}
     if(blob.size>50*1024*1024)continue;const path=`${user.id}/${n.id}-${c}.${e2}`;const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:true,cacheControl:'31536000'});
     if(error){fail++;continue}imgs++;media.push(isA?{k:'aud',p:path,s:blob.size,n:''}:{k:'img',n:'',p:path,s:blob.size})}}catch(x){fail++}}
  if(n.dup){const x=S.items.find(i=>i.id===n.dup)||VAULT.items.find(i=>i.id===n.dup);if(x&&media.length){x.media=media;if(isVault(x)&&!S.items.includes(x))vaultRows.push(x)}continue}
  let [f,nb,tp]=anbTarget(n.folder,n.title);
  if(f===BOOKS_LIB&&media.length){PREFS.shelfImg=PREFS.shelfImg||{};const k=f+'|'+nb;if(!PREFS.shelfImg[k])PREFS.shelfImg[k]=media[0].p}
  const it=fix({id:n.id,text:n.text||n.title||'صورة',title:n.title,field:f,notebook:nb,topic:tp,degree:anbDegree(n.folder),type:'أخرى',source_app:'anote',source_ref:n.uuid,created:n.created,next:Date.now(),media});
  if(isVault(it))vaultRows.push(it);else S.items.push(it)}
  await prefsSave();say('يحفظ في السحابة…');
 for(let k=0;k<vaultRows.length;k+=200){const {error}=await sb.from('fawaid').upsert(vaultRows.slice(k,k+200).map(row));if(error)fail++}vaultRows.forEach(r=>{if(!VAULT.items.includes(r))VAULT.items.push(r)});
 save();await sync();ANB.run=false;
 const nn=todo.filter(n=>!n.dup).length,fl=todo.filter(n=>n.dup).length;say('');closeSheet();render();
 toast(`اكتمل الاستيراد: ${nn} فائدة جديدة${fl?` · أُكملت صور ${fl}`:''}${imgs?` · ${imgs} ملف وسائط`:''}${fail?` · تعذّر ${fail}`:''}`);ANB.plan=null}
/* فرز «للفرز» بالذكاء */
const SORT_SH='للفرز';let SORTQ=[];
async function sortAI(){const L=S.items.filter(i=>SORTABLE(i)&&!i.sg&&!i.sgskip);if(!L.length){sheetSort();return}S.srtRun=1;S.srtStop=0;const st=$('#srt_st');if(st)st.innerHTML='يقترح التوزيع… 0 / '+L.length+` <button class="btn s" data-act="srt_stop">إيقاف</button>`;
 const sh=SHELVES.filter(d=>d.n!==VAULT_LIB).map(d=>({n:d.n,nb:d.nb}));let k=0;
 await Promise.all([0,1,2,3,4].map(async w=>{for(let j=w;j<L.length;j+=5){if(S.srtStop)break;const i=L[j];try{const r=await clsDecide(i);if(r&&r.field)i.sg={f:r.field,nb:r.notebook||'',t:r.topic||'',ty:r.type||'',conf:r.conf||'mid',why:r.why||'',alts:r.alts||[]}}catch(e){}k++;if(k%25===0)save();const t=$('#srt_n');if(t)t.textContent=`${k} / ${L.length}`;else if(st)st.innerHTML=`يقترح التوزيع… <span id="srt_n">${k} / ${L.length}</span> <button class="btn s" data-act="srt_stop">إيقاف</button>`}}));
 S.srtRun=0;save();sheetSort();toast(S.srtStop?'أُوقف الفرز — يكمل من حيث توقف':'اكتملت الاقتراحات ✓')}
function sheetSort(){const L=S.items.filter(SORTABLE);const sg=L.filter(i=>i.sg);const hi=sg.filter(i=>i.sg.conf==='high'||!i.sg.conf);
 const row=i=>{const g=i.sg;const sure=g.conf==='high'||!g.conf;return `<div class="card" style="padding:10px 14px"><div class="stx" style="display:flex;flex-direction:column;gap:2px" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(String(i.text).slice(0,110))}</small></div>
  ${sure?`<div class="row" style="justify-content:space-between;align-items:center;margin-top:6px"><small style="color:var(--muted)">← ${esc(g.f)}${g.nb?' › '+esc(g.nb):''}${g.t?' › '+esc(g.t):''}</small><span><button class="ib" data-act="srt_ok" data-id="${i.id}" title="قبول">${ic('check')}</button><button class="ib" data-act="srt_no" data-id="${i.id}" title="تخطٍّ">${ic('x')}</button></span></div>`
  :`<div class="cfw" style="margin-top:6px">⚠️ غير متأكد — اختر:</div>${altChips({field:g.f,notebook:g.nb,topic:g.t,why:g.why,alts:g.alts},'srt_pick',i.id)}<div class="row" style="gap:8px;margin-top:4px"><button class="btn g" style="padding:6px 10px;font-size:13px" data-act="srt_other" data-id="${i.id}">مكان آخر…</button><button class="btn g" style="padding:6px 10px;font-size:13px" data-act="srt_no" data-id="${i.id}">تخطٍّ</button></div>`}</div>`};
 openSheet(`<div class="hd"><h2>✨ فرز «${SORT_SH}» وما بلا رف</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px">الباقي للفرز: ${L.length}. يقرر الذكاء بالدستور والنظائر؛ ما تيقّنه يعرضه للقبول، وما تردد فيه يعرض عليك اقتراحاته لتختار. كل اختيار منك يتعلم منه.</p>
 ${hi.length?`<button class="btn s w" style="margin-bottom:10px;width:100%" data-act="srt_all">قبول كل ما ثقته عالية (${hi.length})</button>`:''}
 ${sg.length?`<div class="srt">${sg.slice().sort((a,b)=>(a.sg.conf==='high')-(b.sg.conf==='high')).slice(0,60).map(row).join('')}</div>`:''}
 ${S.aiOn&&!S.srtRun&&L.some(i=>!i.sg&&!i.sgskip)?`<button class="btn ai w" style="margin-top:10px;width:100%" data-act="srt_ai">${ic('spark')} اقترح التوزيع للكل (${L.filter(i=>!i.sg&&!i.sgskip).length})</button>`:''}<div id="srt_st" class="muted" style="margin-top:8px"></div>`)}
function srtApply(i,to,learn){if(!i||!i.sg)return;const g=i.sg;const d=to||{field:g.f,notebook:g.nb||'',topic:g.t||''};if(clsOk(d.field)){moveItem(i,{field:d.field,notebook:d.notebook,topic:d.topic||i.topic||''},'فرز بالذكاء'+(learn?' باختيارك':''));if(!to&&g.ty&&TYPES.includes(g.ty))i.type=g.ty;if(learn)clsLearn(i.text,d,null,true)}delete i.sg}
/* ---------- كشف المكررات ---------- */
let DUPS=[];
function findDups(){const items=S.items.filter(i=>!isVault(i));const W=10,idx=new Map(),sk=new Map(),ex=new Map();const grp=[];const used=new Set();
 items.forEach(i=>{const s=anbSk(i.text);sk.set(i.id,s);if(s.length<25)return;if(ex.has(s)){grp.push({a:ex.get(s),b:i.id,t:'exact'});return}ex.set(s,i.id);for(let k=0;k+W<=s.length;k+=W){const g=s.slice(k,k+W);if(!idx.has(g))idx.set(g,[]);const a=idx.get(g);if(a.length<8)a.push(i.id)}});
 grp.forEach(g=>{used.add(g.a);used.add(g.b)});
 items.forEach(i=>{if(used.has(i.id))return;const s=sk.get(i.id);if(s.length<60)return;const c=new Map();for(let j=0;j+W<=s.length;j++){const a=idx.get(s.slice(j,j+W));if(a)a.forEach(id=>{if(id!==i.id)c.set(id,(c.get(id)||0)+1)})}
  let best=null,bs=0;c.forEach((n,id)=>{if(used.has(id))return;const L=sk.get(id).length,ne=Math.max(1,Math.floor(L/W));const r=n/ne;if(r>=0.6&&n*W>=0.5*Math.min(s.length,L)&&r>bs){bs=r;best=id}});
  if(best){grp.push({a:best,b:i.id,t:'near',r:Math.round(Math.min(1,bs)*100)});used.add(best);used.add(i.id)}});
 const byId=new Map(items.map(i=>[i.id,i]));
 return grp.map(g=>{let x=byId.get(g.a),y=byId.get(g.b);const score=i=>(i.source_app==='anote'?0:2)+(i.notebook?1:0)+((i.sources||[]).length?1:0)+(i.title?0.5:0);if(score(y)>score(x))[x,y]=[y,x];return {keep:x,drop:y,t:g.t,r:g.r,on:g.t==='exact'}})}
function sheetDups(run){if(run)DUPS=findDups();const ex=DUPS.filter(d=>d.t==='exact').length,nr=DUPS.length-ex;
 const lab=i=>`${esc(i.title||autoTitle(i.text))}<small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}${i.source_app==='anote'?' · aNote':''}</small>`;
 openSheet(`<div class="hd"><h2>🧹 كشف المكررات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 8px;line-height:1.8">${DUPS.length?`وُجد ${ex} مكرراً مطابقاً و${nr} متقارباً. تبقى النسخة المصنّفة، ويُنقل إليها تاريخ الكتابة الأقدم والصور إن نقصتها، ثم تُحذف الأخرى. المتقاربة غير محددة افتراضياً: راجعها قبل تحديدها.`:'لا مكررات. ✓'}</p>
 <div class="dupl">${DUPS.slice(0,150).map((d,k)=>`<label class="dupr"><input type="checkbox" class="dupc" data-k="${k}" ${d.on?'checked':''}><div><div class="dk">✓ يبقى: ${lab(d.keep)}</div><div class="dd">✕ يُحذف: ${lab(d.drop)}</div><span class="dt">${d.t==='exact'?'مطابق':'متقارب '+d.r+'٪'}</span></div></label>`).join('')}</div>
 ${DUPS.length>150?`<p class="muted" style="font-size:13px">تُعرض أول 150؛ بعد الدمج شغّل الكشف مرة أخرى.</p>`:''}
 ${DUPS.length?`<button class="btn s w" style="margin-top:12px" data-act="dup_go">دمج المحدد وحذف المكرر</button>`:''}`)}
function dupGo(){const ks=[...document.querySelectorAll('.dupc:checked')].map(x=>+x.dataset.k);if(!ks.length){toast('لم تحدد شيئاً');return}
 if(!confirm(`سيُحذف ${ks.length} مكرراً بعد نقل تاريخه وصوره إلى النسخة الباقية. متابعة؟`))return;
 const del=new Set();ks.forEach(k=>{const d=DUPS[k];if(!d||del.has(d.keep.id))return;const a=d.keep,b=d.drop;
  if(b.created&&(!a.created||b.created<a.created)&&b.source_app==='anote')a.created=b.created;
  if(!(a.media||[]).length&&(b.media||[]).length)a.media=b.media;
  if(!a.title&&b.title)a.title=b.title;if(!(a.sources||[]).length&&(b.sources||[]).length)a.sources=b.sources;if(!a.fav&&b.fav)a.fav=true;
  a.links=[...new Set((a.links||[]).concat(b.links||[]))].filter(x=>x!==b.id);del.add(b.id)});
 S.items=S.items.filter(i=>!del.has(i.id));S.items.forEach(i=>{if(i.links&&i.links.some(x=>del.has(x)))i.links=i.links.filter(x=>!del.has(x))});
 save();closeSheet();render();toast(`حُذف ${del.size} مكرراً ✓`)}
const SORTABLE=i=>!isVault(i)&&((i.field==='صندوق الأفكار'&&i.notebook===SORT_SH)||(!i.notebook&&i.field!=='صندوق الأفكار'&&!isQuick(i)));
/* ---------- وضع التعديل: ترتيب بالسحب، وحذف، وتعديل — للمكتبات والرفوف والمجلدات (v1.94) ---------- */
const SYS_LIB=()=>[VAULT_LIB,'صندوق الأفكار',AUTH_LIB,BOOKS_LIB,'مكتبتي الخاصة'];
const SYS_NB=()=>[...VAULT_SH,SORT_SH,TASK_NB,'الأفكار السريعة',PW_ARC];
const ED={k:'lib',f:'',nb:''};
function ordE(E,O){if(O&&O.length){const p=n=>{const k=O.indexOf(n);return k<0?1e4:k};return E.slice().sort((a,b)=>p(a[0])-p(b[0])||b[1]-a[1])}return E.slice().sort((a,b)=>b[1]-a[1])}
function tpSort(E,key){const O=(PREFS.tpOrder||{})[key];if(!O||!O.length)return E;const p=n=>{const k=O.indexOf(n);return k<0?1e4:k};return E.slice().sort((a,b)=>p(a[0])-p(b[0]))}
function nbNames(f){const d=SHELVES.find(x=>x.n===f);const st=new Set(d?d.nb:[]);S.items.forEach(i=>{if(i.field===f&&i.notebook)st.add(i.notebook)});return [...st].filter(n=>!VAULT_SH.includes(n)||f!==VAULT_LIB)}
function tpNames(f,nb){const st=new Set();S.items.forEach(i=>{if(i.field===f&&(i.notebook||'')===nb&&i.topic){const k=i.topic.split('>')[0].trim();if(k)st.add(k)}});((PREFS.subs||{})[f+'|'+nb]||[]).forEach(n=>{const k=String(n).split('>')[0].trim();if(k)st.add(k)});return [...st]}
const tpHas=(i,t)=>{const x=String(i.topic||'').trim();return x===t||x.startsWith(t+' >')||x.startsWith(t+'>')};
function edCount(k,f,nb,n){return S.items.filter(i=>k==='lib'?i.field===n:k==='nb'?i.field===f&&i.notebook===n:i.field===f&&(i.notebook||'')===nb&&tpHas(i,n)).length}
function edList(){const {k,f,nb}=ED;if(k==='lib')return SHELVES.map(d=>d.n);
 if(k==='nb')return ordE(nbNames(f).map(n=>[n,edCount('nb',f,'',n)]),(PREFS.nbOrder||{})[f]).map(x=>x[0]);
 return ordE(tpNames(f,nb).map(n=>[n,edCount('tp',f,nb,n)]),(PREFS.tpOrder||{})[f+'|'+nb]).map(x=>x[0])}
const edProt=(k,f,n)=>k==='lib'?SYS_LIB().includes(n):k==='nb'?SYS_NB().includes(n)||f===VAULT_LIB:false;
const edIc=(k,f,n)=>k==='lib'?libE(n):k==='nb'?shelfIc(f,n):'📁';
function sheetEd(k,f,nb){if(k)Object.assign(ED,{k,f:f||'',nb:nb||''});const L=edList(),t={lib:'المكتبات',nb:'رفوف «'+ED.f+'»',tp:'مجلدات «'+ED.nb+'»'}[ED.k];
 openSheet(`<div class="hd"><h2>✎ تعديل ${esc(t)}</h2><button class="btn s" style="padding:8px 16px" data-act="ed_done">تم</button></div>
 <div class="spnote" style="margin:-4px 0 10px">اسحب من ≡ لتغيير الترتيب، واضغط ⊖ للحذف، و«تعديل» للاسم والرمز${ED.k==='lib'?' واللون':''}.</div>
 <div class="edl">${L.map(n=>{const c=edCount(ED.k,ED.f,ED.nb,n),pr=edProt(ED.k,ED.f,n);return `<div class="edr" data-n="${esc(n)}"><button class="edx" data-act="ed_del" data-n="${esc(n)}" ${pr?'disabled title="قسم أساسي لا يُحذف"':''} aria-label="حذف">−</button><span class="ede">${edIc(ED.k,ED.f,n)}</span><span class="edt"><b>${esc(n)}</b><small>${c?fawaidN(c):'فارغ'}</small></span><button class="edb" data-act="ed_item" data-n="${esc(n)}">تعديل</button><span class="dh" aria-label="اسحب لتغيير الترتيب">≡</span></div>`}).join('')||'<div class="empty">لا شيء هنا بعد.</div>'}</div>
 ${ED.k==='lib'?`<button class="btn g w" style="margin-top:12px" data-act="lo_def">↺ الترتيب المقترح</button>`:''}`);hydrate($('#sheet'))}
function edSaveOrder(L){const {k,f,nb}=ED;if(k==='lib'){PREFS.libOrder=L;libOrderApply()}else if(k==='nb'){PREFS.nbOrder=PREFS.nbOrder||{};PREFS.nbOrder[f]=L}else{PREFS.tpOrder=PREFS.tpOrder||{};PREFS.tpOrder[f+'|'+nb]=L}prefsSave();render()}
/* السحب من الخطوط الثلاثة */
let EDRAG=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.dh');if(!h)return;const r=h.closest('.edr');if(!r)return;e.preventDefault();EDRAG={r,list:r.parentNode,id:e.pointerId,moved:false};r.classList.add('drg');try{h.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener('pointermove',e=>{if(!EDRAG||e.pointerId!==EDRAG.id)return;e.preventDefault();const y=e.clientY,{r,list}=EDRAG;
 const sibs=[...list.children].filter(x=>x!==r&&x.classList.contains('edr'));let before=null;for(const x of sibs){const b=x.getBoundingClientRect();if(y<b.top+b.height/2){before=x;break}}
 if(before!==r.nextElementSibling&&!(before===null&&r===list.lastElementChild)){list.insertBefore(r,before);EDRAG.moved=true}
 const sh=$('#sheet');if(sh){const b=sh.getBoundingClientRect();if(y<b.top+70)sh.scrollTop-=12;else if(y>b.bottom-70)sh.scrollTop+=12}},{passive:false});
const edDrop=e=>{if(!EDRAG)return;const {r,list,moved}=EDRAG;EDRAG=null;r.classList.remove('drg');if(moved){r.classList.add('lofl');setTimeout(()=>r.classList.remove('lofl'),700);edSaveOrder([...list.querySelectorAll('.edr')].map(x=>x.dataset.n))}};
document.addEventListener('pointerup',edDrop);document.addEventListener('pointercancel',edDrop);
function sheetEdItem(n){const {k,f}=ED,pr=edProt(k,f,n),custom=k!=='lib'||(PREFS.libs||[]).some(L=>L.n===n);const canName=!pr&&custom;
 const curE=k==='lib'?libE(n):k==='nb'?shelfE(n):'',curC=k==='lib'?(SHELVES.find(d=>d.n===n)||{}).c:'';
 openSheet(`<div class="hd"><h2>تعديل «${esc(n)}»</h2><button class="ib" data-act="ed_back">${ic('x')}</button></div><div class="card">
 <label class="l" style="margin-top:0">الاسم</label><input id="ed_n" class="f" value="${esc(n)}" ${canName?'':'disabled'}>${canName?'':`<div class="spnote">${pr?'قسم أساسي يعتمد عليه التطبيق، فيبقى اسمه.':'مكتبة أساسية في التطبيق، فيبقى اسمها؛ ويمكنك تغيير رمزها ولونها.'}</div>`}
 ${k!=='tp'?`<label class="l">الرمز</label><input id="ed_e" class="f" value="${esc(curE)}" style="width:90px;text-align:center;font-size:22px">`:''}
 ${k==='lib'?`<label class="l">اللون</label><div class="row" style="gap:10px;flex-wrap:wrap">${[...new Set([curC].concat(LIB_COLS,['#34D399','#60A5FA','#A78BFA','#FB7185','#FBBF24','#94A3B8']))].filter(Boolean).map(c=>`<label style="cursor:pointer"><input type="radio" name="ed_c" value="${c}" ${c===curC?'checked':''} style="display:none"><i class="nlc" style="display:inline-block;width:34px;height:34px;border-radius:50%;background:${c}"></i></label>`).join('')}</div>`:''}
 <button class="btn s w" style="width:100%;margin-top:14px" data-act="ed_save" data-n="${esc(n)}">حفظ</button></div>`);
 document.querySelectorAll('input[name=ed_c]').forEach(r=>{const up=()=>document.querySelectorAll('.nlc').forEach(i=>i.style.outline=i.previousElementSibling.checked?'3px solid #fff':'none');r.onchange=up;up()})}
function renKeys(obj,fn){if(!obj)return obj;const o={};Object.entries(obj).forEach(([k,v])=>{o[fn(k)]=v});return o}
function edRename(n,to){const {k,f,nb}=ED;if(!to||to===n)return true;
 if(k==='lib'){if(SHELVES.some(d=>d.n===to)){toast('توجد مكتبة بهذا الاسم');return false}
  S.items.forEach(i=>{if(i.field===n)i.field=to});const d=SHELVES.find(x=>x.n===n);if(d)d.n=to;(PREFS.libs||[]).forEach(L=>{if(L.n===n)L.n=to});LIB_E[to]=LIB_E[n];
  if(PREFS.shelves&&PREFS.shelves[n]){PREFS.shelves[to]=PREFS.shelves[n];delete PREFS.shelves[n]}
  const fk=x=>x.startsWith(n+'|')?to+x.slice(n.length):x;PREFS.subs=renKeys(PREFS.subs,fk);PREFS.shelfImg=renKeys(PREFS.shelfImg,fk);PREFS.tpOrder=renKeys(PREFS.tpOrder,fk);PREFS.nbOrder=renKeys(PREFS.nbOrder,x=>x===n?to:x);PREFS.nbDel=renKeys(PREFS.nbDel,x=>x===n?to:x);
  if(PREFS.libOrder)PREFS.libOrder=PREFS.libOrder.map(x=>x===n?to:x);if(PREFS.libStyle&&PREFS.libStyle[n]){PREFS.libStyle[to]=PREFS.libStyle[n];delete PREFS.libStyle[n]}libOrderApply()}
 else if(k==='nb'){if(nbNames(f).includes(to)){toast('يوجد رف بهذا الاسم في المكتبة');return false}
  S.items.forEach(i=>{if(i.field===f&&i.notebook===n)i.notebook=to});const d=SHELVES.find(x=>x.n===f);const builtin=d&&!((PREFS.shelves||{})[f]||[]).includes(n)&&d.nb.includes(n);
  if(d)d.nb=d.nb.map(x=>x===n?to:x);PREFS.shelves=PREFS.shelves||{};PREFS.shelves[f]=((PREFS.shelves[f]||[]).filter(x=>x!==n)).concat([to]);
  if(builtin){PREFS.nbDel=PREFS.nbDel||{};PREFS.nbDel[f]=[...new Set((PREFS.nbDel[f]||[]).concat([n]))]}
  const ok=f+'|'+n,nk=f+'|'+to,mv=o=>{if(o&&o[ok]!==undefined){o[nk]=o[ok];delete o[ok]}};PREFS.subs=PREFS.subs||{};mv(PREFS.subs);mv(PREFS.shelfImg);mv(PREFS.tpOrder);
  if(PREFS.nbOrder&&PREFS.nbOrder[f])PREFS.nbOrder[f]=PREFS.nbOrder[f].map(x=>x===n?to:x);if(PREFS.nbE&&PREFS.nbE[n]){PREFS.nbE[to]=PREFS.nbE[n]}NB2LIB[to]=f}
 else{if(tpNames(f,nb).includes(to)){toast('يوجد مجلد بهذا الاسم في الرف');return false}
  S.items.forEach(i=>{if(i.field===f&&(i.notebook||'')===nb&&tpHas(i,n)){const rest=String(i.topic).trim().slice(n.length);i.topic=to+rest}});
  const key=f+'|'+nb;if(PREFS.subs&&PREFS.subs[key])PREFS.subs[key]=PREFS.subs[key].map(x=>{const t=String(x).trim();return t===n||t.startsWith(n+' >')||t.startsWith(n+'>')?to+t.slice(n.length):x});
  if(PREFS.tpOrder&&PREFS.tpOrder[key])PREFS.tpOrder[key]=PREFS.tpOrder[key].map(x=>x===n?to:x);if(S.topicF&&(S.topicF===n||S.topicF.startsWith(n+' >')))S.topicF=to+S.topicF.slice(n.length)}
 return true}
function sheetEdDel(n){const {k,f,nb}=ED,c=edCount(k,f,nb,n);const libs=SHELVES.map(d=>d.n).filter(x=>x!==VAULT_LIB&&!(k==='lib'&&x===n));
 const tl=k==='tp'?f:(libs.includes('صندوق الأفكار')?'صندوق الأفكار':libs[0]);
 const what={lib:'المكتبة',nb:'الرف',tp:'المجلد'}[k];
 openSheet(`<div class="hd"><h2>حذف ${what} «${esc(n)}»</h2><button class="ib" data-act="ed_back">${ic('x')}</button></div><div class="card">
 ${c?`<div style="line-height:1.9">في ${what} <b>${fawaidN(c)}</b>. لن تُحذف، بل تُنقل إلى:</div>
 ${k==='tp'?`<select id="ed_tt" class="f" style="margin-top:8px"><option value="">بلا مجلد (تبقى في رف «${esc(nb)}»)</option>${tpNames(f,nb).filter(x=>x!==n).map(x=>`<option>${esc(x)}</option>`).join('')}</select>`
 :`<label class="l">المكتبة</label><select id="ed_tl" class="f">${libs.map(x=>`<option ${x===tl?'selected':''}>${esc(x)}</option>`).join('')}</select><label class="l">الرف</label><select id="ed_tn" class="f"></select>`}`
 :`<div style="line-height:1.9">${what} فارغ، وسيُحذف مباشرة.</div>`}
 <div class="row" style="margin-top:14px;gap:8px"><button class="btn" style="flex:1;background:#DC2626;color:#fff" data-act="ed_delgo" data-n="${esc(n)}">${c?'انقل واحذف':'احذف'}</button><button class="btn g" style="flex:1" data-act="ed_back">إلغاء</button></div></div>`);
 const ls=$('#ed_tl'),ns=$('#ed_tn');if(ls&&ns){const fill=()=>{const L=nbNames(ls.value).filter(x=>!(ls.value===f&&k==='nb'&&x===n)&&!(ls.value===VAULT_LIB));const def=ls.value==='صندوق الأفكار'?SORT_SH:L[0];ns.innerHTML=(L.length?L:[SORT_SH]).map(x=>`<option ${x===def?'selected':''}>${esc(x)}</option>`).join('')};ls.onchange=fill;fill()}}
function edDelete(n){const {k,f,nb}=ED;const tl=($('#ed_tl')||{}).value,tn=($('#ed_tn')||{}).value,tt=$('#ed_tt')?$('#ed_tt').value:null;let moved=0;
 if(k==='lib'){S.items.forEach(i=>{if(i.field===n){i.field=tl||'صندوق الأفكار';i.notebook=tn||SORT_SH;moved++}});
  if((PREFS.libs||[]).some(L=>L.n===n))PREFS.libs=PREFS.libs.filter(L=>L.n!==n);else{PREFS.libDel=[...new Set((PREFS.libDel||[]).concat([n]))]}
  const k2=SHELVES.findIndex(d=>d.n===n);if(k2>=0)SHELVES.splice(k2,1);if(PREFS.libOrder)PREFS.libOrder=PREFS.libOrder.filter(x=>x!==n);
  const dropK=o=>{if(o)Object.keys(o).forEach(x=>{if(x.startsWith(n+'|'))delete o[x]})};dropK(PREFS.subs);dropK(PREFS.shelfImg);dropK(PREFS.tpOrder);if(PREFS.shelves)delete PREFS.shelves[n];if(PREFS.nbOrder)delete PREFS.nbOrder[n];if(S.fieldF===n){S.fieldF='';S.nbF='';S.topicF=''}}
 else if(k==='nb'){S.items.forEach(i=>{if(i.field===f&&i.notebook===n){i.field=tl||'صندوق الأفكار';i.notebook=tn||SORT_SH;moved++}});
  const d=SHELVES.find(x=>x.n===f);const builtin=d&&d.nb.includes(n)&&!((PREFS.shelves||{})[f]||[]).includes(n);if(d)d.nb=d.nb.filter(x=>x!==n);
  if(PREFS.shelves&&PREFS.shelves[f])PREFS.shelves[f]=PREFS.shelves[f].filter(x=>x!==n);if(builtin){PREFS.nbDel=PREFS.nbDel||{};PREFS.nbDel[f]=[...new Set((PREFS.nbDel[f]||[]).concat([n]))]}
  const key=f+'|'+n,tk=(tl||'')+'|'+(tn||'');if(PREFS.subs&&PREFS.subs[key]){PREFS.subs[tk]=[...new Set((PREFS.subs[tk]||[]).concat(PREFS.subs[key]))];delete PREFS.subs[key]}if(PREFS.shelfImg)delete PREFS.shelfImg[key];if(PREFS.tpOrder)delete PREFS.tpOrder[key];
  if(PREFS.nbOrder&&PREFS.nbOrder[f])PREFS.nbOrder[f]=PREFS.nbOrder[f].filter(x=>x!==n);if(S.fieldF===f&&S.nbF===n){S.nbF='';S.topicF=''}}
 else{S.items.forEach(i=>{if(i.field===f&&(i.notebook||'')===nb&&tpHas(i,n)){const rest=String(i.topic).trim().slice(n.length).replace(/^\s*>\s*/,'');i.topic=tt?(tt+(rest?' > '+rest:'')):'';moved++}});
  const key=f+'|'+nb;if(PREFS.subs&&PREFS.subs[key])PREFS.subs[key]=PREFS.subs[key].filter(x=>{const t=String(x).trim();return !(t===n||t.startsWith(n+' >')||t.startsWith(n+'>'))});
  if(PREFS.tpOrder&&PREFS.tpOrder[key])PREFS.tpOrder[key]=PREFS.tpOrder[key].filter(x=>x!==n);if(S.topicF&&(S.topicF===n||S.topicF.startsWith(n+' >')))S.topicF=''}
 save();prefsSave();return moved}
function vMap(){
 const root={};SHELVES.forEach(d=>{root[d.n]={c:0,nb:{}};d.nb.forEach(n=>root[d.n].nb[n]={c:0,k:{}})});
 S.items.forEach(i=>{const f=i.field||'صندوق الأفكار',nb=i.notebook||'بلا رف';root[f]=root[f]||{c:0,nb:{}};root[f].c++;
  const N=root[f].nb[nb]=root[f].nb[nb]||{c:0,k:{}};N.c++;
  const p=(i.topic||'').split('>').map(s=>s.trim()).filter(Boolean);let n=N.k,path=[];
  p.forEach(k=>{path.push(k);n[k]=n[k]||{c:0,k:{},path:path.join(' > ')};n[k].c++;n=n[k].k})});
 Object.entries(PREFS.subs||{}).forEach(([key,arr])=>{const [f,nb]=key.split('|');if(!root[f])return;const N=root[f].nb[nb]=root[f].nb[nb]||{c:0,k:{}};(arr||[]).forEach(n=>{let o=N.k,path=[];String(n).split('>').map(x=>x.trim()).filter(Boolean).forEach(seg=>{path.push(seg);o[seg]=o[seg]||{c:0,k:{},path:path.join(' > ')};o=o[seg].k})})});
 const st=mapSt();
 const ul=(o,top)=>'<ul>'+(top?tpSort(Object.entries(o),top):Object.entries(o)).map(([k,v])=>`<li><div class="n" data-act="topic" data-p="${esc(v.path)}"><span>📒 ${esc(k)}</span><span class="cnt">${v.c}</span></div>${Object.keys(v.k).length?ul(v.k):''}</li>`).join('')+'</ul>';
 const order=SHELVES.map(d=>d.n).concat(Object.keys(root).filter(n=>!SHELVES.some(d=>d.n===n)));
 const totS=order.reduce((a,f)=>a+Object.keys(root[f].nb).length,0);
 const html=order.map(f=>{const v=root[f];const op=st.L.includes(f);const nbs=(()=>{const E=Object.entries(v.nb),O=(PREFS.nbOrder||{})[f];if(O&&O.length){const p=n=>{const k=O.indexOf(n);return k<0?1e4:k};return E.sort((a,b)=>p(a[0])-p(b[0])||b[1].c-a[1].c)}return E.sort((a,b)=>(b[1].c-a[1].c))})();const ns=nbs.length;
  const lockRow=f===VAULT_LIB?(VAULT.open?`<li><div class="n allnb" data-act="vault_lock"><span>🔓 الرفوف الخاصة مفتوحة · اضغط للإقفال</span></div></li>`:`<li><div class="n allnb" data-act="vault_open"><span>🔒 الرفوف الخاصة (${VAULT_SH.length}) · اضغط للفتح بالرمز</span>${VAULT.items.length?`<span class="cnt">${VAULT.items.length}</span>`:''}</div></li>`):'';
  const shelves=lockRow+nbs.filter(([nb])=>!(f===VAULT_LIB&&!VAULT.open&&VAULT_SH.includes(nb))).map(([nb,N])=>{const k=f+'|'+nb;const sub=Object.keys(N.k).length;const o2=st.o.includes(k);
   return `<li class="${N.c?'':'z'}"><div class="n nbk"><span class="nbl" data-act="${sub?'mtog':'nbgo'}" data-k="${esc(k)}" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}">${nb==='بلا رف'?'🗂️':shelfIc(f,nb)} ${esc(nb)}</span>${sub?`<span class="mini">${sub===1?'دفتر واحد':sub===2?'دفتران':sub<=10?sub+' دفاتر':sub+' دفتراً'}</span>`:''}<span class="cnt">${N.c}</span>${nb==='بلا رف'?'':`<button class="tg" data-act="newsub" data-f="${esc(f)}" data-n="${esc(nb)}" aria-label="مجلد فرعي جديد" title="مجلد فرعي جديد" style="font-size:18px;font-weight:700">＋</button>`}${sub?`<button class="tg ${o2?'op':''}" data-act="mtog" data-k="${esc(k)}" aria-label="${o2?'طيّ':'فتح'}">${ic('chev')}</button>`:`<button class="tg go" data-act="nbgo" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}" aria-label="عرض">${ic('chev')}</button>`}</div>
   ${sub&&o2?`<div class="subwrap"><div class="n allnb" data-act="nbgo" data-f="${esc(f)}" data-n="${nb==='بلا رف'?'':esc(nb)}"><span>📚 كل فوائد هذا الرف</span><span class="cnt">${N.c}</span></div>${ul(N.k,k)}</div>`:''}</li>`}).join('');
  return `<li class="card lib ${op?'open':''} ${v.c?'':'z'}"><div class="n lh" data-act="ltog" data-f="${esc(f)}"><i class="bar" style="background:${dcol(f)}"></i><span class="emo big">${libE(f)}</span><span class="lt"><b>${esc(f)}</b><small>${ns===1?'رف واحد':ns===2?'رفّان':ns<=10?ns+' رفوف':ns+' رفاً'} · ${v.c?fawaidN(v.c):'لا فوائد بعد'}</small></span><span class="cnt">${v.c}</span><span class="tg ${op?'op':''}">${ic('chev')}</span></div>
  ${op?`<ul class="shl">${v.c?`<li><div class="n allnb" data-act="domain" data-f="${esc(f)}"><span>📚 كل فوائد المكتبة</span><span class="cnt">${v.c}</span></div></li>`:''}${shelves}<li><div class="n allnb" data-act="newshelf" data-f="${esc(f)}"><span>＋ رف جديد</span></div></li></ul>`:''}</li>`}).join('');
 if(LED&&LED.k==='lib')return ledHTML();
 const mv=vwGet('box','map','tree'),hdr=`<div class="sec vwbar"><span>مكتباتك · ${order.length} مكتبة · ${totS} رفاً · ${fawaidN(S.items.length)}</span>${vwSeg('box',mv,{tree:['🌳','شجرة'],list:['☰','قائمة'],grid:['▦','مربعات']},'map')}</div>`;
 if(mv!=='tree'){const B=order.map(f=>{const v=root[f],ns=Object.keys(v.nb).length;return `<button class="box" data-act="domain" data-f="${esc(f)}" style="--lc:${dcol(f)}"><span class="bxe">${libE(f)}</span><span class="bxt"><b>${esc(f)}</b><small>${ns===1?'رف واحد':ns===2?'رفّان':ns<=10?ns+' رفوف':ns+' رفاً'} · ${v.c?fawaidN(v.c):'لا فوائد بعد'}</small>${(()=>{const t=bxSt(i=>i.field===f);return (t.last?`<small class="bxl">آخر إضافة ${relT(t.last)}</small>`:'')+(v.c?`<i class="bxp" style="--p:${t.pct}%" title="${t.pct}% موثّقة أو جاهزة"></i>`:'')})()}</span></button>`}).join('');
  return hdr+favBar()+`<div class="mapctl"><a data-act="newlib" style="font-weight:700">＋ مكتبة جديدة</a><a data-act="led_open" style="font-weight:700">✎ تعديل المكتبات</a></div><div class="spnote" style="margin:-4px 0 8px">أو اضغط ضغطة مطولة على أي مكتبة</div><div class="boxes ${mv} libboxes">${B}</div>`}
 return `${hdr}${favBar()}
 <div class="mapctl"><a data-act="newlib" style="font-weight:700">＋ مكتبة جديدة</a>${VAULT.open?'<a data-act="vault_lock" style="font-weight:700">🔒 أقفل الرفوف الخاصة</a>':''}<a data-act="led_open" style="font-weight:700">✎ تعديل المكتبات</a><a data-act="mall" data-v="1">فتح الكل</a><a data-act="mall" data-v="2">المكتبات فقط</a><a data-act="mall" data-v="0">طيّ الكل</a></div><ul class="tr">${html}</ul>`}
const ST_SECS=[
 ['sel','🎯','التحديد',()=>S.sel.size?`المحدد الآن: ${S.sel.size}`:'من المكتبة أو الأفكار أو المفضلة أو موضوع'],
 ['gen','✨','التوليد بالذكاء',()=>'كابشن، كاروسيل، نص ريل، مقال، مخطط محاضرة'],
 ['pub','📤','النشر',()=>'إنستغرام وإكس وقناة واتساب، وسجل ما نُشر'],
 ['exp','📄','التصدير',()=>'بطاقة صورة، Word، PDF، Markdown، JSON'],
 ['ref','📚','التوثيق والمراجع',()=>'النصوص مع مراجعها، أو قائمة المراجع وحدها'],
 ['pack','📦','حزم Claude',()=>'حزمة الأفكار وحزمة المحتوى لمشاريعك']];
function vStudio(){
 const sel=[...S.sel].map(id=>S.items.find(i=>i.id===id)).filter(Boolean);
 if(LAB_KEYS.includes(S.stSec))return vLab();
 if(S.stSec==='cont')return vCont();
 if(PL_SEC[S.stSec]){setTimeout(plImgs,50);return vPlat(PL_SEC[S.stSec])}
 const ideas=S.items.filter(i=>i.idea);const sec=ST_SECS.find(x=>x[0]===S.stSec);
 const bar=`<div class="card stbar"><b>المحدد: ${sel.length} ${sel.length===1?'فائدة':'فوائد'}</b><a data-act="st_sec" data-p="sel">${sel.length?'تغيير':'حدّد'}</a></div>`;
 if(!sec)return `${contHubCard()}${vwBar('معمل الأدوات','nav','st',VW_NAV,'list')}<div class="${navCls('st')}">${LAB_SECS.map(x=>`<button class="setrow" data-act="st_sec" data-p="${x[0]}"><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>
 <div class="sec"><span>الإخراج والمشاركة</span></div>${bar}
 <div class="${navCls('st')}">${ST_SECS.filter(x=>!['gen','pub'].includes(x[0])).map(x=>`<button class="setrow" data-act="st_sec" data-p="${x[0]}"><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`;
 const need=sel.length?'':`<div class="card muted" style="font-size:14px">حدّد فوائد أولاً من قسم «التحديد».</div>`;
 const head=`<div class="sthd"><button class="ib" data-act="st_sec" data-p="${['gen','pub'].includes(S.stSec)?'cont':''}">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>${S.stSec==='sel'?'':bar}`;
 let body='';
 if(S.stSec==='sel')body=`<div class="card"><div class="row" style="justify-content:space-between"><b>المحدد: ${sel.length} فائدة</b><a style="color:var(--primary);cursor:pointer" data-act="tolib">اختر من المكتبة</a></div>
 <label class="l">أو حدّد كل فوائد موضوع</label><select class="f" id="selTopic"><option value="">— اختر موضوعاً —</option>${topics().map(t=>`<option>${esc(t)}</option>`).join('')}</select>
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><span class="chip" data-act="selideas">كل خواطر المختبر (${ideas.length})</span><span class="chip" data-act="selfav">المفضلة</span><span class="chip" data-act="selclr">مسح التحديد</span></div></div>
 ${sel.length?`${vwBar('الفوائد المحددة','item','sel',Object.assign({rows:['≡','صفوف']},VW_ITEM),'rows')}${vwGet('item','sel','rows')!=='rows'?itemsView(sel.slice(0,40),'sel','rows'):sel.slice(0,40).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}${i.notebook?' › '+esc(i.notebook):''}</small></div><button class="ib" data-act="pick" data-id="${i.id}" title="إزالة">${ic('x')}</button></div>`).join('')}${sel.length>40?`<div class="muted" style="text-align:center;font-size:13px;margin-top:6px">و${sel.length-40} أخرى</div>`:''}`:''}`;
 else if(S.stSec==='gen')body=`<div class="card">${S.aiOn?`<div class="two"><div><label class="l" style="margin-top:0">النوع</label><select class="f" id="gKind"><option value="reel">نص ريل</option><option value="carousel">كاروسيل</option><option value="caption">كابشن</option><option value="essay">مقال قصير</option><option value="lecture">مخطط محاضرة</option></select></div></div>${genSel('g')}
 <label class="l">ملاحظة (اختياري)</label><input class="f" id="gNote" placeholder="مثال: وجّهه للأزواج الجدد">
 <div class="row" style="margin-top:12px"><button class="btn ai" data-act="g_run">${ic('spark')} ولّد</button><button class="btn g" data-act="g_idea">${ic('bulb')} قيّم كخواطر</button></div>`
 :`<div style="color:var(--muted);font-size:14px">يعمل التوليد بالذكاء بعد تسجيل الدخول وتفعيل مفتاح الذكاء في الإعدادات.</div>`}
 ${S.out?`<div class="out" id="out" style="margin-top:14px">${esc(S.out)}</div><div class="row" style="margin-top:10px"><button class="btn s" data-act="copyout">${ic('copy')} نسخ النتيجة</button></div>`:''}</div>`;
 else if(S.stSec==='pub'){body=pwStudioCard()+(cloud&&user?(sel.length?`<div class="card" style="padding:6px 14px">${sel.slice(0,30).map(i=>`<div class="srow"><div class="stx" data-act="open" data-id="${i.id}"><b>${esc(i.title||autoTitle(i.text))}</b><small>${esc(i.field)}</small></div><button class="btn s" style="flex:none;padding:7px 12px;font-size:13px" data-act="i_pub" data-id="${i.id}">${ic('share')} نشر</button></div>`).join('')}</div>`:need):`<div class="card muted">النشر يتطلب تسجيل الدخول.</div>`)+`<div class="sec"><span>سجل ما نُشر</span></div><div id="publog" class="card" style="padding:6px 14px"><div class="muted" style="font-size:14px;padding:8px 0">جارٍ التحميل…</div></div>`;
  setTimeout(pubLog,0)}
 else if(S.stSec==='exp')body=`${need}<div class="tool">
  <button data-act="x_card">${ic('img')}بطاقة صورة</button><button data-act="x_word">${ic('doc')}Word</button><button data-act="x_pdf">${ic('doc')}PDF</button>
  <button data-act="x_md">${ic('md')}Markdown</button><button data-act="x_copy">${ic('copy')}نسخ</button><button data-act="x_json">${ic('cloud')}JSON</button></div>`;
 else if(S.stSec==='ref')body=sel.length?`<div class="card"><div style="font-size:14px;line-height:1.9;color:var(--muted)">انسخ النصوص المحددة مع مراجعها، أو قائمة مراجعها وحدها مرتبة هجائياً بلا تكرار، بأسلوب: حاشية عربية، أو APA، أو Chicago، أو OSCOLA.</div><button class="btn s w" style="margin-top:12px" data-act="cp_many">${ic('copy')} نسخ التوثيق للمحدد (${sel.length})</button></div>`:need;
 else if(S.stSec==='pack')body=`<div class="tool" style="grid-template-columns:1fr 1fr"><button data-act="pack_idea">${ic('bulb')}حزمة مختبر الأفكار</button><button data-act="pack_content">${ic('spark')}حزمة المحتوى العربي</button></div>
 <div style="font-size:13px;color:var(--muted);margin-top:6px">تنسخ نصاً منسقاً جاهزاً تلصقه في مشروعك داخل Claude فتعمل عليه مهاراتك مباشرة.</div>`;
 return head+body}
async function pubLog(){const el=$('#publog');if(!el)return;if(!sb||!user){el.innerHTML='<div class="muted" style="font-size:14px;padding:8px 0">يتطلب تسجيل الدخول.</div>';return}
 try{const {data,error}=await sb.from('social_posts').select('item_id,platform,url,created_at').order('created_at',{ascending:false}).limit(20);if(error)throw error;const e2=$('#publog');if(!e2)return;
  e2.innerHTML=(data||[]).length?data.map(p=>{const i=S.items.find(x=>x.id===p.item_id);return `<div class="kv"><span>${p.platform==='x'?'إكس':p.platform==='wa'?'واتساب':'إنستغرام'} · ${new Date(p.created_at).toLocaleDateString('ar',{day:'numeric',month:'short'})} · ${esc(i?(i.title||autoTitle(i.text)):'فائدة')}</span><span>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">عرض ↗</a>`:''}</span></div>`}).join(''):'<div class="muted" style="font-size:14px;padding:8px 0">لم يُنشر شيء بعد.</div>'}catch(e){const e2=$('#publog');if(e2)e2.innerHTML='<div class="muted" style="font-size:14px;padding:8px 0">تعذّر تحميل السجل.</div>'}}

function chrome(){
 const dotc=!cloud?'off':cstat==='ok'?'':cstat==='err'?'err':'off';
 const titles={fin:'الإدارة المالية',uni:'الدراسة الجامعية',home:'معين المعرفة',lib:'فوائدي',map:'المكتبات',studio:'الاستوديو',review:'المراجعة',cal:'التقويم',learn:'التعلّم الذاتي',inbox:'الوارد'};
 const TT=sdTitle(titles),top=$('#top'),sig=S.tab+TT+(S.favV?'*':'')+'|'+(document.documentElement.dataset.skin||'')+(document.documentElement.dataset.edn||'');
 setTimeout(()=>{try{ntBadge()}catch(e){}},0);if(top.dataset.sig===sig&&top.querySelector('.wrap')){const d=top.querySelector('.dot');if(d)d.className='dot '+dotc}
 else{top.dataset.sig=sig;top.innerHTML=`<div class="wrap"><button class="ib" data-act="menu" aria-label="القائمة">${ic('menu')}</button><h1 class="brand ${S.tab==='home'?'bh':''} ${((S.tab==='lib'&&S.favV?'المفضلة':TT)||'').length>9?'lng':''}">${S.tab==='home'?QLOGO:''}${(S.tab==='lib'&&S.favV?'المفضلة':TT)||''}</h1>${document.documentElement.dataset.skin==='cosmos'?'':`<button class="ib" data-act="theme" aria-label="${document.documentElement.dataset.skin==='ed'?(edDark()?'الوضع النهاري':'الوضع الليلي'):'المظهر'}">${ic(document.documentElement.dataset.skin==='ed'&&edDark()?'sun':'moon')}</button>`}${S.tab==='home'?`<button class="ib nbell" data-act="ntc" aria-label="التنبيهات" title="التنبيهات">${ic('bell')}<i class="nb" hidden></i></button>`:''}${S.tab==='home'?'':`<button class="ib hb" data-act="go_home" aria-label="الرئيسية" title="الرئيسية">${ic('home')}</button>`}<button class="ib" data-act="qsearch" aria-label="بحث">${ic('search')}</button><button class="ib" data-act="settings" aria-label="الإعدادات">${ic('gear')}<span class="dot ${dotc}"></span></button></div>`}
 const t=(k,i,n)=>`<button class="tab ${(k==='cont'?sdIsCont():k==='studio'?(S.tab==='studio'&&!(tabsSel().includes('cont')&&sdIsCont())):S.tab===k)?'on':''}" data-act="tab" data-t="${k}">${ic(i)}<span>${n}</span></button>`;
 const TB=tabsSel().map(k=>t(k,PAGES[k][0],PAGES[k][1]));$('#tabs').innerHTML=TB[0]+TB[1]+`<button class="fab" data-act="new" aria-label="الالتقاط السريع">${ic('plus')}</button>`+TB[2]+TB[3];
}
function authView(){return `<div style="padding:30px 0 10px;text-align:center"><img class="alogo" src="logo-full.png" alt="يحيى الحربي"><div style="font-size:24px;font-weight:700;margin-top:6px">معين المعرفة</div><div style="color:var(--muted)">ومداد العقل</div></div>
 <div class="card"><label class="l" style="margin-top:0">البريد الإلكتروني</label><input id="a_email" class="f" type="email" dir="ltr" autocomplete="email" value="${esc((cachedUser()||{}).email||'')}">
 <label class="l">كلمة المرور</label><input id="a_pass" class="f" type="password" dir="ltr" autocomplete="current-password">
 <div class="row" style="margin-top:14px"><button class="btn" style="flex:1" data-act="login">دخول</button><button class="btn g" style="flex:1" data-act="signup">حساب جديد</button></div><div id="a_msg" style="display:none;margin-top:14px;padding:12px 14px;border:1px solid;border-radius:14px;font-size:14px;line-height:1.7"></div><div style="text-align:center;margin-top:12px"><a href="#" data-act="resend" style="color:var(--muted);font-size:13px">أعد إرسال رسالة التأكيد</a></div></div>
 <div style="text-align:center;font-size:13px;color:var(--muted)">فوائدك تُحفظ في حسابك الخاص ولا يراها أحد غيرك.</div>`}
let PGKEY=null,PULLED=false;
function render(){if(S.tab!=='home')HED=false;if(S.tab!=='lib')S.favV=false;if(LED&&!ledOn())LED=null;
 if(cloud&&!user){$('#top').innerHTML='';$('#tabs').innerHTML='';$('#app').innerHTML=authView();return}
 chrome();if(document.body.dataset.tab!==S.tab){const ap=$('#app');if(ap){ap.classList.remove('pgin');void ap.offsetWidth;ap.classList.add('pgin')}}document.body.dataset.tab=S.tab;
 const v=({fin:vFin,home:vHome,lib:vLib,map:vMap,studio:vStudio,review:vReview,cal:vCal,learn:vLearn,inbox:vInbox,uni:vUni,grow:vGrow,spr:vSpr,libd:vLibD}[S.tab]||vHome)();
 const keep=document.activeElement&&document.activeElement.id==='q';
 $('#app').innerHTML=v;hydrate($('#app'));{const k=[S.tab,S.fieldF,S.nbF,S.topicF,S.favV?1:0,S.inbox||'',S.lnSec||'',S.stSec||'',S.tab==='spr'?[S.spSec,S.qbk,S.qtp].join():''].join('|');if(k!==PGKEY){const ap=$('#app');if(PGKEY!==null){ap.classList.remove('pgin');void ap.offsetWidth;ap.classList.add('pgin')}PGKEY=k}}
 if(keep){const q=$('#q');q.focus();q.setSelectionRange(q.value.length,q.value.length)}
}
