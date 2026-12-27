/* ---------- بطاقة النشر: الهوية المعتمدة «الفحمي الزجاجي» بلون لكل تخصص ---------- */
const CARD_PALS={
 'شرعي':{b1:'#4A5A1C',a:'#C9B458',al:'#ECE3A8'},
 'قانوني':{b1:'#3A3A40',a:'#C47A40',al:'#F0C39C',orb:'#6E6E78'},
 'إنساني':{b1:'#4A2A5C',a:'#C79BE8',al:'#E8D2F7'},
 'مهاري':{b1:'#5A3E0A',a:'#F2B84B',al:'#F9DC9C'},
 'فكري':{b1:'#283244',a:'#8FB3E0',al:'#C9DCF4'},'أسري':{b1:'#5C2230',a:'#F08A9B',al:'#F9CDD5'}};
const CARD_GROUP={'الشريعة الإسلامية':'شرعي','الآداب والرقائق والحكمة':'شرعي','القانون':'قانوني','علم النفس':'إنساني','علم الاجتماع':'إنساني','الأسرة':'أسري','التنمية البشرية':'مهاري','الاقتصاد وإدارة الأعمال':'مهاري'};
const cardPal=f=>CARD_PALS[CARD_GROUP[f]||'فكري'],cardGrp=f=>CARD_GROUP[f]||'فكري';
/* تصميم المنشور بحسب المجال (v2.38): التلقائي من مكتبة الفائدة، ويختار يحيى غيره من صفحة النشر فيُحفظ للفائدة */
const PUB_GRPS=[['شرعي','🕌','شرعي'],['قانوني','⚖️','قانوني'],['إنساني','🧠','نفسي واجتماعي'],['أسري','👨‍👩‍👧','أسري'],['فكري','💭','فكري'],['مهاري','🚀','مهاري']];
const pubGrpName=k=>(PUB_GRPS.find(g=>g[0]===k)||[,'',''])[2];
function pubGrpOf(i){const g=i&&(PREFS.pubGrp||{})[i.id];return g&&CARD_PALS[g]?g:cardGrp(i&&i.field)}let PHIL_ICON='متاهة';
const CARD_NOISE=/^\s*[-–]?\s*(الراوي|الصفحة أو الرقم|خلاصة حكم|التخريج|المصدر|المحدث)\s*[:：]/;
function cardParts(i){
 const raw=mdPlain(bodyNoTitle(i)).replace(YTRE,'').replace(/https?:\/\/\S+/g,'').trim();
 let lines=raw.split('\n').map(s=>s.trim());
 lines=lines.filter(s=>!CARD_NOISE.test(s)&&!/^[\[(“"]?\s*(صحيح\s*)?(مسلم|البخاري|متفق عليه|صحيح البخاري|صحيح مسلم|الصحيحة)[^\n]{0,25}[\])”"]?\.?\s*$/.test(s)&&!/^[.\-–]$/.test(s));
 let body=lines.join('\n').replace(/\n{3,}/g,'\n\n').replace(/[“”]/g,'"').trim();
 const tg=String(i.tags||''),gm=tg.match(/(صحيح|حسن لغيره|حسن|ضعيف|منكر|موضوع)/);
 const grade=gm?gm[1]:'';
 const kicker=[i.notebook||i.field,i.topic?i.topic.split('>').pop().trim():''].filter(Boolean).join('  ·  ');
 const ttl=i.title&&!nrm(body).startsWith(nrm(i.title).slice(0,12))?i.title:'';
 const isMe=a=>/^يحي[ىي]?\s+(عبد\s?الله\s+)?الحربي$/.test(String(a||'').trim());
 const au=isMe(i.author)?'يحيى الحربي':String(i.author||'').trim(),src=String(i.source||'').trim(),vol=String(i.volume||'').trim();
 let cite='';if(src){cite=src+(vol?(/^\d+$/.test(vol)?' · '+vol:'، '+vol):'');if(au&&au!==src)cite+=' - '+au}else if(au)cite=au;
 return {body,grade,kicker,ttl,cite}}
const CW=1080,CH=1350;
function cvs(h){const c=document.createElement('canvas');c.width=CW;c.height=h||CH;return [c,c.getContext('2d')]}
function wrapT(x,t,font,maxW){x.font=font;const out=[];t.split('\n').forEach(p=>{if(!p.trim()){out.push('');return}let cur='';p.split(/\s+/).forEach(w=>{const tr=cur?cur+' '+w:w;if(x.measureText(tr).width>maxW&&cur){out.push(cur);cur=w}else cur=tr});out.push(cur)});return out}
function fitT(x,t,fam,w,maxW,maxH,start,min,lhK){let fs=start,ls=wrapT(x,t,`${w} ${fs}px ${fam}`,maxW);const H=()=>ls.reduce((a,l)=>a+(l?fs*lhK:fs*lhK*.5),0);while(H()>maxH&&fs>min){fs-=2;ls=wrapT(x,t,`${w} ${fs}px ${fam}`,maxW)}return {fs,ls,h:H()}}
async function loadF(){await quillReady();if(!(NAMEAR.complete&&NAMEAR.naturalWidth))await new Promise(r=>{NAMEAR.onload=r;NAMEAR.onerror=r;setTimeout(r,4000)});try{await Promise.all(['700 60px Amiri','400 40px Amiri','500 30px "IBM Plex Sans Arabic"','600 30px "IBM Plex Sans Arabic"','700 30px "IBM Plex Sans Arabic"'].map(f=>document.fonts.load(f)))}catch(e){}}
function pill(x,cx,cy,txt,font,fg,bg,bd,align){x.font=font;const w=x.measureText(txt).width+44,h=50;const left=align==='right'?cx-w:align==='left'?cx:cx-w/2;x.fillStyle=bg;x.beginPath();x.roundRect(left,cy-h/2,w,h,25);x.fill();if(bd){x.strokeStyle=bd;x.lineWidth=1.5;x.stroke()}x.fillStyle=fg;const ta=x.textAlign;x.textAlign='center';x.fillText(txt,left+w/2,cy+10);x.textAlign=ta;return w}

const QLOGO='<span class="qlogo" aria-hidden="true"><img class="qimg" src="data:image/png;base64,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" alt="" decoding="sync" loading="eager" width="54" height="42"></span>';
const QUILL=new Image();QUILL.src='/quill.png';const NAMEAR=new Image();NAMEAR.src='/name-ar.png';
async function quillReady(){if(QUILL.complete&&QUILL.naturalWidth)return;await new Promise(r=>{QUILL.onload=r;QUILL.onerror=r})}
function tintQuill(col,h,col2){const w=Math.round(h*QUILL.naturalWidth/QUILL.naturalHeight),c=document.createElement('canvas');c.width=w;c.height=h;const t=c.getContext('2d');t.drawImage(QUILL,0,0,w,h);t.globalCompositeOperation='source-in';const g=t.createLinearGradient(0,h,w,0);g.addColorStop(0,col);g.addColorStop(1,col2||'#FFFFFF');t.fillStyle=g;t.fillRect(0,0,w,h);return c}
/* شارة المشروع: ريشة «يحيى» + «معين المعرفة» */
function brand(x,cx,cy,col,txtCol,size,align,col2){const q=tintQuill(col,size,col2),fs=Math.round(size*.6);x.font=`700 ${fs}px Amiri`;const tw=x.measureText('معين المعرفة').width,gap=Math.round(size*.18),W=q.width+gap+tw;
 const right=align==='right'?cx:align==='left'?cx+W:cx+W/2;x.drawImage(q,right-q.width,cy-size/2,q.width,size);
 const ta=x.textAlign,dir=x.direction;x.direction='rtl';x.textAlign='right';x.fillStyle=txtCol;x.fillText('معين المعرفة',right-q.width-gap,cy+fs*.38);x.textAlign=ta;x.direction=dir;return W}

function islamicBg(x,W,H,col,al){const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');q.strokeStyle=col;q.lineWidth=2;q.lineJoin='round';const S=150,r=58;
 for(let gy=-S;gy<H+S;gy+=S)for(let gx=-S;gx<W+S;gx+=S){[[gx,gy],[gx+S/2,gy+S/2]].forEach(([cx,cy],t)=>{q.save();q.translate(cx,cy);const rr=t?r*.62:r;q.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,d=k%2?rr*.72:rr;q.lineTo(d*Math.cos(a),d*Math.sin(a))}q.closePath();q.stroke();if(!t){q.beginPath();for(let k=0;k<2;k++){q.save();q.rotate(k*Math.PI/4);q.rect(-rr*.48,-rr*.48,rr*.96,rr*.96);q.restore()}q.stroke();q.beginPath();q.arc(0,0,rr*.22,0,7);q.stroke()}q.restore()});
  q.beginPath();q.moveTo(gx+r,gy);q.lineTo(gx+S-r,gy);q.moveTo(gx,gy+r);q.lineTo(gx,gy+S-r);q.stroke()}
 q.globalCompositeOperation='destination-in';const g=q.createRadialGradient(W,H,0,W,H,W*.95);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.45,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,W,H);
 x.save();x.globalAlpha=al;x.drawImage(o,0,0);x.restore()}
