"use client";

import GlimmerVale from "@/components/glimmer/GlimmerVale";
import { GlimmerNav } from "@/components/landing/GlimmerNav";
import { GlimmerHero } from "@/components/landing/GlimmerHero";
import { GlimmerSections } from "@/components/landing/GlimmerSections";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#07060c] text-slate-100 overflow-x-clip">
      {/* Floating Minimal Navigation */}
      <GlimmerNav />

      {/* Main Viewport Content */}
      <main className="relative z-10 flex min-h-screen flex-col">
        {/* Hero Viewport with Scoped Glimmer Vale WebGL2 Canvas (Scrolls cleanly without fixed overlay lag) */}
        <div className="relative h-screen min-h-[640px] w-full overflow-hidden">
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-auto">
            <GlimmerVale
              speed={50}
              scale={100}
              density={100}
              sparkle={50}
              background="#000000"
              skyTop="#3A3F8E"
              skyHorizon="#62649A"
              advanced={{ grain: 0 }}
            />
          </div>

          {/* Seamless Bottom Fade Into Lower Sections */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-b from-transparent to-[#07060c]"
          />

          <div className="relative z-10 h-full">
            <GlimmerHero />
          </div>
        </div>

        {/* Scrollable Exploration Sections */}
        <GlimmerSections />
      </main>
    </div>
  );
}
