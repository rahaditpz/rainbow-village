import {missionArt} from "./garden.js"
import {worldKey,validTrip,backupButtons} from './save.js?v=bara1'
import {steps,trail} from './chapter.js?v=guide1'
import {piece,fox} from './blaze.js'
import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {build,places,ground,island,level,river,shore,obstacles,landmarks} from './land.js'
const $=id=>document.getElementById(id),{sin,cos,hypot,atan2,abs,min,max,PI}=Math,clamp=(v,a,b)=>min(b,max(a,v))
const icons={
palette:'M12 3A9 9 0 1 0 12 21Q15 21 14 18Q13 15 16 15H18C24 15 21 3 12 3ZM7 11v.1M10 7v.1M15 7v.1M18 11v.1',
map:'M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2zM9 3v16M15 5v16',
book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
music:'M9 17V5l11-2v12M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M20 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
run:'M13 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 10l4-3 5 2-3 6-3 4H2m8-4 5 2 2 5M13 9l3 4 5-1',
car:'M3 18v-6l3-7h12l3 7v6zM3 12h18M6 15h2m8 0h2M5 18v2m14-2v2',
fly:'M12 20Q1 18 2 4q10 1 10 16Q23 18 22 4q-10 1-10 16M7 11l5 9 5-9',
jump:'M12 20V4m-7 7 7-7 7 7M3 19v2h4m10 0h4v-2',
camera:'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'}
function button(id,label){let el=$(id);el.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[el.dataset.icon]+'"/></svg>'+label}
document.querySelectorAll('[data-icon]').forEach(e=>button(e.id,e.textContent))
let timeout
function say(msg,ms=3500){clearTimeout(timeout);$('bubble').textContent=msg;$('bubble').style.opacity=1;timeout=setTimeout(()=>$('bubble').style.opacity=0,ms)}
const renderer=new T.WebGLRenderer({antialias:true,canvas:$('world'),powerPreference:'high-performance'})
let scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.08,650)
function resize(){renderer.setPixelRatio(min(devicePixelRatio,1.5,1500/innerWidth));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
window.onresize=resize;resize()
scene.background=new T.Color(0x8cdbff);scene.fog=new T.FogExp2(0xb3e4ff,.0037)
let sky=new T.Mesh(new T.SphereGeometry(510,32,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 dir;void main(){float h=normalize(dir).y;gl_FragColor=vec4(mix(vec3(.92,.93,1.),vec3(.19,.64,.99),smoothstep(-.12,.52,h)),1.);}'}))
scene.add(sky,new T.HemisphereLight(0xfff8ff,0xffdfef,1.91))
let sun=new T.DirectionalLight(0xfff4d9,2.08);sun.position.set(-45,78,44);scene.add(sun)
let animate=build(scene),hero=new T.Group(),vehicle=new T.Group(),shadow=new T.Mesh(new T.CircleGeometry(1,36),new T.MeshBasicMaterial({color:0x35154c,transparent:true,opacity:.19,depthWrite:false}))
shadow.rotation.x=-PI/2;scene.add(hero,vehicle,shadow)
// Only foreground scenery is stippled. Never push the orbit camera towards the player.
const orbitRadius={value:5}
scene.traverse(o=>{
 if(!o.isInstancedMesh)return
 o.material.onBeforeCompile=shader=>{
  shader.uniforms.orbitRadius=orbitRadius
  shader.fragmentShader='uniform float orbitRadius;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   float depth=vViewPosition.z;
   float cut=1.0-smoothstep(orbitRadius-0.55,orbitRadius,depth);
   float radius=length(vViewPosition.xy*vec2(1.0,0.69));
   float fade=cut*(1.0-smoothstep(0.93,1.58,radius));
   if(fade>0.0 && fract(dot(floor(gl_FragCoord.xy),vec2(0.5,0.241)))<fade*0.95)discard;
  `)
 }
})
let saving=true,saveWarning=false
function rememberTrip(){
 if(!model||loading||!saving)return false
 try{localStorage.setItem(worldKey,JSON.stringify({chapter,x,y,z,yaw,pitch,facing,rank,car,fast,flying,goal,visited:[...visited],zoom,muted}));return true}catch{
 if(!saveWarning)say('Progres belum tersimpan. Periksa penyimpanan browser.',5500)
 saveWarning=true;return false
 }
}
$('studio').onclick=()=>{
 if(loading)return
 const games=['Color Lab','Sweet Bakery','Magic Lab','Fashion Studio','Bengkel Pelangi','Album & teman']
 const icons=['🎨','🧁','🔮','👗','🚙','🏡']
 show('<h2>Studio Pelangi</h2><div class="studios">'+games.map((name,i)=>'<a href="./studio.html?v=guide1&mode='+i+'"><span aria-hidden="true">'+icons[i]+'</span>'+name+'</a>').join('')+'</div>')
 for(const link of panel.querySelectorAll('.studios a'))link.addEventListener('click',rememberTrip)
}
window.addEventListener('pageshow',ev=>{
 if(ev.persisted){
  try{
   const saved=JSON.parse(localStorage.getItem(worldKey))
   chapter=saved?.chapter??chapter
   muted=saved?.muted??muted
   $('audio').classList.toggle('on',!muted)
   if(muted)music.pause()
  }catch{}
  if(panel.open)panel.close()
  clear();last=performance.now()
  if(!muted)song()
 }
})
let tires=[]
function auto(g,c,x,y,z,w,h,d){
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.45}));m.position.set(x,y,z);m.scale.set(w,h,d);vehicle.add(m);return m}
const orb=new T.SphereGeometry(1,24,15)
auto(orb,0xff548b,0,.69,0,1.16,.59,1.98)
auto(orb,0x81deff,0,1.04,-.21,.93,.91,1.13)
auto(orb,0xff78ad,0,1.74,-.26,.92,.32,1.05)
for(let s of [-1,1]){
 auto(orb,0xffe97c,s*.63,.79,1.57,.25,.22,.15)
 auto(orb,0xff334e,s*.62,.75,-1.61,.23,.15,.16)
 auto(orb,0xff88b4,s*.44,2.08,-.36,.19,.41,.19).rotation.z=-s*.28
 for(let side of [-1,1]){
 let m=auto(new T.CylinderGeometry(1,1,1,24),0x453751,s*.96,.47,side*1.04,.46,.34,.46);m.rotation.z=PI/2
 let hub=auto(orb,0xffe6b6,s*1.15,.47,side*1.04,.08,.29,.29);tires.push(hub)
 }}
const names=['Cilik','Muda','Pelangi'],models=[],loader=new GLTFLoader()
let x=0,z=15,y=ground(x,z),yaw=0,pitch=.15,facing=0,vy=0,rank=0,model,action,kind='',mix,car=false,fast=true,flying=false,drop=false,air=false,boost=0,age=0,goal=-1,visited=new Set(),zone=-1,loading=false,zoom=1,muted=true
let music=new Audio();music.loop=true;music.volume=.31
function song(){let track=places[max(0,zone)][6];if(music.dataset.song!==track){music.dataset.song=track;music.src='./sound/'+track+'.m4a'}if(!muted)music.play().catch(()=>{})}
$('audio').onclick=()=>{muted=!muted;$('audio').classList.toggle('on',!muted);if(muted)music.pause();else song();say(muted?'Musik mati':'Musik menyala',1200)}
function play(name,once=false,start=0){
 if(kind===name)return
 let clip=model.animations.find(a=>a.name===name);if(!clip)return
 if(action)action.fadeOut(.16)
 kind=name;action=mix.clipAction(clip).reset();action.time=start;action.clampWhenFinished=once;action.setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity);action.fadeIn(.16).play()
}
function home(){x=0;z=15;y=ground(x,z);yaw=0;pitch=.18;zoom=1;vy=0;facing=0;air=flying=drop=car=false;controls()}
async function change(i){
 if(loading)return
 loading=true;$('loading').style.display='grid';$('progress').textContent='Menyiapkan Penjaga '+names[i]+'…'
 try{
 let glb=models[i]??=await loader.loadAsync('./'+names[i]+'-motion.glb')
 if(i<2&&(island(x,z)<28&&y>48||!allowed(x,z,i)))home()
 rank=i;car=flying=drop=false;air=y>floor(x,z)+.05;vy=0
 hero.clear();model=glb;hero.add(glb.scene);mix=new T.AnimationMixer(glb.scene);kind='';action=null;play('Idle');mix.update(.2)
 $('rank').textContent='Penjaga '+names[i];$('portrait').src=names[i]+'.png'
 controls();$('loading').style.display='none';say(['Geser bulatan kiri untuk jalan. Seret langit untuk melihat.','Ketuk Lompat dua kali untuk melompat lebih tinggi!','Ketuk Terbang. Tahan Naik untuk menuju awan!'][i],5400)
 }catch(err){console.error(err);$('progress').textContent='Belum berhasil dimuat. Ketuk untuk coba lagi.';$('progress').onclick=()=>change(i)}
 finally{loading=false}
}
function controls(){
 $('fly').style.display=rank===2&&!car?'flex':'none';button('fly',flying?'Jatuh':'Terbang')
 button('run',flying?'Turun':car?'Turbo':fast?'Lari':'Jalan');$('run').classList.toggle('on',fast&&!flying)
 button('jump',flying?'Naik':car?'Keluar':'Lompat');button('car',car?'Turun':'Mobil')
 $('car').style.display=flying||car?'none':'flex';vehicle.visible=car;hero.visible=!car
}
function allowed(a,b,r=rank){
 if(r===0&&(hypot(a+103,b+101)<26||hypot(a,b+119)<43))return false
 return true
}
let keys={},stickX=0,stickY=0,joy=null,drag=null,rise=false,lower=false
const panel=$('panel')
function clear(){keys={};stickX=stickY=0;rise=lower=false;joy=drag=null;$('nub').style.transform=''}
window.onblur=clear
function show(html,atlas=false){clear();panel.className=atlas?'atlas':'';$('content').innerHTML=html;panel.showModal()}
$('close').onclick=()=>panel.close()
$('avatar').onclick=()=>{show('<h2>Pilih Penjaga</h2><div class="choices">'+names.map((n,i)=>'<button data-id="'+i+'" class="'+(rank===i?'primary':'')+'"><img src="'+n+'.png">'+n+'<small>'+['Jalan & mobil','Lompat dua kali','Terbang bebas'][i]+'</small></button>').join('')+'</div><p>Semua Penjaga bisa dicoba di sini.</p>')
 panel.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>{panel.close();change(+el.dataset.id)})}
$('book').onclick=()=>{show('<h2>Buku Petualangan</h2><div class="guide"><p><b>Bab 1 · Urutan cerita</b><br>'+trail.map(([,title],i)=>(i+1)+'. '+title).join(' → ')+'</p><p><b>Langkahmu</b> '+steps[chapter][1]+'</p><p><b>Cara lanjut</b> Ketuk tombol di bawah Studio. Ikuti panah emas, lalu ketuk nama misi saat sudah dekat. Buka nama misi untuk membaca petunjuk Mimi. Setelah memasuki kuil, buka Buku di sana untuk belajar bertarung.</p><p><b>Studio</b> Ketuk Studio di bawah wajahmu untuk bermain warna, membuat kue, mendandani boneka, menetaskan telur, atau menghias mobil. Ketuk ← Studio lalu Ke desa 3D untuk lanjut jalan-jalan.</p><p><b>7 kristal jelajah (boleh dilewati)</b> Buka Peta dan ketuk nama tempat. Ikuti panah kecil. Dekati kristal emas yang melayang.</p><p><b>Bergerak</b> Geser bulatan kiri. Sambil berlari, ketuk Lompat. Sentuh Lari untuk ganti ke Jalan. Di komputer pakai WASD dan spasi.</p><p><b>Melihat</b> Seret layar ke samping atau atas dan bawah. Ketuk kamera untuk mengubah jarak.</p><p><b>Ganti Penjaga</b> Ketuk wajah di kiri atas. Pilih Muda untuk menjelajah gua dan puncak. Tekan Lompat lagi di udara untuk melompat dua kali.</p><p><b>Ke awan</b> Pilih Pelangi lalu Terbang. Tahan Naik atau Turun. Ketuk Jatuh di atas pulau untuk mendarat. Di komputer tahan spasi atau Shift.</p><p><b>Mobil</b> Naik di tanah. Lewati sungai lewat jembatan. Ketuk Keluar untuk berjalan lagi.</p><p>Progres disimpan otomatis di browser ini. Buat cadangan sebelum menghapus data browser atau pindah tablet.</p></div><div class="saves"><button id="backup">Unduh cadangan</button><label>Pulihkan cadangan<input id="restore" type="file" accept=".json,application/json"></label></div><p id="saveNote" role="status"></p><button id="reset">Kembali ke desa bila tersangkut</button>')
 backupButtons(keep=>keep===false?(saving=false):rememberTrip())
 $('reset').onclick=()=>{panel.close();home()}}
$('map').onclick=()=>{
 show('<img src="map.png" alt="Pilih tujuan di Rainbow Village">'+places.map(([n,,,a,b],i)=>'<button class="pin" aria-label="'+n+'" data-id="'+i+'" style="left:'+a+'%;top:'+b+'%">'+(visited.has(i)?'<span style="background:white;border-radius:100%;padding:.2em">⭐</span>':'')+'</button>').join('')+'<i class="me" style="left:'+(y>63&&island(x,z)<28?85:clamp(50+x*.255,3,97))+'%;top:'+(y>63&&island(x,z)<28?22:clamp(60+z*(z<0?.36:.205),3,97))+'%"></i>',true)
 panel.querySelectorAll('.pin').forEach(el=>el.onclick=()=>{goal=+el.dataset.id;panel.close();let p=places[goal];say(rank<p[5]?'Ketuk wajahmu. Pilih Penjaga '+names[p[5]]+'!':'Ikuti panah ke '+p[0]+'!')})
}
$('view').onclick=()=>{zoom=zoom===1?1.65:zoom===1.65?.74:1;say(zoom===1?'Jarak biasa':zoom>1?'Kamera jauh':'Kamera dekat',1000)}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('game').requestFullscreen()}catch{say('Coba putar layar ke samping, ya!')}}
function drive(){if(air||flying)return;car=!car;controls();say(car?'Yuk, susuri jalan!':'Ayo jalan lagi!',1600)}
$('car').onclick=drive
function flight(){
 if(rank!==2||car)return
 flying=!flying;drop=!flying;age=0;vy=0;air=true;controls()
 if(flying){play('FlightStudy',true);say('Tahan Naik untuk terbang tinggi!')}
 else {kind='';play('FlightStudy',true,4.57)}
}
$('fly').onclick=flight
function jump(){
 if(flying)return
 if(car){drive();return}
 if(!air||rank>0&&boost===1&&!drop){vy=10;boost=air?2:1;air=true;kind='';play('Jump',true)}
}
for(let id of ['run','jump']){
 let e=$(id);e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId)
 if(flying){if(id==='jump')rise=true;else lower=true}
 else if(id==='jump')jump();else{fast=!fast;controls()}}
 e.onlostpointercapture=()=>{if(id==='jump')rise=false;else lower=false}
}
const stick=$('stick')
function steer(e){
 if(e.pointerId!==joy)return
 let b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,L=max(b.width*.34,hypot(dx,dy))
 stickX=dx/L;stickY=-dy/L;$('nub').style.transform='translate('+stickX*b.width*.29+'px,'+-stickY*b.width*.29+'px)'
}
stick.onpointerdown=e=>{joy=e.pointerId;stick.setPointerCapture(joy);steer(e)};stick.onpointermove=steer
stick.onlostpointercapture=e=>{if(e.pointerId===joy){joy=null;stickX=stickY=0;$('nub').style.transform=''}}
$('world').onpointerdown=e=>{drag=e;$('world').setPointerCapture(e.pointerId)}
$('world').onpointermove=e=>{if(e.pointerId!==drag?.pointerId)return;yaw-=(e.clientX-drag.clientX)*.006;pitch=clamp(pitch+(e.clientY-drag.clientY)*.005,-1.21,1.32);drag=e}
$('world').onlostpointercapture=()=>drag=null
window.onkeydown=e=>{if(panel.open||loading||chapter===12)return;keys[e.code]=1;if(e.repeat)return
 if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyF')flight();if(e.code==='KeyM')$('map').click();if(e.code==='KeyC')drive()}
window.onkeyup=e=>keys[e.code]=0
const floor=(a,b)=>island(a,b)<25.9&&y>=77.8?78:ground(a,b)
let warn=0
function move(a,b){
 let h=floor(a,b)
 if(shore(a,b)>.946&&!flying||shore(a,b)>1.16)return
 if(y<ground(a,b)+4&&abs(a-river(b))<5.6&&abs(b)>4.7&&b>-87){if(!warn){say('Lewati sungai lewat jembatan!');warn=3}return}
 if(!allowed(a,b)){if(!warn){say('Ketuk wajahmu dan pilih Penjaga Muda!');warn=3}return}
 if(!flying&&y<78&&y>51&&island(a,b)<26*(y-51)/27)return
 if(obstacles.some(([u,v,r,hi,lo])=>y<hi&&y+2>lo&&hypot(a-u,b-v)<r+(car?1.14:.46)))return
 x=a;z=b
}
let elapsed=0
function tick(dt){
 elapsed+=dt;warn=max(0,warn-dt);age+=dt;animate(elapsed)
 yaw+=((keys.ArrowLeft||0)-(keys.ArrowRight||0))*dt*2
 pitch=clamp(pitch+((keys.ArrowDown||0)-(keys.ArrowUp||0))*dt,-1.21,1.32)
 let u=stickX+(keys.KeyD||0)-(keys.KeyA||0),v=stickY+(keys.KeyW||0)-(keys.KeyS||0),mag=hypot(u,v),walking=mag>.09
 let speed=(flying?24:car?fast?26:14:fast?9:4.5)*dt/max(1,mag)
 if(walking){
 let dx=u*cos(yaw)-v*sin(yaw),dz=-v*cos(yaw)-u*sin(yaw),angle=atan2(dx,dz)
 facing+=atan2(sin(angle-facing),cos(angle-facing))*min(1,dt*(car?8:16))
 move(x+dx*speed,z);move(x,z+dz*speed)
 }
 let h=floor(x,z)
 if(flying){
 let up=rise||keys.Space,down=lower||keys.ShiftLeft||keys.ShiftRight
 vy+=((up?22:down?-22:age<.9?8:0)-vy)*min(1,dt*6)
 y=clamp(y+vy*dt,h+.12,115)
 if(island(x,z)<26&&y>50&&y<78)y=78
 if(age>1.01)play('Fly')
 if(down&&y<=h+.14){flying=false;air=true;vy=0;controls()}
 }else{
 if(air||y>h+.47){air=true;vy=max(-39,vy-24*dt);y+=vy*dt
 if(y<=h){
 air=drop=false;boost=vy=0;y=h
 if(shore(x,z)>.946||abs(x-river(z))<5.6&&abs(z)>4.7&&z>-87){
  for(let j=0;j<100&&shore(x,z)>.92;j++){x*=.987;z*=.987}
  if(abs(x-river(z))<6)x=river(z)+9
  y=ground(x,z);say('Mimi membantumu ke tepi air!')
 }
}}
 else {y=h;vy=0;boost=0}
 if(!air)play(walking?fast?'Run':'Walk':'Idle')
 else if(!drop)play('Jump',true)
 }
 hero.position.set(x,y,z);hero.rotation.y=facing;vehicle.position.copy(hero.position);vehicle.rotation.y=facing
 mix.update(dt)
 shadow.position.set(x,h+.085,z);shadow.scale.set(car?1.55:.85,car?2:.63,1);shadow.visible=y<h+6
 let near=0,dist=Infinity
 places.forEach((p,i)=>{
 let d=hypot(x-p[1],z-p[2],y-level(p[1],p[2]))
 if(d<dist){dist=d;near=i}
 if(d<3.25&&rank>=p[5]){
 if(goal===i)goal=-1
 if(!visited.has(i)){visited.add(i);rememberTrip();landmarks[i].visible=false;$('count').textContent='★ '+visited.size+' / 7';say(visited.size===7?'Hebat! Tujuh kristal sudah lengkap!':'Kristal '+p[0]+' ditemukan!')}
 }})
 if(zone!==near){zone=near;$('place').textContent=places[zone][0];if(!muted)song()}
 $('direction').style.display=goal<0?'none':'flex'
 if(goal>=0){
 let [n,a,b]=places[goal],dy=level(a,b)-y
 $('needle').style.transform='rotate('+(atan2(a-x,z-b)+yaw-PI/2)+'rad)'
 $('dest').textContent=n+' · '+Math.round(hypot(a-x,b-z))+' m'+(goal===6&&dy>2?' · Naik '+Math.ceil(dy)+' m':'')
 }
 let target=new T.Vector3(x,y+(car?1.05:[1.07,1.41,1.69][rank]),z)
 let range=(car?8:flying?8.2:[4.85,6,7.1][rank])*zoom
 // Pitch changes sight direction independently once the orbit reaches ground.
 orbitRadius.value=range
 let elevation=pitch
 for(let j=0;j<4;j++){
  const bx=x+sin(yaw)*cos(elevation)*range,bz=z+cos(yaw)*cos(elevation)*range
  const groundLimit=Math.asin(clamp((floor(bx,bz)+.26-target.y)/range,-1,.975))
  elevation=max(elevation,groundLimit)
 }
 camera.position.set(x+range*sin(yaw)*cos(elevation),target.y+range*sin(elevation),z+range*cos(yaw)*cos(elevation))
 camera.rotation.set(-pitch,yaw,0,'YXZ')
 hero.visible=!car;vehicle.visible=car
 sky.position.copy(camera.position)
}
let freeRoam=false,chapter=0,filmTime=0,previous=-1
const questArt=missionArt(scene)
const guideLight=new T.Group()
scene.add(guideLight)
const orbStory=piece(guideLight,0xffcf50,0,0,0,.55,.95,.55,new T.OctahedronGeometry())
orbStory.material.emissive.setHex(0xa04c09)
const halo=piece(guideLight,0xfff3af,0,0,0,1,1,1,new T.TorusGeometry(.91,.045,8,32))
const friend=fox(false);scene.add(friend);friend.scale.setScalar(.55)
const portal=new T.Group();scene.add(portal)
portal.position.set(-57,ground(-57,-67),-78)
piece(portal,0xf97827,0,2,0,1,1,1,new T.TorusGeometry(2,.29,12,40))
piece(portal,0x912653,0,2,0,1.96,1.96,.25)
for(let s of [-1,1]){
 piece(portal,0x70394d,s*2,1.5,0,.45,1.5,.55,new T.BoxGeometry(2,2,2))
 piece(portal,0xffaa22,s*2,3.25,0,.53,.87,.53).material.emissive.setHex(0xfa4a04)
}
piece(portal,0xffbc3b,0,4.2,0,.6,.6,.25)
const reds=[]
scene.traverse(m=>{
 if(!m.isInstancedMesh||!m.instanceColor)return
 const c=new T.Color(),p=new T.Matrix4()
 for(let i=0;i<m.count;i++){
  m.getColorAt(i,c);m.getMatrixAt(i,p)
  const r=Math.hypot(p.elements[12],p.elements[14])
  if(r<65&&c.r>c.g*1.6&&c.r>c.b*1.25)reds.push([m,i,c.clone(),r])
 }
})
function tint(radius){
 for(const [m,i,c,r] of reds){
  m.setColorAt(i,r<=radius?c:new T.Color(0xc9b7c7))
  m.instanceColor.needsUpdate=true
 }
}
function progressTo(n){
 chapter=n;goal=-1;panel.close();rememberTrip()
 say(steps[n][1],5400)
}
function questMenu(){
 freeRoam=false
 const [name,tip,a,b]=steps[chapter]
 const near=a===undefined||Math.hypot(x-a,z-b,y-ground(a,b))<3.8
 let choices=''
 if(!chapter)choices='<button data-continue>Mulai cerita</button>'
 else if(!near)choices='<button id="track">Ikuti petunjuk</button>'
 else if(chapter===5||chapter===6)choices='<a href="./studio.html?v=guide1&mode='+(chapter-5)+'&bab=1">'+(chapter===5?'Color Lab':'Sweet Bakery')+'</a>'
 else if(chapter>=8&&chapter<=11)choices='<a href="./temple.html?v=bara3">Masuk Kuil Bara</a>'
 else if(chapter===7)choices=['Merah','Kuning','Biru'].map((n,i)=>'<button data-color="'+i+'">'+n+'</button>').join('')
 else if(chapter<5)choices='<button data-continue>'+(chapter===1?'Sapa Mimi':'Ambil')+'</button>'
 else if(chapter===13)choices='<button id="replay">Putar kenangan</button>'
 show('<h2>'+name+'</h2><p>'+tip+'</p><div class="chapter">'+choices+'</div><p id="mimi">'+(chapter===7&&near?'🌹 🌻 💙 &nbsp; Bunga mana yang pertama?':'')+'</p>')
 const next=panel.querySelector('[data-continue]')
 if(next)next.onclick=()=>progressTo(chapter+1)
 if($('track'))$('track').onclick=()=>{goal=-1;panel.close();say('Ikuti panah. Ketuk tombol bab saat sudah dekat.')}
 if($('replay'))$('replay').onclick=()=>{panel.close();filmTime=0;chapter=12}
 let seq=0
 for(const el of panel.querySelectorAll('[data-color]'))el.onclick=()=>{
  seq=Number(el.dataset.color)===seq?seq+1:0
  if(seq===3)progressTo(8)
  else $('mimi').textContent=seq?'Bagus! Warna berikutnya?':'Coba lagi dari awal. 🌹 🌻 💙'
 }
 for(const link of panel.querySelectorAll('a'))link.onclick=e=>{if(chapter===8)chapter=9;if(!rememberTrip()){e.preventDefault();panel.close()}}
}
$('quest').onclick=questMenu
const wave=piece(scene,0xff6159,0,3,0,1,1,1,new T.TorusGeometry(1,.024,8,100))
wave.rotation.x=-Math.PI/2;wave.material.emissive.setHex(0xff4540)
function chapterFrame(dt){
 const [name,tip,a,b]=steps[chapter]
 if(previous!==chapter){
  previous=chapter;tint(chapter===0||chapter===13?100:0)
  $('game').classList.toggle('movie',chapter===12)
 }
 const movie=chapter===12
 portal.visible=chapter===8
 friend.visible=chapter===13
 wave.visible=movie
 guideLight.visible=movie
 for(const i in questArt)questArt[i].visible=Number(i)===chapter
 if(friend.visible){
  friend.position.set(x+cos(yaw)*1.4,y+.22+.13*sin(elapsed*3),z-sin(yaw)*1.4)
  friend.rotation.y=facing;friend.wave(elapsed)
 }
 let label=chapter?'✦ '+name:'🔥 Bab 1'
 if(a!==undefined){
  let d=hypot(x-a,z-b,y-ground(a,b))
  guideLight.position.set(a,ground(a,b)+2+.28*sin(elapsed*3),b)
  if(questArt[chapter]){questArt[chapter].position.copy(guideLight.position);questArt[chapter].rotation.y=yaw}
  if(d<3.8)label=chapter===8?'Masuk kuil':chapter===7?'Pecahkan teka-teki':chapter===1?'Sapa Mimi':'Ambil bahan'
  if(goal<0&&!freeRoam){
   $('direction').style.display='flex'
   $('needle').style.transform='rotate('+(atan2(a-x,z-b)+yaw-PI/2)+'rad)'
   $('dest').textContent=d<3.8?'Ketuk '+label:name+' · '+Math.ceil(d)+' m'
  }
 }
 if(freeRoam&&chapter)label='✦ Lanjut cerita'
 if($('quest').textContent!==label)$('quest').textContent=label
 if(!movie)return
 if(!filmTime){home();clear();say('Mimi • Lihat! Kristalnya pulang!',4400)}
 filmTime+=dt
 const t=filmTime,u=min(1,t/6),r=max(.01,(t-6)*12)
 guideLight.position.set(-57*(1-u),7+19*(1-u)+10*sin(u*PI),-67*(1-u))
 guideLight.rotation.y=t*4;orbStory.material.color.setHex(0xff3152)
 wave.scale.setScalar(r);tint(r)
 hero.visible=vehicle.visible=shadow.visible=false
 if(t<6){
  camera.position.copy(guideLight.position).add(new T.Vector3(5,3,7))
  camera.lookAt(guideLight.position)
 }else{
  camera.position.set(19*sin((t-6)*.46),10+4*sin((t-6)*.4),19*cos((t-6)*.46))
  camera.lookAt(0,4,0)
  if(t-dt<6)say('Warna merah kembali ke desa!',3800)
 }
 if(t>12){
  $('game').classList.remove('movie');clear();home();chapter=13;rememberTrip()
  say('Kristal merah kembali! Blaze kecil jadi temanmu.',6000)
 }
}

let last=performance.now()
function loop(t){let dt=min(.05,(t-last)/1000);last=t;if(model&&!loading&&!panel.open){tick(dt);chapterFrame(dt);renderer.render(scene,camera)}requestAnimationFrame(loop)}
async function startWorld(){
 let trip
 try{trip=JSON.parse(localStorage.getItem(worldKey))}catch{}
 if(!validTrip(trip))return change(0)
 ;({x,y,z,yaw,pitch,facing,fast,goal,zoom,muted}=trip)
 visited=new Set(trip.visited.filter(i=>landmarks[i]))
 for(let i of visited)landmarks[i].visible=false
 $('count').textContent='★ '+visited.size+' / 7'
 chapter=trip.chapter??0
 await change(trip.rank)
 if(!model)return
 car=trip.car;flying=trip.flying&&rank===2;age=2
 if(flying)play('Fly')
 controls();say('Yuk, lanjut menjelajah!')
 $('audio').classList.toggle('on',!muted)
 if(!muted)window.addEventListener('pointerdown',()=>{if(!muted)song()},{once:true})
 try{history.replaceState(null,'',location.pathname)}catch{}
}
window.addEventListener('pagehide',rememberTrip)
document.addEventListener('visibilitychange',()=>{if(document.hidden)rememberTrip()})
setInterval(rememberTrip,4000)
function welcome(){
 const complete=chapter===13
 const title=complete?'Blaze jadi temanmu!':chapter?steps[chapter][0]:'Bantu Mimi!'
 const hint=complete?'Warna merah sudah kembali. Mau lihat lagi?':chapter?steps[chapter][1]:'Angin membawa pergi warna merah. Mulailah di air mancur bersama Mimi.'
 show('<div class="welcome"><img src="'+names[rank]+'.png" alt=""><div><small>BAB 1 · DESA PELANGI</small><h2>'+title+'</h2><p>'+hint+'</p></div></div><div class="chapter"><button class="primary" id="begin">'+(complete?'Putar kenangan':chapter?'Lanjut cerita':'Mulai cerita')+'</button><button id="free">Main bebas</button><button id="create">Studio & Album</button></div>')
 $('begin').onclick=()=>{
  panel.close()
  if(!chapter)progressTo(1)
  else if(complete){filmTime=0;chapter=12}
  else{goal=-1;questMenu()}
 }
 $('free').onclick=()=>{freeRoam=true;goal=-1;panel.close();say('Jelajahi desa sesukamu. Ketuk tombol di bawah Studio untuk cerita.',4800)}
 $('create').onclick=()=>{panel.close();$('studio').click()}
}
async function launch(){
 const intent=location.hash
 await startWorld()
 if(!model||chapter===12||intent==='#lanjut')return
 if(intent==='#misi'){
  goal=-1
  if(!chapter)progressTo(1)
  else if(chapter!==13)questMenu()
 }else welcome()
}
launch();requestAnimationFrame(loop)
