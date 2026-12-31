// إحصائيات اختيارية مجهولة (منفصلة عن القرآن والأذان). لا أسماء ولا محتوى
(()=>{
const day=new Date().toISOString().slice(0,10);
const T=S.tel||(S.tel={ok:null,id:''});
if(T.v!==2){T.v=2;if(T.ok)T.ok=null} // نطلب الموافقة من جديد لأن نص الخطأ صار يُرسل
if(T.day!==day)Object.assign(T,{day,opens:0,err:0,f:{}});
T.opens++;save();
const mobile=!!window.Capacitor?.isNativePlatform?.();
const send=()=>{if(T.ok!==true||typeof SB_URL==='undefined'||!SB_URL)return;
  if(!T.id){T.id=crypto.randomUUID();save()}
  fetch(`${SB_URL}/rest/v1/rpc/m_ping`,{method:'POST',keepalive:true,headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({d:T.id,plat:mobile?'mobile':window.desk?'desktop':'web',sys:mobile?'Android':/Windows/.test(navigator.userAgent)?'Windows':'other',ver:CFG.version,th:S.th,o:T.opens,err:T.err,feat:T.f})}).catch(()=>{})};
const seen=new Set();
function report(msg,src,line){T.err++;save();const k=msg+src+line;
  if(T.ok!==true||seen.has(k)||seen.size>=10||typeof SB_URL==='undefined')return;seen.add(k);
  fetch(`${SB_URL}/rest/v1/rpc/m_log_error`,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({ver:CFG.version,plat:mobile?'mobile':'desktop',msg:String(msg).slice(0,200),src:String(src||'').split('/').pop().slice(0,60),line:line||0})}).catch(()=>{})}
addEventListener('error',e=>report(e.message,e.filename,e.lineno));
addEventListener('unhandledrejection',e=>report('Promise: '+(e.reason?.message||e.reason),'',0));
const oldGo=go;
go=p=>{oldGo(p);T.f[p]=(T.f[p]||0)+1;save();
  if(p==='home'&&T.ok===null)ask();
  if(p==='set')document.querySelector('#v').insertAdjacentHTML('beforeend',`<div class="k"><label><input type="checkbox" id="tel" ${T.ok?'checked':''}> إرسال إحصائيات استخدام مجهولة لتحسين البرنامج</label></div>`)};
function ask(){if(document.querySelector('#telask'))return;
  document.querySelector('#v').insertAdjacentHTML('afterbegin','<div class="k" id="telask">هل توافق على إرسال إحصائيات مجهولة (نوع الجهاز، الإصدار، الثيم، الأقسام المفتوحة، الأخطاء ونصها التقني)؟ لا نجمع أسماء ولا محتوى. <button data-tel="1">أوافق</button> <button data-tel="0">لا</button></div>')}
document.addEventListener('click',e=>{const v=e.target.dataset?.tel;if(v===undefined)return;T.ok=v==='1';save();document.querySelector('#telask')?.remove();send()});
document.addEventListener('change',e=>{if(e.target.id==='tel'){T.ok=e.target.checked;save();send()}});
if(T.ok===null&&document.querySelector('#banner'))ask();
send();setInterval(send,600000);
})();
