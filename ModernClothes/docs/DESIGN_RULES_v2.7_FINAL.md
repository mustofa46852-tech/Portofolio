MODERNCLOTHES — DESIGN RULES & PROJECT CHECKPOINTS
Versi Dokumen: 2.7 — FINAL DOCUMENTATION REVISION
Basis Revisi: Finalisasi berdasarkan audit DESIGN_RULEES_v2.6.md

Nama Proyek: ModernClothes
Tagline: Trendy Fashion for Everyone.
Jenis Proyek: Premium Fashion E-Commerce Website
Tujuan: Portfolio Front-End Development sekaligus toko pakaian online yang fungsional.
Pemilik Keputusan: Project Owner
Status Dokumen: Acuan utama desain, arsitektur, batasan proyek, dan keputusan yang telah disetujui.
Catatan Status: FINAL sebagai revisi dokumentasi; status persetujuan setiap halaman dan status implementasi tetap mengikuti checkpoint masing-masing.

---

0. DOKUMEN DAN SISTEM PERSETUJUAN

Dokumen ini merupakan sumber acuan utama untuk seluruh pengembangan ModernClothes.

Dokumen ini digunakan oleh:

- AI 1 — Project Architect & Prompt Engineer.
- AI 2 — Developer / Implementer.
- Project Owner.

0.1 Prinsip Utama

1. Keputusan yang telah disetujui tidak boleh diubah tanpa persetujuan eksplisit Project Owner.
2. AI boleh memberikan rekomendasi, tetapi tidak boleh menganggap rekomendasi sebagai keputusan.
3. AI Developer tidak boleh menambahkan fitur yang bertentangan dengan batasan proyek.
4. Implementasi harus mengikuti desain dan teknologi yang telah disetujui.
5. Setiap perubahan penting harus dicatat dalam "PROJECT_REPORT.md".
6. AI tidak boleh mengklaim fitur telah selesai atau diuji jika belum benar-benar dilakukan.
7. Setiap fase besar harus menunggu persetujuan Project Owner sebelum dilanjutkan.

0.2 Status Checkpoint

Gunakan status berikut:

- "[x] APPROVED" — Telah disetujui Project Owner.
- "[ ] PENDING APPROVAL" — Masih membutuhkan persetujuan.
- "[ ] NOT IMPLEMENTED" — Keputusan sudah ada, tetapi belum diimplementasikan.
- "[ ] IMPLEMENTED" — Sudah diimplementasikan.
- "[ ] TESTED" — Sudah diuji dan hasilnya tercatat.

Persetujuan desain tidak otomatis berarti implementasi telah selesai.

---

1. PROJECT IDENTITY

1.1 Identitas Brand

- Brand Name: ModernClothes.
- Tagline: Trendy Fashion for Everyone.
- Project Type: Fashion E-Commerce Website.
- Primary Purpose: Portfolio project dan functional online clothing store.
- Business Model: Product browsing dan pemesanan melalui WhatsApp.

Seluruh produk dijual di bawah brand ModernClothes.

Nama brand lain yang terdapat pada data produk merupakan label brand produk, bukan berarti toko ini memiliki beberapa identitas brand utama.

1.2 Tujuan Website

ModernClothes harus berfungsi sebagai:

1. Portfolio proyek Front-End Development.
2. Toko online pakaian yang dapat digunakan untuk melihat produk.
3. Platform penyusunan pesanan melalui keranjang.
4. Media komunikasi pemesanan melalui WhatsApp.

Website tidak boleh hanya menjadi landing page atau mockup visual tanpa fungsi belanja yang nyata.

1.3 Fitur yang Tidak Dibutuhkan

- Admin Dashboard.
- Login dan registrasi pengguna.
- Sistem pembayaran otomatis.
- Payment Gateway.
- Manajemen pesanan berbasis server.
- Database server.
- Backend API.

---

2. DESIGN DIRECTION

2.1 Konsep Utama: HYBRID LUXURY STORE

ModernClothes menggunakan kombinasi:

- Modern Fashion Store.
- Luxury Minimalist.
- Editorial Fashion Design.
- Premium E-Commerce Experience.

Website harus terlihat elegan, sophisticated, modern, dan profesional.

Hindari template e-commerce generik serta elemen visual yang terlalu rumit.

2.2 Karakteristik Visual

Karakteristik yang harus dipertahankan:

- Generous whitespace.
- Clean layouts.
- Premium typography.
- Large editorial photography.
- Elegant product cards.
- Subtle animations.
- Carefully balanced spacing.
- Consistent visual hierarchy.
- Minimalist navigation.

Desain harus memiliki identitas visual konsisten dan tidak terlihat seperti kumpulan komponen dari berbagai template.

2.3 Color Identity

Gunakan logo ModernClothes sebagai referensi identitas utama.

Warna identitas:

- Deep Navy Blue.
- Turquoise.
- Cyan.
- Blue-to-Turquoise Gradient.

Light Mode

- White backgrounds.
- Soft neutral surfaces.
- Dark typography.
- Turquoise accents.

Dark Mode

- Deep charcoal backgrounds.
- Dark neutral surfaces.
- White typography.
- Turquoise accents.

Pertahankan kontras dan keterbacaan pada kedua tema.

Gunakan token warna dari ModernClothes Design System v1.2 sebagai referensi implementasi.

Jangan membuat palet warna baru tanpa alasan dan persetujuan yang jelas.

2.4 Typography

Gunakan:

- Cormorant Garamond: Heading dan elemen editorial.
- Inter: Body text, navigasi, tombol, formulir, dan elemen UI.

Tipografi harus memiliki hierarki jelas dan mudah dibaca pada seluruh ukuran layar.

2.5 Visual Consistency

Seluruh halaman harus konsisten dalam:

- Warna.
- Tipografi.
- Spacing.
- Border radius.
- Shadow.
- Button style.
- Form elements.
- Product cards.
- Navigation.
- Animation.

Jangan membuat variasi visual yang tidak memiliki alasan desain yang jelas.

---

3. TECHNOLOGY STACK

3.1 Stack yang Disetujui

Technology| Purpose
React| Front-end framework
Vite| Development dan build tool
TypeScript| Type safety
Tailwind CSS v4| Styling
React Router| Routing dan navigasi
Zustand| Global state management
Framer Motion| Animation
Lucide React| Icon library
LocalStorage| Persistent client-side data
sessionStorage| Penanda intro dalam sesi browser

Stack ini dikunci dan tidak boleh diganti tanpa persetujuan Project Owner.

3.2 Aturan Implementasi

- Gunakan React functional components.
- Gunakan TypeScript secara konsisten.
- Gunakan Tailwind CSS v4 dengan pendekatan CSS-first.
- Gunakan CSS variables dan "@theme" untuk design tokens.
- Jangan menggunakan konfigurasi Tailwind v3 seperti "tailwind.config.js" tanpa alasan teknis dan persetujuan.
- Gunakan React Router untuk navigasi.
- Gunakan lazy loading untuk halaman yang sesuai.
- Gunakan Zustand untuk state global yang diperlukan.
- Gunakan Framer Motion untuk animasi.
- Hindari dependensi yang tidak diperlukan.
- Jangan menambahkan framework atau library baru tanpa alasan yang jelas.

---

4. PROJECT ARCHITECTURE & TECHNICAL RESTRICTIONS

4.1 Frontend-Only Architecture

STATUS: APPROVED

ModernClothes harus menggunakan arsitektur frontend-only.

Seluruh fitur inti website harus berjalan tanpa backend.

Dilarang menambahkan:

- Backend server.
- Database server.
- Backend API.
- Serverless functions.
- Sistem autentikasi berbasis server.
- Layanan berbayar yang menjadi ketergantungan fitur utama.

Jika suatu fitur membutuhkan backend, fitur tersebut harus dirancang ulang menjadi solusi frontend-only atau tidak dimasukkan.

Perubahan arsitektur hanya dapat dilakukan setelah Project Owner mengubah keputusan ini secara eksplisit.

4.2 Client-Side Storage

Gunakan LocalStorage untuk menyimpan data yang diperlukan di perangkat pengguna.

Data yang dapat disimpan meliputi:

- Cart.
- Wishlist.
- Customer information.
- Theme preference.
- Recently viewed products.

Gunakan sessionStorage untuk kebutuhan intro animation yang telah disetujui.

Jangan menyimpan:

- Password.
- Payment credentials.
- Informasi pembayaran sensitif.

Pahami bahwa LocalStorage hanya menyimpan data secara lokal pada browser pengguna.

LocalStorage bukan database terpusat dan tidak menyinkronkan data antarperangkat.

4.3 State Management

Zustand digunakan untuk mengelola state yang dibutuhkan, termasuk:

- Cart.
- Wishlist.
- Theme.
- Customer information.
- Recently viewed products.
- Toast notifications.

Jangan memindahkan seluruh state aplikasi ke satu tempat tanpa pertimbangan arsitektur.

---

5. FREE DEPLOYMENT REQUIREMENTS

STATUS: APPROVED

ModernClothes harus dapat dipublikasikan secara online dengan total biaya deployment Rp0.

Project Owner tidak ingin membeli atau menyewa:

- Paid hosting.
- Custom domain.
- Dedicated server.
- Paid deployment services.

Website harus menggunakan layanan hosting gratis dan subdomain gratis.

5.1 Preferred Deployment Platform

Platform utama yang direncanakan:

Cloudflare Pages Free Plan.

Subdomain:

"*.pages.dev"

Pemilihan layanan tetap harus memperhatikan ketentuan dan batasan paket gratis yang berlaku.

5.2 Deployment Configuration

Setting| Value
Framework| React + Vite
Build Command| "npm run build"
Output Directory| "dist"
Repository| GitHub
Hosting| Cloudflare Pages
Domain| Free "pages.dev" subdomain

5.3 Deployment Checkpoints

- [ ] Production build berhasil.
- [ ] Website dapat diakses melalui subdomain gratis.
- [ ] SPA routing berfungsi.
- [ ] Refresh halaman nested route tidak menghasilkan 404 yang tidak semestinya.
- [ ] Seluruh aset dan gambar dapat dimuat.
- [ ] Tidak ada fitur utama yang membutuhkan layanan berbayar.
- [ ] Tidak ada dependensi berbayar tanpa persetujuan.
- [ ] Batasan paket gratis telah diperiksa.
- [ ] Instruksi deployment tersedia.
- [ ] Proses update website setelah perubahan kode terdokumentasi.

Jangan menganggap layanan sepenuhnya gratis hanya karena menyediakan free tier.

Periksa batas penggunaan, pembatasan, dan potensi biaya sebelum menjadikannya bagian dari arsitektur.

---

6. RESPONSIVE DESIGN

Website harus mendukung:

- Small smartphones.
- Large smartphones.
- Tablets.
- Laptops.
- Desktop monitors.
- Ultra-wide monitors.
- 4K displays.

Gunakan pendekatan mobile-first, tetapi berikan perhatian desain yang setara pada desktop.

Jangan sekadar mengecilkan layout desktop untuk perangkat mobile.

Setiap ukuran layar harus memiliki tata letak yang dirancang secara sengaja.

6.1 Responsive Requirements

- Tidak ada horizontal overflow.
- Flexible product grids.
- Responsive typography.
- Adaptive navigation.
- Responsive images.
- Appropriate spacing pada setiap breakpoint.
- Touch-friendly interactive elements.
- Maximum content widths untuk layar besar.
- Layout tetap proporsional pada berbagai ukuran layar.

6.2 Breakpoints

Breakpoint| Ukuran
Small Mobile| 360 px
Mobile| 640 px
Tablet| 768 px
Small Desktop| 1024 px
Desktop| 1280 px
Large Desktop| 1536 px
Ultra-wide / 4K| 1920 px ke atas

Breakpoint dapat menggunakan rentang CSS yang sesuai selama hasil akhirnya mengikuti aturan desain.

---

7. RESPONSIVE NAVIGATION

STATUS: APPROVED — NAVIGATION OPTION B

ModernClothes menggunakan konsep:

Fashion Store Navigation

Struktur navigasi utama:

1. Home.
2. Shop.
3. Collections.
4. About.
5. Contact.

Shop berfungsi sebagai katalog seluruh produk.

Collections berfungsi sebagai kurasi atau penyajian koleksi secara editorial, bukan duplikasi halaman Shop.

7.1 Smartphone Navigation

Gunakan navbar minimalis dengan susunan:

- Tombol hamburger di sebelah kiri.
- Logo ModernClothes di tengah.
- Cart di sebelah kanan.

