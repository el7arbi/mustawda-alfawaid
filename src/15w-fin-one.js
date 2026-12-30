/* ——— 3.20: الإضافة في صفحة واحدة، والمبلغ بعملته (ملاحظة يحيى 30 ديسمبر 2026) ———
   كتب «تجديد اشتراك مايكروسوفت 9.99 دولار» واختاره من القائمة فسُجّل 9.99 درهم. فصار لكل مبلغ عملته: من النص، أو الصورة، أو سعر الاشتراك المسجّل، ولها زر بجانب المبلغ.
   المدخل بالدولار يُحوَّل عند الحفظ في finPut (15v)، ويبقى أصله في meta.fx. وما كان بعملة ثالثة يُكتب بالدرهم كما خصمه البنك. */
const CU={fa:'',tx:'',ob:''};
const curN=c=>{c=String(c||'').trim().toUpperCase();return !c||/^(AED|DH|د)/.test(c)?'AED':/^(USD?|US\$|\$)/.test(c)?'USD':c.slice(0,4)};
const rCur=(a,c)=>{c=curN(c);return c==='AED'?{amount:+a||0,cur:''}:c==='USD'?{amount:+a||0,cur:'USD'}:{amount:0,cur:'',fo:{c,a:+a||0}}};
const rAed=r=>finAed(+r.amount||0,r.cur);
function cuBtn(k,c){if(finSet().cur!=='AED')return `<span>${esc(finSet().cur)}</span>`;const u=(k in CU?CU[k]:c)==='USD';return `<button type="button" class="fcu ${u?'usd':''}" data-act="cu_tg" data-k="${esc(k)}" aria-label="العملة: ${u?'دولار':'درهم'}، اضغط لتبديلها">${u?'$':'د.إ'}<i>⇄</i></button>`}
const fxLine=a=>`≈ <b>${finFmt(finAed(a,'USD'))}</b> · <bdi dir="ltr">1$ = ${FX_USD}</bdi>`;
function rFxT(r){if(r.fo&&!(+r.amount>0))return `⚠️ المبلغ في الصورة <bdi dir="ltr">${r.fo.a} ${esc(r.fo.c)}</bdi>. اكتب ما خصمه البنك بالدرهم.`;
 const s=r.av==='sub'?'🔁 من سعر الاشتراك المسجّل':r.av==='photo'?'📷 من الصورة':'';return [r.cur==='USD'&&+r.amount>0?fxLine(+r.amount):'',s].filter(Boolean).join(' · ')}
function rDraw(r){const w=document.querySelector(`#fbx_l .fbxr[data-id="${r.id}"]`);if(!w)return;const b=w.querySelector('.fcu'),f=w.querySelector('.fbxfx'),i=w.querySelector('input[data-f=amount]');if(b)b.outerHTML=cuBtn(r.id,r.cur);if(f)f.innerHTML=rFxT(r);if(i&&document.activeElement!==i)i.value=r.amount||'';fbxBtn()}
/* الاشتراك المسجّل: معرفته من اسمه، ثم سعره وعملته */
const SUB_AL={مايكروسوفت:'microsoft',ميكروسوفت:'microsoft',كلود:'claude',شات:'chatgpt',جوجل:'google',قوقل:'google',يوتيوب:'youtube',كانفا:'canva',يانغو:'yango',تيليجرام:'telegram',تلجرام:'telegram',تيليغرام:'telegram',ايكلاود:'icloud',اكس:'x',تويتر:'x',كيبر:'keeper',نوتابيليتي:'notability',whatsapp:'واتساب',shahid:'شاهد',نتفلكس:'netflix',نتفليكس:'netflix',سبوتيفاي:'spotify',instagram:'انستغرام',انستقرام:'انستغرام',انستجرام:'انستغرام',ميتا:'meta'};
const SUB_SW=new Set('اشتراك تجديد premium plus pro family بلس vip ai in the خصم الطلاب مساحه اضافيه اداره الملفات verified'.split(' '));
const subTok=s=>String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064B-\u0652]/g,'').split(/[^a-z\u0621-\u064A]+/).filter(Boolean).map(w=>SUB_AL[w]||w).filter(w=>(w.length>2||w==='x')&&!SUB_SW.has(w));
function subFind(t){const T=new Set(subTok(t));return T.size?subMine().filter(m=>subTok(m.n).some(w=>T.has(w))):[]}
const subEq=(r,m)=>m.c===(r.cur||'')?Math.abs(r.amount-m.a)<.06:!r.cur&&m.c==='USD'?(!r.cu&&Math.abs(r.amount-m.a)<.06)||Math.abs(r.amount-m.p)<=Math.max(1,m.p*.03):false;
function subLink(r){if(r.cat!==SUB_CAT||(r.sb&&r.sb.L.length)||r.dup)return;const P=subFind(r.note);let m=null;if(+r.amount>0){const E=P.filter(x=>subEq(r,x));m=E.length===1?E[0]:P.length===1?P[0]:null}else if(P.length===1&&!r.fo)m=P[0];if(!m)return;r.sb=r.sb||subNew();r.sb.L=[{n:m.n,ob:m.ob}];rSync(r)}
function rGuess(r){if(r.cu||r.cat!==SUB_CAT||!r.sb)return;const L=r.sb.L.map(x=>subMine().find(m=>m.ob===x.ob)).filter(Boolean),u=L.length&&L.length===r.sb.L.length&&L.every(m=>m.c==='USD')&&Math.abs(r.amount-L.reduce((a,m)=>a+m.a,0))<.06;if(u&&r.cur!=='USD'){r.cur='USD';r.ca=1}else if(!u&&r.ca){r.cur='';r.ca=0}}
function subPriceOf(L){const M=L.map(x=>subMine().find(m=>m.ob===x.ob)).filter(Boolean);if(!M.length)return null;const u=M.every(m=>m.c==='USD');return {a:Math.round(M.reduce((s,m)=>s+(u?m.a:m.p),0)*100)/100,c:u?'USD':''}}
function rSync(r){const p=subPriceOf(r.sb.L);if(!p){if(r.av==='sub'){r.amount=0;r.cur='';r.av=''}return}if(r.av==='sub'||(!(+r.amount>0)&&!r.fo)){r.amount=p.a;r.cur=p.c;r.av='sub'}else rGuess(r)}
function subSync(eid){if(eid==='fa'||eid==='tx'){const i=$(eid==='fa'?'#fa_a':'#tx_a');if(eid==='fa'&&i&&(!i.value.trim()||i.dataset.av)){const p=subPriceOf(subGet('fa').L);i.value=p?p.a:'';if(p)i.dataset.av=1;else delete i.dataset.av;CU.fa=p?p.c:'';cuDraw('fa')}return}
 const r=FBX.rows.find(x=>x.id===eid);if(!r)return;rSync(r);rDraw(r)}
