import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import type { Order, Review } from "@/lib/types";

export async function GET() {
  try {
    const db = getDb();
    const reviews = db
      .prepare("SELECT * FROM reviews WHERE is_approved = 1 ORDER BY id DESC")
      .all() as unknown as Review[];

    const total = reviews.length;
    const avg =
      total > 0
        ? Number((reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1))
        : 0;

    const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of reviews) {
      if (r.rating >= 1 && r.rating <= 5) {
        distribution[r.rating] += 1;
      }
    }

    return NextResponse.json({
      reviews,
      stats: {
        total,
        average: avg,
        distribution,
      },
    });
  } catch (err) {
    console.error("GET /api/reviews error:", err);
    return NextResponse.json({ error: "Gagal memuat ulasan" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderNumber = String(body.orderNumber || "").trim().toUpperCase();
    const customerName = String(body.customerName || "").trim();
    const rating = Math.round(Number(body.rating));
    const comment = String(body.comment || "").trim();
    const aspects = Array.isArray(body.aspects)
      ? body.aspects.map((a: unknown) => String(a)).slice(0, 6)
      : [];

    if (!orderNumber || !customerName || !comment) {
      return NextResponse.json(
        { error: "Nomor pesanan, nama, dan komentar wajib diisi" },
        { status: 400 }
      );
    }
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating harus antara 1 sampai 5" }, { status: 400 });
    }

    const db = getDb();
    const order = db
      .prepare("SELECT * FROM orders WHERE order_number = ?")
      .get(orderNumber) as Order | undefined;

    if (!order) {
      return NextResponse.json(
        { error: "Nomor pesanan tidak ditemukan. Ulasan hanya untuk Verified Purchase." },
        { status: 400 }
      );
    }

    if (order.status === "dibatalkan") {
      return NextResponse.json(
        { error: "Pesanan yang dibatalkan tidak dapat diberi ulasan" },
        { status: 400 }
      );
    }

    const existing = db
      .prepare("SELECT id FROM reviews WHERE order_number = ?")
      .get(orderNumber) as { id: number } | undefined;

    if (existing) {
      return NextResponse.json(
        { error: "Pesanan ini sudah pernah memberikan ulasan" },
        { status: 400 }
      );
    }

    db.prepare(
      `INSERT INTO reviews (order_number, customer_name, rating, comment, aspects, is_approved)
       VALUES (?, ?, ?, ?, ?, 1)`
    ).run(orderNumber, customerName, rating, comment, JSON.stringify(aspects));

    return NextResponse.json(
      { ok: true, message: "Terima kasih atas ulasan jujurmu!" },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/reviews error:", err);
    return NextResponse.json({ error: "Gagal mengirim ulasan" }, { status: 500 });
  }
}
