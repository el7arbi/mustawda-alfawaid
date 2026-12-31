// ===================== المرحلة الثالثة: التعلّم والتذكّر (1.68) =====================
// ---------- القائمة الجانبية والشريط القابل للتخصيص ----------
const PAGES={home:['home','الرئيسية'],lib:['notes','فوائدي'],map:['map','المكتبات'],studio:['wand','الاستوديو'],learn:['grad','التعلّم'],cal:['cal','التقويم'],review:['play','المراجعة'],inbox:['inbox','الوارد'],fin:['wallet','مالية'],uni:['grad','دراستي'],grow:['sprout','النمو'],libd:['lib','المكتبة'],cont:['share','المحتوى']};
const TABS_DEF=['home','lib','studio','learn'];
const tabsSel=()=>{const t=(PREFS.tabs||[]).filter(k=>PAGES[k]);return t.length===4?t:TABS_DEF};
const FIN_MAP=[['dash','🏠','اللوحة المالية'],['tx','🧾','الحركات'],['!fh_ob','📅','الالتزامات'],['!fh_bud','📊','الميزانية والتقارير'],['!fh_goal','🎯','الأهداف والرغبات'],['tools','🧰','الأدوات']];
const UNI_MAP=[['dash','📊','اللوحة والجدول'],['tasks','📌','الواجبات والاختبارات'],['crs','📘','المساقات'],['att','✅','الحضور والدرجات'],['rec','🎓','الخطة والسجل']];
const MENU_IC={'المكتبة':'📚','الإدارة المالية':'💰','الدراسة الجامعية':'🏫','التعلّم الذاتي':'🧠','المحتوى والنشر':'📣','صناعة المعرفة':'💎','النمو الشخصي':'🌱','أدوات سريعة':'⚡','الإعدادات':'⚙'};
const MENU=[
 ['المكتبة',[['nav','libd','📊','لوحة المكتبة'],['nav','home','🏠','الرئيسية'],['nav','lib','📝','فوائدي'],['act','fav_open','⭐','المفضلة'],['nav','map','🗂','المكتبات'],['box','','💡','صندوق الأفكار'],['act','lab_open_list','🧪','مختبر الأفكار'],['fu','','🔔','أفكار للمتابعة']]],
 ['الإدارة المالية',FIN_MAP.map(([v,e,n])=>['fn',v,e,n])],
 ['الدراسة الجامعية',UNI_MAP.map(([v,e,n])=>['uni',v,e,n])],
 ['التعلّم الذاتي',[['nav','learn','📊','لوحة التعلّم الذاتي'],['nav','review','🔁','مراجعة اليوم'],['ln','cards','🃏','البطاقات'],['ln','quiz','📝','الاختبار الذاتي'],['ln','case','⚖️','مختبر الحالات'],['ln','memo','📖','المحفوظات'],['ln','mast','📈','خريطة الإتقان'],['ln','lsci','🧠','تعلّم كيف تتعلّم']]],
  ['النمو الشخصي',[['gr','','🌱','لوحة اليوم'],['gr','goals','🎯','الأهداف'],['gr','hab','🔁','العادات'],['gr','sp','📿','الروحانية'],['gr','rev','🧭','المراجعة الأسبوعية'],['gr','jr','📓','اليوميات والامتنان']]],
 ['المحتوى والنشر',[['st','cont','📊','لوحة المحتوى والنشر'],['act','pw_open','✍️','منشورات الأسبوع'],['act','st_open','📊','الإحصاءات']]],
 ['صناعة المعرفة',[['nav','studio','📊','لوحة صناعة المعرفة'],['st','auth','✒️','ركن التأليف'],['st','tq','🖋️','مهارة التقييد'],['st','pdf','📑','أدوات PDF'],['st','media','🎧','الصوتيات والفيديو'],['st','files','🗂','ملفاتي'],['st','exp','📄','التصدير']]],
 ['أدوات سريعة',[['act','ask_open','💬','اسأل مكتبتك'],['act','cam_open','📷','التقاط من كتاب'],['act','dup_open','🧹','تنظيم المكتبة']]]];
function drwInit(){if($('#drw'))return;const o=document.createElement('div');o.id='drwov';o.onclick=drwClose;const d=document.createElement('aside');d.id='drw';document.body.append(o,d)}
function drwOpen(){drwInit();const d=$('#drw');
 d.innerHTML=`<div class="drwhd"><b>معين المعرفة</b><button class="ib" data-act="drw_x" aria-label="إغلاق">${ic('x')}</button></div>
 ${(()=>{let n=0;try{n=ibxRows().reduce((s,r)=>s+(r.v||1),0)}catch(e){}return `<div class="drwq"><button class="drwqi ${S.tab==='inbox'?'on':''}" data-act="drw_go" data-k="nav" data-v="inbox"><span class="drwqe">📥${n?`<i>${n}</i>`:''}</span><b>الوارد</b></button><button class="drwqi ${S.tab==='cal'?'on':''}" data-act="drw_go" data-k="nav" data-v="cal"><span class="drwqe">📅</span><b>التقويم</b></button><button class="drwqi ${S.tab==='tsk'?'on':''}" data-act="drw_go" data-k="nav" data-v="tsk"><span class="drwqe">✅${(m=>m?`<i class="q">${m}</i>`:'')(S.items.filter(i=>tskOpen(i)&&!isVault(i)).length)}</span><b>المهام</b></button></div>`})()}
 ${(()=>{const op=drwOpenSet(),isOn=(k,v)=>(k==='act'&&v==='fav_open'&&S.favV&&S.tab==='lib')||(k==='nav'&&S.tab===v&&!(v==='lib'&&S.favV))||(k==='ln'&&S.tab==='learn'&&S.lnSec===v)||(k==='gr'&&S.tab==='grow'&&(S.grSec||'')===v)||(k==='sp'&&S.tab==='spr'&&(S.spSec||'')===v)||(k==='st'&&S.tab==='studio'&&S.stSec===v)||(k==='uni'&&S.tab==='uni'&&!S.crs&&(S.uniSec||'dash')===v)||(k==='fn'&&S.tab==='fin'&&!S.favV&&typeof FIN!=='undefined'&&(FIN.sec||'dash')===v);
  return [...MENU,['الإعدادات',[['tabs','','🧭','تخصيص الشريط السفلي'],['set','','⚙️','الإعدادات']]]].map(([g,L])=>{const act=L.some(([k,v])=>isOn(k,v)),open=op.includes(g);
   return `<div class="drwgw ${open?'open':''}"><button class="drwg drwgt" data-act="drw_grp" data-g="${esc(g)}" aria-expanded="${open}"><em class="drwgi">${MENU_IC[g]||''}</em><span>${g}</span><small>${L.length}</small><i class="drwch">${ic('chev')}</i></button><div class="drwgl">${L.map(([k,v,e,n])=>`<button class="drwi ${isOn(k,v)?'on':''}" data-act="drw_go" data-k="${k}" data-v="${v}"><span>${e}</span>${n}</button>`).join('')}</div></div>`}).join('')})()}`;
 requestAnimationFrame(()=>{$('#drw').classList.add('on');$('#drwov').classList.add('on')})}
