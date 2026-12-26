/* ✨ المساعد الذكي في بطاقة الفائدة: زر واحد يجمع خدمات الذكاء في المحرر.
   التدقيق والتنقيح والتنسيق في طلب واحد يُعرض فرقه قبل الاعتماد،
   ثم التشكيل والعنوان والتصنيف وفكّ التوثيق بالأزرار القائمة نفسها.
   تبقى عصا العنوان اختصاراً، و«اكتب لي بطاقة على نمط هذا المجلد» للبطاقة الفارغة. */
const EA_OPS=[
 ['proof','دقّق اللغة','الإملاء والنحو والترقيم، دون تغيير المعنى'],
 ['refine','نقّح الصياغة','يصلح الركاكة والتكرار ويحفظ معناك وأسلوبك'],
 ['fmt','نسّق','فقرات ونقاط وعناوين فرعية مما في النص'],
 ['title','اقترح عنواناً',''],
 ['cls','صنّف','المكتبة والرف والنوع والوسوم'],
 ['tash','شكّل',''],
 ['ref','وثّق','فكّ التوثيق إلى خاناته']];
const EA_PROT_T=['آية','حديث','نص تشريعي','حكم قضائي'];
let EA={busy:false,tl:'partial'};
const eaLocked=id=>!!(id&&(PREFS.lockIds||[]).includes(id));
function eaKind(){if(EA.lock)return 'lock';const deg=($('#c_degree')||{}).value||'',ty=($('#c_type')||{}).value||'';
 if(deg==='نص منقول'||EA_PROT_T.includes(ty))return 'prot';
 const n=capNat||'fw';return n==='idea'||n==='kh'?'idea':n==='task'?'task':'fw'}
function eaHasRef(){const t=(($('#c_text')||{}).value||'').trim().split('\n').slice(-3).join('\n');
 return /^\s*—/m.test(t)||['c_author','c_source','c_volume'].some(id=>{const e=$('#'+id);return e&&e.value.trim()})}
function eaDefaults(k){let sv=null;try{sv=JSON.parse(localStorage.getItem('ea_'+k)||'null')}catch(e){}
 const noT=!(($('#c_title')||{}).value||'').trim(),isNew=!editId;
 const d={proof:1,refine:k==='idea'?1:0,fmt:0,title:noT?1:0,cls:isNew&&k!=='task'?1:0,tash:0,ref:k==='prot'&&eaHasRef()?1:0};
 if(sv)['proof','refine','fmt','cls','tash'].forEach(x=>{if(x in sv)d[x]=sv[x]});
 if(sv&&sv.tl)EA.tl=sv.tl;if(k==='prot')d.refine=0;if(k==='lock'){d.proof=0;d.refine=0}return d}
function eaPanelHTML(){const k=eaKind(),d=eaDefaults(k),prot=k==='prot',lk=k==='lock';
 return `<div class="eahd"><b>✨ ماذا تريد من المساعد؟</b><span>${lk?'نص محمي: لا تُغيَّر ألفاظه':prot?'نص منقول: لا يُغيَّر لفظه':'لا يُطبَّق شيء قبل أن تراه'}</span></div>
 <label class="eaop ealock"><input type="checkbox" id="ea_lock" ${lk?'checked':''}><span class="eatx"><b>🔒 نص محمي</b><small>لا يغيّر المساعد أي كلمة في هذه البطاقة، ويُحفظ الخيار معها</small></span></label>
 ${EA_OPS.map(([id,n,s])=>{const dis=(prot&&id==='refine')||(lk&&(id==='refine'||id==='proof'));
  const extra=id==='tash'?`<span class="easeg" id="ea_tl">${[['partial','جزئي'],['full','كامل'],['none','إزالته']].map(([v,l])=>`<button type="button" class="${EA.tl===v?'on':''}" data-act="ea_tl" data-v="${v}">${l}</button>`).join('')}</span>`:'';
  const sub=dis?(lk?'معطّل لأن النص محمي':'لا يُتاح للنص المنقول حفظاً لأمانة النقل'):id==='title'?(d.title?'العنوان فارغ':'يستبدل العنوان الحالي'):s;
  return `<label class="eaop${dis?' dis':''}"><input type="checkbox" id="ea_${id}" ${d[id]&&!dis?'checked':''} ${dis?'disabled':''}><span class="eatx"><b>${n}</b>${sub?`<small>${sub}</small>`:''}</span>${extra}</label>`}).join('')}
 <button type="button" class="btn ai w" style="width:100%;margin-top:8px" data-act="ea_run" id="ea_go">نفّذ</button>
 ${editId?`<button type="button" class="ealnk" data-act="sp_make" data-id="${editId}" data-ed="1">نسخة محسّنة تُحفظ بجانب الأصل ←</button>`:''}
 <div id="ea_st" class="east" hidden></div><div id="ea_rv"></div>`}
