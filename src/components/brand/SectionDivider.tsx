import React from "react";

interface SectionDividerProps {
  variant?: "wave" | "scallop";
  bgClass?: string;
}

export function SectionDivider({
  variant = "wave",
  bgClass = "bg-[#FAEBCC]",
}: SectionDividerProps) {
  const src =
    variant === "scallop"
      ? "/assets/decorations/scallop-divider.svg"
      : "/assets/decorations/wave-divider.svg";

  return (
    <div className={`w-full overflow-hidden leading-none ${bgClass} -mt-4`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="w-full h-8 sm:h-12 object-cover"
      />
    </div>
  );
}
