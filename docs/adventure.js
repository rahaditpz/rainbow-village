const trip=data.trip??={step:0,room:[],park:null}
let city,visiting=false
// Each trip keeps its own progress. The original seven crystals remain intact.
const regions=[
 {name:'Desa Pelangi',x:-5.7,z:3.3,dir:0,color:'#c84586'},
 {name:'Kebun Mentari',x:-55,z:6,dir:0,color:'#da7535',npc:3,job:'Panen wortel',ask:'Aku mau membuat sup. Yuk, tanam tiga wortel! Ketuk petak tanah, siram, lalu panen.',item:'Wortel',reward:'Topi petani',end:'Supnya harum! Ini topi kebun untukmu.',spots:[[-61,-6],[-56,-6],[-51,-6]]},
 {name:'Hutan Peri',x:54,z:6,dir:0,color:'#227b68',npc:4,job:'Cari kunang-kunang',ask:'Tiga kunang-kunang tersesat. Dekati cahaya emas di antara jamur. Ajak mereka pulang!',item:'Kunang-kunang',reward:'Sayap peri',end:'Mereka sudah pulang! Pakai sayap ini. Ketuk Lompat lagi di udara!',spots:[[45,-10],[64,-18],[72,4]]},
 {name:'Pantai Mutiara',x:20,z:43,dir:Math.PI,color:'#2876c6',npc:5,job:'Kumpulkan kerang',ask:'Bantu aku membuat kalung, ya! Cari tiga kerang. Jalan ke air untuk berenang.',item:'Kerang',reward:'Mahkota laut',end:'Kalungnya cantik sekali! Ini mahkota untukmu.',spots:[[8,49],[-4,57],[-19,63]]},
 {name:'Bukit Bintang',x:8,z:-34,dir:0,color:'#8055ad',npc:1,job:'Nyalakan bintang',ask:'Bintang di bukit padam. Naik ke puncak. Sentuh tiga bintang agar langit terang lagi!',item:'Bintang',reward:'Bintang kecil',end:'Lihat, bintangnya menyala! Satu akan menemanimu.',spots:[[6,-43],[-7,-51],[0,-59]]},
 {name:'Rumahku',x:-16,z:11,dir:Math.PI,color:'#ad609b'}]
const logbook=trip.logbook??={focus:0,progress:[-1,-1,-1,-1,-1],chests:[],clock:0,hat:0}
const treasure=[[-74,19],[73,-39],[-53,51],[-22,-48],[44,35],[68,62]]
const iconArt=[()=>sweet(10),()=>path('M-9-7H9L0 19Z','#ff922f')+path('M0-5L-11-17L0-13L10-19L5-5','#42b45c'),()=>ovalAt(-8,-4,7,11,'#99e2fa')+ovalAt(8,-4,7,11,'#99e2fa')+circle(0,5,9,'#ffcb2e'),()=>path('M-6 15Q-29-9-12-10Q-8-20 0-12Q11-20 14-8Q27-4 6 15Z','#f98eb2')+path('M-2 12L-9-7L1 8L9-7L3 12','white'),()=>star(0,0,.95),()=>path('M-14 15V-4H14V15Z','#ffdaa0')+path('M-21-3L0-19L21-3Z','#fc6c87')+rect(-4,3,8,12,2,'#995379')]
function regionIcon(i){return svg(iconArt[i](),'-24 -24 48 48')}
function worldMap(){
let [x,z]=city.position()
let route=path('M-84 35H84V72H-84Z','#ffe5ac')+path('M-84 54Q-48 49 0 54T84 54V72H-84Z','#70d7f4')+
path('M-84-72H-28V34H-84Z','#e4df87')+path('M31-72H84V34H31Z','#74cfaa')+
'<path d="M-61 8H64M-20 8V-8H20V39M8-8V-34" stroke="#fffbe8" stroke-width="5" fill="none" stroke-linejoin="round"/>'+
Array.from({length:7},(_,j)=>path('M'+(-34+j*9)+' -42l8 -19 9 19Z','#aba3e1')).join('')+
regions.map((v,i)=>group(v.x,v.z,.36,circle(0,0,27,'white')+iconArt[i]())).join('')+
circle(x,z,4,'#57316d')+circle(x,z,2.4,'white')
modal('Peta dunia','<div class="atlas"><div>'+svg(route,'-84 -72 168 144')+'</div><div><p>Titik ungu itu kamu.<br>Mau ke mana?</p>'+regions.map((v,i)=>option(regionIcon(i)+v.name+(i>0&&i<5&&logbook.progress[i]===4?' ★':''),'city.travel('+i+')')).join('')+'</div></div>')
}
function backpack(){
modal('Tas petualang · '+data.coins+' koin','<div class="inventory">'+regions.slice(1,5).map((v,j)=>{
let n=logbook.progress[j+1]
return '<div>'+regionIcon(j+1)+'<strong>'+v.item+' · '+Math.max(0,Math.min(3,n))+'/3</strong><p>'+(n===4?v.reward:v.job)+'</p>'+option(n===4?(logbook.hat===j+1?'Lepas':'Pakai'):'Ke sana',n===4?'city.equip('+(j+1)+')':'city.travel('+(j+1)+')')+'</div>'
}).join('')+'</div><p>Kristal pelangi '+Math.min(7,Math.max(0,trip.step-1))+'/7　 ·　 Peti rahasia '+logbook.chests.length+'/6</p>'+option('Lanjut misi Mimi','city.travel(0)',true))
}
function questGoal(){
let step=activeStep();if(step)return [step.title,...storyPos(step)]
let i=logbook.focus,v=regions[i],n=logbook.progress[i]
if(i===5)return ['Masuk rumah',-16,13]
if(!i)return missions[trip.step]
if(n===4)return ['Buka peta untuk jalan lagi',v.x,v.z]
if(n<0||n===3)return [(n<0?'Sapa ':'Kembali ke ')+petNames[v.npc],v.x+1.7,v.z+(i===3?2.5:-2.5)]
return [(i===1?['Tanam wortel','Siram wortel','Panen wortel'][logbook.garden||0]:v.job)+' · '+n+'/3',...v.spots[n]]
}

