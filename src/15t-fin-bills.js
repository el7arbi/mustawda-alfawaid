/* ——— الفاتورة الصادرة في البريد (يحيى 29 ديسمبر 2026: «كل الفواتير الآن تأتي على بريد جيميل») ———
   رسالة الفاتورة ليست حركة، فكانت تُهمل أو تُحسب مصروفاً قبل دفعها. الآن تُربط بالتزامها: تُكتب قيمتها فيه، ويقال «وصلت فاتورتك».
   وفشل الدفع (مثل Stripe) كان الخادم يهمله قبل أن يراه التطبيق، فتُراجع الرسائل المهملة لآخر أسبوعين. */
const UB_ISS=[['e&',/etisalat|e&(?:amp;)?|\beand\b|اتصالات من/i,/e&|اتصالات/i],['دو',/\bdu\b|@du\.ae|شركة دو/i,/(^|\s)دو(\s|$)|\bdu\b/i],['طاقة',/taqa|addc|aadc|أبوظبي للتوزيع|العين للتوزيع/i,/(^|[\s«(])(ال)?طاقة(?=$|[\s»)،—-])|كهرباء|taqa|addc|aadc|للتوزيع/i]];
const UB_HEAD=t=>{const L=String(t||'').split('\n');return (L.find(x=>/^من:/.test(x))||'')+' '+(L.find(x=>/^الموضوع:/.test(x))||'')};
const UB_NOT=/verification|رمز التحقق|\bOTP\b|contact details|autopay|offer|عرض خاص|خصم \d/i;
const UB_PAID=/payment (received|successful|confirmation)|received your payment|thank you for your payment|تم (استلام|سداد|دفع)|شكرا?ً? (لسداد|لدفع)|إيصال/i;
function ubIssuer(text){const h=UB_HEAD(text);if(UB_NOT.test(h)||UB_PAID.test(h)||(UB_PAID.test(String(text||'').replace(/^(من|التاريخ|الموضوع):.*$/gm,'').trim().slice(0,160))&&!/amount due|due date|total due|المستحق|الاستحقاق/i.test(text)))return null;const b=UB_ISS.find(x=>x[1].test(h));return b&&/\bbill\b|invoice|statement|فاتور|كشف/i.test(h)?b:null}
const ubNum=s=>parseFloat(finDigits(s).replace(/,/g,''));
/* القيمة بجانب عبارتها فقط، ولا تُخمَّن */
function ubAmt(text){const t=finDigits(String(text||'')).replace(/<[^>]*>/g,' ').replace(/[|*]/g,' ').replace(/\s+/g,' ');
 for(const k of ['total amount due','amount due','total due','amount payable','total payable','bill amount','إجمالي المبلغ المستحق','الإجمالي المستحق','المبلغ المستحق','إجمالي المستحق','المبلغ الإجمالي','قيمة الفاتورة','مبلغ الفاتورة','total amount']){const i=t.toLowerCase().indexOf(k);if(i<0)continue;
  const m=t.slice(i+k.length,i+k.length+90).match(/(?:AED|د\.?إ\.?|درهم)\s*([0-9][0-9,]*(?:\.[0-9]+)?)|([0-9][0-9,]*(?:\.[0-9]+)?)\s*(?:AED|د\.?إ|درهم)|([0-9][0-9,]*\.[0-9]{2})/i);if(m){const v=ubNum(m[1]||m[2]||m[3]);if(v>0&&v<50000)return v}}return 0}
