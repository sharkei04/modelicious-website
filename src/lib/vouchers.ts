import type { Voucher } from "@/lib/types";

export function calculateVoucherDiscount(voucher: Voucher, subtotal: number): number {
  if (subtotal <= 0) return 0;
  if (voucher.reward_type === "percent") {
    return Math.min(subtotal, Math.round((subtotal * voucher.reward_value) / 100));
  }
  if (
    voucher.reward_type === "fixed" ||
    voucher.reward_type === "free_topping" ||
    voucher.reward_type === "free_item"
  ) {
    return Math.min(subtotal, voucher.reward_value);
  }
  return 0;
}
