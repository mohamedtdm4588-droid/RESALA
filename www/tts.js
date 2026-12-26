(()=>{
const v=document.querySelector('#v');
const plugin=window.Capacitor?.isNativePlatform?.()&&window.Capacitor.Plugins.TextToSpeech;
let active=null,run=0;

function reset(){if(active)active.textContent='🔊 استماع';active=null}
function stop(){run++;plugin?plugin.stop():speechSynthesis.cancel();reset()}

async function speak(text,btn){
  if(active===btn)return stop();
  stop();
  const id=++run;
  active=btn;btn.textContent='⏹ إيقاف';
  document.querySelector('#au').pause();
  const parts=text.match(/[\s\S]{1,180}(\s|$)/g)||[text];
  try{
    for(const p of parts){
      if(id!==run)return;
      if(plugin)await plugin.speak({text:p,lang:'ar-SA',rate:0.9});
      else await new Promise((ok,no)=>{
        const u=new SpeechSynthesisUtterance(p);
        const voice=speechSynthesis.getVoices().find(x=>x.lang.startsWith('ar'));
        if(!voice)return no();
        u.voice=voice;u.lang=voice.lang;u.rate=0.9;
        u.onend=ok;u.onerror=no;speechSynthesis.speak(u);
      });
    }
  }catch(e){if(id===run)alert('مفيش صوت عربي متثبت على الجهاز')}
  if(id===run)reset();
}

function addButtons(){
  if(active&&!active.isConnected)stop();
  v.querySelectorAll('.k').forEach(card=>{
    const source=card.querySelector('small');
    if(!source||card.querySelector('.say'))return;
    const text=[...card.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ');
    const b=document.createElement('button');
    b.className='say';b.textContent='🔊 استماع';b.onclick=()=>speak(text,b);
    card.append(document.createElement('br'),b);
  });
}
new MutationObserver(addButtons).observe(v,{childList:true});
addButtons();
})();