/* زر العملة */
function cuDraw(k){const b=document.querySelector(`#sheet .fcu[data-k="${k}"]`);if(!b)return;const w=b.closest('.fnamt,.cuin'),i=w&&w.querySelector('input'),a=parseFloat(finDigits(i?i.value:'').replace(/,/g,''))||0;let n=w.nextElementSibling;if(!n||!n.classList.contains('cufx')){n=document.createElement('div');n.className='cufx';w.after(n)}n.innerHTML=CU[k]==='USD'&&a>0?fxLine(a):'';b.outerHTML=cuBtn(k)}
document.addEventListener('input',e=>{const k={fa_a:'fa',tx_a:'tx',ob_a:'ob'}[e.target&&e.target.id];if(!k)return;if(k==='fa')delete e.target.dataset.av;if(CU[k]==='USD')cuDraw(k)});
Object.assign(A,{cu_tg:d=>{const k=d.k;if(k in CU){CU[k]=CU[k]==='USD'?'':'USD';cuDraw(k);const s=$('#ob_a');if(k==='ob'&&s)s.dispatchEvent(new Event('input'));else if(k!=='ob')subDraw(k);return}
 if(/^x\d+$/.test(k)&&FIN.obx){const it=FIN.obx[+k.slice(1)];if(!it)return;it.cur=it.cur==='USD'?'AED':'USD';const b=document.querySelector(`#sheet .fcu[data-k="${k}"]`);if(b)b.outerHTML=cuBtn(k,it.cur);finObxBtn();return}
 const r=FBX.rows.find(x=>x.id===k);if(!r)return;r.cur=r.cur==='USD'?'':'USD';r.cu=1;r.ca=0;if(r.av==='sub'){const M=r.sb.L.map(x=>subMine().find(m=>m.ob===x.ob)).filter(Boolean);if(M.length)r.amount=Math.round(M.reduce((s,m)=>s+(r.cur?(m.c?m.a:m.p/FX_USD):m.p),0)*100)/100}rDraw(r);subDraw(r.id)}});
{const _s=sheetFinAdd;sheetFinAdd=function(){CU.fa='';return _s.apply(this,arguments)}}
{const _s=sheetFinTx;sheetFinTx=function(){CU.tx='';return _s.apply(this,arguments)}}
let CU_PEND='';
{const _f=A.fa_save;A.fa_save=async function(){CU_PEND=CU.fa;try{return await _f.apply(this,arguments)}finally{CU_PEND=''}}}
{const _p=finPut;finPut=function(t,x){if(CU_PEND&&t==='fin_tx'&&x&&x.src!=='ob'&&!(x.meta&&x.meta.fx))x.cur=CU_PEND;return _p.apply(this,arguments)}}
/* حفظ القائمة: ما في مربع الكتابة يُضاف أولاً، ولا يُهمل سطر بلا مبلغ */
{const _v=A.fbx_save;A.fbx_save=function(){fbxKeepVals();const n=fbxTake();if(n){sheetFbx();toast('أُضيف ما كتبته إلى القائمة، راجعه ثم احفظ');const l=$('#fbx_l');l&&l.scrollIntoView({block:'nearest',behavior:'smooth'});return}
 const r=FBX.rows.find(x=>!x.dup&&!(+x.amount>0));if(r&&FBX.rows.some(fbxOn)){const i=document.querySelector(`#fbx_l input[data-f=amount][data-id="${r.id}"]`);if(i){i.scrollIntoView({block:'center',behavior:'smooth'});i.focus()}toast('أكمل المبلغ في «'+(r.note||r.cat)+'»، أو احذف السطر');return}
 return _v.apply(this,arguments)}}