/* فرق كلمة بكلمة لعرض ما تغيّر */
function eaTok(s){return String(s||'').split(/(\s+)/).filter(x=>x!=='')}
function eaDiffHTML(a,b){const A=eaTok(a),B=eaTok(b),n=A.length,m=B.length;
 if(n*m>4e6)return esc(b).replace(/\n/g,'<br>');
 const L=Array.from({length:n+1},()=>new Uint16Array(m+1));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const out=[];let i=0,j=0,del=[],ins=[];
 const fl=()=>{const d=del.join(''),s=ins.join('');if(d.trim())out.push(`<del>${esc(d)}</del>`);if(s.trim())out.push((d.trim()?' ':'')+`<ins>${esc(s)}</ins>`);else if(s)out.push(esc(s));del=[];ins=[]};
 while(i<n&&j<m){if(A[i]===B[j]){fl();out.push(esc(A[i]));i++;j++}else if(L[i+1][j]>=L[i][j+1])del.push(A[i++]);else ins.push(B[j++])}
 while(i<n)del.push(A[i++]);while(j<m)ins.push(B[j++]);fl();
 return out.join('').replace(/\n/g,'<br>')}
function eaProtect(t){const P=[];const s=t.replace(/﴿[^﴾]*﴾|«[^»]*»(\n\[الراوي:[^\]]*\])?/g,m=>{P.push(m);return '⟦'+(P.length-1)+'⟧'});return {s,P}}
async function eaPolish(t,o,prot){const lk=prot==='lock';const {s,P}=eaProtect(t);
 const j=parseJSON(await ai('edpolish',{text:s,refine:!!o.refine&&!prot,proof:!!o.proof&&!lk,fmt:!!o.fmt,protect:!!prot,lock:lk}));
 if(!j||typeof j.text!=='string')throw new Error('لم أفهم الرد');let out=j.text.trim();
 for(let k=0;k<P.length;k++){const tk='⟦'+k+'⟧';if(out.split(tk).length!==2)throw new Error('مسّ التعديل نصاً محمياً (آية أو حديث أو اقتباس)، فلم أعتمده');out=out.replace(tk,()=>P[k])}
 if(/⟦\d+⟧/.test(out))throw new Error('ردّ غير مكتمل');
 const d=spDiff(t,out);
 if(!o.refine||prot){const lim=lk?Math.max(2,Math.round(d.n*.01)):Math.max(3,Math.round(d.n*(prot?.03:.1)));if(d.miss>lim||d.add>lim)throw new Error('غيّر المساعد ألفاظاً أكثر من المسموح في التدقيق، فبقي نصك كما هو')}
 else{const r=out.length/Math.max(1,t.length);if(r<.55||r>1.6)throw new Error('اختلف طول النص كثيراً عن الأصل، فلم أعتمده')}
 return {text:out,changes:(Array.isArray(j.changes)?j.changes:[]).slice(0,6).map(String)}}