function cardIcon(x,k,cx,cy,s,col,lw){if(k==='فكري')k=PHIL_ICON;x.save();x.translate(cx,cy);x.scale(s/100,s/100);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw*100/s;x.lineCap='round';x.lineJoin='round';const B=()=>x.beginPath(),S=()=>x.stroke();
 if(k==='متاهة'){for(let r=10;r<=46;r+=12){B();x.arc(0,0,r,(r/12)*0.9,(r/12)*0.9+Math.PI*1.7);S()}B();x.arc(0,0,3.5,0,7);x.fill()}
 else if(k==='بومة'){B();x.moveTo(-32,-50);x.lineTo(-20,-37);x.quadraticCurveTo(0,-43,20,-37);x.lineTo(32,-50);x.lineTo(33,-18);x.bezierCurveTo(40,12,28,36,0,42);x.bezierCurveTo(-28,36,-40,12,-33,-18);x.closePath();S();[-1,1].forEach(d=>{B();x.arc(d*13,-18,11,0,7);S();B();x.arc(d*13,-18,4.2,0,7);x.fill();B();x.moveTo(d*30,-6);x.bezierCurveTo(d*36,10,d*30,26,d*16,34);S()});B();x.moveTo(-4,-9);x.lineTo(4,-9);x.lineTo(0,-1);x.closePath();x.fill();[[0,10],[-10,18],[10,18],[0,26],[-10,34],[10,34]].forEach(([a,b])=>{B();x.moveTo(a-4.5,b-2.5);x.lineTo(a,b+2);x.lineTo(a+4.5,b-2.5);S()});B();x.moveTo(-40,48);x.lineTo(40,48);S();[-8,8].forEach(d=>{B();x.moveTo(d-4,42);x.lineTo(d-4,48);x.moveTo(d+4,42);x.lineTo(d+4,48);S()})}
 else if(k==='كتاب'){B();x.moveTo(0,-2);x.quadraticCurveTo(-24,-14,-46,-6);x.lineTo(-46,36);x.quadraticCurveTo(-24,28,0,40);x.quadraticCurveTo(24,28,46,36);x.lineTo(46,-6);x.quadraticCurveTo(24,-14,0,-2);x.lineTo(0,40);S();[[-38,6],[-38,16],[-38,26]].forEach(([a,b])=>{B();x.moveTo(a,b);x.quadraticCurveTo(-22,b-6,-8,b+2);x.moveTo(-a,b);x.quadraticCurveTo(22,b-6,8,b+2);S()});[-70,-45,-20,0,20,45,70].forEach(d=>{const r=d*Math.PI/180;B();x.moveTo(Math.sin(r)*22,-16-Math.cos(r)*8);x.lineTo(Math.sin(r)*36,-16-Math.cos(r)*30);S()})}
 else if(k==='بوصلة'){B();x.arc(0,0,44,0,7);S();B();x.arc(0,0,36,0,7);S();for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%4?4:8;B();x.moveTo(36*Math.cos(a),36*Math.sin(a));x.lineTo((36-l)*Math.cos(a),(36-l)*Math.sin(a));S()}B();x.moveTo(0,-30);x.lineTo(8,0);x.lineTo(0,30);x.lineTo(-8,0);x.closePath();S();B();x.moveTo(0,-30);x.lineTo(8,0);x.lineTo(-8,0);x.closePath();x.fill();B();x.moveTo(-30,0);x.lineTo(0,6);x.lineTo(30,0);x.lineTo(0,-6);x.closePath();S();B();x.arc(0,0,3.5,0,7);x.fill()}
 else if(k==='فانوس'){B();x.moveTo(0,-52);x.lineTo(0,-46);S();B();x.arc(0,-49,5,0,7);S();B();x.moveTo(-12,-42);x.lineTo(12,-42);x.lineTo(20,-30);x.lineTo(-20,-30);x.closePath();S();B();x.moveTo(-20,-30);x.lineTo(-26,-20);x.lineTo(-22,26);x.lineTo(22,26);x.lineTo(26,-20);x.lineTo(20,-30);S();B();x.moveTo(-26,-20);x.lineTo(26,-20);x.moveTo(-8,-20);x.lineTo(-7,26);x.moveTo(8,-20);x.lineTo(7,26);S();B();x.moveTo(-22,26);x.lineTo(-14,38);x.lineTo(14,38);x.lineTo(22,26);S();B();x.moveTo(0,-8);x.bezierCurveTo(9,2,6,14,0,16);x.bezierCurveTo(-6,14,-9,2,0,-8);x.fill();B();x.moveTo(-6,38);x.lineTo(0,48);x.lineTo(6,38);S()}
 else if(k==='ميزان2'){B();x.arc(0,-50,5,0,7);S();B();x.moveTo(0,-45);x.lineTo(0,40);S();B();x.moveTo(-46,-34);x.quadraticCurveTo(0,-44,46,-34);S();[-1,1].forEach(d=>{const ex=d*46;B();x.arc(ex,-34,3,0,7);x.fill();B();x.moveTo(ex,-34);x.lineTo(ex-16,6);x.moveTo(ex,-34);x.lineTo(ex,6);x.moveTo(ex,-34);x.lineTo(ex+16,6);S();B();x.moveTo(ex-20,6);x.lineTo(ex+20,6);x.arc(ex,6,20,0,Math.PI);x.closePath();S()});B();x.moveTo(-6,30);x.lineTo(6,30);x.lineTo(10,40);x.lineTo(-10,40);x.closePath();S();B();x.roundRect(-22,40,44,6,2);S();B();x.roundRect(-30,46,60,6,2);S()}
 else if(k==='مطرقة'){x.save();x.translate(8,4);x.rotate(Math.PI/4.2);B();x.roundRect(-30,-44,60,26,6);S();B();x.moveTo(-30,-38);x.lineTo(-38,-38);x.lineTo(-38,-24);x.lineTo(-30,-24);x.moveTo(30,-38);x.lineTo(38,-38);x.lineTo(38,-24);x.lineTo(30,-24);S();B();x.roundRect(-4,-18,8,62,3);S();x.restore();B();x.roundRect(-6,34,56,12,4);S();B();x.moveTo(-14,48);x.lineTo(58,48);S()}
 else if(k==='شرعي'){B();for(let i=0;i<2;i++){x.save();x.rotate(i*Math.PI/4);x.rect(-31,-31,62,62);x.restore()}S();B();x.arc(0,0,19,0,7);S();B();x.arc(0,0,9,0,7);S();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;B();x.arc(46*Math.cos(a),46*Math.sin(a),2.6,0,7);x.fill()}}
 else if(k==='قانوني'){B();x.moveTo(0,-44);x.lineTo(0,38);x.moveTo(-22,42);x.lineTo(22,42);x.moveTo(-40,-30);x.lineTo(40,-30);S();B();x.arc(0,-44,5,0,7);S();[-1,1].forEach(d=>{B();x.moveTo(d*40,-30);x.lineTo(d*40-14,4);x.moveTo(d*40,-30);x.lineTo(d*40+14,4);S();B();x.moveTo(d*40-18,4);x.quadraticCurveTo(d*40,24,d*40+18,4);x.closePath();S()})}
 else if(k==='إنساني'){B();x.moveTo(-14,44);x.lineTo(-14,26);x.bezierCurveTo(-40,16,-44,-14,-34,-30);x.bezierCurveTo(-22,-50,14,-52,30,-34);x.bezierCurveTo(40,-22,38,-10,36,-2);x.lineTo(44,12);x.lineTo(36,14);x.lineTo(36,26);x.bezierCurveTo(36,32,30,34,22,32);x.lineTo(18,32);x.lineTo(18,44);S();const N=[[-14,-22],[8,-30],[18,-10],[-4,-4],[-20,0]];B();[[0,1],[1,2],[2,3],[3,0],[3,4],[4,0]].forEach(([a,b])=>{x.moveTo(N[a][0],N[a][1]);x.lineTo(N[b][0],N[b][1])});S();N.forEach(([a,b])=>{B();x.arc(a,b,4.2,0,7);x.fill()})}
 else if(k==='أسري'){const P=(px,py,r)=>{B();x.arc(px,py-r*1.5,r*.62,0,7);S();B();x.arc(px,py+r*.9,r*1.15,Math.PI*1.08,Math.PI*1.92);S()};P(-27,0,16);P(27,0,16);P(0,14,11);B();x.moveTo(0,-30);x.bezierCurveTo(-6,-38,-16,-33,-11,-24);x.lineTo(0,-14);x.lineTo(11,-24);x.bezierCurveTo(16,-33,6,-38,0,-30);x.fill()}
 else if(k==='مهاري'){B();x.arc(0,-12,26,Math.PI*.78,Math.PI*2.22);x.lineTo(10,20);x.lineTo(-10,20);x.closePath();S();B();x.moveTo(-10,27);x.lineTo(10,27);x.moveTo(-7,34);x.lineTo(7,34);S();B();x.moveTo(-7,-8);x.lineTo(0,-18);x.lineTo(7,-8);x.moveTo(0,-18);x.lineTo(0,14);S();[[-1,-1],[1,-1],[-1.35,.1],[1.35,.1],[0,-1.4]].forEach(([a,b])=>{B();x.moveTo(a*30,-12+b*30);x.lineTo(a*40,-12+b*40);S()})}
 else{B();x.moveTo(-34,-36);x.lineTo(34,-36);x.moveTo(-28,-28);x.lineTo(28,-28);x.moveTo(-22,-28);x.lineTo(-22,32);x.moveTo(22,-28);x.lineTo(22,32);x.moveTo(-8,-22);x.lineTo(-8,26);x.moveTo(8,-22);x.lineTo(8,26);x.moveTo(-30,32);x.lineTo(30,32);x.moveTo(-38,42);x.lineTo(38,42);S();B();x.moveTo(-36,-36);x.lineTo(0,-50);x.lineTo(36,-36);S()}
 x.restore()}
function socIco(x,k,cx,cy,col){x.save();x.translate(cx,cy);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2.4;x.lineCap='round';x.beginPath();
 if(k==='ig'){x.roundRect(-13,-13,26,26,8);x.stroke();x.beginPath();x.arc(0,0,6,0,7);x.stroke();x.beginPath();x.arc(7.5,-7.5,1.8,0,7);x.fill()}
 else if(k==='tt'){x.moveTo(3,-13);x.lineTo(3,6);x.stroke();x.beginPath();x.arc(-3,6,6,0,7);x.stroke();x.beginPath();x.moveTo(3,-13);x.quadraticCurveTo(5,-5,13,-4);x.stroke()}
 else{x.roundRect(-16,-11,32,22,7);x.stroke();x.beginPath();x.moveTo(-4,-5.5);x.lineTo(-4,5.5);x.lineTo(6,0);x.closePath();x.fill()}x.restore()}
