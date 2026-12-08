import React from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { Flipbook } from "@/components/ebook/Flipbook";

export default function EbookPage() {
  return (
    <div className="bg-gingham-pink min-h-[85vh] py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Reading Room Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap gap-2 mb-2">
              <Link href="/" className="btn-cream-pill px-4 py-1.5 text-xs">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Website</span>
              </Link>
              <Link href="/products" className="btn-glossy-pink px-4 py-1.5 text-xs">
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Return to Products</span>
              </Link>
            </div>
            <h1 className="font-display-moli text-3xl sm:text-5xl text-[#783C48]">
              The Little Story of Moli
            </h1>
            <p className="text-sm sm:text-base text-[#4A5529] font-semibold">
              Every delicious bite has a story.
            </p>
          </div>

          <MoliCompanion
            expression="curious"
            bubble="Penasaran dengan ceritaku?"
            size="sm"
          />
        </div>

        {/* Dominant Flipbook Reading Room */}
        <div className="rounded-3xl bg-[#FFFDF8]/65 border-2 border-[#FFC6CB] p-4 sm:p-8 shadow-inner">
          <Flipbook />
        </div>
      </div>
    </div>
  );
}
