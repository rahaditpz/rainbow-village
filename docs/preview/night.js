// Bab 3 extends the last Mentari checkpoint without renumbering old saves.
import {petState} from './rpg.js?v=wind1'
import {forestLook} from './wardrobe.js?v=smooth4'
import {nightTasks} from './night-tasks.js'
export {nightTasks}
export function readNight(t){
 const n=t?.night
 const stage=t?.chapter===13&&t.mentari===14&&Number.isInteger(n?.stage)&&nightTasks[n.stage]?n.stage:0
 const limit=({3:8,5:4,6:2})[stage]||0
 return {stage,count:Number.isInteger(n?.count)?Math.max(0,Math.min(limit,n.count)):0,
  following:stage>=7&&n.following===true,
  bird:petState(stage>=7&&n.bird||{name:'Spark',coat:'#ffbf22',tail:'#ffce39',eye:'#008fc6',accent:'#ffdf8a'})}
}
export function route(stage){
 const area=({3:'hutan',5:'labirin',6:'spark',7:'spark'})[stage]
 return area?'./hutan.html?rpg=1&area='+area:'./index.html#bab3'
}
// Read the latest world before writing, so a stale practice tab cannot award a pet.
export function checkpoint(t,stage,count,next=stage){
 const n=readNight(t)
 if(![3,5,6,7].includes(stage)||stage!==n.stage||next<stage||next>stage+1)return false
 if(next!==stage&&count!==({3:8,5:4,6:2,7:0})[stage])return false
 n.stage=next;n.count=next===stage?count:0
 if(stage===6&&next===7){
  t.look=forestLook(t.look,4)
  n.following=true;t.windPet=false
 }
 t.night=n
 return true
}
