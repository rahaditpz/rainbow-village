// Physics owns vertical travel. Keep the GLB's limb, head and torso poses.
export function prepareJump(clip,duration){
 const root=clip.tracks.find(track=>track.name==='Penjaga_Cilik.position')
 if(root)root.values.fill(0)
 for(const track of clip.tracks)track.scale(duration/clip.duration)
 clip.duration=duration
}
export function jumpPose(time,speed,gravity){
 const duration=2*speed/gravity
 const remaining=Math.max(0,duration-time)
 const height=Math.max(0,time*(speed-.5*gravity*time))
 // Round the last 90 ms visually while retaining the physical hitbox.
 const k=Math.min(1,remaining/.09)
 return {height,visual:height*k*(2-k),landed:remaining===0}
}
