/* نسخ المرفقات احتياطياً إلى درايف (v2.33)
   يقرأ ملفات المستخدم من مخزن Supabase (media/<uid>/…)، وينسخها إلى درايف: «معين المعرفة ← نسخة الملفات».
   كل مرة يضيف الجديد فقط، بسجل «سجل النسخ.json» داخل المجلد نفسه (فيعمل من أي جهاز).
   ملفات الرفوف الخاصة لا تُنسخ إلا والرفوف مفتوحة، وتذهب إلى مجلد مستقل. */
const FB={run:false,stop:false,done:0,skip:0,fail:0,total:0,bytes:0,list:null,man:null,manId:'',root:'',sub:{},msg:'',last:+localStorage.getItem('fb_last')||0,err:''};
const FB_SUB={an:'صور الفوائد',en:'صور الفوائد',bk:'أغلفة الكتب',inv:'الفواتير',vault:'الرفوف الخاصة',other:'ملفات أخرى'};
async function fbListAll(){const out=[];const walk=async(dir)=>{for(let off=0;;off+=1000){const {data,error}=await sb.storage.from('media').list(dir,{limit:1000,offset:off,sortBy:{column:'name',order:'asc'}});if(error)throw error;const L=data||[];
  for(const f of L){if(f.id===null||!f.metadata){if(f.name&&f.name!=='.emptyFolderPlaceholder')await walk(dir+'/'+f.name)}else if(f.name!=='.emptyFolderPlaceholder')out.push({p:dir+'/'+f.name,n:f.name,sz:+(f.metadata.size||0),mt:f.metadata.mimetype||''})}
  if(L.length<1000)break}};await walk(user.id);return out}
/* أي الملفات تتبع الرفوف الخاصة */
function fbVaultPaths(){const s=new Set();const add=i=>(i.media||[]).forEach(m=>{const p=m&&(m.path||m.p||m.key);if(p)s.add(p)});(VAULT.items||[]).forEach(add);S.items.filter(i=>isVault(i)).forEach(add);return s}
function fbKind(f,V){if(V.has(f.p))return 'vault';if(f.p.split('/').length>2&&/^inv/.test(f.p.split('/')[1]))return 'inv';const pre=(f.n.match(/^([a-z]+)-/)||[])[1];return FB_SUB[pre]?pre:'other'}
async function fbManLoad(){const top=await dFolder();FB.root=await dMkdir('نسخة الملفات',top);
 const ex=await dFind(`name='سجل النسخ.json' and '${FB.root}' in parents and trashed=false`);FB.man={};FB.manId=ex.length?ex[0].id:'';
 if(FB.manId){try{const r=await fetch(DF+'/'+FB.manId+'?alt=media',{headers:dh()});if(r.ok)FB.man=await r.json()}catch(e){FB.man={}}}
 try{const c=JSON.parse(localStorage.getItem('fb_man')||'{}');for(const k in c)if(!FB.man[k])FB.man[k]=c[k]}catch(e){}}
async function fbManSave(){const body=JSON.stringify(FB.man);try{localStorage.setItem('fb_man',body)}catch(e){}
 if(FB.manId){await fetch('https://www.googleapis.com/upload/drive/v3/files/'+FB.manId+'?uploadType=media',{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body});return}
 const j=await dUpload(new Blob([body],{type:'application/json'}),'سجل النسخ.json',FB.root);FB.manId=j.id}
