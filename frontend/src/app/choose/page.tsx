"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Hourglass,
  Orbit,
  Compass,
  Lock,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { FLAGS } from "@/lib/flags";
import { api } from "@/lib/api";

export default function ChooseDimensionPage() {
  const router = useRouter();

  // Pre-warm backend (wakes Render free tier while user selects dimension)
  useEffect(() => {
    api.getHealth().catch(() => {});
  }, []);

  const dimensions = [
    {
      id: "past",
      title: "Past",
      badge: FLAGS.ENABLE_PAST_FUTURE ? "Memory Echoes" : "Coming soon",
      description: "Revisit your journey, re-examine past forks in the road, and understand how far you've come.",
      icon: <Hourglass className="h-6 w-6 text-amber-400" />,
      themeColor: "#f59e0b",
      glowBorder: FLAGS.ENABLE_PAST_FUTURE
        ? "hover:border-amber-500/50 hover:shadow-[0_0_35px_rgba(245,158,11,0.3)] cursor-pointer"
        : "opacity-60 cursor-not-allowed border-white/5",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      btnClass: FLAGS.ENABLE_PAST_FUTURE
        ? "bg-amber-500 text-black hover:bg-amber-400"
        : "bg-white/5 border border-white/10 text-slate-500",
      tags: ["Early Decisions", "First Pivots", "Lessons Learned"],
      href: "/setup?dimension=past",
      isAvailable: FLAGS.ENABLE_PAST_FUTURE,
    },
    {
      id: "parallel",
      title: "Parallel",
      badge: "Primary Trajectory · MVP",
      description: "Explore the reality where you chose the other direction. Speak with the you who lived that alternative life.",
      icon: <Orbit className="h-6 w-6 text-purple-400" />,
      themeColor: "#8b5cf6",
      glowBorder: "hover:border-purple-500/60 hover:shadow-[0_0_45px_rgba(139,92,246,0.4)] border-purple-500/40 shadow-[0_0_25px_rgba(139,92,246,0.2)] md:-translate-y-3 cursor-pointer",
      badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/40",
      btnClass: "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:brightness-110 shadow-lg shadow-purple-600/30",
      tags: ["Alternate Careers", "Unlived Passions", "Pivotal Choices"],
      href: "/setup?dimension=parallel",
      isHero: true,
      isAvailable: true,
    },
    {
      id: "future",
      title: "Future",
      badge: FLAGS.ENABLE_PAST_FUTURE ? "Horizon Projection" : "Coming soon",
      description: "Meet a prospective version of you from a decade ahead. Gain grounding perspectives on where your current choices lead.",
      icon: <Compass className="h-6 w-6 text-cyan-400" />,
      themeColor: "#06b6d4",
      glowBorder: FLAGS.ENABLE_PAST_FUTURE
        ? "hover:border-cyan-500/50 hover:shadow-[0_0_35px_rgba(6,182,212,0.3)] cursor-pointer"
        : "opacity-60 cursor-not-allowed border-white/5",
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
      btnClass: FLAGS.ENABLE_PAST_FUTURE
        ? "bg-cyan-500 text-black hover:bg-cyan-400"
        : "bg-white/5 border border-white/10 text-slate-500",
      tags: ["Long-term Vision", "Compounding Gains", "Foresight Perspectives"],
      href: "/setup?dimension=future",
      isAvailable: FLAGS.ENABLE_PAST_FUTURE,
    },
  ];

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center pt-28 pb-16 px-4">
        {/* Top Header */}
        <div className="w-full max-w-4xl text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Gateway</span>
          </Link>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Choose Your Dimension
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Which version of yourself would you like to converse with today?
          </p>
        </div>

        {/* 3 Dimensional Rift Cards */}
        <div className="mt-12 grid w-full grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
          {dimensions.map((dim, idx) => (
            <motion.div
              key={dim.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              onClick={() => {
                if (dim.isAvailable) {
                  router.push(dim.href);
                }
              }}
              className={`glass-panel group relative flex flex-col justify-between rounded-[36px] p-6 sm:p-8 transition-transform transition-colors duration-200 ${dim.glowBorder}`}
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between">
                  <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${dim.badgeColor}`}>
                    {dim.badge}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-inner group-hover:scale-105 transition-transform">
                    {dim.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display mt-6 text-2xl sm:text-3xl font-bold text-white group-hover:text-purple-300 transition-colors flex items-center justify-between">
                  <span>{dim.title}</span>
                  {!dim.isAvailable && <Lock className="h-4 w-4 text-slate-500" />}
                </h3>

                {/* Description */}
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                  {dim.description}
                </p>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {dim.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="mt-8 pt-4 border-t border-white/10">
                <div
                  className={`flex w-full items-center justify-between rounded-full py-2.5 px-4 text-xs font-semibold shadow-md transition-all ${dim.btnClass}`}
                >
                  <span>
                    {dim.isAvailable
                      ? `Calibrate ${dim.title} Reality`
                      : "Coming soon"}
                  </span>
                  {dim.isAvailable ? (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  ) : (
                    <span className="text-[10px] text-slate-500 font-mono">Phase 2</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Context Guidance */}
        <div className="mt-14 max-w-lg text-center">
          <p className="text-xs text-slate-500">
            All 3 dimensional corridors are active: reflect with your younger self, explore an alternate life, or converse with your future horizon.
          </p>
        </div>
      </main>
    </Background>
  );
}
