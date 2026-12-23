/* واجهة الدكتوراه الجديدة (v2.29): زر العنوان المختصر، و«الوارد والتنبيهات»، وعدادات مدمجة، وأزرار سريعة، وشعار الجامعة */
const facLogo=p=>p&&p.logo2?`<img class="unilg" src="${esc(p.logo2)}" alt="">`:'';
const uniLogo=p=>p&&p.logo?`<img class="unilg" src="${esc(p.logo)}" alt="">`:(p&&p.thesis?'⚖️':'🎓');
function phTitleShort(d){if(d.short)return d.short;const t=String(d.title||'').trim();if(!t)return 'عنوان الرسالة';
 let s=t.split(/\s+(?:وفقاً|وفقا|طبقاً|في ضوء|دراسة)\s|\s[–—-]\s|[:：]/)[0].replace(/\s+في مسائل\s+/,' في ').trim();const w=s.split(/\s+/);return w.length>7?w.slice(0,7).join(' ')+'…':s}
let PHN={on:false,list:[],at:0};
async function phNewsLoad(force){if(!cloud||!user||(!force&&PHN.at&&Date.now()-PHN.at<6e5))return;PHN.at=Date.now();
 try{const {data,error}=await sb.from('app_inbox').select('*').eq('kind','phd').order('created',{ascending:false}).limit(40);if(error)return;PHN.list=data||[];
  const {data:ck}=await sb.from('app_inbox').select('created,body').eq('key','phd_check').limit(1);PHN.check=ck&&ck[0]||null;if(S.tab==='uni'&&(S.phSec||'pdash')==='pdash')render()}catch(e){}}
function phAcadYear(){const n=new Date(),y=n.getFullYear();return n.getMonth()>=8?`${y}/${y+1}`:`${y-1}/${y}`}
function phInboxItems(p,d){const out=[],du=phdDur(d);
 /* 1) المشرف */
 ntDue().filter(x=>x.p===p.id).forEach(x=>out.push({g:'sup',e:x.e,t:x.t,s:x.s,ty:x.ty==='err'?'r':x.ty==='warn'?'y':'b',act:'ph_go',v:'psup'}));
 const W=phdWait(d);if(W.length&&!out.some(x=>x.g==='sup'&&/ملاحظات/.test(x.t)))W.slice(0,2).forEach(w=>out.push({g:'sup',e:'⏳',t:'بانتظار ملاحظات المشرف على '+phNodeLbl(w.node),s:'أُرسل منذ '+phDays(w.d)+' يوماً',ty:'b',act:'ph_go',v:'psup'}));
 /* 2) اللائحة والإجراءات */
 if(du){if(du.left>0&&du.left<=180)out.push({g:'reg',e:'🗓',t:'يجوز لك المناقشة بعد '+du.left+' يوماً',s:'في '+ymdAr(du.min)+' · المادتان 46 و47 من اللائحة',ty:'b',act:'ph_info'});
  else if(du.left<=0&&(d.proc.find(x=>x.k==='valid')||{}).st!=='done')out.push({g:'reg',e:'✅',t:'انقضى الحد الأدنى للمدة، ويجوز لك المناقشة',s:'بعد استيفاء تقرير الصلاحية وبقية الإجراءات',ty:'g',act:'ph_go',v:'pproc'});
  if(du.max&&du.maxLeft<=365)out.push({g:'reg',e:'⌛',t:'باقٍ '+du.maxLeft+' يوماً على نهاية المدة القصوى',s:ymdAr(du.max)+' · يجوز لمجلس الكلية الإبقاء مدة أخرى',ty:du.maxLeft<=120?'r':'y',act:'ph_info'})}
 const fee=d.proc.find(x=>x.k==='fee'),ay=phAcadYear();if(fee&&!String(fee.n||'').includes(ay))out.push({g:'reg',e:'💳',t:'رسوم العام الجامعي '+ay,s:fee.n?'آخر ما سُجّل: '+fee.n:'لم تُسجَّل الرسوم بعد',ty:'y',act:'ph_go',v:'pproc'});
 const nx=d.proc.find(x=>x.st!=='done'&&x.k!=='fee');if(nx)out.push({g:'reg',e:'🗂',t:'الخطوة الإجرائية التالية: '+nx.t,s:nx.st==='doing'?'قيد الإنجاز':'لم تبدأ',ty:'b',act:'ph_go',v:'pproc'});
 /* 3) الكتابة والمراجع */
 const wk=phdWeekMin('write'),di=(new Date().getDay()+1)%7,exp=Math.round((d.goal||300)*(di+1)/7);
 if(wk<exp*.6)out.push({g:'wr',e:'✍️',t:wk?'كتبت '+wk+' من '+(d.goal||300)+' دقيقة هذا الأسبوع':'لم تسجّل جلسة كتابة هذا الأسبوع',s:'المتوقع حتى اليوم نحو '+exp+' دقيقة · ابدأ جلسة الآن',ty:di>=4?'y':'b',act:'tm_open',k:'write',r:p.id});
 const L=phdLeaves(d),dr=L.filter(x=>x.st==='dr'),no=L.filter(x=>(x.st||'no')==='no');
 if(dr.length)out.push({g:'wr',e:'📝',t:dr.length+' '+(dr.length===1?'مبحث مسودة':'مباحث مسودات')+' تنتظر الإكمال',s:dr.slice(0,2).map(x=>phShort(x.t)).join('، '),ty:'b',act:'ph_go',v:'pparts'});
 else if(no.length)out.push({g:'wr',e:'➡️',t:'المبحث التالي المقترح: '+phShort(no[0].t),s:no.length+' لم تبدأ بعد',ty:'b',act:'ph_go',v:'pparts'});
 const rf=(d.refs||[]);if(!rf.length)out.push({g:'wr',e:'📚',t:'لم تُسجَّل مراجع الرسالة بعد',s:'أضفها في «الكتابة» ليتتبعها التطبيق',ty:'b',act:'ph_go',v:'pwrite'});
 /* 4) أخبار الجامعة (فحص شهري للوائح والقرارات) */
 PHN.list.filter(x=>x.key!=='phd_check').forEach(n=>out.push({g:'news',e:'🏛',t:n.title,s:(n.src||'')+(n.pub_date?' · '+n.pub_date:''),ty:n.read?'rd':'n',act:'phn_open',id:n.id}));
 const ord={r:0,y:1,n:2,b:3,g:4,rd:5};return out.sort((a,b)=>ord[a.ty]-ord[b.ty])}
