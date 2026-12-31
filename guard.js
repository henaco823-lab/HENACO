const panel=$('guard'), warn=$('danger'), timeInputs=[...panel.querySelectorAll('.timer43 input')];
let audio43,siren,failed=false;
function sw43(id,on){$(id).classList.toggle('on',on);$(id).setAttribute('aria-checked',!!on)}
function duration43(){return timeInputs.reduce((v,i)=>v*60+Number(i.value),0)}
function prefs43(){
 if(!dev())return;
 dev().quietOverride=$('quiet').classList.contains('on');
 dev().interval43=duration43();save()
}
function sound43(){
 try{audio43??=new AudioContext();audio43.resume()}catch{}
}
function beep43(){
 if(!audio43)return;
 let o=audio43.createOscillator(),g=audio43.createGain(),a=audio43.currentTime;
 o.connect(g).connect(audio43.destination);o.frequency.value=880;o.frequency.linearRampToValueAtTime(560,a+.45);
 g.gain.value=.18*level58();g.gain.linearRampToValueAtTime(0,a+.55);o.start();o.stop(a+.56)
}
let danger59="",seq59=0;
let busy50=false,watch50=false,last50=0
function log43(s){$('history43').textContent=s}
async function continue57(){
 try{await nativeCall('watchContinue',{number:danger59});await refresh50()}catch{toast('ادامهٔ پایش تأیید نشد',true)}
}
async function stop43(){
 const target=warn.open?danger59:dev()?.alarmSim
 if(!confirm('پایش و ارسال دوره‌ای همین دزدگیر متوقف شود؟'))return
 try{await nativeCall('watchStop',{number:target});await refresh50()}catch{toast('توقف تأیید نشد؛ وضعیت پایش را بررسی کنید',true)}
}
async function alerts50(action='status'){
 const d=dev()
 $('exceptions50').hidden=(!d||d.quietOverride===false)
 if((!d||d.quietOverride===false))return
 $('number50').textContent=d.alarmSim
 try{
  const v=await nativeCall('deviceAlerts',{number:d.alarmSim,action})
  if(d!==dev())return
  $('policy50').textContent=(!v.audible?'صدای اعلان یا مجوز آن غیرفعال است':v.volume===0?'صدای پایه صفر است؛ تست صدا را بزنید':'صدای اعلان فعال است')+' • '+(v.bypass?'عبور از مزاحم نشوید مجاز است':v.modern?'عبور از مزاحم نشوید تأیید نشده':'عبور از مزاحم نشوید به تنظیمات گوشی بستگی دارد')
 }catch{$('policy50').textContent='تنظیمات را از بخش اعلان‌های HENACO در گوشی بررسی کنید.'}
}
function toggleQuiet50(){
 sw43('quiet',!$('quiet').classList.contains('on'));prefs43();note58($('quiet'));alerts50('apply')
}
function sync43(){
 $('dog').disabled=isAndroidNative
 watch50=false;failed=false;last50=-1
 $('stats43').textContent=dev()?.stats56||'' 
 sw43('quiet',!!dev()&&dev().quietOverride!==false)
 let v=dev()?.interval43??300
 timeInputs.forEach((i,k)=>i.value=String(Math.floor(v/[3600,60,1][k])%(k?60:100)).padStart(2,'0'))
 alerts50();refresh50()
}
async function refresh50(){
 if(!isAndroidNative||document.hidden)return
 try{
  const number=dev()?.alarmSim,seq=++seq59
  const r=await nativeCall('watchStatus',{number})
  if(seq!==seq59||number!==dev()?.alarmSim)return
  danger59=r.danger||''
  document.body.toggleAttribute('data-loss513',!!danger59)
  $('exact59').style.display=r.exact?'none':'block'
  $('monitors59').textContent=(r.items||[]).map(x=>x.name+' • '+(x.failed?'قطع ارتباط':x.remaining+' ثانیه')+(x.submitted?'\nآخرین درخواست به سیم‌کارت '+new Date(x.submitted).toLocaleTimeString('fa-IR')+' • '+(x.locked?'قفل':'باز')+' • تأخیر '+Math.floor(x.late/1000)+' ثانیه':'')).join('\n')
  $('dog').disabled=busy50
  watch50=r.active||r.starting||!!r.pending;failed=r.active&&r.failed
  timeInputs.forEach(x=>x.disabled=watch50||busy50)
  sw43('dog',watch50)
  $('clock43').textContent=r.pending?'بازیابی در انتظار مجوز اجرا':r.starting?'در حال شروع':!r.active?(r.error||'خاموش'):failed?'ارتباط برقرار نیست':(r.attempts?'انتظار پاسخ • تلاش '+r.attempts+' از ۵':'پایش فعال • تا بررسی بعدی')+' · '+r.remaining+' ثانیه'
  document.querySelectorAll('.count52').forEach(el=>{
   el.hidden=!watch50
   const n=Math.max(0,Number(r.remaining)||0)
   el.textContent=r.pending?'پایش در انتظار بازیابی':failed?'⚠ قطع ارتباط':r.starting?'آغاز پایش…':(r.attempts?'انتظار پاسخ • ':'پایش • ')+[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':')
  })
  $('power50').hidden=!r.restricted
  if(r.last!==last50){last50=r.last;log43(r.last?new Date(r.last).toLocaleTimeString('fa-IR')+'  '+r.event:'')}
  if(danger59){$('title512').textContent=r.prompt||'هشدار قطع ارتباط';$('reason50').textContent=r.warning+' • ادامهٔ پایش با بررسی مجدد پس از ۵ دقیقه';if(!warn.open)warn.showModal()}
  else if(warn.open)warn.close()
 }catch{$('clock43').textContent='وضعیت پایش نامشخص است'}
}
async function copyTone50(file,method="watchFile"){
 const size=65536
 for(let i=0;i<file.size;i+=size){
  const bytes=new Uint8Array(await file.slice(i,i+size).arrayBuffer())
  let str=''
  for(let j=0;j<bytes.length;j+=4096)str+=String.fromCharCode(...bytes.subarray(j,j+4096))
  await nativeCall(method,{title:file.name,number:dev()?.alarmSim,first:i===0,last:i+size>=file.size,chunk:btoa(str)})
 }
}
async function start43(){
 if(busy50)return
 if(failed){if(!warn.open)warn.showModal();return}
 if(watch50)return stop43()
 if(!dev()?.alarmSim)return toast('ابتدا شماره دزدگیر را ثبت کنید')
 if(duration43()<60)return toast('حداقل فاصله یک دقیقه است',true)
 if(!unlocked49||S.comm!=='sms'||!S.smsDirect)return toast('ارسال مستقیم پیامک را فعال کنید',true)
 const conf={number:dev().alarmSim,pass:dev().smsPass,slot:S.simSlot,seconds:duration43(),sound:tone48.kind}
 if(!confirm('فرمان CHECKING به '+conf.number+' هر '+conf.seconds+' ثانیه، حتی هنگام قفل گوشی، و در نبود پاسخ تا ۴ بار دیگر ارسال می‌شود. پیامک هزینه دارد و پایش پس از روشن‌شدن گوشی هم ادامه دارد. هنگام خطر صدای Alarm موقتاً طبق تنظیم برنامه تغییر می‌کند و روی زنگ‌های هم‌زمان اثر دارد. پس از پنجمین درخواست بی‌پاسخ، بیدارباش اندروید برای هشدار قطع ارتباط تنظیم می‌شود و ممکن است علامت ساعت نمایش داده شود. شروع شود؟'))return
 busy50=true;$('dog').disabled=true
 try{
  stop48();prefs43()
  const readiness=await nativeCall('watchStatus',{number:conf.number})
  if(!readiness.exact||readiness.restricted){
   const key=!readiness.exact?'exact59':'powerSettings'
   if(confirm((!readiness.exact?'مجوز زمان‌بندی دقیق را فعال کنید.':'مصرف باتری HENACO را روی «بدون محدودیت» بگذارید.')+' در غیر این صورت پایش هنگام قفل ممکن است با تأخیر اجرا شود. برای تنظیم و سپس شروع دستی دوباره، تأیید را بزنید. با لغو، پایش شروع نمی‌شود.')){
    await nativeCall(key)
   }
   return
  }
  let p=await nativeCall('permissions')
  if(!p.sms_send||!p.sim||!p.receive||!p.alerts)p=await nativeCall('requestPermissions',{key:'messages'})
  if(!p.sms_send||!p.sim||!p.receive||!p.alerts)return toast('مجوز پیامک، تلفن و اعلان لازم است',true)
  if(conf.sound==='file'){ $('clock43').textContent='آماده‌سازی صدای هشدار…';await copyTone50(tone48.file) }
  for(let n=0;n<25&&(document.hidden||!document.hasFocus());n++)await new Promise(r=>setTimeout(r,80))
  if(document.hidden)return toast('برای شروع، برنامه را باز نگه دارید',true)
  if(conf.number!==dev()?.alarmSim||conf.slot!==S.simSlot||conf.pass!==dev().smsPass||conf.seconds!==duration43())throw Error()
  await nativeCall('watchStart',conf)
 }catch(e){toast(({WATCH_CONFIG:'رمز ۸ رقمی و شماره دستگاه را بررسی کنید',WATCH_BUSY:'به برنامه برگردید و دوباره شروع را بزنید',LOCKED:'ابتدا رمز ورود برنامه را وارد کنید'})[e.code]||nativeError(e),true)}
 finally{busy50=false;$('dog').disabled=false;refresh50()}
}
function receive43(sender,msg,when,routine){
 const source=incoming46(sender,msg,when,routine)
 if(source)ping513()
 if(!source||! /\bACK\b/i.test(msg))return
 msg=digits46(msg)
 refresh50()
 let field=k=>msg.match(new RegExp('\\b(?:'+k+')\\s*[:=]\\s*([^,;\\s#]+)','i'))?.[1]||'—'
 let gsm=Number(field('GSM')),state=k=>({ON:'وصل',OFF:'قطع','1':'وصل','0':'قطع'}[field(k).toUpperCase()]||field(k))
 if(['GSM','AC|220V','MODE','REL1|R1|RELAY1'].every(k=>field(k)==='—'))return
 source.stats56='آخرین پاسخ • آنتن '+(Number.isInteger(gsm)&&gsm>=1&&gsm<=30?gsm+'/30':'—')+' | برق ۲۲۰ '+state('AC|220V')+' | حالت '+field('MODE')+(field('REL1|R1|RELAY1')==='—'?'':' | رله ۱ '+state('REL1|R1|RELAY1'))+' • '+new Date(when||Date.now()).toLocaleString('fa-IR')
 if(source===dev())$('stats43').textContent=source.stats56
 save()

}
timeInputs.forEach((i,k)=>{
 i.type='text';i.maxLength=2;i.inputMode='numeric'
 i.onfocus=()=>i.select()
 i.oninput=()=>{i.value=digits46(i.value).replace(/[^0-9]/g,'').slice(0,2);if(k&&+i.value>59)i.value='59'}
 i.onblur=()=>{i.oninput();i.value=i.value.padStart(2,'0');prefs43()}
})
warn.oncancel=e=>e.preventDefault()
setInterval(()=>{if(!document.hidden&&(unlocked49||$('scr-lock').classList.contains('active')))refresh50()},1000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh50();alerts50()}})
window.addEventListener('focus',()=>{refresh50();alerts50()})
const icons43=[
'<path d="M6 11V8a6 6 0 0 1 12 0v3"/><rect x="3" y="10" width="18" height="13" rx="3" fill="currentColor" stroke="none"/><path stroke="#451622" d="M12 15v3"/>',
'<path d="M6 11V8a6 6 0 0 1 12 0"/><rect x="4" y="11" width="16" height="11" rx="2"/><path d="M12 15v3"/>',
'<path fill="currentColor" stroke="none" d="M2 9h4l8 8v4l-8-6H2zM9 6l5-4v9z"/><path d="M2 2l20 20M18 5q4 3 3 9M17 9l1 2"/>',
'<path fill="currentColor" d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4z"/><path d="M11 21h2M2 10q0-4 3-6M22 10q0-4-3-6"/>']
document.querySelectorAll('#scr-user .tiles .tile .tic').forEach((el,i)=>{
 if(!icons43[i])return
 el.innerHTML='<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons43[i]+'</svg>'
 const label=el.parentNode.lastElementChild;label.dataset.fa=label.textContent=['فعال','غیر فعال','بیصدا','پیجر'][i];el.after(label)
})
function jump43(id){openSettings();$(id).open=true;requestAnimationFrame(()=>$(id).scrollIntoView())}
sync43()

