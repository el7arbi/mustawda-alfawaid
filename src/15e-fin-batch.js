/* 2.59: بطاقة «دورة الراتب» المدمجة وصفحة «أضف مصروفات» (طلب يحيى 25 ديسمبر 2026، اختياره أ).
   - بطاقة مختصرة قابلة للطيّ: موعد الراتب، والبطارية، وبقي / يكفي في اليوم / صرفت، وزر «➕ أضف مصروفات»، وأكثر أربعة بنود استعمالاً.
     و«🔋 نزل الراتب» يظهر في الأسبوع الأخير من الدورة أو حين لم يُسجَّل الراتب.
   - شبكة البنود الستة عشر انتقلت من اللوحة إلى صفحة الإضافة.
   - صفحة الإضافة بثلاث طرق تصبّ في قائمة مراجعة واحدة: اكتب (يُفرَّق على الجهاز بلا ذكاء)، واختر، وصورة (فواتير أو لقطات إشعارات البنك، واحدة أو عدة صور، وتُقرأ بالذكاء كقراءة الفواتير اليوم، وتُحفظ في أرشيف الفواتير).
   - نصيحة واحدة في المالية: النصيحة العلمية، وتحتها نصيحتك المالية الخاصة «من بياناتك» (اختيار يحيى أ). */
function finTopCats(n){const c={},cut=Date.now()-90*864e5;(FIN.tx||[]).forEach(x=>{if(x.kind==='out'&&x.ts>cut)c[x.cat]=(c[x.cat]||0)+1});
 return finOutFor(FIN.ent).map((x,i)=>[x,i]).filter(([x])=>x[0]!=='أخرى').sort((a,b)=>(c[b[0][0]]||0)-(c[a[0][0]]||0)||a[1]-b[1]).slice(0,n).map(([x])=>x)}
finSalCard=function(){const F=finSet(),sl=F.sal;
 if(!sl||!(sl.net>0))return `<button class="card fsal fsal0" data-act="fsal_set"><b>💼 أضف راتبك ويوم نزوله</b><small>فتبدأ حسبة الميزانية والمصروف من لحظة نزول الراتب، ويذكّرك التطبيق قبله.</small></button>`;
 const now=Date.now(),k=finMoKey(now),nk=finMoShift(k,1),ns=finCycStart(nk),dl=Math.max(0,Math.ceil((ns-now)/DAY)),S0=finSafeV(),got=finSalGot(k),virt=!got&&finSalVirt(),on=got||virt,pct=S0.inc?S0.v*100/S0.inc:0,near=dl<=7;
 const sub=on?'الراتب القادم '+finDaysAr(dl)+' · '+finDM(ns):'موعده '+finDM(finCycStart(k))+' · المتوقَّع '+finFmt(sl.net);
 const sum=on?'بقي '+finFmt(S0.v)+' · الراتب '+finDaysAr(dl):'لم يُسجَّل راتب هذه الدورة';
 const P=finPayL(),pn=P.me.length,pt=pn+P.done.length;
 return `<div class="card fsal fsalc" data-sdfk="fin:sal" data-sdfd="1" data-sdfs="${esc(sum)}"><div class="fsalh"><b>🔋 ${on?'دورة راتب '+esc(finMoN(k)):'راتب '+esc(finMoN(k))}</b><small>${esc(sub)}</small></div>
 ${finBat(on?pct:0,on?'':'chg')}
 ${virt?`<button type="button" class="fsvirt" data-act="fsal_early">⏳ لم تؤكّد نزول الراتب بعد، فحُسب المتوقَّع ${finFmt(sl.net)} مؤقتاً <b>أكّده ›</b></button>`:''}
 ${on?`<div class="fsalt"><div><small>بقي</small><b class="${S0.v<0?'neg':''}">${finFmt(S0.v)}</b></div><div><small>يكفي في اليوم</small><b>${S0.v>0?finFmt(S0.day):'—'}</b></div><div><small>صرفت</small><b>${finFmt(S0.out)}</b></div></div>`:''}
 <button class="btn w fsadd" data-act="fbx_open">➕ أضف مصروفات</button>
 ${S0.ex>0?`<small class="muted fsex">💰 دخل إضافي في هذه الدورة ${finFmt(S0.ex)} · خارج الحسبة</small>`:''}
 <div class="fslinks">${!got&&!virt||near?`<button type="button" class="lnk fsgo" data-act="fsal_early">🔋 نزل الراتب</button>`:''}${pt?`<button type="button" class="lnk ${pn?'fspay':''}" data-act="fpay_open">✋ دفعات الراتب ${pn?'('+pn+')':'✓'}</button>`:''}<button type="button" class="lnk" data-act="fxin_open">＋ دخل إضافي</button></div></div>`};
