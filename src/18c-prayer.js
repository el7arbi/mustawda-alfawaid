/* أوقات الصلاة (v2.45): بطاقة في النمو الشخصي فوق محاسبة اليوم. تُحسب فلكياً على الجهاز بموقع يحيى الحالي،
   وطريقة الحساب بحسب الدولة (الإمارات بطريقة دبي 18.2°، والسعودية أم القرى، ومصر الهيئة المصرية...). الموقع يبقى على الجهاز وحده. */
const PR_NAMES=[['fajr','الفجر','🌄'],['sunrise','الشروق','🌅'],['dhuhr','الظهر','☀️'],['asr','العصر','🌤'],['maghrib','المغرب','🌇'],['isha','العشاء','🌙']];
const PR_TZ={'Asia/Dubai':['ae',24.4539,54.3773,'أبوظبي'],'Asia/Riyadh':['sa',24.7136,46.6753,'الرياض'],'Africa/Cairo':['eg',30.0444,31.2357,'القاهرة'],'Asia/Kuwait':['kw',29.3759,47.9774,'الكويت'],'Asia/Qatar':['qa',25.2854,51.531,'الدوحة'],'Asia/Bahrain':['bh',26.2285,50.586,'المنامة'],'Asia/Muscat':['om',23.588,58.3829,'مسقط'],'Asia/Amman':['jo',31.9454,35.9284,'عمّان'],'Asia/Baghdad':['iq',33.3152,44.3661,'بغداد'],'Europe/Istanbul':['tr',41.0082,28.9784,'إسطنبول'],'Africa/Casablanca':['ma',34.0209,-6.8416,'الرباط'],'Asia/Karachi':['pk',33.6844,73.0479,'إسلام آباد'],'Europe/London':['gb',51.5074,-0.1278,'لندن']};
/* زوايا الفجر والعشاء، أو دقائق العشاء بعد المغرب، وتعديلات الطريقة بالدقائق */
const PR_M={ae:{n:'طريقة الهيئة العامة للشؤون الإسلامية والأوقاف',f:18.2,i:18.2,adj:{sunrise:-3,dhuhr:3,asr:3,maghrib:3}},sa:{n:'أم القرى',f:18.5,iMin:90},qa:{n:'قطر',f:18,iMin:90},bh:{n:'أم القرى',f:18.5,iMin:90},eg:{n:'الهيئة المصرية العامة للمساحة',f:19.5,i:17.5},kw:{n:'الكويت',f:18,i:17.5},om:{n:'رابطة العالم الإسلامي',f:18,i:17},jo:{n:'رابطة العالم الإسلامي',f:18,i:17},iq:{n:'رابطة العالم الإسلامي',f:18,i:17},tr:{n:'رئاسة الشؤون الدينية التركية',f:18,i:17,adj:{sunrise:-7,dhuhr:5,asr:4,maghrib:7}},ma:{n:'وزارة الأوقاف المغربية',f:19,i:17,adj:{sunrise:-3,dhuhr:5,maghrib:5}},pk:{n:'جامعة كراتشي',f:18,i:18},gb:{n:'رابطة العالم الإسلامي',f:18,i:17},xx:{n:'رابطة العالم الإسلامي',f:18,i:17}};
const prDtr=d=>d*Math.PI/180,prRtd=r=>r*180/Math.PI,prFix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function prSun(jd){const D=jd-2451545,g=prFix(357.529+0.98560028*D,360),q=prFix(280.459+0.98564736*D,360),L=prFix(q+1.915*Math.sin(prDtr(g))+0.020*Math.sin(prDtr(2*g)),360),e=23.439-0.00000036*D;
 const RA=prFix(prRtd(Math.atan2(Math.cos(prDtr(e))*Math.sin(prDtr(L)),Math.cos(prDtr(L))))/15,24),dec=prRtd(Math.asin(Math.sin(prDtr(e))*Math.sin(prDtr(L))));return {dec,eqt:q/15-RA}}
