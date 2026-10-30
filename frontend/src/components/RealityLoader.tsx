"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

interface RealityLoaderProps {
  stage: number;
  progressPercent: number;
}

export function RealityLoader({ stage, progressPercent }: RealityLoaderProps) {
  const stages = [
    { num: 1, text: "Understanding your story" },
    { num: 2, text: "Mapping possible paths" },
    { num: 3, text: "Creating your other self" },
    { num: 4, text: "Aligning memories" },
  ];

  return (
    <div className="w-full text-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#1e1927]">
          Crafting Your Reality...
        </h1>
        <p className="mt-2 text-xs sm:text-sm font-medium text-[#5a5268]">
          Building a timeline based on your choices.
        </p>

        {/* 2-Column: Left Organic Sculptural Cosmic Pod + Right Checklist */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          {/* Left: Sculptural Organic Clay Pod with Glowing Planetary Orb (Exact Screen 4 Mockup) */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-64 w-64 overflow-hidden rounded-[36px] shadow-2xl border-2 border-white/90 bg-white/40 backdrop-blur-md p-2">
              <svg
                className="h-full w-full object-cover"
                viewBox="0 0 320 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Planet sphere gradient */}
                  <radialGradient id="planetCore" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="25%" stopColor="#d5c4fb" />
                    <stop offset="60%" stopColor="#7a5df2" />
                    <stop offset="90%" stopColor="#3b208c" />
                    <stop offset="100%" stopColor="#1e0c52" />
                  </radialGradient>

                  <radialGradient id="podGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="40%" stopColor="#f8d6c4" stopOpacity="0.65" />
                    <stop offset="80%" stopColor="#d5c2fa" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#d5c2fa" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="sculptureShell" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#fdf7f2" />
                    <stop offset="100%" stopColor="#ebdcd0" />
                  </linearGradient>
                </defs>

                {/* Ambient glow */}
                <circle cx="160" cy="160" r="140" fill="url(#podGlow)" />

                {/* Organic Sculpted Clay Shell Base */}
                <path
                  d="M 60 160 C 60 70, 120 40, 200 40 C 260 40, 290 80, 290 140 C 290 220, 230 280, 150 280 C 80 280, 60 230, 60 160 Z"
                  fill="url(#sculptureShell)"
                  filter="drop-shadow(0 15px 30px rgba(110,80,140,0.18))"
                />

                {/* Inner Pod Cavity */}
                <ellipse
                  cx="165"
                  cy="155"
                  rx="92"
                  ry="86"
                  fill="#f4e9df"
                  stroke="rgba(255,255,255,0.95)"
                  strokeWidth="3"
                />

                {/* Central Glowing Planetary Orb */}
                <circle
                  cx="165"
                  cy="155"
                  r="68"
                  fill="url(#planetCore)"
                  filter="drop-shadow(0 10px 25px rgba(116,93,240,0.5))"
                />

                {/* Atmospheric planetary ring */}
                <ellipse
                  cx="165"
                  cy="155"
                  rx="84"
                  ry="24"
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  fill="none"
                  opacity="0.9"
                  transform="rotate(-20 165 155)"
                />
              </svg>
            </div>
          </div>

          {/* Right: Stage Checklist */}
          <div className="space-y-4 text-left pl-0 md:pl-6">
            {stages.map((s) => {
              const isDone = stage > s.num;
              const isCurrent = stage === s.num;

              return (
                <div
                  key={s.num}
                  className={`flex items-center gap-3.5 text-sm transition-all duration-300 ${
                    isDone
                      ? "text-[#1e1927] font-semibold"
                      : isCurrent
                      ? "text-[#745df0] font-semibold"
                      : "text-[#8c839c]/60"
                  }`}
                >
                  {isDone ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1b1625] text-white shadow-sm">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                  ) : isCurrent ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#745df0]/20 text-[#745df0]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    </div>
                  ) : (
                    <div className="h-5 w-5 rounded-full border border-gray-300 bg-white/70" />
                  )}
                  <span>{s.text}</span>
                </div>
              );
            })}

            <p className="pt-2 text-xs font-display italic text-[#8c839c]">
              Almost ready...
            </p>
          </div>
        </div>

        {/* Bottom Progress Bar with 68% (Exact Mockup Match) */}
        <div className="mt-12 mx-auto max-w-lg">
          <div className="flex items-center gap-4">
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/80 border border-white/90 p-0.5 shadow-inner">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#e88656] via-[#745df0] to-[#38b6db] transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-mono text-xs font-semibold text-[#1e1927]">
              {progressPercent}%
            </span>
          </div>

          <p className="mt-6 font-display italic text-xs text-[#5a5268]">
            &ldquo;Every choice leads to a new version of you.&rdquo;
          </p>
        </div>
      </motion.div>
    </div>
  );
}