const missions=[
['Sapa Mimi di taman',-4,1],['Hias kue di Sweet Bakery',-16,-12],['Pilih baju di Fashion Studio',0,-12],['Antar kue ke Mimi',-4,1],['Cari telur di Magic Lab',16,-12],['Hias mobil di bengkel',16,12],['Buat hijau di Color Lab',0,12],['Lompat ambil kristal!',-16,0],['Pulang ke rumah',-16,12],['Jelajahi kota!',-4,1]]
function advance(n){
if(trip.step!==n||tale.active)return
trip.step++;if(n>0&&n<=7)data.coins+=3
save();fx('win');if(city)city.refresh()
}
let cityLoading=false
async function journey(){
if(window.studioStory)return followStory()
if(typeof hybridRig==='undefined'){
 if(cityLoading)return
 cityLoading=true
 say('Menyiapkan kota…')
 try{
  for(const file of ['face','locks','hybrid-data','hybrid']){
   if(document.querySelector('script[data-ready="'+file+'"]'))continue
   await new Promise((resolve,reject)=>{
    const node=document.createElement('script')
    node.onload=()=>{node.dataset.ready=file;resolve()}
    node.onerror=reject;node.src='./'+file+'.js';document.head.append(node)
   })
  }
 }catch{say('Kota belum siap. Coba lagi, ya!');return}
 finally{cityLoading=false}
}
if(!city){
try{city=createCity()}catch(e){console.error(e);say('Kota 3D belum terbuka. Coba buka ulang di browser lain.');return}
}
let comingBack=visiting;visiting=true;town.hidden=true;pop.hidden=true;main.classList.add('exploring');$('#world').hidden=false
city.resume()
if(!trip.started){trip.started=true;save();guide(0)}
else if(!tale.active&&comingBack&&trip.lastStory!==trip.step&&trip.step>1&&trip.step<8){
trip.lastStory=trip.step;save()
talk(0,({2:'Wangi sekali kuenya! Yuk, pilih baju pesta di Fashion Studio.',3:'Cantik sekali! Bawa kuenya ke taman, ya. Aku tunggu!',5:'Teman baru kita lucu! Yuk, ke bengkel. Hias mobilmu, lalu ketuk Jalan!',6:'Mobilmu siap! Ayo ke Color Lab. Coba buat warna daun.',7:'Lihat, ada kristal di taman! Dekati, lalu lompat untuk mengambilnya.'})[trip.step]||'Yuk, ikuti panah kuning!',option('Ayo!','pop.hidden=true',true))
}
}
function exitCity(){
city.pause();visiting=false;$('#world').hidden=true;main.classList.remove('exploring');home()
}
function visit(i){
city.pause();$('#world').hidden=true;main.classList.remove('exploring');pop.hidden=true
enter(i)
if(!tale.active&&i===0&&trip.step===6)start(1,1)
}
function talk(i,text,buttons=''){
modal(petNames[i],'<div class="book">'+pet(i)+'<div class="speech">'+text+'</div></div><div class=row>'+buttons+'</div>')
}
function helpGoal(){
if(activeStep())return guide()
if(rank()===2&&!logbook.focus)return islandMenu()
if(city?.inside())return room()
if(logbook.focus===5)return talk(0,'Dekati pintu rumahmu. Ketuk Masuk Rumahku.')
if(logbook.focus){let i=logbook.focus,n=logbook.progress[i],v=regions[i];return talk(v.npc,n<0?'Dekati aku dan ketuk Sapa!':n===3?'Semua sudah terkumpul. Kembali ke aku, ya!':n===4?'Hebat! Buka Peta untuk mencari teman lain.':v.ask)}
let steps=['Aku di taman, dekat mobilmu. Jalan ke arah panah, ya!','Buat kue kesukaanmu. Tambah hiasan, lalu ketuk Simpan.','Warnai gaunmu, lalu ketuk Simpan. Kamu juga boleh pakai baju dari album.','Kue dan bajumu sudah siap! Temui aku di taman.','Ikuti warna di kiri. Saat telur muncul, ketuk telurnya.','Hias mobilmu. Kalau sudah, ketuk Jalan!','Campur biru dan kuning di Color Lab.','Dekati kristal di rumput. Turun dari mobil, lalu lompat!','Cari rumahmu. Ada hadiah di sana!','Pelangi sudah kembali! Kamu bebas main di mana saja.']
talk(0,steps[trip.step])
}
function closet(){
if(!data.outfits.length)return visit(3)
modal('Pilih bajumu','<div class=row>'+data.outfits.map((o,i)=>'<button style="width:11cqw;padding:0" onclick="wear('+i+')">'+svg(doll(o.a,o.s,o.h))+'</button>').join('')+'</div>')
}
function wear(i){trip.wear=data.outfits[i];advance(2);save();pop.hidden=true;if(!$('#world').hidden)city.resume();else home()}
function room(){
if(!tale.active&&trip.step===8){advance(8);data.coins+=10;save();say('Pelangi kembali! +10 koin')}
let items=['Karpet','Tanaman','Sofa','Lampu'],objects=[
ovalAt(140,128,99,21,'#f295c9')+ovalAt(140,128,86,16,'#ffe4bb'),
rect(20,85,24,35,6,'#d78562')+circle(31,74,22,'#66bc79')+flower(32,72,.7,'white'),
rect(163,65,95,52,12,'#ab73c7')+rect(166,89,88,18,7,'#dbadff')+rect(172,73,25,18,3,'#fff1ad'),
rect(236,32,4,65,2,'#b47358')+path('M217 42L226 13H250L259 42Z','#ffcb56')]
let pic=rect(0,0,280,155,12,'#f8dcfc')+rect(0,98,280,57,6,'#ffd6b4')+rect(72,8,83,62,7,'white')+rect(77,13,73,52,4,'#91def9')+circle(92,28,9,'#fff1a1')+rect(111,9,5,58,1,'white')+objects.map((v,i)=>trip.room.includes(i)?v:'').join('')+group(53,33,.53,doll(...wardrobe3D()))+(data.pet>=0?group(146,103,.25,animal(data.pet)):'')
modal('Rumahku · '+data.coins+' koin','<div style="width:37cqw;margin:auto">'+svg(pic,'0 0 280 155')+'</div><div class=row>'+items.map((n,i)=>option(n+(trip.room.includes(i)?' ✓':' · 4'),'furnish('+i+')')).join('')+'</div><p class=row>'+option('Ganti baju','closet()')+option('Parkir mobil','city.park()')+(rank()===2?option('Lantai dua','bonusPlace(5)'):'')+option('Peluk teman',data.pet>=0?'talk(data.pet,"Peluk hangat untukmu! Yuk, main lagi!")':'visit(2)')+'</p>')
}
function furnish(i){if(trip.room.includes(i))return;if(data.coins<4)return say('Yuk, cari koin dulu!');trip.room.push(i);city.syncRoom();data.coins-=4;save();room()}
function wardrobe3D(){let o=trip.wear||data.outfits[0];if(!o&&tale.age===0)return [['#ffbf00','#722dc4','#ff377e',tale.tint||'#6731b3'],0,4];return [o?.a||['#ffc6dd','#9871ce','#ff7299'],o?.s||0,o?.h||0]}
function createCity(){
const signposts=[]
const T=THREE,view=$('#cityView'),scene=new T.Scene(),cam=new T.PerspectiveCamera(51,16/9,.1,105)
const R=new T.WebGLRenderer({canvas:view,antialias:true,alpha:false})
R.setSize(1280,720,false)
scene.background=new T.Color('#a7e6ff');scene.fog=new T.Fog('#c5ecfc',28,74)
scene.add(new T.HemisphereLight(0xfffaff,0xffedec,2.05))
let sun=new T.DirectionalLight(0xfff5dd,1.8);sun.position.set(-9,18,9);scene.add(sun)
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,14,10),tube=new T.CylinderGeometry(1,1,1,18),cone=new T.CylinderGeometry(.6,1,1,12),gem=new T.OctahedronGeometry(.65)
const mats=new Map(),walls=[],sights=[],water=[],keys={},clock=new T.Clock()
function place(p,x,y,z){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
function shape(p,g,c,x,y,z,w,h,d){
if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}))
let m=new T.Mesh(g,mats.get(c));p.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m
}
const box=(p,c,...v)=>shape(p,cube,c,...v),ball=(p,c,...v)=>shape(p,orb,c,...v),cyl=(p,c,x,y,z,r,h)=>shape(p,tube,c,x,y,z,r,h,r)
function shadow(p,x,z,r){return ball(p,'#68ac91',x,.025,z,r,.022,r*.7)}
function tag(p,name,y,size=3.8){
let canvas=document.createElement('canvas');canvas.width=512;canvas.height=110
let ctx=canvas.getContext('2d');ctx.fillStyle='#fffaf5';ctx.beginPath();ctx.roundRect(3,3,506,104,48);ctx.fill();ctx.fillStyle='#603888';ctx.font='bold 52px sans-serif';ctx.textAlign='center';ctx.fillText(name,256,73,470)
let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
let sprite=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));sprite.position.y=y;sprite.scale.set(size,size*.215,1);p.add(sprite);signposts.push(sprite);return sprite
}
const lawn='#91d881',cream='#fff2ce',dark='#523e62',pink='#ff74a9',sky='#81dafa'
const scenery=[],spinners=[],floaters=[],props=[],interact=[],trunks=[],clouds=[]
let inside=false,skyTime=logbook.clock||0,canBoost=false,pitch=.24,zoom=1,freeUntil=0
const outdoors=place(scene,0,0,0)
function hill(x,z){return 12*Math.pow(Math.max(0,1-((x/32)**2+((z+58)/28)**2)),2)}
function floorAt(x,z){if(rank()===2&&Math.hypot(x+54,z-62)<14)return .1;return z>54?-.66:hill(x,z)}
function section3(x,z,range=49){
let root=place(outdoors,x,0,z);scenery.push([root,x,z,range]);return root
}
box(scene,lawn,0,-.22,-20,185,.4,115)
box(scene,'#ffe0a0',0,-.16,45,185,.32,18)
box(scene,'#41c7e7',0,-.26,89,230,.46,70)
box(scene,'#bfe579',-58,-.136,-18,51,.26,108)
box(scene,'#76d197',58,-.14,-18,51,.26,108)
let terrain=new T.PlaneGeometry(64,56,48,42);terrain.rotateX(-Math.PI/2)
let pts=terrain.attributes.position
for(let i=0;i<pts.count;i++)pts.setY(i,hill(pts.getX(i),pts.getZ(i)-58))
terrain.computeVertexNormals()
shape(scene,terrain,'#b3df91',0,-.018,-58,1,1,1)
for(let j=0;j<18;j++)for(let side of [-1,1]){
ball(scene,j%2?'#97cfb7':'#8ab3c8',side*95,1,j*8-77,11,7+j%6,11)
ball(scene,j%2?'#869fc9':'#93bad3',j*11-93,-1,-87,14,17+j%5,13)
}
for(let i=0;i<7;i++)for(let j=0;j<6;j++){
let x=-78+i*25,z=-66+j*25
let c=place(scene,x,17+i%4*2,z)
for(let k=-1;k<=1;k++)ball(c,'#ffffff',k*3,-Math.abs(k),0,4.5,2,2.8)
clouds.push([c,x])
}
function road(x,z,w,d){
box(scene,'#b6a5b6',x,.012,z,w,.04,d)
for(let j=3;j<Math.max(w,d)-1;j+=5)box(scene,cream,w>d?x-w/2+j:x,.041,w>d?z:z-d/2+j,w>d?2:.15,.01,w>d?.15:2)
}
road(-43,8,44,5.4);road(43,8,44,5.4);road(20,24.7,5.4,28);road(8,-20,5.4,19)
for(let j=-1;j<=1;j+=2){
box(scene,'#8ddfea',j*34,.012,-1,6,.033,36)
box(scene,'#c18a64',j*34,.04,8,8,.06,6)
for(let k=-1;k<=1;k+=2){
box(scene,cream,j*34,.95,8+k*3,8,.2,.2)
for(let l=-3;l<=3;l+=2)box(scene,'#a76c50',j*34+l,.52,8+k*3,.28,1.04,.28)
}
for(let k=0;k<13;k++)box(scene,'#d79d7d',j*34-3.6+.6*k,.077,8,.53,.025,5.8)
}
function grove(p,x,z,k,conifer=false){
let g=place(p,x-p.position.x,hill(x,z),z-p.position.z)
trunks.push([x,z]);cyl(g,'#a96750',0,1,0,.38,2.6)
if(conifer){
for(let i=0;i<3;i++)shape(g,cone,['#277d78','#35a682','#57c18b'][i],0,2.4+1.38*i,0,2.15-i*.46,2.3,2.15-i*.46)
}else{
ball(g,k%2?'#82c759':'#57b779',0,3,0,1.9,2.15,1.86)
for(let j=0;j<4;j++)ball(g,'#ff5f61',1.65*Math.cos(j*1.57),2.5+j*.27,1.65*Math.sin(j*1.57),.29,.31,.29)
}
}
const farm=section3(-55,0,60),woods=section3(55,-6,62),beach=section3(0,47,90)
for(let j=0;j<3;j++){
let x=-71+j*15,z=-21-j%2*6,p=place(farm,x+55,0,z)
walls.push([x,z,4,3])
box(p,j===1?'#ed6b61':'#ffbc59',0,2.3,0,8,4.6,6)
for(let a of [-1,1]){box(p,'#ab4849',a*2.13,5.13,0,5.5,.46,7).rotation.z=-a*.48;box(p,'#fff5d2',a*3.2,2,3.05,1.2,1.5,.16)}
box(p,cream,0,1.73,3.1,3.5,3.5,.2)
for(let a of [-1,1])box(p,'#bc6752',0,1.7,3.3,.28,4.35,.1).rotation.z=a*.78
for(let k=0;k<6;k++)grove(farm,-75+k*6,17+j*6,k+j)
}
let mill=place(farm,-15,0,-4)
shape(mill,cone,cream,0,4,0,3,8,3);shape(mill,new T.ConeGeometry(2.7,3,12),'#e66465',0,9.4,0,1,1,1)
let fan=place(scene,-70,6,-1);spinners.push(fan)
for(let j=0;j<4;j++){let arm=place(fan,0,0,0);arm.rotation.z=j*1.571;box(arm,'#915b4b',0,2.55,0,.22,5.1,.28);box(arm,'#fff4c9',.57,3.2,0,1.05,3.5,.17)}
ball(fan,'#f4af43',0,0,.2,.73,.73,.5);walls.push([-70,-4,2.5,2.5])
for(let j=0;j<3;j++){
box(farm,'#ba7753',-6+5*j,.05,-6,4.15,.12,6)
for(let k=0;k<5;k++)box(farm,'#dd9b6c',-6+5*j,.13,-8.4+k*1.18,3.7,.13,.73)
}
for(let j=0;j<22;j++){
let x=-23+j*1.7,z=-13+Math.sin(j*.42)
cyl(farm,'#418150',x,.74,z,.1,1.5)
for(let k=0;k<7;k++)ball(farm,'#ffca3d',x+.4*Math.cos(k*.898),1.6+.4*Math.sin(k*.898),z,.23,.23,.17)
ball(farm,'#96563c',x,1.6,z+.1,.29,.29,.15)
}
for(let j=0;j<82;j++){
let x=37+(j*19.27)%44,z=-53+(j*8.23)%86
if(Math.abs(z-8)<5||regions[2].spots.concat([[54,2]]).some(([a,b])=>Math.hypot(x-a,z-b)<4))continue
grove(woods,x,z,j,true)
}
for(let j=0;j<28;j++){
let x=Math.sin(j*3.42)*17,z=Math.cos(j*.46)*17-3
if(Math.abs(z-14)<4)continue
let p=place(woods,x,0,z),k=j%5===0?1.9:.72;p.scale.setScalar(k)
cyl(p,cream,0,.65,0,.4,1.3);ball(p,j%2?'#b775ec':'#fb6696',0,1.4,0,1.21,.76,1.21)
for(let a of [-1,1])ball(p,cream,a*.5,1.78,.83,.22,.2,.22)
}
for(let j=0;j<5;j++){
let a=j*.7-1.4
let g=place(woods,Math.sin(a)*8,0,-6-Math.cos(a)*5)
cyl(g,'#ffdfb9',0,1.42,0,1.35,2.85)
ball(g,j%2?'#b285fe':'#ff748e',0,2.88,0,2.12,1.37,2.12)
for(let k=-1;k<2;k++)ball(g,'#fff8ef',k,3.41,1.81-Math.abs(k)*.24,.29,.29,.27)
box(g,'#a46265',0,.77,1.32,.89,1.5,.17)
ball(g,'#ffdc79',.22,.76,1.44,.08,.08,.08)
}
for(let j=0;j<12;j++){
let x=22+j*3.1,z=12
let palm=place(beach,x,0,z)
cyl(palm,'#e88a61',0,.77,0,.1,1.5)
box(palm,j%2?'#ff8bb4':'#fff4af',0,1.43,0,3.12,.28,.28)
}
for(let j=0;j<7;j++){
let sail=place(beach,-60+j*18,0,21+j%3*3)
ball(sail,j%2?pink:'#ffc13e',0,.27,0,2.6,.54,1)
cyl(sail,'#a35448',0,2,0,.083,4.1)
shape(sail,new T.ConeGeometry(1.42,3.8,3),cream,-.45,2.47,0,1,1,.22)
}
for(let i=0;i<17;i++){
let x=-76+i*9
if(Math.abs(x-20)<5)continue
let palm=place(beach,x,0,-7+i%2*6)
cyl(palm,'#b6784e',0,2,0,.33,4)
for(let j=0;j<7;j++){
let frond=place(palm,0,4,0);frond.rotation.y=j*.898
ball(frond,j%2?'#55ba71':'#3ca67e',1.25,0,0,1.96,.29,.62).rotation.z=-.25
}
if(i%2||Math.abs(x+4-20)<4)continue
let shade=place(beach,x+4,0,1);cyl(shade,'white',0,1.52,0,.088,3.2)
shape(shade,new T.ConeGeometry(2.45,1.24,10),[pink,sky,'#ffa84d'][i%3],0,3.12,0,1,1,1)
box(shade,'#fff3e2',0,.04,1,2.2,.09,4)
for(let k=0;k<4;k++)box(shade,pink,0,.1,k,2.2,.015,.46)
}
for(let j=0;j<35;j++){let wave=ball(scene,'#bdfff7',-84+(j*13)%168,.01,54+j%6*3.3,2.25,.05,.18);floaters.push([wave,.025])}
for(let j=0;j<10;j++){
let x=(j%2?-1:1)*(13+j%5*2.6),z=-36-j*3.4
let p=place(scene,x,hill(x,z),z);shape(p,gem,'#a58be9',0,1.14,0,1.2,2.6,1.2)
}
for(let j=0;j<15;j++){let x=8-j*.55,z=-30-j*2;ball(scene,'#edd9b4',x,hill(x,z),z,1.55,.1,1.17)}
for(let [i,v] of regions.entries()){
if(!v.npc)continue
let x=v.x+1.7,z=v.z+(i===3?2.5:-2.5),npc=place(scene,x,hill(x,z),z)
critter(npc,v.npc);tag(npc,petNames[v.npc],2.36,2.3);tag(place(scene,x-6,hill(x-6,z),z+(i===3?5:-5)),v.name,3.1,4.35)
sights.push([x,z,petNames[v.npc],10+i,npc])
v.spots.forEach(([x,z],j)=>{
let p=place(scene,x,floorAt(x,z),z)
props.push({p,i,j});sights.push([x,z,'',20+i,null,j,p])
if(i===1){
let seed=place(p,0,.24,0);ball(seed,'#ffde73',0,.16,0,.46,.23,.35)
let sprout=place(p,0,.24,0);for(let a of [-1,1])ball(sprout,'#59c147',a*.28,.4,0,.46,.22,.27).rotation.z=a*.59
let root=place(p,0,.24,0);shape(root,cone,'#ff8c29',0,.5,0,.5,1.05,.5).rotation.x=Math.PI
for(let a of [-1,1])ball(root,'#399952',a*.26,1.24,0,.25,.52,.26).rotation.z=-a*.6
}else if(i===2){
ball(p,'#ffdf27',0,0,0,.52,.61,.5);for(let a of [-1,1])ball(p,'#bffaff',a*.56,.46,0,.36,.52,.14).rotation.z=-a*.67
face(p,.14,.45,.86);floaters.push([p,1.6])
}else if(i===3){
for(let k=-2;k<=2;k++)ball(p,k%2?'#ff80af':'#ffbaba',k*.28,.8,0,.33,.79,.4).rotation.z=-k*.32
ball(p,cream,0,.49,.34,.42,.42,.42);p.rotation.y=Math.PI
}else{
for(let k=0;k<5;k++){let arm=place(p,0,1.4,0);arm.rotation.z=k*1.257;shape(arm,new T.ConeGeometry(.47,1.25,6),'#ffe13c',0,.55,0,1,1,1)}
spinners.push(p)
}
})
}
treasure.forEach(([x,z],j)=>{
let p=place(scene,x,floorAt(x,z),z)
box(p,'#c76b39',0,.53,0,1.8,1.07,1.24);box(p,'#ffd559',0,.84,0,1.88,.16,1.3);box(p,'#ffe879',0,.62,.65,.35,.4,.1)
p.visible=!logbook.chests.includes(j);sights.push([x,z,'Buka peti',30,null,j,p])
})

