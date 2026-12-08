import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { calculateVoucherDiscount } from "@/lib/vouchers";
import type { Voucher } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const code = String(body.code || "").trim().toUpperCase();
    const subtotal = Number(body.subtotal || 0);

    if (!code) {
      return NextResponse.json({ error: "Kode voucher wajib diisi" }, { status: 400 });
    }

    const db = getDb();
    const voucher = db
      .prepare("SELECT * FROM vouchers WHERE code = ?")
      .get(code) as Voucher | undefined;

    if (!voucher) {
      return NextResponse.json({ error: "Kode voucher tidak ditemukan" }, { status: 404 });
    }
    if (voucher.is_redeemed) {
      return NextResponse.json({ error: "Voucher sudah pernah digunakan" }, { status: 400 });
    }
    if (new Date(voucher.expires_at).getTime() < Date.now()) {
      return NextResponse.json({ error: "Masa berlaku voucher sudah habis" }, { status: 400 });
    }

    const discountAmount = calculateVoucherDiscount(voucher, subtotal);

    return NextResponse.json({
      valid: true,
      voucher: {
        code: voucher.code,
        reward_label: voucher.reward_label,
        reward_type: voucher.reward_type,
        reward_value: voucher.reward_value,
        expires_at: voucher.expires_at,
      },
      discountAmount,
    });
  } catch (err) {
    console.error("POST /api/vouchers/validate error:", err);
    return NextResponse.json({ error: "Gagal memvalidasi voucher" }, { status: 500 });
  }
}