function eaSt(k,s,msg){EA.st[k]=[s,msg||''];const el=$('#ea_st');if(!el)return;el.hidden=false;
 const nm={text:'التدقيق والتنقيح والتنسيق',title:'العنوان',cls:'التصنيف',tash:'التشكيل',ref:'التوثيق'};
 el.innerHTML=Object.entries(EA.st).map(([x,[st,m]])=>`<div class="eas ${st}"><i>${st==='run'?'<span class="spin"></span>':st==='ok'?'✓':st==='err'?'!':st==='wait'?'…':st==='rev'?'✎':'–'}</i><span>${nm[x]}${m?` · <small>${esc(m)}</small>`:''}</span></div>`).join('')}
async function eaCall(f,d){const b=document.createElement('button');await f(d||{},b)}
async function eaTash(){if(!EA.sel.tash){eaDone();return}eaSt('tash','run');try{await eaCall(A.c_tash,{l:EA.tl});eaSt('tash','ok',EA.tl==='none'?'أُزيل':EA.tl==='full'?'كامل':'جزئي')}catch(e){eaSt('tash','err')}eaDone()}
function eaDone(){const busy=Object.values(EA.st).some(([s])=>s==='run'||s==='wait'||s==='rev');if(busy)return;EA.busy=false;
 const g=$('#ea_go');if(g){g.disabled=false;g.textContent='نفّذ مرة أخرى'}
 const st=$('#ea_st');if(st&&!st.querySelector('.eaun'))st.insertAdjacentHTML('beforeend','<div class="eaun">راجع البطاقة ثم احفظ، أو <a href="#" data-act="ea_undo">↩ أعد النص والعنوان كما كانا</a></div>')}
