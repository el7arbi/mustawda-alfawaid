/* ---------- الدفعة الأسبوعية للمنشورات (v1.89) — وفق «سياسة النشر ومنهجيته» ---------- */
const PW_PIL={fam:['👨‍👩‍👧','الأسرة والعلاقات'],psy:['🧠','النفس والمهارات'],val:['💎','القيم والحكم'],law:['⚖️','القانون الأسري']};
const PW_FMT={car:['🎠','كاروسيل'],reel:['🎬','ريلز'],card:['🖼','بطاقة']};
const PW_DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const PW_TIMES=[['ig','إنستغرام','7:00 م'],['fb','فيسبوك','1:00 م'],['x','إكس','12:00 م'],['wa','واتساب','7:00 ص']];
const PW_ST={gen:['⏳','يُجهَّز…'],draft:['📝','بانتظار اعتمادك'],ok:['✓','معتمد'],done:['📣','نُشر'],err:['⚠️','تعذّر التجهيز'],empty:['∅','بلا فائدة مناسبة'],skip:['⤼','تخطّيته']};
const PW_LIBV=['الآداب والرقائق والحكمة','الشريعة الإسلامية','الفلسفة والفكر','اللغة والبلاغة','التاريخ والسير والأعلام'];
let PW_BUSY=false;
const pwSat=(t=Date.now())=>{const d=new Date(sod(t));return d.getTime()-((d.getDay()+1)%7)*DAY};
function pwPlan(sat){const wk=Math.ceil(new Date(sat).getDate()/7);const tue=wk===1?['law','car']:wk===3?['fam','car']:['val','car'];
 return [['fam','car'],['psy','reel'],['fam','reel'],tue,['psy','car'],['fam','reel'],['val','card']]}
function pwPil(i){if(i.lab&&i.lab.no){const d=(i.lab.dom||'')+' '+(i.lab.typ||'');return /أسر|زوج/.test(d)?'fam':/نفس|مهار/.test(d)?'psy':/قانون/.test(d)?'law':'val'}
 const f=i.field,t=(i.title||'')+' '+String(i.text||'').slice(0,400);
 if(f==='الأسرة')return 'fam';if(['علم النفس','التنمية البشرية','علم الاجتماع'].includes(f))return 'psy';
 if(f==='القانون')return /الأحوال|الأسر|الوساطة|الصلح|التوجيه|الحضانة|النفقة|الطلاق|الزواج/.test((i.notebook||'')+' '+(i.topic||'')+' '+t)?'law':'';
 if(PW_LIBV.includes(f))return 'val';
 if(/زوج|أسر|طلاق|الأبناء|أبناء|تربية|الوالدين|بيت/.test(t))return 'fam';if(/نفس|مشاعر|عاطف|قلق|ضغوط|الذات/.test(t))return 'psy';return 'val'}
const pwBody=i=>mdPlain(bodyNoTitle(i)).replace(YTRE,'').trim();
const PW_ARC='أرشيف المنشورات';
const pwOk=i=>!isVault(i)&&!/مسألة (?:للبحث|أُجيبت|مغلقة)/.test(i.tags||'')&&!(i.lp&&i.lp.k==='acd')&&i.notebook!==PW_ARC&&i.source_app!=='pubw'&&!pendHas(i)&&!inSort(i)&&natOf(i)!=='task'&&!isBio(i)&&!(PREFS.pubUsed||[]).includes(i.id)&&!(PREFS.pubNo||[]).includes(i.id)&&(i.field!=='صندوق الأفكار'||!!(i.lab&&i.lab.pubq))&&pwBody(i).length>=60&&pwBody(i).length<=2500;
function pwScore(i){return (i.lab&&i.lab.pubq?100:0)+(i.stage==='ready'?40:i.stage==='verified'?25:0)+(i.fav?20:0)+(srcLine(i)?10:0)+(isMine(i)?8:0)+Math.random()*15}
function pwPick(p,used){const C=S.items.filter(i=>!used.has(i.id)&&pwPil(i)===p&&pwOk(i)).map(i=>[pwScore(i),i]).sort((a,b)=>b[0]-a[0]);return C.length?C[0][1]:null}
const pwCur=()=>{const w=PREFS.pubw;return w&&w.k===dayKey(pwSat())?w:null};
const pwSlot=(k,d)=>{const w=PREFS.pubw;return w&&w.k===k?w.slots.find(s=>s.d===d):null};
const pwDate=(w,d)=>new Date(w.sat+d*DAY+12*36e5);
async function pwBuild(force){if(PW_BUSY)return;if(!S.aiOn){toast('فعّل الذكاء من الإعدادات أولاً');return}
 const sat=pwSat(),k=dayKey(sat);if(pwCur()&&!force)return;
 const used=new Set();const slots=pwPlan(sat).map(([p,f],d)=>{let it=pwPick(p,used);if(!it&&p==='law')it=pwPick('fam',used);if(it)used.add(it.id);return {d,p,f,id:it?it.id:'',st:it?'gen':'empty'}});
 if(PREFS.pubw&&PREFS.pubw.k!==k){const H=PREFS.pubHist||(PREFS.pubHist=[]);H.unshift(PREFS.pubw);if(H.length>12)H.length=12}
 PREFS.pubw={k,sat,at:Date.now(),slots};prefsSave();render();pwRefresh();
 PW_BUSY=true;try{for(const s of slots)if(s.id)await pwGen(k,s.d)}finally{PW_BUSY=false}toast('✍️ منشورات الأسبوع جاهزة لاعتمادك')}
async function pwGen(k,d,note){let s=pwSlot(k,d);if(!s||!s.id)return;const i=S.items.find(x=>x.id===s.id);if(!i){s.st='empty';return}
 s.st='gen';pwRefresh(d);const prev=note&&s.tx?JSON.stringify(s.tx):'';
 try{const P={fmt:s.f,pil:PW_PIL[s.p][1],title:i.title||'',text:pwBody(i),cite:srcLine(i)||'',mine:isMine(i),note:note||'',prev};let raw;for(let t=0;t<2;t++){try{raw=await ai('weekpost',P);break}catch(e){if(t||!/load failed|failed to fetch|network|timeout|504|502/i.test(String(e.message||e)))throw e;await new Promise(r=>setTimeout(r,2500))}}
  let j=null;for(let t=0;t<2&&!j;t++){try{j=parseJSON(raw)}catch(e){if(t)throw e;raw=await ai('weekpost',P)}}
  if(!j||!j.ig)throw new Error('رد غير مفهوم');j=await pwEdit(j,i,s.f,P);s=pwSlot(k,d)||s;s.fix=j.fix||null;
  s.tx={ig:String(j.ig).slice(0,2200),fb:String(j.fb||''),x:String(j.x||''),wa:String(j.wa||''),slides:Array.isArray(j.slides)?j.slides.filter(x=>x&&(x.t||x.b)).slice(0,10).map(x=>({t:String(x.t||''),b:String(x.b||'')})):null,reel:String(j.reel||'')};s.st='draft';s.gat=Date.now()}
 catch(e){s=pwSlot(k,d)||s;s.st='err';s.er=String(e.message||e).slice(0,120)}
 prefsSave();pwRefresh(d);render()}
/* المراجعة الثانية: مدقّق يحذف الركيك وما لا معنى له قبل أن تراه (v1.94) */
async function pwEdit(j,i,f,P){try{const raw=await ai('weekedit',{draft:JSON.stringify({ig:j.ig,slides:j.slides||null,reel:j.reel||'',fb:j.fb||'',x:j.x||'',wa:j.wa||''}),title:P?P.title:(i.title||''),text:P?P.text:pwBody(i),cite:P?P.cite:(srcLine(i)||''),mine:P?P.mine:isMine(i),fmt:f});const e=parseJSON(raw);
 if(e&&e.ig&&String(e.ig).length>40)return Object.assign({},j,{ig:e.ig,slides:Array.isArray(e.slides)&&e.slides.length?e.slides:j.slides,reel:e.reel!=null?e.reel:j.reel,fb:e.fb||j.fb,x:e.x||j.x,wa:e.wa||j.wa,fix:Array.isArray(e.fix)?e.fix.map(String).slice(0,6):null})}catch(e){console.warn('weekedit',e)}return j}
async function pwPolishAll(){const w=pwCur();if(!w||PW_BUSY)return;const L=w.slots.filter(s=>s.tx&&s.st==='draft');if(!L.length){toast('لا مسودات بانتظار اعتمادك');return}PW_BUSY=true;let n=0;toast('تُراجَع '+L.length+' مسودات…');
 try{for(const s of L){const i=S.items.find(x=>x.id===s.id);if(!i)continue;s.st='gen';pwRefresh(s.d);render();try{const j=await pwEdit(Object.assign({},s.tx),i,s.f,null);const x=pwSlot(w.k,s.d)||s;x.tx={ig:String(j.ig).slice(0,2200),fb:String(j.fb||''),x:String(j.x||''),wa:String(j.wa||''),slides:Array.isArray(j.slides)?j.slides.filter(y=>y&&(y.t||y.b)).slice(0,10).map(y=>({t:String(y.t||''),b:String(y.b||'')})):null,reel:String(j.reel||'')};x.fix=j.fix||null;x.gat=Date.now();n++}catch(e){}const x=pwSlot(w.k,s.d)||s;x.st='draft';prefsSave();pwRefresh(s.d);render()}}
 finally{PW_BUSY=false}toast('رُوجعت '+n+' مسودات ✓')}
function pwRefresh(d){const sh=$('#pwsheet');if(!sh)return;const w=pwCur();if(!w)return;if(d==null){sheetWeek();return}const el=$('#pws'+d);if(el)el.outerHTML=pwCard(w,w.slots.find(s=>s.d===d))}
function pwCard(w,s){const i=S.items.find(x=>x.id===s.id),st=PW_ST[s.st]||PW_ST.draft,dt=pwDate(w,s.d),today=dayKey(dt)===dayKey(Date.now());
 const head=(s.tx&&s.tx.ig||'').split('\n').find(x=>x.trim())||'';
 return `<div class="card pws ${s.st} ${today?'today':''}" id="pws${s.d}"><div class="pwh"><b>${PW_DAYS[s.d]} <small>${nf({day:'numeric',month:'long'}).format(dt)}</small></b><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="bd">${PW_FMT[s.f][0]} ${PW_FMT[s.f][1]}</span><span class="pwst">${st[0]} ${st[1]}</span></div>
 ${i?`<div class="pwt" data-act="open" data-id="${i.id}">${esc(i.title||autoTitle(i.text))}</div>`:'<div class="spnote">لا توجد فائدة مناسبة لهذا المحور بعد. اختر واحدة من أي بطاقة بزر «✍️ إلى منشورات الأسبوع».</div>'}
 ${head&&s.st!=='gen'?`<div class="pwx">${esc(head.slice(0,140))}</div>`:''}
 <div class="tks">${s.st==='draft'?`<button class="on" data-act="pw_ok" data-d="${s.d}">✓ اعتمد</button>`:''}${s.tx&&s.st!=='gen'?`<button data-act="pw_slot" data-d="${s.d}">✏️ راجع</button>`:''}${s.st==='ok'||s.st==='draft'?`<button data-act="pw_pub" data-d="${s.d}">📣 انشر</button>`:''}${s.st==='ok'?`<button data-act="pw_done" data-d="${s.d}">✓ نشرتُه</button>`:''}${s.st==='done'&&s.arc&&S.items.some(x=>x.id===s.arc)?`<button data-act="open" data-id="${s.arc}">🗂 في الأرشيف</button>`:''}${s.st==='err'?`<button data-act="pw_re" data-d="${s.d}">↻ أعد المحاولة</button>`:''}${s.st!=='done'&&s.st!=='gen'?`<button data-act="pw_swap" data-d="${s.d}">🔄 فائدة أخرى</button>`:''}${s.st!=='done'&&s.st!=='gen'&&s.st!=='skip'?`<button data-act="pw_skip" data-d="${s.d}">⤼ تخطَّ</button><button data-act="pw_more" data-d="${s.d}">📅 أجّل…</button>`:''}</div></div>`}
function pwSum(w){const L=w.slots.filter(s=>(s.st==='done'||s.st==='ok')&&s.d<6).map(s=>{const i=S.items.find(x=>x.id===s.id);if(!i)return '';const t=(s.tx&&s.tx.wa||pwBody(i)).replace(/\s+/g,' ').trim();return '◆ '+(i.title||autoTitle(i.text))+'\n'+t.slice(0,140)+(t.length>140?'…':'')}).filter(Boolean);
 return L.length?`🌿 حصاد الأسبوع في «مودة ورحمة»\n\n${L.join('\n\n')}\n\nجمعة مباركة، ونلقاكم الأسبوع القادم بإذن الله.`:''}
