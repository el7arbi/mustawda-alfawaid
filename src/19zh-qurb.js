/* 3.00: «قُرباتي اليوم» بطاقة حية (اختيار يحيى ج، 28 ديسمبر 2026): حلقة لكل قُربة تُسجَّل بلمسة، والقُربة التالية بوقتها، وأعمدة الأسبوع.
   تُطوى فتبقى الحلقات. وفي صفحة القُربات: مداومة الشهر، وفضل كل قُربة بدليله. النصوص طوبقت على الشاملة (البخاري ط السلطانية، ومسلم ت عبد الباقي). */
const QB_FD={
 fard:['سُئل النبي ﷺ: أيُّ العمل أحبُّ إلى الله؟ قال: «الصلاة على وقتها».','البخاري 527، عن عبد الله بن مسعود رضي الله عنه'],
 raw:['«ما من عبد مسلم يصلي لله كل يوم ثنتي عشرة ركعة تطوعاً، غير فريضة، إلا بنى الله له بيتاً في الجنة».','مسلم 728، عن أم حبيبة رضي الله عنها'],
 duha:['«يصبح على كل سُلامى من أحدكم صدقة»، وفي آخره: «ويجزئ من ذلك ركعتان يركعهما من الضحى».','مسلم 720، عن أبي ذر رضي الله عنه'],
 witr:['قال أبو هريرة رضي الله عنه: «أوصاني خليلي ﷺ بثلاث: صيام ثلاثة أيام من كل شهر، وركعتي الضحى، وأن أوتر قبل أن أنام».','البخاري 1981'],
 qiyam:['«وأفضل الصلاة، بعد الفريضة، صلاة الليل».','مسلم 1163، عن أبي هريرة رضي الله عنه'],
 am:['«من قال حين يصبح وحين يمسي: سبحان الله وبحمده، مائة مرة، لم يأت أحد يوم القيامة بأفضل مما جاء به، إلا أحد قال مثل ما قال أو زاد عليه».','مسلم 2692، عن أبي هريرة رضي الله عنه'],
 ist:['«والله إني لأستغفر الله وأتوب في اليوم أكثر من سبعين مرة».','البخاري 6307، عن أبي هريرة رضي الله عنه'],
 kahf:['«من قرأ سورة الكهف في يوم الجمعة أضاء له من النور ما بين الجمعتين».','رواه الحاكم والبيهقي عن أبي سعيد رضي الله عنه، وصحّحه الألباني (صحيح الجامع 6470)'],
 smt:['«تُعرض أعمال الناس في كل جمعة مرتين: يوم الاثنين ويوم الخميس».','مسلم 2565، عن أبي هريرة رضي الله عنه'],
 sbd:['«وصم من الشهر ثلاثة أيام، فإن الحسنة بعشر أمثالها، وذلك مثل صيام الدهر».','البخاري 1976، عن عبد الله بن عمرو رضي الله عنهما'],
 sdq:['«ما من يوم يصبح العباد فيه إلا ملكان ينزلان، فيقول أحدهما: اللهم أعطِ منفقاً خلفاً، ويقول الآخر: اللهم أعطِ ممسكاً تلفاً».','البخاري 1442، عن أبي هريرة رضي الله عنه'],
 dua:['﴿وَقُلْ رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾','الإسراء: 24']};
QB_FD.pm=QB_FD.am;
const QB_SH={fard:'الصلوات الخمس',raw:'الرواتب',duha:'الضحى',ist:'الاستغفار',kahf:'سورة الكهف',smt:'صيام اليوم',sbd:'صيام اليوم',dua:'دعاء للوالدين'};
const QB_IC={am:'🌅',pm:'🌇'};
const qbNm=x=>QB_SH[x.id]||x.t;
/* نافذة كل قُربة: [بداية، نهاية، وصف]. ما لا وقت له طوال اليوم */
function qbT(){const L=prLoc();return prTimes(Date.now(),L.lat,L.lng,prMethodKey(L))}
const qbHm=t=>new Date(t).toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'});
/* صلاة الوقت إن لم تُسجَّل، وإلا فالصلاة القادمة. وما فات تسجيله يُسجَّل من بطاقة الصلاة */
function qbPr(T,now){const P=grLogR(grD(now)).pr||{},F=PR_NAMES.filter(p=>p[0]!=='sunrise').map(p=>({k:p[0],n:p[1],t:T[p[0]]})),i=F.filter(p=>p.t<=now).length-1;F.forEach((p,j)=>{p.e=F[j+1]?F[j+1].t:0});if(i>=0&&!P[F[i].k])return F[i];return F[i+1]||null}
function qbWin(x,T,now){const e=new Date(now);e.setHours(24,0,0,0);const E=e.getTime();
 if(x.id==='am')return [T.fajr,T.dhuhr,'من الفجر'];if(x.id==='pm'){const n=wirdNMin(),d=new Date(now);d.setHours(0,n,0,0);return [T.asr,n>=720?d.getTime():E,'من العصر']};if(x.id==='duha')return [T.sunrise+15*60e3,T.dhuhr-10*60e3,'بعد ارتفاع الشمس'];
 if(x.id==='witr'||x.id==='qiyam')return [T.isha,E,'بعد العشاء'];
 if(x.id==='fard'){const q=qbPr(T,now);return q?[q.t,q.e||E,q.n]:[0,0,'']}
 return [0,E,'']}
