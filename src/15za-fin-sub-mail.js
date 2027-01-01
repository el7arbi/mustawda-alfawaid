/* ——— 3.37: الاشتراك والنوع من نص الرسالة، وقائمة اشتراكات مختصرة (طلب يحيى 1 يناير 2027) ———
   إيصال Apple فيه «iCloud+ 2TB»، وكان التطبيق يعرض المبلغ ويسأل: أي اشتراك؟ والسعر وحده لا يكفي (iCloud+ وCanva بالسعر نفسه)، فالاسم أولاً ثم السعر.
   sbmFind: اسم الجهة، ثم وصف الحركة، ثم أول الرسالة. ولا يُختار بالسعر وحده أبداً. */
function sbmFind(amt,T){for(const t of T.filter(Boolean)){const P=subFind(t),E=P.filter(m=>Math.abs(m.p-amt)<=(m.c==='USD'?Math.max(1,m.p*.03):.06)),m=E.length===1?E[0]:!E.length&&P.length===1?P[0]:null;if(m)return [{n:m.n,ob:m.ob}];if(P.length)continue;
  const K=new Set(subTok(t)),G=SUB_T.flatMap(x=>x[3]).filter(n=>{const k=subTok(n).filter(w=>!['apple','google','microsoft','amazon'].includes(w));return k.length&&k.every(w=>K.has(w))});if(G.length===1)return [{n:G[0]}]}return null}
