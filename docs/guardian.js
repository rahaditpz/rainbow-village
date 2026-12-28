// The front UVs are projected from Fashion Studio's 100-unit face drawing.
let faceMap
function faceAtlas(T){
 if(faceMap)return faceMap
 const packed=atob(guardianFace),pixels=new Uint8Array(512*512*4)
 for(let i=0,j=0;i<packed.length;i+=5){
  let n=packed.charCodeAt(i)+256*packed.charCodeAt(i+1)
  while(n--){
   pixels[j++]=packed.charCodeAt(i+2);pixels[j++]=packed.charCodeAt(i+3)
   pixels[j++]=packed.charCodeAt(i+4);pixels[j++]=255
  }
 }
 faceMap=new T.DataTexture(pixels,512,512)
 faceMap.colorSpace=T.SRGBColorSpace
 faceMap.magFilter=T.LinearFilter;faceMap.minFilter=T.LinearMipmapLinearFilter
 faceMap.generateMipmaps=true;faceMap.needsUpdate=true
 return faceMap
}
function makeCheeks(T){
 const g=new T.SphereGeometry(1,40,48,0,Math.PI)
 const {position:v,uv}=g.attributes
 for(let j=0;j<v.count;j++){
  const x=v.getX(j),y=v.getY(j),z=v.getZ(j)
  const widen=1+.105*Math.max(-y,0)
  v.setXYZ(j,x*widen,y,z*(1+.14*(1-z*z)))
  uv.setXY(j,.5+x*widen*.515,.542-y*.491)
 }
 g.computeVertexNormals()
 return g
}
// Keep the hero readable in twilight without changing the lighting of the village.
function storyInk(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  float edge = 1.0 - abs(normal.z);
  float key = dot(normal, normalize(vec3(-.4,.73,.59)));
  float soft = .65 + .41 * smoothstep(-.42,.68,key);
  float glow = smoothstep(.42,.76,edge)*(1. - smoothstep(.76,.97,edge));
  vec3 paint = diffuseColor.rgb * soft + vec3(.17,.10,.21)*glow;
  outgoingLight = mix(paint, outgoingLight, .13);
  outgoingLight = mix(outgoingLight, vec3(.05,.012,.062), .96*smoothstep(.66,.80,edge));
  #include <opaque_fragment>
 `)
}
function hairColor(a,h){
 return a[3]||tale.tint||['#ff689f','#ad75fa','#ff98b4','#f68f4d','#7964da','#ef6598'][h]||'#ff689f'
}
function hairShade(color,to,amount){
 return '#'+new THREE.Color(color).lerp(new THREE.Color(to),amount).getHexString()
}
// Share the static Blender geometry across all outfits. Positions use signed 1/4000 units.
const lockMeshes=new Map()
function lockGeometry(name){
 if(lockMeshes.has(name))return lockMeshes.get(name)
 const bytes=Uint8Array.from(atob(lockData[name]),c=>c.charCodeAt(0))
 const n=new Uint16Array(bytes.buffer,0,1)[0]
 const g=new THREE.BufferGeometry()
 g.setAttribute('position',new THREE.Float32BufferAttribute(Float32Array.from(new Int16Array(bytes.buffer,2,3*n),x=>x/4000),3))
 g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes.buffer,2+6*n),1))
 g.computeVertexNormals()
 lockMeshes.set(name,g)
 return g
}
// Local coordinates in world units. Only the leg and shoulder pivots swing.
function guardianRig({T,body,feet,place,ball,cyl,shape,batch,cols,hair,age,style,hat,cut=0}){
if(age===0)return hybridRig(arguments[0])
const teen=age===2,young=age===1,skin='#ffebe4',gold='#ffbf36',milk='#fff8f4',ink='#392044'
const [dress,boot,bow]=cols,root=place(body,0,0,0),arms=[],wings=[],own=[]
const leg=[.535,.91,1.32][age],waist=leg+[.215,.35,.44][age],neck=waist+[.38,.47,.60][age],r=[.564,.48,.37][age],cy=neck+r*.88
const V=(x,y,z)=>new T.Vector3(x,y,z)
function custom(parent,g,c,x=0,y=0,z=0){
 own.push(g)
 return shape(parent,g,c,x,y,z,1,1,1)
}
function strand(parent,c,points,radius){
 const curve=new T.CatmullRomCurve3(points.map(v=>V(...v)))
 return custom(parent,new T.TubeGeometry(curve,Math.max(8,points.length*3),radius,8,false),c)
}
const badge=new T.Shape()
for(let i=0;i<10;i++){let a=i*Math.PI/5,d=i%2?.52:1;badge[i?'lineTo':'moveTo'](Math.sin(a)*d,Math.cos(a)*d)}
badge.closePath()
const starGeo=new T.ExtrudeGeometry(badge,{depth:.14,bevelEnabled:false})
own.push(starGeo)
function sparkle(p,x,y,z,k,c=gold){return shape(p,starGeo,c,x,y,z,k,k,k)}
function flare(p,c,y,hi,top,bottom,z=0){
 return custom(p,new T.CylinderGeometry(top,bottom,hi,32),c,0,y,z)
}
const skull=place(root,0,cy,.03);skull.scale.set(r*1.10,r*.956,r);skull.rotation.x=-.078
const silk=place(root,0,cy,.03)
silk.scale.setScalar(r)
function lock(key,a=1,length=1,color=hair){
 const geometry=lockGeometry(key)
 // Keep mirror transforms on groups, outside the instancing pass.
 const pivot=place(key==='part'?skull:silk,0,0,0)
 pivot.scale.x=a
 const part=shape(pivot,geometry,color,0,0,0,1,length,1)
 return part
}
const highlight=hairShade(hair,'#fff1fb',.29)
if(cut===5||young&&!cut)lock('high')

const sphere=new T.SphereGeometry(1,32,24);own.push(sphere)
shape(skull,sphere,hair,0,.178,-.19,1.111,1.039,.967)
shape(skull,sphere,skin,0,.001,.138,.966,.925,.53)
const visage=custom(skull,makeCheeks(T),'white',0,.001,.14)
visage.scale.set(.97,.93,.85)
visage.material=new T.MeshLambertMaterial({map:faceAtlas(T)})
own.push(visage.material)
ball(root,skin,0,neck,0,.124,.18,.124)
for(let a of [-1,1]){
 lock('part',a)
 strand(skull,highlight,[[a*.285,.854,.886],[a*.396,.765,.91],[a*.444,.742,.904]],.019)
 ball(skull,skin,a*.93,-.144,.13,.145,.2,.13)
 if(cut===0)for(let j=0;j<16;j++){
  let u=j/15, x=a*(.16+.73*Math.sin(1.65*u)),y=.765-1.84*u*u,z=.784-.38*u
  ball(skull,j%2?hair:highlight,x,y,z,.112,.139,.12).rotation.z=a*(j%2?.55:-.55)
 }
 if(cut===0)ball(skull,gold,a*.89,-1.08,.407,.094,.094,.09)
 if(cut===1){
  lock('twin',a,teen?1.68:young?1.19:1)
  ball(skull,ink,a*1.024,.61,-.15,.125,.284,.1).rotation.z=-a*.49
  sparkle(skull,a*1.086,.53,.091,.134,bow)
 }
 if(cut===2){
  lock('bob',a)
  for(let j=0;j<3;j++)ball(skull,hair,a*(.13+j*.254),.631,.718-j*.053,.235,.344,.23)
 }
 if(cut===3){
  lock('curl',a)
  shape(skull,sphere,hair,a*.834,.805,-.301,.428,.428,.423)
  sparkle(skull,a*.98,.664,.126,.173,gold)
 }
 if(cut===4||teen&&!cut){
 const len=teen?1.48:young?.97:.68
 lock('wave',a,len)
 const sheen=place(silk,0,0,0)
 sheen.scale.set(a,len,1)
 strand(sheen,highlight,[[1.06,-.94,-.18],[1.27,-1.41,-.14],[1.07,-2.12,-.18],[1.31,-2.68,-.138],[1.56,-2.66,-.217]],.028)
}
 if(!age&&!cut)ball(silk,hair,.54*a,-.59,-.51,.54,1.43,.55)
 if(!teen){
  const high=young&&!cut||cut===5
  const ribbon=new T.Shape()
  ribbon.moveTo(0,.055);ribbon.bezierCurveTo(.165,.198,.365,.277,.333,.077)
  ribbon.bezierCurveTo(.346,-.183,.348,-.2,0,-.062)
  const wing=custom(skull,new T.ExtrudeGeometry(ribbon,{depth:.05,bevelThickness:.024,bevelSize:.019,bevelSegments:3}),bow,high?.39:.58,high?1.01:.445,high?.59:.94)
  wing.scale.x=a
 }
 let foot=place(body,a*(teen?.137:.161),leg,0);feet.push(foot)
 const k=age?.107:.121
 cyl(foot,young?'#53315f':skin,0,-leg*.41,0,k*.88,leg*.82)
 let tall=teen?.56:young?.31:.17
 cyl(foot,age?boot:milk,0,-leg+tall/2+.105,0,k*1.12,tall)
 cyl(foot,age?gold:bow,0,-leg+tall+.09,0,k*1.24,.034)
 ball(foot,boot,0,-leg+.134,.065,k*1.32,.13,.209)
 ball(foot,milk,0,-leg+.04,.062,k*1.37,.052,.214)
 sparkle(foot,0,-leg+(age?tall:.157),age?.132:.273,.068)
 const arm=place(body,a*.266,neck-.116,0);arms.push(arm)
 arm.rotation.z=a*(teen?.49:young?.36:.486)
 const l=teen?.83:young?.646:.411
 cyl(arm,age?milk:skin,0,-l*.5,0,.081,l)
 ball(arm,milk,0,-.056,0,.153,.165,.157)
 cyl(arm,age?gold:ink,0,-.201,0,.122,.025)
 if(!age){cyl(arm,milk,0,-.221,0,.119,.028);cyl(arm,ink,0,-.244,0,.12,.017);sparkle(arm,0,-.118,.154,.065,bow)}
 if(age)cyl(arm,bow,0,-l+.059,0,.095,.054)
 ball(arm,skin,0,-l-.029,0,.094,.126,.088)
 if(young)ball(root,boot,a*.235,neck-.14,-.06,.33,.147,.334).rotation.z=-a*.37
}
if(!teen){
 const high=young&&!cut||cut===5
 sparkle(skull,high?.4:.58,high?1.04:.445,high?.8:1.055,.17)
}
if(teen){
 let arc=[]
 for(let j=-3;j<=3;j++){
  const pt=[.29*j,1.27-.052*j*j,.54-.035*j*j]
  arc.push(pt);ball(skull,['#fe246c','#ff8a36','#ffef45','#58d99a','#36bdf9','#695ded','#cf68ff'][j+3],...pt,.13,.133,.13)
 }
 strand(skull,gold,arc,.059);sparkle(skull,0,1.43,.68,.235)
}
flare(root,dress,(neck+waist)/2,neck-waist,.299,.211)
if(age)ball(root,milk,0,neck-.12,.229,.147,.166,.056)
cyl(root,'#512747',0,waist+.024,0,.251,.096)
if(age)sparkle(root,0,neck-.121,.295,.109)
else for(let a of [-1,1]){
 const bib=new T.Shape()
 bib.moveTo(.01,0);bib.lineTo(.23,-.045);bib.lineTo(.138,-.177);bib.closePath()
 const collar=custom(root,new T.ExtrudeGeometry(bib,{depth:.018,bevelSize:.008,bevelThickness:.008}),milk,0,neck-.01,.306)
 collar.scale.x=a
 collar.rotation.y=a*.38
 collar.rotation.x=.13
}
if(age)sparkle(root,0,waist+.032,.26,.115)
else {
 custom(root,new T.BoxGeometry(.135,.087,.041),gold,0,waist+.025,.254)
 custom(root,new T.BoxGeometry(.09,.048,.012),'#e39325',0,waist+.025,.277)
}
const hem=leg-(age?.171:.032),radius=teen?.573:young?.47:.505
flare(root,dress,(waist+hem)/2,waist-hem,.234,radius)
cyl(root,age?milk:dress,0,hem-.019,0,radius,.062)
if(!age){
 cyl(root,ink,0,hem-.052,0,radius,.014)
 for(let i=0;i<10;i++){
  const seam=place(root,0,0,0);seam.rotation.y=(i+.5)*Math.PI/5
  strand(seam,hairShade(dress,ink,.3),[[0,waist,.237],[0,hem+.021,radius-.021]],.006)
 }
}
cyl(root,age?gold:milk,0,hem+.023,0,radius,.022)
const trimRoot=place(root,0,0,0)
for(let i=0;i<12;i++){
 const a=Math.PI*i/6
 const trim=place(trimRoot,0,hem+(age?.105:.079),0)
 trim.rotation.y=a
 const z=radius-(age?.04:.081)
 if(style===1)sparkle(trim,0,0,z,.045,gold)
 else if(style===2)ball(trim,milk,0,0,z,.032,.032,.032)
 else{
  for(let j=0;j<5;j++)ball(trim,milk,.031*Math.sin(j*1.257),.031*Math.cos(j*1.257),z,.024,.024,.027)
  ball(trim,gold,0,0,z+.024,.022,.022,.021)
 }
}
if(teen){
 for(let j=0;j<6;j++){
 const y=waist-.26-j*.255
 const train=custom(root,new T.CylinderGeometry(.28+j*.128,.49+j*.13,.4,32,1,true,1.05,Math.PI*2-2.10),[dress,'#ff92b7','#ffd8a6','#a7ece3','#a0b8ff','#dc9dfc'][j],0,y,-.09-j*.05)
 train.material=train.material.clone();train.material.side=T.DoubleSide;own.push(train.material)
 }
 for(let j=0;j<10;j++){
 let a=j*Math.PI/5
 let petal=place(root,0,waist,0);petal.rotation.y=a
 ball(petal,bow,0,-.132,.328,.13,.195,.054).rotation.x=-.64
 }
 for(let a of [-1,1]){
 const wing=place(body,0,neck-.22,-.62);wings.push(wing)
 const outline=new T.Shape()
 outline.moveTo(0,0);outline.bezierCurveTo(.22,.84,1.13,1.28,1.61,1.16);outline.bezierCurveTo(1.48,.23,.94,.14,.74,.04);outline.bezierCurveTo(1.5,-.68,.68,-1,0,0)
 const geo=new T.ShapeGeometry(outline,16),pos=geo.attributes.position,colors=[]
 for(let j=0;j<pos.count;j++)colors.push(...new T.Color('#fc9bee').lerp(new T.Color('#78edff'),Math.max(0,pos.getY(j))).toArray())
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.78,side:T.DoubleSide,depthWrite:false})
 own.push(geo,mat);wing.add(new T.Mesh(geo,mat))
 strand(wing,milk,outline.getPoints(14).map(v=>[v.x,v.y,0]),.015)
 for(let j=0;j<4;j++)sparkle(wing,.61+j*.21,.33+j*.17,.02,j%2?.042:.085,milk)
 wing.scale.x=a
 }
}
if(hat===2&&!teen)for(let a of [-1,1])ball(root,'#a6f4ff',a*.47,neck-.1,-.49,.22,.33,.11).rotation.z=-a*.76
if(hat===1&&!teen){cyl(skull,gold,0,1,0,1.28,.12);cyl(skull,'#e9943d',0,1.21,0,.81,.39)}
if(hat===3&&!teen)cyl(skull,gold,0,1.03,0,.76,.25)
if(hat===4)sparkle(skull,0,teen?1.99:1.58,0,.255)
// Combine rigid parts while keeping hair, feet and sleeves independently animated.
// Batch the skirt trim separately so the mirrored hair keeps its winding.
const palette=new Map()
body.traverse(o=>{
 if(!o.isMesh||!o.material.isMeshLambertMaterial)return
 const src=o.material
 if(!palette.has(src)){
  const copy=src.clone()
  copy.onBeforeCompile=storyInk;own.push(copy);palette.set(src,copy)
 }
 o.material=palette.get(src)
})
batch(trimRoot,true);batch(root,false);batch(skull,false);batch(silk,false)
return {dispose(){own.forEach(x=>x.dispose());body.traverse(o=>{if(o.isInstancedMesh)o.dispose?.()})},
tick(t,stride,fly){
 arms.forEach((o,j)=>o.rotation.x=(j?-1:1)*stride*.59)
 wings.forEach((o,j)=>o.rotation.y=(j?1:-1)*(.24+.22*Math.sin(t*(fly?8:3))))
 silk.rotation.z=.039*Math.sin(t*2.4)+stride*.062
 silk.rotation.x=.05+.13*Math.abs(stride)
}}
}

// The adventure uses one streaming audio element. The town keeps its custom player.
const themes={morning:'A Little Rainbow Morning',sea:'Seashell Dreams',stars:'A Thousand Little Stars',fairies:'Whispers of the Fairies',growing:'Growing Into Magic'}
let radio,regionSong='',pendingSong='',pendingAt=0,growthUntil=0
function soundscape(next,force=false){
 const now=performance.now()
 if(!next)growthUntil=0
 if(next&&now<growthUntil)next='growing'
 if(next!==pendingSong){pendingSong=next;pendingAt=now}
 if(!force&&(regionSong===next||now-pendingAt<800))return
 regionSong=next
 if(ctx)playMusic()
}
function resumeTheme(){if(regionSong&&!data.noMusic&&(!track||track.builtin))radio.play().catch(()=>{})}
function streamTheme(){
 if(radio)radio.pause()
 if(!regionSong||data.noMusic||document.hidden||track&&!track.builtin)return false
 if(!radio){
  radio=new Audio();radio.loop=true
  ctx.createMediaElementSource(radio).connect(musicGain)
  radio.onerror=()=>{if(regionSong){regionSong='';playMusic()}}
 }
 if(radio.dataset.song!==regionSong){
  radio.dataset.song=regionSong;radio.src='./sound/'+regionSong+'.m4a'
 }
 radio.play().catch(()=>{if(radio.paused&&regionSong)document.addEventListener('pointerdown',resumeTheme,{once:true})})
 return true
}

function grownPortrait({age,head,ink,hair,fill,line,grad,both,s,h,back}){
 const teen=age===2,shoe='var(--shoe)',dress='var(--gown)',bow='var(--bow)',gold='#ffcc59',skin='#ffe7dc'
 let out=grad('wing','#91edff','#f3afff')+grad('skirt','#ff96c8','#bb9aff')
 if(teen){
  out+='<g opacity=".8">'+both(line('M96 76C86 35 34 8 16 16Q16 48 56 64C11 87 56 109 92 80Z',fill('wing'),'white',2)+line('M90 73Q48 34 26 24M86 75Q42 85 47 78','none','white',2)+star(44,47,.25,'white')+star(31,32,.17,'white'))+'</g>'
  if(!h)out+=both(line('M100 12Q72 10 71 40C70 65 37 62 55 90Q63 98 42 108C67 124 77 94 85 102L100 87Z',fill('hair'),ink,1.2))
  out+=line('M87 78Q63 110 43 163L57 179Q100 166 143 179L157 163Q137 110 113 78Z',fill('skirt'),ink,1.2)
  ;['#a8c6ff','#9bf3e7','#fff8bd','#ffc7a0'].forEach((c,i)=>out+=both(line('M91 93L'+(51+i*2)+' '+(170-i*9)+'Q74 '+(163-i*8)+' 86 126Z',c,'#fff5d6',.8)))
 }else{
  if(!h)out+=line('M99 32C121 -18 165 9 158 51C156 73 189 74 168 99Q169 75 149 84C131 89 154 45 99 32Z',fill('hair'))
 }
 if(h)out+=group(teen?56:40,teen?7:13,teen?.44:.60,back)
 const y=teen?112:128
 out+=both(line('M84 '+y+'H99L95 182H82Z',teen?skin:'#653b73',ink,1.2)+line('M81 150L89 145L98 150L96 180Q102 195 90 194H74Q70 189 82 179Z',shoe,ink,1.25)+line('M82 151L89 146L97 151M74 191H97','none','#fff9df',2.4)+star(89,157,.29,gold)+star(83,182,.2,gold))
 const torso=both(line('M83 64Q68 77 54 93L44 96L48 98L42 105L50 104L56 99L86 79Z',skin,ink,1.2)+line('M82 57Q68 56 69 72L59 84L70 92L82 74Z','white',ink,1.2)+line('M62 82L72 89M70 72L79 76','none',gold,2))
 +line('M79 53H121L114 84Q129 95 137 116Q100 130 63 116Q71 95 86 84Z',dress,ink,1.4)
 +line('M87 54L100 77L113 54Z','white',ink,1)
 +line('M64 115Q100 128 136 115','none','white',4)
 +both(line('M86 82L60 107Q90 114 100 83Z',bow,gold,1.5)+line('M85 81L71 94Q89 98 100 82Z',dress,'white',1.3))
 +line('M85 81H115','none',ink,4)+star(100,82,.49,gold)+star(100,61,.33,gold)
 +[75,87,100,113,125].map(x=>s===2?circle(x,113,2.2,'white'):s===1?star(x,113,.17,'white'):flower(x,113,.16,'white')).join('')
 out+=teen?torso:'<g transform="translate(0 17)">'+torso+both(line('M100 62Q72 42 52 67Q79 83 100 62Z',shoe,gold,2))+star(100,62,.48)+'</g>'
 out+=group(teen?56:40,teen?7:13,teen?.44:.60,head)
 if(teen){
  out+=line('M78 19Q100 -3 122 19','none',gold,2.7)
  ;['#f64e82','#ff923d','#ffe432','#66db79','#47dfff','#516bfa','#b569ea'].forEach((c,i)=>out+=circle(79+7*i,8+(i-3)**2*1.14,2.55,c))
  out+=star(100,7,.31,gold)
 }else out+=line('M112 22Q91 -1 98 24L111 25Q134 39 127 10Z',bow)+star(112,21,.34)
 return out
}
