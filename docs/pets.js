import './paint.js'
import {spark} from './spark.js?v=night1'
import {collection} from './companions.js?v=wind1'
import {squirrel} from './squirrel.js'
import * as T from './three.js'
import {piece,fox} from './blaze.js'
import {petState} from './rpg.js?v=wind1'
import {bloom} from './garden.js?v=rpg1'
const $=id=>document.getElementById(id)
export function companion(wind=false){
 const bird=wind===2?spark(true):null
 const f=bird?new T.Group():wind?squirrel():fox(false),head=bird?bird.body:f.children[0],parts=[]
 if(bird){
  bird.setTrapped(false);f.add(bird.root);bird.root.position.y=1.13
  bird.root.scale.setScalar(.72)
  f.wave=bird.update
 }
 f.traverse(o=>{
  if(bird||!o.material)return
  const slot=({0xff6236:'coat',0xff8830:'tail'})[o.material.color.getHex()]||
    (o.material.color.getHex()===0x381630&&o.position.y===.035?'eye':null)
  if(slot)parts.push([o,slot])
 })
 const decor=Array.from({length:4},()=>new T.Group())
 const marks=Array.from({length:3},()=>new T.Group())
 head.add(...decor,...marks)
 for(const s of [-1,1]){
  piece(decor[1],0xff62ac,s*.17,.61,.45,.205,.155,.09).rotation.z=s*.33
  for(let j=0;j<3;j++){
   piece(marks[1],0xffe887,s*(.39+.077*j),.194+.05*(j%2),.46-.069*j,.041)
   piece(marks[2],0xffe887,s*(.21+.09*j),.36,.476-.043*j,.037,.111,.03).rotation.z=-s*.37
  }
 }
 for(let s=-1;s<=1;s++)piece(decor[2],0xffcf33,s*.218,.72,0,.185,.36-.095*Math.abs(s),.18,new T.ConeGeometry(1,1,8))
 piece(decor[2],0xffcd43,0,.547,0,.402,.136,.32)
 const flower=bloom(decor[3],0xffffff)
 flower.position.set(.46,.49,.38);flower.scale.setScalar(.28)
 for(const [g,k] of [[decor[1],'bow'],[decor[2],'crown'],[marks[1],'dots'],[marks[2],'stripes']]){
  g.children.forEach(o=>parts.push([o,k]))
 }
 flower.children.slice(0,6).forEach(o=>parts.push([o,'flower']))
 piece(decor[1],0xffdf44,0,.61,.52,.09)
 if(bird){
  decor[1].position.set(.42,.34,.09)
  decor[2].position.y=.49
  decor[3].position.set(.08,.29,.11)
  for(const mark of marks){mark.position.set(0,-.39,.37);mark.scale.x=1.33}
 }
 const collar=piece(f,0xffffff,0,.72,.06,.598,.12,.57);parts.push([collar,'accent'])
 piece(f,0xffce39,0,.665,.644,.106,.12,.064).visible=collar.visible=!bird
 f.dress=p=>{
  bird?.dye(p)
  for(const [o,k] of parts){
   o.material.color.set(p[k])
   if(k==='flower')o.material.emissive.set(p[k])
  }
  decor.forEach((o,i)=>o.visible=i===p.accessory)
  marks.forEach((o,i)=>o.visible=i===p.pattern)
 }
 return f
}
export function petStudio(renderer,pet,show,commit,restore,wind=false,both=false,switchPet){
 const draft={...pet}
 show(`<div class="salon">
 <div class="petLeft"><strong>Pet Studio</strong>
 <canvas width="420" height="360" id="petView" aria-label="Elus ${wind===2?'Spark':wind?'Gusty':'Blaze'}"></canvas>
 <input aria-label="Nama pet" maxlength="14" id="petName">
 <button id="petActive"></button><p id="petHint" aria-live="polite">${wind===2?'💛 Heartlight · Sinari lentera':wind?'🍃 Angin Gusty · Tiup daun':'🔥 Fire Spark · Buka semak berduri'}</p></div>
 <div class="petRight"><div id="friends">${collection(both,Number(wind))}</div>
 <div class="picks" id="part"></div><div class="picks" id="style"></div>
 <div id="paintBox"><div id="recipe"></div><div id="palette"></div></div>
 <div class="picks" id="petActions"><button id="undoPet">Urungkan</button><button id="clearPet">Bersihkan</button><button class="primary" id="petSave">Simpan</button></div></div></div>`)
 $('panel').classList.add('petPanel')
 const preview=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,15),p=companion(wind)
 const light=new T.DirectionalLight(0xfff9ee,2);light.position.set(2,5,5)
 preview.add(p,light,new T.HemisphereLight(0xffffff,0xffdeed,2))
 preview.background=new T.Color(0xffedef)
 camera.position.set(0,1.5,4.35);camera.lookAt(0,1.18,0)
 p.rotation.y=-.27;p.wave(.25)
 let pose=0
 const canvas=$('petView'),ctx=canvas.getContext('2d'),src=renderer.domElement
 function render(){
  p.dress(draft);p.wave(.25+pose);p.rotation.y=-.27+.38*Math.sin(pose)
  camera.aspect=src.width/src.height;camera.updateProjectionMatrix()
  renderer.render(preview,camera)
  const w=src.height*canvas.width/canvas.height
  ctx.drawImage(src,(src.width-w)/2,0,w,src.height,0,0,canvas.width,canvas.height)
  restore()
 }
 function react(text){
  pose+=1.8;$('petHint').textContent=text;render()
 }
 $('petName').value=pet.name
 const hint=t=>$('petHint').textContent=t
 for(const el of $('friends').children)el.onclick=()=>{
  const i=Number(el.dataset.pet)
  if(i<=Number(both)){
   if(i!==Number(wind))switchPet(i)
   else hint(i===2?'Spark · Heartlight membuka rahasia lentera!':i?'Gusty · Angin menerbangkan daun!':'Blaze · Fire Spark membuka semak berduri.')
   return
  }
  hint(i?el.title+' · Terkunci sampai Bab '+(i+1):'Blaze · Fire Spark membuka semak berduri.')
 }
 canvas.onclick=()=>react('💕 Aah, enak sekali!')
 const groups=[
  [['Bulu','coat'],[wind===2?'Sayap':'Ekor','tail'],['Mata','eye']],
  [[wind===2?'Hati':'Kalung','accent'],['Pita','bow'],['Mahkota','crown'],['Bunga','flower'],['Lepas',null]],
  [['Polos',null],['Bintik','dots'],['Garis','stripes']]
 ]
 const {mix,names,paints}=villagePaint
 const recipes={},original={...pet},history=[]
 let tab=0
 const selected=[0,draft.accessory, draft.pattern]
 function picks(id,labels,active,choose){
  const row=$(id);row.replaceChildren()
  labels.forEach((n,i)=>{
   const b=document.createElement('button');b.textContent=n;b.className=i===active?'primary':''
   b.onclick=()=>choose(i);row.append(b)
  })
 }
 function slot(){return groups[tab]?.[selected[tab]]?.[1]}
 function remember(){history.push([{...draft},structuredClone(recipes),tab,[...selected]]);if(history.length>60)history.shift()}
 function select(i){
  if(tab===1&&i===2&&!draft.treasure){hint(wind===2?'Sinari lentera dengan Heartlight dulu!':'🔒 Buka peti dengan Fire Spark dulu!');return}
  if(tab===1&&i!==0||tab===2)remember()
  selected[tab]=i
  if(tab===1&&i!==0)draft.accessory=i===4?0:i
  if(tab===2)draft.pattern=i
  hint(slot()?'Ketuk beberapa warna untuk '+groups[tab][i][0].toLowerCase()+'.':'Pilih hiasan untuk diwarnai.')
  refresh()
 }
 const rgb=c=>'rgb('+c.join(',')+')'
 function paint(i){
  const key=slot()
  if(!key)return
  const drops=recipes[key]??=[]
  if(drops.length>=12)return hint('Sudah 12 tetes. Urungkan atau bersihkan dulu, ya!')
  remember()
  drops.push(i)
  draft[key]='#'+mix(drops).map(n=>n.toString(16).padStart(2,'0')).join('')
  hint(drops.length+' tetes · '+names[i]+' ditambahkan')
  refresh()
 }
 $('palette').innerHTML=paints.map((c,i)=>`<button aria-label="${names[i]}" style="background:${rgb(c)}"></button>`).join('')
 Array.from($('palette').children).forEach((b,i)=>b.onclick=()=>paint(i))
 $('undoPet').onclick=()=>{
  const [state,old,t,s]=history.pop()
  Object.assign(draft,state);for(const k of Object.keys(recipes))delete recipes[k]
  Object.assign(recipes,old);tab=t;Object.assign(selected,s);hint('Satu langkah kembali.');refresh()
 }
 $('clearPet').onclick=()=>{
  const k=slot();if(!k)return
  remember();recipes[k]=[];draft[k]=original[k];hint('Warna kembali seperti semula.');refresh()
 }
 function refresh(){
  const k=slot(),drops=recipes[k]||[]
  picks('part',['Tubuh','Aksesori','Motif','Rawat'],tab,i=>{tab=i;refresh()})
  if(tab===3){
   picks('style',['Elus','Main','Kue'],-1,i=>react(['💕 Aah, enak sekali!','🐾 Tangkap ekorku kalau bisa!','🧁 Nyam! Terima kasih kuenya!'][i]))
  }else picks('style',groups[tab].map(([n],i)=>tab===1&&i===2&&!draft.treasure?'🔒 '+n:n),selected[tab],select)
  $('paintBox').hidden=!k
  $('recipe').innerHTML=k?`<span>${drops.map(i=>'<i style="background:'+rgb(paints[i])+'"></i>').join('')||'Campur warna'}</span> → <i style="background:${draft[k]}"></i>`:''
  $('undoPet').disabled=!history.length
  $('clearPet').disabled=!drops.length
  $('petActive').textContent=draft.active?'✓ Temani aku':'Istirahat di desa'
  render()
 }
 $('petActive').onclick=()=>{draft.active=!draft.active;refresh()}
 $('panel').addEventListener('close',()=>{
  const shapes=new Set()
  p.traverse(o=>{o.material?.dispose();if(o.geometry)shapes.add(o.geometry)})
  // Shared base geometries are still used by the companion.
  shapes.forEach(g=>{if(g.type==='ConeGeometry'&&g.parameters.radialSegments===8)g.dispose()})
 },{once:true})
 $('petSave').onclick=()=>{
  draft.name=$('petName').value.trim()
  if(!/^[A-Za-z0-9 ]{1,14}$/.test(draft.name)){ $('petHint').textContent='Isi nama dengan huruf dan angka, ya.';$('petName').focus();return }
  commit(petState(draft))
 }
 refresh()
}
