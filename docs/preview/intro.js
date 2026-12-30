// One clock per opening. Each shot has its own camera, speaker and caption.
export const openings=[
 {title:'Bab 1 · Pagi yang Kehilangan Warna',shots:[
  ['Mimi • Pagi ini desa kita penuh warna!',3.4],
  ['Mimi • Awas! Angin itu membawa pergi warna kita!',4],
  ['Mimi • Kakiku sakit… Tolong aku di dekat air mancur!',4.4]
 ]},
 {title:'Bab 2 · Pita yang Terbang',shots:[
  ['Blaze • Ada suara minta tolong dari kebun!',3.5],
  ['Gusty • Tolong! Aku terjebak di pusaran angin!',3.8],
  ['Mimi • Pita merah ini dari kebun. Ayo, ikuti jejaknya!',4.4]
 ]},
 {title:'Bab 3 · Malam Tanpa Lampu',shots:[
  ['Mimi • Lihat! Ada kunang-kunang di selendang Gusty!',3.8],
  ['Gusty • Ia terbang ke Hutan Peri. Kok semua lenteranya padam?',4.2],
  ['Mimi • Tiga peri kecil tersesat! Temui aku di air mancur, ya!',4.2]
 ]}
]
export function shotAt(id,time){
 const shots=openings[id].shots
 for(let i=0;i<shots.length;i++){
  const [line,length]=shots[i]
  if(time<length)return {i,line,u:time/length}
  time-=length
 }
 return null
}