/* التالي: ما وقته الآن أولاً، ثم أقرب ما سيدخل وقته، ثم ما فات وقته المعتاد */
function qbNext(L){const now=Date.now(),T=qbT(),A=grSpOn(now).filter(x=>!grSpDone(x,L)).map(x=>({x,w:qbWin(x,T,now)}));
 const c=A.filter(a=>a.w[0]<=now&&now<a.w[1]),tm=a=>a.w[0]>0;if(c.length){c.sort((a,b)=>tm(b)-tm(a)||a.w[1]-b.w[1]||a.w[0]-b.w[0]);return Object.assign(c[0],{st:'now'})}
 const f=A.filter(a=>a.w[0]>now).sort((a,b)=>a.w[0]-b.w[0]);if(f.length)return Object.assign(f[0],{st:'up'});return A.length?Object.assign(A[0],{st:'late'}):null}
function qbNxHTML(L,O){const n=qbNext(L);if(!O.length)return '';if(!n)return `<div class="qbn ok"><span>✅</span><div><b>أتممت قُرباتك اليوم</b><small>تقبّل الله منك</small></div></div>`;
 const x=n.x,fd=x.id==='fard',t=fd?'صلاة '+n.w[2]:x.t,s=n.st==='up'?(fd?qbHm(n.w[0]):n.w[2]+' · '+qbHm(n.w[0])):n.st==='late'?'لم تُسجَّل اليوم':n.w[0]>0&&!fd?'وقتها الآن':fd?'دخل وقتها '+qbHm(n.w[0]):'في أي وقت من اليوم';
 const act=n.st==='up'?'':x.id==='am'||x.id==='pm'?`<button type="button" class="btn" data-act="wd_open" data-k="${x.id}">ابدأ</button>`:x.id==='ist'?'<button type="button" class="btn" data-act="tsb_open" data-id="ist">المسبحة</button>':`<button type="button" class="btn" data-act="qb_tap" data-id="${x.id}">${fd?'✓ صلّيت':x.id==='raw'?'＋ ركعتان':x.kind==='cnt'?'＋ 1':'✓ أدّيتها'}</button>`;
 return `<div class="qbn"><span>${QB_IC[x.id]||x.ic}</span><div><b>التالي: ${esc(t)}</b><small>${esc(s)}</small></div>${act}</div>`}
function qbWeek(){const G=grSt(),now=Date.now(),D=[...Array(7)].map((_,i)=>now-(6-i)*DAY),nm=['ح','ن','ث','ر','خ','ج','س'];
 const B=D.map((t,i)=>{const L=grLogR(grD(t)),O=grSpOn(t),k=O.filter(x=>grSpDone(x,L)).length,p=O.length?Math.round(k*100/O.length):0;return `<span class="${i===6?'t':''}" aria-label="${new Date(t).toLocaleDateString('ar',{weekday:'long'})}: ${k} من ${O.length}"><em><u style="height:${Math.max(6,p)}%" class="${p?'':'z'}"></u></em>${nm[new Date(t).getDay()]}</span>`}).join('');
 const C=G.sp.filter(x=>x.on).map(x=>({x,n:D.filter(t=>grDue(x,t)&&grSpDone(x,grLogR(grD(t)))).length})).sort((a,b)=>b.n-a.n)[0];
 return `<div class="qbwk"><div class="qbh2"><small>أسبوعك</small>${C&&C.n>=3?`<small>أكثر ما داومت عليه: ${esc(qbNm(C.x))}</small>`:''}</div><div class="qbw">${B}</div></div>`}
