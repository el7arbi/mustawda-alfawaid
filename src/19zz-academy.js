/* ——— الأكاديمية اليومية: الإصدار الأول للتجربة (طلب يحيى، 29 ديسمبر 2026) ———
   درس لكل يوم من السبت إلى الخميس، ومراجعة الجمعة. المواصفات في وثيقة المشروع «مواصفات بناء الأكاديمية اليومية».
   - الدرس بطاقة في مكتبة «أكاديمية التعلّم الذاتي» ← «المنهج الأسبوعي» (صف في fawaid)، ومضمونه في العمود lp بنوع acd. فلا نص درس ولا سؤال في هذه الشيفرة، لأن المستودع عام.
   - lp: {k:'acd', d:'YYYY-MM-DD', sp, mj, e, bk, no, idea, exp:[{h,l:[[ب,ن]],p}], exm:{h,l|tb}, rel, ap:{q,a}, say, pts:[], qz:[{lv,q,o:[]}], src:[]}، والخيار الأول هو الصحيح ويُخلط عند العرض.
   - قسم الربط في الدروس الشرعية (3.22، قرار يحيى 30 ديسمبر): lnk:{h, r:[{h,s,l:[[ب,ن]]}], mt, q, a, mo:{h,l}}، وفيه «استنبط بنفسك» بجواب مخفي، والزائد مطوي. والمصدر الثالث في src اسم مجموعته: [ن, رابط, المجموعة]، والمجموعة الأولى وحدها مفتوحة.
   - المحاولات: cur (الجارية)، وtr (المنتهية)، وiss (الإشكالات)، وrex (الشروح المعادة)، وnts (الملاحظات)، وst (new|run|ok|rev)، وdue (يوم العودة).
   - لا تدخل الدروس مراجعة الفوائد (srs='susp')، ولا منشورات الأسبوع. */
const ACD_SH='المنهج الأسبوعي',ACD_OK=.8;
const ACD_ST={new:['○','لم يبدأ'],run:['◐','جارٍ'],ok:['✓','أُتقن'],rev:['↻','يعود للمراجعة']};
const ACD_D=['ح','ن','ث','ر','خ','ج','س'];
const ACD_V={both:'كلتاهما صحيحة في مجالها',old:'إحداهما أقدم من الأخرى',les:'في الدرس ما يحتاج تصحيحاً',you:'المعلومة السابقة تحتاج تدقيقاً',unk:'لم أجد في الدرس ما يحسم'};
const acdDay=()=>ymd(Date.now());
const acdDt=d=>{const [y,m,x]=String(d).split('-').map(Number);return new Date(y,m-1,x,12)};
const acdPlus=(d,n)=>{const t=acdDt(d);t.setDate(t.getDate()+n);return ymd(t)};
const acdWd=d=>acdDt(d).getDay();
const acdWk=d=>acdPlus(d,-((acdWd(d)+1)%7));/* السبت أول الأسبوع */
const acdLbl=(d,o)=>nf(Object.assign({weekday:'long',day:'numeric',month:'long'},o||{})).format(acdDt(d));
const acdAll=()=>S.items.filter(i=>i.lp&&i.lp.k==='acd'&&i.lp.d).sort((a,b)=>a.lp.d<b.lp.d?-1:a.lp.d>b.lp.d?1:(a.lp.o||0)-(b.lp.o||0));
const acdGet=id=>S.items.find(i=>i.id===id&&i.lp&&i.lp.k==='acd');
/* اسم الدرس كما يعرضه التطبيق: «الشريعة الإسلامية - الفقه» (طلب يحيى، 30 ديسمبر) */
const acdFd=i=>i.lp.fd||i.lp.mj,acdNm=i=>i.lp.sp===acdFd(i)?i.lp.sp:i.lp.sp+' - '+acdFd(i);
/* بطاقة الكتاب: بياناتها bi مع أول درس من الكتاب، وتخدم بقية دروسه */
const acdBi=i=>i.lp.bi||(acdAll().find(x=>x.lp.bk===i.lp.bk&&x.lp.bi)||{lp:{}}).lp.bi||[];
const acdBkB=i=>acdBi(i).length?`<button type="button" class="acdbk" data-act="acd_bk" data-id="${i.id}" aria-label="عن الكتاب: ${esc(i.lp.bk||'')}"><i>!</i></button>`:'';
const acdSp=i=>`<span class="acdsp"><b>درس ${esc(acdNm(i))}</b>${acdBkB(i)}</span>`;
const ACD_LV=['','مبتدئ','متوسط','متقدم'];
function acdBkSheet(i){const B=acdBi(i),p=(t,x)=>x?`<p class="acdp"><b>${t}</b><br>${acdH(x)}</p>`:'';
 openSheet(`<div class="hd"><h2>عن الكتاب</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>${B.map((b,n)=>`<details class="acdx acdbi" ${n?'':'open'}><summary>${esc(b.t)}${b.r?`<small>${esc(b.r)}</small>`:''}</summary>${b.lv?`<div class="acdlv"><span role="img" aria-label="المستوى ${b.lv} من 3">${[1,2,3].map(k=>`<i class="${k<=b.lv?'on':''}"></i>`).join('')}</span><b>${ACD_LV[b.lv]}</b><small>${esc(b.lw||'')}</small></div>`:''}${p('المؤلف',b.a)}${p('عن المؤلف',b.ab)}${p('عن الكتاب',b.x)}${p('الطبعة',b.ed)}${b.s?`<p class="acdsrc"><b>مصدر النبذة:</b> ${esc(b.s)}</p>`:''}</details>`).join('')}`)}
const acdState=i=>i.lp.st||'new';
/* المحاولة الجارية، أو آخر محاولة انتهت لعرض ما كُتب فيها */
const acdLast=i=>(i.lp.tr||[])[(i.lp.tr||[]).length-1]||null;
const acdBack=i=>acdState(i)==='rev'&&(i.lp.due||'')<=acdDay();
/* انتهى يومه: أُتقن، أو أنهاه يحيى ولم يحن موعد عودته */
const acdDn=i=>acdState(i)==='ok'||(!!i.lp.fin&&!!acdLast(i)&&i.lp.fin>=acdLast(i).dt&&!acdBack(i)&&!(i.lp.cur&&i.lp.cur.qz));
function acdRec(i){const L=i.lp;if(L.cur)return L.cur;const t=acdLast(i);if(t&&!acdBack(i))return t;return L.cur={t:Date.now()}}
const acdPeek=i=>i.lp.cur||(acdBack(i)?{}:acdLast(i))||{};
function acdTouch(i){if(acdState(i)==='new')i.lp.st='run'}
let ACD_T=0;function acdSave(now){clearTimeout(ACD_T);if(now)save();else ACD_T=setTimeout(()=>save(),1200)}
window.addEventListener('pagehide',()=>{if(ACD_T){clearTimeout(ACD_T);ACD_T=0;try{save()}catch(e){}}});
/* الدرس نصاً: لبحث المكتبة وللذكاء */
const acdSrG=L=>{const G=[];(L||[]).forEach(x=>{const g=x[2]||'',e=G.find(y=>y[0]===g);e?e[1].push(x):G.push([g,[x]])});return G};
const acdLkT=(k,noq)=>k?[[k.h].concat((k.r||[]).map(x=>x.h+(x.s?' ('+x.s+')':'')+'\n'+x.l.map(([b,t])=>'- '+b+' '+t).join('\n')),k.mt?['أين تلتقي القاعدتان؟ '+k.mt]:[],k.q&&!noq?['استنبط بنفسك: '+k.q]:[],k.mo?[k.mo.h+'\n'+k.mo.l.map(([b,t])=>'- '+b+' '+t).join('\n')]:[]).join('\n\n')]:[];
function acdText(i,noq){const L=i.lp,R=a=>(a||[]).map(([b,t])=>'- '+(b?b+' ':'')+t).join('\n');
 return ['الفكرة: '+(L.idea||'')].concat((L.exp||[]).map(x=>x.h+(x.p?'\n'+x.p:'')+(x.l&&x.l.length?'\n'+R(x.l):'')),L.exm?[L.exm.h+'\n'+(L.exm.tb?L.exm.tb.map(r=>'- '+r.join(' | ')).join('\n'):R(L.exm.l))]:[],L.rel?['صلة بعلم آخر (إضافة): '+L.rel]:[],acdLkT(L.lnk,noq),noq?[]:['طبّق: '+((L.ap||{}).q||'')],(L.src||[]).length?['المصدر: '+acdSrG(L.src).map(([g,a])=>(g?g+': ':'')+a.map(x=>x[0]).join(g?'؛ ':' ')).join('\n')]:[]).join('\n\n')}