async function eaRun(){if(EA.busy)return;const ta=$('#c_text');if(!ta)return;const t=ta.value.trim();if(t.length<3){toast('اكتب البطاقة أولاً');return}
 const k=eaKind(),prot=k==='lock'?'lock':k==='prot',sel={};EA_OPS.forEach(([id])=>{const c=$('#ea_'+id);sel[id]=!!(c&&c.checked&&!c.disabled)});
 if(!Object.values(sel).some(Boolean)){toast('اختر خدمة واحدة على الأقل');return}
 try{localStorage.setItem('ea_'+k,JSON.stringify({proof:+sel.proof,refine:+sel.refine,fmt:+sel.fmt,cls:+sel.cls,tash:+sel.tash,tl:EA.tl}))}catch(e){}
 EA.busy=true;EA.sel=sel;EA.st={};EA.snap={t:ta.value,h:$('#c_title').value};$('#ea_rv').innerHTML='';
 const g=$('#ea_go');g.disabled=true;g.innerHTML='<span class="spin"></span> يعمل المساعد…';
 const txt=sel.proof||sel.refine||sel.fmt;if(txt)eaSt('text','run');if(sel.tash)eaSt('tash','wait');if(sel.cls)eaSt('cls','run');if(sel.title)eaSt('title',sel.cls?'wait':'run');if(sel.ref)eaSt('ref','run');
 const side=(async()=>{if(sel.cls){try{await eaCall(A.c_ai);eaSt('cls','ok')}catch(e){eaSt('cls','err')}}
  if(sel.title){eaSt('title','run');try{await eaCall(A.c_title);eaSt('title','ok',$('#c_title').value.slice(0,40))}catch(e){eaSt('title','err')}}eaDone()})();
 if(sel.ref)(async()=>{try{await eaCall(A.c_refai);eaSt('ref','ok')}catch(e){eaSt('ref','err')}eaDone()})();
 if(!txt){eaTash();return}
 try{const r=await eaPolish(ta.value,sel,prot);
  if(r.text.trim()===ta.value.trim()){eaSt('text','ok','لم يحتج النص إلى تعديل');eaTash();return}
  EA.new=r.text;const d=spDiff(ta.value,r.text);eaSt('text','rev','بانتظار اعتمادك');
  $('#ea_rv').innerHTML=`<div class="earv"><div class="earvh"><b>ما تغيّر</b><span>${d.miss||d.add?`حُذف ${d.miss} وأُضيف ${d.add} من ${d.n} كلمة`:'تنسيق وترقيم'}</span></div>
   ${r.changes.length?`<ul class="eachg">${r.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}
   <div class="eadiff serif">${eaDiffHTML(ta.value,r.text)}</div>
   <div class="earow"><button type="button" class="btn" data-act="ea_ok">✓ اعتمد</button><button type="button" class="btn g" data-act="ea_no">أبقِ نصي</button></div></div>`;
  const rv=$('#ea_rv .earv');if(rv)rv.scrollIntoView({block:'nearest',behavior:'smooth'})}
 catch(e){eaSt('text','err',String(e.message||e).slice(0,90));eaTash()}}
function eaMount(){if(!S.aiOn)return;const ta=$('#c_text'),cb=document.querySelector('#sheet [data-act="c_ai"]');if(!ta||!cb||$('#ea_btn'))return;
 ['#c_tashw','#sheet .spedrow','#sheet [data-act="c_refai"]'].forEach(s=>{const e=document.querySelector(s);if(e)e.style.display='none'});
 EA={busy:false,tl:'partial',lock:eaLocked(editId)};
 cb.insertAdjacentHTML('beforebegin',`<button type="button" class="btn ai w eabtn" id="ea_btn" data-act="ea_open" aria-expanded="false">✨ المساعد الذكي<span id="ea_lk"${EA.lock?'':' hidden'}> · 🔒 نص محمي</span> <small>تدقيق · تنقيح · تنسيق · عنوان · تصنيف · تشكيل · توثيق</small></button><div id="ea_p" class="eap" hidden></div>`);
 cb.style.display='none'}
{const _sv=saveCapture;saveCapture=function(){const was=editId,n0=S.items.length,lk=!!EA.lock,had=eaLocked(was);const r=_sv.apply(this,arguments);
 try{const id=was||(S.items.length>n0?S.items[S.items.length-1].id:null);if(id&&lk!==eaLocked(id)){const L=(PREFS.lockIds||[]).filter(x=>x!==id);if(lk)L.push(id);PREFS.lockIds=L;prefsSave()}}catch(e){}return r}}
{const _sc=sheetCapture;sheetCapture=function(){const r=_sc.apply(this,arguments);try{eaMount()}catch(e){}return r}}
Object.assign(A,{
 ea_open:(d,el)=>{const p=$('#ea_p');if(!p)return;if(p.hidden){p.innerHTML=eaPanelHTML();p.hidden=false;el.setAttribute('aria-expanded','true')}else if(!EA.busy){p.hidden=true;el.setAttribute('aria-expanded','false')}},
 ea_tl:(d,el)=>{EA.tl=d.v;document.querySelectorAll('#ea_tl button').forEach(b=>b.classList.toggle('on',b===el));const c=$('#ea_tash');if(c)c.checked=true},
 ea_run:()=>eaRun(),
 ea_lock:(d,el)=>{if(EA.busy){el.checked=!!EA.lock;return}EA.lock=!!el.checked;const b=$('#ea_lk');if(b)b.hidden=!EA.lock;const p=$('#ea_p');if(p){p.innerHTML=eaPanelHTML()}toast(EA.lock?'🔒 صار النص محمياً من التغيير':'رُفعت الحماية عن النص')},
 ea_ok:()=>{const ta=$('#c_text');if(!ta||EA.new==null)return;ta.value=EA.new;ta.dispatchEvent(new Event('input'));EA.new=null;$('#ea_rv').innerHTML='';eaSt('text','ok','اعتُمد');toast('اعتُمد التعديل ✓');eaTash()},
 ea_no:()=>{EA.new=null;$('#ea_rv').innerHTML='';eaSt('text','skip','أبقيت نصك');eaTash()},
 ea_undo:(d,el,e)=>{if(e)e.preventDefault();const s=EA.snap;if(!s)return;const ta=$('#c_text');ta.value=s.t;ta.dispatchEvent(new Event('input'));$('#c_title').value=s.h;EA.snap=null;const u=document.querySelector('#ea_st .eaun');if(u)u.textContent='أُعيد النص والعنوان كما كانا. التصنيف يبقى؛ عدّله من خاناته إن شئت.';toast('رجعت البطاقة كما كانت')}
});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='ea_lock')A.ea_lock({},e.target)});
