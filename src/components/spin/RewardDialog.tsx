"use client";

import React from "react";
import Link from "next/link";
import { Copy, Check, Ticket } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { MoliCompanion } from "@/components/brand/MoliCompanion";

interface RewardDialogProps {
  reward: { label: string; code: string; note: string } | null;
  copiedCode: string | null;
  onCopy: (code: string) => void;
  onClose: () => void;
}

export function RewardDialog({
  reward,
  copiedCode,
  onCopy,
  onClose,
}: RewardDialogProps) {
  return (
    <Modal open={Boolean(reward)} onClose={onClose} title="Hadiah Demo Spin Wheel">
      {reward && (
        <div className="text-center space-y-4">
          <MoliCompanion
            expression="celebrating"
            bubble="Yay! You got a reward!"
            size="md"
            bubblePosition="top"
          />
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FAEBCC] border border-[#FFA6AD] text-[11px] font-bold text-[#783C48] uppercase mb-1">
              Hadiah Simulasi Demo
            </span>
            <h2 className="font-display-moli text-3xl text-[#783C48]">
              {reward.label}
            </h2>
            <p className="text-xs text-[#783C48]/80 mt-1">{reward.note}</p>
          </div>

          <div className="bg-[#FAEBCC] border-2 border-dashed border-[#FFA6AD] rounded-2xl p-3 flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-base sm:text-lg text-[#783C48] mx-auto">
              {reward.code}
            </span>
            <button
              type="button"
              onClick={() => onCopy(reward.code)}
              className="btn-cream-pill px-3 py-1.5 text-xs shrink-0"
            >
              {copiedCode === reward.code ? (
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

          <p className="text-[11px] text-[#783C48]/75">
            Kode bertanda DEMO tidak dapat ditukarkan pada transaksi nyata.
          </p>

          <div className="flex flex-wrap gap-2 justify-center pt-1">
            <Link href="/account" className="btn-glossy-pink px-5 py-2.5 text-xs sm:text-sm">
              <Ticket className="w-4 h-4" />
              <span>View Rewards</span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="btn-cream-pill px-5 py-2.5 text-xs sm:text-sm"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
