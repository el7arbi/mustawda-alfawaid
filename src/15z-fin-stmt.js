/* ——— 3.32: كشف الحساب (بلاغ يحيى 31 ديسمبر 2026: «حاولت إضافته ولم أتمكن») ———
   كان الكشف يُقرأ ملفاً واحداً في طلب واحد طويل، فإن أُقفلت المالية أو خرج يحيى من التطبيق أثناء القراءة ضاع كل شيء، ولا يقبل إلا صورة واحدة، ولا يفتح الملف المحمي بكلمة مرور.
   صار: ملف PDF أو Excel، أو صور صفحاته معاً بأي ترتيب، وتُقرأ صفحة صفحة، وما قُرئ يبقى في الذاكرة خلف القفل حتى يراجعه.
   ثم يُضبط الكشف برصيد كل سطر، ويُطابَق مع المسجَّل: المسجَّل يُترك، والتحويل بين حساباته لا يُحسب مصروفاً، وسداد البطاقة يُربط بالتزامها، وما سُجّل ولم يخصمه البنك يُنبَّه عليه.
   لا يُحفظ الملف ولا صوره ولا كلمة مروره، ولا يخرج من الخادم إلا آخر أربعة أرقام. */
const KST={st:'',acc:'',pages:[],res:[],rows:[],files:[],err:'',n:0};
function kstClear(){Object.assign(KST,{st:'',acc:'',pages:[],res:[],rows:[],files:[],err:'',n:0,l4:'',close:null,sel:null,run:0,ok:0,bad:0,all:0});FIN.kstPw=''}
{const _o=logout;logout=async function(){kstClear();return _o.apply(this,arguments)}}
const kstR=v=>Math.round((+v||0)*100)/100;
const KST_N=n=>n===1?'صفحة واحدة':n===2?'صفحتان':n<11?n+' صفحات':n+' صفحة';
const KST_M=n=>n===1?'حركة واحدة':n===2?'حركتان':n<11?n+' حركات':n+' حركة';
/* حقل الملفات ثابت في الصفحة: إعادة رسم المالية والملفات مفتوحة كانت تزيله، فلا يصل الاختيار */
function kstPick(k){let i=document.getElementById('kst_f');if(!i){i=document.createElement('input');i.type='file';i.id='kst_f';i.style.display='none';document.body.appendChild(i);i.onchange=()=>{const F=[...(i.files||[])];i.value='';if(F.length)kstFiles(F)}}
 i.multiple=k==='img';i.accept=k==='img'?'image/*':'.pdf,application/pdf,.csv,.xlsx,.xls';i.click()}
async function kstFiles(F){KST.files=F;KST.res=[];KST.rows=[];KST.err='';KST.sel=null;KST.st='read';KST.n=0;KST.pages=[];kstShow();
 try{KST.pages=await kstPages(F);if(!KST.pages.length)throw new Error('الملف فارغ أو لا يُقرأ')}catch(e){if(e&&e.name==='PasswordException'){KST.st='pw';KST.err=e.code===2?'كلمة المرور غير صحيحة':'';kstShow();return}KST.st='err';KST.err='تعذّر فتح الملف: '+(e.message||e);kstShow();return}
 kstRead()}
