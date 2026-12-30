# Riwayat perubahan

Entri terbaru ada di atas. Daftar pekerjaan selanjutnya ada di [ROADMAP.md](ROADMAP.md).

## Bab 4 • Kontrol pantai dan gerakan Spark

- Sebelumnya masuk air sebelum menyapa penyu memutus input joystick. Sekarang pemain dapat menyusuri pasir sambil menahan joystick. Heartlight memulai jendela surut di tiap bagian setelah penyu menyapa. Buku diperbarui.
- Spark menyusul dari belakang bahu, memiringkan badan saat berbelok dan mengepak lebih cepat saat bergerak. Kamera tidak lagi menentukan posisinya.
- Semua 11 berkas tes Node lulus termasuk penyimpanan. Chromium 780 × 280 dengan simulasi sentuh berhasil berbelok di tepi air tanpa mengangkat jari dan mengetuk Heartlight. Simulasi arah gerak mencapai 8/8 dan mengambil mutiara. Belum diuji di perangkat fisik. Hanya pratinjau.

## Bab 4 • Pantai Mutiara 3D

- Setelah persetujuan konsep tiga lokasi, tahap pertama tersedia di preview/pantai.html. Spark menerangi dua kelompok batu. Ombak mengembalikan pemain ke pasir terakhir. Buku menjelaskan cara menyeberang.
- Uji Node mencakup penyimpanan, urutan batu, jalan tanpa melompat dan pasang surut. Simulasi Chromium mencakup joystick sentuh, pembukaan Buku dan perpindahan terprogram hingga mutiara. Performa perangkat fisik belum diuji.
- Pratinjau mandiri berakhir di mutiara. Tidak membaca atau menulis progres RPG. Rilis utama Bab 1–3 tetap sama.

## Rilis utama RPG • Mulai dari Bab 1

- Terbitkan RPG sampai Bab 3 berdasarkan develop 35c9776. Kunci dunia dan Studio menggunakan awalan rainbow-village:rpg: yang tetap untuk pembaruan berikutnya. Data lama dan pratinjau tidak dihapus atau diimpor.
- Uji Chromium lokal dengan data lama dan pratinjau terisi memperlihatkan Mulai petualangan. Setelah tab ditutup dan dibuka lagi, misi Temui Mimi berlanjut dan cadangan baru tidak membawa data Studio lama. Seluruh tes Node lulus. Belum diuji di HP atau tablet fisik.

## Bab 3 • Integrasi Malam Tanpa Lampu

- RPG pratinjau memakai simpanan Bab 2 yang sama. Nomor misi Blaze dan Gusty tetap. Data night bersifat opsional di versi 1. Buku, butik dan Tas Ajaib mengikuti progres. Tautan latihan tidak memberi hadiah.
- Sambungkan pembuka bab, Mimi dan Hutan Peri ke pembuatan mantel dan labirin. Lanjutkan dari kunang-kunang, lentera atau ronde terakhir. Pakai kembali model dan sinematik yang disetujui. Pembuka Spark menahan waktu pola. Kemenangan menyimpan Gaun Peri dan Spark sebelum adegan pulang.
- Setelah adegan kuning kembali, Heartlight mengungkap petunjuk kerang dan membuka mahkota Spark. Pet Studio mendukung warna tubuh, sayap, mata, aksesori, motif, nama dan pilihan pendamping.
- Tes Node termasuk save.test.mjs lulus. Chromium lokal memakai simpanan uji setelah Gusty, posisi simulasi dan pola pertarungan yang dipercepat. Uji mencakup butik, kembali lewat Buku setelah satu lentera, pembuka dan penutup, hadiah, perubahan nama dan warna pet, Heartlight, muat ulang dan isi cadangan. Belum diuji di perangkat fisik. Versi utama tetap terpisah.

## Musik khusus Arena Spark

