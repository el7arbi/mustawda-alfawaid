/* ——— الدورات من درايف (3.18، طلب يحيى 30 ديسمبر 2026) ———
   ١) مجلد في درايف يصير برنامجاً: مقاطعه حلقات مرتبة، ومجلداته الفرعية وحدات. والمجلد الذي فيه عدة دورات يُضاف دفعة واحدة، دورة لكل مجلد.
   ٢) المقطع يُشغَّل داخل التطبيق ويُستأنف من موضعه، بلا نسخة ثانية ولا رفع: يُقرأ من درايف الجزء المطلوب وحده.
      - الطريق الأول: مشغّل المتصفح نفسه عبر عامل الخدمة (sw.js، والعنوان ./drv/<المعرّف>).
      - الطريق الثاني، حين لا يقرأ المتصفح الصيغة (MKV على الآيفون): يُبدَّل غلاف المقطع إلى MP4 أثناء المشاهدة بلا إعادة ترميز (lib/mediabunny-lite.mjs)، ويُمرَّر إلى المشغّل بـMediaSource، وعلى الآيفون بـManagedMediaSource (iOS 17.1 فأحدث).
      - وإن تعذّر الطريقان: رسالة بالسبب، وزر يفتح المقطع في درايف.
   لا يُكتب في درايف شيء من هذا الملف، ولا تُحفظ أسماء المجلدات إلا في بيانات يحيى. */
const lpDrvFile=u=>{const m=String(u||'').match(/drive\.google\.com\/(?:file\/d\/|open\?(?:.*&)?id=|uc\?(?:.*&)?id=)([\w-]{10,})/);return m?m[1]:''};
const lpDrvFolder=u=>{const m=String(u||'').match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?(?:mobile\/)?folders\/([\w-]{8,})/);return m?m[1]:''};
const dvUrl=id=>'https://drive.google.com/file/d/'+id+'/view',dvDir=id=>'https://drive.google.com/drive/folders/'+id;
const dvClip=(n,acc)=>lpCn(n,acc?'مقطعاً واحداً':'مقطع واحد',acc?'مقطعين':'مقطعان','مقاطع','مقطعاً');
const dvCrs=(n,acc)=>lpCn(n,acc?'دورة واحدة':'دورة واحدة',acc?'دورتين':'دورتان','دورات','دورة');
const dvSz=n=>{n=+n||0;const f=(v,u)=>(v>=100||Math.abs(v-Math.round(v))<.05?Math.round(v):v.toFixed(1))+' '+u;return n>=1099511627776?f(n/1099511627776,'ت.ب'):n>=1073741824?f(n/1073741824,'غ.ب'):f(Math.max(n/1048576,.1),'م.ب')};
const DV_F='application/vnd.google-apps.folder',DV_S='application/vnd.google-apps.shortcut';
const dvIsM=t=>/^(video|audio)\//.test(t||'');

/* ═══ المشغّل ═══ */
const DV={v:null,pid:'',n:0,id:'',f:null,ses:null,way:'',on:0,mv:0,err:'',rate:1,sv:0,try1:0};
async function dvMeta(id){const q=async i=>{const r=await fetch(DF+'/'+encodeURIComponent(i)+'?supportsAllDrives=true&fields='+encodeURIComponent('id,name,size,mimeType,trashed,shortcutDetails,capabilities(canDownload),videoMediaMetadata(durationMillis)'),{headers:dh()});if(r.status===401){DRV.tok=null;throw new Error('AUTH')}if(r.status===404)throw new Error('لم أجد المقطع في درايف. قد يكون نُقل إلى السلة، أو أُلغيت مشاركته معك');if(!r.ok)throw new Error('درايف '+r.status);return r.json()};
 let f=await q(id);if(f.mimeType===DV_S&&f.shortcutDetails)f=await q(f.shortcutDetails.targetId);if(f.capabilities&&f.capabilities.canDownload===false)throw new Error('صاحب المقطع يمنع تنزيله، فلا يُشغَّل إلا داخل درايف');f.size=+f.size||0;
 if(/\.mkv$/i.test(f.name||''))f.mimeType='video/x-matroska';return f}
const dvExt=f=>((String((f||{}).name||'').match(/\.([a-z0-9]{2,4})$/i)||[])[1]||String((f||{}).mimeType||'').split('/')[1]||'').toUpperCase();
/* هل يقرأ المتصفح الصيغة بنفسه؟ */
function dvNative(f){if(DV.force)return DV.force==='native';if(!(navigator.serviceWorker&&navigator.serviceWorker.controller))return false;const v=document.createElement(/^audio/.test(f.mimeType)?'audio':'video');if(/matroska/.test(f.mimeType))return !!(v.canPlayType('video/x-matroska; codecs="avc1.64001f, mp4a.40.2"')||v.canPlayType('video/x-matroska'));return true}
function dvStop(){const v=DV.v;if(DV.ses){try{DV.ses.stop()}catch(e){}}DV.ses=null;DV.v=null;DV.on=0;if(v){v._dead=1;try{v.pause();const u=v.src;v.removeAttribute('src');v.load();if(/^blob:/.test(u))URL.revokeObjectURL(u)}catch(e){}}DV.pid='';DV.n=0;DV.id='';DV.f=null;DV.err='';DV.busy=0;DV.try1=0}
const dvCurE=()=>{const p=DV.pid&&lpGet(DV.pid);return p?lpEps(p).find(x=>+x.n===+DV.n):null};
function dvBox(h,cls){const b=$('#lp_dv');if(b){b.className='lpdv '+(cls||'');b.innerHTML=h}return b}
const dvOpenL=(t)=>`<a class="lnk" href="${esc(dvUrl(DV.id))}" target="_blank" rel="noopener">${t||'↗ افتح في درايف'}</a>`;
function dvIdle(e){const at=e&&e.st!=='done'&&e.at||0;dvBox(`<button type="button" class="dvgo" data-act="dv_play"><i>▶</i><span><b>${at?'تابع من <bdi dir="ltr">'+lpT(at)+'</bdi>':'شغّل المقطع هنا'}</b><small>من درايف مباشرة${dReady()?'':' · يُربط درايف أولاً'}</small></span></button><div class="dvft">${dvOpenL()}</div>`)}
function dvWait(t){dvBox(`<div class="dvmsg"><span class="elbsp"></span>${esc(t)}</div>`)}
function dvFail(t,auth){DV.err=t;dvBox(`<div class="dvmsg er"><b>${auth?'انتهت جلسة درايف':'تعذّر تشغيل المقطع هنا'}</b><small>${esc(auth?'الربط يُطلب من جديد كل ساعة تقريباً. اضغط الزر، ويكمل المقطع من موضعه.':t)}</small></div><div class="dvft"><button type="button" class="btn ${auth?'':'g'}" data-act="dv_play">${auth?'▶ اربط وأكمل':'↻ أعد المحاولة'}</button>${dvOpenL()}</div>`)}
/* شريط التحكم أسفل المقطع */
function dvBar(){const f=DV.f||{};return `<div class="dvbar"><button type="button" class="chip" data-act="dv_jmp" data-s="-15" aria-label="ارجع 15 ثانية"><bdi dir="ltr">−15</bdi> ث</button><button type="button" class="chip" data-act="dv_jmp" data-s="30" aria-label="تقدّم 30 ثانية"><bdi dir="ltr">+30</bdi> ث</button><button type="button" class="chip" data-act="dv_rate" id="dv_rt">السرعة <bdi dir="ltr">${DV.rate}×</bdi></button>${dvOpenL('↗ درايف')}</div><small class="muted dvinf">${esc(dvExt(f))}${f.size?' · '+dvSz(f.size):''}<span id="dv_note"></span></small>`}
function dvNote(t){const n=$('#dv_note');if(n)n.textContent=t?' · '+t:''}
function dvPut(load){const vd=DV.v.tagName==='VIDEO',b=dvBox(`<div class="${vd?'dvv':'dva'}">${load?`<div class="dvld"><span class="elbsp"></span><span id="dv_ld">${esc(load)}</span></div>`:''}</div>${dvBar()}`,'on');if(b)b.firstElementChild.prepend(DV.v)}
function dvLoaded(){const o=document.querySelector('#lp_dv .dvld');if(o)o.remove()}
/* تُستدعى بعد كل رسم لنافذة الحلقة. إن كان المقطع نفسه يعمل أُعيد عنصره كما هو، فلا ينقطع عند حفظ نقطة */
function dvMount(p,e,gd,auto){LPP={kind:'au',pid:p.id,n:e.n};if(DV.v&&DV.pid===p.id&&+DV.n===+e.n&&DV.id===gd){const was=DV.on;DV.mv=Date.now();dvPut(DV.v.readyState<2?'يجهّز المقطع…':'');if(was)DV.v.play().catch(()=>{});return}
 dvStop();DV.pid=p.id;DV.n=e.n;DV.id=gd;dvIdle(e);if(auto&&dReady())dvPlay()}
