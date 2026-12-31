/* 2.72: إضافة برنامج تعليمي (طلب يحيى 26 ديسمبر 2026):
   أ) بعد «اجلب الحلقات» يقترح الذكاء التخصص من عناوين الحلقات فيُختار تلقائياً، ويبقى التعديل بيدك.
   ب) إن تركت اسم البرنامج فارغاً عند الحفظ يختار الذكاء اسماً من الرابط وعناوين الحلقات.
   ج) خمسة تخصصات جديدة: فكري، واجتماعي، وتاريخي، وسياسي، ووثائقي (في LP_SH).
   2.73: «مزيد من التفاصيل» (المحاضر أو الضيف، والبودكاست أو القناة) يملؤها الذكاء عند الجلب، وتظهر تحت اسم البرنامج في القائمة.
   وغلاف يصممه Claude (SVG يُرسم صورةً ويُرفع إلى المخزن) حين لا يأتي غلاف من المصدر ولا ترفعه بنفسك. */
function lpLocalSec(hay){hay=String(hay||'');return /أحمد سالم/.test(hay)?'أحمد سالم':/وثائقي|وثائقية|documentary/i.test(hay)?'وثائقي':/تاريخ|حضارة|الدولة العثمانية|العباسي|الأموي|history/i.test(hay)?'تاريخي':/سياس|انتخاب|حكم|دولة|politic/i.test(hay)?'سياسي':/اجتماع|مجتمع|ظاهرة|sociolog/i.test(hay)?'اجتماعي':/فكر|نهضة|حداثة|تيارات/.test(hay)?'فكري':/سيرة|نبوي|قرآن|إسلام|شرع|فقه|حديث|عقيدة/.test(hay)?'ديني':/قانون|تشريع|محكمة|قضاء/.test(hay)?'قانوني':/فلسف|philosoph/i.test(hay)?'فلسفي':/زوج|أسر|تربية|أبناء/.test(hay)?'أسري':/برمجة|تقني|ذكاء اصطناعي|حاسوب/.test(hay)?'تقني':/نفس|علاج|قلق|شخصية|psycho/i.test(hay)?'نفسي':''}
function lpMetaIn(){const L=lpTsLines().map(x=>x.t).filter(Boolean),J=S.lpLastJ||{};return {url:(($('#lp_url')||{}).value||'').trim(),title:(($('#lp_t')||{}).value||'').trim()||J.title||'',ch:J.ch||'',eps:L.slice(0,40),secs:LP_SH.map(x=>x[0])}}
async function lpMetaGet(){const I=lpMetaIn();if(!I.eps.length&&!I.url)return null;if(!S.aiOn)return {title:'',sec:lpLocalSec(I.title+' '+I.eps.join(' ')),local:1};
 try{const j=await aiJ('lpmeta',I);return j&&(j.title||j.sec)?j:{title:'',sec:lpLocalSec(I.title+' '+I.eps.join(' ')),local:1}}catch(e){return {title:'',sec:lpLocalSec(I.title+' '+I.eps.join(' ')),local:1}}}
