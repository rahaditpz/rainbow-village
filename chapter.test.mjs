import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fight,strike,light,burst,advance} from './docs/chapter.js'
test('Blaze menahan serangan sampai perisai dan tiga kristal selesai',()=>{
 const b=fight()
 assert(!burst(b))
 for(let i=0;i<4;i++)strike(b,true)
 assert.equal(b.hp,70)
 assert(!strike(b,true))
 b.green=true
 while(b.phase===2)strike(b,false)
 assert.equal(b.hp,35)
 assert(!strike(b,true))
 for(const i of [0,1,1])light(b,i)
 assert(!burst(b))
 light(b,2)
 assert(burst(b))
 assert(!burst(b))
})
test('Dua kunci dan kemenangan tidak mengubah koleksi atau bisa dipicu dua kali',()=>{
 let raw=JSON.stringify({chapter:9,visited:[1,3]})
 globalThis.localStorage={getItem:()=>raw,setItem:(_,v)=>{raw=v}}
 for(const stage of [9,10,11]){
  assert(advance('test',stage))
  assert(!advance('test',stage))
 }
 assert.deepEqual(JSON.parse(raw),{chapter:12,visited:[1,3]})
})
import {potion,petals} from './docs/chapter.js'
test('Campuran hijau menerima kedua urutan dan menolak warna lain',()=>{
 assert.equal(potion([]),undefined)
 for(let i=0;i<3;i++){
  assert.equal(potion([i]),i)
  for(let j=0;j<3;j++)assert.equal(potion([i,j])===5,i*j===2)
 }
})
test('Tiga bunga di luar pusaran, jauh dari titik mulai dan tidak di belakang Blaze',()=>{
 assert.equal(petals.length,3)
 for(const [x,z] of petals){
  assert(Math.hypot(x,z+20)>1.7)
  assert(Math.hypot(x,z+26)>3)
  assert(Math.abs(x)>4||z> -23)
 }
})