document.querySelectorAll('.remote-photo-wrap').forEach(remote=>{
 const details=remote.closest('details'), summary=details.querySelector('summary'), cover=remote.querySelector('.cover42'), lamp=remote.querySelector('.lamp')
 const keys=remote.querySelectorAll('.hotkey')
 let opening,closing
 function move(open){
  clearTimeout(opening)
  remote.classList.toggle('uncovered',open)
  cover.setAttribute('aria-expanded',String(open))
  cover.setAttribute('aria-label',open?'بستن قاب ریموت':'باز کردن قاب ریموت')
  keys.forEach(key=>key.disabled=!open)
  clearTimeout(lamp.timer)
  lamp.classList.toggle('on',open)
  if(open)lamp.timer=setTimeout(()=>lamp.classList.remove('on'),1900)
 }
 function reset(){
  clearTimeout(closing);closing=null;move(false)
  if(details.open)opening=setTimeout(()=>move(true),300)
 }
 cover.onclick=()=>{clearTimeout(closing);closing=null;move(!remote.classList.contains('uncovered'))}
 summary.addEventListener('click',event=>{
  if(!details.open)return
  event.preventDefault()
  if(closing){clearTimeout(closing);closing=null;move(true);return}
  const up=remote.classList.contains('uncovered')
  move(false)
  if(!up||matchMedia('(prefers-reduced-motion: reduce)').matches){details.open=false;return}
  closing=setTimeout(()=>{closing=null;details.open=false},840)
 })
 details.addEventListener('toggle',reset)
 reset()
})
renderModeHint()
window.watchUiReady=true
function reveal51(id,b){
 const field=$(id)
 field.type=field.type==='password'?'text':'password'
 b.textContent=field.type==='password'?'نمایش':'پنهان'
}
function viewport51(){
 const v=window.visualViewport
 document.documentElement.style.setProperty('--noticeY',((v?.offsetTop||0)+(v?.height||innerHeight)*.71)+'px')
}
let move51
function lift51(){
 viewport51()
 clearTimeout(move51)
 const field=document.activeElement
 const active=field?.matches('textarea,input:not([type=checkbox]):not([type=radio]),[contenteditable=true]')
 document.body.classList.toggle('edit51',!!active)
 if(!active)return
 move51=setTimeout(()=>{
  if(document.activeElement!==field)return
  const v=window.visualViewport,r=field.getBoundingClientRect(),h=v?.height||innerHeight,y=v?.offsetTop||0
  if(r.top<y+32||r.bottom>y+h*.76)field.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})
 },95)
}
document.addEventListener('focusin',lift51)
document.addEventListener('focusout',()=>setTimeout(lift51,50))
window.addEventListener('resize',lift51)
window.visualViewport?.addEventListener('resize',lift51)
window.visualViewport?.addEventListener('scroll',viewport51)
viewport51()

