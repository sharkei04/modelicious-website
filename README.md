# Modelicious

> **"Raso Maknyus, Nagih Terus!"**  
> Interactive Culinary E-Commerce Website for **Modelicious**, a Palembang culinary brand featuring **Moli**, the pink belida fish mascot.

---

## Project Description

Modelicious is a mobile-first, playful pastel interactive culinary website combining Palembang's signature **Model Kuah Merah Udang** with cultural storytelling, an interactive 3D flipbook e-book, a Spin the Wheel gamification demo, and prototype e-commerce flows.

## Project Overview

- **Brand & Style**: Playful Pastel, Kawaii Food Branding, Whimsical Retro, and Interactive Storytelling.
- **Current Phase**: Phase 1 (Design & Foundation) and Phase 2 (Customer Frontend) with local Demo/Prototype flows (`DEMO_MODE=true` by default).
- **Primary Product**: *Model Kuah Merah Udang* (`Rp20.000`) with configurable toppings (*Mie kuning*, *Telur*, *Kerupuk kemplang*).

## Main Website Features

- **Home (`/`)**: 8-section brand experience (*Hero*, *Why Modelicious?*, *Our Signature Menu*, *Meet Moli*, *E-Book Preview*, *Spin & Win*, *Customer Reviews*, *Footer*).
- **Our Products (`/products`)**: Signature product showcase with allergen & composition info, topping selector, quantity stepper, order notes, and real-time price calculation.
- **Interactive E-Book (`/ebook`)**: 3D page-flip reading room (*"The Little Story of Moli"*) preserving the 7 original sections from `modelicious-flipbook.html`, keyboard/swipe navigation, and a non-scannable demo QRIS placeholder.
- **Reviews (`/reviews`)**: Honest empty-state rating summary (`— / 5`), accessible 1–5 star selector, aspect tags, local photo preview, and demo simulation.
- **Spin the Wheel (`/spin`)**: 6-segment pastel wheel using kit SVGs (`spin-wheel-disc.svg`, `spin-pointer.svg`, `spin-hub.svg`), precision rotation math, `prefers-reduced-motion` support, confetti, and `DEMO-` voucher codes with `Reset Demo`.
- **Contact Us (`/contact`)**: Brand contact cards (Instagram `@__modelicious`, WhatsApp `+62 853-5360-6310`, Find Us & Opening Hours marked *Akan diumumkan*), demo contact form, and FAQ accordion.
- **Supporting Demo Routes**: `/cart`, `/checkout`, `/payment`, `/orders`, `/account`, and `/admin` (Phase 4 layout preview).

## Technologies Used

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **UI & Styling**: React 19, Tailwind CSS v4, Custom CSS tokens (`globals.css`)
- **Icons & Effects**: Lucide React, local SVG kit icons, `canvas-confetti`
- **Local Prototype Persistence**: Node.js built-in `node:sqlite` (`DatabaseSync`)

## Installation Instructions

Requires **Node.js 22+** (Node 24 recommended) and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment template
cp .env.example .env.local
```

## Development Instructions

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build Instructions

```bash
# Run TypeScript typecheck
npm run typecheck

# Create production build
npm run build

# Start production server locally
npm run start
```

## Deployment Information (GitHub & Vercel)

1. Push this repository to **GitHub** (ensure `.gitignore` excludes `node_modules/`, `.next/`, `.env*`, `data/*.db*`, and `tsconfig.tsbuildinfo`).
2. Import the GitHub repository into **Vercel** (Framework Preset: **Next.js**).
3. Configure **Node.js 22.x** (or newer) in Vercel Project Settings so `node:sqlite` is supported.
4. Set environment variables in Vercel (`NEXT_PUBLIC_DEMO_MODE=true`, and optionally `ADMIN_SECRET` / `ADMIN_PASSWORD`).
5. **Note on Persistence**: In the current prototype phase, SQLite (`data/modelicious.db`) uses `/tmp` when running on Vercel serverless functions (ephemeral). Phase 3 will migrate persistence to **Supabase PostgreSQL**, **Supabase Auth**, and **Supabase Storage** (see [docs/NEXT_PHASE.md](docs/NEXT_PHASE.md)).
