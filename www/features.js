// features.js : الساعة + آية اليوم + التسبيح + المهام اليومية (الصفحة الرئيسية)
(()=>{
const v=document.querySelector('#v');
const q=s=>v.querySelector(s);
const ar=n=>n.toLocaleString('ar-EG');
const dayKey=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};

// [رقم السورة، رقم الآية] — النص يُقرأ من QURAN.js نفسه
const AYAT=[[2,152],[2,153],[2,186],[2,286],[3,139],[3,159],[3,200],[8,46],[9,51],[11,114],[13,28],[14,7],[16,97],[16,128],[17,80],[20,114],[21,87],[29,45],[29,69],[33,41],[39,53],[40,60],[49,10],[57,4],[64,11],[65,3],[93,5],[94,5],[94,6],[2,45]];
const DHIKR=['سبحان الله','الحمد لله','الله أكبر','أستغفر الله','لا إله إلا الله'];
const TASKS=['المحافظة على الصلاة','قراءة القرآن','أذكار الصباح','أذكار المساء','الاستغفار'];

let shift=0,shownDay='';
const ayaIndex=()=>{const d=new Date();return (Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)+shift)%AYAT.length};
function ayaData(){const [s,a]=AYAT[ayaIndex()];return {text:QURAN[s-1][1][a-1],ref:`${QURAN[s-1][0]} - الآية ${ar(a)}`}}
function showAya(){const a=ayaData();q('#aya-text').textContent=`﴿ ${a.text} ﴾`;q('#aya-ref').textContent=a.ref}
async function copyAya(btn){
  const a=ayaData(),text=`﴿ ${a.text} ﴾\n[${a.ref}]`;let ok=true;
  try{await navigator.clipboard.writeText(text)}
  catch(e){const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}
  btn.textContent=ok?'✓ تم النسخ':'تعذر النسخ';setTimeout(()=>btn.textContent='📋 نسخ',1500);
}

function doneList(){
  if(!S.tasks||S.tasks.day!==dayKey()){S.tasks={day:dayKey(),done:[]};save()}
  return S.tasks.done;
}
function progress(){
  const p=Math.round(doneList().length/TASKS.length*100);
  q('#bar').style.width=p+'%';
  q('#pct').textContent=`نسبة الإنجاز: ${ar(p)}٪`+(p===100?' 🌟 تقبل الله':'');
}

function tick(){
  if(!q('#clock'))return;
  const d=new Date();
  q('#clock').textContent=d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  q('#date').textContent=d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  if(shownDay!==dayKey()){shownDay=dayKey();shift=0;showAya();q('#tasks').innerHTML=taskRows();progress()}
}
const taskRows=()=>TASKS.map((t,i)=>`<label class="task"><input type="checkbox" data-i="${i}" ${doneList().includes(i)?'checked':''}><span>${t}</span></label>`).join('');

function build(){
  if(!q('#banner')||q('#clockbox'))return; // الصفحة الرئيسية فقط
  v.insertAdjacentHTML('afterbegin',`<section id="clockbox"><div id="clock"></div><div id="date"></div></section>`);
  v.insertAdjacentHTML('beforeend',`
<section class="k fc"><h2>🌿 آية اليوم</h2><div id="aya-text" class="q"></div><div id="aya-ref"></div>
<div class="row"><button id="aya-next">🔄 آية أخرى</button><button id="aya-copy">📋 نسخ</button></div></section>
<section class="k fc"><h2>📿 عداد التسبيح</h2><div id="dname">${DHIKR[0]}</div><div id="total" aria-live="polite">${ar(S.count)}</div>
<div class="g">${DHIKR.map((d,i)=>`<button data-d="${i}">${d}</button>`).join('')}</div>
<div class="row"><button id="zero">↺ تصفير</button></div></section>
<section class="k fc"><h2>✨ مهامي الإيمانية اليوم</h2><div id="tasks"></div><div class="track"><div id="bar"></div></div><div id="pct"></div></section>`);
  shownDay='';tick();
  q('#aya-next').onclick=()=>{shift++;showAya()};
  q('#aya-copy').onclick=e=>copyAya(e.currentTarget);
  v.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{
    S.count++;save();navigator.vibrate?.(30);
    q('#dname').textContent=DHIKR[b.dataset.d];
    const n=q('#total');n.textContent=ar(S.count);
    n.classList.remove('pop');void n.offsetWidth;n.classList.add('pop');
  });
  q('#zero').onclick=()=>{if(confirm('تصفير عداد التسبيح؟')){S.count=0;save();q('#total').textContent=ar(0)}};
  q('#tasks').onchange=e=>{
    const i=+e.target.dataset.i,done=doneList().filter(x=>x!==i);
    if(e.target.checked)done.push(i);
    S.tasks.done=done;save();progress();
  };
}

