import * as T from './three.js'
import {piece} from './blaze.js'

export function bloom(parent,color){
 const group=new T.Group()
 parent.add(group)
 for(let j=0;j<6;j++){
  const a=j*Math.PI/3
  const petal=piece(group,color,.54*Math.sin(a),.54*Math.cos(a),0,.35,.52,.22)
  petal.rotation.z=-a
  petal.material.emissive.setHex(color);petal.material.emissiveIntensity=.27
 }
 piece(group,0xffb41e,0,0,.21,.42,.42,.23)
 for(let i of [-1,1])piece(group,0x4c244b,i*.15,.045,.432,.038,.072,.04)
 return group
}

export function missionArt(parent){
 const icons={}
 for(let i of [1,2,3,4,7]){
  const g=new T.Group();parent.add(g);icons[i]=g
  if(i===1||i===7){
   piece(g,0xff82ae,0,-.91,0,.58,.68,.48)
   piece(g,0xfff5da,0,-.91,.29,.43,.5,.22)
   for(const side of [-1,1]){
    piece(g,0xff80ae,side*.55,-.86,.15,.19,.33,.2).rotation.z=side*.55
    piece(g,0xff94bd,side*.32,-1.45,.15,.29,.18,.36)
   }
   for(const s of [-1,1]){
    piece(g,0xff8bb8,s*.29,.76,0,.21,.56,.22).rotation.z=-s*.18
    piece(g,0xffcfda,s*.29,.77,.144,.11,.4,.09).rotation.z=-s*.18
   }
   piece(g,0xff91bf,0,0,0,.84,.72,.66)
   for(const s of [-1,1]){
    piece(g,0x45244b,s*.29,.04,.61,.093,.147,.066)
    piece(g,0xffffff,s*.29-.02,.1,.667,.028)
    piece(g,0xff518e,s*.46,-.15,.53,.114,.063,.053)
   }
   piece(g,0x932855,0,-.11,.66,.075,.05,.05)
   bloom(g,0xfff2e0).position.set(.57,.5,.35);g.children.at(-1).scale.setScalar(.26)
  }else if(i===2){
   for(const s of [-1,1])piece(g,s===1?0x5ddb57:0x0ba175,.37*s,.2,0,.36,.86,.2).rotation.z=-s*.6
   piece(g,0x166e49,0,-.42,0,.065,.56,.08)
   piece(g,0x78ebff,.35,.23,.18,.19)
  }else if(i===3)bloom(g,0xffdb22)
  else{
   piece(g,0x31beff,0,0,0,.6,.61,.6)
   piece(g,0x31beff,0,.62,0,.56,1.02,.56,new T.ConeGeometry(1,1,32))
   piece(g,0xcaffff,-.21,.19,.52,.115,.19,.07)
  }
 }
 return icons
}