async function dvPlay(at){if(DV.busy)return;const id=DV.id,key=DV.pid+':'+DV.n;if(!id)return;DV.busy=1;const mine=()=>DV.id===id&&DV.pid+':'+DV.n===key&&!!$('#lp_dv');
 try{if(!dReady()||DRV.exp-Date.now()<10*60e3){dvWait('يربط درايف…');if(dReady())DRV.exp=0;await dAuth()}if(!mine())return;dvWait('يفتح المقطع…');
  DV.f=DV.f||await dvMeta(id);if(!mine())return;const e=dvCurE();if(at==null)at=e&&e.st!=='done'&&e.at||0;await dvStart(at,dvNative(DV.f)&&DV.try1<1?'native':/^audio/.test(DV.f.mimeType)?'blob':'mse',mine)}
 catch(x){if(mine()){const m=String(x&&x.message||x);if(m==='AUTH'||!dReady())dvFail('',1);else dvFail(m)}}
 finally{if(DV.id===id)DV.busy=0}}
async function dvStart(at,way,mine){const f=DV.f,au=/^audio/.test(f.mimeType);if(DV.ses){DV.ses.stop();DV.ses=null}if(DV.v){DV.v._dead=1;try{DV.v.pause();DV.v.removeAttribute('src');DV.v.load()}catch(e){}}
 const v=document.createElement(au?'audio':'video');v.id='lp_au';v.controls=true;v.preload='metadata';v.setAttribute('playsinline','');if(au)v.className='lpau';DV.v=v;DV.way=way;DV.on=0;dvWire(v,at);dvPut(way==='blob'?'ينزّل المقطع الصوتي ('+dvSz(f.size)+')…':'يجهّز المقطع…');
 if(way==='native')v.src='./drv/'+encodeURIComponent(f.id)+'?s='+f.size+'&m='+encodeURIComponent(f.mimeType);
 else if(way==='blob'){if(f.size>250*1048576)throw new Error('الملف الصوتي كبير، وهذا المتصفح لا يقرؤه مباشرة من درايف');const r=await fetch(DF+'/'+f.id+'?alt=media&supportsAllDrives=true',{headers:dh()});if(r.status===401)throw new Error('AUTH');if(!r.ok)throw new Error('درايف '+r.status);const b=await r.blob();if(!mine())return;v.src=URL.createObjectURL(new Blob([b],{type:f.mimeType}))}
 else{DV.ses=await dvMse(v,f,at);if(!mine()||v._dead){return}}
 v.playbackRate=v.defaultPlaybackRate=DV.rate;v.play().catch(()=>{})}
function dvWire(v,at){const dead=()=>v._dead||DV.v!==v;
 v.addEventListener('loadedmetadata',()=>{if(dead())return;if(at>1&&DV.way!=='mse'&&at<(v.duration||1e9)-3)try{v.currentTime=at}catch(e){}v.playbackRate=DV.rate},{once:true});
 ['loadeddata','playing'].forEach(k=>v.addEventListener(k,()=>{if(!dead())dvLoaded()}));
 v.addEventListener('playing',()=>{if(dead())return;DV.on=1;if(DV.way==='native'&&v.tagName==='VIDEO')setTimeout(()=>{if(dead()||v.paused)return;if(!v.videoWidth)dvAlt();else if(v.webkitAudioDecodedByteCount===0&&v.webkitVideoDecodedByteCount>0&&v.currentTime>1&&!v.muted)dvNote('قد يكون بلا صوت هنا، لأن المتصفح لا يقرأ نوع صوته')},4000)});
 v.addEventListener('pause',()=>{if(dead()||Date.now()-DV.mv<700)return;DV.on=0;if(!v.ended)lpAutoPos(DV.pid,DV.n)});
 v.addEventListener('timeupdate',()=>{if(dead()||Date.now()-DV.sv<60e3)return;if(DV.sv)lpAutoPos(DV.pid,DV.n);DV.sv=Date.now()});
 v.addEventListener('ended',()=>{if(dead())return;DV.on=0;if(typeof lpEnded==='function')lpEnded(DV.pid,DV.n)});
 v.addEventListener('error',()=>{if(dead())return;dvAlt()})}
