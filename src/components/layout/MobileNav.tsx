"use client";

import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface MobileNavProps {
  open: boolean;
  pathname: string;
  links: NavItem[];
  onClose: () => void;
}

export function MobileNav({ open, pathname, links, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="lg:hidden mt-2 max-w-md ml-auto bg-[#FFFDF8] border-2 border-[#FFC6CB] rounded-3xl p-4 shadow-[0_12px_32px_rgba(120,60,72,0.18)] pointer-events-auto">
      <nav className="flex flex-col gap-1.5" aria-label="Navigasi mobile">
        {links.map((link) => {
          const Icon = link.icon;
          const active =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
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
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl font-heading-moli font-semibold text-sm text-[#4A5529] hover:bg-[#CEDA92]/40"
        >
          Lacak Pesanan
        </Link>
        <Link
          href="/account"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl font-heading-moli font-semibold text-sm text-[#4A5529] hover:bg-[#CEDA92]/40"
        >
          Akun &amp; Voucher Saya
        </Link>
      </nav>
    </div>
  );
}
