import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseBackup} from './docs/save.js'
const world={rank:2,goal:-1,x:115,y:82,z:-118,yaw:0,pitch:.15,facing:0,zoom:1,muted:true,fast:true,flying:true,car:false,visited:[0,1,2,3]}
const studio={cars:[],cakes:[],done:[],stars:['1-1'],pets:[],outfits:[],items:[],coins:10}
const save={version:1,game:'rainbow-village',world,studio}
test('Petualangan dan Studio dipulihkan bersama',()=>assert.deepEqual(parseBackup(JSON.stringify(save)),save))
test('Cadangan rusak ditolak',()=>{
 for (const bad of [{version:2},{world:{...world,rank:8}},{studio:{...studio,coins:-1}},{world:{...world,visited:[10]}}])assert.throws(()=>parseBackup(JSON.stringify({...save,...bad})))
})
