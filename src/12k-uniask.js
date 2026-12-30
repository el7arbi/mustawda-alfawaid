/* اسأل عن جامعتك (v2.43): شريط بحث بالذكاء في صفحة الجامعة، يبحث في المواقع الرسمية للجامعة أولاً ثم في غيرها، ويجيب بالمصادر */
/* مواقع الجامعة، ثم الجهات الرسمية المنظمة للتعليم العالي في دولتها (v2.44) */
const UNI_GOV={ae:['mohesr.gov.ae','caa.ae','adek.gov.ae','moe.gov.ae','u.ae'],eg:['mohesr.gov.eg','scu.eg','egypt.gov.eg']};
const UNI_SITES=[[/العين|al ?ain/i,['aau.ac.ae',...UNI_GOV.ae]],[/القاهرة|cairo/i,['cu.edu.eg',...UNI_GOV.eg]]];
function uaDomains(p){const L=[];String((p&&p.site)||'').split(/[\s,،]+/).filter(Boolean).forEach(x=>L.push(x));const n=String((p&&p.uni)||'');UNI_SITES.forEach(([re,d])=>{if(re.test(n))L.push(...d)});return [...new Set(L)]}
function uaCtx(p){try{if(p.thesis){const d=phdOf(p);return ['طالب دكتوراه، مرحلة إعداد الرسالة',d.title?'عنوان الرسالة: '+d.title:'',d.reg?'تاريخ التسجيل: '+d.reg:'',d.sup?'المشرف: '+d.sup:''].filter(Boolean).join(' · ')}
 const tn=uniTermNow(),C=(PREFS.courses||[]).filter(c=>!c.done&&(!c.prog||c.prog===p.id)&&(!tn||!c.term||c.term===tn.t.id));
 return [tn?(tn.st==='on'?'الفصل الحالي: ':tn.st==='next'?'الفصل القادم: ':'آخر فصل: ')+(tn.t.name||uniTermLbl(tn.t.id))+(tn.t.start?` (${tn.t.start} – ${tn.t.end||''})`:''):'',C.length?'المساقات: '+C.slice(0,10).map(c=>(c.code?c.code+' ':'')+(c.name||'')).join('، '):''].filter(Boolean).join(' · ')}catch(e){return ''}}