const SIG_FONTS={a:{ar:'700 44px Amiri',en:'600 17px Cinzel',ls:'5px',dy:-2},b:{ar:'700 44px "Aref Ruqaa"',en:'600 21px "Cormorant Garamond"',ls:'4px',dy:-2},c:{ar:'600 40px "El Messiri"',en:'500 15px Montserrat',ls:'6px',dy:0},d:{ar:'500 36px Alexandria',en:'500 15px Montserrat',ls:'6px',dy:0}};let SIG_F='logo',SIG_EN=false;
function sigFooter(x,W,H,PAL){const F=SIG_FONTS[SIG_F]||SIG_FONTS.a,cy=H-172,FH=108,q=tintQuill(PAL.a,FH,PAL.al);
 const FA=SIG_EN?F.ar:F.ar.replace(/(\d+)px/,(m,n)=>Math.round(n*1.3)+'px');x.direction='rtl';x.textAlign='right';x.font=FA;const aw=x.measureText('يحيى الحربي').width;x.direction='ltr';x.font=F.en;x.letterSpacing=F.ls;const ew=SIG_EN?x.measureText('YAHYA ALHARBI').width:0;x.letterSpacing='0px';
 const LG=SIG_F==='logo'&&NAMEAR.naturalWidth,NH=56,nw=LG?Math.round(NAMEAR.naturalWidth*NH/NAMEAR.naturalHeight):0;const tw=LG?nw:Math.max(aw,ew),gap=24,tot=q.width+gap*2+2+tw,R=W/2+tot/2;
 x.save();x.shadowColor=PAL.a+'55';x.shadowBlur=9;x.drawImage(q,R-q.width,cy-FH/2,q.width,FH);x.restore();x.fillStyle=PAL.a+'88';x.fillRect(R-q.width-gap-2,cy-36,2,72);
 const tx=R-q.width-gap*2-2,cx2=tx-tw/2;if(LG){const o=document.createElement('canvas');o.width=nw;o.height=NH;const t=o.getContext('2d');t.drawImage(NAMEAR,0,0,nw,NH);t.globalCompositeOperation='source-in';t.fillStyle='#FFFFFF';t.fillRect(0,0,nw,NH);x.drawImage(o,tx-nw,cy-NH/2-8);x.save();x.direction='rtl';x.textAlign='right';x.font='600 25px "IBM Plex Sans Arabic"';const my=cy+50,WD=['حكمة','بناء','أثر'],ws=WD.map(w=>x.measureText(w).width),gp=(nw-ws[0]-ws[1]-ws[2])/2*.6,tot=ws[0]+ws[1]+ws[2]+gp*2;let px=tx-(nw-tot)/2;WD.forEach((w,k)=>{x.fillStyle=PAL.al;x.fillText(w,px,my);px-=ws[k];if(k<2){x.fillStyle=PAL.a;x.beginPath();x.arc(px-gp/2,my-8,3,0,7);x.fill();px-=gp}});x.restore()}else{x.textAlign='center';x.direction='rtl';x.fillStyle='#FFFFFF';x.font=FA;x.fillText('يحيى الحربي',cx2,cy+(SIG_EN?F.dy:18));
 if(SIG_EN){x.direction='ltr';x.fillStyle=PAL.al;x.font=F.en;x.letterSpacing=F.ls;x.fillText('YAHYA ALHARBI',cx2+parseFloat(F.ls)/2,cy+36);x.letterSpacing='0px';x.direction='rtl'}}
 // شريط الحسابات
 const sy=H-72;x.fillStyle='rgba(0,0,0,.38)';x.fillRect(0,sy,W,72);const sg=x.createLinearGradient(0,0,W,0);sg.addColorStop(0,'rgba(0,0,0,0)');sg.addColorStop(.5,PAL.a);sg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(0,sy,W,1.5);
 x.font='600 24px "IBM Plex Sans Arabic"';x.direction='ltr';x.textAlign='left';const h1='@yahya_alharbi84',h2='@yahya_alharbi',w1=x.measureText(h1).width,w2=x.measureText(h2).width,isz=34,sp=14,sep=46;
 const total=isz*2+8+sp+w1+sep+isz+sp+w2;let px=W/2-total/2;const my=sy+36;
 socIco(x,'ig',px+isz/2,my,PAL.al);px+=isz+8;socIco(x,'tt',px+isz/2,my,PAL.al);px+=isz+sp;x.fillStyle='rgba(255,255,255,.92)';x.fillText(h1,px,my+9);px+=w1;
 x.fillStyle=PAL.a;x.beginPath();x.arc(px+sep/2,my,3,0,7);x.fill();px+=sep;socIco(x,'yt',px+isz/2,my,PAL.al);px+=isz+sp;x.fillStyle='rgba(255,255,255,.92)';x.fillText(h2,px,my+9);
 x.direction='rtl';x.textAlign='center'}
/* قياسات الستوري: اعتمد يحيى «a» (إطار أوسع وخط أكبر) في 25 ديسمبر 2026؛ «old» القديمة و«b» بلا إطار للمقارنة */
const STORY_V={old:{t:210,b:240,mx:70,hg:176,fr:268,px:130,fx:70,fn:30},a:{t:150,b:150,mx:34,hg:150,fr:236,px:80,fx:82,fn:32,lh:1.7},b:{t:150,b:150,mx:26,hg:138,fr:236,px:44,fx:86,fn:32,lh:1.68,nobox:1}};
function storyV(){return STORY_V[S.storyPrev||PREFS.storyV||'a']||STORY_V.a}
async function drawCard(i,o={}){await loadF();if(o.text&&String(o.text).trim()!==cardText0(i).trim()){const L=String(o.text).trim().split('\n');const t=(L.shift()||'').trim();i=Object.assign({},i,{title:t||i.title,text:L.join('\n').trim()||i.text})}const GK0=o.grp&&CARD_PALS[o.grp]?o.grp:pubGrpOf(i);const PAL=CARD_PALS[GK0];const P=cardParts(i),ST=!!o.story,[c,x]=cvs(ST?1920:CH),W=CW,H=ST?1920:CH,T=ST?storyV().t:0,B=ST?storyV().b:0,SV=ST?storyV():null;
 x.fillStyle='#141619';x.fillRect(0,0,W,H);
 const orb=(cx,cy,r,col)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)};
 orb(W*.92,H*.08,620,(PAL.orb||PAL.a)+'8c');orb(W*.05,H*.95,700,PAL.b1+'cc');orb(W*.5,H*.5,500,'rgba(255,255,255,.04)');
 // شبكة نقاط خفيفة
 x.fillStyle='rgba(255,255,255,.05)';for(let a=60;a<W;a+=40)for(let b=60;b<H;b+=40){x.beginPath();x.arc(a,b,1.2,0,7);x.fill()}
 // بطاقة زجاجية
  // علامة مائية للتخصص
 const GK=GK0;if(GK==='شرعي')islamicBg(x,W,H,PAL.al,.30);x.save();x.globalAlpha=GK==='شرعي'?0:.22;x.translate(W*.80,H*.70);x.rotate(-.18);cardIcon(x,GK==='قانوني'?'ميزان2':GK,0,0,560,PAL.al,6);x.restore();
 const bx=SV?SV.mx:70,HG=SV?SV.hg:176,by=T+HG,bw=W-2*bx,bh=H-T-B-HG-(SV?SV.fr:268),hc=!!(P.cite||P.grade);if(!(SV&&SV.nobox)){x.fillStyle='rgba(255,255,255,.07)';x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1.5;x.beginPath();x.roundRect(bx,by,bw,bh,44);x.fill();x.stroke();
 let g=x.createLinearGradient(bx,by,bx,by+140);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw,140,44);x.fill()}else{x.fillStyle=PAL.a;x.globalAlpha=.55;x.fillRect(bx+40,by,bw-80,1.5);x.fillRect(bx+40,by+bh,bw-80,1.5);x.globalAlpha=1}
 x.direction='rtl';x.textAlign='center';
 // الترويسة فوق البطاقة
 // شارة التخصص على حافة البطاقة
 {const mg=x.createLinearGradient(W/2,by-50,W/2,by+50);mg.addColorStop(0,PAL.b1);mg.addColorStop(1,'#141619');x.fillStyle=mg;x.beginPath();x.arc(W/2,by,50,0,7);x.fill();x.strokeStyle=PAL.a;x.lineWidth=2.5;x.stroke();cardIcon(x,GK,W/2,by,66,PAL.al,3.6)}
 {x.font='700 50px Amiri';x.fillStyle='#FFFFFF';x.fillText('معين المعرفة',W/2,T+88);const tw=x.measureText('معين المعرفة').width;x.fillStyle=PAL.a;[-1,1].forEach(d=>{x.fillRect(W/2+d*(tw/2+22)-(d<0?60:0),T+73,60,1.5);x.beginPath();x.arc(W/2+d*(tw/2+16),T+74,3,0,7);x.fill()})}
 const BIG=SV&&SV!==STORY_V.old;x.fillStyle=PAL.al;x.font=`600 ${BIG?32:26}px "IBM Plex Sans Arabic"`;x.fillText(P.kicker,W/2,by+(BIG?98:92));
 let top=by+(BIG?140:130);if(P.ttl){pill(x,W/2,top+10,P.ttl,`600 ${BIG?35:28}px "IBM Plex Sans Arabic"`,PAL.al,PAL.a+'2e',PAL.al+'99','center');top+=BIG?82:70}
 let NH=0,nL=null,nfs=SV&&SV!==STORY_V.old?33:25;const NF=n=>`500 ${n}px "IBM Plex Sans Arabic"`,nt=String(o.note||'').trim(),ntt=String(o.noteTitle||'').trim();
 if(nt){const calc=()=>{nL=wrapT(x,nt,NF(nfs),bw-150);NH=34+(ntt?46:0)+nL.reduce((a,l)=>a+(l?nfs*1.6:nfs*.6),0)};calc();const NM=SV&&SV!==STORY_V.old?420:360;while(NH>NM&&nfs>20){nfs--;calc()}while(NH>NM&&nL.length>1){nL.pop();NH=34+(ntt?46:0)+nL.reduce((a,l)=>a+(l?nfs*1.6:nfs*.6),0)}}
 const CBH=hc?150:0,bot=by+bh-48-(NH?NH+16:0),f=fitT(x,P.body,'"IBM Plex Sans Arabic"','700',bw-(SV?SV.px:130),bot-top-CBH,SV?SV.fx:62,SV?SV.fn:30,SV?SV.lh||1.75:1.75);let y=top+(bot-top-f.h-CBH)/2+f.fs;
 x.fillStyle='#FFFFFF';x.font=`700 ${f.fs}px "IBM Plex Sans Arabic"`;const LH=SV&&SV.lh||1.75;f.ls.forEach(l=>{if(l)x.fillText(l,W/2,y);y+=l?f.fs*LH:f.fs*.85});
 // التوثيق داخل البطاقة في مستطيل زجاجي
 if(hc){const fy=Math.min(bot-26,y-f.fs*LH+f.fs*.35+112),cf='500 27px "IBM Plex Sans Arabic"',gf='600 24px "IBM Plex Sans Arabic"';x.font=cf;let cw=P.cite?x.measureText(P.cite).width:0;const maxC=bw-200;if(cw>maxC){let t=P.cite;while(x.measureText(t+'…').width>maxC&&t.length>4)t=t.slice(0,-1);P.cite=t+'…';cw=x.measureText(P.cite).width}
  x.font=gf;const gw=P.grade?x.measureText(P.grade).width+36:0,inner=gw+(P.grade&&P.cite?18:0)+cw,BW=inner+56,BH=66,L=W/2-BW/2;
  x.fillStyle=PAL.a;[-1,1].forEach(d=>{const ex=W/2+d*(inner/2+18);x.beginPath();x.arc(ex,fy,3,0,7);x.fill();x.fillRect(d<0?ex-44:ex+8,fy-.75,36,1.5)});
  let rx=W/2+inner/2;if(P.grade){x.fillStyle=PAL.al;x.beginPath();x.roundRect(rx-gw,fy-19,gw,38,19);x.fill();x.fillStyle='#141619';x.font=gf;x.textAlign='center';x.fillText(P.grade,rx-gw/2,fy+8);rx-=gw+18}
  if(P.cite){x.textAlign='right';x.direction='rtl';x.fillStyle='rgba(255,255,255,.92)';x.font=cf;x.fillText(P.cite,rx,fy+9)}x.textAlign='center'}
 // ملاحظة الإيضاح داخل البطاقة
 if(nL){let ny=by+bh-40-NH;const lw=bw-240;x.fillStyle=PAL.a;x.globalAlpha=.7;x.fillRect(W/2-lw/2,ny,lw,1.2);x.globalAlpha=1;x.beginPath();x.arc(W/2,ny+.6,4,0,7);x.fill();ny+=34;
  if(ntt){x.fillStyle=PAL.al;x.font=`600 ${SV&&SV!==STORY_V.old?32:26}px "IBM Plex Sans Arabic"`;x.fillText(ntt,W/2,ny+20);ny+=46}
  x.fillStyle='rgba(255,255,255,.86)';x.font=NF(nfs);nL.forEach(l=>{if(l){x.fillText(l,W/2,ny+nfs);ny+=nfs*1.6}else ny+=nfs*.6})}
 // الشعار وشريط الحسابات
 sigFooter(x,W,H-B,PAL);
 return new Promise(r=>c.toBlob(r,o.jpeg?'image/jpeg':'image/png',.93))}