function lpMetaShow(M){if(!M)return;const m=$('#lp_fmsg'),t=$('#lp_t');
 if(M.sec&&!S.lpEdit&&!(S.lpF&&S.lpF.shMan)&&LP_SH.some(x=>x[0]===M.sec)){A.lp_fsh({v:M.sec});const note=$('#sheet #lp_shn')||(()=>{const c=$('#sheet #lp_shs');if(!c)return null;c.insertAdjacentHTML('afterend','<small class="muted lpshn" id="lp_shn"></small>');return $('#sheet #lp_shn')})();if(note)note.textContent='✨ اخترتُ «'+M.sec+'» من عناوين الحلقات'+(M.why?': '+M.why:'')+'. غيّره إن شئت.'}
 if(M.title&&t&&!t.value.trim()){t.placeholder='مقترح: '+M.title+' (يُعتمد إن تركته فارغاً)';S.lpMetaT=M.title}
 {const a=$('#lp_spk'),b=$('#lp_chan'),J=S.lpLastJ||{};let f=0;if(a&&!a.value.trim()&&M.spk){a.value=M.spk;f=1}if(b&&!b.value.trim()&&(M.chan||J.ch)){b.value=M.chan||J.ch;f=1}if(f)lpMoreSum(1)}
 if(m&&M.sec&&!S.lpEdit&&!(S.lpF&&S.lpF.shMan))m.textContent=(m.textContent?m.textContent+' · ':'')+'التخصص المقترح: '+M.sec}
{const _f=A.lp_fetch;A.lp_fetch=async function(){S.lpMetaT='';S.lpLastJ=null;const t0=$('#lp_t'),was=t0?t0.value.trim():'';const r=await _f.apply(this,arguments);try{const t=$('#lp_t');if(t&&!was&&t.value.trim()&&S.aiOn){S.lpLastJ=Object.assign({},S.lpLastJ||{},{title:t.value.trim()});t.value=''}
  if(lpTsLines().length){const M=await lpMetaGet();lpMetaShow(M);const t2=$('#lp_t');if(t2&&!t2.value.trim()&&!S.lpMetaT&&S.lpLastJ&&S.lpLastJ.title)t2.value=S.lpLastJ.title}}catch(e){}return r}}
{const _sh=A.lp_fsh;A.lp_fsh=function(d,el){if(el&&S.lpF)S.lpF.shMan=1;const n=$('#lp_shn');if(el&&n)n.textContent='';return _sh.apply(this,arguments)}}
{const _sv=A.lp_save;A.lp_save=async function(d){const t=$('#lp_t');if(t&&!t.value.trim()){
  let nm=S.lpMetaT||'';if(!nm&&(lpTsLines().length||(($('#lp_url')||{}).value||'').trim())){if(!S.aiOn){toast('اكتب اسم البرنامج، أو فعّل الذكاء ليختاره');return}toast('✨ يختار اسماً للبرنامج…');const M=await lpMetaGet();nm=M&&M.title||'';if(M&&M.sec&&!S.lpEdit&&!(S.lpF&&S.lpF.shMan))A.lp_fsh({v:M.sec});if(M)lpMetaShow(M)}
  if(nm){t.value=nm;toast('✨ الاسم: '+nm+' — يمكنك تعديله لاحقاً')}}
 const spk=(($('#lp_spk')||{}).value||'').trim(),chan=(($('#lp_chan')||{}).value||'').trim(),cst=S.lpCst||'',eid=S.lpEdit,before=new Set(lpProgs().map(p=>p.id));
 const r=await _sv.apply(this,arguments);
 try{const p=eid?lpGet(eid):lpProgs().find(x=>!before.has(x.id));const ok=p&&(eid?!document.querySelector('#sheet.on #lp_t'):true);if(ok){p.lp.spk=spk;p.lp.chan=chan;if(cst)p.lp.cst=cst;save();render();if(!p.lp.cov&&S.aiOn)lpCoverAuto(p)}}catch(e){}
 return r}}
{const _n=sheetLpNew;sheetLpNew=function(id){S.lpMetaT='';S.lpLastJ=null;const r=_n.apply(this,arguments);try{if(S.lpF)S.lpF.shMan=S.lpEdit?1:0;const p=S.lpEdit?lpGet(S.lpEdit):null,L=p?p.lp:{};S.lpCst=L.cst||'';
  const t=$('#lp_t');if(t&&!S.lpEdit)t.placeholder='اتركه فارغاً ليختاره الذكاء بعد جلب الحلقات';
  if(t&&!$('#lp_more'))t.insertAdjacentHTML('afterend',`<details class="lpmore" id="lp_more"><summary>مزيد من التفاصيل <small id="lp_moresum"></small></summary>
   <label class="l">المحاضر أو الضيف أو المتحدث (اختياري)</label><input id="lp_spk" class="f" maxlength="120" value="${esc(L.spk||'')}" placeholder="مثل: د. فلان الفلاني">
   <label class="l">البودكاست أو القناة أو قائمة التشغيل (اختياري)</label><input id="lp_chan" class="f" maxlength="160" value="${esc(L.chan||'')}" placeholder="مثل: بودكاست فنجان">
   <small class="muted">يملؤهما الذكاء عند «اجلب الحلقات»، ويظهر المحاضر تحت اسم البرنامج في القائمة.</small></details>`);
  lpMoreSum(0);
  const cv=$('#sheet .lpcovf');if(cv&&!$('#lp_cai')){const up=cv.querySelector('[data-act=lp_covup]');if(up)up.insertAdjacentHTML('afterend','<button type="button" class="btn g" id="lp_cai" data-act="lp_covai">✨ صمّم غلافاً</button>');
   cv.insertAdjacentHTML('afterend',`<div class="lpchips lpcst" id="lp_cst"><small class="muted">أسلوب الغلاف:</small><button type="button" class="chip ${!S.lpCst?'on':''}" data-act="lp_cst" data-v="">تلقائي</button>${LP_CST.map(([k,n])=>`<button type="button" class="chip ${S.lpCst===k?'on':''}" data-act="lp_cst" data-v="${k}">${n}</button>`).join('')}</div>`)}
 }catch(e){}return r}}
