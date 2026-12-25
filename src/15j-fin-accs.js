/* 2.64: صفحة الحسابات (طلب يحيى 26 ديسمبر 2026): مجموعات «الحسابات البنكية» و«بطاقات الائتمان» و«التمويل»،
   وشرائح عرض: الكل · الحسابات · البطاقات · التمويل. على البطاقة شبكتها (Visa أو Mastercard) نصاً لا شعاراً، ونوعها (ائتمان أو خصم مباشر) وفئتها،
   والبطاقة المغلقة للاستعمال تظهر «❄️ مجمّدة». وحُذف ذكر «لمن» من السطر لأن الحسابات كلها شخصية. */
const FIN_NET={visa:'VISA',mc:'Mastercard',amex:'AMEX'};
function finAccNet(a){if(a.net)return a.net;const s=(a.nick||'')+' '+(a.bn||'');return /visa|فيزا/i.test(s)?'visa':/master|ماستر/i.test(s)?'mc':/amex|american|أمريكان/i.test(s)?'amex':''}
const FIN_TIERS=['Classic','Gold','Platinum','Titanium','Signature','Infinite','World','World Elite'];
function finAccTier(a){if(a.tier)return a.tier;const s=(a.nick||'')+' '+(a.bn||'');const T=[...FIN_TIERS].reverse().find(t=>new RegExp(t,'i').test(s));return T||(/ذهب/.test(s)?'Gold':/بلاتين/.test(s)?'Platinum':'')}
const finAccHasCard=a=>a.t==='cc'||!!a.c4;
function finAccGrp(a){return a.t==='cc'?'cc':a.t==='fin'?'fin':'bank'}
const FIN_AGRP={bank:['🏦','الحسابات البنكية'],cc:['💳','بطاقات الائتمان'],fin:['🏛','التمويل والقروض']};
{const _h=finAccHTML;finAccHTML=function(){const e0=FIN.ent;FIN.ent='';try{return finAccHTMLg(_h())}finally{FIN.ent=e0}};
 function finAccHTMLg(html){const A0=finAccs();if(!A0.length)return html;
 const t=document.createElement('template');t.innerHTML=html;const L=t.content.querySelector('.facl');if(!L)return html;
 const f=FIN.accF||'',G=Object.keys(FIN_AGRP).filter(g=>A0.some(a=>finAccGrp(a)===g));
 const btn={};L.querySelectorAll('.fac[data-id]').forEach(b=>{const a=finAcc(b.dataset.id);if(!a)return;btn[a.id]=b;
  const sm=b.querySelector('.fact small');if(sm){sm.innerHTML=sm.innerHTML.replace(/ · [^·]*$/,a.ent!=='me'?' · '+finEnt(a.ent).e:'')}
  const net=finAccHasCard(a)?finAccNet(a):'',tier=finAccHasCard(a)?finAccTier(a):'',ice=a.noPay&&a.t==='cc';
  if(net||tier){const ft=b.querySelector('.fact');const kind=a.t==='cc'?'ائتمان':'خصم مباشر (Debit)';ft&&ft.insertAdjacentHTML('beforeend',`<span class="fnetl">${net?`<i class="fnet fnet-${net}" dir="ltr">${FIN_NET[net]}</i>`:''}<span>${kind}${tier?` · <bdi dir="ltr">${esc(tier)}</bdi>`:''}</span></span>`)}
  if(ice){b.classList.add('ffrz');const nm=b.querySelector('.fact b');if(nm){nm.textContent=nm.textContent.replace(/\s*\(?مغلقة للاستعمال\)?/,'');nm.insertAdjacentHTML('afterend','<span class="ffrzb">❄️ مجمّدة</span>')}}});
 const sec=g=>{const M=A0.filter(a=>finAccGrp(a)===g);if(!M.length)return '';return `${f?'':`<div class="sec"><span>${FIN_AGRP[g][0]} ${FIN_AGRP[g][1]} <small class="muted">(${M.length})</small></span></div>`}<div class="facl">${M.map(a=>btn[a.id]?btn[a.id].outerHTML:'').join('')}</div>`};
 const chips=G.length>1?`<div class="scroll faccf">${[['','الكل'],...G.map(g=>[g,FIN_AGRP[g][0]+' '+FIN_AGRP[g][1].replace('الحسابات البنكية','الحسابات').replace('بطاقات الائتمان','البطاقات').replace('التمويل والقروض','التمويل')])].map(([k,n])=>`<button type="button" class="chip ${f===k?'on':''}" data-act="facf" data-k="${k}">${n}</button>`).join('')}</div>`:'';
 L.outerHTML=chips+(f?sec(f):G.map(sec).join(''));
 return t.innerHTML}}
/* صفحة الحساب: شبكة البطاقة، و«مجمّدة» للبطاقة */
{const _a=sheetFinAcc;sheetFinAcc=function(id,bank){_a(id,bank);const t=$('#ac_t');if(!t)return;const a=id?finAcc(id):null,cur=a?finAccNet(a):'';
 const np=document.querySelector('#sheet [data-t=ac_np]');const pc=np&&np.parentNode;
 if(pc){pc.insertAdjacentHTML('afterend',`<div class="acnetw"><div class="sec"><span>شبكة البطاقة</span></div><div class="chips">${[['','—'],['visa','Visa'],['mc','Mastercard'],['amex','AMEX']].map(([k,n])=>`<button type="button" class="chip ${cur===k?'on':''}" data-act="chs" data-t="ac_net" data-v="${k}">${n}</button>`).join('')}</div><input type="hidden" id="ac_net" value="${cur}"><label class="l">الفئة</label><select id="ac_tier" class="f"><option value="">—</option>${FIN_TIERS.map(x=>`<option ${a&&finAccTier(a)===x?'selected':''}>${x}</option>`).join('')}</select></div>`)}
 const sync=()=>{const cc=t.value==='cc',hc=cc||!!((($('#ac_c4')||{}).value||'').replace(/\D/g,'')),w=$('.acnetw');if(w)w.hidden=!hc;const lb=document.querySelector('.acnetw .sec span');if(lb)lb.textContent=cc?'شبكة البطاقة وفئتها':'بطاقة الخصم (Debit): الشبكة والفئة';document.querySelectorAll('#sheet [data-t=ac_np]').forEach(b=>{if(b.dataset.v==='1')b.textContent=cc?'❄️ مجمّدة':'مغلق للاستعمال'})};
 t.addEventListener('change',sync);const c4=$('#ac_c4');c4&&c4.addEventListener('input',sync);sync()}}
Object.assign(A,{facf:d=>{FIN.accF=d.k||'';render()}});
