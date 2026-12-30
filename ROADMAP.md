# Pengembangan Rainbow Village

Acuan awal adalah [kode 2A](https://github.com/rahaditpz/rainbow-village/commit/69d2e80c2f635d34c53a53f567d040cce9d5f359). Kotak yang tercentang berarti kode sudah tersedia. Hasil uji perangkat dicatat terpisah di [riwayat perubahan](CHANGELOG.md).

## Bab 4 • Kontrol pantai dan gerakan Spark

- [x] Pertahankan sentuhan di tepi air, saat ombak mengembalikan pemain dan saat tiba di pulau. Penyu menyapa otomatis. Spark mengikuti arah gerak, melayang dan berbelok.
- [ ] Konfirmasi kenyamanan kontrol dan animasi di HP fisik lewat [uji pantai](https://rahaditpz.github.io/rainbow-village/preview/pantai.html?v=shore2).

## Bab 4 • Akar yang Memeluk Pantai

- [x] Arah visual [Pantai Mutiara, Terowongan Karang dan Arena Thorn](konsep/pantai-mutiara.png) disetujui.
- [x] [Uji Pantai Mutiara 3D](https://rahaditpz.github.io/rainbow-village/preview/pantai.html) dengan penyu, Heartlight, pasang surut, pulau aman dan mutiara.
- [ ] Uji di HP dan tablet. Lanjutkan ramuan gelembung di Magic Lab, Terowongan Karang, saluran air, jembatan akar dan integrasi RPG. Ajukan desain rinci Thorn dan busana secara terpisah sebelum implementasi.

## Rilis utama RPG • Bab 1 sampai 3

- [x] Terbitkan alur hingga Spark di alamat utama dengan progres awal kosong dan penyimpanan otomatis terpisah dari pratinjau serta versi lama.
- [ ] Pantau pengalaman bermain di perangkat fisik. Pertahankan kunci penyimpanan RPG saat memperbarui versi utama.

## Bab 3 • Malam Tanpa Lampu dalam RPG

- [x] [Lanjutkan petualangan](https://rahaditpz.github.io/rainbow-village/preview/?v=night1) setelah Gusty. Pembuka bab, Mimi, perjalanan ke rumah jamur, delapan kunang-kunang, kabut, butik dan labirin terhubung.
- [x] Gunakan desain yang disetujui untuk Mantel Kunang-Kunang, Gaun Peri, Spark, pusaran dan arena. Pertahankan kedua sinematik arena yang diterima di HP. Pembuka boss berjalan sebelum pola lentera pertama.
- [x] Simpan progres tiap bagian, gaya pemain, Spark dan tiga warna desa. Gunakan Heartlight dekat air mancur untuk menemukan petunjuk Pantai Mutiara. Latihan langsung tetap terpisah.
- [ ] Uji perjalanan penuh di HP dan MatePad fisik. Tinjau keterbacaan petunjuk dan volume. Bab 4 masih dalam perencanaan.

## Hutan Peri • Musik

- [x] Musik aktif secara default di hutan, labirin, dan Arena Spark. Pengguna mengonfirmasi performa versi smooth4 di HP. Uji MatePad masih terbuka.
- [x] Arena Spark memakai Rainbow Village Spark dari pengguna secara berulang. Hutan dan labirin tetap memakai Whispers of the Fairies.
- [ ] Cek keseimbangan volume Spark di HP.

## Arena Spark • Performa saat diam dan bergerak

- [x] Kurangi detail model arena, pakaian dan latar. Sesuaikan resolusi 3D saat laju bingkai rendah. Pertahankan kedua sinematik yang disetujui.
- [ ] Verifikasi di MatePad saat diam, bergerak, memutar kamera dan melompat. Periksa juga ketajaman setelah resolusi turun.

## Arena Spark • Lompat dan sinematik

- [x] Selaraskan gerak vertikal dengan pose lompat. Tambahkan pembuka dan penutup yang bisa dilewati memakai Spark, pusaran dan Gaun Peri yang sudah disetujui.
- [ ] Cek kelancaran di MatePad.

## Arena Spark • Respons kontrol

- [x] Aktifkan joystick dan lompat saat pola diperlihatkan, saat salah urutan dan saat berganti ronde. Tampilkan aba-aba Giliranmu untuk mulai menghitung jawaban.
- [x] Kurangi beban gambar Spark dan efek, serta pisahkan langkah simulasi dari gambar saat laju bingkai turun.
- [ ] Periksa respons dan ketajaman gambar di MatePad fisik.

## Bab 3 • Arena Spark

- [x] [Pratinjau Arena Spark](https://rahaditpz.github.io/rainbow-village/preview/hutan.html?area=spark) juga bisa dibuka dengan Tolong Spark setelah tiga peri pulang. Tiga ronde pola lentera, gelombang angin, bantuan Buku, percobaan ulang per ronde dan adegan kemenangan sudah bisa diuji.
- [ ] Tinjau pertarungan di MatePad.

## Bab 3 • Petunjuk pola lentera

- [x] Labirin diterima. Tampilkan pola selama tiga detik saat masuk dan ulangi setelah Mimi membantu pemain yang salah memilih. Buku Mimi memutar pola tanpa tombol tambahan.
- [x] Catat prinsip bantuan sesuai situasi untuk bab berikutnya di AGENTS.md.
- [ ] Uji keterbacaan di MatePad.

## Bab 3 • Labirin Lentera

- [x] Perbaikan lompat dan tampilan Hutan Peri diterima. Pertahankan kontrol yang sama di labirin.
- [x] [Pratinjau Labirin Lentera](https://rahaditpz.github.io/rainbow-village/preview/hutan.html?area=labirin) tersedia langsung dan lewat tombol setelah Gusty membuka kabut. Nyalakan lentera sesuai urutan, lalu antar tiga peri pulang. Bantuan arah tersedia di Buku.
- [x] Cerita, mantel di butik, progres dan hadiah terhubung di RPG.

## Bab 3 • Gerakan dan tampilan Hutan Peri

- [x] Lingkungan Hutan Peri diterima. Samakan fisika lompat, jalan, lari, kamera dan tampilan kontrol dengan desa. Gunakan modul gerak dan ikon bersama.
- [x] Gerakan dan tampilan Hutan Peri diterima pengguna.

## Bab 3 • Jalur Hutan Peri

- [x] [Pratinjau Hutan Peri](https://rahaditpz.github.io/rainbow-village/preview/hutan.html) terpisah dari RPG. Delapan kunang-kunang memandu pemain melewati jembatan. Gusty meniup kabut dan lentera berkedip bergantian.
- [ ] Uji di MatePad.

## Bab 3 • Model busana disetujui

- [x] Mantel Kunang-Kunang dan Gaun Peri disetujui dalam 3D. Butik menampilkan kedua model sebagai hadiah terkunci. [Ruang coba](https://rahaditpz.github.io/rainbow-village/preview/butik.html?gaun=peri) memakai empat bagian warna, album sementara dan simulasi gerak.
- [x] Mantel terbuka setelah kabut tersibak dan Gaun Peri setelah Spark selamat.

## Bab 3 • Busana Hutan Peri

- [x] [Konsep kedua busana](konsep/busana-peri.png) disetujui. Buat [pratinjau 3D](https://rahaditpz.github.io/rainbow-village/preview/peri.html) pada Penjaga Cilik dengan rambut Ombak dan Cepol.
- [x] Model 3D kedua busana disetujui.

## Bab 3 • Persetujuan Spark dan usulan busana

- [x] Model 3D Spark disetujui dalam kedua keadaan.
- [x] Konsep Mantel Kunang-Kunang dan Gaun Peri disetujui.

## Spark • Pratinjau model 3D

- [x] Buat model Spark yang bisa diputar. Tampilkan pusaran angin, daun dan listrik di ujung sayap saat terjebak. Aktifkan Heartlight saat menjadi sahabat.
- [ ] Tinjau model di MatePad.

## Bab 3 • Malam Tanpa Lampu

- [x] Gaun Gusty 3D disetujui. Pertahankan model yang sudah ada.
- [x] [Konsep Hutan Peri, Labirin Lentera dan Arena Spark](konsep/hutan-peri.png) disetujui.
- [x] Sambungkan pratinjau Labirin Lentera ke Arena Spark.
- [x] Desain dasar Spark, Heartlight dan peran Angin Misterius disetujui.
- [x] Revisi pusaran Angin Misterius disetujui.

## Gaun Gusty 3D dan pemutaran pembuka

- [x] Model hadiah memakai rok daun tiga tingkat, jubah terbelah, gulungan krem dan gesper tupai. Coba di butik dan dunia 3D dengan nomor gaun lama.
- [x] Tonton cerita dari layar awal, Buku atau tautan pembuka. Bab 2 tetap mengikuti progres Blaze.
- [ ] Tinjau gerak jubah saat berlari di MatePad. Jubah mengikuti badan, tanpa simulasi kain.

## Pembuka bab dan dialog NPC

- [x] Pembuka 3D Bab 1 dan Bab 2 dengan tombol Lewati dan pemutaran ulang lewat Buku. Efek ketik pada percakapan NPC, ketuk untuk membaca langsung, pengaturan suara tersendiri.
- [ ] Uji kenyamanan membaca dan volume di MatePad. Siapkan sinematik setiap kali bab baru dibuat.
- [x] Konsep gaun daun dan jubah Gusty disetujui.

## Bab 2 • Musik Pusaran Kincir

- [x] Gunakan lagu khusus Gusty di arena dan saat tanding ulang. Pertahankan lagu Blaze di Bab 1.
- [ ] Cek keseimbangan volume dan transisi pengulangan di MatePad.

## Bab 2 • Hadiah Gusty dan selendang

- [x] Selendang Angin di cermin dan dunia 3D, Gaun Gusty dengan motif Pusaran, adegan oranye dan akses hadiah dari tugas yang sudah selesai.
- [x] Musik pertarungan mengikuti pengaturan suara dan dapat dinyalakan dari Buku di arena.
- [ ] Uji butik dan sinematik di MatePad.

## Bab 2 • Pusaran Kincir

- [x] Pertarungan di arena kincir setelah latihan selendang. Berlindung, lompat, racik oranye dan tarik Gusty. Buku menjeda aksi. Tanding ulang tersedia dari tugas Gusty selamat tanpa hadiah ganda.
- [ ] Uji keterbacaan arah, waktu lompatan dan performa di MatePad. Cerita berikutnya masih ditunda.

## Bab 2 • Pita yang Terbang • Preview

- [x] Hubungkan simpanan setelah Blaze ke pita merah, jembatan, semak, Lili dan tiga kain. Buka butik setelah kain dikembalikan. Racik benang, pakai busana di dunia RPG dan simpan album di cadangan.
- [x] Tiga lompatan saat angin reda, penyelamatan Gusty, pemulihan oranye, motif Pusaran dan dua pet yang bisa dipilih dan dihias.
- [ ] Uji pembacaan arah, waktu lompatan, model bergerak dan memori di MatePad. Tinjau adegan penyelamatan di perangkat. Tiup daun saat ini hanya efek visual. Siapkan kelanjutan menuju Hutan Peri.

## Butik Mentari • Pilihan dasar

- [x] Enam gaya rambut, dua potongan gaun dengan tiga motif, satu bot dan satu pita. Cat bisa diketuk atau diseret untuk mewarnai bagian aktif.
- [ ] Periksa kenyamanan palet di MatePad dan gerakan tiap gaya sebelum integrasi RPG.

## Butik Mentari • Prototipe terpisah

- [x] [Cermin interaktif](https://rahaditpz.github.io/rainbow-village/preview/butik.html) dengan enam gaya rambut, dua gaun, cat per bagian dan album. Model yang sama berpindah ke panggung desa untuk menguji gerakan.
- [ ] Tinjau [hasil render](https://rahaditpz.github.io/rainbow-village/preview/mentari/) dan uji sentuhan di MatePad. Cek perpotongan pakaian saat bergerak. Busana lain menunggu tinjauan.

## Hadiah Fashion Studio • Arah disetujui

- [x] Buka Fashion Studio setelah menolong penjahit di Bab 2. Sesuaikan petunjuk di Tas dan Buku.
- [ ] Tambahkan [koleksi busana per bab](FASE-1.md#koleksi-busana-per-bab) hingga Bab 7.
- [ ] Uji penampilan setelah menyimpan, kembali ke dunia 3D dan membuka ulang permainan. Cocokkan rambut, warna, pakaian, sepatu dan aksesori dengan pilihan di Studio.
- [ ] Uji pemahaman misi Bab 2 sebelum produksi.

## Tiga fase cerita

### Fase 1 — Penjaga Cilik · Disetujui

Persahabatan dan keberanian menjadi tema Bab 1–7. Angin misterius membawa pergi tujuh sahabat penjaga warna. Pemain belajar meracik warna, membuka Studio secara bertahap dan menyelamatkan para bos yang kemudian bisa menemani mereka. Setiap sahabat yang kembali memulihkan satu warna desa.

Sepanjang fase ini, sisipkan petunjuk kecil tentang angin tanpa membuka asal-usulnya. Setelah ketujuh sahabat selamat dan warna desa lengkap, Penjaga Cilik berevolusi menjadi Penjaga Muda. Saat desa merayakan kemenangan, Mimi menemukan benda kuno berlambang angin. Penemuan itu membuka cerita berikutnya.

- [ ] Rinci misi tiap bab dan petunjuk yang mengarah ke penemuan Mimi. Dongeng pembuka pertama cukup memperkenalkan awal Fase 1.

### Fase 2 — Penjaga Muda · Draf untuk dikembangkan

Usulan untuk Fase 2 adalah menjadikan poni salah satu penjaga warna. Pemain membebaskannya dari pusaran seperti para sahabat Fase 1. Setelah selamat, poni menjadi pet yang bisa dipilih dan dihias di Pet Studio. Warna, kemampuan, bab kemunculan, fungsi tunggangan dan balapan masih terbuka.

Pemain menjelajah ke luar desa dan menelusuri masa lalu angin, alasan warna dicuri, jejak Penjaga Pelangi terdahulu dan sumber kekuatan sang tokoh utama. Salah satu kemungkinan adalah angin dahulu seorang penjaga yang kehilangan sesuatu yang berharga. Usulan akhir fase ini adalah penemuan kebenaran dan evolusi menjadi Penjaga Pelangi.

### Fase 3 — Penjaga Pelangi · Draf untuk dikembangkan

Dengan kekuatan penuh dan kemampuan terbang hingga ke awan, pemain berusaha menyelamatkan dunia di luar desa. Tema yang bisa digali meliputi kasih sayang, pengorbanan dan memaafkan. Salah satu pilihan akhir adalah menolong bos terakhir. Identitasnya dan penyelesaian konflik masih terbuka.

## Dongeng pembuka • Draf untuk dibahas

**Disepakati** — Angin misterius punya latar belakang sendiri. Identitas dan motifnya tetap rahasia sepanjang Fase 1.

**Usulan alur sekitar 90 detik** — Desa Pelangi penuh warna → tujuh sahabat menjaga warna → angin membawa mereka pergi dan desa memucat → Mimi melihat cahaya kecil di air mancur → Penjaga Cilik meracik warna pertama, dengan kilasan evolusi → Mimi mengajak pemain menolong desa. Sambungkan adegan terakhir ke tugas pertama Bab 1.

Gagasan cerita yang perlu diuji bersama anak adalah bahwa para bos bisa diselamatkan dan menjadi teman. Setiap penyelamatan memulihkan satu warna dan membantu Penjaga tumbuh. Simpan misteri angin untuk petunjuk sepanjang petualangan.

- [ ] Coba enam gambar sederhana dengan narasi sementara. Tanyakan siapa yang butuh bantuan, kenapa desa pucat dan apa yang ingin pemain lakukan pertama kali.
- [ ] Setelah cerita dan desain yang muncul di layar stabil, tinjau storyboard bersama versi game terbaru. Produksi per adegan dengan VO dongeng bahasa Indonesia, musik fantasi dan efek suara. Jadwal belum diputuskan.
- [ ] Siapkan opsi lewati, tonton ulang lewat Buku dan muat video terpisah agar permainan bisa dimulai saat koneksi lambat.

## Studio dan Peta Bab 1

- [x] Racik warna per bagian Blaze, beri siluet pada enam slot terkunci dan pertahankan warna lama.
- [x] Buka tiga Studio dalam game dan sediakan navigasi Peta tanpa menunggu gambar.
- [ ] Uji respons sentuhan, penggunaan memori dan waktu buka pertama di MatePad. Pet berikutnya masih berupa siluet sampai bab masing-masing tersedia.

## Performa pembukaan

- [x] Unduh model Cilik lebih awal, gunakan potret di layar awal dan muat gambar besar hanya saat Peta dibuka.
- [ ] Ukur di MatePad pada kunjungan pertama dan ulang. Periksa waktu menu muncul dan waktu buka Peta pertama.

## Arah RPG • keputusan terbaru

Keputusan ini menggantikan pilihan mode bebas, kendaraan dan akses Studio di versi 2A. Versi utama tetap tersedia selama uji. Progres RPG mengikuti cerita. Pemain tetap boleh menjelajah dan berkreasi setelah fitur terbuka.

- [x] Bab 1 dimulai dengan desa tanpa warna. Mimi memberi panduan, lalu pemain mencari tiga bahan, membuka Color Lab, membuat kue di Sweet Bakery dan menyelesaikan teka-teki air mancur. Kalahkan Blaze di Kuil Bara untuk memulihkan merah saja.
- [x] Pemulihan bertahap diterapkan pada latar, dengan efek gelombang dan indikator warna di Tas Ajaib. Progres Bab 1 lama tetap berlaku.
- [ ] Hubungkan kemenangan berikutnya ke tahap warna kumulatif. Gusty memulihkan oranye, Spark kuning, Thorn hijau, Aqua biru, Eclipse nila dan Tempest seluruh warna. Tahap 4–7 masih berupa simulasi visual.
- [x] Tas Ajaib menampilkan Studio yang belum terbuka dalam warna abu-abu dengan petunjuk. Mimi punya tubuh, nama dan dialog, termasuk sesudah kemenangan.
- [x] Blaze menjadi pendamping setelah menang. Pet Studio mengatur nama, warna, motif, aksesori dan pilihan ikut atau istirahat. Elus, main dan kue mendapat respons singkat. Fire Spark membuka semak berduri dan hadiah mahkota.
- [ ] Hubungkan kue ke inventaris Bakery. Tambahkan sayap, jejak, bantuan tempur dan pergantian antarpet saat tersedia lebih dari satu boss.
- [x] Bab 2 di Kebun Mentari. Bantu penjahit bersama Blaze, buka Fashion Studio, buat selendang dan selamatkan Gusty di kincir.
- [ ] Bab 4 membuka Magic Lab untuk ramuan. Pet berasal dari boss. Bahan quest dicari di dunia, kreasi biasa tidak menghabiskan persediaan.
- [ ] Kemampuan pet berikutnya mencakup angin Gusty, cahaya Spark, akar Thorn, air Aqua, penglihatan bulan Eclipse dan portal Tempest. Buat rahasia di wilayah lama untuk tiap kemampuan.
- [ ] Variasikan dungeon berikutnya dengan pola dan cahaya, menyelam, cermin, terbang lalu gabungan kemampuan. Gunakan musik khusus per boss setelah persetujuan.

## Bab 1 • Pagi yang Kehilangan Warna • versi uji

- [x] Layar masuk, Buku Studio dan Buku Petualangan mengacu pada satu Bab 1. Koleksi lama tetap tersimpan. Studio yang belum terbuka tidak bisa diakses dalam RPG.
- [ ] Uji kemudahan memilih cerita atau bermain bebas di tablet bersama pemain baru.
- [x] Mimi, tiga bahan obat, merah muda di Color Lab, kue stroberi di Sweet Bakery dan teka-teki air mancur.
- [x] Gerbang Kuil Bara, obor berurutan, lintasan lava dengan batu bergerak, dua slime dan dua kunci dengan checkpoint.
- [x] Blaze berekor tiga, sihir cepat atau kuat, perisai, lompatan, racikan hijau saat waktu berhenti, tiga bunga dan Ledakan Pelangi.
- [x] Lima hati, dua hati tambahan otomatis setelah dua kali kalah dalam satu sesi, Buku dan coba lagi.
- [x] Sinematik dalam game, pemulihan merah di desa, Blaze kecil, putar ulang dan progres terpisah dari tujuh kristal eksplorasi.
- [ ] Uji kesulitan dan kontrol sentuh di MatePad. Periksa keterbacaan petunjuk dan kamera saat melompat.
- [ ] Tinjau bantuan Mimi yang bisa dipilih.
- [x] Bunga dengan petunjuk arah, racikan dua tetes, penanda misi sesuai benda dan arah kamera vertikal mengikuti jari.
- [x] Tema khusus Blaze sejak perkenalan, pengulangan otomatis dan tombol musik di kuil.
- [ ] Siapkan tema berbeda untuk setiap boss berikutnya dan tinjau sebelum pemasangan.
- [x] Terbitkan ke versi utama setelah persetujuan.

## Arsip fitur 2A sebelum RPG

- [x] Dunia 3D dengan Desa Pelangi, Kebun Mentari, Hutan Peri, Pantai Mutiara, Gua Kristal, Bukit Bintang, dan Pulau Pelangi. Ada satu kristal eksplorasi per wilayah.
- [x] Model dan animasi Cilik, Muda, dan Pelangi. Pemilihan bebas lewat potret selama masa uji.
- [x] Joystick, berjalan, berlari, lompat sambil bergerak, lompat ganda, mobil, terbang, turun dan mendarat.
- [x] Kamera putar 360°, pandangan ke atas, jarak manual, dan efek memudarkan penghalang.
- [x] Peta dengan petunjuk arah, Buku Petualangan, bantuan kembali ke desa, dan musik per wilayah.
- [x] Menu Studio dengan Color Lab, Sweet Bakery, Magic Lab, Fashion Studio, Bengkel Pelangi, serta Desa & Album. Perpindahan lewat halaman di tab yang sama.
- [x] Autosave petualangan dan penyimpanan Studio di browser. Unduh dan pulihkan cadangan JSON melalui Buku.
- [x] Aktivitas Studio dan data cerita klasik dipertahankan. Versi uji menonaktifkan alur klasik.

## Prioritas terdekat

- [x] GitHub Pages aktif dari main dan /docs. Seluruh 33 berkas publik sesuai dengan versi repo saat penerbitan awal.
- [ ] Uji interaksi Studio, pemutaran musik, tampilan model, dan navigasi kembali di browser tablet.
- [ ] Uji di Huawei MatePad 11.5 S posisi mendatar. Coba putar kamera di dekat pohon dan rumah, berlari sambil lompat, terbang ke pulau, lalu turun.
- [ ] Buka kelima mode satu per satu. Kembali ke 3D, tutup browser, lalu buka ulang. Periksa posisi, karakter, kristal, koleksi Studio, dan pemulihan cadangan.
- [ ] Ukur waktu muat dan kelancaran di tablet sebelum menambah efek berat.
- [ ] Pisahkan slot pemain dan pengujian. Rencanakan migrasi penyimpanan sebelum mengubah format data.

## Rencana cerita lanjutan

Target desain awal mencakup 7 bab dan 35 misi utama. Nama, lokasi, dan mekanisme berikut masih berupa usulan.

| Bab | Wilayah | Roh badai | Tantangan dan hadiah |
| --- | --- | --- | --- |
| 1 | Desa Pelangi | Blaze · merah | Kuil Bara dan rubah api |
| 2 | Kebun Mentari | Gusty · oranye | Rumah jahit, selendang dan kincir angin |
| 3 | Hutan Peri | Spark · kuning | Kunang-kunang, labirin, pakaian peri dan anak burung petir |
| 4 | Pantai Mutiara | Thorn · hijau | Pasang surut, pulau batu, akar dan rusa bunga |
| 5 | Gua Kristal | Aqua · biru | Ramuan cahaya, cermin, jembatan kristal dan lumba-lumba |
| 6 | Bukit Bintang | Eclipse · nila | Observatorium, rasi bintang dan burung hantu |
| 7 | Pulau Pelangi | Tempest · ungu | Cincin awan, istana, naga awan dan warna ciptaan pemain untuk Nomi |

- [ ] Evolusi Muda pada akhir Fase 1 setelah tujuh sahabat selamat. Tambahkan sinematik, lompatan ganda, kemampuan meluncur dan tongkat baru.
- [ ] Usulan evolusi Pelangi pada akhir Fase 2. Buat sinematik sayap terbuka yang berlanjut ke penerbangan bebas.
- [ ] Lanjutkan pemulihan warna per wilayah, album sinematik, dialog NPC dan petunjuk Mimi bertahap.
- [ ] Hubungkan busana hasil kreasi ke model dunia 2A, serta tambahkan misi sampingan, rumah, koleksi pet dan rahasia.
- [ ] Tinjau kebutuhan penyimpanan lintas perangkat di kemudian hari. Supabase ditunda.
