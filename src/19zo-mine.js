/* ——— «من أعمالي» (فكرة يحيى، 28 ديسمبر 2026): ما يختاره من ممارسات الأشهر وأعمال المواسم والأعمال اليسيرة ———
   يختار كم مرة (مرة واحدة، كل أسبوع، كل يوم) وإلى متى (دائم، 3 أشهر، شهر). يظهر في «قُرباتي اليوم»، ويُحسب من أعمال اليوم إن فعله، ولا ينقص من نسبته إن لم يفعله.
   البيانات: PREFS.grow.mine=[{id,k:المفتاح,t,s:المصدر,x:الشرح,fq:'1'|'w'|'d',till:'YYYY-MM-DD'|'',d:'x'|'3'|'m',st}], والإنجاز في سجل اليوم نفسه log[يوم].s[id]. الأسبوع يبدأ السبت. */
const MY_F=[['1','مرة واحدة'],['w','كل أسبوع'],['d','كل يوم']];
const myL=()=>{const G=grSt();return G.mine=G.mine||[]};
const myBy=k=>myL().find(x=>x.k===k);
const myWk=t=>{const d=new Date(t);d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+1)%7);return grD(d.getTime())};
const myDid=(x,t)=>!!((grSt().log[grD(t)]||{}).s||{})[x.id];
const myDays=x=>Object.keys(grSt().log).filter(k=>((grSt().log[k]||{}).s||{})[x.id]).sort();
const myEnded=(x,t)=>!!(x.till&&grD(t||Date.now())>x.till);
/* هل يظهر اليوم؟ وما فُعل اليوم يبقى ظاهراً مقروءاً */
function myOn(x,t){t=t||Date.now();const d=grD(t);if(myDid(x,t))return true;if(x.st>d||myEnded(x,t))return false;const D=myDays(x);if(x.fq==='1')return !D.length;if(x.fq==='w')return !D.some(k=>k>=myWk(t)&&k<=d);return true}
const myToday=()=>myL().filter(x=>myOn(x));
/* شهر المصدر: ممارسات الشهر القادم تبدأ بدايته، والبقية من اليوم */
function myMon(k){const m=/^m(\d+):/.exec(k||''),c=msH(Date.now()).m,q=m?+m[1]:c;let st=Date.now();if(q!==c){let i=1;for(;i<60&&msH(st+i*DAY).m!==q;i++);if(i>=60)return {m:c,st:Date.now(),en:myMe(Date.now())};st+=i*DAY}return {m:q,st,en:myMe(st)}}
function myMe(t){const m=msH(t).m;let i=0;while(i<32&&msH(t+(i+1)*DAY).m===m)i++;return t+i*DAY}
const myTxt=x=>x.fq==='1'?'مرة واحدة':MY_F.find(f=>f[0]===x.fq)[1]+' · '+(x.d==='x'?'دائم':'حتى '+lpFinD(new Date(x.till+'T12:00').getTime()));
/* الزر، واللوحة التي تنفتح تحته في مكانها */
const MY_S={};
function myBtn(k,t,x,s){MY_S[k]={t,x,s};return `<div class="myb" data-my="${esc(k)}">${myIn(k)}</div>`}
function myIn(k){const m=myBy(k),P=S.myP&&S.myP.k===k?S.myP:null,a=(n,d)=>`data-act="${n}" data-k="${esc(k)}" ${d||''}`;
 if(!P)return m?`<div class="myh"><span class="myk">✓</span><span>من أعمالي<small>${esc(myEnded(m)?'انتهت مدته':m.fq==='1'&&myDays(m).length?'أتممته':myTxt(m))}</small></span><button type="button" class="lnk" ${a('my_op')}>عدّل</button></div>`:`<button type="button" class="btn g myadd" ${a('my_op')}>＋ من أعمالي</button>`;
 const M=myMon(k),D=[['x','دائم'],['3','3 أشهر'],['m',/^m\d+:/.test(k)?'شهر '+mmG(M.m):'هذا الشهر']];
 return `<div class="myp"><b>كم مرة؟</b><div class="chips">${MY_F.map(([v,l])=>`<button type="button" class="chip ${P.fq===v?'on':''}" ${a('my_fq',`data-v="${v}"`)} aria-pressed="${P.fq===v}">${l}</button>`).join('')}</div>${P.fq==='1'?'':`<b>إلى متى؟</b><div class="chips">${D.map(([v,l])=>`<button type="button" class="chip ${P.d===v?'on':''}" ${a('my_d',`data-v="${v}"`)} aria-pressed="${P.d===v}">${l}</button>`).join('')}</div>`}<div class="row"><button type="button" class="btn" ${a('my_ok')}>${m?'✓ احفظ':'＋ أضفه'}</button><button type="button" class="btn g" ${a('my_x')}>إلغاء</button></div>${m?`<button type="button" class="lnk myrm" ${a('my_rm')}>أزله من أعمالي</button>`:''}</div>`}
