(()=>{
const V={'صلِّ على النبي ﷺ':98}; // 98 = الصوت الاحتياطي لو adhan_zikr_salah.mp3 مش موجود
const player=new Audio();
const say=text=>{
  if(!V[text])return;
  player.src='adhan_zikr_salah.mp3';
  player.play().catch(()=>{player.src=`https://raw.githubusercontent.com/rn0x/Adhkar-json/main/audio/${V[text]}.mp3`;player.play().catch(()=>{})});
};
const pick=()=>Object.keys(V)[0];

// الكمبيوتر
const Old=window.Notification;
if(Old){
  window.Notification=function(title,options){
    if(title==='ذكر'){const t=pick();say(t);return new Old(title,{body:t,silent:true})}
    return new Old(title,options);
  };
}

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
