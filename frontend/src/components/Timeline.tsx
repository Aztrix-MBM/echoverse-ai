"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  MapPin,
  TrendingUp,
  CheckCircle2,
  Heart,
} from "lucide-react";
import { PrimaryButton } from "./PrimaryButton";

interface TimelineBranch {
  id: string;
  title: string;
  role: string;
  image: string;
  details: {
    role: string;
    location: string;
    stability: string;
    growth: string;
    purpose: string;
  };
}

export function Timeline() {
  const branches: TimelineBranch[] = [
    {
      id: "current",
      title: "Current Path",
      role: "Software Developer",
      image: "/assets/mockup/card_future_art_2x.png",
      details: {
        role: "Software Developer",
        location: "Switzerland",
        stability: "Financial Stability",
        growth: "Personal Growth",
        purpose: "Meaningful Work",
      },
    },
    {
      id: "design",
      title: "What if I chose Design?",
      role: "UX Designer",
      image: "/assets/mockup/card_parallel_art_2x.png",
      details: {
        role: "UX & Product Designer",
        location: "Amsterdam",
        stability: "Creative Autonomy",
        growth: "Visual Craft & Storytelling",
        purpose: "Human-Centered Design",
      },
    },
    {
      id: "startup",
      title: "What if I started a Startup?",
      role: "Founder & CEO",
      image: "/assets/mockup/card_past_art_2x.png",
      details: {
        role: "Tech Startup Founder",
        location: "San Francisco",
        stability: "High Risk / High Upside",
        growth: "Resilience & Leadership",
        purpose: "Solving Global Problems",
      },
    },
    {
      id: "abroad",
      title: "What if I moved Abroad?",
      role: "International Career",
      image: "/assets/mockup/setup_portal_art_2x.png",
      details: {
        role: "Global Systems Architect",
        location: "Singapore & London",
        stability: "Global Mobility",
        growth: "Cross-Cultural Mastery",
        purpose: "Worldwide Impact",
      },
    },
  ];

  const [activeBranch, setActiveBranch] = useState<TimelineBranch>(branches[0]);

  return (
    <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* Left Column: Interactive Branch Tree (7 cols) */}
      <div className="relative lg:col-span-7 flex flex-col justify-center">
        <div className="relative flex items-center py-4">
          {/* Root Origin Node: You (2024) */}
          <div className="relative z-10 flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center rounded-full bg-[#1b1625] text-white shadow-xl border-2 border-white/90">
            <span className="font-display text-xs font-semibold">You</span>
            <span className="text-[10px] opacity-70">(2024)</span>
          </div>

          {/* Branch Connectors & Option Cards */}
          <div className="ml-6 flex-1 space-y-3.5">
            {branches.map((b) => {
              const isSelected = activeBranch.id === b.id;

              return (
                <div
                  key={b.id}
                  onClick={() => setActiveBranch(b)}
                  className={`group relative flex items-center gap-3.5 rounded-2xl p-2.5 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "clay-surface border-2 border-[#745df0] shadow-[0_10px_30px_rgba(116,93,240,0.2)] translate-x-2 bg-white/95"
                      : "bg-white/60 hover:bg-white/85 hover:translate-x-1 border border-white/70"
                  }`}
                >
                  {/* Thumbnail Artwork */}
                  <div className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-xl border border-white/80 shadow-sm">
                    <Image
                      src={b.image}
                      alt={b.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <p
                      className={`truncate text-xs font-semibold ${
                        isSelected ? "text-[#745df0]" : "text-[#1e1927]"
                      }`}
                    >
                      {b.title}
                    </p>
                    <p className="truncate text-[11px] text-[#5a5268]">
                      {b.role}
                    </p>
                  </div>

                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs transition-colors ${
                      isSelected
                        ? "bg-[#745df0] text-white"
                        : "bg-black/5 text-[#8c839c] group-hover:bg-black/10"
                    }`}
                  >
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Timeline Detail Card (5 cols) */}
      <motion.div
        key={activeBranch.id}
        initial={{ opacity: 0, x: 15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="clay-surface rounded-[36px] p-6 sm:p-8 lg:col-span-5 shadow-xl border-2 border-white/95"
      >
        <div className="border-b border-black/5 pb-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#745df0]">
            Current Trajectory
          </span>
          <h3 className="font-display mt-1 text-2xl font-normal text-[#1e1927]">
            {activeBranch.title}
          </h3>
        </div>

        {/* Attributes checklist */}
        <div className="my-6 space-y-3.5 text-xs text-[#1e1927]">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eee9fd] text-[#745df0]">
              <Briefcase className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium">{activeBranch.details.role}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e3f4fb] text-[#38b6db]">
              <MapPin className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium">{activeBranch.details.location}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fdede4] text-[#e88656]">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium">{activeBranch.details.stability}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium">{activeBranch.details.growth}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <Heart className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium">{activeBranch.details.purpose}</span>
          </div>
        </div>

        {/* CTA Button */}
        <PrimaryButton href="/chat" className="w-full">
          Explore This Reality
        </PrimaryButton>
      </motion.div>
    </div>
  );
}