/* تعذّر الطريق الحالي: جلسة منتهية، أو صيغة لا يقرؤها المتصفح فيُجرَّب الطريق الثاني */
function dvAlt(){const v=DV.v,at=v&&v.currentTime>1?v.currentTime:null;if(!dReady()||DV.busy===0&&DV.err==='AUTH'){dvFail('',1);DV.at=at;return}
 if(DV.way==='native'){DV.try1=1;const e=dvCurE();if(DV.busy){setTimeout(()=>{if(DV.v===v)dvPlay(at==null?undefined:at)},300);return}dvPlay(at==null?(e&&e.st!=='done'&&e.at||0):at);return}
 dvFail('هذا الجهاز لم يستطع قراءة المقطع. افتحه في درايف')}
function dvAuthLost(){DV.at=DV.v?DV.v.currentTime:null;if(DV.v)DV.v.pause();lpAutoPos(DV.pid,DV.n);dvFail('',1)}

/* ═══ تبديل الغلاف أثناء المشاهدة ═══ */
const DV_AC={ac3:'AC-3',eac3:'E-AC-3',dts:'DTS',vorbis:'Vorbis',opus:'Opus',flac:'FLAC',mp3:'MP3'};
let DV_LIB=null;const dvLib=()=>DV_LIB||(DV_LIB=import(new URL('./lib/mediabunny-lite.mjs',location.href).href).catch(e=>{DV_LIB=null;throw new Error('تعذّر تحميل أداة التشغيل. تأكد من الإنترنت')}));
async function dvRead(id,a,b){let er;for(let i=0;i<4;i++){if(!dReady())throw new Error('AUTH');try{const r=await fetch(DF+'/'+id+'?alt=media&supportsAllDrives=true',{headers:{...dh(),Range:'bytes='+a+'-'+(b-1)}});if(r.status===401){DRV.tok=null;throw new Error('AUTH')}if(r.status===206||r.status===200&&a===0)return r.body||new Uint8Array(await r.arrayBuffer());er=new Error(r.status===403?'أوقف درايف القراءة مؤقتاً لكثرة الطلبات. حاول بعد قليل':'درايف '+r.status);if(r.status<500&&r.status!==429)throw er}catch(e){if(e.message==='AUTH'||/^(درايف 4|أوقف)/.test(e.message))throw e;er=e}await new Promise(z=>setTimeout(z,700*(i+1)))}throw new Error(navigator.onLine===false?'انقطع الإنترنت':'تعذّرت القراءة من درايف')}
async function dvMse(v,f,at){const MS=window.ManagedMediaSource||window.MediaSource;if(!MS)throw new Error('هذا الجهاز لا يدعم تشغيل '+(dvExt(f)||'هذه الصيغة')+' داخل التطبيق. حدّث نظام الآيفون، أو افتحه في درايف');
 const M=await dvLib(),P={sid:0,pos:0,base:0,end:0,dead:0},nap=ms=>new Promise(r=>setTimeout(r,ms));
 const fail=e=>{if(P.dead)return;const m=String(e&&e.message||e);if(m==='AUTH'||!dReady())dvAuthLost();else{console.warn('dvMse',e);dvFail(/[\u0600-\u06ff]/.test(m)?m:'توقفت القراءة من المقطع. أعد المحاولة')}};
 const input=new M.Input({formats:[M.MATROSKA,M.WEBM,M.MP4,M.QTFF],source:new M.CustomSource({getSize:()=>f.size,read:(a,b)=>dvRead(f.id,a,b),maxCacheSize:24*1048576,prefetchProfile:'network',handleUnhandledError:()=>{}})});
 P.stop=()=>{if(P.dead)return;P.dead=1;P.sid++;try{input.dispose()}catch(e){}};
 try{
  const vt=await input.getPrimaryVideoTrack(),as=await input.getPrimaryAudioTrack();if(!vt)throw new Error('لم أجد صورة في هذا المقطع');
  const vc=await vt.getCodec(),vs=vc&&await vt.getCodecParameterString(),ac=as&&await as.getCodec(),aS0=ac&&await as.getCodecParameterString(),fm=new M.Mp4OutputFormat({fastStart:'fragmented',minimumFragmentDuration:1});
  if(!vc||!MS.isTypeSupported('video/mp4; codecs="'+vs+'"'))throw new Error('ترميز الصورة في هذا المقطع ('+(vc?vc.toUpperCase():'غير معروف')+') لا يقرؤه هذا الجهاز. افتحه في درايف، أو حوّله إلى MP4 على الحاسوب');
  /* الصوت: كما هو إن قرأه الجهاز، وإلا يُحوَّل وحده أثناء المشاهدة إن كان الجهاز يستطيع فكّه وترميزه، والصورة لا تُمس */
  const mt=a=>MS.isTypeSupported('video/mp4; codecs="'+vs+', '+a+'"'),asIs=!!(as&&ac&&fm.getSupportedCodecs().includes(ac)&&mt(aS0));let tr='',aS=aS0;
  if(as&&!asIs){const ch=await as.getNumberOfChannels(),sr=await as.getSampleRate();if(ac&&window.AudioEncoder&&await as.canDecode().catch(()=>false))for(const [c,q] of [['aac','mp4a.40.2'],['opus','opus']])if((c==='aac'||sr===48000)&&mt(q)&&await M.canEncodeAudio(c,{numberOfChannels:ch,sampleRate:sr,bitrate:128e3}).catch(()=>false)){tr=c;aS=q;break}
   if(!tr)throw new Error('صوت هذا المقطع ('+(ac?DV_AC[ac]||ac.toUpperCase():'من نوع غير معروف')+') لا يقرؤه هذا الجهاز. افتحه في درايف، أو حوّله إلى MP4 على الحاسوب')}
  const okA=asIs||!!tr;P.tr=tr;
  const mime='video/mp4; codecs="'+vs+(okA?', '+aS:'')+'"',dur=await input.computeDuration(),dc={decoderConfig:await vt.getDecoderConfig()},adc=asIs?{decoderConfig:await as.getDecoderConfig()}:null,vk=new M.EncodedPacketSink(vt),ak=asIs?new M.EncodedPacketSink(as):null;
  const ms=new MS();if(window.ManagedMediaSource)v.disableRemotePlayback=true;v.src=URL.createObjectURL(ms);await new Promise((ok,no)=>{ms.addEventListener('sourceopen',ok,{once:true});setTimeout(()=>no(new Error('لم يبدأ المشغّل. أعد المحاولة')),15e3)});
  const sb1=ms.addSourceBuffer(mime);ms.duration=dur;let Q=Promise.resolve();
  const op=fn=>new Promise((ok,no)=>{const d=()=>{sb1.removeEventListener('updateend',d);sb1.removeEventListener('error',x);ok()},x=()=>{sb1.removeEventListener('updateend',d);sb1.removeEventListener('error',x);no(new Error('لم يقبل المشغّل جزءاً من المقطع'))};sb1.addEventListener('updateend',d);sb1.addEventListener('error',x);try{fn()}catch(e){sb1.removeEventListener('updateend',d);sb1.removeEventListener('error',x);no(e)}});
  const inB=t=>{const b=v.buffered;for(let i=0;i<b.length;i++)if(t>=b.start(i)-.05&&t<=b.end(i)-.05)return b.end(i);return 0};
  /* يُفرَّغ ما شوهد حتى لا تمتلئ الذاكرة */
  const trim=async k=>{const c=v.currentTime-k;if(c>1&&v.buffered.length&&v.buffered.start(0)<c)await op(()=>sb1.remove(0,c))};
  const push=(id,b)=>{Q=Q.catch(()=>{}).then(async()=>{for(let i=0;i<40;i++){if(P.dead||id!==P.sid)return;try{await op(()=>sb1.appendBuffer(b));return}catch(e){if(e.name!=='QuotaExceededError')throw e;await trim(i<3?12:3);await nap(500)}}});return Q};
  const run=async t=>{const id=++P.sid,live=()=>!P.dead&&id===P.sid;let out=null;P.fin=0;try{
    let p=await vk.getKeyPacket(Math.max(0,t))||await vk.getFirstPacket();if(!live())return;if(!p)throw new Error('لا مقاطع مقروءة في الملف');const base=Math.max(0,p.timestamp);P.base=base;P.pos=base;
    await Q.catch(()=>{});if(!live())return;if(ms.readyState==='open'&&!sb1.updating)try{sb1.abort()}catch(e){}sb1.timestampOffset=base;
    out=new M.Output({format:new M.Mp4OutputFormat({fastStart:'fragmented',minimumFragmentDuration:1}),target:new M.StreamTarget(new WritableStream({write:c=>push(id,c.data)}))});
    const V=new M.EncodedVideoPacketSource(vc),A1=asIs?new M.EncodedAudioPacketSource(ac):tr?new M.AudioSampleSource({codec:tr,bitrate:128e3}):null;out.addVideoTrack(V);if(A1)out.addAudioTrack(A1);await out.start();
    let a=ak?(await ak.getPacket(base)||await ak.getFirstPacket()):null;
    const G=tr?new M.AudioSampleSink(as).samples(base):null;let smp=G?(await G.next()).value||null:null;
    const aud=async lim=>{if(G){while(smp&&smp.timestamp<=lim&&live()){const q=smp.timestamp-base;if(q>=0){smp.setTimestamp(q);await A1.add(smp)}smp.close();smp=(await G.next()).value||null}if(!live()){if(smp){smp.close();smp=null}G.return&&G.return()}else if(!smp&&!A1._z){A1._z=1;A1.close()}return}
     while(a&&a.timestamp<=lim&&live()){if(a.timestamp>=base)await A1.add(a.clone({timestamp:a.timestamp-base}),adc);a=await ak.getNextPacket(a)}if(A1&&!a&&!A1._z){A1._z=1;A1.close()}};
    while(p&&live()){while(live()&&(p.timestamp>v.currentTime+30||ms.streaming===false&&p.timestamp>v.currentTime+12)&&p.timestamp>base+2)await nap(200);if(!live())break;await aud(p.timestamp+.5);if(p.timestamp>=base)await V.add(p.clone({timestamp:p.timestamp-base}),dc);P.pos=Math.max(P.pos,p.timestamp);p=await vk.getNextPacket(p)}
    if(live()){await aud(1e12);await out.finalize();await Q;if(live()&&ms.readyState==='open'){P.fin=1;ms.endOfStream()}}else await out.cancel().catch(()=>{})}
   catch(e){if(out)out.cancel().catch(()=>{});if(live())fail(e)}};
  let tm=0;v.addEventListener('seeking',()=>{if(P.dead)return;const t=v.currentTime;clearTimeout(tm);if(inB(t)&&(P.fin||t>=P.base-.1&&t<=P.pos+.1))return;tm=setTimeout(()=>{if(!P.dead)run(v.currentTime)},180)});
  /* فجوة صغيرة بين جزأين لا توقف المقطع */
  v.addEventListener('waiting',()=>{const b=v.buffered,t=v.currentTime;for(let i=0;i<b.length;i++)if(b.start(i)>t&&b.start(i)-t<.6){v.currentTime=b.start(i)+.02;return}});
  const go=at>1&&at<dur-3?at:0;const first=run(go);const t0=Date.now();while(!P.dead&&!v.buffered.length&&Date.now()-t0<45e3&&!DV.err)await nap(80);if(DV.err)throw new Error(DV.err);if(!v.buffered.length&&!P.dead)throw new Error('طال انتظار بداية المقطع. تأكد من سرعة الإنترنت');if(go)v.currentTime=go;else if(v.buffered.length&&v.buffered.start(0)>0)v.currentTime=v.buffered.start(0)+.01;
  return P}
 catch(e){P.stop();throw e}}
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.dvt&&e.ports&&e.ports[0])e.ports[0].postMessage({t:dReady()?DRV.tok:''})});
/* إغلاق النافذة أو فتح غيرها يحفظ الموضع ويوقف المقطع */
{const _c=closeSheet;closeSheet=function(){if(DV.pid){if(DV.v)try{lpAutoPos(DV.pid,DV.n)}catch(e){}dvStop()}return _c.apply(this,arguments)}}
{const _o=openSheet;openSheet=function(){if(DV.v&&LPP&&LPP.kind==='au'&&DV.on)try{lpAutoPos(DV.pid,DV.n)}catch(e){}const r=_o.apply(this,arguments);if(DV.pid)setTimeout(()=>{if(DV.pid&&!$('#lp_dv'))dvStop()},60);return r}}
Object.assign(A,{
 dv_play:()=>{const at=DV.at;DV.at=null;DV.err='';dvPlay(at==null?undefined:at)},
 dv_jmp:d=>{const v=DV.v;if(v)v.currentTime=Math.max(0,Math.min((v.duration||1e9)-1,v.currentTime+ +d.s))},
 dv_rate:()=>{const L=[1,1.25,1.5,1.75,2,.75];DV.rate=L[(L.indexOf(DV.rate)+1)%L.length];if(DV.v)DV.v.playbackRate=DV.v.defaultPlaybackRate=DV.rate;const b=$('#dv_rt');if(b)b.innerHTML='السرعة <bdi dir="ltr">'+DV.rate+'×</bdi>'}});

