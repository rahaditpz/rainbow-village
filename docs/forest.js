import * as T from './three.js'
const {sin,cos,PI,abs,min,max}=Math,tau=PI*2
export const pathX=z=>z>10?-3*(1-cos(min(1,(z-10)/10)*PI))/2:z>2?0:3*sin((2-z)*.255)
export const height=z=>abs(z-6)<4?.74*cos((z-6)*PI/8):0
export function walk(x,z,nx,nz){
 nz=max(-22,min(21,nz))
 nx=max(-5.9,min(5.9,nx))
 if(abs(nz-6)<3.65){
  if(abs(nx)>1.46&&abs(z-6)>=3.65)nz=z
  else nx=max(-1.46,min(1.46,nx))
 }
 return [nx,nz]
}
export const trail=[15,10,6,1,-4,-9,-14,-19].map(z=>[pathX(z),z])
export const lanterns=['Daun','Bunga','Bulan']
export function lanternFace(index){
  const paper=document.createElement('canvas');paper.width=paper.height=128
  const ink=paper.getContext('2d')
  ink.fillStyle='#fff6c7';ink.fillRect(0,0,128,128);ink.fillStyle='#5c3355'
  function dot(a,b,r){ink.beginPath();ink.arc(a,b,r,0,tau);ink.fill()}
  if(index===0){
   ink.beginPath();ink.moveTo(29,96);ink.quadraticCurveTo(5,40,98,21);ink.quadraticCurveTo(102,106,29,96);ink.fill()
   ink.strokeStyle='#fff6c7';ink.lineWidth=5;ink.beginPath();ink.moveTo(24,105);ink.lineTo(77,48);ink.stroke()
  }else if(index===2){
   dot(62,64,42);ink.fillStyle='#fff6c7';dot(83,49,36)
  }else{
   for(let j=0;j<5;j++)dot(64+sin(j*tau/5)*28,64-cos(j*tau/5)*28,18)
   ink.fillStyle='#fff6c7';dot(64,64,9)
  }
  return paper
}
export function buildForest(scene,maze){
 let seed=42
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const V=(...p)=>new T.Vector3(...p)
 const bin=new Map(),dummy=new T.Object3D(),up=V(0,1,0)
 const ball=maze?.lit?new T.SphereGeometry(1,6,4):new T.SphereGeometry(1,8,5),leaf=new T.SphereGeometry(1,5,3),pole=new T.CylinderGeometry(1,1,1,8),box=new T.BoxGeometry(),cap=new T.SphereGeometry(1,12,5,0,tau,0,PI/2)
 const distant=maze?.lit?new T.IcosahedronGeometry(1,0):null
 const matte=new T.MeshLambertMaterial(),lit=new T.MeshBasicMaterial()
 function add(g,c,x,y,z,a,b=a,d=a,rx=0,ry=0,rz=0,light=false){
  if(distant&&g===ball&&Math.hypot(x,z)>14.1)g=distant
  dummy.position.set(x,y,z);dummy.scale.set(a,b,d)
  if(rx?.isQuaternion)dummy.quaternion.copy(rx)
  else dummy.rotation.set(rx,ry,rz,'YXZ')
  dummy.updateMatrix()
  const key=g.id+':'+light+(g===leaf||g===ball?':'+Math.floor(z/14):'')
  if(!bin.has(key))bin.set(key,{g,light,list:[]})
  bin.get(key).list.push([dummy.matrix.clone(),new T.Color(c)])
 }
 function rod(c,p,q,r){
  const v=q.clone().sub(p),m=p.clone().lerp(q,.5)
  add(pole,c,m.x,m.y,m.z,r,v.length()+.02,r,new T.Quaternion().setFromUnitVectors(up,v.normalize()))
 }
 function bulb(c,x,y,z,r){add(ball,c,x,y,z,r,r,r,0,0,0,true)}
 const haze=document.createElement('canvas');haze.width=haze.height=96
 const ctx=haze.getContext('2d'),gr=ctx.createRadialGradient(48,48,0,48,48,48)
 for(const [t,a] of [[0,1],[.24,.51],[.57,.15],[1,0]])gr.addColorStop(t,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=gr;ctx.fillRect(0,0,96,96)
 const radial=new T.CanvasTexture(haze)
 function mist(color,opacity,x,y,z,w,h,bright=true){
  const m=new T.Sprite(new T.SpriteMaterial({map:radial,color,opacity,depthWrite:false,blending:bright?T.AdditiveBlending:T.NormalBlending}))
  scene.add(m);m.position.set(x,y,z);m.scale.set(w,h,1);return m
 }
 scene.fog=new T.FogExp2(0x7267b3,.027)
 scene.add(new T.HemisphereLight(0xd5e8ff,0xbc8adf,1.55))
 const sun=new T.DirectionalLight(0xffe1ca,1.74);sun.position.set(-6,11,4);scene.add(sun)
 const rim=new T.DirectionalLight(0x8eefff,1.9);rim.position.set(4,5,-9);scene.add(rim)
 const sky=new T.Mesh(new T.SphereGeometry(95,40,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 d;void main(){
   vec3 n=normalize(d); vec3 col=mix(vec3(.68,.49,.84),vec3(.065,.095,.29),smoothstep(-.07,.44,n.y));
   vec2 p=(n.xy-vec2(.28,.197))*30.;
   if(n.z<0.){col+=vec3(.38,.44,.7)*exp(-length(p)*.77);
   if(length(p)<1.&&length(p-vec2(.43,.33))>.89)col=vec3(1.,.98,.87);}
   gl_FragColor=vec4(col,1.);}`
 }))
 sky.renderOrder=-1;scene.add(sky)
 const stars=[]
 for(let i=0;i<1350;i++)stars.push(...V(rand()-.5,rand()*.6,rand()-.5).normalize().multiplyScalar(84).toArray())
 sky.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stars,3)),new T.PointsMaterial({color:0xffecff,size:.13,fog:false})))
 if(!maze){
 // Uneven stone trail and low plants on the banks
 for(const z of [-17,29])add(box,0x236465,0,-.5,z,64,1,39)
 for(let z=-23;z<25;z+=.43){
  if(abs(z-6)<3.52)continue
  const x=pathX(z)
  add(ball,0x987c89,x,.004,z,2.06+rand()*.22,.022,.82)
  for(let j=0;j<6;j++)add(leaf,rand()<.5?0xb5969c:0x816780,x+rand()*3.9-1.95,.023,z+rand()*.33,.12+rand()*.32,.017,.06+rand()*.15)
  for(const s of [-1,1]){
   const a=x+s*(2.25+rand()*.6)
   add(leaf,0x184553,a,.07,z,.49,.22,.51)
   for(let k=0;k<8;k++)add(leaf,[0x218783,0x399584,0x386386,0x55a6a0][k%4],a+rand()-.5,.16,z+rand()*.6,.105,.16+rand()*.24,.12,rand()-.5,0,rand()*2-1)
   if(rand()<.43)for(let k=-2;k<=2;k++)add(leaf,0xff9aee,a+k*.07,.41+.16*cos(k),z,.06,.12,.065,0,0,-k*.38,true)
  }
 }
 const water=new T.Mesh(new T.PlaneGeometry(62,7.8),new T.MeshBasicMaterial({color:0x198ba9}))
 water.rotation.x=-PI/2;water.position.set(0,-.24,6);scene.add(water)
 for(let i=0;i<320;i++)add(leaf,rand()<.4?0x57cee2:0x33a4c1,rand()*40-20,-.235,2.3+rand()*7.4,.06+rand()*.39,.006,.034,0,0,0,true)
 for(const s of [-1,1]){
  for(let i=0;i<42;i++)add(ball,0x405775,(rand()-.5)*36,-.14,6+s*(3.7-rand()*.4),.54,.38,.47)
  for(let i=0;i<=8;i++){
   const z=2+i,x=s*1.73,h=height(z)
   add(pole,0x673f4a,x,h+.31,z,.104,1.21,.104)
   add(ball,0xc17a59,x,h+.9,z,.156,.116,.156)
   if(i<8)rod(0x9a5b4b,V(x,h+.77,z),V(x,height(z+1)+.77,z+1),.09)
  }
 }
 for(let z=2;z<10;z+=.32)add(box,rand()<.5?0xbc8266:0xa76b62,0,height(z)-.111,z,3.67,.22,.31,Math.atan((height(z-.1)-height(z+.1))*5))
 }
 function mushroom(x,z,r){
  add(pole,0x87ded3,x,r*.56,z,r*.21,r*1.18,r*.21)
  add(cap,0x37dada,x,r,z,r*.88,r*.68,r*.88,0,0,0,true)
  add(ball,0x9cfff3,x,r,z,r*.87,r*.1,r*.87,0,0,0,true)
  for(let i=0;i<6;i++)bulb(0xcfffff,x+cos(i*2.4)*r*.59,r*1.46,z+sin(i*2.4)*r*.59,r*.099)
  if(r>.7)mist(0x22ffee,.46,x,1.1*r,z+.41,3*r,3*r)
 }
 function home(x,y,z){
  add(pole,0x674042,x,y,z,2.22,.27,2.22)
  add(pole,0xc79698,x,y+1,z,1.49,2,1.49)
  for(let i=0;i<16;i++){
   const a=i*tau/16,b=a+tau/16
   add(pole,0x77484a,x+2.12*cos(a),y+.43,z+2.12*sin(a),.054,.82,.054)
   rod(0xa56e60,V(x+2.12*cos(a),y+.78,z+2.12*sin(a)),V(x+2.12*cos(b),y+.78,z+2.12*sin(b)),.067)
   add(ball,i%2?0xe67db1:0xbb63a8,x+cos(a)*.98,y+2.41,z+sin(a)*.98,1.34,.25,.55,0,-a,-.54)
   if(i%4===0){
    const p=V(cos(a),0,sin(a)),q=V(x,y+1.21,z).addScaledVector(p,1.46)
    add(ball,0x542f58,q.x,q.y,q.z,.12,.55,.55,0,-a)
    q.addScaledVector(p,.072);add(ball,0x142344,q.x,q.y,q.z,.07,.44,.44,0,-a)
    q.addScaledVector(p,.074)
    add(box,0x84516b,q.x,q.y,q.z,.07,.92,.063,0,-a)
    add(box,0x84516b,q.x,q.y,q.z,.07,.065,.89,0,-a)
   }
  }
  add(ball,0xffc774,x,y+3.14,z,.31,.39,.31)
 }
 function tree(x,z,r,magic=false){
  const bark=magic?0xac75cd:0x3d304d
  const top=V(x+.53*r,7*r,z)
  rod(bark,V(x,-1,z),top,r)
  for(let i=0;i<8;i++){
   const a=i*2.4,u=cos(a)*r,v=sin(a)*r
   rod(bark,V(x,1.3*r,z),V(x+2*u,-.32,z+2*v),.54*r)
   const end=V(x+u*3,(7+rand()*2)*r,z+v*3)
   rod(bark,V(x,4.4*r,z),end,r*.39)
   for(let j=0;j<5;j++){
    const c=magic?[0xee94ff,0xb384ff,0xffc1fa]:[0x13455d,0x256082,0x334979,0x26517b]
    add(magic?ball:leaf,c[j%c.length],end.x+(rand()-.5)*3*r,end.y+rand()*1.52*r,end.z+(rand()-.5)*3*r,r*1.86,r*1.12,r*1.83,0,0,0,magic)
   }
   if(magic)mist(0xde83ff,.5,end.x,end.y,end.z,7,7)
  }
 }
 if(maze){
  maze.garden({add,tree,mushroom,home,mist,ball,leaf,box,pole,rand})
 }else{
 for(const s of [-1,1]){
  for(let j=0;j<12;j++){
   const z=24-j*5
   tree(s*(14+rand()*4),z,1.35+rand()*.64)
   if(j%2===0)tree(s*11.8,z,1+rand()*.23)
  }
  for(const z of [13,0,-11,-20]){
   const y=2.78+rand()
   home(s*8.7,y,z)
   rod(0x382b48,V(11*s,-.24,z),V(8.9*s,y,z),.87)
   for(let k=0;k<5;k++){
    const x=s*(7.6+rand()*2)
    rod(0x236361,V(x,y,z+1.53),V(x,y-1.25,z+1.53),.026)
    for(let j=0;j<6;j++)add(leaf,0x47a782,x+.093*cos(j*PI),y-j*.21,z+1.53,.107,.18,.08,0,0,cos(j*PI)*.69)
   }
  }
  for(let i=0;i<120;i++){
   const z=rand()*49-25,x=s*(7.65+rand()*6)
   if(abs(z-6)<3.5)continue
   add(ball,0x394466,x,.03,z,1.52,.67+rand(),1.47)
   add(ball,0x236267,x,.67,z,1.39,.57,1.29)
  }
  for(let i=0;i<23;i++){
   const z=rand()*44-22,x=pathX(z)+s*(3.41+rand()*2.36)
   if(abs(z-6)<4)continue
   mushroom(x,z,.4+rand()*.72);mushroom(x+.48,z+.4,.33)
  }
 }
 tree(0,-28,.84,true)
 // A cascade feeds the stream on the east bank.
 for(let i=0;i<18;i++){
  const z=3.7+i*.28
  add(ball,0x405379,13,1.23,z,2,2.72+rand(),.84)
  add(pole,i%3?0x6edfed:0x9af5ff,10.91+rand()*.26,1.79,z,.235,4.11,.235,0,0,-.081,true)
  add(ball,0xa7f3f6,10.64,.04,z,.59,.14+rand()*.27,.53)
 }
 for(const s of [-1,1])for(let j=0;j<3;j++){
  const z=14-j*15
  rod(0x3d304d,V(s*11,4,z),V(s*6,7,z),.46)
  for(let k=0;k<34;k++)add(ball,k%3?0x8e5cb6:0xd785ca,s*(4.1+rand()*4),6.65+rand()*1.57,z+rand()*3-1.5,.88,.64,.88)
 }
 for(let i=-8;i<=8;i++){
  add(ball,0x163853,i*2,0,-34,2,3+rand()*2,3)
  if(i<-3||i>0)add(ball,0x434870,i*2,.2,-25,2,1.6,2)
 }
 }
 const lights=lanterns.map((_,i)=>{
  const [x,z]=maze?maze.targets[i]:[-2.46+(i-1)*2.75,-23.95],y=maze?1.85:i===1?3.18:2.3
  if(maze)mist(0xffcd86,.32,x,y,z+.61,3.6,3.6)
  add(pole,0x443860,x,y*.5,z,.18,y,.18)
  add(pole,0x967891,x,.26,z,.64,.56,.64)
  for(const h of [-.68,.68])add(pole,0xba8274,x,y+h,z,.85,.14,.85)
  for(const s of [-1,1])add(pole,0x553556,x+s*.63,y,z+.54,.079,1.4,.079)
  for(let k=0;k<8;k++){
   const a=k*PI/4
   add(ball,k%2?0xae70bd:0x8956a4,x+.48*cos(a),y+.93,z+.48*sin(a),.61,.19,.38,0,-a,-.48)
  }
  bulb(0xffc671,x,y+1.35,z,.16)
  const paper=lanternFace(i)
  const glow=mist(0xffbc49,0,x,y,z+.8,4,4)
  const panel=new T.Mesh(new T.BoxGeometry(1.3,1.26,1.1),new T.MeshBasicMaterial({map:new T.CanvasTexture(paper)}))
  panel.position.set(x,y,z);scene.add(panel)
  return {panel,glow}
 })
 // Drop camera-side scenery before submitting the instances to the GPU.
 const batches=[]
 let lastBearing
 function trimScenery(camera){
  const {x,z}=camera.position
  const bearing=Math.atan2(x,z)
  if(lastBearing===bearing)return
  lastBearing=bearing
  for(const {mesh,list} of batches){
   let n=0
   for(const [matrix,color,cut] of list){
    const e=matrix.elements
    if(cut&&e[12]*x+e[14]*z>0)continue
    mesh.setMatrixAt(n,matrix)
    mesh.setColorAt(n++,color)
   }
   mesh.count=n
   mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
  }
 }
 if(maze&&!maze.lit)matte.onBeforeCompile=shader=>{
  shader.uniforms.arm=maze.arm
  shader.fragmentShader='uniform float arm;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   float fade=(1.-smoothstep(arm-1.,arm-.42,vViewPosition.z))*(1.-smoothstep(1.1,2.4,length(vViewPosition.xy*vec2(1.,.65))));
   if(fade>.45) discard;
  `)
 }
 for(const {g,light,list} of bin.values()){
  const mesh=new T.InstancedMesh(g,light?lit:matte,list.length)
  list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  if(maze?.lit){
   let trimmed=false
   for(const entry of list){
    const e=entry[0].elements,r=Math.hypot(e[12],e[14])
    entry[2]=r>10.55&&(r>14.1||e[13]>2)
    if(entry[2])trimmed=true
   }
   if(trimmed){
    mesh.computeBoundingSphere() // cover all bearings even when only a subset is drawn
    batches.push({mesh,list})
   }
  }
  scene.add(mesh)
 }
 const fire=maze?[]:trail.map(([x,z])=>{
  const m=mist(0xffaf33,.86,x,1,z,1.8,1.8)
  const core=new T.Mesh(new T.SphereGeometry(.106,12,8),new T.MeshBasicMaterial({color:0xfff9ab}))
  const wings=[]
  for(const s of [-1,1]){
   const wing=new T.Mesh(core.geometry,new T.MeshBasicMaterial({color:0xffefbc}))
   wing.position.set(s*.113,.121,0);wing.scale.set(.52,1.16,.32);wing.rotation.z=-s*.81
   core.add(wing);wings.push(wing)
  }
  scene.add(core);return {m,core,wings}
 })
 const fog=maze?[]:Array.from({length:12},(_,i)=>mist(0xc2b2f7,.76,0,.7+i%3,-21.6+rand()*2,11,8,false))
 const dust=new T.BufferGeometry(),coords=[]
 for(let i=0;i<400;i++)coords.push(rand()*16-8,rand()*6,rand()*45-24)
 dust.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 const flies=new T.Points(dust,new T.PointsMaterial({color:0xffe27b,map:radial,transparent:true,size:.19,depthWrite:false,blending:T.AdditiveBlending}))
 scene.add(flies)
 let start=0
 return (t,step,wind,camera)=>{
  if(batches.length)trimScenery(camera)
  sky.position.copy(camera.position)
  const blink=wind===1?Math.floor((t-start)*.95)%5:-1
  if(wind<1)start=t
  lights.forEach(({panel,glow},i)=>{
   if(maze)panel.visible=panel.position.distanceTo(camera.position)>maze.arm.value-1.25
   const on=maze?.lit?maze.lit[i]:maze?i<step:i===blink
   panel.material.color.set(on?0xffce64:maze?0xc0a7da:0x726887)
   glow.material.opacity=on?.67:0
  })
  flies.position.set(sin(t*.7)*.34,.34*cos(t),0)
  fire.forEach(({m,core,wings},i)=>{
   const [x,z]=trail[i]
   m.visible=core.visible=i>=step
   core.position.set(x+.28*sin(3*t+i),height(z)+1.59+.21*cos(2*t+i),z)
   core.quaternion.copy(camera.quaternion)
   for(const w of wings)w.scale.y=.84+.34*sin(t*22)
   m.position.copy(core.position)
   core.scale.setScalar(i===step?1.35:.64)
   m.material.opacity=i===step?.81:.22
  })
  fog.forEach((m,i)=>{m.position.x=(i-5.5)*1.1+sin(t+i)+wind*13;m.material.opacity=.76*(1-wind)})
 }
}
