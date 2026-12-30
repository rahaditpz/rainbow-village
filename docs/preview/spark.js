import * as T from './three.js'
const {sin,cos,PI}=Math
const V=(...a)=>new T.Vector3(...a)
const rounded=new T.SphereGeometry(1,28,20)
const flat=color=>new T.MeshBasicMaterial({color})
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function mesh(p,g,c,...xyz){
 const material=c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.64})
 return add(p,new T.Mesh(g,material),...xyz)
}
function oval(p,c,x,y,z,a,b,d,r=0){
 const o=mesh(p,rounded,c,x,y,z)
 o.scale.set(a,b,d);o.rotation.z=r
 return o
}
function plate(p,c,path,depth,bevel,...xyz){
 return mesh(p,new T.ExtrudeGeometry(path,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:4,curveSegments:12}),c,...xyz)
}
function line(p,c,points,w){
 const curve=new T.CatmullRomCurve3(points.map(a=>V(...a)))
 return mesh(p,new T.TubeGeometry(curve,18,w,8,false),c)
}
function halo(p,color,size){
 const data=new Uint8Array(64*64*4)
 for(let i=0;i<4096;i++){
  const r=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5)/32
  data.set([255,255,255,255*Math.max(0,1-r)**2],i*4)
 }
 const map=new T.DataTexture(data,64,64)
 map.magFilter=T.LinearFilter;map.needsUpdate=true
 const sprite=add(p,new T.Sprite(new T.SpriteMaterial({color,map,blending:T.AdditiveBlending,depthWrite:false})))
 sprite.scale.set(size,size,1)
 return sprite
}
export function spark(compact=false){
 const root=new T.Group(),body=add(root,new T.Group())
 const wings=[],eyes=[],brows=[],tears=[],bolts=[],feet=[]
 const ink=0x361725,beak=0xff8616,white=flat(0xffffff)
 const fluff=oval(body,0xffbf22,0,0,0,1,1.03,.92)
 fluff.geometry=new T.SphereGeometry(1,64,44)
 const colors=[],pos=fluff.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const c=new T.Color(0xff8b14).lerp(new T.Color(0xffdf47),(pos.getY(i)+1)*.5)
  colors.push(...c.toArray())
 }
 fluff.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 fluff.material.vertexColors=true;fluff.material.color.set(0xffffff)
 const crest=new T.Shape()
 crest.moveTo(-.24,.04);crest.quadraticCurveTo(-.08,.61,.48,.83)
 crest.quadraticCurveTo(.2,.54,.14,.35);crest.quadraticCurveTo(.38,.47,.58,.45)
 crest.quadraticCurveTo(.25,.24,.12,-.035);crest.lineTo(-.24,.04)
 plate(body,0xffcf16,crest,.15,.035,0,.96,-.105)
 for(const s of [-1,1]){
  oval(body,0xffdf4b,-.32,1.075,.02,.064,.18,.06,.94+s*.32)
  const eye=add(body,new T.Group(),s*.386,.283,.815)
  eye.rotation.order='YXZ';eye.rotation.y=s*.39;eye.rotation.x=-.25
  eyes.push(eye)
  oval(eye,ink,0,.026,0,.205,.216,.061)
  oval(eye,0xfffaff,0,0,.01,.197,.207,.062)
  oval(eye,0x28183e,-s*.021,.006,.035,.171,.195,.072)
  oval(eye,0x008fc6,-s*.02,-.035,.066,.154,.153,.054)
  oval(eye,0x091437,-s*.018,.033,.088,.138,.139,.055)
  oval(eye,white,-.059,.096,.138,.055,.053,.015)
  oval(eye,white,.073,-.038,.135,.025,.025,.012)
  const brow=line(body,ink,[[-.12,0,0],[0,.037,.015],[.12,0,0]],.025)
  brow.position.set(s*.41,.553,.692);brow.rotation.order='YXZ';brow.rotation.y=s*.48
  brows.push(brow)
  const tear=oval(body,0x71dcff,s*.486,.113,.813,.065,.055,.043)
  tear.material.roughness=.16;tears.push(tear)
  oval(body,0xff7770,s*.603,.045,.724,.134,.062,.048).rotation.y=s*.68
  const wing=add(body,new T.Group(),s*.823,-.03,0)
  wings.push(wing)
  for(let i=0;i<5;i++){
   const a=.58-i*.299,r=.74-i*.077
   oval(wing,[0xffce39,0xffa925,0xffcf38,0xffad1c,0xffce39][i],s*r*cos(a),r*sin(a),-.025*i,r*.94,.139,.125,s*a)
  }
  oval(wing,0xffb123,s*.235,0,.075,.32,.285,.165)
  for(let i=0;i<4;i++){
   const a=.54-.38*i,r=.41-i*.042
   oval(wing,0xffce3c,s*r*cos(a),r*sin(a),.165,r*.75,.108,.084,a*s)
  }
  const flash=add(wing,new T.Group(),s*1.18,.66,.12)
  bolts.push(flash)
  for(let i=0;i<2;i++){
   const arc=new T.Shape()
   const pts=[[0,0],[.04,.17],[.16,.14],[.29,.29],[.19,.082],[.084,.11]]
   pts.forEach(([x,y],j)=>arc[j?'lineTo':'moveTo'](s*x,y))
   const bolt=plate(flash,flat(0xfff485),arc,.015,.002,s*i*.035,-i*.3,0)
   bolt.rotation.z=-s*.55*i
  }
  const foot=add(body,new T.Group(),s*.325,-.911,.07)
  feet.push(foot)
  oval(foot,beak,0,-.074,0,.076,.145,.073)
  for(let j=-1;j<=1;j++)oval(foot,beak,j*.068,-.18,.072,.049,.061,.122).rotation.y=j*.52
 }
 for(let i=-1;i<=1;i++){
  const feather=oval(body,i?0xffaf16:0xffcf31,i*.145,-.45,-.99,.156,.126,.61)
  feather.rotation.set(-.36,-i*.32,0)
 }
 function bill(scared){
  const g=add(body,new T.Group(),0,.032,.91)
  const path=new T.Shape()
  path.moveTo(-.203,0)
  if(scared){
   path.bezierCurveTo(-.163,.29,.163,.29,.203,0)
   path.bezierCurveTo(.2,-.086,.11,.008,0,.004)
   path.bezierCurveTo(-.11,.008,-.2,-.086,-.203,0)
   g.position.y=-.065
  }else{
   path.bezierCurveTo(-.058,-.055,-.06,.086,0,.086)
   path.bezierCurveTo(.06,.086,.058,-.055,.203,0)
   path.bezierCurveTo(.15,-.295,-.15,-.295,-.203,0)
   g.position.y=.108
  }
  plate(g,beak,path,.125,.032,0,0,-.036)
  const mouth=plate(g,flat(0x571823),path,.01,.008,0,scared?.008:-.007,.121)
  mouth.scale.set(.85,.82,1)
  oval(g,flat(0xff6871),0,scared?.04:-.131,.135,.084,.036,.012)
  return g
 }
 const worried=bill(true),smile=bill(false)
 const shape=new T.Shape()
 shape.moveTo(0,-.205)
 shape.bezierCurveTo(-.46,.05,-.19,.322,0,.116)
 shape.bezierCurveTo(.19,.322,.46,.05,0,-.205)
 const heart=plate(body,0xffdf8a,shape,.045,.022,0,-.51,.777)
 heart.rotation.x=.54
 const light=halo(body,0xffdc4c,1.62)
 light.position.set(0,-.53,.974)
 let trapped
 function setTrapped(flag){
  trapped=flag;worried.visible=flag;smile.visible=light.visible=!flag
  for(const o of [...bolts,...tears])o.visible=flag
  heart.material.emissive.setHex(flag?0:0xffd936)
 }
 function update(t){
  const speed=trapped?12:7
  body.position.y=.07*sin(t*3)
  body.rotation.z=(trapped?.028:.054)*sin(t*(trapped?15:2))
  light.material.opacity=.88+.12*sin(t*4)
  heart.material.emissiveIntensity=trapped?0:1.12+.3*sin(t*4)
  for(let i=0;i<2;i++){
   const s=i*2-1
   wings[i].rotation.z=s*(.19*sin(t*speed)-.045)
   wings[i].rotation.y=s*.21*cos(t*speed)
   feet[i].rotation.x=.26*sin(t*4+i*PI)
   brows[i].rotation.z=s*(trapped?-.49:-.13)
   eyes[i].scale.y=1-.93*Math.max(0,cos(t*1.95+1.5))**72
   bolts[i].scale.setScalar(.78+.23*sin(t*16+i))
  }
 }
 if(compact){
  const detail=new T.SphereGeometry(1,14,10)
  root.traverse(o=>{if(o.geometry===rounded)o.geometry=detail})
 }
 setTrapped(true);update(0)
 function dye(p){
  fluff.material.color.set(p.coat)
  fluff.material.vertexColors=false
  fluff.material.needsUpdate=true
  for(const wing of wings)for(const feather of wing.children){
   if(feather.isMesh)feather.material.color.set(p.tail)
  }
  for(const eye of eyes)eye.children[3].material.color.set(p.eye)
  heart.material.color.set(p.accent);heart.material.emissive.set(p.accent)
  light.material.color.set(p.accent)
 }
 return {root,setTrapped,update,dye,body}
}

