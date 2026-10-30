"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Hourglass, Orbit, Compass } from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";

interface DimensionCardProps {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  iconBg: string;
  icon: React.ReactNode;
  isActive: boolean;
  href?: string;
  badge?: string;
  isCenter?: boolean;
}

function DimensionPillCard({
  title,
  description,
  imageSrc,
  iconBg,
  icon,
  isActive,
  href,
  badge,
  isCenter,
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
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[36px] p-3.5 transition-all duration-300 ${
        isCenter
          ? "glass-card border-2 border-white/95 shadow-[0_20px_50px_rgba(116,93,240,0.28)] md:-translate-y-3 cursor-pointer"
          : "glass-card hover:-translate-y-1.5 border border-white/85 shadow-card cursor-pointer"
      }`}
      style={{ minHeight: "470px" }}
    >
      {/* Top Arched Scene Window with Photorealistic Artwork */}
      <div className="relative h-56 w-full overflow-hidden rounded-[28px] border border-white/70 shadow-sm">
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 text-center">
        <div>
          {/* Centered Line Icon Tag floating over image bottom */}
          <div className="mx-auto -mt-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg border border-white/90 z-10 relative">
            <div className={`flex h-9 w-9 items-center justify-center rounded-full ${iconBg}`}>
              {icon}
            </div>
          </div>

          {/* Title & Badge */}
          <div className="mt-3 flex items-center justify-center gap-2">
            <h2 className="font-display text-2xl font-normal text-text-primary">
              {title}
            </h2>
            {badge && (
              <span className="rounded-full bg-accent-parallel/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-accent-parallel">
                {badge}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-2 text-xs leading-relaxed text-text-secondary px-2">
            {description}
          </p>
        </div>

        {/* Circular Action Arrow Button (Exact Mockup Match) */}
        <div className="mt-6 flex justify-center">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-fast ${
              isActive
                ? "bg-white text-text-primary shadow-md border border-white/90 group-hover:bg-[#1b1625] group-hover:text-white group-hover:scale-110"
                : "bg-white/70 text-text-tertiary border border-white/50"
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
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10 pt-16">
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
            EchoVerse Dimension Selection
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

            {/* Three Arched Dimension Cards with Authentic Art (Exact Mockup Match) */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 items-center">
              {/* 1. Past */}
              <DimensionPillCard
                id="past"
                title="Past"
                description="Revisit your journey and see how far you've come."
                imageSrc="/assets/mockup/card_past_art_2x.png"
                iconBg="bg-[#fcedde] text-[#e88656]"
                icon={<Hourglass className="h-4 w-4" />}
                isActive={true}
                href="/setup?dimension=past"
              />

              {/* 2. Parallel (Hero Active Elevated) */}
              <DimensionPillCard
                id="parallel"
                title="Parallel"
                badge="MVP"
                description="Explore another reality where life took a different path."
                imageSrc="/assets/mockup/card_parallel_art_2x.png"
                iconBg="bg-[#eeeafc] text-[#745df0]"
                icon={<Orbit className="h-4 w-4" />}
                isActive={true}
                isCenter={true}
                href="/setup?dimension=parallel"
              />

              {/* 3. Future */}
              <DimensionPillCard
                id="future"
                title="Future"
                description="Meet a possible future you and get new perspectives."
                imageSrc="/assets/mockup/card_future_art_2x.png"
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
