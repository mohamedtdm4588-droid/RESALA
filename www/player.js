(()=>{
const au=document.querySelector('#au');
au.removeAttribute('controls');
const footer=au.closest('footer');
document.head.insertAdjacentHTML('beforeend',`<style>
#au,#pl{display:none!important}
#mp{display:flex;direction:ltr;align-items:center;gap:12px;max-width:900px;margin:4px auto 10px;padding:6px 14px 6px 6px;border-radius:50px;border:2px solid var(--a);background:linear-gradient(var(--c),var(--b));box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px var(--a),0 0 18px #0008;color:var(--t)}
#mp[hidden]{display:none}
#mp button{width:44px;height:44px;flex:none;padding:0;border-radius:50%;border:2px solid var(--a);background:var(--c);color:var(--a);font-size:18px;cursor:pointer}
#mp-time{white-space:nowrap;font-size:14px}
#mp-seek{flex:1;min-width:0;appearance:none;height:7px;padding:0;border:0;border-radius:9px;box-shadow:none;background:linear-gradient(90deg,var(--a) var(--p,0%),#8886 var(--p,0%))}
#mp-seek::-webkit-slider-thumb{appearance:none;width:20px;height:20px;border-radius:50%;background:var(--a);box-shadow:0 0 12px var(--a)}
footer{border-top:2px solid var(--a);background:linear-gradient(var(--c),var(--b))}
footer>button{padding:8px 26px}
</style>`);
footer.insertAdjacentHTML('afterbegin',`<div id="mp" hidden><button id="mp-play">⏸</button><span id="mp-time">0:00 / 0:00</span><input id="mp-seek" type="range" max="1000" value="0"><button id="mp-mute">🔊</button><button id="mp-close">✕</button></div>`);
const $=id=>document.getElementById('mp'+id),box=$('');
const fmt=s=>isFinite(s)?`${s/60|0}:${String(s%60|0).padStart(2,'0')}`:'0:00';
const update=()=>{
  const p=au.duration?au.currentTime/au.duration:0;
  $('-seek').value=p*1000;$('-seek').style.setProperty('--p',p*100+'%');
  $('-time').textContent=fmt(au.currentTime)+' / '+fmt(au.duration);
};
let timer;
au.addEventListener('play',()=>{clearTimeout(timer);box.hidden=false;$('-play').textContent='⏸'});
au.addEventListener('pause',()=>$('-play').textContent='▶');
au.addEventListener('ended',()=>timer=setTimeout(()=>{if(au.paused)box.hidden=true},1500));
au.addEventListener('timeupdate',update);
$('-play').onclick=()=>au.paused?au.play():au.pause();
$('-seek').oninput=e=>{if(au.duration){au.currentTime=e.target.value/1000*au.duration;update()}};
$('-mute').onclick=()=>{au.muted=!au.muted;$('-mute').textContent=au.muted?'🔇':'🔊'};
$('-close').onclick=()=>{au.pause();au.currentTime=0;box.hidden=true};
footer.querySelector('[onclick*="home"]').textContent='🏠 الرئيسية';
footer.querySelector('[onclick*="set"]').textContent='⚙️ الإعدادات';
})();
