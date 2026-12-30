import {test} from 'node:test'
import assert from 'node:assert/strict'
import {grid,hint,light,move,nearby,start,targets} from './docs/maze.js'
test('Pagar menahan pemain, termasuk saat bergerak serong',()=>{
 assert.deepEqual(move(0,13.5,.3,13.8),[.3,13.5])
})
test('Lentera yang salah, berulang, atau terlalu jauh tidak menghapus atau menambah peri',()=>{
 for(let step=0;step<4;step++){
  assert.equal(light(step,...start),step)
  for(const [i,target] of targets.entries())assert.equal(light(step,...target),step+Number(i===step))
 }
 assert.equal(light(4,...targets[3]),4)
})
test('Panah dari setiap lorong bisa menuntun pemain sampai ke tiap tujuan',()=>{
 for(let i=1;i<8;i++)for(let j=1;j<8;j++)if(grid[i][j]!=='#'){
  for(let k=0;k<4;k++){
   let x=(j-4)*4,z=(i-4)*4
   for(let t=0;t<350&&nearby(x,z)!==k;t++){
    const [a,b]=hint(x,z,k),d=Math.hypot(a-x,b-z)
    ;[x,z]=move(x,z,x+.3*(a-x)/d,z+.3*(b-z)/d)
   }
   assert.equal(nearby(x,z),k)
  }
 }
})
import {cueIndex} from './docs/maze.js'
import {lanterns} from './docs/forest.js'
test('Pola menunggu Mimi, menyorot setiap simbol satu detik dan hilang setelah tiga detik',()=>{
 assert.equal(cueIndex(-1),-1)
 assert.deepEqual([0,999,1000,1999,2000,2999].map(t=>lanterns[cueIndex(t)]),['Daun','Daun','Bunga','Bunga','Bulan','Bulan'])
 assert.equal(cueIndex(3000),-1)
})
