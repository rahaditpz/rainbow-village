import {test} from 'node:test'
import assert from 'node:assert/strict'
import {clean,base,saved,key} from './docs/wardrobe.js'
import './docs/paint.js'
test('Warna rambut, gaun dan bot tetap terpisah',()=>{
 const tint=i=>'#'+globalThis.villagePaint.mix([i,3,3]).map(n=>n.toString(16).padStart(2,'0')).join('')
 const look={...base,hair:1,dress:0,roots:tint(2),cloth:tint(0)}
 assert.equal(look.roots,'#b9cffb')
 assert.equal(look.cloth,'#fcbbc3')
 assert.equal(look.boot,'#9357cd')
 assert.deepEqual(clean(JSON.parse(JSON.stringify(look))),look)
})
test('Gaya rusak kembali ke nilai awal per bagian',()=>{
 assert.deepEqual(clean({hair:-1,dress:99,edge:'pink',bow:'#320EDD'}),{...base,bow:'#320EDD'})
 assert.deepEqual(clean(null),base)
})
test('Contoh butik membaca slot terpisah dari RPG',()=>{
 const reads=[]
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem(k){reads.push(k);return '{'}}})
 try{assert.deepEqual(saved(),base);assert.deepEqual(reads,[key]);assert.equal(key,'rv:mentari:study:1')}
 finally{delete globalThis.localStorage}
})
import {hairNames,motifs} from './docs/wardrobe.js'
test('Semua gaya lama tersedia dan bisa disimpan dengan kedua gaun',()=>{
 assert.deepEqual([...hairNames].sort(),['Bob','Cepol','Kepang','Kuncir','Ombak','Tinggi'])
 assert.deepEqual(motifs,['Bunga','Bintang','Mutiara'])
 for(const hair of hairNames.keys())for(const motif of motifs.keys())for(const dress of [0,1]){
  const look={...base,hair,motif,dress}
  assert.deepEqual(clean(JSON.parse(JSON.stringify(look))),look)
 }
})
test('Nomor gaya album lama tetap sama, motif bawaan Bunga',()=>{
 for(const [hair,name] of ['Ombak','Cepol'].entries()){
  const look=clean({hair,dress:0})
  assert.equal(hairNames[look.hair],name)
  assert.equal(motifs[look.motif],'Bunga')
 }
 assert.deepEqual(clean({hair:6,motif:4}),base)
})
import {gustyDress} from './docs/wardrobe.js'
test('Selendang lama muncul dan Gaun Gusty menjaga rambut dan aksesori',()=>{
 const old=clean({hair:3,boot:'#aa3355'})
 assert.equal(old.scarf,1)
 const reward=gustyDress({...old,scarf:0,silk:'#abcdef'})
 assert.deepEqual([reward.dress,reward.motif,reward.hair,reward.boot],[2,3,3,'#aa3355'])
 assert.deepEqual(clean(JSON.parse(JSON.stringify(reward))),reward)
})
import * as T from './docs/three.js'
import {autumn} from './docs/gusty-dress.js'
test('Gaun Gusty memiliki jubah lebar dan geometri valid setelah bahan digabung',()=>{
 const g=new T.Group(),materials=new Map()
 autumn(g,k=>{
  if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial())
  return materials.get(k)
 },()=>{})
 assert.ok(g.children.length>0&&g.children.length<=8)
 for(const m of g.children){
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
 }
 const box=new T.Box3().setFromObject(g)
 assert.ok(box.min.x<-.8&&box.max.x>.8&&box.min.y<-.65)
})
import {fairyFashion,palettes} from './docs/fairy-fashion.js'
test('Busana Hutan Peri punya empat warna mandiri dan geometri yang valid',()=>{
 for(const dress of [false,true]){
  const outfit=fairyFashion(dress),materials=new Set()
  outfit.update(.5)
  outfit.root.traverse(m=>{
   if(!m.isMesh)return
   materials.add(m.material)
   for(const attr of ['position','normal'])assert.ok(m.geometry.attributes[attr].array.every(Number.isFinite))
  })
  const read=()=>Array.from(materials,m=>m.color.getHexString())
  const initial=read()
  palettes[+dress].forEach((c,i)=>outfit.dye(i,'#ab123'+i))
  for(let i=0;i<4;i++)assert.ok(read().includes('ab123'+i))
  palettes[+dress].forEach((c,i)=>outfit.dye(i,c))
  assert.deepEqual(read(),initial)
 }
})
import {forestLook} from './docs/wardrobe.js'
test('Mantel dan Gaun Peri mempertahankan gaya rambut, bot dan empat warna saat dimuat ulang',()=>{
 for(const dress of [3,4]){
  const v=forestLook({...base,hair:4,boot:'#333333'},dress)
  assert.deepEqual([v.cloth,v.edge,v.pattern,v.light],palettes[dress-3])
  assert.deepEqual([v.hair,v.boot,v.scarf],[4,'#333333',0])
  v.light='#fcca12'
  assert.deepEqual(clean(JSON.parse(JSON.stringify(v))),v)
 }
})