Logo harus tetap terlihat ketika navbar digunakan.

Hamburger Menu

Tombol hamburger membuka dan menutup navigation drawer/sidebar.

Sidebar muncul dari sisi kiri layar.

Sidebar Content

Main Navigation

- Home.
- Shop.
- Collections.
- About.
- Contact.

Shopping

- Wishlist.
- Akses Cart.

Appearance

- Theme Toggle.

Search

Search harus dapat diakses melalui navigation drawer.

Search membuka antarmuka pencarian tanpa mengharuskan pengguna berpindah ke halaman lain terlebih dahulu.

Sidebar Behavior

Sidebar harus:

- Muncul dari sisi kiri.
- Menggunakan overlay pada area halaman di belakangnya.
- Memiliki tombol close.
- Dapat ditutup dengan menekan overlay.
- Dapat ditutup menggunakan tombol Escape.
- Memiliki animasi yang halus.
- Tidak mengganggu interaksi keyboard.
- Mengelola fokus dengan benar ketika dibuka dan ditutup.

7.2 Tablet Navigation

Gunakan sistem navigasi adaptif.

Dua kemungkinan tampilan:

Opsi A — Horizontal Navigation

Digunakan apabila ruang horizontal mencukupi.

Opsi B — Hamburger + Sidebar

Digunakan apabila ruang horizontal terbatas.

Jangan memaksakan seluruh menu berada dalam satu baris apabila hasilnya membuat navbar terlalu padat.

7.3 Desktop Navigation

Gunakan navbar horizontal tanpa hamburger dan tanpa sidebar.

Elemen navbar:

- Logo ModernClothes.
- Home.
- Shop.
- Collections.
- About.
- Contact.
- Search.
- Wishlist.
- Cart.
- Theme Toggle.

Susunan elemen harus seimbang dan tidak terlihat terlalu padat.

7.4 Theme Toggle

Theme Toggle harus tersedia pada seluruh ukuran layar.

Penempatan:

- Smartphone: Di dalam sidebar.
- Tablet: Menyesuaikan ruang navigasi.
- Desktop: Di dalam navbar.

Tema yang dipilih harus dipertahankan menggunakan LocalStorage.

7.5 Navigation Accessibility

Pastikan:

- Tombol memiliki accessible label.
- Navigasi dapat digunakan dengan keyboard.
- Fokus terlihat dengan jelas.
- Sidebar memiliki pengelolaan fokus yang benar.
- Animasi menghormati "prefers-reduced-motion".
- Navigasi tidak menghasilkan konflik antara versi mobile dan desktop.

---

8. RESPONSIVE PRODUCT LAYOUT

STATUS: APPROVED

Product Grid harus menyesuaikan ukuran layar tanpa mengorbankan proporsi kartu, kualitas gambar, dan keterbacaan informasi.

8.1 Product Grid Breakpoints

Lebar Layar| Layout| Jumlah Kolom
Di bawah 360 px| Compact Grid| 2
360–767 px| Standard Grid| 2
768–1023 px| Standard Grid| 3
1024–1535 px| Standard Grid| 4
Di atas 1536 px| Hybrid Bento / Editorial| Adaptif

Untuk layar di bawah 360 px, lakukan pengujian tambahan agar dua kolom tetap nyaman digunakan.

Jika keterbacaan atau interaksi terganggu, AI Developer harus melaporkan masalah dan mengajukan solusi sebelum mengubah aturan utama.

8.2 Standard Product Grid

Katalog utama menggunakan Standard Product Grid.

Aturan:

- Smartphone: 2 kolom.
- Tablet: 3 kolom.
- Desktop: 4 kolom.
- Jarak antarkartu konsisten.
- Ukuran kartu proporsional.
- Informasi produk mudah dibaca.
- Grid mendukung pencarian, filter, sorting, dan perbandingan produk.

Standard Grid tetap menjadi pilihan utama untuk halaman katalog.

8.3 Hybrid Bento Grid

STATUS: APPROVED WITH LIMITATIONS

Hybrid Bento Grid dapat digunakan untuk layar di atas 1536 px.

Namun, Bento Grid tidak boleh menggantikan seluruh katalog produk.

Penerapan terutama untuk:

- Featured Products.
- Editorial Product Section.
- Featured Collections.
- Promotional Product Section.

Bento Grid Rules

- Produk unggulan dapat menggunakan kartu lebih besar.
- Produk lainnya dapat menggunakan kartu berukuran normal.
- Komposisi harus terencana dan konsisten.
- Hindari susunan kartu yang terlihat acak.
- Informasi produk harus tetap terbaca.
- Foto produk tidak boleh terdistorsi.
- Ruang kosong harus dimanfaatkan secara proporsional.

Batasan Penting

Katalog utama tetap menggunakan Standard Product Grid.

Bento Grid merupakan variasi editorial, bukan pengganti fungsi utama katalog.

---

9. CONTENT WIDTH

STATUS: APPROVED

Area konten utama ModernClothes memiliki batas lebar maksimal:

1280 px

Aturan:

- Konten utama diposisikan di tengah layar.
- Jangan memperlebar konten tanpa batas.
- Pertahankan whitespace pada layar besar.
- Hindari kartu produk yang terlalu lebar.
- Pertahankan keterbacaan pada monitor ultrawide dan 4K.

Pada layar 4K, ukuran viewport yang besar tidak berarti seluruh elemen harus diperbesar secara proporsional.

Prioritaskan komposisi, keterbacaan, dan keseimbangan visual.

Catatan: Usulan batas lebar editorial hingga 1600 px belum menjadi keputusan final. Jangan mengubah batas 1280 px sebelum ada persetujuan.

---

10. PRODUCT CARD DESIGN

STATUS: APPROVED

Product Card harus memiliki desain minimalis, elegan, dan konsisten.

10.1 Image

- Rasio gambar: 4:5.
- Gambar harus responsif.
- Gambar tidak boleh terdistorsi.
- Gunakan crop yang konsisten.
- Posisi gambar dapat dikonfigurasi jika komposisi foto membutuhkan penyesuaian.

10.2 Product Information

Urutan informasi:

1. Product Name.
2. Product Price.
3. Original Price jika tersedia.
4. Informasi tambahan yang relevan.

Nama produk maksimal dua baris secara visual.

Harga harus mudah ditemukan dan dibaca.

Harga sebelum diskon ditampilkan dengan coretan jika "originalPrice" tersedia.

Jangan menampilkan harga diskon apabila data produk tidak mendukungnya.

10.3 Product Badges

Product Card dapat menampilkan:

- Discount Badge.
- Low Stock Indicator.
- Featured Indicator jika diperlukan.

Badge harus minimalis dan tidak mendominasi gambar produk.

10.4 Wishlist Button

Tombol Wishlist ditempatkan pada area gambar produk.

Tombol harus:

- Mudah diakses.
- Memiliki visual feedback.
- Memiliki accessible label.
- Memiliki status aktif dan tidak aktif yang jelas.

10.5 Hover Interaction

Pada perangkat yang mendukung hover:

- Gunakan hover effect yang halus.
- Hindari animasi berlebihan.
- Jangan mengganggu keterbacaan.
- Quick View dapat ditampilkan melalui interaksi hover.

Pada perangkat touchscreen, Quick View harus tetap dapat diakses tanpa bergantung pada hover.

---

11. PRODUCT DATA & VARIANT RULES

11.1 Product Data

Data produk menggunakan "products.json".

Data yang telah diperiksa pada Design System v1.2:

- Total 36 produk.
- ID produk "prod-1" sampai "prod-36".
- Tidak terdapat duplikasi ID.
- Setiap produk memiliki 12 field.
- Empat kategori: T-Shirts, Outerwear, Pants, Footwear.
- Setiap kategori berisi 9 produk.
- Mata uang: IDR.
- Harga berada pada rentang Rp119.000–Rp1.450.000.
- Terdapat produk dengan "originalPrice: null".
- Data stok tersedia per produk.

Data asli tidak boleh diubah tanpa kebutuhan dan persetujuan yang jelas.

11.2 Product Size

Pemilih ukuran pada halaman produk dan Quick View hanya boleh menampilkan ukuran yang tersedia pada "product.sizes".

Aturan:

1. Jangan menambahkan ukuran yang tidak tersedia pada data produk.
2. Jangan mengisi ukuran secara otomatis.
3. Jangan mengurutkan ulang ukuran dari data tanpa alasan yang disetujui.
4. Ukuran wajib dipilih sebelum Add to Cart atau Buy Now jika produk memiliki pilihan ukuran.
5. Ukuran yang disimpan di Cart dan pesan WhatsApp harus sesuai dengan data produk.
6. Ukuran tersimpan yang tidak lagi tersedia harus dibuang dan pengguna diberi tahu.

Panduan ukuran mengikuti tabel referensi pada Design System v1.2.

11.3 Stock Rules

ModernClothes menggunakan inventaris per kombinasi varian (warna + ukuran) melalui field `variantInventory`, sesuai keputusan Project Owner.

Aturan:

- Stok hanya boleh ditampilkan atau divalidasi pada kombinasi varian yang memiliki data inventaris valid.
- Kombinasi varian yang tidak tercatat, tidak valid, atau memiliki stok nol dianggap tidak tersedia.
- Jangan menyimpulkan stok varian dari angka stok produk lama.
- Data `variantInventory` yang kosong atau belum lengkap tidak boleh dianggap sebagai bukti bahwa semua varian tersedia.
- Ketersediaan akhir tetap dikonfirmasi oleh penjual melalui WhatsApp.
- Jangan mengubah nilai stok produk yang sudah ada tanpa data aktual dan persetujuan Project Owner.

Gunakan satu konfigurasi ambang stok rendah:

`LOW_STOCK_THRESHOLD = 10`

Catatan migrasi: field stok lama pada data produk tidak boleh diam-diam dipakai sebagai stok setiap kombinasi varian. Data varian harus diisi berdasarkan stok aktual.

11.4 New Arrivals

New Arrivals menggunakan daftar ID produk yang dikonfigurasi secara manual di frontend.

Jangan menentukan produk terbaru hanya berdasarkan urutan ID.

Jangan mengarang tanggal produk.

Contoh struktur konfigurasi (ilustratif, bukan daftar produk final):

"NEW_ARRIVAL_PRODUCT_IDS = [...]"

Daftar ID yang benar harus ditentukan berdasarkan pilihan produk Project Owner.

---

12. PRODUCT INTERACTION & COMPONENT BEHAVIOR

Gunakan aturan perilaku dari Design System ModernClothes v1.2 sebagai acuan.

12.1 Quick View

Quick View:

- Dibuka dari tombol pada Product Card.
- Tombol dapat muncul saat hover pada desktop.
- Tombol harus tetap dapat diakses pada perangkat sentuh.
- Menggunakan modal dialog.
- Memiliki "role="dialog"" dan "aria-modal".
- Memiliki focus trap.
- Fokus awal diarahkan ke tombol close.
- Fokus dikembalikan ke tombol pemicu ketika modal ditutup.
- Dapat ditutup menggunakan Escape, overlay, atau tombol X.
- Scroll halaman dikunci selama modal terbuka.
- URL tidak berubah.

12.2 Wishlist

Aturan dasar Wishlist:

- Pelanggan dapat menambahkan dan menghapus produk dari Wishlist.
- Status produk yang tersimpan harus konsisten pada Product Card, Product Detail, dan halaman Wishlist.
- Wishlist menggunakan LocalStorage dan tidak membutuhkan akun atau login.
- Wishlist bukan Cart dan tidak dikirim ke WhatsApp sebagai bagian dari pesanan.
- Detail halaman, interaksi, validasi, dan acceptance criteria tercantum pada Bagian 31 — Wishlist Page Specification.

12.3 Cart

Cart harus:

- Menampilkan produk yang dipilih.
- Memungkinkan perubahan kuantitas.
- Memungkinkan penghapusan produk.
- Menampilkan ukuran dan warna yang dipilih jika tersedia.
- Menghitung subtotal.
- Menghitung total kuantitas.
- Menampilkan order summary.
- Menyediakan Continue Shopping.
- Menggunakan LocalStorage.

Cart merupakan tempat menyusun pesanan, bukan sistem pembayaran.

12.4 Toast Notification

Gunakan toast untuk memberikan feedback atas tindakan pengguna.

Toast harus:

- Ringkas.
- Mudah dipahami.
- Tidak menghalangi interaksi utama.
- Memiliki tampilan konsisten.
- Memiliki perilaku aksesibilitas yang sesuai.

