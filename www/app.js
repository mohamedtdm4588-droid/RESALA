const $=s=>document.querySelector(s),au=$('#au'),N=window.Capacitor?.Plugins||{},mobile=!!window.Capacitor?.isNativePlatform?.();
const S=Object.assign({th:0,mins:5,city:0,count:0,dh:true,az:1},JSON.parse(localStorage.s||'{}')),save=()=>localStorage.s=JSON.stringify(S);
const TH=[['أخضر','#06291f','#0d3d2d','#f3d27a','#fff',0],['أبيض','#f6f2e9','#fff','#14285a','#14285a',1],['كحلي','#081238','#14245a','#f3d27a','#fff',2],['بني','#3a1f0e','#5a341a','#f0c478','#fff',3],['بنفسجي','#24063a','#43105f','#f3d27a','#fff',0],['أسود وذهبي','#0c0c0a','#1c1b14','#e8c15c','#fff',0],['بيج','#efe3cc','#fbf5e8','#5a2f12','#3a1f0e',3],['فيروزي','#04302f','#0a4745','#f3d27a','#fff',2],['وردي','#fbdce8','#fdeef4','#8e1c55','#4a0d2c',1]];
const CITY=[['القاهرة',30.04,31.24],['الإسكندرية',31.2,29.92],['المنصورة',31.04,31.38],['طنطا',30.79,31],['أسيوط',27.18,31.18],['الأقصر',25.69,32.64],['أسوان',24.09,32.9],['مكة',21.42,39.83],['المدينة',24.47,39.61]];
const PR=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const SHORT=['سبحان الله وبحمده','سبحان الله العظيم','لا إله إلا الله','الحمد لله','الله أكبر','أستغفر الله وأتوب إليه','لا حول ولا قوة إلا بالله','اللهم صل وسلم على نبينا محمد'];
const zaudio=f=>`https://raw.githubusercontent.com/rn0x/Adhkar-json/main/audio/${f}.mp3`;
function theme(){const t=TH[S.th];document.body.dataset.th=S.th;['b','c','a','t'].forEach((k,i)=>document.body.style.setProperty('--'+k,t[i+1]))}
function play(u){au.onended=null;au.src=u;au.play().catch(()=>{})}
const btns=(a,f)=>`<div class="g">${a.map((x,i)=>`<button onclick="${f}(${i})">${x}</button>`).join('')}</div>`;
const html=h=>{$('#v').innerHTML=h;scrollTo(0,0)};
const MENU=[['azkar','الأذكار'],['had','الأحاديث'],['mus','المصحف (قراءة)'],['quran','مشغل القرآن'],['pray','مواقيت الصلاة'],['teb','السبحة']];
function go(p){({
home:()=>html(`<img id="banner" src="h${TH[S.th][5]}.jpg">`+`<div class="g">${MENU.map(m=>`<button onclick="go('${m[0]}')">${m[1]}</button>`).join('')}</div>`),
azkar:()=>html(btns(AZKAR.map(c=>c.c),'zopen')),
had:()=>html(HADITH.map((h,i)=>`<div class="k"><b>${i+1}. ${h[0]}</b><br>${h[1]}<br><small>صحيح البخاري</small></div>`).join('')),
mus:()=>html(btns(QURAN.map((s,i)=>(i+1)+'. '+s[0]),'surah')),
quran,pray,
teb:()=>html(`<div class="k" style="text-align:center"><select>${SHORT.map(z=>`<option>${z}`).join('')}</select><h1 id="n">${S.count}</h1><button style="width:200px;height:200px;border-radius:50%" onclick="S.count++;save();$('#n').textContent=S.count;navigator.vibrate?.(30)">سبّح</button><br><button onclick="S.count=0;save();go('teb')">تصفير</button></div>`),
set:()=>html(`<div class="k">الثيم</div>${btns(TH.map(t=>t[0]),'setTh')}<div class="k">تذكير الذكر كل <input type="number" min="1" value="${S.mins}" onchange="S.mins=Math.max(1,+this.value||5);save();timers()"> دقيقة <label><input type="checkbox" ${S.dh?'checked':''} onchange="S.dh=this.checked;save();timers()"> مفعل</label></div><div class="k">صوت الأذان <select onchange="S.az=this.selectedIndex+1;save();timers();azan()">${['أذان ١','أذان ٢','أذان ٣','أذان ٤','مكة - علي ملا (السعودية)','المدينة المنورة (السعودية)','محمد رفعت (مصر)','عبد الباسط عبد الصمد (مصر)'].map((n,i)=>`<option ${i+1==S.az?'selected':''}>${n}</option>`).join('')}</select></div><button onclick="update(true)">البحث عن تحديث (الإصدار ${CFG.version})</button>`)
})[p]()}
const setTh=i=>{S.th=i;save();theme();go('set')};
const zopen=i=>html(`<h2>${AZKAR[i].c}</h2>`+AZKAR[i].i.map(z=>`<div class="k">${z[0]}<br><button onclick="this.dataset.n=(+this.dataset.n||0)+1;this.textContent=this.dataset.n+' / ${z[1]}'">0 / ${z[1]}</button> <button onclick="play(zaudio('${z[2]}'))">استماع</button></div>`).join(''));
// صفحة المصحف: النص من QURAN.js كما هو، والزخارف والتصميم في pages.js
const surah=i=>html(`<div id="mushaf" data-s="${i}"><div class="ph"><h2 class="pt">${QURAN[i][0]}</h2><div class="ps" id="mpos"></div></div><div class="mframe"><div class="q" id="mtext">${QURAN[i][1].map((v,n)=>`<span class="ay" data-n="${n+1}">${v} <span class="an"><i>﴿</i>${(n+1).toLocaleString('ar-EG')}<i>﴾</i></span></span>`).join(' ')}</div></div></div>`);
let RE=[];
async function quran(){html('جاري تحميل القراء…');try{
 if(!RE.length){const d=await (await fetch('https://mp3quran.net/api/v3/reciters?language=ar')).json();
 RE=d.reciters.map(r=>({n:r.name,s:r.moshaf.find(m=>+m.surah_total===114)?.server})).filter(r=>r.s);
 const fav=['العفاسي','السديس','عبدالباسط','المنشاوي','الحصري','ماهر','الغامدي','الشريم','العجمي','ياسر الدوسري','القطامي','مصطفى إسماعيل'];
 const rank=r=>{const i=fav.findIndex(f=>r.n.includes(f));return i<0?99:i};RE.sort((a,b)=>rank(a)-rank(b))}
 html(`<select id="r">${RE.map((r,i)=>`<option value="${i}">${r.n}`).join('')}</select>`+btns(QURAN.map(s=>s[0]),'qplay'))}catch(e){html('تعذر التحميل، تأكد من الإنترنت')}}
