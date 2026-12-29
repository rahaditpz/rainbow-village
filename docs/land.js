import * as T from './three.js'
const {sin,cos,PI,exp,hypot,abs,max,min}=Math, tau=2*PI
export const places=[
 ['Desa Pelangi',0,7,50,63,0,'morning'],['Kebun Mentari',-137,8,15,62,0,'morning'],['Hutan Peri',136,4,84,63,0,'fairies'],['Pantai Mutiara',18,124,50,85,0,'sea'],['Gua Kristal',-103,-101,24,12,1,'stars'],['Bukit Bintang',0,-112,53,22,1,'stars'],['Pulau Pelangi',115,-118,85,22,2,'growing']]
export const river=z=>-79+14*sin(z*.042), island=(x,z)=>hypot(x-115,z+118)
export const shore=(x,z)=>hypot(x/205,z/170)+.018*sin(x*.09)*sin(z*.1)
const ramp=t=>min(1,max(t,0)),bump=t=>exp(-t*t)
export function ground(x,z){
 let r=shore(x,z),d=hypot(x,z),stream=abs(x-river(z))
 let y=1.8+1.7*sin(x*.059)*sin(z*.062)*ramp((d-23)/37)+.5*cos(x*.11+z*.05)
 y+=39*bump(hypot(x,z+119)/52)+18*bump(hypot(x+104,z+108)/46)+11*bump(hypot(x-128,z+67)/36)
 y*=1-ramp((z-92)/25)*.83
 if(z>-98)y+=(max(-.42,1.4-z*.015)-1.7-y)*ramp((10-stream)/5)*ramp((z+98)/15)
 if(abs(z)<5&&stream<16)y+=(2.65-y)*ramp((16-stream)/4)
 return y-(ramp((r-.935)*12)**2)*12
}
export const level=(x,z)=>island(x,z)<26?78:ground(x,z)
export const obstacles=[], landmarks=[]
export function build(scene){
 let seed=133,random=()=>((seed=seed*16807%2147483647)/2147483647)
 const add=o=>(scene.add(o),o), batches=new Map(),dummy=new T.Object3D(),material=new T.MeshStandardMaterial({roughness:.82})
 const geo={bud:new T.SphereGeometry(1,6,4),ball:new T.SphereGeometry(1,12,9),box:new T.BoxGeometry(),cyl:new T.CylinderGeometry(1,1,1,18),cone:new T.ConeGeometry(1,1,16),gem:new T.OctahedronGeometry(),ring:new T.TorusGeometry(1,.075,8,36),arch:new T.TorusGeometry(1,.052,8,48,PI)}
 function put(type,c,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix()
 if(type==='ball'&&w<.58)type='bud'
 const id=type+'|'+Math.floor(x/65)+'|'+Math.floor(z/65)
 if(!batches.has(id))batches.set(id,[])
 batches.get(id).push([dummy.matrix.clone(),new T.Color(c)])
 }
 const ball=(...p)=>put('ball',...p),box=(...p)=>put('box',...p),cyl=(...p)=>put('cyl',...p),cone=(...p)=>put('cone',...p)
 const red=0xf62e46,pink=0xf5639c,cream=0xfff2ce,gold=0xffb532,wood=0xad6248,violet=0x9355dd,blue=0x369fea,lemon=0xffe052
 function mesh(g,c,x,y,z){let m=add(new T.Mesh(g,new T.MeshStandardMaterial({color:c})));m.position.set(x,y,z);return m}
 function terrain(){
 let g=new T.PlaneGeometry(430,360,286,240);g.rotateX(-PI/2)
 let p=g.attributes.position,col=[]
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),y=ground(x,z),s=shore(x,z)
 p.setY(i,y)
 let c=new T.Color(z>102||s>.915?0xffdc92:z< -75&&x<60?0x9792d9:x>83?0x5bc799:x< -104?0xacd952:0x8bd864)
 c.multiplyScalar(.94+.045*sin(x*.42+z*.36)+.055*sin(x*.094-z*.14));col.push(...c.toArray())}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals()
 add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true})))
 let sea=mesh(new T.PlaneGeometry(1500,1500),0x32c6e0,0,-.55,0);sea.rotation.x=-PI/2
 for(let i=0;i<480;i++){let x=random()*550-275,z=random()*460-230;if(shore(x,z)>.92)ball(0x9df5ff,x,-.53,z,.4+random()*2,.03,.16)}
 }
 terrain()
 const roads=[]
 function path(points,w,color=0xffd798,water=false){
 let curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z))),verts=[],index=[],steps=Math.ceil(curve.getLength()*1.7)
 for(let i=0;i<=steps;i++){
 let p=curve.getPointAt(i/steps),t=curve.getTangentAt(i/steps)
 if(!water&&i%4===0)roads.push([p.x,p.z,w*.5+2])
 for(let j=0;j<=10;j++){
 let off=(j/10-.5)*w,x=p.x+t.z*off,z=p.z-t.x*off
 verts.push(x,water?max(-.48,1.4-z*.015):ground(x,z)+.115,z)
 if(i&&j){let k=i*11+j;index.push(k-12,k-11,k,k-12,k,k-1)}
 }}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(index);g.computeVertexNormals()
 let m=mesh(g,color,0,0,0);m.material.side=T.DoubleSide
 }
 path(Array.from({length:49},(_,i)=>[river(i*5-85),i*5-85]),10,0x40d2ed,true)
 path([[-165,6],[-121,0],[-73,0],[-43,0],[0,0],[52,0],[90,7],[142,4],[168,-8]],8)
 path([[0,-122],[19,-103],[-4,-79],[5,-49],[0,-21],[0,8],[0,30],[16,59],[8,88],[18,124]],7)
 path([[-128,5],[-126,-35],[-118,-70],[-103,-101]],5)
 path([[138,2],[115,54],[68,86],[18,124],[-32,93],[-55,50],[-35,0]],4)
 path([[-104,-102],[-82,-116],[-47,-94],[0,-119]],4)
 function flower(x,y,z,c,k=.32){
 for(let j=0;j<5;j++){let a=tau*j/5;ball(c,x+cos(a)*k*.61,y+.05,z+sin(a)*k*.61,k*.48,k*.32,k*.48)}
 ball(lemon,x,y+.11,z,.4*k,.36*k,.4*k)
 }
 function tree(x,z,k=1,c=0x4bbf7d,y=ground(x,z)){
 cyl(wood,x,y+1.8*k,z,.36*k,4*k,.36*k)
 ball(c,x,y+4.6*k,z,2.05*k,2.4*k,2*k);ball(c,x+1.2*k,y+3.9*k,z,1.48*k,1.46*k,1.5*k);ball(c,x-1.24*k,y+4*k,z,1.6*k,1.62*k,1.45*k)
 ball(0x509f65,x,y+.03,z,1.7*k,.06,1.6*k)
 obstacles.push([x,z,.39*k,y+6*k,y])
 }
 for(let i=0;i<590;i++){
 let x=random()*380-190,z=random()*294-147
 if(roads.some(([a,b,w])=>abs(a-x)<w&&hypot(x-a,z-b)<w)||shore(x,z)>.929||abs(x-river(z))<11||abs(z)<12||abs(x)<27||z>102||hypot(x,z)<39||places.some(p=>hypot(x-p[1],z-p[2])<22))continue
 tree(x,z,.55+random()*(x>80?1.72:.9),[0x329d79,0x48bf8b,0x77cf63,0xff98b3,0x74c375,0x30ad84][Math.floor(random()*6)])
 }
 for(let i=0;i<1150;i++){let x=random()*340-170,z=random()*210-108;if(abs(z)<6||abs(x)<6||abs(x-river(z))<11)continue
 let y=ground(x,z);ball(i%2?0xfff6d8:lemon,x,y+.17,z,.23,.24,.23)}
 for(let i=0;i<33;i++){
 let x=river(0)-12+i*.75;box(0xce8861,x,2.59,0,.71,.36,9)
 for(let s of [-1,1]){if(i%4===0)cyl(wood,x,3.23,4.4*s,.19,1.5,.19);box(wood,x,3.8,4.4*s,.77,.2,.21)}}
 function rainbow(x,y,z,k){
 ;[red,0xff9750,0xffdf42,0x63df87,0x3ad6ff,0x5883ff,0xa255e6].forEach((c,i)=>{let r=k*(1-i*.083);put('arch',c,x,y,z,r,r,r)})
 for(let s of [-1,1])for(let j=-1;j<2;j++)ball(0xfffaff,x+s*k*.72+j*k*.19,y,z,k*.23,k*(j?.16:.24),k*.21)
 }
 function house(x,z,c,k=1,y=ground(x,z),castle=false){
 let h=(castle?12:5.7)*k,r=(castle?2:4.6)*k
 obstacles.push([x,z,r,y+h+4*k,y])
 cyl(cream,x,y+h*.5,z,r,h,r)
 cyl(c,x,y+h-.1,z,r*1.12,.54*k,r*1.12)
 cone(c,x,y+h+2.32*k,z,r*1.14,5*k,r*1.14)
 ball(gold,x,y+h+4.92*k,z,.42*k)
 let front=z+r
 box(wood,x,y+1.5*k,front,k*1.84,3*k,.22)
 ball(wood,x,y+2.91*k,front,.92*k,.87*k,.14)
 ball(lemon,x+.54*k,y+1.63*k,front+.18,.13*k)
 for(let s of [-1,1]){
 let wx=x+s*r*.62,wz=z+r*.79
 ball(0x998360,wx,y+2.79*k,wz,k*1.04,k*1.31,k*.53)
 ball(0x8be7fd,wx,y+2.79*k,wz+.15,k*.9,k*1.16,k*.53)
 box(cream,wx,y+2.8*k,wz+k*.67,1.68*k,.13,.13);box(cream,wx,y+2.8*k,wz+k*.67,.14,k*2.24,.14)
 }
 if(!castle)for(let j=-4;j<=4;j++)ball(j%2?cream:c,x+j*.8*k,y+4.32*k,z+r*.92,.53*k,.55*k,1.4*k)
 }
 for(let s of [-1,1]){
 house(s*13,-13,s<0?red:blue,1.08);house(s*27,-14,s<0?violet:0xff9859,.86)
 house(s*23,14,s<0?0xe666b0:0x57c9bd)
 for(let i=0;i<6;i++){let z=5+i*4.6,x=s*(7+1.1*sin(i));tree(x,z,.75+i*.065,i===0?0xff902e:i%2?0xf889b6:0x52bd7c)
 for(let j=0;j<5;j++)flower(x-s*(1+random()*2),ground(x,z)+.16,z+j*.57,red,.44)}
 }
 rainbow(0,4.8,-16,9)
 for(let j=0;j<3;j++)cyl([0xffedd8,0xe9a875,0x46d5f6][j],0,2.63+j*.17,0,5-j*.36,.38,5-j*.36)
 obstacles.push([0,0,4.6,6,1])
 cyl(cream,0,4,0,.7,2,.7);cyl(0xffdfa5,0,5,0,2.1,.44,2.1);cyl(0x58d7fc,0,5.28,0,1.9,.19,1.9)
 let jewel=mesh(geo.gem,0x62edff,0,6.7,0);jewel.scale.set(.84,1.44,.84)
 for(let i=0;i<26;i++){let a=i*tau/26;flower(5.3*sin(a),2.89,5.3*cos(a),i%2?red:0xff872b,.6)}
 // Windmill and strawberry garden
 let fy=ground(-145,-9);house(-145,-9,0xf25c55,1.05,fy,true)
 let mill=add(new T.Group());mill.position.set(-145,fy+10,-5)
 for(let i=0;i<4;i++){let blade=new T.Mesh(new T.BoxGeometry(1.32,6,.28).translate(0,3,0),new T.MeshStandardMaterial({color:cream}));blade.rotation.z=i*PI/2;mill.add(blade)}
 ball(gold,-145,fy+10,-4.7,.94)
 for(let i=0;i<100;i++){
 let x=-158+i%10*2,z=13+Math.floor(i/10)*1.8,y=ground(x,z)
 ball(wood,x,y,z,1.15,.24,.78);ball(0xef3b62,x,y+.56,z,.53,.68,.54);ball(0x308b44,x,y+1.15,z,.61,.18,.47)}
 for(let i=0;i<15;i++){let a=tau*i/15,x=136+cos(a)*20,z=4+sin(a)*16,y=ground(x,z),k=1+i%3*.4
 if(abs(z)<9)continue
 cyl(cream,x,y+1.7*k,z,k,3.4*k,k);ball(i%2?pink:violet,x,y+3.85*k,z,3*k,2.3*k,3*k)
 for(let j=0;j<6;j++)ball(cream,x+cos(j)*k*2.33,y+5.23*k,z+sin(j)*k*2.33,k*.38)
 ball(0xffc74c,x,y+1.3*k,z+k,.6*k,k,.14);obstacles.push([x,z,k,y+5*k,y])}
 for(let i=0;i<14;i++){
 let x=18+cos(i)*27,z=125+sin(i)*17,y=ground(x,z)
 cyl(wood,x,y+3,z,.34,6,.34)
 for(let j=0;j<7;j++){let a=j*tau/7;ball(0x30b77c,x+sin(a)*1.86,y+6,z+cos(a)*1.86,.75,.36,2.58,0,a)}
 }
 for(let j=-4;j<=4;j++)ball(j%2?pink:0xffa9d1,19+j*.74,2.7,119,.99,3.5,.58,0,0,-j*.21)
 ball(0xfff6f8,19,2.1,121,1.72)
 for(let i=0;i<39;i++)box(wood,39,.67,126+i*1.47,6,.4,1.4)
 // Grotto is open to the south
 for(let i=0;i<27;i++){
 let a=2.5-i*5/26,x=-103+14*sin(a),z=-104-13*cos(a),y=ground(x,z)
 ball(0x756699,x,y+3,z,3,8,3.4)
 put('gem',i%2?0x4beaff:0xbc67fd,x-3*sin(a),y+4,z+3*cos(a),1.5,3+i%4,1.5,0,0,sin(a)*.27)
 obstacles.push([x,z,2.8,y+10,y])}
 ball(0x766697,-103,29,-105,16,3.4,14)
 let fall=mesh(new T.CylinderGeometry(3.7,5,18,20),0x61deff,river(-86),11,-86)
 for(let j=0;j<16;j++)ball(0xbaf7ff,river(-86)+random()*9-4.5,3,-82+random()*3,1.35)
 for(let j=0;j<7;j++){let a=tau*j/7;tree(8*sin(a),-123+7*cos(a),1.25,[pink,0xff965a,lemon,0x6bd876,0x5addff,blue,violet][j])}
 let top=ground(0,-124)
 cyl(wood,0,top+8,-124,2.1,17,2.1)
 for(let j=0;j<7;j++)ball([pink,0xff965a,lemon,0x6bd876,0x5addff,blue,violet][j],(j-3)*3.6,top+18-abs(j-3)*1.5,-124,5,5,6)
 put('gem',lemon,0,top+26,-124,2.7,4,2.7)
 // cloud palace
 cyl(0x8ddb9e,115,77.3,-118,26,1.4,26);put('cone',0xb486be,115,64,-118,26,26,26,PI)
 for(let i=-2;i<=2;i++)house(115+i*5,-129+abs(i)*2,i%2?pink:gold,1.68-abs(i)*.34,78,true)
 rainbow(115,85,-135,21)
 for(let j=0;j<14;j++)tree(115+22*sin(j*.45),-118+22*cos(j*.45),1.25,pink,78)
 for(let j=0;j<62;j++){let x=random()*540-270,z=random()*490-245,y=58+random()*48
 if(hypot(x-115,z+118)<40||abs(x)<40)continue
 for(let k=-1;k<2;k++)ball(0xfffaff,x+k*6,y,z,7,k?3:5,5)}
 for(let i=0;i<38;i++){let a=i*tau/38;cone(i%2?0x7992c3:0x617eba,310*sin(a),-5,288*cos(a),50,62+random()*67,48)}
 for(let [key,items] of batches){
 let inst=add(new T.InstancedMesh(geo[key.split('|')[0]],material,items.length))
 items.forEach(([m,c],i)=>{inst.setMatrixAt(i,m);inst.setColorAt(i,c)})}
 for(let [name,x,z] of places){
 let m=mesh(geo.gem,gold,x,level(x,z)+2,z);m.scale.set(.55,.86,.55);landmarks.push(m)}
 return t=>{mill.rotation.z=t*.59;jewel.rotation.y=t;fall.scale.x=1+.045*sin(6*t);landmarks.forEach((m,i)=>{m.rotation.y=t*2;m.position.y=level(m.position.x,m.position.z)+2+.35*sin(t*3+i)})}
}
