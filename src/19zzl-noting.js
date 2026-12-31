/* ——— 3.25: «مهارة التقييد» (طلب يحيى 30 ديسمبر 2026، واعتمد العرض في 31 ديسمبر) ———
   يقرأ يحيى ويستخلص بنفسه، والمعلم يراجع بطلبه ولا يستخلص بدلاً منه ولا يعدّل بطاقة.
   1) في «اقرأ ودوّن»: تركيز واحد، والنص بين « » وحده، وخانات عند الحاجة، وتنبيه واحد لا يمنع الحفظ.
   2) «راجع تدويني» (نمط tqrev): ما يُصحَّح، ثم ما ينقص، ثم ما تحسّن، ونصيحة أو اثنتان. ومطابقة النقل حساب على الجهاز من نص الصفحة الذي يصوّره أو يلصقه، لا رأي الذكاء.
   3) صفحة «مهارة التقييد» في «صناعة المعرفة»: التركيز، والمقارنة بالسابقة بالكلمات، والقواعد، والسجل، ومسائل البحث.
   البيانات: PREFS.tq = {foc, log:{<وقت>:{t,rd,n,good,fix,foc,cr}}}. والسجل كائن لا قائمة، لأن القوائم تُستبدل عند دمج الأجهزة. والمراجعة التي لم تُحفظ في localStorage وحده. */