/* ═══ الاستيراد ═══ */
const DVI={path:[],k:null,C:[],mode:'',root:null,cnt:null,skip:{}};
const DV_ORD=[['الحادي عشر',11],['الحادية عشرة',11],['الثاني عشر',12],['الثانية عشرة',12],['الأول',1],['الاول',1],['الأولى',1],['الاولى',1],['الثاني',2],['الثانية',2],['الثالث',3],['الثالثة',3],['الرابع',4],['الرابعة',4],['الخامس',5],['الخامسة',5],['السادس',6],['السادسة',6],['السابع',7],['السابعة',7],['الثامن',8],['الثامنة',8],['التاسع',9],['التاسعة',9],['العاشر',10],['العاشرة',10]];
const dvClean=n=>String(n||'').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/\.(mp4|mkv|mov|avi|webm|m4v|wmv|mp3|m4a|aac|wav|ogg|opus|3gp|flac)$/i,'').replace(/^(نسخة من|copy of)\s+/i,'').replace(/_+/g,' ').replace(/\s+/g,' ').replace(/[\s\-–.]+$/,'').trim();
/* ترتيب طبيعي: 2 قبل 10، و«اليوم الأول» قبل «اليوم الثاني» */
const dvSk=n=>{let x=' '+lpDig(dvClean(n)).toLowerCase()+' ';DV_ORD.forEach(([w,k])=>{x=x.split(' '+w+' ').join(' '+k+' ')});return x.trim()};
const dvCmp=(a,b)=>dvSk(a).localeCompare(dvSk(b),'ar',{numeric:true,sensitivity:'base'});
async function dvKids(id){const L=await elGet("'"+id+"' in parents and trashed=false and (mimeType='"+DV_F+"' or mimeType='"+DV_S+"' or mimeType contains 'video/' or mimeType contains 'audio/' or "+DC_Q+")",'id,name,mimeType,size,shortcutDetails,videoMediaMetadata(durationMillis)',3);
 return L.map(f=>{const s=f.shortcutDetails,t=s?s.targetMimeType:f.mimeType;return {id:s?s.targetId:f.id,n:f.name||'',t,sz:+f.size||0,d:Math.round((+((f.videoMediaMetadata||{}).durationMillis)||0)/1000),dir:t===DV_F,dc:!!dcKind(t)}}).filter(f=>f.dir||f.dc||dvIsM(f.t)).sort((a,b)=>dvCmp(a.n,b.n))}