/* (2.33) القوائم مطويّة كلما فُتحت القائمة الجانبية، وفتح قائمة يطوي غيرها */
function drwOpenSet(){return []}
Object.assign(A,{drw_grp:(d,el)=>{const w=el.closest('.drwgw');const open=!w.classList.contains('open');document.querySelectorAll('#drw .drwgw.open').forEach(x=>{if(x!==w){x.classList.remove('open');const b=x.querySelector('.drwgt');if(b)b.setAttribute('aria-expanded','false')}});w.classList.toggle('open',open);el.setAttribute('aria-expanded',open)}});
function drwClose(){const d=$('#drw');if(d){d.classList.remove('on');$('#drwov').classList.remove('on')}}
function sheetTabs(){const cur=tabsSel(),opts=v=>Object.entries(PAGES).map(([k,[i,n]])=>`<option value="${k}" ${v===k?'selected':''}>${n}</option>`).join('');
 openSheet(`<div class="hd"><h2>🧭 تخصيص الشريط السفلي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <p class="muted" style="margin:0 0 10px">اختر أربع صفحات للوصول السريع. الزر «+» يبقى في المنتصف، وبقية الصفحات في القائمة ☰.</p>
 <div class="two">${[0,1].map(k=>`<div><label class="l">${k===0?'الأول (يمين)':'الثاني'}</label><select class="f tsel">${opts(cur[k])}</select></div>`).join('')}</div>
 <div style="text-align:center;margin:6px 0;color:var(--muted)">＋</div>
 <div class="two">${[2,3].map(k=>`<div><label class="l">${k===2?'الثالث':'الرابع (يسار)'}</label><select class="f tsel">${opts(cur[k])}</select></div>`).join('')}</div>
 <div class="two" style="margin-top:12px"><button class="btn s" data-act="tabs_save">حفظ</button><button class="btn g" data-act="tabs_def">الافتراضي</button></div>`)}
Object.assign(A,{menu:()=>drwOpen(),drw_x:()=>drwClose(),
 drw_go:d=>{drwClose();const k=d.k,v=d.v;
  if(k==='nav'){A.tab({t:v});return}
  if(k==='ln'){S.lnSec=v;A.tab({t:'learn'});return}
  if(k==='gr'){S.grSec=v||'';A.tab({t:'grow'});return}
  if(k==='fn'){finGo(v);return}
  if(k==='uni'){S.uniSec=v;S.crs=null;A.tab({t:'uni'});return}
  if(k==='st'){S.stSec=v;A.tab({t:'studio'});return}
  if(k==='box'||k==='fu'){const y=window.scrollY;S.fieldF='صندوق الأفكار';S.nbF=k==='fu'?FU_NB:'';S.q='';A.tab({t:'lib'});S.from={t:'home',y};render();return}
  if(k==='act'){A[v]&&A[v]({});return}
  if(k==='tabs'){sheetTabs();return}
  if(k==='set'){sheetSettings('');return}},
 tabs_save:()=>{const v=[...document.querySelectorAll('.tsel')].map(s=>s.value);if(new Set(v).size<4){toast('اختر أربع صفحات مختلفة');return}PREFS.tabs=v;prefsSave();closeSheet();render();toast('حُفظ الشريط ✓')},
 tabs_def:()=>{PREFS.tabs=TABS_DEF.slice();prefsSave();closeSheet();render()}});

// ---------- أدوات مشتركة: النطاق والمقتطفات ----------
const LN_POOL=()=>S.items.filter(i=>!isVault(i)&&!isQuick(i)&&String(i.text||'').trim().length>20);
function crsItems(c){return LN_POOL().filter(i=>i.field===c.f&&(!c.nb||i.notebook===c.nb)&&(!c.tp||i.topic===c.tp||String(i.topic||'').startsWith(c.tp+' >')||String(i.topic||'').startsWith(c.tp+'>')))}
function scopeSel(id,val){const P=LN_POOL(),cnt={};P.forEach(i=>{const k=i.field+'|'+(i.notebook||'');cnt[k]=(cnt[k]||0)+1});
 const C=PREFS.courses||[];const sh=Object.entries(cnt).filter(([k,n])=>n>=3).sort((a,b)=>a[0].localeCompare(b[0],'ar'));
 return `<select id="${id}" class="f">${S.sel.size?`<option value="sel:" ${val==='sel:'?'selected':''}>🎯 المحدد في الاستوديو (${S.sel.size})</option>`:''}
 ${C.length?`<optgroup label="المقررات">${C.map(c=>`<option value="crs:${c.id}" ${val==='crs:'+c.id?'selected':''}>🎓 ${esc(c.name)} (${crsItems(c).length})</option>`).join('')}</optgroup>`:''}
 <optgroup label="الرفوف">${sh.map(([k,n])=>{const [f,nb]=k.split('|');return `<option value="sh:${esc(k)}" ${val==='sh:'+k?'selected':''}>${esc(f)} › ${esc(nb||'بلا رف')} (${n})</option>`}).join('')}</optgroup>
 <optgroup label="الموضوعات">${topics().slice(0,120).map(t=>`<option value="tp:${esc(t)}" ${val==='tp:'+t?'selected':''}>${esc(t)}</option>`).join('')}</optgroup></select>`}