/* الالتزام: الكتابة والصورة في النموذج نفسه */
{const _o=sheetFinOb;sheetFinOb=function(id,pre){const o=id?FIN.ob.find(x=>x.id===id):pre||{};CU.ob=o&&o.cur==='USD'?'USD':'';if(!id&&!(pre&&pre.ph))FIN.obPre=null;const r=_o.apply(this,arguments);if(CU.ob)cuDraw('ob');if(id||!$('#ob_t'))return r;
 const h=$('#sheet .hd');h.insertAdjacentHTML('afterend',`<div class="obph"><button type="button" class="btn g" data-act="ob_cam">📷 صورة</button><small class="muted">${pre&&pre.ph?'✓ قُرئت الصورة، فراجع الحقول ثم احفظ.':S.aiOn?'اكتب الالتزام أدناه، أو صوّر الشيك أو الفاتورة فتُملأ الحقول. ولا تُحفظ الصورة.':'اكتب الالتزام أدناه. قراءة الصورة تحتاج تفعيل الذكاء من الإعدادات.'}</small></div><input type="file" id="ob_f1" accept="image/*" hidden>`);
 const f=$('#ob_f1');f.onchange=()=>{const x=(f.files||[])[0];f.value='';if(x)obPhoto(x)};
 const t=$('#ob_t');t.addEventListener('change',()=>{const a=$('#ob_a');if(!a||a.value.trim())return;const R=fbxParse(t.value);if(R.length===1&&R[0].cu&&R[0].note){t.value=R[0].note;a.value=R[0].amount;CU.ob=R[0].cur;cuDraw('ob');a.dispatchEvent(new Event('input'))}});return r}}
const obTyped=()=>{const v=s=>($(s)||{}).value||'',a=parseFloat(finDigits(v('#ob_a')).replace(/,/g,''))||0,d=v('#ob_d');return {title:v('#ob_t').trim(),amount:a||'',cur:CU.ob||'AED',kind:v('#ob_k'),freq:v('#ob_f'),ent:v('#ob_e'),cat:v('#ob_c'),remind:+v('#ob_r'),due:d?new Date(d+'T09:00').getTime():Date.now()+3*864e5}};
async function obPhoto(f){const T=obTyped();FIN.obx=null;FIN.obForm=T;await finObxRun(f);if(FIN.obForm){FIN.obForm=null;if(!FIN.obx)sheetFinOb(null,T)}}
{const _x=sheetFinObx;sheetFinObx=function(){const T=FIN.obForm,L=FIN.obx||[];FIN.obForm=null;if(!T||L.length!==1||L[0].paid)return _x.apply(this,arguments);const x=L[0];FIN.obx=null;FIN.obPre={src:'photo',...(x.no?{chq4:x.no}:{}),...(x.payee?{payee:x.payee.slice(0,80)}:{})};const ty=+T.amount>0,c=curN(x.cur),odd=!['AED','USD'].includes(c);
 sheetFinOb(null,{...T,ph:1,title:T.title||x.title,amount:ty?T.amount:odd?'':x.amount,cur:ty?T.cur:odd?'AED':c,kind:x.kind,cat:FIN_OUT.some(y=>y[0]===x.cat)?x.cat:T.cat,freq:({chq:'once',bill:'once'})[x.kind]||T.freq,due:x.date?new Date(x.date+'T09:00').getTime():T.due,meta:{acc:x.acc||''}});if(odd&&!ty)toast('المبلغ في الصورة '+x.amount+' '+c+'، فاكتبه بالدرهم')}}
Object.assign(A,{ob_cam:()=>{if(!S.aiOn){toast('قراءة الصورة تحتاج تفعيل الذكاء من الإعدادات');return}const f=$('#ob_f1');if(f)f.click()}});
/* ما سُجّل قبل 3.20 بسعر الدولار نفسه على أنه درهم: يُصحَّح مرة واحدة إن كان مربوطاً باشتراك مسعّر بالدولار */
{const _l=finAfterLoad;finAfterLoad=function(){try{if(finSet().cur==='AED')FIN.tx.forEach(x=>{const s=x.meta&&x.meta.subs;if(x.kind!=='out'||x.cur==='USD'||!s||s.length!==1||!s[0].ob||x.meta.fx||x.meta.split||!(x.created<1798761600000))return;const o=FIN.ob.find(y=>y.id===s[0].ob);if(o&&o.cur==='USD'&&Math.abs(o.amount-x.amount)<.011){x.cur='USD';finPut('fin_tx',x)}})}catch(e){}return _l.apply(this,arguments)}}
