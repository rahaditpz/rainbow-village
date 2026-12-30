// Lamp centres and matching floor circles, in metres.
export const targets=[[-5,-2],[0,3],[5,-2]]
export const pads=targets.map(([x,z])=>[x,z+1.68])
export const boss=[0,-5.3]
export const spawn=[-2.65,6.35]
export const rounds=[[0,2],[1,0,2],[0,1,2,0]]
// Showing the pattern only pauses scoring. Keep the controls live.
export const canMove=s=>s.phase!=='won'&&s.phase!=='retry'
export const stepsFor=seconds=>Math.max(1,Math.ceil(seconds*30))
export function move(x,z,a,b){
 const free=(u,v)=>Math.hypot(u,v)<=9.25&&Math.hypot(u,v-boss[1])>1.85&&targets.every(([p,q])=>Math.hypot(u-p,v-q)>1.03)
 if(free(a,z))x=a
 if(free(x,b))z=b
 return [x,z]
}
export function start(round=0,hearts=5){
 return {round,hearts,phase:'watch',age:0,index:0,held:-1,wave:-1,hit:false,notice:'',until:0}
}
export function flash(s){
 if(s.phase!=='watch')return -1
 const t=(s.age-1.35)/1.14
 return t>=0&&t%1<.83?rounds[s.round][Math.floor(t)]??-1:-1
}
export function advance(s,dt,x,y,z){
 s.age+=dt
 const seq=rounds[s.round]
 const pad=pads.findIndex(([a,b])=>Math.hypot(a-x,b-z)<1.33)
 if(s.phase==='watch'){
  s.held=pad
  if(s.age>=1.6+seq.length*1.14){
   s.phase='play';s.age=0;s.notice='';s.until=0
  }
  return
 }
 if(s.phase==='mistake'||s.phase==='clear'){
  if(s.age>1.8)Object.assign(s,start(s.round+(s.phase==='clear'?1:0),s.hearts))
  return
 }
 if(s.phase!=='play')return
 // A crest crosses a player only once. Jumping or moving behind it is safe.
 const period=5-s.round*.5
 const phase=s.age%period
 if(phase<1.05){s.hit=false;s.wave=-1}
 else{
  s.wave=(phase-1.05)*16/(period-1.05)
  if(!s.hit&&Math.abs(Math.hypot(x,z-boss[1])-s.wave)<.53){
   s.hit=true
   if(y<.48){
    s.hearts--
    s.notice='Lompati ombak angin saat sudah dekat!'
    s.until=s.age+1.45
    if(!s.hearts){s.phase='retry';s.wave=-1;return}
   }
  }
 }
 if(pad<0){s.held=-1;return}
 if(s.held===pad||y>.25)return
 s.held=pad
 if(pad!==seq[s.index]){
  s.phase='mistake';s.age=0;s.wave=-1;return
 }
 s.index++
 s.notice='Betul! Cari lingkaran berikutnya.'
 s.until=s.age+1
 if(s.index===seq.length){
  s.phase=s.round===rounds.length-1?'won':'clear'
  s.age=0;s.wave=-1
 }
}
