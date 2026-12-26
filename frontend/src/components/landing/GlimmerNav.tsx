"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FLAGS } from "@/lib/flags";
import { BrandLogo } from "@/components/BrandLogo";

export function GlimmerNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-5 sm:px-10 transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-2 py-1">
        {/* Brand Logo & Wordmark */}
        <Link href="/" className="group flex items-center gap-3">
          <BrandLogo
            size="md"
            priority
            className="transition-transform duration-300 group-hover:scale-105 group-hover:border-amber-200/60"
          />
          <span
            className="font-display text-sm sm:text-base font-semibold tracking-[0.24em] uppercase text-white transition-colors group-hover:text-purple-200"
            style={{ textShadow: "0 0 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.8)" }}
          >
            ECHOVERSE
          </span>
        </Link>

        {/* Minimal Navigation */}
        <nav className="flex items-center gap-4 sm:gap-7">
          <Link
            href="/choose"
            className="hidden sm:inline-block text-xs uppercase tracking-[0.16em] text-white/90 transition-colors hover:text-white"
            style={{ textShadow: "0 0 12px rgba(0,0,0,0.8)" }}
          >
            Explore
          </Link>

          <Link
            href="#journey"
            className="hidden sm:inline-block text-xs uppercase tracking-[0.16em] text-white/90 transition-colors hover:text-white"
            style={{ textShadow: "0 0 12px rgba(0,0,0,0.8)" }}
          >
            About
          </Link>

          {FLAGS.ENABLE_TIMELINE && (
            <Link
              href="/timeline"
              className="hidden md:inline-block text-xs uppercase tracking-[0.16em] text-white/90 transition-colors hover:text-white"
              style={{ textShadow: "0 0 12px rgba(0,0,0,0.8)" }}
            >
              Timeline
            </Link>
          )}

          {/* Minimal Transparent CTA Button */}
          <Link
            href="/choose"
            className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-white/90 transition-colors hover:text-white"
            style={{ textShadow: "0 0 12px rgba(0,0,0,0.8)" }}
          >
            <span>Enter EchoVerse</span>
            <ArrowRight className="h-3 w-3 text-purple-300 transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

