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
} from "lucide-react";
import { Background } from "@/components/Background";
import { EchoCard } from "@/components/EchoCard";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function EchoPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Background>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 sm:p-6 md:p-10 pt-16">
        {/* Top Floating Header */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/chat"
            className="rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
          >
            ← Back to Chat
          </Link>

          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
          >
            {saved ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Saved to Notes</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5 text-[#5a5268]" />
                <span>Save to Note</span>
              </>
            )}
          </button>
        </header>

        {/* Main Content (Screen 6 Exact Match) */}
        <main className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-6 text-center">
          {/* Glowing Atmospheric Orb Floating Top Left */}
          <div className="relative mb-3 flex items-center justify-center">
            <div
              className="h-14 w-14 rounded-full bg-gradient-to-tr from-[#745df0] via-[#cbb9f9] to-[#ffffff] shadow-[0_0_40px_rgba(116,93,240,0.45)] animate-gentle-pulse"
              style={{
                boxShadow:
                  "0 0 45px rgba(116, 93, 240, 0.45), inset 0 2px 4px rgba(255, 255, 255, 0.95)",
              }}
            />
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
            <p className="mt-2 text-xs sm:text-sm font-medium text-[#5a5268]">
              Here&apos;s what this conversation revealed about you.
            </p>
          </motion.div>

          {/* 3 Insight Cards (Exact Screen 6 Mockup Grid) */}
          <div className="mt-8 grid w-full grid-cols-1 gap-5 md:grid-cols-3 text-left">
            <EchoCard
              title="What You Explored"
              description="You wanted to understand what your future could look like if you continue on your current path."
              icon={<Compass className="h-4 w-4 text-[#e88656]" />}
              iconBg="bg-[#fdede4]"
              delay={0.1}
            />

            <EchoCard
              title="Key Insights"
              description="You value freedom, meaningful work and personal growth. You're willing to put in the effort for a better future."
              icon={<KeyRound className="h-4 w-4 text-[#745df0]" />}
              iconBg="bg-[#eeeafc]"
              delay={0.2}
            />

            <EchoCard
              title="What This Says About You"
              description="You're someone who thinks deeply about choices and wants clarity before taking big steps."
              icon={<Sparkles className="h-4 w-4 text-[#38b6db]" />}
              iconBg="bg-[#e4f6fc]"
              delay={0.3}
            />
          </div>

          {/* Central Emotional Quote Callout Card (Exact Mockup Match) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 w-full rounded-[32px] border border-white/90 bg-white/75 p-6 md:p-8 shadow-xl backdrop-blur-md text-center"
            style={{
              boxShadow:
                "0 20px 40px -10px rgba(112, 89, 140, 0.12), inset 0 2px 3px rgba(255, 255, 255, 0.95)",
            }}
          >
            <p className="font-display italic text-sm sm:text-base leading-relaxed text-[#2d253a] max-w-2xl mx-auto">
              &ldquo;You weren&apos;t just asking about your future. You were asking whether the person you&apos;re becoming is worth the effort. And the answer is — yes.&rdquo;
            </p>
          </motion.div>

          {/* Bottom Action Buttons (Exact Mockup Match) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton onClick={handleSave} icon={false}>
              Save Echo
            </PrimaryButton>

            <Link
              href="/choose"
              className="min-h-[46px] rounded-full border border-white/90 bg-white/90 px-8 py-3 text-xs font-semibold text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
            >
              Start a New Journey
            </Link>
          </div>
        </main>
      </div>
    </Background>
  );
}
