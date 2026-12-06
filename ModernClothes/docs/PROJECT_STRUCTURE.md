MODERN CLOTHES

PROJECT STRUCTURE

Project Architecture & Code Organization Standards

Document Version: 1.0
Status: FINAL DRAFT — PENDING PROJECT OWNER APPROVAL
Project: ModernClothes
Architecture: Modular Frontend-Only React Application
Primary Language: TypeScript

---

1. DOCUMENT PURPOSE & SCOPE

1.1 Purpose

Dokumen ini menetapkan standar arsitektur, struktur direktori, organisasi kode, dan pengelolaan file dalam proyek ModernClothes.

Dokumen ini menjadi pedoman teknis resmi bagi AI 2 — Developer & Code Executor selama proses implementasi.

Tujuan utama:

1. Menentukan struktur direktori proyek.
2. Menetapkan tanggung jawab setiap direktori dan modul.
3. Memisahkan UI, business logic, data, state, dan konfigurasi.
4. Menjaga konsistensi organisasi kode.
5. Mencegah duplikasi komponen dan fungsi.
6. Mengatur ketergantungan antarmodul.
7. Menetapkan prosedur perubahan file.
8. Mempermudah pemeliharaan dan pengembangan fitur.
9. Memastikan implementasi dapat diperiksa dan diuji secara sistematis.

1.2 Scope

Dokumen ini mengatur:

- Struktur root proyek.
- Struktur direktori "src/".
- Arsitektur komponen dan halaman.
- Business logic.
- State management.
- Data management.
- Utilities dan custom hooks.
- Konfigurasi aplikasi.
- Routing.
- Styling dan assets.
- Storage strategy.
- Error handling.
- Accessibility dan performance responsibilities.
- Testing.
- Naming conventions.
- Dependency rules.
- File management.
- Dokumentasi dan workflow implementasi.

1.3 Document Boundaries

Dokumen ini tidak menggantikan dokumen lain.

Dokumen| Tanggung Jawab
DESIGN_RULES.md| Aturan visual, UI/UX, dan perilaku desain.
PROJECT_STRUCTURE.md| Arsitektur kode, direktori, dan organisasi file.
PROJECT_REPORT.md| Status implementasi dan hasil pengujian.
DESIGN_AUDIT_REPORT.md| Hasil evaluasi dan audit desain.
Page Specifications| Spesifikasi teknis dan perilaku setiap halaman.

Apabila terdapat perbedaan antara aturan desain dan struktur kode, AI Developer harus mempertahankan aturan desain yang telah disetujui tanpa mengubahnya secara sepihak.

---

2. PROJECT ARCHITECTURE

2.1 Technology Stack

ModernClothes menggunakan teknologi yang telah disepakati:

Technology| Responsibility
React| UI dan component architecture
Vite| Development server dan build tool
TypeScript| Static typing dan type safety
Tailwind CSS v4| Styling
React Router| Routing dan navigasi
Zustand| Global state management
Framer Motion| Animasi dan transisi
Lucide React| Icon library
LocalStorage| Penyimpanan data lokal
SessionStorage| Penyimpanan data sementara per sesi

Teknologi utama tidak boleh diganti tanpa persetujuan Project Owner.

2.2 Architectural Approach

ModernClothes menggunakan pendekatan modular frontend architecture.

Aplikasi dibagi menjadi beberapa tanggung jawab utama:

1. Presentation Layer — tampilan dan interaksi pengguna.
2. Application Layer — pengaturan alur dan koordinasi fitur.
3. Business Logic Layer — aturan dan perhitungan bisnis.
4. Data Layer — sumber dan pengolahan data.
5. State Layer — pengelolaan state aplikasi.
6. Infrastructure Utilities — helper, browser storage, dan integrasi eksternal seperti WhatsApp.

Pembagian tersebut merupakan pemisahan tanggung jawab secara logis. Tidak semua lapisan harus memiliki direktori tersendiri.

2.3 Architectural Principles

Seluruh implementasi wajib mengikuti prinsip:

- Modular.
- Reusable.
- Maintainable.
- Type-safe.
- Responsive.
- Lightweight.
- Consistent.
- Frontend-only.

Hindari abstraksi, dependensi, dan struktur bertingkat yang tidak memberikan manfaat nyata.

---

3. ROOT DIRECTORY ARCHITECTURE

Root directory menyimpan konfigurasi utama, dokumentasi, dan direktori aplikasi.

Tanggung jawab utamanya:

