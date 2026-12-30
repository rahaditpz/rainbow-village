# Panduan pemeliharaan Rainbow Village

- Untuk setiap perubahan fitur, perbaikan bug, atau keputusan desain, perbarui ROADMAP.md dan CHANGELOG.md dalam commit yang sama dengan perubahan terkait. Letakkan entri baru di atas.
- Catat pekerjaan selesai, rencana tersisa, hasil uji, dan batasan. Pisahkan hasil simulasi dari pengujian perangkat. Tandai fitur selesai hanya jika sudah diimplementasikan.
- Pertahankan tautan aset relatif agar game berjalan di subfolder GitHub Pages. Uji penyimpanan dengan `node save.test.mjs` dan tambahkan pengujian bila format simpan berubah.
- Jangan commit data pemain, cadangan pribadi, kredensial, atau konfigurasi internal hosting.

## Persetujuan visual sebelum implementasi

- Untuk setiap item yang direncanakan memiliki konsep visual, kirim gambar atau pratinjau kepada pengguna di chat terlebih dahulu. Jelaskan bagian yang dimintakan persetujuan dan bedakan ilustrasi konsep dari hasil render game.
- Tunggu persetujuan eksplisit pengguna untuk item tersebut sebelum mulai membuat aset final, mengimplementasikan desain di game, atau menerbitkannya. Jika pengguna meminta revisi, ajukan visual revisi terlebih dahulu.
- Ikuti visual yang disetujui. Ajukan kembali perubahan desain yang signifikan. Persetujuan untuk satu item tidak mencakup item lain. Catat status persetujuan di ROADMAP.md dan keputusan di CHANGELOG.md.

## Bantuan saat bermain

- Jaga agar area bermain tetap terlihat. Utamakan petunjuk di dunia game, pesan singkat Mimi saat anak membutuhkannya, dan pengulangan di Buku. Gunakan kontrol yang sudah ada sebelum menambah tombol permanen.
