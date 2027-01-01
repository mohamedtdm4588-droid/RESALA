// أربعة أقسام جديدة: القبلة، متابعة الصلاة، السيرة، الورد اليومي
(()=>{
const V=document.querySelector('#v'),$=s=>V.querySelector(s),ar=n=>n.toLocaleString('ar-EG');
const key=d=>d.toLocaleDateString('en-CA'),add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const wrap=(t,h)=>{off();html(`<div class="x"><h2>${t}</h2>${h}</div>`)};
const B=(a,t,v='')=>`<button data-x="${a}" data-v="${v}">${t}</button>`;
// ---- القبلة
let head=null,src='';
const bearing=(la,lo)=>{const r=Math.PI/180,d=(39.8262-lo)*r,f=la*r,k=21.4225*r;return(Math.atan2(Math.sin(d),Math.cos(f)*Math.tan(k)-Math.sin(f)*Math.cos(d))/r+360)%360};
const spot=()=>S.loc||CITY[S.city]||CITY[0];
function turn(e){const h=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);if(h==null||!$('#dial'))return;
 const a=(h+(screen.orientation?.angle||0))%360;head=head==null?a:head+((a-head+540)%360-180);$('#dial').style.rotate=-head+'deg';
 const diff=Math.abs((bearing(spot()[1],spot()[2])-a+540)%360-180);$('#stat').textContent=diff<5?'✅ أنت متجه إلى القبلة':'البوصلة تعمل، لف الجهاز حتى يصير سهم الكعبة لأعلى'}
const on=()=>{addEventListener('deviceorientationabsolute',turn);addEventListener('deviceorientation',turn)};
function off(){removeEventListener('deviceorientationabsolute',turn);removeEventListener('deviceorientation',turn);head=null}
function qibla(){const p=spot(),q=bearing(p[1],p[2]),side=['شمال','شمال شرق','شرق','جنوب شرق','جنوب','جنوب غرب','غرب','شمال غرب'][Math.round(q/45)%8];
 wrap('🕋 اتجاه القبلة',`<div class="two"><div id="dial" class="dial">${['N','E','S','W'].map((c,i)=>`<b style="rotate:${i*90}deg">${c}</b>`).join('')}<i style="rotate:${q}deg">🕋</i></div>
<div class="box"><p>اتجاه القبلة من الشمال</p><strong>${ar(Math.round(q))}°</strong><p>${side}</p><p>📍 ${p[0]}</p></div></div>
<p id="stat" class="box">لا توجد قراءة من مستشعر البوصلة. استخدم الزاوية من الشمال الحقيقي.</p><div class="row">${B('gps','📍 حدد موقعي')}${B('cal','⚙️ معايرة البوصلة')}</div>
<details><summary>ℹ️ طريقة الاستخدام</summary><p>حدد موقعك، وضع الهاتف أفقياً بعيداً عن المعادن، وحركه على شكل رقم 8 للمعايرة. بوصلة الهاتف تقريبية.</p></details>`);on()}
// ---- متابعة الصلاة
const P=['الفجر','الظهر','العصر','المغرب','العشاء'],IC=['🌄','☀️','🌤','🌇','🌙'];let day=new Date;
const done=d=>(S.trk||{})[key(d)]||[];
function track(){const now=new Date,list=done(day),sum=ds=>ds.reduce((s,d)=>s+done(d).length,0);
 const week=[...Array(7)].map((_,i)=>add(now,i-6)),month=[...Array(now.getDate())].map((_,i)=>add(now,-i)),log=Object.keys(S.trk||{}).sort().reverse().slice(0,30);
 wrap('🤲 متابعة الصلاة',`<div class="row">${B('day','‹ السابق',-1)}<b>${day.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}</b>${key(day)<key(now)?B('day','التالي ›',1):''}</div>
<div class="cards">${P.map((n,i)=>`<button class="box arch${list.includes(i)?' ok':''}" data-x="pray" data-v="${i}" aria-pressed="${list.includes(i)}"><b>${n}</b><span>${IC[i]}</span>${list.includes(i)?'✅ تم الأداء':'○ لم تُسجَّل'}</button>`).join('')}</div>
<div class="cards">${[['إنجاز اليوم',list.length,5],['آخر ٧ أيام',sum(week),35],['هذا الشهر',sum(month),month.length*5]].map(([n,a,t])=>`<div class="box">${n}<strong>${ar(Math.round(a/t*100))}٪</strong><progress value="${a}" max="${t}"></progress>${ar(a)} من ${ar(t)}</div>`).join('')}</div>
<div class="cards">${week.map(d=>`<div class="box">${d.toLocaleDateString('ar-EG',{weekday:'short'})}<progress value="${done(d).length}" max="5"></progress></div>`).join('')}</div>
<details><summary>📋 السجل التفصيلي</summary>${log.map(k=>`<p>${k}: ${S.trk[k].map(i=>P[i]).join('، ')||'—'}</p>`).join('')||'<p>لا يوجد سجل بعد.</p>'}</details>`)}
// ---- السيرة: ملخصات قصيرة
const SR=`نسب النبي ﷺ|هو محمد بن عبد الله بن عبد المطلب بن هاشم بن عبد مناف، من قريش، وينتهي نسبه إلى إسماعيل بن إبراهيم عليهما السلام. وما بين عدنان وإسماعيل مختلف في تفاصيله.
مولده الشريف|وُلد بمكة يوم الاثنين في ربيع الأول عام الفيل (نحو 570 أو 571م). واختلف في تحديد اليوم، ومن الأقوال التاسع والثاني عشر. توفي أبوه قبل مولده على المشهور.
طفولته ونشأته|أرضعته حليمة السعدية في بني سعد. توفيت أمه آمنة وهو في السادسة، فكفله جده عبد المطلب، ثم عمه أبو طالب بعد وفاة جده وهو في الثامنة.
شبابه وأخلاقه|رعى الغنم، وعمل بالتجارة، وشهد حلف الفضول لنصرة المظلوم، وعُرف في قومه بالصادق الأمين، ولم يسجد لصنم.
زواجه من خديجة رضي الله عنها|خرج في تجارة لخديجة إلى الشام، ثم تزوجها وعمره خمس وعشرون سنة. والمشهور أنها كانت في الأربعين، وقيل دون ذلك. وهي أم أولاده ما عدا إبراهيم.
نزول الوحي|نزل عليه جبريل في غار حراء وهو في الأربعين، وأول ما نزل صدر سورة العلق. فطمأنته خديجة، وذهبت به إلى ورقة بن نوفل.
الدعوة السرية|دعا سراً نحو ثلاث سنين. ومن أوائل من آمن خديجة وأبو بكر وعلي وزيد بن حارثة رضي الله عنهم، وكانت دار الأرقم مكاناً لتعليم المسلمين.
الدعوة الجهرية|أُمر بالجهر بالدعوة وإنذار عشيرته الأقربين، فصعد الصفا ونادى بطون قريش، فعارضه أبو لهب.
أذى قريش للمسلمين|اشتد الأذى على المسلمين، وبخاصة المستضعفين كبلال وآل ياسر، وكانت سمية أول شهيدة في الإسلام.
الهجرة إلى الحبشة|هاجر بعض المسلمين إلى الحبشة في السنة الخامسة من البعثة، ثم هاجرت جماعة أكبر، فأجارهم النجاشي ورفض تسليمهم لقريش.
عام الحزن|في السنة العاشرة من البعثة توفي أبو طالب وخديجة رضي الله عنها، فاشتد أذى قريش، وخرج إلى الطائف فرده أهلها.
الإسراء والمعراج|أُسري به من المسجد الحرام إلى المسجد الأقصى، ثم عُرج به إلى السماوات، وفُرضت الصلوات الخمس. واختلف في تاريخه، ولا يثبت تعيين ليلته.
بيعة العقبة|لقي نفراً من الخزرج، ثم كانت بيعة العقبة الأولى، ثم الثانية في السنة الثالثة عشرة، وفيها بايعه الأنصار على نصرته.
الهجرة إلى المدينة|هاجر مع أبي بكر رضي الله عنه، ونام علي في فراشه، واختبآ في غار ثور ثلاث ليال، ثم وصلا قباء في ربيع الأول.
بناء المسجد النبوي|بنى مسجده بعد وصوله، وشارك أصحابه في البناء، وكان مكاناً للصلاة والتعليم وإدارة شؤون المسلمين.
المؤاخاة|آخى بين المهاجرين والأنصار، فتقاسموا المسكن والمال، ومن ذلك مؤاخاة عبد الرحمن بن عوف وسعد بن الربيع.
غزوة بدر|في رمضان سنة 2هـ انتصر المسلمون، وهم بضعة عشر وثلاثمائة، على جيش من قريش يقارب الألف.
غزوة أحد|في شوال سنة 3هـ خالف أكثر الرماة أمره وتركوا موقعهم، فأصيب المسلمون، واستشهد حمزة رضي الله عنه.
غزوة الخندق|في سنة 5هـ (وقيل 4هـ) حفر المسلمون خندقاً بمشورة سلمان الفارسي، فحاصرتهم الأحزاب ثم انصرفت بعد ريح شديدة.
صلح الحديبية|في ذي القعدة سنة 6هـ عقد الصلح مع قريش على هدنة عشر سنين، وسماه القرآن فتحاً مبيناً، وانتشر بعده الإسلام.
فتح مكة|في رمضان سنة 8هـ، بعد نقض قريش العهد، دخل مكة، وطهر الكعبة من الأصنام، وعفا عن أهلها.
حجة الوداع|حج سنة 10هـ، وخطب الناس فأكد حرمة الدماء والأموال، وأوصى بالنساء، وأمر بالتمسك بكتاب الله.
وفاة النبي ﷺ|توفي بالمدينة يوم الاثنين في ربيع الأول سنة 11هـ وعمره ثلاث وستون سنة، ودُفن في حجرة عائشة رضي الله عنها.`.split('\n').map(l=>l.split('|'));
// ---- مكتبة السيرة النبوية لابن هشام (النص في sira-book.js ويُحمَّل عند الحاجة)
const esc=t=>t.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const norm=t=>t.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const SB=()=>S.sb||(S.sb={c:null,p:0,fav:[],size:1.15,lh:2});
let q='',NT;
const title=c=>esc(SIRA[c].t);
const item=(c,extra='')=>B('ch',`📖 ${ar(c+1)}. ${title(c)}${SB().fav.includes(c)?' ★':''}${extra}`,c);
function sirah(){
 if(window.SIRA)return index();
 wrap('السيرة النبوية ﷺ','<div class="box">جارٍ تحميل الكتاب…</div>');
 if($('#sload'))return;const s=document.createElement('script');s.src='sira-book.js';
 s.onload=()=>{if($('.x'))index()};s.onerror=()=>{s.remove();wrap('السيرة النبوية ﷺ','<div class="box">تعذر تحميل ملف الكتاب.</div>'+B('idx','إعادة المحاولة'))};document.head.append(s)}
function results(){const n=norm(q.trim());if(n.length<2)return'';NT=NT||SIRA.map(c=>c.p.map(norm));let out='',hits=0;
 for(let c=0;c<SIRA.length;c++){if(norm(SIRA[c].t).includes(n)){out+=item(c);hits++}
  for(let p=0;p<NT[c].length&&hits<60;p++){const k=NT[c][p].indexOf(n);if(k<0)continue;hits++;const w=SIRA[c].p[p].replace('§','').split(' '),at=NT[c][p].slice(0,k).split(' ').length-1;
   out+=B('go',`<b>${title(c)}</b><br>… ${esc(w.slice(Math.max(0,at-5),at+9).join(' '))} …`,c+':'+p)}
  if(hits>=60){out+='<p>عُرضت أول ٦٠ نتيجة، حدِّد البحث أكثر.</p>';break}}
 return out||'<p>لا نتائج</p>'}
function index(){const m=SB();
 wrap('السيرة النبوية ﷺ',`<div class="box"><b>السيرة النبوية لابن هشام (ت ٢١٣هـ أو ٢١٨هـ)</b><small>تحقيق: مصطفى السقا وإبراهيم الأبياري وعبد الحفيظ الشلبي — شركة مكتبة ومطبعة مصطفى البابي الحلبي وأولاده بمصر، ط٢، ١٣٧٥هـ / ١٩٥٥م. المتن دون حواشي المحققين.<br>النص الرقمي: مشروع OpenITI عن المكتبة الشاملة، برخصة CC BY-NC-SA 4.0.</small></div>
 <div class="row">${m.c!=null?B('resume',`📖 متابعة القراءة: ${title(m.c)}`):''}${B('favs',`★ المفضلة (${ar(m.fav.length)})`)}</div>
 <input id="sq" type="search" placeholder="ابحث داخل الكتاب كله" value="${esc(q)}"><div id="sl">${results()}</div>
 ${[1,2].map(v=>`<details class="box" ${v===1?'open':''}><summary>المجلد ${v===1?'الأول':'الثاني'}</summary><div class="list">${SIRA.map((c,i)=>c.v===v?item(i):'').join('')}</div></details>`).join('')}
 <details class="box"><summary>🕊 ملخصات مختصرة (ليست من متن الكتاب)</summary>${SR.map(([t,x])=>`<h3>${t}</h3><p>${x}</p>`).join('')}</details>`)}
function favs(){wrap('★ المفضلة',`<div class="list">${SB().fav.map(c=>item(c)).join('')||'<p>لا توجد فصول في المفضلة بعد.</p>'}</div><div class="row">${B('idx','📚 الفهرس')}</div>`)}
function read(c,p=0){const m=SB(),x=SIRA[c];m.c=c;m.p=p;save();
 const nav=`<div class="row">${c?B('ch','‹ السابق',c-1):''}${B('idx','📚 الفهرس')}${c<SIRA.length-1?B('ch','التالي ›',c+1):''}</div>`;
 wrap('السيرة النبوية ﷺ',`<div class="row">${B('size','أ−',-1)}${B('size','أ+',1)}${B('lh','تباعد −',-1)}${B('lh','تباعد +',1)}${B('fav',m.fav.includes(c)?'★ في المفضلة':'☆ للمفضلة',c)}</div>
 <article class="box page" id="sbk" style="font-size:${m.size}rem;line-height:${m.lh}"><h3>${esc(x.t)}</h3><small>المجلد ${ar(x.v)} — صفحة ${ar(x.g)} تقريباً — ${ar(c+1)} من ${ar(SIRA.length)}</small>
 ${x.p.map((t,i)=>t[0]==='§'?`<h3 data-p="${i}">${esc(t.slice(1))}</h3>`:`<p data-p="${i}"${t.includes('...')?' class="bayt"':''}>${esc(t)}</p>`).join('')}</article>${nav}`);
 if(p)requestAnimationFrame(()=>$(`#sbk [data-p="${p}"]`)?.scrollIntoView({block:'start'}))}
// حفظ موضع القراءة أثناء التمرير
let st;addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{if(!$('#sbk'))return;const e=[...V.querySelectorAll('#sbk [data-p]')].find(e=>e.getBoundingClientRect().bottom>80);if(e){SB().p=+e.dataset.p;save()}},300)},{passive:true});
// ---- الورد اليومي
const AY=[[2,152],[2,153],[2,186],[2,286],[3,139],[3,159],[3,200],[13,28],[14,7],[16,97],[20,114],[29,69],[39,53],[40,60],[49,10],[65,3],[94,5]];
let count=0;
function wird(){const now=new Date,n=Math.floor(add(now,0)/864e5),[s,a]=AY[n%AY.length];
 const hs=HADITH.filter(h=>h[1].length<420),h=hs[n%hs.length],zk=AZKAR.flatMap(c=>c.i.map(z=>({c:c.c,z}))).filter(o=>o.z[0].length<250),d=zk[n%zk.length],times=parseInt(d.z[1])||1;
 const ok=(S.wrd||{})[key(now)]||[],txt=[QURAN[s-1][1][a-1],h[1],d.z[0]];
 const card=(i,title,body,extra)=>`<section class="box arch${ok.includes(i)?' ok':''}"><h3>${title}</h3><p class="q">${txt[i]}</p><small>${body}</small><div class="row">${extra}${B('copy','📋 نسخ',i)}${B('done',ok.includes(i)?'✅ تم':'○ تم',i)}</div></section>`;
 wrap('🌿 الورد اليومي',`<div class="box">نسبة إنجاز اليوم ${ar(Math.round(ok.length/3*100))}٪${ok.length===3?' 🎉 أتممت وردك':''}<progress value="${ok.length}" max="3"></progress></div>
<div class="cards">${card(0,'📖 آية اليوم',`${QURAN[s-1][0]} — آية ${ar(a)}`,B('sura','🎧 السورة',s-1))}${card(1,'📜 حديث اليوم',`${h[0]} — صحيح البخاري`,'')}${card(2,'📿 ذكر اليوم',`${d.c} (التكرار ${ar(times)})`,B('count',`${ar(count)} / ${ar(times)}`,times)+B('reset','↺'))}</div>
<details><summary>🗓 سجل الأيام السابقة</summary>${Object.keys(S.wrd||{}).sort().reverse().slice(0,30).map(k=>`<p>${k}: ${ar(S.wrd[k].length)} من ٣</p>`).join('')||'<p>لا يوجد سجل بعد.</p>'}</details>`);
 V.querySelector('.x').txt=txt}
