import React from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/types/product";
import { formatRupiah } from "@/lib/currency";
import { DecorativeScene } from "@/components/brand/DecorativeScene";

interface HeroSectionProps {
  product: Product;
}

export function HeroSection({ product }: HeroSectionProps) {
  return (
    <section className="relative bg-gingham-pink pt-6 pb-16 sm:pt-10 sm:pb-24 px-4 sm:px-6 overflow-hidden">
      <DecorativeScene variant="pink" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10">
        {/* Mobile 1 / Desktop Left Top: Headline & Subheadline */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-4 order-1">
          <div
            data-hero-badge
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF8] border-2 border-[#CEDA92] text-[#4A5529] text-xs sm:text-sm font-heading-moli font-bold shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#A4B14A]" />
            <span>Kuliner Khas Palembang • Dunia Kecil Moli</span>
          </div>

          <h1
            data-hero-title
            className="font-display-moli text-4xl sm:text-5xl lg:text-6xl text-[#783C48] leading-[1.1]"
          >
            Raso Maknyus, <br className="hidden sm:inline" />
            <span className="text-[#4A5529]">Nagih Terus!</span>
          </h1>

          <p
            data-hero-sub
            className="text-base sm:text-lg text-[#783C48]/90 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Nikmati Model Kuah Merah khas Palembang dengan pengalaman baru bersama Moli.
          </p>

          {/* Desktop CTAs */}
          <div data-hero-cta className="hidden lg:flex flex-wrap items-center gap-3 pt-2">
            <Link href="/products" className="btn-glossy-pink px-7 py-3.5 text-base">
              <ShoppingBag className="w-5 h-5" />
              <span>Order Now</span>
            </Link>
            <a href="#signature-menu" className="btn-glossy-olive px-7 py-3.5 text-base">
              <span>Explore Our Menu</span>
            </a>
          </div>
        </div>

        {/* Mobile 2 / Desktop Right: Large Product Illustration + Moli Original */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center order-2 py-2">
          {/* Organic pastel backdrop */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FFFDF8]/80 border-4 border-[#FFC6CB] shadow-[0_14px_32px_rgba(120,60,72,0.12)]" />

          <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-4 max-w-lg w-full px-2">
            <div data-hero-bowl className="flex flex-col items-center">
              <img
                src={product.image_url}
                alt="Model Ikan Kuah Merah Modelicious"
                className="w-56 sm:w-80 h-auto object-contain object-center drop-shadow-[0_14px_20px_rgba(120,60,72,0.18)]"
              />
              <span className="mt-1 px-3.5 py-0.5 rounded-full bg-[#FFFDF8]/95 border border-[#FFC6CB] text-[11px] font-semibold text-[#783C48]">
                {product.name} • {formatRupiah(product.price)}
              </span>
            </div>

            <img
              data-hero-moli
              src="/assets/brand/moli-original-transparent.png"
              alt="Moli, maskot ikan belida pink Modelicious"
              className="w-28 sm:w-40 h-auto object-contain animate-moli-float drop-shadow-[0_10px_16px_rgba(120,60,72,0.22)] -ml-6 sm:-ml-8"
            />
          </div>
        </div>

        {/* Mobile 3: Easy-to-reach CTAs */}
        <div data-hero-cta className="lg:hidden flex flex-wrap items-center justify-center gap-3 order-3 pt-1">
          <Link href="/products" className="btn-glossy-pink px-6 py-3 text-base">
            <ShoppingBag className="w-5 h-5" />
            <span>Order Now</span>
          </Link>
          <a href="#signature-menu" className="btn-glossy-olive px-6 py-3 text-base">
            <span>Explore Our Menu</span>
          </a>
        </div>
      </div>
    </section>
  );
}
