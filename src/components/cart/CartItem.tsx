"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/types/cart";
import { formatRupiah } from "@/lib/currency";
import { calculateLineTotal } from "@/lib/pricing";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const lineTotal = calculateLineTotal(
    item.quantity,
    item.basePrice,
    item.toppings.map((t) => t.price)
  );

  return (
    <div className="moli-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <img
          src={item.imageUrl}
          alt={item.productName}
          className="w-20 h-20 object-contain rounded-2xl bg-[#FAEBCC]/70 p-2 border border-[#FFC6CB]"
        />
        <div className="space-y-1">
          <h2 className="font-heading-moli font-bold text-lg text-[#783C48]">
            {item.productName}
          </h2>
          <p className="text-xs text-[#4A5529] font-semibold">
            {formatRupiah(item.basePrice)} / porsi
          </p>
          {item.toppings.length > 0 && (
            <p className="text-xs text-[#783C48]/80">
              Topping:{" "}
              {item.toppings
                .map((t) => `${t.name} (+${formatRupiah(t.price)})`)
                .join(", ")}
            </p>
          )}
          {item.notes && (
            <p className="text-xs italic text-[#783C48]/70">Catatan: {item.notes}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between w-full sm:w-auto gap-4">
        <QuantityStepper
          value={item.quantity}
          min={0}
          size="sm"
          onChange={(next) => onUpdateQuantity(item.id, next)}
        />

        <div className="text-right">
          <p className="font-heading-moli font-bold text-base text-[#F0494D]">
            {formatRupiah(lineTotal)}
          </p>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="inline-flex items-center gap-1 text-xs text-[#783C48]/65 hover:text-[#B92F33] mt-0.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
