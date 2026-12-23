/* السحب للأسفل للتحديث (v2.31): من أعلى الصفحة، خارج النوافذ وحقول الكتابة، يجلب آخر إصدار من التطبيق وآخر البيانات */
(()=>{const TH=72,MAX=118;let y0=null,x0=0,d=0,on=false,busy=false,el=null;
 const H=document.documentElement;
 const can=()=>!busy&&window.scrollY<=0&&!H.classList.contains('shon')&&!H.classList.contains('kbon')&&!(typeof LCREC!=='undefined'&&LCREC)&&!(document.activeElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName));
 const mk=()=>{if(el)return el;el=document.createElement('div');el.className='ptr';el.setAttribute('aria-hidden','true');el.innerHTML='<i class="ptri">↓</i><span class="ptrt"></span>';document.body.appendChild(el);return el};
 const paint=()=>{const e=mk(),p=Math.min(d,MAX),ok=d>=TH;e.style.transform=`translate(-50%,${Math.round(p-60)}px)`;e.style.opacity=String(Math.min(1,p/TH));e.classList.toggle('rdy',ok);
  e.querySelector('.ptrt').textContent=busy?'جارٍ التحديث…':ok?'أفلت للتحديث':'اسحب للتحديث';const i=e.querySelector('.ptri');i.textContent=busy?'⟳':'↓';if(!busy)i.style.transform=`rotate(${ok?180:0}deg)`};
 const reset=()=>{d=0;on=false;y0=null;if(el){el.style.transform='translate(-50%,-60px)';el.style.opacity='0'}};
 addEventListener('touchstart',e=>{if(e.touches.length!==1||!can()){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;d=0;on=false},{passive:true});
 addEventListener('touchmove',e=>{if(y0===null||busy)return;const t=e.touches[0],dy=t.clientY-y0,dx=Math.abs(t.clientX-x0);
  if(!on){if(dy>10&&dy>dx*1.5&&window.scrollY<=0)on=true;else{if(dy<0||dx>12)y0=null;return}}d=Math.max(0,dy*.55);paint()},{passive:true});
 addEventListener('touchend',async()=>{if(!on||busy){y0=null;return}if(d<TH){reset();return}busy=true;d=TH;paint();el.classList.add('spin');
  try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r)await Promise.race([r.update(),new Promise(z=>setTimeout(z,2500))])}catch(x){}
  try{if(typeof save==='function')save()}catch(x){}
  try{sessionStorage.setItem('ptr','1');if(typeof locked==='undefined'||!locked)sessionStorage.setItem('ptrOk',String(Date.now()))}catch(x){}location.reload()},{passive:true});
 addEventListener('touchcancel',()=>{if(!busy)reset()},{passive:true});
 setTimeout(()=>{try{if(sessionStorage.getItem('ptr')){sessionStorage.removeItem('ptr');_ntToast('✓ حُدِّث التطبيق · الإصدار '+APP_VER)}}catch(x){}},1600);
})();
