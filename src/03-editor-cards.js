/* ---------- sheet ---------- */
/* تثبيت الصفحة خلف النافذة (v2.95): html.shon يمنع التمرير دون إزاحة body، فالإزاحة كانت ترفع الشريط السفلي إلى وسط الشاشة في الآيفون */
let SHLOCK=null;function bgLock(){if(SHLOCK===null)SHLOCK=window.scrollY||0}
function bgUnlock(){if(SHLOCK===null)return;const y=SHLOCK;SHLOCK=null;if(Math.abs((window.scrollY||0)-y)>1)window.scrollTo(0,y);setTimeout(()=>{if(typeof vpFix==='function'&&!document.documentElement.classList.contains('shon'))vpFix()},330)}
function openSheet(html){clearTimeout(SHCL);document.documentElement.classList.remove('shcl');document.documentElement.classList.add('shon');bgLock();$('#sheet').innerHTML='<div class="grab"></div>'+html;{const x=$('#sheet .hd [data-act=close]');if(x&&!x.previousElementSibling?.classList?.contains('hb')){const b=document.createElement('button');b.className='ib hb';b.dataset.act='go_home';b.setAttribute('aria-label','الرئيسية');b.title='الرئيسية';b.innerHTML=ic('home');x.parentNode.insertBefore(b,x);const w=document.createElement('span');w.className='hdb';x.parentNode.insertBefore(w,b);w.appendChild(b);w.appendChild(x)}}$('#ov').classList.add('on');requestAnimationFrame(()=>$('#sheet').classList.add('on'))}
/* 3.37: الشريط السفلي يُحذف من الصفحة حتى تنتهي حركة النافذة ثم يُبنى من جديد في مكانه (لقطة يحيى 1 يناير: ظهر في وسط الشاشة والنافذة تنغلق).
   وعلى الآيفون المثبَّت لا يُبدَّل overflow للصفحة، فهو ما يزيح العناصر الثابتة، ويُمنع تمرير الخلفية باللمس بدلاً منه */
let SHCL=0;
function shScr(t){for(let e=t;e&&e.nodeType===1;e=e.parentElement){if(e.matches('input[type=range],canvas,video,audio,iframe'))return true;const s=getComputedStyle(e);if((/(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1)||(/(auto|scroll)/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+1))return true;if(e.id==='sheet')return false}return false}
document.addEventListener('touchmove',e=>{const H=document.documentElement.classList;if(!H.contains('iosa')||!H.contains('shon')||e.touches.length>1||!e.cancelable)return;const t=e.target&&e.target.closest?e.target:null;if(!t)return;if(t.id==='ov'||(t.closest('#sheet')&&!shScr(t)))e.preventDefault()},{passive:false});
function closeSheet(){if($('#sheet').classList.contains('on')){clearTimeout(SHCL);document.documentElement.classList.add('shcl');SHCL=setTimeout(()=>document.documentElement.classList.remove('shcl'),360)}document.documentElement.classList.remove('shon');bgUnlock();if(S.pendR){S.pendR=false;setTimeout(()=>{if(!$('#sheet').classList.contains('on'))render()},350)}if(capNew.length&&sb){sb.storage.from('media').remove(capNew);capMedia=capMedia.filter(m=>!capNew.includes(m.p));capNew=[]}$('#sheet').classList.remove('on');$('#ov').classList.remove('on')}
$('#ov').onclick=()=>closeSheet();
/* ---------- المحرّر المنسّق (v1.88): تنسيق تلقائي + شريط أدوات، ويُحفظ نصاً نظيفاً ---------- */
const MD_C={red:'#DC2626',blue:'#2563EB',green:'#16A34A',orange:'#EA580C',purple:'#7C3AED',gold:'#B8860B'};
const MD_HL={y:'#FEF08A',g:'#BBF7D0',p:'#FBCFE8',b:'#BFDBFE'};
const MD_AB=['أ','ب','ج','د','هـ','و','ز','ح','ط','ي','ك','ل','م','ن','س','ع','ف','ص','ق','ر','ش','ت','ث','خ','ذ','ض','ظ','غ'];
const MD_BUL={'-':'disc','*':'disc','•':'disc','◦':'circle','▪':'square','–':'dash','✓':'check','➤':'arrow'},MD_BULM={disc:'-',circle:'◦',square:'▪',dash:'–',check:'✓',arrow:'➤'};
const MD_LI=/^(\s*)(?:([-•*◦▪–✓➤])\s+(?:\[( |x|X)\]\s+)?|(\d+|[٠-٩]+|[أبجدهوزحطيكلمنسعفصقرشتثخذضظغ]ـ?)([.)])\s+)(.*)$/;
const toArD=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const mdPlain=s=>String(s||'').replace(/\[([^\]\n]+)\]\((https?:[^\s)]+)\)/g,'$1').replace(/\{(?:red|blue|green|orange|purple|gold):([^{}\n]+?)\}/g,'$1').replace(/==(?:\{\w\})?([^=\n]+?)==/g,'$1').replace(/\*\*([^*\n]+?)\*\*/g,'$1').replace(/__([^_\n]+?)__/g,'$1').replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g,'$1$2').replace(/^(\s*)[-*•]\s+\[[xX]\]\s+/gm,'$1☑ ').replace(/^(\s*)[-*•]\s+\[ \]\s+/gm,'$1☐ ').replace(/^(\s*)[-*]\s+/gm,'$1• ').replace(/^#{1,3}\s+/gm,'').replace(/^>\s?/gm,'').replace(/^\s*(---|\*\*\*|___)\s*$/gm,'—————');
function mdInl(s,edit){let h=esc(s);
 h=h.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,(m,t,u)=>`<a href="${u}" target="_blank" rel="noopener" class="lnk">${t}</a>`);
 if(!edit)h=h.replace(/(^|[\s(])(https?:\/\/[^\s<]+)/g,(m,p,u)=>`${p}<a href="${u}" target="_blank" rel="noopener" class="lnk">${u.length>48?u.slice(0,46)+'…':u}</a>`);
 return h.replace(/\*\*([^*\n]+?)\*\*/g,'<b>$1</b>').replace(/__([^_\n]+?)__/g,'<u>$1</u>').replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g,'$1<i>$2</i>')
  .replace(/==(?:\{(\w)\})?([^=\n]+?)==/g,(m,c,t)=>`<mark data-h="${MD_HL[c]?c:'y'}" style="background:${MD_HL[c]||MD_HL.y}">${t}</mark>`)
  .replace(/\{(red|blue|green|orange|purple|gold):([^{}\n]+?)\}/g,(m,c,t)=>`<span data-c="${c}" style="color:${MD_C[c]}">${t}</span>`)}