const TQ_C=[['idea','بطاقة لكل فكرة','بطاقة لكل فكرة، لا لكل صفحة.'],['quote','دقة النقل','انقل اللفظ كما هو، واجعل فهمك في التعليق.'],['page','الصفحة والدرجة','اكتب لكل فكرة صفحتها، ومع الحديث درجته منسوبة إلى قائلها.'],['infer','تمييز الاستنباط','ابدأ ما تفهمه أنت بكلمة «استنباطي»، ومعه مستنده وحاله.'],['age','العمر','حدد عمر كل فكرة، أو اختر «عام».'],['act','الأثر العملي','أضف سطراً: ماذا يفعل المربي بها؟']];
const TQ_R=[['بطاقة لكل فكرة','لا لكل صفحة ولا لكل باب. والفكرة الممتدة على صفحات بطاقة واحدة.','صفحة فيها حكم العدل بين الأبناء، ثم وقت الأمر بالصلاة: بطاقتان.'],['النص بين « »','ما نقلته بلفظه بين القوسين، وفهمك خارجهما. والتطبيق يضعهما عنك.','«النص كما في الكتاب»، ثم تعليقك تحته.'],['لكل فكرة صفحتها','حتى ترجع إليها، وتوثّق بها ما تكتبه.','ص 334، لا ص 328–337.'],['درجة الحديث','كما في المصدر أو حاشيته، منسوبة إلى قائلها. ولا حكم من عندك ولا من المساعد.','«صححه فلان، حاشية ص 334».'],['القول لصاحبه','اذكر من قاله إن كان المؤلف ينقل عن غيره.','«قال النووي، نقله المؤلف».'],['«استنباطي»','ابدأ به ما فهمته أنت، ومعه مستنده وحاله: ظاهر، أو محتمل، أو يحتاج مراجعة.','«استنباطي (محتمل): يشمل الهدية، لأن لفظ العطية عام».'],['العمر','لكل فكرة، وقد يكون أكثر من فئة، أو «عام».','من 3 حتى 6، ومن 7 حتى 10.'],['ماذا يفعل المربي بها؟','سطر واحد بفعل محدد.','«يعطي كل ابن مثل أخيه، ويقول لهم السبب».'],['مسألة للبحث','السؤال المعلّق بطاقة مستقلة، لا سطر في التعليق.','«هل التسوية واجبة في النفقة كما في الهبة؟»'],['يحتاج مختصاً','وسم لما يحتاج مختصاً شرعياً أو صحياً أو قانونياً، قبل أن يُعرض نصيحة.','وصفة علاجية قديمة في كتاب تراثي.'],['بعد كل صفحتين أغلق الكتاب','قل الفكرة بجملتك، ثم ارجع فانسخ الشاهد.','الاسترجاع يثبّت أكثر من إعادة القراءة (Roediger & Karpicke, 2006, doi:10.1111/j.1467-9280.2006.01693.x). وتطبيقه على التدوين اقتراح.']];
const TQ_Q='مسألة للبحث',TQ_QD='مسألة أُجيبت',TQ_SP='يحتاج مختصاً',TQ_ST=['ظاهر','محتمل','يحتاج مراجعة'];
const tqSt=()=>{const n=PREFS.tq=PREFS.tq||{};n.log=n.log||{};return n},tqLog=()=>Object.values((PREFS.tq||{}).log||{}).filter(x=>x&&x.t).sort((a,b)=>b.t-a.t);
const tqC=k=>TQ_C.find(c=>c[0]===k)||TQ_C[0],tqFoc=()=>tqC((PREFS.tq||{}).foc),tqTags=i=>String(i.tags||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean);
const tqCds=n=>lpCn(n,'بطاقة واحدة','بطاقتان','بطاقات','بطاقة');
const TQ_HD=/ﷺ|صلى الله عليه وسلم|قال رسول الله|قال النبي|رواه (?:البخاري|مسلم|أبو داود|الترمذي|النسائي|ابن ماجه|أحمد)/;
const tqBare=t=>String(t||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'');
/* ——— 1) أثناء التدوين ——— */
const tqF=(id,k)=>((document.getElementById(id)||{}).value||'').trim();
const tqOn=()=>{const e=$('#tq_o');return new Set(e&&e.value?e.value.split(','):[])};
function tqFields(D,edu){D=D||{};const on=new Set(String(D.o||'').split(',').filter(Boolean)),T=[['inf','استنباطي'],['deg','درجة الحديث'],['act',edu?'ماذا يفعل المربي؟':'كيف أعمل بها؟'],['q',TQ_Q],['sp',TQ_SP]],h=k=>on.has(k)?'':'hidden',st=D.is||'محتمل';
 return `<div class="tqx" id="tqx"><label class="l">أضف عند الحاجة</label><input type="hidden" id="tq_o" value="${esc([...on].join(','))}"><div class="chips tkag">${T.map(([k,n])=>`<button type="button" class="chip ${on.has(k)?'on':''}" data-act="tq_tg" data-k="${k}" aria-pressed="${on.has(k)}">${n}</button>`).join('')}</div>
 <div data-tq="inf" ${h('inf')}><label class="l" for="tq_inf">استنباطي ومستنده</label><textarea id="tq_inf" class="f" rows="2" placeholder="ما استنبطته، ومن أي لفظ أخذته">${esc(D.inf||'')}</textarea><input type="hidden" id="tq_is" value="${esc(st)}"><div class="chips tkag" role="group" aria-label="حال الاستنباط">${TQ_ST.map(s=>`<button type="button" class="chip ${s===st?'on':''}" data-act="tq_is" data-v="${s}" aria-pressed="${s===st}">${s}</button>`).join('')}</div></div>
 <div data-tq="deg" ${h('deg')}><label class="l" for="tq_deg">درجة الحديث وقائلها</label><input id="tq_deg" class="f" value="${esc(D.deg||'')}" placeholder="كما في الحاشية، مثل: صححه الترمذي"></div>
 <div data-tq="act" ${h('act')}><label class="l" for="tq_act">${T[2][1]}</label><input id="tq_act" class="f" value="${esc(D.act||'')}" placeholder="فعل واحد محدد"></div>
 <div data-tq="q" ${h('q')}><label class="l" for="tq_q">${TQ_Q}</label><input id="tq_q" class="f" value="${esc(D.q||'')}" placeholder="السؤال كما خطر لك. يُحفظ بطاقة مستقلة"></div>
 <small class="muted" data-tq="sp" ${h('sp')}>يُضاف وسم «${TQ_SP}» إلى الفائدة.</small></div>`}