function scopeItems(v){v=String(v||'');const P=LN_POOL();
 if(v.startsWith('sel:'))return [...S.sel].map(id=>S.items.find(i=>i.id===id)).filter(i=>i&&!isVault(i));
 if(v.startsWith('crs:')){const c=(PREFS.courses||[]).find(x=>x.id===v.slice(4));return c?crsItems(c):[]}
 if(v.startsWith('sh:')){const [f,nb]=v.slice(3).split('|');return P.filter(i=>i.field===f&&(i.notebook||'')===nb)}
 if(v.startsWith('tp:')){const t=v.slice(3);return P.filter(i=>i.topic===t||String(i.topic||'').startsWith(t+' >')||String(i.topic||'').startsWith(t+'>'))}
 return []}
function scopeLabel(v){v=String(v||'');if(v.startsWith('sel:'))return 'المحدد';if(v.startsWith('crs:')){const c=(PREFS.courses||[]).find(x=>x.id===v.slice(4));return c?c.name:'مقرر'}if(v.startsWith('sh:'))return v.slice(3).replace('|',' › ');return v.slice(3)}
const itxt=i=>((i.title?i.title+' — ':'')+bodyNoTitle(i)).replace(YTRE,'').replace(/\s+/g,' ').trim();
function excerpts(L,budget,each){L=L.slice();for(let k=L.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[L[k],L[j]]=[L[j],L[k]]}const out=[];let n=0;for(const i of L){const t=itxt(i).slice(0,each||900);if(n+t.length>budget)break;out.push({i,t});n+=t.length}return out}
const lnPrefsLog=(k,o,max)=>{PREFS[k]=[o].concat(PREFS[k]||[]).slice(0,max||60);prefsSave()};

// ---------- 2) البطاقات ----------
const CARD_INT=[0,1,3,7,14,30,60,120];
const allCards=()=>{const o=[];LN_POOL().forEach(i=>(i.qa||[]).forEach(c=>o.push({i,c})));return o};
const dueCards=()=>{const now=Date.now();return allCards().filter(x=>(x.c.due||0)<=now)};
function lnCards(){const A_=allCards(),D=dueCards();if(S.cs)return csView();
 return `<div class="card srsst"><div><b>${A_.length}</b><span>بطاقة</span></div><div><b>${D.length}</b><span>مستحقة الآن</span></div><div><b>${A_.filter(x=>(x.c.b||0)>=4).length}</b><span>متقنة</span></div></div>
 ${D.length?`<button class="btn w" style="width:100%" data-act="cs_start">${ic('play')} ابدأ مراجعة البطاقات (${Math.min(D.length,30)})</button>`:''}
 <div class="card"><b>✨ ولّد بطاقات من فوائدك</b><label class="l">النطاق</label>${scopeSel('cg_scope',S.cgScope)}
 <label class="l">الأنواع</label><div class="scroll" style="margin:0">${[['qa','سؤال وجواب'],['cloze','ملء الفراغ'],['explain','اشرح بكلماتك']].map(([k,n])=>`<label class="chip"><input type="checkbox" class="cgt" value="${k}" ${k!=='explain'?'checked':''}> ${n}</label>`).join('')}</div>
 <p class="muted" style="font-size:13px;margin:6px 0">يأخذ حتى 30 فائدة لم تُصنع لها بطاقات بعد، وكل فائدة تعطي بطاقة إلى ثلاث. الكلفة قرابة 3 إلى 6 سنتات للدفعة.</p>
 <button class="btn ai w" style="width:100%" data-act="cg_go">${ic('spark')} ولّد البطاقات</button><div id="cg_st" class="muted" style="margin-top:6px"></div></div>
 <div class="spnote">البطاقة تسألك فتسترجع الجواب من ذاكرتك قبل أن تراه، وهذا «الاسترجاع» من أقوى طرق التثبيت. ما تتقنه يتباعد ظهوره، وما تنساه يعود قريباً.</div>`}
async function cgGo(el){const sc=$('#cg_scope').value;S.cgScope=sc;const types=[...document.querySelectorAll('.cgt:checked')].map(x=>x.value);if(!types.length){toast('اختر نوعاً واحداً على الأقل');return}
 const L=scopeItems(sc).filter(i=>!(i.qa||[]).length).slice(0,30);if(!L.length){toast('كل فوائد هذا النطاق لها بطاقات');return}
 el.disabled=true;const st=$('#cg_st');let made=0,done=0;const B=[];for(let k=0;k<L.length;k+=6)B.push(L.slice(k,k+6));let bi=0;
 await Promise.all([0,1].map(async()=>{while(bi<B.length){const G=B[bi++];try{const o=parseJSON(await ai('cards',{types,items:G.map((i,k)=>({c:String(k+1),t:itxt(i)}))}))||{};
  (o.r||[]).forEach(r=>{const i=G[+r.c-1];if(!i)return;const cs=(r.cards||[]).filter(c=>c&&c.q&&c.a&&types.includes(c.t)).slice(0,3).map(c=>({id:uid(),t:c.t,q:String(c.q).slice(0,600),a:String(c.a).slice(0,1500),b:0,due:0}));if(cs.length){i.qa=(i.qa||[]).concat(cs);made+=cs.length}})}catch(e){console.warn('cards',e)}
  done+=G.length;if(st)st.textContent=`يولّد… ${done}/${L.length} فائدة · ${made} بطاقة`}}));
 save();el.disabled=false;toast('صُنعت '+made+' بطاقة ✓');render()}
