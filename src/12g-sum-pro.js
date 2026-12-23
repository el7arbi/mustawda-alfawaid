/* النسخة المحسّنة للفوائد والملخصات (v2.27): ترتيب وتنسيق وتنقية وتصحيح بالذكاء، تُحفظ بجانب الأصل، وتُصدَّر PDF وWord وHTML وMarkdown بتصميم مختار */
const SP_TH={
 turq:{n:'الفيروزي والذهبي',bg:'#0E4A54',bg2:'#0A3A42',ac:'#C9A227',ink:'#1F2A2E',h:'#0E4A54',tint:'#EAF3F4',cov:'#F6EFD9'},
 char:{n:'الفحمي والنحاسي',bg:'#2B2B2E',bg2:'#1F1F22',ac:'#B87333',ink:'#232325',h:'#2B2B2E',tint:'#F3ECE6',cov:'#F4E7DA'},
 print:{n:'موفّر للطباعة',bg:'#FFFFFF',bg2:'#FFFFFF',ac:'#B08A2E',ink:'#1C1C1C',h:'#0E4A54',tint:'#F7F7F2',cov:'#0E4A54',light:1}};
const SP_FMT=[['pdf','📄 PDF'],['docx','📝 Word'],['html','🌐 صفحة ويب'],['md','🔤 Markdown']];
let SP_BUSY={};
function spCan(i){return !!i&&!isVault(i)&&(bnIs(i)||String(i.text||'').length>=400)}
function spKind(i){const t=String(i.title||'');return /بودكاست/.test(t)?'بودكاست':/محاضر/.test(t)?'محاضرة':/دورة/.test(t)?'دورة':/برنامج/.test(t)?'برنامج':/حلقة/.test(t)?'حلقة':'كتاب'}
const spTitle=i=>String(i.title||'بلا عنوان').replace(/^\u200f/,'').trim();
function proRow(i){const can=spCan(i),org=S.aiOn&&!isVault(i)&&bodyNoTitle(i).trim().length>=20;if(!can&&!org)return '';const on=can&&S.proOn===i.id&&i.pro,ob=SP_BUSY['o'+i.id];
 const ub=S.orgCard&&S.orgCard.id===i.id?`<p class="spnote" style="margin:-2px 0 6px">✓ نُظّمت البطاقة. <a href="#" data-act="sp_orgcu" data-id="${i.id}">↩ تراجع عن التنظيم</a></p>`:'';
 const obtn=org?`<button class="btn g" data-act="sp_orgc" data-id="${i.id}" ${ob?'disabled':''}>${ob?'<span class="spin"></span> يُنظَّم…':'🧩 نظّم'}</button>`:'';
 if(!can)return `<div class="sprow">${obtn}</div>${ub}`;
 const exp=`<button class="btn g" data-act="sp_exp" data-id="${i.id}">⬇ تصدير</button>`;
 if(!i.pro)return `<div class="sprow">${obtn}${exp}</div>${ub}`;
 const chg=i.pro.len!==String(i.text||'').length;
 return `<div class="sprow"><div class="spseg"><button class="${on?'':'on'}" data-act="sp_view" data-id="${i.id}" data-v="0">الأصل</button><button class="${on?'on':''}" data-act="sp_view" data-id="${i.id}" data-v="1">✨ المحسّنة</button></div>${on?'':obtn}${exp}</div>${ub}
 ${on?`<p class="spnote" style="margin:-2px 0 6px">حُسّنت في ${nf({day:'numeric',month:'long',year:'numeric'}).format(new Date(i.pro.at))}${chg?' · عدّلت الأصل بعدها، فأعد التحسين من «تعديل» إن شئت':''}</p>`:''}`}
/* أزرار المحرر تحت «صنّف بالذكاء» */
function spEdRow(id){const i=id&&S.items.find(x=>x.id===id),busy=id&&SP_BUSY[id];
 return `<div class="spedrow"><button type="button" class="btn g" data-act="sp_org" data-sel="#c_text" id="sp_orgb">🧩 نظّم البطاقة <small>ترتيب وتنسيق دون تغيير كلمة</small></button>${id?`<button type="button" class="btn g" data-act="sp_make" data-id="${id}" data-ed="1" ${busy?'disabled':''}>${busy?'<span class="spin"></span> يُحسَّن…':'✨ '+(i&&i.pro?'أعد التحسين':'حسّن')+' <small>نسخة مصحّحة مرتّبة تُحفظ بجانب الأصل</small>'}</button>`:''}</div>
 <div id="sp_orgu" class="spnote" hidden></div>`}