- Pasang Rainbow Village Spark dari pengguna sejak pembuka arena. Salin audio MP3 tanpa enkode ulang, tanpa sampul dan metadata sumber. Pertahankan pengulangan, volume dan pengaturan musik sesi.
- Chromium lokal memverifikasi loop lewat akhir trek, autoplay, sentuhan pertama, mute, muat ulang dan pilihan lagu hutan serta labirin. Sembilan berkas tes Node lulus di develop. Volume di HP belum diuji.

## Musik otomatis di Hutan Peri dan Arena Spark

- Putar fairies.m4a berulang sejak masuk. Jika autoplay diblokir, coba lagi saat interaksi pertama termasuk selama sinematik. Pilihan mematikan musik berlaku selama sesi tab.
- Chromium dengan dua kebijakan autoplay berhasil memutar audio langsung atau setelah sentuhan. Uji mematikan musik, muat ulang dan menyalakan kembali berhasil. Sembilan berkas tes Node lulus di develop. Belum diuji langsung di HP untuk perubahan audio.

## Arena Spark • Performa saat diam dan bergerak

- Salinan Cilik-arena.glb untuk arena dibuat dari Cilik-motion.glb dengan glTF Transform dan meshoptimizer. Sederhanakan primitif di atas 600 segitiga dengan rasio maksimal antara 0,19 dan 350 dibagi jumlah segitiga, toleransi 0,006. Simpan model asli untuk area lain.
- Ringankan sulaman dan latar, singkirkan objek sisi kamera sebelum dikirim ke GPU. Lepaskan filter bayangan selayar dan antialiasing arena. Batas sisi panjang 3D turun dari 1080 ke 900 lalu 720 jika setidaknya 18 dari 30 bingkai memerlukan lebih dari 1/28 detik. HUD tetap tajam, tepi objek 3D bisa lebih bergerigi. Batasi langkah waktu permainan agar karakter tidak meloncat jauh saat frame lambat. Urutan sinematik tetap.
- 48 tes Node lulus di develop. Chromium SwiftShader 960 × 480 pada posisi awal turun dari 247.956 ke 122.968 segitiga. Sampel singkat 10 interval bingkai saat diam sekitar 324 ke 162 ms dan saat bergerak 330 ke 160 ms dengan resolusi adaptif. Simulasi dua sentuhan, pembuka dan kondisi kemenangan berjalan tanpa galat. Hasil ini tidak mengukur FPS perangkat fisik.

## Arena Spark • Lompat dan sinematik

- Hilangkan pengangkatan ganda oleh animasi dan fisika. Selaraskan durasi pose dengan waktu di udara, haluskan pendaratan dan batasi langkah waktu per bingkai saat melompat di arena.
- Pembuka 7,5 detik sebelum pola pertama. Penutup 10 detik saat Spark bebas dan memberi Gaun Peri dalam kilau emas. Kedua adegan memakai model yang disetujui dan dapat dilewati.
- 47 tes Node lulus di develop. Simulasi Chromium 800 × 410 mencakup pembuka, lompat, simulasi kondisi menang, perubahan gaun, Lewati dan Main lagi. Belum diuji di tablet fisik. Pratinjau tidak menyimpan hadiah RPG.

## Arena Spark • Perbaikan gerak tersendat

- Sebelumnya gerak dan lompat terkunci di luar giliran menjawab. Kini keduanya aktif juga saat lampu berkedip dan antar ronde. Masuk lingkaran sebelum giliran tidak menjawab otomatis. Melepas atau membatalkan sentuhan mengembalikan joystick ke tengah.
- Batasi sisi panjang kanvas arena ke 1280 piksel. Sederhanakan detail kecil Spark di arena dan gambar daun serta partikel kemenangan secara berkelompok. Perbarui simulasi dengan langkah maksimal 1/30 detik, hingga 0,2 detik per bingkai.
- 43 tes Node lulus di develop. Simulasi Chromium dua sentuhan pada 800 × 400 menunjukkan perubahan dari diam ke gerak sambil lompat saat pola tampil. Pada tampilan awal, panggilan gambar turun dari 230 ke 210 dan segitiga dari 311.180 ke 247.956. Angka ini bukan pengukuran FPS tablet. Progres RPG tidak berubah.