/* ملاحظته على الشرح (my): تبقى مع الدرس في كل محاولاته، ويجدها بحث المكتبة. ولا تدخل acdText، لأن الذكاء يقيس على نص الدرس وحده */
const acdMy=i=>String(i.lp.my||'').trim();
function acdTx(i){const m=acdMy(i);i.text=acdText(i)+(m?'\n\nملاحظتي: '+m:'')}
/* النص المشكول كله (آية أو حديث) بخط النسخ */
const acdH=t=>esc(t).replace(/\n+/g,'<br>').replace(/\(إضافة\)/g,'<i class="acdad">إضافة</i>').replace(/«[^»]*»|﴿[^﴾]*﴾/g,m=>(m.match(/[\u064B-\u0652]/g)||[]).length>7?`<span class="acdnx">${m}</span>`:m);
/* رف «المنهج الأسبوعي» ومجلداته، مرة واحدة حين توجد دروس */
function acdShelf(){if(cloud&&user&&!PULLED)return;const A0=acdAll();if(!A0.length||!PREFS)return;let ch=false;const E=A0.filter(i=>!String(i.text||'').trim());if(E.length){E.forEach(acdTx);acdSave()}PREFS.shelves=PREFS.shelves||{};const c=PREFS.shelves[LP_LIB]||[];if(!c.includes(ACD_SH)){PREFS.shelves[LP_LIB]=c.concat([ACD_SH]);ch=true}
 PREFS.subs=PREFS.subs||{};const k=LP_LIB+'|'+ACD_SH,L=PREFS.subs[k]=PREFS.subs[k]||[];A0.forEach(i=>{const s=String(i.topic||'').split('>').map(x=>x.trim()).filter(Boolean);s.forEach((_,n)=>{const p=s.slice(0,n+1).join(' > ');if(!L.includes(p)){L.push(p);ch=true}})});/* 3.22: «الفقه» صار «الفقه وأصوله»، فلا يبقى مجلده القديم فارغاً */const o='الشريعة الإسلامية > الفقه',n=L.indexOf(o);if(n>=0&&L.includes(o+' وأصوله')&&!A0.some(i=>i.topic===o)){L.splice(L.indexOf(o+' وأصوله'),1);L.splice(L.indexOf(o),1,o+' وأصوله');ch=true}
 if(ch){applyPrefs();prefsSave()}}
try{SHELF_E[ACD_SH]=SHELF_E[ACD_SH]||'🗓'}catch(e){}
{const _e=lpEnsure;lpEnsure=function(){const r=_e.apply(this,arguments);try{acdShelf()}catch(e){}return r}}

/* ——— حال اليوم ——— */
function acdNow(){const d=acdDay(),L=acdAll(),wk=acdWk(d),W=L.filter(i=>acdWk(i.lp.d)===wk);
 return {d,L,W,wk,les:L.filter(i=>i.lp.d===d),back:L.filter(i=>acdBack(i)&&i.lp.d!==d),late:L.filter(i=>i.lp.d<d&&['new','run'].includes(acdState(i))),fri:acdWd(d)===5&&W.length>0,next:L.find(i=>i.lp.d>d&&!acdDn(i))||null}}/* 3.36: القادم أول درس لم يُنهَ، فلا يعود ما أُنهي مبكراً (ملاحظة يحيى، 1 يناير 2027) */
const acdChip=i=>{const s=acdState(i);return `<span class="acdst ${s}">${ACD_ST[s][0]} ${ACD_ST[s][1]}</span>`};
function acdStrip(W,wk,d){return `<div class="acdwk">${[0,1,2,3,4,5,6].map(n=>{const x=acdPlus(wk,n),Q=W.filter(y=>y.lp.d===x),i=Q.find(y=>!acdDn(y))||Q[0],f=n===6,s=i?(Q.length>1&&acdState(i)==='new'&&Q.some(y=>acdState(y)!=='new')?'run':acdState(i)):f?'fri':'none',c=ACD_D[acdWd(x)],t=acdLbl(x,{day:undefined,month:undefined});
 return `<button type="button" class="acdd ${s} ${x===d?'now':''}" ${i?`data-act="acd_open" data-id="${i.id}"`:f&&W.length?`data-act="acd_wk" data-w="${wk}"`:'disabled'} aria-label="${t}${i?'، '+esc(Q.map(y=>y.lp.mj).join('، '))+'، '+ACD_ST[s][1]:f?'، مراجعة الأسبوع':''}"><small>${c}</small><i>${i?ACD_ST[s][0]:f?'📋':'·'}</i></button>`}).join('')}</div>`}
