import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "pink" | "olive" | "cream";
  className?: string;
}

const TONE_CLASSES = {
  pink: "bg-[#FFC6CB]/70 text-[#783C48] border-[#FFA6AD]",
  olive: "bg-[#CEDA92] text-[#4A5529] border-[#A4B14A]",
  cream: "bg-[#FAEBCC] text-[#783C48] border-[#FFC6CB]",
};

export function Badge({ children, tone = "pink", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-xs font-heading-moli font-bold tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
