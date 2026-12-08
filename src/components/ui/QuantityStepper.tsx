"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  size?: "sm" | "md";
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  size = "md",
}: QuantityStepperProps) {
  const btnSize = size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const textSize = size === "sm" ? "text-sm min-w-[1.5rem]" : "text-lg min-w-[2rem]";

  return (
    <div className="inline-flex items-center gap-2.5 bg-[#FAEBCC]/80 px-3 py-1 rounded-full border-2 border-[#CEDA92]">
      <button
        type="button"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Kurangi jumlah"
        className={`${btnSize} rounded-full bg-[#FFFDF8] border border-[#A4B14A] flex items-center justify-center text-[#4A5529] font-bold hover:bg-[#CEDA92]/40 disabled:opacity-40 cursor-pointer`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className={`${textSize} text-center font-heading-moli font-bold text-[#783C48]`}>
        {value}
      </span>
      <button
        type="button"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Tambah jumlah"
        className={`${btnSize} rounded-full bg-[#FFFDF8] border border-[#A4B14A] flex items-center justify-center text-[#4A5529] font-bold hover:bg-[#CEDA92]/40 disabled:opacity-40 cursor-pointer`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