function lpMoreSum(auto){const o=$('#lp_moresum');if(!o)return;const a=(($('#lp_spk')||{}).value||'').trim(),b=(($('#lp_chan')||{}).value||'').trim();o.textContent=[a,b].filter(Boolean).length?'· '+[a,b].filter(Boolean).join(' · ')+(auto?' ✨':''):''}
document.addEventListener('input',e=>{if(e.target&&(e.target.id==='lp_spk'||e.target.id==='lp_chan'))lpMoreSum(0)});
/* المحاضر تحت اسم البرنامج في القائمة وفي رأس صفحته */
const lpWho=p=>{const L=p.lp||{},a=String(L.spk||'').trim(),b=String(L.chan||'').trim();return [a,b&&b!==p.title?b:''].filter(Boolean).join(' · ')};
{const _c=lpCard;lpCard=function(p){let h=_c.apply(this,arguments);const w=lpWho(p);if(!w)return h;const i=h.indexOf('<span class="lpct">');if(i<0)return h;const j=h.indexOf('<small>',i);if(j<0)return h;return h.slice(0,j)+`<span class="lpspk">🎙 ${esc(w)}</span>`+h.slice(j)}}
{const _v=vLpSec;vLpSec=function(){let h=_v.apply(this,arguments);try{const p=S.lpId&&lpGet(S.lpId),w=p&&lpWho(p);if(w){const i=h.indexOf('</h2></div>');if(i>=0)h=h.slice(0,i+11)+`<div class="lpspk lpspkh">🎙 ${esc(w)}</div>`+h.slice(i+11)}}catch(e){}return h}}
/* الغلاف بتصميم Claude */
const LP_CST=[['geo','تجريدي هندسي','تجريدي هندسي حديث: أشكال متداخلة وتدرجات وإضاءة ناعمة'],['isl','زخرفة إسلامية','زخرفة هندسية إسلامية: نجوم ثمانية ومضلعات متشابكة بتماثل دقيق'],['line','رسم خطي رمزي','رسم خطي أنيق لرمز واحد يعبّر عن الموضوع (كتاب، أو ميزان، أو موجة صوت، أو قلم، أو أفق، أو عمود، أو خريطة) على خلفية متدرجة'],['calm','هادئ بسيط','تدرج لوني ناعم مع عنصر بسيط واحد ومساحات فارغة واسعة']];
const LP_CSTD={'ديني':'isl','قانوني':'line','فكري':'line','تاريخي':'line','سياسي':'line','وثائقي':'line','أسري':'calm','فلسفي':'calm','اجتماعي':'calm'};
const LP_PAL={'ديني':['#0F5132','#C9A227','#F4EBD0'],'نفسي':['#5B4B8A','#9F8FD6','#F2EEFB'],'أسري':['#B5546A','#F3B3A6','#FFF4EE'],'قانوني':['#1F2A44','#3E5C8A','#D9DEE8'],'فلسفي':['#3B3355','#A89CC8','#EFEAF7'],'فكري':['#14532D','#65A30D','#ECFCCB'],'اجتماعي':['#0E7490','#67E8F9','#ECFEFF'],'تاريخي':['#6B4226','#C08A4F','#F5E9D7'],'سياسي':['#7F1D1D','#B91C1C','#F3F4F6'],'وثائقي':['#111827','#F59E0B','#E5E7EB'],'تقني':['#0B3B66','#22D3EE','#E0F2FE'],'مهارات':['#9A3412','#F97316','#FFEDD5'],'أحمد سالم':['#312E81','#818CF8','#EEF2FF']};
async function lpSvgBlob(svg){svg=String(svg);if(!/^<svg[^>]*\swidth=/.test(svg))svg=svg.replace('<svg','<svg width="1280" height="720"');if(!/xmlns=/.test(svg.slice(0,300)))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(new Error('تعذّر رسم الغلاف'));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 const c=document.createElement('canvas');c.width=1280;c.height=720;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1280,720);g.drawImage(img,0,0,1280,720);return await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('تعذّر حفظ الغلاف')),'image/jpeg',0.88))}
async function lpCoverMake(o){const sec=o.sec||'نفسي',k=o.cst||LP_CSTD[sec]||'geo',st=(LP_CST.find(x=>x[0]===k)||LP_CST[0])[2];
 const j=await aiJ('lpcover',{title:o.title||'',sec,spk:o.spk||'',eps:(o.eps||[]).slice(0,10),pal:LP_PAL[sec]||LP_PAL['نفسي'],style:st});if(!j||!j.svg)throw new Error('لم يصل تصميم');
 const b=await lpSvgBlob(j.svg);if(!sb||!user)throw new Error('سجّل الدخول أولاً');const path=`${user.id}/lp/cov-ai-${uid()}.jpg`;const {error}=await sb.storage.from('media').upload(path,b,{contentType:'image/jpeg',upsert:false});if(error)throw new Error(error.message);return path}