/* لوحة المالية: بلا شبكة البنود، وتبقى المصروفات العارضة والمتكررة */
function finDashGrid(){const Q=finFreq();return `${finOccRow()}${Q.length?`<div class="scroll fnrep">${Q.map(x=>`<button type="button" class="chip" data-act="fn_again" data-id="${x.id}">${finCatE(x.cat)} ${esc(x.note)} <b><bdi dir="ltr">${x.amount}</bdi></b></button>`).join('')}</div>`:''}`}
/* نصيحة واحدة: تُحذف نصيحة المالية من بطاقة «يحتاج انتباهك» وتصير «من بياناتك» تحت النصيحة العلمية */
function finTipNow(){const F=finSet();return F.tip&&F.tip.d===finToday()?F.tip:finTipLocal()}
/* 2.60 (طلب يحيى): «يحتاج انتباهك» بطاقة حمراء واحدة أعلى المالية فوق دورة الراتب، تظهر حين يوجد ما يستحق فقط.
   السحب لليمين يُظهر «إخفاء حتى الغد» و«احذف هذه الرسالة» (تعود إن جدّ تنبيه آخر). والضغط عليها يفتح صفحة كل ما يحتاج انتباهك.
   وحُذفت القائمة من المربع الوردي، وبطاقة «مشكلة في الدفع» المنفصلة من اللوحة (صارت داخل الصفحة). */
function finAttRows(){let h='';try{h=_finHeroOrig()}catch(e){return []}const a=h.indexOf('<div class="fhlist">');if(a<0)return [];const b=h.indexOf('<div class="fhtip',a),t=document.createElement('template');t.innerHTML=h.slice(a,b<0?undefined:b);
 const L=t.content.querySelector('.fhlist');return L?[...L.querySelectorAll(':scope>.fhr')].map(r=>({t:(r.querySelector('b')||r).textContent.trim(),k:(r.querySelector('b')||r).textContent.replace(/[\d٠-٩.,]+/g,'#').trim().slice(0,120),h:r.outerHTML,bill:r.classList.contains('fbl')})):[]}
function finAttSt(){try{return JSON.parse(localStorage.getItem('finAtt')||'{}')}catch(e){return {}}}
function finAttSet(o){try{localStorage.setItem('finAtt',JSON.stringify(o))}catch(e){}}
function finAttCard(){const R=finAttRows();if(!R.length)return '';const st=finAttSt(),now=Date.now();if(st.until&&now<st.until)return '';const D=new Set(st.gone||[]),L=R.filter(r=>!D.has(r.k));if(!L.length)return '';const op=!!S.fattOpen;
 return `<div class="fattw"><div class="fatta"><button type="button" data-act="fatt_snooze">⏰<span>إخفاء حتى الغد</span></button><button type="button" data-act="fatt_gone">🗑<span>احذف هذه الرسالة</span></button></div>
 <div class="card fbill fatt ${op?'op':''}" data-act="fatt_tg"><div class="fatth"><span>⚠️</span><b>يحتاج انتباهك${L.length>1?' ('+L.length+')':''}</b><small>${esc(L[0].t)}</small><i>${ic('chev')}</i></div>
 ${op?`<div class="fattl">${L.slice(0,3).map(r=>r.h).join('')}</div>${L.length>3?`<small class="muted">و${L.length-3} غيرها</small>`:''}<button type="button" class="btn g w fattall" data-act="fatt_open">🔔 كل التنبيهات المالية المهمة ›</button><small class="muted fatthint">اسحب البطاقة لليمين لإخفائها</small>`:''}</div></div>`}
function sheetFinAtt(){const R=finAttRows(),AL=finAlerts(),T=new Set(AL.map(x=>String(x.t||'').trim()));const rows=R.filter(r=>!r.bill&&!T.has(r.t));
 const bill=finBillHTML(),al=AL.filter(x=>x.k!=='b');
 openSheet(`<div class="hd"><h2>🔔 يحتاج انتباهك</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${bill}${rows.length?`<div class="card fattsh">${rows.map(r=>r.h).join('')}</div>`:''}
 ${al.length?`<div class="sec"><span>التنبيهات</span><small>${al.length}</small></div><div class="card falc">${al.map(finAlRow).join('')}</div>`:''}
 ${!bill&&!rows.length&&!al.length?'<div class="emp"><div class="emi">✓</div><b>لا شيء يحتاج انتباهك الآن</b></div>':''}
 <button class="btn g w" style="margin-top:10px" data-act="fn_rem">⚙ إعداد التذكيرات</button>`)}
