"use client";

import { ReactNode } from "react";

interface BackgroundProps {
  children: ReactNode;
}

export function Background({ children }: BackgroundProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-[#1c1a3a] via-[#141228] to-[#0c0a1a] text-slate-100 selection:bg-purple-600/30 selection:text-white">
      {/* GPU-Cached Luminous Cosmic Canvas (Pure Radial Gradients — Zero CSS filter:blur overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden transform-gpu"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 65% 48% at 50% 0%, rgba(139, 92, 246, 0.28) 0%, rgba(99, 102, 241, 0.14) 40%, transparent 72%)",
            "radial-gradient(ellipse 75% 32% at 50% 0%, rgba(58, 63, 142, 0.28) 0%, rgba(98, 100, 154, 0.12) 45%, transparent 75%)",
            "radial-gradient(circle at 8% 58%, rgba(245, 158, 11, 0.16) 0%, rgba(244, 63, 94, 0.08) 38%, transparent 65%)",
            "radial-gradient(circle at 92% 65%, rgba(6, 182, 212, 0.16) 0%, rgba(20, 184, 166, 0.08) 38%, transparent 65%)",
          ].join(", "),
        }}
      >
        {/* Subtle Perspective Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Crisp Static Pinpoint Stars (Zero repaint behind glassmorphism cards) */}
        <div className="absolute inset-0">
          {[
            { top: "12%", left: "18%", size: 2, opacity: 0.7 },
            { top: "28%", left: "74%", size: 2.5, opacity: 0.85 },
            { top: "45%", left: "32%", size: 2, opacity: 0.55 },
            { top: "62%", left: "85%", size: 2, opacity: 0.65 },
            { top: "78%", left: "15%", size: 2.5, opacity: 0.75 },
            { top: "85%", left: "55%", size: 1.5, opacity: 0.5 },
            { top: "18%", left: "90%", size: 2, opacity: 0.8 },
          ].map((star, idx) => (
            <div
              key={idx}
              className="absolute rounded-full bg-white"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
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
