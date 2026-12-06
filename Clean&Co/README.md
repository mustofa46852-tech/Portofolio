# Clean&Co

Landing page konseptual untuk layanan cuci kendaraan dan kebersihan rumah. Membantu calon pelanggan memahami layanan, memperkirakan biaya, lalu lanjut memesan lewat WhatsApp.

## Fitur
- **Kalkulator estimasi biaya** interaktif: pilih ukuran, jenis layanan, dan tambahan; total dihitung otomatis dalam format Rupiah.
- **Promo dengan hitung mundur** (hari, jam, menit, detik).
- **Formulir klaim voucher** (nama dan nomor WhatsApp) yang diteruskan ke WhatsApp.
- **Tombol pesan sekarang** yang membuat pesan WhatsApp otomatis berisi ringkasan pesanan.
- **Mode gelap/terang**; pilihan tema disimpan di `localStorage` (kunci `cleanco_theme`, bawaan gelap).
- Bagian Layanan, Jam Operasional, dan Kontak.

## Teknologi
HTML, CSS, JavaScript murni. Font Awesome dan Google Fonts dari CDN.

## Struktur
```
Clean&Co/
├── index.html
├── css/style.css
├── js/script.js
├── assets/image/Clean&Co.png
└── dokumentasi.html
```

## Cara menjalankan
Buka `index.html` di browser, atau jalankan `python -m http.server 8080` di folder ini.

## Konfigurasi penting
Nomor WhatsApp masih **placeholder** `6281234567890`. Ganti di dua tempat sebelum dipakai sungguhan:
- `js/script.js`: dua pemanggilan `wa.me/...` (pesanan dan klaim voucher).
- `index.html`: tautan WhatsApp di bagian kontak.

Format nomor: kode negara tanpa `+` dan tanpa spasi (contoh `628xxxxxxxxxx`).

## Deploy
Statis, langsung bisa di GitHub Pages. Karena nama folder memuat `&`, tautan dari halaman utama ditulis `Clean%26Co/`.
