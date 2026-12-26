(()=>{
const lantern=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0-${y}V-34" stroke="var(--a)" stroke-width="2"/><circle r="38" fill="#ffb93c" opacity=".22"/><path d="M-6-34h12l10 14h-32zM-16-20h32l-5 42h-22zM-11 22h22l-11 14z" fill="var(--a)"/><path d="M-9-14h18l-3 30h-12z" fill="#fff2b0"/></g>`;
const minaret=(x,h)=>`<path d="M${x-6} 205v-${h}h-4v-7h5v-18l5-20 5 20v18h5v7h-4v${h}z"/>`;
const dome=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r*1.2} ${y-r} ${x-r/4} ${y-r} ${x} ${y-r*1.5}C${x+r/4} ${y-r} ${x+r*1.2} ${y-r} ${x+r} ${y}z"/>`;
const flowers=(x,s)=>Array.from({length:26},(_,i)=>`<circle cx="${x+s*(i*37%170)}" cy="${(i*23%70)*(1-(i*37%170)/220)}" r="${5+i%4}" fill="${i%3?'#c65bd6':'#f09be8'}"/>`).join('');
const stars=Array.from({length:60},(_,i)=>`<circle cx="${i*197%1200}" cy="${i*53%140}" r="${i%5?1:2}" fill="#fff" opacity=".7"/>`).join('');
const svg=`<svg id="scene" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:#070518"/><stop offset=".8" style="stop-color:var(--c)"/></linearGradient></defs>
<rect width="1200" height="260" fill="url(#sky)"/>${stars}
<path d="M300 35a42 42 0 1 0 40 62 34 34 0 0 1-40-62z" fill="#ffe29a"/>
<g fill="#1a0f22" stroke="var(--a)" stroke-width="1.5">${minaret(830,120)}${minaret(1090,120)}${minaret(870,85)}${minaret(1050,85)}<path d="M870 205v-55h180v55z"/>${dome(960,150,48)}${dome(895,155,24)}${dome(1025,155,24)}</g>
<g fill="#ffd36b">${[885,915,945,975,1005,1035].map(x=>`<path d="M${x-7} 195v-18q7-12 14 0v18z"/>`).join('')}</g>
<rect y="205" width="1200" height="55" fill="var(--b)"/>
<path d="M60 218h180M300 235h90M850 220h220M890 237h140M930 250h70" stroke="#ffd36b" stroke-width="2" opacity=".5"/>
<path d="M420 260V120q0-35 60-42 40-5 50-35 30-32 70-38 40 6 70 38 10 30 50 35 60 7 60 42v140z" fill="var(--b)" stroke="var(--a)" stroke-width="3"/>
<text x="600" y="145" text-anchor="middle" font-size="72" font-weight="700" fill="var(--a)" font-family="Cairo">الرسالة</text>
<text x="600" y="190" text-anchor="middle" font-size="22" fill="var(--a)" font-family="Cairo">رفيقك في طاعة الله</text>
${lantern(130,110)}${lantern(220,75)}${lantern(1140,120)}${flowers(0,1)}${flowers(1200,-1)}</svg>`;
document.querySelectorAll('header,#hero,#corner,#banner,#scene').forEach(e=>e.style.display='none');
document.body.insertAdjacentHTML('afterbegin',svg);
document.head.insertAdjacentHTML('beforeend',`<style>
#banner{display:none}
#scene{display:block;width:100%;height:clamp(150px,22vw,300px);border-bottom:3px solid var(--a)}
body{background:radial-gradient(ellipse at top,var(--c),var(--b) 70%) fixed var(--b);min-height:100vh}
#v{max-width:900px}.g{gap:14px}
.g button,footer button{border:2px solid var(--a);border-radius:30px;background:linear-gradient(var(--c),var(--b));box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px #d9a84e99,0 4px 14px #0007;cursor:pointer;font-weight:700}
.g button:hover{box-shadow:0 0 18px var(--a)}
.k{border:2px solid var(--a);border-radius:22px}
button[onclick*="'azkar'"]:not(:has(b))::before{content:'📿 '}
button[onclick*="'had'"]:not(:has(b))::before{content:'🕌 '}
button[onclick*="'mus'"]:not(:has(b))::before{content:'📖 '}
button[onclick*="'quran'"]:not(:has(b))::before{content:'🎧 '}
button[onclick*="'pray'"]:not(:has(b))::before{content:'🕋 '}
button[onclick*="'teb'"]:not(:has(b))::before{content:'✨ '}
button[onclick^="setTh"]::before{content:'🎨 '}
</style>`);
})();
