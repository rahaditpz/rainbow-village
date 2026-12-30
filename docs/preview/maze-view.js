import * as T from './three.js'
import {walls,targets} from './maze.js'
const {sin,cos}=Math
export function garden({add,tree,mushroom,home,mist,ball,leaf,box,pole,rand}){
 add(box,0x67638a,0,-.5,0,60,1,60)
 for(let i=0;i<1600;i++){
  const x=rand()*28-14,z=rand()*28-14
  add(leaf,i%2?0x817d9c:0x726f99,x,.003,z,rand()*.47+.17,.019,rand()*.28+.12)
 }
 for(const [x,z] of walls){
  add(box,0x16556b,x,.87,z,4,1.85,4)
  for(let j=0;j<6;j++)for(const s of [-1,1]){
   const d=j*.67-1.68
   for(const [a,b] of [[x+d,z+s*1.91],[x+s*1.91,z+d]]){
    if(walls.some(([u,v])=>(u!==x||v!==z)&&Math.abs(a-u)<2.18&&Math.abs(b-v)<2.18))continue
    add(leaf,rand()<.5?0x287783:0x216983,a,1.55,b,.53,.48+rand()*.22,.51)
    add(leaf,0x164860,a,.27,b,.58,.41,.51)
    for(let k=0;k<3;k++)add(leaf,k===0?0x48ae96:0x329996,a+rand()*.52-.26,1.9+rand()*.22,b+rand()*.52-.26,.17,.26,.13,rand(),0,rand()*2-1)
    if(rand()<.14){
     for(let k=0;k<5;k++)add(leaf,0xff9de5,a+.126*cos(k*1.257),2.19,b+.126*sin(k*1.257),.107,.14,.107)
     add(ball,0xffdb83,a,2.29,b,.087)
    }
   }
  }
  add(box,0x237480,x,1.75,z,3.73,.4,3.73)
 }
 for(const s of [-1,1])for(let j=-2;j<=2;j++){
  tree(s*21,j*9,1.15);tree(j*9,s*21,1.23)
  if(j%2)home(s*18,3.8,j*9)
 }
 for(const [x,z] of targets.slice(0,3)){
  add(pole,0x474570,x,.11,z,1.23,.32,1.23)
  add(pole,0xab97d4,x,.32,z,1.03,.17,1.03)
  for(const s of [-1,1])mushroom(x+s*1.1,z+.35,.44)
 }
 const [x,z]=targets[3]
 tree(x,z-9,.94,true)
 home(x,1.88,z-4)
 for(const s of [-1,1]){
  mushroom(x+1.43*s,z,.68)
  mist(0xfb86ff,.65,x+s,1.28,z,3.7,3.7)
 }
}
export function fairy(i){
 const root=new T.Group(),wings=[],hair=[0xb969e4,0x51cba2,0xee788c][i],cloth=[0xffb643,0xfb91cf,0x9fe664][i]
 const skin=0xffd5aa,shape=new T.SphereGeometry(1,12,8)
 function oval(c,x,y,z,w,h,d,r=0){
  const m=new T.Mesh(shape,new T.MeshStandardMaterial({color:c}))
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=r;root.add(m);return m
 }
 oval(skin,0,.26,.025,.265,.258,.23)
 oval(hair,0,.31,-.061,.29,.285,.25)
 oval(hair,.075,.47,.15,.213,.087,.093,-.35)
 oval(hair,-.147,.433,.14,.142,.083,.082,.6)
 oval(hair,0,.587,-.1,.151,.15,.155)
 oval(cloth,0,.53,.068,.059,.05,.06)
 oval(cloth,0,-.095,0,.153,.185,.111)
 for(const s of [-1,1]){
  oval(0x40234e,s*.108,.255,.234,.035,.053,.026)
  oval(0xffffff,s*.108-.011,.271,.26,.012,.014,.01)
  oval(0xff8892,s*.166,.197,.203,.043,.024,.02)
  oval(skin,s*.171,-.05,0,.045,.141,.046,s*.92)
  oval(skin,s*.077,-.31,0,.046,.143,.049,s*.24)
  oval(cloth,s*.072,-.204,0,.117,.146,.113,s*.53)
  for(const k of [-1,1]){
   const w=oval(k>0?0x9efbff:0xffa8ef,s*.32,k>0?.105:-.16,-.108,.129,k>0?.305:.216,.046,-s*k*.91)
   w.material.transparent=true;w.material.opacity=.82;w.material.emissive.setHex(0x544769)
   wings.push(w)
  }
 }
 oval(0xbb3f65,0,.17,.239,.038,.016,.014)
 root.flutter=t=>wings.forEach(w=>w.position.z=-.17+.124*sin(t*15+i))
 return root
}
