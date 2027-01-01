/* 2.52 (طلبات يحيى 25 ديسمبر): المسبحة الإلكترونية، وأعمال يوم الجمعة، وترتيب لوحة النمو وطيّ بطاقاتها.
   النصوص من الصحيحين إلا ما نُصّ على غيره، وطوبقت على الشاملة (أرقام البخاري ومسلم من الترقيم المشهور). */
const TSB=[
 {id:'ist',t:'الاستغفار',z:'أستغفر الله وأتوب إليه',n:100,r:'رواه مسلم (2702) عن الأغرّ المزني ﵁: «وإني لأستغفر الله في اليوم مائة مرة»، وفي البخاري (6307): «أكثر من سبعين مرة».',sp:'ist'},
 {id:'sbh',t:'سبحان الله وبحمده',z:'سبحان الله وبحمده',n:100,r:'«من قال: سبحان الله وبحمده، في يوم مائة مرة، حُطّت خطاياه». متفق عليه: البخاري (6405)، ومسلم (2691).'},
 {id:'thl',t:'التهليل',z:'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير',n:100,r:'«في يوم مائة مرة، كانت له عدل عشر رقاب». متفق عليه: البخاري (3293)، ومسلم (2691) عن أبي هريرة ﵁.'},
 {id:'slt',t:'أذكار دبر الصلاة',seq:[['سبحان الله',33],['الحمد لله',33],['الله أكبر',33],['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير',1]],r:'«من سبّح الله في دبر كل صلاة ثلاثاً وثلاثين…، وقال تمام المائة…». رواه مسلم (597) عن أبي هريرة ﵁.'},
 {id:'nom',t:'تسبيح النوم',seq:[['سبحان الله',33],['الحمد لله',33],['الله أكبر',34]],r:'«إذا أخذتما مضاجعكما فسبّحا ثلاثاً وثلاثين، واحمدا ثلاثاً وثلاثين، وكبّرا أربعاً وثلاثين». متفق عليه: البخاري (6318)، ومسلم (2727) عن علي ﵁.'},
 {id:'jwr',t:'عدد خلقه',z:'سبحان الله وبحمده، عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته',n:3,r:'«قلتُ بعدكِ أربع كلمات، ثلاث مرات…». رواه مسلم (2726) عن جويرية ﵂.'},
 {id:'klm',t:'كلمتان حبيبتان',z:'سبحان الله وبحمده، سبحان الله العظيم',n:0,r:'«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان». متفق عليه: البخاري (6406)، ومسلم (2694). لم يُذكر لهما عدد.'},
 {id:'hwq',t:'الحوقلة',z:'لا حول ولا قوة إلا بالله',n:0,r:'«فإنها كنز من كنوز الجنة». متفق عليه: البخاري (4205)، ومسلم (2704). لم يُذكر لها عدد.'},
 {id:'slw',t:'الصلاة على النبي ﷺ',z:'اللهم صلّ على محمد وعلى آل محمد، كما صليت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد',n:0,r:'متفق عليه: البخاري (3370)، ومسلم (406) عن كعب بن عجرة ﵁. لم يُذكر لها عدد.'},
 {id:'hdy',t:'الهداية والسداد',z:'اللهم اهدني وسدّدني',n:0,r:'رواه مسلم (2725) عن علي ﵁. لم يُذكر له عدد.'}];
