"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { CartItemRow } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyState } from "@/components/ui/EmptyState";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <div className="bg-gingham-pink min-h-[80vh] py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="font-display-moli text-3xl sm:text-5xl text-[#F0494D]">
            Shopping Cart
          </h1>
          <p className="text-sm text-[#783C48]/80 mt-1">
            Periksa pesanan dan topping pilihanmu sebelum lanjut ke Checkout.
          </p>
        </div>

        {items.length === 0 ? (
          <EmptyState
            expression="confused"
            bubble="Keranjangmu masih kosong, nih!"
            action={
              <Link href="/products" className="btn-glossy-pink px-7 py-3 text-base">
                <ShoppingBag className="w-5 h-5" />
                <span>Jelajahi Menu Modelicious</span>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>
            <div className="lg:col-span-4">
              <CartSummary subtotal={subtotal} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
