import {button} from './hud.js'
import {launchSpeed,footSpeed,fallSpeed,childRange,childFocus,tilt,nextZoom,orbit} from './motion.js'
import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {wardrobe,gustyDress} from './wardrobe.js?v=peri1'
import {squirrel} from './squirrel.js'
import {buildForest,height,walk,trail,pathX} from './forest.js'
const $=id=>document.getElementById(id),canvas=$('world'),dialog=document.querySelector('dialog')
const {abs,sin,cos,atan2,hypot,PI,min,max}=Math
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.06,130)
const renderer=new T.WebGLRenderer({canvas,antialias:true})
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 renderer.setPixelRatio(min(devicePixelRatio,1.6,1570/max(w,h)))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
window.onresize=resize;resize()
const update=buildForest(scene)
const model=await new GLTFLoader().loadAsync('./Cilik-motion.glb').catch(err=>{
 $('progress').textContent='Karakter belum muncul.';$('retry').hidden=false;throw err
})
const hero=new T.Group(),pet=squirrel()
hero.add(model.scene)
hero.getObjectByName('Mimi').visible=hero.getObjectByName('Kuas_Pelangi').visible=false
wardrobe(hero)(gustyDress({}))
scene.add(hero,pet);pet.scale.setScalar(.56)
const mixer=new T.AnimationMixer(model.scene),clips=Object.fromEntries(model.animations.map(c=>[c.name,mixer.clipAction(c)]))
clips.Jump.clampWhenFinished=true;clips.Jump.setLoop(T.LoopOnce,1)
let active
function play(action){
 if(active===action)return
 active?.fadeOut(.16);active=action;active.reset().fadeIn(.16).play()
}
const shade=new T.Mesh(new T.CircleGeometry(.62,32),new T.MeshBasicMaterial({color:0x2a1136,opacity:.35,transparent:true,depthWrite:false}))
scene.add(shade)
const lamp=new T.PointLight(0xffdf9f,4,4);scene.add(lamp)
let y,vy,air,fast=true,zoom=1,x,z,yaw,pitch,face,step,wind,blowing,t=0,dx=0,dy=0,stick,drag
const keys=new Set(),pad=$('stick'),audio=document.querySelector('audio')
function stop(){
 keys.clear();stick=drag=null;dx=dy=0;pad.firstChild.style.transform=''
}
function reset(){
 stop();x=pathX(18);z=18;yaw=-.195;pitch=.18;face=PI+yaw;y=height(z);vy=step=wind=0;air=blowing=false;zoom=1;setSpeed(true)
 pet.position.set(x+1.2,0,z-.48);pet.rotation.y=face
}
function setSpeed(value){
 fast=value
 button('run',fast?'Lari':'Jalan')
 $('run').classList.toggle('on',fast)
 $('run').setAttribute('aria-pressed',String(fast))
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
audio.volume=.32
$('audio').onclick=async()=>{
 if(audio.paused)await audio.play().catch(()=>{})
 else audio.pause()
 $('audio').classList.toggle('on',!audio.paused)
 $('audio').setAttribute('aria-pressed',String(!audio.paused))
}
$('avatar').onclick=$('quest').onclick=$('book').onclick=()=>{stop();dialog.showModal()}
$('resume').onclick=$('close').onclick=()=>dialog.close()
$('reset').onclick=()=>{reset();dialog.close()}
function leap(){
 if(air||dialog.open)return
 vy=launchSpeed;air=true;play(clips.Jump)
}
$('jump').onpointerdown=leap
$('jump').onclick=e=>{if(!e.detail)leap()}
window.onkeydown=e=>{if(dialog.open)return;keys.add(e.code);if(e.code==='Space'&&!e.repeat)leap()}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=stop
function steer(e){
 if(e.pointerId!==stick)return
 const b=pad.getBoundingClientRect(),r=b.width*.34
 dx=(e.clientX-b.x-b.width/2)/r;dy=(e.clientY-b.y-b.height/2)/r
 const l=max(1,hypot(dx,dy));dx/=l;dy/=l
 pad.firstChild.style.transform='translate('+dx*b.width*.29+'px,'+dy*b.width*.29+'px)'
}
pad.onpointerdown=e=>{stick=e.pointerId;pad.setPointerCapture(stick);steer(e)}
pad.onpointermove=steer
pad.onlostpointercapture=e=>{if(e.pointerId===stick){stick=null;dx=dy=0;pad.firstChild.style.transform=''}}
canvas.onpointerdown=e=>{drag=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(e.pointerId!==drag?.[0])return
 yaw-=(e.clientX-drag[1])*.006
 pitch=tilt(pitch+(e.clientY-drag[2])*.005)
 drag[1]=e.clientX;drag[2]=e.clientY
}
canvas.onlostpointercapture=()=>drag=null
$('interact').onclick=()=>{blowing=true}
const clock=new T.Clock(),target=new T.Vector3()
const floor=(_,z)=>height(z)
renderer.setAnimationLoop(()=>{
 const dt=min(.05,clock.getDelta())
 if(dialog.open)return
 t+=dt
 const key=k=>Number(keys.has(k))
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
 pitch=tilt(pitch+(key('ArrowDown')-key('ArrowUp'))*dt)
 const a=dx+key('KeyD')-key('KeyA'),b=-dy+key('KeyW')-key('KeyS')
 const speed=hypot(a,b),stride=dt*footSpeed(fast)/max(1,speed)
 if(speed>.09){
  const vx=cos(yaw)*a-sin(yaw)*b,vz=-sin(yaw)*a-cos(yaw)*b
  ;[x,z]=walk(x,z,x+vx*stride,z+vz*stride)
  const turn=atan2(vx,vz)-face
  face+=atan2(sin(turn),cos(turn))*min(1,dt*16)
 }
 const ground=height(z)
 if(air){
  vy=fallSpeed(vy,dt);y+=vy*dt
  if(y<=ground){air=false;vy=0}
 }
 if(!air)y=ground
 play(air?clips.Jump:speed>.09?(fast?clips.Run:clips.Walk):clips.Idle)
 mixer.update(dt)
 hero.position.set(x,y+.053,z);hero.rotation.y=face
 shade.position.set(x,ground+.075,z);shade.rotation.x=-PI/2+Math.atan((height(z-.1)-height(z+.1))*5)
 lamp.position.set(x,2.35+y,z+1)
 const right=abs(z-6)<4.6?.77:1.28
 pet.position.x+=(x+right*cos(yaw)-pet.position.x)*min(1,dt*6)
 pet.position.z+=(z-right*sin(yaw)-.56-pet.position.z)*min(1,dt*6)
 pet.position.y=height(pet.position.z)+.07+.13*abs(sin(t*(speed>.09?10:2)))+(blowing&&wind<1?sin(PI*wind):0)
 pet.rotation.y=face+(blowing?wind*PI*4:0);pet.wave(t)
 orbit(camera,target.set(x,y+childFocus,z),childRange*zoom,yaw,pitch,floor)
 let msg='Ikuti kunang-kunang yang paling terang!'
 if(step<trail.length){
  const [u,v]=trail[step],rx=u-x,rz=v-z
  const side=rx*cos(yaw)-rz*sin(yaw),ahead=-rx*sin(yaw)-rz*cos(yaw)
  if(hypot(rx,rz)<1.65)step++
  else if(ahead<0)msg='Ada cahaya di belakangmu!'
  else if(abs(side)>ahead*.48)msg=side>0?'Ke kanan, yuk! →':'← Coba ke kiri!'
 }
 const near=hypot(x-pathX(-19),z+19)<3.5
 $('interact').hidden=step!==trail.length||!near||blowing
 if(blowing)wind=min(1,wind+dt*.45)
 if(step===trail.length)msg=wind===1?'Ingat urutan lentera untuk labirin!':blowing?'Wuuus! Kabutnya terbang!':near?'Minta Gusty meniup kabut!':'Kembali ke pohon ungu!'
 const [gx,gz]=trail[step]||trail.at(-1)
 $('direction').style.display=blowing||step===trail.length&&near?'none':'flex'
 $('needle').style.transform='rotate('+(atan2(gx-x,z-gz)+yaw-PI/2)+'rad)'
 const distance=Math.ceil(hypot(gx-x,gz-z))+' m'
 if($('dest').textContent!==distance)$('dest').textContent=distance
 const quest=step<trail.length?'✦ Kunang-kunang':blowing?'✦ Lentera':'✦ Bantu Gusty'
 if($('quest').textContent!==quest)$('quest').textContent=quest
 const label='★ '+step+' / '+trail.length
 if($('count').textContent!==label)$('count').textContent=label
 if($('bubble').textContent!==msg)$('bubble').textContent=msg
 update(t,step,wind,camera);renderer.render(scene,camera)
})
