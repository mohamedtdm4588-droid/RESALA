// pages.js : تصميم صفحتي المصحف ومواقيت الصلاة (زخارف + ثيمات + حركات)
// الألوان تتبع نظام الثيمات الموجود: theme() في app.js يكتب data-th على body
(()=>{
const v=document.querySelector('#v');
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ar=n=>n.toLocaleString('ar-EG');

// بداية كل جزء [سورة، آية]
const JUZ=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const juzOf=(s,a)=>JUZ.reduce((j,[x,y],i)=>s>x||(s===x&&a>=y)?i+1:j,1);

// ===== الرسومات =====
const svg=(vb,body,cls='')=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const lantern=svg('0 0 60 170','<path d="M30 0v62" class="ln"/><path class="au" d="M24 62h12l13 17H11zM12 79h36l-7 48H19zM18 127h24l-12 17z"/><path class="fl" d="M19 84h22l-5 38H24z"/><path class="ln" d="M30 84v38M20 101h20"/>');
const moon=svg('0 0 100 100','<path class="au" d="M45 8a42 42 0 1 0 45 62 35 35 0 0 1-45-62z"/>');
const dome=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r*1.25} ${y-r} ${x-r/4} ${y-r} ${x} ${y-r*1.5}C${x+r/4} ${y-r} ${x+r*1.25} ${y-r} ${x+r} ${y}z"/>`;
const minaret=(x,h)=>`<path d="M${x-6} 180v${-h}h-4v-7h4v-14l6-20 6 20v14h4v7h-4v${h}z"/>`;
const mosque=svg('0 0 320 190',`<g class="mq">${minaret(30,110)}${minaret(290,110)}${minaret(68,76)}${minaret(252,76)}<path d="M62 180v-55h196v55z"/>${dome(160,125,50)}${dome(96,125,24)}${dome(224,125,24)}</g><g class="win">${rep(7,i=>`<path d="M${82+i*25} 172v-18q6-11 12 0v18z"/>`)}</g><path class="ln" d="M5 181h310"/>`,'mosque');
const corner=svg('0 0 100 100','<path class="ln" d="M2 98V2h96M10 70V10h60M10 40q30 0 30-30M2 70q28 0 28-28 14 14 28 0 0-28-28-28"/><circle class="au" cx="22" cy="22" r="6"/>');
const palm=svg('0 0 100 160','<path class="au" d="M47 160q6-60 0-104h7q8 50 1 104zM50 55Q20 30 2 55q28-12 48 0zM50 55Q35 10 5 18q30 6 45 37zM50 55Q70 10 97 20 68 22 50 55zM50 55q35-22 48 3-25-13-48-3z"/>');
const blossom=svg('0 0 100 100',rep(3,k=>`<g transform="translate(${[30,68,35][k]} ${[30,45,72][k]}) scale(${[1,.8,.65][k]})">${rep(5,i=>`<ellipse class="pet" cy="-14" rx="9" ry="14" transform="rotate(${i*72})"/>`)}<circle class="au" r="6"/></g>`));
// نقشة هندسية مختلفة لكل ثيم
const TILE=[
 '<path d="M40 8l9 23 23 9-23 9-9 23-9-23-23-9 23-9zM17 17h46v46H17z"/>', // أخضر: نجمة ثمانية
 '<circle cx="40" cy="40" r="14"/><path d="M40 0q16 26 0 52Q24 26 40 0M80 40Q54 56 28 40q26-16 52 0"/>', // أبيض: أزهار
 '<path d="M10 14l26 10 14-16M36 24l8 34 28 8"/><circle cx="10" cy="14" r="2"/><circle cx="36" cy="24" r="3"/><circle cx="50" cy="8" r="2"/><circle cx="44" cy="58" r="2"/><circle cx="72" cy="66" r="3"/>', // كحلي: سماء
 '<path d="M20 5h40l20 35-20 35H20L0 40zM40 5v70M0 40h80"/>', // بني: سداسي كلاسيكي
 '<path d="M40 40q-20-30 0-38 20 8 0 38 30-20 38 0-8 20-38 0 20 30 0 38-20-8 0-38-30 20-38 0 8-20 38 0z"/>', // بنفسجي: زهرة
 '<path d="M40 0l40 40-40 40L0 40zM40 16l24 24-24 24-24-24z"/>', // أسود: معينات
 '<path d="M0 80V40a40 40 0 0 1 80 0v40M20 80V45a20 20 0 0 1 40 0v35"/>', // بيج: أقواس
 '<path d="M0 30q20-20 40 0t40 0M0 60q20-20 40 0t40 0"/><circle cx="40" cy="45" r="4"/>' // فيروزي: موج
];
const bg=`<div id="pgfx" aria-hidden="true">
<svg class="tiles"><defs>${TILE.map((t,i)=>`<pattern id="tl${i}" width="80" height="80" patternUnits="userSpaceOnUse">${t}</pattern>`).join('')}</defs>${TILE.map((t,i)=>`<rect class="t${i}" width="100%" height="100%" fill="url(#tl${i})"/>`).join('')}</svg>
<div class="wood"></div>
<div class="stars">${rep(28,i=>`<i style="left:${i*37%100}%;top:${i*53%92}%;--d:${-i*.9}s;--s:${2+i%3}px"></i>`)}</div>
<div class="moon">${moon}</div>
${[1,2,3,4].map(i=>`<div class="lamp l${i}"><div class="sw">${lantern}</div></div>`).join('')}
<div class="palm p1">${palm}</div><div class="palm p2">${palm}</div>
<div class="bloom b1">${blossom}</div><div class="bloom b2">${blossom}</div>
<div class="frame">${['tl','tr','bl','br'].map(c=>`<div class="cn ${c}">${corner}</div>`).join('')}<u class="e top"></u><u class="e bot"></u><u class="e lft"></u><u class="e rgt"></u></div></div>`;

const sun=(y,extra='')=>`<circle cx="24" cy="${y}" r="8"/><path d="M24 ${y-16}v5M10 ${y}h5M33 ${y}h5M14 ${y-10}l3.5 3.5M34 ${y-10}l-3.5 3.5"/>${extra}`;
const ICON={
 fajr:'<path d="M8 40h32M12 40V28h24v12M14 28c0-9 7-9 10-16 3 7 10 7 10 16M21 40v-5a3 3 0 0 1 6 0v5"/>',
 sunrise:sun(28,'<path d="M6 40h36M24 46V34M20 38l4-4 4 4"/>'),
 dhuhr:sun(24,'<path d="M24 35v5M14 34l3.5-3.5M34 34l-3.5-3.5"/>'),
 asr:sun(20,'<path d="M16 42h19a6 6 0 0 0 0-12 9 9 0 0 0-17 2 5 5 0 0 0-2 10z"/>'),
 maghrib:'<path d="M14 34a10 10 0 0 1 20 0M5 34h38M11 40h26M24 8v12M19 15l5 5 5-5"/>',
 isha:'<path d="M22 8a16 16 0 1 0 18 23 13 13 0 0 1-18-23zM34 9v8M30 13h8M41 20v4M39 22h4"/>'};

// ===== الثيمات: ألوان زخرفية لكل رقم ثيم في TH =====
const PAL=[ // bg1,bg2,gold,glow,card,cardText,head,paper,line
 ['#021b12','#0a4a33','#e9c466','#3dff9e','#06301f','#fff3cf','#ffe08a','#fbf3dd','#b99442'],
 ['#fffdf8','#f1e6cf','#b98f2f','#ffd978','#fffaf0','#3b2b0b','#5c430c','#fffdf6','#cfae62'],
 ['#030a24','#132a66','#e9c466','#4d8dff','#0a1844','#eef4ff','#ffe08a','#fbf3dd','#b99442'],
 ['#1f0f05','#5a3217','#d99a55','#ff9d3d','#33190a','#ffefd9','#ffd08a','#f8ead0','#b07a3c'],
 ['#14022a','#45107a','#e9c466','#b96bff','#26064a','#f8ecff','#ffe08a','#fbf2e2','#b99442'],
 ['#030302','#1a160a','#ffd36a','#ffb52e','#0e0c06','#ffefc0','#ffd975','#f9efd4','#c89b35'],
 ['#f8ecd2','#e5cc9d','#8d6423','#e0a84a','#fbf1dc','#3a2408','#4f3008','#fdf5e2','#b08a45'],
 ['#012627','#06625f','#e9c466','#2ff3e6','#04393a','#e9fffd','#ffe08a','#f9f3e0','#b99442']];
const ON='body:is(.p-mus,.p-pray)';
const css=PAL.map((p,i)=>`body[data-th="${i}"]{${['bg1','bg2','gold','glow','card','ct','head','paper','line'].map((n,k)=>`--${n}:${p[k]}`).join(';')}}body[data-th="${i}"] #pgfx .t${i}{display:block}`).join('')+`
${ON}{background:radial-gradient(ellipse at 50% 0,var(--bg2),var(--bg1) 75%) fixed var(--bg1);color:var(--ct)}
${ON} :is(#scene,.fx){display:none!important}
#pgfx{display:none;position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
${ON} #pgfx{display:block;animation:pg-fade .8s ease}
#pgfx>*{position:absolute}
.tiles{inset:0;width:100%;height:100%;fill:none;stroke:var(--gold);stroke-width:1;opacity:.13;animation:pg-breathe 8s ease-in-out infinite}
.tiles rect{display:none}
.wood{inset:0;display:none;background:repeating-linear-gradient(93deg,#0000 0 9px,#ffb8601a 10px 12px,#0000 13px 27px,#00000038 29px 31px)}
body[data-th="3"] .wood{display:block}
.stars{inset:0}.stars i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:var(--head);box-shadow:0 0 6px var(--glow);animation:pg-star 11s var(--d) ease-in-out infinite}
body:is([data-th="1"],[data-th="6"]) .stars i{background:var(--gold);opacity:.4}
#pgfx .au,#pmosque .au{fill:var(--gold)}#pgfx .ln,#pmosque .ln{fill:none;stroke:var(--gold);stroke-width:2}
#pgfx svg{display:block;width:100%;height:100%}
.moon{top:22px;left:21%;width:clamp(44px,6vw,78px);aspect-ratio:1;filter:drop-shadow(0 0 16px var(--glow));animation:pg-breathe 6s ease-in-out infinite}
.lamp{top:0;width:clamp(26px,4.5vw,56px);height:calc(clamp(26px,4.5vw,56px)*2.83)}
.lamp .sw{width:100%;height:100%;transform-origin:50% 0;animation:pg-swing 6s ease-in-out infinite;filter:drop-shadow(0 0 10px var(--glow))}
.lamp .fl{fill:#fff1ad;animation:pg-breathe 3s ease-in-out infinite}
.l1{left:3%}.l2{left:11%;transform:scale(.7);transform-origin:top}.l3{right:3%}.l4{right:11%;transform:scale(.7);transform-origin:top}
.l2 .sw,.l3 .sw{animation-delay:-3s}
.palm,.bloom{display:none}
.palm{bottom:70px;width:clamp(60px,9vw,130px);height:clamp(96px,14vw,208px);opacity:.35}.p1{left:8px}.p2{right:8px;transform:scaleX(-1)}
body:is([data-th="6"],[data-th="7"]) .palm{display:block}
.bloom{width:clamp(70px,10vw,140px);aspect-ratio:1;bottom:70px;opacity:.6}.b1{left:4px}.b2{right:4px;transform:scaleX(-1)}
body:is([data-th="0"],[data-th="1"],[data-th="4"]) .bloom{display:block}
.pet{fill:#fff6e4;stroke:var(--gold)}body[data-th="4"] .pet{fill:#a35be0}body[data-th="0"] .pet{fill:#2f8a57}
.frame{inset:6px;border:2px solid var(--gold);border-radius:18px;box-shadow:inset 0 0 0 4px var(--bg1),inset 0 0 0 5px var(--line),inset 0 0 30px -8px var(--glow)}
.cn{position:absolute;width:clamp(44px,7vw,96px);aspect-ratio:1;filter:drop-shadow(0 0 5px var(--glow))}
.cn.tl{top:2px;left:2px}.cn.tr{top:2px;right:2px;transform:scaleX(-1)}.cn.bl{bottom:2px;left:2px;transform:scaleY(-1)}.cn.br{bottom:2px;right:2px;transform:scale(-1)}
.e{position:absolute;overflow:hidden}.e::after{content:'';position:absolute;inset:0}
.e.top,.e.bot{left:0;right:0;height:3px}.e.top{top:-2px}.e.bot{bottom:-2px}
.e.lft,.e.rgt{top:0;bottom:0;width:3px}.e.lft{left:-2px}.e.rgt{right:-2px}
.e.top::after,.e.bot::after{background:linear-gradient(90deg,#0000 35%,#fff6c8 50%,#0000 65%);animation:pg-runx 11s linear infinite}
.e.lft::after,.e.rgt::after{background:linear-gradient(#0000 35%,#fff6c8 50%,#0000 65%);animation:pg-runy 11s linear infinite}
.e.bot::after,.e.lft::after{animation-direction:reverse}

#v>:is(#mushaf,#pray){animation:none}
.ph{width:max-content;max-width:72%;box-sizing:border-box;margin:6px auto 16px;padding:6px 40px 10px;text-align:center;background:var(--card);border:2px solid var(--gold);border-radius:44px;box-shadow:0 0 0 4px var(--bg1),0 0 0 5px var(--line),0 0 22px -4px var(--glow)}
.pt{margin:0;font-size:clamp(22px,4.2vw,36px);color:var(--head);line-height:1.7}
.ps{display:inline-block;min-height:1.9em;line-height:1.9;padding:0 16px;border-radius:20px;font-size:14px;font-weight:700;border:1px solid var(--line);color:var(--ct);font-variant-numeric:tabular-nums}

/* ===== المصحف: لا توجد أي حركة على النص ===== */
#mushaf .ph{position:sticky;top:6px;z-index:3;animation:pg-fade .7s ease}
.mframe{background:var(--paper);border:3px solid var(--gold);border-radius:22px;padding:14px clamp(12px,3vw,34px);box-shadow:inset 0 0 0 4px var(--paper),inset 0 0 0 5px var(--line),0 0 26px -6px var(--glow)}
#mtext{font-size:28px;line-height:2.6;color:#1d1405;text-align:justify;background:repeating-linear-gradient(#0000 0 calc(2.6em - 1px),#b9944266 0 2.6em)}
#mtext .an{display:inline-block;box-sizing:border-box;min-width:1.7em;height:1.7em;padding:0 3px;line-height:1.55em;font-size:.62em;text-align:center;vertical-align:middle;color:#5c430c;border:2px solid var(--line);border-radius:50%;box-shadow:0 0 0 2px var(--paper),0 0 0 3px var(--line);margin:0 4px}
#mtext .an i{font-size:0}

/* ===== المواقيت ===== */
body.p-pray #v{max-width:1080px}
.pgrid{display:grid;grid-template-columns:minmax(220px,1fr) minmax(0,1.7fr);gap:18px;align-items:center}
.pside{display:flex;flex-direction:column;align-items:center;gap:12px}
#pray :is(select,#ptry){background:var(--card);color:var(--ct);border:2px solid var(--gold);border-radius:30px;padding:9px 30px;font-weight:700;cursor:pointer}
#pmosque{width:100%;max-width:330px}#pmosque svg{width:100%;display:block;filter:drop-shadow(0 0 12px var(--glow))}
#pmosque .mq{fill:var(--card);stroke:var(--gold);stroke-width:1.5}#pmosque .win{fill:#ffd96e;animation:pg-breathe 4s ease-in-out infinite}
#pcount{text-align:center;min-height:4em}#pcount span{display:block;font-size:14px}#pcount b{display:block;font-size:30px;color:var(--head);font-variant-numeric:tabular-nums;direction:ltr}
.pcards{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.pc{display:grid;grid-template-columns:44px auto 1fr auto;align-items:center;gap:12px;min-height:58px;padding:4px 20px;background:var(--card);border:2px solid var(--gold);border-radius:40px;box-shadow:inset 0 0 0 3px var(--card),inset 0 0 0 4px var(--line);position:relative;animation:pg-in .5s calc(var(--i)*70ms) backwards;transition:transform .2s,box-shadow .2s}
.pc:hover{transform:translateY(-2px);box-shadow:inset 0 0 0 3px var(--card),inset 0 0 0 4px var(--line),0 4px 16px -4px var(--glow)}
.pic svg{width:40px;height:40px;display:block;fill:none;stroke:var(--gold);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pn{font-size:21px;font-weight:700}
.pc time{grid-column:4;font-size:clamp(24px,4vw,32px);font-weight:700;color:var(--head);font-variant-numeric:tabular-nums}
.pbadge{visibility:hidden;justify-self:center;font:700 12px Cairo,sans-serif;padding:2px 12px;border-radius:20px;background:var(--gold);color:var(--card);white-space:nowrap}
.pc.next{border-width:3px}.pc.next .pbadge{visibility:visible}
.pc.next::after{content:'';position:absolute;inset:-4px;border-radius:inherit;pointer-events:none;box-shadow:0 0 22px 3px var(--gold);animation:pg-breathe 3s ease-in-out infinite}
@media(max-width:700px){.pgrid{grid-template-columns:1fr}#pmosque{max-width:200px}.pc{grid-template-columns:34px auto 1fr auto;gap:8px;padding:4px 12px}.pic svg{width:32px;height:32px}.moon{display:none}.l2,.l4{display:none}.ph{max-width:66%;padding-inline:18px}#mtext{font-size:26px}}

/* أزرار الأسفل */
${ON} footer{background:var(--card);border-top:2px solid var(--gold);z-index:6}
${ON} footer>button{background:var(--card);color:var(--ct);border:2px solid var(--gold);box-shadow:inset 0 0 0 3px var(--card),inset 0 0 0 4px var(--line);transition:transform .2s,box-shadow .2s}
${ON} :is(footer>button,#ptry):hover{transform:translateY(-3px);box-shadow:0 0 16px var(--glow)}

#thfade{position:fixed;inset:0;z-index:-1;pointer-events:none;animation:pg-out .7s ease forwards}
@keyframes pg-fade{from{opacity:0}}
@keyframes pg-out{to{opacity:0;visibility:hidden}}
@keyframes pg-in{from{opacity:0;transform:translateY(14px)}}
@keyframes pg-breathe{50%{opacity:.6}}
@keyframes pg-swing{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(3.5deg)}}
@keyframes pg-star{50%{transform:translate(14px,-22px);opacity:.25}}
@keyframes pg-runx{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes pg-runy{from{transform:translateY(-100%)}to{transform:translateY(100%)}}
@media(prefers-reduced-motion:reduce){#pgfx,#pgfx *,#pmosque *,#thfade,.ph,.pc,.pc::after{animation:none!important;transition:none!important}.e::after{display:none}#thfade{display:none}}`;

document.head.insertAdjacentHTML('beforeend',`<style id="pgcss">${css}</style>`);
document.body.insertAdjacentHTML('beforeend',bg);

// تلاشي ناعم عند تغيير الثيم (من لون الثيم السابق)
let oldBg=TH[S.th][1];
new MutationObserver(()=>{
  const d=document.createElement('div');d.id='thfade';d.style.background=oldBg;oldBg=TH[S.th][1];
  document.querySelector('#thfade')?.remove();document.body.append(d);setTimeout(()=>d.remove(),750);
}).observe(document.body,{attributes:true,attributeFilter:['data-th']});

// رقم الجزء والآية الظاهرة أعلى الشاشة
function position(){
  const m=v.querySelector('#mushaf');if(!m)return;
  const list=m.querySelectorAll('.ay'),top=m.querySelector('.ph').getBoundingClientRect().bottom;
  let lo=0,hi=list.length-1;
  while(lo<hi){const k=lo+hi>>1,r=list[k].getClientRects();r[r.length-1].bottom>top+20?hi=k:lo=k+1}
  const s=+m.dataset.s+1,a=lo+1;
  m.querySelector('#mpos').textContent=`الجزء ${ar(juzOf(s,a))} • الآية ${ar(a)} من ${ar(list.length)}`;
}
let queued=false;
const later=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;position()})}};
addEventListener('scroll',later,{passive:true});addEventListener('resize',later);

