"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Orbit, Compass, Hourglass } from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";

export default function LandingPage() {
  return (
    <MockupBackground>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-3 sm:p-6 md:p-8 lg:p-10 pt-16">
        {/* Top Floating Glass Pill Navbar (Exact Mockup Match) */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-pill glass-pill px-6 sm:px-8 py-3 z-20">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-parallel text-white shadow-sm">
              <Orbit className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-medium tracking-tight text-text-primary">
              EchoVerse
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-xs font-medium text-text-secondary md:flex">
            <Link href="/" className="text-text-primary font-semibold transition-colors hover:text-accent-parallel">
              Home
            </Link>
            <Link href="#about" className="transition-colors hover:text-accent-parallel">
              About
            </Link>
            <Link href="/choose" className="transition-colors hover:text-accent-parallel">
              Journey
            </Link>
            <Link href="/dashboard" className="transition-colors hover:text-accent-parallel">
              Dashboard
            </Link>
          </nav>

          <Link
            href="/choose"
            className="rounded-pill bg-white/90 px-4 py-1.5 text-xs font-medium text-text-primary shadow-sm border border-white/70 transition-all hover:bg-white hover:shadow"
          >
            Get Started
          </Link>
        </header>

        {/* Hero Section Container with Architectural Backdrop */}
        <main className="relative mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-4 sm:py-6">
          {/* Left Vertical Floating Pill Selector (Exact Mockup Match) */}
          <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-3 rounded-pill glass-pill p-3 shadow-card lg:flex z-20">
            <Link
              href="/setup?dimension=past"
              className="flex items-center gap-2 rounded-pill px-3 py-1.5 text-[11px] font-medium tracking-wider text-text-secondary transition-all hover:bg-white/60 hover:text-accent-past"
            >
              <Hourglass className="h-3.5 w-3.5 text-accent-past" />
              <span>PAST</span>
            </Link>
            <Link
              href="/setup?dimension=parallel"
              className="flex items-center gap-2 rounded-pill bg-white/80 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-accent-parallel shadow-sm"
            >
              <Orbit className="h-3.5 w-3.5 text-accent-parallel" />
              <span>PARALLEL</span>
            </Link>
            <Link
              href="/setup?dimension=future"
              className="flex items-center gap-2 rounded-pill px-3 py-1.5 text-[11px] font-medium tracking-wider text-text-secondary transition-all hover:bg-white/60 hover:text-accent-future"
            >
              <Compass className="h-3.5 w-3.5 text-accent-future" />
              <span>FUTURE</span>
            </Link>
          </div>

          {/* Center Cinematic Card Frame with Exact Mockup Screen 1 Artwork & Interactive Hotspots */}
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[36px] sm:rounded-[44px] border-2 border-white/85 bg-white/40 shadow-card backdrop-blur-md">
            <div className="relative h-[480px] sm:h-[540px] md:h-[580px] w-full">
              <Image
                src="/assets/mockup/screen_1_landing_exact_2x.png"
                alt="EchoVerse Alternate Reality Journey"
                fill
                priority
                className="object-contain sm:object-cover"
              />

              {/* Interactive Direct Click Hotspots */}
              <Link
                href="/choose"
                className="absolute left-[32%] sm:left-[35%] md:left-[38%] top-[58%] sm:top-[61%] md:top-[64%] h-12 w-[36%] sm:w-[30%] md:w-[24%] rounded-pill z-30 transition-all hover:ring-2 hover:ring-[#745df0]/60 active:scale-95"
                title="Enter Your Journey"
              />
            </div>
          </div>
        </main>

        {/* Bottom Bar: Watch The Journey + Reflective Quote (Exact Mockup Match) */}
        <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 pt-3 text-center sm:flex-row sm:text-left z-20">
          <Link
            href="/choose"
            className="inline-flex items-center gap-2.5 rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/80 transition-all"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1b1625] text-white">
              <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
            </div>
            <span>Watch The Journey</span>
          </Link>

          <div className="max-w-xs text-center sm:text-right">
            <p className="font-display italic text-xs leading-relaxed text-[#4d445c]">
              &ldquo;Different choices. Different realities. All still you.&rdquo;
            </p>
          </div>
        </footer>
      </div>
    </MockupBackground>
  );
}
