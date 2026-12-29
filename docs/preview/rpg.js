export const studios=[
 ['🎨','Color Lab',5,'Kumpulkan tiga bahan obat untuk Mimi.'],
 ['🧁','Sweet Bakery',6,'Buat merah muda di Color Lab.'],
 ['🐾','Pet Studio',13,'Selamatkan Blaze di Kuil Bara.'],
 ['🦄','Pony Studio',99,'Poni menunggu di fase berikutnya.'],
 ['👗','Fashion Studio',99,'Bantu Lili di Kebun Mentari pada Bab 2.'],
 ['🔮','Magic Lab',99,'Ramuan ajaib hadir di Bab 4.']
]
export const unlocked=(chapter,i)=>Number.isInteger(chapter)&&chapter>=studios[i]?.[2]&&chapter<=13
export const studioSlot=[0,1,5,4,3]
export const palette=['#ff6236','#ff84b0','#9763ed','#45afff','#25ccac','#ffd139','#fff3d7','#6b3961']
export const accessories=['Polos','Pita','Mahkota','Bunga']
export const patterns=['Polos','Bintik','Garis']
export function petState(p={}){
 const idx=(v,n,f=0)=>Number.isInteger(v)&&v>=0&&v<n?v:f
 const colour=(v,f)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:Number.isInteger(v)&&v>=0&&v<8?palette[v]:f
 const accent=colour(p?.accent,palette[1])
 return {name:typeof p?.name==='string'&&/^[A-Za-z0-9 ]{1,14}$/.test(p.name)&&p.name.trim()||'Blaze',
 coat:colour(p?.coat,palette[0]),tail:colour(p?.tail,palette[5]),eye:colour(p?.eye,palette[7]),accent,
 bow:colour(p?.bow,accent),crown:colour(p?.crown,'#ffcd43'),flower:colour(p?.flower,'#ffffff'),
 dots:colour(p?.dots,'#ffe887'),stripes:colour(p?.stripes,'#ffe887'),
 accessory:idx(p?.accessory,4),pattern:idx(p?.pattern,3),active:p?.active!==false,treasure:p?.treasure===true}
}