const tqRead=()=>{const o=tqOn(),g=k=>o.has(k)?tqF('tq_'+k):'';return {o:[...o].join(','),inf:tqF('tq_inf'),deg:tqF('tq_deg'),act:tqF('tq_act'),q:tqF('tq_q'),is:tqF('tq_is'),v:{inf:g('inf'),deg:g('deg'),act:g('act'),q:g('q'),sp:o.has('sp')}}};
/* تنبيه واحد، الأهم أولاً، ولا يمنع الحفظ */
function tqWarn(i,v){const x=tqBare(v.x),c=tqBare(v.c),V=v.n.v;if(x.trim().length<12)return '';
 if(TQ_HD.test(x)&&!V.deg)return 'في النص حديث. أضف درجته من الحاشية إن وُجدت.';
 if(/[؟?]/.test(c)&&!V.q)return 'في تعليقك سؤال. اجعله «مسألة للبحث» حتى لا يضيع.';
 if(/(?:يستفاد|نستفيد|يستنبط|نستنبط|استنبط|يدل على|ارى ان|أرى أن|يفهم من)/.test(c)&&!V.inf)return 'في تعليقك استنباط. انقله إلى خانة «استنباطي».';
 if($('#tk_a')&&!v.a)return 'لم تختر العمر.';
 if(x.length>1100)return 'النص طويل. تأكد أنه فكرة واحدة.';return ''}
{const f=sheetTkRd;sheetTkRd=function(id,o){const r=f.apply(this,arguments);try{const i=S.items.find(x=>x.id===id),fm=$('#sheet .tkfm');if(!i||!fm)return r;const D=tkDr()[id]||{},c=tqFoc(),F=tkFw(i),bk=$('#sheet .tkbk');
  if(bk)bk.insertAdjacentHTML('afterend',`<div class="card tqfoc"><b>💡 تركيزك هذه المرة</b><span>${esc(c[2])}</span></div>`);
  const lx=fm.querySelector('label[for=tk_x]');if(lx)lx.innerHTML='النص <small class="muted">(يوضع بين « » وحده)</small>';const lc=fm.querySelector('label[for=tk_c]');if(lc)lc.innerHTML='تعليقك <small class="muted">(فهمك بلفظك)</small>';
  $('#tk_c').insertAdjacentHTML('afterend',tqFields(D.tq,tkAgeOn(i)));
  if(F.length&&S.aiOn){const w=$('#sheet .tkfw');if(w)w.insertAdjacentHTML('afterend',`<button type="button" class="btn g w" data-act="tq_rev" data-id="${esc(id)}">🎓 راجع تدويني</button>`)}
  tkKeep(i)}catch(e){}return r}}
{const f=tkKeep;tkKeep=function(i){if(!$('#tqx'))return f.apply(this,arguments);f.apply(this,arguments);const n=tqRead(),D=tkDr()[i.id],any=n.inf||n.deg||n.act||n.q,v={x:tqF('tk_x'),c:tqF('tk_c'),p:tqF('tk_p'),a:$('#tk_a')?tqF('tk_a'):null,af:tqF('tk_af')};
  if(D||any){const d=D||v;d.tq={o:n.o,inf:n.inf,deg:n.deg,act:n.act,q:n.q,is:n.is};tkDrSet(i.id,d)}
  const w=$('#tk_w');if(w&&w.hidden){const t=tqWarn(i,Object.assign({n},v));w.hidden=!t;w.textContent=t?'تنبيه: '+t+' ويمكنك الحفظ.':''}}}
/* الحفظ: النص المنقول بين « »، ثم التعليق، ثم ما أُضيف. وما فيه قوسان من أصله يبقى كما هو */
const tqQuote=x=>/[«»﴿]/.test(x)?x:'«'+x+'»';
{const f=tkSave;tkSave=function(id){const R=$('#tqx')?tqRead():null,n=R&&R.v,x=tqF('tk_x'),k0=S.items.length,r=f.apply(this,arguments);if(!n||!x||S.items.length===k0)return r;
  try{const b=S.items[S.items.length-1],i=S.items.find(q=>q.id===id);if(!b||!(b.links||[]).includes(id)||isTk(b))return r;const edu=i&&tkAgeOn(i);
   b.text=(b.text.startsWith(x)?tqQuote(x)+b.text.slice(x.length):b.text)+(n.inf?`\n\n**استنباطي (${R.is||'محتمل'}):** ${n.inf}`:'')+(n.deg?`\n\n**درجة الحديث:** ${n.deg}`:'')+(n.act?`\n\n**${edu?'ماذا يفعل المربي':'كيف أعمل بها'}:** ${n.act}`:'');
   if(n.sp&&!tqTags(b).includes(TQ_SP))b.tags=tqTags(b).concat(TQ_SP).join('، ');
   if(n.q){const q=fix({text:n.q,title:n.q.replace(/\s+/g,' ').slice(0,110),nat:'idea',srs:'susp',degree:'فكرة | خاطرة',type:'أخرى',field:b.field,notebook:b.notebook,topic:b.topic,tags:tqTags(b).filter(t=>t!==TQ_SP).concat(TQ_Q).join('، '),links:[b.id],ref:b.ref?Object.assign({},b.ref):null,src_state:'local'});S.items.push(q);b.links=[...new Set([...(b.links||[]),q.id])]}
   save()}catch(e){}return r}}
