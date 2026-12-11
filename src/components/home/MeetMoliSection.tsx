import React from "react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";

export function MeetMoliSection() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-[#FFC6CB]/25">
      <div data-reveal className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex justify-center">
          <MoliCompanion
            expression="happy"
            bubble="Hi! Welcome to Modelicious!"
            size="lg"
            bubblePosition="top"
          />
        </div>

        <div className="md:col-span-7 space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-[#FFFDF8] border border-[#FFA6AD] text-[#783C48] font-heading-moli font-bold text-xs uppercase tracking-wider">
            Meet Moli &amp; Filosofi Budaya
          </span>
          <h2 className="font-display-moli text-3xl sm:text-4xl text-[#783C48]">
            Kenalan dengan Moli, Si Ikan Belida Pink!
          </h2>
          <p className="text-sm sm:text-base text-[#783C48]/90 leading-relaxed">
            Ikan belida adalah simbol budaya kuliner Palembang yang melegenda. Moli hadir
            sebagai <strong>belida versi baru</strong>—sahabat visual yang ramah dan
            membawa semangat inovasi serta pelayanan hangat bagi generasi muda.
          </p>
          <p className="text-xs sm:text-sm text-[#4A5529] font-semibold bg-[#FFFDF8] px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92]">
            Catatan bahan: Ikan belida adalah inspirasi karakter Moli, bukan bahan menu.
            Produk Model Kuah Merah Udang menggunakan ikan tenggiri giling sesuai data
            resep saat ini.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="bg-[#FFFDF8] p-3.5 rounded-2xl border-2 border-[#FFC6CB]">
              <strong className="text-[#783C48] block mb-0.5">Pink &amp; Hijau Mint</strong>
              Pink melambangkan kuah merah udang khas Modelicious, hijau melambangkan
              kesegaran bahan alami.
            </div>
            <div className="bg-[#FFFDF8] p-3.5 rounded-2xl border-2 border-[#CEDA92]">
              <strong className="text-[#4A5529] block mb-0.5">
                Bunga &amp; Ekor 3 Lapis
              </strong>
              Kuliner tradisional yang mekar bersama teknologi, ditopang rasa, inovasi,
              dan pelayanan.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
