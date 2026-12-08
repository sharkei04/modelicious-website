import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const honeypot = String(body.website || "").trim();
    if (honeypot) {
      return NextResponse.json({ ok: true }); // silent drop spam bot
    }

    const name = String(body.name || "").trim();
    const contact = String(body.contact || "").trim();
    const category = String(body.category || "Pertanyaan Produk").trim();
    const message = String(body.message || "").trim();

    if (!name || !contact || !message) {
      return NextResponse.json(
        { error: "Nama, kontak, dan isi pesan wajib diisi" },
        { status: 400 }
      );
    }

    const db = getDb();
    db.prepare(
      `INSERT INTO contact_messages (name, contact, category, message, status) VALUES (?, ?, ?, ?, 'new')`
    ).run(name, contact, category, message);

    return NextResponse.json(
      {
        ok: true,
        message:
          "Mode demo: pesan dicatat secara lokal di prototype ini (belum terkirim ke layanan email/WhatsApp eksternal).",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json({ error: "Gagal mengirim pesan" }, { status: 500 });
  }
}
