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
      index: "01",
      title: "Past",
      badge: FLAGS.ENABLE_PAST_FUTURE ? "Memory Echoes" : "Coming soon",
      description:
        "Revisit your journey, re-examine pivotal forks in the road, and talk to the younger you who stood there.",
      example: "“What if I had taken that creative risk at 19?”",
      icon: Hourglass,
      iconColor: "text-amber-300",
      iconBox: "border-amber-400/25 bg-amber-500/10",
      frameGradient: "from-amber-400/25 via-white/[0.07] to-white/[0.02]",
      spotlight: "radial-gradient(circle at 85% 12%, rgba(245, 158, 11, 0.14), transparent 55%)",
      badgeStyle: "border-amber-400/25 bg-amber-500/10 text-amber-300",
      ctaStyle: FLAGS.ENABLE_PAST_FUTURE
        ? "border-amber-400/25 bg-amber-500/15 text-amber-100 group-hover:bg-amber-500 group-hover:text-black"
        : "border-white/10 bg-white/[0.03] text-slate-500",
      tags: ["Early Decisions", "First Pivots", "Lessons Learned"],
      href: "/setup?dimension=past",
      isAvailable: FLAGS.ENABLE_PAST_FUTURE,
    },
    {
      id: "parallel",
      index: "02",
      title: "Parallel",
      badge: "Primary · Active",
      description:
        "Explore the reality where you chose the other direction. Speak with the version of you who lived that alternate life.",
      example: "“What if I pursued design & filmmaking full-time?”",
      icon: Orbit,
      iconColor: "text-violet-300",
      iconBox: "border-violet-400/35 bg-violet-500/15",
      frameGradient: "from-violet-400/45 via-indigo-400/20 to-white/[0.03]",
      spotlight: "radial-gradient(circle at 85% 12%, rgba(139, 92, 246, 0.22), transparent 60%)",
      badgeStyle: "border-violet-400/35 bg-violet-500/15 text-violet-200",
      ctaStyle:
        "border-violet-400/40 bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_8px_24px_-6px_rgba(139,92,246,0.5)] group-hover:brightness-110",
      tags: ["Alternate Careers", "Unlived Passions", "Pivotal Choices"],
      href: "/setup?dimension=parallel",
      isHero: true,
      isAvailable: true,
    },
    {
      id: "future",
      index: "03",
      title: "Future",
      badge: FLAGS.ENABLE_PAST_FUTURE ? "Horizon +10Y" : "Coming soon",
      description:
        "Meet a prospective version of you from a decade ahead. Gain grounded perspective on where your choices lead.",
      example: "“How does life look once I build the path I'm aiming for?”",
      icon: Compass,
      iconColor: "text-cyan-300",
      iconBox: "border-cyan-400/25 bg-cyan-500/10",
      frameGradient: "from-cyan-400/25 via-white/[0.07] to-white/[0.02]",
      spotlight: "radial-gradient(circle at 85% 12%, rgba(6, 182, 212, 0.14), transparent 55%)",
      badgeStyle: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
      ctaStyle: FLAGS.ENABLE_PAST_FUTURE
        ? "border-cyan-400/25 bg-cyan-500/15 text-cyan-100 group-hover:bg-cyan-400 group-hover:text-black"
        : "border-white/10 bg-white/[0.03] text-slate-500",
      tags: ["Long-term Vision", "Compounding Gains", "Foresight"],
      href: "/setup?dimension=future",
      isAvailable: FLAGS.ENABLE_PAST_FUTURE,
    },
  ];

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6">
        {/* Top Header */}
        <div className="w-full max-w-3xl text-center">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Gateway</span>
            </Link>

            <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              3 Corridors Active
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Choose Your Dimension
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
            Select the temporal corridor you want to calibrate. Every dimension opens a focused, private dialogue with another version of you.
          </p>
        </div>

        {/* 3 Spatial Bento Dimension Cards */}
        <div className="mt-10 sm:mt-12 grid w-full grid-cols-1 gap-5 md:grid-cols-3 items-stretch">
          {dimensions.map((dim, idx) => {
            const Icon = dim.icon;
            return (
              <motion.div
                key={dim.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => {
                  if (dim.isAvailable) {
                    router.push(dim.href);
                  }
                }}
                className={`group rounded-3xl p-[1px] bg-gradient-to-b ${dim.frameGradient} transition-transform duration-200 ${
                  dim.isAvailable
                    ? "cursor-pointer hover:-translate-y-1"
                    : "opacity-60 cursor-not-allowed"
                } ${dim.isHero ? "md:-translate-y-2" : ""}`}
              >
                <div
                  className="relative flex h-full flex-col justify-between rounded-[23px] bg-[#0b0914]/95 p-6 sm:p-7 overflow-hidden"
                  style={{ backgroundImage: dim.spotlight }}
                >
                  <div>
                    {/* Index + Badge + Icon */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-slate-500">
                          {dim.index}
                        </span>
                        <span
                          className={`rounded-lg border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${dim.badgeStyle}`}
                        >
                          {dim.badge}
                        </span>
                      </div>

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${dim.iconBox} transition-transform duration-200 group-hover:scale-105`}
                      >
                        <Icon className={`h-5 w-5 ${dim.iconColor}`} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-display mt-6 text-2xl sm:text-3xl font-semibold text-white tracking-tight flex items-center justify-between">
                      <span>{dim.title}</span>
                      {!dim.isAvailable && <Lock className="h-4 w-4 text-slate-500" />}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-400">
                      {dim.description}
                    </p>

                    {/* Example Premise Block */}
                    <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                        Sample Premise
                      </span>
                      <p className="mt-1 text-xs italic text-slate-200/90 leading-relaxed">
                        {dim.example}
                      </p>
                    </div>

                    {/* Hairline Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {dim.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[10px] font-medium text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Sleek CTA */}
                  <div className="mt-6 pt-4 border-t border-white/[0.07]">
                    <div
                      className={`flex w-full items-center justify-between rounded-xl border py-2.5 px-4 text-xs font-semibold transition-all duration-200 ${dim.ctaStyle}`}
                    >
                      <span>
                        {dim.isAvailable
                          ? `Calibrate ${dim.title}`
                          : "Coming soon"}
                      </span>
                      {dim.isAvailable ? (
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      ) : (
                        <span className="text-[10px] text-slate-500 font-mono">Phase 2</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Footer Hint */}
        <p className="mt-10 text-center text-[11px] font-mono text-slate-500 max-w-md">
          ANONYMOUS · EPHEMERAL SANDBOX · NO SIGN-UP REQUIRED
        </p>
      </main>
    </Background>
  );
}