// الصلاة القادمة والعداد التنازلي
function countdown(){
  const p=v.querySelector('#pray');if(!p)return;
  const now=new Date;
  if(p.dataset.day!==now.toDateString())return pray();
  const five=CARDS.filter(c=>c[0]!=='sunrise');
  let t=prayerTimes(now),n=five.find(c=>t[c[0]]>now),tomorrow=!n;
  if(tomorrow){t=prayerTimes(new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,12));n=five[0]}
  p.querySelectorAll('.pc').forEach(c=>c.classList.toggle('next',c.dataset.k===n[0]));
  const s=Math.max(0,Math.ceil((t[n[0]]-now)/1000));
  p.querySelector('#pcount span').textContent=`الوقت المتبقي لصلاة ${n[1]}${tomorrow?' (غداً)':''}`;
  p.querySelector('#pcount b').textContent=[s/3600|0,(s/60|0)%60,s%60].map(x=>ar(x).padStart(2,'٠')).join(':');
}
setInterval(countdown,1000);

new MutationObserver(()=>{
  const m=v.querySelector('#mushaf'),p=v.querySelector('#pray');
  document.body.classList.toggle('p-mus',!!m);document.body.classList.toggle('p-pray',!!p);
  if(m){position();document.fonts.ready.then(position)}
  if(p){
    p.querySelector('#pmosque').innerHTML=mosque;
    p.querySelectorAll('.pc').forEach(c=>c.querySelector('.pic').innerHTML=svg('0 0 48 48',ICON[c.dataset.k]));
    countdown();
  }
}).observe(v,{childList:true});
})();
