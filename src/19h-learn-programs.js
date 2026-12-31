/* «برامجي التعليمية» (v2.49): متابعة الدورات المسجلة وسلاسل البودكاست والبرامج الحية.
   قرار يحيى: المكتبة هي المرجع الكامل للبيانات، والتعلّم الذاتي واجهتها.
   - مكتبة «أكاديمية التعلّم الذاتي» برفّين:
     «الدورات والمحاضرات»: مجلد لكل تخصص (ديني، ونفسي، وقانوني، وفلسفي، وتقني، ومهارات)، وداخله مجلد لكل برنامج، وداخله مجلد لكل حلقة إن كان سلسلة.
     «الكتب والملخصات»: مجلد لكل كتاب، وداخله فوائده وملخصه (القراءة الشخصية، ولا صلة لها بواجهة التعلّم).
   - البرنامج نفسه بطاقة في المكتبة (صف في fawaid)، وبياناته في العمود lp: {k:'prog', kind:'rec'|'live', url, feed, eps:[{n,t,u,au,g,d,st,at,nt,dt}], live:{wd:[],hm,rem}, last:{n,at,t}}.
   - كل نقطة من محاضرة فائدة في مجلد البرنامج: lp={k:'note', pid, ep, at}، فيجدها البحث و«اسأل مكتبتك» والمراجعة والنسخ الاحتياطي. */
const LP_LIB='أكاديمية التعلّم الذاتي',LP_CRS='الدورات والمحاضرات',LP_BKS='الكتب والملخصات';
const LP_SH=[['ديني','🕌'],['نفسي','🧠'],['أسري','👪'],['قانوني','⚖️'],['فلسفي','🏛'],['فكري','💭'],['اجتماعي','🤝'],['تاريخي','📜'],['سياسي','🗳'],['وثائقي','🎬'],['تقني','💻'],['مهارات','🛠'],['أحمد سالم','🎓']];
const LP_WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function lpEnsure(){let ch=false;PREFS.libs=PREFS.libs||[];if(!PREFS.libs.some(L=>L.n===LP_LIB)&&!SHELVES.some(d=>d.n===LP_LIB)){PREFS.libs.push({n:LP_LIB,e:'🎓',c:'#0EA5E9'});ch=true}
 PREFS.shelves=PREFS.shelves||{};const cur=PREFS.shelves[LP_LIB]||[];const need=[LP_CRS,LP_BKS].filter(n=>!cur.includes(n));if(need.length){PREFS.shelves[LP_LIB]=cur.concat(need);ch=true}
 PREFS.subs=PREFS.subs||{};const k=LP_LIB+'|'+LP_CRS,SL=PREFS.subs[k]=PREFS.subs[k]||[];LP_SH.forEach(([n])=>{if(!SL.includes(n)){SL.push(n);ch=true}});
 /* v2.50: كل مجلد في الأكاديمية تحمله فائدة يُسجَّل في شجرة المجلدات، ولو نُقلت الفوائد من خارج التطبيق */
 const KB=LP_LIB+'|'+LP_BKS,BL=PREFS.subs[KB]=PREFS.subs[KB]||[];
 (S.items||[]).forEach(i=>{if(i.field!==LP_LIB||!i.topic)return;const seg=String(i.topic).split('>').map(x=>x.trim()).filter(Boolean);if(!seg.length)return;
  if(i.notebook===LP_CRS){for(let j=1;j<=Math.min(2,seg.length);j++){const pth=seg.slice(0,j).join(' > ');if(!SL.includes(pth)){SL.push(pth);ch=true}}}
  else if(i.notebook===LP_BKS){if(!BL.includes(seg[0])){BL.push(seg[0]);ch=true}}});
 if(ch){applyPrefs();prefsSave()}}
