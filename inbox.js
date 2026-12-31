function digits46(s){return String(s??'').replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15))}
function phone46(s){
 const v=digits46(s).replace(/[ ()-]/g,'').replace(/^(?:\+98|0098|98)(?=9\d{9}$)/,'0')
 return /^09\d{9}$/.test(v)?v:''
}
function zones46(text){
 const re=/(?:^|[^a-z0-9])(?:z(?:one)?\s*[:#-]?\s*|زون[\s‌]*تحریک[\s‌]*شده\s*[:：]?\s*)(1[0-2]|[1-9])(?![a-z0-9])/gi
 return [...new Set(Array.from(digits46(text).matchAll(re),m=>Number(m[1])))]
}
function mode46(text){
 const m=text.toUpperCase().match(/^(?:(?:STATUS|STATE|MODE)\s*[:=]\s*)?(DISARMED|DISARM|UNLOCKED|UNLOCK|ARMED|ARM|LOCKED|LOCK|PAGER|SILENT|فعال|غیر\s*فعال)(?:\s+(?:ACK|OK))?[.#]*$|\b(?:STATUS|STATE|MODE)\s*[:=]\s*(ARMED|DISARMED|LOCKED|UNLOCKED|LOCK|UNLOCK|ARM|DISARM|PAGER|SILENT)(?=\s|[,;#]|$)/)
 if(!m)return ''
 const v=m[1]||m[2]
 return /^(DIS|UN|غیر)/.test(v)?'UNLOCK':/^(ARM|LOCK|فعال)/.test(v)?'LOCK':v
}
function hide46(s){return String(s??'').replace(/PASS_SMS:[0-9]{8}/gi,'PASS_SMS:••••••••').replace(/@@@\s*[^\s#]+/g,'@@@••••••••')}
function status46(){
 const num=phone46(dev()?.alarmSim),p=$('alarmStatePill')
 if(!p)return; if(!num){p.textContent='وضعیت نامشخص';$('lastActionPill').textContent='شماره دستگاه را بررسی کنید';return}
 const hist=S.log.filter(x=>phone46(x.target)===num)
 const rx=hist.find(x=>x.via==='rx46'&&x.report)||dev()?.report55,tx=hist.find(x=>x.action&&x.via!=='rx46')
 document.body.dataset.mode513=rx?.report||''
 p.textContent=rx?'آخرین گزارش • '+rx.report+' · '+rx.time:'هنوز گزارش قفل یا باز بودن دزدگیر دریافت نشده'
 $('lastActionPill').textContent=tx?'آخرین درخواست • '+tx.label+' · '+tx.time+' · '+(tx.status||'تأیید نشده'):'هنوز فرمانی ثبت نشده'
 for(const k of ['Lock','Unlock','Pager','Silent'])$('tile'+k)?.classList.toggle('armed',rx?.report===k.toUpperCase())
}
function incoming46(sender,raw,when,routine){
 const num=phone46(sender),d=num&&S.devices.find(x=>phone46(x.alarmSim)===num)
 if(!d)return null
 const text=hide46(raw.trim()),ns=zones46(text)
 const names=ns.map(n=>'زون '+n+(d.zoneNames?.[n-1]?' • '+d.zoneNames[n-1]:''))
 const time=new Date(when||Date.now()).toLocaleString('fa-IR'),report=mode46(text)
 const label=(d.name||d.id)+' · '+(ns.length?'هشدار '+names.join('، '):'پیام دستگاه')
 if(report)d.report55={time,report}
 addLog({label,time,via:'rx46',target:num,body:text,report,status:'دریافت شد'})
 status46()
 if(report&&num===phone46(dev()?.alarmSim)&&$('scr-user').classList.contains('active'))pulse52()
 if(routine&&!ns.length)return d
 const box=$('notice46')
 if(box.open&&box.classList.contains('urgent')&&!ns.length)return d
 box.classList.toggle('urgent',!!ns.length)
 $('title46').textContent=ns.length?'خطر • تحریک زون':'پیام دزدگیر'
 $('source46').textContent=(d.name||d.id)+' • '+num
 $('names46').textContent=names.join('، ')
 $('body46').textContent=text
 $('when46').textContent=time
 if(!box.open)box.showModal()
 clearInterval(box.repeat)
 if(isAndroidNative&&d.quietOverride!==false)return d
 if(ns.length){sound43();alarm46();box.repeat=setInterval(alarm46,1500)}
 else if(d.quietOverride&&!/\bACK\b/i.test(text))beep43()
 return d
}
function alarm46(){
 if(!audio43)return
 const a=audio43.currentTime,o=audio43.createOscillator(),g=audio43.createGain()
 o.type='triangle';o.connect(g);g.connect(audio43.destination)
 for(let i=0;i<3;i++){
 const at=a+i*.4;o.frequency.setValueAtTime(540,at);o.frequency.exponentialRampToValueAtTime(1440,at+.28)
 g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(.21,at+.025);g.gain.linearRampToValueAtTime(.001,at+.34)
 }
 o.start();o.stop(a+1.2);$('notice46').tone=o
}
function dismiss46(){
 const box=$('notice46');clearInterval(box.repeat);box.tone?.stop();box.tone=null;box.close()
}