/* المسألة سؤال لا فائدة، فلا تُعدّ مع المدوَّن */
{const f=tkFw;tkFw=function(){return f.apply(this,arguments).filter(x=>!tqTags(x).some(t=>t===TQ_Q||t===TQ_QD))}}
/* في بطاقة الفائدة المنقولة من كتاب: التركيز نفسه في سطر */
{const f=sheetCapture;sheetCapture=function(id){const r=f.apply(this,arguments);try{const i=id&&S.items.find(x=>x.id===id),t=$('#c_text');if(i&&t&&natOf(i)==='fw'&&i.type==='كتاب'&&!isVault(i)&&!$('#sheet .tqline'))t.insertAdjacentHTML('beforebegin',`<small class="tqline">💡 ${esc(tqFoc()[2])}</small>`)}catch(e){}return r}}
/* ——— 2) المراجعة ——— */
/* ما يُراجع: فوائد مهام القراءة، والأحدث أولاً */
function tqSets(){return tkAll().filter(i=>tkRd(i)).map(i=>({i,L:tkFw(i)})).filter(x=>x.L.length).sort((a,b)=>Math.max(...b.L.map(x=>x.created||0))-Math.max(...a.L.map(x=>x.created||0)))}
const tqSetN=i=>{const r=tkRd(i)||{},b=r.b&&rdB(r.b);return [b?b.t:i.title,tkRange(r)].filter(Boolean).join('، ')},tqNb=t=>esc(String(t||'').replace(/–/g,'\u2060–\u2060'));
let TQ={};try{TQ=JSON.parse(localStorage.getItem('tqDraft')||'{}')||{}}catch(e){}
const tqKeep=()=>{try{TQ.r?localStorage.setItem('tqDraft',JSON.stringify({id:TQ.id,ids:TQ.ids,r:TQ.r,rd:TQ.rd,t:TQ.t,m:TQ.m})):localStorage.removeItem('tqDraft')}catch(e){}};
/* أجزاء البطاقة: المنقول وحده، ثم ما كتبه يحيى */
function tqSplit(t){t=String(t||'');const m=t.search(/\n\s*\*\*[^*\n]{2,40}:\*\*|\n\s*(?:تعليقي|استنباطي)\s*[:(]/);return m<0?[t.trim(),'']:[t.slice(0,m).trim(),t.slice(m).trim()]}
/* المطابقة: كلمات المنقول بلا تشكيل ولا ترقيم ولا أرقام حواشٍ، في أقرب موضع من نص الصفحة */
const tqW=t=>tqBare(arDig(String(t||''))).replace(/ﷺ/g,' صلى الله عليه وسلم ').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-zA-Z]+/g,' ').trim().split(' ').filter(Boolean);
function tqMatch(q,src){const A0=tqW(q),B=tqW(src),n=A0.length,m=B.length;if(n<3||!m)return {k:'none'};const D=[new Uint16Array(m+1)],F=[];
 for(let i=1;i<=n;i++){const p=D[i-1],c=new Uint16Array(m+1);c[0]=i;for(let j=1;j<=m;j++)c[j]=Math.min(p[j-1]+(A0[i-1]===B[j-1]?0:1),p[j]+1,c[j-1]+1);D.push(c)}
 let e=0;for(let j=1;j<=m;j++)if(D[n][j]<D[n][e])e=j;const d=D[n][e];if(d>n*.3)return {k:'none'};if(!d)return {k:'ok'};
 for(let i=n,j=e;i>0;){const c=D[i][j];if(j>0&&c===D[i-1][j-1]+(A0[i-1]===B[j-1]?0:1)){if(A0[i-1]!==B[j-1])F.push([A0[i-1],B[j-1]]);i--;j--}else if(c===D[i-1][j]+1){F.push([A0[i-1],'']);i--}else{F.push(['',B[j-1]]);j--}}
 return {k:'df',n:d,f:F.reverse().slice(0,4)}}
const tqDiff=f=>f.map(([a,b])=>a&&b?`كتبت «${a}»، وفي الصفحة «${b}»`:a?`كلمة «${a}» ليست في الصفحة`:`سقطت كلمة «${b}»`).join('. ');
function sheetNtPick(){const L=tqSets();openSheet(`<div class="hd"><h2>🎓 راجع تدويني</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>${TQ.r?`<button type="button" class="card tkun" data-act="tq_show"><span>مراجعة لم تُحفظ بعد: <b>${esc(TQ.rd||'')}</b></span><small>أكملها ›</small></button>`:''}
 <div class="card"><b>أي قراءة أراجع؟</b>${L.slice(0,12).map(({i,L:F})=>`<button type="button" class="acdr" data-act="tq_rev" data-id="${esc(i.id)}"><span class="acdri">📖</span><span class="acdrt"><b>${esc(tqSetN(i))}</b><small>${tqCds(F.length)}</small></span>${ic('chev')}</button>`).join('')||'<p class="acdp">لا بطاقات بعد. دوّن من مهمة قراءة بزر «اقرأ ودوّن»، ثم عُد إلى هنا.</p>'}</div>`)}