let _finHeroOrig=finHero;
finHero=function(){if(finCycOn())return typeof sdTipCard==='function'?sdTipCard('fin'):'';let h=_finHeroOrig.apply(this,arguments);const a=h.indexOf('<div class="fhlist">'),b=h.indexOf('<div class="fhtip');if(b>=0)h=h.slice(0,a>=0?a:b)+'</div>';else if(a>=0)h=h.slice(0,a)+'</div>';return h.replace(/<b class="fhti">[^<]*<\/b>/,'')+(typeof sdTipCard==='function'?sdTipCard('fin'):'')};
{const _s=finSalCard;finSalCard=function(){return finAttCard()+_s.apply(this,arguments)}}
/* السحب لليمين على البطاقة */
(()=>{let w=null,x0=0,y0=0,dx=0,mv=false;
 document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.fatt');if(!c||e.target.closest('button'))return;w=c.parentElement;if(w.classList.contains('open')){w.classList.remove('open');c.style.transform='';w=null;mv=true;return}x0=e.clientX;y0=e.clientY;dx=0;mv=false;c.style.transition='none'},{passive:true});
 document.addEventListener('pointermove',e=>{if(!w)return;const d=e.clientX-x0,dy=Math.abs(e.clientY-y0);if(!mv&&dy>12&&dy>Math.abs(d)){w=null;return}if(Math.abs(d)>8){mv=true;w.classList.add('drag')}dx=Math.max(0,Math.min(170,d));const c=w.querySelector('.fatt');if(c)c.style.transform=`translateX(${dx}px)`},{passive:true});
 document.addEventListener('pointerup',()=>{if(!w)return;w.classList.remove('drag');const c=w.querySelector('.fatt');if(c){c.style.transition='';if(dx>70){w.classList.add('open');c.style.transform='translateX(160px)'}else c.style.transform=''}w=null},{passive:true});
 document.addEventListener('click',e=>{if(mv&&e.target.closest&&e.target.closest('.fatt')){e.stopPropagation();e.preventDefault();mv=false}},true)})();
Object.assign(A,{
 fatt_open:()=>sheetFinAtt(),
 fatt_tg:()=>{S.fattOpen=!S.fattOpen;render()},
 fatt_snooze:()=>{const st=finAttSt(),t=new Date();t.setDate(t.getDate()+1);t.setHours(6,0,0,0);st.until=t.getTime();finAttSet(st);render();toast('أُخفيت حتى الغد')},
 fatt_gone:()=>{const st=finAttSt();st.gone=[...new Set([...(st.gone||[]),...finAttRows().map(r=>r.k)])].slice(-60);delete st.until;finAttSet(st);render();toast('حُذفت الرسالة، وتعود إن جدّ تنبيه آخر')}});
A.fb_open=()=>{FIN.sec='dash';sheetFinAtt()};
sheetFinOut=function(){fbxOpen()};

/* صفحة «أضف مصروفات» */
const FBX={rows:[],tab:'w',busy:0,n:0};
function fbxCat(label){const t=String(label||'').trim();if(!t)return 'أخرى';const F=finSet(),L=finOutFor(FIN.ent);
 try{const lr=(F.learn||{})[finKeyOf({note:t})];if(lr&&L.some(c=>c[0]===lr))return lr}catch(e){}
 const w=t.toLowerCase().split(/\s+/).filter(x=>x.length>1);
 const hit=L.find(c=>c[0]===t||c[0].split(' و')[0]===t)||L.find(c=>w.some(x=>c[0].includes(x)||(' '+(c[2]||'').toLowerCase()+' ').includes(' '+x+' ')))||L.find(c=>w.some(x=>(c[2]||'').toLowerCase().includes(x)));
 return hit?hit[0]:'أخرى'}
function fbxParse(s){const t=finDigits(String(s||'')).replace(/٫/g,'.').replace(/(\d),(\d{3})\b/g,'$1$2'),R=[],re=/([^\d\n،,;؛]*?)\s*(\d+(?:\.\d+)?)\s*(?:درهم|د\.?إ|aed)?/gi;let m;
 while((m=re.exec(t))){const lab=m[1].replace(/^[\s\-–—+،,;؛:]*(?:و\s*)?/,'').replace(/\s*(?:ب|بـ|=|:)\s*$/,'').trim(),a=parseFloat(m[2]);if(a>0)R.push({cat:fbxCat(lab),amount:a,note:lab.slice(0,80)})}
 return R}
