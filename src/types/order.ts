import type { Payment } from "./payment";

export type OrderStatus =
  | "menunggu_pembayaran"
  | "menunggu_verifikasi"
  | "dikonfirmasi"
  | "diproses"
  | "siap_diambil"
  | "selesai"
  | "dibatalkan";

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  unit_price: number;
  quantity: number;
  line_total: number;
  notes: string;
  toppings: { topping_id: number; topping_name: string; topping_price: number }[];
}

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_whatsapp: string;
  pickup_option: "booth_pickup" | "pre_order";
  notes: string;
  subtotal: number;
  discount_amount: number;
  total: number;
  voucher_code: string | null;
  status: OrderStatus;
  created_at: string;
  items?: OrderItem[];
  payment?: Payment | null;
}