function tsbSt(){const T=tsSt();T.b=T.b||{};T.m=T.m||{};T.cu=T.cu||[];if(!T.last)T.last='ist';return T}
function tsbList(){return TSB.concat(tsbSt().cu.map(x=>({id:x.id,t:x.t,z:x.t,n:0,r:'ذكر خاص أضفته بنفسك.',own:1})))}
function tsbGet(id){return tsbList().find(x=>x.id===id)||TSB[0]}
const tsbHas=x=>!!(x.seq||x.n);
function tsbMode(x){const M=tsbSt().m[x.id]||{};const m=M.m||(tsbHas(x)?'h':'o');return {m:m==='h'&&!tsbHas(x)?'o':m,c:+M.c||33}}
function tsbGoal(x){const M=tsbMode(x);if(M.m==='o')return 0;if(x.seq)return M.m==='h'?x.seq.reduce((a,s)=>a+s[1],0):M.c*x.seq.length;return M.m==='h'?x.n:M.c}
function tsbDay(){const T=tsbSt(),d=ymd(Date.now());T.b[d]=T.b[d]||{};const ks=Object.keys(T.b).sort();while(ks.length>60)delete T.b[ks.shift()];return T.b[d]}
const tsbCount=x=>+(tsbDay()[x.id]||0);
function tsbPhase(x,c){if(!x.seq)return null;const M=tsbMode(x);if(M.m==='o')return {i:0,z:x.seq.map(s=>s[0]).join(' · '),c,g:0};let acc=0;for(let i=0;i<x.seq.length;i++){const g=M.m==='h'?x.seq[i][1]:M.c;if(c<acc+g)return {i,z:x.seq[i][0],c:c-acc,g};acc+=g}const L=x.seq.length-1;return {i:L,z:x.seq[L][0],c:M.m==='h'?x.seq[L][1]:M.c,g:M.m==='h'?x.seq[L][1]:M.c,done:1}}
let TSB_CUR=null,TSB_SV=0;
function tsbBody(x){const c=tsbCount(x),g=tsbGoal(x),M=tsbMode(x),ph=tsbPhase(x,c),T=tsbSt();
 const phr=ph?ph.z:x.z,sub=ph&&ph.g?`${ph.c} من ${ph.g} · ${ph.i+1} من ${x.seq.length}`:'';
 return `<div class="tsbsel" role="tablist">${tsbList().map(y=>`<button type="button" class="chip ${y.id===x.id?'on':''}" data-act="tsb_pick" data-id="${y.id}">${esc(y.t)}</button>`).join('')}<button type="button" class="chip" data-act="tsb_new">＋ ذكر خاص</button></div>${S.tsbNew?`<div class="row tsbc"><input id="tsb_nt" class="f" placeholder="اكتب الذكر الذي تريد أن تعدّه" maxlength="200"><button type="button" class="btn" data-act="tsb_add">أضفه</button></div>`:''}
 <div class="tswrap"><p class="tsz" id="tsb_z">${esc(phr)}</p>${sub?`<small class="muted tsbph" id="tsb_ph">${sub}</small>`:'<small class="muted tsbph" id="tsb_ph"></small>'}
 <button type="button" class="tstap" id="ts_tap" aria-label="سبّح، العدد ${c}">${tsRing(ph&&ph.g?ph.c:c,ph&&ph.g?ph.g:g)}<span class="tsn"><b id="ts_n">${c}</b><small id="ts_g">${g?'من '+g:'عدّ مفتوح'}</small></span></button>
 <p class="tshint" id="ts_live" aria-live="polite" aria-atomic="true">${g&&c>=g?'✓ أتممت، تقبّل الله. ولك أن تزيد':'انقر في الدائرة أو في أي مكان حولها للعدّ'}</p>
 <div class="chips tsgl"><button type="button" class="chip ${M.m==='h'?'on':''}" data-act="tsb_mode" data-m="h" ${tsbHas(x)?'':'disabled'}>${tsbHas(x)?'📜 كما في الحديث ('+(x.seq?x.seq.map(s=>s[1]).join('·'):x.n)+')':'📜 لا عدد في الحديث'}</button><button type="button" class="chip ${M.m==='o'?'on':''}" data-act="tsb_mode" data-m="o">∞ مفتوح</button><button type="button" class="chip ${M.m==='c'?'on':''}" data-act="tsb_mode" data-m="c">✏️ مخصّص</button></div>
 ${M.m==='c'?`<div class="row tsbc"><label class="muted">العدد${x.seq?' لكل ذكر':''}</label><input id="tsb_c" class="f" type="number" min="1" max="10000" inputmode="numeric" value="${M.c}"><button type="button" class="btn g" data-act="tsb_cset">حفظ</button></div>`:''}
 <div class="row tsac"><button class="btn g" data-act="tsb_dec" aria-label="أنقص واحداً">نقص ١</button><button class="btn g" data-act="tsb_zero" id="ts_zero">↺ صفّر</button><button class="btn g" data-act="ts_snd2" aria-pressed="${T.snd?'true':'false'}">${T.snd?'🔔 صوت':'🔕 صامت'}</button></div>
 <small class="muted tsft">${esc(x.r||'')}</small>${x.own?`<button type="button" class="lnk tsbdel" data-act="tsb_del" data-id="${x.id}">احذف هذا الذكر من القائمة</button>`:''}${x.sp?'<small class="muted tsft">يُسجَّل العدد في قُربة «الاستغفار» في محاسبة اليوم.</small>':''}</div>`}
