/* v2.83: «حزمة الجسر» بين المعرفة والنمو الشخصي (اختيار يحيى أ، 26 ديسمبر).
   1) مراجعة اليوم والقراءة في الوارد الموحّد · 2) التعلّم يُسجَّل في محاسبة اليوم (عادتا المراجعة والتعلّم، وبطاقة «تعلّمك اليوم»)
   3) البرامج التعليمية تُربط بالأهداف · 4) مجال «علمي» في الخطة مرآة لإنجازك · 5) كوتش النمو وتقريره يريان قراءتك وتعلّمك.
   لا تُرسل اليوميات ولا المالية إلى الذكاء. */
const LH_RX={rev:/مراجع|استذكار|تذكّر|تذكر|بطاق|أنكي/,lp:/دور[ةه]|محاضر|بودكاست|درس|تعلّم|تعلم|برنامج/};
function lhHab(k){try{const G=grSt(),id=((G.cfg||{}).lhab||{})[k];if(id==='none')return null;const rd=typeof rdHab==='function'?rdHab():null;return (id&&G.habits.find(h=>h.id===id&&!h.arch))||G.habits.find(h=>!h.arch&&(!rd||h.id!==rd.id)&&LH_RX[k].test(h.t||''))||null}catch(e){return null}}
function lhToday(){const T=sod(),o={rd:0,rv:0,ep:0,wd:0,rvLeft:0};try{o.rd=rdDays()[rdDay()]||0}catch(e){}try{o.rv=srsStats().today}catch(e){}try{o.rvLeft=rvuParts().n}catch(e){}
 try{lpProgs().forEach(p=>lpEps(p).forEach(e=>{if(e.st==='done'&&+e.dt>=T)o.ep++}))}catch(e){}try{o.wd=auLogSum(T,T+DAY).w}catch(e){}return o}
const lpComplete=p=>{const E=lpEps(p);return E.length>0&&lpDone(p)>=E.length};
/* المزامنة: تُسجَّل العادتان، وتُضاف خطوة «أكملت» إلى هدف البرنامج */
function lhSync(){try{if(!PREFS.grow)return;const G=grSt(),now=Date.now(),on=new Set(grHabOn(now).map(h=>h.id)),L=grLog(grD()),T=lhToday();let ch=false;
  const mark=(k,ok)=>{const h=lhHab(k);if(h&&ok&&on.has(h.id)&&L.h[h.id]!==1&&L.h[h.id]!==-1){L.h[h.id]=1;ch=true}};
  mark('rev',T.rv>0&&T.rvLeft===0);mark('lp',T.ep>0);
  lpProgs().forEach(p=>{const gid=p.lp&&p.lp.goal;if(!gid||!lpComplete(p))return;const g=G.goals.find(x=>x.id===gid);if(!g)return;g.steps=g.steps||[];const t='🎓 أكملت: '+(p.title||'برنامجاً');if(!g.steps.some(x=>x.t===t)){g.steps.push({t,done:true});ch=true}});
  if(ch)grSave()}catch(e){}}

/* 1) الوارد الموحّد */
{const _m=ibxMoreRows;ibxMoreRows=function(){const R=_m.apply(this,arguments);try{const P=rvuParts();if(P.n)R.push({cat:'lib',pri:2,ic:'📋',lab:'مراجعة اليوم: '+[P.fw&&P.fw+' فائدة',P.cd&&P.cd+' بطاقة',P.mz.length&&P.mz.length+' تسميع'].filter(Boolean).join('، '),v:P.n,act:'rvu_all',k:''})}catch(e){}
 try{const Rd=rdSt(),cur=Rd.b.filter(b=>b.st==='now');if(cur.length){const today=rdDays()[rdDay()]||0,dm=+Rd.cfg.dmin||30,L=Rd.s.filter(s=>cur.some(b=>b.id===s.b)),last=L.length?Math.max(...L.map(s=>s.d)):0,gap=last?Math.floor((Date.now()-last)/DAY):-1,h=new Date().getHours();
  if(gap>=2)R.push({cat:'lib',pri:3,ic:'📖',lab:'لم تقرأ منذ '+gap+' أيام · «'+String(cur[0].t).slice(0,26)+'»',v:null,act:'rd_go2',k:''});
  else if(today<dm&&h>=16)R.push({cat:'lib',pri:4,ic:'📖',lab:'هدف القراءة اليوم: '+today+' من '+dm+' دقيقة',v:null,act:'rd_go2',k:''})}}catch(e){}
 return R}}

