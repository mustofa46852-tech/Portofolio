# ModernClothes

Trendy Fashion for Everyone. Toko fashion frontend-only (React + Vite + TypeScript + Tailwind CSS v4) dengan pemesanan melalui WhatsApp. Tanpa backend, tanpa login, tanpa payment gateway.

## 1. Persyaratan
- Node.js 20 atau lebih baru (disarankan 22) dan npm.
- Di Android: aplikasi Termux (jalankan `pkg install nodejs`), lalu buka folder proyek di Termux. Acode dipakai untuk mengedit file.

## 2. Memasang dependensi
```bash
cd ModernClothes
npm install
```
Perintah ini juga membuat `package-lock.json` (belum ada di paket ini karena dibuat tanpa akses internet). Simpan file tersebut ke repositori.

Periksa instalasi:
```bash
npm run typecheck
```
Jika tidak ada keluaran error, TypeScript lolos.

## 3. Menjalankan development server
```bash
npm run dev
```
Buka alamat yang ditampilkan (biasanya http://localhost:5173). Hentikan server dengan `Ctrl + C`.

## 4. Lokasi penting
| Keperluan | Lokasi |
|---|---|
| Data produk | `src/data/products.json` |
| Pemuat dan validasi data | `src/data/products.ts`, `src/lib/validateProducts.ts` |
| Konfigurasi toko (WhatsApp, sosial, email, koleksi, New Arrivals) | `src/config/store.ts` |
| Teks brand (About, filosofi, nilai) | `src/config/content.ts` |
| Design tokens (warna, tema) | `src/styles/index.css` |
| Logo (terang dan gelap) | `public/images/logo/` |
| Tabel panduan ukuran | `src/data/sizeGuide.ts` |
| Halaman | `src/pages/` |
| State global | `src/store/` |
| Dokumen desain dan struktur | `docs/` |

## 5. Data demo untuk portofolio
- `variantInventory` pada `src/data/products.json` sudah diisi **data demo** (404 kombinasi warna x ukuran, stok 0-25) supaya seluruh alur keranjang dan checkout dapat dicoba. `prod-36` sengaja stok 0 untuk menampilkan status "Stok habis". Field produk lain tidak diubah. Untuk toko sungguhan, ganti dengan stok asli.
- `src/config/store.ts` berisi kontak **demo**: nomor WhatsApp `6281200000000`, akun `@modernclothes.demo` (TikTok, Instagram, Facebook), dan email `hello@modernclothes.example`. Ganti dengan milik Anda; kosongkan nilai untuk menyembunyikannya.
- `COLLECTIONS` berisi 4 koleksi demo, dan `src/data/sizeGuide.ts` berisi tabel ukuran referensi (cm) per kategori. Ganti dengan data asli bila perlu.

## 6. Mengelola produk
- Edit `src/data/products.json`. ID harus unik, `category` harus salah satu dari `T-Shirts`, `Outerwear`, `Pants`, `Footwear`.
- Produk yang tidak valid dilewati dan dilaporkan di console browser (mode dev).
- **Mengisi `variantInventory`** (wajib agar produk dapat dipesan). Setiap entri berupa kombinasi warna + ukuran dengan stok aktual:
```json
"variantInventory": [
  { "color": "Black", "size": "M", "stock": 5 },
  { "color": "Black", "size": "L", "stock": 0 }
]
```
- Aturan: `color` dan `size` harus persis ada di `colors` dan `sizes` produk itu; `stock` bilangan bulat >= 0; satu kombinasi hanya boleh sekali. Kombinasi yang tidak tercatat atau stok 0 dianggap tidak tersedia. Stok varian tidak pernah dihitung dari field `stock` produk.
- Ambang "Stok terbatas": `LOW_STOCK_THRESHOLD` di `src/config/store.ts`.

## 7. Konfigurasi toko (`src/config/store.ts`)
Semua nilai kosong disembunyikan dari tampilan publik sampai Anda mengisinya.
- `whatsappNumber`: format internasional, hanya angka, contoh `62812xxxxxxxx`. Tanpa ini pemesanan tidak dapat dikirim.
- `social.tiktok / instagram / facebook`: URL `https://...` akun aktif.
- `email`: alamat resmi (tampil sebagai `mailto:`).
- `storeInfo`: informasi toko yang sudah dikonfirmasi (opsional).
- `NEW_ARRIVAL_PRODUCT_IDS`: daftar ID, contoh `["prod-3", "prod-9"]`. Kosong = section disembunyikan.
- `COLLECTIONS`: isi `id`, `title`, `description`, `heroImage` (opsional), `productIds`. Kosong = halaman Collections menampilkan "sedang disiapkan". Saat ini terisi 4 koleksi demo.

## 8. Production build
```bash
npm run build
```
Hasil ada di folder `dist/`. Pratinjau lokal: `npm run preview`.
Pemeriksaan berhasil: perintah selesai tanpa error dan folder `dist/` berisi `index.html` dan `assets/`.

## 9. Deploy (dilakukan Project Owner)
Cloudflare Pages (gratis): Framework React + Vite, Build command `npm run build`, Output directory `dist`. Cloudflare Pages menangani SPA routing secara otomatis selama tidak ada file `404.html`. Setelah deploy, uji refresh pada `/shop` dan `/product/prod-1`.

## 10. Catatan desain
- Logo punya dua varian tema dengan bentuk dan proporsi sama: `modernclothes-logo.png` (terang) dan `modernclothes-logo-dark.png` (hanya piksel navy gelap diubah menjadi putih lembut agar terbaca di mode gelap). File asli tetap ada sebagai `ModernClothes.original.png`.
- Animasi pembuka tampil setiap halaman dimuat atau di-refresh (tidak memakai sessionStorage) dan bisa dilewati lewat tombol Skip Intro; dilewati otomatis bila perangkat memakai pengaturan "kurangi gerakan".
- Font (Inter, Cormorant Garamond) dipasang lewat paket `@fontsource` agar tidak ada permintaan ke layanan eksternal.
- Gambar produk memakai URL dari `products.json` tanpa diubah.

## 11. Deploy ke GitHub Pages (subfolder portofolio)
Konfigurasi sudah disesuaikan: `vite.config.ts` memakai `base: "./"`, router memakai `HashRouter` (alamat `#/shop`, refresh aman tanpa pengaturan server), dan logo memakai `import.meta.env.BASE_URL`. Build dijalankan oleh workflow `.github/workflows/deploy.yml` di root portofolio. Konfigurasi yang sama tetap kompatibel dengan Cloudflare Pages.
