/* ——— «النوع»: قائمة فرعية لكل صنف (طلب يحيى 29 ديسمبر 2026: «وهكذا في باقي الأصناف») ———
   اختيارية، ويصح اختيار أكثر من نوع. تُحفظ في meta.ty=[الأنواع]. التعليم والاشتراكات لهما قائمتاهما. */
const FIN_TY={'طعام ومطاعم':['غداء','عشاء','إفطار','وجبة خفيفة','مشروب ساخن','حلو'],
 'بقالة وسوبرماركت':['مقاضي البيت','خضار وفواكه','لحوم وأسماك','منظفات','مياه شرب'],
 'السيارة':['صيانة','غسيل','إطارات وزيت','تأمين','تجديد الملكية','مخالفة'],
 'وقود ومواصلات':['وقود','سالك أو درب','مواقف','أجرة'],
 'كهرباء وماء':['كهرباء','ماء','تبريد'],
 'اتصالات وإنترنت':['هاتف','إنترنت منزلي','رصيد','جهاز بالتقسيط'],
 'غاز':['أسطوانة','فاتورة الغاز'],
 'رسوم ومعاملات':['إقامة','هوية أو جواز','رخصة','محكمة وتصديقات','رسوم بنكية','بلدية'],
 'فواتير وخدمات':['نظافة','توصيل وشحن','خدمة منزلية'],
 'سكن وإيجار':['إيجار','رسوم خدمات','تأمين'],
 'أثاث وأجهزة منزلية':['أثاث','أجهزة كهربائية','مطبخ','ستائر ومفروشات','حديقة'],
 'صحة':['طبيب','صيدلية','أسنان','تحاليل وأشعة','نظارات','تأمين صحي'],
 'ملابس وتسوق':['ملابس','أحذية','إلكترونيات','عطور','مستلزمات'],
 'عناية شخصية':['حلاقة','صالون','مستحضرات'],
 'هدايا ومناسبات':['هدية','عيدية','زواج','مولود','ضيافة'],
 'أبناء وأسرة':['مصروف','حضانة','ألعاب','نقد للبيت'],
 'صدقات وزكاة':['صدقة','زكاة','كفالة','وقف'],
 'ترفيه وفعاليات':['مهرجان','ملاهٍ','سينما','معرض','نادٍ','ألعاب','فندق'],
 'نزهة وسفر':['نزهة','تذاكر','فندق','تأشيرة','مصاريف الرحلة'],
 'صيانة وإصلاحات':['سباكة','كهرباء','تكييف','نجارة','دهان','أجهزة'],
 'أقساط وتمويل':['قسط السيارة','تمويل المنزل','قرض شخصي','بطاقة ائتمان','تقسيط مشتريات','دين لشخص'],
 'عمالة منزلية':['راتب','مكافأة','تذكرة سفر','إقامة وفحص','مكتب استقدام','مستلزمات']};
/* أنواع سابقة (قبل 3.16): تبقى في الحركات المسجّلة بها، ولا تُعرض للجديد */
const FIN_TY_OLD={'طعام ومطاعم':['مطعم','قهوة','توصيل']};
const TY_ST={fa:[],tx:[]};
const tyGet=eid=>{if(TY_ST[eid])return TY_ST[eid];const r=FBX.rows.find(x=>x.id===eid);return r?(r.ty=r.ty||[]):[]};
const tyClean=(L,cat)=>{const O=(FIN_TY[cat]||[]).concat(FIN_TY_OLD[cat]||[]),R=(L||[]).filter(t=>O.includes(t));return R.length?R:null};
function tyBox(eid,cat){const O0=FIN_TY[cat];if(!O0)return '';const L=tyGet(eid),O=O0.concat((FIN_TY_OLD[cat]||[]).filter(t=>L.includes(t)));return `<div class="who tybox" data-eid="${eid}"><div class="whoh"><small>النوع <i>(اختياري)</i></small></div><div class="chips">${O.map(t=>`<button type="button" class="chip ${L.includes(t)?'on':''}" data-act="ty_tg" data-eid="${eid}" data-v="${esc(t)}" aria-pressed="${L.includes(t)}">${esc(t)}</button>`).join('')}</div></div>`}
Object.assign(A,{ty_tg:(d,el)=>{const L=tyGet(d.eid),i=L.indexOf(d.v);if(i>=0)L.splice(i,1);else L.push(d.v);el.classList.toggle('on',i<0);el.setAttribute('aria-pressed',i<0)}});
{const _s=sheetFbx;sheetFbx=function(){const o=_s.apply(this,arguments);FBX.rows.forEach(r=>{if(r.dup)return;const w=document.querySelector(`#fbx_l .who[data-w="${r.id}"]`);if(w)w.insertAdjacentHTML('afterend',tyBox(r.id,r.cat))});return o}}
{const _s=sheetFinAdd;sheetFinAdd=function(cat,kind){TY_ST.fa=[];const r=_s.apply(this,arguments);if(kind!=='in'){const b=$('#sheet .fasave');b&&b.insertAdjacentHTML('beforebegin',tyBox('fa',cat))}return r}}
/* تبديل البند في شاشة الإضافة المفردة يبدّل القائمتين: النوع والاشتراكات */
{const _c=A.fa_cat;A.fa_cat=function(d){const r=_c.apply(this,arguments),b=$('#sheet .fasave');if(!b||!FIN.add)return r;TY_ST.fa=[];document.querySelectorAll('#sheet .tybox,#sheet .subbox').forEach(x=>x.remove());if(FIN.add.kind!=='in')b.insertAdjacentHTML('beforebegin',d.c===SUB_CAT?subBox('fa'):tyBox('fa',d.c));return r}}
let TY_PEND=null;
{const _f=A.fa_save;A.fa_save=async function(){const ad=FIN.add;TY_PEND=ad&&ad.kind!=='in'?tyClean(TY_ST.fa,ad.cat):null;try{return await _f.apply(this,arguments)}finally{TY_PEND=null}}}
{const _p=finPut;finPut=function(t,x){if(TY_PEND&&t==='fin_tx'&&x&&!(x.meta&&x.meta.ty)){x.meta={...(x.meta||{}),ty:TY_PEND};TY_PEND=null}return _p.apply(this,arguments)}}
{const _s=sheetFinTx;sheetFinTx=function(id){const r=_s.apply(this,arguments),x=FIN.tx.find(t=>t.id===id);TY_ST.tx=[...((x&&x.meta&&x.meta.ty)||[])];const c=$('#tx_c'),k=$('#tx_k'),put=()=>{document.querySelectorAll('#sheet .tybox').forEach(o=>o.remove());if(k.value==='out')c.insertAdjacentHTML('afterend',tyBox('tx',c.value))};if(c&&k){put();c.addEventListener('change',put);k.addEventListener('change',put)}return r}}
{const _t=A.tx_save;A.tx_save=async function(d){const x=FIN.tx.find(t=>t.id===d.id);if(x){const c=$('#tx_c'),k=$('#tx_k');x.meta={...(x.meta||{})};const L=c&&k&&k.value==='out'?tyClean(TY_ST.tx,c.value):null;if(L)x.meta.ty=L;else delete x.meta.ty}return _t.apply(this,arguments)}}
{const _t=finTxRow;finTxRow=function(x){const h=_t.apply(this,arguments),L=x.meta&&x.meta.ty;return L&&L.length?h.replace('</small></span><b class="fta',` · ${L.map(esc).join('، ')}</small></span><b class="fta`):h}}