async function fbSub(k){if(FB.sub[k])return FB.sub[k];FB.sub[k]=await dMkdir(FB_SUB[k],FB.root);return FB.sub[k]}
async function fbScan(){FB.list=await fbListAll();const V=fbVaultPaths();FB.list.forEach(f=>f.k=fbKind(f,V));return FB.list}
const fbPending=()=>(FB.list||[]).filter(f=>!(FB.man||{})[f.p]&&(f.k!=='vault'||VAULT.open));
async function fbRun(quiet,max){if(FB.run||!cloud||!user)return;FB.run=true;FB.stop=false;FB.err='';FB.done=0;FB.fail=0;FB.bytes=0;FB.msg='يتهيأ…';fbPaint();
 try{await dAuth();await fbManLoad();FB.msg='يحصي الملفات…';fbPaint();await fbScan();
  let P=fbPending();if(max)P=P.slice(0,max);FB.total=P.length;FB.skip=(FB.list||[]).filter(f=>f.k==='vault'&&!VAULT.open&&!(FB.man||{})[f.p]).length;
  if(!P.length){FB.msg='';FB.last=Date.now();localStorage.setItem('fb_last',String(FB.last));fbLastSet();if(!quiet)toast('✓ الملفات كلها منسوخة في درايف');return}
  let i=0,since=0;const work=async()=>{while(i<P.length&&!FB.stop){const f=P[i++];try{
    const {data:blob,error}=await sb.storage.from('media').download(f.p);if(error)throw error;
    const parent=await fbSub(f.k);const j=await dUpload(blob,f.n,parent);FB.man[f.p]={id:j.id,sz:f.sz,at:Date.now()};FB.done++;FB.bytes+=f.sz;since++}
   catch(e){FB.fail++;if(/انتهت جلسة|401/.test(String(e.message||e))){FB.stop=true;FB.err='انتهت جلسة درايف. اضغط «تابع النسخ» لإكماله.'}}
   if(since>=40){since=0;try{await fbManSave()}catch(e){}}fbPaint()}};
  await Promise.all([work(),work(),work()]);await fbManSave();
  if(!FB.stop||FB.err===''){FB.last=Date.now();localStorage.setItem('fb_last',String(FB.last));fbLastSet()}
  if(!quiet)toast(FB.stop&&!FB.err?'أوقفتَ النسخ، ويكمل من حيث توقف':FB.fail?`نُسخ ${FB.done}، وتعذّر ${FB.fail}`:`✓ نُسخ ${FB.done} ملفاً إلى درايف`)}
 catch(e){FB.err=String(e.message||e);if(!quiet)toast('تعذّر النسخ: '+FB.err)}
 finally{FB.run=false;FB.msg='';fbPaint()}}
function fbCard(){const st=FB.last?'آخر نسخ: '+new Date(FB.last).toLocaleString('ar-AE',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}):'لم تُنسخ المرفقات بعد';
 const n=Object.keys(FB.man||JSON.parse(localStorage.getItem('fb_man')||'{}')).length,pend=FB.list?fbPending().length:null;
 const prog=FB.run?`<div class="labp"><span>${FB.msg||`ينسخ ${FB.done} من ${FB.total} · ${fmtMB(FB.bytes)}${FB.fail?' · تعذّر '+FB.fail:''}`}</span><i style="width:${FB.total?FB.done*100/FB.total:3}%"></i></div><button class="btn g w" style="margin-top:8px" data-act="fb_stop">⏸ أوقف مؤقتاً</button>`:'';
 return `<div class="psec pa" id="fbcard"><b>🖼 نسخة المرفقات</b><small>الصور والتسجيلات وأغلفة الكتب والفواتير. كبيرة، فتُنسخ كلها مرة، ثم يُضاف الجديد فقط. وزرّها يحفظ نسخة البيانات أولاً، فتحمي الشقّين بضغطة واحدة.</small>
 <div class="kv"><span>${esc(st)}</span><span>${n?n+' مرفقاً منسوخاً':''}</span></div>${pend!=null&&!FB.run?`<div class="kv"><span>ينتظر النسخ</span><span>${pend} مرفقاً</span></div>`:''}${FB.skip&&!VAULT.open?`<div class="spnote">${FB.skip} مرفقاً في الرفوف الخاصة لا يُنسخ إلا وهي مفتوحة.</div>`:''}
 ${fbRemRow()}
 ${FB.err?`<div class="spnote" style="color:#EF4444">${esc(FB.err)}</div>`:''}${prog}
 ${FB.run?'':`<button class="btn w" style="margin-top:8px" data-act="fb_go">${FB.err&&/جلسة/.test(FB.err)?'تابع النسخ':n?'🛡 احفظ البيانات وانسخ المرفقات الجديدة':'🛡 احفظ البيانات وابدأ نسخ المرفقات'}</button>`}
 ${fzRow()} ${n?'':'<p class="spnote">أبقِ التطبيق مفتوحاً أثناء النسخ الأول (قرابة 1,750 مرفقاً). وإن أُغلق أكمل من حيث توقف.</p>'}</div>`}
