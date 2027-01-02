// تحسينات الصفحة الرئيسية: شريط الساعة والصلاة القادمة، مساحة الشريط السفلي، والحركات
// كل الألوان من متغيرات الثيم الموجودة: --b الخلفية، --c البطاقات، --a الإطارات، --t النص
(()=>{
const v=document.querySelector('#v'),foot=document.querySelector('footer');
const ar=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

// ===== ١) الصلاة القادمة: من مواقيت prayer.js نفسها =====
let shown='';
function next(){
  const now=Date.now();
  for(const o of [0,1,2]){const t=dayTimes(new Date(now+o*864e5)),p=PR.find(([k])=>t[k]>now);
    if(p)return{key:t[p[0]].toDateString()+p[0],name:p[1],at:+t[p[0]]}}
}
function tick(){
  const box=v.querySelector('#npray');if(!box||document.hidden)return;
  const n=next();if(!n)return;
  const s=Math.max(0,Math.ceil((n.at-Date.now())/1000));
  box.querySelector('b').textContent=n.name;
  v.querySelector('#nleft b').textContent=[s/3600|0,s/60%60|0,s%60].map(ar).join(':');
  if(shown&&shown!==n.key){const c=v.querySelector('#clockbox');c.classList.remove('fresh');void c.offsetWidth;c.classList.add('fresh')}
  shown=n.key;
}
setInterval(tick,1000);

// ===== بناء الصفحة الرئيسية =====
function enhance(){
  const clock=v.querySelector('#clockbox');
  if(clock&&!v.querySelector('#npray')){
    clock.insertAdjacentHTML('afterbegin','<div class="when"></div>');
    clock.querySelector('.when').append(clock.querySelector('#clock'),clock.querySelector('#date'));
    clock.insertAdjacentHTML('beforeend',`<button id="npray" type="button" onclick="go('pray')"><small>🕌 الصلاة القادمة</small><b></b></button>
    <div id="nleft"><b></b><small>⏳ متبقي</small></div>`);
    tick();
  }
  const grid=v.querySelector(':scope>#banner~.g');
  if(!grid)return;
  grid.classList.add('hgrid');
  // فصل الرمز عن الاسم ليظهر فوقه
  for(const b of grid.querySelectorAll(':scope>button:not([data-ic])')){
    b.dataset.ic=1;
    const m=b.firstChild?.nodeType===3&&b.firstChild.data.match(/^\s*(\p{Extended_Pictographic}\uFE0F?)\s*/u);
    if(m){b.firstChild.data=b.firstChild.data.slice(m[0].length);b.insertAdjacentHTML('afterbegin',`<span class="hi">${m[1]}</span>`)}
  }
}
new MutationObserver(enhance).observe(v,{childList:true,subtree:true});

// ===== ٢) مساحة أسفل الصفحة تساوي ارتفاع الشريط السفلي الفعلي =====
const fit=()=>{const h=foot.offsetHeight+24;document.body.style.paddingBottom=h+'px';document.documentElement.style.scrollPaddingBottom=h+'px'};
new ResizeObserver(fit).observe(foot);fit();

// ===== ٣) تأرجح الفوانيس، وإيقاف الحركة عند عدم ظهور المشهد =====
const scene=document.querySelector('#scene');
scene?.querySelectorAll('g[transform^="translate"]').forEach((g,i)=>{
  const y=+g.getAttribute('transform').match(/ ([\d.]+)\)/)[1],s=document.createElementNS('http://www.w3.org/2000/svg','g');
  s.setAttribute('class','sw');s.style.transformOrigin=`0px ${-y}px`;s.style.animationDelay=-i*1.7+'s';
  s.append(...g.childNodes);g.append(s);
});
if(scene)new IntersectionObserver(([e])=>scene.classList.toggle('off',!e.isIntersecting)).observe(scene);
document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('paused',document.hidden);tick()});

