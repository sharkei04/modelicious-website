import React from "react";
import { Badge } from "./Badge";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "pink" | "olive";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "pink",
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto space-y-2" : "space-y-2"}>
      {eyebrow && (
        <Badge tone={tone === "olive" ? "olive" : "pink"} className="uppercase">
          {eyebrow}
        </Badge>
      )}
      <h2
        className={`font-display-moli text-3xl sm:text-4xl ${
          tone === "olive" ? "text-[#4A5529]" : "text-[#F0494D]"
        }`}
      >
        {title}
      </h2>
      {subtitle && <p className="text-sm text-[#783C48]/85">{subtitle}</p>}
    </div>
  );
}