/* 2) محاسبة اليوم: بطاقة «تعلّمك اليوم» في لوحة النمو */
function lhCard(){const T=lhToday(),rh=typeof rdHab==='function'?rdHab():null,hv=lhHab('rev'),hl=lhHab('lp');
 const tile=(e,n,l,act,ex)=>`<button type="button" class="lhtl ${n?'on':''}" data-act="${act}"${ex||''}><b>${e} ${n}</b><small>${l}</small></button>`;
 const links=[[rh,'📖','القراءة'],[hv,'🔁','المراجعة'],[hl,'🎓','التعلّم']].map(([h,e,n])=>h?`<span class="lhlk">${e} «${esc(String(h.t).slice(0,20))}» ${n==='المراجعة'?'تُسجَّل حين تنهي مراجعة اليوم':n==='التعلّم'?'تُسجَّل حين تُتم حلقة':'تُسجَّل مع جلسة القراءة'}</span>`:'').join('');
 return `<div class="card lhc"><div class="lhh"><b>📚 تعلّمك اليوم</b><a data-act="tab" data-t="learn">التعلّم الذاتي ›</a></div>
 <div class="lhtls">${tile('📖',T.rd,'دقيقة قراءة','rd_go2')}${tile('🔁',T.rv,T.rvLeft?'مراجعة · بقي '+T.rvLeft:'مراجعة · أنجزتها','tab',' data-t="review"')}${tile('🎓',T.ep,'حلقة','ln_sec',' data-p="prog"')}${tile('✍️',T.wd,'كلمة كتبتها','tab',' data-t="studio"')}</div>
 ${links?`<div class="lhlks">${links}</div>`:`<small class="muted">سمِّ عادة فيها «مراجعة» أو «تعلّم» أو «قراءة»، فتُسجَّل وحدها من عملك في التعلّم الذاتي.</small>`}</div>`}
{const _g=vGrow;vGrow=function(){lhSync();const h=_g.apply(this,arguments);if(S.grSec)return h;try{return sdIns(h,lhCard())}catch(e){return h}}}
{const _r=vReview;vReview=function(){const h=_r.apply(this,arguments);lhSync();return h}}

/* 3) البرامج التعليمية والأهداف */
function lpGoalRow(p){let G=null;try{G=grSt()}catch(e){}if(!G)return '';const A1=(G.goals||[]).filter(g=>g.st!=='done'&&g.st!=='drop'),cur=p.lp.goal||'';
 return `<div class="card lpgoal"><label class="l">🎯 الهدف الذي يخدمه هذا البرنامج</label><select id="lp_goal" class="f" data-id="${p.id}"><option value="">— بلا هدف —</option>${A1.map(g=>`<option value="${g.id}" ${g.id===cur?'selected':''}>${esc(String(g.t).slice(0,60))}</option>`).join('')}${cur&&!A1.some(g=>g.id===cur)?`<option value="${cur}" selected>هدف منجز أو موقوف</option>`:''}</select>
 <small class="muted">${lpComplete(p)?'✓ أكملته، وأُضيف إلى خطوات الهدف':'حين تُتم حلقاته كلها تُضاف خطوة «أكملت» إلى الهدف وحدها'}</small></div>`}
{const _v=vLpSec;vLpSec=function(){lhSync();let h=_v.apply(this,arguments);try{if(S.lpId){const p=lpGet(S.lpId);if(p&&h.startsWith('<div class="sthd">')){const e=h.indexOf('</div>')+6;h=h.slice(0,e)+lpGoalRow(p)+h.slice(e)}}}catch(e){}return h}}
document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='lp_goal')return;const p=lpGet(t.dataset.id);if(!p)return;p.lp.goal=t.value||'';save();lhSync();toast(t.value?'✓ رُبط البرنامج بالهدف':'أُلغي الربط')});
{const _d=A.lp_done;A.lp_done=function(){const r=_d.apply(this,arguments);lhSync();return r}}