function qplay(i){const s=RE[$('#r').value].s;const next=k=>{play(s+String(k+1).padStart(3,'0')+'.mp3');au.onended=()=>k<113&&next(k+1)};next(i)}
function prayerTimes(d){const c=CITY[S.city],p=adhan.CalculationMethod.Egyptian();return new adhan.PrayerTimes(new adhan.Coordinates(c[1],c[2]),d,p)}
function times(d){const t=prayerTimes(d);return PR.map(x=>[x[1],t[x[0]]])}
// بطاقات صفحة المواقيت (الخمس + الشروق)
const CARDS=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const hhmm=d=>d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
function pray(){const d=new Date,t=prayerTimes(d);html(`<div id="pray" data-day="${d.toDateString()}"><div class="ph"><h2 class="pt">مواقيت الصلاة</h2><div class="ps">الصلاة نور الحياة</div></div>
<div class="pgrid"><div class="pside"><select id="city" aria-label="المدينة" onchange="S.city=this.selectedIndex;save();timers();pray()">${CITY.map((c,i)=>`<option ${i==S.city?'selected':''}>${c[0]}`).join('')}</select><div id="pmosque"></div><div id="pcount"><span></span><b></b></div><button id="ptry" onclick="azan()">🔊 تجربة الأذان</button></div>
<ol class="pcards">${CARDS.map(([k,n],i)=>`<li class="pc" data-k="${k}" style="--i:${i}"><span class="pic"></span><span class="pn">${n}</span><em class="pbadge">الصلاة القادمة</em><time>${hhmm(t[k])}</time></li>`).join('')}</ol></div></div>`)}
const adN=()=>S.az>1?S.az:'',adF=()=>`adhan${adN()}.mp3`;
function azan(){au.onended=null;au.src=adF();au.play().catch(()=>{})}
// الأذكار المسموعة على الأندرويد (رقم ملف الصوت)
const ZV=[['صلِّ على النبي ﷺ','_salah']]; // تنبيه الذكر: الصلاة على النبي فقط
const rnd=()=>ZV[0][0];
let T=[];
let TQ=Promise.resolve();
function timers(){return TQ=TQ.then(runTimers,runTimers)}
async function runTimers(){T.forEach(clearTimeout);T=[];const now=Date.now();
 if(mobile){const L=N.LocalNotifications;await L.requestPermissions();
  await L.createChannel({id:'adhan'+adN(),name:'الأذان '+S.az,importance:5,sound:adF()});if(S.dh)for(const [z,id] of ZV)await L.createChannel({id:'zikr'+id,name:z,importance:4,sound:`adhan_zikr${id}.mp3`});
  const old=await L.getPending();if(old.notifications.length)await L.cancel(old);
  const list=[];for(let d=0;d<7;d++)for(const [n,t] of times(new Date(now+d*864e5)))if(t>now)list.push({title:'حان وقت صلاة '+n,body:'حي على الصلاة',channelId:'adhan'+adN(),schedule:{at:t,allowWhileIdle:true}});
  if(S.dh)for(let i=1;i<=300;i++){const [z,id]=ZV[Math.random()*ZV.length|0];list.push({title:'ذكر',body:z,channelId:'zikr'+id,schedule:{at:new Date(now+i*S.mins*6e4),allowWhileIdle:true}})}
  if(window.khList)list.push(...await khList(L));
  if(window.remList){await remChannel(L);list.push(...await remList(L))}
  await L.schedule({notifications:list.map((x,i)=>({id:i+1,...x}))});return}
 if(S.dh)T.push(setTimeout(function z(){new Notification('ذكر',{body:rnd()});T.push(setTimeout(z,S.mins*6e4))},S.mins*6e4));
 for(const d of [0,1])for(const [n,t] of times(new Date(now+d*864e5)))if(t>now&&t-now<864e5)T.push(setTimeout(()=>{azan();new Notification('حان وقت صلاة '+n);setTimeout(timers,6e4)},t-now))}
