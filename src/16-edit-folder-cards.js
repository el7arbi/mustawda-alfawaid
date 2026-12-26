/* ---------- تعديل المكتبات والرفوف والمجلدات بالضغطة المطولة (v2.01) ---------- */
let LED=null,LEDLP=null;
function edReturn(){if(LED){closeSheet();Object.assign(ED,LED);render()}else{sheetEd();render()}}
const ledCtx=()=>S.tab==='map'?{k:'lib',f:'',nb:''}:S.tab==='lib'&&S.fieldF&&!S.nbF&&S.fieldF!==VAULT_LIB?{k:'nb',f:S.fieldF,nb:''}:S.tab==='lib'&&S.fieldF&&S.nbF&&!S.topicF&&S.fieldF!==VAULT_LIB?{k:'tp',f:S.fieldF,nb:S.nbF}:null;
const ledOn=()=>{const c=ledCtx();return !!(LED&&c&&c.k===LED.k&&c.f===LED.f&&c.nb===LED.nb)};
function ledHTML(){Object.assign(ED,LED);const L=edList(),t={lib:'المكتبات',nb:'الرفوف',tp:'المجلدات'}[LED.k];
 return `<div class="hedbar"><div><b>تعديل ${t}</b><small>اسحب ≡ للترتيب · «تعديل» للاسم والرمز${LED.k==='lib'?' واللون':''} · ⊖ للحذف</small></div>${LED.k==='lib'?'<button class="btn g" data-act="lo_def">الافتراضي</button>':''}<button class="btn s" data-act="led_done">تم</button></div>
 <div class="edl ljig">${L.map(n=>{const c=edCount(LED.k,LED.f,LED.nb,n),pr=edProt(LED.k,LED.f,n);return `<div class="edr" data-n="${esc(n)}"><button class="edx" data-act="ed_del" data-n="${esc(n)}" ${pr?'disabled title="قسم أساسي لا يُحذف"':''} aria-label="حذف">−</button><span class="ede">${edIc(LED.k,LED.f,n)}</span><span class="edt"><b>${esc(n)}</b><small>${c?fawaidN(c):'فارغ'}</small></span><button class="edb" data-act="ed_item" data-n="${esc(n)}">تعديل</button><span class="dh" aria-label="اسحب لتغيير الترتيب">≡</span></div>`}).join('')||'<div class="empty">لا شيء هنا بعد.</div>'}</div>`}
function ledEnter(){const c=ledCtx();if(!c)return;LED=c;Object.assign(ED,c);try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}HBSWALLOW=Date.now();render();const b=$('.hedbar');if(b)b.scrollIntoView({block:'start',behavior:'smooth'})}
const LED_SEL='#app .libboxes .box,#app .card.lib>.n.lh,#app .shl .nbk,#app .shl .n[data-act=topic],#app .boxes .box';
/* 2.68: الضغط المطوّل يفتح تعديل ما ضُغط عليه نفسه: المكتبة، أو الرف، أو المجلد — لا تعديل المكتبات دائماً (بلاغ يحيى) */
function ledTarget(b){if(b.matches('.shl .nbk')){const l=b.querySelector('.nbl');const f=l&&l.dataset.f,n=l&&l.dataset.n;return f&&n!==''&&f!==VAULT_LIB?{k:'nb',f}:null}
 if(b.matches('.shl .n[data-act=topic]')){let li=b.closest('li');while(li&&!(li.firstElementChild&&li.firstElementChild.classList.contains('nbk')))li=li.parentElement&&li.parentElement.closest('li');const l=li&&li.querySelector(':scope>.nbk .nbl');return l&&l.dataset.n&&l.dataset.f!==VAULT_LIB?{k:'tp',f:l.dataset.f,nb:l.dataset.n}:null}
 return {k:''}}
document.addEventListener('pointerdown',e=>{if(LED||HED||!ledCtx())return;const b=e.target.closest(LED_SEL);if(!b||b.closest('#sheet'))return;const tg=ledTarget(b);if(!tg)return;
 const x0=e.clientX,y0=e.clientY;clearTimeout(LEDLP&&LEDLP.t);LEDLP={x0,y0,t:setTimeout(()=>{LEDLP=null;if(!tg.k){ledEnter();return}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}HBSWALLOW=Date.now();sheetEd(tg.k,tg.f,tg.nb)},550)}});
