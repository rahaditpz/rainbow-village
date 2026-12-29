import * as T from './three.js'
export const base={hair:0,dress:1,roots:'#773cb9',ends:'#c06bdf',cloth:'#ffbf26',edge:'#fff4d9',pattern:'#fffefa',boot:'#9357cd',trim:'#ffe090',bow:'#ff4492',star:'#ffca20'}
export const key='rv:mentari:study:1'
export function clean(raw){
 const v={...base}
 for(const k of Object.keys(base)){
  if(typeof base[k]==='number'){if([0,1].includes(raw?.[k]))v[k]=raw[k]}
  else if(/^#[a-f0-9]{6}$/i.test(raw?.[k]))v[k]=raw[k]
 }
 return v
}
export function saved(){
 try{return clean(JSON.parse(localStorage.getItem(key)))}catch{return clean()}
}
const {sin,cos,PI}=Math
export function wardrobe(root){
 const get=n=>root.getObjectByName(n),head=get('Head'),torso=get('Torso'),waves=get('Ombak')
 const jobs=[],hair=new T.Group(),skirt=new T.Group()
 // The original GLB uses the same material on hair and boots. Clone once per primitive.
 function bind(m,k,f=1){
  jobs.push(v=>m.color.set(v[k]).multiplyScalar(f))
 }
 function gradient(o,a,b,f){
  const g=o.geometry=o.geometry.clone(),p=g.attributes.position
  const c=new T.BufferAttribute(new Float32Array(p.count*3),3)
  g.setAttribute('color',c);o.material.vertexColors=true;o.material.color.set(0xffffff)
  jobs.push(v=>{
   const top=new T.Color(v.roots),bottom=new T.Color(v.ends)
   for(let i=0;i<p.count;i++){
    const u=T.MathUtils.smoothstep(p.getY(i),a,b)
    c.setXYZ(i,(bottom.r+(top.r-bottom.r)*u)*f,(bottom.g+(top.g-bottom.g)*u)*f,(bottom.b+(top.b-bottom.b)*u)*f)
   }
   c.needsUpdate=true
  })
 }
 root.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material=o.material.clone(),id=m.name
  let joint=o.parent
  while(joint&&!['Head','Torso','Ombak','Cape','Daisy_bag'].includes(joint.name)&&!/^Knee|^Ankle|^Shoulder|^Wrist/.test(joint.name))joint=joint.parent
  const part=joint?.name||''
  if(/^Ankle|^Knee/.test(part)){
   if(['7138b2','813bb7','53228c','b778dc','b567d7'].includes(id))bind(m,'boot',id==='53228c'?.45:id==='7138b2'?.8:id==='813bb7'?1:1.55)
   if(['ffbf30','e788ca'].includes(id))bind(m,'trim')
  }
  if(part==='Head'){
   if(id==='7138b2'||id==='7739b5')bind(m,'roots',id==='7739b5'?1.14:1)
   if(id==='ff388c')bind(m,'bow')
   if(id==='ffbf30')bind(m,'star')
  }
  if(part==='Ombak')gradient(o,-.75,.04,id==='7739b5'?1.15:1)
  if(part==='Cape')jobs.push(v=>o.visible=!v.dress)
  if(part==='Torso'){
   if(id==='ffce25')bind(m,'cloth')
   if(id==='8d40b9')bind(m,'edge')
   if(id==='fff5ee'||id==='ffbf30'){
    // Flower petals and the lower hem share a material. Split triangles by height.
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),p=g.attributes.position
    o.geometry=g
    const col=new T.BufferAttribute(new Float32Array(3*p.count),3)
    g.setAttribute('color',col);m.color.set(0xffffff);m.vertexColors=true
    jobs.push(v=>{
     const hem=new T.Color(v.edge),petal=new T.Color(v.pattern),gold=new T.Color(0xffbd28)
     for(let i=0;i<p.count;i+=3){
      const y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3
      const color=id==='ffbf30'?gold:y<-.222?hem:petal
      for(let j=i;j<i+3;j++)col.setXYZ(j,color.r,color.g,color.b)
     }
     col.needsUpdate=true;o.visible=id==='ffbf30'||!v.dress
    })
   }
   if(id==='a5532c')jobs.push(v=>o.visible=!v.dress)
  }
 })
 head.add(hair);torso.add(skirt)
 const sphere=new T.SphereGeometry(1,22,16)
 const mats={}
 function mat(k){
  if(!mats[k]){
   const m=mats[k]=new T.MeshStandardMaterial({roughness:.66,side:T.DoubleSide})
   if(k.startsWith('#'))m.color.set(k);else bind(m,k)
  }
  return mats[k]
 }
 function oval(group,k,x,y,z,a,b,c,angle=0){
  const o=new T.Mesh(sphere,mat(k));o.scale.set(a,b,c);o.position.set(x,y,z);o.rotation.z=angle;group.add(o);return o
 }
 for(const s of [-1,1]){
  oval(hair,'roots',s*.303,.46,-.159,.166,.157,.157)
  for(let j=-1;j<=1;j++)oval(hair,j===0?'roots':'ends',s*(.315+.061*j),.467-.02*j,-.125,.082,.137,.12,s*-.42)
  oval(hair,'bow',s*.312,.358,-.106,.103,.039,.111,s*-.25)
  const lock=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([
   [s*.316,.36,-.13],[s*.396,.227,-.12],[s*.331,.088,-.09],[s*.394,-.044,-.097],[s*.427,.003,-.105]
  ].map(a=>new T.Vector3(...a))),32,.049,12,false),new T.MeshStandardMaterial())
  const p=lock.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const u=Math.floor(i/13)/32,center=lock.geometry.parameters.path.getPointAt(u)
   const point=new T.Vector3().fromBufferAttribute(p,i).lerp(center,u**4)
   p.setXYZ(i,...point.toArray())
  }
  gradient(lock,-.04,.29,1);hair.add(lock)
 }
 // Pleated double skirt, separate piping and raised floral embroidery.
 function tier(r1,r2,y1,y2,k){
  const pos=[],idx=[],N=120
  for(let j=0;j<=8;j++)for(let i=0;i<N;i++){
   const a=i*2*PI/N,u=j/8,r=(r1+(r2-r1)*u)*(1+.042*cos(a*16))
   pos.push(r*sin(a),y1+(y2-y1)*u+.011*sin(a*8),r*cos(a)*.8)
   const n=j*N+i,t=j*N+(i+1)%N
   if(j)idx.push(n,t,n-N,t,t-N,n-N)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
  skirt.add(new T.Mesh(geo,mat(k)))
 }
 tier(.185,.471,.067,-.348,'cloth');tier(.465,.481,-.328,-.35,'edge')
 tier(.176,.447,.057,-.22,'cloth');tier(.437,.456,-.203,-.223,'edge')
 tier(.19,.239,.09,.018,'edge')
 function flower(parent,size,petals){
  for(let j=0;j<8;j++){
   const a=j*PI/4
   oval(parent,petals,sin(a)*size*.66,cos(a)*size*.66,0,size*.248,size*.46,.009,-a)
  }
  oval(parent,'#ffa614',0,0,.008,size*.41,size*.41,.014)
 }
 for(let i=0;i<16;i++){
  const a=i*PI/8,group=new T.Group()
  group.position.set(.416*sin(a),-.143,.332*cos(a))
  group.rotation.order='YXZ';group.rotation.y=a;group.rotation.x=-.57
  skirt.add(group);flower(group,.036,'pattern')
 }
 const badge=new T.Group();skirt.add(badge);badge.position.set(0,.058,.201);flower(badge,.066,'#ffcd25');badge.children[8].material=mat('#9c4b24')
 return v=>{
  hair.visible=!!v.hair;waves.visible=!v.hair;skirt.visible=!!v.dress
  const bag=get('Daisy_bag');if(bag)bag.visible=!v.dress
  for(const fn of jobs)fn(v)
 }
}
