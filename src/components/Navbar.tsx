"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ShoppingBag,
  BookOpen,
  Star,
  Sparkles,
  MessageCircle,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Our Products", icon: ShoppingBag },
  { href: "/ebook", label: "E-Book", icon: BookOpen },
  { href: "/reviews", label: "Reviews", icon: Star },
  { href: "/spin", label: "Spin Wheel", icon: Sparkles },
  { href: "/contact", label: "Contact Us", icon: MessageCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 pointer-events-auto">
        {/* Left: Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 bg-[#FFFDF8]/95 backdrop-blur-md px-3 py-1.5 rounded-full border-2 border-[#FFC6CB] shadow-[0_4px_12px_rgba(120,60,72,0.1)] hover:scale-[1.02] transition-transform"
          aria-label="Modelicious Home"
        >
          <img
            src="/assets/brand/logo-ebook-transparent.png"
            alt="Modelicious Logo"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Center: Floating Pill Nav (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1 bg-[#FFFDF8]/95 backdrop-blur-md px-2.5 py-1.5 rounded-full border-2 border-[#FFC6CB] shadow-[0_4px_16px_rgba(120,60,72,0.1)]"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-heading-moli font-semibold transition-all ${
                  active
                    ? "bg-[#FFC6CB] text-[#783C48] shadow-[0_2px_0_#FFA6AD]"
                    : "text-[#783C48]/85 hover:bg-[#FAEBCC]/70 hover:text-[#783C48]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Cart, Account, Mobile Menu */}
        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFDF8]/95 backdrop-blur-md border-2 border-[#FFC6CB] text-[#783C48] shadow-[0_4px_12px_rgba(120,60,72,0.1)] hover:bg-[#FFC6CB]/30 transition-colors"
            aria-label={`Keranjang belanja (${totalItems} item)`}
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#F0494D] text-white text-xs font-bold flex items-center justify-center border-2 border-[#FFFDF8]">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFDF8]/95 backdrop-blur-md border-2 border-[#CEDA92] text-[#4A5529] shadow-[0_4px_12px_rgba(74,85,41,0.1)] hover:bg-[#CEDA92]/40 transition-colors"
            aria-label="Akun & Riwayat Pesanan"
          >
            <User className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFDF8]/95 backdrop-blur-md border-2 border-[#FFC6CB] text-[#783C48] shadow-[0_4px_12px_rgba(120,60,72,0.1)]"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-md ml-auto bg-[#FFFDF8] border-2 border-[#FFC6CB] rounded-3xl p-4 shadow-[0_12px_32px_rgba(120,60,72,0.18)] pointer-events-auto">
          <nav className="flex flex-col gap-1.5" aria-label="Navigasi mobile">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl font-heading-moli font-semibold text-base transition-colors ${
                    active
                      ? "bg-[#FFC6CB]/70 text-[#783C48]"
                      : "text-[#783C48] hover:bg-[#FAEBCC]/70"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <div className="h-px bg-[#FFC6CB]/60 my-1.5" />
            <Link
              href="/orders"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-2xl font-heading-moli font-semibold text-sm text-[#4A5529] hover:bg-[#CEDA92]/40"
            >
              Lacak Pesanan
            </Link>
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-2xl font-heading-moli font-semibold text-sm text-[#4A5529] hover:bg-[#CEDA92]/40"
            >
              Akun & Voucher Saya
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
