/* ——— 3.28: زر إضافة واحد في «برامجي التعليمية» (ملاحظة يحيى بصورة، 31 ديسمبر 2026: «في مكان واحد بدلا من التشتت») ———
   «＋ إضافة» تفتح النموذج مباشرة، ونوع الإضافة أزرار في أعلاه تبدّله في النافذة نفسها: دورة أو سلسلة، ومقاطع لشخص، وبرنامج تكويني. ودرايف والملف والكتابة في «مصدر المادة» من النموذج.
   ولصق أكثر من رابط في خانة الرابط ينقله إلى «مقاطع لشخص» وروابطه معه.
   و«مقاطع لشخص»: روابط ملصوقة، كل رابط في سطر، تصير برنامجاً واحداً باسم المتحدث. وإن كان له برنامج مجموع أُضيفت إليه. */
const LPX_K=[['crs','🎓','دورة أو سلسلة'],['ppl','👤','مقاطع لشخص'],['trk','🧭','برنامج تكويني']];
function lpxBar(k){const h=$('#sheet .hd');if(!h||$('#lpx_k'))return;const t=h.querySelector('h2');if(t)t.textContent='＋ إضافة';h.insertAdjacentHTML('afterend',`<div class="lpchips lpxk" id="lpx_k" role="group" aria-label="نوع الإضافة">${LPX_K.map(([x,e,n])=>`<button type="button" class="chip ${x===k?'on':''}" data-act="lpx_k" data-k="${x}" aria-pressed="${x===k}">${e} ${n}</button>`).join('')}</div>`)}
function lpxGo(k,u){const T=String(u||'').trim();if(k==='ppl'){sheetLpxPpl('');lpxBar(k);if(T)$('#lpx_u').value=T;return}if(k==='trk'){sheetTrk('');lpxBar(k);return}
 sheetLpNew();lpxBar('crs');const e=$('#lp_url');if(!e)return;const L=T.match(/https?:\/\/[^\s|]+/g)||[];if(L.length){e.value=L[0];e.dispatchEvent(new Event('input',{bubbles:true}))}
 e.addEventListener('paste',v=>{const t=(v.clipboardData||{getData:()=>''}).getData('text')||'';if((t.match(/https?:\/\/[^\s|]+/g)||[]).length<2)return;v.preventDefault();lpxGo('ppl',t);toast('أكثر من رابط: تُجمع مقاطعَ لشخص واحد. اكتب اسمه')})}
const lpxT=n=>{const x=lpxWho(n);return x&&mhtCan(x).find(p=>p.lp.mg)};
function lpxWho(n){const k=mhtKey(n||'');return k.length>1?mhtGet(k):null}
function sheetLpxPpl(n){const sec=S.lpSh||'نفسي';openSheet(`<div class="hd"><h2>👤 مقاطع لشخص واحد</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <label class="l" for="lpx_n">اسم المتحدث</label><input id="lpx_n" class="f" maxlength="120" list="lpx_dl" value="${esc(n||'')}" placeholder="مثل: د. فلان الفلاني"><datalist id="lpx_dl">${mhtPeople().map(x=>`<option value="${esc(x.n)}">`).join('')}</datalist><small id="lpx_to" class="muted" role="status"></small>
 <label class="l" for="lpx_u">الروابط <small class="muted">(كل رابط في سطر، من أي موقع)</small></label><textarea id="lpx_u" class="f" rows="6" dir="ltr" placeholder="https://youtu.be/…"></textarea><small class="muted">تُجلب عناوين مقاطع يوتيوب وحدها. ولغيرها اكتب العنوان قبل الرابط، بينهما |</small>
 <div id="lpx_sw"><label class="l" for="lpx_s">التخصص</label><select id="lpx_s" class="f">${LP_SH.map(([x,e])=>`<option value="${x}" ${x===sec?'selected':''}>${e} ${x}</option>`).join('')}</select></div>
 <small class="tkwr" id="lpx_er" role="alert"></small><button type="button" class="btn w" id="lpx_go" data-act="lpx_save">✓ احفظ</button>`);
 const up=()=>{const T=lpxT($('#lpx_n').value);$('#lpx_to').textContent=T?'تُضاف إلى «'+T.title+'».':'';$('#lpx_sw').hidden=!!T};$('#lpx_n').addEventListener('input',up);up()}
