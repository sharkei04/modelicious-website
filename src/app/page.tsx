import React from "react";
import Link from "next/link";
import { BookOpen, Sparkles, Star, ArrowRight } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { SectionDivider } from "@/components/brand/SectionDivider";
import { HeroSection } from "@/components/home/HeroSection";
import { WhySection } from "@/components/home/WhySection";
import { SignatureSection } from "@/components/home/SignatureSection";
import { MeetMoliSection } from "@/components/home/MeetMoliSection";
import { getDb } from "@/lib/db";
import { SIGNATURE_PRODUCT, DEFAULT_TOPPINGS } from "@/data/catalog";
import type { Product, Topping } from "@/types/product";
import type { Review } from "@/types/review";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const db = getDb();
  const dbProduct = db
    .prepare("SELECT * FROM products ORDER BY id ASC LIMIT 1")
    .get() as Product | undefined;
  const dbToppings = db
    .prepare("SELECT * FROM toppings ORDER BY id ASC")
    .all() as unknown as Topping[];
  const reviews = db
    .prepare("SELECT * FROM reviews WHERE is_approved = 1 ORDER BY id DESC LIMIT 3")
    .all() as unknown as Review[];

  const reviewCountRow = db
    .prepare(
      "SELECT COUNT(*) as c, COALESCE(AVG(rating), 0) as avg FROM reviews WHERE is_approved = 1"
    )
    .get() as { c: number; avg: number };

  const product: Product = dbProduct
    ? { ...dbProduct }
    : { id: 1, ...SIGNATURE_PRODUCT };
  const toppings: Topping[] =
    dbToppings.length > 0
      ? dbToppings.map((t) => ({ ...t }))
      : DEFAULT_TOPPINGS.map((t, i) => ({ id: i + 1, ...t }));
  const plainReviews: Review[] = reviews.map((r) => ({ ...r }));

  return (
    <div className="overflow-hidden">
      {/* 01 HERO */}
      <HeroSection product={product} />

      <SectionDivider variant="wave" bgClass="bg-[#FAEBCC]" />

      {/* 02 WHY MODELICIOUS */}
      <WhySection />

      {/* 03 OUR SIGNATURE MENU */}
      <SignatureSection product={product} toppings={toppings} />

      <SectionDivider variant="scallop" bgClass="bg-[#FFC6CB]/25" />

      {/* 04 MEET MOLI */}
      <MeetMoliSection />

      {/* 05 E-BOOK PREVIEW */}
      <section className="py-16 px-4 sm:px-6 bg-gingham-pink">
        <div className="max-w-5xl mx-auto moli-card p-6 sm:p-10 bg-[#FFFDF8] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="relative p-3 rounded-3xl bg-[#FAEBCC] border-2 border-[#FFC6CB] shadow-[0_12px_24px_rgba(120,60,72,0.16)] -rotate-2">
              <img
                src="/assets/ebook/cover.png"
                alt="Sampul E-Book Modelicious"
                className="w-44 sm:w-52 h-auto rounded-xl border-2 border-[#FFFDF8]"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#CEDA92] text-[#4A5529] text-xs font-bold uppercase tracking-wider">
              Interactive 3D Flipbook
            </span>
            <h2 className="font-display-moli text-3xl sm:text-4xl text-[#783C48]">
              A Little Book of Deliciousness
            </h2>
            <p className="text-sm sm:text-base text-[#783C48]/85 leading-relaxed">
              Buka halaman demi halaman untuk membaca cerita Moli, filosofi kuliner
              Palembang, komposisi lengkap bahan, hingga informasi pembayaran.
            </p>
            <div className="pt-1">
              <Link href="/ebook" className="btn-glossy-olive px-6 py-3 text-sm sm:text-base">
                <BookOpen className="w-4 h-4" />
                <span>Read E-Book</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" bgClass="bg-[#CEDA92]/30" />

      {/* 06 SPIN & WIN */}
      <section className="py-16 px-4 sm:px-6 bg-[#CEDA92]/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFDF8] border border-[#FFA6AD] text-[#783C48] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#A4B14A]" />
              <span>Promosi Mode Demo</span>
            </span>
            <h2 className="font-display-moli text-3xl sm:text-4xl text-[#783C48]">
              Spin &amp; Win Rewards!
            </h2>
            <div className="inline-block bg-[#FFC6CB] border-2 border-[#FFFDF8] text-[#783C48] px-4 py-1.5 rounded-full text-xs sm:text-sm font-heading-moli font-bold shadow-sm">
              Try your luck &amp; win exciting demo vouchers!
            </div>
            <p className="text-sm sm:text-base text-[#783C48]/85 leading-relaxed">
              Putar roda keberuntungan bersama Moli Lucky untuk mencoba mendapatkan diskon
              5%, 10%, Free Topping, atau Free Sticker (simulasi mode demo).
            </p>
            <div className="pt-1">
              <Link href="/spin" className="btn-glossy-pink px-7 py-3.5 text-base">
                <Sparkles className="w-4 h-4" />
                <span>Spin, Smile &amp; Win!</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center gap-3 sm:gap-5">
            <img
              src="/assets/brand/moli-lucky.png"
              alt="Moli Lucky"
              className="w-28 sm:w-36 h-auto object-contain animate-moli-float"
            />
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center shrink-0">
              <img
                src="/assets/components/spin-pointer.svg"
                alt=""
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-9 z-20"
              />
              <img
                src="/assets/components/spin-wheel-disc.svg"
                alt="Preview roda keberuntungan Modelicious"
                className="w-full h-full object-contain drop-shadow-md"
              />
              <img
                src="/assets/components/spin-hub.svg"
                alt=""
                aria-hidden="true"
                className="absolute w-11 h-11 z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 07 CUSTOMER REVIEWS */}
      <section className="py-16 px-4 sm:px-6 bg-[#FAEBCC]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFC6CB]/70 text-[#783C48] text-xs font-bold uppercase tracking-wider mb-2">
                Customer Reviews
              </span>
              <h2 className="font-display-moli text-3xl sm:text-4xl text-[#783C48]">
                What Our Customers Say
              </h2>
            </div>
            <Link
              href="/reviews"
              className="inline-flex items-center gap-1.5 font-heading-moli font-bold text-[#783C48] hover:underline"
            >
              <span>Lihat halaman Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {plainReviews.length === 0 ? (
            <div className="moli-card p-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
              <MoliCompanion
                expression="loving"
                bubble="Belum ada ulasan nih! Sudah coba? Tell me what you think!"
                size="md"
              />
              <div className="space-y-3">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#FFA6AD]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5" />
                  ))}
                </div>
                <p className="text-sm text-[#783C48]/85 max-w-md">
                  Belum ada testimoni yang masuk. Kami tidak menampilkan rating atau ulasan
                  palsu.
                </p>
                <Link href="/reviews" className="btn-cream-pill px-5 py-2.5 text-sm">
                  <Star className="w-4 h-4 text-[#783C48]" />
                  <span>Kunjungi Halaman Reviews</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#4A5529]">
                Rata-rata rating: {Number(reviewCountRow.avg).toFixed(1)} / 5 (
                {reviewCountRow.c} ulasan)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {plainReviews.map((r) => (
                  <div key={r.id} className="moli-card p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-heading-moli font-bold text-[#783C48]">
                        {r.customer_name}
                      </span>
                      <span className="text-xs font-bold text-[#783C48]">
                        {r.rating}/5 ★
                      </span>
                    </div>
                    <p className="text-sm text-[#783C48]/85 line-clamp-3">{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
