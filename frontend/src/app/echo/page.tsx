"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Sparkles,
  KeyRound,
  Bookmark,
  Check,
  ArrowRight,
  RefreshCw,
  Share2,
} from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";

export default function EchoPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <MockupBackground>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 sm:p-6 md:p-10 pt-16">
        {/* Top Floating Header */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/chat"
            className="rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/80 transition-all"
          >
            ← Back to Chat
          </Link>

          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/90 transition-all"
          >
            {saved ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Saved to Notes</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5 text-text-secondary" />
                <span>Save to Note</span>
              </>
            )}
          </button>
        </header>

        {/* Main Content (Screen 6 Exact Match) */}
        <main className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-6 text-center">
          {/* Glowing Atmospheric Orb Floating Top Left */}
          <div className="relative mb-3 flex items-center justify-center">
            <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-[#745df0] via-[#cbb9f9] to-[#ffffff] shadow-[0_0_40px_rgba(116,93,240,0.4)] animate-pulse" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col items-center max-w-2xl"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#1e1927]">
              Your Echo
            </h1>
            <p className="mt-2 text-xs sm:text-sm font-medium text-text-secondary">
              Here&apos;s what this conversation revealed about you.
            </p>
          </motion.div>

          {/* 3 Insight Cards (Exact Screen 6 Mockup Grid) */}
          <div className="mt-8 grid w-full grid-cols-1 gap-5 md:grid-cols-3 text-left">
            {/* Card 1: What You Explored */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="glass-card rounded-[28px] p-6 shadow-card hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fdede4] text-[#e88656] shadow-sm">
                  <Compass className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-semibold text-[#1e1927]">
                  What You Explored
                </h3>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                You wanted to understand what your future could look like if you continue on your current path.
              </p>
            </motion.div>

            {/* Card 2: Key Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="glass-card rounded-[28px] p-6 shadow-card hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eee9fd] text-[#745df0] shadow-sm">
                  <KeyRound className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-semibold text-[#1e1927]">
                  Key Insights
                </h3>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                You value freedom, meaningful work and personal growth. You&apos;re willing to put in the effort for a better future.
              </p>
            </motion.div>

            {/* Card 3: What This Says About You */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="glass-card rounded-[28px] p-6 shadow-card hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e3f4fb] text-[#38b6db] shadow-sm">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-semibold text-[#1e1927]">
                  What This Says About You
                </h3>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                You&apos;re someone who thinks deeply about choices and wants clarity before taking big steps.
              </p>
            </motion.div>
          </div>

          {/* Central Quote Callout Card (Exact Mockup Match) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 w-full rounded-[30px] border border-white/90 bg-white/70 p-6 md:p-8 shadow-card backdrop-blur-md text-center"
          >
            <p className="font-display italic text-sm sm:text-base leading-relaxed text-[#2d253a] max-w-2xl mx-auto">
              &ldquo;You weren&apos;t just asking about your future. You were asking whether the person you&apos;re becoming is worth the effort. And the answer is — yes.&rdquo;
            </p>
          </motion.div>

          {/* Bottom Action Buttons (Exact Mockup Match) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[46px] rounded-pill bg-[#1b1625] px-8 py-3 text-xs font-semibold text-white shadow-lg hover:bg-[#2c243c] transition-all hover:scale-105 active:scale-95"
            >
              Save Echo
            </button>
            <Link
              href="/choose"
              className="min-h-[46px] rounded-pill border border-white/90 bg-white/80 px-8 py-3 text-xs font-semibold text-text-primary shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
            >
              Start a New Journey
            </Link>
          </div>
        </main>
      </div>
    </MockupBackground>
  );
}