function sheetWeek(){const w=pwCur();
 if(!w){openSheet(`<div class="hd" id="pwsheet"><h2>✍️ منشورات الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><b>لم تُجهَّز دفعة هذا الأسبوع بعد</b><div class="spnote" style="margin:6px 0 10px">يختار التطبيق 7 فوائد بنسب المحاور (الأسرة 45%، النفس والمهارات 30%، القيم والحكم 20%، القانون الأسري 5%)، ويكتب لكل منها نسخة لإنستغرام وفيسبوك وإكس وقناة واتساب، ثم تعتمدها أنت. الأفكار التي قررت في المختبر أن تكون «منشوراً» تتقدّم على غيرها.</div>${S.aiOn?`<button class="btn w" data-act="pw_build">✨ جهّز دفعة الأسبوع</button>`:'<div class="spnote">فعّل الذكاء من الإعدادات أولاً.</div>'}</div>`);return}
 const n=k=>w.slots.filter(s=>s.st===k).length,sum=pwSum(w);
 openSheet(`<div class="hd" id="pwsheet"><h2>✍️ منشورات الأسبوع</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote" style="margin:-4px 0 8px">من السبت ${nf({day:'numeric',month:'long'}).format(pwDate(w,0))} إلى الجمعة ${nf({day:'numeric',month:'long'}).format(pwDate(w,6))} · ${n('draft')} بانتظار اعتمادك · ${n('ok')} معتمد · ${n('done')} نُشر${n('gen')?' · '+n('gen')+' تُجهَّز الآن':''}</div>
 <div class="pwtimes">${PW_TIMES.map(t=>`<span>${t[1]} <b>${t[2]}</b></span>`).join('')}</div>
 ${n('draft')>1?`<button class="btn w" style="margin-bottom:10px" data-act="pw_okall">✓ اعتمد الكل (${n('draft')})</button>`:''}${n('draft')&&S.aiOn&&!PW_BUSY?`<button class="btn g w" style="margin-bottom:10px" data-act="pw_polish">🧐 راجع لغة المسودات (${n('draft')})</button>`:''}
 ${w.slots.map(s=>pwCard(w,s)).join('')}
 <div class="card"><b>📮 حصاد الأسبوع لقناة «مودة ورحمة»</b><div class="spnote" style="margin:4px 0 8px">يُنشر آخر الجمعة، ويُبنى مما اعتمدته أو نشرته هذا الأسبوع.</div>${sum?`<textarea id="pw_sum" class="f" style="min-height:140px;font-family:inherit;font-size:15px">${esc(sum)}</textarea><div class="row" style="margin-top:8px"><button class="btn s" data-act="pw_sumshare">${ic('share')} مشاركة إلى واتساب</button><button class="btn g" data-act="pw_sumcopy">${ic('copy')} نسخ</button></div>`:'<div class="spnote">يظهر هنا بعد اعتماد منشورات الأسبوع.</div>'}</div>
 ${S.aiOn&&!PW_BUSY?`<button class="btn g w" style="margin-top:6px" data-act="pw_rebuild">↻ أعد تجهيز الدفعة كلها</button>`:''}`)}