function qbCard(){const L=grLogR(grD()),O=grSpOn(Date.now()),K=grKh(),d=O.filter(x=>grSpDone(x,L)).length;
 return `<div class="card qb" data-gf="1" data-sdfk="spr:qb" data-sdfd="1"><div class="qbh"><b>✅ قُرباتي اليوم</b><small>${O.length?d+' من '+O.length:''}</small><button type="button" class="grlnk" data-act="spr_sec" data-p="qrb">الكل</button></div>
 ${O.length?`<div class="qbc" style="--qn:${O.length<=5?Math.max(3,O.length):O.length===6?3:O.length<=8?4:5}">${O.map(x=>{const v=Math.min(+L.s[x.id]||0,+x.tgt||1),ok=grSpDone(x,L),p=ok?100:x.kind==='cnt'?v*100/(+x.tgt||1):0;return `<button type="button" class="qbi ${ok?'ok':''}" data-act="qb_tap" data-id="${x.id}" aria-pressed="${ok}"><span class="qbr" style="--p:${p}%">${QB_IC[x.id]||x.ic}${ok?`<i>${ic('check')}</i>`:''}</span><small>${esc(qbNm(x))}${x.kind==='cnt'?`<em>${v} / ${+x.tgt||1}</em>`:''}</small></button>`}).join('')}</div>`:'<div class="spnote">اختر قُرباتك من «الكل»، وابدأ بالقليل الذي تداوم عليه.</div>'}
 ${qbNxHTML(L,O)}${K?`<div class="grkh"><span>📖 الختمة: نصيب اليوم ${K.share} صفحة · قرأت ${K.today}</span><button class="btn g sm" data-act="gr_khlog">＋ سجّل صفحات</button></div>`:''}${O.length?qbWeek():''}</div>`}
/* مداومة الشهر: من أول يوم سُجّل فيه شيء، حتى لا يُحسب ما قبل البداية تقصيراً */
function qbMonth(){const G=grSt(),now=Date.now(),ks=Object.keys(G.log).filter(k=>Object.keys((G.log[k]||{}).s||{}).length).sort(),f=ks[0]||grD(now),N=S.qbP===7?7:30;
 const D=[...Array(N)].map((_,i)=>now-(N-1-i)*DAY).filter(t=>grD(t)>=f),on=G.sp.filter(x=>x.on);if(!on.length)return '';
 return `<div class="card"><div class="grct"><b>المداومة</b><span class="qbpp"><button type="button" class="chip ${N===7?'on':''}" data-act="qb_p" data-n="7">أسبوع</button><button type="button" class="chip ${N===30?'on':''}" data-act="qb_p" data-n="30">شهر</button></span></div>${on.map(x=>{const E=D.filter(t=>grDue(x,t)),k=E.map(t=>grSpDone(x,grLogR(grD(t)))),n=k.filter(Boolean).length;let s=0;for(let i=k.length-1;i>=0;i--){if(k[i])s++;else if(i===k.length-1&&grD(E[i])===grD(now))continue;else break}
  return `<div class="qbm"><div><span>${x.ic} ${esc(x.t)}</span><small>${E.length?n+' من '+E.length:'لم يحن يومها'}${s>1?' · متتالية '+s:''}</small></div><div class="qbd">${k.map(v=>`<i class="${v?'k':''}"></i>`).join('')}</div></div>`}).join('')}<small class="muted qbnt">كل نقطة يوم مستحق للقُربة، والحساب من أول يوم سجّلت فيه.</small></div>`}
function qbFadl(){const on=grSt().sp.filter(x=>x.on&&QB_FD[x.id]);const seen={};return on.length?`<div class="sec sdds"><span>فضلها ودليلها</span></div>${on.map(x=>{const F=QB_FD[x.id];return `<details class="card c qlit"><summary><span class="qltt"><b>${x.ic} ${esc(x.t)}</b></span></summary><div class="qlx">${esc(F[0])}</div><small class="wdr">${esc(F[1])}</small></details>`}).join('')}`:''}
Object.assign(A,{qb_p:d=>{S.qbP=+d.n;render()},
 qb_tap:d=>{const now=Date.now(),x=grSpOn(now).find(y=>y.id===d.id);if(!x)return;
  if(x.id==='fard'){const q=qbPr(qbT(),now);if(!q){toast('ما بقي من الصلوات سجّله من بطاقة الصلاة');return}if(q.t>now){toast('صلاة '+q.n+' وقتها '+qbHm(q.t));return}A.pr_log({k:q.k});return}
  if(x.id==='ist'){A.tsb_open({id:'ist'});return}
  if(x.kind==='cnt'){if(grSpDone(x,grLogR(grD(now)))){toast('أتممتها، والتعديل من «الكل»');return}A.gr_spc({id:x.id,n:x.id==='raw'?2:1});return}
  A.gr_spt({id:x.id})}});
/* بطاقة الصلاة وقُربة «الصلوات الخمس» سجلّ واحد: ما يُسجَّل في الأولى يظهر في الثانية */
{const _p=A.pr_log;A.pr_log=d=>{const L=grLog(grD()),had=!!((L.pr||{})[d.k]),x=grSt().sp.find(y=>y.id==='fard');if(x&&x.on){const n=Object.keys(L.pr||{}).filter(k=>L.pr[k]).length+(had?-1:1),c=+L.s.fard||0;L.s.fard=had?n:Math.max(n,c);if(!L.s.fard)delete L.s.fard}return _p(d)}}
