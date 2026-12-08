"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, CheckCircle2, Clock, PackageCheck } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import { demoOrderService } from "@/services/mock-adapter";
import type { Order } from "@/types/order";

const STEPS = [
  { key: "menunggu_pembayaran", label: "Menunggu Pembayaran" },
  { key: "menunggu_verifikasi", label: "Verifikasi Admin" },
  { key: "dikonfirmasi", label: "Dikonfirmasi" },
  { key: "diproses", label: "Diproses" },
  { key: "siap_diambil", label: "Siap Diambil" },
  { key: "selesai", label: "Selesai" },
];

function formatRp(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

function OrdersContent() {
  const searchParams = useSearchParams();
  const initialNumber = searchParams.get("number") || "";
  const { recentOrders } = useCart();

  const [query, setQuery] = useState(initialNumber);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const fetchOrder = async (num: string) => {
    const clean = num.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setNotFound(false);
    try {
      const found = await demoOrderService.getOrder(clean);
      if (!found) {
        setOrder(null);
        setNotFound(true);
      } else {
        setOrder(found);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialNumber) {
      fetchOrder(initialNumber);
    }
  }, [initialNumber]);

  const currentIdx = order
    ? STEPS.findIndex((s) => s.key === order.status)
    : -1;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="font-display-moli text-3xl sm:text-5xl text-[#4A5529]">
          Order Tracking
        </h1>
        <p className="text-sm text-[#783C48]/80 mt-1">
          Masukkan nomor pesananmu untuk memantau status prototype pesanan.
        </p>
      </div>

      <DemoBanner detail="Pelacakan pesanan ini merupakan simulasi prototype lokal." />

      {/* Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchOrder(query);
        }}
        className="moli-card p-5 flex flex-col sm:flex-row gap-3"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Masukkan Nomor Pesanan (contoh: MOLI-...)"
          className="flex-1 px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm font-mono uppercase"
        />
        <button type="submit" className="btn-glossy-pink px-6 py-2.5 text-sm">
          <Search className="w-4 h-4" />
          <span>Lacak Pesanan</span>
        </button>
      </form>

      {recentOrders.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[#4A5529]">Pesanan terakhir di perangkat ini:</span>
          {recentOrders.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => {
                setQuery(num);
                fetchOrder(num);
              }}
              className="px-3 py-1 rounded-full bg-[#FFFDF8] border border-[#FFA6AD] font-mono font-semibold text-[#783C48] hover:bg-[#FFC6CB]/40 cursor-pointer"
            >
              {num}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="text-center text-sm">Mencari pesanan...</p>}

      {notFound && (
        <div className="moli-card p-8 text-center">
          <MoliCompanion
            expression="confused"
            bubble="Nomor pesanan tidak ditemukan. Cek kembali kode pesananmu ya!"
            size="md"
            bubblePosition="top"
          />
        </div>
      )}

      {order && (
        <div className="moli-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFC6CB] pb-4">
            <div>
              <p className="text-xs text-[#4A5529] font-bold uppercase">Nomor Pesanan</p>
              <h2 className="font-mono font-bold text-xl text-[#783C48]">
                {order.order_number}
              </h2>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#FAEBCC] border border-[#FFA6AD] font-heading-moli font-bold text-xs text-[#F0494D] uppercase">
              {order.status.replace(/_/g, " ")}
            </span>
          </div>

          {order.status === "dibatalkan" ? (
            <div className="p-4 rounded-2xl bg-[#FFC6CB]/60 text-[#B92F33] text-sm font-semibold">
              Pesanan ini dibatalkan. Silakan hubungi tim jika ada pertanyaan.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {STEPS.map((st, idx) => {
                const done = idx <= currentIdx;
                return (
                  <div
                    key={st.key}
                    className={`p-2.5 rounded-2xl border text-center text-xs font-semibold ${
                      done
                        ? "bg-[#CEDA92]/60 border-[#A4B14A] text-[#4A5529]"
                        : "bg-[#FFFDF8] border-[#FFC6CB]/60 text-[#783C48]/50"
                    }`}
                  >
                    <div className="flex justify-center mb-1">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-[#4A5529]" />
                      ) : (
                        <Clock className="w-4 h-4 opacity-40" />
                      )}
                    </div>
                    {st.label}
                  </div>
                );
              })}
            </div>
          )}

          {/* Items */}
          <div className="space-y-2 text-sm">
            <h3 className="font-heading-moli font-bold text-[#4A5529] flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4" /> Detail Item
            </h3>
            {order.items?.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-2 bg-[#FAEBCC]/50 px-3.5 py-2.5 rounded-xl"
              >
                <div>
                  <p className="font-bold">
                    {item.quantity}x {item.product_name}
                  </p>
                  {item.toppings?.length > 0 && (
                    <p className="text-xs text-[#783C48]/80">
                      Topping: {item.toppings.map((t) => t.topping_name).join(", ")}
                    </p>
                  )}
                </div>
                <span className="font-bold text-[#F0494D]">{formatRp(item.line_total)}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#FFC6CB]">
            <div className="text-sm">
              Total: <strong className="text-[#F0494D] text-lg">{formatRp(order.total)}</strong>
            </div>
            {order.status === "menunggu_pembayaran" && (
              <Link
                href={`/payment?order=${encodeURIComponent(order.order_number)}`}
                className="btn-glossy-pink px-5 py-2 text-xs"
              >
                Ke Halaman Pembayaran
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <div className="bg-gingham-green min-h-[80vh] py-10 px-4 sm:px-6">
      <Suspense fallback={<div className="text-center py-12">Memuat...</div>}>
        <OrdersContent />
      </Suspense>
    </div>
  );
}