document.addEventListener('pointermove',e=>{if(LEDLP&&Math.hypot(e.clientX-LEDLP.x0,e.clientY-LEDLP.y0)>9){clearTimeout(LEDLP.t);LEDLP=null}});
['pointerup','pointercancel','scroll'].forEach(ev=>document.addEventListener(ev,()=>{if(LEDLP){clearTimeout(LEDLP.t);LEDLP=null}},true));
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest(LED_SEL))e.preventDefault()});
function ledActs(){Object.assign(A,{led_open:()=>ledEnter(),led_done:()=>{LED=null;render();toast('حُفظ الترتيب ✓')}})}
ledActs();
/* ---------- بطاقة على نمط المجلد (v1.98): تقليد البطاقات + قالب المجلد + نوع البطاقة + تحقق ---------- */
const HC_KINDS=[['auto','📁 نمط المجلد'],['fw','📚 فائدة'],['bio','👤 ترجمة عَلَم'],['term','🔤 تعريف مصطلح'],['book','📖 ملخص كتاب'],['idea','💡 فكرة']];
let HC={kind:'auto',busy:false,tplOpen:false};
async function aiJ(mode,payload){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;
 const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({mode,payload})});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||'خطأ '+r.status);return j}
function hcCtx(){const f=($('#c_field')||{}).value||'',nb=($('#c_notebook')||{}).value||'',tp=(($('#c_topic')||{}).value||'').trim();return {f,nb:nb==='__new'?'':nb,tp}}
const hcKeys=c=>[c.f+'|'+c.nb+'|'+c.tp,c.f+'|'+c.nb,c.f].filter((k,ix)=>ix===2?!!c.f:ix===1?!!c.nb:!!c.tp);
function hcTpl(c){const T=PREFS.tpls||{};for(const k of hcKeys(c))if(T[k]&&T[k].t)return {k,t:T[k].t,own:k===hcKeys(c)[0]};return null}
const hcPath=c=>[c.f,c.nb,c.tp].filter(Boolean).join(' › ');
function hcSamplesFor(c){const ok=i=>!isVault(i)&&i.degree!==GEN_DEG&&natOf(i)!=='task'&&String(i.text||'').trim().length>40;
 const tpm=i=>!c.tp||i.topic===c.tp||String(i.topic||'').startsWith(c.tp+' >');
 const lv=[['المجلد',i=>i.field===c.f&&i.notebook===c.nb&&c.tp&&tpm(i)],['الرف',i=>i.field===c.f&&i.notebook===c.nb],['المكتبة',i=>i.field===c.f]];
 for(const [scope,fn] of lv){const a=S.items.filter(i=>ok(i)&&fn(i));if(a.length>=2||scope==='المكتبة'){a.sort((x,y)=>(!!y.fav-!!x.fav)||(y.created-x.created));return {scope,n:a.length,samples:a.slice(0,5).map(i=>({title:i.title||autoTitle(i.text),text:i.text}))}}}
 return {scope:'',n:0,samples:[]}}
