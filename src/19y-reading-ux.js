/* v2.85: طلبات يحيى على صفحة الكتاب وإضافته (27 ديسمبر):
   1) «النسخ التي عندك» اختيار متعدد واضح بعلامة ✓، و«🎧 صوتي»، ويُختار المصدر وحده عند إضافة ملفه.
   2) زر «!» صغير بجانب الغرض والدرجة والطريقة يفتح بطاقة تشرح معانيها، داخل الصفحة نفسها.
   4) زر «＋ فائدة» في صفحة الكتاب بلون واضح، لأنه كان يبدو غير مفعّل.
   3) زر «＋ أضف كتاباً» واضح في الواجهة بعد وجود كتب، بدل الرابط الصغير. */
const RD_DEGX=[['تأصيل','كتب الأصول والمداخل التي يُبنى عليها الفن، لضبط المصطلحات والقواعد والتقسيمات الكبرى. تناسبها طريقة «درس وتحصيل».'],
 ['تعمّق','ما بعد الأساس: الشروح الموسّعة والكتب المتخصصة في مسألة والدراسات المقارنة. هي «القراءة الاستيعابية» عند الحمود، للاتساع في الفروع والخلاف والأدلة.'],
 ['رسوخ','إعادة قراءة الكتب المؤسِّسة بعد مدة، لا كتب جديدة. قال الحمود: «إن قراءة كتاب واحد ثلاث مرات غالباً أنفع من قراءة ثلاث كتب في الموضوع نفسه»، ويعدّ التطبيق القراءات لكل كتاب.']];
function rdInfHTML(k){const row=(e,n,t)=>`<div class="rdinr"><b>${e?e+' ':''}${esc(n)}</b><span>${esc(t)}</span></div>`;
 if(k==='deg')return `<small class="rdinh">الدرجة مرحلة الكتاب في بنائك داخل تخصصك، وهي متتابعة، وخاصة بالتخصصية والشرعية:</small>`+RD_DEGX.map(([n,t],i)=>row(['١','٢','٣'][i],n,t)).join('')+`<small class="rdinh">قد ينتقل الكتاب الواحد بينها: تقرؤه تأصيلاً، ثم تعود إليه بعد سنوات قراءةَ رسوخ.</small>`;
 if(k==='pur')return `<small class="rdinh">الغرض: لماذا تقرأ هذا الكتاب؟ ويُحكم على الكتاب بغرض قراءته لا بموضوعه.</small>`+RD_PUR.map(p=>row(p[1],p[2],p[3])).join('');
 return `<small class="rdinh">الطريقة: كيف تقرأ هذا الكتاب؟ وقد تختلف داخل الكتاب الواحد من فصل إلى فصل.</small>`+RD_METH.map(m=>row(m[1],m[2],m[4]||m[3])).join('')}
function rdInfBtn(k){return `<button type="button" class="rdinb" data-act="rd_inf" data-k="${k}" aria-label="ما معناها؟">!</button>`}
A.rd_inf=d=>{const k=d.k,box=$('#rd_inf_'+k);if(box){box.hidden=!box.hidden;return}};
{const _e=sheetRdEdit;sheetRdEdit=function(id){const r=_e.apply(this,arguments);try{const S1=$('#sheet');if(!S1)return r;
  const lab=t=>[...S1.querySelectorAll('label.l')].find(l=>l.textContent.trim()===t);
  [['غرض القراءة','pur'],['الدرجة','deg'],['طريقة القراءة','meth']].forEach(([t,k])=>{const l=lab(t);if(!l||l.querySelector('.rdinb'))return;l.classList.add('rdlh');l.insertAdjacentHTML('beforeend',rdInfBtn(k));l.insertAdjacentHTML('afterend',`<div class="card rdinf" id="rd_inf_${k}" hidden>${rdInfHTML(k)}</div>`)});
  const ls=lab('المصادر');if(ls){const b=id?rdB(id):null,seg=ls.nextElementSibling;ls.innerHTML='النسخ التي عندك <small class="muted">(يمكن اختيار أكثر من واحدة)</small>';
   if(seg&&seg.classList.contains('rdseg')){seg.classList.add('rdmulti');if(!$('#rd_sa'))seg.insertAdjacentHTML('beforeend',`<label><input type="checkbox" id="rd_sa" ${b&&(b.src||{}).ab?'checked':''}><span>🎧 صوتي</span></label>`)}}}catch(e){}return r}}
/* المصدر الصوتي يُحفظ، ويُختار المصدر وحده مع ملفه */
{const _s=rdBSave;rdBSave=function(){const sa=$('#rd_sa'),ab=sa?sa.checked:null,F=S.rdF||{},R=rdSt(),ids=new Set(R.b.map(b=>b.id)),P=S.rdPend||{},pd=!!P.pdf,pa=!!P.aud;
 const r=_s.apply(this,arguments);try{const b=F.id?rdB(F.id):R.b.find(x=>!ids.has(x.id));if(b){b.src=b.src||{};if(ab!==null)b.src.ab=ab?1:0;if(pd)b.src.eb=1;if(pa)b.src.ab=1;prefsSave()}}catch(e){}return r}}
{const _h=rdHasSet;rdHasSet=function(id,k,v){const r=_h.apply(this,arguments);try{if(v){const b=rdB(id);if(b){b.src=b.src||{};const f=k==='pdf'?'eb':'ab';if(!b.src[f]){b.src[f]=1;prefsSave()}}}}catch(e){}return r}}
/* صفحة الكتاب: «🎧 صوتي» بين مصادره */
{const _b=rdBookView;rdBookView=function(b0){let h=_b.apply(this,arguments);try{h=h.replace(/class="btn g" data-act="rd_fw"/g,'class="btn g rdfwb" data-act="rd_fw"')}catch(e){}try{const b=b0||rdB(S.rdB);if(b&&(b.src||{}).ab&&!/<span>🎧 صوتي<\/span>/.test(h))h=h.replace(/(<div class="rdsrcs">(?:<span>📕 ورقي<\/span>)?(?:<span>📱 إلكتروني<\/span>)?)/,'$1<span>🎧 صوتي</span>')}catch(e){}return h}}
/* زر الإضافة الواضح */
{const _r=rdView;rdView=function(){let h=_r.apply(this,arguments);try{
  h=h.replace('<a class="lnk" data-act="rd_add">＋ كتاب</a></div><div class="rdnows">','</div><div class="rdnows">');
  h=h.replace('<a class="lnk" data-act="rd_add">＋ أضف كتاباً</a>','<button type="button" class="btn g sm rdaddb" data-act="rd_add">＋ أضف كتاباً</button>');
  if(!/rdempty/.test(h)){const i=h.indexOf('<div class="rdnows">');if(i>=0){const e=rdDivEnd(h,i);if(e>0)h=h.slice(0,e)+`<button type="button" class="card rdaddc" data-act="rd_add"><span>＋</span><b>أضف كتاباً</b><small>ابحث بالعنوان، فيُجلب غلافه وعدد صفحاته</small></button>`+h.slice(e)}}}catch(e){}return h}}
function rdDivEnd(h,i){const re=/<div\b|<\/div>/g;re.lastIndex=i;let d=0,m;while((m=re.exec(h))){if(m[0]==='</div>'){d--;if(d===0)return re.lastIndex}else d++}return -1}