function sheetTsb(id){const T=tsbSt(),x=tsbGet(id||T.last);T.last=x.id;TSB_CUR=x;TS_CUR=null;
 openSheet(`<div class="hd"><h2>📿 المسبحة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div id="tsb_b">${tsbBody(x)}</div>`);
 const sh=$('#sheet');sh.classList.add('tssh','tsbsh')}
document.addEventListener('pointerdown',tsbTap);
function tsbTap(e){const sh=$('#sheet');if(!sh||!sh.classList.contains('tsbsh')||!TSB_CUR)return;if(!e.target.closest('.tswrap')||e.target.closest('button:not(#ts_tap),a,.chip,input,label'))return;e.preventDefault();tsbInc(1)}
function tsbRefresh(){const b=$('#tsb_b');if(b&&TSB_CUR)b.innerHTML=tsbBody(TSB_CUR)}
function tsbPaint(){const x=TSB_CUR;if(!x)return;const c=tsbCount(x),g=tsbGoal(x),ph=tsbPhase(x,c),n=$('#ts_n');if(!n)return;n.textContent=c;
 const R=$('#sheet .tsring');if(R)R.outerHTML=tsRing(ph&&ph.g?ph.c:c,ph&&ph.g?ph.g:g);const z=$('#tsb_z');if(z&&ph)z.textContent=ph.z;const p=$('#tsb_ph');if(p)p.textContent=ph&&ph.g?`${ph.c} من ${ph.g} · ${ph.i+1} من ${x.seq.length}`:'';
 const b=$('#ts_tap');if(b)b.setAttribute('aria-label','سبّح، العدد '+c)}
function tsbSync(x){if(!x.sp)return;const L=grLog();L.s[x.sp]=tsbCount(x);grSave()}
function tsbInc(d){const x=TSB_CUR;if(!x)return;const D=tsbDay(),g=tsbGoal(x),was=g&&tsbCount(x)>=g,p0=tsbPhase(x,tsbCount(x));D[x.id]=Math.max(0,(+D[x.id]||0)+d);tsbPaint();
 if(d>0){const c=tsbCount(x),p1=tsbPhase(x,c),fin=g&&c>=g&&!was,sw=p0&&p1&&p1.i!==p0.i,h=c%33===0||sw;tsClick(h||fin);const b=$('#ts_tap');if(b){b.classList.remove('pulse','big');void b.offsetWidth;b.classList.add('pulse');if(h||fin)b.classList.add('big')}vb(fin?'e':h?'h':'t');
  if(sw){const l=$('#ts_live');if(l)l.textContent='انتقل إلى: '+p1.z}}
 const now=g&&tsbCount(x)>=g;if(now&&!was){const l=$('#ts_live');if(l)l.textContent='✓ أتممت، تقبّل الله. ولك أن تزيد';toast('✓ أتممت '+x.t+(x.sp?' — سُجّل في قُرباتك':''))}
 tsbSync(x);clearTimeout(TSB_SV);TSB_SV=setTimeout(()=>prefsSave(),1200)}
function tsbCard(){const T=tsbSt(),D=tsbDay(),x=tsbGet(T.last),done=Object.keys(D).filter(k=>D[k]>0).length;
 return `<div class="card tsbcard"><div class="grct"><b>📿 المسبحة الإلكترونية</b><small class="muted">${done?(done===1?'ذكر واحد اليوم':done===2?'ذكران اليوم':done+' أذكار اليوم'):'اختر الذكر وابدأ'}</small></div>
 <div class="tsbq">${tsbList().slice(0,6).map(y=>{const c=+(D[y.id]||0),g=tsbGoal(y);return `<button class="tsbqi ${g&&c>=g?'ok':''}" data-act="tsb_open" data-id="${y.id}"><b>${esc(y.t)}</b><small>${c}${g?' / '+g:''}</small></button>`}).join('')}</div>
 <button class="btn w" data-act="tsb_open" data-id="${x.id}">📿 افتح المسبحة · ${esc(x.t)}</button></div>`}