## Pratinjau • Selamatkan Spark

- Angin Misterius menjebak Spark. Tiru urutan dua, tiga lalu empat kilatan dengan menginjak lingkaran. Lompati gelombang biru. Salah urutan memutar ulang pola dan hati habis mengulang ronde aktif. Buku menyediakan Lihat lagi.
- Kamera menampilkan arena melingkar. Ketika pusaran pecah, Spark menjadi sahabat dan Penjaga Cilik mengenakan Gaun Peri. Ini pratinjau tanpa perubahan progres RPG. Tombol musik masih memakai lagu Hutan Peri.
- 40 tes Node lulus di develop, termasuk simulasi gerakan tiga ronde, pengurangan hati, lompat dan batas arena. Chromium menguji transisi dari labirin, Buku, ulang, tampilan menang dan input lompat dengan kondisi permainan simulasi. Belum diuji di MatePad fisik.

## Labirin Lentera • Pengingat pola

- Gunakan gambar yang sama dengan lentera 3D. Soroti Daun, Bunga dan Bulan masing-masing satu detik di gelembung pesan. Saat salah, Mimi mengajak mengingat urutan lalu pola muncul kembali. Peri yang sudah ditolong tetap ikut.
- Buku Mimi menampilkan pola berulang. Tombol Petunjuk tetap mengatur panah. Tidak ada tombol tambahan atau perubahan format simpan.
- 34 tes Node lulus di develop. Simulasi Chromium memeriksa tampilan awal, Buku dan urutan setelah salah memilih dengan satu peri. Belum diuji di MatePad fisik.

## Pratinjau • Labirin Lentera

- Pengguna menerima gerakan dan tampilan Hutan Peri. Labirin memakai kamera, lompatan, musik dan kontrol yang sama. Mantel Kunang-Kunang otomatis dipakai khusus dalam pratinjau ini.
- Urutan Daun, Bunga, Bulan mengikuti akhir hutan. Salah memilih tidak menghilangkan peri. Buku Mimi bisa menampilkan arah ke belokan berikutnya. Ulangi dimulai dari pintu labirin tanpa mengubah progres RPG.
- 33 tes Node lulus di develop, termasuk navigasi dari setiap lorong. Simulasi Chromium memeriksa perpindahan dari hutan, pilihan salah, ketiga lentera, pulang dan ulang menggunakan posisi uji. Belum diuji di MatePad fisik.

## Perbaikan • Lompat dan kontrol Hutan Peri

- Lompatan kini mengangkat karakter dengan kecepatan awal dan gravitasi desa. Bayangan mengikuti tanah dan karakter tetap bisa bergerak di udara. Kamera memiliki tiga jarak dan jangkauan pandang desa.
- Pakai CSS RPG dan ikon bersama untuk panel pemain, petunjuk arah, Buku, joystick, Lari, Lompat, musik, kamera dan layar penuh. Hitungan pada potret menunjukkan kunang-kunang di pratinjau ini.
- 30 tes Node lulus di develop. Simulasi Chromium memeriksa lari sambil lompat dengan dua sentuhan, pendaratan, ganti kecepatan, jarak kamera, ulang dari Buku dan pembuka desa. Pengujian fisik MatePad belum dilakukan. Format simpan tidak berubah.

## Pratinjau • Hutan Peri 3D

- Jalur malam dengan rumah bunga, jamur bercahaya, sungai, jembatan, air terjun dan pohon ungu. Penjaga Cilik memakai Gaun Gusty. Musik Hutan Peri diaktifkan lewat tombol nada. Buku Mimi berisi petunjuk dan tombol ulang.
- Setelah delapan kunang-kunang, panggil Gusty untuk menyingkap urutan daun, bunga dan bulan. Pratinjau berakhir di sana. Tidak membaca atau menulis progres RPG.
- 28 tes Node lulus di develop. Simulasi Chromium memeriksa delapan titik dengan memindahkan karakter ke tiap titik, membuka kabut dan melihat lentera. Uji dua sentuhan mencapai titik pertama dengan joystick dan tombol lompat, lalu mengulang dari Buku. Belum diuji pada MatePad fisik.