function csView(){const s=S.cs;const x=s.q[s.k];if(!x){const r=s.r;S.cs=null;markStudyDay();return `<div class="empty">${ic('check').replace('class="i"','class="i" style="width:44px;height:44px;color:var(--ok)"')}<div style="margin-top:8px;font-size:18px;font-weight:600;color:var(--ink)">أنهيت الجلسة</div>أتقنت ${r.ok} · صعبة ${r.hard} · نسيتها ${r.again}<div style="margin-top:12px"><a data-act="ln_sec" data-p="cards" style="color:var(--primary);cursor:pointer">العودة إلى البطاقات</a></div></div>`}
 const c=x.c,i=x.i;const kind={qa:'سؤال',cloze:'أكمل الفراغ',explain:'اشرح بكلماتك'}[c.t]||'سؤال';
 return `<div class="rvtop"><span>${s.k+1} / ${s.q.length}</span><span class="rvx"><a data-act="cs_end">إنهاء</a></span></div>
 <div class="card rvc"><div class="rvbc">${kind} · <a data-act="open" data-id="${i.id}" style="cursor:pointer">${esc((i.title||autoTitle(i.text)).slice(0,60))}</a></div>
 <div class="rvq" style="font-size:22px;line-height:1.9">${esc(c.q)}</div>
 ${c.t==='explain'&&!s.show?`<textarea id="cs_ans" class="f" rows="4" style="width:100%;margin-top:10px" placeholder="اكتب شرحك هنا (اختياري)، ثم اكشف الجواب">${esc(s.ans||'')}</textarea>`:''}
 ${s.show?`<div class="rva" style="margin-top:12px;padding-top:12px;border-top:1px dashed rgba(127,127,127,.35);font-size:19px;line-height:1.9;white-space:pre-wrap">${esc(c.a)}</div>${mView(mFigs(i))}${s.ex?`<div class="card" style="margin-top:10px;padding:10px 14px;line-height:1.9">💡 ${esc(s.ex)}</div>`:''}${s.fb?`<div class="card" style="margin-top:10px;padding:10px 14px;line-height:1.9">📝 ${esc(s.fb)}</div>`:''}`:''}</div>
 ${s.show?`<div class="two" style="grid-template-columns:repeat(3,1fr)"><button class="btn g" data-act="cs_g" data-g="0">نسيت</button><button class="btn g" data-act="cs_g" data-g="1">صعبة</button><button class="btn s" data-act="cs_g" data-g="2">أتقنتها</button></div>
 <div class="row" style="justify-content:center;gap:14px;margin-top:8px;font-size:14px">${S.aiOn?`<a data-act="cs_ex" style="cursor:pointer;color:var(--primary)">💡 اشرح لي</a>`:''}${S.aiOn&&c.t==='explain'&&s.ans?`<a data-act="cs_fb" style="cursor:pointer;color:var(--primary)">📝 قيّم شرحي</a>`:''}<a data-act="cs_del" style="cursor:pointer;color:var(--muted)">🗑 حذف البطاقة</a></div>`
 :`<button class="btn w" style="width:100%" data-act="cs_show">اكشف الجواب</button>`}`}
Object.assign(A,{cg_go:(d,el)=>cgGo(el),
 cs_start:()=>{const D=dueCards();for(let k=D.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[D[k],D[j]]=[D[j],D[k]]}S.cs={q:D.slice(0,30),k:0,show:false,r:{ok:0,hard:0,again:0}};render();window.scrollTo(0,0)},
 cs_show:()=>{const t=$('#cs_ans');if(t)S.cs.ans=t.value;S.cs.show=true;render()},
 cs_end:()=>{S.cs.k=S.cs.q.length;render()},
 cs_g:d=>{const s=S.cs,x=s.q[s.k],c=x.c,g=+d.g;if(g===0){c.b=0;c.due=Date.now()+10*MIN;s.r.again++;s.q.push(x)}else if(g===1){c.b=Math.max(1,c.b||0);c.due=Date.now()+CARD_INT[c.b]*DAY;s.r.hard++}else{c.b=Math.min(CARD_INT.length-1,(c.b||0)+1);c.due=Date.now()+CARD_INT[c.b]*DAY;s.r.ok++}
  c.n=(c.n||0)+1;s.k++;s.show=false;s.ex='';s.fb='';s.ans='';save();render()},
 cs_ex:async()=>{const s=S.cs,x=s.q[s.k];try{s.ex='…';render();s.ex=await ai('explain',{q:x.c.q,a:x.c.a,src:itxt(x.i)});render()}catch(e){s.ex='';toast('تعذّر: '+e.message);render()}},
 cs_fb:async()=>{const s=S.cs,x=s.q[s.k];try{s.fb='…';render();const o=parseJSON(await ai('grade',{items:[{q:x.c.q,pts:[x.c.a],ans:s.ans}]}))||{};const r=(o.r||[])[0]||{};s.fb=`${r.s!=null?r.s+' / 10 — ':''}${r.fb||''}`;render()}catch(e){s.fb='';toast('تعذّر: '+e.message);render()}},
 cs_del:()=>{const s=S.cs,x=s.q[s.k];if(!confirm('حذف هذه البطاقة؟'))return;x.i.qa=(x.i.qa||[]).filter(c=>c.id!==x.c.id);s.q=s.q.filter(y=>y.c.id!==x.c.id);save();s.show=false;render()}});

// ---------- 3) الاختبار الذاتي ----------
const QZ_FMT={q10:['اختبار سريع',10,0],mid:['محاكاة المنتصف — 20 اختيار + 2 مقالي',20,2],fin:['محاكاة النهائي — 40 اختيار + 4 مقالي',40,4],ess:['مقالي فقط — 4 أسئلة',0,4]};
function lnQuiz(){const z=S.qz;
 if(z&&z.res)return qzResult();
 if(z&&z.mcq)return qzForm();
 const log=PREFS.quizLog||[];
 return `<div class="card"><b>📝 اختبار جديد</b><label class="l">النطاق</label>${scopeSel('qz_scope',S.qzScope)}
 <label class="l">النوع</label><select id="qz_fmt" class="f">${Object.entries(QZ_FMT).map(([k,[n]])=>`<option value="${k}" ${S.qzFmt===k?'selected':''}>${n}</option>`).join('')}</select>
 <p class="muted" style="font-size:13px;margin:6px 0">محاكاة المنتصف والنهائي بنظام جامعة العين. تُبنى الأسئلة من فوائد النطاق وحدها، ويُصحَّح المقالي بالذكاء. الكلفة قرابة 5 إلى 15 سنتاً بحسب الحجم.</p>
 <button class="btn ai w" style="width:100%" data-act="qz_new">${ic('spark')} أنشئ الاختبار</button><div id="qz_st" class="muted" style="margin-top:6px"></div></div>
 ${log.length?`<div class="sec"><span>اختباراتك السابقة</span></div><div class="card" style="padding:6px 16px">${log.slice(0,10).map(l=>`<div class="kv"><span>${esc(l.label)} · ${esc(QZ_FMT[l.fmt]?QZ_FMT[l.fmt][0].split(' — ')[0]:'')}<br><small style="color:var(--muted)">${new Date(l.at).toLocaleDateString('ar')}</small></span><span><b>${l.pct}%</b></span></div>`).join('')}</div>`:''}`}
