/* ——— 3.40: القيم: حفظ فوري، وطريقة جديدة لإضافتها (بلاغ يحيى واعتماده 1 يناير 2027، «مواصفات النمو الشخصي والتخطيط» القسم 3: ط) ———
   القيم في grow.vis.values: [{v الاسم, b السلوك}]، سبع على الأكثر. ولا يبقى تغيير في الذاكرة بلا حفظ.
   نافذة الإضافة بثلاث طرق: قيمة واحدة، وألصق قائمة (تُفرَّق على الجهاز بلا ذكاء)، ومن مواقفي (أربعة أسئلة ثم اقتراح الكوتش).
   ما يُكتب في النافذة ولم يُعتمد يبقى على هذا الجهاز وحده (localStorage vsDraft) حتى الاعتماد. */
const VS_MAX=7;
const VSA={tab:'one',v:'',b:'',txt:'',q:0,ans:['','','',''],res:null,busy:0,pick:{}};
const VSA_Q=[['ما الذي يوجعك حين تراه في الناس أو في بيت من البيوت؟','مثال: أن يُهان أحد أمام أولاده.'],['متى تشعر أنك على حقيقتك؟','موقف بعينه، أين كنت ومع من؟'],['أي خسارة تقبلها ولا تتراجع؟','مال، أو منصب، أو رضا أحد: ما الذي دافعت عنه حينها؟'],['ماذا تتمنى أن يقول عنك أقرب الناس إليك؟','الجملة التي تكفيك لو قيلت بصدق.']];
/* مطابقة الأسماء: بلا تشكيل ولا «ال» ولا فرق بين الهمزات */
const vsKey=s=>String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().replace(/^ال(?=\S{3})/,'');
const vsHas=v=>vsSt().values.find(x=>vsKey(x.v)===vsKey(v));
const vsFree=()=>Math.max(0,VS_MAX-vsSt().values.length);
/* ——— الحفظ ——— */
function vsSave(){vsSt().upd=new Date().toISOString();S.vsSv=Date.now();const p=grSave();vsMark();if(p&&p.then)p.then(vsMark,vsMark);return p}
const vsMarkT=()=>!S.vsSv||Date.now()-S.vsSv>9e4?'':prPend()&&!navigator.onLine?'✓ حُفظت على هذا الجهاز، وتُرفع عند عودة الاتصال':'✓ حُفظت الآن';
function vsMark(){document.querySelectorAll('.vsmk').forEach(e=>e.textContent=vsMarkT())}
/* ما كُتب في الرؤية والرسالة والأدوار ولم يُضغط حفظه */
function vsKeep(roles){if(!$('#vs_vis'))return false;const V=vsSt(),r=$('#vs_rn'),rv=r?r.value:'';if(!roles&&r)r.value='';const b=JSON.stringify([V.vision||'',V.mission||'',V.roles]);vsRead();if(!roles&&r)r.value=rv;['#vs_vis','#vs_mis'].forEach(q=>{const e=$(q);if(e)e.defaultValue=e.value});if(JSON.stringify([V.vision||'',V.mission||'',V.roles])===b)return false;vsSave();return true}
{let T=0;document.addEventListener('input',e=>{if(!e.target||!/^vs_(vis|mis)$/.test(e.target.id))return;clearTimeout(T);T=setTimeout(()=>vsKeep(0),1500)})}
document.addEventListener('focusout',e=>{const id=e.target&&e.target.id;if(!/^vs_(vis|mis|rn)$/.test(id||''))return;if(vsKeep(1)&&id==='vs_rn')setTimeout(vsRolesDraw,350)});
const vsHide=()=>{try{if(vsKeep(1))vsRolesDraw()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)vsHide()});window.addEventListener('pagehide',vsHide);
const vsRolesHTML=()=>vsSt().roles.map((r,i)=>`<button type="button" class="grchip on" data-act="vs_roledel" data-i="${i}" aria-label="احذف الدور: ${esc(r)}">${esc(r)} ✕</button>`).join('');
function vsRolesDraw(){const e=$('#vs_rl');if(e)e.innerHTML=vsRolesHTML()}
/* ——— البطاقة ——— */
function vsValsCard(){const L=vsSt().values;return `<div class="card vscd"><b>💎 قيمي الجوهرية</b><div class="vsct"><small>${L.length} من ${VS_MAX}</small><small class="vsmk" role="status">${vsMarkT()}</small></div>
 ${L.map(x=>`<div class="vsv"><span><b>${esc(x.v)}</b><small>${x.b?esc(x.b):'كيف تظهر في سلوكك؟ القيمة بلا سلوك شعار.'}</small></span><button type="button" class="btn g vsed" data-act="vs_ed" data-v="${esc(x.v)}" aria-label="عدّل: ${esc(x.v)}">عدّل</button></div>`).join('')||'<small class="muted">من 3 إلى 7 قيم تحكم قراراتك، ولكل قيمة سلوك يظهرها.</small>'}
 <button type="button" class="btn w vsad" data-act="vs_add">＋ أضف قيمة</button>${gsAI('vis','values')}</div>`}
