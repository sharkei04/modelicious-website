"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Ticket, CheckCircle2, ArrowRight, QrCode, Banknote } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import { demoOrderService, demoSpinService } from "@/services/mock-adapter";

function formatRp(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart, addRecentOrder } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerWhatsapp, setCustomerWhatsapp] = useState("");
  const [pickupOption, setPickupOption] = useState<"booth_pickup" | "pre_order">(
    "booth_pickup"
  );
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "cash">("qris");
  const [notes, setNotes] = useState("");

  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState<{
    code: string;
    label: string;
    discountAmount: number;
  } | null>(null);
  const [voucherMsg, setVoucherMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const discount = appliedVoucher?.discountAmount || 0;
  const total = Math.max(0, subtotal - discount);

  const handleValidateVoucher = async () => {
    if (!voucherInput.trim()) return;
    setVoucherMsg(null);
    try {
      await demoSpinService.validateVoucher(voucherInput, subtotal);
    } catch (err) {
      setAppliedVoucher(null);
      setVoucherMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Voucher tidak valid",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const data = await demoOrderService.createOrder({
        customerName,
        customerWhatsapp,
        pickupOption,
        notes,
        voucherCode: appliedVoucher?.code || null,
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          toppingIds: i.toppingIds,
          notes: i.notes,
        })),
      });

      addRecentOrder(data.order_number);
      clearCart();
      router.push(
        `/payment?order=${encodeURIComponent(data.order_number)}&method=${paymentMethod}`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal membuat pesanan demo");
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-gingham-pink min-h-[75vh] py-14 px-4 text-center space-y-5">
        <MoliCompanion
          expression="confused"
          bubble="Keranjangmu masih kosong untuk checkout!"
          size="md"
          bubblePosition="top"
        />
        <div>
          <Link href="/products" className="btn-glossy-pink px-6 py-3 text-base">
            Pilih Menu Dulu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gingham-pink min-h-[80vh] py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="font-display-moli text-3xl sm:text-5xl text-[#F0494D]">
            Checkout
          </h1>
          <p className="text-sm text-[#783C48]/80 mt-1">
            Prototype guest checkout cepat tanpa wajib daftar akun.
          </p>
        </div>

        <DemoBanner detail="Checkout ini berjalan dalam mode prototype lokal dan belum memproses pembayaran atau pesanan produksi." />

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 moli-card p-6 sm:p-8 space-y-5">
            <h2 className="font-heading-moli font-bold text-xl text-[#783C48]">
              Data Pemesan
            </h2>

            <div className="space-y-1">
              <label htmlFor="co-name" className="block text-xs font-bold text-[#4A5529]">
                Nama Lengkap *
              </label>
              <input
                id="co-name"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama penerima pesanan"
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="co-wa" className="block text-xs font-bold text-[#4A5529]">
                Nomor WhatsApp Aktif *
              </label>
              <input
                id="co-wa"
                required
                value={customerWhatsapp}
                onChange={(e) => setCustomerWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-[#4A5529]">
                Opsi Pengambilan
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPickupOption("booth_pickup")}
                  className={`p-3 rounded-2xl border-2 text-left text-sm cursor-pointer ${
                    pickupOption === "booth_pickup"
                      ? "bg-[#FFC6CB]/45 border-[#F0494D] font-bold"
                      : "bg-[#FFFDF8] border-[#CEDA92]"
                  }`}
                >
                  Ambil di Booth Bazar
                </button>
                <button
                  type="button"
                  onClick={() => setPickupOption("pre_order")}
                  className={`p-3 rounded-2xl border-2 text-left text-sm cursor-pointer ${
                    pickupOption === "pre_order"
                      ? "bg-[#FFC6CB]/45 border-[#F0494D] font-bold"
                      : "bg-[#FFFDF8] border-[#CEDA92]"
                  }`}
                >
                  Pre-Order / Ambil Nanti
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-[#4A5529]">
                Metode Pembayaran
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("qris")}
                  className={`p-3 rounded-2xl border-2 text-left text-sm flex items-center gap-2 cursor-pointer ${
                    paymentMethod === "qris"
                      ? "bg-[#FFC6CB]/45 border-[#F0494D] font-bold text-[#783C48]"
                      : "bg-[#FFFDF8] border-[#CEDA92] text-[#783C48]"
                  }`}
                >
                  <QrCode className="w-4 h-4 shrink-0" />
                  <span>QRIS</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cash")}
                  className={`p-3 rounded-2xl border-2 text-left text-sm flex items-center gap-2 cursor-pointer ${
                    paymentMethod === "cash"
                      ? "bg-[#FFC6CB]/45 border-[#F0494D] font-bold text-[#783C48]"
                      : "bg-[#FFFDF8] border-[#CEDA92] text-[#783C48]"
                  }`}
                >
                  <Banknote className="w-4 h-4 shrink-0" />
                  <span>Tunai (Cash)</span>
                </button>
              </div>
            </div>

            {paymentMethod === "qris" ? (
              <div className="rounded-3xl border-2 border-[#FFC6CB] bg-[#FAEBCC]/60 p-5 text-center space-y-3">
                <h3 className="font-heading-moli font-bold text-lg text-[#783C48]">
                  Scan QRIS untuk Membayar
                </h3>
                <p className="text-xs text-[#783C48]/85 max-w-sm mx-auto">
                  Pindai kode QRIS berikut menggunakan aplikasi e-wallet atau mobile banking
                  yang mendukung QRIS.
                </p>
                <div className="bg-[#FFFDF8] p-3 rounded-2xl border-2 border-[#CEDA92] inline-block shadow-sm">
                  <img
                    src="/assets/brand/qris.jpeg"
                    alt="Kode QRIS Pembayaran Modelicious"
                    className="w-52 sm:w-64 max-w-full h-auto rounded-xl object-contain mx-auto"
                  />
                </div>
                <div className="pt-1">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#4A5529] block">
                    Nominal Pembayaran
                  </span>
                  <span className="font-heading-moli font-bold text-2xl text-[#783C48]">
                    {formatRp(total)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] p-4 text-xs sm:text-sm text-[#4A5529]">
                Pembayaran tunai dilakukan secara langsung saat pengambilan pesanan di booth.
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="co-notes" className="block text-xs font-bold text-[#4A5529]">
                Catatan Tambahan (Opsional)
              </label>
              <textarea
                id="co-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Jam pengambilan atau catatan khusus"
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
              />
            </div>
          </div>

          {/* Right: Voucher & Order Summary */}
          <div className="lg:col-span-5 moli-card p-6 space-y-5">
            <h2 className="font-heading-moli font-bold text-xl text-[#783C48]">
              Ringkasan Pesanan
            </h2>

            <div className="space-y-2.5 text-sm divide-y divide-[#FFC6CB]/50">
              {items.map((item) => {
                const topSum = item.toppings.reduce((s, t) => s + t.price, 0);
                const line = item.quantity * (item.basePrice + topSum);
                return (
                  <div key={item.id} className="pt-2 flex justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#783C48]">
                        {item.quantity}x {item.productName}
                      </p>
                      {item.toppings.length > 0 && (
                        <p className="text-xs text-[#783C48]/75">
                          + {item.toppings.map((t) => t.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-[#F0494D] shrink-0">
                      {formatRp(line)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Voucher */}
            <div className="space-y-2 pt-2 border-t border-[#FFC6CB]">
              <label htmlFor="co-voucher" className="block text-xs font-bold text-[#4A5529]">
                Kode Voucher Spin Wheel (Opsional)
              </label>
              <div className="flex gap-2">
                <input
                  id="co-voucher"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="MOLI-XXXXXX"
                  className="flex-1 px-3 py-2 rounded-xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-xs font-mono uppercase"
                />
                <button
                  type="button"
                  onClick={handleValidateVoucher}
                  className="btn-cream-pill px-4 py-2 text-xs"
                >
                  <Ticket className="w-3.5 h-3.5" /> Pakai
                </button>
              </div>
              {voucherMsg && (
                <p
                  className={`text-xs font-semibold flex items-center gap-1 ${
                    voucherMsg.type === "ok" ? "text-[#4A5529]" : "text-[#B92F33]"
                  }`}
                >
                  {voucherMsg.type === "ok" && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {voucherMsg.text}
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 pt-2 border-t border-[#FFC6CB] text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatRp(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#4A5529] font-semibold">
                  <span>Diskon Voucher</span>
                  <span>-{formatRp(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold text-[#F0494D] pt-1">
                <span>Total Bayar</span>
                <span>{formatRp(total)}</span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-[#FFC6CB]/70 text-[#B92F33] text-xs font-bold">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-glossy-pink w-full py-3.5 text-base"
            >
              <span>{submitting ? "Memproses Pesanan..." : "Buat Pesanan & Bayar"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
