"use client";

import React, { useState } from "react";
import { Star, Send, ImagePlus, CheckCircle2 } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DemoBanner } from "@/components/DemoBanner";
import { isNonEmpty } from "@/lib/validation";

const ASPECT_OPTIONS = ["Rasa", "Kemasan", "Pelayanan", "Kemudahan Pemesanan"];

interface SimulatedReview {
  customerName: string;
  orderNumber: string;
  rating: number;
  aspects: string[];
  comment: string;
  photoPreviewUrl: string | null;
}

export default function ReviewsPage() {
  // Real brand stats start at empty (0 real reviews in Phase 1-2)
  const realTotal = 0;
  const realAverage = "— / 5";

  const [orderNumber, setOrderNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState(5);
  const [aspects, setAspects] = useState<string[]>(["Rasa"]);
  const [comment, setComment] = useState("");
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [simulatedList, setSimulatedList] = useState<SimulatedReview[]>([]);
  const [simSuccess, setSimSuccess] = useState<string | null>(null);

  const toggleAspect = (asp: string) => {
    setAspects((prev) =>
      prev.includes(asp) ? prev.filter((a) => a !== asp) : [...prev, asp]
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPhotoPreviewUrl(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSimSuccess(null);

    if (!isNonEmpty(customerName)) {
      setFormError("Nama wajib diisi.");
      return;
    }
    if (!isNonEmpty(comment) || comment.trim().length < 5) {
      setFormError("Komentar minimal 5 karakter.");
      return;
    }
    if (rating < 1 || rating > 5) {
      setFormError("Rating harus antara 1 sampai 5 bintang.");
      return;
    }

    // Mode demo: tidak mengirim atau menyimpan data secara persisten ke server
    const newSim: SimulatedReview = {
      customerName: customerName.trim(),
      orderNumber: orderNumber.trim(),
      rating,
      aspects,
      comment: comment.trim(),
      photoPreviewUrl,
    };

    setSimulatedList((prev) => [newSim, ...prev]);
    setSimSuccess(
      "Simulasi berhasil: ulasan ditampilkan sementara di sesi ini dan tidak dikirim atau disimpan ke server."
    );
    setOrderNumber("");
    setCustomerName("");
    setComment("");
    setPhotoPreviewUrl(null);
  };

  return (
    <div className="bg-gingham-green min-h-[80vh] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFC6CB] text-[#783C48] text-xs font-bold uppercase tracking-wider mb-2">
              Customer Feedback
            </span>
            <h1 className="font-display-moli text-3xl sm:text-5xl text-[#4A5529]">
              Sweet Words from Our Foodies!
            </h1>
            <p className="text-sm sm:text-base text-[#783C48] font-semibold mt-1">
              Your happiness makes Moli happy, too.
            </p>
          </div>
          <MoliCompanion
            expression="loving"
            bubble="Tell me what you think!"
            size="sm"
          />
        </div>

        <DemoBanner detail="Halaman ulasan berjalan dalam mode demo lokal. Form tidak mengirim atau menyimpan data ke server, dan badge Verified Purchase belum aktif." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Summary Rating & Distribution */}
          <div className="lg:col-span-5 space-y-5">
            <div className="moli-card p-6 space-y-5">
              <div className="text-center border-b border-[#FFC6CB] pb-4">
                <div className="font-display-moli text-5xl text-[#783C48]">
                  {realAverage}
                </div>
                <div
                  className="flex justify-center gap-1 my-2 text-[#FFA6AD]"
                  aria-label="Belum ada rating nyata"
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5" />
                  ))}
                </div>
                <p className="text-xs text-[#783C48]/80 font-semibold">
                  {realTotal} ulasan pelanggan nyata
                </p>
              </div>

              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-2 text-xs">
                    <span className="w-8 font-bold text-[#783C48]">{star} ★</span>
                    <div className="flex-1 h-2.5 rounded-full bg-[#FAEBCC] overflow-hidden">
                      <div className="h-full bg-[#FFA6AD] rounded-full w-0" />
                    </div>
                    <span className="w-6 text-right text-[#783C48]/75">0</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Empty State / Simulated Preview & Interactive Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Real Empty State */}
            <div className="moli-card p-6 text-center space-y-3">
              <p className="font-heading-moli font-bold text-base text-[#783C48]">
                Belum ada ulasan pelanggan nyata.
              </p>
              <p className="text-xs text-[#783C48]/80 max-w-md mx-auto">
                Modelicious tidak membuat rating atau testimoni palsu. Ulasan terverifikasi
                akan muncul di sini setelah backend transaksi aktif.
              </p>
            </div>

            {/* Simulated Demo Submissions (explicitly separated) */}
            {simulatedList.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4A5529]">
                  Preview Simulasi Lokal (Tidak Memengaruhi Rating Nyata)
                </p>
                {simulatedList.map((sim, idx) => (
                  <div key={idx} className="moli-card-olive p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-heading-moli font-bold text-[#783C48]">
                          {sim.customerName}
                        </span>
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAEBCC] border border-[#FFC6CB] text-[#783C48] font-semibold">
                          Simulasi Demo (Belum Terverifikasi)
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#783C48]">
                        {sim.rating} / 5 ★
                      </span>
                    </div>
                    <p className="text-sm text-[#783C48]/90">{sim.comment}</p>
                    {sim.photoPreviewUrl && (
                      <img
                        src={sim.photoPreviewUrl}
                        alt="Preview foto ulasan lokal"
                        className="w-28 h-28 object-cover rounded-xl border border-[#CEDA92]"
                      />
                    )}
                    {sim.aspects.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {sim.aspects.map((a) => (
                          <span
                            key={a}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FFFDF8] border border-[#CEDA92] text-[#4A5529]"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Interactive Review Form */}
            <form onSubmit={handleSubmit} className="moli-card p-6 space-y-4">
              <h2 className="font-heading-moli font-bold text-xl text-[#783C48]">
                Coba Form Ulasan (Mode Demo)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#4A5529]" htmlFor="rev-name">
                    Nama Kamu *
                  </label>
                  <input
                    id="rev-name"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama panggilan"
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#4A5529]" htmlFor="rev-order">
                    Nomor Pesanan (Opsional di Demo)
                  </label>
                  <input
                    id="rev-order"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="Untuk Verified Purchase mendatang"
                    className="w-full px-3.5 py-2 rounded-xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                  />
                </div>
              </div>

              {/* Accessible Star Rating */}
              <div className="space-y-1">
                <span id="rating-label" className="block text-xs font-bold text-[#4A5529]">
                  Rating *
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="rating-label"
                  className="flex gap-1.5"
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={rating === s}
                      aria-label={`${s} bintang`}
                      onClick={() => setRating(s)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                          e.preventDefault();
                          setRating(Math.min(5, rating + 1));
                        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                          e.preventDefault();
                          setRating(Math.max(1, rating - 1));
                        }
                      }}
                      className="p-1.5 rounded-lg hover:bg-[#FAEBCC] focus-visible:outline-2 focus-visible:outline-[#783C48] cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          s <= rating
                            ? "fill-[#FFA6AD] text-[#783C48]"
                            : "text-[#FFC6CB]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-[#4A5529]">
                  Aspek yang dinilai:
                </span>
                <div className="flex flex-wrap gap-2">
                  {ASPECT_OPTIONS.map((asp) => {
                    const active = aspects.includes(asp);
                    return (
                      <button
                        key={asp}
                        type="button"
                        onClick={() => toggleAspect(asp)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                          active
                            ? "bg-[#FFC6CB] border-[#783C48] text-[#783C48]"
                            : "bg-[#FFFDF8] border-[#CEDA92] text-[#4A5529]"
                        }`}
                      >
                        {asp}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#4A5529]" htmlFor="rev-comment">
                  Komentar *
                </label>
                <textarea
                  id="rev-comment"
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Bagaimana rasa kuah merah udangnya?"
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-[#CEDA92] bg-[#FFFDF8] text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#4A5529]" htmlFor="rev-photo">
                  Foto Produk (Opsional — preview lokal)
                </label>
                <label
                  htmlFor="rev-photo"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-[#CEDA92] bg-[#FFFDF8] text-xs font-semibold text-[#4A5529] cursor-pointer hover:border-[#A4B14A]"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Pilih Foto untuk Preview Lokal</span>
                </label>
                <input
                  id="rev-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                {photoPreviewUrl && (
                  <img
                    src={photoPreviewUrl}
                    alt="Preview foto ulasan"
                    className="w-24 h-24 object-cover rounded-xl border border-[#FFC6CB] mt-2"
                  />
                )}
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-[#FFC6CB]/70 text-[#783C48] text-xs font-bold">
                  {formError}
                </div>
              )}

              {simSuccess && (
                <div className="p-3 rounded-xl bg-[#CEDA92]/60 text-[#4A5529] text-xs font-semibold flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{simSuccess}</span>
                </div>
              )}

              <button type="submit" className="btn-glossy-pink w-full py-3 text-sm">
                <Send className="w-4 h-4" />
                <span>Simulasikan Kirim Ulasan</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