12.5 Loading State

Gunakan loading state yang konsisten, termasuk skeleton ketika diperlukan.

Tombol yang sedang memproses tindakan harus memberikan feedback yang jelas.

12.6 Empty State

Halaman atau komponen yang tidak memiliki data harus memiliki empty state yang informatif.

Contoh:

- Empty Cart.
- Empty Wishlist.
- Search Results Not Found.

12.7 Image Fallback

Jika gambar produk gagal dimuat, tampilkan fallback yang tetap menjaga komposisi layout.

Jangan membiarkan gambar gagal menghasilkan layout yang rusak.

12.8 Accessibility

- Gunakan elemen HTML semantik.
- Pastikan kontrol dapat digunakan dengan keyboard.
- Berikan accessible label.
- Pastikan fokus terlihat.
- Gunakan native "disabled" sebagai default untuk tombol yang tidak aktif.
- Gunakan "aria-disabled" hanya jika elemen perlu tetap dapat menerima fokus, disertai guard pada "onClick" dan validasi ulang pada lapisan logika.
- Hormati "prefers-reduced-motion".

---

13. WEBSITE STRUCTURE & PAGE REQUIREMENTS

Struktur halaman utama ModernClothes:

1. Homepage.
2. Shop.
3. Collections.
4. Product Detail.
5. Cart.
6. Checkout.
7. Wishlist.
8. About.
9. Contact.

Setiap halaman harus mengikuti Design System dan aturan navigasi yang telah disetujui.

13.1 Homepage

Homepage menggunakan struktur utama:

1. Announcement Bar.
2. Navigation.
3. Hero.
4. Featured Categories.
5. Featured Collection.
6. Editorial Banner.
7. New Arrivals.
8. Promotional Section.
9. Brand Story.
10. Footer.

Newsletter tidak menjadi fitur wajib.

Homepage harus mengutamakan identitas visual, pengenalan brand, dan akses menuju pengalaman belanja.

13.2 Shop

Shop merupakan katalog lengkap seluruh produk.

Fitur yang direncanakan:

- Product Grid.
- Search.
- Category Filters.
- Price Filters.
- Color Filters.
- Size Filters.
- Brand Filters.
- Sorting.
- Product Availability Indicators.
- Discount Labels.
- Pagination atau Load More.

Shop harus menggunakan Standard Product Grid sebagai layout utama.

13.3 Collections

Collections merupakan halaman kurasi produk secara editorial, bukan duplikasi katalog Shop.

Detail struktur, konfigurasi, dan perilaku halaman dijelaskan pada Bagian 29 — Collection Page Specification.

13.4 Product Detail

Product Detail merupakan halaman informasi dan pemilihan produk individual sebelum pelanggan menambahkannya ke Cart atau memulai Direct Order.

Halaman ini menggunakan satu gambar utama produk; Image Gallery tidak digunakan pada versi ini.

Detail struktur, interaksi, validasi varian, dan kriteria penerimaan dijelaskan pada Bagian 30 — Product Detail Page Specification.

13.5 Wishlist

Fitur:

- Menyimpan produk favorit.
- Menghapus produk.
- Menambahkan produk ke Cart.
- Persistensi menggunakan LocalStorage.
- Empty Wishlist State.

13.6 Cart

Fitur:

- Menampilkan produk terpilih.
- Mengubah kuantitas.
- Menghapus produk.
- Menampilkan ukuran dan warna yang dipilih jika tersedia.
- Menghitung subtotal.
- Menghitung total kuantitas.
- Menampilkan Order Summary.
- Continue Shopping.
- Proceed to Checkout.

13.7 Checkout

Checkout merupakan formulir penyusunan informasi pesanan, bukan sistem pembayaran otomatis.

Informasi pelanggan hanya boleh dikumpulkan sejauh benar-benar diperlukan untuk menghubungi pelanggan dan memproses pengiriman.

Field yang digunakan:

- Nama lengkap: wajib.
- Nomor WhatsApp: wajib.
- Alamat pengiriman: wajib jika pesanan memerlukan pengiriman.
- Kota/Kabupaten: wajib jika diperlukan oleh layanan pengiriman.
- Kode pos: opsional; isi hanya jika diperlukan oleh layanan pengiriman.
- Email: tidak menjadi field standar. Hanya boleh ditambahkan jika ada kebutuhan operasional nyata dan telah disetujui Project Owner.
- Catatan pesanan: opsional.

Persyaratan:

- Form validation untuk field yang benar-benar diperlukan.
- Clear error messages.
- Order summary.
- Editable customer information.
- Penghapusan data pelanggan yang tersimpan harus tersedia.
- Penyimpanan informasi pelanggan menggunakan LocalStorage hanya jika pelanggan memilih/menyetujui penyimpanan pada browser.
- Jelaskan tujuan penyimpanan dan bahwa data berada di browser/perangkat pelanggan.
- Jika LocalStorage tidak tersedia, form tetap dapat digunakan untuk sesi saat itu tanpa mengklaim data telah tersimpan.

Jangan meminta username, password, tanggal lahir, identitas resmi, data pembayaran, atau informasi pribadi lain yang tidak diperlukan. Jangan menyimpan password, payment credentials, atau data pembayaran sensitif.

13.8 About

Halaman About memperkenalkan:

- ModernClothes.
- Brand identity.
- Fashion philosophy.
- Brand values.

13.9 Contact

Halaman Contact menyediakan informasi dan sarana komunikasi yang benar-benar tersedia.

WhatsApp menjadi kanal pemesanan utama.

Jangan menampilkan informasi kontak palsu atau nomor yang dikarang.

---

14. WHATSAPP ORDERING SYSTEM

STATUS: APPROVED — PRIMARY ORDERING METHOD

WhatsApp merupakan sistem utama untuk mengirim pesanan kepada penjual.

Website tidak memproses pembayaran secara otomatis.

14.1 Ordering Flow

Tiga alur pemesanan yang disetujui:

A. Direct Order / Buy Now

Pengguna memilih produk, menentukan pilihan yang tersedia, lalu mengirim detail pesanan melalui WhatsApp.

B. Cart-Based Order

Pengguna memasukkan beberapa produk ke Cart, memeriksa ringkasan pesanan, kemudian mengirimkan pesanan melalui WhatsApp.

C. Customer Information Form

Pengguna mengisi informasi pelanggan dan alamat pengiriman.

Informasi yang diperlukan dapat disimpan sementara menggunakan LocalStorage sebelum dikirim melalui WhatsApp.

14.2 WhatsApp Integration

Gunakan WhatsApp click-to-chat.

Nomor WhatsApp toko harus berasal dari konfigurasi yang dapat diubah.

Jangan membuat nomor WhatsApp fiktif.

14.3 Order Message

Pesan WhatsApp harus memuat informasi pesanan yang relevan, seperti:

- Nama pelanggan.
- Nomor WhatsApp pelanggan.
- Alamat pengiriman.
- Produk.
- Kuantitas.
- Ukuran jika tersedia.
- Warna jika tersedia.
- Harga.
- Subtotal.
- Catatan tambahan.

14.4 Order Limitations

- Tidak ada payment gateway.
- Tidak ada pembayaran otomatis.
- Tidak ada order management backend.
- Tidak ada database pesanan terpusat.
- Penjual mengonfirmasi ketersediaan akhir melalui WhatsApp.
- Informasi stok pada website tidak boleh dianggap sebagai jaminan stok real-time.

---

15. HOMEPAGE SPECIFICATION CHECKPOINTS

STATUS: FINAL — APPROVED BY PROJECT OWNER

Homepage Specification v1.1 telah disetujui Project Owner. Struktur dan delapan penyempurnaan di bawah merupakan acuan desain yang telah dikunci. Persetujuan ini tidak berarti implementasi atau pengujian telah selesai.

Struktur utama Homepage tetap dipertahankan.

Delapan penyempurnaan yang telah disetujui:

15.1 Search Access on Mobile

- Search dapat diakses melalui navigation drawer.
- Search membuka antarmuka pencarian.
- Pengguna tidak harus berpindah halaman hanya untuk membuka pencarian.

15.2 Featured Collection Limit

Featured Collection pada Homepage maksimal menampilkan 4 produk.

Jangan menampilkan terlalu banyak produk pada section ini.

15.3 New Arrivals Mechanism

New Arrivals menggunakan daftar ID produk yang dikonfigurasi secara manual di frontend.

Jangan menggunakan asumsi bahwa ID produk yang lebih besar berarti produk lebih baru.

15.4 Hybrid Bento Grid

Hybrid Bento Grid digunakan secara selektif untuk section editorial atau produk unggulan.

Jangan menerapkannya pada seluruh section Homepage.

Komposisi harus responsif dan tetap mudah dipahami.

15.5 Hero Image Optimization

Hero image harus:

- Responsif terhadap ukuran layar.
- Menggunakan format modern seperti WebP atau AVIF apabila tersedia dan didukung.
- Memiliki dimensi atau aspect ratio yang jelas.
- Diprioritaskan dalam proses pemuatan halaman.
- Tidak menggunakan lazy loading untuk gambar hero utama.
- Memiliki fallback jika gambar gagal dimuat.

15.6 Opening Animation Improvements

Opening animation harus memiliki:

- Skip Intro button.
- Dukungan "prefers-reduced-motion".
- Fallback apabila animasi gagal.
- Fallback apabila sessionStorage tidak tersedia.
- Akses ke Homepage tidak boleh terhalang oleh intro.

15.7 Footer Information

Footer harus memuat informasi yang relevan, meliputi:

- Brand identity.
- Navigation.
- WhatsApp contact.
- Social media links jika benar-benar tersedia.
- Informasi toko yang akurat.
- Copyright.

Jangan menampilkan tautan sosial atau informasi kontak yang belum tersedia.

15.8 Acceptance Criteria

- [ ] Navigation bekerja pada smartphone, tablet, dan desktop.
- [ ] Search dapat diakses pada smartphone.
- [ ] Featured Collection maksimal 4 produk.
- [ ] New Arrivals menggunakan daftar ID yang dikonfigurasi.
- [ ] Bento Grid responsif dan tidak merusak layout.
- [ ] Hero image responsif dan memiliki fallback.
- [ ] Opening animation dapat dilewati.
- [ ] "prefers-reduced-motion" dihormati.
- [ ] Footer memiliki informasi yang benar.
- [ ] WhatsApp CTA bekerja.
- [ ] Tidak ada horizontal overflow.
- [ ] Tidak terjadi layout shift yang mengganggu.
- [ ] Tidak ada ketergantungan backend.

Catatan: Seluruh poin di atas merupakan spesifikasi Homepage v1.1 yang telah disetujui. Checklist penerimaan tetap digunakan untuk menilai implementasi dan harus dicentang hanya setelah pengujian benar-benar dilakukan.

---

16. OPENING ANIMATION

STATUS: APPROVED

Konsep:

Cinematic Minimalist Opening Experience

Menggabungkan:

- Minimalist Luxury.
- Cinematic Luxury.

16.1 Visual Experience

Urutan pengalaman:

1. Logo ModernClothes muncul dengan fade-in.
2. Logo memiliki sedikit gerakan yang halus.
3. Efek cahaya atau gradient yang subtil dapat digunakan.
4. Tagline muncul setelah logo.
5. Intro bertransisi dengan halus menuju Homepage.

Animasi harus elegan, singkat, dan tidak berlebihan.

Durasi 2–3 detik pernah dibahas sebagai referensi, bukan batas wajib yang telah dikunci.

16.2 Intro Session Behavior

STATUS: APPROVED — sessionStorage

Gunakan sessionStorage untuk menampilkan intro sekali per sesi browser.

Perilaku:

- Intro muncul pada pembukaan sesi baru.
- Refresh pada sesi yang sama tidak menampilkan ulang intro.
- Navigasi internal tidak menampilkan ulang intro.
- Tab atau sesi baru dapat menampilkan intro kembali.

Jangan menggunakan LocalStorage untuk penanda intro ini.

16.3 Accessibility & Fallback

- Sediakan Skip Intro.
- Hormati "prefers-reduced-motion".
- Jika animasi gagal, pengguna tetap dapat mengakses Homepage.
- Jika sessionStorage tidak tersedia, gunakan fallback yang tidak menghalangi akses.
- Intro tidak boleh menjadi hambatan untuk menggunakan toko.

---

17. ANIMATION & INTERACTION PRINCIPLES

Gunakan animasi untuk meningkatkan pengalaman pengguna, bukan sekadar dekorasi.

