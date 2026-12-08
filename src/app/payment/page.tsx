"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { QrCode, CheckCircle2, Clock, PackageSearch } from "lucide-react";
import { MoliCompanion } from "@/components/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import type { Order } from "@/lib/types";

function formatRp(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

function PaymentContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "";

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
    fetch(`/api/orders/${encodeURIComponent(orderNumber)}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.order) setOrder(d.order);
      })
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
      const res = await fetch(
        `/api/orders/${encodeURIComponent(order.order_number)}/confirm-payment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ payerNote }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        setFeedback(data.message);
        loadOrder();
      } else {
        setFeedback(data.error || "Gagal mengirim konfirmasi");
      }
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
        <h1 className="font-display-moli text-3xl sm:text-4xl text-[#F0494D]">
          Pembayaran QRIS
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

        {/* QRIS Placeholder */}
        <div className="mx-auto max-w-[240px] rounded-3xl border-[3px] border-dashed border-[#FFA6AD] bg-[#FFFDF8] p-5 space-y-2">
          <QrCode className="w-28 h-28 mx-auto text-[#783C48]/80" />
          <p className="text-xs font-bold text-[#783C48]">QRIS Placeholder</p>
          <p className="text-[11px] text-[#783C48]/75 leading-snug">
            QRIS merchant resmi sedang dalam proses verifikasi. Pembayaran diverifikasi secara manual oleh Admin.
          </p>
        </div>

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
