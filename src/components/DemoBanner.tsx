import React from "react";
import { Info } from "lucide-react";

interface DemoBannerProps {
  detail?: string;
  className?: string;
}

export function DemoBanner({
  detail = "Data berjalan secara lokal untuk keperluan prototype Phase 1–2 dan belum terhubung ke payment gateway atau database produksi.",
  className = "",
}: DemoBannerProps) {
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-2xl border-2 border-[#FFA6AD] bg-[#FFFDF8]/95 px-4 py-3 text-xs sm:text-sm text-[#783C48] shadow-[0_3px_0_rgba(255,198,203,0.75)] ${className}`}
    >
      <Info className="w-4 h-4 sm:w-5 sm:h-5 text-[#F0494D] shrink-0 mt-0.5" />
      <div>
        <strong className="font-heading-moli text-[#F0494D]">
          Mode demo — belum menerima transaksi nyata.
        </strong>{" "}
        <span className="text-[#783C48]/85">{detail}</span>
      </div>
    </div>
  );
}
