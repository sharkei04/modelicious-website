"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Check, BookOpen, AlertCircle } from "lucide-react";
import type { Product, Topping } from "@/types/product";
import { formatRupiah } from "@/lib/currency";
import { calculateLineTotal, calculateUnitTotal } from "@/lib/pricing";
import { useCart } from "@/components/cart/CartProvider";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { ToppingSelector } from "./ToppingSelector";
import { ProductSummary } from "./ProductSummary";

interface ProductShowcaseProps {
  product: Product;
  toppings: Topping[];
}

export function ProductShowcase({ product, toppings }: ProductShowcaseProps) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedToppingIds, setSelectedToppingIds] = useState<number[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const toggleTopping = (id: number) => {
    setSelectedToppingIds((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const selectedToppings = toppings.filter((t) => selectedToppingIds.includes(t.id));
  const toppingPrices = selectedToppings.map((t) => t.price);
  const toppingPerPortion = calculateUnitTotal(0, toppingPrices);
  const grandTotal = calculateLineTotal(quantity, product.price, toppingPrices);
  const isSoldOut = !product.is_available || product.stock <= 0;

  const handleAddToCart = (redirectCheckout = false) => {
    if (isSoldOut) return;
    addItem({
      productId: product.id,
      productName: product.name,
      basePrice: product.price,
      quantity,
      toppingIds: selectedToppings.map((t) => t.id),
      toppings: selectedToppings.map((t) => ({ id: t.id, name: t.name, price: t.price })),
      notes,
      imageUrl: product.image_url,
    });
    if (redirectCheckout) {
      router.push("/checkout");
    } else {
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 2200);
    }
  };

  return (
    <div className="moli-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 space-y-5">
        <div className="relative bg-[#FAEBCC]/60 rounded-3xl p-6 border-2 border-[#FFC6CB] flex flex-col items-center">
          <span className="self-end px-3 py-1 rounded-full bg-[#FFFDF8] border border-[#FFA6AD] text-[11px] font-bold text-[#783C48]">
            {isSoldOut ? "Stok Habis (Mode Demo)" : "Tersedia • Harga Demo"}
          </span>
          <img
            src={product.image_url}
            alt={product.name}
            className="w-64 sm:w-72 h-auto object-contain my-4 drop-shadow-[0_12px_18px_rgba(120,60,72,0.16)]"
          />
          <p className="text-xs text-[#783C48]/75 text-center font-medium">
            Ilustrasi produk sementara (bukan foto makanan asli)
          </p>
        </div>

        <div className="bg-[#FFFDF8] rounded-2xl p-4 border-2 border-[#CEDA92] space-y-2 text-sm">
          <h3 className="font-heading-moli font-bold text-[#4A5529] flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4" /> Informasi Komposisi &amp; Alergen
          </h3>
          <p className="text-xs text-[#783C48]/85 leading-relaxed">
            <strong>Komposisi sesuai e-book:</strong> Adonan model ikan tenggiri isi tahu
            putih, kuah merah udang (udang segar, cabai, bawang, ebi), dan pelengkap
            (bawang goreng, daun bawang, seledri, jeruk kunci, sambal).
          </p>
          <p className="text-xs text-[#783C48] font-medium">
            <strong>Alergen:</strong> {product.allergens}
          </p>
          <p className="text-[11px] text-[#783C48]/75">
            Catatan: Topping tambahan tidak otomatis berarti bahan tersebut tidak ada pada
            resep dasar. Harga di atas merupakan harga demo dari e-book HTML.
          </p>
          <Link
            href="/ebook#bahan"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#4A5529] underline underline-offset-2 pt-1"
          >
            <BookOpen className="w-3.5 h-3.5" /> Lihat rincian bahan lengkap di E-Book
          </Link>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div>
          <h2 className="font-heading-moli font-bold text-2xl sm:text-3xl text-[#783C48]">
            {product.name}
          </h2>
          <p className="text-2xl font-bold text-[#F0494D] mt-1">
            {formatRupiah(product.price)}{" "}
            <span className="text-sm font-normal text-[#783C48]/75">/ porsi</span>
          </p>
          <p className="text-sm sm:text-base text-[#783C48]/85 mt-3 leading-relaxed">
            {product.description}
          </p>
        </div>

        <ToppingSelector
          toppings={toppings}
          selectedIds={selectedToppingIds}
          disabled={isSoldOut}
          onToggle={toggleTopping}
        />

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-5 space-y-1.5">
            <label className="block font-heading-moli font-bold text-sm text-[#4A5529]">
              Jumlah Porsi <span className="text-[11px] font-normal">(maks. 20)</span>
            </label>
            <QuantityStepper
              value={quantity}
              min={1}
              max={20}
              onChange={setQuantity}
            />
          </div>

          <div className="sm:col-span-7 space-y-1.5">
            <label
              htmlFor="order-notes"
              className="block font-heading-moli font-bold text-sm text-[#4A5529]"
            >
              Catatan Pesanan (Opsional)
            </label>
            <input
              id="order-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: kuah dipisah, sambal sedang..."
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFDF8] border-2 border-[#CEDA92] text-sm text-[#783C48] focus:outline-none focus:border-[#F0494D]"
            />
          </div>
        </div>

        <ProductSummary
          quantity={quantity}
          basePrice={product.price}
          toppingPerPortion={toppingPerPortion}
          grandTotal={grandTotal}
        />

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            disabled={isSoldOut}
            onClick={() => handleAddToCart(false)}
            className="btn-glossy-olive px-6 py-3.5 text-base flex-1 sm:flex-none"
          >
            {addedFeedback ? (
              <>
                <Check className="w-5 h-5" />
                <span>Masuk Keranjang!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={isSoldOut}
            onClick={() => handleAddToCart(true)}
            className="btn-glossy-pink px-7 py-3.5 text-base flex-1 sm:flex-none"
          >
            <span>Buy Now</span>
          </button>

          <Link href="/ebook" className="btn-cream-pill px-5 py-3.5 text-sm">
            <BookOpen className="w-4 h-4 text-[#F0494D]" />
            <span>View E-Book</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