/* اسم الفرد في السطر (مثل «رصيد فاطمة 50») يربطه بالفرد وبيته */
function fbxMemOf(r){const low=' '+String(r.note||'').toLowerCase()+' ';for(const m of finMems()){if(m.n&&m.n.length>1&&low.includes(' '+m.n.toLowerCase())){r.mem=m.id;r.ent=m.ent;return r}}
 /* 2.66: اسم البيت في السطر، مثل «بقالة أم فاطمة 200» */
 const al=[];finSet().ents.forEach(e=>{if(e.id==='me')return;[e.n,finEntS(e)].concat(String(e.k||'').split('|')).forEach(w=>{w=String(w||'').trim().toLowerCase();if(w.length>2)al.push([w,e.id])})});al.sort((a,b)=>b[0].length-a[0].length);for(const [w,id] of al){if(low.includes(' '+w)){r.ent=id;break}}return r}
function fbxRow(o){FBX.n++;return Object.assign({id:'r'+FBX.n,cat:'أخرى',amount:0,note:'',date:finToday(),src:'batch'},o)}
function fbxOpen(cat){if(!FBX.keep){FBX.rows=[];FBX.ent=FIN.ent||'me';FBX.mem='';const PA=finPayAccs(),F=finSet(),la=FIN.lastAcc&&FIN.lastAcc[FBX.ent];FBX.acc=(la&&PA.some(a=>a.id===la)?la:'')||(F.sal&&PA.some(a=>a.id===F.sal.acc)&&FBX.ent==='me'?F.sal.acc:'')||((PA.find(a=>a.ent===FBX.ent&&!finOwe(a))||PA.find(a=>!finOwe(a))||{}).id)||''}
 FBX.keep=0;if(cat){FBX.rows.push(fbxRow({cat,src:'tap'}));FBX.tab='c';FBX.focus=FBX.rows[FBX.rows.length-1].id}sheetFbx()}
/* 2.92 (ملاحظة يحيى 27 ديسمبر): لقطة إشعارات البنك فيها حركات كثيرة، وكانت تُعامَل كفاتورة واحدة فلا تُقرأ.
   كل حركة سطر بتاريخها ووقتها وحسابها، ولا تُحفظ اللقطة في أرشيف الفواتير. المسجّل من قبل يُعلَّم ولا يُحفظ إلا بطلب، والوارد (إيداع أو استرداد) يذهب إلى «حركات للمراجعة». */
const fbxOn=r=>+r.amount>0&&!r.dup;
const fbxTs=r=>r.time?new Date(r.date+'T'+r.time).getTime():r.date&&r.date!==finToday()?new Date(r.date+'T12:00').getTime():Date.now();
function fbxShots(T){const o={n:0,dup:0,rep:0,inn:0},used=new Set(FBX.rows.map(r=>r.dupId).filter(Boolean)),inn=[];
 /* لقطتان متداخلتان: يُحذف المتكرر بين الصور، لا المتكرر داخل الصورة نفسها */
 const k=x=>[x.date,x.time,(+x.amount).toFixed(2),String(x.merchant||'').toLowerCase()].join('|'),prev=new Set(FBX.rows.map(r=>r.sk).filter(Boolean));
 T.forEach(x=>{if(!(+x.amount>0))return;const sk=k(x);if(x.time&&prev.has(sk)){o.rep++;return}
  if(x.kind==='in'){inn.push({date:x.date,amount:+x.amount,kind:'in',merchant:x.merchant||'إيداع في الحساب',cat:'',card4:x.tail||''});return}
  const nm=String(x.merchant||'').trim(),ac=finAccMatch(x.tail),L=finOutFor(FIN.ent),ok=c=>c&&L.some(y=>y[0]===c);
  const kn=nm&&typeof fmKnown==='function'?fmKnown(nm):'',cat=ok(kn)?kn:ok(x.cat)&&x.cat!=='أخرى'?x.cat:fbxCat(nm);
  const r=fbxRow({cat,amount:+x.amount,note:nm||'خصم من البنك بلا اسم متجر',date:x.date||finToday(),time:x.time||'',src:'shot',sk,tail:x.tail||'',acc:ac?ac.id:'',nod:x.dated===false?1:0});
  const t=fbxTs(r),d=FIN.tx.filter(y=>y.kind==='out'&&!used.has(y.id)&&Math.abs(y.amount-r.amount)<.011&&Math.abs(y.ts-t)<=1.5*864e5).sort((a,b)=>Math.abs(a.ts-t)-Math.abs(b.ts-t))[0];
  if(d){used.add(d.id);r.dup=1;r.dupId=d.id;r.dupN=d.note||d.cat;o.dup++}else o.n++;FBX.rows.push(r)});
 if(inn.length){o.inn=finRevAdd(inn,'shot');finRevKeep()}return o}
