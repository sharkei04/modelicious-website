import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import type { Order } from "@/lib/types";

export async function POST(
  req: Request,
  context: { params: Promise<{ orderNumber: string }> }
) {
  try {
    const { orderNumber } = await context.params;
    const body = await req.json().catch(() => ({}));
    const payerNote = String(body.payerNote || "").trim();

    const db = getDb();
    const order = db
      .prepare("SELECT * FROM orders WHERE order_number = ?")
      .get(orderNumber.trim().toUpperCase()) as Order | undefined;

    if (!order) {
      return NextResponse.json({ error: "Pesanan tidak ditemukan" }, { status: 404 });
    }

    if (order.status !== "menunggu_pembayaran" && order.status !== "menunggu_verifikasi") {
      return NextResponse.json(
        { error: "Status pesanan tidak memerlukan konfirmasi pembayaran lagi" },
        { status: 400 }
      );
    }

    db.exec("BEGIN IMMEDIATE");
    try {
      db.prepare(
        `UPDATE payments SET status = 'submitted', payer_note = ? WHERE order_id = ?`
      ).run(payerNote || "Pelanggan mengonfirmasi telah memindai QRIS", order.id);

      db.prepare(
        `UPDATE orders SET status = 'menunggu_verifikasi' WHERE id = ?`
      ).run(order.id);

      db.exec("COMMIT");
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }

    return NextResponse.json({
      ok: true,
      status: "menunggu_verifikasi",
      message: "Konfirmasi pembayaran diterima. Menunggu verifikasi admin.",
    });
  } catch (err) {
    console.error("POST /api/orders/[orderNumber]/confirm-payment error:", err);
    return NextResponse.json({ error: "Gagal mengirim konfirmasi pembayaran" }, { status: 500 });
  }
}