async function qzNew(el){const sc=$('#qz_scope').value,fmt=$('#qz_fmt').value;S.qzScope=sc;S.qzFmt=fmt;const [,nm,ne]=QZ_FMT[fmt];
 const L=scopeItems(sc);if(L.length<3){toast('النطاق فيه فوائد قليلة جداً');return}
 el.disabled=true;const st=$('#qz_st');st.textContent='يبني الاختبار من فوائدك… قد يستغرق دقيقة';
 const X=excerpts(L,fmt==='fin'?42000:fmt==='mid'?30000:16000);const items=X.map(x=>({t:x.t}));
 try{const calls=[];let rest=nm;while(rest>0){const n=Math.min(20,rest);rest-=n;calls.push(ai('quiz',{nmcq:n,ness:0,scope:scopeLabel(sc),items}))}
  if(ne)calls.push(ai('quiz',{nmcq:0,ness:ne,scope:scopeLabel(sc),items}));
  const R=(await Promise.all(calls)).map(t=>parseJSON(t)||{});let mcq=[],essay=[];
  R.forEach(o=>{(o.mcq||[]).forEach(q=>{if(q&&q.q&&Array.isArray(q.o)&&q.o.length>=2&&q.a>=0&&q.a<q.o.length)mcq.push(q)});(o.essay||[]).forEach(q=>{if(q&&q.q)essay.push(q)})});
  mcq=mcq.slice(0,nm);essay=essay.slice(0,ne);if(!mcq.length&&!essay.length)throw new Error('لم تُبنَ أسئلة');
  const src=k=>{const x=X[(+k||1)-1];return x?x.i.id:null};mcq.forEach(q=>q.sid=src(q.src));essay.forEach(q=>q.sid=src(q.src));
  S.qz={sc,fmt,label:scopeLabel(sc),mcq,essay,ans:{},eans:{}};render();window.scrollTo(0,0)}
 catch(e){toast('تعذّر: '+e.message)}el.disabled=false;if(st)st.textContent=''}
function qzForm(){const z=S.qz;
 return `<div class="card" style="padding:10px 16px"><b>${esc(z.label)}</b> · ${esc(QZ_FMT[z.fmt][0])}<div class="muted" style="font-size:13px">أجب ثم اضغط «سلّم الإجابات» في الأسفل.</div></div>
 ${z.mcq.length?`<div class="sec"><span>أولاً: الاختيار من متعدد (${z.mcq.length})</span></div>`:''}
 ${z.mcq.map((q,k)=>`<div class="card qzq"><b>${k+1}. ${esc(q.q)}</b>${q.o.map((o,j)=>`<label class="qzo"><input type="radio" name="qz${k}" value="${j}" ${z.ans[k]===j?'checked':''} data-qk="${k}"> ${esc(o)}</label>`).join('')}</div>`).join('')}
 ${z.essay.length?`<div class="sec"><span>ثانياً: الأسئلة المقالية (${z.essay.length})</span></div>`:''}
 ${z.essay.map((q,k)=>`<div class="card qzq"><b>${k+1}. ${esc(q.q)}</b><textarea class="f qze" data-ek="${k}" rows="6" style="width:100%;margin-top:8px">${esc(z.eans[k]||'')}</textarea></div>`).join('')}
 <button class="btn s w" style="width:100%" data-act="qz_submit">سلّم الإجابات</button><div id="qz_st2" class="muted" style="margin-top:6px"></div>
 <div style="text-align:center;margin-top:10px"><a data-act="qz_quit" style="color:var(--muted);cursor:pointer">إلغاء الاختبار</a></div>`}
async function qzSubmit(el){const z=S.qz;z.mcq.forEach((q,k)=>{const r=document.querySelector(`input[name=qz${k}]:checked`);z.ans[k]=r?+r.value:null});document.querySelectorAll('.qze').forEach(t=>z.eans[+t.dataset.ek]=t.value.trim());
 const un=z.mcq.filter((q,k)=>z.ans[k]==null).length;if(un&&!confirm('لم تجب عن '+un+' سؤال اختيار. تسليم الإجابات؟'))return;
 el.disabled=true;const st=$('#qz_st2');let eg=[];
 if(z.essay.length){st.textContent='يصحح الأسئلة المقالية…';try{const o=parseJSON(await ai('grade',{items:z.essay.map((q,k)=>({q:q.q,pts:q.pts||[],ans:z.eans[k]||''}))}))||{};eg=o.r||[]}catch(e){toast('تعذّر تصحيح المقالي: '+e.message)}}
 const mc=z.mcq.filter((q,k)=>z.ans[k]===q.a).length;const es=z.essay.reduce((n,q,k)=>n+(+((eg[k]||{}).s)||0),0);
 const tot=z.mcq.length+z.essay.length*10,got=mc+es;const pct=tot?Math.round(100*got/tot):0;
 z.res={mc,es,eg,pct};lnPrefsLog('quizLog',{at:Date.now(),sc:z.sc,label:z.label,fmt:z.fmt,mc:[mc,z.mcq.length],es:[es,z.essay.length*10],pct},80);
 markStudyDay();render();window.scrollTo(0,0)}
function qzResult(){const z=S.qz,r=z.res;const wrong=z.mcq.filter((q,k)=>z.ans[k]!==q.a).length;
 return `<div class="card srsst"><div><b>${r.pct}%</b><span>النتيجة</span></div>${z.mcq.length?`<div><b>${r.mc}/${z.mcq.length}</b><span>الاختيار</span></div>`:''}${z.essay.length?`<div><b>${r.es}/${z.essay.length*10}</b><span>المقالي</span></div>`:''}</div>
 <div class="two"><button class="btn s" data-act="qz_mkcards" ${wrong||r.eg.some(x=>(+x.s||0)<7)?'':'disabled'}>🃏 حوّل أخطائي إلى بطاقات</button><button class="btn g" data-act="qz_quit">اختبار جديد</button></div>
 ${z.mcq.map((q,k)=>{const ok=z.ans[k]===q.a;return `<div class="card qzq ${ok?'ok':'no'}"><b>${ok?'✅':'❌'} ${k+1}. ${esc(q.q)}</b>${!ok&&z.ans[k]!=null?`<div class="muted">إجابتك: ${esc(q.o[z.ans[k]])}</div>`:''}<div>الصحيح: <b>${esc(q.o[q.a])}</b></div>${q.why?`<div class="muted" style="margin-top:4px">${esc(q.why)}</div>`:''}${q.sid?`<a data-act="open" data-id="${q.sid}" style="font-size:13px;color:var(--primary);cursor:pointer">الفائدة المصدر ‹</a>`:''}</div>`}).join('')}
 ${z.essay.map((q,k)=>{const g=r.eg[k]||{};return `<div class="card qzq"><b>${k+1}. ${esc(q.q)}</b><div style="margin:6px 0"><b>${g.s!=null?g.s:'—'} / 10</b></div>${g.fb?`<div style="line-height:1.9">${esc(g.fb)}</div>`:''}${(q.pts||[]).length?`<details style="margin-top:6px"><summary>نقاط الإجابة النموذجية</summary><ul>${q.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></details>`:''}${q.sid?`<a data-act="open" data-id="${q.sid}" style="font-size:13px;color:var(--primary);cursor:pointer">الفائدة المصدر ‹</a>`:''}</div>`}).join('')}`}
