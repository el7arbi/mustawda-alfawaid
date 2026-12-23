/* لوحة البكالوريوس التفاعلية (v2.26): نصفها للحدث الأكاديمي الحالي أو القادم، ونصفها للمحاضرة القادمة، بعدّادات حيّة */
const UH_D=s=>new Date(s+'T00:00');
function uhTerms(P){return uniTerms().filter(t=>!P||t.prog===P.id)}
function uhEvents(P){const today=ymd(Date.now());const E=uhTerms(P).flatMap(t=>(t.cal||[]).map(e=>({d:e.d,e:e.e||e.d,t:e.t,k:e.k,term:t})));
 const on=E.filter(x=>x.d<=today&&today<=x.e).sort((a,b)=>a.e.localeCompare(b.e)),up=E.filter(x=>x.d>today).sort((a,b)=>a.d.localeCompare(b.d));
 const hol=on.find(x=>x.k==='hol')||null,oth=on.filter(x=>x.k!=='hol');const st=hol&&up.find(x=>/بداية الدراسة/.test(x.t||'')&&x.d<=ymd(UH_D(hol.e).getTime()+8*DAY));
 const L=st?[st,...oth,hol,...up.filter(x=>x!==st)]:[...oth,...(hol?[hol]:[]),...up];return {L,hol}}
function uhBreak(t,ds){if((t.brk||[]).length===2&&t.brk[0]<=ds&&ds<=t.brk[1])return true;return (t.cal||[]).some(e=>(e.k==='hol'&&e.d<=ds&&ds<=(e.e||e.d))||(e.k==='exam'&&/النهائي/.test(e.t||'')&&e.d<=ds&&ds<=(e.e||e.d)))}
function uhLectures(P,max){const today=ymd(Date.now()),T=uhTerms(P),now=Date.now(),out=[];
 const C=(PREFS.courses||[]).filter(c=>(c.slots||[]).length&&!c.grade).map(c=>({c,t:T.find(t=>t.id===c.term)})).filter(x=>!x.t||!x.t.end||x.t.end>=today);
 for(let o=0;o<160&&out.length<max;o++){const day=new Date(sod()+o*DAY+3*3600e3);const ds=ymd(day),wd=day.getDay();
  C.forEach(({c,t})=>{if(t&&((t.start&&ds<t.start)||(t.end&&ds>t.end)||uhBreak(t,ds)))return;(c.slots||[]).filter(s=>+s.d===wd).forEach(s=>{const [h,m]=String(s.s||'0:0').split(':').map(Number),[h2,m2]=String(s.e||s.s||'0:0').split(':').map(Number);const a=new Date(day);a.setHours(h,m||0,0,0);const b=new Date(day);b.setHours(h2,m2||0,0,0);if(b<=a)b.setTime(a.getTime()+75*60e3);if(b.getTime()>now)out.push({c,s,a:a.getTime(),b:b.getTime(),t})})});
  out.sort((x,y)=>x.a-y.a)}return out.slice(0,max)}