try{SHELF_E[LP_CRS]=SHELF_E[LP_CRS]||'🎓';SHELF_E[LP_BKS]=SHELF_E[LP_BKS]||'📘'}catch(x){}
const lpSecOf=p=>(p.lp&&p.lp.sec)||String(p.topic||'').split('>')[0].trim();
/* 3.16 (طلب يحيى 30 ديسمبر): أكثر من تخصص للبرنامج. الأول هو الأساسي وفيه مجلده في المكتبة، والبقية يظهر البرنامج عند اختيارها */
const lpSecsOf=p=>{const m=lpSecOf(p);return [m,...((p.lp&&p.lp.secs)||[]).filter(x=>x!==m&&LP_SH.some(s=>s[0]===x))]};
const lpSecE=n=>(LP_SH.find(x=>x[0]===n)||['','📁'])[1]+' '+n;
const lpName=p=>p.title;
function lpSub(path){PREFS.subs=PREFS.subs||{};const k=LP_LIB+'|'+LP_CRS,SL=PREFS.subs[k]=PREFS.subs[k]||[];if(!SL.includes(path)){SL.push(path);return true}return false}
const lpEpLbl=(p,e)=>e.t?e.n+'. '+e.t:(p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n;
const lpSeries=p=>p.lp.kind==='live'||lpTot(p)>1;
const lpNoteTopic=(p,e)=>lpSeries(p)?p.topic+' > '+lpEpLbl(p,e).replace(/>/g,'›'):p.topic;
function lpRetopic(p){lpNotes(p.id).forEach(x=>{const e=lpEps(p).find(y=>+y.n===+x.lp.ep);x.notebook=LP_CRS;x.field=LP_LIB;x.topic=e?lpNoteTopic(p,e):p.topic})}
const lpProgs=()=>S.items.filter(i=>i.lp&&i.lp.k==='prog');
const lpGet=id=>S.items.find(i=>i.id===id&&i.lp&&i.lp.k==='prog');
/* v2.50: صورة غلاف البرنامج: من الرابط تلقائياً، أو ترفعها بنفسك */
function lpCovImg(c){c=String(c||'');if(!c)return '';return /^https?:\/\//.test(c)?`<img src="${esc(c)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<img data-sp="${esc(c)}" alt="" loading="lazy">`}
const lpNotes=(pid,n)=>S.items.filter(i=>i.lp&&i.lp.k==='note'&&i.lp.pid===pid&&(n==null||+i.lp.ep===+n)).sort((a,b)=>(+a.lp.ep-+b.lp.ep)||((a.lp.at||0)-(b.lp.at||0))||(a.created-b.created));
const lpEps=p=>(p.lp.eps=p.lp.eps||[]);
const lpDone=p=>lpEps(p).filter(e=>e.st==='done').length;
const lpTot=p=>Math.max(lpEps(p).length,+p.lp.tot||0);
function lpT(s){s=Math.max(0,Math.round(+s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
function lpParseT(v){v=String(v||'').trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!v)return 0;if(/^\d+$/.test(v))return +v*60;const p=v.split(/[:：.]/).map(Number);return p.reduce((a,b)=>a*60+(b||0),0)}
const lpYtId=u=>{const m=String(u||'').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);return m?m[1]:''};
const lpYtList=u=>{const m=String(u||'').match(/[?&]list=([\w-]{10,64})/);return m?m[1]:''};
const lpIsFeed=u=>/(\.xml|\/feed|\/rss|rss\.|feeds\.|anchor\.fm\/s\/|\/podcast)/i.test(String(u||''))&&!lpYtId(u);
function lpSrcOf(u){return lpDrvFolder(u)?'drv':lpYtId(u)||lpYtList(u)?'yt':lpIsFeed(u)?'pod':u?'web':''}
function lpIcon(p){return p.lp.kind==='live'?'🔴':p.lp.src==='pod'?'🎧':p.lp.src==='yt'?'▶️':'🎓'}
async function lpApi(op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch('/api/lp',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify(Object.assign({op},body))});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'جلب قائمة يوتيوب يحتاج مفتاح YT_API_KEY في Vercel. الصق العناوين بدلاً منه.':(j.error||('HTTP '+r.status)));return j}
function lpLastStop(){let best=null;lpProgs().forEach(p=>lpEps(p).forEach(e=>{if(e.st==='stop'&&(!best||(e.dt||0)>(best.e.dt||0)))best={p,e}}));return best}
function lpNextEp(p){return lpEps(p).find(e=>e.st==='stop')||lpEps(p).find(e=>e.st!=='done')||null}
/* ——— الواجهة: القائمة ——— */
function lpResumeCard(){const R=lpLastStop();if(!R)return '';return `<button class="card lpres" data-act="lp_ep" data-id="${R.p.id}" data-n="${R.e.n}"><span class="lpri">▶️</span><span class="lprt"><small>تابع من حيث توقفت</small><b>${esc(R.p.title)} · ${esc(R.e.t||('المحاضرة '+R.e.n))}</b><small>توقفت عند <bdi dir="ltr">${lpT(R.e.at)}</bdi>${R.e.d?' من <bdi dir="ltr">'+lpT(R.e.d)+'</bdi>':''}</small></span><span class="btn">استأنف</span></button>`}
function lpCard(p){const L=p.lp,tot=lpTot(p),dn=lpDone(p),pc=tot?Math.round(dn*100/tot):0;
 const sub=L.kind==='live'?`حيّ${(L.live&&L.live.wd&&L.live.wd.length)?' · '+L.live.wd.map(d=>LP_WD[d]).join('، ')+(L.live.hm?' '+L.live.hm:''):''} · ${lpEps(p).length} حلقة حضرتها`:`${L.src==='pod'?'سلسلة بودكاست':'دورة مسجّلة'}${L.src==='yt'?' · يوتيوب':L.src==='drv'?' · درايف':''} · ${dn} من ${tot||'؟'}${tot&&dn>=tot?' · مكتملة ✓':''}`;
 return `<div class="card lpc ${L.kind==='live'?'lplive':''}"><button class="lpcb" data-act="lp_open" data-id="${p.id}">${L.cov?`<span class="lpi lpcov">${lpCovImg(L.cov)}</span>`:`<span class="lpi">${lpIcon(p)}</span>`}<span class="lpct"><b>${esc(p.title)}${L.nw&&L.nw.c?` <i class="lpnew">🆕 ${L.nw.c}</i>`:''}</b><small>${esc(sub)}</small>${lpSecsOf(p).length>1?`<small class="lpsx">${lpSecsOf(p).slice(1).map(n=>esc(lpSecE(n))).join(' · ')}</small>`:''}${L.kind!=='live'&&tot?`<i class="grtb"><i style="width:${pc}%"></i></i>`:''}</span></button><button type="button" class="ib lpmcb" data-act="lpm_new" data-id="${p.id}" title="تلخيص ذكي" aria-label="تلخيص ذكي: صورة أو ملف أو صوت">📎</button>${L.kind==='live'?`<button class="btn g lpadd" data-act="lp_today" data-id="${p.id}">＋ حلقة اليوم</button>`:''}</div>`}
function lpList(){const AL0=lpProgs(),AL=AL0.filter(p=>!trkOf(p)),P=AL.filter(p=>!lpFin(p)),f=S.lpSh||'',FN=AL.filter(p=>lpFin(p)&&(!f||lpSecsOf(p).includes(f)));
 const cnt=n=>P.filter(p=>lpSecsOf(p).includes(n)).length;
 const chips=`<div class="lpchips"><label class="lpshw"><span class="muted">التخصص</span><select id="lp_shs" class="f lpshs" aria-label="اختر التخصص"><option value="" ${!f?'selected':''}>📚 الكل (${P.length})</option>${LP_SH.map(([n,e])=>`<option value="${n}" ${f===n?'selected':''}>${e} ${n} (${cnt(n)})</option>`).join('')}</select></label></div>`;
 const groups=LP_SH.filter(([n])=>!f||f===n).map(([n,e])=>{const L=P.filter(p=>f?lpSecsOf(p).includes(n):lpSecOf(p)===n).sort(lpOrdFn);return L.length?`<div class="lpgh">${e} ${n} <small>· ${L.length}</small></div>${L.map(lpCard).join('')}`:''}).join('');
 return `<div class="row lphd"><p class="muted" style="flex:1;margin:0">دوراتك وسلاسلك وبرامجك الحية، وأين توقفت في كل منها. والبيانات كلها في مكتبة «${LP_LIB}» ← ${LP_CRS}.</p><span class="lpadb"><button class="btn" data-act="lpx_add">＋ إضافة</button></span></div>
 ${lpResumeCard()}${AL0.length||trkAll().length?chips+(groups||`<p class="muted lpnone">لا برامج جارية ${f?'في هذا التخصص':'الآن'}.</p>`):`<div class="card lpemp"><b>لا برامج بعد</b><small class="muted">أضف دورة مسجّلة، أو سلسلة بودكاست، أو درساً حياً أسبوعياً. تختار له تخصصاً من الستة، فيُنشأ له مجلد في «${LP_LIB} ← ${LP_CRS} ← التخصص».</small><button class="btn w" data-act="lp_new">＋ أضف برنامجك الأول</button></div>`}${lpFinCard(FN)}`}
/* ——— صفحة البرنامج ——— */
function lpPage(p){const L=p.lp,E=lpEps(p),tot=lpTot(p),dn=lpDone(p),pc=tot?Math.round(dn*100/tot):0,nx=lpNextEp(p),N=lpNotes(p.id);
 const fold=typeof lpFoldOn==='function'&&lpFoldOn(p)&&E.length>3,cur=nx||E[E.length-1];
 const rows=(fold?E.filter(e=>(cur&&+e.n===+cur.n)||e.nw):E).map(e=>{const k=lpPtCount(p.id,e.n);return avRow(p,e,`<button class="lpep" data-act="lp_ep" data-id="${p.id}" data-n="${e.n}"><span class="lpst ${e.st==='done'?'d':e.st==='stop'?'p':''}">${e.st==='done'?'✓':e.st==='stop'?'⏸':e.n}</span><span class="lpet"><b>${esc(e.t||((L.kind==='live'?'حلقة ':'المحاضرة ')+e.n))}${e.nw?' <i class="lpnew">جديدة</i>':''}</b>${avTag(p,e)}${e.st==='stop'?`<small>توقفت عند <bdi dir="ltr">${lpT(e.at)}</bdi>${e.nt?' · '+esc(e.nt):''}</small>`:e.dt&&L.kind==='live'?`<small>${esc(ymdAr(new Date(e.dt)))}</small>`:''}</span>${k?`<small class="lptag">${k} ${k===1?'نقطة':k===2?'نقطتان':'نقاط'}</small>`:''}</button>`)}).join('');
 return `<div class="card"><small class="muted">🎓 ${esc(LP_LIB)} ← ${esc(LP_CRS)} ← ${esc(String(p.topic||'').replace(/ > /g,' ← '))} · ${L.kind==='live'?'برنامج حيّ':L.src==='pod'?'سلسلة بودكاست':'دورة مسجّلة'}${lpSecsOf(p).length>1?' · وأيضاً: '+lpSecsOf(p).slice(1).map(esc).join('، '):''}</small>
  ${L.kind!=='live'?`<div class="lpbig"><b>${dn} من ${tot||'؟'}</b> <small class="muted">${L.kind==='live'?'حلقة':'محاضرة'} · ${lpStats(p).pts} نقطة مدوّنة في المكتبة</small></div>${tot?`<i class="grtb"><i style="width:${pc}%"></i></i>`:''}`:`<div class="lpbig"><b>${E.length}</b> <small class="muted">حلقة حضرتها · ${lpStats(p).pts} نقطة مدوّنة</small></div>${L.live&&L.live.wd&&L.live.wd.length?`<small class="muted">🔔 ${L.live.wd.map(d=>LP_WD[d]).join('، ')} ${esc(L.live.hm||'')}${L.live.rem?' · بإشعار قبل ربع ساعة':''}</small>`:''}`}
  ${L.kind==='live'?`<button class="btn w" data-act="lp_today" data-id="${p.id}">＋ حلقة اليوم</button>`:nx?`<button class="btn w" data-act="lp_ep" data-id="${p.id}" data-n="${nx.n}">▶ ${nx.st==='stop'?'استأنف '+esc(nx.t||('المحاضرة '+nx.n))+' عند '+lpT(nx.at):'ابدأ '+esc(nx.t||('المحاضرة '+nx.n))}</button>`:''}</div>
 <div class="card lpeps">${E.length&&typeof lpEpsHead==='function'?lpEpsHead(p,fold):''}${avHas(p)?avTabs():''}${rows||'<small class="muted">لا حلقات بعد. أضفها من «✏️ عدّل البرنامج».</small>'}${E.length>3&&typeof lpEpsHead==='function'?`<button type="button" class="lnk lpfoldb" data-act="lp_fold" data-id="${p.id}">${fold?'▾ اعرض كل الحلقات ('+E.length+')':'▴ اطوِ القائمة إلى الحلقة الحالية'}</button>`:''}</div>
 ${lpDocsHTML(p)}${lpMatsHTML(p)}
 <div class="row lpacts"><button class="btn g" data-act="lp_psum" data-id="${p.id}">✨ ملخص البرنامج</button><button class="btn g" data-act="cvr_open" data-id="${p.id}">🖼 الغلاف</button><button class="btn g" data-act="lp_lib" data-id="${p.id}">📂 في المكتبة</button><button class="btn g" data-act="lp_edit" data-id="${p.id}">✏️ عدّل</button></div>
 ${L.kind!=='live'&&lpDrvFolder(L.url)?`<small class="muted lpchk">مقاطعه في مجلد بدرايف · <a class="lnk" data-act="lp_chk" data-id="${p.id}">↻ ابحث عن مقاطع جديدة</a> · <a class="lnk" href="${esc(L.url)}" target="_blank" rel="noopener">افتح المجلد</a></small>`:''}
 ${L.kind!=='live'&&(lpYtList(L.url||'')||lpIsFeed(L.url||'')||L.feed)?`<small class="muted lpchk">${L.chk?'آخر تحقق من الحلقات الجديدة '+esc(relT(L.chk)):'يتحقق التطبيق من الحلقات الجديدة مرة كل يوم'} · <a class="lnk" data-act="lp_chk" data-id="${p.id}">↻ تحقّق الآن</a></small>`:''}
 ${lpDocsLnk(p)}
 ${(S.lpSum&&S.lpSum.pid===p.id&&S.lpSum.ep==null)?lpSumCard(S.lpSum):''}`}
function vLpSec(){if(S.lpId){const p=lpGet(S.lpId);if(p)return `<div class="sthd"><button class="ib" data-act="lp_back">${ic('chev')}</button><h2>${lpIcon(p)} ${esc(p.title)}</h2></div>${p.lp.cov?`<div class="lpban">${lpCovImg(p.lp.cov)}</div>`:''}${p.lp.nw&&p.lp.nw.c?`<div class="card lpnwb"><span>🆕 ${p.lp.nw.c===1?'حلقة جديدة':p.lp.nw.c===2?'حلقتان جديدتان':p.lp.nw.c+' حلقات جديدة'} أُضيفت ${esc(relT(p.lp.nw.at))}</span><button class="lnk" data-act="lp_nwok" data-id="${p.id}">حسناً</button></div>`:''}${lpPage(p)}`;S.lpId=null}
 return `<div class="sthd"><button class="ib" data-act="ln_sec" data-p="">${ic('chev')}</button><h2>📚 برامجي التعليمية</h2></div>${lpList()}`}

/* v2.50: «ملخص الحلقة» فائدة واحدة متكاملة في مجلد الحلقة (طلب يحيى): نقاطك بأوقاتها، وملخصات الذكاء، والفوائد المستخرجة.
   ولا تصير نقطة فائدةً مستقلة إلا إذا اخترتها بزر «↗» بجانبها، فتُصنَّف في مكتبتها وتبقى في الملخص مربوطة بأصلها. */
function lpCovSet(c,auto){if(!S.lpF)return;if(auto&&S.lpF.cov&&!/^https?:/.test(S.lpF.cov))return;S.lpF.cov=c||'';const v=$('#lp_covp');if(v){v.innerHTML=lpCovImg(S.lpF.cov)||'<i>🖼</i>';hydrate(v)}const r=$('#lp_covrm');if(r)r.style.display=S.lpF.cov?'':'none'}
async function lpCovUpload(f){if(!sb||!user){toast('سجّل الدخول أولاً');return}toast('⬆ يرفع الصورة…');try{const b=typeof compressImg==='function'?await compressImg(f):f;const path=`${user.id}/lp/cov-${uid()}.jpg`;
 const {error}=await sb.storage.from('media').upload(path,b,{contentType:b.type||'image/jpeg',upsert:false});if(error)throw new Error(error.message);lpCovSet(path,0);toast('✓ رُفعت صورة الغلاف. احفظ البرنامج لتثبيتها')}catch(e){toast('تعذّر رفع الصورة: '+(e.message||e))}}
const lpPN=(pid,n)=>lpNotes(pid,n).find(x=>x.lp.pn)||null;
const lpEt=(p,e)=>e.t||((p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n);
/* مادة التلخيص: القصير نقاط، والطويل نص كامل (الخادم يقص النقطة عند 600 حرف) */
const lpSumIn=(pts,tx)=>({pts:pts.filter(x=>x.length<=600),tx:[tx].concat(pts.filter(x=>x.length>600)).filter(Boolean).join('\n\n———\n\n')});
const lpSumOk=r=>{if(!r||!(String(r.sum||'').trim()||(r.pts||[]).length))throw new Error('لم يصل الملخص كاملاً. أعد المحاولة');return r};
function lpPNtext(x){const L=x.lp,out=[];(L.ai||[]).filter(a=>String(a.t||'').trim()).forEach(a=>out.push((a.h?'✨ '+a.h+'\n':'')+String(a.t||'')));
 if((L.fws||[]).length)out.push('💡 الفوائد\n'+L.fws.map(f=>'• '+(f.t?f.t+': ':'')+f.x).join('\n'));
 if((L.pts||[]).length)out.push('📝 نقاطي\n'+L.pts.map(q=>(q.at!=null?'['+lpT(q.at)+'] ':'• ')+q.x).join('\n'));return out.join('\n\n')}
function lpPNsync(p,e,x){x.text=lpPNtext(x);x.title='ملخص الحلقة: '+lpEt(p,e);x.topic=lpNoteTopic(p,e);x.field=LP_LIB;x.notebook=LP_CRS;x.source=p.title+' — '+lpEt(p,e)}
function lpPNget(p,e){let x=lpPN(p.id,e.n);if(!x){x=fix({text:'',title:'ملخص الحلقة: '+lpEt(p,e),type:'محاضرة',degree:'تلخيص',field:LP_LIB,notebook:LP_CRS,topic:lpNoteTopic(p,e),source:p.title+' — '+lpEt(p,e),icon:'📒',lp:{k:'note',pid:p.id,ep:e.n,at:null,pn:1,pts:[],ai:[],fws:[]}});S.items.unshift(x)}
 x.lp.pts=x.lp.pts||[];x.lp.ai=x.lp.ai||[];x.lp.fws=x.lp.fws||[];return x}
const lpPtSort=A2=>A2.map((q,i)=>({q,i})).sort((a,b)=>((a.q.at==null?1e9:a.q.at)-(b.q.at==null?1e9:b.q.at))||a.i-b.i).map(o=>o.q);
function lpPNmerge(p,e){const old=lpNotes(p.id,e.n).filter(x=>!x.lp.pn&&!x.lp.tx&&!x.lp.mat);if(!old.length)return false;const x=lpPNget(p,e);
 old.sort((a,b)=>a.created-b.created).forEach(o=>{const fw=(o.links||[]).find(l=>l!==x.id)||((S.items.find(i=>i.id!==o.id&&i.field!==LP_LIB&&(i.links||[]).includes(o.id))||{}).id)||'';
  if(o.lp.sum)x.lp.ai.push({h:String(o.title||'').split(':')[0].trim()||'الملخص',t:String(o.text||'')});else if(o.lp.fw)x.lp.fws.push({t:String(o.title||''),x:String(o.text||''),fw});else x.lp.pts.push({x:String(o.text||''),at:o.lp.at,fw});
  x.links=[...new Set((x.links||[]).concat((o.links||[]).filter(l=>l!==x.id)))]});
 const ids=new Set(old.map(o=>o.id));S.items.forEach(i=>{if(i.links&&i.links.some(l=>ids.has(l)))i.links=[...new Set(i.links.map(l=>ids.has(l)?x.id:l))].filter(l=>l!==i.id)});
 S.items=S.items.filter(i=>!ids.has(i.id));x.lp.pts=lpPtSort(x.lp.pts);lpPNsync(p,e,x);return true}
function lpPtsAll(pid,n){const x=lpPN(pid,n);return ((x&&x.lp.pts)||[]).map(q=>q.x).concat(lpNotes(pid,n).filter(y=>!y.lp.pn&&!y.lp.sum&&!y.lp.tx&&!y.lp.fw).map(y=>y.text))}
function lpPtCount(pid,n){const x=lpPN(pid,n);return ((x&&x.lp.pts)||[]).length+lpNotes(pid,n).filter(y=>!y.lp.pn&&!y.lp.sum&&!y.lp.tx&&!y.lp.fw&&!y.lp.mat).length}

/* v2.50: منهج دورة من أي منصة: لصقاً، أو من رابط صفحتها العامة، أو من صور الشاشة */
function lpCurApply(j,where){const m=$('#lp_fmsg');const A2=(j&&j.items)||[],I=A2.filter(x=>x.kind!=='quiz').length?A2.filter(x=>x.kind!=='quiz'):A2;
 if(!I.length){m.textContent='لم أجد دروساً '+where+'.';return false}
 const ms=new Set(I.map(x=>x.m).filter(Boolean)),F=I.map(x=>({t:(ms.size>1&&x.m?x.m+' — ':'')+x.t,u:'',d:(+x.d||0)*60}));S.lpFetched=F;lpTsWrite(F);
 const t=$('#lp_t');if(t&&!t.value.trim()&&j.name)t.value=j.name+(j.au?' - '+j.au:'');const mins=I.reduce((a,x)=>a+(+x.d||0),0);
 const ar=(n,a1,a2,a3,a4)=>n===1?a1:n===2?a2:n<=10?n+' '+a3:n+' '+a4;
 m.textContent='✓ رُتّب '+ar(F.length,'درس واحد','درسان','دروس','درساً')+(ms.size>1?' في '+ar(ms.size,'وحدة','وحدتين','وحدات','وحدة'):'')+(mins?' · نحو '+lpH(mins*60):'')+'. راجعها ثم احفظ.';return true}
async function lpCurPage(u){const m=$('#lp_fmsg');if(!S.aiOn){m.textContent='الذكاء غير متاح الآن';return}m.textContent='🌐 يقرأ صفحة الدورة…';
 let pg=null;try{pg=await lpApi('page',{url:u})}catch(e){m.textContent='تعذّر فتح الصفحة: '+(e.message||e)+'. انسخ المنهج والصقه، أو ارفع صور الشاشة.';return}
 if(pg.cov)lpCovSet(pg.cov,1);const t=$('#lp_t');if(t&&!t.value.trim()&&pg.title)t.value=pg.title;
 if(!pg.text||(pg.n||0)<200){m.textContent='الصفحة لا تُظهر محتواها للزوار (قد تحتاج تسجيل الدخول). انسخ المنهج والصقه، أو ارفع صور الشاشة.';return}
 m.textContent='✨ يستخرج الدروس من الصفحة…';
 try{const ok=lpCurApply(await aiJ('lpcur',{text:pg.text}),'في الصفحة');if(!ok)m.textContent='لم يظهر منهج الدورة في الصفحة للزوار. انسخ المنهج والصقه، أو ارفع صور الشاشة من داخل حسابك.'}catch(e){m.textContent='تعذّر الاستخراج: '+(e.message||e)}}
async function lpImgB64(f){try{const b=await createImageBitmap(f);const k=Math.min(1,1500/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}catch(e){return ''}}
async function lpCurImgs(files){const m=$('#lp_fmsg');files=[...files].filter(f=>/^image\//.test(f.type)||/\.(heic|png|jpe?g|webp)$/i.test(f.name)).slice(0,12);if(!files.length)return;
 if(!S.aiOn){m.textContent='الذكاء غير متاح الآن';return}m.textContent='📷 يجهّز '+files.length+' صورة…';
 const D=[];for(const f of files){const d=await lpImgB64(f);if(d)D.push(d)}if(!D.length){m.textContent='تعذّر قراءة الصور';return}
 const all={name:'',au:'',items:[]};try{for(let k=0;k<D.length;k+=3){m.textContent='✨ يقرأ الدروس من الصور '+(k+1)+'–'+Math.min(k+3,D.length)+' من '+D.length+'…';
  const j=await aiJ('lpcurimg',{imgs:D.slice(k,k+3)});all.name=all.name||j.name||'';all.au=all.au||j.au||'';const seen=new Set(all.items.map(x=>x.t));(j.items||[]).forEach(x=>{if(!seen.has(x.t)){all.items.push(x);seen.add(x.t)}})}
  lpCurApply(all,'في الصور')}catch(e){m.textContent='تعذّر الاستخراج: '+(e.message||e)}}

/* v2.50: إلغاء المكرر في قوائم التشغيل (المقطع نفسه، أو الملف الصوتي نفسه، أو العنوان نفسه بعد تنقيته) */
const lpVidKey=u=>{const id=lpYtId(u);return id?'v:'+id:''};
const lpTnorm=t=>lpDig(String(t||'')).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/#\S+/g,'').replace(/[^\p{L}\p{N}]+/gu,'').toLowerCase();
function lpEpKeys(x){const K=[];const gd=lpDrvFile(x.u);if(gd)return ['d:'+gd].concat(x.ua?['d:'+lpDrvFile(x.ua)]:[]);const v=lpVidKey(x.u);if(v)K.push(v);if(x.au)K.push('a:'+x.au);if(x.g)K.push('g:'+x.g);const t=lpTnorm(x.t);if(t.length>3)K.push('t:'+t);return K}
function lpDedupe(L){const seen=new Set(),out=[];let rm=0;L.forEach(x=>{const K=lpEpKeys(x);if(K.length&&K.some(k=>seen.has(k))){rm++;return}K.forEach(k=>seen.add(k));out.push(x)});return {L:out,rm}}
/* v2.50: تحقّق يومي من الحلقات الجديدة في البرامج المرتبطة بقائمة يوتيوب أو خلاصة بودكاست (اختيار يحيى: تلقائياً مع تنبيه) */
let LPCHK=0;
async function lpFetchList(p){const u=p.lp.url||'';if(lpYtList(u)){const j=await lpApi('ytpl',{list:lpYtList(u)});return (j.items||[]).map(x=>({t:x.t,u:'https://youtu.be/'+x.id,pd:x.pd||''}))}
 if(lpIsFeed(u)||p.lp.feed){const j=await lpApi('rss',{url:p.lp.feed||u});return (j.items||[]).map(x=>({t:x.t,au:x.au,g:x.g,d:x.d,pd:x.pd||''}))}return null}
async function lpCheckNew(p,force){if(!p||p.lp.kind==='live'||!sb||!user)return 0;if(!force&&p.lp.chk&&Date.now()-p.lp.chk<20*3600e3)return 0;
 let F=null;try{F=await lpFetchList(p)}catch(e){return 0}p.lp.chk=Date.now();if(!F){save();return 0}
 F=lpDedupe(F).L;const have=new Set();lpEps(p).forEach(e=>lpEpKeys(e).forEach(k=>have.add(k)));
 let nw=F.filter(x=>!lpEpKeys(x).some(k=>have.has(k)));if(!nw.length){save();return 0}
 const nums=nw.map(x=>lpEpNum(x.t));if(nums.filter(n=>n!=null).length>=2)nw=lpSortByNum(nw);else if(nw.some(x=>x.pd))nw=nw.slice().sort((a,b)=>(Date.parse(a.pd)||0)-(Date.parse(b.pd)||0));
 let mx=Math.max(0,...lpEps(p).map(e=>+e.n||0));const E=p.lp.eps=lpEps(p);nw.forEach(x=>{E.push({n:++mx,t:x.t||'',u:x.u||'',au:x.au||'',g:x.g||'',d:x.d||0,pd:x.pd||'',nw:Date.now()})});
 p.lp.nw={c:(p.lp.nw&&p.lp.nw.c||0)+nw.length,at:Date.now()};let ch=false;if(lpSeries(p))nw.forEach((x,i)=>{const e=E[E.length-nw.length+i];ch=lpSub(lpNoteTopic(p,e))||ch});if(ch)prefsSave();save();return nw.length}
async function lpAutoCheck(force){if(LPCHK||typeof PULLED==='undefined'||!PULLED||!sb||!user)return;LPCHK=1;let tot=0,who=[];
 try{for(const p of lpProgs()){if(p.lp.kind==='live'||!(lpYtList(p.lp.url||'')||lpIsFeed(p.lp.url||'')||p.lp.feed))continue;const n=await lpCheckNew(p,force);if(n){tot+=n;who.push(p.title)}}}finally{LPCHK=0}
 if(tot){toast('🆕 '+(tot===1?'حلقة جديدة':tot===2?'حلقتان جديدتان':tot+' حلقات جديدة')+' في «'+who.slice(0,2).join('» و«')+'»'+(who.length>2?' وغيرها':''));if(S.tab==='learn'||S.tab==='home')render()}return tot}
setTimeout(()=>lpAutoCheck(),9000);setInterval(()=>{if(document.visibilityState==='visible')lpAutoCheck()},30*60e3);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(()=>lpAutoCheck(),4000)});
/* ——— صفحة المحاضرة ——— */
let LPP=null;
function lpYtReady(cb){if(window.YT&&YT.Player)return cb();(window._lpq=window._lpq||[]).push(cb);if(!document.getElementById('yt_api')){const s=document.createElement('script');s.id='yt_api';s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);const o=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=function(){try{o&&o()}catch(e){}(window._lpq||[]).splice(0).forEach(f=>{try{f()}catch(e){}})}}}
function lpPos(){try{if(LPP&&LPP.kind==='yt'&&LPP.p&&LPP.p.getCurrentTime)return LPP.p.getCurrentTime();if(LPP&&LPP.kind==='au'){const a=$('#lp_au');if(a)return a.currentTime}}catch(e){}return null}
function lpDur(){try{if(LPP&&LPP.kind==='yt'&&LPP.p&&LPP.p.getDuration)return LPP.p.getDuration();if(LPP&&LPP.kind==='au'){const a=$('#lp_au');if(a&&isFinite(a.duration))return a.duration}}catch(e){}return 0}
function lpSeek(s){try{if(LPP&&LPP.kind==='yt'&&LPP.p&&LPP.p.seekTo){LPP.p.seekTo(s,true);LPP.p.playVideo&&LPP.p.playVideo();return}if(LPP&&LPP.kind==='au'){const a=$('#lp_au');if(a){a.currentTime=s;a.play().catch(()=>{})}}}catch(e){}}
function lpAutoPos(pid,n){const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n);if(!e)return;const s=lpPos(),d=lpDur();if(s==null||s<5)return;if(e.st==='done')return;e.at=Math.round(s);if(d)e.d=Math.round(d);e.st='stop';e.dt=Date.now();p.lp.last={n:e.n,at:e.at,t:Date.now()};save()}
function sheetLpEp(pid,n){const p=lpGet(pid);if(!p)return;const e=lpEps(p).find(x=>+x.n===+n);if(!e)return;if(e.nw){delete e.nw;if(p.lp.nw){p.lp.nw.c=Math.max(0,(p.lp.nw.c||1)-1);if(!p.lp.nw.c)delete p.lp.nw}save()}if(lpPNmerge(p,e))save();const PN=lpPN(pid,n),PT=(PN&&PN.lp.pts)||[];const L=p.lp,eu=avU(e),gd=lpDrvFile(eu),u=eu||(L.src==='yt'&&lpYtId(L.url)&&lpEps(p).length===1?L.url:''),yt=lpYtId(u),N=lpNotes(pid,n);
 const pl=yt?`<div class="lpvid"><div id="lp_pl"></div></div>`:gd?`<div class="lpdv" id="lp_dv"></div>`:e.au?`<audio id="lp_au" class="lpau" controls preload="metadata" src="${esc(e.au)}"></audio>`:u?`<a class="btn g w" href="${esc(u)}" target="_blank" rel="noopener">↗ افتح المحاضرة${e.at?' (توقفت عند '+lpT(e.at)+')':''}</a>`:`<div class="lpnol"><small class="muted">لا رابط لهذه المحاضرة. أضفه ليُشغَّل هنا ويُستأنف من موضع التوقف.</small><div class="row" style="gap:6px"><input id="lp_u" class="f" placeholder="رابط يوتيوب أو صفحة المحاضرة" dir="ltr"><button class="btn g" data-act="lp_seturl" data-id="${pid}" data-n="${n}">حفظ</button></div></div>`;
 const live=!yt&&!e.au&&!gd;
 openSheet(`<div class="hd"><h2>${esc(e.t||((L.kind==='live'?'حلقة ':'المحاضرة ')+e.n))}</h2><button class="ib" data-act="lp_close" data-id="${pid}" data-n="${n}">${ic('x')}</button></div>
 <small class="muted">${lpIcon(p)} ${esc(p.title)}${e.st==='done'?' · ✓ أتممتها':e.st==='stop'?' · ⏸ توقفت عند '+lpT(e.at):''}</small>
 ${e.ua?avTabs(`data-id="${pid}" data-n="${n}"`):''}${pl}
 <div class="row lpstb"><button class="btn ${e.st==='done'?'g':''}" data-act="lp_done" data-id="${pid}" data-n="${n}">${e.st==='done'?'↺ لم أُتمّها':'✓ أتممتها'}</button><button class="btn g" data-act="lp_stop" data-id="${pid}" data-n="${n}">⏸ توقفت هنا</button></div>
 ${live?`<div class="row lpman"><label class="muted">موضع التوقف</label><input id="lp_at" class="f" dir="ltr" placeholder="23:40" value="${e.at?lpT(e.at):''}"></div>`:''}
 <input id="lp_nt" class="f" placeholder="ملاحظة قصيرة عن موضع التوقف (اختيارية)" value="${esc(e.nt||'')}">
 ${dcEpHTML(p,e)}
 <div class="card lpnotes"><div class="grct"><b>📝 أهم النقاط</b><small class="muted">تُجمع في «ملخص الحلقة» فائدةً واحدة في مجلدها بالمكتبة</small></div>
  ${PT.map((q,i)=>`<div class="lpnote">${q.at!=null?`<button class="lptm" data-act="lp_seek" data-s="${q.at}"><bdi dir="ltr">${lpT(q.at)}</bdi></button>`:''}<span>${esc(q.x)}${q.fw?' <small class="lpfw">💡 فائدة مستقلة</small>':''}</span><button class="ib lpx1" data-act="lp_px" data-id="${pid}" data-n="${n}" data-i="${i}" title="اجعلها فائدة مستقلة" aria-label="اجعلها فائدة مستقلة">↗</button><button class="ib" data-act="lp_pdel" data-id="${pid}" data-n="${n}" data-i="${i}" aria-label="احذف">${ic('x')}</button></div>`).join('')||'<small class="muted">لم تدوّن نقطة بعد.</small>'}
  ${PN?`<div class="row lppn"><button type="button" class="btn g" data-act="lp_pnopen" data-id="${PN.id}">📒 افتح ملخص الحلقة</button><button type="button" class="btn g" data-act="lp_x" data-id="${pid}" data-n="${n}">↗ فوائد مستقلة</button></div>`:''}<textarea id="lp_pt" class="f" rows="2" placeholder="اكتب نقطة… وتُضاف إلى ملخص الحلقة بدقيقتها"></textarea>
  <div class="row" style="gap:6px"><button class="btn g" data-act="lp_tm">⏱ الوقت الحالي</button><span style="flex:1"></span><button class="btn" data-act="lp_padd" data-id="${pid}" data-n="${n}">＋ احفظ النقطة</button></div></div>
 <div class="card"><b>✨ الذكاء</b><div class="row lpai"><button class="btn" data-act="lpm_new" data-id="${pid}" data-n="${n}">📎 صورة أو ملف أو مقطع</button><button class="btn g" data-act="lp_sum" data-id="${pid}" data-n="${n}">لخّص نقاطي</button><button class="btn g" data-act="lp_txo">لخّص من نص مفرّغ</button>${e.au&&L.feed?`<button class="btn g" data-act="lp_mpick" data-id="${pid}" data-n="${n}" data-w="feed">🎙 فرّغ الحلقة ولخّصها</button>`:''}<button class="btn g" data-act="lp_mpick" data-id="${pid}" data-n="${n}" data-w="file">🎧 أرفق ملفاً صوتياً</button>${lpTxOf(pid,n)?`<button class="btn g" data-act="lp_mpick" data-id="${pid}" data-n="${n}" data-w="saved">📄 من النص المفرّغ المحفوظ</button>`:''}</div>
  ${S.lpPick&&S.lpPick.pid===pid&&+S.lpPick.n===+n?`<div class="lpmodes"><small class="muted">${S.lpPick.w==='saved'?'ماذا تريد من النص المحفوظ؟':'اختر نوع الناتج قبل التفريغ، كما في «المحاضرات»'}</small>${Object.entries(LC_MODE).filter(([k])=>S.lpPick.w!=='saved'||k!=='raw').map(([k,v])=>`<button class="lpmode" data-act="lp_mgo" data-id="${pid}" data-n="${n}" data-m="${k}"><span>${v[0]}</span><span><b>${esc(v[1])}</b><small>${esc(v[2])}</small></span></button>`).join('')}</div>`:''}<input type="file" id="lp_af" accept="audio/*,video/*,.m4a,.mp3,.wav,.aac,.ogg,.opus,.mp4" style="display:none">
  <div id="lp_txw" style="display:none"><textarea id="lp_tx" class="f" rows="4" placeholder="الصق نص المحاضرة المفرّغ هنا"></textarea><button class="btn g w" data-act="lp_sum" data-id="${pid}" data-n="${n}" data-tx="1">لخّص النص</button></div>
  ${yt?'<small class="muted">لا يمكن سحب صوت يوتيوب لتفريغه؛ الصق النص المفرّغ، أو أرفق ملفها الصوتي إن كان عندك.</small>':''}
  ${(S.lpSum&&S.lpSum.pid===pid&&+S.lpSum.ep===+n)?lpSumCard(S.lpSum):''}</div>
 <button type="button" class="lnk" data-act="lp_epedit" data-id="${pid}" data-n="${n}">✏️ عنوان المحاضرة ورابطها</button>`);
 LPP=null;const LP_AG=!!S.lpAutoGo;S.lpAutoGo=0;
 if(yt){lpYtReady(()=>{const el=document.getElementById('lp_pl');if(!el)return;LPP={kind:'yt',pid,n,p:new YT.Player('lp_pl',{videoId:yt,playerVars:{start:Math.max(0,Math.floor((e.st==='done'?0:e.at)||0)),playsinline:1,rel:0,autoplay:LP_AG?1:0},events:{onReady:ev=>{if(LP_AG){try{ev.target.playVideo()}catch(x){}}},onStateChange:ev=>{if(ev.data===2)lpAutoPos(pid,n);if(ev.data===0&&typeof lpEnded==='function')lpEnded(pid,n)}}})}})}
 else if(gd)dvMount(p,e,gd,LP_AG);
 else if(e.au){const a=$('#lp_au');LPP={kind:'au',pid,n};if(a){a.addEventListener('loadedmetadata',()=>{if(e.at&&e.st!=='done')try{a.currentTime=e.at}catch(x){}},{once:true});a.addEventListener('pause',()=>{if(!a.ended)lpAutoPos(pid,n)});a.addEventListener('ended',()=>{if(typeof lpEnded==='function')lpEnded(pid,n)});if(LP_AG)a.play().catch(()=>{})}}}
