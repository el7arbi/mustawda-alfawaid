/* اختيار تصميم المنشور من صفحة النشر (v2.38): يتغير التصميم فوراً، ويُحفظ اختيارك للفائدة فيستعمله النشر الأسبوعي أيضاً */
Object.assign(A,{p_grp:async d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;PREFS.pubGrp=PREFS.pubGrp||{};
 if(d.g)PREFS.pubGrp[i.id]=d.g;else delete PREFS.pubGrp[i.id];try{prefsSave()}catch(e){}
 const w=$('#p_grpw');if(w)w.outerHTML=pubGrpRow(i);GIPUB=null;const im=$('#p_imgw');if(im)im.innerHTML='<div class="spnote">جارٍ تجهيز التصميم…</div>';
 try{await drawSlide(i)}catch(e){toast('تعذّر تحديث التصميم: '+(e.message||e))}}});