const flip=(o,k,i)=>{S[o]=S[o]||{};const l=S[o][k]||[];S[o][k]=l.includes(i)?l.filter(x=>x!==i):[...l,i];save()};
V.addEventListener('click',e=>{const b=e.target.closest('.x [data-x]');if(!b)return;const a=b.dataset.x,v=+b.dataset.v;
 if(a==='gps')navigator.geolocation.getCurrentPosition(p=>{S.loc=['موقعي الحالي',p.coords.latitude,p.coords.longitude];save();qibla()},()=>alert('تعذر تحديد الموقع (الإذن مرفوض أو غير متاح). يُستخدم موقع المدينة المختارة.'),{timeout:8000});
 else if(a==='cal'){off();window.DeviceOrientationEvent?.requestPermission?.().then(on).catch(()=>{})??on();$('#stat').textContent='حرك الجهاز على شكل رقم 8. إن لم تتحرك البوصلة فالمستشعر غير متاح.'}
 else if(a==='day'){day=add(day,v);track()}else if(a==='pray'){flip('trk',key(day),v);track()}
 else if(a==='ch')read(v);else if(a==='go')read(...b.dataset.v.split(':').map(Number));else if(a==='idx')sirah();else if(a==='favs')favs();else if(a==='resume')read(SB().c,SB().p)
 else if(a==='fav'){const m=SB();m.fav=m.fav.includes(v)?m.fav.filter(x=>x!==v):[...m.fav,v];save();b.textContent=m.fav.includes(v)?'★ في المفضلة':'☆ للمفضلة'}
 else if(a==='size'||a==='lh'){const m=SB(),art=$('#sbk');if(a==='size'){m.size=Math.min(2,Math.max(.9,+(m.size+v*.1).toFixed(2)));art.style.fontSize=m.size+'rem'}else{m.lh=Math.min(3,Math.max(1.6,+(m.lh+v*.2).toFixed(1)));art.style.lineHeight=m.lh}save()}
 else if(a==='done'){flip('wrd',key(new Date),v);wird()}else if(a==='count'){count=Math.min(count+1,v);b.textContent=ar(count)+' / '+ar(v)}
 else if(a==='reset'){count=0;wird()}else if(a==='sura'){off();surah(v)}
 else if(a==='copy')navigator.clipboard.writeText($('.x')?.txt[v]??V.querySelector('.x').txt[v]).then(()=>b.textContent='✓').catch(()=>alert('تعذر النسخ'))});