function lpSumCard(R){if(R.busy)return `<div class="card lpsum"><small class="muted">✨ ${esc(R.msg||'يلخّص…')}</small></div>`;
 if(R.raw)return `<div class="card lpsum"><b>📄 تفريغ كامل</b><p>حُفظ النص المفرّغ فائدةً في مجلد الحلقة (${(R.raw||0).toLocaleString('ar')} حرفاً). اطلب منه ملخصاً متى شئت من «📄 من النص المفرّغ المحفوظ».</p></div>`;
 if(R.lec){const r=R.lec,F=r.fawaid||[];return `<div class="card lpsum"><b>${LC_MODE[R.mode][0]} ${esc(LC_MODE[R.mode][1])}</b><div class="lcsum">${mdView(String(r.summary||''))}</div>${F.length?`<small class="mesg">الفوائد المستخرجة (${F.length})</small>${F.map(f=>`<div class="lpnote"><span><b>${esc(f.t||'')}</b><br>${esc(f.x||'')}</span></div>`).join('')}`:''}<button class="btn w" data-act="lp_lecsave">💾 احفظ الملخص${F.length?' و'+F.length+' فوائد':''} في مجلد الحلقة</button></div>`}
 const r=R.r||{};
 return `<div class="card lpsum"><b>✨ الملخص</b>${r.sum?`<p>${esc(r.sum)}</p>`:''}${(r.pts||[]).length?`<ul>${r.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${(r.terms||[]).length?`<small class="mesg">المصطلحات</small>${r.terms.map(x=>`<div class="kv"><span>${esc(x.t)}</span><span>${esc(x.d)}</span></div>`).join('')}`:''}${(r.q||[]).length?`<small class="mesg">أسئلة مراجعة</small><ul>${r.q.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  <button class="btn w" data-act="lp_sumsave">💾 احفظ الملخص فائدةً في المكتبة</button></div>`}
/* ——— تسجيل البرنامج وتعديله ——— */
/* مجلد البرنامج في المكتبة واحد، فيُسأل عنه حين تتعدد التخصصات */
function lpMainRow(){const F=S.lpF;return F.shs.length<2?'':`<div class="lpmn"><small class="muted">الأساسي، وفيه مجلد البرنامج في المكتبة:</small><div class="lpchips">${F.shs.map(n=>`<button type="button" class="chip ${n===F.shs[0]?'on':''}" aria-pressed="${n===F.shs[0]}" data-act="lp_fmain" data-v="${n}">${lpSecE(n)}</button>`).join('')}</div></div>`}
function lpShPaint(){const F=S.lpF;F.sh=F.shs[0];document.querySelectorAll('#lp_shs .chip').forEach(b=>{const o=F.shs.includes(b.dataset.v);b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});const m=$('#lp_mn');if(m)m.innerHTML=lpMainRow()}
function sheetLpNew(id){lpEnsure();S.lpEdit=id||null;const p=id?lpGet(id):null,L=p?p.lp:{kind:'rec',live:{wd:[],hm:'',rem:true}},sh=p?lpSecOf(p):(S.lpSh||'نفسي');S.lpF={sh,shs:p?lpSecsOf(p):[sh],def:p?0:1,kind:L.kind||'rec',wd:((L.live||{}).wd||[]).slice(),cov:L.cov||''};
 openSheet(`<div class="hd"><h2>${p?'✏️ عدّل البرنامج':'＋ برنامج تعليمي'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card lpnm"><label class="l" for="lp_t">اسم البرنامج</label><input id="lp_t" class="f" value="${esc(p?p.title:'')}" placeholder="مثل: العلاج المعرفي السلوكي"></div>
 <label class="l">التخصص <small class="muted">(واحد أو أكثر)</small></label><div class="lpchips" id="lp_shs">${LP_SH.map(([n,e])=>`<button type="button" class="chip ${S.lpF.shs.includes(n)?'on':''}" aria-pressed="${S.lpF.shs.includes(n)}" data-act="lp_fsh" data-v="${n}">${e} ${n}</button>`).join('')}</div><div id="lp_mn">${lpMainRow()}</div>
 <label class="l">طبيعته</label><div class="lpchips" id="lp_kd"><button type="button" class="chip ${S.lpF.kind==='rec'?'on':''}" data-act="lp_fk" data-v="rec">🎓 مسجّل (دورة أو سلسلة)</button><button type="button" class="chip ${S.lpF.kind==='live'?'on':''}" data-act="lp_fk" data-v="live">🔴 حيّ (درس دوري)</button></div>
 <label class="l">الرابط (اختياري)</label><input id="lp_url" class="f" dir="ltr" value="${esc(p?(L.feed||L.url||''):'')}" placeholder="يوتيوب، أو بودكاست، أو صفحة الدورة">
 <label class="l">صورة الغلاف</label><div class="row lpcovf"><span class="lpcovp" id="lp_covp">${lpCovImg(S.lpF.cov)||'<i>🖼</i>'}</span><button type="button" class="btn g" data-act="lp_covup">⬆ ارفع صورة</button><button type="button" class="lnk" data-act="lp_covrm" id="lp_covrm" style="${S.lpF.cov?'':'display:none'}">أزلها</button></div>
 <input type="file" id="lp_covf" accept="image/*" style="display:none"><input type="file" id="lp_cif" accept="image/*" multiple style="display:none"><small class="muted">تُجلب تلقائياً من قائمة يوتيوب أو البودكاست عند «اجلب الحلقات»، أو ارفع صورة من جهازك.</small>
 <div id="lp_recw" style="${S.lpF.kind==='live'?'display:none':''}">
  <label class="l">المحاضرات</label><div class="row" style="gap:6px"><input id="lp_n" class="f" type="number" min="0" inputmode="numeric" placeholder="العدد" style="width:90px" value="${p?lpEps(p).length||'':''}"><button type="button" class="btn g" style="flex:1" data-act="lp_fetch">⤓ اجلب الحلقات من الرابط</button></div>${p?'':'<button type="button" class="btn g w dvfrom" data-act="dv_pick">📁 أو من مجلد في درايف</button>'}
  <textarea id="lp_ts" class="f" rows="5" placeholder="أو الصق العناوين، عنواناً في كل سطر (ويمكن أن يتبع العنوانَ رابطُه بعد علامة |). أو الصق منهج الدورة كما هو من كورسيرا أو تدرّب أو دروب، ثم اضغط «✨ رتّب الدروس».">${p?lpEps(p).map(e=>(e.t||'')+(e.u?' | '+e.u:'')).join('\n'):''}</textarea>
  <div class="lporg">
   <div class="lpog"><small>🧩 استخراج الدروس بالذكاء</small><div class="lpogb"><button type="button" class="chip" data-act="lp_cur">✨ من نص ملصوق</button><button type="button" class="chip" data-act="lp_curimg">📷 من صور الشاشة</button></div></div>
   <div class="lpog"><small>↕️ ترتيب القائمة</small><div class="lpogb"><button type="button" class="chip" data-act="lp_sortn">١←٩ برقم الحلقة</button><button type="button" class="chip" data-act="lp_sortd">📅 بتاريخ النشر</button><button type="button" class="chip" data-act="lp_rev">⇅ اعكس</button></div></div>
   <div class="lpog"><small>🧹 تنظيف</small><div class="lpogb"><button type="button" class="chip" data-act="lp_dedup">احذف المكرر</button></div></div></div>
  <small class="muted" id="lp_fmsg"></small></div>
 <div id="lp_livew" style="${S.lpF.kind==='live'?'':'display:none'}">
  <label class="l">أيامه</label><div class="lpchips" id="lp_wds">${LP_WD.map((d,i)=>`<button type="button" class="chip ${S.lpF.wd.includes(i)?'on':''}" data-act="lp_fwd" data-v="${i}">${d}</button>`).join('')}</div>
  <label class="l">الساعة</label><input id="lp_hm" class="f" type="time" value="${esc((L.live||{}).hm||'')}">
  <label class="gsck"><input type="checkbox" id="lp_rem" ${(L.live||{}).rem!==false?'checked':''}> إشعار قبله بربع ساعة</label></div>
 <div id="lp_prodw"></div><label class="l">وصف قصير (اختياري)</label><textarea id="lp_ds" class="f" rows="2">${esc(p&&p.text&&!/^برنامج تعليمي:/.test(p.text)?p.text:'')}</textarea>
 <button class="btn w" data-act="lp_save" data-id="${id||''}">✓ احفظ</button>
 ${p?`<button type="button" class="lnk" data-act="lp_del" data-id="${p.id}" style="color:var(--danger)">احذف البرنامج (تبقى نقاطه فوائد في المكتبة)</button>`:''}`);
 {const g=$('#lp_cif');if(g)g.addEventListener('change',async()=>{const F2=[...(g.files||[])];g.value='';if(F2.length)await lpCurImgs(F2)})}
 {const f=$('#lp_covf');if(f)f.addEventListener('change',async()=>{const x=f.files&&f.files[0];f.value='';if(x)await lpCovUpload(x)});hydrate($('#sheet'))}
 if(S.lpFetched)S.lpFetched=null}
/* v2.50: ترتيب الحلقات برقمها (طلب يحيى). يُقرأ الرقم من «الحلقة 37» أو «حلقة 37» أو «Ep 37» أو «#37»، وما لا رقم له يتبع ما قبله.
   وتُطابَق الحلقات القديمة برابطها ثم بعنوانها، فينتقل تقدّمك ونقاطك مع الحلقة إذا تغيّر ترتيبها. */
const lpDig=s=>String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
function lpEpNum(t){const x=lpDig(t);const m=x.match(/(?:الحلقة|حلقة|الحلقه|الدرس|درس|المحاضرة|محاضرة|المجلس|مجلس|episode|ep\.?|e)\s*(?:رقم\s*)?#?\s*(\d{1,4})/i)||x.match(/#\s*(\d{1,4})(?!\d)/)||x.match(/^\s*(\d{1,4})\s*[-.:)–—]/);return m?+m[1]:null}
function lpPartNum(t){const x=lpDig(t);const m=x.match(/(?:جزء|الجزء|part|pt\.?)\s*(\d{1,2})/i);if(m)return +m[1];const W={'الأول':1,'الاول':1,'الثاني':2,'الثالث':3,'الرابع':4,'الخامس':5,'السادس':6};const w=x.match(/الجزء\s*(الأول|الاول|الثاني|الثالث|الرابع|الخامس|السادس)/);return w?W[w[1]]:0}
function lpSortByNum(L){const K=[];let last=null,k=0;L.forEach((x,i)=>{const n=lpEpNum(x.t);if(n!=null)last=n;K.push({x,i,a:n!=null?n:(last!=null?last:-1),b:n!=null?lpPartNum(x.t):lpPartNum(x.t)||50,c:i})});
 K.sort((p,q)=>p.a-q.a||p.b-q.b||p.c-q.c);return K.map(o=>o.x)}
function lpAutoOrder(L){const N=L.map(x=>lpEpNum(x.t));let up=0,dn=0,prev=null;N.forEach(n=>{if(n==null)return;if(prev!=null){if(n>prev)up++;else if(n<prev)dn++}prev=n});
 const cnt=N.filter(n=>n!=null).length;if(cnt>=2){const R=dn>up?L.slice().reverse():L.slice();const S2=lpSortByNum(R);const ch=S2.some((x,i)=>x!==L[i]);return {L:S2,ch,how:'num'}}
 const D=L.map(x=>{const v=Date.parse(x.pd||'');return isNaN(v)?null:v});if(D.filter(v=>v!=null).length>=2){let last=-Infinity;const K=L.map((x,i)=>({x,i,v:D[i]!=null?(last=D[i]):last}));K.sort((a,b)=>a.v-b.v||a.i-b.i);const S2=K.map(o=>o.x);return {L:S2,ch:S2.some((x,i)=>x!==L[i]),how:'date'}}
 return {L,ch:false,how:''}}
function lpTsLines(){const ts=($('#lp_ts')||{}).value||'';return ts.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const k=x.lastIndexOf('|');const t=k>=0?x.slice(0,k).trim():x,u=k>=0?x.slice(k+1).trim():'';return {t,u}})}
function lpTsWrite(L){const el=$('#lp_ts');if(el)el.value=L.map(x=>x.t+(x.u?' | '+x.u:'')).join('\n');const n=$('#lp_n');if(n&&L.length)n.value=L.length}
function lpReadEps(old){const n=+(($('#lp_n')||{}).value||0),F=S.lpFetched||[];let L=lpTsLines();
 L=L.map(x=>{const f=F.find(y=>(x.u&&y.u===x.u)||(!x.u&&y.t===x.t))||{};return {t:x.t,u:x.u||f.u||'',au:f.au||'',g:f.g||'',d:f.d||0,pd:f.pd||''}});
 if(!L.length&&n>0)L=Array.from({length:Math.min(n,500)},()=>({t:'',u:''}));
 if(n>L.length)for(let k=L.length;k<Math.min(n,500);k++)L.push({t:'',u:''});
 const O=(old||[]).slice(),used=new Set();
 const pick=(x,k)=>{let j=-1;if(x.u)j=O.findIndex((o,q)=>!used.has(q)&&o.u&&o.u===x.u);if(j<0&&x.t)j=O.findIndex((o,q)=>!used.has(q)&&o.t&&o.t===x.t);if(j<0&&!x.u&&!x.t&&O[k]&&!used.has(k))j=k;if(j>=0)used.add(j);return j>=0?O[j]:{}};
 return L.map((x,k)=>{const o=pick(x,k);return Object.assign({},o,{_o:o.n||0,n:k+1,t:x.t||o.t||'',u:x.u||o.u||'',au:x.au||o.au||'',g:x.g||o.g||'',d:x.d||o.d||0,pd:x.pd||o.pd||''})})}
/* ——— الأفعال ——— */
Object.assign(A,{
 lp_sh:d=>{S.lpSh=d.v||'';render()},
 lp_open:d=>{S.lpId=d.id;S.lpSum=null;render();window.scrollTo(0,0)},
 lp_back:()=>{S.lpId=null;S.lpSum=null;render();window.scrollTo(0,0)},
 lp_new:()=>sheetLpNew(),lp_edit:d=>sheetLpNew(d.id),
 /* لمسة يحيى تضيف وتزيل، واختيار الذكاء (بلا عنصر) يضبط الأساسي وحده */
 lp_fsh:(d,el)=>{const F=S.lpF;if(!el||F.def)F.shs=[d.v];else if(F.shs.includes(d.v)){if(F.shs.length<2){toast('يبقى تخصص واحد على الأقل');return}F.shs=F.shs.filter(x=>x!==d.v)}else F.shs.push(d.v);F.def=0;lpShPaint()},
 lp_fmain:d=>{const F=S.lpF;if(!F.shs.includes(d.v))return;F.shs=[d.v,...F.shs.filter(x=>x!==d.v)];lpShPaint()},
 lp_fk:d=>{S.lpF.kind=d.v;document.querySelectorAll('#lp_kd .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v));$('#lp_recw').style.display=d.v==='live'?'none':'';$('#lp_livew').style.display=d.v==='live'?'':'none'},
 lp_fwd:d=>{const v=+d.v,W=S.lpF.wd,i=W.indexOf(v);if(i<0)W.push(v);else W.splice(i,1);W.sort();document.querySelectorAll('#lp_wds .chip').forEach(b=>b.classList.toggle('on',W.includes(+b.dataset.v)))},
 lp_curimg:()=>{const f=$('#lp_cif');if(f)f.click()},
 lp_cur:async()=>{const ts=$('#lp_ts'),m=$('#lp_fmsg'),raw=(ts&&ts.value||'').trim();if(raw.length<10){m.textContent='الصق في الخانة منهج الدورة كما نسخته من صفحتها (كورسيرا، تدرّب، دروب، أو غيرها)، ثم اضغط الزر.';ts&&ts.focus();return}
  if(!S.aiOn){m.textContent='الذكاء غير متاح الآن';return}m.textContent='✨ يرتّب المنهج…';
  try{lpCurApply(await aiJ('lpcur',{text:raw}),'في النص الملصوق')}catch(e){m.textContent='تعذّر الترتيب: '+(e.message||e)}},
 lp_sortn:()=>{const L=lpTsLines(),m=$('#lp_fmsg');if(L.length<2)return;const R=lpSortByNum(L),c=L.filter(x=>lpEpNum(x.t)!=null).length;lpTsWrite(R);m.textContent=c?'✓ رُتّبت '+R.length+' حلقة حسب رقمها ('+c+' منها مرقّمة)':'لم أجد أرقام حلقات في العناوين. جرّب «اعكس الترتيب».'},
 lp_sortd:()=>{const L=lpTsLines(),m=$('#lp_fmsg');if(L.length<2)return;const P=S.lpEdit?lpGet(S.lpEdit):null,src=(S.lpFetched||[]).concat(P?lpEps(P):[]);
  const dt=x=>{const f=src.find(y=>(x.u&&y.u===x.u)||(y.t&&y.t===x.t));const v=f&&f.pd?Date.parse(f.pd):NaN;return isNaN(v)?null:v};
  const K=L.map((x,i)=>({x,i,v:dt(x)})),c=K.filter(o=>o.v!=null).length;if(!c){m.textContent='لا أعرف تواريخ نشر هذه الحلقات. اجلبها من الرابط أولاً ثم رتّب.';return}
  let last=-Infinity;K.forEach(o=>{if(o.v==null)o.v=last;else last=o.v});K.sort((a,b)=>a.v-b.v||a.i-b.i);lpTsWrite(K.map(o=>o.x));m.textContent='✓ رُتّبت من الأقدم نشراً إلى الأحدث'+(c<L.length?' ('+c+' منها بتاريخ معروف)':'')},
 lp_nwok:d=>{const p=lpGet(d.id);if(!p)return;delete p.lp.nw;lpEps(p).forEach(e=>delete e.nw);save();render()},
 lp_chk:async d=>{const p=lpGet(d.id);if(!p)return;toast('↻ يتحقق من الحلقات الجديدة…');const n=await lpCheckNew(p,true);toast(n?'🆕 أُضيفت '+(n===1?'حلقة جديدة':n===2?'حلقتان جديدتان':n+' حلقات جديدة'):'لا جديد في «'+p.title+'»');render()},
 lp_dedup:()=>{const L=lpTsLines(),m=$('#lp_fmsg');const R=lpDedupe(L);lpTsWrite(R.L);m.textContent=R.rm?'✓ حُذف '+(R.rm===1?'مكرر واحد':R.rm===2?'مكرران':R.rm+' مكررات')+'، وبقي '+R.L.length:'لا مكرر في القائمة'},
 lp_rev:()=>{const L=lpTsLines(),m=$('#lp_fmsg');if(L.length<2)return;lpTsWrite(L.reverse());m.textContent='✓ عُكس ترتيب '+L.length+' حلقة'},
 lp_fetch:async()=>{const u=$('#lp_url').value.trim(),m=$('#lp_fmsg');if(!u){toast('ضع الرابط أولاً');return}m.textContent='يجلب…';
  try{let F=[];if(!lpIsFeed(u)&&lpSrcOf(u)==='web'){let j=null;try{j=await lpApi('rss',{url:u})}catch(e){j=null}if(j&&(j.items||[]).length){F=(j.items||[]).map(x=>({t:x.t,au:x.au,g:x.g,d:x.d,pd:x.pd||''}));if(j.cov)lpCovSet(j.cov,1);if(!$('#lp_t').value.trim()&&j.title)$('#lp_t').value=j.title}else{await lpCurPage(u);return}}
   else if(lpIsFeed(u)){const j=await lpApi('rss',{url:u});F=(j.items||[]).map(x=>({t:x.t,au:x.au,g:x.g,d:x.d,pd:x.pd||''}));if(j.cov)lpCovSet(j.cov,1);if(!$('#lp_t').value.trim()&&j.title)$('#lp_t').value=j.title}
   else if(lpYtList(u)){const j=await lpApi('ytpl',{list:lpYtList(u)});F=(j.items||[]).map(x=>({t:x.t,u:'https://youtu.be/'+x.id,pd:x.pd||''}));if(j.cov)lpCovSet(j.cov,1)}
   else if(lpYtId(u)){lpCovSet('https://i.ytimg.com/vi/'+lpYtId(u)+'/hqdefault.jpg',1);const j=await lpApi('yt',{ids:[lpYtId(u)]});F=(j.items||[]).map(x=>({t:x.t,u}));if(!$('#lp_t').value.trim()&&F[0])$('#lp_t').value=F[0].t}
   const DD=lpDedupe(F);F=DD.L;const O=lpAutoOrder(F);F=O.L;S.lpFetched=F;lpTsWrite(F);$('#lp_n').value=F.length;m.textContent=F.length?'✓ جُلبت '+(F.length===1?'حلقة واحدة':F.length===2?'حلقتان':F.length<=10?F.length+' حلقات':F.length+' حلقة')+(O.ch?(O.how==='date'?'، ورُتّبت من الأقدم نشراً':'، ورُتّبت حسب رقم الحلقة'):'')+(DD.rm?'، وحُذف '+(DD.rm===1?'مكرر واحد':DD.rm===2?'مكرران':DD.rm+' مكررات'):''):'لم أجد حلقات في الرابط'}catch(e){m.textContent='تعذّر الجلب: '+(e.message||e)}},
 lp_save:d=>{const t=$('#lp_t').value.trim();if(!t){toast('اكتب اسم البرنامج');return}lpEnsure();const F=S.lpF,u=$('#lp_url').value.trim(),ds=$('#lp_ds').value.trim();
  let p=d.id?lpGet(d.id):null;const src=lpSrcOf(u),feed=src==='pod'||(S.lpFetched||[]).some(x=>x.au)?u:'';
  const live=F.kind==='live'?{wd:F.wd.slice(),hm:$('#lp_hm').value||'',rem:$('#lp_rem').checked}:null;
  const tp=F.sh+' > '+t.replace(/>/g,'›');
  if(!p){p=fix({title:t,text:ds||('برنامج تعليمي: '+t),type:'أخرى',degree:'تأليفي',field:LP_LIB,notebook:LP_CRS,topic:tp,icon:F.kind==='live'?'🔴':src==='pod'?'🎧':'🎓',source:u,lp:{k:'prog',sec:F.sh,secs:F.shs.slice(),kind:F.kind,src:feed?'pod':src,url:u,feed,eps:[],live,ct:Date.now()}});S.items.unshift(p)}
  else{p.title=t;p.text=ds||('برنامج تعليمي: '+t);p.notebook=LP_CRS;p.topic=tp;p.source=u;p.lp=Object.assign({},p.lp,{sec:F.sh,secs:F.shs.slice(),kind:F.kind,src:feed?'pod':src,url:u,feed:feed||p.lp.feed||'',live});
   lpNotes(p.id).forEach(x=>{x.source=t+(String(x.source||'').includes(' — ')?' — '+String(x.source).split(' — ').slice(1).join(' — '):'')})}
  p.lp.cov=F.cov||'';
  if(F.kind!=='live'){const OE=lpEps(p).slice(),NE=lpReadEps(p.lp.eps),M={};NE.forEach(e=>{if(e._o)M[e._o]=e.n;delete e._o});
   OE.forEach(o=>{if(M[o.n]!=null)return;const K=lpEpKeys(o),tw=NE.find(e=>lpEpKeys(e).some(k=>K.includes(k)));if(tw){M[o.n]=tw.n;if(o.st==='done'&&tw.st!=='done'){tw.st='done';tw.dt=o.dt}else if(o.st==='stop'&&!tw.st){tw.st='stop';tw.at=o.at;tw.dt=o.dt}}});
   lpNotes(p.id).forEach(x=>{if(x.lp&&x.lp.ep!=null&&M[x.lp.ep]!=null)x.lp.ep=M[x.lp.ep]});if(p.lp.last&&M[p.lp.last.n]!=null)p.lp.last.n=M[p.lp.last.n];p.lp.eps=NE}
  lpRetopic(p);let ch=lpSub(F.sh)|lpSub(tp);if(lpSeries(p))lpEps(p).forEach(e=>{ch=lpSub(lpNoteTopic(p,e))|ch});
  {/* مجلدات حلقات بأسماء قديمة لا فائدة فيها تُزال من الشجرة */const k=LP_LIB+'|'+LP_CRS,SL=PREFS.subs[k]||[],keep=new Set(lpEps(p).map(e=>lpNoteTopic(p,e))),pre=tp+' > ';
   const busy=new Set(S.items.filter(i=>i.field===LP_LIB&&i.notebook===LP_CRS).map(i=>i.topic||''));
   const nx=SL.filter(x=>!(x.startsWith(pre)&&!keep.has(x)&&![...busy].some(b=>b===x||b.startsWith(x+' > '))));if(nx.length!==SL.length){PREFS.subs[k]=nx;ch=true;try{applyPrefs()}catch(e){}}}
  if(ch)prefsSave();
  S.lpFetched=null;save();closeSheet();S.tab='learn';S.lnSec='prog';S.lpId=p.id;render();toast('✓ حُفظ في «'+LP_LIB+' ← '+F.sh+'»')},
 lp_del:d=>{const p=lpGet(d.id);if(!p)return;if(!confirm('حذف بطاقة البرنامج «'+p.title+'»؟ تبقى نقاطه فوائد في مجلده بالمكتبة.'))return;lpNotes(p.id).forEach(x=>{if(x.lp.mat&&x.lp.raw)x.text+='\n\n◆ النص الأصلي\n'+x.lp.raw;x.lp=null});S.items=S.items.filter(x=>x.id!==p.id);save();closeSheet();S.lpId=null;render()},
 lp_today:d=>{const p=lpGet(d.id);if(!p)return;const E=lpEps(p),td=ymd(Date.now());let e=E.find(x=>x.dt&&ymd(x.dt)===td&&x.live);if(!e){e={n:E.length+1,t:'حلقة '+ymdAr(new Date()),u:'',dt:Date.now(),live:1,st:''};E.push(e);p.lp.last={n:e.n,at:0,t:Date.now()};if(lpSub(lpNoteTopic(p,e)))prefsSave();save()}render();sheetLpEp(p.id,e.n)},
 lp_ep:d=>{S.lpSum=null;sheetLpEp(d.id,d.n)},
 lp_close:d=>{lpAutoPos(d.id,d.n);const nt=$('#lp_nt');const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(e&&nt&&nt.value.trim()!==(e.nt||'')){e.nt=nt.value.trim();save()}LPP=null;closeSheet();render()},
 lp_done:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;if(e.st==='done'){e.st='';}else{e.st='done';const dd=lpDur();if(dd)e.d=Math.round(dd);e.at=0;e.dt=Date.now();p.lp.last={n:e.n,at:0,t:Date.now()}}const nt=$('#lp_nt');if(nt)e.nt=nt.value.trim();save();
  if(e.st==='done'){const nx=lpEps(p).find(x=>x.st!=='done'&&+x.n>+e.n);toast(nx?'✓ أتممتها. التالية: '+(nx.t||('المحاضرة '+nx.n)):'✓ أتممتها')}sheetLpEp(d.id,d.n)},
 lp_stop:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;let s=lpPos();const m=$('#lp_at');if((s==null||s<1)&&m)s=lpParseT(m.value);if(s==null){toast('اكتب موضع التوقف');return}e.at=Math.round(s);const dd=lpDur();if(dd)e.d=Math.round(dd);e.st='stop';e.dt=Date.now();const nt=$('#lp_nt');if(nt)e.nt=nt.value.trim();p.lp.last={n:e.n,at:e.at,t:Date.now()};save();toast('⏸ حُفظ موضع التوقف: '+lpT(e.at));sheetLpEp(d.id,d.n)},
 lp_seek:d=>lpSeek(+d.s),
 lp_tm:()=>{const s=lpPos(),t=$('#lp_pt');if(s==null){toast('شغّل المحاضرة أولاً');return}t.dataset.at=Math.round(s);t.value=(t.value?t.value+' ':'')+'['+lpT(s)+'] ';t.focus()},
 lp_padd:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n),t=$('#lp_pt');let v=(t.value||'').trim();if(!e||!v){toast('اكتب النقطة');return}
  let at=t.dataset.at!=null&&t.dataset.at!==''?+t.dataset.at:null;const m=v.match(/^\[(\d{1,2}(?::\d{2}){1,2})\]\s*/);if(m){at=lpParseT(m[1]);v=v.slice(m[0].length).trim()}if(at==null){const s=lpPos();if(s!=null&&s>0)at=Math.round(s)}
  const x=lpPNget(p,e);x.lp.pts.push({x:v,at});x.lp.pts=lpPtSort(x.lp.pts);lpPNsync(p,e,x);if(lpSub(lpNoteTopic(p,e)))prefsSave();
  p.lp.last=Object.assign({},p.lp.last||{},{t:Date.now()});save();t.value='';delete t.dataset.at;sheetLpEp(d.id,d.n);toast('✓ أُضيفت إلى ملخص الحلقة')},
 lp_pdel:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n),x=lpPN(d.id,d.n);if(!e||!x||!x.lp.pts[+d.i]||!confirm('حذف هذه النقطة من ملخص الحلقة؟'))return;x.lp.pts.splice(+d.i,1);
  if(!x.lp.pts.length&&!x.lp.ai.length&&!x.lp.fws.length)S.items=S.items.filter(i=>i.id!==x.id);else lpPNsync(p,e,x);save();sheetLpEp(d.id,d.n)},
 lp_px:d=>{const x=lpPN(d.id,d.n);if(!x)return;S.lpX={pid:d.id,n:+d.n,sel:{[x.id+':p'+d.i]:true},res:{},busy:0};sheetLpX(d.id,d.n);A.lp_xcls({id:d.id,n:d.n})},
 lp_pnopen:d=>{closeSheet();sheetItem(d.id)},
 lp_ndel:d=>{const x=S.items.find(i=>i.id===d.id);if(!x||!confirm('حذف هذه النقطة من المكتبة؟'))return;S.items=S.items.filter(i=>i.id!==d.id);save();sheetLpEp(d.p,d.n)},
 lp_seturl:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n),u=($('#lp_u')||{}).value||'';if(!e||!u.trim())return;e.u=u.trim();save();sheetLpEp(d.id,d.n)},
 lp_epedit:d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;const t=prompt('عنوان المحاضرة',e.t||'');if(t===null)return;const u=prompt('رابطها (يوتيوب أو صفحة)',e.u||'');e.t=t.trim();if(u!==null)e.u=u.trim();lpRetopic(p);if(lpSub(lpNoteTopic(p,e)))prefsSave();save();sheetLpEp(d.id,d.n)},
 lp_txo:()=>{const w=$('#lp_txw');if(w)w.style.display=w.style.display==='none'?'':'none'},
 lp_sum:async d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e)return;const tx=d.tx?(($('#lp_tx')||{}).value||'').trim():'';const pts=lpPtsAll(p.id,e.n);if(!pts.length&&!tx){toast('دوّن نقاطاً أو الصق النص أولاً');return}
  /* النص الملصق يُحفظ أولاً، فلا يضيع إن تعذّر التلخيص */if(tx&&!lpNotes(p.id,e.n).some(x=>x.lp.tx&&x.text===tx))lpSaveTx(p,e,tx);
  S.lpSum={pid:p.id,ep:e.n,busy:1};sheetLpEp(d.id,d.n);try{const r=lpSumOk(await aiJ('lpsum',Object.assign({prog:p.title,sh:lpSecOf(p),ep:e.t||('المحاضرة '+e.n)},lpSumIn(pts,tx))));S.lpSum={pid:p.id,ep:e.n,r,h:tx&&!pts.length?'ملخص النص المفرّغ':''}}catch(x){S.lpSum=null;toast('تعذّر التلخيص: '+(x.message||x))}if($('#lp_pt'))sheetLpEp(d.id,d.n)},
 lp_stt:d=>A.lp_mpick({id:d.id,n:d.n,w:'feed'}),
 lp_stt_old:async d=>{const p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!e||!p.lp.feed)return;S.lpSum={pid:p.id,ep:e.n,busy:1};sheetLpEp(d.id,d.n);toast('🎙 يفرّغ الحلقة… قد يستغرق دقائق');
  try{const {data}=await sb.auth.getSession();const tk=data.session&&data.session.access_token;const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+tk},body:JSON.stringify({op:'stt_feed',feed:p.lp.feed,g:e.g||'',i:e.n-1})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح ElevenLabs غير مضاف':(j.error||('HTTP '+r.status)));
   lpSaveTx(p,e,j.text||'');const s=await aiJ('lpsum',{prog:p.title,sh:lpSecOf(p),ep:e.t||('الحلقة '+e.n),pts:lpNotes(p.id,e.n).filter(x=>!x.lp.sum&&!x.lp.tx).map(x=>x.text),tx:j.text||''});S.lpSum={pid:p.id,ep:e.n,r:s}}catch(x){S.lpSum=null;toast('تعذّر التفريغ: '+(x.message||x))}if($('#lp_pt'))sheetLpEp(d.id,d.n)},
 lp_mpick:d=>{S.lpPick={pid:d.id,n:+d.n,w:d.w};sheetLpEp(d.id,d.n);setTimeout(()=>{const m=document.querySelector('#sheet .lpmodes');if(m)m.scrollIntoView({block:'center'})},60)},
 lp_mgo:d=>{const P=S.lpPick||{};S.lpPick=null;const mode=d.m;if(P.w==='file'){const f=$('#lp_af');if(!f)return;f.onchange=()=>{const x=f.files&&f.files[0];if(x)lpAudio(d.id,d.n,x,mode)};f.click();sheetLpEp(d.id,d.n)}else if(P.w==='feed')lpFeedTx(d.id,d.n,mode);else lpLecSum(d.id,d.n,(lpTxOf(d.id,d.n)||{}).text||'',mode)},
 lp_lecsave:()=>{const R=S.lpSum;if(!R||!R.lec)return;const p=lpGet(R.pid),e=p&&lpEps(p).find(x=>+x.n===+R.ep);if(!e)return;const et=e.t||((p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n),tp=lpNoteTopic(p,e),src=p.title+' — '+et;
  const x=lpPNget(p,e);x.lp.ai.push({h:LC_MODE[R.mode][1],t:String(R.lec.summary||'')});(R.lec.fawaid||[]).forEach(f=>x.lp.fws.push({t:String(f.t||'').replace(/^📌\s*/,''),x:String(f.x||'')}));lpPNsync(p,e,x);
  if(lpSub(tp))prefsSave();save();S.lpSum=null;toast('✓ أُضيف إلى «ملخص الحلقة». ولتجعل نقطةً فائدة مستقلة اضغط ↗ بجانبها أو «فوائد مستقلة»');sheetLpEp(p.id,e.n)},
 lp_aud:d=>{const f=$('#lp_af');if(!f)return;f.onchange=()=>{const x=f.files&&f.files[0];if(x)lpAudio(d.id,d.n,x)};f.click()},
 lp_psum:async d=>{const p=lpGet(d.id);if(!p)return;const PN=lpNotes(p.id).filter(x=>!(x.lp.sum&&!+x.lp.ep)&&String(x.text||'').trim().length>20).sort((a,b)=>(a.lp.tx?1:0)-(b.lp.tx?1:0)),pts=PN.map(x=>(x.lp.ep?'['+x.lp.ep+'] ':'')+x.text);if(!pts.length){toast('لا نقاط مدوّنة في هذا البرنامج بعد');return}S.lpSum={pid:p.id,ep:null,busy:1};render();
  try{const r=lpSumOk(await aiJ('lpsum',Object.assign({prog:p.title,sh:lpSecOf(p)},lpSumIn(pts,''))));S.lpSum={pid:p.id,ep:null,r}}catch(x){S.lpSum=null;toast('تعذّر التلخيص: '+(x.message||x))}render()},
 lp_sumsave:()=>{const R=S.lpSum;if(!R||!R.r)return;const p=lpGet(R.pid);if(!p)return;const e=R.ep!=null?lpEps(p).find(x=>+x.n===+R.ep):null,r=R.r;
  const txt=[r.sum,(r.pts||[]).map(x=>'• '+x).join('\n'),(r.terms||[]).length?'المصطلحات:\n'+r.terms.map(x=>'• '+x.t+': '+x.d).join('\n'):''].filter(Boolean).join('\n\n');
  if(!txt.trim()){S.lpSum=null;toast('الملخص فارغ، فلم يُحفظ. أعد المحاولة');return}
  if(e){const x=lpPNget(p,e);x.lp.ai=x.lp.ai.filter(a=>String(a.t||'').trim());x.lp.ai.push({h:R.h||'ملخص نقاطي',t:txt});lpPNsync(p,e,x);if(lpSub(lpNoteTopic(p,e)))prefsSave();save();S.lpSum=null;toast('✓ أُضيف الملخص إلى «ملخص الحلقة»');if($('#lp_pt'))sheetLpEp(p.id,e.n);else render();return}
  const x=fix({text:txt,title:'ملخص: '+p.title,type:'محاضرة',degree:'مولّدة بالذكاء',field:LP_LIB,notebook:LP_CRS,topic:p.topic,source:p.title,icon:'✨',lp:{k:'note',pid:p.id,ep:0,at:null,sum:1}});
  S.items.unshift(x);save();S.lpSum=null;toast('✓ حُفظ الملخص في المكتبة');render()},
 lp_lib:d=>{const p=lpGet(d.id);if(!p)return;if(typeof libFrom==="function")libFrom();S.tab='lib';S.fieldF=LP_LIB;S.nbF=LP_CRS;S.topicF=p.topic;render();window.scrollTo(0,0)},
 lp_go:d=>{closeSheet();S.tab='learn';S.lnSec='prog';S.lpId=d.id;render();window.scrollTo(0,0)}});
