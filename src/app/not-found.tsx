import React from "react";
import Link from "next/link";
import { MoliCompanion } from "@/components/brand/MoliCompanion";

export default function NotFound() {
  return (
    <div className="bg-gingham-pink min-h-[75vh] flex flex-col items-center justify-center px-4 py-16 text-center space-y-5">
      <MoliCompanion
        expression="confused"
        bubble="Ups! Halaman yang kamu cari tidak ketemu, nih."
        size="lg"
        bubblePosition="top"
      />
      <Link href="/" className="btn-glossy-pink px-7 py-3 text-base">
        Kembali ke Home
      </Link>
    </div>
  );
}
