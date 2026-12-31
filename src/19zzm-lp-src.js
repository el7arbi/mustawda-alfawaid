/* ——— 3.27: «مصدر المادة» في مكان واحد (ملاحظة يحيى بصورة، 31 ديسمبر 2026) ———
   في أول صفحة الإضافة: الرابط وزر الجلب بجانبه، ثم المصادر الأخرى (مجلد درايف، أو ملف من الجهاز، أو كتابة العناوين)، ثم حالة التنفيذ، ثم قائمة المحاضرات وأدواتها مطوية.
   ومعها: المتحدث ظاهر تحت الاسم ويُقرأ من وصف المقطع، وتنبيه إن كان الرابط مضافاً من قبل، ومنع الحفظ مرتين بلمستين متتاليتين (سُجّل به برنامج مرتين في 31 ديسمبر). */
const LPS={f:[],busy:0,keep:null,ds:null};
/* مفتاح الرابط: القائمة أو المقطع أو مجلد درايف، وإلا العنوان بلا لواحق المشاركة */
function lpsKey(u){u=String(u||'').trim();if(!u)return '';const l=lpYtList(u),v=lpYtId(u),d=lpDrvFolder(u);return l?'l:'+l:v?'v:'+v:d?'d:'+d:'u:'+u.replace(/^https?:\/\/(www\.)?/i,'').replace(/[?&](si|is|utm_\w+|bpcTxi)=[^&#]*/gi,'').replace(/[/?#]+$/,'').toLowerCase()}
function lpsSame(u,not){const k=lpsKey(u);if(!k)return null;const P=lpProgs().filter(p=>p.id!==not);const p=P.find(x=>lpsKey(x.lp.url)===k||(x.lp.feed&&lpsKey(x.lp.feed)===k));if(p)return {p};if(k[0]!=='v')return null;for(const x of P){const e=lpEps(x).find(y=>lpsKey(y.u)===k);if(e)return {p:x,e}}return null}
/* أسماء المتحدثين المعروفة، للإكمال التلقائي */
const lpsSpk=()=>[...new Set(lpProgs().map(p=>String(p.lp.spk||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));
function lpsCnt(){const c=$('#lp_cnt');if(!c)return;const n=lpTsLines().length||+(($('#lp_n')||{}).value||0);c.textContent=n?lpCn(n,'محاضرة واحدة','محاضرتان','محاضرات','محاضرة'):'لا شيء بعد'}
function lpsDup(){const o=$('#lp_dup');if(!o)return null;const s=lpsSame(($('#lp_url')||{}).value,S.lpEdit);o.hidden=!s;o.innerHTML=s?`⚠️ ${s.e?'هذا المقطع حلقة في':'هذا الرابط مضاف من قبل في'} «${esc(s.p.title)}». <button type="button" class="lnk" data-act="lps_go" data-id="${s.p.id}">افتحه</button>`:'';return s}
function lpsFiles(){const o=$('#lp_fls');if(!o)return;o.innerHTML=LPS.f.map((f,i)=>`<span class="rdpch lpsfl">📄 <bdi>${esc(f.name)}</bdi><button type="button" data-act="lps_frm" data-i="${i}" aria-label="أزل الملف">✕</button></span>`).join('')+(LPS.f.length?'<small class="muted">يُقرأ ويُرتَّب بعد الحفظ، ثم تراجعه في مواد البرنامج.</small>':'')}
{const f=sheetLpNew;sheetLpNew=function(id){LPS.f=[];LPS.ds=null;const r=f.apply(this,arguments);try{lpsBuild()}catch(e){}return r}}
function lpsBuild(){const sh=$('#sheet'),u=$('#lp_url'),rw=$('#lp_recw'),nm=$('#sheet .lpnm');if(!sh||!u||!rw||!nm||$('#lp_src'))return;const live=S.lpF&&S.lpF.kind==='live';
 const lab=u.previousElementSibling;if(lab&&lab.tagName==='LABEL')lab.remove();
 nm.insertAdjacentHTML('beforebegin',`<div class="card" id="lp_src"><label class="l" for="lp_url" style="margin-top:0">مصدر المادة</label><div class="lpsu"></div><div class="lpsb" id="lp_oth"><small class="muted">أو:</small><button type="button" class="chip" data-act="lps_file">📄 ملف</button><button type="button" class="chip" data-act="lps_wr">✍️ كتابة</button></div><div id="lp_fls"></div><small class="lpsw" id="lp_dup" hidden></small><input type="file" id="lp_pf" multiple accept="image/*,audio/*,video/*,.pdf,.docx,.pptx,.txt,.md" hidden></div>`);
 const C=$('#lp_src'),row=C.querySelector('.lpsu'),ft=rw.querySelector('[data-act=lp_fetch]'),dv=rw.querySelector('.dvfrom'),msg=$('#lp_fmsg'),ot=$('#lp_oth');
 u.placeholder='الصق رابط يوتيوب أو بودكاست أو دورة أو درايف';row.append(u);ft.className='btn';ft.style.flex='';ft.textContent='⤓ اجلب';row.append(ft);
 if(dv){dv.className='chip';dv.textContent='📁 درايف';ot.querySelector('small').after(dv)}
 msg.setAttribute('role','status');C.insertBefore(msg,$('#lp_dup'));
 const l0=rw.querySelector('label.l');if(l0)l0.remove();const D=document.createElement('details');D.id='lp_lst';D.className='tked';D.innerHTML='<summary>قائمة المحاضرات <small id="lp_cnt"></small></summary>';while(rw.firstChild)D.append(rw.firstChild);rw.append(D);C.append(rw);
 ft.hidden=live;ot.hidden=live;
 /* المتحدث ظاهر، ومعه الأسماء السابقة */
 const sp=$('#lp_spk'),mo=$('#lp_more');if(sp&&mo){const sl=sp.previousElementSibling;mo.before(...[sl,sp].filter(Boolean));sl.textContent='المتحدث (المحاضر أو الضيف)';sl.htmlFor='lp_spk';sp.setAttribute('list','lp_spl');sp.insertAdjacentHTML('afterend',`<datalist id="lp_spl">${lpsSpk().map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`);const sm=mo.querySelector('summary');if(sm)sm.firstChild.textContent='البودكاست أو القناة ';const nt=mo.querySelector('small.muted');if(nt)nt.textContent='يملؤه الذكاء مع اسم المتحدث عند الجلب.'}
 u.addEventListener('input',lpsDup);$('#lp_ts').addEventListener('input',lpsCnt);$('#lp_n').addEventListener('input',lpsCnt);
 $('#lp_pf').addEventListener('change',e=>{const F=[...e.target.files];e.target.value='';if(!F.length)return;const im=F.every(f=>/^image\//.test(f.type));LPS.f=im?F.slice(0,LPM_PG):[F[0]];if(!im&&F.length>1)toast('يُضاف ملف واحد في المرة، والباقي من صفحة البرنامج');const t=$('#lp_t');if(t&&!t.value.trim()&&!im)t.value=F[0].name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim().slice(0,120);lpsFiles()});
 lpsCnt();lpsDup();sh.scrollTop=0}
{const f=lpTsWrite;lpTsWrite=function(){const r=f.apply(this,arguments);lpsCnt();return r}}
{const f=A.lp_fk;A.lp_fk=function(d){const r=f.apply(this,arguments),v=d.v==='live',b=document.querySelector('#lp_src [data-act=lp_fetch]'),o=$('#lp_oth');if(b)b.hidden=v;if(o)o.hidden=v;return r}}
/* الجلب: زر واحد، وحالته تحته، ثم التنبيه إن كان الرابط موجوداً */
{const f=A.lp_fetch;A.lp_fetch=async function(){const b=document.querySelector('#lp_src [data-act=lp_fetch]');if(b&&b.disabled)return;if(b)b.disabled=true;LPS.ds=null;try{return await f.apply(this,arguments)}finally{if(b)b.disabled=false;lpsCnt();lpsDup()}}}
/* وصف المقطع المنفرد: فيه اسم الضيف غالباً حين يخلو منه العنوان */
{const f=lpMetaGet;lpMetaGet=async function(){const u=(($('#lp_url')||{}).value||'').trim();if(!LPS.ds&&S.aiOn&&!lpYtList(u)&&lpYtId(u)){try{const j=await lpApi('ytd',{id:lpYtId(u)});LPS.ds={ds:j.ds||'',ch:j.ch||''}}catch(e){LPS.ds={ds:'',ch:''}}}return f.apply(this,arguments)}}
{const f=lpMetaIn;lpMetaIn=function(){const o=f.apply(this,arguments);if(LPS.ds){o.ds=LPS.ds.ds;if(!o.ch)o.ch=LPS.ds.ch}o.known=lpsSpk().slice(0,60);return o}}
/* الحفظ مرة واحدة، والرابط المكرر بعد سؤال، والملف بعد الحفظ */
{const f=A.lp_save;A.lp_save=async function(d,el){if(LPS.busy)return;const s=d.id?null:lpsSame(($('#lp_url')||{}).value);if(s&&!s.e&&!confirm('هذا الرابط مضاف من قبل في «'+s.p.title+'». هل تضيفه مرة أخرى؟'))return;
 LPS.busy=1;const b=document.querySelector('#sheet [data-act=lp_save]'),t0=b&&b.textContent;if(b){b.disabled=true;b.textContent='يحفظ…'}const F=LPS.f.slice(),bf=new Set(lpProgs().map(p=>p.id));
 try{const r=await f.apply(this,arguments);const p=d.id?lpGet(d.id):lpProgs().find(x=>!bf.has(x.id));if(p&&F.length&&!$('#sheet.on #lp_t')){sheetLpMat(p.id,0);if(/^image\//.test(F[0].type))lpmAddImgs(F);else if(/^(audio|video)\//.test(F[0].type)||/\.(m4a|mp3|wav|aac|ogg|opus|mp4)$/i.test(F[0].name))lpmAud(F[0]);else lpmFile(F[0])}return r}
 finally{LPS.busy=0;if(b&&b.isConnected){b.disabled=false;b.textContent=t0}}}}
/* فتح درايف من الصفحة لا يضيع ما كُتب فيها */
{const f=A.dv_pick;A.dv_pick=function(){const g=k=>($('#'+k)||{}).value||'';LPS.keep=$('#sheet.on #lp_src')&&!S.lpEdit?{lp_par:g('lp_par'),lp_t:g('lp_t'),lp_spk:g('lp_spk'),lp_chan:g('lp_chan'),lp_prod:g('lp_prod'),lp_ds:g('lp_ds'),shs:S.lpF&&!S.lpF.def?S.lpF.shs.slice():null}:null;return f.apply(this,arguments)}}
{const f=dvFill;dvFill=function(){const pr=dvPar(),r=f.apply(this,arguments),K=LPS.keep;LPS.keep=null;dvParIn(pr);if(K&&$('#lp_src')){Object.keys(K).forEach(k=>{const e=k!=='shs'&&$('#'+k);if(e&&K[k].trim())e.value=K[k]});if(K.shs&&S.lpF){S.lpF.shs=K.shs;S.lpF.def=0;S.lpF.shMan=1;lpShPaint()}}lpsCnt();return r}}
Object.assign(A,{lps_file:()=>$('#lp_pf').click(),lps_frm:d=>{LPS.f.splice(+d.i,1);lpsFiles()},lps_wr:()=>{const D=$('#lp_lst');D.open=true;const t=$('#lp_ts');t.focus();t.scrollIntoView({block:'center'})},
 lps_go:d=>{closeSheet();if(S.tab!=='learn'||S.lnSec!=='prog')navPush();S.tab='learn';S.lnSec='prog';A.lp_open({id:d.id})}});
