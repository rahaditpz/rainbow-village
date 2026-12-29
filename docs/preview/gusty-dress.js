import * as T from './three.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
const {sin,cos,PI}=Math
const V=(...a)=>new T.Vector3(...a)

// All dimensions are local to the animated torso. Bake static details by fabric.
export function autumn(group,mat,bind){
 const gold=mat('edge'),cream=mat('#fff2cf'),orange=mat('cloth'),ink=mat('#59202c')
 function shade(k){
  const m=orange.clone();bind(m,'cloth',k);return m
 }
 const rust=shade(.38),amber=shade(.77)
 const ball=new T.SphereGeometry(1,14,10)
 function add(g,m){
  const o=new T.Mesh(g,m);group.add(o);return o
 }
 function bead(m,x,y,z,a,b,c,turn=0){
  const o=add(ball,m);o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=turn
 }
 function line(m,points,r=.005){
  add(new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length+4,r,6,false),m)
 }
 function sample(f,n=24){return Array.from({length:n+1},(_,i)=>f(i/n))}
 function panel(m,n,h,f){
  const p=[],idx=[]
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const k=p.length/3
   p.push(...f(i/n,j/h).toArray())
   if(i&&j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals()
  add(g,m)
 }
 // Cream flounces between offset, scalloped leaf panels.
 for(let j=0;j<3;j++){
  const bottom=[-.53,-.342,-.149][j]
  const radius=y=>.19+(.409+j*.089)*Math.pow(Math.max(0,(.06-y)/.59),.75)
  const hem=(u,v)=>{
   const a=u*2*PI,y=.048+(bottom-.048)*v+v*(.013*cos(30*a)+.013*sin(5*a+j))
   const r=radius(y)+v*(.011*sin(30*a)-.009)
   return V(r*sin(a),y,.83*r*cos(a))
  }
  panel(cream,180,4,(u,v)=>hem(u,.55+.45*v))
  const leaf=(u,v)=>{
   const a=u*2*PI,phase=a*7+j*2.35
   const tip=Math.pow(.5+.5*cos(phase),2.5)
   const y=.06+v*(bottom+.047+.014*sin(phase)-.063*tip)
   const r=radius(y)+.018*v+.013*v*tip
   const angle=a+.35*(v-1)
   return V(r*sin(angle),y,r*.84*cos(angle))
  }
  panel([amber,orange,rust][j],140,10,leaf)
  line(gold,sample(u=>leaf(u,1),140),.007)
  for(let n=0;n<7;n++)line(gold,sample(v=>leaf((n-j*2.35/(2*PI))/7,.44+.56*v),9),.003)
 }
 // Two flared mantle panels with gilt piping, rolled ivory tips and leaf embroidery.
 for(const side of [-1,1]){
  const cape=(u,v)=>{
   const w=.281+.54*v-.036*sin(v*2*PI)
   const a=u*1.74+.10*v
   return V(side*w*sin(a),.32-v*(.95+.092*sin(PI*u)+.05*sin(2*PI*u)),
    -.048-(.22+.52*v)*cos(a)-.028*v*cos(u*5*PI))
  }
  panel(rust,40,18,(u,v)=>cape(u,v*.87))
  for(const u of [0,1])line(gold,sample(v=>cape(u,v)),.012)
  panel(cream,40,5,(u,v)=>cape(u,.87+.14*v))
  line(gold,sample(u=>cape(u,.87),40),.008)
  line(gold,sample(u=>cape(u,.52+.27*u),40),.006)
  for(const [u,v] of [[.18,.61],[.44,.72],[.73,.76]]){
   const p=cape(u,v)
   for(let j=-1;j<=1;j++)bead(gold,p.x+side*(.01+j*.022),p.y,p.z-.018,.018,j?.043:.065,.018,side*(.55-j*.68))
  }
  // A curved vine embroidered on the back of the mantle.
  line(gold,sample(t=>{
   const a=2*PI*t,r=.15*(1-.91*t)
   const p=cape(.265+r*cos(a),.39+r*sin(a))
   return p.add(V(.007*side,0,-.008))
  },36),.008)
  line(gold,sample(t=>cape(.415-.38*t,.39-.31*t).add(V(.006*side,0,-.006))),.007)
  const roll=sample(t=>{
   const a=PI*(1.45-2.34*t),r=.18*(1-.85*t)
   return V(side*(.718+r*cos(a)),-.559+r*sin(a),.153+.067*t)
  },44)
  line(cream,roll,.061)
  const curl=sample(t=>{
   const a=PI*(1.46-2.17*t),r=.137*(1-.86*t)
   return V(side*(.604+r*cos(a)),-.516+r*sin(a),-.492-.062*t)
  },40)
  line(cream,curl,.046)
  line(gold,curl.map(p=>p.clone().add(V(0,0,-.046))),.004)
  line(gold,roll.map(p=>p.clone().add(V(0,0,.061))),.004)
  line(gold,sample(t=>V(side*(.026+.135*t),.066+.192*t,.208-.082*t*t)),.008)
  bead(gold,side*.207,.255,.145,.065,.027,.034,side*.55)
 }
 // Bodice and waist band.
 panel(rust,40,6,(u,v)=>{
  const a=u*2*PI
  return V((.191+.031*v)*sin(a),.05+.223*v,(.158+.028*v)*cos(a))
 })
 panel(gold,48,3,(u,v)=>V(.226*sin(u*PI*2),.009+.06*v,.19*cos(u*PI*2)))
 for(const s of [-1,1])line(gold,sample(t=>{
  const a=PI*(.6+2.15*t),r=.062*(1-.86*t)
  return V(s*(.158+r*cos(a)),.035+r*sin(a),.218-.012*t)
 }),.009)
 // Squirrel clasp.
 bead(gold,0,.05,.236,.126,.105,.041)
 for(const s of [-1,1]){
  bead(amber,s*.083,.12,.269,.036,.046,.023,-s*.45)
  bead(cream,s*.082,.12,.288,.018,.024,.011)
 }
 bead(orange,0,.055,.268,.105,.089,.046)
 for(const s of [-1,1]){
  bead(cream,s*.037,.026,.301,.055,.042,.019,s*.38)
  line(ink,sample(t=>V(s*(.028+t*.039),.052+.014*sin(t*PI),.322),7),.005)
  line(ink,sample(t=>V(s*.032*t,.021-.013*sin(t*PI),.324),7),.003)
 }
 bead(ink,0,.032,.323,.014,.009,.01)
 const bins=new Map()
 for(const o of group.children){
  o.updateMatrix()
  const g=o.geometry.clone().applyMatrix4(o.matrix)
  g.deleteAttribute('uv')
  if(!bins.has(o.material))bins.set(o.material,[])
  bins.get(o.material).push(g)
 }
 group.clear()
 for(const [m,parts] of bins)add(mergeGeometries(parts),m)
}