function fbxTot(){const L=FBX.rows.filter(fbxOn);return {n:L.length,t:L.reduce((a,r)=>a+(+r.amount),0)}}
function sheetFbx(){const F=finSet(),PA=finPayAccs(),L=finOutFor(FBX.ent),{n,t}=fbxTot();
 const tabs=[['w','✍️','اكتب'],['c','🔘','اختر'],['p','📷','صورة']];
 const pane=FBX.tab==='w'?`<textarea id="fbx_t" class="f" rows="3" placeholder="مثل: بقالة 45، وقود 120، صيدلية 60"></textarea><small class="muted">اكتب أو أملِ بلوحة المفاتيح. يفرّقها التطبيق على جهازك بلا ذكاء اصطناعي.</small><button type="button" class="btn g w" style="margin-top:8px" data-act="fbx_parse">↓ أضفها إلى القائمة</button>`
  :FBX.tab==='c'?`<div class="fngrid fbxg">${L.map(([nm,e])=>`<button type="button" class="fgt" data-act="fbx_cat" data-c="${esc(nm)}"><span>${e}</span><small>${esc(nm.split(' و')[0])}</small></button>`).join('')}</div>`
  :`${S.aiOn?`<small class="muted">${FBX.busy?'⏳ '+esc(FBX.busy):'صوّر الفواتير، أو اختر لقطات إشعارات البنك، ويمكنك اختيار عدة صور معاً. كل حركة في اللقطة تصير سطراً، وصور الفواتير وحدها تُحفظ في الأرشيف. اضغط التبويب مرة أخرى لإضافة غيرها.'}</small>`:'<small class="muted">قراءة الصور تحتاج تفعيل الذكاء من الإعدادات.</small>'}`;
 openSheet(`<div class="hd"><h2>➕ أضف مصروفات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fbxtabs">${tabs.map(([k,e,nm])=>`<button type="button" class="${FBX.tab===k?'on':''}" data-act="fbx_tab" data-k="${k}">${e} ${nm}</button>`).join('')}</div>
 <div class="fbxpane">${pane}</div><input type="file" id="fbx_f" accept="image/*,application/pdf" multiple hidden><input type="file" id="fbx_af" accept="image/*,application/pdf" hidden>
 <div class="sec"><span>القائمة</span><small>${FBX.rows.length}</small></div>
 <div id="fbx_l">${FBX.rows.length?FBX.rows.map(r=>r.dup?`<div class="fbxr dup" data-id="${r.id}"><div class="fbxdh"><bdi>${esc(r.note||r.cat)}</bdi><b><bdi dir="ltr">${finFmt(r.amount)}</bdi></b></div><div class="fbxdup"><span>🔗 مسجّل من قبل${r.dupN&&r.dupN!==r.note?': '+esc(r.dupN):''}، ولن يتكرر.</span><button type="button" class="lnk" data-act="fbx_undup" data-id="${r.id}">ليس مكرراً، أضفه</button></div></div>`:`<div class="fbxr" data-id="${r.id}"><select class="f" data-f="cat" data-id="${r.id}">${L.map(([nm,e])=>`<option value="${esc(nm)}" ${nm===r.cat?'selected':''}>${e} ${esc(nm)}</option>`).join('')}</select>
  <div class="fbxa"><div class="fnamt sm"><input inputmode="decimal" data-f="amount" data-id="${r.id}" value="${r.amount||''}" placeholder="0" aria-label="المبلغ"><span>${esc(F.cur==='AED'?'د.إ':F.cur)}</span></div><input class="f" data-f="note" data-id="${r.id}" value="${esc(r.note||'')}" placeholder="ملاحظة" dir="auto"><button type="button" class="ib fbxx" data-act="fbx_del" data-id="${r.id}" aria-label="احذف السطر">${ic('x')}</button></div>
  <div class="fbxm"><input class="f" type="date" data-f="date" data-id="${r.id}" value="${esc(r.date)}">${!(r.mem&&finMem(r.mem))&&!(FBX.mem&&!r.ent)&&(r.ent||FBX.ent)!=='me'&&F.ents.find(e=>e.id===(r.ent||FBX.ent))?`<span class="bd fbxmb">${(F.ents.find(e=>e.id===(r.ent||FBX.ent))||{}).e||'🏠'} ${esc(finEntS(F.ents.find(e=>e.id===(r.ent||FBX.ent))))} <button type="button" class="lnk" data-act="fbx_rent" data-id="${r.id}" aria-label="اجعله لي">✕</button></span>`:''}${r.mem&&finMem(r.mem)?`<span class="bd fbxmb">${finRel(finMem(r.mem))[1]} ${esc(finMem(r.mem).n)}${r.ent&&r.ent!==FBX.ent?' · '+esc(finEntS(F.ents.find(e=>e.id===r.ent)||{})):''} <button type="button" class="lnk" data-act="fbx_rmem" data-id="${r.id}" aria-label="أزل الفرد">✕</button></span>`:''}${r.nod?'<span class="bd fbxwarn">⚠️ راجع التاريخ</span>':''}${r.tail?`<span class="bd">${r.acc&&finAcc(r.acc)?'🏦 '+finAccShort(finAcc(r.acc)):'حساب <bdi dir="ltr">•'+esc(r.tail)+'</bdi>'}</span>`:''}${r.D?'<span class="bd">🧾 فاتورة مرفقة</span>':`<button type="button" class="lnk fbxat" data-act="fbx_att" data-id="${r.id}" ${FBX.busy?'disabled':''} aria-label="أرفق الفاتورة">${r.src==='shot'?'📎':'📎 أرفق الفاتورة'}</button>`}</div></div>`).join(''):'<div class="muted" style="font-size:14px;padding:6px 0">لا شيء بعد. أضف بإحدى الطرق الثلاث.</div>'}</div>
 ${(()=>{const M=finMems();return M.length?`<label class="l">للفرد (اختياري)</label><div class="chips fbxmem"><button type="button" class="chip ${!FBX.mem?'on':''}" data-act="fbx_mem" data-m="">👤 لا أحد بعينه</button>${M.map(m=>`<button type="button" class="chip ${FBX.mem===m.id?'on':''}" data-act="fbx_mem" data-m="${m.id}">${finRel(m)[1]} ${esc(m.n)}</button>`).join('')}</div>`:''})()}
 ${PA.length?`<label class="l">يُدفع من</label><select id="fbx_a" class="f"><option value="">—</option>${PA.map(a=>`<option value="${a.id}" ${a.id===FBX.acc?'selected':''}>${finAccShort(a)}</option>`).join('')}</select>`:''}
 <button class="btn w" style="margin-top:14px" id="fbx_sv" data-act="fbx_save" ${n?'':'disabled'}>${fbxBtnT()}</button>`);
 document.querySelectorAll('#fbx_l [data-f]').forEach(el=>el.addEventListener(el.tagName==='SELECT'||el.type==='date'?'change':'input',()=>{const r=FBX.rows.find(x=>x.id===el.dataset.id);if(!r)return;const f=el.dataset.f;if(f==='date'&&r.nod){r.nod=0;const w=el.parentElement.querySelector('.fbxwarn');if(w)w.remove()}r[f]=f==='amount'?parseFloat(finDigits(el.value).replace(/,/g,''))||0:el.value;fbxBtn()}));
 const a=$('#fbx_a');if(a)a.addEventListener('change',()=>{FBX.acc=a.value});
 const fi=$('#fbx_f');if(fi)fi.onchange=()=>{const fs=[...(fi.files||[])];fi.value='';if(fs.length)fbxPhotos(fs)};
 const af=$('#fbx_af');if(af)af.onchange=()=>{const f=(af.files||[])[0];af.value='';if(f&&FBX.attId)fbxAttach(FBX.attId,f)};
 if(FBX.focus){const x=$(`#fbx_l input[data-f=amount][data-id="${FBX.focus}"]`);FBX.focus=null;if(x)setTimeout(()=>x.focus(),60)}}
