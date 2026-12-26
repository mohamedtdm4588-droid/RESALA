// قسم المسابقات الدينية — لإضافة سؤال: أضف سطراً بنفس الشكل
// السؤال|الإجابة الصحيحة|خطأ|خطأ|خطأ|شرح
(()=>{
const Q=[
// مبتدئ
`كم عدد سور القرآن الكريم؟|114|110|120|104|القرآن الكريم 114 سورة.
ما أول سورة في ترتيب المصحف؟|الفاتحة|البقرة|العلق|الناس|الفاتحة أم الكتاب وأول المصحف.
ما أطول سورة في القرآن؟|البقرة|آل عمران|النساء|الأعراف|سورة البقرة 286 آية.
ما أقصر سورة في القرآن؟|الكوثر|الإخلاص|العصر|النصر|الكوثر ثلاث آيات قصار.
من خاتم الأنبياء والمرسلين؟|محمد ﷺ|عيسى عليه السلام|موسى عليه السلام|إبراهيم عليه السلام|ورد وصفه بخاتم النبيين في سورة الأحزاب 40.
كم عدد أركان الإسلام؟|خمسة|أربعة|ستة|سبعة|الشهادتان والصلاة والزكاة وصوم رمضان والحج.
في أي شهر يجب الصيام؟|رمضان|شعبان|رجب|محرم|فرض الله صيام رمضان (البقرة 185).
من النبي الذي صنع السفينة؟|نوح|هود|صالح|لوط|أمره الله بصنع الفلك (هود 37).
من النبي الذي التقمه الحوت؟|يونس|أيوب|يوسف|إلياس|ذُكرت قصته في سورة الصافات.
أين وُلد النبي ﷺ؟|مكة المكرمة|المدينة المنورة|الطائف|القدس|وُلد في مكة عام الفيل.
من أول الخلفاء الراشدين؟|أبو بكر الصديق|عمر بن الخطاب|عثمان بن عفان|علي بن أبي طالب|بويع بعد وفاة النبي ﷺ.
كم عدد ركعات فرض الفجر؟|ركعتان|ثلاث|أربع|ركعة|فرض الفجر ركعتان.
من أبو البشر؟|آدم عليه السلام|نوح عليه السلام|إبراهيم عليه السلام|إدريس عليه السلام|خلقه الله من تراب.
ما الصلاة التي ليس فيها ركوع ولا سجود؟|صلاة الجنازة|صلاة العيد|صلاة الضحى|صلاة الوتر|تؤدى قياماً بأربع تكبيرات.
كم شوطاً يكون الطواف حول الكعبة؟|سبعة|خمسة|ثلاثة|تسعة|الطواف سبعة أشواط.
ما آخر سورة في ترتيب المصحف؟|الناس|الفلق|الإخلاص|المسد|المصحف يختم بسورة الناس.
ما السورة التي تعدل ثلث القرآن؟|الإخلاص|الفاتحة|الكافرون|يس|ثبت ذلك في الحديث الصحيح.
من الملَك الموكل بالوحي؟|جبريل|ميكائيل|إسرافيل|مالك|جبريل عليه السلام أمين الوحي.
من أولى زوجات النبي ﷺ؟|خديجة بنت خويلد|عائشة بنت أبي بكر|حفصة بنت عمر|سودة بنت زمعة|وهي أول من آمن به من النساء.
من الملقب بأبي الأنبياء؟|إبراهيم|آدم|نوح|يعقوب|جاء من ذريته أنبياء كثيرون.
ما الكتاب الذي أنزل على موسى؟|التوراة|الإنجيل|الزبور|القرآن|التوراة كتاب موسى عليه السلام.
ما الكتاب الذي أنزل على عيسى؟|الإنجيل|التوراة|الزبور|الصحف|الإنجيل كتاب عيسى عليه السلام.
من النبي الذي أوتي الزبور؟|داود|سليمان|زكريا|يحيى|﴿وَآتَيْنَا دَاوُودَ زَبُورًا﴾.
ما يوم العيد الأسبوعي للمسلمين؟|الجمعة|الخميس|الإثنين|السبت|يوم الجمعة خير أيام الأسبوع.
كم عدد ركعات فرض المغرب؟|ثلاث|ركعتان|أربع|خمس|المغرب ثلاث ركعات.
في أي شهر يؤدى الحج؟|ذو الحجة|رمضان|محرم|صفر|أعمال الحج الكبرى في ذي الحجة.
ما قبلة المسلمين؟|الكعبة المشرفة|المسجد النبوي|جبل عرفات|جبل أحد|نتوجه إليها في الصلاة.`,
// متوسط
`ما أول ما نزل من القرآن؟|أول سورة العلق|أول سورة المدثر|الفاتحة|أول البقرة|أول ما نزل «اقرأ» في غار حراء.
إلى أين هاجر النبي ﷺ؟|المدينة المنورة|الحبشة|الطائف|الشام|كانت الهجرة بداية التقويم الهجري.
من الملقب بالفاروق؟|عمر بن الخطاب|أبو بكر الصديق|علي بن أبي طالب|حمزة بن عبد المطلب|اشتهر عمر رضي الله عنه بالفاروق.
من أول مؤذن في الإسلام؟|بلال بن رباح|عبد الله بن مسعود|أنس بن مالك|أبو هريرة|كان بلال مؤذن رسول الله ﷺ.
ما السورة التي لا تبدأ بالبسملة؟|التوبة|الأنفال|النمل|محمد|سورة التوبة لا تبدأ بالبسملة.
من النبي الملقب بكليم الله؟|موسى|إبراهيم|عيسى|آدم|قال تعالى: ﴿وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا﴾.
في أي سنة هجرية كانت غزوة بدر؟|الثانية|الأولى|الثالثة|الخامسة|كانت في رمضان من السنة الثانية.
ما اسم أم النبي ﷺ؟|آمنة بنت وهب|خديجة بنت خويلد|حليمة السعدية|فاطمة بنت أسد|آمنة أمه، وحليمة مرضعته.
كم عدد أجزاء القرآن؟|30|20|40|60|القرآن 30 جزءاً و60 حزباً.
متى آخر وقت فضيل لإخراج زكاة الفطر؟|قبل صلاة العيد|بعد صلاة العيد|يوم عرفة|أول شوال بعد الظهر|السنة إخراجها قبل الخروج للصلاة.
من الملقب بذي النورين؟|عثمان بن عفان|علي بن أبي طالب|طلحة بن عبيد الله|الزبير بن العوام|لزواجه من ابنتين للنبي ﷺ.
في أي سورة قصة أصحاب الكهف؟|الكهف|مريم|الأنبياء|القصص|وردت في أوائل سورة الكهف.
كم سنة دعا النبي ﷺ في مكة بعد البعثة؟|13 سنة|10 سنوات|7 سنوات|23 سنة|ثم هاجر وأقام بالمدينة 10 سنين.
ما السورة المسماة باسم امرأة؟|مريم|النساء|المجادلة|الممتحنة|سورة مريم باسم أم عيسى عليه السلام.
أي سورة تسمى أيضاً سورة بني إسرائيل؟|الإسراء|البقرة|يوسف|القصص|من أسماء سورة الإسراء.
من رافق النبي ﷺ في الهجرة؟|أبو بكر الصديق|عمر بن الخطاب|علي بن أبي طالب|زيد بن حارثة|وهو صاحبه في الغار.
من نام في فراش النبي ﷺ ليلة الهجرة؟|علي بن أبي طالب|أبو بكر الصديق|الزبير بن العوام|عثمان بن عفان|فداءً للنبي ﷺ ولرد الأمانات.
أين نزل الوحي أول مرة؟|غار حراء|غار ثور|جبل أحد|جبل عرفات|كان ﷺ يتعبد في غار حراء.
أين اختبأ النبي ﷺ أثناء الهجرة؟|غار ثور|غار حراء|جبل الطور|وادي بدر|مكث فيه مع أبي بكر ثلاث ليال.
من النبي الذي ألان الله له الحديد؟|داود|سليمان|موسى|ذو الكفل|ورد في سورة سبأ 10.
من النبي الذي عُلّم منطق الطير؟|سليمان|يوسف|عيسى|إدريس|ورد في سورة النمل 16.
ما أول مسجد بني في الإسلام؟|مسجد قباء|المسجد النبوي|مسجد القبلتين|المسجد الأقصى|بناه النبي ﷺ عند وصوله.
من توفي في عام الحزن؟|خديجة وأبو طالب|آمنة وعبد المطلب|حمزة وجعفر|رقية وإبراهيم|كان قبل الهجرة.
ما أعظم أركان الحج الذي قيل فيه: الحج...؟|عرفة|منى|مزدلفة|الجمرات|قال ﷺ: «الحج عرفة».
من أكثر أمهات المؤمنين رواية للحديث؟|عائشة|أم سلمة|حفصة|ميمونة|روت أكثر من ألفي حديث.
ما السورة التي فيها موضعا سجدة؟|الحج|السجدة|العلق|النجم|في الآيتين 18 و77.
من كفل النبي ﷺ بعد وفاة أمه؟|جده عبد المطلب|عمه العباس|عمه حمزة|عمه أبو لهب|ثم كفله عمه أبو طالب.`,
// متقدم
`ما السورة التي وردت فيها البسملة مرتين؟|النمل|التوبة|هود|النحل|في أولها وفي كتاب سليمان (الآية 30).
من الصحابي المذكور باسمه في القرآن؟|زيد بن حارثة|أبو بكر الصديق|سلمان الفارسي|بلال بن رباح|ورد اسمه في الأحزاب 37.
كم نبياً ورسولاً ذُكر اسمه في القرآن؟|25|20|30|33|المشهور عند العلماء أنهم خمسة وعشرون.
في أي سنة هجرية كان فتح مكة؟|الثامنة|السادسة|السابعة|التاسعة|فُتحت في رمضان سنة 8 هـ.
متى كان صلح الحديبية؟|سنة 6 هـ|سنة 4 هـ|سنة 8 هـ|سنة 9 هـ|كان في ذي القعدة سنة 6 هـ.
متى كانت غزوة أحد؟|سنة 3 هـ|سنة 2 هـ|سنة 5 هـ|سنة 7 هـ|كانت في شوال سنة 3 هـ.
من تولى جمع القرآن في عهد أبي بكر؟|زيد بن ثابت|أبيّ بن كعب|معاذ بن جبل|عبد الله بن عباس|كلفه أبو بكر بمشورة عمر.
ما رقم آية الكرسي في سورة البقرة؟|255|254|256|285|هي الآية 255.
من لقبه النبي ﷺ بسيف من سيوف الله؟|خالد بن الوليد|سعد بن أبي وقاص|المقداد بن عمرو|أسامة بن زيد|ثبت ذلك في صحيح البخاري.
ما أطول آية في القرآن؟|آية الدَّين|آية الكرسي|آية المواريث|آية الوضوء|هي الآية 282 من البقرة.
من أشار بحفر الخندق؟|سلمان الفارسي|عمر بن الخطاب|سعد بن معاذ|حذيفة بن اليمان|المشهور في كتب السيرة أنه سلمان.
من أمين هذه الأمة؟|أبو عبيدة بن الجراح|عبد الرحمن بن عوف|معاذ بن جبل|أبو ذر الغفاري|ثبت هذا اللقب في الصحيحين.
كم كان عمر النبي ﷺ عند البعثة؟|40 سنة|25 سنة|33 سنة|50 سنة|بُعث على رأس الأربعين.
من أكثر الصحابة رواية للحديث؟|أبو هريرة|ابن عمر|أنس بن مالك|جابر بن عبد الله|روى آلاف الأحاديث.
من الصحابي الملقب بغسيل الملائكة؟|حنظلة بن أبي عامر|مصعب بن عمير|حمزة بن عبد المطلب|سعد بن معاذ|استشهد يوم أحد.
من الملقب بترجمان القرآن؟|عبد الله بن عباس|عبد الله بن مسعود|أبيّ بن كعب|زيد بن ثابت|دعا له النبي ﷺ بفهم الدين.
من أول سفير في الإسلام؟|مصعب بن عمير|جعفر بن أبي طالب|معاذ بن جبل|دحية الكلبي|أرسله النبي ﷺ إلى المدينة.
من حواريّ رسول الله ﷺ؟|الزبير بن العوام|طلحة بن عبيد الله|سعد بن أبي وقاص|أبو دجانة|ثبت في الصحيحين.
من أول شهيدة في الإسلام؟|سمية بنت خياط|أم عمارة|أسماء بنت أبي بكر|أم أيمن|هي أم عمار بن ياسر.
كم عدد أولي العزم من الرسل؟|خمسة|ثلاثة|سبعة|عشرة|نوح وإبراهيم وموسى وعيسى ومحمد.
كم لبث نوح في قومه قبل الطوفان؟|950 سنة|500 سنة|309 سنين|1200 سنة|ألف سنة إلا خمسين عاماً (العنكبوت 14).
كم لبث أصحاب الكهف في كهفهم؟|309 سنين|100 سنة|300 يوم|950 سنة|ثلاثمائة وازدادوا تسعاً (الكهف 25).
كم عدد آيات سورة الملك؟|30|25|40|52|سورة الملك ثلاثون آية.
في أي سنة هجرية توفي النبي ﷺ؟|11 هـ|10 هـ|9 هـ|13 هـ|توفي في ربيع الأول سنة 11 هـ.
في أي سنة كانت غزوة حنين؟|8 هـ|6 هـ|5 هـ|10 هـ|كانت بعد فتح مكة.
من النبي المرسل إلى مدين؟|شعيب|صالح|هود|لوط|﴿وَإِلَىٰ مَدْيَنَ أَخَاهُمْ شُعَيْبًا﴾.
من النبي المرسل إلى قوم عاد؟|هود|صالح|شعيب|يونس|﴿وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًا﴾.`
].flatMap((t,l)=>t.split('\n').map(r=>{const [q,a,b,c,d,e]=r.split('|');return{l,q,o:[a,b,c,d],e}}));

const LV=['مبتدئ','متوسط','متقدم'];
const SHOP=[['s','🥈 وسام فضي',100,'medal','🥈'],['g','🥇 وسام ذهبي',300,'medal','🥇'],
['t1','لقب: محب القرآن',150,'title','محب القرآن'],['t2','لقب: فارس المعرفة',250,'title','فارس المعرفة'],['t3','لقب: نجم المسابقات',400,'title','نجم المسابقات'],
['f1','إطار الهلال 🌙',120,'frame','🌙'],['f2','إطار التاج 👑',350,'frame','👑'],
['b1','خلفية ليلة القدر',200,'bg','linear-gradient(160deg,#0b1030,#2a1b52,#05050f)'],['b2','خلفية الروضة',300,'bg','linear-gradient(160deg,#02251b,#0e5a40,#3b2f0a)'],
['c','📜 شهادة تقدير',500,'cert','']];

const v=document.querySelector('#v'),$=s=>v.querySelector(s),ar=n=>n.toLocaleString('ar-EG');
const key=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const DB=S.quiz||(S.quiz={cur:'ضيف',p:{}});
const me=()=>DB.p[DB.cur]||(DB.p[DB.cur]={pts:0,spent:0,own:[],use:{},seen:[],log:[],count:0,right:0,asked:0,last:'',streak:0});
const bal=()=>me().pts-me().spent;
let timer,run;

function applyBg(){const i=SHOP.find(x=>x[0]===me().use.bg);document.body.style.background=i?i[4]:''}
function view(body,back=true){clearInterval(timer);v.innerHTML=`<div id="qz">${body}${back?'<div class="row"><button data-go="menu">↩ قائمة المسابقات</button></div>':''}</div>`;scrollTo(0,0)}
const streak=()=>[key(),key(-1)].includes(me().last)?me().streak:0;
const who=(n,p)=>{const get=t=>SHOP.find(x=>x[0]===p.use[t])?.[4]||'';return `${get('frame')} <b>${n}</b> ${get('medal')}${get('title')?` — ${get('title')}`:''}`};

const P={
menu(){view(`<div class="k fc"><div class="cup">🏆</div><h1>المسابقات الدينية</h1><p>تحدي المعرفة الإسلامية</p><p>${who(DB.cur,me())}</p><div class="pts">${ar(bal())} نقطة</div></div>
<div class="g"><button data-go="levels">▶ ابدأ المسابقة</button><button data-go="daily">🌙 التحدي اليومي</button><button data-go="shop">🎁 الجوائز</button><button data-go="top">🥇 لوحة المتصدرين</button><button data-go="stats">📊 إحصائيات إنجازاتي</button></div>`,false)},
levels(){view(`<div class="k fc"><h2>اختر المستوى</h2><label><input type="checkbox" id="tm" ${DB.tm?'checked':''}> مؤقت ٢٠ ثانية لكل سؤال</label><div class="row">${LV.map((n,i)=>`<button data-lv="${i}">${n} (${ar(i==2?20:10)} نقطة)</button>`).join('')}</div></div>`)},
daily(){
  if(me().last===key())return view(`<div class="k fc"><h2>🌙 أكملت تحدي اليوم</h2><p>الأيام المتتالية: ${ar(streak())} 🔥</p><p>عد غداً لتحدٍّ جديد.</p></div>`);
  let h=[...key()].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
  const pool=[...Q];for(let i=pool.length-1;i>0;i--){h=(h*1664525+1013904223)>>>0;const j=(h>>>16)%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]]}
  start(pool.slice(0,10),'التحدي اليومي',true)},
shop(msg=''){view(`<div class="k fc"><h2>🎁 متجر الجوائز</h2><div class="pts">${ar(bal())} نقطة</div><p>${msg}</p></div>${SHOP.map(([id,n,c,t])=>{const own=me().own.includes(id),on=me().use[t]===id;return `<div class="k fc"><div>${n}</div><div class="row"><button data-buy="${id}">${!own?`استبدال بـ ${ar(c)}`:t==='cert'?'عرض الشهادة':on?'✓ مستخدمة (إلغاء)':'استخدام'}</button></div></div>`}).join('')}`)},
top(){const L=Object.entries(DB.p).sort((a,b)=>b[1].pts-a[1].pts);
  view(`<div class="k fc"><h2>🥇 لوحة المتصدرين</h2><p>متسابقو هذا الجهاز</p><input id="nick" maxlength="20" placeholder="اسم مستعار"><div class="row"><button data-act="nick">دخول بهذا الاسم</button></div></div>${L.map(([n,p],i)=>`<div class="k fc rank r${i}">${['🥇','🥈','🥉'][i]||ar(i+1)} ${who(n,p)} : ${ar(p.pts)} نقطة</div>`).join('')}`)},
stats(){const p=me();view(`<div class="k fc"><h2>📊 إنجازاتي</h2><p>مجموع ما جمعته: ${ar(p.pts)} | الرصيد: ${ar(bal())}</p><p>مسابقات مكتملة: ${ar(p.count)}</p><p>إجابات صحيحة: ${ar(p.right)} من ${ar(p.asked)}</p><p>أيام متتالية: ${ar(streak())} 🔥</p><p>الجوائز المفتوحة: ${ar(p.own.length)}</p></div>${p.log.map(r=>`<div class="k fc">${r}</div>`).join('')}`)}
};

