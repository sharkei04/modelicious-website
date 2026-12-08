"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check, SlidersHorizontal } from "lucide-react";
import type { Product, Topping } from "@/types/product";
import { formatRupiah } from "@/lib/currency";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCart } from "@/components/cart/CartProvider";

interface SignatureSectionProps {
  product: Product;
  toppings: Topping[];
}

export function SignatureSection({ product, toppings }: SignatureSectionProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleDefaultAdd = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      basePrice: product.price,
      quantity: 1,
      toppingIds: [],
      toppings: [],
      notes: "",
      imageUrl: product.image_url,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="signature-menu" className="py-16 px-4 sm:px-6 bg-gingham-green relative">
      <div className="max-w-5xl mx-auto space-y-10">
        <SectionHeading
          eyebrow="Our Signature Menu"
          title="Menu Andalan Modelicious"
          tone="olive"
        />

        <div className="moli-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-56 sm:w-64 h-auto object-contain"
            />
            <span className="mt-2 text-xs text-[#783C48]/75 font-medium">
              Ilustrasi produk sementara
            </span>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading-moli font-bold text-2xl text-[#783C48]">
                {product.name}
              </h3>
              <span className="px-4 py-1 rounded-full bg-[#FFC6CB]/70 text-[#783C48] font-heading-moli font-bold text-lg">
                {formatRupiah(product.price)}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#783C48]/90 leading-relaxed">
              {product.description}
            </p>

            <div className="bg-[#FAEBCC]/70 rounded-2xl p-4 border border-[#FFC6CB]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A5529] mb-2">
                Pilihan Topping Tambahan:
              </p>
              <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
                {toppings.map((t) => (
                  <span
                    key={t.id}
                    className="px-3 py-1 rounded-full bg-[#FFFDF8] border border-[#CEDA92] font-medium"
                  >
                    {t.name} (+{formatRupiah(t.price)})
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleDefaultAdd}
                className="btn-glossy-pink px-6 py-3 text-sm sm:text-base"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Masuk Keranjang!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
              <Link href="/products" className="btn-glossy-olive px-5 py-3 text-sm sm:text-base">
                <SlidersHorizontal className="w-4 h-4" />
                <span>Customize / Our Products</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