File / Directory| Responsibility
"public/"| Aset statis.
"src/"| Source code aplikasi.
"docs/"| Dokumentasi spesifikasi dan laporan tambahan.
"index.html"| HTML entry point Vite.
"package.json"| Metadata, dependencies, dan scripts.
"package-lock.json"| Dependency lockfile npm.
"tsconfig.json"| Konfigurasi TypeScript.
"vite.config.ts"| Konfigurasi Vite.
".gitignore"| File yang dikecualikan dari version control.
"DESIGN_RULES.md"| Pedoman desain.
"PROJECT_STRUCTURE.md"| Pedoman arsitektur proyek.
"PROJECT_REPORT.md"| Laporan implementasi.
"DESIGN_AUDIT_REPORT.md"| Laporan audit desain.

Ketentuan:

1. Jangan menempatkan source code aplikasi langsung di root.
2. Jangan membuat konfigurasi duplikat tanpa kebutuhan teknis.
3. Jangan menghapus konfigurasi yang masih digunakan.
4. Pertahankan dependency lockfile.
5. Dokumentasi harus memiliki lokasi resmi yang jelas.

---

4. OFFICIAL DIRECTORY STRUCTURE

Berikut struktur direktori target ModernClothes.

ModernClothes/
│
├── public/
│   ├── images/
│   │   ├── logo/
│   │   ├── products/
│   │   └── banners/
│   │
│   └── fonts/
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── illustrations/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── product/
│   │   ├── cart/
│   │   └── common/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Shop/
│   │   ├── Collections/
│   │   ├── ProductDetail/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Wishlist/
│   │   ├── About/
│   │   └── Contact/
│   │
│   ├── data/
│   │
│   ├── hooks/
│   │
│   ├── store/
│   │
│   ├── lib/
│   │
│   ├── types/
│   │
│   ├── config/
│   │
│   ├── routes/
│   │
│   ├── styles/
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── docs/
│   ├── page-specifications/
│   └── reports/
│
├── DESIGN_RULES.md
├── PROJECT_STRUCTURE.md
├── PROJECT_REPORT.md
├── DESIGN_AUDIT_REPORT.md
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore

Important: Struktur ini merupakan struktur target yang harus digunakan sebagai pedoman. Folder kosong tidak wajib dibuat sebelum terdapat kebutuhan implementasi nyata.

AI Developer tidak boleh menambahkan seluruh kemungkinan subfolder hanya untuk memenuhi diagram.

---

5. APPLICATION ENTRY & BOOTSTRAP

Bagian ini mengatur bagaimana aplikasi dimulai.

5.1 main.tsx

Bertanggung jawab untuk:

- Menginisialisasi React.
- Memasang root application.
- Memuat global stylesheet.
- Memasang provider atau konfigurasi global jika diperlukan.

"main.tsx" tidak boleh menjadi tempat implementasi seluruh fitur aplikasi.

5.2 App.tsx

Bertanggung jawab sebagai root application component.

Tanggung jawab:

- Menghubungkan struktur aplikasi utama.
- Menyediakan kerangka global jika diperlukan.
- Menghubungkan routing.
- Menjaga struktur root tetap sederhana.

5.3 Initialization Rules

Inisialisasi aplikasi harus dilakukan secara terorganisasi.

Hindari:

- Inisialisasi berulang di berbagai halaman.
- Menjalankan operasi berat tanpa kebutuhan.
- Menempatkan business logic di entry point.
- Membuat global provider yang tidak diperlukan.

---

6. SOURCE DIRECTORY ARCHITECTURE

Direktori "src/" merupakan lokasi seluruh source code aplikasi.

Setiap subdirektori harus memiliki tanggung jawab yang jelas.

Pemisahan direktori tidak boleh dilakukan hanya berdasarkan jumlah file, tetapi berdasarkan fungsi dan tanggung jawab kode.

---

7. COMPONENT ARCHITECTURE

7.1 General Rules

Komponen React bertanggung jawab untuk menyusun UI dan menangani interaksi yang berkaitan langsung dengan tampilan.

Komponen harus:

- Memiliki tanggung jawab jelas.
- Dapat digunakan kembali jika memang diperlukan.
- Menghindari business logic kompleks.
- Menghindari duplikasi.
- Mengikuti design specification.

7.2 Shared Components

Shared components disimpan dalam:

"src/components/"

Pembagian kategori:

ui/

Komponen dasar antarmuka.

Contoh:

- Button.
- Input.
- Modal.
- Badge.
- Toast.
- Dropdown.
- Skeleton.

layout/

Komponen kerangka website.

Contoh:

