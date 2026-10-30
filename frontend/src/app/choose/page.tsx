"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Hourglass, Orbit, Compass } from "lucide-react";
import { Background } from "@/components/Background";
import { DimensionCard } from "@/components/DimensionCard";

export default function ChooseDimensionPage() {
  return (
    <Background>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10 pt-16">
        {/* Top Navbar */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
          <span className="font-display italic text-xs text-[#5a5268]">
            EchoVerse Dimension Selection
          </span>
        </header>

        {/* Central Content */}
        <main className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-full"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#1e1927]">
              Choose Your Dimension
            </h1>
            <p className="mt-2 text-xs sm:text-sm font-medium text-[#5a5268]">
              Which version of you would you like to meet?
            </p>

            {/* Three Major Dimension Cards (Exact Mockup Match) */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 items-center">
              {/* 1. Past */}
              <DimensionCard
                id="past"
                title="Past"
                description="Revisit your journey and see how far you've come."
                icon={<Hourglass className="h-5 w-5 text-[#e88656]" />}
                iconBg="bg-[#fdede4]"
                href="/setup?dimension=past"
              />

              {/* 2. Parallel (Elevated Hero Card) */}
              <DimensionCard
                id="parallel"
                title="Parallel"
                badge="MVP"
                description="Explore another reality where life took a different path."
                icon={<Orbit className="h-5 w-5 text-[#745df0]" />}
                iconBg="bg-[#eeeafc]"
                href="/setup?dimension=parallel"
                isCenter={true}
              />

              {/* 3. Future */}
              <DimensionCard
                id="future"
                title="Future"
                description="Meet a possible future you and get new perspectives."
                icon={<Compass className="h-5 w-5 text-[#38b6db]" />}
                iconBg="bg-[#e4f6fc]"
                href="/setup?dimension=future"
              />
            </div>
          </motion.div>
        </main>

        <footer className="mx-auto w-full max-w-5xl text-center pt-2">
          <p className="text-[11px] text-[#8c839c]">
            Every choice creates a distinct trajectory. Select a dimension to begin.
          </p>
        </footer>
      </div>
    </Background>
  );
}
