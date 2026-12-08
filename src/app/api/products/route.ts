import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const products = db.prepare("SELECT * FROM products ORDER BY id ASC").all();
    const toppings = db.prepare("SELECT * FROM toppings ORDER BY id ASC").all();
    const settingsRows = db.prepare("SELECT key, value FROM site_settings").all() as {
      key: string;
      value: string;
    }[];
    const settings: Record<string, string> = {};
    for (const row of settingsRows) {
      settings[row.key] = row.value;
    }

    return NextResponse.json({ products, toppings, settings });
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json({ error: "Gagal memuat data produk" }, { status: 500 });
  }
}
