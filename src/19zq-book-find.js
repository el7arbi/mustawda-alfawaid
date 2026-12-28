/* ——— كتاب على جهاز آخر (سؤال يحيى، 28 ديسمبر 2026) ———
   ملف PDF يُحفظ على كل جهاز وحده. فإن لم يكن للكتاب ملف على هذا الجهاز ولا ربط بدرايف، يقترح التطبيق ملفه من درايف كله بعنوانه، ومعه بحث في درايف كله. */
const BKF={sug:[],q:'',busy:0};
const bkfW=t=>String(t||'').split(/\s[-–—]\s/)[0].replace(/[«»"'()،:.\\]/g,' ').split(/\s+/).filter(w=>w.length>2).slice(0,4);
async function bkfFind(t){const W=bkfW(t);if(!W.length)return [];const q=W.map(w=>"name contains '"+w+"'").join(' and ')+" and mimeType='application/pdf' and trashed=false";
 const r=await fetch('https://www.googleapis.com/drive/v3/files?pageSize=12&fields=files(id,name,size,parents,modifiedTime,webViewLink)&q='+encodeURIComponent(q),{headers:dh()});if(!r.ok)throw new Error('درايف '+r.status);return ((await r.json()).files||[]).map(f=>({id:f.id,name:f.name,size:+f.size||0,url:f.webViewLink||'',sec:'',isNew:false,ext:1}))}
const bkfRow=f=>`<button type="button" class="rpbr" data-act="rpb_pick" data-f="${esc(f.id)}"><span class="rpbi">📄</span><span class="rpbt"><b>${esc(String(f.name||'').replace(/\.pdf$/i,''))}</b><small>${esc(f.w||'من درايفك')}${f.size?' · '+rdMB(f.size):''}${f.c>1?' · '+lpCn(f.c,'نسخة','نسختان','نسخ','نسخة')+' متطابقة':''}</small></span></button>`;
function bkfHTML(){const q=RPB.q.trim(),L=BKF.sug;
 return `${L.length?`<div class="bkfs"><small>${BKF.q?'نتائج درايف كله':'قد يكون ملف كتابك'}</small>${L.map(bkfRow).join('')}</div>`:BKF.q&&!BKF.busy?'<div class="rpbe">لا ملف PDF بهذا الاسم في درايف</div>':''}${q&&q!==BKF.q?`<button type="button" class="btn g w bkfb" data-act="bkf_go">🔎 ابحث عن «${esc(q.slice(0,30))}» في درايف كله</button>`:''}`}
{const _l=rpbList;rpbList=function(){const h=_l.apply(this,arguments),b=bkfHTML();return BKF.sug.length&&/^<div class="rpbe">(لا كتب|لا نتائج)/.test(h)?b:b+h}}
{const _o=rpbOpen;rpbOpen=async function(id,cb){BKF.sug=[];BKF.q='';const r=await _o.apply(this,arguments);const b=!cb&&rdB(id);if(b&&!(b.src||{}).gid&&DRV.full){try{BKF.sug=await bkfFind(b.t)}catch(e){}const l=$('#rpb_l');if(l&&BKF.sug.length)l.innerHTML=rpbList()}return r}}
{const _k=A.rpb_pick;A.rpb_pick=function(d){const f=BKF.sug.find(x=>x.id===d.f);if(f){RPB.files=RPB.files||[];if(!RPB.files.some(x=>x.id===f.id))RPB.files.push(f)}return _k.apply(this,arguments)}}
A.bkf_go=async()=>{BKF.q=RPB.q.trim();BKF.busy=1;try{BKF.sug=await bkfFind(BKF.q)}catch(e){toast('تعذّر البحث: '+(e.message||e))}BKF.busy=0;const l=$('#rpb_l');if(l)l.innerHTML=rpbList()};
{const _c=rdReaderCard;rdReaderCard=function(b){const h=_c.apply(this,arguments);try{const H=rdHas()[b.id]||{},s=b.src||{};if(H.pdf||s.gid||!(s.eb||b.cur||b.rpos))return h;
 return h.replace(/(<button class="btn g w rdadd"[^>]*data-k="pdf")/,`<div class="bkfn"><small>ملف الكتاب ليس على هذا الجهاز. نزّله من درايف مرة واحدة، ويبقى موضعك وتظليلك كما هما.</small><button type="button" class="btn w" data-act="rd_gpick" data-id="${b.id}" data-k="pdf">🔎 ابحث عنه في درايف</button></div>$1`)}catch(e){return h}}}
