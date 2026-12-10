"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Calendar,
  Target,
  Sparkles,
  Orbit,
  Hourglass,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { api } from "@/lib/api";

function SetupTerminalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimension = searchParams.get("dimension") || "parallel";

  // Pre-warm backend while user fills out the form
  useEffect(() => {
    api.getHealth().catch(() => {});
  }, []);

  const getDimensionConfig = () => {
    if (dimension === "past") {
      return {
        name: "Past Reality",
        tagline: "Memory Echoes Calibration",
        icon: <Hourglass className="h-4 w-4 text-amber-300" />,
        accentText: "text-amber-300",
        badgeStyle: "border-amber-400/25 bg-amber-500/10 text-amber-300",
        ringColor: "border-amber-400/25",
        orbGlow: "from-amber-500/25 to-orange-500/15",
        defaultDecision: "Choosing computer engineering instead of literature back in college",
        placeholderDecision: "e.g. When I picked my college major, or accepted my very first job",
        presets: [
          "Picking engineering over creative arts in college",
          "Moving away from my hometown at age 20",
          "Passing up a startup offer for stability",
        ],
        decisionLabel: "The Past Decision / Turning Point",
        decisionSub: "Reflect on",
        decisionHint: "The pivotal crossroad or early moment you wish to revisit with your younger self.",
        presentLabel: "Your Present Path / Goal",
        presentHint: "What you ended up pursuing—helps your younger self see how you grew.",
        btnGradient:
          "bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-[0_8px_28px_-6px_rgba(245,158,11,0.5)]",
      };
    }
    if (dimension === "future") {
      return {
        name: "Future Reality",
        tagline: "Horizon Projection Calibration",
        icon: <Compass className="h-4 w-4 text-cyan-300" />,
        accentText: "text-cyan-300",
        badgeStyle: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
        ringColor: "border-cyan-400/25",
        orbGlow: "from-cyan-500/25 to-blue-500/15",
        defaultDecision: "What if I transition into leading an AI product studio over the next decade?",
        placeholderDecision: "e.g. Scaling my current path over the next 10 years, or launching my own venture",
        presets: [
          "Leading an independent AI design studio in 10 years",
          "Living abroad while working remotely in tech",
          "Balancing ambitious career growth with creative freedom",
        ],
        decisionLabel: "The Horizon You Envision",
        decisionSub: "Looking ahead",
        decisionHint: "The aspirational horizon or long-term compounding path you want to test.",
        presentLabel: "Your Present Starting Ground",
        presentHint: "Where you are today—gives your future self grounding context on your trajectory.",
        btnGradient:
          "bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-[0_8px_28px_-6px_rgba(6,182,212,0.5)]",
      };
    }
    return {
      name: "Parallel Reality",
      tagline: "Alternate Trajectory Calibration",
      icon: <Orbit className="h-4 w-4 text-violet-300" />,
      accentText: "text-violet-300",
      badgeStyle: "border-violet-400/25 bg-violet-500/10 text-violet-200",
      ringColor: "border-violet-400/30",
      orbGlow: "from-violet-500/30 to-indigo-500/20",
      defaultDecision: "What if I pursued generative UX design and filmmaking full-time?",
      placeholderDecision: "e.g. What if I studied architecture in Italy instead of computer science?",
      presets: [
        "Pursuing generative UX design & filmmaking full-time",
        "Starting a bootstrapped company right after graduation",
        "Choosing music production over corporate software",
      ],
      decisionLabel: "The Divergent Choice",
      decisionSub: "What if...?",
      decisionHint: "The specific crossroads or alternative path you wish to experience.",
      presentLabel: "Your Present Path / Goal",
      presentHint: "Helps your alternate self understand what you are comparing against.",
      btnGradient:
        "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_8px_28px_-6px_rgba(139,92,246,0.55)]",
    };
  };

  const config = getDimensionConfig();

  const [decision, setDecision] = useState(config.defaultDecision);
  const [currentGoal, setCurrentGoal] = useState("Software Engineer building cloud systems");
  const [displayName, setDisplayName] = useState("");
  const [age, setAge] = useState("");
  const [consent, setConsent] = useState(true);

  const isFormValid = decision.trim().length >= 8 && currentGoal.trim().length >= 3 && consent;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const parsedAge = age.trim() === "" ? null : parseInt(age, 10);

    const setupPayload = {
      dimension,
      decision: decision.trim(),
      current_goal: currentGoal.trim(),
      display_name: displayName.trim() || undefined,
      age: parsedAge && !isNaN(parsedAge) ? parsedAge : undefined,
      explore_focus: decision.trim(),
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("echoverse_pending_setup", JSON.stringify(setupPayload));
    }

    router.push("/reality");
  };

  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-between pt-24 sm:pt-28 pb-16 px-4 sm:px-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6">
        <Link
          href="/choose"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Dimensions</span>
        </Link>

        <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-mono text-slate-400">
          <span className={`font-semibold uppercase ${config.accentText}`}>{dimension}</span>
          <span>·</span>
          <span>CALIBRATION</span>
        </div>
      </div>

      {/* Main 2-Column Bento Calibration Interface */}
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Form Terminal (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7 rounded-3xl p-[1px] bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent"
        >
          <div className="rounded-[23px] bg-[#0b0914]/95 p-6 sm:p-9">
            <div className="flex items-center gap-2.5">
              <div className={`flex h-8 w-8 items-center justify-center rounded-xl border ${config.badgeStyle}`}>
                {config.icon}
              </div>
              <span className={`text-[11px] font-mono uppercase tracking-wider ${config.accentText}`}>
                {config.tagline}
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {config.name}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
              {config.decisionHint}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* 1. Decision + Quick Scenario Presets */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-200 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                    <span>{config.decisionLabel}</span>
                  </span>
                  <span className={`text-[10px] font-mono uppercase ${config.accentText}`}>
                    {config.decisionSub}
                  </span>
                </label>

                <textarea
                  rows={3}
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  placeholder={config.placeholderDecision}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 px-4 text-xs sm:text-[13px] text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-white/[0.05] focus:outline-none transition-colors resize-none"
                />

                {/* 1-Click Starter Scenario Chips */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {config.presets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDecision(preset)}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[10px] text-slate-400 hover:border-violet-400/35 hover:bg-violet-500/10 hover:text-slate-200 transition-colors cursor-pointer text-left"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Current Path / Goal */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-violet-400" />
                  <span>{config.presentLabel}</span>
                </label>
                <input
                  type="text"
                  value={currentGoal}
                  onChange={(e) => setCurrentGoal(e.target.value)}
                  placeholder="e.g. Software developer working on cloud systems"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 px-4 text-xs sm:text-[13px] text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-white/[0.05] focus:outline-none transition-colors"
                />
                <p className="text-[11px] text-slate-500">{config.presentHint}</p>
              </div>

              {/* 3 & 4. Name & Age */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    <span>Your Name (Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 px-4 text-xs sm:text-[13px] text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-white/[0.05] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>Age (Optional)</span>
                  </label>
                  <input
                    type="number"
                    min={13}
                    max={110}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 px-4 text-xs sm:text-[13px] text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-white/[0.05] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Consent & Privacy Notice */}
              <div className="pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer text-slate-400 text-[11px] leading-relaxed rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-white/20 bg-white/5 text-violet-500 focus:ring-0"
                  />
                  <span>
                    I understand EchoVerse is a reflective simulation tool, not therapy, professional advice, or a prediction. My session is anonymous and private.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-6 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isFormValid
                      ? `${config.btnGradient} hover:brightness-110 active:scale-[0.99] cursor-pointer`
                      : "bg-white/10 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  <span>Synthesize Reality Timeline</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Right Live Persona Telemetry Card (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="hidden lg:block lg:col-span-5 rounded-3xl p-[1px] bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent"
        >
          <div className="flex flex-col justify-between rounded-[23px] bg-[#0b0914]/95 p-7 min-h-[540px] relative overflow-hidden">
            {/* Top Status */}
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  <Orbit className="h-3.5 w-3.5 text-violet-300" />
                  <span>Live Calibration</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  READY
                </span>
              </div>

              {/* Telemetry Summary Card */}
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                      Target Persona
                    </span>
                    <h4 className="font-display text-xl font-semibold text-white mt-0.5">
                      {displayName.trim() || "Traveler"}
                    </h4>
                  </div>
                  <span className={`rounded-lg border px-2 py-0.5 text-[10px] font-mono uppercase ${config.badgeStyle}`}>
                    {dimension}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-3 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">Age Anchor</span>
                    <span className="text-slate-200 font-medium mt-0.5 block">
                      {age.trim() ? `${age.trim()} yrs` : "Unspecified"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">Baseline</span>
                    <span className="text-slate-200 font-medium mt-0.5 block truncate">
                      {currentGoal.trim() || "—"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-3">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">
                    Divergence Pivot
                  </span>
                  <p className="text-xs italic text-slate-200 mt-1 line-clamp-3 leading-relaxed">
                    &ldquo;{decision.trim() || "Specify your fork in the road..."}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Minimal Geometric Resonance Core */}
            <div className="relative z-10 my-auto flex items-center justify-center py-6">
              <div className="relative flex h-40 w-40 items-center justify-center">
                <div className={`absolute inset-0 rounded-full border border-dashed ${config.ringColor}`} />
                <div className="absolute inset-4 rounded-full border border-white/[0.08]" />
                <div
                  className={`h-24 w-24 rounded-full bg-gradient-to-tr ${config.orbGlow} flex items-center justify-center border border-white/20`}
                >
                  <Sparkles className="h-7 w-7 text-white/90" />
                </div>
              </div>
            </div>

            {/* Bottom Grounding Seal */}
            <div className="relative z-10 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 flex items-center justify-center gap-2">
              <ShieldCheck className="h-4 w-4 text-violet-300" />
              <p className="text-[11px] font-mono text-slate-400">
                Private counterfactual sandbox
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function SetupPage() {
  return (
    <Background>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen" />}>
        <SetupTerminalContent />
      </Suspense>
    </Background>
  );
}
