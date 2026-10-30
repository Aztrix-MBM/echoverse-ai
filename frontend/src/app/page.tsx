"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Orbit, Compass, Hourglass } from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";

export default function LandingPage() {
  return (
    <MockupBackground>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10">
        {/* Top Floating Glass Pill Navigation Bar (Exact Mockup Match) */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-pill glass-pill px-6 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-parallel text-white shadow-sm">
              <Orbit className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-medium tracking-tight text-text-primary">
              EchoVerse
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-xs font-medium text-text-secondary md:flex">
            <Link href="/" className="text-text-primary transition-colors hover:text-accent-parallel">
              Home
            </Link>
            <Link href="#about" className="transition-colors hover:text-accent-parallel">
              About
            </Link>
            <Link href="/choose" className="transition-colors hover:text-accent-parallel">
              Journey
            </Link>
            <Link href="#contact" className="transition-colors hover:text-accent-parallel">
              Contact
            </Link>
          </nav>

          <Link
            href="/choose"
            className="rounded-pill bg-white/80 px-4 py-1.5 text-xs font-medium text-text-primary shadow-sm border border-white/60 transition-all hover:bg-white hover:shadow-md"
          >
            Get Started
          </Link>
        </header>

        {/* Hero Section Container with Architectural Archway Composition */}
        <main className="relative mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-6">
          {/* Left Vertical Dimension Selector Pill (Exact Mockup Match) */}
          <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-3 rounded-pill glass-pill p-3 shadow-card lg:flex">
            <Link
              href="/choose"
              className="flex items-center gap-2 rounded-pill px-3 py-1.5 text-[11px] font-medium tracking-wider text-text-secondary transition-all hover:bg-white/60 hover:text-accent-past"
            >
              <Hourglass className="h-3 w-3 text-accent-past" />
              <span>PAST</span>
            </Link>
            <Link
              href="/choose"
              className="flex items-center gap-2 rounded-pill bg-white/80 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-accent-parallel shadow-sm"
            >
              <Orbit className="h-3 w-3 text-accent-parallel" />
              <span>PARALLEL</span>
            </Link>
            <Link
              href="/choose"
              className="flex items-center gap-2 rounded-pill px-3 py-1.5 text-[11px] font-medium tracking-wider text-text-secondary transition-all hover:bg-white/60 hover:text-accent-future"
            >
              <Compass className="h-3 w-3 text-accent-future" />
              <span>FUTURE</span>
            </Link>
          </div>

          {/* Central Portal Composition */}
          <div className="relative flex w-full flex-col items-center justify-center text-center">
            {/* Ethereal Arch Portal Glow behind the Hero */}
            <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center justify-center rounded-arch border border-white/60 bg-gradient-to-b from-white/70 via-white/40 to-white/20 p-8 shadow-card backdrop-blur-md md:p-14">
              {/* Soft decorative portal arches */}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-44 rounded-t-full border-t-2 border-white/80 bg-gradient-to-b from-[#fcebdc]/50 to-transparent opacity-80" />

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative z-10 flex flex-col items-center"
              >
                {/* Brand Title */}
                <h1 className="font-display text-5xl font-normal tracking-tight text-text-primary md:text-7xl lg:text-8xl">
                  EchoVerse
                </h1>

                {/* Subtitle / Tagline */}
                <p className="mt-2 text-sm font-medium tracking-wide text-text-secondary md:text-base">
                  Every Choice Creates an Echo
                </p>

                {/* Three-part Action Description */}
                <p className="mt-4 max-w-md text-xs leading-relaxed text-text-tertiary md:text-sm">
                  Explore different versions of you.
                  <br />
                  <span className="font-medium text-text-secondary">
                    Revisit. Rethink. Redefine.
                  </span>
                </p>

                {/* Primary Pill Button (Exact Dark Pill with Arrow) */}
                <div className="mt-8">
                  <Link
                    href="/choose"
                    className="group inline-flex min-h-[48px] items-center gap-3 rounded-pill bg-cta-dark px-8 py-3.5 text-xs font-medium tracking-wide text-white shadow-lg transition-all duration-fast hover:bg-cta-dark-hover hover:shadow-glow active:scale-[0.98]"
                  >
                    <span>Enter Your Journey</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>

              {/* Reflective Figure Illustration Placeholder / Horizon Terrace */}
              <div className="relative mt-8 flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-white/90 to-white/40 shadow-sm border border-white/70">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-accent-parallel to-accent-past opacity-80 shadow-inner" />
                </div>
                <div className="mt-2 h-1.5 w-24 rounded-full bg-gradient-to-r from-transparent via-text-secondary/20 to-transparent" />
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Bar: Watch The Journey + Reflective Quote (Exact Mockup Match) */}
        <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 pt-4 text-center md:flex-row md:text-left">
          {/* Watch The Journey Pill Button */}
          <Link
            href="/choose"
            className="inline-flex items-center gap-2.5 rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/80 transition-all"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-text-primary text-white">
              <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
            </div>
            <span>Watch The Journey</span>
          </Link>

          {/* Quote */}
          <div className="max-w-xs text-right">
            <p className="font-display italic text-xs leading-relaxed text-text-secondary">
              &ldquo;Different choices. Different realities. All still you.&rdquo;
            </p>
          </div>
        </footer>
      </div>
    </MockupBackground>
  );
}