- Navbar.
- Footer.
- AnnouncementBar.
- NavigationDrawer.
- PageContainer.

product/

Komponen terkait produk.

Contoh:

- ProductCard.
- ProductGrid.
- ProductImage.
- ProductPrice.
- ProductQuickView.
- StockIndicator.

cart/

Komponen terkait keranjang.

Contoh:

- CartItem.
- CartSummary.
- CartQuantityControl.

common/

Komponen umum yang tidak termasuk kategori khusus lainnya.

Contoh:

- LoadingState.
- EmptyState.
- ErrorState.
- SectionHeading.

7.3 Page-Specific Components

Komponen yang hanya digunakan oleh satu halaman dapat disimpan di dalam direktori halaman tersebut.

Contoh:

pages/
└── Home/
    ├── Home.tsx
    └── components/
        ├── HeroSection.tsx
        ├── FeaturedCategories.tsx
        └── BrandStory.tsx

Jika komponen kemudian digunakan oleh beberapa halaman, pertimbangkan pemindahannya ke "src/components/".

Pemindahan harus mempertimbangkan dampak terhadap import dan dependensi.

7.4 Component Reusability Rules

1. Jangan membuat komponen duplikat.
2. Jangan menjadikan semua elemen kecil sebagai komponen terpisah tanpa alasan.
3. Jangan memindahkan komponen khusus halaman menjadi global hanya karena kemungkinan penggunaan di masa depan.
4. Komponen reusable harus memiliki API props yang jelas.
5. Hindari komponen yang menangani terlalu banyak tanggung jawab.

---

8. PAGE MODULE ARCHITECTURE

8.1 Page Organization

Setiap halaman utama memiliki direktori sendiri di:

"src/pages/"

Halaman yang direncanakan:

Page| Responsibility
Home| Halaman utama toko.
Shop| Katalog seluruh produk.
Collections| Kurasi koleksi produk.
ProductDetail| Informasi dan interaksi produk.
Cart| Keranjang belanja.
Checkout| Formulir dan persiapan pesanan.
Wishlist| Daftar produk favorit.
About| Informasi brand.
Contact| Informasi dan saluran kontak.

8.2 Page Module Standard

Contoh struktur:

Shop/
├── Shop.tsx
└── components/
    ├── ShopHeader.tsx
    ├── ShopFilters.tsx
    └── ShopToolbar.tsx

Aturan:

- File utama menjadi entry point halaman.
- Komponen khusus halaman disimpan secara lokal.
- Shared components digunakan dari "src/components/".
- Business logic kompleks tidak boleh menumpuk dalam file halaman.
- Data tidak boleh diduplikasi secara manual.
- Struktur halaman harus mengikuti Page Specification yang telah disetujui.

8.3 Page Responsibility

Halaman bertanggung jawab mengoordinasikan komponen dan kebutuhan fitur pada halaman tersebut.

Halaman tidak boleh menjadi tempat penyimpanan seluruh fungsi, data, dan logika aplikasi.

---

9. BUSINESS LOGIC ARCHITECTURE

Business logic merupakan aturan dan proses yang berkaitan dengan fungsi bisnis ModernClothes.

Contoh:

- Perhitungan subtotal.
- Perhitungan total pesanan.
- Pengelolaan kuantitas produk.
- Validasi data pesanan.
- Penyusunan informasi pesanan WhatsApp.
- Pengolahan informasi produk.

9.1 Separation Rules

Business logic harus dipisahkan dari UI apabila:

- Memiliki perhitungan atau aturan yang kompleks.
- Digunakan oleh beberapa komponen atau halaman.
- Perlu diuji secara terpisah.
- Memiliki tanggung jawab yang jelas.

Fungsi sederhana yang hanya digunakan sekali tidak harus dipisahkan secara berlebihan.

9.2 Business Logic Location

Fungsi sederhana dan reusable dapat ditempatkan di "src/lib/".

Jika suatu fitur berkembang menjadi modul kompleks, AI Developer boleh mengusulkan pemisahan khusus.

Namun, penambahan direktori atau perubahan arsitektur harus memiliki alasan teknis dan mengikuti Change Control.

9.3 WhatsApp Ordering Logic

Penyusunan pesan WhatsApp harus dipisahkan dari komponen tombol atau UI.

Tanggung jawab logika ini meliputi:

- Mengambil informasi produk.
- Mengambil kuantitas.
- Menghitung total pesanan.
- Menyusun informasi pelanggan jika tersedia.
- Membentuk pesan pesanan.
- Menghasilkan tautan WhatsApp.

