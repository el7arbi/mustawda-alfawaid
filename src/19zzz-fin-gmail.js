/* ——— 3.37: المستشار المالي يبحث في بريد يحيى (طلبه 1 يناير 2027: «بحيث لو سألته يستطيع أن يبحث لي في البريد») ———
   - قراءة فقط (gmail.readonly)، بإذن يمنحه يحيى من نافذة Google. الإذن في الذاكرة وحدها، ساعة ثم يُجدَّد، ولا يُحفظ رمزه في الجهاز ولا في الخادم.
   - لا بحث إلا حين يسأل: المستشار يكتب عبارة البحث (mq)، والجهاز يبحث مباشرة في Gmail، ثم يُرسل إلى الذكاء نص الرسائل المطابقة وحدها (12 على الأكثر).
   - رسائل رموز التحقق لا تُرسل، والأرقام الطويلة (حساب، بطاقة، آيبان) لا يبقى منها إلا آخر أربعة. ولا تُحفظ الرسائل، والمحادثة في الذاكرة كما كانت.
   - بلا إذن يبحث في رسائل البنك المحفوظة (fin_mail)، وفي الرد زر الربط.
   - لا يكتب في البريد ولا في الحركات. ومقارنة «مسجّل» حساب على الجهاز بالمبلغ والتاريخ. */
const GM_SC='https://www.googleapis.com/auth/gmail.readonly',GM={tok:'',exp:0};
const gmOn=()=>!!GM.tok&&Date.now()<GM.exp;
function gmAuth(){return new Promise((ok,no)=>{if(gmOn())return ok(true);if(!CFG.GOOGLE_CLIENT_ID)return no(new Error('لم يُضبط معرّف Google'));
 const go=()=>{const c=google.accounts.oauth2.initTokenClient({client_id:CFG.GOOGLE_CLIENT_ID,scope:GM_SC,callback:r=>{if(r.error)return no(new Error('لم يكتمل الإذن'));if(!google.accounts.oauth2.hasGrantedAllScopes(r,GM_SC))return no(new Error('لم تُمنح قراءة البريد. ضع علامة أمامها في نافذة Google'));GM.tok=r.access_token;GM.exp=Date.now()+((+r.expires_in||3600)-60)*1000;try{localStorage.setItem('gm_ok','1')}catch(e){}ok(true)},error_callback:()=>no(new Error('أُغلقت نافذة Google قبل الإذن'))});
  c.requestAccessToken({prompt:localStorage.getItem('gm_ok')?'':'consent'})};
 if(window.google&&google.accounts)go();else driveLoad().then(go,()=>no(new Error('تعذّر فتح نافذة Google')))})}
async function gmGet(p){const r=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/'+p,{headers:{Authorization:'Bearer '+GM.tok}});if(r.ok)return r.json();
 if(r.status===401){GM.tok='';throw new Error('انتهى إذن البريد. اربطه من جديد')}const j=await r.json().catch(()=>({})),m=JSON.stringify(j.error||'');
 if(r.status===403&&/SERVICE_DISABLED|accessNotConfigured|has not been used/.test(m)){const e=new Error('خدمة Gmail غير مفعّلة في مشروع Google');e.setup=1;throw e}throw new Error('البريد لم يستجب ('+r.status+')')}
const GM_OTP=/\bOTP\b|one[- ]?time (?:pass|code|pin)|verification code|security code|رمز (?:التحقق|الدخول|التأكيد|لمرة)|كلمة (?:مرور|سر) لمرة|reset your password|إعادة تعيين كلمة/i;
/* آخر أربعة أرقام فقط من كل رقم طويل */
const gmMask=t=>String(t||'').replace(/\b[A-Z]{2}\d{2}(?: ?[\dA-Z]){11,30}\b/g,m=>'••'+m.replace(/\s/g,'').slice(-4)).replace(/\b\d{4}(?:[- ]\d{4}){2,3}(?:[- ]?\d{1,3})?\b/g,m=>'••'+m.replace(/\D/g,'').slice(-4)).replace(/\d{8,}/g,m=>'••'+m.slice(-4));
const gmB64=d=>{try{const b=atob(String(d||'').replace(/-/g,'+').replace(/_/g,'/'));return new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0)))}catch(e){return ''}};
function gmBody(p){const T=[],H=[],F=[];(function w(x){if(!x)return;if(x.filename){F.push(x.filename);return}const d=x.body&&x.body.data;if(d&&x.mimeType==='text/plain')T.push(gmB64(d));else if(d&&x.mimeType==='text/html')H.push(gmB64(d));(x.parts||[]).forEach(w)})(p);
 let t=T.join('\n').trim();if(t.length<40&&H.length){const D=new DOMParser().parseFromString(H.join(' ').replace(/<(br|\/p|\/tr|\/div|\/td|\/li)[^>]*>/gi,' $& '),'text/html');D.querySelectorAll('style,script,head').forEach(e=>e.remove());t=D.body?D.body.textContent:t}
 return {t:t.replace(/https?:\/\/\S+/g,'').replace(/[\u200b-\u200f\u034f\u00ad]/g,'').replace(/\s+/g,' ').trim(),f:F}}