const TQ_MAX=15;
function sheetNtRev(id){const i=S.items.find(x=>x.id===id);if(!i)return;const F=(tqSets().find(x=>x.i.id===id)||{L:[]}).L.slice().sort((a,b)=>(b.created||0)-(a.created||0)),D=new Set(tqLog().flatMap(l=>l.ids||[])),nw=F.filter(x=>!D.has(x.id)),P=new Set((nw.length?nw:F).slice(0,TQ_MAX).map(x=>x.id));TQ_P={id,src:''};
 openSheet(`<div class="hd"><h2>🎓 راجع تدويني</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <div class="card"><b>${tqNb(tqSetN(i))}</b><small class="muted tqsm">يراجع المعلم ما اخترته، ولا يعدّل بطاقة ولا يستخلص بدلاً منك.</small>${F.map(x=>`<label class="tqck"><input type="checkbox" value="${esc(x.id)}" ${P.has(x.id)?'checked':''}><span><b>${esc(x.title||autoTitle(x.text))}</b><small>${(x.ref||{}).page?'ص '+esc(String(x.ref.page)):'بلا صفحة'}${D.has(x.id)?' · رُوجعت من قبل':''}</small></span></label>`).join('')}</div>
 <details class="card tked tqsrc"><summary>📷 طابق النقل بالكتاب <small>اختياري</small></summary><p class="acdp">صوّر الصفحة، أو الصق نصها من الشاملة. تُقارن الكلمات على جهازك.</p><button type="button" class="btn g w" data-act="tq_cam">📷 صوّر الصفحات</button><input type="file" id="tq_file" accept="image/*" multiple hidden><textarea id="tq_src" class="f" rows="4" placeholder="نص الصفحة" aria-label="نص الصفحة"></textarea><small id="tq_cs" class="muted" role="status"></small></details>
 <small class="tkwr" id="tq_er" role="alert"></small><button type="button" class="btn w" id="tq_go" data-act="tq_go">ابدأ المراجعة</button>`);
 $('#tq_file').addEventListener('change',async e=>{const L=[...e.target.files].slice(0,6),s=$('#tq_cs');e.target.value='';for(let k=0;k<L.length;k++){if(!s.isConnected)return;s.textContent=`يقرأ الصفحة ${k+1} من ${L.length}…`;try{const o=parseJSON(await ai('ocr',{img:await imgToJpeg(L[k]),how:'full',mt:'image/jpeg'}))||{},t=$('#tq_src');if(t)t.value=(t.value+'\n'+String(o.text||'')).trim()}catch(x){s.textContent='تعذّرت قراءة صفحة: '+(x.message||x);return}}s.textContent=L.length?'قُرئت. راجع النص إن أردت.':''})}
let TQ_P={};
const tqAge=x=>agesI(x).map(ageN).join('، ');
async function tqGo(){const er=$('#tq_er'),b=$('#tq_go'),ids=[...document.querySelectorAll('.tqck input:checked')].map(x=>x.value),src=tqF('tq_src'),i=S.items.find(x=>x.id===TQ_P.id);if(!i||!b)return;
 if(!S.aiOn){er.textContent='الذكاء غير متاح الآن.';return}if(!ids.length){er.textContent='اختر بطاقة واحدة على الأقل.';return}if(ids.length>TQ_MAX){er.textContent='اختر '+TQ_MAX+' بطاقة على الأكثر في المرة.';return}
 er.textContent='';b.disabled=true;b.textContent='يراجع '+tqCds(ids.length)+'…';const L=ids.map(id=>S.items.find(x=>x.id===id)).filter(Boolean),M={};L.forEach(x=>{M[x.id]=src?tqMatch(tqSplit(x.text)[0],src):{k:'no'}});
 const p=tqLog()[0];try{const r=await aiJ('ntrev',{book:tqSetN(i),edu:tkAgeOn(i),foc:tqFoc()[0],prev:p?{cr:p.cr,fix:p.fix,foc:p.foc}:null,cards:L.map(x=>{const [q,c]=tqSplit(x.text);return {q:q.slice(0,1800),c:c.slice(0,1500),p:String((x.ref||{}).page||''),a:tqAge(x),sp:tqTags(x).includes(TQ_SP)}})});
  TQ={id:TQ_P.id,ids:L.map(x=>x.id),r,rd:tqSetN(i),t:Date.now(),m:M};tqKeep();if($('#tq_go')===b)sheetNtRes();else toast('اكتملت مراجعة تدوينك. تجدها في «مهارة التقييد»')}
 catch(e){if(b.isConnected){b.disabled=false;b.textContent='أعد المحاولة';er.textContent='لم تكتمل المراجعة: '+(e.message||e)}}}
