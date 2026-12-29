// A short filtered noise burst, unlocked by a real gesture on touch browsers.
let ctx,noise,enabled=true
const key='rv:typing:1'
try{enabled=localStorage.getItem(key)!=='off'}catch{}
function unlock(){
 if(!enabled||!window.AudioContext)return
 try{
  if(!ctx){
   ctx=new AudioContext()
   noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.034),ctx.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*Math.exp(-6*i/data.length)
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }catch{}
}
for(const event of ['pointerdown','keydown'])window.addEventListener(event,unlock,{capture:true})
export function soundSwitch(button){
 const label=()=>button.textContent=enabled?'Suara ketik aktif':'Suara ketik mati'
 label()
 button.onclick=()=>{
  enabled=!enabled
  try{localStorage.setItem(key,enabled?'on':'off')}catch{}
  label();unlock();clickSound()
 }
}
function clickSound(){
 if(!enabled||!noise||ctx.state!=='running'||document.hidden)return
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 source.buffer=noise
 filter.type='bandpass';filter.frequency.value=950+Math.random()*500
 gain.gain.value=.28
 source.connect(filter).connect(gain).connect(ctx.destination)
 source.start()
}
const active=new WeakMap()
export function speak(el,text,force=false,delay=0){
 active.get(el)?.()
 el.textContent=text
 const split=text.indexOf('•')+1
 if((!split&&!force)||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const letters=Array.from(text.slice(split))
 const prefix=text.slice(0,split),visible=document.createTextNode(prefix),rest=document.createElement('span')
 rest.style.visibility='hidden';rest.textContent=letters.join('')
 el.replaceChildren(visible,rest)
 const old=el.style.pointerEvents
 el.style.pointerEvents='auto'
 let timer,i=0
 function finish(){
  clearTimeout(timer);active.delete(el)
  el.removeEventListener('click',finish)
  el.style.pointerEvents=old
  if(rest.parentNode===el)el.textContent=text
 }
 function type(){
  if(!rest.isConnected||el.closest('dialog:not([open]),[hidden]')||el.ownerDocument.defaultView?.frameElement?.hidden||document.hidden)return finish()
  const ch=letters[i++]
  if(!ch)return finish()
  visible.appendData(ch);rest.textContent=letters.slice(i).join('')
  if(i%3===1&&ch.trim())clickSound()
  timer=setTimeout(type,/[.!?,]/.test(ch)?95:27)
 }
 active.set(el,finish);el.addEventListener('click',finish)
 timer=setTimeout(type,delay)
}
