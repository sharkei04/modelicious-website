"use client";

import React from "react";
import type { Reward } from "@/types/reward";
import { WheelPointer } from "./WheelPointer";

interface WheelProps {
  rewards: Pick<Reward, "id" | "label">[];
  rotation: number;
  spinning: boolean;
  reducedMotion?: boolean;
}

export function Wheel({
  rewards,
  rotation,
  spinning,
  reducedMotion = false,
}: WheelProps) {
  return (
    <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[420px] lg:h-[420px] flex items-center justify-center">
      {/* Soft luminous rim glow */}
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full bg-[#FFA6AD]/35 blur-xl pointer-events-none"
      />

      <WheelPointer />

      <div
        className="relative w-full h-full rounded-full drop-shadow-[0_16px_28px_rgba(120,60,72,0.22)]"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: spinning
            ? reducedMotion
              ? "transform 0.15s ease-out"
              : "transform 4.2s cubic-bezier(0.15, 0.85, 0.25, 1)"
            : "none",
        }}
        role="img"
        aria-label={`Roda keberuntungan Modelicious dengan ${rewards.length || 6} hadiah`}
      >
        <img
          src="/assets/components/spin-wheel-disc.svg"
          alt="Piringan roda keberuntungan Modelicious"
          className="w-full h-full object-contain select-none"
        />
      </div>

      <img
        src="/assets/components/spin-hub.svg"
        alt=""
        aria-hidden="true"
        className="absolute w-16 h-16 sm:w-20 sm:h-20 z-20 pointer-events-none drop-shadow-md"
      />
    </div>
  );
}
