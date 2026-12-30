import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkpoint,readNight,route} from './docs/night.js'
import {parseBackup,validTrip} from './docs/save.js'
const world={chapter:13,mentari:14,rank:0,goal:-1,x:0,y:2,z:15,yaw:0,pitch:.15,facing:0,zoom:1,muted:true,fast:true,flying:false,car:false,visited:[],look:{hair:5,dress:3,roots:'#abcdef'}}
test('Simpanan sebelum Bab 3 tidak membuka hadiah',()=>{
 assert.ok(validTrip(world))
 assert.equal(readNight(world).stage,0)
 assert.equal(checkpoint({...world},6,2,7),false)
 assert.equal(validTrip({...world,night:{stage:11,count:0,following:true}}),false)
 assert.equal(validTrip({...world,mentari:13,night:{stage:9,count:0,following:true}}),false)
})
test('Jejak, lentera, dan ronde dilanjutkan dari cadangan',()=>{
 for(const [stage,count,area] of [[3,8,'hutan'],[5,4,'labirin'],[6,2,'spark']]){
  const w={...world,night:{stage}}
  assert.ok(route(stage).endsWith('area='+area))
  assert.ok(checkpoint(w,stage,count-1))
  const restored=parseBackup(JSON.stringify({game:'rainbow-village',version:1,world:w,studio:null})).world
  assert.equal(readNight(restored).count,count-1)
  assert.equal(checkpoint(restored,stage,count-1,stage+1),false)
  assert.ok(checkpoint(restored,stage,count,stage+1))
  assert.equal(restored.night.count,0)
 }
})
test('Kemenangan membuka Spark dan Gaun Peri sekali tanpa mengganti rambut',()=>{
 const w={...world,night:{stage:6},windPet:true}
 assert.ok(checkpoint(w,6,2,7))
 assert.equal(w.look.dress,4)
 assert.equal(w.look.hair,5)
 assert.equal(w.look.roots,'#abcdef')
 assert.equal(w.windPet,false)
 assert.equal(w.night.following,true)
 assert.equal(w.night.bird.name,'Spark')
 w.night.bird.name='Kiwi'
 assert.equal(checkpoint(w,6,2,7),false)
 assert.ok(checkpoint(w,7,0,8))
 assert.equal(readNight(w).bird.name,'Kiwi')
 assert.ok(validTrip(w))
})
