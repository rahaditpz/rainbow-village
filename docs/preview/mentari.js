import * as T from './three.js'
import {piece} from './blaze.js'
import {ground,obstacles} from './land.js?v=red1'
import {hunt,calm} from './thread.js'
import {bloom} from './garden.js?v=rpg1'
import {squirrel} from './squirrel.js'
const red=0xf33259,cream=0xffecc0,wood=0x773951,gold=0xffaf2a
const cube=new T.BoxGeometry(2,2,2)
function ribbon(parent,x,y,z){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z)
 for(const s of [-1,1]){
  piece(g,red,s*.37,0,0,.42,.28,.15).rotation.z=s*.34
  piece(g,red,s*.23,-.37,-.03,.126,.44,.08,cube).rotation.z=s*.35
 }
 piece(g,gold,0,0,.14,.2)
 return g
}
function spool(g,c){
 piece(g,c,0,0,0,.4,.52,.4,cube)
 for(const s of [-1,1])piece(g,cream,0,s*.51,0,.5,.07,.5,cube)
 for(let i=0;i<5;i++)piece(g,c,0,.19*i-.38,0,.48,.11,.48)
}
export function garden(scene){
 const root=new T.Group();scene.add(root)
 function at(i){
  const [,,x,z]=hunt[i],g=new T.Group()
  root.add(g);g.position.set(x,ground(x,z),z);return g
 }
 const hut=at(4),house=new T.Group();hut.add(house);house.position.z=-5
 obstacles.push([-126,1,2.77,ground(-126,1)+6,-10])
 piece(house,cream,0,2,0,3.5,2.65,2.5,cube)
 piece(house,red,0,5.45,0,6,3,5,new T.ConeGeometry(1,1,4)).rotation.y=Math.PI/4
 piece(house,wood,0,1.5,2.54,.86,1.7,.12,cube)
 for(const s of [-1,1]){
  piece(house,0x76d8ed,s*2.18,2.25,2.6,.8,.8,.13,cube)
  piece(house,wood,s*2.18,2.25,2.77,.05,.81,.04,cube)
  piece(house,wood,s*2.18,2.25,2.77,.81,.05,.04,cube)
  const flower=bloom(house,gold);flower.position.set(s*2.4,1,3);flower.scale.setScalar(.52)
 }
 for(let i=-5;i<=5;i++)piece(house,i%2?cream:red,i*.64,3.58,3,.38,.31,.82)
 ribbon(house,0,4.95,3.16).scale.setScalar(1.42)
 const lili=new T.Group();hut.add(lili)
 piece(lili,0x9643b9,0,.68,0,.56,.62,.47)
 piece(lili,cream,0,1.42,0,.68,.53,.55)
 for(const s of [-1,1]){
  piece(lili,cream,s*.41,1.89,0,.23,.25,.16)
  piece(lili,wood,s*.26,1.45,.515,.065,.088,.044)
  piece(lili,0xff9ab6,s*.38,1.3,.44,.088,.048,.05)
  piece(lili,cream,s*.47,.79,.2,.16,.21,.18)
 }
 piece(lili,wood,0,1.31,.552,.07,.05,.04)
 ribbon(lili,0,1,.48).scale.setScalar(.38)
 const hat=piece(lili,red,0,1.92,0,.59,.21,.51);hat.rotation.z=.2
 const marker=new T.Group();root.add(marker)
 const bow=ribbon(marker,0,0,0)
 const cloth=new T.Group();marker.add(cloth);spool(cloth,red)
 const bramble=at(3)
 for(let i=-3;i<=3;i++){
  piece(bramble,0x564063,0,.57,i*.65,.74,.83,.59)
  piece(bramble,0x92384e,0,1.45,i*.65,.24,.9,.22,new T.ConeGeometry(1,1,6)).rotation.z=.52
 }
 const flag=ribbon(marker,0,.94,0)
 const ring=piece(root,cream,0,0,0,1,1,1,new T.TorusGeometry(2.45,.105,8,48));ring.rotation.x=-Math.PI/2
 const boss=at(13),gusty=squirrel();boss.add(gusty)
 const swirls=Array.from({length:4},(_,i)=>piece(boss,i%2?cream:gold,0,0,0,1,1,1,new T.TorusGeometry(1.1+i*.23,.055,8,46)))
 const breeze=new T.Group();root.add(breeze)
 for(let i=0;i<10;i++){
  const leaf=piece(breeze,i%2?0xffbf54:0xf77628,0,0,0,.165,.048,.08)
  leaf.rotation.z=i
 }
 const star=bloom(root,gold);star.scale.setScalar(.42)
 return (n,t,yaw,x,z,wind)=>{
  root.visible=n>=0;if(!root.visible)return
  const [,,a,b]=hunt[n]
  bramble.visible=n===3
  breeze.visible=wind>0
  if(wind>0){
   breeze.position.set(x,ground(x,z),z)
   breeze.children.forEach((leaf,i)=>{
    const a=t*4+i*2.4,r=1+(2-wind)*1.2
    leaf.position.set(Math.cos(a)*r,2-wind+.15*i,Math.sin(a)*r)
   })
  }
  lili.rotation.y=Math.atan2(x+126,z-6)
  lili.position.y=.06*Math.sin(t*3)
  boss.visible=n>=4&&n<14
  gusty.wave(t);gusty.rotation.y=yaw
  const h=n===13&&calm(t)?1.1:3.1+.6*Math.sin(3*t)
  gusty.position.y=h
  swirls.forEach((o,i)=>{
   o.rotation.set(Math.PI/2+.35*Math.sin(t*3+i),.25*Math.cos(t*2+i),t)
   o.position.y=h+.4+i*.48
  })
  marker.visible=n<=2||n>=5&&n<=7
  bow.visible=n===0;cloth.visible=!bow.visible;flag.visible=n>=5
  flag.rotation.z=calm(t)?0:1.4+.2*Math.sin(t*24)
  ring.visible=n>=5&&n<=7||n>=10&&n<=13
  ring.material.color.setHex(calm(t)?0x43fb90:0xff614b)
  ring.material.emissive.setHex(calm(t)?0x088939:0x891209)
  star.visible=a!==undefined
  if(star.visible){
   const y=ground(a,b)
   marker.position.set(a,y+1.48+.12*Math.sin(t*3),b);marker.rotation.y=yaw
   ring.position.set(a,y+.24,b)
   star.position.set(a,y+(n===13?h+2.8:3.24)+.14*Math.sin(t*3),b);star.rotation.y=yaw
  }
 }
}
