# Modelicious — Rencana Fase Berikutnya (Phase 3–5)

Dokumen ini merangkum arsitektur backend produksi, skema database, dan standar keamanan yang disiapkan untuk fase berikutnya sesuai `Modelicious_Website_Master_Plan.docx`. **Tidak ada migrasi database atau layanan cloud produksi yang dieksekusi pada fase prototype saat ini.**

---

## 1. Stack Produksi yang Direncanakan
- **Backend API**: Next.js Server API (Route Handlers)
- **Database**: PostgreSQL melalui **Supabase**
- **Autentikasi & RBAC**: **Supabase Auth**
- **Image Storage**: **Supabase Storage** (foto produk asli & foto ulasan pelanggan)
- **Pembayaran MVP**: **QRIS** dengan verifikasi manual oleh Admin (atau payment gateway resmi jika diintegrasikan)
- **Hosting & CI/CD**: **GitHub** + **Vercel**

---

## 2. Rencana 13 Tabel PostgreSQL (Supabase)

| Tabel | Fungsi Utama |
|---|---|
| `users` | Data pengguna dan role (`customer`, `admin`) |
| `products` | Katalog menu, harga dasar (integer Rupiah), deskripsi, foto, status stok |
| `toppings` | Pilihan topping tambahan, harga, dan ketersediaan |
| `orders` | Header pesanan pelanggan, nomor pesanan unik, subtotal, diskon, total, status |
| `order_items` | Detail produk dalam setiap pesanan |
| `order_item_toppings` | Daftar topping yang dipilih per `order_item` |
| `payments` | Informasi pembayaran QRIS, nominal, bukti/catatan, dan status verifikasi admin |
| `reviews` | Rating 1–5, komentar, aspek penilaian, foto opsional, dan status moderasi |
| `rewards` | Jenis hadiah Spin Wheel, bobot probabilitas, kuota kampanye, status aktif |
| `spin_history` | Log riwayat spin per identitas terverifikasi & timestamp |
| `vouchers` | Kode voucher unik, pemilik, masa berlaku (`expires_at`), dan status redemption |
| `contact_messages` | Pesan masuk dari formulir Contact Us |
| `site_settings` | Konfigurasi kontak resmi, jam operasional, lokasi booth, dan toggle kampanye |

---

## 3. Keamanan & Validasi Produksi
1. **Autentikasi & Role-Based Access Control (RBAC)**:
   - Seluruh endpoint `/api/admin/*` dan halaman `/admin` wajib memeriksa sesi **Supabase Auth** dan role `admin` di server.
   - `SUPABASE_SERVICE_ROLE_KEY` hanya boleh berada di environment server, **tidak pernah** diekspos ke client/frontend.
2. **Validasi Server-Side**:
   - Harga produk, harga topping, diskon voucher, dan total pesanan wajib dihitung ulang di server.
   - Spin Wheel wajib memilih hadiah di server dengan transaksi atomik untuk memeriksa identitas terverifikasi, kuota kampanye, dan batas kesempatan per pengguna.
3. **Row Level Security (RLS)**:
   - Aktifkan RLS di semua tabel Supabase agar pelanggan hanya dapat membaca pesanan/voucher miliknya sendiri.
4. **HTTPS, Rate Limiting & Anti-Spam**:
   - Terapkan HTTPS penuh, pembatasan rate (rate limiting) pada endpoint `/api/orders`, `/api/spin`, `/api/reviews`, dan `/api/contact`.
5. **QRIS Verifikasi Admin**:
   - Pemindaian QRIS statis oleh pelanggan **tidak** boleh otomatis menandai pesanan lunas. Pesanan hanya berpindah ke status terkonfirmasi setelah diverifikasi oleh Admin di dashboard.
