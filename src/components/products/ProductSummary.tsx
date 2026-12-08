import React from "react";
import { formatRupiah } from "@/lib/currency";

interface ProductSummaryProps {
  quantity: number;
  basePrice: number;
  toppingPerPortion: number;
  grandTotal: number;
}

export function ProductSummary({
  quantity,
  basePrice,
  toppingPerPortion,
  grandTotal,
}: ProductSummaryProps) {
  return (
    <div
      aria-live="polite"
      className="bg-[#FAEBCC] rounded-2xl p-4 border-2 border-[#FFC6CB] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
    >
      <div className="text-xs sm:text-sm text-[#783C48]">
        <span>
          {quantity} × ({formatRupiah(basePrice)}
          {toppingPerPortion > 0 ? ` + ${formatRupiah(toppingPerPortion)} topping` : ""})
        </span>
      </div>
      <div className="text-right">
        <span className="text-xs uppercase tracking-wider font-bold text-[#4A5529] block">
          Total Harga
        </span>
        <span className="font-heading-moli font-bold text-2xl text-[#F0494D]">
          {formatRupiah(grandTotal)}
        </span>
      </div>
    </div>
  );
}
