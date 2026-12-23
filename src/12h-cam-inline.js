/* تصوير الصفحة واستخلاص نصها داخل البطاقة نفسها (v2.27): كامل، أو المظلَّل، أو فقرة محددة بالإصبع، ويُلحق النص بالبطاقة */
let CI={how:'full'};
function camIn(tgt){CI={how:CI.how||'full',tgt};
 return `<div class="ciw"><button type="button" class="btn g w" style="width:100%;margin-top:8px" data-act="ci_tg">📷 صوّر صفحة واستخلص نصها إلى البطاقة</button>
 <div id="ci_p" class="cip" hidden><div class="spopt" id="ci_how">${ciHowHtml()}</div><p class="spnote" id="ci_d" style="margin:6px 0">${CAM_HOW.find(x=>x[0]===CI.how)[2]}</p>
 <div class="two"><label class="btn s" style="text-align:center">📷 تصوير الصفحة<input type="file" accept="image/*" capture="environment" hidden onchange="ciLoad(this)"></label><label class="btn s" style="text-align:center">🖼 من الصور<input type="file" accept="image/*" hidden onchange="ciLoad(this)"></label></div>
 <div id="ci_st" style="margin-top:10px"></div></div></div>`}
const ciHowHtml=()=>CAM_HOW.map(([k,n])=>`<button type="button" class="${CI.how===k?'on':''}" data-act="ci_how" data-k="${k}">${k==='full'?'📄 ':k==='marked'?'🖍 ':'✂️ '}${k==='crop'?'فقرة محددة':n}</button>`).join('');
function ciDraw(){const c=$('#ci_cv');if(!c||!CI.bmp)return;const x=c.getContext('2d');x.drawImage(CI.bmp,0,0,c.width,c.height);
 if(CI.how==='crop'&&CI.r){const r=CI.r;x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,c.width,c.height);x.drawImage(CI.bmp,r.x/CI.k,r.y/CI.k,r.w/CI.k,r.h/CI.k,r.x,r.y,r.w,r.h);x.strokeStyle='#38BDF8';x.lineWidth=3;x.strokeRect(r.x,r.y,r.w,r.h)}}
function ciStage(){const st=$('#ci_st');if(!st||!CI.bmp)return;const b=CI.bmp,W=Math.min(st.clientWidth||320,1000);CI.k=W/b.width;CI.r=null;
 st.innerHTML=`<canvas id="ci_cv" width="${W}" height="${Math.round(b.height*CI.k)}" style="width:100%;border-radius:12px;touch-action:${CI.how==='crop'?'none':'auto'}"></canvas>
 ${CI.how==='crop'?'<p class="spnote" style="margin:6px 0">اسحب إصبعك على الفقرة لرسم المستطيل حولها، ويمكنك إعادة الرسم.</p>':''}
 <button type="button" class="btn ai w" style="width:100%;margin-top:8px" data-act="ci_go" id="ci_go">${ic('spark')} استخلص النص وأضفه إلى البطاقة</button><p class="spnote" id="ci_s" style="margin:6px 0 0"></p>`;ciDraw();
 if(CI.how==='crop'){const c=$('#ci_cv');let s=null;const pt=e=>{const R=c.getBoundingClientRect();return {x:(e.clientX-R.left)*c.width/R.width,y:(e.clientY-R.top)*c.height/R.height}};
  c.addEventListener('pointerdown',e=>{s=pt(e);try{c.setPointerCapture(e.pointerId)}catch(_){}});
  c.addEventListener('pointermove',e=>{if(!s)return;const p=pt(e);CI.r={x:Math.min(s.x,p.x),y:Math.min(s.y,p.y),w:Math.abs(p.x-s.x),h:Math.abs(p.y-s.y)};ciDraw()});
  c.addEventListener('pointerup',()=>{s=null;if(CI.r&&(CI.r.w<12||CI.r.h<12))CI.r=null;ciDraw()})}}
async function ciLoad(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;try{CI.bmp=await createImageBitmap(f);ciStage()}catch(e){toast('تعذّرت قراءة الصورة')}}
function ciShot(){const b=CI.bmp;let sx=0,sy=0,sw=b.width,sh=b.height;if(CI.how==='crop'&&CI.r){sx=CI.r.x/CI.k;sy=CI.r.y/CI.k;sw=CI.r.w/CI.k;sh=CI.r.h/CI.k}
 const k=Math.min(CI.how==='crop'?2.5:1,1800/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.round(sw*k);c.height=Math.round(sh*k);
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,sx,sy,sw,sh,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)}
async function ciGo(){if(!CI.bmp)return;if(CI.how==='crop'&&!CI.r){toast('ارسم المستطيل حول الفقرة أولاً');return}
 const b=$('#ci_go'),s=$('#ci_s'),say=t=>{if(s)s.textContent=t};if(b){b.disabled=true;b.innerHTML='<span class="spin"></span> يقرأ الصفحة…'}
 try{const o=parseJSON(await ai('ocr',{img:ciShot(),how:CI.how,mt:'image/jpeg'}))||{};const tx=String(o.text||'').trim();
  if(!tx||(CI.how==='marked'&&o.marked===false)){say(CI.how==='marked'?'لم أجد تظليلاً، جرّب «تفريغ كامل» أو «فقرة محددة».':'لم يُقرأ نص في الصورة.');return}
  const t=$(CI.tgt);if(!t)return;const cur=String(t.value||'').replace(/\s+$/,'');
  if(CI.tgt==='#bn_t'){t.value=(cur?cur+'\n':'')+tx;const p=$('#bn_p');if(p&&!p.value&&o.page)p.value=o.page}
  else{const pg=o.page?' (ص '+o.page+')':'';t.value=(cur?cur+'\n\n':'')+tx+pg;t.dispatchEvent(new Event('input'))}
  say('✓ أُضيف النص إلى البطاقة'+(/\[؟\]/.test(tx)?'، والكلمات غير المقروءة معلّمة بـ [؟]':'')+'. راجعه ثم احفظ.');CI.bmp=null;const st=$('#ci_st');if(st)st.innerHTML=`<p class="spnote">${s?esc(s.textContent):''}</p>`}
 catch(e){say('تعذّر التفريغ: '+(e.message||e))}finally{const bb=$('#ci_go');if(bb){bb.disabled=false;bb.innerHTML=ic('spark')+' استخلص النص وأضفه إلى البطاقة'}}}
Object.assign(A,{
 ci_tg:()=>{const p=$('#ci_p');if(p)p.hidden=!p.hidden},
 ci_how:d=>{CI.how=d.k;const h=$('#ci_how');if(h)h.innerHTML=ciHowHtml();const dd=$('#ci_d');if(dd)dd.textContent=CAM_HOW.find(x=>x[0]===CI.how)[2];if(CI.bmp)ciStage()},
 ci_go:()=>ciGo()
});
