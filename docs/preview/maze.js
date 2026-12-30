// Cell centres are four metres apart. Keep the puzzle and collision map together.
export const grid=[
 '#########',
 '#M..H...#',
 '#.##.##.#',
 '#...#..F#',
 '###.#.#.#',
 '#L....#.#',
 '#.##.##.#',
 '#...S...#',
 '#########'
]
// Negative values allow Mimi's speech to finish before the first light.
export function cueIndex(elapsed){
 return elapsed>=0&&elapsed<3000?Math.floor(elapsed/1000):-1
}
const cell=(i,j)=>[(j-4)*4,(i-4)*4]
export const walls=[]
const sites={}
grid.forEach((row,i)=>[...row].forEach((tile,j)=>{
 if(tile==='#')walls.push(cell(i,j))
 else if(tile!=='.')sites[tile]=cell(i,j)
}))
export const start=sites.S,targets=[sites.L,sites.F,sites.M,sites.H]
const dist=(x,z,[u,v])=>Math.hypot(x-u,z-v)
export function move(x,z,a,b){
 const free=(p,q)=>!walls.some(([u,v])=>Math.abs(u-p)<2.43&&Math.abs(v-q)<2.43)
 if(free(a,z))x=a
 if(free(x,b))z=b
 return [x,z]
}
export function nearby(x,z){
 return targets.findIndex(p=>dist(x,z,p)<2.35)
}
export function light(step,x,z){
 const i=nearby(x,z)
 return i===step&&step<targets.length?step+1:step
}
// Hint points to the next open corridor, never through a hedge.
export function hint(x,z,step){
 const [a,b]=targets[step]
 const queue=[[a,b]],seen=new Set([a+','+b])
 const u=Math.round(x/4)*4,v=Math.round(z/4)*4
 for(const [p,q] of queue){
  if(p===u&&q===v)return [a,b]
  for(const [i,j] of [[p+4,q],[p-4,q],[p,q+4],[p,q-4]]){
   const k=i+','+j
   if(grid[j/4+4]?.[i/4+4]==='#'||seen.has(k))continue
   if(i===u&&j===v)return [p,q]
   queue.push([i,j]);seen.add(k)
  }
 }
 return [a,b]
}
