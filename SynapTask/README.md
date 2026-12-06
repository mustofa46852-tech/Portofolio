# SynapTask

Aplikasi to-do bertema "Modern Todo & Idea Growth" (hasil rebranding dari NexusTask) dengan landing page dan aplikasi yang berjalan sepenuhnya di browser.

## Fitur
- Tambah, ubah, selesaikan, dan hapus tugas.
- **Folder** untuk mengelompokkan tugas (tambah dan kelola lewat modal).
- **Pencarian** tugas.
- **Tong sampah**: tugas terhapus bisa dipulihkan; jumlahnya tampil sebagai penanda.
- **Pengingat tenggat** (`checkDeadlines`).
- **Mode terang/gelap**, bisa diganti dari sidebar atau tombol di mobile.
- Sidebar responsif dengan overlay di layar kecil.
- Sinkron antar tab browser lewat event `storage`.
- Input disanitasi (`escapeHtml`/`sanitizeHtml`) sebelum ditampilkan.

## Penyimpanan data
Semua data disimpan di `localStorage` browser perangkat. Tidak ada server dan tidak ada akun, jadi data tidak ikut pindah ke perangkat atau browser lain, dan hilang bila data situs dihapus.

## Teknologi
HTML, CSS, JavaScript murni.

## Struktur
```
SynapTask/
├── index.html
├── css/style.css
├── js/script.js
├── assets/image/ (SynapTask.png, logo-mark.png)
└── dokumentasi.html
```

## Cara menjalankan
Buka `index.html` di browser, atau `python -m http.server 8080` di folder ini.

## Deploy
Statis, langsung bisa di GitHub Pages.
