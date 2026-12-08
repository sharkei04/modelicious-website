# Modelicious — Arsitektur & Roadmap Teknis

## 1. Status Implementasi Saat Ini (Phase 1 & Phase 2 — Demo Mode)
- `DEMO_MODE` aktif secara default (`src/lib/config.ts`).
- Seluruh data produk, topping, reward, site settings, dan FAQ bersumber dari satu sumber data tunggal (`src/data/catalog.ts`) yang menyuplai database prototype SQLite lokal (`src/lib/db.ts`) maupun fallback UI.
- Harga selalu disimpan dalam integer Rupiah dan diformat menggunakan `Intl.NumberFormat('id-ID')` melalui `src/lib/currency.ts` (`Rp20.000`).
- `localStorage` hanya menyimpan data non-sensitif (isi keranjang, `visitorId` anonim untuk demo Spin Wheel, dan daftar nomor pesanan terakhir di perangkat) melalui `src/lib/storage.ts` setelah mount untuk menghindari hydration mismatch.

## 2. Struktur Modular
- `src/app/` — App Router (`layout.tsx`, `loading.tsx`, `not-found.tsx`, halaman pelanggan & prototype transaksi).
- `src/components/layout/` — `Header.tsx`, `MobileNav.tsx`, `Footer.tsx`.
- `src/components/ui/` — `Button.tsx`, `Badge.tsx`, `Modal.tsx`, `QuantityStepper.tsx`, `SectionHeading.tsx`, `EmptyState.tsx`.
- `src/components/brand/` — `MoliCompanion.tsx`, `SpeechBubble.tsx`, `DecorativeScene.tsx`, `SectionDivider.tsx`.
- `src/components/home/` — `HeroSection.tsx`, `WhySection.tsx`, `SignatureSection.tsx`, `MeetMoliSection.tsx`.
- `src/components/products/` — `ProductShowcase.tsx`, `ToppingSelector.tsx`, `ProductSummary.tsx`.
- `src/components/spin/` — `Wheel.tsx`, `WheelPointer.tsx`, `RewardDialog.tsx`.
- `src/components/cart/` — `CartProvider.tsx`, `CartItem.tsx`, `CartSummary.tsx`.
- `src/lib/` — `currency.ts`, `pricing.ts`, `validation.ts`, `storage.ts`, `wheel-math.ts`, `config.ts`, `db.ts`.
- `src/data/` — `catalog.ts` (single source of truth).
- `src/types/` — `product.ts`, `cart.ts`, `order.ts`, `payment.ts`, `reward.ts`, `review.ts`.
- `src/services/` — `interfaces.ts` dan `mock-adapter.ts`.

## 3. Rencana Arsitektur Phase 3–5 (Produksi)
Sesuai `Modelicious_Website_Master_Plan.docx`, tahap produksi akan mengintegrasikan:
- **Backend & Database**: Next.js Server API + PostgreSQL melalui **Supabase**.
- **Autentikasi & RBAC**: **Supabase Auth** untuk akun pelanggan opsional dan proteksi Admin Dashboard.
- **Image Storage**: **Supabase Storage** untuk foto produk asli dan foto ulasan pelanggan.
- **Pembayaran MVP**: **QRIS** dengan verifikasi admin (atau payment gateway resmi apabila diaktifkan).
- **Deployment**: **GitHub** + **Vercel**.