/* بطاقة واحدة لحماية البيانات (v2.35): البيانات والمرفقات في مربع واحد، والفرق بينهما في شرح مطوي */
function snapLastTxt(){const t=+localStorage.getItem('snap_last')||0;return t?'آخر نسخة مؤرخة: '+new Date(t).toLocaleString('ar-AE',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}):'لا نسخة مؤرخة بعد'}
function protectCard(){const g=!!CFG.GOOGLE_CLIENT_ID;
 return `<div class="card" id="pcard"><b>🛡 حماية بياناتك</b><div class="spnote" style="margin-top:2px">شقّان تحتاجهما معاً: 📄 البيانات (ما كتبته) و🖼 المرفقات (ما أرفقته).</div>
 <details class="pdif"><summary>ما الفرق بينهما؟</summary><div>
  <p><b>📄 نسخة البيانات</b> فيها نصوص فوائدك وعناوينها وتوثيقها وتصنيفها، والإعدادات، وبيانات الدراسة والرسالة و«النمو الشخصي». حجمها صغير، وتُحفظ تلقائياً أثناء استعمالك، ومنها تسترجع بتواريخها.</p>
  <p><b>🖼 نسخة المرفقات</b> فيها الصور والتسجيلات نفسها، وأغلفة الكتب، وصور الفواتير. حجمها كبير، وتُحفظ في درايف ملفاتٍ تفتحها مباشرة.</p>
  <p>بعبارة أخرى: الأولى فيها الفائدة ومكان صورتها، والثانية فيها الصورة نفسها.</p></div></details>
 <div class="psec pd"><b>📄 نسخة البيانات</b><small>الفوائد بنصوصها وتصنيفها، والإعدادات، وبيانات الدراسة والنمو الشخصي. صغيرة، وتُحفظ تلقائياً.</small>
  <div id="drvst" class="kv"><span>${g?driveStatus():'يتطلب ضبط معرّف Google في config.js'}</span></div>
  <div class="kv"><span id="snaplt">${esc(snapLastTxt())}</span><span>يومية لآخر شهر، وشهرية دائمة</span></div>
  <button class="btn w" style="margin-top:8px" data-act="drive" ${g?'':'disabled'}>📄 احفظ نسخة البيانات الآن</button></div>
 ${fbCard()}
 <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn g" data-act="rs_open">⏪ استرجاع واستيراد</button><button class="btn g" data-act="x_json_all">تصدير الكل</button></div>
 <input type="file" id="impf" accept=".json" style="display:none"></div>`}
function fbPaint(){const c=$('#fbcard');if(c)c.outerHTML=fbCard()}
/* زر المرفقات يحفظ نسخة البيانات أولاً (v2.35): ضغطة واحدة تحمي الشقّين */
async function fbBoth(){if(FB.run)return;try{await dAuth()}catch(e){toast('تعذّر الربط بدرايف: '+(e.message||e));return}
 FB.msg='📄 يحفظ نسخة البيانات أولاً…';FB.run=true;fbPaint();
 try{await driveBackup(false);if(Date.now()-(+localStorage.getItem('snap_last')||0)>120e3)await snapSave()}catch(e){console.error(e);toast('تعذّرت نسخة البيانات، وتُنسخ المرفقات')}
 FB.run=false;FB.msg='';try{const e=$('#drvst');if(e)e.textContent=driveStatus()}catch(e){}fbPaint();return fbRun(false)}