V.addEventListener('input',e=>{if(e.target.id==='sq'){q=e.target.value;clearTimeout(st);st=setTimeout(()=>{if($('#sl'))$('#sl').innerHTML=results()},250)}});
const menu=[['🕋 اتجاه القبلة',qibla],['🤲 متابعة الصلاة',()=>{day=new Date;track()}],['📚 السيرة النبوية ﷺ',()=>sirah()],['🌿 الورد اليومي',()=>{count=0;wird()}]];
function home(){const g=$('.g');if(!document.querySelector('#banner')||!g||g.querySelector('.nx'))return;off();for(const [t,f] of menu){const b=document.createElement('button');b.className='nx';b.textContent=t;b.onclick=f;g.append(b)}}
new MutationObserver(()=>{if(!$('#dial'))off();home()}).observe(V,{childList:true});home();
document.head.insertAdjacentHTML('beforeend',`<style>
.x{display:grid;gap:12px;text-align:center;animation:xin .45s}.x>h2{justify-self:center;border:2px solid var(--a);border-radius:40px;padding:6px 36px;color:var(--a);background:var(--c);margin:0}
.x button,.x input{border:2px solid var(--a);border-radius:24px;background:var(--c);color:var(--t);padding:8px 16px;font:inherit;cursor:pointer}
.x .box{border:2px solid var(--a);border-radius:18px;padding:12px;background:linear-gradient(var(--c),var(--b));color:var(--t);display:grid;gap:8px;align-content:start;transition:translate .2s,box-shadow .2s;animation:xin .5s both}
.x .box:hover{translate:0 -3px;box-shadow:0 0 14px var(--a)}.x .arch{border-radius:60px 60px 18px 18px}.x .ok{box-shadow:inset 0 0 18px var(--a)}
.x strong{font-size:2.2rem;color:var(--a)}.x h3{color:var(--a);margin:4px}.x progress{display:block!important;width:100%;height:10px;accent-color:var(--a)}.arch span{font-size:2rem}
.x .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}.x .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:10px}.x .cards:has(section){grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.x .two{display:grid;grid-template-columns:1fr 1.4fr;gap:12px;align-items:center}.list,#sl{display:grid;gap:6px;align-self:start}.x details .list{max-height:55vh;overflow:auto;margin-top:8px}.x .page p{text-align:justify;margin:6px 0}.x .page p.bayt{text-align:center}.x .page [data-p]{scroll-margin-top:12px}.x .page{animation:xin .45s}.x .page:hover{translate:none}.x article.box{display:block}#sl{max-height:55vh;overflow:auto}.page{font-size:1.15rem;line-height:2}.x h2,.x h3,.x button{font-family:Tahoma,sans-serif}.x section:first-child .q{font-family:'Amiri Quran',serif}.x .q{font-family:serif;font-size:1.25rem;line-height:2.2;margin:0}
.dial{position:relative;width:min(260px,70vw);aspect-ratio:1;border:6px double var(--a);border-radius:50%;justify-self:center;background:var(--c);box-shadow:0 0 30px var(--a);transition:rotate .25s}
.dial b,.dial i{position:absolute;inset:8px;text-align:center;color:var(--a);font-style:normal}.dial i{inset:32px;font-size:3rem}
@keyframes xin{from{opacity:0;translate:0 12px}}button{transition:scale .12s,filter .2s}button:hover{filter:brightness(1.15)}button:active{scale:.96}
@media(max-width:600px){.x .two{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>`);
})();