function fbxBtnT(){const {n,t}=fbxTot();return n?'✓ احفظ '+(n===1?'المصروف':n+' مصروفات')+' · '+finFmt(t):'✓ احفظ'}
function fbxBtn(){const b=$('#fbx_sv');if(!b)return;b.textContent=fbxBtnT();b.disabled=!fbxTot().n}
function fbxKeepVals(){const t=$('#fbx_t');FBX.draft=t?t.value:''}
async function fbxPhotos(fs){if(FBX.busy)return;let ok=0,bad=0,err='',none=0;const Z={n:0,dup:0,rep:0,inn:0,s:0},cats=finOutFor(FBX.ent).map(c=>c[0]);
 for(let k=0;k<fs.length;k++){FBX.busy='يقرأ الصورة '+(k+1)+' من '+fs.length+'…';sheetFbx();
  try{const D=await invProcess(fs[k],cats),a=D.ai&&!D.ai.err?D.ai:{};
   if(D.txs){if(!D.txs.length){none++;continue}const o=fbxShots(D.txs);Z.s++;['n','dup','rep','inn'].forEach(x=>Z[x]+=o[x]);continue}
   if(D.ai&&D.ai.err)err=D.ai.err;
   if(+a.amount>0){FBX.rows.push(fbxRow({cat:fbxCat(a.merchant||''),amount:+a.amount,note:String(a.merchant||'').slice(0,80),date:/^\d{4}-\d\d-\d\d$/.test(a.date||'')?a.date:finToday(),src:'photo',D}));ok++}else{FBX.rows.push(fbxRow({src:'photo',D,note:'فاتورة: أكمل المبلغ'}));bad++}}catch(e){bad++;err=e.message||err}}
 const mv=n=>n===1?'حركة واحدة':n===2?'حركتان':n<=10?n+' حركات':n+' حركة';
 FBX.busy=0;sheetFbx();toast([Z.s&&Z.n?'🏦 قُرئت '+mv(Z.n)+' من إشعارات البنك':'',Z.dup?mv(Z.dup)+' مسجّلة من قبل':'',Z.inn?mv(Z.inn)+' واردة إلى «حركات للمراجعة»':'',Z.s&&!Z.n&&!Z.dup&&!Z.inn?'هذه الحركات في القائمة من قبل':'',ok?ok+(ok===1?' فاتورة قُرئت':' فواتير قُرئت'):'',none?'لم تظهر حركة واضحة في '+(none===1?'صورة':none+' صور'):'',bad?(err?'تعذّرت قراءة '+(bad===1?'صورة':bad+' صور')+': '+err:bad+' تحتاج إكمال المبلغ'):''].filter(Boolean).join(' · '))}
