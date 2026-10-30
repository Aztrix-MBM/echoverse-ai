"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Hourglass, Orbit, Compass } from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";

interface DimensionCardProps {
  id: string;
  title: string;
  description: string;
  gradientTop: string;
  orbColor: string;
  iconBg: string;
  icon: React.ReactNode;
  isActive: boolean;
  href?: string;
  badge?: string;
}

function DimensionPillCard({
  title,
  description,
  gradientTop,
  orbColor,
  iconBg,
  icon,
  isActive,
  href,
  badge,
}: DimensionCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    if (isActive && href) {
      router.push(href);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[36px] p-4 transition-all duration-300 ${
        isActive
          ? "cursor-pointer glass-card hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(116,93,240,0.22)] border-2 border-white/90"
          : "glass-card opacity-75 cursor-pointer hover:-translate-y-1"
      }`}
      style={{ minHeight: "440px" }}
    >
      {/* Top Arched Scene Window with Sunset/Twilight Portal Graphic */}
      <div
        className={`relative flex h-52 w-full flex-col items-center justify-end overflow-hidden rounded-[28px] p-4 ${gradientTop} shadow-inner border border-white/50`}
      >
        {/* Soft floating planetary orb */}
        <div
          className={`absolute top-6 h-20 w-20 rounded-full blur-[1px] shadow-lg ${orbColor}`}
        />

        {/* Silhouette Figure meditating at the horizon (Exact Mockup Match) */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="h-5 w-5 rounded-full bg-text-primary/70 shadow-sm" />
          <div className="h-3 w-8 rounded-t-full bg-text-primary/70 mt-0.5" />
          <div className="mt-1 h-1 w-14 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 text-center">
        <div>
          {/* Centered Line Icon Tag */}
          <div className="mx-auto -mt-8 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md border border-white/80">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${iconBg}`}>
              {icon}
            </div>
          </div>

          {/* Title & Badge */}
          <div className="mt-3 flex items-center justify-center gap-2">
            <h2 className="font-display text-2xl font-normal text-text-primary">
              {title}
            </h2>
            {badge && (
              <span className="rounded-full bg-accent-parallel/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-parallel">
                {badge}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
            {description}
          </p>
        </div>

        {/* Circular Action Arrow Button (Exact Mockup Match) */}
        <div className="mt-6 flex justify-center">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-fast ${
              isActive
                ? "bg-white text-text-primary shadow-md border border-white/90 group-hover:bg-cta-dark group-hover:text-white group-hover:scale-110"
                : "bg-white/60 text-text-tertiary border border-white/40"
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChooseDimensionPage() {
  return (
    <MockupBackground>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10">
        {/* Top Navbar */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/90 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
          <span className="font-display italic text-xs text-text-secondary">
            EchoVerse Dimension Portal
          </span>
        </header>

        {/* Central Content */}
        <main className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-full"
          >
            <h1 className="font-display text-4xl font-normal tracking-tight text-text-primary md:text-5xl">
              Choose Your Dimension
            </h1>
            <p className="mt-2 text-xs font-medium text-text-secondary md:text-sm">
              Which version of you would you like to meet?
            </p>

            {/* Three Arched Dimension Cards (Exact Mockup Layout) */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* 1. Past */}
              <DimensionPillCard
                id="past"
                title="Past"
                description="Revisit your journey and see how far you've come."
                gradientTop="bg-gradient-to-b from-[#fcdbc7] via-[#f7b794] to-[#eed0be]"
                orbColor="bg-gradient-to-tr from-[#f89b65] to-[#fedbc8]"
                iconBg="bg-[#fcedde] text-[#e88656]"
                icon={<Hourglass className="h-4 w-4" />}
                isActive={true}
                href="/setup?dimension=past"
              />

              {/* 2. Parallel (Hero Active) */}
              <DimensionPillCard
                id="parallel"
                title="Parallel"
                badge="MVP"
                description="Explore another reality where life took a different path."
                gradientTop="bg-gradient-to-b from-[#ded5f8] via-[#c6b6f3] to-[#e4dcf7]"
                orbColor="bg-gradient-to-tr from-[#7c62f2] to-[#c7b4fb]"
                iconBg="bg-[#eeeafc] text-[#745df0]"
                icon={<Orbit className="h-4 w-4" />}
                isActive={true}
                href="/setup?dimension=parallel"
              />

              {/* 3. Future */}
              <DimensionPillCard
                id="future"
                title="Future"
                description="Meet a possible future you and get new perspectives."
                gradientTop="bg-gradient-to-b from-[#cae9f6] via-[#a3dcf1] to-[#d6effa]"
                orbColor="bg-gradient-to-tr from-[#3ab5dc] to-[#bfe8f7]"
                iconBg="bg-[#e4f6fc] text-[#38b6db]"
                icon={<Compass className="h-4 w-4" />}
                isActive={true}
                href="/setup?dimension=future"
              />
            </div>
          </motion.div>
        </main>

        <footer className="mx-auto w-full max-w-5xl text-center pt-2">
          <p className="text-[11px] text-text-tertiary">
            Every choice creates a distinct trajectory. Select a dimension to begin.
          </p>
        </footer>
      </div>
    </MockupBackground>
  );
}