/* في بطاقة الإدارة: لوحة التعديل وحدها، وزرها في سطر العمل */
const myQ=k=>S.myP&&S.myP.k===k?myIn(k):'';
function myRe(k){document.querySelectorAll('.myb').forEach(e=>{if(e.dataset.my===k)e.innerHTML=e.classList.contains('q')?myQ(k):myIn(k)})}
/* ——— العرض ——— */
function myRow(x,b){const d=myDid(x,Date.now()),n=myDays(x).length;return `<div class="myr"><span class="myt"><b>${esc(x.t)}</b><small>${esc(b?myTxt(x)+(n?' · فعلته '+lpCn(n,'مرة','مرتين','مرات','مرة'):''):x.fq==='1'?'مرة واحدة':x.fq==='w'?'هذا الأسبوع':'اليوم')}</small></span>${b?`<button type="button" class="lnk" data-act="my_op" data-k="${esc(x.k)}">عدّل</button>`:''}<button type="button" class="ydm ${d?'k':''}" data-act="my_do" data-id="${x.id}" aria-pressed="${d}" aria-label="${d?'فعلته اليوم':'سجّل أنك فعلت: '+esc(x.t)}">${d?'<i class="ydck"></i>':''}</button></div>`}
function myLine(){const L=myToday().sort((a,b)=>myDid(a,Date.now())-myDid(b,Date.now()));if(!L.length)return '';return `<div class="myl"><div class="qbh2"><small>🌱 من أعمالي</small>${L.length>4?`<button type="button" class="grlnk" data-act="spr_sec" data-p="qrb">الكل (${L.length})</button>`:''}</div>${L.slice(0,4).map(x=>myRow(x)).join('')}</div>`}
function myCard(){const L=myL(),fin=x=>myEnded(x)||(x.fq==='1'&&myDays(x).length&&!myDid(x,Date.now())),A1=L.filter(x=>!fin(x)),F=L.filter(fin);
 return `<div class="card mycd" data-sdfk="my:all" data-sdfd="1"><div class="ydh"><b>🌱 من أعمالي (${A1.length})</b></div><small class="sdfkp sdfln">${A1.length?'اليوم: فعلت '+myToday().filter(x=>myDid(x,Date.now())).length+' من '+myToday().length:'اختر من ممارسات الشهر والأعمال اليسيرة'}</small>
 ${A1.length?A1.map(x=>`<div class="myi">${myRow(x,1)}${(MY_S[x.k]={t:x.t,x:x.x,s:x.s},'')}<div class="myb q" data-my="${esc(x.k)}">${myQ(x.k)}</div></div>`).join(''):'<p class="spnote">لم تختر شيئاً بعد. تجد زر «＋ من أعمالي» في ممارسات الشهر، وأعماله وقرباته، و«قليلٌ دائم».</p>'}
 <div class="row myg"><button type="button" class="btn g" data-act="mm_open" data-v="tp">🌱 ممارسات الشهر</button><button type="button" class="btn g" data-act="spr_sec" data-p="yds">🌿 قليلٌ دائم</button></div>
 <div class="row mynw"><input id="my_t" class="f" maxlength="120" placeholder="أو اكتب عملاً من عندك"><button type="button" class="btn g" data-act="my_new">أضفه</button></div>
 ${F.length?`<details class="myf"><summary>أتممتها أو انتهت مدتها (${F.length})</summary>${F.map(x=>{const n=myDays(x).length;return `<div class="myr"><span class="myt"><b>${esc(x.t)}</b><small>${n?'فعلته '+lpCn(n,'مرة','مرتين','مرات','مرة'):'لم يُسجَّل'}</small></span><button type="button" class="lnk" data-act="my_re" data-id="${x.id}">جدّده</button></div>`}).join('')}</details>`:''}<small class="muted qbnt">تُحسب من أعمال اليوم إذا فعلتها، ولا تنقص من نسبتك إن لم تفعلها.</small></div>`}