## Bab 3 • Ruang Coba Hutan Peri

- Kedua model 3D disetujui. Butik dan pratinjau memakai model yang sama. Gambar hadiah kini berasal dari masing-masing model. Dalam RPG keduanya tetap terkunci sampai misi Bab 3 tersedia.
- Nomor busana lama tetap. Mantel memakai nomor 3 dan Gaun Peri nomor 4. Warna cahaya terpisah dari kain, tepi dan lapisan. Ruang coba terpisah tidak menulis ke penyimpanan pemain.
- 26 tes Node lulus di develop. Simulasi Chromium mencakup pencampuran, album sementara, gerakan di desa, kunci hadiah dan pratinjau. Belum diuji di perangkat fisik.

## Pratinjau • Busana Hutan Peri

- Konsep Mantel Kunang-Kunang dan Gaun Peri disetujui. Pratinjau terpisah menampilkan lentera, tiga kunang-kunang, kelopak bertingkat dan pita belakang. Empat warna per busana berlaku selama halaman terbuka. Progres game tetap utuh.
- 25 tes Node lulus di develop. Simulasi Chromium menguji rotasi, pergantian rambut dan pakaian, warna dan reset dalam tampilan tegak dan mendatar. Belum diuji di tablet fisik.

## Bab 3 • Model Spark disetujui

- Pengguna menyetujui model 3D Spark. Dua ilustrasi busana diajukan di chat. Integrasi Spark ke misi dan Pet Studio masih tertunda.
- Hanya dokumentasi yang berubah. Pemeriksaan menggunakan git diff --check.

## Preview • Spark

- Pengguna menyetujui ilustrasi revisi. Model 3D tersedia di halaman spark.html terpisah dengan dua ekspresi, animasi dan kontrol sentuh. Halaman tidak mengakses simpanan.
- Simulasi Chromium lokal menguji pergantian tampilan dan rotasi pada layar 800 × 440 dan 390 × 720. Belum diuji di tablet fisik atau dalam misi Bab 3.

## Bab 3 • Angin Misterius dan Spark

- Angin Misterius mengurung Spark. Listrik adalah kekuatan alami Spark yang lepas saat ia takut. Revisi visual pusaran diajukan di chat.
- Dokumentasi diperiksa dengan git diff --check. Belum ada perubahan game.

## Bab 3 • Persetujuan lingkungan

- Ketiga lingkungan disetujui. Gambar acuan disimpan di folder konsep. Desain karakter Spark masih menunggu persetujuan.
- Perubahan dokumentasi saja. Pemeriksaan dengan git diff --check. Belum ada perubahan game.

## Persetujuan visual dan konsep Bab 3

- Pengguna menyetujui model 3D Gaun Gusty. Aturan peninjauan visual sebelum implementasi dicatat di AGENTS.md.
- Konsep lingkungan Hutan Peri, Labirin Lentera dan Arena Spark diajukan untuk ditinjau. Perubahan hanya mencakup dokumentasi. Pemeriksaan menggunakan git diff --check, tanpa perubahan atau pengujian game.

## Preview • Gaun Gusty 3D dan Tonton cerita

- Model hadiah baru memakai rig Cilik dan warna tersimpan. Halaman butik.html?gaun=gusty menampilkan model yang bisa diputar tanpa menyimpan gaya. Layar awal pemain lama menyediakan Tonton cerita. Tautan #pembuka-1 dan #pembuka-2 memakai adegan yang sama dengan Buku.
- 24 tes Node lulus. Chromium lokal dengan progres tiruan yang sudah menamatkan Bab 2 menguji kedua pembuka, menu, gaun di desa dan tampilan vertikal. Belum diuji di MatePad.

