// ركن رمضان
(()=>{
const v=document.querySelector('#v'),$=s=>v.querySelector(s),ar=n=>n.toLocaleString('ar-EG');
const R=S.ram||(S.ram={off:0,fav:[],day:{},khatma:[{n:'الختمة الأولى',j:0,g:1}],quiz:{stars:0,done:{},log:[]},charity:[]});
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const key=(d=new Date())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const HF=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
const hij=d=>{const p={};HF.formatToParts(add(d,R.off)).forEach(x=>p[x.type]=parseInt(x.value));return p};
const inR=(d=new Date())=>hij(d).month===9;
const ramStart=()=>{let d=new Date();if(inR(d))return add(d,1-hij(d).day);while(!inR(d))d=add(d,1);return d};

function T(d){
  const c=CITY[S.city],sa=/مكة|المدينة/.test(c[0]),M=adhan.CalculationMethod,p=sa?M.UmmAlQura():M.Egyptian();
  const t=new adhan.PrayerTimes(new adhan.Coordinates(c[1],c[2]),d,p),isha=new Date(+t.isha+(sa&&inR(d)?18e5:0));
  return {sa,list:[new Date(t.fajr-6e5),t.fajr,t.sunrise,t.dhuhr,t.asr,t.maghrib,isha]};
}
const hm=(x,sa)=>x.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit',...(sa&&{timeZone:'Asia/Riyadh'})});
const left=ms=>{const s=Math.max(0,ms/1000|0);return [s/3600|0,(s/60|0)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':').replace(/\d/g,n=>ar(+n))};
const next=i=>{const now=new Date();let x=T(now).list[i];return x>now?x:T(add(now,1)).list[i]};

const MSG=['رمضان فرصة لبداية جديدة، فاعقد النية.','اجعل لك ورداً من القرآن لا تتركه.','أطعم صائماً ولو بتمرة.','احفظ لسانك كما تمسك عن الطعام.','لا تنس الدعاء قبل الإفطار.','صِل رحمك وسامح من أساء إليك.','قليل دائم خير من كثير منقطع.','استغفر في وقت السحر.','تسحروا فإن في السحور بركة.','ابتسم وأعن أهل بيتك.'];
const WORK=['الفجر','الظهر','العصر','المغرب','العشاء','قراءة القرآن','أذكار الصباح','أذكار المساء','صلاة التراويح','قيام الليل','الاستغفار','الصلاة على النبي ﷺ','الدعاء'];
const LAST=['قيام الليل','قراءة القرآن','دعاء العفو','الصدقة','الاستغفار','الاعتكاف (لمن استطاع)'];
const ay=(s,a)=>[`﴿ ${QURAN[s-1][1][a-1]} ﴾`,`${QURAN[s-1][0]} ${a}`];
const afw=['اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي','رواه الترمذي وصححه'];
const heart=['يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ','رواه الترمذي'];
const DUA={
'الإفطار':[['ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ','رواه أبو داود'],['أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ','لمن أفطرت عنده — أبو داود']],
'السحر':[ay(51,18),ay(3,16)],
'المغفرة والرحمة':[['اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ','سيد الاستغفار — البخاري'],ay(7,23),ay(23,118)],
'ليلة القدر':[afw],
'العشر الأواخر':[afw,heart,ay(3,8)],
'من القرآن والسنة':[ay(2,201),ay(25,74),ay(14,40),ay(20,25),['اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى','رواه مسلم']]};
// سؤال|الصحيحة|خطأ|خطأ
const QZ=`في أي شهر هجري نصوم؟|رمضان|شعبان|شوال
ما ترتيب رمضان بين الشهور الهجرية؟|التاسع|الثامن|العاشر
ما الليلة التي هي خير من ألف شهر؟|ليلة القدر|ليلة الإسراء|ليلة العيد
ما باب الجنة الذي يدخل منه الصائمون؟|الريان|السلام|التوبة
ماذا أنزل في شهر رمضان؟|القرآن|التوراة فقط|الزبور فقط
ما الوجبة التي قبل الفجر وفيها بركة؟|السحور|الإفطار|الغداء
ما العيد الذي يأتي بعد رمضان؟|الفطر|الأضحى|الجمعة
ما الصلاة المسنونة بعد العشاء في رمضان؟|التراويح|الضحى|الاستسقاء
متى يفطر الصائم؟|عند غروب الشمس|عند العشاء|عند العصر
من أكل ناسياً وهو صائم فماذا يفعل؟|يتم صومه|يفطر|يعيد صومه غداً
ما اسم لزوم المسجد بنية العبادة؟|الاعتكاف|الإحرام|الطواف
ما مقدار زكاة الفطر عن الفرد؟|صاع من طعام|نصف العشر|ربع العشر`.split('\n').map(r=>r.split('|'));

let timer,quiz;
function view(title,body,back=true){clearInterval(timer);v.innerHTML=`<div id="rz"><div class="k fc"><div class="lan"><span>🏮</span><span>🌙</span><span>🏮</span></div><h2>${title}</h2></div>${body}${back?'<div class="row"><button data-r="go:home">↩ ركن رمضان</button></div>':''}</div>`;scrollTo(0,0)}
const card=b=>`<div class="k fc">${b}</div>`;
const checks=(id,items)=>{const k=id+key(),d=R.day[k]||[],p=Math.round(d.length/items.length*100);
  return card(items.map((t,i)=>`<label class="task"><input type="checkbox" data-c="${id}:${i}" ${d.includes(i)?'checked':''}><span>${t}</span></label>`).join('')+`<p>إنجاز اليوم: ${ar(p)}٪</p><progress max="100" value="${p}"></progress>`)};

const P={
home(){const h=hij(new Date()),n=new Date(),doy=Math.floor(n/864e5);
  view('ركن رمضان — شهر الخير والبركات',card(`<h1>رمضان كريم</h1><p>${n.toLocaleDateString('ar-EG-u-ca-islamic-umalqura',{weekday:'long'})} — ${add(n,R.off).toLocaleDateString('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'})}</p><p>${h.month===9?`اليوم ${ar(h.day)} من رمضان`:`باقي على رمضان تقريباً ${ar(Math.round((ramStart()-add(n,0))/864e5))} يوماً`}</p><p>المدينة: ${CITY[S.city][0]}</p><p>المغرب بعد <b id="ift"></b></p><p>الفجر (نهاية السحور) بعد <b id="suh"></b></p><p>${MSG[doy%MSG.length]}</p><label>تعديل التاريخ حسب الرؤية <select data-s="off">${[-1,0,1].map(o=>`<option value="${o}" ${o===R.off?'selected':''}>${ar(o)}</option>`).join('')}</select></label>`)+
  `<div class="g">${[['work','📿 جدول العبادات'],['khatma','📖 ختمة القرآن'],['imsak','🕌 الإمساكية'],['dua','🤲 أدعية رمضان'],['quiz','🏆 تحدي رمضان'],['last','⭐ العشر الأواخر'],['zakat','🤍 الزكاة والصدقات']].map(x=>`<button data-r="go:${x[0]}">${x[1]}</button>`).join('')}</div>`,false);
  const tick=()=>{if(!$('#ift'))return clearInterval(timer);$('#ift').textContent=left(next(5)-new Date);$('#suh').textContent=left(next(1)-new Date)};tick();timer=setInterval(tick,1000)},
work(){view('📿 جدول العبادات',checks('w',WORK))},
khatma(){view('📖 ختمة القرآن',R.khatma.map((k,x)=>card(`<b>${k.n}</b><p>وصلت إلى الجزء ${ar(k.j)} — ${ar(Math.round(k.j/.3))}٪</p><progress max="30" value="${k.j}"></progress><div class="juz">${Array.from({length:30},(_,i)=>`<button class="${i<k.j?'on':''}" data-r="juz:${x}:${i+1}">${ar(i+1)}</button>`).join('')}</div><label>الهدف اليومي (أجزاء) <select data-s="goal:${x}">${[1,2,3,5].map(g=>`<option value="${g}" ${g===k.g?'selected':''}>${ar(g)}</option>`).join('')}</select></label><p>${k.j<30?`تختم بعد ${ar(Math.ceil((30-k.j)/k.g))} يوماً`:'🎉 تمت الختمة، تقبل الله'}</p>`)).join('')+'<div class="row"><button data-r="newk">➕ ختمة جديدة</button></div>')},
imsak(){const s=ramStart(),rows=[];for(let i=0;i<30;i++){const d=add(s,i);if(!inR(d))break;const t=T(d);rows.push(`<tr class="${key(d)===key()?'now':''}"><td>${ar(i+1)}<br>${d.toLocaleDateString('ar-EG',{day:'numeric',month:'numeric'})}</td>${t.list.map(x=>`<td>${hm(x,t.sa)}</td>`).join('')}</tr>`)}
  view('🕌 إمساكية رمضان',card(`<select data-s="city">${CITY.map((c,i)=>`<option value="${i}" ${i===S.city?'selected':''}>${c[0]}</option>`).join('')}</select><p>السحور ينتهي بالفجر، والإفطار مع المغرب. الإمساك احتياطاً قبل الفجر بعشر دقائق. المواقيت حسابية فراجع التقويم الرسمي في بلدك.</p><div class="tb"><table><tr>${['اليوم','الإمساك','الفجر','الشروق','الظهر','العصر','المغرب','العشاء'].map(h=>`<th>${h}</th>`).join('')}</tr>${rows.join('')}</table></div>`))},
dua(f){view('🤲 أدعية رمضان',`<div class="row">${['المفضلة',...Object.keys(DUA)].map(c=>`<button data-r="dua:${c}">${c}</button>`).join('')}</div>`+(f==='المفضلة'?[...new Map(Object.values(DUA).flat().map(d=>[d[0],d])).values()].filter(d=>R.fav.includes(d[1])):DUA[f||'الإفطار']).map(d=>card(`<div class="q">${d[0]}</div><p>${d[1]}</p><div class="row"><button data-r="copy">📋 نسخ</button><button data-r="share">📤 مشاركة</button><button data-r="fav" data-id="${d[1]}">${R.fav.includes(d[1])?'★':'☆'} مفضلة</button></div>`)).join(''))},
quiz(){const q=R.quiz,days=Object.keys(q.done),badge=(a,b)=>days.filter(k=>{const h=q.done[k];return h.d>=a&&h.d<=b}).length;
  view('🏆 تحدي رمضان',card(`<p>نجوم الرسالة: ${ar(q.stars)} ⭐</p><p>${badge(1,10)>=10?'🏅':'🔒'} شارة العشر الأوائل (${ar(badge(1,10))}/١٠)</p><p>${badge(21,30)>=9?'🏅':'🔒'} شارة العشر الأواخر (${ar(badge(21,30))} أيام، المطلوب ٩)</p>${q.done[key()]?'<p>أكملت تحدي اليوم ✅</p>':'<button data-r="start">ابدأ تحدي اليوم (٥ أسئلة)</button>'}`)+q.log.map(card).join(''))},
last(){const s=ramStart(),d=Math.round((add(s,20)-add(new Date(),0))/864e5),h=hij(new Date());
  view('⭐ العشر الأواخر وليلة القدر',card(`<p>${h.month===9&&h.day>=21?`أنت في العشر الأواخر: يوم ${ar(h.day)} 🌟`:`باقي على العشر الأواخر ${ar(d)} يوماً`}</p><div class="q">﴿ ${QURAN[96][1].slice(-5).join(' ۝ ')} ﴾</div><p>قال ﷺ: «من قام ليلة القدر إيماناً واحتساباً غفر له ما تقدم من ذنبه» (متفق عليه). وتُتحرى في الليالي الوترية من العشر الأواخر (البخاري).</p><div class="q">${afw[0]}</div><p>${afw[1]}</p><p>🕌 تذكير: الاعتكاف سنة لمن استطاع.</p>`)+checks('l',LAST))},
zakat(){view('🤍 زكاة الفطر والصدقات',card('<p>زكاة الفطر صاع من طعام عن كل مسلم، يخرجها القادر عن نفسه ومن يعول (البخاري ومسلم).</p><p>وقتها قبل صلاة العيد، ويجوز قبله بيوم أو يومين (البخاري).</p><p>إخراج القيمة نقداً محل خلاف: يجيزه الحنفية، والجمهور على الطعام. اتبع دار الإفتاء في بلدك.</p>')+
  card('<p>حاسبة اختيارية (لا تُحفظ)</p><input id="zn" inputmode="numeric" placeholder="عدد الأفراد"> <input id="zv" inputmode="decimal" placeholder="القيمة للفرد في بلدك"><p id="zr"></p>')+
  card(`<p>سجل أعمال الخير (بدون مبالغ)</p><input id="cg" maxlength="60" placeholder="مثال: إفطار صائم"><div class="row"><button data-r="good">إضافة</button></div>`)+R.charity.map((c,i)=>card(`${c} <button data-r="del:${i}">✕</button>`)).join(''))}
};

function ask(){const q=quiz.list[quiz.i];quiz.lock=false;view(`تحدي اليوم ${ar(quiz.i+1)}/٥`,card(`<b>${q[0]}</b>${q.slice(1).sort(()=>Math.random()-.5).map(o=>`<button class="opt" data-r="ans">${o}</button>`).join('')}`))}

v.addEventListener('click',e=>{
  const b=e.target.closest('#rz button');if(!b)return;const [a,x,y]=(b.dataset.r||'').split(':'),text=()=>{const c=b.closest('.k');return c.querySelector('.q').textContent+'\n'+c.querySelector('p').textContent};
  const copy=()=>{const t=text(),old=()=>{const n=document.createElement('textarea');n.value=t;document.body.append(n);n.select();document.execCommand('copy');n.remove()};(navigator.clipboard?.writeText(t).catch(old)||old());b.textContent='✓ تم النسخ'};
  if(a==='go')P[x]();
  else if(a==='juz'){const k=R.khatma[x];k.j=k.j===+y?y-1:+y;save();const s=scrollY;P.khatma();scrollTo(0,s)}
  else if(a==='newk'){R.khatma.push({n:'ختمة '+ar(R.khatma.length+1),j:0,g:1});save();P.khatma()}
  else if(a==='dua')P.dua(x);
  else if(a==='copy')copy();
  else if(a==='share'){navigator.share?navigator.share({text:text()}).catch(()=>{}):copy()}
  else if(a==='fav'){const id=b.dataset.id,i=R.fav.indexOf(id);i<0?R.fav.push(id):R.fav.splice(i,1);save();b.textContent=(i<0?'★':'☆')+' مفضلة'}
  else if(a==='start'){quiz={i:0,ok:0,list:[...QZ].sort(()=>Math.random()-.5).slice(0,5)};ask()}
  else if(a==='ans'&&!quiz.lock){quiz.lock=true;const right=quiz.list[quiz.i][1],ok=b.textContent===right;quiz.ok+=ok;
    v.querySelectorAll('.opt').forEach(o=>{if(o.textContent===right)o.classList.add('yes');else if(o===b)o.classList.add('no')});
    setTimeout(()=>{if(!$('.opt'))return;if(++quiz.i<5)return ask();const q=R.quiz,gain=quiz.ok+(quiz.ok===5?3:0),h=hij(new Date());q.stars+=gain;q.done[key()]={d:h.month===9?h.day:0};q.log.unshift(`${key()}: ${ar(quiz.ok)}/٥ (+${ar(gain)} ⭐)`);save();P.quiz()},1200)}
  else if(a==='good'){const t=$('#cg').value.replace(/[<>&]|[0-9٠-٩]/g,'').trim();if(t){R.charity.unshift(`${key()} — ${t}`);save();P.zakat()}}
  else if(a==='del'){R.charity.splice(x,1);save();P.zakat()}
});
v.addEventListener('change',e=>{const d=e.target.dataset;
  if(d.c){const [id,i]=d.c.split(':'),k=id+key(),l=(R.day[k]||[]).filter(n=>n!==+i);if(e.target.checked)l.push(+i);R.day[k]=l;save();const s=scrollY;P[id==='w'?'work':'last']();scrollTo(0,s)}
  else if(d.s){const [a,x]=d.s.split(':'),n=+e.target.value;
    if(a==='off'){R.off=n;save();P.home()}else if(a==='city'){S.city=n;save();timers();P.imsak()}else{R.khatma[x].g=n;save();P.khatma()}}
});
v.addEventListener('input',e=>{if(/^z[nv]$/.test(e.target.id)){const f=s=>+$(s).value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);const r=f('#zn')*f('#zv');$('#zr').textContent=r>0?`الإجمالي: ${ar(r)}`:''}});

document.head.insertAdjacentHTML('beforeend',`<style>
.lan{font-size:34px}.lan span{display:inline-block;margin:0 16px;filter:drop-shadow(0 0 10px #ffd86b);animation:sway 3s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
#rz>*{animation:fade .5s both}@keyframes fade{from{opacity:0;transform:translateY(12px)}}
#rz progress{width:100%;accent-color:var(--a)}
#rz input,#rz select{padding:8px;border-radius:20px;border:2px solid var(--a);max-width:100%}
#rz input[type=checkbox]{padding:0}
.juz{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px;margin:10px 0}
.juz button{height:40px;border:1px solid var(--a);border-radius:12px;background:none;cursor:pointer}.juz button.on{background:var(--a);color:#111}
.tb{overflow-x:auto}.tb table{border-collapse:collapse;width:100%;white-space:nowrap}.tb td,.tb th{border:1px solid var(--a);padding:5px}.tb tr.now{background:#d9a84e55}
#rbtn.live{box-shadow:0 0 18px #ffd86b}
@media(prefers-reduced-motion:reduce){.lan span,#rz>*{animation:none}}
</style>`);

function addBtn(){const g=$('.g');if(!$('#banner')||!g||$('#rbtn'))return;
  g.insertAdjacentHTML('beforeend',`<button id="rbtn" class="${inR()?'live':''}">🌙 ركن رمضان</button>`);$('#rbtn').onclick=()=>P.home();
  if(inR())g.insertAdjacentHTML('beforebegin',`<div class="k fc">🏮 رمضان كريم — اليوم ${ar(hij(new Date()).day)} من رمضان 🏮</div>`)}
const oldGo=go;
go=p=>{clearInterval(timer);oldGo(p);if(p==='home')addBtn()};
addBtn();
})();
