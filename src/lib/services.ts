import type {
  Product,
  Topping,
  Order,
  Review,
  Reward,
  Voucher,
  ContactMessage,
  SiteSettings,
} from "./types";

/**
 * Kontrak interface layanan untuk memudahkan integrasi Phase 3
 * (Supabase / PostgreSQL, Payment Gateway, Auth produksi) tanpa mengubah UI.
 */
export interface CreateOrderPayload {
  customerName: string;
  customerWhatsapp: string;
  pickupOption: "booth_pickup" | "pre_order";
  notes: string;
  voucherCode?: string | null;
  items: {
    productId: number;
    quantity: number;
    toppingIds: number[];
    notes?: string;
  }[];
}

export interface SpinResult {
  reward: Pick<Reward, "id" | "label" | "type" | "value">;
  segmentIndex: number;
  voucherCode: string;
  expiresAt: string;
}

export interface IProductService {
  getCatalog(): Promise<{
    products: Product[];
    toppings: Topping[];
    settings: Partial<SiteSettings>;
  }>;
}

export interface IOrderService {
  createOrder(payload: CreateOrderPayload): Promise<{
    order_number: string;
    subtotal: number;
    discount_amount: number;
    total: number;
    status: Order["status"];
  }>;
  getOrder(orderNumber: string): Promise<Order | null>;
  submitPaymentConfirmation(orderNumber: string, payerNote: string): Promise<{ ok: boolean; message: string }>;
}

export interface ISpinService {
  getCampaignState(visitorId: string): Promise<{
    campaignActive: boolean;
    remainingSpins: number;
    rewards: Reward[];
    vouchers: Voucher[];
  }>;
  spin(visitorId: string): Promise<SpinResult>;
  validateVoucher(code: string, subtotal: number): Promise<{
    valid: boolean;
    discountAmount: number;
  }>;
}

export interface IReviewService {
  listApproved(): Promise<{
    reviews: Review[];
    stats: { total: number; average: number; distribution: Record<number, number> };
  }>;
  submitReview(payload: {
    orderNumber: string;
    customerName: string;
    rating: number;
    aspects: string[];
    comment: string;
  }): Promise<{ ok: boolean; message: string }>;
}

export interface IContactService {
  sendMessage(payload: Omit<ContactMessage, "id" | "status" | "created_at">): Promise<{
    ok: boolean;
    message: string;
  }>;
}