/* ——— الإدراج في التعلّم والقائمة والرئيسية والمكتبة والإشعارات ——— */
LN_SECS.splice(1,0,['prog','📚','برامجي التعليمية',()=>{const P=lpProgs();if(!P.length)return 'دوراتك وبودكاستاتك وبرامجك الحية، وأين توقفت';const R=lpLastStop();const fn=P.filter(lpFin).length;return lpCn(P.length-fn,'برنامج جارٍ واحد','برنامجان جاريان','برامج جارية','برنامجاً جارياً')+(fn?' · أتممت '+fn:'')+(R?' · توقفت في «'+R.p.title+'»':'')}]);
{const _v=vLearn;vLearn=function(){if(S.lnSec==='prog')return vLpSec();return _v()}}
{const g=MENU.find(x=>x[0]==='التعلّم الذاتي');if(g){const i=g[1].findIndex(x=>x[1]==='review');g[1].splice(i<0?1:i+1,0,['ln','prog','📚','برامجي التعليمية'])}}
HB.splice(3,0,['lp','📚 تابع تعلّمك']);
{const _h=hbBody;hbBody=function(k,d,sm){if(k==='lp'){const R=lpLastStop(),NW=lpProgs().filter(p=>p.lp.nw&&p.lp.nw.c);const nb=NW.length?`<button class="card lpnwh" data-act="lp_open" data-id="${NW[0].id}"><span>🆕</span><span><b>${NW.map(p=>esc(p.title)).slice(0,2).join(' · ')}${NW.length>2?' وغيرها':''}</b><small>${NW.reduce((a,p)=>a+p.lp.nw.c,0)} حلقة جديدة في برامجك</small></span></button>`:'';return nb+(R?lpResumeCard().replace('class="card lpres"','class="card lpres lphome"'):'')}return _h(k,d,sm)}}
{const _s=sheetItem;sheetItem=function(id){_s(id);const i=S.items.find(x=>x.id===id);if(!i||!i.lp)return;const pid=i.lp.k==='prog'?i.id:i.lp.pid;if(!lpGet(pid))return;const hd=document.querySelector('#sheet .hd');if(hd)hd.insertAdjacentHTML('afterend',`<button class="btn g w lpgo" data-act="lp_go" data-id="${pid}">🎓 افتح متابعته في «برامجي التعليمية»</button>`)}}
{const _pg=pushGo;pushGo=function(u){let g='';try{g=new URL(u,location.href).searchParams.get('go')||''}catch(e){}if(g==='lp'){S.tab='learn';S.lnSec='prog';S.lpId=null;render();return}return _pg(u)}}
{const _gp=growPush;growPush=function(out,now){_gp(out,now);try{lpProgs().filter(p=>p.lp.kind==='live'&&!lpFin(p)&&p.lp.live&&p.lp.live.rem&&p.lp.live.hm&&(p.lp.live.wd||[]).length).forEach(p=>{const [h,m]=p.lp.live.hm.split(':').map(Number);
 for(let i=0;i<8;i++){const t=now+i*DAY;if(!p.lp.live.wd.includes(new Date(t).getDay()))continue;const at=pushAt(t,h||0,m||0)-15*60e3;if(at<now-600e3)continue;out.push({k:'c:lp:'+p.id+':'+grD(t),cat:'study',at,exp:at+3*3600e3,t:'🔴 '+p.title,b:'يبدأ بعد ربع ساعة',u:'/?go=lp'})}})}catch(e){}}}