async function shareCard(i){
 const b=await drawCard(i);const f=new File([b],'فائدة.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 download('فائدة.png',b);toast('نُزّلت البطاقة')}
function packIdea(a){return `# حزمة لمختبر الأفكار — ${new Date().toLocaleDateString('ar')}
(مرسَلة من معين المعرفة. المطلوب: قيّم كل خاطرة، واربطها بسجل الخواطر، واقترح مخرجاً لكل منها.)

${a.map((i,n)=>`## خاطرة ${n+1}\n${i.text}\n- المجال: ${i.field} | الموضوع: ${i.topic||'-'} | الدرجة: ${i.degree}\n${srcLine(i)?'- المصدر: '+srcLine(i)+'\n':''}`).join('\n')}`}
function packContent(a){return `# حزمة لوكيل المحتوى العربي
المطلوب: حوّل الفوائد التالية إلى محتوى (اختر النمط المناسب: ريل / كاروسيل / كابشن / ستوري)، بلغتي المعتمدة، مع نسبة كل فائدة لمصدرها وعدم نسبة «خاطرتي» لأحد.

${a.map((i,n)=>`${n+1}. ${i.text}\n   [${i.field} · ${i.topic||'-'} · ${i.degree}${srcLine(i)?' · '+srcLine(i):''}]`).join('\n\n')}`}

/* ---------- نسخ التوثيق بالأساليب العلمية ---------- */
const CSTYLES=[['ar','حاشية عربية'],['apa','APA'],['chi','Chicago'],['osc','OSCOLA']];
let cpStyle=localStorage.getItem('cpstyle')||'ar';
const CNEED={ar:{'كتاب':['author','title'],'بحث/مقال':['author','title','journal'],'نص تشريعي':['law','art'],'حكم قضائي':['court','no'],'حديث':['src','no'],'آية':['sura','aya']},
 apa:{'كتاب':['author','title','year','publisher'],'بحث/مقال':['author','title','journal','year'],'نص تشريعي':['law','year'],'حكم قضائي':['court','no','year'],'حديث':['src','no'],'آية':['sura','aya']},
 chi:{'كتاب':['author','title','publisher','year'],'بحث/مقال':['author','title','journal','year'],'نص تشريعي':['law','year'],'حكم قضائي':['court','no','year'],'حديث':['src','no'],'آية':['sura','aya']},
 osc:{'كتاب':['author','title','publisher','year'],'بحث/مقال':['author','title','journal','year'],'نص تشريعي':['law','no','year'],'حكم قضائي':['court','no','year'],'حديث':['src','no'],'آية':['sura','aya']}};
const invName=n=>{n=String(n||'').trim();if(!n||n.includes('،')||n.includes(','))return n;const w=n.split(/\s+/);if(w.length<2||/^(ابن|أبو|ابو|أبي)$/.test(w[0]))return n;return w[w.length-1]+'، '+w.slice(0,-1).join(' ')};
function cite(i,st,bib){if(bib&&refHas(i.ref)&&['كتاب','بحث/مقال','محاضرة'].includes(i.type)){const r2=Object.assign({},i.ref,{author:invName(i.ref.author)});if(i.type==='كتاب'){r2.page='';r2.vol=''}i=Object.assign({},i,{ref:r2})}const r=i.ref||{},t=i.type,g=k=>String(r[k]||'').trim(),J=(...a)=>a.filter(Boolean).join('، '),P=(x,a,b)=>x?a+x+(b||''):'';
 if(!refHas(i.ref))return{txt:srcLine(i),miss:[],old:true};
 const need=t==='حديث'?(isSahih(g('src'))?['src','no']:['src','no','editor','grade']):((CNEED[st]||{})[t]||[]);const miss=need.filter(k=>!g(k)).map(k=>(refKeys(t).find(x=>x[0]===k)||[k,k])[1].replace(/\s*\(.*\)$/,''));
 const ed=g('edition')?'ط'+g('edition').replace(/^ط\s*/,''):'';let txt='';
 switch(t){
  case 'كتاب':
   if(st==='ar')txt=J(g('author'),g('title'),P(g('editor'),'تحقيق: '))+(g('publisher')||g('year')||ed?` (${[g('place')&&g('publisher')?g('place')+': '+g('publisher'):g('publisher')||g('place'),ed,g('year')].filter(Boolean).join('، ')})`:'')+(g('vol')||g('page')?'، '+J(P(g('vol'),'ج'),P(g('page'),'ص')):'')+'.';
   else if(st==='apa')txt=`${invName(g('author'))}. (${g('year')||'د.ت'}). ${g('title')}${g('editor')?` (تحقيق ${g('editor')})`:''}${ed?` (${ed})`:''}. ${g('publisher')}.`;
   else if(st==='chi'&&bib)txt=`${invName(g('author'))}. ${g('title')}.${g('editor')?' تحقيق '+g('editor')+'.':''}${ed?' '+ed+'.':''} ${[g('publisher'),g('year')].filter(Boolean).join('، ')}.`;
   else if(st==='chi')txt=J(g('author'),g('title'),P(g('editor'),'تحقيق '))+` (${[g('publisher'),g('year')].filter(Boolean).join('، ')})`+(g('vol')||g('page')?'، '+(g('vol')?g('vol')+': ':'')+g('page'):'')+'.';
   else txt=`${g('author')}، ${g('title')} (${[g('editor')?g('editor')+' محقق':'',ed,[g('publisher'),g('year')].filter(Boolean).join(' ')].filter(Boolean).join('، ')})`+(g('vol')?' ج'+g('vol')+'،':'')+(g('page')?' '+g('page'):'');break;
  case 'بحث/مقال':
   if(st==='apa')txt=`${invName(g('author'))}. (${g('year')||'د.ت'}). ${g('title')}. ${g('journal')}${g('vol')?'، '+g('vol'):''}${g('issue')?`(${g('issue')})`:''}${g('pages')?'، '+g('pages'):''}.${g('url')?' '+g('url'):''}`;
   else if(st==='chi'&&bib)txt=`${g('author')}. «${g('title')}». ${g('journal')}${g('vol')?' '+g('vol'):''}${g('issue')?'، ع '+g('issue'):''}${g('year')?` (${g('year')})`:''}${g('pages')?': '+g('pages'):''}.`;
   else if(st==='chi')txt=`${g('author')}، «${g('title')}»، ${g('journal')}${g('vol')?' '+g('vol'):''}${g('issue')?'، ع '+g('issue'):''}${g('year')?` (${g('year')})`:''}${g('pages')?': '+g('pages'):''}.`;
   else if(st==='osc')txt=`${g('author')}، «${g('title')}» (${g('year')}) ${g('vol')} ${g('journal')}${g('pages')?' '+g('pages'):''}`;
   else txt=J(g('author'),`«${g('title')}»`,g('journal'),P(g('vol'),'مج'),P(g('issue'),'ع'),g('year'),P(g('pages'),'ص'))+'.';break;
  case 'آية':txt=st==='apa'?`القرآن الكريم، ${g('sura').replace(/^سورة\s*/,'')}: ${g('aya')}.`:st==='ar'?`[${g('sura').replace(/^سورة\s*/,'')}: ${g('aya')}]`:`القرآن الكريم، سورة ${g('sura').replace(/^سورة\s*/,'')}، الآية ${g('aya')}.`;break;
  case 'حديث':txt=bib?(isSahih(g('src'))?hadSrc(g('src'))+'.':J(g('src'),g('editor')?'تحقيق: '+g('editor'):'')+'.'):hadCite(g);break;
  case 'نص تشريعي':{const L=g('law')+(g('no')?` رقم (${g('no')})`:'')+(g('year')?` لسنة ${g('year')}`:'');
   if(st==='osc')txt=`${g('law')}${g('no')?' رقم '+g('no'):''}${g('year')?' لسنة '+g('year'):''}${g('art')?'، م '+g('art'):''}${g('country')?` (${g('country')})`:''}`;
   else if(st==='apa')txt=`${L}${g('country')?'، '+g('country'):''} (${g('year')||'د.ت'})${g('art')?'، المادة '+g('art'):''}.`;
   else txt=`${g('art')?`المادة (${g('art')}) من `:''}${L}${g('country')?'، '+g('country'):''}.`;break}
  case 'حكم قضائي':{const n=g('no')?`الطعن رقم (${g('no')})`+(g('year')?` لسنة ${g('year')}`:''):'';
   if(st==='osc')txt=`${g('court')}، الطعن رقم ${g('no')} لسنة ${g('year')}${g('date')?` (جلسة ${g('date')})`:''}`;
   else if(st==='apa')txt=`${g('court')}، ${n} (${g('date')||g('year')}).`;
   else txt=J(g('court'),g('bench'),n,P(g('date'),'جلسة '))+'.';break}
  case 'محاضرة':txt=st==='apa'?`${g('author')}. (${g('date')||'د.ت'}). ${g('title')} [محاضرة]. ${g('event')}.${g('url')?' '+g('url'):''}`:J(g('author'),`«${g('title')}»`,P(g('event'),'محاضرة، '),g('date'),g('url'))+'.';break;
  case 'تغريدة':txt=st==='apa'?`${g('author')} [${g('handle')}]. (${g('date')||'د.ت'}). [تغريدة]. إكس.${g('url')?' '+g('url'):''}`:J(`${g('author')}${g('handle')?` (${g('handle')})`:''}`,'تغريدة على إكس',g('date'),g('url'))+'.';break;
  default:txt=srcLine(i)}
 txt=txt.replace(/\s+([،.)])/g,'$1').replace(/،\s*،/g,'،').replace(/\(\s*\)/g,'').replace(/\s{2,}/g,' ').replace(/^[،.\s]+/,'').trim();return{txt,miss,old:false}}

function sheetCopyMany(){const L=S.items.filter(i=>S.sel.has(i.id));if(!L.length){toast('حدّد فوائد أولاً');return}
 const C=L.map(i=>cite(i,cpStyle)),withRef=C.filter(c=>c.txt).length,miss=C.filter(c=>c.txt&&c.miss.length).length,old=C.filter(c=>c.old&&c.txt).length;
 const bibl=[...new Set(L.map(i=>cite(i,cpStyle,true).txt).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));const sn=CSTYLES.find(x=>x[0]===cpStyle)[1];
 openSheet(`<div class="hd"><h2>${ic('copy')} نسخ ${L.length} فوائد</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">أسلوب التوثيق</label><div class="seg cpst">${CSTYLES.map(([k,n])=>`<span class="chip ${k===cpStyle?'on':''}" data-act="cp_style" data-id="__many" data-s="${k}">${n}</span>`).join('')}</div>
 <div class="cppv"><div class="cpl">قائمة المراجع (${bibl.length})</div><div class="cpt">${bibl.slice(0,3).map(esc).join('<br>')}${bibl.length>3?`<br><span class="muted">… (+${bibl.length-3})</span>`:''}${bibl.length?'':'<span class="muted">لا توثيق في الفوائد المحددة</span>'}</div>
 ${L.length-withRef?`<div class="cpmiss">بلا توثيق: ${L.length-withRef}، وتُنسخ نصوصها فقط.</div>`:''}${miss?`<div class="cpmiss">⚠️ مراجع تنقصها خانات لأسلوب ${sn}: ${miss}</div>`:''}${old?`<div class="cpmiss">مراجع نصية قديمة تُنسخ كما هي: ${old}</div>`:''}</div>
 <div class="cpopts">
  <button class="cpo" data-act="cp_do" data-id="__many" data-m="text"><b>النصوص فقط</b><small>النصوص (${L.length}) يفصل بينها سطر فارغ</small></button>
  <button class="cpo" data-act="cp_do" data-id="__many" data-m="both" ${withRef?'':'disabled'}><b>النصوص مع مراجعها</b><small>كل نص وتحته مرجعه بأسلوب ${sn}</small></button>
  <button class="cpo" data-act="cp_do" data-id="__many" data-m="ref" ${bibl.length?'':'disabled'}><b>قائمة المراجع فقط</b><small>المراجع (${bibl.length}) مرتبة هجائياً بلا تكرار</small></button></div>`)}
const cpBody=i=>{const b=mdPlain(bodyNoTitle(i)).replace(YTRE,'').trim(),t=String(i.title||'').replace(/…$/,'').trim();return t&&!b.startsWith(t)?t+'\n\n'+b:b};
function sheetCopy(id){const i=S.items.find(x=>x.id===id);if(!i)return;const c=cite(i,cpStyle);const body=cpBody(i);
 openSheet(`<div class="hd"><h2>${ic('copy')} نسخ</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <label class="l" style="margin-top:0">أسلوب التوثيق</label><div class="seg cpst">${CSTYLES.map(([k,n])=>`<span class="chip ${k===cpStyle?'on':''}" data-act="cp_style" data-id="${id}" data-s="${k}">${n}</span>`).join('')}</div>
 <div class="cppv"><div class="cpl">المرجع</div><div class="cpt">${c.txt?esc(c.txt):'<span class="muted">لا توثيق لهذه الفائدة بعد</span>'}</div>
 ${c.miss.length?`<div class="cpmiss">⚠️ ينقصه لأسلوب ${CSTYLES.find(x=>x[0]===cpStyle)[1]}: ${c.miss.map(esc).join('، ')}</div>`:''}${c.old&&c.txt?`<div class="cpmiss">التوثيق نصّي قديم، ويُنسخ كما هو. استعمل «فكّ التوثيق» في التعديل لضبطه بالأسلوب.</div>`:''}</div>
 <div class="cpopts">
  <button class="cpo" data-act="cp_do" data-id="${id}" data-m="text"><b>النص فقط</b><small>${esc(body.slice(0,70))}${body.length>70?'…':''}</small></button>
  <button class="cpo" data-act="cp_do" data-id="${id}" data-m="both" ${c.txt?'':'disabled'}><b>النص مع المرجع</b><small>النص، وتحته المرجع بأسلوب ${CSTYLES.find(x=>x[0]===cpStyle)[1]}</small></button>
  <button class="cpo" data-act="cp_do" data-id="${id}" data-m="ref" ${c.txt?'':'disabled'}><b>المرجع فقط</b><small>للصقه في حاشية البحث</small></button></div>`)}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('نُسخ ✓')}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('نُسخ ✓')}catch(_){toast('تعذّر النسخ')}ta.remove()}}
