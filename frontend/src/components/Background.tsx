"use client";

import { ReactNode } from "react";

interface BackgroundProps {
  children: ReactNode;
}

export function Background({ children }: BackgroundProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-[#1c1a3a] via-[#141228] to-[#0c0a1a] text-slate-100 selection:bg-purple-600/30 selection:text-white">
      {/* Living Luminous Canvas with GPU Optimization */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden transform-gpu"
      >
        {/* Core Violet & Periwinkle Sky Glow (Top Center) */}
        <div
          className="absolute -top-[15%] left-1/2 -translate-x-1/2 h-[550px] w-[700px] md:h-[750px] md:w-[1000px] rounded-full bg-gradient-to-b from-purple-500/30 via-indigo-500/20 to-transparent blur-[70px] md:blur-[120px] md:animate-nebula will-change-transform"
        />

        {/* Ambient Top Horizon Glow (Matches Glimmer Vale Sky) */}
        <div
          className="absolute top-0 left-0 right-0 h-[280px] md:h-[350px] bg-gradient-to-b from-[#3a3f8e]/25 via-[#62649a]/10 to-transparent blur-[50px] md:blur-[80px]"
        />

        {/* Amber Sunset Glow (Left Memory Rift) */}
        <div
          className="absolute top-[30%] -left-[10%] h-[450px] w-[450px] md:h-[600px] md:w-[600px] rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/10 to-transparent blur-[70px] md:blur-[120px] md:animate-nebula will-change-transform"
          style={{ animationDelay: "-4s" }}
        />

        {/* Cyan Future Starlight (Right Horizon) */}
        <div
          className="absolute top-[40%] -right-[10%] h-[450px] w-[450px] md:h-[650px] md:w-[650px] rounded-full bg-gradient-to-l from-cyan-500/20 via-teal-500/10 to-transparent blur-[70px] md:blur-[120px] md:animate-nebula will-change-transform"
          style={{ animationDelay: "-8s" }}
        />

        {/* Subtle Perspective Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Lightweight Pure CSS Twinkling Stars (Zero JS Thread Overhead) */}
        <div className="absolute inset-0">
          {[
            { top: "12%", left: "18%", size: 2, delay: "0s" },
            { top: "28%", left: "74%", size: 3, delay: "1.5s" },
            { top: "45%", left: "32%", size: 2, delay: "3s" },
            { top: "62%", left: "85%", size: 2, delay: "0.8s" },
            { top: "78%", left: "15%", size: 3, delay: "2.2s" },
            { top: "85%", left: "55%", size: 1.5, delay: "4s" },
            { top: "18%", left: "90%", size: 2.5, delay: "1.2s" },
          ].map((star, idx) => (
            <div
              key={idx}
              className="absolute rounded-full bg-white shadow-[0_0_8px_#ffffff] animate-pulse"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDuration: "3.5s",
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* Children Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
