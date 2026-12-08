import React from "react";
import Link from "next/link";
import { Instagram, Phone, ShoppingBag, BookOpen, Sparkles, MessageCircle } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="relative mt-16 bg-[#FFFDF8] overflow-hidden">
      {/* Wave Divider */}
      <div className="w-full overflow-hidden leading-none bg-[#FAEBCC]">
        <img
          src="/assets/decorations/wave-divider.svg"
          alt=""
          aria-hidden="true"
          className="w-full h-8 sm:h-10 object-cover"
        />
      </div>

      {/* Subtle decorative flowers */}
      <img
        src="/assets/decorations/flower-pink.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-8 w-14 opacity-55"
      />
      <img
        src="/assets/decorations/flower-blush.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-8 w-16 opacity-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Brand & Moli Waving */}
        <div className="md:col-span-5 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <img
            src="/assets/brand/moli-waving.png"
            alt="Moli melambaikan tangan"
            className="w-28 h-auto object-contain shrink-0 drop-shadow-[0_6px_8px_rgba(120,60,72,0.18)]"
          />
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <img
                src="/assets/brand/logo-ebook-transparent.png"
                alt="Modelicious"
                className="h-11 w-auto"
              />
            </div>
            <p className="font-display-moli text-xl text-[#783C48] mb-1">
              Raso Maknyus, Nagih Terus!
            </p>
            <p className="text-sm text-[#783C48]/85 leading-relaxed">
              Kuliner khas Palembang dengan sentuhan playful pastel bersama Moli, maskot
              ikan belida pink.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAEBCC] border border-[#FFC6CB] text-xs font-semibold text-[#783C48]">
              <span>See you again!</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-4 grid grid-cols-2 gap-3 text-sm">
          <div className="space-y-2">
            <h3 className="font-heading-moli font-bold text-[#4A5529] uppercase text-xs tracking-wider">
              Jelajahi
            </h3>
            <ul className="space-y-1.5 text-[#783C48]">
              <li>
                <Link href="/products" className="inline-flex items-center gap-1.5 hover:underline">
                  <ShoppingBag className="w-3.5 h-3.5" /> Our Products
                </Link>
              </li>
              <li>
                <Link href="/ebook" className="inline-flex items-center gap-1.5 hover:underline">
                  <BookOpen className="w-3.5 h-3.5" /> E-Book
                </Link>
              </li>
              <li>
                <Link href="/spin" className="inline-flex items-center gap-1.5 hover:underline">
                  <Sparkles className="w-3.5 h-3.5" /> Spin Wheel
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:underline">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-heading-moli font-bold text-[#4A5529] uppercase text-xs tracking-wider">
              Pelanggan
            </h3>
            <ul className="space-y-1.5 text-[#783C48]">
              <li>
                <Link href="/cart" className="hover:underline">
                  Keranjang Belanja
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:underline">
                  Lacak Pesanan
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:underline">
                  Akun &amp; Voucher
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center gap-1.5 hover:underline">
                  <MessageCircle className="w-3.5 h-3.5" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & WhatsApp */}
        <div className="md:col-span-3 flex flex-col items-center md:items-end gap-2.5 text-sm">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFC6CB]/45 border-2 border-[#FFA6AD] text-[#783C48] font-semibold">
            <Instagram className="w-4 h-4 text-[#783C48]" />
            <span>{DEFAULT_SITE_SETTINGS.instagram}</span>
          </div>
          <a
            href={DEFAULT_SITE_SETTINGS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CEDA92]/55 border-2 border-[#A4B14A] text-[#4A5529] font-semibold text-xs hover:bg-[#CEDA92] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>WhatsApp: +62 853-5360-6310</span>
          </a>
          <p className="text-[11px] text-[#783C48]/70 text-center md:text-right">
            Akun Instagram menunggu verifikasi final tim.
          </p>
        </div>
      </div>

      <div className="bg-[#FAEBCC]/80 border-t border-[#FFC6CB]/60 py-3 px-4 text-center text-xs text-[#783C48]/80">
        © {new Date().getFullYear()} Modelicious · Kuliner Khas Palembang.
      </div>
    </footer>
  );
}