export function whirlwind(){
 const root=new T.Group()
 for(let j=0;j<3;j++){
  const p=[],indices=[],colors=[]
  for(let i=0;i<=170;i++){
   const f=i/170,a=PI*(f*3.9+j*.72)
   const y=-1.99+f*4.15,r=.2+2.23*(1-(1-f)**2.15)+.088*sin(a*2+j)
   for(let k=0;k<=6;k++){
    p.push(r*sin(a),y+(k-3)*(j===0?.088:.049),r*cos(a))
    const n=p.length/3
    if(i&&k)indices.push(n-8,n-7,n,n-8,n,n-1)
    const alpha=(1-Math.abs(k-3)/3)**2*Math.min(1,f*10,(1-f)*10)*(j===0?.42:.277)*Math.min(1,10*f,10*(1-f))
    colors.push(.51,.74,1,alpha*(y>-.14&&y<.85?.12:1))
   }
  }
  const geo=new T.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  mesh(root,geo,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending}))
 }
 const leaves=new T.InstancedMesh(new T.SphereGeometry(1,8,5),new T.MeshStandardMaterial({roughness:.64}),21)
 const o=new T.Object3D()
 leaves.frustumCulled=false
 for(let i=0;i<leaves.count;i++)leaves.setColorAt(i,new T.Color(i%2?0x9ccf44:0x5bc992))
 root.add(leaves)
 function update(t){
  root.rotation.y=-t*1.46
  for(let i=0;i<leaves.count;i++){
   const f=(i*.618+t*.137)%1,a=i*4.1-t*(.6+i%3*.21),r=.2+2.21*(1-(1-f)**2.15)
   o.position.set(r*sin(a),-1.96+4.05*f,r*cos(a))
   o.rotation.set(t+i,a+1,2*t+i)
   const k=Math.min(1,f*9,(1-f)*9)
   o.scale.set(.118*k,.054*k,.02*k)
   o.updateMatrix()
   leaves.setMatrixAt(i,o.matrix)
  }
  leaves.instanceMatrix.needsUpdate=true
 }
 return {root,update}
}