function sheetPwSlot(d){const w=pwCur();if(!w)return;const s=w.slots.find(x=>x.d===d);if(!s||!s.tx)return;const i=S.items.find(x=>x.id===s.id);const tx=s.tx;
 const ta=(id,lab,v,h)=>`<label class="l">${lab}</label><textarea id="${id}" class="f" style="min-height:${h||120}px;font-family:inherit;font-size:15px">${esc(v||'')}</textarea>`;
 openSheet(`<div class="hd"><h2>${PW_DAYS[d]} · ${PW_FMT[s.f][0]} ${PW_FMT[s.f][1]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="card"><div class="pwh"><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="pwst">${(PW_ST[s.st]||PW_ST.draft).join(' ')}</span></div>${i?`<div class="pwt" data-act="open" data-id="${i.id}">${esc(i.title||autoTitle(i.text))} ›</div>`:''}</div>${s.fix&&s.fix.length?`<div class="card"><b>🧐 ما أصلحه المدقّق</b><ul class="pwfix">${s.fix.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${ta('pw_ig',brandIc('ig','sm')+' إنستغرام · الكابشن (7:00 م)',tx.ig,170)}
 ${s.f==='car'?ta('pw_sl','شرائح الكاروسيل (العنوان في سطر، ونصه تحته، وبين الشرائح سطر ---)',(tx.slides||[]).map(x=>x.t+'\n'+x.b).join('\n---\n'),200)+`<button class="btn g w" style="margin-top:6px" data-act="pw_slimg" data-d="${d}">🖼 صور الشرائح</button><div id="pw_slv" class="pwsl"></div>`:''}
 ${s.f==='reel'?ta('pw_reel','نص الريلز (تؤديه أمام الكاميرا)',tx.reel,170):''}
 ${ta('pw_fb',brandIc('fb','sm')+' فيسبوك (1:00 م)',tx.fb,140)}${ta('pw_x',brandIc('x','sm')+' إكس (12:00 م) · بين التغريدات سطر ---',tx.x,120)}${ta('pw_wa',brandIc('wa','sm')+' قناة واتساب (7:00 ص)',tx.wa,110)}
 <div class="card cmdbox" style="margin-top:12px"><b>✍️ ملاحظاتك على هذا المنشور</b><div class="spnote">مثل: اختصر الكابشن، أو ابدأ بسؤال، أو أضف مثالاً من الحياة الزوجية</div><textarea id="pw_note" class="f" style="min-height:70px;font-family:inherit;font-size:15px"></textarea><button class="btn ai w" style="margin-top:6px" data-act="pw_note" data-d="${d}">${ic('spark')} نفّذ</button></div>
 <div class="row" style="margin-top:12px"><button class="btn" style="flex:1" data-act="pw_save" data-d="${d}">حفظ</button>${s.st==='draft'?`<button class="btn s" style="flex:1" data-act="pw_save" data-ok="1" data-d="${d}">✓ احفظ واعتمد</button>`:''}</div>
 <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn g" data-act="pw_pub" data-d="${d}">📣 انشر</button><button class="btn g" data-act="pw_copy" data-k="fb" data-d="${d}">${ic('copy')} نص فيسبوك</button><button class="btn g" data-act="pw_swap" data-d="${d}">🔄 فائدة أخرى</button></div>`)}
function pwRead(s){const v=id=>{const el=$('#'+id);return el?el.value.trim():null};const tx=s.tx||{};
 [['ig','pw_ig'],['fb','pw_fb'],['x','pw_x'],['wa','pw_wa'],['reel','pw_reel']].forEach(([k,id])=>{const x=v(id);if(x!=null)tx[k]=x});
 const sl=v('pw_sl');if(sl!=null)tx.slides=sl.split(/\n\s*---\s*\n/).map(b=>{const L=b.trim().split('\n');return {t:(L.shift()||'').trim(),b:L.join('\n').trim()}}).filter(x=>x.t||x.b);s.tx=tx}
async function pwSlideImgs(d){const w=pwCur(),s=w&&w.slots.find(x=>x.d===d);if(!s)return;pwRead(s);const i=S.items.find(x=>x.id===s.id);if(!i)return;const box=$('#pw_slv');if(box)box.innerHTML='<div class="spnote">تُرسم الشرائح…</div>';
 const B=[];for(const sl of (s.tx.slides||[]))B.push(await drawCard(Object.assign({},i,{title:sl.t,text:sl.b,media:[],icon:i.icon}),{jpeg:true}));
 const files=B.map((b,k)=>new File([b],`slide-${k+1}.jpg`,{type:'image/jpeg'}));
 if(box)box.innerHTML=B.map(b=>`<img src="${URL.createObjectURL(b)}" alt="">`).join('')+`<button class="btn s w" style="margin-top:8px" data-act="pw_slshare">${ic('share')} احفظ أو شارك الشرائح (${files.length})</button>`;window.__pwFiles=files}
function pwPublish(d){const w=pwCur(),s=w&&w.slots.find(x=>x.d===d);if(!s)return;if($('#pw_ig'))pwRead(s);const i=S.items.find(x=>x.id===s.id);if(!i)return;prefsSave();sheetPub(i.id);
 const fill=()=>{const set=(id,v)=>{const el=$('#'+id);if(el&&v){el.value=v;el.dispatchEvent(new Event('input'))}};set('p_ig',s.tx.ig);set('p_x',s.tx.x);set('p_wa',s.tx.wa);
  const h=$('#sheet .hd');if(h&&!$('#pwback')){h.insertAdjacentHTML('afterend',`<div class="card ibc" id="pwback"><div><b>📣 منشور ${PW_DAYS[d]} من دفعة الأسبوع</b><small>النصوص من الدفعة. بعد النشر اضغط «نشرتُه».</small></div><span class="tks"><button class="on" data-act="pw_done" data-d="${d}">✓ نشرتُه</button><button data-act="pw_more" data-d="${d}">⋯ أجّل</button><button data-act="pw_open">الدفعة</button></span></div>`)}};
 fill();setTimeout(fill,600)}
function pwTodayCard(){const w=pwCur();if(!w)return '';const s=w.slots.find(x=>dayKey(pwDate(w,x.d))===dayKey(Date.now()));if(!s||s.st==='skip'||s.st==='empty')return '';const i=S.items.find(x=>x.id===s.id);if(!i)return '';const st=PW_ST[s.st]||PW_ST.draft;
 return `<div class="card pwtd ${s.st}"><div class="pwh"><b>📣 منشور اليوم</b><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="bd">${PW_FMT[s.f][0]} ${PW_FMT[s.f][1]}</span><span class="pwst">${st[0]} ${st[1]}</span></div><div class="pwt" data-act="${s.tx?'pw_slot':'pw_open'}" data-d="${s.d}">${esc(i.title||autoTitle(i.text))}</div>
 <div class="tks">${s.st==='done'?'<span class="spnote">نُشر اليوم ✓</span>':`${s.st==='draft'?`<button class="on" data-act="pw_ok" data-d="${s.d}">✓ اعتمد</button>`:''}<button data-act="pw_more" data-d="${s.d}">⋯ استبعد أو أجّل</button>${s.tx?`<button data-act="pw_pub" data-d="${s.d}">📣 انشر الآن</button><button data-act="pw_slot" data-d="${s.d}">✏️ راجع</button>`:''}${s.st==='ok'?`<button data-act="pw_done" data-d="${s.d}">✓ نشرتُه</button>`:''}`}<button data-act="pw_open">الأسبوع ›</button></div></div>`}
function pwStudioCard(){const w=pwCur();if(!w)return `<div class="card pwsc" data-act="pw_open"><div class="pwh"><b>✍️ منشورات الأسبوع</b><span class="pwst">${S.aiOn?'جهّز الدفعة ›':'فعّل الذكاء أولاً'}</span></div><div class="spnote">7 منشورات من فوائدك بنسب المحاور، لإنستغرام وفيسبوك وإكس وقناة واتساب</div></div>`;
 const n=k=>w.slots.filter(s=>s.st===k).length;return `<div class="card pwsc" data-act="pw_open"><div class="pwh"><b>✍️ منشورات الأسبوع</b><span class="pwst">${n('draft')?n('draft')+' بانتظار اعتمادك':'افتح ›'}</span></div>
 <div class="pwdots">${w.slots.map(s=>`<span class="pwd ${s.st} ${dayKey(pwDate(w,s.d))===dayKey(Date.now())?'today':''}" title="${PW_DAYS[s.d]} · ${(PW_ST[s.st]||PW_ST.draft)[1]}"><i>${PW_DAYS[s.d].replace('ال','').slice(0,2)}</i>${(PW_ST[s.st]||PW_ST.draft)[0]}</span>`).join('')}</div>
 <div class="spnote">${n('ok')} معتمد · ${n('done')} نُشر · ${n('gen')?n('gen')+' تُجهَّز · ':''}من ${nf({day:'numeric',month:'long'}).format(pwDate(w,0))}</div>
 <div class="plbtns">${PLATS.map(p=>`<button data-act="st_sec" data-p="pl_${p.k}">${brandIc(p.k)}<span>${p.b}</span></button>`).join('')}</div></div>`}

/* أيقونات المنصات الرسمية — Simple Icons (CC0) */
const BRAND={ig:['إنستغرام','#E4405F','M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],x:['إكس','#000000','M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z'],wa:['واتساب','#25D366','M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'],fb:['فيسبوك','#0866FF','M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z']};
const brandIc=(k,cls)=>{const b=BRAND[k];return b?`<span class="bri bri-${k} ${cls||''}" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="${b[2]}"/></svg></span>`:''};
/* المنصات: أضف منصة جديدة هنا (مع أيقونتها في BRAND ونصها في دفعة الأسبوع) فتظهر صفحتها وزرها تلقائياً */
const PLATS=[{k:'ig',t:'منشورات إنستغرام',b:'إنستغرام',sub:'معاينة البطاقة والكابشن كما ستظهر، والاعتماد والنشر',img:1},
 {k:'fb',t:'منشورات فيسبوك',b:'فيسبوك',sub:'المنشور مع صورة البطاقة، والاعتماد والنشر',img:1},
 {k:'x',t:'منشورات إكس',b:'إكس',sub:'التغريدات وسلاسلها مع عدّاد الأحرف، والاعتماد والنشر'},
 {k:'wa',t:'قناة «مودة ورحمة» على واتساب',b:'القناة',sub:'رسائل القناة اليومية وحصاد الجمعة'}];
const PL_SEC=Object.fromEntries(PLATS.map(p=>['pl_'+p.k,p.k]));
const PL_F=[['all','الكل'],['draft','بانتظار اعتمادك'],['ok','معتمد'],['done','نُشر']];
let PL_IMG={};
function plTx(s,k){return String((s.tx||{})[k]||'')}
function plCount(k){const w=pwCur();if(!w)return '';const L=w.slots.filter(s=>s.tx&&plTx(s,k));const dr=w.slots.filter(s=>s.st==='draft'&&s.tx&&plTx(s,k)).length;return L.length?`${L.length} منشورات هذا الأسبوع${dr?' · '+dr+' بانتظار اعتمادك':''}`:''}
function plPost(w,s,k){const i=S.items.find(x=>x.id===s.id),st=PW_ST[s.st]||PW_ST.draft,dt=pwDate(w,s.d),tm=(PW_TIMES.find(t=>t[0]===k)||[])[2]||'';
 const when=`${PW_DAYS[s.d]} ${nf({day:'numeric',month:'long'}).format(dt)}${tm?` <span class="pltm">${tm}</span>`:''}`;
 const title=i?esc(i.title||autoTitle(i.text)):'';
 if(s.st==='gen'||!s.tx)return `<div class="card plp gen"><div class="plh"><b>${when}</b><span class="pwst">${s.st==='err'?'⚠️ تعذّر':s.st==='empty'?'— بلا فائدة':'⏳ يُجهَّز الآن'}</span></div>${title?`<div class="spnote">${title}</div>`:''}${s.st==='err'?`<div class="tks"><button data-act="pw_re" data-d="${s.d}">↻ أعد المحاولة</button></div>`:''}</div>`;
 const tx=plTx(s,k);if(!tx)return '';
 const PLI=PLATS.find(p=>p.k===k)||{};const me=k==='wa'?`<div class="plme"><span class="plav">م</span><span><b>مودة ورحمة الثقافية</b><small>قناة واتساب</small></span>${brandIc(k,'sm')}</div>`:`<div class="plme"><span class="plav">ي</span><span><b>يحيى الحربي</b><small><bdi dir="ltr">@yahya_alharbi84</bdi></small></span>${brandIc(k,'sm')}</div>`;
 let body='';
 if(PLI.img){const im=`<div class="plimg" data-pli="${s.d}">${PL_IMG[s.d+':'+s.gat]?`<img src="${PL_IMG[s.d+':'+s.gat]}" alt="">`:'<div class="spnote">تُرسم البطاقة…</div>'}</div>${s.f==='car'&&s.tx.slides&&s.tx.slides.length?`<div class="spnote">كاروسيل · ${s.tx.slides.length} شرائح</div>`:s.f==='reel'?'<div class="spnote">🎬 ريلز: نص الأداء في «تعديل»</div>':''}`;body=k==='fb'?`<div class="plcap" data-act="pl_more">${esc(tx)}</div>`+im:im+`<div class="plcap" data-act="pl_more">${esc(tx)}</div>`}
 else if(k==='x'){const T=xSplit(tx);body=T.map((t,n)=>{const L=xLen(t);return `<div class="pltw">${esc(t)}<small class="${L>280?'bad':''}">${T.length>1?(n+1)+'/'+T.length+' · ':''}${L}/280</small></div>`}).join('')}
 else body=`<div class="plwa">${esc(tx)}<small>${tm||''}</small></div>`;
 return `<div class="card plp ${s.st}"><div class="plh"><b>${when}</b><span class="bd">${PW_PIL[s.p][0]} ${PW_PIL[s.p][1]}</span><span class="pwst">${st[0]} ${st[1]}</span></div>${me}${body}
 ${title?`<div class="plsrc" data-act="open" data-id="${i.id}">من فائدة: ${title} ›</div>`:''}
 <div class="tks">${s.st==='draft'?`<button class="on" data-act="pw_ok" data-d="${s.d}">✓ اعتمد</button>`:''}<button data-act="pw_slot" data-d="${s.d}">✏️ تعديل</button>${s.st==='ok'||s.st==='draft'?`<button data-act="pw_pub" data-d="${s.d}">📣 انشر</button>`:''}<button data-act="pw_copy" data-k="${k}" data-d="${s.d}">نسخ</button>${s.st==='ok'?`<button data-act="pw_done" data-d="${s.d}">✓ نشرتُه</button>`:''}</div></div>`}
function vPlat(k){const w=pwCur(),b=BRAND[k],f=S.plF||'all';
 const head=`<div class="sthd"><button class="ib" data-act="st_sec" data-p="cont">${ic('chev')}</button><h2 class="plt">${brandIc(k)} ${k==='wa'?'قناة «مودة ورحمة»':(PLATS.find(p=>p.k===k)||{t:b[0]}).t}</h2></div>`;
 if(!w)return head+`<div class="card"><b>لم تُجهَّز دفعة هذا الأسبوع بعد</b><div class="tks" style="margin-top:8px"><button class="on" data-act="pw_open">✍️ افتح منشورات الأسبوع</button></div></div>`;
 const all=w.slots.filter(s=>s.st!=='skip'&&(s.st==='gen'||s.st==='err'||s.st==='empty'||plTx(s,k)));
 const L=f==='all'?all:all.filter(s=>s.st===f);const n=x=>all.filter(s=>s.st===x).length;
 return head+`<div class="spnote" style="margin:-4px 0 8px">من السبت ${nf({day:'numeric',month:'long'}).format(pwDate(w,0))} · ${n('draft')} بانتظار اعتمادك · ${n('ok')} معتمد · ${n('done')} نُشر${n('gen')?' · '+n('gen')+' يُجهَّز':''}</div>
 <div class="chips" style="margin-bottom:10px">${PL_F.map(x=>`<button class="chip ${f===x[0]?'on':''}" data-act="pl_f" data-v="${x[0]}">${x[1]}${x[0]!=='all'&&n(x[0])?' ('+n(x[0])+')':''}</button>`).join('')}</div>
 ${n('draft')>1&&f!=='ok'&&f!=='done'?`<button class="btn w" style="margin-bottom:10px" data-act="pw_okall">✓ اعتمد الكل (${n('draft')})</button>`:''}${n('draft')&&S.aiOn&&!PW_BUSY&&f!=='ok'&&f!=='done'?`<button class="btn g w" style="margin-bottom:10px" data-act="pw_polish">🧐 راجع لغة المسودات (${n('draft')})</button>`:''}
 ${L.length?L.map(s=>plPost(w,s,k)).join(''):'<div class="card"><div class="spnote">لا منشورات في هذا التصنيف.</div></div>'}
 ${k==='wa'?(()=>{const sum=pwSum(w);return `<div class="card"><b>📮 حصاد الأسبوع (آخر الجمعة)</b><div class="spnote" style="margin:4px 0 8px">يُبنى مما اعتمدته أو نشرته هذا الأسبوع.</div>${sum?`<div class="plwa">${esc(sum)}</div><div class="tks"><button class="on" data-act="pw_open">افتح للمشاركة ›</button></div>`:'<div class="spnote">يظهر هنا بعد اعتماد منشورات الأسبوع.</div>'}</div>`})():''}`}
async function plImgs(){const w=pwCur();if(!w)return;for(const el of document.querySelectorAll('.plimg[data-pli]')){const d=+el.dataset.pli,s=w.slots.find(x=>x.d===d);if(!s||!s.tx)continue;const key=d+':'+s.gat;if(PL_IMG[key]){if(!el.querySelector('img'))el.innerHTML=`<img src="${PL_IMG[key]}" alt="">`;continue}
 const i=S.items.find(x=>x.id===s.id);if(!i)continue;try{const sl=s.f==='car'&&s.tx.slides&&s.tx.slides[0];const b=await drawCard(sl?Object.assign({},i,{title:sl.t,text:sl.b,media:[]}):i,{jpeg:true});PL_IMG[key]=URL.createObjectURL(b);const e2=document.querySelector(`.plimg[data-pli="${d}"]`);if(e2)e2.innerHTML=`<img src="${PL_IMG[key]}" alt="">`}catch(e){el.innerHTML='<div class="spnote">تعذّر رسم البطاقة</div>'}}}
const PUB_DOC='https://claude.ai/artifact/G2m7swjzSM1bYav4jv9JTY';
function contHubCard(){const w=pwCur(),dr=w?w.slots.filter(s=>s.st==='draft').length:0,pq=S.items.filter(i=>i.lab&&i.lab.pubq&&i.lab.st==='post').length;
 return `<button class="card conthub" data-act="st_sec" data-p="cont"><span class="chi">📣</span><span class="cht"><b>المحتوى والنشر</b><small>${w?`منشورات الأسبوع${dr?' · '+dr+' بانتظار اعتمادك':''}`:'منشورات الأسبوع، التوليد، النشر، أفكار للنشر'}${pq?' · '+pq+' فكرة للنشر':''}</small></span><span class="sech">${ic('chev')}</span></button>`}
function vCont(){const pq=S.items.filter(i=>i.lab&&i.lab.pubq&&i.lab.st==='post').length;
 const row=(act,ico,t,sub,ex)=>`<button class="setrow" data-act="${act}"${ex||''}><span class="sei">${ico}</span><span class="set"><b>${t}</b><small>${sub}</small></span><span class="sech">${ic('chev')}</span></button>`;
 return `<div class="sthd"><button class="ib" data-act="st_sec" data-p="">${ic('chev')}</button><h2>📣 المحتوى والنشر</h2></div>
 ${pwTodayCard()}${pwStudioCard()}
 ${vwBar('المنصات','nav','cont',VW_NAV,'list')}<div class="${navCls('cont')}">${PLATS.map(p=>row('st_sec',brandIc(p.k),p.t,plCount(p.k)||p.sub,` data-p="pl_${p.k}"`)).join('')}</div>
 <div class="sec"><span>الأدوات</span></div><div class="${navCls('cont')}">${row('st_sec','✨','التوليد بالذكاء','كابشن، كاروسيل، نص ريل، مقال، مخطط محاضرة من الفوائد المحددة',' data-p="gen"')}
 ${row('st_sec','📤','النشر المباشر وسجل ما نُشر','من أي فائدة إلى المنصات مباشرة',' data-p="pub"')}
 ${row('lab_list','💡','أفكار قررتَ نشرها',pq?pq+' فكرة من مختبر الأفكار، وتتقدّم في دفعة الأسبوع':'ما تحوّله في المختبر إلى «منشور» يظهر هنا',' data-s="post"')}
 ${row('st_open','📊','الإحصاءات','المتابعون، والإرسال لكل 1000 وصول، والأفضل والأضعف، وتجربة الأوقات')}
 ${row('pub_doc','📜','سياسة النشر ومنهجيته','المحاور ونسبها، الجدول والأوقات، الضوابط التحريرية')}
 ${row('set_sec','🔗','الحسابات المربوطة','ربط إنستغرام وإكس للنشر المباشر، وحالة الربط',' data-p="svc"')}</div>`}
async function pwResume(){const w=pwCur();if(!w||PW_BUSY||!S.aiOn)return;const L=w.slots.filter(s=>s.id&&(s.st==='gen'||s.st==='err'));if(!L.length)return;PW_BUSY=true;try{for(const s of L)await pwGen(w.k,s.d)}finally{PW_BUSY=false}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(()=>{try{pwResume()}catch(e){}},1500)});
function pwAuto(){if(!S.aiOn||!cloud||!user||PW_BUSY||PREFS.pwAuto===false)return;if(pwCur()){pwResume();return}if(!S.items.some(pwOk))return;pwBuild()}
function pwInbox(){const w=pwCur(),R=[];if(!w){if(S.aiOn&&S.items.length)R.push({cat:'lib',pri:4,ic:'✍️',lab:'جهّز دفعة منشورات الأسبوع',v:null,act:'pw_open',k:''});return R}
 const dr=w.slots.filter(s=>s.st==='draft').length;if(dr)R.push({cat:'lib',pri:3,ic:'✍️',lab:'منشورات الأسبوع بانتظار اعتمادك',v:dr,act:'pw_open',k:''});
 const td=w.slots.find(s=>dayKey(pwDate(w,s.d))===dayKey(Date.now())&&(s.st==='ok'||s.st==='draft'));if(td)R.push({cat:'me',pri:2,ic:'📣',lab:'منشور اليوم: '+PW_FMT[td.f][1]+' · '+PW_PIL[td.p][1],v:null,act:'pw_slot_or',k:String(td.d)});return R}
function pwArchive(w,s){const src=S.items.find(x=>x.id===s.id);if(!src||!s.tx)return null;const tx=s.tx,dt=pwDate(w,s.d);
 const parts=[tx.ig||''];if(s.f==='car'&&tx.slides&&tx.slides.length)parts.push('## شرائح الكاروسيل\n'+tx.slides.map((x,k)=>`${toArD(k+1)}. **${x.t}** — ${x.b}`).join('\n'));if(s.f==='reel'&&tx.reel)parts.push('## نص الريلز\n'+tx.reel);
 if(tx.fb)parts.push('## فيسبوك\n'+tx.fb);if(tx.x)parts.push('## إكس\n'+tx.x.split(/\n\s*---\s*\n/).map(t=>'- '+t.replace(/\n+/g,' ')).join('\n'));if(tx.wa)parts.push('## قناة «مودة ورحمة»\n'+tx.wa);
 const text=parts.filter(Boolean).join('\n\n---\n\n');const title=(src.title||autoTitle(src.text))+' · منشور '+nf({day:'numeric',month:'short'}).format(dt);
 let a=s.arc&&S.items.find(x=>x.id===s.arc);
 if(a){Object.assign(a,{text,title})}else{a=fix({title,text,field:'مكتبتي الخاصة',notebook:PW_ARC,degree:'تأليفي',type:'أخرى',nat:'fw',icon:'📣',source_app:'pubw',source_ref:w.k+'|'+s.d,tags:['منشور',PW_PIL[s.p][1],PW_FMT[s.f][1]].join('، '),links:[src.id],srs:'susp',stage:'ready'});S.items.push(a);s.arc=a.id}
 if(!(src.links||[]).includes(a.id)){src.links=[...(src.links||[]),a.id]}save();return a}
function pwOfItem(id){const L=[];[PREFS.pubw,...(PREFS.pubHist||[])].filter(Boolean).forEach(w=>w.slots.forEach(s=>{if(s.id===id)L.push({w,s})}));return L}
function pwUse(id){const u=PREFS.pubUsed||(PREFS.pubUsed=[]);if(!u.includes(id))u.push(id);if(u.length>800)u.splice(0,u.length-800)}
Object.assign(A,{pub_doc:()=>window.open(PUB_DOC,'_blank','noopener'),pw_open:()=>sheetWeek(),pw_build:()=>{pwBuild();setTimeout(()=>sheetWeek(),50)},pw_rebuild:()=>{if(!confirm('إعادة تجهيز الدفعة كلها؟ ستُستبدل المسودات غير المعتمدة.'))return;pwBuild(true);setTimeout(()=>sheetWeek(),50)},
 pl_f:d=>{S.plF=d.v;render()},pl_more:(d,el)=>{const c=el&&el.closest?el.closest('.plcap'):document.querySelector('.plcap');if(c)c.classList.toggle('open')},pw_polish:()=>{pwPolishAll().then(()=>{if($('#pwsheet'))sheetWeek();render()})},pw_ok:d=>{const s=pwSlot(pwCur().k,+d.d);s.st='ok';prefsSave();pwRefresh(+d.d);render();toast('اعتُمد ✓')},
 pw_okall:()=>{const w=pwCur();w.slots.forEach(s=>{if(s.st==='draft')s.st='ok'});prefsSave();sheetWeek();render();toast('اعتُمدت الدفعة ✓')},
 pw_done:d=>{const w=pwCur(),s=w&&pwSlot(w.k,+d.d);if(!s)return;s.st='done';s.pat=Date.now();pwUse(s.id);try{pwArchive(w,s)}catch(e){}const i=S.items.find(x=>x.id===s.id);if(i&&i.lab&&i.lab.pubq&&i.lab.st==='post'){i.lab.st='prod';save()}prefsSave();toast('نُشر ✓');sheetWeek();render()},
 pw_skip:d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);s.st='skip';prefsSave();pwRefresh(+d.d);render()},
 pw_re:d=>pwGen(pwCur().k,+d.d),
 pw_swap:async d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);const used=new Set(w.slots.map(x=>x.id).filter(Boolean));const old=s.id;let it=pwPick(s.p,used);if(!it){toast('لا توجد فائدة أخرى مناسبة لهذا المحور');return}s.id=it.id;s.tx=null;s.st='gen';prefsSave();if(!$('#pwsheet'))sheetWeek();else pwRefresh(+d.d);await pwGen(w.k,+d.d)},
 pw_slot:d=>sheetPwSlot(+d.d),pw_slot_or:d=>{const w=pwCur(),s=w&&pwSlot(w.k,+d.k);if(s&&s.tx)sheetPwSlot(+d.k);else sheetWeek()},
 pw_save:d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);pwRead(s);if(d.ok)s.st='ok';prefsSave();toast(d.ok?'حُفظ واعتُمد ✓':'حُفظ ✓');sheetWeek();render()},
 pw_note:async(d,el)=>{const w=pwCur(),s=pwSlot(w.k,+d.d);pwRead(s);const n=($('#pw_note')||{}).value||'';if(!n.trim()){toast('اكتب ملاحظتك أولاً');return}el.disabled=true;el.textContent='يُنفَّذ…';await pwGen(w.k,+d.d,n.trim());const s2=pwSlot(w.k,+d.d);if(s2&&s2.st==='draft'){sheetPwSlot(+d.d);toast('نُفّذت ملاحظاتك ✓')}else{toast('تعذّر التنفيذ');el.disabled=false;el.textContent='نفّذ'}},
 pw_pub:d=>pwPublish(+d.d),
 pw_copy:async d=>{const w=pwCur(),s=pwSlot(w.k,+d.d);pwRead(s);try{await navigator.clipboard.writeText(s.tx[d.k]||'');toast('نُسخ ✓')}catch(e){toast('تعذّر النسخ')}},
 pw_slimg:d=>pwSlideImgs(+d.d),
 pw_slshare:async()=>{const f=window.__pwFiles||[];try{if(navigator.canShare&&navigator.canShare({files:f}))await navigator.share({files:f});else f.forEach(x=>{const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download=x.name;a.click()})}catch(e){}},
 pw_sumcopy:async()=>{try{await navigator.clipboard.writeText($('#pw_sum').value);toast('نُسخ ✓')}catch(e){toast('تعذّر النسخ')}},
 pw_sumshare:async()=>{const t=$('#pw_sum').value;try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);window.open(WA_CH,'_blank')}}catch(e){}},
 i_pw:d=>{const i=S.items.find(x=>x.id===d.id);if(!i)return;const w=pwCur();if(!w){toast('جهّز دفعة الأسبوع أولاً');sheetWeek();return}if(w.slots.some(s=>s.id===i.id)){toast('هي في دفعة هذا الأسبوع');sheetWeek();return}
  const p=pwPil(i)||'val';const free=w.slots.filter(s=>s.st!=='done'&&s.st!=='ok'&&s.st!=='gen');const s=free.find(x=>x.p===p)||free.find(x=>x.st==='empty'||x.st==='skip')||free[0];if(!s){toast('لا مكان: كل منشورات الأسبوع معتمدة');return}
  if(!confirm(`تضعها في منشور ${PW_DAYS[s.d]} (${PW_PIL[s.p][1]} · ${PW_FMT[s.f][1]}) بدل ما فيه؟`))return;s.id=i.id;s.tx=null;s.st='gen';prefsSave();sheetWeek();pwGen(w.k,s.d)}});