function start(list,name,daily){
  run={name,daily,i:0,right:0,score:0,list:list.map(x=>({...x,s:[...x.o].sort(()=>Math.random()-.5)}))};ask()}
function ask(){
  const x=run.list[run.i];run.done=false;
  view(`<div class="k fc"><div>${run.name} — سؤال ${ar(run.i+1)} من ${ar(run.list.length)} <span id="sec"></span></div><h2>${x.q}</h2>${x.s.map((o,i)=>`<button class="opt" data-ans="${i}">${o}</button>`).join('')}<div id="why"></div></div>`);
  if(DB.tm){let t=20;const show=()=>{const e=$('#sec');if(!e)return clearInterval(timer);e.textContent=`⏱ ${ar(t)}`;if(t--<=0)answer(-1)};show();if(!run.done)timer=setInterval(show,1000)}
}
function answer(i){
  if(run.done)return;run.done=true;clearInterval(timer);
  const x=run.list[run.i],ok=x.s[i]===x.o[0],pts=ok?(x.l==2?20:10):0;
  run.score+=pts;run.right+=ok;
  v.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(x.s[j]===x.o[0])b.classList.add('yes');else if(j===i)b.classList.add('no')});
  $('#why').innerHTML=`<p><b>${ok?`✅ أحسنت! +${ar(pts)}`:'❌ '+(i<0?'انتهى الوقت':'إجابة غير صحيحة')}</b><br>${x.e}</p><div class="row"><button data-act="next">${run.i+1<run.list.length?'التالي':'عرض النتيجة'}</button></div>`;
  if(ok)party('✨');
}
function finish(){
  const p=me();let bonus=0;
  if(run.daily&&p.last!==key()){bonus=50;p.streak=p.last===key(-1)?p.streak+1:1;p.last=key()}
  p.pts+=run.score+bonus;p.count++;p.right+=run.right;p.asked+=run.list.length;
  p.seen=[...new Set([...p.seen,...run.list.map(x=>x.q)])];
  p.log=[`${key()} — ${run.name}: ${ar(run.right)}/${ar(run.list.length)} (+${ar(run.score+bonus)})`,...p.log].slice(0,20);
  save();party('🌟');
  view(`<div class="k fc"><div class="cup">🏆</div><h2>${ar(run.right)} من ${ar(run.list.length)}</h2><div class="pts">+${ar(run.score+bonus)} نقطة</div>${bonus?`<p>تشمل مكافأة التحدي ٥٠ — الأيام المتتالية: ${ar(p.streak)} 🔥</p>`:''}</div>`);
}
function party(c){for(let i=0;i<14;i++){const s=document.createElement('span');s.className='spark';s.textContent=c;s.style.left=Math.random()*95+'vw';s.style.animationDelay=Math.random()*.3+'s';document.body.append(s);setTimeout(()=>s.remove(),1800)}}

