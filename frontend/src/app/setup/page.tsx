"use client";

import { useState, useId, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Calendar,
  Briefcase,
  Target,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";

function SetupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimension = searchParams.get("dimension") || "parallel";

  const [displayName, setDisplayName] = useState("");
  const [age, setAge] = useState("");
  const [currentStage, setCurrentStage] = useState("College");
  const [currentGoal, setCurrentGoal] = useState("");
  const [decision, setDecision] = useState("");
  const [consent, setConsent] = useState(true);

  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const isDecisionValid = decision.trim().length >= 10;
  const isGoalValid = currentGoal.trim().length >= 3;
  const isFormValid = isDecisionValid && isGoalValid && consent;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const parsedAge = age.trim() === "" ? null : parseInt(age, 10);

    const setupPayload = {
      dimension,
      decision: decision.trim(),
      current_goal: `${currentStage} · ${currentGoal.trim()}`,
      display_name: displayName.trim() || undefined,
      age: parsedAge ?? undefined,
      explore_focus: decision.trim(),
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("echoverse_pending_setup", JSON.stringify(setupPayload));
    }

    router.push("/reality");
  };

  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10">
      {/* Top Header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link
          href="/choose"
          className="inline-flex items-center gap-2 rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/90 transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </Link>

        {/* Step indicator (Exact Mockup Match) */}
        <div className="flex items-center gap-2 text-xs text-text-secondary font-medium">
          <span>Step 1 of 3</span>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-4 rounded-full bg-cta-dark" />
            <span className="h-1.5 w-1.5 rounded-full bg-text-secondary/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-text-secondary/30" />
          </div>
        </div>
      </header>

      {/* Main 2-Column Container (Left Form + Right Archway Portal) */}
      <main className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12">
        {/* Left Column: Form (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass-card rounded-[32px] p-6 md:p-10 lg:col-span-7"
        >
          <span className="rounded-full bg-accent-parallel/10 px-3 py-1 text-xs font-semibold text-accent-parallel uppercase tracking-wider">
            {dimension} Reality
          </span>

          <h1 className="font-display mt-3 text-3xl font-normal text-text-primary md:text-4xl">
            Let&apos;s Create Your Reality
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary md:text-sm">
            Tell us a bit about yourself. This helps create a more meaningful conversation.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
            {/* Row 1: Your Name & Age */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-text-primary">
                  Your Name
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Karthik"
                    className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-tertiary/60 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-text-primary">
                  Age
                </label>
                <div className="relative mt-1.5">
                  <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g. 20"
                    min={13}
                    max={100}
                    className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-tertiary/60 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Current Stage (Dropdown) */}
            <div>
              <label className="text-xs font-medium text-text-primary">
                Current Stage
              </label>
              <div className="relative mt-1.5">
                <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                <select
                  value={currentStage}
                  onChange={(e) => setCurrentStage(e.target.value)}
                  className="glass-input w-full appearance-none rounded-2xl py-3 pl-10 pr-10 text-xs text-text-primary transition-all cursor-pointer"
                >
                  <option value="College">College / Student</option>
                  <option value="Early Career">Early Career (1–3 years)</option>
                  <option value="Mid Career">Mid Career / Senior</option>
                  <option value="Founder / Independent">Founder / Independent Creator</option>
                  <option value="Career Transition">Exploring Career Transition</option>
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-text-tertiary text-xs">
                  ▼
                </div>
              </div>
            </div>

            {/* Row 3: Your Goals */}
            <div>
              <label className="text-xs font-medium text-text-primary flex items-center justify-between">
                <span>Your Goals</span>
                <span className="text-[10px] text-text-tertiary font-normal">What you are working towards</span>
              </label>
              <div className="relative mt-1.5">
                <Target className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
                <input
                  type="text"
                  required
                  value={currentGoal}
                  onChange={(e) => setCurrentGoal(e.target.value)}
                  onBlur={() => setTouched((p) => ({ ...p, goal: true }))}
                  placeholder="e.g. Become a software developer and launch my own venture"
                  className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-tertiary/60 transition-all"
                />
              </div>
              {touched.goal && !isGoalValid && (
                <p className="mt-1 text-[11px] text-red-500">Please describe your goal.</p>
              )}
            </div>

            {/* Row 4: What would you like to explore? (Pivotal Decision) */}
            <div>
              <label className="text-xs font-medium text-text-primary flex items-center justify-between">
                <span>What would you like to explore? (The Decision)</span>
                <span className="text-[10px] text-text-tertiary font-normal">Pivotal choice to rethink</span>
              </label>
              <div className="relative mt-1.5">
                <Sparkles className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-accent-parallel" />
                <textarea
                  rows={3}
                  required
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  onBlur={() => setTouched((p) => ({ ...p, decision: true }))}
                  placeholder="e.g. What if I had chosen a different career instead of the safe corporate path?"
                  className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-tertiary/60 transition-all"
                />
              </div>
              {touched.decision && !isDecisionValid && (
                <p className="mt-1 text-[11px] text-red-500">Please share your decision with at least 10 characters.</p>
              )}
            </div>

            {/* Privacy Checkbox */}
            <div className="flex items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                id="consent-check"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-accent-parallel focus:ring-accent-parallel"
              />
              <label htmlFor="consent-check" className="text-[11px] text-text-secondary cursor-pointer">
                I understand EchoVerse stores this session anonymously to explore my reflective journey.
              </label>
            </div>

            {/* Submit Button (Exact Mockup Dark Pill Match) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={!isFormValid}
                className={`group flex min-h-[48px] w-full items-center justify-center gap-3 rounded-pill px-8 py-3.5 text-xs font-medium tracking-wide transition-all duration-fast ${
                  isFormValid
                    ? "bg-cta-dark text-white hover:bg-cta-dark-hover shadow-lg hover:shadow-glow cursor-pointer active:scale-[0.99]"
                    : "bg-cta-dark/50 text-white/60 cursor-not-allowed"
                }`}
              >
                <span>Create My Reality</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Architectural Archway Scene with Figure (Exact Mockup Match, 5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative hidden h-full min-h-[500px] flex-col items-center justify-center overflow-hidden rounded-[40px] border border-white/70 bg-gradient-to-b from-[#fde6d8]/70 via-[#f9d7c4]/50 to-[#e9d6fb]/60 p-8 shadow-card lg:col-span-5 lg:flex"
        >
          {/* Concentric sculptural arch portals */}
          <div className="absolute inset-x-8 top-8 bottom-12 rounded-t-full border-t-4 border-l-4 border-r-4 border-white/80 bg-gradient-to-b from-white/40 to-transparent shadow-md" />
          <div className="absolute inset-x-14 top-14 bottom-14 rounded-t-full border-t-2 border-l-2 border-r-2 border-white/60" />

          {/* Glowing sunset horizon */}
          <div className="absolute bottom-16 h-36 w-full bg-gradient-to-t from-[#f9cbb1] via-[#fedcc8]/50 to-transparent" />

          {/* Silhouette Figure meditating overlooking horizon */}
          <div className="relative z-10 mt-auto mb-6 flex flex-col items-center">
            <div className="h-7 w-7 rounded-full bg-text-primary/75 shadow-md" />
            <div className="h-5 w-12 rounded-t-full bg-text-primary/75 mt-0.5" />
            <div className="mt-2 h-1.5 w-28 rounded-full bg-white/60" />
            <p className="font-display italic text-[11px] text-text-secondary mt-4">
              &ldquo;Your alternate self is taking shape.&rdquo;
            </p>
          </div>
        </motion.div>
      </main>

      <footer className="mx-auto w-full max-w-6xl text-center pt-2">
        <p className="text-[11px] text-text-tertiary">
          EchoVerse is a reflective tool, not therapy, advice, or a prediction of your future.
        </p>
      </footer>
    </div>
  );
}

export default function SetupPage() {
  return (
    <MockupBackground>
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <SetupFormContent />
      </Suspense>
    </MockupBackground>
  );
}
