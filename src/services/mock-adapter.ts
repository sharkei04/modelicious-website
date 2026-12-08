import type {
  IProductService,
  IOrderService,
  ISpinService,
  IReviewService,
  IContactService,
  CreateOrderPayload,
} from "@/services/interfaces";
import {
  SIGNATURE_PRODUCT,
  DEFAULT_TOPPINGS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_REWARDS,
} from "@/data/catalog";
import { calculateLineTotal } from "@/lib/pricing";
import type { Order, OrderItem } from "@/types/order";

const DEMO_ORDERS_SESSION_KEY = "modelicious_demo_orders_v1";

function readDemoOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(DEMO_ORDERS_SESSION_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeDemoOrders(orders: Order[]): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(DEMO_ORDERS_SESSION_KEY, JSON.stringify(orders));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Adapter frontend murni untuk Mode Demo / Prototype (Phase 1–2).
 * Tidak bergantung pada database/server agar berjalan stabil di Vercel tanpa backend.
 */
export const demoProductService: IProductService = {
  async getCatalog() {
    return {
      products: [{ id: 1, ...SIGNATURE_PRODUCT }],
      toppings: DEFAULT_TOPPINGS.map((t, idx) => ({ id: idx + 1, ...t })),
      settings: DEFAULT_SITE_SETTINGS,
    };
  },
};

export const demoOrderService: IOrderService = {
  async createOrder(payload: CreateOrderPayload) {
    const catalogToppings = DEFAULT_TOPPINGS.map((t, idx) => ({ id: idx + 1, ...t }));
    let subtotal = 0;
    const orderItems: OrderItem[] = payload.items.map((item, idx) => {
      const selectedToppings = catalogToppings.filter((t) =>
        item.toppingIds.includes(t.id)
      );
      const lineTotal = calculateLineTotal(
        item.quantity,
        SIGNATURE_PRODUCT.price,
        selectedToppings.map((t) => t.price)
      );
      subtotal += lineTotal;

      return {
        id: idx + 1,
        order_id: 1,
        product_id: item.productId,
        product_name: SIGNATURE_PRODUCT.name,
        unit_price: SIGNATURE_PRODUCT.price,
        quantity: item.quantity,
        line_total: lineTotal,
        notes: item.notes || "",
        toppings: selectedToppings.map((t) => ({
          topping_id: t.id,
          topping_name: t.name,
          topping_price: t.price,
        })),
      };
    });

    const orderNumber = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    const newOrder: Order = {
      id: Date.now(),
      order_number: orderNumber,
      customer_name: payload.customerName,
      // Do not persist sensitive phone number in browser storage
      customer_whatsapp: "",
      pickup_option: payload.pickupOption,
      notes: payload.notes,
      subtotal,
      discount_amount: 0,
      total: subtotal,
      voucher_code: null,
      status: "menunggu_pembayaran",
      created_at: new Date().toISOString(),
      items: orderItems,
      payment: null,
    };

    const existing = readDemoOrders();
    writeDemoOrders([newOrder, ...existing].slice(0, 10));

    return {
      order_number: orderNumber,
      subtotal,
      discount_amount: 0,
      total: subtotal,
      status: "menunggu_pembayaran",
    };
  },

  async getOrder(orderNumber: string) {
    const clean = orderNumber.trim().toUpperCase();
    const existing = readDemoOrders();
    return existing.find((o) => o.order_number === clean) || null;
  },

  async submitPaymentConfirmation(orderNumber: string) {
    const clean = orderNumber.trim().toUpperCase();
    const existing = readDemoOrders();
    const updated = existing.map((o) =>
      o.order_number === clean
        ? { ...o, status: "menunggu_verifikasi" as const }
        : o
    );
    writeDemoOrders(updated);
    return {
      ok: true,
      message:
        "Simulasi mode demo: konfirmasi dicatat secara lokal (belum terhubung ke verifikasi admin produksi).",
    };
  },
};

export const demoSpinService: ISpinService = {
  async getCampaignState() {
    return {
      campaignActive: true,
      remainingSpins: 1,
      rewards: DEFAULT_REWARDS.map((r, idx) => ({
        id: idx + 1,
        ...r,
        claimed_count: 0,
        is_active: 1,
      })),
      vouchers: [],
    };
  },
  async spin() {
    throw new Error("Spin dijalankan oleh komponen demo di client.");
  },
  async validateVoucher() {
    throw new Error(
      "Kode bertanda DEMO hanya untuk simulasi tampilan dan belum dapat ditukarkan pada transaksi nyata."
    );
  },
};

export const demoReviewService: IReviewService = {
  async listApproved() {
    return {
      reviews: [],
      stats: { total: 0, average: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } },
    };
  },
  async submitReview() {
    return {
      ok: true,
      message: "Simulasi berhasil: ulasan tidak dikirim ke server.",
    };
  },
};

export const demoContactService: IContactService = {
  async sendMessage() {
    return {
      ok: true,
      message: "Simulasi berhasil — pesan belum dikirim.",
    };
  },
};
