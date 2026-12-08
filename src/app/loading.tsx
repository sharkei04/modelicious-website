import React from "react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <MoliCompanion
        expression="curious"
        bubble="Sebentar ya, Moli lagi siapkan..."
        size="md"
        bubblePosition="top"
      />
    </div>
  );
}
