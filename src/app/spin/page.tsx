"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles, RotateCcw, Info, Copy, Check, Ticket } from "lucide-react";
import { MoliCompanion } from "@/components/brand/MoliCompanion";
import { DecorativeScene } from "@/components/brand/DecorativeScene";
import { DemoBanner } from "@/components/DemoBanner";
import { Wheel } from "@/components/spin/Wheel";
import { RewardDialog } from "@/components/spin/RewardDialog";
import { computeWheelTargetRotation } from "@/lib/wheel-math";
import { DEFAULT_REWARDS } from "@/data/catalog";

interface DemoRewardEntry {
  label: string;
  code: string;
  note: string;
}

const REWARD_NOTES: Record<string, string> = {
  "5% OFF": "Diskon 5% (simulasi demo — syarat & ketentuan perlu persetujuan tim).",
  "Free Sticker": "Stiker eksklusif Moli (hadiah promosi demo).",
  "10% OFF": "Diskon 10% (simulasi demo — syarat & ketentuan perlu persetujuan tim).",
  "Free Topping": "Usulan pengisi segmen kosong pada referensi; belum disepakati final.",
  "Lucky Voucher": "Voucher promo demo (nominal belum ditetapkan tim).",
  "Free 1 Model": "Bonus satu buah model, bukan otomatis satu porsi penuh.",
};

const SESSION_SPIN_KEY = "modelicious_demo_spin_result_v1";