/* سطر: رابط وحده، أو عنوان | رابط */
function lpxLines(t){const seen=new Set();return String(t||'').split('\n').map(l=>{const m=l.match(/https?:\/\/[^\s|]+/);if(!m)return null;const k=lpsKey(m[0]);if(seen.has(k))return null;seen.add(k);return {u:m[0],t:l.replace(m[0],'').replace(/[|\t]+/g,' ').replace(/^[\s\-–•]+|[\s\-–|]+$/g,'').trim()}}).filter(Boolean)}
async function lpxSave(){const b=$('#lpx_go'),er=$('#lpx_er');if(!b||b.disabled)return;const n=$('#lpx_n').value.replace(/[،,\/&+]/g,' ').replace(/\s+/g,' ').trim(),L0=lpxLines($('#lpx_u').value),sec=$('#lpx_s').value;er.textContent='';
 if(mhtKey(n).length<2){er.textContent='اكتب اسم المتحدث.';return}if(!L0.length){er.textContent='ألصق رابطاً واحداً على الأقل.';return}
 const pl=L0.filter(x=>lpYtList(x.u)&&!lpYtId(x.u)).length;if(pl){er.textContent='فيها رابط قائمة تشغيل. أضف القائمة من «دورة أو سلسلة»، وتظهر في صفحة المتحدث.';return}
 const L=L0.filter(x=>!lpsSame(x.u)),dp=L0.length-L.length;if(!L.length){er.textContent='هذه الروابط كلها عندك من قبل.';return}
 b.disabled=true;b.textContent='يجلب العناوين…';try{const Y=L.filter(x=>!x.t&&lpYtId(x.u));for(let i=0;i<Y.length;i+=40){try{const j=await lpApi('yt',{ids:Y.slice(i,i+40).map(x=>lpYtId(x.u))});(j.items||[]).forEach(o=>Y.filter(x=>lpYtId(x.u)===o.id).forEach(x=>{x.t=o.t||''}))}catch(e){}}
  if($('#lpx_go')!==b)return;let T=lpxT(n);const nw=!T;if(!T){const c=L.map(x=>lpYtId(x.u)).find(Boolean),ex=lpxWho(n);let t='حلقات '+(ex?ex.n:n),k=2;while(lpProgs().some(p=>p.title===t))t='حلقات '+n+' '+k++;T=mhtMk(t,'',{k:'prog',sec,secs:[sec],kind:'rec',src:'mix',url:'',feed:'',eps:[],live:null,cov:c?'https://i.ytimg.com/vi/'+c+'/hqdefault.jpg':'',ct:Date.now(),spk:ex?ex.n:n,mg:[]})}
  let m=lpEps(T).reduce((a,e)=>Math.max(a,+e.n||0),0);L.forEach(x=>{m++;lpEps(T).push({n:m,t:x.t||'مقطع '+m,u:x.u,d:0,g:'',au:'',pd:''})});mhtSubs(T);prefsSave();save();closeSheet();S.mht='';S.mhtB='';S.trk='';S.lpId=T.id;render();window.scrollTo(0,0);toast((nw?'✓ أُنشئ «':'✓ أُضيفت إلى «')+T.title+'»'+(dp?'. وتُرك '+lpCn(dp,'رابط واحد','رابطان','روابط','رابطاً')+' لأنه عندك':''))}
 finally{if(b.isConnected){b.disabled=false;b.textContent='✓ احفظ'}}}
Object.assign(A,{lpx_add:()=>lpxGo('crs'),lpx_k:d=>{const on=document.querySelector('#lpx_k .chip.on');if(on&&on.dataset.k===d.k)return;const u=($('#lpx_u')||$('#lp_url')||{}).value||'';lpxGo(d.k,u||S.lpxU);S.lpxU=d.k==='trk'?u:''},lpx_ppl:d=>sheetLpxPpl(d&&d.n),lpx_save:()=>lpxSave()});
/* في صفحة المتحدث: إضافة مقاطع له */
{const f=mhtPg;mhtPg=function(x){return f.apply(this,arguments)+`<button type="button" class="btn g w" data-act="lpx_ppl" data-n="${esc(x.n)}">＋ أضف مقاطع له</button>`}}
