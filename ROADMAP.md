# Pengembangan Rainbow Village

Acuan awal adalah [kode 2A](https://github.com/rahaditpz/rainbow-village/commit/69d2e80c2f635d34c53a53f567d040cce9d5f359). Kotak yang tercentang berarti kode sudah tersedia. Hasil uji perangkat dicatat terpisah di [riwayat perubahan](CHANGELOG.md).

## Sudah tersedia di 2A

- [x] Dunia 3D dengan Desa Pelangi, Kebun Mentari, Hutan Peri, Pantai Mutiara, Gua Kristal, Bukit Bintang, dan Pulau Pelangi. Ada satu kristal eksplorasi per wilayah.
- [x] Model dan animasi Cilik, Muda, dan Pelangi. Pemilihan bebas lewat potret selama masa uji.
- [x] Joystick, berjalan, berlari, lompat sambil bergerak, lompat ganda, mobil, terbang, turun dan mendarat.
- [x] Kamera putar 360°, pandangan ke atas, jarak manual, dan efek memudarkan penghalang.
- [x] Peta dengan petunjuk arah, Buku Petualangan, bantuan kembali ke desa, dan musik per wilayah.
- [x] Menu Studio dengan Color Lab, Sweet Bakery, Magic Lab, Fashion Studio, Bengkel Pelangi, serta Desa & Album. Perpindahan lewat halaman di tab yang sama.
- [x] Autosave petualangan dan penyimpanan Studio di browser. Unduh dan pulihkan cadangan JSON melalui Buku.
- [x] Kode cerita dan aktivitas versi klasik dipertahankan di dalam Studio. Alur cerita baru di bawah ini masih direncanakan.

## Prioritas terdekat

- [x] GitHub Pages aktif dari main dan /docs. Seluruh 33 berkas publik sesuai dengan versi repo saat penerbitan awal.
- [ ] Uji interaksi Studio, pemutaran musik, tampilan model, dan navigasi kembali di browser tablet.
- [ ] Uji di Huawei MatePad 11.5 S posisi mendatar. Coba putar kamera di dekat pohon dan rumah, berlari sambil lompat, terbang ke pulau, lalu turun.
- [ ] Buka kelima mode satu per satu. Kembali ke 3D, tutup browser, lalu buka ulang. Periksa posisi, karakter, kristal, koleksi Studio, dan pemulihan cadangan.
- [ ] Ukur waktu muat dan kelancaran di tablet sebelum menambah efek berat.
- [ ] Pisahkan slot pemain dan pengujian. Rencanakan migrasi penyimpanan sebelum mengubah format data.

## Chapter 1 • Pagi yang Kehilangan Warna

Target pertama adalah satu bab yang bisa dimainkan dari pertemuan dengan Mimi sampai warna merah kembali. Urutan dan mekanisme masih bisa berubah setelah uji bermain.

- [ ] Siapkan tampilan Blaze sebagai roh badai merah berbentuk rubah berekor tiga, versi pet, arena, dan antarmuka pertarungan untuk ditinjau.
- [ ] Hubungkan lima misi desa. Temukan Mimi, cari bahan obat, pulihkan bunga di Color Lab, buat kue stroberi di Bakery, lalu pecahkan teka-teki air mancur. Air mancur membuka jalan ke Kuil Bara.
- [ ] Bangun Kuil Bara dengan obor warna, batu bergerak, slime, dua kristal kunci, gerbang dan checkpoint.
- [ ] Buat pertarungan waktu nyata. Arahkan serangan otomatis, tahan untuk mengisi daya, beri tanda sebelum serangan, lalu sediakan lompat dan perisai. Jeda waktu ketika palet warna dibuka.
- [ ] Uji tiga fase Blaze. Hindari bola api, campur kuning dan biru untuk memecah perisai merah, lalu berlindung dari tornado dan isi Rainbow Burst.
- [ ] Sediakan lima hati, coba ulang dari checkpoint tanpa kehilangan barang, dan bantuan opsional dari Mimi.
- [ ] Buat sinematik perkenalan dan kemenangan. Kristal merah kembali ke air mancur, lalu warna merah menyebar ke desa dan Blaze menjadi pet.
- [ ] Simpan hasil kemenangan, hadiah dan warna desa. Uji muat ulang agar hadiah tidak berulang. Bedakan kristal cerita dari kristal eksplorasi versi uji.

## Rencana cerita lanjutan

Target desain awal mencakup 7 bab dan 35 misi utama. Nama, lokasi, dan mekanisme berikut masih berupa usulan.

| Bab | Wilayah | Roh badai | Tantangan dan hadiah |
| --- | --- | --- | --- |
| 1 | Desa Pelangi | Blaze · merah | Kuil Bara dan rubah api |
| 2 | Kebun Mentari | Gusty · oranye | Kincir, saluran air, mobil panen dan tupai angin |
| 3 | Hutan Peri | Spark · kuning | Kunang-kunang, labirin, pakaian peri dan anak burung petir |
| 4 | Pantai Mutiara | Thorn · hijau | Pasang surut, pulau batu, akar dan rusa bunga |
| 5 | Gua Kristal | Aqua · biru | Ramuan cahaya, cermin, jembatan kristal dan lumba-lumba |
| 6 | Bukit Bintang | Eclipse · nila | Observatorium, rasi bintang dan burung hantu |
| 7 | Pulau Pelangi | Tempest · ungu | Cincin awan, istana, naga awan dan warna ciptaan pemain untuk Nomi |

- [ ] Evolusi Muda setelah tiga kemenangan. Tambahkan sinematik, lompatan ganda, kemampuan meluncur dan tongkat baru.
- [ ] Evolusi Pelangi setelah enam kemenangan. Buat sinematik sayap terbuka yang berlanjut ke penerbangan bebas.
- [ ] Lanjutkan pemulihan warna per wilayah, album sinematik, dialog NPC dan petunjuk Mimi bertahap.
- [ ] Hubungkan busana dan mobil hasil kreasi ke model dunia 2A, serta tambahkan misi sampingan, rumah, koleksi pet dan rahasia.
- [ ] Tinjau kebutuhan penyimpanan lintas perangkat di kemudian hari. Supabase ditunda.
