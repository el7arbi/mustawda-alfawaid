/* اختيار تصميم المنشور من صفحة النشر (v2.38): يتغير التصميم فوراً، ويُحفظ اختيارك للفائدة فيستعمله النشر الأسبوعي أيضاً */
Object.assign(A,{p_grp:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;PREFS.pubGrp=PREFS.pubGrp||{};
 if(d.g)PREFS.pubGrp[i.id]=d.g;else delete PREFS.pubGrp[i.id];try{prefsSave()}catch(e){}
 const w=$('#p_grpw');if(w)w.outerHTML=pubGrpRow(i);GIPUB=null;const im=$('#p_imgw');if(im)im.innerHTML='<div class="spnote">جارٍ تجهيز التصميم…</div>';
 try{await drawSlide(i)}catch(e){toast('تعذّر تحديث التصميم: '+(e.message||e))}}});

/* تنبيهات مشكلة الدفع في المالية (v2.39) */
A.fb_done=d=>{const b=(PREFS.finBill||[]).find(x=>x.id===d.id);if(!b)return;b.done=1;prefsSave();render();toast('✓ أُزيل التنبيه')};
A.fb_open=()=>{FIN.sec='dash';render();setTimeout(()=>{const r=$('.fbill');r&&r.scrollIntoView({block:'start',behavior:'smooth'})},60)};

/* اقتراح التصميم من مضمون الفائدة (v2.39): يُطلب مرة لكل فائدة ويُحفظ، والقرار لك */
const PUB_SUG_W={};
function pubSugOf(i){const s=(PREFS.pubSug||{})[i.id];if(s&&s.g&&s.h===pubSugHash(i))return s;return PUB_SUG_W[i.id]?'wait':null}
const pubSugHash=i=>pubHash(i);
async function pubSuggest(i){if(!S.aiOn||!i||PUB_SUG_W[i.id]||(PREFS.pubGrp||{})[i.id])return;const s=(PREFS.pubSug||{})[i.id];if(s&&s.h===pubSugHash(i))return;
 PUB_SUG_W[i.id]=1;const rw=()=>{const w=$('#p_grpw');if(w)w.outerHTML=pubGrpRow(i)};rw();
 try{const r=await aiJ('pubgrp',{text:((i.title?i.title+'\n':'')+(i.text||'')).slice(0,1800),field:i.field||''});if(r&&r.g&&CARD_PALS[r.g]){PREFS.pubSug=PREFS.pubSug||{};PREFS.pubSug[i.id]={g:r.g,why:r.why||'',h:pubSugHash(i)};
  const K=Object.keys(PREFS.pubSug);if(K.length>400)K.slice(0,K.length-400).forEach(k=>delete PREFS.pubSug[k]);try{prefsSave()}catch(e){}}}
 catch(e){console.warn('pubgrp',e)}finally{delete PUB_SUG_W[i.id];rw()}}

/* نص البطاقة: العودة إلى نص الفائدة الأصلي (v2.42) */
A.p_ctreset=async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const e=$('#p_ct');if(e)e.value=cardText0(i);await drawSlide(i);toast('أُعيد نص البطاقة الأصلي')};

/* بطاقات المنصات في صفحة النشر مطوية، وتُفتح المطلوبة بضغطة على عنوانها (v2.42) */
let PUBOPEN=new Set();
function pubFold(){document.querySelectorAll('#sheet .card.pub').forEach(c=>{const h=c.querySelector('.ph');if(!h)return;const k=/إكس/.test(h.textContent)?'x':/إنستغرام/.test(h.textContent)?'ig':/واتساب/.test(h.textContent)?'wa':/فيسبوك/.test(h.textContent)?'fb':'';if(!k)return;
 c.classList.add('pubf');c.dataset.pk=k;c.classList.toggle('open',PUBOPEN.has(k));if(!h.querySelector('.pfch'))h.insertAdjacentHTML('beforeend','<span class="pfch" aria-hidden="true">⌄</span>');
 h.onclick=e=>{if(e.target.closest('a,button'))return;const o=!c.classList.contains('open');c.classList.toggle('open',o);if(o){PUBOPEN.add(k);setTimeout(()=>c.scrollIntoView({block:'nearest',behavior:'smooth'}),60)}else PUBOPEN.delete(k)}})}

/* زر القمر في الأعلى: كان يبدّل وضعاً ليلياً لا يظهر إلا في «كلاسيكي»، فصار يفتح مبدّل المظهر السريع (v2.42) */
function sheetLook(){const cur=document.documentElement.dataset.skin||'cosmos';
 const SK=[['cosmos','🌌','كوكبة','نهار وغسق وليل بحسب الوقت'],['ink','📜','كُنّاشة','ورق المخطوط وخط شهرزاد'],['ed','📰','تحرير','أبيض وأسود بخطوط واضحة'],['classic','🗂','كلاسيكي','الهادئ الأول، وفيه وضع ليلي']];
 openSheet(`<div class="hd"><h2>🎨 المظهر</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="setlist">${SK.map(([k,e,n,d])=>`<button class="setrow ${cur===k?'on':''}" data-act="look_skin" data-p="${k}"><span class="sei">${e}</span><span class="set"><b>${n}${cur===k?' ✓':''}</b><small>${d}</small></span></button>`).join('')}</div>
 ${cur==='classic'?`<button class="btn w" style="width:100%;margin-top:10px" data-act="look_dark">🌙 ${document.documentElement.dataset.theme==='dark'?'الوضع النهاري':'الوضع الليلي'}</button>`:''}${document.documentElement.dataset.skin==='ed'?`<button class="btn w" style="width:100%;margin-top:10px" data-act="look_edn">${edDark()?'☀️ الوضع النهاري':'🌙 الوضع الليلي'}</button>`:''}
 ${cur==='cosmos'?todCard():''}<div class="spnote" style="margin-top:8px">والمزيد في الإعدادات ← المظهر.</div>`)}
Object.assign(A,{look_skin:d=>{document.documentElement.dataset.skin=d.p;localStorage.setItem('skin',d.p);applyTod();render();sheetLook()},
 look_edn:()=>{edDarkSet(!edDark());sheetLook()},look_dark:()=>{const t=document.documentElement.dataset.theme==='dark'?'':'dark';document.documentElement.dataset.theme=t;S.theme=t||'light';localStorage.setItem('theme',S.theme);sheetLook()}});