## Preview • Pembuka bab dan suara ketik

- Awal petualangan menampilkan desa kehilangan warna. Seusai hadiah Blaze, adegan kedua memperlihatkan kebun, Gusty dan pita merah. Adegan memakai mesin 3D dan teks tanpa narasi rekaman. Buku dapat memutarnya kembali tanpa mengubah misi.
- Dialog NPC muncul bertahap dengan bunyi ketik pendek. Ketuk teks untuk mempercepat. Matikan efek suara lewat Buku. Preferensi gerakan terbatas menampilkan teks langsung.
- 23 tes Node lulus. Simulasi sentuh Chromium memakai posisi dan waktu terkontrol untuk memeriksa kedua pembuka, dialog Mimi, pemicu suara, melewati adegan dan menonton ulang. Belum diuji secara fisik di tablet. Model Gaun Gusty belum diganti.

## Preview • Musik Gusty

- Pusaran Kincir memakai MP3 yang dikirim untuk Gusty. Sampul, metadata sumber dan sekitar setengah detik hening di akhir dibuang tanpa enkode ulang audio. Musik mengikuti pengaturan pemain dan kembali ke lagu wilayah setelah pertarungan.
- Sembilan tes simpanan lulus. Simulasi Chromium lokal dengan progres dan waktu terkontrol memeriksa pemutaran, pengulangan, kemenangan, tanding ulang dan keluar arena. Belum diuji di perangkat fisik.

## Preview • Gaun Gusty dan oranye kembali

- Setelah menjahit, butik membuka Selendang. Pemain dapat mewarnainya dan melepasnya setelah menang. Hadiah Gaun Gusty menambah model ketiga dengan nomor baru. Gaya lama tetap bisa dimuat.
- Pertarungan memutar lagu Blaze jika musik aktif. Setelah menang, kamera mengikuti Gusty dari kincir ke desa selama sekitar 10 detik waktu game. Dari Gusty selamat, pemain lama bisa memutar adegan atau mencoba gaun tanpa bertanding ulang.
- 22 tes Node lulus. Simulasi Chromium dengan data tiruan, posisi dan waktu terkontrol mencakup jahit, Pakai, pemutaran audio, kemenangan, adegan, hadiah dan simpanan lama. Belum diuji di MatePad.

## Preview • Pertarungan Gusty

- Ganti tantangan waktu terakhir di kebun dengan arena tiga tahap. Lima hati dan kesempatan mengulang tahap saat hati habis. Kemenangan pertama memulihkan oranye dan membuka Gusty serta motif Pusaran. Simpanan lama yang sudah selesai bisa tanding ulang.
- 21 tes Node lulus di develop. Simulasi sentuh di Chromium lokal dengan posisi dan waktu yang diatur menguji tiga tahap, racikan salah dan benar, penyelamatan serta masuk dan keluar dari tanding ulang. Belum diuji di MatePad. Musik masih mengikuti wilayah.

## Preview • Pita yang Terbang

- Bab 2 dimulai sesudah gelombang merah. Progres memakai field mentari di simpanan dunia. Butik RPG dan album terpisah dari prototipe. Tombol Pakai membawa gaya pilihan ke model Cilik di desa. Gusty memberi motif Pusaran dan menjadi pilihan di Pet Studio.
- 18 tes Node di develop lulus. Simulasi Chromium lokal memakai data tiruan dan input gerak melalui kode game untuk menempuh jalur. Waktu angin dikondisikan untuk menguji aksi. Periksa muat ulang, pet, motif hadiah serta progres Color Lab dan Bakery. Belum diuji di perangkat fisik. Bab 2 memakai tantangan waktu di kebun dan musik wilayah yang ada.

## Butik Mentari • Enam gaya rambut dan seret cat