/* ——— «الكتب والملخصات» ونقل الملخصات القديمة إلى الأكاديمية ——— */
{const _b=bnIs;bnIs=function(i){if(i&&i.lp&&i.lp.k)return false;return _b(i)||(!!i&&!isVault(i)&&i.field===LP_LIB&&i.notebook===LP_BKS)}}
A.bn_newbook=()=>{lpEnsure();sheetCapture(null,{field:LP_LIB,notebook:LP_BKS})};
const LP_OLD=['مكتبتي الخاصة','الملخصات'];
const lpMigList=()=>S.items.filter(i=>i.field===LP_OLD[0]&&i.notebook===LP_OLD[1]&&!isVault(i));
function lpGuess(i){const t=String(i.title||autoTitle(i.text||'')).replace(/^[\u200f\s‏]+/,'');const kind=/بودكاست|دورة|برنامج|محاضر|حلقة|مقابلة|لقاءات|درس|سلسلة/.test(t)?'course':/كتاب|كتب|رواية/.test(t)?'book':'stay';
 const name=t.replace(/^(ملخص|تلخيص|فوائد)\s+(فوائد\s+)?(من\s+)?(لكتاب|كتاب|دورة|برنامج|بودكاست|محاضرات|محاضرة|حلقة|مقابلة)?\s*(بعنوان:?)?\s*/,'').replace(/^[«"“]|[»"”]$/g,'').trim()||t;
 const hay=t+' '+String(i.text||'').slice(0,400);const sec=/سيرة|نبوي|قرآن|إسلام|شرع|فقه|حديث|عقيدة|العلوم الإسلامية/.test(hay)?'ديني':/قانون|تشريع|محكمة|قضاء/.test(hay)?'قانوني':/فلسف|فكر|تيارات|معرفة|نظريات/.test(hay)?'فلسفي':/تقني|برمجة|ذكاء اصطناعي|حاسوب/.test(hay)?'تقني':/مهار|قراءة|تعلم|التعلّم|إدارة|تفكير|حوار|ثقافة|مثقف/.test(hay)?'مهارات':'نفسي';
 return {kind,sec,name:name.slice(0,120)}}