/* ---------- إحصاءات المنشورات (v1.91) — المؤشرات من «سياسة النشر ومنهجيته» ---------- */
let STB=null,STBUSY=false;
const stNum=n=>n==null||isNaN(n)?'—':new Intl.NumberFormat('en',{maximumFractionDigits:n<10?1:0}).format(n);
const stAvg=a=>{a=a.filter(x=>x!=null&&!isNaN(x));return a.length?a.reduce((s,x)=>s+x,0)/a.length:null};
const sendsK=m=>m&&m.reach?(m.shares||0)/m.reach*1000:null;
async function stLoad(withX){if(STBUSY)return;STBUSY=true;try{
 let posts=[];try{const {data}=await sb.from('social_posts').select('platform,post_id,item_id,url,created_at').order('created_at',{ascending:false}).limit(200);posts=data||[]}catch(e){}
 const xids=posts.filter(p=>p.platform==='x').map(p=>p.post_id).slice(0,50);
 const r=await socApi('stats',{ig:true,x:!!withX,xids});
 const st=PREFS.stats||(PREFS.stats={hist:[]});st.at=Date.now();st.posts=posts.map(p=>({pl:p.platform,pid:p.post_id,item:p.item_id,url:p.url,ts:p.created_at}));
 if(r.ig&&!r.ig.err){st.ig=r.ig}else if(r.ig)st.igErr=r.ig.err;
 if(r.x&&!r.x.err){st.x=r.x;st.xAt=Date.now()}else if(r.x)st.xErr=r.x.err;
 if(r.ig&&!r.ig.err)delete st.igErr;if(r.x&&!r.x.err)delete st.xErr;
 const k=dayKey(Date.now()),h=st.hist.find(x=>x.d===k)||(st.hist.push({d:k}),st.hist[st.hist.length-1]);if(st.ig&&st.ig.acc)h.ig=st.ig.acc.followers;if(st.x&&st.x.acc)h.x=st.x.acc.followers;
 if(st.hist.length>400)st.hist.splice(0,st.hist.length-400);prefsSave()}catch(e){toast('تعذّر جلب الأرقام: '+(e.message||e))}finally{STBUSY=false}}
function stDelta(k){const H=((PREFS.stats||{}).hist||[]).filter(x=>x[k]!=null);if(H.length<2)return '';const last=H[H.length-1],wk=H.filter(x=>x.d<=dayKey(Date.now()-7*DAY)).pop()||H[0];const d=last[k]-wk[k];return d?`<small class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} ${stNum(Math.abs(d))} خلال ${wk===H[0]&&H[0].d>dayKey(Date.now()-7*DAY)?'المدة المسجلة':'أسبوع'}</small>`:'<small>ثابت</small>'}
function stJoin(){const st=PREFS.stats||{},M=(st.ig&&st.ig.media)||[],P=st.posts||[];
 // ربط منشورات الأسابيع بالوسائط: عبر سجل النشر (item_id) أولاً
 const byPid={};M.forEach(m=>byPid[m.id]=m);const rows=[];
 const weeks=[PREFS.pubw,...(PREFS.pubHist||[])].filter(Boolean);
 weeks.forEach(w=>w.slots.forEach(s=>{if(s.st!=='done')return;const p=P.find(x=>x.pl==='ig'&&x.item===s.id);const m=p&&byPid[p.pid];rows.push({w,s,m,i:S.items.find(x=>x.id===s.id)})}));
 return rows}
