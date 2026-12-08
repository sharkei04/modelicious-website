import type { CartItem } from "@/types/cart";

export function calculateUnitTotal(basePrice: number, toppingPrices: number[]): number {
  const toppingSum = toppingPrices.reduce((sum, p) => sum + Math.round(p), 0);
  return Math.round(basePrice) + toppingSum;
}

export function calculateLineTotal(
  quantity: number,
  basePrice: number,
  toppingPrices: number[]
): number {
  const safeQty = Math.max(0, Math.floor(quantity));
  return safeQty * calculateUnitTotal(basePrice, toppingPrices);
}

export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    const toppingPrices = item.toppings.map((t) => t.price);
    return sum + calculateLineTotal(item.quantity, item.basePrice, toppingPrices);
  }, 0);
}
