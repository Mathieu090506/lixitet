'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import FortuneGame from "@/components/fortune-game";
import { User } from "lucide-react";
import MobileMenu from "@/components/mobile-menu";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center relative selection:bg-yellow-500/30">
      <div className="bg-luxury-pattern" />

      <header className="w-full px-4 py-8 flex justify-center items-center z-50 relative">
        <div className="flex flex-col items-center relative z-10">
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-4">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-3xl md:text-5xl drop-shadow-lg filter brightness-110"
            >

            </motion.span>

            <div className="relative">
              <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7AD] via-[#FFA500] to-[#D2691E] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] font-serif tracking-widest uppercase filter drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Ọc Quẻ
              </h1>
              {/* Inner highlight for 3D effect */}
              <h1 className="absolute top-0 left-0 text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/40 to-transparent font-serif tracking-widest uppercase pointer-events-none mix-blend-overlay"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Ọc Quẻ
              </h1>
            </div>

            <motion.span
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="text-3xl md:text-5xl drop-shadow-lg filter brightness-110"
            >

            </motion.span>
          </div>

          <div className="flex items-center gap-4 w-full justify-center">
            <div className="h-[2px] w-12 md:w-24 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-80" />
            <p className="text-[#FEF3C7] text-base md:text-xl font-bold tracking-[0.3em] uppercase drop-shadow-md whitespace-nowrap">
              Vạn Sự Như Ý
            </p>
            <div className="h-[2px] w-12 md:w-24 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-80" />
          </div>
        </div>

        {/* Navigation - Desktop (Hidden on Mobile) */}
        <nav className="absolute top-8 right-8 hidden md:flex items-center gap-6">
          <Link href="/about" className="text-yellow-100 hover:text-white transition-colors text-sm uppercase tracking-widest font-semibold">
            Về chúng tôi
          </Link>
          <Link href="/shop" className="px-4 py-2 bg-red-900/40 border border-yellow-400/50 rounded-full text-yellow-300 hover:bg-red-800 transition-all text-sm uppercase tracking-widest font-bold flex items-center gap-2 shadow-lg backdrop-blur-sm">
            <span>🧧</span> Mua Bao Lì Xì
          </Link>
        </nav>

        {/* Navigation - Mobile (Hamburger Menu) */}
        <MobileMenu />
      </header>



      {/* Main Content Area - Game Container */}
      <div className="flex-1 w-full relative flex flex-col justify-end items-center pb-0">
        {/* Background flowers decoration (Blur effect) */}
        <div className="absolute top-[30%] right-[10%] w-64 h-64 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-[30%] left-[10%] w-64 h-64 bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none" />


        {/* Additional Tet Icons - Scattered */}
        <img
          src="/5.svg"
          alt="Hoa đào"
          className="absolute top-24 left-[15%] w-16 md:w-32 opacity-80 pointer-events-none z-0 rotate-[-15deg] animate-pulse"
        />
        <img
          src="/5.svg"
          alt="Hoa đào bay"
          className="absolute top-40 right-[20%] w-12 md:w-24 opacity-60 pointer-events-none z-0 rotate-[30deg]"
        />



        {/* Top Corners Branches */}
        <img
          src="/3.svg"
          alt="Mai vàng trái"
          className="absolute top-1/4 left-0 w-24 md:w-64 max-w-[50vw] pointer-events-none z-10 object-contain opacity-80"
        />

        <img
          src="/4.svg"
          alt="Mai vàng"
          className="absolute top-1/4 right-0 w-24 md:w-64 max-w-[50vw] pointer-events-none z-10 object-contain opacity-80"
        />

        {/* Bottom decorative branch (cay1) */}
        <img
          src="/cay1.svg"
          alt="Cành đào"
          className="absolute bottom-0 left-[-50px] w-48 md:w-96 opacity-60 pointer-events-none z-0 object-contain rotate-[10deg]"
        />

        {/* Decorative Frog Image */}
        <img
          src="/anhech.svg"
          alt="Ếch thần tài"
          className="absolute top-20 left-1/2 -translate-x-1/2 md:top-auto md:bottom-32 md:left-0 md:translate-x-0 w-48 md:w-80 pointer-events-none z-10 object-contain opacity-70"
        />

        <FortuneGame />
      </div>
    </main>
  );
}
