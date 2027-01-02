// تصميم صفحة الإعدادات لكل ثيم. ألوان الأساس من متغيرات theme(): --b --c --a --t
// لكل ثيم رموز إضافية فقط (التمييز والإضاءة والزخرفة) في الجدول التالي. كل التنسيقات محصورة في body.p-set
(()=>{
const v=document.querySelector('#v');
const svg=b=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'>${b}</svg>`)}")`;
const line=d=>svg(`<path fill='none' stroke='black' stroke-width='1.5' d='${d}'/>`);
const flower=svg(`<g transform='translate(30 30)'>${[0,72,144,216,288].map(r=>`<ellipse cy='-9' rx='5' ry='9' transform='rotate(${r})'/>`).join('')}</g>`);
// [مفتاح التشغيل، الإضاءة، الزخرفة] بترتيب TH
const LOOK=[
 ['#34c759','#3dff9e',line('M10 50Q10 20 40 10Q40 40 10 50M10 50L32 22')], // أخضر: أوراق
 ['#14285a','#c9a24a',line('M30 8l22 22-22 22L8 30z')],                     // أبيض
 ['#2f7bff','#4d8dff',line('M15 8l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM44 36l1 5 5 1-5 1-1 5-1-5-5-1 5-1z')], // أزرق: ليل
 ['#c98a46','#ff9d3d',line('M15 4h30l13 26-13 26H15L2 30z')],               // بني
 ['#8b45f0','#b96bff',line('M30 6Q42 30 30 54Q18 30 30 6M6 30Q30 18 54 30Q30 42 6 30')], // بنفسجي
 ['#d9a62e','#ffb52e',line('M30 4l8 18 18 8-18 8-8 18-8-18-18-8 18-8z')],   // ذهبي
 ['#b07a2e','#e0a84a',line('M8 60V30a22 22 0 0 1 44 0v30')],                // بيج: أقواس
 ['#12bfb4','#2ff3e6',line('M0 22q15-14 30 0t30 0M0 44q15-14 30 0t30 0')],  // فيروزي
 ['#e0457e','#ff7fb0',flower]];                                             // وردي: زهور
const mosque=`<svg viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 90V70h30V55h8V30l4-14 4 14v25h8v15h20V58q14-24 28 0v12h18V45l4-12 4 12v25h180V45l4-12 4 12v25h10V55q10-22 20 0v15h14V28l4-14 4 14v42h30v20zM150 70V55q0-18 24-22 8-6 12-14 4 8 12 14 24 4 24 22v15z"/></svg>`;
const ICON={ // أيقونات البطاقات تأخذ لون الثيم
 pal:'M12 3a9 9 0 1 0 0 18c2 0 1-2 2-3s7 1 7-6-4-9-9-9zM7 12h.1M9 8h.1M14 7h.1M17 11h.1',
 bell:'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 22h4',
 vol:'M4 9h4l5-5v16l-5-5H4zM16 8q4 4 0 8M19 5q7 7 0 14',
 chart:'M4 21V11h4v10M10 21V4h4v17M16 21v-7h4v7'};
const ico=d=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='${d}'/></svg>`)}")`;

function decorate(){
 const on=!!v.querySelector('button[onclick^="setTh"]');
 const u=on&&[...v.querySelectorAll('button')].find(b=>b.textContent.includes('البحث عن تحديث'));
 if(u&&!u.querySelector('.vb'))u.innerHTML=`<span class="vb">✦ الإصدار ${CFG.version} ✦</span><br>البحث عن تحديث`;
 document.body.classList.toggle('p-set',on);
 if(!on||v.querySelector('#sethead'))return;
 v.insertAdjacentHTML('afterbegin',`<div id="sethead">${mosque}<span class="lan">🏮</span><div class="ttl">⚙ الإعدادات</div><span class="lan">🏮</span></div>`);
 v.querySelectorAll('button[onclick^="setTh"]').forEach((b,i)=>{b.setAttribute('aria-pressed',i===S.th);b.style.setProperty('--sw-a',TH[i][2]);b.style.setProperty('--sw-b',TH[i][3])});
}
new MutationObserver(decorate).observe(v,{childList:true});

const P='body.p-set',m=(c,p,o='transparent')=>`color-mix(in srgb,var(${c}) ${p}%,${o})`;
const card=(sel,d)=>`${P} #v>.k:has(${sel})::before{-webkit-mask-image:${ico(d)};mask-image:${ico(d)}}`;
document.head.insertAdjacentHTML('beforeend','<style>.vb{display:inline-block;margin-bottom:6px;padding:2px 22px;border-radius:30px;border:3px double var(--a);background:var(--a);color:var(--b);font-weight:700;font-size:1.15rem}</style>');
const css=LOOK.map(([sw,glow,pat],i)=>`body[data-th="${i}"]{--set-sw:${sw};--set-glow:${glow};--set-pat:${pat}}`).join('')+`
html body{background:radial-gradient(ellipse at 50% 0,${m('--set-glow',28)},transparent 60%) fixed,var(--b)}
html body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--a);opacity:.09;-webkit-mask:var(--set-pat) 0 0/70px;mask:var(--set-pat) 0 0/70px}
${P} #scene{display:none}
${P} #v{animation:none}
#sethead{position:relative;display:flex;justify-content:center;align-items:center;gap:18px;height:130px;border-radius:26px;overflow:hidden;border:2px solid var(--a);background:linear-gradient(${m('--set-glow',45,'var(--c)')},var(--c));box-shadow:0 0 22px ${m('--set-glow',45)}}
#sethead svg{position:absolute;bottom:0;width:100%;height:70%;fill:${m('--a',40,'var(--b)')}}
#sethead .ttl{position:relative;font-size:28px;font-weight:700;color:var(--a);background:var(--b);border:2px solid var(--a);border-radius:40px;padding:2px 34px;box-shadow:0 0 14px ${m('--set-glow',60)}}
#sethead .lan{position:relative;align-self:flex-start;font-size:30px;transform-origin:50% 0;animation:setsw 5s ease-in-out infinite alternate;filter:drop-shadow(0 0 10px var(--set-glow))}
#sethead .lan:last-child{animation-delay:-2.5s}
${P} #v>.k{color:var(--t);background:linear-gradient(160deg,var(--c),${m('--c',65,'var(--b)')});border:1px solid ${m('--a',75)};border-radius:20px;box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px ${m('--a',30)},0 6px 18px ${m('--b',60)};transition:box-shadow .3s,translate .3s}
${P} #v>.k:hover{translate:0 -2px;box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px ${m('--a',55)},0 0 20px ${m('--set-glow',55)}}
${P} #v>.k::before{content:'';display:inline-block;width:24px;height:24px;margin-inline-end:10px;vertical-align:middle;background:var(--a);-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}
${P} #v>#rem::before{display:none}
${P} #rem h3{color:var(--a)}
${card('input[type=number]',ICON.bell)}${card('select[onchange*="S.az"]',ICON.vol)}${card('#tel',ICON.chart)}
${P} #v>.k:first-of-type::before{-webkit-mask-image:${ico(ICON.pal)};mask-image:${ico(ICON.pal)}}
${P} #v>.k:first-of-type{color:var(--a);font-weight:700}
${P} button[onclick^="setTh"][aria-pressed=true]{outline:3px solid var(--set-sw);outline-offset:2px}
${P} button[onclick^="setTh"]::before{content:'';display:inline-block;width:16px;height:16px;border-radius:50%;margin-inline-end:8px;vertical-align:-2px;background:linear-gradient(135deg,var(--sw-a) 50%,var(--sw-b) 50%);border:1px solid var(--a)}
${P} #v button,${P} footer button{color:var(--t);background:linear-gradient(var(--c),${m('--c',55,'var(--b)')});border:2px solid var(--a);border-radius:30px;cursor:pointer;transition:box-shadow .25s,translate .25s,scale .15s}
${P} #v button:hover,${P} footer button:hover{translate:0 -2px;box-shadow:0 0 16px var(--set-glow)}
${P} #v>button{display:block;margin:10px auto;padding:10px 28px}
${P} #v :is(select,input[type=number]){color:var(--t);background:var(--b);border:2px solid ${m('--a',70)};border-radius:24px;padding:8px 16px;font:inherit}
${P} #v :is(select,input):focus-visible{outline:3px solid var(--set-sw);outline-offset:2px}
${P} #v option{color:var(--t);background:var(--c)}
${P} #v>.k input[type=checkbox]:not([role=switch]){appearance:none;-webkit-appearance:none;width:46px;height:26px;padding:0;margin:0 8px;vertical-align:middle;border-radius:20px;border:2px solid var(--a);background:radial-gradient(circle at calc(100% - 11px) 50%,var(--a) 8px,transparent 9px) var(--b);cursor:pointer;transition:background-color .3s,box-shadow .3s}
${P} #v>.k input[type=checkbox]:not([role=switch]):checked{background:radial-gradient(circle at 11px 50%,#fff 8px,transparent 9px) var(--set-sw);box-shadow:0 0 12px ${m('--set-sw',70)}}
${P} #rem .rsw input:checked+i{background:var(--set-sw);box-shadow:0 0 12px var(--set-sw)}
${P} #rem .rsw input:checked+i::after{background:#fff}
${P} input[type=range]{accent-color:var(--set-sw)}
${P} footer{background:var(--c);border-top:2px solid var(--a)}
@keyframes setsw{from{rotate:-6deg}to{rotate:6deg}}
.paused #sethead .lan{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){#sethead .lan{animation:none}${P} #v *{transition:none!important}}`;
document.head.insertAdjacentHTML('beforeend',`<style id="setcss">${css}</style>`);
decorate();
})();