Prinsip:

- Subtle.
- Smooth.
- Consistent.
- Performant.
- Responsive.
- Accessible.

Gunakan Framer Motion sesuai kebutuhan.

Hindari:

- Animasi berlebihan.
- Transisi yang terlalu lambat.
- Efek yang mengganggu pembacaan.
- Animasi yang menghambat interaksi.
- Animasi yang tidak menghormati "prefers-reduced-motion".

---

18. LOGO & BRAND ASSET RULES

Gunakan logo ModernClothes sebagai referensi utama identitas visual.

Aturan:

1. Jangan mengubah karakter logo tanpa persetujuan.
2. Pertahankan proporsi logo.
3. Jangan meregangkan logo.
4. Pastikan logo tetap terbaca pada berbagai ukuran.
5. Perhatikan keterbacaan logo pada Light Mode dan Dark Mode.

Design System v1.2 mencatat bahwa file PNG logo memiliki transparansi.

Keputusan logo untuk Dark Mode harus mengikuti pilihan yang disetujui pada Design System.

Jika menggunakan SVG, rekonstruksinya harus akurat dan tidak mengubah karakter logo.

---

19. ACCESSIBILITY & QUALITY STANDARDS

Seluruh halaman harus memperhatikan:

- Semantic HTML.
- Keyboard Navigation.
- Visible Focus.
- Accessible Labels.
- Color Contrast.
- Touch-Friendly Controls.
- Responsive Typography.
- Reduced Motion.
- Clear Error Messages.
- Clear Loading States.
- Clear Empty States.

Jangan menyatakan website telah memenuhi standar aksesibilitas sebelum pengujian dilakukan.

Pengujian kontras pada Design System v1.2 merupakan pemeriksaan teoretis berdasarkan kombinasi warna, bukan bukti bahwa seluruh tampilan implementasi sudah lulus pengujian nyata.

---

20. RESPONSIVE QUALITY CONTROL

Setiap implementasi desain responsif harus diuji pada:

- 360 px.
- 390 px.
- 640 px.
- 768 px.
- 1024 px.
- 1280 px.
- 1536 px.
- 1920 px.
- 2560 px atau lebih jika memungkinkan.

Periksa:

1. Tidak ada horizontal overflow.
2. Navbar tidak bertabrakan.
3. Sidebar dapat dibuka dan ditutup.
4. Product Grid mengikuti jumlah kolom yang ditetapkan.
5. Product Card tidak terdistorsi.
6. Nama dan harga produk tetap terbaca.
7. Tombol dapat digunakan dengan sentuhan.
8. Bento Grid tidak merusak struktur katalog.
9. Konten tetap terpusat pada layar besar.
10. Light Mode dan Dark Mode tetap konsisten.

Jangan menyatakan pengujian berhasil jika belum benar-benar dilakukan.

---

21. PROJECT DOCUMENTATION RULES

21.1 DESIGN_RULES.md

Dokumen ini berisi:

- Identitas proyek.
- Design direction.
- Technology stack.
- Batasan arsitektur.
- Responsive rules.
- Navigation rules.
- Product layout.
- Component behavior.
- Page specifications.
- WhatsApp ordering.
- Approved decisions.
- Pending approvals.
- Design change control.

Dokumen ini menjadi acuan utama keputusan yang telah disetujui.

21.2 PROJECT_REPORT.md

Dokumen ini berisi:

- Status implementasi.
- Fitur yang telah selesai.
- Fitur yang belum selesai.
- Bug.
- Hasil pengujian.
- Catatan teknis.
- Perubahan yang dilakukan.
- Riwayat fase.
- Kendala implementasi.

AI Developer harus memperbarui PROJECT_REPORT.md setelah milestone besar.

Jangan mencampur keputusan desain yang disetujui dengan laporan implementasi.

21.3 Reporting Requirements

Setiap laporan harus membedakan:

- Planned.
- Implemented.
- Tested.
- Failed.
- Not Tested.
- Pending.

Laporan harus didasarkan pada hasil pekerjaan yang benar-benar dilakukan.

---

22. DESIGN CHANGE CONTROL

Aturan perubahan desain:

1. AI tidak boleh mengubah keputusan desain yang telah disetujui tanpa persetujuan eksplisit Project Owner.
2. AI boleh mengusulkan alternatif desain.
3. Setiap usulan harus menyertakan alasan, manfaat, risiko, dan dampaknya.
4. Perubahan breakpoint, jumlah kolom, struktur navigasi, atau komposisi Bento Grid yang mengubah aturan utama harus mendapat persetujuan terlebih dahulu.
5. Penyesuaian teknis kecil yang tidak mengubah keputusan desain utama harus dicatat dalam PROJECT_REPORT.md.
6. Jika terdapat konflik antara implementasi dan aturan desain, aturan desain yang telah disetujui menjadi acuan.
7. Jika suatu spesifikasi belum memperoleh persetujuan final, AI Developer tidak boleh menganggapnya sebagai aturan terkunci.
8. Jangan menghapus atau mengganti keputusan lama hanya karena AI memiliki preferensi desain yang berbeda.

---

23. APPROVAL STATUS & REMAINING CONFIGURATION

Bagian ini membedakan persetujuan desain, kesiapan konten/konfigurasi, dan status implementasi. Status persetujuan tidak boleh ditafsirkan sebagai bukti bahwa halaman telah dibuat atau diuji.

23.1 Homepage

- [x] Homepage Specification v1.1 — FINAL — APPROVED BY PROJECT OWNER.
- [ ] Implementasi dan pengujian Homepage — dipantau melalui PROJECT_REPORT.md dan Implementation Checklist.

23.2 Page Specifications

- [x] Shop — DESIGN APPROVED — NOT YET IMPLEMENTED.
- [ ] Collections — DESIGN DISCUSSION APPROVED; FINAL COLLECTION NAMES, DESCRIPTIONS, HERO ASSETS, AND PRODUCT-ID MAPPING PENDING.
- [ ] Product Detail — DESIGN DISCUSSION APPROVED; do not treat as fully locked beyond the documented decisions until explicit final approval is recorded.
- [x] Cart — DESIGN APPROVED — NOT YET IMPLEMENTED.
- [x] Checkout & WhatsApp Ordering — DESIGN APPROVED — NOT YET IMPLEMENTED.
- [x] Wishlist — DESIGN APPROVED — NOT YET IMPLEMENTED.
- [x] About — DESIGN APPROVED — NOT YET IMPLEMENTED.
- [x] Contact — APPROVED — NOT YET IMPLEMENTED.
- [ ] Footer — SPECIFICATION DOCUMENTED; PROJECT OWNER APPROVAL NOT RECORDED.

23.3 Design System Reconciliation

- [x] Batas konten utama 1280 px dipertahankan.
- [ ] Usulan lebar editorial hingga 1600 px tidak disetujui dan tidak boleh diterapkan tanpa persetujuan baru.
- [ ] Detail Bento Grid di luar aturan yang telah disetujui tidak boleh ditambahkan sebagai aturan baru tanpa persetujuan Project Owner.

23.4 Assets & Configuration

Konfigurasi berikut masih menunggu data final dari Project Owner:

- [ ] Nomor WhatsApp resmi toko.
- [ ] Daftar ID produk New Arrivals.
- [ ] Aset gambar produk final.
- [ ] Aset gambar Hero final.
- [ ] URL akun TikTok, Instagram, dan Facebook yang benar-benar aktif.
- [ ] Alamat email resmi jika akan ditampilkan.
- [ ] Informasi toko/alamat operasional jika memang akan ditampilkan.
- [ ] Nama dan deskripsi final Collections serta pemetaan Product ID.

Jangan mengarang nilai untuk mengisi konfigurasi yang belum tersedia. Item konfigurasi yang belum tersedia harus disembunyikan dari tampilan publik atau menggunakan fallback non-tautan yang telah disetujui.

---


---

24. SHOP PAGE SPECIFICATION

STATUS: DESIGN APPROVED — NOT YET IMPLEMENTED

24.1 Purpose

Shop merupakan katalog lengkap ModernClothes. Halaman ini membantu pelanggan menemukan, menyaring, membandingkan, dan memilih produk sebelum membuka Product Detail, Quick View, atau memulai pemesanan.

Shop harus menggunakan data dari `products.json`. Jangan membuat data produk tiruan untuk menggantikan data utama.

24.2 Product Listing

- Gunakan Standard Product Grid sesuai aturan Responsive Product Layout.
- Smartphone: 2 kolom.
- Tablet: 3 kolom.
- Desktop: 4 kolom.
- Hybrid Bento Grid tidak menggantikan katalog utama.
- Setiap kartu menampilkan satu gambar produk utama dengan rasio 4:5.
- Image Gallery tidak digunakan pada versi ini. Satu gambar utama dari data produk sudah cukup.
- Jika gambar gagal dimuat, tampilkan fallback yang konsisten tanpa merusak layout.
- Tampilkan nama, harga, original price jika tersedia, dan badge yang didukung data.
- Jangan mengarang informasi bahan, ukuran badan, ketersediaan, atau spesifikasi yang tidak ada pada data.

24.3 Real-Time Search

- Search memperbarui hasil saat pelanggan mengetik, tanpa tombol submit wajib.
- Pencarian minimal mencakup nama produk dan dapat mencakup kategori serta brand produk.
- Pencarian tidak boleh membedakan huruf besar dan kecil.
- Hasil pencarian harus dapat dikombinasikan dengan filter dan sorting.
- Sediakan tombol untuk menghapus kata kunci.
- Tampilkan Product Result Counter.
- Jika tidak ada hasil, tampilkan Empty Search State dengan saran mengubah kata kunci atau menghapus filter.
- Debounce boleh digunakan untuk menjaga performa, tetapi interaksi tetap terasa real-time.

24.4 Loading and Empty States

- Gunakan Skeleton Screen ketika katalog sedang dimuat atau ketika ada proses pemuatan yang memang terlihat oleh pengguna.
- Jangan menampilkan skeleton palsu apabila data lokal sudah tersedia seketika dan tidak ada proses loading.
- Sediakan tampilan empty state untuk hasil pencarian/filter kosong.
- Sediakan error state dan tindakan mencoba kembali jika sumber data gagal dibaca.

24.5 Filters

Filter yang disetujui:
- Category: T-Shirts, Outerwear, Pants, Footwear, berdasarkan data produk.
- Price Range: batas harga minimum dan maksimum.
- Size: hanya ukuran yang tersedia pada produk yang relevan.
- Color: hanya warna yang tercatat pada produk.
- Semua filter dapat digunakan bersamaan.
- Active Filter Chips menampilkan filter aktif dan memungkinkan penghapusan satu per satu.
- Sediakan Clear All / Reset Filter.
- Jumlah hasil diperbarui setelah filter berubah.
- Filter tidak boleh menawarkan opsi yang tidak didukung data produk.

24.6 Sorting

Sediakan pilihan:
- Featured (jika didukung flag `isFeatured`).
- Harga terendah.
- Harga tertinggi.
- Nama A–Z.
- Nama Z–A.

Jangan menawarkan sorting "terbaru" sebelum tersedia field tanggal atau urutan rilis yang valid. ID produk tidak boleh diasumsikan menunjukkan tanggal produk.

24.7 Quick View and Product Actions

- Quick View menampilkan informasi ringkas produk tanpa meninggalkan Shop.
- Quick View harus dapat diakses melalui hover pada perangkat yang mendukung hover dan melalui tombol yang jelas pada touchscreen.
- Quick View menampilkan satu gambar utama, nama, harga, deskripsi ringkas, pilihan varian yang tersedia, dan tautan ke Product Detail.
- Add to Cart membuka Variant Selection Modal.
- Direct Order dapat dimulai dari Shop atau Quick View, tetapi wajib melewati pemilihan varian dan alur verifikasi Checkout.
- Wishlist tetap menggunakan penyimpanan frontend sesuai aturan proyek.
- Jangan membuat Image Gallery.

24.8 Variant Selection Modal

Ketika Add to Cart atau Direct Order dipilih:
- Tampilkan gambar utama, nama produk, harga, pilihan warna, ukuran, dan jumlah.
- Pilihan warna dan ukuran wajib dipilih jika produk memiliki opsi tersebut.
- Hanya kombinasi varian yang tercatat dan aktif pada `variantInventory` yang dapat dipilih.
- Jumlah minimal satu dan tidak boleh melebihi stok kombinasi varian yang dipilih.
- Kombinasi yang tidak tercatat atau stoknya nol dianggap tidak tersedia.
- Tampilkan pesan validasi yang jelas.
- Modal dapat ditutup atau dibatalkan tanpa mengubah keranjang.
- Setelah berhasil ditambahkan, tampilkan Toast Notification.

