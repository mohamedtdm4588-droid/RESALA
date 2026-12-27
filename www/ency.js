// موسوعة المعلومات العامة — منافسات مباشرة (يتطلب ency.sql و online.js)
(()=>{
const v=document.querySelector('#v'),$=s=>v.querySelector(s),ar=n=>n.toLocaleString('ar-EG');
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const E=S.ency||(S.ency={id:'',name:''});
let room,timer,last,busy,run=0;
const rpc=async(f,b)=>{const r=await fetch(`${SB_URL}/rest/v1/rpc/${f}`,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw Error(r.status);const t=await r.text();return t?JSON.parse(t):null};
const stop=()=>{run++;clearTimeout(timer);last=''};
const note=m=>{const n=$('#enote');if(n)n.textContent=m};
const card=h=>`<div class="k fc">${h}</div>`;
const view=h=>{v.innerHTML=`<div id="ez">${card('<h2>🌍 تحدي العباقرة</h2><div id="enote" role="status"></div>')}${h}</div>`};
const list=(a,f)=>(a||[]).map((x,i)=>card(`${['🥇','🥈','🥉'][i]||ar(i+1)} ${esc(x.name)} : ${f(x)}`)).join('');

function menu(){stop();view(card(`<input id="en" maxlength="20" placeholder="اسم مستعار" value="${esc(E.name)}"><div class="row"><button data-e="public">🌐 منافسة عامة</button><button data-e="create">➕ إنشاء غرفة</button></div><input id="ec" maxlength="5" placeholder="كود الغرفة"><div class="row"><button data-e="join">دخول بالكود</button></div>`)+card('<b>🥇 المتصدرون</b><div class="row"><button data-e="top:1">آخر ٢٤ ساعة</button><button data-e="top:7">٧ أيام</button><button data-e="top:30">٣٠ يوماً</button><button data-e="top:0">الكل</button></div><div id="etop"></div>'))}

async function poll(){
  const me=run;
  try{
    const s=await rpc('e_state',{p:E.id,r:room});if(me!==run||!$('#ez'))return;
    if(!s){menu();return}
    const key=[s.i,s.done,!!s.ans,JSON.stringify(s.players),s.host].join();
    if(key!==last){last=key;draw(s)}
    const sec=$('#esec');if(sec)sec.textContent=ar(Math.max(0,s.left||0));
    note(`المتصلون الآن: ${ar(s.online)}`);
  }catch(e){if(me===run)note('⚠️ انقطع الاتصال، نقاطك المسجلة محفوظة على الخادم. جارٍ إعادة المحاولة…')}
  if(me===run&&$('#ez'))timer=setTimeout(poll,1500);
}
function draw(s){
  const rank=list(s.players,x=>ar(x.score)),back='<div class="row"><button data-e="menu">↩ خروج</button></div>';
  if(s.done)return view(card('<h2>🏆 النتيجة النهائية</h2>')+rank+back);
  if(s.i===null)return view(card(`${s.pub?'<p>نبحث عن منافس… تبدأ عند اكتمال لاعبين.</p>':`<p>كود الغرفة</p><h1>${s.code}</h1>`}${s.left?`<p>تبدأ بعد <span id="esec"></span></p>`:s.host&&!s.pub?'<div class="row"><button data-e="start">ابدأ الآن</button></div>':''}`)+rank+back);
  view(card(`<div>${s.cat} — ${ar(s.i+1)}/${ar(s.n)} ⏱ <span id="esec"></span></div><h2>${esc(s.q)}</h2>${s.o.map(o=>`<button class="opt ${s.ans&&o===s.ans.c?'yes':''}" data-e="ans" ${s.ans?'disabled':''}>${esc(o)}</button>`).join('')}${s.ans?`<p><b>${s.ans.pts?'✅ +'+ar(s.ans.pts):'❌ إجابة غير صحيحة'}</b><br>${esc(s.ans.exp)}</p>`:''}`)+rank+back);
  v.dataset.qi=s.i;
}

v.addEventListener('click',async e=>{
  const b=e.target.closest('#ez button');if(!b||busy)return;const [a,x]=b.dataset.e.split(':');
  if(a==='menu')return menu();
  if(!SB_URL)return note('الخادم غير مفعّل.');
  busy=true;
  try{
    if(['public','create','join'].includes(a)){
      E.name=$('#en').value.trim();if(!E.name){note('اكتب اسماً مستعاراً أولاً.');return}
      E.id=E.id||crypto.randomUUID();save();
      const r=await rpc('e_join',{p:E.id,nick:E.name,mode:a,cd:$('#ec').value.trim()});
      if(!r)note('الكود غير صحيح أو الغرفة بدأت أو امتلأت.');else{stop();room=r;view(card('جارٍ الدخول…'));poll()}
    }else if(a==='start')await rpc('e_start',{p:E.id,r:room});
    else if(a==='ans')await rpc('e_answer',{p:E.id,r:room,n:+v.dataset.qi,ans:b.textContent});
    else if(a==='top'){const L=await rpc('e_top',{days:+x});$('#etop').innerHTML=list(L,y=>`${ar(y.pts)} نقطة — ${ar(y.wins)} فوز`)||'<p>لا توجد نتائج بعد.</p>'}
  }catch(err){note('⚠️ تعذر الاتصال بالخادم. تأكد من الإنترنت وحاول مجدداً.')}
  finally{busy=false}
});

function addBtn(){const g=$('.g');if(!$('#banner')||!g||$('#ebtn'))return;
  g.insertAdjacentHTML('beforeend','<button id="ebtn">🌍 موسوعة المعلومات</button>');$('#ebtn').onclick=menu}
const oldGo=go;go=p=>{stop();oldGo(p);if(p==='home')addBtn()};addBtn();
document.head.insertAdjacentHTML('beforeend','<style>#ez input{padding:10px;border-radius:20px;border:2px solid var(--a);text-align:center}</style>');
})();
