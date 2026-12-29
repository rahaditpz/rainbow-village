import * as T from './three.js'
import {piece} from './blaze.js'
export function squirrel(){
 const f=new T.Group(),head=new T.Group(),tail=new T.Group()
 f.add(head,tail);head.position.set(0,1.15,.34)
 const coat=0xff6236,cream=0xffefcb,brown=0x381630
 piece(f,coat,0,.58,0,.51,.56,.46);piece(f,cream,0,.54,.28,.36,.43,.29)
 piece(head,coat,0,0,0,.71,.57,.54)
 for(const s of [-1,1]){
  piece(f,brown,s*.26,.14,.13,.19,.15,.24)
  piece(f,coat,s*.47,.61,.17,.165,.26,.14).rotation.z=s*.31
  piece(head,coat,s*.49,.47,0,.208,.265,.14)
  piece(head,cream,s*.49,.47,.08,.14,.18,.09)
  piece(head,cream,s*.235,-.171,.36,.36,.25,.19)
  piece(head,brown,s*.288,.035,.51,.092,.118,.06)
  piece(head,0xffffff,s*.288-.018,.08,.565,.034)
  piece(head,0xff9197,s*.436,-.121,.506,.07,.05,.027)
 }
 piece(head,brown,0,-.12,.55,.079,.055,.04)
 piece(head,cream,0,-.25,.552,.073,.07,.023,new T.BoxGeometry(2,2,2))
 const curve=new T.CatmullRomCurve3([[0,.3,-.18],[-.42,.64,-.47],[-.8,1.61,-.63],[-.32,1.86,-.72],[0,1.56,-.66],[-.33,1.34,-.65]].map(a=>new T.Vector3(...a)))
 piece(tail,0xff8830,0,0,0,1,1,1,new T.TubeGeometry(curve,36,.272,12))
 piece(tail,cream,-.33,1.34,-.65,.27)
 f.wave=t=>{tail.rotation.z=.32+.15*Math.sin(t*3);head.rotation.z=.09*Math.cos(t*2)}
 return f
}
