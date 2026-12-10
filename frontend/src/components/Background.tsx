"use client";

import { ReactNode } from "react";

interface BackgroundProps {
  children: ReactNode;
}

export function Background({ children }: BackgroundProps) {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip text-slate-100 selection:bg-purple-600/30 selection:text-white"
      style={{
        backgroundColor: "#0c0a1a",
        backgroundImage: [
          "radial-gradient(ellipse 65% 42% at 50% 0%, rgba(139, 92, 246, 0.28) 0%, rgba(99, 102, 241, 0.12) 42%, transparent 72%)",
          "radial-gradient(circle at 8% 58%, rgba(245, 158, 11, 0.14) 0%, rgba(244, 63, 94, 0.06) 38%, transparent 65%)",
          "radial-gradient(circle at 92% 65%, rgba(6, 182, 212, 0.14) 0%, rgba(20, 184, 166, 0.06) 38%, transparent 65%)",
          "linear-gradient(180deg, #1c1a3a 0%, #141228 48%, #0c0a1a 100%)",
        ].join(", "),
      }}
    >
      {/* Crisp Static Stars (Zero fixed compositor layer overhead) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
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

      {/* Children Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