function mdBlocks(md){const out=[];String(md||'').replace(/\r/g,'').split('\n').forEach((ln,n)=>{let m;
 if(/^\s*(---|\*\*\*|___)\s*$/.test(ln))out.push({t:'hr',n});else if(m=ln.match(/^(#{1,3})\s+(.*)$/))out.push({t:'h',l:m[1].length,x:m[2],n});
 else if(m=ln.match(/^>\s?(.*)$/))out.push({t:'q',x:m[1],n});
 else if((m=ln.match(MD_LI))&&!(m[4]&&/^[^\d٠-٩]/.test(m[4])&&m[5]!==')'))out.push({t:'li',d:Math.floor(m[1].replace(/\t/g,'  ').length/2),k:m[4]!=null?'ol:'+(/^\d/.test(m[4])?'dec':/^[٠-٩]/.test(m[4])?'ai':'ab'):m[3]!=null?'chk':'ul:'+(MD_BUL[m[2]]||'disc'),c:/x/i.test(m[3]||''),x:m[6],n});
 else out.push({t:'p',x:ln,n})});return out}
function mdList(run,edit,id){let h='';const st=[],tag=k=>k.startsWith('ol')?'ol':'ul';
 run.forEach(it=>{let d=st.length?Math.min(it.d,st[st.length-1].d+1):0;
  while(st.length&&(st[st.length-1].d>d||(st[st.length-1].d===d&&st[st.length-1].k!==it.k))){h+='</li></'+tag(st.pop().k)+'>'}
  if(st.length&&st[st.length-1].d===d)h+='</li>';else{h+=it.k.startsWith('ol')?`<ol data-t="${it.k.slice(3)}">`:it.k==='chk'?'<ul class="chk">':`<ul${it.k!=='ul:disc'?` data-b="${it.k.slice(3)}"`:''}>`;st.push({k:it.k,d})}
  h+=`<li${it.k==='chk'?` data-c="${it.c?1:0}"${!edit&&id?` data-act="md_chk" data-id="${id}" data-ln="${it.n}"`:''}`:''}>${mdInl(it.x||'',edit)||(edit?'<br>':'')}`});
 while(st.length)h+='</li></'+tag(st.pop().k)+'>';return h}
function md2html(md,edit,id){const B=mdBlocks(md);let h='',i=0;
 while(i<B.length){const b=B[i];
  if(b.t==='li'){const run=[];while(i<B.length&&B[i].t==='li')run.push(B[i++]);h+=mdList(run,edit,id);continue}
  if(b.t==='q'){const run=[];while(i<B.length&&B[i].t==='q')run.push(B[i++].x);h+='<blockquote>'+run.map(x=>`<div>${mdInl(x,edit)||'<br>'}</div>`).join('')+'</blockquote>';continue}
  h+=b.t==='hr'?'<hr>':b.t==='h'?`<h${b.l+1}>${mdInl(b.x,edit)||'<br>'}</h${b.l+1}>`:`<div>${mdInl(b.x,edit)||'<br>'}</div>`;i++}
 return h}
function itBody(t,id){return mdView(t,id)}
const mdView=(md,id)=>`<div class="md">${md2html(md,false,id)}</div>`;
function mdInlOf(n){let s='';n.childNodes.forEach(c=>{if(c.nodeType===3){s+=c.data.replace(/\u00a0/g,' ').replace(/\u200b/g,'');return}if(c.nodeType!==1)return;const t=c.tagName;if(t==='BR'){s+='\n';return}const inn=mdInlOf(c);
  if(!inn.trim()||/^(UL|OL|DIV|P|H\d|BLOCKQUOTE|LI)$/.test(t)){s+=inn;return}
  const w=(a,b)=>{const m=inn.match(/^(\s*)([\s\S]*?)(\s*)$/);s+=m[1]+a+m[2]+(b==null?a:b)+m[3]};
  if(t==='B'||t==='STRONG'||(c.style&&+c.style.fontWeight>=600))w('**');else if(t==='I'||t==='EM')w('*');else if(t==='U')w('__');
  else if(t==='MARK'){const k=c.dataset.h&&c.dataset.h!=='y'&&MD_HL[c.dataset.h]?'{'+c.dataset.h+'}':'';w('=='+k,'==')}
  else if(t==='A'&&/^https?:/.test(c.getAttribute('href')||'')){const u=c.getAttribute('href');s+=inn.trim()===u?inn:'['+inn.trim()+']('+u+')'}
  else if(c.dataset&&MD_C[c.dataset.c])w('{'+c.dataset.c+':','}');else s+=inn});return s}
function html2md(root){const out=[];
 const list=(el,d)=>{let n=0;[...el.children].forEach(li=>{if(li.tagName==='UL'||li.tagName==='OL'){list(li,d+1);return}if(li.tagName!=='LI')return;n++;
   const tmp=document.createElement('div'),subs=[];li.childNodes.forEach(c=>{if(c.nodeType===1&&(c.tagName==='UL'||c.tagName==='OL'))subs.push(c);else tmp.appendChild(c.cloneNode(true))});
   const chk=el.classList.contains('chk');out.push('  '.repeat(d)+(el.tagName==='OL'?(el.dataset.t==='dec'?n+'. ':el.dataset.t==='ab'?MD_AB[(n-1)%28]+') ':toArD(n)+'. '):!chk&&el.dataset.b&&MD_BULM[el.dataset.b]?MD_BULM[el.dataset.b]+' ':chk?'- ['+(li.dataset.c==='1'?'x':' ')+'] ':'- ')+mdInlOf(tmp).replace(/\n+$/,'').replace(/\n/g,' '));subs.forEach(s=>list(s,d+1))})};
 const blocks=(box,pre)=>{let buf=null;const flush=()=>{if(buf){mdInlOf(buf).replace(/\n$/,'').split('\n').forEach(x=>out.push(pre+x));buf=null}};
  box.childNodes.forEach(c=>{const t=c.nodeType===1?c.tagName:'';
   if(t==='UL'||t==='OL'){flush();const k=out.length;list(c,0);if(pre)for(let j=k;j<out.length;j++)out[j]=pre+out[j]}
   else if(t==='HR'){flush();out.push(pre+'---')}
   else if(/^H[1-6]$/.test(t)){flush();out.push(pre+'#'.repeat(Math.min(3,Math.max(1,+t[1]-1)))+' '+mdInlOf(c).replace(/\n/g,' ').trim())}
   else if(t==='BLOCKQUOTE'){flush();blocks(c,pre+'> ')}
   else if(t==='DIV'||t==='P'){flush();if(c.querySelector('ul,ol,hr,h1,h2,h3,h4,blockquote,div,p'))blocks(c,pre);else mdInlOf(c).replace(/\n$/,'').split('\n').forEach(x=>out.push(pre+x))}
   else{if(!buf)buf=document.createElement('div');buf.appendChild(c.cloneNode(true))}});flush()};
 blocks(root,'');return out.join('\n').replace(/\s+$/,'')}
let edBusy=false,edRng=null,edTbAt=0;
const EDI=p=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ED_TB=[['undo',EDI('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),'تراجع'],['redo',EDI('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),'إعادة'],'|',
 ['ol',EDI('<path d="M10 6h11M10 12h11M10 18h11"/><path d="M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>')+'<i class="edc">▾</i>','الترقيم: أرقام أو حروف'],['ul',EDI('<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1.3" fill="currentColor"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><circle cx="4" cy="18" r="1.3" fill="currentColor"/>')+'<i class="edc">▾</i>','التنقيط وأنواعه'],['chk',EDI('<rect x="3" y="4" width="6" height="6" rx="1.5"/><path d="m4.5 16.5 1.5 1.5 3-3.5M13 7h8M13 17h8"/>'),'قائمة مهام'],'|',
 ['b',EDI('<path d="M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z"/>'),'عريض'],['i',EDI('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),'مائل'],['u',EDI('<path d="M7 4v6a5 5 0 0 0 10 0V4M5 21h14"/>'),'تسطير'],'|',
 ['h',EDI('<path d="M5 4v16M15 4v16M5 12h10"/><path d="M19 10v10"/>')+'<i class="edc">▾</i>','العناوين: رئيس وفرعي وصغير'],['q','<span class="edQ">«»</span>','اقتباس'],['hr',EDI('<path d="M3 12h18"/><path d="M8 7h8M8 17h8" opacity=".35"/>'),'فاصل'],['jst',EDI('<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>'),'ضبط الطرفين (مساواة آخر الفقرة)'],['in',EDI('<path d="M21 6H9M21 12H13M21 18H9"/><path d="m3 9 4 3-4 3"/>'),'إزاحة للداخل'],['out',EDI('<path d="M21 6H9M21 12H13M21 18H9"/><path d="M7 9l-4 3 4 3"/>'),'إزاحة للخارج'],'|',
 ['hl',EDI('<path d="m9 11-6 6v3h3l6-6"/><path d="m22 5-6.5 6.5-4-4L18 1z"/>')+'<i class="edc">▾</i>','قلم التمييز'],['fc','<span class="edA">A<i id="c_fcbar"></i></span><i class="edc">▾</i>','لون الخط'],['ln',EDI('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'),'رابط'],'|',['clr',EDI('<path d="M4 7V4h16v3M9 20h6M12 4v16"/><path d="m3 3 18 18" stroke="#ef4444"/>'),'مسح التنسيق']];
const edTbHTML=()=>`<div class="edhd"><button type="button" class="edtg ${PREFS.edTb?'on':''}" id="c_edtg" aria-pressed="${!!PREFS.edTb}" title="أدوات التنسيق"><b>Aa</b> أدوات التنسيق</button></div><div class="edtb" id="c_edtb" ${PREFS.edTb?'':'hidden'}><div class="edrow">${ED_TB.map(b=>b==='|'?'<i class="edsep"></i>':`<button type="button" data-ed="${b[0]}" title="${b[2]}" aria-label="${b[2]}">${b[1]}</button>`).join('')}</div><div class="edpal" id="c_edpal" hidden></div></div>`;
function edSel(ed){const s=getSelection();if(s.rangeCount&&ed.contains(s.getRangeAt(0).commonAncestorContainer))return s.getRangeAt(0);return null}
function edRestore(ed){ed.focus();if(edRng){const s=getSelection();s.removeAllRanges();s.addRange(edRng)}}
function edUp(n,tag,ed){while(n&&n!==ed){if(n.nodeType===1&&(Array.isArray(tag)?tag.includes(n.tagName):n.tagName===tag))return n;n=n.parentNode}return null}
function edWrap(ed,mk){const r=edSel(ed)||edRng;if(!r||r.collapsed){toast('حدّد الكلمات أولاً');return false}const el=mk();el.appendChild(r.extractContents());r.insertNode(el);const s=getSelection();const nr=document.createRange();nr.selectNodeContents(el);s.removeAllRanges();s.addRange(nr);edRng=nr;return true}
/* يبقي المؤشر ظاهراً فوق لوحة المفاتيح عند الكتابة والنزول لسطر جديد (iOS لا يحرّك النافذة مع المحرر) */
function edCaretKeep(ed){try{if(document.activeElement!==ed)return;const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0).cloneRange();r.collapse(false);let rc=r.getClientRects()[0];
 if(!rc||(!rc.top&&!rc.bottom)){let n=r.startContainer;if(n.nodeType===3)n=n.parentNode;if(n===ed){const k=ed.childNodes[r.startOffset]||ed.childNodes[r.startOffset-1];if(k&&k.nodeType===1)n=k}rc=n.getBoundingClientRect()}
 const vv=window.visualViewport,vt=vv?vv.offsetTop:0,vb=vt+(vv?vv.height:innerHeight),pad=70;let p=ed.parentElement;while(p&&p!==document.body){const st=getComputedStyle(p);if(/(auto|scroll)/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+2)break;p=p.parentElement}const sc=p&&p!==document.body?p:document.scrollingElement;
 if(rc.bottom>vb-pad)sc.scrollTop+=rc.bottom-(vb-pad);else{const tb=document.getElementById('c_edtb'),tbb=tb&&!tb.hidden?tb.getBoundingClientRect().bottom:vt;const top=Math.max(vt,tbb)+12;if(rc.top<top)sc.scrollTop-=top-rc.top}}catch(e){}}
function edMount(){const ta=$('#c_text'),ed=$('#c_ed'),tb=$('#c_edtb');if(!ta||!ed)return;
 const D=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value');
 Object.defineProperty(ta,'value',{configurable:true,get(){return D.get.call(ta)},set(v){D.set.call(ta,v);if(!edBusy){ed.innerHTML=md2html(v,true);edEmpty()}}});
 const edEmpty=()=>{ed.classList.toggle('empty',!ed.textContent.trim()&&!ed.querySelector('li,hr'));ed.dataset.ph=ta.placeholder};
 const sync=()=>{edBusy=true;D.set.call(ta,html2md(ed));edBusy=false;edEmpty();ta.dispatchEvent(new Event('input'))};
 ed.innerHTML=md2html(D.get.call(ta),true);edEmpty();
 try{document.execCommand('defaultParagraphSeparator',false,'div');document.execCommand('styleWithCSS',false,false)}catch(e){}
 const act=()=>{const r=edSel(ed);if(!r)return;edRng=r.cloneRange();const n=r.startContainer;
  ['b','i','u'].forEach(k=>{const b=tb.querySelector(`[data-ed=${k}]`);try{b.classList.toggle('on',document.queryCommandState({b:'bold',i:'italic',u:'underline'}[k]))}catch(e){}});
  const ul=edUp(n,'UL',ed),ol=edUp(n,'OL',ed);tb.querySelector('[data-ed=ol]').classList.toggle('on',!!ol&&(!ul||ol.contains(ul)===false));tb.querySelector('[data-ed=jst]').classList.toggle('on',!!PREFS.just);tb.querySelector('[data-ed=ul]').classList.toggle('on',!!ul&&!ul.classList.contains('chk'));tb.querySelector('[data-ed=chk]').classList.toggle('on',!!ul&&ul.classList.contains('chk'));
  tb.querySelector('[data-ed=h]').classList.toggle('on',!!edUp(n,['H2','H3','H4'],ed));tb.querySelector('[data-ed=q]').classList.toggle('on',!!edUp(n,'BLOCKQUOTE',ed))};
 if(window.__edAct)document.removeEventListener('selectionchange',window.__edAct);window.__edAct=()=>{if(ed.isConnected)act()};document.addEventListener('selectionchange',window.__edAct);
 const tg=$('#c_edtg');if(tg)tg.onclick=()=>{PREFS.edTb=!PREFS.edTb;tb.hidden=!PREFS.edTb;tg.classList.toggle('on',!!PREFS.edTb);tg.setAttribute('aria-pressed',!!PREFS.edTb);const pl=$('#c_edpal');if(pl&&!PREFS.edTb)pl.hidden=true;try{prefsSave()}catch(e){}if(PREFS.edTb)ed.focus()};
 ed.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){const n=getSelection().anchorNode,bq=n&&edUp(n,'BLOCKQUOTE',ed);if(bq){let line=n;while(line&&line.parentNode!==bq)line=line.parentNode;const el=line&&line.nodeType===1&&/^(DIV|P)$/.test(line.tagName)?line:bq;if(!el.textContent.trim()){e.preventDefault();const dv=document.createElement('div');dv.innerHTML='<br>';if(el!==bq&&bq.childNodes.length>1){el.remove();bq.after(dv)}else bq.replaceWith(dv);const r=document.createRange();r.setStart(dv,0);r.collapse(true);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);sync();return}}}if(e.key==='Tab'){e.preventDefault();if(edUp(getSelection().anchorNode,'LI',ed)){document.execCommand(e.shiftKey?'outdent':'indent');sync()}}});
 ed.addEventListener('input',e=>{if(e.inputType==='insertText'&&e.data===' ')edAuto(ed);sync()});
 ['input','keyup','focus','click'].forEach(ev=>ed.addEventListener(ev,()=>setTimeout(()=>edCaretKeep(ed),ev==='focus'?350:30)));if(window.visualViewport)visualViewport.addEventListener('resize',()=>{if(document.activeElement===ed)setTimeout(()=>edCaretKeep(ed),60)});
 ed.addEventListener('paste',e=>{const t=(e.clipboardData||window.clipboardData).getData('text/plain');if(t==null)return;e.preventDefault();document.execCommand('insertText',false,t)});
 ed.addEventListener('click',e=>{const li=e.target.closest&&e.target.closest('ul.chk>li');if(li&&e.clientX>li.getBoundingClientRect().right-30){li.dataset.c=li.dataset.c==='1'?'0':'1';sync()}});
 ['mousedown','pointerdown','touchstart'].forEach(ev=>tb.addEventListener(ev,e=>{edTbAt=Date.now();if(ev!=='touchstart'&&e.target.closest('button'))e.preventDefault()},{passive:false}));
 tb.addEventListener('click',e=>{const b=e.target.closest('[data-ed],[data-pal]');if(!b)return;edTbAt=Date.now();edRestore(ed);const pal=$('#c_edpal');
  if(b.dataset.pal){const [k,v]=b.dataset.pal.split(':');pal.hidden=true;if(k==='hd'){document.execCommand('formatBlock',false,v==='0'?'<div>':'<h'+v+'>');sync();act();return}if(k==='ol'||k==='ul'){edListSet(ed,k,v);sync();act();return}if(k==='hl')edWrap(ed,()=>{const m=document.createElement('mark');m.dataset.h=v;m.style.background=MD_HL[v];return m});else{edWrap(ed,()=>{const s=document.createElement('span');s.dataset.c=v;s.style.color=MD_C[v];return s});const fb=$('#c_fcbar');if(fb)fb.style.background=MD_C[v]}sync();return}
  const c=b.dataset.ed,X=(cmd,v)=>document.execCommand(cmd,false,v),r=edSel(ed),n=r&&r.startContainer;
  if(c==='ol'||c==='ul'){if(!pal.hidden&&pal.dataset.k===c){pal.hidden=true;return}pal.dataset.k=c;pal.innerHTML=(c==='ol'?[['ai','١. ٢. ٣.','أرقام عربية'],['dec','1. 2. 3.','أرقام'],['ab','أ) ب) ج)','حروف أبجدية']]:[['disc','•','نقطة'],['circle','◦','دائرة'],['square','▪','مربع'],['dash','–','شَرطة'],['check','✓','علامة صح'],['arrow','➤','سهم']]).map(o=>`<button type="button" class="edopt" data-pal="${c}:${o[0]}" title="${o[2]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('');pal.hidden=false;return}
  if(c==='h'){if(!pal.hidden&&pal.dataset.k==='h'){pal.hidden=true;return}pal.dataset.k='h';const cur=(n&&edUp(n,['H2','H3','H4'],ed)||{}).tagName||'';pal.innerHTML=[['2','عنوان رئيس','H2'],['3','عنوان فرعي','H3'],['4','عنوان صغير','H4'],['0','نص عادي','']].map(o=>`<button type="button" class="edopt edh${o[0]} ${cur===o[2]?'on':''}" data-pal="hd:${o[0]}"><b>${o[1]}</b></button>`).join('');pal.hidden=false;return}
  if(c==='jst'){PREFS.just=!PREFS.just;document.documentElement.classList.toggle('jst',!!PREFS.just);try{prefsSave()}catch(e){}act();toast(PREFS.just?'ضبط الطرفين في كل النصوص ✓':'أُلغي ضبط الطرفين');return}
  if(c==='hl'||c==='fc'){if(!pal.hidden&&pal.dataset.k===c){pal.hidden=true;return}pal.dataset.k=c;pal.innerHTML=c==='hl'?Object.entries(MD_HL).map(([k,v])=>`<button type="button" data-pal="hl:${k}" style="background:${v}" aria-label="تمييز"></button>`).join(''):Object.entries(MD_C).map(([k,v])=>`<button type="button" data-pal="fc:${k}" style="background:${v}" aria-label="لون"></button>`).join('');pal.hidden=false;return}
  pal.hidden=true;
  if(c==='undo'||c==='redo')X(c);else if(c==='b')X('bold');else if(c==='i')X('italic');else if(c==='u')X('underline');
  else if(c==='chk'){let ul=n&&edUp(n,'UL',ed);if(ul&&ul.classList.contains('chk')){X('insertUnorderedList')}else{if(!ul){X('insertUnorderedList');const r2=edSel(ed);ul=r2&&edUp(r2.startContainer,'UL',ed)}if(ul){ul.classList.add('chk');ul.querySelectorAll(':scope>li').forEach(l=>{if(!l.dataset.c)l.dataset.c='0'})}}}

  else if(c==='q'){X('formatBlock',n&&edUp(n,'BLOCKQUOTE',ed)?'<div>':'<blockquote>')}
  else if(c==='hr')X('insertHorizontalRule');
  else if(c==='in'||c==='out'){if(!(n&&edUp(n,'LI',ed))){toast('الإزاحة تعمل داخل القوائم');return}X(c==='in'?'indent':'outdent')}
  else if(c==='ln'){const u=(prompt('الرابط (يبدأ بـ https://)')||'').trim();if(!/^https?:\/\//.test(u))return;edRestore(ed);if(edSel(ed)&&!edSel(ed).collapsed)X('createLink',u);else X('insertHTML',`<a href="${esc(u)}">${esc(u)}</a>&nbsp;`)}
  else if(c==='clr'){X('removeFormat');const r2=edSel(ed);if(r2){ed.querySelectorAll('mark,span[data-c],a').forEach(el=>{if(r2.intersectsNode(el))el.replaceWith(...el.childNodes)});const h=edUp(r2.startContainer,['H2','H3','H4'],ed);if(h)X('formatBlock','<div>')}}
  sync();act()})}
function edListSet(ed,k,v){const X=(c,x)=>document.execCommand(c,false,x);let r=edSel(ed)||edRng;if(!r){toast('ضع المؤشر في السطر أولاً');return}const n=r.startContainer;
 if(k==='ol'){let ol=edUp(n,'OL',ed);if(ol&&(ol.dataset.t||'ai')===v){X('insertOrderedList');return}if(!ol){const ul=edUp(n,'UL',ed);X('insertOrderedList');const r2=edSel(ed);ol=r2&&edUp(r2.startContainer,'OL',ed);void ul}if(ol)ol.dataset.t=v;return}
 let ul=edUp(n,'UL',ed);if(ul&&!ul.classList.contains('chk')&&(ul.dataset.b||'disc')===v){X('insertUnorderedList');return}
 if(!ul){X('insertUnorderedList');const r2=edSel(ed);ul=r2&&edUp(r2.startContainer,'UL',ed)}if(ul){ul.classList.remove('chk');ul.querySelectorAll(':scope>li').forEach(l=>delete l.dataset.c);if(v==='disc')delete ul.dataset.b;else ul.dataset.b=v}}
function edAuto(ed){const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0),n=r.startContainer;if(n.nodeType!==3||edUp(n,['LI','H2','H3','H4','BLOCKQUOTE'],ed))return;
 const pre=n.data.slice(0,r.startOffset).replace(/\u00a0/g,' ');let blk=n;while(blk.parentNode&&blk.parentNode!==ed&&!(blk.nodeType===1&&/^(DIV|P)$/.test(blk.tagName)))blk=blk.parentNode;if(blk.textContent.replace(/\u00a0/g,' ').indexOf(pre)!==0)return;
 let k=null,v='';if(/^[-•*] $/.test(pre)){k='ul';v='disc'}else if(/^[◦▪–✓➤] $/.test(pre)){k='ul';v=MD_BUL[pre[0]]}else if(/^1[.)\-] $/.test(pre)){k='ol';v='dec'}else if(/^١[.)\-] $/.test(pre)){k='ol';v='ai'}else if(/^أ[.)\-] $/.test(pre)){k='ol';v='ab'}else if(/^\[ ?\] $/.test(pre))k='chk';else if(/^#{1,3} $/.test(pre))k='h'+(pre.length-1);else if(/^> $/.test(pre))k='q';if(!k)return;
 const rest=n.data.slice(r.startOffset),nr=document.createRange();if(rest){n.data=rest;nr.setStart(n,0)}else{const br=document.createElement('br');n.replaceWith(br);nr.setStartBefore(br)}nr.collapse(true);s.removeAllRanges();s.addRange(nr);
 const X=(c,v)=>document.execCommand(c,false,v);
 if(k==='ul'||k==='chk'){X('insertUnorderedList');if(k==='ul'&&v!=='disc'){const r2=s.rangeCount&&s.getRangeAt(0);const ul=r2&&edUp(r2.startContainer,'UL',ed);if(ul)ul.dataset.b=v}if(k==='chk'){const r2=s.rangeCount&&s.getRangeAt(0);const ul=r2&&edUp(r2.startContainer,'UL',ed);if(ul){ul.classList.add('chk');ul.querySelectorAll(':scope>li').forEach(l=>{if(!l.dataset.c)l.dataset.c='0'})}}}
 else if(k==='ol'){X('insertOrderedList');const r2=s.rangeCount&&s.getRangeAt(0);const ol=r2&&edUp(r2.startContainer,'OL',ed);if(ol)ol.dataset.t=v}else if(k==='q')X('formatBlock','<blockquote>');else X('formatBlock','<h'+(+k[1]+1)+'>')}
let editId=null,capLinks=new Set(),capIdea=false,capNat='',capNatManual=false,capTask=null;
let capApp='';
function sheetCapture(id,pre){
capApp=!id&&pre&&['qalb','sdtip'].includes(pre.source_app)?pre.source_app:'';dirty=new Set();editId=id||null;const e=id?S.items.find(i=>i.id===id):fix(Object.assign({},pre||{}));capIcon=e.icon||'';capIconManual=!!id;capMedia=JSON.parse(JSON.stringify(e.media||[]));capNew=[];capGone=[];capLinks=new Set(e.links||[]);capIdea=!!e.idea;capRef=refHas(e.ref)?Object.assign({},e.ref):{};capNatManual=!!(id||(pre&&pre.nat));if(!id&&pre&&pre.field){dirty.add('c_field');if(pre.notebook)dirty.add('c_notebook')}capNat=id||(pre&&pre.nat)?natOf(e):'';capTask=e.task?Object.assign({},e.task):{st:'todo',due:0,time:false};
 const opts=a=>a.map(x=>`<option>${esc(x)}</option>`).join('');
 openSheet(`<div class="hd"><h2>${id?'تعديل الفائدة':'فائدة جديدة'}</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 ${id||pre?'':`<button type="button" class="btn s w" style="width:100%;margin-bottom:10px" data-act="cam_open">📷 التقاط من كتاب (صورة صفحة)</button><button type="button" class="btn g w" style="width:100%;margin-bottom:10px" data-act="bn_pick">📝 فائدة إلى ملخص كتاب</button>`}
 <div class="trow"><button type="button" class="emobtn" id="c_iconbtn" data-act="c_icons" aria-label="اختر رمزاً">${icoH(e.icon)||'✨'}</button><input id="c_title" class="f" placeholder="العنوان (يُقترح تلقائياً إن تركته فارغاً)" value="${esc(e.title||'')}"><button type="button" class="ib" data-act="c_title" aria-label="اقترح عنواناً">${ic('spark')}</button></div>
 <div id="c_iconpick" class="iconpick" hidden></div>
 <div class="edwrap">${edTbHTML()}<div id="c_ed" class="f ed serif" contenteditable="true" dir="rtl" role="textbox" aria-multiline="true"></div></div><textarea id="c_text" class="f" hidden placeholder="اكتب الفائدة هنا…&#10;(سطر أخير يبدأ بـ — يُلتقط كمصدر، مثل: — الموافقات، ص 12)">${esc(e.text)}</textarea>
 <div class="natbar" id="c_natbar">${natBtns()}</div>
 ${S.aiOn&&(id||pre)?camIn('#c_text'):''}
 ${S.aiOn&&!id?`<button type="button" class="btn ai w" style="width:100%;margin-top:8px" data-act="hc_open">✨ اكتب لي بطاقة على نمط هذا المجلد</button><div id="c_genp" class="hcp" hidden></div>`:''}
 <div id="c_task" class="tskbox" hidden>${tskFields(capTask)}</div>
 <div class="tash" id="c_tashw"><span>التشكيل</span><button type="button" data-act="c_tash" data-l="none">بلا تشكيل</button><button type="button" data-act="c_tash" data-l="partial">جزئي</button><button type="button" data-act="c_tash" data-l="full">كامل</button><button type="button" data-act="c_undo" id="c_undo" hidden title="تراجع">↶</button></div>
 <div class="srcbar" id="c_srcw"><span>المصادر</span><button type="button" data-act="src" data-t="quran">📖 آية</button><button type="button" data-act="src" data-t="hadith">📜 حديث</button><button type="button" data-act="src" data-t="turath">📚 التراث</button><button type="button" data-act="src" data-t="law">⚖️ قانون</button></div>
 <div id="srcpanel" class="srcpanel" hidden></div>
 <div id="c_sug" class="scroll" style="margin-top:8px"></div>
 ${S.aiOn?`<button class="btn ai w" data-act="c_ai" style="margin-top:4px">${ic('spark')} صنّف بالذكاء</button>`:''}${S.aiOn?spEdRow(id):''}
 <div class="two"><div><label class="l">المكتبة</label><select id="c_field" class="f">${SHELVES.map(d=>`<option ${e.field===d.n?'selected':''}>${esc(d.n)}</option>`).join('')}</select></div>
 <div><label class="l">الرف</label><select id="c_notebook" class="f">${nbOpts(e.field,e.notebook)}</select></div></div>
 <div class="two" id="c_dtw"><div id="c_degw"><label class="l">الدرجة</label><select id="c_degree" class="f">${DEGREES.map(d=>`<option ${e.degree===d?'selected':''} ${d==='فكرة | خاطرة'&&!MINE_DEG.includes(e.degree)?'hidden':''}>${d}</option>`).join('')}</select></div>
 <div><label class="l">النوع</label><select id="c_type" class="f">${TYPES.map(t=>`<option ${e.type===t?'selected':''}>${t}</option>`).join('')}</select></div></div>
 <label class="l">الدفتر الفرعي (اختياري، ويمكن تفريعه بعلامة «>» مثل: الحضانة > مسقطات الحضانة)</label><input id="c_topic" class="f" list="tl" value="${esc(e.topic)}"><datalist id="tl">${topics().map(t=>`<option value="${esc(t)}">`).join('')}</datalist>
 <details class="c" id="c_refw" ${e.source||e.author||e.volume||refHas(e.ref)?'open':''}><summary>التوثيق <span class="refty">· بحسب النوع</span></summary>
  <div id="c_ref">${refFieldsHTML(e.type,e.ref)}</div>
  <div id="c_refpv" class="refpv">${srcLine(e)?'— '+esc(srcLine(e)):''}</div>
  ${S.aiOn?`<button type="button" class="btn ai w" data-act="c_refai" style="margin-top:8px">${ic('spark')} فكّ التوثيق إلى الخانات</button>`:''}
  <details class="c refold"><summary>نص التوثيق (يُولَّد من الخانات، ويمكن تعديله)</summary>
  <label class="l" style="margin-top:0">المؤلف / القائل</label><input id="c_author" class="f" value="${esc(e.author)}">
  <label class="l">المصدر</label><input id="c_source" class="f" value="${esc(e.source)}">
  <label class="l">الجزء والصفحة / التفاصيل</label><input id="c_volume" class="f" value="${esc(e.volume)}"></details></details>
 <div style="margin:10px 0 4px"><label class="l">الموضوعات <small style="color:var(--muted)">(انقر لتختار، أو اكتب موضوعاً جديداً)</small></label><input type="hidden" id="c_subj" value="${esc(subjOf(e).join('؛'))}"><div id="c_subjc" class="subjc">${subjChipsHTML(e.field,e.notebook,subjOf(e))}</div><div class="row" id="c_subjnw" style="gap:6px;margin-top:6px${PREFS.subjOpen===false?';display:none':''}"><input id="c_subjn" class="f" placeholder="اكتب موضوعاً جديداً ثم ＋" style="flex:1"><button type="button" class="btn s" data-act="subj_add" aria-label="أضف موضوعاً">＋</button></div></div>
 <div class="two"><div></div>
 <div><label class="l">الشكل</label><select id="c_form" class="f"><option value="">—</option>${Object.entries(FORMS).map(([k,v])=>`<option value="${esc(k)}" ${e.form===k?'selected':''}>${v[0]} ${esc(k)}</option>`).join('')}</select></div></div>
 <label class="l">وسوم أخرى (تفصل بينها فاصلة)</label><input id="c_tags" class="f" value="${esc(e.tags)}">
 <label class="l">الصور والفيديو</label><div class="mtools"><button type="button" data-act="m_img">${ic('img')}صورة</button><button type="button" data-act="m_vid">${ic('vid')}فيديو</button><button type="button" data-act="m_yt">${ic('yt')}يوتيوب</button></div>
 <input type="file" id="m_imgf" accept="image/*" multiple hidden><input type="file" id="m_vidf" accept="video/*" hidden>
 <div id="c_media" class="mgrid"></div>
 <div id="c_rel"></div>
 <div class="row" style="margin-top:18px"><button class="btn" style="flex:1" data-act="c_save">حفظ</button>${S.aiOn&&!(e.lab&&e.lab.no)?`<button class="btn ai" id="c_savelab" style="flex:1.3" data-act="c_save_lab" hidden>⚡ احفظ وقيّمها</button>`:''}${id?`<button class="btn d" data-act="c_del" data-id="${id}">${ic('trash')}</button>`:''}</div>`);
 $('#sheet').onchange=ev=>{const t=ev.target;if(!t.id||!t.id.startsWith('c_'))return;dirty.add(t.id);
  if(t.id==='c_field'){if(t.value===VAULT_LIB&&!VAULT.open){}$('#c_notebook').innerHTML=nbOpts(t.value,'');dirty.delete('c_notebook')}
  if(t.id==='c_type'){const cur=Object.assign(capRef||{},readRef());$('#c_ref').innerHTML=refFieldsHTML(t.value,cur);refSync()}
  if(t.id==='c_notebook'&&t.value==='__new'){const nm=(prompt('اسم الرف الجديد')||'').trim();if(nm){setNb(nm)}else t.value=''}if(t.id==='c_field'||t.id==='c_notebook')subjChipsRe()};$('#c_ref').oninput=ev=>{if(ev.target.classList.contains('rf')){capRef=Object.assign(capRef||{},{[ev.target.dataset.k]:ev.target.value.trim()});refSync()}};['c_author','c_source','c_volume'].forEach(id=>{const el=$('#'+id);el.addEventListener('input',()=>{const pv=$('#c_refpv');if(pv)pv.textContent=srcLine({author:$('#c_author').value,source:$('#c_source').value,volume:$('#c_volume').value})?'— '+srcLine({author:$('#c_author').value,source:$('#c_source').value,volume:$('#c_volume').value}):''})});const ta=$('#c_text');ta.oninput=debounce(()=>capSuggest(),350);edMount();capSuggest();natApply();renderCapMedia();$('#m_imgf').onchange=ev=>{upMedia([...ev.target.files],'img');ev.target.value=''};$('#m_vidf').onchange=ev=>{upMedia([...ev.target.files],'vid');ev.target.value=''};if(!id)setTimeout(()=>ta.focus(),300)
}
function natBtns(){return Object.entries(NAT).map(([k,v])=>`<button type="button" data-act="c_nat" data-k="${k}" class="${capNat===k?'on':''}" title="${v[2]}">${v[0]} ${v[1]}</button>`).join('')+(capNat&&!capNatManual?'<small>مقترح</small>':'')}
function tskFields(t){t=t||{};const d=t.due?new Date(t.due):null,pad=n=>String(n).padStart(2,'0');
 return `<div class="two"><div><label class="l" style="margin-top:0">الموعد (اختياري)</label><input type="date" id="c_tdate" class="f" value="${d?d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()):''}"></div><div><label class="l" style="margin-top:0">الساعة</label><input type="time" id="c_ttime" class="f" value="${d&&t.time?pad(d.getHours())+':'+pad(d.getMinutes()):''}"></div></div>
 <label class="l">الحالة</label><div class="natbar c_tst" style="margin-top:0">${Object.entries(TSK_ST).map(([k,v])=>`<button type="button" data-act="c_tst" data-k="${k}" class="${(t.st||'todo')===k?'on':''}">${v[0]} ${v[1]}</button>`).join('')}</div>
 <label class="rel" style="align-items:center"><input type="checkbox" id="c_tcal" ${t.cal?'checked disabled':''} style="margin:0"><span>📅 ${t.cal?'في تقويمك':'أضفها إلى تقويمي بتنبيه'}</span></label>`}
function natApply(){const n=capNat||'fw',bar=$('#c_natbar');if(bar)bar.innerHTML=natBtns();
 const hide=(id,h)=>{const el=$('#'+id);if(el)el.hidden=h};hide('c_task',n!=='task');hide('c_degw',n!=='fw');hide('c_dtw',n==='task');hide('c_refw',n==='task');hide('c_srcw',n==='task');hide('c_tashw',n==='task');hide('c_savelab',n!=='idea');
 const h=$('#sheet .hd h2');if(h&&!editId)h.textContent=n==='fw'?'فائدة جديدة':NAT[n][1]+' جديدة';
 if(!editId&&n==='task'&&!dirty.has('c_field')){$('#c_field').value='صندوق الأفكار';$('#c_notebook').innerHTML=nbOpts('صندوق الأفكار','');if(!dirty.has('c_notebook'))setNb(TASK_NB)}
 const ta=$('#c_text');if(ta&&!editId)ta.placeholder=n==='task'?'ما المهمة؟ مثل: أرسل مذكرة الرد إلى المحامي':n==='idea'?'اكتب فكرتك…':n==='kh'?'اكتب خاطرتك…':'اكتب الفائدة هنا…\n(سطر أخير يبدأ بـ — يُلتقط كمصدر، مثل: — الموافقات، ص 12)';const ed=$('#c_ed');if(ed&&ta)ed.dataset.ph=ta.placeholder}
function readTask(){const t=Object.assign({},capTask||{});const dv=($('#c_tdate')||{}).value,tv=($('#c_ttime')||{}).value;
 if(dv){const [y,m,d]=dv.split('-').map(Number);const dt=new Date(y,m-1,d,9,0,0,0);if(tv){const [hh,mm]=tv.split(':').map(Number);dt.setHours(hh,mm)}t.due=dt.getTime();t.time=!!tv}else{t.due=0;t.time=false}
 t.st=t.st||'todo';if(t.st==='done'&&!t.doneAt)t.doneAt=Date.now();if(t.st!=='done')delete t.doneAt;return t}
async function tskCal(i){const to=await calTo();if(!to)throw new Error('اربط تقويم Google من الإعدادات أولاً');const t=i.task;if(!t||!t.due)throw new Error('حدّد موعداً للمهمة أولاً');
 const r=await calApi('add',{target:to,event:{title:'✅ '+(i.title||autoTitle(i.text))+' — معين المعرفة',start:t.due,allDay:!t.time,dur:30,alarms:t.time?[60,10]:[600],notes:bodyNoTitle(i).slice(0,600)+'\n\nمن «معين المعرفة»'}});t.cal=r.id||true;save();return r}
function nbOpts(sh,cur){
 const list=[...new Set([...(shelf(sh).nb||[]),...S.items.filter(i=>i.field===sh).map(i=>i.notebook).filter(Boolean)])].filter(n=>!(sh===VAULT_LIB&&!VAULT.open&&VAULT_SH.includes(n)));
 if(cur&&!list.includes(cur))list.push(cur);
 return `<option value="">— بلا رف —</option>`+list.map(n=>`<option ${n===cur?'selected':''}>${esc(n)}</option>`).join('')+`<option value="__new">＋ رف جديد…</option>`}
function setNb(nm){const el=$('#c_notebook');if(!el)return;if(![...el.options].some(o=>o.value===nm)){const o=document.createElement('option');o.textContent=nm;o.value=nm;el.insertBefore(o,el.lastElementChild)}el.value=nm}
function debounce(f,ms){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>f(...a),ms)}}
let curSug=null,dirty=new Set();
function capSuggest(){
 const text=$('#c_text')?$('#c_text').value:'';const s=curSug=suggest(text,editId);
 if(!editId){[['field','c_field'],['type','c_type'],['degree','c_degree'],['source','c_source'],['volume','c_volume']].forEach(([k,id])=>{if(s[k]&&!dirty.has(id)&&$('#'+id)){const el=$('#'+id);if(el.tagName!=='SELECT'||[...el.options].some(o=>o.text===s[k])){const ch=el.value!==s[k];el.value=s[k];if(id==='c_field'&&ch&&!dirty.has('c_notebook'))$('#c_notebook').innerHTML=nbOpts(s[k],'')}}});
  if(s.notebook&&!dirty.has('c_notebook')&&$('#c_field').value===s.field)setNb(s.notebook)}
if(!capNatManual){const g=text.trim().length>3?natGuess(text,{degree:s.degree==='فكرة | خاطرة'?'':s.degree,source:s.source}):'';if(g!==capNat){capNat=g;natApply()}}
 const chips=[];
 if(s.field)chips.push(`<span class="chip sug" data-act="c_apply" data-k="field" data-v="${esc(s.field)}">${esc(s.field)}</span>`);
 if(s.notebook)chips.push(`<span class="chip sug" data-act="c_apply" data-k="notebook" data-v="${esc(s.notebook)}">الرف: ${esc(s.notebook)}</span>`);
 if(s.type)chips.push(`<span class="chip sug" data-act="c_apply" data-k="type" data-v="${esc(s.type)}">نوع: ${esc(s.type)}</span>`);
 if(s.degree&&text.trim().length>10&&(capNat||'fw')==='fw'&&s.degree!=='فكرة | خاطرة')chips.push(`<span class="chip sug" data-act="c_apply" data-k="degree" data-v="${esc(s.degree)}">${esc(s.degree)}</span>`);
 if(s.topic)chips.push(`<span class="chip sug" data-act="c_apply" data-k="topic" data-v="${esc(s.topic)}">دفتر فرعي: ${esc(s.topic)}</span>`);
 if(s.source)chips.push(`<span class="chip sug" data-act="c_apply" data-k="source" data-v="${esc(s.source)}">مصدر: ${esc(s.source)}</span>`);
 s.tags.forEach(t=>chips.push(`<span class="chip sug" data-act="c_apply" data-k="tag" data-v="${esc(t)}">#${esc(t)}</span>`));
 $('#c_sug').innerHTML=chips.join('');
 const rel=s.related;$('#c_rel').innerHTML=rel.length?`<label class="l">فوائد قريبة — اربطها بهذه الفائدة</label>`+rel.map(i=>`<label class="rel"><input type="checkbox" data-act="c_link" data-id="${i.id}" ${capLinks.has(i.id)?'checked':''}><span>${esc(i.text.slice(0,130))}${i.text.length>130?'…':''}</span></label>`).join(''):'';
}
function applySug(k,v){
 const set=(id,val)=>{const el=$('#'+id);if(el){el.value=val;dirty.add(id)}};
 if(k==='tag'){const t=$('#c_tags');const a=t.value.split(/[,،]/).map(s=>s.trim()).filter(Boolean);if(!a.includes(v))a.push(v);t.value=a.join('، ');return}
 if(k==='notebook'){setNb(v);dirty.add('c_notebook');return}
 if(k==='field'){set('c_field',v);$('#c_notebook').innerHTML=nbOpts(v,'');return}
 const map={type:'c_type',degree:'c_degree',topic:'c_topic',source:'c_source'};set(map[k],v)}
function saveCapture(lab){
 let text=$('#c_text').value.trim();const nat=capNat||'fw';if(!text){toast(nat==='task'?'اكتب المهمة أولاً':'اكتب النص أولاً');return}
 if($('#c_source').value.trim()||$('#c_volume').value.trim()){const t2=(/\n\s*-\s[^\n]*$/.test(text)&&(/\n\s*-\s[^\n]*\n\s*-\s[^\n]*$/.test(text)||/\*\*[^*\n]{2,70}:\*\*/.test(text))?text:text.replace(/\n\s*[—–-]{1,2}\s*[^\n]+$/,'')).trim();if(t2)text=t2}
 const nbv=$('#c_notebook').value;const ttlTyped=!!$('#c_title').value.trim();const ttl=$('#c_title').value.trim()||autoTitle(text);const d={title:ttl,text,field:$('#c_field').value,notebook:nbv==='__new'?'':nbv,degree:$('#c_degree').value,topic:$('#c_topic').value.trim(),type:$('#c_type').value,author:$('#c_author').value.trim(),source:$('#c_source').value.trim(),volume:$('#c_volume').value.trim(),tags:$('#c_tags').value.trim(),subj:subjNorm($('#c_subj')?$('#c_subj').value:''),form:($('#c_form')||{}).value||'',ref:(()=>{const r=readRef();return refHas(r)?r:null})(),src_state:'',idea:nat==='idea',nat,links:[...capLinks],media:withYT(capMedia,text)};if(nat!=='fw')d.degree='فكرة | خاطرة';else if(MINE_DEG.includes(d.degree))d.degree='تأليفي';if(nat==='task'){d.task=readTask();d.type='أخرى'}const wantCal=nat==='task'&&$('#c_tcal')&&$('#c_tcal').checked&&!$('#c_tcal').disabled;d.icon=capIconManual&&capIcon?capIcon:suggestIcon(d);
 if(capUp>0){toast('انتظر حتى يكتمل الرفع');return}
 capNew=[];if(capGone.length&&sb){sb.storage.from('media').remove(capGone);capGone=[]}
 vocabAdd(d.field,d.notebook,subjOf(d));let savedId=editId;if(editId)Object.assign(S.items.find(i=>i.id===editId),d);else{const nw=fix(capApp?Object.assign({source_app:capApp},d):d);S.items.push(nw);savedId=nw.id}
 if(!ttlTyped&&S.aiOn&&savedId)setTimeout(()=>ttlOne(savedId),400);
 // روابط ثنائية الاتجاه
 const me=editId||S.items[S.items.length-1].id;
 d.links.forEach(id=>{const o=S.items.find(i=>i.id===id);if(o&&!o.links.includes(me))o.links.push(me)});
 save();closeSheet();const nm=nat==='fw'?'الفائدة':NAT[nat][1];toast(editId?'حُدّثت '+nm:'حُفظت '+nm+' ✓');if(S.tab==='spr'){}else if(nat==='task'||S.tab==='tsk'||S.tab==='home'||S.tab==='lib'||S.tab==='inbox')render();else{S.tab='lib';render()}
 const sv=S.items.find(x=>x.id===savedId);
 if(wantCal&&sv)tskCal(sv).then(()=>toast('أُضيفت إلى تقويمك ✓')).catch(e=>toast('تعذّر التقويم: '+e.message));
 if(lab&&sv){sheetItem(savedId);labQuick(savedId)}
}
function itPubRow(i){if(isVault(i))return '';const L=pwOfItem(i.id),cur=pwCur(),arcs=S.items.filter(x=>x.source_app==='pubw'&&(x.links||[]).includes(i.id)),src=i.source_app==='pubw'&&S.items.find(x=>(i.links||[]).includes(x.id));
 const chips=[...L.filter(x=>x.w===cur&&x.s.st!=='done').map(x=>`<button class="pubchip" data-act="${x.s.tx?'pw_slot':'pw_open'}" data-d="${x.s.d}">📣 في منشورات الأسبوع · ${PW_DAYS[x.s.d]} · ${(PW_ST[x.s.st]||PW_ST.draft)[1]}</button>`),
  ...arcs.map(a=>`<button class="pubchip" data-act="open" data-id="${a.id}">🗂 نُشر منها · ${esc(a.title.split('· ').pop())}</button>`),
  ...(src?[`<button class="pubchip" data-act="open" data-id="${src.id}">📚 الفائدة الأصل: ${esc((src.title||autoTitle(src.text)).slice(0,40))}</button>`]:[])];
 return chips.length?`<div class="pubrow">${chips.join('')}</div>`:''}
function itNatRow(i){const n=natOf(i);
 let h=`<div class="natbar it">${Object.entries(NAT).map(([k,v])=>`<button type="button" data-act="i_nat" data-id="${i.id}" data-k="${k}" class="${n===k?'on':''}" title="${v[2]}">${v[0]} ${v[1]}</button>`).join('')}</div>`;
 if(n==='kh'&&!isVault(i))h+=`<button class="btn g w" style="margin:-2px 0 10px" data-act="i_nat" data-id="${i.id}" data-k="idea">💡 رقِّها إلى فكرة${S.aiOn?' واختبرها':''}</button>`;
 if(n==='task'){const t=i.task||{st:'todo'};h+=`<div class="card tskbox"><div class="row" style="justify-content:space-between;align-items:center"><b>✅ ${(TSK_ST[t.st]||TSK_ST.todo)[1]}</b><small class="${tskLate(i)?'late':''}">${t.st==='done'&&t.doneAt?'أُنجزت '+nf({day:'numeric',month:'long'}).format(new Date(t.doneAt)):tskWhen(i)}</small></div>
 <div class="natbar" style="margin:8px 0 0">${Object.entries(TSK_ST).map(([k,v])=>`<button data-act="tsk_st" data-id="${i.id}" data-k="${k}" class="${(t.st||'todo')===k?'on':''}">${v[0]} ${v[1]}</button>`).join('')}${t.due&&!t.cal?`<button data-act="tsk_cal" data-id="${i.id}">📅 إلى التقويم</button>`:t.cal?'<button disabled>📅 في تقويمك</button>':''}</div></div>`}
 return h}
function sheetItem(id){
 const i=S.items.find(x=>x.id===id);if(!i)return;
 const rel=(i.links||[]).map(l=>S.items.find(x=>x.id===l)).filter(Boolean);
 openSheet(`<div class="hd"><h2>${libE(i.field)} ${esc(i.field)}${i.notebook?' › '+shelfE(i.notebook)+' '+esc(i.notebook):''} <span style="color:var(--muted);font-weight:400;font-size:14px">· ${esc(i.type)}</span></h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div class="itop"><button data-act="i_edit" data-id="${id}">${ic('edit')}تعديل</button><button data-act="i_copy" data-id="${id}">${ic('copy')}نسخ</button><button data-act="i_fav" data-id="${id}" class="${i.fav?'on':''}">${ic('star')}${i.fav?'مفضّلة':'مفضلة'}</button><button data-act="i_card" data-id="${id}">${ic('img')}بطاقة</button>${isVault(i)?'':`<button data-act="mv_item" data-id="${id}">${ic('fold')}نقل</button>`}</div>
 ${bnRow(i)}${proRow(i)}${itNatRow(i)}
 ${itPubRow(i)}
 ${isBio(i)?bioView(i):`<div class="card">${i.title?`<div class="vttl"><span class="emo">${icoH(i.icon)}</span><span>${esc(i.title)}</span></div>`:''}${mView(mFigs(i))}<div class="serif ${S.proOn===i.id&&i.pro?'spview':''}" style="font-size:24px;line-height:2.05">${S.proOn===i.id&&i.pro?proBody(i):itBody(bodyNoTitle(i).replace(YTRE,'').trim(),i.id)}</div></div>${mView((i.media||[]).filter(m=>m.k!=='fig'))}`}
 ${(()=>{const kv=[['التوثيق',srcLine(i)],['الدرجة',natOf(i)==='fw'?i.degree:''],['الموضوع',i.topic],['الوسوم',i.tags]].filter(x=>x[1]);return kv.length?`<div class="card" style="padding:6px 16px">${kv.map(x=>`<div class="kv"><span>${x[0]}</span><span>${esc(x[1])}</span></div>`).join('')}</div>`:''})()}
 ${natOf(i)==='task'?'':stageRow(i)}
 ${natOf(i)==='task'?'':srcSection(i)}
 ${rel.length?`<div class="sec"><span>فوائد مرتبطة</span></div>${rel.map(r=>`<div class="rel" data-act="open" data-id="${r.id}"><span>${esc(r.text.slice(0,140))}${r.text.length>140?'…':''}</span></div>`).join('')}`:''}
 ${isQuick(i)?`<button class="btn w" style="margin-top:12px" data-act="qn_arch" data-id="${id}">${ic('spark')} أرشفة ونقل${QSUG[id]?' ← '+esc(QSUG[id].field):''}</button>`:''}
 ${fuOpen(i)?`<div class="fubox" style="margin-top:12px" data-act="i_fu" data-id="${id}">🔔 متابعة: <b>${fuLabel(i)}</b>${i.fu.next?' · '+esc(i.fu.next):''}</div>`:''}
 ${natOf(i)==='task'?'':`<div class="two" style="margin-top:12px"><button class="btn ${i.field==='صندوق الأفكار'?'s':'g'}" data-act="i_fu" data-id="${id}">🔔 ${fuOpen(i)?'إدارة المتابعة':'تابع هذه الفكرة'}</button><button class="btn g" data-act="i_remind" data-id="${id}">⏰ ذكّرني</button></div>`}
 ${isVault(i)||!S.aiOn||natOf(i)==='task'?'':natOf(i)==='idea'||(i.lab&&i.lab.no)||i.labq||LABQ_BUSY.has(i.id)?labqCard(i):`<button class="btn ai w" style="margin-top:12px" data-act="lab_go" data-id="${id}">🧪 اختبرها في مختبر الأفكار</button>`}
 ${cloud&&user&&!isVault(i)?`<button class="btn g w" style="margin-top:12px" data-act="as_item" data-id="${id}">➕ إضافة رمز</button>`:''}
 ${S.aiOn&&!isVault(i)&&natOf(i)!=='task'?`<button class="btn g w" style="margin-top:12px" data-act="i_pw" data-id="${id}">✍️ إلى منشورات الأسبوع</button>`:''}
 ${cloud&&user&&natOf(i)!=='task'?`<button class="btn s w" style="margin-top:12px" data-act="i_pub" data-id="${id}">${ic('share')} نشر على المنصات</button>`:''}${GX_ON&&cloud&&user&&!isVault(i)&&natOf(i)!=='task'?`<button class="btn g w" style="margin-top:12px" data-act="i_gen" data-id="${id}">🎨 صورة بالذكاء (Nano Banana)</button>`:''}
 ${S.aiOn&&isBio(i)?`<button class="btn ai w" style="margin-top:12px" data-act="bio_ai" data-id="${id}">${ic('spark')} ${i.bio?'أعد تنظيم الترجمة بالذكاء':'نظّم الترجمة في محاور بالذكاء'}</button>`:''}
 ${S.aiOn?`<button class="btn ai w" style="margin-top:12px" data-act="i_connect" data-id="${id}">${ic('link')} اقترح روابط بالذكاء</button>`:''}
 ${cmdBox(i)}`);hydrate($('#sheet'))
}

/* ---------- طيّ المكتبات والرفوف ---------- */
function mapSt(){try{const o=JSON.parse(localStorage.getItem('mapst2')||'null');if(o&&o.o&&o.L)return o}catch(e){}return {o:[],L:[]}}
function mapSave(o){try{localStorage.setItem('mapst2',JSON.stringify(o))}catch(e){}}
/* ---------- العنوان والتشكيل ---------- */
let capIcon='',capIconManual=false,tashUndo=null;
const stripTash=t=>String(t||'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'');
const nrm=t=>stripTash(t).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]/gu,'');
/* 3.22: العنوان عبارة قصيرة لا جملة من النص. فالسطر الأول لا يُخفى من النص إلا إذا كان عنواناً حقيقياً */
const ttlClean=t=>String(t||'').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim();
const ttlHead=t=>{const s=ttlClean(t);return !!s&&s.split(/\s+/).length<=9&&!/[.،؛:"”»!…]$/.test(s)&&!/^["“«]/.test(s)&&!/^[0-9٠-٩]+\s*[-–.)]/.test(s)};
function bodyNoTitle(i){const t=String(i.text||'');if(!i.title||!ttlHead(i.title))return t;const lines=t.split('\n');const k=lines.findIndex(x=>x.trim());if(k>=0&&nrm(lines[k])&&(nrm(lines[k])===nrm(i.title)||nrm(lines[k]).startsWith(nrm(i.title).replace(/…$/,''))&&nrm(lines[k]).length-nrm(i.title).length<4)){return lines.slice(k+1).join('\n').trim()||t}return t}

/* ---------- المصادر الأصيلة ---------- */
const LAWS=[
 {n:'قانون الأحوال الشخصية',d:'مرسوم بقانون اتحادي رقم (41) لسنة 2024',id:2770},
 {n:'قانون الأحوال الشخصية المدني',d:'مرسوم بقانون اتحادي رقم (41) لسنة 2022',id:1586},
 {n:'اللائحة التنفيذية للأحوال الشخصية المدني',d:'قرار مجلس الوزراء رقم (122) لسنة 2023',id:2301},
 {n:'قانون الأحوال الشخصية (السابق)',d:'قانون اتحادي رقم (28) لسنة 2005',id:1033},
 {n:'قانون الإجراءات المدنية',d:'مرسوم بقانون اتحادي رقم (42) لسنة 2022',id:1602},
 {n:'قانون الإثبات في المعاملات المدنية والتجارية',d:'مرسوم بقانون اتحادي رقم (35) لسنة 2022',id:1612},
 {n:'قانون المعاملات المدنية',d:'مرسوم بقانون اتحادي رقم (25) لسنة 2025',id:4011},
 {n:'قانون المعاملات التجارية',d:'مرسوم بقانون اتحادي رقم (50) لسنة 2022',id:1610},
 {n:'قانون الإجراءات الجزائية',d:'مرسوم بقانون اتحادي رقم (38) لسنة 2022',id:1609},
 {n:'قانون السلطة القضائية الاتحادية',d:'مرسوم بقانون اتحادي رقم (32) لسنة 2022',id:1570},
 {n:'تنظيم مهنتي المحاماة والاستشارات القانونية',d:'مرسوم بقانون اتحادي رقم (34) لسنة 2022',id:1566},
 {n:'الحماية من العنف الأسري',d:'مرسوم بقانون اتحادي',id:2580}];
const lawUrl=id=>`https://uaelegislation.gov.ae/ar/legislations/${id}`;
let srcT='',srcSel=null,srcItems=[];
async function srcFetch(t,params){const {data}=await sb.auth.getSession();const tk=data.session&&data.session.access_token;
 const r=await fetch('/api/src?t='+t+'&'+new URLSearchParams(params),{headers:{Authorization:'Bearer '+tk}});const j=await r.json();if(!r.ok)throw new Error(j.error||'خطأ');return j.items||[]}
function srcOpen(t){const ta=$('#c_text'),ed=$('#c_ed');const er=ed&&(edSel(ed)||edRng);srcSel=er?{r:er.cloneRange()}:{a:ta.value.length,b:ta.value.length};const sel=er&&!er.collapsed;
 const q=sel?er.toString().replace(/[﴿﴾«»"]/g,'').trim():'';srcT=t;srcItems=[];const el=$('#srcpanel');el.hidden=false;
 const H={quran:['📖 القرآن الكريم','اكتب كلمات من الآية، أو رقمها مثل 2:255'],hadith:['📜 الموسوعة الحديثية (الدرر السنية)','اكتب طرفاً من متن الحديث'],turath:['📚 كتب التراث (الشاملة عبر «تراث»)','اكتب عبارة أو مسألة'],law:['⚖️ التشريعات الإماراتية','اختر القانون واكتب رقم المادة']}[t];
 if(t==='law'){el.innerHTML=`<div class="sph"><b>${H[0]}</b><button type="button" class="ib" data-act="src_x">${ic('x')}</button></div>
  <select id="lawsel" class="f">${LAWS.map((l,i)=>`<option value="${i}">${esc(l.n)} — ${esc(l.d)}</option>`).join('')}</select>
  <div class="trow" style="margin-top:8px"><input id="lawart" class="f" inputmode="numeric" placeholder="رقم المادة (اختياري)"><button type="button" class="btn" data-act="law_ins">إدراج المرجع</button></div>
  <div class="spnote">يُكتب المرجع مع رابطه في البوابة الرسمية للتشريعات. نص المادة نفسه تنسخه من البوابة، لأنها لا تتيح جلبه آلياً. <a href="#" data-act="law_open">افتح القانون في البوابة ↗</a></div>`;return}
 el.innerHTML=`<div class="sph"><b>${H[0]}</b><button type="button" class="ib" data-act="src_x">${ic('x')}</button></div>
 <div class="trow"><input id="srcq" class="f" placeholder="${H[1]}" value="${esc(q)}"><button type="button" class="btn" data-act="src_go">بحث</button></div>
 ${t==='quran'?`<button type="button" class="spauto" data-act="q_auto">ضبط كل الآيات المكتوبة بين ﴿ ﴾ تلقائياً</button>`:''}
 <div id="srcres" class="srcres"></div>`;
 const inp=$('#srcq');inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();A.src_go()}};if(q)A.src_go();else setTimeout(()=>inp.focus(),100)}
function srcInsert(str,fill){const ta=$('#c_text'),ed=$('#c_ed');
 if(ed&&srcSel&&srcSel.r){const r=srcSel.r;ed.focus();const sl=getSelection();sl.removeAllRanges();sl.addRange(r);const prev=r.startContainer.nodeType===3?r.startContainer.data.slice(0,r.startOffset):'';document.execCommand('insertText',false,(prev&&!/\s$/.test(prev)?' ':'')+str);srcSel={r:getSelection().getRangeAt(0).cloneRange()}}
 else{const a=ta.value.length;const before=ta.value;const pre=before&&!/\s$/.test(before)?' ':'';ta.value=before+pre+str;srcSel=null}
 if(fill){Object.entries(fill).forEach(([id,v])=>{const el=$('#'+id);if(el&&v&&!el.value.trim()){el.value=v;dirty.add(id)}});const d=$('#sheet details.c');if(d&&(fill.c_source||fill.c_author))d.open=true}
 toast('أُدرج من المصدر ✓')}
const qRef=it=>`﴿${it.text.replace(/^\uFEFF/,'').trim()}﴾ [${it.surah}: ${it.ayah}]`;
const hRef=h=>`«${h.text}»\n[الراوي: ${h.rawi||'—'} | المحدث: ${h.muhaddith||'—'} | المصدر: ${h.source||'—'}${h.page?'، '+h.page:''} | الحكم: ${h.grade||'—'}]`;
const gradeCls=g=>/صحيح|حسن|ثابت|جيد/.test(g)&&!/ضعيف|منكر|موضوع|باطل|لا يصح|لا أصل|خطأ/.test(g)?"ok":/ضعيف|منكر|موضوع|باطل|لا يصح|لا أصل|كذب|خطأ|شاذ/.test(g)?'bad':'mid';
function srcRender(){const el=$('#srcres');if(!el)return;if(!srcItems.length){el.innerHTML='<div class="spnote">لا نتائج. جرّب كلمات أخرى أو أقل.</div>';return}
 el.innerHTML=srcItems.map((it,i)=>srcT==='quran'?`<div class="sr" data-act="src_pick" data-i="${i}"><div class="sq">${esc(it.text)}</div><div class="sm">${esc(it.surah)} · الآية ${it.ayah}</div></div>`
  :srcT==='hadith'?`<div class="sr" data-act="src_pick" data-i="${i}"><div class="sh">${esc(it.text)}</div><div class="sm"><span class="gr ${gradeCls(it.grade)}">${esc(it.grade||'بلا حكم')}</span> ${esc(it.muhaddith)} · ${esc(it.source)}${it.page?' · '+esc(it.page):''}${it.rawi?' · الراوي: '+esc(it.rawi):''}</div></div>`
  :`<div class="sr" data-act="src_pick" data-i="${i}"><div class="sm"><b>${esc(it.book)}</b> — ${esc(it.author)}${it.vol?' · ج'+esc(it.vol):''}${it.page?' ص'+esc(it.page):''}</div><div class="sh">${esc(it.snip||it.text.slice(0,300))}</div></div>`).join('')}
const simW=(a,b)=>{const A=new Set(nrm2(a).split(' ')),B=new Set(nrm2(b).split(' '));let n=0;A.forEach(x=>B.has(x)&&n++);return n/Math.max(1,Math.min(A.size,B.size))};
const nrm2=t=>stripTash(t).replace(/[ٱأإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A\s]/g,' ').replace(/\s+/g,' ').trim();
/* ---------- media ---------- */
let capMedia=[],capNew=[],capGone=[],capUp=0;
const SURL={};
const ytId=u=>{const m=String(u||'').match(/(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return m?m[1]:null};
const YTRE=/https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?[^\s]*v=|shorts\/|embed\/|live\/)|youtu\.be\/)[A-Za-z0-9_-]{11}[^\s]*/g;
function withYT(ms,text){const out=[...ms];(String(text).match(YTRE)||[]).forEach(u=>{const y=ytId(u);if(y&&!out.some(m=>m.y===y))out.push({k:'yt',y})});return out}
function linkify(t){return esc(t).replace(/https?:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener" class="lnk">${u.length>48?u.slice(0,46)+'…':u}</a>`)}
async function signed(paths){paths=paths.filter(Boolean);const need=[...new Set(paths.filter(p=>!SURL[p]||SURL[p].exp<Date.now()))];
 if(need.length&&sb){try{const {data}=await sb.storage.from('media').createSignedUrls(need,3600);(data||[]).forEach(d=>{if(d&&d.signedUrl)SURL[d.path]={u:d.signedUrl,exp:Date.now()+3300e3}})}catch(e){}}}
async function hydrate(root){if(!root||!sb)return;const hs=[...root.querySelectorAll('[data-sph]')];if(hs.length){await signed(hs.map(e=>e.dataset.sph));hs.forEach(e=>{const u=SURL[e.dataset.sph];if(u){e.href=u.u;e.removeAttribute('data-sph')}})}const els=[...root.querySelectorAll('[data-sp]')];if(!els.length)return;await signed(els.map(e=>e.dataset.sp));
 els.forEach(e=>{const s=SURL[e.dataset.sp];if(s){e.src=s.u;e.dataset.p=e.dataset.sp;e.removeAttribute('data-sp')}})}
function mThumb(m,i,edit){const rm=edit?`<button type="button" class="mrm" data-act="m_rm" data-i="${i}" aria-label="حذف">${ic('x')}</button>`:'';
 if(m.k==='yt')return `<div class="mth yt-t"><img src="https://i.ytimg.com/vi/${m.y}/mqdefault.jpg" alt="" loading="lazy"><span class="pl">${ic('play')}</span>${rm}</div>`;
 if(m.k==='aud')return `<div class="mth a-t"><span style="font-size:26px">🎙️</span>${rm}</div>`;
 if(m.k==='vid')return `<div class="mth v-t"><video data-sp="${esc(m.p)}" muted playsinline preload="metadata"></video><span class="pl">${ic('play')}</span>${rm}</div>`;
 if(m.k==='pdf')return `<div class="mth a-t"><span style="font-size:22px">📄</span><small style="font-size:10px">PDF</small>${rm}</div>`;
 return `<div class="mth"><img data-sp="${esc(m.p)}" alt="" loading="lazy">${rm}</div>`}
function mStrip(ms){if(!ms||!ms.length)return'';const a=ms.slice(0,3);return `<div class="mstrip">${a.map((m,i)=>mThumb(m,i,false)).join('')}${ms.length>3?`<div class="mth more">+${ms.length-3}</div>`:''}</div>`}
function mView(ms){if(!ms||!ms.length)return'';return `<div class="mview">${ms.map(m=>m.k==='yt'?`<div class="ytbox" data-act="m_ytplay" data-y="${m.y}"><img src="https://i.ytimg.com/vi/${m.y}/hqdefault.jpg" alt="" loading="lazy"><span class="ytbtn">${ic('play')}</span><span class="ytlbl">YouTube</span></div>`:m.k==='vid'?`<video class="mvid" controls playsinline preload="metadata" data-sp="${esc(m.p)}"></video>`:m.k==='aud'?`<div class="maud">🎙️ <audio controls preload="metadata" data-sp="${esc(m.p)}"></audio>${m.d?`<span>${fmtDur(m.d)}</span>`:''}</div>${txBtn(m.p)}`:m.k==='pdf'?`<a class="mpdf" data-sph="${esc(m.p)}" target="_blank" rel="noopener">📄 ${esc(m.n||'افتح الملف (PDF)')}</a>`:`<img class="mimg" data-sp="${esc(m.p)}" data-act="m_zoom" alt="">`).join('')}</div>`}
/* ---------- تراجم الأعلام: بطاقة الشخصية ---------- */
const BIO_NB='تراجم الأعلام والشخصيات';
const isBio=i=>!!i&&(i.notebook===BIO_NB||!!(i.bio&&i.bio.name));
function autoBio(i){
 const title=String(i.title||'').trim(),lat=(title.match(/[A-Za-z][A-Za-z.\-' ]{2,}/)||[''])[0].trim();
 const name=title.replace(lat,'').replace(/[\s\-–—(]+$/,'').replace(/^[\s\-–—]+/,'').trim()||title;
 let body=bodyNoTitle(i).replace(YTRE,'').trim();const lines=body.split('\n').map(x=>x.replace(/^[-•]\s*/,'').trim());
 let role='';if(lines[0]&&lines[0].length<70&&!/[.،:]$/.test(lines[0])&&lines[0]!==title){role=lines.shift()}
 const secs=[];let cur={t:'نبذة',e:'✨',p:[],l:[]};
 const flush=()=>{if(cur.p.length||cur.l.length)secs.push({t:cur.t,e:cur.e,p:cur.p.join('\n'),l:cur.l.length?cur.l:undefined})};
 lines.forEach(x=>{if(!x||/^[⸻—_-]{1,}$/.test(x))return;
  if(x.length<60&&/[:：]$/.test(x)){flush();cur={t:x.replace(/[:：]$/,'').replace(/^(أولاً|ثانياً|ثالثاً|رابعاً|خامساً|سادساً)\s*[:：]?\s*/,''),e:'📌',p:[],l:[]};return}
  if(/^(\d+[.\-)]|[١-٩][.\-)])\s*/.test(x)){cur.l.push(x.replace(/^(\d+|[١-٩])[.\-)]\s*/,''));return}
  cur.p.push(x)});flush();
 const ys=[...body.matchAll(/\b(1[0-9]\d\d|20[0-2]\d)\b/g)].map(m=>+m[1]);
 return {name,latin:lat,role,life:null,facts:[],sections:secs.map(x=>{if(!x.p)delete x.p;return x}),works:[],auto:true,_y:ys}}
const bioOf=i=>i.bio&&i.bio.name?i.bio:autoBio(i);
function bioYears(b){const l=b.life;if(!l||(!l[0]&&!l[1]))return '';const a=l[0]||'؟',z=l[1]||'';return z?`${a} — ${z}${l[0]?` · ${z-l[0]} عامًا`:''}`:`مواليد ${a}`}
function bioCard(i,term,sel){const b=bioOf(i),p0=(i.media||[]).find(m=>m.k==='img'),y=bioYears(b);
 return `<div class="card it bio-it ${sel?'sel':''}" style="--bc:${dcol(i.field)}" data-act="open" data-id="${i.id}">
 ${S.selMode?`<span class="pick" data-act="pick" data-id="${i.id}">${sel?ic('check'):''}</span>`:''}
 <div class="bio-av">${p0?`<img data-sp="${esc(p0.p)}" alt="" loading="lazy">`:`<span>${esc((b.name||'؟').trim().charAt(0))}</span>`}</div>
 <div class="bio-itx"><div class="ttl" style="margin:0">${hl(b.name||i.title,term)}</div>${b.latin?`<div class="bio-lt">${esc(b.latin)}</div>`:''}${b.role?`<div class="tx" style="-webkit-line-clamp:2;margin-top:2px">${esc(b.role)}</div>`:''}
 <div class="m">${y?`<span class="bd">⏳ ${esc(y)}</span>`:''}${i.topic?`<span class="bd">${esc(i.topic)}</span>`:''}${i.fav?'<span style="color:var(--accent)">★</span>':''}</div></div></div>`}
function bioSec(x,k){let h=`<section class="bio-sec" id="bs${k}"><h3><span class="be">${esc(x.e||'📌')}</span><span>${esc(x.t||'')}</span></h3>`;
 if(x.p)h+=String(x.p).split('\n').filter(Boolean).map(t=>`<p>${linkify(t)}</p>`).join('');
 if(Array.isArray(x.l)&&x.l.length)h+=`<ul class="bio-l">${x.l.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
 if(Array.isArray(x.s)&&x.s.length)h+=`<ol class="bio-s">${x.s.map((t,n)=>`<li style="--n:${Math.min(n,8)}"><span class="bn">${n+1}</span><div><b>${esc(t.h||'')}</b>${t.p?`<p>${esc(t.p)}</p>`:''}</div></li>`).join('')}</ol>`;
 if(Array.isArray(x.g)&&x.g.length)h+=`<div class="bio-g${x.g.length===2||x.g.length===4?' two':''}">${x.g.map(t=>`<div class="bgc"><b>${esc(t.h||'')}</b>${t.s?`<small>${esc(t.s)}</small>`:''}${t.p?`<p>${esc(t.p)}</p>`:''}</div>`).join('')}</div>`;
 if(Array.isArray(x.c)&&x.c.length)h+=`<div class="bio-c">${x.c.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
 if(Array.isArray(x.tl)&&x.tl.length)h+=`<ul class="bio-tl">${x.tl.map(t=>`<li><b>${esc(t.y||'')}</b>${esc(t.p||'')}</li>`).join('')}</ul>`;
 if(x.q)h+=`<blockquote class="bio-q">${esc(x.q)}</blockquote>`;
 return h+'</section>'}
function bioView(i){const b=bioOf(i),ms=(i.media||[]).filter(m=>m.k==='img'),p0=ms[0],y=bioYears(b);
 const secs=(b.sections||[]).filter(x=>x&&(x.p||x.q||(x.l||x.s||x.g||x.c||x.tl||[]).length));
 const works=(b.works||[]).filter(w=>w&&w.t);const facts=(b.facts||[]).filter(f=>f&&f.k&&f.v);
 const nav=[...secs.map((x,k)=>[k,x.t]),...(works.length?[['w','المؤلفات']]:[]),...(ms.length>1?[['m','الصور']]:[])];
 return `<div class="bio" style="--bc:${dcol(i.field)}">
 <div class="bio-hero">${p0?`<img class="bio-bg" data-sp="${esc(p0.p)}" alt="">`:''}
  <div class="bio-ph">${p0?`<img data-sp="${esc(p0.p)}" data-act="m_zoom" alt="${esc(b.name)}">`:`<span>${esc((b.name||'؟').trim().charAt(0))}</span>`}</div>
  <h2 class="bio-nm serif">${esc(b.name||i.title)}</h2>${b.latin?`<div class="bio-lt">${esc(b.latin)}</div>`:''}${b.role?`<div class="bio-rl">${esc(b.role)}</div>`:''}${y?`<div class="bio-yr">⏳ ${esc(y)}</div>`:''}
 </div>
 ${facts.length?`<div class="bio-facts">${facts.map(f=>`<div class="bf"><span>${esc(f.k)}</span><b>${esc(f.v)}</b></div>`).join('')}</div>`:''}
 ${nav.length>2?`<div class="bio-nav">${nav.map(([k,t])=>`<button type="button" data-act="bio_go" data-k="${k}">${esc(t)}</button>`).join('')}</div>`:''}
 ${secs.map(bioSec).join('')}
 ${works.length?`<section class="bio-sec" id="bsw"><h3><span class="be">📚</span><span>المؤلفات</span></h3><div class="bio-w">${works.map(w=>`<div class="bw">${w.y?`<span class="yy">${esc(w.y)}</span>`:'<span class="yy">📖</span>'}<div><b>${esc(w.t)}</b>${w.o?`<i>${esc(w.o)}</i>`:''}${w.n?`<small>${esc(w.n)}</small>`:''}</div></div>`).join('')}</div></section>`:''}
 ${ms.length>1?`<section class="bio-sec" id="bsm"><h3><span class="be">🖼️</span><span>الصور</span></h3><div class="bio-gal">${ms.slice(1).map(m=>`<img data-sp="${esc(m.p)}" data-act="m_zoom" alt="" loading="lazy">`).join('')}</div></section>`:''}
 ${mView((i.media||[]).filter(m=>m.k!=='img'))}
 <details class="bio-src"><summary>النص الأصلي كما دوّنته${b.auto?' · العرض الحالي مُنظّم آليًا':''}</summary><div>${linkify(i.text)}</div></details>
 </div>`}
function renderCapMedia(){const el=$('#c_media');if(!el)return;el.innerHTML=capMedia.map((m,i)=>mThumb(m,i,true)).join('')+(capUp?`<div class="mth up"><span class="spin"></span></div>`.repeat(capUp):'');hydrate(el)}
async function compressImg(f){try{const b=await createImageBitmap(f);const k=Math.min(1,1800/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));return o&&o.size<f.size?o:(f.type==='image/heic'?o||f:f)}catch(e){return f}}
async function upMedia(files,kind){if(!files.length)return;if(!sb||!user){toast('رفع الصور والفيديو يحتاج تسجيل الدخول');return}
 for(const f of files){let blob=f,type=f.type||'',ext=(f.name.split('.').pop()||'').toLowerCase();
  if(kind==='img'&&type!=='image/gif'){blob=await compressImg(f);if(blob!==f){type='image/jpeg';ext='jpg'}}
  if(blob.size>50*1024*1024){toast('الملف أكبر من 50 ميجابايت؛ ارفعه على يوتيوب وأضف رابطه');continue}
  if(!ext||ext.length>5)ext=kind==='img'?'jpg':'mp4';
  const path=`${user.id}/${uid()}.${ext}`;capUp++;renderCapMedia();
  const {error}=await sb.storage.from('media').upload(path,blob,{contentType:type||undefined,upsert:false,cacheControl:'31536000'});
  capUp--;if(error){toast('تعذّر الرفع: '+(error.message||''));renderCapMedia();continue}
  capNew.push(path);capMedia.push({k:kind,p:path,n:(f.name||'').slice(0,80),s:blob.size});renderCapMedia()}
 toast('أُضيفت الوسائط ✓')}
function lightbox(u){let lb=$('#lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.onclick=()=>lb.classList.remove('on');document.body.appendChild(lb)}lb.innerHTML=`<img src="${u}" alt="">`;lb.classList.add('on')}

/* ---------- Face ID lock ---------- */
const LOCK={on:()=>{try{return !!localStorage.getItem('lockId')}catch(e){return false}},id:()=>localStorage.getItem('lockId')};
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return Uint8Array.from(atob(t),c=>c.charCodeAt(0))};
let locked=false,hiddenAt=0;
async function lockEnable(){
 if(!window.PublicKeyCredential||!navigator.credentials){toast('هذا المتصفح لا يدعم '+BIO_N+'');return false}
 try{if(!(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())){toast(''+BIO_N+' غير متاحة على هذا الجهاز');return false}
  const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'معين المعرفة',id:location.hostname},
   user:{id:new TextEncoder().encode(((user&&user.id)||'local').slice(0,60)),name:(user&&user.email)||'yahya',displayName:'يحيى الحربي'},
   pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
   authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,attestation:'none'}});
  localStorage.setItem('lockId',b64u(c.rawId));toast('فُعّلت '+BIO_N+' ✓');return true}
 catch(e){toast(e&&e.name==='NotAllowedError'?'أُلغي التفعيل':'تعذّر التفعيل: '+(e&&e.message||''));return false}}
function lockShow(msg){let el=$('#lock');if(!el){el=document.createElement('div');el.id='lock';document.body.appendChild(el)}
 el.innerHTML=`<div class="lkin"><img src="logo-full.png" alt="يحيى الحربي" class="lklogo">${appHd('lkt','lks')}
 <button class="lkbtn" data-act="lk_go"><svg viewBox="0 0 24 24" class="i" style="width:30px;height:30px"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1.5M15 9v1.5M12 9v4h-1M9.5 16c1.5 1 3.5 1 5 0"/></svg><span>افتح ب${BIO_N}</span></button>
 <div id="lk_msg" class="lkm">${msg||''}</div><a href="#" class="lkpw" data-act="lk_pw">الدخول بكلمة المرور بدلاً من ذلك</a></div>`;el.classList.add('on');locked=true}
function unlock(){locked=false;const el=$('#lock');if(el)el.classList.remove('on')}
async function lockVerify(){if(!LOCK.on()){unlock();return}
 try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rpId:location.hostname,allowCredentials:[{type:'public-key',id:ub64(LOCK.id()),transports:['internal','hybrid']}],userVerification:'required',timeout:60000}});unlock()}
 catch(e){const m=$('#lk_msg');if(m)m.textContent=e&&e.name==='NotAllowedError'?'اضغط الزر لفتح التطبيق ب'+BIO_N+'':'تعذّر التحقق، حاول مرة أخرى'}}
