"use client";

import React, { useState } from "react";
import { Instagram, MapPin, Clock, Phone, Send, ChevronDown } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import { CONTACT_FAQS, DEFAULT_SITE_SETTINGS } from "@/data/catalog";
import { isNonEmpty } from "@/lib/validation";

export default function ContactPage() {
  const settings = DEFAULT_SITE_SETTINGS;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState("Pertanyaan Produk");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!isNonEmpty(name) || !isNonEmpty(contact) || !isNonEmpty(message)) {
      setStatus({ type: "err", text: "Nama, kontak, dan isi pesan wajib diisi." });
      return;
    }

    // Mode demo: tidak mengirim, menyimpan data kontak pribadi, atau membuka layanan eksternal
    setStatus({
      type: "ok",
      text: "Simulasi berhasil — pesan belum dikirim.",
    });
    setName("");
    setContact("");
    setMessage("");
  };

  return (
    <div className="bg-gingham-pink min-h-[80vh] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#CEDA92] text-[#4A5529] text-xs font-bold uppercase tracking-wider mb-2">
              Get in Touch
            </span>
            <h1 className="font-display-moli text-3xl sm:text-5xl text-[#783C48]">
              Say Hello to Moli!
            </h1>
            <p className="text-sm sm:text-base text-[#4A5529] font-semibold mt-1">
              We&apos;d love to hear from you.
            </p>
          </div>
          <MoliCompanion
            expression="waving"
            bubble="See you again!"
            size="sm"
          />
        </div>

        <DemoBanner detail="Formulir kontak ini berjalan dalam mode demo dan tidak mengirim atau menyimpan data kontak pribadi ke server." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Pastel Info Cards & FAQ */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="moli-card p-4 flex items-start gap-3 text-sm">
                <Instagram className="w-5 h-5 text-[#783C48] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#4A5529]">Instagram</strong>
                  <span className="text-[#783C48] font-semibold">
                    {settings.instagram}{" "}
                    <span className="text-xs font-normal text-[#783C48]/75">
                      (belum diverifikasi)
                    </span>
                  </span>
                </div>
              </div>

              <div className="moli-card-olive p-4 flex items-start gap-3 text-sm">
                <Phone className="w-5 h-5 text-[#4A5529] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#4A5529]">WhatsApp</strong>
                  <a
                    href={settings.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#783C48] font-semibold underline underline-offset-2 hover:text-[#4A5529]"
                  >
                    +62 853-5360-6310
                  </a>
                </div>
              </div>

              <div className="moli-card p-4 flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[#783C48] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#4A5529]">Find Us</strong>
                  <span className="text-[#783C48]/85">{settings.location}</span>
                </div>
              </div>

              <div className="moli-card-olive p-4 flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-[#4A5529] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#4A5529]">Opening Hours</strong>
                  <span className="text-[#783C48]/85">{settings.opening_hours}</span>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="moli-card p-6 space-y-3">
              <h2 className="font-heading-moli font-bold text-xl text-[#4A5529]">
                Pertanyaan Umum (FAQ)
              </h2>
              <div className="space-y-2">
                {CONTACT_FAQS.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#CEDA92] bg-[#FFFDF8] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : idx)}
                        aria-expanded={open}
                        className="w-full px-4 py-3 text-left font-heading-moli font-bold text-sm text-[#783C48] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-4 pb-3 text-xs text-[#783C48]/85 leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="moli-card p-6 sm:p-8 space-y-4">
              <h2 className="font-heading-moli font-bold text-2xl text-[#783C48]">
                Kirim Pesan (Simulasi Demo)
              </h2>
              <p className="text-sm text-[#783C48]/80">
                Untuk pertanyaan produk, pemesanan, kerja sama, maupun kritik &amp; saran.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="c-name" className="block text-xs font-bold text-[#4A5529]">
                    Nama *
                  </label>
                  <input
                    id="c-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama kamu"
                    className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="c-contact" className="block text-xs font-bold text-[#4A5529]">
                    Kontak (WhatsApp / Email) *
                  </label>
                  <input
                    id="c-contact"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="08xx / email@contoh.com"
                    className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="c-cat" className="block text-xs font-bold text-[#4A5529]">
                  Kategori
                </label>
                <select
                  id="c-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                >
                  <option>Pertanyaan Produk</option>
                  <option>Pemesanan</option>
                  <option>Kerja Sama</option>
                  <option>Kritik/Saran</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="c-msg" className="block text-xs font-bold text-[#4A5529]">
                  Pesan *
                </label>
                <textarea
                  id="c-msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesanmu di sini..."
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                />
              </div>

              {status && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold ${
                    status.type === "ok"
                      ? "bg-[#CEDA92]/60 text-[#4A5529]"
                      : "bg-[#FFC6CB]/70 text-[#783C48]"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <button type="submit" className="btn-glossy-pink px-7 py-3 text-base">
                <Send className="w-4 h-4" />
                <span>Simulasikan Kirim Pesan</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
