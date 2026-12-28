/* ——— «قليلٌ دائم»: الأعمال اليسيرة المنسية (اختيار يحيى أ، والاسم اختياره، 28 ديسمبر 2026) ———
   عمل واحد يُحييه كل أسبوع حتى يثبت عليه، وبطاقة تظهر وقت الأذان وحده، والباب كاملاً مطوي بمناسباته. مكانها داخل «الروحانية» لا في القائمة الرئيسية.
   الأدلة طوبقت على الشاملة (البخاري ط السلطانية، ومسلم ت عبد الباقي)، والأرقام على مجموعة أحاديث مفتوحة. البيانات في PREFS.grow.yd:
   {cur:المعرّف, st:يوم البدء, log:{معرّف:{يوم:1}}, ok:[{id,t}], adh:{d:اليوم, صلاة:[0,1,2]}} */
const YD_C=[['adh','📢','عند الأذان'],['slh','🕌','الوضوء والصلاة والمسجد'],['zkr','📿','ذكر خفيف في أي وقت'],['byt','🏠','البيت والطعام واللباس'],['nas','🤝','مع الناس'],['nwm','🌙','النوم والليل'],['sfr','🌧','السفر والمطر']];
/* [المعرّف، المناسبة، العمل، الدليل، المصدر، ما يقوله، 1 إن كان لا يتكرر كل يوم] */
const YD=[
['d1','adh','الترديد خلف المؤذن','«إذا سمعتم المؤذن فقولوا مثل ما يقول».','مسلم 384، عن عبد الله بن عمرو رضي الله عنهما'],
['d2','adh','سؤال الوسيلة للنبي ﷺ بعد الأذان','«فمن سأل لي الوسيلة حلّت له الشفاعة».','مسلم 384، ولفظ الدعاء من البخاري 614','اللهم ربَّ هذه الدعوة التامة، والصلاة القائمة، آتِ محمداً الوسيلة والفضيلة، وابعثه مقاماً محموداً الذي وعدته.'],
['d3','adh','الشهادة والرضا عند سماع المؤذن','«من قال حين يسمع المؤذن… غُفر له ذنبه».','مسلم 386، عن سعد بن أبي وقاص رضي الله عنه','أشهد أن لا إله إلا الله وحده لا شريك له، وأن محمداً عبده ورسوله، رضيت بالله رباً، وبمحمد رسولاً، وبالإسلام ديناً.'],
['d4','adh','الدعاء بين الأذان والإقامة','«الدعاء لا يُردّ بين الأذان والإقامة».','الترمذي 212 وقال: حديث حسن، عن أنس رضي الله عنه'],
['d5','slh','السواك مع الصلاة','«لولا أن أشقّ على أمتي أو على الناس لأمرتهم بالسواك مع كل صلاة».','البخاري 887، عن أبي هريرة رضي الله عنه'],
['d6','slh','الشهادتان بعد الوضوء','«إلا فُتحت له أبواب الجنة الثمانية، يدخل من أيها شاء».','مسلم 234، عن عمر رضي الله عنه','أشهد أن لا إله إلا الله، وأن محمداً عبد الله ورسوله.'],
['d7','slh','الصلاة بعد الوضوء','قال بلال رضي الله عنه: «لم أتطهر طهوراً في ساعة ليل أو نهار إلا صليت بذلك الطهور ما كُتب لي أن أصلي».','البخاري 1149، عن أبي هريرة رضي الله عنه'],
['d8','slh','ركعتا الفجر','«ركعتا الفجر خير من الدنيا وما فيها».','مسلم 725، عن عائشة رضي الله عنها'],
['d9','slh','ذكر دخول المسجد والخروج منه','«إذا دخل أحدكم المسجد فليقل: اللهم افتح لي أبواب رحمتك، وإذا خرج فليقل: اللهم إني أسألك من فضلك».','مسلم 713، عن أبي حميد أو أبي أسيد رضي الله عنهما'],
['d10','slh','تحية المسجد','«إذا دخل أحدكم المسجد فليركع ركعتين قبل أن يجلس».','البخاري 444، عن أبي قتادة رضي الله عنه'],
['d11','slh','تسوية الصف','«سوّوا صفوفكم، فإن تسوية الصفوف من إقامة الصلاة».','البخاري 723، عن أنس رضي الله عنه'],
['d12','slh','الإكثار من الدعاء في السجود','«أقرب ما يكون العبد من ربه وهو ساجد، فأكثروا الدعاء».','مسلم 482، عن أبي هريرة رضي الله عنه'],
['d13','slh','التسبيح والتحميد والتكبير دبر الصلاة','«من سبّح الله في دبر كل صلاة ثلاثاً وثلاثين، وحمد الله ثلاثاً وثلاثين، وكبّر الله ثلاثاً وثلاثين…».','مسلم 597، عن أبي هريرة رضي الله عنه'],
['d14','slh','انتظار الصلاة بعد الصلاة','«وانتظار الصلاة بعد الصلاة، فذلكم الرباط».','مسلم 251، عن أبي هريرة رضي الله عنه'],
['d15','zkr','الصلاة على النبي ﷺ','«من صلى عليّ واحدة صلى الله عليه عشراً».','مسلم 408، عن أبي هريرة رضي الله عنه'],
['d16','zkr','الكلمتان الخفيفتان على اللسان','«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن».','البخاري 6406، عن أبي هريرة رضي الله عنه','سبحان الله العظيم، سبحان الله وبحمده.'],
['d17','zkr','«سبحان الله وبحمده» مائة مرة','«حُطّت خطاياه وإن كانت مثل زبد البحر».','البخاري 6405، عن أبي هريرة رضي الله عنه'],
['d18','zkr','«لا حول ولا قوة إلا بالله»','«فإنها كنز من كنوز الجنة».','البخاري 6384، عن أبي موسى رضي الله عنه'],
['d19','zkr','نية الخير','«فمن همّ بحسنة فلم يعملها كتبها الله له عنده حسنة كاملة».','البخاري 6491، عن ابن عباس رضي الله عنهما'],
['d20','zkr','الاستخارة','«إذا همّ أحدكم بالأمر فليركع ركعتين من غير الفريضة».','البخاري 7390، عن جابر رضي الله عنه','',1],
['d21','byt','ذكر الخروج من البيت','«يقال حينئذ: هُديت وكُفيت ووُقيت».','أبو داود 5095، عن أنس رضي الله عنه، وقال شعيب الأرنؤوط: حسن بشواهده','بسم الله، توكلت على الله، لا حول ولا قوة إلا بالله.'],
['d22','byt','ذكر الله عند دخول البيت وعند الطعام','«إذا دخل الرجل بيته، فذكر الله عند دخوله وعند طعامه، قال الشيطان: لا مبيت لكم ولا عشاء».','مسلم 2018، عن جابر رضي الله عنه'],
['d23','byt','التسمية والأكل باليمين ومما يليك','«يا غلام، سمِّ الله، وكل بيمينك، وكل مما يليك».','البخاري 5376، عن عمر بن أبي سلمة رضي الله عنه'],
['d24','byt','الحمد بعد الأكل والشرب','«إن الله ليرضى عن العبد أن يأكل الأكلة فيحمده عليها، أو يشرب الشربة فيحمده عليها».','مسلم 2734، عن أنس رضي الله عنه'],
['d25','byt','البدء باليمين','«كان النبي ﷺ يعجبه التيمّن في تنعّله وترجّله وطهوره، في شأنه كله».','البخاري 168، عن عائشة رضي الله عنها'],
['d26','byt','ذكر دخول الخلاء','«كان النبي ﷺ إذا دخل الخلاء قال: اللهم إني أعوذ بك من الخُبُث والخبائث».','البخاري 142، عن أنس رضي الله عنه'],
['d27','byt','احتساب النفقة على الأهل','«إذا أنفق الرجل على أهله يحتسبها، فهو له صدقة».','البخاري 55، عن أبي مسعود رضي الله عنه'],
['d28','nas','السلام على من عرفت ومن لم تعرف','«تطعم الطعام، وتقرأ السلام على من عرفت ومن لم تعرف».','البخاري 12، عن عبد الله بن عمرو رضي الله عنهما'],
['d29','nas','الوجه الطلق','«لا تحقرنّ من المعروف شيئاً، ولو أن تلقى أخاك بوجه طلق».','مسلم 2626، عن أبي ذر رضي الله عنه'],
['d30','nas','الكلمة الطيبة','«والكلمة الطيبة صدقة».','البخاري 2989، عن أبي هريرة رضي الله عنه'],
['d31','nas','إماطة الأذى عن الطريق','«ويميط الأذى عن الطريق صدقة».','البخاري 2989، عن أبي هريرة رضي الله عنه'],
['d32','nas','الدعاء للأخ بظهر الغيب','«ما من عبد مسلم يدعو لأخيه بظهر الغيب، إلا قال الملك: ولك بمثل».','مسلم 2732، عن أبي الدرداء رضي الله عنه'],
['d33','nas','تشميت العاطس','«فليقل: الحمد لله، وليقل له أخوه أو صاحبه: يرحمك الله».','البخاري 6224، عن أبي هريرة رضي الله عنه','',1],
['d34','nas','عيادة المريض','«من عاد مريضاً، لم يزل في خُرفة الجنة حتى يرجع».','مسلم 2568، عن ثوبان رضي الله عنه','',1],
['d35','nas','الدلالة على الخير','«من دلّ على خير فله مثل أجر فاعله».','مسلم 1893، عن أبي مسعود رضي الله عنه'],
['d36','nas','تعاهد الجيران','«إذا طبخت مرقة، فأكثر ماءها، وتعاهد جيرانك».','مسلم 2625، عن أبي ذر رضي الله عنه','',1],
['d37','nas','صلة الرحم','«من أحبّ أن يُبسط له في رزقه، ويُنسأ له في أثره، فليصل رحمه».','البخاري 5986، عن أنس رضي الله عنه'],
['d38','nas','الاستعاذة عند الغضب','«إني لأعلم كلمة لو قالها لذهب عنه ما يجد، لو قال: أعوذ بالله من الشيطان الرجيم».','البخاري 6115، عن سليمان بن صُرَد رضي الله عنه','أعوذ بالله من الشيطان الرجيم.',1],
['d39','nas','السماحة في البيع والشراء','«رحم الله رجلاً سمحاً إذا باع، وإذا اشترى، وإذا اقتضى».','البخاري 2076، عن جابر رضي الله عنه'],
['d40','nwm','النوم على وضوء وعلى الشق الأيمن','«إذا أتيت مضجعك فتوضأ وضوءك للصلاة، ثم اضطجع على شقك الأيمن».','البخاري 247، عن البراء بن عازب رضي الله عنهما'],
['d41','nwm','نفض الفراش','«إذا أوى أحدكم إلى فراشه فلينفض فراشه بداخلة إزاره».','البخاري 6320، عن أبي هريرة رضي الله عنه'],
['d42','nwm','آية الكرسي عند النوم','«إذا أويت إلى فراشك فاقرأ آية الكرسي».','البخاري 2311، عن أبي هريرة رضي الله عنه'],
['d43','nwm','النفث بالإخلاص والمعوذتين','«كان إذا أوى إلى فراشه كل ليلة جمع كفيه ثم نفث فيهما».','البخاري 5017، عن عائشة رضي الله عنها'],
['d44','nwm','الآيتان من آخر البقرة','«من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه».','البخاري 5009، عن أبي مسعود رضي الله عنه'],
['d45','nwm','الذكر عند الاستيقاظ ليلاً','«من تعارّ من الليل فقال…، ثم قال: اللهم اغفر لي، أو دعا، استُجيب».','البخاري 1154، عن عبادة بن الصامت رضي الله عنه','لا إله إلا الله وحده لا شريك له، له الملك، وله الحمد، وهو على كل شيء قدير. الحمد لله، وسبحان الله، ولا إله إلا الله، والله أكبر، ولا حول ولا قوة إلا بالله.',1],
['d46','nwm','دعاء ساعة الليل','«إن في الليل لساعة، لا يوافقها رجل مسلم يسأل الله خيراً… إلا أعطاه إياه، وذلك كل ليلة».','مسلم 757، عن جابر رضي الله عنه'],
['d47','sfr','التكبير صعوداً والتسبيح نزولاً','قال جابر رضي الله عنه: «كنا إذا صعدنا كبّرنا، وإذا نزلنا سبّحنا».','البخاري 2993','',1],
['d48','sfr','ذكر النزول بمكان','«لم يضره شيء حتى يرتحل من منزله ذلك».','مسلم 2708، عن خولة بنت حكيم رضي الله عنها','أعوذ بكلمات الله التامات من شر ما خلق.',1],
['d49','sfr','دعاء المطر','«كان إذا رأى المطر قال: صيّباً نافعاً».','البخاري 1032، عن عائشة رضي الله عنها','صيّباً نافعاً.',1]];
const YD_ORD=['d4','d1','d29','d15','d28','d16','d12','d32','d24','d2','d40','d30','d22','d44','d6','d21'];
const ydGet=id=>YD.find(x=>x[0]===id);
const ydCn=n=>lpCn(n,'عمل واحد','عملان','أعمال','عملاً');
function ydSt(){const G=grSt();G.yd=G.yd||{};const Y=G.yd;Y.log=Y.log||{};Y.ok=Y.ok||[];return Y}
const ydIsOk=id=>ydSt().ok.some(x=>x.id===id);
const ydDid=(id,d)=>!!((ydSt().log[id]||{})[d||grD()]);
function ydMark(id,on){const Y=ydSt(),L=Y.log[id]=Y.log[id]||{},k=grD();if(on)L[k]=1;else delete L[k];const ks=Object.keys(L).sort();ks.slice(0,Math.max(0,ks.length-60)).forEach(x=>delete L[x])}
/* آخر سبعة أيام، ولا يُحسب ما قبل البدء */
function ydWk(){const Y=ydSt(),now=Date.now(),nm=['ح','ن','ث','ر','خ','ج','س'];return [...Array(7)].map((_,i)=>{const t=now-(6-i)*DAY,k=grD(t);return {k,l:nm[new Date(t).getDay()],ok:ydDid(Y.cur,k),t:i===6,b:k<(Y.st||''),n:new Date(t).toLocaleDateString('ar',{weekday:'long'})}})}
const ydNext=n=>YD_ORD.concat(YD.map(x=>x[0])).filter((id,i,A2)=>A2.indexOf(id)===i&&!ydIsOk(id)&&id!==ydSt().cur&&!ydGet(id)[6]).slice(0,n);
const ydSay=x=>x[5]?`<p class="ydz">${esc(x[5])}</p>`:'';
const ydBody=x=>`${ydSay(x)}<p class="ydq">${esc(x[3])}</p><small class="wdr">${esc(x[4])}</small>`;
/* ——— الصفحة ——— */
function ydCurCard(){const Y=ydSt(),x=ydGet(Y.cur);if(!x){const N=ydNext(3);return `<div class="card mscard ftc ydcur" data-sdfk="yd:cur" data-sdfd="1"><div class="ydh"><b>${Y.ok.length?'اختر عملك التالي':'ابدأ بعمل واحد'}</b></div><small class="ydn">اختر عملاً واحداً لهذا الأسبوع. وكلها في «الباب كاملاً».</small>${N.map(id=>{const y=ydGet(id);return `<button type="button" class="ydp" data-act="yd_set" data-id="${id}"><span><b>${esc(y[2])}</b><small>${esc(y[3])}</small></span>${ic('chev')}</button>`}).join('')}</div>`}
 const W=ydWk(),n=W.filter(d=>d.ok).length,did=ydDid(x[0]);
 return `<div class="card mscard ftc ydcur" data-sdfk="yd:cur" data-sdfd="1"><div class="ydh"><b>عمل هذا الأسبوع</b><small>${n} من 7</small></div><b class="sdfkeep ydt">${esc(x[2])}</b>${ydBody(x)}
 <div class="ydw">${W.map(d=>`<span class="${d.ok?'k':''} ${d.t?'t':''} ${d.b?'b':''}" aria-label="${d.n}${d.ok?': فعلته':''}">${d.ok?'<i class="ydck"></i>':d.l}</span>`).join('')}</div>
 <div class="row ydr"><button type="button" class="btn ${did?'g':''}" data-act="yd_do" data-id="${x[0]}">${did?'↺ لم أفعله اليوم':x[6]?'✓ فعلته':'✓ فعلته اليوم'}</button><button type="button" class="btn g" data-act="yd_chg">غيّره</button></div>
 ${n>=5?`<div class="ydd"><small>داومت عليه ${n} أيام من سبعة. هل ثبتَّ عليه؟</small><button type="button" class="btn w" data-act="yd_ok" data-id="${x[0]}">🌿 ثبتُّ عليه، وأنتقل إلى غيره</button></div>`:''}</div>`}
