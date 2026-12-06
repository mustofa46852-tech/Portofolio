# Kopi Senja

Landing page konseptual untuk kedai kopi di Sukabumi. Fokusnya menyajikan menu, informasi kedai, dan ajakan reservasi dengan tampilan responsif.

## Fitur
- Bagian Hero, Menu, Keunggulan (Features), dan Jam Operasional.
- Navigasi hamburger di layar kecil; menu tertutup otomatis setelah link diklik.
- Tema gelap bernuansa kopi (latar `#14110f`, aksen oranye `#e58a2d`).
- Responsif untuk ponsel, tablet, dan desktop.

## Teknologi
HTML, CSS, JavaScript murni (tanpa framework dan tanpa proses build). Ikon memakai Font Awesome dan font memakai Google Fonts dari CDN, jadi perlu internet saat dibuka.

## Struktur
```
kopi_senja/
├── index.html
├── css/style.css
├── js/script.js
└── dokumentasi.html   (versi web dari README ini)
```

## Cara menjalankan
Buka `index.html` di browser. Untuk server lokal (mis. di Termux):
```bash
python -m http.server 8080
```
Lalu buka `http://localhost:8080`.

## Deploy
Proyek statis, bisa langsung disajikan GitHub Pages tanpa build. Lihat README di root portofolio.

## Catatan
- `Salinan.html` adalah salinan lama dari halaman ini dan tidak ditautkan dari mana pun. Hapus bila tidak diperlukan.
- Folder `assets/image/` sengaja dikosongkan karena halaman ini tidak memakai gambar lokal.
