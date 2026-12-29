export const studios=[
 ['🎨','Color Lab',5,'Kumpulkan tiga bahan obat untuk Mimi.'],
 ['🧁','Sweet Bakery',6,'Buat merah muda di Color Lab.'],
 ['🐾','Pet Studio',13,'Selamatkan Blaze di Kuil Bara.'],
 ['🦄','Pony Studio',99,'Temukan pony di Bab 2 nanti.'],
 ['👗','Fashion Studio',99,'Tunggu festival peri di Bab 3.'],
 ['🔮','Magic Lab',99,'Ramuan ajaib hadir di Bab 4.']
]
export const unlocked=(chapter,i)=>Number.isInteger(chapter)&&chapter>=studios[i]?.[2]&&chapter<=13
export const studioSlot=[0,1,5,4,3]
export const palette=['#ff6236','#ff84b0','#9763ed','#45afff','#25ccac','#ffd139','#fff3d7','#6b3961']
export const accessories=['Polos','Pita','Mahkota','Bunga']
export const patterns=['Polos','Bintik','Garis']
export function petState(p={}){
 const idx=(v,n,f=0)=>Number.isInteger(v)&&v>=0&&v<n?v:f
 return {name:typeof p?.name==='string'&&/^[A-Za-z0-9 ]{1,14}$/.test(p.name)&&p.name.trim()||'Blaze',
 coat:idx(p?.coat,8),tail:idx(p?.tail,8,5),eye:idx(p?.eye,8,7),accent:idx(p?.accent,8,1),
 accessory:idx(p?.accessory,4),pattern:idx(p?.pattern,3),active:p?.active!==false,treasure:p?.treasure===true}
}
