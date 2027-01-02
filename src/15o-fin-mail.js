/* 2.68 (الحزمة 1 من مراجعة المالية، اختيار يحيى «د»): ربط Gmail الموثوق.
   كل رسالة تصل تُحفظ في fin_mail بحالتها، ولا يُحذف شيء بصمت:
   new (لم تُقرأ) → parsed (قرأها الخادم أو التطبيق) → saved (حُفظت حركة) | dup (مطابقة لحركة مسجلة) | review (للمراجعة) | notfin (ليست مالية) | bill (مشكلة دفع) | ignored | error.
   ويقرأ الخادم الرسائل كل ساعة حين تستدعيه شيفرة Gmail؛ وإن لم يفعل قرأها التطبيق عند فتح المالية. */
const FM_ST={new:['⏳','لم تُقرأ بعد'],parsed:['📖','قُرئت'],saved:['✅','حُفظت حركة'],dup:['🔗','مطابقة لحركة مسجلة'],review:['📥','للمراجعة'],notfin:['📭','ليست حركة مالية'],bill:['🧾','فاتورة أو تنبيه دفع'],ignored:['🙈','تجاهلتها'],error:['❌','تعذّرت قراءتها']};
const FM={rows:[],busy:0};
const fmUpd=(id,p)=>sb.from('fin_mail').update(Object.assign({handled:new Date().toISOString()},p)).eq('id',id).then(()=>{const r=FM.rows.find(x=>x.id===id);if(r)Object.assign(r,p)}).catch(()=>{});
function fmTxMatch(it){const t=new Date(it.date+'T12:00').getTime();return FIN.tx.filter(x=>finKindEq(x,it.own?'tr':it.kind)&&Math.abs(finTxA(x)-it.amount)<0.011&&Math.abs(x.ts-t)<=2.5*864e5&&!(x.meta&&x.meta.mail)).sort((a,b)=>Math.abs(a.ts-t)-Math.abs(b.ts-t))[0]||null}
function fmKnown(nm){const F=finSet(),k=finKeyOf({note:nm});if(!k)return '';const lr=(F.learn||{})[k];if(lr)return lr;const x=FIN.tx.find(t=>t.kind==='out'&&finKeyOf(t)===k&&t.cat!=='أخرى');return x?x.cat:''}
async function fmHandle(row){const items=(row.items||[]).filter(it=>+it.amount>0);if(!items.length){await fmUpd(row.id,{status:'notfin'});return {nf:1}}
 const F=finSet();let sv=0,dp=0,rv=0;const txIds=[];
 for(const it of items){const m=fmTxMatch(it);
  if(m){m.meta={...(m.meta||{}),mail:row.id,bank:1};await finPut('fin_tx',m);dp++;continue}
  const nm=it.merchant||it.note||'',kc=it.kind==='out'?fmKnown(nm):'',ac=finAccMatch(it.card4);
  if(kc&&ac&&!it.unclear&&!it.own){const tx={id:finUid(),ts:new Date(it.date+'T12:00').getTime(),amount:+it.amount,cur:F.cur,kind:it.kind,cat:kc,ent:ac.ent||'me',note:nm,src:'mail',meta:{acc:ac.id,card4:it.card4,mail:row.id,...sbmMeta(it,kc,row.text)},created:Date.now()};if(await finPut('fin_tx',tx)){FIN.tx.unshift(tx);txIds.push(tx.id);sv++;continue}}
  const n0=FIN.rev.length;finRevAdd([it],'mail');for(let i=n0;i<FIN.rev.length;i++){FIN.rev[i].mid=row.id;sbmRow(FIN.rev[i],it,row.text);if(FIN.rev[i].dup){FIN.rev[i].dup=false;FIN.rev[i].on=true}}rv++}
 finRevKeep();await fmUpd(row.id,{status:rv?'review':sv?'saved':'dup',tx:txIds.length?txIds:null,note:[sv?'حُفظت '+sv:'',dp?'مطابقة '+dp:'',rv?'للمراجعة '+rv:''].filter(Boolean).join(' · ')});return {sv,dp,rv}}
