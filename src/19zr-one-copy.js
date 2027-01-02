/* ——— نسخة واحدة لكل كتاب (طلب يحيى واختياره أ، 28 ديسمبر 2026) ———
   مكان الكتب واحد: «مكتبة يحيى الحربي الإلكترونية ← مكتبة الكتب ← القسم»، والاسم «العنوان - المؤلف». و«📥 وارد الكتب» داخل المكتبة (طلب يحيى): يوضع فيه الجديد، ثم يُنقل إلى قسمه.
   التطابق ببصمة المحتوى (md5) لا بالاسم. ولا يُحذف شيء إلا بضغطة من يحيى بعد أن يرى القائمة، ويذهب إلى سلة درايف (30 يوماً).
   لا يُمس: مجلد الكندل، ومكتبة التشريعات (استثناء يحيى)، والدورات بملفاتها، وما في «مشاريعي في كلود» (إلا مجلدات الكتب والمصادر فيها)، وما ارتبط بفائدة أو مشروع في التطبيق. وما يُحذف من مجلد مشروع يُترك مكانه اختصار للنسخة الباقية (قرار يحيى أ)، والسائب وحده (DUP_LOOSE) يُحذف بلا اختصار. كل هذا بإذن درايف الكامل، وبدونه تبقى الطريقة السابقة. */
const EL_N='مكتبة يحيى الحربي الإلكترونية',EL={t:0,D:{},F:[],lib:'',books:'',inbox:'',vin:'',vin2:'',rep:'',root:'',p:null};
const EL_BKN=/^(\d+\s*[-.·]?\s*)?الكتب الإلكترونية$/,EL_MDN=/^(\d+\s*[-.·]?\s*)?الدورات والوسائط$/;
const EL_PROT=[[/لا ت[\u064B-\u0652]*ح[\u064B-\u0652]*ذ[\u064B-\u0652]*ف/,'مجلد لا يُحذف'],[/كندل|kind(le|el)/i,'مجلد الكندل'],[/مكتبة التشريعات/,'مكتبة التشريعات'],[/^(\d+\s*)?(مشاريعي في كلود|إنتاجي ومشاريعي|.*المشاريع والإنتاج.*)$/,'مشاريعي في كلود'],[/^\d{1,2}98 الدورات/,'الدورات'],[EL_MDN,'الدورات'],[/^نسخة الملفات$/,'نسخة ملفات التطبيق']];
const elOn=()=>!!(DRV.full&&dReady());
async function elGet(q,fields,max){let L=[],tok='';for(let i=0;i<(max||12);i++){const r=await fetch('https://www.googleapis.com/drive/v3/files?pageSize=1000&fields='+encodeURIComponent('nextPageToken,files('+fields+')')+'&q='+encodeURIComponent(q)+(tok?'&pageToken='+encodeURIComponent(tok):''),{headers:dh()});if(!r.ok)throw new Error('درايف '+r.status);const j=await r.json();L=L.concat(j.files||[]);tok=j.nextPageToken;if(!tok)break}EL.cut=!!tok;return L}
/* مجلداته كلها وملفات PDF التي يملكها، تُقرأ مرة كل عشر دقائق */
async function elLoad(force){if(!force&&EL.t&&Date.now()-EL.t<6e5)return EL;if(EL.p)return EL.p;
 EL.p=(async()=>{const [D,F]=await Promise.all([elGet("mimeType='application/vnd.google-apps.folder' and trashed=false and 'me' in owners",'id,name,parents'),elGet("mimeType='application/pdf' and trashed=false and 'me' in owners",'id,name,size,parents,md5Checksum,sha256Checksum,createdTime,webViewLink')]);
  EL.D={};D.forEach(d=>{EL.D[d.id]={n:d.name,p:(d.parents||[])[0]||''}});const kid=(p,rx)=>(D.find(d=>(d.parents||[])[0]===p&&rx.test(d.name))||{}).id||'';
  EL.lib=(D.find(d=>d.name.replace(/^\d+\s*[-.·]?\s*/,'').trim()===EL_N)||{}).id||'';/* الكتب والدورات في مجلدين (فكرة يحيى، 30 ديسمبر، 3.20). يُعتمد مجلد الكتب متى صارت الأقسام فيه، وقبلها يبقى المكان السابق */{const nb=EL.lib&&kid(EL.lib,EL_BKN);EL.nw=nb&&kid(nb,/^0\d\d /)?1:0;EL.med=EL.lib&&kid(EL.lib,EL_MDN)||'';EL.books=EL.nw?nb:EL.lib?(kid(EL.lib,/^00\d /)&&!(nb&&!D.some(d=>(d.parents||[])[0]===EL.lib&&d.id!==nb&&d.id!==EL.med&&/^00\d /.test(d.name)))?EL.lib:kid(EL.lib,/مكتبة الكتب/)):''}EL.rep=localStorage.getItem('drive_books')||(PREFS.drv||{}).books||'';EL.inbox=EL.lib&&kid(EL.lib,/وارد الكتب|^📥\s*الوارد$/)||(EL.rep?kid(EL.rep,/وارد الكتب/):'');/* «📥 وارد الفيديو» (طلب يحيى، 2 يناير 2027): محطة استقبال وإعادة توزيع للمقاطع والدورات. ومعه «وارد الدورات» القديم إن بقي فيه شيء */EL.vin=EL.lib&&kid(EL.lib,/وارد (الفيديو|المقاطع)/)||'';EL.vin2=EL.med&&kid(EL.med,/^(\d+\s*)?(📥\s*)?وارد/)||'';
  EL.F=F.map(f=>({id:f.id,name:f.name||'',size:+f.size||0,md5:f.md5Checksum||'',sha:f.sha256Checksum||'',par:(f.parents||[])[0]||'',at:f.createdTime||'',url:f.webViewLink||''}));EL.t=Date.now();return EL})();
 try{return await EL.p}finally{EL.p=null}}
