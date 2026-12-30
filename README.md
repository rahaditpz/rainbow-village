# Rainbow Village

[Mainkan Rainbow Village di GitHub Pages](https://rahaditpz.github.io/rainbow-village/)

[Buka versi uji](https://rahaditpz.github.io/rainbow-village/preview/) dengan progres terpisah.

Game petualangan dan kreasi warna untuk tablet. Jalankan server statis dari folder docs, misalnya dengan `python3 -m http.server 8080 --directory docs`. Buka http://localhost:8080 dengan browser yang mendukung WebGL.

## Bermain
Gunakan joystick dan tombol layar atau WASD dan spasi. Ikuti petunjuk Mimi dari Bab 1 sampai Bab 3. Studio terbuka bertahap di Tas Ajaib. Ketuk Buku untuk melihat petunjuk.

## Penyimpanan
Versi utama RPG mulai dari nol sekali. Progres disimpan otomatis di browser perangkat, terpisah dari versi lama dan pratinjau. Gunakan browser dan profil yang sama saat kembali. Buku menyediakan unduh cadangan dan pemulihan JSON. Simpan cadangan secara pribadi. Domain lain memiliki penyimpanan terpisah.

## Publikasi
GitHub Pages menggunakan branch main dan folder /docs. Kembangkan perubahan di develop. Periksa penyimpanan dengan `node --test` di Node 24 sebelum menggabungkan perubahan.

Three.js dan komponen pendukungnya mengikuti lisensi MIT di docs/three-LICENSE.txt.

## Catatan pengembangan

- [Fitur yang sudah tersedia dan rencana berikutnya](ROADMAP.md)
- [Riwayat perubahan dan hasil pengujian](CHANGELOG.md)
- [Panduan untuk kontribusi berikutnya](AGENTS.md)