24.9 Shop Acceptance Criteria

- [ ] Data katalog berasal dari products.json.
- [ ] Search bekerja secara real-time dan dapat dikombinasikan dengan filter.
- [ ] Filter kategori, harga, ukuran, dan warna bekerja.
- [ ] Sorting bekerja sesuai pilihan yang tersedia.
- [ ] Active Filter Chips dan Reset Filter bekerja.
- [ ] Result Counter dan Empty State ditampilkan dengan benar.
- [ ] Skeleton hanya muncul saat ada proses loading.
- [ ] Quick View dapat digunakan dengan mouse dan touchscreen.
- [ ] Variant Selection Modal memvalidasi kombinasi varian.
- [ ] Tidak ada Image Gallery.
- [ ] Tidak ada informasi produk atau stok yang dikarang.
- [ ] Layout responsif dan tidak mengalami horizontal overflow.

---

25. CART PAGE AND CART DRAWER SPECIFICATION

STATUS: DESIGN APPROVED — NOT YET IMPLEMENTED

25.1 Purpose

Cart menyimpan pilihan produk yang ingin dipesan pelanggan sebelum Checkout. Cart bukan sistem pembayaran dan bukan sistem pemesanan server.

25.2 Cart Entry

Setiap baris item cart harus menyimpan referensi dan snapshot informasi yang diperlukan:
- Product ID.
- Nama produk.
- Gambar utama.
- Harga saat dimasukkan ke cart.
- Warna terpilih.
- Ukuran terpilih.
- Jumlah.
- Identitas kombinasi varian.

Item dengan Product ID dan kombinasi warna/ukuran yang sama digabungkan dengan menambah kuantitas, bukan membuat baris duplikat. Varian berbeda dari produk yang sama tetap menjadi baris terpisah.

25.3 Cart Page

Tampilkan:
- Daftar item dan gambar.
- Nama produk.
- Warna dan ukuran yang dipilih.
- Harga satuan.
- Kontrol kuantitas.
- Hapus item.
- Subtotal per item.
- Ringkasan subtotal seluruh item.
- Tombol Continue Shopping.
- Tombol Checkout.

Pelanggan dapat mengubah kuantitas atau menghapus item. Perubahan harus langsung tercermin pada subtotal.

25.4 Cart Drawer

- Cart Drawer menyediakan ringkasan singkat tanpa meninggalkan halaman aktif.
- Tampilkan beberapa item/daftar ringkas, varian, jumlah, dan subtotal.
- Sediakan View Cart dan Checkout.
- Cart Drawer tidak menggantikan halaman Cart.
- Pada layar kecil, panel harus tetap nyaman digunakan dan tidak menutupi kontrol penting secara tidak terduga.

25.5 Persistence and Validation

- Cart disimpan di LocalStorage agar bertahan setelah refresh dan saat browser dibuka kembali pada perangkat/browser yang sama.
- Data yang dibaca dari LocalStorage harus divalidasi sebelum digunakan.
- Jika data rusak atau tidak kompatibel, tangani dengan aman dan beri pemberitahuan yang jelas; jangan menyebabkan aplikasi crash.
- Saat cart dibuka dan sebelum Checkout, cocokkan kembali Product ID, harga, serta kombinasi varian dengan data produk terbaru.
- Jika produk tidak ditemukan, varian tidak lagi valid, atau stok berubah/tidak mencukupi, tandai item dan minta pelanggan memperbaikinya.
- Kuantitas tidak boleh melebihi stok varian yang tercatat.
- Jangan menganggap LocalStorage sebagai sumber stok otoritatif. Stok di file frontend bukan sinkronisasi stok real-time.

25.6 Cart Empty State and Notifications

- Cart kosong menampilkan Empty State dan tombol Explore Products.
- Gunakan Toast Notification untuk penambahan, perubahan jumlah, dan penghapusan item.
- Penghapusan item tidak boleh terjadi karena salah klik tanpa tindakan yang jelas.
- Jika diperlukan konfirmasi penghapusan, gunakan dialog ringan yang konsisten.

25.7 Cart Acceptance Criteria

- [ ] Cart bertahan setelah refresh.
- [ ] Varian yang dipilih terlihat jelas.
- [ ] Item dengan varian sama digabungkan.
- [ ] Varian berbeda tetap terpisah.
- [ ] Kuantitas divalidasi terhadap stok varian.
- [ ] Subtotal diperbarui dengan benar.
- [ ] Edit dan hapus item bekerja.
- [ ] Cart Drawer dan Cart Page menampilkan data yang konsisten.
- [ ] Data LocalStorage yang rusak ditangani dengan aman.
- [ ] Empty State tersedia.
- [ ] Tidak ada pembayaran atau order management berbasis server.

---

26. CHECKOUT AND WHATSAPP ORDERING SPECIFICATION

STATUS: DESIGN APPROVED — NOT YET IMPLEMENTED

26.1 Ordering Methods

ModernClothes menyediakan dua jalur:
1. Direct Order: pelanggan memilih satu produk dan varian, lalu langsung menuju Checkout.
2. Cart Order: pelanggan mengumpulkan satu atau lebih item di Cart, lalu menuju Checkout.

Keduanya menggunakan validasi, data pelanggan, ringkasan pesanan, dan konfirmasi WhatsApp yang konsisten.

26.2 No Account / No Login

- Tidak ada login, registrasi, username, password, atau autentikasi pelanggan.
- Checkout menggunakan Customer Information Form.
- Hanya kumpulkan informasi yang diperlukan untuk menghubungi pelanggan dan mengirim pesanan.
- Data pelanggan disimpan secara lokal pada perangkat/browser pelanggan, bukan dikirim ke server ModernClothes.
- Jelaskan bahwa data tersimpan di browser/perangkat yang digunakan.
- Sediakan kemampuan mengedit dan menghapus data tersimpan.
- Jangan menyimpan data pembayaran atau informasi sensitif yang tidak diperlukan.

26.3 Customer Information Form

Field dasar:
- Nama lengkap: wajib.
- Nomor WhatsApp: wajib.
- Alamat pengiriman: wajib jika pesanan memerlukan pengiriman.
- Kota/Kabupaten: wajib jika diperlukan untuk pengiriman.
- Kode pos: diisi jika diperlukan oleh layanan pengiriman.
- Catatan pesanan: opsional.

Validasi harus memeriksa field wajib, format nomor WhatsApp secara wajar, dan kelengkapan alamat. Jangan meminta data yang tidak diperlukan.

Data pelanggan hanya boleh disimpan untuk pengisian otomatis berikutnya jika pelanggan menyetujui penyimpanan tersebut. Pelanggan tetap dapat mengubah dan menghapus data sebelum atau setelah konfirmasi. Jangan menyimpan data tanpa penjelasan dan kontrol yang jelas.

Jika LocalStorage tidak tersedia atau gagal, berikan penjelasan dan izinkan pengisian form untuk sesi saat itu tanpa mengklaim data berhasil disimpan.

26.4 Checkout Review

Sebelum WhatsApp dibuka, tampilkan halaman atau modal verifikasi yang memuat:
- Daftar produk.
- Varian warna dan ukuran.
- Jumlah.
- Harga satuan.
- Subtotal setiap item.
- Subtotal keseluruhan.
- Data pelanggan dan alamat pengiriman.
- Biaya pengiriman hanya jika sudah diketahui/ditetapkan.
- Total yang dapat dihitung berdasarkan informasi yang benar-benar tersedia.

Jangan mengarang biaya pengiriman, pajak, diskon, atau total akhir yang belum dapat dipastikan. Jika biaya pengiriman belum diketahui, tampilkan bahwa biaya pengiriman akan dikonfirmasi penjual melalui WhatsApp dan bedakan subtotal produk dari biaya pengiriman.

Sebelum menampilkan review, validasi ulang produk, varian, jumlah, stok yang tercatat, dan harga dari data frontend terbaru.

26.5 Cancel Order Protection

Popup verifikasi wajib menyediakan:
- Batal Memesan.
- Konfirmasi & Pesan via WhatsApp.
- Aksi kembali untuk mengedit pesanan sebelum konfirmasi.

Jika pelanggan menekan Batal Memesan, tampilkan konfirmasi kedua:
"Batalkan proses pemesanan? Pesanan belum dikirim ke WhatsApp. Anda yakin ingin membatalkannya?"

Pilihan:
- Kembali ke Verifikasi.
- Ya, Batalkan.

Perilaku pembatalan:
- Direct Order kembali ke halaman produk/halaman asal.
- Cart Order kembali ke Cart.
- Cart tidak dihapus.
- Data pelanggan tetap tersimpan.
- Pilihan produk dan varian tetap dipertahankan sejauh masih valid.
- WhatsApp tidak dibuka.
- Tidak ada pesanan yang diklaim telah terkirim.

26.6 WhatsApp Handoff

- Nomor WhatsApp toko harus berasal dari konfigurasi yang disediakan Project Owner; jangan mengarang nomor.
- Pesan WhatsApp disusun otomatis dengan format yang rapi dan mudah dibaca.
- Pesan memuat ringkasan item, varian, jumlah, subtotal, serta informasi pelanggan yang diperlukan.
- Gunakan mekanisme URL WhatsApp yang sesuai dan encoding pesan yang benar.
- Tombol konfirmasi membuka WhatsApp setelah pelanggan secara eksplisit menyetujuinya.
- Membuka WhatsApp tidak berarti pesanan sudah diterima, dibayar, atau stok sudah dikunci.
- Penjual tetap mengonfirmasi ketersediaan, biaya pengiriman, dan langkah berikutnya melalui WhatsApp.

26.7 Double-click and Failure Protection

- Cegah klik ganda pada tombol konfirmasi dengan status proses/loading dan penguncian sementara.
- Jangan membuat beberapa tab/jendela WhatsApp akibat klik berulang.
- Jika WhatsApp tidak dapat dibuka, tampilkan pesan yang jelas dan sediakan cara untuk mencoba kembali atau menyalin ringkasan pesan.
- Jangan menghapus Cart hanya karena pelanggan menekan tombol konfirmasi atau karena tab WhatsApp dibuka.
- Pengosongan Cart hanya boleh dilakukan melalui tindakan yang dirancang secara eksplisit setelah alur pemesanan selesai; jangan mengklaim status order berhasil tanpa konfirmasi dari sistem eksternal.
- Berikan feedback bahwa pelanggan perlu mengirim pesan di aplikasi WhatsApp jika aplikasi hanya terbuka dengan teks yang sudah disiapkan.

26.8 Direct Order and Cart Order State

- Direct Order tidak boleh mengubah Cart yang sudah ada.
- Cart Order menggunakan item yang berada di Cart.
- Membatalkan Checkout tidak menghapus Cart.
- Data pelanggan dapat digunakan kembali pada kedua jalur.
- Jika item berubah/tidak tersedia selama proses, minta pelanggan kembali memperbaiki pesanan sebelum mengirim ke WhatsApp.

26.9 Checkout Acceptance Criteria

- [ ] Tidak ada login atau registrasi.
- [ ] Form hanya meminta data yang diperlukan.
- [ ] Data pelanggan dapat disimpan, diisi ulang, diedit, dan dihapus secara lokal.
- [ ] Validasi form bekerja.
- [ ] Direct Order dan Cart Order bekerja.
- [ ] Ringkasan pesanan sesuai dengan item dan varian yang dipilih.
- [ ] Harga dan subtotal dihitung ulang sebelum konfirmasi.
- [ ] Biaya pengiriman tidak dikarang.
- [ ] Batal Memesan memiliki konfirmasi kedua.
- [ ] Pembatalan mempertahankan Cart dan data pelanggan.
- [ ] Konfirmasi WhatsApp memerlukan tindakan eksplisit pelanggan.
- [ ] Klik ganda dicegah.
- [ ] WhatsApp fallback tersedia.
- [ ] Website tidak mengklaim pesanan diterima atau dibayar.
- [ ] Tidak ada payment gateway, backend, atau database server.

---

27. IMPLEMENTATION CHECKLIST

Checklist berikut digunakan untuk memantau konsistensi implementasi.

Project Foundation