const acdQn=n=>lpCn(n,'سؤال واحد','سؤالان','أسئلة','سؤالاً');
const acdRow=(i,sub)=>`<button type="button" class="acdr" data-act="acd_open" data-id="${i.id}"><span class="acdri">${i.lp.e||'📘'}</span><span class="acdrt"><b>${esc(i.title)}</b><small>${sub}${acdMy(i)?' · 📝 ملاحظة':''}</small></span>${ic('chev')}</button>`;
/* بطاقة «درس اليوم» في أعلى واجهة التعلّم الذاتي، وفي أعلى صفحة الأكاديمية */
function acdCard(inPage){const N=acdNow();if(!N.L.length)return '';const i=N.les.find(x=>!acdDn(x))||N.les[0];let h='',sum='';
 const nxB=(x,w)=>`<div class="acdt"><span class="acde">${x.lp.e||'📘'}</span><div><small>${w} ${acdLbl(x.lp.d)}</small>${acdSp(x)}<b class="acdtt">${esc(x.title)}</b></div></div><button type="button" class="btn w" data-act="acd_open" data-id="${x.id}">${acdState(x)==='run'?'أكمل الدرس':'ابدأه الآن'}</button>`;let sh=i;
 if(i&&acdDn(i)&&N.next){sh=N.next;sum='أنهيت درس اليوم ✓ · التالي: '+N.next.lp.mj;h=`<button type="button" class="acdr acdok" data-act="acd_open" data-id="${i.id}"><span class="acdri">✓</span><span class="acdrt"><b>أنهيت درس اليوم</b><small>${esc(i.title)}</small></span>${ic('chev')}</button>${nxB(N.next,'الدرس التالي، موعده')}`}
 else if(i){const s=acdState(i);sum=i.lp.mj+': '+ACD_ST[s][1];
  h=`<div class="acdt"><span class="acde">${i.lp.e||'📘'}</span><div>${acdSp(i)}<b class="acdtt">${esc(i.title)}</b>${acdChip(i)}</div></div><button type="button" class="btn w" data-act="acd_open" data-id="${i.id}">${s==='new'?'ابدأ الدرس':s==='run'?'أكمل الدرس':'افتح الدرس'}</button>`}
 else if(N.fri){const ok=N.W.filter(x=>acdState(x)==='ok').length;sum='مراجعة الأسبوع';
  h=`<div class="acdt"><span class="acde">📋</span><div><small>الجمعة</small><b>مراجعة الأسبوع</b><small>أتقنت ${ok} من ${N.W.length}</small></div></div><button type="button" class="btn w" data-act="acd_wk" data-w="${N.wk}">ابدأ المراجعة</button>`}
 else if(N.next){sh=N.next;sum='القادم: '+N.next.lp.mj;h=nxB(N.next,'الدرس القادم')}
 else{const w=acdWk(N.L[N.L.length-1].lp.d);sum='اكتملت الدروس المتاحة';h=`<div class="acdt"><span class="acde">🎓</span><div><b>اكتملت الدروس المتاحة</b><small>تظهر هنا الدروس الجديدة حين تُضاف</small></div></div><button type="button" class="btn g w" data-act="acd_wk" data-w="${w}">مراجعة آخر أسبوع</button>`}
 const mo=N.L.filter(x=>x!==sh&&x.lp.d>N.d&&!acdDn(x)).slice(0,8),mr=mo.length?`<details class="acdx acdmo"><summary>اختر درساً آخر<small>${lpCn(mo.length,'درس واحد','درسان','دروس','درساً')}</small></summary>${mo.map(x=>acdRow(x,'درس '+esc(acdNm(x))+' · '+acdLbl(x.lp.d))).join('')}</details>`:'';
 const ot=i?N.les.filter(x=>x!==i).map(x=>acdRow(x,'درس '+esc(acdNm(x))+' · '+ACD_ST[acdState(x)][1])).join(''):'',bk=N.back.map(x=>acdRow(x,'يعود اليوم · '+acdQn((acdLast(x).miss||[]).length))).join(''),lt=N.late.filter(x=>!inPage).slice(0,2).map(x=>acdRow(x,ACD_ST[acdState(x)][1]+' · '+acdLbl(x.lp.d))).join('');
 const W=N.W.length?N.W:N.next?N.L.filter(x=>acdWk(x.lp.d)===acdWk(N.next.lp.d)):[],wk=N.W.length?N.wk:N.next?acdWk(N.next.lp.d):N.wk;
 return `<div class="card acdc" data-sdfk="acd:today" data-sdfd="1" data-sdfs="${esc(sum)}"><div class="acdh"><b>درس اليوم</b><small>${acdLbl(N.d)}</small></div>${h}${ot}${bk}${lt}${mr}${W.length?acdStrip(W,wk,N.d):''}${inPage?'':`<button type="button" class="lnk acdall" data-act="ln_sec" data-p="acd">كل الدروس ›</button>`}</div>`}
{const _s=sdLearn;sdLearn=function(){let c='';try{c=acdCard();if(c)setTimeout(()=>{try{acdShelf()}catch(e){}},400)}catch(e){}return c+_s.apply(this,arguments)}}

/* ——— صفحة الأكاديمية: الدروس أسبوعاً أسبوعاً ——— */
function acdIndex(){const L=acdAll();if(!L.length)return `<div class="card muted">لا دروس بعد. تظهر هنا حين تُضاف إلى رف «${ACD_SH}» في مكتبة «${LP_LIB}».</div>`;
 const G={};L.forEach(i=>{const w=acdWk(i.lp.d);(G[w]=G[w]||[]).push(i)});
 return acdCard(1)+Object.keys(G).sort().reverse().map(w=>`<div class="card acdl" data-sdfk="acd:w:${w}" data-sdfd="1" data-sdfs="${G[w].filter(x=>acdState(x)==='ok').length} من ${G[w].length}"><div class="acdh"><b>أسبوع ${acdLbl(w,{weekday:undefined})}</b><small>أُتقن ${G[w].filter(x=>acdState(x)==='ok').length} من ${G[w].length}</small></div>${G[w].map(i=>acdRow(i,acdLbl(i.lp.d,{day:undefined,month:undefined})+' · '+esc(acdNm(i))+' · '+ACD_ST[acdState(i)][1])).join('')}<button type="button" class="acdr" data-act="acd_wk" data-w="${w}"><span class="acdri">📋</span><span class="acdrt"><b>مراجعة الأسبوع</b><small>الجمعة · المواقف والإشكالات والملاحظات</small></span>${ic('chev')}</button></div>`).join('')}

