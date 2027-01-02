// واجهة الأسئلة الموحدة: أي قسم يعرض أزرار .opt (والتصحيح بـ .yes / .no) يأخذها تلقائياً
(()=>{
const v=document.querySelector('#v');
let last='',pick=null,done='',ok=0,total=0,end=false,ac;
if(S.qsnd===undefined)S.qsnd=true;
const num=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function tone(good){
  if(!S.qsnd)return;
  try{ac=ac||new AudioContext();(good?[660,880]:[220,165]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}
}
function party(){
  const d=document.createElement('div');d.className='qz-party';d.innerHTML='<p>🏆 نتيجة ممتازة، بارك الله فيك</p>'+Array.from({length:36},(_,i)=>`<i style="left:${i*37%100}%;animation-delay:${i%9*.12}s"></i>`).join('');
  document.body.append(d);setTimeout(()=>d.remove(),3500);
}
function run(){
  if(v.querySelector('button[onclick^="setTh"]')&&!v.querySelector('#qsnd'))v.insertAdjacentHTML('beforeend',`<div class="k"><label><input type="checkbox" id="qsnd" ${S.qsnd?'checked':''}> 🎵 أصوات الإجابة في المسابقات</label></div>`);
  const first=v.querySelector('.opt');document.body.classList.toggle('p-qz',!!first);
  if(!first){if(end&&total>=3&&ok/total>=.8)party();end=false;ok=total=0;last='';return}
  const card=first.closest('.k')||first.parentElement,q=card.querySelector('h2,h3,b'),key=q?q.textContent:card.textContent.slice(0,80);
  const opts=[...card.querySelectorAll('.opt')];
  if(!card.classList.contains('qz')){
    const m=num((card.querySelector('div')||card).textContent).match(/(\d+)\s*(?:من|\/)\s*(\d+)/);
    card.classList.add('qz');if(key===last)card.classList.add('still');
    opts.forEach((o,i)=>{o.dataset.l=['أ','ب','ج','د','هـ','و'][i]||i+1;o.style.setProperty('--i',i)});
    const from=m&&key!==last?(m[1]-1)/m[2]:m?m[1]/m[2]:0;
    card.insertAdjacentHTML('afterbegin',`<div class="qz-art" aria-hidden="true"><img class="a" src="ts-lamp.webp" alt=""><img class="b" src="ts-lamp.webp" alt=""><img class="moon" src="ts-moon.webp" alt=""></div><span class="qz-book" aria-hidden="true">📖</span>${m?`<div class="qz-bar" role="progressbar" aria-valuenow="${m[1]}" aria-valuemax="${m[2]}"><i style="width:${from*100}%"></i></div>`:''}`);
    card.insertAdjacentHTML('beforeend','<div class="qz-foot" aria-hidden="true"><img src="qz-book.webp" alt=""><img src="ts-mosque.webp" alt=""></div>');
    if(m){end=m[1]===m[2];requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=card.querySelector('.qz-bar i');if(i)i.style.width=m[1]/m[2]*100+'%'}))}
    if(key!==last){done='';pick=null}
    last=key;
  }
  if(pick!==null&&done!==key){
    const o=opts.find(o=>o.textContent===pick);
    if(o&&/\b(yes|no)\b/.test(o.className)){done=key;const good=o.classList.contains('yes');total++;if(good)ok++;tone(good);
      const info=window.QZ_INFO?.[key]; // {text,source} من مصدر موثق فقط
      if(info){const p=document.createElement('p');p.className='qz-info';p.textContent=`${info.text} — ${info.source}`;card.append(p)}}
  }
  if(pick!==null)opts.forEach(o=>o.textContent===pick&&!o.classList.contains('sel')&&o.classList.add('sel'));
}
v.addEventListener('click',e=>{const o=e.target.closest('.opt');if(o&&!o.disabled)pick=o.textContent},true);
v.addEventListener('change',e=>{if(e.target.id==='qsnd'){S.qsnd=e.target.checked;save()}});
let queued=false;
new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;run()})}).observe(v,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
const P=[['021a12','0d4a30','f3d27a'],['24386b','4a63a0','fff0c4'],['050d2c','16285e','f3d27a'],['1e0d05','4d2a12','f0bd72'],['16042a','3d1860','f0cf7a'],['000000','1c1a10','e8c15c'],['36200c','6b4e2c','fbe6b4'],['011c1d','0b4d4c','ecd283'],['4d1531','8a3d62','ffe0d2']];
const vars=P.map(([d,m,g],k)=>`body[data-th="${k}"]{--qd:#${d};--qm:#${m};--qg:#${g}}`+(k?`body[data-th="${k}"] .qz img{filter:url(#${k===2?'tsf':'lxf'+k})}`:'')).join('');
document.head.insertAdjacentHTML('beforeend',`<style>${vars}
body.p-qz #scene{display:none}
#v .k.qz{position:relative;isolation:isolate;overflow:hidden;direction:rtl;text-align:center;color:#fff8e4;padding:78px 14px 12px;border:3px double var(--qg);border-radius:30px;background:radial-gradient(circle at 50% 30%,var(--qm),var(--qd) 85%)}
.qz>div:not([class]){display:inline-block;color:var(--qg);border:2px solid var(--qg);border-radius:30px;padding:2px 22px;background:var(--qd)}
.qz-book{display:block;font-size:34px;margin-top:8px;filter:drop-shadow(0 0 10px var(--qg))}
.qz h2,.qz>b{display:block;margin:0 0 16px;padding:20px 16px;font-size:clamp(21px,4vw,30px);color:var(--qg);background:var(--qd);border:2px solid var(--qg);border-radius:34px;box-shadow:inset 0 0 0 4px var(--qd),inset 0 0 0 5px var(--qg),0 6px 18px #0006;animation:qzin .45s ease}
.qz-bar{height:10px;margin:10px auto;max-width:520px;border:1px solid var(--qg);border-radius:9px;overflow:hidden}.qz-bar i{display:block;height:100%;background:var(--qg);transition:width .7s ease}
#v .qz .opt{position:relative;display:block;width:100%;max-width:640px;margin:10px auto;padding:13px 54px;font:700 19px Cairo,sans-serif;color:#fff8e4;background:var(--qd);border:2px solid var(--qg);border-radius:32px;cursor:pointer;animation:qzin .4s ease backwards;animation-delay:calc(var(--i)*90ms + .12s);transition:scale .15s,box-shadow .25s}
.qz .opt::before{content:attr(data-l);position:absolute;inset-inline-start:10px;top:50%;translate:0 -50%;width:34px;height:34px;line-height:32px;border:2px solid var(--qg);border-radius:50%;color:var(--qg)}
#v .qz .opt:hover:enabled{scale:1.015;box-shadow:0 0 14px var(--qg)}#v .qz .opt:active:enabled{scale:.97}
#v .qz .opt.sel{box-shadow:0 0 8px var(--qg),0 0 22px var(--qg)}
#v .qz .opt.yes{background:#137a3d!important;border-color:#7dffad!important;box-shadow:0 0 22px #3ee27a;opacity:1}
#v .qz .opt.no{background:#9d2230!important;border-color:#ff9a9a!important;box-shadow:0 0 22px #ff5a6a;opacity:1;animation:qzno .4s}
.qz.still *{animation-name:none!important}
.qz-art img{position:absolute;top:0;z-index:-1;transform-origin:50% 0;animation:qzsw 5s ease-in-out infinite alternate;width:34px}
.qz-art .a{right:4%}.qz-art .b{left:4%;animation-delay:-2.5s}.qz-art .moon{top:10px;left:20%;width:40px;animation:qzgl 4s ease-in-out infinite alternate}
.qz-foot{display:flex;justify-content:space-between;align-items:end;pointer-events:none}.qz-foot img{width:42%;max-width:240px}
.qz::after{content:'';position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(110deg,transparent 45%,#ffe9a81f 50%,transparent 55%) 200% 0/250% 100% no-repeat;animation:qzsh 8s ease-in-out infinite}
.qz-info{border-top:1px solid var(--qg);padding-top:8px}
.qz-party{position:fixed;inset:0;z-index:80;pointer-events:none;display:grid;place-items:center;overflow:hidden}.qz-party p{padding:14px 26px;border-radius:30px;border:3px double var(--qg);background:var(--qd);color:var(--qg);font-weight:700}
.qz-party i{position:absolute;top:-12px;width:9px;height:14px;background:var(--qg);animation:qzfall 2.6s ease-in forwards}
@keyframes qzin{from{opacity:0;translate:0 16px}}@keyframes qzno{25%{translate:8px}75%{translate:-8px}}@keyframes qzsw{from{rotate:2.5deg}to{rotate:-2.5deg}}@keyframes qzgl{from{opacity:.6}}@keyframes qzsh{60%,100%{background-position:-100% 0}}@keyframes qzfall{to{translate:0 105vh;rotate:540deg}}
@media(prefers-reduced-motion:reduce){.qz,.qz *,.qz::after{animation:none!important;transition:none!important}.qz-party i{display:none}}
body.lx-off .qz *{animation-play-state:paused!important}
</style>`);
run();
})();
