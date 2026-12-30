// Each section starts from dry sand. The same level drives the sea and collision.
export const stones=[[0,7],[-.8,4.5],[-1.8,2],[-1.4,-.5],[-.3,-7],[1.1,-9.5],[1.9,-12],[1,-14.5]]
export const island=[-1,-4], radius=1.65
export const anchors=[[0,10],island,[0,-18]]
export function tide(t){
 const phase=t%14
 const level=Math.min(.13,.52*Math.cos((phase-11)*Math.PI/7)-.22)
 return {level,safe:level<0,warning:phase>6.8&&level<0,phase}
}
export function land(x,z){
 if(z>=8)return 0
 if(Math.hypot(x-island[0],z-island[1])<=2.55)return 1
 if(z<=-16)return 2
 return -1
}
export function stoneAt(x,z){
 return stones.findIndex(([a,b])=>Math.hypot(a-x,b-z)<=radius+.12)
}
export function step(s,x,z){
 const beach=land(x,z)
 if(beach===s.bank)return 'dry'
 if(!s.lit)return 'dark'
 if(beach===s.bank+1&&s.next===4*beach){
  s.bank=beach;s.lit=false
  return 'arrive'
 }
 const i=stoneAt(x,z)
 if(i<0||!tide(s.time).safe)return 'wash'
 if(i===s.next){
  s.next++
  return 'shine'
 }
 return i<s.next&&i>=s.bank*4?'walk':'miss'
}
export function start(bank=0){
 return {bank,next:bank*4,time:0,lit:false}
}

// Keep steering along the shore until the next crossing is open.
export function shore(s,x,z,u,w,jumping){
 if(land(x,z)!==s.bank||land(u,w)===s.bank)return [u,w]
 if(s.lit&&tide(s.time).safe){
  const i=stoneAt(u,w)
  if(jumping||i>=4*s.bank&&i<=s.next&&i<4*(s.bank+1))return [u,w]
 }
 if(s.bank===0)return [u,8]
 if(s.bank===2)return [u,-16]
 const dx=u-island[0],dz=w-island[1],k=2.549/Math.hypot(dx,dz)
 return [island[0]+k*dx,island[1]+k*dz]
}
