import test from 'node:test'
import assert from 'node:assert/strict'
import {anchors,stones,tide,start,step} from './docs/tide.js'

test('Heartlight dan urutan spiral wajib diikuti',()=>{
 const s=start()
 assert.equal(step(s,...stones[0]),'dark')
 s.lit=true
 assert.equal(step(s,...stones[1]),'miss')
 assert.equal(s.next,0)
})
test('Dua jalur bisa dilalui dengan berjalan tanpa lompat',()=>{
 const s=start()
 for(let bank=0;bank<2;bank++){
  s.lit=true
  let [a,b]=anchors[bank]
  for(const [x,z] of [...stones.slice(bank*4,bank*4+4),anchors[bank+1]]){
   const n=Math.ceil(Math.hypot(x-a,z-b)*10)
   for(let i=1;i<=n;i++){
    s.time+=1/45
    const event=step(s,a+(x-a)*i/n,b+(z-b)*i/n)
    assert.ok(['dry','shine','walk','arrive'].includes(event),event)
   }
   a=x;b=z
  }
  assert.equal(s.bank,bank+1)
  assert.equal(s.lit,false)
  assert.equal(s.next,4*(bank+1))
 }
})
test('Air pasang menutup batu, pulau tetap aman',()=>{
 const s=start(1)
 s.lit=true
 assert.equal(tide(7).warning,true)
 s.time=11
 assert.equal(step(s,...anchors[1]),'dry')
 assert.equal(step(s,...stones[4]),'wash')
 assert.equal(s.next,4)
 s.time=15
 assert.equal(step(s,...stones[4]),'shine')
})

import {shore,land} from './docs/tide.js'
test('Joystick tetap bisa menyusuri pasir dan masuk lewat batu saat surut',()=>{
 const s=start()
 assert.deepEqual(shore(s,0,8,0.1,7.9,true),[0.1,8])
 s.lit=true
 assert.deepEqual(shore(s,0,8,0,7.9,false),[0,7.9])
 assert.deepEqual(shore(s,4,8,4,7.9,false),[4,8])
 s.time=11
 assert.deepEqual(shore(s,0,8,0,7.9,false),[0,8])
 assert.equal(land(...shore(start(1),-1,-6.5,-1,-6.6,false)),1)
 assert.deepEqual(shore(start(2),0,-16,0,-15.9,false),[0,-16])
})
