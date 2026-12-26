(()=>{
const V={'سبحان الله وبحمده':91,'لا إله إلا الله':245,'الله أكبر':241,'أستغفر الله وأتوب إليه':96,'اللهم صل وسلم على نبينا محمد':98};
const player=new Audio();
const say=text=>{
  if(!V[text])return;
  player.src=`https://raw.githubusercontent.com/rn0x/Adhkar-json/main/audio/${V[text]}.mp3`;
  player.play().catch(()=>{});
};
const pick=()=>Object.keys(V)[Math.random()*5|0];

// الكمبيوتر
const Old=window.Notification;
if(Old){
  window.Notification=function(title,options){
    if(title==='ذكر'){const t=pick();say(t);return new Old(title,{body:t,silent:true})}
    return new Old(title,options);
  };
}

// الأندرويد والتطبيق مفتوح
window.Capacitor?.Plugins?.LocalNotifications?.addListener('localNotificationReceived',n=>{
  if(n.title==='ذكر')say(n.body);
});

// زر التجربة في الإعدادات
const v=document.querySelector('#v');
new MutationObserver(()=>{
  if(v.querySelector('input[type=number]')&&!v.querySelector('#try')){
    const b=document.createElement('button');
    b.id='try';b.textContent='🔊 تجربة صوت الذكر';b.onclick=()=>say(pick());
    v.append(b);
  }
}).observe(v,{childList:true});
})();
