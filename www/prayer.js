// صفحة مواقيت الصلاة الفاخرة: تستبدل pray() وحساب المواقيت فقط
(()=>{
const M={Egyptian:'المصرية',UmmAlQura:'أم القرى',MuslimWorldLeague:'رابطة العالم الإسلامي',Karachi:'كراتشي',Dubai:'دبي',Kuwait:'الكويت',Qatar:'قطر',Turkey:'تركيا',NorthAmerica:'أمريكا الشمالية'};
const L=[['fajr','الفجر','🕌'],['sunrise','الشروق','🌅'],['dhuhr','الظهر','☀️'],['asr','العصر','⛅'],['maghrib','المغرب','🌇'],['isha','العشاء','🌙']];
const loc=()=>S.loc||CITY[S.city]||CITY[0];
const zone=()=>S.loc?undefined:(S.city>=7?'Asia/Riyadh':'Africa/Cairo'); // التوقيت الصيفي يُحسب تلقائياً
const day=d=>{const [y,m,n]=d.toLocaleDateString('en-CA',{timeZone:zone()}).split('-');return new Date(y,m-1,n,12)};
window.prayerTimes=d=>{const c=loc();return new adhan.PrayerTimes(new adhan.Coordinates(c[1],c[2]),d,adhan.CalculationMethod[S.method||'Egyptian']())};
window.times=d=>S.al===false?[]:PR.map(x=>[x[1],prayerTimes(day(d))[x[0]]]);
// مواقيت يوم المدينة المختارة بصرف النظر عن زر تنبيه الأذان (يستخدمها reminder.js)
window.dayTimes=d=>prayerTimes(day(d));
const tm=d=>d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',timeZone:zone()});
const q=s=>document.querySelector('#pr '+s);

const lamp=(x,l,d)=>`<g class="lamp" style="animation-delay:${d}s;transform-origin:${x}px 0"><path d="M${x} 0V${l}" class="ln"/><circle class="halo" cx="${x}" cy="${l+22}" r="30"/><path class="au" d="M${x-7} ${l}h14l7 10h-28zM${x-12} ${l+10}h24l-4 28h-16zM${x-8} ${l+38}h16l-8 10z"/><path class="lit" d="M${x-6} ${l+15}h12l-2 18h-8z"/></g>`;
const dome=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r*1.25} ${y-r} ${x-r/5} ${y-r} ${x} ${y-r*1.6}C${x+r/5} ${y-r} ${x+r*1.25} ${y-r} ${x+r} ${y}z"/>`;
const tower=x=>`<path d="M${x-7} 250V110h-4v-8h6V80l5-22 5 22v22h6v8h-4v140z"/>`;
const scene=()=>`<svg class="sc" viewBox="0 0 400 250" role="img" aria-label="مسجد">
<circle class="glow" cx="200" cy="190" r="120"/>${Array.from({length:24},(_,i)=>`<circle class="star" cx="${i*97%400}" cy="${i*53%120}" r="${1+i%3/2}" style="animation-delay:${i%7/2}s"/>`).join('')}
<path class="au moon" d="M322 28a30 30 0 1 0 30 46 25 25 0 0 1-30-46z"/>
<g class="mq">${tower(70)}${tower(330)}${tower(115)}${tower(285)}${dome(200,170,55)}${dome(145,190,27)}${dome(255,190,27)}<path d="M95 250v-62h210v62zM140 170h120v20H140z"/></g>
<g class="win">${[120,150,180,220,250,280].map((x,i)=>`<path d="M${x-7} 240v-26q7-14 14 0v26z" style="animation-delay:${i/3}s"/>`).join('')}</g>
${lamp(30,30,0)}${lamp(72,8,1.3)}${lamp(378,45,.7)}</svg>`;

window.pray=function(){
 const now=new Date,t=prayerTimes(day(now));
 const hij=new Date(+now+(S.ram?.off||0)*864e5).toLocaleDateString('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric',timeZone:zone()});
 html(`<div id="pr" data-day="${day(now).toDateString()}" class="${S.anim===false?'still ':''}${S.night?'night':''}">
<header class="ph2"><h2>مواقيت الصلاة</h2><p>الصلاة نور الحياة</p></header>
<div class="info"><b id="clk"></b><span>${now.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:zone()})}</span><span>${hij}</span><span>📍 ${loc()[0]}</span></div>
<div class="grid"><ol>${L.map(([k,n,i],x)=>`<li data-k="${k}" style="--i:${x}"><span>${i}</span><span class="n">${n}</span><em></em><time>${tm(t[k])}</time></li>`).join('')}</ol>
<div class="side">${scene()}<div class="cd"><span id="nx"></span><b id="left"></b><progress id="bar" max="1"></progress></div><button data-pact="try">🔊 تجربة الأذان</button><button data-pact="stop">⏹ إيقاف</button></div></div>
<div class="opt2">
<label>المدينة <select data-pset="city">${S.loc?'<option selected>موقعي الحالي':''}${CITY.map((c,i)=>`<option value="${i}" ${!S.loc&&i==S.city?'selected':''}>${c[0]}`).join('')}</select></label>
<button data-pact="gps">📍 حدد موقعي</button>
<label>طريقة الحساب <select data-pset="method">${Object.entries(M).map(([k,n])=>`<option value="${k}" ${k===(S.method||'Egyptian')?'selected':''}>${n}`).join('')}</select></label>
<label><input type="checkbox" data-pset="al" ${S.al!==false?'checked':''}> تنبيه الصلاة</label>
<label><input type="checkbox" data-pset="anim" ${S.anim!==false?'checked':''}> الحركة</label>
<label><input type="checkbox" data-pset="night" ${S.night?'checked':''}> المشهد الليلي</label></div>
<div class="dots">${TH.map((h,i)=>`<button data-pth="${i}" title="${h[0]}" aria-label="${h[0]}" aria-pressed="${i==S.th}" style="background:linear-gradient(135deg,${h[2]} 55%,${h[3]} 55%)"></button>`).join('')}</div></div>`);
 tick();intro();
};
function tick(){
 const el=document.querySelector('#pr');if(!el||document.hidden)return;
 const now=new Date,d=day(now);if(el.dataset.day!==d.toDateString()){pray();timers();return}
 const all=[-1,0,1].flatMap(o=>{const t=prayerTimes(new Date(+d+o*864e5));return PR.map(p=>[p[0],p[1],t[p[0]]])});
 const i=all.findIndex(p=>p[2]>now),[k,n,at]=all[i],prev=all[i-1][2],s=Math.ceil((at-now)/1000);
 q('#clk').textContent=now.toLocaleTimeString('ar-EG',{timeZone:zone()});
 q('#nx').textContent='باقي على '+n;
 q('#left').textContent=[s/3600|0,s/60%60|0,s%60].map(x=>String(x).padStart(2,'0')).join(':');
 q('#bar').value=(now-prev)/(at-prev);
 const t=prayerTimes(d);
 el.querySelectorAll('li').forEach(li=>{const c=li.dataset.k,next=c===k;li.classList.toggle('next',next);li.classList.toggle('soon',next&&s<600);li.querySelector('em').textContent=next?'القادمة':t[c]<now?'انتهت':'لاحقاً'});
}
setInterval(tick,1000);
function intro(){
 if(window.introDone||S.anim===false||matchMedia('(prefers-reduced-motion:reduce)').matches)return;window.introDone=1;
 const o=document.createElement('div');o.id='intro';o.innerHTML='<div>☪<h2>الرسالة</h2><p>مواقيت الصلاة</p><small>اضغط للتخطي</small></div>';
 o.onclick=()=>o.remove();document.body.append(o);setTimeout(()=>o.remove(),2000);
}
const redo=()=>{save();timers();pray()};
const place=(a,b)=>{S.loc=['موقعي الحالي',a,b];redo()};
async function byIp(){
 if(!confirm('تعذر تحديد الموقع من الجهاز. أحدده تقريبياً من عنوان الإنترنت عبر خدمة ipwho.is؟'))return;
 try{const r=await(await fetch('https://ipwho.is/')).json();if(!r.success)throw 0;place(r.latitude,r.longitude)}catch(e){alert('تعذر تحديد الموقع، اختر المدينة يدوياً')}
}
document.addEventListener('click',e=>{const b=e.target.closest('#pr button');if(!b)return;
 if(b.dataset.pth){S.th=+b.dataset.pth;save();theme();document.body.classList.toggle('light',S.th===1||S.th===6);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 else if(b.dataset.pact==='try')azan();
 else if(b.dataset.pact==='stop')au.pause();
 else navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>place(p.coords.latitude,p.coords.longitude),byIp,{timeout:8000}):byIp();
});
document.addEventListener('change',e=>{const i=e.target.closest('#pr [data-pset]');if(!i)return;const k=i.dataset.pset;
 if(k==='city'){delete S.loc;S.city=+i.value}else S[k]=i.type==='checkbox'?i.checked:i.value;redo()});
