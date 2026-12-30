import * as T from './three.js'
import {piece} from './blaze.js'
import {squirrel} from './squirrel.js'
import {coverX,waveZ} from './gale.js'
const {sin,cos,PI}=Math
export function millArena(){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,7,-7,.1,100)
 scene.background=new T.Color(0xb9a2dd)
 scene.fog=new T.Fog(0xb9a2dd,33,57)
 const sun=new T.DirectionalLight(0xffebc6,2.25)
 sun.position.set(-6,13,9)
 scene.add(sun,new T.HemisphereLight(0xffedff,0xffd4eb,1.93))
 camera.position.set(0,16,19);camera.lookAt(0,1,.5)
 const box=new T.BoxGeometry(2,2,2),wood=0x7a4059,cream=0xffefbd,gold=0xffb943
 const cube=(p,c,x,y,z,w,h,d)=>piece(p,c,x,y,z,w,h,d,box)
 const cylinder=(p,c,x,y,z,r,h)=>piece(p,c,x,y,z,r,h,r,new T.CylinderGeometry(1,1,1,32))
 // Windmill balcony and the valley below
 for(let i=0;i<22;i++){
  const x=(i%2?1:-1)*(12+(i*13%17)),z=-16+i%11*2
  piece(scene,i%2?0x725198:0x9567ab,x,-9,z,3,18+i%6*3,4,new T.ConeGeometry(1,1,10))
  piece(scene,0xffedf9,x,-3+(i%4),z,4.3,1.5,3)
 }
 for(let j=-8;j<=8;j++){
  cube(scene,j%2?0xb96855:0xc57b5c,j,0,0,.49,.1,6.35)
  for(const s of [-1,1])cylinder(scene,wood,j,.111,6*s,.07,.024)
 }
 for(const s of [-1,1]){
  cube(scene,gold,8.52*s,.15,0,.11,.11,6.4)
  cube(scene,wood,0,.06,6.4*s,8.74,.22,.17)
  for(let i=-3;i<=3;i++){
   cylinder(scene,wood,s*8.54,.51,i*2,.158,1.14)
   piece(scene,gold,s*8.54,1.16,i*2,.2)
  }
  cube(scene,cream,s*8.54,.84,0,.075,.076,6.25)
  for(let i=0;i<5;i++){
   const x=s*(7+i*.65),z=-6.2-i*.37
   cylinder(scene,0x59855e,x,1,z,.07,3.5)
   piece(scene,0xffac27,x,2.5+i%2*.7,z,.64,.65,.28)
   piece(scene,wood,x,2.55+i%2*.7,z+.23,.37,.36,.19)
  }
 }
 const blades=new T.Group();scene.add(blades);blades.position.set(0,3.4,-6.2)
 cylinder(scene,cream,0,1,-9,2.7,10)
 for(let i=0;i<6;i++){
  const g=new T.Group();blades.add(g);g.rotation.z=PI*i/3
  cube(g,wood,0,2.8,0,.12,2.85,.12)
  cube(g,0xffdaa3,.55,3.6,0,.5,1.8,.09)
  for(let j=0;j<4;j++)cube(g,0xae5761,.55,2.3+j*.88,.11,.56,.044,.05)
 }
 piece(blades,gold,0,0,.3,.58)
 const hay=new T.Group();scene.add(hay)
 for(const x of [-4,4]){
  cube(hay,0xe29037,x,.72,.3,1.69,.63,.58)
  for(let j=-3;j<=3;j++)piece(hay,0xffc24b,x+.46*j,1.3,.3,.36,.24,.58)
  for(const d of [-1,1])cube(hay,wood,x+.94*d,.79,.3,.1,.71,.61)
 }
 const zone=cube(scene,0x51f987,0,.126,3.22,1.95,.018,2.1)
 zone.material.emissive.setHex(0x067741)
 const arrows=[]
 for(let i=0;i<3;i++){
  const arrow=new T.Group();scene.add(arrow);arrows.push(arrow)
  for(const s of [-1,1])cube(arrow,cream,s*.23,0,0,.34,.03,.092).rotation.y=s*.59
 }
 const blast=new T.Group();scene.add(blast)
 for(let i=-10;i<=10;i++){
  const o=piece(blast,i%2?0xfff5db:0xbeefff,i*.76,.45+.22*cos(i),.4*sin(i),.052,.05,1.4+.54*cos(i))
  o.material.emissive.setHex(0x485255)
 }
 const surge=new T.Group();scene.add(surge)
 for(let i=-16;i<=16;i++){
  const o=piece(surge,0x86ecff,i*.49,.36,.09*sin(i),.41,.26+.12*cos(i),.21)
  o.material.emissive.setHex(0x1979de)
 }
 cube(surge,cream,0,.26,.08,8.3,.07,.1)
 const gust=squirrel(),storm=new T.Group()
 scene.add(storm);storm.add(gust);gust.scale.setScalar(1.22)
 const hoops=[]
 for(let i=0;i<5;i++){
  const hoop=piece(storm,i%2?0xffca47:0xff853c,0,.55*i,0,1,1,1,new T.TorusGeometry(1.35+.19*i,.085,8,52))
  hoop.material.emissive.setHex(0x942100);hoops.push(hoop)
 }
 const leaves=Array.from({length:25},(_,i)=>piece(scene,i%2?0xffbe39:0xfff1be,0,0,0,.19,.048,.09))
 const shadow=cylinder(scene,0x462047,0,.16,0,.56,.02)
 shadow.material.transparent=true;shadow.material.opacity=.42
 const rope=cube(scene,0xff902d,0,0,0,.12,.07,1)
 const target=cylinder(scene,0x66fcac,0,.144,-3,2.5,.028)
 target.material.emissive.setHex(0x0c6949)
 let elapsed=0
 function draw(s,hero,aspect,dt){
  elapsed+=dt
  const half=Math.max(7.35,10.6/aspect)
  camera.top=half;camera.bottom=-half;camera.left=-half*aspect;camera.right=-camera.left;camera.updateProjectionMatrix()
  blades.rotation.z+=dt*(s.win?.16:1.1)
  const hide=s.phase===0
  hay.visible=zone.visible=hide;zone.position.x=coverX(s)
  const ready=s.phase===2&&s.time>=2.5
  target.visible=ready&&!s.win
  arrows.forEach((o,i)=>{
   o.visible=hide||target.visible
   o.position.set(hide?zone.position.x:0,.19,(hide?2:-3.4)+i*.64+.16*sin(elapsed*5))
   o.rotation.y=hide?0:PI
  })
  blast.visible=hide&&s.time>4.9
  if(blast.visible){
   blast.position.z=-5+(s.time-4.9)*9
   for(const o of blast.children)o.visible=blast.position.z<-.7||Math.abs(o.position.x-zone.position.x)>1.95
  }
  surge.visible=s.phase===1
  surge.position.z=waveZ(s)
  surge.scale.y=s.time<1.1?.5:1
  const freed=Math.min(1,s.win/1.5)
  storm.position.set(0,(ready?.32:1.25)+.16*sin(4*elapsed),-3)
  gust.wave(elapsed)
  gust.position.set(s.x*freed,1.9*sin(PI*freed),Math.max(0,s.z+1.8)*freed)
  hoops.forEach((o,i)=>{
   o.visible=i<5-s.phase&&!freed
   o.rotation.set(PI*.5+.22*sin(elapsed*4+i),.22*cos(i+elapsed*3),elapsed*3)
  })
  leaves.forEach((o,i)=>{
   const t=elapsed*(s.phase===0&&s.time>4.7?1.3:.45)+i*.417
   o.position.set(7*sin(i*13+t),.45+(i%7)*.48,12*(t%1)-6)
   o.rotation.set(i+t,t*4,i)
  })
  const lift=s.lift?1.3*sin(PI*s.lift/.86):0
  hero.position.set(s.x,.16+lift,s.z)
  shadow.position.set(s.x,.17,s.z)
  hero.visible=s.flash<=0||Math.floor(s.flash*11)%2===0
  rope.visible=!!s.win
  if(s.win){
   const end=gust.getWorldPosition(new T.Vector3());end.y+=1
   const from=hero.position.clone();from.y+=1
   rope.position.lerpVectors(from,end,.5);rope.scale.z=from.distanceTo(end)/2;rope.lookAt(end)
  }
 }
 return {scene,camera,draw}
}