/* كل مقاطع المجلد بوحداتها، مرتبة */
async function dvScan(id,say){const O=[],W=[],seen=new Set();let n=0,top=null;const go=async(k,U)=>{if(seen.has(k)||U.length>6||O.length>1500)return;seen.add(k);const L=await dvKids(k);say&&say(++n);if(!top)top=L.filter(f=>f.dir).map(f=>({id:f.id,n:f.n}));L.filter(f=>!f.dir).forEach(f=>(f.dc?W:O).push(Object.assign(f,{U})));for(const d of L.filter(f=>f.dir))await go(d.id,U.concat([{id:d.id,n:d.n}]))};await go(id,[]);O.docs=W;O.top=top||[];/* الملفات المكتوبة والصور (19zzh)، والمجلدات العليا ولو خلت من المقاطع */return O}
/* عناوين الحلقات: الوحدة ثم العنوان، والرقم المكرر في أول كل اسم يُحذف لأن للحلقة رقمها */
function dvEps(L,cut){const uN=f=>f.U.slice(cut).map(x=>dvClean(x.n)).join(' › '),us=[...new Set(L.map(uN))];const G={};L.forEach(f=>{(G[uN(f)]=G[uN(f)]||[]).push(f)});const st={};Object.keys(G).forEach(k=>{const N=G[k].map(f=>(lpDig(dvClean(f.n)).match(/^0*(\d{1,3})\s*[-–.)_ ]\s*(?=[^\d\s])/)||[])[1]);st[k]=N.every(Boolean)&&new Set(N).size===N.length});
 return L.map(f=>{const u=uN(f);let t=dvClean(f.n);if(st[u])t=lpDig(t).replace(/^\d{1,3}\s*[-–.)_ ]\s*/,'').trim()||t;return {t:((us.length>1&&u?u+' — ':'')+t).replace(/\|/g,'¦').slice(0,220),u:dvUrl(f.id),d:f.d||0,sz:f.sz,un:u}})}
const dvSum=E=>{const d=E.reduce((a,x)=>a+(x.d||0),0),z=E.reduce((a,x)=>a+(x.sz||0),0);return dvClip(E.length)+(d>59?' · '+lpH(d):'')+(z?' · '+dvSz(z):'')};
/* التخصص المقترح من مكان المجلد، ثم من اسمه */
const DV_SEC=[[/أحمد سالم|احمد سالم/,'أحمد سالم'],[/^001 /,'ديني'],[/^002 /,'ديني'],[/^003 /,'فلسفي'],[/^004 /,'نفسي'],[/^005 /,'اجتماعي'],[/^006 /,'أسري'],[/^007 /,'مهارات'],[/^008 /,'قانوني'],[/^010 /,'تاريخي'],[/^011 /,'سياسي'],[/^012 /,'مهارات'],[/^014 /,'تقني']];
function dvSecOf(id,name){const P=elPath(id).filter(x=>x.id!==EL.med&&x.id!==EL.books).map(x=>x.n.trim()).concat([name||'']);for(const [rx,s] of DV_SEC)if(P.some(n=>rx.test(n)))return s;return lpLocalSec(name)||''}
const dvHave=id=>lpProgs().find(p=>lpDrvFolder(p.lp.url)===id);
const dvUnitRx=/^(\d+[\s._-]*)?(ال)?(يوم|وحدة|فصل|درس|باب|محور|جزء|قسم|أسبوع|اسبوع|جلسة|day|unit|module|week|part|chapter|section|session)(\s|$|\d)/i;

/* أ) اختيار المجلد */
async function dvPlaces(){await elLoad();if(!DVI.cnt){const M=await elGet("(mimeType contains 'video/' or mimeType contains 'audio/') and trashed=false and 'me' in owners",'id,parents',6),c={};M.forEach(f=>{let k=(f.parents||[])[0],i=0;while(k&&i++<20){c[k]=(c[k]||0)+1;k=(EL.D[k]||{}).p}});DVI.cnt=c}
 const O=[];Object.keys(EL.D).forEach(id=>{const d=EL.D[id],n=d.n.trim();if(EL.med&&d.p===EL.med){const own=!/^\d/.test(n);if(own||DVI.cnt[id]||Object.keys(EL.D).some(k=>EL.D[k].p===id))O.push({id,n,s:'الدورات والوسائط',o:own?0:1})}else if(EL.lib&&d.p===EL.lib&&/^دورات /.test(n))O.push({id,n,s:'في واجهة مكتبتك',o:0});else if(/^\d{1,2}98 الدورات/.test(n)&&(DVI.cnt[id]||Object.keys(EL.D).some(k=>EL.D[k].p===id)))O.push({id,n:(EL.D[d.p]||{n}).n.trim(),s:'الدورات ومقاطع الفيديو',o:1})});return O.sort((a,b)=>a.o-b.o||dvCmp(a.n,b.n))}