document.head.insertAdjacentHTML('beforeend',`<style>
@font-face{font-family:'Amiri Quran';src:url(amiri-quran.woff2) format('woff2')}
#clockbox{text-align:center;margin:0 0 14px;padding:10px;border:2px solid var(--a);border-radius:30px;background:linear-gradient(#14102b,#070518);color:#f3d27a;box-shadow:inset 0 0 0 3px #14102b,inset 0 0 0 4px #d9a84e99,0 4px 14px #0007}
#clock{font-size:clamp(30px,9vw,52px);font-weight:700;font-variant-numeric:tabular-nums;text-shadow:0 0 14px #ffd86b88}
.fc{text-align:center;margin-top:16px;padding:14px clamp(10px,3vw,22px)}
.fc h2{margin:0 0 8px;color:var(--a);font-size:22px}
.row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:12px}
.row button{border:2px solid var(--a);border-radius:30px;padding:8px 22px;cursor:pointer;background:linear-gradient(var(--c),var(--b))}
#aya-text{text-align:center;font-size:clamp(21px,5vw,28px)}
#total{font-size:64px;font-weight:700;color:var(--a);line-height:1.4}
#total.pop{display:block}
.task{display:flex;align-items:center;gap:12px;text-align:start;padding:8px 14px;margin:8px 0;border:1px solid var(--a);border-radius:20px;cursor:pointer;transition:background .3s,opacity .3s}
.task input{width:22px;height:22px;flex:none;accent-color:var(--a)}
.task:has(:checked){opacity:.7;background:var(--b)}
.task:has(:checked) span{text-decoration:line-through}
.track{height:10px;border-radius:9px;background:#8884;overflow:hidden;margin:12px 0 4px}
#bar{height:100%;width:0;background:var(--a);transition:width .4s}
@media(prefers-reduced-motion:reduce){#bar,.task{transition:none}}
</style>`);

const oldGo=go;
go=p=>{oldGo(p);if(p==='home')build()};
build();
setInterval(tick,1000);
})();

// زر الرجوع للقائمة السابقة (خطوة واحدة) من أي صفحة
(()=>{
const v=document.querySelector('#v'),foot=document.querySelector('footer');
const has=s=>v.querySelector(s);
const b=document.createElement('button');
b.id='back';b.textContent='↩ رجوع';b.hidden=true;
foot.insertBefore(b,foot.querySelector('button[onclick*="home"]'));
foot.insertBefore(document.createTextNode(' '),b.nextSibling);
let y={},here=''; // حفظ مكانك في كل قائمة
const key=()=>(has('#rz')?'rz':has('#qz')?'qz':has('#an')?'an':has(':scope>.g')?'list':'');
v.addEventListener('click',()=>{const k=key();if(k)y[k]=scrollY},true);
b.onclick=()=>{
  // لو الصفحة فيها زرار رجوع خاص بيها، استخدمه
  const inner=has('#rz [data-r="go:home"]')||has('#qz [data-go="menu"]')||has('#solo [data-o="out"]')||has('#ez [data-e="menu"]')||has('.x [data-x="idx"]')||(has('#aplay')&&has('#an [data-n^="f:"]'));
  if(inner)inner.click();
  else if(has('#mushaf'))go('mus');
  else if(has(':scope>h2'))go('azkar');
  else go('home');
  const k=key();if(k&&y[k]!=null)scrollTo(0,y[k]);
};
new MutationObserver(()=>b.hidden=!!has('#banner')).observe(v,{childList:true});
b.hidden=!!has('#banner');
})();