Object.assign(A,{qz_new:(d,el)=>qzNew(el),qz_submit:(d,el)=>qzSubmit(el),qz_quit:()=>{S.qz=null;render()},
 qz_mkcards:()=>{const z=S.qz;let n=0;const add=(sid,c)=>{const i=S.items.find(x=>x.id===sid);if(!i)return;i.qa=(i.qa||[]).concat([Object.assign({id:uid(),b:0,due:0},c)]);n++};
  z.mcq.forEach((q,k)=>{if(z.ans[k]!==q.a&&q.sid)add(q.sid,{t:'qa',q:q.q,a:q.o[q.a]+(q.why?'\n'+q.why:'')})});
  z.essay.forEach((q,k)=>{const g=z.res.eg[k]||{};if((+g.s||0)<7&&q.sid)add(q.sid,{t:'explain',q:q.q,a:(q.pts||[]).map(p=>'• '+p).join('\n')})});
  save();toast('أُضيفت '+n+' بطاقة إلى مراجعتك ✓')}});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.qk!=null&&S.qz)S.qz.ans[+e.target.dataset.qk]=+e.target.value});
document.addEventListener('input',e=>{if(e.target.classList&&e.target.classList.contains('qze')&&S.qz)S.qz.eans[+e.target.dataset.ek]=e.target.value});

// ---------- 4) مختبر الحالات ----------
const CASE_KINDS=['بحسب الفوائد','قانونية — أحوال شخصية','قانونية — مرافعات وتنفيذ','إرشادية أسرية','نفسية تطبيقية'];
function lnCase(){const c=S.cz;const log=PREFS.caseLog||[];
 if(c&&c.res)return czResult();
 if(c&&c.facts)return `<div class="card"><b>${esc(c.title||'حالة')}</b><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.facts)}</div><div style="margin-top:10px"><b>المطلوب:</b> ${esc(c.task||'')}</div>
  <div class="muted" style="font-size:13px;margin-top:8px">يُقيَّم تحليلك في: ${(c.criteria||[]).map(x=>esc(x.n)).join('، ')}</div></div>
  <textarea id="cz_ans" class="f" rows="10" style="width:100%" placeholder="اكتب تحليلك هنا…">${esc(c.ans||'')}</textarea>
  <button class="btn s w" style="width:100%;margin-top:8px" data-act="cz_grade">قيّم تحليلي</button><div id="cz_st" class="muted" style="margin-top:6px"></div>
  <div style="text-align:center;margin-top:10px"><a data-act="cz_quit" style="color:var(--muted);cursor:pointer">حالة أخرى</a></div>`;
 return `<div class="card"><b>⚖️ حالة جديدة</b><label class="l">النطاق</label>${scopeSel('cz_scope',S.czScope)}
 <div class="two"><div><label class="l">نوع الحالة</label><select id="cz_kind" class="f">${CASE_KINDS.map(k=>`<option ${S.czKind===k?'selected':''}>${k}</option>`).join('')}</select></div><div><label class="l">المستوى</label><select id="cz_lv" class="f">${['مبتدئ','متوسط','متقدم'].map(k=>`<option ${(S.czLv||'متوسط')===k?'selected':''}>${k}</option>`).join('')}</select></div></div>
 <p class="muted" style="font-size:13px;margin:6px 0">يؤلّف الذكاء واقعة أو حالة واقعية من فوائد النطاق، فتحللها أنت، ثم يُقيَّم تحليلك بمعيار من أربعة. الكلفة قرابة 3 إلى 6 سنتات.</p>
 <button class="btn ai w" style="width:100%" data-act="cz_new">${ic('spark')} ولّد حالة</button><div id="cz_st" class="muted" style="margin-top:6px"></div></div>
 ${log.length?`<div class="sec"><span>حالاتك السابقة</span></div><div class="card" style="padding:6px 16px">${log.slice(0,10).map(l=>`<div class="kv"><span>${esc(l.title)}<br><small style="color:var(--muted)">${esc(l.label)} · ${new Date(l.at).toLocaleDateString('ar')}</small></span><span><b>${l.pct}%</b></span></div>`).join('')}</div>`:''}
 <div class="spnote">التعلم بالحالات ينقل المعرفة من الحفظ إلى التطبيق: تستخرج الوقائع المؤثرة، وتكيّفها، وتستند إلى النص أو النظرية، ثم تصل إلى الحكم أو خطة التدخل.</div>`}