const spWords=t=>spPlain(String(t||'')).replace(/^\s*(#{1,3}|[-*•>]|[0-9٠-٩]+[.)\-–]|[أ-ي][.)\-–])\s+/gm,' ').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/).filter(Boolean);
function spDiff(a,b){const A=spWords(a),B=spWords(b),m=new Map();A.forEach(w=>m.set(w,(m.get(w)||0)+1));let add=0;B.forEach(w=>{const v=m.get(w)||0;if(v>0)m.set(w,v-1);else add++});let miss=0;m.forEach(v=>miss+=v);return {miss,add,n:A.length}}
/* التنظيم عام: يعمل على أي حقل كتابة للفوائد (المحرر، الأرشفة، التصوير، «＋ فائدة») وعلى البطاقة نفسها */
const SP_ORGL='🧩 نظّم البطاقة <small>ترتيب وتنسيق دون تغيير كلمة</small>';
function spOrgBtn(sel){return `<button type="button" class="btn g w spob" style="width:100%;margin-top:8px" data-act="sp_org" data-sel="${sel}">${SP_ORGL}</button><div class="spnote spou" data-for="${sel}" hidden></div>`}
async function spOrgRun(t){const out=String(await ai('sumorg',{text:t})||'').trim();const d=spDiff(t,out),lim=Math.max(2,Math.round(d.n*.01));
 if(!out||d.miss>lim||d.add>lim)throw new Error('لم أعتمد التنظيم لأنه غيّر في ألفاظ النص ('+(d.miss?'نقص '+d.miss+' كلمة':'')+(d.miss&&d.add?' و':'')+(d.add?'زيادة '+d.add+' كلمة':'')+')، فبقي نصك كما هو');return out}
async function spOrg(sel,el){sel=sel||'#c_text';const ta=$(sel);if(!ta)return;const t=ta.value.trim();if(t.length<20){toast('اكتب النص أولاً');return}
 const b=el||$('#sp_orgb'),u=document.querySelector(`.spou[data-for="${sel}"]`)||(sel==='#c_text'?$('#sp_orgu'):null);if(b){b.disabled=true;b.innerHTML='<span class="spin"></span> يُنظَّم…'}
 try{const out=await spOrgRun(t);S.orgPrev={sel,t};ta.value=out;ta.dispatchEvent(new Event('input'));if(u){u.hidden=false;u.innerHTML='✓ نُظّم النص دون تغيير كلمة. راجعه ثم احفظ، أو <a href="#" data-act="sp_orgundo">↩ تراجع عن التنظيم</a>'}}
 catch(e){toast(String(e.message||e).startsWith('لم أعتمد')?e.message:'تعذّر التنظيم: '+(e.message||e))}finally{if(b){b.disabled=false;b.innerHTML=SP_ORGL}}}
/* تنظيم البطاقة من شاشة عرضها مباشرة */
async function spOrgCard(id){const i=S.items.find(x=>x.id===id);if(!i||SP_BUSY['o'+id])return;if(isVault(i)){toast('لا يُرسل محتوى الخزنة إلى الذكاء');return}
 const body=bodyNoTitle(i),full=String(i.text||''),head=body!==full&&full.endsWith(body)?full.slice(0,full.length-body.length):'';if(body.trim().length<20){toast('النص قصير');return}
 SP_BUSY['o'+id]=1;sheetItem(id);try{const out=await spOrgRun(body.trim());S.orgCard={id,t:full};i.text=(head?head.replace(/\s*$/,'\n\n'):'')+out;i.updated=Date.now();save();toast('✓ نُظّمت البطاقة دون تغيير كلمة')}
 catch(e){toast(String(e.message||e).startsWith('لم أعتمد')?e.message:'تعذّر التنظيم: '+(e.message||e))}finally{delete SP_BUSY['o'+id];sheetItem(id)}}
function proBody(i){return mdView(String(i.pro.md||''),i.id)}
async function spMake(id,fromEd){const i=S.items.find(x=>x.id===id);if(!i||SP_BUSY[id])return;const edT=fromEd&&$('#c_text')?$('#c_text').value.trim():'';if(!S.aiOn){toast('التحسين يحتاج تفعيل الذكاء الاصطناعي');return}
 if(i.pro&&!confirm('ستُستبدل النسخة المحسّنة الحالية بنسخة جديدة من الأصل. متابعة؟'))return;
 SP_BUSY[id]=1;const rb=()=>{if(fromEd){const r=document.querySelector('.spedrow');if(r&&$('#c_text'))r.outerHTML=spEdRow(id).replace(/<div id="sp_orgu"[^>]*><\/div>/,'')}else sheetItem(id)};rb();try{const md=await ai('sumpro',{title:spTitle(i),text:edT||bodyNoTitle(i),kind:spKind(i),author:i.author||(i.ref&&i.ref.author)||''});
  i.pro={md:String(md||'').trim(),at:Date.now(),len:(edT?edT:String(i.text||'')).length};save();S.proOn=id;toast(fromEd?'✓ جُهّزت النسخة المحسّنة، تجدها في البطاقة بجانب الأصل بعد الحفظ':'✓ جُهّزت النسخة المحسّنة، والأصل محفوظ كما هو')}catch(e){toast('تعذّر التحسين: '+(e.message||e))}finally{delete SP_BUSY[id];rb()}}
/* ——— تحليل الماركداون إلى كتل ——— */
const spInl=s=>String(s||'').replace(/\[([^\]\n]+)\]\((https?:[^\s)]+)\)/g,'$1').replace(/\{(?:red|blue|green|orange|purple|gold):([^{}\n]+?)\}/g,'$1').replace(/==(?:\{\w\})?([^=\n]+?)==/g,'$1').replace(/__([^_\n]+?)__/g,'$1');
const spPlain=s=>spInl(s).replace(/\*\*([^*\n]+?)\*\*/g,'$1').replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g,'$1$2');
function spBlocks(md){const L=[];String(md||'').replace(/\r/g,'').split('\n').forEach(raw=>{const t=raw.trim();let m;
 if(!t){if(L.length&&L[L.length-1].k!=='sp')L.push({k:'sp'});return}
 if((m=t.match(/^(#{1,3})\s+(.*)/)))L.push({k:'h'+m[1].length,x:m[2]});
 else if((m=t.match(/^[-*•]\s+\[[ xX]\]\s+(.*)/)))L.push({k:'li',x:m[1]});
 else if((m=t.match(/^[-*•]\s+(.*)/)))L.push({k:'li',x:m[1]});
 else if((m=t.match(/^([0-9٠-٩]+|[أ-ي])[.)\-–]\s+(.*)/)))L.push({k:'ol',n:m[1],x:m[2]});
 else if((m=t.match(/^>\s?(.*)/)))L.push({k:'q',x:m[1]});
 else if(/^(-{3,}|\*{3,}|_{3,})$/.test(t))L.push({k:'hr'});
 else L.push({k:'p',x:t})});while(L.length&&L[L.length-1].k==='sp')L.pop();return L}
const spAr=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function spMeta(i,ver){const md=ver==='pro'&&i.pro?i.pro.md:bodyNoTitle(i);const img=(i.media||[]).find(m=>m.k==='img'&&m.p);
 return {title:spTitle(i),kind:spKind(i),author:i.author||(i.ref&&i.ref.author)||'',md,blocks:spBlocks(md),img:img&&img.p,date:nf({month:'long',year:'numeric'}).format(new Date()),by:'يحيى عبدالله الحربي'}}
const spLogo=()=>{const m=String(typeof QLOGO!=='undefined'?QLOGO:'').match(/src="(data:image\/png;base64,[^"]+)"/);return m?m[1]:''};
async function spImgData(path){if(!path)return '';try{const {data}=await sb.storage.from('media').createSignedUrl(path,900);const b=await (await fetch(data.signedUrl)).blob();
 return await new Promise((ok)=>{const u=URL.createObjectURL(b),im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.88))};im.onerror=()=>ok('');im.src=u})}catch(e){return ''}}
