import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET() {
  const ok = await isAdminAuthenticated();
  if (!ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDb();
    const orders = db
      .prepare(
        `SELECT o.*, p.status as payment_status, p.payer_note, p.verified_at
         FROM orders o
         LEFT JOIN payments p ON p.order_id = o.id
         ORDER BY o.id DESC
         LIMIT 50`
      )
      .all();

    const products = db.prepare("SELECT * FROM products ORDER BY id ASC").all();
    const toppings = db.prepare("SELECT * FROM toppings ORDER BY id ASC").all();
    const rewards = db.prepare("SELECT * FROM rewards ORDER BY id ASC").all();
    const vouchers = db.prepare("SELECT * FROM vouchers ORDER BY id DESC LIMIT 50").all();
    const reviews = db.prepare("SELECT * FROM reviews ORDER BY id DESC LIMIT 50").all();
    const messages = db
      .prepare("SELECT * FROM contact_messages ORDER BY id DESC LIMIT 50")
      .all();
    const settingsRows = db.prepare("SELECT key, value FROM site_settings").all() as {
      key: string;
      value: string;
    }[];
    const settings: Record<string, string> = {};
    for (const r of settingsRows) settings[r.key] = r.value;

    const totalOrdersRow = db
      .prepare("SELECT COUNT(*) as c FROM orders WHERE status != 'dibatalkan'")
      .get() as { c: number };
    const revenueRow = db
      .prepare(
        `SELECT COALESCE(SUM(o.total), 0) as rev
         FROM orders o
         JOIN payments p ON p.order_id = o.id
         WHERE p.status = 'verified' AND o.status != 'dibatalkan'`
      )
      .get() as { rev: number };
    const pendingRow = db
      .prepare(
        "SELECT COUNT(*) as c FROM orders WHERE status IN ('menunggu_pembayaran', 'menunggu_verifikasi')"
      )
      .get() as { c: number };
    const claimedRow = db
      .prepare("SELECT COUNT(*) as c FROM vouchers")
      .get() as { c: number };

    return NextResponse.json({
      metrics: {
        totalOrders: totalOrdersRow.c,
        verifiedRevenue: revenueRow.rev,
        pendingOrders: pendingRow.c,
        rewardsClaimed: claimedRow.c,
      },
      orders,
      products,
      toppings,
      rewards,
      vouchers,
      reviews,
      messages,
      settings,
    });
  } catch (err) {
    console.error("GET /api/admin/overview error:", err);
    return NextResponse.json({ error: "Gagal memuat dashboard admin" }, { status: 500 });
  }
}
