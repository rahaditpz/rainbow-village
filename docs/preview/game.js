import {nightTasks,readNight,route} from './night.js?v=night1'
import {button} from './hud.js'
import {launchSpeed,footSpeed,fallSpeed,childRange,childFocus,tilt,nextZoom,orbit} from './motion.js'
import {speak,soundSwitch} from './dialogue.js'
import {openings,shotAt} from './intro.js?v=night1'
import {startGale,step,leap,pull,restart,phases,duration,safe,coverX,closeEnough,waveZ} from './gale.js'
import {millArena} from './gale-scene.js'
import {hunt,calm,threadOK,threadStep,canDress} from './thread.js?v=gale1'
import {garden} from './mentari.js?v=sun2'
import {wardrobe,clean} from './wardrobe.js?v=smooth4'
import {companion,petStudio} from './pets.js?v=night1'
import {studios,unlocked,petState} from './rpg.js?v=wind1'
import {dawn} from './dawn.js?v=prolog1'
import {missionArt} from "./garden.js?v=rpg1"
import {worldKey,validTrip,backupButtons} from './save.js?v=night1'
import {steps,trail} from './chapter.js?v=red1'
import {piece,fox} from './blaze.js'
import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {build,places,ground,island,level,river,shore,obstacles,landmarks} from './land.js?v=sun2'
const $=id=>document.getElementById(id),{sin,cos,hypot,atan2,abs,min,max,PI}=Math,clamp=(v,a,b)=>min(b,max(a,v))
let timeout
function say(msg,ms=3500){clearTimeout(timeout);speak($('bubble'),msg);$('bubble').style.opacity=1;timeout=setTimeout(()=>$('bubble').style.opacity=0,ms)}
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
const tint=dawn(scene,sky)
let saving=true,saveWarning=false
function rememberTrip(albumOnly=false){
 if(!model||loading||!saving||(sheet.open&&albumOnly!==true))return false
 try{localStorage.setItem(worldKey,JSON.stringify({chapter:replaying?13:chapter,mentari,night,look,looks,windPet,secondPet,pet,x,y,z,yaw,pitch,facing,rank,car,fast,flying,goal,visited:[...visited],zoom,muted}));return true}catch{
 if(!saveWarning)say('Progres belum tersimpan. Periksa penyimpanan browser.',5500)
 saveWarning=true;return false
 }
}
// A single, same-origin workspace survives trips between the two crafting modes.
const work=$('work'),sheet=$('workSheet')
window.studioSpeech=el=>{if(sheet.open)speak(el,el.textContent,true)}
let requestedMode=null,workTimeout
function warmStudio(){
 if(chapter>=5&&!work.hasAttribute('src'))work.src='./studio.html?v=night1&embed=1'
}
function displayStudio(){
 if(!sheet.open||requestedMode===null||requestedMode===4||!work.contentWindow?.startCraft)return
 const mode=requestedMode
 work.contentWindow.startCraft(mode,chapter===mode+5)
 requestedMode=null
 clearTimeout(workTimeout)
 $('preparing').hidden=true
 work.hidden=false
}
function openStudio(i){
 if(!available(i)||i>1||!rememberTrip())return
 panel.close();clear();music.pause()
 sheet.showModal();work.hidden=true;$('preparing').hidden=false
 $('workText').textContent='Menyiapkan '+studios[i][1]+'…'
 requestedMode=i
 $('workRetry').hidden=true
 workTimeout=setTimeout(()=>{ $('workText').textContent='Studio belum siap. Coba lagi, ya!';$('workRetry').hidden=false },9000)
 warmStudio();displayStudio()
}
function closeStudio(mission=false){
 if(!sheet.open)return
 clearTimeout(workTimeout);requestedMode=null
 boutique.hidden=true
 work.contentWindow?.pauseCraft?.()
 try{
  const saved=JSON.parse(localStorage.getItem(worldKey))
  if(validTrip(saved))chapter=saved.chapter??chapter
 }catch{}
 sheet.close();clear();last=performance.now()
 if(!muted)song()
 if(mission){goal=-1;questMenu()}
}
work.onload=displayStudio
$('workExit').onclick=()=>closeStudio()
$('workRetry').onclick=()=>{if(requestedMode===4){boutique.removeAttribute('src');closeStudio();openBoutique(mirrorFocus);return}work.removeAttribute('src');$('workRetry').hidden=true;warmStudio()}
sheet.oncancel=e=>{e.preventDefault();closeStudio()}
window.backFromCraft=closeStudio
function salon(which){
 if(typeof which!=='number')which=night.following?2:Number(windPet)
 const gust=which===1&&mentari===14
 const bird=which===2&&night.stage>=7
 petStudio(renderer,bird?night.bird:gust?secondPet:pet,show,p=>{
  windPet=gust;night.following=bird
  if(bird){night.bird=p;ensureBird()}
  else if(gust){secondPet=p;windFriend.dress(p)}
  else {pet=p;friend.dress(p)}
  panel.close()
  if(rememberTrip())say(p.name+(p.active?' ikut bersamamu!':' menunggu di desa.'))
 },()=>renderer.render(scene,camera),bird?2:gust,night.stage>=7?2:Number(mentari===14),i=>{panel.close();salon(i)})
}
function available(i){return i===4?canDress(chapter,mentari):unlocked(chapter,i)}
$('studio').onclick=()=>{
 if(loading)return
 const tiles=studios.map(([icon,name],i)=>`<button class="${available(i)?'':'locked'}" data-slot="${i}"><span>${icon}</span>${available(i)?'':'🔒 '}${name}</button>`).join('')
 const herbs=['Daun','Bunga','Embun'].filter((_,i)=>chapter>2+i)
 show(`<h2>Tas Ajaib</h2><div class="studios">${tiles}</div><p id="bagTip">${chapter>=5?'✓ Obat Mimi':herbs.length?'🌿 '+herbs.join(' · ')+' ('+herbs.length+'/3)':'Ketuk gembok untuk bertanya kepada Mimi.'}${chapter>=8?'　🪄 Tongkat':''}${chapter>=10?'　🗝 '+(chapter>=11?2:1)+'/2':''}${colourStage()===3?'　💛 Kuning · 3 dari 7 warna':mentari===14?'　🍊 Oranye · 2 dari 7 warna':chapter===13?'　🔴 Merah · 1 dari 7 warna':''}</p><div class="chapter"><button id="ask">Tanya Mimi</button><button id="manual">Buku</button></div>`)
 for(const tile of panel.querySelectorAll('[data-slot]'))tile.onclick=()=>{
  const i=Number(tile.dataset.slot)
  if(!available(i)){speak($('bagTip'),'Mimi • '+studios[i][3]);return}
  if(i===4)return fashion()
  if(i===2)return salon()
  openStudio(i)
 }
 $('ask').onclick=questMenu
 $('manual').onclick=()=>$('book').click()
}
window.addEventListener('pageshow',ev=>{
 if(ev.persisted){
  if(third()){saving=false;location.reload();return}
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
const names=['Cilik','Muda','Pelangi'],models=[],loader=new GLTFLoader()
let x=0,z=15,y=ground(x,z),yaw=0,pitch=.15,facing=0,vy=0,rank=0,model,action,kind='',mix,car=false,fast=true,flying=false,drop=false,air=false,boost=0,age=0,goal=-1,visited=new Set(),zone=-1,loading=false,zoom=1,muted=true
let music=new Audio();music.loop=true;music.volume=.31
function song(){
 const track=battle?'gusty.mp3':places[max(0,zone)][6]+'.m4a'
 if(music.dataset.song!==track){music.dataset.song=track;music.src='./sound/'+track}
 if(!muted)music.play().catch(()=>{})
}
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
 const mini=glb.scene.getObjectByName('Mimi');if(mini)mini.visible=false
 hero.clear();model=glb;hero.add(glb.scene);mix=new T.AnimationMixer(glb.scene);kind='';action=null;play('Idle');mix.update(.2)
 $('rank').textContent='Penjaga '+names[i];$('portrait').src=names[i]+'.png'
 controls();$('progress').textContent='Membuka desa…';say(['Geser bulatan kiri untuk jalan. Seret langit untuk melihat.','Ketuk Lompat dua kali untuk melompat lebih tinggi!','Ketuk Terbang. Tahan Naik untuk menuju awan!'][i],5400)
 }catch(err){console.error(err);$('progress').textContent='Penjaga belum siap.';$('retry').hidden=false}
 finally{loading=false}
}
function controls(){
 $('fly').style.display=rank===2&&!car?'flex':'none';button('fly',flying?'Jatuh':'Terbang')
 button('run',flying?'Turun':car?'Turbo':fast?'Lari':'Jalan');$('run').classList.toggle('on',fast&&!flying)
 button('jump',flying?'Naik':car?'Keluar':'Lompat');button('car',car?'Turun':'Mobil')
 $('car').style.display='none';vehicle.visible=car;hero.visible=!car
}
function allowed(a,b,r=rank){
 if(r===0&&(hypot(a+103,b+101)<26||hypot(a,b+119)<43))return false
 return true
}
let keys={},stickX=0,stickY=0,joy=null,drag=null,rise=false,lower=false
const panel=$('panel')
function clear(){keys={};stickX=stickY=0;rise=lower=false;joy=drag=null;$('nub').style.transform=''}
window.onblur=clear
function show(html,atlas=false){clear();panel.className=atlas?'atlas':'';$('content').innerHTML=html;panel.showModal()
 let delay=0
 for(const el of panel.querySelectorAll('p')){
  if(!el.childElementCount&&/^(🐰 )?(Mimi|Lili|Gusty|Blaze|Spark) • /.test(el.textContent)){
   speak(el,el.textContent,false,delay)
   delay+=el.textContent.length*29
  }
 }
}
$('close').onclick=()=>panel.close()
$('avatar').onclick=()=>show('<h2>Penjaga Cilik</h2><p>Bantu Mimi memulihkan desa. Wujud Muda dan Pelangi hadir di bab berikutnya.</p>')
$('book').onclick=()=>{show('<h2>Buku Petualangan</h2><div class="guide"><p><b>Bab 1 · Urutan cerita</b><br>'+trail.map(([,title],i)=>(i+1)+'. '+title).join(' → ')+'</p><p><b>Langkahmu</b> '+activeTask()[1]+'</p>'+(chapter===13?'<p><b>Bab 2 · Pita yang Terbang</b><br>Ikuti pita ke barat. Bantu Lili, lalu campur merah dan kuning. Di butik pilih Pakai. Saat cincin hijau, lompat! Di kincir, berlindung di kotak hijau, lompati angin, lalu racik oranye dan tarik Gusty.</p>':'')+'<p><b>Cara lanjut</b> Ketuk tombol di bawah Tas Ajaib. Ikuti panah emas, lalu ketuk nama misi saat sudah dekat. Buka nama misi untuk membaca petunjuk Mimi. Setelah memasuki kuil, buka Buku di sana untuk belajar bertarung.</p><p><b>Tas Ajaib</b> Kumpulkan daun, bunga dan embun. Lalu buka Color Lab. Buat merah muda untuk membuka Sweet Bakery. Setelah menyelamatkan Blaze, buka Pet Studio. Pilih Temani aku dan cari semak ungu dekat air mancur. Ketuk Fire Spark!</p><p><b>7 kristal jelajah (boleh dilewati)</b> Buka Peta dan ketuk nama tempat. Ikuti panah kecil. Dekati kristal emas yang melayang.</p><p><b>Bergerak</b> Geser bulatan kiri. Sambil berlari, ketuk Lompat. Sentuh Lari untuk ganti ke Jalan. Di komputer pakai WASD dan spasi.</p><p><b>Melihat</b> Seret layar ke samping atau atas dan bawah. Ketuk kamera untuk mengubah jarak.</p><p>Progres disimpan otomatis di browser ini. Buat cadangan sebelum menghapus data browser atau pindah tablet.</p></div><div class="saves"><button id="backup">Unduh cadangan</button><label>Pulihkan cadangan<input id="restore" type="file" accept=".json,application/json"></label></div><p id="saveNote" role="status"></p><button id="reset">Kembali ke desa bila tersangkut</button>')
 if(third())$('content').querySelector('.guide').insertAdjacentHTML('afterbegin','<p><b>Bab 3 · Malam Tanpa Lampu</b><br>Temui Mimi. Ikuti panah ke hutan. Minta Gusty meniup kabut. Di butik, warnai mantel dan ketuk Pakai. Nyalakan Daun, Bunga, lalu Bulan. Antar peri pulang. Di arena, injak lingkaran sesuai urutan dan lompati ombak. Bawa Spark ke lentera desa.</p>')
 const movies=openingButtons()
 const sound=document.createElement('button')
 soundSwitch(sound);movies.append(sound)
 $('content').querySelector('.guide').before(movies)
 backupButtons(keep=>keep===false?(saving=false):rememberTrip())
 $('reset').onclick=()=>{panel.close();home()}}
$('map').onclick=()=>{
 const pins=places.map(([name,,,a,b],i)=>`<button class="pin" aria-label="${name}" data-id="${i}" style="left:${a}%;top:${b}%">${visited.has(i)?'<b>⭐</b>':''}<span>${name}</span></button>`).join('')
 const a=y>63&&island(x,z)<28?85:clamp(50+x*.255,3,97),b=y>63&&island(x,z)<28?22:clamp(60+z*(z<0?.36:.205),3,97)
 show(`<div class="terrain"><svg viewBox="0 0 100 56" aria-hidden="true"><path fill="#bdeaa5" stroke="#fff6ce" stroke-width="2" d="M12 12Q27 -2 50 5T92 17Q105 41 71 45Q54 57 33 47T12 12Z"/><path fill="none" stroke="#fff1c7" stroke-width="1.5" d="M15 35Q35 25 50 35T84 35 M24 7L50 35L85 12M18 47L50 35L53 12"/></svg></div><img id="atlasMap" alt="">${pins}<i class="me" style="left:${a}%;top:${b}%"></i>`,true)
 const map=$('atlasMap')
 map.onload=()=>map.classList.add('ready')
 map.src='./map.png'
 panel.querySelectorAll('.pin').forEach(el=>el.onclick=()=>{goal=+el.dataset.id;panel.close();let p=places[goal];say(rank<p[5]?'Tempat ini terbuka di bab berikutnya.':'Ikuti panah ke '+p[0]+'!')})
}
$('view').onclick=()=>{zoom=nextZoom(zoom);say(zoom===1?'Jarak biasa':zoom>1?'Kamera jauh':'Kamera dekat',1000)}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('game').requestFullscreen()}catch{say('Coba putar layar ke samping, ya!')}}
function flight(){
 if(rank!==2||car)return
 flying=!flying;drop=!flying;age=0;vy=0;air=true;controls()
 if(flying){play('FlightStudy',true);say('Tahan Naik untuk terbang tinggi!')}
 else {kind='';play('FlightStudy',true,4.57)}
}
$('fly').onclick=flight
function jump(){
 if(battle){if(!panel.open)leap(battle);return}
 if(flying)return
 if(!air&&chapter===13&&mentari>=10&&mentari<=12){
  const [,,a,b]=activeTask()
  if(hypot(x-a,z-b)<=2.5){
   if(calm(elapsed)){flightStep=mentari;vy=13;air=true;kind='';play('Jump',true);return}
   say('Tunggu cincin hijau, lalu lompat!')
  }
 }
 if(!air||rank>0&&boost===1&&!drop){vy=launchSpeed;boost=air?2:1;air=true;kind='';play('Jump',true)}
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
$('world').onpointermove=e=>{if(e.pointerId!==drag?.pointerId)return;yaw-=(e.clientX-drag.clientX)*.006;pitch=tilt(pitch+(e.clientY-drag.clientY)*.005);drag=e}
$('world').onlostpointercapture=()=>drag=null
window.onkeydown=e=>{if(panel.open||sheet.open||loading||opening||chapter===12)return;keys[e.code]=1;if(e.repeat)return
 if(battle){if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyE')castGale();if(e.code==='Escape')galeBook();return}
 if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyF')flight();if(e.code==='KeyM')$('map').click();}
window.onkeyup=e=>keys[e.code]=0
const floor=(a,b)=>island(a,b)<25.9&&y>=77.8?78:ground(a,b)
let warn=0
function move(a,b){
 let h=floor(a,b)
 if(shore(a,b)>.946&&!flying||shore(a,b)>1.16)return
 if(y<ground(a,b)+4&&abs(a-river(b))<5.6&&abs(b)>4.7&&b>-87){if(!warn){say('Lewati sungai lewat jembatan!');warn=3}return}
 if(!allowed(a,b)){if(!warn){say('Daerah ini terbuka di bab berikutnya.');warn=3}return}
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
 let speed=(flying?24:car?fast?26:14:footSpeed(fast))*dt/max(1,mag)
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
 if(air||y>h+.47){air=true;vy=fallSpeed(vy,dt);y+=vy*dt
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
 let target=new T.Vector3(x,y+(car?1.05:[childFocus,1.41,1.69][rank]),z)
 let range=(car?8:flying?8.2:[childRange,6,7.1][rank])*zoom
 // Pitch changes sight direction independently once the orbit reaches ground.
 orbitRadius.value=range
 orbit(camera,target,range,yaw,pitch,floor)
 hero.visible=!car;vehicle.visible=car
 sky.position.copy(camera.position)
}
let chapter=0,filmTime=0,previous=-1
const questArt=missionArt(scene)
const guideLight=new T.Group()
scene.add(guideLight)
const orbStory=piece(guideLight,0xffcf50,0,0,0,.55,.95,.55,new T.OctahedronGeometry())
orbStory.material.emissive.setHex(0xa04c09)
const halo=piece(guideLight,0xfff3af,0,0,0,1,1,1,new T.TorusGeometry(.91,.045,8,32))
const friend=companion();scene.add(friend);friend.scale.setScalar(.55)
const portal=new T.Group();scene.add(portal)
portal.position.set(-57,ground(-57,-67),-78)
piece(portal,0xf97827,0,2,0,1,1,1,new T.TorusGeometry(2,.29,12,40))
piece(portal,0x912653,0,2,0,1.96,1.96,.25)
for(let s of [-1,1]){
 piece(portal,0x70394d,s*2,1.5,0,.45,1.5,.55,new T.BoxGeometry(2,2,2))
 piece(portal,0xffaa22,s*2,3.25,0,.53,.87,.53).material.emissive.setHex(0xfa4a04)
}
piece(portal,0xffbc3b,0,4.2,0,.6,.6,.25)
let pet=petState(),fireTime=0,replaying=false
friend.dress(pet)
const secret=new T.Group(),bush=new T.Group(),chest=new T.Group()
scene.add(secret);secret.add(bush,chest)
secret.position.set(3.8,ground(3.8,9),9)
for(let i=0;i<12;i++){
 const a=i*PI/6
 piece(bush,0x54406a,cos(a)*1.14,.62,sin(a)*1.14,.58,.81,.58)
 piece(bush,0xbf397b,cos(a)*1.18,1.46,sin(a)*1.18,.18,.79,.18,new T.ConeGeometry(1,1,7)).rotation.z=.43*sin(i)
}
const box=new T.BoxGeometry(2,2,2)
piece(chest,0x8a4034,0,.53,0,.83,.51,.55,box)
piece(chest,0xffc439,0,1,0,.88,.15,.59,box)
for(const s of [-1,1])piece(chest,0xffc439,s*.61,.56,0,.08,.55,.57,box)
piece(chest,0xffcc26,0,.69,.57,.15,.18,.06,box)
const spark=piece(scene,0xffdb47,0,0,0,.29)
spark.material.emissive.setHex(0xff6200)
function fireSpark(){
 night.following=false
 if(windPet){windPet=false;pet.active=true}
 if(!pet.active){say('Pilih Temani aku di Pet Studio dulu.');return}
 if(fireTime)return
 fireTime=.01;say(pet.name+' • Fire Spark! 🔥')
}
function epilogue(dt){
 const done=chapter===13
 secret.visible=done&&!pet.treasure
 spark.visible=done&&fireTime>0
 const nearBush=secret.visible&&hypot(x-secret.position.x,z-secret.position.z)<4.4
 const nearMimi=!done?chapter>=2&&chapter<12&&chapter!==7&&hypot(x+5,z-9)<3.8:hypot(x+5,z-9)<3.8
 const action=$('interact')
 action.classList.remove('readyWind')
 action.hidden=!(nearBush||nearMimi)
 if(nearBush){
  action.textContent=pet.active?'🔥 Fire Spark':'🐾 Pet Studio'
  action.onclick=pet.active?fireSpark:salon
 }else if(nearMimi){
  action.textContent='Sapa Mimi'
  action.onclick=()=>third()&&night.stage<3?nightMenu():done?show('<h2>Mimi 🐰</h2><p>Mimi • '+(pet.treasure?'Mahkotanya cantik sekali! Terima kasih sudah menyelamatkan desa.':'Lihat semak ungu di timur air mancur. Bawa Blaze mendekat, lalu ketuk Fire Spark untuk membuka peti!')+'</p>'):questMenu()
 }
 if(!spark.visible)return
 fireTime+=dt
 spark.position.copy(friend.position);spark.position.y+=.7
 spark.position.lerp(secret.position,min(1,fireTime*1.6));spark.position.y+=sin(min(1,fireTime*1.6)*PI)*1.7+.5
 spark.scale.setScalar(fireTime<.65?.3:.3+sin(min(1,fireTime-.65)*PI))
 bush.scale.setScalar(max(.001,1-max(0,fireTime-.65)))
 chest.position.y=max(0,fireTime-1)
 if(fireTime>2.2){
  pet.treasure=true;pet.accessory=2;friend.dress(pet);fireTime=0;rememberTrip()
  say('👑 Mahkota surya ditemukan! Lihat di Pet Studio.',5500)
 }
}
function progressTo(n){
 chapter=n;goal=-1;panel.close();rememberTrip()
 if(n===1)return beginOpening(0)
 const unlockedName=n===5?'Color Lab':n===8?'Tongkat sihir':''
 say((unlockedName?unlockedName+' terbuka! ':'')+steps[n][1],6000)
}
let mentari=0,look=null,looks=[],dressHero,windPet=false,secondPet=petState({name:'Gusty',coat:'#ff9c31',tail:'#f77122'}),windFriend
let updateGarden,leafTime=0,flameTime=0,colourTime=0,flightStep=-1,scarf
const boutique=$('boutique')
let night=readNight(),birdFriend,yellow=false
const third=()=>chapter===13&&mentari===14
const colourStage=()=>third()?night.stage>=9?3:2:1
function ensureBird(){
 if(!birdFriend){
  birdFriend=companion(2);birdFriend.scale.setScalar(.62)
  scene.add(birdFriend)
 }
 birdFriend.dress(night.bird)
 return birdFriend
}
function setNight(stage){
 night.stage=stage;night.count=0;goal=-1
 return rememberTrip()
}
function travel(){
 if(!rememberTrip())return
 saving=false
 location.replace(route(night.stage))
}
function continueNight(){
 panel.close();goal=-1
 if(!night.stage)return beginOpening(2)
 if(night.stage===4||night.stage===5&&look?.dress!==3)return openBoutique('cape')
 if([3,5,6,7].includes(night.stage))return travel()
 if(night.stage===8)return colourMovie(true)
 const [,tip,a,b]=activeTask()
 if(a!==undefined&&hypot(x-a,z-b)>2.5)return say('Mimi • '+tip,6000)
 if(night.stage===1){
  show('<h2>Tiga peri tersesat</h2><p>Mimi • Angin membawa pergi warna kuning. Lentera padam! Ikuti kunang-kunang ke hutan. Gusty bisa meniup kabutnya.</p><button class="primary" id="toTrees">Ayo, Gusty!</button>')
  $('toTrees').onclick=()=>{
   panel.close();windPet=true;secondPet.active=true;setNight(2)
   say('Gusty • Ikuti panah ke rumah jamur!',5000)
  }
 }else if(night.stage===2){
  if(setNight(3))travel()
 }else if(night.stage===9){
  night.following=night.bird.active=night.bird.treasure=true;windPet=false
  setNight(10);clueTime=2.3
  say('Spark • Heartlight! Lihat ukiran spiral itu!',2200)
 }else if(night.stage===10)showClue()
}
function showClue(){
 show('<h2>🐚 Suara ombak</h2><p>Mimi • Ada kerang di bawah lentera! Kok terdengar suara laut?</p><p>Spark • Aku pernah mendengarnya sebelum angin itu datang. Ini kerang dari Pantai Mutiara!</p><p>Bab 3 selesai! Mahkota Spark terbuka. Sampai jumpa di Bab 4!</p><button id="clueDone">Kembali ke desa</button>')
 $('clueDone').onclick=()=>panel.close()
}
function nightMenu(){
 const [title,tip,a,b,label]=activeTask()
 const action=a===undefined?['Mulai Bab 3','','','Lanjut ke hutan','Buat mantel',look?.dress===3?'Masuk labirin':'Pakai mantel','Ke arena','Lihat hadiah','Pulang','', 'Dengar kerang'][night.stage]:hypot(x-a,z-b)<2.5?label:'Ikuti panah'
 show('<h2>Bab 3 · '+title+'</h2><p>Mimi • '+tip+'</p><div class="chapter"><button class="primary" id="nextNight">'+action+'</button><button id="petOpen">Pet Studio</button><button id="memories">Kenangan</button></div>')
 $('nextNight').onclick=continueNight
 $('petOpen').onclick=salon
 $('memories').onclick=()=>{
  show('<h2>Kenangan</h2><div class="chapter"><button id="memory">Oranye kembali</button><button id="practiceGust">Lawan Gusty</button><button id="replay">Kenangan Blaze</button>'+(night.stage>=9?'<button id="gold">Kuning kembali</button><button id="practiceSpark">Latihan Spark</button>':'')+'</div>')
  $('memory').onclick=()=>colourMovie()
  $('practiceGust').onclick=()=>launchGale(true)
  $('replay').onclick=()=>{panel.close();filmTime=0;replaying=true;chapter=12}
  if($('gold')){
   $('gold').onclick=()=>colourMovie(true)
   $('practiceSpark').onclick=()=>{if(rememberTrip())location.assign('./hutan.html?area=spark')}
  }
 }
}
const lantern=new T.Group()
scene.add(lantern);lantern.visible=false
lantern.position.set(5,ground(5,8),8)
piece(lantern,0x654359,0,.88,0,.11,.9,.11)
const bulb=piece(lantern,0xffdf44,0,2,0,.48,.58,.48)
for(const h of [1.45,2.55])piece(lantern,0x814d81,0,h,0,.59,.15,.59)
let clueTime=0
function nightFrame(dt){
 lantern.visible=third()
 if(birdFriend)birdFriend.visible=false
 if(!third())return
 bulb.material.color.setHex(night.stage>=9?0xffdf44:0xbcb5bd)
 bulb.material.emissive.setHex(night.stage>=9?0xffb321:0)
 bulb.material.emissiveIntensity=clueTime?3:.45
 if(night.following&&night.bird.active){
  const bird=birdFriend||ensureBird()
  friend.visible=windFriend.visible=false;bird.visible=true
  bird.position.set(x+cos(yaw)*1.4,y+.48+.13*sin(elapsed*3),z-sin(yaw)*1.4)
  bird.rotation.y=facing;bird.wave(elapsed)
 }
 if(clueTime){
  clueTime=max(0,clueTime-dt)
  sparks.visible=!!clueTime
  sparks.children.forEach((o,i)=>{
   const u=i/36,a=12*u+elapsed*3
   o.position.set(5+u*cos(a),lantern.position.y+2+u*sin(a),8.55)
  })
  if(!clueTime)showClue()
 }
}

function makeGarden(){
 if(updateGarden)return
 updateGarden=garden(scene)
 if(!windFriend){
  windFriend=companion(true);windFriend.scale.setScalar(.58);windFriend.visible=false
  scene.add(windFriend)
 }
 windFriend.dress(secondPet)
}
function styleHero(){
 if(!look)return
 dressHero??=wardrobe(model.scene)
 dressHero(look)
 scarf=model.scene.getObjectByName('Selendang')
}
let mirrorFocus
function openBoutique(focus=mentari===9?'scarf':night.stage===4?'cape':''){
 mirrorFocus=focus
 if(!canDress(chapter,mentari)||!rememberTrip())return
 panel.close();clear();sheet.showModal();work.hidden=true
 $('preparing').hidden=false;$('workRetry').hidden=true
 $('workText').textContent='Menyiapkan cermin…'
 requestedMode=4
 workTimeout=setTimeout(()=>{ $('workText').textContent='Cermin belum siap.';$('workRetry').hidden=false },15000)
 if(!boutique.hasAttribute('src'))boutique.src='./butik.html?v=night1&rpg=1'
 else window.mirrorReady()
}
window.mirrorReady=()=>{
 if(!sheet.open||requestedMode!==4||!boutique.contentWindow?.tryOn)return
 clearTimeout(workTimeout);requestedMode=null;$('preparing').hidden=true;boutique.hidden=false
 boutique.contentWindow.tryOn(look,looks,mentari===14,mirrorFocus,night.stage)
}
window.keepAlbum=list=>{
 if(!sheet.open||boutique.hidden)return
 looks=list.slice(0,6).map(clean)
 if(!rememberTrip(true))throw Error('album')
}
window.finishLook=outfit=>{
 if(!sheet.open||boutique.hidden)return
 if(outfit){look=clean(outfit);styleHero()}
 closeStudio()
 if(!outfit)return
 if(night.stage===4&&look.dress===3){
  if(setNight(5))nightMenu()
 }else if(night.stage===5&&look.dress===3){
  if(rememberTrip())nightMenu()
 }else if(mentari===9)advanceWind()
 else if(rememberTrip())say('Busanamu sudah dipakai!')
}
function advanceWind(){
 if(mentari>=14)return
 mentari++;goal=-1;panel.close()
 if(mentari===14){
  windPet=true;secondPet.active=true
  colourMovie()
 }else if(mentari===9){
  show('<h2>🌻 Fashion Studio terbuka!</h2><p>Lili • Terima kasih! Mau buat selendang untuk menolong Gusty? Kita perlu benang oranye.</p><button id="sew">Buat benang</button>')
  $('sew').onclick=threadMenu
 }else say('Mimi • '+hunt[mentari][1],6200)
 rememberTrip()
}
function threadMenu(){
 show('<h2>Benang oranye</h2><p>Lili • Campur dua tetes. Coba merah dan kuning!</p><div class="chapter" id="dyes"></div><p id="swatch">○ + ○</p><button id="weave" disabled>Jahit selendang</button>')
 const drops=[]
 for(const i of [0,1,2]){
  const b=document.createElement('button')
  b.textContent=['🔴 Merah','🟡 Kuning','🔵 Biru'][i]
  b.onclick=()=>{
   if(drops.length===2)drops.length=0
   drops.push(i)
   const color=villagePaint.mix(drops)
   $('swatch').innerHTML=drops.map(n=>['🔴','🟡','🔵'][n]).join(' + ')+(drops.length===1?' + ○':'')+' → <i style="display:inline-block;border-radius:50%;background:rgb('+color+');width:2em;height:2em;vertical-align:middle"></i>'
   $('weave').disabled=!threadOK(drops)
   if(drops.length===2)$('swatch').append(threadOK(drops)?' Bagus!':' Coba lagi!')
  }
  $('dyes').append(b)
 }
 $('weave').onclick=()=>{if(threadOK(drops)){look=clean(look);openBoutique()}}
}
function fashion(){mentari===9&&!look?threadMenu():openBoutique()}
function activeTask(){return third()?nightTasks[night.stage]:chapter===13?hunt[mentari]:steps[chapter]}
function windMenu(){
 if(third())return nightMenu()
 const [name,tip,a,b,label]=activeTask()
 const near=a!==undefined&&hypot(x-a,z-b)<(mentari>=10?2.5:3.8)
 const button=mentari===9?'Fashion Studio':near?label:'Ikuti panah'
 show('<h2>Bab 2 · '+name+'</h2><p>'+tip+'</p><div class="chapter"><button id="followWind" class="primary">'+button+'</button><button id="petOpen">Pet Studio</button><button id="replay">Kenangan Blaze</button></div>')
 $('petOpen').onclick=salon
 $('replay').onclick=()=>{panel.close();filmTime=0;replaying=true;chapter=12}
 if($('followWind'))$('followWind').onclick=()=>{
  goal=-1;panel.close()
  if(mentari===9)return fashion()
  if(!near)return say(tip)
  if(mentari>=10&&mentari<=12)return jump()
  windAction()
 }
}
function windAction(){
 if(battle||chapter!==13||mentari>=14||mentari===9)return
 const [,,a,b]=activeTask()
 if(hypot(x-a,z-b)>(mentari>=10?2.5:3.8))return
 if(mentari===3)pet.active=true
 if((mentari>=5&&mentari<=7)&&!calm(elapsed))return say('Angin kencang! Tunggu warna hijau.')
 if(mentari===3){
  if(!flameTime){flameTime=.01;say(pet.name+' • Fire Spark!')}
  return
 }
 if(mentari===13){
  launchGale()
  return
 }
 if(mentari===4){
  show('<h2>🧵 Lili si penjahit</h2><p>Lili • Gusty terjebak di kincir! Tiga kainku terbang. Bantu ambil saat angin reda, ya!</p><button id="agree">Aku bantu!</button>')
  $('agree').onclick=advanceWind
 }else advanceWind()
}
function windFrame(dt){
 if(chapter!==13){
  updateGarden?.(-1);if(windFriend)windFriend.visible=false
  return
 }
 makeGarden()
 leafTime=max(0,leafTime-dt)
 updateGarden(mentari,elapsed,yaw,x,z,leafTime)
 if(flameTime){
  flameTime+=dt
  spark.visible=true;spark.scale.setScalar(.36)
  spark.position.copy(friend.position).lerp(new T.Vector3(-113,ground(-113,2),2),min(1,flameTime))
  spark.position.y+=.7+sin(flameTime*PI)
  if(flameTime>=1){flameTime=0;spark.visible=false;advanceWind()}
 }
 if(windPet){
  friend.visible=false;windFriend.visible=secondPet.active
  windFriend.position.set(x+cos(yaw)*1.4,y+.25+.12*sin(elapsed*3),z-sin(yaw)*1.4)
  windFriend.rotation.y=facing;windFriend.wave(elapsed)
 }else windFriend.visible=false
 dressHero?.update(elapsed)
 if(scarf)scarf.rotation.y=.16*sin(elapsed*5)
 const [,,a,b,label]=activeTask()
 if(mentari===14&&windPet&&secondPet.active&&$('interact').hidden){
  const gust=$('interact')
  gust.hidden=false;gust.textContent='🍃 Tiup daun'
  gust.onclick=()=>{if(!leafTime){leafTime=2;say(secondPet.name+' • Wuuus!',1400)}}
 }
 if(a===undefined||flameTime)return
 if(flightStep===mentari&&air&&y>ground(x,z)+2.6){
  flightStep=-1;advanceWind();return
 }
 const action=$('interact'),timed=mentari>=5&&mentari<=7||mentari>=10&&mentari<=12
 if(hypot(x-a,z-b)>(mentari>=10?2.5:3.8))return
 if(mentari>=10&&mentari<=12&&air)return
 action.hidden=false
 action.classList.toggle('readyWind',timed&&calm(elapsed))
 action.textContent=timed&&!calm(elapsed)?'Tunggu…':label
 action.onclick=third()?continueNight:mentari>=10&&mentari<=12?jump:windAction
}
function questMenu(){
 if(chapter===13)return windMenu()
 const [name,tip,a,b]=activeTask()
 const near=a===undefined||Math.hypot(x-a,z-b,y-ground(a,b))<3.8
 let choices=''
 if(!chapter)choices='<button data-continue>Mulai cerita</button>'
 else if(!near)choices='<button id="track">Ikuti petunjuk</button>'
 else if(chapter===5||chapter===6)choices='<button id="craft" class="primary">'+studios[chapter-5][1]+'</button>'
 else if(chapter>=8&&chapter<=11)choices='<a href="./temple.html?v=prolog1">Masuk Kuil Bara</a>'
 else if(chapter===7)choices=['Merah','Kuning','Biru'].map((n,i)=>'<button data-color="'+i+'">'+n+'</button>').join('')
 else if(chapter<5)choices='<button data-continue>'+(chapter===1?'Aku bantu!':'Ambil')+'</button>'
 else if(chapter===13)choices='<button id="petOpen">Pet Studio</button><button id="replay">Putar kenangan</button>'
 const message=chapter===1&&near?'🐰 Mimi • Aduh, kakiku sakit! Tolong carikan daun, bunga dan embun untuk obatku.':chapter===7&&near?'🐰 Mimi • Dengarkan air mancur. Ketuk warna bunga dari kiri ke kanan untuk membuka Kuil Bara!':tip
 show('<h2>'+name+'</h2><p>'+message+'</p><div class="chapter">'+choices+'</div><p id="mimi">'+(chapter===7&&near?'🌹 🌻 💙 &nbsp; Bunga mana yang pertama?':'')+'</p>')
 const next=panel.querySelector('[data-continue]')
 if(next)next.onclick=()=>progressTo(chapter+1)
 if($('track'))$('track').onclick=()=>{goal=-1;panel.close();say('Ikuti panah. Ketuk tombol bab saat sudah dekat.')}
 if($('craft'))$('craft').onclick=()=>openStudio(chapter-5)
 if($('petOpen'))$('petOpen').onclick=salon
 if($('replay'))$('replay').onclick=()=>{panel.close();filmTime=0;replaying=true;chapter=12}
 let seq=0
 for(const el of panel.querySelectorAll('[data-color]'))el.onclick=()=>{
  seq=Number(el.dataset.color)===seq?seq+1:0
  if(seq===3)progressTo(8)
  else speak($('mimi'),seq?'Bagus! Warna berikutnya?':'Coba lagi dari awal. 🌹 🌻 💙',true)
 }
 for(const link of panel.querySelectorAll('a'))link.onclick=e=>{if(chapter===8)chapter=9;if(!rememberTrip()){e.preventDefault();panel.close()}}
}
$('quest').onclick=questMenu
const wave=piece(scene,0xff6159,0,3,0,1,1,1,new T.TorusGeometry(1,.024,8,100))
wave.rotation.x=-Math.PI/2;wave.material.emissive.setHex(0xff4540)
const sparks=new T.Group()
scene.add(sparks);sparks.visible=false
for(let i=0;i<36;i++){
 const spark=piece(sparks,i%2?0xff7912:0xffdd76,0,0,0,.12,.25,.12)
 spark.material.emissive.setHex(0xff6000)
}
function colourMovie(gold=false){
 yellow=gold===true
 panel.close();clear();makeGarden()
 colourTime=.001
 $('game').classList.add('movie')
 $('skipOrange').hidden=false
 say(yellow?'Spark • Ayo, kita nyalakan lampu desa!':'Gusty • Ayo, kita bawa oranye pulang!',60000)
 wave.material.color.setHex(0xff9421);wave.material.emissive.setHex(0xff7200)
 wave.visible=sparks.visible=windFriend.visible=true
 hero.visible=shadow.visible=friend.visible=false
 if(birdFriend)birdFriend.visible=false
 if(yellow){
  windFriend.visible=false
  const bird=ensureBird();bird.visible=true;bird.scale.setScalar(1.3)
  wave.material.color.setHex(0xffe229);wave.material.emissive.setHex(0xffdf11)
 }else windFriend.scale.setScalar(1.4)
}
function colourFrame(dt){
 colourTime+=dt
 const t=colourTime,u=min(1,t/4),r=max(.01,(t-4)*13)
 const actor=yellow?birdFriend:windFriend,pos=actor.position
 pos.set((yellow?136:-145)*(1-u),7+20*sin(u*PI)+5*(1-u),-1+u)
 actor.rotation.y=.48;actor.wave(t)
 wave.scale.setScalar(r)
 tint(t<4?-10:r,yellow?3:2)
 if(yellow&&t>=4)bulb.material.emissive.setHex(0xffbe19)
 sparks.children.forEach((o,i)=>{
  const a=i*2.4+t*1.8,d=t<4?1+i%5*.38:r
  o.position.set(pos.x+d*sin(a),pos.y-1.5+sin(a*3)+i%4*.42,pos.z+d*cos(a))
  o.rotation.z=a
 })
 if(t<4){
  camera.position.copy(pos).add(new T.Vector3(4,3,7))
  camera.lookAt(pos)
 }else{
  if(t-dt<4)say(yellow?'Kuning kembali! Lampu desa menyala lagi!':'Oranye kembali ke Desa Pelangi!',60000)
  const a=(t-4)*.43
  camera.position.set(19*sin(a),10+4*sin(a),19*cos(a))
  camera.lookAt(0,4,0)
 }
 if(t>=10)colourEnd()
}
function colourEnd(){
 if(!colourTime)return
 colourTime=0;clear();home()
 if(yellow&&night.stage===8)setNight(9)
 if(birdFriend)birdFriend.scale.setScalar(.62)
 tint(100,colourStage())
 wave.visible=sparks.visible=false
 wave.material.color.setHex(0xff6159);wave.material.emissive.setHex(0xff4540)
 windFriend.scale.setScalar(.58)
 $('game').classList.remove('movie')
 $('skipOrange').hidden=true;$('bubble').style.opacity=0
 tick(0);chapterFrame(0)
 rememberTrip()
 if(yellow){
  yellow=false
  show('<h2>💛 Kuning kembali · 3 dari 7 warna</h2><p>Spark • Terima kasih! Gaun Peri ini untukmu. Ayo, sinari lentera dekat air mancur!</p><div class="chapter"><button class="primary" id="lampQuest">Cari lentera</button><button id="sparkPet">Hias Spark</button><button id="fairyDress">Gaun Peri</button></div>')
  $('lampQuest').onclick=()=>{panel.close();goal=-1;say(activeTask()[1])}
  $('sparkPet').onclick=()=>salon(2)
  $('fairyDress').onclick=()=>openBoutique('fairy')
  return
 }
 show('<h2>Gusty selamat!</h2><p>🍊 Oranye kembali · 2 dari 7 warna</p><p>Gusty • Aku bisa ikut denganmu! Ini Gaun Gusty dan motif Pusaran untukmu.</p><div class="chapter"><button class="primary" id="gift">Coba Gaun Gusty</button><button id="gustPet">Pet Studio</button><button id="orange">Lihat desa</button><button id="nightStart">Lanjut Bab 3</button></div>')
 $('gift').onclick=()=>openBoutique('gift')
 $('gustPet').onclick=salon
 $('orange').onclick=()=>panel.close()
 $('nightStart').onclick=()=>night.stage?nightMenu():beginOpening(2)
}
$('skipOrange').onclick=colourEnd
function chapterFrame(dt){
 const [name,tip,a,b]=activeTask()
 if(previous!==chapter){
  previous=chapter;warmStudio();tint(chapter===13?100:-10,colourStage())
  $('game').classList.toggle('movie',chapter===12)
 }
 const movie=chapter===12
 portal.visible=chapter===8
 friend.visible=chapter===13&&pet.active
 wave.visible=movie
 guideLight.visible=movie
 const npc=chapter===7?7:1
 const [,,mx,mz]=steps[npc],mimi=questArt[npc]
 mimi.position.set(mx,ground(mx,mz)+1.66+.06*sin(elapsed*3),mz)
 mimi.rotation.y=yaw;mimi.rotation.z=.04*sin(elapsed*2)
 const tag=$('mimiName'),point=mimi.position.clone()
 point.y+=1.8;point.project(camera)
 tag.hidden=movie||point.z>1||point.z< -1||hypot(mx-x,mz-z)>16
 tag.style.left=(50+point.x*50)+'%';tag.style.top=(50-point.y*50)+'%'
 for(const i in questArt)questArt[i].visible=!movie&&(Number(i)===npc||Number(i)===chapter)
 if(friend.visible){
  friend.position.set(x+cos(yaw)*1.4,y+.22+.13*sin(elapsed*3),z-sin(yaw)*1.4)
  friend.rotation.y=facing;friend.wave(elapsed)
 }
 let label=chapter?'✦ '+name:'🔥 Bab 1'
 if(a!==undefined){
  let d=hypot(x-a,z-b,y-ground(a,b))
  guideLight.position.set(a,ground(a,b)+2+.28*sin(elapsed*3),b)
  if(questArt[chapter]&&chapter!==npc){questArt[chapter].position.copy(guideLight.position);questArt[chapter].rotation.y=yaw}
  if(chapter===13){if(hypot(x-a,z-b)<(mentari>=10?2.5:3.8))label=activeTask()[4]}
  else if(d<3.8)label=chapter===8?'Masuk kuil':chapter===7?'Pecahkan teka-teki':chapter===1?'Sapa Mimi':'Ambil bahan'
  if(goal<0){
   $('direction').style.display='flex'
   $('needle').style.transform='rotate('+(atan2(a-x,z-b)+yaw-PI/2)+'rad)'
   $('dest').textContent=d<(chapter===13&&mentari>=10?2.5:3.8)?'Ketuk '+label:name+' · '+Math.ceil(d)+' m'
  }
 }

 if($('quest').textContent!==label)$('quest').textContent=label
 epilogue(dt)
 windFrame(dt)
 nightFrame(dt)
 if(!movie)return
 if(!filmTime){home();clear();say('Mimi • Lihat! Kristalnya pulang!',4400)}
 filmTime+=dt
 const t=filmTime,u=min(1,t/6),r=max(.01,(t-6)*12)
 guideLight.position.set(-57*(1-u),7+19*(1-u)+10*sin(u*PI),-67*(1-u))
 guideLight.rotation.y=t*4;orbStory.material.color.setHex(0xff3152)
 wave.scale.setScalar(r);tint(t<6?-10:r)
 hero.visible=vehicle.visible=shadow.visible=false
 if(t<6){
  camera.position.copy(guideLight.position).add(new T.Vector3(5,3,7))
  camera.lookAt(guideLight.position)
 }else{
  camera.position.set(19*sin((t-6)*.46),10+4*sin((t-6)*.4),19*cos((t-6)*.46))
  camera.lookAt(0,4,0)
  if(t-dt<6)say('Warna merah kembali!',3800)
 }
 if(t>12){
  $('game').classList.remove('movie');clear();home();chapter=13;rememberTrip()
  if(replaying){replaying=false;say('Merah kembali ke desa!');return}
  pendingWind=true
  say('Pet Studio terbuka!',5000)
  show('<h2>🐾 Pet Studio terbuka!</h2><p>🔴 Merah kembali! 1 dari 7 warna.</p><p>Blaze • Terima kasih sudah menolongku! Boleh aku menemanimu?</p><p>Mimi • Ada pita merah di air mancur. Yuk, lihat!</p><div class="chapter"><button id="dressFox" class="primary">Hias Blaze</button><button id="walkFox">Mulai Bab 2</button></div>')
  $('dressFox').onclick=salon;$('walkFox').onclick=()=>panel.close()
 }
}

let arena,battle,practice=false
const arenaUI=$('galeHUD')
function launchGale(repeat=false){
 if(battle||chapter!==13||mentari!==(repeat?14:13))return
 panel.close();clear();rememberTrip()
 practice=repeat
 arena??=millArena()
 battle=startGale();if(!muted)song()
 arena.scene.add(hero)
 hero.rotation.y=PI
 $('game').classList.add('fighting')
 arenaUI.hidden=false
 $('bubble').style.opacity=0
 renderGale(0)
 galeBook()
}
function leaveGale(won=false){
 if(!battle)return
 const replay=practice
 battle=null;practice=false;if(!muted)song();panel.close();clear()
 scene.add(hero);hero.visible=true;hero.rotation.y=facing
 $('game').classList.remove('fighting')
 arenaUI.hidden=true
 play('Idle')
 if(won&&!replay)advanceWind()
 else if(won)colourMovie()
 else say('Kamu bisa mencoba lagi kapan saja.')
}
const guideText=[
 'Lihat kotak hijau di belakang jerami. Geser bulatan kiri dan masuk ke sana. Tetap di dalam sampai angin lewat. Lakukan dua kali!',
 'Gelombang biru menuju kakimu. Ketuk Lompat saat gelombang mendekat. Lewati dua gelombang!',
 'Racik oranye dari merah dan kuning. Dekati Gusty. Saat ia turun ke lingkaran hijau, ketuk Tarik!'
]
function galeBook(){
 const s=battle
 if(!s||s.win)return
 show('<h2>🌪️ Pusaran Kincir</h2><p>Gusty terjebak! Yuk, bantu dia keluar!</p><p><b>'+(s.phase+1)+' dari 3 · '+phases[s.phase]+'</b></p><p>'+guideText[s.phase]+'</p><div class="chapter"><button class="primary" id="galeResume">Ayo!</button><button id="galeQuit">Ke kebun</button><button id="battleSong"></button></div>')
 const tune=$('battleSong')
 function label(){tune.textContent=muted?'♫ Nyalakan musik':'♫ Matikan musik'}
 label()
 tune.onclick=()=>{$('audio').click();label();rememberTrip()}
 $('galeResume').onclick=()=>{if(!muted)song();panel.close()}
 $('galeQuit').onclick=()=>leaveGale()
}
function castGale(){
 const s=battle
 if(!s||s.win||s.phase!==2||!s.hp||panel.open)return
 if(s.mixed){pull(s);return}
 show('<h2>Benang pelangi</h2><p>Mimi • Buat oranye untuk menguatkan selendang. Angin berhenti dulu!</p><div class="chapter" id="windDyes"></div><p id="blend">○ + ○</p><button disabled class="primary" id="strength">Kuatkan selendang</button>')
 const drops=[]
 for(let i=0;i<3;i++){
  const b=document.createElement('button')
  b.textContent=['🔴 Merah','🟡 Kuning','🔵 Biru'][i]
  b.onclick=()=>{
   if(drops.length===2)drops.length=0
   drops.push(i)
   $('blend').innerHTML=drops.map(n=>['🔴','🟡','🔵'][n]).join(' + ')+(drops.length===1?' + ○':'')+' → <i style="display:inline-block;border-radius:50%;background:rgb('+villagePaint.mix(drops)+');width:2em;height:2em;vertical-align:middle"></i>'
   $('strength').disabled=!threadOK(drops)
   if(drops.length===2)$('blend').append(threadOK(drops)?' Oranye!':' Coba merah dan kuning.')
  }
  $('windDyes').append(b)
 }
 $('strength').onclick=()=>{if(threadOK(drops)){s.mixed=true;s.time=0;panel.close()}}
}
$('galeBook').onclick=galeBook
$('castWind').onclick=castGale
function arenaLabel(id,value){
 const el=$(id)
 if(el.textContent!==value)el.textContent=value
}
function renderGale(dt){
 const s=battle
 const u=stickX+(keys.KeyD||0)-(keys.KeyA||0),v=stickY+(keys.KeyW||0)-(keys.KeyS||0)
 const phase=s.phase
 step(s,dt,u,v)
 if(!s.hp){
  restart(s)
  show('<h2>Istirahat dulu, yuk!</h2><p>Mimi • Hatimu sudah penuh lagi. '+guideText[s.phase]+'</p><div class="chapter"><button class="primary" id="again">Coba lagi</button><button id="quit">Ke kebun</button></div>')
  $('again').onclick=()=>panel.close()
  $('quit').onclick=()=>leaveGale()
  return
 }
 if(s.phase!==phase){clear();galeBook()}
 if(s.win>=1.9){leaveGale(true);return}
 const moving=!s.win&&hypot(u,v)>.09
 if(moving)hero.rotation.y=atan2(u,-v)
 else if(s.win)hero.rotation.y=PI
 play(s.lift?'Jump':moving?'Run':'Idle',!!s.lift)
 mix.update(dt)
 arena.draw(s,hero,camera.aspect,dt)
 renderer.render(arena.scene,arena.camera)
 arenaLabel('lives','♥'.repeat(s.hp)+'♡'.repeat(5-s.hp))
 arenaLabel('galeTitle',(s.phase+1)+'/3 · '+phases[s.phase]+(s.phase<2?' · '+s.points+'/2':''))
 const action=$('castWind')
 action.hidden=s.phase!==2||!!s.win
 arenaLabel('castWind',s.mixed?'Tarik!':'Racik')
 action.disabled=s.mixed&&(!closeEnough(s)||s.time<2.5)
 $('galeClock').style.width=100*(1-s.time/duration[s.phase])+'%'
 arenaLabel('galeHint',s.win?'Gusty • Aku bebas!':s.flash?'Aduh! Coba lagi, ya.':
  s.phase===0?(safe(s)?'Bagus! Tetap di sini.':'Masuk kotak hijau '+(coverX(s)<0?'di kiri!':'di kanan!')):
  s.phase===1?(s.hit?'Siap untuk gelombang berikutnya!':s.z-waveZ(s)<2.9?'Lompat sekarang!':'Lompati gelombang biru!'):
  !s.mixed?'Ketuk Racik untuk membuat oranye.':!closeEnough(s)?'Dekati Gusty di tengah!':s.time<2.5?'Tunggu Gusty turun…':'Tarik sekarang!')
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&battle&&!panel.open)galeBook()
})

let opening=null,pendingWind=false
function beginOpening(id){
 panel.close();clear()
 opening={id,time:0,shot:-1}
 $('game').classList.add('movie')
 $('skipIntro').hidden=$('chapterTitle').hidden=false
 $('chapterTitle').textContent=openings[id].title
 hero.visible=shadow.visible=vehicle.visible=friend.visible=guideLight.visible=wave.visible=false
 if(windFriend)windFriend.visible=false
 if(birdFriend)birdFriend.visible=false
 if(id)makeGarden()
 for(const o of Object.values(questArt))o.visible=false
 if(id===0)updateGarden?.(-1)
 openingFrame(0)
}
function finishOpening(){
 if(!opening)return
 if(opening.id===2&&!night.stage)setNight(1)
 opening=null;clear();previous=-1
 $('game').classList.remove('movie')
 $('skipIntro').hidden=$('chapterTitle').hidden=true
 sparks.visible=false
 tick(0);chapterFrame(0)
 say(activeTask()[1],6000)
}
$('skipIntro').onclick=finishOpening
function openingFrame(dt){
 const {id}=opening
 opening.time+=dt
 const shot=shotAt(id,opening.time)
 if(!shot)return finishOpening()
 const {i,line,u}=shot,t=opening.time
 if(i!==opening.shot){opening.shot=i;say(line,30000)}
 animate(elapsed+t)
 const mimi=questArt[1]
 if(id===0){
  // Begin in full colour. The wind carries the colours up and out of the square.
  tint(i===0?100:i===1?54-64*u:-10,8)
  sparks.visible=i===1
  if(i===1)sparks.children.forEach((o,j)=>{
   const a=t*3+j*2.4,r=(1-u)*(3+j%9)+.5
   o.position.set(r*sin(a),3+u*10+j%6,r*cos(a))
   o.rotation.z=a
  })
  mimi.visible=true
  mimi.position.set(-5,ground(-5,9)+1.66+.08*sin(4*t),9)
  mimi.rotation.set(0,.2,.08*sin(3*t))
  if(i===2){
   camera.position.set(-4,ground(-5,9)+2.5,15-u)
   camera.lookAt(-5,ground(-5,9)+1.4,9)
  }else{
   camera.position.set(12-2*t,14-.8*t,23-t)
   camera.lookAt(0,5,0)
  }
 }else if(id===2){
  tint(100,2)
  mimi.visible=i===2
  windFriend.visible=i===0
  sparks.visible=i!==2
  const a=i===1?136:0,b=i===1?4:9,h=ground(a,b)
  windFriend.position.set(a,h+.2,b);windFriend.rotation.y=.22;windFriend.wave(t)
  sparks.children.forEach((o,j)=>{
   const r=i===0?.65+j*.045:2+j*.27
   o.position.set(a+r*cos(j+t)+u*2,h+1.6+.64*sin(t*3+j),b+r*sin(j+t))
  })
  if(i===2){
   mimi.position.set(-5,ground(-5,9)+1.66,9);mimi.rotation.y=0
   camera.position.set(-4,h+3,15-u);camera.lookAt(-5,ground(-5,9)+1.5,9)
  }else{
   camera.position.set(a+u*3,h+(i===0?2:7),b+(i===0?5:13)-u)
   camera.lookAt(a,h+1.5,b)
  }
 }else{
  tint(100,1)
  updateGarden(i===2?0:4,t,0,-126,12,0)
  if(i===0){
   camera.position.set(-112-10*u,14-4*u,21-4*u)
   camera.lookAt(-130,ground(-126,6)+3,3)
  }else if(i===1){
   const h=ground(-145,-1)+3
   camera.position.set(-143-u,h+2,9-2*u)
   camera.lookAt(-145,h,-1)
  }else{
   camera.position.set(2-u,ground(0,7)+3,14-2*u)
   camera.lookAt(0,ground(0,7)+1.55,7)
  }
 }
}

let last=performance.now()
function loop(t){let dt=min(.05,(t-last)/1000);last=t;if(model&&!loading&&!panel.open&&!sheet.open){if(pendingWind){pendingWind=false;beginOpening(1)}
 if(opening){openingFrame(dt);renderer.render(scene,camera)}
 else if(battle)renderGale(dt);else if(colourTime){colourFrame(dt);renderer.render(scene,camera)}else{tick(dt);chapterFrame(dt);renderer.render(scene,camera)}}requestAnimationFrame(loop)}
async function startWorld(){
 let trip
 try{trip=JSON.parse(localStorage.getItem(worldKey))}catch{}
 if(!validTrip(trip))return change(0)
 ;({x,y,z,yaw,pitch,facing,fast,goal,zoom,muted}=trip)
 visited=new Set(trip.visited.filter(i=>landmarks[i]))
 for(let i of visited)landmarks[i].visible=false
 $('count').textContent='★ '+visited.size+' / 7'
 chapter=trip.chapter??0
 if(chapter===13){
  mentari=threadStep(trip.mentari);night=readNight(trip)
  if(mentari>=9){
   look=trip.look||mentari>=10?clean(trip.look):null
   looks=Array.isArray(trip.looks)?trip.looks.slice(0,6).map(clean):[]
  }
  if(mentari===14){windPet=!!trip.windPet;secondPet=petState(trip.secondPet??secondPet)}
 }
 pet=petState(trip.pet);friend.dress(pet)
 await change(0)
 if(!model)return
 styleHero()
 car=flying=false;age=2
 if(flying)play('Fly')
 controls();say('Yuk, lanjut menjelajah!')
 $('audio').classList.toggle('on',!muted)
 if(!muted)window.addEventListener('pointerdown',()=>{if(!muted)song()},{once:true})
 try{history.replaceState(null,'',location.pathname)}catch{}
}
window.addEventListener('pagehide',rememberTrip)
document.addEventListener('visibilitychange',()=>{if(document.hidden)rememberTrip()})
setInterval(rememberTrip,4000)
function openingButtons(){
 const movies=document.createElement('div')
 movies.className='chapter'
 openings.forEach(({title},id)=>{
  if(id&&chapter!==13||id===2&&!third())return
  const button=document.createElement('button')
  button.textContent='▶ Pembuka Bab '+(id+1);button.title=title
  button.onclick=()=>beginOpening(id)
  movies.append(button)
 })
 return movies
}
function welcome(){
 const complete=chapter===13
 const title=complete?activeTask()[0]:chapter?steps[chapter][0]:'Pagi yang Kehilangan Warna'
 const hint=complete?activeTask()[1]:chapter?steps[chapter][1]:'Angin misterius mengambil warna desa. Mimi menunggumu di dekat air mancur!'
 show('<div class="welcome"><img src="'+names[rank]+'.png" alt=""><div><small>'+(third()?'BAB 3 · MALAM TANPA LAMPU':complete?'BAB 2 · PITA YANG TERBANG':'BAB 1 · DESA PELANGI')+'</small><h2>'+title+'</h2><p>'+hint+'</p></div></div><div class="chapter"><button class="primary" id="begin">'+(chapter?'Lanjutkan petualangan':'Mulai petualangan')+'</button><button id="learn">Buku Panduan</button><button id="settings">Pengaturan</button></div>')
 if(chapter){
  const watch=document.createElement('button')
  watch.textContent='▶ Tonton cerita';watch.id='watch'
  watch.onclick=()=>{
   show('<h2>Tonton cerita</h2><p>Pilih pembuka yang ingin kamu tonton lagi.</p><button id="backMovies">Kembali</button>')
   const list=openingButtons()
   for(const [i,b] of [...list.children].entries())b.textContent='▶ '+openings[i].title
   $('backMovies').before(list)
   $('backMovies').onclick=welcome
  }
  $('begin').after(watch)
 }
 $('begin').onclick=()=>{
  panel.close();goal=-1
  if(!chapter){home();progressTo(1)}
  else if(third())continueNight()
  else if(!complete)questMenu()
 }
 $('learn').onclick=()=>$('book').click()
 $('settings').onclick=()=>{
  show('<h2>Pengaturan</h2><div class="chapter"><button id="soundSetting"></button><button id="backStart">Kembali</button></div><p>Buka Buku untuk menyimpan atau memulihkan cadangan.</p>')
  const toggle=$('soundSetting')
  const refresh=()=>toggle.textContent=muted?'Musik mati':'Musik aktif'
  refresh();toggle.onclick=()=>{$('audio').click();refresh()}
  $('backStart').onclick=welcome
 }
}
async function launch(){
 const intent=location.hash
 await startWorld()
 if(model){
  tick(0);chapterFrame(0)
  $('loading').style.display='none'
 }
 if(model&&third()&&(night.stage===8||intent==='#bab3')){
  if(night.stage===8)colourMovie(true)
  else if(night.stage===4)openBoutique('cape')
  else nightMenu()
  return
 }
 if(!model||chapter===12||intent==='#lanjut'&&chapter>0)return
 if(intent==='#pembuka-1'||intent==='#pembuka-2'&&chapter===13){
  beginOpening(intent==='#pembuka-1'?0:1)
  return
 }
 if(intent==='#misi'){
  goal=-1
  if(!chapter){home();progressTo(1)}
  else if(chapter!==13)questMenu()
 }else welcome()
}
launch();requestAnimationFrame(loop)