const mix=(c,p)=>`color-mix(in srgb,var(${c}) ${p}%,transparent)`;
document.head.insertAdjacentHTML('beforeend',`<style>
/* المشهد العلوي يتبع الثيم */
#scene stop:first-of-type{stop-color:var(--b)!important}
#scene stop:last-of-type{stop-color:var(--c)!important}
#scene circle[fill="#fff"],#scene path[fill="#ffe29a"],#scene circle[fill="#ffb93c"],#scene g[fill="#ffd36b"]{fill:var(--a)}
#scene g[fill="#1a0f22"]{fill:var(--c)}
#scene path[stroke="#ffd36b"]{stroke:var(--a)}
#scene path[fill="#fff2b0"]{fill:color-mix(in srgb,var(--a) 30%,#fff3b8)}
#scene circle[fill^="#c65"],#scene circle[fill="#f09be8"]{fill:color-mix(in srgb,var(--a) 55%,var(--c))}
#scene path[fill="#ffe29a"]{animation:hmoon 7s ease-in-out infinite}
#scene .sw{animation:hswing 5s ease-in-out infinite alternate}
#scene.off *,.paused #scene *,.paused .petal{animation-play-state:paused!important}

/* الأزرار */
.g button,footer button,.row button{box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px ${mix('--a',55)},0 4px 12px ${mix('--b',60)}}
.g button::after{background:linear-gradient(110deg,transparent 40%,${mix('--a',25)} 50%,transparent 60%);background-size:200% 100%;animation:none;opacity:0}
.g button:hover::after{opacity:1;animation:shine 1.4s ease}
.rip{background:${mix('--a',45)}}
.g button,footer button{transition:translate .25s,box-shadow .25s,scale .15s}
.g button:hover,footer button:hover{translate:0 -3px;box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px var(--a),0 0 18px ${mix('--a',60)}}
.g button:active,footer button:active{scale:.95}
.hgrid{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.hgrid>button{flex:0 0 calc((100% - 48px)/5);min-height:92px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;line-height:1.5;color:var(--t)}
.hgrid>button::before{display:block;font-size:26px;line-height:1.3}
.hgrid .hi{display:block;font-size:26px;line-height:1.3}
@media(max-width:700px){.hgrid>button{flex-basis:calc((100% - 24px)/3)}}
@media(max-width:360px){.hgrid>button{flex-basis:calc((100% - 12px)/2)}}
footer{z-index:10;border-top:2px solid var(--a);padding-bottom:calc(6px + env(safe-area-inset-bottom))}

/* شريط الساعة */
#clockbox{display:grid;grid-template-columns:1.3fr 1fr auto;align-items:center;gap:10px;padding:8px 18px;color:var(--t);background:linear-gradient(var(--c),var(--b));box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px ${mix('--a',55)},0 0 18px ${mix('--a',25)}}
#clockbox #clock{font-size:clamp(24px,4.6vw,34px);line-height:1.4;color:var(--a);text-shadow:0 0 12px ${mix('--a',45)}}
#clockbox #date{font-size:13px}
#npray{border:0;border-inline:1px solid ${mix('--a',60)};border-radius:0;background:none;color:var(--t);padding:2px 8px;cursor:pointer;font:inherit}
#npray small,#nleft small{display:block;font-size:12px;line-height:1.5}
#npray b{display:block;font-size:24px;line-height:1.5;color:var(--a)}
#nleft{background:var(--a);color:var(--b);border-radius:18px;padding:4px 16px;min-width:7.5em}
#nleft b{display:block;font-size:20px;direction:ltr;font-variant-numeric:tabular-nums}
#clockbox.fresh{animation:hfresh 1.2s ease}
@media(max-width:520px){#clockbox{grid-template-columns:1fr 1fr}#clockbox .when{grid-column:1/-1}#npray{border:0}}

@keyframes hswing{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@keyframes hmoon{50%{translate:0 6px;filter:drop-shadow(0 0 16px var(--a))}}
@keyframes hfresh{35%{scale:1.025;box-shadow:0 0 30px var(--a)}}
@media(prefers-reduced-motion:reduce){#scene *,#v>*,.g>*,.g button::after,#clockbox,footer{animation:none!important;transition:none!important}.petal,.rip{display:none}}
</style>`);
enhance();
})();