function ydOkCard(){const O=ydSt().ok;return O.length?`<div class="card ydok" data-sdfk="yd:ok" data-sdfd="0"><div class="ydh"><b>🌿 ثبتُّ عليها (${O.length})</b></div><small class="sdfkp sdfln">آخرها: ${esc((ydGet(O[O.length-1].id)||[])[2]||'')}</small>${O.slice().reverse().map(o=>{const x=ydGet(o.id);return x?`<div class="ydl"><i class="lpfk lpfok"></i><span><b>${esc(x[2])}</b><small>منذ ${esc(ymdAr(o.t))}</small></span><button type="button" class="lnk" data-act="yd_un" data-id="${o.id}">أعده</button></div>`:''}).join('')}</div>`:''}
function ydAll(){const Y=ydSt(),OP=S.ydO||{};return `<div class="sec sdds"><span>الباب كاملاً (${YD.length})</span></div>${YD_C.map(([k,e,n])=>{const L=YD.filter(x=>x[1]===k),o=L.filter(x=>ydIsOk(x[0])).length;return `<details class="card qlau ydg" data-yd="${k}" ${OP[k]?'open':''}><summary><span class="qltt"><b>${e} ${n}</b><small>${ydCn(L.length)}${o?' · ثبتُّ على '+o:''}</small></span></summary>${L.map(x=>{const c=Y.cur===x[0],s=ydIsOk(x[0]);return `<details class="ydi" data-yd="${x[0]}" ${OP[x[0]]?'open':''}><summary><span>${esc(x[2])}</span>${c?'<em>عمل الأسبوع</em>':s?'<i class="lpfk lpfok" aria-label="ثبتُّ عليه"></i>':ic('chev')}</summary>${ydBody(x)}${c||s?'':`<div class="row ydr"><button type="button" class="btn" data-act="yd_set" data-id="${x[0]}">اجعله عمل الأسبوع</button><button type="button" class="btn g" data-act="yd_ok" data-id="${x[0]}">أنا مداوم عليه</button></div>`}${myBtn('yd:'+x[0],x[2],x[3],x[4])}</details>`}).join('')}</details>`}).join('')}`}
const ydPage=()=>sprHd('🌿 قليلٌ دائم')+`<p class="ydhd">«أحبُّ الأعمال إلى الله تعالى أدومُها وإن قلّ»<small>مسلم 783، عن عائشة رضي الله عنها</small></p>`+ydCurCard()+ydOkCard()+ydAll()+'<p class="spnote">أعمال يسيرة منسية، ألفاظ أدلتها من المكتبة الشاملة، وبعضها مقتطع من حديث أطول. وهي مختارات لا إحصاء لكل ما ورد.</p>';
/* ——— لوحة الروحانية: مربع عريض، وسطر في «قُرباتي اليوم» ——— */
function ydTile(){const Y=ydSt(),x=ydGet(Y.cur),n=x?ydWk().filter(d=>d.ok).length:0;return `<button type="button" class="grtile ydtile" data-act="spr_sec" data-p="yds"><span class="grti">🌿</span><span class="ydtt"><b>قليلٌ دائم</b><em>${x?'عمل الأسبوع: '+esc(x[2])+' · '+n+' من 7':'أعمال يسيرة منسية، تحيي منها عملاً كل أسبوع'}</em></span>${ic('chev')}</button>`}
function ydLine(){const x=ydGet(ydSt().cur);if(!x)return '';const d=ydDid(x[0]);return `<div class="ydln"><button type="button" class="ydlb" data-act="spr_sec" data-p="yds"><small>🌿 عمل الأسبوع</small><b>${esc(x[2])}</b></button><button type="button" class="ydm ${d?'k':''}" data-act="yd_do" data-id="${x[0]}" aria-pressed="${d}" aria-label="${d?'فعلته اليوم':'سجّل أنك فعلته اليوم'}">${d?'<i class="ydck"></i>':''}</button></div>`}
/* ——— بطاقة الأذان: من دخول الوقت عشرين دقيقة، وعشراً في المغرب ——— */
const YD_AD=[['ردّد خلف المؤذن','d1'],['صلِّ على النبي ﷺ، ثم سل الله له الوسيلة','d2'],['ادعُ بما شئت حتى الإقامة','d4']];
function ydNow(){try{const T=qbT(),now=Date.now(),p=PR_NAMES.filter(q=>q[0]!=='sunrise').find(q=>{const t=+T[q[0]];return now>=t&&now<t+(q[0]==='maghrib'?10:20)*60e3});return p?{k:p[0],n:p[1],t:+T[p[0]]}:null}catch(e){return null}}
function ydAdLog(){const Y=ydSt(),d=grD();return Y.adh&&Y.adh.d===d?Y.adh:{d}}
function ydAdh(){const P=ydNow();S.ydK=P?P.k:'';if(!P||(ydAdLog().x||[]).includes(P.k))return '';const D=ydAdLog()[P.k]||[];if(D.length>=3)return `<div class="card ydad ok"><b>📢 أذان ${esc(P.n)}</b><small>أتممت أعمال الأذان الثلاثة. تقبّل الله منك.</small></div>`;
 return `<div class="card ydad" data-sdfk="yd:adh" data-sdfd="1"><div class="ydh"><b>📢 أذان ${esc(P.n)}</b><small>${esc(qbHm(P.t))}</small></div><small class="sdfkp sdfln">فعلت ${D.length} من 3: الترديد، والوسيلة، والدعاء</small>${YD_AD.map(([t,id],i)=>`<button type="button" class="yda ${D.includes(i)?'k':''}" data-act="yd_ad" data-i="${i}" aria-pressed="${D.includes(i)}"><span>${esc(t)}${id==='d2'?`<small>${esc(ydGet('d2')[5])}</small>`:''}</span><em class="ydm ${D.includes(i)?'k':''}">${D.includes(i)?'<i class="ydck"></i>':''}</em></button>`).join('')}<small class="ydn">مسلم 384، والبخاري 614، والترمذي 212. تختفي البطاقة بعد ${P.k==='maghrib'?'عشر دقائق':'عشرين دقيقة'} من الأذان.</small><button type="button" class="btn g ydhx" data-act="yd_adx">✕ أخفِها لهذا الأذان</button></div>`}
{const _d=sprDash;sprDash=function(){let h=_d.apply(this,arguments);try{h=h.replace('<!--yd-->',()=>ydTile());const a=ydAdh();if(a){const e=h.indexOf('</div>')+6;h=h.slice(0,e)+a+h.slice(e)}}catch(e){}return h}}
{const _q=qbCard;qbCard=function(){let h=_q.apply(this,arguments);try{const l=ydLine();if(l){const i=h.indexOf('<div class="qbwk">');h=i>0?h.slice(0,i)+l+h.slice(i):h.replace(/<\/div>\s*$/,l+'</div>')}}catch(e){}return h}}
{const _v=vSpr;vSpr=function(){if(S.spSec==='yds'){grSt();return ydPage()}return _v.apply(this,arguments)}}
{const _h=vHome;vHome=function(){const h=_h.apply(this,arguments);let a='';try{a=ydAdh()}catch(e){}if(!a)return h;const m='enterkeyhint="search"></div></div>',i=h.indexOf(m);return i<0?a+h:h.slice(0,i+m.length)+a+h.slice(i+m.length)}}
/* تظهر وتختفي وحدها والصفحة مفتوحة */
setInterval(()=>{try{if(document.hidden||!(S.tab==='home'||(S.tab==='spr'&&!S.spSec)))return;const P=ydNow(),k=P?P.k:'';if(k===(S.ydK||''))return;const a=document.activeElement;if((a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||$('#sheet').classList.contains('on'))return;render()}catch(e){}},30000);
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.yd){S.ydO=S.ydO||{};S.ydO[t.dataset.yd]=t.open}},true);
function ydSet(id){const Y=ydSt();Y.ok=Y.ok.filter(o=>o.id!==id);Y.cur=id;Y.st=grD();grSave()}
Object.assign(A,{
 yd_adx:()=>{const Y=ydSt(),d=grD();if(!S.ydK)return;if(!Y.adh||Y.adh.d!==d)Y.adh={d};(Y.adh.x=Y.adh.x||[]).push(S.ydK);grSave();render();toast('أُخفيت، وتعود مع الأذان القادم')},
 yd_do:d=>{const on=!ydDid(d.id);ydMark(d.id,on);if(on)toast(grCheer());grSave();render()},
 yd_set:d=>{ydSet(d.id);render();window.scrollTo(0,0);toast('🌿 عمل هذا الأسبوع: '+ydGet(d.id)[2])},
 yd_chg:()=>{const Y=ydSt();Y.cur='';grSave();render()},
 yd_ok:d=>{const Y=ydSt();if(!ydIsOk(d.id))Y.ok.push({id:d.id,t:Date.now()});if(Y.cur===d.id){Y.cur='';Y.st='';window.scrollTo(0,0)}grSave();render();toast('🌿 ثبّتك الله. صار ضمن ما تداوم عليه')},
 yd_un:d=>{const Y=ydSt();Y.ok=Y.ok.filter(o=>o.id!==d.id);if(!Y.cur){Y.cur=d.id;Y.st=grD()}grSave();render()},
 yd_ad:d=>{const P=ydNow();if(!P){render();return}const Y=ydSt(),L=ydAdLog(),i=+d.i,D=L[P.k]||[],on=!D.includes(i);L[P.k]=on?D.concat(i):D.filter(x=>x!==i);Y.adh=L;/* عمل الأسبوع يُسجَّل معها إن كان منها */if(on&&Y.cur===YD_AD[i][1])ydMark(Y.cur,1);grSave();render()}});
