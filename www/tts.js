(()=>{
const v=document.querySelector('#v');
const plugin=window.Capacitor?.isNativePlatform?.()&&window.Capacitor.Plugins.TextToSpeech;
const online=new Audio();
let active=null,run=0;
window.speechSynthesis?.getVoices(); // تحميل قائمة الأصوات بدري

function reset(){if(active)active.textContent='🔊 استماع';active=null}
function stop(){
  run++;online.pause();
  if(plugin)plugin.stop().catch(()=>{});else window.speechSynthesis?.cancel();
  reset();
}

// صوت من النت (محتاج إنترنت)
const sayOnline=text=>new Promise((ok,no)=>{
  online.src='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q='+encodeURIComponent(text.trim());
  online.onended=ok;online.onerror=no;
  online.play().catch(no);
});

// صوت الجهاز
const sayDevice=text=>{
  if(plugin)return plugin.speak({text,lang:'ar-SA',rate:0.9});
  const voice=window.speechSynthesis?.getVoices().find(x=>x.lang.startsWith('ar'));
  if(!voice)return Promise.reject();
  return new Promise((ok,no)=>{
    const u=new SpeechSynthesisUtterance(text);
    u.voice=voice;u.lang=voice.lang;u.rate=0.9;
    u.onend=ok;u.onerror=no;speechSynthesis.speak(u);
  });
};

async function speak(text,btn){
  if(active===btn)return stop();
  stop();
  const id=++run;
  active=btn;btn.textContent='⏹ إيقاف';
  document.querySelector('#au').pause();
  const parts=text.match(/[\s\S]{1,180}(\s|$)/g)||[text];
  let useOnline=false;
  try{
    for(const p of parts){
      if(id!==run)return;
      if(!p.trim())continue;
      if(!useOnline){
        try{await sayDevice(p);continue}
        catch(e){if(id!==run)return;useOnline=true}
      }
      await sayOnline(p);
    }
  }catch(e){if(id===run)alert('تعذر تشغيل الصوت، تأكد من الإنترنت')}
  if(id===run)reset();
}

function addButtons(){
  if(active&&!active.isConnected)stop();
  v.querySelectorAll('.k').forEach(card=>{
    if(!card.querySelector('small')||card.querySelector('.say'))return;
    const text=[...card.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ');
    const b=document.createElement('button');
    b.className='say';b.textContent='🔊 استماع';b.onclick=()=>speak(text,b);
    card.append(document.createElement('br'),b);
  });
}
new MutationObserver(addButtons).observe(v,{childList:true});
addButtons();
})();