function elPath(id){const P=[];let k=id,i=0;while(k&&EL.D[k]&&i++<20){P.unshift({id:k,n:EL.D[k].n});k=EL.D[k].p}return P}
const elIn=(par,top)=>!!top&&elPath(par).some(x=>x.id===top);
/* داخل أقسام الكتب. وإن كانت الأقسام في واجهة المكتبة مباشرة، فالوارد والكندل والوسائط ليست منها */
const elSecN=n=>/^0\d\d /.test(n)&&!EL_BKN.test(n)&&!EL_MDN.test(n);
const elInB=par=>{if(!EL.books)return false;const P=elPath(par),i=P.findIndex(x=>x.id===EL.books);return i>=0&&(EL.books!==EL.lib&&!EL.nw||!!P[i+1]&&elSecN(P[i+1].n.trim()))};
const elVins=()=>[EL.vin,EL.vin2].filter(Boolean),elInV=par=>!!par&&elVins().some(v=>elIn(par,v));
/* ملفات الدورة داخل مجلدها في وارد الفيديو جزء منها */
const elProt=f=>{const P=elPath(f.par);const m=EL_PROT.find(([rx])=>P.some(x=>rx.test(x.n)));return m?m[1]:elInV(f.par)&&!elVins().includes(f.par)?'الدورات':''};
const elWhere=f=>{const P=elPath(f.par).map(x=>x.n);return P.length?P.slice(-2).join(' ← '):'أصل درايف'};
const elSecOf=f=>{const P=elPath(f.par),i=P.findIndex(x=>x.id===EL.books);return i>=0&&P[i+1]?P[i+1].n:''};
/* أقسام يحيى (28 ديسمبر): التاريخ والسيرة 010، والاقتصاد والسياسة 011، والإدارة وريادة الأعمال 012، والأدب واللغة 013، والعلوم والتقنية 014 */
const elCode=b=>{const t=String((b&&b.spec)||'')+' '+String((b&&b.sub)||'');if(/تاريخ|سيرة|سير وتراجم|تراجم/.test(t)&&!/قانون/.test(t))return '010';if(/اقتصاد|سياس/.test(t)&&!/سياسة شرعية|قانون/.test(t))return '011';if(!/قانون|شرع|فقه|قرآن|حديث/.test(t)){if(/إدارة|ريادة|أعمال|قيادة/.test(t))return '012';if(/لغة|لغوي|أدب|بلاغ|شعر|رواي/.test(t)&&!/آداب/.test(t))return '013';if(/تقني|ذكاء اصطناعي|الذكاء الاصطناعي|علوم طبيعية|حاسوب|برمج/.test(t))return '014'}return rdRepoSec(b).slice(0,3)};
const elSecId=b=>{const c=elCode(b);return c&&EL.books?Object.keys(EL.D).find(k=>EL.D[k].p===EL.books&&EL.D[k].n.trim().startsWith(c))||'':''};
/* مرتبطٌ بغير «قراءاتي»: فائدة أو مشروع أو مادة */
let EL_TX={t:0,s:''};
function elUsed(id){try{if(Date.now()-EL_TX.t>2e4)EL_TX={t:Date.now(),s:JSON.stringify(Object.assign({},PREFS,{rd:null}))+JSON.stringify(S.items)};return EL_TX.s.includes(id)}catch(e){return true}}
/* أي النسخ تبقى؟ ما في قسمه من المكتبة أولاً، ثم المرتبطة، ثم الأقدم */
const elRank=f=>(elInB(f.par)&&!elProt(f)?0:elUsed(f.id)?1:elProt(f)?2:3);
const elKeep=L=>L.slice().sort((a,b)=>elRank(a)-elRank(b)||(a.at<b.at?-1:1))[0];
const elSame=f=>f&&f.md5?EL.F.filter(x=>x.md5===f.md5&&x.size===f.size):f?[f]:[];
async function elPatch(id,q,body){const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id)+'?fields=id,name,parents'+(q||''),{method:'PATCH',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify(body||{})});return r.ok}
/* سجلات التطبيق في مجلده لا في واجهة المكتبة (3.07) */
async function elLogs(){try{return await dMkdir('سجلات المكتبة',await dFolder())}catch(e){return EL.lib}}
/* وضع الكتاب في مكانه واسمه: يعيد {id,moved,sec} */
async function elPlace(b,f){const sec=elSecId(b),nm=rdRepoName(b,0),inn=elInB(f.par);if(elProt(f)&&!inn)return {f,st:'prot'};if(!inn&&!sec)return {f,st:'nosec'};
 const mv=!inn,ren=f.name!==nm;if(!mv&&!ren)return {f,st:'ok'};const ok=await elPatch(f.id,mv?'&addParents='+sec+(f.par?'&removeParents='+f.par:''):'',ren?{name:nm}:{});if(!ok)return {f,st:'err'};if(mv)f.par=sec;f.name=nm;return {f,st:mv?'moved':'named'}}
