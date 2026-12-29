import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseBackup} from './docs/save.js'
const world={rank:2,goal:-1,x:115,y:82,z:-118,yaw:0,pitch:.15,facing:0,zoom:1,muted:true,fast:true,flying:true,car:false,visited:[0,1,2,3]}
const studio={cars:[],cakes:[],done:[],stars:['1-1'],pets:[],outfits:[],items:[],coins:10}
const save={version:1,game:'rainbow-village',world,studio}
test('Petualangan dan Studio dipulihkan bersama',()=>assert.deepEqual(parseBackup(JSON.stringify(save)),save))
test('Cadangan rusak ditolak',()=>{
 for (const bad of [{version:2},{world:{...world,rank:8}},{studio:{...studio,coins:-1}},{world:{...world,visited:[10]}}])assert.throws(()=>parseBackup(JSON.stringify({...save,...bad})))
})
test('Bab pertama menjaga kompatibilitas dan membatasi nomor tahap',()=>{
 for(const chapter of [0,5,9,11,12,13]){
  const data={...save,world:{...world,chapter}}
  assert.deepEqual(parseBackup(JSON.stringify(data)),data)
 }
 for(const chapter of [-1,14,1.2,'5'])assert.throws(()=>parseBackup(JSON.stringify({...save,world:{...world,chapter}})))
})
import {petState,unlocked} from './docs/rpg.js'
test('Batas studio di tiap misi',()=>{
 for(let chapter=0;chapter<=13;chapter++){
  assert.deepEqual([0,1,2,3,4,5].map(i=>unlocked(chapter,i)),[chapter>=5,chapter>=6,chapter===13,false,false,false])
 }
})
test('Pet, hadiah dan pilihan teman tetap ada di cadangan',()=>{
 const pet=petState({name:'Fifi',coat:3,pattern:2,active:false,treasure:true})
 const v={...save,world:{...world,chapter:13,pet}}
 assert.deepEqual(parseBackup(JSON.stringify(v)).world.pet,pet)
 assert.deepEqual(petState({coat:90,name:'<a>'}),petState())
})
import './docs/paint.js'
test('Warna lama dan warna aksesori terpisah aman saat dimuat ulang',()=>{
 const old=petState({coat:2,accent:3})
 assert.equal(old.coat,'#9763ed')
 assert.equal(old.bow,'#45afff')
 assert.equal(petState({bow:'red'}).bow,petState().bow)
 const pet=petState({...old,bow:'#9741cd',flower:'#3db856',crown:'#abc123'})
 assert.deepEqual(petState(parseBackup(JSON.stringify({...save,world:{...world,pet}})).world.pet),pet)
})
test('Racikan Pet dan Color Lab memperhitungkan jumlah tetes',()=>{
 const {mix,paints}=globalThis.villagePaint
 assert.deepEqual(mix([0,2]),paints[7])
 assert.deepEqual(mix([2,1]),paints[6])
 assert.deepEqual(mix([0,3]),[250,154,166])
 assert.notDeepEqual(mix([0,2,2]),mix([0,2]))
})
