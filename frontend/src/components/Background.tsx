"use client";

import { ReactNode } from "react";
import { FloatingShapes } from "./FloatingShapes";

interface BackgroundProps {
  children: ReactNode;
  showFloatingShapes?: boolean;
}

export function Background({ children, showFloatingShapes = true }: BackgroundProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#fceee9] text-[#1e1927] selection:bg-[#745df0]/20 selection:text-[#1e1927]">
      {/* Soft Multi-Layered Pastel Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Warm Sunrise Peach Orb (Top Left) */}
        <div
          className="absolute -top-[15%] -left-[10%] h-[640px] w-[640px] rounded-full bg-gradient-to-br from-[#fedac2] via-[#f7c5a8] to-transparent opacity-75 blur-[100px] animate-ambient-float"
        />

        {/* Soft Lavender Twilight Glow (Top Right) */}
        <div
          className="absolute top-[10%] right-[-10%] h-[700px] w-[700px] rounded-full bg-gradient-to-bl from-[#dfd0f8] via-[#e8dcfa] to-transparent opacity-70 blur-[110px] animate-ambient-float"
          style={{ animationDelay: "-3s" }}
        />

        {/* Morning Sky Cyan Glow (Bottom Left) */}
        <div
          className="absolute -bottom-[15%] left-[10%] h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-[#cfe6fa] via-[#e4f1fe] to-transparent opacity-65 blur-[100px] animate-ambient-float"
          style={{ animationDelay: "-6s" }}
        />

        {/* Delicate Center Flare */}
        <div
          className="absolute top-[40%] left-[30%] h-[450px] w-[450px] rounded-full bg-[#fae3d9] opacity-45 blur-[90px]"
        />

        {/* Optional Organic Floating Spheres / Beads */}
        {showFloatingShapes && <FloatingShapes />}
      </div>

      {/* Main Foreground Content */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        {children}
      </div>
    </div>
  );
}