/* أعمال يوم الجمعة */
const FRI=[['gsl','🚿','الغسل',' «إذا جاء أحدكم الجمعة فليغتسل». متفق عليه: البخاري (877)، ومسلم (844) عن ابن عمر ﵄.'],
 ['tib','🌸','السواك والطيب',' «غسل يوم الجمعة واجب على كل محتلم، وأن يستنّ، وأن يمسّ طيباً إن وجد». متفق عليه: البخاري (880)، ومسلم (846) عن أبي سعيد ﵁.'],
 ['bkr','🚶','التبكير إلى الجمعة',' «من اغتسل يوم الجمعة غسل الجنابة ثم راح فكأنما قرّب بدنة…». متفق عليه: البخاري (881)، ومسلم (850) عن أبي هريرة ﵁.'],
 ['nst','👂','الإنصات للخطبة',' «إذا قلت لصاحبك يوم الجمعة: أنصت، والإمام يخطب، فقد لغوت». متفق عليه: البخاري (934)، ومسلم (851).'],
 ['sun','🕌','السنة بعد الجمعة',' «إذا صلّى أحدكم الجمعة فليصلّ بعدها أربعاً». رواه مسلم (881) عن أبي هريرة ﵁.'],
 ['khf','📖','قراءة سورة الكهف',' «من قرأ سورة الكهف في يوم الجمعة أضاء له من النور ما بين الجمعتين». رواه الحاكم والبيهقي عن أبي سعيد ﵁، وصحّحه الألباني (صحيح الجامع 6470).'],
 ['slw','🤍','الإكثار من الصلاة على النبي ﷺ',' «إن من أفضل أيامكم يوم الجمعة… فأكثروا عليّ من الصلاة فيه، فإن صلاتكم معروضة عليّ». رواه أبو داود (1047) عن أوس بن أوس ﵁، وصحّحه الألباني.'],
 ['dua','🤲','الدعاء في ساعة الإجابة',' «فيه ساعة لا يوافقها عبد مسلم وهو قائم يصلي يسأل الله تعالى شيئاً إلا أعطاه إياه». متفق عليه: البخاري (935)، ومسلم (852). ومن أرجى ما قيل فيها آخر ساعة بعد العصر.']];
const isFri=t=>new Date(t||Date.now()).getDay()===5;
function friLog(){const L=grLog();L.fr=L.fr||{};return L.fr}
function friSync(){const F=friLog(),G=grSt(),k=G.sp.find(x=>x.id==='kahf');if(k&&k.on){const L=grLog();if(F.khf)L.s.kahf=1;else if(L.s.kahf&&F._k)delete L.s.kahf}}
function friDone(){const F=(grSt().log[grD()]||{}).fr||{},L=grLogR(grD());return FRI.filter(([k])=>F[k]||(k==='khf'&&L.s.kahf)).length}
/* 3.37 (طلب يحيى): أول صفحة الروحانية كل جمعة، وتختفي بغروب شمسها (وقت المغرب في مكانه). والتسجيل بعده من «قُرباتي» */
function friSun(){try{const L=prLoc();return prTimes(Date.now(),L.lat,L.lng,prMethodKey(L)).maghrib}catch(e){const d=new Date();d.setHours(18,0,0,0);return +d}}
const friTop=()=>new Date().getDay()===5&&Date.now()<friSun()?friCard():'';
setInterval(()=>{if(S.tab==='spr'&&!S.spSec&&document.visibilityState==='visible'&&!document.documentElement.classList.contains('shon')&&!!document.querySelector('#app .frcard')!==!!friTop())render()},60000);
function friCard(){if(!isFri())return '';const n=friDone();return `<button class="card grcta frcard" data-act="fri_open"><b>🕌 أعمال يوم الجمعة · ${n} من ${FRI.length}</b><small>${n>=FRI.length?'أتممتها كلها، تقبّل الله':'الغسل والطيب والتبكير والإنصات والكهف والصلاة على النبي ﷺ وساعة الإجابة'}</small><i class="grtb"><i style="width:${Math.round(n*100/FRI.length)}%"></i></i></button>`}
function sheetFri(){const F=(grSt().log[grD()]||{}).fr||{},L=grLogR(grD()),n=friDone();
 openSheet(`<div class="hd"><h2>🕌 أعمال يوم الجمعة</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">${isFri()?'اليوم الجمعة · أنجزت '+n+' من '+FRI.length:'تظهر هذه القائمة كل جمعة، ويُحفظ ما أنجزته في يومه.'}</small>
 ${FRI.map(([k,e,t,r])=>{const on=!!(F[k]||(k==='khf'&&L.s.kahf));return `<button class="grrow frrow ${on?'ok':''}" data-act="fri_tg" data-k="${k}"><span class="gri">${on?'✓':e}</span><span class="grt"><b>${esc(t)}</b><small>${esc(r.trim())}</small></span></button>`}).join('')}
 <div class="row" style="gap:6px;margin-top:8px"><button class="btn g" style="flex:1" data-act="tsb_open" data-id="slw">📿 سبّح بالصلاة على النبي ﷺ</button></div>`)}