- [ ] Identitas ModernClothes sesuai.
- [ ] Design direction Hybrid Luxury Store diterapkan.
- [ ] Stack sesuai keputusan.
- [ ] Tidak ada backend.
- [ ] Tidak ada database server.
- [ ] Tidak ada admin dashboard.
- [ ] Tidak ada payment gateway.
- [ ] Tidak ada layanan berbayar sebagai ketergantungan fitur utama.

Design System

- [ ] Warna mengikuti Design System.
- [ ] Typography menggunakan Cormorant Garamond dan Inter.
- [ ] Spacing konsisten.
- [ ] Border radius konsisten.
- [ ] Shadow konsisten.
- [ ] Button konsisten.
- [ ] Form konsisten.
- [ ] Light Mode tersedia.
- [ ] Dark Mode tersedia.

Navigation

- [ ] Smartphone menggunakan hamburger kiri, logo tengah, cart kanan.
- [ ] Sidebar muncul dari kiri.
- [ ] Sidebar memiliki overlay.
- [ ] Sidebar dapat ditutup melalui tombol close.
- [ ] Sidebar dapat ditutup melalui overlay.
- [ ] Sidebar dapat ditutup melalui Escape.
- [ ] Search dapat diakses melalui drawer.
- [ ] Tablet menggunakan navigasi adaptif.
- [ ] Desktop menggunakan horizontal navigation.
- [ ] Collections tersedia sebagai menu utama.
- [ ] Theme Toggle tersedia pada seluruh ukuran layar.

Product Layout

- [ ] Smartphone menggunakan 2 kolom.
- [ ] Tablet menggunakan 3 kolom.
- [ ] Desktop menggunakan 4 kolom.
- [ ] Bento Grid hanya digunakan secara selektif.
- [ ] Katalog utama tetap Standard Grid.
- [ ] Product Card menggunakan rasio gambar 4:5.
- [ ] Informasi produk mudah dibaca.
- [ ] Wishlist dapat digunakan.
- [ ] Quick View dapat digunakan pada perangkat sentuh.

Shop, Cart & Checkout

- [ ] Real-time Search.
- [ ] Filter kategori, harga, ukuran, dan warna.
- [ ] Sorting dan Reset Filter.
- [ ] Product Result Counter dan Empty State.
- [ ] Skeleton Screen hanya saat loading.
- [ ] Quick View tanpa Image Gallery.
- [ ] Variant Selection Modal.
- [ ] Stok divalidasi per kombinasi warna dan ukuran.
- [ ] Cart Drawer dan Cart Page konsisten.
- [ ] Cart tersimpan di LocalStorage.
- [ ] Data cart divalidasi dan dipulihkan secara aman.
- [ ] Customer Information Form tanpa login.
- [ ] Data pelanggan minimal dan tersimpan lokal.
- [ ] Direct Order dan Cart Order.
- [ ] Popup verifikasi pesanan.
- [ ] Batal Memesan dengan konfirmasi kedua.
- [ ] Pembatalan tidak menghapus Cart atau data pelanggan.
- [ ] Proteksi klik ganda.
- [ ] WhatsApp fallback dan pesan yang dapat disalin.
- [ ] Biaya pengiriman tidak dikarang.

Shopping Experience

- [ ] Shop berfungsi sebagai katalog lengkap.
- [ ] Search berfungsi.
- [ ] Filter berfungsi.
- [ ] Sorting berfungsi.
- [ ] Product Detail menampilkan informasi yang sesuai data.
- [ ] Variant selection mengikuti data produk.
- [ ] Wishlist menggunakan LocalStorage.
- [ ] Cart menggunakan LocalStorage.
- [ ] Customer information menggunakan LocalStorage.
- [ ] Checkout dapat memvalidasi formulir.
- [ ] Direct Order dapat digunakan.
- [ ] Cart Order dapat digunakan.
- [ ] WhatsApp integration menggunakan nomor konfigurasi.
- [ ] Tidak ada pembayaran otomatis.

Homepage

- [ ] Announcement Bar.
- [ ] Navigation.
- [ ] Hero.
- [ ] Featured Categories.
- [ ] Featured Collection maksimal 4 produk.
- [ ] Editorial Banner.
- [ ] New Arrivals dari daftar ID konfigurasi.
- [ ] Promotional Section.
- [ ] Brand Story.
- [ ] Footer.
- [ ] Search dapat diakses di smartphone.
- [ ] Hero image responsif.
- [ ] Bento Grid digunakan secara selektif.

Opening Animation

- [ ] Logo fade-in.
- [ ] Gerakan logo halus.
- [ ] Tagline muncul.
- [ ] Transisi ke Homepage.
- [ ] Intro hanya muncul sekali per sesi.
- [ ] Refresh tidak menampilkan intro kembali dalam sesi yang sama.
- [ ] Navigasi internal tidak menampilkan intro kembali.
- [ ] Skip Intro tersedia.
- [ ] Reduced Motion didukung.
- [ ] Fallback tersedia.

Deployment & Testing

- [ ] "npm run build" berhasil.
- [ ] Website dapat dijalankan di lingkungan pengembangan.
- [ ] Tidak ada error kritis.
- [ ] Responsive testing dilakukan.
- [ ] Navigation testing dilakukan.
- [ ] Shopping flow testing dilakukan.
- [ ] WhatsApp flow testing dilakukan.
- [ ] Light/Dark Mode testing dilakukan.
- [ ] Production deployment menggunakan layanan gratis.
- [ ] Subdomain gratis dapat diakses.
- [ ] SPA routing berfungsi setelah deployment.

---

28. FINAL DESIGN PRINCIPLE

ModernClothes harus menggabungkan:

- Luxury Minimalist Aesthetics.
- Modern Shopping Experience.
- Editorial Fashion Identity.
- Responsive Design.
- Consistent Product Presentation.
- Elegant Navigation.
- Clear Visual Hierarchy.
- Strong Usability.
- Frontend-Only Architecture.
- WhatsApp-Based Ordering.

Prinsip terpenting:

ModernClothes bukan sekadar portofolio desain yang kebetulan menjual pakaian.

ModernClothes harus tetap menjadi toko online yang fungsional, mudah digunakan, memiliki identitas visual premium, dan dapat dipublikasikan dengan biaya deployment Rp0.

Seluruh keputusan yang telah disetujui harus dipertahankan selama proses pengembangan.

Tidak ada perubahan besar tanpa persetujuan Project Owner.

---

29. COLLECTION PAGE SPECIFICATION

STATUS: DESIGN DISCUSSION APPROVED — COLLECTION CONTENT CONFIGURATION PENDING

29.1 Purpose

Collection adalah halaman kurasi produk berdasarkan tema atau konsep editorial. Collection membantu pelanggan menjelajahi pilihan yang telah disusun, sedangkan Shop tetap menjadi katalog lengkap seluruh produk.

Collection tidak menggantikan atau menduplikasi fungsi katalog Shop.

29.2 Page Structure

Urutan komponen:

1. Breadcrumb.
2. Collection Hero.
3. Collection Title.
4. Collection Description.
5. Collection Navigation.
6. Product Grid.
7. Editorial Banner.
8. Related Collections.

Komponen yang tidak memiliki konten valid boleh disembunyikan; jangan menampilkan placeholder kosong yang mengganggu tampilan.

29.3 Collection Data Configuration

Setiap Collection dikonfigurasi secara manual di frontend dan minimal memiliki:

- ID unik.
- Title.
- Description.
- Hero image.
- Daftar Product ID.

Aturan:

- Product ID harus merujuk pada produk valid di `products.json`.
- Satu produk boleh menjadi anggota lebih dari satu Collection.
- Jangan membuat salinan data produk untuk kebutuhan Collection.
- Jangan mengarang judul, deskripsi, atau klaim editorial yang tidak disetujui.
- Nama dan daftar Collection final serta pemetaan produknya masih menunggu keputusan Project Owner.
- Nama seperti Everyday Essentials, Urban Minimalist, Contemporary Classics, dan Elevated Streetwear hanya contoh awal, bukan daftar final.

29.4 Product Grid and Actions

- Gunakan Product Card yang sama dengan halaman Shop agar konsisten.
- Wishlist action tetap tersedia pada Product Card.
- Klik produk membuka Product Detail.
- Gunakan responsive grid sesuai aturan layout produk global.
- Jangan membuat sistem rekomendasi dinamis atau memerlukan backend.

29.5 Empty and Invalid States

- Jika Collection valid tetapi daftar produknya kosong, tampilkan Empty State yang sesuai.
- Product ID yang tidak ditemukan harus diabaikan secara aman dan dicatat sebagai masalah data untuk diperbaiki.
- Jika hero image gagal dimuat, gunakan image fallback.
- Related Collections hanya menampilkan Collection lain yang terdaftar dan valid.
- Jangan menampilkan tautan yang mengarah ke Collection yang tidak tersedia.

29.6 Collection Acceptance Criteria

- [ ] Collection berbeda fungsi dari katalog Shop.
- [ ] Breadcrumb, Hero, Title, Description, Navigation, Product Grid, Editorial Banner, dan Related Collections ditangani sesuai ketersediaan konten.
- [ ] Data Collection berasal dari konfigurasi frontend.
- [ ] Produk dipilih melalui Product ID valid dari `products.json`.
- [ ] Produk yang sama dapat muncul pada beberapa Collection.
- [ ] Product Card konsisten dengan Shop.
- [ ] Wishlist action berfungsi.
- [ ] Klik produk membuka Product Detail yang benar.
- [ ] Empty state dan image fallback tersedia.
- [ ] Tidak membutuhkan backend atau database.

---

30. PRODUCT DETAIL PAGE SPECIFICATION

STATUS: DESIGN DISCUSSION APPROVED

30.1 Purpose

Product Detail menampilkan informasi satu produk secara jelas agar pelanggan dapat memahami data produk, memilih varian yang tersedia, dan melanjutkan ke Cart atau Direct Order.

30.2 Page Structure

Urutan komponen:

1. Breadcrumb.
2. Main Product Image.
3. Product Information.
4. Product Description.
5. Color Selection jika didukung data.
6. Size Selection jika didukung data.
7. Size Guide.
8. Stock Information.
9. Quantity Selector.
10. Purchase Actions: Add to Cart dan Buy Now.
11. WhatsApp Inquiry.
12. Related Products.

Pada smartphone, tampilkan Sticky Purchase Bar yang ringkas. Sticky Purchase Bar tidak digunakan pada desktop. Bar tidak boleh menutupi informasi penting, navigasi, atau kontrol halaman.

30.3 Product Image

- Tampilkan satu gambar utama dari data produk.
- Image Gallery tidak digunakan.
- Jika gambar gagal dimuat, tampilkan fallback yang konsisten.
- Jangan membuat gambar produk tambahan atau mengasumsikan gambar lain tersedia.

30.4 Product Information and Description

- Tampilkan nama dan harga dari data produk.
- Original Price dan informasi diskon hanya ditampilkan jika didukung data valid.
- Deskripsi hanya menggunakan informasi yang tersedia pada data produk.
- Jangan mengarang bahan, ukuran model, detail konstruksi, manfaat, spesifikasi, atau klaim produk.
- Jika suatu informasi tidak tersedia, jangan membuat nilai pengganti yang seolah-olah fakta.

30.5 Variant Selection and Stock

- Pilihan warna dan ukuran hanya ditampilkan jika didukung data produk.
- Validasi varian harus mengikuti `variantInventory`.
- Hanya kombinasi warna + ukuran yang tercatat dengan data valid dan stok lebih dari nol yang dapat dipilih.
- Kombinasi yang tidak tercatat, tidak valid, atau stoknya nol dianggap tidak tersedia.
- Jangan menyimpulkan ketersediaan satu varian dari stok produk secara keseluruhan.
- Jika `variantInventory` belum diisi atau belum lengkap, jangan mengklaim varian tersedia dan jangan mengizinkan pemesanan varian yang belum tervalidasi.
- Seller tetap melakukan konfirmasi akhir melalui WhatsApp.
- Size Guide menggunakan tabel referensi yang sudah ada pada Design System v1.2. Jangan membuat ukuran baru tanpa persetujuan.

30.6 Quantity Selector

- Kuantitas minimal satu.
- Kuantitas tidak boleh melebihi stok valid pada kombinasi varian terpilih.
- Perubahan varian harus memicu validasi ulang kuantitas.
- Jika stok berubah atau data tersimpan tidak lagi valid, tampilkan pemberitahuan yang jelas.

30.7 Purchase Actions

