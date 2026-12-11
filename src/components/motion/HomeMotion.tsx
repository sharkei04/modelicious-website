"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Hero Entrance Choreography
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        heroTl
          .from("[data-hero-badge]", { y: 16, opacity: 0, duration: 0.5 })
          .from("[data-hero-title]", { y: 24, opacity: 0, duration: 0.6 }, "-=0.3")
          .from("[data-hero-sub]", { y: 18, opacity: 0, duration: 0.5 }, "-=0.35")
          .from("[data-hero-cta]", { y: 16, opacity: 0, duration: 0.45 }, "-=0.3")
          .from(
            "[data-hero-bowl]",
            { scale: 0.9, y: 24, opacity: 0, duration: 0.7, ease: "back.out(1.4)" },
            "-=0.45"
          )
          .from(
            "[data-hero-moli]",
            { x: 24, y: 16, opacity: 0, duration: 0.65, ease: "back.out(1.5)" },
            "-=0.5"
          );

        // 2. Continuous gentle float for sparkles
        gsap.to(".animate-sparkle", {
          scale: 1.14,
          rotation: 6,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.35,
        });

        // 3. ScrollTrigger reveals for sections & staggered cards
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 4. Staggered cards (Why Modelicious & Meet Our Team)
        gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
          const cards = group.querySelectorAll("[data-stagger-item]");
          if (cards.length === 0) return;
          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
