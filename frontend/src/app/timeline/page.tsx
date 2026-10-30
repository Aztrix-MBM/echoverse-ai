"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Background } from "@/components/Background";
import { Timeline } from "@/components/Timeline";

export default function TimelinePage() {
  return (
    <Background>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 sm:p-6 md:p-10 pt-16">
        {/* Top Floating Header */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link
            href="/chat"
            className="rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
          >
            ← Back to Chat
          </Link>
          <span className="font-display italic text-xs text-[#5a5268]">
            EchoVerse Timeline Explorer
          </span>
        </header>

        {/* Main Content (Screen 7 Exact Match) */}
        <main className="mx-auto my-auto flex w-full max-w-6xl flex-col items-center py-6">
          <div className="text-center max-w-xl">
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#1e1927]">
              Your Timeline Explorer
            </h1>
            <p className="mt-2 text-xs sm:text-sm font-medium text-[#5a5268]">
              See how different choices create different realities.
            </p>
          </div>

          {/* Interactive Branching Tree + Details Panel */}
          <div className="mt-10 w-full">
            <Timeline />
          </div>
        </main>

        <footer className="mx-auto w-full max-w-6xl text-center pt-2">
          <p className="text-[11px] text-[#8c839c]">
            Choices branch into infinite possibilities. You are always at the center.
          </p>
        </footer>
      </div>
    </Background>
  );
}