const sbmT=(it,text)=>[it.merchant,(it.merchant||'')+' '+(it.note||''),String(text||'').replace(/https?:\/\/\S+/g,' ').slice(0,700)];
/* نوع المصروف من كلمات الرسالة: «فندق» و«تأمين» وما شابههما، بشرط أن يظهر نوع واحد */
function sbmTy(cat,it){const t=' '+((it.merchant||'')+' '+(it.note||'')).replace(/[أإآ]/g,'ا')+' ',L=(FIN_TY[cat]||[]).filter(x=>new RegExp('[^\\u0621-\\u064A](?:و?ال|[وب]|بال|لل)?'+x.replace(/[أإآ]/g,'ا').replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[^\\u0621-\\u064A]').test(t));return L.length===1?L:null}
function sbmMeta(it,cat,text){const o={};if(it.kind==='in')return o;if(cat===SUB_CAT){const L=sbmFind(+it.amount,sbmT(it,text));if(L)o.subs=L}else{const t=sbmTy(cat,it);if(t)o.ty=t}return o}
function sbmRow(r,it,text){if(!r||r.kind==='in'||r.own)return;const L=(r.cat===SUB_CAT||it.cat===SUB_CAT||r.cat==='أخرى')&&sbmFind(+it.amount,sbmT(it,r.cat===SUB_CAT||it.cat===SUB_CAT?text:''));if(L&&(L[0].ob||r.cat===SUB_CAT)){r.cat=SUB_CAT;r.sb={L,t:'',au:1};r.unk=false}else{const t=sbmTy(r.cat,it);if(t)r.ty=t}}
/* خصم البنك لا يُربط باشتراك لأن المبلغ قريب منه فقط: رُبط «Noqodi» بمبلغ 40 باشتراك iCloud+ وسعره 39.99 */
function sbmOk(y,o,v){if(!o||o.kind!=='sub')return true;const S=((y.meta&&y.meta.subs)||[]).filter(s=>s.ob);if(S.length)return S.some(s=>s.ob===o.id);const P=subFind(y.note);if(P.length)return P.some(m=>m.ob===o.id);
 if(Math.abs(finTxA(y)-v)>.06||!(y.cat===SUB_CAT||/apple|itunes|google|microsoft|paypal|stripe/i.test(y.note||'')))return false;return subMine().filter(m=>Math.abs(m.p-v)<.06).length===1}
/* ——— القائمة المختصرة: المختار وحده ظاهر، والبقية في قائمة منسدلة بمجموعاتها ——— */
subBox=function(eid){const e=subGet(eid),amt=subAmt(eid),M=subMine(),sum=subSum(e),known=e.L.some(x=>x.ob),unk=e.L.some(x=>!x.ob),on=x=>e.L.some(y=>x.ob?y.ob===x.ob:!y.ob&&y.n===x.n),low=M.map(m=>m.n.toLowerCase()).join(' | '),G=e.L.length?null:subGuess(amt),pr=x=>{const m=M.find(y=>y.ob===x.ob);return m?m.p:0};
 const op=(x,p)=>on(x)?'':`<option value="${x.ob?'ob:'+esc(x.ob):'n:'+esc(x.n)}" ${subFits(e,p,amt)?'':'disabled'}>${esc(x.n)}${p?' · '+p:''}</option>`;
 return `<div class="who subbox" data-eid="${eid}"><div class="whoh"><small>🔁 الاشتراك ${e.au&&e.L.length?'<i>من نص الرسالة</i>':''}</small></div>
 ${e.L.length?`<div class="chips subon">${e.L.map(x=>`<button type="button" class="chip on" data-act="sub_tg" data-eid="${eid}" data-n="${esc(x.n)}" data-ob="${x.ob||''}" aria-label="أزل ${esc(x.n)}">${esc(x.n)}${pr(x)?` <b><bdi dir="ltr">${pr(x)}</bdi></b>`:''} ✕</button>`).join('')}</div>`:''}
 ${G?`<button type="button" class="btn g subg" data-act="sub_g" data-eid="${eid}">✓ المبلغ يطابق: ${G.map(x=>esc(x.n)).join(' + ')}</button>`:''}
 <select class="f subsel" data-eid="${eid}" aria-label="اختر الاشتراك"><option value="">${e.L.length?'＋ أضف آخر':'اختر الاشتراك…'}</option>${M.length?`<optgroup label="اشتراكاتي المسجّلة">${M.map(m=>op(m,m.p)).join('')}</optgroup>`:''}${SUB_T.map(([k,i,t,L])=>`<optgroup label="${i} ${t}">${L.filter(n=>!low.includes(n.toLowerCase())).map(n=>op({n},0)).join('')}</optgroup>`).join('')}<option value="new">＋ اسم آخر…</option></select>
 ${e.L.length&&amt&&known&&Math.abs(amt-sum)>.05?`<div class="subs ${sum>amt*1.01+.05?'bad':''}">المختار <b>${finFmt(sum)}</b> من <b>${finFmt(amt)}</b>${sum>amt*1.01+.05?' · أكثر من المبلغ':` · ${unk?'والباقي لما اخترته بلا سعر مسجّل':'بقي '+finFmt(Math.round((amt-sum)*100)/100)}`}</div>`:''}</div>`};
document.addEventListener('change',ev=>{const s=ev.target;if(!s||!s.classList)return;
 if(s.classList.contains('subsel')){const v=s.value,eid=s.dataset.eid;if(!v)return;{const f=document.activeElement;if(f&&f.tagName==='INPUT')f.blur()}subGet(eid).au=0;if(v==='new')A.sub_new({eid});else if(v.startsWith('ob:')){const m=subMine().find(x=>x.ob===v.slice(3));if(m)A.sub_tg({eid,n:m.n,ob:m.ob})}else A.sub_tg({eid,n:v.slice(2),ob:''});return}
 /* المراجعة: تغيير البند يُظهر قائمة الاشتراك أو يخفيها */
 if(s.classList.contains('frs')){const r=FIN.rev.find(x=>x.rid===s.dataset.id);if(!r)return;const o=r.cat;r.cat=s.value.replace(/^\S+\s/,'');if(o!==r.cat&&(o===SUB_CAT||r.cat===SUB_CAT)){if(r.cat===SUB_CAT&&!(r.sb&&r.sb.L.length)){const L=sbmFind(+r.amount,[r.note]);if(L)r.sb={L,t:'',au:1}}render()}}});
{const _d=subDraw;subDraw=function(eid){_d(eid);const o=document.querySelector(`#app .subbox[data-eid="${eid}"]`);if(o){o.outerHTML=subBox(eid);finRevKeep()}}}
/* بطاقة المراجعة: الاشتراك تحت حركته */
{const _h=finRevHTML;finRevHTML=function(){let h=_h.apply(this,arguments);FIN.rev.forEach(r=>{if(r.kind==='in'||r.own||r.dis)return;const a=h.indexOf(`<select class="frs" data-id="${r.rid}"`);if(a<0)return;const b=h.indexOf('</select>',a)+9;
 if(r.cat===SUB_CAT)h=h.slice(0,b)+subBox(r.rid)+h.slice(b);else if(r.ty&&r.ty.length)h=h.slice(0,b)+`<small class="sbty">النوع: ${r.ty.map(esc).join('، ')} · من نص الرسالة</small>`+h.slice(b)});return h}}
/* «اجعلها حركة» من البريد: النموذج يصل ومعه الاشتراك أو النوع */
{const _s=sheetFinAdd;sheetFinAdd=function(cat,kind,pre){const r=_s.apply(this,arguments),it=pre&&pre.it;if(!it||kind==='in')return r;const m=sbmMeta(it,cat,pre.txt);
 if(m.subs){SUB_ST.fa={L:m.subs,t:'',au:1};subDraw('fa')}if(m.ty){TY_ST.fa=m.ty.slice();const b=document.querySelector('#sheet .tybox');if(b)b.outerHTML=tyBox('fa',cat)}return r}}