function sheetLpMig(){const L=lpMigList();S.lpMig=S.lpMig||{};L.forEach(i=>{if(!S.lpMig[i.id])S.lpMig[i.id]=lpGuess(i)});
 const row=i=>{const g=S.lpMig[i.id];return `<div class="lpmr" data-id="${i.id}"><b>${esc(String(i.title||autoTitle(i.text||'')).replace(/^\u200f/,''))}</b>
  <div class="row lpmc"><select class="f lpmk" data-id="${i.id}"><option value="course" ${g.kind==='course'?'selected':''}>🎓 دورة أو محاضرة</option><option value="book" ${g.kind==='book'?'selected':''}>📘 كتاب</option><option value="stay" ${g.kind==='stay'?'selected':''}>↩ أبقه مكانه</option></select>
  <select class="f lpms" data-id="${i.id}" ${g.kind!=='course'?'disabled':''}>${LP_SH.map(([n,e])=>`<option value="${n}" ${g.sec===n?'selected':''}>${e} ${n}</option>`).join('')}</select></div>
  <input class="f lpmn" data-id="${i.id}" value="${esc(g.name)}" placeholder="اسم المجلد (الكتاب أو البرنامج)"></div>`};
 const U=PREFS.lpMigUndo||[];
 openSheet(`<div class="hd"><h2>📦 الملخصات إلى الأكاديمية</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${L.length?`<small class="muted">${L.length} ملخصاً في «${LP_OLD[0]} ← ${LP_OLD[1]}». الدورات والمحاضرات تذهب إلى «${LP_CRS} ← التخصص ← البرنامج»، والكتب إلى «${LP_BKS} ← الكتاب». راجع الاقتراح، وعدّل ما شئت، ثم انقل. لا يُحذف شيء، ويمكنك التراجع.</small>
 <button class="btn g w" data-act="lp_migai">✨ اقترح التصنيف بالذكاء</button>
 <div class="lpml">${L.map(row).join('')}</div><button class="btn w" data-act="lp_migdo">✓ انقل المحدد</button>`:'<small class="muted">لا ملخصات في الموضع القديم.</small>'}
 ${U.length?`<button type="button" class="lnk" data-act="lp_migundo">↺ تراجع عن آخر نقل (${U.length} ملخصاً)</button>`:''}`);
 document.querySelectorAll('#sheet .lpmk').forEach(s=>s.addEventListener('change',()=>{const g=S.lpMig[s.dataset.id];g.kind=s.value;const o=document.querySelector('#sheet .lpms[data-id="'+s.dataset.id+'"]');if(o)o.disabled=s.value!=='course'}));
 document.querySelectorAll('#sheet .lpms').forEach(s=>s.addEventListener('change',()=>{S.lpMig[s.dataset.id].sec=s.value}));
 document.querySelectorAll('#sheet .lpmn').forEach(s=>s.addEventListener('input',()=>{S.lpMig[s.dataset.id].name=s.value}))}
