// تذكير الصلاة: إشعار بعد دخول وقت كل صلاة بمدة يحددها المستخدم (الافتراضي ١٠ دقائق)
// المواقيت من prayer.js. أندرويد: إشعارات محلية مجدولة تعمل والتطبيق مغلق. ويندوز: يعمل ما دام البرنامج في شريط المهام
(()=>{
const MSG={
 fajr:'🌅 لا تنسَ صلاة الفجر، اجعل بداية يومك بالقرب من الله',
 dhuhr:'🕌 حان وقت صلاة الظهر، لا تجعل انشغالك ينسيك صلاتك',
 asr:'🤍 تذكير لطيف: لا تنسَ صلاة العصر',
 maghrib:'🌇 حان وقت صلاة المغرب، بادر بالصلاة',
 isha:'🌙 لا تنسَ صلاة العشاء، اختم يومك بطاعة الله'};
const ICON={fajr:'🌅',dhuhr:'🕌',asr:'🤍',maghrib:'🌇',isha:'🌙'};
const TITLE='تذكير الصلاة',CH='prayer-reminder';
const R=S.rem=Object.assign({on:true,mins:10,sound:true,tone:'rem1',p:{},sent:{},plan:{}},S.rem);
// أصوات التذكير القصيرة: ملفات مستقلة عن ملفات الأذان (الاسم يبدأ بـ adhan فقط لأن build.yml ينسخه للأندرويد)
const TONES={salah:['الصلاة على النبي ﷺ','adhan_zikr_salah.mp3'],rem1:['الصلاة يا مسلمين - إيهاب توفيق','adhan_rem1.mp3'],rem2:['الصلاة يا مسلمين','adhan_rem2.mp3']};
if(!TONES[R.tone])R.tone='rem1';
const bell=new Audio();
const ring=()=>{bell.src=TONES[R.tone][1];bell.play().catch(()=>{})};
// قناة لكل صوت لأن صوت قناة أندرويد لا يتغير بعد إنشائها
const chan=()=>R.sound?`${CH}-${R.tone}`:`${CH}-mute`;
const v=document.querySelector('#v');

// التذكيرات بين يومين محددين: مفتاح ثابت لكل صلاة في كل يوم يمنع التكرار
function upcoming(from,to){
 const out=[];if(!R.on)return out;
 for(let d=from;d<=to;d++){const date=new Date(Date.now()+d*864e5),t=dayTimes(date);
  PR.forEach(([k,n],i)=>{if(R.p[k]===false||!t[k])return;
   out.push({k,n,i,key:t[k].toDateString()+'|'+k,at:new Date(+t[k]+R.mins*6e4)})})}
 return out;
}
const prune=o=>{for(const k in o)if(Date.now()-o[k]>3*864e5)delete o[k]};

// ===== أندرويد =====
window.remChannel=L=>L.createChannel(R.sound
 ?{id:chan(),name:`${TITLE} - ${TONES[R.tone][0]}`,description:'تذكير بعد دخول وقت الصلاة',importance:4,vibration:true,sound:TONES[R.tone][1]}
 :{id:chan(),name:TITLE+' - صامت',description:'تذكير بدون صوت',importance:2,vibration:false});
window.remList=async L=>{
 const now=Date.now(),ok=(await L.checkPermissions()).display==='granted';
 for(const k in R.plan)if(R.plan[k]>now)delete R.plan[k]; // المستقبلية ستُجدول من جديد
 const list=upcoming(-1,6).filter(x=>x.at>now&&!(R.plan[x.key]<=now)).map(x=>{
  if(ok)R.plan[x.key]=+x.at;
  return{id:5000+Math.floor(x.at.getTime()/864e5)%100*5+x.i,title:TITLE,body:MSG[x.k],channelId:chan(),schedule:{at:x.at,allowWhileIdle:true}}});
 prune(R.plan);save();return list;
};

// ===== ويندوز: فحص بالساعة الفعلية كل ١٥ ثانية (يتحمل سكون الجهاز) =====
function desktopCheck(){
 if(mobile)return;const now=Date.now();
 for(const x of upcoming(-1,1))if(x.at<=now&&now-x.at<15*6e4&&!R.sent[x.key]){
  R.sent[x.key]=now;prune(R.sent);save();
  notify(MSG[x.k]);
 }
}
setInterval(desktopCheck,15000);
// إشعار ويندوز صامت، والصوت المختار يشغله البرنامج (حتى لا يُسمع صوتان)
function notify(body){new Notification(TITLE,{body,icon:'icon.png',silent:true});if(R.sound)ring()}

// ===== الإعدادات =====
async function permission(){
 if(!mobile)return{ok:window.Notification?.permission!=='denied',text:window.Notification?.permission==='denied'?'⛔ الإشعارات مرفوضة':'✅ البرنامج مسموح له بالإشعارات. لو ما ظهرتش، راجع إعدادات إشعارات ويندوز و«عدم الإزعاج»'};
 const L=N.LocalNotifications,p=(await L.checkPermissions()).display;
 if(p!=='granted')return{ok:false,ask:'perm',text:p==='denied'?'⛔ الإشعارات مرفوضة. فعّلها من إعدادات الهاتف ← التطبيقات ← الرسالة ← الإشعارات':'⚠️ لم تسمح بالإشعارات بعد'};
 let exact='granted';try{exact=(await L.checkExactNotificationSetting()).exact_alarm}catch(e){}
 if(exact!=='granted')return{ok:false,ask:'exact',text:'⚠️ الإشعارات مسموحة لكن «المنبهات الدقيقة» مغلقة، فقد يتأخر التذكير'};
 return{ok:true,text:'✅ الإشعارات والمنبهات الدقيقة مفعّلة'};
}
const sw=(k,label,on,off)=>`<label class="rsw"><span>${label}</span><input type="checkbox" role="switch" data-r="${k}" ${on?'checked':''} ${off?'disabled':''}><i></i></label>`;
function section(){
 return `<div class="k" id="rem"><h3>🔔 تذكيرات الصلاة</h3>
 ${sw('on','تشغيل التذكيرات',R.on)}
 <div class="rlist${R.on?'':' off'}">${PR.map(([k,n])=>sw(k,ICON[k]+' '+n,R.p[k]!==false,!R.on)).join('')}
 <label class="rsw"><span>⏱ التذكير بعد دخول الوقت بـ (دقيقة)</span><input type="number" data-r="mins" min="1" max="60" value="${R.mins}" ${R.on?'':'disabled'}></label></div>
 ${sw('sound','🔊 صوت التذكير',R.sound,!R.on)}
 <label class="rsw"><span>🎵 اختيار الصوت</span><select data-r="tone" ${R.on&&R.sound?'':'disabled'}>${Object.entries(TONES).map(([k,t])=>`<option value="${k}" ${k===R.tone?'selected':''}>${t[0]}</option>`).join('')}</select></label>
 <div class="rstat" aria-live="polite"></div>
 <div class="rbtns"><button data-ra="test">🔔 تجربة الإشعار</button><button data-ra="hear">▶ تجربة الصوت</button><button data-ra="ask" hidden>السماح</button></div>
 <p class="rnote">${mobile?'تصل التذكيرات والتطبيق مغلق، وهي مجدولة لسبعة أيام قادمة، فافتح التطبيق مرة كل أسبوع على الأقل. بعض الهواتف تؤخرها لتوفير البطارية. الوضع الصامت وعدم الإزعاج وإعدادات قنوات الإشعارات في الهاتف تتحكم في الصوت.':'تعمل ما دام البرنامج مفتوحاً أو مصغّراً بجوار الساعة. بعد «خروج» أو إطفاء الجهاز لن تصل. صوت التذكير يشغله البرنامج، فلا يكتمه «عدم الإزعاج» في ويندوز؛ استخدم زر كتم الصوت هنا.'}</p></div>`;
}
async function status(){
 const el=v.querySelector('#rem');if(!el)return;const s=await permission();
 el.querySelector('.rstat').textContent=s.text;const b=el.querySelector('[data-ra=ask]');b.hidden=!s.ask;b.dataset.ask=s.ask||'';
}
new MutationObserver(()=>{if(v.querySelector('button[onclick^="setTh"]')&&!v.querySelector('#rem')){v.insertAdjacentHTML('beforeend',section());status()}}).observe(v,{childList:true});

v.addEventListener('change',e=>{const i=e.target.closest('#rem [data-r]');if(!i)return;const k=i.dataset.r;
 if(k==='on')R.on=i.checked;else if(k==='sound')R.sound=i.checked;else if(k==='tone')R.tone=i.value;else if(k==='mins')i.value=R.mins=Math.min(60,Math.max(1,Math.round(+i.value)||10));else R.p[k]=i.checked;
 if(k==='on'){const box=v.querySelector('.rlist');box.classList.toggle('off',!R.on);box.querySelectorAll('input').forEach(x=>x.disabled=!R.on);v.querySelector('#rem [data-r=sound]').disabled=!R.on}
 v.querySelector('#rem [data-r=tone]').disabled=!(R.on&&R.sound);
 save();timers();desktopCheck();
});
v.addEventListener('click',async e=>{const b=e.target.closest('#rem [data-ra]');if(!b)return;const L=N.LocalNotifications;
 if(b.dataset.ra==='ask'){
  if(b.dataset.ask==='exact')await L.changeExactNotificationSetting();else await L.requestPermissions();
  await timers();return status();
 }
 if(b.dataset.ra==='hear')return ring();
 if(!mobile)return notify(MSG.asr);
 if((await L.requestPermissions()).display!=='granted')return status();
 await remChannel(L);await L.schedule({notifications:[{id:9001,title:TITLE,body:MSG.asr,channelId:chan(),schedule:{at:new Date(Date.now()+3000),allowWhileIdle:true}}]});
 v.querySelector('#rem .rstat').textContent='سيصلك الإشعار خلال ثوانٍ';
});
// عند الرجوع للتطبيق: تحديث الحالة، وتمديد الجدولة كل ٦ ساعات على الأكثر
let last=Date.now();
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;status();desktopCheck();if(mobile&&Date.now()-last>216e5){last=Date.now();timers()}});