function prJul(y,m,d){if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
/* يعيد أوقات اليوم بالمللي ثانية بالتوقيت المحلي للجهاز */
function prTimes(t,lat,lng,mk){const M=PR_M[mk]||PR_M.xx,d=new Date(t),y=d.getFullYear(),mo=d.getMonth()+1,da=d.getDate();const jd0=prJul(y,mo,da)-lng/(15*24);
 const mid=x=>{const e=prSun(jd0+x).eqt;return prFix(12-e,24)};
 const ang=(a,x,ccw)=>{const dec=prSun(jd0+x).dec,n=mid(x),v=(-Math.sin(prDtr(a))-Math.sin(prDtr(dec))*Math.sin(prDtr(lat)))/(Math.cos(prDtr(dec))*Math.cos(prDtr(lat)));const T=prRtd(Math.acos(Math.max(-1,Math.min(1,v))))/15;return n+(ccw?-T:T)};
 const asrT=(f,x)=>{const dec=prSun(jd0+x).dec,a=-prRtd(Math.atan(1/(f+Math.tan(prDtr(Math.abs(lat-dec))))));return ang(a,x)};
 let T={fajr:5,sunrise:6,dhuhr:12,asr:13,maghrib:18,isha:18};
 for(let it=0;it<2;it++){const p={};for(const k in T)p[k]=T[k]/24;T={fajr:ang(M.f,p.fajr,true),sunrise:ang(0.833,p.sunrise,true),dhuhr:mid(p.dhuhr),asr:asrT(1,p.asr),maghrib:ang(0.833,p.maghrib),isha:M.iMin?0:ang(M.i,p.isha)}}
 const tz=-new Date(y,mo-1,da,12).getTimezoneOffset()/60,out={};
 for(const k in T){let h=T[k]+tz-lng/15;if(k==='isha'&&M.iMin)h=T.maghrib+tz-lng/15+M.iMin/60;const mins=Math.round(h*60)+((M.adj||{})[k]||0);out[k]=new Date(y,mo-1,da,0,0,0).getTime()+mins*60e3}
 return out}
function prLoc(){let L=null;try{L=JSON.parse(localStorage.getItem('prLoc')||'null')}catch(e){}const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone)||'Asia/Dubai',Z=PR_TZ[tz];
 if(L&&L.tz===tz)return L;const z=Z||PR_TZ['Asia/Dubai'];return {lat:z[1],lng:z[2],tz,cc:Z?z[0]:'xx',name:Z?z[3]:(typeof tzInfo==='function'?tzInfo(tz).name:tz),auto:true}}
function prMethodKey(L){return (L&&L.cc&&PR_M[L.cc])?L.cc:'xx'}
let PR_TICK=0;
function prayerCard(){{const G0=grSt();if(!G0.prStart){G0.prStart=grD();prefsSave()}}const L=prLoc(),mk=prMethodKey(L),now=Date.now(),T=prTimes(now,L.lat,L.lng,mk),G=grLog(grD(now));G.pr=G.pr||{};
 const five=PR_NAMES.filter(x=>x[0]!=='sunrise');let nx=five.find(x=>T[x[0]]>now);let nxT=nx?T[nx[0]]:prTimes(now+DAY,L.lat,L.lng,mk).fajr;if(!nx)nx=five[0];
 const left=Math.max(0,nxT-now),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4),hm=x=>new Date(x).toLocaleTimeString('ar-AE',{hour:'numeric',minute:'2-digit'}),hs=x=>new Intl.DateTimeFormat('ar-AE',{hour:'numeric',minute:'2-digit'}).formatToParts(new Date(x)).filter(q=>q.type!=='dayPeriod').map(q=>q.value).join('').trim();
 clearTimeout(PR_TICK);PR_TICK=setTimeout(()=>{if(S.tab==='grow'&&!S.grSec&&!document.querySelector('#sheet.on'))render()},Math.min(60e3,left+1500));
 return `<div class="card prc"><div class="prhd"><div><b>🕌 أوقات الصلاة</b><small>${esc(L.name||'')}${L.auto?' · تقريبي':''}</small></div><button class="ib" data-act="pr_cfg" aria-label="موقع الصلاة">${ic('gear')}</button></div>
 <div class="prnx"><span>${nx[2]}</span><div><small>الصلاة القادمة</small><b>${nx[1]} · ${hm(nxT)}</b></div><div class="prleft">${left<60e3?'<b>الآن</b>':`<b>${hh?hh+' س ':''}${mm} د</b><small>متبقٍ</small>`}</div></div>
 <div class="prrow">${PR_NAMES.map(([k,n,e])=>{const past=T[k]<=now,done=G.pr[k];return k==='sunrise'?`<div class="pri sun"><small>${n}</small><b>${hs(T[k])}</b></div>`:`<button type="button" class="pri ${done?'on':''} ${past?'past':''} ${nx[0]===k&&T[k]>now?'nx':''}" data-act="pr_log" data-k="${k}"><small>${n}</small><b>${hs(T[k])}</b><i>${done?ic('check'):past?'○':''}</i></button>`}).join('')}</div>
 <small class="muted prft">انقر الصلاة بعد أدائها لتُسجَّل في محاسبة اليوم · ${esc(PR_M[mk].n)}</small></div>`}