/* ——— صفحة الدرس ——— */
const acdMicB=(id,k)=>`<button type="button" class="btn g acdmic" data-act="acd_mic" data-id="${id}" data-k="${k}"><i class="acdrc" aria-hidden="true"></i><span>سجّل</span></button>`;
const acdTa=(i,k,v,ph)=>`<textarea class="f acdf" rows="3" data-id="${i.id}" data-k="${k}" placeholder="${ph}" aria-label="${ph}">${esc(v||'')}</textarea><div class="acder" aria-live="polite"></div>`;
const acdBusy=(i,k)=>S.acdB&&S.acdB[i.id+k];
const acdWait=t=>`<div class="acdw" role="status"><i></i>${t}</div>`;
const acdAnB=(i,k,on,a,t)=>on?`<div class="acdan"><b>${t}</b><p class="acdp">${acdH(a||'')}</p></div>`:`<div class="row acdrw">${acdMicB(i.id,k)}<button type="button" class="btn" data-act="acd_ans" data-id="${i.id}" data-k="${k}">أظهر الجواب</button></div>`;
const acdUl=(a,g)=>`<${g||'ul'} class="acdul">${a.map(([b,t])=>`<li>${b?`<b>${acdH(b)}</b> `:''}${acdH(t)}</li>`).join('')}</${g||'ul'}>`;
const acdCd=(i,k,t,sum,b,x)=>`<div class="card acds ${x||''}" id="acd_${k}" data-sdfk="acd:${i.id}:${k}" data-sdfd="1" data-sdfs="${esc(sum||'')}"><div class="acdh"><b>${t}</b></div>${b}</div>`;
const acdMyB=i=>`<div class="acdbx acdmy"><b>📝 ملاحظاتي على الشرح</b>${acdTa(i,'my',i.lp.my,'اكتب ملاحظة أو تعليقاً ترجع إليه لاحقاً')}<div class="row acdrw">${acdMicB(i.id,'my')}<small class="muted">تُحفظ وأنت تكتب</small></div></div>`;
const ACD_P={
 exp:i=>(i.lp.exp||[]).map((x,n)=>acdCd(i,'exp'+n,acdH(x.h),(x.l&&x.l[0]||[''])[0]||x.p,(x.p?`<p class="acdp">${x.u?`<a href="${esc(x.u)}" target="_blank" rel="noopener">${acdH(x.p)}</a>`:acdH(x.p)}</p>`:'')+(x.l?acdUl(x.l):'')+(n===i.lp.exp.length-1?acdMyB(i):''))).join(''),
 exm:i=>{const x=i.lp.exm;if(!x)return '';return acdCd(i,'exm',acdH(x.h),x.tb?x.tb.length-1+' أمثلة':x.l.map(y=>String(y[0]).replace(/:$/,'')).join('، '),x.tb?`<table class="acdtb"><thead><tr>${x.tb[0].map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.tb.slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:acdUl(x.l))},
 rel:i=>i.lp.rel?acdCd(i,'rel','صلة بعلم آخر <i class="acdad">إضافة</i>',i.lp.rel,`<p class="acdp">${acdH(i.lp.rel)}</p>`):'',
 lnk:i=>{const k=i.lp.lnk;if(!k)return '';const r=acdPeek(i);return acdCd(i,'lnk',acdH(k.h),(k.r||[]).map(x=>String(x.h).replace(/^[^:]*:\s*/,'')).join('، '),
  (k.r||[]).map(x=>`<div class="acdlk"><b>${acdH(x.h)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}${acdUl(x.l,'ol')}</div>`).join('')+(k.mt?`<p class="acdp acdmt"><b>أين تلتقي القاعدتان؟</b> ${acdH(k.mt)}</p>`:'')
  +(k.q?`<div class="acdbx"><b>استنبط بنفسك</b><p class="acdp acdq">${acdH(k.q)}</p>${acdTa(i,'inf',r.inf,'إجابتك قبل أن ترى جواب الاستنباط')}${acdAnB(i,'inf',r.infS,k.a,'جواب الاستنباط')}</div>`:'')
  +(k.mo?`<details class="acdx acdmo" ${S.acdMo===i.id?'open':''}><summary>${acdH(k.mo.h)}</summary>${k.mo.l.map(([b,t])=>`<p class="acdp"><b>${acdH(b)}</b> ${acdH(t)}</p>`).join('')}</details>`:''))},
 clr:i=>{const L=i.lp,r=acdPeek(i),X=L.rex||[],I=L.iss||[],op=S.acdIs===i.id;
  return acdCd(i,'clr','هل اتضح؟',r.clr?'مفهوم':I.some(q=>q.st!=='ok')?'إشكال مفتوح':'بانتظار جوابك',`<div class="acd3"><button type="button" class="btn g ${r.clr?'on':''}" data-act="acd_ok" data-id="${i.id}" aria-pressed="${r.clr?'true':'false'}">✅ مفهوم</button><button type="button" class="btn g" data-act="acd_re" data-id="${i.id}" ${acdBusy(i,'re')?'disabled':''}>🔄 أعد الشرح</button><button type="button" class="btn g ${op?'on':''}" data-act="acd_iso" data-id="${i.id}" aria-expanded="${op?'true':'false'}">✍️ عندي إشكال</button></div>
  ${op?`<div class="acdbx"><small class="muted">اكتب ما أشكل عليك، أو معلومة عندك تتعارض مع الدرس.</small>${acdTa(i,'isd',L.isd,'ما الذي أشكل عليك؟')}<div class="row acdrw">${acdMicB(i.id,'isd')}<button type="button" class="btn" data-act="acd_iss" data-id="${i.id}">أرسل</button></div></div>`:''}
  ${acdBusy(i,'re')?acdWait('يعيد الشرح بطريقة أخرى…'):''}
  ${X.slice().reverse().map((x,n)=>`<details class="acdx" ${n?'':'open'}><summary>شرح آخر${X.length>1?' '+(X.length-n):''}</summary><p class="acdp">${acdH(x.x)}</p>${x.ex?`<p class="acdp"><b>مثال:</b> ${acdH(x.ex)}</p>`:''}${acdChk(x)}${acdWarn(x)}</details>`).join('')}
  ${I.map(q=>acdIssue(i,q)).join('')}`)},
 ap:i=>{const r=acdPeek(i),a=i.lp.ap||{};return acdCd(i,'ap','طبّق',r.apS?'أجبت عنه':'موقف ينتظر إجابتك',`<p class="acdp acdq">${acdH(a.q||'')}</p>${acdTa(i,'ap',r.ap,'إجابتك قبل أن ترى الجواب')}${acdAnB(i,'ap',r.apS,a.a,'الجواب')}`)},
 say:i=>{const r=acdPeek(i),F=r.fb,li=(t,a,c)=>a&&a.length?`<div class="acdfb ${c}"><b>${t}</b><ul>${a.map(x=>`<li>${acdH(x)}</li>`).join('')}</ul></div>`:'';
  return acdCd(i,'say','اشرح بلغتك',F?'قورن شرحك بالدرس':r.say?'كتبت شرحك':'بانتظار شرحك',`<p class="acdp acdq">${acdH(i.lp.say||'')}</p>${acdTa(i,'say',r.say,'اشرح ما فهمته دون الرجوع إلى الدرس')}<div class="row acdrw">${acdMicB(i.id,'say')}<button type="button" class="btn" data-act="acd_cmp" data-id="${i.id}" ${acdBusy(i,'say')?'disabled':''}>${F?'قارنه من جديد':'قارن شرحي بالدرس'}</button></div>${acdBusy(i,'say')?acdWait('يقارن شرحك بنقاط الدرس…'):F?li('أصبت في',F.ok,'ok')+li('فاتك',F.miss,'ms')+li('التبس عليك',F.mix,'mx')+(F.next?`<p class="acdp">${acdH(F.next)}</p>`:'')+acdWarn(F):''}`)},
 qz:i=>acdQuiz(i),end:()=>'',/* في 19zzj-acd-end */
 src:i=>(i.lp.src||[]).some(x=>x[2])?acdSrc(i):(i.lp.src||[]).length?`<p class="acdsrc" id="acd_src"><b>المصدر:</b> ${i.lp.src.map(([t,u])=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)).join(' ')}</p>`:''};
/* مصادر الدرس مجموعات، وكل رابط يفتح صفحته في الشاملة */
const acdSrc=i=>{const G=acdSrG(i.lp.src);return acdCd(i,'src','المصادر، وللتوسع في المسألة',lpCn(i.lp.src.length,'رابط واحد','رابطان','روابط','رابطاً'),(i.lp.src.every(x=>/^https:\/\/shamela\.ws\//.test(x[1]||''))?`<small class="muted acdsn">كل رابط يفتح الصفحة نفسها في الشاملة.</small>`:'')+G.map(([g,a],n)=>`<details class="acdx acdsg" ${n?'':'open'}><summary>${esc(g||'المصدر')} <small>${a.length}</small></summary>${a.map(([t,u])=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:`<p class="acdp">${esc(t)}</p>`).join('')}</details>`).join(''))};
const acdWarn=x=>x&&x.unv?`<p class="acdwn">⚠️ في هذا الرد رقم لم يرد في الدرس، فتحقق منه قبل اعتماده.</p>`:'';
const acdChk=x=>x&&x.q?`<details class="acdck"><summary>للتأكد: ${acdH(x.q)}</summary><p class="acdp">${acdH(x.a||'')}</p></details>`:'';
function acdIssue(i,q){const b=acdBusy(i,'is'+q.id),lm=q.m[q.m.length-1],fail=!b&&lm&&lm.r==='u',ok=q.st==='ok';
 return `<details class="acdx acdis" ${ok?'':'open'}><summary>إشكال: ${esc(String(q.m[0].x).slice(0,60))}${String(q.m[0].x).length>60?'…':''} <span class="acdst ${ok?'ok':'run'}">${ok?'✓ اتضح':'مفتوح'}</span></summary>${q.m.map(m=>m.r==='u'?`<div class="acdme">${acdH(m.x)}</div>`:`<div class="acdai">${m.ov?`<p class="acdp"><b>موضع التداخل:</b> ${acdH(m.ov)}</p>`:''}${m.same?`<p class="acdp"><b>تتفقان في:</b> ${acdH(m.same)}</p>`:''}${m.diff?`<p class="acdp"><b>تفترقان في:</b> ${acdH(m.diff)}</p>`:''}<p class="acdp"><b>الحكم${ACD_V[m.vk]?' ('+ACD_V[m.vk]+')':''}:</b> ${acdH(m.v)}</p>${acdChk(m)}${acdWarn(m)}</div>`).join('')}
 ${b?acdWait('ينظر في إشكالك…'):''}${fail?`<p class="muted">حُفظ إشكالك لمراجعة الجمعة. <button type="button" class="lnk" data-act="acd_rty" data-id="${i.id}" data-q="${q.id}">اطلب الرد الآن</button></p>`:''}
 ${ok||b?'':`${fail?'':`${acdTa(i,'r:'+q.id,q.dr,'ردّك، أو سؤال آخر')}`}<div class="row acdrw">${fail?'':`<button type="button" class="btn g" data-act="acd_rpl" data-id="${i.id}" data-q="${q.id}">أرسل الرد</button>`}<button type="button" class="btn g" data-act="acd_isk" data-id="${i.id}" data-q="${q.id}">✅ اتضح</button></div>`}</details>`}
/* الاختبار: سؤال بعد سؤال، والجواب الصحيح أول الخيارات في البيانات فيُخلط الترتيب مرة ويُحفظ */
const acdShuf=n=>{const a=[...Array(n).keys()];for(let k=n-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
function acdQuiz(i){const L=i.lp,c=L.cur&&L.cur.qz,t=acdLast(i),bk=acdBack(i),n=(L.qz||[]).length;if(!n)return '';
 if(c){const qi=c.q[c.k],q=L.qz[qi],a=c.a[qi],dn=a!==undefined;
  return acdCd(i,'qz','الاختبار','السؤال '+(c.k+1)+' من '+c.q.length,`<div class="acdqb"><small>السؤال ${c.k+1} من ${c.q.length} · ${esc(q.lv)}</small><i><i style="width:${Math.round((c.k+(dn?1:0))*100/c.q.length)}%"></i></i></div><p class="acdp acdq">${acdH(q.q)}</p><div class="acdos">${c.o[qi].map(o=>`<button type="button" class="acdo ${dn?(o===0?'ok':o===a?'no':''):''}" data-act="acd_pick" data-id="${i.id}" data-o="${o}" ${dn?'disabled':''}>${dn&&(o===0||o===a)?`<i>${o===0?'✓':'✕'}</i>`:''}${esc(q.o[o])}</button>`).join('')}</div><div aria-live="polite" class="acdqr">${dn?(a===0?'إجابة صحيحة':'الجواب الصحيح: '+esc(q.o[0])):''}</div>${dn?`<button type="button" class="btn w" data-act="acd_nx" data-id="${i.id}">${c.k<c.q.length-1?'السؤال التالي':'اعرض النتيجة'}</button>`:''}`)}
 if(t&&!bk){const ok=acdState(i)==='ok',M=(t.miss||[]),N=L.nts||[],nt=N.find(x=>x.t===t.dt);
  return acdCd(i,'qz','النتيجة',t.n+' من '+t.of,`<div class="acdrs ${ok?'ok':'rev'}"><b><bdi>${t.n}</bdi> من <bdi>${t.of}</bdi></b><span>${ok?'أتقنت الدرس'+((L.tr||[]).length>1?' بعد المراجعة':''):'يعود إليك '+(L.due===acdPlus(acdDay(),1)?'غداً':acdLbl(L.due))+(M.length===1?' بالسؤال الذي فاتك':M.length===2?' بالسؤالين اللذين فاتاك':' بالأسئلة التي فاتتك')}</span></div>${M.length?`<div class="acdms"><b>${M.length===1?'السؤال الذي فاتك':'ما فاتك'}</b>${M.map(k=>`<div><small>${esc(L.qz[k].lv)}</small><p>${acdH(L.qz[k].q)}</p><p class="ok">✓ ${esc(L.qz[k].o[0])}</p></div>`).join('')}</div>`:''}
  <div class="acdbx"><b>ما الذي أعجبك في هذا الدرس، وما الذي نحسّنه؟</b>${nt&&!S.acdNe?`<p class="acdp">${acdH(nt.x)}</p><button type="button" class="lnk" data-act="acd_ne" data-id="${i.id}">عدّل ملاحظتك</button>`:`${acdTa(i,'ntd',L.ntd!=null?L.ntd:nt?nt.x:'','ملاحظتك لمراجعة الأسبوع')}<div class="row acdrw">${acdMicB(i.id,'ntd')}<button type="button" class="btn" data-act="acd_nt" data-id="${i.id}">احفظ الملاحظة</button></div>`}</div>`,'acdres')}
 const m=bk&&t?(t.miss||[]).length:n;
 return acdCd(i,'qz','الاختبار',acdQn(m),`<p class="acdp">${bk?'اليوم نعود إلى ما فاتك: '+acdQn(m)+'.':acdQn(n)+' قصيرة. أربع إجابات صحيحة من خمس تعني الإتقان، وما دونها يعيد الدرس إليك غداً بما فاتك.'}</p><button type="button" class="btn w" data-act="acd_qs" data-id="${i.id}">${bk?'ابدأ أسئلة المراجعة':'ابدأ الاختبار'}</button>`)}
function acdPage(i){const L=i.lp,bk=acdBack(i);
 return `<div class="card acdtop" data-fldx="1"><div class="acdt"><span class="acde">${L.e||'📘'}</span><div><small>${acdLbl(L.d)}</small>${acdSp(i)}<b class="acdttl acdtt">${esc(i.title)}</b>${acdChip(i)}</div></div><p class="acdidea"><small>الفكرة في جملة</small>${acdH(L.idea||'')}</p></div>${bk?ACD_P.qz(i):''}${['exp','exm','rel','lnk','clr','ap','say'].concat(bk?[]:['qz'],['end','src']).map(k=>ACD_P[k](i)).join('')}`}
/* يعيد رسم جزء واحد، فلا يقفز موضع القراءة ولا يضيع المكتوب */
function acdPaint(id,k){const i=acdGet(id);if(!i||S.tab!=='learn'||S.lnSec!=='acd'||S.acd!==id)return;const e=document.getElementById('acd_'+k);if(!e){render();return}const a=document.activeElement,kf=a&&a.classList&&a.classList.contains('acdf')&&e.contains(a)?[a.dataset.k,a.selectionStart]:null;
 const w=document.createElement('div');const mo=e.querySelector('.acdmo');if(mo)S.acdMo=mo.open?id:'';w.innerHTML=ACD_P[k](i);const n=w.firstElementChild;if(!n)return;e.replaceWith(n);fldApply();if(kf){const t=n.querySelector(`.acdf[data-k="${kf[0]}"]`);if(t){t.focus({preventScroll:true});try{t.setSelectionRange(kf[1],kf[1])}catch(x){}}}
 const s=document.querySelector('.acdtop .acdst');if(s){const x=document.createElement('div');x.innerHTML=acdChip(i);s.replaceWith(x.firstElementChild)}}
const acdGo=k=>requestAnimationFrame(()=>{const e=document.getElementById('acd_'+k);if(e)e.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});

/* ——— مراجعة الجمعة ——— */
function acdWeek(w){const W=acdAll().filter(i=>acdWk(i.lp.d)===w);if(!W.length)return '<div class="card muted">لا دروس في هذا الأسبوع.</div>';
 const ok=W.filter(i=>acdState(i)==='ok'),nk=W.filter(i=>acdState(i)!=='ok'),I=W.flatMap(i=>(i.lp.iss||[]).map(q=>({i,q}))),N=W.flatMap(i=>(i.lp.nts||[]).map(x=>({i,x}))),Y=W.filter(acdMy),SH=S.acdWs||{};
 const cd=(k,t,sum,b)=>`<div class="card acds" data-sdfk="acd:r:${w}:${k}" data-sdfd="1" data-sdfs="${esc(sum)}"><div class="acdh"><b>${t}</b><small>${esc(sum)}</small></div>${b}</div>`;
 return `<div class="card acdtop" data-fldx="1"><div class="acdt"><span class="acde">📋</span><div><small>أسبوع ${acdLbl(w,{weekday:undefined})}</small><b class="acdttl">مراجعة الأسبوع</b><small>أتقنت ${ok.length} من ${W.length} · ${I.length?lpCn(I.length,'إشكال واحد','إشكالان','إشكالات','إشكالاً'):'لا إشكالات'}</small></div></div></div>`
 +cd('ap','ابدأ بالموقف',W.length+' مواقف',W.map(i=>{const r=i.lp.cur&&i.lp.cur.ap?i.lp.cur:(i.lp.tr||[]).slice().reverse().find(x=>x.ap)||{};return `<div class="acdwq"><small>${i.lp.e||''} ${esc(i.lp.mj)}</small><p class="acdp acdq">${acdH((i.lp.ap||{}).q||'')}</p>${SH[i.id]?`<div class="acdan"><b>الجواب</b><p class="acdp">${acdH((i.lp.ap||{}).a||'')}</p>${r.ap?`<small>إجابتك يومها: ${esc(r.ap)}</small>`:''}</div>`:`<button type="button" class="btn g" data-act="acd_wa" data-id="${i.id}">أجب في نفسك، ثم أظهر الجواب</button>`}</div>`}).join(''))
 +cd('nk','ما لم يُتقن',nk.length?nk.length+' من '+W.length:'لا شيء',nk.length?nk.map(i=>acdRow(i,ACD_ST[acdState(i)][1]+(acdState(i)==='rev'?' · '+acdQn((acdLast(i).miss||[]).length):''))).join(''):'<p class="acdp">أتقنت دروس الأسبوع كلها.</p>')
 +cd('is','إشكالات الأسبوع',I.length?(n=>n?n+' من '+I.length+' لم تتضح':'اتضحت كلها')(I.filter(x=>x.q.st!=='ok').length):'لا شيء',I.length?I.map(({i,q})=>acdRow(i,esc(String(q.m[0].x).slice(0,90))+' · '+(q.st==='ok'?'اتضح':'مفتوح'))).join(''):'<p class="acdp">لم تسجّل إشكالاً هذا الأسبوع.</p>')
 +cd('my','ملاحظاتي على الشرح',Y.length?lpCn(Y.length,'ملاحظة واحدة','ملاحظتان','ملاحظات','ملاحظة'):'لا شيء',Y.length?Y.map(i=>`<div class="acdwq"><small>${i.lp.e||''} ${esc(i.lp.mj)}</small><p class="acdp">${acdH(acdMy(i))}</p><button type="button" class="lnk" data-act="acd_open" data-id="${i.id}">افتح الدرس ›</button></div>`).join(''):'<p class="acdp">لم تكتب ملاحظة على شرح هذا الأسبوع.</p>')
 +cd('nt','رأيك في الدروس',N.length?lpCn(N.length,'ملاحظة واحدة','ملاحظتان','ملاحظات','ملاحظة'):'لا شيء',N.length?N.map(({i,x})=>`<div class="acdwq"><small>${i.lp.e||''} ${esc(i.lp.mj)}</small><p class="acdp">${acdH(x.x)}</p></div>`).join(''):'<p class="acdp">لم تكتب رأيك بعد.</p>')
 +`<button type="button" class="btn g w" data-act="acd_cp" data-w="${w}">${ic('copy')} انسخ ملخص الأسبوع لدردشة المنهج</button>`}
function acdWkText(w){const W=acdAll().filter(i=>acdWk(i.lp.d)===w);return 'ملخص أسبوع الأكاديمية اليومية ('+acdLbl(w)+')\n\n'+W.map(i=>{const L=i.lp,T=(L.tr||[]).map(t=>t.n+'/'+t.of).join(' ثم ');const cur=acdPeek(i),G=k=>[cur].concat((L.tr||[]).slice().reverse()).map(x=>String(x[k]||'').trim()).find(Boolean)||'';
 return ['■ '+L.mj+': '+i.title,'الحال: '+ACD_ST[acdState(i)][1]+(T?' · النتيجة '+T:''),(L.tr||[]).length&&(L.tr[0].miss||[]).length?'فاته أولاً: '+L.tr[0].miss.map(k=>L.qz[k].q).join(' | '):'',G('inf')?'إجابة «استنبط بنفسك»: '+G('inf'):'',G('ap')?'إجابة «طبّق»: '+G('ap'):'',G('say')?'شرحه: '+G('say'):'',cur.fb&&(cur.fb.miss||[]).length?'فاته في الشرح: '+cur.fb.miss.join(' | '):''].concat((L.iss||[]).map(q=>'إشكال ('+(q.st==='ok'?'اتضح':'مفتوح')+'): '+q.m.filter(m=>m.r==='u').map(m=>m.x).join(' ثم ')),acdMy(i)?['ملاحظته على الشرح: '+acdMy(i)]:[],(L.nts||[]).map(x=>'رأيه في الدرس: '+x.x)).filter(Boolean).join('\n')}).join('\n\n')}

function acdView(){const w=String(S.acd||'').startsWith('wk:')?S.acd.slice(3):'',i=!w&&S.acd?acdGet(S.acd):null;
 return `<div class="sthd"><button class="ib" data-act="${w||i?'acd_idx':'ln_sec'}" data-p="" aria-label="رجوع">${ic('chev')}</button><h2>${w?'مراجعة الجمعة':i?esc(i.lp.mj):'الأكاديمية اليومية'}</h2></div>${w?acdWeek(w):i?acdPage(i):acdIndex()}`}
{const _v=vLearn;vLearn=function(){if(S.lnSec==='acd')return acdView();return _v.apply(this,arguments)}}
{const _l=A.ln_sec;A.ln_sec=function(d){if(d&&d.p==='acd')S.acd='';return _l.apply(this,arguments)}}
{const _g=A.drw_go;A.drw_go=function(d){if(d&&d.k==='ln'&&d.v==='acd')S.acd='';return _g.apply(this,arguments)}}
LN_SECS.unshift(['acd','🎓','الأكاديمية اليومية',()=>{const N=acdNow();if(!N.L.length)return 'درس كل يوم من منهجك الأسبوعي';const i=N.les[0];return i?'اليوم: '+i.lp.mj+' · '+ACD_ST[acdState(i)][1]:N.fri?'اليوم: مراجعة الأسبوع':N.next?'القادم: '+N.next.lp.mj:N.L.length+' دروس'}]);
{const g=MENU.find(x=>x[0]==='التعلّم الذاتي');if(g)g[1].splice(1,0,['ln','acd','🎓','الأكاديمية اليومية'])}
/* من المكتبة: بطاقة الدرس تفتح صفحته */
{const _s=sheetItem;sheetItem=function(id){const i=acdGet(id);if(i){A.acd_open({id});return}return _s.apply(this,arguments)}}
{const _u=A.rv_unsusp;if(_u)A.rv_unsusp=function(){const r=_u.apply(this,arguments);acdAll().forEach(i=>{i.srs='susp'});acdSave();return r}}

/* ——— الذكاء ——— */
const acdCtx=i=>({t:i.title,mj:i.lp.mj,tx:acdText(i),pts:i.lp.pts||[]});
async function acdAI(i,k,paint,p){const id=i.id,key=id+k;S.acdB=S.acdB||{};if(S.acdB[key])return null;S.acdB[key]=1;acdPaint(id,paint);try{return await aiJ('acd',Object.assign(acdCtx(i),p))}catch(e){toast('تعذّر الرد: '+(e.message||e)+'. وما كتبته محفوظ');return null}finally{delete S.acdB[key]}}
async function acdIssAsk(id,qid){const i=acdGet(id),q=i&&(i.lp.iss||[]).find(x=>x.id===qid);if(!q)return;if(!S.aiOn){acdPaint(id,'clr');toast('الذكاء غير متاح الآن. حُفظ إشكالك لمراجعة الجمعة');return}
 const j=await acdAI(i,'is'+qid,'clr',{kind:'iss',msgs:q.m.slice(-8).map(m=>m.r==='u'?{r:'u',x:m.x}:{r:'a',x:[m.ov,m.same,m.diff,m.v].filter(Boolean).join(' ')})});
 /* قد يُعاد تحميل البيانات أثناء الانتظار، فيُقرأ الدرس من جديد */
 const n=acdGet(id),z=n&&(n.lp.iss||[]).find(x=>x.id===qid);if(j&&z){z.m.push({r:'a',t:Date.now(),ov:j.ov,same:j.same,diff:j.diff,v:j.v,vk:j.vk,q:j.q,a:j.a,unv:j.unv?1:0});acdSave(1)}acdPaint(id,'clr')}
/* الإملاء: يُسجَّل ويُفرَّغ في الخانة نفسها، ويُحذف التسجيل المؤقت */
let ACD_M=null;
function acdMicUI(){document.querySelectorAll('.acdmic').forEach(b=>{const on=ACD_M&&ACD_M.id===b.dataset.id&&ACD_M.k===b.dataset.k,s=b.querySelector('span');b.classList.toggle('on',!!on);if(s)s.textContent=on?(ACD_M.w?'يفرّغ كلامك…':'أوقف '+fmtDur((Date.now()-ACD_M.t)/1000)):'سجّل'})}
async function acdStt(blob,type,dur){const M=ACD_M;if(!M)return;clearInterval(M.tm);M.w=1;acdMicUI();const ext=/mp4|aac|m4a/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm',path=`${user.id}/acd-${uid()}.${ext}`;
 try{const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:false});if(error)throw new Error(error.message);const {data:su}=await sb.storage.from('media').createSignedUrls([path],600),{data}=await sb.auth.getSession();
  const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:[su[0].signedUrl],name:'acd.'+ext,mime:ext==='m4a'?'audio/mp4':ext==='ogg'?'audio/ogg':'audio/webm'})}),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح خدمة التفريغ غير مضبوط':j.error||'تعذّر التفريغ');
  const tx=(j.segs&&j.segs.length?j.segs.map(p=>p.x).join(' '):(j.text||'')).trim();if(!tx){toast('لم يُسمع كلام واضح');return}
  const i=acdGet(M.id);if(i){const v=((acdField(i,M.k)||'')+' '+tx).trim();acdField(i,M.k,v);acdSave();const t=document.querySelector(`.acdf[data-id="${M.id}"][data-k="${M.k}"]`);if(t)t.value=v}}
 catch(e){toast('تعذّر التفريغ: '+(e.message||e))}finally{try{await sb.storage.from('media').remove([path])}catch(e){}ACD_M=null;acdMicUI()}}
/* خانات الكتابة تُحفظ مع كل حرف في الدرس نفسه، وتُرفع بعد التوقف عن الكتابة */
function acdField(i,k,v){const L=i.lp,g=v===undefined;if(k==='isd'||k==='ntd'||k==='my'){if(g)return L[k];L[k]=v;if(k==='my'){acdTx(i);if(v)acdTouch(i)}return}if(k.startsWith('r:')){const q=(L.iss||[]).find(x=>x.id===k.slice(2));if(!q)return '';if(g)return q.dr;q.dr=v;return}
 if(g)return acdPeek(i)[k];acdRec(i)[k]=v;if(v)acdTouch(i)}
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.classList||!t.classList.contains('acdf'))return;const i=acdGet(t.dataset.id);if(!i)return;acdField(i,t.dataset.k,t.value);const m=t.nextElementSibling;if(m&&m.classList.contains('acder'))m.textContent='';acdSave()});
const acdNeed=(id,k,t)=>{const e=document.querySelector(`.acdf[data-id="${id}"][data-k="${k}"]`),m=e&&e.nextElementSibling;if(m)m.textContent=t;if(e)e.focus()};
function acdFinish(i){const L=i.lp,c=L.cur,z=c.qz,miss=z.q.filter(q=>z.a[q]!==0),of=z.q.length,n=of-miss.length,ok=n/of>=ACD_OK;delete c.qz;L.tr=(L.tr||[]).concat([Object.assign({},c,{dt:Date.now(),n,of,miss,all:Object.assign({},z.a)})]);delete L.cur;
 if(ok){L.st='ok';L.okd=Date.now();delete L.due}else{L.st='rev';L.due=acdPlus(acdDay(),1)}}

Object.assign(A,{
 acd_open:d=>{const i=acdGet(d.id);if(!i)return;closeSheet();S.acdIs=null;S.acdNe=0;if(S.tab!=='learn'||S.lnSec!=='acd'){navPush();S.lnSec='acd';S.acd=d.id;if(S.tab!=='learn'){A.tab({t:'learn'});S.lnSec='acd'}}S.acd=d.id;render();window.scrollTo(0,0)},
 acd_bk:d=>{const i=acdGet(d.id);if(i)acdBkSheet(i)},
 acd_idx:()=>{S.acd='';render();window.scrollTo(0,0)},
 acd_wk:d=>{closeSheet();if(S.tab!=='learn'||S.lnSec!=='acd')navPush();S.tab='learn';S.lnSec='acd';S.acd='wk:'+d.w;S.acdWs={};render();window.scrollTo(0,0)},
 acd_wa:d=>{S.acdWs=Object.assign({},S.acdWs,{[d.id]:1});const y=window.scrollY;render();window.scrollTo(0,y)},
 acd_cp:d=>copyText(acdWkText(d.w)),
 acd_ok:d=>{const i=acdGet(d.id);if(!i)return;acdRec(i).clr=1;acdTouch(i);(i.lp.iss||[]).forEach(q=>{if(q.m.some(m=>m.r==='a'))q.st='ok'});S.acdIs=null;acdSave(1);acdPaint(d.id,'clr');acdGo('ap')},
 acd_re:async d=>{const i=acdGet(d.id);if(!i)return;if(!S.aiOn){toast('الذكاء غير متاح الآن');return}acdTouch(i);const j=await acdAI(i,'re','clr',{kind:'re',prev:(i.lp.rex||[]).slice(-3).map(x=>x.x)}),n=acdGet(d.id);if(j&&n){n.lp.rex=(n.lp.rex||[]).concat([{t:Date.now(),x:j.x,ex:j.ex,q:j.q,a:j.a,unv:j.unv?1:0}]).slice(-6);acdSave(1)}acdPaint(d.id,'clr')},
 acd_iso:d=>{S.acdIs=S.acdIs===d.id?null:d.id;acdPaint(d.id,'clr');const t=document.querySelector('.acdf[data-k=isd]');if(t)t.focus({preventScroll:true})},
 acd_iss:d=>{const i=acdGet(d.id),x=i&&String(i.lp.isd||'').trim();if(!i)return;if(!x){acdNeed(d.id,'isd','اكتب إشكالك أولاً');return}const q={id:uid(),t:Date.now(),st:'open',m:[{r:'u',x,t:Date.now()}]};i.lp.iss=[q].concat(i.lp.iss||[]);i.lp.isd='';acdTouch(i);S.acdIs=null;acdSave(1);return acdIssAsk(d.id,q.id)},
 acd_rty:d=>acdIssAsk(d.id,d.q),
 acd_rpl:d=>{const i=acdGet(d.id),q=i&&(i.lp.iss||[]).find(x=>x.id===d.q),x=q&&String(q.dr||'').trim();if(!q)return;if(!x){acdNeed(d.id,'r:'+d.q,'اكتب ردّك أولاً');return}q.m.push({r:'u',x,t:Date.now()});q.dr='';acdSave(1);return acdIssAsk(d.id,d.q)},
 acd_isk:d=>{const i=acdGet(d.id),q=i&&(i.lp.iss||[]).find(x=>x.id===d.q);if(!q)return;q.st='ok';acdSave(1);acdPaint(d.id,'clr')},
 acd_ans:d=>{const i=acdGet(d.id);if(!i)return;const r=acdRec(i),k=d.k==='inf'?'inf':'ap',p=k==='inf'?'lnk':'ap';if(!String(r[k]||'').trim()&&S.acdSk!==k){S.acdSk=k;acdNeed(d.id,k,'اكتب إجابتك أولاً ولو بكلمة، أو اضغط مرة أخرى لإظهار الجواب');return}S.acdSk=0;r[k+'S']=1;acdTouch(i);acdSave(1);acdPaint(d.id,p)},
 acd_cmp:async d=>{const i=acdGet(d.id);if(!i)return;const x=String(acdPeek(i).say||'').trim();if(x.length<12){acdNeed(d.id,'say','اكتب جملة أو جملتين أولاً');return}if(!S.aiOn){toast('الذكاء غير متاح الآن. شرحك محفوظ');return}const j=await acdAI(i,'say','say',{kind:'say',q:i.lp.say,ans:x}),n=acdGet(d.id);if(j&&n){acdRec(n).fb={t:Date.now(),ok:j.ok,miss:j.miss,mix:j.mix,next:j.next,unv:j.unv?1:0};acdSave(1)}acdPaint(d.id,'say')},
 acd_qs:d=>{const i=acdGet(d.id);if(!i)return;const L=i.lp,t=acdLast(i),bk=acdBack(i),q=bk&&t&&(t.miss||[]).length?t.miss.slice():L.qz.map((_,k)=>k),r=L.cur||(L.cur={t:Date.now()}),o={};q.forEach(k=>o[k]=acdShuf(L.qz[k].o.length));r.qz={q,o,a:{},k:0};acdTouch(i);acdSave(1);acdPaint(d.id,'qz');acdGo('qz')},
 acd_pick:d=>{const i=acdGet(d.id),z=i&&i.lp.cur&&i.lp.cur.qz;if(!z)return;const k=z.q[z.k];if(z.a[k]!==undefined)return;z.a[k]=+d.o;acdSave();acdPaint(d.id,'qz')},
 acd_nx:d=>{const i=acdGet(d.id),z=i&&i.lp.cur&&i.lp.cur.qz;if(!z||z.a[z.q[z.k]]===undefined)return;if(z.k<z.q.length-1)z.k++;else acdFinish(i);acdSave(1);acdPaint(d.id,'qz');acdGo('qz')},
 acd_nt:d=>{const i=acdGet(d.id),t=i&&acdLast(i);if(!t)return;const L=i.lp,N=L.nts=L.nts||[],o=N.find(x=>x.t===t.dt),x=String(L.ntd!=null?L.ntd:o?o.x:'').trim();if(!x){acdNeed(d.id,'ntd','اكتب ملاحظتك أولاً');return}if(o)o.x=x;else N.push({t:t.dt,x});delete L.ntd;S.acdNe=0;acdSave(1);acdPaint(d.id,'qz');toast('حُفظت ملاحظتك لمراجعة الجمعة')},
 acd_ne:d=>{S.acdNe=1;acdPaint(d.id,'qz')},
 acd_mic:d=>{if(ACD_M&&ACD_M.w)return;if(REC){if(ACD_M)qnRec();return}if(!cloud||!user){toast('تحويل الصوت إلى نص يحتاج إلى تسجيل الدخول');return}ACD_M={id:d.id,k:d.k,t:Date.now()};REC_TO=acdStt;Promise.resolve(qnRec()).then(()=>{if(!REC){ACD_M=null;REC_TO=null;acdMicUI();return}ACD_M.t=Date.now();REC.mr.addEventListener('stop',()=>setTimeout(()=>{if(ACD_M&&!ACD_M.w){clearInterval(ACD_M.tm);ACD_M=null;REC_TO=null;acdMicUI()}},60));ACD_M.tm=setInterval(acdMicUI,500);acdMicUI()})}});

/* طريقة الاستخدام */
HLP.acd={v:2,sec:'التعلّم الذاتي',t:'الأكاديمية اليومية',
 steps:[['درس اليوم','بطاقته في أعلى «التعلّم الذاتي» وتتغير كل يوم. والحروف السبعة أسفلها أيام الأسبوع، تضغط أي يوم لتفتح درسه.'],['علامة !','بجانب اسم الدرس، تعرض الكتاب ومؤلفه ونبذة عنهما ومستوى الكتاب: مبتدئ أو متوسط أو متقدم.'],['اقرأ ثم تأكد','بعد الشرح والأمثلة اختر: «مفهوم»، أو «أعد الشرح» لشرح بطريقة أخرى، أو «عندي إشكال» لتكتب ما أشكل عليك أو معلومة تتعارض مع الدرس.'],['ملاحظاتي على الشرح','مربع في آخر الشرح تكتب فيه ما تريد الرجوع إليه، أو تضغط «سجّل» وتقوله بصوتك فيصير نصاً. يبقى مع الدرس، ويظهر في مراجعة الجمعة وفي بحث المكتبة.'],['الربط بالأصول والقواعد','في درس الفقه وأصوله: كيف خرج الحكم من الدليل بقاعدة أصولية، وكيف طُبّقت القاعدة الفقهية. ومعه «استنبط بنفسك» بجواب مخفي، والزائد تحت «للتوسع».'],['طبّق','اكتب إجابتك عن الموقف أولاً، ثم أظهر الجواب.'],['المصادر','في آخر الدرس. رابط درس الفقه يفتح الصفحة نفسها في الشاملة، وما ليس فيها يفتح ملف الكتاب في درايف.'],['اشرح بلغتك','كتابةً أو بصوتك، ثم «قارن شرحي بالدرس»: يبيّن ما أصبت فيه، وما فاتك، وما التبس عليك.'],['الاختبار','خمسة أسئلة. أربع إجابات صحيحة فأكثر إتقان، وما دونها يعيد الدرس غداً بما فاتك وحده.'],['الجمعة','مراجعة الأسبوع: المواقف، وما لم يُتقن، والإشكالات، وملاحظاتك، ورأيك في الدروس.']],
 warn:['كلمة «إضافة» تعني أن المعلومة ليست من الكتاب المقرر.','رد الذكاء مبني على نص الدرس وحده. وإن ورد فيه رقم ليس في الدرس نبّهك التطبيق إليه.'],
 hidden:['ما تكتبه يُحفظ وأنت تكتب، ولو خرجت من الصفحة أو توقفت في منتصف الاختبار.','في آخر مراجعة الجمعة زر ينسخ ملخص الأسبوع لتلصقه في دردشة المنهج.','الدروس في المكتبة أيضاً: «أكاديمية التعلّم الذاتي» ثم «المنهج الأسبوعي».']};
HLP_ORDER.unshift('acd');{const _k=hlpKey;hlpKey=function(){if(S.tab==='learn'&&S.lnSec==='acd')return 'acd';return _k()}}
