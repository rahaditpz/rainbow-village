import {worldKey,validTrip} from './save.js?v=night1'
import {checkpoint,readNight,route} from './night.js?v=night1'
import {opening,ending,openingLength,closingLength,ease} from './spark-scenes.js'
import {prepareJump,jumpPose} from './airtime.js'
import {button} from './hud.js'
import {launchSpeed,footSpeed,fallSpeed,childRange,childFocus,tilt,nextZoom,orbit} from './motion.js'
import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {wardrobe,clean,gustyDress,forestLook} from './wardrobe.js?v=smooth4'
import {squirrel} from './squirrel.js'
import {lanternFace,lanterns,buildForest,height as hill,walk as cross,trail,pathX} from './forest.js?v=smooth4'
const $=id=>document.getElementById(id),canvas=$('world'),dialog=document.querySelector('dialog')
const {abs,sin,cos,atan2,hypot,PI,min,max}=Math
const area=new URLSearchParams(location.search).get('area')
const maze=area==='labirin',battle=area==='spark'
const story=new URLSearchParams(location.search).get('rpg')==='1'
const village=()=>location.replace('./index.html#bab3')
const loadWorld=()=>{try{return JSON.parse(localStorage.getItem(worldKey))}catch{return null}}
const trip=story?loadWorld():null
let night=readNight(trip)
if(story&&(!validTrip(trip)||![3,5,6,7].includes(night.stage)||!route(night.stage).endsWith('area='+area))){
 village()
 await new Promise(()=>{})
}
function savePoint(count,next=night.stage){
 if(!story)return true
 try{
  const data=loadWorld()
  if(!checkpoint(data,night.stage,count,next)){village();return false}
  localStorage.setItem(worldKey,JSON.stringify(data))
  night=readNight(data)
  return true
 }catch{
  if(!dialog.open){
   $('content').querySelector('p').textContent='Mimi • Belum bisa menyimpan. Kosongkan ruang di HP lalu coba lagi, ya!'
   dialog.showModal()
  }
  return false
 }
}
if(story){
 const back=document.createElement('button')
 back.textContent='Ke desa';back.onclick=()=>{if(night.stage!==7||savePoint(0,8))village()}
 $('content').querySelector('.choices').append(back)
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
}
// Allow the first gesture during loading or the cinematic to unlock mobile audio.
const audio=document.querySelector('audio'),musicButton=$('audio')
audio.src=battle?'./sound/spark.mp3':'./sound/fairies.m4a'
const musicKey='rv:forest:music'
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
const renderer=new T.WebGLRenderer({canvas,antialias:!battle})
if(battle)$('game').classList.add('arena')
let budget=1080
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 renderer.setPixelRatio(min(devicePixelRatio,1.6,(battle?budget:1570)/max(w,h)))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
window.onresize=resize;resize()
const lab=maze?{...await import('./maze.js?v=lights1'),...await import('./maze-view.js'),arm:{value:childRange}}:null
const fight=battle?{...await import('./spark-fight.js?v=move2'),...await import('./spark-ring.js?v=smooth4'),arm:{value:0},lit:[]}:null
const height=maze||battle?()=>0:hill,walk=maze?lab.move:battle?fight.move:cross
const update=buildForest(scene,lab||fight)
const animateBattle=battle?fight.arena(scene):null
let state,celebrating=false,openingTime=battle?0:openingLength,winFace
const inMovie=()=>battle&&(openingTime<openingLength||state.phase==='won'&&state.age<closingLength)
function movieHUD(title){
 const show=!!title
 if($('game').classList.contains('movie')!==show){
  $('game').classList.toggle('movie',show)
  $('skipIntro').hidden=$('chapterTitle').hidden=!show
  stop()
 }
 if($('chapterTitle').textContent!==title)$('chapterTitle').textContent=title
}
if(battle){
 document.title='Arena Spark · Rainbow Village'
 $('place').textContent='Arena Spark'
 $('progress').textContent='Menyiapkan Arena Spark…'
 $('content').querySelector('h2').textContent='Tolong Spark!'
 const p=$('content').querySelectorAll('p')
 p[0].textContent='Mimi • Angin Misterius menjebak Spark! Kamu bisa bergerak sambil melihat lampu. Tunggu sampai Mimi bilang “Giliranmu!” lalu injak lingkaran sesuai urutan tadi.'
 p[1].textContent='Kalau lingkaran biru mendekat, lompat! Kalau salah urutan, kita lihat lagi bersama. Ada tiga ronde. Kalau hati habis, ulangi ronde itu saja.'
 p[2].textContent='Mau melihat polanya lagi? Ketuk Lihat lagi. Kalau kamu sudah di dalam lingkaran, keluar dulu lalu masuk lagi.'
 $('hint').textContent='Lihat lagi'
 $('hint').onclick=()=>{reset(state.round,state.hearts);dialog.close()}
}
let help=false,tip='',until=0
let cueStart=null,showOnEntry=false,pattern
function makePattern(){
 const row=document.createElement('div')
 row.className='pattern'
 lanterns.forEach((name,i)=>{
  const item=document.createElement('span')
  item.append(lanternFace(i),name)
  row.append(item)
 })
 return row
}
function showCue(msg){
 const bubble=$('bubble')
 const elapsed=cueStart===null?-1:performance.now()-cueStart
 if(cueStart!==null&&elapsed<0)return
 const index=lab.cueIndex(elapsed)
 if(index<0){
  cueStart=null
  if(bubble.textContent!==msg)bubble.textContent=msg
  return
 }
 if(!pattern.isConnected)bubble.replaceChildren(pattern)
 for(const [i,item] of [...pattern.children].entries())item.classList.toggle('shine',i===index)
}
const fairies=[]
if(maze){
 document.title='Labirin Lentera · Rainbow Village'
 $('place').textContent='Labirin Lentera'
 $('progress').textContent='Menyiapkan labirin…'
 $('content').querySelector('h2').textContent='Labirin Lentera'
 const paragraphs=$('content').querySelectorAll('p')
 paragraphs[0].textContent='Mimi • Nyalakan tiga lentera satu per satu. Ingat urutannya, ya!'
 paragraphs[0].after(makePattern())
 pattern=makePattern()
 paragraphs[1].textContent='Dekati lentera, lalu ketuk Nyalakan. Tiap lampu yang menyala mengajak satu peri ikut denganmu!'
 paragraphs[2].textContent='Antar ketiga peri ke rumah beratap bunga di bawah pohon ungu. Tersesat? Ketuk Petunjuk untuk melihat arah jalan.'
 $('hint').hidden=false
 $('hint').onclick=()=>{help=!help;$('hint').textContent=help?'Sembunyikan panah':'Petunjuk';dialog.close()}
 for(let i=0;i<3;i++){
  const f=lab.fairy(i);fairies.push(f);scene.add(f)
 }
}

