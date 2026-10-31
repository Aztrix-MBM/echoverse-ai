"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Home,
  Compass,
  Sparkles,
  GitBranch,
  User,
  Settings,
  Plus,
  Orbit,
  Hourglass,
  ArrowRight,
  TrendingUp,
  MapPin,
  Calendar,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { FLAGS } from "@/lib/flags";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"All" | "Past" | "Parallel" | "Future">("All");

  if (!FLAGS.ENABLE_DASHBOARD) {
    return (
      <Background>
        <Navbar />
        <main className="relative mx-auto flex min-h-[80vh] w-full max-w-xl flex-col items-center justify-center px-4 pt-28 text-center">
          <div className="glass-panel w-full rounded-[36px] border border-white/10 p-8 shadow-2xl">
            <h1 className="font-display text-2xl font-bold text-white">
              Multiverse Archive
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Saved journey history and dashboard archives are scheduled for Phase 2 with account authentication. The current MVP operates with private, anonymous sessions.
            </p>
            <div className="mt-6">
              <Link
                href="/choose"
                className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-purple-500 transition-all"
              >
                <span>Start a New Reality</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </main>
      </Background>
    );
  }

  const journeys = [
    {
      id: "j-1",
      title: "Generative UX Director & Filmmaker",
      dimension: "Parallel" as const,
      badgeClass: "bg-purple-500/15 text-purple-300 border-purple-500/30",
      location: "Amsterdam, Netherlands",
      summary: "Explored leaving traditional software engineering to direct creative human-AI design systems and documentary films.",
      date: "Dec 10, 2024",
      highlight: "8.4/10 Creative Fulfillment Rating",
    },
    {
      id: "j-2",
      title: "AI Infrastructure Founder & CEO",
      dimension: "Future" as const,
      badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
      location: "San Francisco & Zurich",
      summary: "Simulated building a high-conviction automated data infrastructure company after 5 years of domain expertise.",
      date: "Dec 8, 2024",
      highlight: "High Equity Scale · Rigorous Execution",
    },
    {
      id: "j-3",
      title: "Younger Self · The Crossroads at 19",
      dimension: "Past" as const,
      badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      location: "College Dormitory",
      summary: "A conversation with my 19-year-old self during the semester I almost dropped out to pursue an early e-commerce startup.",
      date: "Dec 5, 2024",
      highlight: "Nostalgic Clarity & Forgiveness",
    },
  ];

  const filtered =
    activeTab === "All"
      ? journeys
      : journeys.filter((j) => j.dimension === activeTab);

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex h-[100dvh] w-full max-w-7xl flex-col overflow-hidden pt-24 pb-4 px-3 sm:px-6">
        <div className="glass-panel relative flex h-full w-full flex-row overflow-hidden rounded-[36px] border border-white/15 shadow-2xl">
          {/* Left Navigation Sidebar */}
          <aside className="hidden w-64 flex-col justify-between border-r border-white/10 bg-[#090812]/80 p-5 md:flex">
            <div>
              {/* App Brand Header */}
              <div className="flex items-center gap-2.5 px-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                  <Orbit className="h-4 w-4" />
                </div>
                <span className="font-display text-sm font-bold text-white">
                  EchoVerse
                </span>
              </div>

              {/* Sidebar Links */}
              <nav className="mt-8 space-y-1.5">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-2xl bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white border border-white/10 shadow-sm"
                >
                  <Home className="h-4 w-4 text-purple-400" />
                  <span>Overview</span>
                </Link>

                <Link
                  href="/choose"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Compass className="h-4 w-4 text-slate-400" />
                  <span>Explore Dimensions</span>
                </Link>

                <Link
                  href="/echo"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Sparkles className="h-4 w-4 text-slate-400" />
                  <span>Saved Echoes</span>
                </Link>

                <Link
                  href="/timeline"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <GitBranch className="h-4 w-4 text-slate-400" />
                  <span>Timeline Graph</span>
                </Link>

                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <User className="h-4 w-4 text-slate-400" />
                  <span>Profile Coordinates</span>
                </Link>
              </nav>
            </div>

            {/* User Profile Capsule at Bottom */}
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white text-xs font-bold">
                K
              </div>
              <div className="overflow-hidden">
                <p className="truncate text-xs font-bold text-white">Karthik</p>
                <p className="truncate text-[10px] text-slate-400">Multiverse Traveler</p>
              </div>
            </div>
          </aside>

          {/* Right Main Dashboard Area */}
          <div className="relative flex flex-1 flex-col justify-between overflow-y-auto bg-[#07060c]/60 p-6 md:p-10">
            <div>
              {/* Header: Title + New Journey CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    Multiverse Archive
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400">
                    All the realities, divergence points, and wisdom you have unlocked.
                  </p>
                </div>

                <Link
                  href="/choose"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:brightness-110 transition-all hover:scale-105 active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>New Journey</span>
                </Link>
              </div>

              {/* 3 Metric Stat Counters */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Realities Explored
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white font-mono">3</span>
                    <span className="text-xs text-purple-400">Dimensions</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Total Divergences Mapped
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white font-mono">14</span>
                    <span className="text-xs text-emerald-400">Pivots</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Active Identity Anchor
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-sm font-bold text-slate-200">Software Engineer</span>
                    <span className="text-[10px] text-cyan-400">Anchor 2024</span>
                  </div>
                </div>
              </div>

              {/* Dimension Filter Tabs */}
              <div className="mt-8 flex items-center gap-2">
                {(["All", "Past", "Parallel", "Future"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      activeTab === tab
                        ? "bg-purple-600 text-white font-semibold shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                        : "border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Journey Grid Cards */}
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((j) => (
                  <div
                    key={j.id}
                    className="glass-panel glass-panel-hover flex flex-col justify-between rounded-[28px] p-5 border border-white/10 transition-all"
                  >
                    <div>
                      {/* Top Dimension Badge & Date */}
                      <div className="flex items-center justify-between">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${j.badgeClass}`}>
                          {j.dimension} Reality
                        </span>
                        <span className="text-[10px] text-slate-500">{j.date}</span>
                      </div>

                      <h3 className="font-display mt-4 text-base font-bold text-white">
                        {j.title}
                      </h3>

                      <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3 text-purple-400" />
                        <span>{j.location}</span>
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-slate-300">
                        {j.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-3 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-purple-300">
                        {j.highlight}
                      </span>
                      <Link
                        href="/chat"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-purple-600 transition-colors shadow-sm"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Quote Banner */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="font-display italic text-xs text-slate-400">
                &ldquo;Every journey gives you a piece of yourself you didn&apos;t know you were missing.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </main>
    </Background>
  );
}
