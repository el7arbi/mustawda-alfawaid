/* ——— بطاقة التحديث (طلب يحيى 29 ديسمبر 2026) ———
   أول مرة يُفتح فيها التطبيق بعد إصدار جديد تظهر بطاقة للعلم فقط، وزرها «حسناً». لا تعود إلا مع الإصدار الذي يليه.
   محفوظة على الجهاز (localStorage verSeen)، فتظهر مرة على كل جهاز. والجهاز الجديد لا تظهر له، ولا مع نسخة أقدم فُتحت دون اتصال. */
const VC_HAD=(()=>{try{return !!localStorage.getItem('prefs')}catch(e){return false}})();
const vcNew=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);return x[0]!==y[0]?x[0]>y[0]:(x[1]||0)>(y[1]||0)};
const vcSeen=v=>{try{if(v===undefined)return localStorage.getItem('verSeen')||'';localStorage.setItem('verSeen',v)}catch(e){return APP_VER}};
function vcDue(){const s=vcSeen();if(!s){if(VC_HAD)return true;vcSeen(APP_VER);return false}return vcNew(APP_VER,s)}
function vcShow(){if(document.getElementById('verc'))return;const e=document.createElement('div');e.id='verc';
 e.innerHTML=`<div class="vcb" role="dialog" aria-modal="true" aria-labelledby="vc_t"><img src="quill-sm.png" alt=""><b id="vc_t">تم تحديث التطبيق</b><p>يعمل الآن بالإصدار <bdi>${APP_VER}</bdi></p><small>${esc(CHLOG[0][2])}</small><button type="button" class="btn w" data-act="vc_ok">حسناً</button><button type="button" class="lnk" data-act="vc_more">ما الجديد؟</button></div>`;
 document.body.appendChild(e);const b=e.querySelector('.btn');if(b)b.focus({preventScroll:true})}
const vcHide=()=>{vcSeen(APP_VER);const e=document.getElementById('verc');if(e)e.remove()};
Object.assign(A,{vc_ok:()=>vcHide(),vc_more:()=>{vcHide();try{closeSheet()}catch(e){}A.set_sec?A.set_sec({p:'about'}):0}});
/* تنتظر الدخول وفتح قفل الوجه، ولا تقاطع نافذة مفتوحة ولا كتابة */
if(vcDue()){const iv=setInterval(()=>{if(!user||locked||document.documentElement.classList.contains('shon'))return;const l=document.getElementById('lock');if(l&&l.classList.contains('on'))return;
 const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;clearInterval(iv);vcShow()},900)}
