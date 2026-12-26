// المنافسة العالمية — ضع بيانات مشروع Supabase هنا
const SB_URL='https://lteojzagziawfwveltxz.supabase.co';  // مثال: https://xxxx.supabase.co
const SB_KEY='sb_publishable_pQHf2hB2TUTW0ujQdV02SQ_tCswdYIS';  // المفتاح العام sb_publishable_... فقط (ممنوع المفتاح السري)
(()=>{
const v=document.querySelector('#v'),$=s=>v.querySelector(s),ar=n=>n.toLocaleString('ar-EG');
const rpc=async(fn,body={})=>{
  const r=await fetch(`${SB_URL}/rest/v1/rpc/${fn}`,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)throw Error(r.status);const t=await r.text();return t?JSON.parse(t):null};
const sent={};
async function send(){
  const n=S.quiz?.cur,p=S.quiz?.p[n];
  if(!SB_URL||!p||n==='ضيف'||sent[n]===n+p.pts)return;
  if(!p.id){p.id=crypto.randomUUID();save()}
  await rpc('submit_score',{pid:p.id,nick:n,total:p.pts});sent[n]=n+p.pts;
}
async function show(){
  const box=$('#world');
  if(!SB_URL){box.textContent='المنافسة العالمية لم تُفعّل بعد.';return}
  box.textContent='جارٍ التحميل…';
  try{
    await send();const L=await rpc('top_scores');box.textContent='';
    if(S.quiz.cur==='ضيف')box.append('اكتب اسماً مستعاراً بالأعلى لتدخل المنافسة.');
    L.forEach((x,i)=>{const d=document.createElement('div');d.className=`k fc rank r${i}`;d.textContent=`${['🥇','🥈','🥉'][i]||ar(i+1)} ${x.name} : ${ar(x.pts)} نقطة`;box.append(d)});
  }catch(e){box.textContent='تعذر الاتصال، تأكد من الإنترنت ثم حاول مرة أخرى.'}
}
new MutationObserver(()=>{
  if(!$('#qz'))return;
  if($('#nick')&&!$('#world')){
    $('#qz').insertAdjacentHTML('afterbegin','<div class="k fc"><h2>🌍 منافسة كل المستخدمين</h2><div class="row"><button id="wbtn">عرض الترتيب العالمي</button></div><div id="world"></div></div>');
    $('#wbtn').onclick=show;
  }
  send().catch(()=>{}); // يرسل النقاط بعد كل مسابقة
}).observe(v,{childList:true});
})();
