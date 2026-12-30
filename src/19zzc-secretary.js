/* ——— «السكرتير الذكي» في صفحة المهام (3.14، فكرة يحيى 30 ديسمبر 2026) ———
   يكتب جملة أو يقولها، فيستخرج الذكاء المهمة وموعدها ومجالها، ويربطها بمشروع أو كتاب أو مساق أو برنامج أو مطلب من المشرف.
   لا يُحفظ شيء إلا بضغطته. ويُرسل إلى الذكاء نص الجملة وأسماء ما يمكن الربط به فقط، بلا فوائد ولا مالية ولا رفوف خاصة. */
const TKS={text:(()=>{try{return localStorage.getItem('tkSec')||''}catch(e){return ''}})(),busy:'',res:null,L:{}};
const tksKeep=v=>{TKS.text=v;try{v?localStorage.setItem('tkSec',v):localStorage.removeItem('tkSec')}catch(e){}};
function tkSecHTML(){if(!S.aiOn)return '<button type="button" class="btn w" data-act="tk_new" data-k="">＋ مهمة</button>';
 return `<div class="tksb"><textarea id="tk_sx" class="f" placeholder="اكتب ما تريد إنجازه في جملة، مثل: أتصل بالمشرف الأحد العصر بخصوص الباب الأول" aria-label="السكرتير الذكي">${esc(TKS.text)}</textarea><div class="tksr"><button type="button" class="btn tksg" data-act="tk_sgo" ${TKS.busy?'disabled':''}>${TKS.busy?'✨ يرتّبها…':'✨ رتّبها لي'}</button><button type="button" class="btn g qmic tkmic" data-act="tk_smic"><i class="acdrc" aria-hidden="true"></i><span>سجّل</span></button></div><div class="tksf"><span class="qhint" id="tk_sh"></span><button type="button" class="lnk" data-act="tk_new" data-k="">＋ يدوياً</button></div></div>`}
/* ما يمكن الربط به: رمز قصير لكل واحد. الكتب: التي يقرؤها، ثم ما ورد شيء من اسمه في الجملة */
function tksLinks(q){const L=[],M={},add=(p,k,id,n,name)=>{const c=p+(L.filter(x=>x[0][0]===p).length+1);L.push([c,name]);M[c]={k,id,n,name}};
 auProjects().forEach(p=>add('P','prj',p.k,null,'مشروع تأليف: '+p.p));
 const W=norm(q).split(/[^\u0621-\u064Aa-z0-9]+/).map(w=>w.replace(/^(?:وال|بال|لل|ال|و|ب|ل)(?=..)/,'')).filter(w=>w.length>2),hit=t=>{const n=norm(t);return W.filter(w=>n.includes(w)).length};
 try{rdSt().b.filter(b=>b.t).map(b=>({b,s:(b.st==='now'?1:0)+3*hit(b.t+' '+(b.aut||''))})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,30).forEach(({b})=>add('B','bk',b.id,null,'كتاب: '+b.t+(b.aut?' - '+b.aut:'')))}catch(e){}
 (PREFS.courses||[]).filter(c=>c.name&&!c.grade).slice(0,25).forEach(c=>add('C','crs',c.id,null,'مساق جامعي: '+c.name));
 try{lpProgs().filter(p=>!(p.lp.fin)).slice(0,30).forEach(p=>add('L','lp',p.id,null,'برنامج تعليمي: '+p.title))}catch(e){}
 try{const p=tkThesis();if(p)phdOpen(phdOf(p)).slice(0,15).forEach(({a,m})=>add('S','pha',m.id,a.id,'مطلب من المشرف: '+a.t))}catch(e){}
 return {L,M}}
/* المقترح يصير خانات المهمة نفسها */
function tksTask(x){const t={st:'todo',due:0,time:false},w=qcWhen(x.when,9),l=x.link&&TKS.L[x.link];if(w){t.due=w.d.getTime();t.time=w.time}if(x.ar)t.ar=x.ar;
 if(l){if(l.k==='prj')t.prj=[l.id];else if(l.k==='bk'){const b=rdB(l.id);t.rd={b:l.id,p1:x.p1||0,p2:x.p2||0};if(!t.ar)t.ar='read';if(b){const k=prjBookKeys(b)[0];if(k&&auProjects().some(p=>p.k===k))t.prj=[k]}t.src={k:'bk',id:l.id,t:b?b.t:''}}else{const O=tkOrig(l.k,l.id,l.n==null?undefined:l.n);if(O){t.src={k:l.k,id:l.id,t:String(O.l).slice(0,120)};if(l.n!=null)t.src.n=l.n;if(!t.ar)t.ar=O.ar}}}return t}
