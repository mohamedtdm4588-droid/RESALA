// التفسير الميسر: اضغط على آية في المصحف. النص يُحمَّل عند أول استخدام فقط
(()=>{
const v=document.querySelector('#v'),ar=n=>n.toLocaleString('ar-EG');
const A=QURAN.flatMap(s=>s[1].map((t,n)=>({t,s:s[0],n:n+1})));
let cur=0,loading;
const load=()=>window.TAFSIR||typeof TAFSIR!=='undefined'?Promise.resolve():loading||(loading=new Promise((ok,no)=>{const s=document.createElement('script');s.src='tafsir-data.js';s.onload=ok;s.onerror=()=>{loading=null;s.remove();no()};document.head.append(s)}));
const box=document.createElement('div');box.id='tf';box.hidden=true;box.setAttribute('role','dialog');
box.innerHTML='<header><b></b><button data-t="x" aria-label="إغلاق">✕</button></header><p class="ta"></p><small>التفسير الميسر</small><p class="tt"></p><nav><button data-t="-1">→ الآية السابقة</button><button data-t="1">الآية التالية ←</button></nav>';
document.body.append(box);
async function show(id){
 cur=id;const a=A[id-1],q=s=>box.querySelector(s);box.hidden=false;
 q('b').textContent=`${a.s} - آية ${ar(a.n)}`;q('.ta').textContent=a.t;q('.tt').textContent='جارٍ التحميل…';
 try{await load();if(cur===id){q('.tt').textContent=TAFSIR[id-1];q('.tt').scrollTop=0}}catch(e){q('.tt').textContent='تعذر تحميل التفسير، حاول مرة أخرى.'}
}
v.addEventListener('click',e=>{const el=e.target.closest('#mu .ay');if(el)show(+el.dataset.m.split(':')[1])});
box.addEventListener('click',e=>{const t=e.target.dataset.t;if(!t)return;if(t==='x')box.hidden=true;else{const n=cur+ +t;if(n>=1&&n<=A.length)show(n)}});
new MutationObserver(()=>{if(!v.querySelector('#mu'))box.hidden=true}).observe(v,{childList:true});
document.head.insertAdjacentHTML('beforeend',`<style>
#tf{position:fixed;bottom:0;left:0;right:0;margin:auto;max-width:720px;max-height:65vh;z-index:50;display:flex;flex-direction:column;gap:6px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:var(--b);color:var(--t);border:3px double var(--a);border-radius:24px 24px 0 0;box-shadow:0 -6px 24px #0008}
#tf[hidden]{display:none}#tf header,#tf nav{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:0;color:var(--a)}
#tf p{margin:0;line-height:2}#tf .ta{font:22px/2.2 'Amiri Quran',serif;text-align:center;max-height:18vh;overflow:auto}
#tf .tt{overflow:auto;flex:1;min-height:80px}#tf small{color:var(--a)}
#tf button{background:var(--c);color:var(--t);border:1px solid var(--a);border-radius:20px;padding:6px 14px;cursor:pointer}
</style>`);
})();
