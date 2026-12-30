import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

function read(name){
 const file=readFileSync(new URL('./docs/Cilik-'+name+'.glb',import.meta.url))
 const data=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)))
 const triangles=data.meshes.flatMap(m=>m.primitives).reduce((total,p)=>total+data.accessors[p.indices].count/3,0)
 return {bytes:file.length,triangles,animations:data.animations.map(a=>[a.name,a.channels.map(c=>[data.nodes[c.target.node].name,c.target.path,data.accessors[a.samplers[c.sampler].input].max.map(Math.fround)])])}
}
test('Model arena tetap membawa semua gerakan dengan target dan durasi asli',()=>{
 const original=read('motion'),arena=read('arena')
 assert.deepEqual(arena.animations,original.animations)
 assert.ok(arena.bytes<original.bytes/2)
 assert.ok(arena.triangles<original.triangles/2)
})