/* يحل محل القراءة القديمة من fin_inbox */
finBillPull=async function(){};
finInboxPull=async function(){if(!VAULT.open||!cloud||!user||FM.busy)return;FM.busy=1;try{
 const {data,error}=await sb.from('fin_mail').select('*').in('status',['new','parsed']).order('id').limit(80);if(error)throw error;const L=data||[];
 const cur=Array.isArray(PREFS.finBill)?PREFS.finBill:[];let bill=0;
 for(const r of L.filter(r=>FIN_BILL.test(r.text||''))){const b=finBillParse(r),k=b.name.toLowerCase(),o=cur.find(x=>x.name.toLowerCase()===k);if(o){if(b.date>o.date){o.date=b.date;o.amt=b.amt||o.amt}o.done=0}else cur.unshift(b);await fmUpd(r.id,{status:'bill'});r.status='bill';bill++}
 if(bill){PREFS.finBill=cur.slice(0,30);prefsSave()}
 let read=0;for(const r of L.filter(r=>r.status==='new')){if(r.src!=='sms'&&r.src!=='quick'&&!FIN_MONEY.test(r.text||'')){await fmUpd(r.id,{status:'notfin'});r.status='notfin';continue}
  if(!S.aiOn||read>=10)continue;read++;try{const o=await aiJ('finx',{kind:'sms',text:r.text,cats:FIN_OUT.map(c=>c[0]),today:String(r.created||'').slice(0,10)||new Date().toISOString().slice(0,10)});r.items=o.items||[];r.status=r.items.length?'parsed':'notfin';await fmUpd(r.id,{items:r.items,status:r.status})}catch(e){}}
 let sv=0,rv=0,dp=0;for(const r of L.filter(r=>r.status==='parsed')){const o=await fmHandle(r);sv+=o.sv||0;rv+=o.rv||0;dp+=o.dp||0}
 const {count}=await sb.from('fin_mail').select('id',{count:'exact',head:true}).eq('status','new');FIN.inboxN=count||0;
 if(sv||rv)toast('📨 من بريدك: '+[sv?'حُفظت '+sv+' حركة':'',rv?rv+' للمراجعة':'',dp?dp+' مطابقة لحركات مسجلة':''].filter(Boolean).join('، '));
 if(S.tab==='fin')render()}catch(e){console.warn('fin mail',e)}FM.busy=0};
/* الحفظ والتجاهل في المراجعة يحدّثان حالة الرسالة */
{const _s=A.rv_save;A.rv_save=async function(){const L=FIN.rev.filter(r=>r.on&&r.mid).map(r=>r.mid);const r=await _s.apply(this,arguments);[...new Set(L)].forEach(id=>{if(!FIN.rev.some(x=>x.mid===id))fmUpd(id,{status:'saved'})});return r}}
{const _c=A.rv_clear;A.rv_clear=function(){const L=[...new Set(FIN.rev.filter(r=>r.mid).map(r=>r.mid))];const n=FIN.rev.length;_c.apply(this,arguments);if(!FIN.rev.length&&n)L.forEach(id=>fmUpd(id,{status:'ignored'}))}}
/* صفحة «البريد المالي»: كل ما وصل، بحالته وسببه */
async function sheetFinMail(f){if(f===undefined)f=FM.f||'';FM.f=f;
 if(!FM.loadedAt||Date.now()-FM.loadedAt>15000){const {data}=await sb.from('fin_mail').select('id,created,src,text,status,note,items').order('id',{ascending:false}).limit(120);FM.rows=data||[];FM.loadedAt=Date.now()}
 const R=FM.rows,cnt=k=>R.filter(r=>r.status===k).length,wk=Date.now()-7*864e5,W=R.filter(r=>new Date(r.created).getTime()>=wk);
 const G=[['','الكل',R.length],['review','📥 للمراجعة',cnt('review')],['saved','✅ حُفظت',cnt('saved')],['dup','🔗 مطابقة',cnt('dup')],['notfin','📭 ليست مالية',cnt('notfin')],['new','⏳ لم تُقرأ',cnt('new')+cnt('parsed')]].filter(g=>g[0]===''||g[2]);
 const L=R.filter(r=>!f||r.status===f||(f==='new'&&r.status==='parsed'));
 const line=t=>{const a=String(t||'').split('\n').map(s=>s.trim()).filter(Boolean);const fr=(a.find(s=>/^من:/.test(s))||'').replace(/^من:\s*/,'').replace(/<.*?>/g,'').trim();const sub=(a.find(s=>/^(الموضوع|Subject):/i.test(s))||'').replace(/^(الموضوع|Subject):\s*/i,'');const body=a.filter(s=>!/^(من|التاريخ|الموضوع|Subject|Date|From):/i.test(s)).join(' ');return [fr||'رسالة',(sub||body).slice(0,90)]};
 openSheet(`<div class="hd"><h2>📨 البريد المالي</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="fmsum" aria-label="هذا الأسبوع"><div><b>${W.length}</b><small>وصلت</small></div><div><b>${W.filter(r=>r.status==='saved'||r.status==='dup').length}</b><small>سُجّلت</small></div><div class="${W.some(r=>r.status==='review')?'hot':''}"><b>${W.filter(r=>r.status==='review').length}</b><small>تنتظرك</small></div><span class="fmwk">آخر 7 أيام</span></div>
 <div class="chips">${G.map(([k,l,n])=>`<button type="button" class="chip ${f===k?'on':''}" data-act="fm_f" data-f="${k}">${l} ${n}</button>`).join('')}</div>
 ${L.length?`<div class="card fml">${L.map(r=>{const [a,b]=line(r.text),st=FM_ST[r.status]||FM_ST.new;return `<button type="button" class="fmr ${r.status}" data-act="fm_one" data-id="${r.id}"><span class="fmi">${st[0]}</span><span class="fmt"><b>${esc(a)}</b><small>${esc(b)}</small><small class="fms">${st[1]}${r.note?' · '+esc(r.note):''} · ${ntAgo(new Date(r.created).getTime())}</small></span></button>`}).join('')}</div>`:'<div class="emp" style="padding:24px 10px"><div class="emi">📨</div><b>لا رسائل هنا</b></div>'}
 <p class="spnote">تصل الرسائل من شيفرة Gmail في حسابك ومن اختصار الرسائل النصية، وتبقى هنا بحالتها حتى تعرف ما جرى لكل واحدة. والرسالة المطابقة لحركة سجلتها تُربط بها تأكيداً من البنك ولا تُكرَّر.</p>`)}