/* دقة النقل من المطابقة وحدها */
function tqCr(){const c=Object.assign({},(TQ.r||{}).cr),M=Object.values(TQ.m||{}).filter(m=>m.k!=='no');c.quote=!M.length?'na':M.some(m=>m.k==='df')?'care':M.some(m=>m.k==='ok')?'good':'na';return c}
function tqCmp(k,c,p){const v=(c||{})[k],o=(p||{})[k];if(k==='quote'&&(!v||v==='na'))return ['لم تُطابق',''];if(!v||v==='na')return ['لا ينطبق',''];if(v==='good')return o==='care'?['تحسّن','ok']:['متقن','ok'];return o==='good'?['تراجع','ca']:['يحتاج عناية','ca']}
const tqCmpH=(c,p,foc)=>`<div class="tqcm">${TQ_C.map(x=>{const [t,k]=tqCmp(x[0],c,p);return `<div><span>${x[1]}${x[0]===foc?' <small>(تركيزك)</small>':''}</span><b class="${k}">${t}</b></div>`}).join('')}</div>`;
function sheetNtRes(){let sn=0;const R=TQ.r;if(!R)return sheetNtPick();const C=TQ.ids.map(id=>S.items.find(x=>x.id===id)),M=TQ.m||{},ti=n=>C[n]?`<button type="button" class="btn g" data-act="tq_open" data-id="${esc(C[n].id)}">افتح البطاقة</button>`:'',nm=n=>C[n]?`<small>${esc(C[n].title||autoTitle(C[n].text))}</small>`:'',
  li=(t,c,L)=>L.length?`<div class="tqg ${c}"><b>${++sn}. ${t}</b>${L.map(x=>`<div class="tqit">${x.n==null?'':nm(x.n)}<p class="acdp">${acdH(x.t)}</p>${x.n==null?'':ti(x.n)}</div>`).join('')}</div>`:'',
  D=TQ.ids.map((id,n)=>({n,m:M[id]||{k:'no'}})),mx=D.filter(x=>x.m.k==='df').map(x=>({n:x.n,t:'اختلاف في النقل. '+tqDiff(x.m.f)+'.'})),nf0=D.filter(x=>x.m.k==='none').length,no=D.every(x=>x.m.k==='no'),ok=D.filter(x=>x.m.k==='ok').length;
 openSheet(`<div class="hd"><h2>🎓 مراجعة تدوينك</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <div class="card"><b>${tqNb(TQ.rd)}</b><small class="muted tqsm">${tqCds(TQ.ids.length)}</small></div>
 <div class="card">${li('ما يُصحَّح','ca',mx.concat(R.fix))}${li('ما ينقص','ca',R.miss)}${li(tqLog().length?'ما تحسّن':'ما أحسنت فيه','ok',R.good.map(t=>({t})))}${mx.length+R.fix.length+R.miss.length?'':'<p class="acdp">لا تصحيح ولا نقص في هذه البطاقات.</p>'}</div>
 <div class="card tqfoc"><b>🎯 للمرة القادمة</b>${R.tips.map(t=>`<span>${acdH(t)}</span>`).join('')}</div>
 ${no?'<div class="card tqfoc"><b>⚠️ لم يُطابق النقل بالكتاب</b><span>لأن الصفحة لم تُفتح لي. صوّرها أو الصق نصها في المراجعة القادمة.</span></div>':`<div class="card tqfoc"><b>📖 مطابقة النقل</b><span>${[ok?'مطابق: '+ok:'',mx.length?'فيه اختلاف: '+mx.length:'',nf0?'لم أجده في الصفحات المصوّرة: '+nf0:''].filter(Boolean).join(' · ')}</span></div>`}
 <button type="button" class="btn w" data-act="tq_save">احفظ المراجعة في السجل</button><button type="button" class="btn g w tqdr" data-act="tq_drop">تجاهلها</button>`)}
