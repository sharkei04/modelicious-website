"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Ticket, PackageSearch, Sparkles } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import { demoOrderService } from "@/services/mock-adapter";
import { formatRupiah } from "@/lib/currency";
import type { Order } from "@/types/order";

interface DemoRewardEntry {
  label: string;
  code: string;
  note?: string;
}

export default function AccountPage() {
  const { recentOrders } = useCart();
  const [vouchers, setVouchers] = useState<DemoRewardEntry[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("modelicious_demo_spin_result_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setVouchers(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (recentOrders.length === 0) return;
    Promise.all(recentOrders.map((num) => demoOrderService.getOrder(num))).then(
      (results) => {
        setOrders(results.filter((o): o is Order => o !== null));
      }
    );
  }, [recentOrders]);

  return (
    <div className="bg-gingham-pink min-h-[80vh] py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display-moli text-3xl sm:text-5xl text-[#783C48]">
              My Account
            </h1>
            <p className="text-xs text-[#783C48]/80 mt-1">
              Riwayat pesanan &amp; voucher demo yang tersimpan untuk sesi browser ini.
            </p>
          </div>
          <MoliCompanion
            expression="happy"
            bubble="Semua voucher & pesananmu ada di sini!"
            size="sm"
          />
        </div>

        <DemoBanner detail="Halaman akun ini menggunakan penyimpanan sesi lokal prototype dan belum terhubung ke autentikasi produksi." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vouchers */}
          <div className="moli-card p-6 space-y-4">
            <h2 className="font-heading-moli font-bold text-xl text-[#783C48] flex items-center gap-2">
              <Ticket className="w-5 h-5 text-[#783C48]" /> Voucher Spin Wheel (Demo)
            </h2>
            {vouchers.length === 0 ? (
              <div className="text-sm text-[#783C48]/80 space-y-3">
                <p>Kamu belum memiliki voucher demo dari Spin Wheel sesi ini.</p>
                <Link href="/spin" className="btn-glossy-pink px-5 py-2 text-xs">
                  <Sparkles className="w-4 h-4" /> Coba Spin Wheel
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {vouchers.map((v, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#FAEBCC]/70 border border-[#FFC6CB] flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-sm text-[#783C48]">{v.label}</p>
                      <p className="font-mono text-xs font-bold text-[#783C48]">{v.code}</p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFC6CB] text-[#783C48]">
                      Mode Demo
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Orders */}
          <div className="moli-card-olive p-6 space-y-4">
            <h2 className="font-heading-moli font-bold text-xl text-[#4A5529] flex items-center gap-2">
              <PackageSearch className="w-5 h-5" /> Riwayat Pesanan Demo
            </h2>
            {orders.length === 0 ? (
              <div className="text-sm text-[#783C48]/80 space-y-3">
                <p>Belum ada pesanan demo yang dibuat pada sesi ini.</p>
                <Link href="/products" className="btn-glossy-olive px-5 py-2 text-xs">
                  Pesan Sekarang
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {orders.map((o) => (
                  <Link
                    key={o.id}
                    href={`/orders?number=${encodeURIComponent(o.order_number)}`}
                    className="block p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#CEDA92] hover:border-[#A4B14A] transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold text-sm text-[#783C48]">
                        {o.order_number}
                      </span>
                      <span className="font-bold text-sm text-[#783C48]">
                        {formatRupiah(o.total)}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5529] font-semibold mt-1 uppercase">
                      Status: {o.status.replace(/_/g, " ")}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