/* إرفاق فاتورة بسطر كُتب أو اختير: تُحفظ صورتها في الأرشيف مع مصروفها، ويُكمَّل المبلغ منها إن كان فارغاً */
async function fbxAttach(id,f){const r=FBX.rows.find(x=>x.id===id);if(!r)return;FBX.busy='يقرأ الفاتورة…';sheetFbx();
 try{const D=await invProcess(f),a=D.ai&&!D.ai.err?D.ai:{};r.D=D;if(!(+r.amount>0)&&+a.amount>0)r.amount=+a.amount;if(!r.note&&a.merchant)r.note=String(a.merchant).slice(0,80);if(a.date&&/^\d{4}-\d\d-\d\d$/.test(a.date)&&r.date===finToday())r.date=a.date;toast('🧾 أُرفقت الفاتورة')}catch(e){toast('تعذّر إرفاق الفاتورة')}
 FBX.busy=0;FBX.attId=null;sheetFbx()}
/* حفظ الفاتورة في الأرشيف بلا نموذج، بعد تسجيل مصروفها (منطق inv_save نفسه) */
async function invStoreD(D,v){if(!D||!sb||!user)return false;const blob=D.pdf?D.blob:(D.use==='orig'?D.orig:D.enh),ext=D.pdf?'pdf':'jpg',path=`${user.id}/inv/${uid()}.${ext}`;
 const {error}=await sb.storage.from('media').upload(path,blob,{contentType:D.pdf?'application/pdf':'image/jpeg',upsert:false,cacheControl:'31536000'});if(error)return false;
 const ai=D.ai&&!D.ai.err?D.ai:{},kind=ai.kind&&INV_K.some(k=>k[0]===ai.kind)?ai.kind:'oth',K=invK(kind),E=finEnt(v.ent),merchant=v.merchant||ai.merchant||'فاتورة',title=`فاتورة · ${merchant} · ${finFmt(v.amount)} · ${v.date}`;
 const text=[`الجهة: ${merchant}`,`المبلغ: ${finFmt(v.amount)}${ai.vat?' (منها ضريبة '+finFmt(ai.vat)+')':''}`,`التاريخ: ${v.date}`,ai.no?`رقم الفاتورة: ${ai.no}`:'',`النوع: ${K[1]}`,`البيت: ${E.n}`,ai.pay?`الدفع: ${ai.pay}`:'','المصدر: إضافة مصروفات'].filter(Boolean).join('\n');
 const it=fix({title,text,field:VAULT_LIB,notebook:FIN_ARC_NB,topic:INV_TP,tags:'فاتورة،'+K[1],degree:'نص منقول',type:'أخرى',source_app:'maliyyati',source_ref:'inv:'+path,icon:'🧾',media:[{k:D.pdf?'pdf':'img',p:path,n:D.name||'',s:blob.size}]});Object.assign(it,{field:VAULT_LIB,notebook:FIN_ARC_NB,topic:INV_TP});S.items.push(it);save();
 const x=FIN.tx.find(t=>t.id===v.txId);invIdx().unshift({id:it.id,d:v.date,a:v.amount,m:merchant,k:kind,e:v.ent,no:ai.no||'',tx:x?x.id:'',p:path,pdf:!!D.pdf,at:Date.now()});
 if(x){x.meta={...(x.meta||{}),inv:it.id};await finPut('fin_tx',x)}return true}