function pulse52(){
 const tile=document.querySelector('#scr-user .tile.armed')
 if(tile){tile.classList.remove('lit52');void tile.offsetWidth;tile.classList.add('lit52')}
}
function mask52(){
 document.querySelectorAll('.secret51 input').forEach(f=>{f.type='password';f.nextElementSibling.textContent='نمایش'})
 $('eye52').classList.remove('seen');renderPin()
}
for(const id of ['setSmsPass','ndPass','pinCurrent','pinNew','pinRepeat','backupKey']){
 const f=$(id);if(!f)continue
 const box=document.createElement('div'),b=document.createElement('button')
 box.className='secret51';f.type='password';f.before(box);box.append(f,b)
 b.type='button';b.textContent='نمایش';b.onclick=()=>reveal51(id,b)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)mask52()})
$('mute52').append(document.querySelector('#tileSilent svg').cloneNode(true))
async function speaker52(on){
 const btns=$('speaker52').querySelectorAll('button')
 btns.forEach(b=>b.disabled=true)
 try{const sent=await sendCmd(on?'SP_ON':'SP_OFF',on?'اسپیکر فعال':'اسپیکر غیرفعال')?.done
 $('speakerResult').textContent=sent?'درخواست '+(on?'فعال‌سازی':'قطع صدا')+' ارسال شد':'ارسال تأیید نشد'}
 finally{btns.forEach(b=>b.disabled=false)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(b)b.animate([{scale:'1'},{scale:'.93',filter:'brightness(1.45)'},{scale:'1'}],{duration:240})
},true)
async function tone55(action){
 if(!isAndroidNative)return
 try{
  if(action){await nativeCall(action);if(action!=='msgStop')note58($('title55'))}
  $('title55').textContent=(await nativeCall('msgInfo')).title
 }catch(e){if(e.code!=='CANCELLED')toast('انتخاب صدا انجام نشد',true)}
}
$('file55').onchange=async e=>{
 const f=e.target.files[0];e.target.value=''
 if(!f)return
 if(!f.size||f.size>52428800)return toast('فایل صوتی تا ۵۰ مگابایت انتخاب کنید',true)
 try{
  $('title55').textContent='در حال آماده‌سازی…'
  await copyTone50(f,'msgFile');await tone55()
 }catch{await tone55();toast('ذخیرهٔ صدا انجام نشد',true)}
}
tone55()
const changed58=new Set()
function level58(){return Number($('volume58').value)/100}
function paint58(){ $('vol58').textContent=Number($('volume58').value).toLocaleString('fa-IR')+'٪' }
if(isAndroidNative)nativeCall('volume58').then(v=>{if(v.level)$('volume58').value=v.level;paint58()}).catch(()=>{})
$('volume58').oninput=paint58
$('volume58').onchange=()=>nativeCall('volume58',{level:Number($('volume58').value)}).catch(()=>toast('ذخیرهٔ بلندی صدا انجام نشد',true))
function note58(el){const box=el.closest('details');if(box)changed58.add(box)}
function saved58(box){
 if(!changed58.delete(box))return
 if(document.hidden){sessionStorage.setItem('saved58','1');return}
 toast('تنظیمات به‌صورت خودکار ذخیره شد ✓')
}
function close58(){
 trip510=null
 if(document.activeElement?.closest?.('details'))document.activeElement.blur()
 flush55()
 document.querySelectorAll('details[open]').forEach(x=>{x.open=false;saved58(x)})
}
window.addEventListener('pagehide',suspend510)
window.addEventListener('pageshow',()=>trip510?resume510():close58())
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)suspend510();else resume510()
 if(!document.hidden&&sessionStorage.getItem('saved58')){sessionStorage.removeItem('saved58');toast('تنظیمات به‌صورت خودکار ذخیره شد ✓')}
})
const dirty55=new Map()
function flush55(){
 if(!dirty55.size)return
 let invalid=false
 for(const [el,d] of dirty55){
  if(!d||!S.devices.includes(d))continue
  const k=el.id,v=el.value.trim()
  const inst={setModel:'model',setInstallerName:'name',setInstallerPhone:'phone',setInstallAddress:'address',setInstallNote:'note'}
  if(['newUserName','newUserPhone','ndName','ndPhone','ndOperator'].includes(k)){d.drafts55??={};d.drafts55[k]=v}
  else if(k==='setDeviceName'&&v)d.name=v
  else if(k==='setOperator')d.operator=v
  else if(k==='ownerEmail'){if(el.validity.valid)d.email=v;else invalid=true}
  else if(k==='setAlarmSim'){
   const n=phone46(v)
   if(n&&!S.devices.some(x=>x!==d&&phone46(x.alarmSim)===n)){
    if(n!==d.alarmSim){delete d.report55;delete d.stats56}
    d.alarmSim=n;el.value=n
   }else invalid=true
  }else if(k==='setSmsPass'){
   if(/^[0-9]{8}$/.test(digits46(v)))d.smsPass=el.value=digits46(v);else invalid=true
  }else if(/^zn\d+$/.test(k)){d.zoneNames??=[];d.zoneNames[+k.slice(2)]=v}
  else if(/^own\d+$/.test(k)&&v){d.owners[+k.slice(3)]=v}
  else if(inst[k]){
   S.installer.edited=true;S.installer[inst[k]]=v
   S.installer.info=[S.installer.address,S.installer.note].filter(Boolean).join(' ')
  }else if(k==='aboutText')S.aboutText=v
  else if(k==='instDeviceId'&&v){d.id=S.installer.deviceId=v}
 }
 dirty55.clear()
 if(!save())return
 if(invalid)changed58.clear()
 if(invalid)toast('شماره، ایمیل یا رمز نامعتبر ذخیره نشد',true)
}
for(const type of ['input','change'])document.addEventListener(type,e=>{
 const el=e.target
 if(!el.closest?.('details')||!el.matches('input,textarea,select'))return
 if(/^(newUserName|newUserPhone|ndName|ndPhone|ndOperator|setDeviceName|setAlarmSim|setSmsPass|setOperator|ownerEmail|zn\d+|own\d+|setModel|setInstallerName|setInstallerPhone|setInstallAddress|setInstallNote|aboutText|instDeviceId)$/.test(el.id))dirty55.set(el,dev())
 if(dirty55.has(el)||el.matches('#volume58,.timer43 input,.ch42 input,#accTitle'))note58(el)
 if(type==='change')flush55()
},true)
document.addEventListener('toggle',e=>{if(e.target.matches('details:not([open])')){flush55();saved58(e.target)}},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(timeInputs.includes(document.activeElement))document.activeElement.blur();flush55()}})
window.addEventListener('pagehide',flush55)

