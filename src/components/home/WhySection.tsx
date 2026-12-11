import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const BENEFITS = [
  {
    title: "Local Taste",
    desc: "Model ikan tenggiri isi tahu berpadu kuah merah udang khas Palembang dengan resep yang ditulis transparan.",
    icon: "/assets/icons/fish.svg",
    cardClass: "moli-card",
    iconBg: "bg-[#FFC6CB]/55",
    titleColor: "text-[#783C48]",
  },
  {
    title: "Interactive Menu",
    desc: "Kenali filosofi Moli dan rincian bahan lewat E-Book flip 3D, serta coba permainan Spin Wheel promo.",
    icon: "/assets/icons/book.svg",
    cardClass: "moli-card-olive",
    iconBg: "bg-[#CEDA92]/60",
    titleColor: "text-[#4A5529]",
  },
  {
    title: "Easy Ordering",
    desc: "Pilih topping sesuai selera, atur jumlah porsi, dan lihat perhitungan total harga secara langsung dari ponsel.",
    icon: "/assets/icons/qr.svg",
    cardClass: "moli-card",
    iconBg: "bg-[#FAEBCC] border border-[#FFA6AD]",
    titleColor: "text-[#783C48]",
  },
];

export function WhySection() {
  return (
    <section className="py-14 px-4 sm:px-6 bg-[#FAEBCC]">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeading
          eyebrow="Why Modelicious?"
          title="Tradisi Palembang dalam Dunia Moli"
        />

        <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              data-stagger-item
              className={`${b.cardClass} p-6 text-center space-y-3 hover:-translate-y-1 transition-transform`}
            >
              <div
                className={`w-14 h-14 mx-auto rounded-2xl ${b.iconBg} flex items-center justify-center`}
              >
                <img src={b.icon} alt="" aria-hidden="true" className="w-7 h-7" />
              </div>
              <h3 className={`font-heading-moli font-bold text-xl ${b.titleColor}`}>
                {b.title}
              </h3>
              <p className="text-sm text-[#783C48]/85 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
