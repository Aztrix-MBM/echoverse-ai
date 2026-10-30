"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Orbit, Compass, Hourglass } from "lucide-react";
import { PrimaryButton } from "./PrimaryButton";

export function Hero() {
  return (
    <div className="relative mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-4 sm:py-6">
      {/* Left Vertical Floating Pill Selector (Exact Mockup Match) */}
      <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-3 rounded-full clay-pill p-3 shadow-lg lg:flex z-20">
        <Link
          href="/setup?dimension=past"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wider text-[#5a5268] transition-all hover:bg-white/80 hover:text-[#e88656]"
        >
          <Hourglass className="h-3.5 w-3.5 text-[#e88656]" />
          <span>PAST</span>
        </Link>
        <Link
          href="/setup?dimension=parallel"
          className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#745df0] shadow-sm border border-white/90"
        >
          <Orbit className="h-3.5 w-3.5 text-[#745df0]" />
          <span>PARALLEL</span>
        </Link>
        <Link
          href="/setup?dimension=future"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wider text-[#5a5268] transition-all hover:bg-white/80 hover:text-[#38b6db]"
        >
          <Compass className="h-3.5 w-3.5 text-[#38b6db]" />
          <span>FUTURE</span>
        </Link>
      </div>

      {/* Center Cinematic Card Frame with Archway Portal Environment (Screen 1 Exact Match) */}
      <div className="relative w-full max-w-4xl overflow-hidden rounded-[36px] sm:rounded-[44px] border-2 border-white/90 bg-white/50 shadow-[0_25px_60px_-15px_rgba(112,89,145,0.2)] backdrop-blur-md">
        <div className="relative h-[480px] sm:h-[540px] md:h-[580px] w-full overflow-hidden">
          {/* Layer 1: Multi-layered Cinematic Architectural SVG Portal (Sunrise, Water, Concentric Arches, Silhouette Figure) */}
          <div className="absolute inset-0">
            <svg
              className="h-full w-full object-cover"
              viewBox="0 0 1200 700"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                {/* Sky & Horizon Gradient */}
                <linearGradient id="heroSky" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#dce8f8" />
                  <stop offset="35%" stopColor="#eedcf4" />
                  <stop offset="65%" stopColor="#fbe0cf" />
                  <stop offset="85%" stopColor="#ffd8b8" />
                  <stop offset="100%" stopColor="#f8cbaf" />
                </linearGradient>

                {/* Calm Reflective Water Surface */}
                <linearGradient id="heroWater" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#f8cbaf" />
                  <stop offset="25%" stopColor="#fad7c3" />
                  <stop offset="65%" stopColor="#edd8f0" />
                  <stop offset="100%" stopColor="#e4ddf7" />
                </linearGradient>

                {/* Soft Horizon Sunrise Flare */}
                <radialGradient id="heroSun" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="30%" stopColor="#ffe4c4" stopOpacity="0.8" />
                  <stop offset="65%" stopColor="#f8a77a" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#f8a77a" stopOpacity="0" />
                </radialGradient>

                {/* Sandstone Arch Gradients */}
                <linearGradient id="heroArchOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f7efe8" />
                  <stop offset="50%" stopColor="#ebdcd2" />
                  <stop offset="100%" stopColor="#dfcec4" />
                </linearGradient>

                <linearGradient id="heroArchInner" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#fbf3ec" />
                  <stop offset="100%" stopColor="#ebd6c9" />
                </linearGradient>

                {/* Clay sphere 3D gradients */}
                <radialGradient id="heroSphere1" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#ebd9cd" />
                  <stop offset="90%" stopColor="#c8b0a1" />
                  <stop offset="100%" stopColor="#a3897a" />
                </radialGradient>
              </defs>

              {/* 1. Ethereal Sky */}
              <rect width="1200" height="700" fill="url(#heroSky)" />

              {/* 2. Horizon Sun Flare */}
              <circle cx="600" cy="420" r="300" fill="url(#heroSun)" />

              {/* 3. Calm Reflective Water */}
              <path
                d="M 0 440 Q 300 425 600 430 Q 900 425 1200 440 L 1200 700 L 0 700 Z"
                fill="url(#heroWater)"
              />

              {/* 4. Concentric Sandstone Archway Portals Framing the View */}
              {/* Outer Left Archway */}
              <path
                d="M -100 700 L -100 280 C -100 110, 50 -30, 260 -30 C 460 -30, 540 90, 540 280 L 540 700 Z"
                fill="url(#heroArchOuter)"
                opacity="0.88"
              />
              {/* Inner Left Archway */}
              <path
                d="M -50 700 L -50 320 C -50 170, 70 40, 250 40 C 410 40, 480 150, 480 320 L 480 700 Z"
                fill="url(#heroArchInner)"
              />

              {/* Outer Right Archway */}
              <path
                d="M 1300 700 L 1300 280 C 1300 110, 1150 -30, 940 -30 C 740 -30, 660 90, 660 280 L 660 700 Z"
                fill="url(#heroArchOuter)"
                opacity="0.88"
              />
              {/* Inner Right Archway */}
              <path
                d="M 1250 700 L 1250 320 C 1250 170, 1130 40, 950 40 C 790 40, 720 150, 720 320 L 720 700 Z"
                fill="url(#heroArchInner)"
              />

              {/* 5. Smooth Stone Terrace Platform Overlooking Water */}
              <path
                d="M 280 520 C 280 470, 420 440, 600 440 C 780 440, 920 470, 920 520 L 960 700 L 240 700 Z"
                fill="#fbf5ee"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="2"
              />

              {/* Water Platform Edge Highlight */}
              <ellipse
                cx="600"
                cy="442"
                rx="140"
                ry="12"
                fill="#ffffff"
                opacity="0.4"
              />

              {/* 6. Human Silhouette Seated Cross-legged (Reflective Meditating Figure) */}
              <g
                id="meditatingFigure"
                transform="translate(600, 460) scale(0.68)"
                className="transition-transform duration-500 hover:scale-105"
              >
                {/* Silhouette Shadow */}
                <ellipse cx="0" cy="55" rx="55" ry="12" fill="rgba(60,40,75,0.3)" />

                {/* Head */}
                <circle cx="0" cy="-45" r="16" fill="#1b1625" />
                {/* Neck & Shoulders */}
                <path
                  d="M -12 -30 C -8 -34, 8 -34, 12 -30 C 20 -24, 38 -10, 42 10 L 40 40 C 35 45, 20 48, 0 48 C -20 48, -35 45, -40 40 L -42 10 C -38 -10, -20 -24, -12 -30 Z"
                  fill="#1b1625"
                />
                {/* Crossed Legs & Torso Base */}
                <ellipse cx="0" cy="38" rx="54" ry="20" fill="#1b1625" />
              </g>

              {/* 7. Organic Sculptural Clay Spheres on the Terrace Ground */}
              {/* Left Spheres */}
              <circle
                cx="160"
                cy="560"
                r="42"
                fill="url(#heroSphere1)"
                filter="drop-shadow(0 15px 20px rgba(110,80,60,0.2))"
              />
              <circle
                cx="210"
                cy="590"
                r="24"
                fill="url(#heroSphere1)"
                filter="drop-shadow(0 10px 15px rgba(110,80,60,0.2))"
              />

              {/* Right Spheres */}
              <circle
                cx="1030"
                cy="570"
                r="46"
                fill="url(#heroSphere1)"
                filter="drop-shadow(0 15px 20px rgba(110,80,60,0.2))"
              />
              <circle
                cx="975"
                cy="600"
                r="26"
                fill="url(#heroSphere1)"
                filter="drop-shadow(0 10px 15px rgba(110,80,60,0.2))"
              />
            </svg>
          </div>

          {/* Layer 2: Interactive Real Typography, Subtitles, and Dark Pill CTA Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex flex-col items-center max-w-lg mt-[-80px] sm:mt-[-100px] pointer-events-auto"
            >
              {/* Brand Title (Matching Mockup Serif Font) */}
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#1c1726]">
                EchoVerse
              </h1>

              {/* Tagline */}
              <p className="mt-2 text-sm sm:text-base font-medium tracking-wide text-[#383144]">
                Every Choice Creates an Echo
              </p>

              {/* Subtitle */}
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#585066]">
                Explore different versions of you.
                <br />
                <span className="font-medium text-[#2d263a]">
                  Revisit. Rethink. Redefine.
                </span>
              </p>

              {/* Primary Dark Pill Button (Exact Mockup Match) */}
              <div className="mt-6 sm:mt-8">
                <PrimaryButton href="/choose">Enter Your Journey</PrimaryButton>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Watch The Journey + Reflective Quote (Exact Mockup Match) */}
      <footer className="mt-4 flex w-full max-w-4xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left z-20">
        <Link
          href="/choose"
          className="inline-flex items-center gap-2.5 rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
        >
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1b1625] text-white">
            <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
          </div>
          <span>Watch The Journey</span>
        </Link>

        <div className="max-w-xs text-center sm:text-right">
          <p className="font-display italic text-xs leading-relaxed text-[#4d445c]">
            &ldquo;Different choices. Different realities. All still you.&rdquo;
          </p>
        </div>
      </footer>
    </div>
  );
}
