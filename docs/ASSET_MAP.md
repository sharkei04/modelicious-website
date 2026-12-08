# Modelicious Asset Map

Pemetaan antara sumber aset resmi di `Modelicious_Asset_Kit/` dan aset runtime di `public/assets/`.
Folder `wireframes/` dan `references/` tetap berada di luar `public/` sebagai referensi desain dan tidak dimasukkan ke bundle produksi.

## 1. Brand, Maskot & Ilustrasi Produk (`public/assets/brand/`)

| Sumber (`Modelicious_Asset_Kit/`) | Path Runtime (`public/assets/`) | Format | Pemakaian |
|---|---|---|---|
| `brand/logo-ebook-transparent.png` | `/assets/brand/logo-ebook-transparent.png` | PNG Transparan | Logo utama Navbar, Footer, & E-Book |
| `brand/moli-original-transparent.png` | `/assets/brand/moli-original-transparent.png` | PNG Transparan | Maskot Moli utama (Hero & Meet Moli) |
| `brand/moli-happy.png` | `/assets/brand/moli-happy.png` | PNG Transparan | Home companion ("Hi! Welcome to Modelicious!") |
| `brand/moli-excited.png` | `/assets/brand/moli-excited.png` | PNG Transparan | Our Products ("Yuk, cobain menu favoritku!") |
| `brand/moli-curious.png` | `/assets/brand/moli-curious.png` | PNG Transparan | E-Book ("Penasaran dengan ceritaku?") |
| `brand/moli-loving.png` | `/assets/brand/moli-loving.png` | PNG Transparan | Reviews ("Tell me what you think!") |
| `brand/moli-lucky.png` | `/assets/brand/moli-lucky.png` | PNG Transparan | Spin Wheel ("Good luck from Moli!") |
| `brand/moli-celebrating.png` | `/assets/brand/moli-celebrating.png` | PNG Transparan | Reward popup ("Yay! You got a reward!") |
| `brand/moli-confused.png` | `/assets/brand/moli-confused.png` | PNG Transparan | Empty cart / empty state ("Keranjangmu masih kosong, nih!") |
| `brand/moli-sad.png` | `/assets/brand/moli-sad.png` | PNG Transparan | Sold out state ("Maaf, stoknya habis hari ini.") |
| `brand/moli-thankful.png` | `/assets/brand/moli-thankful.png` | PNG Transparan | Order success ("Thank you, foodie!") |
| `brand/moli-waving.png` | `/assets/brand/moli-waving.png` | PNG Transparan | Contact & Footer ("See you again!") |
| `brand/product-model-illustration.png` | `/assets/brand/product-model-illustration.png` | PNG Transparan | Ilustrasi sementara Model Kuah Merah Udang (sebelum foto asli) |
| `brand/topping-mie.png` | `/assets/brand/topping-mie.png` | PNG Transparan | Ilustrasi topping Mie kuning |
| `brand/topping-telur.png` | `/assets/brand/topping-telur.png` | PNG Transparan | Ilustrasi topping Telur |
| `brand/topping-kemplang.png` | `/assets/brand/topping-kemplang.png` | PNG Transparan | Ilustrasi topping Kerupuk kemplang |

## 2. Dekorasi SVG (`public/assets/decorations/`)

| Sumber | Path Runtime | Pemakaian |
|---|---|---|
| `decorations/flower-pink.svg`, `flower-blush.svg`, `flower-cream.svg` | `/assets/decorations/flower-*.svg` | Bunga sakura dekoratif floating di section & Spin Wheel |
| `decorations/sparkle-pink.svg`, `sparkle-cream.svg`, `sparkle-olive.svg` | `/assets/decorations/sparkle-*.svg` | Sparkle aksen di hero, tombol, dan wheel |
| `decorations/gingham-pink.svg`, `gingham-green.svg` | `/assets/decorations/gingham-*.svg` | Motif latar playful pastel |
| `decorations/wave-divider.svg`, `scallop-divider.svg` | `/assets/decorations/*-divider.svg` | Pemisah antar section |
| `decorations/ribbon.svg` | `/assets/decorations/ribbon.svg` | Pita subjudul ("Try your luck and get exciting rewards!") |
| `decorations/bubbles.svg`, `heart.svg`, `leaves.svg`, `speech-bubble.svg`, `confetti-overlay.svg` | `/assets/decorations/*.svg` | Elemen visual dunia Moli |

## 3. Komponen Visual & Ikon (`public/assets/components/`, `public/assets/icons/`)

| Sumber | Path Runtime | Pemakaian |
|---|---|---|
| `components/spin-wheel-disc.svg` | `/assets/components/spin-wheel-disc.svg` | Referensi/visual piringan roda |
| `components/spin-pointer.svg` | `/assets/components/spin-pointer.svg` | Jarum penunjuk Spin Wheel |
| `components/spin-hub.svg` | `/assets/components/spin-hub.svg` | Hub tengah bunga sakura Spin Wheel |
| `components/voucher-card.svg` | `/assets/components/voucher-card.svg` | Aksen kartu voucher |
| `icons/*.svg` | `/assets/icons/*.svg` | Ikon vektor individual |

## 4. Aset E-Book (`public/assets/ebook/`)

| Sumber | Path Runtime | Pemakaian |
|---|---|---|
| `ebook/cover.png` | `/assets/ebook/cover.png` | Sampul depan Interactive E-Book |
| `ebook/logo.png` | `/assets/ebook/logo.png` | Logo halaman dalam E-Book |
| `ebook/moli.png` | `/assets/ebook/moli.png` | Ilustrasi Moli pada E-Book |
| `ebook/pose.png` | `/assets/ebook/pose.png` | Pose Moli penutup pada E-Book |

## 5. Catatan Aset yang Belum Tersedia / Placeholder
- **Foto produk asli**: Menggunakan `product-model-illustration.png` sebagai ilustrasi sementara.
- **QRIS merchant resmi**: QRIS di `modelicious-flipbook.html` & halaman `/payment` hanya digunakan sebagai placeholder/informasi; verifikasi pembayaran dilakukan oleh admin.
- **Font berlisensi (Genty & Genty Sans)**: Menggunakan `Baloo 2`, `Lobster Two`, dan `Poppins` dari Google Fonts sebagai fallback resmi tanpa melanggar lisensi.
- **Kontak resmi (WhatsApp, alamat booth, jam buka)**: Ditampilkan sebagai placeholder yang menunggu konfirmasi tim.