function tqSave(){const R=TQ.r;if(!R)return;const st=tqSt(),t=Date.now();st.log[t]={t,rd:TQ.rd,n:TQ.ids.length,ids:TQ.ids,good:R.good.slice(0,3),fix:R.fix.concat(R.miss).map(x=>x.t).slice(0,5),tips:R.tips,foc:R.foc,cr:tqCr()};st.foc=R.foc;prefsSave();TQ={};tqKeep();closeSheet();A.tq_go2();toast('حُفظت المراجعة، وصار تركيزك: '+tqC(R.foc)[1])}
/* من البطاقة إلى المراجعة */
{const f=sheetItem;sheetItem=function(id){const r=f.apply(this,arguments);try{if(TQ.r&&TQ_P.bk===id){const h=$('#sheet .hd');if(h)h.insertAdjacentHTML('afterend','<button type="button" class="lnk sndbk" data-act="tq_show">↩ ارجع إلى المراجعة</button>')}TQ_P.bk=''}catch(e){}return r}}
/* ——— 3) الصفحة ——— */
const tqQs=()=>S.items.filter(i=>!isVault(i)&&!isTk(i)&&tqTags(i).includes(TQ_Q)).sort((a,b)=>(b.created||0)-(a.created||0));
function vNt(){const L=tqLog(),p=L[0],c=tqFoc(),Q=tqQs(),N=tqSets().reduce((n,x)=>n+x.L.length,0),dt=t=>nf({day:'numeric',month:'long'}).format(new Date(t));
 return `<div class="sthd"><button class="ib" data-act="st_sec" data-p="" aria-label="رجوع">${ic('chev')}</button><h2>🖋️ مهارة التقييد</h2></div>
 <div class="card tqhd" data-sdfk="tq:rev" data-sdfd="1" data-sdfs="${esc(N?tqCds(N)+' للمراجعة':'لا بطاقات بعد')}"><div class="grct"><b>راجع تدوينك</b></div><p class="acdp">تقرأ وتستخلص بنفسك، والمعلم يراجع بطلبك.</p>${TQ.r?`<button type="button" class="btn w" data-act="tq_show">أكمل مراجعة لم تُحفظ</button>`:`<button type="button" class="btn w" data-act="tq_pick">🎓 راجع تدويني</button>`}</div>
 <div class="card tqfoc"><b>🎯 تركيزك الآن</b><span>${esc(c[2])}</span></div>
 ${p?`<div class="card" data-sdfk="tq:cmp" data-sdfd="1" data-sdfs="${esc(dt(p.t))}"><div class="grct"><b>${L[1]?'آخر مراجعة مقارنة بسابقتها':'آخر مراجعة'}</b></div><small class="muted tqsm">${esc(p.rd)} · ${dt(p.t)}</small>${tqCmpH(p.cr,(L[1]||{}).cr,p.foc)}</div>`:''}
 <div class="card" data-sdfk="tq:rules" data-sdfs="إحدى عشرة قاعدة بأمثلتها"><div class="grct"><b>📘 قواعد التقييد</b></div>${TQ_R.map((r,n)=>`<details class="acdx"><summary>${n+1}. ${r[0]}</summary><p class="acdp">${r[1]}</p><p class="acdp muted">${n===10?'الأصل: ':'مثال: '}${n===10?`<bdi>${r[2]}</bdi>`:r[2]}</p></details>`).join('')}</div>
 <div class="card" data-sdfk="tq:log" data-sdfs="${esc(L.length?lpCn(L.length,'مراجعة واحدة','مراجعتان','مراجعات','مراجعة'):'لا مراجعات بعد')}"><div class="grct"><b>📅 سجل المراجعات</b></div>${L.slice(0,S.tqAll?999:6).map(l=>`<details class="acdx"><summary>${dt(l.t)} <small>${esc(l.rd||'')}</small></summary>${l.good&&l.good.length?`<p class="acdp"><b>الحسن:</b> ${l.good.map(acdH).join(' ')}</p>`:''}${l.fix&&l.fix.length?`<p class="acdp"><b>ما يُحسَّن:</b> ${l.fix.map(acdH).join(' ')}</p>`:''}<p class="acdp"><b>التركيز القادم:</b> ${tqC(l.foc)[1]}</p></details>`).join('')||'<p class="acdp">تظهر هنا كل مراجعة تحفظها: التاريخ، والمقروء، والحسن، وما يُحسَّن، والتركيز القادم.</p>'}${L.length>6&&!S.tqAll?`<button type="button" class="lnk" data-act="tq_all">اعرض الكل (${L.length})</button>`:''}</div>
 <div class="card" data-sdfk="tq:q" data-sdfs="${esc(Q.length?lpCn(Q.length,'مسألة واحدة','مسألتان','مسائل','مسألة'):'لا مسائل')}"><div class="grct"><b>❓ مسائل للبحث</b></div>${Q.map(q=>`<div class="tqq"><button type="button" class="pdr" data-act="open" data-id="${esc(q.id)}"><span>${esc(q.title||autoTitle(q.text))}<small>${esc([(q.ref||{}).title,(q.ref||{}).page?'ص '+q.ref.page:''].filter(Boolean).join('، '))}</small></span></button><button type="button" class="btn g" data-act="tq_qd" data-id="${esc(q.id)}">أُجيبت</button></div>`).join('')||'<p class="acdp">السؤال الذي تكتبه في خانة «مسألة للبحث» أثناء التدوين يظهر هنا.</p>'}</div>`}
