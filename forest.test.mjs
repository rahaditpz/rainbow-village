import {test} from 'node:test'
import assert from 'node:assert/strict'
import {walk,height,pathX,trail} from './docs/forest.js'
test('Seluruh kunang-kunang terjangkau lewat jalur dan jembatan',()=>{
 let z=18,x=pathX(z)
 assert.equal(trail.length,8)
 for(const [u,v] of trail){
  while(z>v){
   const next=Math.max(v,z-.25)
   const [a,b]=walk(x,z,pathX(next),next)
   assert.equal(b,next)
   assert.ok(Math.abs(height(b)-height(z))<.08)
   x=a;z=b
  }
  assert.equal(x,u)
 }
})
test('Pagar menahan pemain di jembatan dan sungai hanya bisa diseberangi lewat jembatan',()=>{
 for(const s of [-1,1]){
  assert.deepEqual(walk(s*4,9.8,s*4,9.4),[s*4,9.8])
  assert.deepEqual(walk(s*4,2.2,s*4,2.6),[s*4,2.2])
  assert.deepEqual(walk(s*1.4,6,s*1.8,6),[s*1.46,6])
 }
 assert.equal(height(6),.74)
})