export default function SpinPage() {
  const rewards = DEFAULT_REWARDS.map((r, idx) => ({
    id: idx + 1,
    label: r.label,
  }));

  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [sessionRewards, setSessionRewards] = useState<DemoRewardEntry[]>([]);
  const [wonPopup, setWonPopup] = useState<DemoRewardEntry | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    try {
      const saved = window.sessionStorage.getItem(SESSION_SPIN_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DemoRewardEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessionRewards(parsed);
          setHasSpun(true);
        }
      }
    } catch {
      // ignore corrupted sessionStorage
    }
  }, []);

  const handleSpin = () => {
    if (spinning || hasSpun) return;
    setSpinning(true);

    // Mock provider: peluang ilustratif setara (1/6) hanya untuk demonstrasi
    const selectedIndex = Math.floor(Math.random() * rewards.length);
    const chosen = rewards[selectedIndex];
    const nextRotation = computeWheelTargetRotation(
      rotation,
      selectedIndex,
      rewards.length,
      6
    );
    setRotation(nextRotation);

    const randomTag = Math.random().toString(36).slice(2, 6).toUpperCase();
    const demoResult: DemoRewardEntry = {
      label: chosen.label,
      code: `DEMO-${randomTag}`,
      note: REWARD_NOTES[chosen.label] || "Hadiah simulasi demo.",
    };

    const durationMs = reducedMotion ? 180 : 4300;
    setTimeout(() => {
      setSpinning(false);
      setHasSpun(true);
      setWonPopup(demoResult);

      setSessionRewards((prev) => {
        const next = [demoResult, ...prev];
        try {
          window.sessionStorage.setItem(SESSION_SPIN_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });

      if (!reducedMotion) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#FFA6AD", "#FFC6CB", "#CEDA92", "#FAEBCC", "#A4B14A"],
        });
      }
    }, durationMs);
  };

  const handleResetDemo = () => {
    if (spinning) return;
    setHasSpun(false);
    setWonPopup(null);
    try {
      window.sessionStorage.removeItem(SESSION_SPIN_KEY);
    } catch {
      // ignore
    }
  };

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <div className="relative bg-gingham-pink min-h-[85vh] py-8 sm:py-12 px-4 sm:px-6 overflow-hidden">
      <DecorativeScene variant="pink" />

      <div className="max-w-6xl mx-auto mb-6 relative z-10">
        <DemoBanner detail="Spin Wheel ini adalah simulasi gratis mode demo (peluang ilustratif setara 1/6, 1x per sesi browser dengan tombol Reset Demo). Aturan, kuota, masa berlaku, probabilitas, dan hadiah final perlu persetujuan tim." />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column (Desktop): Headline, Ribbon, Moli Lucky */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5 order-1">
          <div className="space-y-3">
            <h1 className="font-display-moli text-5xl sm:text-6xl lg:text-7xl leading-[1.04]">
              <span className="text-[#A4B14A] block">Spin the</span>
              <span className="text-[#FFA6AD] block drop-shadow-[2px_2px_0_#783C48]">
                Wheel!
              </span>
            </h1>
            <div className="inline-block bg-[#FFC6CB] border-2 border-[#FFFDF8] text-[#783C48] px-5 py-2 rounded-full shadow-[0_4px_0_#FFA6AD] font-heading-moli font-bold text-sm sm:text-base">
              Try your luck and get exciting rewards!
            </div>
          </div>

          <div className="hidden lg:block pt-4">
            <MoliCompanion
              expression="lucky"
              bubble="Good luck from Moli!"
              size="lg"
            />
          </div>
        </div>

        {/* Right Column (Desktop): Wheel + Spin Now CTA */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-6 order-2">
          <Wheel
            rewards={rewards}
            rotation={rotation}
            spinning={spinning}
            reducedMotion={reducedMotion}
          />

          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={spinning || hasSpun}
                onClick={handleSpin}
                className="btn-glossy-pink px-10 py-4 text-xl tracking-wide"
              >
                <Sparkles className="w-5 h-5" />
                <span>
                  {spinning
                    ? "Memutar..."
                    : hasSpun
                    ? "Selesai (Mode Demo)"
                    : "Spin Now!"}
                </span>
              </button>

              {hasSpun && !spinning && (
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="btn-cream-pill px-5 py-3 text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Demo</span>
                </button>
              )}
            </div>

            <p className="text-xs font-semibold text-[#4A5529]">
              Batas sesi demo: {hasSpun ? "0" : "1"}x tersisa (gunakan Reset Demo untuk mengulang simulasi)
            </p>
          </div>

          {/* Mobile Moli */}
          <div className="lg:hidden pt-2">
            <MoliCompanion
              expression="lucky"
              bubble="Good luck from Moli!"
              size="md"
            />
          </div>

          {/* Session Demo Vouchers & Rules */}
          <div className="w-full max-w-lg space-y-4">
            {sessionRewards.length > 0 && (
              <div className="moli-card p-5 space-y-3">
                <h2 className="font-heading-moli font-bold text-base text-[#783C48] flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-[#783C48]" /> Riwayat Hadiah Demo Sesi Ini
                </h2>
                <div className="space-y-2">
                  {sessionRewards.map((v, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 bg-[#FAEBCC]/70 px-3.5 py-2.5 rounded-2xl border border-[#FFC6CB]"
                    >
                      <div>
                        <p className="font-heading-moli font-bold text-sm text-[#783C48]">
                          {v.label}
                        </p>
                        <p className="text-xs font-mono font-bold text-[#783C48]">
                          {v.code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyCode(v.code)}
                        className="btn-cream-pill px-3 py-1 text-xs"
                      >
                        {copiedCode === v.code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#4A5529]" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="moli-card-olive p-4 text-left space-y-1.5 text-xs text-[#783C48]/90">
              <p className="font-heading-moli font-bold text-sm text-[#4A5529] flex items-center gap-1.5">
                <Info className="w-4 h-4" /> Ketentuan &amp; Catatan Hadiah Demo
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  Spin demo bersifat gratis tanpa taruhan atau pembelian wajib; kode bertanda{" "}
                  <strong>DEMO</strong> tidak berlaku untuk transaksi nyata.
                </li>
                <li>
                  <strong>Free Topping</strong> adalah usulan pengisi segmen kosong;{" "}
                  <strong>Free 1 Model</strong> berarti 1 buah model (bukan 1 porsi);{" "}
                  <strong>Lucky Voucher</strong> belum memiliki nominal tetap.
                </li>
                <li>
                  Pada fase backend nanti, pemilihan hadiah, kuota atomik, batas klaim, dan
                  validasi diskon dijalankan di server.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <RewardDialog
        reward={wonPopup}
        copiedCode={copiedCode}
        onCopy={copyCode}
        onClose={() => setWonPopup(null)}
      />
    </div>
  );
}