for(let i of [-1,1]){
box(scene,'#b6a5b6',0,.01,i*8,45,.03,5.4);box(scene,'#b6a5b6',i*20,.01,0,5.4,.03,20)
for(let j=-16;j<=16;j+=4)box(scene,cream,j,.04,i*8,1.9,.015,.14)
for(let j=-4;j<=4;j+=4)box(scene,cream,i*20,.04,j,.14,.02,1.9)
box(scene,'#ffe0b3',0,.02,i*12,49,.06,2.6)
box(scene,'#ffe0b3',i*11,.015,0,2,.05,11)
}
for(let i=-4;i<=4;i++)for(let j of [-1,1])box(scene,'white',-6+i*.38,.055,8*j,.19,.025,4)
const roof=new T.ConeGeometry(1,1,28)
const places3=[[-16,-17,1,'Sweet Bakery',pink],[0,-17,3,'Fashion Studio','#c08aff'],[16,-17,2,'Magic Lab','#8368eb'],[16,17,4,'Bengkel Pelangi','#38c2ac'],[0,17,0,'Color Lab','#53b4ed'],[-16,17,5,'Rumahku','#ff9a59']]
for(let [x,z,i,label,c] of places3){
let p=place(scene,x,0,z),dir=-Math.sign(z);p.rotation.y=z>0?Math.PI:0
walls.push([x,z,5,3.5,p]);sights.push([x,z+dir*4,label,i])
box(p,cream,0,2.38,0,9.9,4.76,6.8)
box(p,c,0,.34,0,10,.65,6.9)
box(p,c,0,4.81,0,10.5,.35,7.3)
shape(p,cone,c,0,5.92,0,6.65,2.2,4.94)
shape(p,roof,c,0,7.98,0,4.05,2.18,3.06)
for(let side of [-1,1]){
 let x=4.06*side
 cyl(p,cream,x,3,0,1.47,6)
 cyl(p,'#fff6ec',x,5.76,0,1.68,.32)
 shape(p,roof,c,x,7.27,0,1.94,2.94,1.94)
 ball(p,'#ffd443',x,8.81,0,.24,.26,.24)
}
ball(p,'#ffcf4f',0,9.18,0,.32,.32,.32)
for(let j=0;j<5;j++){
 let petal=place(p,0,6.02,4.13);petal.rotation.z=1.25664*j
 ball(petal,'#ffde61',0,.33,0,.25,.52,.19)
}
ball(p,'#fff5ca',0,6.02,4.3,.24,.24,.1)
box(p,dark,0,1.58,3.44,2.24,3.16,.17);box(p,c,0,1.52,3.58,1.92,3,.14)
ball(p,'#ffe260',.67,1.42,3.74,.14,.14,.12)
for(let a of [-3.13,3.13]){
box(p,'white',a,2.05,3.48,2.47,2.46,.15);box(p,sky,a,2.05,3.6,2.16,2.14,.15)
box(p,'white',a,2.1,3.7,.12,2.25,.1);box(p,'white',a,2.1,3.7,2.25,.12,.1)
box(p,'#ce805d',a,.8,3.87,2.66,.52,.8)
for(let j=-1;j<=1;j++)ball(p,j?'#ff699a':'#ffcf37',a+j*.76,1.19,3.93,.42,.35,.37)
}
for(let j=-5;j<=5;j++){let b=box(p,j%2?c:'white',j*.88,3.85,4,.9,.26,1.54);b.rotation.x=.29;ball(p,j%2?c:'white',j*.88,3.57,4.7,.45,.34,.18)}
tag(place(p,0,0,4.8),label,4.6,5.6)
}
function tree(x,z,i){
let p=place(scene,x,0,z);shadow(p,0,0,1.7);cyl(p,'#a96a46',0,1,0,.29,2.4)
let c=['#52bc89','#ff9cc3','#6cca79','#91cb5a'][i%4]
ball(p,c,0,3,0,1.6,1.8,1.6);ball(p,c,.7,2.6,.6,1.2,1.2,1.1);ball(p,c,-.85,2.55,-.32,1.2,1.22,1.2)
}
for(let i=0;i<9;i++)for(let side of [-1,1]){
let x=-26+6.5*i;if(Math.abs(x-8)>3&&Math.abs(x-20)>4)tree(x,23*side,i)
}
for(let s of [-1,1])for(let i of [-8,8])tree(i,16*s,i===8?1:0)
for(let i=0;i<8;i++){let x=30*Math.cos(i*.785),z=30*Math.sin(i*.785);for(let j=-1;j<=1;j++)ball(scene,'white',x+j*2,10+(i%3)-Math.abs(j),z,2.8,1.34,1.8)}
for(let i=0;i<56;i++){let x=Math.sin(i*15)*7+(i%2?9:-9),z=Math.sin(i*47)*4.8;ball(scene,['#ff769d','#fff4f5','#ffdb43'][i%3],x,.14,z,.17,.16,.17)}
for(let i=0;i<28;i++){
let x=14*Math.cos(i*2.4),z=4*Math.sin(i*3.7)
cyl(scene,'#5baa66',x,.21,z,.036,.41)
for(let j=0;j<5;j++)ball(scene,i%2?'#fff5fc':'#ff92bf',x+Math.sin(j*1.257)*.16,.44+Math.cos(j*1.257)*.12,z,.125,.115,.09)
ball(scene,'#ffbd35',x,.44,z+.06,.105,.11,.11)
}
for(let j=0;j<35;j++){
 const x=Math.sin(j*3.76)*15,z=j%2?5.92:-5.92
 ball(scene,'#6fbd66',x,.095,z,.55,.25,.47)
 for(let k=0;k<5;k++)ball(scene,j%2?'#fff8e5':'#ff91be',x+.154*Math.sin(k*1.257),.36+.154*Math.cos(k*1.257),z,.111,.115,.105)
 ball(scene,'#ffc534',x,.36,z+.064,.108,.108,.098)
}
let fountain=place(scene,6,0,-3)
cyl(fountain,'#eee7ff',0,.3,0,2.45,.6);cyl(fountain,'#51cbed',0,.64,0,2.22,.12);cyl(fountain,'#fff6f4',0,1,0,.33,1.6);cyl(fountain,'#d4c7ff',0,1.7,0,1.1,.28)
walls.push([6,-3,2.3,2.3])
for(let i=0;i<14;i++)water.push(ball(fountain,'#63deff',0,2,0,.12,.19,.12))
let rainbow=place(scene,0,0,-26)
for(let i=0;i<7;i++)shape(rainbow,new T.TorusGeometry(17-i*.81,.44,8,48,Math.PI),['#ff5c8c','#ff9d42','#ffed50','#77e08d','#6ce3ff','#7096ff','#be81ed'][i],0,0,0,1,1,1)
const crystal=shape(scene,gem,'#d654fa',-16,2,0,.82,1.45,.82)
function face(p,y,z,k){
for(let a of [-1,1]){ball(p,dark,a*.2*k,y,z,.065*k,.095*k,.046*k);ball(p,'white',a*.2*k+.014*k,y+.035*k,z+.04*k,.024*k,.024*k,.018*k);ball(p,'#ff9da6',a*.31*k,y-.107*k,z-.035*k,.073*k,.036*k,.04*k)}
ball(p,'#cc486c',0,y-.123*k,z+.05*k,.058*k,.033*k,.024*k)
}
function critter(p,i){
let c=fur[i];ball(p,c,0,.48,0,.36,.45,.35);ball(p,c,0,1,0,.58,.5,.49);face(p,1,.448,1)
for(let a of [-1,1]){ball(p,c,.28*a,1.44,0,.16,i%3===0?.45:.21,.15);ball(p,c,.22*a,.14,.11,.18,.14,.19)}
}
for(let [x,z,i] of [[-4,1,0],[10,1,1],[-13,-4,2]]){
let npc=place(scene,x,0,z);critter(npc,i);shadow(npc,0,0,.62);tag(npc,petNames[i],2.25,1.8);sights.push([x,z,petNames[i],6+i,npc])
}
const hero=place(scene,-5.7,0,3.3),body=place(hero,0,0,0),vehicle=place(scene,...(trip.park||[-2.4,0,4.6])),friend=place(scene,-5,0,4),feet=[],wheels=[]
// Batch scenery with identical geometry and material to reduce tablet draw calls.
function batch(parent,recursive=false){
let clusters=new Map()
parent.updateMatrixWorld(true)
let inv=parent.matrixWorld.clone().invert()
function collect(o){
if(!o.isMesh||o===crystal||water.includes(o))return
let key=o.geometry.uuid+o.material.uuid
if(!clusters.has(key))clusters.set(key,[])
clusters.get(key).push(o)
}
if(recursive)parent.traverse(collect);else parent.children.forEach(collect)
for(const list of clusters.values()){
if(list.length<2)continue
let item=list[0],mesh=new T.InstancedMesh(item.geometry,item.material,list.length)
list.forEach((node,i)=>{mesh.setMatrixAt(i,inv.clone().multiply(node.matrixWorld));node.removeFromParent()})
parent.add(mesh)
}
}
for(let part of scene.children.slice())if(part.isGroup&&part.children.length===5&&part.children[0].material===mats.get('#68ac91')){
for(let obj of part.children.slice())scene.attach(obj)
}
for(let [root] of scenery)batch(root,true)
for(let wall of walls)if(wall[4])batch(wall[4],true)
batch(scene)
let playing=false,driving=false,yaw=0,angle=0,speed=0,jumpV=0,height=0,run=false,phase=0,near=null,stick=[0,0],gas=false,brake=false,frame,styleKey
// The house has its own walkable floor and furniture.
const house3=place(scene,220,0,0),furniture=[],indoorStops=[
[220,5,'Keluar',40],[214,-3,'Ganti baju',41],[225,-3,'Tidur',42],[214,2,'Hias rumah',43],[225,2,'Peluk teman',44]]
box(house3,'#ffddba',0,-.16,0,16,.3,14)
for(let k=-6;k<7;k++)box(house3,'#efbb9d',0,0,k,16,.01,.032)
for(let a of [-1,1]){
box(house3,'#ffdaec',a*8,3,0,.18,6,14)
box(house3,'#e1ceff',0,3,a*7,16,6,.18)
box(house3,cream,0,.26,a*6.83,16,.5,.14)
box(house3,'#bc85d7',a*2.55,3.35,-6.75,.8,4.37,.28)
}
box(house3,'white',0,3.4,-6.83,5,4,.15);box(house3,sky,0,3.4,-6.69,4.5,3.5,.15)
box(house3,'white',0,3.4,-6.56,.15,3.5,.15);box(house3,'white',0,3.4,-6.56,4.6,.15,.15)
box(house3,'#ed87b8',0,2,6.8,2.6,4,.25);ball(house3,cream,.86,2,6.56,.2,.2,.15)
box(house3,'#c69a75',5.12,.47,-4.5,3.94,.91,4.65)
box(house3,'white',5.12,1,-4.5,3.94,.46,4.58)
box(house3,pink,5.12,1.3,-3.65,3.96,.31,3.12)
for(let a of [4.3,5.96])ball(house3,'#fffdfd',a,1.34,-5.91,.81,.32,.66)
box(house3,'#b875b6',-5.7,2,-5.6,3.5,4,1.7)
for(let a of [-1,1]){box(house3,'#ffb1d7',-5.7+a*.83,2,-4.67,1.56,3.8,.19);ball(house3,'#ffdf42',-5.7+a*.28,1.88,-4.5,.13,.13,.13)}
box(house3,cream,-6.7,.6,2,1.55,1.15,2.2);ball(house3,pink,-6.7,1.5,2,.59,.59,.59)
let cushion=ball(house3,'#ffae6d',5.9,.24,2.1,1.36,.25,1.26)
for(let [x,z,label] of indoorStops)tag(place(house3,x-220,0,z),label,label==='Keluar'?2.35:2.15,2.15)
for(let i=0;i<4;i++)furniture.push(place(house3,0,0,0))
ball(furniture[0],pink,0,.015,0,3.6,.03,2.5);ball(furniture[0],cream,0,.038,0,3.2,.02,2.2)
cyl(furniture[1],'#f39e68',-3.6,.6,5.3,.76,1.2);ball(furniture[1],'#6ad48a',-3.6,1.9,5.3,1.1,1.1,1.1)
box(furniture[2],'#9567ba',0,.94,-5.3,5,1.83,.53);box(furniture[2],'#b98ff5',0,.55,-4.6,5,1.04,1.45)
for(let a of [-1,1])box(furniture[2],cream,a*1.57,1.41,-4.8,.95,.95,.37)
cyl(furniture[3],dark,6.3,1.3,5,.092,2.6);shape(furniture[3],cone,'#ffdd6b',6.3,2.6,5,.85,1.1,.85)
function syncRoom(){furniture.forEach((v,i)=>v.visible=trip.room.includes(i))}
function setInside(value){
upper=false
inside=value;flying=false;stop();jumpV=height=0;near=null;speed=0;driving=false
if(inside){hero.position.set(220,0,.7);yaw=0;pitch=.39;syncRoom();if(!tale.active&&trip.step===8){advance(8);data.coins+=10;save();talk(0,'Hore, pelanginya kembali! Ini 10 koin untuk menghias rumah. Coba buka Peta untuk bertemu teman baru!')}}
else{if(logbook.focus===5)logbook.focus=0;hero.position.set(-16,0,12);yaw=Math.PI;pitch=.34}
friend.position.copy(hero.position);refresh()
}
function insideAction(i){
if(i===40)return setInside(false)
if(i===41)return closet()
if(i===42){skyTime=0;logbook.clock=0;save();return talk(0,'Selamat pagi! Matahari sudah terbit. Yuk, main lagi!')}
if(i===43)return room()
if(i===44)return data.pet<0?talk(0,'Ayo tetaskan telur di Magic Lab dulu!'):talk(data.pet,'Peluk hangat untukmu! Aku senang bermain bersamamu.')
}
function travel(i){
tale.active=false
let v=regions[i]
pop.hidden=true
if(inside)setInside(false)
logbook.focus=i
flying=false;stop();driving=false;speed=height=jumpV=0;hero.position.set(v.x,hill(v.x,v.z),v.z);friend.position.copy(hero.position)
hero.rotation.y=v.dir;yaw=v.dir;zoom=1;pitch=.28
score(hero.position,true)
if(i===5)setInside(true)
else if(i>0&&logbook.progress[i]<0)neighbor(i)
else if(i===0&&trip.step===9)talk(0,'Lihat pelanginya! Masih ada peti rahasia di luar kota. Yuk, cari!')
refresh();save()
}
function neighbor(i){
let v=regions[i],n=logbook.progress[i];logbook.focus=i
if(n===-1)talk(v.npc,v.ask,option('Aku bantu!','city.accept('+i+')',true))
else if(n<3)talk(v.npc,v.ask+' Ikuti titik kuning, ya!')
else if(n===3){
logbook.progress[i]=4;data.coins+=8;logbook.hat=i;styleKey='';dressUp();fx('win')
talk(v.npc,v.end+' Kamu dapat 8 koin! Buka Tas untuk ganti hadiah.')
}else talk(v.npc,'Terima kasih sudah membantuku! Yuk, buka Peta untuk berkunjung ke tempat lain.')
save();refresh()
}
function accept(i){pop.hidden=true;logbook.focus=i;logbook.progress[i]=0;refresh();save()}
function handleSpot(s){
let [, , ,code, ,j,p]=s
if(code===30){
if(!p.visible)return
logbook.chests.push(j);p.visible=false;data.coins+=5;fx('win');say('Hore! +5 koin · Peti '+logbook.chests.length+'/6')
}else{
let i=code-20
if(logbook.progress[i]!==j)return
logbook.focus=i
if(i===1&&(logbook.garden||0)<2){logbook.garden=(logbook.garden||0)+1;say(logbook.garden===1?'Benih ditanam. Yuk, siram!':'Wortelnya tumbuh! Yuk, panen!')}
else{logbook.garden=0;logbook.progress[i]++;say(regions[i].item+' · '+(j+1)+'/3'+(j===2?' · Kembali ke '+petNames[regions[i].npc]+'!':''))}
fx('pop',1.2)
}
near=null;refresh();save()
}
function syncProps(){
for(let {p,i,j} of props){
p.visible=logbook.progress[i]===j
if(i===1)p.children.forEach((c,k)=>c.visible=k===(logbook.garden||0))
}
}
function equip(i){logbook.hat=logbook.hat===i?0:i;styleKey='';dressUp();save();backpack()}
const special=place(scene,0,0,0),mimi=sights.find(s=>s[3]===6)[4]
const mimiDress=shape(mimi,cone,'#cba1ef',0,.45,0,.52,.53,.47)
const picnic=place(scene,-6,0,1)
cyl(picnic,'#bf8360',0,.48,0,.18,.97);cyl(picnic,cream,0,.96,0,.92,.13)
cyl(picnic,'#f5a3bd',0,1.24,0,.61,.38);cyl(picnic,'#fff8ea',0,1.45,0,.61,.08)
for(let j=-1;j<=1;j++)ball(picnic,'#e63158',j*.3,1.61,0,.14,.19,.13)
const magicTree=place(scene,0,hill(0,-59),-59)
cyl(magicTree,'#ac635c',0,2,0,.86,4.2)
for(let k=-1;k<2;k++)ball(magicTree,k===0?'#f092c0':'#be92ef',k*1.8,5.9-Math.abs(k),0,2.45,2.12,2.2)
let treeGems=chapters.map((v,i)=>shape(magicTree,gem,v[2],(i-3)*.98,4.5-.15*Math.pow(i-3,2),1.92,.54,.8,.54))
let lastStep=-1
const bonusLand=place(scene,0,0,0),islandShops=[],islandStops=[],upstairs=place(bonusLand,263,0,0),tiles=[]
let upper=false
cyl(bonusLand,'#fee1a1',-54,-.2,62,14,.5)
cyl(bonusLand,'#a6e0a1',-54,.04,62,12.5,.06)
for(let j=0;j<4;j++){
let a=j*Math.PI/2,x=-54+Math.cos(a)*9,z=62+Math.sin(a)*8,p=place(bonusLand,x,0,z)
islandShops.push(p)
let label=['Sekolah seni','Salon','Panggung','Toko kueku'][j]
box(p,cream,0,1.4,0,4.1,2.8,3.6)
shape(p,cone,[pink,'#8968d1','#fcb655','#5dd3bc'][j],0,3.35,0,3.1,1.4,3.1)
box(p,dark,0,1,1.88,1.16,2,.14);p.rotation.y=-a-Math.PI/2
tag(place(p,0,0,1.9),label,2.68,3.45)
islandStops.push([x-2.8*Math.cos(a),z-2.8*Math.sin(a),label,81+j])
}
for(let i=0;i<5;i++)box(bonusLand,'#c68867',-54,.1,50+i,4,.15,.97)
box(upstairs,'#ffe9e7',0,0,0,16,.14,14)
for(let a of [-1,1]){box(upstairs,'#c6adfd',a*8,3,0,.25,6,14);box(upstairs,'#ffdeed',0,3,a*7,16,6,.16)}
for(let i=0;i<24;i++)tiles.push(box(upstairs,'#fff',i%6-2.5,4.65-Math.floor(i/6),-6.6,.98,.98,.16))
for(let a of [-1,1]){box(upstairs,'#9476ce',a*5,1.6,-5.9,2.8,3.2,1.25);for(let j=0;j<4;j++)box(upstairs,cream,a*5,.46+j*.71,-5.2,2.5,.56,.1)}
ball(upstairs,'#ff81af',0,.1,0,4,.11,3)
box(upstairs,'#b58aff',0,1.8,6.65,2.4,3.6,.37)
tag(place(upstairs,0,0,5),'Turun',3,3)
tag(place(upstairs,0,0,-5),'Melukis',2,3)
function island(house){
if(rank()!==2)return
flying=false;stop();near=null;speed=height=jumpV=0;driving=false
logbook.focus=0;inside=upper=house
hero.position.set(house?263:-54,0,house?1:62);friend.position.copy(hero.position);yaw=house?0:.48;zoom=1;pitch=house?.32:.45;refresh()
}
function bonusRefresh(){
bonusLand.visible=rank()===2
if(!bonusLand.visible)return
tiles.forEach((tile,j)=>{
let c=tale.mosaic?.[j]||['#ef8cad','#fcc541','#9ddce2','#9583ff'][Math.floor(j/6)]
if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}))
tile.material=mats.get(c)
})
}

