"use client";

import GlimmerVale from "@/components/glimmer/GlimmerVale";
import { GlimmerNav } from "@/components/landing/GlimmerNav";
import { GlimmerHero } from "@/components/landing/GlimmerHero";
import { GlimmerSections } from "@/components/landing/GlimmerSections";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-slate-100 overflow-x-hidden">
      {/* Full-viewport Cinematic Glimmer Vale WebGL2 Canvas */}
      <div className="fixed inset-0 z-0 h-screen w-full overflow-hidden pointer-events-auto transform-gpu will-change-transform">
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

      {/* Floating Minimal Navigation */}
      <GlimmerNav />

      {/* Main Viewport Content Floating Over The Glimmer Vale World */}
      <main className="relative z-10 flex min-h-screen flex-col">
        {/* Cinematic First Viewport */}
        <GlimmerHero />

        {/* Scrollable Exploration Sections */}
        <GlimmerSections />
      </main>
    </div>
  );
}
