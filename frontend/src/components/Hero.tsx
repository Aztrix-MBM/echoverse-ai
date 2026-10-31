"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Hourglass,
  Orbit,
  Compass,
  CheckCircle2,
  GitBranch,
  ShieldCheck,
  ChevronRight,
  Flame,
} from "lucide-react";

import { FLAGS } from "@/lib/flags";

export function Hero() {
  const [activeDimension, setActiveDimension] = useState<"parallel" | "past" | "future">("parallel");

  const dimensionData = {
    past: {
      title: "Past Dimension",
      tagline: "Memory Retrospection",
      description: "Step back into key crossroads. Speak with the younger self who stood at that turning point and see how far you've genuinely traveled.",
      prompt: "“What if I had taken that leap when I was 19?”",
      accent: "#f59e0b",
      badge: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      glowClass: "dimension-glow-past",
      gradient: "from-amber-500/20 via-rose-500/10 to-transparent",
      stat: "Look back with clarity, not regret",
    },
    parallel: {
      title: "Parallel Dimension",
      tagline: "Unlived Trajectories",
      description: "Cross into the reality where life took a completely different path. Speak with the person you would have become if you made that alternate decision.",
      prompt: "“What if I chose creative design instead of corporate engineering?”",
      accent: "#8b5cf6",
      badge: "border-purple-500/35 bg-purple-500/15 text-purple-300",
      glowClass: "dimension-glow-parallel",
      gradient: "from-purple-600/30 via-indigo-600/15 to-transparent",
      stat: "Explore unlived careers & life choices",
    },
    future: {
      title: "Future Dimension",
      tagline: "Horizon Projections",
      description: "Connect with a possible version of you from 2035. Receive grounded perspectives from someone who already walked the path you are preparing for.",
      prompt: "“How does life feel once I build the stability I've been striving for?”",
      accent: "#06b6d4",
      badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
      glowClass: "dimension-glow-future",
      gradient: "from-cyan-500/20 via-teal-500/10 to-transparent",
      stat: "Gain foresight from the version ahead",
    },
  };

  const current = dimensionData[activeDimension];

  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center pt-24 pb-16 px-4">
      {/* Top Floating Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold text-purple-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
      >
        <Sparkles className="h-3.5 w-3.5 text-purple-400 animate-pulse" />
        <span>The Multiverse of Personal Self-Discovery</span>
      </motion.div>

      {/* Main Hero Headline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-6 max-w-4xl text-center"
      >
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
          Every Choice Creates an Echo.
          <br />
          <span className="gradient-text-cosmic">
            Meet the You on the Other Side.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
          Enter an interactive reality terminal where choices branch into living conversations. Speak directly with your past, parallel, or future self to find perspective, closure, and conviction.
        </p>

        {/* Primary Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/choose"
            className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span>Begin Your Journey</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {FLAGS.ENABLE_TIMELINE && (
            <Link
              href="/timeline"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/30"
            >
              <GitBranch className="h-4 w-4 text-purple-400" />
              <span>View Timeline Map</span>
            </Link>
          )}
        </div>
      </motion.div>

      {/* Interactive Gateway Portal Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-16 w-full max-w-5xl"
      >
        <div className="glass-panel overflow-hidden rounded-[36px] p-2 sm:p-3 border border-white/15 shadow-2xl">
          {/* Dimension Selector Tabs */}
          <div className="flex flex-wrap items-center justify-between border-b border-white/10 px-4 sm:px-6 py-3 gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Select Dimensional Resonance
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveDimension("past")}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeDimension === "past"
                    ? "bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Hourglass className="h-3.5 w-3.5" />
                <span>Past</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveDimension("parallel")}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeDimension === "parallel"
                    ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.6)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Orbit className="h-3.5 w-3.5" />
                <span>Parallel</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveDimension("future")}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeDimension === "future"
                    ? "bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Future</span>
              </button>
            </div>
          </div>

          {/* Active Dimension Showcase Canvas */}
          <div className="relative grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 min-h-[380px]">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-4">
              <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${current.badge}`}>
                {current.tagline}
              </span>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {current.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-300 max-w-xl">
                {current.description}
              </p>

              {/* Sample Voice / Prompt Quote */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Example Echo Exploration
                </span>
                <p className="mt-1 font-display italic text-sm text-slate-100">
                  {current.prompt}
                </p>
              </div>

              {/* CTA link to setup */}
              <div className="pt-2">
                <Link
                  href={`/setup?dimension=${activeDimension}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-purple-300 transition-colors"
                >
                  <span>Calibrate {current.title}</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Dimension Singularity Visual */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative flex h-64 w-64 items-center justify-center">
                {/* Outer pulsing ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-white/20"
                />

                {/* Second counter-rotating orbital ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full border border-white/30"
                />

                {/* Glowing Core Singularity */}
                <div
                  className={`h-40 w-40 rounded-full bg-gradient-to-tr ${current.gradient} flex items-center justify-center shadow-2xl backdrop-blur-xl border border-white/30`}
                >
                  <div className="h-24 w-24 rounded-full bg-black/60 flex items-center justify-center border border-white/20 shadow-inner">
                    {activeDimension === "past" && <Hourglass className="h-10 w-10 text-amber-400" />}
                    {activeDimension === "parallel" && <Orbit className="h-10 w-10 text-purple-400 animate-pulse" />}
                    {activeDimension === "future" && <Compass className="h-10 w-10 text-cyan-400" />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3 Core Experience Pillars */}
      <div className="mt-20 grid w-full grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Hourglass className="h-5 w-5" />
          </div>
          <h4 className="font-display mt-4 text-lg font-bold text-white">
            1. Dimension Choice
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Select between your Past (memory re-examination), Parallel (unlived decisions), or Future (foresight projection).
          </p>
        </div>

        <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Orbit className="h-5 w-5" />
          </div>
          <h4 className="font-display mt-4 text-lg font-bold text-white">
            2. Real-Time Conversation
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Engage in nuanced, streaming dialogue with an other-self whose memories and outlook were sculpted by that pivot.
          </p>
        </div>

        <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <GitBranch className="h-5 w-5" />
          </div>
          <h4 className="font-display mt-4 text-lg font-bold text-white">
            3. Echo Artifacts & Timeline
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Receive personalized psychological takeaways, save key reflections, and map multiple lives across your timeline explorer.
          </p>
        </div>
      </div>
    </section>
  );
}