async function saveGuide56(){
 try{await nativeCall('guideSave');toast('فایل راهنما ذخیره شد')}
 catch(e){if(e.code!=='CANCELLED')toast('ذخیرهٔ فایل انجام نشد',true)}
}
let sending56=false
async function guide56(root){
 const button=root.querySelector('.send56'),d=dev(),owner=phone46(d?.master||d?.userMobile)
 button.disabled=true;root.querySelector('.result56').textContent=''
 try{
  const v=await nativeCall('guideInfo')
  root.querySelector('pre').textContent=v.text
  root.querySelector('.sms56').textContent=v.sms
  const allowed=unlocked49&&owner&&!S.devices.some(x=>phone46(x.alarmSim)===owner)
  root.querySelector('.who56').textContent=allowed?'مدیر اصلی • '+owner+' | سیم '+S.simSlot+' | حدود '+v.parts+' قسمت پیامک':'برای ارسال، وارد برنامه شوید. شمارهٔ مدیر اصلی باید با شمارهٔ دزدگیر متفاوت باشد.'
  button.disabled=!allowed||sending56
 }catch{root.querySelector('.result56').textContent='راهنمای پیامکی در نسخهٔ اندروید در دسترس است.'}
}
async function sendGuide56(button){
 if(!unlocked49||sending56||button.disabled)return
 const d=dev(),out=button.closest('details').querySelector('.result56')
 sending56=true;button.disabled=true;out.textContent='در انتظار تأیید…'
 try{
  const v=await nativeCall('guideSend',{number:phone46(d.master||d.userMobile),panel:phone46(d.alarmSim),slot:S.simSlot})
  out.textContent='ارسال از گوشی در '+v.parts+' قسمت انجام شد. تحویل به مدیر هنوز تأیید نشده است.'
 }catch(e){out.textContent=e.code==='CANCELLED'?'ارسال لغو شد':e.code==='SMS_FAILED'||e.code==='SMS_TIMEOUT'?'ارسال کامل تأیید نشد. پیش از تلاش دوباره، پیام‌های مدیر را بررسی کنید.':nativeError(e)}
 finally{sending56=false;button.disabled=false}
}

