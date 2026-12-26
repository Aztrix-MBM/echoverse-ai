"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function GlimmerHero() {
  return (
    <section className="relative flex h-screen min-h-[640px] w-full flex-col justify-between items-center px-4 pt-28 pb-10 sm:pt-32 sm:pb-12 pointer-events-none select-none">
      {/* Spacer (tagline removed) */}
      <div />

      {/* Main Center Cinematic Typography */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.35 }}
        className="pointer-events-auto flex flex-col items-center text-center max-w-4xl px-4 my-auto"
      >
        <BrandLogo
          size="hero"
          priority
          className="mb-6 border-amber-200/45 shadow-[0_0_45px_rgba(168,85,247,0.45)]"
        />

        <h1
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[0.06em] text-white leading-[1.05]"
          style={{
            textShadow:
              "0 0 40px rgba(0,0,0,0.95), 0 0 80px rgba(0,0,0,0.8), 0 4px 60px rgba(0,0,0,0.9), 0 0 120px rgba(10,8,20,0.7)",
          }}
        >
          Step Beyond Reality.
        </h1>

        <p
          className="mt-5 sm:mt-6 text-xs sm:text-sm md:text-base font-normal tracking-[0.08em] text-white max-w-xl leading-relaxed"
          style={{
            textShadow:
              "0 0 30px rgba(0,0,0,0.95), 0 0 60px rgba(0,0,0,0.85), 0 2px 40px rgba(0,0,0,0.9)",
          }}
        >
          Explore the Past. Enter Parallel Realities. Discover the Future.
        </p>

        {/* Primary & Secondary Minimalist Actions */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
          <Link
            href="/choose"
            className="group inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-white transition-all duration-300 hover:text-purple-200 hover:-translate-y-0.5 active:translate-y-0"
            style={{
              textShadow:
                "0 0 30px rgba(0,0,0,0.95), 0 0 60px rgba(0,0,0,0.85), 0 2px 20px rgba(0,0,0,0.9)",
            }}
          >
            <span>Enter EchoVerse</span>
            <ArrowRight className="h-4 w-4 text-purple-200 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>

          <Link
            href="/choose"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-white/70 transition-colors hover:text-white"
            style={{ textShadow: "0 0 20px rgba(0,0,0,0.9)" }}
          >
            <span>Explore Dimensions</span>
          </Link>
        </div>
      </motion.div>

      {/* Bottom Dimension Indicator Bar & Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="pointer-events-auto flex flex-col items-center gap-3"
      >
        <div
          className="flex items-center gap-6 sm:gap-10 text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-white/90"
          style={{ textShadow: "0 0 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)" }}
        >
          <Link href="/setup?dimension=past" className="hover:text-amber-300 transition-colors">
            • Past
          </Link>
          <Link href="/setup?dimension=parallel" className="hover:text-purple-300 transition-colors">
            • Parallel
          </Link>
          <Link href="/setup?dimension=future" className="hover:text-cyan-300 transition-colors">
            • Future
          </Link>
        </div>

        <a
          href="#journey"
          aria-label="Scroll to exploration sections"
          className="text-white/40 hover:text-white/80 transition-colors duration-300"
        >
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}

