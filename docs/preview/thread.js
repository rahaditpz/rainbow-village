// Keep the original 0–13 checkpoints intact. This trail begins after the red wave.
export const hunt=[
 ['Pita merah','Ada pita merah di air mancur! Dekati pita, lalu ketuk Ambil pita.',0,7,'Ambil pita'],
 ['Jejak kain','Ikuti potongan kain ke barat. Cari gulungan dekat jalan desa.',-35,0,'Lihat kain'],
 ['Jembatan','Seberangi jembatan. Ada gulungan di seberang sungai.',-89,0,'Periksa jejak'],
 ['Semak berduri','Panggil Blaze di dekat semak. Ketuk Fire Spark untuk membuka jalan.',-113,2,'🔥 Fire Spark'],
 ['Rumah jahit','Temui Lili si penjahit di depan rumah beratap merah.',-126,6,'Sapa Lili'],
 ['Kain pertama','Dekati kain. Saat pita terkulai dan tombol hijau, ambil kain!',-131,-1,'Ambil kain'],
 ['Kain kedua','Cari kain di sisi kebun. Tunggu angin reda sebelum mengambilnya.',-139,7,'Ambil kain'],
 ['Kain terakhir','Satu lagi dekat kincir! Tunggu pita terkulai.',-146,1,'Ambil kain'],
 ['Kembali ke Lili','Bawa tiga kain ke rumah jahit. Lili punya hadiah untukmu!',-126,6,'Beri kain'],
 ['Benang ajaib','Buka Fashion Studio. Racik benang oranye, pilih busanamu, lalu ketuk Pakai.'],
 ['Latihan angin','Masuk ke lingkaran di tanah. Ketuk Lompat saat cincin menyala hijau!',-134,2,'Lompat!'],
 ['Pusaran kecil','Lompat saat cincin hijau untuk meniup pusaran pertama!',-140,-2,'Lompat!'],
 ['Pusaran besar','Satu pusaran lagi! Lompat saat cincin hijau.',-149,-3,'Lompat!'],
 ['Selamatkan Gusty','Saat Gusty turun, ketuk Ulurkan selendang agar ia bisa berpegangan!',-145,-1,'Ulurkan selendang'],
 ['Gusty selamat','Oranye sudah kembali! Pilih temanmu di Pet Studio. Bab berikutnya menuju Hutan Peri.']
]
export const canDress=(chapter,step)=>chapter===13&&step>=9
export const calm=t=>t%4.8>=2.4
export const threadOK=d=>d.length===2&&d.includes(0)&&d.includes(1)
export function threadStep(n){return Number.isInteger(n)&&n>=0&&n<hunt.length?n:0}