/* المبالغ في الرسالة، وهل سُجّل مثلها في التطبيق خلال ثلاثة أيام */
function gmAmts(t){const O=new Set(),n=x=>+x.replace(/,/g,'');[/(?:AED|Dhs?\.?|د\.?\s?إ|درهم)\s*([\d,]+(?:\.\d{1,2})?)/gi,/([\d,]+(?:\.\d{1,2})?)\s*(?:AED|Dhs?\b|د\.?\s?إ|درهم)/gi].forEach(r=>{for(const m of t.matchAll(r)){const v=n(m[1]);if(v>0)O.add(v)}});return [...O].slice(0,8)}
/* صورة من المسجّل وقت السؤال، لأن فتح نافذة Google أو الخروج من التطبيق يُقفل المالية ويفرغها */
let GM_TX=[];const gmRec=(A,ts)=>A.filter(a=>GM_TX.some(x=>Math.abs(x.a-a)<.011&&Math.abs(x.ts-ts)<=3*864e5));
function gmRow(o){const A=gmAmts(o.raw),R=gmRec(A,o.ts);return {id:o.id,from:gmMask(o.from).slice(0,120),subj:gmMask(o.subj).slice(0,200),date:ymd(o.ts),text:gmMask(o.raw).slice(0,1400),files:(o.f||[]).map(x=>gmMask(x).slice(0,80)).slice(0,4),rec:R,nrec:A.filter(a=>!R.includes(a))}}
async function gmLive(q){const j=await gmGet('messages?maxResults=12&q='+encodeURIComponent(q)),L=await Promise.all((j.messages||[]).map(m=>gmGet('messages/'+m.id+'?format=full').catch(e=>{if(!GM.tok)throw e;return null})));
 return L.filter(Boolean).map(m=>{const h=n=>((m.payload&&m.payload.headers||[]).find(x=>x.name.toLowerCase()===n)||{}).value||'',b=gmBody(m.payload);return {id:m.id,from:h('from'),subj:h('subject'),ts:+m.internalDate||Date.now(),raw:b.t||m.snippet||'',f:b.f}}).filter(o=>!GM_OTP.test(o.subj+' '+o.raw.slice(0,700))).map(gmRow)}