/* الصفحات: نص كل صفحة بأسطرها، والصفحة المصوّرة صورة */
async function kstPages(F){const P=[];for(const f of F){const n=(f.name||'').toLowerCase();
  if(/^image\//.test(f.type)||/\.(jpe?g|png|heic|webp)$/.test(n)){P.push({img:await imgToJpeg(f)});continue}
  if(/\.pdf$/.test(n)||f.type==='application/pdf'){const L=await pdfJs(),doc=await L.getDocument({data:await f.arrayBuffer(),password:FIN.kstPw||undefined}).promise;
   for(let i=1;i<=Math.min(doc.numPages,40);i++){const pg=await doc.getPage(i),c=await pg.getTextContent(),R={};c.items.forEach(x=>{if(!String(x.str).trim())return;const y=Math.round(x.transform[5]/3);(R[y]=R[y]||[]).push([x.transform[4],x.str])});
    const t=Object.keys(R).map(Number).sort((a,b)=>b-a).map(y=>R[y].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('  ')).join('\n');
    if(t.replace(/\s/g,'').length>60)P.push({text:t});else{const v=pg.getViewport({scale:2}),cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height;await pg.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;P.push({img:cv.toDataURL('image/jpeg',.85)})}}
   FIN.kstPw='';continue}
  const L=(await finStmtText(f)).split('\n').filter(x=>x.replace(/[,\s]/g,''));for(let i=0;i<L.length;i+=60)P.push({text:(i?L[0]+'\n':'')+L.slice(i,i+60).join('\n')})}
 return P.slice(0,60)}
/* القراءة صفحة صفحة، اثنتان معاً. وما انقطع بخروج التطبيق يُعاد حين يعود */
async function kstAsk(p,t){try{return await aiJ('finx',Object.assign({kind:'bank',cats:FIN_OUT.map(c=>c[0]),today:finToday()},p))}catch(e){if((t||0)>=2)throw e;await aiVisible();await new Promise(r=>setTimeout(r,700*((t||0)+1)));return kstAsk(p,(t||0)+1)}}
async function kstRead(){const run=KST.run=Date.now()+Math.random();KST.st='read';KST.err='';kstShow();let i=0;
 const w=async()=>{while(i<KST.pages.length){const k=i++;if(KST.res[k])continue;try{const r=await kstAsk(KST.pages[k]);if(KST.run!==run)return;KST.res[k]=r;KST.n++;kstProg()}catch(e){if(KST.run!==run)return;KST.err=e.message||String(e)}}};
 await Promise.all([w(),w()]);if(KST.run!==run)return;
 if(KST.pages.some((_,k)=>!KST.res[k])){KST.st='err';kstShow();return}
 kstBuild();KST.st=KST.rows.length?'rev':'none';if(VAULT.open&&S.tab==='fin')kstShow();else toast(KST.rows.length?'📄 قرأتُ الكشف. افتح الإدارة المالية لتراجعه':'لم أجد حركات في الكشف')}
function kstProg(){const b=document.querySelector('#sheet .kstb i'),t=document.querySelector('#sheet .kstn');if(b)b.style.width=Math.round(KST.n*100/Math.max(1,KST.pages.length))+'%';if(t)t.textContent=`قُرئت ${KST.n} من ${KST.pages.length}`}
/* ترتيب الصفحات بتاريخها، وحذف المتكرر بين صورتين متداخلتين، ثم ضبط الاتجاه بالرصيد */
function kstBuild(){const P=KST.res.map(r=>({r,L:(r.items||[]).filter(x=>x.a>0&&/^\d{4}-\d\d-\d\d$/.test(x.d))})).filter(p=>p.L.length);
 P.forEach(p=>{if(p.L[0].d>p.L[p.L.length-1].d)p.L.reverse()});P.sort((a,b)=>a.L[0].d<b.L[0].d?-1:a.L[0].d>b.L[0].d?1:a.L[a.L.length-1].d<b.L[b.L.length-1].d?-1:1);
 const seen=new Set();let R=[];P.forEach((p,pi)=>p.L.forEach(x=>{const k=x.b!=null?[x.d,x.a,x.b].join('|'):null;if(k&&seen.has(k))return;if(k)seen.add(k);R.push({...x,pi})}));
 const op=KST.res.map(r=>r.open).find(v=>v!=null);const run=L=>{let prev=op==null?null:+op,ok=0,bad=0;L.forEach(x=>{x.chk=0;if(x.b!=null&&prev!=null){const i=kstR(prev+x.a),o=kstR(prev-x.a);if(Math.abs(i-x.b)<0.011){x.dir='in';x.chk=1}else if(Math.abs(o-x.b)<0.011){x.dir='out';x.chk=1}if(x.chk)ok++;else bad++}prev=x.b!=null?+x.b:prev==null?null:prev+(x.dir==='in'?x.a:-x.a)});return {ok,bad}};
 /* حركات اليوم الواحد قد تأتي معكوسة في بعض الكشوف: يُؤخذ الترتيب الأصح رصيداً */
 let c=run(R);if(c.bad){const G={};R.forEach(x=>(G[x.d]=G[x.d]||[]).push(x));const Q=Object.keys(G).sort().flatMap(d=>G[d].slice().reverse()),dir=R.map(x=>x.dir),c2=run(Q);if(c2.bad<c.bad){R=Q;c=c2}else c=run(R)}
 /* قسط خُصم ثم رُدّ: يلغي أحدهما الآخر */
 R.forEach((x,i)=>{if(x.t!=='ret'||x.dir!=='in')return;const y=R.slice(0,i).reverse().find(z=>!z.void&&z.dir==='out'&&Math.abs(z.a-x.a)<0.011&&(new Date(x.d)-new Date(z.d))<=6*864e5);if(y)x.void=y.void=1});
 R.forEach((x,i)=>{x.id='k'+i});KST.rows=R;KST.ok=c.ok;KST.bad=c.bad;const lb=[...R].reverse().find(x=>x.b!=null);KST.close=lb?+lb.b:(KST.res.map(r=>r.close).filter(v=>v!=null).pop()??null);
 KST.l4=KST.res.map(r=>r.l4).find(Boolean)||'';const ac=finAccMatch(KST.l4)||finAccMatch((R.find(x=>x.c4&&x.t==='buy')||{}).c4);if(ac)KST.acc=ac.id}
const kstTs=d=>new Date(d+'T12:00').getTime();
/* المطابقة مع المسجَّل في المالية */
function kstMatch(){const A1=KST.acc,ac=finAcc(A1),used=new Set(),D=864e5,out=[];const own=finAccs().filter(a=>a.id!==A1&&a.t!=='fin');
 const near=(x,f,n)=>FIN.tx.filter(t=>!used.has(t.id)&&Math.abs(finTxA(t)-x.a)<0.011&&Math.abs(t.ts-kstTs(x.d))<=n*D&&f(t)).sort((p,q)=>Math.abs(p.ts-kstTs(x.d))-Math.abs(q.ts-kstTs(x.d)))[0];
 const same=t=>!t.meta||!t.meta.acc||!A1||t.meta.acc===A1;
 KST.rows.forEach(x=>{if(x.void){x.s='void';return}const inn=x.dir==='in';x.tx='';x.ob='';x.oth='';
  let m=near(x,t=>t.kind==='tr'&&(inn?(t.meta||{}).to===A1:(t.meta||{}).acc===A1),3.5)||near(x,t=>t.kind===(inn?'in':'out')&&same(t),t0(x))||(x.t==='inst'&&near(x,t=>t.meta&&t.meta.autob&&same(t),12));
  if(m){used.add(m.id);x.s='ok';x.tx=m.id;return}
  {const g=!inn&&ubGrpTx(x.a,kstTs(x.d),used);if(g){g.forEach(t=>used.add(t.id));x.s='ok';x.tx=g[0].id;x.txs=g.map(t=>t.id);return}}
  if(x.t==='own'){const w=near(x,t=>t.kind===(inn?'out':'in')&&t.meta&&t.meta.acc&&t.meta.acc!==A1&&!t.meta.ob&&finAcc(t.meta.acc),2.5);if(w){used.add(w.id);x.s='fix';x.tx=w.id;x.oth=w.meta.acc;return}}
  x.s='new';
  if(x.t==='own'){const l=FIN.tx.find(t=>t.kind==='tr'&&t.meta&&(inn?t.meta.to===A1&&t.meta.acc:t.meta.acc===A1&&t.meta.to));x.oth=l?(inn?l.meta.acc:l.meta.to):((own.find(a=>a.t==='cur'&&a.id!=='')||{}).id||'')}
  else if(!inn){const cc=x.c4&&x.t==='card'?finAccs().find(a=>a.t==='cc'&&a.l4===x.c4):null;let o=cc?FIN.ob.find(z=>crpIs(z)&&z.meta.card===cc.id):null;
   if(!o&&(x.t==='inst'||x.t==='card'))o=FIN.ob.find(z=>z.kind!=='xfer'&&!dbiIs(z)&&Math.abs(obAed(z)-x.a)<0.011&&(!(z.meta||{}).acc||z.meta.acc===A1));if(o)x.ob=o.id}
  if(!x.cat0){const nm=x.m||x.x||'',kn=!inn&&fmKnown(nm);x.cat0=1;x.cat=inn?(x.t==='sal'?'راتب':FIN_IN.some(c=>c[0]===x.cat)?x.cat:'دخل إضافي'):kn||(FIN_OUT.some(c=>c[0]===x.cat)?x.cat:'أخرى')}});
 function t0(x){return x.t==='inst'||x.t==='card'?6:3.5}
 const a=kstTs(KST.rows[0].d)-D/2,b=kstTs(KST.rows[KST.rows.length-1].d)+D/2;
 KST.miss=A1?FIN.tx.filter(t=>!used.has(t.id)&&t.ts>=a&&t.ts<=b&&t.meta&&(t.meta.acc===A1||(t.kind==='tr'&&t.meta.to===A1))):[];
 let cy=0;try{cy=+finCycStart(finMoKey(Date.now()))}catch(e){}KST.cy=cy;if(!KST.sel)KST.sel=new Set(KST.rows.filter(x=>x.s==='fix'||(x.s==='new'&&(!cy||kstTs(x.d)>=cy-D))).map(x=>x.id));
 return ac}
const kstNm=x=>x.t==='own'?'تحويل بين حساباتي':x.t==='card'&&x.c4?'سداد بطاقة ••'+x.c4:x.m||x.x||(x.dir==='in'?'إيداع':'خصم');
function kstRow(x){const on=KST.sel.has(x.id),o=x.ob&&FIN.ob.find(z=>z.id===x.ob),tx=x.tx&&FIN.tx.find(t=>t.id===x.tx);let h='';
 if(x.s==='fix')h=`<small class="kstw">مسجّل «${esc(tx.kind==='in'?'دخلاً':'مصروفاً')}»، وهو تحويل بين حساباتك. يُصحَّح.</small>`;
 else if(x.t==='own')h=`<label class="kstl"><span>↔️ تحويل ${x.dir==='in'?'من':'إلى'}</span><select class="f kstoa" data-id="${x.id}">${finAccs().filter(a=>a.id!==KST.acc&&a.t!=='fin').map(a=>`<option value="${a.id}" ${a.id===x.oth?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}<option value="" ${x.oth?'':'selected'}>ليس تحويلاً بين حساباتي</option></select></label>`;
 else if(o)h=`<small class="kstw">${crpIs(o)?'💳 '+esc(kstOld(x,o)?'سداد سابق للبطاقة، يُسجَّل ولا يغيّر المستحق':crpKind(x,o)):'🏦 '+esc(o.title.replace(/\s*\([^)]*\)\s*$/,''))}</small>`;
 else h=`<select class="frs kstc" data-id="${x.id}" aria-label="البند">${(x.dir==='in'?FIN_IN:FIN_OUT).map(([c,e])=>`<option value="${esc(c)}" ${c===x.cat?'selected':''}>${e} ${esc(c)}</option>`).join('')}</select>`;
 return `<div class="fr ${on?'on':''}"><button type="button" class="frc" data-act="kst_tg" data-id="${x.id}" aria-label="تحديد" aria-pressed="${on}">${on?'✓':''}</button><span class="frt"><b>${esc(kstNm(x))}</b><small>${esc(finDM(kstTs(x.d)))}${x.c4?' · ••'+esc(x.c4):''}${x.chk?'':KST.ok&&x.b!=null&&x!==KST.rows[0]?' · ⚠️ راجع المبلغ':''}</small>${h}</span><b class="fta ${x.dir==='in'?'in':''}">${finAmt(x.a,x.dir==='in'?'in':'out')}</b></div>`}
/* سداد من كشف سابق لا يمس التزام هذا الشهر */
const kstOld=(x,o)=>kstTs(x.d)<o.due-(crpIs(o)?26:20)*864e5||!!(KST.cy&&kstTs(x.d)<KST.cy-864e5);
function crpKind(x,o){const V=crpV(o);return Math.abs(x.a-V.full)<0.011?'السداد الكامل للبطاقة':V.min&&Math.abs(x.a-V.min)<0.011?'الحد الأدنى للبطاقة، والباقي '+crpF(kstR(V.full-x.a)):'سداد للبطاقة'}
const kstLine=x=>`<div class="kv"><span>${esc(kstNm(x))} <small class="muted">${esc(finDM(kstTs(x.d)))}</small></span><span class="${x.dir==='in'?'pos':''}">${finAmt(x.a,x.dir==='in'?'in':'out')}</span></div>`;
function kstShow(){if(!VAULT.open||S.tab!=='fin')return;const hd=t=>`<div class="hd"><h2>📄 ${t}</h2><button class="ib" data-act="kst_x" aria-label="إغلاق">${ic('x')}</button></div>`,s=KST.st;
 const ac0=finAcc(KST.acc);
 if(!s){const L=finAccs().filter(a=>a.t!=='fin');return openSheet(`${hd('كشف حساب')}
  ${L.length?`<label class="l" for="kst_a">لأي حساب؟</label><select id="kst_a" class="f"><option value="">يعرفه التطبيق من الكشف</option>${L.map(a=>`<option value="${a.id}" ${KST.acc===a.id?'selected':''}>${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}
  <div class="kstp"><button type="button" class="btn" data-act="kst_pick" data-k="pdf">📄 ملف PDF أو Excel</button><button type="button" class="btn g" data-act="kst_pick" data-k="img">🖼 صور الصفحات</button></div>
  <p class="spnote">اختر صور الصفحات كلها معاً، بأي ترتيب. ولا يُحفظ الملف ولا الصور، بل الحركات التي تعتمدها فقط.</p>`)}
 if(s==='pw')return openSheet(`${hd('الملف محمي')}<p class="spnote">اكتب كلمة مرور الكشف كما أرسلها البنك. تُستعمل على جهازك وحده ولا تُحفظ.</p><input id="kst_pw" class="f" type="password" autocomplete="off" aria-label="كلمة مرور الملف">${KST.err?`<div class="spnote kstw">${esc(KST.err)}</div>`:''}<button class="btn w" style="margin-top:10px" data-act="kst_pwok">افتح الكشف</button>`);
 if(s==='read')return openSheet(`${hd('يقرأ الكشف')}<div class="kstb"><i style="width:${Math.round(KST.n*100/Math.max(1,KST.pages.length||1))}%"></i></div><p class="spnote kstn">${KST.pages.length?`قُرئت ${KST.n} من ${KST.pages.length}`:'يفتح الملف…'}</p><p class="spnote">لك أن تغلق النافذة. وإن خرجت من التطبيق أو أُقفلت المالية فلا يضيع ما قُرئ.</p>`);
 if(s==='err')return openSheet(`${hd('لم تكتمل القراءة')}<div class="spnote kstw">${esc(KST.err||'تعذّرت القراءة')}</div>${KST.n?`<p class="spnote">قُرئت ${KST.n} من ${KST.pages.length}، وتُكمل من حيث توقفت.</p>`:''}<button class="btn w" data-act="${KST.pages.length?'kst_go':'kst_new'}">🔄 ${KST.pages.length?'أكمل القراءة':'اختر ملفاً آخر'}</button>${KST.pages.length?'<button class="btn g w" style="margin-top:8px" data-act="kst_new">ابدأ من جديد</button>':''}`);
 if(s==='none')return openSheet(`${hd('لم أجد حركات')}<p class="spnote">تأكد أن الصفحات فيها جدول الحركات، وأن الصور واضحة.</p><button class="btn w" data-act="kst_new">اختر ملفاً آخر</button>`);
 if(!FIN.loaded)return;const ac=kstMatch(),R=KST.rows,N=R.filter(x=>x.s==='new'||x.s==='fix'),nw=N.filter(x=>!KST.cy||kstTs(x.d)>=KST.cy-864e5||x.s==='fix'),od=N.filter(x=>!nw.includes(x)),ok=R.filter(x=>x.s==='ok'),vo=R.filter(x=>x.void),n=KST.sel.size;
 const top=document.querySelector('#sheet.on .kstz')?($('#sheet').scrollTop||0):0;
 openSheet(`${hd('مراجعة الكشف')}<div class="kstz"></div>
 <div class="card ksth"><b>${ac?esc(finAccName(ac))+(ac.l4?' ••'+esc(ac.l4):''):'الحساب غير محدد'}</b><small>${esc(finDM(kstTs(R[0].d)))} – ${esc(finDM(kstTs(R[R.length-1].d)))} · ${KST_M(R.length)}</small>${KST.close!=null?`<div class="kv"><span>رصيد الكشف</span><b>${crpF(KST.close)}</b></div>`:''}<small class="${KST.bad?'kstw':'pos'}">${KST.bad?`⚠️ ${KST_M(KST.bad)} لا يطابق رصيدها ما قبلها، راجعها`:KST.ok?'✓ طابقت الأرصدة سطراً سطراً':''}</small></div>
 ${ac?'':`<label class="l" for="kst_a">لأي حساب هذا الكشف؟</label><select id="kst_a" class="f"><option value="">اختر</option>${finAccs().filter(a=>a.t!=='fin').map(a=>`<option value="${a.id}">${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`}
 ${nw.length?`<div class="sec"><span>تحتاج تسجيلاً (${nw.length})</span></div><div class="card fnrl">${nw.map(kstRow).join('')}</div>`:'<div class="spnote" style="margin-top:10px">✓ لا جديد في هذه الدورة، كل حركاتها مسجّلة.</div>'}
 ${KST.miss.length?`<div class="sec"><span>مسجّلة ولم تظهر في الكشف (${KST.miss.length})</span></div><div class="card">${KST.miss.map(t=>`<div class="kstm"><span><b>${esc(t.note||t.cat)}</b><small>${esc(finDM(t.ts))} · ${t.meta.autob?'سُجّل سدادها وحده، ولم يخصمها البنك بعد':'قد تكون من حساب آخر أو لم تُخصم بعد'}</small></span><b>${crpF(t.amount)}</b>${t.meta.autob?`<button type="button" class="btn g" data-act="kst_back" data-id="${t.id}">↶ لم تُخصم بعد</button>`:`<button type="button" class="btn g" data-act="fn_tx" data-id="${t.id}">افتحها</button>`}</div>`).join('')}</div>`:''}
 ${od.length?`<details class="obg pd" ${KST.odo?'open':''} id="kst_od"><summary class="obgh"><span>قبل دورة الراتب الحالية</span><small>${od.length} ⌄</small></summary><button type="button" class="lnk" data-act="kst_all">${od.every(x=>KST.sel.has(x.id))?'ألغِ تحديدها':'حدّدها كلها'}</button><div class="fnrl">${od.map(kstRow).join('')}</div></details>`:''}
 ${ok.length?`<details class="obg pd"><summary class="obgh"><span>✓ مسجّلة من قبل</span><small>${ok.length} ⌄</small></summary>${ok.map(kstLine).join('')}</details>`:''}
 ${vo.length?`<details class="obg pd"><summary class="obgh"><span>خُصمت ثم رُدّت</span><small>${vo.length} ⌄</small></summary>${vo.map(kstLine).join('')}<p class="spnote">يلغي بعضها بعضاً، فلا تُسجَّل.</p></details>`:''}
 <button class="btn w" style="margin-top:14px" data-act="kst_save">${n?'✓ سجّل '+KST_M(n)+(KST.close!=null?' وحدّث الرصيد':''):KST.close!=null?'✓ حدّث الرصيد فقط':'✓ انتهيت'}</button>
 <button class="btn g w" style="margin-top:8px" data-act="kst_drop">تجاهل الكشف</button>`);
 const dt=$('#kst_od');if(dt)dt.ontoggle=()=>{KST.odo=dt.open};const sa=$('#kst_a');if(sa)sa.onchange=()=>{KST.acc=sa.value;KST.sel=null;kstShow()};
 document.querySelectorAll('#sheet .kstc').forEach(s2=>s2.onchange=()=>{const x=R.find(r=>r.id===s2.dataset.id);if(x)x.cat=s2.value});
 document.querySelectorAll('#sheet .kstoa').forEach(s2=>s2.onchange=()=>{const x=R.find(r=>r.id===s2.dataset.id);if(!x)return;if(!s2.value){x.t=x.dir;x.cat0=0;kstShow()}else x.oth=s2.value});
 if(top)$('#sheet').scrollTop=top}
/* الحفظ */
async function kstSave(){const L=KST.rows.filter(x=>KST.sel.has(x.id)&&(x.s==='new'||x.s==='fix')),A1=KST.acc,ac=finAcc(A1),F=finSet();let n=0;KST.busy=1;
 for(const x of L){const ts=Math.min(kstTs(x.d),Date.now()),inn=x.dir==='in';let done=null;
  if(x.s==='fix'){const t=FIN.tx.find(z=>z.id===x.tx);if(!t)continue;const from=inn?t.meta.acc:A1,to=inn?A1:t.meta.acc,r={...t,kind:'tr',cat:'تحويل بين حساباتي',note:'تحويل بين حساباتي',meta:{...t.meta,acc:from,to,bank:1}};delete r.meta.card4;delete r.meta.dis;if(await finPut('fin_tx',r)){Object.assign(t,r);n++;x.s='ok'}continue}
  if(x.t==='own'&&x.oth){done={kind:'tr',cat:'تحويل بين حساباتي',note:'تحويل بين حساباتي',meta:{acc:inn?x.oth:A1,to:inn?A1:x.oth,bank:1}}}
  else if(x.ob){const o=FIN.ob.find(z=>z.id===x.ob);if(o){const old=kstOld(x,o);if(crpIs(o)){const V=crpV(o);if(await crpPay(o,{v:x.a,acc:A1,ts,old,bank:1,keep:1,mode:Math.abs(x.a-V.full)<0.011?'full':V.min&&Math.abs(x.a-V.min)<0.011?'min':'oth'})){n++;x.s='ok'}continue}
    if(!old&&!obLastTx(o)){const k=await A.fn_ob_paid({id:o.id,q:1}),t=k&&obLastTx(o);if(t){t.ts=ts;t.src='stmt';t.meta={...t.meta,acc:A1||t.meta.acc,bank:1};await finPut('fin_tx',t);n++;x.s='ok'}continue}
    done={kind:'out',cat:o.cat,note:o.title,ent:o.ent,meta:{ob:o.id,acc:A1,bank:1}}}}
  if(!done)done={kind:inn?'in':'out',cat:x.cat,note:kstNm(x),meta:Object.assign({acc:A1,bank:1},x.c4?{card4:x.c4}:{})};
  if(!done.meta.acc)delete done.meta.acc;const tx={id:finUid(),ts,amount:x.a,cur:F.cur,ent:done.ent||(ac&&ac.ent)||'me',src:'stmt',created:Date.now(),kind:done.kind,cat:done.cat,note:done.note,meta:done.meta};
  if(await finPut('fin_tx',tx)){FIN.tx.unshift(tx);n++;x.s='ok'}}
 /* 3.41: حركة في الكشف سُجّلت هنا بتاريخ بعد آخر أيامه تُطرح من رصيده مرة ثانية، فتأخذ تاريخ البنك.
    وحركة اليوم لا تُختم بالظهر قبل أن يحين (ts في الحلقة أعلاه)، للسبب نفسه */
 if(ac&&KST.close!=null&&KST.rows.length){const e=new Date(KST.rows[KST.rows.length-1].d+'T23:59:59').getTime();for(const x of KST.rows)if(x.s==='ok')for(const id of x.txs||[x.tx]){const t=id&&FIN.tx.find(z=>z.id===id);if(t&&t.ts>e&&t.meta&&t.meta.acc===ac.id){t.ts=Math.min(kstTs(x.d),Date.now());await finPut('fin_tx',t)}}}
 if(ac){ac.lastSt=Date.now();if(KST.close!=null){const ld=KST.rows[KST.rows.length-1].d,e=new Date(ld+'T23:59:59').getTime();ac.bal=ac.t==='cc'?Math.abs(KST.close):KST.close;ac.bts=ld===finToday()?Date.now():Math.min(e,Date.now())}prefsSave()}
 const it=KST.rows.filter(x=>!x.void).map(x=>({date:x.d,amount:x.a,kind:x.dir==='in'?'in':'out',merchant:kstNm(x),note:x.x||'',cat:x.cat||x.t}));FIN.lastStmt={acc:A1,name:ac?finAccName(ac):'كشف حساب',ts:Date.now(),items:it};
 kstClear();KST.busy=0;render();
 openSheet(`<div class="hd"><h2>✓ اكتمل الكشف</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><div class="card"><b>${n?'سُجّلت '+KST_M(n):'لم تُسجَّل حركات جديدة'}</b>${ac&&ac.bal!=null?`<div class="kv"><span>رصيد ${esc(finAccName(ac))} الآن</span><b>${crpF(finAccBal(ac))}</b></div>`:''}</div>${S.aiOn?'<button class="btn ai w" data-act="st_rep">🤖 حلّل الكشف وأعدّ تقريراً</button>':''}<button class="btn g w" style="margin-top:8px" data-act="close">تم</button>`)}
Object.assign(A,{
 st_pick:()=>A.st_for({a:''}),
 st_for:d=>{if(!S.aiOn){toast('قراءة الكشف تحتاج تفعيل الذكاء');return}if(KST.st&&KST.st!=='none'&&(!d.a||!KST.acc||d.a===KST.acc)){kstShow();return}kstClear();KST.acc=d.a||'';kstShow()},
 kst_pick:d=>{const s=$('#kst_a');if(s)KST.acc=s.value;kstPick(d.k)},
 kst_pwok:()=>{const v=($('#kst_pw')||{}).value||'';if(!v)return;FIN.kstPw=v;kstFiles(KST.files)},
 kst_go:()=>kstRead(),kst_new:()=>{const a=KST.acc;kstClear();KST.acc=a;kstShow()},
 kst_x:()=>{if(!KST.st||KST.st==='none'||(KST.st==='err'&&!KST.pages.length)||KST.st==='pw')kstClear();closeSheet();if(S.tab==='fin')render()},
 kst_drop:()=>{if(!confirm('تجاهل هذا الكشف؟ لا يُسجَّل منه شيء.'))return;kstClear();closeSheet();render()},
 kst_open:()=>kstShow(),
 kst_tg:d=>{KST.sel.has(d.id)?KST.sel.delete(d.id):KST.sel.add(d.id);kstShow()},
 kst_all:()=>{const L=KST.rows.filter(x=>x.s==='new'&&KST.cy&&kstTs(x.d)<KST.cy-864e5),all=L.every(x=>KST.sel.has(x.id));L.forEach(x=>all?KST.sel.delete(x.id):KST.sel.add(x.id));KST.odo=true;kstShow()},
 kst_save:(d,el)=>{if(KST.busy)return;if(!KST.acc&&!confirm('لم تحدد الحساب، فلن يتحدّث رصيد أي حساب. هل تسجّل الحركات؟'))return;if(el){el.disabled=true;el.textContent='يسجّل…'}return kstSave()},
 /* قسط سُجّل سداده وحده ولم يخصمه البنك: يعود غير مسدّد بموعده */
 kst_back:async d=>{const t=FIN.tx.find(z=>z.id===d.id),o=t&&FIN.ob.find(z=>z.id===t.meta.ob);if(!t)return;if(o){const m={...(o.meta||{})};if(o.kind==='loan'&&m.bal!=null)m.bal=kstR(+m.bal+t.amount);const r={...o,active:true,due:t.meta.due||obBack(o.freq,o.due),meta:m};if(!(await finPut('fin_ob',r)))return;Object.assign(o,r)}
  if(!(await finDel('fin_tx',t.id)))return;FIN.tx=FIN.tx.filter(z=>z!==t);if(o)obCard(o,t.amount);render();kstShow();toast('↶ عاد القسط غير مسدّد، وموعده '+(o?finDay(o.due):''))}});
/* القفل يفرغ نافذة المالية من محتواها، ولا يكتفي بإخفائها */
{const _v=vaultLock;vaultLock=function(){const o=VAULT.open,r=_v.apply(this,arguments);if(o&&S.tab==='fin'){const h=$('#sheet');if(h&&!h.classList.contains('on'))h.innerHTML=''}return r}}
/* بعد فتح القفل: يعود الكشف الذي لم يُراجَع */
{const _l=finAfterLoad;finAfterLoad=function(){const r=_l.apply(this,arguments);if(KST.st==='rev'||KST.st==='err'||KST.st==='pw')setTimeout(()=>{if(VAULT.open&&S.tab==='fin'&&!($('#sheet')&&$('#sheet').classList.contains('on')))kstShow()},400);return r}}
{const _h=finRevHTML;finRevHTML=function(){const w=KST.st==='rev'||KST.st==='read'||KST.st==='err'?`<button type="button" class="card kstq" data-act="kst_open"><span>📄</span><b>${KST.st==='rev'?'كشف ينتظر مراجعتك':KST.st==='read'?'يقرأ الكشف…':'كشف لم تكتمل قراءته'}</b><small>${KST.st==='rev'?KST_M(KST.rows.length):`${KST.n} من ${KST.pages.length||'؟'}`}</small></button>`:'';return w+_h.apply(this,arguments)}}
/* ——— التحويل بين حساباته من رسائل البريد: كان يُحفظ مصروفاً (تحويل 2,000 يوم 31 ديسمبر) ——— */
function rvoGuess(it,acc){const L=finAccs().filter(a=>a.id!==acc&&!finOwe(a));return ((it.bk&&(L.find(a=>a.b===it.bk&&a.t==='cur')||L.find(a=>a.b===it.bk)))||L.find(a=>a.t==='cur')||{}).id||''}
{const _a=finRevAdd;finRevAdd=function(items,src,accO){const n0=FIN.rev.length,r=_a.apply(this,arguments),L=items.filter(it=>it.amount>0);L.forEach((it,i)=>{const v=FIN.rev[n0+i];if(!v||!it.own)return;v.own=1;v.unk=false;v.oacc=rvoGuess(it,v.acc);if(FIN.tx.some(t=>t.kind==='tr'&&Math.abs(t.amount-v.amount)<0.011&&Math.abs(t.ts-kstTs(v.date))<=2.5*864e5)){v.dup=true;v.on=false}});return r}}
{const _h=finRevHTML;finRevHTML=function(){let h=_h.apply(this,arguments);FIN.rev.forEach(r=>{if(r.dis||!r.acc||(!r.own&&!r.unk))return;const s=`<select class="frs" data-id="${r.rid}"`;h=h.replace(s,`<span class="rvo"><button type="button" class="chip ${r.own?'on':''}" data-act="rv_own" data-id="${r.rid}" aria-pressed="${!!r.own}">↔️ تحويل بين حساباتي</button>${r.own?`<select class="f rvoa" data-id="${r.rid}" aria-label="الحساب الآخر">${finAccs().filter(a=>a.id!==r.acc&&a.t!=='fin').map(a=>`<option value="${a.id}" ${a.id===r.oacc?'selected':''}>${r.kind==='in'?'من':'إلى'} ${esc(finAccName(a))}${a.l4?' ••'+esc(a.l4):''}</option>`).join('')}</select>`:''}</span><select ${r.own?'hidden style="display:none" ':''}class="frs" data-id="${r.rid}"`)});return h}}
A.rv_own=d=>{const r=FIN.rev.find(x=>x.rid===d.id);if(!r)return;r.own=r.own?0:1;if(r.own){r.unk=false;r.oacc=r.oacc||rvoGuess({},r.acc)}render()};
{const _s=A.rv_save;A.rv_save=async function(){document.querySelectorAll('.rvoa').forEach(s=>{const r=FIN.rev.find(x=>x.rid===s.dataset.id);if(r)r.oacc=s.value});
 /* سُجّلت بعد وصولها إلى المراجعة (مثل التركة: من الصورة ثم من البريد) */
 const D=FIN.rev.filter(r=>r.on&&!r.own&&!r.dup&&!r.dok&&finIsDup(r));if(D.length){D.forEach(r=>{r.dup=true;r.on=false;r.dok=1});render();toast((D.length===1?'«'+(D[0].note||D[0].cat)+'» مسجّلة':D.length+' حركات مسجّلة')+' من قبل بالمبلغ نفسه، فلم تُحفظ. حدّدها إن كانت حركة ثانية');if(!FIN.rev.some(r=>r.on))return}
 const L=FIN.rev.filter(r=>r.on&&r.own&&r.acc&&r.oacc),M=new Set();let n=0;for(const r of L){const inn=r.kind==='in',tx={id:finUid(),ts:kstTs(r.date),amount:r.amount,cur:finSet().cur,kind:'tr',cat:'تحويل بين حساباتي',ent:r.ent||'me',note:'تحويل بين حساباتي',src:r.src,meta:Object.assign({acc:inn?r.oacc:r.acc,to:inn?r.acc:r.oacc},r.mid?{mail:r.mid,bank:1}:{}),created:Date.now()};if(await finPut('fin_tx',tx)){FIN.tx.unshift(tx);n++;if(r.mid)M.add(r.mid);FIN.rev=FIN.rev.filter(x=>x!==r)}}
 M.forEach(id=>{if(!FIN.rev.some(x=>x.mid===id))fmUpd(id,{status:'saved'})});
 if(FIN.rev.some(r=>r.on))return _s.apply(this,arguments);if(n){render();toast('↔️ سُجّل '+(n===1?'التحويل':n+' تحويلات')+'، ولا يُحسب مصروفاً ولا دخلاً')}else if(!D.length)return _s.apply(this,arguments)}}
