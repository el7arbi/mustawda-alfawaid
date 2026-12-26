/* 2.68: صيغ التعظيم والترضي بالشكل الصحيح في كل مواضع العرض (طلب يحيى).
   العرض فقط: النص المحفوظ لا يتغير، والبحث والنسخ والتحرير تبقى على النص كما كُتب.
   الحروف من كتلة «Arabic Presentation Forms-A» في يونيكود (U+FD40–FD4F أُضيفت في يونيكود 14، وU+FDFA–FDFF)،
   وتُرسم بخط Noto Naskh Arabic لأنه يحويها كلها، فلا تظهر مربعات فارغة في خطوط الواجهة التي لا تحويها. */
const HON_FORMS=[
 ['صلى الله عليه وسلم','\uFDFA'],['عليه الصلاة والسلام','\uFD4A'],
 ['رضي الله عنهما','\uFD44'],['رضي الله عنهم','\uFD43'],['رضي الله عنهن','\uFD45'],['رضي الله عنها','\uFD42'],['رضي الله عنه','\uFD41'],
 ['رحمهم الله','\uFD4F'],['رحمه الله','\uFD40'],
 ['عليهما السلام','\uFD49'],['عليهم السلام','\uFD48'],['عليها السلام','\uFD4D'],['عليه السلام','\uFD47'],
 ['سبحانه وتعالى','\uFDFE'],['تبارك وتعالى','\uFD4E'],['عز وجل','\uFDFF'],['جل جلاله','\uFDFB']];
const HON_NAME=Object.fromEntries(HON_FORMS.map(([p,g])=>[g,p]));
/* يقبل التشكيل والتطويل بين الحروف، والأقواس حول الصيغة: (رضي الله عنه) */
const honPat=p=>p.split('').map(c=>c===' '?'\\s+':(c==='ي'||c==='ى'?'[يى]':c==='ة'||c==='ه'&&false?c:c)+'[\\u064B-\\u0652\\u0670\\u0640]*').join('');
/* «فردّ عليه السلام» و«ألقى عليه السلام» ليسا دعاءً، فلا يُحوَّلان */
const HON_RX=new RegExp('(^|[^\\u0621-\\u064A\\u0671-\\u06D3])([(﴿\\[]\\s*)?('+HON_FORMS.map(([p])=>honPat(p)).join('|')+')(\\s*[)﴾\\]])?(?![\\u0621-\\u064A])','g');
const HON_NOT=/(?:^|\s)(?:ف?ردّ?|يرد|ألقى|وألقى|سلّ?م)\s*$/;
const HON_GL=/[\uFD40-\uFD4F\uFDFA-\uFDFF]/;
const HON_SKIP=new Set(['TEXTAREA','INPUT','SELECT','OPTION','SCRIPT','STYLE','TITLE','NOSCRIPT','SVG','CANVAS','PRE','CODE']);
function honOk(n){for(let p=n.parentNode;p&&p.nodeType===1;p=p.parentNode){if(HON_SKIP.has(p.nodeName.toUpperCase())||p.isContentEditable||(p.classList&&(p.classList.contains('hon')||p.classList.contains('nohon'))))return false}return true}
const honN=s=>String(s).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/\s+/g,' ').replace(/ى/g,'ي');
const honKey=s=>{const k=honN(s);const f=HON_FORMS.find(([p])=>honN(p)===k);return f?f[1]:''};
const honSpan=g=>`<span class="hon" title="${HON_NAME[g]||''}" aria-label="${HON_NAME[g]||''}">${g}</span>`;
function honHTML(t){let s=t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 s=s.replace(HON_RX,(m,pre,o,ph,c,off,all)=>{const g=honKey(ph);if(!g)return m;if(g==='\uFD47'||g==='\uFD48'||g==='\uFD49'||g==='\uFD4D'){if(HON_NOT.test(all.slice(0,off)+pre))return m}return pre+honSpan(g)});
 s=s.replace(/([\uFD40-\uFD4F\uFDFA-\uFDFF])(?![^<]*<\/span>)/g,(g)=>honSpan(g));
 /* لا ينفصل الدعاء عن الاسم في آخر السطر: مسافة ضيقة لا تنكسر */
 return s.replace(/[ \t\u00A0]*(<span class="hon")/g,'\u202F$1')}
function honText(n){if(!n.parentNode)return;const d=n.data;HON_RX.lastIndex=0;if(!(HON_GL.test(d)||HON_RX.test(d))||!honOk(n))return;HON_RX.lastIndex=0;const h=honHTML(d);if(h===d.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])))return;const t=document.createElement('template');t.innerHTML=h;n.parentNode.replaceChild(t.content,n)}
function honify(root){if(!root)return;if(root.nodeType===3){honText(root);return}if(root.nodeType!==1||HON_SKIP.has(root.nodeName.toUpperCase()))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const d=n.data;if(d.length<1)return NodeFilter.FILTER_REJECT;HON_RX.lastIndex=0;return HON_GL.test(d)||(d.indexOf('الله')>=0||d.indexOf('السلام')>=0||d.indexOf('وجل')>=0||d.indexOf('وتعالى')>=0||d.indexOf('جلاله')>=0)&&HON_RX.test(d)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),L=[];let n;while(n=w.nextNode())L.push(n);L.forEach(honText)}
(function(){let Q=new Set(),pend=false;const run=()=>{pend=false;const L=[...Q];Q.clear();L.forEach(x=>{if(x.isConnected)honify(x)})};
 const mo=new MutationObserver(R=>{for(const r of R){if(r.type==='characterData')Q.add(r.target);else r.addedNodes.forEach(x=>Q.add(x))}if(!pend&&Q.size){pend=true;queueMicrotask(run)}});
 const go=()=>{honify(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();
/* النسخ من الشاشة يعيد الصيغة كاملة بالحروف، فتُلصق في أي مكان دون مربعات */
document.addEventListener('copy',e=>{const sel=getSelection();if(!sel||sel.isCollapsed)return;const d=document.createElement('div');d.appendChild(sel.getRangeAt(0).cloneContents());if(!d.querySelector('.hon'))return;d.querySelectorAll('.hon').forEach(x=>x.replaceWith(HON_NAME[x.textContent]||x.textContent));e.clipboardData.setData('text/plain',d.textContent.replace(/\u202F/g,' '));e.preventDefault()});