function sheetStats(){const st=PREFS.stats||{},ig=st.ig,x=st.x,M=(ig&&ig.media)||[],m30=M.filter(m=>new Date(m.ts)>Date.now()-30*DAY),man=st.man||{};
 const rows=stJoin(),k=(a,f)=>stAvg(a.map(f));
 const best=[...m30].filter(m=>m.reach).sort((a,b)=>sendsK(b)-sendsK(a));
 const pil=Object.keys(PW_PIL).map(p=>{const R=rows.filter(r=>r.s.p===p&&r.m);return [p,R.length,k(R,r=>r.m.reach),k(R,r=>sendsK(r.m))]}).filter(r=>r[1]);
 const fmt=['car','reel','img'].map(t=>{const R=m30.filter(m=>m.type===t&&m.reach);return [t,R.length,k(R,m=>m.reach),k(R,m=>sendsK(m)),k(R,m=>m.saved)]}).filter(r=>r[1]);
 const hr=[['قبل العصر',m=>new Date(m.ts).getHours()<15],['بعد العصر',m=>new Date(m.ts).getHours()>=15]].map(([n,f])=>{const R=m30.filter(m=>m.reach&&f(m));return [n,R.length,k(R,m=>m.reach)]}).filter(r=>r[1]);
 const FN={car:'كاروسيل',reel:'ريلز',img:'صورة'};const mc=(t,v,sub)=>`<div class="stc"><small>${t}</small><b>${v}</b>${sub||''}</div>`;
 const done=rows.slice(0,14);
 openSheet(`<div class="hd" id="stsheet"><h2>📊 إحصاءات المنشورات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="spnote" style="margin:-4px 0 8px">${st.at?'آخر تحديث: '+nf({day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}).format(new Date(st.at)):'لم تُجلب الأرقام بعد'} · المؤشرات بحسب سياسة النشر، والمراجعة شهرية لا يومية</div>
 <div class="row" style="gap:8px;margin-bottom:10px"><button class="btn s" style="flex:1" data-act="st_load" ${STBUSY?'disabled':''}>${STBUSY?'يجلب…':'↻ حدّث أرقام إنستغرام'}</button><button class="btn g" data-act="st_loadx" title="قراءة إكس تستهلك من رصيد X API">↻ إكس</button></div>
 ${st.igErr?`<div class="card warn">⚠️ إنستغرام: ${esc(st.igErr)}</div>`:''}${ig&&ig.insErr?`<div class="card warn">⚠️ عدد المتابعين يصل، أما تفاصيل كل منشور فتحتاج صلاحية «الإحصاءات» في ربط إنستغرام. أعد الربط من الإعدادات وفعّلها إن طلبها منك. (${esc(ig.insErr.slice(0,90))})</div>`:''}${st.xErr?`<div class="card warn">⚠️ إكس: ${esc(st.xErr)}</div>`:''}
 <div class="sec"><span>👥 المتابعون</span></div>
 <div class="stg">${mc('إنستغرام',ig?stNum(ig.acc.followers):'—',stDelta('ig'))}${mc('إكس',x?stNum(x.acc.followers):'—',stDelta('x'))}
  <div class="stc"><small>قناة «مودة ورحمة»</small><input class="f stin" type="number" inputmode="numeric" data-sm="wa" value="${man.wa||''}" placeholder="أدخل العدد"></div><div class="stc"><small>فيسبوك</small><input class="f stin" type="number" inputmode="numeric" data-sm="fb" value="${man.fb||''}" placeholder="أدخل العدد"></div></div>
 <div class="sec"><span>📈 إنستغرام آخر 30 يوماً (${m30.length} منشور)</span></div>
 <div class="stg">${mc('الإرسال لكل 1000 وصول',stNum(k(m30,sendsK)),'<small>المؤشر الرئيس</small>')}${mc('متوسط الوصول',stNum(k(m30,m=>m.reach)))}${mc('متوسط الحفظ',stNum(k(m30,m=>m.saved)))}${mc('متوسط التعليقات',stNum(k(m30,m=>m.com)))}</div>
 ${fmt.length?`<div class="card"><b>حسب الصيغة</b><table class="stt"><tr><th>الصيغة</th><th>عدد</th><th>الوصول</th><th>الإرسال/1000</th><th>الحفظ</th></tr>${fmt.map(r=>`<tr><td>${FN[r[0]]}</td><td>${r[1]}</td><td>${stNum(r[2])}</td><td><b>${stNum(r[3])}</b></td><td>${stNum(r[4])}</td></tr>`).join('')}</table></div>`:''}
 ${pil.length?`<div class="card"><b>حسب المحور</b> <small class="spnote">من منشورات الأسبوع المرتبطة بالنشر المباشر</small><table class="stt"><tr><th>المحور</th><th>عدد</th><th>الوصول</th><th>الإرسال/1000</th></tr>${pil.map(r=>`<tr><td>${PW_PIL[r[0]][0]} ${PW_PIL[r[0]][1]}</td><td>${r[1]}</td><td>${stNum(r[2])}</td><td><b>${stNum(r[3])}</b></td></tr>`).join('')}</table></div>`:''}
 ${hr.length>1?`<div class="card"><b>⏰ تجربة الأوقات</b><table class="stt"><tr><th>الوقت</th><th>عدد</th><th>متوسط الوصول</th></tr>${hr.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${stNum(r[2])}</td></tr>`).join('')}</table><div class="spnote">الحكم بعد 6 أسابيع من التناوب، لا قبلها.</div></div>`:''}
 ${best.length>=4?`<div class="card"><b>🏆 الأفضل والأضعف (الإرسال لكل 1000)</b>${[...best.slice(0,3).map(m=>['▲',m]),...best.slice(Math.max(3,best.length-3)).reverse().map(m=>['▼',m])].map(([t,m])=>`<a class="tkr stlk" href="${esc(m.link||'#')}" target="_blank" rel="noopener"><div class="tkm"><b>${t} ${esc((m.cap||'').split('\n')[0].slice(0,60)||FN[m.type])}</b><small>${FN[m.type]} · وصول ${stNum(m.reach)} · إرسال ${stNum(m.shares)} · حفظ ${stNum(m.saved)}</small></div><span class="stbig">${stNum(sendsK(m))}</span></a>`).join('')}</div>`:''}
 ${x&&x.tweets&&x.tweets.length?`<div class="sec"><span>𝕏 إكس</span></div><div class="stg">${mc('متوسط الردود',stNum(stAvg(x.tweets.map(t=>t.reply_count))),'<small>المؤشر الرئيس</small>')}${mc('متوسط إعادة النشر',stNum(stAvg(x.tweets.map(t=>t.retweet_count))))}${mc('متوسط الإعجاب',stNum(stAvg(x.tweets.map(t=>t.like_count))))}${mc('تغريدات',x.tweets.length)}</div>`:''}
 <div class="sec"><span>✍️ أرقام فيسبوك والقناة</span></div>
 <div class="card"><div class="spnote" style="margin-bottom:6px">فيسبوك وقناة واتساب غير مربوطتين، فاكتب أرقام كل منشور بعد يومين من نشره.</div>
 ${done.length?done.map(r=>{const v=(r.s.mm||{});const inp=(k2,ph)=>`<input class="f stin sm" type="number" inputmode="numeric" data-mk="${r.w.k}|${r.s.d}|${k2}" value="${v[k2]!=null?v[k2]:''}" placeholder="${ph}">`;return `<div class="stm"><b>${PW_DAYS[r.s.d]} ${nf({day:'numeric',month:'short'}).format(pwDate(r.w,r.s.d))} · ${esc(r.i?(r.i.title||autoTitle(r.i.text)):'')}</b><div class="stmi"><span>فيسبوك</span>${inp('fbs','مشاركات')}${inp('fbc','تعليقات')}<span>القناة</span>${inp('wav','مشاهدات')}${inp('war','تفاعلات')}</div></div>`}).join(''):'<div class="spnote">تظهر هنا المنشورات التي ضغطت عليها «✓ نشرتُه».</div>'}</div>
 ${(()=>{const R=rows.filter(r=>r.s.mm);if(!R.length)return '';return `<div class="stg">${mc('فيسبوك: متوسط المشاركات',stNum(k(R,r=>r.s.mm.fbs)),'<small>المؤشر الرئيس</small>')}${mc('فيسبوك: متوسط التعليقات',stNum(k(R,r=>r.s.mm.fbc)))}${mc('القناة: متوسط المشاهدات',stNum(k(R,r=>r.s.mm.wav)),'<small>المؤشر الرئيس</small>')}${mc('القناة: متوسط التفاعلات',stNum(k(R,r=>r.s.mm.war)))}</div>`})()}
 <div class="card"><b>🗓 المراجعة الشهرية</b><div class="spnote">أول سبت من كل شهر مع المراجعة الأسبوعية: أفضل 3 منشورات وأضعف 3، وما الذي نغيّره. ونقارن كل شهر قالبين للمحور نفسه.</div>${S.aiOn&&M.length?`<button class="btn ai w" style="margin-top:8px" data-act="st_ai">${ic('spark')} اقرأ الأرقام واقترح ما نغيّره</button><div id="st_aiout" class="out" style="margin-top:8px;display:none"></div>`:''}</div>`);
 const stSave=debounce(()=>prefsSave(),700);$('#sheet').oninput=ev=>{const t=ev.target;if(!t.classList.contains('stin'))return;const v=t.value===''?null:+t.value;const st2=PREFS.stats||(PREFS.stats={hist:[]});
  if(t.dataset.sm){st2.man=st2.man||{};st2.man[t.dataset.sm]=v;const h=st2.hist.find(x=>x.d===dayKey(Date.now()))||(st2.hist.push({d:dayKey(Date.now())}),st2.hist[st2.hist.length-1]);h[t.dataset.sm]=v}
  else if(t.dataset.mk){const [wk,d,k2]=t.dataset.mk.split('|');const w=[PREFS.pubw,...(PREFS.pubHist||[])].find(x=>x&&x.k===wk);const s=w&&w.slots.find(x=>x.d===+d);if(s){s.mm=s.mm||{};s.mm[k2]=v}}
  stSave()}}
function stMonthly(){const d=new Date();return d.getDay()===6&&d.getDate()<=7&&(PREFS.stRev||'')!==dayKey(Date.now())}
Object.assign(A,{st_open:()=>{sheetStats();const st=PREFS.stats;if(cloud&&user&&(!st||!st.at||Date.now()-st.at>6*36e5))stLoad(false).then(()=>{if($('#stsheet'))sheetStats()})},
 st_load:async(d,el)=>{el.disabled=true;el.textContent='يجلب…';await stLoad(false);sheetStats()},
 st_loadx:async(d,el)=>{if(!confirm('قراءة أرقام إكس تستهلك من رصيد X API. أتابع؟'))return;el.disabled=true;await stLoad(true);sheetStats()},
 st_rev_done:()=>{PREFS.stRev=dayKey(Date.now());prefsSave();render()},
 st_ai:async(d,el)=>{const st=PREFS.stats||{},M=((st.ig&&st.ig.media)||[]).slice(0,30);el.disabled=true;el.textContent='يقرأ الأرقام…';
  try{const R=stJoin().filter(r=>r.m);const t=await ai('statsai',{rows:M.map(m=>`${String(m.ts).slice(0,10)} · ${m.type} · ${m.reach||0} · ${m.shares||0} · ${m.saved||0} · ${m.com} · ${String(m.cap||'').replace(/\s+/g,' ').slice(0,80)}`),extra:R.length?'المحاور: '+R.map(r=>PW_PIL[r.s.p][1]+' ← وصول '+(r.m.reach||0)+'، إرسال '+(r.m.shares||0)).join(' | '):''});
   const o=$('#st_aiout');if(o){o.style.display='block';o.textContent=String(t)}}catch(e){toast('تعذّر: '+e.message)}el.disabled=false;el.textContent='اقرأ الأرقام واقترح ما نغيّره'}});

function studyInit(){if(PREFS.study&&PREFS.study.progs)return PREFS.study;
 const aau={id:'p_'+uid(),uni:'جامعة العين',deg:'بكالوريوس',major:'علم النفس التطبيقي',campus:'حرم أبوظبي',loc:AAU_LOC,tasks:[]};
 const cai={id:'p_'+uid(),uni:'جامعة القاهرة',deg:'دكتوراه',major:'المرافعات المدنية',campus:'',loc:'',thesis:true,tasks:[]};
 const t1={id:'t_'+uid(),prog:aau.id,name:'الفصل الحالي',start:'',end:''};
 (PREFS.courses||[]).forEach(c=>{if(c.prog)return;c.prog=aau.id;c.term=t1.id;c.since=c.since||Date.now();c.slots=c.slots||[];c.att=c.att||{};c.tasks=c.tasks||[];
  if(c.mid)c.tasks.push({id:uid(),k:'mid',t:'اختبار المنتصف',date:c.mid,time:'',st:'todo'});if(c.fin)c.tasks.push({id:uid(),k:'fin',t:'الاختبار النهائي',date:c.fin,time:'',st:'todo'})});
 PREFS.study={v:1,progs:[aau,cai],terms:[t1]};setTimeout(()=>prefsSave(),0);return PREFS.study}
const stProg=id=>(PREFS.study.progs||[]).find(p=>p.id===id);
const stTerm=id=>(PREFS.study.terms||[]).find(t=>t.id===id);
const crsOf=p=>(PREFS.courses||[]).filter(c=>c.prog===p.id);
function crsSync(c){const g=k=>((c.tasks||[]).filter(t=>t.k===k&&t.date).sort((a,b)=>a.date.localeCompare(b.date))[0]||{}).date||'';c.mid=g('mid');c.fin=g('fin')}
const tkDue=t=>new Date(t.date+'T'+(t.time||'09:00')).getTime();
const tkOpen=t=>t.date&&t.st!=='done'&&t.st!=='missed';
function allTasks(){const out=[];if(!PREFS.study)return out;(PREFS.study.progs||[]).forEach(p=>(p.tasks||[]).forEach(t=>out.push({t,p,c:null,sc:'p:'+p.id})));(PREFS.courses||[]).forEach(c=>(c.tasks||[]).forEach(t=>out.push({t,c,p:stProg(c.prog),sc:c.id})));return out}
function scopeList(sc){if(String(sc).startsWith('p:')){const p=stProg(sc.slice(2));return p?(p.tasks=p.tasks||[]):null}const c=(PREFS.courses||[]).find(x=>x.id===sc);return c?(c.tasks=c.tasks||[]):null}
const hm=s=>{const [h,m]=String(s||'0:0').split(':').map(Number);return h*60+(m||0)};
const fmtT=s=>{if(!s)return '';const [h,m]=s.split(':').map(Number);const d=new Date();d.setHours(h,m||0,0,0);return d.toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})};
const fmtD=d=>new Date(d+'T12:00').toLocaleDateString('ar',{weekday:'short',day:'numeric',month:'short'});
const ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function termOk(c,t){const tm=stTerm(c.term);if(!tm)return true;const d=ymd(t);if(tm.start&&d<tm.start)return false;if(tm.end&&d>tm.end)return false;return true}
function sessionsOn(t){const d=new Date(t).getDay(),out=[];(PREFS.courses||[]).forEach(c=>(c.slots||[]).forEach(s=>{if(+s.d===d&&termOk(c,t))out.push({c,s,key:ymd(t)+'@'+s.s})}));return out.sort((a,b)=>hm(a.s.s)-hm(b.s.s))}
function attPending(){if(!PREFS.study)return [];const out=[],now=Date.now();for(let k=0;k<14;k++){const day=sod()-k*DAY;sessionsOn(day).forEach(x=>{const end=day+hm(x.s.e||x.s.s)*6e4;if(end>now)return;if(x.c.since&&end<x.c.since)return;if(!(x.c.att||{})[x.key])out.push(x)})}return out}
function studyCounts(){if(!PREFS.study)return {lec:0,first:'',due:0,att:0};const now=Date.now(),lec=sessionsOn(sod()).filter(x=>sod()+hm(x.s.e||x.s.s)*6e4>now);
 const due=allTasks().filter(x=>tkOpen(x.t)&&tkDue(x.t)<now+3*DAY).length;return {lec:lec.length,first:lec[0]?fmtT(lec[0].s.s):'',due,att:attPending().length}}
function tkRow(x){const t=x.t,k=TK[t.k]||TK.proc,od=tkOpen(t)&&tkDue(t)<Date.now();const st=TST[t.st||'todo'];
 return `<div class="tkr ${t.st||'todo'} ${od?'late':''}"><div class="tkm"><b>${k[0]} ${esc(t.t||k[1])}</b><small>${x.c&&x.showC?esc(x.c.name)+' · ':''}${t.date?fmtD(t.date)+(t.time?' · '+fmtT(t.time):''):'بلا موعد'}${od?' · فات موعده':''}${t.cal?' · 📅':''}</small></div>
 <div class="tks">${['done','doing','missed'].map(s=>`<button class="${t.st===s?'on':''}" data-act="tk_st" data-sc="${esc(x.sc)}" data-id="${t.id}" data-s="${s}" title="${TST[s][1]}">${TST[s][0]} ${TST[s][1]}</button>`).join('')}${t.cal||!t.date?'':`<button data-act="tk_cal" data-sc="${esc(x.sc)}" data-id="${t.id}" title="إلى التقويم">📅</button>`}<button data-act="tk_del" data-sc="${esc(x.sc)}" data-id="${t.id}" title="حذف">${ic('x')}</button></div></div>`}
function tkForm(sc,kinds){const k=sc.replace(/[^a-z0-9]/gi,'');return `<details class="tkf"><summary>➕ أضف موعداً</summary><div class="two"><select id="tk_k_${k}" class="f">${kinds.map(x=>`<option value="${x}">${TK[x][0]} ${TK[x][1]}</option>`).join('')}</select><input id="tk_t_${k}" class="f" placeholder="العنوان (اختياري)"></div>
 <div class="two"><input id="tk_d_${k}" class="f" type="date"><input id="tk_h_${k}" class="f" type="time"></div><label class="pchk"><input type="checkbox" id="tk_c_${k}" checked> أضفه إلى التقويم بتنبيه قبله بيوم وقبله بساعتين</label>
 <button class="btn s w" style="width:100%;margin-top:6px" data-act="tk_add" data-sc="${esc(sc)}" data-kk="${k}">أضف</button></details>`}
function stToday(){const L=sessionsOn(sod());if(!L.length)return '';const now=Date.now();
 return `<div class="card"><b>🎓 محاضرات اليوم</b>${L.map(x=>{const st=(x.c.att||{})[x.key],past=sod()+hm(x.s.e||x.s.s)*6e4<now;return `<div class="tkr"><div class="tkm" data-act="crs_open" data-id="${x.c.id}"><b>${fmtT(x.s.s)}${x.s.e?' – '+fmtT(x.s.e):''} · ${esc(x.c.name)}</b><small>${esc(x.s.room||'')}</small></div>${past||st?attBtns(x):''}</div>`}).join('')}</div>`}
function attBtns(x){const st=(x.c.att||{})[x.key];return `<div class="tks">${[['p','✓ حضرت'],['a','✗ غبت'],['e','عذر']].map(([v,n])=>`<button class="${st===v?'on':''}" data-act="att_set" data-c="${x.c.id}" data-k="${x.key}" data-v="${v}">${n}</button>`).join('')}</div>`}
function stAtt(){const L=attPending();if(!L.length)return '';const by={};L.forEach(x=>{const d=x.key.split('@')[0];(by[d]=by[d]||[]).push(x)});
 return `<div class="card"><b>🗓 متابعة الحضور اليومية</b>${Object.keys(by).sort().reverse().slice(0,5).map(d=>`<div class="attday"><div class="row" style="justify-content:space-between;align-items:center;margin-top:8px"><b>${fmtD(d)}</b><span class="tks"><button data-act="att_day" data-d="${d}" data-v="p">✓ حضرت الكل</button><button data-act="att_day" data-d="${d}" data-v="a">✗ غبت اليوم كله</button><button data-act="att_day" data-d="${d}" data-v="e">عذر لليوم</button></span></div>${by[d].map(x=>`<div class="tkr"><div class="tkm"><b>${esc(x.c.name)}</b><small>${fmtT(x.s.s)}</small></div>${attBtns(x)}</div>`).join('')}</div>`).join('')}<div class="spnote">عند الغياب يُضاف تلقائياً «🔁 تعويض ما فاتني» إلى مواعيد المساق حتى تُتمّه.</div></div>`}
function attMark(c,key,v){c.att=c.att||{};const was=c.att[key];if(was===v){delete c.att[key];return}c.att[key]=v;
 if((v==='a'||v==='e')&&!(c.tasks||[]).some(t=>t.k==='catch'&&t.ref===key)){const d=key.split('@')[0];const nx=ymd(new Date(d+'T12:00').getTime()+DAY);c.tasks=(c.tasks||[]).concat([{id:uid(),k:'catch',t:'تعويض محاضرة '+fmtD(d),date:nx,time:'',st:'todo',ref:key}])}
 if(v==='p')c.tasks=(c.tasks||[]).filter(t=>!(t.k==='catch'&&t.ref===key&&t.st!=='done'))}
function stUpcoming(){const L=allTasks().filter(x=>tkOpen(x.t)).sort((a,b)=>tkDue(a.t)-tkDue(b.t)).filter(x=>tkDue(x.t)<Date.now()+21*DAY);if(!L.length)return '';L.forEach(x=>{x.showC=true;if(!x.c&&x.p)x.c={name:x.p.uni}});return `<div class="card"><b>📌 القادم خلال 3 أسابيع</b>${L.slice(0,12).map(tkRow).join('')}</div>`}
function absInfo(c){const v=Object.values(c.att||{});const a=v.filter(x=>x==='a').length,p=v.filter(x=>x==='p').length,e=v.filter(x=>x==='e').length;return {a,p,e,max:+c.absMax||0}}
function progBlock(p){const C=crsOf(p),T=(PREFS.study.terms||[]).filter(t=>t.prog===p.id);const tasks=(p.tasks||[]).slice().sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));
 const crsRow=c=>{const ab=absInfo(c),nx=(c.tasks||[]).filter(tkOpen).sort((a,b)=>tkDue(a)-tkDue(b))[0];return `<div class="setrow" data-act="crs_open" data-id="${c.id}" style="cursor:pointer"><span class="sei">📘</span><span class="set"><b>${esc(c.name)}${c.code?' <small>'+esc(c.code)+'</small>':''}</b><small>${(c.slots||[]).length?(c.slots||[]).map(s=>WD[s.d]+' '+fmtT(s.s)).join('، '):'بلا جدول محاضرات'}${nx?' · '+(TK[nx.k]||TK.proc)[1]+' '+fmtD(nx.date):''}${ab.a?' · غياب '+ab.a+(ab.max?' من '+ab.max:''):''}</small></span><span class="sech">${ic('chev')}</span></div>`};
 const byTerm=T.map(t=>{const L=C.filter(c=>c.term===t.id);return `<div class="sec" style="margin-top:6px"><span>${esc(t.name)}${t.end?' · حتى '+fmtD(t.end):''}</span><a data-act="term_edit" data-id="${t.id}">تعديل</a></div>${L.map(crsRow).join('')||'<div class="spnote">لا مساقات بعد.</div>'}`}).join('')+(C.filter(c=>!stTerm(c.term)).map(crsRow).join(''));
 return `<details class="card prg" ${S.prgOpen===p.id||(!S.prgOpen&&!p.thesis)?'open':''}><summary><b>🏛 ${esc(p.uni)} › ${esc(p.deg)} › ${esc(p.major)}</b>${p.campus?`<small> · ${esc(p.campus)}</small>`:''}${p.sid?`<small class="unisid"> · 🎓 الرقم الجامعي <b dir="ltr">${esc(p.sid)}</b></small>`:''}</summary>
 ${p.thesis?`<div class="spnote" style="margin:6px 0">محطات الرسالة ومواعيدها، ولقاءات المشرف، والرسوم والإجراءات.</div>`:byTerm+`<details class="tkf"><summary>➕ مساق جديد</summary><input id="nc_n_${p.id}" class="f" placeholder="اسم المساق"><div class="two"><input id="nc_c_${p.id}" class="f" placeholder="رمز المساق (اختياري)"><select id="nc_t_${p.id}" class="f">${T.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}<option value="__new">فصل جديد…</option></select></div><button class="btn s w" style="width:100%;margin-top:6px" data-act="nc_add" data-p="${p.id}">أضف المساق</button></details>`}
 <div class="sec" style="margin-top:8px"><span>${p.thesis?'المحطات والمواعيد':'الرسوم والإجراءات'}</span></div>${tasks.map(t=>tkRow({t,p,c:null,sc:'p:'+p.id})).join('')||'<div class="spnote">لا مواعيد بعد.</div>'}${tkForm('p:'+p.id,p.thesis?TK_TH:TK_PRG)}
 <div class="row" style="justify-content:flex-end;margin-top:6px"><a class="spnote" style="cursor:pointer" data-act="prg_edit" data-id="${p.id}">تعديل البرنامج</a></div></details>`}
function lnCrs(noTop){studyInit();const C=PREFS.courses||[];if(S.crs){const c=C.find(x=>x.id===S.crs);if(c)return crsView(c);S.crs=null}
 return `${noTop?'':stToday()+stAtt()+stUpcoming()}${PREFS.study.progs.map(progBlock).join('')}
 <div class="card"><b>⬆ ارفع الخطة الدراسية أو جدول الفصل</b><div class="spnote" style="margin:4px 0 8px">صورة أو PDF؛ يستخرج التطبيق المساقات وأيام المحاضرات وساعاتها والاختبارات، ثم تراجعها قبل اعتمادها.</div>
 <select id="sp_p" class="f">${PREFS.study.progs.filter(p=>!p.thesis).map(p=>`<option value="${p.id}">${esc(p.uni)} › ${esc(p.deg)} › ${esc(p.major)}</option>`).join('')}</select>
 <label class="btn ai w" style="display:block;text-align:center;width:100%;margin-top:8px;cursor:pointer" id="sp_lbl">${ic('spark')} اختر الملف<input id="sp_f" type="file" accept="image/*,application/pdf" hidden></label></div>
 <details class="card"><summary><b>➕ برنامج دراسي جديد</b></summary><label class="l">الجامعة</label><input id="np_u" class="f"><div class="two"><div><label class="l">الدرجة</label><select id="np_d" class="f">${DEGS.map(d=>`<option>${d}</option>`).join('')}</select></div><div><label class="l">التخصص</label><input id="np_m" class="f"></div></div>
 <label class="l">الحرم أو العنوان (لتذكير وقت المغادرة)</label><input id="np_l" class="f"><label class="pchk"><input type="checkbox" id="np_th"> برنامج بالرسالة (محطات بدل مساقات)</label><button class="btn s w" style="width:100%;margin-top:8px" data-act="np_add">أضف البرنامج</button></details>`}
function crsView(c){const L=crsItems(c),cards=L.reduce((n,i)=>n+(i.qa||[]).length,0),q=(PREFS.quizLog||[]).find(l=>l.sc==='crs:'+c.id);const m=mastery(L);const p=stProg(c.prog),ab=absInfo(c);
 const pend=attPending().filter(x=>x.c.id===c.id);const tasks=(c.tasks||[]).slice().sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));
 const shOpts=()=>{const cnt={};LN_POOL().forEach(i=>{const k=i.field+'|'+(i.notebook||'');cnt[k]=(cnt[k]||0)+1});return `<option value="">— بلا رف —</option>`+Object.entries(cnt).sort((a,b)=>a[0].localeCompare(b[0],'ar')).map(([k,n])=>`<option value="${esc(k)}" ${k===c.f+'|'+(c.nb||'')?'selected':''}>${esc(k.replace('|',' › '))} (${n})</option>`).join('')};
 return `<div class="sthd"><button class="ib" data-act="crs_back">${ic('chev')}</button><h2>📘 ${esc(c.name)}</h2></div>${p?`<div class="spnote" style="margin:-6px 0 8px">${esc(p.uni)} › ${esc(p.major)}${stTerm(c.term)?' › '+esc(stTerm(c.term).name):''}${c.inst?' · '+esc(c.inst):''}</div>`:''}
 <div class="card"><b>🗓 المحاضرات</b>${(c.slots||[]).map((s,k)=>`<div class="tkr"><div class="tkm"><b>${WD[s.d]} · ${fmtT(s.s)}${s.e?' – '+fmtT(s.e):''}</b><small>${esc(s.room||'')}${s.cal?' · 📅 في التقويم':''}</small></div><div class="tks"><button data-act="sl_del" data-id="${c.id}" data-k="${k}">${ic('x')}</button></div></div>`).join('')||'<div class="spnote">أضف أيام المحاضرات وساعاتها.</div>'}
 <details class="tkf"><summary>➕ محاضرة أسبوعية</summary><div class="two"><select id="sl_d" class="f">${WD.map((n,k)=>`<option value="${k}">${n}</option>`).join('')}</select><input id="sl_r" class="f" placeholder="القاعة أو أونلاين"></div><div class="two"><input id="sl_s" class="f" type="time"><input id="sl_e" class="f" type="time"></div><button class="btn s w" style="width:100%;margin-top:6px" data-act="sl_add" data-id="${c.id}">أضف</button></details>
 ${(c.slots||[]).some(s=>!s.cal)?`<button class="btn g w" style="width:100%;margin-top:8px" data-act="sl_cal" data-id="${c.id}">📅 أضف المحاضرات إلى التقويم (تتكرر أسبوعياً، بتنبيه قبلها بـ30 دقيقة)</button>`:''}
 <div class="kv" style="margin-top:8px"><span>الحضور</span><span>حضرت ${ab.p} · غبت ${ab.a}${ab.max?' من '+ab.max+' مسموح':''} · بعذر ${ab.e}</span></div>${ab.max&&ab.a>=ab.max-1?`<div class="cfw" style="margin-top:4px">⚠️ ${ab.a>=ab.max?'تجاوزت':'اقتربت من'} حد الغياب المسموح</div>`:''}
 ${pend.map(x=>`<div class="tkr"><div class="tkm"><b>${fmtD(x.key.split('@')[0])} · ${fmtT(x.s.s)}</b><small>لم يُسجَّل</small></div>${attBtns(x)}</div>`).join('')}</div>
 <div class="card"><b>📌 الواجبات والاختبارات</b>${tasks.map(t=>tkRow({t,c,sc:c.id})).join('')||'<div class="spnote">لا مواعيد بعد.</div>'}${tkForm(c.id,TK_CRS)}</div>
 <div class="card srsst"><div><b>${L.length}</b><span>فائدة</span></div><div><b>${cards}</b><span>بطاقة</span></div><div><b>${m}%</b><span>الإتقان</span></div><div><b>${q?q.pct+'%':'—'}</b><span>آخر اختبار</span></div></div>
 ${L.length?`<div class="two"><button class="btn s" data-act="crs_quiz" data-id="${c.id}" data-f="mid">📝 محاكاة المنتصف</button><button class="btn s" data-act="crs_quiz" data-id="${c.id}" data-f="fin">📝 محاكاة النهائي</button></div>
 <div class="two"><button class="btn g" data-act="crs_cards" data-id="${c.id}">🃏 بطاقات المقرر</button><button class="btn g" data-act="crs_case" data-id="${c.id}">⚖️ حالة من المقرر</button></div>
 <div class="two"><button class="btn ai" data-act="crs_ai" data-id="${c.id}" data-m="outline">🗺 مخطط ذهني</button><button class="btn ai" data-act="crs_ai" data-id="${c.id}" data-m="csum">📋 ملخص المقرر</button></div>`:'<div class="spnote">اربط المساق برف فوائده من «إعدادات المساق» لتظهر أدوات المذاكرة والاختبارات.</div>'}
 <div id="crs_st" class="muted"></div>
 ${c.out?`<details class="card" open><summary><b>🗺 المخطط الذهني</b></summary>${ovTree(c.out,0)}</details>`:''}
 ${c.sum?`<details class="card"><summary><b>📋 ملخص المقرر</b></summary><div style="white-space:pre-wrap;line-height:2;margin-top:8px">${esc(c.sum)}</div><button class="btn g w" style="width:100%;margin-top:8px" data-act="crs_sumsave" data-id="${c.id}">احفظ الملخص كفائدة</button></details>`:''}
 ${L.length?crsPlan(c):''}
 ${crsStudy(c)}${crsFiles(c)}
 <details class="card"><summary>⚙️ إعدادات المساق</summary><label class="l">الاسم</label><input id="cs_n" class="f" value="${esc(c.name)}"><div class="two"><div><label class="l">الرمز</label><input id="cs_c" class="f" value="${esc(c.code||'')}"></div><div><label class="l">الساعات المعتمدة</label><input id="cs_cr" class="f" type="number" value="${esc(c.cr||'')}"></div></div>
 <div class="two"><div><label class="l">المحاضر</label><input id="cs_i" class="f" value="${esc(c.inst||'')}"></div><div><label class="l">حد الغياب المسموح</label><input id="cs_a" class="f" type="number" min="0" value="${esc(c.absMax||'')}"></div></div>
 <label class="l">الفصل</label><select id="cs_t" class="f">${(PREFS.study.terms||[]).filter(t=>t.prog===c.prog).map(t=>`<option value="${t.id}" ${t.id===c.term?'selected':''}>${esc(t.name)}</option>`).join('')}</select>
 <label class="l">رف الفوائد المرتبط</label><select id="cs_sh" class="f">${shOpts()}</select>
 <div class="two" style="margin-top:8px"><button class="btn s" data-act="crs_upd" data-id="${c.id}">حفظ</button><button class="btn g" data-act="crs_del" data-id="${c.id}">حذف المساق</button></div></details>`}
async function calTo(){await calStatus();const c=CALST||{};if(c.google&&c.google.acc)return 'google';if(c.icloud&&c.icloud.ready)return 'icloud';return null}
async function tkCal(x){const to=await calTo();if(!to)throw new Error('اربط تقويم Google من الإعدادات أولاً');const t=x.t,k=TK[t.k]||TK.proc,exam=['mid','fin','quiz'].includes(t.k);
 const p=x.p||(x.c&&stProg(x.c.prog));const ev={title:`${k[0]} ${t.t&&t.t!==k[1]?k[1]+': '+t.t:k[1]}${x.c?' — '+x.c.name:p?' — '+p.uni:''}`,start:tkDue(t),allDay:!t.time,dur:exam?120:60,alarms:t.time?[1440,120]:[1440],location:exam&&p&&p.loc?p.loc:'',notes:'من «الدراسة الجامعية» في معين المعرفة'};
 const r=await calApi('add',{target:to,event:ev});t.cal=r.id||true;return r}
async function slCal(c){const to=await calTo();if(!to)throw new Error('اربط تقويم Google من الإعدادات أولاً');const p=stProg(c.prog),tm=stTerm(c.term);let n=0;
 for(const s of (c.slots||[])){if(s.cal)continue;let day=sod();if(tm&&tm.start&&new Date(tm.start+'T00:00').getTime()>day)day=new Date(tm.start+'T00:00').getTime();while(new Date(day).getDay()!==+s.d)day+=DAY;
  const until=tm&&tm.end?';UNTIL='+tm.end.replace(/-/g,'')+'T235959Z':'';const loc=/أونلاين|online|zoom|teams/i.test(s.room||'')?'':(p&&p.loc?p.loc:'');
  const ev={title:'🎓 '+c.name+(s.room?' · '+s.room:''),start:day+hm(s.s)*6e4,dur:Math.max(30,hm(s.e||s.s)-hm(s.s))||60,alarms:[30],rrule:'WEEKLY;BYDAY='+WDC[s.d]+until,location:loc,notes:'محاضرة أسبوعية — من «الدراسة الجامعية» في معين المعرفة'};
  await calApi('add',{target:to,event:ev});s.cal=true;n++}return n}
function imgToJpeg(f){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1800/Math.max(im.width,im.height));const cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL('image/jpeg',.85))};im.onerror=rej;im.src=URL.createObjectURL(f)})}
const fileB64=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});
let SP=null;
async function spUpload(f){if(!f)return;const pid=($('#sp_p')||{}).value;const lb=$('#sp_lbl');if(lb)lb.firstChild.textContent='يقرأ الملف… ';
 try{let data,type;if(f.type==='application/pdf'){if(f.size>4e6)throw new Error('الملف أكبر من 4 ميغابايت؛ صوّر الصفحة المهمة بدلاً منه');data=await fileB64(f);type='application/pdf'}else{data=await imgToJpeg(f);type='image/jpeg'}
  const j=parseJSON(await ai('studyplan',{data,type}));if(!j||!(j.courses||[]).length)throw new Error('لم أجد مساقات في الملف');SP={...j,pid};sheetSP()}
 catch(e){toast('تعذّر: '+(e.message||e))}finally{const l=$('#sp_lbl');if(l)l.firstChild.textContent='اختر الملف'}}
function sheetSP(){const j=SP,p=stProg(j.pid),T=(PREFS.study.terms||[]).filter(t=>t.prog===j.pid);
 openSheet(`<div class="hd"><h2>⬆ ما استخرجته من الملف</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="spnote">راجع المساقات وألغِ تحديد ما لا تريده، ثم اعتمد. المساق الموجود بالاسم أو الرمز نفسه تُدمج مواعيده فيه.</div>
 <div class="card"><label class="l" style="margin-top:0">البرنامج</label><div><b>${esc(p.uni)} › ${esc(p.deg)} › ${esc(p.major)}</b></div><label class="l">الفصل</label><select id="sp_t" class="f">${T.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}<option value="__new" ${j.term?'selected':''}>فصل جديد: ${esc(j.term||'…')}</option></select><input id="sp_tn" class="f" style="margin-top:6px" placeholder="اسم الفصل الجديد" value="${esc(j.term||'')}"></div>
 ${(j.courses||[]).map((c,k)=>`<label class="card" style="display:block;cursor:pointer"><input type="checkbox" class="sp_c" data-k="${k}" checked> <b>${esc(c.name||'')}</b> ${c.code?'<small>'+esc(c.code)+'</small>':''}${c.cr?' · '+c.cr+' ساعات':''}${c.year?' · '+esc(c.year):''}
 <div class="spnote">${(c.slots||[]).map(s=>WD[s.d]+' '+fmtT(s.s)+(s.e?'–'+fmtT(s.e):'')+(s.room?' ('+esc(s.room)+')':'')).join('، ')||'بلا محاضرات'}${(c.tasks||[]).length?' · '+(c.tasks||[]).map(t=>(TK[t.k]||TK.proc)[1]+' '+(t.date||'')).join('، '):''}</div></label>`).join('')}
 <button class="btn s w" style="width:100%" data-act="sp_ok">✓ اعتمد واستورد</button>`)}
function spImport(){const j=SP;if(!j)return;let tid=($('#sp_t')||{}).value;if(tid==='__new'){const t={id:'t_'+uid(),prog:j.pid,name:($('#sp_tn').value||j.term||'فصل جديد').trim(),start:'',end:''};PREFS.study.terms.push(t);tid=t.id}
 const ks=[...document.querySelectorAll('.sp_c')].filter(x=>x.checked).map(x=>+x.dataset.k);let nn=0,nm=0;
 ks.forEach(k=>{const s=j.courses[k];if(!s||!s.name)return;const key=x=>String(x||'').replace(/\s/g,'');let c=(PREFS.courses||[]).find(x=>x.prog===j.pid&&((s.code&&key(x.code)===key(s.code))||key(x.name)===key(s.name)));
  const slots=(s.slots||[]).filter(x=>x&&x.s!=null&&x.d!=null).map(x=>({d:+x.d,s:String(x.s).slice(0,5),e:String(x.e||'').slice(0,5),room:String(x.room||'').slice(0,60)}));
  const tasks=(s.tasks||[]).filter(t=>TK[t.k]&&t.date).map(t=>({id:uid(),k:t.k,t:String(t.t||TK[t.k][1]).slice(0,120),date:String(t.date).slice(0,10),time:String(t.time||'').slice(0,5),st:'todo'}));
  if(c){nm++;if(slots.length)c.slots=slots;c.tasks=c.tasks||[];tasks.forEach(t=>{if(!c.tasks.some(x=>x.k===t.k&&x.date===t.date))c.tasks.push(t)});if(s.code&&!c.code)c.code=s.code;if(s.inst&&!c.inst)c.inst=s.inst;if(s.cr&&!c.cr)c.cr=s.cr}
  else{nn++;c={id:uid(),name:String(s.name).slice(0,120),f:'',nb:'',tp:'',prog:j.pid,term:tid,code:String(s.code||'').slice(0,30),cr:s.cr||'',inst:String(s.inst||'').slice(0,80),slots,tasks,att:{},since:Date.now()};PREFS.courses=(PREFS.courses||[]).concat([c])}crsSync(c)});
 SP=null;prefsSave();closeSheet();render();toast(`استُورد ${nn} مساق جديد${nm?' ودُمج '+nm:''} ✓`)}
function sheetPrg(id){const p=stProg(id);if(!p)return;openSheet(`<div class="hd"><h2>تعديل البرنامج</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><label class="l" style="margin-top:0">الجامعة</label><input id="pe_u" class="f" value="${esc(p.uni)}"><div class="two"><div><label class="l">الدرجة</label><select id="pe_d" class="f">${DEGS.map(d=>`<option ${d===p.deg?'selected':''}>${d}</option>`).join('')}</select></div><div><label class="l">التخصص</label><input id="pe_m" class="f" value="${esc(p.major)}"></div></div>
 <label class="l">الرقم الجامعي</label><input id="pe_sid" class="f" dir="ltr" inputmode="numeric" value="${esc(p.sid||'')}" placeholder="اختياري"><label class="l">الحرم</label><input id="pe_c" class="f" value="${esc(p.campus||'')}"><label class="l">العنوان للتقويم (لتذكير وقت المغادرة)</label><input id="pe_l" class="f" dir="ltr" value="${esc(p.loc||'')}"><label class="pchk"><input type="checkbox" id="pe_th" ${p.thesis?'checked':''}> برنامج بالرسالة</label>
 <div class="two" style="margin-top:8px"><button class="btn s" data-act="pe_ok" data-id="${id}">حفظ</button><button class="btn g" data-act="pe_del" data-id="${id}">حذف البرنامج</button></div></div>`)}
function sheetTerm(id){const t=stTerm(id);if(!t)return;openSheet(`<div class="hd"><h2>الفصل الدراسي</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card"><label class="l" style="margin-top:0">الاسم</label><input id="te_n" class="f" value="${esc(t.name)}"><div class="two"><div><label class="l">البداية</label><input id="te_s" class="f" type="date" value="${esc(t.start||'')}"></div><div><label class="l">النهاية</label><input id="te_e" class="f" type="date" value="${esc(t.end||'')}"></div></div><div class="spnote">تحدّد النهاية آخر تكرار للمحاضرات في التقويم، ولا تُطلب تسجيلات حضور خارج الفصل.</div><button class="btn s w" style="width:100%;margin-top:8px" data-act="te_ok" data-id="${id}">حفظ</button></div>`)}
function tkFind(sc,id){const L=scopeList(sc);if(!L)return null;const t=L.find(x=>x.id===id);if(!t)return null;const c=String(sc).startsWith('p:')?null:(PREFS.courses||[]).find(x=>x.id===sc);return {L,t,c,p:c?stProg(c.prog):stProg(String(sc).slice(2))}}
Object.assign(A,{study_go:()=>{studyInit();S.tab='learn';S.lnSec='crs';S.crs=null;render();window.scrollTo(0,0)},
 tk_add:async(d,el)=>{const k=d.kk,L=scopeList(d.sc);if(!L)return;const date=$('#tk_d_'+k).value;if(!date){toast('حدد التاريخ');return}const t={id:uid(),k:$('#tk_k_'+k).value,t:$('#tk_t_'+k).value.trim(),date,time:$('#tk_h_'+k).value,st:'todo'};if(!t.t)t.t=TK[t.k][1];L.push(t);
  const x=tkFind(d.sc,t.id);if(x.c)crsSync(x.c);prefsSave();if($('#tk_c_'+k).checked){el.disabled=true;el.textContent='يضيفه إلى التقويم…';try{await tkCal(x);prefsSave();toast('أُضيف، وفي التقويم بتنبيه ✓')}catch(e){toast('أُضيف؛ لم يُضف للتقويم: '+e.message)}}else toast('أُضيف ✓');render()},
 tk_st:d=>{const x=tkFind(d.sc,d.id);if(!x)return;x.t.st=x.t.st===d.s?'todo':d.s;prefsSave();render()},
 tk_del:d=>{const x=tkFind(d.sc,d.id);if(!x||!confirm('حذف هذا الموعد؟'+(x.t.cal?'\n(يبقى في التقويم؛ احذفه منه إن أردت)':'')))return;x.L.splice(x.L.indexOf(x.t),1);if(x.c)crsSync(x.c);prefsSave();render()},
 tk_cal:async(d,el)=>{const x=tkFind(d.sc,d.id);if(!x)return;el.disabled=true;try{await tkCal(x);prefsSave();toast('أُضيف إلى التقويم ✓');render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false}},
 att_day:d=>{const L=sessionsOn(new Date(d.d+'T12:00').getTime());L.forEach(x=>{if((x.c.att||{})[x.key]!==d.v)attMark(x.c,x.key,d.v)});prefsSave();render();toast(d.v==='p'?'سُجّل حضورك لليوم ✓':d.v==='a'?'سُجّل غياب اليوم، وأُضيف تعويض لكل مساق':'سُجّل العذر لليوم')},
 att_set:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.c);if(!c)return;attMark(c,d.k,d.v);prefsSave();render();const ab=absInfo(c);if(d.v==='a'&&ab.max&&ab.a>=ab.max-1)toast('⚠️ غيابك في '+c.name+': '+ab.a+' من '+ab.max)},
 sl_add:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);const s=$('#sl_s').value;if(!s){toast('حدد وقت البداية');return}c.slots=(c.slots||[]).concat([{d:+$('#sl_d').value,s,e:$('#sl_e').value,room:$('#sl_r').value.trim()}]);c.since=c.since||Date.now();prefsSave();render()},
 sl_del:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);const s=(c.slots||[])[+d.k];if(!s||!confirm('حذف هذه المحاضرة من الجدول؟'+(s.cal?'\n(تبقى في التقويم؛ احذفها منه إن أردت)':'')))return;c.slots.splice(+d.k,1);prefsSave();render()},
 sl_cal:async(d,el)=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);el.disabled=true;el.textContent='يضيف المحاضرات…';try{const n=await slCal(c);prefsSave();toast('أُضيفت '+n+' محاضرة متكررة إلى التقويم ✓');render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false;el.textContent='📅 أضف المحاضرات إلى التقويم'}},
 nc_add:d=>{const p=stProg(d.p);const n=$('#nc_n_'+d.p).value.trim();if(!n){toast('اكتب اسم المساق');return}let tid=$('#nc_t_'+d.p).value;if(tid==='__new'){const nm=(prompt('اسم الفصل الجديد')||'').trim();if(!nm)return;const t={id:'t_'+uid(),prog:p.id,name:nm,start:'',end:''};PREFS.study.terms.push(t);tid=t.id}
  const c={id:uid(),name:n,f:'',nb:'',tp:'',prog:p.id,term:tid,code:$('#nc_c_'+d.p).value.trim(),slots:[],tasks:[],att:{},since:Date.now()};PREFS.courses=(PREFS.courses||[]).concat([c]);prefsSave();S.crs=c.id;render();window.scrollTo(0,0)},
 np_add:()=>{const u=$('#np_u').value.trim(),m=$('#np_m').value.trim();if(!u||!m){toast('اكتب الجامعة والتخصص');return}const deg=$('#np_d').value;const p={id:'p_'+uid(),uni:u,deg,major:m,campus:'',loc:$('#np_l').value.trim(),thesis:$('#np_th').checked,tasks:[]};PREFS.study.progs.push(p);if(!p.thesis)PREFS.study.terms.push({id:'t_'+uid(),prog:p.id,name:'الفصل الحالي',start:'',end:''});prefsSave();S.prgOpen=p.id;render()},
 prg_edit:d=>sheetPrg(d.id),pe_ok:d=>{const p=stProg(d.id);p.uni=$('#pe_u').value.trim()||p.uni;p.deg=$('#pe_d').value;p.major=$('#pe_m').value.trim()||p.major;p.campus=$('#pe_c').value.trim();{const x=$('#pe_sid');if(x)p.sid=x.value.trim().slice(0,30)}p.loc=$('#pe_l').value.trim();p.thesis=$('#pe_th').checked;if(!p.thesis&&!(PREFS.study.terms||[]).some(t=>t.prog===p.id))PREFS.study.terms.push({id:'t_'+uid(),prog:p.id,name:'الفصل الحالي',start:'',end:''});prefsSave();closeSheet();render()},
 pe_del:d=>{const p=stProg(d.id);if(!p||!confirm('حذف البرنامج «'+p.uni+' › '+p.major+'» ومساقاته ومواعيده؟ (الفوائد لا تُحذف)'))return;PREFS.study.progs=PREFS.study.progs.filter(x=>x.id!==p.id);PREFS.study.terms=PREFS.study.terms.filter(t=>t.prog!==p.id);PREFS.courses=(PREFS.courses||[]).filter(c=>c.prog!==p.id);prefsSave();closeSheet();render()},
 term_edit:d=>sheetTerm(d.id),te_ok:d=>{const t=stTerm(d.id);t.name=$('#te_n').value.trim()||t.name;t.start=$('#te_s').value;t.end=$('#te_e').value;prefsSave();closeSheet();render()},
 sp_ok:()=>spImport(),
 crs_upd:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);c.name=$('#cs_n').value.trim()||c.name;c.code=$('#cs_c').value.trim();c.cr=$('#cs_cr').value;c.inst=$('#cs_i').value.trim();c.absMax=+$('#cs_a').value||0;c.term=$('#cs_t').value||c.term;const sh=$('#cs_sh').value;if(sh){const [f,nb]=sh.split('|');c.f=f;c.nb=nb||''}else{c.f='';c.nb=''}prefsSave();render();toast('حُفظ ✓')}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='sp_f'){const f=e.target.files[0];e.target.value='';spUpload(f)}});

