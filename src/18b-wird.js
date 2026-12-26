/* زاد اليوم (v2.43): أربعة أوقات في اليوم من النمو الشخصي.
   9 ص قيمة سلوكية من الأربعين النووية، 1 ظ مقطع من «الوابل الصيب» بالترتيب، 4 ع ذكر أو دعاء من الصحيحين، 9 م ذكر المساء والنوم.
   النصوص في data/wird.json، منقولة من المكتبة الشاملة ومطابقة لها، والفوائد السلوكية من صياغة التطبيق. */
const WIRD={d:null,p:null};
const WIRD_SL=[['q','09:00','🌿','قيمة اليوم'],['w','13:00','📜','من الوابل الصيب'],['d','16:00','📿','ذكر ودعاء'],['n','21:00','🌙','أذكار الليل']];
function wirdCfg(){const G=grSt();G.wird=G.wird||{};const W=G.wird;if(W.on===undefined)W.on=true;if(W.push===undefined)W.push=true;if(!W.start){W.start=ymd(Date.now());try{prefsSave()}catch(e){}}W.t=W.t||{};W.read=W.read||{};return W}
const wirdT=k=>{const W=wirdCfg(),s=WIRD_SL.find(x=>x[0]===k);return W.t[k]||(s&&s[1])||'09:00'};
function wirdLoad(){if(WIRD.d)return Promise.resolve(WIRD.d);if(WIRD.p)return WIRD.p;
 try{const c=JSON.parse(localStorage.getItem('wirdD')||'null');if(c&&c.v===1&&c.wabil){WIRD.d=c}}catch(e){}
 WIRD.p=fetch('data/wird.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.wabil){WIRD.d=j;try{localStorage.setItem('wirdD',JSON.stringify(j))}catch(e){}}WIRD.p=null;return WIRD.d}).catch(()=>{WIRD.p=null;return WIRD.d});
 return WIRD.d?Promise.resolve(WIRD.d):WIRD.p}
function wirdDay(t){const W=wirdCfg(),a=new Date(W.start+'T00:00').getTime(),d=new Date(t);d.setHours(0,0,0,0);return Math.max(0,Math.round((d.getTime()-a)/DAY))}
/* تنويع (v2.43): كل مجموعة تُعرض بترتيب مختلط يتجدد كل دورة دون تكرار قبل انتهائها، ومقاطع الوابل يبقى أجزاء الفصل الواحد متتابعة.
   ويُراعى الزمان: يوم الجمعة يكون ذكر العصر الصلاة على النبي ﷺ. وزر «🔀 غيره» يعرض غيره في الحال. */
function wirdRnd(seed){let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function wirdHash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const WIRD_PERM={};
function wirdOrder(key,groups,cyc){const ck=wirdCfg().start+'|'+key+':'+cyc;if(WIRD_PERM[ck])return WIRD_PERM[ck];const r=wirdRnd(wirdHash(ck)),g=groups.map(x=>x.slice());
 for(let i=g.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[g[i],g[j]]=[g[j],g[i]]}
 let o=[].concat(...g);if(cyc>0){const prev=wirdOrder(key,groups,cyc-1);if(o.length>1&&o[0]===prev[prev.length-1])o.push(o.shift())}
 return WIRD_PERM[ck]=o}
function wirdPick(key,groups,n){const N=groups.reduce((s,g)=>s+g.length,0),cyc=Math.floor(n/N);return wirdOrder(key,groups,cyc)[n%N]}
function wirdItem(k,t,alt){const D=WIRD.d;if(!D)return null;const di=wirdDay(t)+(alt||0),dow=new Date(t).getDay();
 if(k==='q'){const L=D.vals,i=wirdPick('q',L.map((x,i)=>[i]),di),x=L[i];return {k,ty:'q',t:'«'+x.t+'» من الأربعين النووية',x:x.x,r:x.r,v:x.v,a:x.a,u:x.u||'',src:D.src.vals,more:D.src.more,id:'q'+x.n}}
 if(k==='w'){const L=D.wabil,G=[];L.forEach((x,i)=>{const b=x.t.replace(/\s*\(\d+\)$/,'');if(G.length&&G[G.length-1].b===b)G[G.length-1].a.push(i);else G.push({b,a:[i]})});const i=wirdPick('w',G.map(g=>g.a),di),x=L[i];return {k,ty:'w',t:x.t,x:x.x,r:'«الوابل الصيب» ص '+x.pg,src:D.src.wabil,id:'w'+i}}
 const isS=z=>/الصلاة على النبي/.test(z.a.t),A0=D.adhkar.map((a,i)=>({a,i})).filter(o=>o.a.k===(k==='n'?'n':'d'));let o;
 if(k==='d'&&dow===5&&!alt)o=A0.find(isS);
 if(!o){const L=k==='d'?A0.filter(z=>!isS(z)):A0;const d0=wirdDay(t),fr=k==='d'?Math.floor((d0+((dow-5+7)%7===0?0:7-((5-dow+7)%7)))/7):0;
  /* أيام الجمعة لا تستهلك من المجموعة، فيبقى كل ذكر يأتي مرة في الدورة */
  let n=di;if(k==='d'){let c=0;const st=new Date(wirdCfg().start+'T12:00');for(let i=0;i<d0;i++){if(new Date(st.getTime()+i*DAY).getDay()===5)c++}n=di-c}
  const i=wirdPick(k,L.map(z=>[z.i]),Math.max(0,n));o=L.find(z=>z.i===i)}
 const x=o.a;return {k,ty:'a',t:x.t+(k==='d'&&dow===5&&!alt&&/الصلاة على النبي/.test(x.t)?' · يوم الجمعة':''),x:x.x,r:x.r,id:'a'+o.i}}
function wirdHM(hm){const [h,m]=String(hm).split(':').map(Number);return {h:h||0,m:m||0}}
function wirdNow(t){t=t||Date.now();const d=new Date(t),mins=d.getHours()*60+d.getMinutes();let cur=null;WIRD_SL.forEach(s=>{const {h,m}=wirdHM(wirdT(s[0]));if(h*60+m<=mins)cur=s[0]});return cur||'n'}
function wirdBody(it,full){const long=!full&&it.x.length>520;
 return `${it.ty==='q'?`<div class="wdh ${!full&&it.x.length>420?'wdx cut':''}">${esc(it.x)}</div>${!full&&it.x.length>420?`<button type="button" class="lnk wdmore" data-act="wd_open" data-k="${it.k}">اقرأ الحديث كاملاً ›</button>`:''}<small class="wdr">${esc(it.r)}</small><div class="wdv"><b>🌿 الفائدة</b><p>${esc(it.v)}</p><b>✅ تطبيق اليوم</b><p>${esc(it.a)}</p></div>${it.u?`<a class="wdlk" href="${esc(it.u)}" target="_blank" rel="noopener">📖 اقرأ شرح ابن عثيمين لهذا الحديث ›</a>`:''}`
  :`<div class="wdx ${long?'cut':''}">${esc(it.x)}</div>${long?`<button type="button" class="lnk wdmore" data-act="wd_open" data-k="${it.k}">اقرأ المقطع كاملاً ›</button>`:''}<small class="wdr">${esc(it.r)}</small>`}`}
function wirdCard(){const W=wirdCfg();if(!W.on)return '';wirdLoad();if(!WIRD.d){wirdLoad().then(d=>{if(d&&(S.tab==='grow'||S.tab==='home'))render()});return `<div class="card wird"><b>🌾 زاد اليوم</b><small class="muted">يُحمَّل…</small></div>`}
 S.wdAlt=S.wdAlt||{};const k=S.wdK&&WIRD_SL.some(s=>s[0]===S.wdK)?S.wdK:wirdNow(),it=wirdItem(k,Date.now(),S.wdAlt[k]),rd=(W.read[ymd(Date.now())]||{});
 return `<div class="card wird"><div class="wdhd"><b>🌾 زاد اليوم</b><button class="ib" data-act="wd_cfg" aria-label="إعدادات زاد اليوم">${ic('gear')}</button></div>
 <div class="chips wdsl">${WIRD_SL.map(s=>`<button type="button" class="chip ${s[0]===k?'on':''} ${rd[s[0]]?'done':''}" data-act="wd_k" data-k="${s[0]}" ${rd[s[0]]?'aria-label="'+esc(s[3])+'، قرأته"':''}><span class="wdi">${s[2]}${rd[s[0]]?`<i class="wdok" aria-hidden="true">${ic('check')}</i>`:''}</span>${esc(s[3])}<small>${rd[s[0]]?'قرأته · ':''}${esc(wirdT(s[0]))}</small></button>`).join('')}</div>
 <b class="wdt">${esc(it.t)}</b>${wirdBody(it,false)}${wirdTsRow(it)}
 <div class="row wdac"><button class="btn s" data-act="wd_read" data-k="${k}">${rd[k]?'✓ قرأته':'قرأته'}</button><button class="btn g" data-act="wd_pub" data-k="${k}">📣 للنشر</button><button class="btn g" data-act="wd_alt" data-k="${k}" aria-label="غيره">🔀</button><button class="btn g" data-act="wd_cp" data-k="${k}">📋</button></div></div>`}
function wirdHome(sm){const W=wirdCfg();if(!W.on)return '';wirdLoad();if(!WIRD.d)return '';const k=wirdNow(),it=wirdItem(k,Date.now()),s=WIRD_SL.find(x=>x[0]===k);
 const sn=(it.ty==='q'?it.v:it.x).replace(/\s+/g,' '),dn=!!(W.read&&(W.read[ymd(Date.now())]||{})[k]);return `<button class="card wdhome ${dn?'done':''}" data-act="wd_open" data-k="${k}"><span class="wdhi wdi">${s[2]}${dn?`<i class="wdok" aria-hidden="true">${ic('check')}</i>`:''}</span><span class="wdhb"><small>${esc(s[3])} · ${esc(wirdT(k))}</small><b>${esc(it.t)}</b>${sm?'':`<span>${esc(sn.slice(0,140))}${sn.length>140?'…':''}</span>`}</span><span class="sech">${ic('chev')}</span></button>`}
function sheetWird(k){wirdLoad().then(()=>{if(!WIRD.d){toast('تعذّر تحميل زاد اليوم');return}k=WIRD_SL.some(s=>s[0]===k)?k:wirdNow();S.wdAlt=S.wdAlt||{};const it=wirdItem(k,Date.now(),S.wdAlt[k]),s=WIRD_SL.find(x=>x[0]===k),rd=(wirdCfg().read[ymd(Date.now())]||{});
 openSheet(`<div class="hd"><h2>${s[2]} ${esc(s[3])}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card wird"><b class="wdt">${esc(it.t)}</b>${wirdBody(it,true)}<small class="muted" style="display:block;margin-top:8px">${esc(it.src||'')}${it.more?'<br>'+esc(it.more):''}</small>${wirdTsRow(it)}</div>
 <div class="row wdac"><button class="btn s" data-act="wd_read" data-k="${k}">${rd[k]?'✓ قرأته':'قرأته'}</button><button class="btn g" data-act="wd_pub" data-k="${k}">📣 أضفه للنشر</button><button class="btn g" data-act="wd_alt" data-k="${k}" data-sh="1">🔀 غيره</button><button class="btn g" data-act="wd_cp" data-k="${k}">📋 انسخ</button></div>`)})}
function sheetWirdCfg(){const W=wirdCfg();
 openSheet(`<div class="hd"><h2>🌾 إعدادات زاد اليوم</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><label class="pchk"><input type="checkbox" id="wd_on" ${W.on?'checked':''}> اعرض زاد اليوم في النمو الشخصي والرئيسية</label>
 <label class="pchk" style="margin-top:8px"><input type="checkbox" id="wd_push" ${W.push?'checked':''}> أرسل إشعاراً في كل وقت</label></div>
 <div class="card"><b>الأوقات</b>${WIRD_SL.map(s=>`<label class="l">${s[2]} ${esc(s[3])}</label><input id="wd_t_${s[0]}" type="time" class="f" value="${esc(wirdT(s[0]))}">`).join('')}</div>
 <p class="spnote">القيمة من «الأربعين النووية» مع فائدة سلوكية من صياغة التطبيق، والمقطع من «الوابل الصيب» لابن القيم، والأذكار من الصحيحين. تأتي منوّعة لا بالترتيب، ولا يتكرر شيء حتى تمر المجموعة كلها، ويوم الجمعة يكون ذكر العصر الصلاة على النبي ﷺ. و«🔀 غيره» يعرض غيره في الحال. كلها منقولة من المكتبة الشاملة ومطابقة لنصها.</p>
 <button class="btn w" data-act="wd_cfgok">✓ احفظ</button>`)}
function wirdTxt(it){return [it.t,'',it.x,it.ty==='q'?'\nالفائدة: '+it.v+'\nتطبيق اليوم: '+it.a:'','',it.r].filter((x,i)=>x!==''||i===1).join('\n').replace(/\n{3,}/g,'\n\n')}
Object.assign(A,{
 wd_k:d=>{S.wdK=d.k;render()},
 wd_alt:d=>{S.wdAlt=S.wdAlt||{};S.wdAlt[d.k]=(S.wdAlt[d.k]||0)+1;if(d.sh)sheetWird(d.k);else{S.wdK=d.k;render()}},
 wd_open:d=>sheetWird(d.k),
 wd_cfg:()=>sheetWirdCfg(),
 wd_cfgok:()=>{const W=wirdCfg();W.on=$('#wd_on').checked;W.push=$('#wd_push').checked;WIRD_SL.forEach(s=>{const v=($('#wd_t_'+s[0])||{}).value;if(v)W.t[s[0]]=v});prefsSave();closeSheet();render();try{pushSync()}catch(e){}toast('✓ حُفظت إعدادات زاد اليوم')},
 wd_read:d=>{const W=wirdCfg(),k=ymd(Date.now());W.read[k]=W.read[k]||{};W.read[k][d.k]=W.read[k][d.k]?0:1;const ks=Object.keys(W.read).sort();while(ks.length>60)delete W.read[ks.shift()];prefsSave();if($('#sheet.on'))sheetWird(d.k);render()},
 wd_cp:async d=>{const it=wirdItem(d.k,Date.now(),(S.wdAlt||{})[d.k]);if(!it)return;try{await navigator.clipboard.writeText(wirdTxt(it));toast('✓ نُسخ')}catch(e){toast('تعذّر النسخ')}},
 wd_pub:d=>{const it=wirdItem(d.k,Date.now(),(S.wdAlt||{})[d.k]);if(!it)return;const text=it.ty==='q'?`${it.x}\n${it.r}\n\n${it.v}`:`${it.x}\n${it.r}`;
  const ttl=it.ty==='q'?it.v.split(/[،:.]/)[0].slice(0,80):it.t.replace(/\s*\(\d+\)$/,'');let x=S.items.find(i=>i.source_app==='wird'&&i.text===text);if(!x){x=fix({title:ttl,text,field:'الشريعة الإسلامية',notebook:'الزاد اليومي',topic:it.ty==='w'?'الوابل الصيب':it.ty==='q'?'الأربعون النووية':'الأذكار والأدعية',source_app:'wird',source:it.ty==='w'?'الوابل الصيب':it.ty==='q'?'الأربعون النووية':'',author:it.ty==='w'?'ابن قيم الجوزية':it.ty==='q'?'النووي':''});S.items.push(x);save()}
  closeSheet();setTimeout(()=>sheetPub(x.id),250)}});
/* الإشعارات: أربعة في اليوم لثلاثة أيام قادمة (فئة «المهم فقط») */
function wirdPush(out,now){try{const W=wirdCfg();if(!W.on||!W.push||!WIRD.d)return;
 for(let i=0;i<3;i++){const t=now+i*DAY,dk=ymd(t);WIRD_SL.forEach(s=>{const {h,m}=wirdHM(wirdT(s[0])),a=pushAt(t,h,m);if(a<now-600e3)return;const it=wirdItem(s[0],t);if(!it)return;const b=(it.ty==='q'?it.v:it.x).replace(/\s+/g,' ');
  out.push({k:'c:gr:wird:'+s[0]+':'+dk,cat:'imp',at:a,exp:a+5*3600e3,t:s[2]+' '+s[3]+': '+it.t.slice(0,60),b:b.slice(0,170)+(b.length>170?'…':''),u:'/?go=wird'+s[0]})})}}catch(e){}}
{const _gp=growPush;growPush=function(out,now){_gp(out,now);wirdPush(out,now)}}
{const _pg=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(/^wird/.test(g)){S.grSec='';A.tab({t:'grow'});setTimeout(()=>sheetWird(g.slice(4)),450);return}return _pg(u)}}
/* بطاقة في الرئيسية وفي لوحة النمو الشخصي */
HB.splice(2,0,['wird','🌾 زاد اليوم']);
{const _hb=hbBody;hbBody=function(k,d,sm){return k==='wird'?wirdHome(sm):_hb(k,d,sm)}}
{const _gd=grDash;grDash=function(){const h=_gd();const i=h.indexOf('</div>',h.indexOf('class="card grhero"'));if(i<0)return h;let j=h.indexOf('<div class="card',i);if(j<0)j=i;return h.slice(0,j)+wirdCard()+h.slice(j)}}
setTimeout(()=>{wirdLoad()},1500);