function tkSecRes(){const R=TKS.res;if(!R)return '';const O=R.filter(x=>!x.st);if(!R.length)return '<div class="card tkno"><b>لم أجد عملاً واضحاً في الجملة</b><small>أعد صياغتها، أو أضفها «يدوياً».</small></div>';if(!O.length)return '';
 return `<div class="tksh"><b>${O.length===1?'فهمتها هكذا، راجعها:':'وجدت '+(O.length===2?'مهمتين':tkN(O.length))+'، راجعها:'}</b>${O.length>1?'<button type="button" class="btn g" data-act="tk_sall">✓ أضفها كلها</button>':''}</div>${R.map((x,i)=>{if(x.st)return '';const t=tksTask(x),a=t.ar&&tkArG(t.ar),l=x.link&&TKS.L[x.link],c=v=>v?`<span class="tkch">${v}</span>`:'',b=t.rd&&rdB(t.rd.b);
  return `<div class="card tksc" data-fldx="1"><input class="f tkst" data-i="${i}" value="${esc(x.t)}" aria-label="عنوان المهمة">${x.d?`<div class="tksd">${esc(x.d.replace(/^- \[ \] /gm,'☐ '))}</div>`:''}<div class="tksp">${c(t.due?'📅 '+esc(nf(Object.assign({weekday:'long',day:'numeric',month:'long'},t.time?{hour:'numeric',minute:'2-digit'}:{})).format(new Date(t.due))):'📅 بلا موعد')}${x.cal?c('🔔 تُضاف إلى التقويم'):''}${c(a?a[1]+' '+esc(a[2]):'🏷️ بلا مجال')}${(t.prj||[]).map(k=>c('✍️ '+esc(tkPName(k)))).join('')}${b?c('📖 '+esc(b.t)+(tkRange(t.rd)?'، '+tkRange(t.rd):'')):''}${l&&!['prj','bk'].includes(l.k)?c('🔗 '+esc(l.name)):''}</div>${x.nt?`<small class="tksn">💬 ${esc(x.nt)}</small>`:''}<div class="tksx"><button type="button" class="btn" data-act="tk_sok" data-i="${i}">✓ أضفها</button><button type="button" class="btn g" data-act="tk_sed" data-i="${i}">✎ عدّل</button><button type="button" class="btn g" data-act="tk_sno" data-i="${i}" aria-label="تجاهلها">✕</button></div></div>`}).join('')}`}
const tksPaint=()=>{if(S.tab!=='tsk')return;const r=$('#tk_sr');if(r)r.innerHTML=tkSecRes();const g=$('.tksg');if(g){g.disabled=!!TKS.busy;g.textContent=TKS.busy?'✨ يرتّبها…':'✨ رتّبها لي'}};
async function tksGo(){const e=$('#tk_sx'),q=(e?e.value:TKS.text).trim();if(TKS.busy)return;if(q.length<3){toast('اكتب ما تريد إنجازه أولاً');if(e)e.focus();return}tksKeep(q);TKS.busy=1;TKS.res=null;tksPaint();
 try{const {L,M}=tksLinks(q),r=await aiJ('tksec',Object.assign({text:q,ars:tkArs().map(a=>[a[0],a[2]]),links:L},qcNow()));TKS.L=M;TKS.res=(r.items||[]).map(x=>Object.assign({},x))}catch(err){toast('تعذّر الترتيب: '+(err.message||err)+'. جملتك باقية في المربع')}
 TKS.busy='';tksPaint();const s=$('#tk_sr');if(TKS.res&&s&&s.firstElementChild)s.scrollIntoView({block:'nearest',behavior:'smooth'})}
function tksAdd(i){const x=(TKS.res||[])[i];if(!x||x.st)return null;const e=document.querySelector('.tkst[data-i="'+i+'"]'),t=((e&&e.value)||x.t).trim();if(!t){toast('اكتب عنوان المهمة');return null}
 const n=fix(Object.assign(tkNew(),{title:t.slice(0,140),text:x.d||t,degree:'فكرة | خاطرة',type:'أخرى',task:tksTask(x)}));S.items.push(n);x.st='ok';if(x.cal&&n.task.due)tskCal(n).then(()=>toast('أُضيفت إلى تقويمك ✓')).catch(er=>toast('أُضيفت المهمة، وتعذّر التقويم: '+er.message));return n}