Nomor WhatsApp toko harus berasal dari konfigurasi resmi.

Jangan membuat nomor WhatsApp fiktif.

---

10. STATE MANAGEMENT ARCHITECTURE

ModernClothes menggunakan Zustand untuk global state management.

10.1 Global State

State yang digunakan oleh beberapa bagian aplikasi dapat dikelola melalui Zustand.

Contoh:

Store| Responsibility
cartStore| Data keranjang.
wishlistStore| Data wishlist.
themeStore| Preferensi tema.
customerStore| Data formulir pelanggan jika perlu dibagikan antarkomponen.

Nama dan jumlah store dapat disesuaikan dengan kebutuhan implementasi.

10.2 Local State

Tidak semua state harus menggunakan Zustand.

Gunakan React local state untuk:

- Status modal.
- Dropdown terbuka atau tertutup.
- Input sementara.
- Tab aktif.
- Status UI lokal.
- Interaksi sederhana pada satu komponen.

10.3 State Management Rules

1. Jangan memasukkan seluruh state aplikasi ke Zustand.
2. Jangan menyimpan state yang sama di banyak tempat.
3. Hindari ketergantungan berlebihan antartoko.
4. Gunakan selector untuk mengambil state yang diperlukan.
5. Pisahkan state UI dan data bisnis jika tanggung jawabnya berbeda.

---

11. DATA ARCHITECTURE

11.1 Data Source

Data produk ModernClothes menggunakan sumber data statis yang telah disediakan.

Direktori utama:

"src/data/"

Data produk tidak boleh disalin secara manual ke setiap halaman.

11.2 Data Responsibilities

Data architecture bertanggung jawab terhadap:

- Penyimpanan data statis.
- Pengambilan data.
- Validasi struktur data.
- Konsistensi tipe data.
- Penyediaan data untuk komponen.

11.3 Product Data Rules

1. Gunakan satu sumber utama data produk.
2. Pertahankan ID produk yang unik.
3. Ikuti interface Product yang telah ditentukan.
4. Jangan mengarang informasi produk.
5. Jangan mengubah harga atau stok tanpa persetujuan.
6. Validasi data sebelum digunakan.
7. Jangan menganggap ID produk menunjukkan urutan produk terbaru.

Data New Arrivals harus mengikuti konfigurasi ID produk yang ditentukan secara eksplisit.

11.4 Data and State Separation

Data produk statis dan state pengguna harus dibedakan.

Contoh:

- Informasi produk berasal dari data produk.
- Produk yang dipilih pengguna berasal dari cart state.
- Produk favorit berasal dari wishlist state.
- Informasi formulir berasal dari input pengguna.

Jangan membuat salinan data produk lengkap di dalam LocalStorage jika cukup menyimpan ID dan informasi kuantitas yang diperlukan.

---

12. UTILITY & HOOK ARCHITECTURE

12.1 Utilities

Utility functions disimpan di:

"src/lib/"

Contoh:

- "formatCurrency.ts"
- "whatsapp.ts"
- "storage.ts"
- "productHelpers.ts"

Utilities digunakan untuk fungsi yang dapat dipakai kembali dan tidak bergantung pada siklus hidup React.

12.2 Custom Hooks

Custom hooks disimpan di:

"src/hooks/"

Contoh:

- "useTheme.ts"
- "useLocalStorage.ts"
- "useDebounce.ts"
- "useMediaQuery.ts"

Custom hooks digunakan untuk mengelola reusable logic yang membutuhkan React hooks atau lifecycle.

12.3 Separation Rules

Utilities| Custom Hooks
Tidak membutuhkan React lifecycle.| Menggunakan React hooks.
Berisi fungsi umum.| Mengelola logic berbasis React.
Dapat digunakan di luar komponen React.| Dipanggil dari komponen atau custom hooks lain.

Jangan membuat custom hook untuk fungsi sederhana yang tidak memerlukan React.

---

13. CONFIGURATION ARCHITECTURE

Direktori:

"src/config/"

Menyimpan konfigurasi aplikasi.

Contoh:

- "storeConfig.ts"
- "navigationConfig.ts"
- "themeConfig.ts"

Tanggung jawab:

- Konfigurasi identitas toko.
- Nomor WhatsApp.
- Konfigurasi navigasi.
- Konfigurasi aplikasi yang digunakan bersama.

13.1 Configuration Rules