v.addEventListener('click',e=>{
  const b=e.target.closest('#qz button');if(!b)return;const d=b.dataset;
  if(d.go)P[d.go]();
  else if(d.lv){const l=+d.lv,seen=me().seen;
    const pick=Q.filter(x=>x.l===l).sort(()=>Math.random()-.5).sort((a,b)=>seen.includes(a.q)-seen.includes(b.q));
    start(pick.slice(0,10),'مستوى '+LV[l])}
  else if(d.ans)answer(+d.ans);
  else if(d.act==='next'){++run.i<run.list.length?ask():finish()}
  else if(d.act==='nick'){const n=$('#nick').value.replace(/[<>&"']/g,'').trim();if(n&&n!=='__proto__'){DB.cur=n;me();save();applyBg();P.top()}}
  else if(d.buy){const [id,,c,t]=SHOP.find(x=>x[0]===d.buy),p=me();let msg='';
    if(!p.own.includes(id)){if(bal()<c)return P.shop('رصيدك لا يكفي بعد، واصل التحدي 💪');p.spent+=c;p.own.push(id);p.use[t]=id;msg='🎉 مبروك! فُتحت الجائزة';party('🎁')}
    else if(t==='cert')return view(`<div class="k fc cert"><div class="cup">📜</div><h1>شهادة تقدير</h1><p>تُمنح للمتسابق</p><h2>${DB.cur}</h2><p>لاجتهاده في تحدي المعرفة الإسلامية</p><p>${key()}</p></div>`);
    else p.use[t]=p.use[t]===id?'':id;
    save();applyBg();P.shop(msg)}
});
v.addEventListener('change',e=>{if(e.target.id==='tm'){DB.tm=e.target.checked;save()}});

document.head.insertAdjacentHTML('beforeend',`<style>
#qz .fc h2,#why{animation:qin .45s both}
.opt{animation:qin .4s both}
.opt:nth-of-type(2){animation-delay:.08s}.opt:nth-of-type(3){animation-delay:.16s}.opt:nth-of-type(4){animation-delay:.24s}
.opt.yes{animation:good .5s}.opt.no{animation:bad .4s}
@keyframes qin{from{opacity:0;transform:translateX(-30px)}}
@keyframes good{50%{transform:scale(1.06)}}
@keyframes bad{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@media(prefers-reduced-motion:reduce){#qz *,.spark{animation:none!important}}
.cup{font-size:56px;filter:drop-shadow(0 0 12px #ffd86b)}
.pts{font-size:28px;font-weight:700;color:var(--a)}
.opt{display:block;width:100%;margin:8px 0;padding:11px;border:2px solid var(--a);border-radius:30px;background:linear-gradient(var(--c),var(--b));cursor:pointer;transition:transform .2s}
.opt:enabled:hover{transform:scale(1.02)}
.opt.yes{background:#177a45;color:#fff}.opt.no{background:#8f2f2f;color:#fff}
#nick{padding:10px;border-radius:20px;border:2px solid var(--a);text-align:center}
.rank.r0,.rank.r1,.rank.r2{border-width:3px;box-shadow:0 0 16px #ffd86b88}
.cert{border:6px double var(--a)}
.spark{position:fixed;top:55vh;pointer-events:none;font-size:24px;z-index:99;animation:up 1.4s ease-out forwards}
@keyframes up{to{transform:translateY(-45vh) rotate(180deg);opacity:0}}
</style>`);

function addBtn(){const g=$('.g');if(!$('#banner')||!g||$('#qbtn'))return;
  g.insertAdjacentHTML('beforeend','<button id="qbtn">🏆 المسابقات الدينية</button>');$('#qbtn').onclick=()=>P.menu()}
const oldGo=go;
go=p=>{clearInterval(timer);oldGo(p);if(p==='home')addBtn()};
addBtn();applyBg();
})();