async function czNew(el){const sc=$('#cz_scope').value;S.czScope=sc;S.czKind=$('#cz_kind').value;S.czLv=$('#cz_lv').value;const L=scopeItems(sc);if(L.length<2){toast('النطاق فيه فوائد قليلة');return}
 el.disabled=true;$('#cz_st').textContent='يؤلّف الحالة…';
 try{const X=excerpts(L,22000,1000);const o=parseJSON(await ai('case',{kind:S.czKind,level:S.czLv,items:X.map(x=>({t:x.t}))}))||{};if(!o.facts)throw new Error('لم تُبنَ حالة');
  S.cz=Object.assign(o,{sc,label:scopeLabel(sc),src:X.map(x=>x.i.id)});render();window.scrollTo(0,0)}catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#cz_st').textContent=''}}
async function czGrade(el){const c=S.cz;c.ans=$('#cz_ans').value.trim();if(c.ans.length<30){toast('اكتب تحليلاً أوفى');return}el.disabled=true;$('#cz_st').textContent='يقيّم تحليلك…';
 try{const o=parseJSON(await ai('casegrade',{facts:c.facts,task:c.task,criteria:c.criteria,model:c.model,ans:c.ans}))||{};const sc=o.scores||[];const tot=(c.criteria||[]).length*5||20,got=sc.reduce((n,x)=>n+(+x.s||0),0);
  c.res={scores:sc,overall:o.overall||'',pct:Math.round(100*got/tot)};lnPrefsLog('caseLog',{at:Date.now(),title:c.title||'حالة',label:c.label,pct:c.res.pct},60);markStudyDay();render();window.scrollTo(0,0)}
 catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#cz_st').textContent=''}}
function czResult(){const c=S.cz,r=c.res;
 return `<div class="card srsst"><div><b>${r.pct}%</b><span>تقييم التحليل</span></div></div>
 <div class="card"><b>${esc(c.title||'')}</b>${(c.criteria||[]).map(k=>{const s=r.scores.find(x=>x.k===k.k)||{};return `<div style="margin-top:10px"><div class="kv" style="padding:0"><span><b>${esc(k.n)}</b></span><span>${s.s!=null?s.s:'—'} / 5</span></div><div class="muted" style="line-height:1.9">${esc(s.fb||'')}</div></div>`}).join('')}
 ${r.overall?`<div style="margin-top:12px;line-height:1.9">📌 ${esc(r.overall)}</div>`:''}</div>
 <details class="card"><summary><b>التحليل النموذجي</b></summary><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.model||'')}</div></details>
 <details class="card"><summary><b>تحليلك</b></summary><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.ans||'')}</div></details>
 <div class="two"><button class="btn s" data-act="cz_save">احفظ الحالة وتحليلي كفائدة</button><button class="btn g" data-act="cz_quit">حالة أخرى</button></div>`}
Object.assign(A,{cz_new:(d,el)=>czNew(el),cz_grade:(d,el)=>czGrade(el),cz_quit:()=>{S.cz=null;render()},
 cz_save:()=>{const c=S.cz,r=c.res;const first=c.src&&S.items.find(i=>i.id===c.src[0]);
  sheetCapture(null,{title:'حالة: '+(c.title||''),text:`الوقائع:\n${c.facts}\n\nالمطلوب: ${c.task}\n\nتحليلي:\n${c.ans}\n\nالتقييم (${r.pct}%): ${r.overall||''}\n\nالتحليل النموذجي:\n${c.model||''}`,degree:'تأليفي',field:first?first.field:undefined,notebook:first?first.notebook:undefined,stage:'raw'})}});

// ---------- 5) المحفوظات ----------
const MEM_INT=[0,1,2,4,7,15,30,60];
function memSplit(t){const L=String(t||'').replace(/\r/g,'').split(/\n+|(?<=[.؟?!؛:،])\s+/).map(s=>s.trim()).filter(Boolean);const out=[];
 L.forEach(s=>{const w=s.split(/\s+/);for(let k=0;k<w.length;k+=14){const part=w.slice(k,k+14).join(' ');if(part)out.push(part)}});
 const m=[];out.forEach(s=>{if(m.length&&s.split(/\s+/).length<4)m[m.length-1]+=' '+s;else m.push(s)});return m.slice(0,80)}
const memItems=()=>S.items.filter(i=>i.mem&&Array.isArray(i.mem.seg)&&i.mem.seg.length);
function lnMemo(){if(S.mz)return mzView();const M=memItems(),now=Date.now(),due=M.filter(i=>(i.mem.due||0)<=now);
 const res=S.mq?LN_POOL().concat(S.items.filter(i=>isVault(i)?false:true)).filter((i,k,a)=>a.indexOf(i)===k&&!i.mem&&norm(itxt(i)).includes(norm(S.mq))).slice(0,15):[];
 return `<div class="card srsst"><div><b>${M.length}</b><span>نص للحفظ</span></div><div><b>${due.length}</b><span>للتسميع اليوم</span></div><div><b>${M.filter(i=>(i.mem.b||0)>=5).length}</b><span>محفوظ</span></div></div>
 ${due.length?`<div class="sec"><span>للتسميع اليوم</span></div>${due.map(i=>`<div class="rel" data-act="mz_go" data-id="${i.id}"><span>📖 ${esc((i.title||autoTitle(i.text)).slice(0,70))} <small style="color:var(--muted)">· ${i.mem.seg.length} مقطع</small></span></div>`).join('')}`:''}
 <div class="card"><b>➕ أضف نصاً للحفظ</b><div class="muted" style="font-size:13px;margin:4px 0 8px">آية أو حديث أو متن أو قاعدة. يُقسَّم إلى مقاطع قصيرة، وتسمّعها مقطعاً مقطعاً.</div>
 <input id="mq" class="f" placeholder="ابحث عن الفائدة بكلمة منها…" value="${esc(S.mq||'')}"><button class="btn g w" style="width:100%;margin-top:6px" data-act="mq_go">بحث</button>
 ${res.map(i=>`<div class="rel" data-act="mz_add" data-id="${i.id}"><span>${esc((i.title||autoTitle(i.text)).slice(0,80))} <b style="color:var(--primary)">＋</b></span></div>`).join('')}</div>
 ${M.length?`<div class="sec"><span>كل المحفوظات</span></div>${M.map(i=>`<div class="rel" data-act="mz_go" data-id="${i.id}"><span>${'●'.repeat(Math.min(5,i.mem.b||0))}${'○'.repeat(Math.max(0,5-(i.mem.b||0)))} ${esc((i.title||autoTitle(i.text)).slice(0,70))}</span></div>`).join('')}`:''}
 <div class="spnote">التسميع: يظهر لك المقطع السابق مفتاحاً، وتستحضر المقطع التالي من حفظك، ثم تكشفه وتقيّم نفسك. ما تخطئ فيه يعود إليك أسرع.</div>`}
function mzView(){const z=S.mz,i=S.items.find(x=>x.id===z.id);if(!i||!i.mem){S.mz=null;return lnMemo()}const seg=i.mem.seg;
 if(z.k>=seg.length){const bad=z.bad;S.mz=null;const m=i.mem;m.b=bad?Math.max(0,(m.b||0)-1):Math.min(MEM_INT.length-1,(m.b||0)+1);m.due=Date.now()+MEM_INT[m.b]*DAY+(bad?0:0);if(bad)m.due=Date.now()+DAY;m.n=(m.n||0)+1;save();markStudyDay();
  return `<div class="empty">${ic('check').replace('class="i"','class="i" style="width:44px;height:44px;color:var(--ok)"')}<div style="margin-top:8px;font-size:18px;font-weight:600;color:var(--ink)">${bad?'أكملت التسميع، وفيه '+bad+' مقطع يحتاج تثبيتاً':'أحسنت، سمّعته كاملاً'}</div>موعد التسميع القادم بعد ${Math.max(1,Math.round((m.due-Date.now())/DAY))} يوم<div style="margin-top:12px"><a data-act="ln_sec" data-p="memo" style="color:var(--primary);cursor:pointer">العودة إلى المحفوظات</a></div></div>`}
 return `<div class="rvtop"><span>مقطع ${z.k+1} / ${seg.length}</span><span class="rvx"><a data-act="mz_full">النص كاملاً</a> · <a data-act="mz_end">إنهاء</a></span></div>
 <div class="card rvc"><div class="rvbc">${esc((i.title||autoTitle(i.text)).slice(0,70))}</div>
 ${z.k?`<div class="muted serif" style="font-size:19px;line-height:2">… ${esc(seg[z.k-1])}</div>`:'<div class="muted">من البداية:</div>'}
 <div class="serif" style="font-size:24px;line-height:2.1;margin-top:8px;${z.show?'':'filter:blur(9px);user-select:none'}">${esc(seg[z.k])}</div></div>
 ${z.show?`<div class="two"><button class="btn g" data-act="mz_g" data-g="0">أخطأت فيه</button><button class="btn s" data-act="mz_g" data-g="1">سمّعته صحيحاً</button></div>`:`<button class="btn w" style="width:100%" data-act="mz_show">اكشف المقطع</button>`}
 ${z.full?`<div class="card serif" style="font-size:19px;line-height:2;white-space:pre-wrap">${esc(seg.join('\n'))}</div>`:''}
 <div style="text-align:center;margin-top:10px"><a data-act="mz_rm" style="color:var(--muted);cursor:pointer;font-size:13px">إزالة من المحفوظات</a></div>`}
Object.assign(A,{mq_go:()=>{S.mq=$('#mq').value.trim();render()},
 mz_add:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const seg=memSplit(bodyNoTitle(i).replace(YTRE,''));if(!seg.length){toast('النص فارغ');return}i.mem={seg,b:0,due:0,at:Date.now()};S.mq='';save();toast('أُضيف للحفظ: '+seg.length+' مقطع');render()},
 mz_go:d=>{S.mz={id:d.id,k:0,show:false,bad:0};render();window.scrollTo(0,0)},mz_show:()=>{S.mz.show=true;render()},mz_full:()=>{S.mz.full=!S.mz.full;render()},
 mz_g:d=>{if(d.g==='0')S.mz.bad++;S.mz.k++;S.mz.show=false;render()},mz_end:()=>{S.mz=null;render()},
 mz_rm:()=>{const i=S.items.find(x=>x.id===S.mz.id);if(i&&confirm('إزالة هذا النص من المحفوظات؟')){delete i.mem;S.mz=null;save();render()}}});

function crsNextExam(c){const now=sod();const L=[['المنتصف',c.mid],['النهائي',c.fin]].filter(x=>x[1]).map(([n,d])=>({n,t:new Date(d+'T09:00').getTime()})).filter(x=>x.t>=now).sort((a,b)=>a.t-b.t);return L[0]?{n:L[0].n,t:L[0].t,d:Math.ceil((L[0].t-now)/DAY)}:null}
function crsPlan(c){const ex=crsNextExam(c);if(!ex)return '';const L=crsItems(c),days=Math.max(1,ex.d-1);const studyDays=Math.max(1,days-Math.min(3,Math.floor(days/4)));
 const per=Math.ceil(L.length/studyDays);const out=[];for(let k=0;k<Math.min(days,60);k++){const t=sod()+k*DAY;const ds=new Date(t).toLocaleDateString('ar',{weekday:'short',day:'numeric',month:'short'});
  if(k<studyDays){const part=L.slice(k*per,(k+1)*per);if(part.length)out.push(`<div class="kv"><span>${ds}</span><span>مذاكرة ${part.length} فائدة + مراجعة البطاقات المستحقة</span></div>`)}
  else out.push(`<div class="kv"><span>${ds}</span><span>${k===days-1?'مراجعة نهائية + اختبار محاكاة':'مراجعة شاملة واختبار ذاتي'}</span></div>`)}
 return `<div class="card" style="padding:6px 16px"><b style="display:block;margin:8px 0">🗓 خطة المذاكرة حتى ${ex.n} (${ex.d} يوم)</b>${out.join('')}</div><button class="btn g w" style="width:100%" data-act="crs_cal" data-id="${c.id}">⏰ أضف موعد ${ex.n} إلى التقويم</button>`}
function ovTree(n,d){if(!n)return '';const kids=(n.c||[]).map(x=>ovTree(x,d+1)).join('');return d===0?`<div class="ovt"><b>${esc(n.t||'')}</b>${kids?`<ul>${kids}</ul>`:''}</div>`:`<li>${esc(n.t||'')}${kids?`<ul>${kids}</ul>`:''}</li>`}
// ---------- 6) دراستي: النظام الجامعي (v1.85) ----------
const TK={hw:['📝','واجب'],quiz:['✏️','كويز'],mid:['📘','اختبار المنتصف'],fin:['🎓','الاختبار النهائي'],proj:['📂','مشروع'],pres:['🎤','عرض تقديمي'],ms:['🏁','محطة في الرسالة'],meet:['👨‍🏫','لقاء المشرف'],sub:['📮','موعد تسليم'],catch:['🔁','تعويض ما فاتني'],fee:['💳','دفع الرسوم'],reg:['🗂','تسجيل'],proc:['📄','إجراء إداري']};
const TK_CRS=['hw','quiz','mid','fin','proj','pres','catch'],TK_PRG=['fee','reg','proc'],TK_TH=['ms','meet','sub','fee','reg','proc'];
const TST={todo:['○','لم يبدأ'],doing:['◐','قيد العمل'],done:['✓','أُنجز'],missed:['✗','فاتني']};
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],WDC=['SU','MO','TU','WE','TH','FR','SA'];
const DEGS=['بكالوريوس','ماجستير','دكتوراه','دبلوم'];
const AAU_LOC='Al Ain University - Abu Dhabi Campus, Abu Dhabi, UAE';
