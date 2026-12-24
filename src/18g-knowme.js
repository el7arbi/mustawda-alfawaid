/* «اعرف نفسك» (v2.47): من علم النفس الإيجابي (نقاط القوة)، وعلم نفس الشخصية (العوامل الخمسة)، والذكاء العاطفي (تسمية الشعور والرحمة بالنفس)،
   مبسّطة وموجّهة إلى غاية واحدة: الاستمرار والانضباط. البيانات في PREFS.grow.me = {str:[...], tipi:{1..10}, tipiAt, feel:[{t,e,n,w}]}. */
const ME_STR=[['الحكمة والمعرفة',['الإبداع','حب الاستطلاع','انفتاح العقل','حب التعلّم','بُعد النظر']],['الشجاعة',['الشجاعة','المثابرة','الصدق','الحيوية']],['الإنسانية',['المودة','اللطف','الذكاء الاجتماعي']],['العدالة',['روح الفريق','الإنصاف','القيادة']],['الاعتدال',['العفو','التواضع','التروّي','ضبط النفس']],['السموّ',['تذوّق الجمال','الامتنان','الأمل','الدعابة','الروحانية']]];
const ME_TIPI=[['منفتح ومتحمّس','E',0],['ناقد وكثير الجدال','A',1],['جدير بالثقة ومنضبط','C',0],['قلق وسريع الانزعاج','S',1],['منفتح على التجارب الجديدة، متعدد الاهتمامات','O',0],['متحفّظ وهادئ','E',1],['متعاطف ودافئ','A',0],['غير منظّم وقليل الاهتمام بالتفاصيل','C',1],['هادئ ومستقر انفعالياً','S',0],['تقليدي وقليل الإبداع','O',1]];
const ME_TR={C:['الانضباط والتنظيم','لا تعتمد على الإرادة وحدها: اعتمد على خطط «إذا… فسأفعل»، وجهّز بيئتك مسبقاً، وابدأ بنسخة صغيرة.','احذر الكمالية: «جيد ومُنجَز» خير من «كامل ومؤجَّل»، واجعل للراحة موعداً كما للعمل.'],
 S:['الاستقرار الانفعالي','المشاعر الصعبة تسبق التوقف غالباً: سمِّ شعورك في «ميزان مشاعري»، وعامل تعثّرك برحمة لا بجلد ذات.','هذا رصيد: استعمله في الأيام الصعبة، وكن سنداً لغيرك.'],
 E:['الانبساط','احمِ وقت التركيز الهادئ، واجعل متابعتك مكتوبة لا علنية.','استفد من الناس: أطلع صديقاً على هدفك، أو اعمل مع رفيق.'],
 A:['الوداعة والتعاطف','اجعل لنفسك معياراً مستقلاً، ونافس نفسك لا غيرك.','اربط هدفك بنفع من تحب، فهذا يحرّكك أكثر.'],
 O:['الانفتاح','الثبات قوتك: روتين ثابت في وقت ثابت يناسبك.','الروتين يملّك: غيّر طريقة التنفيذ مع ثبات الهدف، وفضّل أهداف التعلّم.']};