/* بعد اختيار ملف لكتاب: يُربط بالنسخة الباقية، وتُوضع في قسمها باسمها، ثم تُعرض الزائدة */
{const _r=rdRepoFile;rdRepoFile=async function(id,fid){if(!elOn())return _r.apply(this,arguments);try{await elLoad();if(!EL.books)return _r.apply(this,arguments);const b=rdB(id);if(!b)return;let f=EL.F.find(x=>x.id===fid);
  if(!f){/* ملف مشترك من غيره، أو أُضيف بعد القراءة */const r=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?fields=id,name,size,parents,md5Checksum,sha256Checksum,ownedByMe,createdTime,webViewLink',{headers:dh()});if(!r.ok)return;const j=await r.json();
   f={id:j.id,name:j.name||'',size:+j.size||0,md5:j.md5Checksum||'',sha:j.sha256Checksum||'',par:(j.parents||[])[0]||'',at:j.createdTime||'',url:j.webViewLink||'',sh:j.ownedByMe===false};if(!f.sh)EL.F.push(f);
   if(f.sh&&!elSame(f).length){const sec=elSecId(b);if(!sec){toast('الملف مشترك من غيرك. اختر تخصص الكتاب لتُحفظ نسخته في مكتبتك');return}const c=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'/copy?fields=id,name,size,parents,md5Checksum,webViewLink',{method:'POST',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({name:rdRepoName(b,0),parents:[sec]})});if(!c.ok)return;const k=await c.json();f={id:k.id,name:k.name,size:+k.size||f.size,md5:k.md5Checksum||f.md5,sha:f.sha,par:sec,at:new Date().toISOString(),url:k.webViewLink||''};EL.F.push(f)}}
  const L=elSame(f).filter(x=>!x.sh),keep=elKeep(L.length?L:[f]),R=await elPlace(b,keep);if(b.src&&b.src.gid!==keep.id||keep.url){b.src=b.src||{};b.src.gid=keep.id;if(keep.url)b.src.pdf=keep.url;prefsSave()}
  if(R.st==='moved')toast('📁 صار في مكتبتك: '+elSecOf(keep)+'، باسم «'+keep.name.replace(/\.pdf$/i,'').slice(0,40)+'»');else if(R.st==='nosec')toast('اختر تخصص الكتاب من «عدّل»، ليُنقل ملفه إلى قسمه في مكتبتك');else if(R.st==='err')toast('تعذّر نقل الملف إلى مكتبتك، وبقي في مكانه');
  RPB.files=null;const X=L.filter(x=>x.id!==keep.id);if(X.length)setTimeout(()=>sheetDup([{k:keep,L:X}],b.t),700)}catch(e){toast('تعذّر ترتيب ملف الكتاب في درايف: '+(e.message||e))}}}