document.head.insertAdjacentHTML('beforeend',`<style>
#rem{animation:rin .5s}#rem h3{margin:0 0 8px;color:var(--a)}
.rsw{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid color-mix(in srgb,var(--a) 30%,transparent);cursor:pointer}.rsw span{flex:1}
.rsw input[role=switch]{position:absolute;opacity:0;width:1px;height:1px}
.rsw i{width:46px;height:26px;border-radius:20px;border:2px solid var(--a);position:relative;box-sizing:border-box;transition:background .3s,box-shadow .3s}
.rsw i::after{content:'';position:absolute;top:2px;inset-inline-start:2px;width:18px;height:18px;border-radius:50%;background:var(--a);transition:inset-inline-start .3s,background .3s}
.rsw input:checked+i{background:var(--a);box-shadow:0 0 12px var(--a)}.rsw input:checked+i::after{inset-inline-start:22px;background:var(--c)}
.rsw input:focus-visible+i{outline:2px solid var(--t);outline-offset:2px}
.rsw input[type=number]{width:70px;padding:6px;text-align:center}.rsw select{padding:6px 10px}
.rnote{font-size:.8rem}.rlist{transition:opacity .35s}.rlist.off{opacity:.4}.rstat{margin:8px 0}.rbtns{display:flex;flex-wrap:wrap;gap:8px}
@keyframes rin{from{opacity:0;translate:0 12px}}
@media(prefers-reduced-motion:reduce){#rem,#rem *,#rem i::after{animation:none!important;transition:none!important}}
</style>`);
timers();desktopCheck();
})();
