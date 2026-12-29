(()=>{
const names=['Merah','Kuning','Biru','Putih','Hitam','Oranye','Hijau','Ungu']
const paints=[[245,52,76],[255,219,37],[46,110,244],[255,255,255],[43,36,58],[255,135,30],[61,184,86],[151,65,205]]
const vectors=[[1,0,0],[0,1,0],[0,0,1],[0,0,0],[0,0,0],[.5,.5,0],[0,.5,.5],[.5,0,.5]]
function mix(seq){
let v=[0,0,0],w=0,k=0
for(let i of seq){if(i==3)w++;if(i==4)k++;vectors[i].forEach((x,j)=>v[j]+=x)}
let order=[0,1,2].sort((a,b)=>v[b]-v[a]),[a,b,c]=order
let base=paints[a],pair=paints[a+b===1?5:a+b===3?6:7]
return base.map((x,j)=>Math.round((x*(v[a]-v[b])+pair[j]*2*(v[b]-v[c])+[139,87,58][j]*3*v[c]+w*255+k*paints[4][j])/seq.length))
}
globalThis.villagePaint={names,paints,mix}
})()
