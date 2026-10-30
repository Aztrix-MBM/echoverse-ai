"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface BackgroundProps {
  children: ReactNode;
}

export function Background({ children }: BackgroundProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#07060c] text-slate-100 selection:bg-purple-600/30 selection:text-white">
      {/* Living Celestial Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Core Violet Nebula (Center Top) */}
        <div
          className="absolute -top-[20%] left-1/2 -translate-x-1/2 h-[750px] w-[950px] rounded-full bg-gradient-to-b from-purple-600/25 via-indigo-600/15 to-transparent blur-[130px] animate-nebula"
        />

        {/* Amber Sunset Glow (Left Memory Rift) */}
        <div
          className="absolute top-[35%] -left-[15%] h-[600px] w-[600px] rounded-full bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-transparent blur-[120px] animate-nebula"
          style={{ animationDelay: "-4s" }}
        />

        {/* Cyan Future Starlight (Right Horizon) */}
        <div
          className="absolute top-[45%] -right-[15%] h-[650px] w-[650px] rounded-full bg-gradient-to-l from-cyan-500/18 via-teal-500/10 to-transparent blur-[120px] animate-nebula"
          style={{ animationDelay: "-8s" }}
        />

        {/* Cosmic Grid Floor Lines (Subtle Perspective Grid) */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Dynamic Twinkling Stars */}
        <div className="absolute inset-0">
          {[
            { top: "12%", left: "18%", size: 2, delay: 0 },
            { top: "28%", left: "74%", size: 3, delay: 1.5 },
            { top: "45%", left: "32%", size: 2, delay: 3 },
            { top: "62%", left: "85%", size: 2, delay: 0.8 },
            { top: "78%", left: "15%", size: 3, delay: 2.2 },
            { top: "85%", left: "55%", size: 1.5, delay: 4 },
            { top: "18%", left: "90%", size: 2.5, delay: 1.2 },
          ].map((star, idx) => (
            <motion.div
              key={idx}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: star.delay,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-white shadow-[0_0_8px_#ffffff]"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        {children}
      </div>
    </div>
  );
}
