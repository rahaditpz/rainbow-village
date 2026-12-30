import {test} from 'node:test'
import assert from 'node:assert/strict'
import {advance,boss,flash,move,pads,rounds,spawn,start} from './docs/spark-fight.js'
function tick(s,point=spawn,y=0){advance(s,.05,point[0],y,point[1])}
function play(s,position=spawn){
 const shown=[]
 for(let n=0;n<180&&s.phase==='watch';n++){
  const lamp=flash(s)
  if(lamp>=0&&shown.at(-1)!==lamp)shown.push(lamp)
  tick(s,position)
 }
 assert.equal(s.phase,'play')
 assert.deepEqual(shown,rounds[s.round])
}
test('Ketiga ronde dapat dilalui dengan gerakan nyata, tanpa menembus lentera',()=>{
 const s=start()
 let pos=spawn
 for(const seq of rounds){
  play(s,pos)
  for(const id of seq){
   const [u,v]=pads[id]
   for(let n=0;n<40;n++){
    const [x,z]=pos,d=Math.hypot(u-x,v-z)
    if(d<.25)break
    pos=move(x,z,x+.45*(u-x)/d,z+.45*(v-z)/d)
    tick(s,pos)
   }
  }
  if(s.phase==='clear')for(let j=0;j<37;j++)tick(s,pos)
 }
 assert.equal(s.phase,'won')
})
test('Salah urutan mengulang ronde yang sama, berdiri diam tidak memasukkan dua jawaban',()=>{
 const s=start(1,3)
 play(s);tick(s,pads[1]);tick(s,pads[1])
 assert.equal(s.index,1)
 tick(s,pads[2]);assert.equal(s.phase,'mistake')
 for(let i=0;i<37;i++)tick(s)
 assert.deepEqual([s.round,s.hearts,s.index],[1,3,0])
})
test('Gelombang hanya mengambil satu hati dan bisa dilompati',()=>{
 for(const y of [0,1]){
  const s=start(2,2)
  play(s)
  for(let n=0;n<91;n++)tick(s,spawn,y)
  assert.equal(s.hearts,y?2:1)
  for(let n=0;n<95;n++)tick(s,spawn,y)
  assert.equal(s.phase,y?'play':'retry')
 }
})
test('Batas arena dan pusat pusaran tidak bisa dilewati',()=>{
 assert.deepEqual(move(0,9,0,9.4),[0,9])
 assert.deepEqual(move(0,-3.4,0,boss[1]+1.6),[0,-3.4])
})
test('Hati habis saat ronde ketiga, coba lagi mengisi lima hati di ronde itu',()=>{
 const s=start(2,1)
 play(s)
 for(let i=0;i<90;i++)tick(s)
 assert.equal(s.phase,'retry')
 const again=start(s.round)
 assert.deepEqual([again.hearts,again.index,again.round],[5,0,2])
 play(again)
})
test('Lompat di atas lingkaran salah tidak dihitung sebagai menginjak',()=>{
 const s=start();play(s)
 tick(s,pads[1],1.6)
 assert.equal(s.phase,'play')
 tick(s,pads[0])
 assert.equal(s.index,1)
})
