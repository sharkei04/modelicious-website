"use client";

import React, { useState } from "react";
import { TEAM_MEMBERS, type TeamMember } from "@/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const [imgError, setImgError] = useState(false);
  const isPink = index % 2 === 0;

  return (
    <article
      className={`group w-full rounded-[24px] p-4 border-2 transition-all duration-300 hover:-translate-y-1.5 ${
        isPink
          ? "bg-[#FFFDF8] border-[#FFC6CB] shadow-[0_6px_0_rgba(255,166,173,0.45),0_10px_20px_rgba(120,60,72,0.08)] hover:shadow-[0_10px_0_rgba(255,166,173,0.5),0_16px_28px_rgba(120,60,72,0.14)]"
          : "bg-[#FFFDF8] border-[#CEDA92] shadow-[0_6px_0_rgba(164,177,74,0.4),0_10px_20px_rgba(74,85,41,0.08)] hover:shadow-[0_10px_0_rgba(164,177,74,0.45),0_16px_28px_rgba(74,85,41,0.14)]"
      }`}
    >
      {/* 4:5 Portrait Frame */}
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-2xl mb-4 ${
          isPink ? "bg-[#FFC6CB]/35" : "bg-[#CEDA92]/35"
        }`}
      >
        {!imgError ? (
          <img
            src={member.image}
            alt={`${member.name} — ${member.position} Modelicious`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-xs text-[#783C48]/75">
            <span className="font-heading-moli font-bold text-2xl text-[#783C48] mb-1">
              {member.abbreviation}
            </span>
            <span>Foto belum tersedia di {member.image}</span>
          </div>
        )}

        {/* Role Abbreviation Badge */}
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-heading-moli font-bold border shadow-sm transition-colors duration-300 ${
            isPink
              ? "bg-[#FFA6AD] text-[#54222D] border-[#FFFDF8]"
              : "bg-[#CEDA92] text-[#2E3616] border-[#FFFDF8]"
          }`}
        >
          {member.abbreviation}
        </span>
      </div>

      {/* Name & Full Professional Position */}
      <div className="text-center space-y-1 px-1 pb-1">
        <h3 className="font-bold text-lg text-[#783C48] leading-snug">
          {member.name}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-[#4A5529]">
          {member.position}
        </p>
      </div>
    </article>
  );
}

export function TeamSection() {
  return (
    <section
      id="meet-our-team"
      className="relative py-16 px-4 sm:px-6 bg-[#FAEBCC] overflow-hidden"
    >
      {/* Subtle floral & sparkle decorations */}
      <img
        src="/assets/decorations/flower-pink.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-6 sm:left-12 w-12 sm:w-14 opacity-80 animate-sparkle"
      />
      <img
        src="/assets/decorations/sparkle-olive.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-8 sm:right-14 w-8 sm:w-10 opacity-80 animate-sparkle"
      />
      <img
        src="/assets/decorations/flower-blush.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-6 w-12 opacity-70"
      />

      <div className="max-w-6xl mx-auto space-y-10 relative z-10">
        <SectionHeading
          eyebrow="The People Behind Modelicious"
          title="Meet Our Team!"
          subtitle="Meet the lovely people bringing Modelicious to life."
          tone="pink"
        />

        {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 + 2 centered desktop */}
        <div data-stagger-group className="flex flex-wrap justify-center gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={member.id}
              data-stagger-item
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-[330px] flex"
            >
              <TeamCard member={member} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