const UA_EX={b:['متى آخر موعد للانسحاب من مساق هذا الفصل؟','ما إجراءات تأجيل اختبار نهائي بعذر؟','كم رسوم الساعة المعتمدة في البكالوريوس؟'],d:['ما إجراءات تشكيل لجنة المناقشة؟','ما المدة القصوى لتسجيل رسالة الدكتوراه؟','ما مواعيد سداد الرسوم السنوية للدراسات العليا؟']};
function uniAskBar(p){if(!p)return '';const k=p.thesis?'d':'b',H=((PREFS.uniAsk||{})[p.id]||[]);
 return `<div class="card uask"><small class="muted uanm">🏛️ المرشد الجامعي الذكي</small><div class="uaq"><span class="uai">🔎</span><input id="ua_q" class="f" dir="auto" placeholder="اسأل عن ${esc(p.uni||'جامعتك')}: موعد، إجراء، رسوم…" enterkeyhint="search"><button class="btn ai" data-act="ua_go" data-id="${p.id}">اسأل</button></div>
 <div class="uaex">${UA_EX[k].map(x=>`<button type="button" class="chip" data-act="ua_ex" data-id="${p.id}" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>
 ${H.length?`<button type="button" class="lnk uahl" data-act="ua_hist" data-id="${p.id}">🕘 أسئلتك السابقة (${H.length})</button>`:''}</div>`}
function uaSave(p,q,a){PREFS.uniAsk=PREFS.uniAsk||{};const L=(PREFS.uniAsk[p.id]||[]).filter(x=>x.q!==q);L.unshift({q,a,t:Date.now()});PREFS.uniAsk[p.id]=L.slice(0,15);try{prefsSave()}catch(e){}}
function uaAnsHTML(p,q,a,t){const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
 return `<div class="card uaans"><small class="muted">السؤال</small><b class="uaqq">${esc(q)}</b>
 <div class="uatx">${esc(a.answer).replace(/\n/g,'<br>')}</div>
 ${(a.points||[]).length?`<ul class="uapt">${a.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${(a.dates||[]).length?`<div class="uadt">${a.dates.map((x,i)=>`<div class="uadr"><span>📅 ${esc(x.t)}</span><b>${ymdAr(new Date(x.d+'T00:00'))}</b><button type="button" class="chip" data-act="ua_cal" data-i="${i}">＋ للتقويم</button></div>`).join('')}</div>`:''}
 ${a.next?`<p class="uanx">👉 ${esc(a.next)}</p>`:''}
 ${a.caveat||!a.found?`<p class="uacv">⚠️ ${esc(a.caveat||'لم أجد جواباً صريحاً في المصادر، فتحقّق من الجهة المختصة.')}</p>`:''}
 ${(a.sources||[]).length?`<div class="uasrc"><small class="muted">المصادر${a.wide?' (بُحث خارج المواقع الرسمية أيضاً)':''}</small>${a.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener" class="uasr"><span>${x.official?'🏛':'🌐'}</span><span><b>${esc(x.title||hostOf(x.url))}</b><small>${esc(hostOf(x.url))}${x.official?' · رسمي':''}</small></span></a>`).join('')}</div>`:`<p class="uacv">لا مصدر مرفق، فلا تعتمد الجواب قبل التحقق.</p>`}
 <small class="muted" style="display:block;margin-top:8px">${t?'سُئل '+ntAgo(t):''}</small>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn g" style="flex:1" data-act="ua_cp">📋 انسخ الجواب</button><button class="btn g" style="flex:1" data-act="ua_task">✅ أضفه مهمة</button></div></div>`}
let UA_CUR=null;
async function uaAsk(p,q){q=String(q||'').trim();if(!q){toast('اكتب سؤالك');return}if(!S.aiOn){toast('فعّل الذكاء من الإعدادات أولاً');return}
 openSheet(`<div class="hd"><h2>🔎 ${esc(p.uni||'الجامعة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card uaans"><small class="muted">السؤال</small><b class="uaqq">${esc(q)}</b><div class="uawait"><span class="spin"></span> أبحث في المواقع الرسمية للجامعة… قد يستغرق دقيقة</div></div>`);
 try{const a=await aiJ('uniask',{q,uni:p.uni||'',deg:p.deg||'',major:p.major||'',college:p.college||'',domains:uaDomains(p),ctx:uaCtx(p),today:ymd(Date.now())});UA_CUR={p,q,a};uaSave(p,q,a);
  openSheet(`<div class="hd"><h2>🔎 ${esc(p.uni||'الجامعة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div>${uaAnsHTML(p,q,a)}<button class="btn g w" style="margin-top:8px" data-act="ua_again" data-id="${p.id}">🔎 سؤال آخر</button>`)}
 catch(e){openSheet(`<div class="hd"><h2>🔎 ${esc(p.uni||'الجامعة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="emp"><div class="emi">⚠️</div><b>تعذّر البحث</b><p>${esc(e.message||String(e))}</p></div><button class="btn w" data-act="ua_retry">↻ أعد المحاولة</button>`);UA_CUR={p,q,a:null}}}
function sheetUaHist(p){const H=((PREFS.uniAsk||{})[p.id]||[]);
 openSheet(`<div class="hd"><h2>🕘 أسئلتك عن ${esc(p.uni||'الجامعة')}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${H.length?`<div class="card ntl">${H.map((x,i)=>`<div class="ntr rd"><span class="nti">🔎</span><span class="ntt" data-act="ua_old" data-id="${p.id}" data-i="${i}"><b>${esc(x.q)}</b><small>${ntAgo(x.t)}</small><small class="ntmore">اعرض الجواب ›</small></span></div>`).join('')}</div><button class="btn g w" style="margin-top:10px" data-act="ua_clr" data-id="${p.id}">🗑 امسح السجل</button>`:'<div class="emp"><b>لا أسئلة بعد</b></div>'}
 <p class="spnote">الأجوبة محفوظة كما وصلت وقت السؤال. إن كان الموعد قريباً فاسأل من جديد ليُبحث عن أحدث المعلومات.</p>`)}
const uaP=id=>uniProgs().find(x=>x.id===id)||uniSelP();
Object.assign(A,{
 ua_go:d=>uaAsk(uaP(d.id),($('#ua_q')||{}).value),
 ua_ex:d=>{const t=$('#ua_q');if(t){t.value=d.q;t.focus()}},
 ua_again:d=>{closeSheet();setTimeout(()=>{const t=$('#ua_q');if(t){t.value='';t.focus();t.scrollIntoView({block:'center'})}},250)},
 ua_retry:()=>{if(UA_CUR)uaAsk(UA_CUR.p,UA_CUR.q)},
 ua_hist:d=>sheetUaHist(uaP(d.id)),
 ua_old:d=>{const p=uaP(d.id),x=((PREFS.uniAsk||{})[p.id]||[])[+d.i];if(!x)return;UA_CUR={p,q:x.q,a:x.a};openSheet(`<div class="hd"><button class="ib" data-act="ua_hist" data-id="${p.id}" aria-label="رجوع">${ic('chev')}</button><h2>🔎 ${esc(p.uni||'')}</h2><button class="ib" data-act="close">${ic('x')}</button></div>${uaAnsHTML(p,x.q,x.a,x.t)}<button class="btn w" style="margin-top:8px" data-act="ua_retry">↻ اسأل من جديد بأحدث المعلومات</button>`)},
 ua_clr:d=>{if(!confirm('مسح سجل الأسئلة عن هذه الجامعة؟'))return;const p=uaP(d.id);if(PREFS.uniAsk)delete PREFS.uniAsk[p.id];try{prefsSave()}catch(e){}closeSheet();render()},
 ua_cp:async()=>{if(!UA_CUR||!UA_CUR.a)return;const a=UA_CUR.a;const t=[UA_CUR.q,'',a.answer,...(a.points||[]).map(x=>'- '+x),...(a.dates||[]).map(x=>'📅 '+x.t+': '+x.d),a.next?'الخطوة: '+a.next:'','',...(a.sources||[]).map(x=>x.url)].filter((x,i,L)=>x!==''||L[i-1]!=='').join('\n');try{await navigator.clipboard.writeText(t);toast('✓ نُسخ الجواب')}catch(e){toast('تعذّر النسخ')}},
 ua_task:()=>{if(!UA_CUR||!UA_CUR.a)return;const a=UA_CUR.a,d0=(a.dates||[])[0];const due=d0?new Date(d0.d+'T00:00').getTime():0;
  const it=fix({text:[a.answer,a.next?'الخطوة: '+a.next:'',...(a.sources||[]).slice(0,2).map(x=>x.url)].filter(Boolean).join('\n'),title:(a.next||UA_CUR.q).slice(0,90),field:'صندوق الأفكار',notebook:TASK_NB,nat:'task',task:{st:'todo',due,time:false}});S.items.push(it);save();toast('✓ أُضيفت إلى «المهام»'+(d0?' بموعد '+ymdAr(new Date(d0.d+'T00:00')):''))},
 ua_cal:async d=>{if(!UA_CUR||!UA_CUR.a)return;const x=(UA_CUR.a.dates||[])[+d.i];if(!x)return;try{const m=await qcCal({t:x.t+' · '+(UA_CUR.p.uni||''),body:UA_CUR.q,when:x.d},false);if(m)toast('✓ '+m)}catch(e){toast('تعذّر: '+(e.message||e))}}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='ua_q'){e.preventDefault();const b=document.querySelector('[data-act=ua_go]');if(b)b.click()}});