LAB_SECS.splice(1,0,['tq','🖋️','مهارة التقييد',()=>{try{return 'تركيزك: '+tqFoc()[1]}catch(e){return 'قواعد التدوين ومراجعته'}}]);
{const f=vStudio;vStudio=function(){return S.stSec==='tq'?vNt():f.apply(this,arguments)}}
{const f=astKey;astKey=function(){return S.tab==='studio'&&S.stSec==='tq'?'learn':f.apply(this,arguments)}}
AST.learn.t.splice(2,0,['tq','🖋️','راجع تدويني','مراجعة ما دوّنه من كتاب على قواعد التقييد',()=>sheetNtPick()]);AST.learn.q.splice(2,0,'راجع تدويني');
{const f=A.ast_ex;if(f)A.ast_ex=function(d){if(d&&d.q==='راجع تدويني'&&ASTS.k==='learn'){sheetNtPick();return}return f.apply(this,arguments)}}
Object.assign(A,{tq_tg:d=>{const o=tqOn();o.has(d.k)?o.delete(d.k):o.add(d.k);$('#tq_o').value=[...o].join(',');const on=o.has(d.k);document.querySelectorAll(`#tqx [data-act=tq_tg][data-k="${d.k}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});const w=document.querySelector(`#tqx [data-tq="${d.k}"]`);if(w){w.hidden=!on;const f=on&&w.querySelector('textarea,input:not([type=hidden])');if(f)f.focus({preventScroll:true})}$('#tqx').dispatchEvent(new Event('input',{bubbles:true}))},
 tq_is:d=>{$('#tq_is').value=d.v;document.querySelectorAll('#tqx [data-act=tq_is]').forEach(b=>{const on=b.dataset.v===d.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#tqx').dispatchEvent(new Event('input',{bubbles:true}))},
 tq_pick:()=>sheetNtPick(),tq_rev:d=>sheetNtRev(d.id),tq_cam:()=>$('#tq_file').click(),tq_go:()=>tqGo(),tq_show:()=>sheetNtRes(),tq_open:d=>{TQ_P.bk=d.id;sheetItem(d.id)},tq_save:()=>tqSave(),
 tq_drop:()=>{if(!confirm('تجاهل هذه المراجعة؟ لن تُحفظ في السجل.'))return;TQ={};tqKeep();closeSheet();if(S.stSec==='tq')render()},tq_go2:()=>{if(S.tab!=='studio'||S.stSec!=='tq'){navPush();S.tab='studio';S.stSec='tq'}render();window.scrollTo(0,0)},tq_all:()=>{S.tqAll=1;const y=window.scrollY;render();window.scrollTo(0,y)},
 tq_qd:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;i.tags=tqTags(i).map(t=>t===TQ_Q?TQ_QD:t).join('، ');save();const y=window.scrollY;render();window.scrollTo(0,y);toast('نُقلت من قائمة المسائل. البطاقة باقية في مكتبتك')}});
HLP.tq={v:1,sec:'صناعة المعرفة',t:'مهارة التقييد',steps:[['دوّن من مهمة قراءة','في «اقرأ ودوّن» يظهر تركيز واحد. النص يوضع بين « » وحده، والخانات الباقية عند الحاجة.'],['راجع تدويني','اختر البطاقات، فيعرض المعلم ما يُصحَّح، ثم ما ينقص، ثم ما أحسنت فيه، ونصيحة أو اثنتين.'],['طابق النقل','صوّر الصفحة أو الصق نصها قبل المراجعة، فتُقارن كلماتك بكلماتها.'],['احفظها في السجل','يتغير تركيزك في التدوين القادم، وتُقارن المراجعة بسابقتها.']],
 warn:['المعلم لا يعدّل بطاقاتك ولا يحكم على حديث.','إن لم تُفتح الصفحة كتب «لم يُطابق النقل».'],hidden:['السؤال الذي تكتبه في «مسألة للبحث» بطاقة مستقلة، وتجتمع كلها في آخر الصفحة.']};
HLP_ORDER.push('tq');{const _k=hlpKey;hlpKey=function(){if(S.tab==='studio'&&S.stSec==='tq')return 'tq';return _k()}}