async function lpCoverAuto(p){if(!p||p.lp.cov||S.lpCovBusy)return;S.lpCovBusy=1;toast('✨ يصمّم غلافاً لـ«'+p.title+'»…');
 try{const path=await lpCoverMake({title:p.title,sec:p.lp.sec,spk:p.lp.spk,eps:lpEps(p).map(e=>e.t),cst:p.lp.cst});if(!p.lp.cov){p.lp.cov=path;p.lp.covAi=1;save();render();toast('✓ صُمّم الغلاف. غيّره من «عدّل البرنامج» متى شئت')}}catch(e){toast('تعذّر تصميم الغلاف: '+(e.message||e))}S.lpCovBusy=0}
Object.assign(A,{
 lp_cst:(d,el)=>{S.lpCst=d.v||'';document.querySelectorAll('#lp_cst .chip').forEach(b=>b.classList.toggle('on',b===el))},
 lp_covai:async(d,el)=>{if(!S.aiOn){toast('فعّل الذكاء من الإعدادات');return}if(S.lpCovBusy)return;const b=$('#lp_cai');S.lpCovBusy=1;if(b){b.disabled=true;b.textContent='✨ يصمّم…'}
  try{const I=lpMetaIn();const path=await lpCoverMake({title:I.title||S.lpMetaT||'',sec:S.lpF&&S.lpF.sh,spk:(($('#lp_spk')||{}).value||'').trim(),eps:I.eps,cst:S.lpCst});lpCovSet(path,0);toast('✓ صُمّم الغلاف. احفظ البرنامج لتثبيته')}catch(e){toast('تعذّر تصميم الغلاف: '+(e.message||e))}
  S.lpCovBusy=0;const b2=$('#lp_cai');if(b2){b2.disabled=false;b2.textContent='✨ صمّم غلافاً'}}});
{const _a=lpApi;lpApi=async function(op){const j=await _a.apply(this,arguments);try{if(op==='ytpl'||op==='rss'||op==='yt')S.lpLastJ={op,title:j&&j.title||'',ch:j&&j.ch||''}}catch(e){}return j}}
