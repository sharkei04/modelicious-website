import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Package,
  ShoppingBag,
  Sparkles,
  Star,
  Settings,
  BarChart3,
  CreditCard,
} from "lucide-react";
import { DemoBanner } from "@/components/DemoBanner";

const MODULES = [
  {
    title: "Order & Payment Verification",
    desc: "Verifikasi pembayaran QRIS secara manual dan pembaruan status pesanan.",
    icon: CreditCard,
  },
  {
    title: "Product & Stock Management",
    desc: "Pengelolaan harga, deskripsi, foto asli, dan status stok menu/topping.",
    icon: ShoppingBag,
  },
  {
    title: "Spin Wheel & Voucher",
    desc: "Pengaturan kampanye, probabilitas hadiah, kuota, dan penukaran voucher.",
    icon: Sparkles,
  },
  {
    title: "Review Moderation",
    desc: "Moderasi ulasan spam atau tidak pantas tanpa menghapus kritik yang sah.",
    icon: Star,
  },
  {
    title: "Sales Analytics",
    desc: "Rekap omzet terverifikasi, jumlah pesanan, dan produk/topping favorit.",
    icon: BarChart3,
  },
  {
    title: "Website Settings",
    desc: "Konfigurasi kontak resmi, lokasi booth, jadwal buka, dan FAQ.",
    icon: Settings,
  },
];

export default function AdminPreviewPage() {
  return (
    <div className="bg-gingham-green min-h-[85vh] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#CEDA92] text-[#4A5529] flex items-center justify-center border-2 border-[#FFFDF8] shadow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display-moli text-3xl sm:text-4xl text-[#4A5529]">
                Admin Dashboard (Preview Layout)
              </h1>
              <p className="text-xs text-[#783C48]/80">
                Rancangan konseptual Phase 4 — belum menampilkan data pelanggan atau fungsi operasional.
              </p>
            </div>
          </div>

          <Link href="/" className="btn-cream-pill px-4 py-2 text-xs">
            Kembali ke Website
          </Link>
        </div>

        <DemoBanner detail="Mode demo — halaman ini hanya preview tata letak Admin. Autentikasi role-based (Supabase Auth), verifikasi QRIS, dan pengelolaan data operasional akan diaktifkan pada fase berikutnya." />

        {/* Placeholder Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Orders", val: "—", icon: Package },
            { label: "Verified Revenue", val: "—", icon: CreditCard },
            { label: "Pending Orders", val: "—", icon: ShoppingBag },
            { label: "Rewards Claimed", val: "—", icon: Sparkles },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="moli-card p-5 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#4A5529] uppercase">
                  <span>{m.label}</span>
                  <Icon className="w-4 h-4 opacity-70" />
                </div>
                <p className="font-display-moli text-3xl text-[#783C48]">{m.val}</p>
                <p className="text-[11px] text-[#783C48]/70">Menunggu integrasi Phase 3–4</p>
              </div>
            );
          })}
        </div>

        {/* Conceptual Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div key={mod.title} className="moli-card-olive p-5 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#CEDA92]/70 text-[#4A5529] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-heading-moli font-bold text-lg text-[#783C48]">
                  {mod.title}
                </h2>
                <p className="text-xs text-[#783C48]/85 leading-relaxed">{mod.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