function hcPanel(){const el=$('#c_genp');if(!el)return;const c=hcCtx(),S2=hcSamplesFor(c),tp=hcTpl(c);
 if(c.f===VAULT_LIB||c.f===VAULT_OLD||VAULT_SH.includes(c.nb)){el.innerHTML='<div class="spnote">الرفوف الخاصة لا تُرسل إلى الذكاء الاصطناعي.</div>';return}
 el.innerHTML=`<div class="hcp-h"><b>✨ بطاقة على نمط: ${esc(hcPath(c)||'اختر المكتبة والرف أولاً')}</b><button type="button" class="ib" data-act="hc_close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" style="margin-top:6px">موضوع البطاقة</label><input id="hc_subj" class="f" placeholder="مثل: ألبرت باندورا، أو: التعلّم بالملاحظة" value="${esc(HC.subj||'')}">
 <div class="hck">${HC_KINDS.map(([k,v])=>`<button type="button" data-act="hc_kind" data-k="${k}" class="${HC.kind===k?'on':''}">${v}</button>`).join('')}</div>
 <div class="hcinfo">📑 تتعلّم من ${S2.n?`${Math.min(5,S2.n)} بطاقات من ${S2.scope} (${S2.n} فيه)`:'لا بطاقات بعد في هذا المكان، فتكتب بنمط عام'}</div>
 <div class="hctpl"><div class="row" style="justify-content:space-between;align-items:center;gap:6px"><span>🧩 قالب ${tp?(tp.own?'هذا المكان':'موروث من «'+esc(tp.k.split('|').slice(-1)[0]||tp.k)+'»'):'المكان: لا يوجد'}</span>
  <span>${S2.n>=2?`<button type="button" class="btn g" data-act="hc_tplx">${tp?'↻ أعد استخراجه':'استخرجه من البطاقات'}</button>`:''}${tp?` <button type="button" class="btn g" data-act="hc_tplv">${HC.tplOpen?'إخفاء':'عرض وتعديل'}</button>`:''}</span></div>
  ${(HC.tplOpen&&tp)||HC.tplDraft?`<textarea id="hc_tpl" class="f" style="min-height:150px;font-size:14px;line-height:1.8;margin-top:6px">${esc(HC.tplDraft||(tp&&tp.t)||'')}</textarea><div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn s" style="flex:1" data-act="hc_tpls">اعتمد قالباً لـ«${esc(c.tp||c.nb||c.f)}»</button>${tp&&tp.own?'<button type="button" class="btn g" data-act="hc_tpld">احذفه</button>':''}</div>`:''}</div>
 <label class="hcv"><input type="checkbox" id="hc_ver" ${HC.ver===false?'':'checked'}> 🔎 تحقّق من الوقائع ببحث الويب واذكر المصادر</label>
 <input id="hc_note" class="f" placeholder="توجيه إضافي (اختياري): ركّز على أثره في الإرشاد الأسري" value="${esc(HC.note||'')}">
 <button type="button" class="btn ai w" style="width:100%;margin-top:8px" data-act="hc_go" ${HC.busy?'disabled':''}>${HC.busy?'<span class="lcspin" style="width:16px;height:16px;display:inline-block;vertical-align:-3px"></span> يكتب ويتحقق…':ic('spark')+' اكتب البطاقة'}</button>
 <div id="hc_out">${HC.res?hcResHTML(HC.res):''}</div>`;hydrate(el)}
function hcResHTML(r){return `${(r.person||HC.kind==='bio')?hcImgHTML(r):''}<div class="hcres">✓ كُتبت في المحرر بدرجة «${GEN_DEG}». راجعها قبل الحفظ.${r.unsure&&r.unsure.length?`<div class="hcun"><b>⚠️ لم يتحقق منها:</b><ul>${r.unsure.map(u=>`<li>${esc(u)}</li>`).join('')}</ul></div>`:''}${r.sources&&r.sources.length?`<div class="hcsrc"><b>🔗 المصادر:</b>${r.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title||x.url)}</a>`).join('')}</div>`:r.ver?'<div class="spnote">لم يجد البحث مصدراً يُعتمد، فراجع الوقائع بنفسك.</div>':''}</div>`}
function hcImgHTML(r){const I=HC.img||{};return `<div class="hcimg"><div class="row" style="justify-content:space-between;align-items:center"><b>🖼️ صورة العَلَم</b><span class="spnote">${I.picked?'✓ أُرفقت':'اختر صورة أو تجاوز'}</span></div>
 ${I.busy?'<div class="spnote" style="margin:8px 0">يبحث في ويكيميديا كومنز…</div>':I.list?(I.list.length?`<div class="hcig">${I.list.map((x,k)=>`<button type="button" class="hcit ${I.picked===k+1?'on':''}" data-act="hc_img" data-k="${k}"><img src="${esc(x.thumb)}" alt="" loading="lazy"><small>${esc(x.lic||'')}</small></button>`).join('')}</div><div class="spnote">من ويكيميديا كومنز بتراخيص حرة. تأكد أن الصورة لصاحب الترجمة نفسه.</div>`:'<div class="spnote" style="margin:8px 0">لم أجد صورة حرة الترخيص باسمه في كومنز.</div>'):''}
 ${I.mine?`<div class="hcig">${I.mine.length?I.mine.map(a=>`<button type="button" class="hcit" data-act="hc_mine" data-id="${esc(a.id)}"><img data-sp="${esc(a.ref)}" alt=""><small>${esc(a.title||'')}</small></button>`).join(''):'<div class="spnote">لا صور محفوظة في الاستوديو بعد.</div>'}</div>`:''}
 <div class="row" style="gap:6px;margin-top:8px"><button type="button" class="btn g" style="flex:1" data-act="hc_mineo">💾 من صوري</button><button type="button" class="btn g" style="flex:1" data-act="m_img">📤 ارفع صورة</button></div></div>`}
async function hcImgSearch(r){const q=(r.en||HC.subj||'').trim();if(!q)return;HC.img={busy:true};hcPanel();
 try{const L=await srcFetch('wc',{q});HC.img={list:(L||[]).filter(x=>x.thumb&&x.lic).slice(0,6)}}catch(e){HC.img={list:[]}}hcPanel()}
