import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {wardrobe,gustyDress} from './wardrobe.js?v=peri1'
import {squirrel} from './squirrel.js'
import {buildForest,height,walk,trail,pathX} from './forest.js'
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),dialog=document.querySelector('dialog')
const {abs,sin,cos,atan2,hypot,PI,min,max}=Math
const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.06,130)
const renderer=new T.WebGLRenderer({canvas,antialias:true})
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 renderer.setPixelRatio(min(devicePixelRatio,1.6,1570/max(w,h)))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
window.onresize=resize;resize()
const update=buildForest(scene)
const model=await new GLTFLoader().loadAsync('./Cilik-motion.glb').catch(err=>{
 $('note').textContent='Karakter belum muncul. Muat ulang halaman, ya.';throw err
})
const hero=model.scene,pet=squirrel()
hero.getObjectByName('Mimi').visible=hero.getObjectByName('Kuas_Pelangi').visible=false
wardrobe(hero)(gustyDress({}))
scene.add(hero,pet);pet.scale.setScalar(.56)
const mixer=new T.AnimationMixer(hero),clips=Object.fromEntries(model.animations.map(c=>[c.name,mixer.clipAction(c)]))
clips.Jump.clampWhenFinished=true;clips.Jump.setLoop(T.LoopOnce,1)
let active
function play(action){
 if(active===action)return
 active?.fadeOut(.16);active=action;active.reset().fadeIn(.16).play()
}
const shade=new T.Mesh(new T.CircleGeometry(.62,32),new T.MeshBasicMaterial({color:0x2a1136,opacity:.35,transparent:true,depthWrite:false}))
scene.add(shade)
const lamp=new T.PointLight(0xffdf9f,4,4);scene.add(lamp)
let x,z,yaw,pitch,face,jump,step,wind,blowing,t=0,dx=0,dy=0,stick,drag
const keys=new Set(),pad=$('pad'),audio=document.querySelector('audio')
function stop(){
 keys.clear();stick=drag=null;dx=dy=0;pad.firstChild.style.transform=''
}
function reset(){
 stop();x=pathX(18);z=18;yaw=.195;pitch=.218;face=PI-yaw;jump=step=wind=0;blowing=false
 pet.position.set(x+1.2,0,z-.48);pet.rotation.y=face
}
reset()
audio.volume=.32
$('music').onclick=async()=>{
 if(audio.paused)await audio.play().catch(()=>{})
 else audio.pause()
 $('music').textContent=audio.paused?'♫':'♫ ✓'
 $('music').setAttribute('aria-pressed',String(!audio.paused))
}
$('book').onclick=()=>{stop();dialog.showModal()}
$('close').onclick=()=>dialog.close()
$('reset').onclick=()=>{reset();dialog.close()}
function leap(){if(!jump&&!dialog.open)jump=.001}
$('jump').onpointerdown=leap
$('jump').onclick=e=>{if(!e.detail)leap()}
window.onkeydown=e=>{if(dialog.open)return;keys.add(e.code);if(e.code==='Space'&&!e.repeat)leap()}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=stop
function steer(e){
 if(e.pointerId!==stick)return
 const b=pad.getBoundingClientRect(),r=b.width*.255
 dx=(e.clientX-b.x-b.width/2)/r;dy=(e.clientY-b.y-b.height/2)/r
 const l=max(1,hypot(dx,dy));dx/=l;dy/=l
 pad.firstChild.style.transform='translate('+dx*r+'px,'+dy*r+'px)'
}
pad.onpointerdown=e=>{stick=e.pointerId;pad.setPointerCapture(stick);steer(e)}
pad.onpointermove=steer
pad.onlostpointercapture=e=>{if(e.pointerId===stick){stick=null;dx=dy=0;pad.firstChild.style.transform=''}}
canvas.onpointerdown=e=>{drag=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(e.pointerId!==drag?.[0])return
 yaw-=(e.clientX-drag[1])*4.2/canvas.clientWidth
 pitch=max(-.11,min(.97,pitch+(e.clientY-drag[2])*1.7/canvas.clientHeight))
 drag[1]=e.clientX;drag[2]=e.clientY
}
canvas.onlostpointercapture=()=>drag=null
$('wind').onclick=()=>{blowing=true}
const clock=new T.Clock()
renderer.setAnimationLoop(()=>{
 const dt=min(.08,clock.getDelta())
 if(dialog.open)return
 t+=dt
 const key=(a,b)=>Number(keys.has(a)||keys.has(b))
 const a=dx+key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'),b=-dy+key('KeyW','ArrowUp')-key('KeyS','ArrowDown')
 const speed=hypot(a,b),stride=dt*5.9/max(1,speed)
 if(speed>.09){
  const vx=cos(yaw)*a+sin(yaw)*b,vz=sin(yaw)*a-cos(yaw)*b
  ;[x,z]=walk(x,z,x+vx*stride,z+vz*stride)
  const turn=atan2(vx,vz)-face
  face+=atan2(sin(turn),cos(turn))*min(1,dt*14)
 }
 if(jump){jump+=dt;if(jump>=clips.Jump.getClip().duration)jump=0}
 play(jump?clips.Jump:speed>.61?clips.Run:speed>.09?clips.Walk||clips.Run:clips.Idle)
 mixer.update(dt)
 const y=height(z)
 hero.position.set(x,y+.053,z);hero.rotation.y=face
 shade.position.set(x,y+.061,z);shade.rotation.x=-PI/2+Math.atan((height(z-.1)-height(z+.1))*5)
 lamp.position.set(x,2.35+y,z+1)
 const right=abs(z-6)<4.6?.77:1.28
 pet.position.x+=(x+right*cos(yaw)-pet.position.x)*min(1,dt*6)
 pet.position.z+=(z+right*sin(yaw)-.56-pet.position.z)*min(1,dt*6)
 pet.position.y=height(pet.position.z)+.07+.13*abs(sin(t*(speed>.09?10:2)))+(blowing&&wind<1?sin(PI*wind):0)
 pet.rotation.y=face+(blowing?wind*PI*4:0);pet.wave(t)
 const d=camera.aspect<1?7:6.4
 camera.position.set(x-d*sin(yaw)*cos(pitch),max(.45,y+1.6+d*sin(pitch)),z+d*cos(yaw)*cos(pitch))
 camera.lookAt(x,y+1.6,z)
 let msg='Ikuti kunang-kunang yang paling terang!'
 if(step<trail.length){
  const [u,v]=trail[step],rx=u-x,rz=v-z
  const side=rx*cos(yaw)+rz*sin(yaw),ahead=rx*sin(yaw)-rz*cos(yaw)
  if(hypot(rx,rz)<1.65)step++
  else if(ahead<0)msg='Ada cahaya di belakangmu!'
  else if(abs(side)>ahead*.48)msg=side>0?'Ke kanan, yuk! →':'← Coba ke kiri!'
 }
 const near=hypot(x-pathX(-19),z+19)<3.5
 $('wind').hidden=step!==trail.length||!near||blowing
 if(blowing)wind=min(1,wind+dt*.45)
 if(step===trail.length)msg=wind===1?'Ingat urutan lentera untuk labirin!':blowing?'Wuuus! Kabutnya terbang!':near?'Minta Gusty meniup kabut!':'Kembali ke pohon ungu!'
 const label='Kunang-kunang  ·  '+step+' / '+trail.length
 if($('count').textContent!==label)$('count').textContent=label
 if($('note').textContent!==msg)$('note').textContent=msg
 update(t,step,wind,camera);renderer.render(scene,camera)
})