const model=await new GLTFLoader().loadAsync(battle?'./Cilik-arena.glb':'./Cilik-motion.glb').catch(err=>{
 $('progress').textContent='Karakter belum muncul.';$('retry').hidden=false;throw err
})
const hero=new T.Group()
let pet
hero.add(model.scene)
hero.getObjectByName('Mimi').visible=hero.getObjectByName('Kuas_Pelangi').visible=false
const dress=wardrobe(hero,battle)
const outfit=story?clean(trip.look):maze||battle?forestLook({},3):gustyDress({})
dress(outfit)
if(story&&!maze&&!battle){
 const {companion}=await import('./pets.js?v=night1')
 const {petState}=await import('./rpg.js?v=wind1')
 pet=companion(true);pet.dress(petState(trip.secondPet))
}else pet=squirrel()
scene.add(hero,pet);pet.scale.setScalar(.56)
const gravity=24,airtime=2*launchSpeed/gravity
if(battle)prepareJump(model.animations.find(c=>c.name==='Jump'),airtime)
let jumpTime=0,visualY=0,jumpStart=0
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
const keys=new Set(),pad=$('stick')
function stop(){
 keys.clear();stick=drag=null;dx=dy=0;pad.firstChild.style.transform=''
}
function reset(round=0,hearts=5){
 stop();x=pathX(18);z=18;yaw=-.195;pitch=.18;face=PI+yaw;y=height(z);vy=step=wind=0;air=blowing=false;zoom=1;setSpeed(true)
 if(maze){
  showOnEntry=true;cueStart=null
  ;[x,z]=lab.start
  yaw=0;pitch=.54;face=PI;tip='';until=0
 }
 if(battle){
  state=fight.start(round,hearts)
  jumpTime=visualY=0
  winFace=null
  $('radiance').style.opacity=0
  ;[x,z]=fight.spawn
  face=PI;yaw=0;pitch=.64
  if(celebrating)dress(outfit)
  celebrating=false
  pet.visible=false
 }
 pet.position.set(x+1.2,0,z-.48);pet.rotation.y=face
}
function setSpeed(value){
 fast=value
 button('run',fast?'Lari':'Jalan')
 $('run').classList.toggle('on',fast)
 $('run').setAttribute('aria-pressed',String(fast))
}
reset(battle&&story?night.count:0)
if(story){
 if(!battle){
  step=night.count
  if(step){
   ;[x,z]=maze?lab.targets[step-1]:trail[step-1]
   y=height(z);pet.position.set(x+1,y,z)
  }
 }else if(night.stage===7){
  openingTime=openingLength;state.phase='won';state.round=2
  ;[x,z]=fight.pads[0]
 }
}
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
$('reset').onclick=()=>{if(savePoint(0)){reset();dialog.close()}}
function leap(){
 if(inMovie()||air||dialog.open||battle&&!fight.canMove(state))return
 jumpStart=performance.now();jumpTime=0;vy=launchSpeed;air=true;play(clips.Jump)
}
$('jump').onpointerdown=leap
$('jump').onclick=e=>{if(!e.detail)leap()}
window.onkeydown=e=>{if(dialog.open||inMovie())return;keys.add(e.code);if(e.code==='Space'&&!e.repeat)leap()}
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
 pitch=tilt(pitch+(e.clientY-drag[2])*.005)
 drag[1]=e.clientX;drag[2]=e.clientY
}
canvas.onlostpointercapture=()=>drag=null
$('interact').onclick=()=>{
 if(battle){
  if(state.phase==='retry')reset(state.round)
  else if(state.phase==='won'){
   if(story){if(savePoint(0,8))village()}
   else {openingTime=0;reset()}
  }
  return
 }
 if(!maze){
  if(story&&wind===1){if(savePoint(8,4))village();return}
  if(wind===1)location.assign('./hutan.html?area=labirin')
  else blowing=true
  return
 }
 if(story&&step===4){if(savePoint(4,6))location.replace(route(6));return}
 if(step===4){location.assign('./hutan.html?area=spark');return}
 const i=lab.nearby(x,z)
 if(i<0)return
 const next=lab.light(step,x,z)
 if(next>step&&savePoint(next)){
  cueStart=null
  step=next
  tip=step===4?'Semua peri sudah pulang. Terima kasih!':lanterns[i]+' menyala! Aku ikut, ya!'
 }else if(i<step)tip='Lampu ini sudah menyala.'
 else {
  tip='Mimi • Hmm… yuk, ingat lagi urutannya!'
  cueStart=performance.now()+1700
  $('bubble').textContent=tip
 }
 until=cueStart===null?t+2.4:0
}
function mazeFrame(dt){
 lab.arm.value=childRange*zoom
 dress.update(t)
 const near=lab.nearby(x,z),done=step===4
 const action=$('interact')
 action.hidden=!done&&(near<0||near<step||near===3&&step<3)
 const label=done?'Tolong Spark':near===3?'Pulang':near>=0?'Nyalakan '+lanterns[near]:''
 if(label!==action.textContent)action.textContent=label
 const count='★ '+min(3,step)+' / 3'
 if($('count').textContent!==count)$('count').textContent=count
 const goal=done?'Peri pulang':step===3?'Rumah peri':'Lentera'
 const msg=done?'Peri sudah pulang! Yuk, bantu Spark!':t<until?tip:step===3?'Antar peri ke rumah di bawah pohon ungu!':near===3?'Cari ketiga peri dulu, yuk!':help?'Ikuti panah ke '+lanterns[step]+'!':'Ingat urutannya? Lihat Buku kalau lupa!'
 showCue(msg)
 if($('quest').textContent!=='✦ '+goal)$('quest').textContent='✦ '+goal
 $('direction').style.display=help&&!done&&near!==step?'flex':'none'
 if(help&&!done){
  const [a,b]=lab.hint(x,z,step)
  $('needle').style.transform='rotate('+(atan2(a-x,z-b)+yaw-PI/2)+'rad)'
  const dest=lanterns[step]||'Rumah'
  if($('dest').textContent!==dest)$('dest').textContent=dest
 }
 fairies.forEach((f,i)=>{
  const [a,b]=lab.targets[done?3:i],follow=i<step&&!done
  const side=i===0?-1.13:i===1?1.13:0
  const u=follow?x+side*cos(yaw)+.59*sin(yaw):a+(done?i-1:-1.02)
  const v=follow?z-side*sin(yaw)+.59*cos(yaw):b+.89
  const k=follow?min(1,dt*5):1
  f.position.x+=(u-f.position.x)*k;f.position.z+=(v-f.position.z)*k
  f.position.y=(follow&&i===2?2.36:1.48)+.12*sin(t*3+i)
  f.rotation.y=follow?face:atan2(camera.position.x-u,camera.position.z-v)
  f.flutter(t)
 })
}

