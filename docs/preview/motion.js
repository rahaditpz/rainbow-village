// Shared by the village and the forest. Units are metres and seconds.
export const launchSpeed=10
export const footSpeed=fast=>fast?9:4.5
export const fallSpeed=(vy,dt)=>Math.max(-39,vy-24*dt)
export const childRange=4.85
export const childFocus=1.07
export const tilt=value=>Math.max(-1.21,Math.min(1.32,value))
export function nextZoom(value){return value===1?1.65:value===1.65?.74:1}

// Keep the arm length fixed even when the camera touches the ground.
export function orbit(camera,target,range,yaw,pitch,floor){
 const {sin,cos,max,min,asin}=Math
 let elevation=pitch
 for(let j=0;j<4;j++){
  const bx=target.x+sin(yaw)*cos(elevation)*range,bz=target.z+cos(yaw)*cos(elevation)*range
  const limit=asin(max(-1,min(.975,(floor(bx,bz)+.26-target.y)/range)))
  elevation=max(elevation,limit)
 }
 camera.position.set(target.x+range*sin(yaw)*cos(elevation),target.y+range*sin(elevation),target.z+range*cos(yaw)*cos(elevation))
 camera.rotation.set(-pitch,yaw,0,'YXZ')
}