async function fbxSave(){const L=FBX.rows.filter(fbxOn);if(!L.length)return;const b=$('#fbx_sv');if(b){b.disabled=true;b.textContent='يُسجَّل…'}
 const F=finSet();let n=0,t=0,inv=0,last=0;
 for(const r of L){const ts=fbxTs(r),ra=r.acc||FBX.acc;
  const mm=r.mem||(!r.ent||r.ent===FBX.ent?FBX.mem:''),x={id:finUid(),ts,amount:+r.amount,cur:F.cur,kind:'out',cat:r.cat,ent:r.ent||FBX.ent,note:String(r.note||'').trim(),src:r.src||'batch',meta:{...(ra?{acc:ra}:{}),...(r.src==='shot'?{bank:1,...(r.tail?{card4:r.tail}:{})}:{}),...(mm?{mem:mm}:{}),...(r.occ?{occ:r.occ}:{}),...(r.cat==='تعليم'&&typeof eduClean==='function'&&eduClean(r.edu)?{edu:eduClean(r.edu)}:{})},created:Date.now()};
  if(await finPut('fin_tx',x)){FIN.tx.unshift(x);n++;t+=x.amount;last=ts;if(r.D){try{if(await invStoreD(r.D,{amount:x.amount,merchant:x.note,date:r.date||finToday(),ent:x.ent,txId:x.id}))inv++}catch(e){}}FBX.rows=FBX.rows.filter(y=>y!==r)}}
 FIN.lastEnt=FBX.ent;FIN.lastAcc=FIN.lastAcc||{};FIN.lastAcc[FBX.ent]=FBX.acc||'';if(inv)prefsSave();if(last)FIN.mo=finMoKey(last);
 if(FBX.rows.some(fbxOn)){toast('تعذّر حفظ بعض السطور، أعد المحاولة');sheetFbx();render();return}
 closeSheet();render();toast('سُجّل '+(n===1?'مصروف':n+' مصروفات')+' · '+finFmt(t)+(inv?' · '+inv+' في أرشيف الفواتير':'')+' ✓');try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
Object.assign(A,{
 fbx_open:d=>fbxOpen(d&&d.c),
 fbx_tab:d=>{fbxKeepVals();FBX.tab=d.k;sheetFbx();if(d.k==='p'&&S.aiOn&&!FBX.busy){const f=$('#fbx_f');if(f)f.click()}if(d.k==='w'&&FBX.draft){const t=$('#fbx_t');if(t)t.value=FBX.draft}},
 fbx_parse:()=>{const R=fbxParse(($('#fbx_t')||{}).value||'').map(fbxMemOf);if(!R.length){toast('اكتب البند ثم المبلغ، مثل: بقالة 45');return}R.forEach(r=>FBX.rows.push(fbxRow(Object.assign(r,{src:'text'}))));FBX.draft='';sheetFbx();toast('أُضيف '+R.length+(R.length===1?' سطر':' سطور')+'، راجعها قبل الحفظ')},
 fbx_cat:d=>{const r=fbxRow({cat:d.c,src:'tap'});FBX.rows.push(r);FBX.focus=r.id;sheetFbx()},
 fbx_undup:d=>{const r=FBX.rows.find(x=>x.id===d.id);if(r){r.dup=0;delete r.dupId}sheetFbx()},
 fbx_del:d=>{FBX.rows=FBX.rows.filter(r=>r.id!==d.id);sheetFbx()},
 fbx_ent:d=>{FBX.ent=d.e;FBX.mem='';sheetFbx()},
 fbx_mem:d=>{FBX.mem=d.m||'';const m=FBX.mem&&finMem(FBX.mem);FBX.ent=m?m.ent:(FIN.ent||'me');sheetFbx()},
 fbx_rent:d=>{const r=FBX.rows.find(x=>x.id===d.id);if(r){r.ent='me';delete r.mem}sheetFbx()},
 fbx_rmem:d=>{const r=FBX.rows.find(x=>x.id===d.id);if(r){delete r.mem;delete r.ent}sheetFbx()},
 fbx_cam:()=>{if(FBX.busy)return;docScan({title:'صوّر الفاتورة'}).then(f=>{if(f)fbxPhotos([f]);else sheetFbx()})},
 fbx_pics:()=>{const f=$('#fbx_f');if(f)f.click()},
 fbx_att:d=>{if(FBX.busy)return;FBX.attId=d.id;const f=$('#fbx_af');if(f)f.click()},
 fbx_save:()=>fbxSave()});