async function hcAttachBlob(blob,name,credit){if(!user){toast('سجّل الدخول أولاً');return false}const ext=(blob.type.split('/')[1]||'jpg').replace('jpeg','jpg').replace('svg+xml','svg');const path=`${user.id}/${uid()}.${ext}`;
 const {error}=await sb.storage.from('media').upload(path,blob,{contentType:blob.type,upsert:false,cacheControl:'31536000'});if(error){toast('تعذّر الرفع: '+(error.message||''));return false}
 capNew.push(path);capMedia.unshift({k:'img',p:path,n:String(name||'').slice(0,80),s:blob.size});renderCapMedia();
 if(credit){const ta=$('#c_text');ta.value=String(ta.value||'').replace(/\n\n\*الصورة: [^\n]*\*$/,'')+'\n\n*الصورة: '+credit+'*'}return true}
async function hcPickImg(k){const x=((HC.img||{}).list||[])[k];if(!x)return;toast('يرفق الصورة…');
 try{const [b]=await srcFetch('img',{q:x.url||x.thumb});if(!b)throw new Error('تعذّر جلب الصورة');const bin=Uint8Array.from(atob(b.data),c=>c.charCodeAt(0));
  const ok=await hcAttachBlob(new Blob([bin],{type:b.type}),'صورة: '+(HC.subj||''),['ويكيميديا كومنز',x.author,x.lic].filter(Boolean).join(' · ')+(x.src?' — '+x.src:''));if(ok){HC.img.picked=k+1;hcPanel();toast('أُرفقت الصورة مع نسبتها ✓')}}catch(e){toast('تعذّر: '+e.message)}}
async function hcPickMine(id){const a=(ASSETS||[]).find(x=>x.id===id);if(!a)return;try{const ext=(a.ref.split('.').pop()||'jpg');const path=`${user.id}/${uid()}.${ext}`;const {error}=await sb.storage.from('media').copy(a.ref,path);if(error)throw error;
 capNew.push(path);capMedia.unshift({k:'img',p:path,n:String(a.title||'صورة').slice(0,80),s:0});renderCapMedia();if(a.lic||a.author){const ta=$('#c_text');ta.value=String(ta.value||'').replace(/\n\n\*الصورة: [^\n]*\*$/,'')+'\n\n*الصورة: '+[a.author,a.lic].filter(Boolean).join(' · ')+'*'}
 HC.img=Object.assign(HC.img||{},{mine:null,picked:-1});hcPanel();toast('أُرفقت الصورة ✓')}catch(e){toast('تعذّر: '+(e.message||e))}}
function hcSave(){const s1=$('#hc_subj'),n=$('#hc_note'),v=$('#hc_ver'),t=$('#hc_tpl');if(s1)HC.subj=s1.value;if(n)HC.note=n.value;if(v)HC.ver=v.checked;if(t)HC.tplDraft=t.value}
async function hcGo(){hcSave();const c=hcCtx();if(!c.f){toast('اختر المكتبة أولاً');return}if(c.f===VAULT_LIB||c.f===VAULT_OLD||VAULT_SH.includes(c.nb)){toast('الرفوف الخاصة لا تُرسل إلى الذكاء الاصطناعي');return}const subj=(HC.subj||'').trim();if(subj.length<2){toast('اكتب موضوع البطاقة');return}if(HC.busy)return;
 const S2=hcSamplesFor(c),tp=hcTpl(c);HC.busy=true;HC.res=null;hcPanel();
 try{const r=await aiJ('herecard',{subject:subj,kind:HC.kind,path:hcPath(c),samples:S2.samples,tpl:HC.tplDraft||(tp&&tp.t)||'',note:HC.note||'',verify:HC.ver!==false});
  let md=String(r.text||'').trim();if(r.unsure&&r.unsure.length)md+='\n\n**للتحقق قبل الاعتماد:** '+r.unsure.join('؛ ');if(r.sources&&r.sources.length)md+='\n\n**المصادر:**\n'+r.sources.map(x=>'- '+(x.title||'مصدر')+': '+x.url).join('\n');
  $('#c_text').value=md;const ti=$('#c_title');if(ti&&!ti.value.trim())ti.value=r.title||subj;
  const dg=$('#c_degree');if(dg){[...dg.options].forEach(o=>{if(o.value===GEN_DEG)o.hidden=false});dg.value=GEN_DEG;dirty.add('c_degree')}
  const tg=$('#c_tags');if(tg&&r.tags&&r.tags.length){const cur=tg.value.split(/[،,]\s*/).map(x=>x.trim()).filter(Boolean);tg.value=[...new Set(cur.concat(r.tags))].join('، ');dirty.add('c_tags')}
  capNat='fw';capNatManual=true;const nb=$('#c_natbar');if(nb)nb.innerHTML=natBtns();
  HC.res=Object.assign({ver:HC.ver!==false},r);HC.img=null;toast('كُتبت البطاقة ✓ راجعها ثم احفظ');if(r.person||HC.kind==='bio')setTimeout(()=>hcImgSearch(r),0)}
 catch(e){toast('تعذّر: '+e.message)}finally{HC.busy=false;hcPanel()}}