function lockBoot(){let ptr=0;try{ptr=+sessionStorage.getItem('ptrOk')||0;sessionStorage.removeItem('ptrOk')}catch(e){}if(ptr&&Date.now()-ptr<20000)return;if(LOCK.on()&&cloud&&(user||cachedUser())){lockShow();setTimeout(lockVerify,250)}}
document.addEventListener('visibilitychange',()=>{if(!LOCK.on())return;
 if(document.hidden){hiddenAt=Date.now();lockShow()}
 else if(locked){if(Date.now()-hiddenAt<180000)unlock();else lockVerify()}});
/* ---------- export ---------- */
const picked=()=>{const a=[...S.sel].map(id=>S.items.find(i=>i.id===id)).filter(Boolean);return a};
function need(){const a=picked();if(!a.length){toast('حدّد فوائد أولاً من المكتبة أو من الموضوع');return null}return a}
function citation(i){const s=srcLine(i);return s?`— ${s}`:(i.degree==='فكرة | خاطرة'||i.degree==='خاطرة وفكرة'||i.degree==='خاطرتي'?'— خاطرتي':i.degree==='تأليفي'?'— يحيى الحربي':i.degree===GEN_DEG?'— مولّدة بالذكاء الاصطناعي (بحاجة إلى مراجعة)':'')}
function grouped(a){const m={};a.forEach(i=>{const k=i.field+(i.notebook?' › '+i.notebook:'')+(i.topic?' ‹ '+i.topic:'');(m[k]=m[k]||[]).push(i)});return m}
function toMD(a,title){let o=`# ${title||'معين المعرفة ومداد العقل'}\n\n`;Object.entries(grouped(a)).forEach(([k,v])=>{o+=`## ${k}\n\n`;v.forEach(i=>{o+=`${i.text}\n\n${citation(i)}${i.tags?`  \nالوسوم: ${i.tags}`:''}${i.degree?`  \nالدرجة: ${i.degree}`:''}\n\n---\n\n`})});return o}
function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function exportWord(a){
 let b='';Object.entries(grouped(a)).forEach(([k,v])=>{b+=`<h2>${esc(k)}</h2>`;v.forEach(i=>b+=`<p style="font-size:16pt">${esc(i.text).replace(/\n/g,'<br>')}</p><p style="color:#555;font-size:11pt">${esc(citation(i))}</p><hr>`)});
 const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><style>body{direction:rtl;font-family:'Traditional Arabic','Amiri',serif;font-size:16pt}h1,h2{font-family:'Traditional Arabic',serif;color:#312E81}</style></head><body dir="rtl"><h1>معين المعرفة ومداد العقل</h1>${b}</body></html>`;
 download('مستودع-الفوائد.doc',new Blob(['\ufeff',h],{type:'application/msword'}));toast('نُزّل ملف Word')}
function exportPDF(a){
 let b='<h1>معين المعرفة ومداد العقل — يحيى الحربي</h1>';Object.entries(grouped(a)).forEach(([k,v])=>{b+=`<h2>${esc(k)}</h2>`;v.forEach(i=>b+=`<div class="pi"><div>${esc(i.text).replace(/\n/g,'<br>')}</div><small>${esc(citation(i))}</small></div>`)});
 $('#printArea').innerHTML=b;setTimeout(()=>window.print(),150)}
