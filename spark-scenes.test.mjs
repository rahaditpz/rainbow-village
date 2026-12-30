import test from 'node:test'
import assert from 'node:assert/strict'
import {opening,ending,openingLength,closingLength} from './docs/spark-scenes.js'
import {prepareJump,jumpPose} from './docs/airtime.js'
import * as T from './docs/three.js'

test('Gerak vertikal hanya dari fisika, pose tetap sesuai durasi',()=>{
 const root=new T.VectorKeyframeTrack('Penjaga_Cilik.position',[0,.6,1.17],[0,0,0,0,.41,0,0,0,0])
 const leg=new T.NumberKeyframeTrack('foot.rotation[x]',[0,1.17],[0,1])
 const clip=new T.AnimationClip('Jump',-1,[root,leg])
 prepareJump(clip,20/24)
 assert.ok(root.values.every(x=>x===0))
 assert.equal(leg.values[1],1)
 for(const track of clip.tracks)assert.ok(Math.abs(track.times.at(-1)-20/24)<1e-6)
})
test('Lompatan mencapai puncak dan kembali mulus pada beberapa laju bingkai',()=>{
 for(const hz of [15,30,60,120]){
  let top=0
  for(let n=0;n<=hz;n++){
   const {height,visual,landed}=jumpPose(n/hz,10,24)
   assert.ok(visual>=0&&visual<=height)
   assert.equal(landed,n/hz>=20/24)
   top=Math.max(top,visual)
   if(landed)assert.equal(visual,0)
  }
  assert.ok(Math.abs(top-100/48)<.015)
 }
 assert.ok(jumpPose(20/24-.001,10,24).visual<.0003)
})
test('Pembuka berakhir dengan kamera lebar',()=>{
 assert.equal(opening(0).wide,0)
 assert.equal(opening(openingLength).wide,1)
})
test('Gaun berganti di balik kilau dan penutup bisa dilewati',()=>{
 assert.equal(ending(4.15).flight,1)
 assert.equal(ending(5.39).gown,false)
 assert.equal(ending(5.39).flare,1)
 assert.equal(ending(5.4).gown,true)
 assert.equal(ending(5.4).flare,1)
 const last=ending(closingLength)
 assert.ok(last.gown&&last.spin===1&&last.flare===0)
})
