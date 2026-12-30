import {fairyFashion,palettes} from './fairy-fashion.js?v=smooth4'
import {autumn} from './gusty-dress.js'
import * as T from './three.js'
export const hairNames=['Ombak','Cepol','Kepang','Kuncir','Bob','Tinggi']
export const motifs=['Bunga','Bintang','Mutiara']
const lengths={hair:hairNames.length,dress:5,scarf:2,motif:motifs.length+1}
export const base={light:"#ffdb4b",scarf:1,silk:"#ff731c",motif:0,hair:0,dress:1,roots:'#773cb9',ends:'#c06bdf',cloth:'#ffbf26',edge:'#fff4d9',pattern:'#fffefa',boot:'#9357cd',trim:'#ffe090',bow:'#ff4492',star:'#ffca20'}
export const key='rv:mentari:study:1'
export function clean(raw){
 const v={...base}
 for(const k of Object.keys(base)){
  if(typeof base[k]==='number'){if(Number.isInteger(raw?.[k])&&raw[k]>=0&&raw[k]<lengths[k])v[k]=raw[k]}
  else if(/^#[a-f0-9]{6}$/i.test(raw?.[k]))v[k]=raw[k]
 }
 return v
}
export function gustyDress(look){
 return {...clean(look),dress:2,motif:3,cloth:'#ff8735',edge:'#ffd15c',pattern:'#fff5ce'}
}
export function forestLook(look,dress){
 const [cloth,edge,pattern,light]=palettes[dress-3]
 return {...clean(look),dress,scarf:0,cloth,edge,pattern,light}
}
export function saved(){
 try{return clean(JSON.parse(localStorage.getItem(key)))}catch{return clean()}
}
const {sin,cos,PI}=Math
export function wardrobe(root,compact=false){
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
    // Keep the old piping and buckle. Replace the stitched flowers with selectable motifs.
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),p=g.attributes.position
    const keep=[]
    for(let i=0;i<p.count;i+=3){
     const y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3
     if(y<-.222||y>-.12)keep.push(i,i+1,i+2)
    }
    g.setIndex(keep);o.geometry=g
    if(id==='fff5ee'){bind(m,'edge');jobs.push(v=>o.visible=!v.dress)}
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
 // IDs 0 and 1 belong to existing saved looks. New cuts share the animated head.
 const cuts=hairNames.map(()=>new T.Group())
 cuts[0]=waves;cuts[1]=hair
 head.add(...cuts.slice(2))
 function strand(parent,points,widths,top,bottom,brightness=1){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  const g=new T.TubeGeometry(path,36,14/100,14,false)
  const p=g.attributes.position,center=new T.Vector3(),v=new T.Vector3()
  for(let i=0;i<=36;i++){
   const t=i/36,u=t*(widths.length-1),n=Math.floor(u)
   const r=T.MathUtils.lerp(widths[n],widths[n+1]??widths[n],u-n)
   path.getPointAt(t,center)
   for(let j=0;j<=14;j++){
    const k=i*15+j
    v.fromBufferAttribute(p,k).sub(center).multiplyScalar(r/.14).add(center)
    p.setXYZ(k,v.x,v.y,v.z)
   }
  }
  g.computeVertexNormals()
  const o=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.62,side:T.DoubleSide}))
  gradient(o,bottom,top,brightness);parent.add(o)
 }
 const [,,braids,twins,bob,high]=cuts
 for(const s of [-1,1]){
  // Alternating loops frame the face, with ribbons at the ends.
  for(let i=0;i<10;i++){
   const t=i/9,side=i%2?1:-1
   const loop=oval(braids,'roots',s*(.262+.062*sin(t*2.45)+.012*side),.326-.057*i,.085+.044*t,.05,.078,.055,.49*s*side)
   loop.material=mat(i<6?'roots':'ends')
  }
  oval(braids,'bow',s*.304,-.239,.13,.058,.024,.054)
  oval(braids,'star',s*.304,-.239,.181,.022,.023,.016)
  strand(braids,[[s*.304,-.23,.13],[s*.315,-.319,.124],[s*.371,-.39,.124]],[.02,.06,.001],-.3,-.39)
  for(const j of [0,1]){
   strand(twins,[[s*.21,.331,-.13],[s*.407,.351,-.14],[s*(.48-.08*j),.17,-.13-.12*j],[s*(.435-.1*j),-.06,-.12-.16*j],[s*(.475-.08*j),-.249-.035*j,-.16-.117*j],[s*(.58-.26*j),-.318-.11*j,-.11-.12*j]],[.035,.114,.127,.094,.07,.001],.25,-.34,1+.16*j)
  }
  oval(twins,'bow',s*.319,.345,-.14,.042,.123,.122,.36*s)
  // Round bob with curved ends under the ears.
  strand(bob,[[s*.21,.42,-.1],[s*.261,.265,-.054],[s*.27,.098,-.059],[s*.247,-.042,-.031],[s*.187,-.078,.014]],[.024,.086,.097,.074,.002],.24,-.09)
 }
 const cap=oval(bob,'roots',0,.151,-.176,.329,.295,.203)
 cap.geometry=cap.geometry.clone()
 cap.material=cap.material.clone()
 gradient(cap,-.9,.43,1)
 oval(high,'bow',.09,.59,-.194,.147,.095,.135,-.47)
 for(const j of [0,1,2]){
  strand(high,[[.075,.58,-.19],[.202,.706,-.26],[.348+.041*j,.59,-.309],[.395+.04*j,.29,-.347-.07*j],[.33+.067*j,.086,-.4-.083*j],[.406+.047*j,-.166+.055*j,-.418],[.514+.067*j,-.12+.05*j,-.358]],[.045,.103,.146,.125,.099,.07,.001],.49,-.131,1+.12*j)
 }
 // Pleated double skirt, separate piping and raised floral embroidery.
 function tier(r1,r2,y1,y2,k,parent=skirt,flutter=0){
  const pos=[],idx=[],N=120
  for(let j=0;j<=8;j++)for(let i=0;i<N;i++){
   const a=i*2*PI/N,u=j/8,r=(r1+(r2-r1)*u)*(1+.042*cos(a*16))
   pos.push(r*sin(a),y1+(y2-y1)*u+.011*sin(a*8)+flutter*(.5+.5*cos(6*a+u*2)),r*cos(a)*.8)
   const n=j*N+i,t=j*N+(i+1)%N
   if(j)idx.push(n,t,n-N,t,t-N,n-N)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
  parent.add(new T.Mesh(geo,mat(k)))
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
 const starShape=new T.Shape()
 for(let i=0;i<10;i++){
  const a=i*PI/5,r=i%2?.51:1
  starShape[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
 }
 starShape.closePath()
 const starGeo=new T.ExtrudeGeometry(starShape,{depth:.12,bevelSize:.04,bevelThickness:.04,bevelSegments:2})
 const spiral=new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:32},(_,i)=>{
  const a=i*.34,r=.004+.0012*i
  return new T.Vector3(r*Math.cos(a),r*Math.sin(a),.01)
 })),42,.0055,6,false)
 const gusty=new T.Group(),scarf=new T.Group()
 scarf.name='Selendang'
 torso.add(gusty,scarf)
 autumn(gusty,mat,bind)
 for(const side of [-1,1]){
  oval(scarf,'silk',side*.094,.29,.145,.13,.045,.065,side*.32)
 }
 oval(scarf,'silk',0,.32,0,.228,.063,.192)
 oval(scarf,'silk',-.15,.276,.17,.074,.068,.048)
 oval(scarf,'#ffe68a',-.15,.276,.214,.035,.035,.012)
 for(let j=0;j<2;j++){
  const tail=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([
   [-.15,.26,.17],[-.245,.197,.217],[-.276-j*.07,.115,.23-j*.05],[-.302-j*.128,-.08+j*.1,.317-j*.12]
  ].map(a=>new T.Vector3(...a))),24,.042,10,false),mat('silk'))
  scarf.add(tail);tail.name="Short"
 }
 const ribbons=new T.Group()
 scarf.add(ribbons)
 for(const s of [-1,1]){
  const g=new T.PlaneGeometry(1,1,30,4),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const t=p.getX(i)+.5,h=p.getY(i)
   p.setXYZ(i,-.156-.62*t+.048*Math.abs(h)*t,
    .29+.076*sin(6*t)+(.087+s*.082)*t+.092*h,
    .18-.18*t+.03*sin(9*t)+.028*h*h)
  }
  g.computeVertexNormals();ribbons.add(new T.Mesh(g,mat('silk')))
 }
 const patterns=[0,1,2].map(d=>[...motifs,'Pusaran'].map((_,index)=>{
  const group=new T.Group()
  torso.add(group)
  for(let i=0;i<16;i++){
   const a=i*PI/8,spot=new T.Group()
   const r=d===2?.485:d?.412:.362
   spot.position.set(r*sin(a),d===2?-.21:d?-.143:-.18,(d===2?.86:d?.8:.79)*r*cos(a))
   spot.rotation.order='YXZ';spot.rotation.y=a;spot.rotation.x=-.57
   group.add(spot)
   if(index===0)flower(spot,.035,'pattern')
   if(index===1){
    const star=new T.Mesh(starGeo,mat('pattern'))
    star.scale.setScalar(.047);spot.add(star)
   }
   if(index===3)spot.add(new T.Mesh(spiral,mat('pattern')))
   if(index===2){
    oval(spot,'pattern',0,0,0,.028,.028,.025)
    oval(spot,'#ffffff',-.009,.01,.021,.007,.007,.005)
   }
  }
  return group
 }))
 const badge=new T.Group();skirt.add(badge);badge.position.set(0,.058,.201);flower(badge,.066,'#ffcd25');badge.children[8].material=mat('#9c4b24')
 const forest=[]
 let active
 function apply(v){
  active=null
  if(v.dress===3||v.dress===4){
   if(!forest[v.dress]){
    const item=fairyFashion(v.dress===4,compact&&v.dress===3)
    torso.add(item.root)
    forest[v.dress]=item
   }
   active=forest[v.dress]
   active.dye(0,v.cloth)
   active.dye(1,v.edge)
   active.dye(2,v.pattern)
   active.dye(3,v.light)
   active.update(0)
   // Match the original GLB bodice and collar to the outer layers.
   v={...v,cloth:v.dress===4?v.edge:v.pattern,edge:v.dress===4?v.cloth:v.edge}
  }
  forest.forEach(item=>item.root.visible=item===active)
  cuts.forEach((group,i)=>group.visible=i===v.hair)
  patterns.forEach((row,d)=>row.forEach((group,i)=>group.visible=d===v.dress&&i===v.motif))
  skirt.visible=v.dress===1
  gusty.visible=v.dress===2
  scarf.visible=!!v.scarf
  ribbons.visible=v.dress===2
  for(const tail of scarf.children)if(tail.name==='Short')tail.visible=!ribbons.visible
  const bag=get('Daisy_bag');if(bag)bag.visible=!v.dress
  for(const fn of jobs)fn(v)
 }
 apply.update=t=>active?.update(t)
 return apply
}
