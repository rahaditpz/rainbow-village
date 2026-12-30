import {speak} from './dialogue.js'
import {bloom} from './garden.js'
import {petals,paintNames,potion} from './chapter.js?v=bara2'
import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {piece,fox} from './blaze.js'
import {fight,strike,light,burst,advance} from './chapter.js?v=bara2'
import {worldKey} from './save.js?v=rpg3'
const $=id=>document.getElementById(id),{PI,sin,cos,hypot,min,max}=Math
const trip=JSON.parse(localStorage.getItem(worldKey)||'null')
let stage=trip?.chapter
if(![9,10,11].includes(stage)){location.replace('./#lanjut');throw Error('Belum ada misi kuil')}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(49,1,.1,140)
const engine=new T.WebGLRenderer({canvas:$('world'),antialias:true})
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();engine.setPixelRatio(min(devicePixelRatio,1.4,1500/innerWidth));engine.setSize(innerWidth,innerHeight,false)}
window.onresize=resize;resize()
scene.background=new T.Color(0x28142e);scene.fog=new T.Fog(0x431c43,24,53)
const sun=new T.DirectionalLight(0xffefd9,2.15);sun.position.set(-6,12,6)
scene.add(sun,new T.HemisphereLight(0xffedff,0xf6929a,1.8))
const gold=0xffbd4c,fire=0xff4f24,slate=0x4b345a,blue=0x4fbfff,lemon=0xffdd42
function rock(x,y,z,r,h,c=slate,n=32){
 return piece(scene,c,x,y,z,r,h,r,new T.CylinderGeometry(1,1.05,1,n))
}
function hoop(x,y,z,r,c){
 let m=piece(scene,c,x,y,z,1,1,1,new T.TorusGeometry(r,.06,6,64))
 m.rotation.x=-PI/2;m.material.emissive.setHex(c);return m
}
function glow(x,y,z,c,k=1){
 let m=piece(scene,c,x,y,z,.33*k,.75*k,.33*k,new T.SphereGeometry(1,12,10))
 m.material.emissive.setHex(c);m.material.emissiveIntensity=.7;return m
}
const lava=rock(0,-1.65,-15,50,.6,0xe54521)
lava.material.emissive.setHex(0xcb2c10)
const center=-26
for(let [z,r] of [[0,6],[center,10]]){
 rock(0,-1,z,r,2)
 for(let d of [r-.16,r-.54,r*.52])hoop(0,.04,z,d,0xaa6740)
 for(let j=0;j<24;j++){
  let a=j*PI/12
  rock((r-1)*sin(a),.018,z+(r-1)*cos(a),.2,.04,gold,4)
  if(j%2||Math.abs(sin(a))<.31||cos(a)>.52)continue
  let x=(r+.9)*sin(a),b=z+(r+.9)*cos(a)
  rock(x,2,b,.7,7,0x6a4678,8);rock(x,5.4,b,.95,.42,gold,8);glow(x,6.4,b,fire,1.35)
 }
}
for(let j=0;j<80;j++){
 const a=j*2.4,r=20+5*sin(j)
 rock(r*sin(a),0,-13+r*1.55*cos(a),2.2,cos(a)>.65?4:15+11*cos(j*17),j%2?0x452144:0x5f304f,6)
}
const embers=new T.BufferGeometry(),dust=[]
for(let i=0;i<360;i++)dust.push(34*sin(i*17),i%15-3,22*cos(i*11)-15)
embers.setAttribute('position',new T.Float32BufferAttribute(dust,3))
const sparks=new T.Points(embers,new T.PointsMaterial({color:0xffd360,size:.095}));scene.add(sparks)
const torches=[0xff0022,0xffcf00,0x004bff].map((c,i)=>{
 const x=[-4,0,4][i],z=[0,-3,0][i]
 rock(x,.54,z,.55,1.1,0x765380,8);rock(x,1.12,z,.72,.17,gold)
 const gem=glow(x,1.7,z,c);gem.material=new T.MeshBasicMaterial({color:c});return gem
})
const stones=[-7.5,-11,-14.5].map((z,i)=>rock(0,-.6,z,1.56,1.2,0x976288,10))
const boss=fox(true);scene.add(boss);boss.scale.setScalar(2.32)
const storm=Array.from({length:8},(_,i)=>hoop(0,0,0,1,i%2?fire:gold))
const barrier=piece(scene,fire,0,0,0,3.4,3.4,3.4)
barrier.material.transparent=true;barrier.material.opacity=.26;barrier.material.depthWrite=false
const targets=petals.map(([x,z],i)=>{
 const g=new T.Group();scene.add(g);g.position.set(x,0,z)
 const flower=bloom(g,[0xff419c,0xfffaf0,0x21dcff][i])
 flower.rotation.x=-.75;flower.position.y=1;flower.scale.setScalar(1.18)
 const base=hoop(x,.11,z,1.48,0x55ffca);g.attach(base)
 g.userData.flower=flower
 return g
})
const slime=[]
for(let i of [-1,1]){
 let s=new T.Group();slime.push(s);scene.add(s)
 piece(s,0xf45064,0,.65,0,.95,.81,.93)
 for(let j of [-1,1])piece(s,0x442042,j*.29,.86,.82,.1,.155,.085)
}
const guard=piece(scene,blue,0,0,0,1.4,1.4,1.4)
guard.material.transparent=true;guard.material.opacity=.36;guard.material.depthWrite=false
const shade=rock(0,.028,0,.7,.04,0x28142e)
const ring=hoop(0,.12,center,1,fire)
const alerts=Array.from({length:3},()=>({warning:hoop(0,.14,0,1.85,fire),orb:piece(scene,fire,0,0,0,.49)}))
const beam=piece(scene,0xf59aff,0,0,0,.38),key=new T.Group()
beam.material.emissive.setHex(0xad38ff)
scene.add(key);key.position.set(0,1,-21)
piece(key,gold,0,.7,0,1,1,1,new T.TorusGeometry(.48,.145,8,24))
piece(key,gold,0,-.39,0,.14,.76,.14)
for(const h of [-.65,-1])piece(key,gold,.18,h,0,.31,.11,.11)

