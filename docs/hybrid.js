// One shared mesh per movable part of the approved Blender sculpt.
const hybridRig=(()=>{
 const parts=new Map()
 let portrait
 function bytes(key){
  const s=atob(chibiData[key]),a=new Uint8Array(s.length)
  for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i)
  return a
 }
 function geometry(T,key){
  if(parts.has(key))return parts.get(key)
  const raw=bytes(key),buf=raw.buffer,v=new DataView(buf),n=v.getUint16(0,true)
  const g=new T.BufferGeometry(),pos=new Float32Array(n*3),normal=new Float32Array(n*3),ids=new Float32Array(n)
  for(let i=0,k=2;i<n;i++,k+=10){
   for(let j=0;j<3;j++){
    pos[3*i+j]=v.getInt16(k+2*j,true)/5000
    normal[3*i+j]=v.getInt8(k+6+j)/127
   }
   ids[i]=raw[k+9]
  }
  for(const [a,d,w] of [['position',pos,3],['normal',normal,3],['pigment',ids,1]])g.setAttribute(a,new T.BufferAttribute(d,w))
  g.setIndex(new T.BufferAttribute(new Uint16Array(buf,2+10*n),1))
  parts.set(key,g);return g
 }
 const vertexShader=`
 attribute float pigment;
 uniform vec3 paint[11];
 varying vec3 p,n,dye;
 varying float id;
 void main(){
  p=position;
  id=pigment;
  n=normalMatrix*normal;
  dye=paint[int(pigment+.5)];
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
 const fragmentShader=`
 uniform sampler2D portrait;
 varying vec3 p,n,dye;
 varying float id;
 void main(){
  vec3 N=normalize(n),base=dye;
  float k=.5+.5*dot(N,vec3(-.41,.75,.51));
  vec3 shade=mix(vec3(.2,.13,.34),vec3(.49,.33,.64),smoothstep(0.,.38,k));
  shade=mix(shade,vec3(.98,.93,.99),smoothstep(.38,.69,k));
  shade=mix(shade,vec3(1.18,1.11,1.14),smoothstep(.69,.97,k));
  if(id<.5){
   float x=abs(p.x)*100.,y=590.-100.*p.y;
   vec2 uv=(vec2(841.+130.*p.x,y*1.302)-vec2(681.,202.))/vec2(320.,256.);
   float mask=min(min((y-176.-.26*x)/15.,(107.-x-max(0.,y-273.)*.39)/7.),min((334.-y-.0032*x*x)/8.,p.z*3.));
   base=mix(vec3(1.,.708,.624),pow(texture2D(portrait,uv).rgb,vec3(2.2)),clamp(mask,0.,1.));
   shade=mix(vec3(1.),shade,.15);
  }
  vec3 c=base*shade;
  if(abs(id-1.)<.4||id>9.5){
   float glint=dot(N,vec3(-.28,.76,.59));
   c+=vec3(.265,.148,.34)*(.25*smoothstep(.806,.972,glint)+.7*smoothstep(.972,.998,glint));
   c+=vec3(.43,.20,.60)*smoothstep(.52,.866,dot(N,vec3(-.68,.65,-.35)));
   c+=vec3(.39,.22,.56)*(1.-smoothstep(.18,.432,N.z));
  }
  float edge=1.-smoothstep(.044,.275,N.z);
  gl_FragColor=vec4(mix(c,vec3(.043,.008,.062),edge),1.);
  #include <colorspace_fragment>
 }`
 return function({T,body,feet,place,shape,ball,cyl,cols,hair,style,hat,cut}){
  if(!portrait){
   const raw=bytes('portrait'),rgba=new Uint8Array(320*256*4).fill(255)
   for(let i=0,j=0;i<raw.length;i+=3,j+=4){rgba[j]=raw[i];rgba[j+1]=raw[i+1];rgba[j+2]=raw[i+2]}
   portrait=new T.DataTexture(rgba,320,256)
   portrait.generateMipmaps=true;portrait.minFilter=T.LinearMipmapLinearFilter;portrait.magFilter=T.LinearFilter;portrait.needsUpdate=true
  }
  const [dress,boot,bow]=cols,shine=hairShade(hair,'#efd5ff',.24)
  const colors=[0,hair,shine,'#ffdaca',bow,'#ffdb19',dress,'#fff9f9','#351530',hairShade(dress,'#7c3100',.42),boot]
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{paint:{value:colors.map(c=>new T.Color(c))},portrait:{value:portrait}}})
  const root=place(body,0,0,0),arms=[]
  root.scale.setScalar(.425)
  function add(key,x=0,y=0){
   const pivot=place(root,x,y,0),o=new T.Mesh(geometry(T,key),mat)
   o.position.set(-x,-y,0);pivot.add(o);return pivot
  }
  add('base');add('face')
  const wave=cut===4?add('wave',0,3.86):null
  if(!style)add('flower')
  const head=place(root,0,3.85,0);head.scale.setScalar(1.32)
  const star=new T.Shape()
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5,r=i%2?.53:1
   star[i?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a))
  }
  star.closePath()
  const badge=new T.ExtrudeGeometry(star,{depth:.15,bevelEnabled:false})
  const spark=(g,x,y,z,r,c='#ffdb19')=>shape(g,badge,c,x,y,z,r,r,r)
  for(let j=0;j<12&&style;j++){
   const g=place(root,0,1.5,0);g.rotation.y=j*Math.PI/6
   if(style===1)spark(g,0,0,.714,.145)
   else ball(g,'#fffafa',0,0,.68,.092,.092,.092)
  }
  for(const a of [-1,1]){
   const side=a<0?'L':'R'
   feet.push(add('foot'+side,a*.33,1.24));arms.push(add('arm'+side,a*.53,2.4))
   if(cut===4)continue
   const mirror=place(head,0,0,0);mirror.scale.x=a
   function lock(key){shape(mirror,lockGeometry(key),hair,0,0,0,1,1,1)}
   if(cut===0){
    ball(head,hair,.54*a,-.59,-.51,.54,1.43,.55)
    for(let j=0;j<16;j++){
     const u=j/15
     ball(head,j%2?hair:shine,a*(.16+.73*Math.sin(1.65*u)),.765-1.84*u*u,1.02-.47*u,.112,.139,.12).rotation.z=a*(j%2?.55:-.55)
    }
    ball(head,'#ffdb19',a*.89,-1.08,.55,.094,.094,.09)
   }
   if(cut===1){lock('twin');spark(head,a*1.086,.53,.091,.134,bow)}
   if(cut===2)lock('bob')
   if(cut===3){lock('curl');ball(head,hair,a*.834,.805,-.301,.428,.428,.423);spark(head,a*.98,.664,.126,.173)}
   if(cut===5&&a===1)lock('high')
  }
  if(hat===1){cyl(head,'#ffbf36',0,1,0,1.28,.12);cyl(head,'#e9943d',0,1.21,0,.81,.39)}
  if(hat===2)for(let a of [-1,1])ball(root,'#a6f4ff',a*1.1,2.4,-1.4,.52,.78,.28).rotation.z=-a*.76
  if(hat===3)cyl(head,'#ffbf36',0,1.03,0,.76,.25)
  if(hat===4)spark(head,0,1.58,0,.255)
  return {dispose(){mat.dispose();badge.dispose()},tick(t,stride){
   arms.forEach((o,j)=>o.rotation.x=(j?-1:1)*stride*.59)
   if(wave){wave.rotation.z=.012*Math.sin(t*2.4)+stride*.045;wave.rotation.x=.08*Math.abs(stride)}
  }}
 }
})()
