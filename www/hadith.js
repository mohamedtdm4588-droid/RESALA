// قسم الأحاديث الفاخر: يعرض HADITH كما هي دون أي تعديل على النصوص
(()=>{
const plain=s=>s.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
// تصنيف تقريبي بالكلمات (ليس تصنيفاً علمياً)
const CATS=[['الإيمان','ايمان'],['الصلاة','الصلاه|صلاه|يصلي'],['الأخلاق','خلق|الادب|الحياء|الغضب'],['الصدق','الصدق|صادق|الكذب'],['الرحمة','الرحمه|يرحم|رحيم'],['الصبر','الصبر|يصبر|صابر'],['العلم','العلم|يتعلم|يفقهه'],['المعاملات','البيع|التجاره|الدين|الاجاره|الشركه'],['بر الوالدين','الوالدين|امك|ابويك'],['الأذكار','سبحان|ذكر الله|الدعاء|استغفر']].map(([n,r])=>[n,new RegExp(r)]);
const DATA=HADITH.map(([t,x],i)=>({i,t,x,p:plain(t+' '+x)}));
const F=S.hf=Object.assign({size:22,gap:2,font:'serif',rate:.9,vol:1,voice:'',fav:[],last:-1},S.hf);
let st={q:'',cat:'',fav:false,n:15,open:F.last,read:false},run=0,playing=-1;
const plugin=mobile&&N.TextToSpeech;
const $$=s=>document.querySelector('#hd '+s);
const list=()=>DATA.filter(h=>(!st.q||h.p.includes(plain(st.q)))&&(!st.cat||CATS[st.cat-1][1].test(h.p))&&(!st.fav||F.fav.includes(h.i)));
const full=h=>`${h.x}\n\n${h.t} — صحيح البخاري`;

const card=h=>{const o=st.open===h.i,f=F.fav.includes(h.i);return `<article class="hc${o?' open':''}" data-i="${h.i}">
<button class="hh" data-h="open" aria-expanded="${o}"><i>${(h.i+1).toLocaleString('ar-EG')}</i><b>${h.t}</b>${f?'<span>★</span>':''}</button>
<p class="tx">${h.x}</p>${o?`<div class="meta"><span>📖 صحيح البخاري</span></div>
<div class="pl"><button data-h="play">▶ استماع</button><button data-h="stop">⏹</button><button data-h="again">↻</button><progress max="1" value="0"></progress><small></small></div>
<div class="row"><button data-h="fav">${f?'★ في المفضلة':'☆ أضف للمفضلة'}</button><button data-h="copy">📋 نسخ</button><button data-h="share">📤 مشاركة</button><button data-h="img">🖼 بطاقة</button></div>`:''}</article>`};
function results(){const l=list();$$('#hl').innerHTML=l.slice(0,st.n).map(card).join('')||'<p>لا توجد نتائج. جرّب كلمة أخرى.</p>';
 $$('#more').hidden=l.length<=st.n;$$('#cnt').textContent=l.length.toLocaleString('ar-EG')+' حديث';playing=-1}
function style(){const e=document.querySelector('#hd');e.style.setProperty('--fs',F.size+'px');e.style.setProperty('--lh',F.gap);e.style.setProperty('--ff',F.font);e.classList.toggle('read',st.read)}
const opt=(v,n,c)=>`<option value="${v}" ${String(v)===String(c)?'selected':''}>${n}</option>`;
const range=(k,n,a,b,s)=>`<label>${n}<input type="range" data-hf="${k}" min="${a}" max="${b}" step="${s}" value="${F[k]}"></label>`;
function page(){
 stop();
 const voices=(window.speechSynthesis?.getVoices()||[]).filter(v=>v.lang.startsWith('ar'));
 html(`<div id="hd" class="${S.anim===false?'still':''}"><header><h2>الأحاديث النبوية</h2><p>من صحيح البخاري</p></header>
<div class="bar"><input type="search" id="hq" placeholder="ابحث في الأحاديث" value="${st.q.replace(/"/g,'&quot;')}"><button data-h="onlyfav" aria-pressed="${st.fav}">★ المفضلة</button><button data-h="read">📖 ${st.read?'الوضع العادي':'وضع القراءة'}</button></div>
<div class="cats">${['الكل',...CATS.map(c=>c[0])].map((n,i)=>i&&!DATA.some(h=>CATS[i-1][1].test(h.p))?'':`<button data-cat="${i||''}" aria-pressed="${st.cat==(i||'')}">${n}</button>`).join('')}</div>
<details><summary>الخط والصوت</summary><div class="bar">${range('size','حجم الخط',18,36,2)}${range('gap','تباعد السطور',1.6,2.8,.2)}
<label>الخط<select data-hf="font">${opt('serif','نسخ',F.font)}${opt('Cairo, sans-serif','القاهرة',F.font)}${opt("Tahoma, sans-serif",'تاهوما',F.font)}</select></label>
${plugin?'':`<label>الصوت<select data-hf="voice">${opt('','تلقائي',F.voice)}${voices.map(v=>opt(v.name,v.name,F.voice)).join('')}</select></label>`}
${range('rate','سرعة القراءة',.6,1.4,.1)}${range('vol','مستوى الصوت',0,1,.1)}<button data-h="test">تجربة الصوت</button></div><small>القراءة صوت مولَّد آلياً وليست تسجيلاً بشرياً.</small></details>
<small id="cnt"></small><div id="hl"></div><button id="more" data-h="more">عرض المزيد</button></div>`);
 style();results();
}
// الصوت: يقسّم النص عند علامات الوقف دون تغييره
const chunks=t=>t.match(/[^،.:؛؟]{1,170}(?:[،.:؛؟"\s]+|$)|[\s\S]{1,170}/g)||[t];
function stop(){run++;playing=-1;if(plugin)plugin.stop().catch(()=>{});else window.speechSynthesis?.cancel()}
function say(text){
 if(plugin)return plugin.speak({text,lang:'ar-SA',rate:+F.rate,volume:+F.vol});
 const all=window.speechSynthesis?.getVoices()||[],v=all.find(x=>x.name===F.voice)||all.find(x=>x.lang.startsWith('ar'));
 if(!v)return Promise.reject(Error('novoice'));
 return new Promise((ok,no)=>{const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=+F.rate;u.volume=+F.vol;u.onend=ok;u.onerror=no;speechSynthesis.speak(u)});
}
async function play(text,el){
 stop();const id=run,p=chunks(text);au.pause();
 try{for(let k=0;k<p.length;k++){if(id!==run)return;if(el){el.querySelector('progress').value=k/p.length;el.querySelector('small').textContent=`${k+1} / ${p.length}`}await say(p[k])}
  if(id===run&&el)el.querySelector('progress').value=1}
 catch(e){if(id===run)alert('لا يوجد صوت عربي على الجهاز. أضف صوتاً عربياً من إعدادات النظام (اللغة ثم تحويل النص إلى كلام).')}
}
async function image(h){
 await document.fonts.ready;const c=document.createElement('canvas'),x=c.getContext('2d'),W=1080,css=k=>getComputedStyle(document.body).getPropertyValue(k).trim();
 const font=()=>{x.font='38px serif';x.direction='rtl';x.textAlign='center'};c.width=W;font();
 const lines=[''];for(const w of h.x.split(' ')){const s=(lines.at(-1)+' '+w).trim();x.measureText(s).width>W-160?lines.push(w):lines[lines.length-1]=s}
 c.height=360+lines.length*68;font();x.fillStyle=css('--b');x.fillRect(0,0,W,c.height);x.strokeStyle=css('--a');x.lineWidth=6;x.strokeRect(30,30,W-60,c.height-60);
 x.fillStyle=css('--a');x.font='bold 56px serif';x.fillText('☪ الرسالة',W/2,120);x.font='34px serif';x.fillText(h.t+' — صحيح البخاري',W/2,c.height-80);
 x.fillStyle=css('--t');x.font='38px serif';lines.forEach((l,i)=>x.fillText(l,W/2,220+i*68));
 c.toBlob(async b=>{const file=new File([b],`hadith-${h.i+1}.png`,{type:'image/png'});
  try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')return}
  if(mobile)return alert('مشاركة الصورة غير مدعومة على هذا الجهاز، استخدم زر المشاركة للنص.');
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=file.name;a.click()});
}
const copy=(t,b)=>navigator.clipboard.writeText(t).then(()=>b.textContent='✓ تم النسخ').catch(()=>alert('تعذر النسخ'));
document.addEventListener('click',e=>{const b=e.target.closest('#hd button');if(!b)return;
 if('cat' in b.dataset){st.cat=b.dataset.cat;st.n=15;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));return results()}
 const el=b.closest('.hc'),h=el&&DATA[el.dataset.i],a=b.dataset.h;
 if(a==='open'){stop();st.open=st.open===h.i?-1:h.i;F.last=st.open;save();results();$$(`[data-i="${h.i}"]`)?.scrollIntoView({block:'nearest'})}
 else if(a==='play'||a==='again'){playing=h.i;play(h.x,el);playing=h.i}
 else if(a==='stop')stop();
 else if(a==='fav'){const k=F.fav.indexOf(h.i);k<0?F.fav.push(h.i):F.fav.splice(k,1);save();results()}
 else if(a==='copy')copy(full(h),b);
 else if(a==='share'){navigator.share?navigator.share({text:full(h)}).catch(()=>{}):copy(full(h),b)}
 else if(a==='img')image(h);
 else if(a==='more'){st.n+=15;results()}
 else if(a==='onlyfav'){st.fav=!st.fav;b.setAttribute('aria-pressed',st.fav);results()}
 else if(a==='read'){st.read=!st.read;style();b.textContent='📖 '+(st.read?'الوضع العادي':'وضع القراءة')}
 else if(a==='test')play('الحمد لله رب العالمين');
});
document.addEventListener('input',e=>{if(e.target.id==='hq'){st.q=e.target.value;st.n=15;results();return}
 const k=e.target.closest('#hd [data-hf]');if(k){F[k.dataset.hf]=k.value;save();style()}});
const old=go;window.go=p=>{stop();return p==='had'?page():old(p)};
new MutationObserver(()=>{if(!document.querySelector('#hd'))stop()}).observe(document.querySelector('#v'),{childList:true});
document.head.insertAdjacentHTML('beforeend',`<style>
#hd{display:grid;gap:12px;animation:hin .6s}#hd header{text-align:center;justify-self:center;border:2px solid var(--a);border-radius:40px 10px;padding:4px 44px;box-shadow:inset 0 0 0 4px var(--c),inset 0 0 0 5px var(--a),0 0 24px #0006}#hd h2{color:var(--a);margin:8px;font-size:2rem}#hd header p{margin:0 0 8px}
#hd button,#hd input[type=search],#hd select{border:1px solid var(--a);border-radius:24px;background:var(--c);color:var(--t);padding:8px 16px;font:inherit;cursor:pointer;transition:box-shadow .2s,scale .1s,background .4s}
#hd button:hover{box-shadow:0 0 12px var(--a)}#hd button:active{scale:.96}#hd [aria-pressed=true]{background:var(--a);color:var(--b)}
#hd .bar,#hd .cats,#hd .row,#hd .pl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#hq{flex:1;min-width:180px;cursor:text}#hd label{display:grid;font-size:.85rem}
#hl{display:grid;gap:10px}.hc{border:1px solid var(--a);border-radius:20px;padding:8px 14px;background:linear-gradient(160deg,var(--c),var(--b));box-shadow:0 6px 18px #0005;animation:hin .4s both;content-visibility:auto;contain-intrinsic-size:auto 130px;transition:background .5s}
.hc:hover{box-shadow:0 0 16px color-mix(in srgb,var(--a) 55%,transparent)}.hc.open{border-width:2px;content-visibility:visible}
#hd .hh{display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;box-shadow:none;text-align:start}.hh i{font-style:normal;border:2px solid var(--a);color:var(--a);border-radius:12px;padding:0 12px;font-weight:700}.hh b{flex:1;color:var(--a)}.hh span{color:var(--a)}
.tx{font-family:var(--ff);font-size:var(--fs);line-height:var(--lh);margin:8px;color:var(--t);white-space:pre-line;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.open .tx{display:block}
.meta{border-block:1px solid var(--a);padding:6px;margin-bottom:8px;color:var(--a)}.pl{margin-bottom:8px}.pl progress{display:block!important;flex:1;height:8px;accent-color:var(--a)}
#hd.read{animation:none}#hd.read .hc{animation:none;box-shadow:none;background:var(--b)}#hd.read .cats,#hd.read header{display:none}#hd.read .tx{font-size:calc(var(--fs) + 4px);line-height:calc(var(--lh) + .3)}
@keyframes hin{from{opacity:0;translate:0 12px}}#hd.still,#hd.still *,.away #hd *{animation:none!important}@media(prefers-reduced-motion:reduce){#hd,#hd *{animation:none!important;transition:none!important}}
</style>`);
})();
