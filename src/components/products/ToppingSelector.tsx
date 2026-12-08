"use client";

import React from "react";
import { Check } from "lucide-react";
import type { Topping } from "@/types/product";
import { formatRupiah } from "@/lib/currency";

interface ToppingSelectorProps {
  toppings: Topping[];
  selectedIds: number[];
  disabled?: boolean;
  onToggle: (id: number) => void;
}

export function ToppingSelector({
  toppings,
  selectedIds,
  disabled = false,
  onToggle,
}: ToppingSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="font-heading-moli font-bold text-base text-[#4A5529]">
        Pilih Topping Tambahan (per porsi):
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {toppings.map((t) => {
          const selected = selectedIds.includes(t.id);
          const tOut = !t.is_available || t.stock <= 0;
          return (
            <button
              key={t.id}
              type="button"
              disabled={tOut || disabled}
              onClick={() => onToggle(t.id)}
              className={`relative flex flex-col items-center text-center p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                selected
                  ? "bg-[#FFC6CB]/45 border-[#F0494D] shadow-[0_4px_0_#FFA6AD]"
                  : "bg-[#FFFDF8] border-[#CEDA92] hover:border-[#A4B14A]"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {selected && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#F0494D] text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
              <img
                src={t.image_url}
                alt={t.name}
                className="w-14 h-14 object-contain mb-2"
              />
              <span className="font-heading-moli font-bold text-sm text-[#783C48]">
                {t.name}
              </span>
              <span className="text-xs font-bold text-[#4A5529]">
                +{formatRupiah(t.price)}
              </span>
              {tOut && (
                <span className="text-[11px] text-[#F0494D] font-bold mt-1">
                  Habis
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