const colors=[0xff4455,0xffab34,lemon,0x62ff82,blue,0x9966ff,0xff7ddd]
const rays=colors.map(c=>hoop(0,0,0,1,c))
const ui=$('ui'),panel=$('panel'),player=new T.Group()
scene.add(player)
let mixer,clips,act,name='',t=0,pauseUntil=0,shield=0,shieldWait=0,hurt=0,life=5,misses=0,vy=0,
 x=0,z=3,y=0,joy=null,dx=0,dz=0,keys={},lit=0,lastTorch=-1,gate=0,energy=0,held=null,cd=0,
 b=fight(),shot=0,source=new T.Vector3(),end=new T.Vector3(),attack=0,clock=0,hit=false,attackPhase=1,cut=0,film='',won=false
const bossTrack='./sound/blaze.mp3'
const music=new Audio(stage===11?bossTrack:'./sound/stars.m4a')
music.loop=true
music.volume=.28
function syncMusic(){
 $('music').textContent=trip.muted?'♫ Mati':'♫ Aktif'
 if(trip.muted){music.pause();return}
 music.play().catch(err=>{
  if(err.name!=='AbortError')$('music').textContent='♫ Putar'
 })
}
$('music').onclick=()=>{
 trip.muted=!music.paused
 syncMusic()
 try{
  const current=JSON.parse(localStorage.getItem(worldKey))
  if(current?.chapter===stage)localStorage.setItem(worldKey,JSON.stringify({...current,muted:trip.muted}))
 }catch{say('Pilihan musik hanya berlaku di kuil ini.')}
}
window.addEventListener('pagehide',()=>music.pause())
function say(s,d=3){speak($('bubble'),s);$('bubble').style.opacity=1;pauseUntil=t+d}
function resetInput(){dx=dz=0;joy=held=null;keys={};$('nub').style.transform='';$('fire').textContent='Sihir'}
function dialog(title,body,buttons){
 resetInput()
 $('content').innerHTML='<h2>'+title+'</h2><p>'+body+'</p><div class="row"></div><a href="./#lanjut">Kembali ke desa</a>'
 for(let [text,fn] of buttons){
  let el=document.createElement('button');el.textContent=text
  el.onclick=()=>{panel.close();fn?.();syncMusic()}
  $('content').querySelector('.row').appendChild(el)
 }
 if(!panel.open)panel.showModal()
 if(title.startsWith("Mimi"))speak($('content').querySelector("p"),body,true)
}
panel.oncancel=e=>e.preventDefault()
function help(){dialog('Kuil Bara','Geser bulatan kiri. Sentuh obor merah, kuning, lalu biru. Lompat dari tepi batu saat berlari. Ketuk Sihir untuk menembak atau tahan agar lebih kuat.<br><br>Lingkaran api? Cepat menjauh atau pakai Perisai. Lompati gelombang. Saat Blaze terlindungi, racik hijau dari kuning dan biru. Saat badai datang, sentuh tiga bunga lalu ketuk Pelangi.',[['Lanjut']])}
$('help').onclick=help
const pad=$('stick')
function steer(e){
 if(e.pointerId!==joy)return
 let r=pad.getBoundingClientRect(),a=e.clientX-r.left-r.width/2,h=e.clientY-r.top-r.height/2,k=max(r.width*.32,hypot(a,h))
 dx=a/k;dz=h/k;$('nub').style.transform='translate('+dx*r.width*.3+'px,'+dz*r.width*.3+'px)'
}
pad.onpointerdown=e=>{joy=e.pointerId;pad.setPointerCapture(joy);steer(e)}
pad.onpointermove=steer;pad.onlostpointercapture=e=>{if(joy===e.pointerId){joy=null;dx=dz=0;$('nub').style.transform=''}}
window.onblur=resetInput
function play(n){
 if(n===name)return
 name=n;act?.fadeOut(.12);act=mixer.clipAction(clips.find(c=>c.name===n)).reset().fadeIn(.12).play()
}
function checkpoint(){
 if(!advance(worldKey,stage))throw Error('Checkpoint lama')
 stage++
 if(stage===11){music.src=bossTrack;syncMusic()}
}
function intro(){music.currentTime=0;film='intro';cut=0;resetInput();say('Blaze • Merah milikku! Bisa kau tangkap badaiku?',4.3)}
function reset(){
 x=y=vy=0;z=stage===11?-20:3
 life=misses>=2?7:5;lit=gate=attack=clock=shield=shieldWait=cd=hurt=shot=0;lastTorch=-1
 b=fight();beam.material.color.setHex(0xf59aff);beam.material.emissive.setHex(0xad38ff);film='';hit=false;attackPhase=1
 if(stage===11)intro()
}
function damage(){
 if(shield>0||hurt>0||film||panel.open)return
 life--;hurt=1.55
 if(life<=0){
  misses++
  dialog('Mimi menangkapmu!',misses>=2?'Aku tambahkan dua hati untukmu. Yuk, coba lagi!':'Kunci yang kamu dapat tetap aman.',[['Coba lagi',reset]])
 }else say('Awas! Keluar dari lingkaran api.',1.5)
}
function fireShot(){
 if(held===null)return
 let charged=t-held>.67;held=null;$('fire').textContent='Sihir'
 if(cd>0||film||panel.open)return
 const target=stage===11?boss:slime.find(s=>s.visible)
 if(stage===9||!target){say('Cari obor atau ikuti jalan batu!');return}
 if(stage===10&&z> -16){say('Seberangi lava dulu!');return}
 cd=.46;source.set(x,y+1,z);end.copy(target.position);end.y+=stage===11?2:.6;shot=.32
 player.rotation.y=atan(end.x-x,end.z-z);play('Magic')
 if(stage===10){gate+=charged?2:1;if(gate>=4)say('Ambil kunci emas di depan!',4);return}
 const phase=b.phase
 if(!strike(b,charged)){say(phase===2?'Racik hijau untuk membuka perisai!':'Sentuh tiga bunga lalu gunakan Pelangi!');return}
 if(phase!==b.phase){
  attack=clock=0;hit=false;attackPhase=b.phase
  say(b.phase===2?'Mimi • Racik hijau untuk memecah perisai!':'Mimi • Sentuh tiga bunga di arena!',5)
 }
}
const atan=Math.atan2
function hold(){if(!film&&!panel.open&&held===null)held=t}
$('fire').onpointerdown=e=>{$('fire').setPointerCapture(e.pointerId);hold()}
$('fire').onpointerup=fireShot
$('fire').onpointercancel=()=>{held=null;$('fire').textContent='Sihir'}
$('lift').onpointerdown=()=>{if(!film&&y===0&&vy===0)vy=9.6}
$('shield').onclick=()=>{if(!film&&shieldWait<=0){shield=2;shieldWait=4.5}}
function mix(drops=[]){
 const tint=['#f63758','#ffda21','#3078fa','#ff8c22','#a142c4','#32bf62']
 const color=potion(drops),full=drops.length===2,ok=color===5
 const swatch=i=>'<i style="--paint:'+(tint[i]||'#f4e9fa')+'"></i>'
 const hint=ok?'Hijau! Pecahkan perisai Blaze!':full?'Hampir! Coba kuning dan biru.':drops.length?'Pilih satu warna lagi.':'Pilih dua tetes. Waktu berhenti dulu.'
 const display='<span class="recipe">'+swatch(drops[0])+' + '+swatch(drops[1])+' = <b style="--paint:'+(tint[color]||'#ebe3f6')+';--fill:'+drops.length*45+'%"></b> '+(paintNames[color]||'?')+'</span>'+hint
 const buttons=full?ok?[['Gunakan sihir',()=>{
  b.green=true;beam.material.color.setHex(0x54ff97);beam.material.emissive.setHex(0x45ff83);say('Perisai pecah! Ayo tembak Blaze!')
 }]]:[['Coba lagi',()=>mix()]]:paintNames.slice(0,3).map((label,i)=>[['🔴 ','🟡 ','🔵 '][i]+label,()=>mix([...drops,i])])
 dialog('Racik sihir hijau',display,[...buttons,['Batal']])
}
$('paint').onclick=()=>{if(b.phase===2&&!b.green)mix();else say('Racik saat perisai merah muncul.')}
$('power').onclick=()=>{
 if(!burst(b)){say('Aktifkan tiga bunga saat badai berputar!');return}
 film='win';cut=0;resetInput();say('Ledakan Pelangi!',2.5)
}
window.onkeydown=e=>{
 if(panel.open||film||e.repeat)return
 keys[e.code]=true
 if(e.code==='Space')$('lift').onpointerdown()
 if(e.code==='KeyJ')hold()
 if(e.code==='KeyK')$('shield').click()
 if(e.code==='KeyR')$('paint').click()
 if(e.code==='KeyU')$('power').click()
}
window.onkeyup=e=>{keys[e.code]=false;if(e.code==='KeyJ')fireShot()}
function move(dt){
 let u=dx+(keys.KeyD||0)-(keys.KeyA||0),v=dz+(keys.KeyS||0)-(keys.KeyW||0)
 let speed=hypot(u,v),k=dt*(stage===11?6.6:5.4)/max(1,speed)
 if(speed>.08){x+=u*k;z+=v*k;player.rotation.y=atan(u,v)}
 if(stage===11){
  const f=max(1,hypot(x,z-center)/9.45)
  x/=f;z=center+(z-center)/f
 }else if(stage===9){
  const f=max(1,hypot(x,z)/5.7)
  x/=f;z/=f
 }
 if(stage===10&&z< -22)z=-22
 const floor=hypot(x,z)<6.05||hypot(x,z-center)<10.05||stones.some(s=>hypot(x-s.position.x,z-s.position.z)<1.6)
 const beforeY=y
 vy-=22*dt;y+=vy*dt
 if(y<=0&&vy<=0&&floor&&beforeY>=0){y=0;vy=0}
 if(y<-.85){x=y=vy=0;z=-4;say('Mulai lagi dari tepi. Jalan sambil lompat!')}
 if(stage===9){
  let n=torches.findIndex(o=>hypot(x-o.position.x,z-o.position.z)<1.27)
  if(n>=0&&lastTorch!==n){
   lit=n===lit?lit+1:n===0?1:0
   if(lit===3){checkpoint();say('Kunci pertama! Lompat ke batu di depan.',4)}
   else say(lit?'Bagus! Berikutnya '+(lit===1?'kuning':'biru')+'.':'Mulai dari merah lagi, ya.')
  }
  lastTorch=n
 }
 if(stage===10){
  slime.forEach((s,i)=>{
   s.visible=gate<(i+1)*2
   if(!s.visible)return
   s.position.set((i?1:-1)*(2+1.6*cos(t*1.7)),.25*Math.abs(sin(t*3)),-19+sin(t*1.2+i))
   if(hypot(x-s.position.x,z-s.position.z)<1.3&&y<.6)damage()
  })
  if(gate>=4&&hypot(x,z+21)<1.6){checkpoint();reset()}
 }
 if(stage===11&&b.phase===3){
  targets.forEach((m,i)=>{if(hypot(x-m.position.x,z-m.position.z)<1.7&&!(b.lights&(1<<i))){light(b,i);say(b.lights===7?"Lengkap! Ketuk Ledakan Pelangi!":"Bagus! Cari bunga berikutnya.",2)}})
 }
 play(y>0?'Jump':shot>0?'Magic':speed>.08?'Run':'Idle')
}
function hazards(dt){
 clock+=dt
 const period=b.phase===1?3.65:b.phase===2?3.2:2.8
 if(clock>=period){
  clock=0;attack++;hit=false;attackPhase=b.phase
  alerts.forEach(({warning},i)=>warning.position.set(x+(i===1?-3:i===2?3:0),.11,z+(i===0?0:-.6)))
 }
 const pulse=attackPhase===2&&attack%2===0
 ring.visible=!!attack&&pulse&&clock<2.65
 if(ring.visible){
  let radius=.3+clock*5.75;ring.scale.setScalar(radius)
  if(!hit&&Math.abs(hypot(x,z-center)-radius)<.6&&y<.55){hit=true;damage()}
 }
 alerts.forEach(({warning,orb},i)=>{
  warning.visible=!!attack&&!pulse&&clock<1.85&&(attackPhase!==1||i===0||attack%2===0)
  orb.visible=warning.visible
  if(warning.visible){
   orb.position.copy(warning.position);orb.position.y=9*(1-clock/1.85)+.36
   warning.material.emissiveIntensity=.7+.6*sin(clock*12)
   if(clock>=1.64&&hypot(x-warning.position.x,z-warning.position.z)<1.86&&y<.8)damage()
  }
 })
 if(b.phase===3&&hypot(x,z-center)<2.5)damage()
}
function update(dt){
 if(!film){
  t+=dt;shield-=dt;shieldWait-=dt;hurt-=dt;cd-=dt;shot-=dt
  move(dt)
  if(stage===11&&!film)hazards(dt)
 }else cut+=dt
 const now=t+cut,win=film==='win',battle=stage===11
 boss.visible=battle
 boss.position.set(win?0:2*sin(now*.83),.85+.25*sin(3*now),center-1.8)
 if(b.phase===3)boss.position.set(0,1.6,center)
 boss.wave(now);boss.rotation.y=.23*sin(now)
 if(win)boss.scale.setScalar(max(.64,2.32-max(0,cut-2)*.74))
 storm.forEach((m,i)=>{
  m.visible=battle&&(!win||cut<2.5)
  const k=(i/8+now*.65)%1,r=(.36+k*1.8)*(b.phase===3?1.6:1)
  m.scale.setScalar(r);m.position.copy(boss.position);m.position.y+=k*(b.phase===3?6:1.75)-.7
  m.rotation.z=now+i;m.rotation.y=.29*sin(i+now)
 })
 rays.forEach((m,i)=>{
  m.visible=win&&cut<3.4
  if(m.visible){
   const r=.12+((cut*5+i*.48)%13)
   m.scale.setScalar(r);m.position.set(0,.25+i*.17,center)
   m.rotation.y=sin(i+cut)*.23
  }
 })
 barrier.visible=b.phase===2&&!b.green
 barrier.position.copy(boss.position);barrier.position.y+=2
 torches.forEach((o,i)=>{o.rotation.y=now;o.position.y=(i<lit?2.6:1.8)+.12*sin(now*3+i)})
 stones[1].position.x=1.18*sin(now*1.35)
 key.visible=stage===10&&gate>=4;key.rotation.y=now*3
 targets.forEach((m,i)=>{m.visible=b.phase===3&&!(b.lights&(1<<i));m.userData.flower.position.y=1+.18*sin(now*3+i)})
 if(stage!==10)slime.forEach(o=>o.visible=false)
 sparks.position.y=sin(now*.45)
 player.position.set(x,y,z);shade.position.set(x,.045,z);player.visible=hurt<=0||sin(t*22)>.0
 guard.position.set(x,y+1,z);guard.visible=shield>0
 beam.visible=shot>0&&!film
 if(beam.visible)beam.position.lerpVectors(source,end,1-shot/.32)
 if(film){
  ring.visible=false;alerts.forEach(o=>{o.warning.visible=o.orb.visible=false})
  player.visible=false
  const a=win?cut*.96:cut*.43-1,r=win?max(4,10-cut):10.5
  cam.position.set(r*sin(a),win?max(1.8,6-cut):4.6,r*cos(a)+center-1.8)
  cam.lookAt(0,win?max(1.6,3.2-cut*.35):3.2,center-1.8)
  if(!win&&cut>4.3){film='';cut=0;say('Sihir untuk menyerang. Hindari lingkaran api!',4)}
  if(win&&cut>2.55&&cut-dt<=2.55)say('Mimi • Lihat! Blaze ternyata rubah kecil!',5)
  if(win&&cut>6.5&&!won){
   won=true;checkpoint();location.replace('./#lanjut')
  }
 }else{
  const scale=max(1,1.34/cam.aspect)
  if(battle){
   cam.position.set(0,16*scale,center+15*scale)
   cam.lookAt(0,.6,center+1)
  }else{
   cam.position.set(x*.56,10*scale,z+9*scale)
   cam.lookAt(x*.56,0,z-2.6)
  }
 }
 mixer.update(dt);ui.classList.toggle('movie',!!film)
 $('life').textContent='♥'.repeat(max(0,life))
 $('bar').hidden=!battle;$('hp').style.width=b.hp+'%'
 $('title').textContent=stage===9?'Obor · 🔴 🟡 🔵  '+lit+'/3':stage===10?'Kunci 1/2 · Lewati lava & usir slime':
 'Blaze · '+(b.phase===3?b.lights===7?'Bunga 3/3':('Bunga '+[1,2,4].filter(v=>b.lights&v).length+'/3 · '+['kiri','bawah','kanan'].filter((_,i)=>!(b.lights&(1<<i))).join(' · ')):barrier.visible?'Racik hijau':'Fase '+b.phase)
 $('shield').disabled=shieldWait>0;$('shield').textContent=shieldWait>0?'Tunggu '+Math.ceil(shieldWait):'Perisai'
 $('paint').disabled=!barrier.visible
 $('fire').textContent=held===null?'Sihir':t-held>.67?'Lepas!':'Isi…'
 $('power').classList.toggle('ready',b.lights===7)
 $('power').textContent=b.lights===7?'Ledakan Pelangi!':b.phase===3?'Cari bunga':'Pelangi '+Math.min(99,b.charge)+'%'
 if(!film&&t>pauseUntil)$('bubble').style.opacity=0
 engine.render(scene,cam)
}
let previous=0
function frame(ms){
 const dt=min(.05,(ms-previous)/1000);previous=ms
 if(!panel.open&&!won)update(dt)
 requestAnimationFrame(frame)
}
async function start(){
 const model=await new GLTFLoader().loadAsync('./'+['Cilik','Muda','Pelangi'][trip.rank]+'-motion.glb')
 clips=model.animations;model.scene.scale.setScalar([1,.8,.69][trip.rank]);player.add(model.scene)
 mixer=new T.AnimationMixer(model.scene);play('Idle');reset();say("Ikuti petunjuk di atas!",2);update(0)
 dialog(stage===11?'Blaze • Badai Merah':'Kuil Bara',stage===9?'Cari dua kunci untuk menantang Blaze. Dekati obor merah, kuning, lalu biru.':stage===10?'Lompat sambil berlari untuk melewati lava. Tembak dua slime di seberang.':'Ketuk atau tahan Sihir. Hindari tanda merah. Buka Buku kalau bingung.',[['Mulai']])
 requestAnimationFrame(frame)
}
start().catch(err=>{console.error(err);dialog('Kuil belum terbuka','Coba muat lagi ya.',[['Coba lagi',()=>location.reload()]])})
