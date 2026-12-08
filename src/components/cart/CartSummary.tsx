import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatRupiah } from "@/lib/currency";

interface CartSummaryProps {
  subtotal: number;
}

export function CartSummary({ subtotal }: CartSummaryProps) {
  return (
    <div className="moli-card p-6 space-y-4">
      <h2 className="font-heading-moli font-bold text-xl text-[#783C48]">
        Ringkasan Belanja
      </h2>
      <div className="flex justify-between text-sm">
        <span>Subtotal</span>
        <span className="font-bold text-[#F0494D] text-lg">
          {formatRupiah(subtotal)}
        </span>
      </div>
      <p className="text-xs text-[#783C48]/75">
        Punya voucher Spin Wheel? Kamu bisa memasukkannya di halaman Checkout.
      </p>
      <Link href="/checkout" className="btn-glossy-pink w-full py-3 text-base">
        <span>Lanjut Checkout</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
      <Link href="/products" className="btn-cream-pill w-full py-2.5 text-sm">
        Tambah Menu Lain
      </Link>
    </div>
  );
}