- Lengkapi empat potongan rambut dan tiga motif sesuai Studio lama. Nomor Ombak dan Cepol dipertahankan untuk album lama. Palet mendukung ketuk serta seret ke cermin atau hasil campuran.
- 16 tes Node di develop lulus. Simulasi Chromium 1200 × 675 dan 850 × 360 mencakup render enam gaya, ganti motif, seret sentuh dan mouse, batal, lepas di luar, urungkan, album dan pemulihan setelah muat ulang. Belum diuji di MatePad.

## Preview • Prototipe Butik Mentari

- Tambahkan halaman mandiri dengan latar ilustrasi, Penjaga Cilik 3D, gaya Ombak dan Cepol, gaun Cilik dan Mentari, pewarnaan bagian, album enam gaya dan tampilan desa. Simpan contoh di slot lokal terpisah. Belum terhubung ke misi.
- Di develop, 14 tes Node lulus. Simulasi Chromium 1200 × 675 dan 850 × 360 mencakup pergantian gaya, album, pemulihan setelah muat ulang, urungkan, rotasi, lari dan lompat di tempat. Periksa ulang kamera lompat setelah menghapus perpindahan ganda. Belum diuji pada MatePad.

## Desain • Butik Mentari

- Catat persetujuan konsep visual 16:9 di [Fashion Studio](FASHION-STUDIO.md). Pemeriksaan hanya mencakup format dokumen. Prototipe dan pengujian 3D masih menunggu.

## Desain • Cermin dan lemari Bab 2

- Catat [draf Fashion Studio](FASHION-STUDIO.md) dan hasil pemeriksaan kode Studio lama serta material model Cilik. Tautan dan format dokumen diperiksa. Belum ada perubahan game, uji visual atau uji perangkat.

## Desain • Koleksi busana Bab 2–7

- Catat persetujuan Fashion Studio di Bab 2, enam tema hadiah dan kesesuaian penampilan di dunia 3D. Periksa urutan bab serta format dokumen. Implementasi dan pengujian dalam game masih menunggu.

## Cerita • Prioritas Fashion Studio

- Revisi draf Bab 1–3 dan perayaan akhir. Usulkan Fashion Studio di Bab 2 dan simpan poni sebagai calon penjaga warna yang menjadi pet di Fase 2.
- Pemeriksaan dokumen mencakup 35 kelompok misi dan kesinambungan cerita tanpa poni di Fase 1. Belum ada perubahan game, label Studio atau pengujian pemain.

## Cerita • Draf alur tujuh bab

- Susun [draf Fase 1](FASE-1.md) berdasarkan misi Bab 1 dan kemampuan pet yang direncanakan. Periksa jumlah kelompok misi dan tautan dokumen. Belum ada perubahan game atau uji pemain.

## Cerita • Persetujuan Fase 1

- Catat akhir Fase 1 setelah tujuh sahabat selamat dan penemuan Mimi. Rencana evolusi setelah tiga dan enam kemenangan digantikan oleh alur per fase. Fase 2 dan 3 masih draf.
- Hanya dokumentasi yang berubah. Periksa konsistensi roadmap dan format perubahan dengan `git diff --check`. Gameplay dan progres pemain tetap sama.

## Perencanaan • Dongeng pembuka

- Catat arah cerita angin misterius dan usulan enam adegan di [roadmap](ROADMAP.md). Naskah, visual, VO dan waktu produksi belum final. Perubahan hanya pada dokumentasi, tanpa video atau perubahan gameplay.

## Preview • Racikan Blaze, Studio dan Peta

- Pet Studio memakai campuran Color Lab. Warna tubuh, kalung, pita, bunga, mahkota dan motif tersimpan terpisah. Warna lama tetap terbaca. Enam siluet menemani gembok. Tombol Simpan muat di layar pendek.
- Color Lab dan Sweet Bakery berbagi satu halaman tertanam yang disiapkan sejak terbuka di cerita. Desa dijeda selama bermain. Peta sederhana tetap bisa dipilih saat ilustrasi lambat atau gagal.
- Sebelas uji Node lulus di develop. Simulasi Chromium sentuh 850 × 360 mencakup buka ulang Studio, misi tahap 5–7, simpan dua warna aksesori dan navigasi dengan atau tanpa ilustrasi. Belum diuji di MatePad. Studio bisa menunggu sebentar saat pertama kali dibuka.

