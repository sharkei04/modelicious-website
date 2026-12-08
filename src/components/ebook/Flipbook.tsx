"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShoppingBag, QrCode } from "lucide-react";
import type { Product, Topping } from "@/types/product";
import {
  SIGNATURE_PRODUCT,
  DEFAULT_TOPPINGS,
  DEFAULT_SITE_SETTINGS,
} from "@/data/catalog";
import { formatRupiah } from "@/lib/currency";
import { demoProductService } from "@/services/mock-adapter";

const TABS = [
  { key: "cover", label: "Sampul", page: 0 },
  { key: "moli", label: "Kenalan", page: 1 },
  { key: "menu", label: "Menu", page: 3 },
  { key: "bayar", label: "Bayar", page: 5 },
];

const HASH_MAP: Record<string, number> = {
  cover: 0,
  moli: 1,
  filosofi: 2,
  menu: 3,
  bahan: 4,
  bayar: 5,
};

export function Flipbook() {
  const [isMobile, setIsMobile] = useState(false);
  const [sheetIndex, setSheetIndex] = useState(0);
  const [product, setProduct] = useState<Product>({ id: 1, ...SIGNATURE_PRODUCT });
  const [toppings, setToppings] = useState<Topping[]>(
    DEFAULT_TOPPINGS.map((t, i) => ({ id: i + 1, ...t }))
  );
  const [instagram, setInstagram] = useState(DEFAULT_SITE_SETTINGS.instagram);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    demoProductService
      .getCatalog()
      .then((d) => {
        if (d.products?.[0]) setProduct(d.products[0]);
        if (d.toppings?.length) setToppings(d.toppings);
        if (d.settings?.instagram) setInstagram(d.settings.instagram);
      })
      .catch(() => {});
  }, []);

  const totalSheets = isMobile ? 6 : 3;

  const pageToSheet = useCallback(
    (p: number, mob: boolean) => (mob ? p : p % 2 ? (p + 1) / 2 : p / 2),
    []
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash.slice(1);
      if (h in HASH_MAP) {
        setSheetIndex(pageToSheet(HASH_MAP[h], window.innerWidth < 768));
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [pageToSheet]);

  const goTo = useCallback(
    (n: number) => {
      setSheetIndex(Math.max(0, Math.min(totalSheets, n)));
    },
    [totalSheets]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(sheetIndex + 1);
      if (e.key === "ArrowLeft") goTo(sheetIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetIndex, goTo]);

  const pages: React.ReactNode[] = [
    // 0: Cover
    <div
      key="p0"
      className="relative h-full w-full bg-[#FFC6CB] flex flex-col items-center justify-center p-0 overflow-hidden"
    >
      <img
        src="/assets/ebook/cover.png"
        alt="Sampul e-book menu Modelicious"
        className="w-full h-full object-contain"
      />
      <button
        type="button"
        onClick={() => goTo(1)}
        className="btn-glossy-pink px-6 py-2.5 text-sm absolute bottom-5 left-1/2 -translate-x-1/2"
      >
        Buka menu
      </button>
    </div>,

    // 1: Apa sih Moli itu?
    <div key="p1" className="text-center space-y-3">
      <h2 className="font-display-moli text-2xl sm:text-3xl text-[#783C48] pt-1">
        Apa sih Moli itu?
      </h2>
      <div className="w-36 mx-auto animate-moli-float">
        <img
          src="/assets/brand/moli-confused.png"
          alt="Moli kebingungan"
          className="w-full h-auto drop-shadow-[0_6px_6px_rgba(120,60,72,0.22)]"
        />
      </div>
      <p className="text-sm font-bold text-[#4A5529]">Hmm, Moli itu apa ya?</p>
      <p className="text-xs sm:text-sm text-[#783C48]/80">
        Balik halaman, nanti Moli ceritakan siapa dia.
      </p>
    </div>,

    // 2: Filosofi Maskot Moli (Full 6 filosofi asli)
    <div key="p2" className="space-y-2 text-xs text-[#783C48]">
      <h2 className="font-display-moli text-2xl text-[#783C48] text-center">
        Filosofi Maskot Moli
      </h2>
      <img
        src="/assets/ebook/moli.png"
        alt="Maskot Moli, ikan belida pink dengan bunga di kepala"
        className="w-24 mx-auto drop-shadow-[0_6px_6px_rgba(120,60,72,0.22)]"
      />
      <div className="border-l-4 border-[#FFA6AD] pl-2.5">
        <b className="text-[#4A5529]">Belida versi baru.</b> Ikan belida dulu jadi jantung
        kuliner Palembang, bahan andalan model dan pempek turun-temurun, sebelum patin
        lebih umum dipakai. Moli hadir sebagai belida versi baru yang tampil kekinian,
        supaya cerita lama ini kembali dikenal dan terasa dekat.
      </div>
      <div className="border-l-4 border-[#FFA6AD] pl-2.5">
        <b className="text-[#4A5529]">Pink dan hijau mint.</b> Pink lembut mengingatkan
        pada kuah merah udang, ciri khas yang membuat MODELicious beda. Gradasi pink tua
        ke muda menggambarkan usaha yang makin matang. Hijau melambangkan kesegaran
        bahan-bahan alami.
      </div>
      <div className="border-l-4 border-[#FFA6AD] pl-2.5">
        <b className="text-[#4A5529]">Bunga di kepala.</b> Mahkota Moli, tanda bahwa
        kuliner tradisional bisa mekar bersama teknologi lewat website dan QRIS. Pita
        kecilnya mewakili kerapian dan kepedulian, dari pelayanan sampai kemasan yang
        menjaga kuah tetap aman sampai ke tangan pelanggan.
      </div>
      <div className="border-l-4 border-[#FFA6AD] pl-2.5">
        <b className="text-[#4A5529]">Mata besar dan berbinar.</b> Jendela kreativitas dan
        visi. Dari sana Moli membaca peluang: selera anak muda, kebiasaan bayar nontunai,
        dan menu baru seperti varian, topping, atau paket hemat.
      </div>
      <div className="border-l-4 border-[#FFA6AD] pl-2.5">
        <b className="text-[#4A5529]">Sirip.</b> Sirip dada yang terangkat mencerminkan
        keramahan dan kolaborasi dengan UMKM, komunitas, dan kampus. Garis halus dan
        susunan berlapis menggambarkan ketelitian menjaga rasa dan kerja tim yang saling
        melengkapi.
      </div>
      <div className="border-l-4 border-[#FFA6AD] pl-2.5">
        <b className="text-[#4A5529]">Ekor tiga lapis.</b> Melambangkan rasa, inovasi, dan
        pelayanan, tiga daya yang mendorong kami melaju, menembus pasar baru, dan terus
        tumbuh.
      </div>
    </div>,

    // 3: Menu & Harga (Synced with catalog/API)
    <div key="p3" className="space-y-3 text-sm text-[#783C48]">
      <span className="inline-block bg-[#FAEBCC] text-[#783C48] rounded-xl px-3.5 py-0.5 font-bold text-base shadow-[3px_3px_0_#CEDA92,5px_5px_0_#FFA6AD]">
        Menu &amp; Harga
      </span>

      <div className="bg-[#FAEBCC] rounded-2xl p-3 flex items-start justify-between gap-2">
        <div>
          <div className="font-bold text-[#4A5529]">{product.name}</div>
          <div className="text-xs text-[#783C48]/80">{product.description}</div>
        </div>
        <div className="font-bold text-[#783C48] shrink-0">
          {formatRupiah(product.price)}
        </div>
      </div>

      <div className="divide-y-2 divide-dotted divide-[#FFA6AD]">
        {toppings.map((t) => (
          <div key={t.id} className="py-2 flex items-center justify-between gap-2">
            <div>
              <div className="font-bold text-[#4A5529] text-sm">{t.name}</div>
              <div className="text-xs text-[#783C48]/80">{t.description}</div>
            </div>
            <div className="font-bold text-[#783C48] text-sm">
              +{formatRupiah(t.price)}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <Link href="/products" className="btn-glossy-pink px-4 py-2 text-xs w-full">
          <ShoppingBag className="w-4 h-4" />
          <span>Pesan di Our Products</span>
        </Link>
      </div>
    </div>,

    // 4: Isi Modelicious (Full 3 details asli)
    <div key="p4" className="space-y-2 text-xs text-[#783C48]">
      <h2 className="font-display-moli text-2xl text-[#783C48]">Isi Modelicious</h2>
      <p>Semua bahan kami tulis lengkap supaya kamu tenang saat memilih.</p>

      <details open className="border-2 border-[#CEDA92] rounded-xl p-2 bg-[#FFFDF8]">
        <summary className="font-bold text-[#4A5529] cursor-pointer">
          Adonan model (±6–8 buah)
        </summary>
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          <li>250 g daging ikan tenggiri giling</li>
          <li>150–175 g tepung sagu/tapioka</li>
          <li>100 ml air es</li>
          <li>1 sdt garam, ½ sdt gula, ½ sdt kaldu bubuk (opsional)</li>
          <li>2 siung bawang putih, dihaluskan</li>
          <li>6–8 tahu putih, dibelah dan dikeruk sebagai wadah isian</li>
          <li>Minyak untuk menggoreng</li>
        </ul>
      </details>

      <details className="border-2 border-[#CEDA92] rounded-xl p-2 bg-[#FFFDF8]">
        <summary className="font-bold text-[#4A5529] cursor-pointer">
          Kuah merah udang
        </summary>
        <p className="font-bold text-[#783C48] mt-1">Bahan utama</p>
        <ul className="list-disc pl-5 space-y-0.5">
          <li>250 g udang segar (kepala dan kulit untuk kaldu)</li>
          <li>1 liter air, 2 tomat merah, 3 sdm minyak untuk menumis</li>
        </ul>
        <p className="font-bold text-[#783C48] mt-1">Bumbu halus</p>
        <ul className="list-disc pl-5 space-y-0.5">
          <li>6 bawang merah, 4 bawang putih</li>
          <li>5–8 cabai merah keriting, 2 cabai merah besar</li>
          <li>2 kemiri; kunyit 2 cm dan terasi bakar (opsional)</li>
        </ul>
        <p className="font-bold text-[#783C48] mt-1">Bumbu cemplung</p>
        <ul className="list-disc pl-5 space-y-0.5">
          <li>2 serai, 3 daun jeruk, 2 cm lengkuas</li>
          <li>1 sdt asam jawa atau jeruk nipis, 1 sdt gula merah/pasir</li>
          <li>Garam, merica, kaldu udang bubuk (opsional)</li>
        </ul>
      </details>

      <details className="border-2 border-[#CEDA92] rounded-xl p-2 bg-[#FFFDF8]">
        <summary className="font-bold text-[#4A5529] cursor-pointer">Pelengkap</summary>
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          <li>Mi kuning atau bihun rebus</li>
          <li>Telur rebus, bawang goreng</li>
          <li>Daun bawang dan seledri</li>
          <li>Jeruk kunci/limau</li>
          <li>Sambal atau cabai rawit rebus</li>
          <li>Timun serut (opsional)</li>
        </ul>
      </details>

      <div className="bg-[#FAEBCC] rounded-xl p-2.5">
        <b>Rahasia gurihnya:</b> kepala dan kulit udang ditumis bersama bumbu halus,
        direbus, lalu disaring. Kaldu ini bikin kuah lebih gurih dan harum.
      </div>
    </div>,

    // 5: Bayar lewat QRIS (Non-scannable demo placeholder)
    <div key="p5" className="space-y-3 text-center text-sm text-[#783C48]">
      <h2 className="font-display-moli text-2xl text-[#783C48]">Bayar lewat QRIS</h2>
      <p className="text-xs text-[#783C48]/85">
        Pembayaran nyata belum aktif pada mode demo. Pemesanan dan simulasi checkout
        dilakukan melalui halaman pemesanan website.
      </p>
      <div className="mx-auto w-44 rounded-2xl border-[3px] border-dashed border-[#FFA6AD] bg-[#FFFDF8] flex flex-col items-center justify-center p-4 text-[#783C48]">
        <QrCode className="w-16 h-16 text-[#783C48]/70 mb-1.5" />
        <span className="text-xs font-bold">Placeholder Non-Scannable</span>
        <span className="text-[11px] text-[#783C48]/75 mt-0.5">
          QRIS resmi menunggu verifikasi merchant
        </span>
      </div>
      <div className="flex flex-col gap-2 pt-1">
        <Link href="/products" className="btn-glossy-pink px-5 py-2 text-xs">
          Pesan via Our Products
        </Link>
        <Link href="/checkout" className="btn-cream-pill px-5 py-2 text-xs">
          Ke Checkout Demo
        </Link>
      </div>
    </div>,

    // 6: Terima kasih
    <div
      key="p6"
      className="text-center space-y-3 flex flex-col items-center justify-center h-full"
    >
      <h2 className="font-display-moli text-3xl text-[#783C48]">Terima kasih!</h2>
      <div className="relative w-40 mx-auto animate-moli-float">
        <span className="absolute -top-2 -left-4 bg-[#FFFDF8] border-2 border-[#FFA6AD] text-[#783C48] rounded-xl px-2.5 py-0.5 text-xs font-bold shadow">
          Dadah, sampai jumpa!
        </span>
        <img
          src="/assets/ebook/pose.png"
          alt="Moli melambaikan sirip"
          className="w-full h-auto drop-shadow-[0_6px_5px_rgba(120,60,72,0.22)]"
        />
      </div>
      <p className="text-xs text-[#783C48]/90">
        Selamat menikmati Modelicious. Kuliner tradisional, rasa baru, cara pesan yang
        kekinian.
      </p>
      <p className="text-xs font-bold text-[#4A5529]">Instagram: {instagram}</p>
    </div>,
  ];

  const sheets = isMobile
    ? pages.map((p, idx) => ({
        front: p,
        back: null as React.ReactNode,
        isCover: idx === 0,
      }))
    : [
        { front: pages[0], back: pages[1], isCover: true },
        { front: pages[2], back: pages[3], isCover: false },
        { front: pages[4], back: pages[5], isCover: false },
        { front: pages[6], back: null as React.ReactNode, isCover: false },
      ];

  const activeTabIndex = TABS.reduce((acc, t, idx) => {
    return pageToSheet(t.page, isMobile) <= sheetIndex ? idx : acc;
  }, 0);

  return (
    <div className="flex flex-col items-center">
      {/* 3D Flipbook Stage */}
      <div
        className="relative w-full flex items-center justify-center my-2 min-h-[460px] sm:min-h-[540px]"
        onTouchStart={(e) => {
          touchStart.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          };
        }}
        onTouchEnd={(e) => {
          if (!touchStart.current) return;
          const dx = e.changedTouches[0].clientX - touchStart.current.x;
          const dy = e.changedTouches[0].clientY - touchStart.current.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) {
            goTo(sheetIndex + (dx < 0 ? 1 : -1));
          }
          touchStart.current = null;
        }}
      >
        <div
          className="relative transition-transform duration-700 ease-in-out"
          style={{
            width: isMobile ? "min(90vw, 380px)" : "min(44vw, 390px)",
            height: isMobile ? "min(128vw, 520px)" : "min(62vw, 540px)",
            perspective: "2400px",
            transform: isMobile
              ? "none"
              : sheetIndex === 0
              ? "translateX(0%)"
              : "translateX(50%)",
          }}
        >
          {sheets.map((sheet, i) => {
            const flipped = i < sheetIndex;
            const zIndex = flipped ? i + 1 : sheets.length - i;
            return (
              <div
                key={i}
                className="absolute inset-0 transition-transform duration-700 ease-in-out"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: flipped ? "rotateY(-180deg)" : "rotateY(0deg)",
                  zIndex,
                  visibility: isMobile && flipped ? "hidden" : "visible",
                }}
              >
                <div
                  className={`absolute inset-0 overflow-y-auto bg-[#FFFDF8] border-[7px] border-[#CEDA92] shadow-[inset_0_0_0_3px_#FFFDF8,inset_0_0_0_5px_#FFA6AD,0_10px_22px_rgba(120,60,72,0.2)] ${
                    sheet.isCover ? "p-0 bg-[#FFC6CB]" : "p-4 sm:p-5"
                  }`}
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    borderRadius: isMobile ? "20px" : "4px 20px 20px 4px",
                  }}
                >
                  {sheet.front}
                </div>

                {!isMobile && (
                  <div
                    className="absolute inset-0 overflow-y-auto bg-[#FFFDF8] border-[7px] border-[#CEDA92] p-4 sm:p-5 shadow-[inset_0_0_0_3px_#FFFDF8,inset_0_0_0_5px_#FFA6AD,0_10px_22px_rgba(120,60,72,0.2)]"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      borderRadius: "20px 4px 4px 20px",
                    }}
                  >
                    {sheet.back || (
                      <div className="h-full flex items-center justify-center text-xs text-[#783C48]/70">
                        Modelicious E-Book
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls */}
      <nav
        aria-label="Navigasi flip book"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-4"
      >
        <button
          type="button"
          onClick={() => goTo(sheetIndex - 1)}
          disabled={sheetIndex === 0}
          aria-label="Halaman sebelumnya"
          className="w-10 h-10 rounded-full bg-[#A4B14A] text-[#FFFDF8] flex items-center justify-center disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-wrap gap-1.5 justify-center">
          {TABS.map((t, idx) => (
            <button
              key={t.key}
              type="button"
              onClick={() => goTo(pageToSheet(t.page, isMobile))}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-heading-moli font-semibold border-2 cursor-pointer transition-colors ${
                idx === activeTabIndex
                  ? "bg-[#FFFDF8] border-[#FFA6AD] text-[#783C48]"
                  : "bg-[#FFFDF8]/80 border-transparent text-[#4A5529] hover:border-[#CEDA92]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(sheetIndex + 1)}
          disabled={sheetIndex === totalSheets}
          aria-label="Halaman berikutnya"
          className="w-10 h-10 rounded-full bg-[#A4B14A] text-[#FFFDF8] flex items-center justify-center disabled:opacity-35 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </nav>
    </div>
  );
}