var trip510=null,interaction510=0
function tripStart510(method,args){
 if(!['settings','powerSettings','fullSettings','policySettings','exact59','requestPermissions','pickTone','msgPick'].includes(method)
   && !(method==='deviceAlerts'&&['settings','policy'].includes(args.action)))return
 flush55()
 const t=trip510={y:scrollY,screen:document.querySelector('.screen.active')}
 setTimeout(()=>{if(trip510===t&&!document.hidden&&document.hasFocus())resume510()},1500)
}
function suspend510(){
 if(!trip510)return close58()
 if(document.activeElement?.closest?.('details'))document.activeElement.blur()
 flush55()
}
function resume510(){
 const t=trip510
 if(!t||document.hidden)return
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(t!==trip510||document.hidden)return
  if(t.screen?.classList.contains('active'))scrollTo({top:t.y,behavior:'instant'})
  if(document.hasFocus())trip510=null
 }))
}
window.addEventListener('focus',resume510)
for(const name of ['pointerdown','keydown','wheel'])document.addEventListener(name,()=>{
 interaction510++
 if(!document.hidden)trip510=null
},true)
function peers510(box){
 const root=box.closest('.screen')||document
 const others=[...root.querySelectorAll('details[open]')].filter(x=>!x.contains(box)&&!box.contains(x))
 if(!others.length)return
 if(others.some(x=>x.contains(document.activeElement)))document.activeElement.blur()
 flush55()
 for(const x of others){x.open=false;saved58(x)}
}
document.addEventListener('click',e=>{
 const summary=e.target.closest('summary'),box=summary?.parentElement
 if(!box?.matches('details:not([open])'))return
 peers510(box)
 requestAnimationFrame(()=>{
  if(box.open&&summary.getBoundingClientRect().top<10)summary.scrollIntoView({block:'start'})
 })
},true)
document.addEventListener('toggle',e=>{
 const box=e.target
 if(!box.matches('details'))return
 if(box.open)peers510(box)
 else box.querySelectorAll('details[open]').forEach(x=>x.open=false)
},true)
function controls510(){
 const token=interaction510
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(token!==interaction510||!$('scr-user').classList.contains('active')||document.querySelector('#scr-user details[open]'))return
  const rect=$('tileLock').closest('.tiles').getBoundingClientRect()
  const h=$('bottomNav').getBoundingClientRect().top||innerHeight
  scrollTo({top:Math.max(0,scrollY+rect.top-Math.max(8,(h-rect.height)/2)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }))
}

