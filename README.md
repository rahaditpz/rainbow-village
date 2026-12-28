# Rainbow Village

Game petualangan dan kreasi warna untuk tablet. Jalankan server statis dari folder docs, misalnya dengan `python3 -m http.server 8080 --directory docs`. Buka http://localhost:8080 dengan browser yang mendukung WebGL.

## Bermain
Gunakan joystick dan tombol layar atau WASD dan spasi. Ketuk potret untuk memilih Penjaga. Buka Studio untuk bermain warna, membuat kue, mendandani karakter, meracik ramuan atau menghias mobil.

## Penyimpanan
Progres disimpan di browser perangkat. Buku menyediakan unduh cadangan dan pemulihan JSON. Simpan cadangan secara pribadi. Domain lain memiliki penyimpanan terpisah.

## Publikasi
Target konfigurasi GitHub Pages menggunakan branch main dan folder /docs. Kembangkan perubahan di develop. Periksa penyimpanan dengan `node --test` di Node 24 sebelum menggabungkan perubahan.

Three.js dan komponen pendukungnya mengikuti lisensi MIT di docs/three-LICENSE.txt.

## Catatan pengembangan

- [Fitur yang sudah tersedia dan rencana berikutnya](ROADMAP.md)
- [Riwayat perubahan dan hasil pengujian](CHANGELOG.md)
- [Panduan untuk kontribusi berikutnya](AGENTS.md)

Untuk mengaktifkan hosting pertama kali, buka [Settings → Pages](https://github.com/rahaditpz/rainbow-village/settings/pages). Di bagian **Build and deployment**, pilih **Deploy from a branch**, lalu **main**, **/docs**, dan **Save**. Setelah penerbitan berhasil, gunakan alamat yang ditampilkan GitHub. Perubahan pada folder tersebut di main akan diterbitkan secara otomatis.