/* الرفع من الجهاز: إن كان الملف نفسه في درايف رُبط به ولم تُرفع نسخة ثانية */
const elSha=async bl=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await bl.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');
{const _u=rdRepoUp;rdRepoUp=async function(id,n,blob,quiet){if(n||!blob||!elOn()||rdRepoHas(rdB(id)||{},n))return _u.apply(this,arguments);try{await elLoad();if(EL.books){const C=EL.F.filter(f=>f.size===blob.size);if(C.length){const h=await elSha(blob),m=C.find(f=>f.sha===h);if(m){const b=rdB(id);b.src=b.src||{};b.src.gid=m.id;prefsSave();rdRepoQSet(rdRepoQ().filter(x=>!(x.id===id&&x.n===(n||0))));if(!quiet)toast('✓ الملف محفوظ في درايفك من قبل، فرُبط به ولم تُرفع نسخة ثانية');await rdRepoFile(id,m.id);render();return}}}}catch(e){}
  const r=await _u.apply(this,arguments);EL.t=0;return r}}
/* قسم الكتاب من المكتبة بدل المستودع. وما لا تخصص له يبقى في الوارد */
{const _s=dBooksSec;dBooksSec=async function(b){if(!elOn())return _s.apply(this,arguments);try{await elLoad()}catch(e){return _s.apply(this,arguments)}if(!EL.books)return _s.apply(this,arguments);return elSecId(b)||await dInbox()}}
{const _a=dBooksSecsAll;dBooksSecsAll=async function(){if(elOn()&&(EL.books||localStorage.getItem('drive_bsec_all')))return;return _a.apply(this,arguments)}}
/* الوارد داخل المكتبة */
{const _i=dInbox;dInbox=async function(){if(!elOn())return _i.apply(this,arguments);try{await elLoad()}catch(e){return _i.apply(this,arguments)}if(!EL.lib)return _i.apply(this,arguments);if(!EL.inbox){EL.inbox=await dMkdir(DRV_IN_N,EL.lib);EL.D[EL.inbox]={n:DRV_IN_N,p:EL.lib}}return EL.inbox}}
/* تصفّح المكتبة من داخل التطبيق */
{const _l=rpbLoad;rpbLoad=async function(){await dAuth();if(!DRV.full)return _l.apply(this,arguments);if(!EL.rep)EL.rep=await dBooks();await elLoad(RPB.files===null&&RPB.re);RPB.re=0;if(!EL.books)return _l.apply(this,arguments);
  RPB.files=EL.F.filter(f=>elInB(f.par)||f.par===EL.rep||(EL.inbox&&f.par===EL.inbox)).map(f=>({id:f.id,name:f.name,size:f.size,url:f.url,sec:elSecOf(f),isNew:!elInB(f.par)}))}}
{const _r=A.rpb_re;A.rpb_re=function(){RPB.re=1;return _r.apply(this,arguments)}}
{const _h=rpbHTML;rpbHTML=function(){const h=_h.apply(this,arguments);return h.replace('📚 '+DRV_BOOKS_N,'📚 '+(EL.books?'مكتبتي الإلكترونية':DRV_BOOKS_N)).replace('كل المستودع','كل المكتبة').replace('</small></div>',`</small>${DRV.full?'<button type="button" class="btn g w ndb" data-act="dup_scan">🧹 نسخ الكتب المكررة في درايف</button>':''}</div>`)}}
{const _o=rpbOpen;rpbOpen=function(id,cb){const r=_o.apply(this,arguments);const h=document.querySelector('#sheet .hd h2');if(h&&h.textContent.includes(DRV_BOOKS_N))h.textContent='📚 مكتبتي الإلكترونية';return r}}
/* البحث في درايف كله من القائمة المقروءة، بلا فرق بين أ وا وة وه، والنسخ المتطابقة في سطر واحد */
{const _f=bkfFind;bkfFind=async function(t){try{await elLoad()}catch(e){return _f.apply(this,arguments)}const W=norm(String(t||'').split(/\s[-–—]\s/)[0]).replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').filter(w=>w.length>2).slice(0,5);if(!W.length)return [];const st=w=>w.replace(/^ال(?=..)/,''),M=EL.F.filter(f=>{if(f.size&&f.size<2048)return false;const n=norm(f.name);if(BKF.q)return W.every(w=>n.includes(w));
 /* الاقتراح من العنوان: كل كلمة بكلمة كاملة، ولا تُحسب كلمة الملف مرتين (وإلا طابق «عسر القراءة» كتاب «قراءة القراءة») */
 const T=n.replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').map(st);return W.every(w=>{const k=T.indexOf(st(w));if(k<0)return false;T.splice(k,1);return true})}),O=[];M.forEach(f=>{if(!O.some(x=>x.md5&&x.md5===f.md5))O.push(elKeep(elSame(f)))});return O.slice(0,15).map(f=>({id:f.id,name:f.name,size:f.size,url:f.url,md5:f.md5,sec:'',isNew:false,ext:1,w:elWhere(f),c:elSame(f).length}))}}
/* ——— مراجعة النسخ الزائدة وحذفها ——— */
const DUP={G:[],busy:0};
const dupCn=n=>lpCn(n,'نسخة زائدة','نسختان زائدتان','نسخ زائدة','نسخة زائدة');
const DUP_LOOSE=/^[\u200e\u200f\s]*(كتب|مكررات للمراجعة|محفوظ من Chrome|تم الحفظ من تطبيق Google|Outlook)\s*$/;
/* في مجلد مشروع أو دراسة: يُترك مكانها اختصار. والسائب، وما في المكتبة نفسها، وما بجانب النسخة الباقية: بلا اختصار */
const dupSoft=(f,k)=>{const P=elPath(f.par).filter(x=>x.id!==EL.root&&!/^(ملفاتي|My Drive)$/.test(x.n));return !!P.length&&!(k&&k.par===f.par)&&!elIn(f.par,EL.lib)&&!elIn(f.par,EL.rep)&&!DUP_LOOSE.test(P[0].n)};
/* كتب المشروع ومصادره في «مشاريعي في كلود» يحل محلها اختصار إن كان الكتاب في المكتبة، وما سواها يبقى */
const dupPrj=(f,k)=>!!k&&elInB(k.par)&&elProt(f)==='مشاريعي في كلود'&&elPath(f.par).some(x=>/^(\d+ )?(كتب|المصادر)(\s|$)/.test(x.n));
function dupLock(f,k){const p=elProt(f);return p&&!dupPrj(f,k)?'محفوظة في '+p:elUsed(f.id)?'مرتبطة بفائدة أو مشروع في التطبيق':''}
function dupRow(g,i){return `<div class="card ndg" data-fldx="1"><b>${esc(g.k.name.replace(/\.pdf$/i,''))}</b><small class="ndk">✓ تبقى: ${esc(elWhere(g.k))} · ${rdMB(g.k.size)}</small>${g.L.map((f,j)=>{const l=dupLock(f,g.k);return `<label class="ndr ${l?'lk':''}"><input type="checkbox" data-g="${i}" data-j="${j}" ${l?'disabled':'checked'}><span>${esc(f.name.replace(/\.pdf$/i,''))}<small>${esc(elWhere(f))}${l?' · '+l:dupSoft(f,g.k)?' · يبقى مكانها اختصار':''}</small></span></label>`}).join('')}</div>`}
const dupSel=()=>[...document.querySelectorAll('#sheet .ndr input:checked:not(:disabled)')].map(x=>({f:DUP.G[+x.dataset.g].L[+x.dataset.j],k:DUP.G[+x.dataset.g].k}));
function dupBtn(){const b=$('#dup_ok');if(!b)return;const L=dupSel();b.disabled=!L.length;b.textContent=L.length?'🗑 انقل '+lpCn(L.length,'نسخة','نسختين','نسخ','نسخة')+' إلى سلة درايف ('+rdMB(L.reduce((a,x)=>a+x.f.size,0))+')':'لم تحدد شيئاً'}
function sheetDup(G,t){DUP.G=G.slice(0,150);const n=G.reduce((a,g)=>a+g.L.length,0);openSheet(`<div class="hd"><h2>🧹 نسخ مكررة</h2><button class="ib" data-act="close" aria-label="إغلاق">${ic('x')}</button></div>
 <p class="muted ndp">${t?'وجدت لكتاب «'+esc(t)+'» '+dupCn(n)+' بالمحتوى نفسه.':'وجدت '+dupCn(n)+' في '+lpCn(G.length,'كتاب واحد','كتابين','كتب','كتاباً')+'، بالمحتوى نفسه تماماً.'}${EL.cut?' ملفاتك كثيرة، وهذه نتيجة ما قُرئ منها.':''} ما تحذفه يبقى في سلة درايف 30 يوماً.</p>
 ${DUP.G.map(dupRow).join('')}${G.length>150?'<p class="muted ndp">هذه أول 150 كتاباً، وتظهر البقية بعد حذفها.</p>':''}${!t&&DUP.wk?'<p class="muted ndp">و'+lpCn(DUP.wk,'نسخة','نسختان','نسخ','نسخة')+' من ملفات العمل (عروض ونماذج ومستندات) تُركت كما هي، فليست من الكتب.</p>':''}<div class="ndf"><button type="button" class="btn w" id="dup_ok" data-act="dup_del"></button></div>`);setTimeout(dupBtn,60)}
document.addEventListener('change',e=>{if(e.target&&e.target.closest&&e.target.closest('.ndr'))dupBtn()});
Object.assign(A,{
 dup_scan:async(d,el)=>{if(DUP.busy)return;DUP.busy=1;const o=el&&el.textContent;if(el)el.textContent='… يقارن ملفاتك';try{await dAuth();if(!DRV.full){toast('يحتاج إلى إذن درايف الكامل');return}await elLoad(true);const M={};EL.F.forEach(f=>{if(f.md5)(M[f.md5+f.size]=M[f.md5+f.size]||[]).push(f)});
   /* 3.07: القائمة للكتب والأبحاث التي نسختها الباقية في قسم من المكتبة. وملفات العمل تُعدّ ولا تُعرض للحذف (قرار يحيى) */
   const G0=Object.values(M).filter(L=>L.length>1).map(L=>{const k=elKeep(L);return {k,L:L.filter(x=>x.id!==k.id)}}).filter(g=>g.L.some(f=>!dupLock(f,g.k)));
   const G=G0.filter(g=>elInB(g.k.par)&&!elProt(g.k)).sort((a,b)=>b.k.size*b.L.length-a.k.size*a.L.length);DUP.wk=G0.filter(g=>!G.includes(g)).reduce((a,g)=>a+g.L.length,0);
   if(!G.length){toast('✓ كل كتاب في مكتبتك نسخة واحدة'+(DUP.wk?'. و'+lpCn(DUP.wk,'نسخة','نسختان','نسخ','نسخة')+' من ملفات العمل تُركت كما هي':''));DUP.wk=0;return}sheetDup(G)}catch(e){toast('تعذّر الفحص: '+(e.message||e))}finally{DUP.busy=0;if(el&&el.isConnected)el.textContent=o}},
 dup_del:async(d,el)=>{const L=dupSel();if(!L.length||DUP.busy)return;if(!confirm('نقل '+lpCn(L.length,'نسخة','نسختين','نسخ','نسخة')+' إلى سلة درايف؟ تبقى نسخة واحدة من كل كتاب، والمحذوف يُسترجع خلال 30 يوماً.'))return;DUP.busy=1;let ok=0,n=0;el.disabled=true;
  try{await dUpload(new Blob([JSON.stringify({at:new Date().toISOString(),L:L.map(({f,k})=>[f.id,f.name,f.par,k.id,dupSoft(f,k)?1:0])})],{type:'application/json'}),'سجل النسخ المحذوفة '+ymd(Date.now())+' '+uid()+'.json',await elLogs())}catch(e){DUP.busy=0;dupBtn();toast('تعذّر حفظ سجل الحذف، فلم يُحذف شيء: '+(e.message||e));return}
  let i=0;const W=async()=>{while(i<L.length&&dReady()){const {f,k}=L[i++];try{if(f.id!==k.id&&(!dupSoft(f,k)||await plnShort(k.id,f.name,f.par))&&await elPatch(f.id,'',{trashed:true})){ok++;EL.F=EL.F.filter(x=>x.id!==f.id);rdSt().b.forEach(b=>{if(b.src&&b.src.gid===f.id){b.src.gid=k.id;if(k.url)b.src.pdf=k.url}(b.vols||[]).forEach(v=>{if(v&&v.gid===f.id)v.gid=k.id})})}}catch(e){}n++;el.textContent='… '+n+' من '+L.length}};await Promise.all([W(),W(),W()]);
  DUP.busy=0;prefsSave();RPB.files=null;closeSheet();render();toast(ok===L.length?'🧹 بقيت نسخة واحدة، ونُقل الزائد إلى سلة درايف ('+ok+')':'نُقل '+ok+' من '+L.length+'، وتعذّر الباقي')}});
/* النصوص التي تذكر المستودع */
{const bv=rdBookView;rdBookView=function(){return bv.apply(this,arguments).replace('احفظ نسخته في المستودع','احفظ نسخته في مكتبتك').replace('الرفع إلى «'+DRV_BOOKS_N+'»','الرفع إلى مكتبتك')}}
try{HLP.rdadd.v=8;HLP.rdadd.steps[2]=['الملف','«📄 أضف كتاب PDF ← من Google Drive» يعرض مكتبتك الإلكترونية داخل التطبيق، ويبحث في درايف كله. والكتاب الجديد ضعه في «'+DRV_IN_N+'» داخل المكتبة، فينقله التطبيق إلى قسمه من المكتبة ويسمّيه «العنوان - المؤلف». أو أضفه من جهازك.'];
 HLP.rdadd.hidden=HLP.rdadd.hidden.filter(x=>!/مستودع/.test(x)).concat(['لكل كتاب نسخة واحدة في درايف، مكانها قسمه في مكتبتك الإلكترونية. فإن وُجدت له نسخ أخرى بالمحتوى نفسه عرضها عليك لتحذفها.','«🧹 نسخ الكتب المكررة» أسفل نافذة المكتبة يفحص درايف كله. ولا يمس مجلد الكندل ولا مكتبة التشريعات ولا ملفات العمل، ولا أي مجلد في اسمه «لا تُحذف».','تخصص الكتاب يحدد قسمه في المكتبة، فاختره قبل إضافة الملف.']);
 HLP.rdbook.v=6;HLP.rdbook.hidden=HLP.rdbook.hidden.filter(x=>!/مستودع/.test(x));HLP.rdbook.hidden.unshift('ملف الكتاب ينزل على كل جهاز مرة واحدة، وأصله في مكتبتك الإلكترونية على درايف. وموضعك وتظليلك يظهران على أجهزتك كلها.');HLP.rdbook.warn=HLP.rdbook.warn.map(x=>x.replace('«احفظ نسخته في المستودع»','«احفظ نسخته في مكتبتك»'));
 HLP.reading.v=5;HLP.reading.hidden=HLP.reading.hidden.map(x=>/مستودع كتب PDF/.test(x)?'كتبك في درايف مكانها واحد: «'+EL_N+'» بأقسامها، وفيها «'+DRV_IN_N+'» للجديد قبل توزيعه. ومجلد «'+DRV_ROOT_N+'» فيه ملفات المشروع والنسخ الاحتياطية.':x)}catch(e){}
