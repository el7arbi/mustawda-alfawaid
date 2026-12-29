/* 2.99: لون «مواسم الخيرات» لون البطاقة الأساسية في كل صفحة من الأقسام، بطاقة واحدة في الصفحة، ما عدا الرئيسية (طلب يحيى 28 ديسمبر 2026) */
const FTC_SEL=['.sdhero','.rdhero','.lpres','.rvu','.srsst','.uhero','.fsalc','.fsal','.fnaccw','.plhero','.gshero','.gshab','.grhero','.cmrep','.grcta.plent','.aucoach','.spad.now','.qltd','.cvg','.ibc'];
function ftcApply(){if(S.tab==='home')return;const box=$('#app');if(!box||box.querySelector('.card.mscard'))return;
 let c=null;for(const s of FTC_SEL){c=[...box.querySelectorAll('.card'+s)].find(x=>!x.parentElement.closest('.card'));if(c)break}
 if(!c&&S.tab==='spr'&&(S.spSec==='qrn'||S.spSec==='qrb'))c=box.querySelector('.card');
 if(c)c.classList.add('mscard','ftc')}
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{ftcApply()}catch(e){}return x}}
