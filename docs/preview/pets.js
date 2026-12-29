import * as T from './three.js'
import {piece,fox} from './blaze.js'
import {palette,accessories,patterns,petState} from './rpg.js'
import {bloom} from './garden.js?v=rpg1'
const $=id=>document.getElementById(id)
export function companion(){
 const f=fox(false),head=f.children[0],parts=[]
 f.traverse(o=>{
  if(!o.material)return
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
 decor[1].traverse(o=>{if(o.material)parts.push([o,'accent'])})
 piece(decor[1],0xffdf44,0,.61,.52,.09)
 const collar=piece(f,0xffffff,0,.72,.06,.598,.12,.57);parts.push([collar,'accent'])
 piece(f,0xffce39,0,.665,.644,.106,.12,.064)
 f.dress=p=>{
  for(const [o,k] of parts)o.material.color.set(palette[p[k]])
  decor.forEach((o,i)=>o.visible=i===p.accessory)
  marks.forEach((o,i)=>o.visible=i===p.pattern)
 }
 return f
}
export function petStudio(renderer,pet,show,commit,restore){
 const draft={...pet}
 show(`<div class="salon"><div><h2>Pet Studio</h2><canvas width="420" height="360" id="petView" aria-label="Elus Blaze"></canvas>
 <input aria-label="Nama pet" maxlength="14" id="petName"><p id="petHint">🔥 Fire Spark · Membuka semak berduri</p>
 <button id="petActive"></button><div class="picks" style="margin:.6em 0"><button id="pat">Elus</button><button id="playPet">Main</button><button id="treat">Kue</button></div></div>
 <div><strong>Blaze · 1 dari 7</strong><p>🦊　🔒　🔒　🔒　🔒　🔒　🔒</p>
 <div class="picks" id="part"></div><div id="palette"></div>
 <div class="picks" id="style"></div><div class="picks" id="pattern"></div>
 <button class="primary" id="petSave">Simpan</button></div></div>`)
 const preview=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,15),p=companion()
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
 $('pat').onclick=canvas.onclick=()=>react('💕 Aah, enak sekali!')
 $('playPet').onclick=()=>react('🐾 Tangkap ekorku kalau bisa!')
 $('treat').onclick=()=>react('🧁 Nyam! Terima kasih kuenya!')
 $('petName').value=pet.name
 let slot='coat'
 function picks(id,labels,selected,choose){
  const row=$(id);row.replaceChildren()
  labels.forEach((n,i)=>{
   const b=document.createElement('button');b.textContent=n;b.className=i===selected?'primary':''
   b.onclick=()=>{choose(i);refresh()};row.append(b)
  })
 }
 function refresh(){
  const keys=['coat','tail','eye','accent']
  picks('part',['Bulu','Ekor','Mata','Kalung'],keys.indexOf(slot),i=>slot=keys[i])
  picks('style',accessories,draft.accessory,i=>draft.accessory=i)
  if(!draft.treasure){const crown=$('style').children[2];crown.textContent='🔒 Mahkota';crown.onclick=()=>{$('petHint').textContent='Buka peti dengan Fire Spark dulu!'}}
  picks('pattern',patterns,draft.pattern,i=>draft.pattern=i)
  $('palette').innerHTML=palette.map((c,i)=>`<button aria-label="${['Jingga','Merah muda','Ungu','Biru','Hijau','Kuning','Krem','Ungu tua'][i]}" style="background:${c}">${draft[slot]===i?'✓':''}</button>`).join('')
  Array.from($('palette').children).forEach((b,i)=>b.onclick=()=>{draft[slot]=i;refresh()})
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
