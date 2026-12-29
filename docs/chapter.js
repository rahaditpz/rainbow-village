// Stable checkpoint numbers are part of version 1 of the save format.
export const steps=[
 ['Pagi yang Kehilangan Warna','Angin mencuri semua warna desa! Mimi memanggil dari dekat air mancur. Ayo cari dia!'],
 ['Temui Mimi','Cari kelinci merah muda dekat air mancur.',-5,9],
 ['Daun embun','Mimi terluka! Cari daun di antara pohon dekat toko kue.',-12,-5],
 ['Bunga matahari','Cari bunga kuning di seberang jembatan barat.',-114,4],
 ['Setetes embun','Ikuti jalan pulang. Cari embun di dekat gerbang pelangi.',2,-13],
 ['Bunga yang pucat','Mimi sudah sehat. Buat merah muda di Color Lab. Teteskan merah dan putih, masing-masing satu kali.'],
 ['Kue untuk Mimi','Buka Sweet Bakery. Pilih topping stroberi, letakkan di atas kue, lalu simpan.'],
 ['Rahasia air mancur','Temui Mimi di air mancur. Ingat warna bunga dari tepi ke tengah.',0,6],
 ['Gerbang Kuil Bara','Cari gerbang api di dekat air terjun. Ke utara dulu. Sebelum bukit, belok kiri.',-57,-67],
 ['Kunci matahari','Dekati obor sesuai urutan. Ingat warna di air mancur!'],
 ['Kunci bulan','Lompati batu-batu di atas lava. Usir slime di seberang dengan sihir.'],
 ['Badai merah','Kalahkan Blaze dan bebaskan warna merah!'],
 ['Merah kembali','Ikuti kristal merah pulang.'],
 ['Sahabat baru','Merah sudah kembali! Masih ada enam warna lagi. Hias Blaze di Pet Studio. Cari semak ungu di dekat air mancur.']
]
export function advance(key,from){
 const t=JSON.parse(localStorage.getItem(key))
 if(t?.chapter!==from||![9,10,11].includes(from))return false
 t.chapter++;localStorage.setItem(key,JSON.stringify(t));return true
}
export function fight(){
 return {hp:100,phase:1,green:false,charge:0,lights:0}
}
export function strike(b,charged){
 if(b.phase===2&&!b.green||b.phase!==1&&b.phase!==2)return false
 b.hp=Math.max(b.phase===1?70:35,b.hp-(charged?8:4))
 b.charge=Math.min(100,b.charge+(charged?12:7))
 if(b.hp===70)b.phase=2
 if(b.hp===35)b.phase=3
 return true
}
export function light(b,i){
 if(b.phase!==3||![0,1,2].includes(i))return
 b.lights|=1<<i
 if(b.lights===7)b.charge=100
}
export function burst(b){
 if(b.phase!==3||b.lights!==7||b.charge<100)return false
 b.hp=0;b.phase=4;return true
}

export const petals=[[-6,-28],[0,-22.5],[6,-28]]
export const paintNames=['Merah','Kuning','Biru','Oranye','Ungu','Hijau']
export function potion(drops){
 if(drops.length<2)return drops[0]
 const [a,b]=drops
 return a===b?a:2+a+b
}

export const trail=[[1,'Temui Mimi'],[2,'Cari tiga bahan'],[5,'Racik merah muda'],[6,'Hias kue stroberi'],[7,'Air mancur'],[8,'Kuil Bara'],[11,'Hadapi Blaze'],[12,'Merah kembali']]