$('skipIntro').onclick=()=>{
 if(openingTime<openingLength)openingTime=openingLength
 else if(state.phase==='won')state.age=closingLength
 stop()
}
function battleFrame(){
 if(story&&night.stage===6){
  if(state.phase==='won')savePoint(2,7)
  else if(state.round!==night.count)savePoint(state.round)
 }
 const intro=openingTime<openingLength
 const closing=state.phase==='won'
 const movie=inMovie()
 movieHUD(!movie?'':intro?'Angin Misterius':state.age<4?'Spark bebas!':'Hadiah dari Spark')
 const wide=max(19.8,13.5/camera.aspect)
 const introShot=opening(openingTime)
 const finale=closing?ending(state.age):null
 const {flash,rounds}=fight
 const {phase,round,age,hearts,index}=state
 const won=phase==='won',retry=phase==='retry'
 const n=flash(state)
 $('actions').hidden=won||retry
 $('view').hidden=won
 $('stick').hidden=won||retry
 let msg=''
 if(phase==='watch')msg=n>=0?'✦ '+lanterns[n]+' ✦':age<1.35?'Mimi • Lihat urutannya dulu, ya!':'Lihat baik-baik…'
 if(phase==='play'){
  msg=age<state.until?state.notice:'Giliranmu! Injak sesuai urutan.  '+index+' / '+rounds[round].length
  const gap=hypot(x,z-fight.boss[1])-state.wave
  if(state.held>=0&&state.index===0)msg='Keluar dari lingkaran dulu, ya!'
  if(state.wave>0&&!state.hit&&gap<2.65&&gap>0)msg='Lompat sekarang!'
 }
 if(phase==='clear')msg='Bagus! Pusarannya mengecil!'
 if(phase==='mistake')msg='Mimi • Yuk, lihat lagi urutannya!'
 if(retry)msg='Ayo coba lagi dari ronde ini!'
 if(intro)msg=introShot.text
 if(won){
  msg=movie?finale.text:'Spark • Sekarang kita sahabat!'
  winFace??=atan2(sin(face),cos(face))
  hero.rotation.y=winFace*(1-ease(age,.25,3.55))+2*PI*finale.spin
  $('radiance').style.opacity=finale.flare
  if(finale.gown&&!celebrating){
   dress(forestLook(outfit,4));celebrating=true;face=0
  }
 }
 const write=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value}
 write('bubble',msg)
 write('quest',won?'✦ Spark bebas':'✦ Ronde '+(round+1)+' / 3')
 write('count',won?'★ 3 / 3':'♥'.repeat(hearts)+'♡'.repeat(5-hearts))
 $('hint').hidden=won||retry
 $('reset').hidden=story&&won
 $('interact').hidden=!retry&&!(won&&age>=closingLength)
 write('interact',won?(story?'Pulang ke desa':'Main lagi'):'Coba lagi')
 dress.update(t)
 fight.lit=animateBattle(state,t,x,z)
 if(intro){
  const {wide:k,swing}=introShot
  target.set(0,2.56-1.56*k,-5.3+6.55*k)
  const close=max(6.1,6.4/camera.aspect)
  orbit(camera,target,close*(1-k)+wide*k,(-.45+.61*swing)*(1-k),.12+.52*k,floor)
 }else if(won){
  const k=ease(age,0,4.1)
  const close=max(5.25,3.8/camera.aspect)
  target.set((x+.67)*k,1+.24*k,z*k+1.25*(1-k))
  orbit(camera,target,wide*zoom*(1-k)+close*k+.47*finale.spin,atan2(sin(yaw),cos(yaw))*(1-k)+.16*sin(PI*finale.spin),pitch*(1-k)+.11*k,floor)
 }else{
  target.set(0,1,1.25)
  orbit(camera,target,wide*zoom,yaw,pitch,floor)
 }
 update(t,0,0,camera)
 renderer.render(scene,camera)
}