/* اللوحة: زاد اليوم بعد الصلاة، وبطاقة الجمعة، وطيّ البطاقات */
function htCut(h,start){if(start<0)return null;let i=start,d=0;const re=/<(\/?)div\b[^>]*>/g;re.lastIndex=start;let m;while((m=re.exec(h))){d+=m[1]?-1:1;if(d===0)return [start,re.lastIndex]}return null}
{const _d=grDash;grDash=function(){let h=_d();if(h.indexOf('<div class="card wird')<0){let wc='';try{wc=wirdCard()}catch(e){}if(wc){const i=h.indexOf('<div class="card grhero"');h=i<0?h+wc:h.slice(0,i)+wc+h.slice(i)}}const w=htCut(h,h.indexOf('<div class="card wird'));if(w){const seg=h.slice(w[0],w[1]);h=h.slice(0,w[0])+h.slice(w[1]);const p=htCut(h,h.indexOf('<div class="card prc'));const at=p?p[1]:h.indexOf('<div class="card grhero"');if(at>=0)h=h.slice(0,at)+seg+h.slice(at);else h=seg+h}
 if(isFri()){const i=h.indexOf('<div class="card grhero"');if(i>=0)h=h.slice(0,i)+friCard()+h.slice(i)}
 return h.replace('<div class="card grhero"><div class="grhd"><div><b>','<div class="card grhero"><div class="grhd"><div><b class="grday" data-act="gr_day" role="button" tabindex="0">')}}
{const _s=grSp;grSp=function(){const h=_s();return tsbCard()+(isFri()?friCard():'')+h}}
{const _r=grSpRow;grSpRow=function(x,L){const h=_r(x,L);if(x.id==='ist')return h.replace('<span class="grstep">','<span class="grstep"><button data-act="tsb_open" data-id="ist" aria-label="افتح المسبحة">📿</button>');if(x.id==='kahf'&&isFri())return h;return h}}
const GRF_K='grFold';
function grfGet(){try{return JSON.parse(localStorage.getItem(GRF_K)||'{}')}catch(e){return {}}}
function grfKey(c){const k=[...c.classList].filter(x=>x!=='card'&&x!=='gfold').join('.');const t=(c.firstElementChild&&c.firstElementChild.textContent||'').replace(/[\d٠-٩%·\s]+/g,'').slice(0,14);return k+'|'+t}
function grFoldApply(){if(!(S.tab==='grow'&&!S.grSec)&&!(S.tab==='spr'&&!S.spSec))return;const sec=[...document.querySelectorAll('.sec')].find(x=>/النمو الشخصي|الروحانية/.test(x.textContent));if(!sec||!sec.parentElement)return;const F=grfGet();
 [...sec.parentElement.children].forEach(c=>{if(!c.classList.contains('card')||c.tagName==='BUTTON'||c.dataset.gf||c.children.length<2)return;
  const k=grfKey(c);c.dataset.gf=k;const b=document.createElement('button');b.type='button';b.className='gfb';b.dataset.act='gr_fold';b.dataset.k=k;b.setAttribute('aria-label','اطوِ البطاقة أو وسّعها');c.insertBefore(b,c.firstChild);if(F[k])c.classList.add('gfold');b.setAttribute('aria-expanded',F[k]?'false':'true')})}
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{grFoldApply()}catch(e){}return x}}
Object.assign(A,{
 tsb_open:d=>sheetTsb(d.id),
 tsb_pick:d=>{const T=tsbSt();T.last=d.id;TSB_CUR=tsbGet(d.id);prefsSave();tsbRefresh()},
 tsb_mode:d=>{const x=TSB_CUR;if(!x)return;const T=tsbSt();T.m[x.id]=Object.assign({},T.m[x.id]||{},{m:d.m});prefsSave();tsbRefresh()},
 tsb_cset:()=>{const x=TSB_CUR;if(!x)return;const v=Math.max(1,Math.min(10000,Math.round(+($('#tsb_c')||{}).value||0)));if(!v)return;const T=tsbSt();T.m[x.id]={m:'c',c:v};prefsSave();tsbRefresh();toast('✓ العدد '+v)},
 tsb_dec:()=>tsbInc(-1),
 tsb_zero:()=>{const b=$('#ts_zero');if(b&&!b.dataset.sure){b.dataset.sure='1';b.textContent='اضغط ثانية للتصفير';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='↺ صفّر'}},2500);return}const x=TSB_CUR;if(!x)return;tsbDay()[x.id]=0;tsbSync(x);prefsSave();tsbRefresh()},
 ts_snd2:()=>{const T=tsSt();T.snd=!T.snd;prefsSave();tsbRefresh()},
 tsb_new:()=>{S.tsbNew=!S.tsbNew;tsbRefresh();setTimeout(()=>{const i=$('#tsb_nt');if(i)i.focus()},50)},
 tsb_add:()=>{const t=(($('#tsb_nt')||{}).value||'').trim();if(!t){toast('اكتب الذكر أولاً');return}const T=tsbSt(),id='u'+Date.now().toString(36);T.cu.push({id,t:t.slice(0,200)});T.last=id;S.tsbNew=false;TSB_CUR=tsbGet(id);prefsSave();tsbRefresh()},
 tsb_del:d=>{const T=tsbSt();T.cu=T.cu.filter(x=>x.id!==d.id);T.last='ist';TSB_CUR=tsbGet('ist');prefsSave();tsbRefresh()},
 fri_open:()=>sheetFri(),
 fri_tg:d=>{const F=friLog(),L=grLog();if(d.k==='khf'&&L.s.kahf&&!F.khf){delete L.s.kahf}else{F[d.k]=F[d.k]?0:1;if(!F[d.k])delete F[d.k];if(d.k==='khf'&&grSt().sp.some(x=>x.id==='kahf'&&x.on)){if(F.khf)L.s.kahf=1;else delete L.s.kahf}}grSave();sheetFri();if(friDone()===FRI.length)toast('تقبّل الله، أتممت أعمال الجمعة')},
 gr_day:()=>{if(isFri())sheetFri();else{S.grSec='sp';render()}},
 gr_fold:d=>{const F=grfGet();F[d.k]=F[d.k]?0:1;if(!F[d.k])delete F[d.k];try{localStorage.setItem(GRF_K,JSON.stringify(F))}catch(e){}const c=document.querySelector(`[data-gf="${CSS.escape(d.k)}"]`);if(c){c.classList.toggle('gfold',!!F[d.k]);const b=c.querySelector(':scope>.gfb');if(b)b.setAttribute('aria-expanded',F[d.k]?'false':'true')}}});
/* إغلاق المسبحة يحدّث اللوحة */
{const _cs=closeSheet;closeSheet=function(){const sh=$('#sheet'),was=sh&&sh.classList.contains('tsbsh');if(was){sh.classList.remove('tsbsh');TSB_CUR=null;clearTimeout(TSB_SV);prefsSave()}const r=_cs.apply(this,arguments);if(was)setTimeout(()=>{if(S.tab==='grow'||S.tab==='spr')render()},60);return r}}