const PHG=[['all','الكل'],['sup','👨‍🏫 المشرف'],['reg','🗂 اللائحة'],['wr','✍️ الكتابة'],['news','🏛 أخبار الجامعة']];
function phInbox(p,d){const all=phInboxItems(p,d),f=S.phInF||'all',L=f==='all'?all:all.filter(x=>x.g===f),hot=all.filter(x=>x.ty==='r'||x.ty==='y'||x.ty==='n').length,more=S.phInAll?L.length:4;
 const cnt=g=>all.filter(x=>x.g===g).length;
 return `<div class="card phin"><div class="phinh"><b>📥 الوارد والتنبيهات</b>${hot?`<i>${hot}</i>`:''}</div>
 <div class="phing">${PHG.map(([k,n])=>k==='all'||cnt(k)?`<button class="${f===k?'on':''}" data-act="phin_f" data-v="${k}">${n}${k!=='all'?` <small>${cnt(k)}</small>`:''}</button>`:'').join('')}</div>
 ${L.length?L.slice(0,more).map(x=>`<button class="phinr ${x.ty}" data-act="${x.act}" ${x.v?`data-v="${x.v}"`:''} ${x.id?`data-id="${x.id}"`:''} ${x.k?`data-k="${x.k}"`:''} ${x.r?`data-r="${x.r}"`:''}><span class="phine">${x.e}</span><span><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><em>‹</em></button>`).join(''):`<div class="phine0">✓ لا شيء يحتاج انتباهك الآن</div>`}
 ${L.length>4?`<button class="phinm" data-act="phin_all">${S.phInAll?'عرض أقل':'عرض الكل ('+L.length+')'}</button>`:''}
 <p class="spnote phinf">🏛 أخبار الجامعة: فحص شهري للوائح الدراسات العليا بكلية الحقوق وقرارات الجامعة والمجلس الأعلى للجامعات${PHN.check?' · آخر فحص '+ymdAr(new Date(PHN.check.created)):''}</p></div>`}