const ME_FEEL=[['مطمئن','+'],['متحمّس','+'],['ممتن','+'],['راضٍ','+'],['متفائل','+'],['قلق','-'],['خائف من الفشل','-'],['محبط','-'],['متعب','-'],['ضجِر','-'],['متوتر','-'],['مثقَل','-'],['حزين','-'],['غاضب','-']];
const ME_FT={'قلق':'صغّر الخطوة إلى دقيقتين، وابدأ بها الآن. القلق يخفّ بالفعل لا بالتفكير.','خائف من الفشل':'اجعل هدف اليوم هدف تعلّم لا أداء: «أجرّب وأتعلّم» بدل «أنجح أو أفشل».','محبط':'تعثّرك لا يلغي ما مضى. انظر إلى آخر خطوة أنجزتها، وعد بنسخة صغيرة.','متعب':'استرح قليلاً بنية، ثم نفّذ النسخة الصغيرة فقط. القليل الدائم يكفي اليوم.','ضجِر':'غيّر الطريقة لا الهدف: استعمل إحدى نقاط قوتك بطريقة جديدة.','متوتر':'خذ عشرة أنفاس هادئة، ثم اكتب ما يشغلك واختر منه أمراً واحداً.','مثقَل':'اكتب كل ما عليك، ثم اختر أهم ثلاثة، وأجّل الباقي بلا ذنب.','حزين':'كن رفيقاً بنفسك اليوم، وتواصل مع شخص تحبه. الهدف ينتظرك.','غاضب':'لا تقرّر الآن. توقف، وتوضأ، وعد بعد هدوء.'};
function meSt(){const G=grSt();G.me=G.me||{};const M=G.me;M.str=M.str||[];M.tipi=M.tipi||{};M.feel=M.feel||[];return M}
function meTraits(){const M=meSt(),T=M.tipi;if(Object.keys(T).length<10)return null;const R={};['E','A','C','S','O'].forEach(k=>{const it=ME_TIPI.map((x,i)=>[x,i+1]).filter(([x])=>x[1]===k);R[k]=Math.round(it.reduce((a,[x,i])=>a+(x[2]?8-(+T[i]):+T[i]),0)/it.length*10)/10});return R}
function grMe(){const M=meSt(),R=meTraits(),F=M.feel.slice(0,14);
 return `<div class="card gshab"><b>🧠 اعرف نفسك لتستمر</b><small class="muted">ثلاث أدوات قصيرة: نقاط قوتك تمنحك الطاقة، وملامح شخصيتك تختار لك طريقة الانضباط المناسبة، وميزان مشاعرك يكشف ما يسبق التوقف.</small></div>
 <div class="card"><div class="grct"><b>💪 نقاط قوتي</b><small class="muted">${M.str.length}/5</small></div><small class="muted">اختر خمساً تشعر أنها «أنت» فعلاً، وتنشط حين تستعملها.</small>
  ${ME_STR.map(([g,L])=>`<small class="mesg">${esc(g)}</small><div class="grchips">${L.map(s=>`<button type="button" class="grchip ${M.str.includes(s)?'on':''}" data-act="me_str" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>`).join('')}
  ${M.str.length?`<div class="gsex"><b>هذا الأسبوع</b><p>استعمل إحدى قواك بطريقة جديدة في أحد أهدافك. مثال: «حب التعلّم» ← تعلّم أداة جديدة للكتابة في المبحث.</p></div>${gsAI('me','strengths')}`:''}
  <small class="muted gsev">📖 تصنيف نقاط القوة الأربع والعشرين (Peterson & Seligman, 2004). واستعمال نقاط القوة المميزة بطريقة جديدة رفع الرفاه في تجارب عشوائية (Proyer et al., 2015؛ Gander et al., 2024)، والأبحاث حددتها بمقياس VIA، أما الاختيار هنا فللتأمل.</small></div>
 <div class="card"><div class="grct"><b>🧩 ملامح شخصيتي</b>${M.tipiAt?`<small class="muted">${ymdAr(new Date(M.tipiAt))}</small>`:''}</div>
  ${R?`<div class="metr">${['C','S','E','A','O'].map(k=>`<div class="metrr"><span><b>${ME_TR[k][0]}</b><small>${R[k]} / 7</small></span><i class="grtb"><i style="width:${Math.round((R[k]-1)/6*100)}%"></i></i><small class="muted">${R[k]<4?'للتأمل، إن صدق عليك هذا الميل: '+esc(ME_TR[k][1]):R[k]>=5?'للتأمل، إن صدق عليك هذا الميل: '+esc(ME_TR[k][2]):'ميلك هنا قريب من الوسط.'}</small></div>`).join('')}</div>
   <button class="btn g w" data-act="me_tipi">↺ أعد الاختبار</button>`:`<small class="muted">عشر عبارات قصيرة (دقيقتان) تقيس العوامل الخمسة للشخصية تقريباً، ثم نصيحة عملية للانضباط تناسبك.</small><button class="btn w" data-act="me_tipi">ابدأ</button>`}
  <small class="muted gsev">📖 مقياس TIPI القصير (Gosling, Rentfrow & Swann, 2003)، بترجمة غير مقنّنة وبندين لكل جانب، فهو مرآة للتأمل لا حكم عليك ولا تشخيص، ولا يُرسل إلى الكوتش إلا إن شغّلته في «ما يُرسل إلى الكوتش». وارتبط الانضباط بالأداء الأكاديمي في تحليل تجميعي (Poropat, 2009).</small></div>
 <div class="card"><div class="grct"><b>🌡 ميزان مشاعري</b></div><small class="muted">بماذا تشعر الآن تجاه أهدافك؟ تسمية الشعور قد تخفّف حدّته.</small>
  <div class="grchips mefe">${ME_FEEL.map(([e,s])=>`<button type="button" class="grchip ${s==='+'?'mep':'men'}" data-act="me_feel" data-v="${esc(e)}">${esc(e)}</button>`).join('')}</div>
  ${F.length?`<div class="mefh">${F.map(x=>`<span class="${(ME_FEEL.find(y=>y[0]===x.e)||[])[1]==='+'?'p':'n'}" title="${esc(x.e)}">${esc(x.e)}</span>`).join('')}</div>`:''}
  <small class="muted gsev">📖 ارتبطت تسمية الشعور بانخفاض استجابة اللوزة الدماغية في تجارب مخبرية (Lieberman et al., 2007). والرحمة بالنفس بعد الإخفاق تزيد الدافع إلى التحسّن (Breines & Chen, 2012).</small></div>
 <div class="card"><b>🧯 عند التعثّر</b><ol class="gsan"><li>سمِّ ما حدث وما شعرت به، بلا جلد ذات.</li><li>كن لنفسك كما تكون لصديق تعثّر: «هذا يحدث لكل الناس».</li><li>لا تفوّت مرتين: عد اليوم بالنسخة الصغيرة.</li><li>عدّل خطة «إذا… فسأفعل» للموقف الذي أوقفك.</li></ol><button class="btn s w" data-act="gc_stuckpick">🧑‍🏫 تحدّث مع الكوتش</button>
  <small class="muted gsev">📖 Breines & Chen (2012)؛ وتفويت يوم لا يهدم العادة (Lally et al., 2010). و«احرص على ما ينفعك، واستعن بالله، ولا تعجز» (مسلم 2664).</small></div>`}
function sheetMeTipi(){const T=meSt().tipi;S.meT=Object.assign({},T);
 openSheet(`<div class="hd"><h2>🧩 ملامح شخصيتي</h2><button class="ib" data-act="close">${ic('x')}</button></div><small class="muted">أرى نفسي: (1 لا أوافق إطلاقاً … 7 أوافق تماماً). أجب عن حالك المعتاد لا عن يومك.</small>
 ${ME_TIPI.map((x,i)=>`<div class="metq"><b>${i+1}. ${esc(x[0])}</b><div class="metsc">${[1,2,3,4,5,6,7].map(n=>`<button type="button" class="${+T[i+1]===n?'on':''}" data-act="me_tq" data-i="${i+1}" data-v="${n}">${n}</button>`).join('')}</div></div>`).join('')}
 <button class="btn w" data-act="me_tsave">✓ احسب النتيجة</button>`)}
function sheetMeFeel(e){const pos=(ME_FEEL.find(y=>y[0]===e)||[])[1]==='+';
 openSheet(`<div class="hd"><h2>🌡 أشعر أني ${esc(e)}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l">كم شدّته؟ <b id="mf_nv">3</b> من 5</label><input id="mf_n" type="range" min="1" max="5" step="1" value="3" class="gsr" oninput="document.getElementById('mf_nv').textContent=this.value">
 <label class="l">بماذا يتعلّق؟ (اختياري)</label><input id="mf_w" class="f" placeholder="مثال: الكتابة في المبحث">
 <div class="gsex"><b>${pos?'استثمره':'خطوة الآن'}</b><p>${esc(pos?'هذه لحظة مناسبة للخطوة الأصعب في هدفك، فابدأ بها الآن.':ME_FT[e]||'سمِّ الشعور، ثم خذ خطوة صغيرة.')}</p></div>
 ${pos?'':`<small class="muted gsnote">🤍 التعثّر جزء من طريق كل إنسان، فكن لنفسك كما تكون لصديق تعثّر.</small>`}
 <button class="btn w" data-act="me_fsave" data-v="${esc(e)}">✓ سجّله</button>`)}
Object.assign(A,{
 me_str:d=>{const M=meSt(),i=M.str.indexOf(d.v);if(i>=0)M.str.splice(i,1);else{if(M.str.length>=5){toast('خمس نقاط قوة تكفي، أزل واحدة أولاً');return}M.str.push(d.v)}grSave();render()},
 me_tipi:()=>sheetMeTipi(),
 me_tq:d=>{S.meT[d.i]=+d.v;document.querySelectorAll(`#sheet [data-act=me_tq][data-i="${d.i}"]`).forEach(b=>b.classList.toggle('on',+b.dataset.v===+d.v))},
 me_tsave:()=>{if(Object.keys(S.meT||{}).length<10){toast('أجب عن العبارات العشر');return}const M=meSt();M.tipi=Object.assign({},S.meT);M.tipiAt=new Date().toISOString();grSave();closeSheet();render();toast('✓ حُسبت ملامح شخصيتك')},
 me_feel:d=>sheetMeFeel(d.v),
 me_fsave:d=>{const M=meSt();M.feel.unshift({t:Date.now(),e:d.v,n:+$('#mf_n').value,w:$('#mf_w').value.trim().slice(0,120)});M.feel=M.feel.slice(0,90);grSave();closeSheet();render();toast('✓ سُجّل شعورك')}});
