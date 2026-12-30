// Timeline in seconds. The first lamp sequence starts after the opening.
export const openingLength=7.5,closingLength=10
export function ease(t,a,b){
 const k=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return k*k*(3-2*k)
}
export function opening(t){
 return {
  swing:ease(t,0,3.6),wide:ease(t,3.15,openingLength),
  text:t<2.6?'Mimi • Lihat! Spark terjebak dalam pusaran!':t<5?'Spark • Aku takut… Tolong aku!':'Mimi • Tiru cahaya lentera untuk menolong Spark!'
 }
}
export function ending(t){
 const spin=ease(t,3.7,7.1)
 return {
  flight:ease(t,1.3,4.15),spin,
  flare:ease(t,4.45,5.24)*(1-ease(t,5.56,6.46)),
  gown:t>=5.4,
  text:t<2.3?'Mimi • Anginnya reda! Spark bebas!':t<4.5?'Spark • Kamu menolongku!':t<7.25?'Spark • Ini hadiah untukmu…':'Mimi • Wah, Gaun Peri! Kuningnya bersinar lagi!'
 }
}