1. Hindari hardcoding konfigurasi yang digunakan di banyak tempat.
2. Gunakan satu sumber konfigurasi untuk informasi toko.
3. Jangan menduplikasi konfigurasi.
4. Jangan menyimpan secret atau kredensial sensitif di frontend.
5. Jangan menganggap environment variable frontend sebagai informasi rahasia.

---

14. ROUTING ARCHITECTURE

ModernClothes menggunakan React Router.

Direktori:

"src/routes/"

Tanggung jawab:

- Definisi route.
- Pengaturan layout route.
- Penghubungan halaman.
- Lazy loading jika diperlukan.
- Penanganan route tidak ditemukan.

14.1 Routing Rules

1. Konfigurasi route dikelola secara terpusat.
2. Hindari definisi route berulang.
3. Gunakan parameter dinamis untuk detail produk.
4. Sediakan halaman 404.
5. Gunakan lazy loading jika memberikan manfaat.
6. Routing harus mengikuti navigasi yang disetujui.

Routing tidak boleh menentukan desain halaman secara sepihak.

---

15. STYLING ARCHITECTURE

ModernClothes menggunakan Tailwind CSS v4.

Direktori:

"src/styles/"

Contoh:

styles/
├── index.css
└── tokens.css

Pembagian dapat disesuaikan dengan kebutuhan implementasi.

15.1 Styling Responsibilities

- Global stylesheet.
- Design tokens.
- Theme variables.
- Global typography rules.
- Styling dasar aplikasi.

15.2 Styling Rules

1. Gunakan Tailwind CSS v4 sesuai konfigurasi proyek.
2. Hindari konfigurasi Tailwind versi lama tanpa kebutuhan.
3. Hindari duplikasi CSS.
4. Gunakan design tokens yang konsisten.
5. Jangan membuat nilai desain baru yang bertentangan dengan DESIGN_RULES.md.
6. Styling komponen harus tetap mudah dipelihara.

Detail warna, tipografi, spacing, radius, shadows, dan perilaku visual mengikuti DESIGN_RULES.md serta Design System yang telah disetujui.

---

16. ASSET MANAGEMENT

Aset aplikasi dibagi menjadi dua lokasi utama.

16.1 public/

Digunakan untuk aset statis yang perlu diakses langsung melalui URL.

Contoh:

- Logo.
- Gambar produk.
- Banner.
- Font lokal.

16.2 src/assets/

Digunakan untuk aset yang diimpor melalui modul aplikasi.

Contoh:

- Ilustrasi.
- Ikon khusus.
- Gambar dekoratif.
- Aset visual komponen.

16.3 Asset Rules

1. Jangan menduplikasi aset.
2. Gunakan aset brand yang telah disetujui.
3. Gunakan nama file deskriptif.
4. Pertahankan rasio gambar sesuai kebutuhan desain.
5. Gunakan format gambar modern jika tersedia dan sesuai.
6. Sediakan fallback untuk gambar yang gagal dimuat.
7. Hindari memuat aset besar secara tidak perlu.
8. Jangan mengganti aset produk tanpa persetujuan.

Pemilihan lokasi aset harus konsisten. Jangan menyimpan aset yang sama sekaligus di public dan src/assets.

---
17. Persistence & Storage Strategy

17.1 Prinsip Penyimpanan

ModernClothes menggunakan penyimpanan sisi klien (client-side storage) tanpa backend maupun database eksternal.

Teknologi penyimpanan:

- LocalStorage: menyimpan data yang perlu dipertahankan setelah browser ditutup, seperti keranjang belanja, wishlist, preferensi tema, dan informasi pelanggan yang diperlukan untuk proses pemesanan.
- SessionStorage: menyimpan data sementara selama sesi browser berlangsung, seperti status tampilan Opening Animation.

Penyimpanan harus memiliki validasi data, penanganan error, dan mekanisme pemulihan jika data tidak dapat dibaca.

17.2 Data Pelanggan dan Privasi

Formulir pelanggan hanya boleh meminta informasi yang benar-benar diperlukan untuk memproses pesanan dan pengiriman.

Informasi yang dapat dikumpulkan:

- Nama pelanggan.
- Nomor WhatsApp aktif.
- Alamat pengiriman.
- Kota atau kabupaten.
- Kode pos jika memang diperlukan.
- Catatan pesanan (opsional).

Ketentuan:

1. Tidak menyediakan sistem login atau registrasi pelanggan.
2. Tidak meminta username, password, atau informasi autentikasi lainnya.
3. Tidak mengumpulkan email, tanggal lahir, maupun informasi pribadi lain yang tidak diperlukan untuk pemesanan.
4. Informasi pelanggan hanya digunakan untuk membantu proses pemesanan dan pengiriman.
5. Data pelanggan yang disimpan di LocalStorage harus dapat dilihat, diedit, dan dihapus oleh pelanggan.
6. Jangan menyimpan informasi pembayaran, kata sandi, atau data sensitif lainnya.
7. Data pesanan diteruskan ke WhatsApp setelah pelanggan melakukan tindakan untuk melanjutkan atau mengirim pesanan.
8. Pelanggan harus memperoleh penjelasan yang mudah dipahami mengenai tujuan pengumpulan dan penggunaan datanya.

17.3 Aturan Pengelolaan Data

- Data LocalStorage harus memiliki struktur yang konsisten.
- Data harus divalidasi sebelum digunakan.
- Aplikasi harus menangani kondisi ketika LocalStorage tidak tersedia atau mengalami error.
- Penghapusan data harus dilakukan secara terkontrol agar tidak menghapus data lain yang tidak berkaitan.
- Jangan menganggap data LocalStorage sebagai penyimpanan permanen atau aman untuk informasi sensitif.
- Tidak ada sinkronisasi data pelanggan ke server karena proyek tidak menggunakan backend.

17.4 Batasan Arsitektur

Seluruh mekanisme penyimpanan harus tetap mengikuti prinsip frontend-only.

Dilarang menambahkan:

- Backend atau server aplikasi.
- Database eksternal.
- Sistem autentikasi pelanggan.
- Serverless Functions.
- Layanan penyimpanan pelanggan berbasis server.
- Sistem pembayaran otomatis.

WhatsApp tetap menjadi sarana komunikasi utama untuk menyelesaikan proses pemesanan antara pelanggan dan pihak toko.
18. ERROR HANDLING ARCHITECTURE

Aplikasi harus menangani kondisi kesalahan secara konsisten.

Contoh:

- Produk tidak ditemukan.
- Data produk tidak valid.
- Gambar gagal dimuat.
- LocalStorage tidak tersedia.
- Data storage rusak.
- Input formulir tidak valid.
- Halaman tidak ditemukan.
- Kesalahan saat menyiapkan tautan WhatsApp.

18.1 Error Handling Rules

1. Jangan membiarkan kesalahan penting menghasilkan UI yang rusak.
2. Gunakan fallback yang sesuai.
3. Bedakan error, loading, dan empty state.
4. Berikan pesan yang dapat dipahami pengguna.
5. Hindari menampilkan informasi teknis internal secara langsung kepada pengguna.
6. Jangan menyembunyikan kesalahan yang seharusnya dilaporkan kepada Developer.

---

19. ACCESSIBILITY & PERFORMANCE RESPONSIBILITIES

Aspek visual dan perilaku desain mengikuti DESIGN_RULES.md.

Namun, secara teknis implementasi wajib memperhatikan:

19.1 Accessibility

- Semantic HTML.
- Label untuk input.
- Keyboard accessibility.
- Focus management.
- Alt text untuk gambar yang bermakna.
- Kontras dan reduced motion sesuai standar desain.
- Penggunaan elemen interaktif yang tepat.

19.2 Performance

- Hindari render yang tidak diperlukan.
- Gunakan lazy loading untuk aset yang sesuai.
- Prioritaskan pemuatan aset utama.
- Gunakan code splitting jika bermanfaat.
- Hindari dependensi yang tidak diperlukan.
- Optimalkan ukuran aset.
- Hindari layout shift yang tidak perlu.

Jangan mengorbankan keterbacaan dan maintainability hanya demi optimasi yang tidak terukur.

---

20. NAMING CONVENTIONS

Gunakan konvensi penamaan yang konsisten.

File Type| Convention| Example
React Component| PascalCase| ProductCard.tsx
Page Component| PascalCase| Shop.tsx
Custom Hook| camelCase + use| useTheme.ts
Utility| camelCase| formatCurrency.ts
Store| camelCase| cartStore.ts
Type Definition| camelCase| product.ts
Configuration| camelCase| storeConfig.ts
Stylesheet| kebab-case| index.css
Documentation| UPPER_SNAKE_CASE| SHOP_SPECIFICATION.md

Ketentuan:

1. Nama harus menggambarkan tanggung jawab.
2. Hindari nama ambigu.
3. Gunakan ekstensi ".tsx" untuk file yang berisi JSX.
4. Gunakan ".ts" untuk TypeScript tanpa JSX.
5. Pertahankan konsistensi penamaan antarfitur.

---

21. DEPENDENCY RULES

