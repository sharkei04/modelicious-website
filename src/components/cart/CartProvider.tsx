"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { CartItem } from "@/types/cart";
import { calculateCartSubtotal } from "@/lib/pricing";
import {
  readLocalJson,
  writeLocalJson,
  readLocalString,
  writeLocalString,
} from "@/lib/storage";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  visitorId: string;
  recentOrders: string[];
  addItem: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  addRecentOrder: (orderNumber: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_KEY = "modelicious_cart_v1";
const VISITOR_KEY = "modelicious_visitor_id_v1";
const ORDERS_KEY = "modelicious_recent_orders_v1";

function generateVisitorId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return "moli-" + crypto.randomUUID();
  }
  return "moli-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [visitorId, setVisitorId] = useState<string>("");
  const [recentOrders, setRecentOrders] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedCart = readLocalJson<CartItem[]>(CART_KEY, []);
    setItems(Array.isArray(savedCart) ? savedCart : []);

    let vid = readLocalString(VISITOR_KEY);
    if (!vid) {
      vid = generateVisitorId();
      writeLocalString(VISITOR_KEY, vid);
    }
    setVisitorId(vid);

    const savedOrders = readLocalJson<string[]>(ORDERS_KEY, []);
    setRecentOrders(Array.isArray(savedOrders) ? savedOrders : []);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeLocalJson(CART_KEY, items);
  }, [items, hydrated]);

  const addItem = useCallback((newItem: Omit<CartItem, "id">) => {
    const sortedToppings = [...newItem.toppingIds].sort((a, b) => a - b).join(",");
    const key = `${newItem.productId}::${sortedToppings}::${newItem.notes.trim()}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.id === key);
      if (existing) {
        return prev.map((i) =>
          i.id === key ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, { ...newItem, id: key }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const addRecentOrder = useCallback((orderNumber: string) => {
    setRecentOrders((prev) => {
      const next = [orderNumber, ...prev.filter((o) => o !== orderNumber)].slice(0, 10);
      writeLocalJson(ORDERS_KEY, next);
      return next;
    });
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = calculateCartSubtotal(items);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        visitorId,
        recentOrders,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        addRecentOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