const spLoadImg=src=>new Promise(ok=>{if(!src){ok(null);return}const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src});
/* ——— PDF: تخطيط على لوحات بحجم A4 ثم تجميعها ——— */
async function spPdf(M,th,cov){const T=SP_TH[th],W=1240,H=1754,mx=120,top=170,bot=150,FB="'IBM Plex Sans Arabic','Noto Naskh Arabic',sans-serif",FH="Amiri,'Noto Naskh Arabic',serif";
 try{await Promise.all(['400 30px Amiri','700 40px Amiri','500 30px "IBM Plex Sans Arabic"','700 30px "IBM Plex Sans Arabic"'].map(f=>document.fonts.load(f)))}catch(e){}
 const logo=await spLoadImg(spLogo()),cimg=await spLoadImg(cov),pages=[];
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.direction='rtl';x.textBaseline='alphabetic';return {c,x}};
 const wrap=(x,t,maxW)=>{const out=[];String(t).split('\n').forEach(par=>{const w=par.split(/\s+/).filter(Boolean);let line='';w.forEach(word=>{const tt=line?line+' '+word:word;if(x.measureText(tt).width>maxW&&line){out.push(line);line=word}else line=tt});if(line)out.push(line)});return out.length?out:['']};
 /* الغلاف */
 {const {c,x}=mk();x.fillStyle=T.light?'#FFFFFF':T.bg;x.fillRect(0,0,W,H);
  if(!T.light){x.save();x.globalAlpha=.06;x.strokeStyle='#FFFFFF';x.lineWidth=2;for(let yy=40;yy<H;yy+=110)for(let xx=(yy/110)%2?95:40;xx<W;xx+=110){x.save();x.translate(xx,yy);for(let r=0;r<2;r++){x.rotate(Math.PI/4*r);x.strokeRect(-20,-20,40,40)}x.restore()}x.restore()}
  x.strokeStyle=T.ac;x.lineWidth=3;x.strokeRect(70,70,W-140,H-140);x.lineWidth=1;x.strokeRect(84,84,W-168,H-168);
  let y=210;if(cimg){const mh=640,mw=520,k=Math.min(mw/cimg.width,mh/cimg.height),w=cimg.width*k,h=cimg.height*k;x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=40;x.shadowOffsetY=18;x.fillStyle='#fff';x.fillRect((W-w)/2-10,y-10,w+20,h+20);x.restore();x.drawImage(cimg,(W-w)/2,y,w,h);y+=h+110}else y=520;
  x.textAlign='center';x.fillStyle=T.ac;x.font=`600 32px ${FB}`;x.fillText('ملخص '+(M.kind==='كتاب'?'كتاب':M.kind)+' وفوائده',W/2,y);y+=34;
  x.fillStyle=T.light?T.h:'#FFFFFF';x.font=`700 68px ${FH}`;const tl=wrap(x,M.title.replace(/^(ملخص|تلخيص|فوائد)( كتاب| برنامج| دورة| محاضرة| بودكاست)?\s*[:：-]?\s*/,'')||M.title,W-300);tl.slice(0,4).forEach(l=>{y+=92;x.fillText(l,W/2,y)});
  if(M.author){y+=70;x.font=`500 34px ${FB}`;x.fillStyle=T.light?'#555':'rgba(255,255,255,.82)';x.fillText(M.author,W/2,y)}
  x.strokeStyle=T.ac;x.lineWidth=2;x.beginPath();x.moveTo(W/2-120,H-330);x.lineTo(W/2+120,H-330);x.stroke();
  x.font=`500 30px ${FB}`;x.fillStyle=T.light?'#444':'rgba(255,255,255,.85)';x.fillText('إعداد: '+M.by,W/2,H-270);x.font=`400 26px ${FB}`;x.fillStyle=T.light?'#777':'rgba(255,255,255,.6)';x.fillText(M.date,W/2,H-225);
  if(logo){const k=110/logo.height;x.globalAlpha=T.light?.85:.95;x.drawImage(logo,(W-logo.width*k)/2,H-205,logo.width*k,110);x.globalAlpha=1}
  pages.push(c)}
 /* صفحات المحتوى */
 let P=null,y=0,pn=1;const R=W-mx,CW=W-2*mx;
 const newPage=()=>{P=mk();const x=P.x;x.fillStyle='#FFFFFF';x.fillRect(0,0,W,H);x.fillStyle=T.light?T.h:T.bg;x.fillRect(W-26,0,26,H);
  x.textAlign='right';x.fillStyle=T.light?T.h:T.bg;x.font=`600 22px ${FB}`;x.fillText(M.title.slice(0,70),R,88);x.strokeStyle=T.ac;x.lineWidth=2;x.beginPath();x.moveTo(mx,110);x.lineTo(R,110);x.stroke();
  if(logo){const k=56/logo.height;x.drawImage(logo,mx,40,logo.width*k,56);x.globalAlpha=.06;const k2=300/logo.height;x.drawImage(logo,mx-20,H-bot-300,logo.width*k2,300);x.globalAlpha=1}
  pn++;x.textAlign='center';x.fillStyle='#888';x.font=`500 22px ${FB}`;x.fillText('— '+spAr(pn-1)+' —',W/2,H-70);x.textAlign='right';x.fillText(M.by,R,H-70);y=top;pages.push(P.c)};
 const need=h=>{if(!P||y+h>H-bot)newPage()};
 const para=(t,font,color,lh,indent,opt={})=>{const x=(need(lh),P.x);x.font=font;const lines=wrap(x,spPlain(t),CW-indent-(opt.padL||0));lines.forEach((l,k)=>{need(lh);const xx=P.x;xx.font=font;xx.fillStyle=color;xx.textAlign='right';if(opt.bg){xx.fillStyle=opt.bg;xx.fillRect(mx,y-lh*.78,CW,lh);xx.fillStyle=color}if(k===0&&opt.mark){opt.mark(xx,y);xx.font=font;xx.textAlign='right';xx.fillStyle=color}if(opt.bar){xx.fillStyle=T.ac;xx.fillRect(R-6,y-lh*.78,6,lh);xx.fillStyle=color}xx.fillText(l,R-indent,y);y+=lh})};
 newPage();
 M.blocks.forEach((b,bi)=>{if(b.k==='sp'){y+=14;return}if(b.k==='hr'){need(40);P.x.strokeStyle=T.ac;P.x.lineWidth=1;P.x.beginPath();P.x.moveTo(mx+200,y);P.x.lineTo(R-200,y);P.x.stroke();y+=40;return}
  if(b.k==='h1'){need(160);y+=bi?36:0;para(b.x,`700 46px ${FH}`,T.light?T.h:T.bg,70,0);P.x.fillStyle=T.ac;P.x.fillRect(R-160,y-36,160,5);y+=18;return}
  if(b.k==='h2'){need(120);y+=18;para(b.x,`700 38px ${FH}`,T.ac,60,0);y+=6;return}
  if(b.k==='h3'){need(100);y+=10;para(b.x,`700 32px ${FB}`,T.ink,52,0);return}
  if(b.k==='li'){para(b.x,`500 29px ${FB}`,T.ink,54,40,{mark:(x,yy)=>{x.fillStyle=T.ac;x.beginPath();x.arc(R-12,yy-11,7,0,Math.PI*2);x.fill()}});y+=8;return}
  if(b.k==='ol'){const n=spAr(b.n);para(b.x,`500 29px ${FB}`,T.ink,54,58,{mark:(x,yy)=>{x.fillStyle=T.light?T.h:T.bg;x.beginPath();x.arc(R-20,yy-11,20,0,Math.PI*2);x.fill();x.fillStyle='#fff';x.font=`700 22px ${FB}`;x.textAlign='center';x.fillText(n,R-20,yy-3);x.textAlign='right';x.font=`500 29px ${FB}`}});y+=10;return}
  if(b.k==='q'){para(b.x,`400 31px ${FH}`,T.ink,56,26,{bg:T.tint,bar:1});y+=12;return}
  para(b.x,`400 29px ${FB}`,T.ink,54,0);y+=10});
 const {PDFDocument}=await pdfLib();const doc=await PDFDocument.create();
 for(const c of pages){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));const im=await doc.embedJpg(await b.arrayBuffer());doc.addPage([595.28,841.89]).drawImage(im,{x:0,y:0,width:595.28,height:841.89})}
 doc.setTitle(M.title);doc.setAuthor(M.by);return new Blob([await doc.save()],{type:'application/pdf'})}
