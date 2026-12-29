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
