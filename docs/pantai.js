import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {button} from './hud.js'
import {orbit,launchSpeed,footSpeed,nextZoom} from './motion.js'
import {prepareJump,jumpPose} from './airtime.js'
import {wardrobe,forestLook} from './wardrobe.js?v=smooth4'
import {spark} from './spark.js?v=night1'
import {start,tide,anchors,stones,step,land,shore} from './tide.js?v=shore2'
import {coast} from './coast.js'
const $=id=>document.getElementById(id),canvas=$('world'),dialog=$('panel')
const {min,max,hypot,sin,cos,PI,atan2}=Math
// Allow the first gesture during loading or the cinematic to unlock mobile audio.
const audio=document.querySelector('audio'),musicButton=$('audio')

const musicKey='rv:beach:music'
let musicEnabled=true
try{musicEnabled=sessionStorage.getItem(musicKey)!=='off'}catch{}
audio.volume=.32
function syncMusic(){
 musicButton.classList.toggle('on',!audio.paused)
 musicButton.setAttribute('aria-pressed',String(!audio.paused))
}
function startMusic(event){
 if(!musicEnabled||!audio.paused||musicButton.contains(event?.target??null))return
 audio.play().catch(syncMusic)
}
audio.onplay=audio.onpause=syncMusic
musicButton.onclick=()=>{
 musicEnabled=audio.paused
 try{sessionStorage.setItem(musicKey,musicEnabled?'on':'off')}catch{}
 if(musicEnabled)startMusic()
 else audio.pause()
}
for(const event of ['pointerup','touchend','keydown','click']){
 document.addEventListener(event,startMusic,{capture:true,passive:true})
}
startMusic()
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.06,130)
const renderer=new T.WebGLRenderer({canvas,antialias:false})

let budget=1080
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 renderer.setPixelRatio(min(devicePixelRatio,1.6,budget/max(w,h)))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
window.onresize=resize;resize()

const draw=coast(scene)
const bird=spark(true)
bird.setTrapped(false);bird.root.scale.setScalar(.46)
const model=await new GLTFLoader().loadAsync('./Cilik-arena.glb').catch(e=>{
 $('progress').textContent='Belum bisa membuka pantai.';$('retry').hidden=false;throw e
})
const hero=new T.Group()
hero.add(model.scene);scene.add(hero,bird.root)
for(const n of ['Mimi','Kuas_Pelangi'])hero.getObjectByName(n).visible=false
const dress=wardrobe(hero,true)
dress(forestLook({hair:0},4))
const gravity=24
prepareJump(model.animations.find(c=>c.name==='Jump'),2*launchSpeed/gravity)
const mixer=new T.AnimationMixer(model.scene),clips=Object.fromEntries(model.animations.map(c=>[c.name,mixer.clipAction(c)]))
clips.Jump.clampWhenFinished=true;clips.Jump.setLoop(T.LoopOnce,1)
let active
function play(action){
 if(active===action)return
 active?.fadeOut(.16);active=action;active.reset().fadeIn(.16).play()
}
const shade=new T.Mesh(new T.CircleGeometry(.62,32),new T.MeshBasicMaterial({color:0x2a1136,opacity:.35,transparent:true,depthWrite:false}))
shade.rotation.x=-PI/2;scene.add(shade)
const lamp=new T.PointLight(0xffdf9f,4,4);scene.add(lamp)

let x,z,yaw,pitch,face,fast,zoom,air,jumpTime,dx,dy,stick,drag,t=0
let s,met,finished,note,until,lock
const keys=new Set(),pad=$('stick')
function stop(){
 keys.clear();stick=drag=null;dx=dy=0;pad.firstChild.style.transform=''
}
function setSpeed(value){
 fast=value
 button('run',fast?'Lari':'Jalan')
 $('run').classList.toggle('on',fast)
 $('run').setAttribute('aria-pressed',String(fast))
}

function respawn(){
 ;[x,z]=anchors[s.bank]
 yaw=0;pitch=.42;face=PI;air=false;jumpTime=0
}
function reset(){
 s=start();met=finished=false;until=lock=0;zoom=1;setSpeed(false)
 stop();respawn();z=12.8;pitch=.36
 bird.root.position.set(-1.36,1.74,z);bird.root.rotation.set(0,.42,0)
}
reset()
$('loading').hidden=true
$('run').onclick=()=>setSpeed(!fast)
$('view').onclick=()=>{zoom=nextZoom(zoom)}
$('full').hidden=!document.fullscreenEnabled
$('full').onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen()
 else await document.documentElement.requestFullscreen().catch(()=>{})
}
$('avatar').onclick=$('quest').onclick=$('book').onclick=()=>{stop();dialog.showModal()}
$('resume').onclick=$('close').onclick=()=>dialog.close()

