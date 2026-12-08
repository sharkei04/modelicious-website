"use client";

import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { ProductShowcase } from "@/components/products/ProductShowcase";
import { demoProductService } from "@/services/mock-adapter";
import type { Product, Topping } from "@/types/product";

export default function ProductsPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [toppings, setToppings] = useState<Topping[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    demoProductService
      .getCatalog()
      .then((data) => {
        if (data.products && data.products.length > 0) {
          setProduct(data.products[0]);
        }
        setToppings(data.toppings || []);
      })
      .catch(() => setError("Gagal memuat menu. Silakan muat ulang halaman."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-4">
        <MoliCompanion
          expression="curious"
          bubble="Sebentar ya, Moli lagi siapkan menu..."
          size="md"
          bubblePosition="top"
        />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <MoliCompanion
          expression="sad"
          bubble={error || "Menu belum tersedia."}
          size="md"
          bubblePosition="top"
        />
      </div>
    );
  }

  const isSoldOut = !product.is_available || product.stock <= 0;

  return (
    <div className="bg-gingham-pink min-h-[80vh] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CEDA92] text-[#4A5529] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Signature Showcase
            </span>
            <h1 className="font-display-moli text-3xl sm:text-5xl text-[#783C48]">
              Made with Love, Served with Joy!
            </h1>
            <p className="text-sm sm:text-base text-[#4A5529] font-semibold mt-1">
              Discover the delicious taste of Palembang.
            </p>
          </div>
          <MoliCompanion
            expression={isSoldOut ? "sad" : "excited"}
            bubble={
              isSoldOut
                ? "Maaf, stoknya habis hari ini."
                : "Yuk, cobain menu favoritku!"
            }
            size="sm"
          />
        </div>

        <ProductShowcase product={product} toppings={toppings} />
      </div>
    </div>
  );
}
