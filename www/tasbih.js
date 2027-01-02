// صفحة السبحة: قطع من التصميم المرجعي فوق خلفية بلون الثيم (الفلاتر lxf من lx.js)
(()=>{
const v=document.querySelector('#v');
const Z=['سبحان الله وبحمده','سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله'];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function burst(box){
  const n=S.count,m=document.createElement('p');m.textContent=`✨ تمت ${n.toLocaleString('ar-EG')} تسبيحة، تقبل الله ✨`;box.append(m);setTimeout(()=>m.remove(),2600);
  navigator.vibrate?.([60,60,60]);
  if(!calm.matches)for(let i=0;i<28;i++){const s=document.createElement('s'),a=i*.45,d=110+i%4*35;s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');box.append(s);setTimeout(()=>s.remove(),1500)}
}
function show(){
  v.innerHTML=`<div id="tsb">${Array.from({length:18},(_,i)=>`<i style="left:${i*41%97}%;top:${i*29%88}%;animation-delay:-${i*.6}s"></i>`).join('')}
  <img class="lp a" src="ts-lamp.webp" alt=""><img class="lp b" src="ts-lamp.webp" alt=""><img class="lp c" src="ts-lamp.webp" alt=""><img class="lp d" src="ts-lamp.webp" alt=""><img class="mn" src="ts-moon.webp" alt="">
  <select id="tz" dir="rtl" aria-label="اختر الذكر">${Z.map(z=>`<option ${z===S.zikr?'selected':''}>${z}</option>`).join('')}</select>
  <button id="tc" aria-label="تسبيح"><img src="ts-ring.webp" alt=""><span id="n" aria-live="polite">${S.count}</span><b>سبحة</b></button>
  <button id="tr">⟳ تصفير</button>
  <img class="bd" src="ts-beads.webp" alt=""><img class="mq" src="ts-mosque.webp" alt=""></div>`;
  const q=s=>v.querySelector(s),box=q('#tsb'),c=q('#tc'),n=q('#n');
  const fit=()=>n.style.fontSize=String(S.count).length>3?'.7em':'';fit();
  const pop=(el,k,o)=>{if(!calm.matches)el.animate(k,o)};
  q('#tz').onchange=e=>{S.zikr=e.target.value;save()};
  c.onclick=()=>{S.count++;save();n.textContent=S.count;fit();navigator.vibrate?.(30);
    pop(n,[{transform:'translateY(25%) scale(.7)',opacity:.2},{transform:'none',opacity:1}],{duration:220,easing:'ease-out'});
    pop(q('.bd'),[{rotate:'0deg'},{rotate:'-2deg'},{rotate:'0deg'}],{duration:320});
    const w=document.createElement('u');c.append(w);setTimeout(()=>w.remove(),700);
    if(S.count%33===0||S.count%100===0)burst(box)};
  q('#tr').onclick=()=>{if(confirm('تصفير العداد؟')){S.count=0;save();n.textContent=0;fit()}};
}
// [داكن، متوسط، ذهبي] لكل ثيم بترتيب TH
const P=[['021a12','146048','f3d27a'],['33497a','8fa4d0','fff0c4'],['050d2c','1c3478','f3d27a'],['1e0d05','6a3c1c','f0bd72'],['16042a','52207a','f0cf7a'],['000000','2a2516','e8c15c'],['46290f','977650','fbe6b4'],['011c1d','0f6a68','ecd283'],['641f41','b65c85','ffe0d2']];
const mix=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const vars=P.map(([d,m,g],k)=>`body[data-th="${k}"] #tsb{--d:#${d};--m:${mix(d,m,.6)};--gd:#${g}}`+(k?`body[data-th="${k}"] #tsb img{filter:url(#${k===2?'tsf':'lxf'+k})}`:'')).join('');
const ch=i=>['050d2c','1c3478','f3d27a','fff4d8'].map(c=>(parseInt(c.substr(i,2),16)/255).toFixed(3)).join(' ');
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="tsf" color-interpolation-filters="sRGB"><feColorMatrix values=".3 .59 .11 0 0 .3 .59 .11 0 0 .3 .59 .11 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="${ch(0)}"/><feFuncG type="table" tableValues="${ch(2)}"/><feFuncB type="table" tableValues="${ch(4)}"/></feComponentTransfer></filter></svg>`);
document.head.insertAdjacentHTML('beforeend',`<style>${vars}
body.p-teb #scene{display:none}
#tsb{position:relative;direction:ltr;display:grid;grid-template-columns:1fr 1fr;justify-items:center;align-items:end;gap:14px 0;padding:116px 10px 10px;overflow:hidden;border:3px double var(--gd);border-radius:30px;color:var(--gd);isolation:isolate;
background:repeating-linear-gradient(45deg,#ffd86b0c 0 1px,transparent 1px 24px),repeating-linear-gradient(-45deg,#ffd86b0c 0 1px,transparent 1px 24px),radial-gradient(circle at 50% 40%,var(--m),var(--d) 90%)}
#tz,#tc,#tr{grid-column:1/-1;z-index:2;font-family:inherit;color:var(--gd);cursor:pointer}
#tz,#tr{font-size:20px;font-weight:700;background:var(--d);border:2px solid var(--gd);border-radius:40px;padding:11px 28px;box-shadow:0 0 14px color-mix(in srgb,var(--gd) 45%,transparent)}
#tz{width:min(420px,100%);text-align:center}
#tc{position:relative;width:min(340px,86vw);aspect-ratio:485/502;border:0;background:none;padding:0;font-size:clamp(70px,24vw,100px);user-select:none;-webkit-tap-highlight-color:transparent;transition:scale .1s}
#tc:active{scale:.97}#tc img{position:absolute;inset:0;width:100%;height:100%}
#tc span,#tc b{position:absolute;left:0;right:0;text-shadow:0 3px 8px #000b}#tc span{top:29%;line-height:1.2}#tc b{top:60%;font-size:28px}
#tc u{position:absolute;inset:14%;border-radius:50%;border:4px solid var(--gd);box-shadow:0 0 30px var(--gd);animation:tsw .7s ease-out forwards;pointer-events:none}
#tsb .bd{grid-column:1;width:100%;max-width:400px;animation:tsf 6s ease-in-out infinite alternate}
#tsb .mq{grid-column:2;width:100%;max-width:390px}
#tsb .lp{position:absolute;top:0;width:52px;transform-origin:50% 0;animation:tss 5s ease-in-out infinite alternate}
#tsb .lp.a{left:3%}#tsb .lp.b{left:19%;width:38px;animation-duration:6.5s}#tsb .lp.c{right:19%;width:38px;animation-delay:-2s}#tsb .lp.d{right:3%;animation-duration:5.8s;animation-delay:-3s}
#tsb .mn{position:absolute;top:10px;left:calc(50% - 28px);width:56px;animation:tsm 5s ease-in-out infinite alternate}
#tsb .mn~.bd{pointer-events:none}
#tsb i{position:absolute;z-index:-1;width:5px;height:5px;border-radius:50%;background:var(--gd);box-shadow:0 0 8px var(--gd);animation:tsd 7s ease-in-out infinite}
#tsb s{position:absolute;z-index:3;left:50%;top:45%;width:9px;height:6px;border-radius:50%;background:var(--gd);animation:tsb 1.4s ease-out forwards;pointer-events:none}
#tsb p{position:absolute;z-index:4;top:64px;margin:0;padding:8px 20px;white-space:nowrap;direction:rtl;font-weight:700;background:var(--d);border:2px solid var(--gd);border-radius:30px;pointer-events:none}
@media(min-width:800px){#tsb{width:min(1100px,calc(100vw - 40px));margin-inline:calc((100% - min(1100px,100vw - 40px))/2);grid-template-columns:1fr 340px 1fr;padding-top:20px}
#tz{grid-column:2;grid-row:1}#tc{grid-column:2;grid-row:2}#tr{grid-column:2;grid-row:3;align-self:start}#tsb .bd{grid-column:1;grid-row:2/4}#tsb .mq{grid-column:3;grid-row:2/4}
#tsb .lp{width:74px}#tsb .lp.b,#tsb .lp.c{width:52px}#tsb .mn{left:auto;right:25%;top:90px}}
@keyframes tsw{to{scale:1.4;opacity:0}}@keyframes tsf{to{translate:0 -7px}}@keyframes tss{from{rotate:2.5deg}to{rotate:-2.5deg}}
@keyframes tsm{from{opacity:.75;scale:.97}to{opacity:1;scale:1.03}}
@keyframes tsd{0%,100%{opacity:.1}50%{opacity:.9;translate:8px -18px}}@keyframes tsb{to{translate:var(--x) var(--y);opacity:0;rotate:200deg}}
body.lx-off #tsb *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){#tsb *{animation:none!important}#tsb u{display:none}}
</style>`);
new MutationObserver(()=>document.body.classList.toggle('p-teb',!!v.querySelector('#tsb'))).observe(v,{childList:true});
const oldGo=go;go=p=>{oldGo(p);if(p==='teb')show()};
})();
