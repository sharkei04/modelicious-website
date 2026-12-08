import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Modelicious — Raso Maknyus, Nagih Terus! | Kuliner Khas Palembang",
  description:
    "Interactive Culinary E-Commerce Website Modelicious khas Palembang bersama Moli, maskot ikan belida pink. Pesan Model Kuah Merah Udang, baca E-Book, dan mainkan Spin the Wheel!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Lobster+Two:ital,wght@1,700&family=Poppins:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAEBCC] text-[#783C48] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FFFDF8] focus:text-[#783C48] focus:border-2 focus:border-[#783C48] focus:font-bold focus:shadow-lg"
        >
          Langsung ke konten utama
        </a>
        <CartProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