/* 4) مرآة مجال «علمي» في الخطة الشخصية */
function lhMirror(){const now=Date.now(),M=30*DAY,o={bk:0,rd:0,pc:0,ep:0,st:0,wd:0};try{o.bk=rdYear().length;const D=rdDays();Object.keys(D).forEach(k=>{if(Date.parse(k+'T12:00:00')>now-M)o.rd+=+D[k]||0})}catch(e){}
 try{const P=lpProgs();o.pc=P.filter(lpComplete).length;P.forEach(p=>lpEps(p).forEach(e=>{if(e.st==='done'&&+e.dt>now-M)o.ep++}))}catch(e){}try{o.st=srsStats().streak}catch(e){}try{o.wd=auLogSum(now-M,now+DAY).w}catch(e){}return o}
function lhMirrorCard(){const o=lhMirror(),c=(n,l,act,ex)=>`<button type="button" class="plmc" data-act="${act}"${ex||''}><b>${n}</b><small>${l}</small></button>`;
 return `<div class="card plmir"><div class="plmh"><b>📊 إنجازك العلمي فعلاً</b><small>من قراءاتك وبرامجك ومراجعتك وكتابتك</small></div><div class="plmg">
 ${c(o.bk,'كتاباً أنهيته هذه السنة','rd_go2')}${c(Math.round(o.rd/60*10)/10,'ساعة قراءة في 30 يوماً','rd_go2')}${c(o.pc,'برنامجاً أكملته','ln_sec',' data-p="prog"')}${c(o.ep,'حلقة في 30 يوماً','ln_sec',' data-p="prog"')}${c(o.st,'يوماً متتالياً في المراجعة','tab',' data-t="review"')}${c(o.wd,'كلمة كتبتها في 30 يوماً','tab',' data-t="studio"')}</div></div>`}
{const _a=plAreaCard;plAreaCard=function(a){const h=_a.apply(this,arguments);try{if(/علمي/.test(a)&&!plSkip(a))return h+lhMirrorCard()}catch(e){}return h}}

/* 5) كوتش النمو وتقريره يريان القراءة والتعلّم (بلا يوميات ولا مالية) */
function lhCtx(){const L=[];try{const R=rdSt(),cur=R.b.filter(b=>b.st==='now'),w=rdWeek(0);L.push('القراءة: يقرأ الآن '+(cur.length?cur.slice(0,3).map(b=>'«'+b.t+'» '+(b.pg?rdPct(b)+'%':'')).join('، '):'لا كتاب')+' · قرأ '+(w.min||0)+' دقيقة في 7 أيام · أنهى '+rdYear().length+' كتاباً هذه السنة');
  const last=R.s.length?Math.max(...R.s.map(s=>s.d)):0;if(cur.length&&last)L.push('آخر جلسة قراءة قبل '+Math.floor((Date.now()-last)/DAY)+' يوم')}catch(e){}
 try{const m=lhMirror(),T=lhToday();L.push('التعلّم: المراجعة المتتالية '+m.st+' يوماً، والمتبقي من مراجعة اليوم '+T.rvLeft+' · حلقات في 30 يوماً '+m.ep+' · برامج مكتملة '+m.pc+' · لم يكملها بعد '+(typeof lpIncomplete==='function'?lpIncomplete().length:0));
  L.push('الكتابة: '+m.wd+' كلمة في 30 يوماً')}catch(e){}return L.length?'\nالتعلّم الذاتي والقراءة:\n'+L.join('\n'):''}
{const _c=gcCtx;gcCtx=function(){const h=_c.apply(this,arguments);try{return h+lhCtx()}catch(e){return h}}}
{const _d=cmData;cmData=function(){const h=_d.apply(this,arguments);try{return typeof h==='string'?h+lhCtx():h}catch(e){return h}}}
