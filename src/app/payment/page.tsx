"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, PackageSearch } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import { demoOrderService } from "@/services/mock-adapter";
import type { Order } from "@/types/order";

function formatRp(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

function PaymentContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "";
  const paymentMethod = searchParams.get("method") === "cash" ? "cash" : "qris";

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [payerNote, setPayerNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadOrder = () => {
    if (!orderNumber) {
      setLoading(false);
      return;
    }
    demoOrderService
      .getOrder(orderNumber)
      .then((found) => setOrder(found))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrder();
  }, [orderNumber]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const data = await demoOrderService.submitPaymentConfirmation(
        order.order_number,
        payerNote
      );
      setFeedback(data.message);
      loadOrder();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Gagal mengirim konfirmasi");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-16 text-center text-sm">Memuat informasi pembayaran...</div>;
  }

  if (!order) {
    return (
      <div className="py-16 text-center space-y-4">
        <MoliCompanion expression="confused" bubble="Nomor pesanan tidak ditemukan." bubblePosition="top" />
        <Link href="/products" className="btn-glossy-pink px-6 py-2.5 text-sm">
          Kembali ke Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <MoliCompanion
          expression="thankful"
          bubble="Thank you, foodie! ♡"
          size="sm"
          bubblePosition="top"
        />
        <h1 className="font-display-moli text-3xl sm:text-4xl text-[#783C48]">
          {paymentMethod === "qris" ? "Scan QRIS untuk Membayar" : "Pembayaran Tunai"}
        </h1>
        <p className="text-sm text-[#783C48]/85">
          Nomor Pesanan:{" "}
          <strong className="font-mono text-[#783C48]">{order.order_number}</strong>
        </p>
      </div>

      <DemoBanner detail="QRIS yang ditampilkan hanya placeholder prototype. Tidak ada pemungutan pembayaran atau verifikasi merchant aktif." />

      <div className="moli-card p-6 sm:p-8 space-y-6 text-center">
        <div>
          <span className="text-xs uppercase font-bold text-[#4A5529]">
            Total yang Harus Dibayar
          </span>
          <p className="font-display-moli text-4xl text-[#F0494D] mt-1">
            {formatRp(order.total)}
          </p>
        </div>

        {paymentMethod === "qris" ? (
          <div className="mx-auto max-w-sm rounded-3xl border-2 border-[#FFC6CB] bg-[#FAEBCC]/60 p-5 space-y-3">
            <h2 className="font-heading-moli font-bold text-lg text-[#783C48]">
              Scan QRIS untuk Membayar
            </h2>
            <p className="text-xs text-[#783C48]/85 leading-snug">
              Pindai kode QRIS di bawah menggunakan aplikasi pembayaran yang mendukung QRIS.
            </p>
            <div className="bg-[#FFFDF8] p-3 rounded-2xl border-2 border-[#CEDA92] inline-block shadow-sm">
              <img
                src="/assets/brand/qris.jpeg"
                alt="Kode QRIS Pembayaran Modelicious"
                className="w-56 sm:w-64 max-w-full h-auto rounded-xl object-contain mx-auto"
              />
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-sm rounded-2xl border-2 border-[#CEDA92] bg-[#FAEBCC]/50 p-4 text-xs sm:text-sm text-[#4A5529]">
            Metode pembayaran yang dipilih: <strong>Tunai (Cash)</strong> saat pengambilan pesanan.
          </div>
        )}

        {/* Status Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAEBCC] border border-[#FFC6CB] text-xs sm:text-sm font-bold text-[#783C48]">
          {order.status === "menunggu_pembayaran" ? (
            <>
              <Clock className="w-4 h-4 text-[#F0494D]" />
              <span>Status: Menunggu Pembayaran</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#4A5529]" />
              <span>Status: {order.status.replace(/_/g, " ").toUpperCase()}</span>
            </>
          )}
        </div>

        {order.status === "menunggu_pembayaran" && (
          <form onSubmit={handleConfirm} className="max-w-md mx-auto space-y-3 text-left pt-2">
            <label htmlFor="payer-note" className="block text-xs font-bold text-[#4A5529]">
              Konfirmasi Sudah Membayar (Nama pengirim / catatan)
            </label>
            <input
              id="payer-note"
              value={payerNote}
              onChange={(e) => setPayerNote(e.target.value)}
              placeholder="Contoh: Sudah transfer QRIS a.n. Budi"
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn-glossy-olive w-full py-3 text-sm"
            >
              {submitting ? "Mengirim..." : "Saya Sudah Bayar (Minta Verifikasi Admin)"}
            </button>
          </form>
        )}

        {feedback && (
          <p className="text-xs font-bold text-[#4A5529] bg-[#CEDA92]/50 px-4 py-2 rounded-xl">
            {feedback}
          </p>
        )}

        <div className="pt-2">
          <Link
            href={`/orders?number=${encodeURIComponent(order.order_number)}`}
            className="btn-cream-pill px-6 py-2.5 text-sm"
          >
            <PackageSearch className="w-4 h-4" />
            <span>Lacak Status Pesanan</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="bg-gingham-pink min-h-[80vh] py-10 px-4 sm:px-6">
      <Suspense fallback={<div className="text-center py-12">Memuat...</div>}>
        <PaymentContent />
      </Suspense>
    </div>
  );
}