$('reset').onclick=()=>{reset();dialog.close()}
function leap(){
 if(!finished&&!air&&!dialog.open&&t>=lock){air=true;jumpTime=0;play(clips.Jump)}
}
$('jump').onpointerdown=leap
$('jump').onclick=e=>{if(!e.detail)leap()}
window.onkeydown=e=>{if(dialog.open)return;keys.add(e.code);if(e.code==='KeyE'&&!e.repeat)interact();if(e.code==='Space'&&!e.repeat)leap()}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=stop
function steer(e){
 if(e.pointerId!==stick)return
 const b=pad.getBoundingClientRect(),r=b.width*.34
 dx=(e.clientX-b.x-b.width/2)/r;dy=(e.clientY-b.y-b.height/2)/r
 const l=max(1,hypot(dx,dy));dx/=l;dy/=l
 pad.firstChild.style.transform='translate('+dx*b.width*.29+'px,'+dy*b.width*.29+'px)'
}
pad.onpointerdown=e=>{if(stick!=null)return;stick=e.pointerId;pad.setPointerCapture(stick);steer(e)}
pad.onpointermove=steer
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===stick){stick=null;dx=dy=0;pad.firstChild.style.transform=''}}
canvas.onpointerdown=e=>{drag=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(e.pointerId!==drag?.[0])return
 yaw-=(e.clientX-drag[1])*.006
 pitch=max(-.45,min(1.23,pitch+(e.clientY-drag[2])*.005))
 drag[1]=e.clientX;drag[2]=e.clientY
}
canvas.onlostpointercapture=()=>drag=null
// Lower the 3D buffer only after sustained slow frames. Keep HUD at native resolution.
let sampleFrames=0,slowFrames=0
function monitorFrame(seconds){
 if(budget<=720||seconds<=0||seconds>.5)return
 if(seconds>1/28)slowFrames++
 if(++sampleFrames<30)return
 if(slowFrames>=18){
  budget=budget===1080?900:720
  if(max(canvas.width,canvas.height)>budget)resize()
 }
 sampleFrames=slowFrames=0
}
const target=new T.Vector3(),clock=new T.Clock()
const turtle=[3.38,10.27]
function destination(){
 if(!met)return turtle
 if(s.bank===2)return anchors[2]
 return stones[s.next]&&s.next<(s.bank+1)*4?stones[s.next]:anchors[s.bank+1]
}
function nearby([a,b]){return hypot(a-x,b-z)<2.8}
function action(){
 if(finished)return 'Main lagi'
 if(!met)return ''
 if(s.bank===2)return nearby(anchors[2])?'Ambil mutiara':''
 return s.lit?'':'♥ Heartlight'
}
function say(text,duration=3){note=text;until=t+duration}
function interact(){
 if(!action()||air||t<lock)return
 if(finished)return reset()
 if(s.bank===2){
  finished=true;stop()
 }else{
  s.lit=true;s.time=0
  say('Spark • Ikuti spiral yang berdenyut!',1.8)
 }
}
$('interact').onclick=interact
function walk(dt){
 t+=dt
 if(finished){play(clips.Idle);mixer.update(dt);return}
 s.time+=dt
 const key=k=>Number(keys.has(k))
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
 pitch=max(-.45,min(1.23,pitch+(key('ArrowDown')-key('ArrowUp'))*dt))
 const a=dx+key('KeyD')-key('KeyA'),b=-dy+key('KeyW')-key('KeyS')
 const speed=t<lock?0:hypot(a,b),stride=dt*footSpeed(fast)/max(1,speed)
 if(speed>.09){
  const vx=cos(yaw)*a-sin(yaw)*b,vz=-sin(yaw)*a-cos(yaw)*b
  const u=max(-6,min(6,x+vx*stride)),w=max(-21,min(16,z+vz*stride))
  if(hypot(u-3.6,w-9.6)>1.55){
   ;[x,z]=shore(s,x,z,u,w,air)
  }
  const turn=atan2(vx,vz)-face
  face+=atan2(sin(turn),cos(turn))*min(1,dt*16)
 }
 if(air){
  jumpTime+=dt
  if(jumpPose(jumpTime,launchSpeed,gravity).landed)air=false
 }
 if(!air){
  if(!met&&nearby(turtle)){
   met=true
   say('Penyu • Aku terjebak! Ketuk Heartlight untuk membantuku!',3)
  }
  const result=step(s,x,z)
  if(result==='wash'||result==='miss'||result==='dark'){
   const lit=s.lit
   s={...start(s.bank),time:s.time,lit}
   respawn();lock=t+.55
   say(!met?'Mimi • Sapa penyu di dekat akar dulu!':!lit?'Ketuk Heartlight dulu, ya!':result==='miss'?'Jangan lewati spiral yang berdenyut!':'Spark • Aku menangkapmu! Ayo coba lagi.',2)
  }else if(result==='arrive'){
   lock=t+.15
   say(s.bank===1?'Pulau aman! Panggil Spark lagi, ya!':'Hebat! Ambil mutiara di pasir!',2.3)
  }else if(result==='shine')until=0
 }
 play(air?clips.Jump:speed>.09?(fast?clips.Run:clips.Walk):clips.Idle)
 mixer.update(dt)
}
function hud(){
 const {safe,warning}=tide(s.time)
 const label=action()
 const text=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value}
 $('interact').hidden=!label
 text('interact',label)
 text('count','✦ '+s.next+' / 8')
 text('quest',s.bank===2?'Mutiara':!met?'Cari penyu':!s.lit?'Panggil Spark':!safe?'Air pasang':warning?'Air naik!':'Air surut')
 const [a,b]=destination()
 $('direction').style.display=finished||met&&!s.lit&&s.bank!==2?'none':'flex'
 $('needle').style.transform='rotate('+(atan2(a-x,z-b)+yaw-PI/2)+'rad)'
 text('dest',!met?'Penyu':s.bank===2?'Mutiara':s.next===(s.bank+1)*4?'Pasir':'Batu '+(s.next+1))
 text('bubble',finished?'Spark • Mutiara ditemukan! Sampai jumpa di Magic Lab!':
  t<until?note:!met?'Mimi • Dekati penyu di bawah akar!':s.bank===2?'Ambil mutiara di seberang.':
  !s.lit?'Ketuk Heartlight untuk melihat jejak.':!safe?'Tunggu di pasir sampai air surut.':warning?'Air naik! Cari pasir!':'Ikuti batu yang berdenyut. Ayo jalan!')
}
document.addEventListener('visibilitychange',()=>{stop();clock.getDelta()})
renderer.setAnimationLoop(()=>{
 const elapsed=clock.getDelta()
 if(dialog.open||document.hidden)return
 monitorFrame(elapsed)
 const dt=min(1/15,elapsed),n=max(1,Math.ceil(dt*45))
 for(let i=0;i<n;i++)walk(dt/n)
 const floor=land(x,z)>=0?.16:0
 const height=air?jumpPose(jumpTime,launchSpeed,gravity).visual:0
 hero.position.set(x,floor+height+.045,z);hero.rotation.y=face
 lamp.position.set(x,2.4,z+1)
 shade.position.set(x,floor+.065,z)
 followSpark(dt,height)
 dress.update(t)
 orbit(camera,target.set(x,1.17+height*.26,z),6.25*zoom,yaw,pitch,()=>.16)
 draw(s,t,camera,finished);hud();renderer.render(scene,camera)
})

// Fly behind the player's shoulder in world space, independent of camera orbit.
let flap=0
function followSpark(dt,height){
 const p=bird.root.position,r=bird.root.rotation
 const moving=active===clips.Run||active===clips.Walk||air
 const side=1.35+.11*sin(t*1.8),trail=moving?.44:-.16
 const tx=x+side*cos(face)-trail*sin(face),tz=z-side*sin(face)-trail*cos(face)
 const k=1-Math.exp(-dt*(fast?9:6))
 p.x+=(tx-p.x)*k;p.z+=(tz-p.z)*k
 p.y+=(1.74+.17*sin(t*3.4)+height*.68-p.y)*(1-Math.exp(-dt*7))
 const heading=moving?face:atan2(x-p.x,z-p.z)
 const turn=atan2(sin(heading-r.y),cos(heading-r.y))
 r.y+=turn*k
 r.z+=(-.31*sin(turn)-r.z)*k
 r.x+=((moving?.24:.06*sin(t*2))-r.x)*k
 flap+=dt*(moving?1.85:1)
 bird.update(flap)
}
