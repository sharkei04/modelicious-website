# Modelicious — Laporan QA (Phase 1 & Phase 2)

## 1. Pemeriksaan TypeScript & Build
- `npx tsc --noEmit` (strict mode): **Lulus (0 error)**
- `npm run build` (Next.js 15 App Router): **Lulus (23 route terkompilasi)**

## 2. Pengujian Logika & Aset
- **Formula Harga (`src/lib/pricing.ts`)**: Teruji `2 × (Rp20.000 + Rp3.000 + Rp3.000) = Rp52.000` (lulus).
- **Matematika Rotasi Spin Wheel (`src/lib/wheel-math.ts`)**: Teruji untuk seluruh 6 indeks (`0..5`: `5% OFF`, `Free Sticker`, `10% OFF`, `Free Topping`, `Lucky Voucher`, `Free 1 Model`) serta putaran berulang (lulus).
- **Audit Path Aset (`public/assets/`)**: Seluruh **34 path `/assets/`** yang direferensikan di `src/` terverifikasi ada di `public/` (0 missing / 0 404).

## 3. Verifikasi Aksesibilitas & Mode Demo
- Skip link (`#main-content`), `:focus-visible` ring, dialog `Modal` dengan focus restore & `Escape`, `aria-live="polite"` pada ringkasan harga, target sentuh tombol stepper (`44px`), dan dukungan `prefers-reduced-motion`.
- Indikator **"Mode demo — belum menerima transaksi nyata."** tampil sebelum aksi pengguna pada `/checkout`, `/payment`, `/spin`, `/account`, `/reviews`, `/contact`, `/orders`, dan `/admin`.
- `/admin` hanya menampilkan preview layout konseptual tanpa data pelanggan atau credential produksi.

## 4. Catatan Pengujian Browser
- Agen browser otomatis tidak dapat terhubung karena remote debugging Chrome di host belum aktif (`DevToolsActivePort` tidak ditemukan), sehingga verifikasi dilakukan melalui `tsc --noEmit`, `npm run build`, audit aset, pengujian logika Node.js, dan probe HTTP langsung ke server lokal.
