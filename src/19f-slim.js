/* ---------- تخفيف صور المرفقات (v2.39) ----------
   لا تُضغط صورة إلا إن كانت نسختها الأصلية في درايف بالحجم نفسه، فيبقى الأصل كاملاً هناك
   وتُستبدل في المخزن نسخة أخف بالمسار نفسه، فلا يتغير شيء في الفوائد. */
const FZ_MIN=300e3,FZ_PX=1600,FZ_Q=.8;
const fzCands=()=>(FB.list||[]).filter(f=>/\.jpe?g$/i.test(f.n)&&f.sz>FZ_MIN&&(f.k!=='vault'||VAULT.open)).filter(f=>{const m=(FB.man||{})[f.p];return m&&m.id&&!m.cz&&m.sz===f.sz});
async function fzShrink(blob){const b=await createImageBitmap(blob);const k=Math.min(1,FZ_PX/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);b.close&&b.close();return await new Promise(r=>c.toBlob(r,'image/jpeg',FZ_Q))}
async function fzDriveOk(id,sz){const r=await fetch(DF+'/'+id+'?fields=size,trashed',{headers:dh()});if(r.status===401)throw new Error('انتهت جلسة درايف');if(!r.ok)return false;const j=await r.json();return !j.trashed&&+j.size===sz}
async function fzRun(){if(FB.run||!cloud||!user)return;FB.run=true;FB.stop=false;FB.err='';FB.done=0;FB.fail=0;FB.bytes=0;FB.total=0;FB.msg='يتهيأ…';fbPaint();let saved=0,did=0,keep=0;
 try{await dAuth();await fbManLoad();FB.msg='يبحث عن الصور الكبيرة المنسوخة…';fbPaint();await fbScan();const P=fzCands();
  if(!P.length){toast(fbPending().length?'لا صور كبيرة جاهزة للتخفيف بعد. أكمل نسخ المرفقات أولاً':'✓ لا صور كبيرة تحتاج تخفيفاً');return}
  const tot=P.reduce((a,f)=>a+f.sz,0);
  if(!confirm(`سيُخفَّف ${P.length} صورة كبيرة (${fmtMB(tot)}) في مخزن التطبيق، بتصغيرها إلى ${FZ_PX} بكسل.\n\nالأصل الكامل لكل صورة محفوظ في درايف (تأكدت من حجمه قبل التخفيف)، ولا يتغير شيء في فوائدك.\n\nهل أبدأ؟`))return;
  FB.total=P.length;let i=0,since=0;const work=async()=>{while(i<P.length&&!FB.stop){const f=P[i++],m=FB.man[f.p];try{
    if(!(await fzDriveOk(m.id,m.sz))){FB.fail++;continue}
    const {data:blob,error}=await sb.storage.from('media').download(f.p);if(error)throw error;const nb=await fzShrink(blob);
    if(nb&&nb.size<f.sz*.85){const {error:e2}=await sb.storage.from('media').update(f.p,nb,{contentType:'image/jpeg',upsert:true,cacheControl:'3600'});if(e2)throw e2;m.cz=nb.size;saved+=f.sz-nb.size;did++}else{m.cz=f.sz;keep++}
    FB.done++;since++}catch(e){FB.fail++;if(/انتهت جلسة|401/.test(String(e.message||e))){FB.stop=true;FB.err='انتهت جلسة درايف. اضغط «خفّف الصور» لإكماله.'}}
   FB.msg=`يخفّف ${FB.done} من ${FB.total} · وفّر ${fmtMB(saved)}${FB.fail?' · تخطّى '+FB.fail:''}`;if(since>=30){since=0;try{await fbManSave()}catch(e){}}fbPaint()}};
  await Promise.all([work(),work()]);await fbManSave();try{localStorage.setItem('fz_saved',String((+localStorage.getItem('fz_saved')||0)+saved))}catch(e){}
  if(USAGE)USAGE.t=0;
  toast(FB.stop&&!FB.err?`أوقفتَ التخفيف، ووفّر ${fmtMB(saved)}`:`✓ خُفّفت ${did} صورة ووفّرت ${fmtMB(saved)}${keep?` · ${keep} لا تحتاج`:''}${FB.fail?` · تخطّى ${FB.fail}`:''}`)}
 catch(e){FB.err=String(e.message||e);toast('تعذّر التخفيف: '+FB.err)}
 finally{FB.run=false;FB.msg='';fbPaint()}}
function fzRow(){const n=Object.keys(FB.man||{}).length;if(!n||FB.run)return '';const sv=+localStorage.getItem('fz_saved')||0;
 return `<div class="fzr"><button class="btn g w" data-act="fz_go">🗜 خفّف الصور الكبيرة في المخزن</button><p class="spnote">يصغّر الصور التي تتجاوز 300 كيلوبايت ونُسخ أصلها إلى درايف، فيقل استهلاك المرفقات من حد الخطة.${sv?' وفّر حتى الآن '+fmtMB(sv)+'.':''}</p></div>`}
Object.assign(A,{fz_go:()=>fzRun()});
