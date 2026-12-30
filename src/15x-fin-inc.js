/* ——— 3.21: صورة للدخل الإضافي (طلب يحيى 30 ديسمبر 2026) ———
   يصوّر الحوالة أو الإيصال أو الشيك الذي باسمه، فتُملأ حقول النموذج المفتوح نفسه، وما كتبه بيده لا يُمس. لا تُحفظ الصورة، ولا يُقرأ من رقم الحساب إلا آخر أربعة. */
const XIN_BK=s=>{s=String(s||'').toLowerCase();if(!s)return '';const b=FIN_BANKS.find(b=>b[0]!=='other'&&b[0]!=='cash'&&(s===b[0]||s.includes(b[1].toLowerCase())||(b[4]&&s===b[4].toLowerCase())));return b?b[0]:''};
/* الحساب: بآخر أربعة أرقام، وإلا فبالبنك إن كان له فيه حساب واحد. وإن تعددت حساباته فيه اختير الجاري مع التنبيه */
function xinAcc(it){const m=it.l4&&finAccMatch(it.l4);if(m)return {a:m,sure:1};const k=XIN_BK(it.bank),L=k?finPayAccs().filter(a=>a.b===k&&!finOwe(a)):[];return {a:L.find(a=>a.t==='cur')||L[0]||null,sure:0,n:L.length}}
const xinSay=(h,c)=>{const s=$('#xin_h');if(s){s.innerHTML=h;s.className='xinh '+(c||'muted')}};
const XIN_H=()=>S.aiOn?'صوّر الحوالة أو الإيصال أو الشيك فتُملأ الحقول. ولا تُحفظ الصورة.':'قراءة الصورة تحتاج تفعيل الذكاء من الإعدادات.';
async function xinPhoto(f){const ad=FIN.add,b=document.querySelector('#sheet [data-act=xin_cam]');if(!ad)return;if(b)b.disabled=true;xinSay('<span class="elbsp"></span> يقرأ الصورة…');const live=()=>FIN.add===ad&&!!$('#fa_a');
 try{const img=await imgToJpeg(f),r=await aiJ('finx',{kind:'income',img,cats:FIN_IN.map(c=>c[0]).filter(c=>c!=='راتب'),today:finToday()}),it=(r.items||[])[0];if(!live())return;
  if(!it){xinSay('لم أجد مبلغاً واضحاً. أعد التصوير بإضاءة أوضح، أو اكتب المبلغ.','neg');return}
  if(it.dir==='out'){xinSay('يبدو أن هذا مبلغ خرج منك، ومكانه «أضف مصروفات». لم أملأ شيئاً.','neg');return}
  const W=[],P=ad.ph||{},em=(e,k)=>!e.value.trim()||e.value===P[k],a=$('#fa_a'),n=$('#fa_n'),d=$('#fa_dt'),c=curN(it.cur);
  if(em(a,'a')){a.value='';if(c==='AED'||c==='USD'){a.value=it.amount;CU.fa=c==='USD'?'USD':'';cuDraw('fa')}else W.push('المبلغ في الصورة <bdi dir="ltr">'+it.amount+' '+esc(c)+'</bdi>، فاكتبه بالدرهم كما وصلك.')}
  if(!ad.catT){const cb=[...document.querySelectorAll('#sheet .fqin [data-c]')].find(x=>x.dataset.c===it.cat);if(cb)cb.click();ad.catT=0}
  if(n&&em(n,'n'))n.value=[it.payer,it.note].filter(Boolean).join(' · ').slice(0,120);
  if(d&&em(d,'d')&&!ad.day&&it.date&&it.date!==finToday()){d.value=it.date;d.dispatchEvent(new Event('change'))}
  ad.ph={a:a.value,n:n?n.value:'',d:d?d.value:''};
  const m=xinAcc(it);if(m.a&&!ad.accT){A.fa_set({k:'acc',v:m.a.id});ad.accT=0}
  if(it.l4&&!m.sure)W.push('رقم الحساب في الصورة ينتهي بـ <bdi dir="ltr">'+esc(it.l4)+'</bdi>، وليس بين حساباتك المسجّلة. راجع «إلى».');
  if(it.st==='req')W.push('هذه صورة طلب تحويل. سجّله حين يصلك المبلغ.');
  if(it.fee)W.push('الرسوم على المستفيد، فقد يصلك أقل بقليل.');
  if(it.date&&finIsDup({kind:'in',amount:finAed(it.amount,c==='USD'?'USD':''),date:it.date}))W.push('يبدو أنه مسجّل من قبل.');
  if((r.items||[]).length>1)W.push('في الصورة أكثر من مبلغ، وهذا أولها.');
  xinSay('✓ قُرئت الصورة'+(d&&d.value?'، وتاريخها '+esc(finDay(new Date(d.value+'T12:00').getTime())):'')+'. راجع الحقول ثم سجّل.'+W.map(w=>'<span class="xw">⚠️ '+w+'</span>').join(''),'ok')}
 catch(e){if(live())xinSay('تعذّرت قراءة الصورة: '+esc(e.message||String(e)),'neg')}
 finally{if(b)b.disabled=false}}
{const _x=sheetFinXin;sheetFinXin=function(){_x.apply(this,arguments);const h=$('#sheet .hd');if(!h||!FIN.add)return;h.insertAdjacentHTML('afterend',`<div class="obph"><button type="button" class="btn g" data-act="xin_cam">📷 صورة</button><small class="xinh muted" id="xin_h">${XIN_H()}</small></div><input type="file" id="xin_f" accept="image/*" hidden>`);
 const f=$('#xin_f');f.onchange=()=>{const x=(f.files||[])[0];f.value='';if(x)xinPhoto(x)};
 const q=$('#sheet .fqin');q&&q.addEventListener('click',e=>{if(e.target.closest('[data-c]')&&FIN.add)FIN.add.catT=1});const p=$('#fa_pp_acc');p&&p.addEventListener('click',e=>{if(e.target.closest('[data-act=fa_set]')&&FIN.add)FIN.add.accT=1})}}
Object.assign(A,{xin_cam:()=>{if(!S.aiOn){toast('قراءة الصورة تحتاج تفعيل الذكاء من الإعدادات');return}const f=$('#xin_f');if(f)f.click()}});
