"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Orbit } from "lucide-react";
import { CosmicBackground } from "@/components/CosmicBackground";

export default function LandingPage() {
  return (
    <CosmicBackground>
      <div className="flex min-h-[100dvh] flex-col justify-between px-6 py-8 md:px-12 md:py-12">
        {/* Minimal Header */}
        <header className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <Orbit className="h-5 w-5 text-accent-parallel" aria-hidden="true" />
            <span className="text-sm font-medium tracking-wider text-text uppercase">
              EchoVerse
            </span>
          </div>
          <span className="rounded-full border border-surface-border bg-surface px-3 py-1 text-xs tracking-wide text-text-muted">
            Parallel MVP
          </span>
        </header>

        {/* Hero Section */}
        <main className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col items-center"
          >
            {/* Tagline Badge */}
            <div className="mb-6 inline-flex items-center rounded-full border border-accent-parallel/30 bg-accent-parallel/10 px-4 py-1.5 text-xs font-medium tracking-wide text-accent-parallel md:text-sm">
              Every Choice Creates an Echo
            </div>

            {/* Title */}
            <h1 className="text-hero font-light tracking-tight text-text">
              EchoVerse
            </h1>

            {/* Core Pitch */}
            <p className="mt-6 max-w-xl text-base font-normal leading-relaxed text-text-muted md:text-lg">
              Talk to the version of you that chose differently. Reflect on one
              decision, explore an alternate timeline, and receive a personal Echo.
            </p>

            {/* Single Primary Action Button */}
            <div className="mt-10 flex flex-col items-center gap-3">
              <Link
                href="/choose"
                className="group inline-flex min-h-[48px] min-w-[200px] items-center justify-center gap-2 rounded-md bg-accent-parallel px-8 py-3.5 text-base font-medium text-bg transition-all duration-fast hover:shadow-[0_0_24px_rgba(143,123,255,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel"
              >
                <span>Enter Reality</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <span className="text-xs text-text-muted">
                Anonymous session · No account required
              </span>
            </div>
          </motion.div>
        </main>

        {/* Footer with Mandatory Disclaimer */}
        <footer className="mx-auto w-full max-w-2xl text-center">
          <p className="text-xs leading-relaxed text-text-muted/70">
            EchoVerse is a reflective tool, not therapy, advice, or a prediction
            of your future.
          </p>
        </footer>
      </div>
    </CosmicBackground>
  );
}
