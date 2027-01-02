// ختمة القرآن الكريم: التقدم بالصفحات (مصحف المدينة ٦٠٤ من PAGES)
(()=>{
const v=document.querySelector('#v'),ar=n=>n.toLocaleString('ar-EG'),TOT=604;
const K=S.kh=Object.assign({cur:null,hist:[],rem:{on:false,time:'20:00'},sent:''},S.kh);
const A=QURAN.flatMap(s=>s[1].map((_,n)=>[s[0],n+1]));
const aya=id=>`${A[id-1][0]} ${ar(A[id-1][1])}`;
const today=()=>new Date().toDateString();
const day=n=>new Date(Date.now()+n*864e5).toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'});
const doneToday=c=>c.log.some(l=>l.d===today());
// توزيع الصفحات الباقية بالتساوي: كل صفحة تُحسب مرة واحدة
function split(done,left){const out=[];let p=done+1;for(;left>0&&p<=TOT;left--){const n=Math.ceil((TOT-p+1)/left);out.push([p,p+n-1]);p+=n}return out}
window.khSplit=split;
const ends=(a,b)=>[PAGES[a-1],b<TOT?PAGES[b]-1:A.length];
const text=([a,b])=>{const [x,y]=ends(a,b);return`صفحة ${ar(a)}${b>a?' إلى '+ar(b):''}: من ${aya(x)} إلى ${aya(y)}`};
const archive=c=>K.hist.push({start:c.start,end:today(),days:c.log.length,pages:c.done,full:c.done>=TOT,log:c.log});
const commit=()=>{save();timers();render()};
function askDays(msg,def){const n=Math.round(+prompt(msg,def));return n>=1&&n<=TOT?n:0}

function create(n){
 if(!n)return;
 if(K.cur){if(!confirm('ستُنقل الختمة الحالية إلى السجل وتبدأ ختمة جديدة. متابعة؟'))return;if(K.cur.done<TOT)archive(K.cur)}
 K.cur={start:today(),left:n,done:0,log:[],paused:false};commit();
}
const picker=()=>`<div class="k"><h3>ختمة جديدة: اختر المدة</h3><div class="g">${[7,15,30,40,60].map(n=>`<button data-k="new:${n}">${ar(n)} ${n<11?'أيام':'يوماً'}</button>`).join('')}<button data-k="custom">مدة مخصصة</button></div></div>`;
const history=()=>K.hist.length?`<details class="k"><summary>سجل الختمات (${ar(K.hist.length)})</summary>${[...K.hist].reverse().map(h=>`<p>${h.full?'✅ مكتملة':'⏹ غير مكتملة'}: ${ar(h.pages)} صفحة في ${ar(h.days)} ورد، من ${new Date(h.start).toLocaleDateString('ar-EG')} إلى ${new Date(h.end).toLocaleDateString('ar-EG')}</p>`).join('')}</details>`:'';
const remBox=()=>`<div class="k"><label><input type="checkbox" id="kon" ${K.rem.on?'checked':''}> 🔔 ذكّرني يومياً بالورد</label> <input type="time" id="ktime" value="${K.rem.time}"><br><small>${mobile?'يصل والتطبيق مغلق (مجدول لأسبوعين قادمين).':'يعمل ما دام البرنامج مفتوحاً أو بجوار الساعة.'}</small></div>`;

function render(){
 const c=K.cur;let h='<div id="kh"><h2>📖 ختمة القرآن الكريم</h2>';
 if(!c){html(h+picker()+history()+'</div>');return}
 const plan=split(c.done,c.left),pct=Math.floor(c.done*100/TOT),dt=doneToday(c),w=plan[0];
 h+=`<div class="k kc"><b class="kp">${ar(pct)}٪</b><div class="kbar" role="progressbar" aria-valuenow="${pct}"><i style="width:${c.done*100/TOT}%"></i></div>
 <div class="kst">${[['صفحة مقروءة',c.done],['صفحة باقية',TOT-c.done],['ورد منجز',c.log.length],['يوم متبقٍ',plan.length]].map(([t,n])=>`<span><b>${ar(n)}</b>${t}</span>`).join('')}</div>
 <p>البداية: ${new Date(c.start).toLocaleDateString('ar-EG')}<br>الانتهاء المتوقع: ${!w?'تمت':c.paused?'الختمة متوقفة':day(plan.length-(dt?0:1))}</p></div>`;
 if(w){
  h+=`<div class="k kc"><h3>${c.paused?'⏸ الختمة متوقفة مؤقتاً':dt?'✅ أتممت ورد اليوم. وردك القادم':'ورد اليوم'}</h3><p>${text(w)}</p>
  ${c.paused?'<button data-k="pause">استكمال الختمة</button>':'<button data-k="read">ابدأ قراءة الورد</button> <button data-k="done">إتمام ورد اليوم</button>'}</div>`;
 }else h+='<div class="k kc"><h3>🎉 تمت الختمة بحمد الله، تقبل الله منك</h3></div>';
 const rows=c.log.map(l=>[l.r,'✅ تم']).concat(plan.map((r,i)=>[r,i?'⏳':c.paused?'⏸':'📍 الحالي']));
 h+=`<details class="k"><summary>جدول الورد اليومي</summary><div class="kt"><table><tr><th>اليوم</th><th>من</th><th>إلى</th><th>الصفحات</th><th>الحالة</th></tr>${rows.map(([[a,b],s],i)=>{const [x,y]=ends(a,b);return`<tr><td>${ar(i+1)}</td><td>${aya(x)}</td><td>${aya(y)}</td><td>${ar(a)}${b>a?'–'+ar(b):''}</td><td>${s}</td></tr>`}).join('')}</table></div></details>`;
 h+=remBox()+`<div class="k">${w?`<button data-k="pause">${c.paused?'استكمال':'إيقاف مؤقت'}</button> <button data-k="edit">تعديل المدة وإعادة التنظيم</button> `:''}<button data-k="fresh">ختمة جديدة</button><div id="knew" hidden>${picker()}</div></div>`;
 html(h+history()+'</div>');
}

v.addEventListener('click',e=>{const b=e.target.closest('#kh [data-k]');if(!b)return;const [a,x]=b.dataset.k.split(':'),c=K.cur,w=c&&split(c.done,c.left)[0];
 if(a==='new')create(+x);
 else if(a==='custom')create(askDays('عدد أيام الختمة (من ١ إلى ٦٠٤)','20'));
 else if(a==='fresh')v.querySelector('#knew').hidden=false;
 else if(a==='read')mushafOpen(w[0],PAGES[w[0]-1]);
 else if(a==='done'){if(!confirm((doneToday(c)?'أتممت ورداً اليوم بالفعل. ':'')+'هل قرأت '+text(w)+'؟'))return;
  c.log.push({d:today(),r:w});c.done=w[1];c.left--;if(c.done>=TOT){archive(c);c.left=0}commit()}
 else if(a==='pause'){c.paused=!c.paused;commit()}
 else if(a==='edit'){const n=askDays('في كم يوم تقرأ الصفحات الباقية؟',c.left);if(n){c.left=n;commit()}}
});
v.addEventListener('change',async e=>{if(e.target.id!=='kon'&&e.target.id!=='ktime')return;
 K.rem={on:v.querySelector('#kon').checked,time:v.querySelector('#ktime').value||'20:00'};K.sent='';save();
 if(K.rem.on){if(mobile)await N.LocalNotifications.requestPermissions();else if(window.Notification?.permission==='default')await Notification.requestPermission()}
 timers();check();
});

// ===== التذكير =====
const live=()=>K.rem.on&&K.cur&&!K.cur.paused&&K.cur.done<TOT;
const msg=()=>'وردك اليوم، '+text(split(K.cur.done,K.cur.left)[0]);
const at=d=>{const t=new Date(Date.now()+d*864e5),[h,m]=K.rem.time.split(':');t.setHours(+h,+m,0,0);return t};
window.khList=async L=>{
 if(!live())return[];
 await L.createChannel({id:'khatma',name:'ورد الختمة',importance:4});
 return Array.from({length:14},(_,d)=>d).filter(d=>at(d)>Date.now()&&!(d===0&&doneToday(K.cur))).map(d=>({id:7000+d,title:'📖 ختمة القرآن',body:msg(),channelId:'khatma',extra:{kh:1},schedule:{at:at(d),allowWhileIdle:true}}));
};
function check(){
 if(mobile||!live()||doneToday(K.cur)||K.sent===today()||at(0)>Date.now())return;
 K.sent=today();save();new Notification('📖 ختمة القرآن',{body:msg(),icon:'icon.png'}).onclick=()=>{window.focus();go('khatma')};
}
setInterval(check,30000);
if(mobile)N.LocalNotifications.addListener('localNotificationActionPerformed',e=>{if(e.notification.extra?.kh)go('khatma')});

MENU.push(['khatma','📖 ختمة القرآن الكريم']);
const oldGo=go;go=p=>p==='khatma'?render():oldGo(p);
document.head.insertAdjacentHTML('beforeend',`<style>
#kh h2,#kh h3{color:var(--a);text-align:center;margin:6px}.kc{text-align:center;border-style:double;border-width:5px}
.kp{font-size:2.6rem;color:var(--a)}.kbar{height:18px;border:2px solid var(--a);border-radius:20px;overflow:hidden;position:relative}
.kbar i{display:block;height:100%;background:var(--a);animation:kfill 1.2s ease}
.kbar::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(to left,transparent 0 calc(100%/30 - 1px),var(--t) 0 calc(100%/30));opacity:.3}
.kst{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));margin-top:10px}.kst b{display:block;font-size:1.5rem}
.kt{overflow:auto;max-height:60vh}#kh table{width:100%;border-collapse:collapse;font-size:.85rem}#kh td,#kh th{border-bottom:1px solid var(--a);padding:6px}
@keyframes kfill{from{width:0}}@media(prefers-reduced-motion:reduce){.kbar i{animation:none}}
</style>`);
check();
})();