Add to Cart:
- Wajib memvalidasi pilihan warna/ukuran yang diperlukan.
- Wajib memvalidasi kombinasi varian dan stok.
- Menambahkan produk dengan varian dan kuantitas yang dipilih ke Cart.
- Menampilkan Toast Notification setelah berhasil.

Buy Now:
- Menggunakan alur Direct Order yang telah ditentukan pada Bagian 26.
- Membawa Product ID, varian, dan kuantitas yang dipilih.
- Tetap menjalankan validasi dan konfirmasi Checkout.
- Tidak boleh melewati verifikasi pesanan.

WhatsApp Inquiry:
- Membuka WhatsApp dengan pesan pertanyaan produk yang relevan.
- Inquiry bukan konfirmasi pemesanan dan tidak boleh ditampilkan seolah-olah pesanan telah dibuat.

30.8 Related Products

- Ambil produk dari kategori yang sama.
- Jangan tampilkan produk yang sedang dibuka.
- Maksimal empat produk.
- Gunakan Product Card yang sama dengan Shop.
- Jika jumlah produk relevan tidak mencukupi, sembunyikan bagian Related Products daripada menampilkan produk yang tidak relevan.

30.9 Mobile Sticky Purchase Bar

- Hanya tampil pada smartphone.
- Menampilkan informasi dan aksi pembelian secara ringkas.
- Menggunakan validasi varian yang sama dengan kontrol pembelian utama.
- Tidak boleh menjadi jalur pembelian terpisah yang melewati aturan Checkout.
- Tidak boleh menutupi konten penting atau mengganggu navigasi.

30.10 Product Detail Acceptance Criteria

- [ ] Satu gambar utama ditampilkan; tidak ada Image Gallery.
- [ ] Informasi produk hanya berasal dari data valid.
- [ ] Deskripsi tidak mengandung informasi yang dikarang.
- [ ] Pilihan warna dan ukuran mengikuti data produk.
- [ ] Validasi stok menggunakan `variantInventory`.
- [ ] Varian yang tidak tercatat atau stok nol tidak dapat dipesan.
- [ ] Size Guide menggunakan referensi yang telah disetujui.
- [ ] Quantity Selector memvalidasi batas stok.
- [ ] Add to Cart menyimpan produk beserta varian yang benar.
- [ ] Buy Now mengikuti alur Direct Order dan Checkout.
- [ ] WhatsApp Inquiry tidak disamakan dengan pemesanan.
- [ ] Related Products sesuai kategori, maksimal empat, tanpa produk saat ini.
- [ ] Sticky Purchase Bar hanya tampil pada smartphone.
- [ ] Layout responsif dan tidak menimbulkan horizontal overflow.
- [ ] Tidak membutuhkan backend atau database.

---

31. WISHLIST PAGE SPECIFICATION

STATUS: DESIGN APPROVED — NOT YET IMPLEMENTED

31.1 Purpose

Wishlist memungkinkan pelanggan menyimpan produk yang diminati untuk dilihat atau dipertimbangkan kembali nanti.

Wishlist bukan Cart dan tidak membuat pesanan. Produk hanya masuk ke Cart setelah pelanggan secara eksplisit memilih tindakan untuk memindahkannya.

Wishlist harus bekerja tanpa akun, login, registrasi, backend, atau database server. Data disimpan secara lokal menggunakan LocalStorage.

31.2 Customer Capabilities

Pelanggan dapat:

- Menambahkan produk ke Wishlist.
- Menghapus produk dari Wishlist.
- Melihat seluruh produk yang tersimpan.
- Memindahkan produk dari Wishlist ke Cart.
- Melihat status ketersediaan produk berdasarkan data produk dan varian yang valid.

Wishlist tidak menyediakan sinkronisasi antarperangkat. Data dapat hilang jika penyimpanan browser dihapus atau tidak tersedia.

31.3 Page Structure

Urutan komponen halaman:

1. Breadcrumb.
2. Page Header — judul Wishlist dan deskripsi singkat.
3. Wishlist Counter — jumlah produk yang tersimpan.
4. Product Grid — menampilkan produk yang tersimpan.
5. Product Card — menggunakan komponen Product Card yang sama dengan Shop dan Collection.
6. Empty State — ditampilkan jika belum ada produk tersimpan.

Grid harus responsif dan mengikuti aturan layout serta spacing pada Design System.

31.4 Add to Wishlist

- Tombol Wishlist menggunakan ikon hati pada Product Card.
- Status ikon berubah secara jelas ketika produk telah tersimpan.
- Status Wishlist juga harus konsisten pada Product Detail.
- Menambahkan produk yang sudah tersimpan tidak boleh membuat duplikasi.
- Aksi harus memberikan feedback yang sesuai melalui Toast Notification atau state visual yang telah ditentukan.
- Aksi Wishlist tidak boleh otomatis menambahkan produk ke Cart.

31.5 Remove from Wishlist

- Pelanggan dapat menghapus produk melalui tombol Wishlist pada Product Card.
- Penghapusan memperbarui tampilan dan jumlah Wishlist secara langsung.
- Tampilkan Toast Notification atau feedback visual yang konsisten.
- Jika produk dihapus dari halaman Wishlist, item tersebut langsung hilang dari grid tanpa memengaruhi Cart.
- Penghapusan dari Wishlist tidak menghapus data pelanggan atau data pesanan.

31.6 Move to Cart

- Sediakan tindakan untuk memindahkan produk dari Wishlist ke Cart.
- Jika produk memerlukan pilihan varian, tampilkan Variant Selection Modal sesuai spesifikasi Shop.
- Pelanggan harus memilih kombinasi warna dan ukuran yang valid jika pilihan tersebut diwajibkan oleh data produk.
- Validasi ketersediaan harus menggunakan "variantInventory".
- Hanya kombinasi varian yang tercatat secara valid dengan stok lebih dari nol yang dapat ditambahkan.
- Kuantitas awal adalah satu, kecuali ada aturan lain yang telah disetujui.
- Jika varian tidak tersedia atau stok tidak valid, jangan menambahkan produk ke Cart dan tampilkan penjelasan yang jelas.
- Setelah berhasil, tampilkan Toast Notification.
- Memindahkan produk ke Cart tidak otomatis menghapusnya dari Wishlist. Produk tetap tersimpan sampai pelanggan menghapusnya secara terpisah.

31.7 LocalStorage and Data Integrity

- Wishlist disimpan menggunakan LocalStorage.
- Tidak diperlukan akun/login atau sinkronisasi lintas perangkat.
- Simpan referensi Product ID, bukan salinan data produk lengkap yang dapat menjadi usang.
- Saat Wishlist dibaca, cocokkan Product ID dengan katalog produk terbaru.
- Jika Product ID tidak lagi ditemukan atau datanya tidak valid, tangani secara aman dan jangan menampilkan produk palsu.
- Hindari duplikasi Product ID.
- Jika LocalStorage tidak tersedia atau gagal, tampilkan feedback yang wajar dan jangan menyebabkan halaman crash.
- Wishlist tidak boleh menyimpan data pribadi pelanggan.
- Wishlist tidak dikirim ke WhatsApp dan tidak dianggap sebagai pesanan.

31.8 Empty State

Jika Wishlist kosong, tampilkan:

- Ikon atau ilustrasi sederhana yang sesuai dengan visual ModernClothes.
- Pesan singkat bahwa belum ada produk yang disimpan.
- Tombol Explore Products yang mengarahkan pelanggan ke halaman Shop.

Empty State harus responsif dan konsisten dengan komponen Empty State lain pada website.

31.9 Features Deliberately Excluded

Fitur berikut tidak termasuk dalam ruang lingkup Wishlist:

- Login atau registrasi.
- Sinkronisasi Wishlist antarperangkat.
- Berbagi Wishlist melalui tautan.
- Notifikasi perubahan harga.
- Notifikasi produk kembali tersedia.
- Rekomendasi personal berbasis akun atau perilaku pelanggan.
- Backend, API, atau database server.

Fitur tersebut tidak boleh ditambahkan tanpa persetujuan Project Owner dan evaluasi terhadap batasan frontend-only serta biaya Rp0.

31.10 Wishlist Acceptance Criteria

- [ ] Produk dapat ditambahkan ke Wishlist.
- [ ] Produk dapat dihapus dari Wishlist.
- [ ] Product ID tidak terduplikasi.
- [ ] Status ikon Wishlist konsisten pada Shop, Collection, Product Detail, dan Wishlist.
- [ ] Wishlist tetap tersimpan setelah halaman dimuat ulang selama LocalStorage tersedia.
- [ ] Wishlist menggunakan referensi Product ID yang divalidasi terhadap katalog.
- [ ] Produk dengan data tidak valid atau tidak ditemukan ditangani dengan aman.
- [ ] Produk dapat dipindahkan ke Cart.
- [ ] Pemilihan varian dan stok divalidasi sebelum produk masuk Cart.
- [ ] Memindahkan produk ke Cart tidak otomatis menghapusnya dari Wishlist.
- [ ] Empty State dan tombol Explore Products berfungsi.
- [ ] Layout responsif dan tidak menimbulkan horizontal overflow.
- [ ] Tidak ada login, backend, API, atau database server.
- [ ] Wishlist tidak diperlakukan sebagai pesanan dan tidak dikirim ke WhatsApp.

SECTION 32 — CONTACT PAGE SPECIFICATION

Status: APPROVED

32.1. Tujuan Halaman

Contact Page menjadi pusat informasi komunikasi ModernClothes. Halaman ini membantu pengunjung menemukan kanal komunikasi resmi untuk pertanyaan produk, informasi pemesanan, dan kebutuhan lainnya.

32.2. Struktur Halaman

A. Contact Hero

- Judul utama: "Get in Touch".
- Deskripsi singkat yang ramah dan profesional.
- Tampilan minimalis dengan pendekatan Luxury Editorial.

B. Primary Contact — WhatsApp

- WhatsApp menjadi kanal komunikasi utama.
- Menampilkan nama ModernClothes dan tombol "Contact via WhatsApp".
- Menggunakan nomor WhatsApp yang ditentukan pemilik proyek.
- Mendukung komunikasi mengenai produk dan pemesanan.

C. Social Media

Menampilkan tiga kanal media sosial:

1. TikTok — ModernClothes.
2. Instagram — ModernClothes.
3. Facebook — ModernClothes.

Ketentuan:

- Username dan URL harus berasal dari akun yang benar-benar tersedia.
- Setiap platform memiliki ikon dan tautan masing-masing.
- Tautan eksternal dibuka dengan aman.
- Tidak boleh menggunakan tautan palsu atau mengarahkan pengunjung ke akun yang tidak berkaitan.

D. Email Contact

- Menampilkan alamat email dengan identitas ModernClothes.
- Digunakan untuk komunikasi formal dan pertanyaan pelanggan.
- Tombol email menggunakan mekanisme "mailto:" apabila alamat sudah dikonfigurasi.
- Tidak menggunakan alamat email palsu.

E. Additional Information

Memberikan informasi singkat mengenai jenis pertanyaan yang dapat disampaikan, seperti:

- Informasi produk.
- Ketersediaan ukuran dan warna.
- Informasi pemesanan.
- Pertanyaan umum mengenai ModernClothes.

F. Call to Action

Menyediakan akses menuju:

- Shop.
- WhatsApp.

32.3. Digital Contact Configuration

Seluruh informasi kontak harus dikelola melalui satu konfigurasi frontend sebagai single source of truth. Contact Page dan Footer wajib membaca sumber konfigurasi yang sama; jangan membuat salinan konfigurasi kontak terpisah.

Data konfigurasi meliputi:

- WhatsApp number.
- TikTok URL.
- Instagram URL.
- Facebook URL.
- Email address.

Aturan tampilan:

- WhatsApp menjadi kanal utama pada Customer Support.
- TikTok, Instagram, Facebook, dan email dapat ditampilkan pada bagian Social & Information jika nilai valid telah diberikan dan dikonfirmasi.
- Email hanya ditampilkan jika alamat resmi tersedia; gunakan mailto:.
- Nilai yang belum tersedia boleh menggunakan placeholder internal selama pengembangan, tetapi placeholder tidak boleh tampil sebagai tautan aktif atau informasi kontak publik.
- Jangan membuat nomor, username, URL, atau alamat email fiktif.

32.4. Design Requirements

- Konsisten dengan Design System ModernClothes.
- Mendukung Light Mode dan Dark Mode.
- Responsive pada smartphone, tablet, desktop, dan layar 4K.
- Ikon dan teks mudah dikenali.
- Menggunakan tata letak yang rapi dan tidak berlebihan.

32.5. Technical Restrictions

