import * as T from './three.js'
import {GLTFLoader} from './GLTFLoader.js'
import {wardrobe,forestLook,gustyDress,clean,saved,key,hairNames,motifs} from './wardrobe.js?v=peri1'
import './paint.js'
const $=id=>document.getElementById(id),main=document.querySelector('main'),dialog=document.querySelector('dialog')
const {names,paints,mix}=globalThis.villagePaint
const tabs=[
 ['💇','Rambut',hairNames,{roots:'Pangkal',ends:'Ujung'},'hair'],
 ['👗','Gaun',['Penjaga Cilik','Gaun Mentari','Gaun Gusty','Mantel Kunang-Kunang','Gaun Peri'],{cloth:'Kain',edge:'Tepi',pattern:'Motif'},'dress'],
 ['👢','Sepatu',['Bot Bintang'],{boot:'Bot',trim:'Hiasan'}],
 ['🎀','Pita',['Pita Bintang'],{bow:'Pita',star:'Bintang'}],
 ['🧣','Selendang',['Lepas','Selendang Angin'],{silk:'Kain'},'scarf']
]
const embedded=parent!==window&&location.search.includes('rpg=1')
const fitting=!embedded&&new URLSearchParams(location.search).get('gaun')==='peri'
const forestParts={cloth:'Kain',edge:'Tepi',pattern:'Lapisan',light:'Cahaya'}
const showroom=!embedded&&new URLSearchParams(location.search).get('gaun')==='gusty'
if(showroom){
 main.classList.add('displayGown')
 document.title='Gaun Gusty · Rainbow Village'
 const caption=document.createElement('header')
 caption.innerHTML='<h1>Gaun Gusty</h1><small>Geser untuk memutar</small>'
 main.append(caption)
}
let v=showroom?gustyDress({}):embedded?clean():saved(),tab=1,part='cloth',drops={},past=[],angle=0,mode='Idle',out=false,world,animate,ground,hero,apply,mixer,clips,scene,renderer,friend
if(fitting){
 main.classList.add('reward')
 v=forestLook({},3)
 main.querySelector('h1').textContent='Ruang Coba Hutan Peri'
}
let unlockedDress=fitting?4:2,gusty=fitting,album=[]
if(!embedded&&!showroom&&!fitting)try{album=JSON.parse(localStorage.getItem(key+':album')||'[]').slice(0,6).map(clean)}catch{}
function popup(title,body){
 $('heading').textContent=title;$('message').replaceChildren(body)
 if(!dialog.open)dialog.showModal()
}
$('close').onclick=()=>dialog.close()
$('help').onclick=()=>popup('Buku Mimi','Mantel Kunang-Kunang membantu peri mengikutimu. Gaun Peri adalah hadiah dari Spark. Pilih Selendang untuk mewarnai kainnya. Setelah Gusty selamat, cari Gaun Gusty di Gaun. Ketuk gambar untuk mencoba gaya. Pilih bagian. Ketuk cat atau seret ke cermin untuk mencampur warna. Geser karakter untuk memutar. Pakai menyimpan gaya dan membawamu ke desa. Album menyimpan enam gaya favorit. '+(fitting?'Di ruang coba, gaya hilang saat halaman dimuat ulang.':embedded?'Kembali untuk membatalkan perubahan.':'Ini ruang coba terpisah dari misi.')+'')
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
 const height=showroom?Math.max(2.76,2.14*h/w):2.92
 if(showroom)$('shade').style.top=(50+91/height)+'%'
 fit(height,0,.956,6,w/h)
}
function thumbs(){
 const temp=document.createElement('canvas');temp.width=temp.height=176
 const ctx=temp.getContext('2d')
 renderer.setPixelRatio(1);renderer.setSize(320,320,false)
 function capture(look,i){
  apply(look)
  const [h,x,y]=[[1.34,0,1.53],[1.14,0,.89],[.77,.03,.32],[.43,.185,1.73],[2.21,0,.97],[.93,0,1.1]][i]
  fit(look.dress>=3&&i===1?1.51:h,x,y,6,1);renderer.render(scene,camera)
  ctx.clearRect(0,0,176,176);ctx.drawImage(renderer.domElement,0,0,176,176)
  return temp.toDataURL()
 }
 const images=tabs.map((t,i)=>()=>t[2].map((_,j)=>capture(i===1&&j>=3?forestLook({hair:1},j):i===1&&j===2?gustyDress({hair:1}):{...clean(),[t[4]]:j,hair:i===0?j:1},i===4?5:i)))
 return {images,capture}
}
let preview
function refresh(){
 const t=tabs[tab]
 const forest=tab===1&&v.dress>=3
 const parts=forest?forestParts:t[3]
 if(!Object.hasOwn(parts,part))part=Object.keys(parts)[0]
 if(typeof preview.images[tab]==='function'){
  const prev=hero.rotation.y
  hero.rotation.y=0;friend.visible=false
  renderer.setPixelRatio(1);renderer.setSize(320,320,false)
  preview.images[tab]=preview.images[tab]()
  hero.rotation.y=prev;resize()
 }
 apply(v)
 for(const [i,b] of [...$('tabs').children].entries())b.classList.toggle('on',i===tab)
 $('styles').replaceChildren()
 $('styles').classList.toggle('hair',tab===0)
 $('motifs').hidden=tab!==1||forest
 $('motifs').replaceChildren()
 if(tab===1&&!forest)(gusty?[...motifs,'Pusaran']:motifs).forEach((label,i)=>{
  const b=button($('motifs'),['✿ ','★ ','● ','🌀 '][i]+label,()=>{
   if(i!==v.motif){remember();v.motif=i}
   part='pattern';refresh()
  })
  b.classList.toggle('on',i===v.motif)
 })
 const current=v[t[4]]||0
 t[2].forEach((name,i)=>{
  if(tab===1&&i>unlockedDress){
   const hint=i===3?'Ikuti kunang-kunang dan bantu Gusty membuka jalan di Hutan Peri.':'Selamatkan Spark untuk mendapat gaun ini.'
   button($('styles'),'<img alt="'+name+'" src="'+preview.images[1][i]+'"><span>🔒</span>',()=>popup(name,hint)).className='lock'
   return
  }
  if(tab===1&&i===2&&!gusty){
   button($('styles'),'<img alt="Gaun Gusty" src="'+preview.images[1][2]+'"><span>🔒</span>',()=>popup('Gaun Gusty','Selamatkan Gusty di kincir untuk mendapat gaun ini!')).className='lock'
   return
  }
  if(tab===4&&!gusty&&!i)return
  const b=button($('styles'),'<img alt="'+name+'" src="'+preview.images[tab][i]+'">',()=>{
   if(t[4]&&current!==i){remember()
    if(tab===1&&(i>=2||current>=3)){
     if(i>=3)v=forestLook(v,i)
     else if(i===2)v=gustyDress(v)
     else {
      const {cloth,edge,pattern}=clean()
      v={...v,dress:i,cloth,edge,pattern,motif:0}
     }
     for(const k of Object.keys(forestParts))delete drops[k]
    }
    else v[t[4]]=i
    refresh()}
  })
  if(tab===0)b.append(name)
  if(tab===1||tab===4){const label=document.createElement('small');label.textContent=tab===1?['Cilik','Mentari','Gusty','Mantel','Peri'][i]:name;b.append(label)}
  if(current===i)b.className='on'
 })

 $('title').textContent='✿  '+t[2][current]+'  ✿'
 $('parts').replaceChildren()
 for(const [k,label] of Object.entries(parts))button($('parts'),label,()=>{part=k;refresh()}).className=part===k?'on':''
 $('recipe').innerHTML=((drops[part]||[]).map(i=>'<i style="background:rgb('+paints[i]+')"></i>').join('')||'Campur warna')+' → <i style="background:'+v[part]+'"></i>'
 $('undo').disabled=!past.length
}
function reset(){drops={};past=[];angle=0;act('Idle');mixer.update(.15);hero.rotation.y=0}
function openAlbum(){
 const row=document.createElement('div')
 function save(i){
  const list=album.slice();list[i]={...v}
  try{if(embedded)parent.keepAlbum(list);else if(!fitting)localStorage.setItem(key+':album',JSON.stringify(list));album=list;openAlbum()}catch{popup('Mimi','Album belum bisa disimpan di perangkat ini.')}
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
function addPaint(i){
 if(drops[part]?.length>=12)return popup('Penuh!','Sudah 12 tetes. Ketuk Bersihkan untuk mulai lagi.')
 remember();if(tab===4)v.scarf=1;(drops[part]??=[]).push(i)
 v[part]='#'+mix(drops[part]).map(n=>n.toString(16).padStart(2,'0')).join('');refresh()
}
function colorButtons(){
 let drag=null
 const ghost=document.createElement('div')
 ghost.id='droplet'
 function cancel(){
  ghost.remove();drag=null;main.classList.remove('mixing','over')
 }
 function move(e){
  if(drag?.id!==e.pointerId)return
  const x=e.clientX,y=e.clientY
  if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)<10)return
  drag.moved=true
  document.body.append(ghost);main.classList.add('mixing')
  ghost.style.left=x+'px';ghost.style.top=y+'px'
  drag.over=!!document.elementFromPoint(x,y)?.closest('#mirror,#recipe')
  main.classList.toggle('over',drag.over)
 }
 paints.forEach((color,i)=>{
  const b=button($('colors'),'',e=>{if(e.detail===0&&!drag)addPaint(i)})
  const fill='rgb('+color+')'
  b.style.setProperty('--c',fill);b.setAttribute('aria-label',names[i])
  b.onpointerdown=e=>{
   if(drag||e.button!==0||!e.isPrimary)return
   e.preventDefault()
   b.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,x:e.clientX,y:e.clientY}
   ghost.style.backgroundColor=fill
  }
  b.onpointermove=move
  b.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return
   move(e)
   const accept=!drag.moved||drag.over
   cancel()
   if(accept)addPaint(i)
  }
  b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)cancel()}
 })
 window.addEventListener('blur',cancel)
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
 colorButtons()
 $('clear').onclick=()=>{remember();drops[part]=[];v[part]=(tab===1&&v.dress>=3?forestLook(v,v.dress):clean())[part];refresh()}
 $('undo').onclick=()=>{if(past.length){({v,drops,part,tab}=past.pop());refresh()}}
 $('prev').onclick=()=>angle-=Math.PI/4
 $('next').onclick=()=>angle+=Math.PI/4
 let drag
 $('mirror').onpointerdown=e=>{drag=[e.clientX,angle];e.target.setPointerCapture(e.pointerId)}
 $('mirror').onpointermove=e=>{if(drag&&e.target.hasPointerCapture(e.pointerId))angle=drag[1]+(e.clientX-drag[0])*8/e.target.clientHeight}
 $('mirror').onlostpointercapture=()=>drag=null
 $('album').onclick=openAlbum
 $('wear').onclick=()=>{
  if(embedded)return parent.finishLook(v)
  if(fitting)return village()
  try{localStorage.setItem(key,JSON.stringify(v))}catch{return popup('Mimi','Gaya belum bisa disimpan. Periksa penyimpanan perangkatmu.')}
  village()
 }
 if(embedded){
  $('village').textContent='← Kembali'
  $('village').onclick=()=>parent.finishLook()
 }else $('village').onclick=village
 $('back').onclick=()=>{
  out=false;hero.position.set(0,0,0);scene.add(hero);main.classList.remove('view')
  document.querySelector('aside').hidden=true;reset();resize();refresh()
 }
 for(const n of ['Idle','Run','Jump'])$(n.toLowerCase()).onclick=()=>act(n)
 if(showroom)apply(v);else refresh()
 $('loading').hidden=true
 const clock=new T.Clock()
 if(embedded){
  window.tryOn=(look,list,won,focus,stage=0)=>{
   unlockedDress=stage>=7?4:stage>=4?3:2
   gusty=won;main.classList.toggle('reward',won);album=list.map(clean);v=focus==='fairy'&&look?.dress!==4?forestLook(look,4):focus==='cape'&&look?.dress!==3?forestLook(look,3):focus==='gift'&&look?.dress!==2?gustyDress(look):clean(look);reset()
   tab=focus==='scarf'?4:1;part=tab===4?'silk':'cloth'
   if(!won)v.scarf=1
   dialog.close();resize();refresh()
  }
  parent.mirrorReady()
 }
 renderer.setAnimationLoop(t=>{
  if(embedded&&!frameElement?.offsetWidth)return
  apply.update(t*.001)
  mixer.update(Math.min(.06,clock.getDelta()))
  hero.rotation.y=angle
  if(out){
   // The GLB already animates the root during a jump.
   perspective.fov=mode==='Jump'?40:34
   perspective.updateProjectionMatrix()
   animate(t*.001);renderer.render(world,perspective)
  }else{
   friend.visible=!showroom;friend.position.y=.206+.02*Math.sin(.003*t)
   renderer.render(scene,camera)
  }
 })
}
start().catch(e=>{console.error(e);$('loading').innerHTML='Cermin belum siap. <button onclick="location.reload()">Coba lagi</button>'})