/* ——— HTML ——— */
function spInlHtml(s){return esc(spInl(s)).replace(/\*\*([^*\n]+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g,'$1<i>$2</i>')}
function spHtml(M,th,cov){const T=SP_TH[th],logo=spLogo();let body='',ol=null;const close=()=>{if(ol){body+=ol==='ol'?'</ol>':'</ul>';ol=null}};
 M.blocks.forEach(b=>{if(b.k!=='li'&&b.k!=='ol')close();if(b.k==='h1')body+=`<h1>${spInlHtml(b.x)}</h1>`;else if(b.k==='h2')body+=`<h2>${spInlHtml(b.x)}</h2>`;else if(b.k==='h3')body+=`<h3>${spInlHtml(b.x)}</h3>`;
  else if(b.k==='li'){if(ol!=='ul'){close();body+='<ul>';ol='ul'}body+=`<li>${spInlHtml(b.x)}</li>`}else if(b.k==='ol'){if(ol!=='ol'){close();body+='<ol>';ol='ol'}body+=`<li data-n="${esc(spAr(b.n))}">${spInlHtml(b.x)}</li>`}
  else if(b.k==='q')body+=`<blockquote>${spInlHtml(b.x)}</blockquote>`;else if(b.k==='hr')body+='<hr>';else if(b.k==='p')body+=`<p>${spInlHtml(b.x)}</p>`});close();
 const ct=M.title.replace(/^(ملخص|تلخيص|فوائد)( كتاب| برنامج| دورة| محاضرة| بودكاست)?\s*[:：-]?\s*/,'')||M.title;
 return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(M.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>:root{--bg:${T.bg};--ac:${T.ac};--ink:${T.ink};--h:${T.light?T.h:T.bg};--tint:${T.tint}}*{box-sizing:border-box}body{margin:0;background:#e9e9e6;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink);line-height:1.95;font-size:17px}
.cover{min-height:100vh;background:${T.light?'#fff':'var(--bg)'};color:${T.light?'var(--h)':'#fff'};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px 30px;position:relative;outline:2px solid var(--ac);outline-offset:-28px}
.cover img.bk{max-width:300px;max-height:420px;box-shadow:0 18px 40px rgba(0,0,0,.35);border:8px solid #fff;margin-bottom:40px}.cover .k{color:var(--ac);font-weight:600;letter-spacing:.5px}.cover h1{font-family:Amiri,serif;font-size:44px;line-height:1.5;margin:10px 0}.cover .a{opacity:.85}.cover .by{margin-top:50px;border-top:2px solid var(--ac);padding-top:14px;opacity:.9}.cover .d{opacity:.65;font-size:14px}.cover img.lg{height:60px;margin-top:20px}
main{max-width:820px;margin:30px auto;background:#fff;padding:60px 70px;border-right:14px solid var(--h);box-shadow:0 6px 30px rgba(0,0,0,.08);position:relative}
main h1{font-family:Amiri,serif;color:var(--h);font-size:30px;margin:38px 0 10px;padding-bottom:6px;border-bottom:3px solid var(--ac);display:inline-block}main h2{font-family:Amiri,serif;color:var(--ac);font-size:24px;margin:24px 0 6px}main h3{font-size:18px;margin:18px 0 4px}
ol{list-style:none;padding:0;margin:8px 0}ol li{position:relative;padding-right:46px;margin:10px 0}ol li::before{content:attr(data-n);position:absolute;right:0;top:2px;width:30px;height:30px;border-radius:50%;background:var(--h);color:#fff;font-weight:700;font-size:14px;display:grid;place-items:center;line-height:1}
ul{padding-right:24px}ul li::marker{color:var(--ac)}blockquote{margin:14px 0;padding:10px 18px;background:var(--tint);border-right:5px solid var(--ac);font-family:Amiri,serif;font-size:19px}hr{border:0;border-top:1px solid var(--ac);margin:24px 20%}
footer{text-align:center;color:#888;font-size:13px;padding:24px}footer img{height:28px;vertical-align:middle;opacity:.8}
@page{size:A4;margin:18mm 16mm}@media print{body{background:#fff}.cover{min-height:auto;height:250mm;page-break-after:always;-webkit-print-color-adjust:exact;print-color-adjust:exact}main{box-shadow:none;margin:0;padding:0 6mm;border-right:6px solid var(--h);max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}main h1{page-break-after:avoid}}
@media(max-width:700px){main{padding:30px 22px;margin:0}.cover h1{font-size:32px}}</style></head><body>
<section class="cover">${cov?`<img class="bk" src="${cov}" alt="">`:''}<div class="k">ملخص ${esc(M.kind)} وفوائده</div><h1>${esc(ct)}</h1>${M.author?`<div class="a">${esc(M.author)}</div>`:''}<div class="by">إعداد: ${esc(M.by)}</div><div class="d">${esc(M.date)}</div>${logo?`<img class="lg" src="${logo}" alt="">`:''}</section>
<main>${body}</main><footer>${logo?`<img src="${logo}" alt=""> `:''}${esc(M.by)} · ${esc(M.date)}</footer></body></html>`}
/* ——— Word ——— */
async function spDocx(M,th,cov){await loadJS('/vendor/docx.min.js');const D=window.docx,T=SP_TH[th],hx=c=>c.replace('#','');
 const run=(t,o={})=>{const parts=String(spInl(t)).split(/(\*\*[^*\n]+?\*\*)/g).filter(Boolean);return parts.map(s=>new D.TextRun(Object.assign({text:s.replace(/^\*\*|\*\*$/g,''),bold:/^\*\*/.test(s)||o.bold,rightToLeft:true,font:o.font||'IBM Plex Sans Arabic',size:o.size||24,color:hx(o.color||T.ink)},o.x||{})))};
 const P=(ch,o={})=>new D.Paragraph(Object.assign({bidirectional:true,alignment:o.align||D.AlignmentType.RIGHT,spacing:{after:o.after==null?120:o.after,before:o.before||0,line:o.line||360},children:ch},o.p||{}));
 const cover=[];if(cov){try{const b=await (await fetch(cov)).arrayBuffer();const im=await spLoadImg(cov);const k=Math.min(260/im.width,360/im.height);cover.push(P([new D.ImageRun({data:b,transformation:{width:Math.round(im.width*k),height:Math.round(im.height*k)}})],{align:D.AlignmentType.CENTER,after:400,before:600}))}catch(e){}}
 const ct=M.title.replace(/^(ملخص|تلخيص|فوائد)( كتاب| برنامج| دورة| محاضرة| بودكاست)?\s*[:：-]?\s*/,'')||M.title;
 cover.push(P(run('ملخص '+M.kind+' وفوائده',{color:T.ac,bold:true,size:28}),{align:D.AlignmentType.CENTER,before:cov?0:2400}));
 cover.push(P(run(ct,{font:'Amiri',size:56,bold:true,color:T.light?T.h:T.bg}),{align:D.AlignmentType.CENTER,after:200}));
 if(M.author)cover.push(P(run(M.author,{size:28,color:'#555555'}),{align:D.AlignmentType.CENTER}));
 cover.push(P(run('إعداد: '+M.by,{size:26}),{align:D.AlignmentType.CENTER,before:900,p:{border:{top:{style:D.BorderStyle.SINGLE,size:12,color:hx(T.ac),space:8}}}}));
 cover.push(P(run(M.date,{size:22,color:'#777777'}),{align:D.AlignmentType.CENTER}));
 const body=[];M.blocks.forEach(b=>{if(b.k==='sp')return;
  if(b.k==='h1')body.push(P(run(b.x,{font:'Amiri',size:36,bold:true,color:T.light?T.h:T.bg}),{before:360,after:160,p:{border:{bottom:{style:D.BorderStyle.SINGLE,size:12,color:hx(T.ac),space:4}},keepNext:true}}));
  else if(b.k==='h2')body.push(P(run(b.x,{font:'Amiri',size:30,bold:true,color:T.ac}),{before:240,after:100,p:{keepNext:true}}));
  else if(b.k==='h3')body.push(P(run(b.x,{size:26,bold:true}),{before:160,after:80,p:{keepNext:true}}));
  else if(b.k==='li')body.push(P([new D.TextRun({text:'●  ',color:hx(T.ac),size:18,rightToLeft:true}),...run(b.x)],{p:{indent:{right:360,hanging:280}}}));
  else if(b.k==='ol')body.push(P([new D.TextRun({text:spAr(b.n)+'.  ',bold:true,color:hx(T.light?T.h:T.bg),size:24,rightToLeft:true,font:'IBM Plex Sans Arabic'}),...run(b.x)],{p:{indent:{right:420,hanging:420}}}));
  else if(b.k==='q')body.push(P(run(b.x,{font:'Amiri',size:27}),{p:{shading:{type:D.ShadingType.CLEAR,fill:hx(T.tint),color:'auto'},border:{right:{style:D.BorderStyle.SINGLE,size:24,color:hx(T.ac),space:8}},indent:{right:200,left:200}}}));
  else if(b.k==='hr')body.push(P([new D.TextRun({text:'❖',color:hx(T.ac)})],{align:D.AlignmentType.CENTER}));
  else body.push(P(run(b.x)))});
 const footer=new D.Footer({children:[P([new D.TextRun({text:M.by+'  ·  ',size:18,color:'888888',rightToLeft:true}),new D.TextRun({children:[D.PageNumber.CURRENT],size:18,color:'888888'})],{align:D.AlignmentType.CENTER})]});
 const header=new D.Header({children:[P(run(M.title.slice(0,80),{size:18,color:T.light?T.h:T.bg,bold:true}),{p:{border:{bottom:{style:D.BorderStyle.SINGLE,size:6,color:hx(T.ac),space:4}}}})]});
 const doc=new D.Document({creator:M.by,title:M.title,styles:{default:{document:{run:{font:'IBM Plex Sans Arabic',rightToLeft:true}}}},sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1200,bottom:1100,left:1100,right:1100}}},children:cover},{properties:{page:{size:{width:11906,height:16838},margin:{top:1300,bottom:1200,left:1200,right:1200}}},headers:{default:header},footers:{default:footer},children:body}]});
 return await D.Packer.toBlob(doc)}
/* ——— نافذة التصدير ——— */
function sheetSpExp(id){const i=S.items.find(x=>x.id===id);if(!i)return;const o=S.spo=Object.assign({f:'pdf',th:'turq',v:i.pro?'pro':'orig',cov:true},S.spo||{});if(!i.pro)o.v='orig';const hasImg=(i.media||[]).some(m=>m.k==='img'&&m.p);
 const seg=(k,opts,cur)=>`<div class="spopt">${opts.map(([v,n])=>`<button type="button" class="${cur===v?'on':''}" data-act="sp_o" data-k="${k}" data-v="${v}" data-id="${id}">${n}</button>`).join('')}</div>`;
 openSheet(`<div class="hd"><h2>⬇ تصدير الملخص</h2><button class="ib" data-act="close">${ic('x')}</button></div><div class="card">
 <b class="bnt">${esc(spTitle(i))}</b>
 <label class="l">النسخة</label>${seg('v',[['pro','✨ المحسّنة'],['orig','الأصل']].filter(x=>x[0]!=='pro'||i.pro),o.v)}
 <label class="l">الصيغة</label>${seg('f',SP_FMT,o.f)}
 ${o.f!=='md'?`<label class="l">التصميم</label><div class="spth">${Object.entries(SP_TH).map(([k,t])=>`<button type="button" class="${o.th===k?'on':''}" data-act="sp_o" data-k="th" data-v="${k}" data-id="${id}"><i style="background:${t.light?'#fff':t.bg};border-color:${t.ac}"><em style="background:${t.ac}"></em></i><span>${t.n}</span></button>`).join('')}</div>
 ${hasImg?`<label class="phchk"><input type="checkbox" id="sp_cov" ${o.cov?'checked':''} onchange="S.spo.cov=this.checked"><span>صورة الغلاف في الصفحة الأولى</span></label>`:''}`:''}
 <button class="btn w" style="margin-top:14px" data-act="sp_go" data-id="${id}" id="sp_go">⬇ صدِّر الملف</button>
 <p class="spnote" id="sp_s">${!i.pro?'لم تُحسَّن هذه البطاقة بعد، فسيُصدَّر الأصل. اضغط «✨ رتّب ونسّق وصحّح» أولاً للحصول على نسخة مرتّبة.':'يُحفظ الملف في جهازك أو تشاركه مباشرة.'}</p></div>`)}
async function spGo(id){const i=S.items.find(x=>x.id===id);if(!i)return;const o=S.spo,b=$('#sp_go'),say=t=>{const e=$('#sp_s');if(e)e.textContent=t};if(b){b.disabled=true;b.innerHTML='<span class="spin"></span> يُجهَّز الملف…'}
 try{const M=spMeta(i,o.v);const cov=o.f!=='md'&&o.cov?await spImgData(M.img):'';const nm='ملخص - '+M.title.replace(/^(ملخص|تلخيص)\s+/,'').replace(/[\\/:*?"<>|#&]/g,'').slice(0,80);let blob,ext,mime;
  if(o.f==='pdf'){blob=await spPdf(M,o.th,cov);ext='pdf';mime='application/pdf'}
  else if(o.f==='docx'){blob=await spDocx(M,o.th,cov);ext='docx';mime='application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
  else if(o.f==='html'){blob=new Blob([spHtml(M,o.th,cov)],{type:'text/html'});ext='html';mime='text/html'}
  else{blob=new Blob(['# '+M.title+'\n'+(M.author?'\n'+M.author+'\n':'')+'\n'+M.md.trim()+'\n\n— إعداد: '+M.by+'\n'],{type:'text/markdown'});ext='md';mime='text/markdown'}
  const f=new File([blob],nm+'.'+ext,{type:mime});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});say('✓ جاهز');return}catch(e){if(e.name==='AbortError'){say('أُلغيت المشاركة، اضغط مرة أخرى للحفظ.');return}}}
  download(f.name,blob);say('✓ نُزّل الملف')}catch(e){say('تعذّر التصدير: '+(e.message||e));toast('تعذّر التصدير: '+(e.message||e))}finally{const bb=$('#sp_go');if(bb){bb.disabled=false;bb.textContent='⬇ صدِّر الملف'}}}
Object.assign(A,{
 sp_make:d=>spMake(d.id,d.ed==='1'),
 sp_org:(d,el)=>spOrg(d&&d.sel,el),
 sp_orgundo:()=>{const P=S.orgPrev;if(!P)return;const ta=$(P.sel);if(ta){ta.value=P.t;ta.dispatchEvent(new Event('input'));S.orgPrev=null;const u=document.querySelector(`.spou[data-for="${P.sel}"]`)||$('#sp_orgu');if(u){u.hidden=false;u.textContent='أُعيد النص كما كان.'}}},
 sp_orgc:d=>spOrgCard(d.id),
 sp_orgcu:d=>{const i=S.items.find(x=>x.id===d.id),P=S.orgCard;if(!i||!P||P.id!==d.id)return;i.text=P.t;i.updated=Date.now();save();S.orgCard=null;toast('أُعيدت البطاقة كما كانت');sheetItem(d.id)},
 sp_view:d=>{S.proOn=d.v==='1'?d.id:null;sheetItem(d.id)},
 sp_exp:d=>sheetSpExp(d.id),
 sp_o:d=>{S.spo=S.spo||{};S.spo[d.k]=d.v;sheetSpExp(d.id)},
 sp_go:d=>spGo(d.id)
});