/* ---------- Google Drive backup ---------- */
const DRV={tok:null,exp:0,client:null,full:false};
/* v2.89: إذن درايف كاملاً باختيار يحيى (ب)، ليدير التطبيق «مستودع كتب PDF» بنفسه على كل الأجهزة. وإن لم يُمنح الإذن الكامل يعمل كما كان بإذن drive.file */
const DRV_SCOPE='https://www.googleapis.com/auth/drive';
const drvGot=r=>{try{DRV.full=!!(google.accounts.oauth2.hasGrantedAllScopes&&google.accounts.oauth2.hasGrantedAllScopes(r,DRV_SCOPE));if(DRV.full)localStorage.setItem('drive_ok2','1')}catch(e){DRV.full=false}};
function driveLoad(){return new Promise(r=>{if(window.google&&google.accounts)return r();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=r;document.head.appendChild(s)})}
async function driveConnect(){
 if(!CFG.GOOGLE_CLIENT_ID){toast('لم يُضبط معرّف Google في config.js');return}
 await driveLoad();
 DRV.client=google.accounts.oauth2.initTokenClient({client_id:CFG.GOOGLE_CLIENT_ID,scope:DRV_SCOPE,callback:async r=>{if(r.error){toast('تعذّر الربط بدرايف');return}DRV.tok=r.access_token;drvGot(r);DRV.exp=Date.now()+(r.expires_in-60)*1000;localStorage.setItem('drive_ok','1');await driveBackup(true)}});
 DRV.client.requestAccessToken({prompt:localStorage.getItem('drive_ok2')?'':'consent'})}
const dh=()=>({Authorization:'Bearer '+DRV.tok});
async function dFind(q){const r=await fetch('https://www.googleapis.com/drive/v3/files?fields=files(id,name)&q='+encodeURIComponent(q),{headers:dh()});const j=await r.json();return j.files||[]}
async function dFolder(){
 let id=localStorage.getItem('drive_folder');
 if(id){const r=await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?fields=id,trashed',{headers:dh()});if(r.ok){const j=await r.json();if(!j.trashed)return id}}
 const f=await dFind("name='معين المعرفة' and mimeType='application/vnd.google-apps.folder' and trashed=false");
 if(f.length)id=f[0].id;else{const r=await fetch('https://www.googleapis.com/drive/v3/files',{method:'POST',headers:{...dh(),'content-type':'application/json'},body:JSON.stringify({name:'معين المعرفة',mimeType:'application/vnd.google-apps.folder'})});id=(await r.json()).id}
 localStorage.setItem('drive_folder',id);return id}
async function dPut(folder,name,mime,content){
 const ex=await dFind(`name='${name}' and '${folder}' in parents and trashed=false`);
 if(ex.length){const r=await fetch('https://www.googleapis.com/upload/drive/v3/files/'+ex[0].id+'?uploadType=media',{method:'PATCH',headers:{...dh(),'content-type':mime+'; charset=UTF-8'},body:content});if(!r.ok)throw new Error('patch '+r.status);return}
 const b='mustawda'+Date.now();const meta=JSON.stringify({name,parents:[folder]});
 const body=`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: ${mime}; charset=UTF-8\r\n\r\n${content}\r\n--${b}--`;
 const r=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{...dh(),'content-type':'multipart/related; boundary='+b},body});if(!r.ok)throw new Error('post '+r.status)}
async function driveBackup(manual){
 try{const f=await dFolder();
  await dPut(f,'فوائد.json','application/json',JSON.stringify(S.items,null,1));
  await dPut(f,'فوائد.md','text/markdown',toMD(S.items.slice(),'معين المعرفة ومداد العقل — يحيى الحربي'));
  localStorage.setItem('drive_last',String(Date.now()));if(manual)toast('حُفظت نسخة في درايف ✓');
 }catch(e){console.error(e);if(manual)toast('تعذّر الحفظ في درايف')}
 if($('#sheet').classList.contains('on')&&$('#drvst'))$('#drvst').textContent=driveStatus()}
function driveAuto(){if(DRV.tok&&Date.now()<DRV.exp)driveBackup(false)}
const driveStatus=()=>{const l=+localStorage.getItem('drive_last');return l?'آخر نسخة: '+new Date(l).toLocaleString('ar'):'لم تُحفظ نسخة بعد'}
/* ---------- استهلاك الخطة المجانية ---------- */
const LIM={db:500*1024*1024,media:1024*1024*1024};
let USAGE=(()=>{try{return JSON.parse(localStorage.getItem('usage')||'null')}catch(e){return null}})();
async function loadUsage(force){
 if(!cloud||!user)return;
 if(!force&&USAGE&&Date.now()-USAGE.t<6*3600e3)return;
 try{const {data,error}=await sb.rpc('usage_stats');if(error)return;
  USAGE={...data,t:Date.now()};try{const {data:wk}=await sb.from('app_inbox').select('body,created,src').eq('key','usage_check').limit(1);if(wk&&wk[0])USAGE.wk=wk[0]}catch(e){}localStorage.setItem('usage',JSON.stringify(USAGE));if(S.tab==='home')render()}catch(e){}
}
const fmtMB=b=>b>=1024**3?(b/1024**3).toFixed(2)+' غيغابايت':(b/1024**2).toFixed(b<10*1024**2?1:0)+' ميغابايت';
const usePct=()=>USAGE?{db:USAGE.db_bytes/LIM.db*100,media:USAGE.media_bytes/LIM.media*100}:null;
function usageWarn(){
 const p=usePct();if(!p)return '';
 const w=[];if(p.db>=70)w.push('قاعدة البيانات '+Math.round(p.db)+'%');if(p.media>=70)w.push('مخزن الوسائط '+Math.round(p.media)+'%');
 if(!w.length)return '';
 const full=p.db>=90||p.media>=90;
 return `<div class="card uwarn${full?' full':''}" data-act="settings"><b>${full?'⚠️ اقتربت من نهاية الخطة المجانية':'تنبيه: اقتربت من حد الخطة المجانية'}</b><div>${w.join(' · ')} — ${full?'حان وقت الترقية إلى الخطة المدفوعة (من 25 دولاراً شهرياً) أو تخفيف الوسائط.':'يُستحسن التفكير في الترقية أو الاعتماد على روابط يوتيوب للمقاطع.'}</div></div>`;
}
function usageCard(){
 if(!cloud)return '';
 if(!USAGE)return `<div class="card"><b>استهلاك الخطة المجانية</b><div style="color:var(--muted);font-size:14px;margin-top:4px">لم يُقَس بعد.</div><div class="row" style="margin-top:10px"><button class="btn" data-act="u_refresh">قياس الآن</button></div></div>`;
 const p=usePct(),bar=(n,v,used,lim)=>`<div class="ubar"><div class="ul"><span>${n}</span><span>${fmtMB(used)} من ${fmtMB(lim)}</span></div><div class="ut"><i style="width:${Math.min(100,Math.max(1,v))}%" class="${v>=95?'r':v>=80?'y':''}"></i></div></div>`;
 return `<div class="card"><b>استهلاك الخطة المجانية</b>${bar('قاعدة البيانات',p.db,USAGE.db_bytes,LIM.db)}${bar('الصور والفيديو',p.media,USAGE.media_bytes,LIM.media)}
 <div style="color:var(--muted);font-size:13px;margin-top:8px;line-height:1.8">${USAGE.notes} فائدة · ${USAGE.media_count} ملف وسائط · آخر قياس: ${new Date(USAGE.t).toLocaleString('ar')}<br>يظهر تنبيه في الرئيسية عند بلوغ 70% من أي حد.${USAGE.wk?`<br>🗓 آخر فحص أسبوعي (كل أحد صباحاً، ويصلك إشعار عند 70%): ${new Date(USAGE.wk.created).toLocaleDateString('ar-AE',{day:'numeric',month:'long'})}`:''}</div>
 <div class="row" style="margin-top:10px"><button class="btn" data-act="u_refresh">تحديث القياس</button></div></div>`;
}
/* ---------- النشر المباشر (إنستغرام وإكس) وقناة واتساب ---------- */
let GIPUB=null;let SOC=null,pubBlob=null,pubUrl='',storyBlob=null,storyUrl='',PUBUNDO=null;
async function socApi(op,body){const {data}=await sb.auth.getSession();const t=data.session&&data.session.access_token;if(!t)throw new Error('سجّل الدخول أولاً');
 const r=await fetch('/api/social',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({op,...(body||{})})});
 let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||('خطأ '+r.status));return j}