function sheetFinMailOne(id){const r=FM.rows.find(x=>x.id===id);if(!r)return;const st=FM_ST[r.status]||FM_ST.new,it=(r.items||[]).filter(x=>+x.amount>0);
 openSheet(`<div class="hd"><button class="ib" data-act="fm_back" aria-label="رجوع">${ic('chev')}</button><h2>${st[0]} ${st[1]}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${it.length?`<div class="card"><b>ما قرأه التطبيق</b>${it.map(x=>`<div class="kv"><span>${esc(x.merchant||x.note||x.cat||'حركة')} <small class="muted">${esc(x.date||'')}${x.card4?' · ••'+esc(x.card4):''}</small></span><b>${finAmt(+x.amount,x.kind)}</b></div>`).join('')}</div>`:''}
 <div class="card"><b>نص الرسالة</b><pre class="fmpre" dir="auto">${esc(String(r.text||'').slice(0,2500))}</pre></div>
 ${ntActs([{k:'pr',a:'fm_mk',d:`data-id="${id}"`,i:ic('plus'),l:'اجعلها حركة'},{a:'fm_re',d:`data-id="${id}"`,i:ic('spark'),l:'أعد قراءتها'},{a:'fm_ig',d:`data-id="${id}"`,i:ic('x'),l:'تجاهلها'}])}`)}
let FM_PEND=0;
Object.assign(A,{
 fm_open:()=>{FM.loadedAt=0;sheetFinMail('')},
 fm_f:d=>sheetFinMail(d.f||''),
 fm_one:d=>sheetFinMailOne(+d.id),
 fm_back:()=>sheetFinMail(),
 fm_ig:async d=>{await fmUpd(+d.id,{status:'ignored'});sheetFinMail()},
 fm_re:async d=>{await fmUpd(+d.id,{status:'new',items:null,note:null});FM.loadedAt=0;closeSheet();toast('تُقرأ الآن…');await finInboxPull();sheetFinMail()},
 fm_mk:d=>{const r=FM.rows.find(x=>x.id===+d.id),it=r&&(r.items||[]).find(x=>+x.amount>0);FM_PEND=+d.id;sheetFinAdd(it&&it.kind!=='in'?(fmKnown(it.merchant||'')||it.cat||'أخرى'):it?'دخل إضافي':'أخرى',it&&it.kind==='in'?'in':'out',it?{amount:it.amount,note:it.merchant||it.note||'',date:it.date,it,txt:r.text}:{})}});
{const _f=A.fa_save;A.fa_save=async function(){const id=FM_PEND;FM_PEND=0;const n=FIN.tx.length,r=await _f.apply(this,arguments);if(id&&FIN.tx.length>n)fmUpd(id,{status:'saved',tx:[FIN.tx[0].id]});return r}}
{const _c=closeSheet;closeSheet=function(){FM_PEND=0;return _c.apply(this,arguments)}}
/* المداخل: بطاقة الربط الآلي، وبطاقة المراجعة */
{const _l=finLinkCard;finLinkCard=function(){const h=_l.apply(this,arguments);if(!h)return h;return h.replace(/<\/div>\s*$/,`<button type="button" class="btn g w fmbtn" data-act="fm_open">📨 ما وصل من البريد</button></div>`)}}
{const _r=finRevHTML;finRevHTML=function(){const h=_r.apply(this,arguments);if(!h)return h;return h.replace('<small>من رسائلك أو بريدك أو الكشف. المكرر يُستبعد تلقائياً.</small>','<small>من رسائلك أو بريدك أو الكشف. <a data-act="fm_open">📨 كل ما وصل من البريد</a></small>')}}
