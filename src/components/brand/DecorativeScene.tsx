import React from "react";

interface DecorativeSceneProps {
  variant?: "pink" | "olive";
}

export function DecorativeScene({ variant = "pink" }: DecorativeSceneProps) {
  return (
    <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Soft organic pastel cloud/blob shapes */}
      <div
        className={`absolute -top-16 -left-16 w-72 h-72 rounded-full blur-3xl opacity-55 ${
          variant === "pink" ? "bg-[#FFC6CB]" : "bg-[#CEDA92]"
        }`}
      />
      <div
        className={`absolute -bottom-16 -right-16 w-80 h-80 rounded-full blur-3xl opacity-50 ${
          variant === "pink" ? "bg-[#CEDA92]" : "bg-[#FFC6CB]"
        }`}
      />

      {/* Corner & edge floral/sparkle/leaf decorations */}
      <img
        src={
          variant === "pink"
            ? "/assets/decorations/flower-pink.svg"
            : "/assets/decorations/flower-blush.svg"
        }
        alt=""
        className="absolute top-6 left-4 sm:left-10 w-12 sm:w-16 animate-sparkle opacity-90"
      />
      <img
        src={
          variant === "pink"
            ? "/assets/decorations/sparkle-olive.svg"
            : "/assets/decorations/sparkle-pink.svg"
        }
        alt=""
        className="absolute top-16 right-6 sm:right-14 w-8 sm:w-10 animate-sparkle opacity-90"
      />
      <img
        src="/assets/decorations/leaves.svg"
        alt=""
        className="hidden sm:block absolute bottom-8 left-8 w-16 opacity-70"
      />
      <img
        src="/assets/decorations/bubbles.svg"
        alt=""
        className="hidden sm:block absolute bottom-10 right-10 w-14 opacity-70"
      />
      <img
        src="/assets/decorations/flower-cream.svg"
        alt=""
        className="absolute bottom-12 left-1/3 w-9 opacity-75"
      />
    </div>
  );
}