Ketergantungan antarmodul harus terkontrol.

21.1 General Dependency Principles

- Pages dapat menggunakan Components.
- Pages dapat menggunakan Hooks, Store, Types, Config, dan Lib sesuai kebutuhan.
- Components dapat menggunakan Hooks, Store, Types, dan Lib sesuai kebutuhan.
- Store dapat menggunakan Types dan Lib.
- Lib tidak boleh bergantung pada Pages.
- Types harus independen dari komponen UI.
- Config tidak boleh bergantung pada halaman tertentu.
- Routes bertanggung jawab menghubungkan halaman dengan sistem navigasi.

21.2 Dependency Restrictions

Dilarang:

1. Membuat circular dependencies.
2. Membuat komponen global bergantung pada halaman tertentu.
3. Menempatkan business logic kompleks di dalam UI.
4. Mengimpor modul internal secara tidak konsisten.
5. Membuat ketergantungan yang tidak diperlukan.
6. Menambahkan library baru tanpa alasan teknis.

21.3 Dependency Approval

Penambahan dependency utama atau perubahan teknologi harus mendapat persetujuan Project Owner.

---

22. CODE ORGANIZATION RULES

Seluruh kode wajib mengikuti standar berikut:

1. Pisahkan UI, data, business logic, state, dan konfigurasi.
2. Hindari satu file dengan terlalu banyak tanggung jawab.
3. Gunakan komponen reusable secara tepat.
4. Hindari duplikasi fungsi.
5. Gunakan TypeScript secara konsisten.
6. Hindari penggunaan "any" tanpa alasan teknis yang jelas.
7. Gunakan props dan tipe data yang jelas.
8. Hindari circular dependencies.
9. Jangan membuat abstraksi berlebihan.
10. Jangan membuat file kosong tanpa kebutuhan.
11. Jangan mengubah file yang tidak berkaitan dengan scope pekerjaan tanpa alasan.
12. Pertahankan konsistensi pola implementasi.

---

23. TESTING ARCHITECTURE

Testing harus dilakukan secara bertahap sesuai kebutuhan proyek.

23.1 Required Checks

Setiap milestone implementasi minimal harus menjalani:

1. TypeScript checking.
2. Production build.
3. Pemeriksaan fungsional sesuai scope.
4. Pemeriksaan responsive jika menyangkut UI.
5. Pemeriksaan browser untuk alur penting.

23.2 Functional Testing Priorities

Alur penting ModernClothes yang perlu diuji:

- Navigasi halaman.
- Pencarian dan filter produk.
- Product detail.
- Add to cart.
- Update quantity.
- Remove cart item.
- Wishlist.
- Theme toggle.
- Customer form.
- WhatsApp ordering.
- LocalStorage persistence.
- Intro animation behavior.

23.3 Additional Testing

Unit testing dan integration testing dapat ditambahkan jika kompleksitas fitur membutuhkannya.

Penambahan framework testing atau dependency baru harus memiliki alasan teknis yang jelas dan mengikuti aturan perubahan dependency.

23.4 Testing Report

AI Developer harus melaporkan hasil aktual.

Gunakan status:

- PASSED.
- FAILED.
- NOT TESTED.
- BLOCKED.

Jangan menyatakan pengujian berhasil apabila belum benar-benar dijalankan.

---

24. FILE MANAGEMENT RULES

24.1 Before Creating Files

AI Developer wajib:

1. Memeriksa apakah fungsi serupa sudah tersedia.
2. Menentukan tanggung jawab file.
3. Menentukan direktori yang tepat.
4. Memastikan tidak terjadi duplikasi.
5. Memastikan file memang dibutuhkan.

24.2 Before Moving Files

AI Developer wajib:

1. Mengidentifikasi seluruh import terkait.
2. Memeriksa dampak terhadap routing.
3. Memeriksa dampak terhadap dependency.
4. Memperbarui seluruh referensi.
5. Menjalankan pemeriksaan setelah pemindahan.

24.3 Before Deleting Files

AI Developer wajib:

1. Memastikan file tidak digunakan.
2. Memeriksa dependency.
3. Memeriksa dampak terhadap fitur.
4. Menjelaskan alasan penghapusan.
5. Melaporkan perubahan.

24.4 File Creation Restrictions

AI Developer tidak boleh:

- Membuat file secara acak.
- Membuat duplikasi komponen.
- Membuat folder hanya untuk memenuhi diagram.
- Memindahkan file tanpa pemeriksaan.
- Menghapus file tanpa alasan.
- Mengubah arsitektur utama secara sepihak.