const ubDate=r=>(String(r.text||'').match(/التاريخ:\s*(20\d\d-\d\d-\d\d)/)||[])[1]||String(r.created||'').slice(0,10);
async function ubTake(r,to){const b=ubIssuer(r.text);if(!b)return false;const L=ubObs(b);if(!L.length)return false;
 const h=String(r.text||''),p=to?{o:to}:ubPick(h,L);if(p.ask){if(r.status==='billq')return false;await fmUpd(r.id,{status:'billq',note:'فاتورة '+b[0]+(p.ac?' '+ubDots(p.ac):'')+' · لأي التزام؟'});return true}
 const o=p.o,v=ubAmt(h),d=ubDate(r),l=obLastTx(o);if(o.meta&&o.meta.bill&&o.meta.bill.d>d){r.status='bill';await fmUpd(r.id,{status:'bill'});return true}
 const paid=l&&l.ts>new Date(d+'T00:00').getTime();
 if(!paid){const n={...o,amount:v||o.amount,meta:{...(o.meta||{}),bill:{a:v,d,id:r.id}}};if(await finPut('fin_ob',n))Object.assign(o,n)}
 r.status='bill';await fmUpd(r.id,{status:'bill',text:ubMask(h),note:'فاتورة '+ubNm(o)+(v?' · '+finFmt(v):' · لم تُذكر قيمتها في الرسالة')});return paid?true:o}
const obBill=o=>o&&o.meta&&o.meta.bill&&!(obLastTx(o)&&obLastTx(o).ts>new Date(o.meta.bill.d+'T00:00').getTime())?o.meta.bill:null;
{const _h=fmHandle;fmHandle=async function(row){const u=await ubTake(row).catch(()=>false);if(u){if(u!==true){FM.ub=(FM.ub||[]).concat(u)}return {nf:1}}return _h.apply(this,arguments)}}
/* الرسائل التي أُهملت: فاتورة صادرة أو فشل دفع */
async function ubSweep(){const since=new Date(Date.now()-14*DAY).toISOString();const {data,error}=await sb.from('fin_mail').select('id,text,created,status').eq('status','notfin').gte('created',since).order('id').limit(200);if(error||!data)return 0;
 const cur=Array.isArray(PREFS.finBill)?PREFS.finBill:[];let n=0,p=0;for(const r of data){if(FIN_BILL.test(r.text||'')){const b=finBillParse(r),k=b.name.toLowerCase(),o=cur.find(x=>x.name.toLowerCase()===k);if(o){if(b.date>o.date){o.date=b.date;o.amt=b.amt||o.amt;o.done=0}}else cur.unshift(b);await fmUpd(r.id,{status:'bill'});p++;n++}
  else{const u=await ubTake(r).catch(()=>false);if(u){n++;if(u!==true)FM.ub=(FM.ub||[]).concat(u)}}}if(p){PREFS.finBill=cur.slice(0,30);prefsSave()}return n}
{const _p=finInboxPull;finInboxPull=async function(){FM.ub=[];const r=await _p.apply(this,arguments);if(!VAULT.open||!cloud||!user)return r;try{const n=await ubSweep(),B=FM.ub||[];if(B.length)toast('🧾 وصلت فاتورة '+B.map(o=>o.title.replace(/^فاتورة\s*/,'').replace(/\s*\([^)]*\)/,'')+(o.meta.bill.a?' '+finFmt(o.meta.bill.a):'')).join('، '));if((n||B.length)&&S.tab==='fin')render()}catch(e){console.warn('ub',e)}return r}}
/* قيمة الفاتورة الواصلة تُملأ في نافذة الدفع */
{const _v=sheetFinVar;sheetFinVar=function(id,pre){const o=FIN.ob.find(x=>x.id===id),b=obBill(o);const r=_v.call(this,id,pre||(b&&b.a?{a:b.a}:undefined));if(b){const n=document.querySelector('#sheet .spnote');if(n)n.innerHTML=`📨 وصلت فاتورتك في البريد يوم ${esc(finDM(b.d))}${b.a?'، وقيمتها مكتوبة هنا. راجعها ثم سجّل الدفع.':'، ولم تُذكر قيمتها في الرسالة. اكتبها أو صوّر الفاتورة.'}`}return r}}
{const _r=obRow;obRow=function(o){let h=_r.apply(this,arguments);const b=obBill(o);if(o.meta&&o.meta.var&&!(+o.amount>0))h=h.replace(/<i>[^<]*<\/i>/,'<i>—</i>');return b?h.replace('</small></span><i>',` · 📨 وصلت الفاتورة</small></span><i>`):h}}