const dvHd=(t,b)=>`<div class="hd">${b?`<button class="ib" data-act="dv_up" aria-label="رجوع">${ic('chev')}</button>`:''}<h2>${t}</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>`;
function sheetDvPick(){const P=DVI.path,cur=P[P.length-1],K=DVI.k,ff=!K?[]:K.filter(f=>f.dir),mm=!K?[]:K.filter(f=>!f.dir&&!f.dc),wd=!K?[]:K.filter(f=>f.dc);
 const row=(x)=>{const c=(DVI.cnt||{})[x.id]||0,h=dvHave(x.id);return `<button type="button" class="dvrow" data-act="dv_in" data-id="${esc(x.id)}" data-n="${esc(x.n)}"><i>📁</i><span><b>${esc(x.n)}</b><small>${[x.s||'',c?dvClip(c):x.s!=null&&!c?'فارغ الآن':'',h?'✓ مضافة':''].filter(Boolean).join(' · ')}</small></span><em>‹</em></button>`};
 const body=!dReady()?`<div class="card"><b>☁️ اربط درايف أولاً</b><p class="muted elbp">تختار بعدها مجلد الدورة، فتصير مقاطعه حلقات مرتبة. الملفات تبقى في مكانها، ولا تُنسخ.</p><button type="button" class="btn w" data-act="dv_conn">اربط درايف</button></div>`
 :DVI.err?`<div class="card"><b>تعذّرت القراءة</b><p class="muted elbp">${esc(DVI.err)}</p><button type="button" class="btn g w" data-act="dv_conn">أعد المحاولة</button></div>`
 :!K&&!DVI.pl||cur&&!K?`<div class="dvmsg"><span class="elbsp"></span>يقرأ ${cur?'«'+esc(cur.n)+'»':'مجلدات دوراتك'}…</div>`
 :!cur?`<p class="muted ndp">اختر مجلد دورة، أو مجلداً فيه عدة دورات لتُضاف كلها مرة واحدة.</p><div class="dvl">${DVI.pl.map(row).join('')||'<p class="muted">لم أجد مجلدات دورات في مكتبتك.</p>'}</div><div class="dvl dvl2">${row({id:'root',n:'درايف كله'})}${row({id:'shared',n:'المشترك معي'})}</div><details class="dvlk"><summary>أو الصق رابط مجلد</summary><div class="row" style="gap:6px"><input id="dv_lk" class="f" dir="ltr" placeholder="https://drive.google.com/drive/folders/…"><button type="button" class="btn g" data-act="dv_lk">افتح</button></div></details>`
 :`<p class="muted ndp">${esc(P.map(x=>x.n).join(' ← '))}</p>${cur.id!=='root'&&cur.id!=='shared'&&(ff.length||mm.length)?`<button type="button" class="btn w dvimp" data-act="dv_scan">⤓ استورد «${esc(cur.n)}»</button>`:''}${mm.length?`<div class="card dvpv"><b>${dvClip(mm.length)} في هذا المجلد</b>${mm.slice(0,4).map(f=>`<small>${/^audio/.test(f.t)?'🎧':'🎬'} ${esc(dvClean(f.n))}</small>`).join('')}${mm.length>4?`<small class="muted">و${dvClip(mm.length-4)} غيرها</small>`:''}</div>`:''}<div class="dvl">${ff.map(row).join('')}</div>${wd.length?`<p class="muted ndp">📚 ومعها ${dcCn(wd.length)}، تُربط بصفحة الدورة.</p>`:''}${!ff.length&&!mm.length?'<p class="muted ndp">لا مجلدات ولا مقاطع هنا.</p>':''}`;
 openSheet(dvHd('📁 دورة من درايف',P.length)+`<div id="dv_pk">${body}</div>`)}
const dvPkOn=()=>!!$('#dv_pk')&&$('#sheet').classList.contains('on');
async function dvGo(){DVI.err='';const cur=DVI.path[DVI.path.length-1],key=cur&&cur.id;DVI.k=null;sheetDvPick();if(!dReady())return;try{if(!cur)DVI.pl=await dvPlaces();else{let k;if(cur.id==='shared')k=(await elGet("sharedWithMe=true and trashed=false and mimeType='"+DV_F+"'",'id,name',1)).map(f=>({id:f.id,n:f.name,dir:true})).sort((a,b)=>dvCmp(a.n,b.n));else k=await dvKids(cur.id);if((DVI.path[DVI.path.length-1]||{}).id!==key)return;DVI.k=k}}catch(e){DVI.err=e.message||String(e)}if(dvPkOn())sheetDvPick()}
/* ب) دورة واحدة أم عدة دورات */
function dvBuild(){const R=DVI.root,L=DVI.L,top={};L.forEach(f=>{const k=f.U[0]?f.U[0].id:'';(top[k]=top[k]||{id:k||R.id,n:k?f.U[0].n:R.n,loose:!k,L:[]}).L.push(f)});const T=Object.values(top);DVI.T=T;
 DVI.C=DVI.mode==='many'?T.map(t=>({id:t.id,n:dvClean(t.n),loose:t.loose&&T.length>1,eps:dvEps(t.L,t.loose?0:1),docs:dcRows(L.docs.filter(d=>t.loose?!d.U.length:d.U[0]&&d.U[0].id===t.id),t.loose?0:1),on:!(t.loose&&T.length>1)&&!dvHave(t.id)})):T.map(t=>({id:t.id,n:t.loose?'مقاطع بلا وحدة':dvClean(t.n),L:t.L,eps:t.L,docs:L.docs.filter(d=>t.loose?!d.U.length:d.U[0]&&d.U[0].id===t.id),on:1}))}
async function dvScanGo(root){DVI.root=root;dvBusy('يقرأ مجلدات «'+root.n+'»…');try{DVI.L=await dvScan(root.id,n=>{const m=$('#dv_bz');if(m)m.textContent='قرأ '+lpCn(n,'مجلداً واحداً','مجلدين','مجلدات','مجلداً')+'…'})}catch(e){DVI.err=e.message||String(e);sheetDvPick();return}
 if(!$('#dv_bz'))return;if(!DVI.L.length){toast(DVI.L.docs.length?'في المجلد ملفات بلا مقاطع. أضفها من صفحة دورتها':'لا مقاطع صوتية أو مرئية في هذا المجلد');sheetDvPick();return}
 const subs=[...new Map(DVI.L.filter(f=>f.U[0]).map(f=>[f.U[0].id,f.U[0].n])).values()],loose=DVI.L.some(f=>!f.U.length);
 if(subs.length<2){DVI.mode='one';dvBuild();dvFill();return}
 DVI.mode=/^دورات |الدورات ومقاطع/.test(root.n.trim())?'many':loose||subs.filter(n=>dvUnitRx.test(lpDig(dvClean(n)))).length>=subs.length/2?'one':'many';dvBuild();DVI.sec=dvSecOf(root.id,root.n);sheetDvRev()}