let upBusy=false,upLast=0;
function upBox(t){let d=document.getElementById('upbox');if(!t){d?.remove();return}
 if(!d){d=document.createElement('div');d.id='upbox';d.style.cssText='position:fixed;left:12px;right:12px;bottom:90px;z-index:999;padding:12px;text-align:center;border:2px solid #f3d27a;border-radius:16px;background:#06291f;color:#fff';document.body.append(d)}
 d.textContent=t}
async function update(manual){if(!mobile){if(manual)window.desk?.check();return}
 if(upBusy)return;upBusy=true;upLast=Date.now();let apk,v;
 try{
  const res=await fetch(`https://api.github.com/repos/${CFG.repo}/releases?per_page=10`,{cache:'no-store'});
  if(!res.ok)throw Error(res.status);
  // أحدث إصدار فيه ملف APK فعلاً (ملف الأندرويد يُرفع بعد الويندوز بدقائق)
  const r=(await res.json()).find(x=>!x.draft&&!x.prerelease&&x.assets.some(a=>a.name.endsWith('.apk')));
  apk=r?.assets.find(a=>a.name.endsWith('.apk'));v=r?.tag_name.slice(1);
  if(!apk||v.localeCompare(CFG.version,undefined,{numeric:true})<=0){if(manual)alert('أنت على آخر إصدار ('+CFG.version+')');return}
  if(!confirm('يوجد تحديث جديد '+v+'، تحميله الآن؟'))return;
  upBox('جارٍ تحميل التحديث…');
  const h=await N.Filesystem.addListener?.('progress',p=>{if(p.contentLength>0)upBox('جارٍ تحميل التحديث '+Math.round(p.bytes/p.contentLength*100)+'٪')});
  let f;try{f=await N.Filesystem.downloadFile({url:apk.browser_download_url,path:'update.apk',directory:'CACHE',progress:true})}finally{h?.remove()}
  upBox('');
  await N.FileOpener.open({filePath:f.path,contentType:'application/vnd.android.package-archive'});
 }catch(e){upBox('');
  // لو فشل داخل البرنامج: التحميل من المتصفح يعمل على كل الأجهزة
  if(apk){if(confirm('تعذر التثبيت من داخل البرنامج. تحميل التحديث من المتصفح؟'))window.open(apk.browser_download_url,'_system')}
  else if(manual&&confirm('تعذر فحص التحديث (تأكد من الإنترنت). فتح صفحة التحميل في المتصفح؟'))window.open(`https://github.com/${CFG.repo}/releases/latest`,'_system')
 }finally{upBusy=false}}
// فحص عند الرجوع للبرنامج أيضاً (كل ٦ ساعات على الأكثر)
document.addEventListener('visibilitychange',()=>{if(mobile&&!document.hidden&&Date.now()-upLast>216e5)update()});
theme();go('home');timers();update();