function live513(){
 const el=document.createElement('span')
 el.className='live513'
 el.setAttribute('aria-hidden','true')
 el.innerHTML='<svg viewBox="0 0 100 100"><path d="M50 8L85 22V48Q84 76 50 92Q16 76 15 48V22Z" fill="#040f24" stroke="#c9e1ff" stroke-width="3"/><g class="lid"><path d="M5 46Q50 -3 95 46Q50 95 5 46Z" fill="#061929" stroke="currentColor" stroke-width="4"/><g class="iris"><circle cx="50" cy="46" r="19" fill="#031027" stroke="currentColor" stroke-width="3"/><path d="M42 35V57M58 35V57M42 46H58" stroke="white" stroke-width="5"/></g></g><path d="M35 74L50 82L65 74" fill="none" stroke="currentColor" stroke-width="3"/></svg>'
 return el
}
document.querySelectorAll('.shield-badge>svg,.brand42').forEach(x=>x.replaceWith(live513()))
document.querySelectorAll('.screen:not(#scr-user):not(#scr-role) .back-bar').forEach(x=>x.append(live513()))
for(const box of [$('danger'),$('notice46')])if(box)box.prepend(live513())
const intro513=document.createElement('div')
intro513.id='intro513'
intro513.setAttribute('aria-hidden','true')
intro513.innerHTML='<b dir="ltr">HENACO</b>'
intro513.prepend(live513())
if(!document.querySelector('dialog[open]')&&!location.hash.includes('noIntro'))document.body.append(intro513)
setTimeout(()=>intro513.remove(),2500)
window.addEventListener('pointerdown',()=>intro513.remove(),{once:true,capture:true})
let clear513
function ping513(){
 document.body.toggleAttribute('data-ping513',true)
 clearTimeout(clear513)
 clear513=setTimeout(()=>document.body.removeAttribute('data-ping513'),2600)
}