Object.assign(A,{crs_open:d=>{S.crs=d.id;render();window.scrollTo(0,0)},crs_back:()=>{S.crs=null;render()},
 crs_add:()=>{const n=$('#cr_n').value.trim();if(!n){toast('اكتب اسم المقرر');return}const [f,nb]=$('#cr_sh').value.split('|');const c={id:uid(),name:n,f,nb:nb||'',tp:$('#cr_tp').value.trim(),mid:$('#cr_mid').value,fin:$('#cr_fin').value};
  PREFS.courses=(PREFS.courses||[]).concat([c]);prefsSave();S.crs=c.id;render()},
 
 crs_del:d=>{if(!confirm('حذف المقرر؟ لن تُحذف فوائده.'))return;PREFS.courses=(PREFS.courses||[]).filter(x=>x.id!==d.id);prefsSave();S.crs=null;render()},
 crs_quiz:d=>{S.qzScope='crs:'+d.id;S.qzFmt=d.f;S.qz=null;S.lnSec='quiz';render();window.scrollTo(0,0)},
 crs_cards:d=>{S.cgScope='crs:'+d.id;S.lnSec='cards';render();window.scrollTo(0,0)},
 crs_case:d=>{S.czScope='crs:'+d.id;S.cz=null;S.lnSec='case';render();window.scrollTo(0,0)},
 crs_ai:async(d,el)=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id),L=crsItems(c);if(L.length<3){toast('المقرر فيه فوائد قليلة');return}el.disabled=true;$('#crs_st').textContent=d.m==='outline'?'يبني المخطط الذهني…':'يكتب الملخص…';
  try{const X=excerpts(L,40000,900);const t=await ai(d.m,{name:c.name,items:X.map(x=>({t:x.t}))});if(d.m==='outline'){const o=parseJSON(t);if(!o)throw new Error('تعذّر بناء المخطط');c.out=o}else c.sum=t.trim();prefsSave();render()}catch(e){toast('تعذّر: '+e.message);el.disabled=false;$('#crs_st').textContent=''}},
 crs_sumsave:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id);sheetCapture(null,{title:'ملخص مقرر '+c.name,text:c.sum,degree:'تلخيص',field:c.f,notebook:c.nb,topic:c.tp||'',stage:'edited'})},
 crs_cal:d=>{const c=(PREFS.courses||[]).find(x=>x.id===d.id),ex=crsNextExam(c);if(ex)sheetEvent({title:'اختبار '+ex.n+' — '+c.name,date:ex.t})}});