- Frontend-only.
- Tidak menggunakan backend.
- Tidak menggunakan sistem live chat atau ticketing.
- Tidak memerlukan database.
- Tidak membuat Contact Form untuk versi pertama.
- Tidak menampilkan informasi kontak yang belum dikonfirmasi.

32.6. Acceptance Criteria

- Semua kanal komunikasi ditampilkan dengan benar.
- WhatsApp menjadi kanal utama.
- Tautan TikTok, Instagram, dan Facebook menuju akun yang benar.
- Email dapat digunakan melalui "mailto:".
- Placeholder tidak tampil sebagai tautan aktif.
- Tampilan konsisten pada Light Mode dan Dark Mode.
- Tidak ada informasi kontak yang dibuat-buat.
- Seluruh elemen responsif.

33. ABOUT PAGE SPECIFICATION

STATUS: DESIGN APPROVED

33.1 Purpose

About Page bertujuan memperkenalkan ModernClothes sebagai brand fashion dengan identitas modern dan pendekatan visual yang elegan.

Halaman ini berfungsi untuk:

- Memperkenalkan identitas ModernClothes.
- Menjelaskan filosofi dan karakter brand.
- Menampilkan nilai-nilai yang ingin diwakili ModernClothes.
- Memperkuat kepercayaan dan identitas brand.
- Memberikan pengalaman editorial yang konsisten dengan keseluruhan website.

About Page bukan halaman profil perusahaan yang terlalu formal atau panjang.

33.2 Design Concept

Menggunakan konsep:

Premium Brand Storytelling

Karakter desain:

- Luxury Minimalist.
- Editorial Fashion.
- Clean Composition.
- Elegant Typography.
- Generous Whitespace.
- Premium Visual Presentation.

Halaman harus terasa seperti bagian dari brand fashion profesional, bukan sekadar halaman berisi teks dan gambar.

33.3 Page Structure

Urutan komponen halaman:

A. About Hero

Bagian pembuka untuk memperkenalkan karakter ModernClothes.

Konten:

- Judul utama: "Our Story".
- Tagline: "Trendy Fashion for Everyone."
- Deskripsi singkat mengenai ModernClothes.
- Visual editorial bertema fashion.

Hero harus memiliki hierarki visual yang kuat dan tidak terlalu padat.

B. Brand Introduction

Memperkenalkan ModernClothes sebagai brand fashion.

Konten:

- Nama ModernClothes.
- Identitas brand.
- Fokus pada fashion modern.
- Gambaran singkat mengenai pengalaman berbelanja yang ingin ditawarkan.

Jangan mengarang sejarah pendirian, lokasi operasional, atau informasi perusahaan yang belum dikonfirmasi.

C. Our Philosophy

Menjelaskan filosofi fashion ModernClothes.

Arah filosofi yang digunakan:

1. Modern Style — Menghadirkan pilihan fashion dengan karakter modern.
2. Everyday Comfort — Memperhatikan kenyamanan dalam pengalaman memilih fashion.
3. Timeless Appeal — Mengutamakan karakter gaya yang tidak bergantung sepenuhnya pada tren sesaat.
4. Accessible Fashion — Menghadirkan pengalaman fashion yang mudah dijangkau.

Konten harus disampaikan sebagai filosofi atau positioning brand, bukan klaim teknis mengenai produk.

D. Our Values

Menampilkan nilai-nilai utama ModernClothes.

Nilai yang digunakan:

1. Style — Menghadirkan pilihan fashion dengan karakter modern.
2. Simplicity — Mengutamakan kesederhanaan dalam desain dan pengalaman pengguna.
3. Accessibility — Menjadikan pengalaman memilih dan memesan fashion lebih mudah.
4. Confidence — Mendukung ekspresi diri melalui pilihan fashion.

Setiap nilai dapat ditampilkan menggunakan ikon sederhana, tipografi editorial, atau komposisi visual yang konsisten.

E. Brand Editorial Section

Bagian visual untuk memperkuat identitas ModernClothes.

Konten dapat berupa:

- Foto editorial fashion.
- Komposisi tipografi.
- Kalimat pendek yang menggambarkan karakter brand.
- Layout asimetris yang tetap terstruktur.

Gunakan aset visual yang tersedia dan relevan.

Jangan membuat klaim mengenai proses produksi, bahan, pabrik, atau tim internal yang belum dikonfirmasi.

F. Call to Action

Bagian penutup halaman.

Menyediakan dua tindakan utama:

- Explore Collections — Mengarahkan pengunjung ke halaman Collections.
- Shop Now — Mengarahkan pengunjung ke halaman Shop.

CTA harus memiliki hierarki visual yang jelas dan konsisten dengan desain tombol global.

33.4 Content Rules

- Seluruh konten harus sesuai dengan identitas ModernClothes.
- Jangan mengarang sejarah pendirian brand.
- Jangan mengklaim memiliki toko fisik jika belum dikonfirmasi.
- Jangan mengklaim memiliki pabrik atau tim desain sendiri jika tidak benar.
- Jangan membuat klaim keberlanjutan, bahan premium, atau proses produksi tanpa bukti.
- Jangan menggunakan informasi perusahaan fiktif.
- Konten harus mudah diperbarui melalui konfigurasi frontend.
- Hindari paragraf terlalu panjang dan pengulangan informasi.

33.5 Design Requirements

- Konsisten dengan ModernClothes Design System v1.2.
- Menggunakan Cormorant Garamond untuk heading dan Inter untuk body text.
- Mendukung Light Mode dan Dark Mode.
- Menggunakan whitespace yang cukup.
- Memiliki hierarki visual yang jelas.
- Menggunakan visual editorial yang relevan.
- Menghindari animasi berlebihan.
- Responsif pada smartphone, tablet, desktop, dan layar 4K.
- Mempertahankan keterbacaan pada seluruh ukuran layar.

33.6 Technical Restrictions

- Frontend-only.
- Tidak membutuhkan backend.
- Tidak membutuhkan database.
- Tidak membutuhkan login atau registrasi.
- Konten dapat dikelola melalui konfigurasi frontend.
- Tidak menambahkan fitur yang membutuhkan layanan berbayar.
- Tidak mengubah technology stack yang telah disetujui.

33.7 About Acceptance Criteria

- [ ] About Hero menampilkan identitas ModernClothes.
- [ ] Tagline sesuai dengan identitas brand.
- [ ] Brand Introduction menjelaskan ModernClothes secara jelas.
- [ ] Our Philosophy menampilkan empat arah filosofi yang telah ditentukan.
- [ ] Our Values menampilkan empat nilai utama brand.
- [ ] Brand Editorial Section menggunakan visual yang relevan.
- [ ] Tidak terdapat sejarah atau klaim perusahaan yang dikarang.
- [ ] CTA Explore Collections menuju halaman Collections.
- [ ] CTA Shop Now menuju halaman Shop.
- [ ] Tipografi konsisten dengan Design System.
- [ ] Light Mode dan Dark Mode berfungsi.
- [ ] Layout responsif dan tidak mengalami horizontal overflow.
- [ ] Tidak membutuhkan backend atau database.

34. FOOTER SPECIFICATION — GLOBAL COMPONENT

STATUS: SPECIFICATION DOCUMENTED — PENDING EXPLICIT PROJECT OWNER APPROVAL

34.1 Tujuan

Footer merupakan komponen global yang ditampilkan pada bagian paling bawah halaman website ModernClothes.

Tujuannya:

- Memperkuat identitas brand ModernClothes.
- Memudahkan pengunjung menemukan navigasi penting.
- Menyediakan akses menuju halaman Contact.
- Menampilkan kanal komunikasi resmi yang benar-benar tersedia.
- Memberikan informasi tambahan secara ringkas dan terstruktur.

Footer bukan pengganti halaman Contact. Halaman Contact tetap menjadi halaman khusus dengan informasi komunikasi yang lebih lengkap.

34.2 Konsep Desain

Menggunakan konsep Premium Editorial Footer dengan karakteristik:

- Luxury minimalist.
- Elegan dan profesional.
- Tata letak terstruktur.
- Ruang kosong yang cukup.
- Tipografi konsisten dengan Design System.
- Tidak menggunakan terlalu banyak ornamen.
- Tidak terlihat seperti kumpulan tautan yang disusun secara acak.

Footer harus mengikuti warna dan tema aktif website, baik Light Mode maupun Dark Mode.

34.3 Struktur Footer Desktop

Pada layar desktop, Footer menggunakan empat kelompok informasi utama dalam satu area yang terorganisasi.

A. Brand Section

Berisi:

- Logo ModernClothes.
- Tagline: "Trendy Fashion for Everyone."
- Deskripsi singkat mengenai ModernClothes.

B. Navigation

Berisi tautan menuju halaman utama:

- Home.
- Shop.
- Collections.
- About.
- Contact.

C. Customer Support

Berisi:

- Contact Page.
- WhatsApp Contact.
- Informasi bantuan pelanggan jika tersedia.

WhatsApp menggunakan nomor resmi yang dikonfigurasi oleh pemilik proyek. Jangan membuat nomor atau informasi kontak fiktif.

D. Social & Information

Berisi:

- Tautan media sosial yang benar-benar tersedia.
- Informasi toko yang telah dikonfirmasi.
- Informasi tambahan yang memang diperlukan.

Jika belum tersedia, elemen tersebut tidak perlu ditampilkan. Jangan menggunakan tautan placeholder atau informasi palsu.

34.4 Bottom Bar

Di bawah empat kelompok utama terdapat Bottom Bar yang dipisahkan secara visual menggunakan garis pembatas tipis.

Berisi:

- Copyright.
- Nama ModernClothes.
- Tahun berjalan.

Tahun copyright sebaiknya diperbarui secara otomatis agar tidak perlu diganti secara manual setiap tahun.

34.5 Responsive Layout

Desktop

- Empat kelompok informasi ditampilkan dalam susunan horizontal.
- Setiap kelompok memiliki lebar dan jarak yang proporsional.
- Bottom Bar berada di bawah seluruh kelompok.
- Hindari teks yang terlalu rapat atau bertumpuk.

Tablet

- Tata letak dapat berubah menjadi dua kolom.
- Jarak antarbagian harus tetap konsisten.
- Bottom Bar tetap berada di bagian paling bawah.

Smartphone

- Empat kelompok informasi disusun secara vertikal.
- Brand Section berada paling atas.
- Navigation, Customer Support, dan Social & Information mengikuti urutan yang konsisten.
- Bottom Bar berada paling bawah.
- Tautan harus mudah disentuh.
- Tidak boleh terjadi horizontal overflow.

Jangan sekadar mengecilkan ukuran Footer desktop untuk menyesuaikannya dengan smartphone. Gunakan susunan yang memang dirancang untuk layar kecil.

34.6 Interaksi dan Navigasi

- Semua tautan internal harus menuju halaman yang benar.
- Contact mengarah ke halaman Contact.
- WhatsApp membuka percakapan dengan nomor resmi ModernClothes.
- Tautan media sosial hanya ditampilkan jika alamat resminya tersedia.
- Tautan eksternal harus memiliki perilaku navigasi yang sesuai.
- Semua elemen interaktif harus memiliki status hover dan focus yang jelas.

34.7 Konsistensi dan Batasan

- Footer digunakan secara konsisten pada seluruh halaman utama.
- Gunakan komponen Footer yang dapat digunakan kembali.
- Jangan membuat Footer dengan susunan berbeda tanpa alasan desain yang jelas.
- Jangan menampilkan informasi toko, alamat, nomor telepon, atau akun media sosial yang belum diberikan pemilik proyek.
- Jangan menambahkan newsletter atau formulir berlangganan tanpa persetujuan.
- Jangan menambahkan elemen yang membutuhkan backend.
- Footer harus mendukung Light Mode dan Dark Mode.

34.8 Acceptance Criteria

Footer dinyatakan memenuhi spesifikasi apabila:

1. Memiliki empat kelompok informasi utama pada desktop.
2. Memiliki Bottom Bar yang terpisah secara visual.
3. Menggunakan susunan responsif untuk desktop, tablet, dan smartphone.
4. Memiliki tautan menuju halaman Contact.
5. WhatsApp menggunakan nomor resmi yang dikonfigurasi.
6. Tidak menampilkan informasi atau tautan fiktif.
7. Seluruh tautan internal berfungsi.
8. Tidak mengalami horizontal overflow.
9. Konsisten dengan Design System ModernClothes.
10. Tidak membutuhkan backend atau layanan berbayar.