/* ——— الحساب: زيادة لا نقص. وتدخل معها ممارسة اليوم وعمل الأسبوع إن فُعلا، ولا يُحسب العمل الواحد مرتين ——— */
function myBonus(t){const G=grSt(),d=grD(t),K=new Set(),LS=(G.log[d]||{}).s||{};myL().forEach(x=>{if(LS[x.id])K.add(x.t)});const Y=(G.yd||{}).log||{};Object.keys(Y).forEach(id=>{if(Y[id][d]){const y=ydGet(id);K.add(y?y[2]:id)}});const p=((PREFS.ms||{}).tpd||{})[d];if(p)K.add(p);return K.size}
{const _p=grDayPct;grDayPct=function(t){const r=_p.apply(this,arguments);let b=0;try{b=myBonus(t||Date.now())}catch(e){}if(!b)return r;const k=(r?r.k:0)+b,n=(r?r.n:0)+b;return {k,n,p:Math.round(k*100/n)}}}
/* ——— الربط بالصفحات ——— */
{const _q=qbCard;qbCard=function(){let h=_q.apply(this,arguments);try{const l=myLine();if(l){let i=h.indexOf('<div class="ydln">');if(i<0)i=h.indexOf('<div class="qbwk">');h=i>0?h.slice(0,i)+l+h.slice(i):h.replace(/<\/div>\s*$/,l+'</div>')}const b=myBonus(Date.now());if(b)h=h.replace(/(<div class="qbh"><b>[^<]*<\/b>)(<small>)([^<]*)<\/small>/,(m,x,y,z)=>x+y+z+`<span class="qbx" dir="ltr">+${b}</span></small>`)}catch(e){}return h}}
{const _t=grSpToday;grSpToday=function(){return _t.apply(this,arguments)+myCard()}}
{const _m=mmTipCard;mmTipCard=function(){const h=_m.apply(this,arguments),r=h&&mmTip();return r?h.replace(/<\/div>\s*$/,myBtn('m'+r.m+':'+r.x.t,r.x.t,r.x.x,r.x.s)+'</div>'):h}}
function myLog(id,on){const L=grLog();if(on)L.s[id]=1;else delete L.s[id]}
Object.assign(A,{
 my_op:d=>{const m=myBy(d.k),o=S.myP&&S.myP.k;S.myP={k:d.k,fq:m?m.fq:'w',d:m?m.d:'x'};if(o&&o!==d.k)myRe(o);myRe(d.k)},
 my_x:d=>{S.myP=null;myRe(d.k)},
 my_fq:d=>{if(S.myP)S.myP.fq=d.v;myRe(d.k)},
 my_d:d=>{if(S.myP)S.myP.d=d.v;myRe(d.k)},
 my_ok:d=>{const P=S.myP,o=MY_S[d.k];if(!P||P.k!==d.k||!o)return;const M=myMon(d.k),L=myL();let m=myBy(d.k);const nw=!m;if(!m){m={id:'my:'+uid(),k:d.k,t:o.t,x:o.x||'',s:o.s||''};L.push(m)}
  if(nw||myEnded(m))m.st=grD(P.d==='m'||P.fq==='1'?M.st:Date.now());m.fq=P.fq;m.d=P.fq==='1'?'x':P.d;const e=new Date(m.st+'T12:00');if(m.d==='3')e.setMonth(e.getMonth()+3);m.till=m.d==='3'?grD(e.getTime()):m.d==='m'?grD(M.en):'';
  S.myP=null;grSave();if($('#sheet.on')){myRe(d.k);S.pendR=true}else render();toast(nw?(m.st>grD()?'🌱 يبدأ مع '+MS_MN[M.m]:'🌱 أُضيف إلى أعمالك، وتجده في «قُرباتي اليوم»'):'✓ حُفظ')},
 my_rm:d=>{const G=grSt();G.mine=myL().filter(x=>x.k!==d.k);S.myP=null;grSave();if($('#sheet.on')){myRe(d.k);S.pendR=true}else render();toast('أُزيل من أعمالك')},
 my_do:d=>{const x=myL().find(y=>y.id===d.id);if(!x)return;const on=!myDid(x,Date.now());myLog(x.id,on);/* عمل الأسبوع في «قليلٌ دائم» يُسجَّل معه */const y=/^yd:/.test(x.k)?x.k.slice(3):'';if(y&&ydSt().cur===y)ydMark(y,on);if(on)toast(grCheer());grSave();render()},
 my_re:d=>{const x=myL().find(y=>y.id===d.id);if(!x)return;MY_S[x.k]={t:x.t,x:x.x,s:x.s};const n=myDays(x);if(x.fq==='1'&&n.length){/* عمل جديد باسمه، ويبقى سجل الأول */const k=x.k;x.k=k+'#'+x.id;myL().push({id:'my:'+uid(),k,t:x.t,x:x.x,s:x.s,fq:'1',d:'x',till:'',st:grD()})}else{x.till='';x.d='x';x.st=grD()}grSave();render();toast('🌱 عاد إلى أعمالك')},
 my_new:()=>{const e=$('#my_t'),t=(e&&e.value||'').trim();if(!t){toast('اكتب العمل أولاً');return}const k='own:'+uid();myL().push({id:'my:'+uid(),k,t,x:'',s:'',fq:'w',d:'x',till:'',st:grD()});S.myP={k,fq:'w',d:'x'};grSave();render()}});
/* ممارسة اليوم وعمل الأسبوع يُسجَّلان في «من أعمالي» أيضاً إن اختيرا */
{const _t=A.mm_tpd;A.mm_tpd=function(){const r=mmTip(),x=r&&myBy('m'+r.m+':'+r.x.t),a=_t.apply(this,arguments);if(x){myLog(x.id,mmTpLog()[grD()]===r.x.t);grSave();render()}return a}}
{const _y=A.yd_do;A.yd_do=function(d){const x=myBy('yd:'+d.id);if(x)myLog(x.id,!ydDid(d.id));return _y.apply(this,arguments)}}
/* زر الرئيسية يخرج من المسبحة إلى الرئيسية، ولا يعيد فتح الأذكار */
{const _g=A.go_home;A.go_home=function(){TS_CUR=null;return _g.apply(this,arguments)}}