function storyWorld(){
bonusRefresh()
let s=activeStep()
mimiDress.visible=tale.at>=36;picnic.visible=tale.at>=6
treeGems.forEach((g,k)=>g.visible=k<Math.floor(tale.at/6))
magicTree.visible=tale.at>=36
special.visible=!!s&&typeof s.kind==='number'
if(!special.visible||lastStep===tale.at)return
lastStep=tale.at
special.clear()
let k=s.kind
special.position.set(s.x,floorAt(s.x,s.z),s.z)
if(k===1||k===3){
 ball(special,k===1?'#f03659':'#ff8a13',0,1,0,.68,.74,.68)
 ball(special,'#8bc23b',.24,1.8,0,.47,.19,.25)
 if(k===1)for(let j=-1;j<=1;j++)ball(special,'#ffe561',.35*j,1,.66-.09*j*j,.07,.12,.07)
}else if(k===2){
 cyl(special,'#fffbed',0,.71,0,.48,1.34);cyl(special,'#79cafa',0,1.54,0,.33,.35)
 cyl(special,'#93dbff',0,.65,0,.5,.4)
}else if([4,5,6,12].includes(k)){
 shape(special,cone,'#e88e68',0,.4,0,.58,.79,.58).rotation.x=Math.PI
 if(k!==4)cyl(special,'#438748',0,1,0,.09,.95)
 if(k===6||k===12){for(let j=0;j<7;j++)ball(special,k===12?'#ff305f':'#ffcf2d',.44*Math.sin(j*.898),1.6+.44*Math.cos(j*.898),0,.29,.29,.25)
 ball(special,'#9e5930',0,1.6,.16,.32,.32,.3)}
 else ball(special,k===4?'#91513a':'#3dc05b',0,k===4?.81:1.4,0,.4,.2,.31)
}else if(k===9)for(let j=-2;j<=2;j++)ball(special,'#ff92a0',j*.32,1,0,.29,.9,.22).rotation.z=-j*.4
else if(k===11)for(let j=-2;j<=2;j++)cyl(special,cream,j*.47,1,0,.25,2-.4*Math.abs(j))
else if(k===13)shape(special,gem,'#3588ee',0,1,0,1.3,1.62,1.3)
else ball(special,k===10?'#fff5eb':k===7?'#21be6e':'#74dafa',0,1.16,0,.54,.82,.49).rotation.z=k===7?.64:0
}
function storyGo(){
let s=activeStep()
if(!s)return
if(inside)setInside(false)
let [x,z]=storyPos(s)
driving=false;stop();height=jumpV=speed=0;zoom=1;pitch=.32;near=null
if(s.kind==='drive'){
vehicle.position.set(-41,0,8);vehicle.rotation.y=Math.PI/2
hero.position.set(-41,0,10.3);ride();say('Tahan Gas untuk menuju jembatan!')
}else{
let offset=2.45
hero.position.set(x-1.95,floorAt(x-1.95,z+offset),z+offset)
hero.rotation.y=Math.PI;yaw=0;if(s.kind==='tree'){pitch=.03;zoom=1.38}
}
friend.position.copy(hero.position);refresh()
}
function storyUse(){
const s=activeStep()
if(!s)return
if(s.mode!=null)return visit(s.mode)
if(s.kind==='talk'||s.kind==='gift')return storyTalk()
if(s.kind==='drive'&&!driving)return say('Naik mobil dulu, ya!')
if(s.kind==='tree')return ceremony()
storyComplete()
}
let ceremonyStart=0
function ceremony(){
growthUntil=performance.now()+96000;soundscape("growing",true);
if(ceremonyStart)return
stop();ceremonyStart=performance.now()
hero.position.set(0,hill(0,-56),-56);hero.rotation.y=0;yaw=0;pitch=.04;zoom=1.2
treeGems.forEach(g=>g.visible=true);fx('win')
}
function playCeremony(){
if(!ceremonyStart)return
let t=Math.min(1,(performance.now()-ceremonyStart)/3200)
treeGems.forEach((g,i)=>{
 let a=Math.PI*2*(i/7+t)
 g.position.set(Math.sin(a)*2,1.5+Math.cos(a)*1.35,3+Math.cos(a)*.6)
})
if(t>=1){
 ceremonyStart=0;treeGems.forEach((g,i)=>g.position.set((i-3)*.98,4.5-.15*Math.pow(i-3,2),1.92))
 storyComplete()
}
}