function phMini(pc,label,val,sub,cls,act,x){const r=15.5,C=2*Math.PI*r,o=C*(1-Math.max(0,Math.min(100,pc))/100);
 return `<button class="phk ${cls}" data-act="${act||'ph_info'}" ${x||''}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${r}" class="bg"/><circle cx="18" cy="18" r="${r}" class="fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${o.toFixed(1)}"/></svg><b>${val}</b><span>${label}</span>${sub?`<small>${sub}</small>`:''}</button>`}
function phdDash(p,d){phNewsLoad();const pc=phdPct(d),du=phdDur(d),wk=phdWeekMin('write'),g=d.goal||300,T=(p.tasks||[]).filter(tkOpen).sort((a,b)=>tkDue(a)-tkDue(b));
 const k1=phMini(pc,'إنجاز الرسالة',pc+'%','','k1'),
  k2=du?phMini(du.pct,du.left>0?'حتى جواز المناقشة':'يجوز لك المناقشة',du.left>0?du.left:'✓',du.left>0?'يوماً':'','k2'):phMini(0,'أدخل تاريخ التسجيل','—','','k2','ph_set'),
  k3=du&&du.max?phMini(Math.round(100*(1-du.maxLeft/Math.max(1,(du.max-new Date(d.reg+'T00:00'))/DAY))),'من المدة القصوى',du.maxLeft,'يوماً باقية','k3'):'',
  k4=phMini(Math.round(Math.min(100,wk*100/g)),'كتابة الأسبوع',wk,'من '+g+' د','k4','ph_go','data-v="pwrite"');
 const Q=[['ph_log','🗒','تسجيل تواصل',''],['tm_open','⏱','جلسة كتابة','data-k="write" data-r="'+p.id+'"'],['ph_go','📑','الأبواب والفصول','data-v="pparts"'],['ph_go','🗂','الإجراءات','data-v="pproc"'],['ph_pub','📰','الأبحاث المنشورة',''],[d.docs||d.drive?'ph_docs':'ph_set','📂','أوراقي في درايف','']];
 return `<button class="phtb" data-act="ph_info"><span class="phtl">${uniLogo(p)}</span>${p.logo2?`<span class="phtl">${facLogo(p)}</span>`:''}<span class="phtx"><small>رسالة الدكتوراه · ${esc(p.uni||'')}</small><b>${esc(phTitleShort(d))}</b>${d.sup?`<em>👨‍🏫 ${esc(d.sup)}</em>`:''}</span><i>‹</i></button>
 ${phInbox(p,d)}
 <div class="phks">${k1}${k2}${k3}${k4}</div>
 <div class="phq">${Q.map(([a,e,n,x])=>`<button data-act="${a}" ${x}><span>${e}</span>${n}</button>`).join('')}</div>
 ${phdContact(p,d)}${phdPubs(p,d)}
 ${T.length?`<div class="card"><b>🏁 القادم</b>${T.slice(0,4).map(t=>tkRow({t,p,c:null,sc:'p:'+p.id})).join('')}</div>`:''}`}