document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('away',document.hidden);tick()});
document.head.insertAdjacentHTML('beforeend',`<style>
#pr{display:grid;gap:12px;animation:in .8s}#pr ol{list-style:none;margin:0;padding:0;display:grid;gap:8px;align-content:start}
.ph2{text-align:center;justify-self:center;border:2px solid var(--a);border-radius:50px 12px;padding:4px 40px;box-shadow:inset 0 0 0 4px var(--c),inset 0 0 0 5px var(--a)}.ph2 h2{margin:6px;color:var(--a);font-size:2rem}.ph2 p{margin:0 0 8px}
.info{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;align-items:center}#clk{font-size:1.6rem;color:var(--a)}
#pr .grid{display:grid;grid-template-columns:1.2fr 1fr;gap:14px}
#pr li{display:flex;align-items:center;gap:10px;padding:10px 20px;border:2px solid var(--a);border-radius:40px;background:linear-gradient(var(--c),var(--b));font-weight:700;animation:in .5s both;animation-delay:calc(var(--i)*.1s);transition:translate .2s,background .5s}
#pr li:hover{translate:0 -3px}#pr li em{margin-inline-start:auto;font-size:.75rem;font-style:normal;opacity:.75}#pr time{font-size:1.3rem;min-width:6em;text-align:end}
#pr li.next{box-shadow:0 0 18px var(--a),inset 0 0 12px var(--a)}#pr li.soon{animation:pulse 2s infinite}
.side{display:grid;gap:8px;align-content:start;text-align:center}.cd b{display:block;font-size:2.2rem;color:var(--a);direction:ltr}.cd progress{display:block!important;width:100%;height:10px;accent-color:var(--a)}
#pr button,#pr select{border:2px solid var(--a);border-radius:30px;padding:8px 16px;background:var(--c);color:var(--t);font:inherit;cursor:pointer;transition:box-shadow .2s,scale .1s}#pr button:hover{box-shadow:0 0 14px var(--a)}#pr button:active{scale:.96}
.opt2,.dots{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center}#pr .dots button{width:36px;height:36px;padding:0}#pr .dots [aria-pressed=true]{outline:3px solid var(--t)}
.sc{width:100%;overflow:visible}.sc .au,.sc .mq{fill:var(--a)}.sc .mq{fill:var(--c);stroke:var(--a);stroke-width:1.5}.sc .ln{stroke:var(--a)}.sc .lit,.sc .win path{fill:#ffe9a0}
.sc .glow,.sc .halo{fill:#ffb93c;opacity:.14}.sc .star{fill:var(--a)}
.sc .star,.sc .halo,.sc .win path,.sc .glow{animation:tw 3.5s ease-in-out infinite alternate}.sc .moon{animation:tw 5s infinite alternate}.sc .lamp{animation:sw 4s ease-in-out infinite alternate}
#pr.night .side{background:radial-gradient(#14245a,#030616);border-radius:24px;padding:8px;color:#fff}
#intro{position:fixed;inset:0;z-index:99;display:grid;place-items:center;text-align:center;background:var(--b);color:var(--a);font-size:3rem;animation:in .7s,out .4s 1.6s forwards;cursor:pointer}#intro small{font-size:.8rem}
@keyframes in{from{opacity:0;translate:0 14px}}@keyframes out{to{opacity:0}}@keyframes tw{to{opacity:.35}}@keyframes sw{from{rotate:-3deg}to{rotate:3deg}}@keyframes pulse{50%{box-shadow:0 0 26px var(--a)}}
#pr.still *,.away #pr *{animation:none!important}
@media(prefers-reduced-motion:reduce){#pr,#pr *{animation:none!important;transition:none!important}}
@media(max-width:650px){#pr .grid{grid-template-columns:1fr}}
</style>`);
})();
