"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Sparkles,
  KeyRound,
  Check,
  ArrowRight,
  Download,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";

export default function EchoPage() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadText = () => {
    const textContent = `EchoVerse Reflection\n\nTitle: Your Echo Reflection\n\nWhat You Explored:\nYou wanted to understand what your life would look like if you prioritized artistic freedom and independent agency over conventional corporate stability.\n\nKey Insights:\nYou discovered that the friction of creative entrepreneurship isn't lack of talent, but navigating uncertainty without established institutional guardrails.\n\nWhat This Reveals:\nYou are someone who needs psychological safety before launching, but once the runway is set, your capacity for reinvention is virtually limitless.\n\nCore Takeaway:\n"You weren't just asking whether the alternate path was happier. You were asking whether the person you are becoming today is worth the courage it requires. And the answer is — yes."\n\nGenerated with EchoVerse AI.`;
    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `echoverse-reflection-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex w-full max-w-5xl flex-col items-center justify-center pt-28 pb-16 px-4">
        {/* Top Header */}
        <div className="w-full flex items-center justify-between pb-6">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          >
            ← Return to Conversation
          </Link>

          <button
            type="button"
            onClick={handleDownloadText}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5 text-purple-400" />
                <span>Download as text</span>
              </>
            )}
          </button>
        </div>

        {/* Central Luminous Singularity Orb */}
        <div className="relative my-2 flex items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-[1.5px] shadow-[0_0_50px_rgba(139,92,246,0.6)] animate-pulse">
            <div className="h-full w-full rounded-full bg-[#080710] flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-purple-300" />
            </div>
          </div>
        </div>

        {/* Title & Honest Status Pill */}
        <div className="text-center mt-4 max-w-2xl">
          <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-300 mb-3">
            Reflection Synthesis Complete
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Your Echo Reflection
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            A distillation of what your counterfactual journey uncovered about your fears, ambitions, and present crossroads.
          </p>
        </div>

        {/* 3 Insight Cards Grid */}
        <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-3 text-left">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel glass-panel-hover rounded-[32px] p-6 border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-white">
                What You Explored
              </h3>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              You wanted to understand what your life would look like if you prioritized artistic freedom and independent agency over conventional corporate stability.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel glass-panel-hover rounded-[32px] p-6 border border-purple-500/30 shadow-[0_0_25px_rgba(139,92,246,0.15)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-300 border border-purple-500/20 shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-white">
                Key Insights
              </h3>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              You discovered that the friction of creative entrepreneurship isn&apos;t lack of talent, but navigating uncertainty without established institutional guardrails.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel glass-panel-hover rounded-[32px] p-6 border border-cyan-500/20"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-sm">
                <KeyRound className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-white">
                What This Reveals
              </h3>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              You are someone who needs psychological safety before launching, but once the runway is set, your capacity for reinvention is virtually limitless.
            </p>
          </motion.div>
        </div>

        {/* Central Core Emotional Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 w-full rounded-[36px] border border-white/15 bg-gradient-to-r from-purple-900/30 via-indigo-900/20 to-purple-900/30 p-8 sm:p-10 shadow-2xl backdrop-blur-xl text-center relative overflow-hidden"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-[10px] uppercase font-bold tracking-widest text-purple-400">
              The Core Truth
            </span>
            <p className="font-display italic text-lg sm:text-xl leading-relaxed text-white mt-3">
              &ldquo;You weren&apos;t just asking whether the alternate path was happier. You were asking whether the person you are becoming today is worth the courage it requires. And the answer is — yes.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleDownloadText}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3.5 text-xs font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:brightness-110 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download as text (.txt)</span>
          </button>

          <Link
            href="/choose"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
          >
            <span>Explore Another Dimension</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </Background>
  );
}