## Preview • Pembukaan lebih ringan

- Gambar peta 3,55 MB kini diminta ketika pemain membuka Peta. Layar awal memakai potret karakter yang juga dipakai menu. Model Cilik dan dependensi utama dimuat paralel sejak HTML dibaca.
- Simulasi Chromium lokal 412 × 852, 5 Mbps, latensi 100 ms, cache kosong. Tombol mulai tampil sekitar 6,9 detik pada versi sebelumnya dan 3,8–4,0 detik pada dua uji versi baru. Peta termuat dan indikator hilang. Hasil perangkat asli belum diukur. Sembilan tes Node lulus.

## Bab 1 • Merah kembali bersama Blaze

- Hanya warna merah latar yang pulih. Gelombang dari air mancur mengembalikan warna bunga, atap dan garis merah pelangi. Karakter serta petunjuk interaktif tetap berwarna.
- Kemenangan yang sudah tersimpan langsung menggunakan aturan ini. Format simpan tidak berubah. Tas Ajaib menampilkan satu dari tujuh warna.
- Uji Chromium lokal memeriksa adegan awal, akhir, muat ulang dan Putar kenangan. Tahap visual berikutnya disimulasikan tanpa membuka bab baru. Sembilan tes Node lolos. Belum diuji di MatePad.

## Bab 1 RPG • Warna kembali dan Pet Studio

- Pemandangan pucat sejak awal. Karakter, tujuan dan kontrol tetap berwarna. Setelah Kuil Bara, gelombang dari air mancur memulihkan warna. Progres lama yang sudah menang tetap menang. Gunakan Sahabat baru lalu Putar kenangan untuk melihatnya lagi.
- Tas Ajaib menggantikan menu mode bebas. Color Lab, Sweet Bakery dan Pet Studio terbuka pada tahap 5, 6 dan 13. Tautan Studio memeriksa tahap yang sama. Penjaga Cilik digunakan selama Bab 1. Koleksi lama tetap disimpan. Mobil dan pilihan evolusi dinonaktifkan dalam RPG.
- Mimi menjadi NPC di air mancur. Blaze bisa menemani pemain dan membuka mahkota dengan Fire Spark. Pilihan pet disertakan dalam cadangan. Tombol kue memberi reaksi tanpa menggunakan persediaan.
- Uji Node memeriksa penyimpanan dan batas akses. Simulasi kuil selesai sampai menang. Uji Chromium lokal terpisah memeriksa adegan sebelum dan setelah kemenangan, transisi warna, muat ulang, kedua tugas Studio, kunci akses, kustomisasi pet dan hadiah. Uji langsung di MatePad masih menunggu.

## Keputusan desain • RPG dan pet

Prioritaskan Bab 1, Tas Ajaib, pemulihan desa dan Pet Studio. Pony menggantikan mobil dalam rencana Bab 2. Lihat rincian serta status di ROADMAP.md. Perubahan dokumen ini belum mengubah permainan.

## Bab 1 • Satu cerita untuk desa dan Studio • versi uji

- Pilih cerita, main bebas atau Studio & Album saat masuk. Menu Album & teman menggantikan Desa & Album. Kembali dari Studio dan kuil langsung ke dunia 3D.
- Buku membuka panduan sesuai Studio. Tanya Mimi, Cerita dan Aku membaca tahap, urutan dan potret dari petualangan 3D. Tugas klasik dinonaktifkan tanpa menghapus koleksi. Progres 42 tugas tidak dihitung sebagai misi Blaze.
- Chromium lokal menguji lima panduan Studio dengan data klasik aktif, Magic Lab ke Bab 1, potret dan kembali dari album. Uji Node untuk penyimpanan dan Blaze lolos. Uji tablet masih menunggu.

