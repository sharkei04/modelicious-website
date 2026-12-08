import type { Product, Topping } from "@/types/product";
import type { Reward } from "@/types/reward";
import type { SiteSettings } from "@/types/review";

export const SIGNATURE_PRODUCT: Omit<Product, "id"> = {
  slug: "model-kuah-merah-udang",
  name: "Model Kuah Merah Udang",
  description: "Model tenggiri isi tahu dengan kuah merah udang dan pelengkap.",
  price: 20000,
  stock: 50,
  is_available: 1,
  image_url: "/assets/brand/product-model-illustration.svg",
  allergens:
    "Ikan, udang, kedelai, telur, serta kemungkinan alergen lain sesuai resep final (mie, kerupuk, dan bumbu perlu konfirmasi).",
};

export const DEFAULT_TOPPINGS: Omit<Topping, "id">[] = [
  {
    name: "Mie kuning",
    description: "Mie kuning rebus kenyal sebagai pelengkap hangat.",
    price: 4000,
    stock: 50,
    is_available: 1,
    image_url: "/assets/brand/topping-mie.svg",
  },
  {
    name: "Telur",
    description: "Telur rebus gurih yang menyatu dengan kuah merah udang.",
    price: 3000,
    stock: 50,
    is_available: 1,
    image_url: "/assets/brand/topping-telur.svg",
  },
  {
    name: "Kerupuk kemplang",
    description: "Kerupuk kemplang renyah khas Palembang.",
    price: 3000,
    stock: 50,
    is_available: 1,
    image_url: "/assets/brand/topping-kemplang.svg",
  },
];

export const DEFAULT_REWARDS: Omit<Reward, "id" | "claimed_count" | "is_active">[] = [
  { label: "5% OFF", type: "percent", value: 5, probability: 25, quota: 100, color: "#FFC6CB" },
  { label: "Free Sticker", type: "gift", value: 0, probability: 25, quota: 100, color: "#FAEBCC" },
  { label: "10% OFF", type: "percent", value: 10, probability: 15, quota: 50, color: "#CEDA92" },
  { label: "Free Topping", type: "free_topping", value: 4000, probability: 15, quota: 50, color: "#FAEBCC" },
  { label: "Lucky Voucher", type: "fixed", value: 5000, probability: 15, quota: 40, color: "#FFC6CB" },
  { label: "Free 1 Model", type: "free_item", value: 20000, probability: 5, quota: 10, color: "#CEDA92" },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  instagram: "@__modelicious",
  whatsapp: "https://wa.me/6285353606310",
  location: "Akan diumumkan (lokasi booth belum ditetapkan)",
  opening_hours: "Akan diumumkan (jam operasional belum ditetapkan)",
  spin_campaign_active: "1",
  spin_max_per_user: "1",
};

export const CONTACT_FAQS = [
  {
    q: "Bagaimana cara memesan Modelicious?",
    a: "Pada mode demo, kamu bisa mencoba memilih menu dan topping di halaman Our Products, menambahkannya ke Keranjang, lalu mencoba alur Checkout demo. Transaksi nyata akan aktif pada fase berikutnya.",
  },
  {
    q: "Bagaimana metode pembayaran yang tersedia?",
    a: "Rencana MVP menggunakan QRIS dengan verifikasi admin. Saat ini QRIS yang ditampilkan masih berupa placeholder demo dan belum menerima pembayaran nyata.",
  },
  {
    q: "Apa saja komposisi dan alergen Model Kuah Merah Udang?",
    a: "Berdasarkan e-book, adonan terbuat dari ikan tenggiri giling dan tepung sagu/tapioka dengan isian tahu putih, disajikan bersama kuah merah udang dan pelengkap. Mengandung ikan, udang, kedelai, serta telur (opsional/perlu konfirmasi resep final).",
  },
  {
    q: "Bagaimana sistem pengambilan pesanan?",
    a: "Lokasi booth dan jadwal pengambilan resmi masih akan diumumkan oleh tim sebelum peluncuran operasional.",
  },
  {
    q: "Bagaimana cara menggunakan voucher dari Spin Wheel?",
    a: "Kode bertanda DEMO pada halaman Spin Wheel hanya untuk simulasi tampilan dan belum dapat ditukarkan pada transaksi nyata. Aturan, kuota, dan masa berlaku voucher produksi akan ditetapkan oleh tim.",
  },
];