/* صفحة تفاصيل الرسالة كاملة */
function sheetPhdInfo(p){const d=phdOf(p),pc=phdPct(d),du=phdDur(d),L=phdLeaves(d),cnt=k=>L.filter(x=>(x.st||'no')===k).length;
 const def=d.defense?Math.ceil((new Date(d.defense+'T00:00').getTime()-Date.now())/DAY):null,reg=(d.proc.find(x=>x.k==='reg')||{});
 openSheet(`<div class="hd"><h2>📜 تفاصيل الرسالة</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card phinfo"><div class="phih"><span class="phtl big">${uniLogo(p)}</span>${p.logo2?`<span class="phtl big">${facLogo(p)}</span>`:''}<div><small>${esc(p.uni||'')} · ${esc(p.deg||'')} في ${esc(p.major||'')}</small><b class="phift">${esc(d.title||'لم يُكتب العنوان بعد')}</b></div></div>
 ${d.sup?`<div class="phirow"><span>👨‍🏫 المشرف</span><b>${esc(d.sup)}${d.supT?`<small>${esc(d.supT)}</small>`:''}</b></div>`:''}
 ${p.mode?`<div class="phirow"><span>🎓 نظام الدراسة</span><b>${esc(p.mode)}</b></div>`:d.mode?`<div class="phirow"><span>🎓 نظام الدراسة</span><b>${esc(d.mode)}</b></div>`:''}
 ${d.reg?`<div class="phirow"><span>📅 موافقة مجلس الكلية على التسجيل</span><b>${ymdAr(new Date(d.reg+'T00:00'))}</b></div>`:''}
 <div class="phrings">${ring(pc,pc+'%','إنجاز الرسالة','r1')}${du?ring(du.pct,du.left>0?du.left:'✓',du.left>0?'يوماً حتى جواز المناقشة':'يجوز لك المناقشة','r2'):''}</div>
 <div class="phfacts">${du?`<span>⏳ مضى على القيد <b>${durTxt(du.el)}</b></span><span>🗓 أقرب موعد للمناقشة <b>${ymdAr(du.min)}</b> (بعد ${yrsAr(d.minY)} من موافقة مجلس الكلية)</span>${du.max?`<span>⌛ نهاية المدة القصوى <b>${ymdAr(du.max)}</b> · باقٍ ${du.maxLeft} يوماً</span>`:''}`:''}${def!==null?`<span>🎓 موعد المناقشة المستهدف <b>${ymdAr(new Date(d.defense+'T00:00'))}</b> · ${def>0?'بعد '+def+' يوماً':'حان'}</span>`:''}</div>
 <div class="phst">${Object.entries(PHD_ST).map(([k,[e,n]])=>`<span>${e} ${n} <b>${cnt(k)}</b></span>`).join('')}</div>
 <div class="phq two">${d.docs?`<a href="${esc(d.docs)}" target="_blank" rel="noopener"><span>📂</span>الأوراق الإدارية</a>`:''}${d.drive?`<a href="${esc(d.drive)}" target="_blank" rel="noopener"><span>🗄</span>مكتبة الرسالة</a>`:''}</div>
 <div class="phsetl"><button class="grlnk" data-act="ph_setopen">⚙️ بيانات الرسالة وشعار الجامعة</button></div></div>`)}
/* شعارات الجامعات: يرفعها يحيى بنفسه */
function sheetUniLogo(){const P=uniProgs();openSheet(`<div class="hd"><h2>🖼 شعار الجامعة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <p class="spnote" style="margin-top:0">ارفع صورة الشعار من جهازك (PNG بخلفية شفافة أفضل). يظهر الشعار على زر البرنامج وفي رأس صفحته.</p>
 ${P.map(p=>`<div class="ulr"><span class="phtl">${uniLogo(p)}</span><span><b>${esc(p.uni||'')}</b><small>${esc(p.deg||'')}</small></span><label class="btn g">${p.logo?'تغيير':'رفع'}<input type="file" accept="image/*" hidden onchange="uniLogoSet('${p.id}',this)"></label>${p.logo?`<button class="btn g" data-act="uni_logox" data-id="${p.id}">حذف</button>`:''}</div>${p.thesis?`<div class="ulr"><span class="phtl">${facLogo(p)||'🏛'}</span><span><b>شعار الكلية</b><small>يظهر بجانب شعار الجامعة في صفحة الرسالة</small></span><label class="btn g">${p.logo2?'تغيير':'رفع'}<input type="file" accept="image/*" hidden onchange="uniLogoSet('${p.id}',this,'logo2')"></label>${p.logo2?`<button class="btn g" data-act="uni_logox" data-id="${p.id}" data-f="logo2">حذف</button>`:''}</div>`:''}`).join('')}</div>`)}