/* بلا إذن: كلمات البحث في الرسائل التي وصلت من بريد البنك */
async function gmSaved(q){const W=q.replace(/\b(?:after|before|newer_than|older_than|has|in|label|category|filename|is):\S+/gi,' ').replace(/\b(?:from|to|subject):/gi,' ').replace(/[(){}"'\-]/g,' ').split(/\s+/).filter(w=>w.length>2&&!/^(?:OR|AND|NOT)$/i.test(w)).map(w=>w.toLowerCase());if(!sb||!user)return [];
 const {data,error}=await sb.from('fin_mail').select('id,created,text').order('id',{ascending:false}).limit(300);if(error)throw error;
 return (data||[]).map(r=>({r,n:W.filter(w=>(r.text||'').toLowerCase().includes(w)).length})).filter(x=>x.n&&!GM_OTP.test(x.r.text||'')).sort((a,b)=>b.n-a.n).slice(0,10).map(({r})=>gmRow({id:'',from:'',subj:(r.text||'').split('\n')[0],ts:Date.parse(r.created)||Date.now(),raw:(r.text||'').replace(/\s+/g,' ')}))}
/* السؤال: جواب مباشر، أو بحث ثم جواب (بحثان على الأكثر) */
async function finAsk(q,hist){GM_TX=FIN.tx.map(x=>({a:finTxA(x),ts:x.ts}));const B={q,hist,ctx:finCtx(),now:ymd(Date.now()),mail:gmOn()?'live':'saved'};let r=await aiJ('finadv',B),mq='',M=[],seen=new Set(),live=false;
 for(let n=0;n<2&&r.mq;n++){mq=r.mq;live=gmOn();astWait('يبحث في '+(live?'بريدك':'رسائل البنك المحفوظة')+'…');const L=live?await gmLive(mq):await gmSaved(mq);L.forEach(x=>{const k=x.id||x.date+x.text.slice(0,80);if(!seen.has(k)){seen.add(k);M.push(x)}});M=M.slice(0,16);astWait('يقرأ '+(M.length?M.length+' من الرسائل':'النتيجة')+'…');
  r=await aiJ('finadv',Object.assign({},B,{mail:live?'live':'saved',mq,last:n>0||!live?1:0,mails:M.map(({id,...x})=>x)}))}
 if(r.mq&&!r.text)r.text='لم أصل إلى جواب من البريد. أعد السؤال باسم الجهة أو التاريخ.';
 const src=(r.cite||[]).map(i=>M[i-1]).filter(x=>x&&x.id).map(x=>({n:'📨 '+(x.from.replace(/<.*/,'').replace(/"/g,'').trim()||x.from)+' · '+x.date+(x.subj?' · '+x.subj.slice(0,60):''),u:'https://mail.google.com/mail/u/0/#all/'+x.id}));
 return Object.assign(r,{src,gmq:mq,gml:mq&&!live?1:0})}
const astWait=t=>{const e=document.querySelector('#ast_l .fcm.wait');if(e&&ASTS.k==='fin')e.innerHTML='<span class="elbsp"></span>'+esc(t)};
{const f=astMsg;astMsg=function(k,m,i){let h=f.apply(this,arguments);if(k==='fin'&&m.r==='a'){if(m.gmq)h+=`<small class="gmq">🔎 بحثت في ${m.gml?'رسائل البنك المحفوظة منذ ربطها':'بريدك'} عن: <bdi dir="ltr">${esc(m.gmq)}</bdi></small>`;if(m.gml||m.gms)h+=`<div class="astg"><button type="button" class="btn g sm" data-act="${m.gms?'gm_setup':'gm_re'}" data-i="${i}">📨 ${m.gms?'كيف أفعّلها؟':gmOn()?'ابحث في بريدي كله':'اربط بريدي وابحث فيه كله'}</button></div>`}return h}}
const gmBar=()=>`<div class="gmst" id="gm_st">${gmOn()?`<span>📨 بريدك متصل للقراءة حتى ${new Date(GM.exp).toLocaleTimeString('ar-AE-u-nu-latn',{hour:'numeric',minute:'2-digit'})}</span><button type="button" class="lnk" data-act="gm_off">افصله</button>`:`<span>يستطيع البحث في بريدك عن إيصال أو خصم.</span><button type="button" class="btn g sm" data-act="gm_on">📨 ${localStorage.getItem('gm_ok')?'صِل بريدي':'اربط بريدي'}</button>`}</div>`;
const gmPaint=()=>{const e=$('#gm_st');if(e)e.outerHTML=gmBar()};
{const f=sheetAst;sheetAst=function(){const r=f.apply(this,arguments);if(ASTS.k==='fin'&&VAULT.open&&FIN.loaded&&S.aiOn){const l=$('#ast_l');if(l)l.insertAdjacentHTML('beforebegin',gmBar());if(!(window.google&&google.accounts)&&CFG.GOOGLE_CLIENT_ID)driveLoad().catch(()=>{})}return r}}
function sheetGmSetup(){openSheet(`<div class="hd"><h2>📨 تفعيل البحث في Gmail</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><div class="card"><b>مرة واحدة فقط</b><ol class="gmol"><li>افتح صفحة الخدمة من الزر أدناه بحسابك في Google.</li><li>تأكد أن المشروع المختار أعلى الصفحة هو Moeen Almarifa.</li><li>اضغط Enable، وانتظر دقيقة، ثم ارجع وأعد السؤال.</li></ol><a class="btn w" href="https://console.cloud.google.com/apis/library/gmail.googleapis.com?project=${String(CFG.GOOGLE_CLIENT_ID||'').split('-')[0]}" target="_blank" rel="noopener">افتح صفحة Gmail API</a></div><p class="spnote">الإذن للقراءة وحدها: لا يرسل التطبيق رسالة ولا يحذفها. ويمكنك سحبه في أي وقت من أذونات حسابك في Google.</p>`)}
Object.assign(A,{gm_on:()=>gmAuth().then(()=>{toast('✓ بريدك متصل للقراءة');gmPaint();if(ASTS.k==='fin')astPaint('fin')},e=>toast(e.message)),
 gm_off:()=>{GM.tok='';GM.exp=0;gmPaint();toast('فُصل البريد')},gm_setup:()=>sheetGmSetup(),
 gm_re:d=>{const C=astL('fin'),i=+d.i;let j=i;while(j>=0&&C[j].r!=='u')j--;const q=j>=0?C[j].t:'';gmAuth().then(()=>{gmPaint();if(q)astSend('fin',q)},e=>toast(e.message))}});
