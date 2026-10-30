"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Hourglass, Orbit, Compass } from "lucide-react";
import { CosmicBackground } from "@/components/CosmicBackground";

interface DimensionCardProps {
  id: string;
  title: string;
  subtitle: string;
  phrase: string;
  description: string;
  accent: string;
  borderHoverColor: string;
  glowColor: string;
  icon: React.ReactNode;
  isActive: boolean;
  comingSoonText?: string;
  href?: string;
}

function DimensionCard({
  title,
  phrase,
  description,
  accent,
  icon,
  isActive,
  comingSoonText,
  href,
}: DimensionCardProps) {
  const router = useRouter();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isActive && href && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      router.push(href);
    }
  };

  const cardContent = (
    <div
      className={`relative flex h-full flex-col justify-between rounded-md p-6 md:p-8 transition-all duration-fast ${
        isActive
          ? "panel-glass cursor-pointer hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(143,123,255,0.25)] active:scale-[0.98] border border-accent-parallel/40"
          : "panel-glass cursor-not-allowed opacity-60 border border-surface-border"
      }`}
    >
      <div>
        {/* Top bar: Icon and status tag */}
        <div className="flex items-center justify-between">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-sm"
            style={{
              backgroundColor: isActive
                ? "rgba(143, 123, 255, 0.15)"
                : "rgba(255, 255, 255, 0.05)",
              color: accent,
            }}
          >
            {icon}
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-medium tracking-wide"
            style={{
              backgroundColor: isActive
                ? "rgba(143, 123, 255, 0.15)"
                : "rgba(255, 255, 255, 0.05)",
              color: isActive ? accent : "var(--text-muted)",
              border: `1px solid ${isActive ? "rgba(143, 123, 255, 0.3)" : "var(--surface-border)"}`,
            }}
          >
            {isActive ? "Active Reality" : comingSoonText || "Coming Soon"}
          </span>
        </div>

        {/* Dimension Title & Identity Phrase */}
        <div className="mt-6">
          <h2 className="text-xl font-light text-text">{title}</h2>
          <p
            className="mt-1 text-sm font-medium tracking-wide"
            style={{ color: accent }}
          >
            &ldquo;{phrase}&rdquo;
          </p>
        </div>

        {/* Narrative Description */}
        <p className="mt-4 text-sm leading-relaxed text-text-muted">
          {description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-8 pt-4 border-t border-surface-border">
        {isActive ? (
          <div className="flex items-center justify-between text-sm font-medium text-accent-parallel">
            <span>Enter Parallel Reality</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1" />
          </div>
        ) : (
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Available in Phase 2</span>
            <span className="font-mono text-[10px] tracking-wider uppercase opacity-60">Locked</span>
          </div>
        )}
      </div>
    </div>
  );

  if (isActive && href) {
    return (
      <Link
        href={href}
        className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel rounded-md"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label={`${title} - ${phrase}. Active dimension.`}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <div
      tabIndex={-1}
      aria-disabled="true"
      aria-label={`${title} - ${phrase}. Coming soon in Phase 2.`}
      className="h-full"
    >
      {cardContent}
    </div>
  );
}

export default function ChooseDimensionPage() {
  return (
    <CosmicBackground>
      <div className="flex min-h-[100dvh] flex-col justify-between px-6 py-8 md:px-12 md:py-12">
        {/* Navigation Header */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors duration-fast hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel rounded-sm px-2 py-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </Link>
          <span className="text-xs text-text-muted">Step 1 of 3 · Dimension Selection</span>
        </header>

        {/* Main Content Area */}
        <main className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-full text-center"
          >
            <h1 className="text-hero font-light tracking-tight text-text">
              Choose Your Dimension
            </h1>
            <p className="mt-3 text-base text-text-muted max-w-lg mx-auto">
              Select which facet of your journey to explore.
            </p>

            {/* 3 Dimension Cards Grid */}
            <div className="mt-12 grid grid-cols-1 gap-6 text-left md:grid-cols-3">
              {/* Parallel (MVP Active) */}
              <DimensionCard
                id="parallel"
                title="Parallel Self"
                subtitle="Another path, same you"
                phrase="Another path, same you."
                description="Explore the timeline where you chose differently at a pivotal decision fork. Converse with your alternate self about the tradeoffs and life that followed."
                accent="var(--accent-parallel)"
                borderHoverColor="rgba(143, 123, 255, 0.5)"
                glowColor="rgba(143, 123, 255, 0.2)"
                icon={<Orbit className="h-6 w-6" aria-hidden="true" />}
                isActive={true}
                href="/setup?dimension=parallel"
              />

              {/* Past (Phase 2) */}
              <DimensionCard
                id="past"
                title="Past Self"
                subtitle="The you who was still deciding"
                phrase="The you who was still deciding."
                description="Reflect with a younger version of yourself. Revisit how you evaluated choices, what you prioritized, and what you have learned since."
                accent="var(--accent-past)"
                borderHoverColor="rgba(245, 185, 122, 0.5)"
                glowColor="rgba(245, 185, 122, 0.2)"
                icon={<Hourglass className="h-6 w-6" aria-hidden="true" />}
                isActive={false}
                comingSoonText="Phase 2"
              />

              {/* Future (Phase 2) */}
              <DimensionCard
                id="future"
                title="Future Self"
                subtitle="One possible path, not a promise"
                phrase="One possible path, not a promise."
                description="Explore one plausible horizon based on current aspirations. Thoughtful reflection on effort, uncertainty, and direction—never a prediction."
                accent="var(--accent-future)"
                borderHoverColor="rgba(94, 230, 255, 0.5)"
                glowColor="rgba(94, 230, 255, 0.2)"
                icon={<Compass className="h-6 w-6" aria-hidden="true" />}
                isActive={false}
                comingSoonText="Phase 2"
              />
            </div>
          </motion.div>
        </main>

        {/* Footer info */}
        <footer className="mx-auto w-full max-w-5xl text-center pt-4">
          <p className="text-xs text-text-muted/60">
            Parallel dimension is enabled for MVP testing. Past and Future dimensions will unlock in Phase 2.
          </p>
        </footer>
      </div>
    </CosmicBackground>
  );
}
