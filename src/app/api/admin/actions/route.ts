import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function POST(req: Request) {
  const ok = await isAdminAuthenticated();
  if (!ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = String(body.action || "");
    const db = getDb();

    if (action === "verify_payment") {
      const orderId = Number(body.orderId);
      const approve = Boolean(body.approve);
      db.exec("BEGIN IMMEDIATE");
      try {
        if (approve) {
          db.prepare(
            `UPDATE payments SET status = 'verified', verified_at = datetime('now') WHERE order_id = ?`
          ).run(orderId);
          db.prepare(
            `UPDATE orders SET status = 'dikonfirmasi' WHERE id = ?`
          ).run(orderId);
        } else {
          db.prepare(`UPDATE payments SET status = 'rejected' WHERE order_id = ?`).run(orderId);
          db.prepare(`UPDATE orders SET status = 'dibatalkan' WHERE id = ?`).run(orderId);
        }
        db.exec("COMMIT");
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
      return NextResponse.json({ ok: true });
    }

    if (action === "update_order_status") {
      const orderId = Number(body.orderId);
      const status = String(body.status || "");
      const allowed = [
        "menunggu_pembayaran",
        "menunggu_verifikasi",
        "dikonfirmasi",
        "diproses",
        "siap_diambil",
        "selesai",
        "dibatalkan",
      ];
      if (!allowed.includes(status)) {
        return NextResponse.json({ error: "Status tidak valid" }, { status: 400 });
      }
      db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, orderId);
      return NextResponse.json({ ok: true });
    }

    if (action === "update_product") {
      const id = Number(body.id);
      const price = Math.max(0, Number(body.price));
      const stock = Math.max(0, Math.floor(Number(body.stock)));
      const isAvailable = body.is_available ? 1 : 0;
      db.prepare(
        "UPDATE products SET price = ?, stock = ?, is_available = ? WHERE id = ?"
      ).run(price, stock, isAvailable, id);
      return NextResponse.json({ ok: true });
    }

    if (action === "update_topping") {
      const id = Number(body.id);
      const price = Math.max(0, Number(body.price));
      const stock = Math.max(0, Math.floor(Number(body.stock)));
      const isAvailable = body.is_available ? 1 : 0;
      db.prepare(
        "UPDATE toppings SET price = ?, stock = ?, is_available = ? WHERE id = ?"
      ).run(price, stock, isAvailable, id);
      return NextResponse.json({ ok: true });
    }

    if (action === "moderate_review") {
      const id = Number(body.id);
      const isApproved = body.is_approved ? 1 : 0;
      db.prepare("UPDATE reviews SET is_approved = ? WHERE id = ?").run(isApproved, id);
      return NextResponse.json({ ok: true });
    }

    if (action === "update_reward") {
      const id = Number(body.id);
      const probability = Math.max(0, Math.floor(Number(body.probability)));
      const quota = Math.max(0, Math.floor(Number(body.quota)));
      const isActive = body.is_active ? 1 : 0;
      db.prepare(
        "UPDATE rewards SET probability = ?, quota = ?, is_active = ? WHERE id = ?"
      ).run(probability, quota, isActive, id);
      return NextResponse.json({ ok: true });
    }

    if (action === "update_settings") {
      const settings = body.settings as Record<string, string>;
      const upsert = db.prepare(
        "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      );
      for (const [k, v] of Object.entries(settings || {})) {
        upsert.run(k, String(v));
      }
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Aksi tidak dikenal" }, { status: 400 });
  } catch (err) {
    console.error("POST /api/admin/actions error:", err);
    return NextResponse.json({ error: "Gagal menjalankan aksi admin" }, { status: 500 });
  }
}
