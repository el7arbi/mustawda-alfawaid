/* ثبات الشريط السفلي على الآيفون (v2.29): يوقف حركة «دماغ معرفتك» أثناء التمرير وحين يخرج من الشاشة، فلا يتأخر رسم الشريط الثابت فيظهر في وسط الصفحة */
(()=>{const H=document.documentElement;let tm=0,raf=0;
 const brainVis=()=>{const b=document.querySelector('.brain');if(!b)return;const r=b.getBoundingClientRect(),vh=innerHeight||800;b.classList.toggle('off',r.bottom<0||r.top>vh)};
 addEventListener('scroll',()=>{if(!H.classList.contains('scr'))H.classList.add('scr');clearTimeout(tm);tm=setTimeout(()=>{H.classList.remove('scr');brainVis();if(typeof vpFix==='function')vpFix()},220)},{passive:true});
 addEventListener('touchend',()=>{clearTimeout(tm);tm=setTimeout(()=>{H.classList.remove('scr');brainVis()},400)},{passive:true});
 const mo=new MutationObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(brainVis)});
 const go=()=>{const a=document.getElementById('app');if(a)mo.observe(a,{childList:true});brainVis()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{brainVis();if(typeof vpFix==='function')vpFix()},60)});
})();
