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
import {startGale,step,leap,pull,restart} from './docs/gale.js'
test('Pusaran meminta dua perlindungan berbeda dan dua lompatan',()=>{
 const s=startGale()
 const wait=t=>{for(let i=0;i<t*100;i++)step(s,.01,0,0)}
 s.x=-4;wait(6.1);assert.equal(s.points,1)
 wait(6);assert.equal(s.hp,4)
 s.x=4;wait(6);assert.equal(s.phase,1)
 wait(3);assert.equal(s.hp,3)
 wait(3.3);leap(s);wait(.7);assert.equal(s.points,1)
 wait(3.4);leap(s);wait(.8);assert.equal(s.phase,2)
})
test('Tarik perlu benang, jarak dan waktu. Kemenangan hanya sekali',()=>{
 const s=startGale()
 Object.assign(s,{phase:2,time:3,z:0})
 assert.equal(pull(s),false)
 s.mixed=true;assert.equal(pull(s),false)
 s.z=-2;s.time=1;assert.equal(pull(s),false)
 s.time=4;assert.equal(pull(s),true)
 assert.equal(pull(s),false)
 step(s,.05,1,1);assert.equal(s.x,0)
})
test('Kehabisan hati mengulang dari tahap yang sama',()=>{
 const s=startGale()
 Object.assign(s,{phase:2,hp:1,time:5.99,mixed:true})
 step(s,.05,0,0);assert.equal(s.hp,0)
 restart(s);assert.equal(s.hp,5);assert.equal(s.phase,2);assert.ok(s.mixed)
})
import {openings,shotAt} from './docs/intro.js'
test('Pembuka setiap bab berganti adegan dan berakhir tepat waktu',()=>{
 assert.equal(openings.length,2)
 openings.forEach(({shots},id)=>{
  let t=0
  shots.forEach(([line,length],i)=>{
   assert.equal(shotAt(id,t+.001).i,i)
   assert.equal(shotAt(id,t+length-.001).line,line)
   t+=length
  })
  assert.equal(shotAt(id,t+.001),null)
 })
})
