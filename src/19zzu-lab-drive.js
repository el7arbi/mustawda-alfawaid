/* ——— 3.33: أدوات الملفات بلا تطبيق «الملفات» (بلاغ يحيى 31 ديسمبر 2026) ———
   على هاتفه يتعطل اتصال «الملفات» بـGoogle Drive («المحتوى غير متوفر»)، فلا يصل إلى ملفاته من نافذة الآيفون. فيختار الملف من درايف داخل التطبيق.
   ومعه إصلاحات وُجدت في الصفحة نفسها: لوحة أرقام الآيفون بلا شرطة ولا فاصلة، وضياع الملف المجهّز عند اختيار الأداة، وضياع أرقام الصفحات بعد الخطأ. */
const lbxKeep=()=>{LAB.o=LAB.o||{};const e=$('#lo_rng');if(e)LAB.o.rng=e.value};
async function lbxGet(f){if(LAB.busy)return;LAB.busy=true;LAB.out=[];LAB.text='';LAB.msg='';lbxKeep();render();
 try{await dAuth();labProg('ينزّل «'+String(f.name||'').slice(0,28)+'» من درايف…',0);const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(f.id)+'?alt=media&supportsAllDrives=true',{headers:dh()});
  if(r.status===401){DRV.tok=null;throw new Error('انتهت جلسة درايف، أعد المحاولة')}if(!r.ok)throw new Error('درايف '+r.status);
  const tot=+r.headers.get('content-length')||+f.sizeBytes||0,rd=r.body&&r.body.getReader?r.body.getReader():null,C=[];let n=0;
  if(rd)for(;;){const {done,value}=await rd.read();if(done)break;C.push(value);n+=value.length;if(tot)labProg('ينزّل من درايف '+fmtSize(n)+' من '+fmtSize(tot),n/tot*100)}else C.push(await r.arrayBuffer());
  const t=labToolDef(),F=new File(C,f.name||'ملف.pdf',{type:'application/pdf'});LAB.files=t&&t.multi?LAB.files.concat(F):[F];LAB.busy=false;LAB.msg=''}
 catch(e){LAB.busy=false;LAB.msg='تعذّر: '+(e.message||e)}render()}
{const _p=labPicker;labPicker=function(acc,multi,label){const h=_p.apply(this,arguments);if(!/pdf/.test(acc)||!/^(split|del|rot|merge|pdf2img|wm|num|cmp|ocr)$/.test(LAB.tool))return h;
 return h.replace('</label>',`</label><button type="button" class="btn g w lbxd" data-act="lbx_drv" ${LAB.busy?'disabled':''}>${typeof RD_GDSVG!=='undefined'?RD_GDSVG:'📁'} من مكتبتي في درايف</button>`)}}
{const _o=labOpts;labOpts=function(k){let h=_o.apply(this,arguments).replace(/(id="lo_rng"[^>]*?) inputmode="numeric"/,'$1');const v=esc((LAB.o||{}).rng||'');
 return h.replace(/<input class="f" id="lo_rng"/,`<input class="f" id="lo_rng" dir="ltr" style="text-align:right" autocomplete="off" enterkeyhint="done"${/id="lo_rng"[^>]* value=/.test(h)?'':` value="${v}"`}`)}}
Object.assign(A,{
 lbx_drv:async()=>{lbxKeep();try{await dAuth()}catch(e){toast(e.message||'لم يكتمل الربط بدرايف');return}if(!DRV.full){toast('امنح التطبيق إذن درايف الكامل عند الربط، لتظهر مكتبتك هنا');return}
  rpbOpen('',f=>{closeSheet();lbxGet(f)});const s=document.querySelector('#sheet .rpb>small');if(s)s.textContent='تختار الملف فينزل إلى هذه الأداة، ولا يُنقل من مكانه في درايف ولا يتغير.'},
 /* الملف المجهّز من «ملفاتي» أو من نتيجة سابقة يبقى حين تُختار الأداة */
 lab_tool:d=>{const k=d.k||'',keep=!LAB.tool&&k&&LAB.files.length?LAB.files:null;LAB.tool=k;labReset();LAB.o={};if(keep)LAB.files=keep;render();window.scrollTo(0,0)}});
{const _r=A.lab_run;A.lab_run=async function(){lbxKeep();const s=finDigits(LAB.o.rng||'').replace(/[،؛;]/g,',').replace(/\s+/g,'');if(s&&$('#lo_rng')&&s.split(',').filter(Boolean).some(p=>!/^\d+([-–]\d+)?$/.test(p))){toast('اكتب الصفحات هكذا: 1-3، 7');return}return _r.apply(this,arguments)}}
/* على الآيفون: نافذة المشاركة تحفظ الناتج في «الملفات» أو ترسله */
{const _d=A.lab_dl;A.lab_dl=async function(d){const o=LAB.out[+d.k];if(!o)return;if(RD_IOS)try{const f=new File([o.blob],o.name,{type:o.blob.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}return _d.apply(this,arguments)}}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='lab_in')lbxKeep()},true);
/* ما يُكتب يبقى ولو أُعيد رسم الصفحة أثناء الكتابة */
document.addEventListener('input',e=>{if(e.target&&e.target.id==='lo_rng')lbxKeep()});
