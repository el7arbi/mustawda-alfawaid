/* 2.72: إضافة برنامج تعليمي (طلب يحيى 26 ديسمبر 2026):
   أ) بعد «اجلب الحلقات» يقترح الذكاء التخصص من عناوين الحلقات فيُختار تلقائياً، ويبقى التعديل بيدك.
   ب) إن تركت اسم البرنامج فارغاً عند الحفظ يختار الذكاء اسماً من الرابط وعناوين الحلقات.
   ج) خمسة تخصصات جديدة: فكري، واجتماعي، وتاريخي، وسياسي، ووثائقي (في LP_SH). */
function lpLocalSec(hay){hay=String(hay||'');return /أحمد سالم/.test(hay)?'أحمد سالم':/وثائقي|وثائقية|documentary/i.test(hay)?'وثائقي':/تاريخ|حضارة|الدولة العثمانية|العباسي|الأموي|history/i.test(hay)?'تاريخي':/سياس|انتخاب|حكم|دولة|politic/i.test(hay)?'سياسي':/اجتماع|مجتمع|ظاهرة|sociolog/i.test(hay)?'اجتماعي':/فكر|نهضة|حداثة|تيارات/.test(hay)?'فكري':/سيرة|نبوي|قرآن|إسلام|شرع|فقه|حديث|عقيدة/.test(hay)?'ديني':/قانون|تشريع|محكمة|قضاء/.test(hay)?'قانوني':/فلسف|philosoph/i.test(hay)?'فلسفي':/زوج|أسر|تربية|أبناء/.test(hay)?'أسري':/برمجة|تقني|ذكاء اصطناعي|حاسوب/.test(hay)?'تقني':/نفس|علاج|قلق|شخصية|psycho/i.test(hay)?'نفسي':''}
function lpMetaIn(){const L=lpTsLines().map(x=>x.t).filter(Boolean);return {url:(($('#lp_url')||{}).value||'').trim(),title:(($('#lp_t')||{}).value||'').trim(),eps:L.slice(0,40),secs:LP_SH.map(x=>x[0])}}
async function lpMetaGet(){const I=lpMetaIn();if(!I.eps.length&&!I.url)return null;if(!S.aiOn)return {title:'',sec:lpLocalSec(I.title+' '+I.eps.join(' ')),local:1};
 try{const j=await aiJ('lpmeta',I);return j&&(j.title||j.sec)?j:{title:'',sec:lpLocalSec(I.title+' '+I.eps.join(' ')),local:1}}catch(e){return {title:'',sec:lpLocalSec(I.title+' '+I.eps.join(' ')),local:1}}}
function lpMetaShow(M){if(!M)return;const m=$('#lp_fmsg'),t=$('#lp_t');
 if(M.sec&&!S.lpEdit&&!(S.lpF&&S.lpF.shMan)&&LP_SH.some(x=>x[0]===M.sec)){A.lp_fsh({v:M.sec});const note=$('#lp_shn')||(()=>{const c=$('#lp_shs');if(!c)return null;c.insertAdjacentHTML('afterend','<small class="muted lpshn" id="lp_shn"></small>');return $('#lp_shn')})();if(note)note.textContent='✨ اخترتُ «'+M.sec+'» من عناوين الحلقات'+(M.why?': '+M.why:'')+'. غيّره إن شئت.'}
 if(M.title&&t&&!t.value.trim()){t.placeholder='مقترح: '+M.title+' (يُعتمد إن تركته فارغاً)';S.lpMetaT=M.title}
 if(m&&M.sec&&!S.lpEdit&&!(S.lpF&&S.lpF.shMan))m.textContent=(m.textContent?m.textContent+' · ':'')+'التخصص المقترح: '+M.sec}
{const _f=A.lp_fetch;A.lp_fetch=async function(){S.lpMetaT='';const r=await _f.apply(this,arguments);try{if(lpTsLines().length){const M=await lpMetaGet();lpMetaShow(M)}}catch(e){}return r}}
{const _sh=A.lp_fsh;A.lp_fsh=function(d,el){if(el&&S.lpF)S.lpF.shMan=1;const n=$('#lp_shn');if(el&&n)n.textContent='';return _sh.apply(this,arguments)}}
{const _sv=A.lp_save;A.lp_save=async function(d){const t=$('#lp_t');if(t&&!t.value.trim()){
  let nm=S.lpMetaT||'';if(!nm&&(lpTsLines().length||(($('#lp_url')||{}).value||'').trim())){if(!S.aiOn){toast('اكتب اسم البرنامج، أو فعّل الذكاء ليختاره');return}toast('✨ يختار اسماً للبرنامج…');const M=await lpMetaGet();nm=M&&M.title||'';if(M&&M.sec&&!S.lpEdit&&!(S.lpF&&S.lpF.shMan))A.lp_fsh({v:M.sec})}
  if(nm){t.value=nm;toast('✨ الاسم: '+nm+' — يمكنك تعديله لاحقاً')}}
 return _sv.apply(this,arguments)}}
{const _n=sheetLpNew;sheetLpNew=function(){S.lpMetaT='';const r=_n.apply(this,arguments);try{if(S.lpF)S.lpF.shMan=S.lpEdit?1:0;const t=$('#lp_t');if(t&&!S.lpEdit)t.placeholder='اتركه فارغاً ليختاره الذكاء بعد جلب الحلقات'}catch(e){}return r}}