async function socLoad(force){if(!cloud||!user)return null;if(SOC&&!force)return SOC;try{SOC=await socApi('config')}catch(e){SOC={err:e.message}}return SOC}
const rnd=n=>b64u(crypto.getRandomValues(new Uint8Array(n)));
async function socConnect(p){const c=await socLoad(true);if(!c||c.err){toast('تعذّر: '+((c&&c.err)||''));return}
 if(p==='ig'){if(!c.ig.ready){toast('أضف IG_APP_SECRET (المفتاح السري لتطبيق Meta) في Vercel أولاً');return}
  const st='ig.'+rnd(12);localStorage.setItem('sc_state',st);
  location.href='https://www.facebook.com/dialog/oauth?'+new URLSearchParams({client_id:c.ig.app_id,config_id:c.ig.config_id,redirect_uri:c.redirect,response_type:'code',override_default_response_type:'true',state:st});return}
 if(!c.x.ready){toast('أضف X_CLIENT_ID و X_CLIENT_SECRET في Vercel أولاً');return}
 const ver=rnd(32),ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver))),st='x.'+ver;localStorage.setItem('sc_state',st);
 location.href='https://x.com/i/oauth2/authorize?'+new URLSearchParams({response_type:'code',client_id:c.x.client_id,redirect_uri:c.redirect,scope:'tweet.read tweet.write users.read media.write offline.access',state:st,code_challenge:ch,code_challenge_method:'S256'})}
function socHash(){const h=location.hash.slice(1);if(!/^(sc|sc_err)=/.test(h))return;const q=new URLSearchParams(h);history.replaceState(null,'',location.pathname+location.search);
 if(q.get('sc_err')){setTimeout(()=>toast('أُلغي الربط: '+q.get('sc_err')),800);return}
 try{localStorage.setItem('sc_pending',JSON.stringify({state:q.get('sc'),code:q.get('code'),t:Date.now()}))}catch(e){}}