Object.assign(A,{fb_go:()=>fbBoth(),fb_stop:()=>{FB.stop=true;FB.msg='يوقف بعد الملفات الجارية…';fbPaint()}});
/* يكمل تلقائياً متى كان درايف مربوطاً في الجلسة: حتى 60 ملفاً في كل مرة */
{const _da=driveAuto;driveAuto=function(){_da();try{if(dReady()&&+localStorage.getItem('fb_last')&&!FB.run)setTimeout(()=>fbRun(true,60),8000)}catch(e){}}}

/* إجراء تفريغ الملاحظة الصوتية (الدالة في 05) */
A.qn_tx=async d=>{if(d.cls)closeSheet();const ok=await qnTx(d.id);if(ok&&d.cls)setTimeout(()=>{try{sheetCls(d.id)}catch(e){}},1800)};

/* تذكير أسبوعي بالنسخ (v2.34): إذن جوجل في تطبيق الويب مؤقت ولا يتجدد دون ضغطة،
   فيصل إشعار في اليوم المختار إن مضى أسبوع على آخر نسخ، ويفتح بطاقة النسخ مباشرة. */
const FB_DAYS=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function fbRem(){PREFS.fbRem=PREFS.fbRem||{};const R=PREFS.fbRem;if(!('on' in R))R.on=true;if(!('day' in R))R.day=6;if(!('h' in R))R.h=10;return R}
function fbLastAll(){return Math.max(+localStorage.getItem('fb_last')||0,+PREFS.fbLast||0,FB.last||0)}
function fbLastSet(){try{PREFS.fbLast=FB.last;prefsSave()}catch(e){}}
function fbRemRow(){const R=fbRem();return `<div class="kv" style="margin-top:6px"><label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="fb_rem" ${R.on?'checked':''} > 🔔 ذكّرني كل أسبوع</label><select id="fb_rd" class="f" style="width:auto;padding:6px 10px">${FB_DAYS.map((d,i)=>`<option value="${i}" ${+R.day===i?'selected':''}>${d}</option>`).join('')}</select></div>${R.on?`<div class="spnote" style="margin-top:2px">يصلك إشعار يوم ${FB_DAYS[+R.day]} الساعة ${R.h} صباحاً إن مضى أسبوع على آخر نسخ، فتضغطه ثم زر المرفقات، فتُحفظ البيانات ويُنسخ الجديد.</div>`:''}`}
function fbPush(out,now){try{const R=fbRem();if(!R.on)return;const last=fbLastAll(),from=Math.max(now,last?last+6*DAY:now);
 for(let i=0;i<14;i++){const t=from+i*DAY;if(new Date(t).getDay()!==+R.day)continue;const at=pushAt(t,+R.h||10);if(at<now-600e3||(last&&at<last+6*DAY))continue;
  out.push({k:'c:fb:'+ymd(at),cat:'imp',at,exp:at+2*DAY,t:'📎 حان نسخ ملفاتك إلى درايف',b:last?'مضى أسبوع على آخر نسخ. اضغط هنا ثم «احفظ البيانات وانسخ المرفقات الجديدة».':'لم تُنسخ ملفاتك إلى درايف بعد. اضغط هنا لتبدأ.',u:'/?go=fb'});break}}catch(e){}}
{const _gp=growPush;growPush=function(out,now){_gp(out,now);fbPush(out,now)}}
{const _pg=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}
 if(g==='fb'){try{sheetSettings('data');setTimeout(()=>{const c=$('#fbcard');if(c)c.scrollIntoView({block:'center',behavior:'smooth'})},250)}catch(e){}return}return _pg(u)}}
document.addEventListener('change',e=>{const id=e.target&&e.target.id;if(id==='fb_rem'||id==='fb_rd')A.fb_rem()});
Object.assign(A,{fb_rem:()=>{const R=fbRem(),c=$('#fb_rem'),d=$('#fb_rd');if(c)R.on=c.checked;if(d)R.day=+d.value;prefsSave();fbPaint();toast(R.on?'✓ سيصلك التذكير يوم '+FB_DAYS[R.day]:'أُوقف تذكير النسخ')}});
