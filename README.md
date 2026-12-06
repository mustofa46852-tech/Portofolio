# Portofolio Ahmad Mustofa

Website portofolio yang menampilkan empat proyek. Halaman utama berupa HTML statis; ModernClothes memakai React + Vite sehingga perlu di-build sebelum tampil.

## Isi
| Proyek | Jenis | Perlu build |
|---|---|---|
| `kopi_senja/` | Landing page kedai kopi | Tidak |
| `Clean&Co/` | Landing page layanan kebersihan + kalkulator | Tidak |
| `SynapTask/` | Aplikasi to-do (LocalStorage) | Tidak |
| `ModernClothes/` | E-commerce fashion, order via WhatsApp | Ya (Vite) |

Setiap proyek punya `README.md` dan `dokumentasi.html` (dibuka dari tombol "Lihat Dokumentasi").

## Deploy ke GitHub Pages (disarankan: GitHub Actions)

Workflow `.github/workflows/deploy.yml` otomatis membangun ModernClothes lalu menerbitkan seluruh situs. Build berjalan di server GitHub, jadi tidak perlu `npm` di HP.

1. Buat repository di GitHub, lalu dari Termux:
   ```bash
   pkg install git
   cd Portofolio
   git init
   git add .
   git commit -m "Portofolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```
   Saat diminta password, pakai *Personal Access Token* (Settings → Developer settings → Tokens).
2. Di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Buka tab **Actions** dan tunggu workflow selesai. Situs ada di `https://USERNAME.github.io/REPO/`.

Setiap `git push` ke `main` akan menerbitkan ulang situs.

## Catatan teknis
- ModernClothes memakai `base: "./"` dan `HashRouter`, sehingga alamat halamannya berbentuk `.../ModernClothes/#/shop` dan refresh tidak menghasilkan 404 di GitHub Pages.
- Isi `ModernClothes/dist` tidak di-commit; dibuat oleh workflow.
- Nomor WhatsApp di Clean&Co dan konfigurasi toko ModernClothes (`src/config/store.ts`) masih data demo.