Object.assign(A,{lp_mig:()=>sheetLpMig(),
 lp_migai:async()=>{const L=lpMigList();if(!L.length)return;toast('✨ يصنّف…');try{const r=await aiJ('lpcls',{items:L.slice(0,90).map(i=>({id:i.id,t:String(i.title||'').slice(0,160),x:String(i.text||'').slice(0,300)}))});(r.items||[]).forEach(x=>{if(S.lpMig&&S.lpMig[x.id])S.lpMig[x.id]={kind:['course','book','stay'].includes(x.k)?x.k:'stay',sec:LP_SH.some(s=>s[0]===x.sec)?x.sec:'نفسي',name:String(x.name||S.lpMig[x.id].name).slice(0,120)}});sheetLpMig()}catch(e){toast('تعذّر: '+(e.message||e))}},
 lp_migdo:()=>{const L=lpMigList(),M=S.lpMig||{};lpEnsure();const U=[];let n=0;
  L.forEach(i=>{const g=M[i.id];if(!g||g.kind==='stay'||!String(g.name||'').trim())return;const nm=g.name.trim().replace(/>/g,'›');U.push({id:i.id,f:i.field,nb:i.notebook,t:i.topic||''});i.field=LP_LIB;
   if(g.kind==='course'){i.notebook=LP_CRS;i.topic=g.sec+' > '+nm;lpSub(i.topic)}else{i.notebook=LP_BKS;i.topic=nm;PREFS.subs=PREFS.subs||{};const k=LP_LIB+'|'+LP_BKS,SL=PREFS.subs[k]=PREFS.subs[k]||[];if(!SL.includes(nm))SL.push(nm)}n++});
  if(!n){toast('لم يُحدَّد شيء للنقل');return}PREFS.lpMigUndo=U;prefsSave();save();S.lpMig=null;closeSheet();render();toast('✓ نُقل '+n+' ملخصاً إلى «'+LP_LIB+'»')},
 lp_migundo:()=>{const U=PREFS.lpMigUndo||[];if(!U.length||!confirm('إعادة '+U.length+' ملخصاً إلى «'+LP_OLD.join(' ← ')+'»؟'))return;U.forEach(u=>{const i=S.items.find(x=>x.id===u.id);if(i){i.field=u.f;i.notebook=u.nb;i.topic=u.t}});PREFS.lpMigUndo=[];prefsSave();save();closeSheet();render();toast('↺ أُعيدت')}});
{const _l=lpList;lpList=function(){const n=lpMigList().length,h=_l();return n?h.replace('<div class="row lphd">',`<button class="card lpmig" data-act="lp_mig"><span>📦</span><span><b>${n} ملخصاً في «${LP_OLD[0]} ← ${LP_OLD[1]}»</b><small>انقلها إلى «${LP_LIB}»: الدورات في رفّها بتخصصاتها، والكتب في «${LP_BKS}»</small></span></button><div class="row lphd">`):h}}

/* ——— إرفاق ملف صوتي للتلخيص (v2.49، طلب يحيى) ———
   يُرفع الملف إلى مخزنك بأجزاء كما في «المحاضرات»، ويُفرَّغ بـElevenLabs، ثم يُحفظ النص المفرّغ فائدةً في مجلد الحلقة،
   ويُلخَّص مع نقاطك. وتُحذف أجزاء الملف المؤقتة من المخزن بعد التفريغ توفيراً للمساحة. */
function lpSaveTx(p,e,tx){tx=String(tx||'').trim();if(!tx)return null;const et=e.t||((p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n);
 const x=fix({text:tx,title:'نص مفرّغ: '+et,type:'محاضرة',degree:'نص منقول',field:LP_LIB,notebook:LP_CRS,topic:lpNoteTopic(p,e),source:p.title+' — '+et,icon:'🎙',lp:{k:'note',pid:p.id,ep:e.n,at:null,tx:1}});S.items.unshift(x);save();return x}
/* يرفع الملف أجزاءً ويفرّغه بـElevenLabs ثم يحذف الأجزاء المؤقتة */
async function lpSttFile(file,tag){const PART=45*1024*1024,mime=(typeof lcMime==='function'?lcMime(file.type):file.type)||'audio/mp4',ext=(typeof lcExt==='function'?lcExt(file.type,file.name):(String(file.name).split('.').pop()||'m4a')),parts=[],base=`${user.id}/lect/${tag}-${Date.now()}`;
 try{const k=Math.max(1,Math.ceil(file.size/PART));for(let j=0;j<k;j++){const part=file.slice(j*PART,Math.min(file.size,(j+1)*PART)),path=`${base}/0-${j}.${ext}`;let ok=false,er='';
   for(let t=0;t<3&&!ok;t++){const {error}=await sb.storage.from('media').upload(path,part,{contentType:mime,upsert:true});if(!error)ok=true;else{er=error.message;await new Promise(r=>setTimeout(r,1500*(t+1)))}}
   if(!ok)throw new Error('تعذّر رفع الملف: '+er);parts.push(path);if(k>1)toast('رُفع '+(j+1)+' من '+k)}
  toast('🎙 يفرّغ الملف… قد يستغرق دقيقة أو أكثر');const {data:su,error:se}=await sb.storage.from('media').createSignedUrls(parts,3600);if(se)throw new Error(se.message);
  const {data}=await sb.auth.getSession();const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:su.map(x=>x.signedUrl),name:'lp.'+ext,mime})});
  const j=await r.json().catch(()=>({error:'رد غير مفهوم ('+r.status+')'}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح ElevenLabs غير مضبوط في Vercel':(j.error||'تعذّر التفريغ'));
  return j}finally{if(parts.length)try{await sb.storage.from('media').remove(parts)}catch(x){}}}
async function lpAudio(pid,n,file,mode){mode=mode||'ideas';const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n);if(!e||!file)return;if(file.size>300*1024*1024){toast('الملف أكبر من 300 ميغابايت. صدّر الصوت وحده ثم أرفقه.');return}
 S.lpSum={pid,ep:e.n,busy:1,msg:'يرفع الملف ويفرّغه… قد يستغرق دقيقة أو أكثر'};sheetLpEp(pid,n);
 try{const j=await lpSttFile(file,`lp-${pid}-${n}`);
  const tx=(j.segs&&j.segs.length?j.segs.map(x=>x.x).join('\n\n'):j.text)||'';lpSaveTx(p,e,tx);if(j.dur&&!e.d){e.d=j.dur;save()}
  toast('✓ فُرّغ الملف وحُفظ نصه في مجلد الحلقة');
  await lpLecSum(pid,n,tx,mode);return}
 catch(x){S.lpSum=null;toast('تعذّر: '+(x.message||x))}
 if($('#lp_pt'))sheetLpEp(pid,n)}

const lpTxOf=(pid,n)=>lpNotes(pid,n).find(x=>x.lp.tx)||null;
/* الناتج بخيارات «المحاضرات» الثلاثة: ملخص الأفكار والفوائد، والملخص الشامل، والتفريغ الكامل فقط */
async function lpLecSum(pid,n,tx,mode){const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n);if(!e)return;tx=String(tx||'').trim();
 if(!tx){toast('لا نص مفرّغ');return}if(mode==='raw'){S.lpSum={pid,ep:e.n,raw:tx.length};if($('#lp_pt'))sheetLpEp(pid,n);return}
 S.lpSum={pid,ep:e.n,busy:1,msg:mode==='full'?'يُعَدّ الملخص الشامل…':'يُعَدّ ملخص الأفكار والفوائد…'};if($('#lp_pt'))sheetLpEp(pid,n);
 try{const r=await ai('lectsum',{title:e.t||((p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n)+' — '+p.title,by:'',text:tx,libs:[],cards:false,post:false,mode});S.lpSum={pid,ep:e.n,mode,lec:{summary:r.summary||'',fawaid:Array.isArray(r.fawaid)?r.fawaid.slice(0,15):[]}}}
 catch(x){S.lpSum=null;toast('تعذّر التلخيص: '+(x.message||x))}if($('#lp_pt'))sheetLpEp(pid,n)}
async function lpFeedTx(pid,n,mode){const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n);if(!e||!p.lp.feed)return;S.lpSum={pid,ep:e.n,busy:1,msg:'يفرّغ الحلقة من رابطها… قد يستغرق دقائق'};sheetLpEp(pid,n);
 try{const {data}=await sb.auth.getSession();const tk=data.session&&data.session.access_token;const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+tk},body:JSON.stringify({op:'stt_feed',feed:p.lp.feed,g:e.g||'',i:e.n-1})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح ElevenLabs غير مضاف':(j.error||('HTTP '+r.status)));
  const tx=(j.segs&&j.segs.length?j.segs.map(x=>x.x).join('\n\n'):j.text)||'';lpSaveTx(p,e,tx);if(j.dur&&!e.d){e.d=j.dur;save()}await lpLecSum(pid,n,tx,mode)}catch(x){S.lpSum=null;toast('تعذّر التفريغ: '+(x.message||x));if($('#lp_pt'))sheetLpEp(pid,n)}}

/* لوحة تقدّم البرنامج (v2.49، طلب يحيى): النسبة، والمنجز والباقي، والوقت المستغرق والمتبقي، والإيقاع الأسبوعي، والموعد المتوقع للإتمام */
function lpStats(p){const E=lpEps(p),tot=lpTot(p),dn=E.filter(e=>e.st==='done'),now=Date.now(),W=8,wk=Array(W).fill(0);
 dn.forEach(e=>{if(!e.dt)return;const w=Math.floor((now-e.dt)/(7*DAY));if(w>=0&&w<W)wk[W-1-w]++});
 const spent=dn.reduce((a,e)=>a+(+e.d||0),0)+E.filter(e=>e.st==='stop').reduce((a,e)=>a+(+e.at||0),0);
 const known=E.filter(e=>+e.d>0),avg=known.length?known.reduce((a,e)=>a+(+e.d),0)/known.length:0;
 const left=Math.max(0,tot-dn.length),leftSec=E.filter(e=>e.st!=='done').reduce((a,e)=>a+Math.max(0,(+e.d||avg)-(+e.at||0)),0)+Math.max(0,tot-E.length)*avg;
 const last4=wk.slice(-4).reduce((a,b)=>a+b,0),pace=last4/4;const eta=pace>0&&left?new Date(now+left/pace*7*DAY):null;
 const lastT=Math.max(0,...E.map(e=>e.dt||0),((p.lp.last||{}).t)||0);
 const N=lpNotes(p.id);return {tot,dn:dn.length,left,pc:tot?Math.round(dn.length*100/tot):0,spent,leftSec,wk,pace,eta,lastT,pts:N.filter(x=>!x.lp.sum&&!x.lp.tx&&!x.lp.fw&&!x.lp.pn&&!x.lp.mat).length+N.filter(x=>x.lp.pn).reduce((a,x)=>a+(x.lp.pts||[]).length,0),sums:N.filter(x=>x.lp.sum).length+N.filter(x=>x.lp.pn).reduce((a,x)=>a+(x.lp.ai||[]).length,0),fw:N.filter(x=>x.lp.fw).length+N.filter(x=>x.lp.pn).reduce((a,x)=>a+(x.lp.fws||[]).length,0),stop:E.find(e=>e.st==='stop')}}
const lpH=s=>{s=Math.round(+s||0);if(!s)return '—';const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+' س'+(m?' '+m+' د':''):m+' د'};
function lpDash(p){const S2=lpStats(p),L=p.lp,live=L.kind==='live',mx=Math.max(1,...S2.wk);
 const bars=`<div class="lpwk">${S2.wk.map((v,i)=>`<i title="${v}" style="height:${Math.max(4,Math.round(v*100/mx))}%" class="${v?'on':''}"></i>`).join('')}</div><small class="muted lpwkl">${live?'حضورك':'ما أتممته'} في آخر 8 أسابيع</small>`;
 if(live){const E=lpEps(p),wk=Array(8).fill(0),now=Date.now();E.forEach(e=>{if(!e.dt)return;const w=Math.floor((now-e.dt)/(7*DAY));if(w>=0&&w<8)wk[7-w]++});const m2=Math.max(1,...wk);
  return `<div class="card lpdash"><div class="lpdg"><div class="lpk"><b>${E.length}</b><small>حلقة حضرتها</small></div><div class="lpk"><b>${wk.slice(-4).reduce((a,b)=>a+b,0)}</b><small>في آخر 4 أسابيع</small></div><div class="lpk"><b>${S2.pts}</b><small>نقطة مدوّنة</small></div><div class="lpk"><b>${S2.lastT?esc(ymdAr(new Date(S2.lastT))):'—'}</b><small>آخر حضور</small></div></div>
   <div class="lpwk">${wk.map(v=>`<i style="height:${Math.max(4,Math.round(v*100/m2))}%" class="${v?'on':''}"></i>`).join('')}</div><small class="muted lpwkl">حضورك في آخر 8 أسابيع</small></div>`}
 return `<div class="card lpdash"><div class="lpdh"><div class="grring lpring" style="--p:${S2.pc}"><span>${S2.pc}%</span></div><div class="lpdt"><b>${S2.dn} من ${S2.tot||'؟'} ${L.src==='pod'?'حلقة':'محاضرة'}</b><small class="muted">${S2.left?'بقي '+S2.left:'أتممت البرنامج ✓'}${S2.stop?' · متوقف في '+esc(S2.stop.t||('المحاضرة '+S2.stop.n))+' عند '+lpT(S2.stop.at):''}</small></div></div>
  <div class="lpdg"><div class="lpk"><b>${lpH(S2.spent)}</b><small>وقت التعلّم</small></div><div class="lpk"><b>${lpH(S2.leftSec)}</b><small>المتبقي تقريباً</small></div><div class="lpk"><b>${S2.pace?(Math.round(S2.pace*10)/10).toLocaleString('ar'):'—'}</b><small>${L.src==='pod'?'حلقة':'محاضرة'} في الأسبوع</small></div><div class="lpk"><b>${S2.eta?esc(ymdAr(S2.eta)):'—'}</b><small>الإتمام المتوقع</small></div></div>
  ${bars}<div class="lpdf"><span>📝 ${S2.pts} نقطة</span><span>✨ ${S2.sums} ملخص</span>${S2.fw?`<span>💡 ${S2.fw} فائدة</span>`:''}<span>🕘 ${S2.lastT?esc(ymdAr(new Date(S2.lastT))):'لم تبدأ'}</span></div></div>`}
{const _pg=lpPage;lpPage=function(p){let h=_pg(p);const a=h.indexOf('<div class="card">');const b=a>=0?h.indexOf('<div class="card lpeps">',a):-1;if(a<0||b<0)return lpDash(p)+h;
 const top=h.slice(a,b),btn=(top.match(/<button class="btn w"[\s\S]*?<\/button>/)||[''])[0],path=(top.match(/<small class="muted">[\s\S]*?<\/small>/)||[''])[0];
 return h.slice(0,a)+`<div class="lppath">${path}</div>`+lpDash(p)+(btn?`<div class="lpgo2">${btn}</div>`:'')+h.slice(b)}}
