import * as T from './three.js'
import {stones,island,radius,tide} from './tide.js'
const {sin,cos,PI}=Math
const v=(...p)=>new T.Vector3(...p)
export function coast(scene){
 scene.fog=new T.FogExp2(0xffe0df,.018)
 scene.add(new T.HemisphereLight(0xfffbf2,0xf9b5cd,1.95))
 const sun=new T.DirectionalLight(0xffedd6,2.04);sun.position.set(6,10,-5);scene.add(sun)
 const front=new T.DirectionalLight(0xbdefff,.89);front.position.set(-5,3,6);scene.add(front)
 const sky=new T.Mesh(new T.SphereGeometry(100,32,20),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p;void main(){
 vec3 d=normalize(p);
 float a=distance(d,normalize(vec3(.40,.135,-1.)));
 vec3 c=mix(vec3(1.,.79,.76),vec3(.27,.72,1.),smoothstep(.01,.56,d.y));
 gl_FragColor=vec4(c+vec3(.56,.44,.19)*(exp(-a*6.)+1.-smoothstep(.051,.055,a)),1.);}`
 }))
 scene.add(sky)
 const sea=new T.Mesh(new T.PlaneGeometry(180,180),new T.ShaderMaterial({
 uniforms:{clock:{value:0}},vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 p;uniform float clock;
 void main(){
 float t=clock;vec2 q=p.xz;float r=length(q-cameraPosition.xz);
 float d=min(min(8.-p.z,p.z+16.),length(q-vec2(-1.,-4.))-2.55);
 float wave=sin(q.x*2.+sin(q.y*3.+t)+t)+sin(q.y*7.+q.x+t*2.)+.68*sin(q.y*15.-t*2.+sin(q.x*5.));
 vec3 c=mix(vec3(.39,.93,.87),vec3(.02,.65,.81),smoothstep(0.,5.,d+wave*.32));
 c+=.037*wave;
 c+=vec3(.55,.31,.22)*(1.-smoothstep(.05,.23,abs(d-.24-.13*wave)));
 c+=vec3(.95,.75,.54)*smoothstep(2.2,2.63,wave);
 c+=vec3(.63,.33,.15)*exp(-abs(q.x+.4*q.y+.45*wave)*.54);
 gl_FragColor=vec4(mix(c,vec3(1.,.84,.82),smoothstep(20.,86.,r)),1.);}`
 }))
 sea.rotation.x=-PI/2;scene.add(sea)
 const sphere=new T.SphereGeometry(1,9,6),rock=new T.DodecahedronGeometry(1,0),cyl=new T.CylinderGeometry(1,1,1,28)
 const bins=new Map(),obj=new T.Object3D()
 function add(g,c,x,y,z,w,h=w,d=w,rz=0,ry=0,rx=0){
  obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix()
  if(!bins.has(g))bins.set(g,[])
  bins.get(g).push([obj.matrix.clone(),new T.Color(c)])
 }
 const ball=(...args)=>add(sphere,...args)
 function mesh(g,c,x,y,z,basic=false){
  const m=new T.Mesh(g,basic?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
  scene.add(m);m.position.set(x,y,z);return m
 }
 function curve(points,c,r){
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>v(...a))),22,r,7,false),c,0,0,0)
 }
 const sand=0xffd3b0
 for(const z of [16,-24])add(new T.BoxGeometry(1,1,1),sand,0,-1,z,29,2.32,16)
 add(cyl,sand,island[0],-.84,island[1],2.55,2,2.55)
 function shell(x,y,z,k){
  for(let j=-4;j<=4;j++){
   const a=j*.31
   ball(j%2?0xff93a9:0xffbed4,x+.48*k*sin(a),y+.51*k*cos(a),z-.23*k*cos(a),k*.19,k*.59,k*.14,-a,0,-.32)
  }
  ball(0xffe6e5,x,y,z+.12*k,.9*k,.18*k,.66*k)
  ball(0xfff4ec,x,y+.32*k,z+.28*k,.29*k)
 }
 function flower(x,y,z,k){
  for(let j=0;j<5;j++){
   const a=j*PI*.4
   ball(j%2?0xff5389:0xff7daa,x+k*cos(a),y+.23*k*sin(a),z+.79*k*sin(a),k,k*.48,k*.69,0,-a)
  }
  ball(0xffc938,x,y+.43*k,z,k*.62)
 }
 function palm(x,y,z,k){
  const s=x>0?-1:1
  curve([[x,y,z],[x+s*k,y+3*k,z],[x+s*.83*k,y+5*k,z]],0xad6840,.23*k)
  x+=s*.83*k;y+=5*k
  for(let j=0;j<9;j++){
   const a=j*2*PI/9
   ball([0x098e79,0x47bc78,0x9bd751][j%3],x+1.52*k*cos(a),y+.35*k*sin(j*5),z+1.52*k*sin(a),1.85*k,.24*k,.73*k,-.28+.31*sin(j*5),-a)
  }
  for(let j=-1;j<=1;j++)ball(0xcc8053,x+j*k*.35,y-.39*k,z+.24*k,.34*k)
 }
 for(const s of [-1,1]){
  for(let j=0;j<6;j++){
   const x=s*(13+j%2*3),z=9-j*6,h=3+2*cos(j*2+s)
   add(rock,0x9580a7,x,h*.26,z,4,h,4)
   ball(0x4eaf89,x,h*1.16,z,3.2,h*.27,3.1)
   if(j%2===0)palm(x,h,z,.82)
   if(j%2===1){
    add(cyl,0xffe1be,x,h+1,z,1.98,2.9,2)
    shell(x,h+2.33,z,2.93)
    ball(0x566789,x,h+1,z+1.94,.6,1,.21)
    for(const side of [-1,1])ball(0xffb734,x+side*1.24,h+1.53,z+1.59,.39,.39,.2)
   }
  }
  for(const z of [8.7,16,-18])palm(8*s,0,z,1.15)
  for(let j=0;j<27;j++){
   const x=s*(5.45+2.9*sin(j*43)),z=j<16?8.4+(j%6)*1.32:-16.4-j%5
   if(j%5===1)shell(x,.32,z,.54)
   else flower(x,.22,z,.15+.12*cos(j)**2)
  }
  for(let j=0;j<16;j++){
   const x=s*(6.9+1.7*sin(7*j)),z=6-j*1.32
   add(rock,j%2?0x8c7b96:0xafa8b8,x,-.4,z,1.5,.84+sin(j*4)*.52,1.34)
  }
 }
 shell(-3.8,.36,9.45,1.28);shell(-2.75,.29,10.1,.57)
 for(let j=0;j<16;j++){
  const a=PI*j/15
  add(rock,0x977b91,7+7*cos(a),10*sin(a),-36,3,3,3.2)
  if(j>3&&j<13)ball(0x71b17e,7+7*cos(a),10*sin(a)+2.36,-36,2.9,1.3,2.4)
 }
 for(let j=0;j<48;j++)ball(0xfff1ea,35*cos(j),10+sin(j*16)*3,41*sin(j),4,1.35,3)
 // One golden spiral per stone. Revealing the path never moves the player.
 const coils=[]
 for(const [x,z] of stones){
  add(cyl,0x947e92,x,-.62,z,radius,1.17,radius)
  add(cyl,0xe2b8ab,x,-.035,z,radius*.97,.07,radius*.97)
  const line=Array.from({length:56},(_,i)=>v(cos(i*.25)*i*.021,.045,sin(i*.25)*i*.021))
  coils.push(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(line),64,.065,6),0xffec79,x,0,z,true))
 }
 const roots=[]
 for(let j=0;j<4;j++){
  roots.push(curve([[8,.3,8+j*.44],[5.4,1.5+j*.42,8.1+j*.56],[3.58,1.27+j*.43,8.03+j*.45],[2.1-j*.13,.12,9.2+j*.82]],j%2?0x9a544b:0x773f46,.21))
 }
 // Small turtle sheltering below the roots.
 const turtle=new T.Group();scene.add(turtle);turtle.position.set(3.52,.7,9.94);turtle.rotation.y=-.8
 function oval(c,x,y,z,w,h=w,d=w){
  const m=mesh(sphere,c,x,y,z);m.scale.set(w,h,d);turtle.add(m);return m
 }
 oval(0xffdda0,0,0,0,.83,.38,.92);oval(0xb46e47,0,.19,0,.8,.56,.9)
 oval(0x7ad39b,0,.34,.88,.64,.63,.63)
 for(const s of [-1,1]){
  oval(0x71bb8e,s*.72,-.18,.28,.45,.17,.28)
  oval(0x402849,s*.29,.41,1.41,.14,.19,.09)
  oval(0xffffff,s*.29-.035,.49,1.49,.048)
  oval(0xff9895,s*.4,.23,1.31,.106,.047,.074)
 }
 oval(0x6b4242,0,.21,1.49,.081,.057,.035)
 for(const [g,list] of bins){
  const m=new T.InstancedMesh(g,new T.MeshLambertMaterial(),list.length)
  list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)})
  scene.add(m)
 }
 const pearl=mesh(sphere,0xfff4ff,0,1,-18,true);pearl.scale.setScalar(.42)
 const ring=mesh(new T.RingGeometry(.7,.78,48),0xffee87,0,.19,-18,true)
 ring.rotation.x=-PI/2
 return (s,t,camera,finished)=>{
  pearl.visible=ring.visible=!finished
  sky.position.copy(camera.position)
  const {level,safe}=tide(s.time)
  sea.position.y=level;sea.material.uniforms.clock.value=t
  turtle.position.y=.7+.045*sin(t*3)
  roots.forEach((o,i)=>o.position.y=(level+.8)*.11+.04*sin(t*2+i))
  coils.forEach((m,i)=>{
   m.visible=s.lit&&Math.floor(i/4)===s.bank
   m.material.color.setHex(!safe?0xff7663:i<s.next?0x6cffc6:i===s.next?0xffdf21:0xfff8d9)
   m.scale.setScalar(i===s.next?1+.1*sin(t*5):.8)
  })
  pearl.position.y=1+.19*sin(t*3);ring.scale.setScalar(1+.21*sin(t*3))
 }
}