let rig,flying=false
function dressUp(){
let [cols,s,h]=wardrobe3D(),d=data.garage||data.cars[0]||baseDesign(true)
let key=JSON.stringify([cols,s,h,d,data.pet,tale.age,tale.tint,logbook.hat,tale.scooter]);if(styleKey===key)return;styleKey=key
vehicle.children.filter(o=>o.material?.map).forEach(o=>{o.geometry.dispose();o.material.map.dispose();o.material.dispose()});rig?.dispose();body.clear();vehicle.clear();friend.clear();feet.length=wheels.length=0
let hair=hairColor(cols,h)
rig=guardianRig({T,body,feet,place,ball,cyl,shape,batch,cols,hair,age:tale.age,style:s,hat:logbook.hat,cut:h})
if(data.pet>=0)critter(friend,data.pet);friend.scale.setScalar(.62)
if(tale.scooter&&rank()===2){
let paint=d.colors[0]
for(let k of [-1,1]){
 let tire=place(vehicle,0,.35,k*.84);wheels.push(tire)
 cyl(tire,dark,0,0,0,.35,.21).rotation.z=Math.PI/2
 cyl(tire,cream,0,0,0,.19,.23).rotation.z=Math.PI/2
}
box(vehicle,paint,0,.43,0,.53,.19,1.68)
cyl(vehicle,paint,0,1.07,.76,.09,1.58)
box(vehicle,dark,0,1.83,.76,1.33,.14,.15)
box(vehicle,paint,0,1.31,.87,.63,.48,.12)
ball(vehicle,cream,0,1.33,.97,.18,.18,.12)
return
}
const [paint,trim]=d.colors,m=d.model,H=[1.65,2,1.36,1.85][m]
box(vehicle,paint,0,.74,0,1.92,.78,3.26);box(vehicle,'#91ddff',0,1.24,-.2,1.67,H-1, m===1?2.85:1.95);box(vehicle,paint,0,H-.2,-.2,1.86,.19,m===1?3:2.1)
if(m===2)box(vehicle,trim,0,1.25,-1.48,2.1,.16,.37)
for(let a of [-1,1]){
for(let b of [-1,1]){
let tire=place(vehicle,a*.98,.45,b*1.04);wheels.push(tire)
cyl(tire,dark,0,0,0,m===3?.52:.44,.3).rotation.z=Math.PI/2
cyl(tire,trim,a*.16,0,0,.3,.06).rotation.z=Math.PI/2
if(d.rim)for(let j=0;j<5;j++)ball(tire,d.rim===1?'#ffdc62':'#fffafa',a*.2,.16*Math.sin(j*1.257),.16*Math.cos(j*1.257),.028,.07,.07)
box(vehicle,paint,a*.84,H-.55,b*(m===1?1.37:.9)-.2,.1,.74,.16)
}
box(vehicle,'#ff5870',a*.68,.8,-1.65,.37,.21,.09);ball(vehicle,cream,a*.65,.85,1.63,.2,.17,.06)
if(d.cap===1||d.cap===2)shape(vehicle,new T.ConeGeometry(.25,.49,8),d.cap===1?dark:'#ffc435',a*.51,H+.11,-.22,1,1,1)
if(d.cap===3||d.cap===5)ball(vehicle,d.cap===3?'white':pink,a*.27,H+.13,-.18,d.cap===3?.17:.33,d.cap===3?.47:.22,.18)
if(d.cap===4)box(vehicle,a>0?'#f34a81':'#5374ff',a*.23,H+.03,-.18,.44,.25,.32)
}
if(d.cap===2)shape(vehicle,new T.ConeGeometry(.33,.68,8),'#ffcb48',0,H+.2,-.22,1,1,1)
if(d.marks.length){
let img=new Image(),tex=new T.Texture(img)
img.onload=()=>{tex.needsUpdate=true};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(d.marks.map(([i,x,y,k])=>group(x,y,k,sweet(i))).join('')).replace('<svg ','<svg width="256" height="256" '))
tex.colorSpace=T.SRGBColorSpace
for(let a of [-1,1]){let decal=new T.Mesh(new T.PlaneGeometry(3.3,3.3),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));decal.position.set(a*.972,1,0);decal.rotation.y=a*Math.PI/2;vehicle.add(decal)}
}
box(vehicle,'#fffadd',0,.73,-1.65,.66,.25,.05)
box(vehicle,dark,0,.43,-1.65,1.93,.14,.1)
for(let side of [-1,1])box(vehicle,paint,side*1.02,1.23,.78,.26,.14,.22)
face(vehicle,1.29,m===1?1.24:.79,.95)
}
vehicle.rotation.y=Math.PI*.72
const marker=shape(scene,new T.ConeGeometry(.4,.75,8),'#ffcb18',0,0,0,1,1,1);marker.rotation.x=Math.PI
const trail=Array.from({length:5},()=>ball(scene,'#ffe349',0,.095,0,.16,.075,.16))
function refresh(){
dressUp();storyWorld();syncProps();syncRoom()
let [title,x,z]=questGoal()
$('#task').textContent=inside?'Rumahku · Hias rumah':rank()===2&&!logbook.focus?'Pulau Pelangi':tale.active?'✦ '+title:(logbook.focus?'': '◆ '+Math.min(7,Math.max(0,trip.step-1))+'/7 · ')+title
marker.position.set(x,3,z);marker.visible=!inside&&(rank()!==2||logbook.focus!==0)&&(tale.active||(logbook.focus?logbook.progress[logbook.focus]!==4:trip.step<9));rainbow.children.forEach((obj,i)=>obj.visible=i<Math.max(trip.step-1,Math.floor(tale.at/6)));crystal.visible=!tale.active&&trip.step===7}
function stop(){fingers.clear();stick=[0,0];gas=brake=false;for(let k in keys)keys[k]=false;$('#nub').style.transform='none'}
window.addEventListener('pagehide',()=>{if(playing){logbook.clock=skyTime;trip.location=inside?[-16,0,12]:hero.position.toArray();trip.park=vehicle.position.toArray();save()}})
function pause(){soundscape("",true);if(playing){logbook.clock=skyTime;trip.location=inside?[-16,0,12]:hero.position.toArray();trip.park=vehicle.position.toArray();save()}playing=false;stop();cancelAnimationFrame(frame)}
if(trip.location)hero.position.fromArray(trip.location)
function resume(){if(playing)pause();dressUp();refresh();playing=true;clock.start();score(driving?vehicle.position:hero.position,true);update()}
function valid(x,z,r){
if(upper)return Math.abs(x-263)<7.4&&Math.abs(z)<6.3
if(inside)return Math.abs(x-220)<7.42&&Math.abs(z)<6.32&&!(z< -1.95&&x>222.7)&&!(z< -4.25&&x<216.3)&&!(trip.room.includes(2)&&z< -3.46&&z> -5.95&&Math.abs(x-220)<2.85)
if(r>1&&z>52)return false
if(rank()===2&&islandShops.some(o=>Math.hypot(x-o.position.x,z-o.position.z)<2.12))return false
if(trunks.some(([a,b])=>Math.abs(x-a)<.25+r&&Math.abs(z-b)<.25+r))return false
return Math.abs(x)<84-r&&Math.abs(z)<72-r&&!walls.some(([a,b,w,h])=>Math.abs(x-a)<w+r&&Math.abs(z-b)<h+r)}
function dist(x,z){return Math.hypot(hero.position.x-x,hero.position.z-z)}
function park(){vehicle.position.set(-12,0,9);vehicle.rotation.y=-Math.PI/2;trip.park=vehicle.position.toArray();save();say('Mobilmu sudah di dekat rumah!')}
function callCar(){
if(driving)return
for(let i=0;i<12;i++){let a=yaw+Math.PI/2+i*.524,x=hero.position.x+3*Math.sin(a),z=hero.position.z+3*Math.cos(a)
if(valid(x,z,1.6)){vehicle.position.set(x,0,z);vehicle.rotation.y=yaw+Math.PI;fx('pop');return}}
say('Coba panggil dari jalan, ya!')
}
function action(){
if(!book.hidden||!pop.hidden||!playing||ceremonyStart)return
if(near?.[3]===70&&activeStep())return storyUse()
if(driving){
let {x,z}=vehicle.position
for(let i=0;i<12;i++){let a=angle+Math.PI/2+i*.524,px=x+2.15*Math.sin(a),pz=z+2.15*Math.cos(a)
if(valid(px,pz,.42)){hero.position.set(px,0,pz);break}}
driving=false;speed=0;trip.park=vehicle.position.toArray();save();stop();return
}
if(near){
let i=near[3]
if(i===85)return setInside(true)
if(i>=81&&i<=84)return bonusPlace(i-80)
if(i>=40)return insideAction(i)
if(i>=20)return handleSpot(near)
if(i>=11)return neighbor(i-10)
if(i===5)return setInside(true)
if(!tale.active&&i===3&&trip.step===2&&data.outfits.length)return talk(0,'Mau pakai baju dari album atau buat yang baru?',option('Album','closet()')+option('Baju baru','visit(3)',true))
if(i<5)return visit(i)
if(i===6){logbook.focus=0;save();refresh()}
if(!tale.active&&i===6&&trip.step===0)return talk(0,'Hai! Aku Mimi. Mau bantu aku bikin pesta? Yuk, hias kue di toko pink!',option('Aku bantu!','advance(0);pop.hidden=true',true))
if(!tale.active&&i===6&&trip.step===3)return talk(0,'Wah, kuenya cantik! Terima kasih! Yuk, cari teman baru di Magic Lab.',option('Berikan kue','advance(3);pop.hidden=true',true))
if(i===6)return helpGoal()
return talk(i-6,i===7?'Aku suka naik mobil! Ketuk Mobil, lalu Naik.':'Aku suka lompat dekat air mancur. Coba, yuk!')
}
if(!inside&&dist(vehicle.position.x,vehicle.position.z)<4.4)ride()
}
function ride(){
flying=false;
if(upper)return setInside(true)
if(inside)return setInside(false)
if(hero.position.z>54)return say("Kembali ke pasir dulu, ya!")
if(driving){near=null;return action()}
if(dist(vehicle.position.x,vehicle.position.z)>=4.4)return callCar()
driving=true;angle=vehicle.rotation.y; yaw=angle-Math.PI;speed=height=jumpV=0;stop();fx('pop')
}
$('#fly').onclick=()=>{
 if(tale.age!==2||inside||driving)return
 flying=!flying;jumpV=0;fx('pop',1.35)
}
function leap(){if(flying)return;if(!driving&&(!height||canBoost)){canBoost=!height&&logbook.hat===2;jumpV=6.7;fx('pop',1.55)}}
function running(){run=!run}
$('#use').onclick=action;$('#summon').onclick=ride;$('#sprint').onclick=running;const jumpButton=$('#hop')
jumpButton.onpointerdown=e=>{
 if(e.button!==0)return
 e.preventDefault()
 leap()
}
jumpButton.onclick=e=>{if(!e.detail||!window.PointerEvent)leap()}
function hold(el,fn,end){
let id
el.onpointerdown=e=>{if(id!=null)return;id=e.pointerId;el.setPointerCapture(id);fn(e,true)}
el.onpointermove=e=>{if(id===e.pointerId)fn(e,false)}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId===id){id=null;end()}}
}
hold($('#stick'),e=>{let r=$('#stick').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,z=(e.clientY-r.top)/r.height*2-1,m=Math.max(1,Math.hypot(x,z));stick=[x/m,z/m];$('#nub').style.transform='translate('+stick[0]*67+'%,'+stick[1]*67+'%)'},()=>{stick=[0,0];$('#nub').style.transform='none'})
hold($('#gas'),()=>gas=true,()=>gas=false);hold($('#brake'),()=>brake=true,()=>brake=false)
const fingers=new Map()
let spread=0
function gap(){let [a,b]=[...fingers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
view.onpointerdown=e=>{
if(!pop.hidden)return
view.setPointerCapture(e.pointerId)
fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
if(fingers.size===2)spread=gap()
}
view.onpointermove=e=>{
let old=fingers.get(e.pointerId);if(!old)return
fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
if(fingers.size>=2){
let next=gap();if(next>10&&spread>10)zoom=T.MathUtils.clamp(zoom*spread/next,.48,1.78)
spread=next
}else{
yaw-=(e.clientX-old.x)/view.clientWidth*5.45
pitch=T.MathUtils.clamp(pitch+(e.clientY-old.y)/view.clientHeight*1.95,-.76,1.2)
}
freeUntil=performance.now()+2500
}
view.onpointercancel=view.onpointerup=view.onlostpointercapture=e=>fingers.delete(e.pointerId)
view.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(e.deltaY*.001),.48,1.78)}
function resetCamera(){pitch=.34;zoom=1;yaw=driving?angle-Math.PI:inside?0:Math.atan2(hero.position.x-marker.position.x,hero.position.z-marker.position.z);freeUntil=0}
const tmpPoint=new T.Vector3()
const daylight=scene.children.find(o=>o.isHemisphereLight)
const phases=['#a9e8ff','#80d8ff','#ffb79b','#53549e','#323973','#a9e8ff'].map(s=>new T.Color(s))
const solar=new T.Mesh(orb,new T.MeshBasicMaterial({color:'#ffed96',fog:false}))
solar.scale.setScalar(3.6);scene.add(solar)
const moon=new T.Mesh(orb,new T.MeshBasicMaterial({color:'#fff8ef',fog:false}))
moon.scale.setScalar(2.25);scene.add(moon)
let starGeo=new T.BufferGeometry(),skyDots=[]
for(let i=0;i<170;i++){let a=i*2.4,r=45*Math.sqrt(1-(i/170)**2);skyDots.push(r*Math.cos(a),45*i/170,r*Math.sin(a))}
starGeo.setAttribute('position',new T.Float32BufferAttribute(skyDots,3))
let stars3=new T.Points(starGeo,new T.PointsMaterial({color:'white',size:.22,fog:false}));scene.add(stars3)
function score(p,force=false){
 let night=skyTime>283
 soundscape(night?'stars':p.z>37?'sea':p.x>34?'fairies':p.z< -31?'stars':'morning',force)
}
function sunlight(dt,p){
 score(p)
skyTime=(skyTime+dt)%420
let u=skyTime/420*5,j=Math.floor(u),f=u-j,k=Math.cos((u-1)*Math.PI*.4)*.5+.5
scene.background.copy(phases[j]).lerp(phases[j+1],f);scene.fog.color.copy(scene.background)
sun.intensity=inside?1.1:.22+1.49*k;daylight.intensity=inside?2.38:1.25+k
let a=(u-.12)*Math.PI*.46
solar.position.set(p.x+41*Math.cos(a),p.y+40*Math.sin(a),p.z-15)
moon.position.set(p.x-38*Math.cos(a),p.y-38*Math.sin(a),p.z+14)
solar.visible=!inside&&Math.sin(a)>0;moon.visible=stars3.visible=!inside&&!solar.visible
stars3.position.copy(p)
clouds.forEach(([o,x])=>o.position.x=x+8*Math.sin(skyTime*.045))
}
function cameraFollow(p){
let base=p.y+(driving?1.7:1.32+tale.age*.19+height*.82),length=(inside?5.65:driving?9.8:6.35)*zoom
let slope=Math.max(pitch,-.16),dx=Math.sin(yaw)*Math.cos(slope),dz=Math.cos(yaw)*Math.cos(slope),dy=Math.sin(slope)
let cut=length
for(let d=.25;d<length;d+=.22){
let x=p.x+d*dx,z=p.z+d*dz,y=base+d*dy
if(inside?Math.abs(x-(upper?263:220))>7.65||Math.abs(z)>6.6||y>5.8:y<hill(x,z)+.32||walls.some(([a,b,w,h])=>Math.abs(x-a)<w+.45&&Math.abs(z-b)<h+.58&&y<hill(a,b)+7.5)||trunks.some(([a,b])=>Math.abs(x-a)<1.58&&Math.abs(z-b)<1.58&&y<6)){
cut=d-.18;break
}
}
if(cut<(inside?3.5:2.2)){
cut=inside?4.1:6.3
dx=dz=0;dy=1
cam.position.set(p.x,base+cut,p.z)
cam.up.set(-Math.sin(yaw),0,-Math.cos(yaw));cam.lookAt(p.x,base,p.z);cam.up.set(0,1,0)
}else{
cam.position.set(p.x+dx*cut,Math.max(base+dy*cut,p.y+.32),p.z+dz*cut)
cam.lookAt(p.x,base+Math.min(.28,Math.max(0,slope-pitch))*cut,p.z)
}
}