function dvBusy(t){openSheet(dvHd('📁 دورة من درايف',0)+`<div class="dvmsg"><span class="elbsp"></span><span id="dv_bz">${esc(t)}</span></div>`)}
function sheetDvRev(){const many=DVI.mode==='many',C=DVI.C;
 openSheet(dvHd('📁 '+esc(DVI.root.n),1)+`<p class="muted ndp">في المجلد ${dvSum(DVI.L.map(f=>({d:f.d,sz:f.sz})))}، موزعة على ${lpCn(DVI.T.filter(t=>!t.loose).length,'مجلد واحد','مجلدين','مجلدات','مجلداً')}. كيف تريدها؟</p>
 <div class="dvmd"><button type="button" class="${many?'on':''}" data-act="dv_mode" data-v="many" aria-pressed="${many}"><b>دورات مستقلة</b><small>كل مجلد دورة لها صفحتها وتقدّمها</small></button><button type="button" class="${many?'':'on'}" data-act="dv_mode" data-v="one" aria-pressed="${!many}"><b>دورة واحدة</b><small>كل مجلد وحدة من وحداتها</small></button></div>
 ${many?`<label class="l" for="dv_sec">تخصصها</label><select id="dv_sec" class="f"><option value="">— اختر التخصص —</option>${LP_SH.map(([n,e])=>`<option value="${n}" ${DVI.sec===n?'selected':''}>${e} ${n}</option>`).join('')}</select>`:''}
 <div class="dvcl">${C.map((c,i)=>{const h=many&&dvHave(c.id);return `<div class="card dvc ${c.on?'':'off'}" data-i="${i}"><input type="checkbox" class="dvck" ${c.on?'checked':''} ${h?'disabled':''} aria-label="أضفها"><div>${many?`<input class="f dvnm" value="${esc(c.n)}" aria-label="اسم الدورة" ${h?'disabled':''}>`:`<b>${esc(c.n)}</b>`}<small class="muted">${dvSum(c.eps)}${c.docs.length?' · 📚 '+dcCn(c.docs.length):''}${h?' · ✓ مضافة من قبل':''}${c.loose&&many?' · مقاطع سائبة خارج المجلدات':''}</small></div></div>`}).join('')}</div>
 ${many&&trkGet(dvPar())?`<small class="muted dvlf">🧭 تُضاف إلى «${esc(trkGet(dvPar()).title)}».</small>${dvLeftHTML()}`:many?`<label class="gsck"><input type="checkbox" id="dv_trk"> 🧭 اجمعها تحت برنامج تكويني واحد باسم «${esc(dvClean(DVI.root.n))}»</label>${dvLeftHTML()}`:''}
 <div class="ndf"><button type="button" class="btn w" id="dv_ok" data-act="dv_ok"></button></div>`);dvFoot()}
function dvFoot(){const b=$('#dv_ok');if(!b)return;const n=DVI.C.filter(c=>c.on).length;b.disabled=!n;b.textContent=!n?'لم تختر شيئاً':DVI.mode==='many'?'✓ أضف '+dvCrs(n,1):'التالي: الاسم والتخصص'}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.classList)return;if(t.id==='dv_sec'){DVI.sec=t.value;return}if(t.classList.contains('dvck')){const c=t.closest('.dvc');DVI.C[+c.dataset.i].on=t.checked?1:0;c.classList.toggle('off',!t.checked);dvFoot()}});
document.addEventListener('input',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('dvnm'))DVI.C[+t.closest('.dvc').dataset.i].n=t.value});
/* ج) دورة واحدة: تُفتح نافذة البرنامج نفسها معبأة، فتراجع الاسم والتخصص والمنتج ثم تحفظ */
function dvFill(){const R=DVI.root,L=DVI.C.filter(c=>c.on).flatMap(c=>c.L),E=dvEps(L,L.every(f=>f.U[0])&&new Set(L.map(f=>f.U[0].id)).size===1?1:0),h=dvHave(R.id);if(h){closeSheet();S.tab='learn';S.lnSec='prog';S.lpId=h.id;render();toast('هذه الدورة مضافة من قبل. ومنها «ابحث عن مقاطع جديدة»');return}
 const cut=L.every(f=>f.U[0])&&new Set(L.map(f=>f.U[0].id)).size===1?1:0,sk=DVI.T.filter((t,i)=>!t.loose&&!DVI.C[i].on).map(t=>t.id);DCP.w[R.id]={L:dcRows(DVI.L.docs.filter(d=>!d.U[0]||!sk.includes(d.U[0].id)),cut),cut,sk};
 sheetLpNew();S.lpFetched=E;lpTsWrite(E);$('#lp_n').value=E.length;$('#lp_t').value=dvClean(R.n);$('#lp_url').value=dvDir(R.id);const s=dvSecOf(R.id,R.n);if(s)A.lp_fsh({v:s});$('#lp_fmsg').textContent='✓ '+dvSum(E)+' من درايف، مرتبة بأسمائها.'+(DCP.w[R.id].L.length?' ومعها '+dcCn(DCP.w[R.id].L.length)+' في صفحة الدورة.':'')+' عدّل ما تشاء ثم احفظ.'}
/* د) عدة دورات مرة واحدة */
function dvMake(c,sec){lpEnsure();const t=c.n.trim(),tp=sec+' > '+t.replace(/>/g,'›'),u=dvDir(c.id),E=c.eps.map((x,k)=>({n:k+1,t:x.t,u:x.u,au:'',g:'',d:x.d||0,pd:''}));
 const p=fix({title:t,text:'برنامج تعليمي: '+t,type:'أخرى',degree:'تأليفي',field:LP_LIB,notebook:LP_CRS,topic:tp,icon:'🎓',source:u,lp:{k:'prog',sec,secs:[sec],kind:'rec',src:'drv',url:u,feed:'',eps:E,live:null,cov:'',ct:Date.now(),docs:c.docs}});S.items.unshift(p);lpSub(sec);lpSub(tp);if(lpSeries(p))lpEps(p).forEach(e=>lpSub(lpNoteTopic(p,e)));return p}