---

25. DOCUMENTATION STRUCTURE

Dokumentasi proyek memiliki lokasi dan tanggung jawab masing-masing.

25.1 Root Documentation

Dokumen utama disimpan di root:

- DESIGN_RULES.md
- PROJECT_STRUCTURE.md
- PROJECT_REPORT.md
- DESIGN_AUDIT_REPORT.md

25.2 Page Specifications

Spesifikasi halaman disimpan di:

"docs/page-specifications/"

Contoh:

docs/
└── page-specifications/
    ├── HOMEPAGE_SPECIFICATION.md
    ├── SHOP_SPECIFICATION.md
    ├── COLLECTIONS_SPECIFICATION.md
    ├── PRODUCT_DETAIL_SPECIFICATION.md
    ├── CART_SPECIFICATION.md
    ├── CHECKOUT_SPECIFICATION.md
    ├── WISHLIST_SPECIFICATION.md
    ├── ABOUT_SPECIFICATION.md
    └── CONTACT_SPECIFICATION.md

25.3 Reports

Laporan tambahan disimpan di:

"docs/reports/"

Jangan membuat salinan dokumen utama di direktori lain.

---

26. IMPLEMENTATION WORKFLOW

Setiap milestone harus mengikuti prosedur berikut.

Step 1 — Documentation Review

AI Developer wajib membaca:

- DESIGN_RULES.md.
- PROJECT_STRUCTURE.md.
- Page Specification terkait.
- PROJECT_REPORT.md.

Step 2 — Current Code Inspection

Periksa kondisi kode aktual sebelum melakukan perubahan.

Identifikasi:

- File yang sudah tersedia.
- Komponen yang dapat digunakan kembali.
- Fungsi yang sudah tersedia.
- Dependency terkait.
- Potensi konflik.

Step 3 — Implementation Planning

Tentukan:

- Tujuan pekerjaan.
- Scope.
- File yang akan dibuat.
- File yang akan diubah.
- Integrasi yang diperlukan.
- Acceptance criteria.

Step 4 — Implementation

Kerjakan hanya fitur yang telah ditugaskan.

Jangan mengerjakan milestone berikutnya tanpa persetujuan.

Step 5 — Verification

Jalankan pemeriksaan sesuai kebutuhan:

- TypeScript.
- Production build.
- Functional testing.
- Responsive testing.
- Browser testing.

Step 6 — Reporting

Perbarui PROJECT_REPORT.md dan serahkan laporan kepada Project Owner.

---

27. CHANGE CONTROL

Perubahan arsitektur harus mengikuti persetujuan Project Owner.

Persetujuan diperlukan apabila perubahan:

- Mengubah teknologi utama.
- Mengubah arsitektur aplikasi.
- Mengubah sistem routing secara signifikan.
- Mengubah state management.
- Memindahkan modul utama.
- Menambahkan dependency utama.
- Memperkenalkan layanan eksternal.
- Mengubah batas frontend-only.

Perubahan kecil yang masih mengikuti arsitektur dapat dilakukan dalam scope pekerjaan, tetapi tetap harus dilaporkan.

AI Developer tidak memiliki kewenangan untuk mengubah keputusan arsitektur utama secara sepihak.

---

28. FINAL ARCHITECTURE PRINCIPLES

Arsitektur ModernClothes harus memenuhi prinsip berikut:

1. Terstruktur, tetapi tidak berlebihan.
2. Modular, tetapi tidak terfragmentasi.
3. Reusable, tetapi tidak memaksakan abstraksi.
4. Konsisten, tetapi tetap fleksibel terhadap kebutuhan nyata.
5. Type-safe dan mudah dipelihara.
6. Memisahkan UI, business logic, data, dan state.
7. Mengikuti seluruh keputusan Project Owner.
8. Mempertahankan arsitektur frontend-only.
9. Mendukung implementasi dan pengujian bertahap.
10. Tidak melakukan perubahan arsitektur tanpa alasan teknis.

Final Principle:

Setiap file harus memiliki tujuan, tanggung jawab, dan lokasi yang jelas.

Tidak ada implementasi yang boleh dilakukan secara acak.

Arsitektur harus membantu pengembangan ModernClothes menjadi lebih terorganisasi, bukan justru menambah kompleksitas yang tidak diperlukan.

---

END OF DOCUMENT

PROJECT: ModernClothes HP
DOCUMENT: PROJECT_STRUCTURE.md
VERSION: 1.0
STATUS: FINAL DRAFT — PENDING PROJECT OWNER APPROVAL