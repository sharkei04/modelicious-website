import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { calculateVoucherDiscount } from "@/lib/vouchers";
import type { Product, Topping, Voucher } from "@/lib/types";

interface OrderItemInput {
  productId: number;
  quantity: number;
  toppingIds?: number[];
  notes?: string;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const numbersParam = searchParams.get("numbers") || "";
    const numbers = numbersParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20);

    if (numbers.length === 0) {
      return NextResponse.json({ orders: [] });
    }

    const db = getDb();
    const placeholders = numbers.map(() => "?").join(",");
    const orders = db
      .prepare(`SELECT * FROM orders WHERE order_number IN (${placeholders}) ORDER BY id DESC`)
      .all(...numbers);

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json({ error: "Gagal memuat riwayat pesanan" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const customerName = String(body.customerName || "").trim();
    const customerWhatsapp = String(body.customerWhatsapp || "").trim();
    const pickupOption = body.pickupOption === "pre_order" ? "pre_order" : "booth_pickup";
    const notes = String(body.notes || "").trim();
    const voucherCode = body.voucherCode ? String(body.voucherCode).trim().toUpperCase() : null;
    const items = Array.isArray(body.items) ? (body.items as OrderItemInput[]) : [];

    if (!customerName || !customerWhatsapp) {
      return NextResponse.json(
        { error: "Nama dan nomor WhatsApp wajib diisi" },
        { status: 400 }
      );
    }
    if (items.length === 0) {
      return NextResponse.json({ error: "Keranjang belanja kosong" }, { status: 400 });
    }

    const db = getDb();
    db.exec("BEGIN IMMEDIATE");

    try {
      let subtotal = 0;
      const preparedItems: {
        product: Product;
        quantity: number;
        toppings: Topping[];
        lineTotal: number;
        notes: string;
      }[] = [];

      for (const item of items) {
        const qty = Math.floor(Number(item.quantity));
        if (!Number.isFinite(qty) || qty <= 0) {
          throw new Error("Jumlah porsi tidak valid");
        }

        const product = db
          .prepare("SELECT * FROM products WHERE id = ?")
          .get(Number(item.productId)) as Product | undefined;

        if (!product || !product.is_available) {
          throw new Error("Produk tidak tersedia saat ini");
        }
        if (product.stock < qty) {
          throw new Error(`Stok ${product.name} tidak mencukupi (sisa ${product.stock})`);
        }

        const uniqueToppingIds = Array.from(
          new Set((item.toppingIds || []).map((t) => Number(t)).filter((t) => t > 0))
        );
        const toppings: Topping[] = [];
        for (const tid of uniqueToppingIds) {
          const topping = db
            .prepare("SELECT * FROM toppings WHERE id = ?")
            .get(tid) as Topping | undefined;
          if (!topping || !topping.is_available) {
            throw new Error(`Topping tidak tersedia`);
          }
          if (topping.stock < qty) {
            throw new Error(`Stok topping ${topping.name} tidak mencukupi`);
          }
          toppings.push(topping);
        }

        const toppingSum = toppings.reduce((acc, t) => acc + t.price, 0);
        const lineTotal = qty * (product.price + toppingSum);
        subtotal += lineTotal;

        preparedItems.push({
          product,
          quantity: qty,
          toppings,
          lineTotal,
          notes: String(item.notes || "").trim(),
        });
      }

      // Validate voucher if provided
      let discountAmount = 0;
      let appliedVoucherCode: string | null = null;
      if (voucherCode) {
        const voucher = db
          .prepare("SELECT * FROM vouchers WHERE code = ?")
          .get(voucherCode) as Voucher | undefined;
        if (!voucher) {
          throw new Error("Kode voucher tidak ditemukan");
        }
        if (voucher.is_redeemed) {
          throw new Error("Voucher sudah pernah digunakan");
        }
        if (new Date(voucher.expires_at).getTime() < Date.now()) {
          throw new Error("Masa berlaku voucher sudah habis");
        }
        discountAmount = calculateVoucherDiscount(voucher, subtotal);
        appliedVoucherCode = voucher.code;
      }

      const total = Math.max(0, subtotal - discountAmount);
      const orderNumber = `MOLI-${Date.now().toString(36).toUpperCase()}-${Math.floor(
        100 + Math.random() * 900
      )}`;

      const orderRes = db
        .prepare(
          `INSERT INTO orders (order_number, customer_name, customer_whatsapp, pickup_option, notes, subtotal, discount_amount, total, voucher_code, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'menunggu_pembayaran')`
        )
        .run(
          orderNumber,
          customerName,
          customerWhatsapp,
          pickupOption,
          notes,
          subtotal,
          discountAmount,
          total,
          appliedVoucherCode
        );

      const orderId = Number(orderRes.lastInsertRowid);

      const insertOrderItem = db.prepare(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      );
      const insertOrderItemTopping = db.prepare(
        `INSERT INTO order_item_toppings (order_item_id, topping_id, topping_name, topping_price)
         VALUES (?, ?, ?, ?)`
      );
      const decrementProductStock = db.prepare(
        `UPDATE products SET stock = stock - ? WHERE id = ?`
      );
      const decrementToppingStock = db.prepare(
        `UPDATE toppings SET stock = stock - ? WHERE id = ?`
      );

      for (const pi of preparedItems) {
        const itemRes = insertOrderItem.run(
          orderId,
          pi.product.id,
          pi.product.name,
          pi.product.price,
          pi.quantity,
          pi.lineTotal,
          pi.notes
        );
        const orderItemId = Number(itemRes.lastInsertRowid);
        decrementProductStock.run(pi.quantity, pi.product.id);

        for (const t of pi.toppings) {
          insertOrderItemTopping.run(orderItemId, t.id, t.name, t.price);
          decrementToppingStock.run(pi.quantity, t.id);
        }
      }

      if (appliedVoucherCode) {
        db.prepare(
          `UPDATE vouchers SET is_redeemed = 1, redeemed_order_number = ? WHERE code = ?`
        ).run(orderNumber, appliedVoucherCode);
      }

      db.prepare(
        `INSERT INTO payments (order_id, method, amount, status) VALUES (?, 'QRIS', ?, 'pending')`
      ).run(orderId, total);

      db.exec("COMMIT");

      return NextResponse.json(
        {
          order_number: orderNumber,
          subtotal,
          discount_amount: discountAmount,
          total,
          status: "menunggu_pembayaran",
        },
        { status: 201 }
      );
    } catch (innerErr) {
      db.exec("ROLLBACK");
      const msg = innerErr instanceof Error ? innerErr.message : "Gagal membuat pesanan";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
}
