// صفحة السبحة بالتصميم الزمردي والذهبي
(()=>{
const v=document.querySelector('#v');
const Z=['سبحان الله وبحمده','سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله'];
function show(){
  v.innerHTML=`<div id="tsb"><i class="lamp l">🏮</i><i class="moon">🌙</i><i class="lamp r">🏮</i>
  <select id="tz" aria-label="اختر الذكر">${Z.map(z=>`<option ${z===S.zikr?'selected':''}>${z}</option>`).join('')}</select>
  <button id="tc" aria-label="تسبيح"><span id="n" aria-live="polite">${S.count}</span><b>سبحة</b><em>— ◈ —</em></button>
  <button id="tr">تصفير <span>⟳</span></button>
  <div class="art"><img src="tsb-mosque.jpg" alt=""><img src="tsb-beads.jpg" alt=""></div></div>`;
  const q=s=>v.querySelector(s),c=q('#tc');
  q('#tz').onchange=e=>{S.zikr=e.target.value;save()};
  c.onclick=()=>{S.count++;save();q('#n').textContent=S.count;navigator.vibrate?.(30);
    const w=document.createElement('u');c.append(w);setTimeout(()=>w.remove(),700)};
  q('#tr').onclick=()=>{if(confirm('تصفير العداد؟')){S.count=0;save();q('#n').textContent=0}};
}
document.head.insertAdjacentHTML('beforeend',`<style>
#tsb{position:relative;display:flex;flex-direction:column;align-items:center;gap:22px;padding:74px 14px 14px;border:3px solid #e8bd55;border-radius:36px;color:#fff3cf;overflow:hidden;
background:repeating-linear-gradient(45deg,#ffd86b0a 0 2px,transparent 2px 22px),repeating-linear-gradient(-45deg,#ffd86b0a 0 2px,transparent 2px 22px),radial-gradient(circle at 50% 30%,#0f6a45,#02251a 75%);
box-shadow:inset 0 0 0 5px #022018,inset 0 0 0 6px #e8bd5588,0 0 22px #ffcf5a55}
#tsb i{position:absolute;top:8px;font-style:normal;font-size:38px;filter:drop-shadow(0 0 12px #ffcf5a)}
#tsb .l{left:24px}#tsb .r{right:24px}#tsb .moon{left:calc(50% - 20px)}
#tz,#tr{font:700 20px inherit;font-family:inherit;color:#fff3cf;background:linear-gradient(#0d5a3b,#033322);border:3px solid #e8bd55;border-radius:40px;padding:12px 26px;box-shadow:0 0 12px #ffcf5a66,inset 0 1px 6px #0008;cursor:pointer;max-width:100%}
#tz{width:min(360px,100%);text-align:center}
#tc{position:relative;width:min(290px,76vw);aspect-ratio:1;border-radius:50%;display:flex;flex-direction:column;justify-content:center;align-items:center;cursor:pointer;color:#fff3cf;font-family:inherit;
background:radial-gradient(circle at 50% 35%,#127349,#022a1c 72%);border:8px double #f3cd68;box-shadow:0 0 0 5px #04301f,0 0 0 9px #c99a35,0 0 34px #ffcf5a99,inset 0 0 30px #000a;transition:transform .1s;user-select:none;-webkit-tap-highlight-color:transparent}
#tc:active{transform:scale(.96)}
#tc #n{font-size:clamp(56px,20vw,92px);font-weight:700;line-height:1.1;text-shadow:0 3px 8px #000a}
#tc b{font-size:26px;color:#f3cd68}#tc em{font-style:normal;color:#e8bd55}
#tc u{position:absolute;inset:0;border-radius:50%;border:4px solid #ffe08a;pointer-events:none;animation:gold .7s ease-out forwards}
@keyframes gold{to{transform:scale(1.25);opacity:0}}
#tr span{color:#f3cd68;font-size:24px}
#tsb .art{display:flex;justify-content:space-between;align-items:flex-end;width:100%}
#tsb .art img{width:44%;max-width:210px;-webkit-mask-image:radial-gradient(closest-side,#000 70%,transparent);mask-image:radial-gradient(closest-side,#000 70%,transparent)}
@media(min-width:800px){#tsb{min-height:520px;justify-content:center}#tsb .art{position:absolute;bottom:8px;left:0;padding:0 12px;box-sizing:border-box;pointer-events:none}#tsb .art img{width:25%;max-width:260px}}
@media(prefers-reduced-motion:reduce){#tc u{animation:none;opacity:0}}
</style>`);
const oldGo=go;go=p=>{oldGo(p);if(p==='teb')show()};
})();