/* استبعاد منشور اليوم أو تأجيله (v2.42) */
function sheetPwMore(d){const w=pwCur();if(!w)return;const s=w.slots.find(x=>x.d===d);if(!s)return;const i=S.items.find(x=>x.id===s.id);
 const later=w.slots.filter(x=>x.d!==d&&x.st!=='done'&&x.st!=='gen'&&pwDate(w,x.d).getTime()>=new Date().setHours(0,0,0,0));
 openSheet(`<div class="hd"><h2>⋯ منشور ${PW_DAYS[d]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${i?`<div class="card" style="font-size:15px"><b>${esc(i.title||autoTitle(i.text))}</b></div>`:''}
 <div class="card"><b>📅 أجّله إلى يوم آخر هذا الأسبوع</b><div class="spnote" style="margin:4px 0 8px">يتبادل مع منشور ذلك اليوم مكانه.</div>
 ${later.length?`<div class="chips">${later.map(x=>`<button class="chip" data-act="pw_move" data-d="${d}" data-to="${x.d}">${PW_DAYS[x.d]}${x.st==='skip'||x.st==='empty'?' · فارغ':''}</button>`).join('')}</div>`:'<div class="spnote">لا يوم بعده متاح هذا الأسبوع.</div>'}</div>
 <div class="setlist">
  <button class="setrow" data-act="pw_skip1" data-d="${d}"><span class="sei">⤼</span><span class="set"><b>لا تنشره هذا الأسبوع</b><small>يبقى في مكتبتك، وقد يُقترح في دفعة لاحقة</small></span></button>
  <button class="setrow" data-act="pw_swap1" data-d="${d}"><span class="sei">🔄</span><span class="set"><b>بدّله بفائدة أخرى</b><small>من المحور نفسه</small></span></button>
  <button class="setrow" data-act="pw_never" data-d="${d}"><span class="sei">🚫</span><span class="set"><b>لا تقترح هذه الفائدة للنشر أبداً</b><small>ويُجهَّز مكانها منشور آخر</small></span></button>
 </div>`)}
Object.assign(A,{
 pw_more:d=>sheetPwMore(+d.d),
 pw_move:d=>{const w=pwCur();if(!w)return;const a=pwSlot(w.k,+d.d),b=pwSlot(w.k,+d.to);if(!a||!b)return;['id','tx','st','fix','p','f','arc'].forEach(k=>{const t=a[k];a[k]=b[k];b[k]=t});['id','tx','st','fix','p','f','arc'].forEach(k=>{if(a[k]===undefined)delete a[k];if(b[k]===undefined)delete b[k]});
  prefsSave();closeSheet();render();toast('📅 أُجّل إلى '+PW_DAYS[+d.to])},
 pw_skip1:d=>{closeSheet();A.pw_skip(d);toast('⤼ لن يُنشر هذا الأسبوع')},
 pw_swap1:d=>{closeSheet();A.pw_swap(d)},
 pw_never:d=>{const w=pwCur(),s=w&&pwSlot(w.k,+d.d);if(!s)return;if(s.id){PREFS.pubNo=(PREFS.pubNo||[]).filter(x=>x!==s.id).concat([s.id]).slice(-500)}prefsSave();closeSheet();toast('🚫 لن تُقترح للنشر مرة أخرى');A.pw_swap(d)}
});
