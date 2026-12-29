import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {wardrobe,clean,saved,key} from './wardrobe.js'
import './paint.js'
const $=id=>document.getElementById(id),main=document.querySelector('main'),dialog=document.querySelector('dialog')
const {names,paints,mix}=globalThis.villagePaint
const tabs=[
 ['💇','Rambut',['Ombak','Cepol'],{roots:'Pangkal',ends:'Ujung'},'hair'],
 ['👗','Gaun',['Penjaga Cilik','Gaun Mentari'],{cloth:'Kain',edge:'Tepi',pattern:'Motif'},'dress'],
 ['👢','Sepatu',['Bot Bintang'],{boot:'Bot',trim:'Hiasan'}],
 ['🎀','Pita',['Pita Bintang'],{bow:'Pita',star:'Bintang'}]
]
let v=saved(),tab=1,part='cloth',drops={},past=[],angle=0,mode='Idle',out=false,world,animate,ground,hero,apply,mixer,clips,scene,renderer,friend
let album=[]
try{album=JSON.parse(localStorage.getItem(key+':album')||'[]').slice(0,6).map(clean)}catch{}
function popup(title,body){
 $('heading').textContent=title;$('message').replaceChildren(body)
 if(!dialog.open)dialog.showModal()
}
$('close').onclick=()=>dialog.close()
$('help').onclick=()=>popup('Buku Mimi','Ketuk gambar untuk mencoba gaya. Pilih bagian, lalu ketuk beberapa cat untuk mencampur warna. Geser karakter untuk memutar. Pakai menyimpan gaya dan membawamu ke desa. Album menyimpan enam gaya favorit. Ini ruang coba terpisah dari misi.')
function button(parent,label,fn){
 const b=document.createElement('button');b.innerHTML=label;b.onclick=fn;parent.append(b);return b
}
function remember(){
 past.push(structuredClone({v,drops,part,tab}));if(past.length>48)past.shift()
}
function act(name){
 mode=name;mixer.stopAllAction();mixer.clipAction(clips.find(c=>c.name===name)).reset().play()
}
const camera=new T.OrthographicCamera(),perspective=new T.PerspectiveCamera(34,16/9,.05,650)
function fit(height,x,y,z,aspect){
 const w=height*aspect/2
 Object.assign(camera,{left:-w,right:w,top:height/2,bottom:-height/2,near:.01,far:50})
 camera.position.set(x,y,z);camera.updateProjectionMatrix()
}
function lights(s){
 const sun=new T.DirectionalLight(0xfff4d9,2.08);sun.position.set(-45,78,44)
 s.add(sun,new T.HemisphereLight(0xfff8ff,0xffdfef,1.91))
}
function resize(){
 const w=$('mirror').clientWidth,h=$('mirror').clientHeight
 renderer.setPixelRatio(Math.min(2,devicePixelRatio,1640/w))
 renderer.setSize(w,h,false)
 fit(2.92,0,.956,6,w/h)
}
function thumbs(){
 const temp=document.createElement('canvas');temp.width=temp.height=176
 const ctx=temp.getContext('2d')
 renderer.setPixelRatio(1);renderer.setSize(320,320,false)
 function capture(look,i){
  apply(look)
  const [h,x,y]=[[1.44,0,1.36],[1.14,0,.89],[.77,.03,.32],[.43,.185,1.73],[2.21,0,.97]][i]
  fit(h,x,y,6,1);renderer.render(scene,camera)
  ctx.clearRect(0,0,176,176);ctx.drawImage(renderer.domElement,0,0,176,176)
  return temp.toDataURL()
 }
 const images=tabs.map((t,i)=>t[2].map((_,j)=>capture({...clean(),[t[4]]:j,hair:i===1?1:j},i)))
 return {images,capture}
}
let preview
function refresh(){
 const t=tabs[tab]
 apply(v)
 for(const [i,b] of [...$('tabs').children].entries())b.classList.toggle('on',i===tab)
 $('styles').replaceChildren()
 const current=v[t[4]]||0
 t[2].forEach((name,i)=>{
  const b=button($('styles'),'<img alt="'+name+'" src="'+preview.images[tab][i]+'">',()=>{
   if(t[4]&&current!==i){remember();v[t[4]]=i;refresh()}
  })
  if(current===i)b.className='on'
 })
 if(tab===1)button($('styles'),'<img alt="Gaun Peri" src="'+preview.images[1][1]+'"><span>🔒</span>',()=>popup('Gaun Peri','Bantu peri di Hutan Peri pada Bab 3 untuk mendapatkan gaun ini.')).className='lock'
 $('title').textContent='✿  '+t[2][current]+'  ✿'
 $('parts').replaceChildren()
 for(const [k,label] of Object.entries(t[3]))button($('parts'),label,()=>{part=k;refresh()}).className=part===k?'on':''
 $('recipe').innerHTML=((drops[part]||[]).map(i=>'<i style="background:rgb('+paints[i]+')"></i>').join('')||'Campur warna')+' → <i style="background:'+v[part]+'"></i>'
 $('undo').disabled=!past.length
}
function reset(){drops={};past=[];angle=0;act('Idle');mixer.update(.15);hero.rotation.y=0}
function openAlbum(){
 const row=document.createElement('div')
 function save(i){
  const list=album.slice();list[i]={...v}
  try{localStorage.setItem(key+':album',JSON.stringify(list));album=list;openAlbum()}catch{popup('Mimi','Album belum bisa disimpan di perangkat ini.')}
 }
 resetPose()
 album.forEach((look,i)=>{
  button(row,'<img alt="Gaya '+(i+1)+'" src="'+preview.capture(look,4)+'">Pilih',()=>{remember();v={...look};drops={};dialog.close();refresh()})
 })
 if(album.length<6)button(row,'＋ Simpan gaya ini',()=>save(album.length))
 else button(row,'Ganti favorit',()=>{
  const choices=document.createElement('div')
  album.forEach((look,i)=>button(choices,'<img alt="Gaya '+(i+1)+'" src="'+preview.capture(look,4)+'">Ganti',()=>save(i)))
  resize();refresh();popup('Ganti gaya yang mana?',choices)
 })
 resize();refresh();popup('Albumku',row)
}
function resetPose(){angle=0;hero.rotation.y=0;friend.visible=false;act('Idle');mixer.update(.15)}
async function village(){
 if(!world){
  $('loading').textContent='Menyiapkan desa…';$('loading').hidden=false
  try{
   const land=await import('./land.js?v=red1')
   world=new T.Scene();world.background=new T.Color(0x8cdbff);world.fog=new T.FogExp2(0xb3e4ff,.0037)
   lights(world);animate=land.build(world);ground=land.level(1.85,15)+.119;land.landmarks.forEach(o=>o.visible=false)
   const shade=new T.Mesh(new T.CircleGeometry(.51,44),new T.MeshBasicMaterial({transparent:true,opacity:.21,color:0x421740}))
   shade.rotation.x=-Math.PI/2;shade.position.set(1.85,ground+.038,15);world.add(shade)
   perspective.position.set(1.85,ground+1.25,19.36);perspective.lookAt(1.85,ground+.97,15)
  }catch{world=null;popup('Mimi','Desa belum siap. Coba lagi, ya!');return}
  finally{$('loading').hidden=true}
 }
 out=true;hero.position.set(1.85,ground,15);world.add(hero)
 main.classList.add('view');document.querySelector('aside').hidden=false;resize()
}
async function start(){
 renderer=new T.WebGLRenderer({canvas:$('mirror'),alpha:true,antialias:true})
 const model=await new GLTFLoader().loadAsync('./Cilik-motion.glb')
 scene=new T.Scene();lights(scene)
 hero=model.scene;scene.add(hero)
 friend=hero.getObjectByName('Mimi');scene.add(friend);friend.position.set(-1.003,.23,.2);friend.scale.setScalar(.9)
 apply=wardrobe(hero);clips=model.animations;mixer=new T.AnimationMixer(hero)
 resetPose();preview=thumbs();resize()
 window.onresize=resize
 tabs.forEach(([icon,n],i)=>button($('tabs'),'<span>'+icon+'</span>'+n,()=>{tab=i;part=Object.keys(tabs[i][3])[0];refresh()}))
 paints.forEach((color,i)=>{
  const b=button($('colors'),'',()=>{
   if(drops[part]?.length>=12)return popup('Penuh!','Sudah 12 tetes. Ketuk Bersihkan untuk mulai lagi.')
   remember();(drops[part]??=[]).push(i)
   v[part]='#'+mix(drops[part]).map(n=>n.toString(16).padStart(2,'0')).join('');refresh()
  })
  b.style.setProperty('--c','rgb('+color+')');b.ariaLabel=names[i]
 })
 $('clear').onclick=()=>{remember();drops[part]=[];v[part]=clean()[part];refresh()}
 $('undo').onclick=()=>{if(past.length){({v,drops,part,tab}=past.pop());refresh()}}
 $('prev').onclick=()=>angle-=Math.PI/4
 $('next').onclick=()=>angle+=Math.PI/4
 let drag
 $('mirror').onpointerdown=e=>{drag=[e.clientX,angle];e.target.setPointerCapture(e.pointerId)}
 $('mirror').onpointermove=e=>{if(drag&&e.target.hasPointerCapture(e.pointerId))angle=drag[1]+(e.clientX-drag[0])*8/e.target.clientHeight}
 $('mirror').onlostpointercapture=()=>drag=null
 $('album').onclick=openAlbum
 $('wear').onclick=()=>{
  try{localStorage.setItem(key,JSON.stringify(v))}catch{return popup('Mimi','Gaya belum bisa disimpan. Periksa penyimpanan perangkatmu.')}
  village()
 }
 $('village').onclick=village
 $('back').onclick=()=>{
  out=false;hero.position.set(0,0,0);scene.add(hero);main.classList.remove('view')
  document.querySelector('aside').hidden=true;reset();resize();refresh()
 }
 for(const n of ['Idle','Run','Jump'])$(n.toLowerCase()).onclick=()=>act(n)
 refresh();$('loading').hidden=true
 const clock=new T.Clock()
 renderer.setAnimationLoop(t=>{
  mixer.update(Math.min(.06,clock.getDelta()))
  hero.rotation.y=angle
  if(out){
   // The GLB already animates the root during a jump.
   perspective.fov=mode==='Jump'?40:34
   perspective.updateProjectionMatrix()
   animate(t*.001);renderer.render(world,perspective)
  }else{
   friend.visible=true;friend.position.y=.206+.02*Math.sin(.003*t)
   renderer.render(scene,camera)
  }
 })
}
start().catch(e=>{console.error(e);$('loading').innerHTML='Cermin belum siap. <button onclick="location.reload()">Coba lagi</button>'})
