// المصحف صفحة بصفحة (يعتمد QURAN.js للنص و pages.js للتقسيم)
(()=>{
const v=document.querySelector('#v'),$=s=>v.querySelector(s),ar=n=>n.toLocaleString('ar-EG');
const A=QURAN.flatMap((s,i)=>s[1].map((t,n)=>({t,s:i,n:n+1})));
const first=QURAN.map((s,i)=>A.findIndex(a=>a.s===i)+1);
const at=(list,id)=>{let i=list.length-1;while(list[i]>id)i--;return i+1};
const name=i=>QURAN[i][0];
// الورق والزخرفة لكل ثيم بترتيب TH
const PAPER=[['#fbf5e3','#e9c768','#1f7a52'],['#fffdf6','#d9b96a','#b8975a'],['#f4f7ff','#e9c768','#4f8cff'],['#ecd9b0','#c98a46','#8a5a2b'],['#fbf6ff','#e9c768','#b46cff'],['#fbf3da','#f0c75a','#ffd86b'],['#fdf3da','#b8904a','#9a6b2f'],['#f0fbf9','#e9c768','#22c3b8'],['#fff5f8','#d98aa8','#e0457e']];
const COL=['#e5484d','#3b82f6','#f5b301','#22a06b','#a855f7'];
const B=S.mb||(S.mb=[]);
let page=1,sel=null,panel='',x0=null,y0=0;

const ids=p=>{const a=PAGES[p-1],b=p<604?PAGES[p]:A.length+1;return Array.from({length:b-a},(_,i)=>a+i)};
function text(p){return ids(p).map(id=>{const a=A[id-1];let h='';
  if(a.n===1){h=`<div class="sn">${name(a.s)}</div>`;if(a.s!==0&&a.s!==8)h+=`<div class="bs">${A[0].t}</div>`}
  return `${h}<span class="ay${sel===id?' on':''}" data-m="ay:${id}">${a.t} <i>﴿${ar(a.n)}﴾</i></span> `}).join('')}
const side=()=>`<input id="mq" placeholder="ابحث عن سورة"><div class="sl">${QURAN.map((s,i)=>`<button data-m="go:${at(PAGES,first[i])}">${ar(i+1)}. ${s[0]}</button>`).join('')}</div>`;
const marks=()=>B.length?[...B].sort((a,b)=>a.p-b.p).map(b=>`<div class="bm" style="border-inline-start:6px solid ${COL[b.c]}"><button data-m="open:${b.id}">صفحة ${ar(b.p)} — ${name(A[b.a-1].s)} ${ar(A[b.a-1].n)}</button><small>${b.d}</small><input data-bn="${b.id}" value="${b.name.replace(/[<>"&]/g,'')}" placeholder="اسم أو ملاحظة"><button data-m="col:${b.id}" title="تغيير اللون">🎨</button><button data-m="del:${b.id}" title="حذف">🗑</button></div>`).join(''):'<p>لا توجد علامات بعد.</p>';

function render(fade){
  const l=ids(page),f=A[l[0]-1],q=at(RUB,l[0]),[paper,gold,glow]=PAPER[S.th]||PAPER[0],marked=B.some(b=>b.p===page),last=S.ml;
  v.innerHTML=`<div id="mu" style="--p:${paper};--g:${gold};--w:${glow}">
  <div class="bar"><button data-m="panel:s">☰ السور</button>${last&&last.p!==page?`<button data-m="resume">📖 متابعة القراءة (ص ${ar(last.p)})</button>`:''}<button data-m="panel:b">🔖 علاماتي (${ar(B.length)})</button></div>
  <div class="cols"><aside class="s${panel==='s'?' open':''}"><b>سور القرآن</b>${side()}</aside>
  <section class="frame"><header><span>الجزء ${ar(at(JUZ,l[0]))}</span><b>${[...new Set(l.map(i=>name(A[i-1].s)))].join(' • ')}</b><span>الحزب ${ar(Math.ceil(q/4))}</span></header>
  <div class="pg${fade?' fade':''}">${text(page)}</div>
  <div class="nav"><button data-m="go:${page-1}" ${page===1?'disabled':''}>→ السابق</button><span><input id="mp" type="number" min="1" max="604" value="${page}"> / ${ar(604)}</span><button data-m="go:${page+1}" ${page===604?'disabled':''}>التالي ←</button></div>
  <button class="mk" data-m="mark">${marked?'🔖 الصفحة محفوظة ✓':'📑 إضافة علامة'}</button><div id="toast" role="status"></div></section>
  <aside class="b${panel==='b'?' open':''}"><b>علاماتي المرجعية</b>${marks()}</aside></div></div>`;
  $('#mu .nav').style.bottom=((document.querySelector('body footer')?.offsetHeight||0)+6)+'px';
}
function turn(p){p=Math.round(+p);if(!(p>=1&&p<=604))return;page=p;sel=null;panel='';S.ml={p,a:PAGES[p-1]};save();render(true);scrollTo(0,0)}
const toast=t=>{const e=$('#toast');if(e){e.textContent=t;setTimeout(()=>e.textContent='',1800)}};

v.addEventListener('click',e=>{const el=e.target.closest('#mu [data-m]');if(!el)return;const [a,x]=el.dataset.m.split(':'),b=B.find(b=>b.id===x);
  if(a==='go')turn(x);
  else if(a==='resume'){const l=S.ml;turn(l.p);sel=l.a;S.ml=l;save();render()}
  else if(a==='panel'){panel=panel===x?'':x;render()}
  else if(a==='ay'){sel=+x;S.ml={p:page,a:sel};save();v.querySelectorAll('#mu .ay').forEach(s=>s.classList.toggle('on',s===el))}
  else if(a==='mark'){const p=page,an=sel||PAGES[p-1];if(B.some(b=>b.p===p&&b.a===an))return toast('العلامة محفوظة بالفعل');
    B.push({id:String(Date.now()),p,a:an,c:B.length%COL.length,name:'',d:new Date().toLocaleDateString('ar-EG')});save();render();toast('✅ تم حفظ العلامة')}
  else if(a==='open'){turn(b.p);sel=b.a;render()}
  else if(a==='col'){b.c=(b.c+1)%COL.length;save();render()}
  else if(a==='del'){B.splice(B.indexOf(b),1);save();render()}
});
v.addEventListener('input',e=>{const id=e.target.dataset.bn;
  if(id){B.find(b=>b.id===id).name=e.target.value;save()}
  else if(e.target.id==='mq'){const n=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا'),q=n(e.target.value);v.querySelectorAll('#mu .sl button').forEach(b=>b.hidden=!n(b.textContent).includes(q))}});
v.addEventListener('change',e=>{if(e.target.id==='mp')turn(e.target.value)});
// السحب مثل الكتاب العربي: لليمين = الصفحة التالية
v.addEventListener('touchstart',e=>{x0=e.target.closest('#mu .pg')?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
v.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))turn(page+(dx>0?1:-1))},{passive:true});
document.addEventListener('keydown',e=>{if($('#mu')&&e.target.tagName!=='INPUT'&&/Arrow(Left|Right)/.test(e.key))turn(page+(e.key==='ArrowLeft'?1:-1))});

document.head.insertAdjacentHTML('beforeend',`<style>
#mu{width:min(1180px,calc(100vw - 40px));margin-inline:calc((100% - min(1180px,100vw - 40px)) / 2)}
#mu .bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px}
#mu button{border:2px solid var(--g);border-radius:24px;padding:7px 14px;cursor:pointer;background:linear-gradient(var(--c),var(--b));color:inherit;font-family:inherit;transition:box-shadow .3s}
#mu button:hover:enabled{box-shadow:0 0 12px var(--g)}#mu button:disabled{opacity:.4}
#mu aside{display:none;border:2px solid var(--g);border-radius:20px;padding:10px;background:var(--b);max-height:70vh;overflow:auto;text-align:center}
#mu aside.open{display:block;animation:mslide .35s ease;margin-bottom:10px}
#mu .sl button{display:block;width:100%;margin:4px 0}#mu [hidden]{display:none!important}
#mu input{padding:6px;border-radius:14px;border:2px solid var(--g);text-align:center;max-width:100%}
#mu .bm{margin:8px 0;padding:6px;border-radius:12px;background:var(--c)}#mu .bm small{display:block}
#mu .frame{border:8px double var(--g);border-radius:22px;background:var(--p);color:#23180a;padding:10px;animation:mglow 5s ease-in-out infinite alternate}
#mu header{color:#6b4a0c;display:flex;justify-content:space-between;gap:6px;border-bottom:2px solid var(--g);padding-bottom:6px;font-size:15px}
#mu .pg{font-family:'Amiri Quran',serif;font-size:clamp(21px,2.6vw,30px);line-height:2.5;text-align:justify;text-align-last:center;padding:10px 4px;min-height:50vh}
#mu .pg.fade{animation:mfade .4s}
#mu .sn,#mu .bs{text-align:center;text-align-last:center}
#mu .sn{border:3px double var(--w);border-radius:30px;margin:8px 0;font-size:.85em}
#mu .ay{cursor:pointer;border-radius:8px}#mu .ay.on{background:#f0c75a66}
#mu .ay i{font-style:normal;color:var(--w);filter:brightness(.7);font-size:.8em}
#mu{animation:none!important;transform:none!important;padding-bottom:70px}
#mu .nav{position:fixed;left:0;right:0;margin:auto;width:fit-content;max-width:96vw;z-index:30;display:flex;align-items:center;gap:8px;padding:6px 10px;border:2px solid var(--g);border-radius:30px;background:var(--b);color:#fff3cf;white-space:nowrap;box-shadow:0 0 14px #000a}
#mu #mp{background:#fff;color:#222}#mu .nav span{display:flex;align-items:center;gap:6px}
#mu .nav button,#mu .mk{background:#2a1c08;color:#ffe7a8}#mu #mp{width:4.5em}
#mu .mk{display:block;margin:8px auto 0}#mu #toast{text-align:center;min-height:1.4em;font-weight:700}
@media(min-width:900px){#mu .cols{display:grid;grid-template-columns:200px 1fr 240px;gap:12px;align-items:start}#mu aside{display:block;margin:0!important}#mu .bar [data-m^=panel]{display:none}}
@keyframes mglow{from{box-shadow:0 0 6px var(--g)}to{box-shadow:0 0 24px var(--w)}}
@keyframes mfade{from{opacity:0}}@keyframes mslide{from{opacity:0;transform:translateY(-10px)}}
@media(prefers-reduced-motion:reduce){#mu *{animation:none!important}}
</style>`);
window.mushafOpen=(p,a)=>{go('mus');turn(p);sel=a;render()};
const oldGo=go;go=p=>{oldGo(p);if(p==='mus'){panel='';sel=null;render(true)}};
})();