async function hcTplX(){hcSave();const c=hcCtx(),S2=hcSamplesFor(c);if(S2.n<2){toast('يحتاج المكان بطاقتين على الأقل');return}toast('يستخرج القالب من '+Math.min(5,S2.n)+' بطاقات…');
 try{const r=await aiJ('tplinfer',{path:hcPath(c),samples:S2.samples});HC.tplDraft=r.tpl||'';HC.tplOpen=true;hcPanel();toast('راجع القالب ثم اعتمده')}catch(e){toast('تعذّر: '+e.message)}}
function hcTplSave(){hcSave();const c=hcCtx(),k=hcKeys(c)[0],t=(HC.tplDraft||'').trim();if(!k||!t){toast('القالب فارغ');return}PREFS.tpls=Object.assign({},PREFS.tpls||{},{[k]:{t,at:Date.now()}});prefsSave();HC.tplDraft='';HC.tplOpen=false;hcPanel();toast('اعتُمد القالب لهذا المكان ✓')}
function hcInit(){const el=$('#c_genp');if(!el)return;['c_field','c_notebook','c_topic'].forEach(id=>{const x=$('#'+id);if(x)x.addEventListener('change',()=>{if(!el.hidden){hcSave();HC.tplDraft='';hcPanel()}})})}
Object.assign(A,{hc_open:()=>{const el=$('#c_genp');if(!el)return;HC={kind:'auto',busy:false,tplOpen:false};el.hidden=false;hcInit();hcPanel();const s1=$('#hc_subj');if(s1)s1.focus()},
 hc_img:d=>hcPickImg(+d.k),hc_mine:d=>hcPickMine(d.id),hc_mineo:async()=>{await assetsLoad();HC.img=Object.assign(HC.img||{},{mine:(ASSETS||[]).filter(a=>a.kind==='img').slice(0,24)});hcPanel()},
 hc_close:()=>{const el=$('#c_genp');if(el)el.hidden=true},hc_kind:d=>{hcSave();HC.kind=d.k;hcPanel()},hc_go:()=>hcGo(),hc_tplx:()=>hcTplX(),hc_tplv:()=>{hcSave();HC.tplOpen=!HC.tplOpen;if(!HC.tplOpen)HC.tplDraft='';hcPanel()},hc_tpls:()=>hcTplSave(),
 hc_tpld:()=>{const k=hcKeys(hcCtx())[0];if(!k||!confirm('حذف قالب هذا المكان؟'))return;const T=Object.assign({},PREFS.tpls||{});delete T[k];PREFS.tpls=T;prefsSave();HC.tplOpen=false;HC.tplDraft='';hcPanel()}});
function vLearn(){const sec=LN_SECS.find(x=>x[0]===S.lnSec&&x[0]!=='rev');
 if(!sec)return `${vwBar('التعلّم والتذكّر — استرجع، طبّق، راجع، قِس','nav','ln',VW_NAV,'list')}
 <div class="${navCls('ln')}">${LN_SECS.map(x=>`<button class="setrow" ${x[0]==='rev'?'data-act="tab" data-t="review"':`data-act="ln_sec" data-p="${x[0]}"`}><span class="sei">${x[1]}</span><span class="set"><b>${x[2]}</b><small>${esc(x[3]())}</small></span><span class="sech">${ic('chev')}</span></button>`).join('')}</div>`;
 const body={cards:lnCards,quiz:lnQuiz,case:lnCase,memo:lnMemo,crs:lnCrs,mast:lnMast,lsci:lnLsci,lect:vLect}[sec[0]];
 return `<div class="sthd"><button class="ib" data-act="ln_sec" data-p="">${ic('chev')}</button><h2>${sec[1]} ${sec[2]}</h2></div>${body()}`}
Object.assign(A,{ln_sec:d=>{S.lnSec=d.p||'';if(d.p!=='crs')S.crs=null;render();window.scrollTo(0,0)}});