function sheetVsEd(v){const x=vsSt().values.find(y=>y.v===v);if(!x)return;openSheet(`<div class="hd"><h2>💎 تعديل القيمة</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" for="vse_v">القيمة</label><input id="vse_v" class="f" maxlength="40" value="${esc(x.v)}"><label class="l" for="vse_b">كيف تظهر في سلوكي؟</label><textarea id="vse_b" class="f vsta" placeholder="مثال: أسمع الطرفين قبل أن أحكم.">${esc(x.b||'')}</textarea>
 <button type="button" class="btn w" style="margin-top:12px" data-act="vs_edok" data-v="${esc(x.v)}">✓ احفظ</button><button type="button" class="btn g w" style="margin-top:8px" data-act="vs_del" data-v="${esc(x.v)}">🗑 احذف القيمة</button>`)}
/* ——— إضافة مجموعة: الجديد، وما كان بلا سلوك فيُملأ سلوكه ——— */
function vsAddMany(L){const V=vsSt();let n=0,f=0;L.forEach(x=>{const v=String(x.v||'').trim().slice(0,40),b=String(x.b||'').trim().slice(0,300),h=vsHas(v);if(!v)return;if(h){if(!h.b&&b){h.b=b;f++}return}if(V.values.length>=VS_MAX)return;V.values.push({v,b});n++});if(n||f)vsSave();return {n,f}}
const vsN=(n,o)=>lpCn(n,'قيمة واحدة',o?'قيمتين':'قيمتان','قيم','قيمة'); /* o: منصوبة أو مجرورة */
const vsAddMsg=r=>r.n?'✓ أُضيفت '+vsN(r.n)+(r.f?'، واكتمل سلوك '+vsN(r.f,1):''):r.f?'✓ اكتمل سلوك '+vsN(r.f,1):'لم يُضف شيء';
/* تفريق القائمة: «القيمة: السلوك» في كل سطر. والسطر الطويل بلا نقطتين سلوكُ القيمة التي قبله */
function vsParse(t){const R=[];String(t||'').split(/\r?\n/).forEach(l=>{l=l.replace(/[*_`#]+/g,'').replace(/^[\s\-–—•▪◦·●○■□✓✔▶➤]+/,'').replace(/^\(?[\d٠-٩]+\s*[.)\-–ـ:]\s*/,'').replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'').trim();if(!l)return;
  const m=l.match(/^([^:：|؛=]{2,40}?)\s*(?:[:：|؛=]|\s[-–—]\s|←|→)\s*(.*)$/),w=s=>s.trim().split(/\s+/).length,cl=s=>s.replace(/^[«"“'(]+|[»"”')،,.]+$/g,'').trim();
  if(m&&w(m[1])<=5){const v=cl(m[1]);if(v)R.push({v,b:m[2].trim()});return}const p=R[R.length-1];if(w(l)<=3&&l.length<=40){const v=cl(l);if(v)R.push({v,b:''})}else if(p&&!p.b)p.b=l});
 const S1=new Set();return R.filter(x=>{const k=vsKey(x.v);if(!k||S1.has(k))return false;S1.add(k);return true}).slice(0,20)}
/* حال كل سطر، وما هو مختار منه. والأصل: الجديد حتى تكتمل السبع */
function vsRows(L){let fr=vsFree();return L.map(x=>{const k=vsKey(x.v),h=vsHas(x.v),st=!h?'new':!h.b&&x.b?'fill':'dup';let on=st==='fill';if(st==='new'&&fr>0){on=true;fr--}if(st!=='dup'&&k in VSA.pick)on=VSA.pick[k];return {...x,k,st,on}})}
const VS_ST={new:'جديدة',fill:'يُضاف سلوكها',dup:'موجودة'};
function vsRowsHTML(L){const R=vsRows(L),nw=R.filter(x=>x.st==='new'),on=nw.filter(x=>x.on).length,fr=vsFree();return `${nw.length>fr?`<div class="osb-a" role="status">${fr?`عندك ${vsN(vsSt().values.length)}، والحد سبع. اختر ${vsN(fr,1)} من ${nw.length}.`:'اكتملت سبع قيم. احذف قيمة أو عدّلها لتضيف غيرها.'}</div>`:''}<div class="card osb-l">${R.map(x=>`<button type="button" class="osb-r osb-k" data-act="vsa_pk" data-k="${esc(x.k)}" ${x.st==='dup'?'disabled':''} aria-pressed="${x.on}"><span class="osb-c ${x.on?'on':''}" aria-hidden="true"><i>${x.on?'✓':''}</i></span><span class="osb-t"><b>${esc(x.v)}</b><small>${esc(x.b||'بلا سلوك')}</small>${x.s?`<small class="vsrc">من: ${esc(x.s)}</small>`:''}</span><span class="osb-g ${x.st==='new'?'i':''}">${VS_ST[x.st]}</span></button>`).join('')}</div>
 <button type="button" class="btn w" style="margin-top:12px" data-act="vsa_ok" ${on||R.some(x=>x.st==='fill'&&x.on)?'':'disabled'}>✓ أضف ${on?vsN(on,1):'المختار'}</button>`}
/* ——— النافذة ——— */
const vsDr=w=>{try{if(w)localStorage.setItem('vsDraft',JSON.stringify({txt:VSA.txt,ans:VSA.ans,b:VSA.b,v:VSA.v}));else{const d=JSON.parse(localStorage.getItem('vsDraft')||'null');if(d)Object.assign(VSA,{txt:d.txt||'',ans:[0,1,2,3].map(i=>(d.ans||[])[i]||''),b:d.b||'',v:d.v||''})}}catch(e){}};
const vsDrX=()=>{VSA.txt='';VSA.ans=['','','',''];VSA.v=VSA.b='';VSA.res=null;VSA.q=0;VSA.pick={};try{localStorage.removeItem('vsDraft')}catch(e){}};
function sheetVsAdd(tab){vsDr(0);VSA.tab=tab||'one';VSA.pick={};openSheet(`<div class="hd"><h2>💎 أضف قيمة</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div><div class="chips vstb" role="group" aria-label="طريقة الإضافة">${[['one','قيمة واحدة'],['list','ألصق قائمة'],['sit','من مواقفي']].map(([k,t])=>`<button type="button" class="chip" data-act="vsa_tab" data-k="${k}">${t}</button>`).join('')}</div><div id="vsa_w"></div>`);vsaDraw()}
const vsaL=()=>VSA.tab==='list'?vsParse(VSA.txt):VSA.res||[];
function vsaDraw(){const w=$('#vsa_w');if(!w)return;document.querySelectorAll('#sheet .vstb .chip').forEach(b=>{const o=b.dataset.k===VSA.tab;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});const fr=vsFree(),now=vsSt().values;
 if(VSA.tab==='one'){w.innerHTML=`<p class="osb-e">${now.length?'قيمك الآن: '+esc(now.map(x=>x.v).join('، '))+' ('+now.length+' من '+VS_MAX+').':'من 3 إلى 7 قيم تحكم قراراتك.'}</p>${fr?`<label class="l" for="vsa_v">القيمة</label><input id="vsa_v" class="f" maxlength="40" value="${esc(VSA.v)}" placeholder="اكتبها، أو اختر من القائمة"><div class="grchips vscp">${VS_VALS.filter(v=>!vsHas(v)).map(v=>`<button type="button" class="grchip ${VSA.v===v?'on':''}" data-act="vsa_c" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>
  <label class="l" for="vsa_b">كيف تظهر في سلوكي؟</label><textarea id="vsa_b" class="f vsta" placeholder="مثال: أسمع الطرفين قبل أن أحكم.">${esc(VSA.b)}</textarea><button type="button" class="btn w" style="margin-top:12px" data-act="vsa_one">✓ أضفها</button>`:'<div class="osb-a">اكتملت سبع قيم. احذف قيمة أو عدّلها لتضيف غيرها.</div>'}`;const a=$('#vsa_v'),b=$('#vsa_b');if(a){a.oninput=()=>{VSA.v=a.value;vsDr(1);document.querySelectorAll('.vscp .grchip').forEach(c=>c.classList.toggle('on',c.dataset.v===a.value.trim()))};b.oninput=()=>{VSA.b=b.value;vsDr(1)}}return}
 if(VSA.tab==='list'){w.innerHTML=`<label class="l" for="vsa_t">كل قيمة في سطر: «القيمة: السلوك»</label><textarea id="vsa_t" class="f vsta big" placeholder="الأمانة: أقول ما أعلم وأسكت عما لا أعلم&#10;الرحمة: أسمع قبل أن أحكم">${esc(VSA.txt)}</textarea><div id="vsa_r"></div>`;const t=$('#vsa_t');t.oninput=()=>{VSA.txt=t.value;VSA.pick={};vsDr(1);vsaR()};vsaR();return}
 if(VSA.busy){w.innerHTML='<p class="osb-e" role="status">🧑‍🏫 الكوتش يقرأ مواقفك…</p>';return}
 if(VSA.res){w.innerHTML=`<p class="osb-e">ما فهمه الكوتش من مواقفك. لا يُحفظ إلا ما تختاره، وتعدّل نصه بعد إضافته.</p>${vsRowsHTML(VSA.res)}<div class="osb-b"><button type="button" class="btn g" data-act="vsa_re">↻ غيرها</button><button type="button" class="btn g" data-act="vsa_back">عدّل أجوبتي</button></div>`;return}
 const i=VSA.q,Q=VSA_Q[i],an=VSA.ans.filter(x=>x.trim()).length;w.innerHTML=`<p class="osb-e">${i+1} من ${VSA_Q.length}</p><label class="l vsq" for="vsa_a">${Q[0]}</label><textarea id="vsa_a" class="f vsta big" placeholder="${esc(Q[1])}">${esc(VSA.ans[i])}</textarea><div class="osb-b"><button type="button" class="btn g" data-act="vsa_q" data-d="-1" ${i?'':'disabled'}>السابق</button>${i<VSA_Q.length-1?'<button type="button" class="btn" data-act="vsa_q" data-d="1">التالي</button>':`<button type="button" class="btn" data-act="vsa_re" id="vsa_go" ${an?'':'disabled'}>✨ اقترح القيم</button>`}</div><small class="muted">يكفي جواب واحد. تبقى أجوبتك على هذا الجهاز، ولا تُرسل إلى الكوتش إلا حين تضغط «اقترح القيم».</small>`;
 const a=$('#vsa_a');a.oninput=()=>{VSA.ans[i]=a.value;vsDr(1);const g=$('#vsa_go');if(g)g.disabled=!VSA.ans.some(x=>x.trim())}}
function vsaR(){const r=$('#vsa_r');if(!r)return;const L=vsParse(VSA.txt);r.innerHTML=L.length?`<div class="sec"><span>هكذا ستُضاف</span></div>${vsRowsHTML(L)}`:VSA.txt.trim()?'<p class="osb-e">لم أجد قيمة في النص. اكتب كل قيمة في سطر، وبعدها نقطتان ثم سلوكها.</p>':''}
async function vsaAsk(){if(!VSA.ans.some(x=>x.trim()))return;VSA.busy=1;VSA.pick={};vsaDraw();let L=[],er='';try{const r=await aiJ('gstep',{kind:'vis',field:'valsit',draft:{مواقفه:VSA_Q.map((q,i)=>({السؤال:q[0],جوابه:VSA.ans[i].trim()})).filter(x=>x.جوابه),قيمه_الحالية:vsSt().values.map(x=>x.v)},ctx:'',extra:VSA.res?'اقترح قيماً غير هذه: '+VSA.res.map(x=>x.v).join('، '):'',today:ymd(Date.now())});const S1=new Set();L=(r.sugg||[]).map(s=>{const p=String(s).split('|').map(x=>x.trim());return {v:(p[0]||'').slice(0,40),b:p[1]||'',s:p[2]||''}}).filter(x=>{const k=vsKey(x.v);if(!k||S1.has(k))return false;S1.add(k);return true}).slice(0,5)}catch(e){er=e.message||String(e)}
 VSA.busy=0;if(L.length)VSA.res=L;else toast(er?'تعذّر الاتصال بالكوتش: '+er+'. أجوبتك باقية':'لم يصل اقتراح، أعد المحاولة. أجوبتك باقية');vsaDraw()}
Object.assign(A,{
 vs_add:()=>{vsKeep(1);sheetVsAdd('one')},vs_ed:d=>{vsKeep(1);sheetVsEd(d.v)},
 vs_edok:d=>{const V=vsSt(),x=V.values.find(y=>y.v===d.v),v=$('#vse_v').value.replace(/\s+/g,' ').trim().slice(0,40),b=$('#vse_b').value.trim().slice(0,300);if(!x)return;if(!v){toast('اكتب اسم القيمة');return}const o=vsHas(v);if(o&&o!==x){toast('هذه القيمة موجودة');return}if(v!==x.v){const G=grSt();G.goals.concat(G.habits).forEach(g=>{if(Array.isArray(g.vals))g.vals=g.vals.map(y=>y===x.v?v:y)})}x.v=v;x.b=b;vsSave();closeSheet();render();toast('✓ حُفظت')},
 vs_del:d=>{const V=vsSt(),i=V.values.findIndex(y=>y.v===d.v);if(i<0||!confirm('حذف قيمة «'+d.v+'»؟'))return;V.values.splice(i,1);vsSave();closeSheet();render();toast('حُذفت «'+d.v+'»')},
 vs_roledel:d=>{vsKeep(1);vsSt().roles.splice(+d.i,1);vsSave();render()},
 vs_save:()=>{vsRead();vsSave();toast('✓ حُفظت');render()},
 vsa_tab:d=>{VSA.tab=d.k;VSA.pick={};vsaDraw()},vsa_c:d=>{VSA.v=VSA.v===d.v?'':d.v;vsDr(1);const a=$('#vsa_v');a.value=VSA.v;a.oninput()},
 vsa_one:()=>{const v=VSA.v.trim();if(!v){toast('اكتب القيمة أو اخترها');return}if(vsHas(v)){toast('هذه القيمة موجودة');return}vsAddMany([{v,b:VSA.b}]);VSA.v=VSA.b='';vsDr(1);render();vsaDraw();$('#sheet').scrollTop=0;toast('✓ أُضيفت «'+v+'» وحُفظت')},
 vsa_pk:d=>{const R=vsRows(vsaL()),x=R.find(y=>y.k===d.k);if(!x||x.st==='dup')return;if(!x.on&&x.st==='new'&&R.filter(y=>y.st==='new'&&y.on).length>=vsFree()){toast('الحد سبع قيم. أزل واحدة لتختار غيرها');return}R.forEach(y=>VSA.pick[y.k]=y.on);VSA.pick[d.k]=!x.on;const y=$('#sheet').scrollTop;VSA.tab==='list'?vsaR():vsaDraw();$('#sheet').scrollTop=y},
 vsa_ok:()=>{const r=vsAddMany(vsRows(vsaL()).filter(x=>x.on&&x.st!=='dup'));if(!r.n&&!r.f)return;if(VSA.tab==='list')VSA.txt='';else{VSA.ans=['','','',''];VSA.res=null;VSA.q=0}VSA.pick={};vsDr(1);closeSheet();render();toast(vsAddMsg(r))},
 vsa_q:d=>{VSA.q=Math.max(0,Math.min(VSA_Q.length-1,VSA.q+ +d.d));vsaDraw()},vsa_re:()=>vsaAsk(),vsa_back:()=>{VSA.res=null;VSA.q=0;vsaDraw()}});
['vs_val','vs_valadd','vs_valdel'].forEach(k=>delete A[k]);