## Bab 1 • Musik Blaze • versi uji

- Musik kuil tetap berjalan hingga kunci kedua. Tema kiriman pemain mulai saat Blaze muncul, berulang selama pertarungan dan mulai dari awal ketika mencoba lagi. Tombol musik di kuil mengikuti pengaturan desa.
- Uji Chromium lokal memeriksa pergantian lagu, pengulangan di akhir trek, coba ulang, muat ulang dan kontrol musik. Simulasi kuil serta uji penyimpanan lolos. Volume dan pemutaran di MatePad masih perlu diuji.

## Bab 1 • Bunga dan sihir • versi uji

- Tiga bunga berada di kiri, bawah dan kanan Blaze. Petunjuk mengikuti bunga tersisa. Gelas menunjukkan warna tiap tetes serta hasil racikan sebelum digunakan.
- Mimi, daun, bunga, embun, gerbang, kunci, bola api dan sihir memiliki bentuk tersendiri. Geseran vertikal mengikuti arah jari. Musik khusus belum dipasang.
- Uji Node dan simulasi kuil sampai kemenangan lolos. Tampilan racikan dan tiga bunga saat 0/3 diperiksa di Chromium 960 × 540. Uji sentuhan MatePad masih menunggu.

## Bab 1 • Kuil Bara dan Blaze • uji
[Mainkan versi uji](https://rahaditpz.github.io/rainbow-village/preview/) dari develop eebb5ca. Folder docs/preview memakai penyimpanan tersendiri. Versi utama tetap 2A.


- Tombol Bab 1 membuka cerita opsional di dunia 3D. Lanjutkan melalui tombol misi, termasuk saat kembali dari Studio atau kuil.
- Simulasi lokal terpisah mencakup rute Penjaga Cilik sampai gerbang, kedua tugas Studio, lintasan obor dan lava, tiga fase Blaze dan penyimpanan akhir sinematik. Uji Node mencakup cadangan lama dan baru serta pencegahan kemenangan ganda.
- Tampilan desa, obor dan arena diperiksa di Chromium 960 × 540. Kamera ruang obor dan posisi gerbang diperbaiki. Pengujian penuh di tablet dan penilaian tingkat kesulitan masih menunggu.

## 2A • GitHub Pages aktif

- [Penerbitan awal](https://github.com/rahaditpz/rainbow-village/actions/runs/52333788532) berhasil dari main dan /docs. [Game](https://rahaditpz.github.io/rainbow-village/) dapat diakses melalui HTTPS.
- Isi 33 berkas publik cocok dengan commit ccc6358, termasuk halaman utama, Studio, tiga model 3D dan enam berkas musik. Pemeriksaan ini belum mencakup interaksi di tablet.
- Progres lokal dari domain Sites tidak ikut berpindah secara otomatis.

## 2A • Cadangan awal GitHub

[Kode sumber dan aset](https://github.com/rahaditpz/rainbow-village/commit/69d2e80c2f635d34c53a53f567d040cce9d5f359)

- Menyimpan game web, model GLB, gambar, musik, dependensi Three.js, serta pengujian penyimpanan. File kerja Blender dan data pemain tidak termasuk.
- Menyatukan akses ke lima Studio melalui menu dan memulihkan perjalanan saat kembali ke dunia 3D.
- Menambahkan autosave lokal, unduh cadangan dan pemulihan melalui Buku pada salinan GitHub. Data di domain Sites tetap terpisah.
- Dua pengujian penyimpanan lulus lewat `node save.test.mjs`. Simulasi pergerakan mencapai tujuh kristal dan uji logika membuka kelima Studio. Verifikasi visual di tablet masih tertunda.
- Pengaktifan GitHub Pages melalui integrasi ditolak dengan HTTP 403. Lihat petunjuk di README.
