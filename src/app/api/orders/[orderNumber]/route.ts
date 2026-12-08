import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import type { Order, OrderItem, Payment } from "@/lib/types";

export async function GET(
  _req: Request,
  context: { params: Promise<{ orderNumber: string }> }
) {
  try {
    const { orderNumber } = await context.params;
    const db = getDb();
    const order = db
      .prepare("SELECT * FROM orders WHERE order_number = ?")
      .get(orderNumber.trim().toUpperCase()) as Order | undefined;

    if (!order) {
      return NextResponse.json({ error: "Pesanan tidak ditemukan" }, { status: 404 });
    }

    const items = db
      .prepare("SELECT * FROM order_items WHERE order_id = ?")
      .all(order.id) as unknown as OrderItem[];

    for (const item of items) {
      item.toppings = db
        .prepare("SELECT topping_id, topping_name, topping_price FROM order_item_toppings WHERE order_item_id = ?")
        .all(item.id) as OrderItem["toppings"];
    }

    const payment = db
      .prepare("SELECT * FROM payments WHERE order_id = ?")
      .get(order.id) as Payment | undefined;

    return NextResponse.json({
      order: {
        ...order,
        items,
        payment: payment || null,
      },
    });
  } catch (err) {
    console.error("GET /api/orders/[orderNumber] error:", err);
    return NextResponse.json({ error: "Gagal memuat detail pesanan" }, { status: 500 });
  }
}
