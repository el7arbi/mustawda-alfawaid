/* ——— 3.12: دفعات تابي سؤال واحد، والدولار يُحوَّل ———
   يدفع يحيى دفعات تابي كلها مرة واحدة بعد الراتب، فتُجمع التزاماتها («تابي: …») التي تحين في دورة الراتب نفسها في سؤال واحد من أول موعد فيها.
   «نعم» يسجّل سداد كل واحد منها، و«اختر» يعرضها منفردة لمن دفع بعضها. */
const FX_USD=3.6725;
const obAed=o=>finAed(+o.amount||0,o.cur);
function finAed(v,c){return c==='USD'&&finSet().cur==='AED'?Math.round(v*FX_USD*100)/100:v}
const obGrpK=o=>{const m=o&&o.kind==='loan'&&/^\s*(تابي|تمارا)\s*:/.exec(o.title||'');return m?m[1]:''};
const obGrpL=k=>{let b=0;try{b=+finCycEnd()}catch(e){}return finScope(FIN.ob).filter(o=>obGrpK(o)===k&&finDated(o)&&o.due<=b&&!obCov(o)).sort((x,y)=>x.due-y.due)};
const obGrpOpen=k=>FIN.grpO&&FIN.grpO.k===k&&Date.now()-FIN.grpO.t<6e5;
{const _a=finAskL;finAskL=function(snz){const L=_a.apply(this,arguments),z=snz===false?{}:finSnz(),td=new Date().toDateString(),R=[],sn={};
 L.forEach(o=>{const k=obGrpK(o);if(!k){R.push(o);return}if(sn[k])return;sn[k]=1;const G=obGrpL(k);if(G.length<2){R.push(o);return}
  if(obGrpOpen(k)){R.push(...G.filter(x=>z[x.id]!==td));return}
  const id='grp_'+(k==='تابي'?'tabby':'tamara');if(z[id]===td)return;
  R.push({id,grp:k,L:G.map(x=>x.id),title:'دفعات '+k,amount:Math.round(G.reduce((a,x)=>a+x.amount,0)*100)/100,cur:G[0].cur,ent:G[0].ent,cat:G[0].cat,kind:'loan',freq:'once',due:G[0].due,active:true,remind:0,meta:{acc:G[0].meta&&G[0].meta.acc}})});return R}}
{const _p=A.fn_ob_paid;A.fn_ob_paid=async function(d){const m=/^grp_(tabby|tamara)$/.exec(d.id||'');if(!m)return _p.apply(this,arguments);
 let n=0;for(const o of obGrpL(m[1]==='tabby'?'تابي':'تمارا'))if(await _p.call(this,{...d,id:o.id,q:1}))n++;return n}}
Object.assign(A,{fn_due_pick:d=>{FIN.grpO={k:d.k,t:Date.now()};sheetFinDue()}});
/* إشعار المجموعة من أول دفعة فيها وحده */
{const _p=pushFin;pushFin=function(out,C,now){const n0=out.length;_p.apply(this,arguments);const skip=new Set();try{['تابي','تمارا'].forEach(k=>{
  const S2=FIN.ob.filter(o=>obGrpK(o)===k&&finDated(o)).sort((a,b)=>a.due-b.due);if(S2.length>1)S2.slice(1).forEach(o=>{if(o.due-S2[0].due<31*DAY)skip.add(String(o.id))})})}catch(e){}
 for(let i=out.length-1;i>=n0;i--){const m=/^c:ob0?:([^:]+):/.exec(out[i].k||'');if(m&&skip.has(m[1]))out.splice(i,1)}}}
/* الدولار: تُحفظ الحركة بالدرهم، وأصلها في meta.fx، فتصح المجاميع كلها. وما سُجّل قبل ذلك يُحوَّل مرة واحدة */
{const _p=finPut;finPut=function(t,x){if(t==='fin_tx'&&x&&x.cur==='USD'&&finSet().cur==='AED'&&+x.amount>0){x.meta={...(x.meta||{}),fx:{c:'USD',a:+x.amount}};x.amount=finAed(+x.amount,'USD');x.cur='AED'}return _p.apply(this,arguments)}}
{const _l=finAfterLoad;finAfterLoad=function(){const L=FIN.tx.filter(x=>x.cur==='USD');if(L.length&&finSet().cur==='AED')L.forEach(x=>finPut('fin_tx',x));return _l.apply(this,arguments)}}
{const _t=finTxRow;finTxRow=function(x){const h=_t.apply(this,arguments),f=x.meta&&x.meta.fx;return f?h.replace('</small></span><b class="fta',` · <bdi>${f.a} ${f.c==='USD'?'دولاراً':esc(f.c)}</bdi></small></span><b class="fta`):h}}