const uhPl=(n,one,two,few,many)=>n===1?one:n===2?two:n>=3&&n<=10?few:many;
function uhCd(ms){if(ms<0)ms=0;const d=Math.floor(ms/DAY),h=Math.floor(ms%DAY/3600e3),m=Math.floor(ms%3600e3/60e3),s=Math.floor(ms%60e3/1000);return {d,clk:`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}}
function uhEvPanel(P){const {L,hol}=uhEvents(P),i=Math.min(S.uhE||0,Math.max(0,L.length-1)),x=L[i],today=ymd(Date.now());
 if(!x)return `<div class="uhp uhev"><small class="uhk">🗓 التقويم الأكاديمي</small><b class="uhbig">—</b><span class="uhl">أضف مواعيد التقويم الأكاديمي لتظهر هنا</span><button class="btn g" data-act="ac_add">＋ موعد</button></div>`;
 const k=ACAL_K[x.k]||ACAL_K.oth,on=x.d<=today,start=/بداية الدراسة/.test(x.t||''),ttl=start?'يبدأ '+(x.term.name||'الفصل'):(x.t||k[1]);
 const n=on?Math.round((UH_D(x.e)-UH_D(today))/DAY)+1:Math.round((UH_D(x.d)-UH_D(today))/DAY);
 const big=on?(x.d===x.e?'اليوم':n):n===0?'اليوم':n,unit=on?(x.d===x.e?'':uhPl(n,'يوم باقٍ','يومان باقيان','أيام باقية','يوماً باقياً')):n===0?'':uhPl(n,'يوم','يومان','أيام','يوماً');
 return `<div class="uhp uhev ${on?'on':''} k-${x.k}"><div class="uhh"><small class="uhk">${k[0]} ${on?'جارٍ الآن':'الحدث القادم'}</small>${L.length>1?`<span class="uhnav"><button data-act="uh_e" data-d="-1" ${i?'':'disabled'}>›</button><i>${i+1}/${L.length}</i><button data-act="uh_e" data-d="1" ${i<L.length-1?'':'disabled'}>‹</button></span>`:''}</div>
 <b class="uht">${esc(ttl)}</b><div class="uhcd"><b class="uhbig">${big}</b>${unit?`<i>${unit}</i>`:''}</div>
 <span class="uhl">${on?(x.d===x.e?ymdAr(UH_D(x.d)):'حتى '+ymdAr(UH_D(x.e))):ymdAr(UH_D(x.d))+(x.e!==x.d?' – '+ymdAr(UH_D(x.e)):'')}${start?'':' · '+esc(x.term.name||'')}</span>
 ${hol&&x!==hol&&x.k!=='hol'&&/بداية الدراسة/.test(x.t||'')?`<span class="uhsub">🌙 ${esc(hol.t)} حتى ${ymdAr(UH_D(hol.e))}</span>`:''}${L[i+1]&&!(hol&&x!==hol&&/بداية الدراسة/.test(x.t||''))?`<span class="uhsub">ثم: ${esc(/بداية الدراسة/.test(L[i+1].t)?'يبدأ '+L[i+1].term.name:L[i+1].t)} · ${ymdAr(UH_D(L[i+1].d))}</span>`:''}</div>`}
function uhLecPanel(P){const L=uhLectures(P,12),i=Math.min(S.uhL||0,Math.max(0,L.length-1)),x=L[i],now=Date.now();
 if(!x)return `<div class="uhp uhlec"><small class="uhk">🎓 المحاضرة القادمة</small><b class="uhbig">—</b><span class="uhl">أضف أوقات المحاضرات من صفحة كل مساق</span></div>`;
 const live=x.a<=now&&now<x.b,wd=WD[new Date(x.a).getDay()],cd=uhCd(x.a-now),days=Math.floor((sod(x.a)-sod())/DAY);
 return `<div class="uhp uhlec ${live?'live':''}"><div class="uhh"><small class="uhk">${live?'🔴 المحاضرة الآن':'🎓 المحاضرة القادمة'}</small>${L.length>1?`<span class="uhnav"><button data-act="uh_l" data-d="-1" ${i?'':'disabled'}>›</button><i>${i+1}/${L.length}</i><button data-act="uh_l" data-d="1" ${i<L.length-1?'':'disabled'}>‹</button></span>`:''}</div>
 <button class="uht uhcrs" data-act="crs_open" data-id="${x.c.id}">${esc(x.c.name)}</button>
 ${live?`<div class="uhcd"><b class="uhbig" data-cdl="${x.b}">${Math.ceil((x.b-now)/60e3)}</b><i>دقيقة باقية</i></div><div class="uplbar"><i style="width:${Math.round((now-x.a)*100/(x.b-x.a))}%"></i></div>`
 :`<div class="uhcd" data-cd="${x.a}">${cd.d?`<b class="uhbig">${days===1?'غداً':cd.d}</b>${days===1?'':`<i>${uhPl(cd.d,'يوم','يومان','أيام','يوماً')}</i>`}`:`<b class="uhbig uhclk" dir="ltr">${cd.clk}</b>`}</div>${cd.d?`<span class="uhclk2" dir="ltr" data-cdc="${x.a}">${cd.clk}</span>`:''}`}
 <span class="uhl">${days===0?'اليوم':days===1?'غداً':wd+' '+nf({day:'numeric',month:'long'}).format(new Date(x.a))} · ${fmtT(x.s.s)}${x.s.e?' – '+fmtT(x.s.e):''}${x.s.room?' · '+esc(x.s.room):''}</span>
 <div class="uhact"><button class="btn g" data-act="crs_rec" data-id="${x.c.id}">🎙 سجّلها</button><button class="btn g" data-act="uh_ics" data-i="${i}">📅 تقويمي</button></div></div>`}
function uniHero(){const P=uniSelP();if(!P||P.thesis)return '';const pl=P.plan||{},C=uhLectures(P,40),today=ymd(Date.now()),tday=C.filter(x=>ymd(x.a)===today).length;
 const T=(typeof allTasks==='function'?allTasks():[]).filter(x=>tkOpen(x.t)).length;
 return `<div class="card uhero"><div class="uhg">${uhEvPanel(P)}${uhLecPanel(P)}</div>
 <div class="uhst">${pl.gpa?`<button data-act="uni_go" data-v="rec"><b>${(+pl.gpa).toFixed(2)}</b><small>المعدل التراكمي</small></button>`:''}${pl.req?`<button data-act="uni_go" data-v="rec"><b>${pl.earned||0}/${pl.req}</b><small>ساعة منجزة</small></button>`:''}<button data-act="uni_go" data-v="tasks"><b>${T}</b><small>${uhPl(T,'مهمة مفتوحة','مهمتان مفتوحتان','مهام مفتوحة','مهمة مفتوحة')||'مهام مفتوحة'}</small></button><button data-act="uni_go" data-v="dash"><b>${tday||'—'}</b><small>محاضرات اليوم</small></button></div></div>`}
let UH_TK=null;function uhTick(){const now=Date.now();let re=false;document.querySelectorAll('.uhero [data-cd]').forEach(el=>{const a=+el.dataset.cd;if(a<=now){re=true;return}const c=uhCd(a-now);if(!c.d){const b=el.querySelector('.uhclk');if(b)b.textContent=c.clk;else re=true}});
 document.querySelectorAll('.uhero [data-cdc]').forEach(el=>{el.textContent=uhCd(+el.dataset.cdc-now).clk});document.querySelectorAll('.uhero [data-cdl]').forEach(el=>{const b=+el.dataset.cdl;if(b<=now)re=true;else el.textContent=Math.ceil((b-now)/60e3)});
 if(re&&S.tab==='uni'&&!document.documentElement.classList.contains('shon')){clearTimeout(UH_TK);UH_TK=setTimeout(render,400)}}
setInterval(()=>{if(S&&S.tab==='uni')uhTick()},1000);
Object.assign(A,{
 uh_e:d=>{S.uhE=Math.max(0,(S.uhE||0)+(+d.d));render()},
 uh_l:d=>{S.uhL=Math.max(0,(S.uhL||0)+(+d.d));render()},
 uh_ics:d=>{const x=uhLectures(uniSelP(),12)[+d.i];if(!x)return;sheetEvent({title:'محاضرة: '+x.c.name,date:x.a})}
});
