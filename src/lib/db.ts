import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  SIGNATURE_PRODUCT,
  DEFAULT_TOPPINGS,
  DEFAULT_REWARDS,
  DEFAULT_SITE_SETTINGS,
} from "@/data/catalog";
export { formatRupiah } from "@/lib/currency";

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "modelicious-data")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "modelicious.db");

let dbInstance: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  initSchema(db);
  seedData(db);

  dbInstance = db;
  return db;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price INTEGER NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      is_available INTEGER NOT NULL DEFAULT 1,
      image_url TEXT NOT NULL,
      allergens TEXT NOT NULL DEFAULT 'Ikan tenggiri, Udang, Telur (opsional), Tepung'
    );

    CREATE TABLE IF NOT EXISTS toppings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL,
      price INTEGER NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      is_available INTEGER NOT NULL DEFAULT 1,
      image_url TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      customer_whatsapp TEXT NOT NULL,
      pickup_option TEXT NOT NULL DEFAULT 'booth_pickup',
      notes TEXT NOT NULL DEFAULT '',
      subtotal INTEGER NOT NULL,
      discount_amount INTEGER NOT NULL DEFAULT 0,
      total INTEGER NOT NULL,
      voucher_code TEXT,
      status TEXT NOT NULL DEFAULT 'menunggu_pembayaran',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id),
      product_name TEXT NOT NULL,
      unit_price INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      line_total INTEGER NOT NULL,
      notes TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS order_item_toppings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_item_id INTEGER NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
      topping_id INTEGER NOT NULL REFERENCES toppings(id),
      topping_name TEXT NOT NULL,
      topping_price INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER UNIQUE NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      method TEXT NOT NULL DEFAULT 'QRIS',
      amount INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      payer_note TEXT,
      verified_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      aspects TEXT NOT NULL DEFAULT '[]',
      is_approved INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS rewards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL,
      type TEXT NOT NULL,
      value INTEGER NOT NULL DEFAULT 0,
      probability INTEGER NOT NULL DEFAULT 10,
      quota INTEGER NOT NULL DEFAULT 50,
      claimed_count INTEGER NOT NULL DEFAULT 0,
      color TEXT NOT NULL DEFAULT '#FFC6CB',
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS vouchers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      reward_id INTEGER NOT NULL REFERENCES rewards(id),
      reward_label TEXT NOT NULL,
      reward_type TEXT NOT NULL,
      reward_value INTEGER NOT NULL DEFAULT 0,
      visitor_id TEXT NOT NULL,
      is_redeemed INTEGER NOT NULL DEFAULT 0,
      redeemed_order_number TEXT,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS spin_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitor_id TEXT NOT NULL,
      reward_id INTEGER NOT NULL REFERENCES rewards(id),
      voucher_code TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      contact TEXT NOT NULL,
      category TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}

function seedData(db: DatabaseSync) {
  const productCount = db.prepare("SELECT COUNT(*) as c FROM products").get() as { c: number };
  if (productCount.c === 0) {
    db.prepare(
      `INSERT INTO products (slug, name, description, price, stock, is_available, image_url, allergens)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      SIGNATURE_PRODUCT.slug,
      SIGNATURE_PRODUCT.name,
      SIGNATURE_PRODUCT.description,
      SIGNATURE_PRODUCT.price,
      SIGNATURE_PRODUCT.stock,
      SIGNATURE_PRODUCT.is_available,
      SIGNATURE_PRODUCT.image_url,
      SIGNATURE_PRODUCT.allergens
    );
  }

  const toppingCount = db.prepare("SELECT COUNT(*) as c FROM toppings").get() as { c: number };
  if (toppingCount.c === 0) {
    const insertTopping = db.prepare(
      `INSERT INTO toppings (name, description, price, stock, is_available, image_url) VALUES (?, ?, ?, ?, ?, ?)`
    );
    for (const t of DEFAULT_TOPPINGS) {
      insertTopping.run(t.name, t.description, t.price, t.stock, t.is_available, t.image_url);
    }
  }

  const rewardCount = db.prepare("SELECT COUNT(*) as c FROM rewards").get() as { c: number };
  if (rewardCount.c === 0) {
    const insertReward = db.prepare(
      `INSERT INTO rewards (label, type, value, probability, quota, claimed_count, color, is_active) VALUES (?, ?, ?, ?, ?, 0, ?, 1)`
    );
    for (const r of DEFAULT_REWARDS) {
      insertReward.run(r.label, r.type, r.value, r.probability, r.quota, r.color);
    }
  }

  const settingsCount = db.prepare("SELECT COUNT(*) as c FROM site_settings").get() as { c: number };
  if (settingsCount.c === 0) {
    const insertSetting = db.prepare(`INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)`);
    for (const [k, v] of Object.entries(DEFAULT_SITE_SETTINGS)) {
      insertSetting.run(k, v);
    }
  }
}