const clock=new T.Clock(),target=new T.Vector3()
const floor=(_,z)=>height(z)
function simulate(dt){
 t+=dt
 if(battle&&openingTime<openingLength){
  openingTime=min(openingLength,openingTime+dt)
  play(clips.Idle);mixer.update(dt)
  return 0
 }
 const key=k=>Number(keys.has(k))
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
 pitch=tilt(pitch+(key('ArrowDown')-key('ArrowUp'))*dt)
 if(battle)pitch=max(.44,min(1.25,pitch))
 const a=dx+key('KeyD')-key('KeyA'),b=-dy+key('KeyW')-key('KeyS')
 const speed=battle&&!fight.canMove(state)?0:hypot(a,b),stride=dt*footSpeed(fast)/max(1,speed)
 if(speed>.09){
  const vx=cos(yaw)*a-sin(yaw)*b,vz=-sin(yaw)*a-cos(yaw)*b
  ;[x,z]=walk(x,z,x+vx*stride,z+vz*stride)
  const turn=atan2(vx,vz)-face
  face+=atan2(sin(turn),cos(turn))*min(1,dt*16)
 }
 const ground=height(z)
 if(battle&&air){
  jumpTime+=dt
  const arc=jumpPose(jumpTime,launchSpeed,gravity)
  y=arc.height;visualY=arc.visual
  if(arc.landed)air=false
 }else if(air){
  vy=fallSpeed(vy,dt);y+=vy*dt
  if(y<=ground){air=false;vy=0}
 }
 if(!air)y=ground
 play(air?clips.Jump:speed>.09?(fast?clips.Run:clips.Walk):clips.Idle)
 mixer.update(dt)
 if(battle)fight.advance(state,dt,x,y,z)
 return speed
}
document.addEventListener('visibilitychange',()=>{stop();clock.getDelta()})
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
renderer.setAnimationLoop(()=>{
 let elapsed=clock.getDelta()
 if(battle&&air&&jumpTime===0)elapsed=min(elapsed,(performance.now()-jumpStart)/1000)
 if(dialog.open||document.hidden)return
 if(battle&&!inMovie())monitorFrame(elapsed)
 // Keep movement and the wave in sync even when rendering drops below 20 fps.
 const dt=min(battle ? (inMovie() ? .2 : 1/15) : .05,elapsed)
 const steps=battle?fight.stepsFor(dt):1
 let speed
 for(let i=0;i<steps;i++)speed=simulate(dt/steps)
 const ground=height(z)

 hero.position.set(x,(battle?visualY:y)+.053,z);hero.rotation.y=face
 shade.position.set(x,ground+.075,z);shade.rotation.x=-PI/2+Math.atan((height(z-.1)-height(z+.1))*5)
 lamp.position.set(x,2.35+(battle?0:y),z+1)
 if(battle){battleFrame();return}
 const right=abs(z-6)<4.6?.77:1.28
 pet.position.x+=(x+right*cos(yaw)-pet.position.x)*min(1,dt*6)
 pet.position.z+=(z-right*sin(yaw)-.56-pet.position.z)*min(1,dt*6)
 pet.position.y=height(pet.position.z)+.07+.13*abs(sin(t*(speed>.09?10:2)))+(blowing&&wind<1?sin(PI*wind):0)
 pet.rotation.y=face+(blowing?wind*PI*4:0);pet.wave(t)
 orbit(camera,target.set(x,y+childFocus,z),childRange*zoom,yaw,pitch,floor)
 if(maze){
  mazeFrame(dt)
  update(t,step,0,camera);renderer.render(scene,camera)
  if(showOnEntry){
   showOnEntry=false
   cueStart=performance.now()
   showCue('')
  }
  return
 }
 let msg='Ikuti kunang-kunang yang paling terang!'
 if(step<trail.length){
  const [u,v]=trail[step],rx=u-x,rz=v-z
  const side=rx*cos(yaw)-rz*sin(yaw),ahead=-rx*sin(yaw)-rz*cos(yaw)
  if(hypot(rx,rz)<1.65&&savePoint(step+1))step++
  else if(ahead<0)msg='Ada cahaya di belakangmu!'
  else if(abs(side)>ahead*.48)msg=side>0?'Ke kanan, yuk! →':'← Coba ke kiri!'
 }
 const near=hypot(x-pathX(-19),z+19)<3.5
 $('interact').hidden=step!==trail.length||!near||blowing&&wind<1
 const action=wind===1?(story?'Buat mantel':'Masuk labirin'):'Tiup, Gusty!'
 if($('interact').textContent!==action)$('interact').textContent=action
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
