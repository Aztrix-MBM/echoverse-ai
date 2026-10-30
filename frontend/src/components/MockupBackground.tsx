"use client";

import { ReactNode } from "react";

interface MockupBackgroundProps {
  children: ReactNode;
}

export function MockupBackground({ children }: MockupBackgroundProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#f7ede8] text-text-primary selection:bg-accent-parallel/20 selection:text-text-primary">
      {/* Dreamy Ambient Gradient Spheres (Directly matching the sunset-to-dawn mockup tone) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Warm Golden Sunrise Orb (Top Left Arch) */}
        <div
          className="absolute -top-[15%] -left-[10%] h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[#fedac2] via-[#f7c5a8] to-transparent opacity-70 blur-[90px] animate-ambient"
        />

        {/* Soft Lavender Twilight Orb (Center Right) */}
        <div
          className="absolute top-[20%] right-[-8%] h-[650px] w-[650px] rounded-full bg-gradient-to-bl from-[#dfd0f8] via-[#e8dcfa] to-transparent opacity-65 blur-[100px] animate-ambient"
          style={{ animationDelay: "-4s" }}
        />

        {/* Ethereal Morning Cyan Orb (Bottom Left) */}
        <div
          className="absolute -bottom-[10%] left-[15%] h-[550px] w-[550px] rounded-full bg-gradient-to-tr from-[#cfe6fa] via-[#e4f1fe] to-transparent opacity-60 blur-[90px] animate-ambient"
          style={{ animationDelay: "-8s" }}
        />

        {/* Delicate Peach Center Flare */}
        <div
          className="absolute top-[45%] left-[35%] h-[400px] w-[400px] rounded-full bg-[#fae3d9] opacity-40 blur-[80px]"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        {children}
      </div>
    </div>
  );
}