/* هـ) مقاطع جديدة في المجلد */
{const _f=lpFetchList;lpFetchList=async function(p){const id=lpDrvFolder(p.lp.url);if(!id)return _f.apply(this,arguments);if(!dReady())return null;const E=dcOwn(p,await dvScan(id));dcMerge(p,dcRows(E.docs,p.lp.cut||0));return dvEps(E,p.lp.cut||0)}}
{const _c=A.lp_chk;A.lp_chk=async function(d){const p=lpGet(d.id);if(p&&lpDrvFolder(p.lp.url)){try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}}return _c.apply(this,arguments)}}
{const _f=A.lp_fetch;A.lp_fetch=async function(){const id=lpDrvFolder(($('#lp_url')||{}).value);if(!id)return _f.apply(this,arguments);const m=$('#lp_fmsg');try{await dAuth();m.textContent='يقرأ المجلد…';const X=await dvScan(id),E=dvEps(X,0);DCP.w[id]={L:dcRows(X.docs,0),cut:0,sk:[]};if(!E.length){m.textContent='لا مقاطع صوتية أو مرئية في هذا المجلد';return}S.lpFetched=E;lpTsWrite(E);$('#lp_n').value=E.length;const t=$('#lp_t');if(t&&!t.value.trim()){const j=await dj(DF+'/'+id+'?supportsAllDrives=true&fields=name').catch(()=>null);if(j&&j.name)t.value=dvClean(j.name)}m.textContent='✓ '+dvSum(E)+' من درايف، مرتبة بأسمائها'}catch(e){m.textContent='تعذّرت القراءة: '+(e.message||e)}}}
Object.assign(A,{
 dv_pick:()=>{DVI.path=[];DVI.k=null;DVI.cnt=null;DVI.pl=null;if(dReady()&&DRV.full)EL.t=0;dvGo()},
 dv_conn:async()=>{try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}if(!DRV.full){toast('تحتاج قراءة مجلداتك إلى إذن درايف الكامل. أعد الربط ووافق على الإذن كله');return}dvGo()},
 dv_in:d=>{DVI.path.push({id:d.id,n:d.n});dvGo()},
 dv_up:()=>{if($('#dv_pk'))DVI.path.pop();dvGo()},
 dv_lk:async()=>{const id=lpDrvFolder(($('#dv_lk')||{}).value);if(!id){toast('الصق رابط مجلد من درايف');return}let n='المجلد';try{n=(await dj(DF+'/'+id+'?supportsAllDrives=true&fields=name')).name||n}catch(e){toast('تعذّر فتح المجلد: '+(e.message||e));return}DVI.path.push({id,n});dvGo()},
 dv_scan:()=>{const c=DVI.path[DVI.path.length-1];if(c)dvScanGo(c)},
 dv_mode:d=>{if(DVI.mode===d.v)return;DVI.mode=d.v;dvBuild();sheetDvRev()},
 dv_ok:()=>{if(DVI.mode!=='many'){dvFill();return}const C=DVI.C.filter(c=>c.on&&!dvHave(c.id));if(!C.length)return;if(!DVI.sec){toast('اختر التخصص أولاً');const s=$('#dv_sec');if(s)s.focus();return}if(C.some(c=>!c.n.trim())){toast('اكتب اسم كل دورة');return}
  const tk=$('#dv_trk')&&$('#dv_trk').checked&&C.length>1,PR=tk?null:trkGet(dvPar()),MP=C.slice().reverse().map(c=>dvMake(c,DVI.sec)).reverse();let TK=null;if(tk){const t=TK=trkMk(dvClean(DVI.root.n),DVI.sec),V=dvLeft();trkAdd(t,MP);t.lp.url=dvDir(DVI.root.id);t.lp.dcv=2;dcMerge(t,dcRows(V.docs,0));t.lp.nf={at:Date.now(),nw:DVI.C.filter(c=>!c.on&&!c.loose&&!dvHave(c.id)).map(c=>({id:c.id,n:c.n,c:c.eps.length})),em:V.em.map(x=>({id:x.id,n:dvClean(x.n)}))};S.trk=t.id}else if(PR){trkAdd(PR,MP);S.trk=PR.id;LPS.keep=null}prefsSave();save();closeSheet();S.tab='learn';S.lnSec='prog';S.lpId=null;S.lpSh=tk||PR?'':DVI.sec;render();toast('✓ أُضيفت '+dvCrs(C.length)+' إلى «'+(PR?PR.title:DVI.sec)+'»');setTimeout(()=>cvrAuto((TK?[TK]:[]).concat(MP)),1500)}});
/* ما في المجلد الرئيسي ولا يدخل في أي دورة: ملفاته وصوره، والمجلدات التي لا مقاطع فيها */
function dvLeft(){const L=DVI.L,Q=L.docs||[],M=new Set(L.map(f=>f.U[0]&&f.U[0].id)),N=(L.top||[]).filter(x=>!M.has(x.id)),dc=id=>Q.some(d=>d.U[0]&&d.U[0].id===id);return {docs:Q.filter(d=>!d.U.length||!M.has(d.U[0].id)),em:N.filter(x=>!dc(x.id))}}
function dvLeftHTML(){const V=dvLeft();return `${V.docs.length?`<small class="muted dvlf">📚 ومعها ${dcCn(V.docs.length)} في المجلد الرئيسي: ${V.docs.slice(0,3).map(d=>'«'+esc(dcClean(d.n))+'»').join('، ')}${V.docs.length>3?'…':''}. تُربط بالبرنامج التكويني إن جمعتها تحته.</small>`:''}${V.em.length?`<small class="muted dvlf">📂 ${V.em.map(x=>'«'+esc(dvClean(x.n))+'»').join('، ')}: لا مقاطع ولا ملفات فيه، فلن تُضاف له دورة.</small>`:''}`}
/* ——— طريقة الاستخدام ——— */
try{HLP.prog.v=3;HLP.prog.steps.push(['دورة من درايف','من «📁 من درايف» اختر مجلد الدورة، فتصير مقاطعه حلقات بترتيب أسمائها، ومجلداته وحدات. وإن كان فيه عدة دورات أُضيفت كلها مرة واحدة.'],['تشغيلها هنا','افتح الحلقة واضغط «شغّل المقطع هنا». يحفظ التطبيق موضعك، ولا ينسخ الملف ولا ينقله.']);
 HLP.prog.warn.push('ربط درايف يُطلب من جديد كل ساعة تقريباً، ثم يكمل المقطع من موضعه.','المقاطع تُقرأ من درايف مباشرة، فالواي فاي أنسب للملفات الكبيرة.','مقطع MKV الذي صوته أو صورته من نوع لا يقرؤه جهازك تظهر له رسالة بالسبب، ومعها زر يفتحه في درايف.');
 HLP.prog.hidden.push('رقّم المقاطع (01، 02…) قبل رفعها، ليرتبها التطبيق وحده.','إن أضفت مقاطع إلى المجلد لاحقاً فاضغط في صفحة الدورة «ابحث عن مقاطع جديدة».','تبقى الدورة تعمل إن نقلت مقاطعها إلى مجلد آخر في درايف، لأن الربط بالملف لا بمكانه.')}catch(e){}