function sheetPrCfg(){const L=prLoc(),mk=prMethodKey(L);
 openSheet(`<div class="hd"><h2>🕌 موقع الصلاة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><b>${esc(L.name||'')}</b><small class="muted" style="display:block">${L.auto?'بحسب توقيت جهازك، إلى أن تحدّد موقعك':'آخر تحديث للموقع: '+ntAgo(L.t||Date.now())}</small><small class="muted" style="display:block;margin-top:4px">طريقة الحساب: ${esc(PR_M[mk].n)}</small>
 <button class="btn w" style="margin-top:10px" data-act="pr_geo">📍 استعمل موقعي الحالي</button></div>
 <p class="spnote">الأوقات محسوبة فلكياً على جهازك بحسب موقعك وطريقة البلد، وقد تختلف دقيقة أو دقيقتين عن التقويم الرسمي. حين تسافر تتغير بتغيّر توقيت جهازك، وأدقّ منه أن تضغط «استعمل موقعي الحالي». يبقى الموقع على هذا الجهاز وحده، ولا يُرفع إلى قاعدة البيانات.</p>`)}
function prGeo(silent){if(!navigator.geolocation){if(!silent)toast('تحديد الموقع غير متاح في هذا المتصفح');return}
 navigator.geolocation.getCurrentPosition(p=>{const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone)||'',Z=PR_TZ[tz];const L={lat:+p.coords.latitude.toFixed(4),lng:+p.coords.longitude.toFixed(4),tz,cc:Z?Z[0]:'xx',name:(Z&&Math.hypot(Z[1]-p.coords.latitude,Z[2]-p.coords.longitude)<0.6)?Z[3]:'موقعك الحالي'+(Z?' ('+(typeof tzInfo==='function'?tzInfo(tz).name:'')+')':''),t:Date.now()};
  try{localStorage.setItem('prLoc',JSON.stringify(L))}catch(e){}if(!silent){toast('✓ حُدّثت أوقات الصلاة لموقعك');closeSheet()}render()},
  e=>{if(!silent)toast(e.code===1?'لم يُسمح بتحديد الموقع، فبقيت الأوقات بحسب توقيت جهازك':'تعذّر تحديد الموقع')},{enableHighAccuracy:false,timeout:12000,maximumAge:6*3600e3})}
/* تحديث صامت للموقع إن كان الإذن ممنوحاً من قبل، مرة كل ست ساعات أو عند تغيّر التوقيت */
function prAuto(){try{let L=null;try{L=JSON.parse(localStorage.getItem('prLoc')||'null')}catch(e){}const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(L&&L.tz===tz&&Date.now()-(L.t||0)<6*3600e3)return;
 if(navigator.permissions&&navigator.permissions.query)navigator.permissions.query({name:'geolocation'}).then(r=>{if(r.state==='granted')prGeo(true)}).catch(()=>{})}catch(e){}}
Object.assign(A,{
 pr_cfg:()=>sheetPrCfg(),pr_geo:()=>prGeo(false),
 pr_log:d=>{const L=grLog(grD());L.pr=L.pr||{};L.pr[d.k]=L.pr[d.k]?0:1;if(!L.pr[d.k])delete L.pr[d.k];prefsSave();render()}});
/* الصلوات الخمس جزء من محاسبة اليوم */
{const _dp=grDayPct;grDayPct=function(t){const r=_dp(t),G=grSt(),d=grD(t);if(!G.prStart||d<G.prStart)return r;const L=grLog(d),pr=L.pr||{},k5=['fajr','dhuhr','asr','maghrib','isha'].filter(k=>pr[k]).length;const k=(r?r.k:0)+k5,n=(r?r.n:0)+5;return {k,n,p:n?Math.round(k*100/n):100}}}
{const _gd=grDash;grDash=function(){const h=_gd(),i=h.indexOf('<div class="card grhero"');return i<0?h:h.slice(0,i)+prayerCard()+h.slice(i)}}
setTimeout(prAuto,2500);