socHash();
(()=>{const m=location.hash.match(/^#i=([^&]+)/);if(!m)return;history.replaceState(null,'',location.pathname+location.search);const id=decodeURIComponent(m[1]);const t=setInterval(()=>{if(S.items.some(x=>x.id===id)){clearInterval(t);sheetItem(id)}},500);setTimeout(()=>clearInterval(t),20000)})();
async function socFinish(){let p=null;try{p=JSON.parse(localStorage.getItem('sc_pending')||'null')}catch(e){}if(!p||!user||!cloud)return;localStorage.removeItem('sc_pending');
 if(Date.now()-p.t>600e3){toast('انتهت مهلة الربط، أعده من الإعدادات');return}
 const st=String(p.state||''),plat=st.split('.')[0],saved=localStorage.getItem('sc_state');localStorage.removeItem('sc_state');
 if(saved&&saved!==st){toast('رمز الربط لا يطابق؛ أعد المحاولة');return}
 try{if(plat==='n'){const r=await gApi('/api/gnb','exchange',{code:p.code});GNB=null;toast('رُبط NotebookLM ('+(r.username||'')+') ✓');return}if(plat==='g'){const r=await calApi('gcal_exchange',{code:p.code});CALST=null;toast('رُبط تقويم Google ('+(r.username||'')+') ✓');return}const r=plat==='x'?await socApi('x_exchange',{code:p.code,verifier:st.slice(2)}):await socApi('ig_exchange',{code:p.code});SOC=null;toast('رُبط '+(plat==='x'?'إكس':'إنستغرام')+' بحساب @'+(r.username||'')+' ✓')}
 catch(e){toast('تعذّر إكمال الربط: '+e.message)}}
function socCard(){if(!cloud||!user)return '';const c=SOC;
 const row=(p,n)=>{if(!c)return `<div class="kv"><span>${n}</span><span>…</span></div>`;if(c.err)return `<div class="kv"><span>${n}</span><span>تعذّر الفحص</span></div>`;const s=c[p];
  if(!s.ready)return `<div class="kv"><span>${n}</span><span style="color:var(--muted)">بانتظار مفاتيح التطبيق في Vercel</span></div>`;
  if(s.acc)return `<div class="kv"><span>${n}</span><span><bdi dir="ltr">@${esc(s.acc.username||'')}</bdi> · <a href="#" data-act="soc_off" data-p="${p}">فصل</a></span></div>`;
  return `<div class="kv"><span>${n}</span><span><button class="btn s" data-act="soc_on" data-p="${p}">ربط</button></span></div>`};
 return `<div class="card"><b>النشر المباشر</b><div style="color:var(--muted);font-size:13px;margin:4px 0 6px;line-height:1.8">تنشر من صفحة الفائدة إلى حسابك مباشرة. قناة واتساب تبقى بالمشاركة، لأن واتساب لا تتيح نشراً آلياً رسمياً في القنوات. أجرِ الربط من متصفح سفاري أو الحاسوب إن لم يكتمل من التطبيق المثبّت.</div>${row('ig',brandIc('ig','sm')+' إنستغرام')}${row('x',brandIc('x','sm')+' إكس')}</div>`}
const xLen=t=>[...String(t).replace(/https?:\/\/\S+/g,'x'.repeat(23))].length;
const xSplit=t=>String(t).split(/\n\s*---\s*\n/).map(s=>s.trim()).filter(Boolean);
function xAuto(t){const parts=[];let cur='';String(t).replace(/\n{2,}/g,'\n').split(/(?<=[.!؟?:؛\n])\s*/).forEach(s=>{s=s.trim();if(!s)return;const tr=cur?cur+' '+s:s;if(xLen(tr)<=270){cur=tr;return}
 if(cur)parts.push(cur);while(xLen(s)>270){const a=[...s];let k=268;const sp=a.slice(0,268).lastIndexOf(' ');if(sp>150)k=sp;parts.push(a.slice(0,k).join('').trim()+'…');s=a.slice(k).join('').trim()}cur=s});if(cur)parts.push(cur);return parts}
function pubHash(i){const t=String(i.title||'')+String(i.text||'');let h=0;for(let k=0;k<t.length;k++)h=(h*31+t.charCodeAt(k))|0;return h}
function cardText(i){const ov=(PREFS.pubCard||{})[i.id];if(ov&&ov.t&&ov.h===pubHash(i))return ov.t;return cardText0(i)}
function cardText0(i){const b=bodyNoTitle(i).replace(YTRE,'').trim();let t=b;if([...b].length>300){t=b.slice(0,270);t=t.slice(0,Math.max(t.lastIndexOf(' '),200))+'…'}return (i.title?i.title+'\n\n':'')+t}
function igCaption(i){const P=cardParts(i),tg=t=>'#'+String(t).trim().replace(/\s+/g,'_');
 const cite=[P.cite,P.grade?'('+P.grade+')':''].filter(Boolean).join(' ');
 const tags=['معين_المعرفة',i.notebook||i.field,i.topic?i.topic.split('>').pop():'','يحيى_الحربي'].filter(Boolean).map(tg);
 return [(i.title&&!P.body.startsWith(i.title)?i.title:''),P.body,cite?'📚 '+cite:'',[...new Set(tags)].join(' ')].filter(Boolean).join('\n\n').slice(0,2200)}
function pubText(i){const b=bodyNoTitle(i).replace(YTRE,'').trim(),cit=citation(i);return (i.title?i.title+'\n\n':'')+b+(cit?'\n\n'+cit:'')}
function pubGrpRow(i){const cur=pubGrpOf(i),own=(PREFS.pubGrp||{})[i.id],sg=pubSugOf(i);
 const sl=sg==='wait'?`<div class="pgs">✨ يقرأ نص الفائدة ليقترح التصميم…</div>`:sg&&sg.g?(sg.g===cur?`<div class="pgs">✨ الذكاء يرى أن هذا التصميم يناسب مضمونها${sg.why?' · '+esc(sg.why):''}</div>`:`<div class="pgs on">✨ يقترح الذكاء من مضمونها: <b>${esc(pubGrpName(sg.g))}</b>${sg.why?' · '+esc(sg.why):''} <button class="btn sm" data-act="p_grp" data-g="${sg.g}" data-id="${i.id}">اعتمده</button></div>`):'';
 return `<div class="pgrp" id="p_grpw"><div class="pgh"><b>🎨 تصميم المنشور</b><span class="spnote">${own?'اخترته أنت':'تلقائي من مكتبة «'+esc(i.field||'')+'»'}</span></div>
 ${sl}<div class="pgc">${PUB_GRPS.map(([k,e,n])=>`<button class="chip ${cur===k?'on':''} ${sg&&sg.g===k&&cur!==k?'sug':''}" data-act="p_grp" data-g="${k}" data-id="${i.id}">${e} ${n}</button>`).join('')}</div>
 ${own?`<button class="grlnk" data-act="p_grp" data-g="" data-id="${i.id}">↺ العودة إلى التلقائي (${esc(pubGrpName(cardGrp(i.field)))})</button>`:''}</div>`}
function sheetPub(id){const i=S.items.find(x=>x.id===id);if(!i)return;if(isVault(i)){toast('محتوى الرفوف الخاصة لا يُنشر');return}const c=SOC||{};
 const st=p=>{const s=c[p];return !s||c.err?'':s.acc?`<span class="pst ok"><bdi dir="ltr">@${esc(s.acc.username||'')}</bdi></span>`:`<span class="pst">غير مربوط · <a href="#" data-act="settings">اربطه</a></span>`};
 const on=p=>c[p]&&c[p].acc;const full=pubText(i),imgs=(i.media||[]).filter(m=>m.k==='img'&&m.p&&/\.jpe?g$/i.test(m.p));
 const xs=xAuto(full);
 openSheet(`<div class="hd"><h2>النشر على المنصات</h2><button class="ib" data-act="close">${ic('x')}</button></div>
 <div id="pubprev"></div>
 <div class="card pub"><div class="ph"><b>ملاحظاتك قبل النشر</b><span class="pst">اختياري</span></div>${S.aiOn?genSel('p'):''}
  <textarea id="p_note" class="f" style="min-height:90px;font-family:inherit;font-size:16px" placeholder="اكتب ما تريد إضافته أو تعديله، مثل: عرّف كلمة «الرفق» وأضف جملة عن أثره في البيت، أو: اختصر الكابشن واحذف الوسوم"></textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${S.aiOn?`<button class="btn s" data-act="p_note" data-id="${id}">${ic('spark')} نفّذ ملاحظاتي</button><button class="btn g" data-act="p_undo" data-id="${id}" id="p_undo" style="display:none">تراجع</button>`:'<span class="spnote">فعّل الذكاء الاصطناعي من الإعدادات لتنفيذ الملاحظات.</span>'}</div>
  <div id="p_sum" class="spnote"></div></div>
 <div class="card pubimg"><div class="ph"><b>🖼 صورة المنشور</b><span class="pst">لإنستغرام وإكس وواتساب</span></div>
  <div class="seg" style="display:flex;gap:8px;margin-bottom:8px"><button class="btn s" style="flex:1" data-act="p_fmt" data-f="post" data-id="${id}" id="p_fpost">بوست (4:5)</button><button class="btn g" style="flex:1" data-act="p_fmt" data-f="story" data-id="${id}" id="p_fstory">ستوري (9:16)</button></div>
  ${pubGrpRow(i)}
  <div id="p_imgw" class="pimg"><div class="spnote">جارٍ تجهيز البطاقة…</div></div>${GX_ON?`
  <button class="btn g w" style="width:100%;margin:6px 0" data-act="p_gen" data-id="${id}">🎨 بدّلها بصورة مولّدة (Nano Banana)</button>`:''}
  <details class="c pctw" id="p_ctw"><summary>✏️ نص البطاقة <span class="refty">· ما يظهر في الصورة</span></summary><textarea id="p_ct" class="f" style="min-height:130px;font-family:inherit;font-size:16px;margin-top:6px">${esc(cardText(i))}</textarea><div class="spnote">السطر الأول عنوان البطاقة، ثم سطر فارغ، ثم النص. عدّله ثم اضغط «🔄 حدّث المنشور». <a class="lnk" data-act="p_ctreset" data-id="${id}">↺ النص الأصلي</a></div></details>
  <div id="p_notew"><div class="spnote" style="margin-bottom:4px">ملاحظة داخل البطاقة (تظهر في صورة إنستغرام وإكس)</div>
   <input id="p_cnt" class="f" style="font-family:inherit;font-size:16px;margin-bottom:6px" placeholder="عنوان الملاحظة، مثل: معاني الكلمات"><textarea id="p_cnb" class="f" style="min-height:80px;font-family:inherit;font-size:16px" placeholder="نص قصير يظهر أسفل البطاقة"></textarea>
   <div class="row" style="margin-top:6px"><button class="btn s" data-act="p_slidere" data-id="${id}">🔄 حدّث المنشور</button><span class="spnote" style="align-self:center">يطبّق الملاحظة والتصميم المختار</span></div></div></div>
 <div class="card pub"><div class="ph"><b>${brandIc('x','sm')} إكس</b>${st('x')}</div>
  <textarea id="p_x" class="f" style="min-height:150px;font-family:inherit;font-size:16px">${esc(xs.join('\n---\n'))}</textarea><div id="xcnt" class="spnote"></div><label class="spnote" style="display:flex;gap:8px;align-items:center;margin-top:6px"><input type="checkbox" id="p_ximg" checked> أرفق صورة البطاقة بالتغريدة الأولى</label>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${S.aiOn?`<button class="btn g" data-act="p_ai" data-k="tweet" data-id="${id}">${ic('spark')} تغريدة</button><button class="btn g" data-act="p_ai" data-k="thread" data-id="${id}">${ic('spark')} سلسلة</button>`:''}<button class="btn s" data-act="p_x" data-id="${id}" ${on('x')?'':'disabled'}>انشر على إكس</button></div></div>
 <div class="card pub"><div class="ph"><b>${brandIc('ig','sm')} إنستغرام</b>${st('ig')}</div>
  ${imgs.length?`<label class="pchk"><input type="checkbox" id="p_withimg"> أضف صور الفائدة (${imgs.length}) بعد البطاقة كشرائح</label>`:''}
  <div id="p_storynote" class="spnote" style="display:none">الستوري يُنشر صورةً فقط بلا كابشن، ويختفي بعد 24 ساعة. الملاحظة داخل البطاقة تظهر فيه.</div>
  <textarea id="p_ig" class="f" style="min-height:140px;font-family:inherit;font-size:16px">${esc(igCaption(i))}</textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${S.aiOn?`<button class="btn g" data-act="p_ai" data-k="igcap" data-id="${id}">${ic('spark')} صياغة الكابشن</button>`:''}<button class="btn s" data-act="p_ig" data-id="${id}" ${on('ig')?'':'disabled'}>انشر على إنستغرام</button></div></div>
 <div class="card pub"><div class="ph"><b>${brandIc('wa','sm')} قناة «مودة ورحمة» على واتساب</b></div>
  <textarea id="p_wa" class="f" style="min-height:120px;font-family:inherit;font-size:16px">${esc(full)}</textarea>
  <label class="pchk"><input type="checkbox" id="p_waimg" checked> أرفق صورة البطاقة</label>
  <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn s" data-act="p_wa">${ic('share')} مشاركة إلى واتساب</button><button class="btn g" data-act="p_wacopy">${ic('copy')} نسخ النص</button><a class="btn g" href="${WA_CH}" target="_blank" rel="noopener">افتح القناة ↗</a></div>
  <div class="spnote">اضغط «مشاركة»، ثم اختر واتساب، ثم قناة «مودة ورحمة الثقافية»، ثم أرسل. وإن لم يظهر النص مع الصورة فقد نسخه التطبيق: الصقه في خانة التعليق.</div></div>`);
 try{pubFold()}catch(e){}
 const ta=$('#p_x'),cnt=()=>{const t=xSplit(ta.value);const bad=t.filter(s=>xLen(s)>280).length;$('#xcnt').innerHTML=`${t.length>1?t.length+' تغريدات (افصل بينها بسطر ---)':'تغريدة واحدة'} · ${t.map(s=>xLen(s)).join(' / ')} حرفاً${bad?` · <b style="color:#ef4444">${bad} تتجاوز 280</b>`:''}`};ta.oninput=cnt;cnt();
 pubBlob=null;if(pubUrl){URL.revokeObjectURL(pubUrl);pubUrl=''}PUBUNDO=null;storyBlob=null;if(storyUrl){URL.revokeObjectURL(storyUrl);storyUrl=''}IGFMT='post';
 const gp=GIPUB;GIPUB=null;(gp?Promise.resolve(gp):drawCard(i,{jpeg:true,text:cardText(i)})).then(b=>{pubBlob=b;pubUrl=URL.createObjectURL(b);const w=$('#p_imgw');if(w)w.innerHTML=`<img src="${pubUrl}" alt="">`+(gp?'<div class="spnote">صورة مولّدة بـ Nano Banana · «حدّث البطاقة» يعيد بطاقة التطبيق</div>':'')});
 try{pubSuggest(i)}catch(e){}
 if(sb)sb.from('social_posts').select('platform,url,created_at').eq('item_id',id).order('created_at',{ascending:false}).limit(6).then(({data})=>{const el=$('#pubprev');if(el&&data&&data.length)el.innerHTML=`<div class="card" style="padding:8px 16px">${data.map(p=>`<div class="kv"><span>نُشرت على ${p.platform==='x'?'إكس':'إنستغرام'} · ${new Date(p.created_at).toLocaleDateString('ar')}</span><span>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">عرض ↗</a>`:''}</span></div>`).join('')}</div>`});
 if(!SOC)socLoad().then(()=>{const h=$('#sheet .hd h2');if(h&&h.textContent==='النشر على المنصات'&&SOC&&!SOC.err)sheetPub(id)})}
const FOCI=['نفسي','شرعي','فكري','أسري','اجتماعي','مهاري','قانوني'];
const genPref=()=>{let g;try{g=JSON.parse(localStorage.getItem('genPref')||'null')}catch(e){}g=g||{};if(!['general','deep'].includes(g.depth))g.depth='general';if(!['short','detail','wide'].includes(g.len))g.len='detail';if(!Array.isArray(g.focus))g.focus=[];return g};
const gpSave=g=>{try{localStorage.setItem('genPref',JSON.stringify(g))}catch(e){}};
function genSel(px){const g=genPref(),opt=(k,v,t)=>`<option value="${v}" ${g[k]===v?'selected':''}>${t}</option>`;
 return `<div class="two"><div><label class="l" style="margin-top:0">الطرح</label><select class="f" id="${px}_len" data-gp="len">${opt('len','short','مختصر')}${opt('len','detail','مفصّل')}${opt('len','wide','موسّع')}</select></div><div><label class="l" style="margin-top:0">العمق</label><select class="f" id="${px}_depth" data-gp="depth">${opt('depth','general','عام')}${opt('depth','deep','عميق · نموذج أقوى')}</select></div></div>
 <label class="l">زاوية المنشور <small style="opacity:.7">(اختر واحدة أو أكثر، أو اتركها للتلقائي)</small></label><div class="row" id="${px}_focus" style="flex-wrap:wrap;gap:6px">${FOCI.map(f=>`<span class="chip ${g.focus.includes(f)?'on':''}" data-act="gp_focus" data-v="${f}">${f}</span>`).join('')}</div>`}
function autoFocus(i){const g=i?cardGrp(i.field):'';if(g==='إنساني')return /اجتماع/.test(i.field)?'اجتماعي':'نفسي';return FOCI.includes(g)?g:''}
function genOpts(px,i){const g=genPref();const box=$('#'+px+'_focus');let focus=box?[...box.querySelectorAll('.chip.on')].map(c=>c.dataset.v):g.focus;if(!focus.length){const a=autoFocus(i);focus=a?[a]:[]}
 const d=$('#'+px+'_depth'),l=$('#'+px+'_len');return {depth:d?d.value:g.depth,len:l?l.value:g.len,focus}}
document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.gp;if(!k)return;const g=genPref();g[k]=e.target.value;gpSave(g)});
async function pubAI(d,el){const i=S.items.find(x=>x.id===d.id);const old=el.innerHTML;el.disabled=true;el.textContent='جارٍ الصياغة…';
 try{const t=String(await ai('generate',{kind:d.k,...genOpts('p',i),items:[{text:i.text,source:i.source,author:i.author,volume:i.volume,degree:i.degree,topic:i.topic}]})).trim();
  if(d.k==='igcap')$('#p_ig').value=t.slice(0,2200);else{const ta=$('#p_x');ta.value=d.k==='thread'?xSplit(t.replace(/\n-{3,}\n/g,'\n---\n')).join('\n---\n'):t;ta.oninput()}}
 catch(e){toast('تعذّرت الصياغة: '+e.message)}el.disabled=false;el.innerHTML=old}
let IGFMT='post';
function pubCardSet(i,t){PREFS.pubCard=PREFS.pubCard||{};if(!t||t===cardText0(i))delete PREFS.pubCard[i.id];else PREFS.pubCard[i.id]={t:t.slice(0,1200),h:pubHash(i)};const K=Object.keys(PREFS.pubCard);if(K.length>300)K.slice(0,K.length-300).forEach(k=>delete PREFS.pubCard[k]);try{prefsSave()}catch(e){}}
async function drawSlide(i){const t=$('#p_cnt').value.trim(),b=$('#p_cnb').value.trim(),ce=$('#p_ct'),ct=ce?ce.value.trim():'';if(ce)pubCardSet(i,ct);const O={jpeg:true,text:ct||cardText(i),noteTitle:t,note:b};
 pubBlob=await drawCard(i,O);if(pubUrl)URL.revokeObjectURL(pubUrl);pubUrl=URL.createObjectURL(pubBlob);
 if(IGFMT==='story'){storyBlob=await drawCard(i,{...O,story:true});if(storyUrl)URL.revokeObjectURL(storyUrl);storyUrl=URL.createObjectURL(storyBlob)}
 const w=$('#p_imgw');if(w)w.innerHTML=`<img src="${IGFMT==='story'?storyUrl:pubUrl}" alt=""${IGFMT==='story'?' style="max-width:62%;margin:0 auto 8px"':''}>`}
async function pubFmt(d){const i=S.items.find(x=>x.id===d.id);IGFMT=d.f;
 $('#p_fpost').className='btn '+(IGFMT==='post'?'s':'g');$('#p_fstory').className='btn '+(IGFMT==='story'?'s':'g');
 const st=IGFMT==='story';$('#p_storynote').style.display=st?'':'none';$('#p_ig').style.display=st?'none':'';const wi=$('#p_withimg');if(wi)wi.closest('label').style.display=st?'none':'';
 const btn=document.querySelector('[data-act="p_ig"]');if(btn)btn.textContent=st?'انشر ستوري على إنستغرام':'انشر على إنستغرام';
 const w=$('#p_imgw');if(w)w.innerHTML='<div class="spnote">جارٍ تجهيز البطاقة…</div>';await drawSlide(i)}
async function pubNote(d,el){const i=S.items.find(x=>x.id===d.id);const note=$('#p_note').value.trim();if(!note){toast('اكتب ملاحظتك أولاً');return}
 const old=el.innerHTML;el.disabled=true;el.textContent='جارٍ التنفيذ…';const P=cardParts(i);
 PUBUNDO={wa:$('#p_wa').value,ig:$('#p_ig').value,x:$('#p_x').value,st:$('#p_cnt').value,sb:$('#p_cnb').value,ct:($('#p_ct')||{}).value};
 try{const j=parseJSON(await ai('pubnote',{...genOpts('p',i),text:pubText(i),cite:P.cite,grade:P.grade,caption:$('#p_ig').value,x:$('#p_x').value,card:($('#p_ct')||{}).value||cardText(i),note}));if(!j)throw new Error('رد غير مفهوم');
  if(j.caption){$('#p_ig').value=String(j.caption).slice(0,2200);$('#p_wa').value=$('#p_ig').value.split('\n').filter(l=>!/^\s*#/.test(l)).join('\n').replace(/\n{3,}/g,'\n\n').trim()}
  if(j.x){$('#p_x').value=xSplit(String(j.x).replace(/\n-{3,}\n/g,'\n---\n')).join('\n---\n');$('#p_x').oninput()}
  $('#p_cnt').value=j.note_title||'';$('#p_cnb').value=j.card_note||'';if(j.card_text&&$('#p_ct')){$('#p_ct').value=String(j.card_text).trim().slice(0,1200);const dw=$('#p_ctw');if(dw)dw.open=true}await drawSlide(i);
  $('#p_sum').textContent=(j.summary?'✓ '+j.summary+' — ':'')+'راجع النصوص والصور أدناه، وعدّل ما شئت، ثم انشر.';$('#p_undo').style.display=''}
 catch(e){toast('تعذّر التنفيذ: '+e.message);PUBUNDO=null}el.disabled=false;el.innerHTML=old}
async function pubUndo(d){if(!PUBUNDO)return;const i=S.items.find(x=>x.id===d.id);$('#p_ig').value=PUBUNDO.ig;$('#p_wa').value=PUBUNDO.wa;$('#p_x').value=PUBUNDO.x;$('#p_x').oninput();$('#p_cnt').value=PUBUNDO.st;$('#p_cnb').value=PUBUNDO.sb;if($('#p_ct')&&PUBUNDO.ct!=null)$('#p_ct').value=PUBUNDO.ct;await drawSlide(i);PUBUNDO=null;$('#p_undo').style.display='none';$('#p_sum').textContent='أُعيدت النصوص كما كانت.'}
async function upPub(blob){const tmp=`${user.id}/pub/${uid()}.jpg`;const up=await sb.storage.from('media').upload(tmp,blob,{contentType:'image/jpeg',upsert:false});if(up.error)throw new Error(up.error.message);return tmp}
async function pubX(d,el){const tw=xSplit($('#p_x').value);if(!tw.length){toast('النص فارغ');return}if(tw.some(s=>xLen(s)>280)){toast('في السلسلة تغريدة تتجاوز 280 حرفاً');return}
 const acc=SOC&&SOC.x&&SOC.x.acc;if(!confirm(`سيُنشر الآن علناً على حساب @${acc?acc.username:''} في إكس: ${tw.length>1?'سلسلة من '+tw.length+' تغريدات':'تغريدة واحدة'}. متابعة؟`))return;
 el.disabled=true;el.textContent='جارٍ النشر…';
 try{let image_url=null;if($('#p_ximg')&&$('#p_ximg').checked&&pubBlob){const tmp=`${user.id}/pub/${uid()}.jpg`;const up=await sb.storage.from('media').upload(tmp,pubBlob,{contentType:'image/jpeg',upsert:false});if(up.error)throw new Error(up.error.message);const {data:su,error:se}=await sb.storage.from('media').createSignedUrl(tmp,3600);if(se)throw new Error(se.message);image_url=su.signedUrl}
  const images=tw.map(()=>[]);if(image_url)images[0].push(image_url);
  const r=await socApi('x_post',{tweets:tw,item_id:d.id,images});toast('نُشرت على إكس ✓');sheetPub(d.id);if(r.url)setTimeout(()=>{if(confirm('فتح المنشور في إكس؟'))window.open(r.url,'_blank')},300)}
 catch(e){toast('تعذّر النشر: '+e.message);el.disabled=false;el.textContent='انشر على إكس'}}
async function pubIG(d,el){if(IGFMT==='story')return pubStory(d,el);if(!pubBlob){toast('البطاقة لم تجهز بعد');return}const i=S.items.find(x=>x.id===d.id);const cap=$('#p_ig').value.trim();
 const acc=SOC&&SOC.ig&&SOC.ig.acc;const withImg=$('#p_withimg')&&$('#p_withimg').checked;
 const multi=withImg;if(!confirm(`سيُنشر الآن علناً على حساب @${acc?acc.username:''} في إنستغرام${multi?' (منشور بعدة شرائح)':''}. متابعة؟`))return;
 el.disabled=true;el.textContent='جارٍ الرفع والنشر…';const tmp=`${user.id}/pub/${uid()}.jpg`;let tmp2=null;
 try{const up=await sb.storage.from('media').upload(tmp,pubBlob,{contentType:'image/jpeg',upsert:false});if(up.error)throw new Error(up.error.message);
  const paths=[tmp].concat(withImg?(i.media||[]).filter(m=>m.k==='img'&&m.p&&/\.jpe?g$/i.test(m.p)).map(m=>m.p).slice(0,9):[]);
  const {data,error}=await sb.storage.from('media').createSignedUrls(paths,3600);if(error)throw new Error(error.message);
  const r=await socApi('ig_publish',{images:data.map(x=>x.signedUrl),caption:cap,alt:(i.title||'')+' — '+cardText(i).slice(0,300),item_id:d.id});
  toast('نُشرت على إنستغرام ✓');sheetPub(d.id);if(r.url)setTimeout(()=>{if(confirm('فتح المنشور في إنستغرام؟'))window.open(r.url,'_blank')},300)}
 catch(e){toast('تعذّر النشر: '+e.message);el.disabled=false;el.textContent='انشر على إنستغرام'}
 finally{sb.storage.from('media').remove([tmp].concat(tmp2?[tmp2]:[]))}}
const WA_CH='https://whatsapp.com/channel/0029VbBZ72h9Gv7U3dl7ep04';
async function pubStory(d,el){if(!storyBlob){toast('الستوري لم يجهز بعد');return}const acc=SOC&&SOC.ig&&SOC.ig.acc;
 if(!confirm(`سيُنشر الآن ستوري علناً على حساب @${acc?acc.username:''} في إنستغرام، ويبقى 24 ساعة. متابعة؟`))return;
 el.disabled=true;el.textContent='جارٍ الرفع والنشر…';let tmp=null;
 try{tmp=await upPub(storyBlob);const {data,error}=await sb.storage.from('media').createSignedUrl(tmp,3600);if(error)throw new Error(error.message);
  const r=await socApi('ig_publish',{story:true,images:[data.signedUrl],item_id:d.id});toast('نُشر الستوري على إنستغرام ✓');IGFMT='post';sheetPub(d.id);if(r.url)setTimeout(()=>{if(confirm('فتح الستوري في إنستغرام؟'))window.open(r.url,'_blank')},300)}
 catch(e){toast('تعذّر النشر: '+e.message);el.disabled=false;el.textContent='انشر ستوري على إنستغرام'}
 finally{if(tmp)sb.storage.from('media').remove([tmp])}}
async function pubWA(){const t=$('#p_wa').value;const img=$('#p_waimg')&&$('#p_waimg').checked&&pubBlob;
 if(img){const f=new File([pubBlob],'معين-المعرفة.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{});
  try{await navigator.share({files:[f],text:t});toast('إن لم يظهر النص مع الصورة فهو منسوخ: الصقه في التعليق');return}catch(e){if(e.name==='AbortError')return}}}
 if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(t)}catch(e){}location.href='https://wa.me/?text='+encodeURIComponent(t)}
