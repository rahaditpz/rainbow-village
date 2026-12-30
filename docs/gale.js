// Arena coordinates are independent of the village save. +Z points towards the player.
export const phases=['Berlindung','Lompati angin','Tarik Gusty']
export const duration=[6,4,6]
export function startGale(){
 return {phase:0,points:0,hp:5,x:0,z:4,time:0,lift:0,flash:0,mixed:false,win:0,hit:false}
}
export const coverX=s=>s.points===0?-4:4
export const safe=s=>Math.abs(s.x-coverX(s))<1.95&&s.z>1.1
export const waveZ=s=>-4+Math.max(0,s.time-1.1)*5
export const closeEnough=s=>Math.hypot(s.x,s.z+3)<2.5
export function leap(s){
 if(s.hp&&!s.win&&s.lift<=0)s.lift=.86
}
export function pull(s){
 if(s.phase!==2||!s.mixed||!s.hp||s.win||!closeEnough(s)||s.time<2.5)return false
 s.win=.001
 return true
}
export function restart(s){
 Object.assign(s,{hp:5,x:0,z:4,lift:0,flash:0,time:0,hit:false})
}
export function step(s,dt,u,v){
 if(!s.hp)return
 if(s.win){s.win+=dt;return}
 const k=dt*6.6/Math.max(1,Math.hypot(u,v))
 s.x=Math.max(-6.9,Math.min(6.9,s.x+u*k))
 s.z=Math.max(s.phase===0?1.45:s.phase===1?0:-2.5,Math.min(5.2,s.z-v*k))
 s.time+=dt;s.flash=Math.max(0,s.flash-dt)
 s.lift=Math.max(0,s.lift-dt)
 function miss(){
  s.hp--;s.flash=.6
  if(s.phase===2)s.z=4
 }
 function score(){
  if(++s.points===2){s.phase++;s.points=0;s.time=0;s.hit=false}
 }
 if(s.phase===1&&!s.hit&&waveZ(s)>=s.z){
  s.hit=true
  if(s.lift>0)score()
  else miss()
  return
 }
 if(s.time<duration[s.phase])return
 s.time=0;s.hit=false
 if(s.phase===0){
  if(safe(s))score()
  else miss()
 }else if(s.phase===2&&s.mixed)miss()
}