/* ——— فوائد مستقلة من ملخص المحاضرة ونقاطها (v2.49، طلب يحيى) ———
   تختار نقاطاً من ملخص الحلقة أو فوائدها أو نقاطك، فتُصنَّف كل واحدة بميزان التصنيف نفسه في المكتبة وتُحفظ فائدةً مستقلة في مكتبتها ورفّها،
   موثّقة بالبرنامج والحلقة ومربوطة بأصلها، ويبقى الأصل في مجلد الحلقة كما هو. */
function lpXCands(pid,n){const C=[];const bl=t=>String(t||'').split('\n').map(l=>l.trim()).filter(l=>/^([-•*]|\d+[.)])\s+/.test(l)).map(l=>l.replace(/^([-•*]|\d+[.)])\s+/,'').replace(/\*\*/g,'').trim()).filter(t=>t.length>12);
 lpNotes(pid,n).forEach(x=>{if(x.lp.tx)return;
 if(x.lp.pn){(x.lp.pts||[]).forEach((q,i)=>C.push({k:x.id+':p'+i,o:x.id,t:'',x:q.x,from:'نقطتك'+(q.fw?' · ✓ صارت فائدة':''),pi:['pts',i]}));
  (x.lp.fws||[]).forEach((f,i)=>C.push({k:x.id+':f'+i,o:x.id,t:f.t||'',x:f.x,from:'فائدة في الملخص'+(f.fw?' · ✓ صارت فائدة':''),pi:['fws',i]}));
  (x.lp.ai||[]).forEach((a,j)=>bl(a.t).forEach((t,k)=>C.push({k:x.id+':a'+j+'_'+k,o:x.id,t:'',x:t,from:'الملخص'})));return}if(x.lp.sum||x.lp.mat){String(x.text||'').split('\n').map(l=>l.trim()).filter(l=>/^([-•*]|\d+[.)])\s+/.test(l)).forEach((l,k)=>{const t=l.replace(/^([-•*]|\d+[.)])\s+/,'').replace(/\*\*/g,'').trim();if(t.length>12)C.push({k:x.id+':'+k,o:x.id,t:'',x:t,from:'الملخص'})})}
 else C.push({k:x.id,o:x.id,t:x.lp.fw?String(x.title||''):'',x:String(x.text||''),from:x.lp.fw?'فائدة مستخرجة':'نقطتك'})});return C}
function sheetLpX(pid,n){const p=lpGet(pid),e=p&&lpEps(p).find(x=>+x.n===+n);if(!e)return;const X=S.lpX&&S.lpX.pid===pid&&+S.lpX.n===+n?S.lpX:(S.lpX={pid,n:+n,sel:{},res:{},busy:0});const C=lpXCands(pid,n);
 const pl=r=>{const L=[r].concat(r.alts||[]).filter(a=>a&&a.field);return `<select class="f lpxp" data-k="">${L.map((a,i)=>`<option value="${i}">${esc(a.field+(a.notebook?' › '+a.notebook:'')+(a.topic?' › '+a.topic:''))}</option>`).join('')}<option value="keep">↩ أبقها في مجلد الحلقة فقط</option></select>${r.why?`<small class="muted">${esc(r.why)}${r.conf&&r.conf!=='high'?' · ⚠️ يحتاج قرارك':''}</small>`:''}`};
 openSheet(`<div class="hd"><h2>↗ فوائد مستقلة</h2><button class="ib" data-act="lp_xback" data-id="${pid}" data-n="${n}">${ic('x')}</button></div>
 <small class="muted">اختر ما يستحق أن يكون فائدة مستقلة في تخصصه. تُصنَّف كل واحدة وتُحفظ في مكتبتها ورفّها، موثّقة بـ«${esc(p.title)} — ${esc(e.t||('المحاضرة '+e.n))}»، ويبقى الأصل في مجلد الحلقة.</small>
 ${C.length?`<div class="lpxl">${C.map(c=>{const r=X.res[c.k];return `<div class="lpxr ${X.sel[c.k]?'on':''}"><label class="lpxc"><input type="checkbox" data-k="${esc(c.k)}" class="lpxs" ${X.sel[c.k]?'checked':''}><span>${c.t?'<b>'+esc(c.t)+'</b><br>':''}${esc(c.x.slice(0,400))}<small class="muted"> · ${esc(c.from)}</small></span></label>${r?`<div class="lpxd" data-k="${esc(c.k)}">${pl(r).replace('data-k=""','data-k="'+esc(c.k)+'"')}</div>`:''}</div>`}).join('')}</div>
 ${X.busy?`<small class="muted">✨ يصنّف ${X.busy}…</small>`:Object.keys(X.res).length?`<button class="btn w" data-act="lp_xsave" data-id="${pid}" data-n="${n}">✓ احفظها في أماكنها</button><button type="button" class="lnk" data-act="lp_xcls" data-id="${pid}" data-n="${n}">✨ أعد التصنيف للمحدد</button>`:`<button class="btn w" data-act="lp_xcls" data-id="${pid}" data-n="${n}">✨ صنّف المحدد</button>`}`:'<small class="muted">لا نقاط ولا ملخص في هذه الحلقة بعد.</small>'}`);
 document.querySelectorAll('#sheet .lpxs').forEach(c=>c.addEventListener('change',()=>{X.sel[c.dataset.k]=c.checked;c.closest('.lpxr').classList.toggle('on',c.checked)}));
 document.querySelectorAll('#sheet .lpxp').forEach(s=>s.addEventListener('change',()=>{const r=X.res[s.dataset.k];if(r)r.pick=s.value}))}
Object.assign(A,{
 lp_x:d=>{S.lpX=null;sheetLpX(d.id,d.n)},
 lp_xback:d=>{S.lpX=null;sheetLpEp(d.id,d.n)},
 lp_xcls:async d=>{const X=S.lpX;if(!X)return;const C=lpXCands(d.id,d.n).filter(c=>X.sel[c.k]);if(!C.length){toast('اختر نقطة واحدة على الأقل');return}
  for(const c of C){X.busy=C.length-C.indexOf(c);sheetLpX(d.id,d.n);let r=null;try{r=await clsDecide(fix({text:c.x,title:c.t||autoTitle(c.x)}))}catch(e){}
   X.res[c.k]=r&&r.field?Object.assign(r,{pick:'0'}):{field:'صندوق الأفكار',notebook:'للفرز',topic:'',why:S.aiOn?'لم يتضح مكانها؛ تذهب إلى «للفرز»':'الذكاء غير متاح؛ تذهب إلى «للفرز»',conf:'low',alts:[],pick:'0'}}
  X.busy=0;sheetLpX(d.id,d.n)},
 lp_xsave:d=>{const X=S.lpX,p=lpGet(d.id),e=p&&lpEps(p).find(x=>+x.n===+d.n);if(!X||!e)return;const et=e.t||((p.lp.kind==='live'?'حلقة ':'المحاضرة ')+e.n);let n=0;
  lpXCands(d.id,d.n).filter(c=>X.sel[c.k]&&X.res[c.k]).forEach(c=>{const r=X.res[c.k];if(r.pick==='keep')return;const L=[r].concat(r.alts||[]),to=L[+r.pick||0]||r;
   const x=fix({text:c.x,title:c.t||autoTitle(c.x),type:'محاضرة',degree:'تلخيص',field:to.field,notebook:to.notebook||'',topic:to.topic||'',source:p.title+' — '+et,icon:'💡',links:[c.o]});
   S.items.unshift(x);const o=S.items.find(y=>y.id===c.o);if(o){o.links=[...new Set((o.links||[]).concat([x.id]))];if(c.pi&&o.lp&&o.lp[c.pi[0]]&&o.lp[c.pi[0]][c.pi[1]])o.lp[c.pi[0]][c.pi[1]].fw=x.id}try{logMove(x,{f:LP_LIB,nb:LP_CRS,tp:lpNoteTopic(p,e)},{f:x.field,nb:x.notebook,tp:x.topic},'فائدة مستقلة من «'+p.title+'»')}catch(z){}n++});
  if(!n){toast('لم يُحفظ شيء');return}save();S.lpX=null;toast('✓ حُفظت '+n+' فائدة مستقلة في أماكنها');sheetLpEp(d.id,d.n)}});
/* ——— v2.50: مكتبة «أكاديمية التعلّم الذاتي» شجرةً قابلة للطي (طلب يحيى) ———
   الرفوف ثم المجلدات ثم مجلداتها الفرعية ثم البطاقات، وكلها مطوية في الأساس، ويُذكر ما فتحته أثناء الجلسة. */
const lpTreeOn=()=>S.tab==='lib'&&S.fieldF===LP_LIB&&!S.q&&!S.inbox&&!S.sciShow&&!S.favV&&!S.topicF&&!S.formF&&!S.stF&&!S.ageF;
S.lpTO=S.lpTO||{};
const lpArN=(n,a1,a2,a3,a4)=>n===1?'1 '+a1:n===2?a2:n<=10?n+' '+a3:n+' '+a4;
function lpTreeNode(nb,path,name,items,depth){const k=nb+'|'+path,kids={},here=[];
 items.forEach(i=>{const seg=String(i.topic||'').split(/\s*>\s*/).filter(Boolean),base=path?path.split(' > ').length:0;
  if(seg.length>base)(kids[seg[base]]=kids[seg[base]]||[]).push(i);else here.push(i)});
 ((PREFS.subs||{})[LP_LIB+'|'+nb]||[]).forEach(s=>{const seg=String(s).split(/\s*>\s*/).filter(Boolean),base=path?path.split(' > ').length:0;if(seg.length>base&&seg.slice(0,base).join(' > ')===path&&!kids[seg[base]])kids[seg[base]]=[]});
 const order=(PREFS.tpOrder||{})[LP_LIB+'|'+nb]||[],names=Object.keys(kids).sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);if(!path&&(ia>=0||ib>=0))return (ia<0?1e4:ia)-(ib<0?1e4:ib);const na=lpEpNum(a),nb2=lpEpNum(b),ma=(a.match(/^(\d+)\./)||[])[1],mb=(b.match(/^(\d+)\./)||[])[1];if(ma&&mb)return +ma-+mb;return a.localeCompare(b,'ar')});
 const sh=LP_SH.find(x=>x[0]===name);
 const inner=names.map(n=>lpTreeNode(nb,path?path+' > '+n:n,n,kids[n],depth+1)).join('')+(here.length?`<div class="lptl">${here.slice().sort((a,b)=>(a.created||0)-(b.created||0)).map(i=>itemRow(i)).join('')}</div>`:'');
 const cnt=items.length;
 return `<details class="lpt d${Math.min(depth,3)}" data-k="${esc(k)}" ${S.lpTO[k]?'open':''}><summary><span class="lpte">${depth===0?shelfIc(LP_LIB,nb):sh?sh[1]:'📁'}</span><b class="lptn">${esc(name)}</b><small>${[names.length?lpArN(names.length,'مجلد','مجلدان','مجلدات','مجلداً'):'',cnt?lpArN(cnt,'بطاقة','بطاقتان','بطاقات','بطاقة'):''].filter(Boolean).join(' · ')}</small></summary><div class="lptc">${inner||'<small class="muted lpt0">فارغ</small>'}</div></details>`}
function lpTreeHTML(){const I=S.items.filter(i=>i.field===LP_LIB&&(!S.nbF||i.notebook===S.nbF));
 const nbs=S.nbF?[S.nbF]:ordE(Object.entries(((SHELVES.find(d=>d.n===LP_LIB)||{nb:[]}).nb||[]).concat([...new Set(I.map(i=>i.notebook||''))]).reduce((o,n)=>(o[n]=1,o),{})),(PREFS.nbOrder||{})[LP_LIB]).map(([n])=>n);
 const body=S.nbF?(()=>{const t=lpTreeNode(S.nbF,'',S.nbF,I,0);return t.replace(/^<details class="lpt d0"[^>]*>/,'<div class="lpt d0 lptroot">').replace(/<summary>[\s\S]*?<\/summary>/,'').replace(/<\/details>$/,'</div>')})():nbs.map(n=>lpTreeNode(n,'',n||'بلا رف',I.filter(i=>(i.notebook||'')===n),0)).join('');
 return `<div class="boxhd"><b>${S.nbF?'المجلدات':'الرفوف والمجلدات'}</b><span class="vwbr"><a class="lnk" data-act="lpt_all" data-v="1">افتح الكل</a> · <a class="lnk" data-act="lpt_all" data-v="0">اطوِ الكل</a></span></div><div class="lptree">${body}</div>`}
{const _b=boxesHTML;boxesHTML=function(){if(lpTreeOn())return lpTreeHTML();return _b()}}
{const _v=shView;shView=function(l){let h=_v(l);if(!lpTreeOn())return h;
 // البطاقات تظهر داخل مجلداتها في الشجرة، فلا تُكرَّر قائمةً مسطحة تحتها
 const a=h.lastIndexOf('<div id="list"');if(a>=0){h=h.slice(0,a)}h=h.replace(/<button class="btn g w more"[\s\S]*?<\/button>\s*$/,'');return h}}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('details.lpt'))S.lpTO[d.dataset.k]=d.open},true);
Object.assign(A,{lpt_all:d=>{const on=d.v==='1';document.querySelectorAll('details.lpt').forEach(x=>{x.open=on;S.lpTO[x.dataset.k]=on});if(!on)S.lpTO={}}});
