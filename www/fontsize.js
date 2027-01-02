// التحكم في حجم خط القراءة: شريط واحد، وحجم محفوظ لكل قسم
(()=>{
const v=document.querySelector('#v'),ar=n=>n.toLocaleString('ar-EG');
const L=[.85,1,1.15,1.3,1.45,1.6,1.8],Q=[.85,1,1.12,1.25,1.4,1.55];
const all=s=>[...v.querySelectorAll(s)];

// الأقسام العامة: مقياس نسبي من الحجم الأصلي، محفوظ في S.fz
const scaled=(key,els,levels=L)=>({levels,def:1,get:()=>S.fz?.[key]||1,set:x=>{(S.fz||(S.fz={}))[key]=x},els});
// الأحاديث والسيرة لهما إعداد حجم محفوظ من قبل، فنستخدمه نفسه
const hadith={levels:[18,20,22,24,26,28,30,32,34,36],def:22,get:()=>+S.hf.size,set:x=>{S.hf.size=x;const r=v.querySelector('#hd [data-hf="size"]');if(r)r.value=x;v.querySelector('#hd').style.setProperty('--fs',x+'px')}};
const sira={levels:[.9,1,1.15,1.3,1.45,1.6,1.8,2],def:1.15,get:()=>+(S.sb?.size||1.15),
  set:x=>{(S.sb||(S.sb={c:null,p:0,fav:[],size:1.15,lh:2})).size=x;const a=v.querySelector('#sbk');if(a)a.style.fontSize=x+'rem'},
  els:()=>v.querySelector('#sbk')?[]:all('.x details p'),scale:x=>x/1.15};

// أي صفحة قراءة مفتوحة الآن؟
function current(){
  if(v.querySelector('#hd'))return hadith;
  if(v.querySelector('#sbk,#sq'))return sira;
  if(v.querySelector('#mu'))return scaled('quran',()=>all('#mu .pg'),Q);
  if(v.querySelector('#mtext'))return scaled('quran',()=>all('#mtext'),Q);
  if(v.querySelector('button[onclick*="zaudio"]'))return scaled('azkar',()=>all('.k>.fzt'));
  if(v.querySelector('#abar'))return scaled('anbiya',()=>all('#an .fc:has(>h2)>p,#an .fc:has(>h2)>.q'));
  if(v.querySelector('.x .q'))return scaled('wird',()=>all('.x .q'));
  if(v.querySelector('#rz .q,#rz #zn'))return scaled('ramadan',()=>all('#rz .fc>.q,#rz .fc>p:not([id])'));
  if(v.querySelector('#ez .opt,#solo .opt'))return scaled('ency',()=>all('#ez .fc:has(>.opt)>h2,#ez .fc:has(>.opt)>p,#solo .fc:has(>.opt)>h2,#solo #why p'));
  return null;
}
// نص الذكر عقدة نصية داخل البطاقة، نضعه في غلاف دون أي تغيير للنص حتى لا تكبر الأزرار معه
function wrapAzkar(){all('.k').forEach(c=>{const n=c.firstChild;if(n?.nodeType===3&&c.querySelector('button[onclick*="zaudio"]')){const s=document.createElement('span');s.className='fzt';c.insertBefore(s,n);s.append(n)}})}

function size(s){
  if(!s.els)return;
  const els=s.els(),k=s.scale?s.scale(s.get()):s.get();
  els.forEach(e=>{e.style.fontSize=e.style.lineHeight=''});
  const sn=all('#mu .sn');sn.forEach(e=>e.style.fontSize='');
  const fixed=sn.map(e=>getComputedStyle(e).fontSize); // أسماء السور لا تتغير
  if(Math.abs(k-1)<.001)return;
  els.map(e=>{const c=getComputedStyle(e),f=parseFloat(c.fontSize),h=parseFloat(c.lineHeight);return[e,f,h/f]})
    .forEach(([e,f,r])=>{e.style.fontSize=(f*k).toFixed(2)+'px';if(r)e.style.lineHeight=r.toFixed(3)});
  sn.forEach((e,i)=>e.style.fontSize=fixed[i]);
}
function label(s){
  const b=v.querySelector('#fz');if(!b)return;const x=s.get();
  b.querySelector('output').textContent=ar(Math.round(x/s.def*100))+'٪';
  b.querySelector('[data-f="-1"]').disabled=x<=s.levels[0]+.001;
  b.querySelector('[data-f="1"]').disabled=x>=s.levels.at(-1)-.001;
  b.querySelector('[data-f="0"]').disabled=Math.abs(x-s.def)<.001;
}
function refresh(){
  let bar=v.querySelector('#fz');wrapAzkar();
  const s=current();
  if(!s){bar?.remove();return}
  if(!bar){v.insertAdjacentHTML('afterbegin','<div id="fz" role="group" aria-label="حجم الخط"><span>حجم الخط</span><button data-f="-1" aria-label="تصغير الخط">A−</button><output aria-live="polite"></output><button data-f="1" aria-label="تكبير الخط">A+</button><button data-f="0" aria-label="الحجم الافتراضي" title="الحجم الافتراضي">↺</button></div>')}
  size(s);label(s);
}
v.addEventListener('click',e=>{
  const b=e.target.closest('#fz button');if(!b)return;const s=current();if(!s)return;
  const d=+b.dataset.f,x=s.get(),n=d===0?s.def:d>0?s.levels.find(l=>l>x+.001):[...s.levels].reverse().find(l=>l<x-.001);
  if(n===undefined)return;
  // نُبقي القارئ عند نفس الفقرة بعد تغير الارتفاعات
  const at=[...v.querySelectorAll('#sbk [data-p],.fzt,.hc,#an .fc,#mu .ay,#rz .fc')].find(e=>e.getBoundingClientRect().bottom>90),top=at?.getBoundingClientRect().top;
  s.set(n);save();size(s);label(s);
  if(at&&scrollY>0)scrollBy(0,at.getBoundingClientRect().top-top);
  v.querySelector('#fz output').animate?.([{scale:1.35,opacity:.4},{scale:1,opacity:1}],matchMedia('(prefers-reduced-motion:reduce)').matches?0:250);
});
// شريط "الخط" القديم داخل الأحاديث يغيّر نفس الإعداد
document.addEventListener('input',e=>{if(e.target.closest('#hd [data-hf="size"]'))label(hadith)});
new MutationObserver(m=>{if(m.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.matches('.fzt,#fz'))))refresh()}).observe(v,{childList:true,subtree:true});
let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(refresh,200)});
document.head.insertAdjacentHTML('beforeend',`<style>
#fz{position:sticky;top:6px;z-index:25;display:flex;align-items:center;gap:6px;width:fit-content;max-width:100%;margin:0 auto 10px;padding:4px 10px;border:1px solid var(--a);border-radius:30px;background:var(--c);color:var(--t);box-shadow:0 2px 10px #0004;font-size:14px;white-space:nowrap}
#fz button{min-width:38px;height:34px;margin:0;padding:0 8px;border:1px solid var(--a);border-radius:20px;background:var(--b);color:var(--t);font:700 15px sans-serif;direction:ltr;cursor:pointer;transition:background .2s,scale .1s}
#fz button:hover:enabled{background:var(--a);color:var(--b)}#fz button:active:enabled{scale:.92}#fz button:disabled{opacity:.35;cursor:default}
#fz output{min-width:4.2em;text-align:center;font-weight:700}
.k>.fzt{display:block;margin-bottom:8px}.k>.fzt+br{display:none}
.x [data-x="size"]{display:none}
#sbk h3{font-size:1.4rem;line-height:1.7}
@media(max-width:360px){#fz>span{display:none}}
</style>`);
refresh();
})();
