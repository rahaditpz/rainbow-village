import * as T from './three.js'
const sphere=new T.SphereGeometry(1,20,14), tip=new T.ConeGeometry(1,1,16), crystal=new T.OctahedronGeometry()
export function piece(parent,color,x,y,z,w,h=w,d=w,g=sphere){
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.58}))
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
}
export function fox(big){
 const root=new T.Group(),head=new T.Group(),tails=[]
 root.add(head);head.position.set(0,1.14,.41)
 const red=big?0xcb2443:0xff6236,orange=0xff8830,cream=0xffefc7,ink=0x381630
 piece(root,red,0,.66,0,.57,.59,.76)
 piece(root,cream,0,.68,.46,.42,.46,.34)
 for(const s of [-1,1]){
  for(const z of [-.39,.4])piece(root,ink,.32*s,.25,z,.18,.25,.22)
  const ear=piece(head,red,s*.52,.55,0,.34,.9,.34,tip);ear.rotation.z=-s*.29
  piece(head,0xffb080,s*.53,.55,.15,.215,.67,.23,tip).rotation.z=ear.rotation.z
  piece(head,cream,s*.36,-.14,.33,.39,.24,.24).rotation.z=s*.22
  piece(head,ink,s*.305,.035,.548,.108,.158,.065).rotation.z=-s*(big?.3:0)
  piece(head,0xffffef,s*.305-.025,.093,.61,.043)
  piece(head,0xff9594,s*.48,-.115,.545,.092,.047,.042)
  if(big)piece(head,ink,s*.32,.22,.53,.18,.04,.055).rotation.z=s*.35
 }
 piece(head,red,0,.07,0,.74,.57,.558)
 piece(head,cream,0,-.16,.53,.255,.165,.19)
 piece(head,ink,0,-.098,.709,.076,.048,.042)
 piece(head,0xffcb4a,0,.383,.508,.142,.245,.105,crystal)
 piece(head,0xfff5b8,0,.385,.56,.088,.168,.072,crystal)
 for(let i=-1;i<=1;i++){
  const tail=new T.Group();root.add(tail);tails.push(tail);tail.position.set(0,.55,-.45)
  for(let k=0;k<10;k++){
   let f=k/9,r=.11+.235*Math.sin(f*Math.PI)
   piece(tail,k>7?cream:k>4?orange:red,0,f*1.87,-f*.77+.14*Math.sin(f*6),r,.26,r)
  }
 }
 root.wave=t=>{tails.forEach((p,i)=>{p.rotation.z=(i-1)*.92+.15*Math.sin(t*3+i);p.rotation.x=-.28+.12*Math.cos(t*2+i)});head.rotation.z=.07*Math.sin(t*2)}
 return root
}
