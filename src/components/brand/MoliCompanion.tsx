"use client";

import React from "react";
import { SpeechBubble } from "./SpeechBubble";

export type MoliExpression =
  | "original"
  | "happy"
  | "excited"
  | "curious"
  | "loving"
  | "lucky"
  | "celebrating"
  | "confused"
  | "sad"
  | "thankful"
  | "waving";

const EXPRESSION_MAP: Record<MoliExpression, string> = {
  original: "/assets/brand/moli-original-transparent.png",
  happy: "/assets/brand/moli-happy.png",
  excited: "/assets/brand/moli-excited.png",
  curious: "/assets/brand/moli-curious.png",
  loving: "/assets/brand/moli-loving.png",
  lucky: "/assets/brand/moli-lucky.png",
  celebrating: "/assets/brand/moli-celebrating.png",
  confused: "/assets/brand/moli-confused.png",
  sad: "/assets/brand/moli-sad.png",
  thankful: "/assets/brand/moli-thankful.png",
  waving: "/assets/brand/moli-waving.png",
};

interface MoliCompanionProps {
  expression?: MoliExpression;
  bubble?: string;
  size?: "sm" | "md" | "lg";
  bubblePosition?: "top" | "right";
  className?: string;
  animate?: boolean;
}

export function MoliCompanion({
  expression = "happy",
  bubble,
  size = "md",
  bubblePosition = "right",
  className = "",
  animate = true,
}: MoliCompanionProps) {
  const sizeClasses = {
    sm: "w-20 sm:w-24",
    md: "w-32 sm:w-40",
    lg: "w-44 sm:w-56",
  };

  return (
    <div
      className={`inline-flex items-center gap-3 ${
        bubblePosition === "top" ? "flex-col-reverse text-center" : "flex-row"
      } ${className}`}
    >
      <div className={`relative shrink-0 ${animate ? "animate-moli-float" : ""}`}>
        <img
          src={EXPRESSION_MAP[expression]}
          alt={`Maskot Moli (${expression})`}
          className={`${sizeClasses[size]} h-auto object-contain drop-shadow-[0_8px_12px_rgba(240,73,77,0.22)] select-none`}
        />
      </div>
      {bubble && <SpeechBubble text={bubble} />}
    </div>
  );
}
