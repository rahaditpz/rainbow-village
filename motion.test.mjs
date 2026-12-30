import {test} from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from './docs/three.js'
import {fallSpeed,launchSpeed,footSpeed,childRange,childFocus,nextZoom,orbit,tilt} from './docs/motion.js'
test('Lompat sambil lari mencapai puncak dan mendarat lagi',()=>{
 for(const hz of [30,60,120]){
  let vy=launchSpeed,y=0,peak=0,distance=0
  do{
   vy=fallSpeed(vy,1/hz)
   y+=vy/hz;distance+=footSpeed(true)/hz
   peak=Math.max(peak,y)
  }while(y>0&&distance<12)
  assert.ok(peak>1.9&&peak<2.1)
  assert.ok(distance>7&&distance<7.6&&y<=0)
 }
 assert.equal(footSpeed(false),4.5)
})
test('Memutar kamera tidak mengubah jarak, termasuk ketika melihat ke atas',()=>{
 const camera=new PerspectiveCamera(),target=new Vector3(1,childFocus,3)
 let zoom=1
 for(const expected of [1,1.65,.74]){
  assert.equal(zoom,expected)
  for(const yaw of [0,.46,2,4])for(const pitch of [-2,0,.27,1.9]){
   orbit(camera,target,childRange*zoom,yaw,tilt(pitch),()=>.45)
   assert.ok(Math.abs(camera.position.distanceTo(target)-childRange*zoom)<1e-6)
   assert.ok(camera.position.y>=.7099)
  }
  zoom=nextZoom(zoom)
 }
 assert.equal(zoom,1)
})
