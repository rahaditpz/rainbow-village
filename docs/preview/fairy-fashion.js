import * as T from './three.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
const {sin,cos,PI}=Math,tau=2*PI,V=(...p)=>new T.Vector3(...p)
export const palettes=[
 ['#115075','#76f4c5','#ba77ee','#ffdb4b'],
 ['#ffca21','#85e5b5','#fff1df','#ffcf42']
]

// All the fabric, trim and embroidery share the animated Torso coordinate system.
export function fairyFashion(dress,compact=false){
 const root=new T.Group(),bins=new Map(),sparkles=[]
 const fabric=color=>new T.MeshStandardMaterial({color,roughness:.68,side:T.DoubleSide})
 const colors=palettes[+dress].map(fabric)
 const [cloth,mint,lining,glow]=colors
 const gold= fabric(0xffb431),ivory=fabric(0xffedb0),deep=fabric(0x99591e)
 gold.metalness=.27;gold.roughness=.32
 const lower=fabric(0xffffff)
 const sphere=new T.SphereGeometry(1,compact?7:16,compact?5:12)
 function part(m,g,p=V(),s=V(1,1,1),rz=0,ry=0){
  const mat=new T.Matrix4().compose(p,new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz,'YXZ')),s)
  const geometry=g.clone().applyMatrix4(mat)
  geometry.deleteAttribute('uv')
  if(!geometry.index)geometry.setIndex(Array.from({length:geometry.attributes.position.count},(_,i)=>i))
  if(!bins.has(m))bins.set(m,[])
  bins.get(m).push(geometry)
 }
 function oval(m,p,x,y,z,rz,ry){part(m,sphere,p,V(x,y,z),rz,ry)}
 function seam(m,r,n,fn){
  const path=new T.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>fn(i/n)))
  part(m,new T.TubeGeometry(path,compact?Math.ceil(n/2):n+2,r,compact?4:6,false))
 }
 function sheet(m,n,h,f){
  if(compact){n=Math.ceil(n/2);h=Math.ceil(h/2)}
  const p=[],idx=[]
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const k=p.length/3
   p.push(...f(i/n,j/h).toArray())
   if(i&&j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals()
  part(m,g)
 }
 function heart(p,size){
  const shape=new T.Shape()
  shape.moveTo(0,-1)
  shape.bezierCurveTo(-1.87,.25,-.64,1.51,0,.52)
  shape.bezierCurveTo(.64,1.51,1.87,.25,0,-1)
  const g=new T.ExtrudeGeometry(shape,{depth:.24,bevelSize:.095,bevelThickness:.07,bevelSegments:3})
  part(gold,g,p,V(size,size,size))
  part(glow,g,p.clone().add(V(0,0,size*.34)),V(size*.74,size*.74,size*.74))
 }
 function gleam(p,size){
  const shape=new T.Shape()
  for(let i=0;i<8;i++){
   const a=i*PI/4,r=i%2?.26:1
   shape[i?'lineTo':'moveTo'](r*cos(a),r*sin(a)*1.32)
  }
  const star=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0xfffee6,side:T.DoubleSide}))
  star.position.copy(p);star.userData.size=size
  root.add(star);sparkles.push(star)
 }
 const round=(a,r,y)=>V(sin(a)*r,y,.83*cos(a)*r)
 function tier(m,end,radius,n,depth,slope,offset,trim){
  const surface=(u,t)=>{
   const a=tau*u,phase=(a+offset)*n
   const tip=slope===0?1-Math.abs(sin(phase*.5)):(.5+.5*cos(phase))**slope
   const y=.042-t*(.042-end+depth*tip)
   const r=.192+(radius-.192)*t**.8+(slope ? .024 : n===8 ? .082 : .03)*tip*t
   return round(a,r,y)
  }
  sheet(m,160,10,surface)
  seam(trim,.006,160,u=>surface(u,1))
  return surface
 }
 if(!dress){
  tier(lining,-.377,.47,12,.054,1,0,ivory)
  tier(lining,-.247,.418,10,.055,1,0,ivory)
  const cloak=(u,v)=>{
   const a=(u*2-1)*(PI-.23-.53*v)
   const r=.218+.447*v**1.2+.018*v*cos(10*a)
   const y=.316-v*(.737+.084*cos(a)+.062*cos(6*PI*(u*2-1))**2)
   return V(sin(a)*r,y,-cos(a)*r*.94)
  }
  sheet(cloth,144,18,cloak)
  sheet(mint,144,2,(u,v)=>cloak(u,.964+v*.037).multiply(V(1.007,1,1.007)))
  seam(mint,.011,150,u=>cloak(u,1))
  for(const s of [0,1])seam(mint,.014,36,v=>cloak(s,v))
  const collar=(u,v)=>round(tau*u,.164+.185*v,.362-v*(.151+.038*cos(PI*10*u)**2))
  sheet(cloth,120,7,collar)
  seam(mint,.014,130,u=>collar(u,1))
  // Three fireflies with a dotted trail on the back.
  for(const [x,y,tilt] of [[-.322,-.29,-.46],[0,-.166,.24],[.322,-.29,.46]]){
   const r=.227+.452*((.316-y)/.84)**1.2
   const z=-Math.sqrt(r*r-x*x)*.94-.031
   const center=V(x,y,z)
   oval(glow,center,.038,.059,.032,tilt)
   oval(gold,V(x-.06*sin(tilt),y+.056,z-.017),.027,.027,.023)
   for(const s of [-1,1]){
    const a=s*.91+tilt
    const p=V(x-.056*sin(a),y+.025+.054*cos(a),z+.027*s*Math.sign(x))
    oval(ivory,p,.027,.067,.021,a)
   }
   gleam(V(x,y,z-.038),.026)
  }
  for(let i=0;i<19;i++){
   const t=i/18,x=-.265+.53*t,y=-.33+.09*sin(t*tau)
   const p=cloak(.5+x/2.8,(.316-y)/.84)
   oval(glow,p.add(V(0,0,-.023)),.009,.009,.012)
  }
  // Pendant lantern
  heart(V(0,.262,.293),.051)
  oval(deep,V(0,.181,.309),.019,.055,.02)
  oval(glow,V(0,.085,.319),.075,.092,.067)
  for(const s of [-1,1]){
   oval(gold,V(0,.085+s*.078,.32),.094,.028,.08)
   oval(gold,V(s*.071,.085,.34),.012,.088,.022)
  }
  oval(gold,V(0,.184,.32),.046,.034,.047)
  gleam(V(0,.082,.39),.042)
 }else{
  tier(mint,-.503,.579,16,.051,1,0,ivory)
  tier(lining,-.426,.586,14,.061,1,.15,gold)
  for(const j of [0,1]){
   const n=j?8:10
   const f=tier(j?cloth:lower,j?-.154:-.299,j?.508:.59,n,.167,0,j?0:PI/n,ivory)
   for(let k=0;k<n;k++){
    const u=(k-(j?0:.5))/n
    seam(gold,.005,16,v=>f(u+.5/n,.12+.88*v))
    for(let d=-1;d<=1;d++){
     const p=f(u+d*.016,d?.79:.88).multiply(V(1.013,1,1.013))
     oval(ivory,p,.011,.012,.012)
     if(!d&&k%2===0)gleam(p.multiply(V(1.02,1,1.02)),.027)
    }
   }
  }
  tier(mint,.012,.267,10,.047,.72,0,gold)
  heart(V(0,.211,.219),.083)
  seam(gold,.008,12,t=>V(0,.055+.114*t,.208))
  for(const s of [-1,1]){
   for(let j=0;j<2;j++)oval(gold,V(.039*s,.067+.044*j,.209),.012,.047,.009,-s*.96)
   const sash=(u,v)=>V(s*(.058+.325*v+(.1+.111*v)*(u-.5)),.02-.516*v+.058*v**6*Math.abs(2*u-1),-.271-.336*v-.019*sin(PI*u))
   sheet(mint,12,24,sash)
   for(const u of [0,1])seam(gold,.009,24,v=>sash(u,v))
   seam(gold,.009,16,u=>sash(u,1))
   oval(mint,V(s*.158,.033,-.325),.18,.11,.075,s*.22)
   oval(mint,V(s*.158,-.029,-.335),.17,.081,.071,-s*.29)
  }
  oval(mint,V(0,.019,-.398),.084,.092,.066)
 }
 for(const [m,parts] of bins)root.add(new T.Mesh(mergeGeometries(parts),m))
 function dye(i,color){
  colors[i].color.set(color)
  lower.color.copy(cloth.color).multiplyScalar(.76)
  glow.emissive.copy(glow.color)
 }
 dye(0,palettes[+dress][0])
 function update(t){
  glow.emissiveIntensity=.73+.36*sin(3*t)
  sparkles.forEach((o,i)=>{
   const a=sin(t*3+i*4.2)
   o.rotation.z=t*.54
   o.scale.setScalar(o.userData.size*(.57+.48*a))
  })
 }
 return {root,dye,update}
}
