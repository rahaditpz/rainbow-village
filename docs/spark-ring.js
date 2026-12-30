import {ending,ease} from './spark-scenes.js'
import * as T from './three.js'
import {spark,whirlwind} from './spark.js?v=move2'
import {boss,pads,flash} from './spark-fight.js?v=move2'
const {cos,sin,PI,min,max}=Math
export function garden({add,tree,mushroom,mist,ball,leaf,box,pole,rand}){
 add(pole,0x203158,0,-2.1,0,48,1.1,48)
 add(pole,0x665371,0,-.87,0,10.54,1.72,10.54)
 add(pole,0x998098,0,-.13,0,10.18,.26,10.18)
 for(let j=0;j<56;j++){
  const a=j*PI/28
  add(box,j%2?0x655780:0x796590,10*sin(a),.31,10*cos(a),1.08,.7,.71,0,a)
  add(box,0xa398b4,10*sin(a),.67,10*cos(a),1.06,.1,.79,0,a)
  if(j%7===0&&j!==0){
   const x=10*sin(a),z=10*cos(a)
   add(pole,0x61527c,x,.86,z,.64,1.76,.64)
   add(pole,0xb59485,x,1.65,z,.77,.18,.77)
   add(pole,0xffce64,x,2.09,z,.45,.81,.45,0,0,0,true)
   for(let k=0;k<6;k++){
    const b=k*PI/3
    add(pole,0x654359,x+.43*sin(b),2.09,z+.43*cos(b),.061,.86,.061)
    add(ball,0x814d81,x+.36*sin(b),2.59,z+.36*cos(b),.29,.15,.48,-.43,b)
   }
   add(ball,0xffbd42,x,2.93,z,.16,.29,.16)
   mist(0xffb435,.42,x,2.17,z,3.4,3.4)
  }
  if(j%3===0)tree(24*sin(a),24*cos(a),1.03+rand()*.5)
  for(let i=0;i<3;i++){
   const r=15+rand()*5,b=a+.042*i
   add(ball,i%2?0x324162:0x303965,r*sin(b),.33,r*cos(b),3,1.4+rand()*3.6,2.48)
   add(ball,i%2?0x245369:0x206378,r*sin(b),2.32,r*cos(b),2.84,1.3,2.2)
  }
  for(let i=0;i<4;i++){
   const r=11+rand()*3,b=a+.07*i
   add(ball,0x27546b,r*sin(b),-.31,r*cos(b),1.4,1.09,1.42)
   if(i===1&&j%2===0)mushroom(r*sin(b),r*cos(b),.72+rand()*.75)
   if(i===2)add(leaf,0xd489ed,r*sin(b),.91,r*cos(b),.34,.45,.39,0,0,0,true)
  }
 }
 tree(0,-15,2.75)
 for(let j=-3;j<=3;j++){
  for(let k=0;k<18;k++){
   const u=k/17
   add(ball,j%2?0x45344a:0x584257,j*(1+2.25*u),6.7*(1-u)**3,-14+2.64*u,1.4-u*.69,1.8-u,1.64-.44*u)
  }
 }
 for(let j=0;j<24;j++){
  const a=j*PI/12
  add(box,0xe6ba7c,8.52*sin(a),.029,8.52*cos(a),.29,.025,.29,0,a+PI/4)
 }
}
export function arena(scene){
 const bird=spark(true),storm=whirlwind()
 scene.add(bird.root,storm.root)
 const circle=(x,z,r,w,c)=>{
  const m=new T.Mesh(new T.RingGeometry(r-w,r,96),new T.MeshBasicMaterial({side:T.DoubleSide,color:c,transparent:true,depthWrite:false}))
  m.rotation.x=-PI/2;m.position.set(x,.044,z);scene.add(m);return m
 }
 for(const r of [2.96,3.08,8.1,8.18,8.88,9])circle(0,0,r,.045,0xdab384)
 const stations=pads.map(([x,z])=>[circle(x,z,1.35,.105,0xffb144),circle(x,z,1.23,1.23,0xffba49)])
 const wave=circle(...boss,1,.12,0x93ffff)
 const crest=circle(...boss,1,.033,0xf4fcff)
 const light=new T.PointLight(0xffce54,0,13)
 scene.add(light)
 const burst=new T.InstancedMesh(new T.OctahedronGeometry(.08),new T.MeshBasicMaterial(),68)
 const shard=new T.Object3D()
 for(let i=0;i<burst.count;i++)burst.setColorAt(i,new T.Color(i%2?0xffde59:0xfff5c9))
 burst.frustumCulled=false
 scene.add(burst)
 let last
 return (s,t,x,z)=>{
  const won=s.phase==='won',glow=flash(s)
  const free=won&&s.age>=1.15
  if(last!==free){bird.setTrapped(!free);last=free}
  const shot=won?ending(s.age):null
  const flight=shot?.flight||0
  bird.root.position.set((x+1.45)*flight,2.55-flight*1.18+sin(PI*flight)*.53,boss[1]*(1-flight)+z*flight)
  bird.root.scale.setScalar(1.14-.61*flight)
  bird.root.rotation.y=(1-flight)*Math.atan2(x,z-boss[1])
  storm.root.position.set(0,2.52,boss[1])
  storm.root.scale.setScalar(max(.001,(1.22-.14*s.round)*(1-(won?ease(s.age,.12,1.23):0))))
  storm.root.visible=!free
  if(storm.root.visible)storm.update(t)
  bird.update(t)
  burst.visible=won&&s.age>.8&&s.age<7.8
  if(burst.visible){
   const spiral=s.age>3.6
   const k=spiral?ease(s.age,3.6,7.8):ease(s.age,.8,3.6)
   shard.scale.setScalar(sin(k*PI)*1.45)
   for(let i=0;i<burst.count;i++){
    const a=i*2.399+t*2.8,r=spiral?.76+.055*(i%9):(1+i%9)*k
    if(spiral)shard.position.set(x+r*sin(a),.08+2.48*((i/68+k*1.3)%1),z+r*cos(a))
    else shard.position.set(r*sin(a),2.5+sin(i*71)*k*3+2*sin(k*PI),boss[1]+r*cos(a))
    shard.updateMatrix()
    burst.setMatrixAt(i,shard.matrix)
   }
   burst.instanceMatrix.needsUpdate=true
  }
  const active=s.phase==='play'
  light.position.copy(bird.root.position)
  light.intensity=won?14:glow>=0?32:active&&s.wave<0?14+9*sin(t*14):3
  stations.forEach(([edge,fill],i)=>{
   const lit=won||i===glow||active&&i===s.held&&s.index>0
   edge.material.color.setHex(lit?0xffffaa:0xffae54)
   fill.material.opacity=lit?.76:.16
  })
  for(const m of [wave,crest]){
   m.visible=active
   const r=s.wave<0?1.83:s.wave
   m.scale.setScalar(r)
   m.position.y=m===crest?.19:.12
   m.material.opacity=s.wave<0?.54+.44*sin(t*13):m===crest?1:.41
  }
  return won?[true,true,true]:pads.map((_,i)=>i===glow||active&&i===s.held&&s.index>0)
 }
}
