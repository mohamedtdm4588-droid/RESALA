document.head.insertAdjacentHTML('beforeend',`<style>
@keyframes in{from{opacity:0;transform:translateY(30px) scale(.9)}}
@keyframes float{50%{transform:translateY(-8px)}}
@keyframes tw{50%{opacity:.1}}
@keyframes glow{50%{filter:drop-shadow(0 0 14px #ffd86b)}}
@keyframes lamp{50%{opacity:.6}}
@keyframes water{50%{transform:translateX(25px);opacity:.15}}
@keyframes fall{to{transform:translate(60px,110vh) rotate(540deg)}}
@keyframes rip{to{transform:scale(14);opacity:0}}
@keyframes pop{40%{transform:scale(1.35)}}
@keyframes up{from{transform:translateY(100%)}}
@keyframes shine{from{background-position:200% 0}to{background-position:-200% 0}}
#v>*,.g>*{animation:in .5s ease backwards}
.home b{display:block;animation:float 3s ease-in-out infinite}
#scene circle[fill="#fff"]{animation:tw 2s infinite}
#scene circle[fill="#fff"]:nth-of-type(3n){animation-delay:.7s}
#scene path[fill="#ffe29a"]{animation:glow 3s infinite}
#scene circle[fill="#ffb93c"]{animation:lamp 1.6s infinite}
#scene g[fill="#ffd36b"]{animation:lamp 3s infinite}
#scene path[stroke="#ffd36b"]{animation:water 4s ease-in-out infinite}
#scene text{animation:glow 4s infinite}
footer{animation:up .6s ease}
.g button{position:relative;overflow:hidden}
.g button::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 40%,#ffe9a844 50%,transparent 60%);background-size:200% 100%;animation:shine 4s linear infinite}
button:active{transform:scale(.93)}
.fx{position:fixed;pointer-events:none;z-index:5;font-style:normal}
.petal{top:-20px;color:var(--a);opacity:.55;animation:fall linear infinite}
.rip{width:20px;height:20px;margin:-10px;border-radius:50%;background:#ffe9a888;animation:rip .6s ease-out forwards}
.pop{display:inline-block;animation:pop .3s}
</style>`);
function fx(cls,css,text=''){const e=document.createElement('i');e.className='fx '+cls;e.style.cssText=css;e.textContent=text;document.body.append(e);return e}
for(let i=0;i<16;i++)fx('petal',`left:${Math.random()*100}vw;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*15}s`,i%2?'✦':'❀');
addEventListener('pointerdown',e=>{const r=fx('rip',`left:${e.clientX}px;top:${e.clientY}px`);setTimeout(()=>r.remove(),600)});
const delay=()=>document.querySelectorAll('.g>*,#v>.k').forEach((e,i)=>e.style.animationDelay=Math.min(i,20)*60+'ms');
new MutationObserver(delay).observe(document.querySelector('#v'),{childList:true});delay();
addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=document.querySelector('#n')||(b.dataset.n&&b);if(n){n.classList.remove('pop');void n.offsetWidth;n.classList.add('pop')}});