function tksEnd(){if((TKS.res||[]).every(x=>x.st)){if((TKS.res||[]).some(x=>x.st==='ok'))tksKeep('');TKS.res=null}}
const tksSync=()=>document.querySelectorAll('.tkst').forEach(e=>{const x=(TKS.res||[])[+e.dataset.i];if(x)x.t=e.value});
async function tksStt(blob,type,dur){const h=t=>{const e=$('#tk_sh');if(e)e.textContent=t||''};if(dur<1)return;const ext=/mp4|aac|m4a/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm',path=`${user.id}/tk-${uid()}.${ext}`;h('يفرّغ كلامك…');
 try{const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type,upsert:false});if(error)throw new Error(error.message);const {data:su}=await sb.storage.from('media').createSignedUrls([path],600),{data}=await sb.auth.getSession();
  const r=await fetch('/api/lect',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({op:'stt',urls:[su[0].signedUrl],name:'tk.'+ext,mime:ext==='m4a'?'audio/mp4':ext==='ogg'?'audio/ogg':'audio/webm'})}),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error==='NO_KEY'?'مفتاح خدمة التفريغ غير مضبوط':j.error||'تعذّر التفريغ');
  const t=(j.segs&&j.segs.length?j.segs.map(p=>p.x).join(' '):j.text||'').trim();h('');if(!t){toast('لم يُسمع كلام واضح');return}tksKeep((TKS.text.trim()?TKS.text.trim()+' ':'')+t);const e=$('#tk_sx');if(e)e.value=TKS.text;tksGo()}
 catch(e){h('');toast('تعذّر التفريغ: '+(e.message||e))}finally{try{await sb.storage.from('media').remove([path])}catch(x){}}}
Object.assign(A,{tk_sgo:()=>tksGo(),tk_smic:()=>{if(!REC){if(!cloud||!user){toast('تحويل الصوت إلى نص يحتاج إلى تسجيل الدخول');return}REC_TO=tksStt}qnRec()},
 tk_sok:d=>{const n=tksAdd(+d.i);if(!n)return;tksSync();save();tksEnd();render();toast('أُضيفت إلى «المهام» ✓')},
 tk_sall:()=>{let k=0;(TKS.res||[]).forEach((x,i)=>{if(!x.st&&tksAdd(i))k++});if(!k)return;tksSync();save();tksEnd();render();toast('أُضيفت إلى «المهام»: '+tkN(k)+' ✓')},
 tk_sno:d=>{tksSync();const x=(TKS.res||[])[+d.i];if(x)x.st='no';tksEnd();tksPaint()},
 tk_sed:d=>{tksSync();const x=(TKS.res||[])[+d.i];if(!x)return;S.tksI=+d.i;const t=tksTask(x);sheetTkNew(t,{t:x.t,x:x.d});const c=$('#c_tcal');if(c&&x.cal)c.checked=true;S.tksOpen=1}});
/* بعد «عدّل» والحفظ من النافذة يُغلق المقترح، وإن أُغلقت بلا حفظ يبقى */
{const f=tkAddNew;tkAddNew=function(){const n0=S.items.length,i=S.tksI,on=S.tksOpen,x=on&&(TKS.res||[])[i];if(x)x.st='ok';const r=f.apply(this,arguments);if(x){if(S.items.length>n0){S.tksOpen=0;tksEnd();render()}else delete x.st}return r}}
{const f=closeSheet;closeSheet=function(){const r=f.apply(this,arguments);S.tksOpen=0;return r}}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='tk_sx')tksKeep(e.target.value);else if(e.target&&e.target.classList&&e.target.classList.contains('tkst')){const x=(TKS.res||[])[+e.target.dataset.i];if(x)x.t=e.target.value}});
/* رسم الصفحة لا يقطع الكتابة */
{const f=render;render=function(){const a=document.activeElement,on=a&&a.id==='tk_sx'?[a.selectionStart,a.selectionEnd]:null,r=f.apply(this,arguments);if(on){const e=$('#tk_sx');if(e){e.focus({preventScroll:true});try{e.setSelectionRange(on[0],on[1])}catch(x){}}}return r}}