window.addEventListener('blur',stop)
window.addEventListener('keydown',e=>{if(!playing||!book.hidden||!pop.hidden)return;keys[e.code]=true;if(!e.repeat){if(e.code==='Space'){e.preventDefault();leap()}if(e.code==='KeyE')action();if(e.code==='KeyC')ride()}})
window.addEventListener('keyup',e=>keys[e.code]=false)
const map=$('#mini').getContext('2d')
function radar(x,z){
map.clearRect(0,0,200,180);map.save();map.translate(100,90);map.rotate(yaw)
function point(a,b,r,c){map.beginPath();map.arc((a-x)*3,(b-z)*3,r,0,7);map.fillStyle=c;map.fill()}
map.strokeStyle='#8a91b3';map.lineWidth=12;map.strokeRect((-20-x)*3,(-8-z)*3,120,48)
map.fillStyle='#95a0ba';map.fillRect((-64-x)*3,(6-z)*3,384,12);map.fillRect((18-x)*3,(9-z)*3,12,87)
map.fillStyle='#ffe3ab';map.fillRect(-200,(36-z)*3,400,54);map.fillStyle='#67ceef';map.fillRect(-200,(54-z)*3,400,200)
places3.forEach(([a,b,,,c])=>point(a,b,8,c));regions.slice(1,5).forEach(v=>point(v.x,v.z,9,v.color));point(vehicle.position.x,vehicle.position.z,5,dark)
if(marker.visible)point(marker.position.x,marker.position.z,8,'#ffbb00')
point(x,z,8,'#8846ba');point(x,z,5,'white');map.restore()
}
const cast=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:'#523263',transparent:true,opacity:.21,depthWrite:false}))
cast.rotation.x=-Math.PI/2;scene.add(cast)
const buoy=new T.Mesh(new T.TorusGeometry(.62,.16,10,32),mats.get(pink))
buoy.rotation.x=Math.PI/2;scene.add(buoy)
const lights=new T.InstancedMesh(orb,new T.MeshBasicMaterial({color:'#fffba7'}),44)
let lightMatrix=new T.Matrix4()
scene.add(lights)
function ambience(p,t){
cast.visible=p.z<54&&(inside||!hill(p.x,p.z));cast.position.set(p.x,p.y+.112,p.z)
cast.scale.setScalar(driving?1.48:Math.max(.35,.77-height*.2))
buoy.visible=!inside&&!driving&&p.y<0
if(buoy.visible)buoy.position.set(p.x,.16+.045*Math.sin(phase)+height,p.z)
lights.visible=!inside&&Math.hypot(p.x-55,p.z)<36
if(lights.visible){
 for(let k=0;k<44;k++){
 let f=t+k*4.21,scale=.062+.044*Math.sin(f*2)
 lightMatrix.makeScale(scale,scale,scale);lightMatrix.setPosition(54+16*Math.cos(k*1.43)+Math.sin(f),2+1.36*Math.sin(f),16*Math.cos(k*2.3)+Math.cos(f))
 lights.setMatrixAt(k,lightMatrix)
 }
 lights.instanceMatrix.needsUpdate=true
}
}
const uiCache={}
function hud(id,text){
if(uiCache[id]!==text){uiCache[id]=text;$(id).textContent=text}
}
function update(){
if(!playing)return
frame=requestAnimationFrame(update)
let dt=Math.min(clock.getDelta(),.06),t=clock.elapsedTime
if(!pop.hidden||!book.hidden){stop();return}
playCeremony()
let dx=stick[0]+(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),dz=stick[1]+(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0)
let move=Math.min(1,Math.hypot(dx,dz)),p=driving?vehicle.position:hero.position,vx,vz
if(driving){
speed+=(gas||dz<-.3?9:brake||dz>.3?speed>0?-18:-6:-speed*3)*dt;speed=T.MathUtils.clamp(speed,-4,10)
angle-=dx*dt*2.05*(speed<-.3?-1:1);vehicle.rotation.y=angle
if(performance.now()>freeUntil&&!fingers.size)yaw+=Math.atan2(Math.sin(angle-Math.PI-yaw),Math.cos(angle-Math.PI-yaw))*Math.min(1,dt*6)
vx=Math.sin(angle)*speed;vz=Math.cos(angle)*speed;wheels.forEach(o=>o.rotation.x+=speed*dt/.45)
}else{
let dir=yaw+Math.atan2(dx,dz),v=(run||keys.ShiftLeft?7:4.25)*move
vx=Math.sin(dir)*v;vz=Math.cos(dir)*v
if(move>.03)hero.rotation.y=dir
if(inside||tale.age!==2)flying=false
if(flying){height+=(2.65+.11*Math.sin(t*3)-height)*Math.min(1,dt*5);jumpV=0}
else {jumpV-=16*dt;height=Math.max(0,height+jumpV*dt);if(!height)jumpV=0}
phase+=v*dt*2.65;feet.forEach((f,i)=>f.rotation.x=(i?1:-1)*(height?.56:move*.69*Math.sin(phase)))
body.position.y=height+.036*move*Math.abs(Math.sin(phase))
}
let r=driving?1.53:.45
if(valid(p.x+vx*dt,p.z,r))p.x+=vx*dt
if(valid(p.x,p.z+vz*dt,r))p.z+=vz*dt
p.y=floorAt(p.x,p.z)
ambience(p,t)
if(!inside&&p.y<0&&!driving&&!flying){body.rotation.x=.23;body.position.y+=.045*Math.sin(phase)}
else body.rotation.x=0
vehicle.visible=!inside
for(let [root,x,z,radius] of scenery)root.visible=!inside&&Math.hypot(p.x-x,p.z-z)<radius
house3.visible=inside
for(let o of spinners)o.rotation.z=t*.75
for(let [o,y] of floaters)o.position.y=y+Math.sin(t*2+o.position.x)*.11
sunlight(dt,p)
if(driving)flying=false
rig.tick(t,driving||flying?0:move*Math.sin(phase),flying)
$('#fly').hidden=tale.age!==2||inside||driving
hud('#fly',flying?'Mendarat':'Terbang')
hero.visible=!driving||!!tale.scooter
if(driving&&tale.scooter){hero.position.copy(vehicle.position);hero.position.y+=.51;hero.rotation.y=angle;body.position.y=0;feet.forEach(f=>f.rotation.x=0)}
friend.visible=!driving&&data.pet>=0
friend.position.lerp(new T.Vector3(p.x+1,p.y+Math.abs(Math.sin(phase))*.15,p.z+.55),Math.min(1,dt*6))
friend.rotation.y=hero.rotation.y
near=null;let best=3.2
for(let s of (inside?indoorStops:sights)){if(s[6]&&!s[6].visible)continue;let d=dist(s[0],s[1]);if(s[4])s[4].rotation.y=Math.atan2(p.x-s[0],p.z-s[1]);if(d<best){near=s;best=d}}
if(rank()===2){
if(upper){near=hero.position.z< -2?[263,-5,'Melukis',81]:[263,5,'Turun',85]}
else if(!inside)for(let st of islandStops)if(dist(st[0],st[1])<3.5)near=st
}
let story=activeStep()
if(story&&!inside){
let [x,z]=storyPos(story)
if(Math.hypot(x-p.x,z-p.z)<3.5&&(!driving||story.kind==='drive'))near=[x,z,story.label||(story.mode!=null?'Masuk '+titles[story.mode]:'Lanjut'),70]
}
let byCar=dist(vehicle.position.x,vehicle.position.z)<4.4
$('#use').hidden=!near||(driving&&near[3]!==70);hud('#summon',upper?'Turun':inside?'Keluar':driving?'Turun':byCar?'Naik':tale.scooter?'Skuter':'Mobil')
if(near){let code=near[3];hud('#use',code>=30?near[2]:code===21?['Tanam','Siram','Panen'][logbook.garden||0]:code>=22?['Ajak','Ambil','Nyalakan'][code-22]:(code>=6?'Sapa ':'Masuk ')+near[2])}
$('#mini').hidden=inside;hud('#sprint',!inside&&p.y<0?(run?'Pelan':'Cepat'):(run?'Jalan':'Lari'))
$('#gas').hidden=$('#brake').hidden=!driving;$('#hop').hidden=driving||flying;$('#sprint').hidden=driving
marker.position.y=hill(marker.position.x,marker.position.z)+3.35+Math.sin(t*3)*.16;crystal.rotation.y=t*2
if(!tale.active&&trip.step===7&&!driving&&height>.55&&dist(-16,0)<1.8){advance(7);talk(0,'Hore! Tujuh kristal lengkap. Yuk, pulang ke rumah!')}
water.forEach((o,i)=>{let f=(i/14+t*.8)%1;o.position.set(Math.sin(i*4)*f*2,1.8+f*4-5*f*f,Math.cos(i*4)*f*2)})
cameraFollow(p)
if(bonusLand.visible)for(let shop3 of islandShops){
 let v=shop3.position
 shop3.visible=Math.hypot(v.x-cam.position.x,v.z-cam.position.z)>3.45&&Math.hypot(v.x-(p.x+cam.position.x)*.5,v.z-(p.z+cam.position.z)*.5)>2.5
}
for(let tag of signposts){
let pos=tag.getWorldPosition(tmpPoint)
let range=pos.distanceTo(cam.position)
tag.visible=range>3.6&&range<33
}
let tx=marker.position.x-p.x,tz=marker.position.z-p.z,range=Math.hypot(tx,tz)
trail.forEach((o,i)=>{let len=1.8+i*1.28+t%1;o.visible=marker.visible&&range>len+.6;if(o.visible){let x=p.x+tx*len/range,z=p.z+tz*len/range;o.position.set(x,hill(x,z)+.16,z)}})
let a=Math.atan2(marker.position.x-p.x,p.z-marker.position.z)+yaw
$('#dir').style.transform='rotate('+a+'rad)';$('#dir').hidden=!marker.visible||Math.hypot(marker.position.x-p.x,marker.position.z-p.z)<2.5
radar(p.x,p.z);R.render(scene,cam)
}
function gallery(target){
 const studio=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4.03,-.47,.1,25)
 camera.position.set(0,0,10);camera.lookAt(0,0,0)
 camera.updateProjectionMatrix()
 studio.background=new T.Color('#fff4fa')
 studio.add(new T.HemisphereLight(0xfffaff,0xffedf4,2.22))
 const key=new T.DirectionalLight(0xfffaff,1.66);key.position.set(-4,8,5);studio.add(key)
 const rigs=[]
 for(let age=0;age<3;age++){
 const x=[-2.76,-.53,2.08][age],doll=place(studio,x,.02,0)
 doll.rotation.y=[.2,0,-.24][age]
 ball(studio,'#e5d3ef',x,-.01,0,.83,.065,.3)
 rigs.push(guardianRig({T,body:doll,feet:[],place,ball,cyl,shape,batch,cols:['#ff9fcd','#9966d7','#ff74ac'],hair:pink,age,style:1,hat:0}))
 }
 R.render(studio,camera)
 target.getContext('2d').drawImage(view,0,0)
 rigs.forEach(x=>x.dispose())
 R.render(scene,cam)
}
return {gallery,pause,resume,refresh,park,storyGo,island,accept,travel,equip,syncRoom,resetCamera,inside:()=>inside,position:()=>inside?[-16,13]:[(driving?vehicle:hero).position.x,(driving?vehicle:hero).position.z]}
}
