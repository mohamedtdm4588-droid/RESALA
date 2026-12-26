// design.js : الواجهة الفاخرة + الأنيميشن (بتشتغل على كل الثيمات)
(()=>{
const $q=s=>document.querySelector(s),v=$q('#v');
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const at=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
const flower=(x,y,s)=>at(x,y,s,`<path class="leaf" d="M0 0Q45-40 75-5Q40 20 0 0M0 0Q-10 55 30 70Q45 30 0 0"/><g class="sway">${rep(5,i=>`<ellipse cy="-15" rx="10" ry="16" fill="#fff6dd" transform="rotate(${i*72})"/>`)}<circle r="7" fill="#f5b52e"/></g>`);
const lantern=(x,y,s)=>at(x,y,s,`<g class="swing"><path d="M0-95V-42" stroke="var(--a)" stroke-width="3"/><circle class="halo" r="58" fill="url(#glow)"/><path d="M-7-42h14l15 18h-44zM-22-24h44l-7 52h-30zM-15 28h30l-15 18z" fill="var(--a)"/><path class="lamp" d="M-13-18h26l-5 40h-16z" fill="#fff0a8"/><path d="M0-18v40M-12 2h24" stroke="var(--a)" stroke-width="2"/></g>`);
const tree=(x,y,s)=>at(x,y,s,`<g class="sway"><path d="M-3 0h6v-30h-6z" fill="var(--tree)"/><circle cy="-42" r="24" fill="var(--tree)"/><circle cx="-18" cy="-30" r="17" fill="var(--tree)"/><circle cx="18" cy="-30" r="17" fill="var(--tree)"/></g>`);
const dome=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r*1.25} ${y-r} ${x-r/4} ${y-r} ${x} ${y-r*1.5}C${x+r/4} ${y-r} ${x+r*1.25} ${y-r} ${x+r} ${y}z"/><path d="M${x} ${y-r*1.5}v-12"/>`;
const minaret=(x,y,h)=>`<path d="M${x-6} ${y}v${-h}h-4v-7h4v-16l6-22 6 22v16h4v7h-4v${h}z"/>`;
const mosque=(x,y,s)=>at(x,y,s,`<g fill="var(--mq)" stroke="var(--a)" stroke-width="1.5">${minaret(-125,0,125)}${minaret(125,0,125)}${minaret(-90,0,90)}${minaret(90,0,90)}<path d="M-95 0v-55H95V0z"/>${dome(0,-55,48)}${dome(-62,-55,23)}${dome(62,-55,23)}</g>${rep(9,i=>`<path class="win" style="animation-delay:${i*.35}s" d="M${i*20-86}-8v-18q6-11 12 0v18z"/>`)}`);

// ===== الهيدر =====
const hero=`<svg id="hero2" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="sk" x2="0" y2="1"><stop style="stop-color:var(--sky)"/><stop offset="1" style="stop-color:var(--c)"/></linearGradient>
<radialGradient id="glow"><stop stop-color="#ffc54d" stop-opacity=".7"/><stop offset="1" stop-color="#ffc54d" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="300" fill="url(#sk)"/>
<g class="stars">${rep(60,i=>`<circle class="tw" style="animation-delay:-${i%9*.4}s" cx="${i*197%1200}" cy="${i*53%170}" r="${i%5?1.2:2.4}"/>`)}<path class="shoot" d="M520 20l60 22"/></g>
<g class="moon"><circle cx="310" cy="85" r="75" fill="url(#glow)"/><path d="M300 35a52 52 0 1 0 55 76 43 43 0 0 1-55-76z" fill="#ffd978"/></g>
${rep(9,i=>tree(20+i*45,245,.8+i%3*.2))}${rep(3,i=>tree(1125+i*40,245,1))}
${mosque(955,240,1)}
<rect y="240" width="1200" height="60" fill="var(--b)"/>
${rep(22,i=>`<path class="water" style="animation-delay:-${i%7*.5}s" d="M${i*173%1150} ${250+i*17%45}h${30+i%4*18}"/>`)}
<path class="arch" d="M385 300V135q0-35 60-42 45-3 52-38 30-30 65-33Q585 10 600 2q15 8 38 20 35 3 65 33 7 35 52 38 60 7 60 42v165"/>
<image href="icon.png" class="float" x="562" y="22" width="76" height="76"/>
<text class="title" x="600" y="185" text-anchor="middle">الرسالة</text>
<text class="sub" x="600" y="235" text-anchor="middle">✦ رفيقك في طاعة الله ✦</text>
${lantern(140,120,1)}${lantern(1135,115,1)}${flower(35,35,1.3)}${flower(1165,35,1.3)}</svg>`;

// ===== خلفية أسفل الشاشة =====
const deco=`<div id="deco"><svg viewBox="0 0 1200 260" preserveAspectRatio="xMinYMax slice">
${rep(9,i=>`<g class="bird" style="animation-delay:-${i*2.3}s"><path transform="translate(${i*37} ${40+i*29%80})" d="M0 0q7-9 12 0q5-9 12 0"/></g>`)}
<g opacity=".75">${mosque(210,215,1.05)}${tree(45,220,1.5)}${tree(390,220,1.2)}${tree(440,222,.8)}</g>
<path class="wave" d="M-60 180C250 290 600 190 850 230S1100 150 1260 160"/><path class="wave" style="animation-delay:-3s" d="M-60 215C300 300 700 210 950 245S1150 190 1260 195"/></svg></div>`;

const ic=(d)=>`<svg class="ic" viewBox="0 0 24 24">${d}</svg>`;
const I={
azkar:rep(10,i=>`<circle cx="${12+7*Math.cos(i*.628)}" cy="${10+7*Math.sin(i*.628)}" r="2"/>`)+'<path d="M12 18v5"/>',
had:'<path d="M3 21v-8h18v8M6 13c0-5 4-5 6-9 2 4 6 4 6 9M10 21v-4h4v4"/>',
mus:'<path d="M12 6C9 3 5 4 2 5v14c3-1 7-2 10 1 3-3 7-2 10-1V5c-3-1-7-2-10 1v14"/>',
quran:'<path d="M4 16v-4a8 8 0 0 1 16 0v4M4 14h3v6H4zM17 14h3v6h-3z"/>',
pray:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
theme:'<path d="M12 3a9 9 0 1 0 0 18c3 0 0-4 3-4h3c5-3 2-14-6-14z"/><circle cx="8" cy="9" r="1"/><circle cx="14" cy="7" r="1"/><circle cx="7" cy="14" r="1"/>',
home:'<path d="M3 11l9-8 9 8M5 10v11h5v-6h4v6h5V10"/>',
set:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3"/>',
up:'<path d="M20 8A9 9 0 0 0 4 9M4 4v5h5M4 16a9 9 0 0 0 16-1M20 20v-5h-5"/>'};
I.teb=I.azkar;
const put=(b,k,txt)=>{if(b&&!b.querySelector('.ic'))b.innerHTML=ic(I[k])+`<span>${txt??b.textContent}</span>`};

const css=`
body{--sky:#030c14;--tree:#082a19;--mq:var(--b);padding-bottom:170px}
body.light{--sky:#a9d8f5;--tree:#5f9a58;--mq:var(--c)}
body.light .stars{display:none}
header,#scene,#banner{display:none!important}
#hero2{display:block;width:100%;height:clamp(180px,25vw,330px);border-bottom:3px solid var(--a)}
#hero2 .tw{fill:#fff;animation:tw 2.5s infinite}
.shoot{stroke:#fff;stroke-width:2;stroke-dasharray:20 90;animation:shoot 6s linear infinite}
.moon{animation:bob 5s ease-in-out infinite}
.halo,.lamp{animation:tw 2.2s ease-in-out infinite}
.win{fill:#ffd36b;animation:tw 3s infinite}
.water,.wave{fill:none;stroke:var(--a);stroke-width:2;animation:drift 6s ease-in-out infinite}
.water{opacity:.45}
.arch{fill:var(--c);stroke:var(--a);stroke-width:5;stroke-dasharray:60 6;animation:dash 4s linear infinite}
.title{font:700 84px Cairo,sans-serif;fill:var(--a);animation:shineT 3s ease-in-out infinite}
.sub{font:700 25px Cairo,sans-serif;fill:var(--a)}
.leaf{fill:#3f8f3a}
.swing,.sway,.float{transform-box:fill-box}
.swing{transform-origin:top;animation:swing 4s ease-in-out infinite}
.sway{transform-origin:bottom;animation:swing 6s ease-in-out infinite}
.float{animation:bob 3s ease-in-out infinite}
#deco{position:fixed;bottom:60px;left:0;right:0;height:250px;z-index:-1;pointer-events:none}
#deco svg{width:100%;height:100%}
.bird path{fill:none;stroke:var(--a);stroke-width:2}
.bird{animation:fly 25s linear infinite}
#v{max-width:1150px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px}
@media(min-width:850px){.g:has([onclick="go('azkar')"]),.g:has([onclick^="setTh"]){grid-template-columns:repeat(5,1fr)}}
.g button,footer>button,.act button{display:flex;align-items:center;justify-content:center;gap:10px;position:relative;overflow:hidden;min-height:60px;border-radius:40px!important;animation:in .6s backwards,pulse 3s 1s infinite}
.g button:hover,footer>button:hover,.act button:hover{transform:translateY(-4px) scale(1.04);filter:brightness(1.25)}
.g::after{content:none}
button::before{content:none!important}
.ic{width:28px;height:28px;flex:none;fill:none;stroke:var(--a);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;animation:wig 3s ease-in-out infinite}
.k{box-shadow:inset 0 0 0 3px var(--b),0 0 14px #0006;animation:in .5s backwards,pulse 4s 1s infinite}
.bar{border-radius:40px!important;text-align:center}
.bar select{padding:6px 30px;margin:0 8px}
.bar input[type=checkbox]{width:22px;height:22px;accent-color:var(--a);vertical-align:middle}
#q{width:100%;box-sizing:border-box;border-radius:40px;border-width:2px;margin-bottom:16px}
.act{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}
.act button{padding:8px 28px}
footer{background:linear-gradient(var(--c),var(--b))}
footer>button{display:inline-flex;margin:0 6px;min-height:46px}
#mp[hidden]{display:flex!important}
#mp{animation:pulse 3s infinite}
#mp-play{animation:beat 1.6s infinite}
.corner{position:absolute;bottom:0;width:90px;height:90px;pointer-events:none}
@media(max-width:600px){.corner{display:none}}
@keyframes tw{50%{opacity:.25}}
@keyframes bob{50%{transform:translateY(-8px)}}
@keyframes swing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes drift{50%{transform:translateX(25px);opacity:.2}}
@keyframes dash{to{stroke-dashoffset:-132}}
@keyframes shoot{0%,70%{stroke-dashoffset:110;opacity:1}100%{stroke-dashoffset:0;opacity:0;transform:translate(90px,33px)}}
@keyframes shineT{50%{filter:drop-shadow(0 0 14px var(--a))}}
@keyframes pulse{50%{box-shadow:inset 0 0 0 3px var(--c),0 0 18px var(--a)}}
@keyframes wig{85%{transform:rotate(0)}90%{transform:rotate(-14deg)}95%{transform:rotate(14deg)}}
@keyframes beat{50%{transform:scale(1.12)}}
@keyframes fly{from{transform:translateX(-350px)}to{transform:translateX(1250px)}}`;

// ===== البحث في الأذكار والأحاديث =====
const clean=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا');
function search(q,out){
  q=clean(q.trim());
  if(q.length<2)return out.innerHTML='';
  const all=[...AZKAR.flatMap(c=>c.i.map(z=>[c.c,z[0]])),...HADITH];
  const r=all.filter(x=>clean(x[1]).includes(q)).slice(0,20);
  out.innerHTML=r.map(x=>`<div class="k"><b>${x[0]}</b><br>${x[1]}</div>`).join('')||'<div class="k">مفيش نتائج</div>';
}

function decorate(){
  document.body.classList.toggle('light',S.th===1||S.th===6);
  v.querySelectorAll('.g button').forEach(b=>{
    const o=b.getAttribute('onclick')||'',m=o.match(/go\('(\w+)'\)/);
    if(m&&I[m[1]])put(b,m[1]);else if(o.startsWith('setTh'))put(b,'theme');
  });
  const num=v.querySelector('input[type=number]');
  if(!num||$q('#q'))return;
  const bar=num.closest('.k');bar.classList.add('bar');num.hidden=true;
  const sel=document.createElement('select');
  [...new Set([1,5,10,15,30,60,S.mins])].sort((a,b)=>a-b).forEach(n=>sel.add(new Option(n,n,false,n===S.mins)));
  sel.onchange=()=>{num.value=sel.value;num.dispatchEvent(new Event('change'))};
  num.after(sel);
  v.querySelector('.k:not(.bar)').hidden=true;
  const q=document.createElement('input'),out=document.createElement('div');
  q.id='q';q.placeholder='🔍 ابحث في الأذكار والأحاديث… مثلاً: اللهم';
  q.oninput=()=>search(q.value,out);
  v.prepend(q,out);
  const act=document.createElement('div');act.className='act';
  const up=v.querySelector('[onclick^="update"]'),tr=$q('#try');
  put(up,'up');if(tr)put(tr,'quran',tr.textContent.replace('🔊',''));
  act.append(...[up,tr].filter(Boolean));v.append(act);
}

document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
document.body.insertAdjacentHTML('afterbegin',hero+deco);
const foot=$q('footer');
put(foot.querySelector('[onclick*="home"]'),'home','الرئيسية');
put(foot.querySelector('[onclick*="set"]'),'set','الإعدادات');
foot.insertAdjacentHTML('beforeend',['left','right'].map(s=>`<svg class="corner" style="${s}:0" viewBox="0 0 90 90">${flower(s==='left'?30:60,60,1)}</svg>`).join(''));
$q('#mp-play').textContent='▶';
new MutationObserver(decorate).observe(v,{childList:true});
decorate();
})();
