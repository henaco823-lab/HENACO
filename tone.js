let tone48={kind:'builtin'},playing48=null,seq48=0,preview48
const toneKey48='watchdogTone48'
function label48(msg){
 $('toneLabel').textContent=msg||tone48.name||'هشدار پیش‌فرض هناکو'
}
function stop48(){
 ++seq48;clearTimeout(preview48);clearInterval(siren)
 if(playing48){playing48.stop();playing48=null}
 if(isAndroidNative)nativeCall('stopTone').catch(()=>{})
}
async function set48(choice){
 if(watch50||busy50)return toast('برای تغییر صدا ابتدا پایش را متوقف کنید',true)
 stop48()
 try{
  if(choice.kind==='file'){
   const buf=await audio43.decodeAudioData(await choice.file.arrayBuffer())
   if(!buf.duration)throw Error()
   choice.buffer=buf
  }
  const {buffer,...stored}=choice
  await file42(toneKey48,stored)
  tone48=choice;label48();note58($('toneLabel'))
 }catch{toast('ذخیره یا پخش این فایل ممکن نشد. یک فایل کوتاه MP3 یا WAV انتخاب کنید.',true)}
}
async function android48(){
 if(watch50||busy50)return toast('برای تغییر صدا ابتدا پایش را متوقف کنید',true)
 try{
  const result=await nativeCall('pickTone')
  await set48({kind:'system',name:result.title||'زنگ اندروید'})
 }catch(e){if(e.code!=='CANCELLED')toast('انتخاب زنگ در دسترس نیست. از فایل صوتی استفاده کنید.',true)}
}
async function play48(test=false){
 if(test&&failed)return
 stop48();sound43()
 const token=seq48
 if(test)preview48=setTimeout(()=>{if(token===seq48)stop48()},7000)
 try{
  if(tone48.kind==='system'&&isAndroidNative){
   await nativeCall('playTone',{preview:test})
   if(token===seq48)return
  }
  if(tone48.kind==='file'||['woman58','builtin'].includes(tone48.kind)){
   const item=tone48
   const number=Math.max(1,S.devices.indexOf(dev())+1)
   if(item.kind==='file')item.buffer??=await audio43.decodeAudioData(await item.file.arrayBuffer())
   else {
    const r=await fetch('loss'+number+'.ogg')
    const decoded=await audio43.decodeAudioData(await r.arrayBuffer())
    if(token!==seq48)return
    item.buffer=decoded
   }
   if(token!==seq48)return
   const player=audio43.createBufferSource()
   player.buffer=item.buffer;player.loop=!test;const gain=audio43.createGain();gain.gain.value=level58();player.connect(gain);gain.connect(audio43.destination)
   playing48=player;player.start();return
  }
 }catch{if(token===seq48)label48('صدا در دسترس نیست • پخش هشدار پیش‌فرض')}
 if(token!==seq48)return
 beep43();siren=setInterval(beep43,1100)
}
$('toneFile').onchange=event=>{
 const file=event.target.files[0];event.target.value=''
 if(!file)return
 if(file.size>50*1024*1024)return toast('حداکثر حجم فایل ۵۰ مگابایت است',true)
 sound43();set48({kind:'file',file,name:file.name})
}
$('system48').hidden=!isAndroidNative
file42(toneKey48).then(value=>{if(value&&seq48===0){tone48=value;label48()}}).catch(()=>label48('حافظه در دسترس نیست • هشدار پیش‌فرض'))