async function uniLogoSet(id,inp,fld){fld=fld||'logo';const f=inp.files&&inp.files[0];inp.value='';if(!f)return;const p=uniProgs().find(x=>x.id===id);if(!p)return;
 try{const b=await createImageBitmap(f),t=document.createElement('canvas');t.width=b.width;t.height=b.height;const tx=t.getContext('2d');tx.drawImage(b,0,0);
  /* قصّ الهوامش الفارغة (الشفافة أو البيضاء) حتى يملأ الشعار مكانه */
  let x0=t.width,y0=t.height,x1=-1,y1=-1;try{const D=tx.getImageData(0,0,t.width,t.height).data;for(let y=0;y<t.height;y++)for(let x=0;x<t.width;x++){const i=(y*t.width+x)*4,a=D[i+3];if(a>20&&!(D[i]>235&&D[i+1]>235&&D[i+2]>235)){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}}catch(e){}
  if(x1<0){x0=0;y0=0;x1=t.width-1;y1=t.height-1}const pd=Math.round(Math.max(x1-x0,y1-y0)*.03);x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(t.width-1,x1+pd);y1=Math.min(t.height-1,y1+pd);
  const w=x1-x0+1,h=y1-y0+1,k=Math.min(1,360/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(t,x0,y0,w,h,0,0,c.width,c.height);
  let u=c.toDataURL('image/png');if(u.length>90000)u=c.toDataURL('image/webp',.9);if(u.length>120000)u=c.toDataURL('image/jpeg',.85);p[fld]=u;if(fld==='logo')p.logoT=1;prefsSave();sheetUniLogo();render();toast('✓ حُفظ الشعار')}catch(e){toast('تعذّرت قراءة الصورة')}}
/* المستجدات */
function sheetPhNews(id){const n=PHN.list.find(x=>String(x.id)===String(id));if(!n)return;
 openSheet(`<div class="hd"><h2>🏛 من أخبار الجامعة</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <b style="font-size:17px;line-height:1.7;display:block">${esc(n.title)}</b><p class="spnote" style="margin:4px 0 10px">${esc(n.src||'')}${n.pub_date?' · '+esc(n.pub_date):''} · وصل ${ymdAr(new Date(n.created))}</p>
 <div style="white-space:pre-wrap;line-height:1.9">${esc(n.body||'')}</div>
 ${n.url?`<a class="btn g w" style="width:100%;margin-top:12px;display:block;text-align:center" href="${esc(n.url)}" target="_blank" rel="noopener">🔗 افتح المصدر</a>`:''}
 <p class="spnote">المصدر هو المرجع؛ راجعه قبل أي إجراء.</p></div>`);
 if(!n.read){n.read=true;try{sb.from('app_inbox').update({read:true}).eq('id',n.id).then(()=>{},()=>{})}catch(e){}if(S.tab==='uni')render()}}
Object.assign(A,{
 ph_info:()=>{const p=uniSelP();if(p)sheetPhdInfo(p)},
 phin_f:d=>{S.phInF=d.v;S.phInAll=false;render()},
 phin_all:()=>{S.phInAll=!S.phInAll;render()},
 phn_open:d=>sheetPhNews(d.id),
 ph_docs:()=>{const p=uniSelP(),d=p&&phdOf(p);const u=d&&(d.docs||d.drive);if(u)window.open(u,'_blank','noopener')},
 ph_pub:()=>{const el=document.querySelector('.phpubs')||[...document.querySelectorAll('.card b')].find(b=>/الأبحاث المنشورة/.test(b.textContent));if(el)(el.closest('.card')||el).scrollIntoView({behavior:'smooth',block:'start'})},
 uni_logo:()=>sheetUniLogo(),
 uni_logox:d=>{const p=uniProgs().find(x=>x.id===d.id);if(p){delete p[d.f||'logo'];prefsSave();sheetUniLogo();render()}}
});

A.ph_setopen=()=>sheetSettings('study');

/* قصّ هوامش الشعارات المحفوظة قبل الإصدار 2.32 مرة واحدة */
async function uniLogoTrimOld(){try{const P=uniProgs().filter(p=>p.logo&&!p.logoT);if(!P.length)return;let ch=0;
 for(const p of P){const im=new Image();im.src=p.logo;await im.decode();const t=document.createElement('canvas');t.width=im.naturalWidth;t.height=im.naturalHeight;const tx=t.getContext('2d');tx.drawImage(im,0,0);const D=tx.getImageData(0,0,t.width,t.height).data;
  let x0=t.width,y0=t.height,x1=-1,y1=-1;for(let y=0;y<t.height;y++)for(let x=0;x<t.width;x++){const i=(y*t.width+x)*4;if(D[i+3]>20&&!(D[i]>235&&D[i+1]>235&&D[i+2]>235)){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  p.logoT=1;if(x1<0)continue;const pd=Math.round(Math.max(x1-x0,y1-y0)*.03);x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(t.width-1,x1+pd);y1=Math.min(t.height-1,y1+pd);
  if(x1-x0+1<t.width-4||y1-y0+1<t.height-4){const c=document.createElement('canvas');c.width=x1-x0+1;c.height=y1-y0+1;c.getContext('2d').drawImage(t,x0,y0,c.width,c.height,0,0,c.width,c.height);p.logo=c.toDataURL('image/png')}ch=1}
 if(ch){prefsSave();render()}}catch(e){}}