GR_SECS.splice(1,0,['me','🧠','اعرف نفسك',()=>{const M=grSt().me||{};const n=(M.str||[]).length;return n?n+' نقاط قوة'+(M.tipiAt?' · ملامح الشخصية':''):'نقاط القوة، والشخصية، والمشاعر'}]);
{const _vg=vGrow;vGrow=function(){if(S.grSec==='me')return `<div class="sthd"><button class="ib" data-act="gr_sec" data-p="">${ic('chev')}</button><h2>🧠 اعرف نفسك</h2></div>${grMe()}`;return _vg()}}
/* الكوتش يعرف قواك وملامحك وآخر مشاعرك */
{const _c=gcCtx;gcCtx=function(kind,gid){const s=_c(kind,gid),M=grSt().me||{},R=meTraits(),L=[];if((M.str||[]).length)L.push('نقاط قوته: '+M.str.join('، '));if(R)L.push('ملامح شخصيته (TIPI من 7): الانضباط '+R.C+'، الاستقرار الانفعالي '+R.S+'، الانبساط '+R.E+'، الوداعة '+R.A+'، الانفتاح '+R.O);const f=(M.feel||[]).slice(0,3);if(f.length)L.push('آخر مشاعره تجاه أهدافه: '+f.map(x=>x.e+(x.w?' ('+x.w+')':'')).join('، '));return s+(L.length?'\n'+L.join('\n'):'')}}
GS_FT.strengths=['','note'];GS_FL.strengths='استعمال نقاط القوة';
/* بطاقة «اعرف نفسك» في لوحة النتائج */
{const _t=grTiles;grTiles=function(now){const h=_t(now),M=grSt().me||{},n=(M.str||[]).length,f=(M.feel||[])[0];const tile=`<button class="grtile" data-act="gr_sec" data-p="me"><span class="grti">🧠</span><small>اعرف نفسك</small><b>${n?n+' قوى':'ابدأ'}</b><em>${f?'آخر شعور: '+esc(f.e):'القوة والشخصية والمشاعر'}</em><i class="grtb"><i style="width:${Math.min(100,n*20)}%"></i></i></button>`;const i=h.indexOf('<button class="grtile" data-act="gr_sec" data-p="rev"');return i<0?h:h.slice(0,i)+tile+h.slice(i)}}
