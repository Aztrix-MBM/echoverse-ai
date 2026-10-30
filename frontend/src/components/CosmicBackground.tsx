"use client";

import dynamic from "next/dynamic";
import { ReactNode } from "react";

// Lazy-load starfield after first paint per Section 12
const Starfield = dynamic(
  () => import("./Starfield").then((mod) => mod.Starfield),
  { ssr: false }
);

interface CosmicBackgroundProps {
  children: ReactNode;
}

export function CosmicBackground({ children }: CosmicBackgroundProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-bg text-text">
      {/* Layer 2: Static CSS radial-gradient nebula (two subtle gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 50% 25%, rgba(143, 123, 255, 0.08) 0%, transparent 55%),
            radial-gradient(circle at 80% 85%, rgba(94, 230, 255, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      {/* Layer 3: Starfield canvas */}
      <Starfield />

      {/* Content Layer */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        {children}
      </div>
    </div>
  );
}

