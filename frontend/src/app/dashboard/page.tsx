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
} from "lucide-react";
import { Background } from "@/components/Background";
import { JourneyCard } from "@/components/JourneyCard";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"All" | "Past" | "Parallel" | "Future">("All");

  const journeys = [
    {
      id: "journey-1",
      title: "Future Me - 2032",
      dimension: "Future" as const,
      badgeClass: "bg-[#e4f6fc] text-[#38b6db] border-sky-200",
      image: "/assets/mockup/card_future_art_2x.png",
      summary: "A successful developer life in Switzerland.",
      date: "Dec 10, 2024",
    },
    {
      id: "journey-2",
      title: "What if I chose Design?",
      dimension: "Parallel" as const,
      badgeClass: "bg-[#eeeafc] text-[#745df0] border-purple-200",
      image: "/assets/mockup/card_parallel_art_2x.png",
      summary: "Explored a creative path as a UX Designer.",
      date: "Dec 8, 2024",
    },
    {
      id: "journey-3",
      title: "My Young Self (Age 16)",
      dimension: "Past" as const,
      badgeClass: "bg-[#fdede4] text-[#e88656] border-orange-200",
      image: "/assets/mockup/card_past_art_2x.png",
      summary: "A conversation with my 16-year-old self.",
      date: "Dec 5, 2024",
    },
  ];

  const filteredJourneys =
    activeTab === "All"
      ? journeys
      : journeys.filter((j) => j.dimension === activeTab);

  return (
    <Background showFloatingShapes={false}>
      <div className="flex h-[100dvh] w-full flex-col overflow-hidden p-3 md:p-6 lg:p-8 pt-16">
        {/* Main Dashboard Card Shell (Screen 8 Exact Match) */}
        <div className="clay-surface relative flex h-full w-full flex-row overflow-hidden rounded-[36px] shadow-2xl">
          {/* Left Navigation Sidebar */}
          <aside className="hidden w-64 flex-col justify-between border-r border-white/60 bg-white/40 p-5 md:flex">
            <div>
              {/* App Brand Header */}
              <div className="flex items-center gap-2.5 px-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#745df0] text-white">
                  <Orbit className="h-4 w-4" />
                </div>
                <span className="font-display text-sm font-semibold text-[#1e1927]">
                  EchoVerse
                </span>
              </div>

              {/* Sidebar Links */}
              <nav className="mt-8 space-y-1.5">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-2xl bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-[#745df0] shadow-sm border border-white/80"
                >
                  <Home className="h-4 w-4 text-[#745df0]" />
                  <span>Home</span>
                </Link>

                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-[#5a5268] hover:bg-white/50 hover:text-[#1e1927] transition-colors"
                >
                  <Compass className="h-4 w-4 text-[#8c839c]" />
                  <span>My Journeys</span>
                </Link>

                <Link
                  href="/echo"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-[#5a5268] hover:bg-white/50 hover:text-[#1e1927] transition-colors"
                >
                  <Sparkles className="h-4 w-4 text-[#8c839c]" />
                  <span>My Echoes</span>
                </Link>

                <Link
                  href="/timeline"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-[#5a5268] hover:bg-white/50 hover:text-[#1e1927] transition-colors"
                >
                  <GitBranch className="h-4 w-4 text-[#8c839c]" />
                  <span>Timeline</span>
                </Link>

                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-[#5a5268] hover:bg-white/50 hover:text-[#1e1927] transition-colors"
                >
                  <User className="h-4 w-4 text-[#8c839c]" />
                  <span>Profile</span>
                </Link>

                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-[#5a5268] hover:bg-white/50 hover:text-[#1e1927] transition-colors"
                >
                  <Settings className="h-4 w-4 text-[#8c839c]" />
                  <span>Settings</span>
                </Link>
              </nav>
            </div>

            {/* User Profile Capsule at Bottom */}
            <div className="flex items-center gap-3 rounded-2xl bg-white/75 p-3 border border-white/85 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1b1625] text-white text-xs font-semibold">
                K
              </div>
              <div className="overflow-hidden">
                <p className="truncate text-xs font-semibold text-[#1e1927]">Karthik</p>
                <p className="truncate text-[10px] text-[#8c839c]">Free Traveler</p>
              </div>
            </div>
          </aside>

          {/* Right Main Content Panel */}
          <main className="relative flex flex-1 flex-col justify-between overflow-y-auto bg-white/30 p-6 md:p-10">
            <div>
              {/* Header: Title + + New Journey CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-normal text-[#1e1927] md:text-4xl">
                    My Journeys
                  </h1>
                  <p className="mt-1 text-xs text-[#5a5268]">
                    All the realities you&apos;ve explored.
                  </p>
                </div>

                <Link
                  href="/choose"
                  className="inline-flex items-center gap-2 rounded-full bg-[#745df0] px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#6049de] transition-all hover:scale-105 active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>New Journey</span>
                </Link>
              </div>

              {/* Filter Pills */}
              <div className="mt-6 flex items-center gap-2">
                {(["All", "Past", "Parallel", "Future"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      activeTab === tab
                        ? "bg-[#1b1625] text-white shadow-sm font-semibold"
                        : "bg-white/70 text-[#5a5268] hover:bg-white hover:text-[#1e1927] border border-white/70"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* 3-Column Journey Cards Grid using JourneyCard Component */}
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredJourneys.map((j) => (
                  <JourneyCard
                    key={j.id}
                    id={j.id}
                    title={j.title}
                    dimension={j.dimension}
                    badgeClass={j.badgeClass}
                    image={j.image}
                    summary={j.summary}
                    date={j.date}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Quote Banner */}
            <div className="mt-10 rounded-[24px] border border-white/80 bg-white/60 p-4 text-center">
              <p className="font-display italic text-xs text-[#5a5268]">
                &ldquo;Every journey gives you a piece of yourself you didn&apos;t know you were missing.&rdquo;
              </p>
            </div>
          </main>
        </div>
      </div>
    </Background>
  );
}
