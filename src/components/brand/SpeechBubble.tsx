import React from "react";

interface SpeechBubbleProps {
  text: string;
  className?: string;
}

export function SpeechBubble({ text, className = "" }: SpeechBubbleProps) {
  return (
    <div
      className={`relative bg-[#FFFDF8] border-2 border-[#FFA6AD] text-[#783C48] px-4 py-2.5 rounded-2xl shadow-[0_4px_0_rgba(255,198,203,0.9)] font-heading-moli font-semibold text-sm sm:text-base max-w-[240px] ${className}`}
    >
      {text}
    </div>
  );
}
