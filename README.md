# RasaDunia — Katalog Masakan Nusantara & Dunia

Website katalog resep masakan interaktif yang menampilkan kekayaan kuliner Indonesia serta mancanegara (Asia, Eropa, Timur Tengah, dan Amerika). Proyek ini dibuat menggunakan HTML5, Tailwind CSS (CDN), dan Vanilla JavaScript tanpa memerlukan proses *build* sehingga dapat langsung dijalankan maupun di-deploy ke **GitHub Pages**.

## Fitur Utama

- **Katalog Lintas Benua:** Menampilkan 12 hidangan autentik pilihan dengan foto asli yang sesuai dengan setiap hidangan (Rendang Daging Sapi, Nasi Goreng Kampung, Sate Ayam Madura, Tonkotsu Ramen, Tom Yum Goong, Bibimbap, Spaghetti Carbonara, Paella Valenciana, Beef Bourguignon, Chicken Shawarma, Tacos al Pastor, dan Classic Smash Burger).
- **Pencarian & Filter Cerdas:** Cari masakan berdasarkan nama, negara asal, atau bahan utama, serta filter berdasarkan kawasan dan tingkat kesulitan memasak.
- **Manajemen Resep (CRUD Lengkap):**
  - **Tambah Resep Baru:** Tambahkan hidangan baru lengkap dengan bahan, langkah memasak, dan foto.
  - **Edit & Hapus Resep:** Perbarui detail resep yang ada atau hapus resep yang tidak diinginkan dengan modal konfirmasi.
  - **Ganti Foto Fleksibel:** Unggah gambar langsung dari perangkat (dengan kompresi otomatis), masukkan tautan URL gambar, atau pilih dari galeri preset.
- **Daftar Favorit & Penyimpanan Lokal:** Simpan resep favorit dan semua perubahan data secara otomatis di `localStorage` browser, lengkap dengan tombol pemulihan data awal.

## Struktur Folder

```text
rasa-dunia-github/
├── index.html      # Halaman utama dan struktur antarmuka pengguna
├── style.css       # Gaya kustom dan animasi transisi modal
├── script.js       # Data resep bawaan, logika filter, CRUD, dan manajemen gambar
└── README.md       # Dokumentasi proyek
```

## Cara Menjalankan di Komputer Lokal

1. Ekstrak file ZIP proyek ini ke folder pilihanmu.
2. Buka folder hasil ekstrak tersebut.
3. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Firefox, atau Safari), atau gunakan ekstensi **Live Server** di Visual Studio Code.

## Cara Unggah & Publikasi ke GitHub Pages

1. Buat repositori baru di [GitHub](https://github.com/new) (misalnya beri nama `katalog-masakan-rasadunia`).
2. Unggah keempat file (`index.html`, `style.css`, `script.js`, dan `README.md`) ke dalam repositori tersebut (pastikan file berada di folder utama/*root* repositori, bukan di dalam sub-folder).
3. Buka tab **Settings** pada repositori GitHub kamu, lalu pilih menu **Pages** di bilah samping kiri.
4. Pada bagian **Build and deployment > Branch**, pilih `main` (atau `master`) dengan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa saat hingga GitHub Pages menampilkan tautan situs aktif kamu.
