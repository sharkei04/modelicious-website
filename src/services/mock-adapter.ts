import type {
  IProductService,
  IOrderService,
  ISpinService,
  IReviewService,
  IContactService,
  CreateOrderPayload,
} from "@/services/interfaces";

/**
 * Adapter HTTP lokal untuk Mode Demo / Prototype (Phase 1–2).
 * Pada Phase 3, adapter ini dapat diganti dengan Supabase/Payment Gateway adapter
 * tanpa mengubah komponen UI.
 */
export const demoProductService: IProductService = {
  async getCatalog() {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error("Gagal memuat katalog produk");
    return res.json();
  },
};

export const demoOrderService: IOrderService = {
  async createOrder(payload: CreateOrderPayload) {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Gagal membuat pesanan");
    return data;
  },
  async getOrder(orderNumber: string) {
    const res = await fetch(`/api/orders/${encodeURIComponent(orderNumber)}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.order || null;
  },
  async submitPaymentConfirmation(orderNumber: string, payerNote: string) {
    const res = await fetch(`/api/orders/${encodeURIComponent(orderNumber)}/confirm-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payerNote }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Gagal mengirim konfirmasi");
    return data;
  },
};

export const demoSpinService: ISpinService = {
  async getCampaignState(visitorId: string) {
    const res = await fetch(`/api/spin?visitorId=${encodeURIComponent(visitorId)}`);
    if (!res.ok) throw new Error("Gagal memuat status Spin Wheel");
    return res.json();
  },
  async spin(visitorId: string) {
    const res = await fetch("/api/spin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Gagal memutar roda");
    return data;
  },
  async validateVoucher(code: string, subtotal: number) {
    const res = await fetch("/api/vouchers/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, subtotal }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Voucher tidak valid");
    return data;
  },
};

export const demoReviewService: IReviewService = {
  async listApproved() {
    const res = await fetch("/api/reviews");
    if (!res.ok) throw new Error("Gagal memuat ulasan");
    return res.json();
  },
  async submitReview(payload) {
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Gagal mengirim ulasan");
    return data;
  },
};

export const demoContactService: IContactService = {
  async sendMessage(payload) {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Gagal mengirim pesan");
    return data;
  },
};
