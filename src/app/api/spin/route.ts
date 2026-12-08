import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { getDb } from "@/lib/db";
import type { Reward, Voucher } from "@/lib/types";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const visitorId = String(searchParams.get("visitorId") || "").trim();

    const db = getDb();
    const rewards = db
      .prepare("SELECT id, label, type, value, color, quota, claimed_count, is_active FROM rewards WHERE is_active = 1 ORDER BY id ASC")
      .all();

    const activeRow = db
      .prepare("SELECT value FROM site_settings WHERE key = 'spin_campaign_active'")
      .get() as { value: string } | undefined;
    const maxRow = db
      .prepare("SELECT value FROM site_settings WHERE key = 'spin_max_per_user'")
      .get() as { value: string } | undefined;

    const maxSpins = Math.max(1, Number(maxRow?.value || 1));
    let usedSpins = 0;
    let vouchers: Voucher[] = [];

    if (visitorId) {
      const countRow = db
        .prepare("SELECT COUNT(*) as c FROM spin_history WHERE visitor_id = ?")
        .get(visitorId) as { c: number };
      usedSpins = countRow.c;
      vouchers = db
        .prepare("SELECT * FROM vouchers WHERE visitor_id = ? ORDER BY id DESC")
        .all(visitorId) as unknown as Voucher[];
    }

    return NextResponse.json({
      campaignActive: activeRow?.value !== "0",
      maxSpins,
      usedSpins,
      remainingSpins: Math.max(0, maxSpins - usedSpins),
      rewards,
      vouchers,
    });
  } catch (err) {
    console.error("GET /api/spin error:", err);
    return NextResponse.json({ error: "Gagal memuat data Spin Wheel" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const visitorId = String(body.visitorId || "").trim();

    if (!visitorId || visitorId.length < 6) {
      return NextResponse.json({ error: "Identitas pengunjung tidak valid" }, { status: 400 });
    }

    const db = getDb();
    db.exec("BEGIN IMMEDIATE");

    try {
      const activeRow = db
        .prepare("SELECT value FROM site_settings WHERE key = 'spin_campaign_active'")
        .get() as { value: string } | undefined;
      if (activeRow?.value === "0") {
        throw new Error("Kampanye Spin Wheel sedang tidak aktif");
      }

      const maxRow = db
        .prepare("SELECT value FROM site_settings WHERE key = 'spin_max_per_user'")
        .get() as { value: string } | undefined;
      const maxSpins = Math.max(1, Number(maxRow?.value || 1));

      const usedRow = db
        .prepare("SELECT COUNT(*) as c FROM spin_history WHERE visitor_id = ?")
        .get(visitorId) as { c: number };

      if (usedRow.c >= maxSpins) {
        throw new Error("Kesempatan spin kamu untuk periode ini sudah habis");
      }

      const allActive = db
        .prepare("SELECT * FROM rewards WHERE is_active = 1 ORDER BY id ASC")
        .all() as unknown as Reward[];

      const available = allActive.filter((r) => r.claimed_count < r.quota && r.probability > 0);
      if (available.length === 0) {
        throw new Error("Kuota semua hadiah promo sudah habis untuk periode ini");
      }

      const totalWeight = available.reduce((sum, r) => sum + r.probability, 0);
      let roll = crypto.randomInt(0, totalWeight);
      let selected = available[0];

      for (const r of available) {
        if (roll < r.probability) {
          selected = r;
          break;
        }
        roll -= r.probability;
      }

      // Generate unique voucher code
      const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
      const voucherCode = `MOLI-${suffix}`;
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

      db.prepare(
        `UPDATE rewards SET claimed_count = claimed_count + 1 WHERE id = ?`
      ).run(selected.id);

      db.prepare(
        `INSERT INTO vouchers (code, reward_id, reward_label, reward_type, reward_value, visitor_id, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).run(
        voucherCode,
        selected.id,
        selected.label,
        selected.type,
        selected.value,
        visitorId,
        expiresAt
      );

      db.prepare(
        `INSERT INTO spin_history (visitor_id, reward_id, voucher_code) VALUES (?, ?, ?)`
      ).run(visitorId, selected.id, voucherCode);

      db.exec("COMMIT");

      const segmentIndex = allActive.findIndex((r) => r.id === selected.id);

      return NextResponse.json({
        reward: {
          id: selected.id,
          label: selected.label,
          type: selected.type,
          value: selected.value,
        },
        segmentIndex: segmentIndex >= 0 ? segmentIndex : 0,
        voucherCode,
        expiresAt,
      });
    } catch (innerErr) {
      db.exec("ROLLBACK");
      const msg = innerErr instanceof Error ? innerErr.message : "Gagal melakukan spin";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  } catch (err) {
    console.error("POST /api/spin error:", err);
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
}
